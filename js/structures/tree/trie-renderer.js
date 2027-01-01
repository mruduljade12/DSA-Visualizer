class TrieRenderer extends TreeRenderer {

    constructor(svgId, onNodeClick) {

        super(svgId, onNodeClick);

        this.horizontalGap = 85;

        this.verticalGap = 100;

        this.radius = 23;

    }


    // =====================================
    // CALCULATE NODE POSITIONS
    // =====================================

    calculatePositions(root) {

        this.positions.clear();

        let leafCounter = 0;

        let maximumDepth = 0;

        const calculate = (node, depth) => {

            maximumDepth = Math.max(
                maximumDepth,
                depth
            );

            const characters =
                [...node.children.keys()].sort();

            let x;

            const y =
                60 + depth * this.verticalGap;


            // Leaf Node

            if (characters.length === 0) {

                x = 50 +
                    leafCounter * this.horizontalGap;

                leafCounter++;

            } else {

                // Internal Node

                const childPositions = [];

                for (const character of characters) {

                    const child =
                        node.children.get(character);

                    const childX = calculate(

                        child,

                        depth + 1

                    );

                    childPositions.push(childX);

                }

                const first = childPositions[0];

                const last =
                    childPositions[childPositions.length - 1];

                x = (first + last) / 2;

            }

            this.positions.set(node.id, {

                x,

                y,

                depth

            });

            return x;

        };

        calculate(root, 0);

        this.treeWidth = Math.max(

            100,

            (leafCounter - 1) *
            this.horizontalGap + 100

        );

        this.treeHeight =
            maximumDepth * this.verticalGap + 120;

    }


    // =====================================
    // RENDER TRIE
    // =====================================

    render(root, newNodeId = null) {

        this.viewport.replaceChildren();

        this.nodeElements.clear();

        this.edgeElements.clear();

        this.calculatePositions(root);

        this.drawTrieEdges(root, newNodeId);

        this.drawTrieNodes(root, root, newNodeId);

    }


    // =====================================
    // DRAW CONNECTIONS
    // =====================================

    drawTrieEdges(node, newNodeId) {

        const parentPosition =
            this.positions.get(node.id);

        const characters =
            [...node.children.keys()].sort();

        for (const character of characters) {

            const child =
                node.children.get(character);

            const childPosition =
                this.positions.get(child.id);

            const line = this.createSVG("line", {

                x1: parentPosition.x,

                y1: parentPosition.y,

                x2: childPosition.x,

                y2: childPosition.y,

                class: "trie-edge",

                pathLength: 1

            });

            if (child.id === newNodeId) {

                line.classList.add("new-edge");

            }

            this.viewport.appendChild(line);

            this.edgeElements.set(child.id, line);

            this.drawTrieEdges(child, newNodeId);

        }

    }


    // =====================================
    // DRAW NODES
    // =====================================

    drawTrieNodes(node, root, newNodeId) {

        const position =
            this.positions.get(node.id);

        const group = this.createSVG("g", {

            class: "trie-node",

            transform:
                `translate(${position.x}, ${position.y})`,

            tabindex: 0,

            role: "button",

            "aria-label":

                node === root

                    ? "Trie root"

                    : `Character ${node.character}` +
                      `${node.isEndOfWord ? ", end of word" : ""}`

        });


        // Root Node

        if (node === root) {

            group.classList.add("root");

        }


        // End of Word

        if (node.isEndOfWord) {

            group.classList.add("end-word");

        }


        // New Node Animation

        if (node.id === newNodeId) {

            group.classList.add("new-node");

        }


        // Main Circle

        const circle = this.createSVG("circle", {

            cx: 0,

            cy: 0,

            r: this.radius

        });


        // Character Label

        const text = this.createSVG("text", {

            x: 0,

            y: 1,

            "text-anchor": "middle",

            "dominant-baseline": "middle"

        });

        text.textContent =
            node === root ? "ROOT" : node.character;

        group.appendChild(circle);

        group.appendChild(text);


        // End of Word Marker

        if (node.isEndOfWord) {

            const marker = this.createSVG("circle", {

                cx: 17,

                cy: -17,

                r: 6,

                class: "trie-end-marker"

            });

            group.appendChild(marker);

        }


        // Node Click

        group.addEventListener("click", () => {

            if (!operationRunning) {

                this.onNodeClick(node);

            }

        });


        // Keyboard Selection

        group.addEventListener("keydown", (event) => {

            if (
                (event.key === "Enter" ||
                 event.key === " ") &&
                !operationRunning
            ) {

                event.preventDefault();

                this.onNodeClick(node);

            }

        });


        this.viewport.appendChild(group);

        this.nodeElements.set(node.id, group);


        // Draw Children

        const characters =
            [...node.children.keys()].sort();

        for (const character of characters) {

            this.drawTrieNodes(

                node.children.get(character),

                root,

                newNodeId

            );

        }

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

            "removing"

        );

        element.classList.add(state);

        const edge =
            this.edgeElements.get(node.id);

        if (edge) {

            edge.classList.remove(

                "active",

                "visited",

                "found",

                "removing"

            );

            edge.classList.add(state);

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

                "removing"

            );

        });

        this.edgeElements.forEach((edge) => {

            edge.classList.remove(

                "active",

                "visited",

                "found",

                "removing"

            );

        });

    }

}