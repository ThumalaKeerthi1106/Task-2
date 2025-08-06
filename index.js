const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add new task
addBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.className = "task-item";

  const span = document.createElement("span");
  span.textContent = taskText;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.className = "remove-btn";

  li.appendChild(span);
  li.appendChild(removeBtn);
  taskList.appendChild(li);

  taskInput.value = "";
});

// Handle complete and remove actions using event delegation
taskList.addEventListener("click", function (e) {
  if (e.target.tagName === "SPAN") {
    e.target.parentElement.classList.toggle("completed");
  } else if (e.target.classList.contains("remove-btn")) {
    const taskItem = e.target.parentElement;
    taskList.removeChild(taskItem);
  }
});
