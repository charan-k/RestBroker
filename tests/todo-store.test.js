'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createTodoStore } = require('../src/internal/todo-store');
const publicApi = require('../src/todo');

test('internal factory creates independent stores without access to the public instance', { concurrency: false }, () => {
  const a = createTodoStore(40);
  const b = createTodoStore(40);
  assert.equal(a.addTask('a').id, 40);
  assert.deepEqual(b.listTasks(), { tasks: [], message: 'No tasks' });
  assert.equal(b.addTask('b').id, 40);
  assert.deepEqual(publicApi.listTasks(), { tasks: [], message: 'No tasks' });
  assert.equal(publicApi.addTask('public').id, 1);
  a.deleteTask(40);
  a.addTask('a again');
  assert.deepEqual(publicApi.listTasks(), {
    tasks: [{ id: 1, title: 'public', status: 'pending' }],
    message: null,
  });
  assert.equal(a.listTasks().tasks[0].title, 'a again');
});

test('safe ID exhaustion does not mutate tasks or reset the counter', { concurrency: false }, () => {
  const store = createTodoStore(Number.MAX_SAFE_INTEGER - 1);
  assert.equal(store.addTask('penultimate').id, Number.MAX_SAFE_INTEGER - 1);
  assert.equal(store.addTask('last').id, Number.MAX_SAFE_INTEGER);
  const before = store.listTasks();
  assert.throws(() => store.addTask('overflow'), RangeError);
  assert.deepEqual(store.listTasks(), before);
  store.deleteTask(Number.MAX_SAFE_INTEGER);
  const afterDelete = store.listTasks();
  assert.throws(() => store.addTask('still exhausted'), RangeError);
  assert.deepEqual(store.listTasks(), afterDelete);
});

test('internal initial counter rejects invalid values', { concurrency: false }, () => {
  for (const value of [0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1, '1', null]) {
    assert.throws(() => createTodoStore(value), RangeError);
  }
});
