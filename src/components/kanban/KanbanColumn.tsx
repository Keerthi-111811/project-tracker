import React from 'react';
import type { Task, Status } from '../../types';
import { KanbanCard } from './KanbanCard';
import type { CollabUser } from '../../types';

const COLUMN_META: Record<Status, {
  label: string; gradient: string; headerText: string;
  countBg: string; countText: string; emptyBorder: string;
}> = {
  todo: {
    label: 'To Do',
    gradient: 'linear-gradient(135deg, #fde8ec 0%, #f5d0e0 100%)',
    headerText: '#9b2d6f',
    countBg: 'rgba(155,45,111,0.12)', countText: '#9b2d6f',
    emptyBorder: '#f0c4d0',
  },
  inprogress: {
    label: 'In Progress',
    gradient: 'linear-gradient(135deg, #fde0e8 0%, #f5c8dc 100%)',
    headerText: '#c2305a',
    countBg: 'rgba(194,48,90,0.12)', countText: '#c2305a',
    emptyBorder: '#f0b4c4',
  },
  inreview: {
    label: 'In Review',
    gradient: 'linear-gradient(135deg, #f5d8e8 0%, #ead0e8 100%)',
    headerText: '#8b2d7a',
    countBg: 'rgba(139,45,122,0.12)', countText: '#8b2d7a',
    emptyBorder: '#e0b4d8',
  },
  done: {
    label: 'Done',
    gradient: 'linear-gradient(135deg, #ede0f5 0%, #ddd0f0 100%)',
    headerText: '#6b2d8b',
    countBg: 'rgba(107,45,139,0.12)', countText: '#6b2d8b',
    emptyBorder: '#d0b4e8',
  },
};

interface KanbanColumnProps {
  status: Status;
  tasks: Task[];
  draggingId: string | null;
  dragOverStatus: Status | null;
  taskPresence: Record<string, CollabUser[]>;
  onPointerDown: (e: React.PointerEvent, taskId: string) => void;
}

export function KanbanColumn({ status, tasks, draggingId, dragOverStatus, taskPresence, onPointerDown }: KanbanColumnProps) {
  const meta   = COLUMN_META[status];
  const isOver = dragOverStatus === status;

  return (
    <div
      data-column={status}
      style={{
        display: 'flex', flexDirection: 'column',
        minWidth: 300, maxWidth: 340, flex: 1,
        borderRadius: 14,
        background: isOver ? 'linear-gradient(135deg, #fde0e8, #f5c8dc)' : meta.gradient,
        border: isOver ? '2px solid #d4415c' : '1.5px solid rgba(212,65,92,0.2)',
        boxShadow: isOver
          ? '0 0 0 4px rgba(212,65,92,0.15), 0 8px 24px rgba(155,45,111,0.15)'
          : '0 2px 12px rgba(155,45,111,0.08)',
        transition: 'all 0.2s',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '14px 16px',
        borderBottom: '1px solid rgba(212,65,92,0.12)',
      }}>
        <span style={{ fontWeight: 800, fontSize: 13, color: meta.headerText, flex: 1, letterSpacing: '-0.2px' }}>
          {meta.label}
        </span>
        <span style={{
          background: meta.countBg, color: meta.countText,
          borderRadius: 12, padding: '2px 10px',
          fontSize: 12, fontWeight: 800,
        }}>
          {tasks.length}
        </span>
      </div>

      {/* Cards */}
      <div className="scrollbar-thin" style={{
        flex: 1, overflowY: 'auto', padding: 10,
        display: 'flex', flexDirection: 'column', gap: 8, minHeight: 120,
      }}>
        {tasks.length === 0 ? (
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', padding: '28px 16px',
            border: `2px dashed ${meta.emptyBorder}`, borderRadius: 10,
            color: meta.headerText, opacity: 0.6,
          }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
              <rect x="3" y="3" width="18" height="18" rx="3"/>
              <path d="M12 8v8M8 12h8"/>
            </svg>
            <span style={{ fontSize: 12, fontWeight: 700 }}>No tasks yet</span>
            <span style={{ fontSize: 11, marginTop: 3, opacity: 0.7 }}>Drop a card here</span>
          </div>
        ) : (
          tasks.map(task => (
            <React.Fragment key={task.id}>
              {draggingId === task.id && (
                <div style={{
                  height: 92, borderRadius: 10,
                  border: `2px dashed ${meta.emptyBorder}`,
                  background: 'rgba(255,255,255,0.4)',
                }} />
              )}
              {draggingId !== task.id && (
                <KanbanCard
                  task={task}
                  collabUsers={taskPresence[task.id] ?? []}
                  onPointerDown={onPointerDown}
                  isDragging={false}
                />
              )}
            </React.Fragment>
          ))
        )}
        {isOver && draggingId && (
          <div style={{
            height: 52, borderRadius: 10,
            border: '2px dashed #d4415c',
            background: 'rgba(212,65,92,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#c2305a', fontSize: 12, fontWeight: 700,
          }}>
            ↓ Drop here
          </div>
        )}
      </div>
    </div>
  );
}
