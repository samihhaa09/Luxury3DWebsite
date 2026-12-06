import { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { PALETTE } from '@/constants/palette';

function createAmphoraGeometry() {
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.08, 0.0),
    new THREE.Vector2(0.14, 0.12),
    new THREE.Vector2(0.15, 0.24),
    new THREE.Vector2(0.09, 0.36),
    new THREE.Vector2(0.06, 0.43),
    new THREE.Vector2(0.085, 0.47),
    new THREE.Vector2(0.068, 0.47),
    new THREE.Vector2(0.045, 0.41),
  ];
  const geom = new THREE.LatheGeometry(points, 32);
  geom.computeVertexNormals();
  return geom;
}

export function SculpturalTable({ position = [0.1, 0, 0.65] }) {
  const vaseGeometry = useMemo(() => createAmphoraGeometry(), []);

  return (
    <group position={position}>
      {/* Dual Travertine Drum Pedestals */}
      <mesh position={[-0.45, 0.17, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.26, 0.34, 32]} />
        <meshStandardMaterial color={PALETTE.travertine} roughness={0.62} />
      </mesh>
      <mesh position={[0.45, 0.17, 0.05]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.34, 32]} />
        <meshStandardMaterial color={PALETTE.travertine} roughness={0.62} />
      </mesh>

      {/* Beveled Travertine Oval/Rounded Slab Top */}
      <RoundedBox
        args={[1.62, 0.075, 0.88]}
        radius={0.036}
        smoothness={5}
        position={[0, 0.37, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={PALETTE.plaster}
          roughness={0.54}
          metalness={0.04}
        />
      </RoundedBox>

      {/* Hand-Thrown Terracotta Amphora */}
      <mesh
        geometry={vaseGeometry}
        position={[-0.36, 0.408, -0.05]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={PALETTE.terracotta}
          roughness={0.78}
          metalness={0.03}
        />
      </mesh>

      {/* Stacked Architectural Art Monographs */}
      <group position={[0.32, 0.408, 0.06]} rotation={[0, -0.22, 0]}>
        <RoundedBox args={[0.38, 0.042, 0.29]} radius={0.008} position={[0, 0.021, 0]} castShadow>
          <meshStandardMaterial color={PALETTE.espresso} roughness={0.7} />
        </RoundedBox>
        <RoundedBox args={[0.34, 0.036, 0.25]} radius={0.008} position={[0.01, 0.06, -0.01]} castShadow>
          <meshStandardMaterial color={PALETTE.peachSoft} roughness={0.75} />
        </RoundedBox>
      </group>

      {/* Brushed Brass Tray & Amber Candle Vessel */}
      <group position={[0.04, 0.41, 0.14]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.14, 0.13, 0.016, 28]} />
          <meshStandardMaterial color={PALETTE.brass} metalness={0.86} roughness={0.26} />
        </mesh>
        <mesh position={[0, 0.045, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.075, 24]} />
          <meshStandardMaterial
            color={PALETTE.peachGlow}
            emissive={PALETTE.peachGlow}
            emissiveIntensity={0.35}
            roughness={0.35}
          />
        </mesh>
      </group>
    </group>
  );
}
