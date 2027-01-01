class TopologicalSortAlgorithm {

    // =====================================
    // PSEUDOCODE
    // =====================================

    static pseudocode = [

        "TOPOLOGICAL_SORT(graph)",

        "CALCULATE in-degree of every vertex",

        "CREATE empty queue",

        "ENQUEUE all vertices with in-degree zero",

        "WHILE queue is not empty",

        "    current = DEQUEUE()",

        "    APPEND current to result",

        "    FOR each neighbor of current",

        "        REMOVE outgoing edge logically",

        "        DECREMENT neighbor in-degree",

        "        IF in-degree becomes zero",

        "            ENQUEUE neighbor",

        "IF result size != total vertices",

        "    RETURN cycle detected",

        "RETURN topological order"

    ];


    // =====================================
    // GENERATE STEPS
    // =====================================

    static generateSteps(graph) {

        if (!graph.directed) {

            throw new Error(
                "Topological sorting requires a directed graph."
            );

        }

        const vertices = graph.getVertices();

        const steps = [];

        const indegree = new Map();

        const queue = [];

        const order = [];

        const removedEdges = [];

        let front = 0;

        let edgeChecks = 0;


        // Initialize In-degree

        for (const vertex of vertices) {

            indegree.set(vertex, 0);

        }

        for (const edge of graph.getEdges()) {

            indegree.set(

                edge.destination,

                indegree.get(edge.destination) + 1

            );

        }


        // =================================
        // SAVE SNAPSHOT
        // =================================

        function saveStep(

            message,

            line,

            current = null,

            activeEdge = null,

            complete = false,

            cyclic = false

        ) {

            steps.push({

                analysis: true,

                type: "topological",

                algorithm: "Topological Sort — Kahn's Algorithm",

                message,

                line,

                current,

                activeEdge,

                complete,

                cyclic,

                indegree: new Map(indegree),

                storage: queue.slice(front),

                order: [...order],

                visited: [...order],

                edgeChecks,

                removedEdges: removedEdges.map(
                    (edge) => ({ ...edge })
                ),

                result: complete

                    ? cyclic

                        ? "Cycle detected. No complete topological order exists."

                        : `Topological order: ${order.join(" → ")}`

                    : `Processed ${order.length} of ${vertices.length} vertices.`

            });

        }


        // =================================
        // CALCULATE INITIAL IN-DEGREES
        // =================================

        saveStep(

            "Calculate the in-degree of every vertex.",

            1

        );


        // =================================
        // ENQUEUE ZERO IN-DEGREE VERTICES
        // =================================

        for (const vertex of vertices) {

            if (indegree.get(vertex) === 0) {

                queue.push(vertex);

                saveStep(

                    `${vertex} has in-degree zero. Enqueue it.`,

                    3,

                    vertex

                );

            }

        }


        // =================================
        // PROCESS QUEUE
        // =================================

        while (front < queue.length) {

            const current = queue[front++];

            saveStep(

                `Dequeue ${current}.`,

                5,

                current

            );

            order.push(current);

            saveStep(

                `Append ${current} to the topological order.`,

                6,

                current

            );


            // Process Outgoing Edges

            for (const neighbor of graph.getNeighbors(current)) {

                edgeChecks++;

                const edge = {

                    source: current,

                    destination: neighbor

                };

                saveStep(

                    `Examine edge ${current} → ${neighbor}.`,

                    7,

                    current,

                    edge

                );


                // Logical Edge Removal

                removedEdges.push(edge);

                saveStep(

                    `Remove dependency ${current} → ${neighbor} logically.`,

                    8,

                    current

                );


                // Decrease In-degree

                const updatedDegree =
                    indegree.get(neighbor) - 1;

                indegree.set(

                    neighbor,

                    updatedDegree

                );

                saveStep(

                    `In-degree of ${neighbor} becomes ${updatedDegree}.`,

                    9,

                    neighbor

                );


                // Add Eligible Neighbors

                if (updatedDegree === 0) {

                    saveStep(

                        `${neighbor} has no remaining incoming dependencies.`,

                        10,

                        neighbor

                    );

                    queue.push(neighbor);

                    saveStep(

                        `Enqueue ${neighbor}.`,

                        11,

                        neighbor

                    );

                }

            }

        }


        // =================================
        // CHECK FOR CYCLE
        // =================================

        if (order.length !== vertices.length) {

            saveStep(

                "Some vertices still have incoming dependencies. A directed cycle exists.",

                13,

                null,

                null,

                true,

                true

            );

        } else {

            saveStep(

                `Topological order: ${order.join(" → ")}`,

                14,

                null,

                null,

                true,

                false

            );

        }

        return steps;

    }

}