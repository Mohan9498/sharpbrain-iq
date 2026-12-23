import { usePageMeta } from '../../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy — SharpBrain IQ',
    description: 'Privacy principles and data handling details for SharpBrain IQ.',
    path: '/privacy',
  });
  return (
    <div className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6">
        <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
          Legal Information
        </p>
        <h1 className="font-display text-[2.1rem] sm:text-[2.5rem] font-bold tracking-[-0.028em] text-purple">
          Privacy Policy
        </h1>
        <div className="rounded-xl border border-[#DFD2EE] bg-cream-deep p-4 text-[0.86rem] text-purple">
          Placeholder draft — replace with counsel-reviewed legal text before commercial launch.
        </div>
        <div className="space-y-5 text-[0.95rem] leading-[1.72] text-ink-secondary">
          <section className="space-y-2">
            <h2 className="font-display text-[1.15rem] font-semibold text-purple">
              1. Information Handling in This Demo
            </h2>
            <p>
              This website operates purely in your browser as a frontend demonstration. Any contact inquiries, enrollment requests, CMS edits, or administrator setup details are stored only in browser storage (`localStorage` / `sessionStorage`) and are not transmitted to an external server.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-[1.15rem] font-semibold text-purple">
              2. Children&apos;s Privacy Principles
            </h2>
            <p>
              In a production deployment, SharpBrain IQ is designed to collect minimal parent-provided contact information only with verifiable guardian consent, free from third-party advertising trackers.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-[1.15rem] font-semibold text-purple">
              3. Interactive Preview Activities
            </h2>
            <p>
              The showcase puzzles on the public homepage are unrecorded demonstrations. They do not calculate clinical IQ scores, profile learners, or transmit activity results.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions — SharpBrain IQ',
    description: 'Terms and educational purpose disclosures for SharpBrain IQ.',
    path: '/terms',
  });
  return (
    <div className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6">
        <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
          Legal Information
        </p>
        <h1 className="font-display text-[2.1rem] sm:text-[2.5rem] font-bold tracking-[-0.028em] text-purple">
          Terms &amp; Conditions
        </h1>
        <div className="rounded-xl border border-[#DFD2EE] bg-cream-deep p-4 text-[0.86rem] text-purple">
          Placeholder draft — replace with counsel-reviewed legal text before commercial launch.
        </div>
        <div className="space-y-5 text-[0.95rem] leading-[1.72] text-ink-secondary">
          <section className="space-y-2">
            <h2 className="font-display text-[1.15rem] font-semibold text-purple">
              1. Educational Purpose
            </h2>
            <p>
              SharpBrain IQ programs and interactive previews are intended solely for general educational enrichment and cognitive skill practice. They do not constitute psychological evaluation, clinical diagnosis, or medical advice.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-[1.15rem] font-semibold text-purple">
              2. Parent &amp; Guardian Oversight
            </h2>
            <p>
              All enrollment requests and communications must be submitted by a parent, legal guardian, or authorised educator.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-[1.15rem] font-semibold text-purple">
              3. Content &amp; Availability
            </h2>
            <p>
              Program descriptions, schedules, and demonstration content may be updated periodically through the site&apos;s content management system to keep materials clear and age-appropriate.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
