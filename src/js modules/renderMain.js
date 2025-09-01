import "../css modules/main.css";

export function renderMain(project) {
  const main = document.querySelector("#main");
  main.innerHTML = `
    <h1>${project.title}</h1>
    <ul>
      ${project.todos
        .map(
          (todo) => `
          <li data-id="${todo.id}" class="priority-${todo.priority}">
            <div class="todo-left">
              <input type="checkbox" class="toggle-complete" ${todo.completed ? "checked" : ""}>
              <span class="todo-title ${todo.completed ? "completed" : ""}">
                ${todo.title}
              </span>
            </div>
            <span class="todo-date">${todo.dueDate}</span>
            <div class="todo-actions">
              <button class="expand">Edit</button>
              <button class="delete">Delete</button>
            </div>
          </li>
        `
        )
        .join("")}
    </ul>
    <button id="add-todo" ${project.id ? "" : "style='display:none'"}>+ Add Todo</button>

  `;
}
