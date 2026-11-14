'use client';

import React, { useState, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { ExhibitPlatformData } from '@/utils/types';
import { SpacecraftGLTF } from './SpacecraftGLTF';
import { Surveyor3Model } from './Surveyor3Model';
import { LunarProspectorModel } from './LunarProspectorModel';
import { ApolloLMDescentStageModel } from './ApolloLMDescentStageModel';
import { ApolloLRVModel } from './ApolloLRVModel';
import { ApolloALSEPModel } from './ApolloALSEPModel';
import { SojournerModel } from './SojournerModel';
import { SpiritRoverModel } from './SpiritRoverModel';
import { OpportunityRoverModel } from './OpportunityRoverModel';
import { PhoenixLanderModel } from './PhoenixLanderModel';
import { InSightLanderModel } from './InSightLanderModel';
import { soundSystem } from '@/utils/audio';

interface ExhibitionPlatformProps {
  platform: ExhibitPlatformData;
  isSelected: boolean;
  isInspectMode?: boolean;
  onSelect: (platform: ExhibitPlatformData) => void;
}

export function ExhibitionPlatform({
  platform,
  isSelected,
  isInspectMode = false,
  onSelect,
}: ExhibitionPlatformProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isResetBtnHovered, setIsResetBtnHovered] = useState(false);

  // Turntable animation & interaction refs (high performance, no re-render loops)
  const turntableRef = useRef<THREE.Group>(null);
  const rotationAngleRef = useRef(0);
  const isDraggingRef = useRef(false);
  const isResettingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const lastInteractionTimeRef = useRef(0);

  // Orientation of informational kiosk relative to the walkway concourse:
  // South row exhibits (z > 0) place kiosk at z = -2.05 facing North (Math.PI)
  // North row exhibits (z <= 0) place kiosk at z = 2.05 facing South (0)
  const isSouthRow = platform.platformPosition[2] > 0;
  const kioskPos: [number, number, number] = isSouthRow ? [0, 0, -2.05] : [0, 0, 2.05];
  const kioskRot: [number, number, number] = isSouthRow ? [0, Math.PI, 0] : [0, 0, 0];

  // Turntable smooth continuous auto-rotation & interactive drag handling
  useFrame((state, delta) => {
    if (isResettingRef.current) {
      // Smoothly slerp rotation back to initial 0 angle
      rotationAngleRef.current = THREE.MathUtils.damp(rotationAngleRef.current, 0, 8, delta);
      if (Math.abs(rotationAngleRef.current) < 0.003) {
        rotationAngleRef.current = 0;
        isResettingRef.current = false;
      }
    } else if (!isDraggingRef.current) {
      // Auto-rotation resumes after 3.5 seconds of user inactivity
      const now = performance.now() / 1000;
      if (now - lastInteractionTimeRef.current > 3.5) {
        // Continuous, majestic museum rotation rate (~0.14 rad/s)
        const rotSpeed = isInspectMode ? 0.35 : isHovered ? 0.22 : 0.14;
        rotationAngleRef.current += delta * rotSpeed;
      }
    }

    if (turntableRef.current) {
      turntableRef.current.rotation.y = rotationAngleRef.current;
    }
  });

  // Manual drag rotation callbacks
  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartAngleRef.current = rotationAngleRef.current;
    lastInteractionTimeRef.current = performance.now() / 1000;
    try {
      e.target?.setPointerCapture?.(e.pointerId);
    } catch {
      // Fallback if browser doesn't support pointer capture on canvas element
    }
    document.body.style.cursor = 'grabbing';
    soundSystem.playInteractionHint();
  };

  const handlePointerMove = (e: any) => {
    if (isDraggingRef.current) {
      e.stopPropagation();
      const deltaX = e.clientX - dragStartXRef.current;
      rotationAngleRef.current = dragStartAngleRef.current + deltaX * 0.008;
      lastInteractionTimeRef.current = performance.now() / 1000;
    }
  };

  const handlePointerUp = (e: any) => {
    if (isDraggingRef.current) {
      e.stopPropagation();
      isDraggingRef.current = false;
      lastInteractionTimeRef.current = performance.now() / 1000;
      try {
        e.target?.releasePointerCapture?.(e.pointerId);
      } catch {
        // Fallback
      }
      document.body.style.cursor = 'grab';
    }
  };

  const handleResetView = (e?: any) => {
    e?.stopPropagation?.();
    isResettingRef.current = true;
    lastInteractionTimeRef.current = performance.now() / 1000;
    soundSystem.playTabSwitch();
  };

  // High-Resolution 1024x640 Digital Museum Display Console Texture
  const kioskTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Helper: Rounded Rectangle
    const drawRoundRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      r: number,
      fill = true,
      stroke = false
    ) => {
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x, y, w, h, r);
      } else {
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.arcTo(x + w, y, x + w, y + r, r);
        ctx.lineTo(x + w, y + h - r);
        ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
        ctx.lineTo(x + r, y + h);
        ctx.arcTo(x, y + h, x, y + h - r, r);
        ctx.lineTo(x, y + r);
        ctx.arcTo(x, y, x + r, y, r);
        ctx.closePath();
      }
      if (fill) ctx.fill();
      if (stroke) ctx.stroke();
    };

    // Helper: Multiline Word-Wrapped Text
    const wrapText = (
      text: string,
      x: number,
      y: number,
      maxWidth: number,
      lineHeight: number,
      maxLines = 3
    ) => {
      const words = text.split(' ');
      let line = '';
      let currentY = y;
      let lineCount = 0;
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
          lineCount++;
          if (lineCount >= maxLines) {
            ctx.fillText(line.trim() + '…', x, currentY);
            return;
          }
          ctx.fillText(line.trim(), x, currentY);
          line = words[n] + ' ';
          currentY += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line.trim(), x, currentY);
    };

    // 1. Deep Space Museum Obsidian Glass Background
    const bgGradient = ctx.createLinearGradient(0, 0, 0, 640);
    bgGradient.addColorStop(0, '#070b14');
    bgGradient.addColorStop(1, '#0c1322');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle Hexagonal / Grid Matrix watermark
    ctx.strokeStyle = '#131e33';
    ctx.lineWidth = 1;
    for (let gx = 40; gx < 1000; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, 640);
      ctx.stroke();
    }
    for (let gy = 40; gy < 640; gy += 40) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(1024, gy);
      ctx.stroke();
    }

    // Top Illuminated Status Bar
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 0, 1024, 8);
    const topGlow = ctx.createLinearGradient(200, 0, 824, 0);
    topGlow.addColorStop(0, 'rgba(56, 189, 248, 0)');
    topGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.9)');
    topGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(200, 0, 624, 8);

    // Outer Screen Bezel Border
    ctx.strokeStyle = isSelected ? '#38bdf8' : '#1e293b';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, 1000, 616);

    // 2. Top Header Metadata Bar (Wing + Provenance)
    // Wing pill
    ctx.fillStyle = '#0f233d';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 1.5;
    drawRoundRect(40, 26, 260, 32, 6, true, true);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(platform.wing.toUpperCase(), 170, 46);

    // Provenance badge
    const isNasa = platform.modelType === 'nasa_official';
    ctx.fillStyle = isNasa ? '#064e3b' : '#0c2e4e';
    ctx.strokeStyle = isNasa ? '#10b981' : '#0284c7';
    ctx.lineWidth = 1.5;
    drawRoundRect(724, 26, 260, 32, 6, true, true);
    ctx.fillStyle = isNasa ? '#34d399' : '#38bdf8';
    ctx.font = 'bold 12px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      isNasa ? 'OFFICIAL NASA / JPL 3D MODEL' : 'HISTORICAL PROCEDURAL BLUEPRINT',
      854,
      46
    );

    // 3. Spacecraft Name & Mission Headline
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px system-ui, -apple-system, sans-serif';
    ctx.fillText(platform.name.toUpperCase(), 40, 104);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
    const missionTitle = platform.missionName || platform.category;
    ctx.fillText(missionTitle.toUpperCase(), 42, 132);

    // Subtle Divider Line
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 150);
    ctx.lineTo(984, 150);
    ctx.stroke();

    // 4. Four Core Mission Metrics Cards (Launch, Destination, Duration, Status)
    const cardData = [
      {
        label: 'LAUNCH DATE',
        value: platform.launchDate.split(' at ')[0],
      },
      {
        label: 'DESTINATION',
        value: platform.destination || 'Interplanetary Space',
      },
      {
        label: 'MISSION DURATION',
        value: platform.missionDuration || 'Extended Mission',
      },
      {
        label: 'CURRENT STATUS',
        value: platform.status,
      },
    ];

    const cardW = 224;
    const cardH = 110;
    const cardGap = 16;
    const startX = 40;
    const startY = 168;

    cardData.forEach((card, idx) => {
      const cx = startX + idx * (cardW + cardGap);
      // Card background
      ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.5;
      drawRoundRect(cx, startY, cardW, cardH, 8, true, true);

      // Top cyan accent indicator
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(cx + 12, startY, 40, 3);

      // Label
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 11px system-ui, -apple-system, sans-serif';
      ctx.fillText(card.label, cx + 14, startY + 28);

      // Value (Word wrapped if needed)
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 13px system-ui, -apple-system, sans-serif';
      wrapText(card.value, cx + 14, startY + 52, cardW - 24, 18, 3);
    });

    // 5. Highlight Fact Quote Card (Illuminated Museum Quote Banner)
    const quoteY = 300;
    const quoteH = 155;
    ctx.fillStyle = 'rgba(10, 18, 34, 0.85)';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.5;
    drawRoundRect(40, quoteY, 944, quoteH, 8, true, true);

    // Vertical solid cyan accent strip on left border
    ctx.fillStyle = '#0284c7';
    drawRoundRect(40, quoteY, 6, quoteH, 3, true, false);

    // Accent discovery label
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px system-ui, -apple-system, sans-serif';
    ctx.fillText('★ KEY SCIENTIFIC DISCOVERY & HISTORICAL HIGHLIGHT', 62, quoteY + 34);

    // Highlight Fact Quote
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 18px Georgia, serif';
    const factText = `"${platform.highlightFact || platform.historicalSignificance}"`;
    wrapText(factText, 62, quoteY + 68, 900, 28, 3);

    // 6. Interactive Action Cues & Controls (Bottom Footer)
    const footerY = 485;

    // Control 1: Reset View Pill
    ctx.fillStyle = '#0f233d';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 1.5;
    drawRoundRect(40, footerY, 240, 48, 8, true, true);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 13px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('↺  RESET ORIENTATION', 160, footerY + 29);

    // Control 2: Drag 360 Hint Pill
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    drawRoundRect(300, footerY, 340, 48, 8, true, true);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 13px system-ui, -apple-system, sans-serif';
    ctx.fillText('↔  CLICK & DRAG MODEL TO INSPECT 360°', 470, footerY + 29);

    // Control 3: Open Full Mission Archive CTA Pill
    ctx.fillStyle = isSelected ? '#0369a1' : '#0284c7';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    drawRoundRect(660, footerY, 324, 48, 8, true, true);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
    ctx.fillText('[ PRESS E TO OPEN FULL ARCHIVE ]', 822, footerY + 29);

    // Museum Reference ID at bottom right
    ctx.textAlign = 'left';
    ctx.fillStyle = '#475569';
    ctx.font = '11px monospace';
    ctx.fillText(`MUSEUM ID: NASA-${platform.id.toUpperCase()}`, 42, 608);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }, [
    platform.name,
    platform.missionName,
    platform.category,
    platform.wing,
    platform.modelType,
    platform.launchDate,
    platform.destination,
    platform.missionDuration,
    platform.status,
    platform.highlightFact,
    platform.historicalSignificance,
    platform.id,
    isSelected,
  ]);

  return (
    <group
      position={platform.platformPosition}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(platform);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setIsHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setIsHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* =================================================================== */}
      {/* 1. Base Architectural Plinth (Stepped Foundation)                   */}
      {/* =================================================================== */}
      {/* Lower Foundation Plinth Step */}
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.0, 2.15, 0.2, 36]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Upper Pedestal Table */}
      <mesh position={[0, 0.35, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.82, 1.88, 0.3, 36]} />
        <meshStandardMaterial
          color={isSelected ? '#f8fafc' : '#f1f5f9'}
          metalness={0.2}
          roughness={0.25}
        />
      </mesh>

      {/* Static Outer Bezel Ring with Chamfer */}
      <mesh position={[0, 0.51, 0]} receiveShadow>
        <cylinderGeometry args={[1.76, 1.82, 0.03, 48]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Recessed Cyan Illuminated Bearing Ring */}
      <mesh position={[0, 0.526, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.68, 1.74, 48]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={isSelected || isHovered ? 2.0 : 0.8}
        />
      </mesh>

      {/* =================================================================== */}
      {/* 2. Rotating Turntable Platter & Mounted Spacecraft Assembly          */}
      {/* =================================================================== */}
      <group
        ref={turntableRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* Mechanical Rotating Turntable Disc Platter */}
        <mesh position={[0, 0.535, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.66, 1.68, 0.03, 48]} />
          <meshStandardMaterial
            color="#0b111e"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>

        {/* Concentric Guide Ring on Turntable Surface */}
        <mesh position={[0, 0.551, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.25, 1.28, 48]} />
          <meshStandardMaterial
            color="#0284c7"
            emissive="#0284c7"
            emissiveIntensity={0.4}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>

        {/* Four Radial Alignment Degree Markings (0°, 90°, 180°, 270°) */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
          <mesh
            key={`radial-${i}`}
            position={[Math.sin(angle) * 1.45, 0.552, Math.cos(angle) * 1.45]}
            rotation={[-Math.PI / 2, 0, -angle]}
          >
            <planeGeometry args={[0.03, 0.22]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
          </mesh>
        ))}

        {/* Invisible Hit Cylinder for Smooth Manual Drag Rotation */}
        <mesh position={[0, 1.1, 0]} visible={false}>
          <cylinderGeometry args={[1.8, 1.8, 1.4, 16]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>

        {/* Authentic Spacecraft or Curated Procedural Model */}
        {platform.modelType === 'nasa_official' && platform.modelPath ? (
          <SpacecraftGLTF
            modelPath={platform.modelPath}
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_apollo_lm' ? (
          <ApolloLMDescentStageModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_apollo_lrv' ? (
          <ApolloLRVModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_apollo_alsep' ? (
          <ApolloALSEPModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_sojourner' ? (
          <SojournerModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_spirit' ? (
          <SpiritRoverModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_opportunity' ? (
          <OpportunityRoverModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_phoenix' ? (
          <PhoenixLanderModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_insight' ? (
          <InSightLanderModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : platform.id === 'platform_lunar_prospector' ? (
          <LunarProspectorModel
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        ) : (
          <Surveyor3Model
            isHovered={isHovered}
            isSelected={isSelected}
            isInspectMode={isSelected && isInspectMode}
            disableInternalRotation={true}
          />
        )}
      </group>

      {/* =================================================================== */}
      {/* 3. Wide Digital Museum Information Kiosk Console (1.15m x 0.72m)   */}
      {/* =================================================================== */}
      <group position={kioskPos} rotation={kioskRot}>
        {/* Dual Titanium Mounting Pillars */}
        <mesh position={[-0.42, 0.46, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.92, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0.42, 0.46, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.92, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Structural Crossbar Truss */}
        <mesh position={[0, 0.65, 0]} castShadow>
          <boxGeometry args={[0.88, 0.035, 0.035]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Base Floor Mounting Plates */}
        <mesh position={[-0.42, 0.02, 0]}>
          <cylinderGeometry args={[0.08, 0.09, 0.04, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.42, 0.02, 0]}>
          <cylinderGeometry args={[0.08, 0.09, 0.04, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Angled Digital Display Kiosk Housing (-35 deg reading angle) */}
        <mesh position={[0, 0.98, 0]} rotation={[-0.61, 0, 0]} castShadow>
          <boxGeometry args={[1.15, 0.72, 0.04]} />
          <meshStandardMaterial
            color="#090d16"
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>

        {/* High-Resolution Printed Archival Placard / Canvas Screen */}
        <mesh position={[0, 0.985, 0.022]} rotation={[-0.61, 0, 0]}>
          <planeGeometry args={[1.08, 0.65]} />
          {kioskTexture ? (
            <meshBasicMaterial map={kioskTexture} />
          ) : (
            <meshStandardMaterial
              color={isSelected ? '#38bdf8' : '#e2e8f0'}
              emissive={isSelected ? '#0284c7' : '#000000'}
              emissiveIntensity={isSelected ? 0.6 : 0.0}
              roughness={0.1}
            />
          )}
        </mesh>

        {/* Interactive 3D Reset Orientation Button on Kiosk */}
        <mesh
          position={[-0.34, 0.72, 0.18]}
          rotation={[-0.61, 0, 0]}
          onClick={handleResetView}
          onPointerOver={(e) => {
            e.stopPropagation();
            setIsResetBtnHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setIsResetBtnHovered(false);
          }}
        >
          <boxGeometry args={[0.26, 0.05, 0.02]} />
          <meshStandardMaterial
            color={isResetBtnHovered ? '#0284c7' : '#0f233d'}
            emissive="#38bdf8"
            emissiveIntensity={isResetBtnHovered ? 0.8 : 0.2}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}
