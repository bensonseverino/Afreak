/**
 * Paystack InlineJS v2 helper. The script is loaded once from index.html; this
 * module only opens the popup with a server-generated access code. Callbacks
 * are signals to start *server* verification — never proof of payment.
 */

/** Browser-safe test public key (VITE_ vars are bundled into client code). */
export const PAYSTACK_PUBLIC_KEY = import.meta.env?.VITE_PAYSTACK_PUBLIC_KEY ?? '';

let loadPromise = null;

function loadInlineJs() {
  if (window.PaystackPop) return Promise.resolve();
  if (loadPromise) return loadPromise;
  loadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src="https://js.paystack.co/v2/inline.js"]');
    const script = existing ?? document.createElement('script');
    script.src = 'https://js.paystack.co/v2/inline.js';
    script.async = true;
    script.addEventListener('load', () => resolve(), { once: true });
    script.addEventListener('error', () => reject(new Error('Could not load the payment popup')), { once: true });
    if (!existing) document.head.appendChild(script);
  });
  return loadPromise;
}

/**
 * @param {{accessCode: string, onComplete: (signal: 'success'|'close'|'error') => void}} options
 */
export function openPaystackCheckout({ accessCode, onComplete }) {
  return loadInlineJs().then(() => new Promise((resolve, reject) => {
    if (typeof window.PaystackPop !== 'function') {
      reject(new Error('The payment popup is unavailable. Please try again.'));
      return;
    }
    let finished = false;
    const done = (signal) => {
      if (finished) return;
      finished = true;
      onComplete?.(signal);
      resolve(signal);
    };

    const popup = new window.PaystackPop({
      ...(PAYSTACK_PUBLIC_KEY ? { key: PAYSTACK_PUBLIC_KEY } : {}),
      onSuccess: () => done('success'),
      onClose: () => done('close'),
      onError: () => done('error'),
    });
    // Some InlineJS builds expose events rather than constructor callbacks.
    if (typeof popup.on === 'function') {
      popup.on('success', () => done('success'));
      popup.on('close', () => done('close'));
      popup.on('error', () => done('error'));
    }
    popup.resumeTransaction(accessCode);
  }));
}
