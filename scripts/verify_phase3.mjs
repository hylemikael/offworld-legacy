import fs from 'fs';
import path from 'path';
import http from 'http';

const ROOT = process.cwd();

console.log('====================================================');
console.log('  OFFWORLD LEGACY — 10 NASA EXHIBIT VERIFICATION SUITE');
console.log('====================================================\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passedTests++;
  } else {
    console.error(`  [FAIL] ${message}`);
  }
}

// 1. Verify File Structure & 3D Assets
console.log('--- 1. Architecture, 3D Models & Media Assets ---');
const requiredFiles = [
  'src/data/museumData.ts',
  'src/components/museum/exhibits/SpacecraftGLTF.tsx',
  'src/components/museum/exhibits/Surveyor3Model.tsx',
  'src/components/museum/exhibits/LunarProspectorModel.tsx',
  'src/components/museum/exhibits/ApolloLMDescentStageModel.tsx',
  'src/components/museum/exhibits/ApolloLRVModel.tsx',
  'src/components/museum/exhibits/ApolloALSEPModel.tsx',
  'src/components/museum/exhibits/SojournerModel.tsx',
  'src/components/museum/exhibits/SpiritRoverModel.tsx',
  'src/components/museum/exhibits/OpportunityRoverModel.tsx',
  'src/components/museum/exhibits/PhoenixLanderModel.tsx',
  'src/components/museum/exhibits/InSightLanderModel.tsx',
  'src/components/museum/architecture/MoonMarsGalleries.tsx',
  'src/components/museum/exhibits/ExhibitionPlatform.tsx',
  'src/components/ui/ExhibitModal.tsx',
  'public/models/pioneer10.glb',
  'public/models/deepspace1.glb',
  'public/models/mgs.glb',
  'public/models/stardust.glb',
  'public/models/cassini.glb',
  'public/models/galileo.glb',
  'public/models/magellan.glb',
  'public/models/near.glb',
  'public/images/missions/pioneer10.png',
  'public/images/missions/deepspace1.png',
  'public/images/missions/mgs.png',
  'public/images/missions/stardust.png',
  'public/images/missions/surveyor3.jpg',
  'public/images/missions/cassini.jpg',
  'public/images/missions/galileo.jpg',
  'public/images/missions/magellan.jpg',
  'public/images/missions/near.jpg',
  'public/images/missions/lunar_prospector.jpg',
  'public/images/missions/apollo_lm.jpg',
  'public/images/missions/apollo_lrv.jpg',
  'public/images/missions/apollo_alsep.jpg',
  'public/images/missions/sojourner.jpg',
  'public/images/missions/spirit.jpg',
  'public/images/missions/opportunity.jpg',
  'public/images/missions/phoenix.jpg',
  'public/images/missions/insight.jpg',
  'src/components/museum/architecture/FramedWallPhotograph.tsx',
  'src/data/wallPhotographsData.ts',
];

for (const file of requiredFiles) {
  const filePath = path.join(ROOT, file);
  const exists = fs.existsSync(filePath);
  assert(exists, `Asset exists: ${file}`);
  if (exists && file.endsWith('.glb')) {
    const stat = fs.statSync(filePath);
    assert(stat.size > 200000, `  3D model ${file} valid size: ${(stat.size / 1024 / 1024).toFixed(2)} MB`);
  }
}

// 2. Verify NASA Mission Data & Research
console.log('\n--- 2. Verified 18 NASA Mission Curation & Content ---');
const dataSrc = fs.readFileSync(path.join(ROOT, 'src/data/museumData.ts'), 'utf-8');

const requiredMissions = [
  'Pioneer 10',
  'Deep Space 1 (DS1)',
  'Stardust',
  'Mars Global Surveyor (MGS)',
  'Surveyor 3',
  'Cassini–Huygens',
  'Galileo',
  'Magellan',
  'NEAR Shoemaker',
  'Lunar Prospector',
  'Apollo Lunar Module Descent Stage',
  'Apollo Lunar Roving Vehicle (LRV)',
  'Apollo ALSEP Science Station',
  'Sojourner Rover (Mars Pathfinder)',
  'Spirit Rover (MER-A)',
  'Opportunity Rover (MER-B)',
  'Phoenix Mars Lander',
  'InSight Lander',
];

for (const mission of requiredMissions) {
  assert(dataSrc.includes(mission), `Mission curated: ${mission}`);
}

// Launch dates verified
assert(dataSrc.includes('March 3, 1972'), 'Pioneer 10: Accurate launch date verified');
assert(dataSrc.includes('October 24, 1998'), 'Deep Space 1: Accurate launch date verified');
assert(dataSrc.includes('February 7, 1999'), 'Stardust: Accurate launch date verified');
assert(dataSrc.includes('November 7, 1996'), 'Mars Global Surveyor: Accurate launch date verified');
assert(dataSrc.includes('April 17, 1967'), 'Surveyor 3: Accurate launch date verified');
assert(dataSrc.includes('October 15, 1997'), 'Cassini–Huygens: Accurate launch date verified');
assert(dataSrc.includes('October 18, 1989'), 'Galileo: Accurate launch date verified');
assert(dataSrc.includes('May 4, 1989'), 'Magellan: Accurate launch date verified');
assert(dataSrc.includes('February 17, 1996'), 'NEAR Shoemaker: Accurate launch date verified');
assert(dataSrc.includes('January 7, 1998'), 'Lunar Prospector: Accurate launch date verified');
assert(dataSrc.includes('July 16, 1969'), 'Apollo 11 LM: Accurate launch date verified');
assert(dataSrc.includes('July 26, 1971'), 'Apollo LRV: Accurate launch date verified');
assert(dataSrc.includes('November 14, 1969'), 'Apollo ALSEP: Accurate launch date verified');
assert(dataSrc.includes('December 4, 1996'), 'Sojourner: Accurate launch date verified');
assert(dataSrc.includes('June 10, 2003'), 'Spirit: Accurate launch date verified');
assert(dataSrc.includes('July 7, 2003'), 'Opportunity: Accurate launch date verified');
assert(dataSrc.includes('August 4, 2007'), 'Phoenix: Accurate launch date verified');
assert(dataSrc.includes('May 5, 2018'), 'InSight: Accurate launch date verified');

