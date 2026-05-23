import { Torus } from '@react-three/drei'

export default function Rings() {
    return (
        <group>
            <Torus args={[2, 0.03, 16, 100]} rotation={[1, 0, 0]}>
                <meshStandardMaterial color="#00f5d4" />
            </Torus>

            <Torus args={[3, 0.03, 16, 100]} rotation={[0, 1, 0]}>
                <meshStandardMaterial color="#8b5cf6" />
            </Torus>
        </group>
    )
}