/**
 * GraphCanvas - Main React Flow Canvas Component
 * 
 * This component provides the interactive graph visualization canvas.
 * Features:
 * - Pan and zoom controls
 * - Drag nodes
 * - Mini-map overview
 * - Background grid
 * - Auto-layout with force-directed algorithm
 */

'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  ConnectionMode,
  Panel,
  Connection,
  EdgeChange,
  addEdge,
  reconnectEdge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Box, useTheme } from '@mui/material';
import { GraphNode } from './GraphNode';
import { useFilteredGraphData, useConnectedNodes } from '@/lib/hooks/useGraph';
import { useGraphStore } from '@/lib/stores/useGraphStore';
import { ReactFlowNodeData } from '@/lib/types/graph';
import { useGraphContext } from '@/lib/contexts/GraphContext';
import { applyLayout } from '@/lib/utils/graphLayouts';

// Custom node types
const nodeTypes = {
  graphNode: GraphNode,
};

/**
 * Generate initial layout positions for nodes
 * Uses a simple force-directed algorithm approximation
 */
function generateLayout(
  nodes: Array<{ id: string }>,
  edges: Array<{ source: string; target: string }>
): Map<string, { x: number; y: number }> {
  const positions = new Map<string, { x: number; y: number }>();
  const centerX = 400;
  const centerY = 300;
  const radius = 200;
  
  // Initial circular layout
  nodes.forEach((node, index) => {
    const angle = (index / nodes.length) * 2 * Math.PI;
    positions.set(node.id, {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    });
  });
  
  return positions;
}

