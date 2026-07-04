import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function EvidenceScanner({ signalStrength = 0, isAnalyzing = false, pulseRate = 1 }) {
  const mountRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 4.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0x331111, 0.4);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xff3300, 1.2, 20);
    keyLight.position.set(2, 3, 2);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xffaa00, 0.6, 15);
    rimLight.position.set(-2, 1, -1);
    scene.add(rimLight);

    const gridHelper = new THREE.GridHelper(6, 12, 0x441100, 0x220800);
    gridHelper.position.y = -1.2;
    scene.add(gridHelper);

    const ringGeo = new THREE.TorusGeometry(1.4, 0.03, 8, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xff2200,
      emissive: 0x440000,
      metalness: 0.8,
      roughness: 0.3,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.9, 0.02, 8, 48),
      new THREE.MeshStandardMaterial({ color: 0xffaa00, emissive: 0x332200, metalness: 0.9, roughness: 0.2 })
    );
    innerRing.rotation.x = Math.PI / 2;
    scene.add(innerRing);

    const coreGeo = new THREE.OctahedronGeometry(0.25, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xff0000,
      emissive: 0x660000,
      metalness: 0.5,
      roughness: 0.4,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    const sweepGeo = new THREE.PlaneGeometry(2.8, 0.04);
    const sweepMat = new THREE.MeshBasicMaterial({
      color: 0xff4400,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const sweep = new THREE.Mesh(sweepGeo, sweepMat);
    sweep.rotation.x = Math.PI / 2;
    scene.add(sweep);

    const blips = [];
    const blipGroup = new THREE.Group();
    scene.add(blipGroup);

    const createBlip = (angle, dist) => {
      const geo = new THREE.SphereGeometry(0.06, 8, 8);
      const mat = new THREE.MeshBasicMaterial({ color: 0xff2200 });
      const blip = new THREE.Mesh(geo, mat);
      blip.position.set(Math.cos(angle) * dist, 0.05, Math.sin(angle) * dist);
      blip.userData = { pulse: Math.random() * Math.PI * 2, angle, dist };
      blipGroup.add(blip);
      blips.push(blip);
    };

    for (let i = 0; i < 8; i++) {
      createBlip((i / 8) * Math.PI * 2, 0.5 + Math.random() * 0.8);
    }

    const particles = [];
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = Math.random() * 2 - 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      particles.push({ speed: 0.002 + Math.random() * 0.008, idx: i });
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xff6600,
      size: 0.03,
      transparent: true,
      opacity: 0.5,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    let sweepAngle = 0;
    let time = 0;

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      time += 0.016 * pulseRate;

      const intensity = signalStrength / 100;
      sweepAngle += 0.02 + intensity * 0.04;
      sweep.rotation.z = sweepAngle;

      core.rotation.y += 0.01 + intensity * 0.02;
      core.rotation.x += 0.005;
      core.scale.setScalar(1 + Math.sin(time * 3) * 0.1 * (0.3 + intensity));

      ring.rotation.z += 0.003;
      innerRing.rotation.z -= 0.005;

      coreMat.emissive.setHex(0x660000);
      coreMat.emissive.multiplyScalar(1 + intensity * 2);
      ringMat.emissive.setHex(intensity > 0.5 ? 0x880000 : 0x440000);

      const visibleBlips = Math.floor(1 + intensity * blips.length);
      blips.forEach((blip, i) => {
        blip.visible = i < visibleBlips;
        if (blip.visible) {
          blip.userData.pulse += 0.05;
          const s = 1 + Math.sin(blip.userData.pulse) * 0.3;
          blip.scale.setScalar(s);
        }
      });

      if (isAnalyzing) {
        camera.position.x = Math.sin(time * 0.5) * 0.15;
        camera.position.y = 2.2 + Math.sin(time * 0.8) * 0.05;
      }

      const pos = particleGeo.attributes.position.array;
      particles.forEach((p) => {
        pos[p.idx * 3 + 1] += p.speed * (1 + intensity);
        if (pos[p.idx * 3 + 1] > 2) pos[p.idx * 3 + 1] = -0.5;
      });
      particleGeo.attributes.position.needsUpdate = true;
      particleMat.opacity = 0.3 + intensity * 0.5;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [signalStrength, isAnalyzing, pulseRate]);

  return <div ref={mountRef} className="evidence-scanner" aria-hidden="true" />;
}
