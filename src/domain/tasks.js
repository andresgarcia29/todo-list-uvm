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

// A null `before` is a creation and a null `after` is a deletion.
// Properties are sent to analytics: ids, counts and enums only, never user text.
export function taskEvents(before, after, now = new Date()) {
  const task = after ?? before;
  const properties = {
    task_id: task.id,
    status: task.status,
    priority: task.priority,
    has_description: task.description.trim() !== '',
    subtask_count: task.subtasks.length,
    tag_count: task.tagIds.length,
    age_hours: Math.round((now - new Date(task.createdAt)) / 360_000) / 10,
  };
  if (!before) return [['task_created', properties]];
  if (!after) return [['task_deleted', properties]];

  const previous = new Map(before.subtasks.map((subtask) => [subtask.id, subtask]));
  const added = after.subtasks.filter((subtask) => !previous.has(subtask.id));
  const completed = after.subtasks.filter((subtask) => subtask.done && !previous.get(subtask.id)?.done);
  const uncompleted = after.subtasks.filter((subtask) => !subtask.done && previous.get(subtask.id)?.done);
  const removedCount = previous.size + added.length - after.subtasks.length;

  const changedFields = [
    before.title !== after.title && 'title',
    before.description.trim() !== after.description.trim() && 'description',
    before.priority !== after.priority && 'priority',
    String(before.tagIds.toSorted()) !== String(after.tagIds.toSorted()) && 'tags',
    added.length + removedCount > 0 && 'subtasks',
  ].filter(Boolean);

  return [
    changedFields.length > 0 && ['task_edited', { ...properties, changed_fields: changedFields }],
    !before.description.trim() && after.description.trim() && ['description_added', properties],
    ...added.map(({ id }) => ['subtask_added', { ...properties, subtask_id: id }]),
    ...completed.map(({ id }) => ['subtask_completed', { ...properties, subtask_id: id }]),
    ...uncompleted.map(({ id }) => ['subtask_uncompleted', { ...properties, subtask_id: id }]),
    before.status !== 'done' && after.status === 'done' && ['task_completed', properties],
    before.status === 'done' && after.status !== 'done' && ['task_reopened', properties],
  ].filter(Boolean);
}

export function isValidTagName(tags, name) {
  const normalized = name.trim().toLowerCase();
  return normalized !== '' && !tags.some((tag) => tag.name.toLowerCase() === normalized);
}
