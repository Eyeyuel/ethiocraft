import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { getSellerSlugForProduct, localizeProduct } from '@/lib/catalog';
import { cn } from '@/lib/utils';
import type { Certificate, Product } from '@/types/manifest';

export interface ProductDetailsTabsProps {
  readonly product: Product;
  readonly certificate?: Certificate;
}

export function ProductDetailsTabs({ product, certificate }: ProductDetailsTabsProps) {
  const { lang, t } = useLanguage();
  const copy = localizeProduct(product, lang);
  const sellerSlug = getSellerSlugForProduct(product);
  const [tab, setTab] = useState<'story' | 'specs'>('story');

  const specRows: Array<[string, string, boolean]> = [
    ...Object.entries(copy.specs).map(
      ([k, v]): [string, string, boolean] => [k, v, false],
    ),
    [t.product.specCertificateId, product.certificateId, true],
    ...(certificate
      ? [
          [t.product.batchLabel, certificate.batchCode, true] as [string, string, boolean],
          [t.product.specRegistryStatus, certificate.status, true] as [
            string,
            string,
            boolean,
          ],
        ]
      : []),
  ];

  return (
    <section className="flex flex-col gap-4 border-t border-border pt-6">
      <div
        role="tablist"
        aria-label={t.product.tabSpecs}
        className="flex items-center gap-8 border-b border-border"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'story'}
          onClick={() => setTab('story')}
          className={cn(
            'cursor-pointer border-b-2 pb-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            tab === 'story'
              ? 'border-primary text-primary'
              : 'border-transparent text-ink-muted hover:text-ink',
          )}
        >
          {t.product.tabStory}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'specs'}
          onClick={() => setTab('specs')}
          className={cn(
            'cursor-pointer border-b-2 pb-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            tab === 'specs'
              ? 'border-primary text-primary'
              : 'border-transparent text-ink-muted hover:text-ink',
          )}
        >
          {t.product.tabSpecs}
        </button>
      </div>

      {tab === 'story' ? (
        <div className="flex flex-col gap-5">
          <p className="max-w-prose text-sm leading-[24px] text-ink sm:text-base sm:leading-[26px]">
            {copy.artisanStory}
          </p>
          <dl className="grid grid-cols-1 gap-4 border-t border-border pt-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold text-ink-muted">
                {t.product.originHeading}
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">
                {copy.originRegion}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold text-ink-muted">
                {t.product.cooperativeHeading}
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">
                {sellerSlug ? (
                  <Link
                    to={`/sellers/${sellerSlug}`}
                    className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {copy.artisanGroup} →
                  </Link>
                ) : (
                  copy.artisanGroup
                )}
              </dd>
            </div>
          </dl>
        </div>
      ) : (
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          {specRows.map(([label, value, isMono]) => (
            <div key={label} className="border-b border-border pb-3">
              <dt className="text-xs font-semibold text-ink-muted">{label}</dt>
              <dd
                className={
                  isMono
                    ? 'mt-1 font-mono text-sm font-medium text-ink tabular-nums'
                    : 'mt-1 text-sm font-medium text-ink'
                }
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
