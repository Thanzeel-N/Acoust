import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Brands from './components/Brands';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SoundWaveBackground from './components/SoundWaveBackground';
import HomeTheatre3D from './components/HomeTheatre3D';

function App() {
  return (
    <div className="bg-brand-black min-h-screen text-white relative">
      <SoundWaveBackground />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <HomeTheatre3D />
      <About />
      <Services />
      <Projects />
      <Brands />
      <WhyChooseUs />
      <Contact />
      <Footer />
      </div>
    </div>
  );
}

export default App;
