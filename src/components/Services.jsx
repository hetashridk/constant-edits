import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Play, Mic, Video, Layout, Palette } from 'lucide-react';

const Services = () => {
    const items = [
        { icon: <Scissors />, title: "Short Form Reels & Shorts", price: "$25", desc: "For creators who want to post daily without burnout." },
        { icon: <Play />, title: "YouTube Long-form Editing", price: "$120", desc: "Real storytelling that keeps your audience engaged." },
        { icon: <Mic />, title: "Podcast Editing & Teasers", price: "$80", desc: "Crystal clear audio and dynamic video versions." },
        { icon: <Video />, title: "UGC & Ad Videos", price: "$150", desc: "High conversion edits for brands and agencies." },
        { icon: <Palette />, title: "Thumbnails & Branding", price: "$15", desc: "High CTR designs that grab immediate attention." },
        { icon: <Layout />, title: "Platform Exports", price: "Inc.", desc: "Everything is delivered ready to post on all platforms." }
    ];

    return (
        <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">Our Services</h2>
                <p className="text-gray-500 max-w-2xl mx-auto italic">
                    Whatever your content style, we have a specialist editor ready.
                </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        className="p-8 glass-morphism rounded-3xl relative overflow-hidden group border border-primary/5 hover:border-primary/20 bg-surface transition-all shadow-sm hover:shadow-md"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 group-hover:scale-125 transition-all text-primary">
                            {item.icon}
                        </div>

                        <h3 className="text-xl font-bold mb-3 pr-8">{item.title}</h3>
                        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                            {item.desc}
                        </p>

                        <div className="flex items-end justify-between mt-auto">
                            <div>
                                <span className="text-[10px] text-gray-500 block uppercase mb-1">Starting from</span>
                                <span className="text-2xl font-extrabold text-primary">{item.price}</span>
                            </div>
                            <button className="text-primary text-sm font-bold flex items-center gap-1 group/btn hover:underline transition-all">
                                Learn More
                                <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center group-hover/btn:translate-x-1 transition-transform">
                                    <span className="text-[10px] text-primary">→</span>
                                </div>
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-16 text-center">
                <div className="inline-block p-1 glass-morphism rounded-2xl bg-surface">
                    <button className="px-8 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary-90 transition-all shadow-lg shadow-primary/20">
                        See Full Services
                    </button>
                </div>
                <p className="mt-6 text-xs text-gray-500">
                    *Pricing depends on footage quality, length, and complexity.
                </p>
            </div>
        </section>
    );
};

export default Services;
