const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");
const themeToggle = document.getElementById("themeToggle");
const filterBtns = document.querySelectorAll(".filters button");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let filter = "all";

// Save
function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render
function render() {
  list.innerHTML = "";

  let filtered = todos;

  if (filter === "active") {
    filtered = todos.filter(t => !t.completed);
  } else if (filter === "completed") {
    filtered = todos.filter(t => t.completed);
  }

  filtered.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${todo.text}</span>
      <div class="actions">
        <button class="edit" onclick="editTodo(${index})">Edit</button>
        <button onclick="toggle(${index})">✔</button>
        <button class="delete" onclick="removeTodo(${index})">X</button>
      </div>
    `;

    list.appendChild(li);
  });

  save();
}

// Add
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, completed: false });
  input.value = "";
  render();
});

// Toggle complete
function toggle(i) {
  todos[i].completed = !todos[i].completed;
  render();
}

// Delete
function removeTodo(i) {
  todos.splice(i, 1);
  render();
}

// Edit
function editTodo(i) {
  const newText = prompt("Edit task:", todos[i].text);
  if (newText) {
    todos[i].text = newText;
    render();
  }
}

// Filters
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  });
});

// Theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});

// Init
render();