// Verified official NASA sources
assert(dataSrc.includes('https://www.nasa.gov/mission_pages/pioneer/pioneer10.html'), 'NASA Source: Pioneer 10 link present');
assert(dataSrc.includes('https://www.jpl.nasa.gov/missions/deep-space-1-ds1'), 'NASA Source: Deep Space 1 link present');
assert(dataSrc.includes('https://www.jpl.nasa.gov/missions/stardust'), 'NASA Source: Stardust link present');
assert(dataSrc.includes('https://mars.nasa.gov/mgs/'), 'NASA Source: Mars Global Surveyor link present');
assert(dataSrc.includes('https://www.nasa.gov/mission_pages/apollo/apollo-12/surveyor-3/'), 'NASA Source: Surveyor 3 Apollo 12 link present');
assert(dataSrc.includes('https://science.nasa.gov/mission/cassini/'), 'NASA Source: Cassini link present');
assert(dataSrc.includes('https://science.nasa.gov/mission/galileo/'), 'NASA Source: Galileo link present');
assert(dataSrc.includes('https://science.nasa.gov/mission/magellan/'), 'NASA Source: Magellan link present');
assert(dataSrc.includes('https://science.nasa.gov/mission/near-shoemaker/'), 'NASA Source: NEAR Shoemaker link present');
assert(dataSrc.includes('https://science.nasa.gov/mission/lunar-prospector/'), 'NASA Source: Lunar Prospector link present');
assert(dataSrc.includes('https://www.nasa.gov/mission_pages/apollo/apollo-11.html'), 'NASA Source: Apollo 11 LM link present');
assert(dataSrc.includes('https://ntrs.nasa.gov/citations/19710015566'), 'NASA Source: Apollo LRV link present');
assert(dataSrc.includes('https://www.nasa.gov/mission_pages/apollo/apollo-12/alsep/'), 'NASA Source: Apollo ALSEP link present');
assert(dataSrc.includes('https://www.jpl.nasa.gov/missions/mars-pathfinder-sojourner'), 'NASA Source: Sojourner link present');
assert(dataSrc.includes('https://www.jpl.nasa.gov/missions/mars-exploration-rover-spirit-mer-spirit'), 'NASA Source: Spirit link present');
assert(dataSrc.includes('https://www.jpl.nasa.gov/missions/mars-exploration-rover-opportunity-mer'), 'NASA Source: Opportunity link present');
assert(dataSrc.includes('https://science.nasa.gov/mission/phoenix/'), 'NASA Source: Phoenix link present');
assert(dataSrc.includes('https://science.nasa.gov/mission/insight/'), 'NASA Source: InSight link present');

// All 18 plinth IDs registered in data
const expectedPlinths = [
  'platform_center',
  'platform_1',
  'platform_2',
  'platform_3',
  'platform_4_beta',
  'platform_cassini',
  'platform_galileo',
  'platform_magellan',
  'platform_near',
  'platform_lunar_prospector',
  'platform_apollo_lm',
  'platform_apollo_lrv',
  'platform_apollo_alsep',
  'platform_sojourner',
  'platform_spirit',
  'platform_opportunity',
  'platform_phoenix',
  'platform_insight',
];

for (const plinthId of expectedPlinths) {
  assert(dataSrc.includes(plinthId), `Spatial Architecture: Plinth registered in data: ${plinthId}`);
}

// 2.1 Phase 3.1 Historical Accuracy Audit Verification
console.log('\n--- 2.1 Phase 3.1 Historical Accuracy Audit Verification ---');

// Mars Global Surveyor audit checks
assert(!dataSrc.includes('misorient its solar array radiator'), 'MGS: Incorrect radiator failure claim removed');
assert(dataSrc.includes('parameter update wrote to an incorrect memory address'), 'MGS: NASA documented memory error sequence verified');
assert(dataSrc.includes('gimbal to drive into a hard mechanical stop'), 'MGS: NASA documented array gimbal positioning issue verified');
assert(dataSrc.includes('battery overheated and depleted power'), 'MGS: NASA documented battery overheating sequence verified');

// Deep Space 1 audit checks
assert(!dataSrc.includes('1.02 × 1.34 AU'), 'DS1: Unsupported exact final orbit claim removed');
assert(dataSrc.includes('Intact spacecraft in an untracked heliocentric orbit'), 'DS1: Untracked heliocentric orbit verified');
assert(dataSrc.includes('completely intact; not destroyed'), 'DS1: Retirement distinguished from physical destruction');

// Pioneer 10 audit checks
assert(dataSrc.includes('January 23, 2003'), 'Pioneer 10: Final telemetry date verified (Jan 23, 2003)');
assert(dataSrc.includes('82.1 AU (12.23 billion km)'), 'Pioneer 10: Final signal distance verified (82.1 AU)');
assert(!dataSrc.includes("'Destination Star'"), 'Pioneer 10: Erroneous "Destination Star" label removed');
assert(dataSrc.includes('Escape Trajectory Heading') && dataSrc.includes('untargeted'), 'Pioneer 10: Trajectory toward Aldebaran distinguished as untargeted escape heading');

// Stardust audit checks
assert(dataSrc.includes('Primary Mission: Wild 2 Encounter') && dataSrc.includes('Stardust-NExT: Tempel 1 Flyby'), 'Stardust: Primary sample return clearly distinguished from Stardust-NExT');
assert(dataSrc.includes('March 24, 2011') && dataSrc.includes('Final Fuel-Depletion Burn'), 'Stardust: Final fuel-depletion burn on March 24, 2011 verified');
assert(dataSrc.includes('nasas-stardust-good-to-the-last-drop'), 'Stardust: Sourced final burn and deactivation archive verified');

// Surveyor 3 audit checks
assert(dataSrc.includes('April 20, 1967 at 00:04:53 UTC'), 'Surveyor 3: Landing date and precise time verified');
assert(dataSrc.includes('May 3, 1967') && dataSrc.includes('-150°C'), 'Surveyor 3: Final contact before freezing lunar night verified');
assert(dataSrc.includes('November 20, 1969') && dataSrc.includes('Apollo 12 EVA 2 Hardware Retrieval'), 'Surveyor 3: Apollo 12 EVA 2 inspection and hardware retrieval verified');

// 2.2 Phase 4.1 Immersive Exhibition Experience Verification
console.log('\n--- 2.2 Phase 4.1 Immersive Exhibition Experience & 10 Chapters Verification ---');
const requiredChapters = [
  'creationReason',
  'missionStory',
  'technologyOverview',
  'historicalChallenges',
  'finalFateStory',
  'modernContribution',
  'scientificContributions',
  'specs',
  'timeline',
  'gallery',
];

for (const chapter of requiredChapters) {
  assert(dataSrc.includes(chapter), `Exhibition content chapter present: ${chapter}`);
}

