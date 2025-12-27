/**
 * NodeShapeEditor - Node Shape Selector Component
 * 
 * Allows changing node shape between circle and rectangle
 */

'use client';

import { Box, Typography, ToggleButtonGroup, ToggleButton, FormControl, FormLabel } from '@mui/material';
import { Circle as CircleIcon, Rectangle as RectangleIcon } from '@mui/icons-material';
import { GraphNode } from '@/lib/types/graph';

interface NodeShapeEditorProps {
  node: GraphNode;
  onUpdate: (updates: Partial<GraphNode>) => void;
}

export function NodeShapeEditor({ node, onUpdate }: NodeShapeEditorProps) {
  const nodeShape = node.nodeShape || 'circle';

  const handleShapeChange = (_event: React.MouseEvent<HTMLElement>, newValue: string | null) => {
    if (newValue !== null) {
      onUpdate({ nodeShape: newValue as 'circle' | 'rectangle' });
    }
  };

  return (
    <Box sx={{ p: 2, borderRadius: 1, backgroundColor: 'action.hover' }}>
      <Typography variant="subtitle2" gutterBottom>
        🔷 Node Shape
      </Typography>

      <FormControl fullWidth sx={{ mt: 2 }}>
        <FormLabel sx={{ mb: 1, fontSize: '0.875rem' }}>Shape Style</FormLabel>
        <ToggleButtonGroup
          value={nodeShape}
          exclusive
          onChange={handleShapeChange}
          fullWidth
          size="small"
        >
          <ToggleButton value="circle">
            <CircleIcon sx={{ mr: 0.5 }} />
            Circle
          </ToggleButton>
          <ToggleButton value="rectangle">
            <RectangleIcon sx={{ mr: 0.5 }} />
            Rectangle
          </ToggleButton>
        </ToggleButtonGroup>
      </FormControl>
    </Box>
  );
}
