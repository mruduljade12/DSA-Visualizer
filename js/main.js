// Data Structure Information

const dataStructures = [

    {
        id: "array",
        name: "Array",
        icon: "[ ]",
        description:
            "Explore indexed elements, insertion, deletion and searching."
    },

    {
        id: "stack",
        name: "Stack",
        icon: "▤",
        description:
            "Understand Last In First Out using push, pop and peek operations."
    },

    {
        id: "queue",
        name: "Queue",
        icon: "→",
        description:
            "Explore FIFO, circular queue, priority queue and deque."
    },

    {
        id: "linked-list",
        name: "Linked List",
        icon: "⇄",
        description:
            "Visualize singly, doubly and circular linked lists."
    },

    {
        id: "hashmap",
        name: "HashMap",
        icon: "#",
        description:
            "Learn hashing, key-value storage and collision handling."
    },

    {
        id: "tree",
        name: "Tree",
        icon: "⑂",
        description:
            "Explore binary trees, BST, AVL trees and Red-Black trees."
    },

    {
        id: "heap",
        name: "Heap",
        icon: "△",
        description:
            "Understand Min Heap, Max Heap and heapify operations."
    },

    {
        id: "graph",
        name: "Graph",
        icon: "◎",
        description:
            "Explore vertices, edges, BFS and DFS traversal."
    },

    {
        id: "trie",
        name: "Trie",
        icon: "T",
        description:
            "Understand prefix trees and efficient word searching."
    }

];


// Selecting HTML Elements

const cardContainer = document.getElementById("cardContainer");

const searchInput = document.getElementById("searchInput");

const themeBtn = document.getElementById("themeBtn");

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

const stackPreview = document.getElementById("stackPreview");

const previewStatus = document.getElementById("previewStatus");


// Display Data Structure Cards

function displayCards(structures) {

    cardContainer.innerHTML = "";

    if (structures.length === 0) {

        cardContainer.innerHTML = `
            <p class="no-results">
                No data structure found.
            </p>
        `;

        return;
    }

    structures.forEach((structure) => {

        const card = document.createElement("article");

        card.classList.add("ds-card");

        card.innerHTML = `

            <div class="card-icon">
                ${structure.icon}
            </div>

            <h3>${structure.name}</h3>

            <p>${structure.description}</p>

            <span class="card-link">
                <a href="visualizer.html?type=${structure.id}"
   class="card-link">

    Visualize →

</a>
            </span>

        `;

        cardContainer.appendChild(card);

    });
}


// Search Functionality

searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value
        .toLowerCase()
        .trim();

    const filteredStructures = dataStructures.filter(
        (structure) => {

            return structure.name
                .toLowerCase()
                .includes(searchValue)

                ||

                structure.description
                .toLowerCase()
                .includes(searchValue);
        }
    );

    displayCards(filteredStructures);

});


// Mobile Navigation

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", isOpen);

});


// Close Menu After Clicking a Link

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// Theme Management

function loadTheme() {

    let savedTheme = "dark";

    try {

        savedTheme = localStorage.getItem("theme");

    } catch (error) {

        console.log("Theme storage unavailable.");

    }

    if (savedTheme === "light") {

        document.body.classList.add("light-theme");

        themeBtn.textContent = "☾";

    }

}


themeBtn.addEventListener("click", () => {

    const isLight =
        document.body.classList.toggle("light-theme");

    themeBtn.textContent = isLight ? "☾" : "☀";

    try {

        localStorage.setItem(
            "theme",
            isLight ? "light" : "dark"
        );

    } catch (error) {

        console.log("Theme could not be saved.");

    }

});


// Stack Preview Animation

const previewValues = [10, 20, 30, 40, 50];

let currentIndex = 0;

let isPushing = true;


function animateStack() {

    if (isPushing) {

        const value = previewValues[currentIndex];

        const element = document.createElement("div");

        element.classList.add("stack-element");

        element.textContent = value;

        stackPreview.appendChild(element);

        previewStatus.textContent = `push(${value})`;

        previewStatus.style.color = "var(--success-color)";

        currentIndex++;

        if (currentIndex === previewValues.length) {

            isPushing = false;

        }

    } else {

        const topElement = stackPreview.lastElementChild;

        if (!topElement) {
            return;
        }

        previewStatus.textContent =
            `pop() → ${topElement.textContent}`;

        previewStatus.style.color = "var(--danger-color)";

        topElement.classList.add("removing");

        setTimeout(() => {

            topElement.remove();

        }, 400);

        currentIndex--;

        if (currentIndex === 0) {

            isPushing = true;

        }

    }

}


// Initialize Website

displayCards(dataStructures);

loadTheme();

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    previewValues.forEach(() => animateStack());

} else {

    animateStack();

    setInterval(animateStack, 1500);

}