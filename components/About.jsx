import React from "react";
import { motion } from "framer-motion";

export default function About() {
    const primary = "text-[#1A73E8]";
    const bgPrimary = "bg-[#1A73E8]";
    const bgSoft = "bg-[#F4F7FF]";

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
        <section id="about" className={`relative py-28 ${bgSoft} overflow-hidden`}>

            {/* Floating blurred shapes */}
            <motion.div
                className="absolute w-80 h-80 bg-blue-200 rounded-none top-[-80px] left-[-100px] opacity-25 blur-[90px]"
                animate={{ y: [0, 40, 0], x: [0, 30, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute w-[450px] h-[450px] bg-blue-300 rounded-none bottom-[-160px] right-[-150px] opacity-20 blur-[120px]"
                animate={{ y: [0, -50, 0], x: [0, -25, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="container mx-auto px-6 max-w-7xl">

                {/* Heading */}
                <div className="text-center mb-24">
                    <motion.h2
                        className="text-5xl font-extrabold text-slate-900"
                        initial={{ opacity: 0, y: -30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        About Me
                    </motion.h2>

                    <motion.p
                        className="text-slate-600 mt-4 max-w-2xl mx-auto text-lg"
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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* LEFT: About Card */}
                    <motion.div
                        className="bg-white border border-slate-200 shadow-xl p-10 rounded-none backdrop-blur-sm bg-opacity-90 hover:shadow-2xl transition-all"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <h3 className="text-3xl font-bold text-slate-900 mb-6">
                            Who I Am
                        </h3>

                        <p className="text-slate-700 text-lg leading-relaxed">
                            I specialize in building high-performance, visually aesthetic applications
                            with a focus on precision, speed, and premium user experience.
                            My approach blends creativity with engineering discipline.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 mt-10">
                            {stats.map((s, i) => (
                                <motion.div
                                    key={i}
                                    className="text-center"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: i * 0.2 }}
                                >
                                    <h4 className={`text-4xl font-extrabold ${primary}`}>{s.n}</h4>
                                    <p className="text-slate-500 text-sm">{s.l}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Buttons */}
                        <div className="mt-10 flex gap-5">
                            <motion.button
                                className="px-6 py-3 bg-[#1A73E8] text-white font-medium rounded-none shadow-md hover:shadow-xl hover:scale-105 transition-all"
                                whileTap={{ scale: 0.95 }}
                            >
                                Contact Me
                            </motion.button>

                            <motion.button
                                className="px-6 py-3 border border-slate-300 font-medium rounded-none hover:bg-slate-100 hover:scale-105 transition-all"
                                whileTap={{ scale: 0.95 }}
                            >
                                Download CV
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* RIGHT: Skills */}
                    <motion.div
                        className="space-y-12"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >

                        {/* Technical Skills */}
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Technical Skills</h3>

                            <div className="space-y-5">
                                {techSkills.map(([skill, percent], i) => (
                                    <motion.div key={i}>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-slate-700 font-medium">{skill}</span>
                                            <span className="text-slate-500 font-medium">{percent}%</span>
                                        </div>

                                        <div className="h-4 bg-slate-200 rounded-none overflow-hidden">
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
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Soft Skills</h3>

                            <div className="grid grid-cols-2 gap-6">
                                {softSkills.map((title, i) => (
                                    <motion.div
                                        key={i}
                                        className="p-6 bg-white border border-slate-200 shadow-md rounded-none text-center hover:shadow-xl hover:scale-105 transition-all"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.7, delay: i * 0.2 }}
                                    >
                                        <p className={`font-semibold text-lg ${primary}`}>{title}</p>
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
