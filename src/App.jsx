import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import MarketingSection from './components/MarketingSection';
import Footer from './components/Footer';

// Register GSAP plugins globally
gsap.registerPlugin(ScrollTrigger, useGSAP);

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <MarketingSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
