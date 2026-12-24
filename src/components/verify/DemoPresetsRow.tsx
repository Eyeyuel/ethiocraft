import { CheckCircle2, HelpCircle, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { getCertificateById } from '@/lib/catalog';
import { buildVerifyPath, getShortHash } from '@/lib/verify';
import { cn } from '@/lib/utils';

export interface DemoPresetsRowProps {
  readonly className?: string;
}

export function DemoPresetsRow({ className }: DemoPresetsRowProps) {
  const { t } = useLanguage();
  const sampleCert = getCertificateById('CERT-ETTE-0001');
  const validSig = sampleCert ? getShortHash(sampleCert.payloadSha256) : undefined;

  const presets = [
    {
      to: buildVerifyPath('CERT-ETTE-0001', validSig),
      label: `CERT-ETTE-0001 (${t.qrCards.validBadge})`,
      icon: CheckCircle2,
      pillClass: 'bg-verified-soft text-on-verified-soft',
    },
    {
      to: buildVerifyPath('CERT-ETTE-0001', '000000000000'),
      label: t.verify.presetTamperedTitle,
      icon: ShieldAlert,
      pillClass: 'bg-danger-soft text-on-danger-soft',
    },
    {
      to: buildVerifyPath('FAKE-9999'),
      label: t.verify.presetUnknownTitle,
      icon: HelpCircle,
      pillClass: 'bg-surface-muted text-ink-muted',
    },
  ];

  return (
    <section className={cn('flex flex-col gap-2.5', className)}>
      <h2 className="text-xs font-semibold text-ink-muted">
        {t.verify.presetsHeading}
      </h2>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {presets.map((preset) => {
          const Icon = preset.icon;
          return (
            <Link
              key={preset.label}
              to={preset.to}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                preset.pillClass,
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{preset.label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
