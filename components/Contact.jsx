import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Contact() {

    const primary = "text-[#0D9488]";
    const bgPrimary = "bg-[#0D9488]";
    const bgSoft = "bg-[#F9FAFB]";

    return (
        <section id="contact" className={`py-28 ${bgSoft}`}>
            <div className="container mx-auto px-6 max-w-6xl">

                {/* Heading */}
                <div className="text-center mb-24">
                    <motion.h2
                        className="text-5xl font-extrabold text-[#111827]"
                        initial={{ opacity: 0, y: -30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        Contact Me
                    </motion.h2>

                    <motion.p
                        className="text-gray-700 mt-4 max-w-2xl mx-auto text-lg"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Have a question or want to work together? Fill out the form or reach out via the contact details.
                    </motion.p>

                    <motion.div
                        className={`w-24 h-1 ${bgPrimary} mx-auto mt-4 rounded-none`}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    />
                </div>

                {/* Two-Sided Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

                    {/* Left Side - Contact Info */}
                    <div className="space-y-10 flex flex-col justify-center animate-slide-left">
                        <h3 className="text-2xl font-bold text-[#111827]">Get in Touch</h3>
                        <p className="text-gray-700">
                            I’m available for freelance work, collaborations, or even a quick discussion.
                        </p>

                        <div className="space-y-8">

                            {/* Item */}
                            {[{
                                icon: <FaMapMarkerAlt size={20} />,
                                title: "Location",
                                value: "Karachi, Pakistan"
                            }, {
                                icon: <FaPhoneAlt size={20} />,
                                title: "Phone",
                                value: "+92 300 1234567"
                            }, {
                                icon: <FaEnvelope size={20} />,
                                title: "Email",
                                value: "shariq@example.com"
                            }].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className={`p-3 ${bgPrimary} text-white flex items-center justify-center 
                                                    transition-all group-hover:bg-[#0A766B] group-hover:scale-110`}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-[#111827]">{item.title}</h4>
                                        <p className="text-gray-600 text-sm">{item.value}</p>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div className="animate-slide-right">
                        <form className="bg-white shadow-xl border border-gray-200 p-10 space-y-6">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full border border-gray-300 px-4 py-3 
                                                   text-gray-700 focus:outline-none focus:ring-2 
                                                   focus:ring-[#0D9488] transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        className="w-full border border-gray-300 px-4 py-3 
                                                   text-gray-700 focus:outline-none focus:ring-2 
                                                   focus:ring-[#0D9488] transition"
                                    />
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                <input
                                    type="text"
                                    placeholder="Subject"
                                    className="w-full border border-gray-300 px-4 py-3 
                                               text-gray-700 focus:outline-none focus:ring-2 
                                               focus:ring-[#0D9488] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea
                                    placeholder="Your Message"
                                    rows="5"
                                    className="w-full border border-gray-300 px-4 py-3 
                                               text-gray-700 focus:outline-none focus:ring-2 
                                               focus:ring-[#0D9488] resize-none transition"
                                ></textarea>
                            </div>

                            <div className="text-center">
                                <button
                                    type="submit"
                                    className={`px-10 py-3 ${bgPrimary} text-white font-semibold border border-[#0D9488]
                                               hover:bg-white hover:text-[#0D9488] hover:shadow-lg
                                               transition-all duration-300 tracking-wide uppercase`}
                                >
                                    Send Message
                                </button>
                            </div>

                        </form>
                    </div>

                </div>
            </div>

            {/* Animations */}
            <style>{`
                @keyframes fadeIn {0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); }}
                @keyframes slideLeft {0% { opacity: 0; transform: translateX(-40px); } 100% { opacity: 1; transform: translateX(0); }}
                @keyframes slideRight {0% { opacity: 0; transform: translateX(40px); } 100% { opacity: 1; transform: translateX(0); }}
                .animate-fade-in { animation: fadeIn 1s ease-out; }
                .animate-slide-left { animation: slideLeft 1.1s ease-out; }
                .animate-slide-right { animation: slideRight 1.1s ease-out; }
            `}</style>
        </section>
    );
}
