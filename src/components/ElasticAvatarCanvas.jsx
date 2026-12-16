import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Elastic 3D Avatar of Harsha (Backend Engineer)
 * Built in Three.js with tactile physical materials, cursor-tracking visor eyes,
 * headphones, orbiting server/packet nodes, and real-time spring-damper squishiness.
 */
export default function ElasticAvatarCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    // Warm Editorial Studio Lighting
    scene.add(new THREE.AmbientLight(0xfff3e6, 1.0));

    const keyLight = new THREE.DirectionalLight(0xffe1c4, 2.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const flameRim = new THREE.PointLight(0xff4d1c, 6.2, 16);
    flameRim.position.set(-3.8, 1.5, 3.2);
    scene.add(flameRim);

    const cobaltFill = new THREE.PointLight(0x2e5bff, 3.8, 14);
    cobaltFill.position.set(3.5, -2.5, 2.8);
    scene.add(cobaltFill);

    // Tactile Clay/Vinyl-like Physical Materials
    const skinMat = new THREE.MeshPhysicalMaterial({
      color: 0xd99b72,
      roughness: 0.36,
      metalness: 0.04,
      clearcoat: 0.35,
      clearcoatRoughness: 0.35,
    });

    const hairMat = new THREE.MeshPhysicalMaterial({
      color: 0x161413,
      roughness: 0.38,
      metalness: 0.08,
      clearcoat: 0.45,
    });

    const hoodieMat = new THREE.MeshPhysicalMaterial({
      color: 0x18181b,
      roughness: 0.45,
      metalness: 0.05,
      clearcoat: 0.25,
    });

    const accentFlameMat = new THREE.MeshPhysicalMaterial({
      color: 0xff4d1c,
      roughness: 0.22,
      metalness: 0.12,
      clearcoat: 0.9,
      emissive: 0x2b0800,
    });

    const visorFrameMat = new THREE.MeshPhysicalMaterial({
      color: 0x111113,
      roughness: 0.18,
      metalness: 0.6,
      clearcoat: 1.0,
    });

    const eyeGlowMat = new THREE.MeshPhysicalMaterial({
      color: 0x2e5bff,
      emissive: 0x2e5bff,
      emissiveIntensity: 1.6,
      roughness: 0.1,
    });

    const packetMat = new THREE.MeshPhysicalMaterial({
      color: 0xff8a3d,
      roughness: 0.2,
      metalness: 0.2,
      clearcoat: 0.85,
      emissive: 0x3b1200,
    });

    // Root elastic character group
    const avatarRoot = new THREE.Group();
    scene.add(avatarRoot);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.35, 0);
    avatarRoot.add(headGroup);

    // Sculpted Head
    const headMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.02, 48, 48),
      skinMat
    );
    headMesh.scale.set(0.95, 1.08, 0.96);
    headGroup.add(headMesh);

    // Stylized Sculpted Hair Crown + Front Sweep
    const hairCrown = new THREE.Mesh(
      new THREE.SphereGeometry(1.06, 40, 40, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCrown.position.set(0, 0.1, -0.04);
    hairCrown.rotation.x = -0.22;
    headGroup.add(hairCrown);

    const hairCrest = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.32, 0.72, 12, 24),
      hairMat
    );
    hairCrest.rotation.z = Math.PI / 2 - 0.18;
    hairCrest.position.set(0.08, 0.86, 0.44);
    headGroup.add(hairCrest);

    // Ears
    const earGeo = new THREE.SphereGeometry(0.2, 20, 20);
    const leftEar = new THREE.Mesh(earGeo, skinMat);
    leftEar.position.set(-0.96, -0.02, 0);
    leftEar.scale.set(0.55, 0.9, 0.65);
    const rightEar = new THREE.Mesh(earGeo, skinMat);
    rightEar.position.set(0.96, -0.02, 0);
    rightEar.scale.set(0.55, 0.9, 0.65);
    headGroup.add(leftEar, rightEar);

    // Studio Headphones (Band + Flame Earcups)
    const bandGeo = new THREE.TorusGeometry(1.09, 0.08, 16, 48, Math.PI);
    const bandMesh = new THREE.Mesh(bandGeo, visorFrameMat);
    bandMesh.position.set(0, 0.08, 0.02);
    headGroup.add(bandMesh);

    const cupGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.18, 28);
    cupGeo.rotateZ(Math.PI / 2);
    const leftCup = new THREE.Mesh(cupGeo, accentFlameMat);
    leftCup.position.set(-1.08, -0.02, 0.02);
    const rightCup = new THREE.Mesh(cupGeo, accentFlameMat);
    rightCup.position.set(1.08, -0.02, 0.02);
    headGroup.add(leftCup, rightCup);

    // Tech Glasses / Visor Frame
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.08, 0.94);
    headGroup.add(glassesGroup);

    const lensRimGeo = new THREE.TorusGeometry(0.26, 0.04, 16, 32);
    const leftRim = new THREE.Mesh(lensRimGeo, visorFrameMat);
    leftRim.position.set(-0.34, 0, 0);
    const rightRim = new THREE.Mesh(lensRimGeo, visorFrameMat);
    rightRim.position.set(0.34, 0, 0);
    const bridge = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.032, 0.2, 8, 12),
      visorFrameMat
    );
    bridge.rotation.z = Math.PI / 2;
    bridge.position.set(0, 0.02, 0);
    glassesGroup.add(leftRim, rightRim, bridge);

    // Expressive Cobalt Eyes (track pointer + squint on drag!)
    const eyeGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const leftEye = new THREE.Mesh(eyeGeo, eyeGlowMat);
    leftEye.position.set(-0.34, 0.08, 0.9);
    const rightEye = new THREE.Mesh(eyeGeo, eyeGlowMat);
    rightEye.position.set(0.34, 0.08, 0.9);
    headGroup.add(leftEye, rightEye);

    // Subtle Smile / Mouth
    const mouthGeo = new THREE.TorusGeometry(0.16, 0.032, 12, 24, Math.PI);
    const mouthMesh = new THREE.Mesh(mouthGeo, hairMat);
    mouthMesh.rotation.z = Math.PI;
    mouthMesh.position.set(0, -0.34, 0.9);
    headGroup.add(mouthMesh);

    // Shoulders / Hoodie Collar
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, -1.25, -0.05);
    avatarRoot.add(torsoGroup);

    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.5, 24),
      skinMat
    );
    neck.position.set(0, 0.45, 0);
    torsoGroup.add(neck);

    const shoulders = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.68, 1.15, 16, 32),
      hoodieMat
    );
    shoulders.rotation.z = Math.PI / 2;
    shoulders.scale.set(0.78, 1, 0.65);
    torsoGroup.add(shoulders);

    const collarRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.1, 14, 32),
      accentFlameMat
    );
    collarRing.rotation.x = Math.PI / 2 + 0.15;
    collarRing.position.set(0, 0.35, 0.04);
    torsoGroup.add(collarRing);

    // Orbiting Backend Data Nodes (API Shards)
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const nodes = [];
    const nodeSpecs = [
      { radius: 2.25, speed: 0.65, y: 0.7, size: 0.16, mat: eyeGlowMat },
      { radius: 2.45, speed: -0.5, y: -0.35, size: 0.19, mat: packetMat },
      { radius: 2.05, speed: 0.85, y: -0.95, size: 0.14, mat: accentFlameMat },
    ];
    nodeSpecs.forEach((spec, idx) => {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(spec.size, 0),
        spec.mat
      );
      orbitGroup.add(mesh);
      nodes.push({ mesh, ...spec, offset: idx * 2.1 });
    });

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
        spring.tx = THREE.MathUtils.clamp(dx * 2.4, -0.9, 0.9);
        spring.ty = THREE.MathUtils.clamp(-dy * 2.4, -0.9, 0.9);
      } else {
        spring.tx = nx * 0.25;
        spring.ty = ny * 0.22;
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

      const stiffness = spring.isDragging ? 0.2 : 0.09;
      const damping = spring.isDragging ? 0.7 : 0.82;

      spring.vx = (spring.vx + (spring.tx - spring.sx) * stiffness) * damping;
      spring.vy = (spring.vy + (spring.ty - spring.sy) * stiffness) * damping;
      spring.sx += spring.vx;
      spring.sy += spring.vy;

      const pull = Math.hypot(spring.sx, spring.sy);
      const squash = 1 + pull * 0.34;
      const stretch = 1 / Math.sqrt(squash);

      // Squish & stretch the character root
      avatarRoot.scale.set(
        squash + Math.abs(spring.sx) * 0.16,
        stretch + Math.abs(spring.sy) * 0.22,
        stretch
      );
      avatarRoot.position.x = spring.sx * 0.55;
      avatarRoot.position.y = spring.sy * 0.5 + Math.sin(t * 1.8) * 0.07;

      // Head tilts and follows pointer more expressively than torso
      headGroup.rotation.y = spring.sx * 0.72 + Math.sin(t * 0.7) * 0.08;
      headGroup.rotation.x = -spring.sy * 0.55 + Math.cos(t * 0.9) * 0.04;
      torsoGroup.rotation.y = spring.sx * 0.28;

      // Eyes squint slightly when dragged, or blink gently every ~4s
      const blinkWave = Math.sin(t * 1.55) > 0.985 ? 0.2 : 1;
      const dragSquint = spring.isDragging ? 0.52 : 1;
      leftEye.scale.y = blinkWave * dragSquint;
      rightEye.scale.y = blinkWave * dragSquint;
      leftEye.position.x = -0.34 + spring.sx * 0.06;
      rightEye.position.x = 0.34 + spring.sx * 0.06;

      // Orbiting backend nodes
      nodes.forEach((n) => {
        const angle = t * n.speed + n.offset;
        n.mesh.position.set(
          Math.cos(angle) * n.radius + spring.sx * 0.35,
          n.y + Math.sin(t * 1.4 + n.offset) * 0.16 + spring.sy * 0.25,
          Math.sin(angle) * 1.35
        );
        n.mesh.rotation.x = t * 1.1;
        n.mesh.rotation.y = t * 1.4;
      });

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
      aria-label="Interactive elastic 3D avatar of Harsha"
    >
      <div className="hero-3d-badge">
        <span className="hero-3d-pill">Grab &amp; pull Harsha · Elastic 3D</span>
        <span className="hero-3d-pill">Systems Architect</span>
      </div>
    </div>
  );
}
