# 🚀 DSA Visualizer — Interactive Data Structure & Algorithm Visualization

An interactive educational website designed to simplify learning Data Structures and Algorithms (DSA) through visual representations, step-by-step animations, pseudocode, and complexity analysis.

The project helps students, developers, and coding enthusiasts understand how data structures and algorithms work internally instead of relying solely on theoretical explanations.

## 📌 Project Overview

DSA Visualizer provides an interactive environment where users can perform operations on different data structures, execute algorithms, observe changes in real time, and understand their underlying logic.

The application is built using frontend web technologies and does not require a backend server or database.

## ✨ Key Features

- Interactive data structure visualization
- Step-by-step algorithm execution
- Real-time operation animations
- Adjustable animation speed
- Play, pause, restart, and stop controls for graph algorithms
- Forward and backward algorithm execution
- Pseudocode highlighting
- Time and space complexity analysis
- Operation history
- Random data generation
- Custom input support
- Interactive graph editor
- Adjacency matrix and adjacency list representation
- Error handling and input validation

## 📚 Supported Data Structures

### 1. Arrays

- Array traversal
- Element insertion
- Element deletion
- Element searching
- Element updating
- Linear search
- Binary search
- Bubble sort

### 2. Stack

- Push
- Pop
- Peek
- Stack traversal
- Stack overflow and underflow handling

### 3. Queue

- Linear Queue
- Circular Queue
- Priority Queue
- Double-Ended Queue (Deque)
- Enqueue and dequeue operations
- Front and rear visualization

### 4. Linked List

- Singly Linked List
- Doubly Linked List
- Circular Singly Linked List
- Circular Doubly Linked List
- Insertion and deletion
- Searching
- Node traversal
- Pointer visualization

### 5. HashMap

- Key-value insertion
- Key searching
- Key deletion
- Hash function visualization
- Collision detection
- Collision handling
- Bucket visualization

### 6. Trees

- Binary Tree
- Binary Search Tree (BST)
- AVL Tree
- Red-Black Tree
- Trie (Prefix Tree)
- Node insertion
- Node deletion
- Node searching
- Tree traversal
- Tree rotations
- Tree balancing

### 7. Heap

- Min Heap
- Max Heap
- Heap insertion
- Heap deletion
- Heapify
- Heap Sort
- Array and tree representation

### 8. Graph

- Directed Graph
- Undirected Graph
- Weighted Graph
- Unweighted Graph
- Vertex insertion and deletion
- Edge insertion and deletion
- Edge weight modification
- Draggable vertices
- Random graph generation
- Adjacency Matrix
- Adjacency List
- Vertex degree calculation

## 🧠 Supported Algorithms

| Category | Algorithms |
|---|---|
| Searching | Linear Search, Binary Search |
| Sorting | Bubble Sort, Heap Sort |
| Graph Traversal | Breadth-First Search (BFS), Depth-First Search (DFS) |
| Graph Connectivity | Connected Components, Weakly Connected Components |
| Strong Connectivity | Kosaraju's Algorithm |
| Graph Analysis | Directed and Undirected Cycle Detection |
| Topological Sorting | Kahn's Algorithm |
| Tree Operations | Tree Traversal, Searching, Balancing |
| Heap Operations | Min Heapify, Max Heapify |

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, layouts and animations |
| JavaScript (ES6+) | Data structures, algorithms and application logic |
| Bootstrap | UI components and responsive layouts |
| SVG | Graph and tree visualization |
| Git | Version control |
| GitHub | Source code management |

## 🏗️ Project Architecture

The project follows a modular architecture that separates data structure logic, visualization rendering, user interactions, and algorithm execution.

### Model Layer

Responsible for maintaining data structures, implementing operations, and generating algorithm states.

### Renderer Layer

Responsible for displaying data structures, updating visual elements, and highlighting algorithm operations.

### Controller Layer

Responsible for handling user inputs, managing animation execution, validating operations, and coordinating models with renderers.

## 📂 Folder Structure

