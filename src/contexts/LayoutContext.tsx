import React, { createContext, useContext, useState, useCallback } from 'react';

interface LayoutContextType {
  showBottomNav: boolean;
  setShowBottomNav: (show: boolean) => void;
}

const LayoutContext = createContext<LayoutContextType>({
  showBottomNav: true,
  setShowBottomNav: () => {},
});

export const useLayout = () => useContext(LayoutContext);

export const LayoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showBottomNav, setShowBottomNav] = useState(true);
  return (
    <LayoutContext.Provider value={{ showBottomNav, setShowBottomNav }}>
      {children}
    </LayoutContext.Provider>
  );
};
