import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import MenuIcon from '@mui/icons-material/Menu';
import PhoneIcon from '@mui/icons-material/Phone';
import GrassIcon from '@mui/icons-material/Grass';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 50 });

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 4 : 0}
        sx={{
          bgcolor: scrolled ? 'background.paper' : 'transparent',
          color: scrolled ? 'text.primary' : 'common.white',
          transition: 'all 0.3s ease',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
        }}
      >
        <Toolbar sx={{ py: 1, px: { xs: 2, md: 4 } }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
            <GrassIcon sx={{ fontSize: 32, color: scrolled ? 'primary.main' : 'common.white' }} />
            <Box>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1,
                  color: scrolled ? 'primary.main' : 'common.white',
                  fontSize: '1.2rem',
                }}
              >
                GreenScape Pro
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: scrolled ? 'text.secondary' : 'rgba(255,255,255,0.8)',
                  letterSpacing: '0.08em',
                  fontSize: '0.65rem',
                  textTransform: 'uppercase',
                }}
              >
                Landscaping & Design
              </Typography>
            </Box>
          </Box>

          {/* Desktop Nav */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
            {navLinks.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                sx={{
                  color: scrolled ? 'text.primary' : 'common.white',
                  '&:hover': {
                    bgcolor: scrolled ? 'action.hover' : 'rgba(255,255,255,0.1)',
                  },
                  fontWeight: 500,
                  fontSize: '0.9rem',
                }}
              >
                {link.label}
              </Button>
            ))}

            <Button
              variant="text"
              startIcon={<PhoneIcon />}
              href="tel:+15551234567"
              sx={{
                ml: 1,
                color: scrolled ? 'primary.main' : 'common.white',
                fontWeight: 600,
              }}
            >
              (555) 123-4567
            </Button>

            <Button
              variant="contained"
              color="primary"
              href="#contact"
              sx={{ ml: 2 }}
            >
              Free Estimate
            </Button>
          </Box>

          {/* Mobile */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1 }}>
            <Button
              variant="contained"
              color="primary"
              size="small"
              href="#contact"
              sx={{ fontSize: '0.8rem', py: 0.75, px: 2 }}
            >
              Free Estimate
            </Button>
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ color: scrolled ? 'text.primary' : 'common.white' }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }}>
          <Box sx={{ px: 3, pb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <GrassIcon color="primary" />
            <Typography variant="h6" fontWeight={800} color="primary.main">
              GreenScape Pro
            </Typography>
          </Box>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.label} disablePadding>
                <ListItemButton
                  component="a"
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding>
              <ListItemButton component="a" href="tel:+15551234567">
                <PhoneIcon sx={{ mr: 1, fontSize: 18, color: 'primary.main' }} />
                <ListItemText primary="(555) 123-4567" />
              </ListItemButton>
            </ListItem>
          </List>
          <Box sx={{ px: 2, pt: 2 }}>
            <Button
              variant="contained"
              fullWidth
              color="primary"
              href="#contact"
              onClick={() => setDrawerOpen(false)}
            >
              Get Free Estimate
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
