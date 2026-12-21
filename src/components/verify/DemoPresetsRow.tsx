import { ArrowRight, CheckCircle2, HelpCircle, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { getCertificateById } from '@/lib/catalog';
import { buildVerifyPath, getShortHash } from '@/lib/verify';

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
      title: t.verify.presetValidTitle,
      desc: t.verify.presetValidDesc,
      icon: CheckCircle2,
      iconClass: 'text-verified',
    },
    {
      to: buildVerifyPath('CERT-ETTE-0001', '000000000000'),
      title: t.verify.presetTamperedTitle,
      desc: t.verify.presetTamperedDesc,
      icon: ShieldAlert,
      iconClass: 'text-danger',
    },
    {
      to: buildVerifyPath('FAKE-9999'),
      title: t.verify.presetUnknownTitle,
      desc: t.verify.presetUnknownDesc,
      icon: HelpCircle,
      iconClass: 'text-accent',
    },
  ];

  return (
    <section className={className}>
      <h2 className="mb-3 text-sm font-semibold text-ink">
        {t.verify.presetsHeading}
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {presets.map((preset) => {
          const Icon = preset.icon;
          return (
            <Link
              key={preset.title}
              to={preset.to}
              className="group flex flex-col gap-2 rounded-[var(--radius-lg)] border border-border bg-surface p-4 transition-colors duration-[120ms] hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="flex items-center justify-between gap-2">
                <Icon className={`h-5 w-5 ${preset.iconClass}`} aria-hidden="true" />
                <ArrowRight
                  className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <div className="font-display text-base font-semibold text-ink">
                {preset.title}
              </div>
              <p className="font-mono text-xs text-ink-muted">{preset.desc}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
