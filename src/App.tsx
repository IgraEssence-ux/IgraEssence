import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './components/Logo';
import Hero from './components/Hero';
import ServicesGrid from './components/ServicesGrid';
import Differentials from './components/Differentials';
import Packages from './components/Packages';
import InteractivePlanner from './components/InteractivePlanner';
import Footer from './components/Footer';
import { Sparkles, ArrowRight, Menu, X, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Cross-component interaction states
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedPackage, setPreselectedPackage] = useState<string | null>(null);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // Handle service injection from Services Grid
  const handleSelectServiceForPlanner = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToSection('planner-section');
  };

  // Handle package selection from Packages Table
  const handleSelectPackage = (packageName: string) => {
    setPreselectedPackage(packageName);
    scrollToSection('planner-section');
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans antialiased selection:bg-gold-500 selection:text-black relative overflow-x-hidden mesh-bg-overlay">
      
      {/* 1. STICKY LUXURY HEADER */}
      <header 
        id="main-header" 
        className="fixed top-0 left-0 right-0 z-50 bg-white/[0.03] backdrop-blur-lg border-b border-white/[0.08] h-20"
      >
        <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => scrollToSection('hero-section')} 
            className="cursor-pointer"
            id="header-logo-trigger"
          >
            <Logo size="sm" className="!items-start" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-neutral-400" id="desktop-nav">
            <button 
              id="nav-link-services"
              onClick={() => scrollToSection('services-section')} 
              className="hover:text-gold-400 transition-all cursor-pointer"
            >
              Serviços
            </button>
            <button 
              id="nav-link-differentials"
              onClick={() => scrollToSection('differentials-section')} 
              className="hover:text-gold-400 transition-all cursor-pointer"
            >
              Diferenciais
            </button>
            <button 
              id="nav-link-packages"
              onClick={() => scrollToSection('packages-section')} 
              className="hover:text-gold-400 transition-all cursor-pointer"
            >
              Pacotes
            </button>
            <button 
              id="nav-link-planner"
              onClick={() => scrollToSection('planner-section')} 
              className="hover:text-gold-400 transition-all cursor-pointer flex items-center gap-1 text-gold-500"
            >
              Simulador
              <Sparkles className="w-3 h-3 animate-pulse" />
            </button>
          </nav>

          {/* Header Action Button (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <button
              id="btn-nav-cta"
              onClick={() => scrollToSection('planner-section')}
              className="px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-gold-500 text-white hover:text-black font-bold text-xs tracking-wider uppercase border border-neutral-800 hover:border-transparent transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              Fazer Simulação
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-400 hover:text-gold-400 transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-20 left-4 right-4 bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl px-6 py-8 md:hidden flex flex-col gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              id="mobile-nav-drawer"
            >
              <button 
                id="mob-link-services"
                onClick={() => scrollToSection('services-section')} 
                className="text-sm font-semibold tracking-wide uppercase text-neutral-300 hover:text-gold-400 text-left cursor-pointer"
              >
                Serviços de Elite
              </button>
              <button 
                id="mob-link-differentials"
                onClick={() => scrollToSection('differentials-section')} 
                className="text-sm font-semibold tracking-wide uppercase text-neutral-300 hover:text-gold-400 text-left cursor-pointer"
              >
                Nossos Diferenciais
              </button>
              <button 
                id="mob-link-packages"
                onClick={() => scrollToSection('packages-section')} 
                className="text-sm font-semibold tracking-wide uppercase text-neutral-300 hover:text-gold-400 text-left cursor-pointer"
              >
                Pacotes de Sucesso
              </button>
              <button 
                id="mob-link-planner"
                onClick={() => scrollToSection('planner-section')} 
                className="text-sm font-bold tracking-wide uppercase text-gold-400 text-left flex items-center gap-1.5 cursor-pointer"
              >
                Simulador de Carreira
                <Sparkles className="w-4 h-4 fill-gold-400 text-gold-400 animate-pulse" />
              </button>
              
              <div className="h-px bg-neutral-900 my-2" />
              
              <button
                id="btn-mob-cta"
                onClick={() => scrollToSection('planner-section')}
                className="w-full py-3 rounded-xl bg-gold-500 text-black font-bold text-xs tracking-wider uppercase text-center cursor-pointer shadow-md"
              >
                Simulador de Orçamento
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. MAIN WORKSPACE CONTENT */}
      <main className="pt-20">
        
        {/* HERO HEADER SECTION */}
        <Hero 
          onStartPlanner={() => scrollToSection('planner-section')}
          onExploreServices={() => scrollToSection('services-section')}
        />

        {/* SERVICES CATEGORICAL EXPLORER */}
        <ServicesGrid 
          onSelectServiceForPlanner={handleSelectServiceForPlanner}
        />

        {/* BRAND DIFFERENTIALS BENTO GRID */}
        <Differentials />

        {/* SERVICE PACKAGES CARDS */}
        <Packages 
          onSelectPackage={handleSelectPackage}
        />

        {/* INTERACTIVE CAREER SIMULATOR STEPPER */}
        <InteractivePlanner 
          preselectedService={preselectedService}
          preselectedPackage={preselectedPackage}
          clearPreselections={() => {
            setPreselectedService(null);
            setPreselectedPackage(null);
          }}
        />

      </main>

      {/* 3. BRAND FOOTER */}
      <Footer />

    </div>
  );
}
