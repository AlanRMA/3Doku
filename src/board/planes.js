import { CUBE_SIZE, PLANE_TYPES } from '../config/constants.js';

/**
 * Describes one of the nine 3×3 planes in the cube.
 * @typedef {Object} PlaneDescriptor
 * @property {string} id — e.g. "XY-0"
 * @property {string} type — XY | XZ | YZ
 * @property {number} index — fixed axis index (0, 1, or 2)
 * @property {{ x: number, y: number, z: number }[]} cells — 9 cell coordinates
 */

/**
 * Builds all nine plane descriptors with their cell coordinates.
 * @returns {PlaneDescriptor[]}
 */
export function getAllPlaneDescriptors() {
  const planes = [];

  for (let z = 0; z < CUBE_SIZE; z++) {
    planes.push({
      id: `${PLANE_TYPES.XY}-${z}`,
      type: PLANE_TYPES.XY,
      index: z,
      cells: buildXYPlaneCells(z),
    });
  }

  for (let y = 0; y < CUBE_SIZE; y++) {
    planes.push({
      id: `${PLANE_TYPES.XZ}-${y}`,
      type: PLANE_TYPES.XZ,
      index: y,
      cells: buildXZPlaneCells(y),
    });
  }

  for (let x = 0; x < CUBE_SIZE; x++) {
    planes.push({
      id: `${PLANE_TYPES.YZ}-${x}`,
      type: PLANE_TYPES.YZ,
      index: x,
      cells: buildYZPlaneCells(x),
    });
  }

  return planes;
}

/**
 * @param {number} z
 * @returns {{ x: number, y: number, z: number }[]}
 */
function buildXYPlaneCells(z) {
  const cells = [];
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      cells.push({ x, y, z });
    }
  }
  return cells;
}

/**
 * @param {number} y
 * @returns {{ x: number, y: number, z: number }[]}
 */
function buildXZPlaneCells(y) {
  const cells = [];
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let z = 0; z < CUBE_SIZE; z++) {
      cells.push({ x, y, z });
    }
  }
  return cells;
}

/**
 * @param {number} x
 * @returns {{ x: number, y: number, z: number }[]}
 */
function buildYZPlaneCells(x) {
  const cells = [];
  for (let y = 0; y < CUBE_SIZE; y++) {
    for (let z = 0; z < CUBE_SIZE; z++) {
      cells.push({ x, y, z });
    }
  }
  return cells;
}

/**
 * Extracts the 3×3 values for a given plane from the cube.
 * @param {number[][][]} cube
 * @param {PlaneDescriptor} plane
 * @returns {number[]} — 9 values in row-major order
 */
export function getPlaneValues(cube, plane) {
  return plane.cells.map(({ x, y, z }) => cube[x][y][z]);
}

/**
 * Returns the three planes that contain a given cell.
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @returns {PlaneDescriptor[]}
 */
export function getPlanesForCell(x, y, z) {
  return getAllPlaneDescriptors().filter((plane) =>
    plane.cells.some((c) => c.x === x && c.y === y && c.z === z)
  );
}