import { motion } from 'framer-motion'
import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import avatar from "../assets/sample-2.jpg"
import { Typewriter } from 'react-simple-typewriter';

const Hero = () => {
    return (
        <section className="bg-white dark:bg-gray-900 min-h-screen flex items-center justify-center text-center px-4" id='/'>
            <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-16">

                {/* Text Content - Left Side */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 mt-16 md:mt-0"
                >

                    <h1 className="text-3xl md:text-5xl xl:text-6xl font-bold dark:text-white">
                        <Typewriter
                            words={['Front-End Developer 👋', 'React Developer ⚛']}
                            loop={true}
                            cursor
                            cursorStyle="|"
                            typeSpeed={70}
                            deleteSpeed={50}
                            delaySpeed={1500}
                        />
                    </h1>

                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl">
                        Hi, I'm <strong>Vigneshwaran M</strong>. A passionate Front-End Developer who loves building responsive & interactive user interfaces.
                    </p>
                    <div className="flex gap-4 flex-wrap justify-center lg:justify-start">
                        <a
                            href="https://github.com/vigneshwarandeveloper"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center px-5 py-3 bg-white text-black hover:bg-black hover:text-white rounded-md transition-all duration-300 hover:scale-105"
                        >
                            <FaGithub className="mr-2" />
                            GitHub
                        </a>
                        <a
                            href="https://www.linkedin.com/in/vigneshwaran-m-626894282/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center px-5 py-3 text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-md transition-all duration-300 hover:scale-105"
                        >
                            <FaLinkedin className="mr-2" />
                            LinkedIn
                        </a>
                    </div>
                </motion.div>

                {/* Animated Wavy Blob with Avatar */}
                <motion.div
                    className="relative w-64 h-64 md:w-80 md:h-80 lg:order-2 hidden md:block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    <motion.svg
                        viewBox="0 0 200 200"
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute inset-0 w-full h-full"
                    >
                        {/* <motion.path
                            fill="#3b82f6"
                            d="M47.8,-58.5C61.7,-46.4,72.6,-30.8,75.7,-13.5C78.9,3.8,74.4,22.9,64.3,37.6C54.2,52.3,38.5,62.7,21.5,67.6C4.5,72.5,-13.9,71.8,-28.3,63.2C-42.7,54.6,-53.1,38,-60.4,20.9C-67.7,3.8,-71.9,-13.8,-65.7,-29.2C-59.5,-44.7,-42.9,-57.9,-25.1,-67.4C-7.4,-77,-3.7,-82.8,9.3,-91.1C22.3,-99.5,44.7,-110.6,47.8,-58.5Z"
                            transform="translate(100 100)"
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1.1 }}
                            transition={{
                                repeat: Infinity,
                                repeatType: "reverse",
                                duration: 4,
                                ease: "easeInOut"
                            }}
                        /> */}
                    </motion.svg>

                    <img
                        src={avatar}
                        alt="Vigneshwaran"
                        className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-xl z-10"
                    />
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
