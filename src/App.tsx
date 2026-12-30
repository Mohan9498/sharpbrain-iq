import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { RequireAdmin } from './components/layout/RequireAdmin';
import { AuthProvider } from './context/AuthContext';
import { CmsProvider } from './context/CmsContext';
import { ENDPOINTS } from './router/endpoints';
import { HomePage } from './pages/public/HomePage';

const AboutPage = lazy(() =>
  import('./pages/public/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/public/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const GetStartedPage = lazy(() =>
  import('./pages/public/GetStartedPage').then((m) => ({ default: m.GetStartedPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/public/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/public/LegalPages').then((m) => ({ default: m.TermsPage }))
);
const ProgramDetailPage = lazy(() =>
  import('./pages/public/ProgramDetailPage').then((m) => ({ default: m.ProgramDetailPage }))
);
const ProgramsPage = lazy(() =>
  import('./pages/public/ProgramsPage').then((m) => ({ default: m.ProgramsPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/public/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);

// Code-split Admin CMS routes so public visitors only load public pages
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminOverviewPage = lazy(() =>
  import('./pages/admin/AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage }))
);
const AdminProgramsPage = lazy(() =>
  import('./pages/admin/AdminProgramsPage').then((m) => ({ default: m.AdminProgramsPage }))
);
const AdminProductsPage = lazy(() =>
  import('./pages/admin/AdminProductsPage').then((m) => ({ default: m.AdminProductsPage }))
);
const AdminShowcasePage = lazy(() =>
  import('./pages/admin/AdminShowcasePage').then((m) => ({ default: m.AdminShowcasePage }))
);
const AdminContentPage = lazy(() =>
  import('./pages/admin/AdminContentPage').then((m) => ({ default: m.AdminContentPage }))
);
const AdminInquiriesPage = lazy(() =>
  import('./pages/admin/AdminInquiriesPage').then((m) => ({ default: m.AdminInquiriesPage }))
);
const AdminEnrollmentsPage = lazy(() =>
  import('./pages/admin/AdminEnrollmentsPage').then((m) => ({ default: m.AdminEnrollmentsPage }))
);
const AdminSettingsPage = lazy(() =>
  import('./pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage }))
);

const SECTION_ROUTES = new Set<string>([
  ENDPOINTS.HOW_IT_WORKS,
  ENDPOINTS.BENEFITS,
  ENDPOINTS.SHOWCASE,
]);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!SECTION_ROUTES.has(pathname)) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);
  return null;
}

function AdminFallback() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center text-[0.9rem] font-medium text-ink-muted">
      Loading workspace…
    </div>
  );
}

export function App() {
  return (
      <CmsProvider>
        <AuthProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<AdminFallback />}>
              <Routes>
                {/* Public Routes */}
                <Route
                  path={ENDPOINTS.HOME}
                  element={
                    <PublicLayout>
                      <HomePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.ABOUT}
                  element={
                    <PublicLayout>
                      <AboutPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.PROGRAMS}
                  element={
                    <PublicLayout>
                      <ProgramsPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.PRODUCTS}
                  element={
                    <PublicLayout>
                      <ProductsPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.HOW_IT_WORKS}
                  element={
                    <PublicLayout>
                      <HomePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.BENEFITS}
                  element={
                    <PublicLayout>
                      <HomePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.SHOWCASE}
                  element={
                    <PublicLayout>
                      <HomePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.PROGRAM_DETAIL_PATTERN}
                  element={
                    <PublicLayout>
                      <ProgramDetailPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.CONTACT}
                  element={
                    <PublicLayout>
                      <ContactPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.GET_STARTED}
                  element={
                    <PublicLayout>
                      <GetStartedPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.PRIVACY}
                  element={
                    <PublicLayout>
                      <PrivacyPolicyPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path={ENDPOINTS.TERMS}
                  element={
                    <PublicLayout>
                      <TermsPage />
                    </PublicLayout>
                  }
                />

                {/* Admin Authentication & Protected CMS */}
                <Route path={ENDPOINTS.ADMIN_LOGIN} element={<AdminLoginPage />} />
                <Route
                  path={ENDPOINTS.ADMIN_OVERVIEW}
                  element={
                    <RequireAdmin>
                      <AdminOverviewPage />
                    </RequireAdmin>
                  }
                />
                <Route
                  path={ENDPOINTS.ADMIN_PROGRAMS}
                  element={
                    <RequireAdmin>
                      <AdminProgramsPage />
                    </RequireAdmin>
                  }
                />
                <Route
                  path={ENDPOINTS.ADMIN_PRODUCTS}
                  element={
                    <RequireAdmin>
                      <AdminProductsPage />
                    </RequireAdmin>
                  }
                />
                <Route
                  path={ENDPOINTS.ADMIN_SHOWCASE}
                  element={
                    <RequireAdmin>
                      <AdminShowcasePage />
                    </RequireAdmin>
                  }
                />
                <Route
                  path={ENDPOINTS.ADMIN_CONTENT}
                  element={
                    <RequireAdmin>
                      <AdminContentPage />
                    </RequireAdmin>
                  }
                />
                <Route
                  path={ENDPOINTS.ADMIN_INQUIRIES}
                  element={
                    <RequireAdmin>
                      <AdminInquiriesPage />
                    </RequireAdmin>
                  }
                />
                <Route
                  path={ENDPOINTS.ADMIN_ENROLLMENTS}
                  element={
                    <RequireAdmin>
                      <AdminEnrollmentsPage />
                    </RequireAdmin>
                  }
                />
                <Route
                  path={ENDPOINTS.ADMIN_SETTINGS}
                  element={
                    <RequireAdmin>
                      <AdminSettingsPage />
                    </RequireAdmin>
                  }
                />

                <Route path="*" element={<Navigate to={ENDPOINTS.HOME} replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </CmsProvider>
  );
}

export default App;
