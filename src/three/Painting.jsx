import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { makeArtTex } from "./textures";
import { PROJECTS } from "../data/projects";

const PW = 2.5, PH = 1.9, FT = 0.055;

export default function Painting({ pos, rotY, projIdx, isNear, isOpen }) {
  const proj     = PROJECTS[projIdx];
  const groupRef = useRef();
  const frameRef = useRef([]);
  const spotRef  = useRef();
  const baseY    = pos[1];

  const artTex = useMemo(() => makeArtTex(proj, projIdx), [proj, projIdx]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + projIdx * 1.4;
    if (groupRef.current) {
      groupRef.current.position.y = baseY + Math.sin(t * 0.4) * 0.006;
    }
    if (spotRef.current) {
      const target = isNear && !isOpen ? 18.0 : 10.0;
      spotRef.current.intensity += (target - spotRef.current.intensity) * 0.07;
    }
    frameRef.current.forEach(m => {
      if (!m) return;
      const target = isNear && !isOpen
        ? new THREE.Color(0.45, 0.32, 0.04)
        : new THREE.Color(0, 0, 0);
      m.material.emissive.lerp(target, 0.08);
    });
  });

  const fw = [Math.sin(rotY), 0, Math.cos(rotY)];
  const lampPos = [
    pos[0] + fw[0] * 0.19,
    pos[1] + PH / 2 + FT + 0.005,
    pos[2] + fw[2] * 0.19,
  ];

  return (
    <>
      <group ref={groupRef} position={pos} rotation-y={rotY}>
        <mesh position-z={0.016}>
          <planeGeometry args={[PW, PH]} />
          <meshStandardMaterial map={artTex} roughness={0.55} />
        </mesh>

        <mesh position-z={-0.003}>
          <planeGeometry args={[PW + FT * 2 + 0.08, PH + FT * 2 + 0.08]} />
          <meshStandardMaterial color={0x030303} roughness={1} />
        </mesh>

        {[
          { s: [PW + FT * 2, FT, FT * 0.6], p: [0,        PH / 2 + FT / 2, 0.01] },
          { s: [PW + FT * 2, FT, FT * 0.6], p: [0,       -PH / 2 - FT / 2, 0.01] },
          { s: [FT, PH + FT * 2, FT * 0.6], p: [-PW / 2 - FT / 2, 0,       0.01] },
          { s: [FT, PH + FT * 2, FT * 0.6], p: [ PW / 2 + FT / 2, 0,       0.01] },
        ].map(({ s, p }, i) => (
          <mesh key={i} position={p} ref={el => frameRef.current[i] = el}>
            <boxGeometry args={s} />
            <meshStandardMaterial
              color={0xa07830} roughness={0.2} metalness={0.88}
              emissive={new THREE.Color(0, 0, 0)}
            />
          </mesh>
        ))}

        <mesh position={[0, PH / 2 + FT + 0.10, 0.01]}>
          <boxGeometry args={[PW * 0.72, 0.06, 0.04]} />
          <meshStandardMaterial color={0xb8922a} roughness={0.18} metalness={0.92} />
        </mesh>
        {[-PW * 0.22, PW * 0.22].map((ox, i) => (
          <group key={i} position={[ox, PH / 2 + FT + 0.10, 0.10]}>
            <mesh>
              <cylinderGeometry args={[0.01, 0.01, 0.10, 6]} />
              <meshStandardMaterial color={0xb8922a} roughness={0.18} metalness={0.92} />
            </mesh>
            <mesh position={[0, -0.09, 0]}>
              <sphereGeometry args={[0.014, 5, 4]} />
              <meshBasicMaterial color={0xfff2c0} />
            </mesh>
          </group>
        ))}
      </group>

      <spotLight
        ref={spotRef}
        position={lampPos}
        target-position={pos}
        color={0xffeaaa}
        intensity={10}
        distance={7}
        angle={Math.PI / 7}
        penumbra={0.45}
        decay={1.8}
      />
    </>
  );
}