```
DSA-Visualizer/
│
├── index.html
├── visualizer.html
├── README.md
│
├── css/
│   └── structures/
│       ├── stack.css
│       ├── array.css
│       ├── heap.css
│       ├── graph.css
│       ├── graph-traversal.css
│       └── graph-analysis.css
│
└── js/
    ├── visualizer.js
    │
    ├── utils/
    │   └── algorithm-controller.js
    │
    └── structures/
        ├── stack/
        ├── array/
        ├── queue/
        ├── linked-list/
        ├── hashmap/
        ├── tree/
        ├── heap/
        └── graph/
            ├── graph-model.js
            ├── graph-renderer.js
            ├── graph.js
            ├── bfs.js
            ├── dfs.js
            ├── graph-traversal.js
            ├── connected-components.js
            ├── cycle-detection.js
            ├── topological-sort.js
            └── graph-analysis.js
```

## ⚙️ Getting Started

### Prerequisites

- Modern web browser
- Git
- Visual Studio Code (recommended)
- Live Server extension (recommended)

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/mruduljade12/DSA-Visualizer.git
```

**Step 2: Navigate to the project directory**

```bash
cd DSA-Visualizer
```

**Step 3: Open the project in VS Code**

```bash
code .
```

**Step 4: Run the application**

Open `index.html` using the Live Server extension or directly in your web browser.

No additional package installation, database configuration, or backend setup is required.

## 🎮 How to Use

1. Open the application.
2. Select a data structure from the dashboard.
3. Enter custom values or generate sample data.
4. Select an operation or algorithm.
5. Observe the visualization and animations.
6. Follow the highlighted pseudocode.
7. Adjust the animation speed as required.
8. Review the operation history and complexity information.

## 📊 Complexity Analysis

The application provides time and space complexity information to help users understand algorithm efficiency.

| Algorithm | Time Complexity | Auxiliary Space |
|---|---|---|
| Linear Search | O(n) | O(1) |
| Binary Search | O(log n) | O(1) |
| Bubble Sort | O(n²) | O(1) |
| Heap Sort | O(n log n) | O(1) |
| BFS | O(V + E) | O(V) |
| DFS | O(V + E) | O(V) |
| Connected Components | O(V + E) | O(V) |
| Cycle Detection | O(V + E) | O(V) |
| Kosaraju's Algorithm | O(V + E) | O(V + E) |
| Topological Sort | O(V + E) | O(V) |

Complexities refer to standard algorithm implementations using appropriate data structures. Animation snapshots and visualization rendering may require additional time and memory.

## 🎯 Project Objectives

- Make Data Structures and Algorithms easier to understand.
- Bridge the gap between theoretical knowledge and practical implementation.
- Provide an interactive learning platform for computer science students.
- Demonstrate algorithm execution through visual animations.
- Help students prepare for technical interviews and coding assessments.
- Demonstrate modular JavaScript development and frontend engineering skills.

## 👥 Target Audience

- Computer Science and IT students
- Engineering students
- Beginner programmers
- Software developers
- Coding interview candidates
- Competitive programming beginners
- Teachers and educators

## 📸 Screenshots

Screenshots of the homepage, visualization dashboard, data structures, and graph algorithms will be added after final UI testing.

## 🔮 Future Enhancements

- Dijkstra's Algorithm
- Bellman-Ford Algorithm
- Floyd-Warshall Algorithm
- Prim's Algorithm
- Kruskal's Algorithm
- Quick Sort
- Merge Sort
- Dynamic Programming Visualization
- Algorithm comparison dashboard
- Interactive DSA quizzes
- Multiple programming language code examples
- Graph import and export
- Dark and light themes

## 🧪 Testing

The application should be tested for:

- Functional correctness
- Input validation
- Boundary value conditions
- Algorithm correctness
- Animation consistency
- UI responsiveness
- Cross-browser compatibility
- Error handling
- Data structure integrity

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a new feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push your changes.

```bash
git push origin feature/new-feature
```

5. Create a pull request.

## 👨‍💻 Author

**Mrudul Jade**

- Bachelor of Engineering — Computer Science
- Gharda Institute of Technology
- Software Developer
- GitHub: [mruduljade12](https://github.com/mruduljade12)

## 📄 License

A project license has not yet been specified. Refer to the repository's LICENSE file if one is added.

## ⭐ Support

If you find this project helpful, consider giving the repository a star.

**Learn Visually. Understand Deeply. Code Confidently.**
