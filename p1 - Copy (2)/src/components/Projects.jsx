import { motion } from 'framer-motion'

const projects = [1, 2, 3]

export default function Projects() {
    return (
        <section id="projects" className="py-32 px-6">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-bold mb-20 text-gradient">
                    Projects
                </h2>

                <div className="grid lg:grid-cols-3 gap-10">
                    {projects.map((project) => (
                        <motion.div
                            whileHover={{ scale: 1.04 }}
                            key={project}
                            className="rounded-3xl overflow-hidden bg-white/5 border border-white/10"
                        >
                            <div className="h-60 bg-gradient-to-r from-violet-500 to-cyan-500" />

                            <div className="p-8">
                                <h3 className="text-2xl font-bold mb-4">
                                    AI Platform
                                </h3>

                                <p className="text-gray-400">
                                    Premium MERN Stack application with AI features.
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}