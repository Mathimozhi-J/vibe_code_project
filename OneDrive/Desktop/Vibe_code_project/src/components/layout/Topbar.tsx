import { useLocation } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/projects': 'Projects',
  '/my-tasks': 'My Tasks',
  '/team': 'Team',
  '/settings': 'Settings',
};

export function Topbar() {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const isProjectBoard = pathSegments[0] === 'projects' && pathSegments.length > 1;
  const pageTitle = isProjectBoard ? 'Project Board' : (pageTitles[location.pathname] || 'Workspace');

  return (
    <header className="h-14 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-6 bg-white dark:bg-zinc-950">
      <div className="flex items-center space-x-2 text-sm text-zinc-500 dark:text-zinc-400">
        <span className="hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer transition-colors">Workspace</span>
        <span>/</span>
        <span className="font-medium text-zinc-900 dark:text-zinc-100 cursor-pointer transition-colors">{pageTitle}</span>
      </div>
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full flex items-center justify-center text-xs font-semibold text-white shadow-sm">
          U
        </div>
      </div>
    </header>
  );
}

