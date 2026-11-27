"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface NeuralUniverse3DProps {
  activeDomain?: string | null;
}

/**
 * Lazy-loaded volumetric Three.js 3D neural core and orbital lattice.
 * Runs exclusively inside one WebGL context when desktop viewport is in view,
 * with automatic cleanup and zero rendering overhead off-screen or on mobile.
 */
export default function NeuralUniverse3D({ activeDomain }: NeuralUniverse3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeDomainRef = useRef<string | null | undefined>(activeDomain);

  useEffect(() => {
    activeDomainRef.current = activeDomain;
  }, [activeDomain]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isNarrow = window.innerWidth < 768;
    if (prefersReduced || isNarrow) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 640;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.6);

    const universeGroup = new THREE.Group();
    scene.add(universeGroup);

    // 1. Inner luminous core sphere + subtle volumetric shell
    const coreGeo = new THREE.IcosahedronGeometry(1.15, 2);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x22c7d6,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const coreWire = new THREE.Mesh(coreGeo, coreWireMat);
    universeGroup.add(coreWire);

    const innerSolidGeo = new THREE.SphereGeometry(0.68, 24, 24);
    const innerSolidMat = new THREE.MeshBasicMaterial({
      color: 0x0e849a,
      transparent: true,
      opacity: 0.34,
    });
    const innerSolid = new THREE.Mesh(innerSolidGeo, innerSolidMat);
    universeGroup.add(innerSolid);

    // 2. Outer geodesic icosahedron lattice
    const outerGeo = new THREE.IcosahedronGeometry(2.25, 1);
    const outerWireMat = new THREE.MeshBasicMaterial({
      color: 0x0e849a,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const outerLattice = new THREE.Mesh(outerGeo, outerWireMat);
    universeGroup.add(outerLattice);

    // Extract unique vertices from outer icosahedron as synaptic nodes
    const outerPos = outerGeo.attributes.position;
    const nodeVertices: THREE.Vector3[] = [];
    for (let i = 0; i < outerPos.count; i++) {
      const v = new THREE.Vector3(outerPos.getX(i), outerPos.getY(i), outerPos.getZ(i));
      if (!nodeVertices.some((existing) => existing.distanceToSquared(v) < 0.001)) {
        nodeVertices.push(v);
      }
    }

    const nodeGeo = new THREE.BufferGeometry().setFromPoints(nodeVertices);
    const nodeMat = new THREE.PointsMaterial({
      color: 0x22c7d6,
      size: 0.11,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    outerLattice.add(nodePoints);

    // 3. Restrained champagne-gold orbital halo ring + secondary cyan orbit
    const goldRingGeo = new THREE.TorusGeometry(2.85, 0.011, 12, 120);
    const goldRingMat = new THREE.MeshBasicMaterial({
      color: 0xc6a76a,
      transparent: true,
      opacity: 0.42,
    });
    const goldRing = new THREE.Mesh(goldRingGeo, goldRingMat);
    goldRing.rotation.x = Math.PI * 0.36;
    goldRing.rotation.y = Math.PI * 0.14;
    universeGroup.add(goldRing);

    const cyanRingGeo = new THREE.TorusGeometry(3.25, 0.009, 12, 120);
    const cyanRingMat = new THREE.MeshBasicMaterial({
      color: 0x22c7d6,
      transparent: true,
      opacity: 0.26,
    });
    const cyanRing = new THREE.Mesh(cyanRingGeo, cyanRingMat);
    cyanRing.rotation.x = -Math.PI * 0.28;
    cyanRing.rotation.z = Math.PI * 0.22;
    universeGroup.add(cyanRing);

    // 4. Ambient synaptic micro-particles drifting in depth
    const particleCount = 190;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xb8c5d0,
      size: 0.042,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    universeGroup.add(particleField);

    // Pointer tracking with gentle damped inertia
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPointer.x = nx * 0.32;
      targetPointer.y = ny * 0.24;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let isInView = true;
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = entry.isIntersecting;
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isInView || document.hidden) return;

      const elapsed = clock.getElapsedTime();
      const boost = activeDomainRef.current ? 1.35 : 1.0;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      universeGroup.rotation.y = currentPointer.x + elapsed * 0.085 * boost;
      universeGroup.rotation.x = currentPointer.y + Math.sin(elapsed * 0.35) * 0.08;

      coreWire.rotation.y = -elapsed * 0.16 * boost;
      coreWire.rotation.z = elapsed * 0.09;
      const pulse = 1 + Math.sin(elapsed * 1.6) * 0.035;
      innerSolid.scale.setScalar(pulse);
      innerSolidMat.opacity = activeDomainRef.current ? 0.48 : 0.32;

      outerLattice.rotation.y = elapsed * 0.055;
      outerLattice.rotation.x = Math.cos(elapsed * 0.28) * 0.12;

      goldRing.rotation.z = elapsed * 0.06;
      cyanRing.rotation.z = -elapsed * 0.05;

      particleField.rotation.y = -elapsed * 0.03;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      coreGeo.dispose();
      coreWireMat.dispose();
      innerSolidGeo.dispose();
      innerSolidMat.dispose();
      outerGeo.dispose();
      outerWireMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      goldRingGeo.dispose();
      goldRingMat.dispose();
      cyanRingGeo.dispose();
      cyanRingMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-full pointer-events-none select-none"
    />
  );
}
