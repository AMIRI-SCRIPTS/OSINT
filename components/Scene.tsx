"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Props {
  mode?: "hero" | "marker";
  lat?: number;
  lon?: number;
  className?: string;
}

export default function Scene({ mode = "hero", lat, lon, className }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = mode === "hero" ? 7.4 : 6.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    const group = new THREE.Group();
    scene.add(group);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2, 2),
      new THREE.MeshBasicMaterial({
        color: 0xc6ff3d,
        wireframe: true,
        transparent: true,
        opacity: mode === "hero" ? 0.14 : 0.24,
      }),
    );
    group.add(shell);

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(1.985, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0x0b0f12 }),
    );
    group.add(core);

    const count = 700;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.06 + Math.random() * 0.55;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const cloud = new THREE.Points(
      cloudGeo,
      new THREE.PointsMaterial({ color: 0xc6ff3d, size: 0.018, transparent: true, opacity: 0.6 }),
    );
    group.add(cloud);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.004, 8, 128),
      new THREE.MeshBasicMaterial({ color: 0xc6ff3d, transparent: true, opacity: 0.35 }),
    );
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    let marker: THREE.Object3D | null = null;
    if (mode === "marker" && typeof lat === "number" && typeof lon === "number") {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const r = 2.04;
      const p = new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      );
      marker = new THREE.Group();
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xff4d4d }),
      );
      marker.add(dot);
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.09, 0.13, 32),
        new THREE.MeshBasicMaterial({
          color: 0xff4d4d,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.7,
        }),
      );
      marker.add(halo);
      marker.position.copy(p);
      marker.lookAt(p.clone().multiplyScalar(2));
      group.add(marker);
    }

    let raf = 0;
    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onMove);

    const resize = () => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const clock = new THREE.Clock();
    const loop = () => {
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.16;
      group.rotation.x = Math.sin(t * 0.22) * 0.14 + target.y;
      group.rotation.z = target.x * 0.3;
      ring.rotation.z = t * 0.4;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      renderer.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | undefined;
        mat?.dispose?.();
      });
      el.removeChild(renderer.domElement);
    };
  }, [mode, lat, lon]);

  return <div ref={host} className={className ?? "h-full w-full"} aria-hidden />;
}