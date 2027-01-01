// =========================================
// AVL NODE
// =========================================

class AVLNode extends TreeNode {

    constructor(data) {

        super(data);

        this.nodeHeight = 0;

    }

}


// =========================================
// AVL TREE MODEL
// =========================================

class AVLModel extends TreeModel {

    constructor() {

        super(true);

        this.rotationCount = 0;

    }


    // =====================================
    // GET STORED HEIGHT
    // =====================================

    getHeight(node) {

        return node === null
            ? -1
            : node.nodeHeight;

    }


    // =====================================
    // UPDATE HEIGHT
    // =====================================

    updateHeight(node) {

        if (!node) return;

        node.nodeHeight = 1 + Math.max(

            this.getHeight(node.left),

            this.getHeight(node.right)

        );

    }


    // =====================================
    // BALANCE FACTOR
    // =====================================

    getBalanceFactor(node) {

        if (!node) return 0;

        return (

            this.getHeight(node.left) -

            this.getHeight(node.right)

        );

    }


    // =====================================
    // RIGHT ROTATION
    // =====================================

    rotateRight(node) {

        const newRoot = node.left;

        const transferSubtree = newRoot.right;

        newRoot.right = node;

        node.left = transferSubtree;

        this.updateHeight(node);

        this.updateHeight(newRoot);

        this.rotationCount++;

        return newRoot;

    }


    // =====================================
    // LEFT ROTATION
    // =====================================

    rotateLeft(node) {

        const newRoot = node.right;

        const transferSubtree = newRoot.left;

        newRoot.left = node;

        node.right = transferSubtree;

        this.updateHeight(node);

        this.updateHeight(newRoot);

        this.rotationCount++;

        return newRoot;

    }


    // =====================================
    // ANIMATED ROTATION STEPS
    // =====================================

    *rotationSteps(parent, property, direction, type) {

        const oldRoot = parent[property];

        const pivot = direction === "left"
            ? oldRoot.right
            : oldRoot.left;

        yield {

            action: "beforeRotation",

            type,

            direction,

            node: oldRoot,

            pivot

        };

        if (direction === "left") {

            parent[property] = this.rotateLeft(oldRoot);

        } else {

            parent[property] = this.rotateRight(oldRoot);

        }

        yield {

            action: "afterRotation",

            type,

            direction,

            oldRoot,

            node: parent[property]

        };

    }


    // =====================================
    // REBALANCE SUBTREE
    // =====================================

    *rebalance(parent, property) {

        const node = parent[property];

        if (!node) return;

        this.updateHeight(node);

        const balance =
            this.getBalanceFactor(node);

        yield {

            action: "checkBalance",

            node,

            balance,

            leftHeight: this.getHeight(node.left),

            rightHeight: this.getHeight(node.right)

        };


        // =================================
        // LEFT HEAVY
        // =================================

        if (balance > 1) {

            const leftBalance =
                this.getBalanceFactor(node.left);


            // LL Case

            if (leftBalance >= 0) {

                yield* this.rotationSteps(

                    parent,

                    property,

                    "right",

                    "LL"

                );

            } else {

                // LR Case

                yield* this.rotationSteps(

                    node,

                    "left",

                    "left",

                    "LR"

                );

                yield* this.rotationSteps(

                    parent,

                    property,

                    "right",

                    "LR"

                );

            }

        }


        // =================================
        // RIGHT HEAVY
        // =================================

        else if (balance < -1) {

            const rightBalance =
                this.getBalanceFactor(node.right);


            // RR Case

            if (rightBalance <= 0) {

                yield* this.rotationSteps(

                    parent,

                    property,

                    "left",

                    "RR"

                );

            } else {

                // RL Case

                yield* this.rotationSteps(

                    node,

                    "right",

                    "right",

                    "RL"

                );

                yield* this.rotationSteps(

                    parent,

                    property,

                    "left",

                    "RL"

                );

            }

        }

    }


    // =====================================
    // INSERTION GENERATOR
    // =====================================

    *insertSteps(value) {

        return yield* this.insertRecursive(

            this,

            "root",

            value

        );

    }


