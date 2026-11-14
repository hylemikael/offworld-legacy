'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface LunarProspectorModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

export function LunarProspectorModel({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: LunarProspectorModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        // Rotation rate (Lunar Prospector spun at 12 rpm in flight)
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.15;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
      groupRef.current.position.y = 1.08 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.08, 0]} scale={[1.10, 1.10, 1.10]}>
      {/* 1. Main Cylindrical Bus (1.37m diameter x 1.28m height) */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.85, 32]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.75}
          roughness={0.3}
        />
      </mesh>

      {/* Photovoltaic Solar Array Wrap (Silicon Solar Cells) */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.685, 0.685, 0.82, 32, 1, true]} />
        <meshStandardMaterial
          color="#1e1b4b"
          emissive="#1e1b4b"
          emissiveIntensity={0.2}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Solar Panel Decorative Grid Lines */}
      {[-0.3, -0.1, 0.1, 0.3].map((yOffset, i) => (
        <mesh key={`grid-${i}`} position={[0, yOffset, 0]}>
          <cylinderGeometry args={[0.688, 0.688, 0.01, 32, 1, true]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* Top Deck Plate */}
      <mesh castShadow receiveShadow position={[0, 0.43, 0]}>
        <cylinderGeometry args={[0.67, 0.68, 0.02, 32]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Bottom Deck Plate */}
      <mesh castShadow receiveShadow position={[0, -0.43, 0]}>
        <cylinderGeometry args={[0.68, 0.67, 0.02, 32]} />
        <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* 2. Top Omnidirectional Antenna Mast & Medium-Gain Antenna */}
      <group position={[0, 0.44, 0]}>
        {/* Central Mast */}
        <mesh castShadow position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.025, 0.035, 0.7, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Medium-Gain Biconical Antenna Horn */}
        <mesh castShadow position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.08, 0.04, 0.16, 16]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* 3. Three Deployable 2.5-meter Radial Science Instrument Masts (120 deg apart) */}
      {[0, 1, 2].map((idx) => {
        const mastAngle = (idx * Math.PI * 2) / 3;
        const mx = Math.cos(mastAngle);
        const mz = Math.sin(mastAngle);
        const boomLength = 1.35;

        return (
          <group
            key={`mast-${idx}`}
            position={[mx * 0.68, 0, mz * 0.68]}
            rotation={[0, -mastAngle + Math.PI / 2, 0]}
          >
            {/* Deployable Lattice Mast Truss */}
            <mesh castShadow position={[0, 0, boomLength / 2]}>
              <boxGeometry args={[0.045, 0.045, boomLength]} />
              <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
            </mesh>

            {/* Instrument Sensor Pod at Mast Tip */}
            {idx === 0 ? (
              // Mast 1: Gamma Ray Spectrometer (GRS) sensor pod
              <group position={[0, 0, boomLength + 0.12]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.08, 0.08, 0.22, 16]} />
                  <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.25} />
                </mesh>
              </group>
            ) : idx === 1 ? (
              // Mast 2: Neutron Spectrometer (NS) & Alpha Particle Spectrometer (APS)
              <group position={[0, 0, boomLength + 0.1]}>
                <mesh castShadow>
                  <boxGeometry args={[0.14, 0.12, 0.2]} />
                  <meshStandardMaterial color="#38bdf8" metalness={0.7} roughness={0.3} />
                </mesh>
              </group>
            ) : (
              // Mast 3: Magnetometer (MAG) & Electron Reflectometer (ER)
              <group position={[0, 0, boomLength + 0.14]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.07, 16, 16]} />
                  <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}

      {/* 4. Hydrazine Monopropellant Attitude Control Thruster Clusters */}
      {[0, 1, 2].map((idx) => {
        const clusterAngle = (idx * Math.PI * 2) / 3 + Math.PI / 6;
        const cx = Math.cos(clusterAngle) * 0.69;
        const cz = Math.sin(clusterAngle) * 0.69;
        return (
          <group key={`thruster-${idx}`} position={[cx, -0.35, cz]}>
            <mesh rotation={[0, -clusterAngle, 0]}>
              <coneGeometry args={[0.03, 0.07, 8]} />
              <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
