import { useShell } from '../../../lib/catalog';
import { DEFAULT_FOOTER_V2 } from '../../../data/defaults';
import FooterNewsletter from './FooterNewsletter';
import FooterColumns from './FooterColumns';
import FooterMeta from './FooterMeta';
import FooterWordmark from './FooterWordmark';

/** Editorial black footer (spec §2): newsletter + meta left, columns right, giant wordmark bottom. */
export default function Footer() {
  const { shell } = useShell();
  const footer = { ...DEFAULT_FOOTER_V2, ...(shell?.footer ?? {}) };
  const categories = shell?.categories ?? [];
  const currency = shell?.currency?.code || 'KES';

  return (
    <footer className="overflow-hidden bg-ink text-white print:hidden on-dark" role="contentinfo">
      <div className="mx-auto max-w-[1920px] px-5 pt-12 md:px-8 md:pt-14 lg:px-10 lg:pt-16">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
          {/* Left: newsletter on top, meta pinned to the bottom on desktop */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:min-h-[300px]">
            <FooterNewsletter config={footer.newsletter} />
            <div className="mt-10 lg:mt-16">
              <FooterMeta footer={footer} currency={currency} />
            </div>
          </div>

          {/* Right: CMS link columns */}
          <div className="mt-10 md:mt-12 lg:col-start-7 lg:col-span-6 lg:mt-0">
            <FooterColumns columns={footer.columns} categories={categories} />
          </div>
        </div>
      </div>

      {/* Giant cropped wordmark — outside the padded container so it spans the
          full viewport width at every screen size. No bottom padding. */}
      <div className="mt-12 md:mt-16 lg:mt-20">
        <FooterWordmark wordmark={footer.wordmark} />
      </div>
    </footer>
  );
}
