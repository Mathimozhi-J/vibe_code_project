import { useState } from 'react';
import { useTaskStore, TaskStatus } from '../store/useTaskStore';
import { CheckCircle2, Clock, CircleDot, ChevronDown } from 'lucide-react';

export function MyTasks() {
  const tasks = useTaskStore((s) => s.tasks);
  const updateTaskStatus = useTaskStore((s) => s.updateTaskStatus);
  const [filter, setFilter] = useState<'All' | TaskStatus>('All');

  const filtered = filter === 'All' ? tasks : tasks.filter((t) => t.status === filter);

  const statusIcon = (status: TaskStatus) => {
    if (status === 'Done') return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    if (status === 'In Progress') return <Clock className="w-4 h-4 text-amber-500" />;
    return <CircleDot className="w-4 h-4 text-zinc-400" />;
  };

  const priorityColor: Record<string, string> = {
    Low: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Medium: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    High: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <div className="p-8 space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">My Tasks</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">All tasks assigned to you.</p>
        </div>
        <div className="flex space-x-2">
          {(['All', 'Todo', 'In Progress', 'Done'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                filter === f
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[1fr_120px_100px_140px] gap-4 px-5 py-3 border-b border-zinc-100 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
          <span>Task</span>
          <span>Priority</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        {/* Task Rows */}
        {filtered.map((task) => (
          <div key={task.id} className="grid grid-cols-[1fr_120px_100px_140px] gap-4 px-5 py-3.5 border-b border-zinc-50 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors items-center">
            <div className="flex items-center space-x-3 min-w-0">
              {statusIcon(task.status)}
              <span className="text-sm text-zinc-800 dark:text-zinc-200 truncate">{task.title}</span>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md w-fit ${priorityColor[task.priority]}`}>
              {task.priority}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">{task.status}</span>
            <div className="relative">
              <select
                value={task.status}
                onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                className="w-full appearance-none bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-100 cursor-pointer pr-7"
              >
                <option value="Todo">Todo</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
              <ChevronDown className="w-3 h-3 absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-zinc-500">No tasks found.</div>
        )}
      </div>
    </div>
  );
}
