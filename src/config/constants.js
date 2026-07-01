/** Core game dimensions and 3D layout constants. */

export const CUBE_SIZE = 3;
export const CELL_COUNT = 27;
export const MIN_VALUE = 1;
export const MAX_VALUE = 9;

/** Empty cell sentinel value. */
export const EMPTY = 0;

/** Physical size of each small cubie in world units. */
export const CUBIE_SIZE = 0.78;

/** Gap between cubies — wide enough to see inner cells. */
export const CUBIE_GAP = 0.52;

/** Corner radius for rounded cubie geometry. */
export const CUBIE_CORNER_RADIUS = 0.12;

/** Subdivisions for rounded cubie geometry. */
export const CUBIE_SEGMENTS = 6;

/** Scale multiplier when hovering a cubie. */
export const CUBIE_HOVER_SCALE = 1.38;

/** Scale multiplier when highlighting matching numbers. */
export const CUBIE_HIGHLIGHT_SCALE = 1.25;

/** Interpolation speed for hover scale animation (0–1 per frame). */
export const CUBIE_SCALE_LERP = 0.16;

/** Spacing between cubie centers. */
export const CUBIE_SPACING = CUBIE_SIZE + CUBIE_GAP;

/** Plane type identifiers. */
export const PLANE_TYPES = {
  XY: 'XY',
  XZ: 'XZ',
  YZ: 'YZ',
};