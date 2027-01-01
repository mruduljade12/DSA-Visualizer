function initializeHeapModule(config) {

    // =====================================
    // INITIALIZATION
    // =====================================

    let heap = new HeapModel(config.type);

    const MAX_SIZE = 31;

    const isMin = config.type === "min";

    const rootName = isMin ? "Minimum" : "Maximum";

    const comparisonSymbol = isMin ? "<" : ">";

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


    // =====================================
    // COMPLEXITY
    // =====================================

    displayComplexity([

        {
            name: "Insert",
            time: "O(log n)",
            space: "O(1)"
        },

        {
            name: "Extract",
            time: "O(log n)",
            space: "O(1)"
        },

        {
            name: "Peek",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Delete Index",
            time: "O(log n)",
            space: "O(1)"
        },

        {
            name: "Update",
            time: "O(log n)",
            space: "O(1)"
        },

        {
            name: "Heapify",
            time: "O(log n)",
            space: "O(1)"
        },

        {
            name: "Build Heap",
            time: "O(n)",
            space: "O(n)"
        },

        {
            name: "Heap Sort",
            time: "O(n log n)",
            space: "O(n)"
        },

        {
            name: "Validate",
            time: "O(n)",
            space: "O(1)"
        }

    ]);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="tree-wrapper">

            <div class="heap-statistics">

                <div class="heap-stat">

                    <span>${rootName}</span>

                    <strong id="heapRoot">
                        NULL
                    </strong>

                </div>

                <div class="heap-stat">

                    <span>Height</span>

                    <strong id="heapHeight">
                        -1
                    </strong>

                </div>

                <div class="heap-stat">

                    <span>Swaps</span>

                    <strong id="heapSwaps">
                        0
                    </strong>

                </div>

                <div class="heap-stat">

                    <span>Comparisons</span>

                    <strong id="heapComparisons">
                        0
                    </strong>

                </div>

            </div>


            <!-- Array Representation -->

            <div class="heap-array-panel">

                <h4>Array Representation</h4>

                <div id="heapArray"
                     class="heap-array">
                </div>

            </div>


            <!-- Tree Toolbar -->

            <div class="tree-toolbar">

                <div class="tree-toolbar-actions">

                    <button id="heapZoomOut"
                            class="tree-tool-btn"
                            aria-label="Zoom out">
                        −
                    </button>

                    <span class="tree-zoom-value"
                          id="treeZoomValue">
                        100%
                    </span>

                    <button id="heapZoomIn"
                            class="tree-tool-btn"
                            aria-label="Zoom in">
                        +
                    </button>

                    <button id="heapFit"
                            class="tree-tool-btn">
                        Fit
                    </button>

                </div>

                <span class="tree-hint">
                    Select an array cell or tree node.
                </span>

            </div>


            <!-- Tree Representation -->

            <div class="tree-canvas">

                <svg id="heapSVG"
                     class="tree-svg"
                     aria-label="Interactive heap visualization">
                </svg>

            </div>


            <!-- Color Guide -->

            <div class="heap-legend">

                <div>
                    <span class="heap-dot heap-normal-color"></span>
                    Normal
                </div>

                <div>
                    <span class="heap-dot heap-root-color"></span>
                    Root
                </div>

                <div>
                    <span class="heap-dot heap-parent-color"></span>
                    Parent
                </div>

                <div>
                    <span class="heap-dot heap-child-color"></span>
                    Child
                </div>

                <div>
                    <span class="heap-dot heap-current-color"></span>
                    Current
                </div>

                <div>
                    <span class="heap-dot heap-swap-color"></span>
                    Swapping
                </div>

            </div>


            <!-- Heap Property -->

            <div class="heap-property valid"
                 id="heapProperty">

                <span>
                    ${isMin
                        ? "Parent ≤ Children"
                        : "Parent ≥ Children"}
                </span>

                <strong id="heapValidity">
                    Valid
                </strong>

            </div>


            <!-- Index Calculations -->

            <div class="heap-calculation-panel">

                <h4>Index Calculations</h4>

                <div class="heap-calculation"
                     id="heapCalculation">

                    Select a node to view its parent
                    and child calculations.

                </div>

            </div>


            <!-- Sorted Output -->

            <div class="heap-sorted-panel">

                <h4>Heap Sort Output</h4>

                <div class="heap-sorted-array"
                     id="heapSorted">

                    <span class="heap-empty">
                        Perform Heap Sort to see the result.
                    </span>

                </div>

            </div>


            <div class="tree-output"
                 id="heapOutput">

                Heap = [ ]

            </div>

        </div>

    `;


    // =====================================
    // OPERATION CONTROLS
    // =====================================

    controls.innerHTML = `

        <div class="tree-controls">

            <div class="tree-control-group">

                <h4>Input Values</h4>

                <div class="tree-control-row">

                    <input type="number"
                           id="heapValue"
                           placeholder="Value"
                           aria-label="Heap value"
                           min="-999"
                           max="999">

                    <input type="number"
                           id="heapIndex"
                           placeholder="Index"
                           aria-label="Heap index"
                           min="0">

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Basic Operations</h4>

                <div class="tree-control-row">

                    <button id="heapInsert"
                            class="control-btn btn-success">
                        Insert
                    </button>

                    <button id="heapExtract"
                            class="control-btn btn-danger">
                        Extract ${isMin ? "Min" : "Max"}
                    </button>

                    <button id="heapPeek"
                            class="control-btn btn-warning">
                        Peek
                    </button>

                    <button id="heapDelete"
                            class="control-btn btn-danger">
                        Delete Index
                    </button>

                    <button id="heapUpdate"
                            class="control-btn btn-primary">
                        Update
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Build Custom Heap</h4>

                <div class="tree-control-row">

                    <input type="text"
                           id="heapCustom"
                           class="heap-custom-input"
                           placeholder="50, 30, 70, 10, 20"
                           aria-label="Comma separated values">

                    <button id="heapBuild"
                            class="control-btn btn-primary">
                        Build Heap
                    </button>

                </div>

                <span class="heap-help">

                    Enter comma-separated integers.
                    Building a heap replaces existing elements.

                </span>

            </div>


            <div class="tree-control-group">

                <h4>Advanced Operations</h4>

                <div class="tree-control-row">

                    <button id="heapUp"
                            class="control-btn btn-primary">
                        Heapify Up
                    </button>

                    <button id="heapDown"
                            class="control-btn btn-primary">
                        Heapify Down
                    </button>

                    <button id="heapSort"
                            class="control-btn btn-success">
                        Heap Sort
                    </button>

                    <button id="heapValidate"
                            class="control-btn btn-primary">
                        Validate Heap
                    </button>

                </div>

                <span class="heap-help">

                    Heapify Up and Heapify Down demonstrate
                    comparisons starting from the selected index.

                </span>

            </div>


            <div class="tree-control-group">

                <h4>Demonstrations</h4>

                <div class="tree-control-row">

                    <button id="heapUpExample"
                            class="control-btn btn-secondary">
                        Heapify Up Example
                    </button>

                    <button id="heapDownExample"
                            class="control-btn btn-secondary">
                        Heapify Down Example
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Utilities</h4>

                <div class="tree-control-row">

                    <button id="heapRandom"
                            class="control-btn btn-secondary">
                        Random
                    </button>

                    <button id="heapClear"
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

    const valueInput =
        document.getElementById("heapValue");

    const indexInput =
        document.getElementById("heapIndex");

    const customInput =
        document.getElementById("heapCustom");

    const calculation =
        document.getElementById("heapCalculation");

    const output =
        document.getElementById("heapOutput");

    const sortedOutput =
        document.getElementById("heapSorted");


    // =====================================
    // RENDERER
    // =====================================

    const renderer = new HeapRenderer(

        "heapSVG",

        "heapArray",

        selectNode

    );


    // =====================================
    // UPDATE STATISTICS
    // =====================================

    function updateStatistics() {

        document.getElementById(
            "heapRoot"
        ).textContent = heap.peek() ?? "NULL";

        document.getElementById(
            "heapHeight"
        ).textContent = heap.height();

        document.getElementById(
            "heapSwaps"
        ).textContent = heap.swapCount;

        document.getElementById(
            "heapComparisons"
        ).textContent = heap.comparisonCount;

        const valid = heap.validate();

        document.getElementById(
            "heapProperty"
        ).className =
            `heap-property ${valid ? "valid" : "invalid"}`;

        document.getElementById(
            "heapValidity"
        ).textContent = valid
            ? "✓ Valid"
            : "✕ Violation";

        updateSize(heap.size());

    }


    // =====================================
    // RENDER HEAP
    // =====================================

    function renderHeap(animatedIndex = null) {

        renderer.renderHeap(

            heap.data,

            animatedIndex

        );

        updateStatistics();

        output.textContent =
            `Heap = [ ${heap.data.join(", ")} ]`;

    }


    // =====================================
    // INDEX INFORMATION
    // =====================================

    function showCalculation(index) {

        if (!heap.validIndex(index)) return;

        const parent = heap.parent(index);

        const left = heap.left(index);

        const right = heap.right(index);

        calculation.innerHTML = `

            <strong>
                Selected Index = ${index}
            </strong>

            <br>

            Value = ${heap.data[index]}

            <br><br>

            Parent = floor((${index} - 1) / 2)

            <br>

            Parent Index = ${
                parent >= 0 ? parent : "None"
            }

            <br>

            Parent Value = ${
                parent >= 0
                    ? heap.data[parent]
                    : "Root node"
            }

            <br><br>

            Left Child = 2 × ${index} + 1 = ${left}

            <br>

            Left Value = ${
                heap.validIndex(left)
                    ? heap.data[left]
                    : "None"
            }

            <br><br>

            Right Child = 2 × ${index} + 2 = ${right}

            <br>

            Right Value = ${
                heap.validIndex(right)
                    ? heap.data[right]
                    : "None"
            }

        `;

    }


    // =====================================
    // SELECT NODE OR ARRAY CELL
    // =====================================

    function selectNode(node) {

        renderer.clearHighlights();

        const index = node.index;

        const parent = heap.parent(index);

        const left = heap.left(index);

        const right = heap.right(index);

        indexInput.value = index;

        renderer.highlightIndex(index, "active");

        if (heap.validIndex(parent)) {

            renderer.highlightIndex(
                parent,
                "parent"
            );

        }

        if (heap.validIndex(left)) {

            renderer.highlightIndex(
                left,
                "child"
            );

        }

        if (heap.validIndex(right)) {

            renderer.highlightIndex(
                right,
                "child"
            );

        }

        showCalculation(index);

        updateStatus(
            `Selected index ${index}, value ${heap.data[index]}.`
        );

    }


    // =====================================
    // INPUT VALIDATION
    // =====================================

    function readValue() {

        const raw = valueInput.value.trim();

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


    function readIndex() {

        const raw = indexInput.value.trim();

        const index = Number(raw);

        if (
            raw === "" ||
            !heap.validIndex(index)
        ) {

            showNotification(
                `Enter an index between 0 and ${heap.size() - 1}.`,
                "error"
            );

            return null;

        }

        return index;

    }


    function readCustomArray() {

        const raw = customInput.value.trim();

        if (raw === "") {

            showNotification(
                "Enter comma-separated integers.",
                "error"
            );

            return null;

        }

        const parts = raw.split(",");

        if (parts.length > MAX_SIZE) {

            showNotification(
                `Maximum ${MAX_SIZE} elements allowed.`,
                "error"
            );

            return null;

        }

        const values = [];

        for (const part of parts) {

            const text = part.trim();

            const value = Number(text);

            if (

                !/^-?\d+$/.test(text) ||

                !Number.isInteger(value) ||

                value < -999 ||

                value > 999

            ) {

                showNotification(
                    "Every element must be an integer from -999 to 999.",
                    "error"
                );

                return null;

            }

            values.push(value);

        }

        return values;

    }


    function checkEmpty() {

        if (heap.isEmpty()) {

            updateStatus("Heap is empty.");

            showNotification(
                "Heap is empty.",
                "error"
            );

            return true;

        }

        return false;

    }


    // =====================================
    // RESET SORTED OUTPUT
    // =====================================

    function clearSortedOutput() {

        sortedOutput.innerHTML = `

            <span class="heap-empty">

                Perform Heap Sort to see the result.

            </span>

        `;

    }


    // =====================================
    // EXECUTION CONTROLLER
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
    // PSEUDOCODE
    // =====================================

    function showHeapCode(operation) {

        const preferred = isMin

            ? "SMALLER"

            : "LARGER";

        displayPseudocode([

            `${operation}()`,

            "INSERT, REMOVE or UPDATE element",

            "DETERMINE heapify direction",

            "FIND parent or child indexes",

            `COMPARE values to select ${preferred} element`,

            "IF heap property is violated",

            "    SWAP elements",

            "    CONTINUE heapify",

            "RETURN valid heap"

        ]);

    }


    // =====================================
    // GENERATOR VISUALIZATION
    // =====================================

    async function visualizeSteps(generator) {

        let result = generator.next();

        while (!result.done) {

            const step = result.value;

            switch (step.action) {


                // =========================
                // INSERT
                // =========================

                case "insert":

                    highlightLine(1);

                    renderHeap(step.index);

                    renderer.highlightIndex(
                        step.index,
                        "found"
                    );

                    showCalculation(step.index);

                    updateStatus(
                        `Inserted ${step.value} at index ${step.index}.`
                    );

                    await delay(700);

                    break;


                // =========================
                // COMPARE
                // =========================

                case "compare":

                    renderer.clearHighlights();

                    highlightLine(4);

                    renderer.highlightIndex(
                        step.first,
                        "active"
                    );

                    renderer.highlightIndex(
                        step.second,
                        "parent"
                    );

                    showCalculation(step.first);

                    updateStatistics();

                    updateStatus(

                        `Compare ${step.firstValue} ` +

                        `${comparisonSymbol} ` +

                        `${step.secondValue} → ${step.result}`

                    );

                    await delay(650);

                    break;


                // =========================
                // BEFORE SWAP
                // =========================

                case "beforeSwap":

                    highlightLine(6);

                    updateStatus(

                        `Swapping ${step.firstValue} ` +

                        `and ${step.secondValue}.`

                    );

                    await renderer.animateSwap(

                        step.first,

                        step.second

                    );

                    break;


                // =========================
                // AFTER SWAP
                // =========================

                case "afterSwap":

                    renderHeap();

                    renderer.highlightIndex(
                        step.first,
                        "found"
                    );

                    renderer.highlightIndex(
                        step.second,
                        "found"
                    );

                    highlightLine(7);

                    updateStatus(
                        "Swap completed. Continuing heapify."
                    );

                    await delay(350);

                    break;


                // =========================
                // REMOVE
                // =========================

                case "remove":

                    renderer.clearHighlights();

                    highlightLine(1);

                    renderer.highlightIndex(
                        step.index,
                        "removing"
                    );

                    updateStatus(
                        `Removing ${step.value} from index ${step.index}.`
                    );

                    await delay(700);

                    break;


                // =========================
                // REPLACE
                // =========================

                case "replace":

                    renderHeap();

                    renderer.highlightIndex(
                        step.index,
                        "active"
                    );

                    highlightLine(2);

                    updateStatus(

                        `Moved ${step.value} to index ${step.index}. ` +

                        "Restoring heap property."

                    );

                    await delay(650);

                    break;


                // =========================
                // UPDATE VALUE
                // =========================

                case "update":

                    highlightLine(1);

                    renderHeap();

                    renderer.highlightIndex(
                        step.index,
                        "active"
                    );

                    updateStatus(

                        `Changed ${step.oldValue} ` +

                        `to ${step.value} at index ${step.index}.`

                    );

                    await delay(650);

                    break;


                // =========================
                // BUILD HEAP
                // =========================

                case "build":

                    highlightLine(1);

                    renderHeap();

                    updateStatus(
                        "Initial array loaded. Starting bottom-up heap construction."
                    );

                    await delay(800);

                    break;


                // =========================
                // HEAPIFY
                // =========================

                case "heapify":

                    renderer.clearHighlights();

                    highlightLine(3);

                    renderer.highlightIndex(
                        step.index,
                        "active"
                    );

                    showCalculation(step.index);

                    updateStatus(
                        `Heapifying subtree at index ${step.index}.`
                    );

                    await delay(550);

                    break;


                // =========================
                // EMPTY OR REMOVED
                // =========================

                case "empty":

                case "removed":

                    renderHeap();

                    await delay(300);

                    break;

            }

            result = generator.next();

        }

        highlightLine(8);

        renderHeap();

        return result.value;

    }


    // =====================================
    // INSERT ELEMENT
    // =====================================

    async function insert() {

        const value = readValue();

        if (value === null) return;

        if (heap.size() >= MAX_SIZE) {

            showNotification(
                `Visualization limit is ${MAX_SIZE} elements.`,
                "error"
            );

            return;

        }

        await execute(async () => {

            clearSortedOutput();

            showHeapCode("INSERT");

            const index = await visualizeSteps(

                heap.insertSteps(value)

            );

            renderer.highlightIndex(
                index,
                "found"
            );

            showCalculation(index);

            updateStatus(
                `${value} inserted at final index ${index}.`
            );

            addHistory(
                `Insert(${value}) → Index ${index}`
            );

            showNotification("Element inserted.");

            valueInput.value = "";

        });

    }


    // =====================================
    // EXTRACT ROOT
    // =====================================

    async function extractRoot() {

        if (checkEmpty()) return;

        await execute(async () => {

            clearSortedOutput();

            showHeapCode(
                isMin ? "EXTRACT_MIN" : "EXTRACT_MAX"
            );

            const value = await visualizeSteps(

                heap.extractSteps()

            );

            if (!heap.isEmpty()) {

                renderer.highlightIndex(0, "found");

                showCalculation(0);

            } else {

                calculation.textContent =
                    "Heap is empty.";

            }

            output.textContent =

                `Extracted ${rootName}: ${value} | ` +

                `Heap: [${heap.data.join(", ")}]`;

            updateStatus(
                `${rootName} element ${value} extracted.`
            );

            addHistory(
                `Extract ${rootName} → ${value}`
            );

            showNotification(
                `Extracted ${value}.`
            );

        });

    }


    // =====================================
    // PEEK ROOT
    // =====================================

    async function peek() {

        if (checkEmpty()) return;

        await execute(async () => {

            displayPseudocode([

                "PEEK()",
                "IF size == 0 RETURN EMPTY",
                "RETURN heap[0]"

            ]);

            highlightLine(2);

            renderer.highlightIndex(0, "active");

            showCalculation(0);

            await delay(650);

            renderer.highlightIndex(0, "found");

            const value = heap.peek();

            output.textContent =
                `Root value = ${value}`;

            updateStatus(
                `${rootName} element is ${value}.`
            );

            addHistory(`Peek() → ${value}`);

            showNotification(
                `Root: ${value}`,
                "info"
            );

        });

    }


    // =====================================
    // DELETE AT INDEX
    // =====================================

    async function deleteIndex() {

        if (checkEmpty()) return;

        const index = readIndex();

        if (index === null) return;

        await execute(async () => {

            clearSortedOutput();

            showHeapCode("DELETE_AT_INDEX");

            const removed = await visualizeSteps(

                heap.deleteSteps(index)

            );

            updateStatus(
                `${removed} deleted from index ${index}.`
            );

            calculation.textContent =
                "Select a node to view its updated relationships.";

            addHistory(
                `Delete(${index}) → ${removed}`
            );

            showNotification("Element deleted.");

            indexInput.value = "";

        });

    }


    // =====================================
    // UPDATE VALUE
    // =====================================

    async function updateValue() {

        if (checkEmpty()) return;

        const index = readIndex();

        if (index === null) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            clearSortedOutput();

            const oldValue = heap.data[index];

            showHeapCode("UPDATE");

            const finalIndex = await visualizeSteps(

                heap.updateSteps(index, value)

            );

            renderer.highlightIndex(
                finalIndex,
                "found"
            );

            showCalculation(finalIndex);

            output.textContent =

                `${oldValue} → ${value} | ` +

                `Final index = ${finalIndex}`;

            updateStatus(
                "Value updated and heap property restored."
            );

            addHistory(
                `Update(${index}): ${oldValue} → ${value}`
            );

            showNotification("Element updated.");

            valueInput.value = "";

            indexInput.value = "";

        });

    }


    // =====================================
    // BUILD CUSTOM HEAP
    // =====================================

    async function buildHeap() {

        const values = readCustomArray();

        if (values === null) return;

        await execute(async () => {

            clearSortedOutput();

            showHeapCode("BUILD_HEAP");

            await visualizeSteps(

                heap.buildSteps(values)

            );

            showCalculation(0);

            output.textContent =
                `Built Heap: [${heap.data.join(", ")}]`;

            updateStatus(
                `${config.title} constructed successfully.`
            );

            addHistory(
                `Build Heap: [${values.join(", ")}]`
            );

            showNotification("Heap constructed.");

        });

    }


    // =====================================
    // MANUAL HEAPIFY
    // =====================================

    async function heapify(direction) {

        if (checkEmpty()) return;

        const index = readIndex();

        if (index === null) return;

        await execute(async () => {

            const oldSwaps = heap.swapCount;

            const upward = direction === "up";

            showHeapCode(
                upward ? "HEAPIFY_UP" : "HEAPIFY_DOWN"
            );

            renderer.highlightIndex(
                index,
                "active"
            );

            showCalculation(index);

            await delay(450);

            const finalIndex = await visualizeSteps(

                upward

                    ? heap.heapifyUpSteps(index)

                    : heap.heapifyDownSteps(index)

            );

            renderer.highlightIndex(
                finalIndex,
                "found"
            );

            const swaps =
                heap.swapCount - oldSwaps;

            updateStatus(

                swaps === 0

                    ? "Heap property already satisfied."

                    : `Heapify completed with ${swaps} swaps.`

            );

            addHistory(
                `Heapify ${direction}(${index})`
            );

        });

    }


    // =====================================
    // HEAPIFY EXAMPLES
    // =====================================

    async function heapifyExample(direction) {

        await execute(async () => {

            clearSortedOutput();

            const values = isMin

                ? [10, 20, 15, 40, 50, 30, 25]

                : [90, 70, 80, 40, 50, 60, 65];

            heap.data = [...values];

            heap.resetCounters();

            renderHeap();

            updateStatus(
                "Example heap initialized."
            );

            await delay(850);

            if (direction === "up") {

                showHeapCode("HEAPIFY_UP");

                const newValue = isMin ? 5 : 100;

                await visualizeSteps(

                    heap.insertSteps(newValue)

                );

            } else {

                showHeapCode("HEAPIFY_DOWN");

                const newRoot = isMin ? 100 : 5;

                heap.data[0] = newRoot;

                renderHeap();

                renderer.highlightIndex(
                    0,
                    "removing"
                );

                updateStatus(
                    `Root changed to ${newRoot}. Heap property violated.`
                );

                await delay(1000);

                await visualizeSteps(

                    heap.heapifyDownSteps(0)

                );

            }

            showCalculation(0);

            output.textContent =

                `Heapify ${direction} completed | ` +

                `Swaps: ${heap.swapCount}`;

            updateStatus(
                "Heap property restored."
            );

            addHistory(
                `Heapify ${direction} demonstration`
            );

            showNotification(
                "Demonstration completed."
            );

        });

    }


    // =====================================
    // HEAP SORT
    // =====================================

    async function heapSort() {

        if (checkEmpty()) return;

        await execute(async () => {

            const originalHeap = heap;

            const copy = new HeapModel(config.type);

            copy.data = [...originalHeap.data];

            heap = copy;

            const sorted = [];

            sortedOutput.innerHTML = "";

            try {

                while (!heap.isEmpty()) {

                    showHeapCode(

                        isMin

                            ? "EXTRACT_MIN_FOR_SORT"

                            : "EXTRACT_MAX_FOR_SORT"

                    );

                    const value = await visualizeSteps(

                        heap.extractSteps()

                    );

                    sorted.push(value);

                    const element =
                        document.createElement("div");

                    element.className =
                        "heap-sorted-value animate-insert";

                    element.textContent = value;

                    sortedOutput.appendChild(element);

                    output.textContent =
                        `Sorted: [${sorted.join(", ")}]`;

                    updateStatus(

                        `Extracted ${value}. ` +

                        `${heap.size()} elements remaining.`

                    );

                    await delay(500);

                }

                const swaps = heap.swapCount;

                const comparisons = heap.comparisonCount;

                output.textContent =

                    `Sorted: [${sorted.join(", ")}] | ` +

                    `Swaps: ${swaps} | ` +

                    `Comparisons: ${comparisons}`;

                addHistory(
                    `Heap Sort → ${sorted.join(", ")}`
                );

            } finally {

                heap = originalHeap;

                renderer.renderHeap(heap.data);

                updateStatistics();

                showCalculation(0);

            }

            updateStatus(

                isMin

                    ? "Ascending order completed. Original heap restored."

                    : "Descending order completed. Original heap restored."

            );

            showNotification("Heap Sort completed.");

        });

    }


    // =====================================
    // VALIDATE HEAP
    // =====================================

    async function validateHeap() {

        await execute(async () => {

            displayPseudocode([

                "VALIDATE_HEAP()",
                "FOR i = 1 TO size - 1",
                "    parent = floor((i - 1) / 2)",

                isMin
                    ? "    IF heap[i] < heap[parent]"
                    : "    IF heap[i] > heap[parent]",

                "        RETURN FALSE",
                "RETURN TRUE"

            ]);

            for (let i = 1; i < heap.size(); i++) {

                renderer.clearHighlights();

                const parent = heap.parent(i);

                highlightLine(2);

                renderer.highlightIndex(
                    parent,
                    "parent"
                );

                renderer.highlightIndex(
                    i,
                    "child"
                );

                showCalculation(i);

                updateStatus(

                    `Checking parent ${heap.data[parent]} ` +

                    `and child ${heap.data[i]}.`

                );

                await delay(450);

                highlightLine(3);

                if (

                    heap.hasPriority(

                        heap.data[i],

                        heap.data[parent]

                    )

                ) {

                    highlightLine(4);

                    renderer.highlightIndex(
                        i,
                        "removing"
                    );

                    output.textContent =
                        `Violation detected at index ${i}.`;

                    showNotification(
                        "Invalid heap.",
                        "error"
                    );

                    addHistory("Validate Heap → false");

                    return;

                }

                renderer.highlightIndex(
                    i,
                    "found"
                );

            }

            highlightLine(5);

            renderer.clearHighlights();

            output.textContent =
                `Valid ${config.title} = TRUE`;

            updateStatus(
                "All parent-child relationships are valid."
            );

            addHistory("Validate Heap → true");

            showNotification("Valid heap.");

        });

    }


    // =====================================
    // RANDOM HEAP
    // =====================================

    async function randomHeap() {

        await execute(async () => {

            clearSortedOutput();

            const values = [];

            for (let i = 0; i < 7; i++) {

                values.push(
                    Math.floor(Math.random() * 90) + 10
                );

            }

            showHeapCode("BUILD_RANDOM_HEAP");

            await visualizeSteps(

                heap.buildSteps(values)

            );

            showCalculation(0);

            updateStatus(
                "Random heap generated."
            );

            addHistory(
                `Random Heap: [${heap.data.join(", ")}]`
            );

            showNotification("Random heap generated.");

        });

    }


    // =====================================
    // CLEAR HEAP
    // =====================================

    async function clearHeap() {

        await execute(async () => {

            displayPseudocode([

                "CLEAR_HEAP()",
                "REMOVE all elements",
                "RESET swap counter",
                "RESET comparison counter"

            ]);

            highlightLine(1);

            for (let i = heap.size() - 1; i >= 0; i--) {

                renderer.highlightIndex(
                    i,
                    "removing"
                );

                await delay(100);

            }

            heap.clear();

            renderHeap();

            clearSortedOutput();

            calculation.textContent =
                "Select a node to view its calculations.";

            valueInput.value = "";

            indexInput.value = "";

            customInput.value = "";

            highlightLine(3);

            updateStatus("Heap cleared.");

            addHistory("Clear Heap");

            showNotification("Heap cleared.");

        });

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("heapInsert")
        .addEventListener("click", insert);

    document.getElementById("heapExtract")
        .addEventListener("click", extractRoot);

    document.getElementById("heapPeek")
        .addEventListener("click", peek);

    document.getElementById("heapDelete")
        .addEventListener("click", deleteIndex);

    document.getElementById("heapUpdate")
        .addEventListener("click", updateValue);

    document.getElementById("heapBuild")
        .addEventListener("click", buildHeap);


    // Heapify

    document.getElementById("heapUp")
        .addEventListener("click", () => {

            heapify("up");

        });

    document.getElementById("heapDown")
        .addEventListener("click", () => {

            heapify("down");

        });


    // Examples

    document.getElementById("heapUpExample")
        .addEventListener("click", () => {

            heapifyExample("up");

        });

    document.getElementById("heapDownExample")
        .addEventListener("click", () => {

            heapifyExample("down");

        });


    // Advanced Operations

    document.getElementById("heapSort")
        .addEventListener("click", heapSort);

    document.getElementById("heapValidate")
        .addEventListener("click", validateHeap);


    // Utilities

    document.getElementById("heapRandom")
        .addEventListener("click", randomHeap);

    document.getElementById("heapClear")
        .addEventListener("click", clearHeap);


    // Zoom Controls

    document.getElementById("heapZoomIn")
        .addEventListener("click", () => {

            renderer.zoom(1.2);

        });

    document.getElementById("heapZoomOut")
        .addEventListener("click", () => {

            renderer.zoom(0.8);

        });

    document.getElementById("heapFit")
        .addEventListener("click", () => {

            renderer.fitToScreen();

        });


    // Keyboard Support

    valueInput.addEventListener("keydown", (event) => {

        if (
            event.key === "Enter" &&
            !operationRunning
        ) {

            insert();

        }

    });


    customInput.addEventListener("keydown", (event) => {

        if (
            event.key === "Enter" &&
            !operationRunning
        ) {

            buildHeap();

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

    renderHeap();

    updateStatus(
        `${config.title} initialized successfully.`
    );

}