'use client';

import React from 'react';

export function MuseumLighting() {
  return (
    <group name="museum-lighting">
      {/* Overall Interior Ambient Base */}
      <ambientLight intensity={0.7} color="#f8fafc" />

      {/* Primary Solar Directional Key Light (Streaming through panoramic windows) */}
      <directionalLight
        position={[45, 30, -55]}
        intensity={2.2}
        color="#fffbf5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={10}
        shadow-camera-far={120}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={25}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0005}
      />

      {/* Earth Limb Albedo Fill (Cool soft cyan-blue light bounced from Earth's clouds) */}
      <directionalLight
        position={[0, -15, -25]}
        intensity={0.9}
        color="#7dd3fc"
      />

      {/* Central Atrium Spotlight (Pioneer 10 Plinth [0, 0, -4]) */}
      <spotLight
        position={[0, 8.5, -4]}
        target-position={[0, 0, -4]}
        intensity={2.8}
        distance={18}
        angle={0.65}
        penumbra={0.7}
        color="#ffffff"
        castShadow
      />

      {/* =================================================================== */}
      {/* Dedicated Gallery Downlights for All 10 Exhibits                    */}
      {/* =================================================================== */}
      {/* Wing Alpha: Deep Space 1 Plinth [18, 0, -3] */}
      <spotLight
        position={[18, 7.0, -3]}
        target-position={[18, 0.5, -3]}
        intensity={2.0}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#f0f9ff"
      />

      {/* Wing Alpha: Stardust Plinth [23, 0, -3] */}
      <spotLight
        position={[23, 7.0, -3]}
        target-position={[23, 0.5, -3]}
        intensity={2.0}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#f0f9ff"
      />

      {/* Wing Alpha: Cassini–Huygens Plinth [28.5, 0, -3] */}
      <spotLight
        position={[28.5, 7.0, -3]}
        target-position={[28.5, 0.5, -3]}
        intensity={2.2}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#fdf4ff"
      />

      {/* Wing Alpha South: Galileo Plinth [18, 0, 4.5] */}
      <spotLight
        position={[18, 7.0, 4.5]}
        target-position={[18, 0.5, 4.5]}
        intensity={2.0}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#fffbeb"
      />

      {/* Wing Alpha South: NEAR Shoemaker Plinth [24, 0, 4.5] */}
      <spotLight
        position={[24, 7.0, 4.5]}
        target-position={[24, 0.5, 4.5]}
        intensity={2.0}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#f0f9ff"
      />

      {/* Wing Beta: Mars Global Surveyor Plinth [-18, 0, -3] */}
      <spotLight
        position={[-18, 7.0, -3]}
        target-position={[-18, 0.5, -3]}
        intensity={2.0}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#fff7ed"
      />

      {/* Wing Beta: Surveyor 3 Plinth [-23, 0, -3] */}
      <spotLight
        position={[-23, 7.0, -3]}
        target-position={[-23, 0.5, -3]}
        intensity={2.0}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#f8fafc"
      />

      {/* Wing Beta South: Magellan Plinth [-18, 0, 4.5] */}
      <spotLight
        position={[-18, 7.0, 4.5]}
        target-position={[-18, 0.5, 4.5]}
        intensity={2.0}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#fffbeb"
      />

      {/* Wing Beta South: Lunar Prospector Plinth [-24, 0, 4.5] */}
      <spotLight
        position={[-24, 7.0, 4.5]}
        target-position={[-24, 0.5, 4.5]}
        intensity={2.0}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#f0fdf4"
      />

      {/* =================================================================== */}
      {/* THE MOON GALLERY DEDICATED SPOTLIGHTS                               */}
      {/* =================================================================== */}
      {/* Apollo Lunar Module Descent Stage [-18, 0, 18] */}
      <spotLight
        position={[-18, 7.2, 18]}
        target-position={[-18, 0.5, 18]}
        intensity={2.6}
        distance={15}
        angle={0.65}
        penumbra={0.7}
        color="#f8fafc"
      />

      {/* Apollo Lunar Roving Vehicle [-9, 0, 24.5] */}
      <spotLight
        position={[-9, 7.0, 24.5]}
        target-position={[-9, 0.5, 24.5]}
        intensity={2.2}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#f1f5f9"
      />

      {/* Apollo ALSEP Science Station [-23, 0, 24.5] */}
      <spotLight
        position={[-23, 7.0, 24.5]}
        target-position={[-23, 0.5, 24.5]}
        intensity={2.2}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#f8fafc"
      />

      {/* =================================================================== */}
      {/* THE RED PLANET GALLERY DEDICATED SPOTLIGHTS                         */}
      {/* =================================================================== */}
      {/* Sojourner Rover [9, 0, 18] */}
      <spotLight
        position={[9, 7.0, 18]}
        target-position={[9, 0.5, 18]}
        intensity={2.2}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#fed7aa"
      />

      {/* Spirit Rover (MER-A) [18, 0, 18] */}
      <spotLight
        position={[18, 7.0, 18]}
        target-position={[18, 0.5, 18]}
        intensity={2.4}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#ffedd5"
      />

      {/* Opportunity Rover (MER-B) [26, 0, 18] */}
      <spotLight
        position={[26, 7.0, 18]}
        target-position={[26, 0.5, 18]}
        intensity={2.4}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#ffedd5"
      />

      {/* Phoenix Mars Lander [13, 0, 24.5] */}
      <spotLight
        position={[13, 7.0, 24.5]}
        target-position={[13, 0.5, 24.5]}
        intensity={2.2}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#fef3c7"
      />

      {/* InSight Lander [23, 0, 24.5] */}
      <spotLight
        position={[23, 7.0, 24.5]}
        target-position={[23, 0.5, 24.5]}
        intensity={2.2}
        distance={14}
        angle={0.6}
        penumbra={0.8}
        color="#ffedd5"
      />

      {/* Trans-Planetary Corridor Accent Illumination */}
      <pointLight position={[0, 6.5, 21.5]} intensity={1.1} distance={15} color="#e2e8f0" />
      <pointLight position={[-16, 6.5, 21.5]} intensity={0.9} distance={16} color="#f0f9ff" />
      <pointLight position={[17, 6.5, 21.5]} intensity={0.9} distance={16} color="#ffedd5" />

      {/* Soft Ambient Fill for Central Concourse & Corridors */}
      <pointLight position={[0, 6.5, 6]} intensity={0.9} distance={18} color="#e2e8f0" />
      <pointLight position={[10, 6.0, 0]} intensity={0.8} distance={14} color="#e2e8f0" />
      <pointLight position={[-10, 6.0, 0]} intensity={0.8} distance={14} color="#e2e8f0" />
    </group>
  );
}
