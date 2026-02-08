import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import LiquidHero from './LiquidHero';
import LiquidProfileHero from './LiquidBio';

export default function Scene() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full bg-deep-dark">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <color attach="background" args={['#222831']} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00ADB5" />
          {/* Wireframe Terrain Background */}
          <LiquidHero />
          {/* Main Character Image with Liquid Effect */}
          <LiquidProfileHero />
        </Suspense>
      </Canvas>
    </div>
  );
}
