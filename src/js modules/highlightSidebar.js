// highlight.js
export function clearHighlight() {
  document.querySelectorAll(".nav-item, #project-list li").forEach(el => {
    el.classList.remove("active");
  });
}

export function setHighlight(element) {
  clearHighlight();
  element.classList.add("active");
}