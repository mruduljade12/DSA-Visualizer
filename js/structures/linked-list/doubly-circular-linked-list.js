function initializeDoublyCircularLinkedList() {

    initializeLinkedListModule({

        title: "Circular Doubly Linked List",

        description:
            "A circular linked list with bidirectional node connections.",

        doubly: true,

        circular: true,

        explanation: `

            <strong>Circular Doubly Linked List</strong>

            <br><br>

            Each node contains PREV, DATA and NEXT.

            <br><br>

            The first and last nodes are
            connected in both directions.

            <br><br>

            <strong>Forward Connection</strong>

            <br>

            TAIL.next = HEAD

            <br><br>

            <strong>Backward Connection</strong>

            <br>

            HEAD.prev = TAIL

            <br><br>

            A non-empty list has no NULL
            NEXT or PREV references.

            <br><br>

            Forward and backward traversal
            are both supported.

            <br><br>

            <strong>Applications</strong>

            <br><br>

            Circular image galleries

            <br>

            Repeating music playlists

            <br>

            Circular navigation systems

        `

    });

}