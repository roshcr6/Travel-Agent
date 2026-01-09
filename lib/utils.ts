import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function sanitizeInput(input: string): string {
  // Remove potential XSS vectors
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .trim();
}

export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function formatTimeHint(hint?: string): string {
  if (!hint) return '';
  
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (hint.toLowerCase().includes('today')) {
    return `Today (${today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})`;
  }
  
  if (hint.toLowerCase().includes('tomorrow')) {
    return `Tomorrow (${tomorrow.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})`;
  }
  
  return hint;
}
