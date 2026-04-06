import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTaskStore } from '../store/useTaskStore';
import { useProjectStore } from '../store/useProjectStore';
import { Board } from '../components/board/Board';
import { NewTaskDialog } from '../components/board/NewTaskDialog';
import { ArrowLeft } from 'lucide-react';

export function ProjectBoard() {
  const { projectId } = useParams<{ projectId: string }>();
  const projects = useProjectStore((s) => s.projects);
  const initializeTasks = useTaskStore((s) => s.initializeTasks);
  const initialized = useTaskStore((s) => s.initialized);

  const project = projects.find((p) => p.id === projectId);

  useEffect(() => {
    if (!initialized) {
      const unsub = initializeTasks();
      return () => unsub();
    }
  }, [initialized, initializeTasks]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6 pb-2 border-b border-zinc-200 dark:border-zinc-800/50 bg-white dark:bg-zinc-950">
        <div className="flex items-center space-x-4">
          <Link to="/projects" className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-colors text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              {project?.name || 'Project Board'}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {project?.description || 'Manage your issues and tasks across the team.'}
            </p>
          </div>
        </div>
        <NewTaskDialog />
      </div>
      <div className="flex-1 overflow-hidden">
        <Board />
      </div>
    </div>
  );
}
