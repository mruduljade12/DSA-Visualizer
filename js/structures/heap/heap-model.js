class HeapModel {

    constructor(isMinHeap = true) {

        this.array = [];

        this.isMinHeap = isMinHeap;

        this.swapCount = 0;

        this.comparisonCount = 0;

    }


    // =====================================
    // SIZE
    // =====================================

    size() {

        return this.array.length;

    }


    // =====================================
    // CHECK EMPTY
    // =====================================

    isEmpty() {

        return this.array.length === 0;

    }


    // =====================================
    // PARENT INDEX
    // =====================================

    parent(index) {

        return Math.floor((index - 1) / 2);

    }


    // =====================================
    // LEFT CHILD INDEX
    // =====================================

    left(index) {

        return 2 * index + 1;

    }


    // =====================================
    // RIGHT CHILD INDEX
    // =====================================

    right(index) {

        return 2 * index + 2;

    }


    // =====================================
    // HEAP HEIGHT
    // =====================================

    height() {

        if (this.isEmpty()) return -1;

        return Math.floor(
            Math.log2(this.size())
        );

    }


    // =====================================
    // COMPARISON CONDITION
    // =====================================

    higherPriority(first, second) {

        if (this.isMinHeap) {

            return first < second;

        }

        return first > second;

    }


    // =====================================
    // PEEK ROOT
    // =====================================

    peek() {

        if (this.isEmpty()) return null;

        return this.array[0];

    }


    // =====================================
    // SWAP
    // =====================================

    swap(first, second) {

        if (first === second) return;

        const temporary = this.array[first];

        this.array[first] = this.array[second];

        this.array[second] = temporary;

        this.swapCount++;

    }


    // =====================================
    // ANIMATED SWAP GENERATOR
    // =====================================

    *swapSteps(first, second) {

        if (first === second) return;

        yield {

            action: "beforeSwap",

            first,

            second,

            firstValue: this.array[first],

            secondValue: this.array[second]

        };

        this.swap(first, second);

        yield {

            action: "afterSwap",

            first,

            second

        };

    }


    // =====================================
    // HEAPIFY UP
    // =====================================

    *heapifyUp(index) {

        while (index > 0) {

            const parentIndex = this.parent(index);

            this.comparisonCount++;

            yield {

                action: "compare",

                first: index,

                second: parentIndex,

                direction: "UP"

            };

            if (
                !this.higherPriority(

                    this.array[index],

                    this.array[parentIndex]

                )
            ) {

                yield {

                    action: "balanced",

                    index

                };

                break;

            }

            yield* this.swapSteps(
                index,
                parentIndex
            );

            index = parentIndex;

        }

        return index;

    }


    // =====================================
    // HEAPIFY DOWN
    // =====================================

    *heapifyDown(index) {

        const size = this.size();

        while (index < size) {

            let selected = index;

            const leftIndex = this.left(index);

            const rightIndex = this.right(index);


            // Compare Left Child

            if (leftIndex < size) {

                this.comparisonCount++;

                yield {

                    action: "compare",

                    first: leftIndex,

                    second: selected,

                    direction: "DOWN"

                };

                if (

                    this.higherPriority(

                        this.array[leftIndex],

                        this.array[selected]

                    )

                ) {

                    selected = leftIndex;

                }

            }


            // Compare Right Child

            if (rightIndex < size) {

                this.comparisonCount++;

                yield {

                    action: "compare",

                    first: rightIndex,

                    second: selected,

                    direction: "DOWN"

                };

                if (

                    this.higherPriority(

                        this.array[rightIndex],

                        this.array[selected]

                    )

                ) {

                    selected = rightIndex;

                }

            }


            // Heap Property Satisfied

            if (selected === index) {

                yield {

                    action: "balanced",

                    index

                };

                break;

            }


            // Swap and Continue

            yield* this.swapSteps(
                index,
                selected
            );

            index = selected;

        }

        return index;

    }


    // =====================================
    // INSERT
    // =====================================

    *insertSteps(value) {

        this.array.push(value);

        const index = this.size() - 1;

        yield {

            action: "insert",

            index,

            value

        };

        return yield* this.heapifyUp(index);

    }


    // =====================================
    // EXTRACT ROOT
    // =====================================

    *extractSteps() {

        if (this.isEmpty()) return null;

        const root = this.array[0];

        const lastIndex = this.size() - 1;

        yield {

            action: "extract",

            index: 0,

            value: root

        };

        if (lastIndex > 0) {

            yield* this.swapSteps(0, lastIndex);

        }

        this.array.pop();

        yield {

            action: "removed",

            value: root

        };

        if (!this.isEmpty()) {

            yield* this.heapifyDown(0);

        }

        return root;

    }


    // =====================================
    // DELETE AT INDEX
    // =====================================

    *deleteSteps(index) {

        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= this.size()
        ) {

            return null;

        }

        const deletedValue = this.array[index];

        const lastIndex = this.size() - 1;

        yield {

            action: "delete",

            index,

            value: deletedValue

        };

        if (index !== lastIndex) {

            yield* this.swapSteps(
                index,
                lastIndex
            );

        }

        this.array.pop();

        yield {

            action: "removed",

            value: deletedValue

        };

        if (index < this.size()) {

            yield* this.restoreHeap(index);

        }

        return deletedValue;

    }


    // =====================================
    // UPDATE ELEMENT
    // =====================================

    *updateSteps(index, value) {

        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= this.size()
        ) {

            return false;

        }

        const oldValue = this.array[index];

        this.array[index] = value;

        yield {

            action: "update",

            index,

            oldValue,

            value

        };

        yield* this.restoreHeap(index);

        return true;

    }


    // =====================================
    // RESTORE HEAP PROPERTY
    // =====================================

    *restoreHeap(index) {

        if (index > 0) {

            const parentIndex = this.parent(index);

            this.comparisonCount++;

            yield {

                action: "compare",

                first: index,

                second: parentIndex,

                direction: "CHECK"

            };

            if (

                this.higherPriority(

                    this.array[index],

                    this.array[parentIndex]

                )

            ) {

                return yield* this.heapifyUp(index);

            }

        }

        return yield* this.heapifyDown(index);

    }


    // =====================================
    // BUILD HEAP
    // =====================================

    *buildSteps(values) {

        this.array = [...values];

        this.swapCount = 0;

        this.comparisonCount = 0;

        yield {

            action: "build",

            values: [...values]

        };

        const lastParent =
            Math.floor(this.size() / 2) - 1;

        for (let i = lastParent; i >= 0; i--) {

            yield {

                action: "heapifyStart",

                index: i

            };

            yield* this.heapifyDown(i);

        }

        return [...this.array];

    }


    // =====================================
    // HEAP SORT USING EXTRACTION
    // =====================================

    *heapSortSteps() {

        const result = [];

        while (!this.isEmpty()) {

            const value =
                yield* this.extractSteps();

            result.push(value);

            yield {

                action: "sorted",

                value,

                result: [...result]

            };

        }

        return result;

    }


    // =====================================
    // SEARCH
    // =====================================

    search(value) {

        return this.array.indexOf(value);

    }


    // =====================================
    // VALIDATE HEAP
    // =====================================

    validateHeap() {

        for (let i = 1; i < this.size(); i++) {

            const parentIndex = this.parent(i);

            if (

                this.higherPriority(

                    this.array[i],

                    this.array[parentIndex]

                )

            ) {

                return false;

            }

        }

        return true;

    }


    // =====================================
    // FIND VIOLATIONS
    // =====================================

    getViolations() {

        const violations = [];

        for (let i = 1; i < this.size(); i++) {

            const parentIndex = this.parent(i);

            if (

                this.higherPriority(

                    this.array[i],

                    this.array[parentIndex]

                )

            ) {

                violations.push({

                    parent: parentIndex,

                    child: i

                });

            }

        }

        return violations;

    }


    // =====================================
    // RUN GENERATOR WITHOUT ANIMATION
    // =====================================

    run(generator) {

        let result = generator.next();

        while (!result.done) {

            result = generator.next();

        }

        return result.value;

    }


    // =====================================
    // STANDARD OPERATIONS
    // =====================================

    insert(value) {

        return this.run(
            this.insertSteps(value)
        );

    }


    extract() {

        return this.run(
            this.extractSteps()
        );

    }


    deleteAt(index) {

        return this.run(
            this.deleteSteps(index)
        );

    }


    update(index, value) {

        return this.run(
            this.updateSteps(index, value)
        );

    }


    buildHeap(values) {

        return this.run(
            this.buildSteps(values)
        );

    }


    // Preserve original heap during sorting

    heapSort() {

        const copy = new HeapModel(this.isMinHeap);

        copy.array = [...this.array];

        return copy.run(
            copy.heapSortSteps()
        );

    }


    // =====================================
    // CLEAR
    // =====================================

    clear() {

        this.array = [];

        this.swapCount = 0;

        this.comparisonCount = 0;

    }

}