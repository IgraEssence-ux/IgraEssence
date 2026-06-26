import React from 'react';
import * as Icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 24 }: LucideIconProps) {
  // Map string names to Lucide icon components
  const IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    // Fallback to Sparkles if icon not found
    const Fallback = Icons.Sparkles;
    return <Fallback className={className} size={size} id={`icon-fallback-${name}`} />;
  }

  return <IconComponent className={className} size={size} id={`icon-${name}`} />;
}
