function initializeRedBlackTree() {

    // =====================================
    // INITIALIZATION
    // =====================================

    const tree = new RedBlackModel();

    const MAX_NODES = 31;

    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // =====================================
    // PAGE INFORMATION
    // =====================================

    document.getElementById(
        "structureTitle"
    ).textContent = "Red-Black Tree";

    document.getElementById(
        "structureDescription"
    ).textContent =
        "A self-balancing Binary Search Tree using colors and rotations.";

    document.getElementById(
        "explanation"
    ).innerHTML = `

        <strong>Red-Black Tree</strong>

        <br><br>

        A Red-Black Tree maintains balance
        using node colors and rotations.

        <br><br>

        <strong>Properties</strong>

        <br><br>

        1. Every node is red or black.

        <br><br>

        2. The root is black.

        <br><br>

        3. NIL leaves are black.

        <br><br>

        4. A red node cannot have a red child.

        <br><br>

        5. Every path to a descendant NIL leaf
        has equal black height.

        <br><br>

        <strong>Insertion</strong>

        <br>

        A new node is inserted as red.
        Violations are resolved using
        recoloring and rotations.

        <br><br>

        <strong>Deletion</strong>

        <br>

        Removing a black node may require
        additional balancing.

        <br><br>

        <strong>Black Height</strong>

        <br>

        Counts black nodes below the selected
        node, including the final NIL leaf.

    `;


    // =====================================
    // COMPLEXITY TABLE
    // =====================================

    displayComplexity([

        {
            name: "Insert",
            time: "O(log n)",
            space: "O(1)*"
        },

        {
            name: "Delete",
            time: "O(log n)",
            space: "O(1)*"
        },

        {
            name: "Search",
            time: "O(log n)",
            space: "O(log n)"
        },

        {
            name: "Rotation",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Recolor",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Minimum",
            time: "O(log n)",
            space: "O(1)"
        },

        {
            name: "Maximum",
            time: "O(log n)",
            space: "O(1)"
        },

        {
            name: "Traversal",
            time: "O(n)",
            space: "O(n)"
        },

        {
            name: "Validation",
            time: "O(n)",
            space: "O(log n)"
        }

    ]);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="tree-wrapper">

            <div class="rb-statistics">

                <div class="rb-stat">

                    <span>Root</span>

                    <strong id="rbRoot">NULL</strong>

                </div>

                <div class="rb-stat">

                    <span>Black Height</span>

                    <strong id="rbBlackHeight">0</strong>

                </div>

                <div class="rb-stat">

                    <span>Rotations</span>

                    <strong id="rbRotations">0</strong>

                </div>

                <div class="rb-stat">

                    <span>Recolorings</span>

                    <strong id="rbRecolors">0</strong>

                </div>

            </div>


            <div class="tree-toolbar">

                <div class="tree-toolbar-actions">

                    <button id="rbZoomOut"
                            class="tree-tool-btn"
                            aria-label="Zoom out">
                        −
                    </button>

                    <span id="treeZoomValue"
                          class="tree-zoom-value">
                        100%
                    </span>

                    <button id="rbZoomIn"
                            class="tree-tool-btn"
                            aria-label="Zoom in">
                        +
                    </button>

                    <button id="rbFit"
                            class="tree-tool-btn">
                        Fit
                    </button>

                </div>

                <label class="rb-toggle">

                    <input type="checkbox"
                           id="rbShowNil"
                           checked>

                    Show NIL Nodes

                </label>

            </div>


            <div class="tree-canvas">

                <svg id="rbSVG"
                     class="tree-svg"
                     aria-label="Red-Black Tree">
                </svg>

            </div>


            <div class="rb-legend">

                <div>
                    <span class="rb-dot rb-red-dot"></span>
                    Red
                </div>

                <div>
                    <span class="rb-dot rb-black-dot"></span>
                    Black
                </div>

                <div>
                    <span class="rb-dot rb-yellow-dot"></span>
                    Current
                </div>

                <div>
                    <span class="rb-dot rb-purple-dot"></span>
                    Parent
                </div>

                <div>
                    <span class="rb-dot rb-cyan-dot"></span>
                    Uncle
                </div>

                <div>
                    <span class="rb-dot rb-orange-dot"></span>
                    Grandparent
                </div>

            </div>


            <div class="rb-panel">

                <h4>Red-Black Properties</h4>

                <div class="rb-property-list"
                     id="rbProperties">
                </div>

            </div>


            <div class="rb-panel">

                <h4>Balancing Analysis</h4>

                <div class="rb-analysis"
                     id="rbAnalysis">

                    Insert a node to begin.

                </div>

            </div>


            <div class="rb-panel">

                <h4>Rotation and Recoloring History</h4>

                <div class="rb-history"
                     id="rbHistory">

                    <p class="empty-message">
                        No balancing operations.
                    </p>

                </div>

            </div>


            <div class="tree-node-information"
                 id="rbNodeInfo">

                Select a node to view its information.

            </div>


            <div class="tree-output"
                 id="rbOutput">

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
                           id="rbInput"
                           placeholder="Enter value"
                           aria-label="Node value"
                           min="-999"
                           max="999">

                    <button id="rbInsert"
                            class="control-btn btn-success">
                        Insert
                    </button>

                    <button id="rbDelete"
                            class="control-btn btn-danger">
                        Delete
                    </button>

                    <button id="rbSearch"
                            class="control-btn btn-warning">
                        Search
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Balancing Examples</h4>

                <div class="tree-control-row">

                    <button id="rbRedUncle"
                            class="rb-example-btn">
                        Red Uncle
                    </button>

                    <button id="rbLL"
                            class="rb-example-btn">
                        LL Case
                    </button>

                    <button id="rbRR"
                            class="rb-example-btn">
                        RR Case
                    </button>

                    <button id="rbLR"
                            class="rb-example-btn">
                        LR Case
                    </button>

                    <button id="rbRL"
                            class="rb-example-btn">
                        RL Case
                    </button>

                    <button id="rbDoubleBlack"
                            class="rb-example-btn">
                        Double Black
                    </button>

                </div>

                <span class="tree-hint">

                    Examples replace the current tree.

                </span>

            </div>


            <div class="tree-control-group">

                <h4>Traversals</h4>

                <div class="tree-control-row">

                    <button id="rbInorder"
                            class="control-btn btn-primary">
                        Inorder
                    </button>

                    <button id="rbPreorder"
                            class="control-btn btn-primary">
                        Preorder
                    </button>

                    <button id="rbPostorder"
                            class="control-btn btn-primary">
                        Postorder
                    </button>

                    <button id="rbLevelOrder"
                            class="control-btn btn-primary">
                        Level Order
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Tree Properties</h4>

                <div class="tree-control-row">

                    <button id="rbHeightBtn"
                            class="control-btn btn-primary">
                        Height
                    </button>

                    <button id="rbBHBtn"
                            class="control-btn btn-primary">
                        Black Height
                    </button>

                    <button id="rbMinimum"
                            class="control-btn btn-warning">
                        Minimum
                    </button>

                    <button id="rbMaximum"
                            class="control-btn btn-warning">
                        Maximum
                    </button>

                    <button id="rbValidate"
                            class="control-btn btn-primary">
                        Validate Tree
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Utilities</h4>

                <div class="tree-control-row">

                    <button id="rbRandom"
                            class="control-btn btn-secondary">
                        Random
                    </button>

                    <button id="rbClear"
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
        document.getElementById("rbInput");

    const output =
        document.getElementById("rbOutput");

    const analysis =
        document.getElementById("rbAnalysis");

    const history =
        document.getElementById("rbHistory");

    const nodeInfo =
        document.getElementById("rbNodeInfo");

    const properties =
        document.getElementById("rbProperties");

    const showNil =
        document.getElementById("rbShowNil");


    // =====================================
    // INITIALIZE RENDERER
    // =====================================

    const renderer = new TreeRenderer(

        "rbSVG",

        (renderNode) => {

            selectNode(renderNode.original);

        }

    );

    renderer.horizontalGap = 105;

    renderer.verticalGap = 125;


    // =====================================
    // GET NODE VALUE
    // =====================================

    function nodeValue(node) {

        if (!node || node === tree.NIL) {

            return "NIL";

        }

        return node.data;

    }


    // =====================================
    // CUSTOM NODE HIGHLIGHT
    // =====================================

    function highlight(node, state) {

        if (!node || node === tree.NIL) return;

        const element =
            renderer.nodeElements.get(node.id);

        if (!element) return;

        element.classList.add(state);

    }


    function clearHighlights() {

        renderer.clearHighlights();

        renderer.nodeElements.forEach((element) => {

            element.classList.remove(

                "rb-current",

                "rb-parent",

                "rb-grandparent",

                "rb-uncle",

                "rb-found",

                "rb-violation"

            );

        });

        renderer.viewport.querySelectorAll(
            ".rb-extra-black"
        ).forEach((element) => element.remove());

    }


    // =====================================
    // DISPLAY NIL NODES
    // =====================================

    function drawNil(parent, side) {

        const position =
            renderer.positions.get(parent.id);

        if (!position) return;

        const x = position.x +
            (side === "left" ? -33 : 33);

        const y = position.y + 70;

        const line = renderer.createSVG("line", {

            x1: position.x,

            y1: position.y + 23,

            x2: x,

            y2: y - 11,

            class: "rb-nil-edge"

        });

        const rectangle = renderer.createSVG("rect", {

            x: x - 16,

            y: y - 10,

            width: 32,

            height: 20,

            rx: 4,

            class: "rb-nil-node"

        });

        const text = renderer.createSVG("text", {

            x,

            y: y + 1,

            "text-anchor": "middle",

            "dominant-baseline": "middle",

            class: "rb-nil-label"

        });

        text.textContent = "NIL";

        renderer.viewport.appendChild(line);

        renderer.viewport.appendChild(rectangle);

        renderer.viewport.appendChild(text);

    }


    // =====================================
    // DOUBLE BLACK INDICATOR
    // =====================================

    function drawDoubleBlack(step) {

        let x;

        let y;

        if (step.node !== tree.NIL) {

            const position =
                renderer.positions.get(step.node.id);

            if (!position) return;

            x = position.x;

            y = position.y;

        } else {

            const parentPosition =
                renderer.positions.get(step.parent.id);

            if (!parentPosition) return;

            x = parentPosition.x +
                (step.isLeft ? -33 : 33);

            y = parentPosition.y + 70;

        }

        const circle = renderer.createSVG("circle", {

            cx: x,

            cy: y,

            r: step.node === tree.NIL ? 22 : 33,

            class: "rb-double-black rb-extra-black"

        });

        const text = renderer.createSVG("text", {

            x,

            y: y + 46,

            "text-anchor": "middle",

            class: "rb-double-label rb-extra-black"

        });

        text.textContent = "DOUBLE BLACK";

        renderer.viewport.appendChild(circle);

        renderer.viewport.appendChild(text);

    }


    // =====================================
    // DISPLAY TREE PROPERTIES
    // =====================================

    function updateProperties() {

        const result = tree.validateProperties();

        const rules = [

            {
                name: "Every node is red or black",
                valid: result.colors
            },

            {
                name: "Root is black",
                valid: result.rootBlack
            },

            {
                name: "NIL leaves are black",
                valid: result.nilBlack
            },

            {
                name: "No consecutive red nodes",
                valid: result.noRedRed
            },

            {
                name: "Equal black height",
                valid: result.equalBlackHeight
            },

            {
                name: "BST ordering",
                valid: result.bstOrdering
            },

            {
                name: "Parent references",
                valid: result.parentLinks
            }

        ];

        properties.innerHTML = "";

        rules.forEach((rule) => {

            const row = document.createElement("div");

            row.className =
                `rb-property ${rule.valid ? "valid" : "invalid"}`;

            row.innerHTML = `

                <span>${rule.name}</span>

                <strong>
                    ${rule.valid ? "✓ Valid" : "✕ Invalid"}
                </strong>

            `;

            properties.appendChild(row);

        });

    }


    // =====================================
    // UPDATE STATISTICS
    // =====================================

    function updateStatistics() {

        document.getElementById(
            "rbRoot"
        ).textContent = nodeValue(tree.root);

        const blackHeight = tree.blackHeight();

        document.getElementById(
            "rbBlackHeight"
        ).textContent =
            blackHeight === -1 ? "—" : blackHeight;

        document.getElementById(
            "rbRotations"
        ).textContent = tree.rotationCount;

        document.getElementById(
            "rbRecolors"
        ).textContent = tree.recolorCount;

        updateSize(tree.size);

        updateProperties();

    }


    // =====================================
    // RENDER RED-BLACK TREE
    // =====================================

    function renderTree(animate = false) {

        const renderRoot = tree.getRenderTree();

        renderer.render(renderRoot, animate);

        if (!tree.isEmpty()) {

            renderer.treeHeight +=
                showNil.checked ? 85 : 20;

            const nodes = tree.preorder();

            for (const node of nodes) {

                const element =
                    renderer.nodeElements.get(node.id);

                if (!element) continue;

                element.classList.add(

                    node.color === "RED"
                        ? "rb-red"
                        : "rb-black"

                );

                element.setAttribute(
                    "aria-label",
                    `${node.data}, ${node.color}`
                );

                if (showNil.checked) {

                    if (node.left === tree.NIL) {

                        drawNil(node, "left");

                    }

                    if (node.right === tree.NIL) {

                        drawNil(node, "right");

                    }

                }

            }

        }

        renderer.fitToScreen();

        updateStatistics();

    }


    // =====================================
    // SELECT NODE
    // =====================================

    function selectNode(node) {

        clearHighlights();

        const parent = node.parent;

        const grandparent =
            parent === tree.NIL
                ? tree.NIL
                : parent.parent;

        const uncle = tree.getUncle(node);

        highlight(node, "rb-current");

        highlight(parent, "rb-parent");

        highlight(grandparent, "rb-grandparent");

        highlight(uncle, "rb-uncle");

        nodeInfo.innerHTML = `

            <strong>Node:</strong>
            ${node.data}

            &nbsp; | &nbsp;

            <strong>Color:</strong>
            ${node.color}

            <br>

            <strong>Parent:</strong>
            ${nodeValue(parent)}

            &nbsp; | &nbsp;

            <strong>Grandparent:</strong>
            ${nodeValue(grandparent)}

            <br>

            <strong>Uncle:</strong>
            ${nodeValue(uncle)}

            &nbsp; | &nbsp;

            <strong>Black Height:</strong>
            ${tree.blackHeight(node)}

            <br>

            <strong>Left Child:</strong>
            ${nodeValue(node.left)}

            &nbsp; | &nbsp;

            <strong>Right Child:</strong>
            ${nodeValue(node.right)}

        `;

        updateStatus(
            `Selected ${node.color} node ${node.data}.`
        );

    }


    // =====================================
    // BALANCING HISTORY
    // =====================================

    function addBalancingHistory(message, type) {

        history.querySelector(
            ".empty-message"
        )?.remove();

        const item = document.createElement("div");

        item.className =
            `rb-history-item ${type}`;

        item.textContent = message;

        history.prepend(item);

    }


    // =====================================
    // INPUT VALIDATION
    // =====================================

    function readValue() {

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
                "Red-Black Tree is empty.",
                "error"
            );

            return true;

        }

        return false;

    }


    // =====================================
    // EXECUTION CONTROLLER
    // =====================================

    async function execute(operation) {

        if (operationRunning) return;

        lockControls();

        showNil.disabled = true;

        clearHighlights();

        try {

            await operation();

        } finally {

            showNil.disabled = false;

            unlockControls();

        }

    }


    // =====================================
    // PSEUDOCODE
    // =====================================

    function displayOperationCode(mode) {

        if (mode === "insert") {

            displayPseudocode([

                "RB_INSERT(value)",
                "SEARCH insertion position",
                "INSERT new RED node",
                "WHILE parent is RED",
                "    FIND parent, uncle, grandparent",
                "    IF uncle is RED",
                "        RECOLOR family",
                "    ELSE",
                "        RESOLVE triangle if needed",
                "        RECOLOR and ROTATE",
                "SET root color to BLACK"

            ]);

        } else {

            displayPseudocode([

                "RB_DELETE(value)",
                "SEARCH target",
                "FIND successor if necessary",
                "REMOVE target and transplant",
                "IF removed color was BLACK",
                "    HANDLE extra black",
                "    CHECK sibling and nephews",
                "    RECOLOR when required",
                "    ROTATE when required",
                "SET replacement BLACK"

            ]);

        }

    }


    // =====================================
    // ANIMATED ROTATION
    // =====================================

    async function animateRotation() {

        const previousPositions = new Map();

        renderer.nodeElements.forEach(
            (element, id) => {

                const matrix = element.getScreenCTM();

                if (matrix) {

                    previousPositions.set(id, {

                        x: matrix.e,

                        y: matrix.f

                    });

                }

            }
        );

        renderTree();

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {

            return;

        }

        const animations = [];

        renderer.nodeElements.forEach(
            (element, id) => {

                const old = previousPositions.get(id);

                const matrix = element.getScreenCTM();

                const position = renderer.positions.get(id);

                if (!old || !matrix || !position) return;

                const dx =
                    (old.x - matrix.e) / renderer.scale;

                const dy =
                    (old.y - matrix.f) / renderer.scale;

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

                        duration: 800 / animationSpeed,

                        easing: "ease-in-out"

                    }

                );

                animations.push(animation.finished);

            }
        );

        renderer.viewport.querySelectorAll(

            ".tree-edge, .rb-nil-edge, " +
            ".rb-nil-node, .rb-nil-label, .tree-side-label"

        ).forEach((element) => {

            const animation = element.animate(

                [

                    { opacity: 0 },

                    { opacity: 1 }

                ],

                {

                    duration: 800 / animationSpeed,

                    easing: "ease-in"

                }

            );

            animations.push(animation.finished);

        });

        await Promise.all(animations);

    }


    // =====================================
    // VISUALIZE ALGORITHM STEPS
    // =====================================

    async function visualizeSteps(generator, mode) {

        displayOperationCode(mode);

        let result = generator.next();

        while (!result.done) {

            const step = result.value;

            switch (step.action) {


                // =========================
                // COMPARE
                // =========================

                case "compare":

                    clearHighlights();

                    highlightLine(1);

                    highlight(step.node, "rb-current");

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
                // INSERT
                // =========================

                case "insert":

                    highlightLine(2);

                    renderTree(true);

                    highlight(step.node, "rb-current");

                    analysis.textContent =
                        `Inserted ${step.node.data} as a RED node.`;

                    updateStatus(
                        "Checking Red-Black properties."
                    );

                    await delay(750);

                    break;


                // =========================
                // DUPLICATE
                // =========================

                case "duplicate":

                    updateStatus("Duplicate value rejected.");

                    showNotification(
                        "Value already exists.",
                        "error"
                    );

                    break;


                // =========================
                // RED-RED VIOLATION
                // =========================

                case "violation":

                    clearHighlights();

                    highlightLine(4);

                    highlight(
                        step.node,
                        "rb-violation"
                    );

                    highlight(
                        step.parent,
                        "rb-parent"
                    );

                    highlight(
                        step.grandparent,
                        "rb-grandparent"
                    );

                    highlight(
                        step.uncle,
                        "rb-uncle"
                    );

                    analysis.innerHTML = `

                        <strong>Red-Red Violation</strong>

                        <br>

                        Current Node = ${step.node.data}

                        <br>

                        Parent = ${step.parent.data}

                        <br>

                        Grandparent = ${step.grandparent.data}

                        <br>

                        Uncle = ${nodeValue(step.uncle)}

                        <br>

                        Uncle Color = ${step.uncle.color}

                    `;

                    updateStatus(
                        "Red parent and red child detected."
                    );

                    await delay(1100);

                    break;


                // =========================
                // BALANCING CASE
                // =========================

                case "case":

                    highlightLine(
                        mode === "insert" ? 5 : 6
                    );

                    analysis.textContent = step.message;

                    updateStatus(step.message);

                    addBalancingHistory(
                        step.message,
                        "fix"
                    );

                    await delay(850);

                    break;


                // =========================
                // RECOLOR
                // =========================

                case "recolor":

                    highlightLine(

                        mode === "insert"

                            ? step.node === tree.root &&
                              step.color === "BLACK"
                                ? 10
                                : 6

                            : 7

                    );

                    const element =
                        renderer.nodeElements.get(
                            step.node.id
                        );

                    if (element) {

                        element.classList.remove(
                            "rb-red",
                            "rb-black"
                        );

                        element.classList.add(

                            step.color === "RED"
                                ? "rb-red"
                                : "rb-black"

                        );

                    }

                    updateStatistics();

                    const message =

                        `Node ${step.node.data}: ` +

                        `${step.oldColor} → ${step.color}`;

                    analysis.textContent = message;

                    updateStatus(message);

                    addBalancingHistory(
                        message,
                        "recolor"
                    );

                    await delay(700);

                    break;


                // =========================
                // BEFORE ROTATION
                // =========================

                case "beforeRotation":

                    clearHighlights();

                    highlightLine(
                        mode === "insert" ? 9 : 8
                    );

                    highlight(
                        step.node,
                        "rb-current"
                    );

                    analysis.textContent =

                        `Performing ${step.direction} rotation ` +

                        `at node ${step.node.data}.`;

                    updateStatus(
                        `Before ${step.direction} rotation.`
                    );

                    await delay(800);

                    break;


                // =========================
                // AFTER ROTATION
                // =========================

                case "afterRotation":

                    await animateRotation();

                    highlight(
                        step.pivot,
                        "rb-found"
                    );

                    const rotationText =

                        `${step.direction} rotation at ` +

                        `${step.node.data}. New subtree root: ` +

                        `${step.pivot.data}.`;

                    analysis.textContent = rotationText;

                    updateStatus(rotationText);

                    addBalancingHistory(
                        rotationText,
                        "rotation"
                    );

                    addHistory(rotationText);

                    await delay(750);

                    break;


                // =========================
                // DELETE TARGET
                // =========================

                case "target":

                    clearHighlights();

                    highlightLine(1);

                    highlight(
                        step.node,
                        "rb-current"
                    );

                    updateStatus(
                        `Deleting ${step.node.color} node ${step.node.data}.`
                    );

                    await delay(650);

                    break;


                // =========================
                // SUCCESSOR
                // =========================

                case "successor":

                    highlightLine(2);

                    highlight(
                        step.node,
                        "rb-found"
                    );

                    analysis.textContent =
                        `Inorder successor is ${step.node.data}.`;

                    await delay(750);

                    break;


                // =========================
                // REMOVED
                // =========================

                case "removed":

                    highlightLine(3);

                    renderTree(true);

                    updateStatus(
                        `Node removed. Original color: ${step.originalColor}.`
                    );

                    await delay(700);

                    break;


                // =========================
                // DOUBLE BLACK
                // =========================

                case "doubleBlack":

                    clearHighlights();

                    highlightLine(5);

                    highlight(
                        step.parent,
                        "rb-parent"
                    );

                    highlight(
                        step.sibling,
                        "rb-uncle"
                    );

                    drawDoubleBlack(step);

                    analysis.innerHTML = `

                        <strong>Double Black Condition</strong>

                        <br>

                        Current = ${nodeValue(step.node)}

                        <br>

                        Parent = ${step.parent.data}

                        <br>

                        Sibling = ${nodeValue(step.sibling)}

                        <br>

                        Sibling Color = ${step.sibling.color}

                    `;

                    updateStatus(
                        "Black-height deficit detected."
                    );

                    addBalancingHistory(
                        "Double black detected.",
                        "fix"
                    );

                    await delay(1100);

                    break;

            }

            result = generator.next();

        }

        renderTree();

        return result.value;

    }


    // =====================================
    // INSERT
    // =====================================

    async function insert() {

        const value = readValue();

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

            const oldRecolors = tree.recolorCount;

            const inserted = await visualizeSteps(

                tree.insertSteps(value),

                "insert"

            );

            if (!inserted) return;

            const rotations =
                tree.rotationCount - oldRotations;

            const recolors =
                tree.recolorCount - oldRecolors;

            const node = tree.search(value).node;

            highlight(node, "rb-found");

            output.textContent =

                `Inserted ${value} | ` +

                `Rotations: ${rotations} | ` +

                `Recolorings: ${recolors}`;

            analysis.textContent =
                "Insertion completed. Red-Black properties restored.";

            updateStatus(
                `${value} inserted successfully.`
            );

            addHistory(`Insert(${value})`);

            showNotification("Node inserted.");

            input.value = "";

        });

    }


    // =====================================
    // DELETE
    // =====================================

    async function deleteNode() {

        if (checkEmpty()) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            const deleted = await visualizeSteps(

                tree.deleteSteps(value),

                "delete"

            );

            if (!deleted) {

                updateStatus("Node not found.");

                showNotification(
                    "Node does not exist.",
                    "error"
                );

                return;

            }

            output.textContent =
                `Deleted ${value}. Valid tree: ${tree.validate()}`;

            nodeInfo.textContent =
                "Select a node to view its information.";

            analysis.textContent =
                "Deletion completed. Balancing finished.";

            updateStatus(
                `${value} deleted successfully.`
            );

            addHistory(`Delete(${value})`);

            showNotification("Node deleted.");

            input.value = "";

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
                "current = root",
                "WHILE current != NIL",
                "    IF value == current.data RETURN current",
                "    IF smaller MOVE left",
                "    ELSE MOVE right",
                "RETURN NOT FOUND"

            ]);

            const result = tree.search(value);

            const visited = [];

            for (const node of result.path) {

                highlight(node, "rb-current");

                visited.push(node.data);

                if (value === node.data) {

                    highlightLine(3);

                } else if (value < node.data) {

                    highlightLine(4);

                } else {

                    highlightLine(5);

                }

                output.textContent =
                    `Search: ${visited.join(" → ")}`;

                updateStatus(
                    `Comparing ${value} with ${node.data}.`
                );

                await delay(550);

                renderer.nodeElements
                    .get(node.id)
                    ?.classList.remove("rb-current");

                highlight(node, "rb-found");

            }

            if (!result.node) {

                highlightLine(6);

                updateStatus("Node not found.");

                addHistory(`Search(${value}) → Not Found`);

                showNotification(
                    "Node not found.",
                    "error"
                );

                return;

            }

            selectNode(result.node);

            updateStatus(
                `${value} found after ${visited.length} comparisons.`
            );

            addHistory(`Search(${value}) → Found`);

            showNotification("Node found.");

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

                    title: "Inorder",

                    order: "LEFT → ROOT → RIGHT"

                },

                preorder: {

                    title: "Preorder",

                    order: "ROOT → LEFT → RIGHT"

                },

                postorder: {

                    title: "Postorder",

                    order: "LEFT → RIGHT → ROOT"

                },

                levelOrder: {

                    title: "Level Order",

                    order: "VISIT nodes level by level"

                }

            };

            const definition = definitions[type];

            displayPseudocode([

                `${definition.title.toUpperCase()}()`,
                definition.order,
                "IGNORE NIL leaves",
                "VISIT current node",
                "APPEND value to output"

            ]);

            const nodes = tree[type]();

            const values = [];

            for (const node of nodes) {

                highlightLine(3);

                highlight(node, "rb-current");

                updateStatus(
                    `Visiting ${node.color} node ${node.data}.`
                );

                await delay(450);

                values.push(node.data);

                highlightLine(4);

                output.textContent =
                    `${definition.title}: ${values.join(" → ")}`;

                renderer.nodeElements
                    .get(node.id)
                    ?.classList.remove("rb-current");

                highlight(node, "rb-found");

                await delay(250);

            }

            updateStatus(
                `${definition.title} traversal completed.`
            );

            addHistory(
                `${definition.title}: ${values.join(", ")}`
            );

            showNotification("Traversal completed.");

        });

    }


    // =====================================
    // TREE HEIGHT
    // =====================================

    function showHeight() {

        displayPseudocode([

            "HEIGHT(node)",
            "IF node == NIL RETURN -1",
            "RETURN 1 + MAX(",
            "    HEIGHT(node.left),",
            "    HEIGHT(node.right)",
            ")"

        ]);

        const height = tree.height();

        highlightLine(tree.isEmpty() ? 1 : 2);

        output.textContent =
            `Tree Height = ${height}`;

        updateStatus(
            `Tree height is ${height}.`
        );

        addHistory(`Height() → ${height}`);

    }


    // =====================================
    // BLACK HEIGHT
    // =====================================

    async function showBlackHeight() {

        if (checkEmpty()) return;

        await execute(async () => {

            displayPseudocode([

                "BLACK_HEIGHT(root)",
                "count = 0",
                "MOVE down a root-to-NIL path",
                "IF next node is BLACK increment count",
                "INCLUDE terminal NIL",
                "RETURN count"

            ]);

            let current = tree.root;

            let count = 0;

            highlight(current, "rb-current");

            while (current !== tree.NIL) {

                current = current.left;

                highlightLine(2);

                if (current.color === "BLACK") {

                    count++;

                    highlightLine(3);

                }

                highlight(current, "rb-found");

                output.textContent =
                    `Black nodes counted: ${count}`;

                await delay(550);

            }

            highlightLine(5);

            const blackHeight = tree.blackHeight();

            output.textContent =
                `Black Height = ${blackHeight}`;

            updateStatus(
                "Root excluded and terminal NIL included."
            );

            addHistory(
                `Black Height → ${blackHeight}`
            );

        });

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
                `WHILE current.${direction} != NIL`,
                `    current = current.${direction}`,
                "RETURN current.data"

            ]);

            let current = tree.root;

            while (current !== tree.NIL) {

                highlightLine(2);

                highlight(current, "rb-current");

                await delay(500);

                if (current[direction] === tree.NIL) {

                    break;

                }

                renderer.nodeElements
                    .get(current.id)
                    ?.classList.remove("rb-current");

                highlightLine(3);

                current = current[direction];

            }

            highlightLine(4);

            highlight(current, "rb-found");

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
    // VALIDATE TREE
    // =====================================

    async function validateTree() {

        await execute(async () => {

            displayPseudocode([

                "VALIDATE_RED_BLACK_TREE()",
                "CHECK valid node colors",
                "CHECK root is BLACK",
                "CHECK NIL leaves are BLACK",
                "CHECK red-red violations",
                "CHECK equal black height",
                "CHECK BST ordering",
                "RETURN result"

            ]);

            const nodes = tree.preorder();

            for (const node of nodes) {

                highlightLine(4);

                highlight(node, "rb-current");

                updateStatus(
                    `Checking properties of node ${node.data}.`
                );

                await delay(300);

                renderer.nodeElements
                    .get(node.id)
                    ?.classList.remove("rb-current");

                highlight(node, "rb-found");

            }

            highlightLine(5);

            updateProperties();

            const valid = tree.validate();

            highlightLine(7);

            output.textContent =
                `Valid Red-Black Tree = ${valid}`;

            updateStatus(

                valid

                    ? "All Red-Black properties are satisfied."

                    : "One or more Red-Black properties are violated."

            );

            addHistory(`Validate Tree → ${valid}`);

            showNotification(

                valid
                    ? "Valid Red-Black Tree."
                    : "Invalid Red-Black Tree.",

                valid ? "success" : "error"

            );

        });

    }


    // =====================================
    // BALANCING EXAMPLES
    // =====================================

    const examples = {

        redUncle: [10, 5, 15, 1],

        LL: [30, 20, 10],

        RR: [10, 20, 30],

        LR: [30, 10, 20],

        RL: [10, 30, 20],

        doubleBlack: [10, 5, 15, 1]

    };


    async function demonstrate(type) {

        await execute(async () => {

            tree.clear();

            history.innerHTML = "";

            renderTree();

            const values = examples[type];

            output.textContent =
                `Example: ${values.join(" → ")}`;

            for (const value of values) {

                await visualizeSteps(

                    tree.insertSteps(value),

                    "insert"

                );

                await delay(400);

            }

            if (type === "doubleBlack") {

                updateStatus(
                    "Deleting black leaf 15 to demonstrate double black."
                );

                await delay(900);

                await visualizeSteps(

                    tree.deleteSteps(15),

                    "delete"

                );

            }

            output.textContent =

                `Example completed | ` +

                `Rotations: ${tree.rotationCount} | ` +

                `Recolorings: ${tree.recolorCount}`;

            updateStatus(
                `Example completed. Valid tree: ${tree.validate()}`
            );

            addHistory(`${type} example completed`);

            showNotification("Demonstration completed.");

        });

    }


    // =====================================
    // RANDOM GENERATION
    // =====================================

    async function randomTree() {

        await execute(async () => {

            tree.clear();

            history.innerHTML = "";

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
                `Inserted values: ${[...values].join(", ")}`;

            updateStatus(
                "Random Red-Black Tree generated."
            );

            addHistory(
                `Random Tree: ${[...values].join(", ")}`
            );

            showNotification("Random tree generated.");

        });

    }


    // =====================================
    // CLEAR TREE
    // =====================================

    async function clearTree() {

        await execute(async () => {

            displayPseudocode([

                "CLEAR_TREE()",
                "VISIT nodes in postorder",
                "root = NIL",
                "size = 0",
                "RESET counters"

            ]);

            const nodes = tree.postorder();

            highlightLine(1);

            for (const node of nodes) {

                renderer.highlight(node, "removing");

                await delay(150);

            }

            tree.clear();

            renderTree();

            history.innerHTML = `

                <p class="empty-message">
                    No balancing operations.
                </p>

            `;

            analysis.textContent =
                "Insert a node to begin.";

            nodeInfo.textContent =
                "Select a node to view its information.";

            output.textContent =
                "Traversal output will appear here.";

            highlightLine(4);

            updateStatus("Red-Black Tree cleared.");

            addHistory("Clear Red-Black Tree");

            showNotification("Tree cleared.");

        });

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("rbInsert")
        .addEventListener("click", insert);

    document.getElementById("rbDelete")
        .addEventListener("click", deleteNode);

    document.getElementById("rbSearch")
        .addEventListener("click", search);


    // Examples

    document.getElementById("rbRedUncle")
        .addEventListener("click", () => {

            demonstrate("redUncle");

        });

    document.getElementById("rbLL")
        .addEventListener("click", () => {

            demonstrate("LL");

        });

    document.getElementById("rbRR")
        .addEventListener("click", () => {

            demonstrate("RR");

        });

    document.getElementById("rbLR")
        .addEventListener("click", () => {

            demonstrate("LR");

        });

    document.getElementById("rbRL")
        .addEventListener("click", () => {

            demonstrate("RL");

        });

    document.getElementById("rbDoubleBlack")
        .addEventListener("click", () => {

            demonstrate("doubleBlack");

        });


    // Traversals

    document.getElementById("rbInorder")
        .addEventListener("click", () => {

            traverse("inorder");

        });

    document.getElementById("rbPreorder")
        .addEventListener("click", () => {

            traverse("preorder");

        });

    document.getElementById("rbPostorder")
        .addEventListener("click", () => {

            traverse("postorder");

        });

    document.getElementById("rbLevelOrder")
        .addEventListener("click", () => {

            traverse("levelOrder");

        });


    // Properties

    document.getElementById("rbHeightBtn")
        .addEventListener("click", showHeight);

    document.getElementById("rbBHBtn")
        .addEventListener("click", showBlackHeight);

    document.getElementById("rbMinimum")
        .addEventListener("click", () => {

            showExtreme(true);

        });

    document.getElementById("rbMaximum")
        .addEventListener("click", () => {

            showExtreme(false);

        });

    document.getElementById("rbValidate")
        .addEventListener("click", validateTree);


    // Utilities

    document.getElementById("rbRandom")
        .addEventListener("click", randomTree);

    document.getElementById("rbClear")
        .addEventListener("click", clearTree);


    // NIL Toggle

    showNil.addEventListener("change", () => {

        renderTree();

    });


    // Zoom Controls

    document.getElementById("rbZoomIn")
        .addEventListener("click", () => {

            renderer.zoom(1.2);

        });

    document.getElementById("rbZoomOut")
        .addEventListener("click", () => {

            renderer.zoom(0.8);

        });

    document.getElementById("rbFit")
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
    // INITIAL RENDERING
    // =====================================

    renderTree();

    updateStatus(
        "Red-Black Tree initialized. Insert a value or select an example."
    );

}