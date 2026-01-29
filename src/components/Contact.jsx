import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Download } from "lucide-react";

export default function Contact() {
    return (
        <footer id="contact" className="py-20 bg-dark-purple border-t border-white/5 relative overflow-hidden">

            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">Let's <span className="text-neon-purple">Connect</span></h2>
                    <p className="text-gray-400 mb-12 text-lg">
                        I'm currently opening for new opportunities. Whether you have a question regarding my projects or just want to say hi, feel free to reach out!
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center mb-16 px-4">
                        <a
                            href="mailto:anubhav.raj.aiml.2022@mitmeerut.ac.in"
                            className="flex items-center justify-center gap-3 px-6 py-4 glass-card rounded-xl hover:bg-white/10 transition-colors group w-full md:w-auto"
                        >
                            <Mail className="group-hover:text-neon-purple transition-colors" />
                            <span className="text-sm md:text-base">anubhav.raj.aiml.2022@mitmeerut.ac.in</span>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/anubhav-raj-537915258/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 px-6 py-4 glass-card rounded-xl hover:bg-white/10 transition-colors group w-full md:w-auto"
                        >
                            <Linkedin className="group-hover:text-blue-500 transition-colors" />
                            <span className="text-sm md:text-base">LinkedIn</span>
                        </a>

                        <a
                            href="https://github.com/anubhavyadav11"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 px-6 py-4 glass-card rounded-xl hover:bg-white/10 transition-colors group w-full md:w-auto"
                        >
                            <Github className="group-hover:text-white transition-colors" />
                            <span className="text-sm md:text-base">GitHub</span>
                        </a>
                    </div>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <a
                            href="#"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-purple text-white rounded-full font-bold text-lg shadow-[0_0_20px_rgba(118,52,212,0.5)] hover:bg-purple-600 transition-all"
                        >
                            <Download size={20} /> Download Resume
                        </a>
                    </motion.div>
                </motion.div>

                <div className="mt-24 text-gray-600 text-sm border-t border-white/5 pt-8">
                    <p>© {new Date().getFullYear()} Anubhav Raj. All rights reserved.</p>
                    <div className="flex justify-center gap-4 mt-2">
                        <span>Built with React.js</span>
                        <span>•</span>
                        <span>Tailwind CSS</span>
                        <span>•</span>
                        <span>Framer Motion</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
