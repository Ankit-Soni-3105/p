export default function Journey() {
    return (
        <section className="py-32 px-6">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-5xl font-bold mb-20 text-gradient">
                    Journey
                </h2>

                <div className="space-y-10 border-l border-white/20 pl-10">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="relative">
                            <div className="absolute -left-[49px] top-2 w-5 h-5 rounded-full bg-violet-500" />

                            <h3 className="text-2xl font-bold">
                                Full Stack Developer
                            </h3>

                            <p className="text-gray-400 mt-3">
                                Working on advanced MERN Stack applications.
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}