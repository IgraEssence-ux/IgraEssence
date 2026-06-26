import React from 'react';
import { motion } from 'motion/react';
import { DIFFERENTIALS_DATA } from '../data';
import LucideIcon from './LucideIcon';
import { Sparkles, BarChart3 } from 'lucide-react';

export default function Differentials() {
  return (
    <section id="differentials-section" className="py-24 bg-[#050507]/40 border-t border-white/[0.06] px-4 md:px-8 relative overflow-hidden z-10 backdrop-blur-sm">
      {/* Decorative background light source */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16 flex flex-col items-center" id="differentials-header">
          <span className="text-gold-500 font-mono text-xs uppercase tracking-[0.25em] mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Porque Escolher a IGRA
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight mb-4">
            Nossos <span className="gold-text-gradient">Diferenciais</span>
          </h2>
          <p className="text-neutral-300 font-light max-w-2xl text-sm md:text-base leading-relaxed">
            Oferecemos uma parceria de verdade. Não somos apenas executores, somos estrategistas focados no crescimento sustentável da sua imagem artística e comercial.
          </p>
        </div>

        {/* Differentials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="differentials-grid">
          {DIFFERENTIALS_DATA.map((diff, index) => (
            <motion.div
              key={diff.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-md rounded-2xl p-6 hover:border-gold-500/50 hover:bg-white/[0.06] transition-all duration-300 group flex flex-col justify-between"
              id={`diff-card-${diff.id}`}
            >
              <div>
                {/* Icon wrapper */}
                <div className="p-3 bg-white/[0.05] border border-white/[0.08] rounded-xl w-fit text-gold-500 group-hover:text-white group-hover:bg-gold-500/20 group-hover:border-gold-500/30 transition-all duration-300 mb-6 shadow-md">
                  <LucideIcon name={diff.iconName} size={20} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-3 tracking-wide">
                  {diff.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-300 font-light text-sm leading-relaxed text-left">
                  {diff.description}
                </p>
              </div>

              {/* Little bottom corner indicator */}
              <div className="mt-6 flex justify-end">
                <span className="text-[10px] font-mono text-neutral-500 group-hover:text-gold-500 transition-all">
                  0{index + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Commercial Highlight Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 p-6 md:p-8 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl hover:border-gold-500/30 transition-all duration-500 flex flex-col md:flex-row items-center justify-between gap-6"
          id="differentials-highlight-banner"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.08] text-gold-500 shrink-0">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-base md:text-lg">
                Foco Absoluto em Crescimento Artístico e Comercial
              </h4>
              <p className="text-neutral-300 text-xs md:text-sm font-light mt-1">
                Combinamos a sensibilidade da arte musical com o rigor analítico do tráfego pago, direito comercial e monetização global.
              </p>
            </div>
          </div>
          
          <div className="px-5 py-2.5 rounded-full bg-gold-500/10 text-gold-300 text-xs font-semibold tracking-wider uppercase border border-gold-500/30 font-mono">
            RESULTADOS REAIS
          </div>
        </motion.div>

      </div>
    </section>
  );
}
