import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export function ContactPage() {
  const { store, addInquiry } = useCms();

  usePageMeta({
    title: 'Contact SharpBrain IQ',
    description:
      'Get in touch with SharpBrain IQ for questions about our cognitive development programs and weekly learning rhythm.',
    path: '/contact',
  });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    addInquiry({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || 'General Inquiry',
      message: message.trim(),
    });

    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="bg-cream py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
              Contact Us
            </p>
            <h1 className="font-display text-[1.75rem] sm:text-[2.3rem] font-bold tracking-[-0.03em] leading-[1.12] text-purple">
              We&apos;re Happy to Answer Your Questions.
            </h1>
            <p className="text-[0.94rem] leading-relaxed text-ink-secondary">
              Reach out about program pacing, focus areas, or how SharpBrain IQ fits calmly into your weekly routine.
            </p>

            <div className="space-y-3 pt-3.5 border-t border-border-warm text-[0.9rem] text-ink-secondary">
              <div className="flex items-start gap-3">
                <Mail className="h-4.5 w-4.5 mt-0.5 text-purple shrink-0" />
                <span>{store.siteContent.contactEmail}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 mt-0.5 text-purple shrink-0" />
                <span>{store.siteContent.contactPhone}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 mt-0.5 text-purple shrink-0" />
                <span>{store.siteContent.contactAddress}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4.5 w-4.5 mt-0.5 text-purple shrink-0" />
                <span>{store.siteContent.officeHours}</span>
              </div>
            </div>

            <p className="text-[0.8rem] text-ink-muted">
              Note: Contact details above are placeholders. Messages submitted here are saved locally and visible inside the Admin Dashboard&apos;s Inquiries section.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-border-warm bg-white p-4 sm:p-7 shadow-(--shadow-paper)">
            {submitted ? (
              <div className="py-8 text-center space-y-3.5">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F3ED] text-[#3D8A65]">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h2 className="font-display text-[1.4rem] font-semibold text-purple">
                  Message Received
                </h2>
                <p className="max-w-md mx-auto text-[0.94rem] text-ink-secondary">
                  Thank you for writing to SharpBrain IQ. Your message has been recorded in the local Inquiries inbox for review in the Admin Dashboard.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center rounded-lg border border-[#D4C3E6] bg-cream px-4 py-2 text-[0.88rem] font-medium text-purple hover:bg-cream-deep"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                <h2 className="font-display text-[1.18rem] font-semibold text-purple">
                  Send a Message
                </h2>

                {error && (
                  <div className="rounded-lg border border-gold-border bg-gold-soft px-4 py-3 text-[0.88rem] text-gold-ink">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-[0.84rem] font-medium text-purple">Your Name *</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Parent or guardian name"
                      className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2.5 text-[0.92rem] text-ink focus:border-purple focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-[0.84rem] font-medium text-purple">Email Address *</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2.5 text-[0.92rem] text-ink focus:border-purple focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-[0.84rem] font-medium text-purple">Subject</span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Question about our programs"
                    className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2 text-[0.92rem] text-ink focus:border-purple focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[0.84rem] font-medium text-purple">Message *</span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    placeholder="How can we help?"
                    className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2 text-[0.92rem] text-ink focus:border-purple focus:bg-white focus:outline-none resize-y"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-purple px-6 py-3 text-[0.92rem] font-semibold text-white transition-colors hover:bg-purple-hover"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
