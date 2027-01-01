class LinkedListNode {

    static addressCounter = 1000;

    constructor(data, doubly = false) {

        this.data = data;

        this.next = null;

        if (doubly) {

            this.prev = null;

        }

        this.address =
            LinkedListNode.generateAddress();

    }


    // Generate simulated memory address

    static generateAddress() {

        const address =
            LinkedListNode.addressCounter;

        const increment =
            (Math.floor(Math.random() * 8) + 1) * 4;

        LinkedListNode.addressCounter += increment;

        return address;

    }

}