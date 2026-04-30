import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-black relative border-t border-brand-gray/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
              Precision in Every <span className="text-brand-gold">Frequency.</span>
            </h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto mb-8" />
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-6">
              <strong className="text-white font-medium">ACOUST</strong> is a premier provider of complete sound solutions, specializing in the design, installation, and optimization of high-performance audio environments.
            </p>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-6">
              Our expertise spans across <span className="text-brand-gold">auditoriums, commercial spaces, recording studios, and premium home theatres</span>. We understand that every space has unique acoustic signatures.
            </p>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
              Through our rigorous methodology combining deep technical expertise, integration of top-tier international audio brands, and precision DSP calibration, we ensure that every system delivers sound engineered to absolute perfection.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