export function GraphCanvas() {
  const theme = useTheme();
  const { data: graphData } = useFilteredGraphData();
  const connectedNodeIds = useConnectedNodes();
  const { selectedNodeId, hoveredNodeId, selectedEdgeId, layoutType, setSelectedNode, setSelectedEdge } = useGraphStore();
  const { registerStateSetters, syncEdges } = useGraphContext();
  
  // Transform graph data to React Flow format
  const initialNodes = useMemo(() => {
    if (!graphData) return [];
    
    // Apply selected layout algorithm
    const positions = applyLayout(
      graphData.nodes,
      graphData.edges,
      layoutType,
      { width: 800, height: 600 }
    );
    
    return graphData.nodes.map((node): Node => {
      const position = positions.get(node.id) || { x: 0, y: 0 };
      const isHighlighted = node.id === selectedNodeId || node.id === hoveredNodeId;
      const isConnected = selectedNodeId
        ? connectedNodeIds.includes(node.id)
        : false;
      
      return {
        id: node.id,
        type: 'graphNode',
        position,
        data: {
          ...node,
          isHighlighted,
          isConnectedToSelected: isConnected,
        },
        zIndex: 10,
      };
    });
  }, [graphData, layoutType, selectedNodeId, hoveredNodeId, connectedNodeIds]);
  
  const initialEdges = useMemo(() => {
    if (!graphData) return [];
    
    return graphData.edges.map((edge): Edge => {
      const edgeId = `${edge.source}-${edge.target}`;
      const isSelected = edgeId === selectedEdgeId;
      const isHighlighted =
        edge.source === selectedNodeId ||
        edge.target === selectedNodeId ||
        edge.source === hoveredNodeId ||
        edge.target === hoveredNodeId;
      
      // Determine stroke dasharray based on line style
      let strokeDasharray: string | undefined;
      switch (edge.lineStyle) {
        case 'dashed':
          strokeDasharray = '5,5';
          break;
        case 'dotted':
          strokeDasharray = '2,3';
          break;
        case 'solid':
        default:
          strokeDasharray = undefined;
      }
      
      // Determine marker end/start based on arrow type
      let markerEnd: string | undefined;
      let markerStart: string | undefined;
      
      switch (edge.arrowType) {
        case 'one-way':
          markerEnd = 'url(#arrowEnd)';
          break;
        case 'two-way':
          markerEnd = 'url(#arrowEnd)';
          markerStart = 'url(#arrowStart)';
          break;
        case 'none':
        default:
          markerEnd = undefined;
          markerStart = undefined;
      }
      
      return {
        id: `${edge.source}-${edge.target}`,
        source: edge.source,
        target: edge.target,
        sourceHandle: edge.sourceHandle,
        targetHandle: edge.targetHandle,
        type: 'smoothstep',
        animated: isHighlighted || isSelected,
        reconnectable: true,
        selectable: true,
        selected: isSelected,
        data: {
          arrowType: edge.arrowType || 'one-way',
          lineStyle: edge.lineStyle || 'solid',
          type: edge.type,
        },
        interactionWidth: 20, // Wider click area for better UX
        style: {
          stroke: isSelected
            ? theme.palette.secondary.main
            : isHighlighted
            ? theme.palette.primary.main
            : theme.palette.divider,
          strokeWidth: isSelected ? 3 : isHighlighted ? 2 : 1,
          strokeDasharray,
        },
        markerEnd: markerEnd,
        markerStart: markerStart,
        zIndex: isSelected ? 100 : 0,
      };
    });
  }, [graphData, selectedNodeId, hoveredNodeId, selectedEdgeId, theme]);
  
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, handleEdgesChange] = useEdgesState(initialEdges);
  
  // Register state setters with GraphContext for use in other components
  useEffect(() => {
    registerStateSetters(setNodes, setEdges);
  }, [registerStateSetters, setNodes, setEdges]);
  
  // Sync edges to context so getEdge can access current edges
  useEffect(() => {
    if (edges.length > 0) {
      console.log('🔄 Syncing edges to context:', edges.length);
      syncEdges(edges);
    }
  }, [edges, syncEdges]);
  
  // Track if this is the first data load
  const hasLoadedData = useRef(false);
  
  // Initial data load - only run once
  useEffect(() => {
    if (graphData && graphData.nodes.length > 0 && !hasLoadedData.current) {
      console.log('📊 Initial graph data loaded:', graphData.nodes.length, 'nodes');
      setNodes(initialNodes);
      setEdges(initialEdges);
      hasLoadedData.current = true;
    }
  }, [graphData, initialNodes, initialEdges, setNodes, setEdges]);
  
  // Re-apply layout when layoutType changes (after initial load)
  useEffect(() => {
    if (!hasLoadedData.current || !graphData) return;
    
    console.log('🔄 Applying layout:', layoutType);
    const positions = applyLayout(
      graphData.nodes,
      graphData.edges,
      layoutType,
      { width: 800, height: 600 }
    );
    
    setNodes((nds) =>
      nds.map((node) => ({
        ...node,
        position: positions.get(node.id) || node.position,
      }))
    );
  }, [layoutType, graphData, setNodes]);
  
  // Update node highlights when selection changes
  useEffect(() => {
    if (!hasLoadedData.current) return;
    
    setNodes((nds) =>
      nds.map((node) => {
        const isHighlighted = node.id === selectedNodeId || node.id === hoveredNodeId;
        const isConnected = selectedNodeId ? connectedNodeIds.includes(node.id) : false;
        
        return {
          ...node,
          data: {
            ...node.data,
            isHighlighted,
            isConnectedToSelected: isConnected,
          },
        };
      })
    );
  }, [selectedNodeId, hoveredNodeId, connectedNodeIds, setNodes]);
  
  // Update edge styling when selection changes
  useEffect(() => {
    if (!hasLoadedData.current) return;
    
    setEdges((eds) =>
      eds.map((edge) => {
        const isSelected = edge.id === selectedEdgeId;
        const isHighlighted =
          edge.source === selectedNodeId || edge.target === selectedNodeId;
        
        const lineStyle = edge.data?.lineStyle || 'solid';
        const strokeDasharray =
          lineStyle === 'dashed' ? '8,4' : lineStyle === 'dotted' ? '2,2' : undefined;
        
        return {
          ...edge,
          selected: isSelected,
          style: {
            ...edge.style,
            stroke: isSelected
              ? theme.palette.secondary.main
              : isHighlighted
              ? theme.palette.primary.main
              : theme.palette.divider,
            strokeWidth: isSelected ? 3 : isHighlighted ? 2 : 1,
            strokeDasharray,
          },
          zIndex: isSelected ? 100 : 0,
        };
      })
    );
  }, [selectedEdgeId, selectedNodeId, theme, setEdges]);
  
  // Handle node click
  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      console.log('🖱️ Node clicked:', node.id);
      setSelectedNode(node.id);
    },
    [setSelectedNode]
  );
  
  // Handle edge click
  const onEdgeClick = useCallback(
    (_event: React.MouseEvent, edge: Edge) => {
      console.log('🖱️ Edge clicked:', edge.id);
      setSelectedEdge(edge.id);
    },
    [setSelectedEdge]
  );
  
  // Handle pane click (deselect)
  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdge(null);
  }, [setSelectedNode, setSelectedEdge]);
  
  // Handle new connection creation
  const onConnect = useCallback(
    (connection: Connection) => {
      console.log('➕ Creating new connection:', connection);
      
      const newEdge: Edge = {
        ...connection,
        id: `${connection.source}-${connection.target}-${Date.now()}`,
        type: 'smoothstep',
        animated: false,
        style: {
          stroke: theme.palette.divider,
          strokeWidth: 1,
        },
        data: {
          type: 'custom',
          arrowType: 'one-way',
          lineStyle: 'solid',
        },
      };
      
      setEdges((eds) => {
        const updated = addEdge(newEdge, eds);
        console.log('✅ Connection created. Total edges:', updated.length);
        return updated;
      });
    },
    [setEdges, theme]
  );
  
  // Handle edge reconnection (change source/target handle)
  const onReconnect = useCallback(
    (oldEdge: Edge, newConnection: Connection) => {
      console.log('🔄 Reconnecting edge:', {
        oldEdge: {
          id: oldEdge.id,
          source: oldEdge.source,
          target: oldEdge.target,
          sourceHandle: oldEdge.sourceHandle,
          targetHandle: oldEdge.targetHandle,
        },
        newConnection,
      });
      
      setEdges((eds) => {
        // Remove old edge and add updated one with same ID and properties
        const updatedEdges = eds.map((edge) => {
          if (edge.id === oldEdge.id) {
            return {
              ...edge,
              source: newConnection.source,
              target: newConnection.target,
              sourceHandle: newConnection.sourceHandle,
              targetHandle: newConnection.targetHandle,
            };
          }
          return edge;
        });
        
        console.log('✅ Edge reconnected. Total edges:', updatedEdges.length);
        console.log('Updated edge:', updatedEdges.find(e => e.id === oldEdge.id));
        return updatedEdges;
      });
    },
    [setEdges]
  );
  
  // Handle edge update (when dragging edge endpoint)
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      console.log('📝 Edges change:', changes);
      handleEdgesChange(changes);
    },
    [handleEdgesChange]
  );
  
  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.background.default,
        '& .react-flow__node': {
          borderRadius: 2,
          zIndex: 10,
        },
        '& .react-flow__edge': {
          zIndex: 0,
        },
        '& .react-flow__edge-path': {
          strokeLinecap: 'round',
        },
        '& .react-flow__handle': {
          opacity: 0.6,
          transition: 'all 0.2s ease',
          '&:hover': {
            opacity: 1,
            transform: 'scale(1.3)',
          },
        },
        '& .react-flow__handle-connecting': {
          opacity: 1,
          transform: 'scale(1.5)',
        },
        '& .react-flow__connectionline': {
          strokeDasharray: '5,5',
        },
        '& .react-flow__edgeupdater': {
          width: '16px',
          height: '16px',
          background: theme.palette.secondary.main,
          border: `3px solid ${theme.palette.background.paper}`,
          borderRadius: '50%',
          cursor: 'grab',
          opacity: 0,
          transition: 'opacity 0.2s, transform 0.2s',
          pointerEvents: 'all',
          zIndex: 1000,
          '&:hover': {
            transform: 'scale(1.4)',
            background: theme.palette.secondary.dark,
          },
          '&:active': {
            cursor: 'grabbing',
            transform: 'scale(1.2)',
          },
        },
        '& .react-flow__edge.selected .react-flow__edgeupdater': {
          opacity: 1,
        },
        '& .react-flow__edge:hover .react-flow__edgeupdater': {
          opacity: 0.6,
        },
        '& .react-flow__controls': {
          '& button': {
            backgroundColor: theme.palette.background.paper,
            borderColor: theme.palette.divider,
            color: theme.palette.text.primary,
            '&:hover': {
              backgroundColor: theme.palette.action.hover,
            },
          },
        },
      }}
    >
      <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          onEdgeClick={onEdgeClick}
          onPaneClick={onPaneClick}
          onConnect={onConnect}
          onReconnect={onReconnect}
          nodeTypes={nodeTypes}
          connectionMode={ConnectionMode.Loose}
          fitView
          minZoom={0.1}
          maxZoom={2}
          reconnectRadius={20}
          edgesReconnectable={true}
          edgesFocusable={true}          elementsSelectable={true}
          selectNodesOnDrag={false}        snapToGrid={true}
        snapGrid={[15, 15]}
        connectionLineStyle={{
          stroke: theme.palette.primary.main,
          strokeWidth: 2,
          strokeDasharray: '5,5',
        }}
        defaultEdgeOptions={{
          type: 'smoothstep',
          reconnectable: true,
          style: {
            strokeWidth: 1,
            stroke: theme.palette.divider,
          },
          zIndex: 0,
        }}
      >
        {/* SVG Definitions for arrow markers */}
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <defs>
            {/* Arrow marker for end (one-way, two-way) */}
            <marker
              id="arrowEnd"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M 0 0 L 10 5 L 0 10 z"
                fill={theme.palette.divider}
              />
            </marker>
            {/* Arrow marker for start (two-way) */}
            <marker
              id="arrowStart"
              viewBox="0 0 10 10"
              refX="1"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 10 0 L 0 5 L 10 10 z"
                fill={theme.palette.divider}
              />
            </marker>
          </defs>
        </svg>
        {/* Background grid */}
        <Background
          color={theme.palette.divider}
          gap={16}
          size={1}
        />
        
        {/* Zoom/Pan controls */}
        <Controls
          style={{
            backgroundColor: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: theme.shape.borderRadius,
          }}
        />
        
        {/* Mini-map */}
        <MiniMap
          nodeColor={(node) => {
            if (node.id === selectedNodeId) return theme.palette.primary.main;
            if (connectedNodeIds.includes(node.id))
              return theme.palette.primary.light;
            return theme.palette.grey[400];
          }}
          maskColor={
            theme.palette.mode === 'dark'
              ? 'rgba(0, 0, 0, 0.7)'
              : 'rgba(255, 255, 255, 0.7)'
          }
          style={{
            backgroundColor: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: theme.shape.borderRadius,
          }}
        />
        
        {/* Stats panel */}
        <Panel position="top-left">
          <Box
            sx={{
              backgroundColor: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 1,
              px: 2,
              py: 1,
              fontSize: '0.875rem',
              color: theme.palette.text.secondary,
            }}
          >
            {nodes.length} nodes · {edges.length} connections
          </Box>
        </Panel>
      </ReactFlow>
    </Box>
  );
}
