import { useTeamStore } from '../store/useTeamStore';
import { useTaskStore } from '../store/useTaskStore';
import { Mail, Briefcase } from 'lucide-react';

export function Team() {
  const members = useTeamStore((s) => s.members);
  const tasks = useTaskStore((s) => s.tasks);

  // In a real app, tasks would be assigned to specific members
  const tasksPerMember = Math.ceil(tasks.length / (members.length || 1));

  return (
    <div className="p-8 space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Team</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Your team members and their roles.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {members.map((member) => (
          <div
            key={member.id}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                {member.avatar}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">{member.name}</h3>
                <div className="flex items-center space-x-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <Briefcase className="w-3 h-3" />
                  <span>{member.role}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center space-x-2 text-xs text-zinc-500 dark:text-zinc-400">
                <Mail className="w-3 h-3" />
                <span className="truncate">{member.email}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">Assigned tasks</span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md">
                  {tasksPerMember}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