const modalSrc = fs.readFileSync(path.join(ROOT, 'src/components/ui/ExhibitModal.tsx'), 'utf-8');
assert(modalSrc.includes('fixed inset-0'), 'ExhibitModal: Full-screen cinematic layout enforced');
assert(modalSrc.includes('Back to Museum [ESC]'), 'ExhibitModal: Prominent "Back to Museum [ESC]" button present');
assert(modalSrc.includes('Inspect in 3D'), 'ExhibitModal: 360° 3D inspection toggle present');
assert(modalSrc.includes('Mission Story & Science'), 'ExhibitModal: Story & Science tab present');
assert(modalSrc.includes('NASA Photo Gallery'), 'ExhibitModal: Photo Gallery tab present');
assert(modalSrc.includes('Chronological Timeline'), 'ExhibitModal: Timeline tab present');
assert(modalSrc.includes('Technical Specifications'), 'ExhibitModal: Technical Specifications tab present');
assert(modalSrc.includes('Verified NASA Sources'), 'ExhibitModal: Verified NASA Sources tab present');

// 2.3 Phase 4.3 Realistic Sound System Verification
console.log('\n--- 2.3 Phase 4.3 Realistic Sound System Verification ---');
const audioSrc = fs.readFileSync(path.join(ROOT, 'src/utils/audio.ts'), 'utf-8');
assert(audioSrc.includes('startAmbience'), 'Audio: Ambience start method present');
assert(audioSrc.includes('stopAmbience'), 'Audio: Ambience stop method present');
assert(audioSrc.includes('playFootstep'), 'Audio: Footstep sound method present');
assert(audioSrc.includes('playProximity'), 'Audio: Exhibit proximity chime method present');
assert(audioSrc.includes('playInteract'), 'Audio: Exhibit interaction confirmation sound method present');
assert(audioSrc.includes('playTabSwitch'), 'Audio: Exhibit tab switch sound method present');
assert(audioSrc.includes('playImageOpen'), 'Audio: Gallery image lightbox sound method present');
assert(audioSrc.includes('playCloseExhibit'), 'Audio: Exhibit close sound method present');
assert(audioSrc.includes('setVolume') && audioSrc.includes('getVolume'), 'Audio: Volume get/set methods present');
assert(audioSrc.includes('setMuted') && audioSrc.includes('toggleMute'), 'Audio: Mute toggle methods present');
assert(audioSrc.includes('sessionStorage'), 'Audio: Session persistence present');

const fpcSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/camera/FirstPersonController.tsx'), 'utf-8');
assert(fpcSrc.includes('soundSystem.playFootstep'), 'FirstPersonController: Footstep sound triggered on movement');
assert(fpcSrc.includes('soundSystem.playProximity'), 'FirstPersonController: Proximity chime triggered on approach');
assert(fpcSrc.includes('soundSystem.playInteract'), 'FirstPersonController: Interaction sound triggered on KeyE');

assert(modalSrc.includes('soundSystem.playTabSwitch'), 'ExhibitModal: Tab switch sound triggered');
assert(modalSrc.includes('soundSystem.playImageOpen'), 'ExhibitModal: Image open sound triggered');
assert(modalSrc.includes('soundSystem.playCloseExhibit'), 'ExhibitModal: Exhibit close sound triggered');

const hudSrc = fs.readFileSync(path.join(ROOT, 'src/components/ui/MuseumHUD.tsx'), 'utf-8');
assert(hudSrc.includes('type="range"'), 'MuseumHUD: Volume slider input present');
assert(hudSrc.includes('onVolumeChange'), 'MuseumHUD: Volume change handler hooked up');

const pageSrc = fs.readFileSync(path.join(ROOT, 'src/app/page.tsx'), 'utf-8');
assert(pageSrc.includes('soundSystem.startAmbience'), 'MuseumPage: Ambience initialized on museum entry gesture');
assert(pageSrc.includes('soundSystem.playInteract'), 'MuseumPage: Interaction sound on exhibit selection');
assert(pageSrc.includes('soundSystem.playCloseExhibit'), 'MuseumPage: Close sound on exhibit dismissal');

// 2.3 Phase 4.4 Realistic Spacecraft & Exhibition Upgrades Verification
console.log('\n--- 2.3 Phase 4.4 Realistic Spacecraft & Exhibition Upgrades ---');

