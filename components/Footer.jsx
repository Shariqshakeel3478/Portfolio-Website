import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Footer() {
    const primary = "text-[#0D9488]";
    const hoverPrimary = "hover:text-[#0D9488]";

    return (
        <footer className="bg-[#0D1B2A] text-white pt-20 pb-10 border-t-4 border-[#0D9488]">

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
                    <h3 className={`text-xl font-semibold tracking-wide border-b-2 border-[#0D9488] pb-1 inline-block`}>
                        Quick Links
                    </h3>

                    <ul className="space-y-3 text-gray-300">
                        <li>
                            <a href="#home" className={`transition font-medium ${hoverPrimary}`}>
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="#about" className={`transition font-medium ${hoverPrimary}`}>
                                About
                            </a>
                        </li>
                        <li>
                            <a href="#projects" className={`transition font-medium ${hoverPrimary}`}>
                                Projects
                            </a>
                        </li>
                        <li>
                            <a href="#contact" className={`transition font-medium ${hoverPrimary}`}>
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Right: Social + Contact */}
                <div className="space-y-5">
                    <h3 className={`text-xl font-semibold tracking-wide border-b-2 border-[#0D9488] pb-1 inline-block`}>
                        Connect
                    </h3>

                    <div className="flex gap-4 text-xl">
                        <a className={`transition ${hoverPrimary}`}><FaFacebookF /></a>
                        <a className={`transition ${hoverPrimary}`}><FaTwitter /></a>
                        <a className={`transition ${hoverPrimary}`}><FaLinkedinIn /></a>
                        <a className={`transition ${hoverPrimary}`}><FaGithub /></a>
                    </div>

                    <div className="text-gray-300 text-sm space-y-1">
                        <p>
                            Email: <a className={`underline ${hoverPrimary}`}>shariq@example.com</a>
                        </p>
                        <p>
                            Phone: <a className={`underline ${hoverPrimary}`}>+92 300 1234567</a>
                        </p>
                    </div>
                </div>

            </div>

            {/* Bottom */}
            <div className="mt-16 border-t border-white/10 pt-6 text-center text-gray-400 text-sm tracking-wide">
                © {new Date().getFullYear()} <span className="font-semibold">Shariq Shakeel</span>. All rights reserved.
            </div>
        </footer>
    );
}
