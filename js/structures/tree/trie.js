function initializeTrie() {

    // =====================================
    // INITIALIZATION
    // =====================================

    const trie = new TrieModel();

    const MAX_WORDS = 30;

    const MAX_LENGTH = 12;


    // =====================================
    // HTML REFERENCES
    // =====================================

    const visualizationArea =
        document.getElementById("visualizationArea");

    const controls =
        document.getElementById("controls");


    // =====================================
    // PAGE INFORMATION
    // =====================================

    document.getElementById(
        "structureTitle"
    ).textContent = "Trie";

    document.getElementById(
        "structureDescription"
    ).textContent =
        "A prefix tree for storing words and performing character-based searches.";

    document.getElementById(
        "explanation"
    ).innerHTML = `

        <strong>Trie or Prefix Tree</strong>

        <br><br>

        A Trie stores strings character by character.

        <br><br>

        Words with the same prefix share nodes.

        <br><br>

        <strong>Root</strong>

        <br>

        Represents an empty string.

        <br><br>

        <strong>Child Nodes</strong>

        <br>

        Represent individual characters.

        <br><br>

        <strong>End of Word</strong>

        <br>

        A green node indicates that a complete
        stored word ends at that node.

        <br><br>

        <strong>Prefix Search</strong>

        <br>

        Checks whether a character path exists.

        <br><br>

        <strong>Applications</strong>

        <br><br>

        Search engines

        <br>

        Autocomplete systems

        <br>

        Dictionaries

        <br>

        Spell checking

        <br>

        Predictive keyboards

        <br><br>

        L represents the length of a word.
        P represents the prefix length.

    `;


    // =====================================
    // COMPLEXITY TABLE
    // =====================================

    displayComplexity([

        {
            name: "Insert",
            time: "O(L)",
            space: "O(L)"
        },

        {
            name: "Delete",
            time: "O(L)",
            space: "O(L)"
        },

        {
            name: "Search",
            time: "O(L)",
            space: "O(L)"
        },

        {
            name: "Prefix",
            time: "O(P)",
            space: "O(P)"
        },

        {
            name: "Count Words",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Count Nodes",
            time: "O(1)",
            space: "O(1)"
        },

        {
            name: "Common Prefix",
            time: "O(L)",
            space: "O(L)"
        }

    ]);


    // =====================================
    // VISUALIZATION LAYOUT
    // =====================================

    visualizationArea.innerHTML = `

        <div class="tree-wrapper">

            <div class="trie-statistics">

                <div class="trie-stat">

                    <span>Words</span>

                    <strong id="trieWordCount">
                        0
                    </strong>

                </div>

                <div class="trie-stat">

                    <span>Total Nodes</span>

                    <strong id="trieNodeCount">
                        1
                    </strong>

                </div>

                <div class="trie-stat">

                    <span>Height</span>

                    <strong id="trieHeight">
                        0
                    </strong>

                </div>

                <div class="trie-stat">

                    <span>Shared Characters</span>

                    <strong id="trieSaved">
                        0
                    </strong>

                </div>

            </div>


            <div class="trie-word-panel">

                <h4>Character Processing</h4>

                <div class="trie-characters"
                     id="trieCharacters">

                    <span class="trie-empty-text">
                        Enter a word to begin.
                    </span>

                </div>

            </div>


            <div class="tree-toolbar">

                <div class="tree-toolbar-actions">

                    <button id="trieZoomOut"
                            class="tree-tool-btn"
                            aria-label="Zoom out">
                        −
                    </button>

                    <span class="tree-zoom-value"
                          id="treeZoomValue">
                        100%
                    </span>

                    <button id="trieZoomIn"
                            class="tree-tool-btn"
                            aria-label="Zoom in">
                        +
                    </button>

                    <button id="trieFit"
                            class="tree-tool-btn">
                        Fit
                    </button>

                </div>

                <span class="tree-hint">
                    Drag canvas • Select a character
                </span>

            </div>


            <div class="tree-canvas">

                <svg id="trieSVG"
                     class="tree-svg"
                     aria-label="Interactive Trie visualization">
                </svg>

            </div>


            <div class="trie-legend">

                <div>
                    <span class="trie-dot trie-root-color"></span>
                    Root
                </div>

                <div>
                    <span class="trie-dot trie-normal-color"></span>
                    Character
                </div>

                <div>
                    <span class="trie-dot trie-end-color"></span>
                    End of Word
                </div>

                <div>
                    <span class="trie-dot trie-current-color"></span>
                    Current
                </div>

                <div>
                    <span class="trie-dot trie-visited-color"></span>
                    Visited
                </div>

            </div>


            <div class="tree-node-information"
                 id="trieNodeInfo">

                Select a node to view its information.

            </div>


            <div class="tree-output"
                 id="trieOutput">

                Operation output will appear here.

            </div>


            <div class="trie-panel">

                <div class="trie-panel-header">

                    <h4>Live Autocomplete</h4>

                    <span>Prefix suggestions</span>

                </div>

                <div class="trie-autocomplete">

                    <input type="text"
                           id="trieAutoInput"
                           placeholder="Type a prefix..."
                           aria-label="Autocomplete prefix"
                           maxlength="12">

                    <div class="trie-suggestions"
                         id="trieSuggestions">
                    </div>

                </div>

            </div>


            <div class="trie-panel">

                <div class="trie-panel-header">

                    <h4>Stored Dictionary</h4>

                    <span id="trieDictionaryCount">
                        0 words
                    </span>

                </div>

                <div class="trie-dictionary"
                     id="trieDictionary">
                </div>

            </div>

        </div>

    `;


    // =====================================
    // OPERATION CONTROLS
    // =====================================

    controls.innerHTML = `

        <div class="tree-controls">

            <div class="tree-control-group">

                <h4>Word Operations</h4>

                <div class="tree-control-row">

                    <input type="text"
                           id="trieInput"
                           placeholder="Enter word"
                           aria-label="Word or prefix"
                           maxlength="12">

                    <button id="trieInsert"
                            class="control-btn btn-success">
                        Insert
                    </button>

                    <button id="trieDelete"
                            class="control-btn btn-danger">
                        Delete
                    </button>

                    <button id="trieSearch"
                            class="control-btn btn-warning">
                        Search
                    </button>

                </div>

                <span class="tree-hint">

                    Enter English letters only.
                    Maximum word length is 12.

                </span>

            </div>


            <div class="tree-control-group">

                <h4>Prefix Operations</h4>

                <div class="tree-control-row">

                    <button id="triePrefix"
                            class="control-btn btn-primary">
                        Prefix Search
                    </button>

                    <button id="trieAutocompleteBtn"
                            class="control-btn btn-primary">
                        Autocomplete
                    </button>

                    <button id="trieCommonPrefix"
                            class="control-btn btn-primary">
                        Common Prefix
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Dictionary Operations</h4>

                <div class="tree-control-row">

                    <button id="trieDisplay"
                            class="control-btn btn-primary">
                        Display All
                    </button>

                    <button id="trieCountWords"
                            class="control-btn btn-primary">
                        Count Words
                    </button>

                    <button id="trieCountNodes"
                            class="control-btn btn-primary">
                        Count Nodes
                    </button>

                </div>

            </div>


            <div class="tree-control-group">

                <h4>Example Dictionaries</h4>

                <div class="tree-control-row">

                    <button id="trieAnimalExample"
                            class="trie-example-btn">
                        Animals
                    </button>

                    <button id="trieTechExample"
                            class="trie-example-btn">
                        Technology
                    </button>

                    <button id="triePrefixExample"
                            class="trie-example-btn">
                        Shared Prefix
                    </button>

                </div>

                <span class="tree-hint">

                    Examples replace the current dictionary.

                </span>

            </div>


            <div class="tree-control-group">

                <h4>Utilities</h4>

                <div class="tree-control-row">

                    <button id="trieRandom"
                            class="control-btn btn-secondary">
                        Random
                    </button>

                    <button id="trieClear"
                            class="control-btn btn-danger">
                        Clear
                    </button>

                </div>

            </div>

        </div>

    `;


    // =====================================
    // REFERENCES
    // =====================================

    const input =
        document.getElementById("trieInput");

    const autoInput =
        document.getElementById("trieAutoInput");

    const characters =
        document.getElementById("trieCharacters");

    const output =
        document.getElementById("trieOutput");

    const dictionary =
        document.getElementById("trieDictionary");

    const suggestions =
        document.getElementById("trieSuggestions");

    const nodeInfo =
        document.getElementById("trieNodeInfo");


    // =====================================
    // INITIALIZE RENDERER
    // =====================================

    const renderer = new TrieRenderer(

        "trieSVG",

        selectNode

    );


    // =====================================
    // UPDATE STATISTICS
    // =====================================

    function updateStatistics() {

        const words = trie.getAllWords();

        const totalCharacters = words.reduce(

            (total, word) => total + word.length,

            0

        );

        const storedCharacters =
            trie.countNodes() - 1;

        const sharedCharacters = Math.max(

            0,

            totalCharacters - storedCharacters

        );

        document.getElementById(
            "trieWordCount"
        ).textContent = trie.countWords();

        document.getElementById(
            "trieNodeCount"
        ).textContent = trie.countNodes();

        document.getElementById(
            "trieHeight"
        ).textContent = trie.height();

        document.getElementById(
            "trieSaved"
        ).textContent = sharedCharacters;

        document.getElementById(
            "trieDictionaryCount"
        ).textContent = `${trie.countWords()} words`;

        updateSize(trie.countWords());

    }


    // =====================================
    // DISPLAY DICTIONARY
    // =====================================

    function displayDictionary() {

        dictionary.innerHTML = "";

        const words = trie.getAllWords();

        if (words.length === 0) {

            dictionary.innerHTML = `

                <p class="trie-empty-text">
                    Dictionary is empty.
                </p>

            `;

            return;

        }

        for (const word of words) {

            const button =
                document.createElement("button");

            button.className = "trie-word-chip";

            button.textContent = word;

            button.disabled = operationRunning;

            button.addEventListener("click", () => {

                if (operationRunning) return;

                input.value = word;

                searchWord();

            });

            dictionary.appendChild(button);

        }

    }


    // =====================================
    // RENDER TRIE
    // =====================================

    function renderTrie(newNodeId = null) {

        renderer.render(trie.root, newNodeId);

        renderer.fitToScreen();

        updateStatistics();

        displayDictionary();

    }


    // =====================================
    // CHARACTER PROCESSING
    // =====================================

    function displayCharacters(word) {

        characters.innerHTML = "";

        for (let i = 0; i < word.length; i++) {

            const character =
                document.createElement("div");

            character.className = "trie-character";

            character.id = `trie-char-${i}`;

            character.textContent = word[i];

            characters.appendChild(character);

        }

    }


    function changeCharacterState(index, state) {

        const character = document.getElementById(
            `trie-char-${index}`
        );

        if (!character) return;

        character.className =
            `trie-character ${state}`;

    }


    // =====================================
    // SELECT NODE
    // =====================================

    function selectNode(node) {

        renderer.clearHighlights();

        const prefix = trie.getNodePrefix(node);

        const result = trie.findPath(prefix);

        for (const item of result.path) {

            renderer.highlight(item, "visited");

        }

        renderer.highlight(node, "active");

        const childCharacters =
            [...node.children.keys()].sort();

        nodeInfo.innerHTML = `

            <strong>Character:</strong>
            ${node.character || "ROOT"}

            &nbsp; | &nbsp;

            <strong>Prefix:</strong>
            ${prefix || "Empty"}

            <br>

            <strong>Children:</strong>
            ${childCharacters.join(", ") || "None"}

            <br>

            <strong>Child Count:</strong>
            ${node.children.size}

            &nbsp; | &nbsp;

            <strong>End of Word:</strong>
            ${node.isEndOfWord ? "Yes" : "No"}

            <br>

            <strong>Depth:</strong>
            ${prefix.length}

        `;

        const matches = trie.autocomplete(prefix);

        output.textContent =
            `Matching words: ${matches.join(", ") || "None"}`;

        updateStatus(
            `Selected prefix: ${prefix || "ROOT"}.`
        );

    }


    // =====================================
    // INPUT VALIDATION
    // =====================================

    function readWord() {

        const raw = input.value.trim();

        if (raw === "") {

            showNotification(
                "Enter a word.",
                "error"
            );

            return null;

        }

        if (!/^[a-zA-Z]+$/.test(raw)) {

            showNotification(
                "Only English letters are allowed.",
                "error"
            );

            return null;

        }

        if (raw.length > MAX_LENGTH) {

            showNotification(
                `Maximum length is ${MAX_LENGTH}.`,
                "error"
            );

            return null;

        }

        return raw.toUpperCase();

    }


    function checkEmpty() {

        if (trie.isEmpty()) {

            showNotification(
                "Dictionary is empty.",
                "error"
            );

            updateStatus("No words available.");

            return true;

        }

        return false;

    }


    // =====================================
    // EXECUTION CONTROLLER
    // =====================================

    async function execute(operation) {

        if (operationRunning) return;

        lockControls();

        autoInput.disabled = true;

        renderer.clearHighlights();

        dictionary.querySelectorAll("button")
            .forEach((button) => {

                button.disabled = true;

            });

        suggestions.querySelectorAll("button")
            .forEach((button) => {

                button.disabled = true;

            });

        try {

            await operation();

        } finally {

            unlockControls();

            autoInput.disabled = false;

            dictionary.querySelectorAll("button")
                .forEach((button) => {

                    button.disabled = false;

                });

            suggestions.querySelectorAll("button")
                .forEach((button) => {

                    button.disabled = false;

                });

        }

    }


    // =====================================
    // ANIMATED INSERTION
    // =====================================

    async function animateInsertion(word, fast = false) {

        displayCharacters(word);

        displayPseudocode([

            "INSERT(word)",
            "current = ROOT",
            "FOR each character in word",
            "    IF character does not exist",
            "        CREATE new node",
            "    ELSE reuse existing node",
            "    current = child",
            "current.isEndOfWord = TRUE",
            "RETURN SUCCESS"

        ]);

        highlightLine(1);

        renderer.highlight(
            trie.root,
            "active"
        );

        const generator = trie.insertSteps(word);

        let result = generator.next();

        while (!result.done) {

            const step = result.value;

            switch (step.action) {


                // Check Character

                case "check":

                    highlightLine(2);

                    changeCharacterState(
                        step.index,
                        "processing"
                    );

                    renderer.highlight(
                        step.node,
                        "active"
                    );

                    updateStatus(
                        `Checking character ${step.character}.`
                    );

                    await delay(fast ? 100 : 400);

                    break;


                // Create Character Node

                case "create":

                    highlightLine(4);

                    renderTrie(step.node.id);

                    renderer.highlight(
                        step.node,
                        "found"
                    );

                    updateStatus(
                        `Created a new node for ${step.character}.`
                    );

                    changeCharacterState(
                        step.index,
                        "completed"
                    );

                    await delay(fast ? 180 : 600);

                    break;


                // Existing Character

                case "existing":

                    highlightLine(5);

                    renderer.highlight(
                        step.node,
                        "visited"
                    );

                    updateStatus(
                        `Character ${step.character} already exists. Reusing node.`
                    );

                    changeCharacterState(
                        step.index,
                        "completed"
                    );

                    await delay(fast ? 120 : 450);

                    break;


                // Duplicate Word

                case "duplicate":

                    renderer.highlight(
                        step.node,
                        "active"
                    );

                    updateStatus(
                        `${word} already exists.`
                    );

                    break;


                // End of Word

                case "complete":

                    highlightLine(7);

                    renderTrie();

                    renderer.highlight(
                        step.node,
                        "found"
                    );

                    updateStatus(
                        `Marked ${step.node.character} as the end of ${word}.`
                    );

                    await delay(fast ? 150 : 550);

                    highlightLine(8);

                    break;

            }

            result = generator.next();

        }

        return result.value;

    }


    // =====================================
    // INSERT WORD
    // =====================================

    async function insertWord() {

        const word = readWord();

        if (word === null) return;

        if (
            trie.wordCount >= MAX_WORDS &&
            !trie.search(word)
        ) {

            showNotification(
                `Visualization limit is ${MAX_WORDS} words.`,
                "error"
            );

            return;

        }

        await execute(async () => {

            const inserted =
                await animateInsertion(word);

            if (!inserted) {

                showNotification(
                    "Word already exists.",
                    "error"
                );

                return;

            }

            output.textContent =
                `Inserted word: ${word}`;

            updateStatus(
                `${word} inserted successfully.`
            );

            addHistory(`Insert(${word})`);

            showNotification("Word inserted.");

            input.value = "";

            refreshSuggestions();

        });

    }


    // =====================================
    // ANIMATE CHARACTER PATH
    // =====================================

    async function animatePath(word) {

        displayCharacters(word);

        const result = trie.findPath(word);

        renderer.highlight(trie.root, "visited");

        for (let i = 0; i < word.length; i++) {

            changeCharacterState(i, "processing");

            highlightLine(2);

            updateStatus(
                `Searching for character ${word[i]}.`
            );

            await delay(350);

            if (
                !result.found &&
                i === result.missingIndex
            ) {

                highlightLine(3);

                changeCharacterState(i, "failed");

                updateStatus(
                    `Character ${word[i]} does not exist at this position.`
                );

                return result;

            }

            const node = result.path[i + 1];

            renderer.highlight(node, "active");

            highlightLine(4);

            await delay(400);

            renderer.highlight(node, "visited");

            changeCharacterState(i, "completed");

        }

        return result;

    }


    // =====================================
    // SEARCH COMPLETE WORD
    // =====================================

    async function searchWord() {

        if (checkEmpty()) return;

        const word = readWord();

        if (word === null) return;

        await execute(async () => {

            displayPseudocode([

                "SEARCH(word)",
                "current = ROOT",
                "FOR each character",
                "    IF child missing RETURN FALSE",
                "    current = child",
                "RETURN current.isEndOfWord"

            ]);

            const result = await animatePath(word);

            if (!result.found) {

                output.textContent =
                    `${word} was not found.`;

                showNotification(
                    "Word not found.",
                    "error"
                );

                addHistory(`Search(${word}) → false`);

                return;

            }

            highlightLine(5);

            if (result.completeWord) {

                renderer.highlight(
                    result.node,
                    "found"
                );

                output.textContent =
                    `Search(${word}) = TRUE`;

                updateStatus(
                    `${word} is a complete stored word.`
                );

                showNotification("Word found.");

            } else {

                renderer.highlight(
                    result.node,
                    "active"
                );

                output.textContent =
                    `Search(${word}) = FALSE`;

                updateStatus(
                    `${word} exists as a prefix only.`
                );

                showNotification(
                    "Prefix exists, but the complete word is missing.",
                    "info"
                );

            }

            addHistory(
                `Search(${word}) → ${result.completeWord}`
            );

        });

    }


    // =====================================
    // PREFIX SEARCH
    // =====================================

    async function prefixSearch() {

        if (checkEmpty()) return;

        const prefix = readWord();

        if (prefix === null) return;

        await execute(async () => {

            displayPseudocode([

                "STARTS_WITH(prefix)",
                "current = ROOT",
                "FOR each character",
                "    IF child missing RETURN FALSE",
                "    current = child",
                "RETURN TRUE"

            ]);

            const result = await animatePath(prefix);

            if (!result.found) {

                output.textContent =
                    `StartsWith(${prefix}) = FALSE`;

                showNotification(
                    "Prefix not found.",
                    "error"
                );

                addHistory(
                    `Prefix(${prefix}) → false`
                );

                return;

            }

            highlightLine(5);

            renderer.highlight(
                result.node,
                "found"
            );

            const matches =
                trie.autocomplete(prefix);

            output.textContent =
                `${prefix} → ${matches.join(", ")}`;

            updateStatus(
                `${matches.length} words start with ${prefix}.`
            );

            addHistory(
                `Prefix(${prefix}) → true`
            );

            showNotification("Prefix found.");

        });

    }


    // =====================================
    // DELETE WORD
    // =====================================

    async function deleteWord() {

        if (checkEmpty()) return;

        const word = readWord();

        if (word === null) return;

        await execute(async () => {

            displayPseudocode([

                "DELETE(word)",
                "current = ROOT",
                "FOR each character",
                "    IF missing RETURN FALSE",
                "    current = child",
                "IF not end of word RETURN FALSE",
                "UNMARK end of word",
                "MOVE backward through path",
                "REMOVE unused nodes",
                "STOP at a shared or terminal node",
                "RETURN TRUE"

            ]);

            const result = await animatePath(word);

            if (!result.completeWord) {

                highlightLine(5);

                updateStatus(
                    "Deletion failed. Complete word does not exist."
                );

                showNotification(
                    "Word not found.",
                    "error"
                );

                return;

            }

            const generator = trie.deleteSteps(word);

            let step = generator.next();

            while (!step.done) {

                const action = step.value;

                switch (action.action) {


                    case "unmark":

                        highlightLine(6);

                        renderTrie();

                        renderer.highlight(
                            action.node,
                            "active"
                        );

                        updateStatus(
                            "Removing end-of-word marker."
                        );

                        await delay(500);

                        break;


                    case "remove":

                        highlightLine(8);

                        renderer.highlight(
                            action.node,
                            "removing"
                        );

                        changeCharacterState(
                            action.index,
                            "failed"
                        );

                        updateStatus(
                            `Removing unused character ${action.character}.`
                        );

                        await delay(600);

                        break;


                    case "removed":

                        renderTrie();

                        await delay(250);

                        break;


                    case "preserve":

                        highlightLine(9);

                        renderer.highlight(
                            action.node,
                            "found"
                        );

                        updateStatus(
                            `Preserving ${action.character} because it belongs to another word.`
                        );

                        await delay(750);

                        break;

                }

                step = generator.next();

            }

            highlightLine(10);

            renderTrie();

            output.textContent =
                `Deleted word: ${word}`;

            nodeInfo.textContent =
                "Select a node to view its information.";

            updateStatus(
                `${word} deleted. Shared prefixes preserved.`
            );

            addHistory(`Delete(${word})`);

            showNotification("Word deleted.");

            input.value = "";

            refreshSuggestions();

        });

    }


    // =====================================
    // AUTOCOMPLETE SUGGESTIONS
    // =====================================

    function displaySuggestions(prefix, words) {

        suggestions.innerHTML = "";

        if (words.length === 0) {

            suggestions.innerHTML = `

                <p class="trie-empty-text">
                    No matching words.
                </p>

            `;

            return;

        }

        words.forEach((word) => {

            const button =
                document.createElement("button");

            button.className = "trie-suggestion";

            button.disabled = operationRunning;

            const highlighted =
                document.createElement("strong");

            highlighted.textContent =
                word.slice(0, prefix.length);

            const remaining =
                document.createTextNode(
                    word.slice(prefix.length)
                );

            button.appendChild(highlighted);

            button.appendChild(remaining);

            button.addEventListener("click", () => {

                if (operationRunning) return;

                input.value = word;

                autoInput.value = word;

                searchWord();

            });

            suggestions.appendChild(button);

        });

    }


    // =====================================
    // REFRESH LIVE AUTOCOMPLETE
    // =====================================

    function refreshSuggestions() {

        const prefix =
            autoInput.value.trim().toUpperCase();

        suggestions.innerHTML = "";

        if (prefix === "") {

            suggestions.innerHTML = `

                <p class="trie-empty-text">
                    Start typing to see suggestions.
                </p>

            `;

            return;

        }

        if (!/^[A-Z]+$/.test(prefix)) {

            suggestions.innerHTML = `

                <p class="trie-empty-text">
                    Enter English letters only.
                </p>

            `;

            return;

        }

        const words = trie.autocomplete(prefix, 10);

        displaySuggestions(prefix, words);

    }


    // =====================================
    // LIVE PREFIX HIGHLIGHTING
    // =====================================

    function liveAutocomplete() {

        if (operationRunning) return;

        const prefix =
            autoInput.value.trim().toUpperCase();

        renderer.clearHighlights();

        refreshSuggestions();

        dictionary.querySelectorAll(
            ".trie-word-chip"
        ).forEach((button) => {

            button.classList.toggle(

                "match",

                prefix !== "" &&
                button.textContent.startsWith(prefix)

            );

        });

        if (
            prefix === "" ||
            !/^[A-Z]+$/.test(prefix)
        ) {

            return;

        }

        const result = trie.findPath(prefix);

        for (const node of result.path) {

            renderer.highlight(node, "visited");

        }

        if (result.found) {

            renderer.highlight(
                result.node,
                "found"
            );

            const matches =
                trie.autocomplete(prefix);

            updateStatus(
                `${matches.length} suggestions available.`
            );

        } else {

            updateStatus("No matching prefix.");

        }

    }


    // =====================================
    // ANIMATED AUTOCOMPLETE
    // =====================================

    async function autocomplete() {

        if (checkEmpty()) return;

        const prefix = readWord();

        if (prefix === null) return;

        await execute(async () => {

            displayPseudocode([

                "AUTOCOMPLETE(prefix)",
                "current = ROOT",
                "FOR each character",
                "    IF missing RETURN empty list",
                "    current = child",
                "PERFORM DFS from prefix node",
                "COLLECT complete words",
                "RETURN suggestions"

            ]);

            const result = await animatePath(prefix);

            autoInput.value = prefix;

            if (!result.found) {

                displaySuggestions(prefix, []);

                output.textContent =
                    "No suggestions available.";

                showNotification(
                    "Prefix not found.",
                    "error"
                );

                return;

            }

            highlightLine(5);

            const words = trie.autocomplete(prefix);

            const visited = [];

            for (const word of words) {

                const wordResult = trie.findPath(word);

                highlightLine(6);

                renderer.highlight(
                    wordResult.node,
                    "found"
                );

                visited.push(word);

                displaySuggestions(prefix, visited);

                output.textContent =
                    `Suggestions: ${visited.join(", ")}`;

                updateStatus(
                    `Found matching word ${word}.`
                );

                await delay(500);

            }

            highlightLine(7);

            updateStatus(
                `${words.length} suggestions found.`
            );

            addHistory(
                `Autocomplete(${prefix}) → ${words.join(", ")}`
            );

            showNotification(
                `${words.length} suggestions found.`
            );

        });

    }


    // =====================================
    // LONGEST COMMON PREFIX
    // =====================================

    async function commonPrefix() {

        if (checkEmpty()) return;

        await execute(async () => {

            displayPseudocode([

                "LONGEST_COMMON_PREFIX()",
                "current = ROOT",
                "WHILE current has exactly one child",
                "    IF current is terminal BREAK",
                "    APPEND child character",
                "    MOVE to child",
                "RETURN prefix"

            ]);

            const prefix =
                trie.longestCommonPrefix();

            if (prefix === "") {

                highlightLine(6);

                output.textContent =
                    "Longest common prefix = Empty";

                updateStatus(
                    "The stored words have no common starting character."
                );

                addHistory("Common Prefix → Empty");

                showNotification(
                    "No common prefix.",
                    "info"
                );

                return;

            }

            displayCharacters(prefix);

            let current = trie.root;

            let result = "";

            for (let i = 0; i < prefix.length; i++) {

                highlightLine(4);

                current =
                    current.children.get(prefix[i]);

                result += prefix[i];

                renderer.highlight(
                    current,
                    "found"
                );

                changeCharacterState(
                    i,
                    "completed"
                );

                output.textContent =
                    `Common Prefix: ${result}`;

                await delay(550);

            }

            highlightLine(6);

            updateStatus(
                `Longest common prefix is ${prefix}.`
            );

            addHistory(
                `Common Prefix → ${prefix}`
            );

            showNotification(
                `Common prefix: ${prefix}`
            );

        });

    }


    // =====================================
    // DISPLAY ALL WORDS
    // =====================================

    async function displayAllWords() {

        if (checkEmpty()) return;

        await execute(async () => {

            displayPseudocode([

                "DISPLAY_ALL(node, prefix)",
                "IF node is end of word",
                "    OUTPUT prefix",
                "FOR each child alphabetically",
                "    VISIT child recursively"

            ]);

            const words = trie.getAllWords();

            const displayed = [];

            for (const word of words) {

                const result = trie.findPath(word);

                highlightLine(2);

                renderer.highlight(
                    result.node,
                    "found"
                );

                displayed.push(word);

                output.textContent =
                    `Dictionary: ${displayed.join(", ")}`;

                updateStatus(
                    `Displaying word ${word}.`
                );

                await delay(450);

            }

            addHistory(
                `Display All → ${words.join(", ")}`
            );

            showNotification(
                `${words.length} words displayed.`
            );

        });

    }


    // =====================================
    // COUNT WORDS
    // =====================================

    function countWords() {

        displayPseudocode([

            "COUNT_WORDS()",
            "RETURN wordCount"

        ]);

        highlightLine(1);

        const count = trie.countWords();

        output.textContent =
            `Total stored words = ${count}`;

        updateStatus(
            `Dictionary contains ${count} words.`
        );

        addHistory(`Count Words → ${count}`);

        showNotification(
            `Total words: ${count}`,
            "info"
        );

    }


    // =====================================
    // COUNT NODES
    // =====================================

    function countNodes() {

        displayPseudocode([

            "COUNT_NODES()",
            "RETURN nodeCount"

        ]);

        highlightLine(1);

        const count = trie.countNodes();

        output.textContent =
            `Total nodes = ${count} including root`;

        updateStatus(
            `Character nodes: ${count - 1}.`
        );

        addHistory(`Count Nodes → ${count}`);

        showNotification(
            `Total nodes: ${count}`,
            "info"
        );

    }


    // =====================================
    // EXAMPLE DICTIONARIES
    // =====================================

    const examples = {

        animals: [

            "CAT",

            "CATS",

            "CAMEL",

            "COW",

            "DOG",

            "DEER",

            "DUCK"

        ],

        technology: [

            "JAVA",

            "JAVASCRIPT",

            "SQL",

            "SPRING",

            "REACT",

            "REDIS"

        ],

        prefix: [

            "CAR",

            "CARD",

            "CARE",

            "CAREFUL",

            "CARRY",

            "CART"

        ]

    };


    // =====================================
    // LOAD DICTIONARY
    // =====================================

    async function loadDictionary(words, name) {

        await execute(async () => {

            trie.clear();

            autoInput.value = "";

            refreshSuggestions();

            renderTrie();

            nodeInfo.textContent =
                "Select a node to view its information.";

            const inserted = [];

            for (const word of words) {

                await animateInsertion(word, true);

                inserted.push(word);

                output.textContent =
                    `Inserted: ${inserted.join(", ")}`;

            }

            renderer.clearHighlights();

            renderTrie();

            updateStatus(
                `${name} dictionary loaded successfully.`
            );

            addHistory(
                `${name}: ${words.join(", ")}`
            );

            showNotification(
                `${words.length} words inserted.`
            );

        });

    }


    // =====================================
    // RANDOM DICTIONARY
    // =====================================

    async function randomDictionary() {

        const availableWords = [

            "CAR",

            "CAT",

            "CAN",

            "CAP",

            "CARD",

            "CARE",

            "DOG",

            "DOT",

            "DOLL",

            "DOOR",

            "BAT",

            "BALL",

            "BANK",

            "BAG",

            "BOOK",

            "BOOT",

            "APPLE",

            "APP",

            "APPLY",

            "APE",

            "SUN",

            "STAR",

            "SAND",

            "SEA"

        ];


        // Fisher-Yates Shuffle

        for (
            let i = availableWords.length - 1;
            i > 0;
            i--
        ) {

            const j =
                Math.floor(Math.random() * (i + 1));

            [

                availableWords[i],

                availableWords[j]

            ] = [

                availableWords[j],

                availableWords[i]

            ];

        }

        const selected = availableWords.slice(0, 7);

        await loadDictionary(
            selected,
            "Random"
        );

    }


    // =====================================
    // CLEAR TRIE
    // =====================================

    async function clearTrie() {

        await execute(async () => {

            displayPseudocode([

                "CLEAR_TRIE()",
                "REMOVE all character nodes",
                "CREATE new ROOT",
                "wordCount = 0",
                "nodeCount = 1"

            ]);

            highlightLine(1);

            renderer.nodeElements.forEach(
                (element, id) => {

                    if (id !== trie.root.id) {

                        element.classList.add(
                            "removing"
                        );

                    }

                }
            );

            await delay(600);

            trie.clear();

            renderTrie();

            input.value = "";

            autoInput.value = "";

            characters.innerHTML = `

                <span class="trie-empty-text">
                    Enter a word to begin.
                </span>

            `;

            nodeInfo.textContent =
                "Select a node to view its information.";

            output.textContent =
                "Dictionary cleared.";

            refreshSuggestions();

            highlightLine(4);

            updateStatus("Trie cleared successfully.");

            addHistory("Clear Trie");

            showNotification("Trie cleared.");

        });

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    document.getElementById("trieInsert")
        .addEventListener("click", insertWord);

    document.getElementById("trieDelete")
        .addEventListener("click", deleteWord);

    document.getElementById("trieSearch")
        .addEventListener("click", searchWord);


    // Prefix Operations

    document.getElementById("triePrefix")
        .addEventListener("click", prefixSearch);

    document.getElementById("trieAutocompleteBtn")
        .addEventListener("click", autocomplete);

    document.getElementById("trieCommonPrefix")
        .addEventListener("click", commonPrefix);


    // Dictionary Operations

    document.getElementById("trieDisplay")
        .addEventListener("click", displayAllWords);

    document.getElementById("trieCountWords")
        .addEventListener("click", countWords);

    document.getElementById("trieCountNodes")
        .addEventListener("click", countNodes);


    // Dictionary Examples

    document.getElementById("trieAnimalExample")
        .addEventListener("click", () => {

            loadDictionary(
                examples.animals,
                "Animals"
            );

        });

    document.getElementById("trieTechExample")
        .addEventListener("click", () => {

            loadDictionary(
                examples.technology,
                "Technology"
            );

        });

    document.getElementById("triePrefixExample")
        .addEventListener("click", () => {

            loadDictionary(
                examples.prefix,
                "Shared Prefix"
            );

        });


    // Utilities

    document.getElementById("trieRandom")
        .addEventListener("click", randomDictionary);

    document.getElementById("trieClear")
        .addEventListener("click", clearTrie);


    // Live Autocomplete

    autoInput.addEventListener(
        "input",
        liveAutocomplete
    );


    // Zoom Controls

    document.getElementById("trieZoomIn")
        .addEventListener("click", () => {

            renderer.zoom(1.2);

        });

    document.getElementById("trieZoomOut")
        .addEventListener("click", () => {

            renderer.zoom(0.8);

        });

    document.getElementById("trieFit")
        .addEventListener("click", () => {

            renderer.fitToScreen();

        });


    // Keyboard Support

    input.addEventListener("keydown", (event) => {

        if (
            event.key === "Enter" &&
            !operationRunning
        ) {

            insertWord();

        }

    });


    // Responsive Canvas

    const resizeObserver = new ResizeObserver(() => {

        renderer.fitToScreen();

    });

    resizeObserver.observe(renderer.svg);


    // =====================================
    // INITIAL RENDERING
    // =====================================

    renderTrie();

    refreshSuggestions();

    updateStatus(
        "Trie initialized. Insert a word or select a dictionary example."
    );

}