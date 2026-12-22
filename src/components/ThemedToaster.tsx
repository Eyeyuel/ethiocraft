import { Toaster } from 'sonner';
import { useTheme } from '@/theme/ThemeContext';

export interface ThemedToasterProps {
  readonly className?: string;
}

export function ThemedToaster({ className }: ThemedToasterProps) {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      theme={resolvedTheme}
      position="bottom-right"
      richColors
      closeButton
      className={className}
    />
  );
}
