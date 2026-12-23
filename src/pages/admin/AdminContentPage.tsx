import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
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
      subtitle="Edit public headings, editorial copy, call-to-action wording, and contact placeholders."
    >
      <form onSubmit={handleSave} className="space-y-6">
        {/* Hero */}
        <section className="rounded-xl border border-border-warm bg-white p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            Hero Section
          </h2>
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
        </section>

        {/* About */}
        <section className="rounded-xl border border-border-warm bg-white p-6 space-y-4">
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
              <span className="text-[0.82rem] font-medium text-ink-secondary">Vision</span>
              <textarea
                rows={3}
                value={draft.aboutVision}
                onChange={(e) => setField('aboutVision', e.target.value)}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2 text-[0.9rem]"
              />
            </label>
          </div>
        </section>

        {/* Trust & CTA */}
        <section className="rounded-xl border border-border-warm bg-white p-6 space-y-4">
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
        <section className="rounded-xl border border-border-warm bg-white p-6 space-y-4">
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
        <section className="rounded-xl border border-border-warm bg-white p-6 space-y-4">
          <div>
            <h2 className="font-display text-[1.05rem] font-semibold text-purple">
              Social Links (Footer)
            </h2>
            <p className="text-[0.8rem] text-ink-muted mt-0.5">
              These links power the WhatsApp, Instagram, and YouTube buttons in the website footer. Leave a field blank to hide its button.
            </p>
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
        </section>

        <div className="flex items-center justify-between gap-4 pt-2">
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
            className="rounded-lg bg-purple px-6 py-2.5 text-[0.9rem] font-semibold text-white hover:bg-purple-hover transition-colors"
          >
            Save Website Content
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
