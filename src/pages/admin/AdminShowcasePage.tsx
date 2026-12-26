import { useCms } from '../../context/CmsContext';
import { AdminLayout } from './AdminLayout';

export function AdminShowcasePage() {
  const { store, updateShowcaseItem } = useCms();

  return (
    <AdminLayout
      title="Interactive Showcase"
      subtitle="Control which demonstration activities appear on the public website and edit their descriptions."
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
                className="w-full rounded-lg border border-border-warm bg-cream/50 px-3 py-1.5 text-[0.84rem] focus:border-purple focus:bg-white focus:outline-none"
              />
            </label>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[0.8rem] text-ink-muted">
        Edits save automatically to local browser storage and update the public showcase immediately.
      </p>
    </AdminLayout>
  );
}
