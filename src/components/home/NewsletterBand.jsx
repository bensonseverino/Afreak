import { useHome } from '../../lib/catalog';
import NewsletterForm from '../forms/NewsletterForm';

/** Newsletter band (§4.7) — replaces the old footer newsletter box. */
export default function NewsletterBand() {
  const { home } = useHome();
  const config = home?.newsletter ?? {};
  const imageUrl = config.image?.url;

  if (config.showBand === false) return null;

  return (
    <section className="relative overflow-hidden bg-ink text-paper on-dark" aria-labelledby="newsletter-title">
      {imageUrl && (
        <>
          <img src={imageUrl} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        </>
      )}
      <div className="relative mx-auto max-w-content px-5 py-16 text-center md:px-8 md:py-24">
        <h2 id="newsletter-title" className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
          {config.title}
        </h2>
        {config.subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-white/70 md:text-[15px]">
            {config.subtitle}
          </p>
        )}
        <NewsletterForm
          source="home"
          className="mx-auto mt-8 max-w-xl"
          placeholder={config.placeholder || 'Enter your email'}
          buttonLabel={config.buttonLabel || 'Submit'}
          successMessage={config.successMessage || 'Thanks for subscribing!'}
          formClassName="flex flex-col gap-3 sm:flex-row"
          inputClassName="h-12 min-w-0 flex-1 rounded-pill border border-paper bg-paper px-5 text-[15px] text-ink outline-none placeholder:text-graphite focus:ring-2 focus:ring-paper"
          buttonClassName="h-12 rounded-pill border border-paper bg-paper px-8 text-ink transition-colors hover:bg-ink hover:text-paper"
          messageClassName="text-[14px] text-paper"
          errorClassName="text-[#FF8A80]"
        />
      </div>
    </section>
  );
}
