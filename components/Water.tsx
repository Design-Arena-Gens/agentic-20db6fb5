'use client';

import { useRef } from 'react';
import { Mesh, ShaderMaterial } from 'three';
import { useFrame } from '@react-three/fiber';

export default function Water() {
  const ref = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const elapsed = clock.getElapsedTime();
    const material = ref.current.material as ShaderMaterial;
    material.uniforms.time.value = elapsed;
  });

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 0]} receiveShadow>
      <planeGeometry args={[6, 22, 128, 128]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={{
          time: { value: 0 },
          waterColor: { value: [0.42, 0.71, 0.91] },
          highlightColor: { value: [0.85, 0.96, 1.0] }
        }}
        vertexShader={vertex}
        fragmentShader={fragment}
      />
    </mesh>
  );
}

const vertex = /* glsl */ `
  uniform float time;
  varying vec2 vUv;
  varying float vHeight;

  float wave(vec2 pos, float speed, float scale, float offset) {
    return sin((pos.x + offset) * scale + time * speed) * cos((pos.y - offset) * scale * 0.6);
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    float h1 = wave(pos.xz, 0.6, 0.28, 4.1);
    float h2 = wave(pos.xz, 0.9, 0.4, -2.7);
    float h3 = wave(pos.xz, 1.3, 0.18, 1.8);
    vHeight = (h1 + h2 + h3) * 0.15;
    pos.z += vHeight;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 waterColor;
  uniform vec3 highlightColor;
  varying vec2 vUv;
  varying float vHeight;

  void main() {
    float fresnel = pow(1.0 - dot(vec3(0.0, 1.0, 0.0), normalize(vec3(dFdx(vHeight), 1.0, dFdy(vHeight)))), 2.5);
    vec3 base = mix(waterColor, highlightColor, smoothstep(0.0, 1.0, vHeight + 0.5));
    base += fresnel * 0.18;
    float vignette = smoothstep(1.2, 0.4, distance(vUv, vec2(0.5)));
    gl_FragColor = vec4(base * vignette, 0.92);
  }
`;
