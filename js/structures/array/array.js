function initializeArray() {

    // =====================================
    // ARRAY VARIABLES
    // =====================================

    let capacity = 10;

    let size = 0;

    let array = new Array(capacity).fill(null);

    const MAX_CAPACITY = 30;


    // =====================================
    // HTML ELEMENTS
    // =====================================

    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // =====================================
    // ARRAY INFORMATION
    // =====================================

    document.getElementById(
        "structureTitle"
    ).textContent = "Array";

    document.getElementById(
        "structureDescription"
    ).textContent =
        "A linear data structure that stores elements at indexed positions.";

    document.getElementById(
        "explanation"
    ).innerHTML = `

        <strong>Array</strong>

        <br><br>

        An array stores a collection of elements
        in consecutive memory locations in the
        traditional fixed-size array model.

        <br><br>

        <strong>Index</strong>

        <br>

        The position of an element.
        Array indexing starts from zero.

        <br><br>

        <strong>Capacity</strong>

        <br>

        Maximum number of elements
        the array can store.

        <br><br>

        <strong>Size</strong>

        <br>

        Current number of stored elements.

        <br><br>

        Insertion and deletion may require
        shifting existing elements.

    `;


    // =====================================
    // COMPLEXITY TABLE
    // =====================================

    displayComplexity([

        {
            name: "Access",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Insert End",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Insert Index",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Delete End",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Delete Index",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Update",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Linear Search",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Binary Search",
            time: "O(log n)",
            space: "O(1)"
        },

        {
            name: "Traverse",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Reverse",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Bubble Sort",
            time: "O(n²)",
            space: "O(1)"
        }

    ]);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="array-wrapper">

            <div class="array-information">

                <div class="array-stat">

                    Capacity

                    <strong id="arrayCapacity">
                        10
                    </strong>

                </div>

                <div class="array-stat">

                    Size

                    <strong id="arraySize">
                        0
                    </strong>

                </div>

                <div class="array-stat">

                    Available

                    <strong id="arrayAvailable">
                        10
                    </strong>

                </div>

            </div>

            <div class="array-container"
                 id="arrayContainer">
            </div>

            <div class="array-output"
                 id="arrayOutput">

                Array = [ ]

            </div>

        </div>

    `;


    // =====================================
    // OPERATION CONTROLS
    // =====================================

    controls.innerHTML = `

        <div class="array-controls">

            <div class="array-control-group">

                <h4>Create Array</h4>

                <div class="array-control-row">

                    <input type="number"
                           id="capacityInput"
                           placeholder="Capacity"
                           aria-label="Array capacity"
                           min="1"
                           max="30"
                           value="10">

                    <button class="control-btn btn-primary"
                            id="createArrayBtn">
                        Create
                    </button>

                    <button class="control-btn btn-secondary"
                            id="randomArrayBtn">
                        Random
                    </button>

                    <button class="control-btn btn-danger"
                            id="clearArrayBtn">
                        Clear
                    </button>

                </div>

            </div>


            <div class="array-control-group">

                <h4>Input Values</h4>

                <div class="array-control-row">

                    <input type="number"
                           id="arrayValueInput"
                           placeholder="Value"
                           aria-label="Array value"
                           min="-9999"
                           max="9999">

                    <input type="number"
                           id="arrayIndexInput"
                           placeholder="Index"
                           aria-label="Array index"
                           min="0">

                </div>

            </div>


            <div class="array-control-group">

                <h4>Insertion</h4>

                <div class="array-control-row">

                    <button class="control-btn btn-success"
                            id="insertBeginningBtn">
                        Insert First
                    </button>

                    <button class="control-btn btn-success"
                            id="insertEndBtn">
                        Insert Last
                    </button>

                    <button class="control-btn btn-success"
                            id="insertIndexBtn">
                        Insert at Index
                    </button>

                </div>

            </div>


            <div class="array-control-group">

                <h4>Deletion</h4>

                <div class="array-control-row">

                    <button class="control-btn btn-danger"
                            id="deleteBeginningBtn">
                        Delete First
                    </button>

                    <button class="control-btn btn-danger"
                            id="deleteEndBtn">
                        Delete Last
                    </button>

                    <button class="control-btn btn-danger"
                            id="deleteIndexBtn">
                        Delete at Index
                    </button>

                </div>

            </div>


            <div class="array-control-group">

                <h4>Searching and Updating</h4>

                <div class="array-control-row">

                    <button class="control-btn btn-warning"
                            id="linearSearchBtn">
                        Linear Search
                    </button>

                    <button class="control-btn btn-warning"
                            id="binarySearchBtn">
                        Binary Search
                    </button>

                    <button class="control-btn btn-primary"
                            id="updateArrayBtn">
                        Update
                    </button>

                </div>

            </div>


            <div class="array-control-group">

                <h4>Other Operations</h4>

                <div class="array-control-row">

                    <button class="control-btn btn-primary"
                            id="traverseArrayBtn">
                        Traverse
                    </button>

                    <button class="control-btn btn-primary"
                            id="reverseArrayBtn">
                        Reverse
                    </button>

                    <button class="control-btn btn-primary"
                            id="sortArrayBtn">
                        Bubble Sort
                    </button>

                </div>

            </div>

        </div>

    `;


    // =====================================
    // INPUT REFERENCES
    // =====================================

    const arrayContainer =
        document.getElementById("arrayContainer");

    const arrayOutput =
        document.getElementById("arrayOutput");

    const valueInput =
        document.getElementById("arrayValueInput");

    const indexInput =
        document.getElementById("arrayIndexInput");

    const capacityInput =
        document.getElementById("capacityInput");


    // =====================================
    // RENDER ARRAY
    // =====================================

    function renderArray() {

        arrayContainer.innerHTML = "";

        for (let i = 0; i < capacity; i++) {

            const cell = document.createElement("div");

            cell.className = "array-cell";


            // Pointer

            const pointer =
                document.createElement("div");

            pointer.className = "array-pointer";

            pointer.id = `pointer-${i}`;


            // Value

            const value =
                document.createElement("div");

            value.className = "array-value";

            value.id = `array-value-${i}`;

            if (array[i] === null) {

                value.textContent = "—";

                value.classList.add("empty");

            } else {

                value.textContent = array[i];

            }


            // Index

            const index =
                document.createElement("div");

            index.className = "array-index";

            index.textContent = `[${i}]`;


            cell.appendChild(pointer);

            cell.appendChild(value);

            cell.appendChild(index);

            arrayContainer.appendChild(cell);

        }

        document.getElementById(
            "arrayCapacity"
        ).textContent = capacity;

        document.getElementById(
            "arraySize"
        ).textContent = size;

        document.getElementById(
            "arrayAvailable"
        ).textContent = capacity - size;

        arrayOutput.textContent =
            `Array = [ ${array.slice(0, size).join(", ")} ]`;

        updateSize(size);

    }


    // =====================================
    // GET ARRAY CELL
    // =====================================

    function getCell(index) {

        return document.getElementById(
            `array-value-${index}`
        );

    }


    // =====================================
    // POINTER MANAGEMENT
    // =====================================

    function setPointer(index, text) {

        const pointer =
            document.getElementById(`pointer-${index}`);

        if (pointer) {

            if (pointer.textContent) {

                pointer.textContent += "/" + text;

            } else {

                pointer.textContent = text;

            }

            pointer.classList.add("active");

        }

    }


    function clearPointers() {

        document.querySelectorAll(
            ".array-pointer"
        ).forEach((pointer) => {

            pointer.textContent = "";

            pointer.classList.remove("active");

        });

    }


    // =====================================
    // CLEAR HIGHLIGHTS
    // =====================================

    function clearHighlights() {

        document.querySelectorAll(
            ".array-value"
        ).forEach((cell) => {

            cell.classList.remove(
                "comparing",
                "found",
                "removing",
                "visited",
                "inactive",
                "animate-insert",
                "animate-delete",
                "animate-highlight"
            );

        });

        clearPointers();

    }


    // =====================================
    // INPUT VALIDATION
    // =====================================

    function getValue() {

        const input = valueInput.value.trim();

        const value = Number(input);

        if (
            input === "" ||
            !Number.isInteger(value) ||
            value < -9999 ||
            value > 9999
        ) {

            showNotification(
                "Enter an integer between -9999 and 9999.",
                "error"
            );

            return null;

        }

        return value;

    }


    function getIndex(allowEnd = false) {

        const input = indexInput.value.trim();

        const index = Number(input);

        const maximum = allowEnd ? size : size - 1;

        if (maximum < 0) {

            showNotification("Array is empty.", "error");

            return null;

        }

        if (
            input === "" ||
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

        if (size === 0) {

            showNotification(
                "Array is empty.",
                "error"
            );

            updateStatus("Array Underflow!");

            return true;

        }

        return false;

    }


    // =====================================
    // COMMON OPERATION EXECUTION
    // =====================================

    async function executeOperation(operation) {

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
    // ANIMATED ELEMENT MOVEMENT
    // =====================================

    async function animateMovement(from, to) {

        const source = getCell(from);

        const destination = getCell(to);

        const sourceRect =
            source.getBoundingClientRect();

        const destinationRect =
            destination.getBoundingClientRect();

        const distanceX =
            destinationRect.left - sourceRect.left;

        const distanceY =
            destinationRect.top - sourceRect.top;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) return;

        source.style.zIndex = "5";

        const animation = source.animate(

            [
                {
                    transform: "translate(0, 0)"
                },

                {
                    transform:
                        `translate(${distanceX}px, ${distanceY}px)`
                }
            ],

            {
                duration: 500 / animationSpeed,
                easing: "ease-in-out"
            }

        );

        await animation.finished;

        source.style.zIndex = "";

    }


    // =====================================
    // CREATE ARRAY
    // =====================================

    function createArray() {

        const newCapacity = Number(capacityInput.value);

        if (
            !Number.isInteger(newCapacity) ||
            newCapacity < 1 ||
            newCapacity > MAX_CAPACITY
        ) {

            showNotification(
                "Capacity must be between 1 and 30.",
                "error"
            );

            return;

        }

        capacity = newCapacity;

        size = 0;

        array = new Array(capacity).fill(null);

        displayPseudocode([

            "CREATE(capacity)",
            "A = new Array(capacity)",
            "FILL A WITH EMPTY",
            "size = 0"

        ]);

        highlightLine(3);

        renderArray();

        updateStatus(
            `Created an array with capacity ${capacity}.`
        );

        addHistory(`Create Array(${capacity})`);

        showNotification("Array created successfully.");

    }


    // =====================================
    // INSERTION
    // =====================================

    async function insertAt(index) {

        if (index === null) return;

        const value = getValue();

        if (value === null) return;

        displayPseudocode([

            "INSERT(index, value)",
            "IF size == capacity",
            "    RETURN OVERFLOW",
            "FOR i = size DOWN TO index + 1",
            "    A[i] = A[i - 1]",
            "A[index] = value",
            "size = size + 1"

        ]);

        highlightLine(1);

        if (size >= capacity) {

            highlightLine(2);

            updateStatus("Array Overflow!");

            showNotification(
                "Array is full.",
                "error"
            );

            addHistory("Insertion failed: Overflow");

            return;

        }

        await executeOperation(async () => {

            await delay();

            for (let i = size; i > index; i--) {

                clearHighlights();

                highlightLine(3);

                setPointer(i - 1, "From");

                setPointer(i, "To");

                getCell(i - 1)
                    .classList.add("comparing");

                updateStatus(
                    `Shifting ${array[i - 1]} from index ${
                        i - 1
                    } to ${i}.`
                );

                await delay(350);

                highlightLine(4);

                await animateMovement(i - 1, i);

                array[i] = array[i - 1];

                array[i - 1] = null;

                renderArray();

            }

            highlightLine(5);

            array[index] = value;

            size++;

            renderArray();

            setPointer(index, "New");

            getCell(index)
                .classList.add("animate-insert");

            updateStatus(
                `Inserting ${value} at index ${index}.`
            );

            await delay(650);

            highlightLine(6);

            clearHighlights();

            getCell(index)
                .classList.add("found");

            updateStatus(
                `${value} inserted at index ${index}.`
            );

            addHistory(
                `Insert(${index}, ${value})`
            );

            showNotification("Element inserted.");

            valueInput.value = "";

        });

    }


    // =====================================
    // DELETION
    // =====================================

    async function deleteAt(index) {

        if (checkEmpty()) return;

        if (index === null) return;

        await executeOperation(async () => {

            displayPseudocode([

                "DELETE(index)",
                "value = A[index]",
                "FOR i = index TO size - 2",
                "    A[i] = A[i + 1]",
                "A[size - 1] = EMPTY",
                "size = size - 1",
                "RETURN value"

            ]);

            highlightLine(1);

            const deletedValue = array[index];

            setPointer(index, "Delete");

            getCell(index)
                .classList.add("animate-delete");

            updateStatus(
                `Deleting ${deletedValue} from index ${index}.`
            );

            await delay(600);

            array[index] = null;

            renderArray();

            for (let i = index; i < size - 1; i++) {

                clearHighlights();

                highlightLine(2);

                setPointer(i + 1, "From");

                setPointer(i, "To");

                getCell(i + 1)
                    .classList.add("comparing");

                updateStatus(
                    `Shifting ${array[i + 1]} from index ${
                        i + 1
                    } to ${i}.`
                );

                await delay(300);

                highlightLine(3);

                await animateMovement(i + 1, i);

                array[i] = array[i + 1];

                array[i + 1] = null;

                renderArray();

            }

            highlightLine(4);

            array[size - 1] = null;

            await delay(300);

            highlightLine(5);

            size--;

            renderArray();

            highlightLine(6);

            updateStatus(
                `${deletedValue} deleted successfully.`
            );

            addHistory(
                `Delete(${index}) → ${deletedValue}`
            );

            showNotification("Element deleted.");

        });

    }


    // =====================================
    // UPDATE ELEMENT
    // =====================================

    async function updateElement() {

        if (checkEmpty()) return;

        const index = getIndex();

        if (index === null) return;

        const value = getValue();

        if (value === null) return;

        await executeOperation(async () => {

            displayPseudocode([

                "UPDATE(index, value)",
                "oldValue = A[index]",
                "A[index] = value",
                "RETURN SUCCESS"

            ]);

            highlightLine(1);

            const oldValue = array[index];

            setPointer(index, "Update");

            getCell(index)
                .classList.add("comparing");

            updateStatus(
                `Current value at index ${index} is ${oldValue}.`
            );

            await delay(700);

            highlightLine(2);

            array[index] = value;

            renderArray();

            getCell(index)
                .classList.add("animate-insert");

            setPointer(index, "Updated");

            await delay(650);

            highlightLine(3);

            updateStatus(
                `${oldValue} replaced with ${value}.`
            );

            addHistory(
                `Update(${index}): ${oldValue} → ${value}`
            );

            showNotification("Element updated.");

            valueInput.value = "";

        });

    }


    // =====================================
    // LINEAR SEARCH
    // =====================================

    async function linearSearch() {

        if (checkEmpty()) return;

        const target = getValue();

        if (target === null) return;

        await executeOperation(async () => {

            displayPseudocode([

                "LINEAR_SEARCH(target)",
                "FOR i = 0 TO size - 1",
                "    IF A[i] == target",
                "        RETURN i",
                "RETURN -1"

            ]);

            for (let i = 0; i < size; i++) {

                clearPointers();

                highlightLine(1);

                setPointer(i, "i");

                const cell = getCell(i);

                cell.classList.add("comparing");

                updateStatus(
                    `Comparing ${array[i]} with ${target}.`
                );

                highlightLine(2);

                await delay(700);

                if (array[i] === target) {

                    highlightLine(3);

                    cell.classList.remove("comparing");

                    cell.classList.add("found");

                    clearPointers();

                    setPointer(i, "Found");

                    updateStatus(
                        `${target} found at index ${i}. ` +
                        `Comparisons: ${i + 1}.`
                    );

                    addHistory(
                        `Linear Search(${target}) → Index ${i}`
                    );

                    showNotification(
                        `Element found at index ${i}.`
                    );

                    return;

                }

                cell.classList.remove("comparing");

                cell.classList.add("visited");

            }

            highlightLine(4);

            clearPointers();

            updateStatus(
                `${target} not found after ${size} comparisons.`
            );

            addHistory(
                `Linear Search(${target}) → Not Found`
            );

            showNotification("Element not found.", "error");

        });

    }


    // =====================================
    // CHECK SORTED ARRAY
    // =====================================

    function isSorted() {

        for (let i = 0; i < size - 1; i++) {

            if (array[i] > array[i + 1]) {

                return false;

            }

        }

        return true;

    }


    // =====================================
    // BINARY SEARCH
    // =====================================

    async function binarySearch() {

        if (checkEmpty()) return;

        const target = getValue();

        if (target === null) return;

        if (!isSorted()) {

            showNotification(
                "Sort the array before binary search.",
                "error"
            );

            updateStatus(
                "Binary search requires an ascending sorted array."
            );

            return;

        }

        await executeOperation(async () => {

            displayPseudocode([

                "BINARY_SEARCH(target)",
                "low = 0",
                "high = size - 1",
                "WHILE low <= high",
                "    mid = FLOOR((low + high) / 2)",
                "    IF A[mid] == target",
                "        RETURN mid",
                "    ELSE IF A[mid] < target",
                "        low = mid + 1",
                "    ELSE",
                "        high = mid - 1",
                "RETURN -1"

            ]);

            let low = 0;

            let high = size - 1;

            let comparisons = 0;

            while (low <= high) {

                clearHighlights();

                highlightLine(3);

                const mid =
                    Math.floor((low + high) / 2);

                comparisons++;

                for (let i = 0; i < size; i++) {

                    if (i < low || i > high) {

                        getCell(i)
                            .classList.add("inactive");

                    }

                }

                setPointer(low, "L");

                setPointer(high, "H");

                setPointer(mid, "M");

                getCell(mid)
                    .classList.add("comparing");

                highlightLine(4);

                updateStatus(
                    `Low = ${low}, Mid = ${mid}, High = ${high}`
                );

                await delay(800);

                highlightLine(5);

                updateStatus(
                    `Comparing ${array[mid]} with ${target}.`
                );

                await delay(700);

                if (array[mid] === target) {

                    highlightLine(6);

                    getCell(mid)
                        .classList.remove("comparing");

                    getCell(mid)
                        .classList.add("found");

                    clearPointers();

                    setPointer(mid, "Found");

                    updateStatus(
                        `${target} found at index ${mid}. ` +
                        `Comparisons: ${comparisons}.`
                    );

                    addHistory(
                        `Binary Search(${target}) → Index ${mid}`
                    );

                    showNotification(
                        `Element found at index ${mid}.`
                    );

                    return;

                }

                if (array[mid] < target) {

                    highlightLine(8);

                    low = mid + 1;

                    updateStatus(
                        "Searching the right half."
                    );

                } else {

                    highlightLine(10);

                    high = mid - 1;

                    updateStatus(
                        "Searching the left half."
                    );

                }

                await delay(700);

            }

            clearHighlights();

            highlightLine(11);

            updateStatus(
                `${target} not found after ${comparisons} comparisons.`
            );

            addHistory(
                `Binary Search(${target}) → Not Found`
            );

            showNotification("Element not found.", "error");

        });

    }


    // =====================================
    // ARRAY TRAVERSAL
    // =====================================

    async function traverseArray() {

        if (checkEmpty()) return;

        await executeOperation(async () => {

            displayPseudocode([

                "TRAVERSE()",
                "FOR i = 0 TO size - 1",
                "    PRINT A[i]"

            ]);

            const output = [];

            for (let i = 0; i < size; i++) {

                clearPointers();

                highlightLine(1);

                setPointer(i, "i");

                getCell(i)
                    .classList.add("comparing");

                updateStatus(
                    `Visiting index ${i}.`
                );

                await delay(500);

                highlightLine(2);

                output.push(array[i]);

                arrayOutput.textContent =
                    `Traversal = ${output.join(" → ")}`;

                getCell(i)
                    .classList.remove("comparing");

                getCell(i)
                    .classList.add("visited");

                await delay(300);

            }

            clearPointers();

            updateStatus("Traversal completed.");

            addHistory(
                `Traverse → ${output.join(", ")}`
            );

            showNotification("Traversal completed.");

        });

    }


    // =====================================
    // SWAP TWO ELEMENTS
    // =====================================

    async function swapElements(first, second) {

        await Promise.all([

            animateMovement(first, second),

            animateMovement(second, first)

        ]);

        const temp = array[first];

        array[first] = array[second];

        array[second] = temp;

        renderArray();

    }


    // =====================================
    // REVERSE ARRAY
    // =====================================

    async function reverseArray() {

        if (checkEmpty()) return;

        await executeOperation(async () => {

            displayPseudocode([

                "REVERSE()",
                "left = 0",
                "right = size - 1",
                "WHILE left < right",
                "    SWAP(A[left], A[right])",
                "    left = left + 1",
                "    right = right - 1"

            ]);

            let left = 0;

            let right = size - 1;

            while (left < right) {

                clearHighlights();

                highlightLine(3);

                setPointer(left, "Left");

                setPointer(right, "Right");

                getCell(left)
                    .classList.add("comparing");

                getCell(right)
                    .classList.add("comparing");

                updateStatus(
                    `Swapping ${array[left]} and ${array[right]}.`
                );

                await delay(500);

                highlightLine(4);

                await swapElements(left, right);

                getCell(left)
                    .classList.add("found");

                getCell(right)
                    .classList.add("found");

                await delay(400);

                highlightLine(5);

                left++;

                highlightLine(6);

                right--;

            }

            clearHighlights();

            updateStatus("Array reversed successfully.");

            addHistory("Reverse Array");

            showNotification("Array reversed.");

        });

    }


    // =====================================
    // BUBBLE SORT
    // =====================================

    async function bubbleSort() {

        if (checkEmpty()) return;

        await executeOperation(async () => {

            displayPseudocode([

                "BUBBLE_SORT()",
                "FOR i = 0 TO size - 2",
                "    swapped = FALSE",
                "    FOR j = 0 TO size - i - 2",
                "        IF A[j] > A[j + 1]",
                "            SWAP(A[j], A[j + 1])",
                "            swapped = TRUE",
                "    IF swapped == FALSE",
                "        BREAK",
                "RETURN SORTED ARRAY"

            ]);

            for (let i = 0; i < size - 1; i++) {

                highlightLine(1);

                let swapped = false;

                highlightLine(2);

                for (let j = 0; j < size - i - 1; j++) {

                    clearHighlights();

                    highlightLine(3);

                    for (let k = size - i; k < size; k++) {

                        getCell(k)
                            .classList.add("found");

                    }

                    setPointer(j, "j");

                    setPointer(j + 1, "j+1");

                    getCell(j)
                        .classList.add("comparing");

                    getCell(j + 1)
                        .classList.add("comparing");

                    highlightLine(4);

                    updateStatus(
                        `Pass ${i + 1}: Comparing ${array[j]} ` +
                        `and ${array[j + 1]}.`
                    );

                    await delay(400);

                    if (array[j] > array[j + 1]) {

                        highlightLine(5);

                        updateStatus(
                            `${array[j]} > ${array[j + 1]}. Swapping.`
                        );

                        await swapElements(j, j + 1);

                        swapped = true;

                        highlightLine(6);

                        await delay(200);

                    }

                }

                highlightLine(7);

                if (!swapped) {

                    highlightLine(8);

                    break;

                }

            }

            clearHighlights();

            highlightLine(9);

            for (let i = 0; i < size; i++) {

                getCell(i).classList.add("found");

            }

            updateStatus(
                "Array sorted in ascending order."
            );

            addHistory("Bubble Sort");

            showNotification("Sorting completed.");

        });

    }


    // =====================================
    // RANDOM ARRAY GENERATION
    // =====================================

    async function generateRandomArray() {

        await executeOperation(async () => {

            displayPseudocode([

                "GENERATE_RANDOM()",
                "size = 0",
                "REPEAT count TIMES",
                "    A[size] = RANDOM(1, 99)",
                "    size = size + 1"

            ]);

            array = new Array(capacity).fill(null);

            size = 0;

            const count = Math.min(capacity, 8);

            renderArray();

            highlightLine(1);

            for (let i = 0; i < count; i++) {

                highlightLine(3);

                array[i] =
                    Math.floor(Math.random() * 99) + 1;

                size++;

                renderArray();

                getCell(i)
                    .classList.add("animate-insert");

                setPointer(i, "New");

                highlightLine(4);

                updateStatus(
                    `Inserting ${array[i]} at index ${i}.`
                );

                await delay(550);

            }

            clearHighlights();

            updateStatus(
                "Random array generated successfully."
            );

            addHistory(
                `Random Array: [${array.slice(0, size).join(", ")}]`
            );

            showNotification("Random array generated.");

        });

    }


    // =====================================
    // CLEAR ARRAY
    // =====================================

    async function clearArray() {

        if (checkEmpty()) return;

        await executeOperation(async () => {

            displayPseudocode([

                "CLEAR()",
                "WHILE size > 0",
                "    A[size - 1] = EMPTY",
                "    size = size - 1"

            ]);

            while (size > 0) {

                highlightLine(1);

                const index = size - 1;

                setPointer(index, "Clear");

                getCell(index)
                    .classList.add("animate-delete");

                updateStatus(
                    `Removing ${array[index]}.`
                );

                await delay(550);

                highlightLine(2);

                array[index] = null;

                highlightLine(3);

                size--;

                renderArray();

            }

            updateStatus("Array cleared successfully.");

            addHistory("Clear Array");

            showNotification("Array cleared.");

        });

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("createArrayBtn")
        .addEventListener("click", createArray);


    document.getElementById("insertBeginningBtn")
        .addEventListener("click", () => {

            insertAt(0);

        });


    document.getElementById("insertEndBtn")
        .addEventListener("click", () => {

            insertAt(size);

        });


    document.getElementById("insertIndexBtn")
        .addEventListener("click", () => {

            insertAt(getIndex(true));

        });


    document.getElementById("deleteBeginningBtn")
        .addEventListener("click", () => {

            deleteAt(0);

        });


    document.getElementById("deleteEndBtn")
        .addEventListener("click", () => {

            deleteAt(size - 1);

        });


    document.getElementById("deleteIndexBtn")
        .addEventListener("click", () => {

            if (checkEmpty()) return;

            deleteAt(getIndex());

        });


    document.getElementById("updateArrayBtn")
        .addEventListener("click", updateElement);


    document.getElementById("linearSearchBtn")
        .addEventListener("click", linearSearch);


    document.getElementById("binarySearchBtn")
        .addEventListener("click", binarySearch);


    document.getElementById("traverseArrayBtn")
        .addEventListener("click", traverseArray);


    document.getElementById("reverseArrayBtn")
        .addEventListener("click", reverseArray);


    document.getElementById("sortArrayBtn")
        .addEventListener("click", bubbleSort);


    document.getElementById("randomArrayBtn")
        .addEventListener("click", generateRandomArray);


    document.getElementById("clearArrayBtn")
        .addEventListener("click", clearArray);


    // Enter Key Support

    valueInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter" && !operationRunning) {

            insertAt(size);

        }

    });


    // =====================================
    // INITIALIZATION
    // =====================================

    renderArray();

    updateStatus(
        "Array initialized. Insert elements or generate a random array."
    );

}