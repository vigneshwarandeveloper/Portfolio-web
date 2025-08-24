import React from 'react';
import { motion } from 'framer-motion';
import about from "../assets/about.jpg";   // ✅ correct
import TechPage from "../Pages/TechPage";

const About = () => {
    return (
        <section id="about">
            <div className='min-h-screen text-white bg-gray-900 w-full'>
                <section className="container mx-auto px-4 py-16">

                    {/* Section Heading */}
                    <div className="text-center text-4xl font-bold mb-8">
                        About
                    </div>

                    {/* Separator */}
                    <div className="w-32 h-1 bg-blue-600 mx-auto mb-12 rounded-full"></div>

                    {/* Content Row */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-12 text-center md:text-left">
                        {/* Animated Image */}
                        <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="w-full md:w-1/2 flex justify-center"
                        >
                            <img
                                className="rounded-lg w-full max-w-xs sm:max-w-sm md:max-w-md shadow-lg"
                                src={about}
                                alt="About section"
                            />
                        </motion.div>

                        {/* Animated Text */}
                        <motion.div
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="w-full md:w-1/2 space-y-5"
                        >
                            <p className="text-base md:text-lg leading-relaxed">
                                As a Front-End Developer, I possess an impressive arsenal of skills in HTML, CSS, JavaScript, and React. I excel in designing and maintaining responsive websites that offer a smooth user experience. My expertise lies in crafting dynamic, engaging interfaces through clean, optimized code. I utilize cutting-edge development tools and thrive in collaborative environments, working closely with cross-functional teams to deliver high-quality web applications.
                            </p>
                        </motion.div>
                    </div>

                    {/* Tech Stack Section */}
                    <TechPage />
                </section>
            </div>
        </section>
    );
};

export default About;
