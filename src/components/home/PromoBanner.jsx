import { Link } from 'react-router-dom';
import { useHome } from '../../lib/catalog';
import CmsImage from '../ui/CmsImage';
import Button from '../ui/Button';

/** Promo banner (§4.5): rounded two-column band with a big sale number. */
export default function PromoBanner() {
  const { home } = useHome();
  const banner = home?.promoBanner ?? {};

  if (banner.active === false) return null;

  const dark = banner.theme === 'dark';
  const image = (
    <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[420px]">
      <CmsImage
        image={banner.image}
        alt={banner.title || 'Promotion'}
        ratio="h-full w-full"
        sizes="(min-width: 768px) 50vw, 100vw"
        className="h-full w-full"
        imgClassName="object-cover"
      />
    </div>
  );

  const content = (
    <div className={`flex flex-col justify-center p-8 md:p-12 ${dark ? 'bg-ink text-paper on-dark' : 'bg-mist text-ink'}`}>
      <h2 className="max-w-[18ch] text-2xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-[32px]">
        {banner.title}
      </h2>
      {banner.body && (
        <p className={`mt-4 text-[14px] leading-relaxed md:text-[15px] ${dark ? 'text-white/70' : 'text-graphite'}`}>
          {banner.body}
        </p>
      )}
      {banner.kicker && <p className="mt-8 text-[13px] font-semibold">{banner.kicker}</p>}
      {banner.bigText && (
        <p className="-ml-1 mt-1 text-6xl font-bold leading-none tracking-[-0.04em] md:text-7xl">
          {banner.bigText}
        </p>
      )}
      {banner.ctaLabel && banner.ctaUrl && (
        <div className="mt-8">
          {banner.ctaUrl.startsWith('/') ? (
            <Link to={banner.ctaUrl}><Button variant={dark ? 'light' : 'solid'} size="lg">{banner.ctaLabel}</Button></Link>
          ) : (
            <a href={banner.ctaUrl} target="_blank" rel="noopener noreferrer">
              <Button variant={dark ? 'light' : 'solid'} size="lg">{banner.ctaLabel}</Button>
            </a>
          )}
        </div>
      )}
    </div>
  );

  return (
    <section className="content-auto py-14 md:py-20" aria-label="Promotion">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="grid overflow-hidden rounded-tile border border-line md:grid-cols-2">
          {banner.layout === 'image-right' ? <>{content}{image}</> : <>{image}{content}</>}
        </div>
      </div>
    </section>
  );
}
