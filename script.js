const tasks = [
  { id: 1, title: "Plan the layout", priority: "high", status: "todo" },
  { id: 2, title: "Build the columns", priority: "medium", status: "doing" },
  { id: 3, title: "Test the board", priority: "low", status: "done" }
];

const statuses = ["todo", "doing", "done"];

const board = document.querySelector("#board");
const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const prioritySelect = document.querySelector("#task-priority");

function createButton(label, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset.action = action;
  return button;
}

function render() {
  document.querySelectorAll(".column").forEach((column) => {
    const status = column.dataset.status;
    const list = column.querySelector(".task-list");
    const count = column.querySelector(".count");

    list.innerHTML = "";

    const visibleTasks = tasks.filter((task) => task.status === status);

    visibleTasks.forEach((task) => {
      const card = document.createElement("article");
      card.className = "card";
      card.dataset.id = task.id;

      const title = document.createElement("h3");
      title.textContent = task.title;

      const priority = document.createElement("p");
      priority.textContent = task.priority;

      const actions = document.createElement("div");
      actions.className = "actions";
      actions.append(
        createButton("←", "left"),
        createButton("→", "right"),
        createButton("Delete", "delete")
      );

      card.append(title, priority, actions);
      list.appendChild(card);
    });

    count.textContent = visibleTasks.length;
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (!title) return;

  tasks.push({
    id: Date.now(),
    title,
    priority: prioritySelect.value,
    status: "todo"
  });

  form.reset();
  titleInput.focus();
  render();
});

board.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const card = button.closest(".card");
  const task = tasks.find((item) => String(item.id) === card.dataset.id);
  if (!task) return;

  const action = button.dataset.action;

  if (action === "delete") {
    if (!confirm(`Delete "${task.title}"?`)) return;
    const index = tasks.indexOf(task);
    tasks.splice(index, 1);
  } else {
    const direction = action === "left" ? -1 : 1;
    const currentIndex = statuses.indexOf(task.status);
    const nextIndex = currentIndex + direction;

    if (nextIndex < 0 || nextIndex >= statuses.length) return;
    task.status = statuses[nextIndex];
  }

  render();
});

render();