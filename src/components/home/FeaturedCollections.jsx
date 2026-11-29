import { Link } from 'react-router-dom';
import { useHome } from '../../lib/catalog';
import CmsImage from '../ui/CmsImage';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

function Tile({ tile, className = '', imageClassName = '' }) {
  return (
    <Link
      to={tile.url || '/shop'}
      className={`group relative block overflow-hidden rounded-tile bg-ink ${className}`}
      aria-label={`Shop ${tile.label}`}
    >
      <CmsImage
        image={tile.image}
        alt={tile.label}
        ratio="h-full w-full"
        sizes="(min-width: 1024px) 33vw, 50vw"
        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${imageClassName}`}
        imgClassName="object-cover"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" aria-hidden="true" />
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4 text-center text-paper">
        <span className="text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-3xl">
          {tile.label}
        </span>
        <span className="tile-cta inline-block opacity-100 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
          <Button variant="light" size="sm" tabIndex={-1}>{tile.buttonLabel || 'Shop Now'}</Button>
        </span>
      </span>
    </Link>
  );
}

/** Featured Collections bento (§4.6): 6 tiles use the reference arrangement. */
export default function FeaturedCollections() {
  const { home } = useHome();
  const config = home?.collections ?? {};
  const tiles = (config.tiles ?? []).slice(0, 12);

  if (!tiles.length) return null;

  const six = tiles.length === 6;

  return (
    <section className="content-auto py-14 md:py-20" aria-labelledby="collections-title">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeader centered id="collections-title" title={config.title} subtitle={config.subtitle} />

        {six ? (
          <>
            {/* Desktop bento: left/right stacked pairs, centre tall + short. */}
            <div className="hidden h-[clamp(560px,52vw,760px)] grid-cols-3 gap-4 lg:grid">
              <div className="flex min-h-0 flex-col gap-4">
                <Tile tile={tiles[0]} className="flex-1" />
                <Tile tile={tiles[3]} className="flex-1" />
              </div>
              <div className="flex min-h-0 flex-col gap-4">
                <Tile tile={tiles[1]} className="flex-[3]" />
                <Tile tile={tiles[4]} className="flex-[2]" />
              </div>
              <div className="flex min-h-0 flex-col gap-4">
                <Tile tile={tiles[2]} className="flex-1" />
                <Tile tile={tiles[5]} className="flex-1" />
              </div>
            </div>

            {/* Tablet/mobile: tile 2 spans both columns. */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 lg:hidden">
              {tiles.map((tile, index) => (
                <Tile
                  key={tile.id ?? index}
                  tile={tile}
                  className={index === 1
                    ? 'col-span-2 aspect-[4/3] md:aspect-[16/9]'
                    : 'aspect-[4/5]'}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {tiles.map((tile, index) => (
              <Tile key={tile.id ?? index} tile={tile} className="aspect-[4/5]" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
