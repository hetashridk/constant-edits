import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageCircle, Calendar, Plus, Minus, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact = () => {
    const [openFaq, setOpenFaq] = React.useState(0);
    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        style: 'Reels & Shorts',
        message: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        try {
            // Using environment variable for security
            const SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Important for Google Apps Script
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            setStatus('success');
            setFormData({ name: '', email: '', style: 'Reels & Shorts', message: '' });
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const faqs = [
        {
            q: "How fast is delivery?",
            a: "Reels and Shorts are typically delivered in 48 hours. Long-form videos take 3-5 days, and podcasts under a week depending on complexity."
        },
        {
            q: "How many revisions do I get?",
            a: "We offer 2 rounds of creative revisions for free. We want to make sure you're 100% happy with the final result."
        },
        {
            q: "How do I send my footage?",
            a: "Most clients use Google Drive, Dropbox, or WeTransfer. Simply send us the link when you fill out the project brief."
        },
        {
            q: "What about custom pricing?",
            a: "Our starting prices are listed, but every project is unique. For bulk orders or recurring monthly retainers, we offer customized packages."
        }
    ];

    return (
        <section id="contact" className="py-24 px-6 md:px-12 bg-surface-dark">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Tell us about your video. <br /><span className="text-primary italic">We'll take care of the rest.</span></h2>
                        <p className="text-gray-600 text-lg mb-12 max-w-lg">
                            Ready to take your content to the next level? Fill out the form or reach out through your preferred channel.
                        </p>

                        <div className="space-y-6">
                            <a href="#" className="flex items-center gap-6 p-6 glass-morphism rounded-3xl hover:bg-surface transition-all group border border-primary/5 bg-surface/50">
                                <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                                    <Calendar className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold">Book a Call</h4>
                                    <p className="text-sm text-gray-500">Schedule a 15-min discovery session.</p>
                                </div>
                            </a>

                            <a href="#" className="flex items-center gap-6 p-6 glass-morphism rounded-3xl hover:bg-surface transition-all group border border-primary/5 bg-surface/50">
                                <div className="w-14 h-14 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-all">
                                    <MessageCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold">WhatsApp Us</h4>
                                    <p className="text-sm text-gray-500">Fast replies for quick questions.</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-6 p-6 glass-morphism rounded-3xl border border-primary/5 bg-surface/50">
                                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold">Email</h4>
                                    <p className="text-sm text-gray-500">hello@constantedits.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-20">
                            <h3 className="text-2xl font-bold mb-8">Frequently Asked Questions</h3>
                            <div className="space-y-4">
                                {faqs.map((faq, idx) => (
                                    <div key={idx} className="glass-morphism rounded-2xl overflow-hidden border border-primary/5 bg-surface/30">
                                        <button
                                            onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                                            className="w-full flex items-center justify-between p-6 text-left hover:bg-surface transition-colors"
                                        >
                                            <span className="font-semibold">{faq.q}</span>
                                            {openFaq === idx ? <Minus className="w-4 h-4 text-primary" /> : <Plus className="w-4 h-4 text-primary" />}
                                        </button>
                                        <AnimatePresence>
                                            {openFaq === idx && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="px-6 pb-6 text-gray-600 text-sm leading-relaxed"
                                                >
                                                    {faq.a}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="p-10 glass-morphism rounded-[3rem] border border-primary/10 h-fit sticky top-30 bg-surface shadow-2xl relative overflow-hidden"
                    >
                        <h3 className="text-2xl font-bold mb-8">Send a Message</h3>

                        <form onSubmit={handleSubmit} className="space-y-6 transition-all duration-500" style={{ opacity: status === 'success' ? 0 : 1 }}>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-wider text-gray-500 ml-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    className="w-full bg-bg border border-primary/5 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors hover:bg-surface text-primary placeholder:text-gray-400"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-wider text-gray-500 ml-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    className="w-full bg-bg border border-primary/5 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors hover:bg-surface text-primary placeholder:text-gray-400"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-wider text-gray-500 ml-2">Video Style</label>
                                <select
                                    name="style"
                                    value={formData.style}
                                    onChange={handleChange}
                                    className="w-full bg-bg border border-primary/5 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors hover:bg-surface appearance-none text-primary"
                                >
                                    <option>Reels & Shorts</option>
                                    <option>YouTube Long-form</option>
                                    <option>Podcast Editing</option>
                                    <option>UGC & Ads</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-wider text-gray-500 ml-2">Tell us more</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="I have a raw footage of about 20 mins..."
                                    className="w-full bg-bg border border-primary/5 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors hover:bg-surface resize-none text-primary placeholder:text-gray-400"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className={`w-full py-5 text-white rounded-2xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-3 ${status === 'loading' ? "bg-primary/50 cursor-not-allowed" : "bg-primary hover:bg-opacity-95 shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
                                    }`}
                            >
                                {status === 'loading' ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Send Request
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Status Overlays */}
                        <AnimatePresence>
                            {status === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center bg-surface"
                                >
                                    <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                    <p className="text-gray-500 mb-8">We've received your request and will get back to you within 24 hours.</p>
                                    <button
                                        onClick={() => setStatus('idle')}
                                        className="text-primary font-bold hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </motion.div>
                            )}

                            {status === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500 text-sm"
                                >
                                    <AlertCircle className="w-5 h-5" />
                                    <span>Failed to send message. Please try again.</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
