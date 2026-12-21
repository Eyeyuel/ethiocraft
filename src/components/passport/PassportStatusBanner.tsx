import {
  AlertTriangle,
  FlaskConical,
  HelpCircle,
  ShieldCheck,
  ShieldX,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/Badge';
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
      wrapper: 'border-verified/30 bg-verified-soft text-on-verified-soft',
      icon: ShieldCheck,
    },
    verified_no_sig: {
      title: t.passport.outcomes.manualTitle,
      body: t.passport.outcomes.manualBody,
      wrapper: 'border-accent/40 bg-accent-soft text-on-accent-soft',
      icon: AlertTriangle,
    },
    mismatch: {
      title: t.passport.outcomes.mismatchTitle,
      body: t.passport.outcomes.mismatchBody,
      wrapper: 'border-danger/40 bg-danger-soft text-on-danger-soft',
      icon: ShieldX,
    },
    unknown: {
      title: t.passport.outcomes.unknownTitle,
      body: t.passport.outcomes.unknownBody,
      wrapper: 'border-danger/30 bg-danger-soft text-on-danger-soft',
      icon: HelpCircle,
    },
    invalid_format: {
      title: t.passport.outcomes.invalidTitle,
      body: t.passport.outcomes.invalidBody,
      wrapper: 'border-danger/30 bg-danger-soft text-on-danger-soft',
      icon: ShieldX,
    },
  } as const;

  const cfg = configMap[outcome];
  const Icon = cfg.icon;

  return (
    <div
      role="status"
      className={cn(
        'flex flex-col gap-3 rounded-[var(--radius-lg)] border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6',
        cfg.wrapper,
      )}
    >
      <div className="flex items-start gap-3.5">
        <motion.div
          initial={outcome === 'verified' ? { scale: 0.6, opacity: 0 } : { opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={
            outcome === 'verified'
              ? { type: 'spring', stiffness: 360, damping: 20 }
              : { duration: 0.2 }
          }
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current/25 bg-surface/80"
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </motion.div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-semibold leading-[30px] sm:text-[28px]">
              {cfg.title}
            </h1>
            {normalizedCode && (
              <span className="rounded-[var(--radius-sm)] border border-current/20 bg-surface/70 px-2 py-0.5 font-mono text-xs font-medium tabular-nums">
                {normalizedCode}
              </span>
            )}
          </div>
          <p className="mt-1 max-w-2xl text-sm leading-[22px] opacity-90">{cfg.body}</p>
        </div>
      </div>

      <Badge variant="demo" className="self-start sm:self-center">
        <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.demoBanner.label}</span>
      </Badge>
    </div>
  );
}
