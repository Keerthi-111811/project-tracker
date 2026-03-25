import { USERS } from '../../data/seed';

interface AvatarProps {
  userId: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function Avatar({ userId, size = 'sm', className = '' }: AvatarProps) {
  const user = USERS.find((u) => u.id === userId);
  if (!user) return null;
  const initials = user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  const sz = size === 'sm' ? 'w-6 h-6 text-[10px]' : 'w-8 h-8 text-xs';
  return (
    <div
      className={`${sz} rounded-full flex items-center justify-center font-bold text-white flex-shrink-0 ${className}`}
      style={{ backgroundColor: user.color }}
      title={user.name}
    >
      {initials}
    </div>
  );
}
