import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { Inquiry } from '../../types/cms';
import { AdminLayout } from './AdminLayout';

const STATUS_TABS: ('all' | Inquiry['status'])[] = ['all', 'new', 'reviewed', 'archived'];

export function AdminInquiriesPage() {
  const { store, updateInquiryStatus, deleteInquiry } = useCms();
  const [filter, setFilter] = useState<'all' | Inquiry['status']>('all');

  const items =
    filter === 'all'
      ? store.inquiries
      : store.inquiries.filter((i) => i.status === filter);

  return (
    <AdminLayout
      title="Inquiries & Messages"
      subtitle="Review messages submitted through the public Contact page."
    >
      <div className="space-y-5">
        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-border-warm bg-white p-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-[0.84rem] font-medium capitalize transition-colors ${
                filter === tab
                  ? 'bg-purple text-white'
                  : 'text-ink-secondary hover:bg-cream-deep'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E0D6EA] bg-white p-12 text-center">
            <p className="font-display text-[1.05rem] font-semibold text-purple">
              No inquiries in this view
            </p>
            <p className="mt-1 text-[0.88rem] text-ink-muted">
              Submit a message on the public Contact page to test the live inbox flow.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((inq) => (
              <article
                key={inq.id}
                className="rounded-xl border border-border-warm bg-white p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-[1.02rem] font-semibold text-purple">
                      {inq.subject}
                    </h2>
                    <p className="text-[0.83rem] text-ink-muted">
                      {inq.name} · {inq.email} ·{' '}
                      {new Date(inq.createdAt).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiryStatus(inq.id, e.target.value as Inquiry['status'])
                      }
                      aria-label={`Status for inquiry from ${inq.name}`}
                      className="rounded-lg border border-border-warm bg-cream px-2.5 py-1.5 text-[0.8rem] font-medium text-purple"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteInquiry(inq.id)}
                      className="rounded-lg border border-border-warm p-1.5 text-gold-ink hover:bg-gold-soft"
                      aria-label={`Delete inquiry from ${inq.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-[0.92rem] leading-relaxed text-ink-secondary whitespace-pre-wrap">
                  {inq.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
