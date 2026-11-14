'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface ExhibitPlaceholderProps {
  type: 'satellite_core' | 'sensor_probe' | 'solar_mast' | 'lander_module';
  isHovered?: boolean;
}

export function ExhibitPlaceholder({ type, isHovered = false }: ExhibitPlaceholderProps) {
  const modelRef = useRef<THREE.Group>(null);

  // Subtle floating and rotation animation
  useFrame((state, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * (isHovered ? 0.35 : 0.15);
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.04;
      modelRef.current.position.y = 1.2 + floatOffset;
    }
  });

  return (
    <group ref={modelRef} position={[0, 1.2, 0]}>
      {/* ========================================================
          TYPE 1: SATELLITE CORE (Central Atrium Master Plinth)
          ======================================================== */}
      {type === 'satellite_core' && (
        <group scale={[0.85, 0.85, 0.85]}>
          {/* Main Octagonal Avionics Bus */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.9, 0.9, 1.2, 8]} />
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>

          {/* Gold Thermal Multi-Layer Insulation Band */}
          <mesh castShadow position={[0, 0, 0]}>
            <cylinderGeometry args={[0.92, 0.92, 0.5, 8]} />
            <meshStandardMaterial
              color="#d97706"
              metalness={0.85}
              roughness={0.3}
            />
          </mesh>

          {/* High-Gain Parabolic Telemetry Dish */}
          <group position={[0, 0.9, 0]} rotation={[0.4, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.9, 0.05, 0.25, 32, 1, true]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} side={THREE.DoubleSide} />
            </mesh>
            {/* Dish Feed Horn */}
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.45, 8]} />
              <meshStandardMaterial color="#38bdf8" metalness={0.9} roughness={0.1} />
            </mesh>
          </group>

          {/* Solar Panel Wing (Port) */}
          <group position={[-1.7, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[1.5, 0.8, 0.04]} />
              <meshStandardMaterial color="#1e3a8a" roughness={0.2} metalness={0.7} />
            </mesh>
            {/* Mounting Spar */}
            <mesh position={[0.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
              <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>

          {/* Solar Panel Wing (Starboard) */}
          <group position={[1.7, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[1.5, 0.8, 0.04]} />
              <meshStandardMaterial color="#1e3a8a" roughness={0.2} metalness={0.7} />
            </mesh>
            {/* Mounting Spar */}
            <mesh position={[-0.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
              <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>
        </group>
      )}

      {/* ========================================================
          TYPE 2: SENSOR PROBE (Wing Alpha Primary Plinth)
          ======================================================== */}
      {type === 'sensor_probe' && (
        <group scale={[0.8, 0.8, 0.8]}>
          {/* Spherical Instrument Core */}
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.85, 32, 32]} />
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* Equatorial Sensor Collar */}
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[0.9, 0.08, 16, 48]} />
            <meshStandardMaterial color="#0284c7" emissive="#0369a1" emissiveIntensity={0.5} />
          </mesh>

          {/* Magnetometer Sensor Boom */}
          <group position={[0, 0.9, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.025, 0.025, 1.4, 8]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.75, 0]}>
              <boxGeometry args={[0.2, 0.15, 0.15]} />
              <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>

          {/* Optical Apertures */}
          <mesh position={[0, 0, 0.85]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.1, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} />
          </mesh>
        </group>
      )}

      {/* ========================================================
          TYPE 3: SOLAR MAST (Wing Alpha Secondary Plinth)
          ======================================================== */}
      {type === 'solar_mast' && (
        <group scale={[0.75, 0.75, 0.75]}>
          {/* Central Articulated Truss Box */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.6, 1.6, 0.6]} />
            <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} wireframe={false} />
          </mesh>

          {/* Gold Core Cylinder */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 1.8, 16]} />
            <meshStandardMaterial color="#d97706" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Articulated Deployable Wings */}
          {[-1, 1].map((dir, i) => (
            <group key={`wing-${i}`} position={[dir * 1.3, 0.2, 0]} rotation={[0, 0, dir * 0.2]}>
              <mesh castShadow>
                <boxGeometry args={[1.2, 0.6, 0.03]} />
                <meshStandardMaterial color="#1e3a8a" roughness={0.25} metalness={0.65} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* ========================================================
          TYPE 4: LANDER MODULE (Wing Beta Primary Plinth)
          ======================================================== */}
      {type === 'lander_module' && (
        <group scale={[0.78, 0.78, 0.78]}>
          {/* Main Descent Stage Body */}
          <mesh castShadow receiveShadow position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.95, 1.1, 0.8, 6]} />
            <meshStandardMaterial color="#b45309" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* Upper Equipment Deck */}
          <mesh position={[0, 0.75, 0]} castShadow>
            <cylinderGeometry args={[0.7, 0.7, 0.35, 16]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.3} />
          </mesh>

          {/* 4 Inverted Landing Struts */}
          {[0, 1, 2, 3].map((idx) => {
            const angle = (idx * Math.PI) / 2 + Math.PI / 4;
            const x = Math.cos(angle) * 1.1;
            const z = Math.sin(angle) * 1.1;
            return (
              <group key={`leg-${idx}`} position={[x, -0.3, z]}>
                <mesh castShadow rotation={[0.4 * Math.sin(angle), 0, -0.4 * Math.cos(angle)]}>
                  <cylinderGeometry args={[0.04, 0.04, 0.9, 8]} />
                  <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
                </mesh>
                {/* Footpad */}
                <mesh position={[x * 0.2, -0.45, z * 0.2]}>
                  <cylinderGeometry args={[0.18, 0.18, 0.04, 12]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
                </mesh>
              </group>
            );
          })}
        </group>
      )}

      {/* Floating Status Beacon Ring below artifact */}
      <mesh position={[0, -0.7, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.1, 1.18, 32]} />
        <meshBasicMaterial
          color={isHovered ? '#38bdf8' : '#64748b'}
          transparent
          opacity={isHovered ? 0.9 : 0.4}
        />
      </mesh>
    </group>
  );
}
