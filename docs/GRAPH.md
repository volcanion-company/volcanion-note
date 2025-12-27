# Knowledge Graph Module

## Overview

The Knowledge Graph module provides an interactive visualization system for exploring connections between notes in the application. It uses React Flow for rendering and supports filtering, searching, and navigation through your knowledge base.

## Architecture

### Core Components

#### 1. **GraphCanvas** (`components/graph/GraphCanvas.tsx`)
Main visualization component using React Flow.

**Features:**
- Pan and zoom controls
- Draggable nodes
- Mini-map overview
- Background grid
- Real-time updates

**Key Props:**
- Uses `useFilteredGraphData()` for data
- Renders custom `GraphNode` components
- Handles selection and hover states

#### 2. **GraphNode** (`components/graph/GraphNode.tsx`)
Custom React Flow node component.

**Features:**
- Weight-based sizing (importance)
- Tag badges (up to 3 visible)
- Hover effects with scale animation
- Selection highlighting
- Connection highlighting

**Visual States:**
- Normal: Default appearance
- Hovered: Scaled + highlighted border
- Selected: Primary color + shadow
- Connected: Light highlight (when related to selected)

#### 3. **GraphToolbar** (`components/graph/GraphToolbar.tsx`)
Top control bar for graph operations.

**Controls:**
- Fit to screen
- Reset view
- Layout algorithm selection (force/hierarchical/circular)
- Toggle filters drawer
- Toggle details drawer

#### 4. **GraphFilters** (`components/graph/GraphFilters.tsx`)
Left drawer with filtering options.

**Filters:**
- **Search:** Text search by title/tags
- **Tags:** Multi-select tag filter
- **Date Range:** Start/end date pickers
- **Connections:** Minimum connection count slider
- **Display Options:**
  - Show orphan nodes (nodes with no connections)
  - Show backlinks (bidirectional connections)

#### 5. **GraphDetailsDrawer** (`components/graph/GraphDetailsDrawer.tsx`)
Right drawer showing selected node details.

**Content:**
- Note title
- Tags
- Metadata (created/updated dates, weight)
- Actions (open in editor, view note)
- Connected nodes list (clickable)
- AI suggestions placeholder

---

## Data Flow

### 1. Data Source
```typescript
useNotes() → notesResponse.data
```

### 2. Transform to Graph
```typescript
buildGraphData(notes) → { nodes, edges }
```

**Node Generation:**
- Each note becomes a GraphNode
- Weight calculated from tags, pins, content length

**Edge Generation:**
- Tag-based: Notes sharing tags are connected
- Link-based: Wiki-style `[[Note Title]]` creates edges
- Duplicates removed

### 3. Filtering
```typescript
filterGraphData(graphData, filters) → filtered { nodes, edges }
```

Filters applied in order:
1. Tag selection
2. Date range
3. Search query
4. Connection count
5. Orphan nodes toggle

### 4. React Query Caching
```typescript
useQuery(['graph', 'data']) → cached for 1 minute
```

### 5. State Management (Zustand)
```typescript
useGraphStore → {
  selectedNodeId,
  hoveredNodeId,
  filters,
  layoutOptions,
  drawerStates
}
```

---

## Services & Hooks

### Services (`lib/services/graph.service.ts`)

#### `transformNotesToNodes(notes: Note[]): GraphNode[]`
Converts notes to graph nodes with weight calculation.

#### `generateEdges(notes: Note[]): GraphEdge[]`
Creates edges based on:
- Shared tags (tag edges)
- Wiki links `[[title]]` (link edges)

#### `buildGraphData(notes: Note[]): GraphData`
Complete graph data builder (nodes + edges).

#### `calculateGraphStats(graphData: GraphData): GraphStats`
Computes:
- Total nodes/edges
- Orphan node count
- Average connections
- Most connected node

#### `filterGraphData(graphData: GraphData, filters: {}): GraphData`
Applies all filter criteria.

#### `getConnectedNodes(nodeId: string, graphData: GraphData): string[]`
Returns IDs of nodes connected to given node.

---

### Hooks (`lib/hooks/useGraph.ts`)

