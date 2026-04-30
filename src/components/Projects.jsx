import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Home Theatre',
    category: 'Residential',
    image: '/images/project_hometheatre.png'
  },
  {
    title: 'Grand Auditorium',
    category: 'Commercial',
    image: '/images/project_auditorium.png'
  },
  {
    title: 'Conference Hall',
    category: 'Corporate',
    image: '/images/project_conference.png'
  },
  {
    title: 'Recording Studio',
    category: 'Professional',
    image: '/images/project_studio.png'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden h-80 bg-brand-dark cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-brand-gold text-sm uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
