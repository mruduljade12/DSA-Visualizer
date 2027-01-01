// =========================================
// RED-BLACK NODE
// =========================================

class RedBlackNode extends TreeNode {

    constructor(data, color = "RED") {

        super(data);

        this.color = color;

        this.parent = null;

    }

}


// =========================================
// RED-BLACK TREE MODEL
// =========================================

class RedBlackModel {

    constructor() {

        this.NIL = new RedBlackNode(null, "BLACK");

        this.NIL.left = this.NIL;

        this.NIL.right = this.NIL;

        this.NIL.parent = this.NIL;

        this.root = this.NIL;

        this.size = 0;

        this.rotationCount = 0;

        this.recolorCount = 0;

    }


    // =====================================
    // CHECK EMPTY
    // =====================================

    isEmpty() {

        return this.root === this.NIL;

    }


    // =====================================
    // GET UNCLE
    // =====================================

    getUncle(node) {

        if (
            node === this.NIL ||
            node.parent === this.NIL ||
            node.parent.parent === this.NIL
        ) {

            return this.NIL;

        }

        const parent = node.parent;

        const grandparent = parent.parent;

        return parent === grandparent.left
            ? grandparent.right
            : grandparent.left;

    }


    // =====================================
    // RECOLOR NODE
    // =====================================

    *recolor(node, color) {

        if (
            node === this.NIL ||
            node.color === color
        ) {

            return;

        }

        const oldColor = node.color;

        node.color = color;

        this.recolorCount++;

        yield {

            action: "recolor",

            node,

            oldColor,

            color

        };

    }


    // =====================================
    // LEFT ROTATION
    // =====================================

    rotateLeft(node) {

        const pivot = node.right;

        node.right = pivot.left;

        if (pivot.left !== this.NIL) {

            pivot.left.parent = node;

        }

        pivot.parent = node.parent;

        if (node.parent === this.NIL) {

            this.root = pivot;

        } else if (node === node.parent.left) {

            node.parent.left = pivot;

        } else {

            node.parent.right = pivot;

        }

        pivot.left = node;

        node.parent = pivot;

        this.rotationCount++;

        return pivot;

    }


    // =====================================
    // RIGHT ROTATION
    // =====================================

    rotateRight(node) {

        const pivot = node.left;

        node.left = pivot.right;

        if (pivot.right !== this.NIL) {

            pivot.right.parent = node;

        }

        pivot.parent = node.parent;

        if (node.parent === this.NIL) {

            this.root = pivot;

        } else if (node === node.parent.right) {

            node.parent.right = pivot;

        } else {

            node.parent.left = pivot;

        }

        pivot.right = node;

        node.parent = pivot;

        this.rotationCount++;

        return pivot;

    }


    // =====================================
    // ROTATION GENERATOR
    // =====================================

    *rotate(node, direction) {

        yield {

            action: "beforeRotation",

            node,

            direction

        };

        const pivot = direction === "LEFT"

            ? this.rotateLeft(node)

            : this.rotateRight(node);

        yield {

            action: "afterRotation",

            node,

            pivot,

            direction

        };

    }


    // =====================================
    // INSERTION
    // =====================================

    *insertSteps(value) {

        let parent = this.NIL;

        let current = this.root;

        while (current !== this.NIL) {

            yield {

                action: "compare",

                node: current,

                value

            };

            parent = current;

            if (value < current.data) {

                current = current.left;

            } else if (value > current.data) {

                current = current.right;

            } else {

                yield {

                    action: "duplicate",

                    node: current

                };

                return false;

            }

        }

        const node = new RedBlackNode(value);

        node.left = this.NIL;

        node.right = this.NIL;

        node.parent = parent;

        if (parent === this.NIL) {

            this.root = node;

        } else if (value < parent.data) {

            parent.left = node;

        } else {

            parent.right = node;

        }

        this.size++;

        yield {

            action: "insert",

            node

        };

        yield* this.fixInsertion(node);

        return true;

    }


    // =====================================
    // INSERTION FIX-UP
    // =====================================

