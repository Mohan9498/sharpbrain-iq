import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { CustomSelect } from '../../components/common/CustomSelect';
import { useCms } from '../../context/CmsContext';
import type { EnrollmentRequest } from '../../types/cms';
import { AdminLayout } from './AdminLayout';

const STATUS_TABS: ('all' | EnrollmentRequest['status'])[] = [
  'all',
  'new',
  'contacted',
  'scheduled',
  'archived',
];

export function AdminEnrollmentsPage() {
  const { store, updateEnrollment, deleteEnrollment } = useCms();
  const [filter, setFilter] = useState<'all' | EnrollmentRequest['status']>('all');

  const items =
    filter === 'all'
      ? store.enrollments
      : store.enrollments.filter((e) => e.status === filter);

  return (
    <AdminLayout
      title="Enrollment Requests"
      // subtitle="Track parent requests submitted through the Get Started form."
    >
      <div className="space-y-5">
        <div className="flex flex-wrap sm:flex-nowrap w-full sm:w-auto sm:inline-flex items-center gap-1 rounded-xl border border-border-warm bg-white p-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[0.78rem] sm:px-3 sm:text-[0.82rem] font-medium capitalize transition-colors ${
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
              No enrollment requests yet
            </p>
            <p className="mt-1 text-[0.88rem] text-ink-muted">
              Requests submitted from /get-started will appear here immediately.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((enr) => (
              <article
                key={enr.id}
                className="min-w-0 rounded-xl border border-border-warm bg-white p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1">
                    <h2 className="font-display text-[1.04rem] font-semibold text-purple-deep wrap-anywhere">
                      {enr.childFirstName} — {enr.programName}
                    </h2>
                    <p className="text-[0.83rem] leading-relaxed text-ink-muted wrap-anywhere">
                      Parent: {enr.parentName} · {enr.parentEmail}
                      {enr.phone ? ` · ${enr.phone}` : ''} ·{' '}
                      {new Date(enr.createdAt).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>
                  <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-2 pt-1 sm:pt-0">
                    <CustomSelect
                      value={enr.status}
                      onChange={(val) =>
                        updateEnrollment(enr.id, {
                          status: val as EnrollmentRequest['status'],
                        })
                      }
                      ariaLabel={`Status for ${enr.childFirstName}`}
                      menuAlign="left"
                      className="flex-1 sm:flex-initial sm:min-w-34"
                      buttonClassName="py-1.5 px-3 text-[0.8rem] rounded-lg"
                      options={[
                        { value: 'new', label: 'New' },
                        { value: 'contacted', label: 'Contacted' },
                        { value: 'scheduled', label: 'Scheduled' },
                        { value: 'archived', label: 'Archived' },
                      ]}
                    />
                    <button
                      type="button"
                      onClick={() => deleteEnrollment(enr.id)}
                      className="shrink-0 rounded-lg border border-border-warm p-2 text-gold-ink hover:bg-gold-soft"
                      aria-label={`Delete enrollment for ${enr.childFirstName}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {enr.notes && (
                  <p className="text-[0.88rem] text-ink-secondary rounded-lg bg-cream px-3.5 py-2.5 wrap-anywhere">
                    <strong className="text-purple">Parent note:</strong> {enr.notes}
                  </p>
                )}

                <label className="block space-y-1">
                  <span className="text-[0.76rem] font-medium text-ink-muted">
                    Internal follow-up note
                  </span>
                  <input
                    type="text"
                    value={enr.internalNote}
                    onChange={(e) =>
                      updateEnrollment(enr.id, { internalNote: e.target.value })
                    }
                    placeholder="Add follow-up or call notes…"
                    className="w-full rounded-lg border border-border-warm px-3 py-1.5 text-[0.85rem] focus:border-purple focus:outline-none"
                  />
                </label>
              </article>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
