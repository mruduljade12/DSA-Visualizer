class BFSAlgorithm {

    // =====================================
    // PSEUDOCODE
    // =====================================

    static pseudocode = [

        "BFS(graph, start)",

        "CREATE empty queue",

        "MARK start as discovered",

        "ENQUEUE(start)",

        "WHILE queue is not empty",

        "    current = DEQUEUE()",

        "    VISIT current",

        "    FOR each neighbor of current",

        "        IF neighbor is undiscovered",

        "            MARK neighbor discovered",

        "            parent[neighbor] = current",

        "            distance[neighbor] = distance[current] + 1",

        "            ENQUEUE(neighbor)",

        "    MARK current as finished",

        "REPEAT for unvisited components if enabled",

        "RETURN traversal order"

    ];


    // =====================================
    // GENERATE BFS STEPS
    // =====================================

    static generateSteps(graph, start, visitAll = false) {

        if (!graph.hasVertex(start)) {

            throw new Error("Invalid starting vertex.");

        }

        const steps = [];

        const vertices = graph.getVertices();

        const queue = [];

        const discovered = new Set();

        const finished = new Set();

        const traversal = [];

        const treeEdges = [];

        const parent = new Map();

        const distance = new Map();

        let component = 0;

        let edgeChecks = 0;

        let front = 0;


        // Initialize Vertex Information

        for (const vertex of vertices) {

            parent.set(vertex, null);

            distance.set(vertex, Infinity);

        }


        // =================================
        // SAVE SNAPSHOT
        // =================================

        function saveStep(

            message,

            line,

            current = null,

            neighbor = null,

            activeEdge = null,

            action = ""

        ) {

            steps.push({

                algorithm: "BFS",

                message,

                line,

                current,

                neighbor,

                activeEdge,

                action,

                storage: queue.slice(front),

                discovered: [...discovered],

                finished: [...finished],

                traversal: [...traversal],

                treeEdges: treeEdges.map(
                    (edge) => ({ ...edge })
                ),

                parent: new Map(parent),

                distance: new Map(distance),

                component,

                edgeChecks

            });

        }


        // =================================
        // INITIAL STATE
        // =================================

        saveStep(

            "Initialize an empty queue and mark every vertex as undiscovered.",

            1

        );


        // Starting Order

        const startingVertices = visitAll

            ? [

                start,

                ...vertices.filter(
                    (vertex) => vertex !== start
                )

            ]

            : [start];


        // =================================
        // PROCESS REACHABLE REGIONS
        // =================================

        for (const source of startingVertices) {

            if (discovered.has(source)) continue;

            component++;

            if (component > 1) {

                saveStep(

                    `Starting a new traversal tree from ${source}.`,

                    14,

                    source

                );

            }

            discovered.add(source);

            distance.set(source, 0);

            saveStep(

                `Mark ${source} as discovered. Distance = 0.`,

                2,

                source

            );

            queue.push(source);

            saveStep(

                `Enqueue ${source}.`,

                3,

                source,

                null,

                null,

                "enqueue"

            );


            // =============================
            // MAIN BFS LOOP
            // =============================

            while (front < queue.length) {

                saveStep(

                    "Queue is not empty. Continue traversal.",

                    4

                );


                // Dequeue Vertex

                const current = queue[front++];

                saveStep(

                    `Dequeue vertex ${current}.`,

                    5,

                    current,

                    null,

                    null,

                    "dequeue"

                );


                // Visit Vertex

                traversal.push(current);

                saveStep(

                    `Visit vertex ${current}.`,

                    6,

                    current

                );


                // Get Adjacent Vertices

                const neighbors =
                    graph.getNeighbors(current);

                for (const neighbor of neighbors) {

                    edgeChecks++;

                    const edge = {

                        source: current,

                        destination: neighbor

                    };

                    saveStep(

                        `Examine edge ${current} → ${neighbor}.`,

                        7,

                        current,

                        neighbor,

                        edge

                    );


                    // New Vertex

                    if (!discovered.has(neighbor)) {

                        saveStep(

                            `${neighbor} has not been discovered.`,

                            8,

                            current,

                            neighbor,

                            edge

                        );

                        discovered.add(neighbor);

                        saveStep(

                            `Mark ${neighbor} as discovered.`,

                            9,

                            current,

                            neighbor,

                            edge

                        );


                        // Set Parent

                        parent.set(neighbor, current);

                        treeEdges.push(edge);

                        saveStep(

                            `Parent of ${neighbor} is ${current}.`,

                            10,

                            current,

                            neighbor,

                            edge

                        );


                        // Update Distance

                        distance.set(

                            neighbor,

                            distance.get(current) + 1

                        );

                        saveStep(

                            `Distance of ${neighbor} = ` +

                            `${distance.get(current)} + 1 = ` +

                            `${distance.get(neighbor)}.`,

                            11,

                            current,

                            neighbor,

                            edge

                        );


                        // Enqueue Neighbor

                        queue.push(neighbor);

                        saveStep(

                            `Enqueue ${neighbor}.`,

                            12,

                            current,

                            neighbor,

                            edge,

                            "enqueue"

                        );

                    } else {

                        saveStep(

                            `${neighbor} is already discovered. Skip it.`,

                            8,

                            current,

                            neighbor,

                            edge

                        );

                    }

                }


                // Finished Processing Current Vertex

                finished.add(current);

                saveStep(

                    `All neighbors of ${current} have been examined.`,

                    13,

                    null,

                    null,

                    null,

                    "finish"

                );

            }

        }


        // =================================
        // FINAL STATE
        // =================================

        saveStep(

            `BFS completed. Traversal: ${traversal.join(" → ")}`,

            15,

            null,

            null,

            null,

            "complete"

        );

        return steps;

    }

}