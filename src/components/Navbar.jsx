import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism py-4 px-6 md:px-12 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">C</div>
                <span className="text-xl font-bold tracking-tight">Constant <span className="text-primary italic">Edits</span></span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                <a href="#" className="hover:text-primary transition-colors">Home</a>
                <a href="#services" className="hover:text-primary transition-colors">Services</a>
                <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
                <a href="#about" className="hover:text-primary transition-colors">About</a>
                <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </div>

            <a href="#contact">
                <button className="bg-primary hover:bg-opacity-90 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all">
                    Let's Do It
                </button>
            </a>
        </nav>
    );
};

export default Navbar;
