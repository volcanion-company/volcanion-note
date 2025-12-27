/**
 * EdgeEditor - Edge Properties Editor Component
 * 
 * Allows editing edge properties:
 * - Arrow type (none, one-way, two-way)
 * - Line style (solid, dashed, dotted)
 */

'use client';

import { Box, Typography, ToggleButtonGroup, ToggleButton, Stack, FormControl, FormLabel } from '@mui/material';
import {
  ArrowForward as ArrowForwardIcon,
  SwapHoriz as SwapHorizIcon,
  Remove as RemoveIcon,
} from '@mui/icons-material';
import { GraphEdge } from '@/lib/types/graph';

interface EdgeEditorProps {
  edge: GraphEdge;
  onUpdate: (updates: Partial<GraphEdge>) => void;
}

export function EdgeEditor({ edge, onUpdate }: EdgeEditorProps) {
  const arrowType = edge.arrowType || 'one-way';
  const lineStyle = edge.lineStyle || 'solid';

  const handleArrowTypeChange = (_event: React.MouseEvent<HTMLElement>, newValue: string | null) => {
    if (newValue !== null) {
      onUpdate({ arrowType: newValue as 'none' | 'one-way' | 'two-way' });
    }
  };

  const handleLineStyleChange = (_event: React.MouseEvent<HTMLElement>, newValue: string | null) => {
    if (newValue !== null) {
      onUpdate({ lineStyle: newValue as 'solid' | 'dashed' | 'dotted' });
    }
  };

  return (
    <Box sx={{ p: 2, borderRadius: 1, backgroundColor: 'action.hover' }}>
      <Typography variant="subtitle2" gutterBottom>
        ✏️ Connection Properties
      </Typography>

      <Stack spacing={2} sx={{ mt: 2 }}>
        {/* Arrow Type Selector */}
        <FormControl fullWidth>
          <FormLabel sx={{ mb: 1, fontSize: '0.875rem' }}>Arrow Type</FormLabel>
          <ToggleButtonGroup
            value={arrowType}
            exclusive
            onChange={handleArrowTypeChange}
            fullWidth
            size="small"
          >
            <ToggleButton value="none">
              <RemoveIcon sx={{ mr: 0.5 }} />
              None
            </ToggleButton>
            <ToggleButton value="one-way">
              <ArrowForwardIcon sx={{ mr: 0.5 }} />
              One-way
            </ToggleButton>
            <ToggleButton value="two-way">
              <SwapHorizIcon sx={{ mr: 0.5 }} />
              Two-way
            </ToggleButton>
          </ToggleButtonGroup>
        </FormControl>

        {/* Line Style Selector */}
        <FormControl fullWidth>
          <FormLabel sx={{ mb: 1, fontSize: '0.875rem' }}>Line Style</FormLabel>
          <ToggleButtonGroup
            value={lineStyle}
            exclusive
            onChange={handleLineStyleChange}
            fullWidth
            size="small"
          >
            <ToggleButton value="solid">
              <Box sx={{ width: 30, height: 2, backgroundColor: 'currentColor', mr: 0.5 }} />
              Solid
            </ToggleButton>
            <ToggleButton value="dashed">
              <Box
                sx={{
                  width: 30,
                  height: 2,
                  background: 'repeating-linear-gradient(to right, currentColor 0, currentColor 8px, transparent 8px, transparent 12px)',
                  mr: 0.5,
                }}
              />
              Dashed
            </ToggleButton>
            <ToggleButton value="dotted">
              <Box
                sx={{
                  width: 30,
                  height: 2,
                  background: 'repeating-linear-gradient(to right, currentColor 0, currentColor 2px, transparent 2px, transparent 4px)',
                  mr: 0.5,
                }}
              />
              Dotted
            </ToggleButton>
          </ToggleButtonGroup>
        </FormControl>

        <Typography variant="caption" color="text.secondary">
          Connection: {edge.source} → {edge.target}
        </Typography>
      </Stack>
    </Box>
  );
}
