import { CUBE_SIZE, EMPTY } from '../config/constants.js';

/**
 * Creates an empty 3×3×3 cube.
 * @returns {number[][][]} cube[x][y][z] — 0 = empty, 1–9 = value
 */
export function createEmptyCube() {
  return Array.from({ length: CUBE_SIZE }, () =>
    Array.from({ length: CUBE_SIZE }, () =>
      Array.from({ length: CUBE_SIZE }, () => EMPTY)
    )
  );
}

/**
 * Deep-clones the cube state.
 * @param {number[][][]} cube
 * @returns {number[][][]}
 */
export function cloneCube(cube) {
  return cube.map((layer) => layer.map((row) => [...row]));
}

/**
 * Reads a cell value.
 * @param {number[][][]} cube
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @returns {number}
 */
export function getCell(cube, x, y, z) {
  return cube[x][y][z];
}

/**
 * Sets a cell value and returns a new cube (immutable update).
 * @param {number[][][]} cube
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {number} value — 0 to clear, 1–9 to set
 * @returns {number[][][]}
 */
export function setCell(cube, x, y, z, value) {
  const next = cloneCube(cube);
  next[x][y][z] = value;
  return next;
}

/**
 * Clears all cells.
 * @param {number[][][]} cube
 * @returns {number[][][]}
 */
export function clearCube(cube) {
  return createEmptyCube();
}

/**
 * Counts how many times each number 1–9 appears in the cube.
 * @param {number[][][]} cube
 * @returns {Record<number, number>}
 */
export function countValues(cube) {
  const counts = {};
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        const v = cube[x][y][z];
        if (v !== EMPTY) {
          counts[v] = (counts[v] ?? 0) + 1;
        }
      }
    }
  }
  return counts;
}

/**
 * Serializes cell coordinates to a stable string key.
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @returns {string}
 */
export function cellKey(x, y, z) {
  return `${x},${y},${z}`;
}

/**
 * Parses a cell key back to coordinates.
 * @param {string} key
 * @returns {{ x: number, y: number, z: number }}
 */
export function parseCellKey(key) {
  const [x, y, z] = key.split(',').map(Number);
  return { x, y, z };
}

/**
 * Returns keys of all cells containing the given value.
 * @param {number[][][]} cube
 * @param {number} value
 * @returns {string[]}
 */
export function getCellKeysWithValue(cube, value) {
  const keys = [];
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        if (cube[x][y][z] === value) {
          keys.push(cellKey(x, y, z));
        }
      }
    }
  }
  return keys;
}