import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CHAPTERS } from '@/constants/chapters';
import { clamp, damp } from '@/utils/math';

export function CameraRig({ progressRef, isMobile }) {
  const { camera, pointer } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(...CHAPTERS[0].lookAt));

  const { posCurve, lookCurve } = useMemo(() => {
    const posPoints = CHAPTERS.map((ch) => {
      const [x, y, z] = ch.cameraPos;
      // Pull camera slightly further back on mobile so arches and living room fit naturally
      return new THREE.Vector3(x, isMobile ? y + 0.15 : y, isMobile ? z + 1.55 : z);
    });
    const lookPoints = CHAPTERS.map((ch) => new THREE.Vector3(...ch.lookAt));

    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.45),
    };
  }, [isMobile]);

  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const t = clamp(progressRef.current, 0, 1);

    posCurve.getPointAt(t, desiredPos);
    lookCurve.getPointAt(t, desiredLook);

    const parallaxX = isMobile ? 0 : pointer.x * 0.28;
    const parallaxY = isMobile ? 0 : pointer.y * 0.14;

    camera.position.x = damp(camera.position.x, desiredPos.x + parallaxX, 4.2, delta);
    camera.position.y = damp(camera.position.y, desiredPos.y + parallaxY, 4.2, delta);
    camera.position.z = damp(camera.position.z, desiredPos.z, 4.2, delta);

    targetLookAt.current.x = damp(targetLookAt.current.x, desiredLook.x, 4.5, delta);
    targetLookAt.current.y = damp(targetLookAt.current.y, desiredLook.y, 4.5, delta);
    targetLookAt.current.z = damp(targetLookAt.current.z, desiredLook.z, 4.5, delta);

    camera.lookAt(targetLookAt.current);
  });

  return null;
}
