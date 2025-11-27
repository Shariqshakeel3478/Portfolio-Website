import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
    return (
        <section className="relative mt-4 w-full min-h-screen flex flex-col lg:flex-row items-center justify-between 
                            px-6 lg:px-20 py-16 lg:py-10 
                            bg-[#F9FAFB] overflow-hidden">

            {/* LEFT SIDE */}
            <motion.div
                className="max-w-xl space-y-6 z-10 text-center lg:text-left"
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            >
                <p className="text-gray-600 text-lg">Hey! I am</p>

                <h1 className="text-4xl sm:text-5xl font-bold text-[#111827] mb-3">
                    <motion.span
                        className="text-[#0D9488]"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        Shariq Shakeel
                    </motion.span>
                </h1>

                {/* Typing Animation */}
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4">
                    <TypeAnimation
                        sequence={[
                            "Full Stack Developer", 2000,
                            "React.js & Node.js Expert", 2000,
                            "Building Modern Web Apps", 2000,
                        ]}
                        wrapper="span"
                        cursor={true}
                        repeat={Infinity}
                        style={{ display: "inline-block" }}
                    />
                </h2>

                <p className="text-gray-700 text-base sm:text-lg mb-8 leading-relaxed">
                    I build high-quality, user-friendly, and visually elegant web applications.
                    My focus is performance, usability, and clean modern design.
                </p>

                {/* Social Icons */}
                <div className="flex gap-6 justify-center lg:justify-start mb-8">
                    {[
                        { icon: "fab fa-linkedin", href: "#", color: "hover:text-[#0D9488]" },
                        { icon: "fab fa-github", href: "#", color: "hover:text-[#111827]" },
                        { icon: "fab fa-twitter", href: "#", color: "hover:text-[#0D9488]" },
                    ].map((social, i) => (
                        <motion.a
                            key={i}
                            href={social.href}
                            className={`text-gray-600 text-2xl transition-transform ${social.color}`}
                            whileHover={{ scale: 1.3 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <i className={social.icon}></i>
                        </motion.a>
                    ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 justify-center lg:justify-start">
                    <motion.a
                        href="#"
                        className="px-6 py-3 font-medium rounded-md 
                                   bg-[#0D9488] text-white 
                                   shadow hover:shadow-lg transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View Resume
                    </motion.a>

                    <motion.a
                        href="#contact"
                        className="px-6 py-3 font-medium rounded-md 
                                   border border-[#0D9488] text-[#0D9488] hover:bg-[#E0F2F1] 
                                   shadow transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Contact Me
                    </motion.a>
                </div>
            </motion.div>

            {/* RIGHT SIDE (IMAGE) */}
            <motion.div
                className="w-full lg:w-[45%] mt-14 lg:mt-0 flex justify-center z-10"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            >
                <motion.img
                    src="https://cdni.iconscout.com/illustration/premium/thumb/developer-illustration-svg-download-png-3560991.png"
                    alt="Developer Illustration"
                    className="w-[80%] sm:w-[60%] lg:w-full"
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 100 }}
                />
            </motion.div>

            {/* Simple background shapes */}
            <motion.div
                className="absolute w-56 sm:w-72 h-56 sm:h-72 bg-[#E0F2F1] rounded-full top-[-80px] left-[-100px] opacity-40"
                animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
                className="absolute w-72 sm:w-96 h-72 sm:h-96 bg-[#B2DFDB] rounded-full bottom-[-150px] right-[-150px] opacity-30"
                animate={{ y: [0, -30, 0], x: [0, -15, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
        </section>
    );
}
