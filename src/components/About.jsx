import React from 'react';
import { motion } from 'framer-motion';
import { Users, Sparkles, Clock } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-24 px-6 md:px-12 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2"
                    >
                        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
                        <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                            Solving the <span className="text-gradient">Time Gap</span> for Modern Creators
                        </h2>
                        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p>
                                Constant Edits was started to solve one simple problem: <span className="text-primary font-bold">Creators had ideas but no time to edit.</span>
                            </p>
                            <p>
                                We saw talented people burning out or staying stagnant because they were spending 10+ hours on a single video. That's where we stepped in.
                            </p>
                            <p>
                                So we built a team of specialized editors, each focused on one niche, using AI tools and storytelling techniques to deliver fast, affordable, high-quality edits.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
                            <div className="flex items-start gap-4 p-6 glass-morphism rounded-2xl border border-primary/5 bg-surface shadow-sm">
                                <div className="bg-primary/20 p-3 rounded-lg text-primary">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1">Expert Team</h4>
                                    <p className="text-sm text-gray-500">Niche-specialized editors.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-6 glass-morphism rounded-2xl border border-primary/5 bg-surface shadow-sm">
                                <div className="bg-secondary/20 p-3 rounded-lg text-secondary">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1">Fast Delivery</h4>
                                    <p className="text-sm text-gray-500">24-48h turnaround.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative z-10 rounded-[3rem] overflow-hidden border-4 border-primary/5 shadow-2xl bg-surface">
                            <div className="aspect-[4/5] bg-surface flex items-center justify-center">
                                {/* Team image placeholder */}
                                <div className="text-center p-12">
                                    <Sparkles className="w-16 h-16 text-primary mx-auto mb-6 opacity-20" />
                                    <p className="text-gray-500 italic">"Our team photos coming soon - but our passion is visible in every edit."</p>
                                </div>
                            </div>
                        </div>

                        {/* Decorative background circle */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10" />
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
