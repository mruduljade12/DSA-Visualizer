class TreeNode {

    static nextId = 1;

    constructor(data) {

        this.id = TreeNode.nextId++;

        this.data = data;

        this.left = null;

        this.right = null;

    }

    isLeaf() {

        return (
            this.left === null &&
            this.right === null
        );

    }

}