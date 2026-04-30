import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import DolbyAtmosAnimation from './DolbyAtmosAnimation';

const reasons = [
  'Precision tuning for flawless audio reproduction',
  'Exclusive use of premium, industry-leading brands',
  'Expert installation by certified acoustic engineers',
  'Clean, aesthetic finishing matching your interiors',
  'Dedicated post-installation support and maintenance'
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Why Choose Us?</h2>
            <div className="w-16 h-1 bg-brand-gold mb-8" />
            <p className="text-gray-400 text-lg mb-8">
              We don't just install speakers; we architect sound. Our meticulous approach ensures every project meets the highest standards of acoustic excellence.
            </p>
            <ul className="space-y-4">
              {reasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="text-brand-gold shrink-0 mt-1" size={20} />
                  <span className="text-gray-300 text-lg">{reason}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <div className="md:w-1/2 w-full h-[500px] relative overflow-hidden rounded-2xl border border-brand-gray/30">
          <DolbyAtmosAnimation />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
