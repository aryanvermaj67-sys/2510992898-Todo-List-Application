const input = document.getElementById("ref");
const ad = document.getElementById("add");
const ul = document.getElementById("ul");

let todo = loadTodos();

function loadTodos() {
    const savedTodos = localStorage.getItem("todos");

    if (!savedTodos) {
        return [];
    }

    try {
        const parsedTodos = JSON.parse(savedTodos);

        if (Array.isArray(parsedTodos)) {
            return parsedTodos.filter(function (item) {
                return typeof item === "string";
            });
        }
    } catch (error) {
        console.error("Failed to load saved todos:", error);
    }

    return [];
}

renderTodo();

ad.addEventListener("click", addTask);

function saveTodo() {
    localStorage.setItem("todos", JSON.stringify(todo));
}

function addTask() {
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    todo.push(task);

    saveTodo();

    input.value = "";

    renderTodo();
}

function createTodo(item, index) {
    const li = document.createElement("li");
    li.innerText = item;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "DELETE";

    deleteBtn.addEventListener("click", function () {
        deleteItem(index);
    });

    const editBtn = document.createElement("button");
    editBtn.innerText = "EDIT";

    editBtn.addEventListener("click", function () {
        editItem(index);
    });

    li.appendChild(deleteBtn);
    li.appendChild(editBtn);

    return li;
}

function deleteItem(index) {
    todo.splice(index, 1);

    saveTodo();

    renderTodo();
}

function editItem(index) {
    const newTask = prompt("Enter new task:", todo[index]);

    if (newTask !== null && newTask.trim() !== "") {
        todo[index] = newTask.trim();

        saveTodo();

        renderTodo();
    }
}

function renderTodo() {
    ul.innerHTML = "";

    todo.forEach(function (item, index) {
        const li = createTodo(item, index);
        ul.appendChild(li);
    });
}