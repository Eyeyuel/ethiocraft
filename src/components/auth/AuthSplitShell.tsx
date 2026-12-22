import { Package, QrCode, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface AuthSplitShellProps {
  readonly mode: 'login' | 'signup';
  readonly children: ReactNode;
  readonly className?: string;
}

export function AuthSplitShell({
  mode,
  children,
  className,
}: AuthSplitShellProps) {
  const { t } = useLanguage();
  const isLogin = mode === 'login';

  return (
    <section
      className={cn(
        'mx-auto flex w-full max-w-6xl items-center px-4 py-6 sm:px-6 sm:py-12',
        className,
      )}
    >
      <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Editorial visual panel — scoped to dark tokens so overlay contrast holds in both themes */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          className={cn(
            'dark relative hidden min-h-[460px] flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] border border-border bg-bg lg:flex',
            isLogin ? 'lg:col-span-6' : 'lg:col-span-5',
          )}
        >
          <img
            src="/images/hero_artisan_loom.jpg"
            alt={t.auth.editorialAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-bg via-bg/75 to-bg/20"
          />
          <div className="relative z-10 flex flex-col gap-4 p-8 text-ink">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink">
                <QrCode className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-semibold text-ink">
                {t.brand.name}
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-balance text-ink">
              {isLogin ? t.auth.editorialLoginTitle : t.auth.editorialSignupTitle}
            </h2>
            <ul className="flex flex-col gap-2.5">
              <li className="flex items-start gap-2.5 text-sm leading-[22px] text-ink">
                <Package
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{t.auth.editorialBullet1}</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm leading-[22px] text-ink">
                <QrCode
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{t.auth.editorialBullet2}</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm leading-[22px] text-ink">
                <ShieldCheck
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-verified"
                  aria-hidden="true"
                />
                <span>{t.auth.editorialBullet3}</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.04, ease: [0.2, 0, 0, 1] }}
          className={cn(
            'flex flex-col justify-center gap-5 rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8',
            isLogin ? 'lg:col-span-6' : 'lg:col-span-7',
          )}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
