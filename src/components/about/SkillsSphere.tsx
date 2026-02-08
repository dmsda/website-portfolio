'use client';

import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, TrackballControls } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
  "React", "Next.js", "TypeScript", "Tailwind", "Three.js", "WebGL", 
  "GSAP", "Framer Motion", "Node.js", "Figma", "UI/UX", "Git",
  "HTML5", "CSS3", "JavaScript", "Blender", "GLSL"
];

function Word({ children, position }: { children: string, position: THREE.Vector3 }) {
  const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false };
  const ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame(({ camera }) => {
    // Make text face the camera
    if (ref.current) {
      ref.current.quaternion.copy(camera.quaternion);
    }
  });

  return (
    <Text 
      ref={ref} 
      position={position} 
      {...fontProps} 
      onClick={() => console.log('clicked')}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      {children}
      <meshStandardMaterial color={hovered ? '#00ADB5' : '#EEEEEE'} />
    </Text>
  );
}

function Cloud({ radius = 20 }) {
  // Fibonacci Sphere Algorithm for uniform distribution
  const words = useMemo(() => {
    const temp = [];
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < skills.length; i++) {
      const y = 1 - (i / (skills.length - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      temp.push([new THREE.Vector3(x * radius, y * radius, z * radius), skills[i]] as const);
    }
    return temp;
  }, [radius]);

  return (
    <>
      {words.map(([pos, word], index) => (
        <Word key={index} position={pos}>{word}</Word>
      ))}
    </>
  );
}

export default function SkillsSphere() {
  return (
    <section id="skills" className="h-[80vh] w-full bg-deep-dark relative overflow-hidden flex flex-col items-center justify-center py-20">
       <div className="text-center mb-10 z-10 pointer-events-none">
            <h2 className="text-4xl md:text-6xl font-unbounded text-white mb-4">Tech Arsenal</h2>
            <p className="text-gray-400 font-mono">Interactive 3D Ecosystem</p>
        </div>

      <div className="absolute inset-0 cursor-move">
        <Canvas camera={{ position: [0, 0, 35], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#00ADB5" />
            <Cloud radius={18} />
            <TrackballControls noZoom />
        </Canvas>
      </div>
    </section>
  );
}
