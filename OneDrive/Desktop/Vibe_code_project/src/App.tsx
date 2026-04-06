import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Projects } from './pages/Projects';
import { ProjectBoard } from './pages/ProjectBoard';
import { MyTasks } from './pages/MyTasks';
import { Team } from './pages/Team';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectBoard />} />
          <Route path="/my-tasks" element={<MyTasks />} />
          <Route path="/team" element={<Team />} />
          <Route path="/settings" element={<div className="p-8"><h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Settings</h1><p className="text-sm text-zinc-500 mt-1">Settings page coming soon.</p></div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

