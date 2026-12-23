'use client';

import Link from 'next/link';
import { type FormEvent, useEffect, useRef, useState } from 'react';

import type { WaitlistPlatform } from '@/lib/waitlist';
import { invalidWaitlistEmail, normalizeWaitlistEmail } from '@/lib/waitlist-validation';

import styles from './waitlist.module.css';

type Result = 'joined' | 'duplicate';
const successMessage = "You're on the list! We'll notify you when Offpilot launches.";
const duplicateMessage = "You're already on the waitlist. We'll keep you updated!";
const unavailableMessage = 'We couldn’t confirm your registration. Please try again in a moment.';

export default function WaitlistForm({ platform, source }: { platform: WaitlistPlatform; source: string | null }) {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [invalid, setInvalid] = useState(false);
  const confirmation = useRef<HTMLParagraphElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    if (result) confirmation.current?.focus();
  }, [result]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = new FormData(event.currentTarget);
    const email = normalizeWaitlistEmail(form.get('email'));
    if (!email) {
      setInvalid(true);
      setError(invalidWaitlistEmail);
      input.current?.focus();
      return;
    }

    inFlight.current = true;
    setInvalid(false);
    setError('');
    setPending(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15_000);
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          website: form.get('website'),
          platform,
          source,
        }),
        signal: controller.signal,
      });
      const body = await response.json();
      if (response.status === 201 && body.status === 'joined') {
        setResult('joined');
      } else if (response.status === 409 && body.status === 'duplicate') {
        setResult('duplicate');
      } else {
        setError(typeof body.error === 'string' ? body.error : unavailableMessage);
        if (body.field === 'email') {
          setInvalid(true);
          input.current?.focus();
        }
      }
    } catch {
      setError(unavailableMessage);
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
      setPending(false);
    }
  }

  if (result) {
    return (
      <p ref={confirmation} tabIndex={-1} className={styles.confirmation}>
        <span className={styles.confirmationIcon} aria-hidden="true">✓</span>
        <span>{result === 'joined' ? successMessage : duplicateMessage}</span>
      </p>
    );
  }

  return (
    <form className={styles.form} method="post" action="/api/waitlist" onSubmit={submit} noValidate>
      <label htmlFor="waitlist-email">Email address</label>
      <div className={styles.controls}>
        <input
          ref={input}
          className={styles.email}
          id="waitlist-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          placeholder="you@example.com"
          required
          readOnly={pending}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? 'waitlist-error' : 'waitlist-privacy'}
          onInput={() => {
            if (invalid) {
              setInvalid(false);
              setError('');
            }
          }}
        />
        <button className={`hero-cta-primary ${styles.submit}`} type="submit" aria-disabled={pending}>
          {pending ? 'Joining…' : 'Reserve my spot'}
          {pending ? <span aria-hidden="true" className={styles.spinner} /> : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          )}
        </button>
      </div>
      <span className={styles.visuallyHidden} role="status">{pending ? 'Joining the waitlist.' : ''}</span>
      <div className={styles.visuallyHidden} aria-hidden="true">
        <label htmlFor="waitlist-website">Leave this field empty</label>
        <input id="waitlist-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p id="waitlist-error" className={styles.error} role="alert">{error}</p>
      <p id="waitlist-privacy" className={styles.privacy}>
        We’ll use your email to let you know about the launch. <Link href="/privacy-policy#ios-waitlist">Privacy policy</Link>
      </p>
    </form>
  );
}
