'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

// Custom shader for liquid metal effect
const LiquidShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uResolution: { value: new THREE.Vector2(0, 0) },
    uColor: { value: new THREE.Color('#00ADB5') },
  },
  vertexShader: `
    varying vec2 vUv;
    varying float vElevation;
    uniform float uTime;
    uniform vec2 uMouse;

    void main() {
      vUv = uv;
      vec4 modelPosition = modelMatrix * vec4(position, 1.0);
      
      float dist = distance(modelPosition.xy, uMouse * 10.0);
      float influence = smoothstep(5.0, 0.0, dist);
      
      float elevation = sin(modelPosition.x * 2.0 + uTime) * sin(modelPosition.y * 2.0 + uTime) * 0.5;
      elevation += influence * 2.0 * sin(uTime * 5.0);
      
      modelPosition.z += elevation;
      
      vElevation = elevation;
      gl_Position = projectionMatrix * viewMatrix * modelPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    varying float vElevation;

    void main() {
      float alpha = (vElevation + 0.5) * 0.8;
      vec3 color = mix(vec3(0.1, 0.1, 0.2), uColor, alpha);
      gl_FragColor = vec4(color, 1.0);
    }
  `
};

export default function LiquidHero() {
  const mesh = useRef<THREE.Mesh>(null);
  const { mouse, viewport } = useThree();
  
  const shaderArgs = useMemo(() => ({
    uniforms: {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color('#00ADB5') },
    },
    vertexShader: LiquidShaderMaterial.vertexShader,
    fragmentShader: LiquidShaderMaterial.fragmentShader,
    wireframe: true,
  }), []);

  useFrame((state) => {
    if (!mesh.current) return;
    
    // Update uniforms
    (mesh.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
    (mesh.current.material as THREE.ShaderMaterial).uniforms.uMouse.value.set(mouse.x, mouse.y);
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 4, 0, 0]} position={[0, 0, -5]}>
      <planeGeometry args={[30, 30, 64, 64]} />
      <shaderMaterial args={[shaderArgs]} transparent wireframe />
    </mesh>
  );
}
