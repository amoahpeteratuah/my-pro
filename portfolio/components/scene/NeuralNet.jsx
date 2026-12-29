"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const BLUE = "#3B82F6";
const WHITE = "#F1F5F9";

function createNetwork(nodeCount) {
  const perLayer = nodeCount / 3;
  const nodes = [];
  const edges = [];
  for (let layer = 0; layer < 3; layer += 1) {
    for (let index = 0; index < perLayer; index += 1) {
      const angle = (index / perLayer) * Math.PI * 2 + layer * 0.12;
      nodes.push([Math.cos(angle) * 0.48, Math.sin(angle) * 0.48, (layer - 1) * 0.42]);
      if (layer < 2) {
        edges.push([layer * perLayer + index, (layer + 1) * perLayer + index]);
        edges.push([layer * perLayer + index, (layer + 1) * perLayer + ((index + 1) % perLayer)]);
      }
    }
  }
  const lines = new Float32Array(edges.length * 6);
  edges.forEach(([from, to], index) => {
    lines.set([...nodes[from], ...nodes[to]], index * 6);
  });
  return { nodes, edges, lines };
}

export default function NeuralNet({ mobile, reducedMotion }) {
  const nodeCount = mobile ? 12 : 24;
  const pulseCount = mobile ? 4 : 8;
  const network = useMemo(() => createNetwork(nodeCount), [nodeCount]);
  const nodesMesh = useRef(null);
  const pulsesMesh = useRef(null);
  const elapsed = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    if (!nodesMesh.current) return;
    network.nodes.forEach(([x, y, z], index) => {
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      nodesMesh.current.setMatrixAt(index, dummy.matrix);
    });
    nodesMesh.current.instanceMatrix.needsUpdate = true;
  }, [dummy, network]);

  useFrame((_, delta) => {
    if (reducedMotion || !pulsesMesh.current) return;
    elapsed.current += delta;
    for (let index = 0; index < pulseCount; index += 1) {
      const edge = network.edges[(index * 3) % network.edges.length];
      const progress = (elapsed.current * 0.22 + index / pulseCount) % 1;
      const from = network.nodes[edge[0]];
      const to = network.nodes[edge[1]];
      dummy.position.set(
        THREE.MathUtils.lerp(from[0], to[0], progress),
        THREE.MathUtils.lerp(from[1], to[1], progress),
        THREE.MathUtils.lerp(from[2], to[2], progress),
      );
      dummy.updateMatrix();
      pulsesMesh.current.setMatrixAt(index, dummy.matrix);
    }
    pulsesMesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[network.lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={BLUE} transparent opacity={0.28} />
      </lineSegments>
      <instancedMesh ref={nodesMesh} args={[null, null, nodeCount]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={0.8} />
      </instancedMesh>
      <instancedMesh ref={pulsesMesh} args={[null, null, pulseCount]}>
        <sphereGeometry args={[0.025, 6, 6]} />
        <meshBasicMaterial color={WHITE} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
