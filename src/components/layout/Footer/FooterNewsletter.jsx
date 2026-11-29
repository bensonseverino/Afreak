import { useId } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../ui/Icon';
import useNewsletterSubscribe from '../../../hooks/useNewsletterSubscribe';
import { DEFAULT_FOOTER_V2 } from '../../../data/defaults';

const defaults = DEFAULT_FOOTER_V2.newsletter;

function ConsentLabel({ label }) {
  const [before, after] = String(label || defaults.consentLabel).split('{privacy}');
  return (
    <>
      {before}
      {after != null && (
        <Link to="/privacy" className="underline underline-offset-2 text-white">
          Privacy Policy
        </Link>
      )}
      {after}
    </>
  );
}

/** Footer newsletter: underlined field + ↗ submit + consent (spec §3). */
export default function FooterNewsletter({ config = {} }) {
  const id = useId();
  const statusId = `${id}-status`;
  const requireConsent = config.consentRequired !== false;
  const { email, setEmail, consent, setConsent, status, message, submit } = useNewsletterSubscribe({
    source: 'footer',
    requireConsent,
  });
  const headline = config.headline || defaults.headline;
  const placeholder = config.placeholder || defaults.placeholder;
  const successMessage = config.successMessage || defaults.successMessage;

  if (status === 'success') {
    return (
      <div className="min-h-[190px]">
        <h2 className="footer-headline">{headline}</h2>
        <p role="status" aria-live="polite" className="mt-6 flex items-center gap-2 text-[15px] text-white">
          <Icon name="checkCircle" size={18} />
          {message || successMessage}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={(event) => submit(event, { successMessage })} noValidate aria-describedby={statusId}>
      <h2 className="footer-headline">{headline}</h2>

      <div className="mt-6 flex items-center border-b border-white/60 focus-within:border-white focus-within:border-b-2">
        <label htmlFor={`${id}-email`} className="sr-only">{placeholder}</label>
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          enterKeyHint="send"
          placeholder={placeholder.toUpperCase()}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={`footer-input ${status === 'error' ? '!border-[#FF8A80]' : ''}`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          aria-label={status === 'loading' ? 'Subscribing' : 'Subscribe'}
          className="footer-arrow"
        >
          {status === 'loading' ? (
            <Icon name="spinner" size={18} className="animate-spin" />
          ) : (
            <Icon name="arrowRightLong" size={20} className="-rotate-45" />
          )}
        </button>
      </div>

      {requireConsent && (
        <label className="mt-4 flex min-h-11 cursor-pointer items-start gap-2 text-[11px] text-[#8A8A8A] md:text-[12px]">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="footer-check"
          />
          <span><ConsentLabel label={config.consentLabel} /></span>
        </label>
      )}

      <p
        id={statusId}
        role="status"
        aria-live="polite"
        className={`mt-1 flex items-center gap-1.5 text-[12px] ${status === 'error' ? 'text-[#FF8A80]' : 'text-[#8A8A8A]'}`}
      >
        {status === 'error' && <Icon name="alert" size={14} />}
        {message}
      </p>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
    </form>
  );
}
