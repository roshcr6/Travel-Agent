// Toast Notification System - Apple-inspired

'use client';

import { useEffect, useState } from 'react';
import { CheckIcon, AlertIcon } from './Icons';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

interface ToastProps extends Toast {
  onRemove: (id: string) => void;
}

export function ToastNotification({ id, message, type, duration = 5000, onRemove }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onRemove]);

  const icons = {
    success: <CheckIcon size={20} className="text-premium-success" />,
    error: <AlertIcon size={20} className="text-premium-error" />,
    warning: <AlertIcon size={20} className="text-premium-warning" />,
    info: <AlertIcon size={20} className="text-premium-accent" />,
  };

  const styles = {
    success: 'border-premium-success/20 bg-premium-success/10',
    error: 'border-premium-error/20 bg-premium-error/10',
    warning: 'border-premium-warning/20 bg-premium-warning/10',
    info: 'border-premium-accent/20 bg-premium-accent/10',
  };

  return (
    <div
      className={`
        glass-strong
        ${styles[type]}
        border
        rounded-xl
        p-4
        min-w-[320px]
        max-w-md
        flex items-start gap-3
        animate-slide-down
        shadow-xl
      `}
      role="alert"
    >
      <div className="flex-shrink-0 mt-0.5">
        {icons[type]}
      </div>
      <p className="flex-1 text-white text-sm leading-relaxed">
        {message}
      </p>
      <button
        onClick={() => onRemove(id)}
        className="flex-shrink-0 text-premium-light-secondary hover:text-white transition-colors"
        aria-label="Close notification"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <line x1="4" y1="4" x2="12" y2="12" />
          <line x1="12" y1="4" x2="4" y2="12" />
        </svg>
      </button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div
      className="fixed top-4 right-4 z-50 flex flex-col gap-3 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastNotification {...toast} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
}

// Toast Hook
export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (
    message: string,
    type: Toast['type'] = 'info',
    duration?: number
  ) => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return {
    toasts,
    showToast,
    removeToast,
    success: (message: string, duration?: number) => showToast(message, 'success', duration),
    error: (message: string, duration?: number) => showToast(message, 'error', duration),
    warning: (message: string, duration?: number) => showToast(message, 'warning', duration),
    info: (message: string, duration?: number) => showToast(message, 'info', duration),
  };
}
