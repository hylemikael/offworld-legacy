export type CameraViewpointId = 
  | 'overview' 
  | 'central_atrium' 
  | 'panoramic_window' 
  | 'wing_alpha' 
  | 'wing_beta' 
  | 'section_moon'
  | 'section_mars'
  | 'platform_center' 
  | 'platform_1' 
  | 'platform_2' 
  | 'platform_3'
  | 'platform_4_beta'
  | 'platform_cassini'
  | 'platform_galileo'
  | 'platform_magellan'
  | 'platform_near'
  | 'platform_lunar_prospector'
  | 'platform_apollo_lm'
  | 'platform_apollo_lrv'
  | 'platform_apollo_alsep'
  | 'platform_sojourner'
  | 'platform_spirit'
  | 'platform_opportunity'
  | 'platform_phoenix'
  | 'platform_insight';

export interface CameraViewpoint {
  id: CameraViewpointId;
  label: string;
  category: 'overview' | 'wing' | 'platform';
  position: [number, number, number];
  target: [number, number, number];
  description: string;
}

export interface TimelineEvent {
  year: string;
  date: string;
  title: string;
  description: string;
}

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface NASAReference {
  title: string;
  url: string;
  organization: string;
}

export interface ExhibitImage {
  url: string;
  title: string;
  caption: string;
  credit: string;
}

export interface ExhibitPlatformData {
  id: string;
  name: string;
  wing:
    | 'Central Atrium'
    | 'Wing Alpha: Deep Space'
    | 'Wing Beta: Planetary Survey'
    | 'The Moon: Lunar Exploration'
    | 'The Red Planet: Mars Exploration';
  status: string;
  category: string;
  launchDate: string;
  launchVehicle: string;
  abandonedStatus: string;
  abandonmentReason: string;

  // Digital Museum Display Card Metadata (Phase 4.4 Upgrade)
  missionName: string;
  destination: string;
  missionDuration: string;
  highlightFact: string;

  // 1. Mission Introduction & Purpose
  missionObjective: string;

  // 2. Why NASA Created the Spacecraft
  creationReason: string;

  // 3. Complete Mission Story
  missionStory: string;

  // 4. Important Discoveries & Achievements
  scientificContributions: string[];

  // 5. How its Technology Worked
  spacecraftDetails: string;
  technologyOverview: string;

  // 6. Interesting Historical Events & Challenges
  historicalChallenges: string;

  // 7. Final Mission & What Happened Afterward
  finalFateStory: string;

  // 8. Contribution to Modern Space Exploration
  historicalSignificance: string;
  modernContribution: string;

  // 9. Technical Specifications
  specs: TechnicalSpec[];

  // 10. Chronological Mission Timeline
  timeline: TimelineEvent[];

  // Archival Photography & Curated NASA Gallery
  imagePath?: string;
  imageCaption?: string;
  gallery: ExhibitImage[];

  // Official Verified NASA References
  nasaReferences: NASAReference[];

  // 3D Spacecraft Model
  modelType: 'nasa_official' | 'procedural';
  modelPath?: string;
  modelAttribution: string;
  platformPosition: [number, number, number];
  viewpointId: CameraViewpointId;
}

export interface MuseumTelemetry {
  orbitalAltitudeKm: number;
  orbitalVelocityKms: number;
  orbitalInclinationDeg: number;
  stationCoordinates: string;
  solarExposure: string;
  internalAtmosphere: string;
}
