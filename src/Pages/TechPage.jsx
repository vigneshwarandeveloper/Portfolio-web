import React from "react";
import { motion } from "framer-motion";
import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaBootstrap,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const techs = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-600" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-600" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
];

const TechPage = () => {
    return (
        <section id="techstack" className="bg-gray-900 text-white py-20 px-4">
            <h2 className="text-5xl font-bold text-center mb-6">Tech Roadmap</h2>
            <div className="w-32 h-1 bg-blue-600 mx-auto mb-12 rounded-full"></div>

            <div className="relative max-w-5xl mx-auto">
                {/* Vertical Line */}
                <div className="absolute left-1/2 top-0 transform -translate-x-1/2 h-full w-1 bg-blue-600"></div>

                <div className="space-y-20">
                    {techs.map((tech, index) => {
                        const isLeft = index % 2 === 0;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className={`relative flex flex-col md:flex-row items-center justify-between gap-6 ${isLeft ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Dot on timeline */}
                                <span className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-white border-4 border-blue-600 z-10"></span>

                                <div className="md:w-5/12 bg-gray-800 p-6 rounded-lg shadow-lg text-center hover:scale-105 transition">
                                    <div className="text-4xl mb-4">{tech.icon}</div>
                                    <h3 className="text-2xl font-bold">{tech.name}</h3>
                                    <p className="text-gray-400 mt-2 text-sm">Progressed & Applied</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TechPage;

