import { EMPTY, MAX_VALUE, MIN_VALUE } from '../config/constants.js';
import { createEmptyCube } from '../board/cube.js';
import { shuffle } from '../utils/shuffle.js';
import {
  canPlaceValue,
  getAllCellCoords,
  isCompleteSolution,
} from './constraints.js';

/**
 * Fills the cube recursively with a valid complete solution.
 * @param {number[][][]} cube
 * @param {{ x: number, y: number, z: number }[]} cells
 * @param {number} index
 * @returns {boolean}
 */
function fillCube(cube, cells, index) {
  if (index === cells.length) {
    return isCompleteSolution(cube);
  }

  const { x, y, z } = cells[index];
  const digits = shuffle(
    Array.from({ length: MAX_VALUE }, (_, i) => i + MIN_VALUE)
  );

  for (const value of digits) {
    if (!canPlaceValue(cube, x, y, z, value)) continue;
    cube[x][y][z] = value;
    if (fillCube(cube, cells, index + 1)) return true;
    cube[x][y][z] = EMPTY;
  }

  return false;
}

/**
 * Generates a random complete valid 3D Sudoku solution.
 * @param {number} [maxAttempts=40]
 * @returns {number[][][] | null}
 */
export function generateCompleteSolution(maxAttempts = 40) {
  const cells = getAllCellCoords();

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const cube = createEmptyCube();
    const order = shuffle(cells);
    if (fillCube(cube, order, 0)) return cube;
  }

  return null;
}