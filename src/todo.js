'use strict';

const { createTodoStore, ValidationError, NotFoundError } = require('./internal/todo-store');

const store = createTodoStore();

module.exports = { ...store, ValidationError, NotFoundError };
