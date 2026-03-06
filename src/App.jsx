import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhoWeHelp from './components/WhoWeHelp';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import HowItWorks from './components/HowItWorks';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-dark min-h-screen text-white">
      <Navbar />
      <main>
        <Hero />
        <WhoWeHelp />
        <WhyChooseUs />
        <Services />
        <Portfolio />
        <Testimonials />
        <HowItWorks />
        <About />
        <Contact />

        {/* Contact CTA Section */}
        <section className="py-24 px-6 md:px-12 text-center bg-gradient-to-b from-dark to-primary/10">
          <div className="max-w-4xl mx-auto p-12 glass-morphism rounded-[3rem] border border-primary/20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Your next video deserves better editing.</h2>
            <p className="text-xl text-gray-400 mb-10">
              Let Constant Edits handle the work while you focus on creating.
            </p>
            <a href="#contact">
              <button className="px-10 py-5 bg-primary rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                Let's Do It
              </button>
            </a>
          </div>
        </section>
      </main>

      <footer className="py-20 px-6 md:px-12 glass-morphism">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="md:max-w-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">C</div>
              <span className="text-xl font-bold tracking-tight">Constant <span className="text-primary italic">Edits</span></span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Constant Edits – Fast Edits. Real Stories. Constant Growth.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="font-bold mb-6">Pages</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Reels & Shorts</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Long-form</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Podcast</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">UGC Ads</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Social</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-20 pt-10 flex flex-col sm:row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {currentYear} Constant Edits. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