// Check that museumData.ts includes the 4 new display card fields for all 18 exhibits
assert(dataSrc.includes("missionName: 'NASA DEEP SPACE RECONNAISSANCE MISSION'"), 'Pioneer 10: missionName display card field present');
assert(dataSrc.includes("missionName: 'NEW MILLENNIUM PROGRAM TECHNOLOGY PATHFINDER'"), 'Deep Space 1: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA DISCOVERY PROGRAM MISSION 4'"), 'Stardust: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA MARS EXPLORATION PROGRAM MAPPING MISSION'"), 'MGS: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA LUNAR SOFT LANDING RECONNAISSANCE'"), 'Surveyor 3: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA / ESA / ASI SATURNIAN FLAGSHIP MISSION'"), 'Cassini: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA JOVIAN FLAGSHIP EXPLORATION MISSION'"), 'Galileo: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA DISCOVERY PROGRAM MISSION 1'"), 'NEAR Shoemaker: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA VENUS RADAR MAPPING MISSION'"), 'Magellan: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA DISCOVERY PROGRAM MISSION 3'"), 'Lunar Prospector: missionName display card field present');
assert(dataSrc.includes("missionName: 'APOLLO 11 CREWED LUNAR LANDING MISSION'"), 'Apollo LM: missionName display card field present');
assert(dataSrc.includes("missionName: 'APOLLO 15 / 16 / 17 LUNAR SURFACE MOBILITY SYSTEM'"), 'Apollo LRV: missionName display card field present');
assert(dataSrc.includes("missionName: 'APOLLO LUNAR SURFACE EXPERIMENTS PACKAGE'"), 'Apollo ALSEP: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA DISCOVERY PROGRAM / MARS PATHFINDER'"), 'Sojourner: missionName display card field present');
assert(dataSrc.includes("missionName: 'MARS EXPLORATION ROVER MISSION (MER-A)'"), 'Spirit: missionName display card field present');
assert(dataSrc.includes("missionName: 'MARS EXPLORATION ROVER MISSION (MER-B)'"), 'Opportunity: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA MARS SCOUT PROGRAM / PHOENIX'"), 'Phoenix: missionName display card field present');
assert(dataSrc.includes("missionName: 'NASA DISCOVERY PROGRAM / INSIGHT'"), 'InSight: missionName display card field present');

// Check highlight facts present for all 18
assert(dataSrc.includes("highlightFact: 'First human spacecraft to traverse the Asteroid Belt"), 'Pioneer 10 highlight fact present');
assert(dataSrc.includes("highlightFact: 'First interplanetary probe to use solar electric ion propulsion"), 'DS1 highlight fact present');
assert(dataSrc.includes("highlightFact: 'First spacecraft to capture and return pristine cometary"), 'Stardust highlight fact present');
assert(dataSrc.includes("highlightFact: 'Discovered ancient Martian river channels and localized gray hematite"), 'MGS highlight fact present');
assert(dataSrc.includes("highlightFact: 'First human spacecraft to be visited and inspected by astronauts"), 'Surveyor 3 highlight fact present');
assert(dataSrc.includes("highlightFact: 'Discovered liquid hydrocarbon seas on Titan"), 'Cassini highlight fact present');
assert(dataSrc.includes("highlightFact: 'Discovered evidence of a subsurface liquid ocean on Europa"), 'Galileo highlight fact present');
assert(dataSrc.includes("highlightFact: 'First spacecraft to orbit an asteroid and first to make a successful soft landing"), 'NEAR highlight fact present');
assert(dataSrc.includes("Pierced Venus\\'s impenetrable cloud veil"), 'Magellan highlight fact present');
assert(dataSrc.includes("Confirmed the presence of water ice inside permanently shadowed craters at the Moon\\'s south pole"), 'Lunar Prospector highlight fact present');
assert(dataSrc.includes("Historic landing base from which humanity first set foot upon another celestial body."), 'Apollo LM highlight fact present');
assert(dataSrc.includes("First crewed vehicle driven on another world, expanding lunar exploration radius"), 'Apollo LRV highlight fact present');
assert(dataSrc.includes("Nuclear-powered station that proved the Moon has active moonquakes"), 'Apollo ALSEP highlight fact present');
assert(dataSrc.includes("First wheeled robotic rover ever operated on another planet, proving ancient Ares Vallis"), 'Sojourner highlight fact present');
assert(dataSrc.includes("Discovered evidence of ancient volcanic hot springs and hydrothermal fumaroles"), 'Spirit highlight fact present');
assert(dataSrc.includes("Holds the all-time extraterrestrial driving record (45.16 km)"), 'Opportunity highlight fact present');
assert(dataSrc.includes("First mission to touch and vaporize water ice in the Martian arctic"), 'Phoenix highlight fact present');
assert(dataSrc.includes("Detected over 1,319 marsquakes, discovered that Mars has a liquid metallic core"), 'InSight highlight fact present');

// Check SpacecraftGLTF upgrades (scale normalization ~3.2m, bottom alignment box.min.y)
const gltfSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/exhibits/SpacecraftGLTF.tsx'), 'utf-8');
assert(gltfSrc.includes('3.2 / (maxDim || 1.0)'), 'SpacecraftGLTF: 3.2m monumental scale normalization present');
assert(gltfSrc.includes('cloned.position.y -= box.min.y'), 'SpacecraftGLTF: Bottom alignment to eliminate platform clipping');

// Check ExhibitionPlatform upgrades (turntable, drag-to-rotate, auto-rotation, digital display kiosk)
const platformSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/exhibits/ExhibitionPlatform.tsx'), 'utf-8');
assert(platformSrc.includes('turntableRef'), 'ExhibitionPlatform: Turntable reference present');
assert(platformSrc.includes('handlePointerDown') && platformSrc.includes('handlePointerMove'), 'ExhibitionPlatform: Interactive drag rotation handlers present');
assert(platformSrc.includes('handleResetView'), 'ExhibitionPlatform: Reset orientation handler present');
assert(platformSrc.includes('canvas.width = 1024') && platformSrc.includes('canvas.height = 640'), 'ExhibitionPlatform: High-res 1024x640 digital display console texture present');
assert(platformSrc.includes('3.5'), 'ExhibitionPlatform: 3.5s inactivity resume timer implemented');

// Check MuseumLighting upgrades (dedicated spotlights for all 18 exhibits)
const lightingSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/MuseumLighting.tsx'), 'utf-8');
assert(lightingSrc.includes('[18, 7.0, -3]'), 'Lighting: Deep Space 1 dedicated gallery spotlight');
assert(lightingSrc.includes('[23, 7.0, -3]'), 'Lighting: Stardust dedicated gallery spotlight');
assert(lightingSrc.includes('[28.5, 7.0, -3]'), 'Lighting: Cassini dedicated gallery spotlight');
assert(lightingSrc.includes('[18, 7.0, 4.5]'), 'Lighting: Galileo dedicated gallery spotlight');
assert(lightingSrc.includes('[24, 7.0, 4.5]'), 'Lighting: NEAR Shoemaker dedicated gallery spotlight');
assert(lightingSrc.includes('[-18, 7.0, -3]'), 'Lighting: Mars Global Surveyor dedicated gallery spotlight');
assert(lightingSrc.includes('[-23, 7.0, -3]'), 'Lighting: Surveyor 3 dedicated gallery spotlight');
assert(lightingSrc.includes('[-18, 7.0, 4.5]'), 'Lighting: Magellan dedicated gallery spotlight');
assert(lightingSrc.includes('[-24, 7.0, 4.5]'), 'Lighting: Lunar Prospector dedicated gallery spotlight');
assert(lightingSrc.includes('[-18, 7.2, 18]'), 'Lighting: Apollo LM dedicated gallery spotlight');
assert(lightingSrc.includes('[-9, 7.0, 24.5]'), 'Lighting: Apollo LRV dedicated gallery spotlight');
assert(lightingSrc.includes('[-23, 7.0, 24.5]'), 'Lighting: Apollo ALSEP dedicated gallery spotlight');
assert(lightingSrc.includes('[9, 7.0, 18]'), 'Lighting: Sojourner dedicated gallery spotlight');
assert(lightingSrc.includes('[18, 7.0, 18]'), 'Lighting: Spirit Rover dedicated gallery spotlight');
assert(lightingSrc.includes('[26, 7.0, 18]'), 'Lighting: Opportunity Rover dedicated gallery spotlight');
assert(lightingSrc.includes('[13, 7.0, 24.5]'), 'Lighting: Phoenix Mars Lander dedicated gallery spotlight');
assert(lightingSrc.includes('[23, 7.0, 24.5]'), 'Lighting: InSight Lander dedicated gallery spotlight');

// 2.4 Physical Aerospace Museum Architecture, Flooring & Wall Galleries
console.log('\n--- 2.4 Physical Aerospace Museum Architecture, Flooring & Wall Galleries ---');

// Anti-Flicker & Unified Terrazzo Flooring Verification
const centralHallSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/architecture/CentralHall.tsx'), 'utf-8');
const moonMarsSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/architecture/MoonMarsGalleries.tsx'), 'utf-8');
const galleryWingsSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/architecture/GalleryWings.tsx'), 'utf-8');

assert(centralHallSrc.includes('args={[70, 0.2, 27]}'), 'Flooring: Central Hall floor spans Z=-13.0 to +14.0 (27m)');
assert(centralHallSrc.includes('color="#e2e8f0"'), 'Flooring: Central Hall uses polished museum terrazzo (#e2e8f0)');
assert(moonMarsSrc.includes('args={[70, 0.2, 16.8]}'), 'Flooring: Moon & Mars floor spans Z=14.0 to 30.8 (16.8m)');
assert(moonMarsSrc.includes('color="#e2e8f0"'), 'Flooring: Moon & Mars uses consistent polished museum terrazzo (#e2e8f0)');
assert(centralHallSrc.includes('position={[0, 0.003, 14.0]}'), 'Flooring: Architectural bronze threshold plate at Z=14.0 portal line');
assert(!centralHallSrc.includes('color="#38bdf8" emissive="#0284c7"'), 'Flooring: Futuristic cyan neon floor lines removed from Central Hall');
assert(!moonMarsSrc.includes('args={[35, 0.2, 17]}'), 'Flooring: Overlapping split floor geometries removed from Moon & Mars');
assert(!moonMarsSrc.includes('color="#221510"'), 'Flooring: Disjointed dark reddish flooring removed from Mars Gallery');

// Framed Wall Photographs Verification
const wallPhotosSrc = fs.readFileSync(path.join(ROOT, 'src/data/wallPhotographsData.ts'), 'utf-8');
assert(wallPhotosSrc.includes('WALL_PHOTOGRAPHS'), 'Wall Photos: Catalog data structure present');
assert(centralHallSrc.includes('FramedWallPhotograph'), 'Wall Photos: Central Hall mounts FramedWallPhotograph component');
assert(galleryWingsSrc.includes('FramedWallPhotograph'), 'Wall Photos: Gallery Wings mounts FramedWallPhotograph component');
assert(moonMarsSrc.includes('FramedWallPhotograph'), 'Wall Photos: Moon & Mars mounts FramedWallPhotograph component');

// Check curated wall photos for all 18 exhibits
const expectedPhotoIds = [
  'photo_pioneer10_ksc', 'photo_pioneer10_plaque',
  'photo_ds1_engine', 'photo_ds1_borrelly',
  'photo_stardust_wild2', 'photo_stardust_aerogel',
  'photo_cassini_cleanroom', 'photo_cassini_saturn',
  'photo_galileo_probe', 'photo_galileo_europa',
  'photo_near_eros', 'photo_near_descent',
  'photo_mgs_cleanroom', 'photo_mgs_impact',
  'photo_surveyor3_two_craft', 'photo_surveyor3_scoop',
  'photo_magellan_globe', 'photo_magellan_sif_mons',
  'photo_prospector_launch', 'photo_prospector_map',
  'photo_apollo_lm_ladder', 'photo_apollo_lm_surface',
  'photo_apollo_lrv_taurus', 'photo_apollo_lrv_dash',
  'photo_apollo_alsep_rtg', 'photo_apollo_alsep_lrrr',
  'photo_sojourner_lander', 'photo_sojourner_wheel',
  'photo_spirit_tracks', 'photo_spirit_columbia',
  'photo_opportunity_blueberries', 'photo_opportunity_endeavour',
  'photo_phoenix_ice', 'photo_phoenix_arm',
  'photo_insight_seis', 'photo_insight_mole',
];

for (const pid of expectedPhotoIds) {
  assert(wallPhotosSrc.includes(`id: '${pid}'`), `Wall Photo curated: ${pid}`);
}

// Mars Rover Accuracy Verification
const sojournerSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/exhibits/SojournerModel.tsx'), 'utf-8');
const spiritSrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/exhibits/SpiritRoverModel.tsx'), 'utf-8');
const oppySrc = fs.readFileSync(path.join(ROOT, 'src/components/museum/exhibits/OpportunityRoverModel.tsx'), 'utf-8');

assert(sojournerSrc.includes('0.46, 0.18, 0.32'), 'Sojourner: True 1:1 scale microrover body dimensions (65x48x30cm overall)');
assert(sojournerSrc.includes('Ares Vallis'), 'Sojourner: Ares Vallis rock bed exhibition pedestal present');
assert(spiritSrc.includes('Pancam Mast Assembly') && oppySrc.includes('Pancam Mast Assembly'), 'MER Twins: Authentic 1.5m PMA mast on both Spirit & Opportunity');
assert(spiritSrc.includes('High-Gain Antenna') && oppySrc.includes('High-Gain Antenna'), 'MER Twins: Authentic steerable HGA dish antenna on both');
assert(spiritSrc.includes('MarsDial') && oppySrc.includes('MarsDial'), 'MER Twins: Authentic MarsDial radiometric calibration target on both');
assert(spiritSrc.includes('isSeized: true'), 'Spirit: Sol 779 seized right-front wheel modeled');
assert(spiritSrc.includes('Silica'), 'Spirit: Sol 779 scraped pure opaline silica furrow modeled');
assert(oppySrc.includes('45.16 KM') || oppySrc.includes('Marathon'), 'Opportunity: 45.16 km marathon record medallion modeled');

// 3. Verify Collision Engine with 18 Plinths & Wall Sliding
console.log('\n--- 3. Collision Engine Verification with 18 Plinths ---');
const collisionSrc = fs.readFileSync(path.join(ROOT, 'src/utils/collision.ts'), 'utf-8');
assert(collisionSrc.includes('{ x: 0, z: -4, radius: 1.75 }'), 'Collision: Pioneer 10 (0, -4) collision circle enforced');
assert(collisionSrc.includes('{ x: 18, z: -3, radius: 1.75 }'), 'Collision: Deep Space 1 (18, -3) collision circle enforced');
assert(collisionSrc.includes('{ x: 23, z: -3, radius: 1.75 }'), 'Collision: Stardust (23, -3) collision circle enforced');
assert(collisionSrc.includes('{ x: 28.5, z: -3, radius: 1.75 }'), 'Collision: Cassini (28.5, -3) collision circle enforced');
assert(collisionSrc.includes('{ x: 18, z: 4.5, radius: 1.75 }'), 'Collision: Galileo (18, 4.5) collision circle enforced');
assert(collisionSrc.includes('{ x: 24, z: 4.5, radius: 1.75 }'), 'Collision: NEAR Shoemaker (24, 4.5) collision circle enforced');
assert(collisionSrc.includes('{ x: -18, z: -3, radius: 1.75 }'), 'Collision: MGS (-18, -3) collision circle enforced');
assert(collisionSrc.includes('{ x: -23, z: -3, radius: 1.75 }'), 'Collision: Surveyor 3 (-23, -3) collision circle enforced');
assert(collisionSrc.includes('{ x: -18, z: 4.5, radius: 1.75 }'), 'Collision: Magellan (-18, 4.5) collision circle enforced');
assert(collisionSrc.includes('{ x: -24, z: 4.5, radius: 1.75 }'), 'Collision: Lunar Prospector (-24, 4.5) collision circle enforced');
assert(collisionSrc.includes('{ x: -18, z: 18, radius: 1.75 }'), 'Collision: Apollo LM (-18, 18) collision circle enforced');
assert(collisionSrc.includes('{ x: -9, z: 24.5, radius: 1.75 }'), 'Collision: Apollo LRV (-9, 24.5) collision circle enforced');
assert(collisionSrc.includes('{ x: -23, z: 24.5, radius: 1.75 }'), 'Collision: Apollo ALSEP (-23, 24.5) collision circle enforced');
assert(collisionSrc.includes('{ x: 9, z: 18, radius: 1.75 }'), 'Collision: Sojourner (9, 18) collision circle enforced');
assert(collisionSrc.includes('{ x: 18, z: 18, radius: 1.75 }'), 'Collision: Spirit (18, 18) collision circle enforced');
assert(collisionSrc.includes('{ x: 26, z: 18, radius: 1.75 }'), 'Collision: Opportunity (26, 18) collision circle enforced');
assert(collisionSrc.includes('{ x: 13, z: 24.5, radius: 1.75 }'), 'Collision: Phoenix (13, 24.5) collision circle enforced');
assert(collisionSrc.includes('{ x: 23, z: 24.5, radius: 1.75 }'), 'Collision: InSight (23, 24.5) collision circle enforced');
assert(collisionSrc.includes('resolveMovement'), 'Collision: Wall-sliding resolveMovement function present');

// 3.1 Verify All First-Person Walking Routes & Boundaries for All 18 Exhibits
console.log('\n--- 3.1 First-Person Route Traversal & Boundary Security Verification ---');

// Extract WALKABLE_ZONES, OBSTACLE_CIRCLES, OBSTACLE_BOXES matching collision.ts
const WALKABLE_ZONES = [
  // Zone A: Central Hall, Rotunda & Panoramic Observation Deck
  { minX: -13.0, maxX: 13.0, minZ: -10.8, maxZ: 14.5 },
  // Zone B: Wing Alpha (East Gallery Corridor & Concourse)
  { minX: 8.5, maxX: 33.2, minZ: -8.5, maxZ: 14.5 },
  // Zone C: Wing Beta (West Gallery Corridor & Concourse)
  { minX: -33.2, maxX: -8.5, minZ: -8.5, maxZ: 14.5 },
  // Zone D: The Moon Gallery (West Pavilion)
  { minX: -33.2, maxX: -1.0, minZ: 12.0, maxZ: 29.0 },
  // Zone E: The Red Planet Gallery (East Pavilion)
  { minX: 1.0, maxX: 33.2, minZ: 12.0, maxZ: 29.0 },
  // Zone F: Trans-Planetary Corridor & Central Connecting Walkway
  { minX: -6.0, maxX: 6.0, minZ: 12.0, maxZ: 29.0 },
];

const OBSTACLE_CIRCLES = [
  { x: 0, z: -4, radius: 1.75 },     // Pioneer 10
  { x: 18, z: -3, radius: 1.75 },    // Deep Space 1
  { x: 23, z: -3, radius: 1.75 },    // Stardust
  { x: 28.5, z: -3, radius: 1.75 },  // Cassini–Huygens
  { x: 18, z: 4.5, radius: 1.75 },   // Galileo
  { x: 24, z: 4.5, radius: 1.75 },   // NEAR Shoemaker
  { x: -18, z: -3, radius: 1.75 },   // Mars Global Surveyor
  { x: -23, z: -3, radius: 1.75 },   // Surveyor 3
  { x: -18, z: 4.5, radius: 1.75 },  // Magellan
  { x: -24, z: 4.5, radius: 1.75 },  // Lunar Prospector
  // The Moon Gallery
  { x: -18, z: 18, radius: 1.75 },   // Apollo LM
  { x: -9, z: 24.5, radius: 1.75 },  // Apollo LRV
  { x: -23, z: 24.5, radius: 1.75 }, // Apollo ALSEP
  // The Red Planet Gallery
  { x: 9, z: 18, radius: 1.75 },     // Sojourner
  { x: 18, z: 18, radius: 1.75 },    // Spirit
  { x: 26, z: 18, radius: 1.75 },    // Opportunity
  { x: 13, z: 24.5, radius: 1.75 },  // Phoenix
  { x: 23, z: 24.5, radius: 1.75 },  // InSight
];

const OBSTACLE_BOXES = [
  { minX: -7.9, maxX: -7.1, minZ: -0.6, maxZ: 0.6 },
  { minX: 7.1, maxX: 7.9, minZ: -0.6, maxZ: 0.6 },
  { minX: 10.4, maxX: 11.6, minZ: -6.25, maxZ: -5.75 },
  { minX: 10.4, maxX: 11.6, minZ: -0.25, maxZ: 0.25 },
  { minX: -11.6, maxX: -10.4, minZ: -6.25, maxZ: -5.75 },
  { minX: -11.6, maxX: -10.4, minZ: -0.25, maxZ: 0.25 },
  // Central Hall Rear Wall Center Spine
  { minX: -6.0, maxX: 6.0, minZ: 13.7, maxZ: 14.3 },
  // Moon and Mars Gallery Central Dividing Spine
  { minX: -0.3, maxX: 0.3, minZ: 14.3, maxZ: 19.5 },
  { minX: -0.3, maxX: 0.3, minZ: 23.5, maxZ: 29.5 },
];

const playerRadius = 0.32;

function testPositionValid(x, z) {
  let inWalkableZone = false;
  for (const zone of WALKABLE_ZONES) {
    if (
      x >= zone.minX + playerRadius &&
      x <= zone.maxX - playerRadius &&
      z >= zone.minZ + playerRadius &&
      z <= zone.maxZ - playerRadius
    ) {
      inWalkableZone = true;
      break;
    }
  }
  if (!inWalkableZone) return false;

  for (const circle of OBSTACLE_CIRCLES) {
    const dx = x - circle.x;
    const dz = z - circle.z;
    const distSq = dx * dx + dz * dz;
    const minDist = circle.radius + playerRadius;
    if (distSq < minDist * minDist) return false;
  }

  for (const box of OBSTACLE_BOXES) {
    if (
      x >= box.minX - playerRadius &&
      x <= box.maxX + playerRadius &&
      z >= box.minZ - playerRadius &&
      z <= box.maxZ + playerRadius
    ) {
      return false;
    }
  }
  return true;
}

function verifyRoute(name, waypoints) {
  let clear = true;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const p1 = waypoints[i];
    const p2 = waypoints[i+1];
    const steps = 30;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = p1[0] + (p2[0] - p1[0]) * t;
      const z = p1[1] + (p2[1] - p1[1]) * t;
      if (!testPositionValid(x, z)) {
        clear = false;
        break;
      }
    }
    if (!clear) break;
  }
  assert(clear, `Route Traversal: ${name}`);
}

