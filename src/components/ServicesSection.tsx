import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const services = [
  {
    title: 'Lawn Care',
    description: "Keep your lawn lush, healthy, and perfectly manicured year-round with our comprehensive lawn maintenance programs tailored for Denver's climate.",
    image: '/service-lawn.webp',
    tag: 'Most Popular',
    tagColor: 'primary' as const,
  },
  {
    title: 'Landscape Design',
    description: "Our certified designers create custom outdoor spaces that perfectly complement your home's architecture and reflect your personal style.",
    image: '/service-design.webp',
    tag: 'Custom Plans',
    tagColor: 'secondary' as const,
  },
  {
    title: 'Hardscaping',
    description: 'From elegant stone patios to retaining walls and walkways — we build durable, beautiful hardscape features that stand the test of time.',
    image: '/service-hardscaping.webp',
    tag: null,
    tagColor: 'primary' as const,
  },
  {
    title: 'Irrigation Systems',
    description: 'Smart irrigation solutions that keep your landscape thriving while saving water and reducing your monthly utility bills.',
    image: '/service-irrigation.webp',
    tag: 'Save Water',
    tagColor: 'secondary' as const,
  },
  {
    title: 'Seasonal Cleanup',
    description: 'From spring prep to fall leaf removal, we keep your property pristine through every season so you can enjoy it without the hassle.',
    image: '/service-cleanup.webp',
    tag: null,
    tagColor: 'primary' as const,
  },
];

export default function ServicesSection() {
  return (
    <Box
      id="services"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: 'background.default',
        scrollMarginTop: 80,
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="overline"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              letterSpacing: '0.15em',
              display: 'block',
              mb: 1,
            }}
          >
            What We Do
          </Typography>
          <Typography
            variant="h2"
            sx={{ mb: 2, color: 'text.primary' }}
          >
            Our Services
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 580,
              mx: 'auto',
              fontSize: '1.1rem',
              lineHeight: 1.7,
            }}
          >
            From weekly lawn care to complete landscape transformations — we handle everything your outdoor space needs.
          </Typography>
        </Box>

        {/* Services Grid */}
        <Grid container spacing={3}>
          {services.map((service, idx) => (
            <Grid
              key={service.title}
              size={{ xs: 12, sm: 6, md: idx < 2 ? 6 : 4 }}
            >
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 16px 48px rgba(45,90,39,0.2)',
                  },
                  overflow: 'hidden',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
                elevation={0}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height={idx < 2 ? 240 : 200}
                    image={service.image}
                    alt={service.title}
                    sx={{ objectFit: 'cover' }}
                  />
                  {service.tag && (
                    <Chip
                      label={service.tag}
                      color={service.tagColor}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        fontWeight: 700,
                        fontSize: '0.7rem',
                      }}
                    />
                  )}
                </Box>
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography variant="h5" gutterBottom sx={{ color: 'text.primary' }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {service.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    endIcon={<ArrowForwardIcon />}
                    href="#contact"
                    sx={{
                      fontWeight: 600,
                      '&:hover': {
                        bgcolor: 'primary.main',
                        color: 'common.white',
                      },
                      transition: 'all 0.2s ease',
                    }}
                  >
                    Get Quote
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
