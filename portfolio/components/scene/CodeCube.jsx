"use client";

import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const BLUE = "#3B82F6";
const WHITE = "#F1F5F9";
const CUBE_COUNT = 27;

export default function CodeCube({ reducedMotion }) {
  const group = useRef(null);
  const lattice = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    if (!lattice.current) return;
    let index = 0;
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          dummy.position.set(x * 0.24, y * 0.24, z * 0.24);
          dummy.updateMatrix();
          lattice.current.setMatrixAt(index, dummy.matrix);
          index += 1;
        }
      }
    }
    lattice.current.instanceMatrix.needsUpdate = true;
  }, [dummy]);

  useFrame((state, delta) => {
    if (reducedMotion || !group.current) return;
    group.current.rotation.y += delta * 0.11;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    group.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.025);
  });

  return (
    <group ref={group}>
      <instancedMesh ref={lattice} args={[null, null, CUBE_COUNT]}>
        <boxGeometry args={[0.18, 0.18, 0.18]} />
        <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.72} />
      </instancedMesh>
      <Text position={[0, 0, 0.42]} fontSize={0.32} color={WHITE} anchorX="center" anchorY="middle">
        {"</>"}
      </Text>
    </group>
  );
}
