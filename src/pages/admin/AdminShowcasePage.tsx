import { Plus, Trash2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { AdminLayout } from './AdminLayout';

export function AdminShowcasePage() {
  const { store, updateShowcaseItem, updateSiteContent } = useCms();
  const showcaseLinks = store.siteContent.showcaseLinks ?? [];

  return (
    <AdminLayout
      title="Interactive Showcase"
      // subtitle="Control which demonstration activities appear on the public website and edit their descriptions."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {store.showcaseItems.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-border-warm bg-white p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.74rem] font-semibold uppercase tracking-[0.07em] text-purple">
                  {item.key}
                </p>
                <input
                  type="text"
                  aria-label={`${item.key} activity title`}
                  value={item.title}
                  onChange={(e) => updateShowcaseItem(item.id, { title: e.target.value })}
                  className="mt-1 font-display text-[1.08rem] font-semibold text-purple bg-transparent border-b border-transparent focus:border-purple focus:outline-none w-full"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-[0.8rem] font-medium text-ink-secondary shrink-0 cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={(e) => updateShowcaseItem(item.id, { enabled: e.target.checked })}
                  className="h-4 w-4 accent-purple"
                />
                Visible
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-[0.78rem] font-medium text-ink-muted">Description</span>
              <textarea
                rows={2}
                value={item.shortDescription}
                onChange={(e) => updateShowcaseItem(item.id, { shortDescription: e.target.value })}
                className="w-full rounded-lg border border-border-warm bg-cream/50 px-3 py-2 text-[0.86rem] focus:border-purple focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-[0.78rem] font-medium text-ink-muted">Skill Focus</span>
              <input
                type="text"
                value={item.skillFocus}
                onChange={(e) => updateShowcaseItem(item.id, { skillFocus: e.target.value })}
                className="w-full rounded-lg border border-border-warm bg-cream/50 px-3 py-2.5 text-[0.84rem] focus:border-purple focus:bg-white focus:outline-none"
              />
            </label>
          </div>
        ))}
      </div>
      <section className="mt-6 rounded-xl border border-border-warm bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[1.02rem] font-semibold text-purple">
              Links Below Visual Intelligence
            </h2>
            <p className="text-[0.8rem] text-ink-muted">
              Optional links displayed directly below the Visual Intelligence tab in the Interactive Learning Showcase.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateSiteContent({
                showcaseLinks: [
                  ...showcaseLinks,
                  { id: `showcase-link-${Date.now()}`, label: '', url: '' },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-border bg-purple-soft px-3.5 py-2 text-[0.82rem] font-semibold text-purple hover:bg-purple hover:text-white transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Showcase Link
          </button>
        </div>

        {showcaseLinks.length > 0 && (
          <div className="space-y-2.5">
            {showcaseLinks.map((link, idx) => (
              <div
                key={link.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center rounded-lg border border-border-warm bg-cream/60 p-3"
              >
                <input
                  type="text"
                  aria-label={`Showcase link ${idx + 1} label`}
                  placeholder="Link title (e.g., Try More Visual Games)"
                  value={link.label}
                  onChange={(e) => {
                    const next = [...showcaseLinks];
                    next[idx] = { ...link, label: e.target.value };
                    updateSiteContent({ showcaseLinks: next });
                  }}
                  className="sm:col-span-4 rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.86rem] focus:border-purple focus:outline-none"
                />
                <input
                  type="url"
                  aria-label={`Showcase link ${idx + 1} URL`}
                  placeholder="https://example.com"
                  value={link.url}
                  onChange={(e) => {
                    const next = [...showcaseLinks];
                    next[idx] = { ...link, url: e.target.value };
                    updateSiteContent({ showcaseLinks: next });
                  }}
                  className="sm:col-span-7 rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.86rem] focus:border-purple focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateSiteContent({
                      showcaseLinks: showcaseLinks.filter((l) => l.id !== link.id),
                    })
                  }
                  aria-label={`Remove showcase link ${idx + 1}`}
                  className="sm:col-span-1 inline-flex items-center justify-center rounded-lg border border-border-warm bg-white p-2 text-gold-ink hover:bg-gold-soft cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <p className="mt-5 text-[0.8rem] text-ink-muted">
        Edits save automatically to local browser storage and update the public showcase immediately.
      </p>
    </AdminLayout>
  );
}
