import { useEffect, useState } from 'react';
import type { TaskList } from '../Type/Task';

const STORAGE_KEY = 'tasks';

export function usePresistTasks() {
  const [tasks, setTasks] = useState<TaskList>(() => {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (!storedTasks) return [];

    try {
      return JSON.parse(storedTasks) as TaskList;
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  return [tasks, setTasks] as const;
}