    *insertRecursive(parent, property, value) {

        const node = parent[property];


        // Empty Position

        if (node === null) {

            const newNode = new AVLNode(value);

            parent[property] = newNode;

            this.size++;

            yield {

                action: "insert",

                node: newNode

            };

            return true;

        }


        // Compare Value

        yield {

            action: "compare",

            node,

            value

        };


        // Duplicate Value

        if (value === node.data) {

            yield {

                action: "duplicate",

                node

            };

            return false;

        }


        // Recursive Insertion

        let inserted;

        if (value < node.data) {

            inserted = yield* this.insertRecursive(

                node,

                "left",

                value

            );

        } else {

            inserted = yield* this.insertRecursive(

                node,

                "right",

                value

            );

        }


        // Check Ancestors

        if (inserted) {

            yield* this.rebalance(parent, property);

        }

        return inserted;

    }


    // =====================================
    // DELETION GENERATOR
    // =====================================

    *deleteSteps(value) {

        return yield* this.deleteRecursive(

            this,

            "root",

            value

        );

    }


    *deleteRecursive(parent, property, value) {

        const node = parent[property];

        if (node === null) {

            return false;

        }

        yield {

            action: "compare",

            node,

            value

        };

        let deleted = false;


        // Search Left

        if (value < node.data) {

            deleted = yield* this.deleteRecursive(

                node,

                "left",

                value

            );

        }


        // Search Right

        else if (value > node.data) {

            deleted = yield* this.deleteRecursive(

                node,

                "right",

                value

            );

        }


        // Node Found

        else {

            yield {

                action: "target",

                node

            };


            // Zero or One Child

            if (!node.left || !node.right) {

                yield {

                    action: "remove",

                    node

                };

                parent[property] =
                    node.left || node.right;

                this.size--;

                yield {

                    action: "removed"

                };

                return true;

            }


            // Two Children

            let successor = node.right;

            while (successor.left !== null) {

                yield {

                    action: "successorSearch",

                    node: successor

                };

                successor = successor.left;

            }

            yield {

                action: "successor",

                node: successor,

                target: node

            };

            const successorValue = successor.data;

            node.data = successorValue;

            yield {

                action: "replace",

                node

            };

            deleted = yield* this.deleteRecursive(

                node,

                "right",

                successorValue

            );

        }


        // Balance After Deletion

        if (deleted && parent[property]) {

            yield* this.rebalance(parent, property);

        }

        return deleted;

    }


    // =====================================
    // STANDARD INSERT METHOD
    // =====================================

    insert(value) {

        const steps = this.insertSteps(value);

        let result = steps.next();

        while (!result.done) {

            result = steps.next();

        }

        return result.value;

    }


    // =====================================
    // STANDARD DELETE METHOD
    // =====================================

    delete(value) {

        const steps = this.deleteSteps(value);

        let result = steps.next();

        while (!result.done) {

            result = steps.next();

        }

        return result.value;

    }


    // =====================================
    // VALIDATE AVL TREE
    // =====================================

    validateAVL() {

        function validate(node, minimum, maximum) {

            if (node === null) {

                return {

                    valid: true,

                    height: -1

                };

            }

            if (
                node.data <= minimum ||
                node.data >= maximum
            ) {

                return {

                    valid: false,

                    height: 0

                };

            }

            const left = validate(

                node.left,

                minimum,

                node.data

            );

            const right = validate(

                node.right,

                node.data,

                maximum

            );

            const actualHeight = 1 + Math.max(

                left.height,

                right.height

            );

            const balanced =
                Math.abs(left.height - right.height) <= 1;

            return {

                valid:

                    left.valid &&

                    right.valid &&

                    balanced &&

                    node.nodeHeight === actualHeight,

                height: actualHeight

            };

        }

        return validate(

            this.root,

            -Infinity,

            Infinity

        ).valid;

    }


    // =====================================
    // CLEAR AVL TREE
    // =====================================

    clear() {

        super.clear();

        this.rotationCount = 0;

    }

}