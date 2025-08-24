import React from "react";
import { motion } from "framer-motion";
import Project_1 from "../assets/Project-1.png";
import Project_2 from "../assets/Project-2.png";
import Project_3 from "../assets/Project-3.png";

const projects = [
    {
        title: "⛅ React Weather App",
        description: "A modern and responsive weather application built with React, Vite, and Tailwind CSS. It fetches real-time weather data using the Fetch API and allows users to search for any city. The app features a clean UI with a dark mode toggle for enhanced user experience across different lighting conditions.",
        image: Project_1,
        link: "#"
    },
    {
        title: "Unsplash Images",
        description: "A sleek React + Vite-powered web app that allows users to search and browse high-quality images from the Unsplash API. It features responsive design, real-time search, and clean UI for a smooth user experience.",
        image: Project_2,
        link: "https://scintillating-selkie-fd47ff.netlify.app/"
    },
    {
        title: "🍴 Food Delight – Vanilla JS Food Ordering App",
        description: "A responsive food shopping website built with pure HTML, CSS, and JavaScript. Users can browse food items, add them to a dynamic shopping cart, and place orders. Features include real-time cart updates, item quantity control, and a clean, user-friendly layout",
        image: Project_3,
        link: "https://fooddelighte.netlify.app/"
    }
];

const Project = () => {
    return (
        <section id="project" className="min-h-screen py-12 bg-gray-100 dark:bg-gray-900 text-black dark:text-white px-4">
            <h2 className="text-4xl font-bold text-center mb-10">My Projects</h2>
            <div className="w-32 h-1 bg-blue-600 mx-auto mb-12 rounded-full"></div>
            <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className="bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                        <div className="p-5">
                            <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                            <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>
                            <a
                                href={project.link}
                                className="inline-block mt-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Project
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Project;
