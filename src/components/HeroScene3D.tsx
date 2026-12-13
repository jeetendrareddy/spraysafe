"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroScene3DProps {
  onSpeakClick?: () => void;
}

function shouldUseStaticFallback(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) {
    return true;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return true;
  }
  return false;
}

export default function HeroScene3D({ onSpeakClick }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [useStatic, setUseStatic] = useState(false);

  useEffect(() => {
    if (shouldUseStaticFallback()) {
      setUseStatic(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setUseStatic(true);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 440;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 7.2);

    // Warm daylight lighting (earthy sunlight + soft leaf bounce)
    const ambient = new THREE.AmbientLight(0xfffbeb, 1.35);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    sunLight.position.set(5, 7, 6);
    scene.add(sunLight);

    const rimGreen = new THREE.PointLight(0x22c55e, 3.2, 16);
    rimGreen.position.set(-4, 2, 3);
    scene.add(rimGreen);

    const warmSoil = new THREE.PointLight(0xf59e0b, 2.4, 14);
    warmSoil.position.set(4, -2.5, 4);
    scene.add(warmSoil);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Central Floating 3D Microphone
    const micGroup = new THREE.Group();
    micGroup.position.set(-0.35, 0.2, 0.2);

    const capsuleGeo = new THREE.CapsuleGeometry(0.55, 0.85, 16, 24);
    const capsuleMat = new THREE.MeshStandardMaterial({
      color: 0x166534,
      metalness: 0.35,
      roughness: 0.25,
    });
    const capsule = new THREE.Mesh(capsuleGeo, capsuleMat);
    capsule.position.y = 0.55;
    micGroup.add(capsule);

    // Gold/crop-yellow grille band around mic
    const bandGeo = new THREE.TorusGeometry(0.58, 0.055, 16, 40);
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.6,
      roughness: 0.2,
    });
    const band = new THREE.Mesh(bandGeo, bandMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.28;
    micGroup.add(band);

    // U-cradle & soil-brown handle stem
    const cradleGeo = new THREE.TorusGeometry(0.78, 0.065, 14, 36, Math.PI);
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x4a3728,
      metalness: 0.55,
      roughness: 0.3,
    });
    const cradle = new THREE.Mesh(cradleGeo, metalMat);
    cradle.rotation.z = Math.PI;
    cradle.position.y = 0.22;
    micGroup.add(cradle);

    const stemGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.95, 20);
    const stem = new THREE.Mesh(stemGeo, metalMat);
    stem.position.y = -0.95;
    micGroup.add(stem);

    const baseGeo = new THREE.CylinderGeometry(0.52, 0.58, 0.14, 28);
    const base = new THREE.Mesh(baseGeo, metalMat);
    base.position.y = -1.45;
    micGroup.add(base);

    root.add(micGroup);

    // 2. Floating 3D Pesticide Bottle (right side, tilted playfully)
    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(1.75, -0.35, -0.35);
    bottleGroup.rotation.z = -0.18;
    bottleGroup.rotation.y = -0.35;

    const bottleBodyGeo = new THREE.CylinderGeometry(0.52, 0.56, 1.45, 24);
    const bottleBodyMat = new THREE.MeshStandardMaterial({
      color: 0x78350f,
      metalness: 0.15,
      roughness: 0.22,
    });
    const bottleBody = new THREE.Mesh(bottleBodyGeo, bottleBodyMat);
    bottleGroup.add(bottleBody);

    const neckGeo = new THREE.CylinderGeometry(0.22, 0.45, 0.35, 20);
    const neck = new THREE.Mesh(neckGeo, bottleBodyMat);
    neck.position.y = 0.88;
    bottleGroup.add(neck);

    const capGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.24, 20);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.35,
    });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 1.16;
    bottleGroup.add(cap);

    // Bright hazard label plate on bottle front
    const labelGeo = new THREE.BoxGeometry(0.68, 0.62, 0.08);
    const labelMat = new THREE.MeshStandardMaterial({
      color: 0xfafbf7,
      roughness: 0.4,
    });
    const labelPlate = new THREE.Mesh(labelGeo, labelMat);
    labelPlate.position.set(0, 0.02, 0.52);
    bottleGroup.add(labelPlate);

    // Hazard diamond/triangle accent
    const hazardGeo = new THREE.ConeGeometry(0.18, 0.24, 3);
    const hazardMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.25,
    });
    const hazardTriangle = new THREE.Mesh(hazardGeo, hazardMat);
    hazardTriangle.position.set(0, 0.04, 0.58);
    bottleGroup.add(hazardTriangle);

    root.add(bottleGroup);

    // 3. Concentric Glowing 3D Sound-Wave Rings
    const ringConfigs = [
      { radius: 1.35, tube: 0.032, color: 0x16a34a, opacity: 0.65 },
      { radius: 1.85, tube: 0.024, color: 0xeab308, opacity: 0.5 },
      { radius: 2.38, tube: 0.018, color: 0x2563eb, opacity: 0.35 },
    ];
    const waveRings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg, idx) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 64);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: cfg.opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(-0.35, 0.45, -0.2);
      mesh.rotation.x = 0.9 + idx * 0.22;
      mesh.rotation.y = -0.35 + idx * 0.28;
      root.add(mesh);
      waveRings.push(mesh);
    });

    // 4. Floating 3D Botanical Leaves
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.28, 0.22, 0.14, 0.58);
    leafShape.quadraticCurveTo(0, 0.72, -0.14, 0.58);
    leafShape.quadraticCurveTo(-0.28, 0.22, 0, 0);

    const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    const leafMat1 = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.35,
    });
    const leafMat2 = new THREE.MeshStandardMaterial({
      color: 0x65a30d,
      roughness: 0.4,
    });

    const leafPositions: [number, number, number, number, number][] = [
      [-1.95, 1.15, 0.3, 0.4, 0.6],
      [-1.7, -1.0, 0.5, -0.4, -0.5],
      [1.35, 1.35, -0.2, -0.5, 0.8],
      [2.15, 0.85, 0.4, 0.3, -0.8],
      [0.35, -1.45, 0.7, 0.2, 0.3],
    ];
    const leaves: THREE.Mesh[] = [];
    leafPositions.forEach(([x, y, z, rx, rz], i) => {
      const leaf = new THREE.Mesh(leafGeo, i % 2 === 0 ? leafMat1 : leafMat2);
      leaf.position.set(x, y, z);
      leaf.rotation.set(rx, i * 0.5, rz);
      leaf.scale.setScalar(0.85 + (i % 3) * 0.15);
      root.add(leaf);
      leaves.push(leaf);
    });

    // Pointer + Scroll state
    let pointerX = 0;
    let pointerY = 0;
    let scrollFactor = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / 700);
    };

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth pointer + scroll interpolation
      const targetRotY = pointerX * 0.32 + scrollFactor * 0.6 + Math.sin(t * 0.45) * 0.12;
      const targetRotX = -pointerY * 0.2 + scrollFactor * 0.25;
      root.rotation.y += (targetRotY - root.rotation.y) * 0.06;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.06;

      micGroup.position.y = 0.2 + Math.sin(t * 1.4) * 0.09;
      bottleGroup.position.y = -0.35 + Math.cos(t * 1.2) * 0.11;
      bottleGroup.rotation.y = -0.35 + Math.sin(t * 0.7) * 0.18;

      waveRings.forEach((ring, idx) => {
        const pulse = 1 + Math.sin(t * 2.1 - idx * 0.7) * 0.055;
        ring.scale.setScalar(pulse);
        ring.rotation.z = t * (0.22 + idx * 0.08);
      });

      leaves.forEach((leaf, idx) => {
        leaf.position.y += Math.sin(t * 1.3 + idx) * 0.0018;
        leaf.rotation.z += Math.sin(t * 0.9 + idx) * 0.002;
      });

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer?.dispose();
    };
  }, []);

  if (useStatic) {
    return (
      <div
        onClick={onSpeakClick}
        className="relative flex h-[340px] w-full cursor-pointer items-center justify-center rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#F3F4F1] via-[#FAFBF7] to-[#FEF3C7]/60 p-6 shadow-xl md:h-[440px]"
      >
        <svg
          viewBox="0 0 360 300"
          className="h-full w-full max-w-[340px]"
          aria-label="SpraySafe 3D safety illustration"
        >
          <circle cx="160" cy="145" r="110" fill="none" stroke="#16A34A" strokeWidth="2.5" opacity="0.35" />
          <circle cx="160" cy="145" r="82" fill="none" stroke="#EAB308" strokeWidth="2.5" opacity="0.45" />
          <rect x="130" y="65" width="60" height="105" rx="30" fill="#166534" />
          <rect x="126" y="112" width="68" height="10" rx="5" fill="#EAB308" />
          <path d="M110 132 A50 50 0 0 0 210 132" fill="none" stroke="#4A3728" strokeWidth="8" strokeLinecap="round" />
          <rect x="154" y="182" width="12" height="44" fill="#4A3728" />
          <rect x="128" y="224" width="64" height="12" rx="6" fill="#4A3728" />
          <g transform="translate(232,125) rotate(-10)">
            <rect x="0" y="22" width="54" height="92" rx="10" fill="#78350F" />
            <rect x="15" y="0" width="24" height="22" rx="4" fill="#DC2626" />
            <rect x="9" y="42" width="36" height="36" rx="4" fill="#FAFBF7" />
            <polygon points="27,48 39,70 15,70" fill="#F59E0B" />
          </g>
          <path d="M62 88 C80 72, 92 98, 70 112 C56 105, 54 96, 62 88 Z" fill="#16A34A" />
          <path d="M272 72 C292 60, 298 88, 276 98 C264 90, 264 80, 272 72 Z" fill="#65A30D" />
        </svg>
      </div>
    );
  }

  return (
    <div
      onClick={onSpeakClick}
      className="relative h-[340px] w-full cursor-pointer overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#F3F4F1]/80 via-[#FAFBF7] to-[#FEF3C7]/45 shadow-2xl shadow-emerald-950/10 md:h-[440px]"
    >
      {/* Subtle glowing aura */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-emerald-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -right-10 h-52 w-52 rounded-full bg-amber-300/30 blur-3xl" />

      <div ref={mountRef} className="h-full w-full" />

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/80 bg-white/85 px-4 py-2 text-xs font-semibold text-[#4A3728] shadow-sm backdrop-blur-md">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#16A34A]" />
          Interactive 3D • Move mouse or scroll
        </span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-[#166534]">
          50 Pesticides
        </span>
      </div>
    </div>
  );
}
