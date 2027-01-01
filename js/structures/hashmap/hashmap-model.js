// =========================================
// HASHMAP NODE
// =========================================

class HashMapNode {

    constructor(key, value) {

        this.key = key;

        this.value = value;

        this.next = null;

    }

}


// =========================================
// HASHMAP MODEL
// =========================================

class HashMapModel {

    static DELETED = Symbol("DELETED");

    constructor(capacity = 8, method = "chaining") {

        this.capacity = capacity;

        this.method = method;

        this.size = 0;

        this.collisions = 0;

        this.maxCapacity = 64;

        this.threshold = 0.75;

        this.buckets =
            new Array(capacity).fill(null);

    }


    // =====================================
    // LOAD FACTOR
    // =====================================

    loadFactor() {

        return this.size / this.capacity;

    }


    // =====================================
    // PRIMARY BUCKET INDEX
    // =====================================

    hash(key) {

        return HashFunction.primaryHash(
            key,
            this.capacity
        );

    }


    // =====================================
    // FIND KEY OR INSERTION LOCATION
    // =====================================

    locate(key) {

        const steps = [];

        const base = this.hash(key);


        // Separate Chaining

        if (this.method === "chaining") {

            let current = this.buckets[base];

            let previous = null;

            let position = 0;

            while (current !== null) {

                steps.push({

                    index: base,

                    position: position,

                    key: current.key,

                    state: current.key === key
                        ? "found"
                        : "collision"

                });

                if (current.key === key) {

                    return {

                        found: true,

                        index: base,

                        node: current,

                        previous,

                        position,

                        steps

                    };

                }

                previous = current;

                current = current.next;

                position++;

            }

            return {

                found: false,

                index: base,

                previous,

                position,

                node: null,

                steps

            };

        }


        // Open Addressing

        let firstDeleted = -1;

        for (
            let attempt = 0;
            attempt < this.capacity;
            attempt++
        ) {

            const index = HashFunction.getIndex(
                key,
                attempt,
                this.capacity,
                this.method
            );

            const node = this.buckets[index];


            // Empty Bucket

            if (node === null) {

                steps.push({

                    index,

                    attempt,

                    state: "empty"

                });

                return {

                    found: false,

                    index: firstDeleted !== -1
                        ? firstDeleted
                        : index,

                    node: null,

                    position: 0,

                    steps

                };

            }


            // Deleted Bucket

            if (node === HashMapModel.DELETED) {

                steps.push({

                    index,

                    attempt,

                    state: "deleted"

                });

                if (firstDeleted === -1) {

                    firstDeleted = index;

                }

                continue;

            }


            // Existing Key

            if (node.key === key) {

                steps.push({

                    index,

                    attempt,

                    key: node.key,

                    state: "found"

                });

                return {

                    found: true,

                    index,

                    node,

                    position: 0,

                    steps

                };

            }


            // Collision

            steps.push({

                index,

                attempt,

                key: node.key,

                state: "collision"

            });

        }

        return {

            found: false,

            index: firstDeleted,

            node: null,

            position: 0,

            steps

        };

    }


    // =====================================
    // CHECK REHASH REQUIREMENT
    // =====================================

    needsRehash() {

        return (
            (this.size + 1) / this.capacity >
            this.threshold &&
            this.capacity < this.maxCapacity
        );

    }


    // =====================================
    // PUT KEY VALUE PAIR
    // =====================================

    put(key, value, recordCollisions = true) {

        let result = this.locate(key);


        // Existing Key

        if (result.found) {

            const oldValue = result.node.value;

            result.node.value = value;

            return {

                updated: true,

                index: result.index,

                position: result.position,

                oldValue

            };

        }


        // Automatic Rehashing

        if (this.needsRehash()) {

            this.rehash();

            result = this.locate(key);

        }


        if (result.index === -1) {

            return null;

        }


        // Count Insertion Collisions

        if (recordCollisions) {

            const count = result.steps.filter(
                (step) => step.state === "collision"
            ).length;

            this.collisions += count;

        }


        const node = new HashMapNode(key, value);


        // Separate Chaining

        if (this.method === "chaining") {

            if (result.previous === null) {

                this.buckets[result.index] = node;

            } else {

                result.previous.next = node;

            }

        } else {

            // Open Addressing

            this.buckets[result.index] = node;

        }

        this.size++;

        return {

            updated: false,

            index: result.index,

            position: result.position

        };

    }


    // =====================================
    // GET VALUE
    // =====================================

    get(key) {

        const result = this.locate(key);

        return result.found
            ? result.node.value
            : null;

    }


    // =====================================
    // CONTAINS KEY
    // =====================================

    containsKey(key) {

        return this.locate(key).found;

    }


    // =====================================
    // UPDATE VALUE
    // =====================================

    update(key, value) {

        const result = this.locate(key);

        if (!result.found) return false;

        result.node.value = value;

        return true;

    }


    // =====================================
    // REMOVE KEY
    // =====================================

    remove(key) {

        const result = this.locate(key);

        if (!result.found) return null;

        const removedNode = result.node;

        if (this.method === "chaining") {

            if (result.previous === null) {

                this.buckets[result.index] =
                    removedNode.next;

            } else {

                result.previous.next =
                    removedNode.next;

            }

            removedNode.next = null;

        } else {

            this.buckets[result.index] =
                HashMapModel.DELETED;

        }

        this.size--;

        return removedNode;

    }


    // =====================================
    // GET ALL ENTRIES
    // =====================================

    entries() {

        const result = [];

        for (const bucket of this.buckets) {

            if (
                bucket === null ||
                bucket === HashMapModel.DELETED
            ) {

                continue;

            }

            let current = bucket;

            while (current !== null) {

                result.push({

                    key: current.key,

                    value: current.value

                });

                current = current.next;

            }

        }

        return result;

    }


    // =====================================
    // REHASH
    // =====================================

    rehash() {

        if (this.capacity >= this.maxCapacity) {

            return false;

        }

        const entries = this.entries();

        this.capacity *= 2;

        this.buckets =
            new Array(this.capacity).fill(null);

        this.size = 0;

        for (const entry of entries) {

            this.put(
                entry.key,
                entry.value,
                false
            );

        }

        return true;

    }


    // =====================================
    // CLEAR
    // =====================================

    clear() {

        this.buckets =
            new Array(this.capacity).fill(null);

        this.size = 0;

        this.collisions = 0;

    }


    // =====================================
    // CHECK EMPTY
    // =====================================

    isEmpty() {

        return this.size === 0;

    }

}