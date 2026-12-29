"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const BLUE = "#3B82F6";
const WHITE = "#F1F5F9";

export default function ShieldLock({ reducedMotion }) {
  const shield = useRef(null);
  const ring = useRef(null);
  const shape = useMemo(() => {
    const path = new THREE.Shape();
    path.moveTo(0, 0.58);
    path.lineTo(0.43, 0.38);
    path.lineTo(0.38, -0.2);
    path.lineTo(0, -0.58);
    path.lineTo(-0.38, -0.2);
    path.lineTo(-0.43, 0.38);
    path.closePath();
    return path;
  }, []);
  const extrusion = useMemo(() => ({
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.02,
  }), []);
  const outline = useMemo(() => new Float32Array([
    0, 0.58, 0.13, 0.43, 0.38, 0.13,
    0.43, 0.38, 0.13, 0.38, -0.2, 0.13,
    0.38, -0.2, 0.13, 0, -0.58, 0.13,
    0, -0.58, 0.13, -0.38, -0.2, 0.13,
    -0.38, -0.2, 0.13, -0.43, 0.38, 0.13,
    -0.43, 0.38, 0.13, 0, 0.58, 0.13,
  ]), []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (shield.current) shield.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    if (ring.current) ring.current.rotation.z += delta * 0.12;
  });

  return (
    <group ref={shield}>
      <mesh position={[0, 0, -0.04]}>
        <extrudeGeometry args={[shape, extrusion]} />
        <meshPhysicalMaterial color={BLUE} transparent opacity={0.24} roughness={0.2} metalness={0.12} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments position={[0, 0, 0.02]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[outline, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={BLUE} transparent opacity={0.95} toneMapped={false} />
      </lineSegments>
      <mesh ref={ring} position={[0, 0, -0.14]}>
        <torusGeometry args={[0.68, 0.009, 6, 72]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.66} />
      </mesh>
      <mesh position={[0, -0.02, 0.11]}>
        <circleGeometry args={[0.065, 16]} />
        <meshBasicMaterial color={WHITE} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.13, 0.11]}>
        <cylinderGeometry args={[0.026, 0.035, 0.15, 8]} />
        <meshBasicMaterial color={WHITE} toneMapped={false} />
      </mesh>
    </group>
  );
}