#### `useGraphData()`
Fetches and builds graph data from notes.
- **Cache Key:** `['graph', 'data']`
- **Stale Time:** 1 minute

#### `useFilteredGraphData()`
Returns graph data with current filters applied.
- Memoized based on `graphData` + `filters`

#### `useGraphStats()`
Calculates statistics for filtered graph.

#### `useConnectedNodes()`
Returns nodes connected to selected node.

#### `useGraphTags()`
Returns all unique tags from graph nodes (sorted).

#### `useSuggestedLinks()`
**Placeholder for AI integration.**
- Currently returns empty array
- Prepared for future AI service integration

---

## Type Definitions (`lib/types/graph.ts`)

### Core Types

```typescript
interface GraphNode {
  id: string;
  title: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  weight?: number;
}

interface GraphEdge {
  source: string;
  target: string;
  type: 'link' | 'tag' | 'reference';
}

interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}
```

### State Types

```typescript
interface GraphFilterState {
  selectedTags: string[];
  dateRange: { start: Date | null; end: Date | null };
  minConnections: number;
  maxConnections: number | null;
  showOrphanNodes: boolean;
  showBacklinks: boolean;
  searchQuery: string;
}

interface GraphLayoutOptions {
  algorithm: 'force' | 'hierarchical' | 'circular';
  nodeSpacing: number;
  edgeLength: number;
  animated: boolean;
}
```

---

## Usage Example

```tsx
import { GraphPage } from '@/app/(dashboard)/graph/page';

// Page automatically handles:
// 1. Fetching notes
// 2. Building graph
// 3. Rendering visualization
// 4. Filter management
// 5. Node selection
```

---

## Performance Optimization

### Current Optimizations

1. **React Query Caching**
   - 1-minute stale time
   - Automatic refetch on focus

2. **Memoization**
   - `useMemo` for filtered data
   - `useMemo` for statistics
   - `memo` for GraphNode components

3. **Layout Calculation**
   - Simple circular initial layout
   - React Flow handles updates

### Future Optimizations (for >500 nodes)

```typescript
// TODO: Implement virtualization
import { useVirtualizer } from '@tanstack/react-virtual';

// TODO: Lazy load nodes outside viewport
const visibleNodes = nodes.filter(isInViewport);

// TODO: Debounce interactions
const debouncedHover = useDebouncedCallback(
  (nodeId) => setHoveredNode(nodeId),
  100
);
```

---

## AI Integration (Placeholder)

### Hook: `useSuggestedLinks()`

**Future Implementation:**
```typescript
export function useSuggestedLinks() {
  const { data: graphData } = useGraphData();
  const aiEnabled = useFeatureFlag('ai-suggestions');
  
  const { data: suggestions } = useQuery({
    queryKey: ['graph', 'ai-suggestions'],
    queryFn: async () => {
      // Call AI service
      const response = await fetch('/api/ai/suggest-links', {
        method: 'POST',
        body: JSON.stringify({ graphData }),
      });
      return response.json();
    },
    enabled: !!graphData && aiEnabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
  
  return {
    suggestions: suggestions?.links || [],
    isLoading,
    isEnabled: aiEnabled,
  };
}
```

### UI Integration

The `GraphDetailsDrawer` already includes a placeholder section:

```tsx
<Box sx={{ /* ... */ }}>
  <Typography variant="subtitle2">
    💡 AI Suggested Connections
  </Typography>
  <Typography variant="body2">
    AI-powered link suggestions will appear here
  </Typography>
</Box>
```

**Next Steps:**
1. Create AI service endpoint
2. Implement suggestion algorithm (embeddings, semantic similarity)
3. Add enable/disable toggle in settings
4. Render suggestions as clickable links
5. Allow accepting/rejecting suggestions

---

## Extension Guide

### Adding New Layout Algorithm

1. **Define in types:**
```typescript
// lib/types/graph.ts
algorithm: 'force' | 'hierarchical' | 'circular' | 'dagre';
```

2. **Implement layout function:**
```typescript
// lib/services/graph.service.ts
export function generateDagreLayout(
  nodes: GraphNode[],
  edges: GraphEdge[]
): Map<string, { x: number; y: number }> {
  // Layout logic here
}
```

