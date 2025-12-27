/**
 * GraphFilters - Filter Controls for Graph Visualization
 * 
 * Provides filtering options:
 * - Tag selection (multi-select)
 * - Date range picker
 * - Connection count range
 * - Display toggles (orphan nodes, backlinks)
 * - Search by title
 */

'use client';

import {
  Drawer,
  Box,
  Typography,
  TextField,
  Autocomplete,
  Chip,
  Slider,
  FormControlLabel,
  Switch,
  Button,
  Stack,
  Divider,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useGraphStore } from '@/lib/stores/useGraphStore';
import { useGraphTags } from '@/lib/hooks/useGraph';

const DRAWER_WIDTH = 320;

export function GraphFilters() {
  const {
    isFilterDrawerOpen,
    toggleFilterDrawer,
    filters,
    updateFilters,
    resetFilters,
  } = useGraphStore();
  
  const availableTags = useGraphTags();
  
  return (
    <Drawer
      anchor="left"
      open={isFilterDrawerOpen}
      onClose={toggleFilterDrawer}
      variant="persistent"
      sx={{
        width: isFilterDrawerOpen ? DRAWER_WIDTH : 0,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          top: 64, // Height of TopAppBar
          height: 'calc(100% - 64px)',
          borderRight: '1px solid',
          borderColor: 'divider',
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        {/* Header */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 3 }}
        >
          <Typography variant="h6" fontWeight={600}>
            Filters
          </Typography>
          <Button size="small" onClick={resetFilters}>
            Reset
          </Button>
        </Stack>
        
        <Stack spacing={3}>
          {/* Search */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Search
            </Typography>
            <TextField
              fullWidth
              size="small"
              placeholder="Search notes..."
              value={filters.searchQuery}
              onChange={(e) => updateFilters({ searchQuery: e.target.value })}
            />
          </Box>
          
          <Divider />
          
          {/* Tags filter */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Tags
            </Typography>
            <Autocomplete
              multiple
              size="small"
              options={availableTags}
              value={filters.selectedTags}
              onChange={(_event, newValue) =>
                updateFilters({ selectedTags: newValue })
              }
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size="small"
                  />
                ))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder={
                    filters.selectedTags.length === 0
                      ? 'Select tags...'
                      : ''
                  }
                />
              )}
            />
          </Box>
          
          <Divider />
          
          {/* Date range */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Date Range
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <Stack spacing={2}>
                <DatePicker
                  label="Start Date"
                  value={filters.dateRange.start}
                  onChange={(newValue) =>
                    updateFilters({
                      dateRange: { ...filters.dateRange, start: newValue },
                    })
                  }
                  slotProps={{ textField: { size: 'small', fullWidth: true } }}
                />
                <DatePicker
                  label="End Date"
                  value={filters.dateRange.end}
                  onChange={(newValue) =>
                    updateFilters({
                      dateRange: { ...filters.dateRange, end: newValue },
                    })
                  }
                  slotProps={{ textField: { size: 'small', fullWidth: true } }}
                />
              </Stack>
            </LocalizationProvider>
          </Box>
          
          <Divider />
          
          {/* Connection count */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Minimum Connections
            </Typography>
            <Slider
              value={filters.minConnections}
              onChange={(_event, newValue) =>
                updateFilters({ minConnections: newValue as number })
              }
              min={0}
              max={10}
              marks
              valueLabelDisplay="auto"
            />
          </Box>
          
          <Divider />
          
          {/* Display options */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Display Options
            </Typography>
            <Stack spacing={1}>
              <FormControlLabel
                control={
                  <Switch
                    checked={filters.showOrphanNodes}
                    onChange={(e) =>
                      updateFilters({ showOrphanNodes: e.target.checked })
                    }
                  />
                }
                label="Show orphan nodes"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={filters.showBacklinks}
                    onChange={(e) =>
                      updateFilters({ showBacklinks: e.target.checked })
                    }
                  />
                }
                label="Show backlinks"
              />
            </Stack>
          </Box>
        </Stack>
      </Box>
    </Drawer>
  );
}
