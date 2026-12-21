import { useCallback, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { isValidCodeFormat, normalizeCode } from '@/lib/verify';

export function useQuickLookup(initialCode = 'CERT-ETTE-0001') {
  const navigate = useNavigate();
  const [code, setCode] = useState(initialCode);
  const [hasError, setHasError] = useState(false);

  const handleChange = useCallback((value: string) => {
    setCode(value);
    if (hasError) setHasError(false);
  }, [hasError]);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const normalized = normalizeCode(code);
      if (!isValidCodeFormat(normalized)) {
        setHasError(true);
        return;
      }
      setHasError(false);
      navigate(`/verify/${encodeURIComponent(normalized)}`);
    },
    [code, navigate],
  );

  return {
    code,
    hasError,
    handleChange,
    handleSubmit,
  };
}
