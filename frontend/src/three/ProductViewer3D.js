import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Color constants at module level to avoid stale-closure dependency warnings
const CHOC_DARK = 0x3D1A0E;
const CHOC_MILK = 0x8B5523;
const CHOC_GOLD = 0xD4AF37;

export default function ProductViewer3D({ category = 'bars' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const W = el.offsetWidth || 400;
    const H = el.offsetHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100);
    camera.position.set(0, 0.8, 5.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    el.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0x664422, 2.5));
    const key = new THREE.SpotLight(0xfff5e0, 4);
    key.position.set(4, 6, 5);
    key.castShadow = true;
    scene.add(key);
    const rim = new THREE.PointLight(0xD4AF37, 2.5, 18);
    rim.position.set(-3, 2, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0x8B4513, 1, 12);
    fill.position.set(0, -4, 2);
    scene.add(fill);

    const group = new THREE.Group();
    // Uses module-level CHOC_DARK, CHOC_MILK, CHOC_GOLD constants

    if (category === 'truffles') {
      // Truffle spheres cluster
      const positions = [
        [0, 0, 0], [-0.7, -0.3, 0.3], [0.7, -0.3, 0.3],
        [-0.35, 0.5, -0.2], [0.35, 0.5, -0.2], [0, -0.3, -0.7],
      ];
      positions.forEach(([x, y, z], i) => {
        const geo = new THREE.SphereGeometry(0.38, 32, 32);
        const col = i % 3 === 0 ? CHOC_DARK : i % 3 === 1 ? CHOC_MILK : CHOC_GOLD;
        const mat = new THREE.MeshStandardMaterial({ color: col, roughness: col === CHOC_GOLD ? 0.2 : 0.6, metalness: col === CHOC_GOLD ? 0.7 : 0.1 });
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z);
        m.castShadow = true;
        group.add(m);
      });
    } else if (category === 'gift_boxes') {
      // Gift box shape
      const boxGeo = new THREE.BoxGeometry(2, 1.4, 2);
      const boxMat = new THREE.MeshStandardMaterial({ color: 0x2A1A14, roughness: 0.7, metalness: 0.05 });
      const box = new THREE.Mesh(boxGeo, boxMat);
      group.add(box);
      // Lid
      const lidGeo = new THREE.BoxGeometry(2.08, 0.3, 2.08);
      const lidMat = new THREE.MeshStandardMaterial({ color: 0x1A0F0A, roughness: 0.6 });
      const lid = new THREE.Mesh(lidGeo, lidMat);
      lid.position.y = 0.85;
      group.add(lid);
      // Gold ribbon
      const ribGeo = new THREE.BoxGeometry(0.12, 1.75, 2.12);
      const ribMat = new THREE.MeshStandardMaterial({ color: CHOC_GOLD, roughness: 0.15, metalness: 0.8 });
      group.add(new THREE.Mesh(ribGeo, ribMat));
      const ribGeo2 = new THREE.BoxGeometry(2.12, 1.75, 0.12);
      group.add(new THREE.Mesh(ribGeo2, ribMat));
      // Bow
      const bowGeo = new THREE.TorusGeometry(0.28, 0.06, 8, 30, Math.PI);
      const bow1 = new THREE.Mesh(bowGeo, ribMat);
      bow1.position.set(-0.2, 1.02, 0); bow1.rotation.z = -0.3;
      group.add(bow1);
      const bow2 = new THREE.Mesh(bowGeo, ribMat);
      bow2.position.set(0.2, 1.02, 0); bow2.rotation.z = Math.PI + 0.3;
      group.add(bow2);
    } else {
      // Chocolate bar (default for bars, custom, etc.)
      const bodyGeo = new THREE.BoxGeometry(3, 0.28, 1.9);
      const bodyMat = new THREE.MeshStandardMaterial({ color: CHOC_DARK, roughness: 0.45, metalness: 0.12 });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.castShadow = true;
      group.add(body);
      // Segments
      const segMat = new THREE.MeshStandardMaterial({ color: 0x2A120A, roughness: 0.55 });
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 5; col++) {
          const s = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.1, 0.52), segMat);
          s.position.set(-1.12 + col * 0.58, 0.17, -0.54 + row * 0.56);
          group.add(s);
        }
      }
      // Wrapper edge
      const wrapMat = new THREE.MeshStandardMaterial({ color: CHOC_GOLD, roughness: 0.15, metalness: 0.9, transparent: true, opacity: 0.6 });
      const wrapGeo = new THREE.BoxGeometry(3.05, 0.32, 1.95);
      const wrap = new THREE.Mesh(wrapGeo, wrapMat);
      wrap.position.y = -0.02;
      group.add(wrap);
    }

    scene.add(group);

    // Interaction
    let isDragging = false, autoRotate = true;
    let prevMX = 0, prevMY = 0;
    let rotY = 0.4, rotX = 0.2;

    const down = (e) => { isDragging = true; autoRotate = false; prevMX = e.clientX || e.touches?.[0]?.clientX || 0; prevMY = e.clientY || e.touches?.[0]?.clientY || 0; };
    const move = (e) => {
      if (!isDragging) return;
      const cx = e.clientX || e.touches?.[0]?.clientX || prevMX;
      const cy = e.clientY || e.touches?.[0]?.clientY || prevMY;
      rotY += (cx - prevMX) * 0.01;
      rotX += (cy - prevMY) * 0.008;
      prevMX = cx; prevMY = cy;
    };
    const up = () => { isDragging = false; setTimeout(() => { autoRotate = true; }, 1500); };

    el.addEventListener('mousedown', down);
    el.addEventListener('touchstart', down, { passive: true });
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('mouseup', up);
    window.addEventListener('touchend', up);

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (autoRotate) rotY += 0.007;
      group.rotation.y = rotY;
      group.rotation.x = rotX;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = el.offsetWidth / el.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.offsetWidth, el.offsetHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('mousedown', down);
      el.removeEventListener('touchstart', down);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchend', up);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, [category]);

  return (
    <div
      ref={mountRef}
      data-testid="product-viewer-3d"
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  );
}
