import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Clean, well-framed 3D Architectural Node Core
 * Floats directly on the canvas with generous breathing room (no clipping)
 * and smooth spring-damper elasticity on hover/drag.
 */
export default function ElasticCoreCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Warm Daylight Studio Lighting
    scene.add(new THREE.AmbientLight(0xfff5eb, 1.4));

    const keyLight = new THREE.DirectionalLight(0xffe8d6, 2.6);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const flameRim = new THREE.PointLight(0xff5a26, 6.0, 18);
    flameRim.position.set(-4, -2, 4);
    scene.add(flameRim);

    const cobaltRim = new THREE.PointLight(0x2e5bff, 4.5, 16);
    cobaltRim.position.set(4, 3, 3);
    scene.add(cobaltRim);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Precision Copper/Amber Outer Rings (Gyroscopic Server Architecture)
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: 0xd95d39,
      roughness: 0.22,
      metalness: 0.55,
      clearcoat: 0.9,
    });

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.055, 24, 96),
      ringMat
    );
    ring1.rotation.x = 0.65;
    ring1.rotation.y = 0.35;

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.02, 0.045, 24, 96),
      new THREE.MeshPhysicalMaterial({
        color: 0x242220,
        roughness: 0.25,
        metalness: 0.7,
        clearcoat: 1.0,
      })
    );
    ring2.rotation.x = -0.85;
    ring2.rotation.z = 0.45;

    // Inner Faceted Glass-like Core
    const prism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.62, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0xff8a3d,
        roughness: 0.12,
        metalness: 0.15,
        clearcoat: 1.0,
        emissive: 0x3b0f00,
      })
    );

    // Orbiting Cobalt Node
    const cobaltNode = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 24, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0x2e5bff,
        roughness: 0.15,
        clearcoat: 1.0,
        emissive: 0x0e247a,
      })
    );
    cobaltNode.position.set(1.32, 0, 0);
    ring1.add(cobaltNode);

    coreGroup.add(ring1, ring2, prism);

    // Elastic Spring Physics
    const spring = {
      sx: 0,
      sy: 0,
      vx: 0,
      vy: 0,
      tx: 0,
      ty: 0,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (spring.isDragging) {
        const dx = (e.clientX - spring.dragStartX) / rect.width;
        const dy = (e.clientY - spring.dragStartY) / rect.height;
        spring.tx = THREE.MathUtils.clamp(dx * 2.4, -0.85, 0.85);
        spring.ty = THREE.MathUtils.clamp(-dy * 2.4, -0.85, 0.85);
      } else {
        spring.tx = nx * 0.2;
        spring.ty = ny * 0.2;
      }
    };

    const onPointerDown = (e) => {
      spring.isDragging = true;
      spring.dragStartX = e.clientX;
      spring.dragStartY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerUp = (e) => {
      spring.isDragging = false;
      spring.tx = 0;
      spring.ty = 0;
      container.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      if (!spring.isDragging) {
        spring.tx = 0;
        spring.ty = 0;
      }
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const stiffness = spring.isDragging ? 0.22 : 0.09;
      const damping = spring.isDragging ? 0.72 : 0.82;

      spring.vx = (spring.vx + (spring.tx - spring.sx) * stiffness) * damping;
      spring.vy = (spring.vy + (spring.ty - spring.sy) * stiffness) * damping;
      spring.sx += spring.vx;
      spring.sy += spring.vy;

      const pull = Math.hypot(spring.sx, spring.sy);
      const squash = 1 + pull * 0.3;
      const stretch = 1 / Math.sqrt(squash);

      coreGroup.scale.set(
        squash + Math.abs(spring.sx) * 0.14,
        stretch + Math.abs(spring.sy) * 0.14,
        stretch
      );
      coreGroup.position.x = spring.sx * 0.45;
      coreGroup.position.y = spring.sy * 0.45 + Math.sin(t * 1.4) * 0.08;

      ring1.rotation.z = t * 0.35 + spring.sx * 0.8;
      ring1.rotation.x = 0.65 - spring.sy * 0.6;
      ring2.rotation.y = -t * 0.45 + spring.sx * 0.7;
      prism.rotation.y = t * 0.55;
      prism.rotation.x = t * 0.3;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="jm-core-stage"
      data-cursor="drag"
      aria-label="Interactive elastic 3D architectural core"
    />
  );
}
