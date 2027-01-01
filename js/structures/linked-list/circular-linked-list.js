function initializeCircularLinkedList() {

    initializeLinkedListModule({

        title: "Circular Singly Linked List",

        description:
            "A linked list where the last node points back to the first node.",

        doubly: false,

        circular: true,

        explanation: `

            <strong>Circular Singly Linked List</strong>

            <br><br>

            Every node contains DATA and NEXT.

            <br><br>

            The last node stores a reference
            to the first node.

            <br><br>

            <strong>Connection</strong>

            <br>

            TAIL.next = HEAD

            <br><br>

            A non-empty circular linked list
            has no NULL NEXT reference.

            <br><br>

            Traversal must stop after visiting
            all nodes once.

            <br><br>

            <strong>Applications</strong>

            <br><br>

            Round-robin scheduling

            <br>

            Repeating playlists

            <br>

            Multiplayer turn management

        `

    });

}