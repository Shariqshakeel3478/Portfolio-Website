import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from 'react-type-animation';

export default function Hero() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-between px-20 py-10 bg-gradient-to-br from-white via-blue-50 to-white overflow-hidden">

            {/* LEFT SIDE */}
            <motion.div
                className="max-w-xl space-y-6 z-10"
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            >
                <p className="text-gray-600 text-lg">Hey! I am</p>

                <h1 className="text-5xl font-bold text-gray-900 mb-3">
                    <motion.span
                        className="text-blue-600"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        Shariq Shakeel
                    </motion.span>
                </h1>

                {/* Typing Animation */}
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">
                    <TypeAnimation
                        sequence={[
                            'Full Stack Developer', 2000,
                            'React.js & Node.js Expert', 2000,
                            'Building Modern Web Apps', 2000
                        ]}
                        wrapper="span"
                        cursor={true}
                        repeat={Infinity}
                        style={{ display: 'inline-block' }}
                    />
                </h2>

                <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                    I build high-quality, user-friendly, and visually elegant web applications.
                    My focus is performance, usability, and clean modern design.
                </p>

                {/* Social Icons */}
                <div className="flex gap-6 mb-8">
                    {[
                        { icon: "fab fa-linkedin", href: "#", color: "hover:text-blue-600" },
                        { icon: "fab fa-github", href: "#", color: "hover:text-gray-900" },
                        { icon: "fab fa-twitter", href: "#", color: "hover:text-blue-400" },
                    ].map((social, i) => (
                        <motion.a
                            key={i}
                            href={social.href}
                            className={`text-gray-600 text-2xl transition-transform ${social.color}`}
                            whileHover={{ scale: 1.4, rotate: 10, textShadow: '0px 0px 8px rgba(26, 115, 232, 0.6)' }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <i className={social.icon}></i>
                        </motion.a>
                    ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                    <motion.a
                        href="#"
                        className="px-6 py-3 font-medium rounded-md bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg hover:scale-105 hover:shadow-xl transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View Resume
                    </motion.a>

                    <motion.a
                        href="#contact"
                        className="px-6 py-3 font-medium rounded-md border border-blue-600 text-blue-600 hover:bg-blue-50 shadow-md transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Contact Me
                    </motion.a>
                </div>
            </motion.div>

            {/* RIGHT SIDE: Illustration */}
            <motion.div
                className="w-[45%] relative z-10"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            >
                <motion.img
                    src="https://cdni.iconscout.com/illustration/premium/thumb/developer-illustration-svg-download-png-3560991.png"
                    alt="Developer Illustration"
                    className="w-full"
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ type: "spring", stiffness: 100 }}
                />
            </motion.div>

            {/* Animated Background Shapes */}
            <motion.div
                className="absolute w-72 h-72 bg-blue-100 rounded-full top-[-80px] left-[-100px] opacity-40 filter blur-3xl"
                animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            ></motion.div>
            <motion.div
                className="absolute w-96 h-96 bg-blue-200 rounded-full bottom-[-150px] right-[-150px] opacity-30 filter blur-3xl"
                animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            ></motion.div>
        </section>
    );
}
