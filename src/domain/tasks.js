export const PRIORITIES = ['low', 'medium', 'high'];

export function canComplete(task) {
  return task.subtasks.every((subtask) => subtask.done);
}

function reopenIfIncomplete(task) {
  return task.status === 'done' && !canComplete(task) ? { ...task, status: 'todo', completedAt: null } : task;
}

export function normalizeTask({ done, urgent, tag, ...task }) {
  return reopenIfIncomplete({
    ...task,
    description: task.description ?? '',
    priority: PRIORITIES.includes(task.priority) ? task.priority : urgent ? 'high' : 'medium',
    status: task.status ?? (done ? 'done' : 'todo'),
    tagIds: task.tagIds ?? [],
    subtasks: task.subtasks ?? [],
    completedAt: task.completedAt ?? null,
  });
}

export function applyChanges(task, changes) {
  const next = { ...task, ...changes };
  next.title = next.title.trim() || task.title;
  return reopenIfIncomplete(next);
}

export function setStatus(task, status, now = new Date()) {
  if (task.status === status || (status === 'done' && !canComplete(task))) return task;
  return { ...task, status, completedAt: status === 'done' ? now.toISOString() : null };
}

function localDayKey(date) {
  return new Date(date).toDateString();
}

export function groupByCompletionDay(tasks) {
  const done = tasks
    .filter((task) => task.status === 'done')
    .sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? ''));
  return Map.groupBy(done, (task) => (task.completedAt ? localDayKey(task.completedAt) : null));
}

export function completionsPerDay(tasks, today = new Date(), days = 7) {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - days + 1 + index);
    const key = localDayKey(date);
    const count = tasks.filter((task) => task.completedAt && localDayKey(task.completedAt) === key).length;
    return { date, count };
  });
}

export function toggleSubtask(subtasks, id) {
  return subtasks.map((subtask) => (subtask.id === id ? { ...subtask, done: !subtask.done } : subtask));
}

export function removeTagFromTask(task, tagId) {
  return { ...task, tagIds: task.tagIds.filter((id) => id !== tagId) };
}

export function isValidTagName(tags, name) {
  const normalized = name.trim().toLowerCase();
  return normalized !== '' && !tags.some((tag) => tag.name.toLowerCase() === normalized);
}
