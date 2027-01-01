function initializeGraphTraversal(app) {

    // =====================================
    // INITIALIZATION
    // =====================================

    const {

        renderer,

        algorithmPanel,

        algorithmControls,

        output

    } = app;

    let currentAlgorithm = null;

    let traversalLocked = false;

    let previousDisabledStates = new Map();


    // =====================================
    // ALGORITHM INPUT CONTROLS
    // =====================================

    algorithmControls.innerHTML = `

        <div class="graph-control-group">

            <h4>Graph Traversal Algorithms</h4>

            <div class="graph-control-row">

                <select id="traversalStart"
                        aria-label="Starting vertex">

                    <option value="">
                        Start Vertex
                    </option>

                </select>

                <button id="runBFS"
                        class="control-btn btn-success">
                    Run BFS
                </button>

                <button id="runDFS"
                        class="control-btn btn-primary">
                    Run DFS
                </button>

            </div>

            <label class="traversal-checkbox">

                <input type="checkbox"
                       id="visitAllVertices">

                Continue through disconnected regions

            </label>

            <p class="graph-help">

                BFS and DFS use graph connections regardless
                of edge weights.

            </p>

        </div>

    `;


    // =====================================
    // TRAVERSAL DASHBOARD
    // =====================================

    algorithmPanel.innerHTML = `

        <div class="traversal-dashboard">

            <div id="traversalController"></div>


            <div class="traversal-statistics">

                <div class="traversal-stat">

                    <span>Current Vertex</span>

                    <strong id="traversalCurrent">
                        —
                    </strong>

                </div>

                <div class="traversal-stat">

                    <span>Visited</span>

                    <strong id="traversalVisitedCount">
                        0
                    </strong>

                </div>

                <div class="traversal-stat">

                    <span>Edge Checks</span>

                    <strong id="traversalEdgeChecks">
                        0
                    </strong>

                </div>

                <div class="traversal-stat">

                    <span>Traversal Trees</span>

                    <strong id="traversalComponents">
                        0
                    </strong>

                </div>

            </div>


            <div class="traversal-legend">

                <div>

                    <span class="traversal-dot
                                 traversal-unvisited-color">
                    </span>

                    Undiscovered

                </div>

                <div>

                    <span class="traversal-dot
                                 traversal-current-color">
                    </span>

                    Current

                </div>

                <div>

                    <span class="traversal-dot
                                 traversal-queued-color">
                    </span>

                    Pending

                </div>

                <div>

                    <span class="traversal-dot
                                 traversal-visited-color">
                    </span>

                    Finished

                </div>

            </div>


            <!-- Queue or Stack -->

            <div class="traversal-panel">

                <h4 id="traversalStorageTitle">
                    Queue / Stack
                </h4>

                <div id="traversalStorage"
                     class="traversal-storage">

                    <span class="traversal-empty">
                        Run BFS or DFS.
                    </span>

                </div>

            </div>


            <!-- Traversal Order -->

            <div class="traversal-panel">

                <h4>Traversal Order</h4>

                <div id="traversalOrder"
                     class="traversal-visited">

                    <span class="traversal-empty">
                        No vertices visited.
                    </span>

                </div>

            </div>


            <!-- Vertex Table -->

            <div class="traversal-panel">

                <h4>Vertex Tracking Table</h4>

                <div class="traversal-table-container"
                     id="traversalTable">
                </div>

            </div>


            <!-- Spanning Forest -->

            <div class="traversal-panel">

                <h4>Traversal Tree Edges</h4>

                <div class="graph-output"
                     id="traversalTreeEdges">

                    No tree edges selected.

                </div>

            </div>


            <!-- Execution History -->

            <div class="traversal-panel">

                <h4>Execution History</h4>

                <div class="traversal-history"
                     id="traversalHistory">

                    <span class="traversal-empty">
                        No execution steps.
                    </span>

                </div>

            </div>

        </div>

    `;


    // =====================================
    // HTML REFERENCES
    // =====================================

    const startInput =
        document.getElementById("traversalStart");

    const visitAllInput =
        document.getElementById("visitAllVertices");

    const storageTitle =
        document.getElementById("traversalStorageTitle");

    const storage =
        document.getElementById("traversalStorage");

    const order =
        document.getElementById("traversalOrder");

    const table =
        document.getElementById("traversalTable");

    const treeEdges =
        document.getElementById("traversalTreeEdges");

    const history =
        document.getElementById("traversalHistory");


    // =====================================
    // INITIALIZE EXECUTION CONTROLLER
    // =====================================

    const controller = new AlgorithmController(

        document.getElementById("traversalController"),

        {

            baseDelay: 850,

            onStart: lockEditor,

            onStep: renderStep,

            onComplete: completeTraversal,

            onStop: stopTraversal

        }

    );


    // =====================================
    // LOCK GRAPH EDITING
    // =====================================

    function lockEditor() {

        if (traversalLocked) return;

        traversalLocked = true;

        operationRunning = true;

        previousDisabledStates = new Map();

        const elements = document.querySelectorAll(

            "#controls button, " +

            "#controls input, " +

            "#controls select, " +

            "#graphSelectMode, " +

            "#graphVertexMode, " +

            "#graphEdgeMode"

        );

        elements.forEach((element) => {

            previousDisabledStates.set(

                element,

                element.disabled

            );

            element.disabled = true;

        });

    }


    // =====================================
    // UNLOCK GRAPH EDITING
    // =====================================

    function unlockEditor() {

        if (!traversalLocked) return;

        traversalLocked = false;

        operationRunning = false;

        previousDisabledStates.forEach(

            (disabled, element) => {

                element.disabled = disabled;

            }

        );

        previousDisabledStates.clear();

    }


    // =====================================
    // UPDATE START VERTEX
    // =====================================

    function updateStartingVertices() {

        const graph = app.getGraph();

        const previous = startInput.value;

        startInput.innerHTML = `

            <option value="">
                Start Vertex
            </option>

        `;

        for (const vertex of graph.getVertices()) {

            startInput.add(

                new Option(vertex, vertex)

            );

        }

        if (graph.hasVertex(previous)) {

            startInput.value = previous;

        } else if (!graph.isEmpty()) {

            startInput.value = graph.getVertices()[0];

        }

    }


    // =====================================
    // RESET TRAVERSAL DISPLAY
    // =====================================

    function resetDisplay() {

        document.getElementById(
            "traversalCurrent"
        ).textContent = "—";

        document.getElementById(
            "traversalVisitedCount"
        ).textContent = "0";

        document.getElementById(
            "traversalEdgeChecks"
        ).textContent = "0";

        document.getElementById(
            "traversalComponents"
        ).textContent = "0";

        storageTitle.textContent = "Queue / Stack";

        storage.className = "traversal-storage";

        storage.innerHTML = `

            <span class="traversal-empty">
                Run BFS or DFS.
            </span>

        `;

        order.innerHTML = `

            <span class="traversal-empty">

                No vertices visited.

            </span>

        `;

        table.innerHTML = `

            <p class="traversal-empty">

                No traversal data.

            </p>

        `;

        treeEdges.textContent =
            "No tree edges selected.";

        history.innerHTML = `

            <span class="traversal-empty">

                No execution steps.

            </span>

        `;

    }


    // =====================================
    // RENDER VERTEX COLORS
    // =====================================

    function renderGraphState(step) {

        renderer.clearHighlights();


        // Discovered Vertices

        for (const vertex of step.discovered) {

            renderer.highlightVertex(

                vertex,

                "queued"

            );

        }


        // Finished Vertices

        for (const vertex of step.finished) {

            renderer.highlightVertex(

                vertex,

                "visited"

            );

        }


        // Traversal Tree Edges

        for (const edge of step.treeEdges) {

            renderer.highlightEdge(

                edge.source,

                edge.destination,

                "visited"

            );

        }


        // Currently Examined Edge

        if (step.activeEdge) {

            renderer.highlightEdge(

                step.activeEdge.source,

                step.activeEdge.destination,

                "selected"

            );

        }


        // Neighbor Under Examination

        if (

            step.neighbor !== null &&

            !step.discovered.includes(step.neighbor)

        ) {

            renderer.highlightVertex(

                step.neighbor,

                "neighbor"

            );

        }


        // Current Vertex

        if (step.current !== null) {

            renderer.highlightVertex(

                step.current,

                "processing"

            );

        }

    }


    // =====================================
    // RENDER QUEUE
    // =====================================

    function renderQueue(step) {

        storageTitle.textContent =

            `BFS Queue — FIFO (${step.storage.length})`;

        storage.className =
            "traversal-storage queue-view";

        storage.innerHTML = "";

        if (step.storage.length === 0) {

            storage.innerHTML = `

                <span class="traversal-empty">

                    Queue is empty.

                </span>

            `;

            return;

        }

        const front = document.createElement("span");

        front.className = "traversal-pointer";

        front.textContent = "FRONT →";

        storage.appendChild(front);


        step.storage.forEach((vertex, index) => {

            const element =
                document.createElement("div");

            element.className = "traversal-item";

            element.textContent = vertex;

            if (index === 0) {

                element.classList.add("current");

            }

            if (

                step.action === "enqueue" &&

                index === step.storage.length - 1

            ) {

                element.classList.add("new-item");

            }

            storage.appendChild(element);

        });


        const rear = document.createElement("span");

        rear.className = "traversal-pointer";

        rear.textContent = "← REAR";

        storage.appendChild(rear);

    }


    // =====================================
    // RENDER STACK
    // =====================================

    function renderStack(step) {

        storageTitle.textContent =

            `DFS Stack — LIFO (${step.storage.length})`;

        storage.className =
            "traversal-storage stack-view";

        storage.innerHTML = "";

        if (step.storage.length === 0) {

            storage.innerHTML = `

                <span class="traversal-empty">

                    Stack is empty.

                </span>

            `;

            return;

        }


        step.storage.forEach((vertex, index) => {

            const element =
                document.createElement("div");

            element.className = "traversal-item";

            element.textContent = vertex;

            if (index === step.storage.length - 1) {

                element.classList.add("current");

                if (step.action === "push") {

                    element.classList.add("new-item");

                }

            }

            storage.appendChild(element);

        });


        const top = document.createElement("span");

        top.className = "traversal-pointer";

        top.textContent = "TOP ↓";

        storage.appendChild(top);

    }


    // =====================================
    // TRAVERSAL ORDER
    // =====================================

    function renderOrder(step) {

        order.innerHTML = "";

        if (step.traversal.length === 0) {

            order.innerHTML = `

                <span class="traversal-empty">

                    No vertices visited.

                </span>

            `;

            return;

        }

        step.traversal.forEach((vertex, index) => {

            if (index > 0) {

                const arrow =
                    document.createElement("span");

                arrow.className = "traversal-arrow";

                arrow.textContent = "→";

                order.appendChild(arrow);

            }

            const element =
                document.createElement("div");

            element.className =
                "traversal-visited-item";

            element.textContent = vertex;

            order.appendChild(element);

        });

    }


    // =====================================
    // TRACKING TABLE
    // =====================================

    function renderTrackingTable(step) {

        const graph = app.getGraph();

        table.innerHTML = "";

        const result =
            document.createElement("table");

        result.className = "traversal-table";


        // Table Header

        const headers = step.algorithm === "BFS"

            ? [

                "Vertex",

                "State",

                "Parent",

                "Distance"

            ]

            : [

                "Vertex",

                "State",

                "Parent",

                "Discovery",

                "Finish"

            ];

        const header = document.createElement("tr");

        for (const title of headers) {

            const th = document.createElement("th");

            th.textContent = title;

            header.appendChild(th);

        }

        result.appendChild(header);


        // Table Rows

        for (const vertex of graph.getVertices()) {

            const row = document.createElement("tr");

            let state = "Undiscovered";

            if (step.discovered.includes(vertex)) {

                state = "Discovered";

            }

            if (step.finished.includes(vertex)) {

                state = "Finished";

                row.classList.add("visited-row");

            }

            if (

                vertex === step.current &&

                !step.finished.includes(vertex)

            ) {

                state = "Current";

                row.classList.add("current-row");

            }

            const data = [

                vertex,

                state,

                step.parent.get(vertex) ?? "—"

            ];


            if (step.algorithm === "BFS") {

                const distance =
                    step.distance.get(vertex);

                data.push(

                    distance === Infinity

                        ? "∞"

                        : distance

                );

            } else {

                data.push(

                    step.discovery.get(vertex) ?? "—"

                );

                data.push(

                    step.finishing.get(vertex) ?? "—"

                );

            }


            for (const value of data) {

                const td = document.createElement("td");

                td.textContent = value;

                row.appendChild(td);

            }

            result.appendChild(row);

        }

        table.appendChild(result);

    }


    // =====================================
    // SPANNING TREE EDGES
    // =====================================

    function renderTreeEdges(step) {

        if (step.treeEdges.length === 0) {

            treeEdges.textContent =
                "No traversal tree edges selected.";

            return;

        }

        const edges = step.treeEdges.map(

            (edge) =>

                `(${edge.source} → ${edge.destination})`

        );

        treeEdges.textContent = edges.join(", ");

    }


    // =====================================
    // EXECUTION HISTORY
    // =====================================

    function renderHistory(steps, currentIndex) {

        history.innerHTML = "";

        const start = Math.max(

            0,

            currentIndex - 29

        );

        for (let i = start; i <= currentIndex; i++) {

            const item =
                document.createElement("div");

            item.className =
                "traversal-history-item";

            if (i === currentIndex) {

                item.classList.add("active");

            }

            item.textContent =
                `Step ${i + 1}: ${steps[i].message}`;

            history.appendChild(item);

        }

        history.scrollTop = history.scrollHeight;

    }


    // =====================================
    // RENDER COMPLETE STEP
    // =====================================

    function renderStep(step, index, steps) {

    if (step.analysis === true) {

        app.renderAnalysisStep(step, index, steps);

        return;

    }

    renderGraphState(step);

        if (step.algorithm === "BFS") {

            renderQueue(step);

        } else {

            renderStack(step);

        }

        renderOrder(step);

        renderTrackingTable(step);

        renderTreeEdges(step);

        renderHistory(steps, index);


        // Statistics

        document.getElementById(
            "traversalCurrent"
        ).textContent = step.current ?? "—";

        document.getElementById(
            "traversalVisitedCount"
        ).textContent = step.traversal.length;

        document.getElementById(
            "traversalEdgeChecks"
        ).textContent = step.edgeChecks;

        document.getElementById(
            "traversalComponents"
        ).textContent = step.component;


        // Pseudocode

        highlightLine(step.line);

        updateStatus(step.message);


        // Graph Output

        output.textContent =

            `${step.algorithm}: ` +

            (
                step.traversal.length > 0

                    ? step.traversal.join(" → ")

                    : "Waiting for first visit"
            );

    }


    // =====================================
    // UPDATE ALGORITHM INFORMATION
    // =====================================

    function updateAlgorithmInformation(type) {

        displayComplexity([

            {
                name: "Traversal",
                time: "O(V+E)",
                space: "O(V)"
            },

            {
                name: "Visited Set",
                time: "O(1)*",
                space: "O(V)"
            },

            {
                name: type === "BFS"
                    ? "Queue"
                    : "Stack",

                time: "O(1)*",

                space: "O(V)"
            },

            {
                name: "Parent Table",
                time: "O(V)",
                space: "O(V)"
            }

        ]);

        if (type === "BFS") {

            document.getElementById(
                "explanation"
            ).innerHTML = `

                <strong>Breadth-First Search</strong>

                <br><br>

                BFS explores vertices level by level.

                <br><br>

                <strong>Data Structure</strong>

                <br>

                Queue — First In First Out.

                <br><br>

                <strong>Algorithm</strong>

                <br><br>

                1. Discover the starting vertex.

                <br>

                2. Enqueue the starting vertex.

                <br>

                3. Dequeue and visit a vertex.

                <br>

                4. Enqueue undiscovered neighbors.

                <br>

                5. Repeat until the queue is empty.

                <br><br>

                <strong>Applications</strong>

                <br><br>

                Shortest paths in unweighted graphs

                <br>

                Social network connections

                <br>

                Level-order exploration

                <br>

                Connected components in undirected graphs

                <br><br>

                Distances count edges and ignore weights.
                Each additional traversal tree starts at distance zero.

            `;

        } else {

            document.getElementById(
                "explanation"
            ).innerHTML = `

                <strong>Depth-First Search</strong>

                <br><br>

                DFS explores a branch as deeply
                as possible before backtracking.

                <br><br>

                <strong>Data Structure</strong>

                <br>

                Stack — Last In First Out.

                <br><br>

                <strong>Discovery Time</strong>

                <br>

                The time at which a vertex is first discovered.

                <br><br>

                <strong>Finishing Time</strong>

                <br>

                The time at which all neighbors have
                been examined.

                <br><br>

                <strong>Backtracking</strong>

                <br>

                Returning to the previous vertex
                after completing a branch.

                <br><br>

                <strong>Applications</strong>

                <br><br>

                Cycle detection

                <br>

                Topological sorting

                <br>

                Maze solving

                <br>

                Connected component detection

            `;

        }

    }


    // =====================================
    // START TRAVERSAL
    // =====================================

    function startTraversal(type) {

        if (operationRunning) return;

        app.resetAnalysis?.();

        const graph = app.getGraph();

        if (graph.isEmpty()) {

            showNotification(
                "Create a graph first.",
                "error"
            );

            return;

        }

        const start = startInput.value;

        if (!graph.hasVertex(start)) {

            showNotification(
                "Select a starting vertex.",
                "error"
            );

            return;

        }

        const visitAll = visitAllInput.checked;

        currentAlgorithm = type;

        app.setMode("select");

        renderer.clearHighlights();

        resetDisplay();

        let steps;

        if (type === "BFS") {

            steps = BFSAlgorithm.generateSteps(

                graph,

                start,

                visitAll

            );

            displayPseudocode(
                BFSAlgorithm.pseudocode
            );

        } else {

            steps = DFSAlgorithm.generateSteps(

                graph,

                start,

                visitAll

            );

            displayPseudocode(
                DFSAlgorithm.pseudocode
            );

        }

        updateAlgorithmInformation(type);

        const name = type === "BFS"

            ? "Breadth-First Search"

            : "Depth-First Search";

        controller.load(

            `${name} — Start ${start}`,

            steps

        );

        controller.play();

    }


    // =====================================
    // COMPLETE TRAVERSAL
    // =====================================

    function completeTraversal(firstCompletion) {

    unlockEditor();

    const finalStep = controller.steps.at(-1);

    if (finalStep?.analysis === true) {

        app.completeAnalysis(
            finalStep,
            firstCompletion
        );

        return;

    }

        const lastStep =

            controller.steps[
                controller.steps.length - 1
            ];

        if (!lastStep) return;

        const traversal =
            lastStep.traversal.join(" → ");

        output.textContent =

            `${currentAlgorithm}: ${traversal}`;

        updateStatus(

            `${currentAlgorithm} completed. ` +

            `Visited ${lastStep.traversal.length} vertices.`

        );

        if (firstCompletion) {

            addHistory(
                `${currentAlgorithm}: ${traversal}`
            );

            showNotification(
                `${currentAlgorithm} completed.`
            );

        }

    }


    // =====================================
    // STOP TRAVERSAL
    // =====================================

    function stopTraversal() {

        unlockEditor();
        app.resetAnalysis?.();

        renderer.clearHighlights();

        resetDisplay();

        output.textContent =
            "Algorithm execution stopped.";

        updateStatus(
            "Traversal stopped. Graph editing is enabled."
        );

        showNotification(
            "Execution stopped.",
            "info"
        );

    }


    // =====================================
    // HANDLE GRAPH CHANGES
    // =====================================

    function handleGraphUpdate() {

        controller.reset();

        unlockEditor();

        currentAlgorithm = null;

        updateStartingVertices();

        resetDisplay();

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("runBFS")
        .addEventListener("click", () => {

            startTraversal("BFS");

        });

    document.getElementById("runDFS")
        .addEventListener("click", () => {

            startTraversal("DFS");

        });

    document.addEventListener(

        "graphUpdated",

        handleGraphUpdate

    );


    // Reset stale snapshots when settings change

    startInput.addEventListener("change", () => {

    controller.reset();

    renderer.clearHighlights();

    app.resetAnalysis?.();

    resetDisplay();

});

visitAllInput.addEventListener("change", () => {

    controller.reset();

    renderer.clearHighlights();

    app.resetAnalysis?.();

    resetDisplay();

});


    // =====================================
    // INITIALIZATION
    // =====================================

    updateStartingVertices();

    resetDisplay();

    app.traversalController = controller;

app.startTraversal = startTraversal;

app.lockEditor = lockEditor;

app.unlockEditor = unlockEditor;

app.resetTraversalDisplay = resetDisplay;

initializeGraphAnalysis(app);

}