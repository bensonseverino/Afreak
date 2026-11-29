import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import ColorDots from '../ui/ColorDots';
import Icon from '../ui/Icon';
import Price from '../ui/Price';
import SizeSheet from '../pdp/SizeSheet';
import Placeholder from '../ui/Placeholder';
import { useWishlist } from '../../hooks/useWishlist';
import { useCart } from '../../context/CartContext';
import { paths } from '../../lib/productPaths';
import { fetchProductDetail, useShell } from '../../lib/catalog';
import defaultPlaceholder from '../../assets/product-placeholder.svg';

/**
 * Product card v2 (§4.4): rounded tile, second image on hover, badge, wishlist
 * heart, colour dots and circular quick-add button. Existing props/behaviour
 * are preserved for Shop/PDP grids.
 */
export default function ProductCard({ product, className = '', showWishlist = true }) {
  const {
    slug, name, price, oldPrice, colors = [], isNew, images = [], image2,
    colorImages = new Map(), priceFrom, soldOut, badge,
  } = product;

  const [activeColor, setActiveColor] = useState(null);
  const [sheetProduct, setSheetProduct] = useState(null);
  const [adding, setAdding] = useState(false);
  const { has, toggle } = useWishlist();
  const { addItem, openDrawer } = useCart();
  const { shell } = useShell();
  const wished = has(product.id);
  const placeholderUrl = shell?.productPlaceholder?.image?.url || defaultPlaceholder;

  const colorList = (Array.isArray(colors) ? colors : []).map((color) => ({
    ...color,
    url: color?.image?.url ?? colorImages.get(color?.name) ?? null,
  }));
  const firstColorName = colorList[0]?.name ?? null;
  const selected = activeColor
    ? colorList.find((color) => color.name === activeColor)
    : colorList[0];
  const tileImage = selected?.url ?? images[0] ?? placeholderUrl;
  const productPath = paths.product(slug);
  const showFromPrice = priceFrom && priceFrom !== price;
  const badgeLabel = soldOut ? { label: 'Sold out', tone: 'sold' } : badge;

  const quickAdd = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (soldOut || adding || !slug) return;
    setAdding(true);
    try {
      const detail = await fetchProductDetail(slug);
      const purchasable = (detail?.variants ?? []).filter(
        (variant) => variant.active !== false && (variant.trackStock === false || variant.stock > 0),
      );
      if (purchasable.length === 1) {
        const variant = purchasable[0];
        addItem({
          productId: detail.id,
          slug: detail.slug,
          variantId: variant.id,
          name: detail.name,
          price: variant.price ?? detail.price,
          color: variant.colorName ?? null,
          size: variant.size ?? null,
          qty: 1,
          image: detail.images?.[0] ?? tileImage,
          isNew: Boolean(detail.isNew),
          print: { enabled: false, placement: null, fileName: null },
          maxQty: 10,
          kind: 'product',
        });
        openDrawer();
      } else {
        setSheetProduct(detail ?? product);
      }
    } catch {
      // A card whose detail cannot load still lets the shopper open the PDP.
      if (productPath) window.location.assign(productPath);
    } finally {
      setAdding(false);
    }
  };

  const tile = (
    <div className="relative aspect-[1/1.05] overflow-hidden rounded-card bg-card">
      <div className="absolute inset-0 p-[8%]">
        <Placeholder
          ratio="h-full w-full"
          label=""
          src={tileImage}
          alt={name}
          fit="contain"
          className={`h-full w-full ${soldOut ? 'opacity-60' : ''}`}
        />
      </div>
      {image2?.url && (
        <img
          src={image2.url}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-[8%] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
      )}
      {badgeLabel?.label && (
        <div className="absolute left-3 top-3">
          <Badge tone={badgeLabel.tone}>{badgeLabel.label}</Badge>
        </div>
      )}
    </div>
  );

  const details = (
    <div className="mt-3">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink md:text-[14px]">
          {name}
        </h3>
        <span className="shrink-0 text-[13px] font-medium tabular-nums text-ink md:text-[14px]">
          <Price amount={price} />
        </span>
      </div>
      {showFromPrice && (
        <p className="mt-0.5 text-[11px] text-graphite">FROM <Price amount={priceFrom} /></p>
      )}
      {oldPrice && (
        <p className="mt-0.5 text-[12px] text-graphite line-through"><Price amount={oldPrice} /></p>
      )}
      <div className="mt-2 flex items-center justify-between gap-2">
        <ColorDots
          colors={colorList.map((color) => ({ name: color.name, hex: color.hex }))}
          selectedColor={activeColor ?? firstColorName}
          size={9}
          maxVisible={4}
          onSelect={(color) => setActiveColor(color)}
        />
        <button
          type="button"
          onClick={quickAdd}
          disabled={soldOut || adding}
          aria-label={soldOut ? `${name} is sold out` : `Add ${name} to bag`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill border border-ink text-ink transition-colors hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:border-stone disabled:text-stone"
        >
          <Icon name="bag" size={15} />
        </button>
      </div>
    </div>
  );

  return (
    <div className={`group relative ${className}`}>
      {productPath ? (
        <Link
          to={`${productPath}${selected?.name ? `?color=${encodeURIComponent(selected.name)}` : ''}`}
          className="block"
          aria-label={`View ${name}`}
          onMouseLeave={() => setActiveColor(null)}
        >
          {tile}
          {details}
        </Link>
      ) : (
        <div className="block" aria-hidden="true">
          {tile}
          {details}
        </div>
      )}

      {showWishlist && (
        <button
          type="button"
          onClick={(event) => { event.preventDefault(); event.stopPropagation(); toggle(product); }}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-pill bg-white/90 transition-colors hover:bg-paper ${wished ? 'text-heart' : 'text-ink'}`}
        >
          <Icon name="heart" size={17} className={wished ? '[&_svg]:fill-current' : ''} />
        </button>
      )}

      <SizeSheet
        open={Boolean(sheetProduct)}
        product={sheetProduct}
        onClose={() => setSheetProduct(null)}
        onAdded={openDrawer}
      />
    </div>
  );
}
