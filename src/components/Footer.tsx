import React from 'react';
import Logo from './Logo';
import { SLOGAN } from '../data';
import { Mail, Phone, MapPin, Instagram, Youtube, Compass, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="bg-[#030305]/60 border-t border-white/[0.06] pt-20 pb-10 px-4 md:px-8 relative z-10 overflow-hidden backdrop-blur-md">
      
      {/* Footer Top Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/[0.06]" id="footer-grid">
        
        {/* Brand Information Section (Col-span 5) */}
        <div className="md:col-span-5 flex flex-col items-start text-left space-y-6" id="footer-brand-column">
          <Logo size="lg" className="!items-start" />
          
          <p className="text-neutral-400 text-xs md:text-sm font-light leading-relaxed max-w-sm">
            &ldquo;{SLOGAN}&rdquo;
          </p>

          {/* Social Platforms Row */}
          <div className="flex items-center gap-3.5" id="footer-socials">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.08] text-neutral-400 hover:text-gold-400 hover:border-gold-500/30 hover:bg-white/[0.05] transition-all duration-300 backdrop-blur-md"
              id="social-instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.08] text-neutral-400 hover:text-gold-400 hover:border-gold-500/30 hover:bg-white/[0.05] transition-all duration-300 backdrop-blur-md"
              id="social-youtube"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a 
              href="https://spotify.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.08] text-neutral-400 hover:text-gold-400 hover:border-gold-500/30 hover:bg-white/[0.05] transition-all duration-300 backdrop-blur-md"
              id="social-spotify"
            >
              <Compass className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links Section (Col-span 3) */}
        <div className="md:col-span-3 flex flex-col items-start text-left space-y-4" id="footer-links-column">
          <h4 className="text-xs font-mono text-gold-500 uppercase tracking-widest font-bold">
            Navegação
          </h4>
          <ul className="space-y-2.5 text-xs text-neutral-400 font-light" id="footer-links-list">
            <li>
              <a href="#services-section" className="hover:text-gold-400 transition-colors">
                Serviços de Elite
              </a>
            </li>
            <li>
              <a href="#differentials-section" className="hover:text-gold-400 transition-colors">
                Nossos Diferenciais
              </a>
            </li>
            <li>
              <a href="#packages-section" className="hover:text-gold-400 transition-colors">
                Pacotes de Sucesso
              </a>
            </li>
            <li>
              <a href="#planner-section" className="hover:text-gold-400 transition-colors">
                Simulador de Carreira
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Coordinates (Col-span 4) */}
        <div className="md:col-span-4 flex flex-col items-start text-left space-y-4" id="footer-contact-column">
          <h4 className="text-xs font-mono text-gold-500 uppercase tracking-widest font-bold">
            Contacto Comercial
          </h4>
          
          <div className="space-y-4 text-xs text-neutral-400 font-light" id="footer-contact-items">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <span>igraessence@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 pl-7 text-[10px] text-neutral-500">
                <span>geral@igraessence.com</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <span>+244 933 787 083</span>
              </div>
              <div className="flex items-center gap-3 pl-7 text-[10px] text-neutral-500">
                <span>+351 912 345 678</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
                <span>Luanda, Angola</span>
              </div>
              <div className="flex items-center gap-3 pl-7 text-[10px] text-neutral-500">
                <span>Lisboa, Portugal</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Bottom Metadata & Copyright */}
      <div className="max-w-7xl mx-auto pt-10 flex flex-col sm:flex-row items-center justify-between gap-6" id="footer-bottom">
        <div className="text-left">
          <p className="text-[10px] text-neutral-600 font-mono">
            &copy; {new Date().getFullYear()} IGRA ESSENCE. Todos os direitos reservados.
          </p>
          <p className="text-[9px] text-neutral-700 font-mono mt-1">
            Luanda & Lisboa &bull; Agência de Marketing Áudio e Visual &bull; Licenciamento SPA
          </p>
        </div>

        {/* Scroll back to top */}
        <button
          id="btn-footer-scroll-top"
          onClick={handleScrollToTop}
          className="p-3 rounded-full bg-white/[0.04] border border-white/[0.08] text-neutral-400 hover:text-gold-400 hover:border-gold-500/40 hover:bg-white/[0.08] transition-all duration-300 flex items-center justify-center cursor-pointer shadow-md backdrop-blur-md"
          title="Voltar ao Topo"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

    </footer>
  );
}
