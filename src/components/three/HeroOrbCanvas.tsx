'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function NeuralCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.6 + ((i % 7) - 3) * 0.14;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle * 2) * 0.45;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.25,
        0.04
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.2,
        0.04
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.y -= delta * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[1.4, 0, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.65, 2]} />
        <meshBasicMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>
      <mesh scale={0.72}>
        <octahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>
      <points ref={ringRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#818cf8"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function HeroOrbCanvas() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-80"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <NeuralCore />
      </Canvas>
    </div>
  );
}
