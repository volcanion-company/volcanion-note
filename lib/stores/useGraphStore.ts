/**
 * Graph Store - Zustand state management for Knowledge Graph
 * 
 * This store manages:
 * - Node selection and hover states
 * - Filter configurations
 * - Layout options
 * - UI drawer states
 */

import { create } from 'zustand';
import { GraphStoreState, GraphFilterState, GraphLayoutOptions } from '@/lib/types/graph';

/**
 * Default filter state
 */
const defaultFilters: GraphFilterState = {
  selectedTags: [],
  dateRange: {
    start: null,
    end: null,
  },
  minConnections: 0,
  maxConnections: null,
  showOrphanNodes: true,
  showBacklinks: true,
  searchQuery: '',
};

/**
 * Default layout options
 */
const defaultLayoutOptions: GraphLayoutOptions = {
  algorithm: 'force',
  nodeSpacing: 150,
  edgeLength: 200,
  animated: true,
};

/**
 * Current layout type
 */
export type LayoutType = 'force-directed' | 'hierarchical' | 'circular';

/**
 * Graph Store Hook
 */
export const useGraphStore = create<GraphStoreState>((set) => ({
  // Initial state
  selectedNodeId: null,
  hoveredNodeId: null,
  selectedEdgeId: null,
  filters: defaultFilters,
  layoutOptions: defaultLayoutOptions,
  layoutType: 'force-directed' as LayoutType,
  isFilterDrawerOpen: false,
  isDetailsDrawerOpen: false,

  // Actions
  setSelectedNode: (nodeId) => 
    set({ 
      selectedNodeId: nodeId,
      selectedEdgeId: null, // Deselect edge when node is selected
      isDetailsDrawerOpen: nodeId !== null, // Auto-open details when node selected
    }),

  setHoveredNode: (nodeId) => 
    set({ hoveredNodeId: nodeId }),

  setSelectedEdge: (edgeId: string | null) =>
    set({ 
      selectedEdgeId: edgeId,
      selectedNodeId: null, // Deselect node when edge is selected
      isDetailsDrawerOpen: edgeId !== null, // Auto-open details when edge selected
    }),

  updateFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  updateLayoutOptions: (options) =>
    set((state) => ({
      layoutOptions: { ...state.layoutOptions, ...options },
    })),

  setLayoutType: (layoutType: LayoutType) =>
    set({ layoutType }),

  toggleFilterDrawer: () =>
    set((state) => ({
      isFilterDrawerOpen: !state.isFilterDrawerOpen,
    })),

  toggleDetailsDrawer: () =>
    set((state) => ({
      isDetailsDrawerOpen: !state.isDetailsDrawerOpen,
    })),

  resetFilters: () =>
    set({
      filters: defaultFilters,
    }),

  updateEdge: (edgeId: string, updates: { sourceHandle?: string; targetHandle?: string }) => {
    // This will be handled by React Flow state
    // Store can track custom edge metadata if needed
    console.log('Edge updated:', edgeId, updates);
  },
}));
