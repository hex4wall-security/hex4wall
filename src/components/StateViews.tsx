import React from 'react';
import { Button } from './Button';

export function LoadingState({ label = 'Loading content...' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="py-16 px-6 border border-[#E2E0D8] bg-[#FDFCF9] text-center"
    >
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">{label}</p>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="py-16 px-6 border border-[#E2E0D8] bg-[#FDFCF9]">
      <div className="max-w-md space-y-3">
        <p className="font-mono text-xs text-[#6C727D]">0 results</p>
        <h3 className="font-display text-xl font-semibold text-[#0E1014]">{title}</h3>
        <p className="text-sm text-[#4A4F57] leading-relaxed">{description}</p>
        {actionLabel && onAction && (
          <div className="pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Unable to complete request',
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="p-6 border border-[#B91C1C]/35 bg-[#FEF2F2] text-[#7F1D1D] space-y-2"
    >
      <p className="font-display text-sm font-semibold">{title}</p>
      <p className="text-sm leading-relaxed">{message}</p>
      {onRetry && (
        <div className="pt-2">
          <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}
    </div>
  );
}