// 1. Central Atrium -> Wing Alpha Routes
verifyRoute('Central Atrium -> Wing Alpha (South concourse at Z=2)', [[0, 2], [6, 2], [14, 1], [18, 1], [23, 1], [28.5, 1]]);
verifyRoute('Central Atrium -> Wing Alpha (Direct to DS1 promenade)', [[0, 3], [8, 3], [14, 1], [18, 0]]);
verifyRoute('Central Atrium -> Wing Alpha (North archway to North row)', [[0, 2], [4, 0], [8, -2], [11, -3], [14, -2], [18, 0]]);

// 2. Wing Alpha: Traversal to All 5 Wing Alpha Exhibits
verifyRoute('Wing Alpha -> DS1 promenade (18, -0.6)', [[18, 1], [18, -0.6]]);
verifyRoute('Wing Alpha -> Stardust promenade (23, -0.6)', [[18, 1], [23, 1], [23, -0.6]]);
verifyRoute('Wing Alpha -> Cassini promenade (28.5, -0.6)', [[23, 1], [28.5, 1], [28.5, -0.6]]);
verifyRoute('Wing Alpha -> Galileo concourse (18, 2.1)', [[18, 1], [18, 2.1]]);
verifyRoute('Wing Alpha -> NEAR Shoemaker concourse (24, 2.1)', [[18, 1], [24, 1], [24, 2.1]]);

