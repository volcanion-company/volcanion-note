/**
 * Knowledge Graph Page
 * 
 * Main page for interactive graph visualization of notes and their connections.
 * Layout structure:
 * - GraphToolbar: Top controls bar
 * - GraphFilters: Left drawer for filtering
 * - GraphCanvas: Center canvas with React Flow
 * - GraphDetailsDrawer: Right drawer for node details
 */

'use client';

import { Box } from '@mui/material';
import { ReactFlowProvider } from '@xyflow/react';
import { GraphToolbar } from '@/components/graph/GraphToolbar';
import { GraphCanvas } from '@/components/graph/GraphCanvas';
import { GraphFilters } from '@/components/graph/GraphFilters';
import { GraphDetailsDrawer } from '@/components/graph/GraphDetailsDrawer';
import { useGraphStore } from '@/lib/stores/useGraphStore';
import { GraphProvider } from '@/lib/contexts/GraphContext';

export default function GraphPage() {
  const { isFilterDrawerOpen, isDetailsDrawerOpen } = useGraphStore();
  
  // Calculate canvas width based on open drawers
  const filterDrawerWidth = isFilterDrawerOpen ? 320 : 0;
  const detailsDrawerWidth = isDetailsDrawerOpen ? 360 : 0;
  
  return (
    <GraphProvider>
      <ReactFlowProvider>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            overflow: 'hidden',
          }}
        >
          {/* Toolbar */}
          <GraphToolbar />
          
          {/* Main content area with drawers */}
          <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
            {/* Left drawer - Filters */}
            <GraphFilters />
            
            {/* Center - Graph Canvas */}
            <Box
              sx={{
                flex: 1,
                width: `calc(100% - ${filterDrawerWidth + detailsDrawerWidth}px)`,
                height: '100%',
                transition: 'width 0.3s ease',
              }}
            >
              <GraphCanvas />
            </Box>
            
            {/* Right drawer - Details */}
            <GraphDetailsDrawer />
          </Box>
        </Box>
      </ReactFlowProvider>
    </GraphProvider>
  );
}
