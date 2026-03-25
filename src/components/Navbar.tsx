import { useStore } from '../store/useStore';
import type { ViewMode } from '../types';
import { useCollaboration } from '../hooks/useCollaboration';

const VIEWS: { id: ViewMode; label: string }[] = [
  { id: 'kanban',   label: 'Board'    },
  { id: 'list',     label: 'List'     },
  { id: 'timeline', label: 'Timeline' },
];

export function Navbar() {
  const view    = useStore(s => s.view);
  const setView = useStore(s => s.setView);
  const { collabUsers, activeCount } = useCollaboration();

  return (
    <header style={{
      background: 'linear-gradient(135deg, #c2305a 0%, #9b2d6f 50%, #6b2d8b 100%)',
      boxShadow: '0 2px 16px rgba(155,45,111,0.4)',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 24px', height: 56 }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 32 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <rect x="3" y="3" width="7" height="18" rx="1.5"/>
              <rect x="14" y="3" width="7" height="11" rx="1.5"/>
              <rect x="14" y="18" width="7" height="3" rx="1.5"/>
            </svg>
          </div>
          <div>
            <div style={{ color: '#fff', fontWeight: 800, fontSize: 15, letterSpacing: '-0.3px' }}>ProjectTracker</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 10, fontWeight: 500 }}>My Workspace</div>
          </div>
        </div>

        {/* View tabs */}
        <nav style={{ display: 'flex', gap: 2 }}>
          {VIEWS.map(v => (
            <button key={v.id} onClick={() => setView(v.id)} style={{
              padding: '7px 18px', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontSize: 13, fontWeight: 600, transition: 'all 0.15s',
              background: view === v.id ? 'rgba(255,255,255,0.22)' : 'transparent',
              color: view === v.id ? '#ffffff' : 'rgba(255,255,255,0.6)',
              boxShadow: view === v.id ? 'inset 0 0 0 1px rgba(255,255,255,0.3)' : 'none',
            }}
              onMouseEnter={e => { if (view !== v.id) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
              onMouseLeave={e => { if (view !== v.id) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >{v.label}</button>
          ))}
        </nav>

        <div style={{ flex: 1 }} />

        {/* Live collab */}
        {activeCount > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.15)', borderRadius: 20,
            padding: '5px 14px', border: '1px solid rgba(255,255,255,0.25)',
            marginRight: 14,
          }}>
            <div style={{ display: 'flex' }}>
              {collabUsers.filter(cu => cu.taskId !== null).slice(0, 4).map(cu => {
                const initials = cu.user.name.split(' ').map(n => n[0]).join('').slice(0, 2);
                return (
                  <div key={cu.user.id} style={{
                    width: 24, height: 24, borderRadius: '50%', background: cu.user.color,
                    border: '2px solid rgba(255,255,255,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: 9, fontWeight: 700,
                    marginLeft: -5, transition: 'all 0.5s',
                  }} title={cu.user.name}>{initials}</div>
                );
              })}
            </div>
            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: 600 }}>
              {activeCount} online
            </span>
            <span style={{
              width: 7, height: 7, borderRadius: '50%', background: '#ffd166',
              boxShadow: '0 0 0 2px rgba(255,209,102,0.35)', display: 'inline-block',
            }} />
          </div>
        )}

        {/* User avatar */}
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'rgba(255,255,255,0.25)',
          border: '2px solid rgba(255,255,255,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 12, fontWeight: 800, cursor: 'pointer',
        }}>ME</div>
      </div>
    </header>
  );
}
