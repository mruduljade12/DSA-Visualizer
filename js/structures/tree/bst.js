function initializeBST() {

    initializeTreeModule({

        title: "Binary Search Tree",

        isBST: true,

        description:
            "An ordered binary tree supporting efficient searching, insertion and deletion.",

        explanation: `

            <strong>Binary Search Tree</strong>

            <br><br>

            A BST maintains an ordering property
            at every node.

            <br><br>

            <strong>Left Subtree</strong>

            <br>

            Contains values smaller than
            the current node.

            <br><br>

            <strong>Right Subtree</strong>

            <br>

            Contains values greater than
            the current node.

            <br><br>

            <strong>Searching</strong>

            <br>

            Compare the search value with
            the current node and move left or right.

            <br><br>

            <strong>Deletion Cases</strong>

            <br><br>

            1. Node with no children.

            <br>

            2. Node with one child.

            <br>

            3. Node with two children.

            <br><br>

            For two children, the inorder successor
            replaces the deleted value.

            <br><br>

            <strong>Important Property</strong>

            <br>

            Inorder traversal produces values
            in ascending order.

            <br><br>

            h represents tree height and n
            represents the number of nodes.

        `,

        complexity: [

            {
                name: "Insert",
                time: "O(h)",
                space: "O(1)"
            },

            {
                name: "Delete",
                time: "O(h)",
                space: "O(h)"
            },

            {
                name: "Search",
                time: "O(h)",
                space: "O(1)*"
            },

            {
                name: "Minimum",
                time: "O(h)",
                space: "O(1)"
            },

            {
                name: "Maximum",
                time: "O(h)",
                space: "O(1)"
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
                name: "Height",
                time: "O(n)",
                space: "O(h)"
            },

            {
                name: "Validate BST",
                time: "O(n)",
                space: "O(h)"
            }

        ]

    });

}