    *fixInsertion(node) {

        while (node.parent.color === "RED") {

            const parent = node.parent;

            const grandparent = parent.parent;

            const uncle = this.getUncle(node);

            const parentIsLeft =
                parent === grandparent.left;

            yield {

                action: "violation",

                node,

                parent,

                grandparent,

                uncle

            };


            // Case 1: Red Uncle

            if (uncle.color === "RED") {

                yield {

                    action: "case",

                    message:
                        "Red uncle. Recolor parent and uncle black, then grandparent red."

                };

                yield* this.recolor(parent, "BLACK");

                yield* this.recolor(uncle, "BLACK");

                yield* this.recolor(
                    grandparent,
                    "RED"
                );

                node = grandparent;

            } else {

                // Case 2: Triangle

                if (
                    parentIsLeft &&
                    node === parent.right
                ) {

                    yield {

                        action: "case",

                        message:
                            "Left-right triangle. Rotate left at the parent."

                    };

                    node = parent;

                    yield* this.rotate(node, "LEFT");

                } else if (
                    !parentIsLeft &&
                    node === parent.left
                ) {

                    yield {

                        action: "case",

                        message:
                            "Right-left triangle. Rotate right at the parent."

                    };

                    node = parent;

                    yield* this.rotate(node, "RIGHT");

                }


                // Case 3: Straight Line

                yield {

                    action: "case",

                    message:
                        "Straight-line case. Recolor and rotate the grandparent."

                };

                yield* this.recolor(
                    node.parent,
                    "BLACK"
                );

                yield* this.recolor(
                    node.parent.parent,
                    "RED"
                );

                if (parentIsLeft) {

                    yield* this.rotate(
                        node.parent.parent,
                        "RIGHT"
                    );

                } else {

                    yield* this.rotate(
                        node.parent.parent,
                        "LEFT"
                    );

                }

            }

        }

        yield* this.recolor(this.root, "BLACK");

    }


    // =====================================
    // SEARCH
    // =====================================

    search(value) {

        const path = [];

        let current = this.root;

        while (current !== this.NIL) {

            path.push(current);

            if (value === current.data) {

                return {

                    node: current,

                    path

                };

            }

            current = value < current.data
                ? current.left
                : current.right;

        }

        return {

            node: null,

            path

        };

    }


    // =====================================
    // MINIMUM
    // =====================================

    minimum(node = this.root) {

        if (node === this.NIL) return this.NIL;

        while (node.left !== this.NIL) {

            node = node.left;

        }

        return node;

    }


    // =====================================
    // MAXIMUM
    // =====================================

    maximum(node = this.root) {

        if (node === this.NIL) return this.NIL;

        while (node.right !== this.NIL) {

            node = node.right;

        }

        return node;

    }


    // =====================================
    // TRANSPLANT SUBTREE
    // =====================================

    transplant(oldNode, newNode) {

        if (oldNode.parent === this.NIL) {

            this.root = newNode;

        } else if (
            oldNode === oldNode.parent.left
        ) {

            oldNode.parent.left = newNode;

        } else {

            oldNode.parent.right = newNode;

        }

        newNode.parent = oldNode.parent;

    }


    // =====================================
    // DELETE NODE
    // =====================================

    *deleteSteps(value) {

        const result = this.search(value);

        for (const node of result.path) {

            yield {

                action: "compare",

                node,

                value

            };

        }

        const target = result.node;

        if (!target) return false;

        yield {

            action: "target",

            node: target

        };

        let replacement = target;

        let originalColor = replacement.color;

        let child;


        // Case 1: No Left Child

        if (target.left === this.NIL) {

            child = target.right;

            this.transplant(target, target.right);

        }


        // Case 2: No Right Child

        else if (target.right === this.NIL) {

            child = target.left;

            this.transplant(target, target.left);

        }


        // Case 3: Two Children

        else {

            replacement = this.minimum(target.right);

            yield {

                action: "successor",

                node: replacement

            };

            originalColor = replacement.color;

            child = replacement.right;

            if (replacement.parent === target) {

                child.parent = replacement;

            } else {

                this.transplant(
                    replacement,
                    replacement.right
                );

                replacement.right = target.right;

                replacement.right.parent = replacement;

            }

            this.transplant(target, replacement);

            replacement.left = target.left;

            replacement.left.parent = replacement;

            if (replacement.color !== target.color) {

                yield* this.recolor(
                    replacement,
                    target.color
                );

            }

        }

        this.size--;

        yield {

            action: "removed",

            node: child,

            originalColor

        };


        // Black Node Deletion Fix

        if (originalColor === "BLACK") {

            yield* this.fixDeletion(child);

        }

        this.NIL.parent = this.NIL;

        return true;

    }


