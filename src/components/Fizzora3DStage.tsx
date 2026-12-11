"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/data/products";
import { buildProceduralBottle, disposeThreeGroup } from "@/lib/bottleBuilder";

interface Fizzora3DStageProps {
  activeProductIndex: number;
}

interface FloatingCube {
  mesh: THREE.Mesh;
  baseY: number;
  speed: number;
  phase: number;
  rotSpeed: number;
}

interface RisingBubble {
  sprite: THREE.Sprite;
  baseX: number;
  speedY: number;
  wobbleAmp: number;
  wobbleFreq: number;
  phase: number;
}

function createBubbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const cx = 64;
    const cy = 64;
    const r = 52;

    // Subtle translucent interior fill
    const fillGrad = ctx.createRadialGradient(cx, cy, r * 0.15, cx, cy, r);
    fillGrad.addColorStop(0, "rgba(255, 255, 255, 0.02)");
    fillGrad.addColorStop(0.72, "rgba(187, 247, 208, 0.08)");
    fillGrad.addColorStop(0.92, "rgba(255, 255, 255, 0.42)");
    fillGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = fillGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Crisp outer soap-bubble rim
    ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 3, 0, Math.PI * 2);
    ctx.stroke();

    // Specular crescent highlight (top-left)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy, r - 10, Math.PI * 1.12, Math.PI * 1.48);
    ctx.stroke();

    // Small secondary sparkle dot
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath();
    ctx.arc(cx + 22, cy + 22, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function Fizzora3DStage({ activeProductIndex }: Fizzora3DStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const mountProductRef = useRef<((idx: number, animate?: boolean) => void) | null>(
    null
  );
  const prevIndexRef = useRef(activeProductIndex);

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
    renderer.toneMappingExposure = 1.38;

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(
      36,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.25, 8.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.78;

    // High-contrast studio lighting (no blue cast — crisp white + emerald rim)
    const ambient = new THREE.AmbientLight(0xf0fdf4, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const topEdgeLight = new THREE.DirectionalLight(0xffffff, 1.85);
    topEdgeLight.position.set(-3, 7, -4);
    scene.add(topEdgeLight);

    const rimLightLeft = new THREE.PointLight(0x22c55e, 4.2, 24);
    rimLightLeft.position.set(-4.5, 2.5, -3.2);
    scene.add(rimLightLeft);

    const accentLight = new THREE.PointLight(0x16a34a, 3.0, 22);
    accentLight.position.set(4.5, -1.5, 3.5);
    scene.add(accentLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const productPivot = new THREE.Group();
    stageGroup.add(productPivot);

    // Glossy translucent rounded gel/ice cubes orbiting the bottle
    const cubesGroup = new THREE.Group();
    stageGroup.add(cubesGroup);

    const cubeGeo = new THREE.SphereGeometry(0.32, 20, 20);
    cubeGeo.scale(1.15, 1.0, 1.15);

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xecfdf5,
      roughness: 0.04,
      metalness: 0.0,
      transmission: 0.92,
      ior: 1.36,
      thickness: 0.7,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.2,
    });

    const cubes: FloatingCube[] = [];
    for (let i = 0; i < 7; i++) {
      const mesh = new THREE.Mesh(cubeGeo, crystalMat);
      const scale = 0.65 + Math.random() * 0.75;
      mesh.scale.multiplyScalar(scale);

      const angle = (i / 7) * Math.PI * 2 + 0.3;
      const radius = 1.9 + Math.random() * 1.1;
      const x = Math.cos(angle) * radius;
      const y = -1.6 + Math.random() * 3.4;
      const z = Math.sin(angle) * radius;

      mesh.position.set(x, y, z);
      mesh.rotation.set(Math.random() * 2, Math.random() * 2, Math.random() * 2);
      cubesGroup.add(mesh);

      cubes.push({
        mesh,
        baseY: y,
        speed: 0.5 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.012,
      });
    }

    // Realistic rising soap bubbles across the full studio viewport
    const bubbleTex = createBubbleTexture();
    const bubblesGroup = new THREE.Group();
    scene.add(bubblesGroup);

    const bubbles: RisingBubble[] = [];
    const bubbleMat = new THREE.SpriteMaterial({
      map: bubbleTex,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });

    for (let i = 0; i < 95; i++) {
      const sprite = new THREE.Sprite(bubbleMat);
      const size = 0.09 + Math.pow(Math.random(), 2) * 0.48;
      sprite.scale.set(size, size, 1);

      const bx = (Math.random() - 0.5) * 15;
      const by = (Math.random() - 0.5) * 9.5;
      const bz = -3.5 + Math.random() * 5.5;
      sprite.position.set(bx, by, bz);
      bubblesGroup.add(sprite);

      bubbles.push({
        sprite,
        baseX: bx,
        speedY: 0.28 + Math.random() * 0.55,
        wobbleAmp: 0.08 + Math.random() * 0.22,
        wobbleFreq: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Bottle Cache & Switcher
    const cache: Record<string, THREE.Group> = {};
    let currentBottle: THREE.Group | null = null;

    const mountProduct = (index: number, animate = true) => {
      const product = PRODUCTS[index] ?? PRODUCTS[0];
      if (!cache[product.id]) {
        cache[product.id] = buildProceduralBottle(product);
      }
      const nextMesh = cache[product.id];

      const accentColor = new THREE.Color(product.accentHex);
      gsap.to(accentLight.color, {
        r: accentColor.r,
        g: accentColor.g,
        b: accentColor.b,
        duration: 0.65,
      });

      // Rich emerald/green studio radial glow (no blue)
      if (glowRef.current) {
        glowRef.current.style.background =
          "radial-gradient(circle at 52% 46%, rgba(22, 163, 74, 0.48) 0%, rgba(5, 46, 22, 0.52) 42%, rgba(2, 12, 6, 0.96) 78%)";
      }

      if (!animate || !currentBottle) {
        if (currentBottle) productPivot.remove(currentBottle);
        currentBottle = nextMesh;
        currentBottle.scale.setScalar(1);
        productPivot.add(currentBottle);
        return;
      }

      const oldMesh = currentBottle;
      gsap.to(oldMesh.scale, {
        x: 0.01,
        y: 0.01,
        z: 0.01,
        duration: 0.24,
        ease: "power2.in",
        onComplete: () => {
          productPivot.remove(oldMesh);
          currentBottle = nextMesh;
          currentBottle.scale.setScalar(0.01);
          currentBottle.rotation.y = -Math.PI * 0.5;
          productPivot.add(currentBottle);

          gsap.to(currentBottle.scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: 0.5,
            ease: "back.out(1.4)",
          });
          gsap.to(currentBottle.rotation, {
            y: 0,
            duration: 0.6,
            ease: "power3.out",
          });
        },
      });
    };

    mountProductRef.current = mountProduct;
    mountProduct(prevIndexRef.current, false);

    // Responsive initial hero position (angled bottle at center-right)
    const isDesktop = () => window.innerWidth >= 1024;
    stageGroup.position.set(isDesktop() ? 0.55 : 0, 0.3, 0.2);
    stageGroup.rotation.set(0.08, -0.25, -0.14);

    // GSAP ScrollTrigger Choreography across the 6 acts
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#formula",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1.1,
          },
        })
        .to(
          stageGroup.position,
          {
            x: () => (isDesktop() ? 1.85 : 0),
            y: 0,
            z: 1.1,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          stageGroup.rotation,
          {
            x: 0.04,
            y: Math.PI * 1.1,
            z: 0.06,
            ease: "none",
          },
          0
        );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#action",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1.1,
          },
        })
        .to(
          stageGroup.position,
          {
            x: 0,
            y: -0.1,
            z: 1.45,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          stageGroup.rotation,
          {
            x: 0,
            y: Math.PI * 2.1,
            z: 0,
            ease: "none",
          },
          0
        );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#products",
            start: "top bottom",
            end: "top 20%",
            scrub: 1.1,
          },
        })
        .to(
          stageGroup.position,
          {
            x: () => (isDesktop() ? 2.15 : 0),
            y: () => (isDesktop() ? -0.1 : 0.9),
            z: 0.3,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          stageGroup.rotation,
          {
            x: 0.05,
            y: Math.PI * 4,
            z: -0.05,
            ease: "power2.out",
          },
          0
        );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#results",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1.2,
          },
        })
        .to(
          stageGroup.position,
          {
            x: 0,
            y: 0.25,
            z: -2.4,
            ease: "power1.inOut",
          },
          0
        )
        .to(
          stageGroup.rotation,
          {
            y: Math.PI * 5,
            z: 0,
            ease: "none",
          },
          0
        );
    });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let lastT = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const dt = Math.min(0.05, t - lastT);
      lastT = t;

      productPivot.position.y = Math.sin(t * 1.45) * 0.08;
      productPivot.rotation.y += 0.004;

      for (let i = 0; i < cubes.length; i++) {
        const c = cubes[i];
        c.mesh.position.y = c.baseY + Math.sin(t * c.speed + c.phase) * 0.24;
        c.mesh.rotation.x += c.rotSpeed;
        c.mesh.rotation.y += c.rotSpeed;
      }

      // Smoothly rising soap bubbles wrapping bottom -> top
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.sprite.position.y += b.speedY * dt;
        b.sprite.position.x =
          b.baseX + Math.sin(t * b.wobbleFreq + b.phase) * b.wobbleAmp;
        if (b.sprite.position.y > 4.8) {
          b.sprite.position.y = -4.8;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      ctx.revert();
      controls.dispose();
      Object.values(cache).forEach(disposeThreeGroup);
      cubeGeo.dispose();
      crystalMat.dispose();
      bubbleTex.dispose();
      bubbleMat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      mountProductRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (prevIndexRef.current !== activeProductIndex) {
      prevIndexRef.current = activeProductIndex;
      mountProductRef.current?.(activeProductIndex, true);
    }
  }, [activeProductIndex]);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none transition-all duration-700"
      />
      <div id="fizzora-webgl">
        <canvas ref={canvasRef} className="w-full h-full block outline-none" />
      </div>
    </>
  );
}
