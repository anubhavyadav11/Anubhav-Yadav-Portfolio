import { motion, AnimatePresence } from "framer-motion";
import { X, Code2, Heart, Award } from "lucide-react";

export default function About({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-void-black/80 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-card rounded-2xl border border-white/10 shadow-2xl bg-dark-purple/90"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    {/* Header Image/Banner */}
                    <div className="h-48 bg-gradient-to-r from-indigo-900 to-purple-900 relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-neon-purple rounded-full blur-[80px] opacity-50"></div>

                        <div className="absolute bottom-6 left-8">
                            <h2 className="text-4xl font-bold text-white tracking-tight">About <span className="text-neon-purple">Me</span></h2>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 md:p-12 space-y-6 text-gray-300 leading-relaxed font-light text-lg">

                        <p>
                            I’m <span className="text-white font-semibold">Anubhav Yadav</span>, a passionate Software Developer, React.js Developer, and UI/UX Designer, currently pursuing my B.Tech in Computer Science Engineering (AI & ML) from Meerut Institute of Technology.
                        </p>

                        <p>
                            I enjoy building scalable, user-centric digital products that blend clean code, thoughtful design, and real-world impact. My approach to development goes beyond just writing code — I focus on creating experiences that are intuitive, efficient, and meaningful for users.
                        </p>

                        <p>
                            With hands-on experience in web development, frontend engineering, and UI/UX design, I specialize in crafting modern interfaces using React.js, designing responsive layouts, and implementing smooth animations that enhance usability. I’m equally comfortable working on the logic and architecture behind applications, integrating APIs, managing databases, and deploying solutions to the cloud.
                        </p>

                        <div className="bg-white/5 rounded-xl p-6 border border-white/5 my-8">
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                <Award className="text-neon-purple" size={20} /> Impactful Projects in AgriTech
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2.5"></span>
                                    <span><strong className="text-white">Agri-Rental Platform:</strong> An agriculture equipment rental platform that enables farmers to rent tools on an hourly basis, featuring AI chatbot integration and a labor hiring system.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2.5"></span>
                                    <span><strong className="text-white">FarmIt:</strong> A farmer-focused marketplace that connects producers directly with consumers, while also enabling farmers to purchase animal medicines and feed from trusted suppliers.</span>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                <Code2 className="text-blue-400" size={20} /> Technical Interests
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {["Web & App Development", "Software Systems", "CRM Portals & ERP Solutions", "Cloud Computing & AI-driven features"].map((item, i) => (
                                    <span key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:border-neon-purple/50 transition-colors cursor-default">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <p className="italic border-l-4 border-neon-purple pl-4 text-gray-400">
                            "I believe great products are built at the intersection of technology, design, and empathy. I’m continuously learning, experimenting, and improving my skills to stay aligned with modern development practices and emerging technologies."
                        </p>

                        <p>
                            Currently, I’m seeking opportunities to collaborate with cross-functional teams where I can contribute, grow, and help build products that solve real problems and improve people’s lives.
                        </p>
                    </div>

                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
