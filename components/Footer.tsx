
import React from 'react';
import { Rocket, Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 pt-20 pb-10 border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center space-x-2 text-2xl font-bold text-white mb-6">
              <Rocket className="text-amber-400" />
              <span>Cozet<span className="text-amber-400">Solution</span></span>
            </a>
            <p className="text-gray-400 leading-relaxed mb-8">
              Crafting premium digital experiences since 2016. We turn complex ideas into elegant, 
              scalable, and high-performance digital solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-black transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-black transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Services</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#services" className="hover:text-amber-400 transition-colors">WordPress Development</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Shopify E-commerce</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Custom Web Apps</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">UI/UX Design</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">SEO Optimization</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#portfolio" className="hover:text-amber-400 transition-colors">Portfolio</a></li>
              <li><a href="#testimonials" className="hover:text-amber-400 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-gray-400 mb-6">Stay updated with our latest insights and news.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400"
              />
              <button className="w-full bg-amber-400 text-black font-bold py-3 rounded-xl hover:bg-amber-500 transition-colors" aria-label="Subscribe to newsletter">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© 2024 Cozet Solution. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
