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
        <section id="experience" className={`py-24 ${bgSoft} dark:bg-gray-900`}>
            <div className="container mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-24">
                    <motion.h2
                        className="text-5xl font-extrabold text-[#111827] dark:text-white"
                        initial={{ opacity: 0, y: -30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        My Experience
                    </motion.h2>

                    <motion.p
                        className="text-gray-700 dark:text-gray-300 mt-4 max-w-2xl mx-auto text-lg"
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

                {/* Timeline */}
                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Timeline Line */}
                    <div className={`hidden md:block absolute left-6 top-0 h-full w-[2px] ${bgPrimary} opacity-30`}></div>

                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="relative flex flex-col md:flex-row md:items-start gap-8 mb-16"
                        >
                            {/* Index Circle */}
                            <div className={`${bgPrimary} text-white w-12 h-12 text-lg font-bold
                                            flex items-center justify-center rounded-full shadow-md 
                                            md:shrink-0`}>
                                {index + 1}
                            </div>

                            {/* Experience Card */}
                            <div
                                className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm p-6 md:p-8
                                           transform transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#0D9488] rounded-md"
                            >
                                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
                                            {exp.position}
                                        </h3>
                                        <p className={`${primary} dark:text-teal-400 font-semibold text-lg`}>
                                            {exp.company}
                                        </p>
                                    </div>

                                    <span className={`mt-3 md:mt-0 px-4 py-2 bg-[#E6F5F4] dark:bg-teal-900 border border-[#B2DFDA] dark:border-teal-700 ${primary} dark:text-white
                                                     font-medium text-sm rounded-md`}
                                    >
                                        {exp.period}
                                    </span>
                                </div>

                                {/* Description */}
                                <ul className="space-y-2 mb-6">
                                    {exp.description.map((item, idx) => (
                                        <li key={idx} className="flex items-start text-gray-600 dark:text-gray-300">
                                            <span className={`${primary} dark:text-teal-400 mr-2`}>▢</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                {/* Tech Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white text-sm font-medium border border-gray-300 dark:border-gray-600 rounded-md"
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
