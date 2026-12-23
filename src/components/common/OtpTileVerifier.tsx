import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface OtpTileVerifierProps {
  destination: string;
  expectedCode: string;
  expiresAt: number;
  onResend: () => void;
  onBack: () => void;
  onVerified: () => Promise<void> | void;
  saving?: boolean;
}

const RESEND_SECONDS = 30;
const SLOT_COUNT = 6;

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function OtpTileVerifier({
  destination,
  expectedCode,
  expiresAt,
  onResend,
  onBack,
  onVerified,
  saving = false,
}: OtpTileVerifierProps) {
  const [digits, setDigits] = useState<string[]>(() => Array(SLOT_COUNT).fill(''));
  const [activeIndex, setActiveIndex] = useState(0);
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [status, setStatus] = useState<'idle' | 'autofilling' | 'verified' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const verifiedFiredRef = useRef(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Reset cleanly whenever a new OTP code is issued
  useEffect(() => {
    clearTimers();
    setDigits(Array(SLOT_COUNT).fill(''));
    setActiveIndex(0);
    setCountdown(RESEND_SECONDS);
    setStatus('idle');
    setErrorText('');
    verifiedFiredRef.current = false;
    inputRef.current?.focus();
    return clearTimers;
  }, [expectedCode]);

  // Countdown timer for Resend in 0:XX
  useEffect(() => {
    if (countdown <= 0 || status === 'verified') return;
    const id = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [countdown, status]);

  const checkCode = (nextDigits: string[]) => {
    const code = nextDigits.join('');
    if (code.length < SLOT_COUNT) return;

    if (Date.now() > expiresAt) {
      setStatus('error');
      setErrorText('This code has expired. Tap Resend OTP for a new one.');
      setShakeKey((k) => k + 1);
      return;
    }

    if (code === expectedCode) {
      if (verifiedFiredRef.current) return;
      verifiedFiredRef.current = true;
      setErrorText('');
      setStatus('verified');
      const id = window.setTimeout(() => {
        void onVerified();
      }, 650);
      timersRef.current.push(id);
    } else {
      setStatus('error');
      setErrorText('Invalid code. Please check and try again.');
      setShakeKey((k) => k + 1);
      const id = window.setTimeout(() => {
        setDigits(Array(SLOT_COUNT).fill(''));
        setActiveIndex(0);
        setStatus('idle');
        inputRef.current?.focus();
      }, 520);
      timersRef.current.push(id);
    }
  };

  const handleHiddenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (status === 'verified' || status === 'autofilling' || saving) return;
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, SLOT_COUNT);
    const next = Array(SLOT_COUNT).fill('');
    for (let i = 0; i < cleaned.length; i++) {
      next[i] = cleaned[i];
    }
    setDigits(next);
    setActiveIndex(Math.min(cleaned.length, SLOT_COUNT - 1));
    if (errorText) {
      setErrorText('');
      setStatus('idle');
    }
    if (cleaned.length === SLOT_COUNT) {
      checkCode(next);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    if (status === 'verified' || status === 'autofilling' || saving) return;
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, SLOT_COUNT);
    if (!pasted) return;
    animateFill(pasted);
  };

  const animateFill = (code: string) => {
    clearTimers();
    setErrorText('');
    setStatus('autofilling');
    setDigits(Array(SLOT_COUNT).fill(''));
    setActiveIndex(0);

    const chars = code.slice(0, SLOT_COUNT).split('');
    chars.forEach((ch, idx) => {
      const id = window.setTimeout(() => {
        setDigits((prev) => {
          const next = [...prev];
          next[idx] = ch;
          if (idx === chars.length - 1) {
            const checkId = window.setTimeout(() => checkCode(next), 280);
            timersRef.current.push(checkId);
          }
          return next;
        });
        setActiveIndex(Math.min(idx + 1, SLOT_COUNT - 1));
      }, idx * 105);
      timersRef.current.push(id);
    });
  };

  const focusInput = () => {
    if (status === 'verified' || saving) return;
    inputRef.current?.focus();
  };

  const renderSlot = (index: number) => {
    const value = digits[index];
    const isActive =
      status !== 'verified' &&
      ((digits.join('').length === index && status !== 'error') ||
        (digits.join('').length === SLOT_COUNT && index === SLOT_COUNT - 1 && activeIndex === index));

    const startRotate = index % 2 === 0 ? -16 : 18;
    const startX = (index - 2.5) * -8;

    return (
      <div
        key={index}
        onClick={focusInput}
        className={`relative flex h-12 w-10 sm:h-13 sm:w-11 items-center justify-center rounded-xl border transition-colors cursor-text ${
          value
            ? 'border-purple/30 bg-purple-soft/60'
            : isActive
              ? 'border-purple bg-white/85 shadow-[0_0_0_2px_rgba(88,39,136,0.14)]'
              : 'border-purple-border/90 bg-white/55'
        }`}
      >
        <AnimatePresence mode="popLayout">
          {value && (
            <motion.span
              key={`${expectedCode}-${index}-${value}`}
              initial={{
                y: 54,
                x: startX,
                rotate: startRotate,
                scale: 0.86,
                opacity: 0.25,
              }}
              animate={{
                y: 0,
                x: 0,
                rotate: 0,
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.75,
                opacity: 0,
                transition: { duration: 0.14 },
              }}
              transition={{
                type: 'spring',
                stiffness: 420,
                damping: 26,
                mass: 0.85,
              }}
              className="otp-filled-tile absolute inset-0 flex items-center justify-center rounded-xl border border-purple/20 bg-white font-display text-[1.25rem] font-bold text-purple-deep shadow-[0_6px_16px_-4px_rgba(88,39,136,0.28)]"
            >
              {value}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Crisp blinking caret inside empty active slot */}
        {!value && isActive && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 0.95, repeat: Infinity, ease: 'linear' }}
            className="otp-caret h-5 w-[1.75px] rounded-full bg-purple"
          />
        )}
      </div>
    );
  };

  return (
    <div className="otp-glass-card relative overflow-hidden rounded-xl border border-purple-border/90 bg-white/65 backdrop-blur-md p-5 text-ink shadow-[0_14px_34px_-16px_rgba(88,39,136,0.22)]">
      {/* Subtle translucent brand wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 12% 0%, rgba(88, 39, 136, 0.10), transparent 55%), radial-gradient(circle at 92% 100%, rgba(247, 190, 13, 0.13), transparent 52%)',
        }}
      />

      {/* Hidden native input capturing keyboard, mobile OTP, and paste */}
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={SLOT_COUNT}
        value={digits.join('')}
        onChange={handleHiddenChange}
        onPaste={handlePaste}
        aria-label="Enter 6-digit verification code"
        className="sr-only"
      />

      <div className="space-y-1">
        <h3 className="font-display text-[1.02rem] font-semibold tracking-[-0.015em] text-purple-deep">
          Enter the code we sent you
        </h3>
        <p className="text-[0.78rem] text-ink-muted">
          Sent to <span className="font-medium text-purple">{destination}</span>
        </p>
      </div>

      {/* 6 Split Rounded-Square Digit Tiles */}
      <motion.div
        key={shakeKey}
        animate={shakeKey > 0 ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.36 }}
        className="mt-5 flex items-center justify-center gap-1.5 sm:gap-2"
        onClick={focusInput}
      >
        <div className="flex items-center gap-1.5">{[0, 1, 2].map(renderSlot)}</div>
        <span className="px-0.5 text-[1rem] font-medium text-purple/35 select-none">—</span>
        <div className="flex items-center gap-1.5">{[3, 4, 5].map(renderSlot)}</div>
      </motion.div>

      {/* Verified / Error / Helper Line */}
      <div className="mt-3.5 min-h-5 flex items-center">
        <AnimatePresence mode="wait">
          {status === 'verified' ? (
            <motion.div
              key="verified"
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-[#15803D]"
            >
              <Check className="h-4 w-4" strokeWidth={2.8} />
              <span>{saving ? 'Verified — updating password…' : 'Verified'}</span>
            </motion.div>
          ) : errorText ? (
            <motion.p
              key="error"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-[0.76rem] font-medium text-gold-ink"
            >
              {errorText}
            </motion.p>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[0.76rem] text-ink-muted"
            >
              Type the 6 digits or tap the demo autofill bar below.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Footer: Change password + Resend countdown */}
      <div className="mt-4 flex items-center justify-between border-t border-purple-border/70 pt-3 text-[0.76rem]">
        <button
          type="button"
          onClick={onBack}
          disabled={status === 'verified' || saving}
          className="font-medium text-ink-secondary hover:text-purple transition-colors disabled:opacity-40 cursor-pointer"
        >
          Cancel
        </button>

        {countdown > 0 ? (
          <span className="font-mono text-ink-muted tabular-nums">
            Resend in {formatTimer(countdown)}
          </span>
        ) : (
          <button
            type="button"
            onClick={onResend}
            disabled={status === 'verified' || saving}
            className="font-semibold text-purple hover:text-purple-hover transition-colors disabled:opacity-40 cursor-pointer"
          >
            Resend OTP
          </button>
        )}
      </div>

      {/* Frosted Demo Autofill Chip */}
      <button
        type="button"
        onClick={() => animateFill(expectedCode)}
        disabled={status === 'verified' || status === 'autofilling' || saving}
        className="otp-autofill-btn mt-3.5 w-full rounded-lg border border-purple-border/90 bg-purple-soft/55 px-3.5 py-2 text-center hover:bg-purple-soft transition-colors disabled:opacity-50 cursor-pointer"
      >
        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.06em] text-ink-muted">
          From Demo Preview · Tap to Autofill
        </span>
        <span className="block mt-0.5 font-mono text-[0.95rem] font-bold tracking-[0.22em] text-purple">
          {expectedCode}
        </span>
      </button>
    </div>
  );
}
