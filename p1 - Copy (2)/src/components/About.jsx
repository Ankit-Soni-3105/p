import { motion } from 'framer-motion'

export default function About() {
    return (
        <section id="about" className="py-32 px-6">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-bold mb-20 text-gradient">
                    About Me
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((item) => (
                        <motion.div
                            whileHover={{ y: -15 }}
                            key={item}
                            className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl"
                        >
                            <h3 className="text-2xl font-bold mb-4">
                                Creative Developer
                            </h3>

                            <p className="text-gray-400 leading-relaxed">
                                Creating immersive modern web applications
                                with smooth animations and premium UI.
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}