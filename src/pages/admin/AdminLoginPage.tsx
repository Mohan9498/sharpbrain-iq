import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../components/common/BrandMark';
import { useAuth } from '../../context/AuthContext';
import { usePageMeta } from '../../hooks/usePageMeta';
import { isValidEmail } from '../../utils/auth';

export function AdminLoginPage() {
  usePageMeta({
    title: 'Admin Sign In — SharpBrain IQ',
    description: 'Administrator login workspace for SharpBrain IQ.',
    noindex: true,
  });
  const { session, hasAccount, setupAdmin, login, resetAccount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/admin';

  const [displayName, setDisplayName] = useState('');
  const [roleTitle, setRoleTitle] = useState('Founder & Administrator');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'auto' | 'login' | 'setup'>('auto');

  if (session) {
    return <Navigate to={from} replace />;
  }

  const isSetupMode = viewMode === 'setup' ? true : viewMode === 'login' ? false : !hasAccount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !isValidEmail(cleanEmail)) {
      setError('Please enter a valid administrator email address.');
      return;
    }

    if (isSetupMode) {
      if (!displayName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      setSubmitting(true);
      try {
        const result = await setupAdmin(
          { displayName, email: cleanEmail, phone, roleTitle },
          password
        );
        if (!result.ok) {
          setError(result.error ?? 'Unable to create administrator account.');
          return;
        }
        navigate('/admin', { replace: true });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!hasAccount) {
      setError('No local administrator account is configured yet. Click First-Run Setup below to create one.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await login(cleanEmail, password);
      if (!result.ok) {
        setError(result.error ?? 'Unable to sign in.');
        return;
      }
      navigate(from, { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetLocalAdmin = () => {
    resetAccount();
    setConfirmResetOpen(false);
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setViewMode('setup');
    setNotice('Local administrator account cleared. You can now set up new credentials below.');
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col justify-between">
      <header className="px-5 sm:px-8 py-3.5 flex items-center justify-between max-w-7xl w-full mx-auto">
        <Link to="/" aria-label="Return to SharpBrain IQ public site">
          <BrandLogo variant="dark" size="md" />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-[0.88rem] font-medium text-ink-secondary hover:text-purple transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Website
        </Link>
      </header>

      <main className="flex-1 flex items-start justify-center px-5 pt-4 pb-8">
        <div className="w-full max-w-md rounded-2xl border border-border-warm bg-white p-6 sm:p-7 shadow-(--shadow-card)">
          <div className="flex items-center gap-1.5 text-purple mb-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cream-deep">
              {isSetupMode ? <ShieldCheck className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            </span>
            <span className="text-[0.76rem] font-semibold uppercase tracking-[0.09em]">
              {isSetupMode ? 'First-Run Setup' : 'Admin Portal'}
            </span>
          </div>

          <h1 className="font-display text-[1rem] font-bold tracking-tight text-purple-deep">
            {isSetupMode ? 'Configure Administrator Access' : 'Sign In to Dashboard'}
          </h1>
          {/* <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-secondary">
            {isSetupMode
              ? 'No administrator credentials are hardcoded in this app. Create your local admin account to access the SharpBrain IQ CMS.'
              : 'Enter the administrator email and password configured for this workspace.'}
          </p> */}

          <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
            {error && (
              <div className="rounded-lg border border-gold-border bg-gold-soft px-3.5 py-2.5 text-[0.86rem] text-gold-ink">
                {error}
              </div>
            )}

            {notice && (
              <div className="rounded-lg border border-[#CBE3D6] bg-[#EAF4EE] px-3.5 py-2.5 text-[0.86rem] text-[#2C6C4D]">
                {notice}
              </div>
            )}

            {isSetupMode && (
              <>
                <label className="block space-y-1.5">
                  <span className="text-[0.84rem] font-medium text-purple-deep">Full Name *</span>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    autoComplete="name"
                    placeholder="Administrator name"
                    className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-[0.84rem] font-medium text-purple-deep">Role / Title</span>
                    <input
                      type="text"
                      value={roleTitle}
                      onChange={(e) => setRoleTitle(e.target.value)}
                      placeholder="Administrator"
                      className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2.5 text-[0.9rem] focus:border-purple focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-[0.84rem] font-medium text-purple-deep">Contact Phone</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      autoComplete="tel"
                      placeholder="Optional"
                      className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2.5 text-[0.9rem] focus:border-purple focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>
              </>
            )}

            <label className="block space-y-1.5">
              <span className="text-[0.84rem] font-medium text-purple-deep">Email Address *</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="admin@yourdomain.com"
                className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-[0.84rem] font-medium text-purple-deep">Password *</span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSetupMode ? 'new-password' : 'current-password'}
                  placeholder={isSetupMode ? 'Minimum 8 characters' : 'Enter password'}
                  className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 pl-3.5 pr-10 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-purple"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </label>

            {isSetupMode && (
              <label className="block space-y-1.5">
                <span className="text-[0.84rem] font-medium text-purple-deep">
                  Confirm Password *
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  className="w-full rounded-lg border border-[#E0D6EA] bg-cream/50 px-3.5 py-2.5 text-[0.92rem] focus:border-purple focus:bg-white focus:outline-none"
                />
              </label>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-purple px-5 py-2.5 text-[0.92rem] font-semibold text-white transition-colors hover:bg-purple-hover disabled:opacity-60"
            >
              {submitting
                ? 'Please wait…'
                : isSetupMode
                  ? 'Create Local Admin & Enter'
                  : 'Sign In'}
            </button>

            {isSetupMode && (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setNotice('');
                  setViewMode('login');
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-warm bg-white px-5 py-2.5 text-[0.88rem] font-medium text-purple transition-colors hover:bg-purple-soft cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Login
              </button>
            )}
          </form>

          {/* View switch & safe local account reset helper in Sign-In mode */}
          {!isSetupMode && (
            <div className="mt-4 pt-3.5 border-t border-border-subtle space-y-2.5">
              {!hasAccount ? (
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setNotice('');
                    setViewMode('setup');
                  }}
                  className="inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-purple hover:text-purple-hover transition-colors cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  First-Run Setup — Create local admin account
                </button>
              ) : !confirmResetOpen ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-ink-muted hover:text-purple transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Forgot local password? Reset local admin account
                </button>
              ) : (
                <div className="rounded-lg border border-gold-border bg-gold-soft p-3.5 space-y-2.5">
                  <p className="text-[0.8rem] leading-relaxed text-gold-ink">
                    This clears the locally saved admin login in this browser so you can create new credentials. Your CMS programs and website content stay intact.
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetLocalAdmin}
                      className="rounded-md bg-purple px-3 py-1.5 text-[0.78rem] font-semibold text-white hover:bg-purple-hover"
                    >
                      Reset &amp; Reconfigure
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetOpen(false)}
                      className="rounded-md border border-border-warm bg-white px-3 py-1.5 text-[0.78rem] font-medium text-ink-secondary hover:bg-cream"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* <p className="mt-5 pt-4 border-t border-border-subtle text-[0.78rem] leading-relaxed text-ink-muted">
            Security note: This frontend demonstration stores a salted SHA-256 hash in browser storage with a 4-hour session token. Connect to a server-side authentication API before production deployment.
          </p> */}
        </div>
      </main>

      <footer className="py-3.5 text-center text-[0.8rem] text-ink-muted">
        SharpBrain IQ · Content Management Workspace
      </footer>
    </div>
  );
}
