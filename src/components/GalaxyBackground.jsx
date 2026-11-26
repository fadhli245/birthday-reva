import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function StarField({ count = 1100, speed = 1, hyperspace = false }) {
  const pointsRef = useRef(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#FFF8F2'),
      new THREE.Color('#F3B8D0'),
      new THREE.Color('#A99BCB'),
      new THREE.Color('#D6B77A'),
    ];

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const radius = 8 + Math.random() * 34;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i3 + 2] = radius * Math.cos(phi);

      const c = palette[i % palette.length];
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const factor = hyperspace ? 9 : speed;
    pointsRef.current.rotation.y += delta * 0.028 * factor;
    pointsRef.current.rotation.x += delta * 0.011 * factor;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function GalaxyBackground({ hyperspace = false, reducedMotion = false }) {
  const [isMobile, setIsMobile] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }

    return () => window.removeEventListener('resize', check);
  }, []);

  const starCount = isMobile ? 550 : 1200;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Deep midnight & purple ambient nebula glows */}
      <div
        className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full opacity-40 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #241638 0%, transparent 70%)' }}
      />
      <div
        className="absolute right-[-10%] top-[18%] h-[380px] w-[380px] rounded-full opacity-25 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #F3B8D0 0%, transparent 72%)' }}
      />
      <div
        className="absolute bottom-[-10%] left-[25%] h-[420px] w-[420px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #A99BCB 0%, transparent 72%)' }}
      />

      {webglOk && (
        <Canvas
          camera={{ position: [0, 0, 14], fov: 60 }}
          frameloop={reducedMotion ? 'demand' : 'always'}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        >
          <StarField
            count={starCount}
            speed={reducedMotion ? 0 : 1}
            hyperspace={!reducedMotion && hyperspace}
          />
        </Canvas>
      )}
    </div>
  );
}
