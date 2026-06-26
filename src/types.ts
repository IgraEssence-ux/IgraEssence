export interface ServiceItem {
  id: number;
  title: string;
  category: 'audio' | 'business' | 'creative' | 'media' | 'visual';
  services: string[];
  description: string;
  iconName: string;
}

export interface PackageItem {
  id: string;
  title: string;
  description: string;
  services: string[];
  highlighted: boolean;
  tag: string;
}

export interface DifferentialItem {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export type ArtisticRole = 
  | 'Vocalista/Cantor(a)' 
  | 'Banda ou Grupo' 
  | 'Produtor/Compositor' 
  | 'Instrumentista'
  | 'Criador de Conteúdo/Influenciador';

export type PlannerGoal = 
  | 'Lançar Single/EP com Alto Impacto'
  | 'Estruturar Identidade Visual e Redes Sociais'
  | 'Produzir Videoclipe e Audiovisual de Elite'
  | 'Gestão de Carreira Completa e Monetização';
