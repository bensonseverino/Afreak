import { useLayoutEffect, useRef, useState } from 'react';

const FS = 200;
const CAP = 0.727 * FS;

/**
 * Giant footer wordmark (spec §4). Text is measured after Inter loads and the
 * SVG viewBox is scaled to the container width, so it never overflows or
 * shifts. The bottom `crop` fraction is clipped by the viewBox.
 */
export default function FooterWordmark({ wordmark = {} }) {
  const { text = 'Afreak', crop = 0.16, source = 'text', image } = wordmark;
  // Display the brand wordmark in capitals; the CMS value is left untouched so
  // toggling back to mixed case later is just a content change.
  const label = String(text || 'Afreak').toUpperCase();
  const ref = useRef(null);
  const [box, setBox] = useState({ x: 0, w: FS * label.length * 0.72 });

  useLayoutEffect(() => {
    if (source !== 'text') return undefined;
    let live = true;
    (async () => {
      try {
        await document.fonts?.load?.(`700 ${FS}px Inter`);
        await document.fonts?.ready;
      } catch {
        /* measurement still works with the fallback font */
      }
      if (!live || !ref.current) return;
      const bounds = ref.current.getBBox();
      if (bounds.width > 0) setBox({ x: bounds.x - FS * 0.02, w: bounds.width + FS * 0.02 });
    })();
    return () => { live = false; };
  }, [label, source]);

  const amount = Math.min(0.3, Math.max(0, Number(crop) || 0));

  if (source === 'image' && image?.url) {
    return (
      <div
        className="overflow-hidden"
        style={{ aspectRatio: `${image.width || 1200} / ${(image.height || 340) * (1 - amount)}` }}
      >
        <img
          src={image.url}
          alt=""
          aria-hidden="true"
          width={image.width || undefined}
          height={image.height || undefined}
          loading="lazy"
          decoding="async"
          className="block select-none"
          style={{ width: '100%', height: 'auto' }}
        />
      </div>
    );
  }

  const visibleH = CAP * (1 - amount);
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      role="presentation"
      viewBox={`${box.x} 0 ${box.w} ${visibleH}`}
      preserveAspectRatio="xMinYMin meet"
      className="block select-none text-white"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <text
        ref={ref}
        x="0"
        y={CAP}
        fill="currentColor"
        style={{ fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 700, fontSize: FS, letterSpacing: '-0.04em' }}
      >
        {label}
      </text>
    </svg>
  );
}
