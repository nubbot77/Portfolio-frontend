import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaReact, FaJs, FaGitAlt, FaDocker } from 'react-icons/fa';
import { SiMysql, SiTailwindcss, SiOllama, SiTensorflow, SiFastapi, SiScikitlearn, SiOpenai, SiHuggingface, SiLangchain } from 'react-icons/si';

const Skills = () => {
    const skills = [
        {
            category: "Languages", items: [
                { name: "Python", icon: <FaPython className="text-yellow-400" /> },
                { name: "JavaScript", icon: <FaJs className="text-yellow-300" /> },
                { name: "SQL", icon: <SiMysql className="text-blue-400" /> },
            ]
        },
        {
            category: "ML / DL", items: [
                // { name: "PyTorch", icon: <SiPytorch className="text-orange-500" /> },
                { name: "TensorFlow", icon: <SiTensorflow className="text-orange-400" /> },
                { name: "Scikit-learn", icon: <SiScikitlearn className="text-blue-400" /> },
            ]
        },
        {
            category: "Gen AI", items: [
                { name: "LangChain", icon: <SiLangchain className="text-green-500" /> },
                { name: "Llama API", icon: <SiOllama className="text-text-main" /> },
                { name: "Hugging Face", icon: <SiHuggingface className="text-yellow-500" /> },
            ]
        },
        {
            category: "Web Dev", items: [
                { name: "React", icon: <FaReact className="text-cyan" /> },
                { name: "FastAPI", icon: <SiFastapi className="text-teal-400" /> },
                { name: "Tailwind", icon: <SiTailwindcss className="text-cyan" /> },
            ]
        },
    ];

    return (
        <section id="skills" className="py-32 bg-primary font-mono">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-main">
                        Technical <span className="text-accent">Skills</span>
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        A showcase of the technologies and tools I use to build intelligent applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-secondary/50 p-6 rounded-xl border border-gray-200 hover:border-accent/30 transition-colors shadow-sm"
                        >
                            <h3 className="text-xl font-semibold mb-6 text-center text-accent">{category.category}</h3>
                            <div className="space-y-4">
                                {category.items.map((skill, idx) => (
                                    <div key={idx} className="flex items-center space-x-3 bg-primary p-3 rounded-lg hover:bg-white hover:shadow-md transition-all">
                                        <div className="text-2xl">{skill.icon}</div>
                                        <span className="text-text-main font-medium">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
