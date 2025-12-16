import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const response = await fetch('http://localhost:8000/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error:', error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-32 bg-primary relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-accent/10 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-6 md:flex flex-col">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-main">
                        Get In <span className="text-accent">Touch</span>
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Have a project in mind or want to discuss AI? Feel free to reach out!
                    </p>
                </motion.div>

                <div className="flex flex-col md:flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/3 space-y-8"
                    >
                        <div className="flex items-start space-x-4">
                            <div className="p-3 bg-secondary rounded-lg text-accent">
                                <FiMail size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-text-main mb-1">Email</h3>
                                <p className="text-text-muted">work.sanandkishan.sk@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="p-3 bg-secondary rounded-lg text-accent">
                                <FiMapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-text-main mb-1">Location</h3>
                                <p className="text-text-muted">Jaipur, India</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-full md:w-2/3"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6 bg-secondary/50 p-8 rounded-2xl border border-gray-200 shadow-sm">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-text-muted mb-2">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-primary border border-gray-300 rounded-lg focus:outline-none focus:border-accent text-text-main transition-colors"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-text-muted mb-2">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-primary border border-gray-300 rounded-lg focus:outline-none focus:border-accent text-text-main transition-colors"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-text-muted mb-2">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    className="w-full px-4 py-3 bg-primary border border-gray-300 rounded-lg focus:outline-none focus:border-accent text-text-main transition-colors resize-none"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full py-3 bg-gradient-to-r from-accent to-accent-glow text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-accent/25 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center space-x-2"
                            >
                                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                                {!status && <FiSend />}
                            </button>

                            {status === 'success' && (
                                <p className="text-green-500 text-center">Message sent successfully!</p>
                            )}
                            {status === 'error' && (
                                <p className="text-red-500 text-center">Failed to send message. Please try again.</p>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
