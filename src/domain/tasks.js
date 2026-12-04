export const PRIORITIES = ['low', 'medium', 'high'];

export function canComplete(task) {
  return task.subtasks.every((subtask) => subtask.done);
}

function reopenIfIncomplete(task) {
  return task.status === 'done' && !canComplete(task) ? { ...task, status: 'todo' } : task;
}

export function normalizeTask({ done, urgent, tag, ...task }) {
  return reopenIfIncomplete({
    ...task,
    description: task.description ?? '',
    priority: PRIORITIES.includes(task.priority) ? task.priority : urgent ? 'high' : 'medium',
    status: task.status ?? (done ? 'done' : 'todo'),
    tagIds: task.tagIds ?? [],
    subtasks: task.subtasks ?? [],
  });
}

export function applyChanges(task, changes) {
  const next = { ...task, ...changes };
  next.title = next.title.trim() || task.title;
  return reopenIfIncomplete(next);
}

export function setStatus(task, status) {
  return status === 'done' && !canComplete(task) ? task : { ...task, status };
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
