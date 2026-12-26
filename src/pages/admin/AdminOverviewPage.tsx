import { useMemo, useState } from 'react';
import { BookOpen, FileText, Mail, Phone, Shapes, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCms } from '../../context/CmsContext';
import type { EnrollmentRequest, Inquiry } from '../../types/cms';
import { AdminLayout } from './AdminLayout';

function InquiriesEnrollmentsChart({
  inquiries,
  enrollments,
}: {
  inquiries: number;
  enrollments: number;
}) {
  const [hovered, setHovered] = useState<'inquiries' | 'enrollments' | null>(null);
  const total = inquiries + enrollments;
  const inqPct = total > 0 ? Math.round((inquiries / total) * 100) : 0;
  const enrPct = total > 0 ? 100 - inqPct : 0;

  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const inqDash = total > 0 ? (inquiries / total) * circumference : 0;
  const enrDash = total > 0 ? (enrollments / total) * circumference : 0;

  return (
    <div className="flex flex-col items-center gap-4 pt-3">
      {/* Large chart (~3/4 of card area) */}
      <div className="relative h-56 w-56 sm:h-60 sm:w-60 shrink-0">
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={`Pie chart showing ${inquiries} inquiries and ${enrollments} enrollments`}
        >
          <circle cx="100" cy="100" r={radius} fill="none" stroke="#EEE8F4" strokeWidth={30} />
          {total > 0 && inquiries > 0 && (
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="#582788"
              strokeWidth={hovered === 'inquiries' ? 34 : 30}
              strokeDasharray={`${inqDash} ${circumference}`}
              strokeDashoffset={0}
              className="transition-all duration-300 cursor-pointer"
              onMouseEnter={() => setHovered('inquiries')}
              onMouseLeave={() => setHovered(null)}
            />
          )}
          {total > 0 && enrollments > 0 && (
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="#F7BE0D"
              strokeWidth={hovered === 'enrollments' ? 34 : 30}
              strokeDasharray={`${enrDash} ${circumference}`}
              strokeDashoffset={-inqDash}
              className="transition-all duration-300 cursor-pointer"
              onMouseEnter={() => setHovered('enrollments')}
              onMouseLeave={() => setHovered(null)}
            />
          )}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-[1.9rem] font-bold leading-none text-purple-deep">
            {hovered === 'inquiries'
              ? inquiries
              : hovered === 'enrollments'
                ? enrollments
                : total}
          </span>
          <span className="mt-1 text-[0.7rem] font-medium text-ink-muted">
            {hovered === 'inquiries'
              ? 'Inquiries'
              : hovered === 'enrollments'
                ? 'Enrollments'
                : 'Total'}
          </span>
        </div>
      </div>

      {/* Compact legend underneath */}
      <div className="flex flex-wrap items-center justify-center gap-3 w-full">
        <div
          onMouseEnter={() => setHovered('inquiries')}
          onMouseLeave={() => setHovered(null)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.74rem] transition-colors ${
            hovered === 'inquiries'
              ? 'border-purple/40 bg-purple-soft/70'
              : 'border-border-subtle bg-cream'
          }`}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-purple shrink-0" />
          <span className="font-medium text-ink">Inquiries</span>
          <span className="font-semibold text-purple-deep tabular-nums">
            {inquiries} <span className="font-normal text-ink-muted">({inqPct}%)</span>
          </span>
        </div>

        <div
          onMouseEnter={() => setHovered('enrollments')}
          onMouseLeave={() => setHovered(null)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.74rem] transition-colors ${
            hovered === 'enrollments'
              ? 'border-gold-border bg-gold-soft/80'
              : 'border-border-subtle bg-cream'
          }`}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-gold shrink-0" />
          <span className="font-medium text-ink">Enrollments</span>
          <span className="font-semibold text-purple-deep tabular-nums">
            {enrollments} <span className="font-normal text-ink-muted">({enrPct}%)</span>
          </span>
        </div>
      </div>

      {total === 0 && (
        <p className="text-[0.72rem] text-ink-muted text-center">
          Submit Contact or Get Started forms to populate this chart.
        </p>
      )}
    </div>
  );
}

