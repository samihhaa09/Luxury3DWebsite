import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { ArchitecturalShell } from '@/three/environment/ArchitecturalShell';
import { HorizonBackdrop } from '@/three/environment/HorizonBackdrop';
import { LuxurySofa } from '@/three/furniture/LuxurySofa';
import { SculpturalTable } from '@/three/furniture/SculpturalTable';
import { LoungeChair, ArchedFloorLamp } from '@/three/furniture/LoungeChair';
import { RugAndDecor } from '@/three/furniture/RugAndDecor';
import { SunlitAtmosphere } from '@/three/lighting/SunlitAtmosphere';
import { CameraRig } from '@/three/camera/CameraRig';
import { useViewport } from '@/hooks/useViewport';

export function Experience({ progressRef, onReady }) {
  const { isMobile } = useViewport();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{
          position: isMobile ? [0.4, 2.0, 9.15] : [0.4, 1.85, 7.6],
          fov: isMobile ? 48 : 38,
          near: 0.1,
          far: 60,
        }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
        onCreated={() => {
          if (onReady) onReady();
        }}
      >
        <Suspense fallback={null}>
          <SunlitAtmosphere />
          <HorizonBackdrop />
          <ArchitecturalShell />
          <RugAndDecor />
          <LuxurySofa />
          <SculpturalTable />
          <LoungeChair />
          <ArchedFloorLamp />
          <CameraRig progressRef={progressRef} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
