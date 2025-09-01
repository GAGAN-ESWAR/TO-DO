export function renderSidebar(projects){
    const aside = document.querySelector("#aside");
    aside.innerHTML = `
    <button class="nav-item" data-view="inbox">Inbox</button>
    <button class="nav-item" data-view="today">Today</button>
    <button class="nav-item" data-view="this-week">This Week</button>
    <h3>Projects</h3>
    <ul id="projectList">
        ${projects.map(project => `<li data-id= ${project.id} class="projectItem">${project.title}</li>`).join("")}
    </ul>
    <button id="add-project">+ Add Project</button>`;
}