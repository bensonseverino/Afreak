import { Link } from 'react-router-dom';
import { useHome } from '../../lib/catalog';
import SectionHeader from '../ui/SectionHeader';
import ProductGrid from '../product/ProductGrid';
import Button from '../ui/Button';
import { ContentUnavailable, SectionSkeleton } from '../ui/ContentState';

/** New Arrivals grid (§4.4) — CMS copy, up to `limit` products, See All CTA. */
export default function NewArrivals() {
  const { home, isPending, isError, refetch } = useHome();
  const config = home?.newArrivals ?? {};
  const products = (config.items ?? []).slice(0, config.limit ?? 8);
  const ctaUrl = config.ctaUrl || '/new';

  if (isError) {
    return (
      <section className="content-auto py-14 md:py-20" aria-labelledby="new-arrivals-title">
        <div className="mx-auto max-w-content px-5 md:px-8">
          <SectionHeader centered id="new-arrivals-title" title={config.title || 'New Arrivals'} subtitle={config.subtitle} />
          <ContentUnavailable label="PRODUCTS UNAVAILABLE" onRetry={() => refetch()} />
        </div>
      </section>
    );
  }

  if (isPending) {
    return (
      <section className="content-auto py-14 md:py-20" aria-busy="true">
        <div className="mx-auto max-w-content px-5 md:px-8">
          <SectionHeader centered title="New Arrivals" />
          <SectionSkeleton count={8} columns="grid-cols-2 md:grid-cols-4" />
        </div>
      </section>
    );
  }

  if (!products.length) return null;

  return (
    <section className="content-auto py-14 md:py-20" aria-labelledby="new-arrivals-title">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeader centered id="new-arrivals-title" title={config.title} subtitle={config.subtitle} />
        <ProductGrid products={products} columns={{ base: 2, md: 4 }} className="grid-cols-2 md:grid-cols-4" />
        <div className="mt-10 flex justify-center">
          {ctaUrl.startsWith('/') ? (
            <Link to={ctaUrl}><Button variant="solid" size="lg">{config.ctaLabel || 'See All'}</Button></Link>
          ) : (
            <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="solid" size="lg">{config.ctaLabel || 'See All'}</Button>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
