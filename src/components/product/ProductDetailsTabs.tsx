import { MapPin, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { useLanguage } from '@/i18n/LanguageContext';
import { getSellerSlugForProduct, localizeProduct } from '@/lib/catalog';
import type { Certificate, Product } from '@/types/manifest';

export interface ProductDetailsTabsProps {
  readonly product: Product;
  readonly certificate?: Certificate;
}

export function ProductDetailsTabs({ product, certificate }: ProductDetailsTabsProps) {
  const { lang, t } = useLanguage();
  const copy = localizeProduct(product, lang);
  const sellerSlug = getSellerSlugForProduct(product);
  const [tab, setTab] = useState('story');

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
    <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-8">
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="story">{t.product.tabStory}</TabsTrigger>
          <TabsTrigger value="specs">{t.product.tabSpecs}</TabsTrigger>
        </TabsList>

        <TabsContent value="story">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <p className="max-w-prose text-sm leading-[24px] text-ink-muted sm:text-base sm:leading-[26px] lg:col-span-2">
              {copy.artisanStory}
            </p>
            <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-border bg-surface-muted p-4">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-ink-muted">
                    {t.product.originHeading}
                  </div>
                  <div className="text-sm font-semibold text-ink">{copy.originRegion}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 border-t border-border pt-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-ink-muted">
                    {t.product.cooperativeHeading}
                  </div>
                  <div className="text-sm font-semibold text-ink">
                    {sellerSlug ? (
                      <Link
                        to={`/sellers/${sellerSlug}`}
                        className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        {copy.artisanGroup}
                      </Link>
                    ) : (
                      copy.artisanGroup
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="specs">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specRows.map(([label, value, isMono]) => (
              <div
                key={label}
                className="rounded-[var(--radius-sm)] border border-border bg-surface-muted p-4"
              >
                <dt className="text-xs font-semibold text-ink-muted">{label}</dt>
                <dd
                  className={
                    isMono
                      ? 'mt-1 font-mono text-sm font-medium text-ink'
                      : 'mt-1 text-sm font-medium text-ink'
                  }
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </TabsContent>
      </Tabs>
    </section>
  );
}
