import React from "react";
import { motion } from "framer-motion";


export default function Projects() {

    const primary = "text-[#1A73E8]";
    const bgPrimary = "bg-[#1A73E8]";
    const bgSoft = "bg-[#F4F7FF]";


    const projects = [
        {
            title: "E-Commerce Website",
            img: "/images/ecommerce.png", // replace with your image path
            desc: "A full-stack online shopping platform with cart, checkout, admin panel and Stripe integration.",
            tech: ["React", "Node.js", "MySQL"],
        },
        {
            title: "Portfolio Website",
            img: "/images/portfolio.png",
            desc: "A modern personal portfolio with animations, smooth scrolling and responsive UI.",
            tech: ["React", "Tailwind"],
        },
        {
            title: "Blog API System",
            img: "/images/blogapi.png",
            desc: "REST API for blogs featuring authentication, CRUD operations and SQL relationships.",
            tech: ["Express", "JWT", "SQL"],
        }
    ];

    return (
        <section id="projects" className="py-28 bg-[#F5F7FF]">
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
                        My Projects
                    </motion.h2>

                    <motion.p
                        className="text-slate-600 mt-4 max-w-2xl mx-auto text-lg"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        A collection of carefully designed, clean and performance-oriented projects.
                    </motion.p>

                    <motion.div
                        className={`w-24 h-1 ${bgPrimary} mx-auto mt-4 rounded-none`}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    />
                </div>

                {/* Project Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {projects.map((p, i) => (
                        <div
                            key={i}
                            className="bg-white border border-slate-300 shadow-sm hover:shadow-xl hover:-translate-y-1.5 
                                       transition-all duration-300 flex flex-col select-none"
                        >
                            {/* Project Image */}
                            <img
                                src={p.img}
                                alt={p.title}
                                className="w-full h-48 object-cover border-b border-slate-300"
                            />

                            <div className="p-6 flex flex-col flex-1">
                                {/* Title */}
                                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                                    {p.title}
                                </h3>

                                {/* Description */}
                                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                                    {p.desc}
                                </p>

                                {/* Tech Chips */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {p.tech.map((t, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 text-xs uppercase tracking-wide
                                                       bg-[#E9F0FF] text-[#1A73E8] border border-[#1A73E8]/30"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Button */}
                                <button className="mt-auto px-5 py-3 bg-[#1A73E8] uppercase tracking-wide
                                                  text-white text-sm font-semibold border border-[#1A73E8]
                                                  hover:bg-white hover:text-[#1A73E8]
                                                  transition-all duration-300">
                                    View Project
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
