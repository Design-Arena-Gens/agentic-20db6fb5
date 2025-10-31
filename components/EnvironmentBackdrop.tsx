'use client';

import { useMemo, useRef } from 'react';
import { Color, Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

export default function EnvironmentBackdrop() {
  const gradient = useMemo(
    () => [new Color('#0f172a'), new Color('#051126'), new Color('#13294b')],
    []
  );
  const glowRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (glowRef.current) {
      glowRef.current.rotation.y += delta * 0.06;
    }
  });

  return (
    <group>
      <hemisphereLight intensity={0.4} color="#8bd3ff" groundColor="#050607" />
      <fog attach="fog" args={['#02050d', 40, 140]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[80, 64]} />
        <meshBasicMaterial color="#050607" />
      </mesh>

      <mesh ref={glowRef} scale={[160, 160, 160]}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          uniforms={{
            topColor: { value: gradient[0] },
            middleColor: { value: gradient[1] },
            bottomColor: { value: gradient[2] }
          }}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </mesh>

      <pointLight position={[-30, 30, -20]} intensity={0.8} color="#6fb5ff" />
      <pointLight position={[20, 12, 26]} intensity={0.6} color="#ffe6d1" />
    </group>
  );
}

const vertexShader = /* glsl */ `
  varying vec3 vPosition;
  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 topColor;
  uniform vec3 middleColor;
  uniform vec3 bottomColor;
  varying vec3 vPosition;
  void main() {
    float h = normalize(vPosition).y * 0.5 + 0.5;
    vec3 color = mix(bottomColor, topColor, smoothstep(0.0, 1.0, h));
    color = mix(color, middleColor, smoothstep(0.2, 0.8, h));
    gl_FragColor = vec4(color, 0.65);
  }
`;
