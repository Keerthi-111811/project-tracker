import type { Task, Priority, Status, User } from '../types';

export const USERS: User[] = [
  { id: 'u1', name: 'Alice Morgan',   color: '#6366f1' },
  { id: 'u2', name: 'Bob Chen',       color: '#ec4899' },
  { id: 'u3', name: 'Carol Davis',    color: '#14b8a6' },
  { id: 'u4', name: 'Dan Kim',        color: '#f97316' },
  { id: 'u5', name: 'Eva Rossi',      color: '#8b5cf6' },
  { id: 'u6', name: 'Frank Osei',     color: '#22c55e' },
];

const PRIORITIES: Priority[] = ['critical', 'high', 'medium', 'low'];
const STATUSES: Status[]     = ['todo', 'inprogress', 'inreview', 'done'];

const TITLE_PREFIXES = [
  'Implement', 'Fix', 'Refactor', 'Design', 'Review', 'Update',
  'Migrate', 'Optimize', 'Document', 'Test', 'Deploy', 'Audit',
];
const TITLE_SUBJECTS = [
  'authentication flow', 'dashboard layout', 'API endpoints', 'database schema',
  'user onboarding', 'payment integration', 'notification system', 'search feature',
  'reporting module', 'CI/CD pipeline', 'error handling', 'caching layer',
  'mobile responsiveness', 'accessibility audit', 'performance profiling',
  'data export', 'role permissions', 'email templates', 'webhook handlers',
  'analytics tracking', 'dark mode', 'file uploads', 'rate limiting',
  'session management', 'logging infrastructure',
];

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function toISO(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function generateTasks(count = 500): Task[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tasks: Task[] = [];

  for (let i = 0; i < count; i++) {
    const priority = rand(PRIORITIES);
    const status   = rand(STATUSES);

    // Due date: spread from -30 days (overdue) to +60 days
    const dueDaysOffset = Math.floor(Math.random() * 90) - 30;
    const dueDate = addDays(today, dueDaysOffset);

    // ~20% of tasks have no start date
    const hasStart = Math.random() > 0.2;
    const startDaysOffset = hasStart ? Math.floor(Math.random() * 30) - 45 : null;
    const startDate = startDaysOffset !== null ? addDays(today, startDaysOffset) : null;

    // Ensure startDate is before dueDate
    const finalStart =
      startDate && startDate >= dueDate
        ? addDays(dueDate, -Math.floor(Math.random() * 7 + 1))
        : startDate;

    tasks.push({
      id: `task-${i + 1}`,
      title: `${rand(TITLE_PREFIXES)} ${rand(TITLE_SUBJECTS)}`,
      assigneeId: rand(USERS).id,
      priority,
      status,
      startDate: finalStart ? toISO(finalStart) : null,
      dueDate: toISO(dueDate),
    });
  }

  return tasks;
}

export const INITIAL_TASKS = generateTasks(500);
