export function today(): string {
  return new Date().toISOString().split('T')[0];
}

export function daysDiff(dateStr: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const d = new Date(dateStr);
  d.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - now.getTime()) / 86400000);
}

export function formatDueDate(dateStr: string): { label: string; overdue: boolean; today: boolean } {
  const diff = daysDiff(dateStr);
  if (diff === 0) return { label: 'Due Today', overdue: false, today: true };
  // More than 7 days overdue → show days count
  if (diff < -7) return { label: `${Math.abs(diff)}d overdue`, overdue: true, today: false };
  // 1–7 days overdue → show the date but still highlight red
  if (diff < 0) {
    return {
      label: new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      overdue: true,
      today: false,
    };
  }
  return {
    label: new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    overdue: false,
    today: false,
  };
}

export function getMonthDays(year: number, month: number): Date[] {
  const days: Date[] = [];
  const d = new Date(year, month, 1);
  while (d.getMonth() === month) {
    days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
}
