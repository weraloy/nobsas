import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Atmosphere from './components/Atmosphere';
import MenuHighlights from './components/MenuHighlights';
import Footer from './components/Footer';
import { LanguageProvider } from './contexts/LanguageContext';
import './index.css';

function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Atmosphere />
        <MenuHighlights />
      </main>
      <Footer />
    </LanguageProvider>
  );
}

export default App;
