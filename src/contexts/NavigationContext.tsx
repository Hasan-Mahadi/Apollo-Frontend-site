import React, { createContext, useState } from 'react';
import type { ReactNode } from 'react';

export type NavigationSection = 'home' | 'feed' | 'examples' | 'about' | 'contact' | 'pricing' | null;

export interface NavigationContextType {
  activeSection: NavigationSection;
  setActiveSection: (section: NavigationSection) => void;
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
}

export const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

interface NavigationProviderProps {
  children: ReactNode;
}

export const NavigationProvider: React.FC<NavigationProviderProps> = ({ children }) => {
  const [activeSection, setActiveSection] = useState<NavigationSection>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <NavigationContext.Provider 
      value={{ 
        activeSection, 
        setActiveSection, 
        isExpanded, 
        setIsExpanded 
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};
