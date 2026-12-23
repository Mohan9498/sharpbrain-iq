import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_CMS_STORE } from '../data/defaultData';
import type {
  AqQuestion,
  CmsStore,
  EnrollmentRequest,
  Inquiry,
  Program,
  ShowcaseItem,
  SiteContent,
} from '../types/cms';

const CMS_STORAGE_KEY = 'sharpbrain_cms_store_v1';

function loadInitialStore(): CmsStore {
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return DEFAULT_CMS_STORE;
    const parsed = JSON.parse(raw) as Partial<CmsStore>;
    const validKeys = new Set(DEFAULT_CMS_STORE.showcaseItems.map((item) => item.key));
    const savedShowcase =
      Array.isArray(parsed.showcaseItems) && parsed.showcaseItems.length > 0
        ? parsed.showcaseItems.filter((item) => validKeys.has(item.key))
        : DEFAULT_CMS_STORE.showcaseItems;
    const existingKeys = new Set(savedShowcase.map((item) => item.key));
    const missingDefaults = DEFAULT_CMS_STORE.showcaseItems.filter(
      (item) => !existingKeys.has(item.key)
    );

    return {
      programs: Array.isArray(parsed.programs) && parsed.programs.length > 0 ? parsed.programs : DEFAULT_CMS_STORE.programs,
      showcaseItems: [...savedShowcase, ...missingDefaults],
      aqQuestions:
        Array.isArray(parsed.aqQuestions) && parsed.aqQuestions.length > 0
          ? parsed.aqQuestions
          : DEFAULT_CMS_STORE.aqQuestions,
      siteContent: { ...DEFAULT_CMS_STORE.siteContent, ...(parsed.siteContent ?? {}) },
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      enrollments: Array.isArray(parsed.enrollments) ? parsed.enrollments : [],
      lastUpdated: parsed.lastUpdated ?? DEFAULT_CMS_STORE.lastUpdated,
    };
  } catch {
    return DEFAULT_CMS_STORE;
  }
}

interface CmsContextValue {
  store: CmsStore;
  updateSiteContent: (patch: Partial<SiteContent>) => void;
  upsertProgram: (program: Program) => void;
  deleteProgram: (id: string) => void;
  updateShowcaseItem: (id: string, patch: Partial<ShowcaseItem>) => void;
  updateAqQuestions: (questions: AqQuestion[]) => void;
  resetAqQuestions: () => void;
  addInquiry: (input: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => Inquiry;
  updateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  deleteInquiry: (id: string) => void;
  addEnrollment: (
    input: Omit<EnrollmentRequest, 'id' | 'createdAt' | 'status' | 'internalNote'>
  ) => EnrollmentRequest;
  updateEnrollment: (
    id: string,
    patch: Partial<Pick<EnrollmentRequest, 'status' | 'internalNote'>>
  ) => void;
  deleteEnrollment: (id: string) => void;
  exportStoreJson: () => string;
  importStoreJson: (json: string) => { ok: boolean; error?: string };
  resetStore: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<CmsStore>(() => loadInitialStore());

  useEffect(() => {
    try {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota issues
    }
  }, [store]);

  const touch = (prev: CmsStore, next: Partial<CmsStore>): CmsStore => ({
    ...prev,
    ...next,
    lastUpdated: new Date().toISOString(),
  });

  const updateSiteContent = (patch: Partial<SiteContent>) => {
    setStore((prev) => touch(prev, { siteContent: { ...prev.siteContent, ...patch } }));
  };

  const upsertProgram = (program: Program) => {
    setStore((prev) => {
      const exists = prev.programs.some((p) => p.id === program.id);
      const programs = exists
        ? prev.programs.map((p) => (p.id === program.id ? program : p))
        : [...prev.programs, program];
      return touch(prev, { programs: programs.sort((a, b) => a.order - b.order) });
    });
  };

  const deleteProgram = (id: string) => {
    setStore((prev) => touch(prev, { programs: prev.programs.filter((p) => p.id !== id) }));
  };

  const updateShowcaseItem = (id: string, patch: Partial<ShowcaseItem>) => {
    setStore((prev) =>
      touch(prev, {
        showcaseItems: prev.showcaseItems.map((item) =>
          item.id === id ? { ...item, ...patch } : item
        ),
      })
    );
  };

  const addInquiry = (input: Omit<Inquiry, 'id' | 'createdAt' | 'status'>): Inquiry => {
    const item: Inquiry = {
      ...input,
      id: makeId('inq'),
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    setStore((prev) => touch(prev, { inquiries: [item, ...prev.inquiries] }));
    return item;
  };

  const updateInquiryStatus = (id: string, status: Inquiry['status']) => {
    setStore((prev) =>
      touch(prev, {
        inquiries: prev.inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq)),
      })
    );
  };

  const deleteInquiry = (id: string) => {
    setStore((prev) => touch(prev, { inquiries: prev.inquiries.filter((inq) => inq.id !== id) }));
  };

  const addEnrollment = (
    input: Omit<EnrollmentRequest, 'id' | 'createdAt' | 'status' | 'internalNote'>
  ): EnrollmentRequest => {
    const req: EnrollmentRequest = {
      ...input,
      id: makeId('enr'),
      createdAt: new Date().toISOString(),
      status: 'new',
      internalNote: '',
    };
    setStore((prev) => touch(prev, { enrollments: [req, ...prev.enrollments] }));
    return req;
  };

  const updateEnrollment = (
    id: string,
    patch: Partial<Pick<EnrollmentRequest, 'status' | 'internalNote'>>
  ) => {
    setStore((prev) =>
      touch(prev, {
        enrollments: prev.enrollments.map((enr) => (enr.id === id ? { ...enr, ...patch } : enr)),
      })
    );
  };

  const deleteEnrollment = (id: string) => {
    setStore((prev) =>
      touch(prev, { enrollments: prev.enrollments.filter((enr) => enr.id !== id) })
    );
  };

  const exportStoreJson = () => JSON.stringify(store, null, 2);

  const importStoreJson = (json: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(json) as Partial<CmsStore>;
      if (!parsed.programs || !parsed.siteContent || !parsed.showcaseItems) {
        return { ok: false, error: 'Invalid backup structure: missing core CMS sections.' };
      }
      setStore({
        programs: parsed.programs,
        showcaseItems: parsed.showcaseItems,
        aqQuestions:
          Array.isArray(parsed.aqQuestions) && parsed.aqQuestions.length > 0
            ? parsed.aqQuestions
            : DEFAULT_CMS_STORE.aqQuestions,
        siteContent: { ...DEFAULT_CMS_STORE.siteContent, ...parsed.siteContent },
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        enrollments: Array.isArray(parsed.enrollments) ? parsed.enrollments : [],
        lastUpdated: new Date().toISOString(),
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON backup file.' };
    }
  };

  const updateAqQuestions = (questions: AqQuestion[]) => {
    setStore((prev) => touch(prev, { aqQuestions: questions }));
  };

  const resetAqQuestions = () => {
    setStore((prev) => touch(prev, { aqQuestions: DEFAULT_CMS_STORE.aqQuestions }));
  };

  const resetStore = () => {
    setStore({ ...DEFAULT_CMS_STORE, lastUpdated: new Date().toISOString() });
  };

  return (
    <CmsContext.Provider
      value={{
        store,
        updateSiteContent,
        upsertProgram,
        deleteProgram,
        updateShowcaseItem,
        updateAqQuestions,
        resetAqQuestions,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        addEnrollment,
        updateEnrollment,
        deleteEnrollment,
        exportStoreJson,
        importStoreJson,
        resetStore,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used within CmsProvider');
  return ctx;
}
