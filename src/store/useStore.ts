import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import type { Task, Status, ViewMode, Filters } from '../types';
import { INITIAL_TASKS } from '../data/seed';

interface StoreState {
  tasks: Task[];
  view: ViewMode;
  filters: Filters;
  setView: (v: ViewMode) => void;
  setFilters: (f: Partial<Filters>) => void;
  clearFilters: () => void;
  moveTask: (taskId: string, newStatus: Status) => void;
  updateTaskStatus: (taskId: string, status: Status) => void;
}

const DEFAULT_FILTERS: Filters = {
  status: [],
  priority: [],
  assignee: [],
  dueDateFrom: '',
  dueDateTo: '',
};

export const useStore = create<StoreState>((set) => ({
  tasks: INITIAL_TASKS,
  view: 'kanban',
  filters: DEFAULT_FILTERS,

  setView: (v) => set({ view: v }),

  setFilters: (f) =>
    set((s) => ({ filters: { ...s.filters, ...f } })),

  clearFilters: () => set({ filters: DEFAULT_FILTERS }),

  moveTask: (taskId, newStatus) =>
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === taskId ? { ...t, status: newStatus } : t
      ),
    })),

  updateTaskStatus: (taskId, status) =>
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === taskId ? { ...t, status } : t
      ),
    })),
}));

export function useFilteredTasks(): Task[] {
  return useStore(
    useShallow((s) => {
      const { tasks, filters } = s;
      return tasks.filter((t) => {
        if (filters.status.length && !filters.status.includes(t.status)) return false;
        if (filters.priority.length && !filters.priority.includes(t.priority)) return false;
        if (filters.assignee.length && !filters.assignee.includes(t.assigneeId)) return false;
        if (filters.dueDateFrom && t.dueDate < filters.dueDateFrom) return false;
        if (filters.dueDateTo && t.dueDate > filters.dueDateTo) return false;
        return true;
      });
    })
  );
}
