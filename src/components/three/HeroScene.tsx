"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Environment } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { MathUtils } from "three";
import type { Group, Mesh } from "three";

function CoreShape() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.12;
    meshRef.current.rotation.y += delta * 0.18;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.2}>
      <mesh ref={meshRef} scale={1.5}>
        <icosahedronGeometry args={[1, 6]} />
        <MeshDistortMaterial
          color="#34e0a1"
          emissive="#0f6b4a"
          emissiveIntensity={0.25}
          roughness={0.3}
          metalness={0.25}
          distort={0.3}
          speed={1.4}
        />
      </mesh>
    </Float>
  );
}

function OrbitRing() {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * 0.15;
    ref.current.rotation.x = 1.1;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[3.1, 0.008, 16, 200]} />
      <meshBasicMaterial color="#7c6cff" transparent opacity={0.5} />
    </mesh>
  );
}

function OrbitRingSecondary() {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z -= delta * 0.09;
    ref.current.rotation.x = 0.6;
    ref.current.rotation.y = 0.3;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[3.7, 0.006, 16, 200]} />
      <meshBasicMaterial color="#34e0a1" transparent opacity={0.3} />
    </mesh>
  );
}

/** Wraps the whole assembly so it leans and drifts toward the cursor, on top of its own idle spin. */
function CursorRig() {
  const groupRef = useRef<Group>(null);
  const baseSpin = useRef(0);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    baseSpin.current += delta * 0.06;
    const { x: px, y: py } = state.pointer;

    const targetRotY = baseSpin.current + px * 0.5;
    const targetRotX = py * -0.3;
    const targetPosX = px * 0.6;
    const targetPosY = py * 0.35;

    const smoothing = 1 - Math.pow(0.001, delta);
    group.rotation.y = MathUtils.lerp(group.rotation.y, targetRotY, smoothing);
    group.rotation.x = MathUtils.lerp(group.rotation.x, targetRotX, smoothing);
    group.position.x = MathUtils.lerp(group.position.x, targetPosX, smoothing);
    group.position.y = MathUtils.lerp(group.position.y, targetPosY, smoothing);
  });

  return (
    <group ref={groupRef}>
      <CoreShape />
      <OrbitRing />
      <OrbitRingSecondary />
      <Sparkles count={60} scale={7} size={2} speed={0.3} color="#9ff6d0" opacity={0.6} />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1.4} color="#34e0a1" />
        <pointLight position={[-5, -3, -5]} intensity={1} color="#7c6cff" />
        <CursorRig />
        <Environment preset="city" environmentIntensity={0.3} />
        <EffectComposer>
          <Bloom mipmapBlur luminanceThreshold={0.3} intensity={0.4} radius={0.5} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
