import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  RefreshCw,
  Settings,
  Shapes,
  UserCheck,
  X,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../components/common/BrandMark';
import { ThemeSwitchPill } from '../../components/common/ThemeSwitchPill';
import { useAuth } from '../../context/AuthContext';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';
import { ENDPOINTS } from '../../router/endpoints';

const ADMIN_THEME_KEY = 'sharpbrain_admin_theme';

const ADMIN_NAV = [
  { to: ENDPOINTS.ADMIN_OVERVIEW, label: 'Overview', icon: LayoutDashboard, end: true },
  { to: ENDPOINTS.ADMIN_PROGRAMS, label: 'Programs', icon: BookOpen, end: false },
  { to: ENDPOINTS.ADMIN_SHOWCASE, label: 'Learning Showcase', icon: Shapes, end: false },
  { to: ENDPOINTS.ADMIN_AQ_TEST, label: 'AQ Test', icon: ClipboardCheck, end: false },
  { to: ENDPOINTS.ADMIN_CONTENT, label: 'Website Content', icon: FileText, end: false },
  { to: ENDPOINTS.ADMIN_INQUIRIES, label: 'Inquiries', icon: Mail, end: false },
  { to: ENDPOINTS.ADMIN_ENROLLMENTS, label: 'Enrollments', icon: UserCheck, end: false },
  { to: ENDPOINTS.ADMIN_SETTINGS, label: 'Account & Settings', icon: Settings, end: false },
];

function getInitials(name?: string): string {
  if (!name?.trim()) return 'A';
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
}

export function AdminLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const { session, logout } = useAuth();
  const { store } = useCms();

  usePageMeta({
    title: `${title} — SharpBrain IQ Admin`,
    description: 'Protected SharpBrain IQ content management workspace.',
    noindex: true,
  });

  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      window.location.reload();
    }, 180);
  };
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ADMIN_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const handleThemeChange = (nextDark: boolean) => {
    setIsDark(nextDark);
    try {
      localStorage.setItem(ADMIN_THEME_KEY, nextDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  };

  const newInquiries = store.inquiries.filter((i) => i.status === 'new').length;
  const newEnrollments = store.enrollments.filter((e) => e.status === 'new').length;

  const handleLogout = () => {
    logout();
    navigate(ENDPOINTS.ADMIN_LOGIN, { replace: true });
  };

  const renderNavItems = () => (
    <nav className="flex-1 px-3 py-3 space-y-0.5" aria-label="Admin navigation">
      <p className="px-3 pb-1.5 pt-1 text-[0.68rem] font-semibold uppercase tracking-widest text-[#9E88BA]">
        Workspace
      </p>
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const badge =
          item.to === ENDPOINTS.ADMIN_INQUIRIES && newInquiries > 0
            ? newInquiries
            : item.to === ENDPOINTS.ADMIN_ENROLLMENTS && newEnrollments > 0
              ? newEnrollments
              : 0;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `relative flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-[0.86rem] font-medium transition-colors ${
                isActive
                  ? 'bg-white/12 text-white shadow-[inset_3px_0_0_#F7BE0D]'
                  : 'text-[#DCD0EC] hover:bg-white/6 hover:text-white'
              }`
            }
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Icon className="h-4 w-4 shrink-0 opacity-90" strokeWidth={1.8} />
              <span className="truncate">{item.label}</span>
            </span>
            {badge > 0 && (
              <span className="rounded-full bg-gold px-1.5 py-0.5 text-[0.68rem] font-bold leading-none text-purple-deep">
                {badge}
              </span>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  const renderProfileFooter = () => (
    <div className="p-3 border-t border-white/10 space-y-2.5">
      <Link
        to={ENDPOINTS.ADMIN_SETTINGS}
        onClick={() => setSidebarOpen(false)}
        className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-white/8 transition-colors"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-[0.76rem] font-bold text-purple-deep">
          {getInitials(session?.displayName)}
        </span>
        <span className="min-w-0">
          <span className="block text-[0.83rem] font-semibold text-white truncate leading-tight">
            {session?.displayName ?? 'Administrator'}
          </span>
          <span className="block text-[0.72rem] text-[#CBBCE0] truncate leading-tight mt-0.5">
            {session?.email}
          </span>
        </span>
      </Link>
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <ThemeSwitchPill isDark={isDark} onChange={handleThemeChange} />
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 text-[0.76rem] font-medium text-[#F0E8F8] hover:bg-gold/20 hover:border-gold/50 hover:text-white transition-colors cursor-pointer"
          title="Log out"
          aria-label="Log out"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      data-admin-theme={isDark ? 'dark' : 'light'}
      className={`min-h-screen flex overflow-x-hidden transition-colors duration-300 ${
        isDark ? 'admin-dark bg-[#0B0D14] text-[#E5E9F2]' : 'bg-[#F6F2FA]'
      }`}
    >
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-60 lg:flex-col bg-[#230B3B] text-white shrink-0 sticky top-0 h-screen">
        <div className="px-4 py-3.5 border-b border-white/10">
          <Link to={ENDPOINTS.ADMIN_OVERVIEW} aria-label="SharpBrain IQ Admin">
            <BrandLogo variant="light" size="sm" />
          </Link>
        </div>

        {renderNavItems()}
        {renderProfileFooter()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-purple/50"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-60 max-w-[82vw] bg-[#230B3B] text-white flex flex-col h-full">
            <div className="px-6 py-3.5 border-b border-white/10 flex items-center justify-between">
              <BrandLogo variant="light" size="sm" />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-lg text-[#E0D2F0] hover:bg-white/10"
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderNavItems()}
            {renderProfileFooter()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-border-warm px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-warm text-purple"
              aria-label="Open admin menu"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-[1.12rem] sm:text-[1.25rem] font-bold tracking-[-0.02em] text-purple-deep leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-[0.78rem] text-ink-muted leading-snug sm:truncate">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center gap-1 rounded-lg border border-border-warm bg-cream px-3 py-1.5 text-[0.8rem] font-medium text-purple hover:bg-cream-deep transition-colors cursor-pointer"
              title="Refresh page"
              aria-label="Refresh page"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                strokeWidth={2}
              />
              <span className="hidden sm:inline"></span>
            </button>
            <Link
              to={ENDPOINTS.HOME}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-cream px-3 py-1.5 text-[0.8rem] font-medium text-purple hover:bg-cream-deep transition-colors shrink-0"
            >
              View Live Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 min-w-0 px-4 sm:px-6 py-5 w-full max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
