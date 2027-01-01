class GraphRenderer {

    constructor(svgId, callbacks = {}) {

        this.svg = document.getElementById(svgId);

        this.namespace =
            "http://www.w3.org/2000/svg";

        this.callbacks = callbacks;

        this.graph = null;

        this.mode = "select";

        this.radius = 24;

        this.scale = 1;

        this.translateX = 0;

        this.translateY = 0;

        this.vertexElements = new Map();

        this.edgeElements = new Map();

        this.dragState = null;

        this.initializeCanvas();

        this.initializeEvents();

    }


    // =====================================
    // CREATE SVG ELEMENT
    // =====================================

    createSVG(tag, attributes = {}) {

        const element = document.createElementNS(

            this.namespace,

            tag

        );

        for (
            const [key, value]
            of Object.entries(attributes)
        ) {

            element.setAttribute(key, value);

        }

        return element;

    }


    // =====================================
    // INITIALIZE CANVAS
    // =====================================

    initializeCanvas() {

        this.svg.innerHTML = `

            <defs>

                <marker id="graphArrow"
                        markerWidth="9"
                        markerHeight="9"
                        refX="8"
                        refY="4"
                        orient="auto"
                        markerUnits="userSpaceOnUse">

                    <path d="M0,0 L8,4 L0,8 Z"
                          fill="#94a3b8"/>

                </marker>

            </defs>

        `;

        this.viewport = this.createSVG("g");

        this.edgeLayer = this.createSVG("g");

        this.vertexLayer = this.createSVG("g");

        this.viewport.appendChild(this.edgeLayer);

        this.viewport.appendChild(this.vertexLayer);

        this.svg.appendChild(this.viewport);

        this.emptyMessage = this.createSVG("text", {

            x: "50%",

            y: "50%",

            "text-anchor": "middle",

            class: "graph-empty-message"

        });

        this.emptyMessage.textContent =
            "Add vertices to create a graph.";

        this.svg.appendChild(this.emptyMessage);

    }


    // =====================================
    // EDGE IDENTIFIER
    // =====================================

    edgeKey(source, destination) {

        if (this.graph.directed) {

            return JSON.stringify([
                source,
                destination
            ]);

        }

        return JSON.stringify(
            [source, destination].sort()
        );

    }


    // =====================================
    // SET INTERACTION MODE
    // =====================================

    setMode(mode) {

        this.mode = mode;

        this.svg.classList.remove(
            "add-mode",
            "edge-mode"
        );

        if (mode === "vertex") {

            this.svg.classList.add("add-mode");

        }

        if (mode === "edge") {

            this.svg.classList.add("edge-mode");

        }

    }


    // =====================================
    // RENDER GRAPH
    // =====================================

    render(graph, newVertex = null, newEdge = null) {

        this.graph = graph;

        this.edgeLayer.replaceChildren();

        this.vertexLayer.replaceChildren();

        this.vertexElements.clear();

        this.edgeElements.clear();

        this.emptyMessage.style.display =
            graph.isEmpty() ? "block" : "none";


        // Render Edges First

        for (const edge of graph.getEdges()) {

            const key = this.edgeKey(
                edge.source,
                edge.destination
            );

            this.drawEdge(

                edge,

                key === newEdge

            );

        }


        // Render Vertices

        for (const vertex of graph.vertices.values()) {

            this.drawVertex(

                vertex,

                vertex.id === newVertex

            );

        }

        this.updateTransform();

    }


    // =====================================
    // DRAW VERTEX
    // =====================================

    drawVertex(vertex, animate = false) {

        const group = this.createSVG("g", {

            class: "graph-vertex",

            transform:
                `translate(${vertex.x}, ${vertex.y})`,

            "data-vertex": vertex.id,

            tabindex: 0,

            role: "button",

            "aria-label": `Vertex ${vertex.id}`

        });

        if (animate) {

            group.classList.add("new-vertex");

        }

        const circle = this.createSVG("circle", {

            cx: 0,

            cy: 0,

            r: this.radius,

            class: "graph-vertex-circle"

        });

        const text = this.createSVG("text", {

            x: 0,

            y: 1,

            "text-anchor": "middle",

            "dominant-baseline": "middle",

            class: "graph-vertex-text"

        });

        text.textContent = vertex.id;

        group.appendChild(circle);

        group.appendChild(text);


        // Keyboard Selection

        group.addEventListener("keydown", (event) => {

            if (
                (event.key === "Enter" ||
                 event.key === " ") &&
                !operationRunning
            ) {

                event.preventDefault();

                this.callbacks.onVertexClick?.(
                    vertex.id
                );

            }

        });

        this.vertexLayer.appendChild(group);

        this.vertexElements.set(vertex.id, group);

    }


    // =====================================
    // CALCULATE EDGE GEOMETRY
    // =====================================

    getEdgeGeometry(source, destination) {

        const start = this.graph.getVertex(source);

        const end = this.graph.getVertex(destination);

        const dx = end.x - start.x;

        const dy = end.y - start.y;

        const distance = Math.hypot(dx, dy) || 1;

        const ux = dx / distance;

        const uy = dy / distance;

        const offset = this.radius + 3;

        const x1 = start.x + ux * offset;

        const y1 = start.y + uy * offset;

        const x2 = end.x - ux * offset;

        const y2 = end.y - uy * offset;


        // Opposite Directed Edges

        const curved =

            this.graph.directed &&

            this.graph.hasEdge(
                destination,
                source
            );

        if (curved) {

            const controlX =
                (x1 + x2) / 2 - uy * 48;

            const controlY =
                (y1 + y2) / 2 + ux * 48;

            return {

                path:
                    `M ${x1} ${y1} ` +
                    `Q ${controlX} ${controlY} ${x2} ${y2}`,

                labelX:
                    (x1 + 2 * controlX + x2) / 4,

                labelY:
                    (y1 + 2 * controlY + y2) / 4

            };

        }

        return {

            path: `M ${x1} ${y1} L ${x2} ${y2}`,

            labelX: (x1 + x2) / 2,

            labelY: (y1 + y2) / 2

        };

    }


    // =====================================
    // DRAW EDGE
    // =====================================

    drawEdge(edge, animate = false) {

        const {

            source,

            destination,

            weight

        } = edge;

        const geometry = this.getEdgeGeometry(

            source,

            destination

        );

        const group = this.createSVG("g", {

            "data-edge": "true"

        });

        const path = this.createSVG("path", {

            d: geometry.path,

            class: "graph-edge",

            pathLength: 1

        });

        if (this.graph.directed) {

            path.setAttribute(
                "marker-end",
                "url(#graphArrow)"
            );

        }

        if (animate) {

            path.classList.add("new-edge");

        }

        const hitArea = this.createSVG("path", {

            d: geometry.path,

            class: "graph-edge-hit"

        });

        group.appendChild(path);

        group.appendChild(hitArea);

        let background = null;

        let text = null;


        // Weight Label

        if (this.graph.weighted) {

            const width = Math.max(

                32,

                String(weight).length * 10 + 12

            );

            background = this.createSVG("rect", {

                x: geometry.labelX - width / 2,

                y: geometry.labelY - 12,

                width,

                height: 24,

                rx: 7,

                class: "graph-weight-background"

            });

            text = this.createSVG("text", {

                x: geometry.labelX,

                y: geometry.labelY + 1,

                "text-anchor": "middle",

                "dominant-baseline": "middle",

                class: "graph-weight-text"

            });

            text.textContent = weight;

            group.appendChild(background);

            group.appendChild(text);

        }


        group.addEventListener("click", (event) => {

            event.stopPropagation();

            if (operationRunning) return;

            this.callbacks.onEdgeClick?.(

                source,

                destination

            );

        });

        this.edgeLayer.appendChild(group);

        const key = this.edgeKey(

            source,

            destination

        );

        this.edgeElements.set(key, {

            group,

            path,

            hitArea,

            background,

            text,

            source,

            destination

        });

    }


    // =====================================
    // UPDATE CONNECTED EDGES
    // =====================================

    updateEdges(vertexId) {

        this.edgeElements.forEach((edge) => {

            if (
                edge.source !== vertexId &&
                edge.destination !== vertexId
            ) {

                return;

            }

            const geometry = this.getEdgeGeometry(

                edge.source,

                edge.destination

            );

            edge.path.setAttribute(
                "d",
                geometry.path
            );

            edge.hitArea.setAttribute(
                "d",
                geometry.path
            );

            if (edge.background && edge.text) {

                const width = Number(

                    edge.background.getAttribute(
                        "width"
                    )

                );

                edge.background.setAttribute(

                    "x",

                    geometry.labelX - width / 2

                );

                edge.background.setAttribute(

                    "y",

                    geometry.labelY - 12

                );

                edge.text.setAttribute(

                    "x",

                    geometry.labelX

                );

                edge.text.setAttribute(

                    "y",

                    geometry.labelY + 1

                );

            }

        });

    }


    // =====================================
    // HIGHLIGHT VERTEX
    // =====================================

    highlightVertex(id, state = "selected") {

        const element =
            this.vertexElements.get(id);

        if (!element) return;

        element.classList.remove(

            "selected",

            "neighbor",

            "visited",

            "processing",

            "queued",

            "removing"

        );

        element.classList.add(state);

    }


    // =====================================
    // HIGHLIGHT EDGE
    // =====================================

    highlightEdge(source, destination, state = "selected") {

        const key = this.edgeKey(

            source,

            destination

        );

        const edge = this.edgeElements.get(key);

        if (!edge) return;

        edge.path.classList.remove(

            "selected",

            "visited",

            "removing",

            "shortest-path"

        );

        edge.path.classList.add(state);

    }


    // =====================================
    // CLEAR HIGHLIGHTS
    // =====================================

    clearHighlights() {

        this.vertexElements.forEach((element) => {

            element.classList.remove(

                "selected",

                "neighbor",

                "visited",

                "processing",

                "queued",

                "removing"

            );

        });

        this.edgeElements.forEach((edge) => {

            edge.path.classList.remove(

                "selected",

                "visited",

                "removing",

                "shortest-path"

            );

        });

    }


    // =====================================
    // CIRCULAR LAYOUT
    // =====================================

    circularLayout() {

        if (!this.graph || this.graph.isEmpty()) {

            return;

        }

        const vertices =
            [...this.graph.vertices.values()];

        const count = vertices.length;

        const radius = Math.max(
            150,
            count * 18
        );

        vertices.forEach((vertex, index) => {

            const angle =

                2 * Math.PI * index / count -

                Math.PI / 2;

            vertex.x = count === 1
                ? 0
                : radius * Math.cos(angle);

            vertex.y = count === 1
                ? 0
                : radius * Math.sin(angle);

        });

        this.render(this.graph);

        this.fitToScreen();

    }


    // =====================================
    // SCREEN TO GRAPH COORDINATES
    // =====================================

    screenToGraph(clientX, clientY) {

        const rect = this.svg.getBoundingClientRect();

        return {

            x:
                (clientX - rect.left - this.translateX)
                / this.scale,

            y:
                (clientY - rect.top - this.translateY)
                / this.scale

        };

    }


    // =====================================
    // VIEWPORT TRANSFORM
    // =====================================

    updateTransform() {

        this.viewport.setAttribute(

            "transform",

            `translate(
                ${this.translateX},
                ${this.translateY}
            ) scale(${this.scale})`

        );

        const zoomValue =
            document.getElementById("graphZoomValue");

        if (zoomValue) {

            zoomValue.textContent =
                `${Math.round(this.scale * 100)}%`;

        }

    }


    // =====================================
    // FIT TO SCREEN
    // =====================================

    fitToScreen() {

        const width = this.svg.clientWidth;

        const height = this.svg.clientHeight;

        if (!width || !height) return;

        if (!this.graph || this.graph.isEmpty()) {

            this.scale = 1;

            this.translateX = width / 2;

            this.translateY = height / 2;

            this.updateTransform();

            return;

        }

        const vertices =
            [...this.graph.vertices.values()];

        const xs = vertices.map((v) => v.x);

        const ys = vertices.map((v) => v.y);

        const minX = Math.min(...xs) - 65;

        const maxX = Math.max(...xs) + 65;

        const minY = Math.min(...ys) - 65;

        const maxY = Math.max(...ys) + 65;

        this.scale = Math.min(

            width / (maxX - minX),

            height / (maxY - minY),

            1.3

        );

        this.translateX =

            width / 2 -

            ((minX + maxX) / 2) * this.scale;

        this.translateY =

            height / 2 -

            ((minY + maxY) / 2) * this.scale;

        this.updateTransform();

    }


    // =====================================
    // ZOOM
    // =====================================

    zoom(factor) {

        const newScale = Math.max(

            0.1,

            Math.min(4, this.scale * factor)

        );

        const centerX = this.svg.clientWidth / 2;

        const centerY = this.svg.clientHeight / 2;

        const ratio = newScale / this.scale;

        this.translateX =

            centerX -

            (centerX - this.translateX) * ratio;

        this.translateY =

            centerY -

            (centerY - this.translateY) * ratio;

        this.scale = newScale;

        this.updateTransform();

    }


    // =====================================
    // CHECK VERTEX OVERLAP
    // =====================================

    canPlace(x, y, ignoredId = null) {

        if (!this.graph) return true;

        for (const vertex of this.graph.vertices.values()) {

            if (vertex.id === ignoredId) continue;

            const distance = Math.hypot(

                vertex.x - x,

                vertex.y - y

            );

            if (distance < 65) {

                return false;

            }

        }

        return true;

    }


    // =====================================
    // INTERACTIVE CANVAS EVENTS
    // =====================================

    initializeEvents() {

        this.svg.addEventListener(
            "pointerdown",
            (event) => {

                if (
                    operationRunning ||
                    event.button !== 0 ||
                    this.dragState
                ) {

                    return;

                }

                const vertexElement =
                    event.target.closest("[data-vertex]");

                const edgeElement =
                    event.target.closest("[data-edge]");

                if (edgeElement) return;

                const point = this.screenToGraph(

                    event.clientX,

                    event.clientY

                );

                const vertexId = vertexElement

                    ? vertexElement.getAttribute("data-vertex")

                    : null;

                const vertex = vertexId !== null

                    ? this.graph.getVertex(vertexId)

                    : null;

                this.dragState = {

                    pointerId: event.pointerId,

                    vertexId,

                    startX: event.clientX,

                    startY: event.clientY,

                    originalX: this.translateX,

                    originalY: this.translateY,

                    offsetX: vertex ? point.x - vertex.x : 0,

                    offsetY: vertex ? point.y - vertex.y : 0,

                    moved: false

                };

                this.svg.setPointerCapture(
                    event.pointerId
                );

            }
        );


        // Pointer Movement

        this.svg.addEventListener(
            "pointermove",
            (event) => {

                const state = this.dragState;

                if (
                    !state ||
                    state.pointerId !== event.pointerId ||
                    operationRunning
                ) {

                    return;

                }

                const dx =
                    event.clientX - state.startX;

                const dy =
                    event.clientY - state.startY;

                if (Math.hypot(dx, dy) > 5) {

                    state.moved = true;

                }

                if (!state.moved) return;


                // Drag Vertex

                if (
                    state.vertexId !== null &&
                    this.mode === "select"
                ) {

                    const point = this.screenToGraph(

                        event.clientX,

                        event.clientY

                    );

                    const vertex = this.graph.getVertex(
                        state.vertexId
                    );

                    if (!vertex) return;

                    const x = point.x - state.offsetX;

                    const y = point.y - state.offsetY;

                    if (!this.canPlace(x, y, vertex.id)) {

                        return;

                    }

                    vertex.x = x;

                    vertex.y = y;

                    const element =
                        this.vertexElements.get(vertex.id);

                    element.setAttribute(

                        "transform",

                        `translate(${x}, ${y})`

                    );

                    this.updateEdges(vertex.id);

                }


                // Pan Canvas

                else if (
                    state.vertexId === null &&
                    this.mode === "select"
                ) {

                    this.svg.classList.add("dragging");

                    this.translateX =
                        state.originalX + dx;

                    this.translateY =
                        state.originalY + dy;

                    this.updateTransform();

                }

            }
        );


        // Pointer Release

        this.svg.addEventListener(
            "pointerup",
            (event) => {

                const state = this.dragState;

                if (
                    !state ||
                    state.pointerId !== event.pointerId
                ) {

                    return;

                }

                this.dragState = null;

                this.svg.classList.remove("dragging");

                if (state.moved || operationRunning) {

                    return;

                }

                if (state.vertexId !== null) {

                    this.callbacks.onVertexClick?.(
                        state.vertexId
                    );

                    return;

                }

                const point = this.screenToGraph(

                    event.clientX,

                    event.clientY

                );

                this.callbacks.onCanvasClick?.(

                    point.x,

                    point.y

                );

            }
        );


        // Cancel Dragging

        const cancelDrag = () => {

            this.dragState = null;

            this.svg.classList.remove("dragging");

        };

        this.svg.addEventListener(
            "pointercancel",
            cancelDrag
        );

        this.svg.addEventListener(
            "lostpointercapture",
            cancelDrag
        );


        // Mouse Wheel Zoom

        this.svg.addEventListener(

            "wheel",

            (event) => {

                if (!event.ctrlKey) return;

                event.preventDefault();

                this.zoom(
                    event.deltaY < 0 ? 1.1 : 0.9
                );

            },

            { passive: false }

        );

    }

}