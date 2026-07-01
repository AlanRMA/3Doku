import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * Creates OrbitControls bound to the given camera and canvas.
 * @param {THREE.PerspectiveCamera} camera
 * @param {HTMLCanvasElement} canvas
 * @returns {OrbitControls}
 */
export function createOrbitControls(camera, canvas) {
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 5;
  controls.maxDistance = 24;
  controls.enablePan = true;
  controls.target.set(0, 0, 0);
  controls.update();
  return controls;
}