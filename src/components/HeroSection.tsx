import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import PhoneIcon from '@mui/icons-material/Phone';
import VerifiedIcon from '@mui/icons-material/Verified';
import StarIcon from '@mui/icons-material/Star';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';

const trustBadges = [
  { icon: <VerifiedIcon sx={{ fontSize: 16 }} />, label: 'Licensed & Insured' },
  { icon: <StarIcon sx={{ fontSize: 16 }} />, label: '5-Star Rated' },
  { icon: <RequestQuoteIcon sx={{ fontSize: 16 }} />, label: 'Free Quotes' },
];

export default function HeroSection() {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Image */}
      <Box
        component="img"
        src="/hero-landscape.webp"
        alt="Beautiful landscaped yard"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(105deg, rgba(20,40,18,0.82) 0%, rgba(20,40,18,0.55) 55%, rgba(20,40,18,0.25) 100%)',
        }}
      />

      {/* Content */}
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pt: { xs: 14, md: 12 }, pb: 8 }}>
        <Box sx={{ maxWidth: { xs: '100%', md: '65%', lg: '58%' } }}>
          {/* Trust Badges */}
          <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
            {trustBadges.map((badge) => (
              <Chip
                key={badge.label}
                icon={badge.icon}
                label={badge.label}
                size="small"
                sx={{
                  bgcolor: 'rgba(255,255,255,0.15)',
                  color: 'common.white',
                  backdropFilter: 'blur(4px)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  fontWeight: 600,
                  '& .MuiChip-icon': { color: '#a8d5a2' },
                }}
              />
            ))}
          </Stack>

          {/* Location tag */}
          <Typography
            variant="overline"
            sx={{
              color: '#a8d5a2',
              letterSpacing: '0.15em',
              fontWeight: 700,
              display: 'block',
              mb: 1.5,
            }}
          >
            Serving Denver, CO &amp; Surrounding Areas
          </Typography>

          {/* Headline */}
          <Typography
            variant="h1"
            component="h1"
            sx={{
              color: 'common.white',
              fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4rem', lg: '4.5rem' },
              lineHeight: 1.1,
              mb: 2.5,
              textShadow: '0 2px 20px rgba(0,0,0,0.3)',
            }}
          >
            Transform Your Outdoor Space Into Something You Love
          </Typography>

          {/* Subheadline */}
          <Typography
            variant="h6"
            component="p"
            sx={{
              color: 'rgba(255,255,255,0.88)',
              fontWeight: 400,
              lineHeight: 1.6,
              mb: 4,
              fontSize: { xs: '1rem', md: '1.2rem' },
            }}
          >
            Denver's trusted landscaping experts — delivering stunning, low-maintenance outdoor spaces that increase your home's value and curb appeal.
          </Typography>

          {/* CTAs */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              href="#contact"
              sx={{
                fontSize: '1.05rem',
                py: 1.75,
                px: 4,
                boxShadow: '0 8px 32px rgba(45,90,39,0.5)',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 40px rgba(45,90,39,0.6)',
                },
                transition: 'all 0.25s ease',
              }}
            >
              Get Free Estimate
            </Button>
            <Button
              variant="outlined"
              size="large"
              href="tel:+15551234567"
              startIcon={<PhoneIcon />}
              sx={{
                fontSize: '1.05rem',
                py: 1.75,
                px: 4,
                color: 'common.white',
                borderColor: 'rgba(255,255,255,0.6)',
                borderWidth: 2,
                '&:hover': {
                  borderColor: 'common.white',
                  bgcolor: 'rgba(255,255,255,0.12)',
                  borderWidth: 2,
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.25s ease',
              }}
            >
              Call Now
            </Button>
          </Stack>

          {/* Social proof mini */}
          <Box sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Stack direction="row" spacing={-0.75}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Box
                  key={i}
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    bgcolor: `hsl(${100 + i * 20}, 40%, ${45 + i * 5}%)`,
                    border: '2px solid rgba(255,255,255,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="caption" sx={{ color: 'white', fontWeight: 700, fontSize: '0.65rem' }}>
                    {['JD', 'SM', 'KL', 'TP', 'AR'][i - 1]}
                  </Typography>
                </Box>
              ))}
            </Stack>
            <Box>
              <Stack direction="row" spacing={0.25}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon key={i} sx={{ fontSize: 16, color: '#f5c542' }} />
                ))}
              </Stack>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', display: 'block' }}>
                200+ happy homeowners in Denver
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Scroll indicator */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0.5,
          animation: 'bounce 2s infinite',
          '@keyframes bounce': {
            '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
            '50%': { transform: 'translateX(-50%) translateY(-8px)' },
          },
        }}
      >
        <Box
          sx={{
            width: 28,
            height: 44,
            borderRadius: 14,
            border: '2px solid rgba(255,255,255,0.5)',
            display: 'flex',
            justifyContent: 'center',
            pt: 1,
          }}
        >
          <Box
            sx={{
              width: 4,
              height: 8,
              bgcolor: 'rgba(255,255,255,0.7)',
              borderRadius: 2,
              animation: 'scroll 1.5s infinite',
              '@keyframes scroll': {
                '0%': { opacity: 1, transform: 'translateY(0)' },
                '100%': { opacity: 0, transform: 'translateY(12px)' },
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
