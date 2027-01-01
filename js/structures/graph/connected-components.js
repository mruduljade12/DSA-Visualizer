class ConnectedComponentsAlgorithm {

    // =====================================
    // CONNECTED COMPONENTS PSEUDOCODE
    // =====================================

    static componentCode = [

        "CONNECTED_COMPONENTS(graph)",

        "CREATE empty visited set",

        "FOR each vertex",

        "    IF vertex is not visited",

        "        CREATE new component",

        "        PUSH vertex onto stack",

        "        WHILE stack is not empty",

        "            POP current vertex",

        "            ADD current to component",

        "            PUSH undiscovered neighbors",

        "RETURN components"

    ];


    // =====================================
    // KOSARAJU PSEUDOCODE
    // =====================================

    static kosarajuCode = [

        "KOSARAJU(graph)",

        "CREATE empty visited set",

        "PERFORM DFS on original graph",

        "PUSH vertices in finishing order",

        "TRANSPOSE all edges",

        "CLEAR visited set",

        "POP vertex from finishing stack",

        "IF vertex is unvisited",

        "    PERFORM DFS on transpose",

        "    STORE strongly connected component",

        "RETURN strongly connected components"

    ];


    // =====================================
    // CREATE ADJACENCY REPRESENTATION
    // =====================================

    static createAdjacency(graph, weak = false) {

        const adjacency = new Map();

        for (const vertex of graph.getVertices()) {

            adjacency.set(vertex, new Set());

        }

        for (const edge of graph.getEdges()) {

            adjacency
                .get(edge.source)
                .add(edge.destination);

            if (!graph.directed || weak) {

                adjacency
                    .get(edge.destination)
                    .add(edge.source);

            }

        }

        return adjacency;

    }


    // =====================================
    // CONNECTED AND WEAK COMPONENTS
    // =====================================

    static generateSteps(graph, weak = false) {

        const steps = [];

        const visited = new Set();

        const components = [];

        const stack = [];

        const order = [];

        const adjacency = this.createAdjacency(
            graph,
            weak
        );

        const algorithm = weak
            ? "Weakly Connected Components"
            : "Connected Components";


        function saveStep(

            message,

            line,

            current = null,

            activeEdge = null,

            complete = false

        ) {

            steps.push({

                analysis: true,

                type: "components",

                algorithm,

                message,

                line,

                current,

                activeEdge,

                complete,

                storage: [...stack],

                order: [...order],

                visited: [...visited],

                components: components.map(
                    (group) => [...group]
                ),

                result:
                    `Components identified: ${components.length}`

            });

        }


        saveStep(

            weak

                ? "Ignore edge directions for weak connectivity."

                : "Initialize the visited set.",

            1

        );


        for (const source of graph.getVertices()) {

            if (visited.has(source)) continue;

            const component = [];

            components.push(component);

            saveStep(

                `Create component ${components.length} from ${source}.`,

                4,

                source

            );

            stack.push(source);

            visited.add(source);

            saveStep(

                `Push ${source} onto the stack.`,

                5,

                source

            );


            while (stack.length > 0) {

                const current = stack.pop();

                saveStep(

                    `Pop vertex ${current}.`,

                    7,

                    current

                );

                component.push(current);

                order.push(current);

                saveStep(

                    `Add ${current} to component ${components.length}.`,

                    8,

                    current

                );

                const neighbors = [

                    ...adjacency.get(current)

                ].reverse();


                for (const neighbor of neighbors) {

                    if (visited.has(neighbor)) continue;

                    visited.add(neighbor);

                    stack.push(neighbor);

                    const activeEdge =

                        graph.hasEdge(current, neighbor)

                            ? {

                                source: current,

                                destination: neighbor

                            }

                            : {

                                source: neighbor,

                                destination: current

                            };

                    saveStep(

                        `Discover ${neighbor} from ${current}.`,

                        9,

                        current,

                        activeEdge

                    );

                }

            }

        }

        saveStep(

            `${components.length} components identified.`,

            10,

            null,

            null,

            true

        );

        return steps;

    }


    // =====================================
    // STRONGLY CONNECTED COMPONENTS
    // KOSARAJU ALGORITHM
    // =====================================

    static generateStrongSteps(graph) {

        if (!graph.directed) {

            throw new Error(
                "Kosaraju requires a directed graph."
            );

        }

        const steps = [];

        const vertices = graph.getVertices();

        const visited = new Set();

        const finishStack = [];

        const recursionStack = [];

        const components = [];

        const order = [];

        const transpose = new Map();

        let phase = 1;


        for (const vertex of vertices) {

            transpose.set(vertex, []);

        }


        for (const edge of graph.getEdges()) {

            transpose
                .get(edge.destination)
                .push(edge.source);

        }


        function saveStep(

            message,

            line,

            current = null,

            activeEdge = null,

            complete = false

        ) {

            steps.push({

                analysis: true,

                type: "scc",

                algorithm: "Kosaraju's Algorithm",

                message,

                line,

                current,

                activeEdge,

                complete,

                phase,

                storage: [...finishStack],

                recursionStack: [...recursionStack],

                visited: [...visited],

                order: [...order],

                components: components.map(
                    (group) => [...group]
                ),

                result:
                    `Strongly connected components: ${components.length}`

            });

        }


        // =================================
        // FIRST DFS
        // =================================

        function firstDFS(vertex) {

            visited.add(vertex);

            recursionStack.push(vertex);

            saveStep(

                `First DFS visits ${vertex}.`,

                2,

                vertex

            );

            for (const neighbor of graph.getNeighbors(vertex)) {

                if (!visited.has(neighbor)) {

                    saveStep(

                        `Explore ${vertex} → ${neighbor}.`,

                        2,

                        vertex,

                        {

                            source: vertex,

                            destination: neighbor

                        }

                    );

                    firstDFS(neighbor);

                }

            }

            recursionStack.pop();

            finishStack.push(vertex);

            saveStep(

                `Finished ${vertex}. Push it onto the finishing stack.`,

                3,

                vertex

            );

        }


        // =================================
        // SECOND DFS
        // =================================

        function secondDFS(vertex, component) {

            visited.add(vertex);

            recursionStack.push(vertex);

            component.push(vertex);

            order.push(vertex);

            saveStep(

                `Transpose DFS adds ${vertex} to SCC ${components.length}.`,

                8,

                vertex

            );

            for (const neighbor of transpose.get(vertex)) {

                if (!visited.has(neighbor)) {

                    saveStep(

                        `Follow transposed edge ${vertex} → ${neighbor}.`,

                        8,

                        vertex,

                        {

                            source: vertex,

                            destination: neighbor

                        }

                    );

                    secondDFS(neighbor, component);

                }

            }

            recursionStack.pop();

        }


        // Run First DFS

        saveStep(
            "Begin first DFS on the original graph.",
            1
        );

        for (const vertex of vertices) {

            if (!visited.has(vertex)) {

                firstDFS(vertex);

            }

        }


        // Transpose Graph

        phase = 2;

        visited.clear();

        saveStep(

            "Reverse all edge directions to create the transpose graph.",

            4

        );

        saveStep(

            "Clear the visited set before the second DFS.",

            5

        );


        // Run Second DFS

        while (finishStack.length > 0) {

            const vertex = finishStack.pop();

            saveStep(

                `Pop ${vertex} from the finishing stack.`,

                6,

                vertex

            );

            if (visited.has(vertex)) continue;

            const component = [];

            components.push(component);

            secondDFS(vertex, component);

            saveStep(

                `SCC ${components.length}: ${component.join(", ")}.`,

                9

            );

        }


        phase = 3;

        saveStep(

            `${components.length} strongly connected components identified.`,

            10,

            null,

            null,

            true

        );

        return steps;

    }

}