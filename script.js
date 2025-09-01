// Get todos from localStorage or initialize empty array
let todos = JSON.parse(localStorage.getItem("todos")) || []; //retrieve the saved from he browser
let currentFilter = "all";
// Function to save todos to localStorage
function saveTodos() {
    localStorage.setItem("todos",JSON.stringify(todos));
}

// Function to render todos
function renderTodos() {
    const list = document.getElementById("todoList"); // Select the UL (task list)
    list.innerHTML = ""; // Clear existing tasks before adding new ones

    const listFilter = todos.filter((task) => {
        if (currentFilter === "completed") return task.completed;
        if (currentFilter === "pending") return !task.completed;
        return true;
    });

    listFilter.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) {
            li.classList.add("completed"); // Add completed class if task is done
        }

        li.innerHTML = `
        <div class="todo-content">
            <span class="todo-text">${task.text}</span>
            <input type="text" class="edit-input" value="${task.text}" onkeypress="handleKeyPress(event, ${index}, this)" style="display: none;">
        </div>
        <div class="todo-actions">
            <button onclick="toggleTodo(${index})" class="action-btn complete-btn">
                <i class="fas ${task.completed ? "fa-rotate-left" : "fa-check"}"></i>
            </button>
            <button onclick="editTask(${index})" class="action-btn edit-btn">
                <i class="fas fa-pen"></i>
            </button>
            <button onclick="deleteTodo(${index})" class="action-btn delete-btn">
                <i class="fas fa-trash"></i>
            </button>
        </div>`;

        list.appendChild(li);
    });
}

// Function to edit task
function editTask(index) {
    const listItem = document.querySelectorAll("#todoList li")[index];
    const textSpan = listItem.querySelector(".todo-text");
    const inputField = listItem.querySelector(".edit-input");

    textSpan.style.display = "none"; // Hide task text
    inputField.style.display = "block"; // Show input field
    inputField.focus(); // Auto-focus the input field
}
// Function to add new todo
function addTodo() {
    const inputTodo = document.getElementById("todoInput");
    const text = inputTodo.value.trim(); // for removing extra space - trim
    if (text) {
        todos.push({
            text: text,
            completed: false,
        });
        inputTodo.value = "";
        saveTodos();
        renderTodos();
    }
}

// Function to toggle todo completion
function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    // false = true
    saveTodos();
    renderTodos();
}

// Function to delete todo
function deleteTodo(index) {
    todos.splice(index, 1); // remove one item at the given index
    saveTodos();
    renderTodos();
}
// Add event listeners
document.getElementById("todoInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});
// Add filter functionality - all completed pending button functionality
document.querySelector(".filters").addEventListener("click", (ef) => {
    const filterBtn = ef.target.closest(".filter-btn"); // closest () used to selects ancestor or find nearest parent or itself with the class name filter-btn
    if (!filterBtn) {
        return; //ignore the click outside button 
    }
    document.querySelectorAll(".filter-btn").forEach((fb) => {
        fb.classList.remove("active"); // remove the active class from all buttons - it remove active class from other 
    });
    filterBtn.classList.add("active");//it active the clicked button
    currentFilter = filterBtn.dataset.filter; // it will return filter type 
    renderTodos();
});
// Add event listeners

// Initial render
renderTodos();
