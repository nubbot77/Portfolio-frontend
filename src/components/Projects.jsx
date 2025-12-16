import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
    const projects = [
        {
            title: "AI Image Classifier",
            description: "A deep learning model trained on ImageNet to classify objects with 95% accuracy. Deployed as a web app using FastAPI and React.",
            tags: ["Python", "PyTorch", "React", "FastAPI"],
            github: "https://github.com",
            demo: "https://demo.com",
            image: "https://via.placeholder.com/600x400"
        },
        {
            title: "RAG Chatbot",
            description: "Context-aware chatbot using LangChain and OpenAI. Can answer questions based on uploaded PDF documents.",
            tags: ["LangChain", "OpenAI", "Streamlit", "Python"],
            github: "https://github.com",
            demo: "https://demo.com",
            image: "https://via.placeholder.com/600x400"
        },
        {
            title: "Recommendation Engine",
            description: "Movie recommendation system using collaborative filtering and matrix factorization. Built with scikit-learn.",
            tags: ["Python", "Scikit-learn", "Pandas", "Flask"],
            github: "https://github.com",
            demo: "https://demo.com",
            image: "https://via.placeholder.com/600x400"
        },
        {
            title: "Portfolio Website",
            description: "Modern portfolio website built with React and Tailwind CSS. Features dark mode, smooth scrolling, and animations.",
            tags: ["React", "Tailwind CSS", "Framer Motion"],
            github: "https://github.com",
            demo: "https://demo.com",
            image: "https://via.placeholder.com/600x400"
        }
    ];

    return (
        <section id="projects" className="py-32 bg-secondary/50 font-mono">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-main">
                        Featured <span className="text-accent">Projects</span>
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Here are some of the projects I've worked on, ranging from ML models to full-stack web applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-primary rounded-xl overflow-hidden border border-gray-200 hover:border-accent/50 transition-all group shadow-md hover:shadow-xl"
                        >
                            <div className="relative overflow-hidden h-48">
                                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-text-main group-hover:text-accent transition-colors">{project.title}</h3>
                                    <div className="flex space-x-3">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-main transition-colors">
                                            <FiGithub size={20} />
                                        </a>
                                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-main transition-colors">
                                            <FiExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>

                                <p className="text-text-muted mb-6 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, idx) => (
                                        <span key={idx} className="px-3 py-1 text-xs font-medium bg-secondary text-accent rounded-full border border-accent/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
