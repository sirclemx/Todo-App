const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const clearBtn = document.getElementById('clearBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('todoProTasks')) || [];
let currentFilter = 'all';

// Save tasks to browser memory
function saveTasks() {
  localStorage.setItem('todoProTasks', JSON.stringify(tasks));
}

// Add a new task
function addTask() {
  const text = input.value.trim();
  if (text === '') return;

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(newTask);
  input.value = '';
  saveTasks();
  renderTasks();
}

// Render all tasks to screen
function renderTasks() {
  taskList.innerHTML = '';

  let filteredTasks = tasks;
  if (currentFilter === 'active') {
    filteredTasks = tasks.filter(task => !task.completed);
  } else if (currentFilter === 'completed') {
    filteredTasks = tasks.filter(task => task.completed);
  }

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('done');

    const leftSide = document.createElement('div');
    leftSide.style.display = 'flex';
    leftSide.style.alignItems = 'center';

    const checkbox = document.createElement('span');
    checkbox.classList.add('checkbox');
    checkbox.textContent = task.completed ? '✓' : '';

    const span = document.createElement('span');
    span.classList.add('task-text');
    span.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = '×';

    leftSide.appendChild(checkbox);
    leftSide.appendChild(span);
    li.appendChild(leftSide);
    li.appendChild(deleteBtn);

    // Click task to complete/uncomplete
    li.addEventListener('click', function(e) {
      if (e.target === deleteBtn) return;
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    // Click x to delete
    deleteBtn.addEventListener('click', function() {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });

  // Update counter
  const activeCount = tasks.filter(t => !t.completed).length;
  taskCount.textContent = activeCount + (activeCount === 1 ? ' task left' : ' tasks left');
}

// Add button click
addBtn.addEventListener('click', addTask);

// Press Enter to add
input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Clear completed
clearBtn.addEventListener('click', function() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderTasks();
});

// Load tasks when page opens
renderTasks();
