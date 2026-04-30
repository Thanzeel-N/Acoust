import React from 'react';
import { motion } from 'framer-motion';
import { Speaker, Mic2, SlidersHorizontal, PenTool, Cable } from 'lucide-react';

const services = [
  {
    title: 'Professional Installation',
    description: 'Expert sound system setup tailored for various environments to ensure optimal coverage and clarity.',
    icon: <Speaker size={32} className="text-brand-gold" />
  },
  {
    title: 'Consultation & Design',
    description: 'Professional guidance on audio architecture to create acoustically superior spaces from the ground up.',
    icon: <PenTool size={32} className="text-brand-gold" />
  },
  {
    title: 'Acoustic Treatment',
    description: 'Advanced solutions for environmental sound control, eliminating unwanted echoes and standing waves.',
    icon: <Mic2 size={32} className="text-brand-gold" />
  },
  {
    title: 'Calibration & Tuning',
    description: 'Precision DSP (Digital Signal Processing) tuning for perfectly balanced, high-fidelity sound.',
    icon: <SlidersHorizontal size={32} className="text-brand-gold" />
  },
  {
    title: 'AV Integration',
    description: 'Seamless merging of complex audio and visual systems for a unified, intuitive user experience.',
    icon: <Cable size={32} className="text-brand-gold" />
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-brand-dark relative border-t border-brand-gray/30">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Our Services</h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-black p-8 border border-brand-gray/50 hover:border-brand-gold/50 transition-colors group"
            >
              <div className="mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">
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
