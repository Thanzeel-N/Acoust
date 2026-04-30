import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark border-t border-brand-gray/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Let's Talk Sound</h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto mb-8" />
            <p className="text-gray-400 text-lg">
              Ready to elevate your auditory experience? Get in touch with our experts today.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-brand-black p-8 border border-brand-gray/50 flex flex-col items-center text-center hover:border-brand-gold/50 transition-colors"
          >
            <div className="w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center mb-6">
              <Phone className="text-brand-gold" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
            <p className="text-gray-400 mb-6">We are available Monday to Saturday</p>
            <div className="flex flex-col gap-2">
              <a href="tel:+919447713840" className="text-brand-gold font-semibold tracking-wider hover:text-white transition-colors">
                +91 94477 13840
              </a>
              <a href="tel:+917356792922" className="text-brand-gold font-semibold tracking-wider hover:text-white transition-colors">
                +91 73567 92922
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-brand-black p-8 border border-brand-gray/50 flex flex-col items-center text-center hover:border-brand-gold/50 transition-colors"
          >
            <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mb-6">
              <MessageCircle className="text-[#25D366]" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">WhatsApp Us</h3>
            <p className="text-gray-400 mb-6">Get a quick response from our team</p>
            <a href="https://wa.me/919447713840" target="_blank" rel="noreferrer" className="px-6 py-3 bg-[#25D366] text-white font-semibold uppercase tracking-wider hover:bg-[#128C7E] transition-colors">
              Chat Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 bg-brand-black p-8 border border-brand-gray/50 flex flex-col md:flex-row items-center justify-around gap-8 text-center md:text-left"
          >
            <div className="flex items-center gap-4">
              <Mail className="text-brand-gold shrink-0" size={24} />
              <div>
                <h4 className="text-white font-semibold">Email Us</h4>
                <a href="mailto:acoustofficial.ind@gmail.com" className="text-gray-400 hover:text-brand-gold transition-colors break-all">acoustofficial.ind@gmail.com</a>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-brand-gray/50" />
            <div className="flex items-center gap-4">
              <MapPin className="text-brand-gold shrink-0" size={24} />
              <div>
                <h4 className="text-white font-semibold">Visit Us</h4>
                <p className="text-gray-400">Malappuram, Kerala, India</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-brand-gray/50" />
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="p-2 bg-white rounded-lg">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent("BEGIN:VCARD\nVERSION:3.0\nN:ACOUST;;;\nORG:ACOUST\nTEL:+919447713840\nTEL:+917356792922\nEMAIL:acoustofficial.ind@gmail.com\nEND:VCARD")}`}
                  alt="ACOUST Digital Business Card"
                  className="w-24 h-24"
                />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Digital Business Card</h4>
                <p className="text-gray-500 text-xs">Scan to add contact</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
