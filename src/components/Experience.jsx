import { motion } from "framer-motion";
import { Briefcase, Layers, Database, Globe } from "lucide-react";

export default function Experience() {
    const focusAreas = [
        { name: "Web Development", icon: <Globe /> },
        { name: "App Development", icon: <Layers /> },
        { name: "Software Systems", icon: <Database /> },
        { name: "CRM & ERP", icon: <Briefcase /> },
    ];

    return (
        <section id="experience" className="py-24 bg-void-black relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-1/2 left-0 w-full h-[500px] bg-purple-900/10 -skew-y-6"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
                            "I am looking to work on impactful products in <br className="hidden md:block" />
                            <span className="text-neon-purple">Web Development</span>, <span className="text-blue-400">App Development</span>, and <span className="text-pink-400">Systems</span>."
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {focusAreas.map((area, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15, duration: 0.6, type: "spring" }}
                                whileHover={{ scale: 1.05, borderColor: "rgba(118, 52, 212, 0.5)", backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                                className="p-6 glass-card rounded-xl flex flex-col items-center gap-4 border border-white/5 transition-colors cursor-default"
                            >
                                <motion.div
                                    className="p-4 bg-white/5 rounded-full text-neon-purple ring-1 ring-white/10"
                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                    transition={{ duration: 0.6 }}
                                >
                                    {area.icon}
                                </motion.div>
                                <h3 className="font-bold text-xl text-gray-200">{area.name}</h3>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
