import React from 'react';
import { motion } from 'framer-motion';

const Portfolio = () => {
    const projects = [
        { title: "Dynamic Shorts", category: "Reels", color: "from-primary/40" },
        { title: "Story-driven Podcast", category: "Podcast", color: "from-secondary/40" },
        { title: "High-impact YouTube", category: "Long-form", color: "from-primary/40" },
        { title: "UGC Ad Campaign", category: "Ads", color: "from-secondary/40" },
    ];

    return (
        <section id="portfolio" className="py-24 px-6 md:px-12 bg-dark">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="md:w-2/3">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Portfolio Preview</h2>
                        <p className="text-gray-400 text-lg">
                            From raw clips to real stories. Watch how creators, brands, and professionals transformed their content with <span className="text-white font-semibold">Constant Edits</span>.
                        </p>
                    </div>
                    <button className="px-8 py-4 glass-morphism rounded-2xl font-bold hover:bg-white/5 transition-all">
                        View Full Portfolio
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="aspect-[9/16] rounded-3xl overflow-hidden glass-morphism relative group cursor-pointer"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-t ${project.color} to-transparent opacity-60`} />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                                    <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 p-6">
                                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">{project.category}</span>
                                <h3 className="text-xl font-bold">{project.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 p-8 glass-morphism rounded-3xl border border-white/5 text-center">
                    <p className="text-gray-400 italic">
                        "Every edit is customised to the creator’s style and audience."
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
