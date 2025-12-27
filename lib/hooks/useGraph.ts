/**
 * Graph Hooks - React Query hooks for Knowledge Graph
 * 
 * These hooks provide:
 * - Graph data fetching with caching
 * - Real-time updates when notes change
 * - Filtered graph data based on user selections
 */

import { useQuery } from '@tanstack/react-query';
import { useNotes } from './useNotes';
import { GraphData, GraphStats } from '@/lib/types/graph';
import {
  buildGraphData,
  calculateGraphStats,
  filterGraphData,
  getConnectedNodes,
} from '@/lib/services/graph.service';
import { useGraphStore } from '@/lib/stores/useGraphStore';
import { useMemo } from 'react';

/**
 * Fetch and build graph data from notes
 */
export function useGraphData() {
  const { data: notesResponse, isLoading, error } = useNotes();
  
  return useQuery({
    queryKey: ['graph', 'data'],
    queryFn: () => {
      if (!notesResponse?.data) {
        return { nodes: [], edges: [] };
      }
      return buildGraphData(notesResponse.data);
    },
    enabled: !!notesResponse?.data,
    staleTime: 60 * 1000, // 1 minute
  });
}

/**
 * Get filtered graph data based on current filter state
 */
export function useFilteredGraphData() {
  const { data: graphData, isLoading } = useGraphData();
  const filters = useGraphStore((state) => state.filters);
  
  const filteredData = useMemo(() => {
    if (!graphData) return { nodes: [], edges: [] };
    
    return filterGraphData(graphData, filters);
  }, [graphData, filters]);
  
  return {
    data: filteredData,
    isLoading,
  };
}

/**
 * Calculate graph statistics
 */
export function useGraphStats() {
  const { data: graphData, isLoading } = useFilteredGraphData();
  
  const stats = useMemo(() => {
    if (!graphData) {
      return {
        totalNodes: 0,
        totalEdges: 0,
        orphanNodes: 0,
        averageConnections: 0,
        mostConnectedNode: null,
      };
    }
    
    return calculateGraphStats(graphData);
  }, [graphData]);
  
  return {
    stats,
    isLoading,
  };
}

/**
 * Get nodes connected to currently selected node
 */
export function useConnectedNodes() {
  const { data: graphData } = useGraphData();
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  
  const connectedNodeIds = useMemo(() => {
    if (!graphData || !selectedNodeId) return [];
    
    return getConnectedNodes(selectedNodeId, graphData);
  }, [graphData, selectedNodeId]);
  
  return connectedNodeIds;
}

/**
 * Get all unique tags from graph nodes
 */
export function useGraphTags() {
  const { data: graphData } = useGraphData();
  
  const tags = useMemo(() => {
    if (!graphData) return [];
    
    const tagSet = new Set<string>();
    graphData.nodes.forEach((node) => {
      node.tags.forEach((tag) => tagSet.add(tag));
    });
    
    return Array.from(tagSet).sort();
  }, [graphData]);
  
  return tags;
}

/**
 * Hook for AI suggested links (placeholder for future implementation)
 * 
 * This hook is prepared for AI integration but currently returns empty array.
 * Future implementation will call AI service to suggest potential links.
 */
export function useSuggestedLinks() {
  const { data: graphData } = useGraphData();
  
  // TODO: Integrate with AI service
  // const { data: suggestions } = useQuery({
  //   queryKey: ['graph', 'suggestions'],
  //   queryFn: () => aiService.suggestLinks(graphData),
  //   enabled: !!graphData && aiEnabled,
  // });
  
  return {
    suggestions: [], // Placeholder
    isLoading: false,
    isEnabled: false, // Flag to enable/disable AI suggestions
  };
}
