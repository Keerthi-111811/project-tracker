import { useRef } from 'react';
import { useFilteredTasks } from '../../store/useStore';
import { getMonthDays, today } from '../../utils/date';
import { PRIORITY_COLORS } from '../../utils/priority';

const DAY_WIDTH   = 38;
const ROW_HEIGHT  = 44;
const LABEL_WIDTH = 220;

const LEGEND = [
  { label: 'Critical', color: '#e8533a' },
  { label: 'High',     color: '#d4415c' },
  { label: 'Medium',   color: '#9b2d6f' },
  { label: 'Low',      color: '#6b2d8b' },
];

export function TimelineView() {
  const tasks = useFilteredTasks();
  const containerRef = useRef<HTMLDivElement>(null);

  const now      = new Date();
  const year     = now.getFullYear();
  const month    = now.getMonth();
  const days     = getMonthDays(year, month);
  const todayStr = today();
  const monthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  function dayIndex(dateStr: string): number {
    const d = new Date(dateStr + 'T00:00:00');
    if (d.getFullYear() !== year || d.getMonth() !== month)
      return d < new Date(year, month, 1) ? 0 : days.length - 1;
    return d.getDate() - 1;
  }

  const todayIndex = dayIndex(todayStr);
  const totalWidth = days.length * DAY_WIDTH;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(160deg, #fdf0ed, #f5e0ee)' }}>

      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 24px', flexShrink: 0 }}>
        <h2 style={{ fontWeight: 800, fontSize: 16, color: '#2d1a1a', letterSpacing: '-0.3px' }}>{monthLabel}</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginLeft: 8 }}>
          {LEGEND.map(l => (
            <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: '#7a3a3a' }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: l.color, display: 'inline-block' }} />
              {l.label}
            </span>
          ))}
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: '#9b2d6f', marginLeft: 8 }}>
            <span style={{ width: 2, height: 12, background: '#c2305a', display: 'inline-block', borderRadius: 1 }} />
            Today
          </span>
        </div>
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflow: 'hidden', margin: '0 20px 20px', borderRadius: 14,
        boxShadow: '0 4px 20px rgba(155,45,111,0.1)', border: '1px solid #f0c4d0' }}>
        <div className="scrollbar-thin" style={{ height: '100%', overflowY: 'auto', overflowX: 'auto' }} ref={containerRef}>
          <div style={{ minWidth: LABEL_WIDTH + totalWidth }}>

            {/* Header row */}
            <div style={{
              display: 'flex', position: 'sticky', top: 0, zIndex: 10,
              background: 'linear-gradient(to right, #fff0ec, #fde8f0)',
              borderBottom: '2px solid #f0c4d0',
            }}>
              <div style={{
                flexShrink: 0, width: LABEL_WIDTH, height: ROW_HEIGHT,
                display: 'flex', alignItems: 'center', padding: '0 16px',
                borderRight: '1px solid #f0c4d0',
                fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.06em', color: '#9b2d6f',
              }}>
                Task Name
              </div>
              <div style={{ display: 'flex' }}>
                {days.map((d, i) => {
                  const isToday   = i === todayIndex;
                  const isWeekend = d.getDay() === 0 || d.getDay() === 6;
                  return (
                    <div key={i} style={{
                      flexShrink: 0, width: DAY_WIDTH, height: ROW_HEIGHT,
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      borderRight: '1px solid rgba(240,196,208,0.4)',
                      background: isToday ? 'rgba(194,48,90,0.08)' : isWeekend ? 'rgba(155,45,111,0.03)' : 'transparent',
                      color: isToday ? '#c2305a' : isWeekend ? '#d4a0b0' : '#a07080',
                      fontWeight: isToday ? 800 : 400, fontSize: 11,
                    }}>
                      <span>{d.getDate()}</span>
                      <span style={{ fontSize: 9, opacity: 0.7 }}>
                        {d.toLocaleDateString('en-US', { weekday: 'narrow' })}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Task rows */}
            {tasks.length === 0 ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 120, color: '#c4a0a8', fontSize: 13, fontWeight: 600, background: '#fff' }}>
                No tasks to display
              </div>
            ) : tasks.map((task, idx) => {
              const dueIdx      = dayIndex(task.dueDate);
              const startIdx    = task.startDate ? dayIndex(task.startDate) : dueIdx;
              const barStart    = Math.min(startIdx, dueIdx);
              const barEnd      = Math.max(startIdx, dueIdx);
              const barWidth    = Math.max((barEnd - barStart + 1) * DAY_WIDTH - 6, 8);
              const barLeft     = barStart * DAY_WIDTH + 3;
              const isSingleDay = !task.startDate || startIdx === dueIdx;
              const rowBg       = idx % 2 === 0 ? '#ffffff' : '#fff8f6';

              return (
                <div key={task.id} style={{
                  display: 'flex', height: ROW_HEIGHT,
                  borderBottom: '1px solid #fde8ec',
                  background: rowBg, transition: 'background 0.1s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#fff0ec')}
                  onMouseLeave={e => (e.currentTarget.style.background = rowBg)}
                >
                  <div style={{
                    flexShrink: 0, width: LABEL_WIDTH,
                    display: 'flex', alignItems: 'center', padding: '0 16px',
                    borderRight: '1px solid #fde8ec',
                    fontSize: 12, fontWeight: 600, color: '#2d1a1a',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }} title={task.title}>
                    {task.title}
                  </div>

                  <div style={{ position: 'relative', width: totalWidth }}>
                    {/* Today column tint */}
                    <div style={{
                      position: 'absolute', top: 0, bottom: 0,
                      left: todayIndex * DAY_WIDTH, width: DAY_WIDTH,
                      background: 'rgba(194,48,90,0.05)', pointerEvents: 'none',
                    }} />
                    {/* Today line */}
                    <div style={{
                      position: 'absolute', top: 0, bottom: 0, width: 2, zIndex: 5,
                      left: todayIndex * DAY_WIDTH + DAY_WIDTH / 2,
                      background: 'linear-gradient(to bottom, #c2305a, #9b2d6f)',
                      opacity: 0.7, pointerEvents: 'none', borderRadius: 1,
                    }} />
                    {/* Task bar */}
                    <div style={{
                      position: 'absolute', top: '50%', transform: 'translateY(-50%)',
                      left: barLeft, width: barWidth,
                      height: isSingleDay ? 10 : 20,
                      borderRadius: isSingleDay ? '50%' : 8,
                      background: isSingleDay
                        ? PRIORITY_COLORS[task.priority]
                        : `linear-gradient(90deg, ${PRIORITY_COLORS[task.priority]}, ${PRIORITY_COLORS[task.priority]}bb)`,
                      boxShadow: `0 2px 6px ${PRIORITY_COLORS[task.priority]}50`,
                      opacity: 0.9,
                    }} title={`${task.title} — ${task.startDate ?? task.dueDate} → ${task.dueDate}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
