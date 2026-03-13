import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
    const steps = [
        { title: "Share your footage and idea", icon: "1" },
        { title: "We edit with your style and brand", icon: "2" },
        { title: "You review and request revisions", icon: "3" },
        { title: "Final video delivered ready to post", icon: "4" }
    ];

    return (
        <section className="py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary">How It Works</h2>
                    <p className="text-gray-600">Simple. Fast. Reliable.</p>
                </div>

                <div className="grid md:grid-cols-4 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-1/4 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/10 to-transparent -z-10" />

                    {steps.map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center group">
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="w-16 h-16 rounded-2xl glass-morphism border border-primary/30 flex items-center justify-center text-2xl font-bold text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                            >
                                {step.icon}
                            </motion.div>
                            <h3 className="text-lg font-semibold leading-snug px-4">
                                {step.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
