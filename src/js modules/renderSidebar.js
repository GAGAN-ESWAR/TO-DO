import "../css modules/sidebar.css";

export function renderSidebar(projects) {
  const aside = document.querySelector("#aside");

  aside.innerHTML = `
    <button class="nav-item" id="inbox">Inbox</button>
    <button class="nav-item" id="today">Today</button>
    <button class="nav-item" id="this-week">This Week</button>
    
    <h3>Projects</h3>
    <ul id="project-list">
      ${projects
        .filter((project) => project.title !== "Inbox") // exclude Inbox
        .map(
          (project) => `
          <li data-id="${project.id}" class="project-item">
            <span class="project-title">${project.title}</span>
            <div class="project-actions">
              <button class="edit-project">📝</button>
              <button class="delete-project">✖</button>
            </div>
          </li>`
        )
        .join("")}
    </ul>
    <button id="add-project">+ Add Project</button>
  `;
}