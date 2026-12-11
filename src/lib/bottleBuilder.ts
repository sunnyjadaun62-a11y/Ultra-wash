import * as THREE from "three";
import type { Product } from "@/data/products";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createProductLabelTexture(product: Product): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    return fallback;
  }

  // Label Background Gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 1024);
  grad.addColorStop(0, "#FFFFFF");
  grad.addColorStop(0.55, "#F8FAFC");
  grad.addColorStop(1, "#E2E8F0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Top Navy Header Band
  ctx.fillStyle = "#06152D";
  ctx.fillRect(0, 0, 1024, 155);

  // Green Accent Stripe
  ctx.fillStyle = "#16A34A";
  ctx.fillRect(0, 155, 1024, 24);

  // House Roof Graphic inside Label
  ctx.strokeStyle = "#0D2B6B";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(350, 295);
  ctx.lineTo(512, 205);
  ctx.lineTo(674, 295);
  ctx.stroke();

  // House Window Squares
  ctx.fillStyle = "#0D2B6B";
  ctx.fillRect(486, 265, 22, 22);
  ctx.fillRect(516, 265, 22, 22);
  ctx.fillRect(486, 295, 22, 22);
  ctx.fillRect(516, 295, 22, 22);

  // Green Swoosh under house
  ctx.strokeStyle = "#16A34A";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(350, 345);
  ctx.quadraticCurveTo(512, 315, 674, 345);
  ctx.stroke();

  // Brand Wordmark: ULTRA WASH+
  ctx.font = '800 94px "Instrument Sans", Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.fillStyle = "#06152D";
  ctx.fillText("ULTRA", 368, 445);
  ctx.fillStyle = "#16A34A";
  ctx.fillText("WASH+", 688, 445);

  // Navy Pill Tagline
  ctx.fillStyle = "#06152D";
  roundRect(ctx, 130, 472, 764, 54, 27);
  ctx.fill();
  ctx.font = '600 25px "Instrument Sans", Arial, sans-serif';
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("POWERFUL CLEANING. HEALTHIER LIVING.", 512, 507);

  // Product Name Banner (Dynamic Color)
  ctx.fillStyle = product.accentHex;
  roundRect(ctx, 110, 560, 804, 135, 32);
  ctx.fill();

  ctx.font = '700 62px "Anton", "Instrument Sans", Arial, sans-serif';
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(product.name.toUpperCase(), 512, 648);

  // Quality Badge
  ctx.fillStyle = "#06152D";
  roundRect(ctx, 220, 730, 584, 72, 36);
  ctx.fill();
  ctx.font = '600 30px "Instrument Sans", Arial, sans-serif';
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("TRUSTED QUALITY • DIRECT FACTORY", 512, 777);

  // Bottom Manufacturer Footer
  ctx.fillStyle = "#0D2B6B";
  ctx.fillRect(0, 855, 1024, 169);
  ctx.font = '600 28px "Instrument Sans", Arial, sans-serif';
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("POWER OF CLEANNESS • TRUST OF QUALITY", 512, 915);
  ctx.font = '500 24px "Instrument Sans", Arial, sans-serif';
  ctx.fillStyle = "#BBF7D0";
  ctx.fillText("PRODUCT MANUFACTURER • GHAZIABAD (U.P.)", 512, 962);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function buildProceduralBottle(product: Product): THREE.Group {
  const group = new THREE.Group();

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(product.shellColor),
    roughness: product.opaque ? 0.14 : 0.05,
    metalness: product.opaque ? 0.14 : 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0,
    envMapIntensity: 1.9,
    transmission: product.opaque ? 0.0 : 0.84,
    ior: 1.5,
    thickness: 0.65,
    attenuationColor: new THREE.Color(product.liquidColor),
    attenuationDistance: 1.6,
    transparent: !product.opaque,
    opacity: product.opaque ? 1.0 : 0.94,
  });

  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(product.liquidColor),
    roughness: 0.05,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.6,
    emissive: new THREE.Color(product.liquidColor),
    emissiveIntensity: 0.32,
  });

  const capMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(product.capColor),
    roughness: 0.16,
    metalness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.7,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.1,
    metalness: 0.94,
    envMapIntensity: 2.2,
  });

  function makeLathe(
    pointsArray: [number, number][],
    mat: THREE.Material,
    segments = 64
  ): THREE.Mesh {
    const pts = pointsArray.map(([x, y]) => new THREE.Vector2(x, y));
    const geo = new THREE.LatheGeometry(pts, segments);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  function addCurvedLabel(
    radiusTop: number,
    radiusBottom: number,
    height: number,
    yCenter: number,
    arcAngle = Math.PI * 0.85
  ) {
    const tex = createProductLabelTexture(product);
    const labelGeo = new THREE.CylinderGeometry(
      radiusTop,
      radiusBottom,
      height,
      48,
      1,
      true,
      -arcAngle / 2,
      arcAngle
    );
    const labelMat = new THREE.MeshPhysicalMaterial({
      map: tex,
      roughness: 0.14,
      metalness: 0.06,
      clearcoat: 0.95,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.4,
      side: THREE.FrontSide,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = yCenter;
    group.add(labelMesh);
  }

  switch (product.bottleType) {
    case "angled-harpic": {
      const bodyPts: [number, number][] = [
        [0.0, -2.0],
        [0.82, -2.0],
        [0.92, -1.85],
        [0.95, -1.1],
        [0.86, -0.2],
        [0.88, 0.55],
        [0.68, 1.05],
        [0.34, 1.35],
        [0.0, 1.35],
      ];
      const body = makeLathe(bodyPts, shellMat);
      body.scale.set(1.05, 1.0, 0.72);
      group.add(body);

      const neckGroup = new THREE.Group();
      neckGroup.position.set(0, 1.32, 0);
      neckGroup.rotation.z = -0.34;

      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.36, 0.26, 32),
        capMat
      );
      collar.position.y = 0.12;
      neckGroup.add(collar);

      const spout = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.26, 0.56, 32),
        capMat
      );
      spout.position.y = 0.5;
      neckGroup.add(spout);

      const tip = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 20, 20),
        capMat
      );
      tip.position.y = 0.78;
      neckGroup.add(tip);

      group.add(neckGroup);

      const labelMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 0.96, 1.65, 48, 1, true, -0.78, 1.56),
        new THREE.MeshPhysicalMaterial({
          map: createProductLabelTexture(product),
          roughness: 0.25,
          clearcoat: 0.6,
        })
      );
      labelMesh.position.y = -0.55;
      labelMesh.scale.set(1.06, 1.0, 0.73);
      group.add(labelMesh);
      break;
    }

    case "trigger-spray": {
      const bodyPts: [number, number][] = [
        [0.0, -2.0],
        [0.76, -2.0],
        [0.84, -1.85],
        [0.82, -0.6],
        [0.64, 0.25],
        [0.72, 0.85],
        [0.46, 1.22],
        [0.24, 1.42],
        [0.0, 1.42],
      ];
      group.add(makeLathe(bodyPts, shellMat));

      const liqPts: [number, number][] = [
        [0.0, -1.94],
        [0.71, -1.94],
        [0.78, -1.82],
        [0.76, -0.6],
        [0.59, 0.25],
        [0.64, 0.68],
        [0.0, 0.68],
      ];
      group.add(makeLathe(liqPts, liquidMat));

      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 3.2, 12),
        new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.65,
        })
      );
      tube.position.set(0.05, -0.3, 0);
      tube.rotation.z = 0.05;
      group.add(tube);

      const sprayGroup = new THREE.Group();
      sprayGroup.position.y = 1.42;

      const screwRing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.27, 0.27, 0.22, 32),
        capMat
      );
      screwRing.position.y = 0.1;
      sprayGroup.add(screwRing);

      const hood = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.26, 0.92),
        capMat
      );
      hood.position.set(0, 0.34, 0.16);
      sprayGroup.add(hood);

      const nozzleTip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.11, 0.14, 20),
        chromeMat
      );
      nozzleTip.rotation.x = Math.PI / 2;
      nozzleTip.position.set(0, 0.34, 0.66);
      sprayGroup.add(nozzleTip);

      const trigger = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, 0.48, 0.12),
        chromeMat
      );
      trigger.position.set(0, 0.02, 0.42);
      trigger.rotation.x = -0.38;
      sprayGroup.add(trigger);

      group.add(sprayGroup);
      addCurvedLabel(0.79, 0.85, 1.35, -1.15, Math.PI * 0.88);
      break;
    }

    case "pump-dispenser": {
      const bodyPts: [number, number][] = [
        [0.0, -2.0],
        [0.85, -2.0],
        [0.96, -1.82],
        [0.98, -0.3],
        [0.92, 0.65],
        [0.62, 1.08],
        [0.28, 1.25],
        [0.0, 1.25],
      ];
      group.add(makeLathe(bodyPts, shellMat));

      const liqPts: [number, number][] = [
        [0.0, -1.94],
        [0.81, -1.94],
        [0.91, -1.78],
        [0.92, -0.3],
        [0.86, 0.55],
        [0.0, 0.55],
      ];
      group.add(makeLathe(liqPts, liquidMat));

      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.33, 0.26, 32),
        capMat
      );
      collar.position.y = 1.36;
      group.add(collar);

      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.35, 24),
        chromeMat
      );
      stem.position.y = 1.62;
      group.add(stem);

      const pumpHead = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.16, 0.16, 24),
        capMat
      );
      pumpHead.position.y = 1.82;
      group.add(pumpHead);

      const spoutCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.84, 0),
        new THREE.Vector3(0, 1.88, 0.28),
        new THREE.Vector3(0, 1.72, 0.54),
      ]);
      const spoutGeo = new THREE.TubeGeometry(spoutCurve, 20, 0.055, 16, false);
      group.add(new THREE.Mesh(spoutGeo, capMat));

      addCurvedLabel(0.98, 0.99, 1.55, -0.65, Math.PI * 0.85);
      break;
    }

    case "waist-squeeze": {
      const bodyPts: [number, number][] = [
        [0.0, -2.0],
        [0.78, -2.0],
        [0.86, -1.82],
        [0.84, -0.95],
        [0.66, -0.15],
        [0.85, 0.65],
        [0.72, 1.12],
        [0.28, 1.38],
        [0.0, 1.38],
      ];
      group.add(makeLathe(bodyPts, shellMat));

      const liqPts: [number, number][] = [
        [0.0, -1.94],
        [0.73, -1.94],
        [0.8, -1.78],
        [0.78, -0.95],
        [0.61, -0.15],
        [0.79, 0.62],
        [0.68, 0.92],
        [0.0, 0.92],
      ];
      group.add(makeLathe(liqPts, liquidMat));

      const capBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.32, 0.34, 32),
        capMat
      );
      capBase.position.y = 1.54;
      group.add(capBase);

      const pullTip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.14, 0.22, 24),
        chromeMat
      );
      pullTip.position.y = 1.78;
      group.add(pullTip);

      addCurvedLabel(0.84, 0.85, 1.05, -1.25, Math.PI * 0.88);
      break;
    }

    case "handled-jug": {
      const bodyPts: [number, number][] = [
        [0.0, -2.0],
        [0.95, -2.0],
        [1.05, -1.82],
        [1.05, 0.72],
        [0.82, 1.18],
        [0.36, 1.38],
        [0.0, 1.38],
      ];
      const jugBody = makeLathe(bodyPts, shellMat);
      jugBody.scale.set(1.06, 1.0, 0.82);
      group.add(jugBody);

      const handleCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.75, 0.95, 0),
        new THREE.Vector3(1.38, 0.82, 0),
        new THREE.Vector3(1.42, -0.25, 0),
        new THREE.Vector3(0.95, -0.45, 0),
      ]);
      const handleGeo = new THREE.TubeGeometry(handleCurve, 28, 0.14, 20, false);
      const handleMesh = new THREE.Mesh(handleGeo, shellMat);
      handleMesh.castShadow = true;
      group.add(handleMesh);

      const dosingCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.4, 0.52, 32),
        capMat
      );
      dosingCap.position.y = 1.62;
      group.add(dosingCap);

      const labelMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.06, 1.06, 1.75, 48, 1, true, -0.78, 1.56),
        new THREE.MeshPhysicalMaterial({
          map: createProductLabelTexture(product),
          roughness: 0.25,
          clearcoat: 0.6,
        })
      );
      labelMesh.position.y = -0.58;
      labelMesh.scale.set(1.07, 1.0, 0.83);
      group.add(labelMesh);
      break;
    }

    case "ribbed-floor": {
      const bodyPts: [number, number][] = [
        [0.0, -2.0],
        [0.78, -2.0],
        [0.85, -1.85],
        [0.85, -1.3],
        [0.78, -1.22],
        [0.85, -1.14],
        [0.85, 0.45],
        [0.78, 0.53],
        [0.85, 0.61],
        [0.78, 0.95],
        [0.32, 1.38],
        [0.0, 1.38],
      ];
      group.add(makeLathe(bodyPts, shellMat));

      const liqPts: [number, number][] = [
        [0.0, -1.94],
        [0.74, -1.94],
        [0.79, -1.82],
        [0.79, 0.72],
        [0.0, 0.72],
      ];
      group.add(makeLathe(liqPts, liquidMat));

      const dosingCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.34, 0.46, 32),
        capMat
      );
      dosingCap.position.y = 1.6;
      group.add(dosingCap);

      addCurvedLabel(0.86, 0.86, 1.48, -0.38, Math.PI * 0.88);
      break;
    }

    case "auto-sport": {
      const bodyPts: [number, number][] = [
        [0.0, -2.0],
        [0.82, -2.0],
        [0.92, -1.78],
        [0.86, -0.4],
        [0.94, 0.45],
        [0.74, 1.05],
        [0.3, 1.36],
        [0.0, 1.36],
      ];
      group.add(makeLathe(bodyPts, shellMat));

      const shoulderRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.045, 16, 48),
        capMat
      );
      shoulderRing.rotation.x = Math.PI / 2;
      shoulderRing.position.y = 1.02;
      group.add(shoulderRing);

      const sportCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.33, 0.45, 32),
        capMat
      );
      sportCap.position.y = 1.56;
      group.add(sportCap);

      addCurvedLabel(0.92, 0.88, 1.55, -0.55, Math.PI * 0.88);
      break;
    }

    case "classic-phenyl":
    default: {
      const bodyPts: [number, number][] = [
        [0.0, -2.0],
        [0.84, -2.0],
        [0.9, -1.85],
        [0.9, 0.78],
        [0.68, 1.15],
        [0.32, 1.36],
        [0.0, 1.36],
      ];
      group.add(makeLathe(bodyPts, shellMat));

      const safetyCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.34, 0.35, 0.42, 36),
        capMat
      );
      safetyCap.position.y = 1.56;
      group.add(safetyCap);

      addCurvedLabel(0.91, 0.91, 1.75, -0.55, Math.PI * 0.88);
      break;
    }
  }

  // Glossy surface condensation droplets (Fizzora-style crisp specular beads)
  const beadGeo = new THREE.SphereGeometry(0.032, 12, 12);
  const beadMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.02,
    metalness: 0.0,
    transmission: 0.94,
    ior: 1.33,
    clearcoat: 1.0,
    envMapIntensity: 2.2,
  });

  for (let i = 0; i < 24; i++) {
    const theta = ((i * 137.5) % 360) * (Math.PI / 180);
    const y = -1.65 + ((i * 0.13) % 2.45);
    const r = 0.89;
    const bead = new THREE.Mesh(beadGeo, beadMat);
    const s = 0.65 + ((i * 7) % 10) * 0.08;
    bead.scale.set(s, s * 1.15, s * 0.65);
    bead.position.set(Math.sin(theta) * r, y, Math.cos(theta) * r);
    bead.lookAt(Math.sin(theta) * (r + 1), y, Math.cos(theta) * (r + 1));
    group.add(bead);
  }

  return group;
}

export function disposeThreeGroup(group: THREE.Object3D) {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const materials = Array.isArray(obj.material)
        ? obj.material
        : [obj.material];
      materials.forEach((mat) => {
        if (mat && typeof mat.dispose === "function") {
          if ("map" in mat && mat.map instanceof THREE.Texture) {
            mat.map.dispose();
          }
          mat.dispose();
        }
      });
    }
  });
}
