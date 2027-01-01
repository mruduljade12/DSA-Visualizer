function initializeDeque() {

    initializeQueueModule({

        title: "Double Ended Queue",

        description:
            "A queue that supports insertion and deletion from both ends.",

        explanation: `

            <strong>Deque</strong>

            <br><br>

            Deque stands for Double Ended Queue.

            <br><br>

            It supports insertion and deletion
            from both FRONT and REAR.

            <br><br>

            <strong>Insert Front</strong>

            <br>

            FRONT = (FRONT - 1 + capacity) % capacity

            <br><br>

            <strong>Insert Rear</strong>

            <br>

            REAR = (REAR + 1) % capacity

            <br><br>

            <strong>Delete Front</strong>

            <br>

            FRONT = (FRONT + 1) % capacity

            <br><br>

            <strong>Delete Rear</strong>

            <br>

            REAR = (REAR - 1 + capacity) % capacity

            <br><br>

            The horizontal blocks show physical
            memory positions. The output below
            shows logical queue order.

        `,

        complexity: [

            {
                name: "Insert Front",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "Insert Rear",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "Delete Front",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "Delete Rear",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "Get Front",
                time: "O(1)",
                space: "O(1)"
            },

            {
                name: "Get Rear",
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


                // Insert Front

                insertFront(value) {

                    if (this.isFull()) return -1;

                    if (this.isEmpty()) {

                        front = 0;

                        rear = 0;

                    } else {

                        front =
                            (front - 1 + capacity) % capacity;

                    }

                    slots[front] = value;

                    size++;

                    return front;

                },


                // Insert Rear

                enqueue(value) {

                    if (this.isFull()) return -1;

                    if (this.isEmpty()) {

                        front = 0;

                        rear = 0;

                    } else {

                        rear = (rear + 1) % capacity;

                    }

                    slots[rear] = value;

                    size++;

                    return rear;

                },


                // Delete Front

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


                // Delete Rear

                deleteRear() {

                    if (this.isEmpty()) return null;

                    const value = slots[rear];

                    slots[rear] = null;

                    size--;

                    if (size === 0) {

                        front = -1;

                        rear = -1;

                    } else {

                        rear =
                            (rear - 1 + capacity) % capacity;

                    }

                    return value;

                },


                // Logical Order

                values() {

                    const result = [];

                    for (let i = 0; i < size; i++) {

                        result.push(
                            slots[(front + i) % capacity]
                        );

                    }

                    return result;

                }

            };

        },

        operations: [

            {
                label: "Insert Front",

                type: "insert",

                method: "insertFront",

                color: "btn-success",

                code: [

                    "INSERT_FRONT(value)",
                    "IF size == capacity",
                    "    RETURN OVERFLOW",
                    "IF size == 0",
                    "    FRONT = REAR = 0",
                    "ELSE",
                    "    FRONT = (FRONT - 1 + N) % N",
                    "Q[FRONT] = value",
                    "size = size + 1"

                ]
            },

            {
                label: "Insert Rear",

                type: "insert",

                method: "enqueue",

                color: "btn-success",

                code: [

                    "INSERT_REAR(value)",
                    "IF size == capacity",
                    "    RETURN OVERFLOW",
                    "IF size == 0",
                    "    FRONT = REAR = 0",
                    "ELSE",
                    "    REAR = (REAR + 1) % N",
                    "Q[REAR] = value",
                    "size = size + 1"

                ]
            },

            {
                label: "Delete Front",

                type: "remove",

                method: "dequeue",

                color: "btn-danger",

                code: [

                    "DELETE_FRONT()",
                    "IF size == 0",
                    "    RETURN UNDERFLOW",
                    "value = Q[FRONT]",
                    "Q[FRONT] = EMPTY",
                    "size = size - 1",
                    "IF size == 0",
                    "    FRONT = REAR = -1",
                    "ELSE",
                    "    FRONT = (FRONT + 1) % N",
                    "RETURN value"

                ]
            },

            {
                label: "Delete Rear",

                type: "remove",

                method: "deleteRear",

                color: "btn-danger",

                code: [

                    "DELETE_REAR()",
                    "IF size == 0",
                    "    RETURN UNDERFLOW",
                    "value = Q[REAR]",
                    "Q[REAR] = EMPTY",
                    "size = size - 1",
                    "IF size == 0",
                    "    FRONT = REAR = -1",
                    "ELSE",
                    "    REAR = (REAR - 1 + N) % N",
                    "RETURN value"

                ]
            },

            {
                label: "Get Front",

                type: "peek",

                method: "peek",

                color: "btn-warning"
            },

            {
                label: "Get Rear",

                type: "peek",

                method: "peekRear",

                color: "btn-warning"
            }

        ]

    });

}