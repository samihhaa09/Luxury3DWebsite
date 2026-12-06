import { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { PALETTE } from '@/constants/palette';

export function LoungeChair({ position = [2.35, 0, 0.48], rotation = [0, -0.68, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Walnut Cross Base */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.36, 0.24, 24]} />
        <meshStandardMaterial color={PALETTE.walnut} roughness={0.58} />
      </mesh>

      {/* Terracotta Velvet Seat Drum */}
      <mesh position={[0, 0.34, 0.02]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.4, 0.24, 32]} />
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.86} />
      </mesh>

      {/* Sculpted Curved Velvet Back Shell */}
      <RoundedBox
        args={[0.78, 0.48, 0.22]}
        radius={0.1}
        smoothness={5}
        position={[0, 0.56, -0.28]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.86} />
      </RoundedBox>
    </group>
  );
}

export function ArchedFloorLamp({ position = [-2.35, 0, -0.55] }) {
  const stemGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.08, 0),
      new THREE.Vector3(0, 1.55, 0),
      new THREE.Vector3(0.22, 2.15, 0.08),
      new THREE.Vector3(0.65, 2.28, 0.22),
      new THREE.Vector3(0.86, 2.02, 0.3),
    ]);
    return new THREE.TubeGeometry(curve, 40, 0.018, 12, false);
  }, []);

  return (
    <group position={position}>
      {/* Travertine Heavy Base */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.1, 28]} />
        <meshStandardMaterial color={PALETTE.travertine} roughness={0.55} />
      </mesh>

      {/* Brushed Brass Curved Stem */}
      <mesh geometry={stemGeometry} castShadow>
        <meshStandardMaterial color={PALETTE.brass} metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Warm Alabaster Linen Shade */}
      <mesh position={[0.86, 1.9, 0.3]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 0.28, 28, 1, false]} />
        <meshStandardMaterial
          color={PALETTE.apricotMist}
          emissive={PALETTE.peachGlow}
          emissiveIntensity={0.65}
          roughness={0.65}
        />
      </mesh>

      <pointLight
        position={[0.86, 1.78, 0.3]}
        color={PALETTE.peachGlow}
        intensity={2.1}
        distance={5.5}
        decay={2}
      />
    </group>
  );
}
