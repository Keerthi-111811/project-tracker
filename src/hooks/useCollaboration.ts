import { useState, useEffect, useRef } from 'react';
import type { CollabUser } from '../types';
import { USERS } from '../data/seed';
import { useStore } from '../store/useStore';
import { useShallow } from 'zustand/react/shallow';

const COLLAB_USERS = USERS.slice(0, 4);

export function useCollaboration() {
  // Stable selector: only re-renders when task IDs actually change
  const taskIds = useStore(
    useShallow((s) => {
      const { tasks, filters } = s;
      return tasks
        .filter((t) => {
          if (filters.status.length && !filters.status.includes(t.status)) return false;
          if (filters.priority.length && !filters.priority.includes(t.priority)) return false;
          if (filters.assignee.length && !filters.assignee.includes(t.assigneeId)) return false;
          if (filters.dueDateFrom && t.dueDate < filters.dueDateFrom) return false;
          if (filters.dueDateTo && t.dueDate > filters.dueDateTo) return false;
          return true;
        })
        .map((t) => t.id);
    })
  );

  const [collabUsers, setCollabUsers] = useState<CollabUser[]>(() =>
    COLLAB_USERS.map((u) => ({ user: u, taskId: null }))
  );

  const taskIdsRef = useRef(taskIds);
  taskIdsRef.current = taskIds;

  useEffect(() => {
    const interval = setInterval(() => {
      setCollabUsers((prev) =>
        prev.map((cu) => {
          if (Math.random() < 0.3) {
            const ids = taskIdsRef.current;
            if (!ids.length) return { ...cu, taskId: null };
            const newId = ids[Math.floor(Math.random() * ids.length)];
            return { ...cu, taskId: newId };
          }
          return cu;
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const taskPresence: Record<string, CollabUser[]> = {};
  for (const cu of collabUsers) {
    if (cu.taskId) {
      if (!taskPresence[cu.taskId]) taskPresence[cu.taskId] = [];
      taskPresence[cu.taskId].push(cu);
    }
  }

  const activeCount = collabUsers.filter((cu) => cu.taskId !== null).length;

  return { collabUsers, taskPresence, activeCount };
}
