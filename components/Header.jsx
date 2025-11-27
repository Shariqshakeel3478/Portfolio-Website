import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-md ${isScrolled
                ? 'bg-[#0D9488] text-white shadow-xl py-3'
                : 'bg-white/30 text-gray-900 py-5'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center transition-all duration-300">

                {/* Logo */}
                <motion.div
                    className={`text-2xl font-extrabold bg-clip-text text-transparent transition-all duration-500 ${isScrolled
                        ? 'bg-gradient-to-r from-white to-white'
                        : 'bg-gradient-to-r from-teal-400 to-cyan-400'
                        }`}
                    animate={{ scale: isScrolled ? 1 : 1.1 }}
                >
                    &lt;Shariq /&gt;
                </motion.div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex space-x-8">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className={`relative font-medium transition-all duration-300 group ${isScrolled ? 'text-white hover:text-gray-200' : 'text-gray-800 hover:text-teal-500'
                                }`}
                        >
                            {item.name}
                            <span
                                className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white group-hover:w-full transition-all duration-300"
                            ></span>
                        </a>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className={`md:hidden transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-gray-800'
                        }`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <HiOutlineX size={28} /> : <HiOutlineMenu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className={`md:hidden rounded-b-xl shadow-lg p-6 space-y-4 ${isScrolled ? 'bg-[#0D9488] text-white' : 'bg-white/95 text-gray-800'
                            }`}
                    >
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className={`block py-2 font-medium transition-colors duration-300 ${isScrolled ? 'hover:text-gray-200' : 'hover:text-teal-500'
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
