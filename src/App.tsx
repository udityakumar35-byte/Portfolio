import React from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import MetroHero from './components/ui/scroll-locked-video-hero';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Stats } from './components/Stats';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-editorial-light selection:bg-accent selection:text-white font-sans relative">
      {/* Interactive desktop cursor */}
      <CustomCursor />

      {/* Cinematic Scroll-Locked Video Hero */}
      <MetroHero
        title="UDITYA KUMAR"
        tagline="Developer & Creative Technologist"
        scrollHint="SCROLL TO EXPLORE"
        signature={{ name: "Uditya Kumar", url: "https://github.com/udityakumar35-byte" }}
      />

      {/* Floating / Sticky Editorial Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Stats />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
