"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PATHS = {
  home: { position: [0, 0, 0], scale: 1.35, camera: [0, 0, 8] },
  about: { position: [2.2, 0, -0.8], scale: 1.08, camera: [0.2, 0, 8.5] },
  skills: { position: [-1.8, 0, -2], scale: 0.78, camera: [0, 0, 9] },
  projects: { position: [0, -0.2, -3], scale: 0.58, camera: [0, 0, 10] },
  journey: { position: [1.5, 0, -1.5], scale: 0.82, camera: [0, 0, 9] },
  contact: { position: [0, -0.1, 0], scale: 1.18, camera: [0, 0, 7.5] },
};

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function StaticFallback() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[var(--bg)]" />
      <div className="scene-fallback" />
      <style jsx>{`
        .scene-fallback {
          position: absolute;
          left: 50%;
          top: 48%;
          width: min(34vw, 24rem);
          aspect-ratio: 1;
          border: 1px solid var(--accent);
          transform: translate(-50%, -50%) rotate(45deg);
          border-radius: 18%;
          opacity: 0.32;
          animation: scene-fallback-drift 12s ease-in-out infinite alternate;
        }
        @keyframes scene-fallback-drift {
          to { transform: translate(-50%, -54%) rotate(55deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .scene-fallback { animation: none; }
        }
      `}</style>
    </div>
  );
}

function ParticleField({ mobile }) {
  const points = useRef();
  const count = mobile ? 500 : 1500;
  const [positions, setPositions] = useState(null);

  useEffect(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      values[i * 3] = (Math.random() - 0.5) * 18;
      values[i * 3 + 1] = (Math.random() - 0.5) * 12;
      values[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    queueMicrotask(() => setPositions(values));
  }, [count]);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        {positions && <bufferAttribute attach="attributes-position" args={[positions, 3]} />}
      </bufferGeometry>
      <pointsMaterial color="#94A3B8" size={mobile ? 0.018 : 0.025} sizeAttenuation transparent opacity={0.55} />
    </points>
  );
}

function SceneRig({ mobile, reducedMotion }) {
  const group = useRef();
  const glass = useRef();
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ ...PATHS.home });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const sections = ["home", "about", "skills", "projects", "journey", "contact"];
    const points = sections.map((id) => {
      const element = document.getElementById(id);
      return { id, top: element ? element.offsetTop : 0 };
    });

    const updatePath = () => {
      const scrollCenter = window.scrollY + window.innerHeight * 0.5;
      let index = 0;
      for (let i = 0; i < points.length - 1; i += 1) {
        if (scrollCenter >= points[i].top) index = i;
      }
      const a = PATHS[points[index].id];
      const b = PATHS[points[Math.min(index + 1, points.length - 1)].id];
      const span = Math.max(1, points[Math.min(index + 1, points.length - 1)].top - points[index].top);
      const mix = THREE.MathUtils.clamp((scrollCenter - points[index].top) / span, 0, 1);
      target.current = {
        position: a.position.map((value, i) => THREE.MathUtils.lerp(value, b.position[i], mix)),
        scale: THREE.MathUtils.lerp(a.scale, b.scale, mix),
        camera: a.camera.map((value, i) => THREE.MathUtils.lerp(value, b.camera[i], mix)),
      };
    };

    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "bottom bottom",
      onUpdate: updatePath,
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
    group.current.position.lerp(new THREE.Vector3(...data.position), ease);
    const nextScale = THREE.MathUtils.lerp(group.current.scale.x, data.scale, ease);
    group.current.scale.setScalar(nextScale);
    camera.position.lerp(new THREE.Vector3(...data.camera), ease * 0.8);
    camera.lookAt(0, 0, 0);
    if (!reducedMotion) {
      const px = mouse.current.x * 0.14;
      const py = mouse.current.y * 0.14;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, py, ease * 0.65);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, px + state.clock.elapsedTime * 0.08, ease * 0.65);
      if (glass.current) glass.current.rotation.y -= delta * 0.06;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={glass}>
        <icosahedronGeometry args={[2.3, 1]} />
        <meshPhysicalMaterial color="#3B82F6" roughness={0.16} metalness={0.05} transmission={0.35} transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
      <mesh scale={1.004}>
        <icosahedronGeometry args={[2.3, 1]} />
        <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.72} />
      </mesh>
      <ParticleField mobile={mobile} />
    </group>
  );
}

export default function Scene3D() {
  const [visible, setVisible] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setWebgl(canUseWebGL()));
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMobile = () => setMobile(mobileQuery.matches);
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    mobileQuery.addEventListener("change", updateMobile);
    motionQuery.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      mobileQuery.removeEventListener("change", updateMobile);
      motionQuery.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  if (!webgl || reducedMotion) return <StaticFallback />;

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, mobile ? 1 : 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 8], fov: 42, near: 0.1, far: 100 }}
      >
        <fog attach="fog" args={["#070B14", 8, 22]} />
        <ambientLight intensity={0.16} />
        <directionalLight position={[4, 3, 6]} color="#3B82F6" intensity={2.2} />
        <pointLight position={[-5, -2, 2]} color="#F59E0B" intensity={1.1} distance={12} />
        <SceneRig mobile={mobile} reducedMotion={reducedMotion} />
        {!mobile && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.32} luminanceThreshold={0.72} luminanceSmoothing={0.2} mipmapBlur />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
