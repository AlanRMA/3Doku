import { cellKey } from './cube.js';

/**
 * @typedef {Object} PuzzleState
 * @property {number[][][]} cube
 * @property {Set<string>} fixed
 * @property {number[][][] | null} solution
 */

/**
 * @param {import('../generator/puzzle.js').Puzzle} puzzle
 * @returns {PuzzleState}
 */
export function createPuzzleState(puzzle) {
  return {
    cube: puzzle.cube,
    fixed: new Set(puzzle.fixed),
    solution: puzzle.solution ?? null,
  };
}

/**
 * @param {PuzzleState} state
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @returns {boolean}
 */
export function isCellFixed(state, x, y, z) {
  return state.fixed.has(cellKey(x, y, z));
}

/**
 * @param {PuzzleState} state
 * @param {string} key
 * @returns {boolean}
 */
export function isKeyFixed(state, key) {
  return state.fixed.has(key);
}