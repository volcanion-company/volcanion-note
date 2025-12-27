'use client';

import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActionArea,
  Chip,
  Stack,
} from '@mui/material';
import PushPinIcon from '@mui/icons-material/PushPin';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EditIcon from '@mui/icons-material/Edit';
import { useRouter } from 'next/navigation';
import { useNotes } from '@/lib/hooks/useNotes';
import { format } from 'date-fns';

export default function DashboardPage() {
  const router = useRouter();
  const { data: notesData, isLoading } = useNotes();

  const handleNoteClick = (noteId: string) => {
    router.push(`/notes/${noteId}`);
  };

  const recentNotes = notesData?.data || [];
  const pinnedNotes = recentNotes.filter((note) => note.isPinned);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={600} gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's your notes overview.
        </Typography>
      </Box>

      {/* Pinned Notes Section */}
      {pinnedNotes.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <PushPinIcon color="primary" />
            <Typography variant="h6" fontWeight={600}>
              Pinned Notes
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
              },
              gap: 2,
            }}
          >
            {pinnedNotes.map((note) => (
              <Card elevation={2} key={note.id}>
                  <CardActionArea onClick={() => handleNoteClick(note.id)}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="h6" noWrap sx={{ fontWeight: 600, flex: 1 }}>
                          {note.title}
                        </Typography>
                        <Box>
                          {note.isPinned && <PushPinIcon fontSize="small" color="primary" />}
                          {note.isFavorite && <FavoriteIcon fontSize="small" color="error" />}
                        </Box>
                      </Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {note.excerpt || note.content}
                      </Typography>
                      <Stack direction="row" spacing={0.5} sx={{ mb: 1 }}>
                        {note.tags.slice(0, 3).map((tag) => (
                          <Chip key={tag} label={tag} size="small" />
                        ))}
                      </Stack>
                      <Typography variant="caption" color="text.secondary">
                        Updated {format(new Date(note.updatedAt), 'MMM dd, yyyy')}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
            ))}
          </Box>
        </Box>
      )}

      {/* Recent Notes Section */}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <EditIcon color="primary" />
          <Typography variant="h6" fontWeight={600}>
            Recent Notes
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: 2,
          }}
        >
          {recentNotes.slice(0, 6).map((note) => (
            <Card key={note.id}>
                <CardActionArea onClick={() => handleNoteClick(note.id)}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="h6" noWrap sx={{ fontWeight: 600, flex: 1 }}>
                        {note.title}
                      </Typography>
                      <Box>
                        {note.isPinned && <PushPinIcon fontSize="small" color="primary" />}
                        {note.isFavorite && <FavoriteIcon fontSize="small" color="error" />}
                      </Box>
                    </Box>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 2,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {note.excerpt || note.content}
                    </Typography>
                    <Stack direction="row" spacing={0.5} sx={{ mb: 1, flexWrap: 'wrap' }}>
                      {note.tags.slice(0, 3).map((tag) => (
                        <Chip key={tag} label={tag} size="small" />
                      ))}
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      {format(new Date(note.updatedAt), 'MMM dd, yyyy')}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
