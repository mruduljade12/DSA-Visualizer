function initializePriorityQueue() {

    initializeQueueModule({

        title: "Priority Queue",

        description:
            "Elements are removed according to their assigned priority.",

        priority: true,

        explanation: `

            <strong>Priority Queue</strong>

            <br><br>

            Every element has a value and an
            associated priority.

            <br><br>

            A smaller priority number represents
            a higher priority.

            <br><br>

            <strong>Example</strong>

            <br>

            10 with Priority 1

            <br>

            20 with Priority 3

            <br>

            30 with Priority 2

            <br><br>

            Removal order is 10, 30, 20.

            <br><br>

            Equal priorities follow FIFO order.

            <br><br>

            This implementation uses an ordered array.

        `,

        complexity: [

            {
                name: "Enqueue",
                time: "O(n)",
                space: "O(1)"
            },

            {
                name: "Dequeue",
                time: "O(n)",
                space: "O(1)"
            },

            {
                name: "Peek",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "IsFull",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "IsEmpty",
                time: "O(1)",
                space: "O(1)"
            }

        ],

        createModel(capacity) {

            const slots =
                new Array(capacity).fill(null);

            let size = 0;

            return {

                slots,

                front() {

                    return size === 0 ? -1 : 0;

                },

                rear() {

                    return size - 1;

                },

                size() {

                    return size;

                },

                isEmpty() {

                    return size === 0;

                },

                isFull() {

                    return size === capacity;

                },

                enqueue(item) {

                    if (this.isFull()) return -1;

                    let position = 0;

                    while (
                        position < size &&
                        slots[position].priority <= item.priority
                    ) {

                        position++;

                    }

                    for (
                        let i = size;
                        i > position;
                        i--
                    ) {

                        slots[i] = slots[i - 1];

                    }

                    slots[position] = item;

                    size++;

                    return position;

                },

                dequeue() {

                    if (this.isEmpty()) return null;

                    const item = slots[0];

                    for (let i = 0; i < size - 1; i++) {

                        slots[i] = slots[i + 1];

                    }

                    slots[size - 1] = null;

                    size--;

                    return item;

                },

                values() {

                    return slots.slice(0, size);

                }

            };

        },

        operations: [

            {
                label: "Enqueue",

                type: "insert",

                method: "enqueue",

                color: "btn-success",

                code: [

                    "ENQUEUE(value, priority)",
                    "IF size == capacity",
                    "    RETURN OVERFLOW",
                    "FIND insertion position by priority",
                    "SHIFT larger priorities right",
                    "Q[position] = (value, priority)",
                    "size = size + 1"

                ]
            },

            {
                label: "Dequeue",

                type: "remove",

                method: "dequeue",

                color: "btn-danger",

                code: [

                    "DEQUEUE()",
                    "IF size == 0",
                    "    RETURN UNDERFLOW",
                    "item = Q[0]",
                    "SHIFT remaining elements left",
                    "Q[size - 1] = EMPTY",
                    "size = size - 1",
                    "RETURN item"

                ]
            },

            {
                label: "Peek",

                type: "peek",

                method: "peek",

                color: "btn-warning"
            }

        ]

    });

}