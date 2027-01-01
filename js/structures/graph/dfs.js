class DFSAlgorithm {

    // =====================================
    // PSEUDOCODE
    // =====================================

    static pseudocode = [

        "DFS(graph, start)",

        "CREATE empty stack",

        "PUSH starting vertex",

        "WHILE stack is not empty",

        "    current = TOP(stack)",

        "    IF current is undiscovered",

        "        MARK current discovered",

        "        discovery[current] = ++time",

        "        VISIT current",

        "    IF current has another neighbor",

        "        SELECT next neighbor",

        "        IF neighbor is undiscovered",

        "            parent[neighbor] = current",

        "            PUSH(neighbor)",

        "    ELSE",

        "        finishing[current] = ++time",

        "        POP current and backtrack",

        "REPEAT for unvisited components if enabled",

        "RETURN traversal order"

    ];


    // =====================================
    // GENERATE DFS STEPS
    // =====================================

    static generateSteps(graph, start, visitAll = false) {

        if (!graph.hasVertex(start)) {

            throw new Error("Invalid starting vertex.");

        }

        const steps = [];

        const vertices = graph.getVertices();

        const stack = [];

        const discovered = new Set();

        const finished = new Set();

        const traversal = [];

        const treeEdges = [];

        const parent = new Map();

        const discovery = new Map();

        const finishing = new Map();

        let time = 0;

        let component = 0;

        let edgeChecks = 0;


        // Initialize Information

        for (const vertex of vertices) {

            parent.set(vertex, null);

            discovery.set(vertex, null);

            finishing.set(vertex, null);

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

                algorithm: "DFS",

                message,

                line,

                current,

                neighbor,

                activeEdge,

                action,

                storage: stack.map(
                    (frame) => frame.vertex
                ),

                discovered: [...discovered],

                finished: [...finished],

                traversal: [...traversal],

                treeEdges: treeEdges.map(
                    (edge) => ({ ...edge })
                ),

                parent: new Map(parent),

                discovery: new Map(discovery),

                finishing: new Map(finishing),

                time,

                component,

                edgeChecks

            });

        }


        // =================================
        // CREATE STACK FRAME
        // =================================

        function createFrame(vertex) {

            return {

                vertex,

                neighbors: graph.getNeighbors(vertex),

                nextIndex: 0

            };

        }


        // =================================
        // INITIAL STATE
        // =================================

        saveStep(

            "Initialize an empty stack and set time to zero.",

            1

        );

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

                    `Start a new DFS traversal tree from ${source}.`,

                    17,

                    source

                );

            }

            stack.push(createFrame(source));

            saveStep(

                `Push ${source} onto the stack.`,

                2,

                source,

                null,

                null,

                "push"

            );


            // =============================
            // MAIN DFS LOOP
            // =============================

            while (stack.length > 0) {

                const frame = stack[stack.length - 1];

                const current = frame.vertex;

                saveStep(

                    `Current stack top is ${current}.`,

                    4,

                    current

                );


                // Discover Vertex

                if (!discovered.has(current)) {

                    discovered.add(current);

                    saveStep(

                        `Mark ${current} as discovered.`,

                        6,

                        current

                    );


                    // Discovery Time

                    time++;

                    discovery.set(current, time);

                    saveStep(

                        `Discovery time of ${current} is ${time}.`,

                        7,

                        current

                    );


                    // Visit Vertex

                    traversal.push(current);

                    saveStep(

                        `Visit vertex ${current}.`,

                        8,

                        current

                    );

                }


                // Process Next Neighbor

                if (

                    frame.nextIndex <

                    frame.neighbors.length

                ) {

                    const neighbor =

                        frame.neighbors[frame.nextIndex];

                    frame.nextIndex++;

                    edgeChecks++;

                    const edge = {

                        source: current,

                        destination: neighbor

                    };

                    saveStep(

                        `Examine edge ${current} → ${neighbor}.`,

                        10,

                        current,

                        neighbor,

                        edge

                    );


                    if (!discovered.has(neighbor)) {

                        saveStep(

                            `${neighbor} is undiscovered.`,

                            11,

                            current,

                            neighbor,

                            edge

                        );

                        parent.set(neighbor, current);

                        treeEdges.push(edge);

                        saveStep(

                            `Set parent of ${neighbor} to ${current}.`,

                            12,

                            current,

                            neighbor,

                            edge

                        );


                        // Push Neighbor

                        stack.push(
                            createFrame(neighbor)
                        );

                        saveStep(

                            `Push ${neighbor} onto the stack.`,

                            13,

                            neighbor,

                            null,

                            edge,

                            "push"

                        );

                    } else {

                        saveStep(

                            `${neighbor} is already discovered. Skip it.`,

                            11,

                            current,

                            neighbor,

                            edge

                        );

                    }

                } else {

                    // =====================
                    // BACKTRACKING
                    // =====================

                    time++;

                    finishing.set(current, time);

                    finished.add(current);

                    saveStep(

                        `Finishing time of ${current} is ${time}.`,

                        15,

                        current

                    );

                    stack.pop();

                    const previous = stack.length > 0

                        ? stack[stack.length - 1].vertex

                        : null;

                    saveStep(

                        previous !== null

                            ? `Pop ${current}. Backtrack to ${previous}.`

                            : `Pop ${current}. Stack is empty.`,

                        16,

                        previous,

                        null,

                        null,

                        "pop"

                    );

                }

            }

        }


        // =================================
        // FINAL STATE
        // =================================

        saveStep(

            `DFS completed. Traversal: ${traversal.join(" → ")}`,

            18,

            null,

            null,

            null,

            "complete"

        );

        return steps;

    }

}