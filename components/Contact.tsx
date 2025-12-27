
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', service: 'WordPress', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <SectionHeader title="Start Your Journey" subtitle="Ready to take your business to the next level? Get in touch today for a free consultation." />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-3xl"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-amber-400 rounded-full flex items-center justify-center mb-6 text-black">
                  <Send size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Message Sent Successfully!</h3>
                <p className="text-gray-400">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-amber-400 font-bold underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={e => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Service Needed</label>
                  <select 
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors appearance-none text-gray-300"
                    value={formState.service}
                    onChange={e => setFormState({...formState, service: e.target.value})}
                  >
                    <option>WordPress Development</option>
                    <option>Shopify Solutions</option>
                    <option>Custom Web App</option>
                    <option>Graphic Design</option>
                    <option>Digital Marketing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Your Message</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                    placeholder="Tell us about your project..."
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-amber-400 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-amber-500 transition-all shadow-lg shadow-amber-400/10"
                >
                  Send Message <Send size={20} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info & Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col space-y-12"
          >
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-amber-400/10 rounded-2xl flex items-center justify-center text-amber-400 flex-shrink-0">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-white">Email Us</h4>
                  <p className="text-gray-400 mb-1">Our team is here to help.</p>
                  <a href="mailto:hello@cozet.solution" className="text-amber-400 font-semibold hover:underline">hello@cozet.solution</a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-amber-400/10 rounded-2xl flex items-center justify-center text-amber-400 flex-shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-white">Call Us</h4>
                  <p className="text-gray-400 mb-1">Mon-Fri from 9am to 6pm.</p>
                  <a href="tel:+1234567890" className="text-amber-400 font-semibold hover:underline">+1 (234) 567-890</a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-amber-400/10 rounded-2xl flex items-center justify-center text-amber-400 flex-shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-white">Visit Us</h4>
                  <p className="text-gray-400 mb-1">Come say hello at our office.</p>
                  <p className="text-gray-300">123 Design Street, Creative Valley, CA 90210</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative h-64 w-full rounded-3xl overflow-hidden border border-zinc-800 grayscale hover:grayscale-0 transition-all duration-500 group">
               <img 
                 src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" 
                 alt="Location Map Placeholder" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-amber-400 text-black px-4 py-2 rounded-full font-bold text-sm shadow-xl flex items-center gap-2">
                   <MapPin size={16} /> Locate on Google Maps
                 </div>
               </div>
            </div>

            <div className="p-8 glass rounded-3xl">
              <h4 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
                <MessageCircle className="text-amber-400" /> Need a faster response?
              </h4>
              <p className="text-gray-400 mb-6">Chat with us directly on WhatsApp for instant support and quick quotes.</p>
              <a 
                href="https://wa.me/1234567890" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
