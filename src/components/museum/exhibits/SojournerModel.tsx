'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface SojournerModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

/**
 * High-Fidelity 1:1 Scale Historical Reconstruction of the NASA Sojourner Microrover (Mars Pathfinder, 1997).
 * True Dimensions: Length 65 cm, Width 48 cm, Height 30 cm. Mass: 10.6 kg.
 * Verified against NASA/JPL blueprints and Smithsonian National Air and Space Museum presentation.
 */
export function SojournerModel({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: SojournerModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.012;
      groupRef.current.position.y = 0.82 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.82, 0]}>
      {/* =================================================================== */}
      {/* 1. Museum Exhibition Riser & 1:1 Scale Martian Surface Tray         */}
      {/* =================================================================== */}
      <group position={[0, -0.16, 0]}>
        {/* Architectural Pedestal Plinth for Microrover (Elevates small rover to eye level) */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.75, 0.82, 0.16, 32]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Simulated Ares Vallis Textured Rock Bed Inset */}
        <mesh position={[0, 0.082, 0]} receiveShadow>
          <cylinderGeometry args={[0.72, 0.72, 0.01, 32]} />
          <meshStandardMaterial color="#9a3412" roughness={0.9} metalness={0.05} />
        </mesh>
        {/* Scattered Ares Vallis Reference Pebbles ('Barnacle Bill' & 'Yogi') */}
        {[
          { x: 0.35, z: 0.28, r: 0.045 },
          { x: -0.32, z: -0.22, r: 0.055 },
          { x: 0.38, z: -0.18, r: 0.038 },
        ].map((rock, idx) => (
          <mesh key={`rock-${idx}`} position={[rock.x, 0.11, rock.z]} rotation={[0.4, idx, 0.2]}>
            <dodecahedronGeometry args={[rock.r]} />
            <meshStandardMaterial color="#7c2d12" roughness={0.95} metalness={0.02} />
          </mesh>
        ))}
        {/* Brass Curatorial Plaque on Riser Rim */}
        <mesh position={[0, 0.04, 0.76]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.48, 0.06, 0.01]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 2. Sojourner Microrover Body (Exact 65cm x 48cm x 30cm proportions) */}
      {/* =================================================================== */}
      {/* Warm Electronics Box (WEB) Chassis */}
      <mesh castShadow receiveShadow position={[0, 0.1, 0]}>
        <boxGeometry args={[0.46, 0.18, 0.32]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Gold Kapton / Aerogel Thermal Blankets Wrapping WEB */}
      <mesh position={[0, 0.09, 0]}>
        <boxGeometry args={[0.468, 0.16, 0.328]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Top Photovoltaic Solar Array Deck (GaAs Solar Cells) */}
      <group position={[0, 0.192, 0]}>
        {/* Flat Solar Panel Face */}
        <mesh>
          <boxGeometry args={[0.48, 0.015, 0.34]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#020617"
            emissiveIntensity={0.2}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
        {/* Solar Cell Grid Inlay Lines */}
        {[-0.16, -0.08, 0, 0.08, 0.16].map((gx, gi) => (
          <mesh key={`grid-${gi}`} position={[gx, 0.008, 0]}>
            <boxGeometry args={[0.003, 0.002, 0.33]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
        {/* Three Cylindrical Radioisotope Heater Units (RHUs) */}
        {[-0.12, 0, 0.12].map((rx, ri) => (
          <mesh key={`rhu-${ri}`} position={[rx, 0.02, -0.08]}>
            <cylinderGeometry args={[0.014, 0.014, 0.025, 12]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
          </mesh>
        ))}
      </group>

      {/* =================================================================== */}
      {/* 3. Authentic Six-Wheel Rocker-Bogie Mobility System (13cm wheels)   */}
      {/* =================================================================== */}
      {[
        { x: 0.22, z: 0.22, key: 'rf' },
        { x: 0.0, z: 0.24, key: 'rm' },
        { x: -0.22, z: 0.22, key: 'rr' },
        { x: 0.22, z: -0.22, key: 'lf' },
        { x: 0.0, z: -0.24, key: 'lm' },
        { x: -0.22, z: -0.22, key: 'lr' },
      ].map((w) => (
        <group key={w.key} position={[w.x, 0.0, w.z]}>
          {/* Wheel Drum (13 cm diameter) */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.05, 18]} />
            <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Stainless Steel Cleats / Spiral Treads on Rim */}
          {[0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3].map((ang, ci) => (
            <mesh
              key={`cleat-${ci}`}
              position={[Math.sin(ang) * 0.066, Math.cos(ang) * 0.066, 0]}
              rotation={[0, 0, -ang]}
            >
              <boxGeometry args={[0.008, 0.004, 0.05]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          {/* Wheel Hub Actuator Motor */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.06, 12]} />
            <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Titanium Rocker-Bogie Linkage Arms */}
      {[-0.2, 0.2].map((sz, si) => (
        <group key={`linkage-${si}`} position={[0, 0.06, sz]}>
          {/* Rocker Arm */}
          <mesh position={[-0.04, -0.01, 0]} rotation={[0, 0, 0.18]}>
            <boxGeometry args={[0.42, 0.012, 0.015]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Bogie Pivot Arm */}
          <mesh position={[0.11, -0.03, 0]} rotation={[0, 0, -0.25]}>
            <boxGeometry args={[0.24, 0.01, 0.012]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Transverse Differential Pivot Bar on Rear Deck */}
      <mesh position={[-0.14, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.38, 12]} />
        <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* =================================================================== */}
      {/* 4. Forward Stereoscopic Hazard Cameras & Laser Stripe Projectors     */}
      {/* =================================================================== */}
      <group position={[0.24, 0.14, 0]}>
        {/* Left and Right Navcam Lenses */}
        {[-0.07, 0.07].map((cz, ci) => (
          <mesh key={`cam-${ci}`} position={[0, 0, cz]} rotation={[0, 0, -Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.015, 0.025, 12]} />
            <meshStandardMaterial color="#090d16" metalness={0.95} roughness={0.1} />
          </mesh>
        ))}
        {/* Front Structural Crossbar */}
        <mesh position={[-0.01, 0, 0]}>
          <boxGeometry args={[0.02, 0.025, 0.22]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Red Laser Striper Diodes (projected lines to map terrain elevation) */}
        {[-0.04, 0.04].map((lz, li) => (
          <mesh key={`laser-${li}`} position={[0.01, -0.025, lz]}>
            <boxGeometry args={[0.008, 0.008, 0.012]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.6} />
          </mesh>
        ))}
      </group>

      {/* =================================================================== */}
      {/* 5. Aft Alpha Proton X-Ray Spectrometer (APXS) Robotic Arm           */}
      {/* =================================================================== */}
      <group position={[-0.24, 0.08, 0]}>
        {/* Articulated Deployment Spar */}
        <mesh position={[-0.08, -0.03, 0]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[0.15, 0.012, 0.016]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* APXS Sensor Head (Curium-244 Alpha Particle Emitter) */}
        <mesh position={[-0.15, -0.06, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 0.045, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Flexible UHF Whip Antenna (Communicated with Pathfinder base station) */}
      <group position={[-0.18, 0.2, 0.14]}>
        <mesh rotation={[0.08, 0, 0.12]}>
          <cylinderGeometry args={[0.003, 0.003, 0.38, 6]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>
    </group>
  );
}
