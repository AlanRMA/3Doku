import { EMPTY, MAX_VALUE, MIN_VALUE } from '../config/constants.js';
import { cloneCube } from '../board/cube.js';
import { canPlaceValue, findEmptyCell } from './constraints.js';

/**
 * Solves a puzzle using backtracking. Returns one solution or null.
 * @param {number[][][]} cube
 * @returns {number[][][] | null}
 */
export function solveCube(cube) {
  const working = cloneCube(cube);

  function backtrack() {
    const empty = findEmptyCell(working);
    if (!empty) return true;

    const { x, y, z } = empty;

    for (let value = MIN_VALUE; value <= MAX_VALUE; value++) {
      if (!canPlaceValue(working, x, y, z, value)) continue;
      working[x][y][z] = value;
      if (backtrack()) return true;
      working[x][y][z] = EMPTY;
    }

    return false;
  }

  return backtrack() ? working : null;
}

/**
 * Counts solutions up to a limit (used for uniqueness checks).
 * @param {number[][][]} cube
 * @param {number} [limit=2]
 * @returns {number}
 */
export function countSolutions(cube, limit = 2) {
  const working = cloneCube(cube);
  let count = 0;

  function backtrack() {
    if (count >= limit) return;

    const empty = findEmptyCell(working);
    if (!empty) {
      count++;
      return;
    }

    const { x, y, z } = empty;

    for (let value = MIN_VALUE; value <= MAX_VALUE; value++) {
      if (!canPlaceValue(working, x, y, z, value)) continue;
      working[x][y][z] = value;
      backtrack();
      working[x][y][z] = EMPTY;
      if (count >= limit) return;
    }
  }

  backtrack();
  return count;
}