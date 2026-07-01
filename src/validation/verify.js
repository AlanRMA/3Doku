import { CUBE_SIZE, EMPTY } from '../config/constants.js';
import { validateCube } from './validator.js';

/**
 * @typedef {Object} VerifyResult
 * @property {boolean} success
 * @property {string} message
 */

/**
 * Checks whether two cubes are identical.
 * @param {number[][][]} a
 * @param {number[][][]} b
 * @returns {boolean}
 */
function cubesEqual(a, b) {
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        if (a[x][y][z] !== b[x][y][z]) return false;
      }
    }
  }
  return true;
}

/**
 * Verifies whether the current puzzle state is fully and correctly solved.
 * @param {number[][][]} cube
 * @param {number[][][] | null} solution
 * @returns {VerifyResult}
 */
export function verifyPuzzle(cube, solution) {
  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        if (cube[x][y][z] === EMPTY) {
          return {
            success: false,
            message: 'Ainda há células vazias para preencher.',
          };
        }
      }
    }
  }

  const validation = validateCube(cube);
  if (!validation.isValid) {
    return {
      success: false,
      message: `Existem ${validation.conflictCount} conflito(s). Corrija antes de verificar.`,
    };
  }

  if (solution && !cubesEqual(cube, solution)) {
    return {
      success: false,
      message: 'O cubo está preenchido, mas a solução não está correta.',
    };
  }

  return {
    success: true,
    message: 'Parabéns! Puzzle resolvido corretamente.',
  };
}