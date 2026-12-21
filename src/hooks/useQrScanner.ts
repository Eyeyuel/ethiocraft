import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildVerifyPath, normalizeCode, parseQrPayload } from '@/lib/verify';

export type CameraStatus = 'idle' | 'starting' | 'scanning' | 'permission_denied' | 'error';

export function useQrScanner(containerId: string) {
  const navigate = useNavigate();
  const scannerRef = useRef<{
    stop: () => Promise<void>;
    clear: () => void;
    isScanning?: boolean;
  } | null>(null);
  const [cameraStatus, setCameraStatus] = useState<CameraStatus>('idle');
  const [isDecodingFile, setIsDecodingFile] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const handleDecodedText = useCallback(
    (rawText: string) => {
      const { code, sig } = parseQrPayload(rawText);
      const normalized = normalizeCode(code || rawText);
      navigate(buildVerifyPath(normalized, sig));
    },
    [navigate],
  );

  const stopCamera = useCallback(async () => {
    const instance = scannerRef.current;
    scannerRef.current = null;
    if (instance) {
      try {
        if (instance.isScanning) {
          await instance.stop();
        }
      } catch {
        // Ignore stop race conditions
      }
      try {
        instance.clear();
      } catch {
        // Ignore DOM cleanup errors
      }
    }
    setCameraStatus((prev) =>
      prev === 'permission_denied' || prev === 'error' ? prev : 'idle',
    );
  }, []);

  const startCamera = useCallback(async () => {
    setCameraStatus('starting');

    const isInsecureHttp =
      typeof window !== 'undefined' &&
      !window.isSecureContext &&
      window.location.hostname !== 'localhost' &&
      window.location.hostname !== '127.0.0.1';

    if (isInsecureHttp || !navigator.mediaDevices?.getUserMedia) {
      setCameraStatus('permission_denied');
      return;
    }

    try {
      const { Html5Qrcode } = await import('html5-qrcode');
      await stopCamera();
      const instance = new Html5Qrcode(containerId);
      scannerRef.current = instance;

      await instance.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
          void stopCamera();
          handleDecodedText(decodedText);
        },
        () => {
          // Ignore per-frame decode misses
        },
      );

      if (scannerRef.current === instance) {
        setCameraStatus('scanning');
      } else {
        await instance.stop().catch(() => {});
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
      if (msg.includes('permission') || msg.includes('denied') || msg.includes('notallowed')) {
        setCameraStatus('permission_denied');
      } else {
        setCameraStatus('error');
      }
    }
  }, [containerId, handleDecodedText, stopCamera]);

  const decodeFile = useCallback(
    async (file: File, errorMessage: string) => {
      setFileError(null);
      setIsDecodingFile(true);
      const tempId = `${containerId}-file-decoder`;
      let tempEl = document.getElementById(tempId);
      let created = false;
      if (!tempEl) {
        tempEl = document.createElement('div');
        tempEl.id = tempId;
        tempEl.style.display = 'none';
        document.body.appendChild(tempEl);
        created = true;
      }

      try {
        const { Html5Qrcode } = await import('html5-qrcode');
        const decoder = new Html5Qrcode(tempId);
        const decodedText = await decoder.scanFile(file, false);
        decoder.clear();
        handleDecodedText(decodedText);
      } catch {
        setFileError(errorMessage);
      } finally {
        if (created && tempEl.parentNode) {
          tempEl.parentNode.removeChild(tempEl);
        }
        setIsDecodingFile(false);
      }
    },
    [containerId, handleDecodedText],
  );

  useEffect(() => {
    return () => {
      void stopCamera();
    };
  }, [stopCamera]);

  return {
    cameraStatus,
    isDecodingFile,
    fileError,
    setFileError,
    startCamera,
    stopCamera,
    decodeFile,
  };
}
