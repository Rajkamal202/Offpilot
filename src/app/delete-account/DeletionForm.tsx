'use client';

import Script from 'next/script';
import Link from 'next/link';
import { type FormEvent, useEffect, useRef, useState } from 'react';

import styles from '@/components/CompliancePage.module.css';

type Start = { status: 'start' };
type Received = { status: 'received'; googleClientId: string; nonce: string };
type Verified = { status: 'verified' };
type Deleted = { status: 'deleted' };
type Step = Start | Received | Verified | Deleted;
type DeletionAction =
  | { action: 'start'; email: string; confirmed: boolean }
  | { action: 'password'; email: string; password: string }
  | { action: 'google'; credential: string }
  | { action: 'delete' };

type GoogleSignIn = {
  initialize(options: {
    client_id: string;
    nonce: string;
    callback: (response: { credential?: string }) => void;
    auto_select: false;
  }): void;
  renderButton(element: HTMLElement, options: { theme: 'outline' | 'filled_black'; size: 'large'; text: 'signin_with' }): void;
};

export default function DeletionForm() {
  const [step, setStep] = useState<Step>({ status: 'start' });
  const [email, setEmail] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showGoogle, setShowGoogle] = useState(false);
  const [restart, setRestart] = useState(false);
  const [error, setError] = useState('');
  const [field, setField] = useState<'email' | 'confirmed' | 'password'>();
  const pending = useRef(false);
  const emailInput = useRef<HTMLInputElement>(null);
  const confirmationInput = useRef<HTMLInputElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const googleButton = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step.status !== 'start') heading.current?.focus();
  }, [step.status]);

  async function send(action: DeletionAction) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setField(undefined);
    setError('');

    try {
      const response = await fetch('/api/account-deletion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(action),
        signal: AbortSignal.timeout(25_000),
      });
      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(body.error ?? (response.status === 429
          ? 'Too many attempts. Please wait a few minutes before trying again.'
          : 'We couldn’t complete this step. Please try again.'));
        setRestart(body.restart === true);
        if (action.action === 'password' && response.status === 401 && !body.restart) setField('password');
        return;
      }

      if (
        (action.action === 'start' && body.status === 'received' && typeof body.nonce === 'string' && typeof body.googleClientId === 'string') ||
        ((action.action === 'password' || action.action === 'google') && body.status === 'verified') ||
        (action.action === 'delete' && body.status === 'deleted')
      ) {
        setStep(body as Step);
        if (body.status === 'deleted') setEmail('');
      } else {
        setError('We couldn’t confirm this step. Please try again.');
      }
    } catch {
      setError('We couldn’t reach OffPilot. Check your connection and try again.');
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  function startRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !emailInput.current?.validity.valid) {
      setField('email');
      setError('Enter a valid email address.');
      emailInput.current?.focus();
      return;
    }
    if (!confirmed) {
      setField('confirmed');
      setError('Confirm that you understand the account deletion is permanent.');
      confirmationInput.current?.focus();
      return;
    }
    void send({ action: 'start', email: email.trim(), confirmed });
  }

  function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = passwordInput.current?.value;
    if (!password) {
      setField('password');
      setError('Enter your OffPilot password.');
      passwordInput.current?.focus();
      return;
    }
    if (passwordInput.current) passwordInput.current.value = '';
    void send({ action: 'password', email: email.trim(), password });
  }

  function renderGoogleButton() {
    if (step.status !== 'received' || !googleButton.current) return;
    const browser = window as Window & { google?: { accounts?: { id?: GoogleSignIn } } };
    const google = browser.google?.accounts?.id;
    if (!google) {
      setError('Google sign-in couldn’t load. Reload the page to try again.');
      return;
    }

    googleButton.current.replaceChildren();
    google.initialize({
      client_id: step.googleClientId,
      nonce: step.nonce,
      auto_select: false,
      callback: ({ credential }) => {
        if (credential) void send({ action: 'google', credential });
        else setError('Google sign-in did not return a credential. Please try again.');
      },
    });
    google.renderButton(googleButton.current, {
      theme: document.documentElement.dataset.theme === 'dark' ? 'filled_black' : 'outline',
      size: 'large',
      text: 'signin_with',
    });
  }

  function startOver() {
    setStep({ status: 'start' });
    setConfirmed(false);
    setShowGoogle(false);
    setRestart(false);
    setField(undefined);
    setError('');
    requestAnimationFrame(() => emailInput.current?.focus());
  }

  return (
    <div className={styles.form}>
      <noscript><p>Enable JavaScript to use this form, or visit <Link href="/contact">Contact OffPilot</Link> for assistance.</p></noscript>

      {step.status === 'start' && (
        <form method="post" noValidate onSubmit={startRequest} aria-busy={busy} aria-label="Start account deletion">
          <fieldset disabled={busy}>
            <label htmlFor="deletion-email">Registered email address</label>
            <input
              ref={emailInput}
              id="deletion-email"
              type="email"
              name="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              pattern="[^@ ]+@[^@ .]+(\.[^@ .]+)+"
              maxLength={254}
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={field === 'email' || undefined}
              aria-describedby={field === 'email' ? 'deletion-error' : undefined}
            />
            <label className={styles.confirmation}>
              <input
                ref={confirmationInput}
                type="checkbox"
                required
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
                aria-invalid={field === 'confirmed' || undefined}
                aria-describedby={field === 'confirmed' ? 'deletion-error' : undefined}
              />
              <span>I understand that deleting my OffPilot account is permanent.</span>
            </label>
            <button className="hero-cta-primary" type="submit">{busy ? 'Submitting…' : 'Submit deletion request'}</button>
          </fieldset>
        </form>
      )}

      {step.status === 'received' && (
        <>
          <h3 ref={heading} tabIndex={-1}>Your account deletion request has been received.</h3>
          <p>Verify ownership in this browser within 15 minutes. Use the same sign-in method you use for OffPilot. You’ll confirm deletion after verifying.</p>
          {!restart && (
            <>
              <form method="post" onSubmit={submitPassword} noValidate aria-label="Verify with your OffPilot password" aria-busy={busy}>
                <fieldset disabled={busy}>
                  <input type="hidden" name="username" autoComplete="username" value={email.trim()} />
                  <label htmlFor="deletion-password">OffPilot password</label>
                  <input
                    ref={passwordInput}
                    id="deletion-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    maxLength={4096}
                    aria-invalid={field === 'password' || undefined}
                    aria-describedby={field === 'password' ? 'deletion-error' : undefined}
                  />
                  <button className="hero-cta-secondary" type="submit">
                    {busy ? 'Verifying…' : 'Verify with password'}
                  </button>
                </fieldset>
              </form>
              <div className={styles.google}>
                {showGoogle ? (
                  <>
                    <div ref={googleButton} inert={busy} />
                    <Script
                      src="https://accounts.google.com/gsi/client"
                      onReady={renderGoogleButton}
                      onError={() => setError('Google sign-in couldn’t load. Reload the page to try again.')}
                    />
                  </>
                ) : (
                  <button className="hero-cta-secondary" type="button" disabled={busy} onClick={() => setShowGoogle(true)}>
                    Continue with Google
                  </button>
                )}
              </div>
            </>
          )}
        </>
      )}

      {step.status === 'verified' && (
        <>
          <h3 ref={heading} tabIndex={-1}>Confirm permanent deletion</h3>
          <p>Your sign-in is verified. Confirm within five minutes to permanently delete your OffPilot account.</p>
          {!restart && (
            <button
              className="hero-cta-primary"
              type="button"
              disabled={busy}
              onClick={() => void send({ action: 'delete' })}
            >
              {busy ? 'Deleting…' : 'Permanently delete my account'}
            </button>
          )}
        </>
      )}

      {step.status === 'deleted' && (
        <>
          <h3 ref={heading} tabIndex={-1}>Your OffPilot account has been deleted.</h3>
          <p>If you kept app data, exports or backups, follow the device cleanup steps above.</p>
        </>
      )}

      {error && <p className={styles.error} id="deletion-error" role="alert">{error}</p>}

      {(step.status === 'received' || step.status === 'verified') && (
        <button className={styles.restart} type="button" disabled={busy} onClick={startOver}>
          Start a new request
        </button>
      )}
    </div>
  );
}
