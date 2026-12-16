import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createRoundedBar(w, h, d, r = 0.08) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const extrudeSettings = {
    depth: d,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 2,
    bevelSize: 0.06,
    bevelThickness: 0.06,
  };
  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geo.center();
  return geo;
}

export default function ElasticHVCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Lighting (Warm key + Flame rim + Soft fill)
    const ambient = new THREE.AmbientLight(0xfff4e8, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffdfc2, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff4d1c, 5.5, 16);
    rimLight.position.set(-4, -2, 3.5);
    scene.add(rimLight);

    const cobaltFill = new THREE.PointLight(0x2e5bff, 3.2, 14);
    cobaltFill.position.set(3.5, -3.5, 2.5);
    scene.add(cobaltFill);

    // Materials
    const sculptureMat = new THREE.MeshPhysicalMaterial({
      color: 0x161413,
      roughness: 0.24,
      metalness: 0.12,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: 0xff4d1c,
      roughness: 0.2,
      metalness: 0.08,
      clearcoat: 0.9,
      emissive: 0x3a0b00,
    });

    const cobaltMat = new THREE.MeshPhysicalMaterial({
      color: 0x2e5bff,
      roughness: 0.16,
      metalness: 0.1,
      clearcoat: 1.0,
      emissive: 0x091645,
    });

    const hvGroup = new THREE.Group();
    scene.add(hvGroup);

    // Build "H"
    const hGroup = new THREE.Group();
    const hLeft = new THREE.Mesh(createRoundedBar(0.42, 2.15, 0.42), sculptureMat);
    hLeft.position.set(-0.62, 0, 0);
    const hRight = new THREE.Mesh(createRoundedBar(0.42, 2.15, 0.42), sculptureMat);
    hRight.position.set(0.62, 0, 0);
    const hBridge = new THREE.Mesh(createRoundedBar(1.32, 0.38, 0.4), accentMat);
    hBridge.position.set(0, 0, 0.02);
    hGroup.add(hLeft, hRight, hBridge);
    hGroup.position.set(-1.15, 0, 0);

    // Build floating Cobalt "•"
    const dotMesh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 32), cobaltMat);
    dotMesh.position.set(-0.02, -0.78, 0.25);

    // Build "V"
    const vGroup = new THREE.Group();
    const vLeft = new THREE.Mesh(createRoundedBar(0.42, 2.24, 0.42), sculptureMat);
    vLeft.position.set(-0.44, 0, 0);
    vLeft.rotation.z = 0.34;
    const vRight = new THREE.Mesh(createRoundedBar(0.42, 2.24, 0.42), sculptureMat);
    vRight.position.set(0.44, 0, 0);
    vRight.rotation.z = -0.34;
    vGroup.add(vLeft, vRight);
    vGroup.position.set(1.15, 0, 0);

    hvGroup.add(hGroup, dotMesh, vGroup);

    // Elastic Spring Physics State
    const spring = {
      stretchX: 0,
      stretchY: 0,
      rotX: 0,
      rotY: 0,
      velX: 0,
      velY: 0,
      velRotX: 0,
      velRotY: 0,
      targetX: 0,
      targetY: 0,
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
        spring.targetX = THREE.MathUtils.clamp(dx * 2.2, -0.85, 0.85);
        spring.targetY = THREE.MathUtils.clamp(-dy * 2.2, -0.85, 0.85);
      } else {
        spring.targetX = nx * 0.22;
        spring.targetY = ny * 0.22;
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
      spring.targetX = 0;
      spring.targetY = 0;
      container.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      if (!spring.isDragging) {
        spring.targetX = 0;
        spring.targetY = 0;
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

      // Elastic spring-damper integration
      const stiffness = spring.isDragging ? 0.18 : 0.085;
      const damping = spring.isDragging ? 0.72 : 0.82;

      const fx = (spring.targetX - spring.stretchX) * stiffness;
      const fy = (spring.targetY - spring.stretchY) * stiffness;
      spring.velX = (spring.velX + fx) * damping;
      spring.velY = (spring.velY + fy) * damping;
      spring.stretchX += spring.velX;
      spring.stretchY += spring.velY;

      // Apply squishy scale + rotation + position
      const pullMag = Math.hypot(spring.stretchX, spring.stretchY);
      const squash = 1 + pullMag * 0.35;
      const stretch = 1 / Math.sqrt(squash);

      hvGroup.scale.set(
        squash + Math.abs(spring.stretchX) * 0.18,
        stretch + Math.abs(spring.stretchY) * 0.18,
        stretch
      );

      hvGroup.position.x = spring.stretchX * 0.65;
      hvGroup.position.y = spring.stretchY * 0.65 + Math.sin(t * 1.6) * 0.09;

      hvGroup.rotation.y = spring.stretchX * 0.75 + Math.sin(t * 0.8) * 0.12;
      hvGroup.rotation.x = -spring.stretchY * 0.65 + Math.cos(t * 0.7) * 0.06;

      // Secondary elastic lag on the cobalt sphere
      dotMesh.position.y = -0.78 + Math.sin(t * 2.4) * 0.1 + spring.stretchY * 0.4;
      dotMesh.position.x = -0.02 + spring.stretchX * 0.45;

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
      className="hero-3d-wrap"
      data-cursor="drag"
      aria-label="Interactive elastic 3D HV sculpture"
    >
      <div className="hero-3d-badge">
        <span className="hero-3d-pill">Drag or pull HV · Elastic 3D</span>
        <span className="hero-3d-pill">WebGL · 60fps</span>
      </div>
    </div>
  );
}