    // =====================================
    // DELETE FIX-UP
    // =====================================

    *fixDeletion(node) {

        while (
            node !== this.root &&
            node.color === "BLACK"
        ) {

            const isLeft =
                node === node.parent.left;

            let sibling = isLeft
                ? node.parent.right
                : node.parent.left;

            yield {

                action: "doubleBlack",

                node,

                parent: node.parent,

                sibling,

                isLeft

            };


            // Case 1: Red Sibling

            if (sibling.color === "RED") {

                yield {

                    action: "case",

                    message:
                        "Deletion case 1. Red sibling. Recolor and rotate the parent."

                };

                yield* this.recolor(
                    sibling,
                    "BLACK"
                );

                yield* this.recolor(
                    node.parent,
                    "RED"
                );

                yield* this.rotate(

                    node.parent,

                    isLeft ? "LEFT" : "RIGHT"

                );

                sibling = isLeft
                    ? node.parent.right
                    : node.parent.left;

            }


            // Case 2: Both Nephews Black

            if (
                sibling.left.color === "BLACK" &&
                sibling.right.color === "BLACK"
            ) {

                yield {

                    action: "case",

                    message:
                        "Deletion case 2. Both nephews are black. Move the extra black upward."

                };

                yield* this.recolor(
                    sibling,
                    "RED"
                );

                node = node.parent;

            } else {

                const farChild = isLeft
                    ? sibling.right
                    : sibling.left;


                // Case 3: Far Nephew Black

                if (farChild.color === "BLACK") {

                    yield {

                        action: "case",

                        message:
                            "Deletion case 3. Rotate the sibling to create a red far nephew."

                    };

                    const nearChild = isLeft
                        ? sibling.left
                        : sibling.right;

                    yield* this.recolor(
                        nearChild,
                        "BLACK"
                    );

                    yield* this.recolor(
                        sibling,
                        "RED"
                    );

                    yield* this.rotate(

                        sibling,

                        isLeft ? "RIGHT" : "LEFT"

                    );

                    sibling = isLeft
                        ? node.parent.right
                        : node.parent.left;

                }


                // Case 4: Far Nephew Red

                yield {

                    action: "case",

                    message:
                        "Deletion case 4. Recolor and rotate the parent to restore black height."

                };

                yield* this.recolor(

                    sibling,

                    node.parent.color

                );

                yield* this.recolor(
                    node.parent,
                    "BLACK"
                );

                const finalFarChild = isLeft
                    ? sibling.right
                    : sibling.left;

                yield* this.recolor(
                    finalFarChild,
                    "BLACK"
                );

                yield* this.rotate(

                    node.parent,

                    isLeft ? "LEFT" : "RIGHT"

                );

                node = this.root;

            }

        }

        yield* this.recolor(node, "BLACK");

    }


    // =====================================
    // STANDARD INSERT
    // =====================================

    insert(value) {

        const generator = this.insertSteps(value);

        let result = generator.next();

        while (!result.done) {

            result = generator.next();

        }

        return result.value;

    }


    // =====================================
    // STANDARD DELETE
    // =====================================

    delete(value) {

        const generator = this.deleteSteps(value);

        let result = generator.next();

        while (!result.done) {

            result = generator.next();

        }

        return result.value;

    }


    // =====================================
    // INORDER TRAVERSAL
    // =====================================

    inorder() {

        const result = [];

        const visit = (node) => {

            if (node === this.NIL) return;

            visit(node.left);

            result.push(node);

            visit(node.right);

        };

        visit(this.root);

        return result;

    }


