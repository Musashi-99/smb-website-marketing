'use client';
import { useRef, useState, type FormEvent } from 'react';
import { site } from '@/config/site';
import { track } from './analytics';

type State = 'idle' | 'sending' | 'sent' | 'error';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const live = site.contactEndpoint !== null;
  const [state, setState] = useState<State>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const form = useRef<HTMLFormElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!site.contactEndpoint || state === 'sending') return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const found: Record<string, string> = {};
    if (!data.name?.trim()) found.name = 'Enter your name.';
    if (!EMAIL.test(data.email?.trim() ?? '')) found.email = 'Enter a valid email address.';
    if (!data.message?.trim()) found.message = 'Tell us a little about what you need.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (data.company_website) return; // honeypot: silently drop bots
    delete data.company_website;
    setState('sending');
    try {
      const res = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
      track('contact_success');
    } catch {
      setState('error');
      track('contact_error');
    }
  }

  if (state === 'sent') {
    return (
      <div className="form form-done form-ok" role="status">
        <svg viewBox="0 0 56 56" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="28" cy="28" r="25" />
          <path d="M17 29l8 8 14-16" />
        </svg>
        <h2>Message sent.</h2>
        <p>Thank you. Your message was accepted and we will reply to the email address you gave.</p>
        <button type="button" className="btn btn-secondary" onClick={() => setState('idle')}>Send another</button>
      </div>
    );
  }

  const field = (name: string, label: string, extra: Record<string, unknown> = {}) => (
    <label>
      <span>{label}</span>
      <input name={name} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} {...extra} />
      {errors[name] && <em id={`${name}-error`}>{errors[name]}</em>}
    </label>
  );

  return (
    <form className="form" ref={form} onSubmit={submit} noValidate aria-describedby={live ? undefined : 'form-off'}>
      {!live && (
        <p className="notice" id="form-off">
          <strong>This form is not connected yet.</strong> Nothing typed here can be sent.
          {site.contactEmail ? (
            <> Email us at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> instead.</>
          ) : (
            ' A contact channel will be published here.'
          )}
        </p>
      )}
      <fieldset disabled={!live || state === 'sending'}>
        <legend className="sr-only">Contact us</legend>
        {field('name', 'Your name', { autoComplete: 'name', required: true })}
        {field('email', 'Work email', { type: 'email', autoComplete: 'email', required: true })}
        {field('business', 'Business name', { autoComplete: 'organization' })}
        <label>
          <span>Type of business</span>
          <select name="type" defaultValue="">
            <option value="">Choose one</option>
            <option>Food and beverage</option>
            <option>Retail</option>
            <option>Jewellery</option>
            <option>Wholesale</option>
            <option>Other</option>
          </select>
        </label>
        <label className="wide">
          <span>What would you like to run in SMB Ops?</span>
          <textarea name="message" rows={5} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
          {errors.message && <em id="message-error">{errors.message}</em>}
        </label>
        <label className="hp" aria-hidden="true">
          Leave this empty
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
        <button type="submit" className="btn btn-primary wide">{state === 'sending' ? (<><span className="spin" aria-hidden="true" />Sending…</>) : 'Send message'}</button>
      </fieldset>
      {state === 'error' && (
        <p className="notice notice-error" role="alert">
          Your message was not sent. Please try again{site.contactEmail ? ` or email ${site.contactEmail}` : ''}.
        </p>
      )}
    </form>
  );
}
