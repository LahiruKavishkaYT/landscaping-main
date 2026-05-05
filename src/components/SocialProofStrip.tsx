import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import StarIcon from '@mui/icons-material/Star';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

const stats = [
  { value: '4.9', label: 'Google Rating', sub: '180+ reviews' },
  { value: '200+', label: 'Projects Completed', sub: 'Denver Metro' },
  { value: '12+', label: 'Years Experience', sub: 'Local & trusted' },
  { value: '100%', label: 'Satisfaction Rate', sub: 'Guaranteed' },
];

export default function SocialProofStrip() {
  return (
    <Box
      sx={{
        bgcolor: 'primary.main',
        background: 'linear-gradient(135deg, #1a3a16 0%, #2d5a27 50%, #1a3a16 100%)',
        py: { xs: 5, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        {/* Testimonial quote */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <FormatQuoteIcon sx={{ fontSize: 40, color: 'rgba(255,255,255,0.3)', mb: 0.5 }} />
          <Typography
            variant="h6"
            sx={{
              color: 'common.white',
              fontWeight: 400,
              fontStyle: 'italic',
              maxWidth: 700,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            "GreenScape Pro completely transformed our backyard. Our neighbors keep stopping to ask who did the work — we couldn't be happier!"
          </Typography>
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
            <Stack direction="row" spacing={0.25}>
              {[1, 2, 3, 4, 5].map((i) => (
                <StarIcon key={i} sx={{ fontSize: 18, color: '#f5c542' }} />
              ))}
            </Stack>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>
              — Sarah M., Denver, CO
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', mb: 4 }} />

        {/* Stats */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
            gap: { xs: 3, md: 2 },
          }}
        >
          {stats.map((stat, idx) => (
            <Box key={idx} sx={{ textAlign: 'center' }}>
              <Typography
                variant="h3"
                component="div"
                sx={{ color: 'common.white', fontWeight: 800, lineHeight: 1 }}
              >
                {stat.value}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600, mt: 0.5 }}
              >
                {stat.label}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                {stat.sub}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Review platform badges */}
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: { xs: 2, md: 4 }, flexWrap: 'wrap' }}>
          {[
            { platform: 'Google Reviews', stars: '4.9/5', count: '180+' },
            { platform: 'Yelp', stars: '5.0/5', count: '95+' },
            { platform: 'HomeAdvisor', stars: '4.8/5', count: '60+' },
          ].map((r) => (
            <Box
              key={r.platform}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: 'rgba(255,255,255,0.1)',
                borderRadius: 2,
                px: 2.5,
                py: 1,
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <Stack direction="row" spacing={0.25}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon key={i} sx={{ fontSize: 14, color: '#f5c542' }} />
                ))}
              </Stack>
              <Typography variant="body2" sx={{ color: 'common.white', fontWeight: 600 }}>
                {r.stars}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.65)' }}>
                {r.platform} · {r.count} reviews
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
