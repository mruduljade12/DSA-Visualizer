function initializeCircularQueue() {

    initializeQueueModule({

        title: "Circular Queue",

        description:
            "A FIFO queue where the last position connects to the first.",

        circular: true,

        explanation: `

            <strong>Circular Queue</strong>

            <br><br>

            A circular queue reuses released
            memory positions through wraparound.

            <br><br>

            <strong>Rear Movement</strong>

            <br>

            REAR = (REAR + 1) % capacity

            <br><br>

            <strong>Front Movement</strong>

            <br>

            FRONT = (FRONT + 1) % capacity

            <br><br>

            <strong>Full Condition</strong>

            <br>

            size == capacity

            <br><br>

            <strong>Empty Condition</strong>

            <br>

            size == 0

            <br><br>

            The circular arrangement represents
            logical pointer movement.

        `,

        complexity: [

            {
                name: "Enqueue",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "Dequeue",
                time: "O(1)",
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

            let front = -1;

            let rear = -1;

            let size = 0;

            return {

                slots,

                front() {

                    return front;

                },

                rear() {

                    return rear;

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

                enqueue(value) {

                    if (this.isFull()) return -1;

                    if (this.isEmpty()) {

                        front = 0;

                    }

                    rear = (rear + 1) % capacity;

                    slots[rear] = value;

                    size++;

                    return rear;

                },

                dequeue() {

                    if (this.isEmpty()) return null;

                    const value = slots[front];

                    slots[front] = null;

                    size--;

                    if (size === 0) {

                        front = -1;

                        rear = -1;

                    } else {

                        front = (front + 1) % capacity;

                    }

                    return value;

                },

                values() {

                    const result = [];

                    for (let i = 0; i < size; i++) {

                        const index =
                            (front + i) % capacity;

                        result.push(slots[index]);

                    }

                    return result;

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

                    "ENQUEUE(value)",
                    "IF size == capacity",
                    "    RETURN OVERFLOW",
                    "IF size == 0",
                    "    FRONT = 0",
                    "REAR = (REAR + 1) % capacity",
                    "Q[REAR] = value",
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
                    "value = Q[FRONT]",
                    "Q[FRONT] = EMPTY",
                    "size = size - 1",
                    "IF size == 0",
                    "    FRONT = REAR = -1",
                    "ELSE",
                    "    FRONT = (FRONT + 1) % capacity",
                    "RETURN value"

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