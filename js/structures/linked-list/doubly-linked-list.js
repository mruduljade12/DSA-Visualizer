function initializeDoublyLinkedList() {

    initializeLinkedListModule({

        title: "Doubly Linked List",

        description:
            "A linked list supporting forward and backward traversal.",

        doubly: true,

        circular: false,

        explanation: `

            <strong>Doubly Linked List</strong>

            <br><br>

            Each node contains three fields.

            <br><br>

            <strong>PREV</strong>

            <br>

            Stores a reference to the previous node.

            <br><br>

            <strong>DATA</strong>

            <br>

            Stores the actual value.

            <br><br>

            <strong>NEXT</strong>

            <br>

            Stores a reference to the next node.

            <br><br>

            HEAD.prev is NULL.

            <br>

            TAIL.next is NULL.

            <br><br>

            Purple arrows represent NEXT references.

            <br><br>

            Green arrows represent PREV references.

            <br><br>

            Traversal is possible in both directions.

        `

    });

}