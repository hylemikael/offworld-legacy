'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface ApolloLMDescentStageModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

export function ApolloLMDescentStageModel({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: ApolloLMDescentStageModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
      groupRef.current.position.y = 1.12 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.12, 0]} scale={[0.95, 0.95, 0.95]}>
      {/* =================================================================== */}
      {/* 1. Main Octagonal Descent Stage Bus Wrapped in Gold Kapton Foil    */}
      {/* =================================================================== */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[1.45, 1.45, 0.72, 8]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#78350f"
          emissiveIntensity={0.2}
          metalness={0.88}
          roughness={0.22}
        />
      </mesh>

      {/* Black Pyromark Thermal Control Accent Panels on Alternating Faces */}
      {[0, 2, 4, 6].map((faceIdx) => {
        const angle = (faceIdx * Math.PI * 2) / 8 + Math.PI / 8;
        return (
          <mesh
            key={`panel-${faceIdx}`}
            position={[Math.sin(angle) * 1.46, 0, Math.cos(angle) * 1.46]}
            rotation={[0, angle, 0]}
          >
            <planeGeometry args={[1.05, 0.68]} />
            <meshStandardMaterial color="#18181b" metalness={0.7} roughness={0.4} />
          </mesh>
        );
      })}

      {/* Top Deck Inset & Interstage Ascent Stage Docking Umbilical Truss */}
      <mesh position={[0, 0.37, 0]} receiveShadow>
        <cylinderGeometry args={[1.35, 1.45, 0.04, 8]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* =================================================================== */}
      {/* 2. Central Descent Propulsion System (DPS) Rocket Engine Bell       */}
      {/* =================================================================== */}
      <group position={[0, -0.25, 0]}>
        {/* Niobium Heat-Resistant Gimbaled Engine Nozzle */}
        <mesh castShadow rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.38, 0.48, 24, 1, true]} />
          <meshStandardMaterial
            color="#27272a"
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>
        {/* Engine Throat Glow Core */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.08, 16]} />
          <meshStandardMaterial color="#ea580c" emissive="#c2410c" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 3. Four Deployable Landing Gear Outriggers with Honeycomb Footpads   */}
      {/* =================================================================== */}
      {[0, 1, 2, 3].map((legIdx) => {
        const angle = (legIdx * Math.PI) / 2 + Math.PI / 4;
        const lx = Math.sin(angle);
        const lz = Math.cos(angle);
        const isForwardLadderLeg = legIdx === 0; // +Z / +X forward quadrant

        return (
          <group key={`leg-${legIdx}`}>
            {/* Primary Diagonal Outrigger Strut */}
            <mesh
              castShadow
              position={[lx * 1.25, -0.28, lz * 1.25]}
              rotation={[lz * 0.45, 0, -lx * 0.45]}
            >
              <cylinderGeometry args={[0.045, 0.045, 1.2, 12]} />
              <meshStandardMaterial
                color="#f59e0b"
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>

            {/* A-Frame Secondary Tubular Support Struts */}
            <mesh
              castShadow
              position={[lx * 1.05, -0.15, lz * 1.05]}
              rotation={[lz * 0.35, 0, -lx * 0.35]}
            >
              <cylinderGeometry args={[0.03, 0.03, 0.85, 8]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.3} />
            </mesh>

            {/* Circular Dish-Shaped Lunar Footpad (0.94m diameter scale) */}
            <mesh castShadow receiveShadow position={[lx * 1.72, -0.58, lz * 1.72]}>
              <cylinderGeometry args={[0.34, 0.38, 0.05, 24]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.7} roughness={0.35} />
            </mesh>

            {/* Lunar Surface Contact Probe Wand (Wire probe under footpad, except ladder leg) */}
            {!isForwardLadderLeg && (
              <mesh position={[lx * 1.72, -0.68, lz * 1.72]}>
                <cylinderGeometry args={[0.005, 0.005, 0.16, 6]} />
                <meshStandardMaterial color="#38bdf8" metalness={0.9} roughness={0.1} />
              </mesh>
            )}

            {/* Forward Egress Ladder on Forward Landing Strut */}
            {isForwardLadderLeg && (
              <group position={[lx * 1.28, -0.28, lz * 1.28]} rotation={[lz * 0.45, 0, -lx * 0.45]}>
                {/* Left and Right Ladder Rails */}
                <mesh position={[-0.12, 0, 0.06]}>
                  <cylinderGeometry args={[0.012, 0.012, 1.15, 8]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
                </mesh>
                <mesh position={[0.12, 0, 0.06]}>
                  <cylinderGeometry args={[0.012, 0.012, 1.15, 8]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
                </mesh>
                {/* Ladder Rungs */}
                {[-0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45].map((ry, ri) => (
                  <mesh key={`rung-${ri}`} position={[0, ry, 0.06]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.008, 0.008, 0.24, 8]} />
                    <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
                  </mesh>
                ))}
                {/* Commemorative Apollo 11 Stainless Steel Plaque */}
                <mesh position={[0, -0.1, 0.075]}>
                  <boxGeometry args={[0.18, 0.12, 0.005]} />
                  <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.15} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}

      {/* =================================================================== */}
      {/* 4. Modular Equipment Stowage Assembly (MESA) & Science Payload Bays */}
      {/* =================================================================== */}
      {/* Quad I MESA Equipment Pallet (Where TV camera broadcast Neil's first step) */}
      <group position={[1.1, -0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.7, 0.45, 0.3]} />
          <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Deployed Westinghouse TV Camera */}
        <mesh position={[0, 0, 0.18]}>
          <boxGeometry args={[0.12, 0.14, 0.18]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Quad II ALSEP Stowage Bay */}
      <group position={[-1.1, -0.05, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.7, 0.45, 0.3]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.3} />
        </mesh>
      </group>

      {/* Forward Porch Egress Platform */}
      <group position={[0.75, 0.38, 0.75]} rotation={[0, -Math.PI / 4, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.03, 0.45]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}
