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
      <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface-muted">
        <div id={containerId} className="h-full w-full [&_video]:h-full [&_video]:w-full [&_video]:object-cover" />

        {!isActive && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-[6px] border-l-2 border-t-2 border-primary" />
              <span className="absolute right-0 top-0 h-5 w-5 rounded-tr-[6px] border-r-2 border-t-2 border-primary" />
              <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-[6px] border-b-2 border-l-2 border-primary" />
              <span className="absolute bottom-0 right-0 h-5 w-5 rounded-br-[6px] border-b-2 border-r-2 border-primary" />
              <ScanLine className="h-8 w-8 text-primary" aria-hidden="true" />
            </div>
            <p className="max-w-xs text-sm text-ink-muted">{t.verify.cameraHint}</p>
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
