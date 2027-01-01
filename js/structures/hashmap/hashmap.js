function initializeHashMap() {

    // =====================================
    // INITIALIZATION
    // =====================================

    let map = new HashMapModel(8, "chaining");

    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // =====================================
    // STRUCTURE INFORMATION
    // =====================================

    document.getElementById(
        "structureTitle"
    ).textContent = "HashMap";

    document.getElementById(
        "structureDescription"
    ).textContent =
        "Store and retrieve key-value pairs using hashing.";

    function updateExplanation() {

        const descriptions = {

            chaining: `
                Each bucket stores a linked list.
                Keys with the same bucket index
                are connected through NEXT references.
            `,

            linear: `
                A collision moves the search to
                the next consecutive bucket.
                <br><br>
                index = (h + i) % capacity
            `,

            quadratic: `
                A collision moves the search using
                triangular quadratic offsets.
                <br><br>
                index = (h + i(i + 1)/2) % capacity
            `,

            double: `
                A second hash function determines
                the probing step.
                <br><br>
                index = (h1 + i × h2) % capacity
            `

        };

        document.getElementById(
            "explanation"
        ).innerHTML = `

            <strong>HashMap</strong>

            <br><br>

            A HashMap stores data in key-value pairs.

            <br><br>

            <strong>Hash Function</strong>

            <br>

            Converts a key into a bucket index.

            <br><br>

            <strong>Collision Handling</strong>

            <br>

            ${descriptions[map.method]}

            <br><br>

            <strong>Load Factor</strong>

            <br>

            Number of entries divided by capacity.

            <br><br>

            Automatic resizing occurs before an
            insertion would exceed 0.75 load factor,
            up to 64 buckets.

        `;

    }


    // =====================================
    // COMPLEXITY
    // =====================================

    displayComplexity([

        {
            name: "Put (Avg)",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Get (Avg)",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Remove (Avg)",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Update (Avg)",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Worst Search",
            time: "O(n)",
            space: "O(1)"
        },

        {
            name: "Rehash (Avg)",
            time: "O(n)",
            space: "O(n)"
        }

    ]);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="hm-wrapper">

            <div class="hm-statistics">

                <div class="hm-stat">

                    <span>Capacity</span>

                    <strong id="hmCapacity">
                        8
                    </strong>

                </div>

                <div class="hm-stat">

                    <span>Entries</span>

                    <strong id="hmSize">
                        0
                    </strong>

                </div>

                <div class="hm-stat">

                    <span>Collisions</span>

                    <strong id="hmCollisions">
                        0
                    </strong>

                </div>

                <div class="hm-stat">

                    <span>Load Factor</span>

                    <strong id="hmLoad">
                        0.00
                    </strong>

                </div>

            </div>


            <div class="hm-load-section">

                <div class="hm-load-heading">

                    <span>Load Factor</span>

                    <span id="hmPercentage">
                        0%
                    </span>

                </div>

                <div class="hm-progress">

                    <div class="hm-progress-fill"
                         id="hmProgress">
                    </div>

                </div>

            </div>


            <div class="hm-calculation">

                <h4>Hash Calculation</h4>

                <div class="hm-formula"
                     id="hmFormula">

                    Enter a key to calculate its hash.

                </div>

            </div>


            <div class="hm-table"
                 id="hmTable">
            </div>


            <div class="hm-output"
                 id="hmOutput">

                HashMap = { }

            </div>

        </div>

    `;


    // =====================================
    // CONTROLS
    // =====================================

    controls.innerHTML = `

        <div class="hm-controls">

            <div class="hm-control-group">

                <h4>HashMap Configuration</h4>

                <div class="hm-control-row">

                    <select id="hmCapacityInput"
                            aria-label="Initial capacity">

                        <option value="4">Capacity 4</option>

                        <option value="8" selected>
                            Capacity 8
                        </option>

                        <option value="16">Capacity 16</option>

                        <option value="32">Capacity 32</option>

                        <option value="64">Capacity 64</option>

                    </select>

                    <select id="hmMethod"
                            aria-label="Collision handling method">

                        <option value="chaining">
                            Separate Chaining
                        </option>

                        <option value="linear">
                            Linear Probing
                        </option>

                        <option value="quadratic">
                            Quadratic Probing
                        </option>

                        <option value="double">
                            Double Hashing
                        </option>

                    </select>

                    <button id="hmCreate"
                            class="control-btn btn-primary">
                        Create
                    </button>

                </div>

                <p class="hm-help">
                    Click Create to apply the configuration.
                    This replaces the existing table.
                </p>

            </div>


            <div class="hm-control-group">

                <h4>Key and Value</h4>

                <div class="hm-control-row">

                    <input type="text"
                           id="hmKey"
                           placeholder="Enter key"
                           aria-label="HashMap key"
                           maxlength="20">

                    <input type="text"
                           id="hmValue"
                           placeholder="Enter value"
                           aria-label="HashMap value"
                           maxlength="30">

                </div>

                <p class="hm-help">
                    Keys can be integers or text.
                    Values are stored as text.
                </p>

            </div>


            <div class="hm-control-group">

                <h4>Operations</h4>

                <div class="hm-control-row">

                    <button id="hmPut"
                            class="control-btn btn-success">
                        Put
                    </button>

                    <button id="hmGet"
                            class="control-btn btn-primary">
                        Get
                    </button>

                    <button id="hmRemove"
                            class="control-btn btn-danger">
                        Remove
                    </button>

                    <button id="hmUpdate"
                            class="control-btn btn-warning">
                        Update
                    </button>

                    <button id="hmContains"
                            class="control-btn btn-primary">
                        ContainsKey
                    </button>

                </div>

            </div>


            <div class="hm-control-group">

                <h4>Utilities</h4>

                <div class="hm-control-row">

                    <button id="hmHash"
                            class="control-btn btn-primary">
                        Calculate Hash
                    </button>

                    <button id="hmRehash"
                            class="control-btn btn-primary">
                        Rehash
                    </button>

                    <button id="hmRandom"
                            class="control-btn btn-secondary">
                        Random
                    </button>

                    <button id="hmClear"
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

    const table =
        document.getElementById("hmTable");

    const output =
        document.getElementById("hmOutput");

    const formula =
        document.getElementById("hmFormula");

    const keyInput =
        document.getElementById("hmKey");

    const valueInput =
        document.getElementById("hmValue");

    const capacityInput =
        document.getElementById("hmCapacityInput");

    const methodInput =
        document.getElementById("hmMethod");


    // =====================================
    // CREATE HTML ELEMENT
    // =====================================

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        element.className = className;

        if (text !== undefined) {

            element.textContent = text;

        }

        return element;

    }


    // =====================================
    // CREATE KEY VALUE NODE
    // =====================================

    function createNode(node, index, position) {

        const element =
            createElement("div", "hm-node");

        element.id = `hm-node-${index}-${position}`;

        const keyField =
            createElement("div", "hm-node-field");

        const valueField =
            createElement("div", "hm-node-field");


        keyField.appendChild(
            createElement("span", "", "KEY")
        );

        keyField.appendChild(
            createElement("strong", "", node.key)
        );


        valueField.appendChild(
            createElement("span", "", "VALUE")
        );

        valueField.appendChild(
            createElement("strong", "", node.value)
        );


        element.appendChild(keyField);

        element.appendChild(valueField);

        return element;

    }


    // =====================================
    // RENDER HASHMAP
    // =====================================

    function renderMap() {

        table.innerHTML = "";

        for (let i = 0; i < map.capacity; i++) {

            const row = createElement("div", "hm-row");

            row.id = `hm-row-${i}`;

            const index = createElement(
                "div",
                "hm-index",
                `[${i}]`
            );

            const chain =
                createElement("div", "hm-chain");

            row.appendChild(index);

            chain.appendChild(
                createElement("span", "hm-arrow", "→")
            );

            const bucket = map.buckets[i];


            // Empty Bucket

            if (bucket === null) {

                chain.appendChild(
                    createElement(
                        "div",
                        "hm-empty",
                        "EMPTY"
                    )
                );

            } else if (bucket === HashMapModel.DELETED) {

                // Deleted Bucket

                chain.appendChild(
                    createElement(
                        "div",
                        "hm-deleted",
                        "DELETED"
                    )
                );

            } else {

                // Occupied Bucket

                let current = bucket;

                let position = 0;

                while (current !== null) {

                    chain.appendChild(
                        createNode(current, i, position)
                    );

                    if (current.next !== null) {

                        chain.appendChild(
                            createElement(
                                "span",
                                "hm-arrow",
                                "→"
                            )
                        );

                    }

                    current = current.next;

                    position++;

                }

                if (map.method === "chaining") {

                    chain.appendChild(
                        createElement(
                            "span",
                            "hm-arrow",
                            "→"
                        )
                    );

                    chain.appendChild(
                        createElement(
                            "span",
                            "hm-help",
                            "NULL"
                        )
                    );

                }

            }

            row.appendChild(chain);

            table.appendChild(row);

        }

        updateStatistics();

        updateOutput();

    }


    // =====================================
    // UPDATE STATISTICS
    // =====================================

    function updateStatistics() {

        const load = map.loadFactor();

        const percentage = load * 100;

        document.getElementById(
            "hmCapacity"
        ).textContent = map.capacity;

        document.getElementById(
            "hmSize"
        ).textContent = map.size;

        document.getElementById(
            "hmCollisions"
        ).textContent = map.collisions;

        document.getElementById(
            "hmLoad"
        ).textContent = load.toFixed(2);

        document.getElementById(
            "hmPercentage"
        ).textContent = `${percentage.toFixed(1)}%`;

        const progress =
            document.getElementById("hmProgress");

        progress.style.width =
            `${Math.min(percentage, 100)}%`;

        if (load >= 0.75) {

            progress.style.backgroundColor = "#ef4444";

        } else if (load >= 0.5) {

            progress.style.backgroundColor = "#f59e0b";

        } else {

            progress.style.backgroundColor = "#10b981";

        }

        updateSize(map.size);

    }


    // =====================================
    // UPDATE OUTPUT
    // =====================================

    function updateOutput() {

        const entries = map.entries();

        const text = entries.map((entry) => {

            return `${entry.key}: ${entry.value}`;

        });

        output.textContent =
            `HashMap = { ${text.join(", ")} }`;

    }


    // =====================================
    // INPUT VALIDATION
    // =====================================

    function readKey() {

        const key = keyInput.value.trim();

        if (key === "") {

            showNotification(
                "Enter a valid key.",
                "error"
            );

            return null;

        }

        if (/^-?\d+$/.test(key)) {

            const number = Number(key);

            if (!Number.isSafeInteger(number)) {

                showNotification(
                    "Integer key is too large.",
                    "error"
                );

                return null;

            }

            return number;

        }

        return key;

    }


    function readValue() {

        const value = valueInput.value.trim();

        if (value === "") {

            showNotification(
                "Enter a valid value.",
                "error"
            );

            return null;

        }

        return value;

    }


    // =====================================
    // HASH CALCULATION DISPLAY
    // =====================================

    function displayHash(key, attempt = 0) {

        const hash = HashFunction.hashCode(key);

        const base = map.hash(key);

        const index = HashFunction.getIndex(
            key,
            attempt,
            map.capacity,
            map.method
        );

        formula.innerHTML = "";

        function addLine(text, result = false) {

            const line = createElement(
                "div",
                result ? "hm-formula-result" : "",
                text
            );

            formula.appendChild(line);

        }

        addLine(`Key = ${key}`);

        if (typeof key === "string") {

            addLine(
                "String hash = (31 × previous hash + character code) mod 2³²"
            );

        }

        addLine(`Hash Code = ${hash}`);

        addLine(
            `Primary Index = normalized(${hash} % ${map.capacity}) = ${base}`
        );


        if (map.method === "linear") {

            addLine(
                `(${base} + ${attempt}) % ${map.capacity} = ${index}`
            );

        }


        if (map.method === "quadratic") {

            const offset =
                attempt * (attempt + 1) / 2;

            addLine(
                `Offset = ${attempt} × (${attempt} + 1) / 2 = ${offset}`
            );

            addLine(
                `(${base} + ${offset}) % ${map.capacity} = ${index}`
            );

        }


        if (map.method === "double") {

            const step = HashFunction.secondaryHash(
                key,
                map.capacity
            );

            addLine(`Secondary Hash = ${step}`);

            addLine(
                `(${base} + ${attempt} × ${step}) % ${map.capacity} = ${index}`
            );

        }

        addLine(`Bucket Index = ${index}`, true);

    }


    // =====================================
    // HIGHLIGHTING
    // =====================================

    function clearHighlights() {

        table.querySelectorAll(".hm-row")
            .forEach((row) => {

                row.classList.remove(
                    "hm-active",
                    "hm-collision",
                    "hm-success"
                );

            });

        table.querySelectorAll(".hm-node")
            .forEach((node) => {

                node.classList.remove(
                    "hm-selected",
                    "hm-found",
                    "hm-removing",
                    "animate-insert",
                    "animate-delete"
                );

            });

    }


    function highlightBucket(index, state = "hm-active") {

        clearHighlights();

        const row =
            document.getElementById(`hm-row-${index}`);

        if (!row) return;

        row.classList.add(state);

        const rowBounds = row.getBoundingClientRect();

        const tableBounds = table.getBoundingClientRect();

        table.scrollTo({

            top:
                table.scrollTop +
                rowBounds.top -
                tableBounds.top -
                table.clientHeight / 2 +
                rowBounds.height / 2,

            left: 0,

            behavior: "auto"

        });

    }


    function highlightNode(index, position, state) {

        const node = document.getElementById(
            `hm-node-${index}-${position}`
        );

        if (!node) return;

        node.classList.add(state);

        const nodeBounds = node.getBoundingClientRect();

        const tableBounds = table.getBoundingClientRect();

        if (
            nodeBounds.right > tableBounds.right ||
            nodeBounds.left < tableBounds.left
        ) {

            table.scrollLeft +=
                nodeBounds.left -
                tableBounds.left -
                20;

        }

    }


    // =====================================
    // EXECUTE OPERATION
    // =====================================

    async function execute(operation) {

        if (operationRunning) return;

        lockControls();

        capacityInput.disabled = true;

        methodInput.disabled = true;

        clearHighlights();

        try {

            await operation();

        } finally {

            capacityInput.disabled = false;

            methodInput.disabled = false;

            unlockControls();

        }

    }


    // =====================================
    // ANIMATE SEARCH AND COLLISIONS
    // =====================================

    async function animateLookup(key, result) {

        const base = map.hash(key);

        displayHash(key);

        highlightBucket(base);

        highlightLine(1);

        updateStatus(
            `Calculating bucket index for key ${key}.`
        );

        await delay(600);

        for (const step of result.steps) {

            displayHash(key, step.attempt ?? 0);

            highlightLine(2);

            if (step.state === "collision") {

                highlightBucket(
                    step.index,
                    "hm-collision"
                );

                highlightNode(
                    step.index,
                    step.position ?? 0,
                    "hm-selected"
                );

                highlightLine(3);

                updateStatus(
                    `Collision at bucket ${step.index}. ` +
                    `Existing key is ${step.key}.`
                );

            } else if (step.state === "deleted") {

                highlightBucket(step.index);

                updateStatus(
                    `Bucket ${step.index} is deleted. Continuing search.`
                );

            } else if (step.state === "empty") {

                highlightBucket(step.index);

                updateStatus(
                    `Empty bucket found at index ${step.index}.`
                );

            } else if (step.state === "found") {

                highlightBucket(
                    step.index,
                    "hm-success"
                );

                highlightNode(
                    step.index,
                    step.position ?? 0,
                    "hm-found"
                );

                updateStatus(
                    `Key ${key} found in bucket ${step.index}.`
                );

            }

            await delay(650);

        }

    }


    // =====================================
    // CREATE HASHMAP
    // =====================================

    function createMap() {

        const capacity = Number(capacityInput.value);

        const method = methodInput.value;

        map = new HashMapModel(capacity, method);

        updateExplanation();

        renderMap();

        formula.textContent =
            "Enter a key to calculate its hash.";

        displayPseudocode([

            "CREATE_HASHMAP(capacity)",
            "buckets = new Array(capacity)",
            "INITIALIZE all buckets to EMPTY",
            "size = 0",
            "collisions = 0"

        ]);

        highlightLine(4);

        updateStatus(
            `HashMap created with ${capacity} buckets.`
        );

        addHistory(
            `Create HashMap(${capacity}, ${method})`
        );

        showNotification("HashMap created.");

    }


    // =====================================
    // REHASH ANIMATION
    // =====================================

    async function animateRehash() {

        if (map.capacity >= map.maxCapacity) {

            showNotification(
                "Maximum visualization capacity reached.",
                "info"
            );

            return false;

        }

        const oldCapacity = map.capacity;

        const entries = map.entries();

        const previousCollisions = map.collisions;

        displayPseudocode([

            "REHASH()",
            "SAVE existing entries",
            "capacity = capacity × 2",
            "CREATE empty bucket array",
            "FOR each entry",
            "    RECALCULATE bucket index",
            "    INSERT entry",
            "RETURN new table"

        ]);

        highlightLine(1);

        updateStatus(
            `Saving ${entries.length} existing entries.`
        );

        await delay(600);

        highlightLine(2);

        updateStatus(
            `Increasing capacity from ${oldCapacity} to ${oldCapacity * 2}.`
        );

        await delay(700);

        highlightLine(3);

        map = new HashMapModel(
            oldCapacity * 2,
            map.method
        );

        map.collisions = previousCollisions;

        capacityInput.value = String(map.capacity);

        renderMap();

        await delay(500);

        for (const entry of entries) {

            highlightLine(5);

            displayHash(entry.key);

            const result = map.put(
                entry.key,
                entry.value,
                false
            );

            highlightLine(6);

            renderMap();

            highlightBucket(
                result.index,
                "hm-success"
            );

            highlightNode(
                result.index,
                result.position,
                "animate-insert"
            );

            updateStatus(
                `Rehashing key ${entry.key} into bucket ${result.index}.`
            );

            await delay(550);

        }

        highlightLine(7);

        clearHighlights();

        updateStatus(
            `Rehash completed. Capacity is now ${map.capacity}.`
        );

        addHistory(
            `Rehash: ${oldCapacity} → ${map.capacity}`
        );

        return true;

    }


    // =====================================
    // PUT
    // =====================================

    async function put() {

        const key = readKey();

        if (key === null) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            const code = [

                "PUT(key, value)",
                "index = HASH(key)",
                "CHECK bucket and existing keys",
                "RESOLVE collisions if required",
                "IF key exists UPDATE value",
                "ELSE INSERT new entry",
                "UPDATE size and load factor"

            ];

            displayPseudocode(code);

            let location = map.locate(key);


            // Automatic Rehash

            if (!location.found && map.needsRehash()) {

                updateStatus(
                    "Load factor threshold exceeded. Rehashing."
                );

                await delay(600);

                await animateRehash();

                displayPseudocode(code);

                location = map.locate(key);

            }

            await animateLookup(key, location);

            if (location.index === -1) {

                showNotification(
                    "Hash table is full.",
                    "error"
                );

                updateStatus("Insertion failed.");

                return;

            }

            highlightLine(location.found ? 4 : 5);

            const result = map.put(key, value);

            renderMap();

            highlightBucket(
                result.index,
                "hm-success"
            );

            highlightNode(
                result.index,
                result.position,
                "animate-insert"
            );

            await delay(650);

            highlightLine(6);

            if (result.updated) {

                updateStatus(
                    `Updated key ${key} from ${result.oldValue} to ${value}.`
                );

                addHistory(
                    `Put(${key}, ${value}) → Updated`
                );

                showNotification("Existing value updated.");

            } else {

                updateStatus(
                    `Inserted ${key}: ${value} into bucket ${result.index}.`
                );

                addHistory(
                    `Put(${key}, ${value}) → Bucket ${result.index}`
                );

                showNotification("Entry inserted.");

            }

            keyInput.value = "";

            valueInput.value = "";

        });

    }


    // =====================================
    // GET AND CONTAINS KEY
    // =====================================

    async function lookup(containsOnly = false) {

        const key = readKey();

        if (key === null) return;

        const name = containsOnly
            ? "ContainsKey"
            : "Get";

        await execute(async () => {

            displayPseudocode([

                `${name}(key)`,
                "index = HASH(key)",
                "CHECK bucket for matching key",
                "FOLLOW chain or probing sequence",
                containsOnly
                    ? "IF found RETURN TRUE"
                    : "IF found RETURN value",
                containsOnly
                    ? "RETURN FALSE"
                    : "RETURN NULL"

            ]);

            const result = map.locate(key);

            await animateLookup(key, result);

            if (!result.found) {

                highlightLine(5);

                updateStatus(
                    containsOnly
                        ? `ContainsKey(${key}) → false`
                        : `Key ${key} was not found.`
                );

                addHistory(
                    `${name}(${key}) → ${
                        containsOnly ? "false" : "NULL"
                    }`
                );

                showNotification(
                    containsOnly ? "false" : "Key not found.",
                    containsOnly ? "info" : "error"
                );

                return;

            }

            highlightLine(4);

            const value = result.node.value;

            const answer = containsOnly
                ? true
                : value;

            output.textContent =
                `${name}(${key}) = ${answer}`;

            updateStatus(
                `Key ${key} found in bucket ${result.index}.`
            );

            addHistory(
                `${name}(${key}) → ${answer}`
            );

            showNotification(
                `${name}: ${answer}`,
                "info"
            );

        });

    }


    // =====================================
    // REMOVE
    // =====================================

    async function remove() {

        const key = readKey();

        if (key === null) return;

        await execute(async () => {

            displayPseudocode([

                "REMOVE(key)",
                "index = HASH(key)",
                "SEARCH for key",
                "FOLLOW chain or probing sequence",
                "IF missing RETURN NULL",

                map.method === "chaining"
                    ? "DISCONNECT matching node"
                    : "MARK bucket as DELETED",

                "size = size - 1",
                "RETURN removed value"

            ]);

            const result = map.locate(key);

            await animateLookup(key, result);

            if (!result.found) {

                highlightLine(4);

                updateStatus("Key not found.");

                showNotification(
                    "Key does not exist.",
                    "error"
                );

                addHistory(`Remove(${key}) → Not Found`);

                return;

            }

            highlightLine(5);

            const node = document.getElementById(
                `hm-node-${result.index}-${result.position}`
            );

            node.classList.remove("hm-found");

            node.classList.add(
                "hm-removing",
                "animate-delete"
            );

            updateStatus(
                `Removing key ${key} from bucket ${result.index}.`
            );

            await delay(600);

            const removed = map.remove(key);

            highlightLine(6);

            renderMap();

            await delay(350);

            highlightLine(7);

            updateStatus(
                `Removed ${removed.key}: ${removed.value}.`
            );

            addHistory(
                `Remove(${key}) → ${removed.value}`
            );

            showNotification("Entry removed.");

        });

    }


    // =====================================
    // UPDATE
    // =====================================

    async function update() {

        const key = readKey();

        if (key === null) return;

        const value = readValue();

        if (value === null) return;

        await execute(async () => {

            displayPseudocode([

                "UPDATE(key, value)",
                "index = HASH(key)",
                "SEARCH for matching key",
                "FOLLOW chain or probing sequence",
                "IF missing RETURN FALSE",
                "node.value = value",
                "RETURN TRUE"

            ]);

            const result = map.locate(key);

            await animateLookup(key, result);

            if (!result.found) {

                highlightLine(4);

                updateStatus("Update failed. Key not found.");

                showNotification(
                    "Key does not exist.",
                    "error"
                );

                return;

            }

            const oldValue = result.node.value;

            highlightLine(5);

            map.update(key, value);

            renderMap();

            highlightBucket(
                result.index,
                "hm-success"
            );

            highlightNode(
                result.index,
                result.position,
                "hm-found"
            );

            await delay(600);

            highlightLine(6);

            updateStatus(
                `Updated ${key} from ${oldValue} to ${value}.`
            );

            addHistory(
                `Update(${key}): ${oldValue} → ${value}`
            );

            showNotification("Value updated successfully.");

        });

    }


    // =====================================
    // CALCULATE HASH
    // =====================================

    function calculateHash() {

        const key = readKey();

        if (key === null) return;

        displayPseudocode([

            "HASH(key)",
            "hashCode = CALCULATE_HASH(key)",
            "index = NORMALIZE(hashCode % capacity)",
            "RETURN index"

        ]);

        const index = map.hash(key);

        displayHash(key);

        highlightBucket(index);

        highlightLine(3);

        updateStatus(
            `Primary bucket index for ${key} is ${index}.`
        );

        addHistory(`Hash(${key}) → ${index}`);

    }


    // =====================================
    // MANUAL REHASH
    // =====================================

    async function manualRehash() {

        await execute(async () => {

            const success = await animateRehash();

            if (success) {

                showNotification("Rehash completed.");

            }

        });

    }


    // =====================================
    // RANDOM HASHMAP
    // =====================================

    async function generateRandom() {

        await execute(async () => {

            map.clear();

            renderMap();

            displayPseudocode([

                "RANDOM_HASHMAP()",
                "CLEAR existing entries",
                "GENERATE sample keys",
                "FOR each key",
                "    CALCULATE hash",
                "    PUT(key, value)"

            ]);

            const base = Math.floor(
                Math.random() * map.capacity
            );

            const keys = [

                base,

                base + map.capacity,

                base + map.capacity * 2,

                base + 1,

                base + 3

            ];

            const values = [

                "Java",

                "Python",

                "SQL",

                "React",

                "Spring"

            ];

            const count = Math.min(
                keys.length,
                Math.floor(map.capacity * map.threshold)
            );

            for (let i = 0; i < count; i++) {

                highlightLine(4);

                displayHash(keys[i]);

                const result = map.put(
                    keys[i],
                    values[i]
                );

                highlightLine(5);

                renderMap();

                highlightBucket(
                    result.index,
                    "hm-success"
                );

                highlightNode(
                    result.index,
                    result.position,
                    "animate-insert"
                );

                updateStatus(
                    `Inserting ${keys[i]}: ${values[i]}.`
                );

                await delay(700);

            }

            clearHighlights();

            updateStatus(
                "Random HashMap generated with collision examples."
            );

            addHistory("Generate Random HashMap");

            showNotification("Random HashMap generated.");

        });

    }


    // =====================================
    // CLEAR HASHMAP
    // =====================================

    async function clearMap() {

        await execute(async () => {

            displayPseudocode([

                "CLEAR()",
                "RESET all buckets",
                "size = 0",
                "collisions = 0"

            ]);

            highlightLine(1);

            const nodes =
                table.querySelectorAll(".hm-node");

            nodes.forEach((node) => {

                node.classList.add(
                    "hm-removing",
                    "animate-delete"
                );

            });

            await delay(600);

            map.clear();

            renderMap();

            highlightLine(3);

            formula.textContent =
                "Enter a key to calculate its hash.";

            updateStatus("HashMap cleared successfully.");

            addHistory("Clear HashMap");

            showNotification("HashMap cleared.");

        });

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("hmCreate")
        .addEventListener("click", createMap);

    document.getElementById("hmPut")
        .addEventListener("click", put);

    document.getElementById("hmGet")
        .addEventListener("click", () => lookup(false));

    document.getElementById("hmContains")
        .addEventListener("click", () => lookup(true));

    document.getElementById("hmRemove")
        .addEventListener("click", remove);

    document.getElementById("hmUpdate")
        .addEventListener("click", update);

    document.getElementById("hmHash")
        .addEventListener("click", calculateHash);

    document.getElementById("hmRehash")
        .addEventListener("click", manualRehash);

    document.getElementById("hmRandom")
        .addEventListener("click", generateRandom);

    document.getElementById("hmClear")
        .addEventListener("click", clearMap);


    // Keyboard Support

    keyInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter" && !operationRunning) {

            valueInput.focus();

        }

    });

    valueInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter" && !operationRunning) {

            put();

        }

    });


    // =====================================
    // INITIAL RENDERING
    // =====================================

    updateExplanation();

    renderMap();

    updateStatus(
        "HashMap initialized. Enter a key-value pair."
    );

}