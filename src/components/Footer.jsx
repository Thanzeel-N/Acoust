import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-brand-black py-8 border-t border-brand-gray/30">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <a href="#home" className="text-2xl font-bold tracking-wider text-white inline-block mb-4">
          ACOUST<span className="text-brand-gold">.</span>
        </a>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} ACOUST Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
