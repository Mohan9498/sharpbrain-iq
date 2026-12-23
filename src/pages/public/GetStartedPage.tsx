import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export function GetStartedPage() {
  const { store, addEnrollment } = useCms();

  usePageMeta({
    title: 'Get Started — Request a Guided Introduction | SharpBrain IQ',
    description:
      'Request a calm, guided introduction to SharpBrain IQ cognitive learning programs tailored to your learner.',
    path: '/get-started',
  });
  const [params] = useSearchParams();
  const publishedPrograms = store.programs
    .filter((p) => p.status === 'published')
    .sort((a, b) => a.order - b.order);

  const initialSlug =
    publishedPrograms.find((p) => p.slug === params.get('program'))?.slug ??
    publishedPrograms[0]?.slug ??
    '';

  const [childFirstName, setChildFirstName] = useState('');
  const [programSlug, setProgramSlug] = useState(initialSlug);
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!childFirstName.trim() || !parentName.trim() || !parentEmail.trim()) {
      setError('Please enter your child’s first name, parent name, and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail.trim())) {
      setError('Please enter a valid parent email address.');
      return;
    }
    const chosen = publishedPrograms.find((p) => p.slug === programSlug);
    addEnrollment({
      childFirstName: childFirstName.trim(),
      ageBand: '7-9',
      programSlug,
      programName: chosen?.title ?? 'General Inquiry',
      parentName: parentName.trim(),
      parentEmail: parentEmail.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
          <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
            Start Your Child&apos;s Journey
          </p>
          <h1 className="font-display text-[2.1rem] sm:text-[2.55rem] font-bold tracking-[-0.03em] leading-[1.12] text-purple-deep">
            Request a Guided Introduction
          </h1>
          <p className="text-[0.98rem] leading-relaxed text-ink-secondary">
            Share a few details so we can suggest a calm starting track and weekly rhythm.
          </p>
        </div>

        <div className="rounded-2xl border border-border-warm bg-white p-7 sm:p-10 shadow-(--shadow-card)">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF4EE] text-[#3D8A65]">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h2 className="font-display text-[1.45rem] font-semibold text-purple-deep">
                Request Saved
              </h2>
              <p className="max-w-md mx-auto text-[0.94rem] text-ink-secondary">
                Thank you, {parentName}. Your enrollment inquiry for {childFirstName} has been stored locally and can be reviewed inside the Admin Dashboard under Enrollments.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  to="/programs"
                  className="rounded-lg bg-purple px-5 py-2.5 text-[0.88rem] font-semibold text-white hover:bg-purple-hover"
                >
                  Explore Programs
                </Link>
                <Link
                  to="/"
                  className="rounded-lg border border-[#D4C3E6] bg-cream px-5 py-2.5 text-[0.88rem] font-medium text-purple hover:bg-purple-soft"
                >
                  Return Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div className="rounded-lg border border-gold-border bg-gold-soft px-4 py-3 text-[0.88rem] text-gold-ink">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-[0.84rem] font-medium text-purple-deep">
                    Learner&apos;s First Name *
                  </span>
                  <input
                    type="text"
                    value={childFirstName}
                    onChange={(e) => setChildFirstName(e.target.value)}
                    required
                    placeholder="First name"
                    className="w-full rounded-lg border border-[#E0D6EA] bg-cream px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[0.84rem] font-medium text-purple-deep">
                    Program of Interest
                  </span>
                  <select
                    value={programSlug}
                    onChange={(e) => setProgramSlug(e.target.value)}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-cream px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                  >
                    {publishedPrograms.map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F0EAF6]">
                <label className="block space-y-1.5">
                  <span className="text-[0.84rem] font-medium text-purple-deep">
                    Parent / Guardian Name *
                  </span>
                  <input
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    required
                    placeholder="Full name"
                    className="w-full rounded-lg border border-[#E0D6EA] bg-cream px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[0.84rem] font-medium text-purple-deep">
                    Parent Email *
                  </span>
                  <input
                    type="email"
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    required
                    placeholder="parent@example.com"
                    className="w-full rounded-lg border border-[#E0D6EA] bg-cream px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-[0.84rem] font-medium text-purple-deep">
                  Phone (optional)
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full rounded-lg border border-[#E0D6EA] bg-cream px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-[0.84rem] font-medium text-purple-deep">
                  Anything helpful to know? (optional)
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Favourite puzzles, learning goals, or preferred days…"
                  className="w-full rounded-lg border border-[#E0D6EA] bg-cream px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                />
              </label>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-[0.78rem] text-ink-muted">
                  Frontend demonstration: submissions are saved only in your browser&apos;s local storage.
                </p>
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center justify-center rounded-lg bg-purple px-6 py-3 text-[0.92rem] font-semibold text-white transition-colors hover:bg-purple-hover"
                >
                  Submit Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
