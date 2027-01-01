function initializeBinaryTree() {

    initializeTreeModule({

        title: "Binary Tree",

        isBST: false,

        description:
            "A hierarchical data structure where each node has at most two children.",

        explanation: `

            <strong>Binary Tree</strong>

            <br><br>

            Each node can have a maximum of
            two children.

            <br><br>

            <strong>Root</strong>

            <br>

            The topmost node of the tree.

            <br><br>

            <strong>Parent</strong>

            <br>

            A node having one or more children.

            <br><br>

            <strong>Leaf</strong>

            <br>

            A node with no children.

            <br><br>

            <strong>Height</strong>

            <br>

            The maximum number of edges from
            the root to a leaf.

            <br><br>

            <strong>Depth</strong>

            <br>

            The number of edges from the root
            to a specified node.

            <br><br>

            <strong>Insertion</strong>

            <br>

            This implementation fills available
            child positions in level order.

            <br><br>

            <strong>Deletion</strong>

            <br>

            The target value is replaced by the
            deepest rightmost node's value.

        `,

        complexity: [

            {
                name: "Insert",
                time: "O(n)",
                space: "O(n)"
            },

            {
                name: "Delete",
                time: "O(n)",
                space: "O(n)"
            },

            {
                name: "Search",
                time: "O(n)",
                space: "O(n)"
            },

            {
                name: "Inorder",
                time: "O(n)",
                space: "O(h)"
            },

            {
                name: "Preorder",
                time: "O(n)",
                space: "O(h)"
            },

            {
                name: "Postorder",
                time: "O(n)",
                space: "O(h)"
            },

            {
                name: "Level Order",
                time: "O(n)",
                space: "O(n)"
            },

            {
                name: "Height",
                time: "O(n)",
                space: "O(h)"
            },

            {
                name: "Minimum",
                time: "O(n)",
                space: "O(n)"
            },

            {
                name: "Maximum",
                time: "O(n)",
                space: "O(n)"
            },

            {
                name: "Mirror",
                time: "O(n)",
                space: "O(h)"
            }

        ]

    });

}