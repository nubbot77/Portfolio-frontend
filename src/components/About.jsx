import React from 'react';
import { motion } from 'framer-motion';
import Me from '../assets/Me.jpeg';

const About = () => {
    return (
        <section id="about" className="py-32 bg-secondary/50 font-mono">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center gap-12"
                >
                    {/* Image Placeholder */}
                    <div className="w-full md:w-1/2 flex justify-center">
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl shadow-accent/20 border border-gray-200 group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-accent-glow/20 group-hover:opacity-0 transition-opacity duration-500" />
                            <img
                                src={Me}
                                alt="Sanand Kishan"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-main">
                            About <span className="text-accent">Me</span>
                        </h2>
                        <p className="text-text-muted text-lg leading-relaxed mb-6">
                            I am a Computer Science student with a deep passion for <span className="text-accent font-semibold">Artificial Intelligence</span> and <span className="text-accent font-semibold">Machine Learning</span>.
                            My journey began with a curiosity about how machines learn, which led me to explore the depths of Deep Learning and Generative AI.
                        </p>
                        <p className="text-text-muted text-lg leading-relaxed mb-8">
                            I enjoy building intelligent systems that solve real-world problems. Whether it's developing a new neural network architecture or building a full-stack AI application,
                            I am always eager to learn and push the boundaries of technology.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h3 className="text-accent font-semibold mb-2">Education</h3>
                                <p className="text-text-muted">B.Tech Computer Science And Engineering</p>
                                <p className="text-sm text-gray-500">Manipal University Jaipur, <br></br>2022-2026</p>
                            </div>
                            <div>
                                <h3 className="text-accent font-semibold mb-2">Interests</h3>
                                <p className="text-text-muted">Machine Learning, Generative AI, Web Development</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
