"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { PRODUCTS } from "@/data/products";
import { buildProceduralBottle, disposeThreeGroup } from "@/lib/bottleBuilder";

interface Interactive3DBottleProps {
  activeProductIndex: number;
}

export function Interactive3DBottle({
  activeProductIndex,
}: Interactive3DBottleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountProductRef = useRef<((idx: number) => void) | null>(null);
  const initialIndexRef = useRef(activeProductIndex);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 7.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.72;

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 1.8, 18);
    rimLight.position.set(-4, 2.5, -3);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0x16a34a, 1.4, 16);
    accentLight.position.set(4, -2, 3);
    scene.add(accentLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    // Pedestal ring
    const ringGeo = new THREE.TorusGeometry(1.45, 0.02, 16, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.45,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -2.1;
    scene.add(ring);

    const cache: Record<string, THREE.Group> = {};
    let currentBottle: THREE.Group | null = null;

    const mountProduct = (idx: number) => {
      const product = PRODUCTS[idx] ?? PRODUCTS[0];
      if (!cache[product.id]) {
        cache[product.id] = buildProceduralBottle(product);
      }
      if (currentBottle) {
        pivot.remove(currentBottle);
      }
      currentBottle = cache[product.id];
      pivot.add(currentBottle);
      accentLight.color.set(product.accentHex);
    };

    mountProductRef.current = mountProduct;
    mountProduct(initialIndexRef.current);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      pivot.position.y = Math.sin(t * 1.5) * 0.07;
      pivot.rotation.y += 0.005;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      Object.values(cache).forEach(disposeThreeGroup);
      ringGeo.dispose();
      ringMat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      mountProductRef.current = null;
    };
  }, []);

  useEffect(() => {
    mountProductRef.current?.(activeProductIndex);
  }, [activeProductIndex]);

  return (
    <div className="relative w-full h-72 sm:h-96 rounded-xl border border-white/10 bg-gradient-to-b from-[#0D2B6B]/40 to-[#06152D]/90 overflow-hidden">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-300">
        <span className="px-2.5 py-1 rounded-md bg-[#06152D]/80 border border-white/10">
          Drag to rotate 360°
        </span>
        <span className="px-2.5 py-1 rounded-md bg-[#06152D]/80 border border-white/10 text-[#4ADE80]">
          Interactive 3D
        </span>
      </div>
    </div>
  );
}
