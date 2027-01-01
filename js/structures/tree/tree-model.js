class TreeModel {

    constructor(isBST = false) {

        this.root = null;

        this.size = 0;

        this.isBST = isBST;

    }


    // =====================================
    // CHECK EMPTY
    // =====================================

    isEmpty() {

        return this.root === null;

    }


    // =====================================
    // INSERT
    // =====================================

    insert(value) {

        if (this.isBST) {

            return this.insertBST(value);

        }

        return this.insertBinaryTree(value);

    }


    // =====================================
    // BINARY TREE INSERTION
    // =====================================

    insertBinaryTree(value) {

        const newNode = new TreeNode(value);

        if (this.root === null) {

            this.root = newNode;

            this.size++;

            return newNode;

        }

        const queue = [this.root];

        let front = 0;

        while (front < queue.length) {

            const current = queue[front++];

            if (current.left === null) {

                current.left = newNode;

                this.size++;

                return newNode;

            }

            queue.push(current.left);

            if (current.right === null) {

                current.right = newNode;

                this.size++;

                return newNode;

            }

            queue.push(current.right);

        }

    }


    // =====================================
    // BST INSERTION
    // =====================================

    insertBST(value) {

        if (this.root === null) {

            this.root = new TreeNode(value);

            this.size++;

            return this.root;

        }

        let current = this.root;

        while (current !== null) {

            if (value < current.data) {

                if (current.left === null) {

                    current.left = new TreeNode(value);

                    this.size++;

                    return current.left;

                }

                current = current.left;

            } else if (value > current.data) {

                if (current.right === null) {

                    current.right = new TreeNode(value);

                    this.size++;

                    return current.right;

                }

                current = current.right;

            } else {

                return null;

            }

        }

    }


    // =====================================
    // INSERTION PATH
    // =====================================

    insertionPath(value) {

        const path = [];

        if (this.isEmpty()) return path;

        if (this.isBST) {

            let current = this.root;

            while (current !== null) {

                path.push(current);

                if (value === current.data) break;

                current = value < current.data
                    ? current.left
                    : current.right;

            }

        } else {

            const queue = [this.root];

            let front = 0;

            while (front < queue.length) {

                const current = queue[front++];

                path.push(current);

                if (!current.left || !current.right) {

                    break;

                }

                queue.push(current.left);

                queue.push(current.right);

            }

        }

        return path;

    }


    // =====================================
    // SEARCH
    // =====================================

    search(value) {

        const path = [];

        if (this.isBST) {

            let current = this.root;

            while (current !== null) {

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

        } else {

            const queue = [];

            if (this.root) {

                queue.push(this.root);

            }

            let front = 0;

            while (front < queue.length) {

                const current = queue[front++];

                path.push(current);

                if (current.data === value) {

                    return {

                        node: current,

                        path

                    };

                }

                if (current.left) {

                    queue.push(current.left);

                }

                if (current.right) {

                    queue.push(current.right);

                }

            }

        }

        return {

            node: null,

            path

        };

    }


    // =====================================
    // DELETE
    // =====================================

    delete(value) {

        if (this.isEmpty()) return false;

        if (this.isBST) {

            return this.deleteBST(value);

        }

        return this.deleteBinaryTree(value);

    }


    // =====================================
    // BINARY TREE DELETION
    // =====================================

    deleteBinaryTree(value) {

        if (this.isEmpty()) return false;

        const queue = [

            {
                node: this.root,
                parent: null
            }

        ];

        let front = 0;

        let target = null;

        let deepest = null;

        let deepestParent = null;

        while (front < queue.length) {

            const current = queue[front++];

            deepest = current.node;

            deepestParent = current.parent;

            if (
                target === null &&
                current.node.data === value
            ) {

                target = current.node;

            }

            if (current.node.left) {

                queue.push({

                    node: current.node.left,

                    parent: current.node

                });

            }

            if (current.node.right) {

                queue.push({

                    node: current.node.right,

                    parent: current.node

                });

            }

        }

        if (!target) return false;

        target.data = deepest.data;

        if (deepestParent === null) {

            this.root = null;

        } else if (deepestParent.left === deepest) {

            deepestParent.left = null;

        } else {

            deepestParent.right = null;

        }

        this.size--;

        return true;

    }


    // =====================================
    // BST DELETION
    // =====================================

    deleteBST(value) {

        let deleted = false;

        function removeNode(node, target) {

            if (node === null) {

                return null;

            }

            if (target < node.data) {

                node.left = removeNode(
                    node.left,
                    target
                );

            } else if (target > node.data) {

                node.right = removeNode(
                    node.right,
                    target
                );

            } else {

                deleted = true;


                // No left child

                if (node.left === null) {

                    return node.right;

                }


                // No right child

                if (node.right === null) {

                    return node.left;

                }


                // Two children

                let successor = node.right;

                while (successor.left !== null) {

                    successor = successor.left;

                }

                node.data = successor.data;

                node.right = removeNode(
                    node.right,
                    successor.data
                );

            }

            return node;

        }

        this.root = removeNode(this.root, value);

        if (deleted) {

            this.size--;

        }

        return deleted;

    }


    // =====================================
    // INORDER TRAVERSAL
    // LEFT - ROOT - RIGHT
    // =====================================

    inorder() {

        const result = [];

        function traverse(node) {

            if (node === null) return;

            traverse(node.left);

            result.push(node);

            traverse(node.right);

        }

        traverse(this.root);

        return result;

    }


    // =====================================
    // PREORDER TRAVERSAL
    // ROOT - LEFT - RIGHT
    // =====================================

    preorder() {

        const result = [];

        function traverse(node) {

            if (node === null) return;

            result.push(node);

            traverse(node.left);

            traverse(node.right);

        }

        traverse(this.root);

        return result;

    }


    // =====================================
    // POSTORDER TRAVERSAL
    // LEFT - RIGHT - ROOT
    // =====================================

    postorder() {

        const result = [];

        function traverse(node) {

            if (node === null) return;

            traverse(node.left);

            traverse(node.right);

            result.push(node);

        }

        traverse(this.root);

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

            const current = queue[front++];

            result.push(current);

            if (current.left) {

                queue.push(current.left);

            }

            if (current.right) {

                queue.push(current.right);

            }

        }

        return result;

    }


    // =====================================
    // TREE HEIGHT
    // =====================================

    height(node = this.root) {

        if (node === null) return -1;

        return 1 + Math.max(

            this.height(node.left),

            this.height(node.right)

        );

    }


    // =====================================
    // NODE DEPTH
    // =====================================

    depth(target) {

        function findDepth(node, level) {

            if (node === null) return -1;

            if (node === target) return level;

            const leftDepth =
                findDepth(node.left, level + 1);

            if (leftDepth !== -1) {

                return leftDepth;

            }

            return findDepth(
                node.right,
                level + 1
            );

        }

        return findDepth(this.root, 0);

    }


    // =====================================
    // GET PARENT
    // =====================================

    getParent(target) {

        if (!target || target === this.root) {

            return null;

        }

        const nodes = this.levelOrder();

        for (const node of nodes) {

            if (
                node.left === target ||
                node.right === target
            ) {

                return node;

            }

        }

        return null;

    }


    // =====================================
    // COUNT NODES
    // =====================================

    countNodes() {

        return this.size;

    }


    // =====================================
    // LEAF NODES
    // =====================================

    getLeaves() {

        return this.preorder().filter(
            (node) => node.isLeaf()
        );

    }


    countLeaves() {

        return this.getLeaves().length;

    }


    // =====================================
    // MINIMUM VALUE
    // =====================================

    minimum() {

        if (this.isEmpty()) return null;

        if (this.isBST) {

            let current = this.root;

            while (current.left !== null) {

                current = current.left;

            }

            return current;

        }

        const nodes = this.preorder();

        return nodes.reduce((minimum, current) => {

            return current.data < minimum.data
                ? current
                : minimum;

        });

    }


    // =====================================
    // MAXIMUM VALUE
    // =====================================

    maximum() {

        if (this.isEmpty()) return null;

        if (this.isBST) {

            let current = this.root;

            while (current.right !== null) {

                current = current.right;

            }

            return current;

        }

        const nodes = this.preorder();

        return nodes.reduce((maximum, current) => {

            return current.data > maximum.data
                ? current
                : maximum;

        });

    }


    // =====================================
    // MIRROR BINARY TREE
    // =====================================

    mirror() {

        if (this.isBST) return false;

        function mirrorNode(node) {

            if (node === null) return;

            const temp = node.left;

            node.left = node.right;

            node.right = temp;

            mirrorNode(node.left);

            mirrorNode(node.right);

        }

        mirrorNode(this.root);

        return true;

    }


    // =====================================
    // VALIDATE BST
    // =====================================

    validateBST() {

        function validate(node, minimum, maximum) {

            if (node === null) return true;

            if (
                node.data <= minimum ||
                node.data >= maximum
            ) {

                return false;

            }

            return (

                validate(
                    node.left,
                    minimum,
                    node.data
                ) &&

                validate(
                    node.right,
                    node.data,
                    maximum
                )

            );

        }

        return validate(
            this.root,
            -Infinity,
            Infinity
        );

    }


    // =====================================
    // CLEAR TREE
    // =====================================

    clear() {

        this.root = null;

        this.size = 0;

    }

}