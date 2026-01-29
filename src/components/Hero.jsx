import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
    "Software Developer",
    "React.js Developer",
    "UI/UX Designer"
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden bg-gradient-to-b from-dark-purple via-void-black to-void-black">
            {/* Background Gradient Orbs */}
            <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-2000"></div>

            <div className="z-10 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="w-32 h-32 md:w-48 md:h-48 mx-auto mb-8 rounded-full border-4 border-neon-purple/30 p-1 relative overflow-hidden group">
                        {/* Avatar Image */}
                        <img
                            src="/aubhav.jpg"
                            alt="Anubhav Yadav"
                            className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                        <div className="absolute inset-0 rounded-full bg-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>

                    <h2 className="text-gray-400 text-lg md:text-xl tracking-widest uppercase mb-4">Hello, I'm</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
                        Anubhav <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Yadav</span>
                    </h1>

                    <div className="h-8 md:h-12 overflow-hidden mb-8">
                        <motion.p
                            key={roleIndex}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-xl md:text-3xl font-medium text-gray-300"
                        >
                            I am a <span className="text-neon-purple">{roles[roleIndex]}</span>
                        </motion.p>
                    </div>

                    <p className="max-w-xl mx-auto text-gray-400 leading-relaxed mb-10">
                        A motivated CSE student passionate about building scalable web applications,
                        intuitive UI/UX designs, and intelligent systems that solve real-world problems.
                    </p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col md:flex-row gap-4 justify-center"
                    >
                        <a href="#projects" className="px-8 py-3 rounded-full bg-neon-purple text-white font-semibold hover:bg-purple-600 transition-all shadow-[0_0_20px_rgba(118,52,212,0.5)]">
                            View Projects
                        </a>
                        <a href="#contact" className="px-8 py-3 rounded-full border border-gray-600 text-gray-300 hover:border-white hover:text-white transition-all">
                            Contact Me
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-500"
            >
                <span className="block w-[1px] h-12 bg-gradient-to-b from-transparent via-gray-500 to-transparent mx-auto"></span>
            </motion.div>
        </section>
    );
}
