const header = document.getElementById("main-header");
console.log("getElementById:", header);

// getElementsByClassName - returns HTMLCollection (live)
const contents = document.getElementsByClassName("content");
console.log("getElementsByClassName:", contents);

// getElementsByTagName - returns HTMLCollection (live)
const paragraphs = document.getElementsByTagName("p");
console.log("getElementsByTagName:", paragraphs);

// querySelector - returns first match
const firstLink = document.querySelector(".nav-link");
console.log("querySelector:", firstLink);

// querySelectorAll - returns NodeList (static)
const allLinks = document.querySelectorAll(".nav-link");
console.log("querySelectorAll:", allLinks);

// Practice: Select these elements
// 1. The h1 element
const h1 = document.querySelector("h1");
console.log("H1 element:", h1);

// 2. All elements with class "content"
console.log("All content elements:", contents);

// 3. The form with id "contact-form"
const form = document.getElementById("contact-form");
console.log("Contact form:", form);

// 4. The email input
const emailInput = document.getElementById("email");
console.log("Email input:", emailInput);

// 5. All list items in the nav
const navItems = document.querySelectorAll("nav li");
console.log("Nav list items:", navItems);

// 6. The first .nav-link
console.log("First nav link:", firstLink);

// 7. The last paragraph
console.log("Last paragraph:", paragraphs[paragraphs.length - 1]);

// Task 9.2: Traversing the DOM

const navInsideHeader = header.querySelector("nav");
console.log("Nav inside header:", navInsideHeader);

const firstNavLink = document.querySelector(".nav-link");
const parentLi = firstNavLink.parentElement;
console.log("Parent li of first nav-link:", parentLi);

 
const article = document.querySelector("article");
const nextSection = article.nextElementSibling;
console.log("Next sibling of article (section):", nextSection);


const ul = document.querySelector("ul.nav-list");
const liChildren = ul.children;
console.log("All li children of ul:", liChildren);


const footer = document.querySelector("footer");
const bodyFromFooter = footer.parentElement;
console.log("Parent of footer (body):", bodyFromFooter);

// Task 9.3: Modifying Content

// Select the h1 element (DOM Practice title)
h1.textcontent = document.querySelector("h1");

// Reading text
console.log("h1.textContent:", h1.textContent);  
console.log("h1.innerText:", h1.innerText);    

// Modifying text
h1.textContent = "DOM Practice - Updated Title";

 // Select the article
const articleUpdated = document.querySelector("article");

// Reading HTML
console.log("ArticleUpdated innerHTML:", article.innerHTML);

// Modifying HTML
articleUpdated.innerHTML = `
    <h2>Updated Article</h2>
    <p>This is new content inside the article.</p>
`;

 // ---------------- Task 9.3: Exercise 3 - Attributes ----------------

// Select the first nav-link
const Link = document.querySelector(".nav-link");

// Get attribute
console.log(firstLink.getAttribute("href"));
console.log(firstLink.href);  

// Set attribute
firstLink.setAttribute("href", "https://example.com");
firstLink.href = "https://example.com";  

// Check attribute
console.log(firstLink.hasAttribute("target"));

// Remove attribute
firstLink.removeAttribute("target");

// <element data-id="123" data-category="tech">
const element = document.querySelector("[data-id]");
if (element) {
console.log(element.dataset.id);        
console.log(element.dataset.category);  
element.dataset.newAttr = "value"; } 



const container = document.querySelector(".container");

// Inline styles
container.style.backgroundColor = "#f0f0f0";
container.style.padding = "30px";
container.style.borderRadius = "8px";

// Multiple styles (use classes instead when possible!)
Object.assign(container.style, {
    backgroundColor: "#333",
    color: "white",
    padding: "20px"
});


// Create new element
const newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new paragraph!";
newParagraph.className = "content highlight";

// Add to the page
article.appendChild(newParagraph);  

// Insert before another element
const firstParagraph = article.querySelector("p");
article.insertBefore(newParagraph, firstParagraph);   

// Modern insertion methods
article.prepend(newParagraph);         
article.append(newParagraph);          
firstParagraph.before(newParagraph);   
firstParagraph.after(newParagraph);  

// Remove an element
footer.remove();

// Remove child
const nav = document.querySelector("nav");
const lastLink = nav.querySelector("li:last-child");
lastLink.parentElement.removeChild(lastLink);

// Clear all children
while (article.firstChild) {
    article.removeChild(article.firstChild);
}

const navItem = document.querySelector(".nav-link").parentElement;
const clone = navItem.cloneNode(true);  
clone.querySelector("a").textContent = "New Link";
document.querySelector(".nav-list").appendChild(clone);

// --- Add Nav Item Function -

// Use existing nav list
const navList = document.querySelector(".nav-list");

// Function to create and add a new nav item
function addNavItem(text, href) {
    // Create li element
    const li = document.createElement("li");

    // Create a element inside li
    const a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    a.className = "nav-link";

    // Append a to li
    li.appendChild(a);

    // Append li to nav list
    navList.appendChild(li);
}

// Example usage
addNavItem("Blog", "/blog");
addNavItem("Portfolio", "/portfolio");



const button = document.createElement("button");
button.textContent = "Click Me";
document.body.appendChild(button);

// Adding event listeners
button.addEventListener("click", function() {
    console.log("Button clicked!");
});

// Arrow function
button.addEventListener("click", () => {
    console.log("Clicked again!");
});

