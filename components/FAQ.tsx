
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../constants';
import SectionHeader from './SectionHeader';

const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section id="faq" className="py-24 bg-[#0A0A0A]">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionHeader title="Frequently Asked Questions" subtitle="Quick answers to common questions about our process, pricing, and services." />
        
        <div className="space-y-4">
          {FAQS.map((faq) => (
            <div key={faq.id} className="border-b border-zinc-800">
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between py-6 text-left hover:text-amber-400 transition-colors"
              >
                <span className="text-lg md:text-xl font-semibold pr-8">{faq.question}</span>
                <div className={`flex-shrink-0 transition-transform duration-300 ${openId === faq.id ? 'rotate-180 text-amber-400' : ''}`}>
                  {openId === faq.id ? <Minus size={24} /> : <Plus size={24} />}
                </div>
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 text-gray-400 leading-relaxed text-lg">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