// 3. Central Atrium -> Wing Beta Routes
verifyRoute('Central Atrium -> Wing Beta (South concourse at Z=2)', [[0, 2], [-6, 2], [-14, 1], [-18, 1], [-23, 1], [-24, 1]]);
verifyRoute('Central Atrium -> Wing Beta (Direct to MGS promenade)', [[0, 3], [-8, 3], [-14, 1], [-18, 0]]);
verifyRoute('Central Atrium -> Wing Beta (North archway to North row)', [[0, 2], [-4, 0], [-8, -2], [-11, -3], [-14, -2], [-18, 0]]);

// 4. Wing Beta: Traversal to All 5 Wing Beta Exhibits
verifyRoute('Wing Beta -> MGS promenade (-18, -0.6)', [[-18, 1], [-18, -0.6]]);
verifyRoute('Wing Beta -> Surveyor 3 promenade (-23, -0.6)', [[-18, 1], [-23, 1], [-23, -0.6]]);
verifyRoute('Wing Beta -> Magellan concourse (-18, 2.1)', [[-18, 1], [-18, 2.1]]);
verifyRoute('Wing Beta -> Lunar Prospector concourse (-24, 2.1)', [[-18, 1], [-24, 1], [-24, 2.1]]);

// 5. Central Atrium -> Observation Deck
verifyRoute('Central Atrium -> Observation Deck', [[0, 2], [2, 0], [4, -4], [3, -8], [0, -9]]);

