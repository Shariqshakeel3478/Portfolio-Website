import React from "react";
import { motion } from "framer-motion";
import {
    FaHtml5, FaCss3Alt, FaJs, FaReact,
    FaNodeJs, FaGitAlt
} from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiRedux } from "react-icons/si";

export default function Skills() {

    const primary = "text-[#0D9488]";
    const bgPrimary = "bg-[#0D9488]";
    const bgSoft = "bg-[#F9FAFB]";

    const skills = [
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
        { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
        { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
        { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-green-700" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
        { name: "Redux", icon: <SiRedux className="text-purple-600" /> },
        { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
    ];

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" }
        })
    };

    return (
        <section id="skills" className={`py-24 ${bgSoft} relative overflow-hidden`}>

            <div className="container mx-auto px-6 max-w-7xl relative">

                {/* Heading */}
                <div className="text-center mb-24">
                    <motion.h2
                        className="text-5xl font-extrabold text-[#111827]"
                        initial={{ opacity: 0, y: -30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        My Skills
                    </motion.h2>

                    <motion.p
                        className="text-gray-700 mt-4 max-w-2xl mx-auto text-lg"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Full-stack developer crafting clean, modern, premium-quality digital experiences.
                    </motion.p>

                    <motion.div
                        className={`w-24 h-1 ${bgPrimary} mx-auto mt-4 rounded-none`}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    />
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            custom={index}
                            className={`
                                group
                                bg-white border border-gray-200 
                                p-8 shadow-md
                                hover:shadow-xl hover:-translate-y-2 
                                transition-all duration-300 cursor-default
                                flex flex-col items-center gap-4 
                                sharp-card
                            `}
                        >
                            <motion.div
                                className="text-6xl group-hover:scale-110 transition-transform duration-300"
                                whileHover={{ rotate: 8, color: "#0D9488" }}
                            >
                                {skill.icon}
                            </motion.div>

                            <motion.h3
                                className="text-lg font-semibold text-[#111827]"
                                whileHover={{ scale: 1.05, color: "#0D9488" }}
                            >
                                {skill.name}
                            </motion.h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* Global CSS for sharp corners */
