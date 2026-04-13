const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const taskCount = document.getElementById('task-count');
const clearCompletedButton = document.getElementById('clear-completed');

let tasks = loadTasks();
let nextTaskId = tasks.length ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;

function loadTasks() {
  const stored = window.localStorage.getItem('glowTodoTasks');
  return stored ? JSON.parse(stored) : [];
}

function saveTasks() {
  window.localStorage.setItem('glowTodoTasks', JSON.stringify(tasks));
}

function createTask(text) {
  return {
    id: nextTaskId++,
    text: text.trim(),
    done: false,
  };
}

function addTask(event) {
  event.preventDefault();
  const text = todoInput.value;

  if (!text.trim()) {
    todoInput.focus();
    return;
  }

  tasks.push(createTask(text));
  todoInput.value = '';
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  renderTasks();
}

function updateSummary() {
  const remaining = tasks.filter((task) => !task.done).length;
  taskCount.textContent = remaining;
}

function createTaskElement(task) {
  const item = document.createElement('div');
  item.className = `todo-item${task.done ? ' done' : ''}`;
  item.dataset.id = task.id;

  const toggleButton = document.createElement('button');
  toggleButton.type = 'button';
  toggleButton.className = 'task-toggle';
  toggleButton.title = task.done ? 'Mark incomplete' : 'Mark complete';
  toggleButton.textContent = task.done ? '✔' : '';
  toggleButton.addEventListener('click', () => toggleTask(task.id));

  const textLabel = document.createElement('span');
  textLabel.className = 'todo-text';
  textLabel.textContent = task.text;

  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.className = 'task-remove';
  removeButton.setAttribute('aria-label', 'Delete task');
  removeButton.textContent = '✕';
  removeButton.addEventListener('click', () => deleteTask(task.id));

  item.append(toggleButton, textLabel, removeButton);
  return item;
}

function renderTasks() {
  todoList.innerHTML = '';

  if (!tasks.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    todoList.appendChild(empty);
  } else {
    tasks.forEach((task) => todoList.appendChild(createTaskElement(task)));
  }

  updateSummary();
}

todoForm.addEventListener('submit', addTask);
clearCompletedButton.addEventListener('click', clearCompleted);

renderTasks();
