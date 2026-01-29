import { motion } from "framer-motion";
import { Code2, Database, Layout, Server, Cloud, PenTool, Cpu, Globe } from "lucide-react";

// Orbit Skills
const innerSkills = [
    { name: "React", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "Python", category: "Language" },
    { name: "Java", category: "Language" },
    { name: "MySQL", category: "Database" },
];

const outerSkills = [
    { name: "Tailwind", category: "Frontend" },
    { name: "AWS", category: "Cloud" },
    { name: "Figma", category: "Design" },
    { name: "Git", category: "Tool" },
    { name: "Express", category: "Backend" },
    { name: "HTML/CSS", category: "Frontend" },
    { name: "JavaScript", category: "Language" },
    { name: "ML/AI", category: "Tech" },
];

// Static Skills Data
const allSkills = [
    {
        category: "Frontend Development",
        icon: <Layout className="w-6 h-6 text-neon-purple" />,
        skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Framer Motion"]
    },
    {
        category: "Backend Development",
        icon: <Server className="w-6 h-6 text-blue-400" />,
        skills: ["Node.js", "Express.js", "Python", "Java", "REST APIs"]
    },
    {
        category: "Database & Cloud",
        icon: <Database className="w-6 h-6 text-green-400" />,
        skills: ["MongoDB", "MySQL", "AWS", "Cloud Computing"]
    },
    {
        category: "Tools & AI",
        icon: <Cpu className="w-6 h-6 text-pink-400" />,
        skills: ["Git", "GitHub", "Figma", "VS Code", "Machine Learning", "Chatbot Integration"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="min-h-screen py-24 flex flex-col items-center justify-center relative overflow-hidden bg-void-black">

            {/* Dynamic Background */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-purple-900/20 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-20 right-10 w-64 h-64 bg-blue-900/10 rounded-full blur-[100px]"></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center z-10 mb-20"
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Technical <span className="text-neon-purple">Skills</span></h2>
                <p className="text-gray-400 max-w-2xl mx-auto px-4 text-lg">
                    Mastering the tools to build the future of web and intelligent systems.
                </p>
            </motion.div>

            {/* --- ORBIT ANIMATION: DYNAMIC VIEW --- */}
            <div className="relative w-[300px] h-[300px] md:w-[600px] md:h-[600px] flex items-center justify-center scale-90 md:scale-100 mb-32 hidden md:flex">

                {/* Center Core */}
                <div className="absolute z-20 w-32 h-32 rounded-full bg-gradient-to-br from-purple-900 to-black border border-purple-500/30 flex items-center justify-center shadow-[0_0_50px_rgba(118,52,212,0.6)]">
                    <div className="text-center">
                        <Code2 className="w-8 h-8 text-white mx-auto mb-1" />
                        <span className="block font-bold text-lg text-white">Full Stack</span>
                    </div>
                </div>

                {/* Inner Ring */}
                <motion.div
                    className="absolute w-[60%] h-[60%] border border-gray-700/30 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                    {innerSkills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 glass-card rounded-full flex flex-col items-center justify-center shadow-lg backdrop-blur-md"
                            style={{
                                transformOrigin: "50% 180px",
                                transform: `rotate(${index * (360 / innerSkills.length)}deg)`
                            }}
                        >
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                className="flex flex-col items-center justify-center w-full h-full"
                            >
                                <span className="text-xs md:text-sm font-bold text-white">{skill.name}</span>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Outer Ring */}
                <motion.div
                    className="absolute w-full h-full border border-gray-700/30 rounded-full"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                >
                    {outerSkills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 glass-card rounded-full flex flex-col items-center justify-center shadow-lg hover:border-neon-purple transition-colors backdrop-blur-md"
                            style={{
                                transformOrigin: "50% 300px",
                                transform: `rotate(${index * (360 / outerSkills.length)}deg)`
                            }}
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                                className="flex flex-col items-center justify-center w-full h-full"
                            >
                                <span className="text-xs md:text-sm font-bold text-center leading-tight text-white">{skill.name}</span>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>

            {/* --- STATIC GRID VIEW: DETAILED LIST --- */}
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {allSkills.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="glass-card p-6 rounded-2xl border border-white/5 hover:border-neon-purple/30 transition-all bg-white/5"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 rounded-lg bg-black/50 border border-white/10">
                                    {category.icon}
                                </div>
                                <h3 className="font-bold text-lg text-white">{category.category}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span key={skill} className="px-3 py-1.5 text-xs font-medium text-gray-300 bg-black/30 rounded-lg border border-white/5 hover:text-white hover:border-white/20 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

        </section>
    );
}
