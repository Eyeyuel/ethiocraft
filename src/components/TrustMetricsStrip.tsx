import { motion } from 'motion/react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface TrustMetricsStripProps {
  readonly cooperativesCount: number;
  readonly regionsCount: number;
  readonly disciplinesCount: number;
  readonly className?: string;
}

export function TrustMetricsStrip({
  cooperativesCount,
  regionsCount,
  disciplinesCount,
  className,
}: TrustMetricsStripProps) {
  const { t } = useLanguage();

  const metrics = [
    { value: String(cooperativesCount), label: t.trustMetrics.cooperatives },
    { value: String(regionsCount), label: t.trustMetrics.regions },
    { value: String(disciplinesCount), label: t.trustMetrics.disciplines },
    { value: '100%', label: t.trustMetrics.qrTagged },
  ];

  return (
    <section
      aria-label={t.trustMetrics.ariaLabel}
      className={cn(
        'border-b border-border bg-surface',
        className,
      )}
    >
      <dl className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-border px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
        {metrics.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.3,
              delay: index * 0.05,
              ease: [0.2, 0, 0, 1],
            }}
            className={cn(
              'flex flex-col items-center gap-0.5 py-5 text-center sm:py-6',
              index % 2 === 1 && 'border-l border-border lg:border-l-0',
            )}
          >
            <dt className="order-2 text-xs font-semibold text-ink-muted">
              {item.label}
            </dt>
            <dd className="order-1 font-mono text-2xl font-semibold leading-8 text-ink tabular-nums sm:text-[28px]">
              {item.value}
            </dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
