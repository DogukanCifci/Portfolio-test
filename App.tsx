import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Services from './components/Services';
import EfficiencySection from './components/EfficiencySection';
import Process from './components/Process';
import ProductShowcase from './components/ProductShowcase';
import Analytics3D from './components/Analytics3D';
import InteractiveBuilder from './components/InteractiveBuilder';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

const MainContent: React.FC = () => {
  const { language } = useLanguage();
  
  return (
    <div 
      className={`bg-dark-bg min-h-screen text-slate-200 selection:bg-brand-500/30 selection:text-brand-200 ${language === 'ar' ? 'font-arabic' : 'font-sans'}`}
    >
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <Services />
        <EfficiencySection />
        <Process />
        <ProductShowcase />
        <Analytics3D />
        <InteractiveBuilder />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
};

export default App;