'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface ApolloLRVModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

export function ApolloLRVModel({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: ApolloLRVModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
      groupRef.current.position.y = 0.88 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.88, 0]} scale={[1.15, 1.15, 1.15]}>
      {/* =================================================================== */}
      {/* 1. Main Foldable Tubular Aluminum Chassis                           */}
      {/* =================================================================== */}
      {/* Center Floor Deck Chassis */}
      <mesh castShadow receiveShadow position={[0, -0.05, 0]}>
        <boxGeometry args={[1.5, 0.04, 0.9]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Front Chassis Extension (Electronics & Battery Compartment) */}
      <group position={[0.95, 0.02, 0]}>
        <mesh castShadow position={[0, 0, 0]}>
          <boxGeometry args={[0.5, 0.18, 0.8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.25} />
        </mesh>
        {/* Silver-Zinc Battery Thermal Covers */}
        <mesh position={[-0.05, 0.11, 0]}>
          <boxGeometry args={[0.35, 0.04, 0.7]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Rear Chassis Tool Pallet Extension */}
      <group position={[-0.95, 0.02, 0]}>
        <mesh castShadow position={[0, 0, 0]}>
          <boxGeometry args={[0.5, 0.12, 0.82]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.25} />
        </mesh>
        {/* Sample Collection Bag & Lunar Core Drill Tubes */}
        <mesh position={[0.05, 0.12, 0.18]}>
          <boxGeometry args={[0.32, 0.16, 0.35]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.8} />
        </mesh>
        <mesh position={[0.05, 0.15, -0.2]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.38, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 2. Four Open-Mesh Piano-Wire Wheels with Chevron Titanium Treads    */}
      {/* =================================================================== */}
      {[
        { x: 0.92, z: 0.58, key: 'rf' },
        { x: 0.92, z: -0.58, key: 'lf' },
        { x: -0.92, z: 0.58, key: 'rr' },
        { x: -0.92, z: -0.58, key: 'lr' },
      ].map((w) => (
        <group key={w.key} position={[w.x, -0.08, w.z]}>
          {/* Wheel Hub & 0.25 HP Electric Drive Motor Casing */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.18, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Woven Zinc-Coated Piano-Wire Mesh Tire */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.16, 24, 1, true]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.9}
              roughness={0.2}
              wireframe={false}
            />
          </mesh>

          {/* Titanium Chevron Tread Strakes */}
          {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI, (5 * Math.PI) / 4, (3 * Math.PI) / 2, (7 * Math.PI) / 4].map((ang, ai) => (
            <mesh
              key={`tread-${ai}`}
              position={[Math.sin(ang) * 0.262, Math.cos(ang) * 0.262, 0]}
              rotation={[0, 0, -ang]}
            >
              <boxGeometry args={[0.04, 0.012, 0.16]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.15} />
            </mesh>
          ))}

          {/* Curved Lightweight Fiberglass Dust Fender */}
          <mesh position={[0, 0.26, 0]}>
            <cylinderGeometry args={[0.29, 0.29, 0.18, 16, 1, true, -Math.PI / 2, Math.PI]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.2} />
          </mesh>
        </group>
      ))}

      {/* =================================================================== */}
      {/* 3. Twin Fold-Down Tubular Astronaut Seats & T-Handle Controller     */}
      {/* =================================================================== */}
      {/* Commander (Left) & Lunar Module Pilot (Right) Seats */}
      {[-0.22, 0.22].map((sz, si) => (
        <group key={`seat-${si}`} position={[0, 0.15, sz]}>
          {/* Seat Bottom Pan */}
          <mesh castShadow position={[0, 0, 0]}>
            <boxGeometry args={[0.42, 0.04, 0.36]} />
            <meshStandardMaterial color="#d4d4d8" roughness={0.8} />
          </mesh>
          {/* Seat Back Frame (Folded backward slightly at 15 degrees) */}
          <mesh castShadow position={[-0.2, 0.24, 0]} rotation={[0, 0, 0.25]}>
            <boxGeometry args={[0.04, 0.45, 0.36]} />
            <meshStandardMaterial color="#d4d4d8" roughness={0.8} />
          </mesh>
          {/* Tubular Aluminum Seat Support Frame */}
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.22, 8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Center T-Handle Hand Controller (Operated by Commander in left seat) */}
      <group position={[0.22, 0.25, 0]}>
        {/* Control Stick Shaft */}
        <mesh rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.015, 0.015, 0.35, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* T-Bar Grip */}
        <mesh position={[0.05, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.18, 8]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 4. High-Gain Mesh Dish Antenna & Color Television Assembly          */}
      {/* =================================================================== */}
      {/* 1.1-meter Parabolic Umbrella High-Gain Antenna (Earth Communication) */}
      <group position={[0.95, 0.55, 0.25]} rotation={[0.4, 0.3, -0.2]}>
        {/* Antenna Mast */}
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.55, 8]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Parabolic Mesh Umbrella Reflector */}
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.55, 0.15, 24, 1, true]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Feed Horn Pod */}
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.035, 0.025, 0.1, 8]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Color Television Camera on Pan/Tilt Unit (Remotely controlled from Houston) */}
      <group position={[1.1, 0.35, -0.22]} rotation={[0, -0.4, 0]}>
        {/* Pan/Tilt Base Gimbal */}
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.2, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* RCA Ground-Controlled Television Assembly (Gold Foil Blanket) */}
        <mesh castShadow position={[0, 0.05, 0]}>
          <boxGeometry args={[0.22, 0.16, 0.18]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Camera Optical Lens & Sunshade Barrel */}
        <mesh position={[0.13, 0.05, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.03, 0.08, 12]} />
          <meshStandardMaterial color="#090d16" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Low-Gain Helical Antenna Whip */}
      <group position={[0.95, 0.45, -0.32]}>
        <mesh rotation={[0.15, 0, 0.1]}>
          <cylinderGeometry args={[0.008, 0.008, 0.75, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>
    </group>
  );
}
