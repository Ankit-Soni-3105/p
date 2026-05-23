import { Send } from 'lucide-react'

export default function Contact() {
    return (
        <section id="contact" className="py-32 px-6">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl font-bold mb-20 text-gradient text-center">
                    Contact Me
                </h2>

                <form className="space-y-8 p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full p-5 rounded-2xl bg-black/30 border border-white/10 outline-none"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full p-5 rounded-2xl bg-black/30 border border-white/10 outline-none"
                    />

                    <textarea
                        rows="6"
                        placeholder="Tell me about your project"
                        className="w-full p-5 rounded-2xl bg-black/30 border border-white/10 outline-none"
                    />

                    <button className="w-full py-5 rounded-2xl bg-violet-600 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 glow">
                        Send Message
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </section>
    )
}