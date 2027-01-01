// =========================================
// TRIE NODE
// =========================================

class TrieNode {

    static nextId = 1;

    constructor(character = "") {

        this.id = TrieNode.nextId++;

        this.character = character;

        this.children = new Map();

        this.isEndOfWord = false;

    }


    // Check whether node has children

    hasChildren() {

        return this.children.size > 0;

    }

}


// =========================================
// TRIE MODEL
// =========================================

class TrieModel {

    constructor() {

        this.root = new TrieNode();

        this.wordCount = 0;

        // Includes root

        this.nodeCount = 1;

    }


    // =====================================
    // NORMALIZE WORD
    // =====================================

    normalize(word) {

        return word.trim().toUpperCase();

    }


    // =====================================
    // INSERT WORD STEP BY STEP
    // =====================================

    *insertSteps(word) {

        word = this.normalize(word);

        if (!word) return false;

        let current = this.root;

        for (let i = 0; i < word.length; i++) {

            const character = word[i];

            yield {

                action: "check",

                node: current,

                character,

                index: i

            };

            if (!current.children.has(character)) {

                const newNode =
                    new TrieNode(character);

                current.children.set(
                    character,
                    newNode
                );

                this.nodeCount++;

                yield {

                    action: "create",

                    node: newNode,

                    character,

                    index: i

                };

            } else {

                yield {

                    action: "existing",

                    node: current.children.get(character),

                    character,

                    index: i

                };

            }

            current = current.children.get(character);

        }


        // Duplicate Word

        if (current.isEndOfWord) {

            yield {

                action: "duplicate",

                node: current

            };

            return false;

        }


        // Mark End of Word

        current.isEndOfWord = true;

        this.wordCount++;

        yield {

            action: "complete",

            node: current,

            word

        };

        return true;

    }


    // =====================================
    // STANDARD INSERT
    // =====================================

    insert(word) {

        const generator = this.insertSteps(word);

        let result = generator.next();

        while (!result.done) {

            result = generator.next();

        }

        return result.value;

    }


    // =====================================
    // FIND CHARACTER PATH
    // =====================================

    findPath(word) {

        word = this.normalize(word);

        let current = this.root;

        const path = [this.root];

        for (let i = 0; i < word.length; i++) {

            const character = word[i];

            if (!current.children.has(character)) {

                return {

                    found: false,

                    completeWord: false,

                    node: null,

                    missingIndex: i,

                    path

                };

            }

            current = current.children.get(character);

            path.push(current);

        }

        return {

            found: true,

            completeWord: current.isEndOfWord,

            node: current,

            missingIndex: -1,

            path

        };

    }


    // =====================================
    // SEARCH COMPLETE WORD
    // =====================================

    search(word) {

        const result = this.findPath(word);

        return result.found && result.completeWord;

    }


    // =====================================
    // PREFIX SEARCH
    // =====================================

    startsWith(prefix) {

        return this.findPath(prefix).found;

    }


    // =====================================
    // DELETE WORD STEP BY STEP
    // =====================================

    *deleteSteps(word) {

        word = this.normalize(word);

        const result = this.findPath(word);

        if (!result.completeWord) {

            return false;

        }

        const path = result.path;

        const lastNode = path[path.length - 1];

        lastNode.isEndOfWord = false;

        this.wordCount--;

        yield {

            action: "unmark",

            node: lastNode

        };


        // Remove unused nodes from bottom to top

        for (let i = word.length - 1; i >= 0; i--) {

            const parent = path[i];

            const current = path[i + 1];

            if (
                current.isEndOfWord ||
                current.hasChildren()
            ) {

                yield {

                    action: "preserve",

                    node: current,

                    character: word[i],

                    index: i

                };

                break;

            }

            yield {

                action: "remove",

                node: current,

                character: word[i],

                index: i

            };

            parent.children.delete(word[i]);

            this.nodeCount--;

            yield {

                action: "removed",

                node: parent

            };

        }

        return true;

    }


    // =====================================
    // STANDARD DELETE
    // =====================================

    delete(word) {

        const generator = this.deleteSteps(word);

        let result = generator.next();

        while (!result.done) {

            result = generator.next();

        }

        return result.value;

    }


    // =====================================
    // AUTOCOMPLETE
    // =====================================

    autocomplete(prefix, limit = Infinity) {

        prefix = this.normalize(prefix);

        const result = this.findPath(prefix);

        if (!result.found) return [];

        const words = [];

        const collect = (node, currentWord) => {

            if (words.length >= limit) return;

            if (node.isEndOfWord) {

                words.push(currentWord);

            }

            const characters =
                [...node.children.keys()].sort();

            for (const character of characters) {

                if (words.length >= limit) break;

                collect(

                    node.children.get(character),

                    currentWord + character

                );

            }

        };

        collect(result.node, prefix);

        return words;

    }


    // =====================================
    // GET ALL WORDS
    // =====================================

    getAllWords() {

        return this.autocomplete("");

    }


    // =====================================
    // LONGEST COMMON PREFIX
    // =====================================

    longestCommonPrefix() {

        if (this.wordCount === 0) {

            return "";

        }

        let current = this.root;

        let prefix = "";

        while (
            current.children.size === 1 &&
            !current.isEndOfWord
        ) {

            const character =
                current.children.keys().next().value;

            prefix += character;

            current = current.children.get(character);

        }

        return prefix;

    }


    // =====================================
    // HEIGHT
    // =====================================

    height(node = this.root) {

        if (node.children.size === 0) {

            return 0;

        }

        let maxHeight = 0;

        for (const child of node.children.values()) {

            maxHeight = Math.max(

                maxHeight,

                1 + this.height(child)

            );

        }

        return maxHeight;

    }


    // =====================================
    // PREFIX OF SELECTED NODE
    // =====================================

    getNodePrefix(target) {

        function find(node, prefix) {

            if (node === target) {

                return prefix;

            }

            for (
                const [character, child]
                of node.children
            ) {

                const result = find(

                    child,

                    prefix + character

                );

                if (result !== null) {

                    return result;

                }

            }

            return null;

        }

        return find(this.root, "");

    }


    // =====================================
    // COUNT WORDS
    // =====================================

    countWords() {

        return this.wordCount;

    }


    // =====================================
    // COUNT NODES
    // =====================================

    countNodes() {

        return this.nodeCount;

    }


    // =====================================
    // CHECK EMPTY
    // =====================================

    isEmpty() {

        return this.wordCount === 0;

    }


    // =====================================
    // CLEAR TRIE
    // =====================================

    clear() {

        this.root = new TrieNode();

        this.wordCount = 0;

        this.nodeCount = 1;

    }

}