import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";

const qaData = [
    { keywords: ["skill", "stack", "tech"], answer: "I specialize in the MERN stack (MongoDB, Express, React, Node.js), Python, Java, and have experience with AWS and AI/ML integration." },
    { keywords: ["project", "work", "portfolio"], answer: "You can check out my 'AgriTech Rental Platform' and 'FarmIt Marketplace' in the Projects section. They showcase my full-stack and problem-solving abilities." },
    { keywords: ["contact", "email", "reach", "hire"], answer: "You can reach me at anubhav.raj.aiml.2022@mitmeerut.ac.in or connect with me on LinkedIn!" },
    { keywords: ["hello", "hi", "hey"], answer: "Hello! I'm Anubhav's AI Assistant. How can I help you explore his portfolio today?" },
    { keywords: ["resume", "cv"], answer: "You can download my resume from the Contact section at the bottom of the page." },
];

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm Anubhav's virtual assistant. Ask me anything about his skills, projects, or experience!", sender: "bot" }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        // User Message
        const userMsg = { text: input, sender: "user" };
        setMessages((prev) => [...prev, userMsg]);

        // Bot Logic
        let botResponse = "I'm not sure about that, but feel free to check the Contact section to reach Anubhav directly!";
        const lowerInput = input.toLowerCase();

        const match = qaData.find(q => q.keywords.some(k => lowerInput.includes(k)));
        if (match) {
            botResponse = match.answer;
        }

        setTimeout(() => {
            setMessages((prev) => [...prev, { text: botResponse, sender: "bot" }]);
        }, 600); // Simulate typing delay

        setInput("");
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="mb-4 w-80 md:w-96 glass-card rounded-2xl border border-white/10 shadow-2xl overflow-hidden bg-black/80 backdrop-blur-xl"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-neon-purple to-purple-800 p-4 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 bg-white/20 rounded-full">
                                    <Bot size={20} className="text-white" />
                                </div>
                                <h3 className="text-white font-bold">AnuBot</h3>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="h-80 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-700">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                                    <div
                                        className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.sender === "user"
                                                ? "bg-neon-purple text-white rounded-tr-none"
                                                : "bg-white/10 text-gray-200 rounded-tl-none border border-white/5"
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-3 border-t border-white/10 bg-black/40 flex gap-2">
                            <input
                                type="text"
                                placeholder="Ask something..."
                                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-neon-purple/50 transition-colors"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                            />
                            <button
                                onClick={handleSend}
                                className="p-2 rounded-full bg-neon-purple text-white hover:scale-105 transition-transform"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                onClick={() => setIsOpen((prev) => !prev)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 rounded-full bg-gradient-to-tr from-neon-purple to-purple-600 text-white shadow-[0_0_20px_rgba(118,52,212,0.6)] hover:shadow-[0_0_30px_rgba(118,52,212,0.8)] transition-shadow"
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </motion.button>
        </div>
    );
}
