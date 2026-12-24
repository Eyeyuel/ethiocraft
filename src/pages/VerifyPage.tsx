import { Camera, KeyRound, Upload } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
        {/* Left 5 Cols: Calm Editorial Guidance & Test Presets */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-6 lg:col-span-5"
        >
          <div className="flex flex-col gap-2.5">
            <h1 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-ink sm:text-[42px] sm:leading-[48px] md:text-[48px] md:leading-[54px] md:tracking-[-0.75px]">
              {t.verify.title}
            </h1>
            <p className="max-w-lg text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
              {t.verify.subtitle}
            </p>
          </div>

          <DemoPresetsRow className="border-t border-border pt-5" />
        </motion.div>

        {/* Right 7 Cols: Mode-Switching Buttons Directly Above Frameless Viewfinder */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col items-center gap-5 lg:col-span-7"
        >
          <div
            role="tablist"
            aria-label={t.verify.title}
            className="inline-flex w-full max-w-2xl flex-wrap items-center justify-center gap-1 rounded-[var(--radius-md)] border border-border bg-surface-muted p-1 sm:w-auto sm:flex-nowrap"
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
                    'relative inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:flex-initial',
                    active ? 'text-ink' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="verify-mode-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-[var(--radius-sm)] bg-surface shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={cn('relative z-10 h-4 w-4 shrink-0', active && 'text-primary')}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>

          <div className="w-full max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
              >
                {activeTab === 'camera' && (
                  <CameraScannerPanel
                    containerId={SCANNER_CONTAINER_ID}
                    status={cameraStatus}
                    onStart={() => void startCamera()}
                    onStop={() => void stopCamera()}
                  />
                )}

                {activeTab === 'upload' && (
                  <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
                    <QrUploadPanel
                      isDecoding={isDecodingFile}
                      error={fileError}
                      onSelectFile={(file) => void decodeFile(file, t.verify.uploadError)}
                    />
                  </div>
                )}

                {activeTab === 'manual' && (
                  <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
                    <ManualLookupPanel />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
