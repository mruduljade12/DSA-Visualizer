function initializeMaxHeap() {

    initializeHeapModule({

        title: "Max Heap",

        type: "max",

        description:
            "A complete binary tree where every parent is greater than or equal to its children.",

        explanation: `

            <strong>Max Heap</strong>

            <br><br>

            A Max Heap is a complete binary tree
            that stores the largest element
            at the root.

            <br><br>

            <strong>Heap Property</strong>

            <br>

            Parent ≥ Left Child

            <br>

            Parent ≥ Right Child

            <br><br>

            <strong>Insertion</strong>

            <br>

            Insert the new element at the end
            of the array and perform Heapify Up.

            <br><br>

            <strong>Extraction</strong>

            <br>

            Remove the maximum element,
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

            Maximum priority queues

            <br>

            Heap Sort

            <br>

            Finding the largest elements

            <br>

            Job scheduling

            <br>

            Top-K problems

        `

    });

}