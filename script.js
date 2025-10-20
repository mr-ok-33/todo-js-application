let taskInput = document.querySelector(".display");
let addBtn = document.querySelector(".addBtn");
let taskContainer = document.querySelector(".input1");

window.onload = function () {
    let saveTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    saveTasks.forEach(task => addTask(task));
};

addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let task = taskInput.value.trim();
    if (task === "") return alert("Enter task!!");
    addTask(task);
    saveTasks(task);
    taskInput.value = "";

});

let addTask = (task) => {

    let div = document.createElement("div");
    div.className = "container1";

    let input = document.createElement("input");
    input.value = task;
    input.className = "display1";
    input.readOnly = true;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "deleteBtn";

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "editBtn";


    editBtn.addEventListener("click", () => {
        if (editBtn.textContent == "Edit") {
            input.readOnly = false;
            input.focus();
            editBtn.textContent = "Save";
            editBtn.style.backgroundColor = "green";

        } else {
            let newTask = input.value.trim();
            if (newTask === "") return alert("Task can not be empty!");
            input.readOnly = true;
            editBtn.textContent = "Edit";
            editBtn.style.backgroundColor ="rgb(95, 10, 160)";
            updateTask(task, newTask);
            task = newTask;
        }
    });
    deleteBtn.addEventListener("click", () => {
        div.remove();
        removeTask(task);
    });

    div.appendChild(input);
    div.appendChild(editBtn);
    div.appendChild(deleteBtn);
    taskContainer.appendChild(div);
}


let saveTasks = (task) => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
let removeTask = (task) => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

}
let updateTask = (oldTask, newtask) => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let tasksIndex = tasks.findIndex(t => t === oldTask);

    if (tasksIndex !== -1) {
        tasks[tasksIndex] = newtask;
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
}