import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-50 select-none">
            {/* Soft Floating Shapes */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full mix-blend-multiply filter blur-3xl"
                    style={{
                        width: Math.random() * 400 + 200,
                        height: Math.random() * 400 + 200,
                        backgroundColor: i % 2 === 0 ? 'var(--color-primary)' : 'var(--color-secondary)',
                        opacity: 0.03 + (Math.random() * 0.04),
                    }}
                    animate={{
                        x: [
                            `${Math.random() * 100}%`,
                            `${Math.random() * 100}%`,
                            `${Math.random() * 100}%`
                        ],
                        y: [
                            `${Math.random() * 100}%`,
                            `${Math.random() * 100}%`,
                            `${Math.random() * 100}%`
                        ],
                        scale: [1, 1.2, 0.9, 1.1, 1],
                    }}
                    transition={{
                        duration: Math.random() * 20 + 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}

            {/* Subtle Gradient Mesh Base */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(253,251,247,0)_0%,rgba(253,251,247,1)_100%)]"></div>
        </div>
    );
};

export default AnimatedBackground;
