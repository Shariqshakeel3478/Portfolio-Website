import React, { useState } from "react";

export default function Portfolio() {
    const [activeTab, setActiveTab] = useState("custom");

    const projects = {
        custom: [
            {
                title: "E-Commerce Website",
                img: "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg",
                link: "#",
                desc: "A complete online store built with React, Node.js, and MySQL featuring secure checkout and admin dashboard.",
            },
            {
                title: "Blogging Platform",
                img: "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg",
                link: "#",
                desc: "Dynamic blogging website with user authentication and Markdown support.",
            },
            {
                title: "Portfolio Website",
                img: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
                link: "#",
                desc: "Personal portfolio showcasing animations and responsive design.",
            },
        ],
        wordpress: [
            {
                title: "Business Agency Site",
                img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
                link: "#",
                desc: "Corporate WordPress website designed with Elementor and animation effects.",
            },
            {
                title: "E-learning Platform",
                img: "https://images.pexels.com/photos/4145353/pexels-photo-4145353.jpeg",
                link: "#",
                desc: "Custom LMS platform built using LearnPress and WooCommerce integration.",
            },
            {
                title: "Product Showcase",
                img: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg",
                link: "#",
                desc: "Elegant product showcase website with WooCommerce integration.",
            },
        ],
    };

    return (
        <section className="relative bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white py-24 px-6 md:px-20">
            {/* Heading */}
            <div className="text-center mb-16">
                <p className="text-indigo-400 font-medium mb-2 uppercase tracking-widest">
                    My Work
                </p>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    Featured <span className="text-indigo-400">Projects</span>
                </h2>
                <p className="text-gray-400 mt-3 text-sm md:text-base max-w-xl mx-auto">
                    Explore my latest creations — from full-stack applications to custom WordPress builds.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center gap-4 mb-14 flex-wrap">
                {["custom", "wordpress"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 
              ${activeTab === tab
                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105"
                                : "bg-gray-800 hover:bg-gray-700 text-gray-300"
                            }`}
                    >
                        {tab === "custom" ? "Custom Web Development" : "WordPress Projects"}
                    </button>
                ))}
            </div>

            {/* Project Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {projects[activeTab].map((project, index) => (
                    <div
                        key={index}
                        className="relative group rounded-2xl overflow-hidden bg-gradient-to-b from-gray-800/80 to-gray-900/90 border border-gray-700/60 
            backdrop-blur-md shadow-lg hover:shadow-2xl hover:shadow-indigo-600/30 transition-all duration-500 hover:-translate-y-2"
                    >
                        {/* Image Section */}
                        <div className="relative h-56 overflow-hidden">
                            <img
                                src={project.img}
                                alt={project.title}
                                className="w-full h-full object-cover rounded-t-2xl transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-all duration-500"></div>
                        </div>

                        {/* Text Content */}
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-indigo-400 transition-all duration-300">
                                {project.title}
                            </h3>
                            <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                                {project.desc}
                            </p>
                            <a
                                href={project.link}
                                className="inline-flex items-center gap-1 text-indigo-400 font-semibold text-sm hover:text-indigo-300 transition-all"
                            >
                                View Project
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1 duration-300"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </a>
                        </div>

                        {/* Border Glow Effect */}
                        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                    </div>
                ))}
            </div>
        </section>
    );
}
