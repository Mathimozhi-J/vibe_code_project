import { useEffect } from 'react';
import { useTaskStore } from '../../store/useTaskStore';
import { Column } from './Column';

export function Board() {
  const { tasks, initializeTasks, initialized } = useTaskStore();

  useEffect(() => {
    if (!initialized) {
      const unsubscribe = initializeTasks();
      return () => unsubscribe();
    }
  }, [initialized, initializeTasks]);

  const todoTasks = tasks.filter((t) => t.status === 'Todo');
  const inProgressTasks = tasks.filter((t) => t.status === 'In Progress');
  const doneTasks = tasks.filter((t) => t.status === 'Done');

  return (
    <div className="flex h-full p-6 space-x-6 overflow-x-auto bg-zinc-50 dark:bg-zinc-950">
      <Column title="Todo" tasks={todoTasks} status="Todo" />
      <Column title="In Progress" tasks={inProgressTasks} status="In Progress" />
      <Column title="Done" tasks={doneTasks} status="Done" />
    </div>
  );
}
