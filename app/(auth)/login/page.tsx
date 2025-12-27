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
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import KeyIcon from '@mui/icons-material/Key';
import Link from 'next/link';

export default function LoginPage() {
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
              Welcome Back
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Sign in to your Volcanion Notes account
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
            <Button
              fullWidth
              variant="outlined"
              size="large"
              startIcon={<KeyIcon />}
              sx={{ justifyContent: 'flex-start', pl: 3 }}
            >
              Continue with Passkey
            </Button>
          </Stack>

          <Divider sx={{ my: 3 }}>
            <Typography variant="body2" color="text.secondary">
              OR
            </Typography>
          </Divider>

          {/* Email/Password Form */}
          <Stack spacing={2}>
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
              autoComplete="current-password"
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <MuiLink
                component={Link}
                href="/forgot-password"
                variant="body2"
                sx={{ textDecoration: 'none' }}
              >
                Forgot password?
              </MuiLink>
            </Box>
            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 2 }}
            >
              Sign In
            </Button>
          </Stack>

          {/* Sign Up Link */}
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Don't have an account?{' '}
              <MuiLink
                component={Link}
                href="/register"
                sx={{ fontWeight: 600, textDecoration: 'none' }}
              >
                Sign up
              </MuiLink>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
