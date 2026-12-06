import { RoundedBox } from '@react-three/drei';
import { PALETTE } from '@/constants/palette';

export function LuxurySofa({ position = [0, 0, -0.75] }) {
  return (
    <group position={position}>
      {/* Walnut Architectural Plinth Base */}
      <RoundedBox
        args={[3.6, 0.16, 1.18]}
        radius={0.04}
        smoothness={4}
        position={[0, 0.12, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={PALETTE.walnut}
          roughness={0.55}
          metalness={0.08}
        />
      </RoundedBox>

      {/* Recessed Shadow Feet */}
      {[
        [-1.55, 0.04, 0.42],
        [1.55, 0.04, 0.42],
        [-1.55, 0.04, -0.42],
        [1.55, 0.04, -0.42],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.035, 0.08, 16]} />
          <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.25} />
        </mesh>
      ))}

      {/* Three Plush Bouclé Seat Cushions */}
      {[-1.12, 0, 1.12].map((xOffset, idx) => (
        <RoundedBox
          key={idx}
          args={[1.08, 0.28, 1.02]}
          radius={0.09}
          smoothness={5}
          position={[xOffset, 0.34, 0.04]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={PALETTE.boucle}
            roughness={0.94}
            metalness={0.01}
          />
        </RoundedBox>
      ))}

      {/* Sculpted Curved Backrest */}
      <RoundedBox
        args={[3.48, 0.58, 0.32]}
        radius={0.13}
        smoothness={5}
        position={[0, 0.62, -0.42]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={PALETTE.boucle}
          roughness={0.94}
          metalness={0.01}
        />
      </RoundedBox>

      {/* Rolled Architectural Armrests */}
      {[-1.66, 1.66].map((xSide, idx) => (
        <RoundedBox
          key={idx}
          args={[0.28, 0.46, 1.08]}
          radius={0.12}
          smoothness={5}
          position={[xSide, 0.45, -0.02]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={PALETTE.boucle}
            roughness={0.94}
            metalness={0.01}
          />
        </RoundedBox>
      ))}

      {/* Terracotta & Peach Accent Throw Pillows */}
      <RoundedBox
        args={[0.42, 0.36, 0.14]}
        radius={0.06}
        smoothness={4}
        position={[-1.25, 0.62, -0.18]}
        rotation={[-0.22, 0.28, -0.08]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.88} />
      </RoundedBox>
      <RoundedBox
        args={[0.38, 0.34, 0.13]}
        radius={0.06}
        smoothness={4}
        position={[-0.95, 0.59, -0.14]}
        rotation={[-0.18, 0.12, 0.06]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.peachGlow} roughness={0.82} />
      </RoundedBox>
      <RoundedBox
        args={[0.42, 0.36, 0.14]}
        radius={0.06}
        smoothness={4}
        position={[1.24, 0.62, -0.18]}
        rotation={[-0.22, -0.28, 0.08]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.terracottaDeep} roughness={0.88} />
      </RoundedBox>
    </group>
  );
}
