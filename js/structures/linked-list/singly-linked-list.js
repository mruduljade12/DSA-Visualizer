function initializeSinglyLinkedList() {

    initializeLinkedListModule({

        title: "Singly Linked List",

        description:
            "A collection of nodes where each node points to the next node.",

        doubly: false,

        circular: false,

        explanation: `

            <strong>Singly Linked List</strong>

            <br><br>

            Each node contains two fields.

            <br><br>

            <strong>DATA</strong>

            <br>

            Stores the actual value.

            <br><br>

            <strong>NEXT</strong>

            <br>

            Stores a reference to the next node.

            <br><br>

            <strong>HEAD</strong>

            <br>

            Points to the first node.

            <br><br>

            <strong>TAIL</strong>

            <br>

            Points to the last node.

            <br><br>

            The NEXT reference of the last
            node is NULL.

            <br><br>

            Traversal is possible in the
            forward direction.

        `

    });

}