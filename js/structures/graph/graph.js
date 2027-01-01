function initializeGraph() {

    // =====================================
    // INITIALIZATION
    // =====================================

    let graph = new GraphModel(false, true);

    const MAX_VERTICES = 20;

    let selectedSource = null;

    let mode = "select";

    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // =====================================
    // PAGE INFORMATION
    // =====================================

    document.getElementById(
        "structureTitle"
    ).textContent = "Graph";

    document.getElementById(
        "structureDescription"
    ).textContent =
        "Create and explore graphs using interactive vertices and edges.";

    document.getElementById(
        "explanation"
    ).innerHTML = `

        <strong>Graph</strong>

        <br><br>

        A graph consists of vertices and edges.

        <br><br>

        G = (V, E)

        <br><br>

        <strong>Vertex</strong>

        <br>

        Represents an individual entity.

        <br><br>

        <strong>Edge</strong>

        <br>

        Represents a connection between vertices.

        <br><br>

        <strong>Directed Graph</strong>

        <br>

        Edges have a specific direction.

        <br><br>

        <strong>Undirected Graph</strong>

        <br>

        Edges connect vertices in both directions.

        <br><br>

        <strong>Weighted Graph</strong>

        <br>

        Each edge has an associated numerical weight.

        <br><br>

        <strong>Adjacency Matrix</strong>

        <br>

        Represents connections using a two-dimensional table.

        <br><br>

        <strong>Adjacency List</strong>

        <br>

        Stores the neighbors of every vertex.

    `;


    // =====================================
    // COMPLEXITY TABLE
    // =====================================

    displayComplexity([

        {
            name: "Add Vertex",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Add Edge",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Remove Vertex",
            time: "O(V)",
            space: "O(1)"
        },

        {
            name: "Remove Edge",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Find Vertex",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Find Edge",
            time: "O(1)*",
            space: "O(1)"
        },

        {
            name: "Adjacency List",
            time: "O(V+E)",
            space: "O(V+E)"
        },

        {
            name: "Matrix",
            time: "O(V²)",
            space: "O(V²)"
        }

    ]);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="graph-wrapper">

            <div class="graph-statistics">

                <div class="graph-stat">

                    <span>Vertices</span>

                    <strong id="graphVertexCount">
                        0
                    </strong>

                </div>

                <div class="graph-stat">

                    <span>Edges</span>

                    <strong id="graphEdgeCount">
                        0
                    </strong>

                </div>

                <div class="graph-stat">

                    <span>Type</span>

                    <strong id="graphType">
                        Undirected
                    </strong>

                </div>

                <div class="graph-stat">

                    <span>Density</span>

                    <strong id="graphDensity">
                        0%
                    </strong>

                </div>

            </div>


            <!-- Toolbar -->

            <div class="graph-toolbar">

                <div class="graph-tool-group">

                    <button id="graphSelectMode"
                            class="graph-tool-btn active">
                        Select
                    </button>

                    <button id="graphVertexMode"
                            class="graph-tool-btn">
                        + Vertex
                    </button>

                    <button id="graphEdgeMode"
                            class="graph-tool-btn">
                        + Edge
                    </button>

                </div>

                <div class="graph-tool-group">

                    <button id="graphZoomOut"
                            class="graph-tool-btn"
                            aria-label="Zoom out">
                        −
                    </button>

                    <span id="graphZoomValue"
                          class="graph-zoom-value">
                        100%
                    </span>

                    <button id="graphZoomIn"
                            class="graph-tool-btn"
                            aria-label="Zoom in">
                        +
                    </button>

                    <button id="graphFit"
                            class="graph-tool-btn">
                        Fit
                    </button>

                </div>

            </div>


            <!-- Instructions -->

            <div id="graphInstructions"
                 class="graph-instructions">

                Select a vertex to inspect it.
                Drag vertices to reposition them.

            </div>


            <!-- Graph Canvas -->

            <div class="graph-canvas">

                <svg id="graphSVG"
                     class="graph-svg"
                     aria-label="Interactive graph editor">
                </svg>

            </div>


            <!-- Vertex Information -->

            <div class="graph-panel">

                <h4>Vertex and Edge Information</h4>

                <div class="graph-info"
                     id="graphInfo">

                    Select a vertex or edge.

                </div>

            </div>


            <!-- Algorithm Visualization Area -->

            <div id="graphAlgorithmPanel"></div>


            <!-- Adjacency Matrix -->

            <div class="graph-panel">

                <h4>Adjacency Matrix</h4>

                <div class="graph-matrix-container"
                     id="graphMatrix">
                </div>

                <p class="graph-help"
                   id="graphMatrixHelp">
                </p>

            </div>


            <!-- Adjacency List -->

            <div class="graph-panel">

                <h4>Adjacency List</h4>

                <div class="graph-list"
                     id="graphList">
                </div>

            </div>


            <!-- Output -->

            <div class="graph-output"
                 id="graphOutput">

                Graph initialized.

            </div>

        </div>

    `;


    // =====================================
    // OPERATION CONTROLS
    // =====================================

    controls.innerHTML = `

        <div class="graph-controls">

            <div class="graph-control-group">

                <h4>Graph Configuration</h4>

                <div class="graph-control-row">

                    <select id="graphDirection"
                            aria-label="Graph direction">

                        <option value="undirected">
                            Undirected
                        </option>

                        <option value="directed">
                            Directed
                        </option>

                    </select>

                    <select id="graphWeightType"
                            aria-label="Graph weight type">

                        <option value="weighted">
                            Weighted
                        </option>

                        <option value="unweighted">
                            Unweighted
                        </option>

                    </select>

                    <button id="graphCreate"
                            class="control-btn btn-primary">
                        Create Graph
                    </button>

                </div>

                <span class="graph-help">

                    Create Graph applies the selected configuration
                    and clears the existing graph.

                </span>

            </div>


            <div class="graph-control-group">

                <h4>Vertex Operations</h4>

                <div class="graph-control-row">

                    <input type="text"
                           id="graphVertexInput"
                           placeholder="Vertex A"
                           aria-label="Vertex name"
                           maxlength="3">

                    <button id="graphAddVertex"
                            class="control-btn btn-success">
                        Add Vertex
                    </button>

                    <button id="graphRemoveVertex"
                            class="control-btn btn-danger">
                        Delete Vertex
                    </button>

                    <button id="graphSearchVertex"
                            class="control-btn btn-warning">
                        Search Vertex
                    </button>

                    <button id="graphDegree"
                            class="control-btn btn-primary">
                        Degree
                    </button>

                </div>

            </div>


            <div class="graph-control-group">

                <h4>Edge Operations</h4>

                <div class="graph-control-row">

                    <select id="graphSource"
                            aria-label="Source vertex">

                        <option value="">
                            Source
                        </option>

                    </select>

                    <select id="graphDestination"
                            aria-label="Destination vertex">

                        <option value="">
                            Destination
                        </option>

                    </select>

                    <input type="number"
                           id="graphWeight"
                           placeholder="Weight"
                           aria-label="Edge weight"
                           value="1"
                           min="-999"
                           max="999">

                </div>

                <div class="graph-control-row">

                    <button id="graphAddEdge"
                            class="control-btn btn-success">
                        Add Edge
                    </button>

                    <button id="graphRemoveEdge"
                            class="control-btn btn-danger">
                        Delete Edge
                    </button>

                    <button id="graphUpdateWeight"
                            class="control-btn btn-primary">
                        Update Weight
                    </button>

                    <button id="graphSearchEdge"
                            class="control-btn btn-warning">
                        Search Edge
                    </button>

                </div>

            </div>


            <div class="graph-control-group">

                <h4>Graph Utilities</h4>

                <div class="graph-control-row">

                    <button id="graphCircular"
                            class="control-btn btn-primary">
                        Circular Layout
                    </button>

                    <button id="graphRandom"
                            class="control-btn btn-secondary">
                        Random Graph
                    </button>

                    <button id="graphExample"
                            class="control-btn btn-secondary">
                        Sample Graph
                    </button>

                    <button id="graphReset"
                            class="control-btn btn-primary">
                        Reset Colors
                    </button>

                    <button id="graphClear"
                            class="control-btn btn-danger">
                        Clear
                    </button>

                </div>

                <span class="graph-help">

                    Random and sample graphs replace existing vertices
                    and edges.

                </span>

            </div>


            <!-- Upcoming Algorithm Controls -->

            <div id="graphAlgorithmControls"></div>

        </div>

    `;


    // =====================================
    // HTML REFERENCES
    // =====================================

    const vertexInput =
        document.getElementById("graphVertexInput");

    const sourceInput =
        document.getElementById("graphSource");

    const destinationInput =
        document.getElementById("graphDestination");

    const weightInput =
        document.getElementById("graphWeight");

    const directionInput =
        document.getElementById("graphDirection");

    const weightTypeInput =
        document.getElementById("graphWeightType");

    const matrixContainer =
        document.getElementById("graphMatrix");

    const listContainer =
        document.getElementById("graphList");

    const graphInfo =
        document.getElementById("graphInfo");

    const output =
        document.getElementById("graphOutput");

    const instructions =
        document.getElementById("graphInstructions");


    // =====================================
    // INITIALIZE GRAPH RENDERER
    // =====================================

    const renderer = new GraphRenderer(

        "graphSVG",

        {

            onVertexClick: handleVertexClick,

            onEdgeClick: handleEdgeClick,

            onCanvasClick: handleCanvasClick

        }

    );


    // =====================================
    // UPDATE STATISTICS
    // =====================================

    function updateStatistics() {

        document.getElementById(
            "graphVertexCount"
        ).textContent = graph.vertices.size;

        document.getElementById(
            "graphEdgeCount"
        ).textContent = graph.edgeCount;

        document.getElementById(
            "graphType"
        ).textContent =
            graph.directed ? "Directed" : "Undirected";

        document.getElementById(
            "graphDensity"
        ).textContent =
            `${(graph.density() * 100).toFixed(1)}%`;

        updateSize(graph.vertices.size);

    }


    // =====================================
    // UPDATE VERTEX DROPDOWNS
    // =====================================

    function updateDropdowns() {

        const previousSource = sourceInput.value;

        const previousDestination =
            destinationInput.value;

        sourceInput.innerHTML =
            '<option value="">Source</option>';

        destinationInput.innerHTML =
            '<option value="">Destination</option>';

        for (const id of graph.getVertices()) {

            sourceInput.add(
                new Option(id, id)
            );

            destinationInput.add(
                new Option(id, id)
            );

        }

        if (graph.hasVertex(previousSource)) {

            sourceInput.value = previousSource;

        }

        if (graph.hasVertex(previousDestination)) {

            destinationInput.value =
                previousDestination;

        }

    }


    // =====================================
    // ADJACENCY MATRIX
    // =====================================

    function renderMatrix() {

        matrixContainer.innerHTML = "";

        const help =
            document.getElementById("graphMatrixHelp");

        help.textContent = graph.weighted

            ? "— means no edge. A numerical value represents edge weight."

            : "1 means connected. 0 means no edge.";

        if (graph.isEmpty()) {

            matrixContainer.innerHTML = `

                <p class="empty-message">
                    No vertices available.
                </p>

            `;

            return;

        }

        const {

            vertices,

            matrix

        } = graph.getAdjacencyMatrix();

        const table = document.createElement("table");

        table.className = "graph-matrix";

        const header = document.createElement("tr");

        const emptyHeader =
            document.createElement("th");

        emptyHeader.textContent = "V";

        header.appendChild(emptyHeader);

        for (const id of vertices) {

            const th = document.createElement("th");

            th.textContent = id;

            header.appendChild(th);

        }

        table.appendChild(header);


        matrix.forEach((row, i) => {

            const tr = document.createElement("tr");

            const th = document.createElement("th");

            th.textContent = vertices[i];

            tr.appendChild(th);

            row.forEach((value, j) => {

                const td = document.createElement("td");

                td.textContent =
                    value === null ? "—" : value;

                td.dataset.source = vertices[i];

                td.dataset.destination = vertices[j];

                if (

                    graph.hasEdge(

                        vertices[i],

                        vertices[j]

                    )

                ) {

                    td.classList.add("connected");

                }

                tr.appendChild(td);

            });

            table.appendChild(tr);

        });

        matrixContainer.appendChild(table);

    }


    // =====================================
    // ADJACENCY LIST
    // =====================================

    function renderAdjacencyList() {

        listContainer.innerHTML = "";

        if (graph.isEmpty()) {

            listContainer.innerHTML = `

                <p class="empty-message">
                    No vertices available.
                </p>

            `;

            return;

        }

        for (const source of graph.getVertices()) {

            const row = document.createElement("div");

            row.className = "graph-list-row";

            const sourceElement =
                document.createElement("div");

            sourceElement.className =
                "graph-list-source";

            sourceElement.textContent = source;

            row.appendChild(sourceElement);

            const neighbors =
                graph.getWeightedNeighbors(source);

            if (neighbors.length === 0) {

                const empty =
                    document.createElement("span");

                empty.className = "graph-help";

                empty.textContent = "→ Empty";

                row.appendChild(empty);

            }

            for (const neighbor of neighbors) {

                const arrow =
                    document.createElement("span");

                arrow.className =
                    "graph-list-arrow";

                arrow.textContent = "→";

                const item =
                    document.createElement("div");

                item.className =
                    "graph-list-neighbor";

                item.textContent = graph.weighted

                    ? `${neighbor.vertex} (${neighbor.weight})`

                    : neighbor.vertex;

                row.appendChild(arrow);

                row.appendChild(item);

            }

            listContainer.appendChild(row);

        }

    }


    // =====================================
    // GRAPH RENDERING
    // =====================================

    function renderGraph(newVertex = null, newEdge = null) {

        renderer.render(

            graph,

            newVertex,

            newEdge

        );

        updateStatistics();

        updateDropdowns();

        renderMatrix();

        renderAdjacencyList();

        weightInput.disabled = !graph.weighted;

        document.getElementById(
            "graphUpdateWeight"
        ).disabled = !graph.weighted;

        output.textContent =

            `V = { ${graph.getVertices().join(", ")} }` +

            ` | Edges = ${graph.edgeCount}`;


            document.dispatchEvent(
    new CustomEvent("graphUpdated")
);

    }


    // =====================================
    // INTERACTION MODES
    // =====================================

    function setMode(newMode) {

        mode = newMode;

        selectedSource = null;

        renderer.clearHighlights();

        renderer.setMode(mode);

        const buttons = {

            select: "graphSelectMode",

            vertex: "graphVertexMode",

            edge: "graphEdgeMode"

        };

        for (const [key, id] of Object.entries(buttons)) {

            const button = document.getElementById(id);

            button.classList.toggle(
                "active",
                key === mode
            );

            button.setAttribute(
                "aria-pressed",
                key === mode
            );

        }

        if (mode === "select") {

            instructions.textContent =
                "Select a vertex or edge. Drag vertices to reposition them or drag empty space to pan.";

        } else if (mode === "vertex") {

            instructions.textContent =
                "Click an empty position on the canvas to create a new vertex.";

        } else {

            instructions.textContent =
                "Select the source vertex, followed by the destination vertex.";

        }

    }


    // =====================================
    // AUTO GENERATE VERTEX NAME
    // =====================================

    function generateVertexName() {

        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        for (const letter of letters) {

            if (!graph.hasVertex(letter)) {

                return letter;

            }

        }

        return null;

    }


    // =====================================
    // VALIDATE VERTEX
    // =====================================

    function readVertex() {

        const id =
            vertexInput.value.trim().toUpperCase();

        if (!/^[A-Z0-9]{1,3}$/.test(id)) {

            showNotification(
                "Enter 1 to 3 letters or digits.",
                "error"
            );

            return null;

        }

        return id;

    }


    // =====================================
    // VALIDATE EDGE WEIGHT
    // =====================================

    function readWeight() {

        if (!graph.weighted) return 1;

        const raw = weightInput.value.trim();

        const weight = Number(raw);

        if (

            raw === "" ||

            !Number.isInteger(weight) ||

            weight < -999 ||

            weight > 999

        ) {

            showNotification(
                "Weight must be an integer from -999 to 999.",
                "error"
            );

            return null;

        }

        return weight;

    }


    // =====================================
    // FIND FREE POSITION
    // =====================================

    function findFreePosition() {

        if (graph.isEmpty()) {

            return { x: 0, y: 0 };

        }

        for (let ring = 1; ring <= 10; ring++) {

            const radius = ring * 100;

            const slots = ring * 6;

            for (let i = 0; i < slots; i++) {

                const angle =
                    2 * Math.PI * i / slots;

                const x = radius * Math.cos(angle);

                const y = radius * Math.sin(angle);

                if (renderer.canPlace(x, y)) {

                    return { x, y };

                }

            }

        }

        return null;

    }


    // =====================================
    // CREATE GRAPH
    // =====================================

    function createGraph() {

        if (operationRunning) return;

        const directed =
            directionInput.value === "directed";

        const weighted =
            weightTypeInput.value === "weighted";

        graph = new GraphModel(

            directed,

            weighted

        );

        setMode("select");

        renderGraph();

        renderer.fitToScreen();

        graphInfo.textContent =
            "Select a vertex or edge.";


        displayPseudocode([

            "CREATE_GRAPH()",
            "vertices = empty Map",
            "adjacencyList = empty Map",
            "edgeCount = 0"

        ]);

        highlightLine(3);

        const description =

            `${directed ? "Directed" : "Undirected"} ` +

            `${weighted ? "Weighted" : "Unweighted"} Graph`;

        updateStatus(`${description} created.`);

        addHistory(`Create ${description}`);

        showNotification("Graph created.");

    }


    // =====================================
    // ADD VERTEX
    // =====================================

    function addVertex(id, x, y, fit = true) {

        if (operationRunning) return;

        if (graph.vertices.size >= MAX_VERTICES) {

            showNotification(
                `Maximum ${MAX_VERTICES} vertices allowed.`,
                "error"
            );

            return;

        }

        if (graph.hasVertex(id)) {

            showNotification(
                "Vertex already exists.",
                "error"
            );

            return;

        }

        if (!renderer.canPlace(x, y)) {

            showNotification(
                "Choose a position farther from another vertex.",
                "error"
            );

            return;

        }

        displayPseudocode([

            "ADD_VERTEX(id)",
            "IF vertex exists RETURN",
            "CREATE new vertex",
            "CREATE empty adjacency list",
            "RETURN SUCCESS"

        ]);

        highlightLine(2);

        graph.addVertex(id, x, y);

        renderGraph(id);

        if (fit) {

            renderer.fitToScreen();

        }

        highlightLine(4);

        updateStatus(
            `Vertex ${id} added successfully.`
        );

        addHistory(`Add Vertex(${id})`);

        showNotification(`Vertex ${id} added.`);

        vertexInput.value = "";

    }


    function addVertexFromInput() {

        const id = readVertex();

        if (id === null) return;

        const position = findFreePosition();

        if (!position) {

            showNotification(
                "No free position available.",
                "error"
            );

            return;

        }

        addVertex(

            id,

            position.x,

            position.y

        );

    }


    // =====================================
    // DELETE VERTEX
    // =====================================

    async function removeVertex() {

        const id = readVertex();

        if (id === null) return;

        if (!graph.hasVertex(id)) {

            showNotification(
                "Vertex does not exist.",
                "error"
            );

            return;

        }

        await execute(async () => {

            displayPseudocode([

                "REMOVE_VERTEX(id)",
                "FIND vertex",
                "REMOVE connected edges",
                "DELETE adjacency list",
                "DELETE vertex"

            ]);

            highlightLine(1);

            renderer.highlightVertex(
                id,
                "removing"
            );

            const connected = graph.getEdges().filter(

                (edge) =>

                    edge.source === id ||

                    edge.destination === id

            );

            highlightLine(2);

            connected.forEach((edge) => {

                renderer.highlightEdge(

                    edge.source,

                    edge.destination,

                    "removing"

                );

            });

            updateStatus(
                `Removing ${id} and ${connected.length} connected edges.`
            );

            await delay(800);

            graph.removeVertex(id);

            selectedSource = null;

            highlightLine(4);

            renderGraph();

            graphInfo.textContent =
                "Select a vertex or edge.";

            updateStatus(
                `Vertex ${id} removed successfully.`
            );

            addHistory(`Delete Vertex(${id})`);

            showNotification("Vertex deleted.");

            vertexInput.value = "";

        });

    }


    // =====================================
    // ADD EDGE
    // =====================================

    function addEdge(source, destination) {

        if (operationRunning) return;

        if (
            !graph.hasVertex(source) ||
            !graph.hasVertex(destination)
        ) {

            showNotification(
                "Select source and destination vertices.",
                "error"
            );

            return;

        }

        if (source === destination) {

            showNotification(
                "Self-loops are disabled in this graph editor.",
                "error"
            );

            return;

        }

        if (graph.hasEdge(source, destination)) {

            showNotification(
                "Edge already exists.",
                "error"
            );

            return;

        }

        const weight = readWeight();

        if (weight === null) return;

        displayPseudocode([

            "ADD_EDGE(source, destination, weight)",
            "CHECK both vertices exist",
            "ADD destination to source neighbors",
            "IF undirected ADD reverse connection",
            "INCREMENT edge count"

        ]);

        graph.addEdge(

            source,

            destination,

            weight

        );

        highlightLine(4);

        const key = renderer.edgeKey(

            source,

            destination

        );

        renderGraph(null, key);

        renderer.highlightVertex(
            source,
            "selected"
        );

        renderer.highlightVertex(
            destination,
            "neighbor"
        );

        const arrow = graph.directed ? "→" : "↔";

        const message =

            `${source} ${arrow} ${destination}` +

            (graph.weighted ? ` | Weight ${weight}` : "");

        updateStatus(`Edge added: ${message}`);

        addHistory(`Add Edge: ${message}`);

        showNotification("Edge added.");

    }


    // =====================================
    // DELETE EDGE
    // =====================================

    async function removeEdge() {

        const source = sourceInput.value;

        const destination = destinationInput.value;

        if (!graph.hasEdge(source, destination)) {

            showNotification(
                "Edge does not exist.",
                "error"
            );

            return;

        }

        await execute(async () => {

            displayPseudocode([

                "REMOVE_EDGE(source, destination)",
                "FIND edge",
                "REMOVE destination from source",
                "IF undirected REMOVE reverse edge",
                "DECREMENT edge count"

            ]);

            highlightLine(1);

            renderer.highlightEdge(

                source,

                destination,

                "removing"

            );

            updateStatus(
                `Removing edge between ${source} and ${destination}.`
            );

            await delay(700);

            graph.removeEdge(

                source,

                destination

            );

            highlightLine(4);

            renderGraph();

            graphInfo.textContent =
                "Select a vertex or edge.";

            addHistory(
                `Delete Edge(${source}, ${destination})`
            );

            updateStatus("Edge removed successfully.");

            showNotification("Edge deleted.");

        });

    }


    // =====================================
    // UPDATE WEIGHT
    // =====================================

    function updateWeight() {

        if (!graph.weighted) {

            showNotification(
                "This graph is unweighted.",
                "info"
            );

            return;

        }

        const source = sourceInput.value;

        const destination = destinationInput.value;

        const weight = readWeight();

        if (weight === null) return;

        if (!graph.hasEdge(source, destination)) {

            showNotification(
                "Edge does not exist.",
                "error"
            );

            return;

        }

        const oldWeight = graph.getWeight(

            source,

            destination

        );

        displayPseudocode([

            "UPDATE_WEIGHT(source, destination, weight)",
            "FIND existing edge",
            "SET new weight",
            "IF undirected UPDATE reverse weight"

        ]);

        graph.updateWeight(

            source,

            destination,

            weight

        );

        highlightLine(graph.directed ? 2 : 3);

        renderGraph();

        handleEdgeClick(source, destination);

        updateStatus(
            `Edge weight updated from ${oldWeight} to ${weight}.`
        );

        addHistory(
            `Update Weight: ${oldWeight} → ${weight}`
        );

        showNotification("Edge weight updated.");

    }


    // =====================================
    // VERTEX INFORMATION
    // =====================================

    function showVertexInfo(id) {

        if (!graph.hasVertex(id)) return;

        renderer.clearHighlights();

        renderer.highlightVertex(
            id,
            "selected"
        );

        const neighbors = graph.getNeighbors(id);

        for (const neighbor of neighbors) {

            renderer.highlightVertex(
                neighbor,
                "neighbor"
            );

            renderer.highlightEdge(

                id,

                neighbor,

                "selected"

            );

        }

        const incoming = graph.getVertices().filter(

            (source) => graph.hasEdge(source, id)

        );

        graphInfo.innerHTML = `

            <strong>Selected Vertex:</strong>
            ${id}

            <br>

            <strong>Degree:</strong>
            ${graph.degree(id)}

            <br>

            <strong>
                ${graph.directed ? "Outgoing Neighbors" : "Neighbors"}:
            </strong>

            ${neighbors.join(", ") || "None"}

            ${
                graph.directed
                ? `

                    <br>

                    <strong>Incoming Neighbors:</strong>
                    ${incoming.join(", ") || "None"}

                    <br>

                    <strong>In-degree:</strong>
                    ${graph.inDegree(id)}

                    <br>

                    <strong>Out-degree:</strong>
                    ${graph.outDegree(id)}

                `
                : ""
            }

        `;

        vertexInput.value = id;

        sourceInput.value = id;

        updateStatus(
            `Vertex ${id} selected. Degree: ${graph.degree(id)}.`
        );

    }


    // =====================================
    // SEARCH VERTEX
    // =====================================

    function searchVertex() {

        const id = readVertex();

        if (id === null) return;

        displayPseudocode([

            "SEARCH_VERTEX(id)",
            "IF vertices contains id",
            "    RETURN TRUE",
            "RETURN FALSE"

        ]);

        if (graph.hasVertex(id)) {

            highlightLine(2);

            showVertexInfo(id);

            showNotification("Vertex found.");

            addHistory(
                `Search Vertex(${id}) → Found`
            );

        } else {

            highlightLine(3);

            renderer.clearHighlights();

            updateStatus(
                `Vertex ${id} does not exist.`
            );

            showNotification(
                "Vertex not found.",
                "error"
            );

            addHistory(
                `Search Vertex(${id}) → Not Found`
            );

        }

    }


    // =====================================
    // SEARCH EDGE
    // =====================================

    function searchEdge() {

        const source = sourceInput.value;

        const destination = destinationInput.value;

        displayPseudocode([

            "SEARCH_EDGE(source, destination)",
            "GET neighbors of source",
            "IF destination exists RETURN TRUE",
            "RETURN FALSE"

        ]);

        if (graph.hasEdge(source, destination)) {

            highlightLine(2);

            handleEdgeClick(source, destination);

            showNotification("Edge found.");

            addHistory(
                `Search Edge(${source}, ${destination}) → true`
            );

        } else {

            highlightLine(3);

            renderer.clearHighlights();

            updateStatus("Edge does not exist.");

            showNotification(
                "Edge not found.",
                "error"
            );

            addHistory(
                `Search Edge(${source}, ${destination}) → false`
            );

        }

    }


    // =====================================
    // VERTEX DEGREE
    // =====================================

    function showDegree() {

        const id = readVertex();

        if (id === null) return;

        if (!graph.hasVertex(id)) {

            showNotification(
                "Vertex not found.",
                "error"
            );

            return;

        }

        displayPseudocode(

            graph.directed

                ? [

                    "DEGREE(vertex)",
                    "incoming = COUNT incoming edges",
                    "outgoing = COUNT outgoing edges",
                    "RETURN incoming + outgoing"

                ]

                : [

                    "DEGREE(vertex)",
                    "RETURN adjacencyList[vertex].size"

                ]

        );

        highlightLine(graph.directed ? 3 : 1);

        showVertexInfo(id);

        output.textContent = graph.directed

            ? `In-degree: ${graph.inDegree(id)} | ` +
              `Out-degree: ${graph.outDegree(id)} | ` +
              `Total Degree: ${graph.degree(id)}`

            : `Degree(${id}) = ${graph.degree(id)}`;

        addHistory(
            `Degree(${id}) → ${graph.degree(id)}`
        );

    }


    // =====================================
    // CLICK VERTEX
    // =====================================

    function handleVertexClick(id) {

        if (operationRunning) return;

        if (mode === "edge") {

            if (selectedSource === null) {

                selectedSource = id;

                renderer.clearHighlights();

                renderer.highlightVertex(
                    id,
                    "selected"
                );

                sourceInput.value = id;

                instructions.textContent =
                    `Source ${id} selected. Choose a destination.`;

            } else {

                destinationInput.value = id;

                addEdge(
                    selectedSource,
                    id
                );

                selectedSource = null;

                instructions.textContent =
                    "Select a source vertex, then a destination.";

            }

            return;

        }

        showVertexInfo(id);

    }


    // =====================================
    // CLICK EDGE
    // =====================================

    function handleEdgeClick(source, destination) {

        if (operationRunning) return;

        renderer.clearHighlights();

        renderer.highlightVertex(
            source,
            "selected"
        );

        renderer.highlightVertex(
            destination,
            "neighbor"
        );

        renderer.highlightEdge(

            source,

            destination,

            "selected"

        );

        sourceInput.value = source;

        destinationInput.value = destination;

        const weight = graph.getWeight(

            source,

            destination

        );

        if (graph.weighted) {

            weightInput.value = weight;

        }

        graphInfo.innerHTML = `

            <strong>Source:</strong>
            ${source}

            <br>

            <strong>Destination:</strong>
            ${destination}

            <br>

            <strong>Direction:</strong>
            ${graph.directed ? "Directed" : "Undirected"}

            <br>

            <strong>Weight:</strong>
            ${graph.weighted ? weight : "Unweighted"}

        `;


        // Highlight Matrix Entry

        matrixContainer.querySelectorAll("td")
            .forEach((cell) => {

                const matches =

                    cell.dataset.source === source &&

                    cell.dataset.destination === destination;

                const reverseMatches =

                    !graph.directed &&

                    cell.dataset.source === destination &&

                    cell.dataset.destination === source;

                cell.classList.toggle(

                    "highlighted",

                    matches || reverseMatches

                );

            });

        updateStatus(
            `Selected edge ${source} to ${destination}.`
        );

    }


    // =====================================
    // CLICK EMPTY CANVAS
    // =====================================

    function handleCanvasClick(x, y) {

        if (operationRunning) return;

        if (mode === "vertex") {

            const name = generateVertexName();

            if (name === null) {

                showNotification(
                    "No automatic vertex names available.",
                    "error"
                );

                return;

            }

            addVertex(name, x, y, false);

        } else {

            selectedSource = null;

            renderer.clearHighlights();

            if (mode === "edge") {

                instructions.textContent =
                    "Select a source vertex, then a destination.";

            }

        }

    }


    // =====================================
    // SAMPLE GRAPH
    // =====================================

    function sampleGraph() {

        if (operationRunning) return;

        graph.clear();

        setMode("select");

        const vertices = [

            ["A", -200, 0],

            ["B", -70, -130],

            ["C", -70, 130],

            ["D", 90, -100],

            ["E", 90, 100],

            ["F", 230, 0]

        ];

        const edges = [

            ["A", "B", 4],

            ["A", "C", 2],

            ["B", "C", 1],

            ["B", "D", 5],

            ["C", "D", 8],

            ["C", "E", 10],

            ["D", "E", 2],

            ["D", "F", 6],

            ["E", "F", 3]

        ];

        for (const [id, x, y] of vertices) {

            graph.addVertex(id, x, y);

        }

        for (
            const [source, destination, weight]
            of edges
        ) {

            graph.addEdge(

                source,

                destination,

                weight

            );

        }

        renderGraph();

        renderer.fitToScreen();

        graphInfo.textContent =
            "Sample graph loaded. Select a vertex or edge.";

        updateStatus(
            "Sample graph created with 6 vertices and 9 edges."
        );

        addHistory("Load Sample Graph");

        showNotification("Sample graph generated.");

    }


    // =====================================
    // RANDOM GRAPH
    // =====================================

    function randomGraph() {

        if (operationRunning) return;

        graph.clear();

        setMode("select");

        const count =
            Math.floor(Math.random() * 4) + 5;

        const names = [];

        for (let i = 0; i < count; i++) {

            const id =
                String.fromCharCode(65 + i);

            graph.addVertex(id);

            names.push(id);

        }


        // Connect all vertices through a base path

        for (let i = 1; i < count; i++) {

            const weight =
                Math.floor(Math.random() * 20) + 1;

            graph.addEdge(

                names[i - 1],

                names[i],

                weight

            );

        }


        // Add extra random edges

        for (let i = 0; i < count; i++) {

            for (let j = 0; j < count; j++) {

                if (i === j) continue;

                if (!graph.directed && j < i) {

                    continue;

                }

                if (Math.random() < 0.18) {

                    const weight =
                        Math.floor(Math.random() * 20) + 1;

                    graph.addEdge(

                        names[i],

                        names[j],

                        weight

                    );

                }

            }

        }

        renderGraph();

        renderer.circularLayout();

        graphInfo.textContent =
            "Random graph generated.";

        updateStatus(

            `Generated ${graph.vertices.size} vertices ` +

            `and ${graph.edgeCount} edges.`

        );

        addHistory("Generate Random Graph");

        showNotification("Random graph generated.");

    }


    // =====================================
    // RESET HIGHLIGHTS
    // =====================================

    function resetColors() {

        if (operationRunning) return;

        renderer.clearHighlights();

        selectedSource = null;

        matrixContainer.querySelectorAll(
            ".highlighted"
        ).forEach((cell) => {

            cell.classList.remove("highlighted");

        });

        graphInfo.textContent =
            "Select a vertex or edge.";

        setMode("select");

        updateStatus("Graph highlights cleared.");

    }


    // =====================================
    // CLEAR GRAPH
    // =====================================

    function clearGraph() {

        if (operationRunning) return;

        graph.clear();

        setMode("select");

        renderGraph();

        renderer.fitToScreen();

        vertexInput.value = "";

        weightInput.value = "1";

        graphInfo.textContent =
            "Select a vertex or edge.";


        displayPseudocode([

            "CLEAR_GRAPH()",
            "CLEAR vertices",
            "CLEAR adjacency list",
            "edgeCount = 0"

        ]);

        highlightLine(3);

        updateStatus("Graph cleared.");

        addHistory("Clear Graph");

        showNotification("Graph cleared.");

    }


    // =====================================
    // COMMON EXECUTION CONTROLLER
    // =====================================

    async function execute(operation) {

        if (operationRunning) return;

        lockControls();

        renderer.clearHighlights();

        const extraControls = document.querySelectorAll(

            "#controls select, " +

            "#graphSelectMode, " +

            "#graphVertexMode, " +

            "#graphEdgeMode"

        );

        extraControls.forEach((element) => {

            element.disabled = true;

        });

        try {

            await operation();

        } finally {

            unlockControls();

            extraControls.forEach((element) => {

                element.disabled = false;

            });

            weightInput.disabled = !graph.weighted;

            document.getElementById(
                "graphUpdateWeight"
            ).disabled = !graph.weighted;

        }

    }


    // =====================================
    // SHARED GRAPH APPLICATION
    // =====================================

    window.GraphApp = {

        getGraph() {

            return graph;

        },

        renderer,

        execute,

        renderGraph,

        resetColors,

        updateStatistics,

        setMode,

        output,

        algorithmPanel:
            document.getElementById(
                "graphAlgorithmPanel"
            ),

        algorithmControls:
            document.getElementById(
                "graphAlgorithmControls"
            )

    };


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("graphCreate")
        .addEventListener("click", createGraph);


    // Interaction Modes

    document.getElementById("graphSelectMode")
        .addEventListener("click", () => {

            setMode("select");

        });

    document.getElementById("graphVertexMode")
        .addEventListener("click", () => {

            setMode("vertex");

        });

    document.getElementById("graphEdgeMode")
        .addEventListener("click", () => {

            setMode("edge");

        });


    // Vertex Operations

    document.getElementById("graphAddVertex")
        .addEventListener("click", addVertexFromInput);

    document.getElementById("graphRemoveVertex")
        .addEventListener("click", removeVertex);

    document.getElementById("graphSearchVertex")
        .addEventListener("click", searchVertex);

    document.getElementById("graphDegree")
        .addEventListener("click", showDegree);


    // Edge Operations

    document.getElementById("graphAddEdge")
        .addEventListener("click", () => {

            addEdge(

                sourceInput.value,

                destinationInput.value

            );

        });

    document.getElementById("graphRemoveEdge")
        .addEventListener("click", removeEdge);

    document.getElementById("graphUpdateWeight")
        .addEventListener("click", updateWeight);

    document.getElementById("graphSearchEdge")
        .addEventListener("click", searchEdge);


    // Utilities

    document.getElementById("graphCircular")
        .addEventListener("click", () => {

            renderer.circularLayout();

            updateStatus(
                "Circular layout applied."
            );

        });

    document.getElementById("graphRandom")
        .addEventListener("click", randomGraph);

    document.getElementById("graphExample")
        .addEventListener("click", sampleGraph);

    document.getElementById("graphReset")
        .addEventListener("click", resetColors);

    document.getElementById("graphClear")
        .addEventListener("click", clearGraph);


    // Zoom Controls

    document.getElementById("graphZoomIn")
        .addEventListener("click", () => {

            renderer.zoom(1.2);

        });

    document.getElementById("graphZoomOut")
        .addEventListener("click", () => {

            renderer.zoom(0.8);

        });

    document.getElementById("graphFit")
        .addEventListener("click", () => {

            renderer.fitToScreen();

        });


    // Keyboard Support

    vertexInput.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Enter" &&
                !operationRunning
            ) {

                addVertexFromInput();

            }

        }
    );


    // Responsive Canvas

    const resizeObserver = new ResizeObserver(() => {

        renderer.fitToScreen();

    });

    resizeObserver.observe(renderer.svg);


    // =====================================
    // INITIAL RENDERING
    // =====================================

    renderGraph();

renderer.fitToScreen();

setMode("select");

initializeGraphTraversal(window.GraphApp);

updateStatus(
    "Graph Editor initialized. Create a graph or run a traversal algorithm."
);

}