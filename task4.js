const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalTasksElem = document.getElementById('totalTasks');
const completedTasksElem = document.getElementById('completedTasks');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const clearAllBtn = document.getElementById('clearAllBtn');

// Load tasks from localStorage
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks.forEach(task => addTaskToDOM(task.text, task.done));
  updateCounters();
};

// Add task event
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask();
});

// Clear completed tasks
clearCompletedBtn.addEventListener('click', () => {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  const newTasks = tasks.filter(t => !t.done);
  localStorage.setItem('tasks', JSON.stringify(newTasks));

  Array.from(taskList.children).forEach(li => {
    const span = li.querySelector('span');
    if (span.style.textDecoration === 'line-through') li.remove();
  });

  updateCounters();
});

// Clear all tasks
clearAllBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all tasks?')) {
    localStorage.removeItem('tasks');
    taskList.innerHTML = '';
    updateCounters();
  }
});

// Add task function
function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) {
    alert('Please enter a task!');
    return;
  }

  // Check for duplicates
  const existingTasks = Array.from(taskList.querySelectorAll('li span')).map(span => span.textContent);
  if (existingTasks.includes(taskText)) {
    alert('This task already exists!');
    return;
  }

  addTaskToDOM(taskText, false);
  saveTask(taskText, false);
  taskInput.value = '';
  updateCounters();
}

// Add task to DOM
function addTaskToDOM(taskText, done) {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = taskText;
  span.style.flex = '1';
  span.style.textDecoration = done ? 'line-through' : 'none';
  span.style.color = done ? '#8b949e' : '#e6edf3';

  span.onclick = () => {
    const isDone = span.style.textDecoration !== 'line-through';
    span.style.textDecoration = isDone ? 'line-through' : 'none';
    span.style.color = isDone ? '#8b949e' : '#e6edf3';
    updateTask(taskText, isDone);
    updateCounters();
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.onclick = () => {
    li.remove();
    removeTask(taskText);
    updateCounters();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

// LocalStorage helpers
function saveTask(text, done) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push({ text, done });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTask(text, done) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  const index = tasks.findIndex(t => t.text === text);
  if (index !== -1) {
    tasks[index].done = done;
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
}

function removeTask(text) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  const newTasks = tasks.filter(t => t.text !== text);
  localStorage.setItem('tasks', JSON.stringify(newTasks));
}

// Update task counters
function updateCounters() {
  const tasks = Array.from(taskList.querySelectorAll('li span'));
  const total = tasks.length;
  const completed = tasks.filter(span => span.style.textDecoration === 'line-through').length;
  totalTasksElem.textContent = `Total: ${total}`;
  completedTasksElem.textContent = `Completed: ${completed}`;
}
