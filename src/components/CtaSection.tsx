import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import PhoneIcon from '@mui/icons-material/Phone';
import BoltIcon from '@mui/icons-material/Bolt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const perks = [
  'Free on-site estimate',
  'No obligation quote',
  'Same-day response',
  'Licensed & insured',
];

export default function CtaSection() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 14 },
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #1a3a16 0%, #2d5a27 40%, #3d7a35 70%, #2d5a27 100%)',
      }}
    >
      {/* Decorative circles */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.08)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -150,
          left: -150,
          width: 500,
          height: 500,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.05)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        {/* Urgency badge */}
        <Chip
          icon={<BoltIcon sx={{ fontSize: '16px !important', color: '#f5c542 !important' }} />}
          label="Limited slots available this month"
          sx={{
            mb: 3,
            bgcolor: 'rgba(245,197,66,0.15)',
            color: '#f5e09a',
            border: '1px solid rgba(245,197,66,0.3)',
            fontWeight: 600,
          }}
        />

        <Typography
          variant="h2"
          sx={{
            color: 'common.white',
            mb: 2.5,
            fontSize: { xs: '2rem', md: '3rem' },
          }}
        >
          Get Your Free Landscaping Estimate Today
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: 'rgba(255,255,255,0.8)',
            fontWeight: 400,
            mb: 4,
            lineHeight: 1.6,
            maxWidth: 560,
            mx: 'auto',
          }}
        >
          Join 200+ Denver homeowners who trust GreenScape Pro to maintain and beautify their outdoor spaces.
        </Typography>

        {/* Perks */}
        <Stack
          direction="row"
          flexWrap="wrap"
          justifyContent="center"
          spacing={0}
          gap={2}
          sx={{ mb: 5 }}
        >
          {perks.map((perk) => (
            <Box key={perk} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <CheckCircleIcon sx={{ fontSize: 18, color: '#a8d5a2' }} />
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>
                {perk}
              </Typography>
            </Box>
          ))}
        </Stack>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
          <Button
            variant="contained"
            size="large"
            href="#contact"
            sx={{
              bgcolor: 'common.white',
              color: 'primary.dark',
              fontSize: '1.1rem',
              py: 2,
              px: 5,
              '&:hover': {
                bgcolor: '#f0f7ef',
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
              },
              transition: 'all 0.25s ease',
              fontWeight: 700,
            }}
          >
            Request a Quote
          </Button>
          <Button
            variant="outlined"
            size="large"
            href="tel:+15551234567"
            startIcon={<PhoneIcon />}
            sx={{
              color: 'common.white',
              borderColor: 'rgba(255,255,255,0.5)',
              borderWidth: 2,
              fontSize: '1.1rem',
              py: 2,
              px: 5,
              '&:hover': {
                borderColor: 'common.white',
                bgcolor: 'rgba(255,255,255,0.1)',
                borderWidth: 2,
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.25s ease',
            }}
          >
            (555) 123-4567
          </Button>
        </Stack>

        <Typography
          variant="caption"
          sx={{ display: 'block', mt: 3, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.05em' }}
        >
          We respond to all requests within the same business day
        </Typography>
      </Container>
    </Box>
  );
}
