import { Canvas } from '@react-three/fiber'
import Rings from './three/Rings'

export default function Tech() {
    return (
        <section id="tech" className="py-32 px-6">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-5xl font-bold mb-10 text-gradient">
                        Tech Stack
                    </h2>

                    <div className="flex flex-wrap gap-4">
                        {[
                            'React',
                            'Node',
                            'MongoDB',
                            'GSAP',
                            'ThreeJS',
                            'Tailwind',
                        ].map((item) => (
                            <div
                                key={item}
                                className="px-6 py-3 rounded-full bg-white/5 border border-white/10"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="h-[400px]">
                    <Canvas>
                        <ambientLight intensity={1.5} />
                        <Rings />
                    </Canvas>
                </div>
            </div>
        </section>
    )
}