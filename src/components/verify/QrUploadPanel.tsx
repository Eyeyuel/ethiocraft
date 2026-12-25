import { AlertCircle, Upload } from 'lucide-react';
import { useRef, useState, type DragEvent } from 'react';
import { WovenThreadBar } from '@/components/TibebLoader';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface QrUploadPanelProps {
  readonly isDecoding: boolean;
  readonly error: string | null;
  readonly onSelectFile: (file: File) => void;
}

export function QrUploadPanel({
  isDecoding,
  error,
  onSelectFile,
}: QrUploadPanelProps) {
  const { t } = useLanguage();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) onSelectFile(file);
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center gap-3 rounded-[var(--radius-md)] border-2 border-dashed px-6 py-10 text-center transition-colors',
          isDragging
            ? 'border-primary bg-accent-soft/40'
            : 'border-border bg-surface-muted/60',
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-primary">
          <Upload className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">
            {isDecoding ? t.verify.uploadDecoding : t.verify.uploadTitle}
          </p>
          <p className="mt-1 text-xs text-ink-muted">{t.verify.uploadHint}</p>
        </div>

        {isDecoding && <WovenThreadBar className="max-w-xs" />}

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onSelectFile(file);
            e.target.value = '';
          }}
        />

        <Button
          variant="secondary"
          disabled={isDecoding}
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>{t.verify.uploadButton}</span>
        </Button>
      </div>

      {error && (
        <Banner
          variant="danger"
          role="alert"
          icon={<AlertCircle className="h-4 w-4" aria-hidden="true" />}
        >
          {error}
        </Banner>
      )}
    </div>
  );
}
