'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useLoader } from '@react-three/fiber';

export interface FramedWallPhotographProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  imageUrl: string;
  title: string;
  year: string;
  description: string;
  credit: string;
  frameWidth?: number;
  frameHeight?: number;
}

export function FramedWallPhotograph({
  position,
  rotation = [0, 0, 0],
  imageUrl,
  title,
  year,
  description,
  credit,
  frameWidth = 1.35,
  frameHeight = 0.9,
}: FramedWallPhotographProps) {
  // Load the NASA archival image texture
  const texture = useLoader(THREE.TextureLoader, imageUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  // Generate crisp curatorial placard canvas texture
  const labelTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 420;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Elegant gallery placard background (satin titanium / warm off-white)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 1024, 420);

    // Subtle dark border frame on placard
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 1012, 408);

    // NASA Meatball Red Accent Bar
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(40, 36, 6, 44);

    // Title
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText(title.toUpperCase(), 58, 64);

    // Date & Mission Line
    ctx.fillStyle = '#475569';
    ctx.font = '600 20px sans-serif';
    ctx.fillText(year.toUpperCase(), 58, 98);

    // Divider Rule
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 118);
    ctx.lineTo(984, 118);
    ctx.stroke();

    // Narrative Description (Wrapped Text)
    ctx.fillStyle = '#1e293b';
    ctx.font = '400 21px sans-serif';
    const words = description.split(' ');
    let line = '';
    let y = 158;
    const maxWidth = 930;
    const lineHeight = 32;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), 40, y);
        line = words[n] + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), 40, y);

    // Image Credit Footer
    ctx.fillStyle = '#64748b';
    ctx.font = 'italic 500 18px sans-serif';
    ctx.fillText(credit.toUpperCase(), 40, 384);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [title, year, description, credit]);

  const matBorder = 0.08;
  const imageWidth = frameWidth - matBorder * 2;
  const imageHeight = frameHeight - matBorder * 2;

  return (
    <group position={position} rotation={rotation}>
      {/* =================================================================== */}
      {/* 1. Physical Beveled Wall Frame                                      */}
      {/* =================================================================== */}
      {/* Outer Dark Charcoal / Anodized Aluminum Frame Moulding */}
      <mesh position={[0, 0, 0.025]} castShadow receiveShadow>
        <boxGeometry args={[frameWidth, frameHeight, 0.05]} />
        <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.7} />
      </mesh>

      {/* Recessed Matte Board (Passe-Partout) */}
      <mesh position={[0, 0, 0.046]}>
        <planeGeometry args={[frameWidth - 0.04, frameHeight - 0.04]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.9} metalness={0.05} />
      </mesh>

      {/* NASA Archival Photograph Canvas */}
      <mesh position={[0, 0, 0.048]}>
        <planeGeometry args={[imageWidth, imageHeight]} />
        <meshStandardMaterial map={texture} roughness={0.2} metalness={0.05} />
      </mesh>

      {/* Protective Museum Glass Sheen */}
      <mesh position={[0, 0, 0.051]}>
        <planeGeometry args={[imageWidth, imageHeight]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.08}
          roughness={0.05}
          metalness={0.1}
          transmission={0.92}
          reflectivity={0.8}
        />
      </mesh>

      {/* =================================================================== */}
      {/* 2. Curatorial Label Placard Below Frame                             */}
      {/* =================================================================== */}
      <group position={[0, -(frameHeight / 2 + 0.28), 0.02]}>
        {/* Metal Backplate with Beveled Edge */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.96, 0.38, 0.02]} />
          <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.8} />
        </mesh>

        {/* Placard Canvas Face */}
        {labelTexture && (
          <mesh position={[0, 0, 0.011]}>
            <planeGeometry args={[0.94, 0.36]} />
            <meshStandardMaterial map={labelTexture} roughness={0.4} metalness={0.1} />
          </mesh>
        )}

        {/* 4 Corner Brass Standoff Screws */}
        {[
          [-0.45, 0.16],
          [0.45, 0.16],
          [-0.45, -0.16],
          [0.45, -0.16],
        ].map(([sx, sy], idx) => (
          <mesh key={`standoff-${idx}`} position={[sx, sy, 0.015]}>
            <cylinderGeometry args={[0.008, 0.008, 0.01, 12]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* =================================================================== */}
      {/* 3. Dedicated Physical Picture Light Fixture                         */}
      {/* =================================================================== */}
      <group position={[0, frameHeight / 2 + 0.12, 0.14]}>
        {/* Horizontal Lamp Hood */}
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, frameWidth * 0.65, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Left Curved Mounting Stems */}
        <mesh position={[-frameWidth * 0.22, -0.06, -0.06]} rotation={[0.4, 0, 0]}>
          <cylinderGeometry args={[0.006, 0.006, 0.16, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Right Curved Mounting Stems */}
        <mesh position={[frameWidth * 0.22, -0.06, -0.06]} rotation={[0.4, 0, 0]}>
          <cylinderGeometry args={[0.006, 0.006, 0.16, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Soft Focused Downward Picture Light */}
        <pointLight
          position={[0, -0.05, 0.02]}
          intensity={0.65}
          distance={2.4}
          color="#fffbeb"
        />
      </group>
    </group>
  );
}
