class Graph {
  constructor(directed = false) {
    // Map pour stocker les listes d'adjacence
    this.adjList = new Map(); // Map pour stocker les listes d'adjacence
    this.directed = directed; // Indique si le graphe est orienté ou non
  }

  // Ajouter un sommet si absent
  addVertex(v) {
    if (!this.adjList.has(v)) {
      // Vérifier si le sommet existe déjà
      this.adjList.set(v, []); // Initialiser la liste d'adjacence pour ce sommet
    }
  }

  // Ajouter une arête
  addEdge(v1, v2) {
    this.addVertex(v1); // Assurer que les sommets existent
    this.addVertex(v2); // Assurer que les sommets existent

    this.adjList.get(v1).push(v2); // ajouter l'arête v1 -> v2

    // si non orienté, on ajoute aussi l'inverse
    if (!this.directed) {
      this.adjList.get(v2).push(v1); // ajouter l'arête v2 -> v1 pour les graphes non orientés
    }
  }

  // Supprimer une arête
  removeEdge(v1, v2) {
    if (this.adjList.has(v1)) {
      this.adjList.set(
        v1,
        this.adjList.get(v1).filter((v) => v !== v2), // supprimer l'arête v1 -> v2
      );
    }

    if (!this.directed && this.adjList.has(v2)) {
      this.adjList.set(
        v2,
        this.adjList.get(v2).filter((v) => v !== v1), // supprimer l'arête v2 -> v1
      );
    }
  }

  // Vérifier si une arête existe
  hasEdge(v1, v2) {
    return this.adjList.get(v1)?.includes(v2) || false; // vérifier l'arête v1 -> v2
  }

  // Afficher le graphe
  printGraph() {
    for (let [vertex, neighbors] of this.adjList) {
      console.log(`${vertex} -> ${neighbors.join(", ")}`);
    }
  }

  // DFS (Depth First Search)
  dfs(start) {
    const visited = new Set();
    const result = [];

    const dfsHelper = (v) => {
      visited.add(v);
      result.push(v);

      for (let neighbor of this.adjList.get(v) || []) {
        if (!visited.has(neighbor)) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(start);
    console.log("DFS:", result.join(" -> "));
  }

  // BFS (Breadth First Search)
  bfs(start) {
    const visited = new Set();
    const queue = [start];
    const result = [];

    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjList.get(vertex) || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log("BFS:", result.join(" -> "));
  }
}

// Test du graphe (3 sommets)

const g = new Graph(false); // false = non orienté

// création du graphe
g.addEdge("A", "B");
g.addEdge("A", "C");
g.addEdge("B", "C");

console.log("=== Graph ===");
g.printGraph(); // Affiche le graphe

console.log("\n=== Edge Check ===");
console.log("A -> B :", g.hasEdge("A", "B"));
console.log("B -> A :", g.hasEdge("B", "A"));

console.log("\n=== DFS ===");
g.dfs("A");

console.log("\n=== BFS ===");
g.bfs("A");

// Exemple de sortie attendue
// === Graph ===
// A -> B, C
// B -> A, C
// C -> A, B

// === Edge Check ===
// A -> B : true
// B -> A : true

// === DFS ===
// DFS: A -> B -> C

// === BFS ===
// BFS: A -> B -> C
