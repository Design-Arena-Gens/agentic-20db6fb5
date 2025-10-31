'use client';

import { useMemo, useRef } from 'react';
import { Color, DoubleSide, Mesh, Shape } from 'three';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';

const minaretPositions: [number, number, number][] = [
  [12, 0, 12],
  [-12, 0, 12],
  [12, 0, -12],
  [-12, 0, -12]
];

export default function TajMahal() {
  const marble = useMemo(() => new Color('#f4f2ed'), []);
  const shadow = useMemo(() => new Color('#d6d4cf'), []);
  const glowRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const glowScale = 1.08 + Math.sin(t * 0.6) * 0.04;
    if (glowRef.current) {
      glowRef.current.scale.setScalar(glowScale);
    }
  });

  return (
    <group rotation={[0, Math.PI / 6, 0]} position={[0, -1.8, 0]}>
      <group name="taj-body">
        <mesh castShadow receiveShadow position={[0, 3.3, 0]}>
          <cylinderGeometry args={[0, 7, 8, 32]} />
          <meshStandardMaterial color={marble} roughness={0.22} metalness={0.08} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 5.6, 0]}>
          <sphereGeometry args={[5, 64, 64]} />
          <meshStandardMaterial color={marble} roughness={0.18} metalness={0.12} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 9.7, 0]} scale={[1.2, 1.6, 1.2]}>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshStandardMaterial color="#fef9ed" emissive="#dcd6c3" emissiveIntensity={0.1} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 1.4, 0]}>
          <boxGeometry args={[16, 3.4, 16]} />
          <meshStandardMaterial color={marble} roughness={0.28} metalness={0.05} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 0.1, 0]}>
          <boxGeometry args={[24, 0.8, 24]} />
          <meshStandardMaterial color={shadow} roughness={0.38} metalness={0.02} />
        </mesh>

        <group position={[0, 4.3, 0]}>
          <EntranceArc />
          <group rotation={[0, Math.PI / 2, 0]}>
            <EntranceArc />
          </group>
          <group rotation={[0, -Math.PI / 2, 0]}>
            <EntranceArc />
          </group>
          <group rotation={[0, Math.PI, 0]}>
            <EntranceArc />
          </group>
        </group>
      </group>

      <group name="taj-minarets">
        {minaretPositions.map(([x, y, z], idx) => (
          <Minaret key={`minaret-${idx}`} position={[x, y, z]} />
        ))}
      </group>

      <mesh ref={glowRef} position={[0, 5.5, 0]} scale={1.05}>
        <sphereGeometry args={[6.2, 32, 32]} />
        <MeshDistortMaterial
          speed={1.2}
          distort={0.06}
          color="#a0d2ff"
          transparent
          opacity={0.18}
          emissive="#74b7ff"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
}

function Minaret({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow position={[0, 4.8, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.9, 10, 24]} />
        <meshStandardMaterial color="#f3f1e8" roughness={0.24} metalness={0.05} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 10.5, 0]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial color="#fdf8ec" emissive="#d5d0c5" emissiveIntensity={0.08} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 12.3, 0]} scale={[0.75, 1.8, 0.75]}>
        <coneGeometry args={[1.1, 2.4, 32]} />
        <meshStandardMaterial color="#fff3d6" roughness={0.18} />
      </mesh>
    </group>
  );
}

function EntranceArc() {
  return (
    <group position={[0, 0, 8.01]}>
      <mesh castShadow receiveShadow position={[0, 0.7, 0]}>
        <boxGeometry args={[4.4, 2, 0.6]} />
        <meshStandardMaterial color="#ede9e0" roughness={0.3} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 2.4, 0]}>
        <shapeGeometry args={[createArcShape()]} />
        <meshStandardMaterial color="#ede9e0" side={DoubleSide} roughness={0.28} />
      </mesh>
      <mesh receiveShadow position={[0, 2.4, 0.32]}>
        <shapeGeometry args={[createArcShape()]} />
        <meshStandardMaterial color="#d8d5cc" roughness={0.35} />
      </mesh>
    </group>
  );
}

function createArcShape() {
  const shape = new Shape();
  const width = 4.4;
  const height = 4.4;
  shape.moveTo(-width / 2, -height / 2);
  shape.lineTo(width / 2, -height / 2);
  for (let i = 0; i <= 32; i++) {
    const angle = Math.PI - (i / 32) * Math.PI;
    const x = (width / 2) * Math.cos(angle);
    const y = (height / 2) * Math.sin(angle);
    shape.lineTo(x, y);
  }
  shape.lineTo(-width / 2, -height / 2);
  return shape;
}
