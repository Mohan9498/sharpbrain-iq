import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Eye, EyeOff, KeyRound, Mail, Phone, Shield } from 'lucide-react';
import { OtpTileVerifier } from '../../components/common/OtpTileVerifier';
import { useAuth } from '../../context/AuthContext';
import { useCms } from '../../context/CmsContext';
import { generateOtpCode, resetAdminPasswordWithOtp } from '../../utils/auth';
import { AdminLayout } from './AdminLayout';

function getInitials(name?: string): string {
  if (!name?.trim()) return 'A';
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
}

export function AdminSettingsPage() {
  const { session, updateProfile } = useAuth();
  const { updateSiteContent } = useCms();

  const [displayName, setDisplayName] = useState(session?.displayName ?? '');
  const [roleTitle, setRoleTitle] = useState(session?.roleTitle ?? 'Administrator');
  const [email, setEmail] = useState(session?.email ?? '');
  const [phone, setPhone] = useState(session?.phone ?? '');
  const [officeAddress, setOfficeAddress] = useState(session?.officeAddress ?? '');
  const [bio, setBio] = useState(session?.bio ?? '');
  const [syncToPublicSite, setSyncToPublicSite] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // OTP-based password update (no current password needed)
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [otpStep, setOtpStep] = useState<'password' | 'verify'>('password');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpExpiresAt, setOtpExpiresAt] = useState(0);
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    if (!session) return;
    setDisplayName(session.displayName ?? '');
    setRoleTitle(session.roleTitle ?? 'Administrator');
    setEmail(session.email ?? '');
    setPhone(session.phone ?? '');
    setOfficeAddress(session.officeAddress ?? '');
    setBio(session.bio ?? '');
  }, [session]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg(null);

    const result = updateProfile({
      displayName,
      email,
      phone,
      roleTitle,
      officeAddress,
      bio,
    });

    if (!result.ok) {
      setProfileMsg({ ok: false, text: result.error ?? 'Could not update profile.' });
      return;
    }

    if (syncToPublicSite) {
      const publicPatch: {
        contactEmail: string;
        contactPhone?: string;
        contactAddress?: string;
      } = {
        contactEmail: email.trim().toLowerCase(),
      };
      if (phone.trim()) publicPatch.contactPhone = phone.trim();
      if (officeAddress.trim()) publicPatch.contactAddress = officeAddress.trim();
      updateSiteContent(publicPatch);
    }

    setProfileMsg({
      ok: true,
      text: syncToPublicSite
        ? 'Account details saved and synced to the public Contact & Footer sections.'
        : 'Account details saved. Use your updated email next time you sign in.',
    });
  };

  const issueOtp = () => {
    const code = generateOtpCode();
    setGeneratedOtp(code);
    setOtpExpiresAt(Date.now() + 5 * 60 * 1000); // 5 minutes
    setOtpStep('verify');
    setPwMsg(null);
  };

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg(null);

    if (newPassword.length < 8) {
      setPwMsg({ ok: false, text: 'New password must be at least 8 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwMsg({ ok: false, text: 'New passwords do not match.' });
      return;
    }

    issueOtp();
  };

  const handleVerifiedSave = async () => {
    setPwSaving(true);
    try {
      const result = await resetAdminPasswordWithOtp(newPassword);
      if (!result.ok) {
        setPwMsg({ ok: false, text: result.error ?? 'Could not update password.' });
        setOtpStep('password');
        return;
      }
      setNewPassword('');
      setConfirmPassword('');
      setGeneratedOtp('');
      setOtpStep('password');
      setPwMsg({ ok: true, text: 'OTP verified — password updated successfully.' });
    } finally {
      setPwSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[#E0D6EA] bg-cream/40 px-3 py-2 text-[0.88rem] text-ink placeholder:text-ink-muted/60 focus:border-purple focus:bg-white focus:outline-none transition-colors';

  return (
    <AdminLayout
      title="Account & Settings"
      subtitle="Manage your profile details, contact information, and OTP-verified password updates."
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left Primary Column — Profile & Contact */}
        <section className="xl:col-span-7 rounded-xl border border-border-warm bg-white overflow-hidden">
          <div className="flex items-center gap-4 px-6 py-4 bg-cream border-b border-border-subtle">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple font-display text-[1rem] font-bold text-gold">
              {getInitials(displayName)}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-[1.04rem] font-semibold text-purple-deep truncate">
                  {displayName || 'Administrator'}
                </h2>
                <span className="rounded-full bg-gold-soft border border-gold-border px-2 py-0.5 text-[0.68rem] font-semibold text-gold-ink">
                  {roleTitle || 'Administrator'}
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-[0.78rem] text-ink-muted">
                <span className="inline-flex items-center gap-1 truncate">
                  <Mail className="h-3.5 w-3.5 text-purple shrink-0" />
                  {email || 'No email set'}
                </span>
                {phone && (
                  <span className="inline-flex items-center gap-1 truncate">
                    <Phone className="h-3.5 w-3.5 text-purple shrink-0" />
                    {phone}
                  </span>
                )}
              </div>
            </div>
          </div>

          <form onSubmit={handleProfileSave} noValidate>
            <div className="p-6 space-y-4">
              {profileMsg && (
                <div
                  className={`flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-[0.84rem] ${
                    profileMsg.ok
                      ? 'border-[#CBE3D6] bg-[#EAF4EE] text-[#2C6C4D]'
                      : 'border-gold-border bg-gold-soft text-gold-ink'
                  }`}
                >
                  {profileMsg.ok && <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />}
                  <span>{profileMsg.text}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-[0.8rem] font-medium text-ink-secondary">Full Name *</span>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Administrator name"
                    className={inputClass}
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[0.8rem] font-medium text-ink-secondary">Role / Title</span>
                  <input
                    type="text"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    placeholder="e.g., Founder & Administrator"
                    className={inputClass}
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[0.8rem] font-medium text-ink-secondary">
                    Admin Email (Login ID) *
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@yourdomain.com"
                    className={inputClass}
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[0.8rem] font-medium text-ink-secondary">
                    Contact Phone
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[0.8rem] font-medium text-ink-secondary">
                  Office / Contact Address
                </span>
                <input
                  type="text"
                  value={officeAddress}
                  onChange={(e) => setOfficeAddress(e.target.value)}
                  placeholder="Street, city, postal code"
                  className={inputClass}
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[0.8rem] font-medium text-ink-secondary">
                  Short Bio / Notes
                </span>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Optional note about your role or contact preferences"
                  className={`${inputClass} resize-y`}
                />
              </label>

              <label className="flex items-start gap-2.5 rounded-lg border border-border-subtle bg-cream px-3.5 py-2.5 text-[0.82rem] text-ink-secondary cursor-pointer">
                <input
                  type="checkbox"
                  checked={syncToPublicSite}
                  onChange={(e) => setSyncToPublicSite(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-purple"
                />
                <span>
                  Also sync this email, phone, and address to the public <strong>Contact</strong> and <strong>Footer</strong> sections.
                </span>
              </label>
            </div>

            <div className="px-6 py-3.5 bg-cream border-t border-border-subtle flex items-center justify-between gap-3">
              <p className="text-[0.76rem] text-ink-muted">
                Changes apply immediately across this workspace.
              </p>
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-purple px-5 py-2 text-[0.85rem] font-semibold text-white transition-colors hover:bg-purple-hover cursor-pointer"
              >
                Save Profile
              </button>
            </div>
          </form>
        </section>

        {/* Right Column — Password Card + Separate Translucent OTP Verification Card below */}
        <div className="xl:col-span-5 space-y-5">
          <section className="rounded-xl border border-border-warm bg-white overflow-hidden">
            <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-soft text-purple">
                  {otpStep === 'verify' ? (
                    <KeyRound className="h-4 w-4" strokeWidth={1.8} />
                  ) : (
                    <Shield className="h-4 w-4" strokeWidth={1.8} />
                  )}
                </span>
                <div>
                  <h2 className="font-display text-[0.98rem] font-semibold text-purple-deep leading-tight">
                    Security &amp; Password
                  </h2>
                  <p className="text-[0.75rem] text-ink-muted">
                    {otpStep === 'verify'
                      ? 'OTP sent — verify in the panel below'
                      : 'Set a new password with OTP verification'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPasswords((v) => !v)}
                className="inline-flex items-center gap-1 rounded-md border border-border-warm px-2.5 py-1 text-[0.74rem] font-medium text-ink-secondary hover:bg-cream-deep cursor-pointer"
              >
                {showPasswords ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showPasswords ? 'Hide' : 'Show'}
              </button>
            </div>

            <form onSubmit={handleRequestOtp} noValidate>
              <div className="p-5 space-y-3.5">
                {pwMsg && (
                  <div
                    className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-[0.82rem] ${
                      pwMsg.ok
                        ? 'border-[#CBE3D6] bg-[#EAF4EE] text-[#2C6C4D]'
                        : 'border-gold-border bg-gold-soft text-gold-ink'
                    }`}
                  >
                    {pwMsg.ok && <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />}
                    <span>{pwMsg.text}</span>
                  </div>
                )}

                <p className="text-[0.82rem] leading-relaxed text-ink-muted">
                  Enter your new password below. We&apos;ll ask you to verify a 6-digit OTP before applying the change.
                </p>

                <label className="block space-y-1">
                  <span className="text-[0.8rem] font-medium text-ink-secondary">
                    New Password *
                  </span>
                  <input
                    type={showPasswords ? 'text' : 'password'}
                    value={newPassword}
                    disabled={otpStep === 'verify'}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoComplete="new-password"
                    placeholder="Minimum 8 characters"
                    className={`${inputClass} disabled:opacity-60`}
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[0.8rem] font-medium text-ink-secondary">
                    Confirm New Password *
                  </span>
                  <input
                    type={showPasswords ? 'text' : 'password'}
                    value={confirmPassword}
                    disabled={otpStep === 'verify'}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    placeholder="Re-enter new password"
                    className={`${inputClass} disabled:opacity-60`}
                  />
                </label>
              </div>

              <div className="px-5 py-3 bg-cream border-t border-border-subtle flex items-center justify-between gap-2">
                {otpStep === 'verify' ? (
                  <>
                    <span className="text-[0.76rem] font-medium text-purple">
                      Waiting for OTP verification…
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpStep('password');
                        setGeneratedOtp('');
                        setPwMsg(null);
                      }}
                      className="rounded-lg border border-border-warm px-3 py-1.5 text-[0.78rem] font-medium text-ink-secondary hover:bg-cream-deep cursor-pointer"
                    >
                      Edit Password
                    </button>
                  </>
                ) : (
                  <div className="w-full flex justify-end">
                    <button
                      type="submit"
                      className="rounded-lg bg-purple px-4 py-2 text-[0.84rem] font-semibold text-white transition-colors hover:bg-purple-hover cursor-pointer"
                    >
                      Send OTP
                    </button>
                  </div>
                )}
              </div>
            </form>
          </section>

          {/* Separate translucent OTP card right below Security & Password */}
          <AnimatePresence>
            {otpStep === 'verify' && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <OtpTileVerifier
                  destination={session?.email || 'your admin email'}
                  expectedCode={generatedOtp}
                  expiresAt={otpExpiresAt}
                  saving={pwSaving}
                  onResend={issueOtp}
                  onBack={() => {
                    setOtpStep('password');
                    setGeneratedOtp('');
                    setPwMsg(null);
                  }}
                  onVerified={handleVerifiedSave}
                />
                <p className="mt-2 text-center text-[0.72rem] text-ink-muted">
                  Frontend-only demo: connect an email/SMS gateway to deliver OTPs in production.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AdminLayout>
  );
}
