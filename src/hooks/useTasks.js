import useStoredList from './useStoredList.js';
import * as rules from '../domain/tasks.js';

export default function useTasks() {
  const [tasks, setTasks] = useStoredList('todo.tasks', rules.normalizeTask);

  function mapTask(id, transform) {
    setTasks((current) => current.map((task) => (task.id === id ? transform(task) : task)));
  }

  function addTask(title) {
    const task = rules.normalizeTask({ id: crypto.randomUUID(), title, createdAt: new Date().toISOString() });
    setTasks((current) => [task, ...current]);
    return task.id;
  }

  return {
    tasks,
    addTask,
    updateTask: (id, changes) => mapTask(id, (task) => rules.applyChanges(task, changes)),
    setStatus: (id, status) => mapTask(id, (task) => rules.setStatus(task, status)),
    deleteTask: (id) => setTasks((current) => current.filter((task) => task.id !== id)),
    removeTag: (tagId) => setTasks((current) => current.map((task) => rules.removeTagFromTask(task, tagId))),
  };
}
