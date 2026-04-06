import { create } from 'zustand';
import { collection, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';

export type TaskStatus = 'Todo' | 'In Progress' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
}

interface TaskStore {
  tasks: Task[];
  initialized: boolean;
  initializeTasks: () => () => void;
  addTask: (task: Omit<Task, 'id'>) => Promise<void>;
  updateTaskStatus: (id: string, status: TaskStatus) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [
    { id: '1', title: 'Design Linear-style Kanban board', status: 'In Progress', priority: 'High' },
    { id: '2', title: 'Set up Vite React 19 boilerplate', status: 'Done', priority: 'Medium' },
    { id: '3', title: 'Implement Zustand store', status: 'Done', priority: 'High' },
    { id: '4', title: 'Add Shadcn/UI primitives', status: 'Todo', priority: 'High' },
    { id: '5', title: 'Refine typography and colors', status: 'Todo', priority: 'Medium' },
    { id: '6', title: 'Write tests for Reducers', status: 'Todo', priority: 'Low' },
  ],
  initialized: false,
  initializeTasks: () => {
    if (!isFirebaseConfigured) {
      console.warn("Firebase is not configured. Running in local mock mode.");
      set({ initialized: true });
      return () => {};
    }

    const q = collection(db, 'tasks');
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData: Task[] = snapshot.docs.map(docSnap => ({
        id: docSnap.id,
        ...docSnap.data()
      } as Task));
      set({ tasks: tasksData, initialized: true });
    }, (error) => {
      console.error("Error fetching tasks:", error);
    });
    return unsubscribe;
  },
  addTask: async (task) => {
    const tempId = 'local-' + Math.random().toString(36).substring(2, 9);
    set((state) => ({
      tasks: [...state.tasks, { ...task, id: tempId } as Task]
    }));

    if (isFirebaseConfigured) {
      try {
        await addDoc(collection(db, 'tasks'), task);
      } catch (error) {
        console.error("Error adding task:", error);
      }
    }
  },
  updateTaskStatus: async (id, status) => {
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
    }));

    if (isFirebaseConfigured && !id.startsWith('local-')) {
      try {
        const taskRef = doc(db, 'tasks', id);
        await updateDoc(taskRef, { status });
      } catch (error) {
        console.error("Error updating task status:", error);
      }
    }
  },
  deleteTask: async (id) => {
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    }));

    if (isFirebaseConfigured && !id.startsWith('local-')) {
      try {
        const taskRef = doc(db, 'tasks', id);
        await deleteDoc(taskRef);
      } catch (error) {
        console.error("Error deleting task:", error);
      }
    }
  }
}));
