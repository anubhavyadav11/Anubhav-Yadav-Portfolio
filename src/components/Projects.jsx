import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import { ExternalLink, ArrowRight, Github } from "lucide-react";

const projects = [
    {
        title: "AgriTech Rental Platform",
        category: "Featured Project",
        description: "A smart agriculture equipment rental platform improving accessibility for farmers. Features hourly rentals, AI chatbot support for quick assistance, and a seamless labor hiring system.",
        tags: ["React.js", "Node.js", "MongoDB", "AI Chatbot"],
        link: "https://agro-rental.vercel.app/",
        color: "from-green-400 to-emerald-600",
        image: "/{CC66AB82-9771-4DC4-95ED-2721B53D73EF}.png"
    },
    {
        title: "FarmIt – Farmer Marketplace",
        category: "Marketplace",
        description: "Empowering farmers with a direct-to-consumer marketplace. Facilitates selling produce and buying essential animal medicines and feed from verified suppliers.",
        tags: ["React.js", "Backend APIs", "Cloud"],
        link: "https://farm-it-five.vercel.app/",
        color: "from-yellow-400 to-orange-600",
        image: "/{B759D21D-977D-429E-876E-9B4B7E05A70B}.png"
    }
];

function ProjectCard({ project, index }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left - width / 2);
        mouseY.set(clientY - top - height / 2);
    }

    const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
    const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

    return (
        <motion.div
            ref={ref}
            style={{ opacity }}
            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20 perspective-1000`}
        >

            {/* Image Section */}
            <motion.div
                className="w-full md:w-[60%] relative group z-10"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => {
                    mouseX.set(0);
                    mouseY.set(0);
                }}
            >
                <div className={`absolute -inset-2 bg-gradient-to-r ${project.color} opacity-20 blur-3xl group-hover:opacity-40 transition-all duration-700`}></div>

                <motion.div
                    className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl aspect-video bg-gray-900 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    onClick={() => window.open(project.link, "_blank")}
                >
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105 group-hover:opacity-50"
                    />

                    {/* Live Demo Overlay - Always Visible on Hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileHover={{ scale: 1.1 }}
                            className="bg-white text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-lg transform scale-100"
                        >
                            <ExternalLink size={20} /> Live Demo
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Content Section */}
            <div className="w-full md:w-[40%] relative">
                <motion.div
                    className="glass-card p-8 md:p-10 rounded-2xl border-t border-white/10 shadow-xl backdrop-blur-xl bg-black/40 relative overflow-hidden"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${project.color} opacity-10 blur-xl`}></div>

                    <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] mb-3 bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                        {project.category}
                    </span>

                    <h3 className="text-3xl font-bold text-white mb-4 leading-tight">{project.title}</h3>

                    <p className="text-gray-300 leading-relaxed mb-6 font-light">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                        {project.tags.map((tag, i) => (
                            <span key={i} className={`px-3 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full bg-white/5 border border-white/5 text-gray-300 hover:border-white/20 transition-colors`}>
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div>
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-neon-purple hover:text-white transition-colors border-b border-neon-purple/50 pb-1"
                        >
                            Visit Website <ArrowRight size={16} />
                        </a>
                    </div>

                </motion.div>
            </div>

        </motion.div>
    );
}

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-void-black relative overflow-hidden">
            <div className="absolute top-[20%] right-0 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20 relative z-10"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Featured <span className="text-neon-purple">Work</span></h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg">
                        Highlighting developed solutions with modern tech stacks.
                    </p>
                </motion.div>

                <div className="space-y-32">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>

                <div className="mt-32 text-center">
                    <a href="https://github.com/anubhavyadav11" target="_blank" className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 hover:border-neon-purple/50 transition-all text-gray-300 hover:text-white">
                        <Github /> View More on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
