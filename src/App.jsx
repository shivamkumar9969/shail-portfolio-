import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import About from './components/About';
import Philosophy from './components/Philosophy';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="portfolio-app">
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <About />
        <Philosophy />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
