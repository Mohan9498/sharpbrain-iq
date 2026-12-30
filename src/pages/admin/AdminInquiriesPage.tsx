import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { CustomSelect } from '../../components/common/CustomSelect';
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
    // subtitle="Review messages submitted through the public Contact page."
    >
      <div className="space-y-5">
        <div className="flex w-full sm:w-auto sm:inline-flex items-center gap-1 overflow-x-auto rounded-xl border border-border-warm bg-white p-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-[0.82rem] font-medium capitalize transition-colors ${filter === tab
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
                className="min-w-0 rounded-xl border border-border-warm bg-white p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1">
                    <h2 className="font-display text-[1.02rem] font-semibold text-purple wrap-anywhere">
                      {inq.subject}
                    </h2>
                    <p className="text-[0.83rem] leading-relaxed text-ink-muted wrap-anywhere">
                      {inq.name} · {inq.email} ·{' '}
                      {new Date(inq.createdAt).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>
                  <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-2 pt-1 sm:pt-0">
                    <CustomSelect
                      value={inq.status}
                      onChange={(val) =>
                        updateInquiryStatus(inq.id, val as Inquiry['status'])
                      }
                      ariaLabel={`Status for inquiry from ${inq.name}`}
                      menuAlign="left"
                      className="flex-1 sm:flex-initial sm:min-w-34"
                      buttonClassName="py-2.5 px-3 text-[0.82rem] rounded-lg"
                      options={[
                        { value: 'new', label: 'New' },
                        { value: 'reviewed', label: 'Reviewed' },
                        { value: 'archived', label: 'Archived' },
                      ]}
                    />
                    <button
                      type="button"
                      onClick={() => deleteInquiry(inq.id)}
                      className="shrink-0 rounded-lg border border-border-warm p-2 text-gold-ink hover:bg-gold-soft"
                      aria-label={`Delete inquiry from ${inq.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-[0.92rem] leading-relaxed text-ink-secondary whitespace-pre-wrap wrap-anywhere">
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
