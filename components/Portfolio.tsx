
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { PORTFOLIO } from '../constants';
import { PortfolioItem } from '../types';
import SectionHeader from './SectionHeader';

const CATEGORIES = ['All', 'WordPress', 'Shopify', 'Custom', 'Design'] as const;

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<typeof CATEGORIES[number]>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const filteredItems = filter === 'All' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <SectionHeader 
          title="Our Latest Projects" 
          subtitle="Explore our portfolio of successful digital transformations across various platforms." 
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === cat 
                  ? 'bg-amber-400 text-black' 
                  : 'bg-zinc-900 text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setSelectedProject(item)}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <span className="text-amber-400 text-sm font-bold uppercase tracking-wider mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-white font-semibold">
                    View Project <ExternalLink size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-zinc-900 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black transition-colors"
              >
                <X size={24} />
              </button>
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2">
                  <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover min-h-[300px]" />
                </div>
                <div className="md:w-1/2 p-8 md:p-12">
                  <span className="text-amber-400 font-bold text-sm uppercase mb-4 block">
                    {selectedProject.category} Project
                  </span>
                  <h2 className="text-3xl font-bold mb-6">{selectedProject.title}</h2>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    {selectedProject.description} 
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                  </p>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm border-b border-zinc-800 pb-2">
                      <span className="text-gray-500">Client</span>
                      <span>Fortune 500 Co.</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-zinc-800 pb-2">
                      <span className="text-gray-500">Industry</span>
                      <span>Technology</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-zinc-800 pb-2">
                      <span className="text-gray-500">Timeline</span>
                      <span>2 Months</span>
                    </div>
                  </div>
                  <button className="w-full py-4 bg-amber-400 text-black font-bold rounded-xl hover:bg-amber-500 transition-colors">
                    Visit Live Website
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
