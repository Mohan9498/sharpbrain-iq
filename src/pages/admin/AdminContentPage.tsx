import React, { useState } from 'react';
import { CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { SiteContent } from '../../types/cms';
import { AdminLayout } from './AdminLayout';

export function AdminContentPage() {
  const { store, updateSiteContent } = useCms();
  const [draft, setDraft] = useState<SiteContent>({ ...store.siteContent });
  const [saved, setSaved] = useState(false);

  const setField = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => {
    setSaved(false);
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteContent(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminLayout
      title="Website Content"
      subtitle=""
    >
      <form onSubmit={handleSave} className="space-y-6">
        {/* Hero */}
        <section className="rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            Hero Section
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Hero Badge</span>
              <input
                type="text"
                value={draft.heroBadge}
                onChange={(e) => setField('heroBadge', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Age Range Label</span>
              <input
                type="text"
                value={draft.heroAgeRange}
                onChange={(e) => setField('heroAgeRange', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Class Timings Pill</span>
              <input
                type="text"
                value={draft.heroTimings}
                onChange={(e) => setField('heroTimings', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Main Heading</span>
            <input
              type="text"
              value={draft.heroHeading}
              onChange={(e) => setField('heroHeading', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.92rem] focus:border-purple focus:outline-none"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Supporting Description</span>
            <textarea
              rows={3}
              value={draft.heroDescription}
              onChange={(e) => setField('heroDescription', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.92rem] focus:border-purple focus:outline-none"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Primary Button</span>
              <input
                type="text"
                value={draft.heroPrimaryCta}
                onChange={(e) => setField('heroPrimaryCta', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Secondary Button</span>
              <input
                type="text"
                value={draft.heroSecondaryCta}
                onChange={(e) => setField('heroSecondaryCta', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">
              Hero Bottom Highlights (one per line)
            </span>
            <textarea
              rows={3}
              value={(draft.heroHighlights ?? []).join('\n')}
              onChange={(e) =>
                setField(
                  'heroHighlights',
                  e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)
                )
              }
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
        </section>

        {/* Neuroplasticity */}
        <section className="cv-auto rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            Neuroplasticity Spotlight
          </h2>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Heading</span>
            <input
              type="text"
              value={draft.neuroHeading}
              onChange={(e) => setField('neuroHeading', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.92rem]"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Description</span>
            <textarea
              rows={3}
              value={draft.neuroDescription}
              onChange={(e) => setField('neuroDescription', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {(draft.neuroPillars ?? []).map((pillar, idx) => (
              <div key={pillar.step} className="rounded-lg border border-border-warm bg-cream/60 p-3.5 space-y-2">
                <span className="text-[0.74rem] font-semibold uppercase tracking-wider text-purple">
                  Pillar {pillar.step}
                </span>
                <input
                  type="text"
                  aria-label={`Neuro pillar ${pillar.step} title`}
                  value={pillar.title}
                  onChange={(e) => {
                    const next = [...(draft.neuroPillars ?? [])];
                    next[idx] = { ...pillar, title: e.target.value };
                    setField('neuroPillars', next);
                  }}
                  className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.88rem]"
                />
                <textarea
                  rows={2}
                  aria-label={`Neuro pillar ${pillar.step} copy`}
                  value={pillar.copy}
                  onChange={(e) => {
                    const next = [...(draft.neuroPillars ?? [])];
                    next[idx] = { ...pillar, copy: e.target.value };
                    setField('neuroPillars', next);
                  }}
                  className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem]"
                />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Neurodevelopment Note</span>
              <textarea
                rows={2}
                value={draft.neuroComparisonLeft}
                onChange={(e) => setField('neuroComparisonLeft', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.86rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Neuroplasticity Note</span>
              <textarea
                rows={2}
                value={draft.neuroComparisonRight}
                onChange={(e) => setField('neuroComparisonRight', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.86rem]"
              />
            </label>
          </div>
        </section>

        {/* About */}
        <section className="cv-auto rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            About Section
          </h2>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Heading</span>
            <input
              type="text"
              value={draft.aboutHeading}
              onChange={(e) => setField('aboutHeading', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.92rem]"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Lead Copy</span>
            <textarea
              rows={2}
              value={draft.aboutLead}
              onChange={(e) => setField('aboutLead', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Mission</span>
              <textarea
                rows={3}
                value={draft.aboutMission}
                onChange={(e) => setField('aboutMission', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Our Goal / Vision</span>
              <textarea
                rows={3}
                value={draft.aboutVision}
                onChange={(e) => setField('aboutVision', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
          </div>
          <div className="space-y-2 pt-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">About Highlight Pillars (4)</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(draft.aboutPillars ?? []).map((pillar, idx) => (
                <div key={idx} className="rounded-lg border border-border-warm bg-cream/60 p-3 space-y-2">
                  <input
                    type="text"
                    aria-label={`About pillar ${idx + 1} title`}
                    value={pillar.label}
                    onChange={(e) => {
                      const next = [...(draft.aboutPillars ?? [])];
                      next[idx] = { ...pillar, label: e.target.value };
                      setField('aboutPillars', next);
                    }}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.88rem]"
                  />
                  <input
                    type="text"
                    aria-label={`About pillar ${idx + 1} note`}
                    value={pillar.note}
                    onChange={(e) => {
                      const next = [...(draft.aboutPillars ?? [])];
                      next[idx] = { ...pillar, note: e.target.value };
                      setField('aboutPillars', next);
                    }}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem]"
                  />
                </div>
              ))}
            </div>
          </div>
          <label className="block space-y-1 pt-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Programs Section Heading</span>
            <input
              type="text"
              value={draft.programsHeading}
              onChange={(e) => setField('programsHeading', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
        </section>

        {/* Why Choose SharpBrain IQ */}
        <section className="cv-auto rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            Why Choose SharpBrain IQ
          </h2>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Section Heading</span>
            <input
              type="text"
              value={draft.whyHeading}
              onChange={(e) => setField('whyHeading', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.92rem]"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Section Description</span>
            <textarea
              rows={2}
              value={draft.whyDescription}
              onChange={(e) => setField('whyDescription', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
          <div className="space-y-3 pt-2">
            {(draft.whyItems ?? []).map((item, idx) => (
              <div key={item.id} className="rounded-lg border border-border-warm bg-cream/60 p-4 space-y-2.5">
                <p className="text-[0.76rem] font-semibold uppercase tracking-wider text-purple">
                  Benefit Card {String(idx + 1).padStart(2, '0')}
                </p>
                <input
                  type="text"
                  aria-label={`Benefit ${idx + 1} title`}
                  value={item.title}
                  onChange={(e) => {
                    const next = [...draft.whyItems];
                    next[idx] = { ...item, title: e.target.value };
                    setField('whyItems', next);
                  }}
                  className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.9rem]"
                />
                <textarea
                  rows={2}
                  aria-label={`Benefit ${idx + 1} description`}
                  value={item.description}
                  onChange={(e) => {
                    const next = [...draft.whyItems];
                    next[idx] = { ...item, description: e.target.value };
                    setField('whyItems', next);
                  }}
                  className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.86rem]"
                />
                <textarea
                  rows={2}
                  aria-label={`Benefit ${idx + 1} expanded detail`}
                  value={item.detail}
                  onChange={(e) => {
                    const next = [...draft.whyItems];
                    next[idx] = { ...item, detail: e.target.value };
                    setField('whyItems', next);
                  }}
                  className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem]"
                />
              </div>
            ))}
          </div>
        </section>

        {/* How It Works & Everyday Benefits */}
        <section className="cv-auto rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            How It Works &amp; Everyday Benefits
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">How It Works Heading</span>
              <input
                type="text"
                value={draft.howHeading}
                onChange={(e) => setField('howHeading', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Benefits Heading</span>
              <input
                type="text"
                value={draft.benefitsHeading}
                onChange={(e) => setField('benefitsHeading', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">How It Works Description</span>
              <textarea
                rows={2}
                value={draft.howDescription}
                onChange={(e) => setField('howDescription', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.88rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Benefits Description</span>
              <textarea
                rows={2}
                value={draft.benefitsDescription}
                onChange={(e) => setField('benefitsDescription', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.88rem]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {(draft.howStages ?? []).map((stage, idx) => (
              <div key={stage.step} className="rounded-lg border border-border-warm bg-cream/60 p-3.5 space-y-2">
                <span className="text-[0.74rem] font-semibold uppercase tracking-wider text-purple">
                  Stage {stage.step}
                </span>
                <input
                  type="text"
                  aria-label={`Stage ${stage.step} title`}
                  value={stage.title}
                  onChange={(e) => {
                    const next = [...draft.howStages];
                    next[idx] = { ...stage, title: e.target.value };
                    setField('howStages', next);
                  }}
                  className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.88rem]"
                />
                <textarea
                  rows={2}
                  aria-label={`Stage ${stage.step} description`}
                  value={stage.description}
                  onChange={(e) => {
                    const next = [...draft.howStages];
                    next[idx] = { ...stage, description: e.target.value };
                    setField('howStages', next);
                  }}
                  className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem]"
                />
              </div>
            ))}
          </div>

          <label className="block space-y-1 pt-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">
              SharpBrain Staircase Benefit Points (one per line, up to 6)
            </span>
            <textarea
              rows={4}
              value={(draft.staircaseBenefits ?? []).join('\n')}
              onChange={(e) =>
                setField(
                  'staircaseBenefits',
                  e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)
                )
              }
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
        </section>

        {/* Trust & CTA */}
        <section className="cv-auto rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            Parent Trust &amp; Final Call-to-Action
          </h2>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Parent Trust Heading</span>
            <input
              type="text"
              value={draft.trustHeading}
              onChange={(e) => setField('trustHeading', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.92rem]"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Parent Trust Intro</span>
            <textarea
              rows={2}
              value={draft.trustLead}
              onChange={(e) => setField('trustLead', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
          <div className="space-y-2.5 pt-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Parent Trust Principles (5)</span>
            <div className="space-y-2">
              {(draft.trustPrinciples ?? []).map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 rounded-lg border border-border-warm bg-cream/60 p-3">
                  <input
                    type="text"
                    aria-label={`Trust principle ${idx + 1} title`}
                    value={item.title}
                    onChange={(e) => {
                      const next = [...(draft.trustPrinciples ?? [])];
                      next[idx] = { ...item, title: e.target.value };
                      setField('trustPrinciples', next);
                    }}
                    className="sm:col-span-5 rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.86rem]"
                  />
                  <input
                    type="text"
                    aria-label={`Trust principle ${idx + 1} text`}
                    value={item.text}
                    onChange={(e) => {
                      const next = [...(draft.trustPrinciples ?? [])];
                      next[idx] = { ...item, text: e.target.value };
                      setField('trustPrinciples', next);
                    }}
                    className="sm:col-span-7 rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem]"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border-subtle">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Showcase Heading</span>
              <input
                type="text"
                value={draft.showcaseHeading}
                onChange={(e) => setField('showcaseHeading', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Showcase Description</span>
              <textarea
                rows={2}
                value={draft.showcaseDescription}
                onChange={(e) => setField('showcaseDescription', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.86rem]"
              />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">CTA Heading</span>
              <input
                type="text"
                value={draft.finalCtaHeading}
                onChange={(e) => setField('finalCtaHeading', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">CTA Button Label</span>
              <input
                type="text"
                value={draft.finalCtaButton}
                onChange={(e) => setField('finalCtaButton', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">CTA Description</span>
            <textarea
              rows={2}
              value={draft.finalCtaDescription}
              onChange={(e) => setField('finalCtaDescription', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
        </section>

        {/* Contact & Footer */}
        <section className="cv-auto rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            Contact &amp; Footer Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Contact Email</span>
              <input
                type="email"
                value={draft.contactEmail}
                onChange={(e) => setField('contactEmail', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Phone</span>
              <input
                type="text"
                value={draft.contactPhone}
                onChange={(e) => setField('contactPhone', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Address</span>
              <input
                type="text"
                value={draft.contactAddress}
                onChange={(e) => setField('contactAddress', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Office Hours</span>
              <input
                type="text"
                value={draft.officeHours}
                onChange={(e) => setField('officeHours', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">Footer Description</span>
            <textarea
              rows={2}
              value={draft.footerDescription}
              onChange={(e) => setField('footerDescription', e.target.value)}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
            />
          </label>
        </section>

        {/* Social Links */}
        <section className="cv-auto rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <div>
            <h2 className="font-display text-[1.05rem] font-semibold text-purple">
              Social Links (Footer)
            </h2>
            {/* <p className="text-[0.8rem] text-ink-muted mt-0.5">
              These links power the WhatsApp, Instagram, and YouTube buttons in the website footer. Leave a field blank to hide its button.
            </p> */}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">
                WhatsApp Number
              </span>
              <input
                type="tel"
                value={draft.whatsappNumber ?? ''}
                onChange={(e) => setField('whatsappNumber', e.target.value)}
                placeholder="e.g., 919876543210"
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
              />
              <span className="block text-[0.72rem] text-ink-muted">
                Include country code (no spaces needed)
              </span>
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">
                Instagram URL
              </span>
              <input
                type="url"
                value={draft.instagramUrl ?? ''}
                onChange={(e) => setField('instagramUrl', e.target.value)}
                placeholder="https://www.instagram.com/yourpage"
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">
                YouTube URL
              </span>
              <input
                type="url"
                value={draft.youtubeUrl ?? ''}
                onChange={(e) => setField('youtubeUrl', e.target.value)}
                placeholder="https://www.youtube.com/@yourchannel"
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">
                Google Play Store URL (SharpBrain App)
              </span>
              <input
                type="url"
                value={draft.playStoreUrl ?? ''}
                onChange={(e) => setField('playStoreUrl', e.target.value)}
                placeholder="https://play.google.com/store/apps/details?id=..."
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2.5 text-[0.9rem] focus:border-purple focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">
                Apple App Store URL (SharpBrain App)
              </span>
              <input
                type="url"
                value={draft.appStoreUrl ?? ''}
                onChange={(e) => setField('appStoreUrl', e.target.value)}
                placeholder="https://apps.apple.com/app/..."
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2.5 text-[0.9rem] focus:border-purple focus:outline-none"
              />
            </label>
          </div>

          <div className="pt-3 border-t border-border-subtle space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[0.84rem] font-semibold text-purple-deep">
                Additional Footer Links
              </span>
              <button
                type="button"
                onClick={() =>
                  setField('customFooterLinks', [
                    ...(draft.customFooterLinks ?? []),
                    { id: `footer-${Date.now()}`, label: '', url: '' },
                  ])
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-border bg-purple-soft px-3.5 py-2 text-[0.82rem] font-semibold text-purple hover:bg-purple hover:text-white transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Footer Link
              </button>
            </div>

            {(draft.customFooterLinks ?? []).length > 0 && (
              <div className="space-y-2.5">
                {(draft.customFooterLinks ?? []).map((link, idx) => (
                  <div
                    key={link.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center rounded-lg border border-border-warm bg-cream/60 p-3"
                  >
                    <input
                      type="text"
                      aria-label={`Footer link ${idx + 1} label`}
                      placeholder="Link label (e.g., Facebook)"
                      value={link.label}
                      onChange={(e) => {
                        const next = [...(draft.customFooterLinks ?? [])];
                        next[idx] = { ...link, label: e.target.value };
                        setField('customFooterLinks', next);
                      }}
                      className="sm:col-span-4 rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.86rem] focus:border-purple focus:outline-none"
                    />
                    <input
                      type="url"
                      aria-label={`Footer link ${idx + 1} URL`}
                      placeholder="https://example.com"
                      value={link.url}
                      onChange={(e) => {
                        const next = [...(draft.customFooterLinks ?? [])];
                        next[idx] = { ...link, url: e.target.value };
                        setField('customFooterLinks', next);
                      }}
                      className="sm:col-span-7 rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.86rem] focus:border-purple focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setField(
                          'customFooterLinks',
                          (draft.customFooterLinks ?? []).filter((l) => l.id !== link.id)
                        )
                      }
                      aria-label={`Remove footer link ${idx + 1}`}
                      className="sm:col-span-1 inline-flex items-center justify-center rounded-lg border border-border-warm bg-white p-2 text-gold-ink hover:bg-gold-soft cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#2D6E4F]">
                <CheckCircle2 className="h-4 w-4" />
                Changes published to live site.
              </span>
            )}
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto rounded-lg bg-purple px-6 py-3 text-[0.9rem] font-semibold text-white hover:bg-purple-hover transition-colors"
          >
            Save Website Content
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
