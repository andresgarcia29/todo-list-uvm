import { useEffect, useState } from 'react';

const STORAGE_KEY = 'todo.tasks';

function loadTasks() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export default function useTasks() {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title) {
    const task = {
      id: crypto.randomUUID(),
      title,
      createdAt: new Date().toISOString(),
      done: false,
      urgent: false,
    };
    setTasks((current) => [task, ...current]);
  }

  return { tasks, addTask };
}
