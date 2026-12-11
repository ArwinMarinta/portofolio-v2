"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
export default function HeroScene() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const art = ref.current?.parentElement;
    if (!art) return;
    try {
      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
      });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.15));
      const host = document.createElement("div");
      host.className = "hero3d";
      host.setAttribute("aria-hidden", "true");
      host.append(renderer.domElement);
      art.prepend(host);
      art.classList.add("has-3d");
      const scene = new THREE.Scene(),
        camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.z = 9;
      const group = new THREE.Group();
      scene.add(group);
      scene.add(new THREE.AmbientLight(0xffffff, 2));
      const light = new THREE.DirectionalLight(0xffffff, 3);
      light.position.set(3, 4, 5);
      scene.add(light);
      const colors = [0xffffff, 0xeb2e33, 0x92d8ff];
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(2.25 + i * 0.32, 0.025, 8, 64),
          new THREE.MeshStandardMaterial({
            color: colors[i],
            transparent: true,
            opacity: 0.8,
          }),
        );
        ring.rotation.set(0.5 + i * 0.65, 0.4 + i * 0.6, 0.2);
        group.add(ring);
      }
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const mesh = new THREE.Mesh(
          new THREE.IcosahedronGeometry(i % 3 === 0 ? 0.15 : 0.075, 0),
          new THREE.MeshStandardMaterial({
            color: colors[i % 3],
            roughness: 0.35,
          }),
        );
        mesh.position.set(
          Math.cos(a) * 2.8,
          Math.sin(a) * 2.3,
          Math.sin(a * 2) * 0.8,
        );
        group.add(mesh);
      }
      const resize = () => {
        const w = art.clientWidth,
          h = art.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(art);
      resize();
      let x = 0,
        y = 0;
      const pointer = (e: PointerEvent) => {
        const r = art.getBoundingClientRect();
        x = (e.clientX - r.left) / r.width - 0.5;
        y = (e.clientY - r.top) / r.height - 0.5;
      };
      const reset = () => {
        x = 0;
        y = 0;
      };
      art.addEventListener("pointermove", pointer);
      art.addEventListener("pointerleave", reset);
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      let frame = 0,
        last = 0,
        inView = true;
      const visibility = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      });
      visibility.observe(art);
      const animate = (now = 0) => {
        if (!art.isConnected) return;
        frame = requestAnimationFrame(animate);
        if (!inView || document.hidden || now - last < 32) return;
        last = now;
        if (!reduced.matches) {
          group.rotation.z += 0.003;
          group.rotation.y += (x * 0.6 - group.rotation.y) * 0.04;
          group.rotation.x += (y * 0.5 - group.rotation.x) * 0.04;
        }
        renderer.render(scene, camera);
      };
      animate();
      return () => {
        cancelAnimationFrame(frame);
        visibility.disconnect();
        observer.disconnect();
        art.removeEventListener("pointermove", pointer);
        art.removeEventListener("pointerleave", reset);
        group.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            o.geometry.dispose();
            const materials = Array.isArray(o.material)
              ? o.material
              : [o.material];
            materials.forEach((m) => m.dispose());
          }
        });
        renderer.dispose();
        host.remove();
        art.classList.remove("has-3d");
      };
    } catch (e) {
      console.warn("3D unavailable", e);
    }
  }, []);
  return <span ref={ref} hidden />;
}
