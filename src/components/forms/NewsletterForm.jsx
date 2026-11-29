import { useId } from 'react';
import Icon from '../ui/Icon';
import useNewsletterSubscribe from '../../hooks/useNewsletterSubscribe';

/**
 * Homepage newsletter band form. Shares submit logic with the footer form via
 * `useNewsletterSubscribe`, so validation/success/error behaviour stays in sync.
 */
export default function NewsletterForm({
  source = 'home',
  className = '',
  formClassName = '',
  inputClassName = '',
  buttonClassName = '',
  messageClassName = '',
  errorClassName = 'text-danger',
  placeholder = 'Enter your email',
  buttonLabel = '',
  successMessage = 'Thanks for subscribing!',
}) {
  const id = useId();
  const { email, setEmail, status, message, submit } = useNewsletterSubscribe({ source });
  const statusId = `${id}-status`;

  return (
    <div className={className}>
      {status === 'success' ? (
        <p role="status" aria-live="polite" className={messageClassName}>
          {message || successMessage}
        </p>
      ) : (
        <form className={formClassName || 'flex flex-col sm:flex-row gap-2'} onSubmit={(event) => submit(event, { successMessage })} aria-describedby={statusId}>
          <label htmlFor={id} className="sr-only">Email address</label>
          <input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={placeholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            disabled={status === 'loading'}
            className={inputClassName}
          />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <button
            type="submit"
            disabled={status === 'loading'}
            aria-label={status === 'loading' ? 'Subscribing' : 'Subscribe'}
            className={`${buttonClassName} disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {status === 'loading' ? (
              <span className="text-[14px] font-semibold">…</span>
            ) : buttonLabel ? (
              <span className="text-[14px] font-semibold">{buttonLabel}</span>
            ) : (
              <Icon name="arrowRight" size={20} />
            )}
          </button>
        </form>
      )}
      {message && status !== 'success' && (
        <p id={statusId} role="status" aria-live="polite" className={`mt-3 ${messageClassName} ${status === 'error' ? errorClassName : ''}`}>
          {message}
        </p>
      )}
    </div>
  );
}
