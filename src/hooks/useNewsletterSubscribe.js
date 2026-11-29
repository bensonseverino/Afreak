import { useState } from 'react';
import { api } from '../lib/api';

const SESSION_KEY = 'afreak.newsletter.subscribed';

function keyFor(source) {
  return `${SESSION_KEY}.${source}`;
}

function alreadySubscribed(source) {
  try {
    return window.sessionStorage.getItem(keyFor(source)) === '1';
  } catch {
    return false;
  }
}

function rememberSubscription(source) {
  try {
    window.sessionStorage.setItem(keyFor(source), '1');
  } catch {
    /* private browsing — success still lasts for this page view */
  }
}

/**
 * Shared newsletter submit logic for the footer form and the homepage band.
 * `requireConsent` is only true for the footer's consented form.
 */
export default function useNewsletterSubscribe({ source = 'home', requireConsent = false } = {}) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState(() => (alreadySubscribed(source) ? 'success' : 'idle'));
  const [message, setMessage] = useState('');

  const submit = async (event, options = {}) => {
    event?.preventDefault?.();
    if (status === 'loading' || status === 'success') return false;
    const value = email.trim();
    if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return false;
    }
    if (requireConsent && !consent) {
      setStatus('error');
      setMessage('Please agree to the Privacy Policy.');
      return false;
    }

    setStatus('loading');
    setMessage('');
    try {
      await api('/forms/newsletter', {
        method: 'POST',
        body: { email: value, source, consent: requireConsent ? true : undefined, website: options.website ?? '' },
      });
      setStatus('success');
      setMessage(options.successMessage || 'Thanks for subscribing!');
      setEmail('');
      rememberSubscription(source);
      return true;
    } catch (err) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      return false;
    }
  };

  return { email, setEmail, consent, setConsent, status, message, submit };
}
