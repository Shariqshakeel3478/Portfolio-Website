import React from "react";
import { motion } from "framer-motion";

export default function About() {
    const primary = "text-[#0D9488]";
    const bgPrimary = "bg-[#0D9488]";
    const bgSoft = "bg-[#F9FAFB]";

    const stats = [
        { n: "120+", l: "Projects" },
        { n: "95%", l: "Client Satisfaction" },
        { n: "03+", l: "Years Experience" }
    ];

    const techSkills = [
        ["React.js", 95],
        ["Node.js", 85],
        ["JavaScript", 92],
        ["Tailwind CSS", 90]
    ];

    const softSkills = ["Communication", "Problem Solving", "Teamwork", "Creativity"];

    return (
        <section id="about" className={`relative py-20 md:py-28 ${bgSoft} overflow-hidden`}>

            <div className="container mx-auto px-4 md:px-6 max-w-7xl">

                {/* Heading */}
                <div className="text-center mb-16 md:mb-24">
                    <motion.h2
                        className="text-3xl md:text-5xl font-extrabold text-[#111827]"
                        initial={{ opacity: 0, y: -30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        About Me
                    </motion.h2>

                    <motion.p
                        className="text-gray-700 mt-3 md:mt-4 max-w-xl md:max-w-2xl mx-auto text-base md:text-lg"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Full-stack developer crafting clean, modern, premium-quality digital experiences.
                    </motion.p>

                    <motion.div
                        className={`w-20 md:w-24 h-1 ${bgPrimary} mx-auto mt-4`}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">

                    {/* LEFT: About Box */}
                    <motion.div
                        className="bg-white border border-gray-200 shadow-xl p-6 md:p-10 rounded-none bg-opacity-90 hover:shadow-2xl transition-all"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <h3 className="text-2xl md:text-3xl font-bold text-[#111827] mb-4 md:mb-6">
                            Who I Am
                        </h3>

                        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                            I specialize in building high-performance, visually aesthetic applications
                            with a focus on precision, speed, and premium user experience.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-10">
                            {stats.map((s, i) => (
                                <motion.div
                                    key={i}
                                    className="text-center"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: i * 0.2 }}
                                >
                                    <h4 className={`text-2xl md:text-4xl font-extrabold ${primary}`}>{s.n}</h4>
                                    <p className="text-gray-500 text-xs md:text-sm">{s.l}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Buttons */}
                        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4">
                            <motion.button
                                className="px-5 md:px-6 py-3 bg-[#0D9488] text-white font-medium rounded-none shadow-md hover:shadow-xl hover:scale-105 transition-all"
                                whileTap={{ scale: 0.95 }}
                            >
                                Contact Me
                            </motion.button>

                            <motion.button
                                className="px-5 md:px-6 py-3 border border-[#0D9488] font-medium rounded-none text-[#0D9488] hover:bg-[#E0F2F1] hover:scale-105 transition-all"
                                whileTap={{ scale: 0.95 }}
                            >
                                Download CV
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* RIGHT: Skills */}
                    <motion.div
                        className="space-y-10 md:space-y-12"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >

                        {/* Technical Skills */}
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-[#111827] mb-4 md:mb-6">
                                Technical Skills
                            </h3>

                            <div className="space-y-4 md:space-y-5">
                                {techSkills.map(([skill, percent], i) => (
                                    <motion.div key={i}>
                                        <div className="flex justify-between mb-1">
                                            <span className="text-gray-700 font-medium text-sm md:text-base">{skill}</span>
                                            <span className="text-gray-500 font-medium text-sm md:text-base">{percent}%</span>
                                        </div>

                                        <div className="h-3 md:h-4 bg-gray-200 rounded-none overflow-hidden">
                                            <motion.div
                                                className={`${bgPrimary} h-full rounded-none`}
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${percent}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.2, delay: i * 0.2 }}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Soft Skills */}
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-[#111827] mb-4 md:mb-6">
                                Soft Skills
                            </h3>

                            <div className="grid grid-cols-2 gap-4 md:gap-6">
                                {softSkills.map((title, i) => (
                                    <motion.div
                                        key={i}
                                        className="p-4 md:p-6 bg-white border border-gray-200 shadow-md rounded-none text-center hover:shadow-xl hover:scale-105 transition-all"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.7, delay: i * 0.2 }}
                                    >
                                        <p className={`font-semibold text-base md:text-lg ${primary}`}>{title}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    );
}
