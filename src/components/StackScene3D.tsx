import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Edges, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { StackLayerId } from '../data/layers';

interface StackScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeLayer: StackLayerId;
  onSelectLayer: (id: StackLayerId) => void;
  reducedMotion: boolean;
  forceExploded: boolean | null;
}

const SLAB_W = 3.25;
const SLAB_D = 2.4;
const SLAB_H = 0.24;
const DARK = '#191919';
const LIGHT = '#F5F5F7';
const MUTED = '#D8D8DF';
const ORANGE = '#FD6F3B';
const WHITE = '#FFFFFF';

function ArchitecturalStack({
  scrollProgressRef,
  activeLayer,
  onSelectLayer,
  reducedMotion,
  forceExploded,
}: StackScene3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const slabRefs = useRef<Array<THREE.Group | null>>([null, null, null, null]);
  const reqPulseRef = useRef<THREE.Mesh>(null);
  const resPulseRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState<StackLayerId | null>(null);

  const layerIds: StackLayerId[] = ['interface', 'api', 'data', 'deploy'];

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const p = scrollProgressRef.current; // 0..1 across architecture section

    let explode = 0.72;
    if (forceExploded !== null) {
      explode = forceExploded ? 1 : 0.12;
    } else if (p < 0.12) {
      explode = 0.25;
    } else if (p < 0.82) {
      explode = 0.25 + Math.min(1, (p - 0.12) / 0.25) * 0.75;
    } else {
      const t = Math.min(1, (p - 0.82) / 0.18);
      explode = 1 - t * 0.75;
    }

    const baseGap = 0.36;
    const maxGap = 1.02;
    const gap = reducedMotion ? 0.88 : THREE.MathUtils.lerp(baseGap, maxGap, explode);

    if (rootRef.current && !reducedMotion) {
      const targetRotX = 0.36 + state.pointer.y * 0.06;
      const targetRotY = -0.58 + state.pointer.x * 0.12;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, delta * 4);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, delta * 4);
    }

    layerIds.forEach((id, idx) => {
      const g = slabRefs.current[idx];
      if (!g) return;
      const orderFromBottom = 3 - idx;
      const isSelected = activeLayer === id;
      const isHovered = hovered === id;
      const offsetY = (orderFromBottom - 1.5) * gap + (isSelected ? 0.16 : isHovered ? 0.08 : 0);
      g.position.y = THREE.MathUtils.lerp(g.position.y, offsetY, delta * 7);
    });

    // Orange request pulse descends through stack
    if (reqPulseRef.current) {
      const reqVisible = p <= 0.76;
      reqPulseRef.current.visible = reqVisible;
      if (reqVisible) {
        const t = reducedMotion ? 0.45 : THREE.MathUtils.clamp(p / 0.74, 0, 1);
        const topY = 1.5 * gap + 0.3;
        const botY = -1.5 * gap + 0.2;
        reqPulseRef.current.position.y = THREE.MathUtils.lerp(topY, botY, t);
        reqPulseRef.current.position.x = 1.9;
        const s = reducedMotion ? 1 : 0.92 + Math.sin(state.clock.elapsedTime * 4.5) * 0.12;
        reqPulseRef.current.scale.setScalar(s);
      }
    }

    // Bright ceramic-white response pulse returns upward
    if (resPulseRef.current) {
      const resVisible = p > 0.7;
      resPulseRef.current.visible = resVisible;
      if (resVisible) {
        const t = THREE.MathUtils.clamp((p - 0.72) / 0.26, 0, 1);
        const botY = -1.5 * gap + 0.2;
        const topY = 1.5 * gap + 0.3;
        resPulseRef.current.position.y = THREE.MathUtils.lerp(botY, topY, t);
        resPulseRef.current.position.x = 1.9;
        const s = reducedMotion ? 1 : 0.92 + Math.sin(state.clock.elapsedTime * 4.5) * 0.12;
        resPulseRef.current.scale.setScalar(s);
      }
    }
  });

  const slabProps = (id: StackLayerId) => ({
    onClick: (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onSelectLayer(id);
    },
    onPointerOver: (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      setHovered(id);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      setHovered((prev) => (prev === id ? null : prev));
      document.body.style.cursor = 'auto';
    },
  });

  const colorFor = (id: StackLayerId) =>
    activeLayer === id ? ORANGE : hovered === id ? WHITE : LIGHT;

  return (
    <group ref={rootRef} position={[0, -0.05, 0]} rotation={[0.36, -0.58, 0]}>
      {/* Vertical guide rail behind pulses */}
      <mesh position={[1.9, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 3.8, 8]} />
        <meshBasicMaterial color={WHITE} transparent opacity={0.28} />
      </mesh>

      {/* Request pulse (Vibrant Orange) */}
      <mesh ref={reqPulseRef}>
        <sphereGeometry args={[0.15, 24, 24]} />
        <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.65} roughness={0.3} />
        <Edges color={DARK} />
      </mesh>

      {/* Response pulse (Ceramic White) */}
      <mesh ref={resPulseRef} visible={false}>
        <sphereGeometry args={[0.15, 24, 24]} />
        <meshStandardMaterial color={WHITE} emissive={ORANGE} emissiveIntensity={0.3} roughness={0.25} />
        <Edges color={ORANGE} />
      </mesh>

      {/* 01 INTERFACE SLAB: Browser + Mobile Phone */}
      <group ref={(el) => (slabRefs.current[0] = el)} {...slabProps('interface')}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[SLAB_W, SLAB_H, SLAB_D]} />
          <meshStandardMaterial color={colorFor('interface')} roughness={0.75} metalness={0.08} />
          <Edges color={DARK} />
        </mesh>
        <mesh position={[-0.36, 0.24, -0.1]} castShadow>
          <boxGeometry args={[1.65, 0.24, 1.15]} />
          <meshStandardMaterial color={MUTED} roughness={0.8} />
          <Edges color={DARK} />
        </mesh>
        <mesh position={[-0.36, 0.37, -0.52]}>
          <boxGeometry args={[1.5, 0.04, 0.16]} />
          <meshStandardMaterial color={DARK} roughness={0.8} />
        </mesh>
        <mesh position={[0.92, 0.26, 0.25]} castShadow>
          <boxGeometry args={[0.58, 0.28, 1.05]} />
          <meshStandardMaterial color={activeLayer === 'interface' ? DARK : ORANGE} roughness={0.6} />
          <Edges color={DARK} />
        </mesh>
      </group>

      {/* 02 API SLAB: Routing Nodes */}
      <group ref={(el) => (slabRefs.current[1] = el)} {...slabProps('api')}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[SLAB_W, SLAB_H, SLAB_D]} />
          <meshStandardMaterial color={colorFor('api')} roughness={0.75} metalness={0.08} />
          <Edges color={DARK} />
        </mesh>
        {[
          [-0.85, 0.24, -0.4],
          [0, 0.28, 0],
          [0.85, 0.24, -0.35],
          [-0.55, 0.24, 0.55],
          [0.65, 0.24, 0.55],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} castShadow>
            <cylinderGeometry args={[0.18, 0.22, 0.26, 6]} />
            <meshStandardMaterial
              color={i === 1 ? (activeLayer === 'api' ? DARK : ORANGE) : MUTED}
              roughness={0.65}
            />
            <Edges color={DARK} />
          </mesh>
        ))}
        <mesh position={[-0.42, 0.22, -0.2]} rotation={[0, -0.44, 0]}>
          <boxGeometry args={[0.95, 0.05, 0.05]} />
          <meshStandardMaterial color={DARK} />
        </mesh>
        <mesh position={[0.42, 0.22, -0.18]} rotation={[0, 0.38, 0]}>
          <boxGeometry args={[0.95, 0.05, 0.05]} />
          <meshStandardMaterial color={DARK} />
        </mesh>
      </group>

      {/* 03 DATA SLAB: Relational Table Blocks */}
      <group ref={(el) => (slabRefs.current[2] = el)} {...slabProps('data')}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[SLAB_W, SLAB_H, SLAB_D]} />
          <meshStandardMaterial color={colorFor('data')} roughness={0.75} metalness={0.08} />
          <Edges color={DARK} />
        </mesh>
        {[
          [-0.85, 0.28, -0.35, 0.9, 0.32, 0.72],
          [0.25, 0.24, -0.35, 1.05, 0.24, 0.72],
          [-0.65, 0.24, 0.52, 1.25, 0.24, 0.62],
          [0.75, 0.32, 0.45, 0.72, 0.4, 0.76],
        ].map(([x, y, z, w, h, d], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial
              color={i === 3 ? (activeLayer === 'data' ? DARK : ORANGE) : MUTED}
              roughness={0.7}
            />
            <Edges color={DARK} />
          </mesh>
        ))}
      </group>

      {/* 04 DEPLOY SLAB: Server Rack */}
      <group ref={(el) => (slabRefs.current[3] = el)} {...slabProps('deploy')}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[SLAB_W, SLAB_H, SLAB_D]} />
          <meshStandardMaterial color={colorFor('deploy')} roughness={0.75} metalness={0.08} />
          <Edges color={DARK} />
        </mesh>
        {[-0.85, 0, 0.85].map((x, i) => (
          <group key={i} position={[x, 0.26, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.62, 0.3, 1.55]} />
              <meshStandardMaterial color={DARK} roughness={0.65} />
              <Edges color={WHITE} />
            </mesh>
            <mesh position={[0, 0.16, 0.55]}>
              <boxGeometry args={[0.38, 0.03, 0.06]} />
              <meshStandardMaterial
                color={i === 1 ? ORANGE : WHITE}
                emissive={i === 1 ? ORANGE : '#000000'}
                emissiveIntensity={i === 1 ? 0.6 : 0}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function StackScene3D(props: StackScene3DProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 7.8], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.95} color="#FFFFFF" />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.35}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, 2, -4]} intensity={0.45} color="#FD6F3B" />
      <ArchitecturalStack {...props} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.85}
      />
      <ContactShadows position={[0, -2.55, 0]} opacity={0.45} scale={9} blur={2.4} far={5} color="#000000" />
    </Canvas>
  );
}
