import type { Priority } from '../../types';
import { PRIORITY_BG, PRIORITY_LABELS } from '../../utils/priority';

export function PriorityBadge({ priority }: { priority: Priority }) {
  const s = PRIORITY_BG[priority];
  return (
    <span
      className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-md"
      style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}
    >
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
