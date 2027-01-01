// Read URL Parameter

const urlParameters =
    new URLSearchParams(window.location.search);

const currentStructure =
    urlParameters.get("type") || "stack";


// Registered Data Structures

const structureModules = {

    // Stack

    "stack": initializeStack,

    // Array

    "array": initializeArray,

    // Queue

    "queue": initializeLinearQueue,

    "circular-queue": initializeCircularQueue,

    "priority-queue": initializePriorityQueue,

    "deque": initializeDeque,

    // Linked List

    "linked-list": initializeSinglyLinkedList,

    "doubly-linked-list": initializeDoublyLinkedList,

    "circular-linked-list": initializeCircularLinkedList,

    "doubly-circular-linked-list":
        initializeDoublyCircularLinkedList,

    // HashMap

    "hashmap": initializeHashMap,

    // Trees

    "tree": initializeBinaryTree,

    "bst": initializeBST,

    "avl-tree": initializeAVLTree,

    "red-black-tree": initializeRedBlackTree,

    "trie": initializeTrie,

    // Heap

    "heap": initializeMinHeap,

    "max-heap": initializeMaxHeap,

    // Graph

    "graph": initializeGraph

};


// Initialize Theme

function initializeTheme() {

    const themeBtn =
        document.getElementById("themeBtn");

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

    themeBtn.addEventListener("click", () => {

        const lightMode =
            document.body.classList.toggle("light-theme");

        themeBtn.textContent =
            lightMode ? "☾" : "☀";

        try {

            localStorage.setItem(
                "theme",
                lightMode ? "light" : "dark"
            );

        } catch (error) {

            console.log("Unable to save theme.");

        }

    });

}


// Load Selected Data Structure

function loadStructure() {

    const selectedItem = sidebarData
        .flatMap((category) => category.items)
        .find((item) => item.id === currentStructure);

    const title =
        selectedItem ? selectedItem.name : "Unknown Structure";

    document.title =
        `${title} | DSA Visualizer`;

    if (
        Object.prototype.hasOwnProperty.call(
            structureModules,
            currentStructure
        )
    ) {

        structureModules[currentStructure]();

    } else {

        document.getElementById(
            "structureTitle"
        ).textContent = title;

        document.getElementById(
            "structureDescription"
        ).textContent =
            "This visualization is under development.";

        document.getElementById(
            "visualizationArea"
        ).innerHTML = `

            <div style="text-align:center">

                <h2>Coming Soon</h2>

                <p class="empty-message">
                    This module will be available
                    in an upcoming phase.
                </p>

                <a href="visualizer.html?type=stack"
                   class="primary-btn">

                    Try Stack Visualization

                </a>

            </div>

        `;

        updateStatus("Module under development.");

    }

}


// Initialize Dashboard

initializeTheme();

initializeSidebar(currentStructure);

initializeSpeedController();

initializeHistory();

loadStructure();