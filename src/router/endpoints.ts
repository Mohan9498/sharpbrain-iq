/**
 * Centralized route & endpoint registry for SharpBrain IQ.
 * Import `ENDPOINTS` (or `ROUTES`) anywhere you define routes, navigate, or link.
 */
export const ENDPOINTS = {
  // Public Pages & Clean Section Routes (no # in URL)
  HOME: '/',
  ABOUT: '/about',
  PROGRAMS: '/programs',
  PROGRAM_DETAIL_PATTERN: '/programs/:slug',
  PROGRAM_DETAIL: (slug: string) => `/programs/${slug}`,
  PROGRAM_DETAIL_QUERY: (slug: string, params: Record<string, string>) => {
    const qs = new URLSearchParams(params).toString();
    return `/programs/${slug}${qs ? `?${qs}` : ''}`;
  },
  HOW_IT_WORKS: '/how-it-works',
  BENEFITS: '/benefits',
  SHOWCASE: '/showcase',
  AQ_TEST: '/aq-test',
  CONTACT: '/contact',
  GET_STARTED: '/get-started',
  PRIVACY: '/privacy',
  TERMS: '/terms',

  // Admin Authentication & CMS Workspace
  ADMIN_LOGIN: '/admin/login',
  ADMIN_OVERVIEW: '/admin',
  ADMIN_PROGRAMS: '/admin/programs',
  ADMIN_SHOWCASE: '/admin/showcase',
  ADMIN_AQ_TEST: '/admin/aq-test',
  ADMIN_CONTENT: '/admin/content',
  ADMIN_INQUIRIES: '/admin/inquiries',
  ADMIN_ENROLLMENTS: '/admin/enrollments',
  ADMIN_SETTINGS: '/admin/settings',

  // Future Backend API Endpoints (ready to wire when backend is connected)
  API: {
    LOGIN: '/api/auth/login/',
    LOGOUT: '/api/auth/logout/',
    TOKEN_REFRESH: '/api/auth/token/refresh/',
    ME: '/api/auth/me/',
    PASSWORD_OTP_REQUEST: '/api/auth/password/otp/',
    PASSWORD_OTP_VERIFY: '/api/auth/password/reset/',

    PROGRAMS_LIST: '/api/programs/',
    PROGRAM_DETAIL: (id: string) => `/api/programs/${id}/`,

    SHOWCASE_LIST: '/api/showcase/',
    SHOWCASE_DETAIL: (id: string) => `/api/showcase/${id}/`,

    AQ_QUESTIONS_LIST: '/api/aq-test/questions/',
    AQ_QUESTION_DETAIL: (id: string) => `/api/aq-test/questions/${id}/`,

    SITE_CONTENT: '/api/content/',

    INQUIRIES_LIST: '/api/inquiries/',
    INQUIRY_DETAIL: (id: string) => `/api/inquiries/${id}/`,

    ENROLLMENTS_LIST: '/api/enrollments/',
    ENROLLMENT_DETAIL: (id: string) => `/api/enrollments/${id}/`,
  },
} as const;

export const ROUTES = ENDPOINTS;
