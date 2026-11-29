import { useEffect } from 'react';
import Hero from '../components/home/Hero';
import NewArrivals from '../components/home/NewArrivals';
import PromoBanner from '../components/home/PromoBanner';
import FeaturedCollections from '../components/home/FeaturedCollections';
import NewsletterBand from '../components/home/NewsletterBand';
import useDocumentMeta from '../hooks/useDocumentMeta';

/** Homepage (§4): announcement → hero → arrivals → promo → bento → newsletter → footer. */
export default function Home() {
  // SEO (spec §11): Organization + WebSite with a SearchAction.
  useEffect(() => {
    const id = 'afreak-home-jsonld';
    if (document.getElementById(id)) return undefined;
    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Organization', name: 'AFREAK', url: 'https://afreak.pages.dev' },
        {
          '@type': 'WebSite',
          name: 'AFREAK',
          url: 'https://afreak.pages.dev',
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://afreak.pages.dev/shop?q={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        },
      ],
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  useDocumentMeta(
    'AFREAK — Custom-printed streetwear',
    'Bold graphics, quality blanks and future-ready essentials. Discover the latest drops from AFREAK.',
  );

  return (
    <>
      <Hero />
      <NewArrivals />
      <PromoBanner />
      <FeaturedCollections />
      <NewsletterBand />
    </>
  );
}
