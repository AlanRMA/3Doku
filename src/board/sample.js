import { setCell } from './cube.js';

/**
 * Returns a partially filled cube for manual testing.
 * Not a complete puzzle — just enough values to demonstrate validation.
 * @param {number[][][]} cube
 * @returns {number[][][]}
 */
export function fillSampleCube(cube) {
  let next = cube;

  const placements = [
    [0, 0, 0, 1],
    [1, 0, 0, 2],
    [2, 0, 0, 3],
    [0, 1, 0, 4],
    [1, 1, 0, 5],
    [2, 1, 0, 6],
    [0, 2, 0, 7],
    [1, 2, 0, 8],
    [2, 2, 0, 9],
    [0, 0, 1, 4],
    [1, 1, 1, 5],
    [2, 2, 1, 6],
    [0, 0, 2, 7],
    [1, 1, 2, 8],
    [2, 2, 2, 9],
  ];

  for (const [x, y, z, value] of placements) {
    next = setCell(next, x, y, z, value);
  }

  return next;
}