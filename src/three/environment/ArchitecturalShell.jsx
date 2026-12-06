import { useMemo } from 'react';
import * as THREE from 'three';
import { PALETTE } from '@/constants/palette';

/**
 * Generates an extruded architectural wall pierced by evenly spaced
 * semi-circular Roman/Mediterranean arches.
 */
function createColonnadeGeometry({
  width = 12,
  height = 5.2,
  depth = 0.42,
  archCount = 3,
  archWidth = 2.15,
  archSpringHeight = 2.45,
  spacing = 0.72,
}) {
  const shape = new THREE.Shape();
  const halfW = width / 2;

  shape.moveTo(-halfW, 0);
  shape.lineTo(halfW, 0);
  shape.lineTo(halfW, height);
  shape.lineTo(-halfW, height);
  shape.closePath();

  const totalSpan = archCount * archWidth + (archCount - 1) * spacing;
  const startX = -totalSpan / 2;
  const radius = archWidth / 2;

  for (let i = 0; i < archCount; i++) {
    const cx = startX + radius + i * (archWidth + spacing);
    const hole = new THREE.Path();
    hole.moveTo(cx - radius, 0);
    hole.lineTo(cx - radius, archSpringHeight);
    hole.absarc(cx, archSpringHeight, radius, Math.PI, 0, true);
    hole.lineTo(cx + radius, 0);
    hole.closePath();
    shape.holes.push(hole);
  }

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 4,
    curveSegments: 36,
  });

  geometry.translate(0, 0, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Generates a single tall arched feature wall / niche frame.
 */
function createSingleArchFrameGeometry({
  width = 3.2,
  height = 4.6,
  depth = 0.3,
  archWidth = 1.65,
  archSpringHeight = 2.15,
}) {
  const shape = new THREE.Shape();
  const halfW = width / 2;
  shape.moveTo(-halfW, 0);
  shape.lineTo(halfW, 0);
  shape.lineTo(halfW, height);
  shape.lineTo(-halfW, height);
  shape.closePath();

  const radius = archWidth / 2;
  const hole = new THREE.Path();
  hole.moveTo(-radius, 0.35);
  hole.lineTo(-radius, archSpringHeight);
  hole.absarc(0, archSpringHeight, radius, Math.PI, 0, true);
  hole.lineTo(radius, 0.35);
  hole.closePath();
  shape.holes.push(hole);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 32,
  });
  geometry.translate(0, 0, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

export function ArchitecturalShell() {
  const colonnadeGeometry = useMemo(() => createColonnadeGeometry({}), []);
  const nicheFrameGeometry = useMemo(() => createSingleArchFrameGeometry({}), []);

  return (
    <group>
      {/* Travertine Main Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1]} receiveShadow>
        <planeGeometry args={[20, 16]} />
        <meshStandardMaterial
          color={PALETTE.travertine}
          roughness={0.62}
          metalness={0.04}
        />
      </mesh>

      {/* Recessed Brass Floor Inlay Frame */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, -0.2]} receiveShadow>
        <ringGeometry args={[3.45, 3.49, 64]} />
        <meshStandardMaterial
          color={PALETTE.brass}
          roughness={0.28}
          metalness={0.85}
        />
      </mesh>

      {/* Grand Terracotta Plaster Arch Colonnade */}
      <mesh
        geometry={colonnadeGeometry}
        position={[0, 0, -3.55]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={PALETTE.terracottaWarm}
          roughness={0.78}
          metalness={0.02}
        />
      </mesh>

      {/* Stepped Travertine Threshold under the Colonnade */}
      <mesh position={[0, 0.08, -3.65]} receiveShadow castShadow>
        <boxGeometry args={[11.6, 0.16, 1.35]} />
        <meshStandardMaterial
          color={PALETTE.plaster}
          roughness={0.68}
          metalness={0.03}
        />
      </mesh>

      {/* Left Venetian Peach Plaster Wall with Sculpted Arch Niche */}
      <group position={[-5.4, 0, -0.35]} rotation={[0, Math.PI / 2, 0]}>
        <mesh geometry={nicheFrameGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            color={PALETTE.peachSoft}
            roughness={0.82}
            metalness={0.02}
          />
        </mesh>
        {/* Recessed Deep Terracotta Niche Backing */}
        <mesh position={[0, 2.0, -0.22]} receiveShadow>
          <planeGeometry args={[2.1, 3.6]} />
          <meshStandardMaterial
            color={PALETTE.terracottaDeep}
            roughness={0.85}
          />
        </mesh>
        {/* Warm Niche Accent Strip Light */}
        <pointLight
          position={[0, 2.85, 0.05]}
          color={PALETTE.peachGlow}
          intensity={1.6}
          distance={4.5}
          decay={2}
        />
      </group>

      {/* Right Sunlit Plaster Wall */}
      <mesh
        position={[5.4, 2.6, -0.35]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[8.4, 5.2]} />
        <meshStandardMaterial
          color={PALETTE.linen}
          roughness={0.84}
          metalness={0.02}
        />
      </mesh>

      {/* Overhead Architectural Timber & Plaster Pergola Beams */}
      <group position={[0, 4.95, -0.4]}>
        {[-2.4, -1.2, 0, 1.2, 2.4].map((zOffset) => (
          <mesh key={zOffset} position={[0, 0, zOffset]} castShadow receiveShadow>
            <boxGeometry args={[11.2, 0.24, 0.22]} />
            <meshStandardMaterial
              color={PALETTE.walnut}
              roughness={0.72}
              metalness={0.05}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
