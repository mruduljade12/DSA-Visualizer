class TreeRenderer {

    constructor(svgId, onNodeClick) {

        this.svg = document.getElementById(svgId);

        this.namespace =
            "http://www.w3.org/2000/svg";

        this.onNodeClick = onNodeClick;

        this.scale = 1;

        this.translateX = 0;

        this.translateY = 0;

        this.positions = new Map();

        this.nodeElements = new Map();

        this.edgeElements = new Map();

        this.dragging = false;

        this.treeWidth = 0;

        this.treeHeight = 0;

        this.horizontalGap = 78;

        this.verticalGap = 100;

        this.radius = 25;

        this.viewport = this.createSVG("g");

        this.svg.appendChild(this.viewport);

        this.initializeEvents();

    }


    // =====================================
    // CREATE SVG ELEMENT
    // =====================================

    createSVG(tag, attributes = {}) {

        const element =
            document.createElementNS(
                this.namespace,
                tag
            );

        for (const [key, value] of Object.entries(attributes)) {

            element.setAttribute(key, value);

        }

        return element;

    }


    // =====================================
    // CALCULATE NODE POSITIONS
    // =====================================

    calculatePositions(root) {

        this.positions.clear();

        let counter = 0;

        let maximumDepth = 0;

        const calculate = (node, depth) => {

            if (!node) return;

            calculate(node.left, depth + 1);

            const x =
                counter * this.horizontalGap + 45;

            const y =
                depth * this.verticalGap + 70;

            this.positions.set(node.id, {

                x,

                y,

                depth

            });

            counter++;

            maximumDepth = Math.max(
                maximumDepth,
                depth
            );

            calculate(node.right, depth + 1);

        };

        calculate(root, 0);

        this.treeWidth = Math.max(

            90,

            (counter - 1) * this.horizontalGap + 90

        );

        this.treeHeight =
            maximumDepth * this.verticalGap + 120;

    }


    // =====================================
    // DRAW TREE
    // =====================================

    render(root, animate = false) {

        this.viewport.replaceChildren();

        this.nodeElements.clear();

        this.edgeElements.clear();

        if (!root) {

            this.positions.clear();

            this.treeWidth = 0;

            this.treeHeight = 0;

            this.scale = 1;

            this.translateX = 0;

            this.translateY = 0;

            this.updateTransform();

            const message = this.createSVG("text", {

                x: "50%",

                y: "50%",

                "text-anchor": "middle",

                class: "tree-empty-message"

            });

            message.textContent = "Tree is Empty";

            this.viewport.appendChild(message);

            return;

        }

        this.calculatePositions(root);

        this.drawEdges(root, animate);

        this.drawNodes(root, root, animate);

    }


    // =====================================
    // DRAW EDGES
    // =====================================

    drawEdges(node, animate) {

        if (!node) return;

        const parent =
            this.positions.get(node.id);

        const children = [

            {
                node: node.left,
                label: "L"
            },

            {
                node: node.right,
                label: "R"
            }

        ];

        children.forEach((child) => {

            if (!child.node) return;

            const position =
                this.positions.get(child.node.id);

            const line = this.createSVG("line", {

                x1: parent.x,

                y1: parent.y,

                x2: position.x,

                y2: position.y,

                class: "tree-edge",

                pathLength: 1

            });

            if (animate) {

                line.classList.add("new-edge");

            }

            this.viewport.appendChild(line);

            this.edgeElements.set(
                child.node.id,
                line
            );


            // Left and Right Labels

            const label = this.createSVG("text", {

                x:
                    (parent.x + position.x) / 2 +
                    (child.label === "L" ? -10 : 10),

                y:
                    (parent.y + position.y) / 2,

                "text-anchor": "middle",

                class: "tree-side-label"

            });

            label.textContent = child.label;

            this.viewport.appendChild(label);

            this.drawEdges(child.node, animate);

        });

    }


    // =====================================
    // DRAW NODES
    // =====================================

    drawNodes(node, root, animate) {

        if (!node) return;

        const position =
            this.positions.get(node.id);

        const group = this.createSVG("g", {

            class: "tree-node",

            transform:
                `translate(${position.x}, ${position.y})`,

            tabindex: 0,

            role: "button",

            "aria-label": `Node ${node.data}`

        });

        if (animate) {

            group.classList.add("new-node");

        }

        const circle = this.createSVG("circle", {

            cx: 0,

            cy: 0,

            r: this.radius,

            class: "tree-node-circle"

        });

        const text = this.createSVG("text", {

            x: 0,

            y: 1,

            "text-anchor": "middle",

            "dominant-baseline": "middle",

            class: "tree-node-text"

        });

        text.textContent = node.data;

        group.appendChild(circle);

        group.appendChild(text);


        // Root Label

        if (node === root) {

            const label = this.createSVG("text", {

                x: 0,

                y: -38,

                "text-anchor": "middle",

                class: "tree-root-label"

            });

            label.textContent = "ROOT";

            group.appendChild(label);

        }


        // Node Selection

        group.addEventListener("click", () => {

            if (!operationRunning) {

                this.onNodeClick(node);

            }

        });

        group.addEventListener("keydown", (event) => {

            if (
                (event.key === "Enter" || event.key === " ") &&
                !operationRunning
            ) {

                event.preventDefault();

                this.onNodeClick(node);

            }

        });

        this.viewport.appendChild(group);

        this.nodeElements.set(node.id, group);

        this.drawNodes(node.left, root, animate);

        this.drawNodes(node.right, root, animate);

    }


    // =====================================
    // HIGHLIGHT NODE
    // =====================================

    highlight(node, state = "active") {

        if (!node) return;

        const element =
            this.nodeElements.get(node.id);

        if (!element) return;

        element.classList.remove(

            "active",

            "visited",

            "found",

            "leaf",

            "parent",

            "child",

            "removing"

        );

        element.classList.add(state);

        const edge =
            this.edgeElements.get(node.id);

        if (edge) {

            edge.classList.remove(
                "active-edge",
                "visited-edge"
            );

            edge.classList.add(

                state === "active"
                    ? "active-edge"
                    : "visited-edge"

            );

        }

    }


    // =====================================
    // CLEAR HIGHLIGHTS
    // =====================================

    clearHighlights() {

        this.nodeElements.forEach((element) => {

            element.classList.remove(

                "active",

                "visited",

                "found",

                "leaf",

                "parent",

                "child",

                "removing"

            );

        });

        this.edgeElements.forEach((edge) => {

            edge.classList.remove(
                "active-edge",
                "visited-edge"
            );

        });

    }


    // =====================================
    // UPDATE VIEWPORT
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
            document.getElementById("treeZoomValue");

        if (zoomValue) {

            zoomValue.textContent =
                `${Math.round(this.scale * 100)}%`;

        }

    }


    // =====================================
    // FIT TREE TO SCREEN
    // =====================================

    fitToScreen() {

        if (this.treeWidth === 0) return;

        const width = this.svg.clientWidth;

        const height = this.svg.clientHeight;

        if (width === 0 || height === 0) return;

        const scaleX =
            Math.max(1, width - 30) / this.treeWidth;

        const scaleY =
            Math.max(1, height - 30) / this.treeHeight;

        this.scale = Math.min(
            scaleX,
            scaleY,
            1.2
        );

        this.translateX =
            (width - this.treeWidth * this.scale) / 2;

        this.translateY =
            (height - this.treeHeight * this.scale) / 2;

        this.updateTransform();

    }


    // =====================================
    // ZOOM
    // =====================================

    zoom(factor) {

        if (this.treeWidth === 0) return;

        const newScale = Math.max(

            0.05,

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
    // CANVAS DRAGGING
    // =====================================

    initializeEvents() {

        let startX = 0;

        let startY = 0;

        this.svg.addEventListener(
            "pointerdown",
            (event) => {

                if (event.target.closest(".tree-node")) {

                    return;

                }

                if (!this.treeWidth) return;

                this.dragging = true;

                startX = event.clientX - this.translateX;

                startY = event.clientY - this.translateY;

                this.svg.setPointerCapture(
                    event.pointerId
                );

                this.svg.classList.add("dragging");

            }
        );


        this.svg.addEventListener(
            "pointermove",
            (event) => {

                if (!this.dragging) return;

                this.translateX =
                    event.clientX - startX;

                this.translateY =
                    event.clientY - startY;

                this.updateTransform();

            }
        );


        const stopDragging = () => {

            this.dragging = false;

            this.svg.classList.remove("dragging");

        };


        this.svg.addEventListener(
            "pointerup",
            stopDragging
        );

        this.svg.addEventListener(
            "pointercancel",
            stopDragging
        );

        this.svg.addEventListener(
            "lostpointercapture",
            stopDragging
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