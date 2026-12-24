import { Camera, KeyRound, Lock, ScanLine, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { CameraScannerPanel } from '@/components/verify/CameraScannerPanel';
import { DemoPresetsRow } from '@/components/verify/DemoPresetsRow';
import { ManualLookupPanel } from '@/components/verify/ManualLookupPanel';
import { QrUploadPanel } from '@/components/verify/QrUploadPanel';
import { useQrScanner } from '@/hooks/useQrScanner';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

const SCANNER_CONTAINER_ID = 'ethiocraft-qr-reader';

export interface VerifyPageProps {
  readonly className?: string;
}

type VerifyMode = 'camera' | 'upload' | 'manual';

export function VerifyPage({ className }: VerifyPageProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<VerifyMode>('camera');
  const {
    cameraStatus,
    isDecodingFile,
    fileError,
    setFileError,
    startCamera,
    stopCamera,
    decodeFile,
  } = useQrScanner(SCANNER_CONTAINER_ID);

  const handleTabChange = (nextTab: VerifyMode) => {
    setActiveTab(nextTab);
    setFileError(null);
    if (nextTab !== 'camera') {
      void stopCamera();
    }
  };

  const modes: Array<{ key: VerifyMode; label: string; icon: typeof Camera }> = [
    { key: 'camera', label: t.verify.tabCamera, icon: Camera },
    { key: 'upload', label: t.verify.tabUpload, icon: Upload },
    { key: 'manual', label: t.verify.tabManual, icon: KeyRound },
  ];

  return (
    <div className={className}>
      <section className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left 5 Cols: Calm Editorial Guidance & Underline Mode Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-6 lg:col-span-5"
        >
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-xs font-medium uppercase tracking-wide text-primary">
              ETTE STATIC SHA-256 VERIFIER
            </span>
            <h1 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-ink sm:text-[42px] sm:leading-[48px] md:text-[48px] md:leading-[54px] md:tracking-[-0.75px]">
              {t.verify.title}
            </h1>
            <p className="max-w-lg text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
              {t.verify.subtitle}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
              <Lock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{t.verify.privacyPill}</span>
            </p>
          </div>

          {/* Underline Mode Switcher */}
          <div
            role="tablist"
            aria-label={t.verify.title}
            className="flex items-center gap-6 overflow-x-auto border-b border-border"
          >
            {modes.map((mode) => {
              const Icon = mode.icon;
              const active = activeTab === mode.key;
              return (
                <button
                  key={mode.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabChange(mode.key)}
                  className={cn(
                    'inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 pb-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    active
                      ? 'border-primary text-primary'
                      : 'border-transparent text-ink-muted hover:text-ink',
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* Manual Lookup Always Easily Reachable */}
          {activeTab === 'manual' ? (
            <ManualLookupPanel />
          ) : (
            <p className="text-xs leading-[18px] text-ink-muted">
              {activeTab === 'camera'
                ? t.verify.cameraHint
                : t.verify.uploadHint}
            </p>
          )}

          {/* Understated Horizontal Demo Test Presets */}
          <DemoPresetsRow className="border-t border-border pt-5" />
        </motion.div>

        {/* Right 7 Cols: Modern Frameless Viewfinder / Interactive Stage */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col items-center justify-center lg:col-span-7"
        >
          {activeTab === 'camera' && (
            <div className="w-full max-w-2xl">
              <CameraScannerPanel
                containerId={SCANNER_CONTAINER_ID}
                status={cameraStatus}
                onStart={() => void startCamera()}
                onStop={() => void stopCamera()}
              />
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="w-full max-w-2xl rounded-[var(--radius-lg)] border border-border bg-surface p-6">
              <QrUploadPanel
                isDecoding={isDecodingFile}
                error={fileError}
                onSelectFile={(file) => void decodeFile(file, t.verify.uploadError)}
              />
            </div>
          )}

          {activeTab === 'manual' && (
            <div className="dark relative flex aspect-[4/3] w-full max-w-xl items-center justify-center overflow-hidden rounded-[var(--radius-lg)] bg-bg text-ink">
              <img
                src="/images/craft_shemma_shawl.jpg"
                alt={t.hero.imageAlt}
                className="absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div className="relative z-10 flex h-56 w-56 flex-col items-center justify-center sm:h-64 sm:w-64">
                <span className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-primary" />
                <span className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-primary" />
                <span className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-primary" />
                <span className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-primary" />
                <ScanLine className="h-10 w-10 text-ink/90" aria-hidden="true" />
                <span className="mt-3 px-4 text-center text-xs font-semibold text-ink/90">
                  {t.verify.cameraHint}
                </span>
              </div>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
}
