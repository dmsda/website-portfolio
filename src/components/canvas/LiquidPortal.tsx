'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree, useLoader } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const PortalShader = {
  uniforms: {
    uTime: { value: 0 },
    uTexture: { value: null },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uHover: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform sampler2D uTexture;
    uniform vec2 uMouse;
    uniform float uHover;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      
      // Calculate distance from mouse
      float dist = distance(uv, uMouse);
      
      // Ripple effect
      float wave = sin(dist * 20.0 - uTime * 2.0) * 0.02 * uHover;
      
      // Apply wave to UVs based on distance (closer = stronger)
      vec2 distortedUv = uv + normalize(uv - uMouse) * wave * smoothstep(0.5, 0.0, dist);

      // Chromatic Aberration
      float r = texture2D(uTexture, distortedUv + vec2(0.005 * uHover, 0.0)).r;
      float g = texture2D(uTexture, distortedUv).g;
      float b = texture2D(uTexture, distortedUv - vec2(0.005 * uHover, 0.0)).b;
      
      vec3 color = vec3(r, g, b);
      
      // Vignette / Soft Edges for portal feel
      float vignette = smoothstep(0.5, 0.4, distance(vUv, vec2(0.5)));
      
      gl_FragColor = vec4(color, vignette);
    }
  `
};

export default function LiquidPortal({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture('/assets/dimas-aditya-photo.jpg');
  const { viewport } = useThree();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uTexture: { value: texture },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uHover: { value: 0 },
  }), [texture]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const material = meshRef.current.material as THREE.ShaderMaterial;
    
    // Time
    material.uniforms.uTime.value = state.clock.getElapsedTime();
    
    // Mouse Interaction
    const targetHover = (state.mouse.x !== 0 || state.mouse.y !== 0) ? 1.0 : 0.0;
    material.uniforms.uHover.value = THREE.MathUtils.lerp(
        material.uniforms.uHover.value,
        targetHover,
        0.05
    );

    // Mouse Position (mapped to 0..1 UV space)
    const mouseUvX = (state.mouse.x + 1) / 2;
    const mouseUvY = (state.mouse.y + 1) / 2;
    material.uniforms.uMouse.value.lerp(new THREE.Vector2(mouseUvX, mouseUvY), 0.1);
  });

  return (
    <mesh ref={meshRef} position={[isMobile ? 0 : 2, 0, 0]} scale={isMobile ? [3, 3, 1] : [5, 5, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        args={[PortalShader]}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}
