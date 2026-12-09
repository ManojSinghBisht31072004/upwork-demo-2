import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SITE_CONFIG } from '@/config';
import { INITIAL_MEDIA_ASSETS, INITIAL_PAGES } from '@/data/cmsDefaults';
import { INITIAL_EVENTS } from '@/data/events';
import { INITIAL_LEASING_SPACES } from '@/data/leasing';
import { INITIAL_PROMOTIONS } from '@/data/promotions';
import { INITIAL_STORES } from '@/data/stores';
import { INITIAL_TRANSLATIONS } from '@/data/translations';
import {
  BrandDestination,
  CmsState,
  EnquiryRecord,
  EventItem,
  Language,
  LeasingSpace,
  MediaAsset,
  PageContentEntry,
  PromotionItem,
  StoreItem,
  TranslationEntry,
} from '@/types/cms';

const STORAGE_CMS_KEY = 'ruamchok_cms_state_v2';
const STORAGE_LANG_KEY = 'ruamchok_language_v1';

const DEFAULT_CMS_STATE: CmsState = {
  stores: INITIAL_STORES,
  promotions: INITIAL_PROMOTIONS,
  events: INITIAL_EVENTS,
  leasingSpaces: INITIAL_LEASING_SPACES,
  pages: INITIAL_PAGES,
  translations: INITIAL_TRANSLATIONS,
  mediaAssets: INITIAL_MEDIA_ASSETS,
  enquiries: [],
};

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  activeBrand: BrandDestination;
  setActiveBrand: (brand: BrandDestination) => void;
  cms: CmsState;
  t: (key: string, fallback?: string) => string;
  // Store CRUD
  upsertStore: (store: StoreItem) => void;
  deleteStore: (id: string) => void;
  // Promotion CRUD
  upsertPromotion: (promo: PromotionItem) => void;
  deletePromotion: (id: string) => void;
  // Event CRUD
  upsertEvent: (event: EventItem) => void;
  deleteEvent: (id: string) => void;
  // Leasing CRUD
  upsertLeasingSpace: (space: LeasingSpace) => void;
  deleteLeasingSpace: (id: string) => void;
  // Pages & Translations & Media
  updatePage: (page: PageContentEntry) => void;
  updateTranslation: (entry: TranslationEntry) => void;
  addMediaAsset: (asset: MediaAsset) => void;
  deleteMediaAsset: (id: string) => void;
  // Enquiries
  recordEnquiry: (enquiry: Omit<EnquiryRecord, 'id' | 'submittedAt'>) => void;
  // Reset
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadInitialCmsState(): CmsState {
  try {
    const raw = localStorage.getItem(STORAGE_CMS_KEY);
    if (!raw) return DEFAULT_CMS_STATE;
    const parsed = JSON.parse(raw) as Partial<CmsState>;
    return {
      stores: parsed.stores?.length ? parsed.stores : DEFAULT_CMS_STATE.stores,
      promotions: parsed.promotions?.length ? parsed.promotions : DEFAULT_CMS_STATE.promotions,
      events: parsed.events?.length ? parsed.events : DEFAULT_CMS_STATE.events,
      leasingSpaces: parsed.leasingSpaces?.length ? parsed.leasingSpaces : DEFAULT_CMS_STATE.leasingSpaces,
      pages: parsed.pages?.length ? parsed.pages : DEFAULT_CMS_STATE.pages,
      translations: parsed.translations?.length ? parsed.translations : DEFAULT_CMS_STATE.translations,
      mediaAssets: parsed.mediaAssets?.length ? parsed.mediaAssets : DEFAULT_CMS_STATE.mediaAssets,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return DEFAULT_CMS_STATE;
  }
}

function loadInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'th' || saved === 'en') return saved;
  } catch {
    // ignore storage access errors
  }
  return SITE_CONFIG.defaultLang;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(loadInitialLanguage);
  const [activeBrand, setActiveBrand] = useState<BrandDestination>('mall');
  const [cms, setCms] = useState<CmsState>(loadInitialCmsState);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CMS_KEY, JSON.stringify(cms));
    } catch {
      // ignore storage errors
    }
  }, [cms]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState((prev) => (prev === 'en' ? 'th' : 'en'));

  const translationMap = useMemo(() => {
    const map = new Map<string, TranslationEntry>();
    for (const item of cms.translations) {
      map.set(item.key, item);
    }
    return map;
  }, [cms.translations]);

  const t = (key: string, fallback?: string): string => {
    const entry = translationMap.get(key);
    if (!entry) return fallback ?? key;
    return language === 'th' ? entry.th || entry.en : entry.en || entry.th;
  };

  const upsertStore = (store: StoreItem) => {
    setCms((prev) => {
      const exists = prev.stores.some((s) => s.id === store.id);
      return {
        ...prev,
        stores: exists ? prev.stores.map((s) => (s.id === store.id ? store : s)) : [store, ...prev.stores],
      };
    });
  };

  const deleteStore = (id: string) => {
    setCms((prev) => ({ ...prev, stores: prev.stores.filter((s) => s.id !== id) }));
  };

  const upsertPromotion = (promo: PromotionItem) => {
    setCms((prev) => {
      const exists = prev.promotions.some((p) => p.id === promo.id);
      return {
        ...prev,
        promotions: exists
          ? prev.promotions.map((p) => (p.id === promo.id ? promo : p))
          : [promo, ...prev.promotions],
      };
    });
  };

  const deletePromotion = (id: string) => {
    setCms((prev) => ({ ...prev, promotions: prev.promotions.filter((p) => p.id !== id) }));
  };

  const upsertEvent = (event: EventItem) => {
    setCms((prev) => {
      const exists = prev.events.some((e) => e.id === event.id);
      return {
        ...prev,
        events: exists ? prev.events.map((e) => (e.id === event.id ? event : e)) : [event, ...prev.events],
      };
    });
  };

  const deleteEvent = (id: string) => {
    setCms((prev) => ({ ...prev, events: prev.events.filter((e) => e.id !== id) }));
  };

  const upsertLeasingSpace = (space: LeasingSpace) => {
    setCms((prev) => {
      const exists = prev.leasingSpaces.some((l) => l.id === space.id);
      return {
        ...prev,
        leasingSpaces: exists
          ? prev.leasingSpaces.map((l) => (l.id === space.id ? space : l))
          : [space, ...prev.leasingSpaces],
      };
    });
  };

  const deleteLeasingSpace = (id: string) => {
    setCms((prev) => ({
      ...prev,
      leasingSpaces: prev.leasingSpaces.filter((l) => l.id !== id),
    }));
  };

  const updatePage = (page: PageContentEntry) => {
    setCms((prev) => ({
      ...prev,
      pages: prev.pages.map((p) => (p.id === page.id ? page : p)),
    }));
  };

  const updateTranslation = (entry: TranslationEntry) => {
    setCms((prev) => ({
      ...prev,
      translations: prev.translations.map((tr) => (tr.key === entry.key ? entry : tr)),
    }));
  };

  const addMediaAsset = (asset: MediaAsset) => {
    setCms((prev) => ({ ...prev, mediaAssets: [asset, ...prev.mediaAssets] }));
  };

  const deleteMediaAsset = (id: string) => {
    setCms((prev) => ({ ...prev, mediaAssets: prev.mediaAssets.filter((m) => m.id !== id) }));
  };

  const recordEnquiry = (enquiry: Omit<EnquiryRecord, 'id' | 'submittedAt'>) => {
    const entry: EnquiryRecord = {
      ...enquiry,
      id: `enq-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    setCms((prev) => ({ ...prev, enquiries: [entry, ...prev.enquiries] }));
  };

  const resetDemoData = () => {
    setCms(DEFAULT_CMS_STATE);
    try {
      localStorage.removeItem(STORAGE_CMS_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        activeBrand,
        setActiveBrand,
        cms,
        t,
        upsertStore,
        deleteStore,
        upsertPromotion,
        deletePromotion,
        upsertEvent,
        deleteEvent,
        upsertLeasingSpace,
        deleteLeasingSpace,
        updatePage,
        updateTranslation,
        addMediaAsset,
        deleteMediaAsset,
        recordEnquiry,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
