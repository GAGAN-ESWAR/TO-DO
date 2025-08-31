export function renderMain(project) {
    const main = document.querySelector("#main");

    main.innerHTML = `
    <h1>${project.title}</h1>
    <ul>
      ${project.todos.map(todo => `
        <li data-id="${todo.id}">
          <input type="checkbox" class="toggle-complete" ${todo.completed ? "checked" : ""}>
          <span class="${todo.completed ? "completed" : ""}">
            ${todo.title} (due: ${todo.dueDate})
          </span>
          <button class="expand">Edit</button>
          <button class="delete">Delete</button>
        </li>
      `).join("")}
    </ul>
    <button id="add-todo">+ Add Todo</button>
  `;
}