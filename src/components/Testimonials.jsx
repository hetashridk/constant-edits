import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        {
            text: "Constant Edits helped me stay consistent on YouTube without stress.",
            author: "Tech Creator",
            role: "500k+ Subscribers"
        },
        {
            text: "Our clinic videos finally look professional and trustworthy.",
            author: "Dr. Sarah",
            role: "Wellness Clinic Owner"
        },
        {
            text: "Fast delivery and very easy communication.",
            author: "Alex Rivers",
            role: "Podcast Host"
        }
    ];

    return (
        <section className="py-24 px-6 md:px-12 bg-surface-dark">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
                    <p className="text-gray-600">Join 200+ creators growing with better editing.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-10 glass-morphism rounded-[2.5rem] relative"
                        >
                            <Quote className="absolute top-8 right-8 text-primary opacity-10 w-12 h-12" />
                            <p className="text-xl leading-relaxed mb-10 italic text-primary/80">
                                "{review.text}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary" />
                                <div>
                                    <h4 className="font-bold">{review.author}</h4>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">{review.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-gray-600 text-sm">
                        More testimonials coming from creators and brands we have worked with.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
