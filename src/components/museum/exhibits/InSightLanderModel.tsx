'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface InSightLanderModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

export function InSightLanderModel({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: InSightLanderModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
      groupRef.current.position.y = 1.05 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.05, 0]} scale={[1.05, 1.05, 1.05]}>
      {/* =================================================================== */}
      {/* 1. Main Hexagonal Lander Body & Science Equipment Deck             */}
      {/* =================================================================== */}
      <mesh castShadow receiveShadow position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.78, 0.84, 0.36, 6]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Gold Multi-Layer Insulation (MLI) Thermal Skirt */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.8, 0.86, 0.24, 6]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Top Science Deck Inset */}
      <mesh position={[0, 0.35, 0]} receiveShadow>
        <cylinderGeometry args={[0.76, 0.78, 0.03, 6]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* =================================================================== */}
      {/* 2. Dual UltraFlex 10-Sided Circular Solar Array Wings (6.0m span)   */}
      {/* =================================================================== */}
      {[-1.6, 1.6].map((wx, wi) => (
        <group key={`ultraflex-${wi}`} position={[wx, 0.28, 0]}>
          {/* Wing Attachment Articulation Spar */}
          <mesh position={[wi === 0 ? 0.5 : -0.5, 0, 0]}>
            <boxGeometry args={[0.5, 0.03, 0.06]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* 10-Sided UltraFlex Fan Solar Disc */}
          <mesh rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.92, 0.92, 0.015, 10]} />
            <meshStandardMaterial
              color="#1e1b4b"
              emissive="#1e1b4b"
              emissiveIntensity={0.25}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
          {/* UltraFlex Radial Structural Ribs */}
          {[0, Math.PI / 5, (2 * Math.PI) / 5, (3 * Math.PI) / 5, (4 * Math.PI) / 5].map((ang, ai) => (
            <mesh key={`rib-${ai}`} position={[0, 0.009, 0]} rotation={[0, ang, 0]}>
              <boxGeometry args={[1.82, 0.005, 0.01]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
            </mesh>
          ))}
        </group>
      ))}

      {/* =================================================================== */}
      {/* 3. Three Articulated Landing Struts with Crushable Footpads         */}
      {/* =================================================================== */}
      {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((ang, li) => {
        const lx = Math.sin(ang);
        const lz = Math.cos(ang);
        return (
          <group key={`leg-${li}`}>
            <mesh
              castShadow
              position={[lx * 0.95, -0.15, lz * 0.95]}
              rotation={[lz * 0.5, 0, -lx * 0.5]}
            >
              <cylinderGeometry args={[0.035, 0.035, 0.95, 8]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh castShadow receiveShadow position={[lx * 1.35, -0.48, lz * 1.35]}>
              <cylinderGeometry args={[0.22, 0.22, 0.04, 16]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        );
      })}

      {/* =================================================================== */}
      {/* 4. Robotic Instrument Deployment Arm (IDA) with Grapple Claw        */}
      {/* =================================================================== */}
      <group position={[0.42, 0.35, -0.25]} rotation={[0, 0.5, 0]}>
        {/* Shoulder Yaw/Pitch Motor */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.1, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Upper Arm Spar */}
        <mesh position={[0.3, -0.1, 0]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.65, 0.035, 0.04]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Forearm extending down to SEIS deploy location */}
        <group position={[0.55, -0.28, 0]} rotation={[0, 0, 0.6]}>
          <mesh position={[0.22, 0, 0]}>
            <boxGeometry args={[0.48, 0.03, 0.035]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Motorized 5-Finger Grapple Head */}
          <mesh position={[0.45, -0.05, 0]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* =================================================================== */}
      {/* 5. SEIS Seismometer Dome with Wind & Thermal Shield (WTS) Deployed  */}
      {/* =================================================================== */}
      <group position={[0.9, -0.42, 0.65]}>
        {/* Aerodynamic Wind and Thermal Shield (WTS) Dome */}
        <mesh castShadow>
          <sphereGeometry args={[0.26, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color="#f8fafc"
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
        {/* Gold Thermal Ring & Lifting Handle Knob */}
        <mesh position={[0, 0.27, 0]}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.9} />
        </mesh>
        {/* Flexible Mylar Tether Ribbon connecting SEIS to Lander Body */}
        <mesh position={[-0.45, -0.02, -0.32]} rotation={[-Math.PI / 2, 0, 0.6]}>
          <planeGeometry args={[0.85, 0.06]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.3} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 6. HP3 "The Mole" Heat Flow Instrument & RISE X-Band Antennas       */}
      {/* =================================================================== */}
      {/* HP3 Support Structure Housing */}
      <group position={[-0.3, 0.38, 0.3]}>
        <mesh castShadow>
          <boxGeometry args={[0.18, 0.12, 0.32]} />
          <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Engineering Tether Reel */}
        <mesh position={[0, 0.08, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.12, 16]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.8} />
        </mesh>
      </group>

      {/* Dual RISE (Rotation and Interior Structure Experiment) X-Band Horns */}
      {[-0.2, 0.2].map((rx, ri) => (
        <group key={`rise-${ri}`} position={[rx, 0.42, -0.28]}>
          <mesh rotation={[0.4, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.025, 0.14, 12]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
          </mesh>
        </group>
      ))}

      {/* APSS Temperature and Wind Sensor Booms (TWINS) */}
      <group position={[0.35, 0.38, 0.2]}>
        <mesh rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.01, 0.01, 0.45, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}
