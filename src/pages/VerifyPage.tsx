import { Camera, KeyRound, Lock, Upload } from 'lucide-react';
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
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-12">
        {/* Centered Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col items-center gap-2.5 text-center"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-wide text-primary">
            ETTE STATIC SHA-256 VERIFIER
          </span>
          <h1 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-ink sm:text-[42px] sm:leading-[48px]">
            {t.verify.title}
          </h1>
          <p className="max-w-xl text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
            {t.verify.subtitle}
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
            <Lock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>{t.verify.privacyPill}</span>
          </p>
        </motion.header>

        {/* Segmented Mode Switcher Directly ABOVE the Scanner Stage */}
        <div className="flex flex-col gap-5">
          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label={t.verify.title}
              className="inline-flex w-full max-w-xl flex-wrap items-center justify-center gap-1 rounded-[var(--radius-md)] border border-border bg-surface-muted p-1 sm:w-auto sm:flex-nowrap"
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
                      'inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold transition-all duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:flex-initial',
                      active
                        ? 'bg-surface text-ink shadow-sm'
                        : 'text-ink-muted hover:text-ink',
                    )}
                  >
                    <Icon
                      className={cn('h-4 w-4 shrink-0', active && 'text-primary')}
                      aria-hidden="true"
                    />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Verification Stage Card */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-6"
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
              <QrUploadPanel
                isDecoding={isDecodingFile}
                error={fileError}
                onSelectFile={(file) => void decodeFile(file, t.verify.uploadError)}
              />
            )}

            {activeTab === 'manual' && <ManualLookupPanel />}
          </motion.div>
        </div>

        {/* Preset Test Pills Neatly Centered Below */}
        <DemoPresetsRow className="items-center border-t border-border pt-6 text-center" />
      </section>
    </div>
  );
}
