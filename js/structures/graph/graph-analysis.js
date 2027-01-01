function initializeGraphAnalysis(app) {

    // =====================================
    // INITIALIZATION
    // =====================================

    const renderer = app.renderer;

    const controller = app.traversalController;

    const controls = app.algorithmControls;

    const algorithmPanel = app.algorithmPanel;

    const traversalDashboard =
        algorithmPanel.querySelector(
            ".traversal-dashboard"
        );

    const componentColors = [

        "#4f46e5",

        "#047857",

        "#b45309",

        "#be185d",

        "#0369a1",

        "#7c3aed",

        "#0f766e",

        "#b91c1c",

        "#4338ca",

        "#a16207"

    ];


    // =====================================
    // ANALYSIS BUTTONS
    // =====================================

    controls.insertAdjacentHTML(

        "beforeend",

        `

        <div class="graph-control-group">

            <h4>Connectivity Analysis</h4>

            <div class="graph-control-row">

                <button id="graphComponents"
                        class="analysis-btn">
                    Connected Components
                </button>

                <button id="graphWeakComponents"
                        class="analysis-btn">
                    Weak Components
                </button>

                <button id="graphStrongComponents"
                        class="analysis-btn">
                    Strong Components
                </button>

            </div>

        </div>


        <div class="graph-control-group">

            <h4>Graph Analysis</h4>

            <div class="graph-control-row">

                <button id="graphCycle"
                        class="control-btn btn-warning">
                    Detect Cycle
                </button>

                <button id="graphTopological"
                        class="control-btn btn-primary">
                    Topological Sort
                </button>

            </div>

        </div>


        <div class="graph-control-group">

            <h4>Example Graphs</h4>

            <div class="graph-control-row">

                <button id="exampleDisconnected"
                        class="analysis-btn">
                    Disconnected Graph
                </button>

                <button id="exampleSCC"
                        class="analysis-btn">
                    SCC Example
                </button>

                <button id="exampleCycle"
                        class="analysis-btn">
                    Cyclic Graph
                </button>

                <button id="exampleDAG"
                        class="analysis-btn">
                    DAG Example
                </button>

            </div>

            <span class="graph-help">

                Loading an example replaces the existing graph.

            </span>

        </div>

        `

    );


    // =====================================
    // ANALYSIS DASHBOARD
    // =====================================

    const dashboard = document.createElement("div");

    dashboard.className = "analysis-dashboard";

    dashboard.hidden = true;

    dashboard.innerHTML = `

        <div class="analysis-statistics">

            <div class="analysis-stat">

                <span>Current Vertex</span>

                <strong id="analysisCurrent">
                    —
                </strong>

            </div>

            <div class="analysis-stat">

                <span>Processed</span>

                <strong id="analysisProcessed">
                    0
                </strong>

            </div>

            <div class="analysis-stat">

                <span id="analysisMetricLabel">
                    Components
                </span>

                <strong id="analysisMetric">
                    0
                </strong>

            </div>

        </div>


        <div class="analysis-result"
             id="analysisResult">

            Select an analysis algorithm.

        </div>


        <div class="traversal-panel">

            <h4 id="analysisStorageTitle">
                Stack
            </h4>

            <div class="analysis-storage"
                 id="analysisStorage">
            </div>

        </div>


        <div class="traversal-panel"
             id="analysisRecursionPanel"
             hidden>

            <h4>DFS Recursion Stack</h4>

            <div class="analysis-storage"
                 id="analysisRecursion">
            </div>

        </div>


        <div class="traversal-panel">

            <h4 id="analysisOrderTitle">
                Processing Order
            </h4>

            <div class="analysis-order"
                 id="analysisOrder">
            </div>

        </div>


        <div class="traversal-panel"
             id="analysisComponentPanel">

            <h4>Component Membership</h4>

            <div class="component-container"
                 id="analysisComponents">
            </div>

        </div>


        <div class="traversal-panel">

            <h4 id="analysisTableTitle">
                Vertex Information
            </h4>

            <div class="traversal-table-container"
                 id="analysisTable">
            </div>

        </div>


        <div class="traversal-panel">

            <h4>Execution History</h4>

            <div class="traversal-history"
                 id="analysisHistory">
            </div>

        </div>

    `;

    algorithmPanel.appendChild(dashboard);


    // =====================================
    // REFERENCES
    // =====================================

    const resultPanel =
        document.getElementById("analysisResult");

    const storage =
        document.getElementById("analysisStorage");

    const storageTitle =
        document.getElementById("analysisStorageTitle");

    const orderContainer =
        document.getElementById("analysisOrder");

    const componentContainer =
        document.getElementById("analysisComponents");

    const componentPanel =
        document.getElementById("analysisComponentPanel");

    const tableContainer =
        document.getElementById("analysisTable");

    const historyContainer =
        document.getElementById("analysisHistory");

    const recursionPanel =
        document.getElementById("analysisRecursionPanel");

    const recursionContainer =
        document.getElementById("analysisRecursion");


    // =====================================
    // SHOW OR HIDE TRAVERSAL DETAILS
    // =====================================

    function showAnalysis() {

        for (const child of traversalDashboard.children) {

            if (child.id !== "traversalController") {

                child.style.display = "none";

            }

        }

        dashboard.hidden = false;

    }


    function showTraversal() {

        for (const child of traversalDashboard.children) {

            child.style.display = "";

        }

        dashboard.hidden = true;

    }


    // =====================================
    // GET COMPONENT COLOR
    // =====================================

    function getComponentColor(index) {

        if (index < componentColors.length) {

            return componentColors[index];

        }

        return `hsl(${index * 137.5 % 360}, 65%, 38%)`;

    }


    // =====================================
    // CLEAR CUSTOM STYLES
    // =====================================

    function clearAnalysisColors() {

        renderer.clearHighlights();

        renderer.vertexElements.forEach((element) => {

            element.classList.remove(

                "cycle-node",

                "recursion-node",

                "topological-ready",

                "topological-finished"

            );

            const circle = element.querySelector(
                ".graph-vertex-circle"
            );

            if (circle) {

                circle.style.removeProperty("fill");

                circle.style.removeProperty("stroke");

                circle.style.removeProperty("stroke-width");

            }

        });

        renderer.edgeElements.forEach((edge) => {

            edge.path.classList.remove(

                "cycle-edge",

                "back-edge",

                "temporarily-removed",

                "processing-edge"

            );

            edge.group.style.opacity = "";

        });

    }


    // =====================================
    // RESTORE ORIGINAL GRAPH
    // =====================================

    function restoreOriginalGraph() {

        const originalGraph = app.getGraph();

        if (renderer.graph !== originalGraph) {

            renderer.render(originalGraph);

        }

        clearAnalysisColors();

    }


    // =====================================
    // RESET ANALYSIS
    // =====================================

    function resetAnalysis() {

        restoreOriginalGraph();

        showTraversal();

        storage.innerHTML = "";

        orderContainer.innerHTML = "";

        componentContainer.innerHTML = "";

        tableContainer.innerHTML = "";

        historyContainer.innerHTML = "";

        recursionContainer.innerHTML = "";

        resultPanel.className = "analysis-result";

        resultPanel.textContent =
            "Select an analysis algorithm.";

    }


    // =====================================
    // TRANSPOSE GRAPH FOR KOSARAJU
    // =====================================

    function createTranspose(original) {

        const transpose = new GraphModel(

            true,

            original.weighted

        );

        for (const vertex of original.vertices.values()) {

            transpose.addVertex(

                vertex.id,

                vertex.x,

                vertex.y

            );

        }

        for (const edge of original.getEdges()) {

            transpose.addEdge(

                edge.destination,

                edge.source,

                edge.weight

            );

        }

        return transpose;

    }


    let transposeGraph = null;


    // =====================================
    // DISPLAY COMPONENT COLORS
    // =====================================

    function renderComponentColors(step) {

        step.components.forEach((group, index) => {

            const color = getComponentColor(index);

            for (const vertex of group) {

                const element =
                    renderer.vertexElements.get(vertex);

                if (!element) continue;

                const circle = element.querySelector(
                    ".graph-vertex-circle"
                );

                circle.style.fill = color;

                circle.style.stroke = color;

                circle.style.strokeWidth = "3";

            }

        });


        // Current Vertex Outline

        if (step.current !== null) {

            const current =
                renderer.vertexElements.get(step.current);

            if (current) {

                const circle = current.querySelector(
                    ".graph-vertex-circle"
                );

                circle.style.stroke = "#facc15";

                circle.style.strokeWidth = "5";

            }

        }

    }


    // =====================================
    // RENDER COMPONENT MEMBERSHIP
    // =====================================

    function renderComponents(step) {

        componentContainer.innerHTML = "";

        if (step.components.length === 0) {

            componentContainer.innerHTML = `

                <span class="analysis-empty">

                    No components identified yet.

                </span>

            `;

            return;

        }

        step.components.forEach((group, index) => {

            const color = getComponentColor(index);

            const row = document.createElement("div");

            row.className = "component-group";

            row.style.borderLeftColor = color;

            const title =
                document.createElement("span");

            title.className = "component-group-title";

            title.textContent = step.type === "scc"

                ? `SCC ${index + 1}`

                : `Group ${index + 1}`;

            row.appendChild(title);

            for (const vertex of group) {

                const item =
                    document.createElement("div");

                item.className = "component-vertex";

                item.style.backgroundColor = color;

                item.textContent = vertex;

                row.appendChild(item);

            }

            componentContainer.appendChild(row);

        });

    }


    // =====================================
    // CYCLE HIGHLIGHTING
    // =====================================

    function renderCycle(step) {

        for (const vertex of step.visited) {

            renderer.highlightVertex(
                vertex,
                "visited"
            );

        }

        for (const vertex of step.active) {

            const element =
                renderer.vertexElements.get(vertex);

            element?.classList.add("recursion-node");

        }

        if (step.current !== null) {

            const current =
                renderer.vertexElements.get(step.current);

            current?.classList.remove("recursion-node");

            renderer.highlightVertex(
                step.current,
                "processing"
            );

        }

        if (step.cycle.length > 0) {

            for (const vertex of step.cycle) {

                const element =
                    renderer.vertexElements.get(vertex);

                element?.classList.remove(
                    "recursion-node"
                );

                element?.classList.add("cycle-node");

            }

            for (let i = 0; i < step.cycle.length - 1; i++) {

                const key = renderer.edgeKey(

                    step.cycle[i],

                    step.cycle[i + 1]

                );

                const edge =
                    renderer.edgeElements.get(key);

                edge?.path.classList.add("cycle-edge");

                if (
                    i === step.cycle.length - 2 &&
                    !step.complete
                ) {

                    edge?.path.classList.add(
                        "back-edge"
                    );

                }

            }

        }

    }


    // =====================================
    // TOPOLOGICAL VISUALIZATION
    // =====================================

    function renderTopological(step) {

        for (const vertex of step.order) {

            const element =
                renderer.vertexElements.get(vertex);

            element?.classList.add(
                "topological-finished"
            );

        }

        for (const vertex of step.storage) {

            const element =
                renderer.vertexElements.get(vertex);

            element?.classList.add(
                "topological-ready"
            );

        }


        // Logically Removed Edges

        for (const item of step.removedEdges) {

            const key = renderer.edgeKey(

                item.source,

                item.destination

            );

            const edge =
                renderer.edgeElements.get(key);

            if (!edge) continue;

            edge.path.classList.add(
                "temporarily-removed"
            );

            edge.group.style.opacity = "0.3";

        }


        if (step.current !== null) {

            const element =
                renderer.vertexElements.get(step.current);

            element?.classList.remove(

                "topological-ready",

                "topological-finished"

            );

            renderer.highlightVertex(

                step.current,

                "processing"

            );

        }


        // Remaining Vertices After Cycle Detection

        if (step.complete && step.cyclic) {

            for (const vertex of app.getGraph().getVertices()) {

                if (!step.order.includes(vertex)) {

                    renderer.highlightVertex(

                        vertex,

                        "removing"

                    );

                }

            }

        }

    }


    // =====================================
    // RENDER STORAGE
    // =====================================

    function renderStorage(container, values, stackMode) {

        container.innerHTML = "";

        container.className = stackMode

            ? "analysis-storage stack"

            : "analysis-storage";

        if (values.length === 0) {

            container.innerHTML = `

                <span class="analysis-empty">
                    Empty
                </span>

            `;

            return;

        }

        values.forEach((value, index) => {

            const item = document.createElement("div");

            item.className = "analysis-storage-item";

            item.textContent = value;

            const isActive = stackMode

                ? index === values.length - 1

                : index === 0;

            if (isActive) {

                item.classList.add("active");

            }

            container.appendChild(item);

        });

    }


    // =====================================
    // RENDER ORDER
    // =====================================

    function renderOrder(values) {

        orderContainer.innerHTML = "";

        if (values.length === 0) {

            orderContainer.innerHTML = `

                <span class="analysis-empty">
                    No vertices processed.
                </span>

            `;

            return;

        }

        values.forEach((vertex, index) => {

            if (index > 0) {

                const arrow = document.createElement("span");

                arrow.className = "analysis-order-arrow";

                arrow.textContent = "→";

                orderContainer.appendChild(arrow);

            }

            const item = document.createElement("div");

            item.className =
                "analysis-storage-item finished";

            item.textContent = vertex;

            orderContainer.appendChild(item);

        });

    }


    // =====================================
    // RENDER INFORMATION TABLE
    // =====================================

    function renderTable(step) {

        const graph = app.getGraph();

        tableContainer.innerHTML = "";

        const table = document.createElement("table");

        table.className = "traversal-table";

        let headers;

        if (step.type === "topological") {

            headers = [

                "Vertex",

                "In-degree",

                "State"

            ];

        } else if (step.type === "cycle") {

            headers = [

                "Vertex",

                "Parent",

                "Visited",

                "Active"

            ];

        } else {

            headers = [

                "Vertex",

                "Visited",

                "Component"

            ];

        }

        const header = document.createElement("tr");

        for (const name of headers) {

            const th = document.createElement("th");

            th.textContent = name;

            header.appendChild(th);

        }

        table.appendChild(header);


        for (const vertex of graph.getVertices()) {

            const row = document.createElement("tr");

            if (vertex === step.current) {

                row.classList.add("current-row");

            }

            let values;


            // Topological Sorting

            if (step.type === "topological") {

                let state = "Waiting";

                if (step.storage.includes(vertex)) {

                    state = "Ready";

                }

                if (step.order.includes(vertex)) {

                    state = "Processed";

                    row.classList.add("visited-row");

                }

                if (
                    step.complete &&
                    step.cyclic &&
                    !step.order.includes(vertex)
                ) {

                    state = "Blocked";

                }

                values = [

                    vertex,

                    step.indegree.get(vertex),

                    state

                ];

            }


            // Cycle Detection

            else if (step.type === "cycle") {

                values = [

                    vertex,

                    step.parent.get(vertex) ?? "—",

                    step.visited.includes(vertex)
                        ? "Yes"
                        : "No",

                    step.active.includes(vertex)
                        ? "Yes"
                        : "No"

                ];

            }


            // Connected Components

            else {

                const componentIndex =

                    step.components.findIndex(

                        (group) => group.includes(vertex)

                    );

                values = [

                    vertex,

                    step.visited.includes(vertex)
                        ? "Yes"
                        : "No",

                    componentIndex === -1

                        ? "—"

                        : componentIndex + 1

                ];

                if (componentIndex !== -1) {

                    row.classList.add("visited-row");

                }

            }


            for (const value of values) {

                const td = document.createElement("td");

                td.textContent = value;

                row.appendChild(td);

            }

            table.appendChild(row);

        }

        tableContainer.appendChild(table);

    }


    // =====================================
    // EXECUTION HISTORY
    // =====================================

    function renderHistory(steps, currentIndex) {

        historyContainer.innerHTML = "";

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

            historyContainer.appendChild(item);

        }

        historyContainer.scrollTop =
            historyContainer.scrollHeight;

    }


    // =====================================
    // MAIN STEP RENDERING
    // =====================================

    function renderAnalysisStep(step, index, steps) {

        showAnalysis();

        const graph = app.getGraph();


        // Switch Between Original and Transposed Graph

        if (step.type === "scc" && step.phase === 2) {

            if (!transposeGraph) {

                transposeGraph = createTranspose(graph);

            }

            if (renderer.graph !== transposeGraph) {

                renderer.render(transposeGraph);

            }

        } else if (renderer.graph !== graph) {

            renderer.render(graph);

        }


        clearAnalysisColors();

        const isComponent =

            step.type === "components" ||

            step.type === "scc";

        componentPanel.hidden = !isComponent;

        recursionPanel.hidden = step.type !== "scc";


        // Statistics

        document.getElementById(
            "analysisCurrent"
        ).textContent = step.current ?? "—";

        document.getElementById(
            "analysisProcessed"
        ).textContent = step.type === "scc" && step.phase === 1

            ? step.visited.length

            : step.order.length;


        // Components

        if (isComponent) {

            document.getElementById(
                "analysisMetricLabel"
            ).textContent = "Components";

            document.getElementById(
                "analysisMetric"
            ).textContent = step.components.length;

            storageTitle.textContent =

                step.type === "scc"

                    ? "Finishing Stack"

                    : "DFS Stack";

            document.getElementById(
                "analysisOrderTitle"
            ).textContent = "Component Assignment Order";

            renderStorage(

                storage,

                step.storage,

                true

            );

            renderComponents(step);

            renderComponentColors(step);

            if (step.type === "scc") {

                renderStorage(

                    recursionContainer,

                    step.recursionStack,

                    true

                );

                if (step.phase === 1) {

                    for (const vertex of step.visited) {

                        renderer.highlightVertex(

                            vertex,

                            "visited"

                        );

                    }

                    if (step.current !== null) {

                        renderer.highlightVertex(

                            step.current,

                            "processing"

                        );

                    }

                }

            }

        }


        // Cycle Detection

        if (step.type === "cycle") {

            document.getElementById(
                "analysisMetricLabel"
            ).textContent = "Cycle";

            document.getElementById(
                "analysisMetric"
            ).textContent = step.cycle.length > 0

                ? "Yes"

                : step.complete

                    ? "No"

                    : "Checking";

            storageTitle.textContent =
                "DFS Recursion Stack";

            document.getElementById(
                "analysisOrderTitle"
            ).textContent = "DFS Visiting Order";

            renderStorage(

                storage,

                step.storage,

                true

            );

            renderCycle(step);

        }


        // Topological Sorting

        if (step.type === "topological") {

            document.getElementById(
                "analysisMetricLabel"
            ).textContent = "Remaining";

            document.getElementById(
                "analysisMetric"
            ).textContent =

                graph.vertices.size - step.order.length;

            storageTitle.textContent =
                "Zero In-degree Queue";

            document.getElementById(
                "analysisOrderTitle"
            ).textContent = "Topological Order";

            renderStorage(

                storage,

                step.storage,

                false

            );

            renderTopological(step);

        }


        // Active Edge

        if (step.activeEdge) {

            renderer.highlightEdge(

                step.activeEdge.source,

                step.activeEdge.destination,

                "selected"

            );

        }


        renderOrder(step.order);

        renderTable(step);

        renderHistory(steps, index);

        highlightLine(step.line);

        updateStatus(step.message);

        resultPanel.textContent = step.result;

        const hasError =

            step.cyclic ||

            (
                step.type === "cycle" &&
                step.cycle.length > 0
            );

        resultPanel.className =

            "analysis-result " +

            (
                hasError

                    ? "error"

                    : step.complete

                        ? "success"

                        : "warning"
            );

        app.output.textContent = step.result;

    }


    // =====================================
    // COMPLETE ANALYSIS
    // =====================================

    function completeAnalysis(step, firstCompletion) {

        if (step.type === "scc") {

            if (renderer.graph !== app.getGraph()) {

                renderer.render(app.getGraph());

            }

            renderComponentColors(step);

        }

        updateStatus(step.message);

        if (firstCompletion) {

            addHistory(
                `${step.algorithm}: ${step.result}`
            );

            showNotification(

                step.message,

                step.cyclic ||

                (
                    step.type === "cycle" &&
                    step.cycle.length > 0
                )

                    ? "info"

                    : "success"

            );

        }

    }


    // =====================================
    // ALGORITHM INFORMATION
    // =====================================

    function updateInformation(type) {

        displayComplexity([

            {
                name: "Graph Analysis",
                time: "O(V+E)",
                space: "O(V+E)"
            },

            {
                name: "Visited Set",
                time: "O(1)*",
                space: "O(V)"
            },

            {
                name: "Stack / Queue",
                time: "O(1)*",
                space: "O(V)"
            }

        ]);

        const information = {

            components: `

                <strong>Connected Components</strong>

                <br><br>

                A connected component is a maximal
                group of vertices connected through paths.

                <br><br>

                DFS is started from each unvisited vertex.

                <br><br>

                Every component receives a separate color.

            `,

            weak: `

                <strong>Weakly Connected Components</strong>

                <br><br>

                Edge directions are ignored while
                identifying connected components.

                <br><br>

                Vertices belong to the same component
                when they are connected in the underlying
                undirected graph.

            `,

            scc: `

                <strong>Kosaraju's Algorithm</strong>

                <br><br>

                Two vertices are strongly connected
                when each can reach the other.

                <br><br>

                1. Perform DFS on the original graph.

                <br><br>

                2. Store vertices in finishing order.

                <br><br>

                3. Reverse all edges.

                <br><br>

                4. Perform DFS in decreasing finishing order.

                <br><br>

                5. Each resulting DFS tree forms an SCC.

            `,

            cycle: `

                <strong>Cycle Detection</strong>

                <br><br>

                A cycle is a path that returns
                to its starting vertex.

                <br><br>

                Directed graphs use a DFS recursion stack.

                <br><br>

                Undirected graphs ignore the direct
                reverse connection to the parent.

                <br><br>

                A discovered cycle is highlighted in red.

            `,

            topological: `

                <strong>Kahn's Algorithm</strong>

                <br><br>

                Topological sorting orders vertices so
                every directed edge points from an earlier
                vertex to a later vertex.

                <br><br>

                1. Calculate in-degrees.

                <br><br>

                2. Enqueue vertices with zero in-degree.

                <br><br>

                3. Remove dependencies.

                <br><br>

                4. Repeat until the queue is empty.

                <br><br>

                A complete ordering exists only for
                directed acyclic graphs.

            `

        };

        document.getElementById(
            "explanation"
        ).innerHTML = information[type];

    }


    // =====================================
    // START ANALYSIS
    // =====================================

    function startAnalysis(type) {

        if (operationRunning) return;

        const graph = app.getGraph();

        if (graph.isEmpty()) {

            showNotification(
                "Create a graph first.",
                "error"
            );

            return;

        }

        if (type === "components" && graph.directed) {

            showNotification(
                "Use Weak Components or Strong Components for directed graphs.",
                "error"
            );

            return;

        }

        if (

            ["weak", "scc", "topological"].includes(type) &&

            !graph.directed

        ) {

            showNotification(
                "This algorithm requires a directed graph.",
                "error"
            );

            return;

        }

        restoreOriginalGraph();

        transposeGraph = null;

        app.setMode("select");

        app.resetTraversalDisplay();

        showAnalysis();

        updateInformation(type);

        let steps;

        let code;


        switch (type) {

            case "components":

                steps =
                    ConnectedComponentsAlgorithm.generateSteps(
                        graph
                    );

                code =
                    ConnectedComponentsAlgorithm.componentCode;

                break;


            case "weak":

                steps =
                    ConnectedComponentsAlgorithm.generateSteps(

                        graph,

                        true

                    );

                code =
                    ConnectedComponentsAlgorithm.componentCode;

                break;


            case "scc":

                steps =
                    ConnectedComponentsAlgorithm.generateStrongSteps(
                        graph
                    );

                code =
                    ConnectedComponentsAlgorithm.kosarajuCode;

                break;


            case "cycle":

                steps =
                    CycleDetectionAlgorithm.generateSteps(
                        graph
                    );

                code = graph.directed

                    ? CycleDetectionAlgorithm.directedCode

                    : CycleDetectionAlgorithm.undirectedCode;

                break;


            case "topological":

                steps =
                    TopologicalSortAlgorithm.generateSteps(
                        graph
                    );

                code =
                    TopologicalSortAlgorithm.pseudocode;

                break;


            default:

                return;

        }

        displayPseudocode(code);

        controller.load(

            steps[0].algorithm,

            steps

        );

        controller.play();

    }


    // =====================================
    // EXAMPLE GRAPHS
    // =====================================

    const examples = {

        disconnected: {

            directed: false,

            vertices: [

                ["A", -200, -90],

                ["B", -90, -150],

                ["C", -90, -30],

                ["D", 80, 40],

                ["E", 200, 40],

                ["F", 140, 150],

                ["G", -150, 130]

            ],

            edges: [

                ["A", "B"],

                ["B", "C"],

                ["C", "A"],

                ["D", "E"],

                ["E", "F"]

            ]

        },


        scc: {

            directed: true,

            vertices: [

                ["A", -230, 0],

                ["B", -120, -110],

                ["C", -120, 110],

                ["D", 40, -80],

                ["E", 40, 80],

                ["F", 220, 0]

            ],

            edges: [

                ["A", "B"],

                ["B", "C"],

                ["C", "A"],

                ["C", "D"],

                ["D", "E"],

                ["E", "D"],

                ["E", "F"]

            ]

        },


        cycle: {

            directed: true,

            vertices: [

                ["A", -200, 0],

                ["B", -50, -120],

                ["C", 120, -40],

                ["D", 60, 120],

                ["E", 230, 80]

            ],

            edges: [

                ["A", "B"],

                ["B", "C"],

                ["C", "D"],

                ["D", "B"],

                ["C", "E"]

            ]

        },


        dag: {

            directed: true,

            vertices: [

                ["A", -200, -90],

                ["B", -200, 90],

                ["C", -50, 0],

                ["D", 90, -90],

                ["E", 90, 90],

                ["F", 230, 0]

            ],

            edges: [

                ["A", "C"],

                ["B", "C"],

                ["C", "D"],

                ["C", "E"],

                ["D", "F"],

                ["E", "F"]

            ]

        }

    };


    // =====================================
    // LOAD EXAMPLE GRAPH
    // =====================================

    function loadExample(type) {

        if (operationRunning) return;

        resetAnalysis();

        const example = examples[type];

        const graph = app.getGraph();

        graph.clear();

        graph.directed = example.directed;

        graph.weighted = false;

        document.getElementById(
            "graphDirection"
        ).value = example.directed

            ? "directed"

            : "undirected";

        document.getElementById(
            "graphWeightType"
        ).value = "unweighted";


        for (const [id, x, y] of example.vertices) {

            graph.addVertex(id, x, y);

        }

        for (const [source, destination] of example.edges) {

            graph.addEdge(source, destination);

        }

        app.setMode("select");

        app.renderGraph();

        renderer.fitToScreen();

        document.getElementById(
            "graphInfo"
        ).textContent =
            "Example graph loaded. Select an analysis algorithm.";

        updateStatus(
            `${type.toUpperCase()} example loaded.`
        );

        addHistory(`Load ${type} example`);

        showNotification("Example graph loaded.");

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("graphComponents")
        .addEventListener("click", () => {

            startAnalysis("components");

        });


    document.getElementById("graphWeakComponents")
        .addEventListener("click", () => {

            startAnalysis("weak");

        });


    document.getElementById("graphStrongComponents")
        .addEventListener("click", () => {

            startAnalysis("scc");

        });


    document.getElementById("graphCycle")
        .addEventListener("click", () => {

            startAnalysis("cycle");

        });


    document.getElementById("graphTopological")
        .addEventListener("click", () => {

            startAnalysis("topological");

        });


    // Examples

    document.getElementById("exampleDisconnected")
        .addEventListener("click", () => {

            loadExample("disconnected");

        });


    document.getElementById("exampleSCC")
        .addEventListener("click", () => {

            loadExample("scc");

        });


    document.getElementById("exampleCycle")
        .addEventListener("click", () => {

            loadExample("cycle");

        });


    document.getElementById("exampleDAG")
        .addEventListener("click", () => {

            loadExample("dag");

        });


    // Graph Changes

    document.addEventListener("graphUpdated", () => {

        transposeGraph = null;

        resetAnalysis();

    });


    // Reset Colors Button

    document.getElementById("graphReset")
        .addEventListener("click", () => {

            if (operationRunning) return;

            controller.reset();

            resetAnalysis();

            app.resetTraversalDisplay();

        });


    // =====================================
    // EXPOSE TO SHARED GRAPH CONTROLLER
    // =====================================

    app.renderAnalysisStep = renderAnalysisStep;

    app.completeAnalysis = completeAnalysis;

    app.resetAnalysis = resetAnalysis;

    app.startAnalysis = startAnalysis;

    app.loadAnalysisExample = loadExample;

}