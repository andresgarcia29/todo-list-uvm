import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyChanges, isValidTagName, normalizeTask, removeTagFromTask, setStatus, toggleSubtask } from './tasks.js';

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
