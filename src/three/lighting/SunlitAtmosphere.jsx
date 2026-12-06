import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import { PALETTE } from '@/constants/palette';

export function SunlitAtmosphere() {
  return (
    <>
      <color attach="background" args={[PALETTE.apricotMist]} />
      <fog attach="fog" args={[PALETTE.apricotMist, 11, 24]} />

      {/* Warm Ambient & Hemisphere Bounce */}
      <ambientLight intensity={0.42} color={PALETTE.peachSoft} />
      <hemisphereLight
        args={[PALETTE.peachGlow, PALETTE.terracottaWarm, 0.72]}
        position={[0, 8, 0]}
      />

      {/* Golden-Hour Key Sun Streaming Through the Architectural Arches */}
      <directionalLight
        position={[4.2, 6.2, -9.5]}
        intensity={2.7}
        color="#FFE0C8"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0004}
      />

      {/* Soft Front-Right Warm Fill for Sculpted Furniture Relief */}
      <directionalLight
        position={[-5.5, 3.8, 6.5]}
        intensity={0.65}
        color={PALETTE.peachSoft}
      />

      {/* Procedural Warm Architectural Reflection Environment (Zero External HDRI Dependencies) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFD7BE"
            scale={[10, 5, 1]}
            position={[0, 4, -6]}
          />
          <Lightformer
            form="circle"
            intensity={1.6}
            color={PALETTE.terracottaWarm}
            scale={[4, 4, 1]}
            position={[-6, 2, 2]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color={PALETTE.linen}
            scale={[8, 4, 1]}
            position={[5, 3, 4]}
          />
        </group>
      </Environment>

      {/* Subtle Floating Sunlit Dust Motes */}
      <Sparkles
        count={42}
        scale={[7.5, 3.6, 5.5]}
        position={[0, 2.0, -0.5]}
        size={1.6}
        speed={0.22}
        opacity={0.42}
        color={PALETTE.peachGlow}
      />
    </>
  );
}
