'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const ParticleShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector3(0, 0, 0) },
    uTexture: { value: null }
  },
  vertexShader: `
    attribute float aRandom;
    varying vec2 vUv;
    varying vec3 vColor;
    varying float vVisible;
    
    uniform float uTime;
    uniform vec3 uMouse;
    uniform sampler2D uTexture;

    void main() {
      vUv = uv;
      
      // Sample texture color
      vec4 texColor = texture2D(uTexture, uv);
      vColor = texColor.rgb;
      vVisible = texColor.a; // Use alpha if available, or assume opaque

      vec3 pos = position;
      
      // Mouse interaction
      float dist = distance(pos.xy, uMouse.xy);
      float force = smoothstep(2.0, 0.0, dist);
      vec3 dir = normalize(pos - uMouse);
      
      // Push particles
      pos += dir * force * 1.5;
      
      // Floating motion
      pos.z += sin(uTime + pos.x * 2.0) * 0.2;
      pos.y += cos(uTime + pos.y * 2.0) * 0.1;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = (10.0 * (1.0 + force * 2.0)) * (1.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying vec3 vColor;
    varying float vVisible;
    
    void main() {
      if (vVisible < 0.1) discard;
      
      vec2 coord = gl_PointCoord - vec2(0.5);
      if(length(coord) > 0.5) discard;
      
      gl_FragColor = vec4(vColor, 1.0);
    }
  `
};

export default function ParticlePortrait({ isMobile }: { isMobile: boolean }) {
  const texture = useTexture('/assets/dimas-aditya-photo.jpg');
  const pointsRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const count = isMobile ? 3000 : 8000;

  const { positions, uvs, randoms } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const uv = new Float32Array(count * 2);
    const rnd = new Float32Array(count);
    
    const tex = texture as THREE.Texture;
    const img = tex.image as HTMLImageElement;
    const aspect = img ? img.width / img.height : 1;
    const width = 6;
    const height = width / aspect;

    for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * width;
        const y = (Math.random() - 0.5) * height;

        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = 0;

        uv[i * 2] = (x / width) + 0.5;
        uv[i * 2 + 1] = (y / height) + 0.5;
        
        rnd[i] = Math.random();
    }

    return { positions: pos, uvs: uv, randoms: rnd };
  }, [count, texture]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector3(9999, 9999, 9999) },
    uTexture: { value: texture }
  }), [texture]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    
    const material = pointsRef.current.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = state.clock.getElapsedTime();
    
    // Map normalized mouse to world space roughly
    const x = (state.mouse.x * viewport.width) / 2;
    const y = (state.mouse.y * viewport.height) / 2;
    // Apply layout offset (portrait is shifted right on desktop)
    const offsetX = isMobile ? 0 : 2;
    
    material.uniforms.uMouse.value.set(x - offsetX, y, 0);
  });

  return (
    <points ref={pointsRef} position={[isMobile ? 0 : 2, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-uv" args={[uvs, 2]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
      </bufferGeometry>
      <shaderMaterial
        args={[ParticleShaderMaterial]}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}
