import { AlertTriangle, Camera, CameraOff, ScanLine } from 'lucide-react';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import type { CameraStatus } from '@/hooks/useQrScanner';
import { useLanguage } from '@/i18n/LanguageContext';

export interface CameraScannerPanelProps {
  readonly containerId: string;
  readonly status: CameraStatus;
  readonly onStart: () => void;
  readonly onStop: () => void;
}

export function CameraScannerPanel({
  containerId,
  status,
  onStart,
  onStop,
}: CameraScannerPanelProps) {
  const { t } = useLanguage();
  const isActive = status === 'scanning' || status === 'starting';

  return (
    <div className="flex flex-col gap-4">
      <div className="dark relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-[var(--radius-lg)] bg-bg text-ink">
        <div id={containerId} className="h-full w-full [&_video]:h-full [&_video]:w-full [&_video]:object-cover" />

        {!isActive && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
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
              <span
                aria-hidden="true"
                className="animate-scan-sweep absolute left-4 right-4 top-4 h-0.5 rounded-full bg-primary shadow-[0_0_12px_2px_var(--primary)]"
              />
              <ScanLine className="h-10 w-10 text-ink/90" aria-hidden="true" />
              <p className="mt-3 max-w-[200px] text-center text-xs font-semibold text-ink/90">
                {t.verify.cameraHint}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-ink-muted">
          {status === 'scanning' ? t.verify.cameraActive : t.verify.cameraHint}
        </span>
        {isActive ? (
          <Button variant="secondary" onClick={onStop}>
            <CameraOff className="h-4 w-4" aria-hidden="true" />
            <span>{t.verify.stopCamera}</span>
          </Button>
        ) : (
          <Button onClick={onStart}>
            <Camera className="h-4 w-4" aria-hidden="true" />
            <span>{t.verify.startCamera}</span>
          </Button>
        )}
      </div>

      {(status === 'permission_denied' || status === 'error') && (
        <Banner
          variant="warning"
          role="alert"
          icon={<AlertTriangle className="h-4 w-4" aria-hidden="true" />}
          title={t.verify.cameraDeniedTitle}
        >
          {status === 'permission_denied'
            ? t.verify.cameraDeniedBody
            : t.verify.cameraError}
        </Banner>
      )}
    </div>
  );
}
