import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import Levii from '../assets/Levii.jpeg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/80 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6 flex justify-evenly'} `}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="#" className="flex items-center">
                    <img src={Levii} alt="Levii Logo" className="h-10 w-auto rounded-full" />
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="text-black hover:text-accent transition-colors font-mono font-medium">
                            {link.name}
                        </a>
                    ))}
                    <div className="flex items-center space-x-4 ml-4 border-l border-gray-300 pl-4">
                        <a href="https://github.com/nubbot77" target="_blank" rel="noopener noreferrer" className="text-black hover:text-accent transition-colors"><FiGithub size={20} /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-black hover:text-accent transition-colors"><FiLinkedin size={20} /></a>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-black focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden absolute top-full left-0 w-full bg-primary/95 backdrop-blur-md py-4 shadow-xl"
                >
                    <div className="flex flex-col items-center space-y-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-black hover:text-accent font-mono font-medium"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <div className="flex space-x-6 pt-4 border-t border-gray-200 w-1/2 justify-center">
                            <a href="https://github.com/nubbot77" target="_blank" rel="noopener noreferrer" className="text-black hover:text-accent"><FiGithub size={20} /></a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-black hover:text-accent"><FiLinkedin size={20} /></a>
                        </div>
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
