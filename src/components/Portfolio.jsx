import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const Portfolio = () => {
    const clients = [
        {
            id: 1,
            name: "Dr Sapna Skin",
            title: "Expert Dermatologist",
            description: "Transforming medical expertise into engaging skincare education.",
            videos: [
                { id: 101, title: "Acne Myths Debunked", category: "Education", color: "from-blue-500/20" },
                { id: 102, title: "Morning Routine", category: "Routine", color: "from-purple-500/20" },
                { id: 103, title: "Client Transformation", category: "Results", color: "from-cyan-500/20" },
                { id: 104, title: "Skincare Science", category: "Deep Dive", color: "from-indigo-500/20" },
                { id: 105, title: "Quick Tips", category: "Shorts", color: "from-blue-400/20" },
                { id: 106, title: "The Perfect SPF", category: "Review", color: "from-cyan-400/20" },
                { id: 107, title: "Chemical Peels 101", category: "Education", color: "from-purple-400/20" },
                { id: 108, title: "Nighttime Care", category: "Routine", color: "from-blue-600/20" },
                { id: 109, title: "Winter Skin Solved", category: "Seasonal", color: "from-indigo-600/20" },
            ]
        },
        {
            id: 2,
            name: "Maitri Shah",
            title: "Content Creator",
            description: "High-energy lifestyle and fashion content redefined.",
            videos: [
                { id: 201, title: "Vibe Check", category: "Lifestyle", color: "from-pink-500/20" },
                { id: 202, title: "Fashion Week Recap", category: "Travel", color: "from-rose-500/20" },
                { id: 203, title: "Get Ready With Me", category: "Beauty", color: "from-orange-500/20" },
                { id: 204, title: "Brand Collab", category: "Commercial", color: "from-red-500/20" },
                { id: 205, title: "Daily Vlog", category: "Real Life", color: "from-pink-400/20" },
                { id: 206, title: "Wardrobe Essentials", category: "Fashion", color: "from-rose-400/20" },
            ]
        },
        {
            id: 3,
            name: "Niotish Banka",
            title: "Finance Strategist",
            description: "Making complex financial concepts simple and viral.",
            videos: [
                { id: 301, title: "Investing 101", category: "Finance", color: "from-emerald-500/20" },
                { id: 302, title: "Market Analysis", category: "Business", color: "from-green-500/20" },
                { id: 303, title: "Wealth Building", category: "Strategy", color: "from-teal-500/20" },
                { id: 304, title: "Tax Secrets", category: "Edu-tainment", color: "from-green-600/20" },
                { id: 305, title: "Stock Picks", category: "Highlights", color: "from-emerald-400/20" },
            ]
        },
        {
            id: 4,
            name: "AlyssaAllton",
            title: "Travel & Adventure",
            description: "Cinematic journeys across the globe.",
            videos: [
                { id: 401, title: "Bali Escape", category: "Cinematic", color: "from-amber-500/20" },
                { id: 402, title: "Solo Backpacking", category: "Adventure", color: "from-orange-600/20" },
                { id: 403, title: "Local Eats", category: "Culture", color: "from-yellow-500/20" },
                { id: 404, title: "Equipment Talk", category: "Tech", color: "from-amber-600/20" },
                { id: 405, title: "Hidden Gems", category: "Travel", color: "from-orange-400/20" },
            ]
        },
        {
            id: 5,
            name: "Dr Rey",
            title: "Health & Wellness",
            description: "Scientific wellness for the modern era.",
            videos: [
                { id: 501, title: "Mental Health", category: "Wellness", color: "from-indigo-500/20" },
                { id: 502, title: "Biohacking", category: "Science", color: "from-violet-500/20" },
                { id: 503, title: "Sleep Optimization", category: "Guide", color: "from-blue-600/20" },
                { id: 504, title: "Nuance of Nutrition", category: "Deep Dive", color: "from-purple-600/20" },
                { id: 505, title: "Q&A Session", category: "Community", color: "from-indigo-400/20" },
            ]
        },
        {
            id: 6,
            name: "SkinOQ",
            title: "Dermaceutical Brand",
            description: "Elevating brand identity through visual excellence.",
            videos: [
                { id: 601, title: "Product Launch", category: "Ad", color: "from-lime-500/20" },
                { id: 602, title: "Serum Science", category: "Technical", color: "from-green-400/20" },
                { id: 603, title: "Customer Reviews", category: "Social Proof", color: "from-emerald-500/20" },
                { id: 604, title: "Behind the Brand", category: "History", color: "from-lime-600/20" },
                { id: 605, title: "Store Tour", category: "Retail", color: "from-green-600/20" },
            ]
        }
    ];

    const [activeClient, setActiveClient] = useState(clients[0]);
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section id="portfolio" ref={sectionRef} className="py-32 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
            {/* Premium Animated Background */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] animate-pulse-slow" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    {/* Sticky Sidebar Navigation */}
                    <div className="lg:sticky lg:top-32 w-full lg:w-1/3">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Partners</span>
                            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter leading-none">
                                The <span className="text-gradient">Portfolio.</span>
                            </h2>
                            
                            <div className="space-y-4 mt-12">
                                {clients.map((client) => (
                                    <button
                                        key={client.id}
                                        onClick={() => setActiveClient(client)}
                                        className={`group flex items-start gap-4 text-left w-full transition-all duration-500 py-4 px-6 rounded-2xl ${
                                            activeClient.id === client.id 
                                            ? "bg-white/5 border border-white/10" 
                                            : "hover:bg-white/2 border border-transparent"
                                        }`}
                                    >
                                        <div className={`mt-1.5 w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                                            activeClient.id === client.id ? "bg-primary scale-150" : "bg-white/20"
                                        }`} />
                                        <div>
                                            <h3 className={`text-xl font-bold transition-all duration-500 leading-none mb-2 ${
                                                activeClient.id === client.id ? "text-white" : "text-white/30 group-hover:text-white/60"
                                            }`}>
                                                {client.name}
                                            </h3>
                                            {activeClient.id === client.id && (
                                                <motion.p 
                                                    initial={{ opacity: 0, y: 5 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className="text-white/50 text-sm leading-relaxed"
                                                >
                                                    {client.title}
                                                </motion.p>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Main Content Area */}
                    <div className="w-full lg:w-2/3">
                        <div className="min-h-[700px]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeClient.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                    className="space-y-12"
                                >
                                    <div className="mb-0">
                                        <p className="text-2xl text-white/80 leading-relaxed font-light italic">
                                            "{activeClient.description}"
                                        </p>
                                    </div>

                                    {/* Bento-style Grid - Now Scalable */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 auto-rows-max">
                                        {activeClient.videos.map((video, idx) => {
                                            if (idx === 0) {
                                                // Large Featured Card
                                                return (
                                                    <motion.div 
                                                        key={video.id}
                                                        layout
                                                        whileHover={{ scale: 0.98 }}
                                                        className="md:col-span-2 lg:col-span-4 lg:row-span-2 aspect-[9/16] md:aspect-auto md:min-h-[600px] rounded-[32px] overflow-hidden glass-morphism border border-white/10 relative group cursor-pointer"
                                                    >
                                                        <div className={`absolute inset-0 bg-gradient-to-t ${video.color} to-transparent opacity-40 group-hover:opacity-60 transition-all duration-700`} />
                                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/40 backdrop-blur-[4px]">
                                                            <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-500">
                                                                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2" />
                                                            </div>
                                                        </div>
                                                        <div className="absolute bottom-0 left-0 p-10 w-full">
                                                            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block">{video.category}</span>
                                                            <h3 className="text-3xl font-bold">{video.title}</h3>
                                                        </div>
                                                    </motion.div>
                                                );
                                            }

                                            // Smaller Cards
                                            return (
                                                <motion.div
                                                    key={video.id}
                                                    layout
                                                    whileHover={{ y: -8, scale: 1.02 }}
                                                    className={`lg:col-span-2 rounded-[24px] overflow-hidden glass-morphism border border-white/10 relative group cursor-pointer aspect-[9/16] md:aspect-auto md:h-[288px]`}
                                                >
                                                    <div className={`absolute inset-0 bg-gradient-to-t ${video.color} to-transparent opacity-30 group-hover:opacity-50 transition-all duration-700`} />
                                                    <div className="absolute bottom-0 left-0 p-6 w-full">
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1 block">{video.category}</span>
                                                        <h4 className="text-sm font-bold truncate group-hover:text-white transition-colors">{video.title}</h4>
                                                    </div>
                                                    <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* CTA - integrated more naturally */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="mt-20 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8"
                        >
                            <div>
                                <h4 className="text-xl font-bold mb-2">Ready to be our next success story?</h4>
                                <p className="text-white/40">Join 50+ creators who scaled their content with us.</p>
                            </div>
                            <button className="px-10 py-5 bg-primary text-white font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 hover:shadow-primary/30">
                                Get Started Now
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
