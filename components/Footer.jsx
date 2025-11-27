import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-[#0D1B2A] text-white pt-20 pb-10 border-t-4 border-blue-600">

            <div className="container mx-auto px-6 max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-14">

                {/* Left: Logo + Description */}
                <div className="space-y-5">
                    <h2 className="text-3xl font-extrabold tracking-tight">&lt;Shariq /&gt;</h2>
                    <p className="text-gray-300 leading-relaxed">
                        Crafting clean, modern & meaningful digital experiences
                        with a focus on performance and aesthetics.
                    </p>
                </div>

                {/* Center: Navigation */}
                <div className="space-y-5">
                    <h3 className="text-xl font-semibold tracking-wide border-b-2 border-blue-600 pb-1 inline-block">
                        Quick Links
                    </h3>

                    <ul className="space-y-3 text-gray-300">
                        <li>
                            <a
                                href="#home"
                                className="hover:text-blue-400 transition font-medium"
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a
                                href="#about"
                                className="hover:text-blue-400 transition font-medium"
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                href="#projects"
                                className="hover:text-blue-400 transition font-medium"
                            >
                                Projects
                            </a>
                        </li>
                        <li>
                            <a
                                href="#contact"
                                className="hover:text-blue-400 transition font-medium"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Right: Social + Contact */}
                <div className="space-y-5">
                    <h3 className="text-xl font-semibold tracking-wide border-b-2 border-blue-600 pb-1 inline-block">
                        Connect
                    </h3>

                    <div className="flex gap-4 text-xl">
                        <a className="hover:text-blue-400 transition">
                            <FaFacebookF />
                        </a>
                        <a className="hover:text-blue-400 transition">
                            <FaTwitter />
                        </a>
                        <a className="hover:text-blue-400 transition">
                            <FaLinkedinIn />
                        </a>
                        <a className="hover:text-blue-400 transition">
                            <FaGithub />
                        </a>
                    </div>

                    <div className="text-gray-300 text-sm space-y-1">
                        <p>
                            Email: <a className="underline hover:text-blue-400">shariq@example.com</a>
                        </p>
                        <p>
                            Phone: <a className="underline hover:text-blue-400">+92 300 1234567</a>
                        </p>
                    </div>
                </div>

            </div>

            {/* Bottom */}
            <div className="mt-16 border-t border-white/10 pt-6 text-center text-gray-400 text-sm tracking-wide">
                © {new Date().getFullYear()} <span className="font-semibold">Shariq Shakeel</span>.
                All rights reserved.
            </div>
        </footer>
    );
}
