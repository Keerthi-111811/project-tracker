import type { Priority } from '../types';

export const PRIORITY_COLORS: Record<Priority, string> = {
  critical: '#e8533a',
  high:     '#d4415c',
  medium:   '#9b2d6f',
  low:      '#6b2d8b',
};

export const PRIORITY_BG: Record<Priority, { bg: string; text: string; border: string }> = {
  critical: { bg: '#fff0ec', text: '#c0392b', border: '#f5c4b8' },
  high:     { bg: '#fde8ec', text: '#9b2d6f', border: '#f0c4d0' },
  medium:   { bg: '#f5e6f5', text: '#6b2d8b', border: '#e0c4e8' },
  low:      { bg: '#ede8f5', text: '#4a1d7a', border: '#d0c4e8' },
};

export const PRIORITY_ORDER: Record<Priority, number> = {
  critical: 0, high: 1, medium: 2, low: 3,
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low',
};
