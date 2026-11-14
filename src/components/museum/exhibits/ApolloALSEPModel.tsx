'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface ApolloALSEPModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

export function ApolloALSEPModel({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: ApolloALSEPModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
      groupRef.current.position.y = 0.82 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.82, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* =================================================================== */}
      {/* 1. ALSEP Central Station (Telemetry Electronics & Transmitter Box) */}
      {/* =================================================================== */}
      <group position={[0, 0, 0]}>
        {/* Main Electronics Housing */}
        <mesh castShadow receiveShadow position={[0, 0.18, 0]}>
          <boxGeometry args={[0.65, 0.35, 0.55]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Thermal Sunshield Top Hood (White specular reflector) */}
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[0.78, 0.04, 0.68]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.1} />
        </mesh>
        {/* Central S-Band Helical Telemetry Antenna Mast (Pointing to Earth) */}
        <group position={[0, 0.4, 0]}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.015, 0.02, 0.7, 8]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Helical Transmitting Spiral Cylinder */}
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.25, 12, 1, true]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.6}
              metalness={0.8}
            />
          </mesh>
        </group>
      </group>

      {/* Flat Mylar Power Distribution Ribbon Cables Extending Across Ground */}
      <mesh position={[0.5, -0.01, 0.3]} rotation={[-Math.PI / 2, 0, 0.5]}>
        <planeGeometry args={[0.8, 0.08]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[-0.5, -0.01, -0.3]} rotation={[-Math.PI / 2, 0, -0.5]}>
        <planeGeometry args={[0.8, 0.08]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.3} />
      </mesh>

      {/* =================================================================== */}
      {/* 2. SNAP-27 Radioisotope Thermoelectric Generator (RTG)              */}
      {/* =================================================================== */}
      <group position={[0.85, 0, 0.55]}>
        {/* RTG Support Pallet Ring */}
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.22, 0.24, 0.08, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Cylindrical Beryllium Radiator Cask with Axial Cooling Fins */}
        <mesh castShadow position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.42, 24]} />
          <meshStandardMaterial color="#78350f" metalness={0.85} roughness={0.3} />
        </mesh>
        {/* Plutonium-238 Internal Fuel Capsule Thermal Glow */}
        <mesh position={[0, 0.51, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} />
          <meshStandardMaterial
            color="#f97316"
            emissive="#ea580c"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 3. Passive Seismic Experiment (PSE) Gold-Shrouded Dome             */}
      {/* =================================================================== */}
      <group position={[-0.85, 0, 0.45]}>
        {/* Leveling Stool Base */}
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.26, 0.28, 0.06, 16]} />
          <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Gold Aluminized Mylar Thermal Shroud Dome */}
        <mesh castShadow position={[0, 0.22, 0]}>
          <sphereGeometry args={[0.24, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#b45309"
            emissiveIntensity={0.3}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 4. Laser Ranging Retroreflector (LRRR) Corner-Cube Prism Pallet    */}
      {/* =================================================================== */}
      <group position={[0.75, 0, -0.6]} rotation={[0.4, -0.3, 0]}>
        {/* Angled Reflector Support Frame */}
        <mesh castShadow position={[0, 0.16, 0]}>
          <boxGeometry args={[0.45, 0.32, 0.08]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.7} roughness={0.2} />
        </mesh>
        {/* Array of 100 Fused Silica Optical Retroreflective Prisms */}
        <mesh position={[0, 0.16, 0.045]}>
          <planeGeometry args={[0.38, 0.26]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.7}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 5. Lunar Surface Magnetometer (LSM) Orthogonal Sensor Tripod        */}
      {/* =================================================================== */}
      <group position={[-0.8, 0, -0.55]}>
        {/* Center Mast Post */}
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.44, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Three Orthogonal Sensor Arms (Oriented along X, Y, Z magnetic axes) */}
        {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((ang, i) => (
          <group key={`lsm-arm-${i}`} rotation={[0, ang, 0.5]}>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 0.4, 8]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
            </mesh>
            {/* Magnetic Fluxgate Sensor Cylinder Tip */}
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.09, 12]} />
              <meshStandardMaterial color="#38bdf8" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
