import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import GrassIcon from '@mui/icons-material/Grass';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';

const navSections = [
  {
    title: 'Services',
    links: ['Lawn Care', 'Landscape Design', 'Hardscaping', 'Irrigation Systems', 'Seasonal Cleanup'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Our Team', 'Portfolio', 'Blog', 'Careers'],
  },
  {
    title: 'Support',
    links: ['Contact Us', 'Free Estimate', 'FAQs', 'Service Areas', 'Privacy Policy'],
  },
];

const socialLinks = [
  { icon: <FacebookIcon />, label: 'Facebook' },
  { icon: <InstagramIcon />, label: 'Instagram' },
  { icon: <XIcon />, label: 'X' },
  { icon: <YouTubeIcon />, label: 'YouTube' },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#0f1f0d',
        color: 'rgba(255,255,255,0.85)',
        pt: { xs: 8, md: 10 },
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          {/* Brand column */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
              <GrassIcon sx={{ fontSize: 36, color: '#4a8c42' }} />
              <Box>
                <Typography variant="h6" sx={{ color: 'common.white', fontWeight: 800, lineHeight: 1 }}>
                  GreenScape Pro
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', fontSize: '0.65rem' }}>
                  LANDSCAPING & DESIGN
                </Typography>
              </Box>
            </Box>

            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, mb: 3, maxWidth: 300 }}>
              Denver's trusted landscaping partner since 2013. Transforming outdoor spaces across the metro with premium design, expert craftsmanship, and lasting results.
            </Typography>

            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PhoneIcon sx={{ fontSize: 18, color: '#4a8c42' }} />
                <Link href="tel:+15551234567" sx={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', '&:hover': { color: 'white' }, fontSize: '0.9rem' }}>
                  (555) 123-4567
                </Link>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <EmailIcon sx={{ fontSize: 18, color: '#4a8c42' }} />
                <Link href="mailto:hello@greenscapepro.com" sx={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', '&:hover': { color: 'white' }, fontSize: '0.9rem' }}>
                  hello@greenscapepro.com
                </Link>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <LocationOnIcon sx={{ fontSize: 18, color: '#4a8c42', mt: 0.2 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Denver Metro Area, Colorado
                </Typography>
              </Box>
            </Stack>

            {/* Social icons */}
            <Box sx={{ mt: 3, display: 'flex', gap: 1 }}>
              {socialLinks.map((s) => (
                <IconButton
                  key={s.label}
                  aria-label={s.label}
                  size="small"
                  sx={{
                    color: 'rgba(255,255,255,0.5)',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    '&:hover': {
                      color: 'common.white',
                      bgcolor: '#2d5a27',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Nav columns */}
          {navSections.map((section) => (
            <Grid key={section.title} size={{ xs: 6, sm: 4, md: 'auto' }} sx={{ flex: { md: 1 } }}>
              <Typography
                variant="overline"
                sx={{
                  color: '#4a8c42',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  display: 'block',
                  mb: 2.5,
                  fontSize: '0.7rem',
                }}
              >
                {section.title}
              </Typography>
              <Stack spacing={1.25}>
                {section.links.map((link) => (
                  <Link
                    key={link}
                    href="#"
                    underline="none"
                    sx={{
                      color: 'rgba(255,255,255,0.6)',
                      fontSize: '0.88rem',
                      transition: 'color 0.2s ease',
                      '&:hover': { color: 'common.white' },
                    }}
                  >
                    {link}
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ mt: 8, mb: 4, borderColor: 'rgba(255,255,255,0.1)' }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
            © {new Date().getFullYear()} GreenScape Pro LLC. All rights reserved. Licensed & Insured in Colorado.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((link) => (
              <Link
                key={link}
                href="#"
                underline="none"
                sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', '&:hover': { color: 'rgba(255,255,255,0.7)' } }}
              >
                {link}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
