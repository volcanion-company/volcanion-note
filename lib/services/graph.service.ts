/**
 * Graph Service - Data transformation and API layer for Knowledge Graph
 * 
 * This service:
 * - Transforms note data into graph format
 * - Generates edges based on note relationships
 * - Calculates graph statistics
 * - Provides data for React Query hooks
 */

import { Note } from '@/lib/types';
import { GraphNode, GraphEdge, GraphData, GraphStats } from '@/lib/types/graph';

/**
 * Transform notes into graph nodes
 */
export function transformNotesToNodes(notes: Note[]): GraphNode[] {
  return notes.map((note) => ({
    id: note.id,
    title: note.title,
    tags: note.tags,
    createdAt: note.createdAt.toISOString(),
    updatedAt: note.updatedAt.toISOString(),
    weight: calculateNodeWeight(note),
  }));
}

/**
 * Calculate node importance based on various factors
 */
function calculateNodeWeight(note: Note): number {
  let weight = 1;
  
  // More tags = more important
  weight += note.tags.length * 0.5;
  
  // Pinned notes are important
  if (note.isPinned) {
    weight += 2;
  }
  
  // Longer content = more important
  const contentLength = note.content.length;
  if (contentLength > 1000) weight += 1;
  if (contentLength > 5000) weight += 2;
  
  return weight;
}

/**
 * Generate edges based on note relationships
 * 
 * This function creates edges by:
 * 1. Tag similarity (notes sharing tags)
 * 2. Wiki-style links [[Note Title]]
 * 3. Reference patterns
 */
export function generateEdges(notes: Note[]): GraphEdge[] {
  const edges: GraphEdge[] = [];
  const noteMap = new Map(notes.map((n) => [n.id, n]));
  
  // Generate tag-based edges
  const tagGroups = new Map<string, string[]>();
  notes.forEach((note) => {
    note.tags.forEach((tag: string) => {
      if (!tagGroups.has(tag)) {
        tagGroups.set(tag, []);
      }
      tagGroups.get(tag)!.push(note.id);
    });
  });
  
  // Create edges between notes sharing tags
  tagGroups.forEach((noteIds, tag: string) => {
    for (let i = 0; i < noteIds.length; i++) {
      for (let j = i + 1; j < noteIds.length; j++) {
        edges.push({
          source: noteIds[i],
          target: noteIds[j],
          type: 'tag',
          arrowType: 'none', // Tag connections are bidirectional but no arrow
          lineStyle: 'dashed', // Tag edges use dashed lines
        });
      }
    }
  });
  
  // Generate link-based edges (wiki-style [[links]])
  notes.forEach((note) => {
    const linkMatches = note.content.matchAll(/\[\[([^\]]+)\]\]/g);
    
    for (const match of linkMatches) {
      const linkedTitle = match[1];
      const linkedNote = notes.find((n) => n.title === linkedTitle);
      
      if (linkedNote && linkedNote.id !== note.id) {
        edges.push({
          source: note.id,
          target: linkedNote.id,
          type: 'link',
          arrowType: 'one-way', // Wiki links are directional
          lineStyle: 'solid', // Link edges use solid lines
        });
      }
    }
  });
  
  // Remove duplicate edges
  const uniqueEdges = edges.filter(
    (edge, index, self) =>
      index ===
      self.findIndex(
        (e) =>
          (e.source === edge.source && e.target === edge.target) ||
          (e.source === edge.target && e.target === edge.source)
      )
  );
  
  return uniqueEdges;
}

/**
 * Build complete graph data from notes
 */
export function buildGraphData(notes: Note[]): GraphData {
  return {
    nodes: transformNotesToNodes(notes),
    edges: generateEdges(notes),
  };
}

/**
 * Calculate graph statistics
 */
