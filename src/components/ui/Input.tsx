import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly label?: string;
  readonly hint?: string;
  readonly error?: string;
  readonly leadingIcon?: ReactNode;
  readonly trailingSlot?: ReactNode;
  readonly mono?: boolean;
  readonly containerClassName?: string;
}

export function Input({
  id,
  label,
  hint,
  error,
  leadingIcon,
  trailingSlot,
  mono = false,
  className,
  containerClassName,
  ...props
}: InputProps) {
  const describedBy = error
    ? id
      ? `${id}-error`
      : undefined
    : hint && id
      ? `${id}-hint`
      : undefined;

  return (
    <div className={cn('flex flex-col gap-1', containerClassName)}>
      {label && (
        <label htmlFor={id} className="text-sm font-semibold leading-5 text-ink">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leadingIcon && (
          <span className="pointer-events-none absolute left-3 text-ink-muted">
            {leadingIcon}
          </span>
        )}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            'w-full rounded-[var(--radius-sm)] border border-border bg-surface py-2 text-ink placeholder:text-ink-muted transition-colors duration-[120ms] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50',
            mono
              ? 'font-mono text-[13px] font-medium leading-5'
              : 'text-sm leading-[22px]',
            leadingIcon ? 'pl-10' : 'pl-4',
            trailingSlot ? 'pr-10' : 'pr-4',
            error && 'border-danger focus:border-danger focus:ring-danger',
            className,
          )}
          {...props}
        />
        {trailingSlot && (
          <span className="absolute right-2 flex items-center">{trailingSlot}</span>
        )}
      </div>
      {error ? (
        <p id={describedBy} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={describedBy} className="text-xs leading-[18px] text-ink-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
