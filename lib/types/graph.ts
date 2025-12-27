/**
 * Knowledge Graph Type Definitions
 * 
 * This file contains all type definitions for the Knowledge Graph module.
 * Types are separated from implementation to maintain clean architecture.
 */

/**
 * Graph Node represents a note in the knowledge graph
 */
export interface GraphNode {
  id: string;
  title: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  weight?: number; // Importance/centrality score
  nodeShape?: 'circle' | 'rectangle'; // Visual shape of the node
}

/**
 * Graph Edge represents a connection between two notes
 */
export interface GraphEdge {
  source: string;
  target: string;
  type: 'link' | 'tag' | 'reference';
  // Edge styling
  arrowType?: 'none' | 'one-way' | 'two-way'; // Arrow direction
  lineStyle?: 'solid' | 'dashed' | 'dotted'; // Line pattern
  sourceHandle?: string; // Source connection point
  targetHandle?: string; // Target connection point
}

/**
 * Graph Data contains all nodes and edges for visualization
 */
export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

/**
 * Filter State for controlling graph visibility
 */
export interface GraphFilterState {
  // Tag filters
  selectedTags: string[];
  
  // Time range filters
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  
  // Connectivity filters
  minConnections: number;
  maxConnections: number | null;
  
  // Display options
  showOrphanNodes: boolean; // Nodes with no connections
  showBacklinks: boolean;   // Show bidirectional connections
  
  // Search
  searchQuery: string;
}

/**
 * Graph Layout Options for visualization configuration
 */
export interface GraphLayoutOptions {
  algorithm: 'force' | 'hierarchical' | 'circular';
  nodeSpacing: number;
  edgeLength: number;
  animated: boolean;
}

/**
 * Graph Store State - managed by Zustand
 */
export interface GraphStoreState {
  // Selection
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  selectedEdgeId: string | null;
  
  // Filters
  filters: GraphFilterState;
  
  // Layout
  layoutOptions: GraphLayoutOptions;
  layoutType: 'force-directed' | 'hierarchical' | 'circular';
  
  // UI State
  isFilterDrawerOpen: boolean;
  isDetailsDrawerOpen: boolean;
  
  // Actions
  setSelectedNode: (nodeId: string | null) => void;
  setHoveredNode: (nodeId: string | null) => void;
  setSelectedEdge: (edgeId: string | null) => void;
  updateFilters: (filters: Partial<GraphFilterState>) => void;
  updateLayoutOptions: (options: Partial<GraphLayoutOptions>) => void;
  setLayoutType: (layoutType: 'force-directed' | 'hierarchical' | 'circular') => void;
  toggleFilterDrawer: () => void;
  toggleDetailsDrawer: () => void;
  resetFilters: () => void;
}

/**
 * React Flow Node Data - extends GraphNode for React Flow
 * Must be a Record type for React Flow compatibility
 */
export type ReactFlowNodeData = GraphNode & {
  isHighlighted?: boolean;
  isConnectedToSelected?: boolean;
  [key: string]: unknown;
}

/**
 * Graph Statistics for UI display
 */
export interface GraphStats {
  totalNodes: number;
  totalEdges: number;
  orphanNodes: number;
  averageConnections: number;
  mostConnectedNode: {
    id: string;
    title: string;
    connections: number;
  } | null;
}

/**
 * AI Suggested Link - placeholder for future AI integration
 */
export interface SuggestedLink {
  sourceId: string;
  targetId: string;
  confidence: number; // 0-1
  reason: string;
  enabled?: boolean; // Flag to toggle AI suggestions
}
