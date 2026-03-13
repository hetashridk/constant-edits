import React from 'react';
import { motion } from 'framer-motion';

const TrustedBy = () => {
    const clients = [
        { name: "GROWW", subtitle: "Digital Growth Agency" },
        { name: "FYER", subtitle: "Innovation Media" },
    ];

    return (
        <section className="py-12 border-y border-primary/5 bg-surface/30 px-6 md:px-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
                <div className="text-center md:text-left shrink-0">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Trusted By</span>
                    <h3 className="text-xl font-bold text-primary mt-1">Industry Leaders</h3>
                </div>

                <div className="flex items-center gap-16 md:gap-32">
                    {clients.map((client, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2, duration: 0.6 }}
                            className="group cursor-default relative"
                        >
                            <div className="flex flex-col items-center">
                                <span className="text-3xl md:text-5xl font-black tracking-tighter text-primary/10 group-hover:text-primary transition-all duration-700 ease-out transform group-hover:scale-110">
                                    {client.name}
                                </span>
                                <div className="h-0.5 w-0 bg-secondary mt-1 group-hover:w-full transition-all duration-500" />
                                <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-secondary mt-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    {client.subtitle}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustedBy;
