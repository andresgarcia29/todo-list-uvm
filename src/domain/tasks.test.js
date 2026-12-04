import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  applyChanges,
  completionsPerDay,
  groupByCompletionDay,
  isValidTagName,
  normalizeTask,
  removeTagFromTask,
  setStatus,
  toggleSubtask,
} from './tasks.js';

const task = normalizeTask({ id: '1', title: 'Task' });
const pending = { id: 'a', title: 'Sub', done: false };

test('migrates legacy fields', () => {
  const migrated = normalizeTask({ id: '1', title: 'Old', done: true, urgent: true });
  assert.equal(migrated.status, 'done');
  assert.equal(migrated.priority, 'high');
  assert.equal('urgent' in migrated, false);
});

test('blocks done while a subtask is pending', () => {
  const blocked = { ...task, subtasks: [pending] };
  assert.equal(setStatus(blocked, 'done').status, 'todo');
  const ready = { ...task, subtasks: toggleSubtask(blocked.subtasks, 'a') };
  assert.equal(ready.status, 'todo');
  assert.equal(setStatus(ready, 'done').status, 'done');
});

test('reopens a done task that gets a pending subtask', () => {
  assert.equal(applyChanges({ ...task, status: 'done' }, { subtasks: [pending] }).status, 'todo');
});

test('keeps the previous title when the new one is blank', () => {
  assert.equal(applyChanges(task, { title: '  ' }).title, 'Task');
});

test('removes a deleted tag and rejects duplicate names', () => {
  assert.deepEqual(removeTagFromTask({ ...task, tagIds: ['x', 'y'] }, 'x').tagIds, ['y']);
  assert.equal(isValidTagName([{ id: 'x', name: 'Work' }], ' work '), false);
  assert.equal(isValidTagName([], '  '), false);
});

const doneAt = (id, date) => ({ ...task, id, status: 'done', completedAt: date?.toISOString() ?? null });

test('stamps completedAt on done and clears it on reopen', () => {
  const now = new Date(2026, 11, 3, 10);
  const done = setStatus(task, 'done', now);
  assert.equal(done.completedAt, now.toISOString());
  assert.equal(setStatus(done, 'done'), done);
  assert.equal(setStatus(done, 'todo').completedAt, null);
  assert.equal(applyChanges(done, { subtasks: [pending] }).completedAt, null);
});

test('groups history by local day, newest first and undated last', () => {
  const groups = groupByCompletionDay([
    task,
    doneAt('undated', null),
    doneAt('old', new Date(2026, 11, 1, 9)),
    doneAt('early', new Date(2026, 11, 3, 0, 30)),
    doneAt('late', new Date(2026, 11, 3, 23, 30)),
  ]);
  const ids = [...groups.values()].map((group) => group.map((item) => item.id));
  assert.deepEqual(ids, [['late', 'early'], ['old'], ['undated']]);
});

test('counts completions for the last seven local days', () => {
  const days = completionsPerDay(
    [doneAt('today', new Date(2026, 11, 3, 23)), doneAt('first', new Date(2026, 10, 27, 1)), doneAt('older', new Date(2026, 10, 26, 23))],
    new Date(2026, 11, 3, 12),
  );
  assert.deepEqual(days.map((day) => day.count), [1, 0, 0, 0, 0, 0, 1]);
});
