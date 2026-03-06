import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Calendar, Plus, Minus } from 'lucide-react';

const Contact = () => {
    const [openFaq, setOpenFaq] = React.useState(0);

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
        <section id="contact" className="py-24 px-6 md:px-12 bg-surface/10">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Tell us about your video. <br /><span className="text-primary italic">We'll take care of the rest.</span></h2>
                        <p className="text-gray-400 text-lg mb-12 max-w-lg">
                            Ready to take your content to the next level? Fill out the form or reach out through your preferred channel.
                        </p>

                        <div className="space-y-6">
                            <a href="#" className="flex items-center gap-6 p-6 glass-morphism rounded-3xl hover:bg-white/5 transition-all group border border-white/5">
                                <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                                    <Calendar className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold">Book a Call</h4>
                                    <p className="text-sm text-gray-500">Schedule a 15-min discovery session.</p>
                                </div>
                            </a>

                            <a href="#" className="flex items-center gap-6 p-6 glass-morphism rounded-3xl hover:bg-white/5 transition-all group border border-white/5">
                                <div className="w-14 h-14 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-all">
                                    <MessageCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold">WhatsApp Us</h4>
                                    <p className="text-sm text-gray-500">Fast replies for quick questions.</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-6 p-6 glass-morphism rounded-3xl border border-white/5">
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
                                    <div key={idx} className="glass-morphism rounded-2xl overflow-hidden border border-white/5">
                                        <button
                                            onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                                            className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                                        >
                                            <span className="font-semibold">{faq.q}</span>
                                            {openFaq === idx ? <Minus className="w-4 h-4 text-primary" /> : <Plus className="w-4 h-4 text-primary" />}
                                        </button>
                                        {openFaq === idx && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                className="px-6 pb-6 text-gray-400 text-sm leading-relaxed"
                                            >
                                                {faq.a}
                                            </motion.div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-10 glass-morphism rounded-[3rem] border border-white/10 h-fit sticky top-30"
                    >
                        <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-wider text-gray-500 ml-2">Your Name</label>
                                <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors hover:bg-white/10" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-wider text-gray-500 ml-2">Email Address</label>
                                <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors hover:bg-white/10" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-wider text-gray-500 ml-2">Video Style</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors hover:bg-white/10 appearance-none text-gray-400">
                                    <option>Reels & Shorts</option>
                                    <option>YouTube Long-form</option>
                                    <option>Podcast Editing</option>
                                    <option>UGC & Ads</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-wider text-gray-500 ml-2">Tell us more</label>
                                <textarea rows="4" placeholder="I have a raw footage of about 20 mins..." className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors hover:bg-white/10 resize-none"></textarea>
                            </div>
                            <button type="submit" className="w-full py-5 bg-primary rounded-2xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                                Send Request
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
