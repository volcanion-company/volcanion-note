/**
 * GraphToolbar - Control Panel for Graph Visualization
 * 
 * Provides controls for:
 * - Fit view / Reset zoom
 * - Toggle filters drawer
 * - Toggle details drawer
 * - Layout algorithm selection
 * - Display options
 */

'use client';

import {
  Box,
  IconButton,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
  Divider,
  Stack,
} from '@mui/material';
import {
  FilterList as FilterIcon,
  Info as InfoIcon,
  FitScreen as FitScreenIcon,
  Refresh as RefreshIcon,
  AccountTree as HierarchicalIcon,
  BubbleChart as ForceIcon,
  RadioButtonChecked as CircularIcon,
} from '@mui/icons-material';
import { useReactFlow } from '@xyflow/react';
import { useGraphStore } from '@/lib/stores/useGraphStore';

export function GraphToolbar() {
  const reactFlowInstance = useReactFlow();
  const {
    layoutType,
    setLayoutType,
    toggleFilterDrawer,
    toggleDetailsDrawer,
    isFilterDrawerOpen,
    isDetailsDrawerOpen,
  } = useGraphStore();
  
  // Fit view to show all nodes
  const handleFitView = () => {
    reactFlowInstance.fitView({ padding: 0.2, duration: 500 });
  };
  
  // Reset zoom to default
  const handleReset = () => {
    reactFlowInstance.setViewport({ x: 0, y: 0, zoom: 1 }, { duration: 500 });
  };
  
  // Change layout algorithm
  const handleLayoutChange = (
    _event: React.MouseEvent<HTMLElement>,
    newLayout: 'force-directed' | 'hierarchical' | 'circular' | null
  ) => {
    if (newLayout) {
      setLayoutType(newLayout);
    }
  };
  
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        px: 2,
        py: 1,
        backgroundColor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* View controls */}
      <Stack direction="row" spacing={1}>
        <Tooltip title="Fit to screen">
          <IconButton size="small" onClick={handleFitView}>
            <FitScreenIcon />
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Reset view">
          <IconButton size="small" onClick={handleReset}>
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Stack>
      
      <Divider orientation="vertical" flexItem />
      
      {/* Layout algorithm selection */}
      <ToggleButtonGroup
        value={layoutType}
        exclusive
        onChange={handleLayoutChange}
        size="small"
        aria-label="layout algorithm"
      >
        <ToggleButton value="force-directed" aria-label="force layout">
          <Tooltip title="Force-directed layout">
            <ForceIcon fontSize="small" />
          </Tooltip>
        </ToggleButton>
        
        <ToggleButton value="hierarchical" aria-label="hierarchical layout">
          <Tooltip title="Hierarchical layout">
            <HierarchicalIcon fontSize="small" />
          </Tooltip>
        </ToggleButton>
        
        <ToggleButton value="circular" aria-label="circular layout">
          <Tooltip title="Circular layout">
            <CircularIcon fontSize="small" />
          </Tooltip>
        </ToggleButton>
      </ToggleButtonGroup>
      
      <Box sx={{ flexGrow: 1 }} />
      
      {/* Right side controls */}
      <Stack direction="row" spacing={1}>
        <Tooltip title="Filters">
          <IconButton
            size="small"
            onClick={toggleFilterDrawer}
            color={isFilterDrawerOpen ? 'primary' : 'default'}
          >
            <FilterIcon />
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Details">
          <IconButton
            size="small"
            onClick={toggleDetailsDrawer}
            color={isDetailsDrawerOpen ? 'primary' : 'default'}
          >
            <InfoIcon />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
}
