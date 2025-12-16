import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="bg-secondary py-8 border-t border-gray-200">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <p className="text-text-muted text-sm">
                        © {new Date().getFullYear()}
                    </p>
                </div>

                <div className="flex space-x-6 mb-4 md:mb-0">
                    <a href="https://github.com/nubbot77" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-main transition-colors">
                        <FiGithub size={20} />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-main transition-colors">
                        <FiLinkedin size={20} />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-main transition-colors">
                        <FiTwitter size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
