import React, { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);


    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const linkStyle = "block py-2 px-4 text-lg font-medium hover:text-blue-500 dark:text-gray-300 dark:hover:text-blue-400";
    const activeStyle = "text-blue-600 dark:text-blue-400 font-bold";

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-gray-50 dark:bg-gray-900 shadow-md border-b border-gray-300 dark:border-gray-700">
            <div className="max-w-screen-xl mx-auto flex justify-between items-center px-4 py-3">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold dark:text-white">VIGNESH.</span>
                </div>

                {/* Hamburger Menu */}
                <button onClick={toggleMenu} className="md:hidden text-2xl text-gray-700 dark:text-white">
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-8 text-gray-700 dark:text-white font-medium cursor-pointer">

                    <li>
                        <Link to="/" smooth={true} duration={500} offset={-60} className={linkStyle} activeClass={activeStyle}>Home</Link>
                    </li>
                    <li>
                        <Link to="about" smooth={true} duration={500} offset={-60} className={linkStyle} activeClass={activeStyle}>About</Link>
                    </li>
                    <li>
                        <Link to="project" smooth={true} duration={500} offset={-60} className={linkStyle} activeClass={activeStyle}>Project</Link>
                    </li>
                    <li>
                        <Link to="contact" smooth={true} duration={500} offset={-60} className={linkStyle} activeClass={activeStyle}>Contact</Link>
                    </li>
                </ul>
            </div>

            {/* Side Drawer for Mobile */}
            {/* Side Drawer for Mobile */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    } md:hidden`}
            >
                <div className="flex items-center justify-between p-4 border-b border-gray-300 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">VIGNESH.</h3>
                    <button onClick={toggleMenu} className="text-2xl text-gray-700 dark:text-white">
                        <FaTimes />
                    </button>
                </div>

                <div className="flex flex-col px-4 pt-4 space-y-6 cursor-pointer">
                    <Link
                        to="/"
                        smooth={true}
                        duration={500}
                        offset={-60}
                        className={linkStyle}
                        activeClass={activeStyle}
                        onClick={closeMenu}
                    >
                        Home
                    </Link>
                    <Link
                        to="about"
                        smooth={true}
                        duration={500}
                        offset={-60}
                        className={linkStyle}
                        activeClass={activeStyle}
                        onClick={closeMenu}
                    >
                        About
                    </Link>
                    <Link
                        to="project"
                        smooth={true}
                        duration={500}
                        offset={-60}
                        className={linkStyle}
                        activeClass={activeStyle}
                        onClick={closeMenu}
                    >
                        Project
                    </Link>
                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        offset={-60}
                        className={linkStyle}
                        activeClass={activeStyle}
                        onClick={closeMenu}
                    >
                        Contact
                    </Link>
                </div>
            </div>


            {/* Overlay (optional - dark background when menu is open) */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
                    onClick={closeMenu}
                ></div>
            )}
        </nav>
    );
};

export default Navbar;
