export default function Lighting() {
  const positions = [
    [-5, 5.6, -5], [5, 5.6, -5], [0, 5.6, -5],
    [-5, 5.6,  2], [ 5, 5.6,  2], [0, 5.6,  2],
  ];

  return (
    <>
      <ambientLight color={0xfff8f0} intensity={0.55} />
      <hemisphereLight color={0x3a3530} groundColor={0x1a1510} intensity={0.6} />

      {positions.map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <pointLight color={0xffe8c0} intensity={1.1} distance={18} />
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.06, 0.04, 0.1, 8]} />
            <meshStandardMaterial color={0x0a0a0a} roughness={0.3} metalness={0.9} />
          </mesh>
          <mesh position={[0, -0.09, 0]}>
            <sphereGeometry args={[0.03, 6, 4]} />
            <meshBasicMaterial color={0xffeccc} />
          </mesh>
        </group>
      ))}
    </>
  );
}
