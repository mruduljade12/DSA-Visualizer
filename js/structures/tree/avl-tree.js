function initializeAVLTree() {

    // =====================================
    // INITIALIZATION
    // =====================================

    const tree = new AVLModel();

    const MAX_NODES = 31;

    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // =====================================
    // STRUCTURE INFORMATION
    // =====================================

    document.getElementById(
        "structureTitle"
    ).textContent = "AVL Tree";

    document.getElementById(
        "structureDescription"
    ).textContent =
        "A self-balancing Binary Search Tree with automatic rotations.";

    document.getElementById(
        "explanation"
    ).innerHTML = `

        <strong>AVL Tree</strong>

        <br><br>

        An AVL Tree maintains the BST ordering
        property and balances every node.

        <br><br>

        <strong>Balance Factor</strong>

        <br>

        BF = Left Height - Right Height

        <br><br>

        A balanced node has a balance factor
        of -1, 0 or +1.

        <br><br>

        <strong>LL Case</strong>

        <br>

        Perform a right rotation.

        <br><br>

        <strong>RR Case</strong>

        <br>

        Perform a left rotation.

        <br><br>

        <strong>LR Case</strong>

        <br>

        Left rotation followed by right rotation.

        <br><br>

        <strong>RL Case</strong>

        <br>

        Right rotation followed by left rotation.

        <br><br>

        The height of an empty subtree is -1.
        The height of a leaf node is 0.

    `;


    // =====================================
    // COMPLEXITY
    // =====================================

    displayComplexity([

        {
            name: "Insert",
            time: "O(log n)",
            space: "O(log n)"
        },

        {
            name: "Delete",
            time: "O(log n)",
            space: "O(log n)"
        },

        {
            name: "Search",
            time: "O(log n)",
            space: "O(log n)"
        },

        {
            name: "Left Rotation",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Right Rotation",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Balance Factor",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Traversal",
            time: "O(n)",
            space: "O(n)"
        },

        {
            name: "Validate AVL",
            time: "O(n)",
            space: "O(log n)"
        }

    ]);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="tree-wrapper">

            <div class="avl-statistics">

                <div class="avl-stat">

                    <span>Root</span>

                    <strong id="avlRoot">
                        NULL
                    </strong>

                </div>

                <div class="avl-stat">

                    <span>Height</span>

                    <strong id="avlHeight">
                        -1
                    </strong>

                </div>

                <div class="avl-stat">

                    <span>Rotations</span>

                    <strong id="avlRotations">
                        0
                    </strong>

                </div>

                <div class="avl-stat">

                    <span>Balance</span>

                    <strong id="avlStatus"
                            class="balanced">
                        Valid
                    </strong>

                </div>

            </div>


            <div class="tree-toolbar">

                <div class="tree-toolbar-actions">

                    <button id="avlZoomOut"
                            class="tree-tool-btn"
                            aria-label="Zoom out">
                        −
                    </button>

                    <span id="treeZoomValue"
                          class="tree-zoom-value">
                        100%
                    </span>

                    <button id="avlZoomIn"
                            class="tree-tool-btn"
                            aria-label="Zoom in">
                        +
                    </button>

                    <button id="avlFit"
                            class="tree-tool-btn">
                        Fit
                    </button>

                </div>

                <span class="tree-hint">
                    BF = Balance Factor | H = Height
                </span>

            </div>


            <div class="tree-canvas">

                <svg id="avlSVG"
                     class="tree-svg"
                     aria-label="AVL tree visualization">
                </svg>

            </div>


            <div class="avl-legend">

                <div>
                    <span class="avl-dot avl-normal"></span>
                    Normal
                </div>

                <div>
                    <span class="avl-dot avl-invalid"></span>
                    Unbalanced
                </div>

                <div>
                    <span class="avl-dot avl-pivot-color"></span>
                    Pivot
                </div>

                <div>
                    <span class="avl-dot avl-valid"></span>
                    Balanced
                </div>

            </div>


            <div class="avl-balance-panel">

                <h4>Balance Factor Calculation</h4>

                <div class="avl-calculation"
                     id="avlCalculation">

                    Select a node to view its balance factor.

                </div>

            </div>


            <div class="avl-rotation-panel">

                <h4>Rotation Analysis</h4>

                <div id="avlRotationMessage"
                     class="avl-rotation-message">

                    No rotation performed.

                </div>

                <div id="avlRotationHistory"
                     class="avl-history">
                </div>

            </div>


            <div class="tree-output"
                 id="avlOutput">

                Traversal output will appear here.

            </div>

        </div>

    `;


    // =====================================
    // OPERATION CONTROLS
    // =====================================

    controls.innerHTML = `

        <div class="tree-controls">

            <div class="tree-control-group">

                <h4>Basic Operations</h4>

                <div class="tree-control-row">

                    <input type="number"
                           id="avlInput"
                           placeholder="Enter value"
                           aria-label="AVL node value"
                           min="-999"
                           max="999">

                    <button id="avlInsert"
                            class="control-btn btn-success">
                        Insert
                    </button>

                    <button id="avlDelete"
                            class="control-btn btn-danger">
                        Delete
                    </button>

                    <button id="avlSearch"
                            class="control-btn btn-warning">
                        Search
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Rotation Demonstrations</h4>

                <div class="tree-control-row">

                    <button id="avlLL"
                            class="avl-example-btn">
                        LL Rotation
                    </button>

                    <button id="avlRR"
                            class="avl-example-btn">
                        RR Rotation
                    </button>

                    <button id="avlLR"
                            class="avl-example-btn">
                        LR Rotation
                    </button>

                    <button id="avlRL"
                            class="avl-example-btn">
                        RL Rotation
                    </button>

                </div>

                <span class="tree-hint">

                    Each demonstration replaces the current tree.

                </span>

            </div>


            <div class="tree-control-group">

                <h4>Tree Traversals</h4>

                <div class="tree-control-row">

                    <button id="avlInorder"
                            class="control-btn btn-primary">
                        Inorder
                    </button>

                    <button id="avlPreorder"
                            class="control-btn btn-primary">
                        Preorder
                    </button>

                    <button id="avlPostorder"
                            class="control-btn btn-primary">
                        Postorder
                    </button>

                    <button id="avlLevelOrder"
                            class="control-btn btn-primary">
                        Level Order
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Tree Properties</h4>

                <div class="tree-control-row">

                    <button id="avlBalanceBtn"
                            class="control-btn btn-primary">
                        Balance Factor
                    </button>

                    <button id="avlHeightBtn"
                            class="control-btn btn-primary">
                        Height
                    </button>

                    <button id="avlMinBtn"
                            class="control-btn btn-warning">
                        Minimum
                    </button>

                    <button id="avlMaxBtn"
                            class="control-btn btn-warning">
                        Maximum
                    </button>

                    <button id="avlLeavesBtn"
                            class="control-btn btn-primary">
                        Leaf Nodes
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Utilities</h4>

                <div class="tree-control-row">

                    <button id="avlValidate"
                            class="control-btn btn-primary">
                        Validate AVL
                    </button>

                    <button id="avlRandom"
                            class="control-btn btn-secondary">
                        Random
                    </button>

                    <button id="avlClear"
                            class="control-btn btn-danger">
                        Clear
                    </button>

                </div>

            </div>

        </div>

    `;


    // =====================================
    // REFERENCES
    // =====================================

    const input =
        document.getElementById("avlInput");

    const output =
        document.getElementById("avlOutput");

    const calculation =
        document.getElementById("avlCalculation");

    const rotationMessage =
        document.getElementById("avlRotationMessage");

    const rotationHistory =
        document.getElementById("avlRotationHistory");


    // =====================================
    // TREE RENDERER
    // =====================================

    const renderer = new TreeRenderer(

        "avlSVG",

        selectNode

    );

    renderer.horizontalGap = 100;

    renderer.verticalGap = 135;


    // =====================================
    // BALANCE INFORMATION
    // =====================================

    function showCalculation(node) {

        if (!node) return;

        const leftHeight = tree.height(node.left);

        const rightHeight = tree.height(node.right);

        const balance = leftHeight - rightHeight;

        const valid = Math.abs(balance) <= 1;

        calculation.innerHTML = `

            Node = ${node.data}

            <br>

            Left Subtree Height = ${leftHeight}

            <br>

            Right Subtree Height = ${rightHeight}

            <br>

            BF = ${leftHeight} - (${rightHeight})

            <br>

            <strong class="${valid ? "" : "danger"}">

                Balance Factor = ${balance}

                <br>

                ${valid ? "Balanced" : "Unbalanced"}

            </strong>

        `;

    }


    // =====================================
    // SELECT NODE
    // =====================================

    function selectNode(node) {

        clearNodeStates();

        renderer.highlight(node, "active");

        showCalculation(node);

        const parent = tree.getParent(node);

        output.textContent =

            `Node: ${node.data} | ` +

            `Parent: ${parent?.data ?? "NULL"} | ` +

            `Left: ${node.left?.data ?? "NULL"} | ` +

            `Right: ${node.right?.data ?? "NULL"} | ` +

            `Depth: ${tree.depth(node)}`;

        updateStatus(
            `Selected node ${node.data}.`
        );

    }


    // =====================================
    // ADD HEIGHT AND BALANCE LABELS
    // =====================================

    function addNodeLabels() {

        const nodes = tree.preorder();

        for (const node of nodes) {

            const element =
                renderer.nodeElements.get(node.id);

            if (!element) continue;

            const leftHeight = tree.height(node.left);

            const rightHeight = tree.height(node.right);

            const balance = leftHeight - rightHeight;

            const height = 1 + Math.max(
                leftHeight,
                rightHeight
            );

            const balanceLabel =
                renderer.createSVG("text", {

                    x: 0,

                    y: 43,

                    "text-anchor": "middle",

                    class: Math.abs(balance) > 1

                        ? "avl-balance-label invalid"

                        : "avl-balance-label"

                });

            balanceLabel.textContent =
                `BF:${balance}`;

            const heightLabel =
                renderer.createSVG("text", {

                    x: 0,

                    y: 58,

                    "text-anchor": "middle",

                    class: "avl-height-label"

                });

            heightLabel.textContent =
                `H:${height}`;

            element.appendChild(balanceLabel);

            element.appendChild(heightLabel);

            if (Math.abs(balance) > 1) {

                element.classList.add("avl-unbalanced");

            }

        }

    }


    // =====================================
    // UPDATE STATISTICS
    // =====================================

    function updateStatistics() {

        document.getElementById(
            "avlRoot"
        ).textContent = tree.root?.data ?? "NULL";

        document.getElementById(
            "avlHeight"
        ).textContent = tree.height();

        document.getElementById(
            "avlRotations"
        ).textContent = tree.rotationCount;

        const status =
            document.getElementById("avlStatus");

        // Calculate structural balance independently
        // during intermediate animation steps.

        const balanced = tree.preorder().every(
            (node) => {

                return Math.abs(

                    tree.height(node.left) -

                    tree.height(node.right)

                ) <= 1;

            }
        );

        status.textContent =
            balanced ? "Valid" : "Unbalanced";

        status.className =
            balanced ? "balanced" : "unbalanced";

        updateSize(tree.size);

    }


    // =====================================
    // RENDER AVL TREE
    // =====================================

    function renderTree(animate = false) {

        renderer.render(tree.root, animate);

        if (tree.root) {

            renderer.treeHeight += 35;

            addNodeLabels();

        }

        renderer.fitToScreen();

        updateStatistics();

    }


    // =====================================
    // CLEAR HIGHLIGHTS
    // =====================================

    function clearNodeStates() {

        renderer.clearHighlights();

        renderer.nodeElements.forEach((element) => {

            element.classList.remove(

                "avl-pivot",

                "avl-balanced"

            );

        });

    }


    // =====================================
    // ROTATION MESSAGE
    // =====================================

    function setRotationMessage(message, state = "") {

        rotationMessage.className =
            `avl-rotation-message ${state}`;

        rotationMessage.textContent = message;

    }


    // =====================================
    // ROTATION HISTORY
    // =====================================

    function addRotationHistory(type, direction, oldValue, newValue) {

        const item = document.createElement("div");

        item.className = "avl-history-item";

        const title = document.createElement("strong");

        title.textContent =
            `${type} • ${direction.toUpperCase()} rotation`;

        const description =
            document.createElement("span");

        description.textContent =
            `Subtree root: ${oldValue} → ${newValue}`;

        item.appendChild(title);

        item.appendChild(description);

        rotationHistory.prepend(item);

        addHistory(
            `${type}: ${direction} rotation at ${oldValue}`
        );

    }


    // =====================================
    // INPUT VALIDATION
    // =====================================

    function getValue() {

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


    function checkEmpty() {

        if (tree.isEmpty()) {

            showNotification(
                "AVL tree is empty.",
                "error"
            );

            updateStatus("AVL tree is empty.");

            return true;

        }

        return false;

    }


    // =====================================
    // EXECUTE OPERATION
    // =====================================

    async function execute(operation) {

        if (operationRunning) return;

        lockControls();

        clearNodeStates();

        try {

            await operation();

        } finally {

            unlockControls();

        }

    }


    // =====================================
    // INSERTION AND DELETION PSEUDOCODE
    // =====================================

    function displayOperationCode(mode) {

        displayPseudocode([

            `${mode.toUpperCase()}(value)`,

            "COMPARE value with current node",

            mode === "insert"
                ? "INSERT using BST rules"
                : "DELETE using BST rules",

            "UPDATE node height",

            "BF = height(left) - height(right)",

            "IF BF > 1 AND left.BF >= 0",

            "    RIGHT_ROTATE(node)",

            "IF BF < -1 AND right.BF <= 0",

            "    LEFT_ROTATE(node)",

            "IF BF > 1 AND left.BF < 0",

            "    LEFT_ROTATE(node.left)",

            "    RIGHT_ROTATE(node)",

            "IF BF < -1 AND right.BF > 0",

            "    RIGHT_ROTATE(node.right)",

            "    LEFT_ROTATE(node)",

            "RETURN balanced subtree"

        ]);

    }


    // =====================================
    // ROTATION PSEUDOCODE LINE
    // =====================================

    function getRotationLine(type, direction) {

        if (type === "LL") return 6;

        if (type === "RR") return 8;

        if (type === "LR") {

            return direction === "left" ? 10 : 11;

        }

        if (type === "RL") {

            return direction === "right" ? 13 : 14;

        }

        return 15;

    }


    // =====================================
    // SMOOTH ROTATION ANIMATION
    // =====================================

    async function animateRotation() {

        // Capture existing on-screen positions.

        const oldPositions = new Map();

        renderer.nodeElements.forEach((element, id) => {

            const matrix = element.getScreenCTM();

            if (matrix) {

                oldPositions.set(id, {

                    x: matrix.e,

                    y: matrix.f

                });

            }

        });


        // Render the new tree structure.

        renderTree(false);

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {

            return;

        }

        const animations = [];

        renderer.nodeElements.forEach((element, id) => {

            const previous = oldPositions.get(id);

            if (!previous) return;

            const matrix = element.getScreenCTM();

            if (!matrix) return;

            const position = renderer.positions.get(id);

            const dx =
                (previous.x - matrix.e) / renderer.scale;

            const dy =
                (previous.y - matrix.f) / renderer.scale;

            const animation = element.animate(

                [

                    {

                        transform:
                            `translate(
                                ${position.x + dx}px,
                                ${position.y + dy}px
                            )`

                    },

                    {

                        transform:
                            `translate(
                                ${position.x}px,
                                ${position.y}px
                            )`

                    }

                ],

                {

                    duration: 850 / animationSpeed,

                    easing: "ease-in-out"

                }

            );

            animations.push(animation.finished);

        });


        // Fade in the new connecting edges.

        renderer.edgeElements.forEach((edge) => {

            const animation = edge.animate(

                [

                    { opacity: 0 },

                    { opacity: 0.15, offset: 0.5 },

                    { opacity: 1 }

                ],

                {

                    duration: 850 / animationSpeed,

                    easing: "ease-in-out"

                }

            );

            animations.push(animation.finished);

        });

        await Promise.all(animations);

    }


    // =====================================
    // GENERATOR STEP VISUALIZATION
    // =====================================

    async function visualizeSteps(generator, mode) {

        displayOperationCode(mode);

        let result = generator.next();

        while (!result.done) {

            const step = result.value;

            switch (step.action) {


                // =========================
                // COMPARISON
                // =========================

                case "compare":

                    clearNodeStates();

                    highlightLine(1);

                    renderer.highlight(
                        step.node,
                        "active"
                    );

                    if (step.value < step.node.data) {

                        updateStatus(
                            `${step.value} < ${step.node.data}. Move left.`
                        );

                    } else if (step.value > step.node.data) {

                        updateStatus(
                            `${step.value} > ${step.node.data}. Move right.`
                        );

                    } else {

                        updateStatus(
                            `Found node ${step.node.data}.`
                        );

                    }

                    await delay(450);

                    break;


                // =========================
                // INSERTION
                // =========================

                case "insert":

                    highlightLine(2);

                    renderTree(true);

                    renderer.highlight(
                        step.node,
                        "found"
                    );

                    updateStatus(
                        `Inserted ${step.node.data}. Checking balance.`
                    );

                    await delay(700);

                    break;


                // =========================
                // DUPLICATE
                // =========================

                case "duplicate":

                    renderer.highlight(
                        step.node,
                        "active"
                    );

                    updateStatus("Duplicate value rejected.");

                    showNotification(
                        "Value already exists.",
                        "error"
                    );

                    break;


                // =========================
                // BALANCE FACTOR
                // =========================

                case "checkBalance":

                    clearNodeStates();

                    highlightLine(4);

                    showCalculation(step.node);

                    if (Math.abs(step.balance) > 1) {

                        const element =
                            renderer.nodeElements.get(
                                step.node.id
                            );

                        element?.classList.add(
                            "avl-unbalanced"
                        );

                        updateStatus(
                            `Node ${step.node.data} is unbalanced. BF = ${step.balance}.`
                        );

                        setRotationMessage(
                            `Imbalance detected at node ${step.node.data}.`,
                            "rotating"
                        );

                        await delay(900);

                    } else {

                        renderer.highlight(
                            step.node,
                            "found"
                        );

                        updateStatus(
                            `Node ${step.node.data} is balanced. BF = ${step.balance}.`
                        );

                        await delay(400);

                    }

                    break;


                // =========================
                // BEFORE ROTATION
                // =========================

                case "beforeRotation":

                    clearNodeStates();

                    highlightLine(

                        getRotationLine(
                            step.type,
                            step.direction
                        )

                    );

                    showCalculation(step.node);

                    const pivotElement =
                        renderer.nodeElements.get(
                            step.pivot.id
                        );

                    pivotElement?.classList.add(
                        "avl-pivot"
                    );

                    setRotationMessage(

                        `${step.type} case: Performing a ` +
                        `${step.direction} rotation at ` +
                        `${step.node.data}. Pivot = ${step.pivot.data}.`,

                        "rotating"

                    );

                    updateStatus(
                        `Before ${step.direction} rotation.`
                    );

                    await delay(1000);

                    break;


                // =========================
                // AFTER ROTATION
                // =========================

                case "afterRotation":

                    await animateRotation();

                    const balancedElement =
                        renderer.nodeElements.get(
                            step.node.id
                        );

                    balancedElement?.classList.add(
                        "avl-balanced"
                    );

                    showCalculation(step.node);

                    addRotationHistory(

                        step.type,

                        step.direction,

                        step.oldRoot.data,

                        step.node.data

                    );

                    setRotationMessage(

                        `${step.direction.toUpperCase()} rotation completed. ` +
                        `New subtree root is ${step.node.data}.`,

                        "completed"

                    );

                    updateStatus(
                        `After rotation: subtree root is ${step.node.data}.`
                    );

                    await delay(850);

                    break;


                // =========================
                // DELETE TARGET
                // =========================

                case "target":

                    highlightLine(2);

                    renderer.highlight(
                        step.node,
                        "active"
                    );

                    updateStatus(
                        `Preparing to delete ${step.node.data}.`
                    );

                    await delay(500);

                    break;


                // =========================
                // SUCCESSOR SEARCH
                // =========================

                case "successorSearch":

                    renderer.highlight(
                        step.node,
                        "active"
                    );

                    updateStatus(
                        "Searching for inorder successor."
                    );

                    await delay(450);

                    break;


                case "successor":

                    renderer.highlight(
                        step.node,
                        "found"
                    );

                    updateStatus(
                        `Inorder successor is ${step.node.data}.`
                    );

                    await delay(700);

                    break;


                case "replace":

                    renderTree();

                    renderer.highlight(
                        step.node,
                        "found"
                    );

                    updateStatus(
                        `Copied successor value ${step.node.data}.`
                    );

                    await delay(500);

                    break;


                // =========================
                // REMOVE NODE
                // =========================

                case "remove":

                    renderer.highlight(
                        step.node,
                        "removing"
                    );

                    updateStatus(
                        `Removing node ${step.node.data}.`
                    );

                    await delay(600);

                    break;


                case "removed":

                    renderTree();

                    updateStatus(
                        "Node removed. Checking ancestor balance."
                    );

                    await delay(500);

                    break;

            }

            result = generator.next();

        }

        highlightLine(15);

        renderTree();

        return result.value;

    }


    // =====================================
    // INSERT
    // =====================================

    async function insert() {

        const value = getValue();

        if (value === null) return;

        if (tree.size >= MAX_NODES) {

            showNotification(
                `Visualization limit is ${MAX_NODES} nodes.`,
                "error"
            );

            return;

        }

        await execute(async () => {

            const oldRotations = tree.rotationCount;

            setRotationMessage("Checking tree balance.");

            const inserted = await visualizeSteps(

                tree.insertSteps(value),

                "insert"

            );

            if (!inserted) {

                setRotationMessage("Insertion cancelled.");

                return;

            }

            const rotations =
                tree.rotationCount - oldRotations;

            if (rotations === 0) {

                setRotationMessage(
                    "Tree is balanced. No rotation required.",
                    "completed"
                );

            }

            const node = tree.search(value).node;

            renderer.highlight(node, "found");

            updateStatus(
                `${value} inserted. Rotations performed: ${rotations}.`
            );

            output.textContent =
                `Inserted ${value} | Rotations: ${rotations}`;

            addHistory(
                `Insert(${value}) → ${rotations} rotations`
            );

            showNotification("Node inserted successfully.");

            input.value = "";

        });

    }


    // =====================================
    // DELETE
    // =====================================

    async function deleteNode() {

        if (checkEmpty()) return;

        const value = getValue();

        if (value === null) return;

        await execute(async () => {

            const oldRotations = tree.rotationCount;

            setRotationMessage("Checking tree balance.");

            const deleted = await visualizeSteps(

                tree.deleteSteps(value),

                "delete"

            );

            if (!deleted) {

                updateStatus("Node not found.");

                setRotationMessage("Deletion cancelled.");

                showNotification(
                    "Node does not exist.",
                    "error"
                );

                return;

            }

            const rotations =
                tree.rotationCount - oldRotations;

            if (rotations === 0) {

                setRotationMessage(
                    "No rotation required after deletion.",
                    "completed"
                );

            }

            output.textContent =
                `Deleted ${value} | Rotations: ${rotations}`;

            updateStatus(
                `${value} deleted. AVL balance restored.`
            );

            addHistory(
                `Delete(${value}) → ${rotations} rotations`
            );

            showNotification("Node deleted.");

            input.value = "";

            if (tree.isEmpty()) {

                calculation.textContent =
                    "Tree is empty.";

            }

        });

    }


    // =====================================
    // SEARCH
    // =====================================

    async function search() {

        if (checkEmpty()) return;

        const value = getValue();

        if (value === null) return;

        await execute(async () => {

            displayPseudocode([

                "SEARCH(value)",
                "current = root",
                "WHILE current != NULL",
                "    IF value == current.data RETURN current",
                "    IF smaller MOVE left",
                "    ELSE MOVE right",
                "RETURN NOT FOUND"

            ]);

            const result = tree.search(value);

            const visited = [];

            for (const node of result.path) {

                renderer.highlight(node, "active");

                visited.push(node.data);

                output.textContent =
                    `Search: ${visited.join(" → ")}`;

                if (value === node.data) {

                    highlightLine(3);

                } else if (value < node.data) {

                    highlightLine(4);

                } else {

                    highlightLine(5);

                }

                updateStatus(
                    `Comparing ${value} with ${node.data}.`
                );

                await delay(600);

                renderer.highlight(node, "visited");

            }

            if (result.node) {

                renderer.highlight(
                    result.node,
                    "found"
                );

                showCalculation(result.node);

                updateStatus(
                    `${value} found after ${visited.length} comparisons.`
                );

                addHistory(`Search(${value}) → Found`);

                showNotification("Node found.");

            } else {

                highlightLine(6);

                updateStatus("Node not found.");

                addHistory(`Search(${value}) → Not Found`);

                showNotification(
                    "Node not found.",
                    "error"
                );

            }

        });

    }


    // =====================================
    // ROTATION EXAMPLES
    // =====================================

    const rotationExamples = {

        LL: [30, 20, 10],

        RR: [10, 20, 30],

        LR: [30, 10, 20],

        RL: [10, 30, 20]

    };


    async function demonstrateRotation(type) {

        await execute(async () => {

            tree.clear();

            rotationHistory.innerHTML = "";

            renderTree();

            const values = rotationExamples[type];

            output.textContent =
                `${type} Example: ${values.join(" → ")}`;

            setRotationMessage(
                `Starting ${type} rotation demonstration.`
            );

            await delay(600);

            for (const value of values) {

                updateStatus(
                    `Inserting ${value}.`
                );

                await visualizeSteps(

                    tree.insertSteps(value),

                    "insert"

                );

                await delay(500);

            }

            updateStatus(
                `${type} rotation demonstration completed.`
            );

            output.textContent =
                `${type}: [${values.join(", ")}] | ` +
                `New root = ${tree.root.data} | ` +
                `Rotations = ${tree.rotationCount}`;

            addHistory(
                `${type} demonstration completed`
            );

            showNotification(
                `${type} rotation completed.`
            );

        });

    }


    // =====================================
    // TRAVERSAL
    // =====================================

    async function traverse(type) {

        if (checkEmpty()) return;

        await execute(async () => {

            const definitions = {

                inorder: {

                    name: "Inorder",

                    code: [

                        "INORDER(node)",
                        "IF node == NULL RETURN",
                        "INORDER(node.left)",
                        "VISIT(node)",
                        "INORDER(node.right)"

                    ],

                    line: 3

                },

                preorder: {

                    name: "Preorder",

                    code: [

                        "PREORDER(node)",
                        "IF node == NULL RETURN",
                        "VISIT(node)",
                        "PREORDER(node.left)",
                        "PREORDER(node.right)"

                    ],

                    line: 2

                },

                postorder: {

                    name: "Postorder",

                    code: [

                        "POSTORDER(node)",
                        "IF node == NULL RETURN",
                        "POSTORDER(node.left)",
                        "POSTORDER(node.right)",
                        "VISIT(node)"

                    ],

                    line: 4

                },

                levelOrder: {

                    name: "Level Order",

                    code: [

                        "LEVEL_ORDER(root)",
                        "ENQUEUE(root)",
                        "WHILE queue is not empty",
                        "    node = DEQUEUE()",
                        "    VISIT(node)",
                        "    ENQUEUE existing children"

                    ],

                    line: 4

                }

            };

            const definition = definitions[type];

            displayPseudocode(definition.code);

            const nodes = tree[type]();

            const values = [];

            for (const node of nodes) {

                highlightLine(definition.line);

                renderer.highlight(node, "active");

                updateStatus(
                    `Visiting node ${node.data}.`
                );

                await delay(450);

                values.push(node.data);

                output.textContent =
                    `${definition.name}: ${values.join(" → ")}`;

                renderer.highlight(node, "visited");

                await delay(250);

            }

            addHistory(
                `${definition.name}: ${values.join(", ")}`
            );

            updateStatus(
                `${definition.name} traversal completed.`
            );

            showNotification("Traversal completed.");

        });

    }


    // =====================================
    // BALANCE FACTOR
    // =====================================

    function showBalanceFactor() {

        if (checkEmpty()) return;

        const value = getValue();

        if (value === null) return;

        const node = tree.search(value).node;

        if (!node) {

            showNotification(
                "Node not found.",
                "error"
            );

            return;

        }

        clearNodeStates();

        displayPseudocode([

            "BALANCE_FACTOR(node)",
            "left = HEIGHT(node.left)",
            "right = HEIGHT(node.right)",
            "RETURN left - right"

        ]);

        highlightLine(3);

        renderer.highlight(node, "active");

        showCalculation(node);

        const balance = tree.getBalanceFactor(node);

        updateStatus(
            `Balance factor of ${value} is ${balance}.`
        );

        addHistory(
            `BalanceFactor(${value}) → ${balance}`
        );

    }


    // =====================================
    // SHOW HEIGHT
    // =====================================

    function showHeight() {

        displayPseudocode([

            "HEIGHT(root)",
            "IF root == NULL RETURN -1",
            "RETURN root.nodeHeight"

        ]);

        highlightLine(tree.root ? 2 : 1);

        const height = tree.getHeight(tree.root);

        output.textContent =
            `AVL Tree Height = ${height}`;

        updateStatus(
            `Tree height is ${height}.`
        );

        addHistory(`Height() → ${height}`);

        showNotification(
            `Height: ${height}`,
            "info"
        );

    }


    // =====================================
    // MINIMUM AND MAXIMUM
    // =====================================

    async function showExtreme(minimum) {

        if (checkEmpty()) return;

        await execute(async () => {

            const direction = minimum
                ? "left"
                : "right";

            const name = minimum
                ? "Minimum"
                : "Maximum";

            displayPseudocode([

                `${name.toUpperCase()}()`,
                "current = root",
                `WHILE current.${direction} != NULL`,
                `    current = current.${direction}`,
                "RETURN current.data"

            ]);

            let current = tree.root;

            while (current) {

                highlightLine(2);

                renderer.highlight(current, "active");

                updateStatus(
                    `Checking node ${current.data}.`
                );

                await delay(500);

                if (!current[direction]) break;

                highlightLine(3);

                renderer.highlight(current, "visited");

                current = current[direction];

            }

            highlightLine(4);

            renderer.highlight(current, "found");

            output.textContent =
                `${name} value = ${current.data}`;

            updateStatus(
                `${name} value is ${current.data}.`
            );

            addHistory(
                `${name}() → ${current.data}`
            );

        });

    }


    // =====================================
    // LEAF NODES
    // =====================================

    async function showLeaves() {

        if (checkEmpty()) return;

        await execute(async () => {

            displayPseudocode([

                "FIND_LEAVES(node)",
                "IF node == NULL RETURN",
                "IF left == NULL AND right == NULL",
                "    VISIT(node)",
                "RECURSE on children"

            ]);

            const leaves = tree.getLeaves();

            const values = [];

            for (const node of leaves) {

                highlightLine(3);

                renderer.highlight(node, "leaf");

                values.push(node.data);

                output.textContent =
                    `Leaf Nodes: ${values.join(", ")}`;

                await delay(450);

            }

            updateStatus(
                `Total leaf nodes: ${leaves.length}.`
            );

            addHistory(
                `Leaves: ${values.join(", ")}`
            );

        });

    }


    // =====================================
    // VALIDATE AVL
    // =====================================

    async function validateAVL() {

        await execute(async () => {

            displayPseudocode([

                "VALIDATE_AVL(root)",
                "CHECK BST ordering",
                "VISIT nodes in postorder",
                "CALCULATE balance factor",
                "CHECK absolute BF <= 1",
                "VERIFY stored heights",
                "RETURN result"

            ]);

            const nodes = tree.postorder();

            highlightLine(1);

            const validBST = tree.validateBST();

            if (!validBST) {

                updateStatus("BST ordering is invalid.");

                showNotification(
                    "Invalid BST ordering.",
                    "error"
                );

                return;

            }

            for (const node of nodes) {

                highlightLine(3);

                renderer.highlight(node, "active");

                showCalculation(node);

                await delay(350);

                const balance =
                    tree.getBalanceFactor(node);

                highlightLine(4);

                if (Math.abs(balance) > 1) {

                    updateStatus(
                        `Unbalanced node detected: ${node.data}.`
                    );

                    showNotification(
                        "Invalid AVL Tree.",
                        "error"
                    );

                    return;

                }

                renderer.highlight(node, "found");

            }

            highlightLine(5);

            const valid = tree.validateAVL();

            highlightLine(6);

            output.textContent =
                `Valid AVL Tree = ${valid}`;

            updateStatus(
                valid
                    ? "All nodes satisfy AVL properties."
                    : "AVL validation failed."
            );

            addHistory(`Validate AVL → ${valid}`);

            showNotification(

                valid ? "Valid AVL Tree." : "Invalid AVL Tree.",

                valid ? "success" : "error"

            );

        });

    }


    // =====================================
    // RANDOM AVL TREE
    // =====================================

    async function randomTree() {

        await execute(async () => {

            tree.clear();

            rotationHistory.innerHTML = "";

            setRotationMessage(
                "Generating random AVL Tree."
            );

            renderTree();

            const values = new Set();

            while (values.size < 7) {

                values.add(
                    Math.floor(Math.random() * 90) + 10
                );

            }

            for (const value of values) {

                await visualizeSteps(

                    tree.insertSteps(value),

                    "insert"

                );

            }

            output.textContent =
                `Inserted: ${[...values].join(", ")}`;

            updateStatus(
                `Random AVL Tree generated. ` +
                `Rotations: ${tree.rotationCount}.`
            );

            if (tree.rotationCount === 0) {

                setRotationMessage(
                    "No rotations required.",
                    "completed"
                );

            }

            addHistory(
                `Random AVL: ${[...values].join(", ")}`
            );

            showNotification("Random AVL Tree generated.");

        });

    }


    // =====================================
    // CLEAR TREE
    // =====================================

    async function clearTree() {

        await execute(async () => {

            displayPseudocode([

                "CLEAR_AVL()",
                "VISIT nodes in postorder",
                "root = NULL",
                "size = 0",
                "rotationCount = 0"

            ]);

            const nodes = tree.postorder();

            highlightLine(1);

            for (const node of nodes) {

                renderer.highlight(node, "removing");

                await delay(150);

            }

            tree.clear();

            renderTree();

            rotationHistory.innerHTML = "";

            calculation.textContent =
                "Select a node to view its balance factor.";

            output.textContent =
                "Traversal output will appear here.";

            setRotationMessage("No rotation performed.");

            highlightLine(4);

            updateStatus("AVL Tree cleared.");

            addHistory("Clear AVL Tree");

            showNotification("AVL Tree cleared.");

        });

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("avlInsert")
        .addEventListener("click", insert);

    document.getElementById("avlDelete")
        .addEventListener("click", deleteNode);

    document.getElementById("avlSearch")
        .addEventListener("click", search);


    // Rotation Examples

    document.getElementById("avlLL")
        .addEventListener("click", () => {

            demonstrateRotation("LL");

        });

    document.getElementById("avlRR")
        .addEventListener("click", () => {

            demonstrateRotation("RR");

        });

    document.getElementById("avlLR")
        .addEventListener("click", () => {

            demonstrateRotation("LR");

        });

    document.getElementById("avlRL")
        .addEventListener("click", () => {

            demonstrateRotation("RL");

        });


    // Traversals

    document.getElementById("avlInorder")
        .addEventListener("click", () => {

            traverse("inorder");

        });

    document.getElementById("avlPreorder")
        .addEventListener("click", () => {

            traverse("preorder");

        });

    document.getElementById("avlPostorder")
        .addEventListener("click", () => {

            traverse("postorder");

        });

    document.getElementById("avlLevelOrder")
        .addEventListener("click", () => {

            traverse("levelOrder");

        });


    // Tree Properties

    document.getElementById("avlBalanceBtn")
        .addEventListener("click", showBalanceFactor);

    document.getElementById("avlHeightBtn")
        .addEventListener("click", showHeight);

    document.getElementById("avlMinBtn")
        .addEventListener("click", () => {

            showExtreme(true);

        });

    document.getElementById("avlMaxBtn")
        .addEventListener("click", () => {

            showExtreme(false);

        });

    document.getElementById("avlLeavesBtn")
        .addEventListener("click", showLeaves);


    // Utilities

    document.getElementById("avlValidate")
        .addEventListener("click", validateAVL);

    document.getElementById("avlRandom")
        .addEventListener("click", randomTree);

    document.getElementById("avlClear")
        .addEventListener("click", clearTree);


    // Zoom Controls

    document.getElementById("avlZoomIn")
        .addEventListener("click", () => {

            renderer.zoom(1.2);

        });

    document.getElementById("avlZoomOut")
        .addEventListener("click", () => {

            renderer.zoom(0.8);

        });

    document.getElementById("avlFit")
        .addEventListener("click", () => {

            renderer.fitToScreen();

        });


    // Keyboard Support

    input.addEventListener("keydown", (event) => {

        if (
            event.key === "Enter" &&
            !operationRunning
        ) {

            insert();

        }

    });


    // Responsive Canvas

    const resizeObserver = new ResizeObserver(() => {

        renderer.fitToScreen();

    });

    resizeObserver.observe(renderer.svg);


    // =====================================
    // INITIALIZATION
    // =====================================

    renderTree();

    updateStatus(
        "AVL Tree initialized. Insert a value or select a rotation example."
    );

}