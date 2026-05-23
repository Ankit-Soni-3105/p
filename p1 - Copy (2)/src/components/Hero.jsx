import { Canvas } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import Blob from './three/Blob'
import { motion } from 'framer-motion'

export default function Hero() {
    return (
        <section className="min-h-screen relative flex items-center px-6">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center w-full">
                <div className="z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 80 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-5xl md:text-7xl font-black leading-tight"
                    >
                        Building <span className="text-gradient">Future</span>
                        <br />
                        Web Experiences.
                    </motion.h1>

                    <p className="mt-8 text-gray-400 text-lg max-w-xl leading-relaxed">
                        Full Stack Developer crafting immersive,
                        animated and scalable digital products.
                    </p>

                    <div className="flex gap-5 mt-10">
                        <button className="px-8 py-4 rounded-full bg-violet-600 glow hover:scale-105 transition-all duration-300">
                            Hire Me
                        </button>

                        <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300">
                            Projects
                        </button>
                    </div>
                </div>

                <div className="h-[500px]">
                    <Canvas>
                        <ambientLight intensity={1.5} />
                        <Float speed={3} rotationIntensity={2}>
                            <Blob />
                        </Float>
                    </Canvas>
                </div>
            </div>
        </section>
    )
}