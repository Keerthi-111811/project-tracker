import React from 'react';
import type { Task } from '../../types';
import { CollabAvatars } from '../ui/CollabAvatars';
import { formatDueDate } from '../../utils/date';
import { PRIORITY_LABELS } from '../../utils/priority';
import { USERS } from '../../data/seed';
import type { CollabUser } from '../../types';

interface KanbanCardProps {
  task: Task;
  collabUsers: CollabUser[];
  onPointerDown: (e: React.PointerEvent, taskId: string) => void;
  isDragging: boolean;
}

const PRIORITY_STYLE: Record<string, { accent: string; badgeBg: string; badgeText: string }> = {
  critical: { accent: '#e8533a', badgeBg: '#fff0ec', badgeText: '#c0392b' },
  high:     { accent: '#d4415c', badgeBg: '#fde8ec', badgeText: '#9b2d6f' },
  medium:   { accent: '#9b2d6f', badgeBg: '#f5e6f5', badgeText: '#6b2d8b' },
  low:      { accent: '#6b2d8b', badgeBg: '#ede8f5', badgeText: '#4a1d7a' },
};

export function KanbanCard({ task, collabUsers, onPointerDown, isDragging }: KanbanCardProps) {
  const due      = formatDueDate(task.dueDate);
  const user     = USERS.find(u => u.id === task.assigneeId);
  const ps       = PRIORITY_STYLE[task.priority];
  const initials = user?.name.split(' ').map(n => n[0]).join('').slice(0, 2) ?? '??';

  return (
    <div
      onPointerDown={e => onPointerDown(e, task.id)}
      style={{
        background: '#fff',
        borderRadius: 10,
        border: '1px solid #ede0e8',
        borderLeft: `4px solid ${ps.accent}`,
        opacity: isDragging ? 0.2 : 1,
        cursor: 'grab',
        userSelect: 'none',
        touchAction: 'none',
        boxShadow: '0 2px 10px rgba(155,45,111,0.1)',
        transition: 'box-shadow 0.15s, transform 0.15s',
        padding: '12px 14px',
      }}
      onMouseEnter={e => {
        if (!isDragging) {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(155,45,111,0.2)';
          (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
        }
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 10px rgba(155,45,111,0.1)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
      }}
    >
      {/* Title + collab avatars */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
        <p style={{
          fontSize: 13, fontWeight: 700, color: '#1a0a14', lineHeight: 1.45, flex: 1,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {task.title}
        </p>
        {collabUsers.length > 0 && <CollabAvatars users={collabUsers} />}
      </div>

      {/* Priority badge */}
      <div style={{ marginBottom: 10 }}>
        <span style={{
          display: 'inline-block',
          fontSize: 10, fontWeight: 700,
          padding: '2px 8px', borderRadius: 20,
          background: ps.badgeBg, color: ps.badgeText,
          border: `1px solid ${ps.accent}40`,
          textTransform: 'uppercase', letterSpacing: '0.04em',
        }}>
          {PRIORITY_LABELS[task.priority]}
        </span>
      </div>

      {/* Footer: due date + avatar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
            stroke={due.overdue ? '#e8533a' : due.today ? '#d4415c' : '#c4a0b8'} strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
          </svg>
          <span style={{
            fontSize: 11, fontWeight: 600,
            color: due.overdue ? '#e8533a' : due.today ? '#d4415c' : '#9a7080',
          }}>
            {due.label}
          </span>
        </div>
        <div style={{
          width: 26, height: 26, borderRadius: '50%',
          background: user?.color ?? '#e8b4a8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 10, fontWeight: 800,
          boxShadow: '0 0 0 2px #fff',
          flexShrink: 0,
        }} title={user?.name}>
          {initials}
        </div>
      </div>
    </div>
  );
}
