'use client';

import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  Stack,
  Link as MuiLink,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        py: 8,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 3,
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" fontWeight={600} gutterBottom>
              Create Account
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Start your note-taking journey
            </Typography>
          </Box>

          {/* OAuth Buttons */}
          <Stack spacing={2} sx={{ mb: 3 }}>
            <Button
              fullWidth
              variant="outlined"
              size="large"
              startIcon={<GoogleIcon />}
              sx={{ justifyContent: 'flex-start', pl: 3 }}
            >
              Continue with Google
            </Button>
            <Button
              fullWidth
              variant="outlined"
              size="large"
              startIcon={<GitHubIcon />}
              sx={{ justifyContent: 'flex-start', pl: 3 }}
            >
              Continue with GitHub
            </Button>
          </Stack>

          <Divider sx={{ my: 3 }}>
            <Typography variant="body2" color="text.secondary">
              OR
            </Typography>
          </Divider>

          {/* Registration Form */}
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Full Name"
              autoComplete="name"
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              autoComplete="email"
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              autoComplete="new-password"
              helperText="At least 8 characters"
            />
            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              autoComplete="new-password"
            />
            <FormControlLabel
              control={<Checkbox />}
              label={
                <Typography variant="body2">
                  I agree to the{' '}
                  <MuiLink href="#" sx={{ textDecoration: 'none' }}>
                    Terms of Service
                  </MuiLink>
                  {' '}and{' '}
                  <MuiLink href="#" sx={{ textDecoration: 'none' }}>
                    Privacy Policy
                  </MuiLink>
                </Typography>
              }
            />
            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 2 }}
            >
              Create Account
            </Button>
          </Stack>

          {/* Sign In Link */}
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <MuiLink
                component={Link}
                href="/login"
                sx={{ fontWeight: 600, textDecoration: 'none' }}
              >
                Sign in
              </MuiLink>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
