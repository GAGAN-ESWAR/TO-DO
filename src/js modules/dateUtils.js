import {isToday, isThisWeek, parseISO} from "date-fns";

export function getTodayTodos(projects) {
    return projects.flatMap(project => 
        project.todos.filter(todo => isToday(parseISO(todo.dueDate)))
    );
}

export function getWeekTodos(projects) {
    return projects.flatMap(project =>
        project.todos.filter(todo => isThisWeek(parseISO(todo.dueDate)))
    );
}