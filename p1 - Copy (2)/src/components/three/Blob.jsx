import { MeshDistortMaterial, Sphere } from '@react-three/drei'

export default function Blob() {
  return (
    <Sphere args={[1.5, 200, 200]} scale={2.4}>
      <MeshDistortMaterial
        color="#8b5cf6"
        distort={0.5}
        speed={3}
        roughness={0}
      />
    </Sphere>
  )
}