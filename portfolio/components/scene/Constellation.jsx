"use client";

import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import CodeCube from "./CodeCube";
import EducationCap from "./EducationCap";
import NeuralNet from "./NeuralNet";
import Portrait from "./Portrait";
import ShieldLock from "./ShieldLock";

const ORBITS = [
  { name: "Education", index: 0, phase: 0, speed: 0.14, radiusX: 1.48, radiusY: 1.22, tilt: 0.34, shape: EducationCap },
  { name: "Software Engineering", index: 1, phase: Math.PI * 0.5, speed: -0.1, radiusX: 1.55, radiusY: 1.3, tilt: -0.42, shape: CodeCube },
  { name: "AI", index: 2, phase: Math.PI, speed: 0.08, radiusX: 1.42, radiusY: 1.36, tilt: 0.58, shape: NeuralNet },
  { name: "Cybersecurity", index: 3, phase: Math.PI * 1.5, speed: -0.12, radiusX: 1.6, radiusY: 1.2, tilt: -0.28, shape: ShieldLock },
];
const BLUE = "#3B82F6";

function OrbitingShape({ item, mobile, reducedMotion, introComplete }) {
  const orbit = useRef(null);
  const shape = useRef(null);
  const introStartedAtRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const Shape = item.shape;

  useFrame((state, delta) => {
    if (!orbit.current || !shape.current) return;
    if (!introComplete) {
      orbit.current.visible = false;
      introStartedAtRef.current = null;
      return;
    }
    orbit.current.visible = true;

    if (reducedMotion) {
      const angle = item.phase;
      const y = Math.sin(angle) * item.radiusY;
      orbit.current.position.set(
        Math.cos(angle) * item.radiusX,
        y * Math.cos(item.tilt),
        y * Math.sin(item.tilt),
      );
      shape.current.scale.setScalar(1);
      return;
    }

    if (introStartedAtRef.current === null) introStartedAtRef.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - introStartedAtRef.current - item.index * 0.15;
    const progress = THREE.MathUtils.clamp(elapsed / 0.85, 0, 1);
    const flight = progress * progress * (3 - 2 * progress);
    const angle = item.phase + state.clock.elapsedTime * item.speed;
    const y = Math.sin(angle) * item.radiusY;
    orbit.current.position.set(
      Math.cos(angle) * item.radiusX,
      y * Math.cos(item.tilt),
      y * Math.sin(item.tilt) - (1 - flight) * 7,
    );
    const targetScale = flight * (hovered ? 1.12 : 1);
    shape.current.scale.setScalar(THREE.MathUtils.lerp(shape.current.scale.x, targetScale, 1 - Math.pow(0.001, delta)));
  });

  const handleOver = (event) => {
    event.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };
  const handleOut = (event) => {
    event.stopPropagation();
    setHovered(false);
    document.body.style.cursor = "";
  };

  return (
    <group ref={orbit} rotation={[item.tilt, 0, 0]}>
      <group ref={shape} onPointerOver={handleOver} onPointerOut={handleOut}>
        <Shape mobile={mobile} reducedMotion={reducedMotion} />
        <pointLight color={BLUE} intensity={hovered ? 0.8 : 0} distance={2.4} visible={hovered} />
        {hovered && (
          <Html position={[0, 0.82, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
            <span style={{ border: "1px solid var(--accent)", borderRadius: "999px", background: "var(--surface)", color: "var(--text)", padding: "5px 9px", fontSize: "10px", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
              {item.name}
            </span>
          </Html>
        )}
      </group>
    </group>
  );
}

export default function Constellation({ mobile, reducedMotion, introComplete, mouse }) {
  const orbitItems = mobile ? ORBITS.slice(0, 2) : ORBITS;

  return (
    <group>
      <Portrait mouse={mouse} reducedMotion={reducedMotion} />
      {orbitItems.map((item) => (
        <OrbitingShape
          key={item.name}
          item={item}
          mobile={mobile}
          reducedMotion={reducedMotion}
          introComplete={introComplete}
        />
      ))}
    </group>
  );
}
