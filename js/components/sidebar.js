const sidebarData = [

    {
        category: "Linear Structures",

        items: [
            {
                id: "array",
                name: "Array",
                icon: "[ ]"
            },
            {
                id: "stack",
                name: "Stack",
                icon: "▤"
            }
        ]
    },

    {
        category: "Queues",

        items: [
            {
                id: "queue",
                name: "Linear Queue",
                icon: "→"
            },
            {
                id: "circular-queue",
                name: "Circular Queue",
                icon: "↻"
            },
            {
                id: "priority-queue",
                name: "Priority Queue",
                icon: "↑"
            },
            {
                id: "deque",
                name: "Deque",
                icon: "↔"
            }
        ]
    },

    {
        category: "Linked Lists",

        items: [
            {
                id: "linked-list",
                name: "Singly Linked List",
                icon: "→"
            },
            {
                id: "doubly-linked-list",
                name: "Doubly Linked List",
                icon: "⇄"
            },
            {
                id: "circular-linked-list",
                name: "Circular Linked List",
                icon: "↻"
            },
            {
                id: "doubly-circular-linked-list",
                name: "Doubly Circular LL",
                icon: "⟳"
            }
        ]
    },

    {
        category: "Hashing",

        items: [
            {
                id: "hashmap",
                name: "HashMap",
                icon: "#"
            }
        ]
    },

    {
        category: "Trees",

        items: [
            {
                id: "tree",
                name: "Binary Tree",
                icon: "⑂"
            },
            {
                id: "bst",
                name: "Binary Search Tree",
                icon: "⑂"
            },
            {
                id: "avl-tree",
                name: "AVL Tree",
                icon: "⑂"
            },
            {
                id: "red-black-tree",
                name: "Red-Black Tree",
                icon: "⑂"
            },
            {
                id: "trie",
                name: "Trie",
                icon: "T"
            }
        ]
    },

    {
        category: "Heaps",

        items: [
            {
                id: "heap",
                name: "Min Heap",
                icon: "△"
            },
            {
                id: "max-heap",
                name: "Max Heap",
                icon: "▽"
            }
        ]
    },

    {
        category: "Graphs",

        items: [
            {
                id: "graph",
                name: "Graph",
                icon: "◎"
            }
        ]
    }

];


function initializeSidebar(currentStructure) {

    const sidebarMenu =
        document.getElementById("sidebarMenu");

    const sidebar =
        document.getElementById("sidebar");

    const sidebarToggle =
        document.getElementById("sidebarToggle");

    sidebarMenu.innerHTML = "";

    sidebarData.forEach((category) => {

        const categoryElement =
            document.createElement("div");

        categoryElement.className = "sidebar-category";

        const title = document.createElement("p");

        title.className = "category-title";

        title.textContent = category.category;

        categoryElement.appendChild(title);

        category.items.forEach((item) => {

            const link = document.createElement("a");

            link.href =
                `visualizer.html?type=${item.id}`;

            link.className = "sidebar-item";

            if (currentStructure === item.id) {

                link.classList.add("active");

                link.setAttribute("aria-current", "page");

            }

            link.innerHTML = `

                <span class="sidebar-icon">
                    ${item.icon}
                </span>

                <span>
                    ${item.name}
                </span>

            `;

            categoryElement.appendChild(link);

        });

        sidebarMenu.appendChild(categoryElement);

    });


    function updateSidebarState() {

        const visible =
            !sidebar.classList.contains("hidden");

        sidebarToggle.setAttribute(
            "aria-expanded",
            visible
        );

    }


    sidebarToggle.addEventListener("click", () => {

        sidebar.classList.toggle("hidden");

        updateSidebarState();

    });


    const mobileScreen =
        window.matchMedia("(max-width: 900px)");

    function handleScreenChange() {

        sidebar.classList.toggle(
            "hidden",
            mobileScreen.matches
        );

        updateSidebarState();

    }

    handleScreenChange();

    mobileScreen.addEventListener(
        "change",
        handleScreenChange
    );

}