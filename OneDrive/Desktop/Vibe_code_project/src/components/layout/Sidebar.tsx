import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, CheckSquare, Users, Settings } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/my-tasks', label: 'My Tasks', icon: CheckSquare },
  { to: '/team', label: 'Team', icon: Users },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col h-full">
      <div className="p-4 flex items-center space-x-2 border-b border-zinc-200 dark:border-zinc-800">
        <div className="w-6 h-6 bg-zinc-900 dark:bg-zinc-100 rounded-md flex items-center justify-center">
          <CheckSquare className="w-4 h-4 text-white dark:text-black" />
        </div>
        <span className="font-semibold text-zinc-900 dark:text-zinc-100 flex-1">Workspace</span>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-md font-medium text-sm transition-colors ${
                isActive
                  ? 'text-zinc-900 dark:text-zinc-100 bg-zinc-200/50 dark:bg-zinc-800/50'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`
            }
          >
            <Icon className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 mt-auto">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center space-x-3 px-3 py-2 rounded-md font-medium text-sm transition-colors ${
              isActive
                ? 'text-zinc-900 dark:text-zinc-100 bg-zinc-200/50 dark:bg-zinc-800/50'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`
          }
        >
          <Settings className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
}