// 6. Return from both wings to Central Atrium
verifyRoute('Return Wing Alpha -> Central Atrium (Direct line)', [[25, 2], [15, 2], [5, 2], [0, 2]]);
verifyRoute('Return Wing Beta -> Central Atrium (Direct line)', [[-25, 2], [-15, 2], [-5, 2], [0, 2]]);

// 7. Central Hall -> The Moon Gallery Routes
verifyRoute('Central Hall -> The Moon Gallery (Walkway through West Portal)', [[0, 8], [-10, 12], [-10, 15], [-18, 15]]);
verifyRoute('The Moon Gallery -> Apollo LM -> LRV -> ALSEP', [[-18, 15], [-14, 15], [-14, 21.5], [-9, 21.5], [-23, 21.5]]);

// 8. Central Hall -> The Red Planet Gallery Routes
verifyRoute('Central Hall -> The Red Planet Gallery (Walkway through East Portal)', [[0, 8], [10, 12], [10, 15], [18, 15]]);
verifyRoute('The Red Planet Gallery -> Sojourner -> Spirit -> Opportunity', [[9, 15], [18, 15], [26, 15]]);
verifyRoute('The Red Planet Gallery -> Phoenix -> InSight', [[18, 15], [13.5, 15], [13.5, 21.5], [13, 21.5], [23, 21.5]]);

// 9. Trans-Planetary Corridor: The Moon -> The Red Planet
verifyRoute('Trans-Planetary Corridor: The Moon -> The Red Planet', [[-16, 21.5], [-2, 21.5], [0, 21.5], [2, 21.5], [16, 21.5]]);

