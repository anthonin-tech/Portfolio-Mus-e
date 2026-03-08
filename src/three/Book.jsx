import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Book({ onOpen }) {
  const groupRef = useRef();
  const glowRef  = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.position.y = 1.08 + Math.sin(t * 0.9) * 0.022;
      groupRef.current.rotation.y = Math.sin(t * 0.28) * 0.10;
    }
    if (glowRef.current) {
      const pulse = 0.5 + Math.sin(t * 1.8) * 0.2;
      glowRef.current.intensity = hovered ? pulse * 4 : pulse * 1.5;
    }
  });

  return (
    <group position={[0, 0, 1.5]}>

      {/* ── SOCLE ── */}
      {/* Base large */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[0.5, 0.6, 0.10, 32]} />
        <meshStandardMaterial color={0x1a1208} roughness={0.12} metalness={0.92}
          emissive={0xc9a84c} emissiveIntensity={0.06} />
      </mesh>

      {/* Tige */}
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.065, 0.085, 0.72, 16]} />
        <meshStandardMaterial color={0x0e0c06} roughness={0.08} metalness={0.96}
          emissive={0xc9a84c} emissiveIntensity={0.10} />
      </mesh>

      {/* Plateau incliné */}
      <mesh position={[0, 0.86, 0]} rotation-x={-0.20}>
        <boxGeometry args={[0.72, 0.04, 0.55]} />
        <meshStandardMaterial color={0x1c1408} roughness={0.10} metalness={0.92}
          emissive={0xc9a84c} emissiveIntensity={0.12} />
      </mesh>

      {/* Baguette retenue */}
      <mesh position={[0, 0.70, 0.22]} rotation-x={-0.20}>
        <boxGeometry args={[0.65, 0.045, 0.045]} />
        <meshStandardMaterial color={0xc9a84c} roughness={0.1} metalness={0.6}
          emissive={0xc9a84c} emissiveIntensity={0.45} />
      </mesh>

      {/* Anneau déco doré bas */}
      <mesh position={[0, 0.06, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.48, 0.011, 8, 48]} />
        <meshStandardMaterial color={0xc9a84c} roughness={0.08} metalness={0.9}
          emissive={0xc9a84c} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0.12, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.35, 0.007, 8, 48]} />
        <meshStandardMaterial color={0xe8c46a} roughness={0.08} metalness={0.9}
          emissive={0xe8c46a} emissiveIntensity={0.4} />
      </mesh>

      {/* ── LIVRE FLOTTANT ── */}
      <group ref={groupRef} position={[0, 0.04, 0]}>

        {/* Corps */}
        <mesh
          castShadow
          onClick={onOpen}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <boxGeometry args={[0.50, 0.66, 0.09]} />
          <meshStandardMaterial
            color={hovered ? 0x1e1608 : 0x140e04}
            roughness={0.18} metalness={0.35}
            emissive={0xc9a84c}
            emissiveIntensity={hovered ? 0.18 : 0.04}
          />
        </mesh>

        {/* Tranche (spine) */}
        <mesh position={[-0.258, 0, 0]}>
          <boxGeometry args={[0.012, 0.66, 0.09]} />
          <meshStandardMaterial color={0xc9a84c} roughness={0.08} metalness={0.7}
            emissive={0xc9a84c} emissiveIntensity={0.5} />
        </mesh>

        {/* Décor couverture — lignes dorées */}
        <mesh position={[0, 0.25, 0.048]}>
          <boxGeometry args={[0.36, 0.004, 0.002]} />
          <meshStandardMaterial color={0xc9a84c} emissive={0xc9a84c} emissiveIntensity={0.9} />
        </mesh>
        <mesh position={[0, 0.22, 0.048]}>
          <boxGeometry args={[0.26, 0.002, 0.002]} />
          <meshStandardMaterial color={0xe8c46a} emissive={0xe8c46a} emissiveIntensity={0.7} />
        </mesh>
        <mesh position={[0, -0.23, 0.048]}>
          <boxGeometry args={[0.36, 0.004, 0.002]} />
          <meshStandardMaterial color={0xc9a84c} emissive={0xc9a84c} emissiveIntensity={0.9} />
        </mesh>

        {/* Ornement central doré */}
        <mesh position={[0, 0.02, 0.049]} rotation-z={Math.PI / 4}>
          <boxGeometry args={[0.10, 0.10, 0.002]} />
          <meshStandardMaterial color={0xc9a84c} roughness={0.1} metalness={0.8}
            emissive={0xc9a84c} emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0, 0.02, 0.049]}>
          <boxGeometry args={[0.10, 0.10, 0.002]} />
          <meshStandardMaterial color={0xc9a84c} roughness={0.1} metalness={0.8}
            emissive={0xc9a84c} emissiveIntensity={0.3} />
        </mesh>

        {/* Pages (tranche droite) */}
        <mesh position={[0.252, 0, 0]}>
          <boxGeometry args={[0.013, 0.645, 0.082]} />
          <meshStandardMaterial color={0xf5f0e8} roughness={1} metalness={0} />
        </mesh>
      </group>

      {/* Lumière chaude dorée sous le livre */}
      <pointLight
        ref={glowRef}
        position={[0, 0.8, 0]}
        color={0xffd080}
        intensity={1.5}
        distance={4.5}
      />
      <pointLight
        position={[0, 0.3, 0]}
        color={0xc9a84c}
        intensity={0.6}
        distance={3}
      />
    </group>
  );
}
