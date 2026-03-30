// 1. Select the h1 element
const h1 = document.querySelector("h1");
console.log("h1:", h1);

// 2. All elements with class "content"
const contents = document.querySelectorAll(".content");
console.log("contents:", contents);

// 3. The form with id "contact-form"
const form = document.getElementById("contact-form");
console.log("form:", form);

// 4. The email input
const emailInput = document.getElementById("email");
console.log("emailInput:", emailInput);

// 5. All list items in the nav
const navItems = document.querySelectorAll("nav li");
console.log("navItems:", navItems);

// 6. The first nav-link
const firstLink = document.querySelector(".nav-link");
console.log("firstLink:", firstLink);

// 7. The last paragraph
const lastParagraph = document.querySelector("article p:last-of-type");
console.log("lastParagraph:", lastParagraph);