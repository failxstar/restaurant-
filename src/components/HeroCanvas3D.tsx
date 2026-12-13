import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { StaticHeroFallback } from './HeroFallback';

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const AmbientEmberField: React.FC = () => {
  const rigRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      state.pointer.x * 0.14 + state.clock.elapsedTime * 0.025,
      Math.min(1, delta * 2)
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      state.pointer.y * 0.06,
      Math.min(1, delta * 2)
    );
  });

  return (
    <group ref={rigRef}>
      <Sparkles
        count={42}
        scale={[10, 5.5, 6]}
        size={2.2}
        speed={0.22}
        opacity={0.42}
        color="#d4a853"
      />
      <Sparkles
        count={24}
        scale={[8, 4.5, 5]}
        size={1.6}
        speed={0.3}
        opacity={0.35}
        color="#e56724"
      />
    </group>
  );
};

/**
 * Full-bleed restrained Three.js ambient spice & ember depth field
 * integrated behind the hero without any boxed 3D widget chrome.
 */
export const HeroCanvas3D: React.FC = () => {
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglSupported(detectWebGL());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (!webglSupported || reducedMotion) {
    return <StaticHeroFallback />;
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] opacity-90">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <AmbientEmberField />
      </Canvas>
    </div>
  );
};
