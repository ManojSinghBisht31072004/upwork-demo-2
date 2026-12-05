import React, { createContext, useContext, useState } from 'react';
import { CountryMarket, InquiryPayload, LanguageCode } from '@/types';
import { COUNTRY_MARKETS, UI_TRANSLATIONS } from '@/data/brand';

interface InquiryModalState {
  isOpen: boolean;
  type: InquiryPayload['inquiryType'];
  defaultProduct?: string;
}

interface LocaleContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  market: CountryMarket;
  setMarketCode: (code: string) => void;
  t: (typeof UI_TRANSLATIONS)['EN'];
  inquiryModal: InquiryModalState;
  openInquiryModal: (type: InquiryPayload['inquiryType'], defaultProduct?: string) => void;
  closeInquiryModal: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isCatalogueModalOpen: boolean;
  openCatalogueModal: () => void;
  closeCatalogueModal: () => void;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [marketCode, setMarketCode] = useState<string>('GLOBAL');
  const [inquiryModal, setInquiryModal] = useState<InquiryModalState>({
    isOpen: false,
    type: 'Sample Request',
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCatalogueModalOpen, setIsCatalogueModalOpen] = useState(false);

  const market =
    COUNTRY_MARKETS.find((m) => m.code === marketCode) || COUNTRY_MARKETS[0];

  const openInquiryModal = (
    type: InquiryPayload['inquiryType'],
    defaultProduct?: string
  ) => {
    setInquiryModal({ isOpen: true, type, defaultProduct });
  };

  const closeInquiryModal = () => {
    setInquiryModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <LocaleContext.Provider
      value={{
        language,
        setLanguage,
        market,
        setMarketCode,
        t: UI_TRANSLATIONS[language],
        inquiryModal,
        openInquiryModal,
        closeInquiryModal,
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        isCatalogueModalOpen,
        openCatalogueModal: () => setIsCatalogueModalOpen(true),
        closeCatalogueModal: () => setIsCatalogueModalOpen(false),
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used inside LocaleProvider');
  }
  return ctx;
}
