class HashFunction {

    // =====================================
    // GENERATE HASH CODE
    // =====================================

    static hashCode(key) {

        if (typeof key === "number") {

            return key;

        }

        let hash = 0;

        for (let i = 0; i < key.length; i++) {

            hash = (
                Math.imul(hash, 31) +
                key.charCodeAt(i)
            ) >>> 0;

        }

        return hash;

    }


    // =====================================
    // PRIMARY HASH FUNCTION
    // =====================================

    static primaryHash(key, capacity) {

        const hash = this.hashCode(key);

        return ((hash % capacity) + capacity) % capacity;

    }


    // =====================================
    // SECONDARY HASH FUNCTION
    // =====================================

    static secondaryHash(key, capacity) {

        const hash = Math.abs(this.hashCode(key));

        const half = capacity / 2;

        return 2 * (Math.floor(hash / capacity) % half) + 1;

    }


    // =====================================
    // LINEAR PROBING
    // =====================================

    static linearProbe(key, attempt, capacity) {

        const base = this.primaryHash(key, capacity);

        return (base + attempt) % capacity;

    }


    // =====================================
    // QUADRATIC PROBING
    // =====================================

    static quadraticProbe(key, attempt, capacity) {

        const base = this.primaryHash(key, capacity);

        const offset = attempt * (attempt + 1) / 2;

        return (base + offset) % capacity;

    }


    // =====================================
    // DOUBLE HASHING
    // =====================================

    static doubleHash(key, attempt, capacity) {

        const firstHash =
            this.primaryHash(key, capacity);

        const secondHash =
            this.secondaryHash(key, capacity);

        return (
            firstHash + attempt * secondHash
        ) % capacity;

    }


    // =====================================
    // GET BUCKET INDEX
    // =====================================

    static getIndex(key, attempt, capacity, method) {

        switch (method) {

            case "linear":

                return this.linearProbe(
                    key,
                    attempt,
                    capacity
                );

            case "quadratic":

                return this.quadraticProbe(
                    key,
                    attempt,
                    capacity
                );

            case "double":

                return this.doubleHash(
                    key,
                    attempt,
                    capacity
                );

            default:

                return this.primaryHash(
                    key,
                    capacity
                );

        }

    }

}