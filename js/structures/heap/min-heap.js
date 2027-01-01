function initializeMinHeap() {

    initializeHeapModule({

        title: "Min Heap",

        type: "min",

        description:
            "A complete binary tree where every parent is less than or equal to its children.",

        explanation: `

            <strong>Min Heap</strong>

            <br><br>

            A Min Heap is a complete binary tree
            that stores the smallest element
            at the root.

            <br><br>

            <strong>Heap Property</strong>

            <br>

            Parent ≤ Left Child

            <br>

            Parent ≤ Right Child

            <br><br>

            <strong>Insertion</strong>

            <br>

            Insert the element at the end of
            the array and perform Heapify Up.

            <br><br>

            <strong>Extraction</strong>

            <br>

            Remove the minimum element,
            replace it with the last element
            and perform Heapify Down.

            <br><br>

            <strong>Array Relationships</strong>

            <br><br>

            Parent = floor((i - 1) / 2)

            <br>

            Left Child = 2i + 1

            <br>

            Right Child = 2i + 2

            <br><br>

            <strong>Applications</strong>

            <br><br>

            Priority queues

            <br>

            Dijkstra's algorithm

            <br>

            Prim's algorithm

            <br>

            Task scheduling

            <br>

            Finding the smallest elements

        `

    });

}