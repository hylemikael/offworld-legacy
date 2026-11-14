'use client';

import React from 'react';

export function CeilingStructure() {
  const trussXPositions = [-28, -21, -14, -7, 0, 7, 14, 21, 28];
  const ductXPositions = [-18, 0, 18];

  return (
    <group name="ceiling-structure" position={[0, 8.5, 0]}>
      {/* =================================================================== */}
      {/* 1. Main Architectural Roof Slab (Enclosing All Galleries)           */}
      {/* =================================================================== */}
      <mesh position={[0, 0.2, 9]} receiveShadow>
        <boxGeometry args={[72, 0.4, 44]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Recessed Acoustic Ceiling Grid Panels */}
      <mesh position={[0, -0.01, 9]}>
        <boxGeometry args={[70, 0.02, 42]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} metalness={0.15} />
      </mesh>

      {/* =================================================================== */}
      {/* 2. Realistic Exposed Architectural Steel Trusses                    */}
      {/* =================================================================== */}
      {trussXPositions.map((xPos) => (
        <group key={`truss-${xPos}`} position={[xPos, -0.35, 9]}>
          {/* Main Transverse Heavy I-Beam */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.35, 0.6, 42]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Bottom Flange */}
          <mesh position={[0, -0.32, 0]}>
            <boxGeometry args={[0.5, 0.06, 42]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Structural Web Stiffener Plates every 6m */}
          {[-18, -12, -6, 0, 6, 12, 18].map((sz) => (
            <mesh key={`stiffener-${sz}`} position={[0, 0, sz]}>
              <boxGeometry args={[0.36, 0.58, 0.04]} />
              <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.2} />
            </mesh>
          ))}
        </group>
      ))}

      {/* =================================================================== */}
      {/* 3. Industrial Exposed HVAC Air Ducts                                */}
      {/* =================================================================== */}
      {ductXPositions.map((dx) => (
        <group key={`hvac-duct-${dx}`} position={[dx, -0.75, 9]}>
          {/* Galvanized Spiral Air Duct Cylinder */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 42, 24]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.3} />
          </mesh>
          {/* Circular Duct Joint Bands every 4m */}
          {[-16, -12, -8, -4, 0, 4, 8, 12, 16].map((bz) => (
            <mesh key={`duct-band-${bz}`} position={[0, 0, bz]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.4, 0.4, 0.08, 24]} />
              <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
        </group>
      ))}

      {/* =================================================================== */}
      {/* 4. Professional Black Museum Track Lighting Rails                   */}
      {/* =================================================================== */}
      {[-21, -14, -7, 0, 7, 14, 21].map((tx) => (
        <group key={`track-${tx}`} position={[tx, -0.68, 9]}>
          <mesh>
            <boxGeometry args={[0.08, 0.06, 42]} />
            <meshStandardMaterial color="#090d16" metalness={0.95} roughness={0.15} />
          </mesh>
          {/* Directional Spot Canister Fixtures spaced along each track */}
          {[-18, -12, -6, 0, 6, 12, 18].map((spotZ) => (
            <group key={`canister-${spotZ}`} position={[0, -0.12, spotZ]}>
              {/* Fixture Arm */}
              <mesh position={[0, 0.06, 0]}>
                <cylinderGeometry args={[0.012, 0.012, 0.08, 8]} />
                <meshStandardMaterial color="#090d16" metalness={0.9} roughness={0.2} />
              </mesh>
              {/* Conical Snoot */}
              <mesh rotation={[0.4, 0, 0]}>
                <cylinderGeometry args={[0.05, 0.08, 0.16, 16]} />
                <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}
