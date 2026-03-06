import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] animate-pulse delay-1000" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl z-10"
            >
                <span className="inline-block glass-morphism px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 text-primary">
                    Your Videos, Edited by Specialists
                </span>

                <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-6">
                    Stress Free <span className="text-gradient">Video Editing</span> for Creators Who Want to Grow
                </h1>

                <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Fast delivery. Real storytelling. Affordable pricing. Edited by experts in your niche so you can stay consistent without stress.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#contact" className="w-full sm:w-auto">
                        <button className="w-full px-8 py-4 bg-primary rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                            Let's Do It
                        </button>
                    </a>
                    <a href="#portfolio" className="w-full sm:w-auto">
                        <button className="w-full px-8 py-4 glass-morphism rounded-xl font-bold text-lg hover:bg-white/5 transition-colors">
                            View Portfolio
                        </button>
                    </a>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="mt-16 w-full max-w-5xl glass-morphism rounded-2xl aspect-video overflow-hidden shadow-2xl border border-white/10"
            >
                <div className="w-full h-full flex items-center justify-center bg-surface relative group">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-left">
                        <h3 className="text-2xl font-bold mb-2">Constant Edits Showreel</h3>
                        <p className="text-gray-300">Watch how we transform raw footage into viral hits.</p>
                    </div>
                    <div className="w-20 h-20 bg-primary/80 rounded-full flex items-center justify-center cursor-pointer group-hover:scale-110 transition-transform">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
