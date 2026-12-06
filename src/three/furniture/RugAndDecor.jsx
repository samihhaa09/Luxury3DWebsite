import { RoundedBox } from '@react-three/drei';
import { PALETTE } from '@/constants/palette';

export function RugAndDecor() {
  return (
    <group>
      {/* Hand-Tufted Wool Area Rug */}
      <RoundedBox
        args={[5.2, 0.026, 3.6]}
        radius={0.012}
        smoothness={3}
        position={[0.15, 0.013, 0.25]}
        receiveShadow
      >
        <meshStandardMaterial color={PALETTE.plaster} roughness={0.96} />
      </RoundedBox>

      {/* Subtle Terracotta Woven Rug Border */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.15, 0.027, 0.25]} receiveShadow>
        <planeGeometry args={[4.75, 3.15]} />
        <meshStandardMaterial color={PALETTE.linen} roughness={0.95} />
      </mesh>

      {/* Sculptural Olive Tree Planter (Right Foreground/Midground) */}
      <group position={[3.35, 0, -1.65]}>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.32, 0.24, 0.72, 28]} />
          <meshStandardMaterial color={PALETTE.terracottaWarm} roughness={0.82} />
        </mesh>
        {/* Trunk */}
        <mesh position={[0, 1.15, 0]} rotation={[0.04, 0, -0.05]} castShadow>
          <cylinderGeometry args={[0.035, 0.055, 1.1, 12]} />
          <meshStandardMaterial color={PALETTE.walnut} roughness={0.9} />
        </mesh>
        {/* Stylized Sculptural Olive Canopy Clusters */}
        {[
          [0.08, 1.75, 0.04, 0.42],
          [-0.22, 1.58, 0.14, 0.32],
          [0.24, 1.55, -0.14, 0.3],
          [-0.05, 1.92, -0.1, 0.28],
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]} castShadow>
            <icosahedronGeometry args={[r, 2]} />
            <meshStandardMaterial color={PALETTE.sageOlive} roughness={0.88} />
          </mesh>
        ))}
      </group>

      {/* Minimalist Framed Bas-Relief Art on Right Wall */}
      <group position={[5.32, 2.05, -0.4]} rotation={[0, -Math.PI / 2, 0]}>
        <RoundedBox args={[1.65, 2.05, 0.06]} radius={0.015} castShadow receiveShadow>
          <meshStandardMaterial color={PALETTE.walnut} roughness={0.6} />
        </RoundedBox>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.48, 1.88]} />
          <meshStandardMaterial color={PALETTE.apricotMist} roughness={0.88} />
        </mesh>
        <mesh position={[0, -0.1, 0.05]}>
          <circleGeometry args={[0.42, 36]} />
          <meshStandardMaterial color={PALETTE.terracotta} roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
