function initializeTreeModule(config) {

    // =====================================
    // INITIALIZATION
    // =====================================

    const tree = new TreeModel(config.isBST);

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
    ).textContent = config.title;

    document.getElementById(
        "structureDescription"
    ).textContent = config.description;

    document.getElementById(
        "explanation"
    ).innerHTML = config.explanation;

    displayComplexity(config.complexity);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="tree-wrapper">

            <div class="tree-statistics">

                <div class="tree-stat">
                    <span>Root</span>
                    <strong id="treeRoot">NULL</strong>
                </div>

                <div class="tree-stat">
                    <span>Total Nodes</span>
                    <strong id="treeSize">0</strong>
                </div>

                <div class="tree-stat">
                    <span>Height</span>
                    <strong id="treeHeight">-1</strong>
                </div>

                <div class="tree-stat">
                    <span>Leaf Nodes</span>
                    <strong id="treeLeaves">0</strong>
                </div>

            </div>


            <div class="tree-toolbar">

                <div class="tree-toolbar-actions">

                    <button class="tree-tool-btn"
                            id="treeZoomOut"
                            aria-label="Zoom out">
                        −
                    </button>

                    <span class="tree-zoom-value"
                          id="treeZoomValue">
                        100%
                    </span>

                    <button class="tree-tool-btn"
                            id="treeZoomIn"
                            aria-label="Zoom in">
                        +
                    </button>

                    <button class="tree-tool-btn"
                            id="treeFit">
                        Fit
                    </button>

                </div>

                <span class="tree-hint">
                    Drag canvas • Select a node
                </span>

            </div>


            <div class="tree-canvas">

                <svg id="treeSVG"
                     class="tree-svg"
                     aria-label="Interactive tree visualization">
                </svg>

            </div>


            <div class="tree-node-information"
                 id="treeNodeInfo">

                Select a node to view its information.

            </div>


            <div class="tree-output"
                 id="treeOutput">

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
                           id="treeInput"
                           placeholder="Enter value"
                           aria-label="Node value"
                           min="-999"
                           max="999">

                    <button id="treeInsert"
                            class="control-btn btn-success">
                        Insert
                    </button>

                    <button id="treeDelete"
                            class="control-btn btn-danger">
                        Delete
                    </button>

                    <button id="treeSearch"
                            class="control-btn btn-warning">
                        Search
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Tree Traversals</h4>

                <div class="tree-control-row">

                    <button id="treeInorder"
                            class="control-btn btn-primary">
                        Inorder
                    </button>

                    <button id="treePreorder"
                            class="control-btn btn-primary">
                        Preorder
                    </button>

                    <button id="treePostorder"
                            class="control-btn btn-primary">
                        Postorder
                    </button>

                    <button id="treeLevelOrder"
                            class="control-btn btn-primary">
                        Level Order
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Tree Properties</h4>

                <div class="tree-control-row">

                    <button id="treeHeightBtn"
                            class="control-btn btn-primary">
                        Height
                    </button>

                    <button id="treeDepthBtn"
                            class="control-btn btn-primary">
                        Node Depth
                    </button>

                    <button id="treeCountBtn"
                            class="control-btn btn-primary">
                        Count Nodes
                    </button>

                    <button id="treeLeafBtn"
                            class="control-btn btn-primary">
                        Leaf Nodes
                    </button>

                    <button id="treeMinBtn"
                            class="control-btn btn-warning">
                        Minimum
                    </button>

                    <button id="treeMaxBtn"
                            class="control-btn btn-warning">
                        Maximum
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Advanced Operations</h4>

                <div class="tree-control-row">

                    ${
                        !config.isBST
                        ? `
                            <button id="treeMirror"
                                    class="control-btn btn-primary">
                                Mirror Tree
                            </button>
                        `
                        : ""
                    }

                    <button id="treeValidate"
                            class="control-btn btn-primary">
                        Validate BST
                    </button>

                    <button id="treeRandom"
                            class="control-btn btn-secondary">
                        Random
                    </button>

                    <button id="treeClear"
                            class="control-btn btn-danger">
                        Clear
                    </button>

                </div>

            </div>

        </div>

    `;


    // =====================================
    // HTML REFERENCES
    // =====================================

    const input =
        document.getElementById("treeInput");

    const output =
        document.getElementById("treeOutput");

    const nodeInfo =
        document.getElementById("treeNodeInfo");


    // =====================================
    // INITIALIZE RENDERER
    // =====================================

    const renderer = new TreeRenderer(

        "treeSVG",

        showNodeInformation

    );


    // =====================================
    // NODE INFORMATION
    // =====================================

    function showNodeInformation(node) {

        renderer.clearHighlights();

        const parent = tree.getParent(node);

        const depth = tree.depth(node);

        renderer.highlight(node, "active");

        if (parent) {

            renderer.highlight(parent, "parent");

        }

        if (node.left) {

            renderer.highlight(node.left, "child");

        }

        if (node.right) {

            renderer.highlight(node.right, "child");

        }

        nodeInfo.innerHTML = `

            <strong>Selected Node:</strong>
            ${node.data}

            &nbsp; | &nbsp;

            <strong>Parent:</strong>
            ${parent?.data ?? "NULL"}

            &nbsp; | &nbsp;

            <strong>Left:</strong>
            ${node.left?.data ?? "NULL"}

            &nbsp; | &nbsp;

            <strong>Right:</strong>
            ${node.right?.data ?? "NULL"}

            <br>

            <strong>Depth:</strong>
            ${depth}

            &nbsp; | &nbsp;

            <strong>Height:</strong>
            ${tree.height(node)}

            &nbsp; | &nbsp;

            <strong>Leaf:</strong>
            ${node.isLeaf() ? "Yes" : "No"}

        `;

        updateStatus(
            `Selected node ${node.data}. Parent is purple and children are blue.`
        );

    }


    // =====================================
    // RENDER TREE
    // =====================================

    function renderTree(animate = false) {

        renderer.render(tree.root, animate);

        renderer.fitToScreen();

        document.getElementById(
            "treeRoot"
        ).textContent = tree.root?.data ?? "NULL";

        document.getElementById(
            "treeSize"
        ).textContent = tree.size;

        document.getElementById(
            "treeHeight"
        ).textContent = tree.height();

        document.getElementById(
            "treeLeaves"
        ).textContent = tree.countLeaves();

        updateSize(tree.size);

        nodeInfo.textContent =
            "Select a node to view its information.";

        output.textContent =
            "Traversal output will appear here.";

    }


    // =====================================
    // VALIDATE INPUT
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
                "Tree is empty.",
                "error"
            );

            updateStatus("Tree is empty.");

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

        renderer.clearHighlights();

        try {

            await operation();

        } finally {

            unlockControls();

        }

    }


    // =====================================
    // ANIMATE PATH
    // =====================================

    async function animatePath(nodes, value = null) {

        for (const node of nodes) {

            renderer.highlight(node, "active");

            if (value !== null && config.isBST) {

                if (value < node.data) {

                    updateStatus(
                        `${value} < ${node.data}. Move left.`
                    );

                } else if (value > node.data) {

                    updateStatus(
                        `${value} > ${node.data}. Move right.`
                    );

                } else {

                    updateStatus(
                        `${value} equals ${node.data}.`
                    );

                }

            } else {

                updateStatus(
                    `Visiting node ${node.data}.`
                );

            }

            await delay(600);

            renderer.highlight(node, "visited");

        }

    }


    // =====================================
    // INSERT NODE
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

            const code = config.isBST

                ? [

                    "INSERT(value)",
                    "IF root == NULL",
                    "    CREATE root",
                    "COMPARE value with current node",
                    "IF smaller MOVE left",
                    "IF greater MOVE right",
                    "IF equal REJECT duplicate",
                    "INSERT at empty position"

                ]

                : [

                    "INSERT(value)",
                    "IF root == NULL",
                    "    CREATE root",
                    "START level order traversal",
                    "FIND first available child",
                    "INSERT new node"

                ];

            displayPseudocode(code);

            highlightLine(1);

            const path = tree.insertionPath(value);

            if (path.length > 0) {

                highlightLine(3);

                await animatePath(path, value);

            }

            const newNode = tree.insert(value);

            if (!newNode) {

                highlightLine(6);

                updateStatus("Duplicate BST value rejected.");

                showNotification(
                    "BST already contains this value.",
                    "error"
                );

                return;

            }

            highlightLine(
                path.length === 0 ? 2 : code.length - 1
            );

            renderTree(true);

            renderer.highlight(newNode, "found");

            await delay(650);

            updateStatus(
                `${value} inserted successfully.`
            );

            addHistory(`Insert(${value})`);

            showNotification("Node inserted.");

            input.value = "";

        });

    }


    // =====================================
    // SEARCH NODE
    // =====================================

    async function search() {

        if (checkEmpty()) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            displayPseudocode(

                config.isBST

                ? [

                    "SEARCH(value)",
                    "current = root",
                    "WHILE current != NULL",
                    "    IF value == current.data",
                    "        RETURN current",
                    "    IF smaller MOVE left",
                    "    ELSE MOVE right",
                    "RETURN NOT FOUND"

                ]

                : [

                    "SEARCH(value)",
                    "ENQUEUE root",
                    "WHILE queue is not empty",
                    "    current = DEQUEUE()",
                    "    IF current.data == value RETURN current",
                    "    ENQUEUE existing children",
                    "RETURN NOT FOUND"

                ]

            );

            highlightLine(2);

            const result = tree.search(value);

            await animatePath(result.path, value);

            if (!result.node) {

                highlightLine(config.isBST ? 7 : 6);

                updateStatus(
                    `${value} not found in the tree.`
                );

                addHistory(`Search(${value}) → Not Found`);

                showNotification(
                    "Node not found.",
                    "error"
                );

                return;

            }

            highlightLine(4);

            renderer.highlight(result.node, "found");

            output.textContent =
                "Search order: " +
                result.path.map(
                    (node) => node.data
                ).join(" → ");

            updateStatus(
                `${value} found at depth ${
                    tree.depth(result.node)
                }. Comparisons: ${result.path.length}.`
            );

            addHistory(`Search(${value}) → Found`);

            showNotification("Node found.");

        });

    }


    // =====================================
    // DELETE NODE
    // =====================================

    async function deleteNode() {

        if (checkEmpty()) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            displayPseudocode(

                config.isBST

                ? [

                    "DELETE(value)",
                    "SEARCH target node",
                    "IF missing RETURN",
                    "IF leaf REMOVE node",
                    "IF one child CONNECT child",
                    "IF two children FIND successor",
                    "REPLACE target with successor",
                    "REMOVE successor"

                ]

                : [

                    "DELETE(value)",
                    "FIND target using level order",
                    "IF missing RETURN",
                    "FIND deepest rightmost node",
                    "COPY its value into target",
                    "REMOVE deepest node"

                ]

            );

            highlightLine(1);

            const result = tree.search(value);

            await animatePath(result.path, value);

            if (!result.node) {

                highlightLine(2);

                updateStatus("Node does not exist.");

                showNotification(
                    "Node not found.",
                    "error"
                );

                return;

            }

            const target = result.node;

            let removalNode = target;

            renderer.highlight(target, "active");

            await delay(500);


            // BST Deletion

            if (config.isBST) {

                if (target.isLeaf()) {

                    highlightLine(3);

                    updateStatus(
                        "Case 1: Removing a leaf node."
                    );

                } else if (!target.left || !target.right) {

                    highlightLine(4);

                    const child =
                        target.left || target.right;

                    renderer.highlight(child, "found");

                    updateStatus(
                        `Case 2: Replacing node with child ${child.data}.`
                    );

                    await delay(600);

                } else {

                    highlightLine(5);

                    updateStatus(
                        "Case 3: Finding inorder successor."
                    );

                    let successor = target.right;

                    renderer.highlight(
                        successor,
                        "active"
                    );

                    await delay(500);

                    while (successor.left) {

                        renderer.highlight(
                            successor,
                            "visited"
                        );

                        successor = successor.left;

                        renderer.highlight(
                            successor,
                            "active"
                        );

                        await delay(500);

                    }

                    renderer.highlight(
                        successor,
                        "found"
                    );

                    removalNode = successor;

                    highlightLine(6);

                    updateStatus(
                        `Inorder successor is ${successor.data}.`
                    );

                    await delay(750);

                    highlightLine(7);

                }

            } else {

                // Binary Tree Deletion

                highlightLine(3);

                const nodes = tree.levelOrder();

                const deepest = nodes[nodes.length - 1];

                renderer.highlight(deepest, "found");

                removalNode = deepest;

                updateStatus(
                    `Deepest rightmost node is ${deepest.data}.`
                );

                await delay(700);

                highlightLine(4);

                await delay(400);

                highlightLine(5);

            }

            renderer.highlight(
                removalNode,
                "removing"
            );

            await delay(600);

            tree.delete(value);

            renderTree(true);

            await delay(550);

            updateStatus(
                `${value} deleted successfully.`
            );

            addHistory(`Delete(${value})`);

            showNotification("Node deleted.");

            input.value = "";

        });

    }


    // =====================================
    // TRAVERSAL DEFINITIONS
    // =====================================

    const traversals = {

        inorder: {

            name: "Inorder",

            code: [

                "INORDER(node)",
                "IF node == NULL RETURN",
                "INORDER(node.left)",
                "VISIT(node)",
                "INORDER(node.right)"

            ],

            visitLine: 3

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

            visitLine: 2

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

            visitLine: 4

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

            visitLine: 4

        }

    };


    // =====================================
    // ANIMATED TRAVERSAL
    // =====================================

    async function traverse(type) {

        if (checkEmpty()) return;

        await execute(async () => {

            const traversal = traversals[type];

            const nodes = tree[type]();

            const visited = [];

            displayPseudocode(traversal.code);

            output.textContent =
                `${traversal.name}: `;

            for (const node of nodes) {

                highlightLine(traversal.visitLine);

                renderer.highlight(node, "active");

                updateStatus(
                    `Visiting node ${node.data}.`
                );

                await delay(500);

                visited.push(node.data);

                output.textContent =
                    `${traversal.name}: ${visited.join(" → ")}`;

                renderer.highlight(node, "visited");

                await delay(250);

            }

            updateStatus(
                `${traversal.name} traversal completed.`
            );

            addHistory(
                `${traversal.name}: ${visited.join(", ")}`
            );

            showNotification("Traversal completed.");

        });

    }


    // =====================================
    // TREE HEIGHT
    // =====================================

    async function showHeight() {

        if (checkEmpty()) return;

        await execute(async () => {

            displayPseudocode([

                "HEIGHT(node)",
                "IF node == NULL RETURN -1",
                "left = HEIGHT(node.left)",
                "right = HEIGHT(node.right)",
                "RETURN 1 + MAX(left, right)"

            ]);

            const height = tree.height();

            const nodes = tree.levelOrder();

            for (let level = 0; level <= height; level++) {

                highlightLine(4);

                const currentLevel = nodes.filter(
                    (node) => tree.depth(node) === level
                );

                currentLevel.forEach((node) => {

                    renderer.highlight(node, "active");

                });

                updateStatus(
                    `Highlighting level ${level}.`
                );

                await delay(600);

                currentLevel.forEach((node) => {

                    renderer.highlight(node, "visited");

                });

            }

            output.textContent =
                `Tree height = ${height} edges`;

            updateStatus(`Tree height is ${height}.`);

            addHistory(`Height() → ${height}`);

            showNotification(
                `Height: ${height}`,
                "info"
            );

        });

    }


    // =====================================
    // NODE DEPTH
    // =====================================

    async function showDepth() {

        if (checkEmpty()) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            displayPseudocode([

                "DEPTH(target)",
                "depth = 0",
                "FOLLOW root-to-node path",
                "INCREMENT depth for each edge",
                "RETURN depth"

            ]);

            const result = tree.search(value);

            if (!result.node) {

                updateStatus("Node not found.");

                showNotification(
                    "Node not found.",
                    "error"
                );

                return;

            }

            const path = [];

            let current = result.node;

            while (current !== null) {

                path.push(current);

                current = tree.getParent(current);

            }

            path.reverse();

            highlightLine(2);

            await animatePath(path);

            renderer.highlight(result.node, "found");

            const depth = tree.depth(result.node);

            highlightLine(4);

            output.textContent =
                `Path: ${path.map(
                    (node) => node.data
                ).join(" → ")} | Depth = ${depth}`;

            updateStatus(
                `Depth of node ${value} is ${depth}.`
            );

            addHistory(`Depth(${value}) → ${depth}`);

        });

    }


    // =====================================
    // COUNT NODES
    // =====================================

    function countNodes() {

        displayPseudocode([

            "COUNT_NODES()",
            "RETURN size"

        ]);

        highlightLine(1);

        const count = tree.countNodes();

        output.textContent = `Total nodes = ${count}`;

        updateStatus(`Tree contains ${count} nodes.`);

        addHistory(`Count() → ${count}`);

        showNotification(
            `Total nodes: ${count}`,
            "info"
        );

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
                    `Leaves: ${values.join(", ")}`;

                await delay(500);

            }

            updateStatus(
                `Total leaf nodes: ${leaves.length}.`
            );

            addHistory(
                `Leaf Nodes: ${values.join(", ")}`
            );

            showNotification(
                `${leaves.length} leaf nodes found.`
            );

        });

    }


    // =====================================
    // MINIMUM AND MAXIMUM
    // =====================================

    async function showExtreme(findMinimum) {

        if (checkEmpty()) return;

        await execute(async () => {

            const name = findMinimum
                ? "Minimum"
                : "Maximum";

            const direction = findMinimum
                ? "left"
                : "right";

            displayPseudocode(

                config.isBST

                ? [

                    `${name.toUpperCase()}()`,
                    "current = root",
                    `WHILE current.${direction} != NULL`,
                    `    current = current.${direction}`,
                    "RETURN current.data"

                ]

                : [

                    `${name.toUpperCase()}()`,
                    "result = root.data",
                    "VISIT every node",
                    "UPDATE result when necessary",
                    "RETURN result"

                ]

            );

            const result = findMinimum
                ? tree.minimum()
                : tree.maximum();

            let path = [];

            if (config.isBST) {

                let current = tree.root;

                while (current !== null) {

                    path.push(current);

                    current = current[direction];

                }

            } else {

                path = tree.preorder();

            }

            highlightLine(2);

            await animatePath(path);

            highlightLine(4);

            renderer.highlight(result, "found");

            output.textContent =
                `${name} value = ${result.data}`;

            updateStatus(
                `${name} value is ${result.data}.`
            );

            addHistory(`${name}() → ${result.data}`);

            showNotification(
                `${name}: ${result.data}`,
                "info"
            );

        });

    }


    // =====================================
    // MIRROR TREE
    // =====================================

    async function mirrorTree() {

        if (checkEmpty() || config.isBST) return;

        await execute(async () => {

            displayPseudocode([

                "MIRROR(node)",
                "IF node == NULL RETURN",
                "SWAP(node.left, node.right)",
                "MIRROR(node.left)",
                "MIRROR(node.right)"

            ]);

            const nodes = tree.preorder();

            for (const node of nodes) {

                if (node.isLeaf()) continue;

                highlightLine(2);

                renderer.highlight(node, "active");

                updateStatus(
                    `Swapping children of ${node.data}.`
                );

                await delay(450);

                const temporary = node.left;

                node.left = node.right;

                node.right = temporary;

                renderTree(true);

                renderer.highlight(node, "found");

                await delay(550);

            }

            updateStatus("Binary tree mirrored.");

            addHistory("Mirror Tree");

            showNotification("Tree mirrored successfully.");

        });

    }


    // =====================================
    // VALIDATE BST
    // =====================================

    async function validateBST() {

        await execute(async () => {

            displayPseudocode([

                "VALIDATE_BST()",
                "PERFORM inorder traversal",
                "COMPARE adjacent values",
                "IF previous >= current RETURN FALSE",
                "RETURN TRUE"

            ]);

            const nodes = tree.inorder();

            let previous = null;

            const values = [];

            for (const node of nodes) {

                highlightLine(2);

                renderer.highlight(node, "active");

                values.push(node.data);

                output.textContent =
                    `Inorder: ${values.join(" → ")}`;

                await delay(500);

                if (
                    previous !== null &&
                    previous.data >= node.data
                ) {

                    highlightLine(3);

                    updateStatus(
                        `${previous.data} >= ${node.data}. Invalid BST.`
                    );

                    addHistory("Validate BST → false");

                    showNotification(
                        "This tree is not a valid BST.",
                        "error"
                    );

                    return;

                }

                renderer.highlight(node, "visited");

                previous = node;

            }

            highlightLine(4);

            updateStatus("The tree satisfies BST ordering.");

            addHistory("Validate BST → true");

            showNotification("Valid BST.");

        });

    }


    // =====================================
    // RANDOM TREE GENERATION
    // =====================================

    async function randomTree() {

        await execute(async () => {

            tree.clear();

            renderTree();

            displayPseudocode([

                "GENERATE_RANDOM_TREE()",
                "CLEAR existing tree",
                "GENERATE 7 unique values",
                "INSERT each value"

            ]);

            const values = new Set();

            while (values.size < 7) {

                values.add(
                    Math.floor(Math.random() * 90) + 10
                );

            }

            let numbers = [...values];

            if (config.isBST) {

                numbers.sort((a, b) => a - b);

                // Balanced sample insertion order

                numbers = [

                    numbers[3],

                    numbers[1],

                    numbers[5],

                    numbers[0],

                    numbers[2],

                    numbers[4],

                    numbers[6]

                ];

            }

            for (const value of numbers) {

                highlightLine(3);

                const node = tree.insert(value);

                renderTree(true);

                renderer.highlight(node, "found");

                updateStatus(
                    `Inserting random value ${value}.`
                );

                await delay(600);

            }

            renderer.clearHighlights();

            updateStatus("Random tree generated.");

            addHistory(
                `Random Tree: ${numbers.join(", ")}`
            );

            showNotification("Random tree generated.");

        });

    }


    // =====================================
    // CLEAR TREE
    // =====================================

    async function clearTree() {

        if (checkEmpty()) return;

        await execute(async () => {

            displayPseudocode([

                "CLEAR_TREE()",
                "VISIT nodes in postorder",
                "DISCONNECT nodes",
                "root = NULL",
                "size = 0"

            ]);

            const nodes = tree.postorder();

            highlightLine(1);

            for (const node of nodes) {

                renderer.highlight(node, "removing");

                updateStatus(
                    `Removing node ${node.data}.`
                );

                await delay(200);

            }

            highlightLine(3);

            tree.clear();

            renderTree();

            highlightLine(4);

            updateStatus("Tree cleared.");

            addHistory("Clear Tree");

            showNotification("Tree cleared.");

        });

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("treeInsert")
        .addEventListener("click", insert);

    document.getElementById("treeDelete")
        .addEventListener("click", deleteNode);

    document.getElementById("treeSearch")
        .addEventListener("click", search);


    document.getElementById("treeInorder")
        .addEventListener("click", () => traverse("inorder"));

    document.getElementById("treePreorder")
        .addEventListener("click", () => traverse("preorder"));

    document.getElementById("treePostorder")
        .addEventListener("click", () => traverse("postorder"));

    document.getElementById("treeLevelOrder")
        .addEventListener("click", () => traverse("levelOrder"));


    document.getElementById("treeHeightBtn")
        .addEventListener("click", showHeight);

    document.getElementById("treeDepthBtn")
        .addEventListener("click", showDepth);

    document.getElementById("treeCountBtn")
        .addEventListener("click", countNodes);

    document.getElementById("treeLeafBtn")
        .addEventListener("click", showLeaves);


    document.getElementById("treeMinBtn")
        .addEventListener("click", () => showExtreme(true));

    document.getElementById("treeMaxBtn")
        .addEventListener("click", () => showExtreme(false));


    if (!config.isBST) {

        document.getElementById("treeMirror")
            .addEventListener("click", mirrorTree);

    }


    document.getElementById("treeValidate")
        .addEventListener("click", validateBST);

    document.getElementById("treeRandom")
        .addEventListener("click", randomTree);

    document.getElementById("treeClear")
        .addEventListener("click", clearTree);


    // Zoom Controls

    document.getElementById("treeZoomIn")
        .addEventListener("click", () => {

            renderer.zoom(1.2);

        });

    document.getElementById("treeZoomOut")
        .addEventListener("click", () => {

            renderer.zoom(0.8);

        });

    document.getElementById("treeFit")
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
        `${config.title} initialized successfully.`
    );

}