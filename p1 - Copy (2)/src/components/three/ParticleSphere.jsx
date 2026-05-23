import { Points, PointMaterial } from '@react-three/drei'
import { useMemo } from 'react'
import * as random from 'maath/random/dist/maath-random.esm'

export default function ParticleSphere() {
    const sphere = useMemo(
        () => random.inSphere(new Float32Array(5000), { radius: 1.5 }),
        []
    )

    return (
        <Points positions={sphere} stride={3}>
            <PointMaterial transparent color="#ffffff" size={0.01} />
        </Points>
    )
}