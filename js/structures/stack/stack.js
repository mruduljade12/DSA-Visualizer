function initializeStack() {

    // Stack Data

    let stack = [];

    const MAX_SIZE = 8;


    // HTML Elements

    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // Structure Information

    document.getElementById(
        "structureTitle"
    ).textContent = "Stack";

    document.getElementById(
        "structureDescription"
    ).textContent =
        "A linear data structure that follows the LIFO principle.";

    document.getElementById(
        "explanation"
    ).innerHTML = `

        <strong>Last In First Out (LIFO)</strong>

        <br><br>

        A stack allows insertion and deletion
        from one end called the TOP.

        <br><br>

        <strong>Push</strong> inserts an element
        at the top.

        <br><br>

        <strong>Pop</strong> removes the top element.

        <br><br>

        <strong>Peek</strong> returns the top element
        without removing it.

        <br><br>

        Maximum capacity is ${MAX_SIZE} elements.

    `;


    // Complexity Information

    displayComplexity([

        {
            name: "Push",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Pop",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Peek",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "IsEmpty",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "IsFull",
            time: "O(1)",
            space: "O(1)"
        }

    ]);


    // Visualization Layout

    visualizationArea.innerHTML = `

        <div class="stack-wrapper">

            <div class="stack-box"
                 id="stackBox">
            </div>

            <div class="stack-info"
                 id="stackInfo">
            </div>

        </div>

    `;


    // Operation Buttons

    controls.innerHTML = `

        <input type="number"
               id="stackInput"
               placeholder="Enter value"
               min="-9999"
               max="9999"
               step="1"
               aria-label="Stack value">

        <button class="control-btn btn-success"
                id="pushBtn">
            Push
        </button>

        <button class="control-btn btn-danger"
                id="popBtn">
            Pop
        </button>

        <button class="control-btn btn-warning"
                id="peekBtn">
            Peek
        </button>

        <button class="control-btn btn-primary"
                id="emptyBtn">
            IsEmpty
        </button>

        <button class="control-btn btn-primary"
                id="fullBtn">
            IsFull
        </button>

        <button class="control-btn btn-secondary"
                id="randomBtn">
            Random
        </button>

        <button class="control-btn btn-danger"
                id="clearBtn">
            Clear
        </button>

    `;


    const stackBox =
        document.getElementById("stackBox");

    const stackInput =
        document.getElementById("stackInput");

    const stackInfo =
        document.getElementById("stackInfo");


    // Render Stack

    function renderStack() {

        stackBox.innerHTML = "";

        if (stack.length === 0) {

            stackBox.innerHTML = `

                <div class="stack-empty">
                    Empty Stack
                </div>

            `;

        }

        stack.forEach((value, index) => {

            const node =
                document.createElement("div");

            node.className = "stack-node";

            node.id = `stack-node-${index}`;

            node.textContent = value;


            // Index

            const indexElement =
                document.createElement("span");

            indexElement.className = "stack-index";

            indexElement.textContent = index;

            node.appendChild(indexElement);


            // Top Pointer

            if (index === stack.length - 1) {

                const pointer =
                    document.createElement("span");

                pointer.className = "top-pointer";

                pointer.textContent = "← TOP";

                node.appendChild(pointer);

            }

            stackBox.appendChild(node);

        });

        stackInfo.textContent =
            `TOP = ${stack.length - 1} | Capacity = ${MAX_SIZE}`;

        updateSize(stack.length);

    }


    // Push Operation

    async function push() {

        if (operationRunning) return;

        const input = stackInput.value.trim();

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

            return;

        }

        lockControls();

        try {

            displayPseudocode([

                "PUSH(value)",
                "IF TOP == MAX_SIZE - 1",
                "    RETURN OVERFLOW",
                "TOP = TOP + 1",
                "STACK[TOP] = value",
                "RETURN SUCCESS"

            ]);

            highlightLine(1);

            updateStatus(
                "Checking whether the stack is full."
            );

            await delay();

            if (stack.length >= MAX_SIZE) {

                highlightLine(2);

                updateStatus("Stack Overflow!");

                showNotification(
                    "Stack Overflow! Stack is full.",
                    "error"
                );

                addHistory("Push failed: Stack Overflow");

                return;

            }

            highlightLine(3);

            updateStatus("Incrementing the TOP pointer.");

            await delay();

            highlightLine(4);

            stack.push(value);

            renderStack();

            const node = document.getElementById(
                `stack-node-${stack.length - 1}`
            );

            node.classList.add("animate-insert");

            updateStatus(
                `Inserting ${value} at the top.`
            );

            await delay(700);

            node.classList.remove("animate-insert");

            highlightLine(5);

            updateStatus(
                `${value} inserted successfully.`
            );

            showNotification(
                `${value} pushed into stack.`
            );

            addHistory(`Push(${value})`);

            stackInput.value = "";

        } finally {

            unlockControls();

            stackInput.focus();

        }

    }


    // Pop Operation

    async function pop() {

        if (operationRunning) return;

        lockControls();

        try {

            displayPseudocode([

                "POP()",
                "IF TOP == -1",
                "    RETURN UNDERFLOW",
                "value = STACK[TOP]",
                "TOP = TOP - 1",
                "RETURN value"

            ]);

            highlightLine(1);

            updateStatus(
                "Checking whether the stack is empty."
            );

            await delay();

            if (stack.length === 0) {

                highlightLine(2);

                updateStatus("Stack Underflow!");

                showNotification(
                    "Stack Underflow! Stack is empty.",
                    "error"
                );

                addHistory("Pop failed: Stack Underflow");

                return;

            }

            highlightLine(3);

            const value = stack[stack.length - 1];

            const node = document.getElementById(
                `stack-node-${stack.length - 1}`
            );

            updateStatus(
                `Removing ${value} from the top.`
            );

            node.classList.add("animate-delete");

            await delay(600);

            highlightLine(4);

            stack.pop();

            renderStack();

            await delay();

            highlightLine(5);

            updateStatus(
                `Removed element is ${value}.`
            );

            addHistory(`Pop() → ${value}`);

            showNotification(
                `${value} removed from stack.`
            );

        } finally {

            unlockControls();

        }

    }


    // Peek Operation

    async function peek() {

        if (operationRunning) return;

        lockControls();

        try {

            displayPseudocode([

                "PEEK()",
                "IF TOP == -1",
                "    RETURN EMPTY",
                "RETURN STACK[TOP]"

            ]);

            highlightLine(1);

            updateStatus(
                "Checking whether the stack is empty."
            );

            await delay();

            if (stack.length === 0) {

                highlightLine(2);

                updateStatus("Stack is empty.");

                showNotification(
                    "No top element available.",
                    "error"
                );

                addHistory("Peek() → Empty");

                return;

            }

            highlightLine(3);

            const value = stack[stack.length - 1];

            const node = document.getElementById(
                `stack-node-${stack.length - 1}`
            );

            node.classList.add("animate-highlight");

            updateStatus(
                `Top element is ${value}.`
            );

            await delay(1200);

            node.classList.remove("animate-highlight");

            addHistory(`Peek() → ${value}`);

            showNotification(
                `Top element is ${value}.`,
                "info"
            );

        } finally {

            unlockControls();

        }

    }


    // Check Empty

    function isEmpty() {

        if (operationRunning) return;

        displayPseudocode([

            "ISEMPTY()",
            "RETURN TOP == -1"

        ]);

        highlightLine(1);

        const result = stack.length === 0;

        updateStatus(`IsEmpty() → ${result}`);

        addHistory(`IsEmpty() → ${result}`);

        showNotification(
            result
                ? "Stack is empty."
                : "Stack contains elements.",
            "info"
        );

    }


    // Check Full

    function isFull() {

        if (operationRunning) return;

        displayPseudocode([

            "ISFULL()",
            "RETURN TOP == MAX_SIZE - 1"

        ]);

        highlightLine(1);

        const result = stack.length === MAX_SIZE;

        updateStatus(`IsFull() → ${result}`);

        addHistory(`IsFull() → ${result}`);

        showNotification(
            result
                ? "Stack is full."
                : "Space is available.",
            "info"
        );

    }


    // Generate Random Stack

    async function generateRandom() {

        if (operationRunning) return;

        lockControls();

        try {

            stack = [];

            renderStack();

            displayPseudocode([

                "STACK = empty",
                "REPEAT 5 TIMES",
                "    value = RANDOM(1, 99)",
                "    PUSH(value)"

            ]);

            highlightLine(0);

            updateStatus("Generating random stack.");

            await delay();

            for (let i = 0; i < 5; i++) {

                highlightLine(1);

                await delay(150);

                highlightLine(2);

                const value =
                    Math.floor(Math.random() * 99) + 1;

                await delay(150);

                highlightLine(3);

                stack.push(value);

                renderStack();

                const node = document.getElementById(
                    `stack-node-${stack.length - 1}`
                );

                node.classList.add("animate-insert");

                updateStatus(`Pushing ${value}.`);

                await delay(550);

                node.classList.remove("animate-insert");

            }

            updateStatus(
                "Random stack generated successfully."
            );

            addHistory(
                `Random Stack: [${stack.join(", ")}]`
            );

            showNotification("Random stack generated.");

        } finally {

            unlockControls();

        }

    }


    // Clear Stack

    async function clearStack() {

        if (operationRunning) return;

        if (stack.length === 0) {

            showNotification(
                "Stack is already empty.",
                "info"
            );

            return;

        }

        lockControls();

        try {

            displayPseudocode([

                "CLEAR()",
                "WHILE TOP != -1",
                "    POP()",
                "RETURN EMPTY STACK"

            ]);

            while (stack.length > 0) {

                highlightLine(1);

                await delay(100);

                highlightLine(2);

                const node = document.getElementById(
                    `stack-node-${stack.length - 1}`
                );

                node.classList.add("animate-delete");

                updateStatus(
                    `Removing ${stack[stack.length - 1]}.`
                );

                await delay(550);

                stack.pop();

                renderStack();

            }

            highlightLine(3);

            updateStatus("Stack cleared successfully.");

            addHistory("Clear Stack");

            showNotification("Stack cleared.");

        } finally {

            unlockControls();

        }

    }


    // Button Event Listeners

    document.getElementById("pushBtn")
        .addEventListener("click", push);

    document.getElementById("popBtn")
        .addEventListener("click", pop);

    document.getElementById("peekBtn")
        .addEventListener("click", peek);

    document.getElementById("emptyBtn")
        .addEventListener("click", isEmpty);

    document.getElementById("fullBtn")
        .addEventListener("click", isFull);

    document.getElementById("randomBtn")
        .addEventListener("click", generateRandom);

    document.getElementById("clearBtn")
        .addEventListener("click", clearStack);


    // Keyboard Support

    stackInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            push();

        }

    });


    // Initial Rendering

    renderStack();

    updateStatus(
        "Stack initialized. Enter a value to perform Push."
    );

}