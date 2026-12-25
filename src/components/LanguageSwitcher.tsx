import { motion } from 'motion/react';
import { useLanguage, type Language } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface LanguageSwitcherProps {
  /** Unique layoutId prefix if multiple switchers mount at once. */
  readonly layoutId?: string;
  readonly className?: string;
}

const OPTIONS: ReadonlyArray<{ readonly code: Language; readonly label: string; readonly aria: string }> = [
  { code: 'en', label: 'EN', aria: 'English' },
  { code: 'am', label: 'አማ', aria: 'አማርኛ (Amharic)' },
];

/**
 * Option A Segmented Sliding Pill (EN | አማ) synced with Stitch (node_17587339098268172992).
 * Keeps both scripts visible on desktop and mobile with an elevated sliding active thumb.
 */
export function LanguageSwitcher({
  layoutId = 'header-lang-pill',
  className,
}: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.lang.label}
      className={cn(
        'inline-flex h-8 shrink-0 items-center rounded-full border border-border bg-surface-muted p-[3px] sm:h-9',
        className,
      )}
    >
      {OPTIONS.map((option) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-label={option.aria}
            aria-pressed={active}
            onClick={() => setLang(option.code)}
            className={cn(
              'relative inline-flex h-full cursor-pointer items-center justify-center rounded-full px-2.5 text-xs font-semibold leading-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-3',
              active ? 'text-ink' : 'text-ink-muted hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 520, damping: 36 }}
                className="absolute inset-0 rounded-full bg-surface shadow-xs"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
