import { ArrowRight } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  buildVerifyPath,
  isValidCodeFormat,
  normalizeCode,
  parseQrPayload,
} from '@/lib/verify';

export interface ManualLookupPanelProps {
  readonly initialCode?: string;
}

export function ManualLookupPanel({ initialCode = '' }: ManualLookupPanelProps) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [rawInput, setRawInput] = useState(initialCode);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { code, sig } = parseQrPayload(rawInput);
    const normalized = normalizeCode(code);
    if (!isValidCodeFormat(normalized)) {
      setError(t.verify.manualError);
      return;
    }
    setError(undefined);
    navigate(buildVerifyPath(normalized, sig));
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="manual-cert-code"
        mono
        label={t.verify.manualLabel}
        placeholder={t.verify.manualPlaceholder}
        hint={t.verify.manualHint}
        error={error}
        value={rawInput}
        onChange={(e) => {
          setRawInput(e.target.value);
          if (error) setError(undefined);
        }}
        autoCapitalize="characters"
        spellCheck={false}
      />
      <Button type="submit" className="self-start">
        <span>{t.verify.manualButton}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
