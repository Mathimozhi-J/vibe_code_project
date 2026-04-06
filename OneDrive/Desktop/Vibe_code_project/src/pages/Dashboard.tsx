import { useTaskStore } from '../store/useTaskStore';
import { useProjectStore } from '../store/useProjectStore';
import { useTeamStore } from '../store/useTeamStore';
import { BarChart3, FolderKanban, CheckCircle2, Clock, CircleDot, Users } from 'lucide-react';

export function Dashboard() {
  const tasks = useTaskStore((s) => s.tasks);
  const projects = useProjectStore((s) => s.projects);
  const members = useTeamStore((s) => s.members);

  const todoCount = tasks.filter((t) => t.status === 'Todo').length;
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const doneCount = tasks.filter((t) => t.status === 'Done').length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((doneCount / totalTasks) * 100) : 0;

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Dashboard</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Overview of your workspace activity.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard icon={<FolderKanban className="w-5 h-5" />} label="Projects" value={projects.length} accent="violet" />
        <StatCard icon={<BarChart3 className="w-5 h-5" />} label="Total Tasks" value={totalTasks} accent="blue" />
        <StatCard icon={<Users className="w-5 h-5" />} label="Team Members" value={members.length} accent="emerald" />
        <StatCard icon={<CheckCircle2 className="w-5 h-5" />} label="Completion" value={`${completionRate}%`} accent="amber" />
      </div>

      {/* Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Breakdown */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-5">Tasks by Status</h2>
          <div className="space-y-4">
            <StatusBar label="Todo" count={todoCount} total={totalTasks} color="bg-zinc-400" icon={<CircleDot className="w-3.5 h-3.5" />} />
            <StatusBar label="In Progress" count={inProgressCount} total={totalTasks} color="bg-amber-500" icon={<Clock className="w-3.5 h-3.5" />} />
            <StatusBar label="Done" count={doneCount} total={totalTasks} color="bg-emerald-500" icon={<CheckCircle2 className="w-3.5 h-3.5" />} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-5">Recent Tasks</h2>
          <div className="space-y-3">
            {tasks.slice(0, 5).map((task) => (
              <div key={task.id} className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                <span className="text-sm text-zinc-700 dark:text-zinc-300 truncate flex-1 mr-4">{task.title}</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md whitespace-nowrap ${
                  task.status === 'Done' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                  task.status === 'In Progress' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                  'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                }`}>{task.status}</span>
              </div>
            ))}
            {tasks.length === 0 && (
              <p className="text-sm text-zinc-500 text-center py-4">No tasks yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string | number; accent: string }) {
  const colors: Record<string, string> = {
    violet: 'bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400',
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    emerald: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
    amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  };
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex items-center space-x-4 hover:shadow-md transition-shadow">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors[accent]}`}>{icon}</div>
      <div>
        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{value}</p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function StatusBar({ label, count, total, color, icon }: { label: string; count: number; total: number; color: string; icon: React.ReactNode }) {
  const pct = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center space-x-2 text-zinc-700 dark:text-zinc-300">
          {icon}
          <span>{label}</span>
        </span>
        <span className="font-medium text-zinc-900 dark:text-zinc-100">{count}</span>
      </div>
      <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
