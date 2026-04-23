import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Constants outside component to avoid stale-closure dependency warnings
const HERO_COLORS = [0x3D1A0E, 0x5C2A15, 0x7B3F00, 0x8B4513, 0xA0522D, 0xD4AF37];
const GOLD_COLOR = 0xD4AF37;

export default function ChocolateHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const W = el.offsetWidth || window.innerWidth;
    const H = el.offsetHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xFAF5EF); // warm cream background
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    // Bright studio lighting for light background
    scene.add(new THREE.AmbientLight(0xFFEDD8, 3.5)); // warm bright ambient
    const key = new THREE.PointLight(0xFFD580, 5, 35); // warm golden key
    key.position.set(5, 6, 6);
    scene.add(key);
    const fill = new THREE.PointLight(0xFFCCAA, 3, 28); // soft warm fill
    fill.position.set(-6, -2, 4);
    scene.add(fill);
    const rim = new THREE.PointLight(0xD4AF37, 3, 22); // gold rim accent
    rim.position.set(2, 4, -3);
    scene.add(rim);

    // Chocolate shapes (uses module-level HERO_COLORS & GOLD_COLOR constants)
    const meshes = [];

    for (let i = 0; i < 30; i++) {
      let geo;
      const r = Math.random();
      if (r < 0.35) {
        geo = new THREE.SphereGeometry(0.1 + Math.random() * 0.35, 16, 16);
      } else if (r < 0.65) {
        geo = new THREE.BoxGeometry(0.4 + Math.random() * 0.6, 0.08 + Math.random() * 0.12, 0.3 + Math.random() * 0.5);
      } else {
        geo = new THREE.TorusGeometry(0.18 + Math.random() * 0.22, 0.05 + Math.random() * 0.04, 8, 40);
      }

      const color = HERO_COLORS[Math.floor(Math.random() * HERO_COLORS.length)];
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: color === GOLD_COLOR ? 0.15 : 0.45,
        metalness: color === GOLD_COLOR ? 0.85 : 0.12,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 13,
        (Math.random() - 0.5) * 7
      );
      mesh.rotation.set(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, 0);
      mesh.userData = {
        rx: 0.001 + Math.random() * 0.002,
        ry: 0.002 + Math.random() * 0.003,
        initY: mesh.position.y,
        fp: Math.random() * Math.PI * 2,
        fs: 0.3 + Math.random() * 0.5,
      };

      scene.add(mesh);
      meshes.push(mesh);
    }

    // Gold dust particles
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(350 * 3);
    for (let i = 0; i < 350; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 24;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0x3D1A0E, size: 0.025, transparent: true, opacity: 0.25 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let mx = 0, my = 0;
    const onMouse = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    const clock = new THREE.Clock();
    let raf;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      meshes.forEach(m => {
        m.rotation.x += m.userData.rx;
        m.rotation.y += m.userData.ry;
        m.position.y = m.userData.initY + Math.sin(t * m.userData.fs + m.userData.fp) * 0.28;
      });
      particles.rotation.y = t * 0.007;
      camera.position.x += (mx * 1.2 - camera.position.x) * 0.02;
      camera.position.y += (my * 0.8 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      meshes.forEach(m => { m.geometry.dispose(); m.material.dispose(); });
      pGeo.dispose(); pMat.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" data-testid="hero-3d-canvas" />;
}
