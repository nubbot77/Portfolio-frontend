import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 font-mono">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/30 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-glow/30 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-accent font-medium tracking-wider mb-4 text-xl">HI, I'M SANAND KISHAN</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-text-main">
                        Building the Future with <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-glow">
                            AI & Machine Learning
                        </span>
                    </h1>
                    <p className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10">
                        Specializing in Machine Learning, Generative AI, and Web Development.
                        Turning complex data into intelligent solutions.
                    </p>

                    <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6">
                        <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-accent to-accent-glow rounded-full font-semibold text-white hover:shadow-lg hover:shadow-accent/25 transition-all transform hover:-translate-y-1">
                            View Projects
                        </a>
                        <a href="#contact" className="px-8 py-3 border border-gray-300 rounded-full font-semibold text-text-muted hover:border-accent hover:text-accent transition-all">
                            Contact Me
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
