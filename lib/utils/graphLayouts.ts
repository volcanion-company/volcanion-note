/**
 * Graph Layout Algorithms
 * 
 * This file provides various layout algorithms for positioning nodes in a graph:
 * - Force-directed layout: Simulates physical forces between nodes
 * - Hierarchical layout: Arranges nodes in levels based on dependencies
 * - Circular layout: Places nodes evenly around a circle
 */

export type LayoutType = 'force-directed' | 'hierarchical' | 'circular';

export interface LayoutNode {
  id: string;
}

export interface LayoutEdge {
  source: string;
  target: string;
}

export interface Position {
  x: number;
  y: number;
}

/**
 * Force-Directed Layout (Fruchterman-Reingold algorithm)
 * Simulates attractive forces along edges and repulsive forces between all nodes
 */
export function forceDirectedLayout(
  nodes: LayoutNode[],
  edges: LayoutEdge[],
  options: {
    width?: number;
    height?: number;
    iterations?: number;
    k?: number; // Optimal distance between nodes
    gravity?: number; // Pull towards center
  } = {}
): Map<string, Position> {
  const {
    width = 800,
    height = 600,
    iterations = 50,
    k = Math.sqrt((width * height) / nodes.length),
    gravity = 0.1,
  } = options;

  const positions = new Map<string, Position>();
  const velocities = new Map<string, Position>();
  const centerX = width / 2;
  const centerY = height / 2;

  // Initialize random positions
  nodes.forEach((node) => {
    positions.set(node.id, {
      x: centerX + (Math.random() - 0.5) * width * 0.5,
      y: centerY + (Math.random() - 0.5) * height * 0.5,
    });
    velocities.set(node.id, { x: 0, y: 0 });
  });

  // Build adjacency map for faster edge lookup
  const adjacencyMap = new Map<string, Set<string>>();
  edges.forEach((edge) => {
    if (!adjacencyMap.has(edge.source)) {
      adjacencyMap.set(edge.source, new Set());
    }
    if (!adjacencyMap.has(edge.target)) {
      adjacencyMap.set(edge.target, new Set());
    }
    adjacencyMap.get(edge.source)!.add(edge.target);
    adjacencyMap.get(edge.target)!.add(edge.source);
  });

  // Simulation iterations
  for (let iter = 0; iter < iterations; iter++) {
    const forces = new Map<string, Position>();
    
    // Initialize forces
    nodes.forEach((node) => {
      forces.set(node.id, { x: 0, y: 0 });
    });

    // Calculate repulsive forces between all nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const node1 = nodes[i];
        const node2 = nodes[j];
        const pos1 = positions.get(node1.id)!;
        const pos2 = positions.get(node2.id)!;

        const dx = pos1.x - pos2.x;
        const dy = pos1.y - pos2.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 0.01;

        // Repulsive force (Coulomb's law)
        const repulsionForce = (k * k) / distance;
        const fx = (dx / distance) * repulsionForce;
        const fy = (dy / distance) * repulsionForce;

        const force1 = forces.get(node1.id)!;
        const force2 = forces.get(node2.id)!;
        force1.x += fx;
        force1.y += fy;
        force2.x -= fx;
        force2.y -= fy;
      }
    }

    // Calculate attractive forces along edges (Hooke's law)
    edges.forEach((edge) => {
      const pos1 = positions.get(edge.source);
      const pos2 = positions.get(edge.target);
      if (!pos1 || !pos2) return;

      const dx = pos2.x - pos1.x;
      const dy = pos2.y - pos1.y;
      const distance = Math.sqrt(dx * dx + dy * dy) || 0.01;

      const attractionForce = (distance * distance) / k;
      const fx = (dx / distance) * attractionForce;
      const fy = (dy / distance) * attractionForce;

      const force1 = forces.get(edge.source)!;
      const force2 = forces.get(edge.target)!;
      force1.x += fx;
      force1.y += fy;
      force2.x -= fx;
      force2.y -= fy;
    });

    // Apply gravity towards center
    nodes.forEach((node) => {
      const pos = positions.get(node.id)!;
      const force = forces.get(node.id)!;
      force.x -= (pos.x - centerX) * gravity;
      force.y -= (pos.y - centerY) * gravity;
    });

    // Update positions with cooling schedule
    const temperature = 1 - iter / iterations;
    nodes.forEach((node) => {
      const pos = positions.get(node.id)!;
      const force = forces.get(node.id)!;
      const velocity = velocities.get(node.id)!;

      // Update velocity with damping
      velocity.x = velocity.x * 0.8 + force.x * 0.1;
      velocity.y = velocity.y * 0.8 + force.y * 0.1;

      // Update position
      pos.x += velocity.x * temperature;
      pos.y += velocity.y * temperature;

      // Keep within bounds with padding
      const padding = 50;
      pos.x = Math.max(padding, Math.min(width - padding, pos.x));
      pos.y = Math.max(padding, Math.min(height - padding, pos.y));
    });
  }

  return positions;
}

/**
 * Hierarchical Layout (Sugiyama framework)
 * Arranges nodes in horizontal layers based on topological order
 */
