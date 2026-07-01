import * as THREE from 'three';
import { getActiveTheme, hexToThree } from '../config/theme.js';
import { setupLighting, applyLightingTheme } from './lighting.js';
import { createCubies, updateCubies } from './cubies.js';

/**
 * @typedef {Object} SceneManager
 * @property {THREE.Scene} scene
 * @property {THREE.PerspectiveCamera} camera
 * @property {THREE.WebGLRenderer} renderer
 * @property {ReturnType<typeof createCubies>} cubies
 * @property {THREE.Raycaster} raycaster
 * @property {THREE.Vector2} pointer
 * @property {() => void} render
 * @property {(cube: number[][][], selectedKey: string|null, conflictKeys: Set<string>, fixedKeys: Set<string>, highlightKeys: Set<string>) => void} sync
 * @property {() => void} resize
 * @property {() => void} dispose
 * @property {() => void} applyTheme
 */

/**
 * Initializes the full Three.js scene.
 * @param {HTMLElement} container
 * @returns {SceneManager}
 */
export function createScene(container) {
  const width = container.clientWidth;
  const height = container.clientHeight;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(hexToThree(getActiveTheme().scene));

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(6.5, 6.5, 8.5);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const lights = setupLighting(scene, getActiveTheme());

  const cubies = createCubies();
  scene.add(cubies.group);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.ShadowMaterial({ opacity: 0.18 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -2.8;
  ground.receiveShadow = true;
  scene.add(ground);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function render() {
    renderer.render(scene, camera);
  }

  function sync(cube, selectedKey, conflictKeys, fixedKeys, highlightKeys) {
    updateCubies(cube, cubies, selectedKey, conflictKeys, fixedKeys, highlightKeys);
    render();
  }

  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    render();
  }

  function applyTheme() {
    const theme = getActiveTheme();
    scene.background.setHex(hexToThree(theme.scene));
    applyLightingTheme(lights, theme);
    cubies.meshes.forEach((mesh) => {
      mesh.material.roughness = theme.dark ? 0.82 : 0.72;
      mesh.material.metalness = 0;
      mesh.material.needsUpdate = true;
    });
    render();
  }

  function dispose() {
    renderer.dispose();
    container.removeChild(renderer.domElement);
  }

  render();

  return {
    scene,
    camera,
    renderer,
    cubies,
    raycaster,
    pointer,
    render,
    sync,
    resize,
    dispose,
    applyTheme,
  };
}