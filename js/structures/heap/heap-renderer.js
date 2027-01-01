class HeapRenderer extends TreeRenderer {

    constructor(svgId, arrayId, onSelect) {

        super(svgId, (node) => {

            onSelect(node.index);

        });

        this.arrayContainer =
            document.getElementById(arrayId);

        this.arrayElements = new Map();

        this.onSelect = onSelect;

        this.horizontalGap = 82;

        this.verticalGap = 115;

    }


    // =====================================
    // CONVERT ARRAY TO TREE
    // =====================================

    createTree(array, index = 0) {

        if (index >= array.length) {

            return null;

        }

        return {

            id: index,

            index,

            data: array[index],

            left: this.createTree(

                array,

                2 * index + 1

            ),

            right: this.createTree(

                array,

                2 * index + 2

            )

        };

    }


    // =====================================
    // COMPLETE BINARY TREE POSITIONS
    // =====================================

    calculatePositions(root) {

        this.positions.clear();

        let maximumDepth = 0;

        const calculateDepth = (node, depth) => {

            if (!node) return;

            maximumDepth = Math.max(
                maximumDepth,
                depth
            );

            calculateDepth(node.left, depth + 1);

            calculateDepth(node.right, depth + 1);

        };

        calculateDepth(root, 0);

        const bottomPositions =
            Math.pow(2, maximumDepth);

        this.treeWidth = Math.max(

            120,

            bottomPositions * this.horizontalGap

        );

        this.treeHeight =
            maximumDepth * this.verticalGap + 145;


        const positionNode = (

            node,

            depth,

            leftBoundary,

            rightBoundary

        ) => {

            if (!node) return;

            const x =
                (leftBoundary + rightBoundary) / 2;

            const y =
                65 + depth * this.verticalGap;

            this.positions.set(node.id, {

                x,

                y,

                depth

            });

            positionNode(

                node.left,

                depth + 1,

                leftBoundary,

                x

            );

            positionNode(

                node.right,

                depth + 1,

                x,

                rightBoundary

            );

        };

        positionNode(

            root,

            0,

            0,

            this.treeWidth

        );

    }


    // =====================================
    // RENDER ARRAY
    // =====================================

    renderArray(array) {

        this.arrayContainer.innerHTML = "";

        this.arrayElements.clear();

        if (array.length === 0) {

            this.arrayContainer.innerHTML = `

                <p class="empty-message">
                    Heap array is empty.
                </p>

            `;

            return;

        }

        array.forEach((value, index) => {

            const cell = document.createElement("button");

            cell.className = "heap-array-cell";

            cell.type = "button";

            cell.setAttribute(

                "aria-label",

                `Index ${index}, value ${value}`

            );

            if (index === 0) {

                cell.classList.add("heap-root");

            }

            const valueElement =
                document.createElement("div");

            valueElement.className = "heap-array-value";

            valueElement.textContent = value;

            const indexElement =
                document.createElement("div");

            indexElement.className = "heap-array-index";

            indexElement.textContent = `[${index}]`;

            cell.appendChild(valueElement);

            cell.appendChild(indexElement);

            cell.addEventListener("click", () => {

                if (!operationRunning) {

                    this.onSelect(index);

                }

            });

            this.arrayContainer.appendChild(cell);

            this.arrayElements.set(index, cell);

        });

    }


    // =====================================
    // RENDER BOTH REPRESENTATIONS
    // =====================================

    renderHeap(array, animate = false) {

        this.renderArray(array);

        const root = this.createTree(array);

        super.render(root, animate);

        this.nodeElements.forEach((element, index) => {

            if (index === 0) {

                element.classList.add("heap-root");

            }

            const label = this.createSVG("text", {

                x: 0,

                y: 43,

                "text-anchor": "middle",

                class: "heap-node-index"

            });

            label.textContent = `[${index}]`;

            element.appendChild(label);

        });

        this.fitToScreen();

    }


    // =====================================
    // HIGHLIGHT ELEMENT
    // =====================================

    highlightIndex(index, state = "heap-active") {

        const treeNode =
            this.nodeElements.get(index);

        const arrayCell =
            this.arrayElements.get(index);

        const states = [

            "heap-active",

            "heap-parent",

            "heap-child",

            "heap-found",

            "heap-invalid",

            "heap-visited"

        ];

        if (treeNode) {

            treeNode.classList.remove(...states);

            treeNode.classList.add(state);

        }

        if (arrayCell) {

            arrayCell.classList.remove(...states);

            arrayCell.classList.add(state);

        }

        const edge = this.edgeElements.get(index);

        if (edge) {

            edge.classList.remove(
                "active-edge",
                "visited-edge"
            );

            edge.classList.add(

                state === "heap-found"

                    ? "visited-edge"

                    : "active-edge"

            );

        }

    }


    // =====================================
    // CLEAR HIGHLIGHTS
    // =====================================

    clearHighlights() {

        super.clearHighlights();

        const states = [

            "heap-active",

            "heap-parent",

            "heap-child",

            "heap-found",

            "heap-invalid",

            "heap-visited"

        ];

        this.nodeElements.forEach((element) => {

            element.classList.remove(...states);

        });

        this.arrayElements.forEach((element) => {

            element.classList.remove(...states);

        });

    }


    // =====================================
    // ANIMATE ARRAY SWAP
    // =====================================

    async animateArraySwap(first, second) {

        const firstCell =
            this.arrayElements.get(first);

        const secondCell =
            this.arrayElements.get(second);

        if (!firstCell || !secondCell) return;

        const firstValue =
            firstCell.querySelector(".heap-array-value");

        const secondValue =
            secondCell.querySelector(".heap-array-value");

        const firstRect =
            firstValue.getBoundingClientRect();

        const secondRect =
            secondValue.getBoundingClientRect();

        const dx = secondRect.left - firstRect.left;

        const dy = secondRect.top - firstRect.top;

        const duration = 650 / animationSpeed;


        const firstAnimation = firstValue.animate(

            [

                {
                    transform: "translate(0, 0)"
                },

                {
                    transform:
                        `translate(${dx / 2}px, ${dy / 2 - 25}px)`
                },

                {
                    transform:
                        `translate(${dx}px, ${dy}px)`
                }

            ],

            {
                duration,
                easing: "ease-in-out",
                fill: "forwards"
            }

        );


        const secondAnimation = secondValue.animate(

            [

                {
                    transform: "translate(0, 0)"
                },

                {
                    transform:
                        `translate(${-dx / 2}px, ${-dy / 2 + 25}px)`
                },

                {
                    transform:
                        `translate(${-dx}px, ${-dy}px)`
                }

            ],

            {
                duration,
                easing: "ease-in-out",
                fill: "forwards"
            }

        );

        await Promise.all([

            firstAnimation.finished,

            secondAnimation.finished

        ]);

    }


    // =====================================
    // ANIMATE TREE SWAP
    // =====================================

    async animateTreeSwap(first, second) {

        const firstNode =
            this.nodeElements.get(first);

        const secondNode =
            this.nodeElements.get(second);

        const firstPosition =
            this.positions.get(first);

        const secondPosition =
            this.positions.get(second);

        if (
            !firstNode ||
            !secondNode ||
            !firstPosition ||
            !secondPosition
        ) {

            return;

        }

        const dx =
            secondPosition.x - firstPosition.x;

        const dy =
            secondPosition.y - firstPosition.y;

        const duration = 650 / animationSpeed;

        const animations = [];


        // Only move node circles and values.
        // Index labels remain fixed.

        const moveParts = (node, x, y, offset) => {

            const parts = node.querySelectorAll(

                ".tree-node-circle, .tree-node-text"

            );

            parts.forEach((part) => {

                const animation = part.animate(

                    [

                        {
                            transform: "translate(0, 0)"
                        },

                        {
                            transform:
                                `translate(${x / 2 + offset}px, ${y / 2}px)`
                        },

                        {
                            transform:
                                `translate(${x}px, ${y}px)`
                        }

                    ],

                    {

                        duration,

                        easing: "ease-in-out",

                        fill: "forwards"

                    }

                );

                animations.push(animation.finished);

            });

        };

        moveParts(firstNode, dx, dy, -25);

        moveParts(secondNode, -dx, -dy, 25);

        await Promise.all(animations);

    }


    // =====================================
    // SYNCHRONIZED SWAP
    // =====================================

    async animateSwap(first, second) {

        if (

            window.matchMedia(

                "(prefers-reduced-motion: reduce)"

            ).matches

        ) {

            return;

        }

        await Promise.all([

            this.animateArraySwap(first, second),

            this.animateTreeSwap(first, second)

        ]);

    }

}