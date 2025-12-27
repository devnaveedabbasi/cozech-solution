
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const TYPING_WORDS = ["WordPress Websites", "Shopify Solutions", "Custom Development", "UI/UX Design"];

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  // Typewriter Effect
  useEffect(() => {
    if (subIndex === TYPING_WORDS[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % TYPING_WORDS.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0A0A0A]">
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-amber-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6 bg-amber-400/5">
            Your Digital Success Partner
          </span>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            Elevate Your Business with <br />
            <span className="text-amber-400">
              {TYPING_WORDS[index].substring(0, subIndex)}
              <span className="animate-pulse">|</span>
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            We craft high-performance digital solutions that combine cutting-edge technology 
            with stunning design to help your business thrive in the modern world.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-4 bg-amber-400 text-black rounded-full font-bold flex items-center justify-center gap-2 hover:bg-amber-500 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-400/20"
              aria-label="Get Free Consultation"
            >
              Get Free Consultation <ArrowRight size={20} />
            </a>
            <a 
              href="#portfolio" 
              className="w-full sm:w-auto px-8 py-4 glass text-white rounded-full font-bold hover:bg-white/10 transition-all border border-white/10"
              aria-label="View Our Portfolio"
            >
              View Our Portfolio
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
