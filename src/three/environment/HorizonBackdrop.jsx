import { useMemo } from 'react';
import * as THREE from 'three';
import { PALETTE } from '@/constants/palette';

export function HorizonBackdrop() {
  const skyTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#E07A5F');
    gradient.addColorStop(0.32, '#F3B391');
    gradient.addColorStop(0.65, '#FAD6C0');
    gradient.addColorStop(1, '#FCE8DB');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 512);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);

  return (
    <group>
      {/* Distant Golden-Peach Sky Wall Visible Through the Arches */}
      <mesh position={[0, 3.6, -13.5]}>
        <planeGeometry args={[34, 15]} />
        <meshBasicMaterial map={skyTexture} />
      </mesh>

      {/* Exterior Sunlit Limestone Terrace */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -7.2]} receiveShadow>
        <planeGeometry args={[26, 8]} />
        <meshStandardMaterial
          color={PALETTE.peachSoft}
          roughness={0.75}
          metalness={0.03}
        />
      </mesh>

      {/* Serene Terrace Reflecting Pool */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -6.2]}>
        <planeGeometry args={[10.5, 2.2]} />
        <meshPhysicalMaterial
          color="#C7967E"
          roughness={0.08}
          metalness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.06}
          reflectivity={0.9}
        />
      </mesh>

      {/* Sculptural Monolith Pedestals Beyond the Colonnade */}
      <mesh position={[-3.1, 0.75, -8.5]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.44, 1.5, 28]} />
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.82} />
      </mesh>
      <mesh position={[3.2, 1.05, -9.2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.45, 0.52, 2.1, 28]} />
        <meshStandardMaterial color={PALETTE.travertine} roughness={0.72} />
      </mesh>
    </group>
  );
}
