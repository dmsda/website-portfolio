'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { useTexture } from '@react-three/drei';

const LiquidImgShader = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uTexture: { value: null },
    uHover: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) }
  },
  vertexShader: `
    varying vec2 vUv;
    varying float vWave;
    uniform float uTime;
    uniform float uHover;
    uniform vec2 uMouse;

    void main() {
      vUv = uv;
      vec3 pos = position;
      
      float noiseFreq = 2.5;
      float noiseAmp = 0.25;
      vec3 noisePos = vec3(pos.x * noiseFreq + uTime, pos.y, pos.z);
      
      float dist = distance(uv, uMouse);
      float hoverWave = max(0.0, 1.0 - dist * 2.0);
      
      pos.z += sin(pos.x * 10.0 + uTime) * 0.1 * uHover;
      pos.z += hoverWave * 0.2 * uHover;
      
      vWave = pos.z;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D uTexture;
    uniform float uHover;
    varying vec2 vUv;
    varying float vWave;

    void main() {
      float wave = vWave * 0.2;
      vec2 uv = vUv + wave * uHover;
      vec4 textureColor = texture2D(uTexture, uv);
      
      // RGB Shift on hover
      float r = texture2D(uTexture, uv + wave * 0.1 * uHover).r;
      float g = texture2D(uTexture, uv).g;
      float b = texture2D(uTexture, uv - wave * 0.1 * uHover).b;
      
      vec3 finalColor = mix(textureColor.rgb, vec3(r, g, b), uHover);
      
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
};

export default function LiquidProfileHero() {
  const mesh = useRef<THREE.Mesh>(null);
  const texture = useTexture('/assets/dimas-aditya-photo.jpg');
  const { mouse, viewport } = useThree();
  
  // Aspect ratio correction relative to viewport
  const tex = texture as THREE.Texture;
  const img = tex.image as HTMLImageElement;
  const aspect = img ? img.width / img.height : 1;
  const scale: [number, number, number] = [5, 5 / aspect, 1]; // Base scale

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uTexture: { value: texture },
    uHover: { value: 0 },
  }), [texture]);

  useFrame((state) => {
    if (!mesh.current) return;
    
    // Shader updates
    (mesh.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
    
    // Mouse interaction with lerp
    const targetHover = (state.mouse.x !== 0 || state.mouse.y !== 0) ? 1 : 0;
    (mesh.current.material as THREE.ShaderMaterial).uniforms.uHover.value = THREE.MathUtils.lerp(
      (mesh.current.material as THREE.ShaderMaterial).uniforms.uHover.value,
      targetHover || 0.5, // Default slight movement
      0.05
    );
    
    // Map normalized mouse to UV roughly
    const uvMouse = new THREE.Vector2(
      (state.mouse.x + 1) / 2,
      (state.mouse.y + 1) / 2
    );
    (mesh.current.material as THREE.ShaderMaterial).uniforms.uMouse.value.lerp(uvMouse, 0.1);
  });

  return (
    <mesh ref={mesh} position={[2, 0, 0]} scale={scale}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        args={[LiquidImgShader]}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}
