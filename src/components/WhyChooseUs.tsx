import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import DiamondIcon from '@mui/icons-material/Diamond';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const benefits = [
  {
    icon: <WorkspacePremiumIcon sx={{ fontSize: 36 }} />,
    title: 'Experienced Team',
    description: 'Over 12 years transforming Denver yards. Our certified crew brings expertise, artistry, and professionalism to every single project.',
  },
  {
    icon: <AttachMoneyIcon sx={{ fontSize: 36 }} />,
    title: 'Transparent Pricing',
    description: 'No hidden fees, no surprises. You get a detailed written estimate before we touch a single blade of grass. What we quote is what you pay.',
  },
  {
    icon: <EventAvailableIcon sx={{ fontSize: 36 }} />,
    title: 'Reliable Scheduling',
    description: 'We show up when we say we will. Our streamlined scheduling system means no waiting around — your time is as valuable as your landscape.',
  },
  {
    icon: <DiamondIcon sx={{ fontSize: 36 }} />,
    title: 'Premium Materials',
    description: 'We only use locally sourced, high-quality plants, stone, and materials that thrive in Colorado\'s climate and look stunning year after year.',
  },
  {
    icon: <SupportAgentIcon sx={{ fontSize: 36 }} />,
    title: 'After-Care Support',
    description: 'Our relationship doesn\'t end when the project does. We provide ongoing support, seasonal tips, and warranty coverage on all our work.',
  },
];

export default function WhyChooseUs() {
  return (
    <Box
      id="why-us"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: 'background.default',
        scrollMarginTop: 80,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          {/* Left: Header */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}
            >
              Why Choose Us
            </Typography>
            <Typography variant="h2" sx={{ mb: 3 }}>
              The GreenScape Difference
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 4 }}>
              We're not just another lawn company. We're Denver neighbors who are passionate about creating outdoor spaces that families love to live in.
            </Typography>

            {/* Guarantee badge */}
            <Box
              sx={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: 140,
                height: 140,
                borderRadius: '50%',
                border: '3px solid',
                borderColor: 'primary.main',
                textAlign: 'center',
                p: 2,
                background: 'linear-gradient(135deg, #f0f7ef 0%, #e8f5e6 100%)',
              }}
            >
              <WorkspacePremiumIcon sx={{ color: 'primary.main', fontSize: 32, mb: 0.5 }} />
              <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', lineHeight: 1.2, fontSize: '0.75rem' }}>
                100%
                <br />
                SATISFACTION
                <br />
                GUARANTEE
              </Typography>
            </Box>
          </Grid>

          {/* Right: Benefits */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                gap: 2.5,
              }}
            >
              {benefits.map((benefit, idx) => (
                <Paper
                  key={benefit.title}
                  elevation={0}
                  sx={{
                    p: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 3,
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      borderColor: 'primary.light',
                      boxShadow: '0 8px 32px rgba(45,90,39,0.12)',
                      transform: 'translateY(-4px)',
                      bgcolor: '#f9fdf8',
                    },
                    ...(idx === 4 && { gridColumn: { sm: '1 / -1' }, maxWidth: { sm: '50%' } }),
                  }}
                >
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 60,
                      height: 60,
                      borderRadius: 2,
                      bgcolor: 'primary.main',
                      color: 'common.white',
                      mb: 2,
                      background: 'linear-gradient(135deg, #2d5a27 0%, #4a8c42 100%)',
                    }}
                  >
                    {benefit.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {benefit.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {benefit.description}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
