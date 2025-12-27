/**
 * GraphDetailsDrawer - Node Details Panel
 * 
 * Displays detailed information about the selected node:
 * - Note title and metadata
 * - Tags
 * - Creation/update dates
 * - Connected nodes list
 * - Actions (open note, view in editor)
 */

'use client';

import { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Stack,
  Chip,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  IconButton,
  ToggleButtonGroup,
  ToggleButton,
  FormControl,
  FormLabel,
} from '@mui/material';
import {
  Close as CloseIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Circle as CircleIcon,
  Rectangle as RectangleIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useGraphStore } from '@/lib/stores/useGraphStore';
import { useFilteredGraphData, useConnectedNodes } from '@/lib/hooks/useGraph';
import { EdgeEditor } from './EdgeEditor';
import { NodeShapeEditor } from './NodeShapeEditor';
import { useGraphContext } from '@/lib/contexts/GraphContext';
import { NotePreviewDialog } from './NotePreviewDialog';

const DRAWER_WIDTH = 360;

export function GraphDetailsDrawer() {
  const router = useRouter();
  const {
    isDetailsDrawerOpen,
    toggleDetailsDrawer,
    selectedNodeId,
    selectedEdgeId,
    setSelectedNode,
  } = useGraphStore();
  
  const { data: graphData } = useFilteredGraphData();
  const connectedNodeIds = useConnectedNodes();
  const { updateNodeData, updateEdgeData, getEdge } = useGraphContext();
  
  // State for note preview dialog
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [previewNote, setPreviewNote] = useState<typeof selectedNode | null>(null);
  
  // Find selected node data
  const selectedNode = graphData?.nodes.find((n) => n.id === selectedNodeId);
  
  // Find selected edge data from React Flow edges state
  const selectedEdgeFromFlow = selectedEdgeId ? getEdge(selectedEdgeId) : null;
  console.log('🔍 Selected edge ID:', selectedEdgeId);
  console.log('🔍 Edge from flow:', selectedEdgeFromFlow);
  
  const selectedEdgeData = selectedEdgeFromFlow?.data as { arrowType?: 'none' | 'one-way' | 'two-way'; lineStyle?: 'solid' | 'dashed' | 'dotted'; type?: string } | undefined;
  
  // Create GraphEdge compatible object for EdgeEditor
  const selectedEdge = selectedEdgeFromFlow ? {
    id: selectedEdgeFromFlow.id,
    source: selectedEdgeFromFlow.source,
    target: selectedEdgeFromFlow.target,
    type: (selectedEdgeData?.type || 'link') as 'link' | 'tag' | 'reference',
    arrowType: selectedEdgeData?.arrowType || 'one-way',
    lineStyle: selectedEdgeData?.lineStyle || 'solid',
    sourceHandle: selectedEdgeFromFlow.sourceHandle || undefined,
    targetHandle: selectedEdgeFromFlow.targetHandle || undefined,
  } : null;
  
  console.log('✅ Selected edge for editor:', selectedEdge);
  
  // Find connected nodes data
  const connectedNodes = graphData?.nodes.filter((n) =>
    connectedNodeIds.includes(n.id)
  ) || [];
  
  // Handle opening note in editor
  const handleOpenNote = () => {
    if (selectedNodeId) {
      router.push(`/notes/${selectedNodeId}`);
    }
  };
  
  // Handle viewing note - open preview dialog
  const handleViewNote = () => {
    if (selectedNode) {
      setPreviewNote(selectedNode);
      setPreviewDialogOpen(true);
    }
  };
  
  // Handle connected node click
  const handleConnectedNodeClick = (nodeId: string) => {
    setSelectedNode(nodeId);
  };
  
  return (
    <Drawer
      anchor="right"
      open={isDetailsDrawerOpen}
      onClose={toggleDetailsDrawer}
      variant="persistent"
      sx={{
        width: isDetailsDrawerOpen ? DRAWER_WIDTH : 0,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          top: 64, // Height of TopAppBar
          height: 'calc(100% - 64px)',
          borderLeft: '1px solid',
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
          sx={{ mb: 2 }}
        >
          <Typography variant="h6" fontWeight={600}>
            Details
          </Typography>
          <IconButton size="small" onClick={toggleDetailsDrawer}>
            <CloseIcon />
          </IconButton>
        </Stack>
        
        {selectedNode ? (
          <Stack spacing={3}>
            {/* Node title */}
            <Box>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                {selectedNode.title}
              </Typography>
            </Box>
            
            {/* Tags */}
            {selectedNode.tags.length > 0 && (
              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  Tags
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {selectedNode.tags.map((tag) => (
                    <Chip key={tag} label={tag} size="small" />
                  ))}
                </Stack>
              </Box>
            )}
            
            {/* Metadata */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Metadata
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">
                  <strong>Created:</strong>{' '}
                  {format(new Date(selectedNode.createdAt), 'MMM dd, yyyy')}
                </Typography>
                <Typography variant="body2">
                  <strong>Updated:</strong>{' '}
                  {format(new Date(selectedNode.updatedAt), 'MMM dd, yyyy')}
                </Typography>
                {selectedNode.weight && (
                  <Typography variant="body2">
                    <strong>Weight:</strong> {selectedNode.weight.toFixed(1)}
                  </Typography>
                )}
              </Stack>
            </Box>
            
            {/* Node Shape Editor */}
            <NodeShapeEditor
              node={selectedNode}
              onUpdate={(updates) => updateNodeData(selectedNode.id, updates)}
            />
            
            {/* Actions */}
            <Stack spacing={1}>
              <Button
                variant="contained"
                fullWidth
                startIcon={<EditIcon />}
                onClick={handleOpenNote}
              >
                Open in Editor
              </Button>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<ViewIcon />}
                onClick={handleViewNote}
              >
                View Note
              </Button>
            </Stack>
            
            <Divider />
            
            {/* Connected nodes */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Connected Notes ({connectedNodes.length})
              </Typography>
              {connectedNodes.length > 0 ? (
                <List dense disablePadding>
                  {connectedNodes.map((node) => (
                    <ListItem key={node.id} disablePadding>
                      <ListItemButton
                        onClick={() => handleConnectedNodeClick(node.id)}
                        sx={{ borderRadius: 1 }}
                      >
                        <ListItemText
                          primary={node.title}
                          secondary={
                            <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
                              {node.tags.slice(0, 2).map((tag) => (
                                <Chip
                                  key={tag}
                                  label={tag}
                                  size="small"
                                  sx={{
                                    height: 18,
                                    fontSize: '0.65rem',
                                  }}
                                />
                              ))}
                            </Stack>
                          }
                          primaryTypographyProps={{
                            variant: 'body2',
                            fontWeight: 500,
                          }}
                          secondaryTypographyProps={{
                            component: 'div',
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No connected notes
                </Typography>
              )}
            </Box>
            
            {/* AI Suggestions Placeholder */}
            <Box
              sx={{
                p: 2,
                borderRadius: 1,
                backgroundColor: 'action.hover',
                border: '1px dashed',
                borderColor: 'divider',
              }}
            >
              <Typography variant="subtitle2" gutterBottom>
                💡 AI Suggested Connections
              </Typography>
              <Typography variant="body2" color="text.secondary">
                AI-powered link suggestions will appear here
              </Typography>
            </Box>
          </Stack>
        ) : selectedEdge ? (
          <Stack spacing={3}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Connection Details
            </Typography>
            
            {/* Edge Properties Editor */}
            <EdgeEditor
              edge={selectedEdge}
              onUpdate={(updates) => updateEdgeData(selectedEdgeId!, updates)}
            />
            
            {/* Source and Target Info */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Connected Nodes
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">
                  <strong>From:</strong> {graphData?.nodes.find(n => n.id === selectedEdge.source)?.title || selectedEdge.source}
                </Typography>
                <Typography variant="body2">
                  <strong>To:</strong> {graphData?.nodes.find(n => n.id === selectedEdge.target)?.title || selectedEdge.target}
                </Typography>
                <Typography variant="body2">
                  <strong>Type:</strong> {selectedEdge.type}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        ) : (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '50%',
              textAlign: 'center',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Select a node or connection to view details
            </Typography>
          </Box>
        )}
      </Box>
      
      {/* Note Preview Dialog */}
      <NotePreviewDialog
        open={previewDialogOpen}
        onClose={() => setPreviewDialogOpen(false)}
        note={previewNote || null}
      />
    </Drawer>
  );
}
