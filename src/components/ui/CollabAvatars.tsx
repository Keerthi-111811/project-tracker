import type { CollabUser } from '../../types';

export function CollabAvatars({ users }: { users: CollabUser[] }) {
  if (!users.length) return null;
  const visible  = users.slice(0, 2);
  const overflow = users.length - visible.length;

  return (
    <div className="flex items-center -space-x-1.5">
      {visible.map((cu) => {
        const initials = cu.user.name.split(' ').map((n) => n[0]).join('').slice(0, 2);
        return (
          <div
            key={cu.user.id}
            className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold transition-all duration-500"
            style={{ backgroundColor: cu.user.color, border: '2px solid #ffffff' }}
            title={cu.user.name}
          >
            {initials}
          </div>
        );
      })}
      {overflow > 0 && (
        <div
          className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ background: '#f5d0e0', color: '#9b2d6f', border: '2px solid #ffffff' }}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}
