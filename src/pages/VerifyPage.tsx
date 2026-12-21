import { Camera, KeyRound, Lock, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { CameraScannerPanel } from '@/components/verify/CameraScannerPanel';
import { DemoPresetsRow } from '@/components/verify/DemoPresetsRow';
import { ManualLookupPanel } from '@/components/verify/ManualLookupPanel';
import { QrUploadPanel } from '@/components/verify/QrUploadPanel';
import { useQrScanner } from '@/hooks/useQrScanner';
import { useLanguage } from '@/i18n/LanguageContext';

const SCANNER_CONTAINER_ID = 'ethiocraft-qr-reader';

export interface VerifyPageProps {
  readonly className?: string;
}

export function VerifyPage({ className }: VerifyPageProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('camera');
  const {
    cameraStatus,
    isDecodingFile,
    fileError,
    setFileError,
    startCamera,
    stopCamera,
    decodeFile,
  } = useQrScanner(SCANNER_CONTAINER_ID);

  const handleTabChange = (nextTab: string) => {
    setActiveTab(nextTab);
    setFileError(null);
    if (nextTab !== 'camera') {
      void stopCamera();
    }
  };

  return (
    <div className={className}>
      <section className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <h1 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-ink sm:text-[40px] sm:leading-[46px]">
            {t.verify.title}
          </h1>
          <p className="max-w-xl text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
            {t.verify.subtitle}
          </p>
          <Badge variant="demo">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.verify.privacyPill}</span>
          </Badge>
        </motion.header>

        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-6">
          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList className="w-full justify-start sm:justify-center">
              <TabsTrigger value="camera" className="flex-1 sm:flex-initial">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>{t.verify.tabCamera}</span>
              </TabsTrigger>
              <TabsTrigger value="upload" className="flex-1 sm:flex-initial">
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>{t.verify.tabUpload}</span>
              </TabsTrigger>
              <TabsTrigger value="manual" className="flex-1 sm:flex-initial">
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                <span>{t.verify.tabManual}</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="camera">
              <CameraScannerPanel
                containerId={SCANNER_CONTAINER_ID}
                status={cameraStatus}
                onStart={() => void startCamera()}
                onStop={() => void stopCamera()}
              />
            </TabsContent>

            <TabsContent value="upload">
              <QrUploadPanel
                isDecoding={isDecodingFile}
                error={fileError}
                onSelectFile={(file) => void decodeFile(file, t.verify.uploadError)}
              />
            </TabsContent>

            <TabsContent value="manual">
              <ManualLookupPanel />
            </TabsContent>
          </Tabs>
        </div>

        <DemoPresetsRow />
      </section>
    </div>
  );
}
