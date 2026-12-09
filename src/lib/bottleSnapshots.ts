import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { PRODUCTS } from "@/data/products";
import { buildProceduralBottle, disposeThreeGroup } from "@/lib/bottleBuilder";

/**
 * Renders each of the 8 procedural 3D bottles once using an offscreen
 * WebGLRenderer into transparent PNG data URLs so the Blendy-style
 * clip-path wipe & parallax layers work cleanly at 60fps.
 */
export function renderBottleSnapshots(): Record<string, string> {
  const snapshots: Record<string, string> = {};
  if (typeof window === "undefined") return snapshots;

  const width = 720;
  const height = 920;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envRT = pmrem.fromScene(roomEnv, 0.04);
  scene.environment = envRT.texture;
  roomEnv.dispose();

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
  camera.position.set(0, 0.12, 7.6);
  camera.lookAt(0, -0.05, 0);

  const ambient = new THREE.AmbientLight(0xffffff, 0.65);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
  keyLight.position.set(4.5, 7, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xe0f2fe, 0.8);
  rimLight.position.set(-4, 2, -3);
  scene.add(rimLight);

  for (const product of PRODUCTS) {
    const bottle = buildProceduralBottle(product);
    bottle.rotation.y = -0.18;
    scene.add(bottle);

    renderer.render(scene, camera);
    snapshots[product.id] = renderer.domElement.toDataURL("image/png");

    scene.remove(bottle);
    disposeThreeGroup(bottle);
  }

  envRT.dispose();
  pmrem.dispose();
  renderer.dispose();

  return snapshots;
}
