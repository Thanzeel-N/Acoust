import React, { useState } from 'react';
import { motion } from 'framer-motion';

const brandCategories = [
  {
    category: "Premium Partners",
    brands: [
      { name: 'Marantz', domain: 'marantz.com' },
      { name: 'Bowers & Wilkins', domain: 'bowerswilkins.com' },
      { name: 'L-Acoustics', domain: 'l-acoustics.com' },
      { name: 'Meyer Sound', domain: 'meyersound.com' }
    ]
  },
  {
    category: "Industry Standards",
    brands: [
      { name: 'Yamaha', domain: 'yamaha.com' },
      { name: 'JBL', domain: 'jbl.com' },
      { name: 'Bose', domain: 'bose.com' },
      { name: 'QSC', domain: 'qsc.com' },
      { name: 'Crown', domain: 'crownaudio.com' },
      { name: 'Harman', domain: 'harman.com' }
    ]
  },
  {
    category: "Specialized Brands",
    brands: [
      { name: 'Dynacord', domain: 'dynacord.com' },
      { name: 'RCF', domain: 'rcf.it' },
      { name: 'Klipsch', domain: 'klipsch.com' },
      { name: 'Polk Audio', domain: 'polkaudio.com' }
    ]
  }
];

const BrandLogo = ({ brand }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <span className="text-xl md:text-3xl font-bold text-white tracking-wider whitespace-nowrap cursor-default">{brand.name}</span>;
  }

  return (
    <img 
      src={`https://logo.clearbit.com/${brand.domain}`} 
      alt={brand.name} 
      className="h-8 md:h-12 w-auto object-contain filter brightness-0 invert opacity-60 hover:opacity-100 hover:scale-105 transition-all duration-300"
      onError={() => setHasError(true)}
    />
  );
};

const Brands = () => {
  return (
    <section className="py-24 bg-brand-dark/80 relative border-y border-brand-gray/30 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm text-brand-gold uppercase tracking-widest mb-4">Our Technology Partners</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white">Trusted by Industry Leaders</h2>
        </div>
        
        <div className="flex flex-col gap-16">
          {brandCategories.map((group, groupIndex) => (
            <div key={groupIndex} className="flex flex-col items-center">
              <h3 className="text-gray-500 uppercase tracking-widest text-sm mb-8">{group.category}</h3>
              <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 transition-opacity duration-500">
                {group.brands.map((brand, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <BrandLogo brand={brand} />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
