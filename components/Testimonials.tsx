
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import SectionHeader from './SectionHeader';

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeader title="What Clients Say" subtitle="Read feedback from businesses that have experienced the Cozet Solution advantage." />

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode='wait'>
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-zinc-900/50 p-10 md:p-16 rounded-3xl border border-white/5 relative"
            >
              <Quote className="absolute top-8 left-8 text-amber-400/20" size={80} />
              
              <div className="relative z-10">
                <div className="flex gap-1 mb-6">
                  {[...Array(TESTIMONIALS[active].rating)].map((_, i) => (
                    <Star key={i} className="text-amber-400 fill-amber-400" size={18} />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-gray-200 italic mb-10 leading-relaxed">
                  "{TESTIMONIALS[active].text}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={TESTIMONIALS[active].avatar} 
                    alt={TESTIMONIALS[active].name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-amber-400"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-white">{TESTIMONIALS[active].name}</h4>
                    <p className="text-gray-400 text-sm">
                      {TESTIMONIALS[active].role}, <span className="text-amber-400">{TESTIMONIALS[active].company}</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-10">
            <button 
              onClick={prev}
              className="p-3 glass rounded-full hover:bg-amber-400 hover:text-black transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="p-3 glass rounded-full hover:bg-amber-400 hover:text-black transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
