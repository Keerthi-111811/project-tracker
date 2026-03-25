import React from 'react';
import { useStore } from '../store/useStore';
import { USERS } from '../data/seed';
import type { Priority, Status } from '../types';

const STATUSES: { value: Status; label: string }[] = [
  { value: 'todo', label: 'To Do' }, { value: 'inprogress', label: 'In Progress' },
  { value: 'inreview', label: 'In Review' }, { value: 'done', label: 'Done' },
];
const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'critical', label: 'Critical' }, { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' },
];

function Chip<T extends string>({ label, options, selected, onChange }: {
  label: string; options: { value: T; label: string }[]; selected: T[]; onChange: (v: T[]) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  const toggle = (v: T) => onChange(selected.includes(v) ? selected.filter(x => x !== v) : [...selected, v]);
  const active = selected.length > 0;

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button onClick={() => setOpen(o => !o)} style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '6px 14px', borderRadius: 20,
        border: active ? '1.5px solid #c2305a' : '1.5px solid #e8b4a8',
        background: active ? 'linear-gradient(135deg, #fde8ec, #f5d0e0)' : '#fff8f6',
        color: active ? '#9b2d6f' : '#7a3a3a',
        fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s',
        boxShadow: active ? '0 2px 8px rgba(194,48,90,0.2)' : '0 1px 3px rgba(0,0,0,0.06)',
      }}>
        {label}
        {active && (
          <span style={{
            background: 'linear-gradient(135deg, #c2305a, #9b2d6f)',
            color: '#fff', borderRadius: '50%', width: 17, height: 17,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 700,
          }}>{selected.length}</span>
        )}
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 100,
          background: '#fff8f6', borderRadius: 10, minWidth: 165,
          boxShadow: '0 12px 32px rgba(155,45,111,0.18), 0 2px 8px rgba(0,0,0,0.08)',
          border: '1px solid #f0c4d0', padding: '6px 0',
        }}>
          {options.map(opt => (
            <label key={opt.value} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 14px', cursor: 'pointer', fontSize: 13,
              color: '#2d1a1a', transition: 'background 0.1s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = '#fde8ec')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <input type="checkbox" checked={selected.includes(opt.value)}
                onChange={() => toggle(opt.value)}
                style={{ accentColor: '#c2305a', width: 14, height: 14 }} />
              {opt.label}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export function FilterBar() {
  const filters = useStore(s => s.filters);
  const setFilters = useStore(s => s.setFilters);
  const clearFilters = useStore(s => s.clearFilters);
  const hasFilters = filters.status.length > 0 || filters.priority.length > 0 ||
    filters.assignee.length > 0 || filters.dueDateFrom !== '' || filters.dueDateTo !== '';

  const inputStyle = {
    padding: '6px 12px', borderRadius: 20,
    border: '1.5px solid #e8b4a8', background: '#fff8f6',
    fontSize: 12, color: '#2d1a1a', outline: 'none',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  };

  return (
    <div style={{
      display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8,
      padding: '10px 24px',
      background: 'linear-gradient(to right, #fff0ec, #fde8f0)',
      borderBottom: '1px solid #f0c4d0',
    }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: '#9b2d6f', textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: 4 }}>
        Filter
      </span>

      <Chip label="Status"   options={STATUSES}   selected={filters.status}   onChange={v => setFilters({ status: v })} />
      <Chip label="Priority" options={PRIORITIES} selected={filters.priority} onChange={v => setFilters({ priority: v })} />
      <Chip label="Assignee" options={USERS.map(u => ({ value: u.id, label: u.name }))} selected={filters.assignee} onChange={v => setFilters({ assignee: v })} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#9b2d6f' }}>Due</span>
        <input type="date" value={filters.dueDateFrom} onChange={e => setFilters({ dueDateFrom: e.target.value })} style={inputStyle} />
        <span style={{ color: '#e8b4a8', fontSize: 14, fontWeight: 300 }}>→</span>
        <input type="date" value={filters.dueDateTo} onChange={e => setFilters({ dueDateTo: e.target.value })} style={inputStyle} />
      </div>

      {hasFilters && (
        <button onClick={clearFilters} style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '6px 14px', borderRadius: 20,
          border: '1.5px solid #e8533a', background: '#fff0ec',
          color: '#e8533a', fontSize: 12, fontWeight: 700, cursor: 'pointer',
          boxShadow: '0 1px 4px rgba(232,83,58,0.15)',
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
          Clear all
        </button>
      )}
    </div>
  );
}
