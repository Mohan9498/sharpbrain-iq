import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, RefreshCw, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCms } from '../../context/CmsContext';
import { ENDPOINTS } from '../../router/endpoints';
import { BrandLogo } from '../common/BrandMark';
import footerLogoImg from '../../assets/images/footer-logo.png';
import footerBrainImg from '../../assets/images/footer-brain.png';

const NAV_LINKS = [
  { label: 'Home', to: ENDPOINTS.HOME },
  { label: 'About', to: ENDPOINTS.ABOUT },
  { label: 'Programs', to: ENDPOINTS.PROGRAMS },
  { label: 'Our Products', to: ENDPOINTS.PRODUCTS },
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
        className={`sticky top-0 z-40 w-full ${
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
              <Link
                to={ENDPOINTS.HOME}
                aria-label="SharpBrain IQ home"
                className="inline-flex items-center gap-2.5"
              >
                <img
                  src={footerBrainImg}
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  alt=""
                  aria-hidden="true"
                  className="h-11 sm:h-13 w-auto object-contain shrink-0"
                />
                <img
                  src={footerLogoImg}
                  width={480}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  alt="SharpBrain IQ"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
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

              {(() => {
                const formatStoreUrl = (url?: string) => {
                  const trimmed = (url ?? '').trim();
                  if (!trimmed) return '';
                  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
                };
                const playUrl = formatStoreUrl(store.siteContent.playStoreUrl);
                const appUrl = formatStoreUrl(store.siteContent.appStoreUrl);
                if (!playUrl && !appUrl) return null;

                return (
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    {playUrl && (
                      <a
                        href={playUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Get SharpBrain App on Google Play"
                        className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-[#1B0930] px-3.5 py-2 text-white transition-colors hover:border-gold hover:bg-[#240D3F]"
                      >
                        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
                          <path fill="#00D2FF" d="M3.6 2.3C3.3 2.6 3.1 3.1 3.1 3.8v16.4c0 .7.2 1.2.5 1.5l.1.1 9.2-9.2v-.2L3.7 2.2l-.1.1z" />
                          <path fill="#00F076" d="M16 15.6l-3.1-3.1v-.2L16 9.2l.1.1 3.6 2.1c1 .6 1 1.5 0 2.1l-3.6 2.1H16z" />
                          <path fill="#FF3A44" d="M16.1 15.5L12.9 12.3 3.6 21.6c.3.4.9.4 1.6 0l10.9-6.1z" />
                          <path fill="#FFD900" d="M16.1 8.5L5.2 2.4c-.7-.4-1.3-.4-1.6 0l9.3 9.3 3.2-3.2z" />
                        </svg>
                        <span className="flex flex-col leading-none text-left">
                          <span className="text-[0.62rem] uppercase tracking-[0.06em] text-[#D8CAE8]">
                            Get it on
                          </span>
                          <span className="text-[0.86rem] font-semibold tracking-tight text-white">
                            Google Play
                          </span>
                        </span>
                      </a>
                    )}
                    {appUrl && (
                      <a
                        href={appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Download SharpBrain App on the App Store"
                        className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-[#1B0930] px-3.5 py-2 text-white transition-colors hover:border-gold hover:bg-[#240D3F]"
                      >
                        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-current" aria-hidden="true">
                          <path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.7-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.3.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.3 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.9-2.2-3.5zM14.3 6.5c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2z" />
                        </svg>
                        <span className="flex flex-col leading-none text-left">
                          <span className="text-[0.62rem] uppercase tracking-[0.06em] text-[#D8CAE8]">
                            Download on the
                          </span>
                          <span className="text-[0.86rem] font-semibold tracking-tight text-white">
                            App Store
                          </span>
                        </span>
                      </a>
                    )}
                  </div>
                );
              })()}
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
                  <Link to={ENDPOINTS.PRODUCTS} className="inline-block text-[#CBBCE0] hover:text-white hover:translate-x-0.5 transition-all">
                    Our Products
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
