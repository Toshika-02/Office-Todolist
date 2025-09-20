// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Attach submit listeners to all forms
document.querySelectorAll(".task-form").forEach(form => {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const section = this.getAttribute("data-section");
    const taskName = this.querySelector("input[type=text]").value.trim();
    const description = this.querySelectorAll("input[type=text]")[1].value.trim();
    const priority = this.querySelector("select").value;
    const date = this.querySelector("input[type=date]").value;

    if (!taskName || !date) return;

    const task = { taskName, description, priority, date };

    addTaskToDOM(section, task);
    saveTask(section, task);

    this.reset();
  });
});

// Add task to UI
function addTaskToDOM(section, task) {
  const ul = document.querySelector(`#${section} .task-list`);

  const li = document.createElement("li");
  li.innerHTML = `
    <span><strong>${task.taskName}</strong> - ${task.description || "No description"}</span>
    <span class="task-priority ${task.priority}">Priority: ${task.priority}</span>
    <span class="task-date">Due: ${task.date}</span>
  `;

  ul.appendChild(li);
}

// Save task in localStorage
function saveTask(section, task) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || {};
  if (!tasks[section]) tasks[section] = [];
  tasks[section].push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || {};
  for (let section in tasks) {
    tasks[section].forEach(task => {
      addTaskToDOM(section, task);
    });
  }
}
