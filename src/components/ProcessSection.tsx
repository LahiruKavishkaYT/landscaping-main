import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import SearchIcon from '@mui/icons-material/Search';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import HandymanIcon from '@mui/icons-material/Handyman';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const steps = [
  {
    number: '01',
    icon: <RequestQuoteIcon sx={{ fontSize: 32 }} />,
    title: 'Request a Quote',
    description: 'Fill out our simple form or give us a call. We\'ll get back to you the same day to discuss your vision and schedule a visit.',
    time: 'Same day response',
  },
  {
    number: '02',
    icon: <SearchIcon sx={{ fontSize: 32 }} />,
    title: 'Site Visit',
    description: 'One of our landscape experts comes to your property to assess the space, understand your goals, and take measurements.',
    time: 'Within 48 hours',
  },
  {
    number: '03',
    icon: <DesignServicesIcon sx={{ fontSize: 32 }} />,
    title: 'Design & Plan',
    description: 'We create a detailed plan with materials, timeline, and transparent pricing. You approve every detail before we begin.',
    time: '3–5 business days',
  },
  {
    number: '04',
    icon: <HandymanIcon sx={{ fontSize: 32 }} />,
    title: 'Execution',
    description: 'Our skilled crew transforms your outdoor space with precision and care, keeping you updated at every stage of the project.',
    time: 'On schedule, every time',
  },
];

export default function ProcessSection() {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: '#f5f3ee',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}
          >
            How It Works
          </Typography>
          <Typography variant="h2" sx={{ mb: 2 }}>
            Simple, Stress-Free Process
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 520, mx: 'auto', fontSize: '1.1rem' }}>
            Getting your dream yard is easier than you think. Here's what to expect when you work with GreenScape Pro.
          </Typography>
        </Box>

        {/* Steps */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 3,
            position: 'relative',
          }}
        >
          {steps.map((step, idx) => (
            <Box key={step.number} sx={{ position: 'relative' }}>
              {/* Connector line (desktop) */}
              {idx < steps.length - 1 && (
                <Box
                  sx={{
                    display: { xs: 'none', md: 'block' },
                    position: 'absolute',
                    top: 44,
                    left: 'calc(50% + 32px)',
                    right: 'calc(-50% + 32px)',
                    height: 2,
                    background: 'linear-gradient(90deg, #2d5a27 0%, rgba(45,90,39,0.2) 100%)',
                    zIndex: 0,
                  }}
                />
              )}

              <Paper
                elevation={0}
                sx={{
                  p: 3.5,
                  textAlign: 'center',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  position: 'relative',
                  zIndex: 1,
                  height: '100%',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    boxShadow: '0 8px 32px rgba(45,90,39,0.12)',
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                {/* Step icon with number */}
                <Box sx={{ position: 'relative', display: 'inline-block', mb: 2.5 }}>
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      background: 'linear-gradient(135deg, #2d5a27 0%, #4a8c42 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'common.white',
                      mx: 'auto',
                    }}
                  >
                    {step.icon}
                  </Box>
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -4,
                      right: -8,
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      bgcolor: 'secondary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{ color: 'common.white', fontWeight: 800, fontSize: '0.65rem' }}
                    >
                      {idx + 1}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, mb: 2 }}>
                  {step.description}
                </Typography>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.5,
                    bgcolor: 'rgba(45,90,39,0.08)',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 10,
                  }}
                >
                  <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700 }}>
                    {step.time}
                  </Typography>
                </Box>
              </Paper>
            </Box>
          ))}
        </Box>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            href="#contact"
            endIcon={<ArrowForwardIcon />}
            sx={{
              fontSize: '1.05rem',
              py: 1.75,
              px: 5,
              '&:hover': { transform: 'translateY(-2px)' },
              transition: 'transform 0.2s ease',
            }}
          >
            Start My Project
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
