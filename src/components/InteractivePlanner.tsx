import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA, PACKAGES_DATA } from '../data';
import { ArtisticRole, PlannerGoal } from '../types';
import { 
  Sparkles, Music, Star, ArrowRight, ArrowLeft, CheckCircle2, 
  Send, Calendar, Target, Award, Rocket, FileText, Smartphone 
} from 'lucide-react';

interface InteractivePlannerProps {
  preselectedService: string | null;
  preselectedPackage: string | null;
  clearPreselections: () => void;
}

export default function InteractivePlanner({ 
  preselectedService, 
  preselectedPackage,
  clearPreselections
}: InteractivePlannerProps) {
  // Wizard steps: 1 = Role, 2 = Goal, 3 = Services Selection, 4 = Generated Roadmap & Contact
  const [step, setStep] = useState<number>(1);
  
  // Selection States
  const [selectedRole, setSelectedRole] = useState<ArtisticRole>('Vocalista/Cantor(a)');
  const [selectedGoal, setSelectedGoal] = useState<PlannerGoal>('Lançar Single/EP com Alto Impacto');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  
  // Contact Form States
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // List of roles
  const roles: ArtisticRole[] = [
    'Vocalista/Cantor(a)',
    'Banda ou Grupo',
    'Produtor/Compositor',
    'Instrumentista',
    'Criador de Conteúdo/Influenciador'
  ];

  // List of goals
  const goals: PlannerGoal[] = [
    'Lançar Single/EP com Alto Impacto',
    'Estruturar Identidade Visual e Redes Sociais',
    'Produzir Videoclipe e Audiovisual de Elite',
    'Gestão de Carreira Completa e Monetização'
  ];

  // Auto-selection of services based on selected goal
  useEffect(() => {
    // If there is a preselected service, don't override immediately if already in step 3
    if (step === 3 && preselectedService) return;

    let defaultServices: string[] = [];
    if (selectedGoal === 'Lançar Single/EP com Alto Impacto') {
      defaultServices = ['Produção Musical', 'Distribuição Digital', 'Marketing Musical', 'Design Gráfico'];
    } else if (selectedGoal === 'Estruturar Identidade Visual e Redes Sociais') {
      defaultServices = ['Design Gráfico', 'Gestão de Mídia', 'Fotografia Profissional', 'Branding Artístico'];
    } else if (selectedGoal === 'Produzir Videoclipe e Audiovisual de Elite') {
      defaultServices = ['Produção Audiovisual', 'Direção Artística', 'Fotografia Profissional', 'Marketing Musical'];
    } else if (selectedGoal === 'Gestão de Carreira Completa e Monetização') {
      defaultServices = ['Gestão de Carreira Artística', 'Gestão Comercial', 'Assessoria de Imprensa', 'Consultoria'];
    }
    setSelectedServices(defaultServices);
  }, [selectedGoal]);

  // Handle outside pre-selection hooks (from other sections)
  useEffect(() => {
    if (preselectedService) {
      // Find matching service block and add it
      if (!selectedServices.includes(preselectedService)) {
        setSelectedServices(prev => [...prev, preselectedService]);
      }
      setStep(3); // Jump straight to selection to let them see it
      clearPreselections();
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedPackage) {
      // Set services matching this package
      if (preselectedPackage === 'Pacote Básico') {
        setSelectedGoal('Lançar Single/EP com Alto Impacto');
        setSelectedServices(['Produção Musical', 'Distribuição Digital', 'Design Gráfico']);
      } else if (preselectedPackage === 'Pacote Profissional') {
        setSelectedGoal('Lançar Single/EP com Alto Impacto');
        setSelectedServices(['Produção Musical', 'Distribuição Digital', 'Marketing Musical', 'Gestão de Mídia', 'Produção Audiovisual']);
      } else if (preselectedPackage === 'Pacote Premium') {
        setSelectedGoal('Gestão de Carreira Completa e Monetização');
        setSelectedServices(SERVICES_DATA.map(s => s.title)); // select all
      }
      setStep(3); // Go to service page to review
      clearPreselections();
    }
  }, [preselectedPackage]);

  // Handle service toggle
  const toggleService = (title: string) => {
    if (selectedServices.includes(title)) {
      setSelectedServices(prev => prev.filter(s => s !== title));
    } else {
      setSelectedServices(prev => [...prev, title]);
    }
  };

  // Determine which package fits best based on services count or choices
  const recommendedPackage = () => {
    const hasCareerManagement = selectedServices.includes('Gestão de Carreira Artística') || selectedServices.includes('Gestão Comercial');
    const servicesCount = selectedServices.length;

    if (hasCareerManagement || servicesCount >= 8) {
      return PACKAGES_DATA.find(p => p.id === 'premium') || PACKAGES_DATA[2];
    } else if (servicesCount >= 4) {
      return PACKAGES_DATA.find(p => p.id === 'pro') || PACKAGES_DATA[1];
    } else {
      return PACKAGES_DATA.find(p => p.id === 'basic') || PACKAGES_DATA[0];
    }
  };

  // Submit Blueprint Form
  const handleSubmitBlueprint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 1200);
  };

  const currentPackage = recommendedPackage();

  return (
    <section id="planner-section" className="py-24 bg-[#050507]/40 border-t border-white/[0.06] px-4 md:px-8 relative z-10 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12 flex flex-col items-center" id="planner-header">
          <span className="text-gold-500 font-mono text-xs uppercase tracking-[0.25em] mb-3 flex items-center gap-1.5">
            <Rocket className="w-3.5 h-3.5" /> Estúdio de Planejamento IGRA
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight mb-4">
            Simulador de <span className="gold-text-gradient">Carreira Artística</span>
          </h2>
          <p className="text-neutral-300 font-light max-w-2xl text-sm md:text-base leading-relaxed">
            Desenhe o seu plano de ação em menos de 1 minuto. Responda às perguntas e veja um cronograma estratégico exclusivo gerado na hora pela nossa agência.
          </p>
        </div>

        {/* Wizard Progress Indicator */}
        <div className="flex items-center justify-center gap-2 mb-12" id="planner-progress-steps">
          {[1, 2, 3, 4].map((stepNum) => (
            <React.Fragment key={stepNum}>
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                  step === stepNum 
                    ? 'bg-gold-500 text-white shadow-[0_0_15px_rgba(255,92,0,0.4)]'
                    : step > stepNum 
                      ? 'bg-gold-950/40 text-gold-300 border border-gold-500/30'
                      : 'bg-white/[0.03] text-neutral-500 border border-white/[0.08]'
                }`}
                id={`progress-dot-${stepNum}`}
              >
                {stepNum}
              </div>
              {stepNum < 4 && (
                <div 
                  className={`h-0.5 w-10 md:w-16 transition-all ${
                    step > stepNum ? 'bg-gold-500' : 'bg-white/[0.08]'
                  }`}
                  id={`progress-line-${stepNum}`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Dynamic Step Content Wrapper */}
        <div className="bg-white/[0.04] border border-white/[0.08] rounded-3xl p-6 md:p-10 relative overflow-hidden backdrop-blur-xl animate-fade-in" id="planner-card-wrapper">
          <div className="absolute top-0 left-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl pointer-events-none" />

          <AnimatePresence mode="wait">
            
            {/* STEP 1: SELECT ARTISTIC ROLE */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="text-center"
                id="planner-step-1"
              >
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 font-display">
                  Qual é a sua principal atuação artística?
                </h3>
                <p className="text-neutral-400 text-xs md:text-sm font-light mb-8">
                  Selecione a categoria que melhor representa o seu trabalho.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10" id="roles-selectors-grid">
                  {roles.map((role) => (
                    <button
                      key={role}
                      id={`btn-role-${role.replace(/\//g, '-')}`}
                      onClick={() => setSelectedRole(role)}
                      className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group cursor-pointer backdrop-blur-sm ${
                        selectedRole === role
                          ? 'bg-white/[0.08] border-gold-500 shadow-[0_4px_25px_rgba(255,92,0,0.15)]'
                          : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.15]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-lg transition-all ${
                          selectedRole === role ? 'bg-gold-500 text-white' : 'bg-white/[0.05] text-gold-500 group-hover:text-gold-300'
                        }`}>
                          <Music className="w-5 h-5" />
                        </div>
                        <span className={`text-sm font-semibold transition-all ${
                          selectedRole === role ? 'text-white' : 'text-neutral-300'
                        }`}>
                          {role}
                        </span>
                      </div>
                      
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        selectedRole === role ? 'border-gold-500 bg-gold-500' : 'border-white/[0.08] bg-transparent'
                      }`}>
                        {selectedRole === role && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-end max-w-2xl mx-auto">
                  <button
                    id="btn-step-1-next"
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-xl bg-gold-500 text-white font-bold text-xs tracking-wider uppercase hover:bg-gold-600 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-gold-500/20"
                  >
                    Próximo Passo
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: CHOOSE STRATEGIC GOAL */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="text-center"
                id="planner-step-2"
              >
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 font-display">
                  Qual o seu principal objetivo estratégico hoje?
                </h3>
                <p className="text-neutral-400 text-xs md:text-sm font-light mb-8">
                  Isso nos ajuda a definir as prioridades do seu plano estratégico.
                </p>

                <div className="grid grid-cols-1 gap-4 max-w-2xl mx-auto mb-10" id="goals-selectors-list">
                  {goals.map((goal) => (
                    <button
                      key={goal}
                      id={`btn-goal-${goal.substring(0, 8)}`}
                      onClick={() => setSelectedGoal(goal)}
                      className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group cursor-pointer backdrop-blur-sm ${
                        selectedGoal === goal
                          ? 'bg-white/[0.08] border-gold-500 shadow-[0_4px_25px_rgba(255,92,0,0.15)]'
                          : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.15]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-lg transition-all ${
                          selectedGoal === goal ? 'bg-gold-500 text-white' : 'bg-white/[0.05] text-gold-500 group-hover:text-gold-300'
                        }`}>
                          <Target className="w-5 h-5" />
                        </div>
                        <span className={`text-sm font-semibold transition-all ${
                          selectedGoal === goal ? 'text-white' : 'text-neutral-300'
                        }`}>
                          {goal}
                        </span>
                      </div>
                      
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        selectedGoal === goal ? 'border-gold-500 bg-gold-500' : 'border-white/[0.08] bg-transparent'
                      }`}>
                        {selectedGoal === goal && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between max-w-2xl mx-auto">
                  <button
                    id="btn-step-2-back"
                    onClick={() => setStep(1)}
                    className="px-6 py-3 rounded-xl bg-white/[0.04] text-neutral-300 font-semibold text-xs tracking-wider uppercase hover:text-white transition-all flex items-center gap-2 border border-white/[0.08] backdrop-blur-md cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Voltar
                  </button>
                  
                  <button
                    id="btn-step-2-next"
                    onClick={() => setStep(3)}
                    className="px-6 py-3 rounded-xl bg-gold-500 text-white font-bold text-xs tracking-wider uppercase hover:bg-gold-600 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-gold-500/20"
                  >
                    Avançar
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: CUSTOM SERVICES CHECKLIST */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="text-center"
                id="planner-step-3"
              >
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1 font-display">
                  Selecione as suas frentes de interesse
                </h3>
                <p className="text-neutral-400 text-xs md:text-sm font-light mb-8 max-w-lg mx-auto">
                  Nós pré-selecionamos as frentes mais recomendadas para o seu objetivo, mas você pode customizar como desejar.
                </p>

                {/* Grid checklist of all 13 services */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-10 text-left" id="planner-services-checklist">
                  {SERVICES_DATA.map((service) => {
                    const isSelected = selectedServices.includes(service.title);
                    return (
                      <div
                        key={service.id}
                        id={`planner-check-item-${service.id}`}
                        onClick={() => toggleService(service.title)}
                        className={`p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between group backdrop-blur-sm ${
                          isSelected
                            ? 'bg-gold-500/10 border-gold-500/50'
                            : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.15]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`p-1.5 rounded transition-all ${
                            isSelected ? 'text-gold-300 bg-gold-950/40' : 'text-neutral-400 group-hover:text-gold-500'
                          }`}>
                            <Star className="w-3.5 h-3.5" />
                          </div>
                          <span className={`text-xs font-semibold tracking-wide ${
                            isSelected ? 'text-gold-300' : 'text-neutral-300'
                          }`}>
                            {service.title}
                          </span>
                        </div>
                        
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                          isSelected ? 'bg-gold-500 border-gold-500 text-white' : 'border-white/[0.08] bg-transparent'
                        }`}>
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3px]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between">
                  <button
                    id="btn-step-3-back"
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-xl bg-white/[0.04] text-neutral-300 font-semibold text-xs tracking-wider uppercase hover:text-white transition-all flex items-center gap-2 border border-white/[0.08] backdrop-blur-md cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Voltar
                  </button>
                  
                  <button
                    id="btn-step-3-next"
                    onClick={() => setStep(4)}
                    className="px-8 py-3 rounded-xl bg-gold-500 text-white font-bold text-xs tracking-wider uppercase hover:bg-gold-600 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-gold-500/20"
                  >
                    Gerar Roteiro Artístico
                    <Rocket className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: BLUEPRINT ROADMAP & LEAD FORM */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-left"
                id="planner-step-4"
              >
                {!formSubmitted ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="roadmap-summary-container">
                    
                    {/* Dynamic Blueprint Roadmap Details */}
                    <div className="lg:col-span-7 space-y-6" id="blueprint-details">
                      <div>
                        <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest block mb-1">Resultado da Simulação</span>
                        <h3 className="text-xl md:text-2xl font-bold text-white font-display">
                          Seu Roteiro <span className="gold-text-gradient">IGRA ESSENCE</span>
                        </h3>
                        <p className="text-neutral-400 text-xs mt-1">
                          Direcionado para: <strong className="text-neutral-200">{selectedRole}</strong> &bull; Foco: <strong className="text-neutral-200">{selectedGoal}</strong>
                        </p>
                      </div>

                      {/* Chronological custom 4-Phase Strategy */}
                      <div className="space-y-4" id="chronological-blueprint">
                        {/* Phase 1 */}
                        <div className="p-4 bg-white/[0.02] rounded-xl border border-white/[0.05] flex gap-4">
                          <div className="text-gold-500 font-mono font-bold text-sm shrink-0">Fase 1</div>
                          <div>
                            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Conceito, Identidade & Planejamento</h4>
                            <p className="text-neutral-300 text-[11px] mt-1 leading-relaxed">
                              Alinhamento da marca artística, desenvolvimento de briefing visual e mapeamento de público-alvo antes de qualquer gravação.
                            </p>
                          </div>
                        </div>

                        {/* Phase 2 */}
                        <div className="p-4 bg-white/[0.02] rounded-xl border border-white/[0.05] flex gap-4">
                          <div className="text-gold-500 font-mono font-bold text-sm shrink-0">Fase 2</div>
                          <div>
                            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Gravação, Production & Audiovisual</h4>
                            <p className="text-neutral-300 text-[11px] mt-1 leading-relaxed">
                              Criação do instrumental/Beat, captação vocal orientada, masterização e produção dos materiais visuais secundários e videoclipes.
                            </p>
                          </div>
                        </div>

                        {/* Phase 3 */}
                        <div className="p-4 bg-white/[0.02] rounded-xl border border-white/[0.05] flex gap-4">
                          <div className="text-gold-500 font-mono font-bold text-sm shrink-0">Fase 3</div>
                          <div>
                            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Distribuição & Estratégia Digital</h4>
                            <p className="text-neutral-300 text-[11px] mt-1 leading-relaxed">
                              Geração de ISRC, agendamento nas plataformas globais (Spotify, Apple, TikTok), planejamento de mídias e ativação de playlists.
                            </p>
                          </div>
                        </div>

                        {/* Phase 4 */}
                        <div className="p-4 bg-white/[0.02] rounded-xl border border-white/[0.05] flex gap-4">
                          <div className="text-gold-500 font-mono font-bold text-sm shrink-0">Fase 4</div>
                          <div>
                            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Marketing, Imprensa & Comercial</h4>
                            <p className="text-neutral-300 text-[11px] mt-1 leading-relaxed">
                              Campanhas de tráfego pago, assessoria de imprensa direcionando portais, e prospecção inicial de parcerias e shows.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Package recommendation callout */}
                      <div className="p-4 rounded-xl bg-gold-500/5 border border-gold-500/20 text-xs backdrop-blur-sm">
                        <p className="text-gold-300 font-semibold flex items-center gap-2 mb-1.5">
                          <Award className="w-4 h-4" />
                          Pacote Recomendado: {currentPackage.title}
                        </p>
                        <p className="text-neutral-300 leading-normal text-[11px]">
                          Com base nas frentes escolhidas ({selectedServices.length} frentes), o {currentPackage.title} atende com melhor eficácia suas metas estratégicas.
                        </p>
                      </div>
                    </div>

                    {/* Lead generation Form column */}
                    <div className="lg:col-span-5 bg-white/[0.02] border border-white/[0.06] rounded-2xl p-5 backdrop-blur-md" id="roadmap-form-column">
                      <div className="mb-4">
                        <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                          <Send className="w-4 h-4 text-gold-500" /> Custo e Orçamento
                        </h4>
                        <p className="text-[11px] text-neutral-400 leading-normal mt-1">
                          Insira seus contatos profissionais abaixo para enviar esta simulação de {selectedServices.length} frentes para nosso time comercial receber você.
                        </p>
                      </div>

                      <form onSubmit={handleSubmitBlueprint} className="space-y-4" id="lead-form">
                        <div>
                          <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block mb-1">Nome Completo</label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Seu nome artístico ou oficial"
                            className="w-full bg-white/[0.02] border border-white/[0.08] rounded-lg p-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-500/50 backdrop-blur-sm"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block mb-1">E-mail Profissional</label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="artista@exemplo.com"
                            className="w-full bg-white/[0.02] border border-white/[0.08] rounded-lg p-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-500/50 backdrop-blur-sm"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block mb-1">WhatsApp / Contacto</label>
                          <input
                            type="text"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+244 933 787 083"
                            className="w-full bg-white/[0.02] border border-white/[0.08] rounded-lg p-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-500/50 backdrop-blur-sm"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block mb-1">Nota Adicional (Opcional)</label>
                          <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Diga mais sobre suas influências ou projetos ativos..."
                            rows={3}
                            className="w-full bg-white/[0.02] border border-white/[0.08] rounded-lg p-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-500/50 resize-none backdrop-blur-sm"
                          />
                        </div>

                        <button
                          type="submit"
                          id="btn-submit-blueprint"
                          disabled={isSubmitting}
                          className="w-full py-3 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold-500/20"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Enviando plano...
                            </>
                          ) : (
                            <>
                              Enviar Proposta Comercial
                              <Send className="w-3.5 h-3.5 fill-white" />
                            </>
                          )}
                        </button>
                      </form>
                    </div>

                  </div>
                ) : (
                  /* Form Success State */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16 px-4 flex flex-col items-center"
                    id="blueprint-form-success"
                  >
                    <div className="w-16 h-16 rounded-full bg-gold-500/10 text-gold-300 border border-gold-500/30 flex items-center justify-center mb-6 backdrop-blur-md">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white font-display mb-3">
                      Orçamento Solicitado com Sucesso!
                    </h3>
                    
                    <p className="text-neutral-300 text-sm font-light max-w-md mx-auto leading-relaxed mb-8">
                      Obrigado, <strong className="text-white">{name}</strong>. Nosso especialista de carreira da <strong className="text-gold-300">IGRA ESSENCE</strong> recebeu seu roteiro estratégico com {selectedServices.length} frentes. Entraremos em contato via <strong className="text-white">{phone}</strong> ou e-mail nas próximas 24 horas úteis.
                    </p>

                    <div className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.08] max-w-sm mb-8 text-left backdrop-blur-md">
                      <span className="text-[10px] font-mono text-neutral-400 uppercase block">Resumo do plano de {name}</span>
                      <ul className="text-xs text-neutral-300 mt-2 space-y-1.5 list-disc pl-4 font-mono">
                        <li>Foco: {selectedGoal}</li>
                        <li>Serviços: {selectedServices.slice(0, 3).join(', ')}...</li>
                        <li>Sugerido: {currentPackage.title}</li>
                      </ul>
                    </div>

                    <button
                      id="btn-restart-planner"
                      onClick={() => {
                        setFormSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                        setStep(1);
                      }}
                      className="px-6 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white font-semibold text-xs tracking-wider uppercase transition-all border border-white/[0.08] cursor-pointer"
                    >
                      Nova Simulação
                    </button>
                  </motion.div>
                )}

                {/* Back navigation when not in success state */}
                {!formSubmitted && (
                  <div className="flex justify-between mt-8 pt-6 border-t border-white/[0.08]">
                    <button
                      id="btn-step-4-back"
                      onClick={() => setStep(3)}
                      className="px-6 py-3 rounded-xl bg-white/[0.04] text-neutral-300 font-semibold text-xs tracking-wider uppercase hover:text-white transition-all flex items-center gap-2 border border-white/[0.08] backdrop-blur-md cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Ajustar Serviços
                    </button>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
