import { EMPTY } from '../config/constants.js';
import { cellKey, cloneCube } from '../board/cube.js';
import { shuffle } from '../utils/shuffle.js';
import { getAllCellCoords } from './constraints.js';
import { generateCompleteSolution } from './generator.js';
import { countSolutions } from './solver.js';

/**
 * @typedef {Object} Puzzle
 * @property {number[][][]} cube — puzzle state with blanks
 * @property {Set<string>} fixed — keys of non-editable given cells
 * @property {number[][][]} solution — full solution for reference
 */

/**
 * Removes clues from a complete solution while preserving unique solvability.
 * @param {number[][][]} solution
 * @param {Object} [options]
 * @param {number} [options.minGivens=11] — minimum number of given cells
 * @returns {Puzzle}
 */
export function createPuzzleFromSolution(solution, options = {}) {
  const { minGivens = 11 } = options;
  const cube = cloneCube(solution);
  const fixed = new Set(
    getAllCellCoords().map(({ x, y, z }) => cellKey(x, y, z))
  );

  const removalOrder = shuffle(getAllCellCoords());

  for (const { x, y, z } of removalOrder) {
    if (fixed.size <= minGivens) break;

    const key = cellKey(x, y, z);
    const saved = cube[x][y][z];

    cube[x][y][z] = EMPTY;
    fixed.delete(key);

    if (countSolutions(cube, 2) !== 1) {
      cube[x][y][z] = saved;
      fixed.add(key);
    }
  }

  return {
    cube,
    fixed,
    solution: cloneCube(solution),
  };
}

/**
 * Generates a new playable puzzle with unique solution.
 * @param {Object} [options]
 * @param {number} [options.minGivens=11]
 * @param {number} [options.maxAttempts=30]
 * @returns {Puzzle}
 */
export function generatePuzzle(options = {}) {
  const { minGivens = 11, maxAttempts = 30 } = options;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const solution = generateCompleteSolution();
    if (!solution) continue;

    const puzzle = createPuzzleFromSolution(solution, { minGivens });
    const emptyCount = getAllCellCoords().filter(
      ({ x, y, z }) => puzzle.cube[x][y][z] === EMPTY
    ).length;

    if (emptyCount > 0 && countSolutions(puzzle.cube, 2) === 1) {
      return puzzle;
    }
  }

  throw new Error('Não foi possível gerar um puzzle válido.');
}