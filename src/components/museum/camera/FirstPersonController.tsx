'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { EXHIBIT_PLATFORMS } from '@/data/museumData';
import { ExhibitPlatformData } from '@/utils/types';
import { resolveMovement } from '@/utils/collision';
import { soundSystem } from '@/utils/audio';

export const PLAYER_EYE_HEIGHT = 1.75;
const WALK_SPEED = 4.2;
const SPRINT_SPEED = 7.0;
const ACCELERATION = 28.0;
const FRICTION = 14.0;
const MOUSE_SENSITIVITY = 0.0022;
const INTERACTION_DISTANCE = 3.4;

interface FirstPersonControllerProps {
  isActive: boolean;
  onNearExhibit: (exhibit: ExhibitPlatformData | null, distance: number) => void;
  onInteractExhibit: (exhibit: ExhibitPlatformData) => void;
  onPointerLockChange: (isLocked: boolean) => void;
  initialPosition?: [number, number, number];
}

export function FirstPersonController({
  isActive,
  onNearExhibit,
  onInteractExhibit,
  onPointerLockChange,
  initialPosition,
}: FirstPersonControllerProps) {
  const { camera, gl } = useThree();

  // Internal state refs (avoid unnecessary React re-renders for 60fps performance)
  const isLockedRef = useRef(false);
  const keysRef = useRef<{ [key: string]: boolean }>({});
  const velocityRef = useRef(new THREE.Vector3(0, 0, 0));
  const yawRef = useRef(0);
  const pitchRef = useRef(0);
  const nearbyRef = useRef<ExhibitPlatformData | null>(null);
  const stepTimerRef = useRef(0);

  // Initialize camera position
  useEffect(() => {
    if (initialPosition) {
      camera.position.set(initialPosition[0], PLAYER_EYE_HEIGHT, initialPosition[2]);
      // Calculate initial yaw towards center or target
      const lookDir = new THREE.Vector3(0, PLAYER_EYE_HEIGHT, -4).sub(camera.position).normalize();
      yawRef.current = Math.atan2(-lookDir.x, -lookDir.z);
      pitchRef.current = 0;
    }
  }, [initialPosition, camera]);

  // Pointer lock change listener
  useEffect(() => {
    if (!isActive) return;

    const handlePointerLockChange = () => {
      const isLocked = document.pointerLockElement === gl.domElement;
      isLockedRef.current = isLocked;
      onPointerLockChange(isLocked);
    };

    document.addEventListener('pointerlockchange', handlePointerLockChange);
    return () => {
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
    };
  }, [isActive, gl.domElement, onPointerLockChange]);

  // Keyboard and mouse event listeners
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;

      // Handle 'E' interaction
      if (e.code === 'KeyE') {
        if (nearbyRef.current) {
          soundSystem.playInteract();
          onInteractExhibit(nearbyRef.current);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isLockedRef.current) return;

      yawRef.current -= e.movementX * MOUSE_SENSITIVITY;
      pitchRef.current -= e.movementY * MOUSE_SENSITIVITY;

      // Clamp vertical pitch to prevent flipping (~85 degrees)
      const maxPitch = Math.PI / 2 - 0.08;
      pitchRef.current = Math.max(-maxPitch, Math.min(maxPitch, pitchRef.current));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isActive, onInteractExhibit]);

  // Main 60fps update loop
  useFrame((_, delta) => {
    if (!isActive) return;

    // Cap delta to prevent huge jumps on tab switch / lag spikes
    const dt = Math.min(delta, 0.08);

    // 1. Update Camera Rotation from Pitch & Yaw
    const euler = new THREE.Euler(0, 0, 0, 'YXZ');
    euler.x = pitchRef.current;
    euler.y = yawRef.current;
    camera.quaternion.setFromEuler(euler);

    // 2. Calculate Movement Inputs
    const keys = keysRef.current;
    let forward = 0;
    let right = 0;

    if (keys['KeyW']) forward += 1;
    if (keys['KeyS']) forward -= 1;
    if (keys['KeyA']) right -= 1;
    if (keys['KeyD']) right += 1;

    const isSprinting = Boolean(keys['ShiftLeft'] || keys['ShiftRight']);
    const maxSpeed = isSprinting ? SPRINT_SPEED : WALK_SPEED;

    // Movement direction relative to camera horizontal orientation
    const moveDir = new THREE.Vector3(0, 0, 0);
    if (forward !== 0 || right !== 0) {
      // Horizontal camera forward and right vectors
      const forwardVec = new THREE.Vector3(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current)).normalize();
      const rightVec = new THREE.Vector3(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current)).normalize();

      moveDir.addScaledVector(forwardVec, forward);
      moveDir.addScaledVector(rightVec, right);
      moveDir.normalize();
    }

    // 3. Accelerate or Decelerate (Friction)
    const velocity = velocityRef.current;
    if (moveDir.lengthSq() > 0) {
      // Accelerate towards desired speed
      const targetVel = moveDir.multiplyScalar(maxSpeed);
      velocity.lerp(targetVel, Math.min(1.0, ACCELERATION * dt));
    } else {
      // Decelerate smoothly
      velocity.lerp(new THREE.Vector3(0, 0, 0), Math.min(1.0, FRICTION * dt));
    }

    // 4. Resolve Movement & Collision
    if (velocity.lengthSq() > 0.0001) {
      const currentX = camera.position.x;
      const currentZ = camera.position.z;
      const targetX = currentX + velocity.x * dt;
      const targetZ = currentZ + velocity.z * dt;

      const resolved = resolveMovement(currentX, currentZ, targetX, targetZ, 0.32);
      camera.position.x = resolved.x;
      camera.position.z = resolved.z;
    }

    // Footstep audio: trigger footsteps while walking or sprinting, silent when stationary
    const speed = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
    if (speed > 0.35) {
      stepTimerRef.current += dt;
      const stepInterval = isSprinting ? 0.26 : 0.42;
      if (stepTimerRef.current >= stepInterval) {
        stepTimerRef.current = 0;
        soundSystem.playFootstep(isSprinting);
      }
    } else {
      // Prime timer slightly below stepInterval so the first step triggers naturally
      stepTimerRef.current = 0.32;
    }

    // 5. Strictly enforce realistic eye height and prevent falling
    camera.position.y = PLAYER_EYE_HEIGHT;

    // 6. Proximity Check for Interactive Exhibits
    let closestExhibit: ExhibitPlatformData | null = null;
    let minDistance = INTERACTION_DISTANCE;

    for (const platform of EXHIBIT_PLATFORMS) {
      const dx = camera.position.x - platform.platformPosition[0];
      const dz = camera.position.z - platform.platformPosition[2];
      const dist = Math.sqrt(dx * dx + dz * dz);

      if (dist < minDistance) {
        minDistance = dist;
        closestExhibit = platform;
      }
    }

    // Notify parent if nearby status changed and play subtle arrival chime
    if (closestExhibit?.id !== nearbyRef.current?.id) {
      if (closestExhibit && !nearbyRef.current) {
        soundSystem.playProximity();
      }
      nearbyRef.current = closestExhibit;
      onNearExhibit(closestExhibit, minDistance);
    }
  });

  return null;
}
