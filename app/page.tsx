'use client';

import { Canvas } from '@react-three/fiber';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { OrbitControls } from '@react-three/drei';
import styles from './page.module.css';

const TajMahal = dynamic(() => import('../components/TajMahal'), { ssr: false });
const EnvironmentBackdrop = dynamic(
  () => import('../components/EnvironmentBackdrop'),
  { ssr: false }
);
const Ground = dynamic(() => import('../components/Ground'), { ssr: false });
const Water = dynamic(() => import('../components/Water'), { ssr: false });

export default function Home() {
  return (
    <main className={styles.wrapper}>
      <div className="scene-container">
        <Canvas
          camera={{ position: [30, 18, 32], fov: 42, near: 0.1, far: 200 }}
          performance={{ min: 0.4 }}
        >
          <color attach="background" args={['#05090d']} />
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} />
            <directionalLight
              position={[30, 60, 10]}
              intensity={1.2}
              color="#f5f1e6"
              castShadow
              shadow-mapSize-width={2048}
              shadow-mapSize-height={2048}
            />
            <spotLight
              position={[-25, 40, -35]}
              intensity={0.5}
              angle={0.45}
              penumbra={0.6}
              color="#89d2ff"
            />
            <EnvironmentBackdrop />
            <Water />
            <Ground />
            <TajMahal />
          </Suspense>
          <OrbitControls
            enablePan={false}
            maxPolarAngle={Math.PI * 0.48}
            minDistance={16}
            maxDistance={65}
            zoomSpeed={0.6}
          />
        </Canvas>
        <div className="hud">
          <div className="hud-top">
            <h1>Taj Mahal</h1>
            <p>
              Interactive stylized interpretation of the Taj Mahal. Rotate, zoom, and explore the
              architectural marvel bathed in moonlit hues.
            </p>
          </div>
          <div className="hud-bottom">Click and drag to orbit · Scroll to zoom</div>
        </div>
      </div>
    </main>
  );
}