export function calculateGraphStats(graphData: GraphData): GraphStats {
  const { nodes, edges } = graphData;
  
  // Count connections per node
  const connectionCounts = new Map<string, number>();
  nodes.forEach((node) => connectionCounts.set(node.id, 0));
  
  edges.forEach((edge) => {
    connectionCounts.set(edge.source, (connectionCounts.get(edge.source) || 0) + 1);
    connectionCounts.set(edge.target, (connectionCounts.get(edge.target) || 0) + 1);
  });
  
  const orphanNodes = Array.from(connectionCounts.values()).filter((count) => count === 0).length;
  
  const totalConnections = Array.from(connectionCounts.values()).reduce((sum, count) => sum + count, 0);
  const averageConnections = nodes.length > 0 ? totalConnections / nodes.length : 0;
  
  // Find most connected node
  let mostConnectedNode: GraphStats['mostConnectedNode'] = null;
  let maxConnections = 0;
  
  connectionCounts.forEach((count, nodeId) => {
    if (count > maxConnections) {
      maxConnections = count;
      const node = nodes.find((n) => n.id === nodeId);
      if (node) {
        mostConnectedNode = {
          id: nodeId,
          title: node.title,
          connections: count,
        };
      }
    }
  });
  
  return {
    totalNodes: nodes.length,
    totalEdges: edges.length,
    orphanNodes,
    averageConnections,
    mostConnectedNode,
  };
}

/**
 * Filter graph data based on filter state
 */
export function filterGraphData(
  graphData: GraphData,
  filters: {
    selectedTags?: string[];
    dateRange?: { start: Date | null; end: Date | null };
    minConnections?: number;
    maxConnections?: number | null;
    showOrphanNodes?: boolean;
    searchQuery?: string;
  }
): GraphData {
  let filteredNodes = [...graphData.nodes];
  
  // Filter by tags
  if (filters.selectedTags && filters.selectedTags.length > 0) {
    filteredNodes = filteredNodes.filter((node) =>
      node.tags.some((tag) => filters.selectedTags!.includes(tag))
    );
  }
  
  // Filter by date range
  if (filters.dateRange?.start || filters.dateRange?.end) {
    filteredNodes = filteredNodes.filter((node) => {
      const nodeDate = new Date(node.updatedAt);
      if (filters.dateRange!.start && nodeDate < filters.dateRange!.start) return false;
      if (filters.dateRange!.end && nodeDate > filters.dateRange!.end) return false;
      return true;
    });
  }
  
  // Filter by search query
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filteredNodes = filteredNodes.filter((node) =>
      node.title.toLowerCase().includes(query) ||
      node.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }
  
  // Get filtered node IDs
  const filteredNodeIds = new Set(filteredNodes.map((n) => n.id));
  
  // Filter edges to only include filtered nodes
  let filteredEdges = graphData.edges.filter(
    (edge) => filteredNodeIds.has(edge.source) && filteredNodeIds.has(edge.target)
  );
  
  // Calculate connections for each node
  const connectionCounts = new Map<string, number>();
  filteredNodes.forEach((node) => connectionCounts.set(node.id, 0));
  filteredEdges.forEach((edge) => {
    connectionCounts.set(edge.source, (connectionCounts.get(edge.source) || 0) + 1);
    connectionCounts.set(edge.target, (connectionCounts.get(edge.target) || 0) + 1);
  });
  
  // Filter by connection count
  if (filters.minConnections !== undefined || filters.maxConnections !== undefined) {
    filteredNodes = filteredNodes.filter((node) => {
      const count = connectionCounts.get(node.id) || 0;
      if (filters.minConnections !== undefined && count < filters.minConnections) return false;
      if (filters.maxConnections !== undefined && filters.maxConnections !== null && count > filters.maxConnections) return false;
      return true;
    });
    
    const finalNodeIds = new Set(filteredNodes.map((n) => n.id));
    filteredEdges = filteredEdges.filter(
      (edge) => finalNodeIds.has(edge.source) && finalNodeIds.has(edge.target)
    );
  }
  
  // Filter orphan nodes if requested
  if (filters.showOrphanNodes === false) {
    filteredNodes = filteredNodes.filter((node) => (connectionCounts.get(node.id) || 0) > 0);
  }
  
  return {
    nodes: filteredNodes,
    edges: filteredEdges,
  };
}

/**
 * Get connected nodes for a specific node
 */
export function getConnectedNodes(nodeId: string, graphData: GraphData): string[] {
  const connectedIds = new Set<string>();
  
  graphData.edges.forEach((edge) => {
    if (edge.source === nodeId) {
      connectedIds.add(edge.target);
    } else if (edge.target === nodeId) {
      connectedIds.add(edge.source);
    }
  });
  
  return Array.from(connectedIds);
}
