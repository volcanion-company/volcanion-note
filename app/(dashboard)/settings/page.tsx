'use client';

import {
  Box,
  Container,
  Typography,
  Paper,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Select,
  MenuItem,
  Slider,
  Switch,
  Divider,
  Stack,
} from '@mui/material';
import { useUIStore } from '@/lib/stores/useUIStore';

export default function SettingsPage() {
  const { 
    themeMode, 
    setThemeMode, 
    fontSize, 
    setFontSize, 
    fontFamily, 
    setFontFamily 
  } = useUIStore();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        Settings
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Customize your experience
      </Typography>

      <Stack spacing={3}>
        {/* Appearance Settings */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Appearance
          </Typography>
          
          <FormControl component="fieldset" sx={{ mt: 2 }}>
            <FormLabel component="legend">Theme Mode</FormLabel>
            <RadioGroup
              value={themeMode}
              onChange={(e) => setThemeMode(e.target.value as any)}
            >
              <FormControlLabel value="light" control={<Radio />} label="Light" />
              <FormControlLabel value="dark" control={<Radio />} label="Dark" />
              <FormControlLabel value="system" control={<Radio />} label="System" />
            </RadioGroup>
          </FormControl>
        </Paper>

        {/* Editor Settings */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Editor
          </Typography>

          <Box sx={{ mt: 3 }}>
            <Typography variant="body2" gutterBottom>
              Font Size
            </Typography>
            <Slider
              value={fontSize}
              onChange={(_, value) => setFontSize(value as number)}
              min={12}
              max={24}
              marks
              valueLabelDisplay="auto"
            />
          </Box>

          <Box sx={{ mt: 3 }}>
            <Typography variant="body2" gutterBottom>
              Font Family
            </Typography>
            <Select
              fullWidth
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
            >
              <MenuItem value="Inter">Inter</MenuItem>
              <MenuItem value="Roboto">Roboto</MenuItem>
              <MenuItem value="System">System Default</MenuItem>
            </Select>
          </Box>
        </Paper>

        {/* Sync Settings */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Sync & Storage
          </Typography>
          
          <Stack spacing={2} sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body1">Auto Sync</Typography>
                <Typography variant="body2" color="text.secondary">
                  Automatically sync your notes
                </Typography>
              </Box>
              <Switch defaultChecked />
            </Box>

            <Divider />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body1">Offline Mode</Typography>
                <Typography variant="body2" color="text.secondary">
                  Access notes without internet
                </Typography>
              </Box>
              <Switch defaultChecked />
            </Box>
          </Stack>
        </Paper>

        {/* AI Settings */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            AI Features
          </Typography>
          
          <Stack spacing={2} sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body1">AI Suggestions</Typography>
                <Typography variant="body2" color="text.secondary">
                  Get AI-powered writing suggestions
                </Typography>
              </Box>
              <Switch />
            </Box>

            <Divider />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body1">Smart Categorization</Typography>
                <Typography variant="body2" color="text.secondary">
                  Auto-categorize notes with AI
                </Typography>
              </Box>
              <Switch />
            </Box>
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
}
