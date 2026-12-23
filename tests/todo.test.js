'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

// Each sequential test loads a new public module instance, with no reset API.
function freshTodo() {
  delete require.cache[require.resolve('../src/todo')];
  return require('../src/todo');
}

test('public exports and independent module instances', { concurrency: false }, () => {
  const a = freshTodo();
  const b = freshTodo();
  assert.deepEqual(Object.keys(a).sort(), [
    'NotFoundError', 'ValidationError', 'addTask', 'completeTask', 'deleteTask', 'listTasks',
  ].sort());
  assert.equal(a.addTask('a').id, 1);
  assert.deepEqual(b.listTasks(), { tasks: [], message: 'No tasks' });
  assert.equal(b.addTask('b').id, 1);
  assert.equal(a.listTasks().tasks[0].title, 'a');
});

test('AC1 and AC2: add, preserve whitespace, reject invalid titles without consuming IDs', { concurrency: false }, () => {
  const api = freshTodo();
  assert.deepEqual(api.addTask('Buy milk'), { id: 1, title: 'Buy milk', status: 'pending' });
  assert.deepEqual(api.addTask('  keep  '), { id: 2, title: '  keep  ', status: 'pending' });
  const before = api.listTasks();
  for (const value of ['', ' \t\n', undefined, null, 0, {}, [], true]) {
    assert.throws(() => api.addTask(value), (error) =>
      error instanceof api.ValidationError && error instanceof Error && error.name === 'ValidationError');
    assert.deepEqual(api.listTasks(), before);
  }
  assert.equal(api.deleteTask(1), undefined);
  assert.equal(api.addTask('next').id, 3);
});

test('AC3, AC4 and AC8: order, empty results and filters', { concurrency: false }, () => {
  const api = freshTodo();
  assert.deepEqual(api.listTasks(), { tasks: [], message: 'No tasks' });
  assert.deepEqual(api.listTasks('done'), { tasks: [], message: 'No tasks' });
  const first = api.addTask('first');
  const second = api.addTask('second');
  const third = api.addTask('third');
  api.completeTask(second.id);
  const done = { ...second, status: 'done' };
  const all = { tasks: [first, done, third], message: null };
  assert.deepEqual(api.listTasks(), all);
  assert.deepEqual(api.listTasks(undefined), all);
  assert.deepEqual(api.listTasks('all'), all);
  assert.deepEqual(api.listTasks('pending'), { tasks: [first, third], message: null });
  assert.deepEqual(api.listTasks('done'), { tasks: [done], message: null });
  for (const value of ['', 'DONE', ' pending', null, 0, {}, false]) {
    assert.throws(() => api.listTasks(value), api.ValidationError);
    assert.deepEqual(api.listTasks(), all);
  }
  assert.equal(api.addTask('after invalid filters').id, 4);
});

test('AC5 and AC6: complete idempotently and delete only the requested task', { concurrency: false }, () => {
  const api = freshTodo();
  const first = api.addTask('first');
  const second = api.addTask('second');
  const third = api.addTask('third');
  const done = { ...second, status: 'done' };
  assert.deepEqual(api.completeTask(second.id), done);
  assert.deepEqual(api.completeTask(second.id), done);
  assert.equal(api.deleteTask(second.id), undefined);
  assert.deepEqual(api.listTasks(), { tasks: [first, third], message: null });
  assert.deepEqual(api.listTasks('done'), { tasks: [], message: 'No tasks' });
  assert.equal(api.addTask('fourth').id, 4);
});

test('AC7: invalid and unknown IDs leave state and counter unchanged', { concurrency: false }, () => {
  const api = freshTodo();
  api.addTask('one');
  const before = api.listTasks();
  for (const operation of [api.completeTask, api.deleteTask]) {
    for (const value of [undefined, null, -1, 1.5, NaN, Infinity, '1', 1n, {}, false]) {
      assert.throws(() => operation(value), api.ValidationError);
      assert.deepEqual(api.listTasks(), before);
    }
    for (const value of [0, 2, Number.MAX_SAFE_INTEGER + 1]) {
      assert.throws(() => operation(value), (error) =>
        error instanceof api.NotFoundError && error.name === 'NotFoundError' && error.message === 'Not Found');
      assert.deepEqual(api.listTasks(), before);
    }
  }
  assert.equal(api.addTask('two').id, 2);
});

test('returned snapshots and arrays cannot mutate the store', { concurrency: false }, () => {
  const api = freshTodo();
  const created = api.addTask('<script>plain text</script>');
  created.id = 99;
  created.title = 'changed';
  created.status = 'done';
  const listed = api.listTasks();
  listed.tasks[0].title = 'changed again';
  listed.tasks.push({ id: 100, title: 'injected', status: 'done' });
  listed.message = 'changed';
  const completed = api.completeTask(1);
  completed.status = 'pending';
  assert.deepEqual(api.listTasks(), {
    tasks: [{ id: 1, title: '<script>plain text</script>', status: 'done' }],
    message: null,
  });
});