export function hierarchicalLayout(
  nodes: LayoutNode[],
  edges: LayoutEdge[],
  options: {
    width?: number;
    height?: number;
    levelSpacing?: number;
    nodeSpacing?: number;
    direction?: 'vertical' | 'horizontal';
  } = {}
): Map<string, Position> {
  const {
    width = 800,
    height = 600,
    levelSpacing = 150,
    nodeSpacing = 100,
    direction = 'vertical',
  } = options;

  const positions = new Map<string, Position>();

  // Build adjacency lists
  const outgoing = new Map<string, string[]>();
  const incoming = new Map<string, string[]>();
  nodes.forEach((node) => {
    outgoing.set(node.id, []);
    incoming.set(node.id, []);
  });
  edges.forEach((edge) => {
    outgoing.get(edge.source)?.push(edge.target);
    incoming.get(edge.target)?.push(edge.source);
  });

  // Assign nodes to layers using topological sort
  const layers: string[][] = [];
  const assigned = new Set<string>();
  const inDegree = new Map<string, number>();
  
  nodes.forEach((node) => {
    inDegree.set(node.id, incoming.get(node.id)?.length || 0);
  });

  // Find root nodes (no incoming edges)
  let currentLayer = nodes
    .filter((node) => inDegree.get(node.id) === 0)
    .map((node) => node.id);
  
  // If no root nodes, pick nodes with minimum incoming edges
  if (currentLayer.length === 0) {
    const minInDegree = Math.min(...Array.from(inDegree.values()));
    currentLayer = nodes
      .filter((node) => inDegree.get(node.id) === minInDegree)
      .map((node) => node.id);
  }

  while (currentLayer.length > 0 || assigned.size < nodes.length) {
    if (currentLayer.length > 0) {
      layers.push([...currentLayer]);
      currentLayer.forEach((nodeId) => assigned.add(nodeId));
    }

    // Find next layer
    const nextLayer = new Set<string>();
    currentLayer.forEach((nodeId) => {
      outgoing.get(nodeId)?.forEach((targetId) => {
        if (!assigned.has(targetId)) {
          // Check if all predecessors are assigned
          const predecessors = incoming.get(targetId) || [];
          if (predecessors.every((pred) => assigned.has(pred))) {
            nextLayer.add(targetId);
          }
        }
      });
    });

    currentLayer = Array.from(nextLayer);

    // Break if no progress (cyclic graph)
    if (currentLayer.length === 0 && assigned.size < nodes.length) {
      // Add remaining unassigned nodes to a new layer
      const remaining = nodes
        .filter((node) => !assigned.has(node.id))
        .map((node) => node.id);
      if (remaining.length > 0) {
        layers.push(remaining);
        remaining.forEach((nodeId) => assigned.add(nodeId));
      }
      break;
    }
  }

  // Calculate positions based on layers
  const totalLayers = layers.length;
  const startX = 100;
  const startY = 100;

  layers.forEach((layer, layerIndex) => {
    const nodesInLayer = layer.length;
    
    layer.forEach((nodeId, nodeIndex) => {
      if (direction === 'vertical') {
        const x = startX + nodeIndex * nodeSpacing;
        const y = startY + layerIndex * levelSpacing;
        positions.set(nodeId, { x, y });
      } else {
        const x = startX + layerIndex * levelSpacing;
        const y = startY + nodeIndex * nodeSpacing;
        positions.set(nodeId, { x, y });
      }
    });
  });

  // Center the layout
  const allX = Array.from(positions.values()).map((p) => p.x);
  const allY = Array.from(positions.values()).map((p) => p.y);
  const minX = Math.min(...allX);
  const maxX = Math.max(...allX);
  const minY = Math.min(...allY);
  const maxY = Math.max(...allY);
  
  const offsetX = (width - (maxX - minX)) / 2 - minX;
  const offsetY = (height - (maxY - minY)) / 2 - minY;
  
  positions.forEach((pos) => {
    pos.x += offsetX;
    pos.y += offsetY;
  });

  return positions;
}

/**
 * Circular Layout
 * Places nodes evenly around a circle
 */
export function circularLayout(
  nodes: LayoutNode[],
  edges: LayoutEdge[],
  options: {
    width?: number;
    height?: number;
    radius?: number;
  } = {}
): Map<string, Position> {
  const {
    width = 800,
    height = 600,
    radius = Math.min(width, height) * 0.35,
  } = options;

  const positions = new Map<string, Position>();
  const centerX = width / 2;
  const centerY = height / 2;

  // Sort nodes by degree (number of connections) for better visual ordering
  const degree = new Map<string, number>();
  nodes.forEach((node) => {
    degree.set(node.id, 0);
  });
  edges.forEach((edge) => {
    degree.set(edge.source, (degree.get(edge.source) || 0) + 1);
    degree.set(edge.target, (degree.get(edge.target) || 0) + 1);
  });

  const sortedNodes = [...nodes].sort((a, b) => {
    return (degree.get(b.id) || 0) - (degree.get(a.id) || 0);
  });

  // Place nodes evenly around the circle
  sortedNodes.forEach((node, index) => {
    const angle = (index / nodes.length) * 2 * Math.PI - Math.PI / 2; // Start from top
    positions.set(node.id, {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    });
  });

  return positions;
}

/**
 * Apply a layout algorithm to calculate node positions
 */
export function applyLayout(
  nodes: LayoutNode[],
  edges: LayoutEdge[],
  layoutType: LayoutType,
  options?: {
    width?: number;
    height?: number;
  }
): Map<string, Position> {
  switch (layoutType) {
    case 'force-directed':
      return forceDirectedLayout(nodes, edges, options);
    case 'hierarchical':
      return hierarchicalLayout(nodes, edges, options);
    case 'circular':
      return circularLayout(nodes, edges, options);
    default:
      return circularLayout(nodes, edges, options);
  }
}
