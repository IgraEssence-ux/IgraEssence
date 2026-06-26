import React from 'react';
import { motion } from 'motion/react';
import Logo from './Logo';
import { SLOGAN, TAGLINE } from '../data';
import { ChevronDown, Play, Sparkles } from 'lucide-react';

interface HeroProps {
  onStartPlanner: () => void;
  onExploreServices: () => void;
}

export default function Hero({ onStartPlanner, onExploreServices }: HeroProps) {
  return (
    <section 
      id="hero-section" 
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#050507] overflow-hidden px-4 py-20"
    >
      {/* Background radial overlay with orange glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,92,0,0.06)_0%,transparent_70%)] pointer-events-none" />

      {/* Abstract Animated Floating Purple and Orange Glass Spheres */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-10 md:left-1/4 w-32 h-32 rounded-full bg-purple-600/10 blur-[60px]"
        />
        <motion.div 
          animate={{
            y: [20, -20, 20],
            x: [15, -15, 15],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-10 md:right-1/4 w-48 h-48 rounded-full bg-gold-500/10 blur-[80px]"
        />
      </div>

      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a26_1px,transparent_1px),linear-gradient(to_bottom,#1a1a26_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center" id="hero-content">
        
        {/* Elite Badge in Glass style */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/[0.08] text-gold-300 text-xs tracking-wider uppercase font-mono mb-8"
          id="hero-badge"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-500" />
          <span>Agência de Marketing Áudio e Visual</span>
        </motion.div>

        {/* Large Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <Logo size="xl" />
        </motion.div>

        {/* Slogan */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight max-w-3xl mb-6 px-2"
          id="hero-slogan"
        >
          &ldquo;<span className="gold-text-gradient font-black">{SLOGAN.slice(17, 39)}</span>{SLOGAN.slice(39)}&rdquo;
        </motion.h1>

        {/* Tagline Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-neutral-300 text-base md:text-lg font-light max-w-2xl leading-relaxed mb-10 px-4"
          id="hero-tagline"
        >
          {TAGLINE}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-4"
          id="hero-actions"
        >
          <button
            id="btn-hero-planner"
            onClick={onStartPlanner}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 to-purple-600 hover:from-gold-400 hover:to-purple-500 text-white font-semibold text-sm tracking-wide transition-all duration-300 shadow-[0_4px_20px_rgba(255,92,0,0.3)] hover:shadow-[0_4px_30px_rgba(124,58,237,0.4)] transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            Simulador de Carreira
          </button>
          
          <button
            id="btn-hero-services"
            onClick={onExploreServices}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white font-medium text-sm tracking-wide transition-all duration-300 border border-white/[0.08] hover:border-gold-500/40 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
          >
            Conhecer Serviços
          </button>
        </motion.div>
      </div>

      {/* Down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-6 flex flex-col items-center gap-1 text-neutral-500 cursor-pointer"
        onClick={onExploreServices}
        id="scroll-indicator"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-mono">Explorar Universo</span>
        <ChevronDown className="w-4 h-4 text-gold-500" />
      </motion.div>
    </section>
  );
}
