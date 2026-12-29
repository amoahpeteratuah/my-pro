"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";

const BLUE = "#3B82F6";
const AMBER = "#F59E0B";

export default function EducationCap({ reducedMotion }) {
  const group = useRef(null);
  const tassel = useMemo(() => new Float32Array([
    0.27, 0.17, 0.02, 0.36, 0.02, 0.02,
    0.36, 0.02, 0.02, 0.36, -0.2, 0.02,
  ]), []);

  useFrame((state, delta) => {
    if (reducedMotion || !group.current) return;
    group.current.rotation.y += delta * 0.13;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.035;
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0.13, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.78, 0.055, 0.78]} />
        <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={0.22} roughness={0.38} />
      </mesh>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.24, 0.3, 0.28, 5]} />
        <meshStandardMaterial color={BLUE} roughness={0.42} />
      </mesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[tassel, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={AMBER} transparent opacity={0.95} />
      </lineSegments>
      <mesh position={[0.36, -0.2, 0.02]}>
        <sphereGeometry args={[0.035, 8, 6]} />
        <meshBasicMaterial color={AMBER} toneMapped={false} />
      </mesh>
    </group>
  );
}
