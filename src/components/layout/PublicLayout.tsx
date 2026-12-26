import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, RefreshCw, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCms } from '../../context/CmsContext';
import { ENDPOINTS } from '../../router/endpoints';
import { BrandLogo } from '../common/BrandMark';

const NAV_LINKS = [
  { label: 'Home', to: ENDPOINTS.HOME },
  { label: 'About', to: ENDPOINTS.ABOUT },
  { label: 'Programs', to: ENDPOINTS.PROGRAMS },
  { label: 'How It Works', to: ENDPOINTS.HOW_IT_WORKS },
  { label: 'Benefits', to: ENDPOINTS.BENEFITS },
  { label: 'Contact', to: ENDPOINTS.CONTACT },
];

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { store } = useCms();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const location = useLocation();

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      window.location.reload();
    }, 180);
  };
  const publishedPrograms = store.programs.filter((p) => p.status === 'published');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isLinkActive = (to: string) => {
    if (to === ENDPOINTS.HOME) return location.pathname === ENDPOINTS.HOME;
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink overflow-x-clip">
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-md border-b border-purple-border shadow-(--shadow-paper)'
            : 'bg-white border-b border-border-subtle'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to={ENDPOINTS.HOME} className="shrink-0 focus-visible:rounded-lg" aria-label="SharpBrain IQ home">
            <BrandLogo variant="dark" size="sm" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(item.to);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative px-3 py-1.5 text-[0.88rem] font-medium rounded-lg transition-colors ${
                    active
                      ? 'text-purple bg-purple-soft'
                      : 'text-ink-secondary hover:text-purple hover:bg-[#F6F1FB]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              to={ENDPOINTS.GET_STARTED}
              className="inline-flex items-center justify-center rounded-lg bg-purple px-4.5 py-2.5 text-[0.88rem] font-semibold text-white transition-all hover:bg-purple-hover hover:-translate-y-0.5 shadow-(--shadow-paper) border-b-2 border-gold"
            >
              Get Started
            </Link>
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-warm bg-white text-purple transition-colors hover:bg-purple-soft cursor-pointer"
              title="Refresh page"
              aria-label="Refresh page"
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
                strokeWidth={2}
              />
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-warm bg-white text-purple transition-colors hover:bg-purple-soft cursor-pointer"
              title="Refresh page"
              aria-label="Refresh page"
            >
              <RefreshCw
                className={`h-4.5 w-4.5 ${refreshing ? 'animate-spin' : ''}`}
                strokeWidth={2}
              />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-warm bg-white text-purple transition-colors hover:bg-purple-soft"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="animate-drawer-in lg:hidden border-t border-border-warm bg-white shadow-lg">
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const active = isLinkActive(item.to);
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-lg text-[0.95rem] font-medium transition-colors ${
                      active
                        ? 'bg-purple-soft text-purple'
                        : 'text-ink-secondary hover:bg-[#F6F1FB] hover:text-purple'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-3 pt-3 border-t border-border-warm">
                <Link
                  to={ENDPOINTS.GET_STARTED}
                  onClick={() => setMobileOpen(false)}
                  className="block w-full px-3.5 py-2.5 text-center rounded-lg bg-purple text-[0.94rem] font-semibold text-white hover:bg-purple-hover transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main key={location.pathname} className="flex-1 animate-page-in">
        {children}
      </main>

      <footer className="bg-purple-deep text-[#F0E8FA] border-t-4 border-gold">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to={ENDPOINTS.HOME} aria-label="SharpBrain IQ home">
                <BrandLogo variant="light" size="md" transparent />
              </Link>
              <p className="max-w-sm text-[0.92rem] leading-relaxed text-[#CBBCE0]">
                {store.siteContent.footerDescription}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {(() => {
                  const waDigits = (store.siteContent.whatsappNumber ?? '').replace(/\D/g, '');
                  const formatExternalUrl = (url?: string) => {
                    const trimmed = (url ?? '').trim();
                    if (!trimmed) return '';
                    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
                  };

                  const socialLinks = [
                    {
                      label: 'WhatsApp',
                      href: waDigits ? `https://wa.me/${waDigits}` : '',
                    },
                    {
                      label: 'Instagram',
                      href: formatExternalUrl(store.siteContent.instagramUrl),
                    },
                    {
                      label: 'YouTube',
                      href: formatExternalUrl(store.siteContent.youtubeUrl),
                    },
                    ...(store.siteContent.customFooterLinks ?? []).map((item) => ({
                      label: item.label.trim(),
                      href: formatExternalUrl(item.url),
                    })),
                  ].filter((item) => Boolean(item.label && item.href));

                  return socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1.5 text-[0.78rem] font-medium text-[#E0D4EE] transition-colors hover:border-gold hover:text-gold"
                      aria-label={`Open ${item.label}`}
                    >
                      {item.label}
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  ));
                })()}
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.08em] text-gold mb-4">
                Navigation
              </h2>
              <ul className="space-y-2.5 text-[0.9rem]">
                <li>
                  <Link to={ENDPOINTS.HOME} className="inline-block text-[#CBBCE0] hover:text-white hover:translate-x-0.5 transition-all">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to={ENDPOINTS.ABOUT} className="inline-block text-[#CBBCE0] hover:text-white hover:translate-x-0.5 transition-all">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to={ENDPOINTS.PROGRAMS} className="inline-block text-[#CBBCE0] hover:text-white hover:translate-x-0.5 transition-all">
                    Programs
                  </Link>
                </li>
                <li>
                  <Link
                    to={ENDPOINTS.HOW_IT_WORKS}
                    className="inline-block text-[#CBBCE0] hover:text-white hover:translate-x-0.5 transition-all"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link
                    to={ENDPOINTS.SHOWCASE}
                    className="inline-block text-[#CBBCE0] hover:text-white hover:translate-x-0.5 transition-all"
                  >
                    Learning Showcase
                  </Link>
                </li>
                <li>
                  <Link to={ENDPOINTS.CONTACT} className="inline-block text-[#CBBCE0] hover:text-white hover:translate-x-0.5 transition-all">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Programs */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.08em] text-gold mb-4">
                Programs
              </h2>
              <ul className="grid grid-cols-1 gap-2.5 text-[0.9rem]">
                {publishedPrograms.slice(0, 8).map((prog) => (
                  <li key={prog.id}>
                    <div
                      // to={ENDPOINTS.PROGRAM_DETAIL(prog.slug)}
                      className="text-[#CBBCE0] hover:text-white transition-colors"
                    >
                      {prog.title}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.08em] text-gold mb-4">
                Contact
              </h2>
              <ul className="space-y-3 text-[0.88rem] text-[#CBBCE0]">
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                  <a
                    href={`mailto:${store.siteContent.contactEmail}`}
                    className="hover:text-white underline-offset-2 hover:underline transition-colors break-all"
                  >
                    {store.siteContent.contactEmail}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                  <a
                    href={`tel:${store.siteContent.contactPhone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-white underline-offset-2 hover:underline transition-colors"
                  >
                    {store.siteContent.contactPhone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                  <span>{store.siteContent.contactAddress}</span>
                </li>
              </ul>
              {/* <p className="mt-4 text-[0.78rem] text-[#A896C0] leading-relaxed">
                Placeholder contact information shown for demonstration purposes.
              </p> */}
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[0.83rem] text-[#B5A2CF]">
            <p>&copy; {new Date().getFullYear()} SharpBrain IQ. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to={ENDPOINTS.PRIVACY} className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to={ENDPOINTS.TERMS} className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link to={ENDPOINTS.ADMIN_LOGIN} className="hover:text-white transition-colors">
                Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
