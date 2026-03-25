import { useState, useMemo } from 'react';
import { useFilteredTasks, useStore } from '../../store/useStore';
import { USERS } from '../../data/seed';
import { VirtualList } from './VirtualList';
import { formatDueDate } from '../../utils/date';
import { PRIORITY_ORDER, PRIORITY_COLORS, PRIORITY_LABELS } from '../../utils/priority';
import type { Task, Status } from '../../types';

type SortKey = 'title' | 'priority' | 'dueDate';
type SortDir = 'asc' | 'desc';

const STATUS_META: Record<Status, { label: string; color: string; bg: string }> = {
  todo:       { label: 'To Do',       color: '#9b2d6f', bg: '#fde8ec' },
  inprogress: { label: 'In Progress', color: '#c2305a', bg: '#fde0e8' },
  inreview:   { label: 'In Review',   color: '#8b2d7a', bg: '#f5d8e8' },
  done:       { label: 'Done',        color: '#6b2d8b', bg: '#ede0f5' },
};

function StatusDropdown({ task }: { task: Task }) {
  const updateTaskStatus = useStore(s => s.updateTaskStatus);
  const m = STATUS_META[task.status];
  return (
    <select
      value={task.status}
      onChange={e => updateTaskStatus(task.id, e.target.value as Status)}
      onClick={e => e.stopPropagation()}
      style={{
        padding: '3px 8px', borderRadius: 4, border: `1px solid ${m.color}40`,
        background: m.bg, color: m.color, fontSize: 11, fontWeight: 700,
        cursor: 'pointer', outline: 'none', minWidth: 110,
      }}
    >
      {(Object.keys(STATUS_META) as Status[]).map(s => (
        <option key={s} value={s}>{STATUS_META[s].label}</option>
      ))}
    </select>
  );
}

const HEADER_HEIGHT = 42;

export function ListView() {
  const tasks        = useFilteredTasks();
  const clearFilters = useStore(s => s.clearFilters);
  const [sortKey, setSortKey] = useState<SortKey>('dueDate');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  }

  const sorted = useMemo(() => [...tasks].sort((a, b) => {
    let cmp = 0;
    if (sortKey === 'title')    cmp = a.title.localeCompare(b.title);
    if (sortKey === 'priority') cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (sortKey === 'dueDate')  cmp = a.dueDate.localeCompare(b.dueDate);
    return sortDir === 'asc' ? cmp : -cmp;
  }), [tasks, sortKey, sortDir]);

  function SortTh({ label, k }: { label: string; k: SortKey }) {
    const active = sortKey === k;
    return (
      <button onClick={() => handleSort(k)} style={{
        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
        display: 'flex', alignItems: 'center', gap: 4,
        fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em',
        color: active ? '#c2305a' : '#a07080',
      }}>
        {label}
        <span style={{ fontSize: 10, opacity: active ? 1 : 0.4 }}>
          {active ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
        </span>
      </button>
    );
  }

  function renderRow(task: Task) {
    const due  = formatDueDate(task.dueDate);
    const user = USERS.find(u => u.id === task.assigneeId);
    const pc   = PRIORITY_COLORS[task.priority];

    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 0,
        height: 48, borderBottom: '1px solid #fde8ec',
        background: '#fff', padding: '0 20px',
        transition: 'background 0.1s',
      }}
        onMouseEnter={e => (e.currentTarget.style.background = '#fff8f6')}
        onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
      >
        {/* Priority dot */}
        <div style={{ width: 4, height: 32, borderRadius: 2, background: pc, marginRight: 14, flexShrink: 0 }} />

        {/* Title */}
        <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: '#172b4d',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginRight: 16 }}>
          {task.title}
        </span>

        {/* Priority badge */}
        <span style={{
          width: 72, flexShrink: 0, fontSize: 11, fontWeight: 700,
          padding: '2px 8px', borderRadius: 4, textAlign: 'center',
          background: pc + '18', color: pc, border: `1px solid ${pc}30`,
        }}>
          {PRIORITY_LABELS[task.priority]}
        </span>

        {/* Status */}
        <div style={{ width: 130, flexShrink: 0, marginLeft: 12 }}>
          <StatusDropdown task={task} />
        </div>

        {/* Due date */}
        <div style={{ width: 100, flexShrink: 0, marginLeft: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
            stroke={due.overdue ? '#ef4444' : due.today ? '#f59e0b' : '#b3bac5'} strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
          </svg>
          <span style={{
            fontSize: 11, fontWeight: 600,
            color: due.overdue ? '#ef4444' : due.today ? '#f59e0b' : '#8993a4',
          }}>{due.label}</span>
        </div>

        {/* Assignee */}
        <div style={{ width: 110, flexShrink: 0, marginLeft: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
          <div style={{
            width: 26, height: 26, borderRadius: '50%', background: user?.color ?? '#dfe1e6',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 10, fontWeight: 700, flexShrink: 0,
          }}>
            {user?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <span style={{ fontSize: 12, color: '#5e6c84', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user?.name.split(' ')[0]}
          </span>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'linear-gradient(160deg, #fdf0ed, #f5e0ee)' }}>
        <div style={{
          background: '#fff', borderRadius: 16, padding: '48px 40px',
          boxShadow: '0 8px 32px rgba(155,45,111,0.12)', textAlign: 'center',
          border: '1px solid #f0c4d0',
        }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f0c4d0" strokeWidth="1.5" style={{ margin: '0 auto 16px' }}>
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
          </svg>
          <p style={{ fontWeight: 800, fontSize: 15, color: '#2d1a1a', marginBottom: 6 }}>No tasks found</p>
          <p style={{ fontSize: 13, color: '#a07080', marginBottom: 20 }}>Try adjusting your filters</p>
          <button onClick={clearFilters} style={{
            padding: '9px 24px', borderRadius: 20, border: 'none',
            background: 'linear-gradient(135deg, #c2305a, #9b2d6f)',
            color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(155,45,111,0.3)',
          }}>Clear filters</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(160deg, #fdf0ed, #f5e0ee)' }}>
      <div style={{ flex: 1, overflow: 'hidden', margin: '16px 20px', borderRadius: 12,
        boxShadow: '0 4px 20px rgba(155,45,111,0.1)', border: '1px solid #f0c4d0', background: '#fff' }}>
        <div style={{
          display: 'flex', alignItems: 'center', height: HEADER_HEIGHT,
          padding: '0 20px', background: 'linear-gradient(to right, #fff0ec, #fde8f0)',
          borderBottom: '2px solid #f0c4d0',
        }}>
          <div style={{ width: 4, marginRight: 14, flexShrink: 0 }} />
          <div style={{ flex: 1, marginRight: 16 }}><SortTh label="Task Name" k="title" /></div>
          <div style={{ width: 72, flexShrink: 0 }}><SortTh label="Priority" k="priority" /></div>
          <div style={{ width: 130, flexShrink: 0, marginLeft: 12 }}>
            <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#a07080' }}>Status</span>
          </div>
          <div style={{ width: 100, flexShrink: 0, marginLeft: 12 }}><SortTh label="Due Date" k="dueDate" /></div>
          <div style={{ width: 110, flexShrink: 0, marginLeft: 12 }}>
            <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#a07080' }}>Assignee</span>
          </div>
        </div>
        <VirtualList items={sorted} renderRow={renderRow} />
      </div>
      <div style={{ padding: '0 20px 12px', fontSize: 12, color: '#a07080', fontWeight: 600 }}>
        {sorted.length} tasks
      </div>
    </div>
  );
}