    // =====================================
    // PREORDER TRAVERSAL
    // =====================================

    preorder() {

        const result = [];

        const visit = (node) => {

            if (node === this.NIL) return;

            result.push(node);

            visit(node.left);

            visit(node.right);

        };

        visit(this.root);

        return result;

    }


    // =====================================
    // POSTORDER TRAVERSAL
    // =====================================

    postorder() {

        const result = [];

        const visit = (node) => {

            if (node === this.NIL) return;

            visit(node.left);

            visit(node.right);

            result.push(node);

        };

        visit(this.root);

        return result;

    }


    // =====================================
    // LEVEL ORDER TRAVERSAL
    // =====================================

    levelOrder() {

        if (this.isEmpty()) return [];

        const result = [];

        const queue = [this.root];

        let front = 0;

        while (front < queue.length) {

            const node = queue[front++];

            result.push(node);

            if (node.left !== this.NIL) {

                queue.push(node.left);

            }

            if (node.right !== this.NIL) {

                queue.push(node.right);

            }

        }

        return result;

    }


    // =====================================
    // TREE HEIGHT
    // =====================================

    height(node = this.root) {

        if (node === this.NIL) return -1;

        return 1 + Math.max(

            this.height(node.left),

            this.height(node.right)

        );

    }


    // =====================================
    // BLACK HEIGHT
    // =====================================

    blackHeight(node = this.root) {

        if (node === this.NIL) return 0;

        const count = (current) => {

            if (current === this.NIL) return 1;

            const left = count(current.left);

            const right = count(current.right);

            if (
                left === -1 ||
                right === -1 ||
                left !== right
            ) {

                return -1;

            }

            return left + (
                current.color === "BLACK" ? 1 : 0
            );

        };

        const result = count(node);

        if (result === -1) return -1;

        return result - (
            node.color === "BLACK" ? 1 : 0
        );

    }


    // =====================================
    // VALIDATE RED-BLACK PROPERTIES
    // =====================================

    validateProperties() {

        const properties = {

            colors: true,

            rootBlack: this.root.color === "BLACK",

            nilBlack: this.NIL.color === "BLACK",

            noRedRed: true,

            equalBlackHeight: true,

            bstOrdering: true,

            parentLinks: this.root === this.NIL ||
                this.root.parent === this.NIL

        };

        const validate = (node, min, max) => {

            if (node === this.NIL) return 1;

            if (
                node.color !== "RED" &&
                node.color !== "BLACK"
            ) {

                properties.colors = false;

            }

            if (node.data <= min || node.data >= max) {

                properties.bstOrdering = false;

            }

            if (
                node.color === "RED" &&
                (
                    node.left.color === "RED" ||
                    node.right.color === "RED"
                )
            ) {

                properties.noRedRed = false;

            }

            if (
                (
                    node.left !== this.NIL &&
                    node.left.parent !== node
                ) ||
                (
                    node.right !== this.NIL &&
                    node.right.parent !== node
                )
            ) {

                properties.parentLinks = false;

            }

            const left = validate(

                node.left,

                min,

                node.data

            );

            const right = validate(

                node.right,

                node.data,

                max

            );

            if (left !== right) {

                properties.equalBlackHeight = false;

            }

            return left + (
                node.color === "BLACK" ? 1 : 0
            );

        };

        validate(
            this.root,
            -Infinity,
            Infinity
        );

        return properties;

    }


    validate() {

        return Object.values(
            this.validateProperties()
        ).every(Boolean);

    }


    // =====================================
    // CONVERT TO RENDERABLE TREE
    // =====================================

    getRenderTree(node = this.root) {

        if (node === this.NIL) return null;

        return {

            id: node.id,

            data: node.data,

            color: node.color,

            original: node,

            left: this.getRenderTree(node.left),

            right: this.getRenderTree(node.right)

        };

    }


    // =====================================
    // CLEAR TREE
    // =====================================

    clear() {

        this.root = this.NIL;

        this.NIL.parent = this.NIL;

        this.size = 0;

        this.rotationCount = 0;

        this.recolorCount = 0;

    }

}