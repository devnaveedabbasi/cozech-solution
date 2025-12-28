
import React from 'react';
import { 
  Layout, 
  ShoppingBag, 
  Code2, 
  UserSquare2, 
  Palette, 
  Video, 
  Search, 
  Layers 
} from 'lucide-react';
import { Service, PortfolioItem, Testimonial, FAQItem, TeamMember, Stat } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'WordPress Website Development',
    description: 'Custom, high-performance WordPress themes and plugins tailored to your brand identity.',
    icon: 'Layout'
  },
  {
    id: '2',
    title: 'Shopify E-commerce Solutions',
    description: 'Powerful online stores built on Shopify with seamless user journeys and high conversion rates.',
    icon: 'ShoppingBag'
  },
  {
    id: '3',
    title: 'Custom Web Applications',
    description: 'Bespoke software solutions using modern frameworks like React and Node.js for complex business needs.',
    icon: 'Code2'
  },
  {
    id: '4',
    title: 'Portfolio Website Design',
    description: 'Stunning showcases for creatives and professionals to highlight their work and achievements.',
    icon: 'UserSquare2'
  },
  {
    id: '5',
    title: 'Graphic Design',
    description: 'Comprehensive branding including logos, marketing materials, and digital assets.',
    icon: 'Palette'
  },
  {
    id: '6',
    title: 'Video Editing & Production',
    description: 'Professional video content for social media, ads, and corporate storytelling.',
    icon: 'Video'
  },
  {
    id: '7',
    title: 'SEO & Digital Marketing',
    description: 'Data-driven strategies to boost your online visibility and drive organic traffic.',
    icon: 'Search'
  },
  {
    id: '8',
    title: 'UI/UX Design & Prototyping',
    description: 'User-centric design processes to create intuitive and engaging digital experiences.',
    icon: 'Layers'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Luxe Real Estate',
    category: 'WordPress',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop',
    description: 'A premium real estate listing site with advanced filtering and map integration.'
  },
  // {
  //   id: 'p2',
  //   title: 'Aura Skincare',
  //   category: 'Shopify',
  //   image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop',
  //   description: 'Minimalist e-commerce experience for a luxury skincare brand.'
  // },
  {
    id: 'p3',
    title: 'Nexus Dashboard',
    category: 'Custom',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    description: 'Internal SaaS tool for data analytics and team management.'
  },
  {
    id: 'p4',
    title: 'Vanguard Branding',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop',
    description: 'Complete visual identity overhaul for a technology startup.'
  },
  {
    id: 'p5',
    title: 'EcoMarket',
    category: 'Shopify',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop',
    description: 'Sustainable product marketplace focusing on green living.'
  },
  {
    id: 'p6',
    title: 'Orbit Crypto',
    category: 'Custom',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop',
    description: 'Real-time cryptocurrency tracking and portfolio management app.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'Marketing Director',
    company: 'TechFlow',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
    text: 'Cozet Solution transformed our online presence. Their attention to detail in the Shopify store development was unmatched. We saw a 40% increase in conversions.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Michael Chen',
    role: 'CEO',
    company: 'Vortex Apps',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',
    text: 'The team delivered a custom dashboard that streamlined our entire workflow. Their technical expertise in React is truly world-class.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Elena Rodriguez',
    role: 'Founder',
    company: 'Bloom Flora',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop',
    text: 'The rebranding and WordPress site they created are beautiful. I constantly get compliments from clients on how professional my site looks.',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'How long does a typical website project take?',
    answer: 'Standard WordPress or Shopify projects usually take 4-6 weeks, while custom applications can range from 8-12 weeks depending on complexity.',
    category: 'Services'
  },
  {
    id: 'f2',
    question: 'What are your pricing models?',
    answer: 'We offer fixed-price project packages as well as hourly rates for ongoing maintenance and custom development.',
    category: 'Pricing'
  },
  {
    id: 'f3',
    question: 'Do you provide post-launch support?',
    answer: 'Yes, we offer various support and maintenance plans to ensure your website remains secure and up-to-date.',
    category: 'Support'
  },
  {
    id: 'f4',
    question: 'Can you help with SEO and content?',
    answer: 'Absolutely. We provide SEO optimization during development and offer content strategy services as an add-on.',
    category: 'Services'
  },
  {
    id: 'f5',
    question: 'How do we start a project?',
    answer: 'We begin with a free consultation call to understand your needs, followed by a detailed proposal and timeline.',
    category: 'Process'
  }
];

export const TEAM: TeamMember[] = [
  { id: 'tm1', name: 'Alex Rivera', role: 'Lead Developer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
  { id: 'tm2', name: 'Sophie Turner', role: 'UI/UX Designer', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop' },
  { id: 'tm3', name: 'Marcus Bell', role: 'Marketing Strategist', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
  { id: 'tm4', name: 'Julia Song', role: 'Project Manager', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' }
];

export const STATS: Stat[] = [
  { label: 'Projects Completed', value: 250, suffix: '+' },
  { label: 'Happy Clients', value: 180, suffix: '' },
  { label: 'Years Experience', value: 8, suffix: '+' },
  { label: 'Awards Won', value: 12, suffix: '' }
];
