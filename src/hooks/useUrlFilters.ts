import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { useShallow } from 'zustand/react/shallow';
import type { Filters, Priority, Status } from '../types';

function parseArray<T>(val: string | null): T[] {
  if (!val) return [];
  return val.split(',').filter(Boolean) as T[];
}

export function useUrlFilters() {
  const setFilters  = useStore((s) => s.setFilters);
  const setView     = useStore((s) => s.setView);
  const view        = useStore((s) => s.view);
  const filters     = useStore(
    useShallow((s) => s.filters)
  );

  // On mount: read URL → store
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const f: Partial<Filters> = {
      status:      parseArray<Status>(p.get('status')),
      priority:    parseArray<Priority>(p.get('priority')),
      assignee:    parseArray<string>(p.get('assignee')),
      dueDateFrom: p.get('dueDateFrom') ?? '',
      dueDateTo:   p.get('dueDateTo') ?? '',
    };
    setFilters(f);
    const v = p.get('view');
    if (v === 'kanban' || v === 'list' || v === 'timeline') setView(v);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // On filter/view change: write URL
  useEffect(() => {
    const p = new URLSearchParams();
    if (filters.status.length)   p.set('status',      filters.status.join(','));
    if (filters.priority.length) p.set('priority',    filters.priority.join(','));
    if (filters.assignee.length) p.set('assignee',    filters.assignee.join(','));
    if (filters.dueDateFrom)     p.set('dueDateFrom', filters.dueDateFrom);
    if (filters.dueDateTo)       p.set('dueDateTo',   filters.dueDateTo);
    p.set('view', view);
    const qs = p.toString();
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  }, [filters.status, filters.priority, filters.assignee, filters.dueDateFrom, filters.dueDateTo, view]);
}
