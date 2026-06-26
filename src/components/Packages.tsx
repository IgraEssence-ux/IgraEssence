import React from 'react';
import { motion } from 'motion/react';
import { PACKAGES_DATA } from '../data';
import { PackageItem } from '../types';
import { Check, Sparkles, Shield, ArrowRight } from 'lucide-react';

interface PackagesProps {
  onSelectPackage: (packageName: string) => void;
}

export default function Packages({ onSelectPackage }: PackagesProps) {
  return (
    <section id="packages-section" className="py-24 bg-[#050507]/40 border-t border-white/[0.06] px-4 md:px-8 relative overflow-hidden z-10 backdrop-blur-sm">
      {/* Glow decorative behind premium package */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center" id="packages-header">
          <span className="text-gold-500 font-mono text-xs uppercase tracking-[0.25em] mb-3 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" /> Soluções Sob Medida
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight mb-4">
            Nossos <span className="gold-text-gradient">Pacotes de Sucesso</span>
          </h2>
          <p className="text-neutral-300 font-light max-w-2xl text-sm md:text-base leading-relaxed">
            Escolha o nível de aceleração ideal para o momento atual da sua carreira. Todos os pacotes contam com planejamento estratégico e suporte exclusivo da nossa equipe.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch" id="packages-grid">
          {PACKAGES_DATA.map((pkg, index) => {
            const isPro = pkg.highlighted;
            
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`rounded-2xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 relative backdrop-blur-md ${
                  isPro
                    ? 'bg-white/[0.06] border-2 border-gold-500 shadow-[0_10px_35px_rgba(255,92,0,0.15)] scale-102 lg:-translate-y-2'
                    : 'bg-white/[0.03] border border-white/[0.08] hover:border-gold-500/30'
                }`}
                id={`package-card-${pkg.id}`}
              >
                {/* Popularity Badge for Pro package */}
                {isPro && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gold-500 text-white font-semibold text-[10px] uppercase tracking-wider font-mono flex items-center gap-1.5 shadow-md">
                    <Sparkles className="w-3 h-3 fill-white" />
                    Mais Procurado
                  </div>
                )}

                {/* Package Card Top Header */}
                <div className="text-left">
                  <span className="text-[10px] font-mono text-gold-300 uppercase tracking-widest block mb-2">
                    {pkg.tag}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-3 font-display">
                    {pkg.title}
                  </h3>
                  <p className="text-neutral-300 text-xs md:text-sm font-light leading-relaxed mb-6 h-12">
                    {pkg.description}
                  </p>
                  
                  <div className="h-px bg-white/[0.08] mb-6" />

                  {/* Bullet list of services */}
                  <div className="space-y-3.5 mb-8" id={`pkg-services-${pkg.id}`}>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block mb-1">
                      O que está incluso:
                    </span>
                    
                    {pkg.services.map((service, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-left text-xs text-neutral-200">
                        <div className={`mt-0.5 p-0.5 rounded-full ${
                          isPro ? 'bg-gold-500 text-white' : 'bg-white/[0.05] text-gold-500 border border-white/[0.08]'
                        } shrink-0`}>
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="leading-tight font-medium">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Trigger */}
                <div>
                  <button
                    id={`btn-select-pkg-${pkg.id}`}
                    onClick={() => onSelectPackage(pkg.title)}
                    className={`w-full py-3.5 rounded-xl font-bold text-xs tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                      isPro
                        ? 'bg-gold-500 hover:bg-gold-600 text-white shadow-lg shadow-gold-500/25'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/[0.08] hover:border-gold-500/30 backdrop-blur-md'
                    }`}
                  >
                    Selecionar {pkg.title}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <p className="text-[10px] text-neutral-500 text-center font-mono mt-3">
                    *Consulte orçamento personalizado
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Custom request callout */}
        <div className="mt-16 text-center" id="packages-callout">
          <p className="text-neutral-500 text-xs font-mono">
            Precisa de um projeto sob medida fora dos pacotes padrão? Use o nosso simulador interativo abaixo ou entre em contato diretamente.
          </p>
        </div>

      </div>
    </section>
  );
}
