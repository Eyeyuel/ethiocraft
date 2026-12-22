import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'ethiocraft-scan-history';

export interface ScanRecord {
  readonly scanCount: number;
  readonly lastScannedAt: string;
  readonly claimed: boolean;
  readonly claimedAt?: string;
}

type ScanHistoryMap = Record<string, ScanRecord>;

interface ScanHistoryContextValue {
  getRecord: (certificateId: string) => ScanRecord;
  recordScan: (certificateId: string) => ScanRecord;
  claimCertificate: (certificateId: string) => void;
  resetCertificate: (certificateId: string) => void;
}

const DEFAULT_RECORD: ScanRecord = {
  scanCount: 0,
  lastScannedAt: '',
  claimed: false,
};

const ScanHistoryContext = createContext<ScanHistoryContextValue | null>(null);

function loadInitialHistory(): ScanHistoryMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== 'object' || parsed === null) return {};
    return parsed as ScanHistoryMap;
  } catch {
    return {};
  }
}

export interface ScanHistoryProviderProps {
  readonly children: ReactNode;
}

export function ScanHistoryProvider({ children }: ScanHistoryProviderProps) {
  const [history, setHistory] = useState<ScanHistoryMap>(loadInitialHistory);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage write errors
    }
  }, [history]);

  const getRecord = useCallback(
    (certificateId: string): ScanRecord => history[certificateId] ?? DEFAULT_RECORD,
    [history],
  );

  const recordScan = useCallback((certificateId: string): ScanRecord => {
    const now = new Date().toISOString();
    let updated: ScanRecord = { scanCount: 1, lastScannedAt: now, claimed: false };
    setHistory((prev) => {
      const existing = prev[certificateId];
      updated = {
        scanCount: (existing?.scanCount ?? 0) + 1,
        lastScannedAt: now,
        claimed: existing?.claimed ?? false,
        claimedAt: existing?.claimedAt,
      };
      return { ...prev, [certificateId]: updated };
    });
    return updated;
  }, []);

  const claimCertificate = useCallback((certificateId: string) => {
    const now = new Date().toISOString();
    setHistory((prev) => {
      const existing = prev[certificateId];
      return {
        ...prev,
        [certificateId]: {
          scanCount: Math.max(1, existing?.scanCount ?? 1),
          lastScannedAt: existing?.lastScannedAt || now,
          claimed: true,
          claimedAt: now,
        },
      };
    });
  }, []);

  const resetCertificate = useCallback((certificateId: string) => {
    setHistory((prev) => {
      const next = { ...prev };
      delete next[certificateId];
      return next;
    });
  }, []);

  const value = useMemo<ScanHistoryContextValue>(
    () => ({ getRecord, recordScan, claimCertificate, resetCertificate }),
    [getRecord, recordScan, claimCertificate, resetCertificate],
  );

  return (
    <ScanHistoryContext.Provider value={value}>{children}</ScanHistoryContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useScanHistory() {
  const context = useContext(ScanHistoryContext);
  if (!context) {
    throw new Error('useScanHistory must be used within a ScanHistoryProvider');
  }
  return context;
}
