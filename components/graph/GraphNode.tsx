/**
 * GraphNode - Custom React Flow Node Component
 * 
 * This component renders individual nodes in the knowledge graph.
 * Features:
 * - Hover interactions
 * - Selection highlighting
 * - Tag badges
 * - Weight-based sizing
 */

'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Box, Typography, Chip, Stack, useTheme, alpha } from '@mui/material';
import { ReactFlowNodeData } from '@/lib/types/graph';
import { useGraphStore } from '@/lib/stores/useGraphStore';

function GraphNodeComponent({ data, selected, id }: NodeProps) {
  const theme = useTheme();
  const { setSelectedNode, setHoveredNode } = useGraphStore();
  
  // Type assertion for data
  const nodeData = data as ReactFlowNodeData;
  
  const isHighlighted = nodeData.isHighlighted || selected;
  const isConnected = nodeData.isConnectedToSelected;
  
  // Show handles when node is selected or during connection
  const showHandles = isHighlighted;
  
  // Determine node shape (default to circle for backward compatibility)
  const nodeShape = nodeData.nodeShape || 'circle';
  const isRectangle = nodeShape === 'rectangle';
  
  // Calculate node size based on weight
  const baseSize = 120;
  const size = baseSize + (nodeData.weight || 0) * 10;
  
  return (
    <Box
      onMouseEnter={() => setHoveredNode(nodeData.id)}
      onMouseLeave={() => setHoveredNode(null)}
      onClick={() => setSelectedNode(nodeData.id)}
      sx={{
        width: size,
        minHeight: 80,
        p: 2,
        borderRadius: isRectangle ? 1 : 2,
        border: '2px solid',
        borderColor: isHighlighted
          ? theme.palette.primary.main
          : isConnected
          ? theme.palette.primary.light
          : theme.palette.divider,
        backgroundColor: isHighlighted
          ? alpha(theme.palette.primary.main, 0.1)
          : isConnected
          ? alpha(theme.palette.primary.main, 0.05)
          : theme.palette.background.paper,
        boxShadow: isHighlighted ? theme.shadows[8] : theme.shadows[2],
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          borderColor: theme.palette.primary.main,
          boxShadow: theme.shadows[8],
          transform: 'scale(1.05)',
        },
      }}
    >
      {/* Connection handles - Top edge (3 points) */}
      <Handle
        type="source"
        position={Position.Top}
        id="top-left"
        style={{
          left: '25%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      <Handle
        type="source"
        position={Position.Top}
        id="top-center"
        style={{
          left: '50%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      <Handle
        type="source"
        position={Position.Top}
        id="top-right"
        style={{
          left: '75%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      
      {/* Connection handles - Bottom edge (3 points) */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom-left"
        style={{
          left: '25%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom-center"
        style={{
          left: '50%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom-right"
        style={{
          left: '75%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      
      {/* Connection handles - Left edge (1 center point) - dual source/target */}
      <Handle
        type="source"
        position={Position.Left}
        id="left-center"
        style={{
          top: '50%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="left-center-target"
        style={{
          top: '50%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
          pointerEvents: 'none', // Let the source handle receive events
        }}
      />
      
      {/* Connection handles - Right edge (1 center point) - dual source/target */}
      <Handle
        type="source"
        position={Position.Right}
        id="right-center"
        style={{
          top: '50%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      <Handle
        type="target"
        position={Position.Right}
        id="right-center-target"
        style={{
          top: '50%',
          background: theme.palette.primary.main,
          width: 10,
          height: 10,
          border: `2px solid ${theme.palette.background.paper}`,
          cursor: 'crosshair',
          opacity: showHandles ? 1 : 0,
          transition: 'opacity 0.2s',
          pointerEvents: 'none', // Let the source handle receive events
        }}
      />
      
      {/* Node content */}
      <Stack spacing={1}>
        <Typography
          variant="body2"
          fontWeight={600}
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            color: isHighlighted
              ? theme.palette.primary.main
              : theme.palette.text.primary,
          }}
        >
          {nodeData.title}
        </Typography>
        
        {/* Tags */}
        {nodeData.tags.length > 0 && (
          <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
            {nodeData.tags.slice(0, 3).map((tag: string) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                sx={{
                  height: 20,
                  fontSize: '0.65rem',
                  '& .MuiChip-label': {
                    px: 1,
                  },
                }}
              />
            ))}
            {nodeData.tags.length > 3 && (
              <Chip
                label={`+${nodeData.tags.length - 3}`}
                size="small"
                sx={{
                  height: 20,
                  fontSize: '0.65rem',
                  '& .MuiChip-label': {
                    px: 1,
                  },
                }}
              />
            )}
          </Stack>
        )}
      </Stack>
    </Box>
  );
}

export const GraphNode = memo(GraphNodeComponent);
