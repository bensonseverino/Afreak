import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../ui/Icon';
import Price from '../ui/Price';
import { api } from '../../lib/api';
import { cardToProduct } from '../../lib/catalog';

/**
 * Header search overlay (§4.2): autofocus, 250ms debounce, live results,
 * arrow-key navigation, Enter → /shop?q=…, Escape → close and restore focus.
 */
export default function SearchOverlay({ open, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const restoreRef = useRef(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [active, setActive] = useState(-1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    restoreRef.current = document.activeElement;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      window.clearTimeout(timer);
      restoreRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const value = query.trim();
    setActive(-1);
    if (!value) {
      setResults([]);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const res = await api(`/products?q=${encodeURIComponent(value)}&limit=6`);
        setResults((Array.isArray(res.data) ? res.data : []).map(cardToProduct).filter(Boolean));
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  const submit = () => {
    const value = query.trim();
    if (!value) return;
    if (active >= 0 && results[active]?.slug) {
      navigate(`/product/${results[active].slug}`);
    } else {
      navigate(`/shop?q=${encodeURIComponent(value)}`);
    }
    setQuery('');
    onClose();
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => (index + 1) % Math.max(1, results.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="fixed inset-0 z-[var(--z-header)]">
      <button
        type="button"
        className="absolute inset-0 bg-ink/40"
        aria-label="Close search"
        onClick={onClose}
      />
      <div className="absolute inset-x-0 top-0 bg-paper pb-6 pt-[72px] shadow-none md:pt-[88px]" role="dialog" aria-modal="true" aria-label="Search products">
        <div className="mx-auto max-w-content px-5 md:px-8">
          <div className="flex items-center gap-3 rounded-pill border border-line bg-paper px-5 h-14 focus-within:border-ink">
            <Icon name="search" size={22} className="text-graphite" />
            <input
              ref={inputRef}
              type="search"
              enterKeyHint="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search products…"
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-stone"
            />
            {query && (
              <button
                type="button"
                onClick={() => { setQuery(''); inputRef.current?.focus(); }}
                className="text-graphite hover:text-ink"
                aria-label="Clear search"
              >
                <Icon name="close" size={18} />
              </button>
            )}
            <button type="button" onClick={submit} className="text-[14px] font-medium text-ink">
              Search
            </button>
          </div>

          {query.trim() && (
            <div className="mt-4" aria-live="polite">
              {loading && <p className="text-[13px] text-graphite">Searching…</p>}
              {!loading && results.length === 0 && (
                <p className="text-[14px] text-graphite">No products found for “{query}”. Press Enter to search all products.</p>
              )}
              {results.length > 0 && (
                <ul className="divide-y divide-line rounded-card border border-line">
                  {results.map((product, index) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActive(index)}
                        onClick={() => { navigate(`/product/${product.slug}`); onClose(); }}
                        className={`flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ${active === index ? 'bg-mist' : ''}`}
                      >
                        <img
                          src={product.images?.[0]}
                          alt=""
                          className="h-12 w-12 rounded-card bg-card object-cover"
                        />
                        <span className="min-w-0 flex-1 truncate text-[14px] font-medium">{product.name}</span>
                        <span className="text-[13px] tabular-nums"><Price amount={product.price} /></span>
                        <Icon name="arrowRight" size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
