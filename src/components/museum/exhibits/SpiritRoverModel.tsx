'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface SpiritRoverModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

/**
 * High-Fidelity 1:1 Scale Historical Model of NASA Mars Exploration Rover A (MER-A Spirit, 2003).
 * Shares authentic twin MER engineering with Opportunity, featuring the historic sol 779 seized
 * right-front wheel that scraped and uncovered 90% pure opaline silica at Home Plate, Gusev Crater.
 */
export function SpiritRoverModel({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: SpiritRoverModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.012;
      groupRef.current.position.y = 0.95 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.95, 0]} scale={[1.05, 1.05, 1.05]}>
      {/* =================================================================== */}
      {/* 1. Main Warm Electronics Box (WEB) Core Body & Triangular Wings     */}
      {/* =================================================================== */}
      {/* Central Equipment Insulated Core */}
      <mesh castShadow receiveShadow position={[0, 0.22, 0]}>
        <boxGeometry args={[1.1, 0.32, 0.7]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Gold Foil Aerogel Insulation Skirt */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[1.12, 0.22, 0.72]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Characteristic MER Batwing Triple-Panel Solar Array Deck (GaAs Solar Cells) */}
      <group position={[0, 0.39, 0]}>
        {/* Main Center Deck Panel */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.2, 0.02, 0.75]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#020617"
            emissiveIntensity={0.25}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
        {/* Port and Starboard Swept Batwing Extensions */}
        {[-0.62, 0.62].map((wz, wi) => (
          <mesh key={`wing-${wi}`} position={[0.08, 0, wz]}>
            <boxGeometry args={[0.95, 0.018, 0.44]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.15} />
          </mesh>
        ))}
        {/* MarsDial Radiometric Calibration Target ('Two Worlds, One Sun') */}
        <group position={[0.15, 0.018, -0.05]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.05, 24]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.004, 0.004, 0.08, 8]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
        {/* MER-A Spirit Mission Identification Insignia */}
        <mesh position={[-0.35, 0.015, -0.15]}>
          <boxGeometry args={[0.14, 0.005, 0.09]} />
          <meshStandardMaterial color="#dc2626" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 2. Authentic Six-Wheel Rocker-Bogie Mobility System                 */}
      {/* =================================================================== */}
      {[
        { x: 0.58, z: 0.62, key: 'rf', isSeized: true }, // Seized in 2006 (sol 779), scraped silica!
        { x: 0.0, z: 0.65, key: 'rm', isSeized: false },
        { x: -0.58, z: 0.62, key: 'rr', isSeized: false },
        { x: 0.58, z: -0.62, key: 'lf', isSeized: false },
        { x: 0.0, z: -0.65, key: 'lm', isSeized: false },
        { x: -0.58, z: -0.62, key: 'lr', isSeized: false },
      ].map((w) => (
        <group key={w.key} position={[w.x, -0.06, w.z]}>
          {/* Wheel Hub & Steering Actuator */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.12, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Cleated Aluminum Wheel Drum (26 cm diameter) */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.1, 24]} />
            <meshStandardMaterial
              color={w.isSeized ? '#e2e8f0' : '#475569'}
              metalness={0.85}
              roughness={w.isSeized ? 0.4 : 0.25}
            />
          </mesh>

          {/* Spiral Cleats / Treads */}
          {[0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3].map((ang, ci) => (
            <mesh
              key={`cleat-${ci}`}
              position={[Math.sin(ang) * 0.134, Math.cos(ang) * 0.134, 0]}
              rotation={[0, 0, -ang]}
            >
              <boxGeometry args={[0.016, 0.008, 0.1]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}

          {/* Historical Sol 779 Scraped Pure Silica Furrow Marker on Right-Front Wheel */}
          {w.isSeized && (
            <group position={[0, -0.14, 0]}>
              <mesh>
                <boxGeometry args={[0.22, 0.015, 0.09]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.95} metalness={0.05} />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* Rocker-Bogie Titanium Suspension Struts */}
      {[-0.52, 0.52].map((sz, si) => (
        <group key={`susp-${si}`} position={[0, 0.08, sz]}>
          <mesh position={[-0.1, 0, 0]} rotation={[0, 0, 0.25]}>
            <boxGeometry args={[0.95, 0.025, 0.03]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0.25, -0.05, 0]} rotation={[0, 0, -0.3]}>
            <boxGeometry args={[0.55, 0.022, 0.025]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Differential Pivot Crossbar Traversing the Top Chassis */}
      <mesh position={[-0.1, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.1, 16]} />
        <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* =================================================================== */}
      {/* 3. 1.5-Meter Pancam Mast Assembly (PMA) with Stereo Cameras         */}
      {/* =================================================================== */}
      <group position={[0.38, 0.4, 0.2]}>
        {/* Main Vertical Titanium Mast */}
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.022, 0.028, 0.76, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Mast Head Camera Bar with Pan/Tilt Unit */}
        <group position={[0, 0.76, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.12, 0.06, 0.32]} />
            <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Stereo Panoramic Camera Lenses (Pancam, 28cm baseline) */}
          {[-0.12, 0.12].map((pz, pi) => (
            <mesh key={`pancam-${pi}`} position={[0.07, 0, pz]} rotation={[0, 0, -Math.PI / 2]}>
              <cylinderGeometry args={[0.025, 0.02, 0.04, 12]} />
              <meshStandardMaterial color="#090d16" metalness={0.95} roughness={0.1} />
            </mesh>
          ))}
          {/* Navigation Cameras (Navcam) */}
          {[-0.05, 0.05].map((nz, ni) => (
            <mesh key={`navcam-${ni}`} position={[0.07, -0.025, nz]} rotation={[0, 0, -Math.PI / 2]}>
              <cylinderGeometry args={[0.015, 0.012, 0.03, 12]} />
              <meshStandardMaterial color="#090d16" metalness={0.95} roughness={0.1} />
            </mesh>
          ))}
          {/* Mini-TES Elevation Mirror Periscope Tube */}
          <mesh position={[-0.04, 0.04, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.08, 12]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* =================================================================== */}
      {/* 4. Steerable High-Gain Parabolic Dish & Communications Rig          */}
      {/* =================================================================== */}
      {/* Steerable High-Gain Antenna (HGA, 28cm Parabolic Dish) */}
      <group position={[-0.35, 0.42, 0.22]}>
        <mesh position={[0, 0.1, 0]} rotation={[0.4, 0.2, 0]}>
          <cylinderGeometry args={[0.14, 0.02, 0.05, 24]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.08, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Low-Gain Omni Antenna (LGA Mast) */}
      <mesh position={[-0.45, 0.52, 0.22]}>
        <cylinderGeometry args={[0.008, 0.008, 0.28, 8]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* UHF Spiral Conical Antenna (Orbiter Relay) */}
      <group position={[-0.4, 0.48, -0.25]}>
        <mesh>
          <cylinderGeometry args={[0.045, 0.02, 0.22, 16]} />
          <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 5. 5-DOF Instrument Deployment Device (IDD Robotic Arm)              */}
      {/* =================================================================== */}
      <group position={[0.48, 0.16, 0]}>
        {/* Shoulder Azimuth/Elevation Joint */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.06, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Upper Arm Link */}
        <mesh position={[0.1, -0.05, 0]} rotation={[0, 0, -0.6]}>
          <boxGeometry args={[0.22, 0.025, 0.025]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Forearm Link */}
        <mesh position={[0.22, -0.12, 0]} rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.18, 0.022, 0.022]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Instrument Turret with RAT, Mössbauer, APXS, and MI */}
        <group position={[0.28, -0.16, 0]}>
          <mesh>
            <cylinderGeometry args={[0.05, 0.05, 0.05, 16]} />
            <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Rock Abrasion Tool (RAT) Diamond Grinding Head */}
          <mesh position={[0.04, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.022, 0.022, 0.03, 12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.1} />
          </mesh>
          {/* Alpha Particle X-Ray Spectrometer (APXS) */}
          <mesh position={[-0.04, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 0.03, 12]} />
            <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
