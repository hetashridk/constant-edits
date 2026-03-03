import React from 'react';
import { motion } from 'framer-motion';
import { User, Rocket, Headphones, Target } from 'lucide-react';

const WhoWeHelp = () => {
    const categories = [
        { icon: <User />, label: 'Content Creators', color: 'primary' },
        { icon: <Rocket />, label: 'YouTubers', color: 'secondary' },
        { icon: <Headphones />, label: 'Podcasters', color: 'primary' },
        { icon: <Target />, label: 'Coaches & Brands', color: 'secondary' },
    ];

    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="md:w-1/2">
                    <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                        If you are struggling with editing, <span className="text-primary italic">Constant Edits</span> is built for you.
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                        If you are a content creator, coach, YouTuber, clinic owner, or car brand trying to post consistently but struggling with editing, we've got you covered.
                    </p>
                    <div className="p-6 glass-morphism rounded-2xl border-l-4 border-primary">
                        <p className="text-xl font-medium text-white">
                            "You focus on ideas. <span className="text-primary">We handle the editing.</span>"
                        </p>
                    </div>
                </div>

                <div className="md:w-1/2 grid grid-cols-2 gap-4">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="p-8 glass-morphism rounded-3xl flex flex-col items-center justify-center text-center group transition-all hover:bg-white/5"
                        >
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-colors ${idx % 2 === 0 ? 'bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white' : 'bg-secondary/20 text-secondary group-hover:bg-secondary group-hover:text-white'}`}>
                                {cat.icon}
                            </div>
                            <span className="font-semibold text-sm uppercase tracking-wider">{cat.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhoWeHelp;
