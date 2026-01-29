import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";
import About from "./components/About";

function App() {
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="bg-void-black min-h-screen text-white font-outfit selection:bg-neon-purple selection:text-white">
            <About isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-neon-purple origin-left z-[100]"
                style={{ scaleX }}
            />

            <Navbar onOpenAbout={() => setIsAboutOpen(true)} />
            <Hero />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
            <Chatbot />
        </div>
    );
}

export default App;
