/**
 * Lightweight, high-performance collision and boundary system for OFFWORLD LEGACY museum.
 * Designed for 60fps on low-spec hardware without heavy external physics engines.
 */

export interface CollisionResult {
  valid: boolean;
  x: number;
  z: number;
}

export interface ObstacleCircle {
  x: number;
  z: number;
  radius: number;
}

export interface ObstacleBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

// 1. Walkable Zone Boxes (Designed with generous overlaps to eliminate seam/portal dead zones)
const WALKABLE_ZONES = [
  // Zone A: Central Hall, Rotunda & Panoramic Observation Deck
  { minX: -13.0, maxX: 13.0, minZ: -10.8, maxZ: 14.5 },
  // Zone B: Wing Alpha (East Gallery Corridor & Concourse, overlaps Central Hall from X=8.5 to 13.0)
  { minX: 8.5, maxX: 33.2, minZ: -8.5, maxZ: 14.5 },
  // Zone C: Wing Beta (West Gallery Corridor & Concourse, overlaps Central Hall from X=-13.0 to -8.5)
  { minX: -33.2, maxX: -8.5, minZ: -8.5, maxZ: 14.5 },
  // Zone D: The Moon Gallery (West Pavilion, Z=12.0 to 29.0)
  { minX: -33.2, maxX: -1.0, minZ: 12.0, maxZ: 29.0 },
  // Zone E: The Red Planet Gallery (East Pavilion, Z=12.0 to 29.0)
  { minX: 1.0, maxX: 33.2, minZ: 12.0, maxZ: 29.0 },
  // Zone F: Trans-Planetary Corridor & Central Connecting Walkway (X=-6.0 to 6.0, Z=12.0 to 29.0)
  { minX: -6.0, maxX: 6.0, minZ: 12.0, maxZ: 29.0 },
];

// 2. Solid Obstacle Cylinders (Exhibition Plinths)
// Pedestal table radius is 1.85m; radius 1.75m allows generous clearance to pass between exhibits
const OBSTACLE_CIRCLES: ObstacleCircle[] = [
  // Central Hall
  { x: 0, z: -4, radius: 1.75 },     // Pioneer 10 (Master Plinth)
  // Wing Alpha (Deep Space & Outer Solar System)
  { x: 18, z: -3, radius: 1.75 },    // Deep Space 1 (Plinth 01)
  { x: 23, z: -3, radius: 1.75 },    // Stardust (Plinth 02)
  { x: 28.5, z: -3, radius: 1.75 },  // Cassini–Huygens (Plinth 03)
  { x: 18, z: 4.5, radius: 1.75 },   // Galileo (Plinth 04)
  { x: 24, z: 4.5, radius: 1.75 },   // NEAR Shoemaker (Plinth 05)
  // Wing Beta (Planetary & Lunar Survey)
  { x: -18, z: -3, radius: 1.75 },   // Mars Global Surveyor (Plinth 06)
  { x: -23, z: -3, radius: 1.75 },   // Surveyor 3 (Plinth 07)
  { x: -18, z: 4.5, radius: 1.75 },  // Magellan (Plinth 08)
  { x: -24, z: 4.5, radius: 1.75 },  // Lunar Prospector (Plinth 09)
  // The Moon Gallery (Human & Robotic Lunar Exploration)
  { x: -18, z: 18, radius: 1.75 },   // Apollo Lunar Module Descent Stage (Plinth 11)
  { x: -9, z: 24.5, radius: 1.75 },  // Apollo Lunar Roving Vehicle (Plinth 12)
  { x: -23, z: 24.5, radius: 1.75 }, // Apollo ALSEP Science Station (Plinth 13)
  // The Red Planet Gallery (Robotic Mars Exploration)
  { x: 9, z: 18, radius: 1.75 },     // Sojourner Rover (Plinth 14)
  { x: 18, z: 18, radius: 1.75 },    // Spirit Rover (Plinth 15)
  { x: 26, z: 18, radius: 1.75 },    // Opportunity Rover (Plinth 16)
  { x: 13, z: 24.5, radius: 1.75 },  // Phoenix Mars Lander (Plinth 17)
  { x: 23, z: 24.5, radius: 1.75 },  // InSight Mars Lander (Plinth 18)
];

// 3. Solid Obstacle Boxes (Structural Columns & Portal Legs matching real 3D meshes)
const OBSTACLE_BOXES: ObstacleBox[] = [
  // Central Hall Portal Columns (actual 3D mesh: [-7.9, -7.1] and [7.1, 7.9], Z: [-0.6, 0.6])
  { minX: -7.9, maxX: -7.1, minZ: -0.6, maxZ: 0.6 },
  { minX: 7.1, maxX: 7.9, minZ: -0.6, maxZ: 0.6 },
  // Wing Alpha Portal Arch Legs (actual 3D mesh: north leg Z in [-6.25, -5.75]; south leg Z in [-0.25, 0.25])
  { minX: 10.4, maxX: 11.6, minZ: -6.25, maxZ: -5.75 },
  { minX: 10.4, maxX: 11.6, minZ: -0.25, maxZ: 0.25 },
  // Wing Beta Portal Arch Legs (actual 3D mesh: north leg Z in [-6.25, -5.75]; south leg Z in [-0.25, 0.25])
  { minX: -11.6, maxX: -10.4, minZ: -6.25, maxZ: -5.75 },
  { minX: -11.6, maxX: -10.4, minZ: -0.25, maxZ: 0.25 },
  // Central Hall Rear Wall Center Spine (X: -6.0 to 6.0, Z = 14.0)
  { minX: -6.0, maxX: 6.0, minZ: 13.7, maxZ: 14.3 },
  // Moon and Mars Gallery Central Dividing Spine (Leaves Z=19.5 to 23.5 open for Trans-Planetary Corridor)
  { minX: -0.3, maxX: 0.3, minZ: 14.3, maxZ: 19.5 },
  { minX: -0.3, maxX: 0.3, minZ: 23.5, maxZ: 29.5 },
];

/**
 * Checks if a 2D point (with player collision radius) is inside the walkable museum space
 */
export function isPositionValid(x: number, z: number, playerRadius: number = 0.32): boolean {
  // Check if position is within at least one walkable zone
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

  if (!inWalkableZone) {
    return false;
  }

  // Check collision with circular obstacles (plinths)
  for (const circle of OBSTACLE_CIRCLES) {
    const dx = x - circle.x;
    const dz = z - circle.z;
    const distSq = dx * dx + dz * dz;
    const minDist = circle.radius + playerRadius;
    if (distSq < minDist * minDist) {
      return false;
    }
  }

  // Check collision with box obstacles (columns)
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

/**
 * Resolves movement with smooth wall-sliding collision response.
 * If moving from (currentX, currentZ) to (targetX, targetZ) collides,
 * it tests sliding along each axis independently.
 */
export function resolveMovement(
  currentX: number,
  currentZ: number,
  targetX: number,
  targetZ: number,
  playerRadius: number = 0.32
): { x: number; z: number } {
  // 1. Direct move test
  if (isPositionValid(targetX, targetZ, playerRadius)) {
    return { x: targetX, z: targetZ };
  }

  // 2. Slide along X axis only (move X, keep Z)
  if (isPositionValid(targetX, currentZ, playerRadius)) {
    return { x: targetX, z: currentZ };
  }

  // 3. Slide along Z axis only (keep X, move Z)
  if (isPositionValid(currentX, targetZ, playerRadius)) {
    return { x: currentX, z: targetZ };
  }

  // 4. Blocked completely
  return { x: currentX, z: currentZ };
}
