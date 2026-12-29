"use client";

import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const BLUE = "#3B82F6";
const WHITE = "#F1F5F9";

export default function Portrait({ mouse, reducedMotion }) {
  const texture = useTexture("/image/amoah-cartoon.png");
  const portrait = useRef(null);
  const halo = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion || !portrait.current) return;
    portrait.current.position.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.055;
    portrait.current.rotation.x = THREE.MathUtils.lerp(portrait.current.rotation.x, mouse.current.y * 0.08, delta * 2);
    portrait.current.rotation.y = THREE.MathUtils.lerp(portrait.current.rotation.y, mouse.current.x * 0.08, delta * 2);
    if (halo.current) halo.current.rotation.z += delta * 0.025;
  });

  return (
    <group ref={portrait}>
      <mesh ref={halo} position={[0, 0, -0.12]}>
        <circleGeometry args={[0.88, 64]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.07} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, -0.06]}>
        <circleGeometry args={[0.78, 64]} />
        <meshPhysicalMaterial color={BLUE} transparent opacity={0.08} roughness={0.12} metalness={0.1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <circleGeometry args={[0.67, 64]} />
        <meshBasicMaterial map={texture} color={WHITE} transparent alphaTest={0.06} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.025]}>
        <torusGeometry args={[0.72, 0.012, 8, 96]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.9} toneMapped={false} />
      </mesh>
    </group>
  );
}
