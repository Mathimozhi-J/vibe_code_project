
import { Task, TaskStatus } from '../../store/useTaskStore';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';

interface ColumnProps {
  title: string;
  tasks: Task[];
  status: TaskStatus;
}

export function Column({ title, tasks }: ColumnProps) {
  return (
    <div className="flex flex-col w-80 flex-shrink-0">
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">{title}</span>
          <span className="text-xs font-medium bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 pl-1.5 py-0.5 rounded-full flex items-center">
            {tasks.length}
          </span>
        </div>
        <button className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-md transition-colors text-zinc-500">
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="flex flex-col space-y-3 flex-1 overflow-y-auto min-h-[150px] pb-4">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 && (
          <div className="border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-center text-sm text-zinc-500">
            No tasks
          </div>
        )}
      </div>
    </div>
  );
}
