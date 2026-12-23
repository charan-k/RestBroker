'use strict';

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

class NotFoundError extends Error {
  constructor() {
    super('Not Found');
    this.name = 'NotFoundError';
  }
}

// Each call owns its own state; this factory cannot access another instance.
function createTodoStore(initialId = 1) {
  if (!Number.isSafeInteger(initialId) || initialId < 1) {
    throw new RangeError('Initial ID must be a positive safe integer');
  }

  const tasks = [];
  let nextId = initialId;

  function findIndex(id) {
    if (typeof id !== 'number' || !Number.isInteger(id) || id < 0) {
      throw new ValidationError('ID must be a nonnegative integer');
    }
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) throw new NotFoundError();
    return index;
  }

  return {
    addTask(title) {
      if (typeof title !== 'string' || title.trim().length === 0) {
        throw new ValidationError('Title must be a nonblank string');
      }
      if (!Number.isSafeInteger(nextId)) {
        throw new RangeError('Task IDs exhausted');
      }
      const task = { id: nextId, title, status: 'pending' };
      nextId += 1;
      tasks.push(task);
      return { ...task };
    },
    listTasks(filter) {
      if (filter !== undefined && filter !== 'all' && filter !== 'pending' && filter !== 'done') {
        throw new ValidationError('Unsupported filter');
      }
      const selected = tasks.filter((task) =>
        filter === undefined || filter === 'all' || task.status === filter);
      return {
        tasks: selected.map((task) => ({ ...task })),
        message: selected.length === 0 ? 'No tasks' : null,
      };
    },
    completeTask(id) {
      const task = tasks[findIndex(id)];
      task.status = 'done';
      return { ...task };
    },
    deleteTask(id) {
      tasks.splice(findIndex(id), 1);
    },
  };
}

module.exports = { createTodoStore, ValidationError, NotFoundError };
