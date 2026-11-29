import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';
import { ContentUnavailable, FallbackNotice } from '../ui/ContentState';
import { useHome, useShell } from '../../lib/catalog';
import defaultPlaceholder from '../../assets/product-placeholder.svg';

/**
 * Full-bleed homepage hero (§4.3).
 * Crossfade carousel with autoplay, dots, swipe and arrow keys. A single slide
 * has no controls. `textTheme: 'dark'` flips copy/button for a light image.
 */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    setReduced(mq.matches);
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

function SlideCta({ slide, darkText }) {
  if (!slide.ctaLabel || !slide.ctaUrl) return null;
  const button = (
    <Button variant={darkText ? 'solid' : 'light'} size="lg">
      {slide.ctaLabel}
    </Button>
  );
  if (slide.ctaUrl.startsWith('/')) return <Link to={slide.ctaUrl}>{button}</Link>;
  if (/^https?:\/\//i.test(slide.ctaUrl)) {
    return (
      <a href={slide.ctaUrl} target="_blank" rel="noopener noreferrer">
        {button}
      </a>
    );
  }
  return null;
}

export default function Hero() {
  const { home, isPending, isError, refetch } = useHome();
  const { shell } = useShell();
  const fallbackImage = shell?.productPlaceholder?.image?.url || defaultPlaceholder;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const slides = home?.hero ?? [];
  const count = slides.length;
  const isCarousel = count > 1;

  const goTo = useCallback(
    (index) => {
      if (!count) return;
      setCurrent(((index % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (current >= count) setCurrent(0);
  }, [count, current]);

  useEffect(() => {
    if (!isCarousel || paused || reducedMotion) return undefined;
    const timer = window.setInterval(() => setCurrent((i) => (i + 1) % count), 6000);
    return () => window.clearInterval(timer);
  }, [isCarousel, paused, reducedMotion, count]);

  if (isError) {
    return (
      <section className="relative flex min-h-[560px] items-center justify-center bg-ink on-dark" aria-label="Hero unavailable">
        <ContentUnavailable label="HOME CONTENT UNAVAILABLE" onRetry={() => refetch()} />
      </section>
    );
  }

  if (isPending) {
    return (
      <section className="relative min-h-[560px] bg-ink md:min-h-[640px] lg:min-h-[720px]" aria-busy="true" aria-label="Loading hero">
        <Skeleton className="absolute inset-0 h-full w-full bg-ink/80" />
      </section>
    );
  }

  if (!count) {
    return (
      <section className="relative flex min-h-[560px] items-center justify-center bg-ink on-dark md:min-h-[640px] lg:min-h-[720px]">
        <div className="mx-auto max-w-xl px-5 text-center text-paper">
          <h1 className="text-4xl font-semibold tracking-[-0.02em] md:text-5xl">Discover the new season</h1>
          <p className="mx-auto mt-4 max-w-[640px] text-[15px] text-white/85">
            Bold graphics, quality blanks and future-ready essentials — printed and ready to wear.
          </p>
          <Link to="/shop" className="mt-8 inline-block"><Button variant="light" size="lg">Shop Now</Button></Link>
        </div>
      </section>
    );
  }

  const slide = slides[Math.min(current, count - 1)];
  const darkText = slide.textTheme === 'dark';

  return (
    <section
      className="relative min-h-[560px] overflow-hidden bg-ink md:min-h-[640px] lg:min-h-[720px]"
      aria-label="Hero carousel"
      aria-roledescription="carousel"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (!isCarousel) return;
        if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(current - 1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); goTo(current + 1); }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        if (touchStart.current == null || !isCarousel) return;
        const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStart.current;
        if (Math.abs(delta) > 40) goTo(current + (delta < 0 ? 1 : -1));
        touchStart.current = null;
      }}
    >
      {slides.map((item, index) => (
        <div
          key={item.id ?? index}
          className={`absolute inset-0 transition-opacity duration-500 ${index === current ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={index !== current}
        >
          <picture className="absolute inset-0 block h-full w-full">
            {item.mobileImage?.url && (
              <source media="(max-width: 767px)" srcSet={item.mobileImage.url} />
            )}
            <img
              src={item.image?.url || fallbackImage}
              alt={item.image?.alt || item.title}
              width={item.image?.width ?? undefined}
              height={item.image?.height ?? undefined}
              sizes="100vw"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              loading={index === 0 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover"
            />
          </picture>
          <div
            className="absolute inset-0 bg-black"
            style={{ opacity: (item.overlayPct ?? 40) / 100 }}
          />
        </div>
      ))}

      <div className={`relative z-10 flex min-h-[560px] flex-col items-center justify-center px-5 pb-24 pt-32 text-center md:min-h-[640px] md:pb-28 md:pt-36 lg:min-h-[720px] ${darkText ? 'text-ink' : 'text-paper on-dark'}`}>
        <FallbackNotice show={Boolean(home?.isFallback)} section="hero" reason="is empty" className="!mb-6" />
        {slide.eyebrow && (
          <p className="mb-4 text-[13px] font-semibold tracking-[0.08em]">{slide.eyebrow}</p>
        )}
        <h1 className="max-w-[900px] text-4xl font-semibold leading-[1.05] tracking-[-0.02em] md:text-5xl lg:text-6xl">
          {slide.title}
        </h1>
        {slide.subtitle && (
          <p className={`mx-auto mt-5 max-w-[640px] text-[15px] leading-relaxed md:text-base ${darkText ? 'text-ink/75' : 'text-white/85'}`}>
            {slide.subtitle}
          </p>
        )}
        <div className="mt-8">
          <SlideCta slide={slide} darkText={darkText} />
        </div>
      </div>

      {isCarousel && (
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2" role="tablist" aria-label="Choose hero slide">
          {slides.map((item, index) => (
            <button
              key={item.id ?? index}
              type="button"
              role="tab"
              aria-selected={index === current}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goTo(index)}
              className={`h-2 w-2 rounded-pill transition-colors ${index === current ? 'bg-paper' : 'bg-paper/45'}`}
            />
          ))}
        </div>
      )}
      {isCarousel && (
        <span className="sr-only" aria-live="polite">
          Slide {current + 1} of {count}
        </span>
      )}
    </section>
  );
}
