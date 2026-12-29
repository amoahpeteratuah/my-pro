"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import Constellation from "./scene/Constellation";

const PATHS = {
  home: { position: [2, 0, 0], scale: 1.08, camera: [0, 0, 8] },
  about: { position: [2.4, 0.15, -1.8], scale: 0.82, camera: [0.2, 0, 8.5] },
  skills: { position: [2.2, 0, -2.5], scale: 0.58, camera: [0, 0, 9] },
  projects: { position: [1.3, -0.2, -4], scale: 0.34, camera: [0, 0, 10] },
  journey: { position: [2, 0, -2], scale: 0.58, camera: [0, 0, 9] },
  contact: { position: [1.4, -0.1, 0], scale: 0.96, camera: [0, 0, 7.5] },
};

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function samplePosition(index, seed, spread) {
  const value = Math.sin((index + 1) * seed) * 43758.5453;
  return (value - Math.floor(value) - 0.5) * spread;
}

function StaticFallback() {
  const chips = [
    ["◇", "top-0 left-1/2 -translate-x-1/2", "text-[var(--accent-warm)]"],
    ["</>", "right-0 top-1/2 -translate-y-1/2", "text-[var(--accent)]"],
    ["◎", "bottom-0 left-1/2 -translate-x-1/2", "text-[var(--text)]"],
    ["⬡", "left-0 top-1/2 -translate-y-1/2", "text-[var(--accent)]"],
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute right-[8vw] top-1/2 aspect-square w-[min(56vw,24rem)] -translate-y-1/2 md:w-[min(34vw,24rem)]">
        <div className="absolute inset-[17%] rounded-full border border-[var(--accent)]/70 shadow-[0_0_42px_rgba(59,130,246,0.2)]">
          <Image src="/image/amoah-cartoon.png" alt="" width={320} height={320} className="h-full w-full rounded-full object-cover" />
        </div>
        {chips.map(([icon, position, color]) => (
          <span key={icon} className={`absolute flex h-10 min-w-10 items-center justify-center rounded-full border border-[var(--accent)]/50 bg-[var(--surface)] px-2 text-xs ${position} ${color}`}>
            {icon}
          </span>
        ))}
      </div>
    </div>
  );
}

function ParticleField({ mobile, reducedMotion }) {
  const points = useRef(null);
  const count = mobile ? 420 : 1500;
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      values[index * 3] = samplePosition(index, 12.9898, 18);
      values[index * 3 + 1] = samplePosition(index, 78.233, 12);
      values[index * 3 + 2] = samplePosition(index, 39.346, 12) - 2;
    }
    return values;
  }, [count]);

  useFrame((_, delta) => {
    if (!reducedMotion && points.current) points.current.rotation.y += delta * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#F1F5F9" size={mobile ? 0.018 : 0.025} sizeAttenuation transparent opacity={0.45} />
    </points>
  );
}

function WebGLFailureWatcher({ onFailure }) {
  const { gl } = useThree();

  useEffect(() => {
    const handleLost = (event) => {
      event.preventDefault();
      onFailure();
    };
    gl.domElement.addEventListener("webglcontextlost", handleLost);
    return () => gl.domElement.removeEventListener("webglcontextlost", handleLost);
  }, [gl, onFailure]);

  return null;
}

function SceneRig({ mobile, reducedMotion, introComplete }) {
  const group = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef(PATHS.home);
  const { camera } = useThree();
  const vectors = useMemo(() => ({
    group: new THREE.Vector3(),
    camera: new THREE.Vector3(),
  }), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const sections = ["home", "about", "skills", "projects", "journey", "contact"];
    const points = sections.map((id) => ({
      id,
      top: document.getElementById(id)?.offsetTop ?? 0,
    }));
    const updatePath = () => {
      const center = window.scrollY + window.innerHeight * 0.5;
      let index = 0;
      for (let step = 0; step < points.length - 1; step += 1) {
        if (center >= points[step].top) index = step;
      }
      const nextIndex = Math.min(index + 1, points.length - 1);
      const from = PATHS[points[index].id];
      const to = PATHS[points[nextIndex].id];
      const span = Math.max(1, points[nextIndex].top - points[index].top);
      const progress = THREE.MathUtils.clamp((center - points[index].top) / span, 0, 1);
      target.current = {
        position: from.position.map((value, axis) => THREE.MathUtils.lerp(value, to.position[axis], progress)),
        scale: THREE.MathUtils.lerp(from.scale, to.scale, progress),
        camera: from.camera.map((value, axis) => THREE.MathUtils.lerp(value, to.camera[axis], progress)),
      };
    };
    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "bottom bottom",
      onUpdate: updatePath,
      onRefresh: updatePath,
    });
    const onPointer = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    updatePath();
    return () => {
      trigger.kill();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const data = target.current;
    const ease = 1 - Math.pow(0.001, delta);
    group.current.position.lerp(vectors.group.set(
      data.position[0] * (mobile ? 0.4 : 1),
      data.position[1],
      data.position[2],
    ), ease);
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, data.scale * (mobile ? 0.8 : 1), ease));
    camera.position.lerp(vectors.camera.set(data.camera[0], data.camera[1], data.camera[2]), ease * 0.8);
    camera.lookAt(0, 0, 0);
    if (!reducedMotion) {
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.current.y * 0.14, ease * 0.65);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.current.x * 0.14 + state.clock.elapsedTime * 0.025, ease * 0.65);
    }
  });

  return (
    <group ref={group}>
      <Suspense fallback={null}>
        <Constellation mobile={mobile} reducedMotion={reducedMotion} introComplete={introComplete} mouse={mouse} />
      </Suspense>
      <ParticleField mobile={mobile} reducedMotion={reducedMotion} />
    </group>
  );
}

export default function Scene3D({ introComplete }) {
  const [visible, setVisible] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webgl, setWebgl] = useState(false);
  const onFailure = useCallback(() => setWebgl(false), []);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMobile = () => setMobile(mobileQuery.matches);
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    queueMicrotask(() => {
      setWebgl(canUseWebGL());
      updateMobile();
      updateMotion();
      updateVisibility();
    });
    mobileQuery.addEventListener("change", updateMobile);
    motionQuery.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      mobileQuery.removeEventListener("change", updateMobile);
      motionQuery.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  if (!webgl) return <StaticFallback />;

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, mobile ? 1 : 1.5]}
        eventSource={document.body}
        eventPrefix="client"
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 8], fov: 42, near: 0.1, far: 100 }}
      >
        <WebGLFailureWatcher onFailure={onFailure} />
        <fog attach="fog" args={["#070B14", 8, 22]} />
        <ambientLight intensity={0.16} />
        <directionalLight position={[4, 3, 6]} color="#3B82F6" intensity={2.2} />
        <pointLight position={[-5, -2, 2]} color="#F59E0B" intensity={1.1} distance={12} />
        <SceneRig mobile={mobile} reducedMotion={reducedMotion} introComplete={introComplete} />
        {!mobile && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.32} luminanceThreshold={0.72} luminanceSmoothing={0.2} mipmapBlur />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
