'use client';

import { Canvas } from '@react-three/fiber';
import { Physics, RigidBody, CuboidCollider } from '@react-three/rapier';
import { Suspense, useMemo } from 'react';
import { Text } from '@react-three/drei';

const skills = ["React", "Next.js", "WebGL", "Three.js", "GSAP", "Tailwind", "Figma", "Node.js"];

function SkillBox({ skill, position }: { skill: string, position: [number, number, number] }) {
  // Random color selection
  const color = useMemo(() => Math.random() > 0.5 ? '#00ADB5' : '#393E46', []);
  
  return (
    <RigidBody position={position} colliders="cuboid" restitution={0.7} friction={0.5}>
      <mesh>
        <boxGeometry args={[2.5, 1, 1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <Text 
        position={[0, 0, 0.6]} 
        fontSize={0.3} 
        color="white" 
        anchorX="center" 
        anchorY="middle"
      >
        {skill}
      </Text>
    </RigidBody>
  );
}

export default function GravitySandbox() {
  return (
    <section className="h-[80vh] w-full bg-deep-dark relative overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute top-10 left-10 z-10 pointer-events-none">
            <h2 className="text-4xl md:text-6xl font-unbounded text-white mb-2">Gravity Sandbox</h2>
            <p className="text-gray-400 font-mono">Drag, throw, and crash the skills.</p>
        </div>
        
        <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          
          <Suspense fallback={null}>
            <Physics gravity={[0, -9.81, 0]}>
                {/* Floor */}
                <CuboidCollider position={[0, -5, 0]} args={[20, 0.5, 5]} />
                {/* Walls */}
                <CuboidCollider position={[-10, 0, 0]} args={[0.5, 15, 5]} />
                <CuboidCollider position={[10, 0, 0]} args={[0.5, 15, 5]} />
                {/* Back/Front - Invisible confinement */}
                <CuboidCollider position={[0, 0, -2]} args={[20, 15, 0.5]} />
                <CuboidCollider position={[0, 0, 2]} args={[20, 15, 0.5]} />

                {skills.map((skill, i) => (
                    <SkillBox 
                        key={skill} 
                        skill={skill} 
                        position={[
                            (Math.random() - 0.5) * 5, 
                            10 + i * 2, 
                            0
                        ]} 
                    />
                ))}
            </Physics>
          </Suspense>
        </Canvas>
    </section>
  );
}
