import React from 'react';
import { motion } from 'framer-motion';
import { Video, Zap, Cpu } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <Video className="w-8 h-8" />,
            title: "Niched Editors",
            description: "Every project is handled by an editor who understands your niche. Tech videos, podcasts, coaches, talking-head content. Each style needs a different eye."
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: "Fast Delivery",
            description: "Reels in 48 hours. Long-form videos in a few days. Podcast edits in under a week. No more waiting for weeks to post content."
        },
        {
            icon: <Cpu className="w-8 h-8" />,
            title: "Human + AI Workflow",
            description: "We combine smart AI tools with creative storytelling to give you modern, trend-based edits at affordable pricing."
        }
    ];

    return (
        <section className="py-24 px-6 md:px-12 bg-surface-dark">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose Us?</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="p-10 glass-morphism rounded-3xl bg-surface group hover:border-primary/30 transition-all"
                        >
                            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform text-primary">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
