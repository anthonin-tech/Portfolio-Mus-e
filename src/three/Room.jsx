import { useMemo } from "react";
import * as THREE from "three";
import { makeMarbleTex, makeWallTex } from "../three/textures";

const RW = 22, RH = 5.8, RD = 17, HW = RW / 2, HD = RD / 2;

export default function Room() {
  const floorTex = useMemo(() => makeMarbleTex(), []);
  const wallTex  = useMemo(() => {
    const t = makeWallTex();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 1.5);
    return t;
  }, []);

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[RW, RD]} />
        <meshStandardMaterial map={floorTex} roughness={0.12} metalness={0.35} />
      </mesh>

      <mesh rotation-x={Math.PI / 2} position={[0, RH, 0]}>
        <planeGeometry args={[RW, RD]} />
        <meshStandardMaterial color={0x1e1c1a} roughness={1} />
      </mesh>

      <mesh position={[0, RH / 2, -HD]} receiveShadow>
        <planeGeometry args={[RW, RH]} />
        <meshStandardMaterial map={wallTex} color={0x2a2826} roughness={0.92} />
      </mesh>

      <mesh position={[0, RH / 2, HD]} rotation-y={Math.PI}>
        <planeGeometry args={[RW, RH]} />
        <meshStandardMaterial map={wallTex} color={0x2a2826} roughness={0.92} />
      </mesh>

      <mesh position={[-HW, RH / 2, 0]} rotation-y={Math.PI / 2}>
        <planeGeometry args={[RD, RH]} />
        <meshStandardMaterial map={wallTex} color={0x2a2826} roughness={0.92} />
      </mesh>

      <mesh position={[HW, RH / 2, 0]} rotation-y={-Math.PI / 2}>
        <planeGeometry args={[RD, RH]} />
        <meshStandardMaterial map={wallTex} color={0x2a2826} roughness={0.92} />
      </mesh>

      {/* Plinthes dorées */}
      {[
        [0,           0.04, -HD + 0.012, RW + 0.02, 0.08, 0.02],
        [0,           0.04,  HD - 0.012, RW + 0.02, 0.08, 0.02],
        [-HW + 0.012, 0.04, 0,           0.02, 0.08, RD + 0.02],
        [ HW - 0.012, 0.04, 0,           0.02, 0.08, RD + 0.02],
      ].map(([x, y, z, w, h, d], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color={0xb8963a} roughness={0.22} metalness={0.9} />
        </mesh>
      ))}
    </group>
  );
}
