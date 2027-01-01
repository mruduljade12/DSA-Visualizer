// =========================================
// GRAPH VERTEX
// =========================================

class GraphVertex {

    constructor(id, x = 0, y = 0) {

        this.id = id;

        this.x = x;

        this.y = y;

    }

}


// =========================================
// GRAPH MODEL
// =========================================

class GraphModel {

    constructor(directed = false, weighted = false) {

        this.directed = directed;

        this.weighted = weighted;

        this.vertices = new Map();

        this.adjacencyList = new Map();

        this.edgeCount = 0;

    }


    // =====================================
    // ADD VERTEX
    // =====================================

    addVertex(id, x = 0, y = 0) {

        if (this.vertices.has(id)) {

            return false;

        }

        const vertex = new GraphVertex(id, x, y);

        this.vertices.set(id, vertex);

        this.adjacencyList.set(id, new Map());

        return true;

    }


    // =====================================
    // REMOVE VERTEX
    // =====================================

    removeVertex(id) {

        if (!this.vertices.has(id)) {

            return false;

        }

        if (this.directed) {

            // Remove outgoing edges

            this.edgeCount -=
                this.adjacencyList.get(id).size;

            // Remove incoming edges

            for (
                const [vertex, neighbors]
                of this.adjacencyList
            ) {

                if (vertex === id) continue;

                if (neighbors.delete(id)) {

                    this.edgeCount--;

                }

            }

        } else {

            const neighbors =
                this.adjacencyList.get(id);

            for (const neighbor of neighbors.keys()) {

                this.adjacencyList
                    .get(neighbor)
                    .delete(id);

                this.edgeCount--;

            }

        }

        this.vertices.delete(id);

        this.adjacencyList.delete(id);

        return true;

    }


    // =====================================
    // CHECK VERTEX
    // =====================================

    hasVertex(id) {

        return this.vertices.has(id);

    }


    // =====================================
    // GET VERTEX
    // =====================================

    getVertex(id) {

        return this.vertices.get(id) ?? null;

    }


    // =====================================
    // GET ALL VERTICES
    // =====================================

    getVertices() {

        return [...this.vertices.keys()];

    }


    // =====================================
    // ADD EDGE
    // =====================================

    addEdge(source, destination, weight = 1) {

        if (
            !this.hasVertex(source) ||
            !this.hasVertex(destination)
        ) {

            return false;

        }

        if (source === destination) {

            return false;

        }

        if (this.hasEdge(source, destination)) {

            return false;

        }

        if (!Number.isFinite(weight)) {

            return false;

        }

        const finalWeight =
            this.weighted ? weight : 1;

        this.adjacencyList
            .get(source)
            .set(destination, finalWeight);


        // Reverse Connection for Undirected Graph

        if (!this.directed) {

            this.adjacencyList
                .get(destination)
                .set(source, finalWeight);

        }

        this.edgeCount++;

        return true;

    }


    // =====================================
    // REMOVE EDGE
    // =====================================

    removeEdge(source, destination) {

        if (!this.hasEdge(source, destination)) {

            return false;

        }

        this.adjacencyList
            .get(source)
            .delete(destination);

        if (!this.directed) {

            this.adjacencyList
                .get(destination)
                .delete(source);

        }

        this.edgeCount--;

        return true;

    }


    // =====================================
    // CHECK EDGE
    // =====================================

    hasEdge(source, destination) {

        return this.adjacencyList
            .get(source)
            ?.has(destination) ?? false;

    }


    // =====================================
    // UPDATE EDGE WEIGHT
    // =====================================

    updateWeight(source, destination, weight) {

        if (
            !this.weighted ||
            !this.hasEdge(source, destination) ||
            !Number.isFinite(weight)
        ) {

            return false;

        }

        this.adjacencyList
            .get(source)
            .set(destination, weight);

        if (!this.directed) {

            this.adjacencyList
                .get(destination)
                .set(source, weight);

        }

        return true;

    }


    // =====================================
    // GET EDGE WEIGHT
    // =====================================

    getWeight(source, destination) {

        return this.adjacencyList
            .get(source)
            ?.get(destination) ?? null;

    }


    // =====================================
    // GET NEIGHBORS
    // =====================================

    getNeighbors(id) {

        if (!this.hasVertex(id)) return [];

        return [

            ...this.adjacencyList.get(id).keys()

        ];

    }


    // =====================================
    // GET WEIGHTED NEIGHBORS
    // =====================================

    getWeightedNeighbors(id) {

        if (!this.hasVertex(id)) return [];

        return [

            ...this.adjacencyList.get(id).entries()

        ].map(([vertex, weight]) => {

            return {

                vertex,

                weight

            };

        });

    }


    // =====================================
    // GET ALL EDGES
    // =====================================

    getEdges() {

        const edges = [];

        const visited = new Set();

        for (
            const [source, neighbors]
            of this.adjacencyList
        ) {

            for (
                const [destination, weight]
                of neighbors
            ) {

                const key = this.directed

                    ? JSON.stringify([
                        source,
                        destination
                    ])

                    : JSON.stringify(
                        [source, destination].sort()
                    );

                if (visited.has(key)) continue;

                visited.add(key);

                edges.push({

                    source,

                    destination,

                    weight

                });

            }

        }

        return edges;

    }


    // =====================================
    // VERTEX DEGREE
    // =====================================

    degree(id) {

        if (!this.hasVertex(id)) return 0;

        if (this.directed) {

            return this.inDegree(id) +
                this.outDegree(id);

        }

        return this.adjacencyList.get(id).size;

    }


    // =====================================
    // IN-DEGREE
    // =====================================

    inDegree(id) {

        if (!this.hasVertex(id)) return 0;

        let count = 0;

        for (
            const neighbors
            of this.adjacencyList.values()
        ) {

            if (neighbors.has(id)) {

                count++;

            }

        }

        return count;

    }


    // =====================================
    // OUT-DEGREE
    // =====================================

    outDegree(id) {

        return this.adjacencyList
            .get(id)?.size ?? 0;

    }


    // =====================================
    // ADJACENCY MATRIX
    // =====================================

    getAdjacencyMatrix() {

        const vertices = this.getVertices();

        const matrix = [];

        for (const source of vertices) {

            const row = [];

            for (const destination of vertices) {

                if (this.hasEdge(source, destination)) {

                    row.push(

                        this.weighted

                            ? this.getWeight(
                                source,
                                destination
                            )

                            : 1

                    );

                } else {

                    row.push(
                        this.weighted ? null : 0
                    );

                }

            }

            matrix.push(row);

        }

        return {

            vertices,

            matrix

        };

    }


    // =====================================
    // GRAPH DENSITY
    // =====================================

    density() {

        const totalVertices = this.vertices.size;

        if (totalVertices < 2) return 0;

        const maximumEdges = this.directed

            ? totalVertices * (totalVertices - 1)

            : totalVertices * (totalVertices - 1) / 2;

        return this.edgeCount / maximumEdges;

    }


    // =====================================
    // NEGATIVE WEIGHT CHECK
    // =====================================

    hasNegativeWeight() {

        return this.getEdges().some(
            (edge) => edge.weight < 0
        );

    }


    // =====================================
    // CHECK EMPTY
    // =====================================

    isEmpty() {

        return this.vertices.size === 0;

    }


    // =====================================
    // CLEAR
    // =====================================

    clear() {

        this.vertices.clear();

        this.adjacencyList.clear();

        this.edgeCount = 0;

    }

}