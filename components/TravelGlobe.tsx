'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { TravelPhase } from '../types';

interface AnimatedGlobeProps {
  phase: TravelPhase;
}

function AnimatedGlobe({ phase }: AnimatedGlobeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Phase-based configurations
  const config = useMemo(() => {
    switch (phase) {
      case 'PRE_DEPARTURE':
        return {
          color: '#0071e3',
          speed: 0.5,
          distort: 0.2,
          scale: 1,
        };
      case 'TRANSIT':
        return {
          color: '#00c6ff',
          speed: 1.5,
          distort: 0.4,
          scale: 1.1,
        };
      case 'IN_STAY':
        return {
          color: '#d4af37',
          speed: 0.3,
          distort: 0.1,
          scale: 0.95,
        };
      case 'FLEXIBLE':
      default:
        return {
          color: '#9333ea',
          speed: 0.8,
          distort: 0.3,
          scale: 1,
        };
    }
  }, [phase]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001 * config.speed;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <Sphere ref={meshRef} args={[2.5, 100, 100]} scale={config.scale}>
      <MeshDistortMaterial
        color={config.color}
        attach="material"
        distort={config.distort}
        speed={config.speed}
        roughness={0.2}
        metalness={0.8}
        emissive={config.color}
        emissiveIntensity={0.3}
      />
    </Sphere>
  );
}

export default function TravelGlobe({ phase }: { phase: TravelPhase }) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#0071e3" />
        
        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
        
        <AnimatedGlobe phase={phase} />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
