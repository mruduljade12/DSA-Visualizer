function initializeLinkedListModule(config) {

    // =====================================
    // INITIALIZATION
    // =====================================

    const list = new LinkedListModel(
        config.doubly,
        config.circular
    );

    const MAX_NODES = 20;

    const NODE_WIDTH = 150;

    const NODE_GAP = 75;

    const NODE_STEP = NODE_WIDTH + NODE_GAP;

    const START_X = 45;


    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // =====================================
    // STRUCTURE INFORMATION
    // =====================================

    document.getElementById(
        "structureTitle"
    ).textContent = config.title;

    document.getElementById(
        "structureDescription"
    ).textContent = config.description;

    document.getElementById(
        "explanation"
    ).innerHTML = config.explanation;


    // =====================================
    // COMPLEXITY TABLE
    // =====================================

    displayComplexity([

        {
            name: "Insert First",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Insert Last",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Insert Index",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Delete First",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Delete Last",
            time: config.doubly ? "O(1)" : "O(n)",
            space: "O(1)"
        },

        {
            name: "Delete Index",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Search",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Update Index",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Reverse",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Count",
            time: "O(1)",
            space: "O(1)"
        }

    ]);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="ll-wrapper">

            <div class="ll-information">

                <div class="ll-stat">

                    HEAD

                    <strong id="llHead">
                        NULL
                    </strong>

                </div>

                <div class="ll-stat">

                    TAIL

                    <strong id="llTail">
                        NULL
                    </strong>

                </div>

                <div class="ll-stat">

                    Nodes

                    <strong id="llCount">
                        0
                    </strong>

                </div>

            </div>

            <div class="ll-scroll" id="llScroll">

                <div class="ll-canvas"
                     id="llCanvas">
                </div>

            </div>

            <div class="ll-output" id="llOutput">

                HEAD → NULL

            </div>

        </div>

    `;


    // =====================================
    // CONTROL PANEL
    // =====================================

    controls.innerHTML = `

        <div class="ll-controls">

            <div class="ll-control-group">

                <h4>Input Values</h4>

                <div class="ll-control-row">

                    <input type="number"
                           id="llValue"
                           placeholder="Value"
                           aria-label="Node value"
                           min="-999"
                           max="999">

                    <input type="number"
                           id="llIndex"
                           placeholder="Index"
                           aria-label="Node index"
                           min="0">

                    <input type="number"
                           id="llTarget"
                           placeholder="After Value"
                           aria-label="Insert after value">

                </div>

                <p class="ll-input-help">

                    Index starts from 0.
                    Use After Value for Insert After.
                    Search and Delete Value use the Value field.

                </p>

            </div>

            <div class="ll-control-group">

                <h4>Insertion</h4>

                <div class="ll-control-row">

                    <button id="llInsertFirst"
                            class="control-btn btn-success">
                        Insert First
                    </button>

                    <button id="llInsertLast"
                            class="control-btn btn-success">
                        Insert Last
                    </button>

                    <button id="llInsertAt"
                            class="control-btn btn-success">
                        Insert at Index
                    </button>

                    <button id="llInsertAfter"
                            class="control-btn btn-success">
                        Insert After
                    </button>

                </div>

            </div>

            <div class="ll-control-group">

                <h4>Deletion</h4>

                <div class="ll-control-row">

                    <button id="llDeleteFirst"
                            class="control-btn btn-danger">
                        Delete First
                    </button>

                    <button id="llDeleteLast"
                            class="control-btn btn-danger">
                        Delete Last
                    </button>

                    <button id="llDeleteAt"
                            class="control-btn btn-danger">
                        Delete at Index
                    </button>

                    <button id="llDeleteValue"
                            class="control-btn btn-danger">
                        Delete Value
                    </button>

                </div>

            </div>

            <div class="ll-control-group">

                <h4>Search and Update</h4>

                <div class="ll-control-row">

                    <button id="llSearch"
                            class="control-btn btn-warning">
                        Search
                    </button>

                    <button id="llUpdate"
                            class="control-btn btn-primary">
                        Update
                    </button>

                    <button id="llCountBtn"
                            class="control-btn btn-primary">
                        Count Nodes
                    </button>

                </div>

            </div>

            <div class="ll-control-group">

                <h4>Traversal</h4>

                <div class="ll-control-row">

                    <button id="llForward"
                            class="control-btn btn-primary">
                        Forward
                    </button>

                    ${
                        config.doubly
                        ? `
                            <button id="llBackward"
                                    class="control-btn btn-primary">
                                Backward
                            </button>
                        `
                        : ""
                    }

                    <button id="llReverse"
                            class="control-btn btn-primary">
                        Reverse
                    </button>

                </div>

            </div>

            <div class="ll-control-group">

                <h4>Utilities</h4>

                <div class="ll-control-row">

                    <button id="llRandom"
                            class="control-btn btn-secondary">
                        Random
                    </button>

                    <button id="llClear"
                            class="control-btn btn-danger">
                        Clear
                    </button>

                </div>

            </div>

        </div>

    `;


    // =====================================
    // ELEMENT REFERENCES
    // =====================================

    const canvas = document.getElementById("llCanvas");

    const scrollArea = document.getElementById("llScroll");

    const output = document.getElementById("llOutput");

    const valueInput = document.getElementById("llValue");

    const indexInput = document.getElementById("llIndex");

    const targetInput = document.getElementById("llTarget");


    // =====================================
    // SVG ARROW CREATION
    // =====================================

    function createSVG(width) {

        const svg = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        svg.setAttribute("class", "ll-svg");

        svg.setAttribute("width", width);

        svg.setAttribute("height", "300");

        svg.setAttribute("aria-hidden", "true");

        svg.innerHTML = `

            <defs>

                <marker id="nextArrow"
                        markerWidth="8"
                        markerHeight="8"
                        refX="7"
                        refY="4"
                        orient="auto">

                    <path d="M0,0 L8,4 L0,8 Z"
                          fill="#818cf8"/>

                </marker>

                <marker id="prevArrow"
                        markerWidth="8"
                        markerHeight="8"
                        refX="7"
                        refY="4"
                        orient="auto">

                    <path d="M0,0 L8,4 L0,8 Z"
                          fill="#14b8a6"/>

                </marker>

            </defs>

        `;

        return svg;

    }


    function drawArrow(svg, pathData, previous, animate) {

        const path = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        path.setAttribute("d", pathData);

        path.setAttribute(
            "class",
            previous
                ? "ll-link ll-prev-link"
                : "ll-link ll-next-link"
        );

        path.setAttribute(
            "marker-end",
            previous
                ? "url(#prevArrow)"
                : "url(#nextArrow)"
        );

        if (animate) {

            path.setAttribute("pathLength", "1");

            path.classList.add("ll-link-animate");

        }

        svg.appendChild(path);

    }


    // =====================================
    // NODE POSITION
    // =====================================

    function nodeX(index) {

        return START_X + index * NODE_STEP;

    }


    // =====================================
    // DRAW CONNECTIONS
    // =====================================

    function drawConnections(svg, nodes, animate) {

        for (let i = 0; i < nodes.length - 1; i++) {

            const start = nodeX(i) + NODE_WIDTH;

            const end = nodeX(i + 1);

            const nextY = config.doubly ? 137 : 150;

            drawArrow(
                svg,
                `M ${start} ${nextY} L ${end} ${nextY}`,
                false,
                animate
            );

            if (config.doubly) {

                drawArrow(
                    svg,
                    `M ${end} 163 L ${start} 163`,
                    true,
                    animate
                );

            }

        }


        // Circular Connections

        if (config.circular && nodes.length > 0) {

            const first = nodeX(0);

            const last =
                nodeX(nodes.length - 1) + NODE_WIDTH;

            const nextPath = `

                M ${last} 137

                L ${last + 25} 137

                L ${last + 25} 265

                L ${first - 25} 265

                L ${first - 25} 137

                L ${first} 137

            `;

            drawArrow(
                svg,
                nextPath,
                false,
                animate
            );

            if (config.doubly) {

                const previousPath = `

                    M ${first} 163

                    L ${first - 38} 163

                    L ${first - 38} 25

                    L ${last + 38} 25

                    L ${last + 38} 163

                    L ${last} 163

                `;

                drawArrow(
                    svg,
                    previousPath,
                    true,
                    animate
                );

            }

        }

    }


    // =====================================
    // RENDER LINKED LIST
    // =====================================

    function renderList(animate = false) {

        canvas.innerHTML = "";

        const nodes = list.traverseForward();

        document.getElementById(
            "llHead"
        ).textContent = list.head?.address ?? "NULL";

        document.getElementById(
            "llTail"
        ).textContent = list.tail?.address ?? "NULL";

        document.getElementById(
            "llCount"
        ).textContent = list.size;

        updateSize(list.size);

        if (list.isEmpty()) {

            canvas.style.width = "100%";

            canvas.innerHTML = `

                <div class="ll-empty">

                    <strong>NULL</strong>

                    <span>Linked List is Empty</span>

                </div>

            `;

            output.textContent = "HEAD → NULL";

            return;

        }

        const width =
            START_X * 2 +
            nodes.length * NODE_WIDTH +
            (nodes.length - 1) * NODE_GAP;

        canvas.style.width = `${width}px`;

        const svg = createSVG(width);

        canvas.appendChild(svg);

        drawConnections(svg, nodes, animate);


        // Create Nodes

        nodes.forEach((node, index) => {

            const element = document.createElement("div");

            element.className = "ll-node";

            element.id = `ll-node-${index}`;

            element.style.left = `${nodeX(index)}px`;

            let label = "";

            let labelClass = "";

            if (list.size === 1) {

                label = "HEAD / TAIL";

                labelClass = "both";

            } else if (node === list.head) {

                label = "HEAD";

                labelClass = "head";

            } else if (node === list.tail) {

                label = "TAIL";

                labelClass = "tail";

            }

            const previousAddress =
                node.prev?.address ?? "NULL";

            const nextAddress =
                node.next?.address ?? "NULL";

            element.innerHTML = `

                <div class="ll-label ${labelClass}">

                    ${label}

                </div>

                <div class="ll-node-body">

                    ${
                        config.doubly
                        ? `
                            <div class="ll-field ll-pointer-field">

                                <span class="ll-field-label">
                                    PREV
                                </span>

                                <span class="ll-field-pointer">
                                    ${previousAddress}
                                </span>

                            </div>
                        `
                        : ""
                    }

                    <div class="ll-field">

                        <span class="ll-field-label">
                            DATA
                        </span>

                        <span class="ll-field-value">
                            ${node.data}
                        </span>

                    </div>

                    <div class="ll-field ll-pointer-field">

                        <span class="ll-field-label">
                            NEXT
                        </span>

                        <span class="ll-field-pointer">
                            ${nextAddress}
                        </span>

                    </div>

                </div>

                <div class="ll-address">
                    Address: ${node.address}
                </div>

                <div class="ll-index">
                    [${index}]
                </div>

            `;

            canvas.appendChild(element);

        });


        // Output

        const separator = config.doubly ? " ⇄ " : " → ";

        const values = nodes.map((node) => node.data);

        output.textContent =
            "HEAD → " +
            values.join(separator) +
            (config.circular ? " → HEAD" : " → NULL");

    }


    // =====================================
    // NODE HIGHLIGHTING
    // =====================================

    function getNodeElement(index) {

        return document.getElementById(
            `ll-node-${index}`
        );

    }


    function focusNode(index) {

        const node = getNodeElement(index);

        if (!node) return;

        const position =
            node.offsetLeft -
            scrollArea.clientWidth / 2 +
            NODE_WIDTH / 2;

        scrollArea.scrollTo({

            left: Math.max(0, position),

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"

        });

    }


    function highlightNode(index, state = "active") {

        const node = getNodeElement(index);

        if (!node) return;

        focusNode(index);

        node.classList.remove(
            "active",
            "found",
            "visited",
            "removing"
        );

        node.classList.add(state);

    }


    function clearHighlights() {

        document.querySelectorAll(".ll-node")
            .forEach((node) => {

                node.classList.remove(
                    "active",
                    "found",
                    "visited",
                    "removing",
                    "animate-insert",
                    "animate-delete"
                );

            });

    }


    // =====================================
    // INPUT VALIDATION
    // =====================================

    function readValue(input = valueInput) {

        const raw = input.value.trim();

        const value = Number(raw);

        if (
            raw === "" ||
            !Number.isInteger(value) ||
            value < -999 ||
            value > 999
        ) {

            showNotification(
                "Enter an integer between -999 and 999.",
                "error"
            );

            return null;

        }

        return value;

    }


    function readIndex(allowEnd = false) {

        const raw = indexInput.value.trim();

        const index = Number(raw);

        const maximum = allowEnd
            ? list.size
            : list.size - 1;

        if (maximum < 0) {

            showNotification(
                "Linked list is empty.",
                "error"
            );

            return null;

        }

        if (
            raw === "" ||
            !Number.isInteger(index) ||
            index < 0 ||
            index > maximum
        ) {

            showNotification(
                `Enter an index between 0 and ${maximum}.`,
                "error"
            );

            return null;

        }

        return index;

    }


    function checkEmpty() {

        if (list.isEmpty()) {

            showNotification(
                "Linked list is empty.",
                "error"
            );

            updateStatus("No nodes available.");

            return true;

        }

        return false;

    }


    // =====================================
    // OPERATION EXECUTION
    // =====================================

    async function execute(operation) {

        if (operationRunning) return;

        lockControls();

        clearHighlights();

        try {

            await operation();

        } finally {

            unlockControls();

        }

    }


    // =====================================
    // ANIMATED SEARCH HELPER
    // =====================================

    async function findValue(value, line = 2) {

        let current = list.head;

        for (let i = 0; i < list.size; i++) {

            highlightLine(line);

            highlightNode(i);

            updateStatus(
                `Comparing ${current.data} with ${value}.`
            );

            await delay(600);

            if (current.data === value) {

                highlightNode(i, "found");

                return i;

            }

            highlightNode(i, "visited");

            current = current.next;

        }

        return -1;

    }


    // =====================================
    // ANIMATED INDEX TRAVERSAL
    // =====================================

    async function visitUntil(index) {

        for (let i = 0; i <= index; i++) {

            highlightNode(i);

            updateStatus(`Visiting node at index ${i}.`);

            await delay(400);

            highlightNode(i, "visited");

        }

    }


    // =====================================
    // INSERTION
    // =====================================

    async function insert(mode) {

        if (list.size >= MAX_NODES) {

            showNotification(
                `Visualization limit is ${MAX_NODES} nodes.`,
                "error"
            );

            return;

        }

        const value = readValue();

        if (value === null) return;

        let index = 0;

        let target = null;

        if (mode === "last") {

            index = list.size;

        } else if (mode === "index") {

            index = readIndex(true);

            if (index === null) return;

        } else if (mode === "after") {

            target = readValue(targetInput);

            if (target === null) return;

        }

        await execute(async () => {

            displayPseudocode([

                "INSERT(value, position)",
                "newNode = CREATE_NODE(value)",
                "LOCATE insertion position",
                "CONNECT newNode to successor",
                "CONNECT predecessor or HEAD",
                config.doubly
                    ? "UPDATE PREV references"
                    : "UPDATE NEXT references",
                "UPDATE HEAD and TAIL",
                config.circular
                    ? "RESTORE circular connections"
                    : "TAIL.next = NULL",
                "size = size + 1"

            ]);

            highlightLine(1);

            updateStatus(
                `Preparing a new node containing ${value}.`
            );

            await delay(500);

            highlightLine(2);

            if (mode === "after") {

                const foundIndex =
                    await findValue(target);

                if (foundIndex === -1) {

                    showNotification(
                        `${target} was not found.`,
                        "error"
                    );

                    updateStatus("Insertion cancelled.");

                    return;

                }

                index = foundIndex + 1;

            } else if (
                mode === "index" &&
                index > 0 &&
                index < list.size
            ) {

                await visitUntil(index - 1);

            } else if (
                mode === "last" &&
                !list.isEmpty()
            ) {

                highlightNode(list.size - 1);

                await delay(400);

            }

            highlightLine(3);

            updateStatus("Connecting the new node.");

            await delay(400);

            const node = list.insertAt(index, value);

            highlightLine(4);

            renderList(true);

            const element = getNodeElement(index);

            element.classList.add("animate-insert");

            focusNode(index);

            await delay(600);

            highlightLine(5);

            highlightNode(index, "found");

            await delay(300);

            highlightLine(6);

            await delay(300);

            highlightLine(7);

            await delay(300);

            highlightLine(8);

            updateStatus(
                `${value} inserted at index ${index}. ` +
                `Address: ${node.address}.`
            );

            addHistory(
                `Insert(${index}, ${value})`
            );

            showNotification("Node inserted successfully.");

            valueInput.value = "";

        });

    }


    // =====================================
    // DELETION
    // =====================================

    async function remove(mode) {

        if (checkEmpty()) return;

        let index = 0;

        let target = null;

        if (mode === "last") {

            index = list.size - 1;

        } else if (mode === "index") {

            index = readIndex();

            if (index === null) return;

        } else if (mode === "value") {

            target = readValue();

            if (target === null) return;

        }

        await execute(async () => {

            displayPseudocode([

                "DELETE(position)",
                "IF HEAD == NULL RETURN EMPTY",
                "LOCATE target node",
                "SAVE target node",
                "BYPASS target node",
                "UPDATE HEAD and TAIL",
                config.circular
                    ? "RESTORE circular links"
                    : "RESTORE boundary links",
                "DISCONNECT removed node",
                "size = size - 1"

            ]);

            highlightLine(2);

            if (mode === "value") {

                index = await findValue(target);

                if (index === -1) {

                    updateStatus("Value not found.");

                    showNotification(
                        "Value not found.",
                        "error"
                    );

                    return;

                }

            } else if (
                index > 0 &&
                !(config.doubly && index === list.size - 1)
            ) {

                await visitUntil(index - 1);

            }

            highlightLine(3);

            highlightNode(index, "removing");

            const node = list.getNode(index);

            updateStatus(
                `Removing node containing ${node.data}.`
            );

            await delay(500);

            getNodeElement(index)
                .classList.add("animate-delete");

            await delay(550);

            highlightLine(4);

            const removed = list.deleteAt(index);

            renderList(true);

            await delay(400);

            highlightLine(5);

            await delay(250);

            highlightLine(6);

            await delay(250);

            highlightLine(7);

            await delay(250);

            highlightLine(8);

            updateStatus(
                `Deleted ${removed.data} from index ${index}.`
            );

            addHistory(
                `Delete(${index}) → ${removed.data}`
            );

            showNotification("Node deleted successfully.");

        });

    }


    // =====================================
    // SEARCH
    // =====================================

    async function search() {

        if (checkEmpty()) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            displayPseudocode([

                "SEARCH(value)",
                "current = HEAD",
                "REPEAT up to size times",
                "    IF current.data == value",
                "        RETURN current index",
                "    current = current.next",
                "RETURN -1"

            ]);

            highlightLine(1);

            await delay(300);

            const index = await findValue(value);

            if (index === -1) {

                highlightLine(6);

                updateStatus(
                    `${value} is not present in the list.`
                );

                addHistory(`Search(${value}) → Not Found`);

                showNotification(
                    "Element not found.",
                    "error"
                );

                return;

            }

            highlightLine(4);

            const node = list.getNode(index);

            updateStatus(
                `${value} found at index ${index}. ` +
                `Address: ${node.address}.`
            );

            addHistory(`Search(${value}) → Index ${index}`);

            showNotification(
                `Element found at index ${index}.`
            );

        });

    }


    // =====================================
    // UPDATE NODE
    // =====================================

    async function updateNode() {

        if (checkEmpty()) return;

        const index = readIndex();

        if (index === null) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            displayPseudocode([

                "UPDATE(index, value)",
                "current = HEAD",
                "MOVE to required index",
                "current.data = value",
                "RETURN SUCCESS"

            ]);

            highlightLine(2);

            await visitUntil(index);

            const oldValue = list.getNode(index).data;

            highlightLine(3);

            list.update(index, value);

            renderList();

            highlightNode(index, "found");

            await delay(600);

            highlightLine(4);

            updateStatus(
                `Updated ${oldValue} to ${value} at index ${index}.`
            );

            addHistory(
                `Update(${index}): ${oldValue} → ${value}`
            );

            showNotification("Node updated successfully.");

            valueInput.value = "";

        });

    }


    // =====================================
    // TRAVERSAL
    // =====================================

    async function traverse(backward = false) {

        if (checkEmpty()) return;

        if (backward && !config.doubly) return;

        await execute(async () => {

            const nodes = backward
                ? list.traverseBackward()
                : list.traverseForward();

            displayPseudocode([

                backward
                    ? "BACKWARD_TRAVERSAL()"
                    : "FORWARD_TRAVERSAL()",

                backward
                    ? "current = TAIL"
                    : "current = HEAD",

                "REPEAT size times",

                "    PRINT current.data",

                backward
                    ? "    current = current.prev"
                    : "    current = current.next",

                "END"

            ]);

            const visited = [];

            highlightLine(1);

            for (let i = 0; i < nodes.length; i++) {

                const index = backward
                    ? list.size - 1 - i
                    : i;

                highlightLine(2);

                highlightNode(index);

                updateStatus(
                    `Visiting node ${nodes[i].data}.`
                );

                await delay(500);

                highlightLine(3);

                visited.push(nodes[i].data);

                output.textContent =
                    `Traversal: ${visited.join(" → ")}`;

                highlightNode(index, "visited");

                highlightLine(4);

                await delay(350);

            }

            highlightLine(5);

            updateStatus("Traversal completed.");

            addHistory(
                `${backward ? "Backward" : "Forward"}: ` +
                visited.join(" → ")
            );

            showNotification("Traversal completed.");

        });

    }


    // =====================================
    // REVERSE LINKED LIST
    // =====================================

    async function reverseList() {

        if (checkEmpty()) return;

        if (list.size === 1) {

            showNotification(
                "A single node is already reversed.",
                "info"
            );

            return;

        }

        await execute(async () => {

            displayPseudocode([

                "REVERSE()",
                "previous = NULL",
                "current = HEAD",
                "REPEAT size times",
                "    nextNode = current.next",
                "    current.next = previous",

                config.doubly
                    ? "    current.prev = nextNode"
                    : "    KEEP saved nextNode",

                "    previous = current",
                "    current = nextNode",
                "SWAP HEAD and TAIL",
                "RESTORE boundary connections"

            ]);

            const nodes = list.traverseForward();

            let previous = null;

            highlightLine(1);

            await delay(300);

            for (let i = 0; i < nodes.length; i++) {

                const current = nodes[i];

                const element = getNodeElement(i);

                highlightNode(i);

                highlightLine(4);

                updateStatus(
                    `Saving NEXT reference of ${current.data}.`
                );

                await delay(350);

                highlightLine(5);

                const pointerFields =
                    element.querySelectorAll(
                        ".ll-field-pointer"
                    );

                const nextField =
                    pointerFields[pointerFields.length - 1];

                nextField.textContent =
                    previous?.address ?? "NULL";

                if (config.doubly) {

                    highlightLine(6);

                    pointerFields[0].textContent =
                        current.next?.address ?? "NULL";

                }

                updateStatus(
                    `Reversing pointers of node ${current.data}.`
                );

                await delay(500);

                highlightLine(7);

                previous = current;

                highlightNode(i, "visited");

                highlightLine(8);

                await delay(250);

            }

            highlightLine(9);

            list.reverse();

            renderList(true);

            scrollArea.scrollLeft = 0;

            await delay(600);

            highlightLine(10);

            updateStatus("Linked list reversed successfully.");

            addHistory("Reverse Linked List");

            showNotification("Linked list reversed.");

        });

    }


    // =====================================
    // COUNT NODES
    // =====================================

    function countNodes() {

        displayPseudocode([

            "COUNT()",
            "RETURN size"

        ]);

        highlightLine(1);

        const count = list.count();

        updateStatus(`Total number of nodes: ${count}.`);

        addHistory(`Count() → ${count}`);

        showNotification(
            `Total nodes: ${count}`,
            "info"
        );

    }


    // =====================================
    // RANDOM LINKED LIST
    // =====================================

    async function randomList() {

        await execute(async () => {

            list.clear();

            renderList();

            displayPseudocode([

                "RANDOM_LIST()",
                "CLEAR existing list",
                "REPEAT 5 times",
                "    value = RANDOM(1, 99)",
                "    INSERT_LAST(value)"

            ]);

            const values = [];

            for (let i = 0; i < 5; i++) {

                highlightLine(3);

                const value =
                    Math.floor(Math.random() * 99) + 1;

                values.push(value);

                highlightLine(4);

                list.insertLast(value);

                renderList(true);

                focusNode(i);

                getNodeElement(i)
                    .classList.add("animate-insert");

                updateStatus(
                    `Creating node with value ${value}.`
                );

                await delay(600);

            }

            renderList();

            scrollArea.scrollLeft = 0;

            updateStatus("Random linked list generated.");

            addHistory(
                `Random List: [${values.join(", ")}]`
            );

            showNotification("Random list generated.");

        });

    }


    // =====================================
    // CLEAR LINKED LIST
    // =====================================

    async function clearList() {

        if (checkEmpty()) return;

        await execute(async () => {

            displayPseudocode([

                "CLEAR()",
                "WHILE size > 0",
                "    DELETE_FIRST()",
                "HEAD = NULL",
                "TAIL = NULL"

            ]);

            while (!list.isEmpty()) {

                highlightLine(1);

                highlightNode(0, "removing");

                updateStatus(
                    `Disconnecting node ${list.head.data}.`
                );

                await delay(300);

                getNodeElement(0)
                    .classList.add("animate-delete");

                await delay(550);

                highlightLine(2);

                list.deleteFirst();

                renderList(true);

            }

            highlightLine(4);

            updateStatus("Linked list cleared.");

            addHistory("Clear Linked List");

            showNotification("Linked list cleared.");

        });

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("llInsertFirst")
        .addEventListener("click", () => insert("first"));

    document.getElementById("llInsertLast")
        .addEventListener("click", () => insert("last"));

    document.getElementById("llInsertAt")
        .addEventListener("click", () => insert("index"));

    document.getElementById("llInsertAfter")
        .addEventListener("click", () => insert("after"));


    document.getElementById("llDeleteFirst")
        .addEventListener("click", () => remove("first"));

    document.getElementById("llDeleteLast")
        .addEventListener("click", () => remove("last"));

    document.getElementById("llDeleteAt")
        .addEventListener("click", () => remove("index"));

    document.getElementById("llDeleteValue")
        .addEventListener("click", () => remove("value"));


    document.getElementById("llSearch")
        .addEventListener("click", search);

    document.getElementById("llUpdate")
        .addEventListener("click", updateNode);

    document.getElementById("llCountBtn")
        .addEventListener("click", countNodes);


    document.getElementById("llForward")
        .addEventListener("click", () => traverse(false));

    if (config.doubly) {

        document.getElementById("llBackward")
            .addEventListener("click", () => traverse(true));

    }


    document.getElementById("llReverse")
        .addEventListener("click", reverseList);

    document.getElementById("llRandom")
        .addEventListener("click", randomList);

    document.getElementById("llClear")
        .addEventListener("click", clearList);


    // Keyboard Support

    valueInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter" && !operationRunning) {

            insert("last");

        }

    });


    // =====================================
    // INITIAL RENDERING
    // =====================================

    renderList();

    updateStatus(
        `${config.title} initialized successfully.`
    );

}