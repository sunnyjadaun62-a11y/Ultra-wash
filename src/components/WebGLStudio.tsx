"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/data/products";
import { buildProceduralBottle, disposeThreeGroup } from "@/lib/bottleBuilder";

interface WebGLStudioProps {
  activeProductIndex: number;
  onReady?: () => void;
}

interface FloatingParticle {
  mesh: THREE.Mesh;
  baseY: number;
  angle: number;
  radius: number;
  speed: number;
  phase: number;
}

export function WebGLStudio({
  activeProductIndex,
  onReady,
}: WebGLStudioProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mountProductRef = useRef<((idx: number, animate?: boolean) => void) | null>(
    null
  );
  const prevIndexRef = useRef<number>(activeProductIndex);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    gsap.registerPlugin(ScrollTrigger);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.3, 8.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.72;

    // Studio Three-Point + Rim Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 2.2, 20);
    rimLight.position.set(-4.5, 3, -3.5);
    scene.add(rimLight);

    const accentPointLight = new THREE.PointLight(0x16a34a, 1.8, 18);
    accentPointLight.position.set(4.5, -2, 3);
    scene.add(accentPointLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const productPivot = new THREE.Group();
    stageGroup.add(productPivot);

    // Subtle Reflective Studio Pedestal Disc
    const pedestalGeo = new THREE.CylinderGeometry(1.75, 1.9, 0.14, 64);
    const pedestalMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.1,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.45,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -2.18;
    pedestal.receiveShadow = true;
    stageGroup.add(pedestal);

    const ringGeo = new THREE.TorusGeometry(1.82, 0.022, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0d2b6b,
      transparent: true,
      opacity: 0.55,
    });
    const pedestalRing = new THREE.Mesh(ringGeo, ringMat);
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = -2.12;
    stageGroup.add(pedestalRing);

    // Floating 3D Water Droplets & Micro-Bubbles
    const dropletsGroup = new THREE.Group();
    stageGroup.add(dropletsGroup);

    const dropletGeo = new THREE.SphereGeometry(1, 24, 24);
    dropletGeo.scale(0.85, 1.25, 0.85);
    const bubbleGeo = new THREE.SphereGeometry(1, 16, 16);

    const dropletMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f7fa,
      roughness: 0.05,
      metalness: 0.0,
      transmission: 0.92,
      ior: 1.333,
      thickness: 0.4,
      clearcoat: 1.0,
    });

    const floatingParticles: FloatingParticle[] = [];
    for (let i = 0; i < 28; i++) {
      const isDroplet = i % 3 === 0;
      const mesh = new THREE.Mesh(
        isDroplet ? dropletGeo : bubbleGeo,
        dropletMat
      );
      const scale = isDroplet
        ? 0.06 + Math.random() * 0.08
        : 0.03 + Math.random() * 0.055;
      mesh.scale.setScalar(scale);

      const angle = (i / 28) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 1.65 + Math.random() * 1.45;
      const yPos = -1.7 + Math.random() * 3.7;

      mesh.position.set(
        Math.cos(angle) * radius,
        yPos,
        Math.sin(angle) * radius
      );
      dropletsGroup.add(mesh);

      floatingParticles.push({
        mesh,
        baseY: yPos,
        angle,
        radius,
        speed: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Bottle cache & switcher
    const bottleMeshCache: Record<string, THREE.Group> = {};
    let currentBottleMesh: THREE.Group | null = null;

    const mountProduct3D = (index: number, animateTransition = true) => {
      const product = PRODUCTS[index] ?? PRODUCTS[0];
      if (!bottleMeshCache[product.id]) {
        bottleMeshCache[product.id] = buildProceduralBottle(product);
      }
      const nextMesh = bottleMeshCache[product.id];

      const accentColor = new THREE.Color(product.accentHex);
      gsap.to(accentPointLight.color, {
        r: accentColor.r,
        g: accentColor.g,
        b: accentColor.b,
        duration: 0.7,
      });
      gsap.to(pedestalRing.material.color, {
        r: accentColor.r,
        g: accentColor.g,
        b: accentColor.b,
        duration: 0.7,
      });

      if (!animateTransition || !currentBottleMesh) {
        if (currentBottleMesh) productPivot.remove(currentBottleMesh);
        currentBottleMesh = nextMesh;
        currentBottleMesh.scale.set(1, 1, 1);
        productPivot.add(currentBottleMesh);
        return;
      }

      const oldMesh = currentBottleMesh;
      gsap.to(oldMesh.scale, {
        x: 0.01,
        y: 0.01,
        z: 0.01,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => {
          productPivot.remove(oldMesh);
          currentBottleMesh = nextMesh;
          currentBottleMesh.scale.set(0.01, 0.01, 0.01);
          currentBottleMesh.rotation.y = -Math.PI * 0.6;
          productPivot.add(currentBottleMesh);

          gsap.to(currentBottleMesh.scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: 0.55,
            ease: "back.out(1.45)",
          });
          gsap.to(currentBottleMesh.rotation, {
            y: 0,
            duration: 0.65,
            ease: "power3.out",
          });
        },
      });
    };

    mountProductRef.current = mountProduct3D;
    mountProduct3D(prevIndexRef.current, false);

    // Responsive stage offsets
    const getHeroX = () => (window.innerWidth >= 1024 ? 2.15 : 0);
    const getStudioX = () => (window.innerWidth >= 1024 ? -1.85 : 0);

    stageGroup.position.set(getHeroX(), -0.1, 0);

    // GSAP ScrollTrigger Choreography wrapped in gsap.context
    const ctx = gsap.context(() => {
      const tlAnatomy = gsap.timeline({
        scrollTrigger: {
          trigger: "#formula-anatomy",
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1.1,
        },
      });

      tlAnatomy
        .to(
          stageGroup.position,
          {
            x: 0,
            y: -0.15,
            z: 1.45,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          stageGroup.rotation,
          {
            y: Math.PI * 2.15,
            x: 0.12,
            ease: "none",
          },
          0
        )
        .to(
          "body",
          {
            backgroundColor: "#EEF2F6",
            duration: 0.5,
          },
          0
        );

      const tlStudio = gsap.timeline({
        scrollTrigger: {
          trigger: "#product-studio",
          start: "top bottom",
          end: "top 25%",
          scrub: 1.1,
        },
      });

      tlStudio
        .to(
          stageGroup.position,
          {
            x: () => getStudioX(),
            y: -0.25,
            z: 0.45,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          stageGroup.rotation,
          {
            x: 0,
            y: Math.PI * 4,
            ease: "power2.out",
          },
          0
        )
        .to(
          "body",
          {
            backgroundColor: "#06152D",
            duration: 0.6,
          },
          0
        );

      const tlFooter = gsap.timeline({
        scrollTrigger: {
          trigger: "#bulk-order",
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });

      tlFooter.to(
        stageGroup.position,
        {
          x: 0,
          y: 0.4,
          z: -2.2,
          ease: "power1.inOut",
        },
        0
      );
    });

    // Mouse Parallax & Resize
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      ScrollTrigger.refresh();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    // 60fps Animation Loop
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      productPivot.position.y = Math.sin(elapsed * 1.6) * 0.09;
      productPivot.rotation.y += 0.0045;

      productPivot.rotation.x = THREE.MathUtils.lerp(
        productPivot.rotation.x,
        mouseY * 0.12,
        0.06
      );
      productPivot.rotation.z = THREE.MathUtils.lerp(
        productPivot.rotation.z,
        -mouseX * 0.08,
        0.06
      );

      for (let i = 0; i < floatingParticles.length; i++) {
        const p = floatingParticles[i];
        p.mesh.position.y =
          p.baseY + Math.sin(elapsed * p.speed + p.phase) * 0.22;
        const orbitAngle = p.angle + elapsed * 0.14;
        p.mesh.position.x = Math.cos(orbitAngle) * p.radius;
        p.mesh.position.z = Math.sin(orbitAngle) * p.radius;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();
    onReadyRef.current?.();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      ctx.revert();
      controls.dispose();
      Object.values(bottleMeshCache).forEach(disposeThreeGroup);
      pedestalGeo.dispose();
      pedestalMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      dropletGeo.dispose();
      bubbleGeo.dispose();
      dropletMat.dispose();
      envRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      mountProductRef.current = null;
    };
  }, []);

  // React to product selection changes
  useEffect(() => {
    if (prevIndexRef.current !== activeProductIndex) {
      prevIndexRef.current = activeProductIndex;
      mountProductRef.current?.(activeProductIndex, true);
    }
  }, [activeProductIndex]);

  return (
    <>
      <div id="webgl-container">
        <canvas id="webgl-canvas" ref={canvasRef} />
      </div>

      {/* Interactive 3D Stage Drag Hint */}
      <div
        id="drag-hint"
        className="fixed bottom-5 right-5 z-20 hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full surface-dark text-white text-xs font-medium pointer-events-none transition-opacity duration-500"
      >
        <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
        <span>Drag to rotate 3D bottle</span>
      </div>
    </>
  );
}
