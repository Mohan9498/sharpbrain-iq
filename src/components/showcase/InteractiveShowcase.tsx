import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Eye, GitBranch, Grid2x2, Layers, Package, Shapes, Waypoints } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { ShowcaseKey } from '../../types/cms';
import {
  DotJoiningPreview,
  LogicPreview,
  MemoryPreview,
  NumberPuzzlePreview,
  PatternPreview,
  VisualPreview,
} from './Activities';

const SHOWCASE_ICONS: Record<ShowcaseKey, typeof Layers> = {
  memory: Layers,
  dots: Waypoints,
  pattern: Shapes,
  numbers: Grid2x2,
  logic: GitBranch,
  visual: Eye,
};

function renderActivity(key: ShowcaseKey) {
  switch (key) {
    case 'memory':
      return <MemoryPreview />;
    case 'dots':
      return <DotJoiningPreview />;
    case 'pattern':
      return <PatternPreview />;
    case 'numbers':
      return <NumberPuzzlePreview />;
    case 'logic':
      return <LogicPreview />;
    case 'visual':
      return <VisualPreview />;
  }
}

export function InteractiveShowcase() {
  const { store } = useCms();
  const prefersReduced = useReducedMotion();
  const enabledItems = store.showcaseItems.filter((item) => item.enabled);
  const [activeKey, setActiveKey] = useState<ShowcaseKey>(enabledItems[0]?.key ?? 'memory');

  const activeItem =
    enabledItems.find((item) => item.key === activeKey) ?? enabledItems[0];

  const showcaseLinks = (store.siteContent.showcaseLinks ?? [])
    .map((item) => {
      const trimmedUrl = item.url.trim();
      const href = !trimmedUrl
        ? ''
        : /^https?:\/\//i.test(trimmedUrl) || trimmedUrl.startsWith('/')
          ? trimmedUrl
          : `https://${trimmedUrl}`;
      return { id: item.id, label: item.label.trim(), href };
    })
    .filter((item) => Boolean(item.label && item.href));

  if (!activeItem) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Category Selector Column — zero age tags */}
      <div
        className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-2"
        role="tablist"
        aria-label="Interactive learning preview categories"
      >
        {enabledItems.map((item) => {
          const Icon = SHOWCASE_ICONS[item.key];
          const selected = item.key === activeItem.key;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveKey(item.key)}
              className={`text-left flex items-start gap-2.5 sm:gap-3 rounded-xl border px-3 py-3 lg:px-4 lg:py-3.5 transition-all ${
                selected
                  ? 'border-purple bg-purple text-white shadow-sm'
                  : 'border-border-warm bg-white text-ink hover:border-purple/40 hover:bg-purple-tint'
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 lg:h-8 lg:w-8 shrink-0 items-center justify-center rounded-lg ${
                  selected ? 'bg-gold text-purple-deep' : 'bg-purple-soft text-purple'
                }`}
              >
                <Icon className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={1.9} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[0.86rem] lg:text-[0.94rem] font-semibold leading-snug">
                  {item.title}
                </span>
                <span
                  className={`mt-0.5 hidden lg:block text-[0.78rem] leading-snug ${
                    selected ? 'text-[#E8DCF5]' : 'text-ink-muted'
                  }`}
                >
                  {item.skillFocus}
                </span>
              </span>
            </button>
          );
        })}

        <Link
          to="/products"
          className="col-span-2 sm:col-span-3 lg:col-span-1 flex items-center justify-between gap-2.5 rounded-xl border border-gold-border bg-gold-soft px-3.5 py-3 lg:px-4 text-[0.86rem] lg:text-[0.92rem] font-semibold text-purple-deep transition-all hover:bg-gold hover:border-gold shadow-xs"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-7 w-7 lg:h-8 lg:w-8 shrink-0 items-center justify-center rounded-lg bg-gold text-purple-deep">
              <Package className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={1.9} />
            </span>
            <span className="truncate font-display">Our Products</span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-purple-deep" />
        </Link>

        {showcaseLinks
          .filter((link) => link.href !== '/products')
          .map((link) => (
          <a
            key={link.id}
            href={link.href}
            target={link.href.startsWith('/') ? undefined : '_blank'}
            rel={link.href.startsWith('/') ? undefined : 'noopener noreferrer'}
            className="col-span-2 sm:col-span-3 lg:col-span-1 flex items-center justify-between gap-2.5 rounded-xl border border-gold-border bg-gold-soft px-3.5 py-3 lg:px-4 text-[0.86rem] lg:text-[0.92rem] font-semibold text-purple-deep transition-all hover:bg-gold hover:border-gold shadow-xs"
          >
            <span className="truncate">{link.label}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-purple-deep" />
          </a>
        ))}
      </div>

      {/* Live Preview Canvas */}
      <div className="lg:col-span-8 rounded-2xl border border-border-warm bg-white shadow-(--shadow-card) overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-purple-tint px-4 sm:px-6 py-3.5 sm:py-4">
          <div>
            <h3 className="font-display text-[1.12rem] font-semibold text-purple-deep">
              {activeItem.title}
            </h3>
            <p className="text-[0.83rem] text-ink-muted">{activeItem.shortDescription}</p>
          </div>
          {/* <span className="inline-flex items-center rounded-full border border-gold-border bg-gold-soft px-3 py-1 text-[0.74rem] font-semibold text-gold-ink">
            Demo Preview
          </span> */}
        </div>

        <div className="p-4 sm:p-8 min-h-72 sm:min-h-92.5 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.key}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderActivity(activeItem.key)}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="border-t border-border-subtle bg-purple-tint px-6 py-3 text-[0.78rem] text-ink-muted">
          Interactive demonstration only — no assessment scores are calculated, and progress is not stored or connected to a learning engine.
        </div>
      </div>
    </div>
  );
}
