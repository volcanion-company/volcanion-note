/**
 * GraphContext - React Context for Graph State Management
 * 
 * Provides access to graph state and update functions
 * Allows components to update nodes and edges from anywhere
 */

'use client';

import { createContext, useContext, useCallback, ReactNode, useRef } from 'react';
import { Edge, Node } from '@xyflow/react';
import { GraphNode, GraphEdge } from '@/lib/types/graph';

interface GraphContextValue {
  registerStateSetters: (
    setNodes: React.Dispatch<React.SetStateAction<Node[]>>,
    setEdges: React.Dispatch<React.SetStateAction<Edge[]>>
  ) => void;
  syncEdges: (edges: Edge[]) => void;
  updateNodeData: (nodeId: string, updates: Partial<GraphNode>) => void;
  updateEdgeData: (edgeId: string, updates: Partial<GraphEdge>) => void;
  getEdge: (edgeId: string) => Edge | null;
}

const GraphContext = createContext<GraphContextValue | null>(null);

interface GraphProviderProps {
  children: ReactNode;
}

export function GraphProvider({ children }: GraphProviderProps) {
  const setNodesRef = useRef<React.Dispatch<React.SetStateAction<Node[]>> | null>(null);
  const setEdgesRef = useRef<React.Dispatch<React.SetStateAction<Edge[]>> | null>(null);
  const edgesRef = useRef<Edge[]>([]);

  const registerStateSetters = useCallback(
    (
      setNodes: React.Dispatch<React.SetStateAction<Node[]>>,
      setEdges: React.Dispatch<React.SetStateAction<Edge[]>>
    ) => {
      setNodesRef.current = setNodes;
      setEdgesRef.current = setEdges;
    },
    []
  );

  const syncEdges = useCallback((edges: Edge[]) => {
    edgesRef.current = edges;
    console.log('✅ Synced edges to context:', edges.length);
  }, []);

  const updateNodeData = useCallback(
    (nodeId: string, updates: Partial<GraphNode>) => {
      if (!setNodesRef.current) {
        console.warn('setNodes not registered yet');
        return;
      }

      setNodesRef.current((nodes) =>
        nodes.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: {
                ...node.data,
                ...updates,
              },
            };
          }
          return node;
        })
      );
    },
    []
  );

  const updateEdgeData = useCallback(
    (edgeId: string, updates: Partial<GraphEdge>) => {
      if (!setEdgesRef.current) {
        console.warn('setEdges not registered yet');
        return;
      }

      console.log('🔄 Updating edge data:', edgeId, updates);

      setEdgesRef.current((edges) =>
        edges.map((edge) => {
          if (edge.id === edgeId) {
            // Update edge data
            const updatedEdge = {
              ...edge,
              data: {
                ...edge.data,
                ...updates,
              },
            };

            // Update visual style based on new properties
            const arrowType = updates.arrowType || edge.data?.arrowType || 'one-way';
            const lineStyle = updates.lineStyle || edge.data?.lineStyle || 'solid';

            // Calculate markers with url() format
            const markerEnd = arrowType === 'one-way' || arrowType === 'two-way' ? 'url(#arrowEnd)' : undefined;
            const markerStart = arrowType === 'two-way' ? 'url(#arrowStart)' : undefined;

            // Calculate stroke dash array
            const strokeDasharray =
              lineStyle === 'dashed' ? '8,4' : lineStyle === 'dotted' ? '2,2' : undefined;

            const result = {
              ...updatedEdge,
              markerEnd,
              markerStart,
              style: {
                ...updatedEdge.style,
                strokeDasharray,
              },
            };
            
            console.log('✅ Edge updated:', result);
            return result;
          }
          return edge;
        })
      );
    },
    []
  );

  const getEdge = useCallback((edgeId: string) => {
    console.log('🔍 getEdge called with:', edgeId);
    console.log('📦 Current edgesRef:', edgesRef.current);
    const edge = edgesRef.current.find((e) => e.id === edgeId);
    console.log('✅ Found edge:', edge);
    return edge || null;
  }, []);

  return (
    <GraphContext.Provider value={{ registerStateSetters, syncEdges, updateNodeData, updateEdgeData, getEdge }}>
      {children}
    </GraphContext.Provider>
  );
}

export function useGraphContext() {
  const context = useContext(GraphContext);
  if (!context) {
    throw new Error('useGraphContext must be used within GraphProvider');
  }
  return context;
}
