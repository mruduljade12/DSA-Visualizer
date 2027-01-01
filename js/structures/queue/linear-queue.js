function initializeLinearQueue() {

    initializeQueueModule({

        title: "Linear Queue",

        description:
            "A linear data structure that follows the FIFO principle.",

        linear: true,

        explanation: `

            <strong>First In First Out (FIFO)</strong>

            <br><br>

            The first element inserted is the first
            element removed.

            <br><br>

            <strong>Enqueue</strong>

            <br>

            Inserts an element at REAR.

            <br><br>

            <strong>Dequeue</strong>

            <br>

            Removes an element from FRONT.

            <br><br>

            <strong>Limitation</strong>

            <br>

            Released positions before FRONT cannot
            be reused until this queue becomes empty.

            <br><br>

            Red dashed positions represent released
            memory locations.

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
                name: "IsEmpty",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "IsFull",
                time: "O(1)",
                space: "O(1)"
            }

        ],


        // =================================
        // LINEAR QUEUE LOGIC
        // =================================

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

                    return rear === capacity - 1;

                },

                enqueue(value) {

                    if (this.isFull()) return -1;

                    if (this.isEmpty()) {

                        front = 0;

                    }

                    rear++;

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

                        front++;

                    }

                    return value;

                },

                values() {

                    if (size === 0) return [];

                    return slots.slice(front, rear + 1);

                }

            };

        },


        // =================================
        // OPERATIONS
        // =================================

        operations: [

            {
                label: "Enqueue",

                type: "insert",

                method: "enqueue",

                color: "btn-success",

                code: [

                    "ENQUEUE(value)",
                    "IF REAR == capacity - 1",
                    "    RETURN OVERFLOW",
                    "IF FRONT == -1",
                    "    FRONT = 0",
                    "REAR = REAR + 1",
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
                    "    FRONT = FRONT + 1",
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