// Named function 
function handleClick() {
    console.log("Handled!");
}
button.addEventListener("click", handleClick);

// Remove event listener
button.removeEventListener("click", handleClick);


const mouseButton = document.getElementById("mouse-btn");  

// Click event
mouseButton.addEventListener("click", function(event) {
    console.log("Event Type:", event.type);  
});

// Double-click event
mouseButton.addEventListener("dblclick", function(event) {
    console.log("Event Type:", event.type);  
});

// Mouse enters the button
mouseButton.addEventListener("mouseenter", function(event) {
    console.log("Event Type:", event.type);  
});

// Mouse leaves the button
mouseButton.addEventListener("mouseleave", function(event) {
    console.log("Event Type:", event.type);  
});


const keyboardInput = document.getElementById("keyboard-input");

// keydown
keyboardInput.addEventListener("keydown", function(event) {
    console.log("Event Type:", event.type); 
});

// keyup
keyboardInput.addEventListener("keyup", function(event) {
    console.log("Event Type:", event.type); 
});

// keypress
keyboardInput.addEventListener("keypress", function(event) {
    console.log("Event Type:", event.type); 
});

const nameInput = document.getElementById("name");

// submit event
form.addEventListener("submit", function(event) {
    event.preventDefault(); 
    console.log("Event Type:", event.type); 
});

// focus event
nameInput.addEventListener("focus", function(event) {
    console.log("Event Type:", event.type); 
});

// blur event
nameInput.addEventListener("blur", function(event) {
    console.log("Event Type:", event.type); 
});

 // Window Events

// load event
window.addEventListener("load", function(event) {
    console.log("Event Type:", event.type); // load
});

// resize event
window.addEventListener("resize", function(event) {
    console.log("Event Type:", event.type); // resize
});

// scroll event
window.addEventListener("scroll", function(event) {
    console.log("Event Type:", event.type); // scroll
});


 // Click Counter
let count = 0;

const countBtn = document.getElementById("count-btn");
const countDisplay = document.getElementById("count");

if(countBtn && countDisplay) {  
    countBtn.addEventListener("click", function() {
        count++;
        countDisplay.textContent = count;
    });
}

document.addEventListener("click", function(event) {
    console.log("Target element:", event.target);      
    console.log("Current target:", event.currentTarget);  
    console.log("Event type:", event.type);               
    console.log("Mouse position:", event.clientX, event.clientY); 

});
document.addEventListener("keydown", function(event) {
    console.log("Key pressed:", event.key);      // "a", "Enter", "Escape", etc.
    console.log("Code:", event.code);            // "KeyA", "Enter", etc.
    console.log("Shift pressed?", event.shiftKey);
    console.log("Ctrl pressed?", event.ctrlKey);
    console.log("Alt pressed?", event.altKey);
});

document.addEventListener("keydown", function(event) {

    const form = document.getElementById("contact-form");
    form.addEventListener("submit",function(e) {
        e.preventDefault();
        console.log("form submitted");

    })

    
    if (event.ctrlKey && event.key === "s") {
        event.preventDefault(); 
        alert("Saved!");
    }

    
    if (event.key === "Escape") {
        const inputs = form.querySelectorAll("input");
        inputs.forEach(function(input) {
            input.value = "";
        });
    }

    if (event.ctrlKey && event.key === "Enter") {
        event.preventDefault(); 
        form.requestSubmit();
    }

});

document.getElementById("grandparent").addEventListener("click", () => {
    console.log("Grandparent clicked");
});

document.getElementById("parent").addEventListener("click", () => {
    console.log("Parent clicked");
});

document.getElementById("child").addEventListener("click", () => {
    console.log("Child clicked");
});

const items = document.querySelector(".nav-list");

items.addEventListener("click", function(event) {
    const clicked = event.target; 

    if (clicked.classList.contains("nav-link")) {
        event.preventDefault();  
        console.log("You clicked nav link:", clicked.textContent);
    }
});

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();
    if (taskText === "") return; // skip empty tasks

    // 1. Create li
    const li = document.createElement("li");
    li.textContent = taskText;

    // 2. Add delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    li.appendChild(delBtn);

    // 3. Append to ul
    taskList.appendChild(li);

    // 4. Clear input
    taskInput.value = "";
});

taskList.addEventListener("click", function(event) {
    const clicked = event.target;

    // 1. If delete button → remove task
    if (clicked.classList.contains("delete-btn")) {
        clicked.parentElement.remove(); // removes the li
        return;
    }

    // 2. If li text → toggle completed class
    if (clicked.tagName === "LI") {
        clicked.classList.toggle("completed");
    }
});

const contactForm = document.getElementById("contact-form");
const contactName = document.getElementById("name");
const contactEmail = document.getElementById("email");

contactName.addEventListener("input", function(event) {
    const value = event.target.value.trim();
    if (value.length < 2) {
        showError(contactName, "Name must be at least 2 characters");
    } else {
        clearError(contactName);
    }
});

contactEmail.addEventListener("input", function(event) {
    const value = event.target.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
        showError(contactEmail, "Please enter a valid email");
    } else {
        clearError(contactEmail);
    }
});

// Form submission 
form.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameValue.length >= 2 && emailRegex.test(emailValue)) {
        console.log("Form submitted successfully!");
        form.reset(); 
    } else {
        console.log("Please fix errors before submitting");
    }
});

