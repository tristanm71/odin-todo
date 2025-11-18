//Frontend
//view all projects
//view all todos in a project
//expand a single todo to see its details
//delete a todo
//colors: 96A78D B6CEB4 D9E9CF F0F0F0

//backend
//todo-list- comprised of projects that have todo tasks. must be able to create projects
//todo- title, description, due date, priority, and notes. also be able to edit
//project- comprised of tasks, ordered by priority and date. must be able to add to tasks to the project
//must store todos
//projects must have a name and due date
import "./styles.css";

class Todo {
    constructor() {
        this.title;
        this.description;
        this.dueDate;
        this.priority;
        this.notes;
    }
}

class Project {
    constructor() {
        this.title;
        this.dueDate;
        this.todos;
    }
}

class TodoList {
    constructor() {
        this.projects;
    }
}