import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  ShieldX,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';
import type { VerificationOutcome } from '@/types/manifest';

export interface PassportStatusBannerProps {
  readonly outcome: VerificationOutcome;
  readonly normalizedCode: string;
}

export function PassportStatusBanner({
  outcome,
  normalizedCode,
}: PassportStatusBannerProps) {
  const { t } = useLanguage();

  const configMap = {
    verified: {
      title: t.passport.outcomes.verifiedTitle,
      body: t.passport.outcomes.verifiedBody,
      wrapper: 'border-b border-border bg-verified-soft text-on-verified-soft',
      iconBg: 'bg-verified text-on-verified',
      pill: 'bg-verified text-on-verified',
      pillLabel: 'VERIFIED',
      icon: ShieldCheck,
    },
    verified_no_sig: {
      title: t.passport.outcomes.manualTitle,
      body: t.passport.outcomes.manualBody,
      wrapper: 'border-b border-border bg-accent-soft text-on-accent-soft',
      iconBg: 'bg-accent text-on-accent',
      pill: 'bg-accent text-on-accent',
      pillLabel: 'MANUAL',
      icon: AlertTriangle,
    },
    mismatch: {
      title: t.passport.outcomes.mismatchTitle,
      body: t.passport.outcomes.mismatchBody,
      wrapper: 'border-b border-border bg-danger-soft text-on-danger-soft',
      iconBg: 'bg-danger text-on-danger',
      pill: 'bg-danger text-on-danger',
      pillLabel: 'MISMATCH',
      icon: ShieldX,
    },
    unknown: {
      title: t.passport.outcomes.unknownTitle,
      body: t.passport.outcomes.unknownBody,
      wrapper: 'border-b border-border bg-danger-soft text-on-danger-soft',
      iconBg: 'bg-danger text-on-danger',
      pill: 'bg-danger text-on-danger',
      pillLabel: 'UNKNOWN',
      icon: HelpCircle,
    },
    invalid_format: {
      title: t.passport.outcomes.invalidTitle,
      body: t.passport.outcomes.invalidBody,
      wrapper: 'border-b border-border bg-danger-soft text-on-danger-soft',
      iconBg: 'bg-danger text-on-danger',
      pill: 'bg-danger text-on-danger',
      pillLabel: 'INVALID',
      icon: ShieldX,
    },
  } as const;

  const cfg = configMap[outcome];
  const Icon = cfg.icon;

  return (
    <div
      role="status"
      className={cn(
        'flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6',
        cfg.wrapper,
      )}
    >
      <div className="flex items-start gap-4">
        <motion.div
          initial={
            outcome === 'verified'
              ? { scale: 0.65, opacity: 0, rotate: -10 }
              : { scale: 0.85, opacity: 0 }
          }
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={
            outcome === 'verified'
              ? { type: 'spring', stiffness: 360, damping: 20 }
              : { duration: 0.25, ease: [0.2, 0, 0, 1] }
          }
          className={cn(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-full',
            cfg.iconBg,
          )}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </motion.div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-semibold leading-[30px]">
              {cfg.title}
            </h1>
            {normalizedCode && (
              <span className="font-mono text-xs font-medium opacity-80 tabular-nums">
                ({normalizedCode})
              </span>
            )}
          </div>
          <p className="mt-1 max-w-2xl text-sm leading-[22px] opacity-90">{cfg.body}</p>
        </div>
      </div>

      <span
        className={cn(
          'inline-flex shrink-0 self-start items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold sm:self-center',
          cfg.pill,
        )}
      >
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{cfg.pillLabel}</span>
      </span>
    </div>
  );
}