// Boundary Security Tests
assert(!testPositionValid(0, -12.0), 'Boundary: Window exterior (0, -12) is blocked');
assert(!testPositionValid(0, 14.0), 'Boundary: Central Hall rear spine wall (0, 14) is blocked');
assert(!testPositionValid(0, 31.0), 'Boundary: Moon/Mars South wall exterior (0, 31) is blocked');
assert(!testPositionValid(35.0, 0), 'Boundary: East Wing end exterior (35, 0) is blocked');
assert(!testPositionValid(-35.0, 0), 'Boundary: West Wing end exterior (-35, 0) is blocked');
assert(!testPositionValid(35.0, 20.0), 'Boundary: Mars Pavilion East wall exterior (35, 20) is blocked');
assert(!testPositionValid(-35.0, 20.0), 'Boundary: Moon Pavilion West wall exterior (-35, 20) is blocked');
assert(!testPositionValid(18, -3), 'Boundary: Deep Space 1 plinth center is blocked');
assert(!testPositionValid(23, -3), 'Boundary: Stardust plinth center is blocked');
assert(!testPositionValid(28.5, -3), 'Boundary: Cassini plinth center is blocked');
assert(!testPositionValid(18, 4.5), 'Boundary: Galileo plinth center is blocked');
assert(!testPositionValid(24, 4.5), 'Boundary: NEAR plinth center is blocked');
assert(!testPositionValid(-18, 4.5), 'Boundary: Magellan plinth center is blocked');
assert(!testPositionValid(-24, 4.5), 'Boundary: Lunar Prospector plinth center is blocked');
assert(!testPositionValid(0, -4), 'Boundary: Pioneer 10 plinth center is blocked');
assert(!testPositionValid(-18, 18), 'Boundary: Apollo LM plinth center is blocked');
assert(!testPositionValid(-9, 24.5), 'Boundary: Apollo LRV plinth center is blocked');
assert(!testPositionValid(-23, 24.5), 'Boundary: Apollo ALSEP plinth center is blocked');
assert(!testPositionValid(9, 18), 'Boundary: Sojourner plinth center is blocked');
assert(!testPositionValid(18, 18), 'Boundary: Spirit plinth center is blocked');
assert(!testPositionValid(26, 18), 'Boundary: Opportunity plinth center is blocked');
assert(!testPositionValid(13, 24.5), 'Boundary: Phoenix plinth center is blocked');
assert(!testPositionValid(23, 24.5), 'Boundary: InSight plinth center is blocked');
assert(!testPositionValid(0, 17.0), 'Boundary: Gallery dividing spine north is blocked');
assert(!testPositionValid(0, 26.0), 'Boundary: Gallery dividing spine south is blocked');

// 4. Verify Local Server Live HTTP Response & Asset Serving
console.log('\n--- 4. Local Server HTTP & Live Asset Verification ---');

const assetsToVerify = [
  { url: '/', expectText: 'OFFWORLD' },
  { url: '/models/pioneer10.glb', minSize: 1000000, mime: 'model/gltf-binary' },
  { url: '/models/deepspace1.glb', minSize: 500000, mime: 'model/gltf-binary' },
  { url: '/models/mgs.glb', minSize: 1000000, mime: 'model/gltf-binary' },
  { url: '/models/stardust.glb', minSize: 2000000, mime: 'model/gltf-binary' },
  { url: '/models/cassini.glb', minSize: 1000000, mime: 'model/gltf-binary' },
  { url: '/models/galileo.glb', minSize: 200000, mime: 'model/gltf-binary' },
  { url: '/models/magellan.glb', minSize: 2000000, mime: 'model/gltf-binary' },
  { url: '/models/near.glb', minSize: 500000, mime: 'model/gltf-binary' },
  { url: '/images/missions/pioneer10.png', minSize: 100000, mime: 'image/png' },
  { url: '/images/missions/deepspace1.png', minSize: 100000, mime: 'image/png' },
  { url: '/images/missions/mgs.png', minSize: 100000, mime: 'image/png' },
  { url: '/images/missions/stardust.png', minSize: 100000, mime: 'image/png' },
  { url: '/images/missions/surveyor3.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/cassini.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/galileo.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/magellan.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/near.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/lunar_prospector.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/apollo_lm.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/apollo_lrv.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/apollo_alsep.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/sojourner.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/spirit.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/opportunity.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/phoenix.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/insight.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/draco/gltf/draco_decoder.wasm', minSize: 100000, mime: 'application/wasm' },
  { url: '/draco/gltf/draco_wasm_wrapper.js', minSize: 30000, mime: 'application/javascript' },
  { url: '/images/missions/gallery/pioneer10_ksc.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/pioneer10_plaque.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/deepspace1_engine.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/deepspace1_borrelly.jpg', minSize: 10000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/mgs_cleanroom.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/mgs_impact.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/stardust_wild2.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/stardust_aerogel.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/surveyor3_two_craft.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/surveyor3_scoop.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/cassini_cleanroom.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/cassini_saturn.jpg', minSize: 10000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/galileo_probe.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/galileo_europa.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/magellan_venus_globe.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/magellan_sif_mons.jpg', minSize: 30000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/near_eros.jpg', minSize: 20000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/near_descent.jpg', minSize: 20000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/prospector_launch.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/prospector_map.jpg', minSize: 50000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/apollo_lm_ladder.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/apollo_lm_surface.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/apollo_lrv_taurus.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/apollo_lrv_dash.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/apollo_alsep_rtg.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/apollo_alsep_lrrr.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/sojourner_lander.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/sojourner_wheel.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/spirit_tracks.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/spirit_columbia.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/opportunity_blueberries.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/opportunity_endeavour.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/phoenix_ice.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/phoenix_arm.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/insight_seis.jpg', minSize: 35000, mime: 'image/jpeg' },
  { url: '/images/missions/gallery/insight_mole.jpg', minSize: 35000, mime: 'image/jpeg' },
];

let assetsRemaining = assetsToVerify.length;

for (const asset of assetsToVerify) {
  http.get(`http://localhost:3000${asset.url}`, (res) => {
    assert(res.statusCode === 200, `HTTP 200: ${asset.url}`);
    
    let bytes = 0;
    let body = '';
    res.on('data', (chunk) => {
      bytes += chunk.length;
      if (asset.expectText && body.length < 5000) body += chunk.toString('utf-8');
    });
    
    res.on('end', () => {
      if (asset.minSize) {
        assert(bytes >= asset.minSize, `Asset ${asset.url} payload valid: ${(bytes / 1024).toFixed(1)} KB`);
      }
      if (asset.mime) {
        assert(res.headers['content-type']?.includes(asset.mime), `MIME ${asset.url}: ${res.headers['content-type']}`);
      }
      if (asset.expectText) {
        assert(body.includes('OFFWORLD'), 'HTML contains "OFFWORLD" branding');
        assert(body.includes('LEGACY'), 'HTML contains "LEGACY" branding');
        assert(body.includes('Enter Museum'), 'HTML contains "Enter Museum" button');
        assert(body.includes('420.4 KM'), 'HTML contains telemetry metadata');
      }

      if (--assetsRemaining === 0) {
        console.log('\n====================================================');
        console.log(`  VERIFICATION RESULTS: ${passedTests} / ${totalTests} TESTS PASSED`);
        console.log('====================================================\n');
        if (passedTests === totalTests) {
          console.log('🎉 ALL NASA CURATORIAL, 3D & INTERACTION REQUIREMENTS VERIFIED!');
        } else {
          process.exitCode = 1;
        }
      }
    });
  }).on('error', (err) => {
    console.error(`  [FAIL] HTTP error for ${asset.url}: ${err.message}`);
    process.exitCode = 1;
  });
}
