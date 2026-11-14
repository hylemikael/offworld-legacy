'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export function SpaceEnvironment() {
  const earthRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  // Generate lightweight procedural textures for Earth and Clouds
  // Avoids downloading heavy multi-megabyte textures while maintaining smooth 60fps performance
  const { earthTexture, cloudsTexture } = useMemo(() => {
    // Earth Surface Canvas
    const eCanvas = document.createElement('canvas');
    eCanvas.width = 1024;
    eCanvas.height = 512;
    const eCtx = eCanvas.getContext('2d')!;

    // Ocean deep gradient
    const oceanGrad = eCtx.createLinearGradient(0, 0, 0, 512);
    oceanGrad.addColorStop(0, '#0a1d37');
    oceanGrad.addColorStop(0.5, '#0d284f');
    oceanGrad.addColorStop(1, '#08172c');
    eCtx.fillStyle = oceanGrad;
    eCtx.fillRect(0, 0, 1024, 512);

    // Procedural continents / landmasses
    eCtx.fillStyle = '#1c3d2f';
    // Simplified elegant continental land forms
    const drawLand = (cx: number, cy: number, r: number) => {
      eCtx.beginPath();
      eCtx.arc(cx, cy, r, 0, Math.PI * 2);
      eCtx.fill();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const subR = r * 0.55;
        const ox = cx + Math.cos(angle) * (r * 0.7);
        const oy = cy + Math.sin(angle) * (r * 0.6);
        eCtx.beginPath();
        eCtx.arc(ox, oy, subR, 0, Math.PI * 2);
        eCtx.fill();
      }
    };

    // Major landmass blobs
    eCtx.fillStyle = '#234433';
    drawLand(280, 190, 75); // Americas North
    drawLand(330, 310, 60); // Americas South
    drawLand(560, 180, 80); // Eurasia
    drawLand(550, 270, 70); // Africa
    drawLand(780, 310, 50); // Australia
    drawLand(720, 190, 65); // Asia East

    // Coastline highlights
    eCtx.strokeStyle = 'rgba(74, 144, 120, 0.4)';
    eCtx.lineWidth = 3;
    drawLand(280, 190, 78);
    drawLand(560, 180, 83);

    const earthTex = new THREE.CanvasTexture(eCanvas);
    earthTex.colorSpace = THREE.SRGBColorSpace;

    // Cloud Canvas
    const cCanvas = document.createElement('canvas');
    cCanvas.width = 1024;
    cCanvas.height = 512;
    const cCtx = cCanvas.getContext('2d')!;
    cCtx.fillStyle = 'rgba(0,0,0,0)';
    cCtx.fillRect(0, 0, 1024, 512);

    // Swirling cloud belts
    for (let y = 60; y < 450; y += 45) {
      for (let x = 0; x < 1024; x += 30) {
        const opacity = Math.sin((x / 1024) * Math.PI * 4 + y) * 0.25 + 0.35;
        cCtx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, Math.min(0.65, opacity))})`;
        cCtx.beginPath();
        const rw = 25 + (Math.sin(x + y) * 15);
        const rh = 12 + (Math.cos(x) * 6);
        cCtx.ellipse(x, y, rw, rh, (x % 30) * 0.05, 0, Math.PI * 2);
        cCtx.fill();
      }
    }

    const cloudsTex = new THREE.CanvasTexture(cCanvas);
    cloudsTex.colorSpace = THREE.SRGBColorSpace;

    return { earthTexture: earthTex, cloudsTexture: cloudsTex };
  }, []);

  // Optimized starfield points
  const starData = useMemo(() => {
    const count = 1800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Distribute points on spherical shell
      const radius = 110 + Math.random() * 30;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      // Star hues: mostly crisp white/silver, some soft blue, some faint warm
      const temp = Math.random();
      if (temp > 0.8) {
        // Pale blue
        colors[i * 3] = 0.8;
        colors[i * 3 + 1] = 0.9;
        colors[i * 3 + 2] = 1.0;
      } else if (temp < 0.15) {
        // Pale warm
        colors[i * 3] = 1.0;
        colors[i * 3 + 1] = 0.95;
        colors[i * 3 + 2] = 0.85;
      } else {
        // Pure silver/white
        const lum = 0.75 + Math.random() * 0.25;
        colors[i * 3] = lum;
        colors[i * 3 + 1] = lum;
        colors[i * 3 + 2] = lum;
      }
    }

    return { positions, colors };
  }, []);

  // Subtle orbital rotation
  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.008;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <group name="space-environment">
      {/* Background Starfield */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={starData.positions.length / 3}
            array={starData.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={starData.colors.length / 3}
            array={starData.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={1.2}
          vertexColors
          transparent
          opacity={0.88}
          sizeAttenuation
        />
      </points>

      {/* Distant Sun Glow Marker */}
      <mesh position={[45, 30, -55]}>
        <sphereGeometry args={[2.5, 16, 16]} />
        <meshBasicMaterial color="#fffbeb" />
      </mesh>
      {/* Corona halo */}
      <mesh position={[45, 30, -55]}>
        <sphereGeometry args={[5.2, 16, 16]} />
        <meshBasicMaterial
          color="#fde047"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Orbital Earth Representation */}
      <group position={[0, -22, -45]} ref={earthRef} rotation={[0.3, -0.8, -0.1]}>
        {/* Core Surface Sphere */}
        <mesh receiveShadow>
          <sphereGeometry args={[22, 64, 64]} />
          <meshStandardMaterial
            map={earthTexture}
            roughness={0.65}
            metalness={0.08}
          />
        </mesh>

        {/* Dynamic Atmospheric Cloud Layer */}
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[22.25, 48, 48]} />
          <meshStandardMaterial
            map={cloudsTexture}
            transparent
            opacity={0.55}
            blending={THREE.NormalBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Atmosphere Rayleigh Glow Rim */}
        <mesh>
          <sphereGeometry args={[22.6, 48, 48]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.16}
            side={THREE.BackSide}
          />
        </mesh>
      </group>
    </group>
  );
}
