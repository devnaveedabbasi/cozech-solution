
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#0A0A0A]">
      <div className="container mx-auto px-6">
        <SectionHeader 
          title="Our Premium Services" 
          subtitle="From concept to completion, we provide end-to-end digital solutions that drive results." 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group glass p-8 rounded-2xl border border-white/5 hover:border-amber-400/30 transition-all"
            >
              <div className="w-14 h-14 bg-amber-400/10 rounded-xl flex items-center justify-center mb-6 text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-all">
                <Icon name={service.icon} size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-amber-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
