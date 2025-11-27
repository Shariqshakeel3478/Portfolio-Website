import React from 'react';
import { motion } from "framer-motion";

export default function Experiences() {

    const primary = "text-[#0D9488]";
    const bgPrimary = "bg-[#0D9488]";
    const bgSoft = "bg-[#F9FAFB]";

    const experiences = [
        {
            company: "Tech Solutions Inc.",
            position: "Senior MERN Stack Developer",
            period: "2022 - Present",
            description: [
                "Led development of 10+ web applications serving 50k+ users",
                "Implemented microservices architecture reducing latency by 40%",
                "Mentored 5 junior developers and conducted code reviews"
            ],
            technologies: ["React", "Node.js", "MongoDB", "AWS", "Docker"]
        },
        {
            company: "StartUp Ventures",
            position: "Full Stack Developer",
            period: "2021 - 2022",
            description: [
                "Developed MVP for SaaS product from scratch",
                "Integrated payment gateways and third-party APIs",
                "Improved application performance by 60%"
            ],
            technologies: ["Next.js", "Express", "PostgreSQL", "Stripe"]
        },
        {
            company: "Freelance",
            position: "Web Developer",
            period: "2020 - 2021",
            description: [
                "Delivered 20+ projects for various clients",
                "Specialized in e-commerce and business websites",
                "Maintained 100% client satisfaction rate"
            ],
            technologies: ["React", "Firebase", "Tailwind", "JavaScript"]
        }
    ];

    return (
        <section id="experience" className={`py-24 ${bgSoft}`}>
            <div className="container mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-24">
                    <motion.h2
                        className="text-5xl font-extrabold text-[#111827]"
                        initial={{ opacity: 0, y: -30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        My Experience
                    </motion.h2>

                    <motion.p
                        className="text-gray-700 mt-4 max-w-2xl mx-auto text-lg"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        My professional journey so far.
                    </motion.p>

                    <motion.div
                        className={`w-24 h-1 ${bgPrimary} mx-auto mt-4 rounded-none`}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    />
                </div>

                <div className="relative max-w-4xl mx-auto">

                    {/* Vertical Timeline Line */}
                    <div className={`absolute left-6 top-0 h-full w-[2px] ${bgPrimary} opacity-30`}></div>

                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="relative flex items-start gap-8 mb-16 group"
                        >
                            {/* Index Circle */}
                            <div className={`${bgPrimary} text-white min-w-[48px] min-h-[48px] text-lg font-bold
                                            flex items-center justify-center shadow-md 
                                            group-hover:bg-[#0B7A74] transition`}>
                                {index + 1}
                            </div>

                            {/* Experience Card */}
                            <div
                                className="flex-1 bg-white border border-gray-200 shadow-sm p-8 
                                           transform transition duration-300 
                                           group-hover:-translate-y-2 group-hover:shadow-xl 
                                           group-hover:border-[#0D9488]"
                                style={{ borderRadius: "0px" }}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-[#111827] tracking-tight">
                                            {exp.position}
                                        </h3>
                                        <p className={`${primary} font-semibold text-lg`}>
                                            {exp.company}
                                        </p>
                                    </div>

                                    <span className={`px-4 py-2 bg-[#E6F5F4] border border-[#B2DFDA] ${primary} 
                                                     font-medium text-sm`}
                                        style={{ borderRadius: "0px" }}
                                    >
                                        {exp.period}
                                    </span>
                                </div>

                                {/* Description */}
                                <ul className="space-y-2 mb-6">
                                    {exp.description.map((item, idx) => (
                                        <li key={idx} className="flex items-start text-gray-600">
                                            <span className={`${primary} mr-2`}>▢</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                {/* Tech Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech, idx) => (
                                        <span
                                            key={idx}
                                            className={`px-3 py-1 bg-white border text-gray-800 text-sm
                                                       font-medium border-gray-300`}
                                            style={{ borderRadius: "0px" }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
