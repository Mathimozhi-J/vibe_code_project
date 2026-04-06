import { create } from 'zustand';

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
}

interface ProjectStore {
  projects: Project[];
  addProject: (project: Omit<Project, 'id'>) => void;
}

const PROJECT_COLORS = [
  'bg-violet-500', 'bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-cyan-500'
];

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [
    { id: 'proj-1', name: 'Project V1', description: 'Main product release', color: 'bg-violet-500' },
    { id: 'proj-2', name: 'Marketing Site', description: 'Landing page redesign', color: 'bg-blue-500' },
    { id: 'proj-3', name: 'Mobile App', description: 'iOS & Android application', color: 'bg-emerald-500' },
  ],
  addProject: (project) =>
    set((state) => ({
      projects: [
        ...state.projects,
        {
          ...project,
          id: 'proj-' + Math.random().toString(36).substring(2, 9),
          color: project.color || PROJECT_COLORS[state.projects.length % PROJECT_COLORS.length],
        },
      ],
    })),
}));
