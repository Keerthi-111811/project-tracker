import React, { useState, useRef, useCallback } from 'react';
import type { Status } from '../../types';
import { useStore, useFilteredTasks } from '../../store/useStore';
import { KanbanColumn } from './KanbanColumn';
import { useCollaboration } from '../../hooks/useCollaboration';

const STATUSES: Status[] = ['todo', 'inprogress', 'inreview', 'done'];

// Ghost element that follows the pointer during drag
let ghostEl: HTMLElement | null = null;

function createGhost(source: HTMLElement) {
  const rect = source.getBoundingClientRect();
  const el = source.cloneNode(true) as HTMLElement;
  el.style.cssText = `
    position: fixed;
    left: ${rect.left}px;
    top: ${rect.top}px;
    width: ${rect.width}px;
    pointer-events: none;
    opacity: 0.85;
    box-shadow: 0 20px 48px rgba(155,45,111,0.35), 0 4px 12px rgba(0,0,0,0.1);
    z-index: 9999;
    transform: rotate(1.5deg) scale(1.02);
    border-radius: 8px;
  `;
  document.body.appendChild(el);
  return el;
}

function getColumnAtPoint(x: number, y: number): Status | null {
  const els = document.querySelectorAll('[data-column]');
  for (const el of els) {
    const rect = el.getBoundingClientRect();
    if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
      return (el as HTMLElement).dataset.column as Status;
    }
  }
  return null;
}

export function KanbanView() {
  const tasks    = useFilteredTasks();
  const moveTask = useStore((s) => s.moveTask);
  const { taskPresence } = useCollaboration();

  const [draggingId, setDraggingId]         = useState<string | null>(null);
  const [dragOverStatus, setDragOverStatus] = useState<Status | null>(null);
  const originalStatus = useRef<Status | null>(null);
  const pointerOffset  = useRef({ x: 0, y: 0 });

  // ── Pointer-based drag (works on mouse + touch) ──────────────────────────

  const handlePointerDown = useCallback((e: React.PointerEvent, taskId: string) => {
    // Only primary button / touch
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const card = (e.currentTarget as HTMLElement);
    const rect  = card.getBoundingClientRect();
    pointerOffset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };

    card.setPointerCapture(e.pointerId);

    const task = tasks.find((t) => t.id === taskId);
    originalStatus.current = task?.status ?? null;

    ghostEl = createGhost(card);
    setDraggingId(taskId);
  }, [tasks]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!draggingId || !ghostEl) return;
    ghostEl.style.left = `${e.clientX - pointerOffset.current.x}px`;
    ghostEl.style.top  = `${e.clientY - pointerOffset.current.y}px`;

    const col = getColumnAtPoint(e.clientX, e.clientY);
    setDragOverStatus(col);
  }, [draggingId]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (!draggingId) return;

    if (ghostEl) { ghostEl.remove(); ghostEl = null; }

    const col = getColumnAtPoint(e.clientX, e.clientY);
    if (col) {
      moveTask(draggingId, col);
    }
    // If dropped outside any column → no move (snap back = nothing changes)

    setDraggingId(null);
    setDragOverStatus(null);
    originalStatus.current = null;
  }, [draggingId, moveTask]);

  const handlePointerCancel = useCallback(() => {
    if (ghostEl) { ghostEl.remove(); ghostEl = null; }
    setDraggingId(null);
    setDragOverStatus(null);
    originalStatus.current = null;
  }, []);

  const tasksByStatus = STATUSES.reduce<Record<Status, typeof tasks>>((acc, s) => {
    acc[s] = tasks.filter((t) => t.status === s);
    return acc;
  }, {} as Record<Status, typeof tasks>);

  return (
    <div
      style={{ display: 'flex', gap: 16, padding: '20px', overflowX: 'auto', height: '100%', background: 'linear-gradient(160deg, #fdf0ed 0%, #f5e0ee 100%)' }}
      className="scrollbar-thin"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      {STATUSES.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          tasks={tasksByStatus[status]}
          draggingId={draggingId}
          dragOverStatus={dragOverStatus}
          taskPresence={taskPresence}
          onPointerDown={handlePointerDown}
        />
      ))}
    </div>
  );
}
