import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface DialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly children: ReactNode;
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      {children}
    </DialogPrimitive.Root>
  );
}

export interface DialogContentProps {
  readonly children: ReactNode;
  readonly title: string;
  readonly description?: string;
  readonly closeAriaLabel?: string;
  readonly variant?: 'modal' | 'drawer';
  readonly className?: string;
  readonly headerExtra?: ReactNode;
}

export function DialogContent({
  children,
  title,
  description,
  closeAriaLabel = 'Close dialog',
  variant = 'modal',
  className,
  headerExtra,
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        data-slot="dialog-overlay"
        className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:duration-300 data-[state=open]:animation-duration-300 data-[state=closed]:duration-200 data-[state=closed]:animation-duration-200"
      />
      <DialogPrimitive.Content
        data-slot={variant === 'drawer' ? 'sheet-content' : 'dialog-content'}
        className={cn(
          'fixed z-50 flex flex-col border border-border bg-surface text-ink shadow-xl transition ease-in-out focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out',
          variant === 'drawer'
            ? 'inset-y-0 right-0 h-dvh w-full max-w-md border-y-0 border-r-0 data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right data-[state=open]:duration-500 data-[state=open]:animation-duration-500 data-[state=closed]:duration-300 data-[state=closed]:animation-duration-300'
            : 'left-1/2 top-1/2 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[var(--radius-lg)] data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=open]:duration-200 data-[state=open]:animation-duration-200 data-[state=closed]:duration-150 data-[state=closed]:animation-duration-150',
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <DialogPrimitive.Title className="font-display text-xl font-semibold leading-[26px] text-ink">
                {title}
              </DialogPrimitive.Title>
              {headerExtra}
            </div>
            {description && (
              <DialogPrimitive.Description className="mt-1 text-sm leading-[22px] text-ink-muted">
                {description}
              </DialogPrimitive.Description>
            )}
          </div>
          <DialogPrimitive.Close
            aria-label={closeAriaLabel}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
