'use client';

import { useMemo } from 'react';
import { Color } from 'three';

export default function Ground() {
  const lawn = useMemo(() => new Color('#123a2a'), []);
  const walkway = useMemo(() => new Color('#d9cdc0'), []);

  return (
    <group position={[0, -0.4, 0]}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#0a1d14" roughness={0.85} />
      </mesh>

      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[60, 40]} />
        <meshStandardMaterial color={lawn} roughness={0.48} />
      </mesh>

      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[10, 40]} />
        <meshStandardMaterial color={walkway} roughness={0.34} />
      </mesh>

      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
        <planeGeometry args={[6, 24]} />
        <meshStandardMaterial color="#7cc0ff" roughness={0.18} metalness={0.5} />
      </mesh>

      <GardenRows />
    </group>
  );
}

function GardenRows() {
  const treeColor = useMemo(() => new Color('#1f855c'), []);
  const treePositions = useMemo(
    () => [
      [-5, 0.12, 12],
      [-5, 0.12, 6],
      [-5, 0.12, 0],
      [-5, 0.12, -6],
      [-5, 0.12, -12],
      [5, 0.12, 12],
      [5, 0.12, 6],
      [5, 0.12, 0],
      [5, 0.12, -6],
      [5, 0.12, -12]
    ],
    []
  );

  return (
    <group>
      {treePositions.map(([x, y, z], idx) => (
        <group key={`tree-${idx}`} position={[x, y, z]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.6, 16]} />
            <meshStandardMaterial color="#5a4633" roughness={0.7} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 0.6, 0]} scale={[0.9, 1.4, 0.9]}>
            <coneGeometry args={[1.3, 2.1, 16, 1, false]} />
            <meshStandardMaterial color={treeColor} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
