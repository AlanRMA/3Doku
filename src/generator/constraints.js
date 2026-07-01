import { CUBE_SIZE, EMPTY, MAX_VALUE, MIN_VALUE } from '../config/constants.js';
import { countValues } from '../board/cube.js';
import { getPlanesForCell } from '../board/planes.js';

/**
 * Returns all 27 cell coordinates.
 * @returns {{ x: number, y: number, z: number }[]}
 */
export function getAllCellCoords() {
  const coords = [];
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        coords.push({ x, y, z });
      }
    }
  }
  return coords;
}

/**
 * Finds the first empty cell in the cube.
 * @param {number[][][]} cube
 * @returns {{ x: number, y: number, z: number } | null}
 */
export function findEmptyCell(cube) {
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        if (cube[x][y][z] === EMPTY) return { x, y, z };
      }
    }
  }
  return null;
}

/**
 * Checks whether a value can be placed without breaking plane or global rules.
 * @param {number[][][]} cube
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {number} value
 * @returns {boolean}
 */
export function canPlaceValue(cube, x, y, z, value) {
  if (value < MIN_VALUE || value > MAX_VALUE) return false;

  const current = cube[x][y][z];
  if (current === value) return true;

  const counts = countValues(cube);
  const used = counts[value] ?? 0;
  if (used >= 3) return false;

  for (const plane of getPlanesForCell(x, y, z)) {
    for (const cell of plane.cells) {
      if (cell.x === x && cell.y === y && cell.z === z) continue;
      if (cube[cell.x][cell.y][cell.z] === value) return false;
    }
  }

  return true;
}

/**
 * Verifies a fully filled cube is a valid complete solution.
 * @param {number[][][]} cube
 * @returns {boolean}
 */
export function isCompleteSolution(cube) {
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        if (cube[x][y][z] === EMPTY) return false;
      }
    }
  }

  const counts = countValues(cube);
  for (let value = MIN_VALUE; value <= MAX_VALUE; value++) {
    if (counts[value] !== 3) return false;
  }

  return true;
}