// DOM Elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const filters = document.querySelectorAll(".filter");
const clearCompletedBtn = document.getElementById("clear-completed");

// State
let todos = [];
let currentFilter = "all";

// Functions
function createTodoElement(todo) {
    const li = document.createElement("li");
    li.dataset.id = todo.id;
    li.className = todo.completed ? "completed" : "";

    li.innerHTML = `
        <span class="todo-text">${todo.text}</span>
        <button class="delete-btn">Delete</button>
    `;
    return li;
}

function renderTodos() {
    // Clear list
    todoList.innerHTML = "";

    // Filter todos
    let filtered = todos;
    if (currentFilter === "active") {
        filtered = todos.filter(todo => !todo.completed);
    } else if (currentFilter === "completed") {
        filtered = todos.filter(todo => todo.completed);
    }

    // Add to DOM
    filtered.forEach(todo => {
        const li = createTodoElement(todo);
        todoList.appendChild(li);
    });

    updateStats();
}

function addTodo(text) {
    if (!text.trim()) return; // Prevent empty
    const todo = {
        id: Date.now(),
        text,
        completed: false
    };
    todos.push(todo);
    renderTodos();
    input.value = "";
}

function toggleTodo(id) {
    todos = todos.map(todo => {
        if (todo.id == id) todo.completed = !todo.completed;
        return todo;
    });
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id != id);
    renderTodos();
}

function updateStats() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    itemsLeft.textContent = '${activeCount} items left';
}

function filterTodos(filter) {
    currentFilter = filter;
    filters.forEach(f => f.classList.toggle("active", f.dataset.filter === filter));
    renderTodos();
}

// Event Listeners

// Add todo
form.addEventListener("submit", function(event) {
    event.preventDefault();
    addTodo(input.value);
});

// Task click (toggle completed or delete) - delegation
todoList.addEventListener("click", function(event) {
    
    
    // Editing tasks
todoList.addEventListener("dblclick", function(event) {
    const li = event.target.closest("li"); // make sure we clicked on a task
    if (!li) return;

    const id = li.dataset.id;             // get task id
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    // Create an input element
    const input = document.createElement("input");
    input.type = "text";
    input.value = todo.text;              // current task text
    input.className = "edit-input";

    // Replace li content with input
    li.innerHTML = "";
    li.appendChild(input);
    input.focus();                        // immediately focus to type

    // Listen for Enter (save) or Escape (cancel)
    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            todo.text = input.value.trim() || todo.text; // save, prevent empty
            renderTodos();               // re-render task list
        } else if (e.key === "Escape") {
            renderTodos();               // cancel editing
        }
    });
});
    const li = event.target.closest("li");
    if (!li) return;
    const id = li.dataset.id;

    if (event.target.classList.contains("delete-btn")) {
        deleteTodo(id);
    } else {
        toggleTodo(id);
    }
});

// Filter buttons
filters.forEach(button => {
    button.addEventListener("click", () => {
        filterTodos(button.dataset.filter);
    });
});

// Clear completed
clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.completed);
    renderTodos();
});

// Initialize
renderTodos();

//////////////////////////////
// Day 1: Color Changer
//////////////////////////////

// Function to generate a random hex color
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Get the button
const colorBtn = document.getElementById("color-btn");

// Add click event listener
colorBtn.addEventListener("click", function() {
    // Select all headings h1, h2, h3
    const headings = document.querySelectorAll("h1, h2, h3");

    // Change each heading color to a random color
    headings.forEach(h => {
        h.style.color = getRandomColor();
    });
});


//////////////////////////////
// Day 2: Dynamic Element Creator
//////////////////////////////

const addParagraphBtn = document.getElementById("add-paragraph-btn");
const paragraphContainer = document.getElementById("paragraph-container");
let paragraphCount = 0; // keep track of paragraph numbers

addParagraphBtn.addEventListener("click", function() {
    paragraphCount++;

    // Create new paragraph
    const p = document.createElement("p");
    p.textContent = `Paragraph ${paragraphCount} `;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "10px";

    // Add event to delete the paragraph
    deleteBtn.addEventListener("click", function() {
        paragraphContainer.removeChild(p);
    });

    // Append delete button to paragraph
    p.appendChild(deleteBtn);

    // Append paragraph to container
    paragraphContainer.appendChild(p);
});

 
 //////////////////////////////
// Day 3: Image Remover
//////////////////////////////

const removeImagesBtn = document.getElementById("remove-images-btn");

removeImagesBtn.addEventListener("click", function() {
    const images = document.querySelectorAll("img"); // select all images

    images.forEach(img => {
        img.remove(); // remove each image
    });
});

 //////////////////////////////
// Day 4: Content Copier
//////////////////////////////

const copyBtn = document.getElementById("copy-btn");
const sourceDiv = document.getElementById("source");
const targetDiv = document.getElementById("target");

copyBtn.addEventListener("click", function() {
    // Copy content from source to target
    targetDiv.textContent = sourceDiv.textContent;
});

//////////////////////////////
// Day 5: Dark Mode Toggle
//////////////////////////////

const darkModeBtn = document.getElementById("dark-mode-btn");

darkModeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});