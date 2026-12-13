import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCanvasProps {
  theme: 'dark' | 'light';
}

export default function HeroCanvas({ theme }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Degrade gracefully on mobile or reduced-motion
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isMobile || reducedMotion) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        50,
        container.clientWidth / Math.max(container.clientHeight, 1),
        0.1,
        100
      );
      camera.position.z = 7;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      const primaryColor = theme === 'dark' ? 0x6366f1 : 0x4f46e5;
      const secondaryColor = theme === 'dark' ? 0x06b6d4 : 0x0891b2;

      // Floating icosahedron wireframe
      const icoGeo = new THREE.IcosahedronGeometry(1.65, 1);
      const icoMat = new THREE.MeshBasicMaterial({
        color: primaryColor,
        wireframe: true,
        transparent: true,
        opacity: theme === 'dark' ? 0.22 : 0.16,
      });
      const icoMesh = new THREE.Mesh(icoGeo, icoMat);
      icoMesh.position.set(2.4, 0.2, 0);
      scene.add(icoMesh);

      // Subtle outer octahedron
      const octGeo = new THREE.OctahedronGeometry(0.9, 0);
      const octMat = new THREE.MeshBasicMaterial({
        color: secondaryColor,
        wireframe: true,
        transparent: true,
        opacity: theme === 'dark' ? 0.28 : 0.18,
      });
      const octMesh = new THREE.Mesh(octGeo, octMat);
      octMesh.position.set(-2.6, -1.1, -1.2);
      scene.add(octMesh);

      // Lightweight particle field
      const particleCount = 70;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      }
      const particlesGeo = new THREE.BufferGeometry();
      particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particlesMat = new THREE.PointsMaterial({
        color: secondaryColor,
        size: 0.045,
        transparent: true,
        opacity: theme === 'dark' ? 0.45 : 0.3,
      });
      const particles = new THREE.Points(particlesGeo, particlesMat);
      scene.add(particles);

      let targetX = 0;
      let targetY = 0;

      const handlePointerMove = (e: PointerEvent) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.6;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const width = container.clientWidth;
        const height = Math.max(container.clientHeight, 1);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        icoMesh.rotation.x = t * 0.14 + targetY * 0.4;
        icoMesh.rotation.y = t * 0.2 + targetX * 0.5;
        icoMesh.position.y = 0.2 + Math.sin(t * 0.8) * 0.18;

        octMesh.rotation.x = -t * 0.22;
        octMesh.rotation.y = t * 0.16;
        octMesh.position.y = -1.1 + Math.cos(t * 0.9) * 0.14;

        particles.rotation.y = t * 0.03 + targetX * 0.15;
        particles.rotation.x = targetY * 0.1;

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        icoGeo.dispose();
        icoMat.dispose();
        octGeo.dispose();
        octMat.dispose();
        particlesGeo.dispose();
        particlesMat.dispose();
        renderer?.dispose();
        if (renderer?.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Fail silently if WebGL is unavailable
      return undefined;
    }
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block"
    />
  );
}
