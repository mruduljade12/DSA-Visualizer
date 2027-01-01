function initializeQueueModule(config) {

    // =====================================
    // QUEUE VARIABLES
    // =====================================

    let capacity = 8;

    let model = config.createModel(capacity);

    const maxCapacity = config.circular ? 8 : 15;


    // =====================================
    // HTML ELEMENTS
    // =====================================

    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // =====================================
    // QUEUE INFORMATION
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

        <div class="queue-wrapper">

            <div class="queue-information">

                <div class="queue-stat">
                    Capacity
                    <strong id="queueCapacity">8</strong>
                </div>

                <div class="queue-stat">
                    Size
                    <strong id="queueSize">0</strong>
                </div>

                <div class="queue-stat">
                    Front
                    <strong id="queueFront">-1</strong>
                </div>

                <div class="queue-stat">
                    Rear
                    <strong id="queueRear">-1</strong>
                </div>

            </div>

            <div id="queueContainer"
                 class="${
                     config.circular
                         ? "circular-queue"
                         : "queue-container"
                 }">
            </div>

            <div class="queue-output"
                 id="queueOutput">
                Queue = [ ]
            </div>

        </div>

    `;


    // =====================================
    // OPERATION CONTROLS
    // =====================================

    controls.innerHTML = `

        <div class="queue-controls">

            <div class="queue-control-group">

                <h4>Create Queue</h4>

                <div class="queue-control-row">

                    <input type="number"
                           id="queueCapacityInput"
                           placeholder="Capacity"
                           aria-label="Queue capacity"
                           min="1"
                           max="${maxCapacity}"
                           value="8">

                    <button id="createQueueBtn"
                            class="control-btn btn-primary">
                        Create
                    </button>

                    <button id="randomQueueBtn"
                            class="control-btn btn-secondary">
                        Random
                    </button>

                    <button id="clearQueueBtn"
                            class="control-btn btn-danger">
                        Clear
                    </button>

                </div>

            </div>

            <div class="queue-control-group">

                <h4>Input Values</h4>

                <div class="queue-control-row">

                    <input type="number"
                           id="queueValueInput"
                           placeholder="Value"
                           aria-label="Queue value"
                           min="-999"
                           max="999">

                    ${
                        config.priority
                        ? `
                            <input type="number"
                                   id="queuePriorityInput"
                                   placeholder="Priority"
                                   aria-label="Priority"
                                   min="1"
                                   max="99">
                        `
                        : ""
                    }

                </div>

            </div>

            <div class="queue-control-group">

                <h4>Queue Operations</h4>

                <div class="queue-control-row"
                     id="queueOperationButtons">
                </div>

            </div>

            <div class="queue-control-group">

                <h4>Queue Status</h4>

                <div class="queue-control-row">

                    <button id="queueEmptyBtn"
                            class="control-btn btn-primary">
                        IsEmpty
                    </button>

                    <button id="queueFullBtn"
                            class="control-btn btn-primary">
                        IsFull
                    </button>

                    <button id="queueSizeBtn"
                            class="control-btn btn-secondary">
                        Size
                    </button>

                </div>

            </div>

        </div>

    `;


    // =====================================
    // REFERENCES
    // =====================================

    const queueContainer =
        document.getElementById("queueContainer");

    const queueOutput =
        document.getElementById("queueOutput");

    const capacityInput =
        document.getElementById("queueCapacityInput");

    const valueInput =
        document.getElementById("queueValueInput");

    const priorityInput =
        document.getElementById("queuePriorityInput");

    const operationButtons =
        document.getElementById("queueOperationButtons");


    // =====================================
    // RENDER QUEUE
    // =====================================

    function renderQueue() {

        queueContainer.innerHTML = "";

        const front = model.front();

        const rear = model.rear();

        const size = model.size();

        if (config.circular) {

            const center = document.createElement("div");

            center.className = "circular-center";

            center.innerHTML = `

                <strong>↻</strong>

                <span>${size} / ${capacity}</span>

            `;

            queueContainer.appendChild(center);

        }

        for (let i = 0; i < capacity; i++) {

            const cell = document.createElement("div");

            cell.className = "queue-cell";


            // Circular Queue Position

            if (config.circular) {

                const angle =
                    (2 * Math.PI * i / capacity)
                    - Math.PI / 2;

                const x = 50 + 38 * Math.cos(angle);

                const y = 50 + 38 * Math.sin(angle);

                cell.style.left = `${x}%`;

                cell.style.top = `${y}%`;

            }


            // FRONT and REAR Pointer

            const pointer = document.createElement("div");

            pointer.className = "queue-pointer";

            if (i === front && i === rear && size > 0) {

                pointer.textContent = "F / R";

                pointer.classList.add("both");

            } else if (i === front && size > 0) {

                pointer.textContent = "FRONT";

                pointer.classList.add("front");

            } else if (i === rear && size > 0) {

                pointer.textContent = "REAR";

                pointer.classList.add("rear");

            }


            // Queue Value

            const value = document.createElement("div");

            value.className = "queue-value";

            value.id = `queue-cell-${i}`;

            const item = model.slots[i];

            if (item === null) {

                value.textContent = "—";

                value.classList.add("empty");

                if (
                    config.linear &&
                    front !== -1 &&
                    i < front
                ) {

                    value.classList.add("unavailable");

                }

            } else if (config.priority) {

                value.textContent = item.value;

                const badge =
                    document.createElement("span");

                badge.className = "priority-badge";

                badge.textContent = `P: ${item.priority}`;

                value.appendChild(badge);

                if (i === front) {

                    value.classList.add("high-priority");

                }

            } else {

                value.textContent = item;

            }


            // Index

            const index = document.createElement("div");

            index.className = "queue-index";

            index.textContent = `[${i}]`;

            cell.appendChild(pointer);

            cell.appendChild(value);

            cell.appendChild(index);

            queueContainer.appendChild(cell);

        }


        // Update Information

        document.getElementById(
            "queueCapacity"
        ).textContent = capacity;

        document.getElementById(
            "queueSize"
        ).textContent = size;

        document.getElementById(
            "queueFront"
        ).textContent = front;

        document.getElementById(
            "queueRear"
        ).textContent = rear;

        updateSize(size);


        // Logical Queue Order

        const values = model.values().map((item) => {

            if (config.priority) {

                return `${item.value}(P:${item.priority})`;

            }

            return item;

        });

        queueOutput.textContent =
            `FRONT → [ ${values.join(", ")} ] ← REAR`;

    }


    // =====================================
    // GET QUEUE CELL
    // =====================================

    function getCell(index) {

        return document.getElementById(
            `queue-cell-${index}`
        );

    }


    // =====================================
    // VALIDATE VALUE
    // =====================================

    function getInputValue() {

        const input = valueInput.value.trim();

        const value = Number(input);

        if (
            input === "" ||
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

        if (config.priority) {

            const priority =
                Number(priorityInput.value);

            if (
                priorityInput.value.trim() === "" ||
                !Number.isInteger(priority) ||
                priority < 1 ||
                priority > 99
            ) {

                showNotification(
                    "Priority must be between 1 and 99.",
                    "error"
                );

                return null;

            }

            return {
                value: value,
                priority: priority
            };

        }

        return value;

    }


    // =====================================
    // FORMAT VALUE
    // =====================================

    function formatValue(item) {

        if (config.priority) {

            return `${item.value} (Priority ${item.priority})`;

        }

        return String(item);

    }


    // =====================================
    // EXECUTE OPERATION
    // =====================================

    async function executeOperation(operation) {

        if (operationRunning) return;

        lockControls();

        renderQueue();

        try {

            await operation();

        } finally {

            unlockControls();

        }

    }


    // =====================================
    // CREATE QUEUE
    // =====================================

    function createQueue() {

        const newCapacity = Number(capacityInput.value);

        if (
            !Number.isInteger(newCapacity) ||
            newCapacity < 1 ||
            newCapacity > maxCapacity
        ) {

            showNotification(
                `Capacity must be between 1 and ${maxCapacity}.`,
                "error"
            );

            return;

        }

        capacity = newCapacity;

        model = config.createModel(capacity);

        displayPseudocode([

            "CREATE_QUEUE(capacity)",
            "Q = new Array(capacity)",
            "FRONT = -1",
            "REAR = -1",
            "size = 0"

        ]);

        highlightLine(4);

        renderQueue();

        updateStatus(
            `Created ${config.title} with capacity ${capacity}.`
        );

        addHistory(`Create Queue(${capacity})`);

        showNotification("Queue created successfully.");

    }


    // =====================================
    // INSERTION
    // =====================================

    async function insert(operation) {

        const item = getInputValue();

        if (item === null) return;

        await executeOperation(async () => {

            displayPseudocode(operation.code);

            highlightLine(1);

            updateStatus(
                "Checking whether the queue is full."
            );

            await delay();

            if (model.isFull()) {

                highlightLine(2);

                const message = config.linear &&
                    model.size() < capacity
                    ? "Rear reached the last index. Linear queue cannot reuse released positions."
                    : "Queue Overflow!";

                updateStatus(message);

                showNotification(message, "error");

                addHistory(`${operation.label} failed: Overflow`);

                return;

            }


            // Priority Comparisons

            if (config.priority) {

                for (let i = 0; i < model.size(); i++) {

                    highlightLine(3);

                    const cell = getCell(i);

                    cell.classList.add("queue-selected");

                    updateStatus(
                        `Comparing priority ${item.priority} ` +
                        `with ${model.slots[i].priority}.`
                    );

                    await delay(500);

                    cell.classList.remove("queue-selected");

                    if (
                        item.priority <
                        model.slots[i].priority
                    ) {

                        break;

                    }

                }

            }

            highlightLine(operation.code.length - 2);

            const index = model[operation.method](item);

            renderQueue();

            const cell = getCell(index);

            cell.classList.add("queue-added");

            cell.classList.add(
                operation.method === "insertFront"
                    ? "queue-enter-front"
                    : "queue-enter"
            );

            updateStatus(
                `Inserting ${formatValue(item)} at index ${index}.`
            );

            await delay(700);

            highlightLine(operation.code.length - 1);

            renderQueue();

            updateStatus(
                `${formatValue(item)} inserted successfully.`
            );

            addHistory(
                `${operation.label}(${formatValue(item)})`
            );

            showNotification("Element inserted.");

            valueInput.value = "";

            if (priorityInput) {

                priorityInput.value = "";

            }

        });

    }


    // =====================================
    // DELETION
    // =====================================

    async function remove(operation) {

        await executeOperation(async () => {

            displayPseudocode(operation.code);

            highlightLine(1);

            updateStatus(
                "Checking whether the queue is empty."
            );

            await delay();

            if (model.isEmpty()) {

                highlightLine(2);

                updateStatus("Queue Underflow!");

                showNotification(
                    "Queue is empty.",
                    "error"
                );

                addHistory(
                    `${operation.label} failed: Underflow`
                );

                return;

            }

            const fromRear =
                operation.method === "deleteRear";

            const index = fromRear
                ? model.rear()
                : model.front();

            const item = model.slots[index];

            const cell = getCell(index);

            highlightLine(3);

            cell.classList.add("queue-removed");

            cell.classList.add(
                fromRear
                    ? "queue-exit-rear"
                    : "queue-exit"
            );

            updateStatus(
                `Removing ${formatValue(item)} from index ${index}.`
            );

            await delay(650);

            model[operation.method]();

            highlightLine(operation.code.length - 2);

            renderQueue();

            await delay(400);

            highlightLine(operation.code.length - 1);

            updateStatus(
                `${formatValue(item)} removed successfully.`
            );

            addHistory(
                `${operation.label}() → ${formatValue(item)}`
            );

            showNotification("Element removed.");

        });

    }


    // =====================================
    // PEEK OPERATION
    // =====================================

    async function peek(operation) {

        await executeOperation(async () => {

            const rear = operation.method === "peekRear";

            displayPseudocode([

                `${operation.label}()`,
                "IF size == 0",
                "    RETURN EMPTY",
                rear
                    ? "RETURN Q[REAR]"
                    : "RETURN Q[FRONT]"

            ]);

            highlightLine(1);

            await delay(400);

            if (model.isEmpty()) {

                highlightLine(2);

                updateStatus("Queue is empty.");

                showNotification(
                    "No element available.",
                    "error"
                );

                return;

            }

            const index = rear
                ? model.rear()
                : model.front();

            const item = model.slots[index];

            const cell = getCell(index);

            highlightLine(3);

            cell.classList.add("animate-highlight");

            updateStatus(
                `${rear ? "Rear" : "Front"} element is ${
                    formatValue(item)
                }.`
            );

            await delay(1000);

            cell.classList.remove("animate-highlight");

            addHistory(
                `${operation.label}() → ${formatValue(item)}`
            );

            showNotification(
                `Element is ${formatValue(item)}.`,
                "info"
            );

        });

    }


    // =====================================
    // QUEUE STATUS
    // =====================================

    function checkEmpty() {

        const result = model.isEmpty();

        displayPseudocode([

            "ISEMPTY()",
            "RETURN size == 0"

        ]);

        highlightLine(1);

        updateStatus(`IsEmpty() → ${result}`);

        addHistory(`IsEmpty() → ${result}`);

        showNotification(`IsEmpty: ${result}`, "info");

    }


    function checkFull() {

        const result = model.isFull();

        displayPseudocode([

            "ISFULL()",

            config.linear
                ? "RETURN REAR == capacity - 1"
                : "RETURN size == capacity"

        ]);

        highlightLine(1);

        updateStatus(`IsFull() → ${result}`);

        addHistory(`IsFull() → ${result}`);

        showNotification(`IsFull: ${result}`, "info");

    }


    function checkSize() {

        const result = model.size();

        displayPseudocode([

            "SIZE()",
            "RETURN size"

        ]);

        highlightLine(1);

        updateStatus(`Queue size is ${result}.`);

        addHistory(`Size() → ${result}`);

        showNotification(`Size: ${result}`, "info");

    }


    // =====================================
    // RANDOM QUEUE
    // =====================================

    async function randomQueue() {

        await executeOperation(async () => {

            model = config.createModel(capacity);

            renderQueue();

            displayPseudocode([

                "RANDOM_QUEUE()",
                "INITIALIZE EMPTY QUEUE",
                "REPEAT count TIMES",
                "    INSERT RANDOM ELEMENT"

            ]);

            const count = Math.min(5, capacity);

            for (let i = 0; i < count; i++) {

                highlightLine(2);

                const value =
                    Math.floor(Math.random() * 90) + 10;

                const item = config.priority
                    ? {
                        value: value,
                        priority:
                            Math.floor(Math.random() * 9) + 1
                    }
                    : value;

                highlightLine(3);

                const index = model.enqueue(item);

                renderQueue();

                getCell(index).classList.add(
                    "queue-enter",
                    "queue-added"
                );

                updateStatus(
                    `Inserting ${formatValue(item)}.`
                );

                await delay(600);

            }

            renderQueue();

            updateStatus("Random queue generated.");

            addHistory("Generate Random Queue");

            showNotification("Random queue generated.");

        });

    }


    // =====================================
    // CLEAR QUEUE
    // =====================================

    async function clearQueue() {

        if (model.isEmpty()) {

            showNotification(
                "Queue is already empty.",
                "info"
            );

            return;

        }

        await executeOperation(async () => {

            displayPseudocode([

                "CLEAR_QUEUE()",
                "WHILE size > 0",
                "    DEQUEUE()",
                "RETURN EMPTY QUEUE"

            ]);

            while (!model.isEmpty()) {

                highlightLine(1);

                const index = model.front();

                const cell = getCell(index);

                cell.classList.add(
                    "queue-removed",
                    "queue-exit"
                );

                updateStatus(
                    `Removing ${formatValue(model.slots[index])}.`
                );

                await delay(550);

                highlightLine(2);

                model.dequeue();

                renderQueue();

            }

            highlightLine(3);

            updateStatus("Queue cleared successfully.");

            addHistory("Clear Queue");

            showNotification("Queue cleared.");

        });

    }


    // =====================================
    // DYNAMIC BUTTON GENERATION
    // =====================================

    config.operations.forEach((operation) => {

        const button = document.createElement("button");

        button.textContent = operation.label;

        button.className =
            `control-btn ${operation.color}`;

        button.addEventListener("click", () => {

            if (operation.type === "insert") {

                insert(operation);

            } else if (operation.type === "remove") {

                remove(operation);

            } else if (operation.type === "peek") {

                peek(operation);

            }

        });

        operationButtons.appendChild(button);

    });


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("createQueueBtn")
        .addEventListener("click", createQueue);

    document.getElementById("randomQueueBtn")
        .addEventListener("click", randomQueue);

    document.getElementById("clearQueueBtn")
        .addEventListener("click", clearQueue);

    document.getElementById("queueEmptyBtn")
        .addEventListener("click", checkEmpty);

    document.getElementById("queueFullBtn")
        .addEventListener("click", checkFull);

    document.getElementById("queueSizeBtn")
        .addEventListener("click", checkSize);


    // Keyboard Support

    valueInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter" && !operationRunning) {

            if (priorityInput) {

                priorityInput.focus();

                return;

            }

            const operation = config.operations.find(
                (op) => op.method === "enqueue"
            );

            if (operation) {

                insert(operation);

            }

        }

    });

    if (priorityInput) {

        priorityInput.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key === "Enter" &&
                    !operationRunning
                ) {

                    insert(config.operations[0]);

                }

            }
        );

    }


    // =====================================
    // INITIALIZATION
    // =====================================

    renderQueue();

    updateStatus(
        `${config.title} initialized successfully.`
    );

}