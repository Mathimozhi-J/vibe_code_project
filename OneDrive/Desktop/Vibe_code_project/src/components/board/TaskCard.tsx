
import { Task } from '../../store/useTaskStore';

export function TaskCard({ task }: { task: Task }) {
  const priorityColor = {
    Low: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Medium: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    High: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  }[task.priority];

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-grab">
      <div className="flex justify-between items-start mb-3">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${priorityColor}`}>
          {task.priority}
        </span>
      </div>
      <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-4 leading-snug">
        {task.title}
      </h3>
      <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/50 pt-3 mt-2">
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          ID-{task.id}
        </span>
        <div className="w-6 h-6 bg-zinc-200 dark:bg-zinc-800 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center text-[10px] font-bold text-zinc-600 dark:text-zinc-300">
          A
        </div>
      </div>
    </div>
  );
}
