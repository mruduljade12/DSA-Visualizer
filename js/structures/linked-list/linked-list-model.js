class LinkedListModel {

    constructor(doubly = false, circular = false) {

        this.head = null;

        this.tail = null;

        this.size = 0;

        this.doubly = doubly;

        this.circular = circular;

    }


    // =====================================
    // CHECK EMPTY
    // =====================================

    isEmpty() {

        return this.size === 0;

    }


    // =====================================
    // MAINTAIN BOUNDARY CONNECTIONS
    // =====================================

    updateConnections() {

        if (this.isEmpty()) return;

        if (this.circular) {

            this.tail.next = this.head;

            if (this.doubly) {

                this.head.prev = this.tail;

            }

        } else {

            this.tail.next = null;

            if (this.doubly) {

                this.head.prev = null;

            }

        }

    }


    // =====================================
    // INSERT AT BEGINNING
    // =====================================

    insertFirst(data) {

        const node =
            new LinkedListNode(data, this.doubly);

        if (this.isEmpty()) {

            this.head = node;

            this.tail = node;

        } else {

            node.next = this.head;

            if (this.doubly) {

                this.head.prev = node;

            }

            this.head = node;

        }

        this.size++;

        this.updateConnections();

        return node;

    }


    // =====================================
    // INSERT AT END
    // =====================================

    insertLast(data) {

        const node =
            new LinkedListNode(data, this.doubly);

        if (this.isEmpty()) {

            this.head = node;

            this.tail = node;

        } else {

            this.tail.next = node;

            if (this.doubly) {

                node.prev = this.tail;

            }

            this.tail = node;

        }

        this.size++;

        this.updateConnections();

        return node;

    }


    // =====================================
    // GET NODE BY INDEX
    // =====================================

    getNode(index) {

        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= this.size
        ) {

            return null;

        }

        if (index === this.size - 1) {

            return this.tail;

        }

        let current = this.head;

        for (let i = 0; i < index; i++) {

            current = current.next;

        }

        return current;

    }


    // =====================================
    // INSERT AT INDEX
    // =====================================

    insertAt(index, data) {

        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index > this.size
        ) {

            return null;

        }

        if (index === 0) {

            return this.insertFirst(data);

        }

        if (index === this.size) {

            return this.insertLast(data);

        }

        const previous = this.getNode(index - 1);

        const nextNode = previous.next;

        const node =
            new LinkedListNode(data, this.doubly);

        node.next = nextNode;

        previous.next = node;

        if (this.doubly) {

            node.prev = previous;

            nextNode.prev = node;

        }

        this.size++;

        this.updateConnections();

        return node;

    }


    // =====================================
    // INSERT AFTER VALUE
    // =====================================

    insertAfter(target, data) {

        const index = this.search(target);

        if (index === -1) return null;

        return this.insertAt(index + 1, data);

    }


    // =====================================
    // DELETE FIRST
    // =====================================

    deleteFirst() {

        if (this.isEmpty()) return null;

        const removedNode = this.head;

        if (this.size === 1) {

            this.head = null;

            this.tail = null;

        } else {

            this.head = this.head.next;

        }

        this.size--;

        this.updateConnections();

        removedNode.next = null;

        if (this.doubly) {

            removedNode.prev = null;

        }

        return removedNode;

    }


    // =====================================
    // DELETE LAST
    // =====================================

    deleteLast() {

        if (this.isEmpty()) return null;

        if (this.size === 1) {

            return this.deleteFirst();

        }

        const removedNode = this.tail;

        if (this.doubly) {

            this.tail = this.tail.prev;

        } else {

            this.tail = this.getNode(this.size - 2);

        }

        this.size--;

        this.updateConnections();

        removedNode.next = null;

        if (this.doubly) {

            removedNode.prev = null;

        }

        return removedNode;

    }


    // =====================================
    // DELETE AT INDEX
    // =====================================

    deleteAt(index) {

        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= this.size
        ) {

            return null;

        }

        if (index === 0) {

            return this.deleteFirst();

        }

        if (index === this.size - 1) {

            return this.deleteLast();

        }

        const previous = this.getNode(index - 1);

        const removedNode = previous.next;

        previous.next = removedNode.next;

        if (this.doubly) {

            removedNode.next.prev = previous;

        }

        removedNode.next = null;

        if (this.doubly) {

            removedNode.prev = null;

        }

        this.size--;

        this.updateConnections();

        return removedNode;

    }


    // =====================================
    // DELETE BY VALUE
    // =====================================

    deleteByValue(value) {

        const index = this.search(value);

        if (index === -1) return null;

        return this.deleteAt(index);

    }


    // =====================================
    // SEARCH
    // =====================================

    search(value) {

        let current = this.head;

        for (let i = 0; i < this.size; i++) {

            if (current.data === value) {

                return i;

            }

            current = current.next;

        }

        return -1;

    }


    // =====================================
    // UPDATE NODE
    // =====================================

    update(index, value) {

        const node = this.getNode(index);

        if (!node) return false;

        node.data = value;

        return true;

    }


    // =====================================
    // FORWARD TRAVERSAL
    // =====================================

    traverseForward() {

        const nodes = [];

        let current = this.head;

        for (let i = 0; i < this.size; i++) {

            nodes.push(current);

            current = current.next;

        }

        return nodes;

    }


    // =====================================
    // BACKWARD TRAVERSAL
    // =====================================

    traverseBackward() {

        if (!this.doubly) return [];

        const nodes = [];

        let current = this.tail;

        for (let i = 0; i < this.size; i++) {

            nodes.push(current);

            current = current.prev;

        }

        return nodes;

    }


    // =====================================
    // REVERSE LINKED LIST
    // =====================================

    reverse() {

        if (this.size <= 1) return;

        let previous = null;

        let current = this.head;

        const oldHead = this.head;

        for (let i = 0; i < this.size; i++) {

            const nextNode = current.next;

            current.next = previous;

            if (this.doubly) {

                current.prev = nextNode;

            }

            previous = current;

            current = nextNode;

        }

        this.head = previous;

        this.tail = oldHead;

        this.updateConnections();

    }


    // =====================================
    // COUNT NODES
    // =====================================

    count() {

        return this.size;

    }


    // =====================================
    // CLEAR LINKED LIST
    // =====================================

    clear() {

        while (!this.isEmpty()) {

            this.deleteFirst();

        }

    }

}