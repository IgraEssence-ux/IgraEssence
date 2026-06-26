import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { ServiceItem } from '../types';
import LucideIcon from './LucideIcon';
import { Check, Search, Sparkles, SlidersHorizontal, ArrowUpRight } from 'lucide-react';

interface ServicesGridProps {
  onSelectServiceForPlanner: (serviceTitle: string) => void;
}

export default function ServicesGrid({ onSelectServiceForPlanner }: ServicesGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeServiceId, setActiveServiceId] = useState<number>(1);

  // Categories mapping
  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'audio', label: 'Áudio & Música' },
    { id: 'visual', label: 'Visual & Foto' },
    { id: 'media', label: 'Mídia & Social' },
    { id: 'creative', label: 'Criativo' },
    { id: 'business', label: 'Negócios' },
  ];

  // Filtered services
  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter(service => {
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            service.services.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase())) ||
                            service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Active service object
  const activeService = useMemo(() => {
    return SERVICES_DATA.find(s => s.id === activeServiceId) || SERVICES_DATA[0];
  }, [activeServiceId]);

  // Handle category change (reset active item if not in filtered list)
  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    const firstOfCat = SERVICES_DATA.find(s => catId === 'all' || s.category === catId);
    if (firstOfCat) {
      setActiveServiceId(firstOfCat.id);
    }
  };

  return (
    <section id="services-section" className="py-24 bg-[#050507]/60 border-t border-white/[0.06] px-4 md:px-8 relative z-10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center" id="services-header">
          <span className="text-gold-500 font-mono text-xs uppercase tracking-[0.25em] mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Nossas Soluções de Elite
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight mb-4">
            Serviços <span className="gold-text-gradient">Profissionais</span>
          </h2>
          <p className="text-neutral-300 font-light max-w-2xl text-sm md:text-base leading-relaxed">
            Oferecemos uma estrutura multidisciplinar completa de ponta a ponta. Cuidamos do áudio, do vídeo, da imagem e dos contratos para você focar apenas na sua arte.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 pb-6 border-b border-white/[0.08]" id="services-controls">
          {/* Categories Tab list */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-none" id="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`cat-tab-${cat.id}`}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gold-500 text-white font-semibold shadow-[0_2px_15px_rgba(255,92,0,0.35)]'
                    : 'bg-white/[0.04] text-neutral-400 hover:text-white border border-white/[0.08] backdrop-blur-md'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72" id="search-box">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              id="service-search-input"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                // Auto-select first result if search yields results
                const match = SERVICES_DATA.find(s => s.title.toLowerCase().includes(e.target.value.toLowerCase()));
                if (match) setActiveServiceId(match.id);
              }}
              placeholder="Buscar serviço..."
              className="w-full pl-10 pr-4 py-2 bg-white/[0.03] border border-white/[0.08] rounded-full text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-500/50 backdrop-blur-md transition-all"
            />
          </div>
        </div>

        {/* Interactive Desktop Workspace / Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="services-explorer-grid">
          
          {/* LEFT LIST: Sidebar listing of matching services */}
          <div className="lg:col-span-5 space-y-3 h-[500px] overflow-y-auto pr-2 custom-scrollbar" id="services-sidebar-list">
            <AnimatePresence mode="popLayout">
              {filteredServices.length > 0 ? (
                filteredServices.map((service, index) => {
                  const isActive = service.id === activeServiceId;
                  return (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2, delay: index * 0.03 }}
                      onClick={() => setActiveServiceId(service.id)}
                      className={`group p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between backdrop-blur-md ${
                        isActive
                          ? 'bg-white/[0.08] border-gold-500/50 shadow-[0_4px_20px_rgba(255,92,0,0.15)]'
                          : 'bg-white/[0.03] border-white/[0.06] hover:border-white/[0.15] hover:bg-white/[0.06]'
                      }`}
                      id={`service-sidebar-item-${service.id}`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`p-2.5 rounded-lg transition-all ${
                          isActive 
                            ? 'bg-gold-500 text-white' 
                            : 'bg-white/[0.05] text-neutral-300 group-hover:text-gold-500'
                        }`}>
                          <LucideIcon name={service.iconName} size={18} />
                        </div>
                        <div className="text-left">
                          <h4 className={`text-sm font-semibold tracking-wide transition-all ${
                            isActive ? 'text-gold-300' : 'text-neutral-200'
                          }`}>
                            {service.title}
                          </h4>
                          <span className="text-[10px] text-neutral-400 font-mono tracking-wider uppercase">
                            {service.category.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      
                      <div className={`p-1.5 rounded-full transition-all ${
                        isActive ? 'text-gold-300 opacity-100' : 'text-neutral-500 opacity-0 group-hover:opacity-100 group-hover:text-neutral-300'
                      }`}>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-neutral-400 font-light border border-dashed border-white/[0.08] bg-white/[0.02] rounded-xl">
                  Nenhum serviço encontrado para sua busca.
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT VIEW: Dynamic Detail Panel with full checklist */}
          <div className="lg:col-span-7" id="services-detail-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 md:p-8 relative overflow-hidden backdrop-blur-xl"
              >
                {/* Background decorative accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl pointer-events-none" />

                {/* Header detail */}
                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-white/[0.08]">
                  <div className="p-3.5 bg-gradient-to-br from-gold-500 to-purple-600 rounded-xl text-white shadow-lg shadow-gold-500/10">
                    <LucideIcon name={activeService.iconName} size={24} />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] font-mono text-gold-300 uppercase tracking-widest bg-white/[0.05] border border-white/[0.08] px-2.5 py-0.5 rounded-full">
                      {categories.find(c => c.id === activeService.category)?.label}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-white mt-1.5">
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-neutral-200 text-sm md:text-base font-light leading-relaxed mb-6 text-left">
                  {activeService.description}
                </p>

                {/* Bullet list of specific services */}
                <div className="mb-8" id="subservices-list-container">
                  <h5 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-4 text-left">
                    Serviços Profissionais Inclusos
                  </h5>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="subservices-grid">
                    {activeService.services.map((subService, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.03 }}
                        className="flex items-start gap-2.5 text-left text-xs text-neutral-200 bg-white/[0.01] p-2.5 rounded-lg border border-white/[0.05]"
                        id={`subservice-card-${idx}`}
                      >
                        <div className="mt-0.5 p-0.5 rounded-full bg-gold-950/40 text-gold-500 border border-gold-800/30 shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="leading-tight font-medium">{subService}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Interactive Action: Inject service straight into the dynamic blueprint planner */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/[0.02] border border-white/[0.06] rounded-xl backdrop-blur-md">
                  <div className="text-left">
                    <span className="text-[10px] text-neutral-400 font-mono uppercase block">Quer incluir isso no seu plano?</span>
                    <span className="text-xs font-medium text-white">Simule um roteiro personalizado com este serviço</span>
                  </div>
                  
                  <button
                    id={`btn-add-to-planner-${activeService.id}`}
                    onClick={() => onSelectServiceForPlanner(activeService.title)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-gold-500/10 hover:bg-gold-500 text-gold-300 hover:text-white text-xs font-semibold tracking-wide transition-all duration-300 border border-gold-500/30 hover:border-transparent flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Adicionar ao Simulador
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
