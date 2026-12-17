// Навчальна мережа: вершини — пункти логістичної мережі, ваги ребер — умовні відстані.
const NODES = [
  { id: 0, name: 'Київ',    x: 300, y: 70  },
  { id: 1, name: 'Полтава', x: 500, y: 120 },
  { id: 2, name: 'Харків',  x: 600, y: 230 },
  { id: 3, name: 'Дніпро',  x: 470, y: 310 },
  { id: 4, name: 'Одеса',   x: 150, y: 330 },
  { id: 5, name: 'Херсон',  x: 300, y: 400 },
  { id: 6, name: 'Вінниця', x: 90,  y: 170 },
];
const EDGES = [
  [0, 1, 7], [0, 6, 4], [0, 3, 12], [1, 2, 5], [1, 3, 6],
  [2, 3, 8], [3, 5, 9], [4, 5, 5], [4, 6, 10], [5, 6, 13], [0, 4, 15],
];

// Алгоритм Дейкстри, що повертає послідовність кроків для візуалізації.
function dijkstraSteps(n, edges, source) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b, w] of edges) { adj[a].push([b, w]); adj[b].push([a, w]); }
  const dist = Array(n).fill(Infinity);
  const prev = Array(n).fill(-1);
  const done = Array(n).fill(false);
  dist[source] = 0;
  const steps = [{ dist: dist.slice(), prev: prev.slice(), done: done.slice(), current: -1, updated: [] }];
  for (let k = 0; k < n; k++) {
    let u = -1;
    for (let i = 0; i < n; i++)
      if (!done[i] && dist[i] < Infinity && (u === -1 || dist[i] < dist[u])) u = i;
    if (u === -1) break;
    done[u] = true;
    const updated = [];
    for (const [v, w] of adj[u]) {
      if (!done[v] && dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; updated.push(v); }
    }
    steps.push({ dist: dist.slice(), prev: prev.slice(), done: done.slice(), current: u, updated });
  }
  return steps;
}

function pathTo(prev, target) {
  const p = [];
  for (let v = target; v !== -1; v = prev[v]) p.unshift(v);
  return p;
}

if (typeof module !== 'undefined') module.exports = { NODES, EDGES, dijkstraSteps, pathTo };
