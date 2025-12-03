import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { Task, Priority } from '@types/index';
import { useAuth } from './AuthContext';
import { getTasksForUser, saveTasksForUser } from '@utils/storage';

interface TaskContextValue {
  tasks: Task[];
  loading: boolean;
  addTask: (
    title: string,
    description: string,
    deadline: string | undefined,
    priority: Priority,
  ) => Promise<void>;
  toggleTaskCompleted: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

/**
 * Returns a numeric value for priority so we can sort by it.
 */
const priorityWeight = (priority: Priority): number => {
  switch (priority) {
    case 'high':
      return 3;
    case 'medium':
      return 2;
    default:
      return 1;
  }
};

/**
 * Custom sorting algorithm that mixes:
 * - completion status (pending first)
 * - deadline (earlier deadlines first)
 * - priority (high > medium > low)
 * - createdAt (newer last, just as a tiebreaker)
 */
const sortTasks = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    // 1. Pending before completed
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }

    // 2. Earlier deadline first (undefined deadlines are pushed to the bottom)
    if (a.deadline && b.deadline) {
      const da = new Date(a.deadline).getTime();
      const db = new Date(b.deadline).getTime();
      if (da !== db) {
        return da - db;
      }
    } else if (a.deadline && !b.deadline) {
      return -1;
    } else if (!a.deadline && b.deadline) {
      return 1;
    }

    // 3. Higher priority first
    const pa = priorityWeight(a.priority);
    const pb = priorityWeight(b.priority);
    if (pa !== pb) {
      return pb - pa;
    }

    // 4. Fallback: older createdAt first
    const ca = new Date(a.createdAt).getTime();
    const cb = new Date(b.createdAt).getTime();
    return ca - cb;
  });
};

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Load tasks whenever the logged in user changes
  useEffect(() => {
    const load = async () => {
      if (!user) {
        setTasks([]);
        return;
      }
      setLoading(true);
      const stored = await getTasksForUser(user);
      setTasks(sortTasks(stored));
      setLoading(false);
    };
    load();
  }, [user]);

  const persistAndSet = async (next: Task[]) => {
    if (!user) return;
    setTasks(sortTasks(next));
    await saveTasksForUser(user, next);
  };

  const addTask = async (
    title: string,
    description: string,
    deadline: string | undefined,
    priority: Priority,
  ) => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Title is required.');
      return;
    }

    const now = new Date();
    const createdAt = now.toISOString();

    // Simple validation for deadline string
    let parsedDeadline: string | undefined = undefined;
    if (deadline && deadline.trim().length > 0) {
      const d = new Date(deadline);
      if (isNaN(d.getTime())) {
        Alert.alert(
          'Invalid deadline',
          'Please use a valid date format, e.g. 2025-12-31T18:30',
        );
      } else {
        parsedDeadline = d.toISOString();
      }
    }

    const newTask: Task = {
      id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.trim(),
      description: description.trim() || undefined,
      createdAt,
      deadline: parsedDeadline,
      priority,
      completed: false,
    };

    const next = [...tasks, newTask];
    await persistAndSet(next);
  };

  const toggleTaskCompleted = async (id: string) => {
    const next = tasks.map(t =>
      t.id === id
        ? {
            ...t,
            completed: !t.completed,
          }
        : t,
    );
    await persistAndSet(next);
  };

  const deleteTask = async (id: string) => {
    const next = tasks.filter(t => t.id != id);
    await persistAndSet(next);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        addTask,
        toggleTaskCompleted,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskContextValue => {
  const ctx = useContext(TaskContext);
  if (!ctx) {
    throw new Error('useTasks must be used inside TaskProvider');
  }
  return ctx;
};
