import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Float } from '@react-three/drei';
import * as THREE from 'three';

function AmbientGeometry({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, rawDelta) => {
    if (!groupRef.current || reducedMotion) return;
    const delta = Math.min(rawDelta, 0.05);
    const targetX = state.pointer.y * 0.14;
    const targetY = state.pointer.x * 0.22;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3);
  });

  const floatSpeed = reducedMotion ? 0 : 1.4;

  return (
    <group ref={groupRef}>
      {/* Left architectural tilted cube */}
      <Float speed={floatSpeed} rotationIntensity={0.45} floatIntensity={0.65}>
        <mesh position={[-3.3, 0.95, -1.2]} rotation={[0.45, 0.6, 0.2]}>
          <boxGeometry args={[0.72, 0.72, 0.72]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.65} metalness={0.05} />
          <Edges color="#191919" />
        </mesh>
      </Float>

      {/* Left lower orange torus ring */}
      <Float speed={floatSpeed * 0.9} rotationIntensity={0.6} floatIntensity={0.55}>
        <mesh position={[-3.1, -1.1, -0.6]} rotation={[0.9, 0.35, 0.15]}>
          <torusGeometry args={[0.46, 0.12, 16, 40]} />
          <meshStandardMaterial color="#FD6F3B" roughness={0.45} metalness={0.1} />
          <Edges color="#191919" />
        </mesh>
      </Float>

      {/* Right upper charcoal octahedron */}
      <Float speed={floatSpeed * 1.1} rotationIntensity={0.55} floatIntensity={0.6}>
        <mesh position={[3.25, 1.05, -0.9]} rotation={[0.3, 0.8, 0.4]}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial color="#191919" roughness={0.55} metalness={0.15} />
          <Edges color="#FD6F3B" />
        </mesh>
      </Float>

      {/* Right lower ceramic architectural slab */}
      <Float speed={floatSpeed * 0.85} rotationIntensity={0.35} floatIntensity={0.5}>
        <mesh position={[3.35, -0.9, -1.1]} rotation={[0.5, -0.55, 0.1]}>
          <boxGeometry args={[0.95, 0.24, 0.65]} />
          <meshStandardMaterial color="#F3F3F6" roughness={0.7} />
          <Edges color="#191919" />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full pointer-events-none"
    >
      <ambientLight intensity={1.05} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#FFFFFF" />
      <directionalLight position={[-4, -2, 3]} intensity={0.45} color="#FD6F3B" />
      <AmbientGeometry reducedMotion={reducedMotion} />
    </Canvas>
  );
}
