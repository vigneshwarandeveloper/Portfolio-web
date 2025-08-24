import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
    return (
        <section id="contact">
            <footer
                className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white py-10 px-6"
            >
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left container">

                    {/* 📧 Email */}
                    <div className="mb-4 md:mb-0 flex items-center space-x-2">
                        <FaEnvelope />
                        <span className="text-sm">vigneshwaran.ms2001@gmail.com</span>
                    </div>

                    {/* 🔗 Social Icons */}
                    <div className="flex space-x-6 mb-4 md:mb-0">
                        <a
                            href="https://www.linkedin.com/in/vigneshwaran-m-626894282/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 transition"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={22} />
                        </a>
                        <a
                            href="https://github.com/vigneshwarandeveloper"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-700 dark:text-white hover:text-black transition"
                            aria-label="GitHub"
                        >
                            <FaGithub size={22} />
                        </a>
                    </div>

                    {/* 📜 Copyright */}
                    <div>
                        <p className="text-sm">
                            © {new Date().getFullYear()} VigneshWaran. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </section>
    );
};

export default Contact;