function MonthlyBarChart({
  inquiries,
  enrollments,
}: {
  inquiries: Inquiry[];
  enrollments: EnrollmentRequest[];
}) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const months = useMemo(() => {
    const now = new Date();
    const list: { key: string; label: string; inq: number; enr: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleString(undefined, { month: 'short' });
      list.push({ key, label, inq: 0, enr: 0 });
    }
    const bucket = new Map(list.map((m) => [m.key, m]));
    for (const item of inquiries) {
      const d = new Date(item.createdAt);
      if (!Number.isNaN(d.getTime())) {
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        const m = bucket.get(key);
        if (m) m.inq++;
      }
    }
    for (const item of enrollments) {
      const d = new Date(item.createdAt);
      if (!Number.isNaN(d.getTime())) {
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        const m = bucket.get(key);
        if (m) m.enr++;
      }
    }
    return list;
  }, [inquiries, enrollments]);

  const maxVal = Math.max(1, ...months.flatMap((m) => [m.inq, m.enr]));
  const totalInWindow = months.reduce((acc, m) => acc + m.inq + m.enr, 0);

  return (
    <div className="pt-4 space-y-4">
      {/* Bars */}
      <div className="relative h-52 flex items-end justify-between gap-2 sm:gap-4 px-2 pb-7 border-b border-border-subtle">
        {/* Horizontal subtle guide lines */}
        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between">
          {[0, 1, 2].map((g) => (
            <div key={g} className="w-full border-t border-dashed border-border-subtle" />
          ))}
        </div>

        {months.map((m) => {
          const inqHeight = m.inq > 0 ? Math.max(8, Math.round((m.inq / maxVal) * 100)) : 2;
          const enrHeight = m.enr > 0 ? Math.max(8, Math.round((m.enr / maxVal) * 100)) : 2;
          const isHovered = hoveredKey === m.key;

          return (
            <div
              key={m.key}
              onMouseEnter={() => setHoveredKey(m.key)}
              onMouseLeave={() => setHoveredKey(null)}
              className="relative flex-1 h-full flex flex-col justify-end items-center group"
            >
              {/* Hover Tooltip */}
              {isHovered && (
                <div className="pointer-events-none absolute -top-2 z-20 whitespace-nowrap rounded-lg bg-purple-deep px-2.5 py-1.5 text-[0.7rem] text-white shadow-md">
                  <p className="font-semibold text-gold">{m.label}</p>
                  <p>Inquiries: {m.inq}</p>
                  <p>Enrollments: {m.enr}</p>
                </div>
              )}

              <div className="w-full max-w-11.5 flex items-end justify-center gap-1.5 h-full pt-6">
                <div
                  role="img"
                  className={`w-1/2 rounded-t-md transition-all duration-300 ${
                    m.inq > 0 ? 'bg-purple' : 'bg-border-subtle'
                  } ${isHovered && m.inq > 0 ? 'bg-purple-hover' : ''}`}
                  style={{ height: `${inqHeight}%` }}
                  aria-label={`${m.label} inquiries: ${m.inq}`}
                />
                <div
                  role="img"
                  className={`w-1/2 rounded-t-md transition-all duration-300 ${
                    m.enr > 0 ? 'bg-gold' : 'bg-border-subtle'
                  } ${isHovered && m.enr > 0 ? 'bg-gold-hover' : ''}`}
                  style={{ height: `${enrHeight}%` }}
                  aria-label={`${m.label} enrollments: ${m.enr}`}
                />
              </div>

              <span className="absolute -bottom-6 text-[0.74rem] font-medium text-ink-muted">
                {m.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Compact Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[0.74rem] text-ink-muted">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-purple" />
            Inquiries
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-gold" />
            Enrollments
          </span>
        </div>
        <span>
          {totalInWindow === 0
            ? 'Live monthly counts appear as forms are submitted.'
            : `${totalInWindow} total in last 6 months`}
        </span>
      </div>
    </div>
  );
}

function getInitials(name?: string): string {
  if (!name?.trim()) return 'A';
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
}

export function AdminOverviewPage() {
  const { session } = useAuth();
  const { store } = useCms();

  const publishedPrograms = store.programs.filter((p) => p.status === 'published').length;
  const draftPrograms = store.programs.length - publishedPrograms;
  const activeShowcase = store.showcaseItems.filter((s) => s.enabled).length;
  const newInquiries = store.inquiries.filter((i) => i.status === 'new').length;
  const newEnrollments = store.enrollments.filter((e) => e.status === 'new').length;

  const lastUpdatedLabel = new Date(store.lastUpdated).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const stats = [
    {
      label: 'Published Programs',
      value: publishedPrograms,
      note: draftPrograms > 0 ? `${draftPrograms} draft` : 'All tracks live',
      to: '/admin/programs',
      icon: BookOpen,
      tone: 'bg-purple-soft text-purple',
    },
    {
      label: 'Active Demo Previews',
      value: activeShowcase,
      note: `of ${store.showcaseItems.length} total activities`,
      to: '/admin/showcase',
      icon: Shapes,
      tone: 'bg-cream-deep text-purple',
    },
    {
      label: 'New Inquiries',
      value: newInquiries,
      note: `${store.inquiries.length} total messages`,
      to: '/admin/inquiries',
      icon: Mail,
      tone: 'bg-gold-soft text-gold-ink',
    },
    {
      label: 'New Enrollments',
      value: newEnrollments,
      note: `${store.enrollments.length} total requests`,
      to: '/admin/enrollments',
      icon: UserCheck,
      tone: 'bg-[#E8F3ED] text-[#2D6E4F]',
    },
  ];

  const recentSubmissions = [
    ...store.enrollments.slice(0, 4).map((enr) => ({
      id: enr.id,
      type: 'Enrollment' as const,
      title: `${enr.childFirstName} — ${enr.programName}`,
      meta: `${enr.parentName} · ${enr.parentEmail}`,
      status: enr.status,
      tone: 'bg-[#E8F3ED] text-[#2D6E4F]',
    })),
    ...store.inquiries.slice(0, 4).map((inq) => ({
      id: inq.id,
      type: 'Inquiry' as const,
      title: inq.subject,
      meta: `${inq.name} · ${inq.email}`,
      status: inq.status,
      tone: 'bg-gold-soft text-gold-ink',
    })),
  ].slice(0, 6);

  return (
    <AdminLayout title="Dashboard Overview" subtitle={`Last updated ${lastUpdatedLabel}`}>
      <div className="space-y-5">
        {/* Administrator Summary Strip */}
        <section className="rounded-xl border border-border-warm bg-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple text-[0.88rem] font-bold text-gold">
              {getInitials(session?.displayName)}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-[0.98rem] font-semibold text-purple-deep truncate">
                  {session?.displayName ?? 'Administrator'}
                </p>
                <span className="rounded-full bg-gold-soft border border-gold-border px-2 py-0.5 text-[0.7rem] font-semibold text-gold-ink">
                  {session?.roleTitle || 'Administrator'}
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-[0.79rem] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-purple" />
                  {session?.email}
                </span>
                {session?.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-purple" />
                    {session.phone}
                  </span>
                )}
              </div>
            </div>
          </div>
          <Link
            to="/admin/settings"
            className="shrink-0 inline-flex items-center justify-center rounded-lg border border-border-warm bg-cream px-3.5 py-2 text-[0.8rem] font-semibold text-purple hover:bg-purple-soft transition-colors"
          >
            Edit Account
          </Link>
        </section>

        {/* Compact KPI Stat Cards (no redirect arrows) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-border-warm bg-white px-5 py-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-[0.8rem] font-medium text-ink-muted truncate">{stat.label}</p>
                  <p className="mt-1 font-display text-[1.75rem] font-bold leading-none text-purple-deep">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[0.75rem] text-ink-muted truncate">{stat.note}</p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.tone}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
              </div>
            );
          })}
        </div>

        {/* Analytics Row: Monthly Bar Chart + Donut Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <section className="lg:col-span-7 rounded-xl border border-border-warm bg-white p-5 flex flex-col">
            <div className="pb-3 border-b border-border-subtle flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[1rem] font-semibold text-purple-deep">
                  Monthly Activity
                </h2>
                <p className="text-[0.78rem] text-ink-muted">
                  Inquiries and enrollments over the last 6 months
                </p>
              </div>
            </div>
            <div className="flex-1 flex flex-col justify-end">
              <MonthlyBarChart inquiries={store.inquiries} enrollments={store.enrollments} />
            </div>
          </section>

          <section className="lg:col-span-5 rounded-xl border border-border-warm bg-white p-5">
            <div className="pb-3 border-b border-border-subtle flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[1rem] font-semibold text-purple-deep">
                  Inquiries vs Enrollments
                </h2>
                <p className="text-[0.78rem] text-ink-muted">Live breakdown</p>
              </div>
              <span className="rounded-full bg-cream border border-border-subtle px-2.5 py-0.5 text-[0.72rem] font-medium text-ink-muted tabular-nums">
                {store.inquiries.length + store.enrollments.length} total
              </span>
            </div>
            <InquiriesEnrollmentsChart
              inquiries={store.inquiries.length}
              enrollments={store.enrollments.length}
            />
          </section>
        </div>

        {/* Activity & Quick Actions Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <section className="lg:col-span-7 rounded-xl border border-border-warm bg-white p-5">
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-border-subtle">
              <div>
                <h2 className="font-display text-[1rem] font-semibold text-purple-deep">
                  Recent Inquiries &amp; Enrollments
                </h2>
                <p className="text-[0.78rem] text-ink-muted">
                  Latest parent messages and onboarding requests
                </p>
              </div>
              <Link
                to="/admin/inquiries"
                className="rounded-lg border border-border-warm bg-cream px-2.5 py-1 text-[0.76rem] font-medium text-purple hover:bg-purple-soft transition-colors"
              >
                View all
              </Link>
            </div>

            {recentSubmissions.length === 0 ? (
              <div className="mt-4 rounded-lg border border-dashed border-border-warm bg-cream px-5 py-6 text-center">
                <p className="text-[0.88rem] font-medium text-purple-deep">No submissions yet</p>
                <p className="mt-1 text-[0.8rem] text-ink-muted">
                  Messages submitted from the public Contact or Get Started forms will appear here automatically.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-border-subtle mt-1">
                {recentSubmissions.map((item) => (
                  <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[0.88rem] font-medium text-purple-deep truncate">
                        {item.title}
                      </p>
                      <p className="text-[0.77rem] text-ink-muted truncate">
                        {item.type} · {item.meta}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold capitalize ${item.tone}`}
                    >
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="lg:col-span-5 rounded-xl border border-border-warm bg-white p-5">
            <div className="pb-3.5 border-b border-border-subtle">
              <h2 className="font-display text-[1rem] font-semibold text-purple-deep">
                Quick Management
              </h2>
              <p className="text-[0.78rem] text-ink-muted">
                Jump directly into content and program editors
              </p>
            </div>

            <div className="mt-2 space-y-1.5">
              {[
                {
                  to: '/admin/programs',
                  title: 'Manage Learning Programs',
                  desc: 'Add, edit, reorder, or publish cognitive tracks.',
                  icon: BookOpen,
                },
                {
                  to: '/admin/content',
                  title: 'Edit Public Website Copy',
                  desc: 'Update headings, mission, CTA, and contact info.',
                  icon: FileText,
                },
                {
                  to: '/admin/showcase',
                  title: 'Configure Interactive Showcase',
                  desc: 'Toggle preview visibility and edit activity labels.',
                  icon: Shapes,
                },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.to}
                    to={action.to}
                    className="flex items-start gap-3 rounded-lg border border-transparent px-3 py-2.5 transition-colors hover:border-border-subtle hover:bg-cream"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-soft text-purple">
                      <Icon className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.88rem] font-semibold text-purple-deep">
                        {action.title}
                      </p>
                      <p className="text-[0.78rem] text-ink-muted">{action.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        <p className="text-[0.76rem] text-ink-muted">
          All counts reflect live local CMS state — no sample analytics or invented metrics are shown.
        </p>
      </div>
    </AdminLayout>
  );
}
