'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function UplinkCore({ reducedMotion }) {
  const groupRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  const nodes = useMemo(
    () => [
      [1.35, 0.55, 0.25],
      [-1.35, -0.45, 0.3],
      [0.35, -1.25, -0.4],
      [-0.45, 1.2, -0.35],
      [0.95, -0.75, 0.75],
      [-0.95, 0.85, 0.65],
    ],
    []
  );

  const lineGeo = useMemo(() => {
    const pts = [];
    nodes.forEach(([x, y, z]) => {
      pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z));
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);

  useEffect(() => () => lineGeo.dispose(), [lineGeo]);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const targetY = state.pointer.x * 0.45;
    const targetX = -state.pointer.y * 0.35;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.14,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.22;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.16;
  });

  return (
    <group ref={groupRef}>
      {/* Central Charcoal Core */}
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial color="#171717" roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.66, 1]} />
        <meshBasicMaterial color="#D6A84B" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[1.42, 0.014, 16, 96]} />
        <meshStandardMaterial color="#D6A84B" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.4, 0.5]}>
        <torusGeometry args={[1.12, 0.01, 16, 80]} />
        <meshStandardMaterial color="#171717" roughness={0.4} metalness={0.4} transparent opacity={0.55} />
      </mesh>

      {/* Connection Lines */}
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#D6A84B" transparent opacity={0.5} />
      </lineSegments>

      {/* Connected Nodes */}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[i % 2 === 0 ? 0.1 : 0.075, 20, 20]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#D6A84B' : '#171717'}
            roughness={0.28}
            metalness={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function BrandCanvas() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  if (!mounted) {
    return (
      <div className="h-[220px] sm:h-[260px] lg:h-[290px] w-full rounded-3xl border border-brand-border bg-white/60 animate-pulse" />
    );
  }

  return (
    <div
      className="relative h-[220px] sm:h-[260px] lg:h-[290px] w-full rounded-3xl border border-brand-border bg-white/75 shadow-card overflow-hidden"
      aria-label="Interactive 3D Uplink network visual"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.1], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 5, 4]} intensity={1.4} color="#FFF8E8" />
        <directionalLight position={[-4, -3, 2]} intensity={0.7} color="#D6A84B" />
        <UplinkCore reducedMotion={reducedMotion} />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-brand-muted">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white/90 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
          One Connected Partner
        </span>
        <span className="hidden sm:inline rounded-full border border-brand-border bg-white/90 px-3 py-1">
          Move cursor to explore
        </span>
      </div>
    </div>
  );
}