3. **Add to toolbar:**
```tsx
// components/graph/GraphToolbar.tsx
<ToggleButton value="dagre">
  <Tooltip title="Dagre layout">
    <DagreIcon />
  </Tooltip>
</ToggleButton>
```

### Adding New Filter

1. **Update filter state:**
```typescript
// lib/types/graph.ts
interface GraphFilterState {
  // ... existing filters
  newFilter: string;
}
```

2. **Add to default filters:**
```typescript
// lib/stores/useGraphStore.ts
const defaultFilters = {
  // ... existing
  newFilter: '',
};
```

3. **Implement filter logic:**
```typescript
// lib/services/graph.service.ts
if (filters.newFilter) {
  filteredNodes = filteredNodes.filter(/* logic */);
}
```

4. **Add UI control:**
```tsx
// components/graph/GraphFilters.tsx
<TextField
  value={filters.newFilter}
  onChange={(e) => updateFilters({ newFilter: e.target.value })}
/>
```

### Adding New Edge Type

1. **Extend edge type:**
```typescript
// lib/types/graph.ts
type: 'link' | 'tag' | 'reference' | 'citation';
```

2. **Generate edges:**
```typescript
// lib/services/graph.service.ts
export function generateCitationEdges(notes: Note[]): GraphEdge[] {
  // Parse citations from note content
  // Return citation edges
}
```

3. **Style edges differently:**
```tsx
// components/graph/GraphCanvas.tsx
type: edge.type === 'citation' ? 'step' : 'default',
style: {
  strokeDasharray: edge.type === 'citation' ? '5,5' : 'none',
}
```

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `F` | Fit view to screen |
| `R` | Reset view |
| `Escape` | Deselect node |
| `Delete` | (Future) Delete selected node |

---

## Accessibility

- All interactive elements have `aria-label`
- Keyboard navigation for filters
- Focus visible on nodes
- Tooltips for toolbar buttons

---

## Testing Guide

### Unit Tests

```typescript
// __tests__/graph.service.test.ts
describe('transformNotesToNodes', () => {
  it('should calculate weight correctly', () => {
    const notes = [mockNote];
    const nodes = transformNotesToNodes(notes);
    expect(nodes[0].weight).toBeGreaterThan(0);
  });
});
```

### Integration Tests

```typescript
// __tests__/GraphCanvas.test.tsx
describe('GraphCanvas', () => {
  it('should highlight connected nodes on selection', () => {
    render(<GraphCanvas />);
    fireEvent.click(screen.getByText('Node 1'));
    expect(screen.getByText('Node 2')).toHaveClass('connected');
  });
});
```

---

## Troubleshooting

### Issue: Graph not rendering

**Solution:**
- Check if `useNotes()` returns data
- Verify React Flow CSS is imported
- Check console for React Flow errors

### Issue: Nodes overlapping

**Solution:**
- Adjust `nodeSpacing` in layout options
- Change layout algorithm
- Manually drag nodes to organize

### Issue: Performance degradation

**Solution:**
- Reduce number of visible nodes (use filters)
- Disable animations (`animated: false`)
- Implement virtualization (see Future Optimizations)

### Issue: Edges not showing

**Solution:**
- Verify notes have tags or wiki links
- Check `generateEdges()` output
- Ensure both source and target nodes exist

---

## Future Roadmap

- [ ] Advanced layout algorithms (Dagre, ELK)
- [ ] Node clustering by tag/folder
- [ ] Edge bundling for cleaner visualization
- [ ] Export graph as image (PNG/SVG)
- [ ] 3D graph visualization option
- [ ] Real-time collaboration (multi-user cursor)
- [ ] Graph analytics (centrality, communities)
- [ ] AI-powered link suggestions
- [ ] Time-based graph animation
- [ ] Custom node templates

---

## Dependencies

```json
{
  "@xyflow/react": "^12.x",
  "@mui/material": "^6.x",
  "@mui/x-date-pickers": "^7.x",
  "zustand": "^5.x",
  "@tanstack/react-query": "^5.x",
  "date-fns": "^3.x"
}
```

---

## License

Part of Volcanion Note application. All rights reserved.
