import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import StarIcon from '@mui/icons-material/Star';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    location: 'Highlands Ranch, CO',
    initials: 'SM',
    color: '#3d7a35',
    stars: 5,
    service: 'Landscape Design',
    text: 'GreenScape Pro completely transformed our sad backyard into an absolute paradise. They listened to every detail of what we wanted and delivered beyond our expectations. Our kids finally want to spend time outside!',
  },
  {
    name: 'James & Karen Torres',
    location: 'Parker, CO',
    initials: 'JT',
    color: '#5a6e4a',
    stars: 5,
    service: 'Hardscaping & Patio',
    text: 'The stone patio they built is absolutely stunning. The crew was professional, tidy, and finished on time. We\'ve gotten more compliments on our yard this summer than in the previous 10 years combined.',
  },
  {
    name: 'David Okonkwo',
    location: 'Centennial, CO',
    initials: 'DO',
    color: '#2d5a27',
    stars: 5,
    service: 'Lawn Care Package',
    text: 'Been using their weekly lawn care for two years now. My lawn looks like a golf course — lush, green, and perfectly cut every time. Incredibly reliable and fairly priced. Highly recommend.',
  },
  {
    name: 'Amanda Nguyen',
    location: 'Littleton, CO',
    initials: 'AN',
    color: '#6b7c5e',
    stars: 5,
    service: 'Irrigation System',
    text: 'After the new irrigation system, my water bill dropped significantly and everything is thriving. The installation was quick and the team walked me through how to use the smart controls. Worth every penny.',
  },
  {
    name: 'Robert & Linda Chen',
    location: 'Aurora, CO',
    initials: 'RC',
    color: '#4a6840',
    stars: 5,
    service: 'Full Yard Makeover',
    text: 'We were nervous about a full yard renovation but GreenScape Pro made it easy. From the initial design to the final walkthrough, they communicated clearly and the end result is jaw-dropping.',
  },
  {
    name: 'Patricia Gomez',
    location: 'Castle Rock, CO',
    initials: 'PG',
    color: '#3e6b38',
    stars: 5,
    service: 'Seasonal Cleanup',
    text: 'I love that I can count on them every spring and fall. They show up on time, do a thorough job, and my yard is always looking its best. Great local company that actually cares about their customers.',
  },
];

export default function Testimonials() {
  return (
    <Box
      id="testimonials"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: 'background.default',
        scrollMarginTop: 80,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}
          >
            Customer Reviews
          </Typography>
          <Typography variant="h2" sx={{ mb: 2 }}>
            What Denver Homeowners Say
          </Typography>
          <Stack direction="row" spacing={0.5} justifyContent="center" sx={{ mb: 1 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <StarIcon key={i} sx={{ fontSize: 28, color: '#f5c542' }} />
            ))}
          </Stack>
          <Typography variant="body1" color="text.secondary">
            4.9/5 average from 200+ verified reviews
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {testimonials.map((t) => (
            <Card
              key={t.name}
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
                transition: 'all 0.25s ease',
                '&:hover': {
                  boxShadow: '0 8px 32px rgba(45,90,39,0.12)',
                  transform: 'translateY(-4px)',
                  borderColor: 'primary.light',
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                {/* Stars */}
                <Stack direction="row" spacing={0.25} sx={{ mb: 2 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <StarIcon key={i} sx={{ fontSize: 18, color: '#f5c542' }} />
                  ))}
                </Stack>

                {/* Quote icon */}
                <FormatQuoteIcon
                  sx={{
                    fontSize: 32,
                    color: 'primary.light',
                    opacity: 0.4,
                    mb: 0.5,
                    display: 'block',
                  }}
                />

                <Typography
                  variant="body2"
                  sx={{ lineHeight: 1.75, color: 'text.primary', mb: 3, fontSize: '0.95rem' }}
                >
                  "{t.text}"
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Avatar
                    sx={{
                      bgcolor: t.color,
                      width: 44,
                      height: 44,
                      fontWeight: 700,
                      fontSize: '0.85rem',
                    }}
                  >
                    {t.initials}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={700} sx={{ color: 'text.primary' }}>
                      {t.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {t.location}
                    </Typography>
                    <Box
                      component="span"
                      sx={{
                        display: 'block',
                        fontSize: '0.7rem',
                        color: 'primary.main',
                        fontWeight: 600,
                        mt: 0.25,
                      }}
                    >
                      {t.service}
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
