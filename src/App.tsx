import { useStore } from './store/useStore';
import { useUrlFilters } from './hooks/useUrlFilters';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { KanbanView } from './components/kanban/KanbanView';
import { ListView } from './components/list/ListView';
import { TimelineView } from './components/timeline/TimelineView';

export default function App() {
  useUrlFilters();
  const view = useStore((s) => s.view);

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ background: '#fdf0ed' }}>
      <Navbar />
      <FilterBar />
      <main className="flex-1 overflow-hidden">
        {view === 'kanban'   && <KanbanView />}
        {view === 'list'     && <ListView />}
        {view === 'timeline' && <TimelineView />}
      </main>
    </div>
  );
}
