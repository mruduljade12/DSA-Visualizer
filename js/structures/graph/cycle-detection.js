class CycleDetectionAlgorithm {

    // =====================================
    // PSEUDOCODE
    // =====================================

    static directedCode = [

        "DETECT_DIRECTED_CYCLE(graph)",

        "CREATE visited set",

        "CREATE recursion stack",

        "FOR each undiscovered vertex",

        "    DFS(vertex)",

        "    ADD vertex to recursion stack",

        "    FOR each neighbor",

        "        IF neighbor is in recursion stack",

        "            RETURN cycle",

        "        IF neighbor is undiscovered",

        "            DFS(neighbor)",

        "    REMOVE vertex from recursion stack",

        "RETURN no cycle"

    ];


    static undirectedCode = [

        "DETECT_UNDIRECTED_CYCLE(graph)",

        "CREATE visited set",

        "CREATE DFS stack",

        "FOR each undiscovered vertex",

        "    DFS(vertex, parent)",

        "    MARK vertex visited",

        "    FOR each neighbor",

        "        IF neighbor == parent CONTINUE",

        "        IF neighbor is an active ancestor RETURN cycle",

        "        IF neighbor is undiscovered",

        "            DFS(neighbor, vertex)",

        "    BACKTRACK",

        "RETURN no cycle"

    ];


    // =====================================
    // GENERATE ANIMATION STEPS
    // =====================================

    static generateSteps(graph) {

        const steps = [];

        const visited = new Set();

        const active = new Set();

        const stack = [];

        const order = [];

        const parent = new Map();

        let cycle = [];

        let edgeChecks = 0;


        function saveStep(

            message,

            line,

            current = null,

            activeEdge = null,

            complete = false

        ) {

            steps.push({

                analysis: true,

                type: "cycle",

                algorithm: graph.directed

                    ? "Directed Cycle Detection"

                    : "Undirected Cycle Detection",

                message,

                line,

                current,

                activeEdge,

                complete,

                storage: [...stack],

                visited: [...visited],

                order: [...order],

                active: [...active],

                parent: new Map(parent),

                cycle: [...cycle],

                edgeChecks,

                result: cycle.length > 0

                    ? `Cycle: ${cycle.join(" → ")}`

                    : complete

                        ? "Graph is acyclic."

                        : "Checking for cycles..."

            });

        }


        // =================================
        // DFS CYCLE DETECTION
        // =================================

        function dfs(vertex, parentVertex = null) {

            visited.add(vertex);

            active.add(vertex);

            stack.push(vertex);

            order.push(vertex);

            parent.set(vertex, parentVertex);

            saveStep(

                `Visit ${vertex} and push it onto the DFS stack.`,

                5,

                vertex

            );


            for (const neighbor of graph.getNeighbors(vertex)) {

                edgeChecks++;

                const edge = {

                    source: vertex,

                    destination: neighbor

                };

                saveStep(

                    `Examine edge ${vertex} → ${neighbor}.`,

                    6,

                    vertex,

                    edge

                );


                // Ignore Parent Edge in Undirected Graph

                if (

                    !graph.directed &&

                    neighbor === parentVertex

                ) {

                    saveStep(

                        `${neighbor} is the parent. Ignore this reverse connection.`,

                        7,

                        vertex,

                        edge

                    );

                    continue;

                }


                // Back Edge Found

                if (active.has(neighbor)) {

                    const startIndex =
                        stack.indexOf(neighbor);

                    cycle = [

                        ...stack.slice(startIndex),

                        neighbor

                    ];

                    saveStep(

                        `Back edge detected. ${vertex} connects to active ancestor ${neighbor}.`,

                        graph.directed ? 7 : 8,

                        vertex,

                        edge

                    );

                    return true;

                }


                // Visit Undiscovered Neighbor

                if (!visited.has(neighbor)) {

                    saveStep(

                        `${neighbor} is undiscovered. Continue DFS.`,

                        10,

                        vertex,

                        edge

                    );

                    if (dfs(neighbor, vertex)) {

                        return true;

                    }

                } else {

                    saveStep(

                        `${neighbor} has already finished processing.`,

                        9,

                        vertex,

                        edge

                    );

                }

            }


            // Backtrack

            stack.pop();

            active.delete(vertex);

            saveStep(

                `Backtrack from ${vertex}.`,

                11,

                vertex

            );

            return false;

        }


        // =================================
        // START ALGORITHM
        // =================================

        saveStep(

            "Initialize visited vertices and the DFS recursion stack.",

            1

        );


        for (const vertex of graph.getVertices()) {

            if (visited.has(vertex)) continue;

            saveStep(

                `Start DFS from ${vertex}.`,

                3,

                vertex

            );

            if (dfs(vertex)) {

                break;

            }

        }


        if (cycle.length > 0) {

            saveStep(

                `Cycle detected: ${cycle.join(" → ")}`,

                8,

                null,

                null,

                true

            );

        } else {

            saveStep(

                "Traversal completed. No cycles detected.",

                12,

                null,

                null,

                true

            );

        }

        return steps;

    }

}