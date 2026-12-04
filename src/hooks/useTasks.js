import posthog from 'posthog-js';
import useStoredList from './useStoredList.js';
import * as rules from '../domain/tasks.js';

// Call from event handlers, never inside a state updater: StrictMode runs updaters twice.
function track(before, after, context) {
  for (const [event, properties] of rules.taskEvents(before, after)) {
    posthog.capture(event, { ...properties, ...context });
  }
}

export default function useTasks() {
  const [tasks, setTasks] = useStoredList('todo.tasks', rules.normalizeTask);
  const findTask = (id) => tasks.find((task) => task.id === id);

  function mapTask(id, transform, context) {
    const before = findTask(id);
    if (before) track(before, transform(before), context);
    setTasks((current) => current.map((task) => (task.id === id ? transform(task) : task)));
  }

  function addTask(title) {
    const task = rules.normalizeTask({ id: crypto.randomUUID(), title, createdAt: new Date().toISOString() });
    setTasks((current) => [task, ...current]);
    track(null, task);
    return task.id;
  }

  function deleteTask(id) {
    const task = findTask(id);
    if (task) track(task, null);
    setTasks((current) => current.filter((item) => item.id !== id));
  }

  return {
    tasks,
    addTask,
    updateTask: (id, changes, context) => mapTask(id, (task) => rules.applyChanges(task, changes), context),
    setStatus: (id, status) => mapTask(id, (task) => rules.setStatus(task, status)),
    deleteTask,
    removeTag:(tagId) => setTasks((current) => current.map((task) => rules.removeTagFromTask(task, tagId))),
  };
}
