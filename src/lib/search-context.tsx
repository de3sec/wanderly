"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type SearchState = {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: {
    adults: number;
    children: number;
  };
};

type SearchContextType = {
  searchState: SearchState;
  updateSearch: (updates: Partial<SearchState>) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  activeField: string | null;
  setActiveField: (field: string | null) => void;
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [searchState, setSearchState] = useState<SearchState>({
    location: '',
    checkIn: null,
    checkOut: null,
    guests: {
      adults: 1,
      children: 0,
    },
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);

  // Initialize from URL parameters on client side
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const location = urlParams.get('location') || '';
      const checkinParam = urlParams.get('checkin');
      const checkoutParam = urlParams.get('checkout');
      const adults = parseInt(urlParams.get('adults') || '1');
      const children = parseInt(urlParams.get('children') || '0');

      const checkIn = checkinParam ? new Date(checkinParam) : null;
      const checkOut = checkoutParam ? new Date(checkoutParam) : null;

      // Only update if we have URL parameters
      if (location || checkinParam || checkoutParam || urlParams.get('adults') || urlParams.get('children')) {
        setSearchState({
          location,
          checkIn,
          checkOut,
          guests: {
            adults,
            children,
          },
        });
      }
    }
  }, []);

  const updateSearch = (updates: Partial<SearchState>) => {
    setSearchState(prev => ({
      ...prev,
      ...updates,
      guests: updates.guests ? { ...prev.guests, ...updates.guests } : prev.guests,
    }));
  };

  return (
    <SearchContext.Provider value={{
      searchState,
      updateSearch,
      isSearchOpen,
      setIsSearchOpen,
      activeField,
      setActiveField,
    }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
} 