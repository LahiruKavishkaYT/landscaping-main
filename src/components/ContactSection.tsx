import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SendIcon from '@mui/icons-material/Send';

const services = [
  'Lawn Care',
  'Landscape Design',
  'Hardscaping',
  'Irrigation Systems',
  'Seasonal Cleanup',
  'Full Yard Makeover',
  'Other',
];

const contactInfo = [
  {
    icon: <PhoneIcon sx={{ color: 'primary.main' }} />,
    label: 'Phone',
    value: '(555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: <EmailIcon sx={{ color: 'primary.main' }} />,
    label: 'Email',
    value: 'hello@greenscapepro.com',
    href: 'mailto:hello@greenscapepro.com',
  },
  {
    icon: <LocationOnIcon sx={{ color: 'primary.main' }} />,
    label: 'Service Area',
    value: 'Denver Metro & Surrounding Counties',
    href: null,
  },
  {
    icon: <AccessTimeIcon sx={{ color: 'primary.main' }} />,
    label: 'Hours',
    value: 'Mon–Sat: 7am–6pm',
    href: null,
  },
];

const serviceAreas = [
  'Denver', 'Highlands Ranch', 'Parker', 'Centennial',
  'Littleton', 'Aurora', 'Castle Rock', 'Lone Tree', 'Englewood',
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: '#f5f3ee',
        scrollMarginTop: 80,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}
          >
            Get In Touch
          </Typography>
          <Typography variant="h2" sx={{ mb: 2 }}>
            Get Your Free Estimate
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 520, mx: 'auto', fontSize: '1.1rem' }}>
            Tell us about your project and we'll get back to you the same day with a free, no-obligation estimate.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, md: 5 },
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              {submitted ? (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      bgcolor: 'rgba(45,90,39,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3,
                    }}
                  >
                    <SendIcon sx={{ fontSize: 36, color: 'primary.main' }} />
                  </Box>
                  <Typography variant="h5" gutterBottom fontWeight={700}>
                    We'll be in touch soon!
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Thank you for reaching out. Our team will contact you within the same business day to schedule your free estimate.
                  </Typography>
                  <Alert severity="success" sx={{ mt: 3, textAlign: 'left' }}>
                    Expect a call from (555) 123-4567 within a few hours.
                  </Alert>
                </Box>
              ) : (
                <Box component="form" onSubmit={handleSubmit}>
                  <Typography variant="h6" fontWeight={700} gutterBottom sx={{ mb: 3 }}>
                    Request a Free Quote
                  </Typography>
                  <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Full Name"
                        required
                        value={formData.name}
                        onChange={handleChange('name')}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        required
                        value={formData.phone}
                        onChange={handleChange('phone')}
                        variant="outlined"
                        type="tel"
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        label="Email Address"
                        required
                        value={formData.email}
                        onChange={handleChange('email')}
                        variant="outlined"
                        type="email"
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        select
                        label="Service Needed"
                        required
                        value={formData.service}
                        onChange={handleChange('service')}
                        variant="outlined"
                      >
                        {services.map((s) => (
                          <MenuItem key={s} value={s}>{s}</MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Tell us about your project (optional)"
                        value={formData.message}
                        onChange={handleChange('message')}
                        variant="outlined"
                        placeholder="Describe your yard, goals, and any specific needs..."
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        endIcon={<SendIcon />}
                        sx={{
                          py: 1.75,
                          fontSize: '1.05rem',
                          '&:hover': { transform: 'translateY(-2px)' },
                          transition: 'transform 0.2s ease',
                        }}
                      >
                        Send My Request
                      </Button>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5, textAlign: 'center' }}>
                        Same-day response guaranteed &bull; No spam, ever
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Paper>
          </Grid>

          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={3}>
              {/* Contact details */}
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                }}
              >
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Contact Info
                </Typography>
                <Stack spacing={2.5} sx={{ mt: 2 }}>
                  {contactInfo.map((info) => (
                    <Box key={info.label} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Box sx={{ mt: 0.25 }}>{info.icon}</Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {info.label}
                        </Typography>
                        {info.href ? (
                          <Typography
                            component="a"
                            href={info.href}
                            variant="body2"
                            sx={{
                              display: 'block',
                              color: 'text.primary',
                              fontWeight: 600,
                              textDecoration: 'none',
                              '&:hover': { color: 'primary.main' },
                            }}
                          >
                            {info.value}
                          </Typography>
                        ) : (
                          <Typography variant="body2" fontWeight={600}>{info.value}</Typography>
                        )}
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Paper>

              {/* Click to call */}
              <Button
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                startIcon={<PhoneIcon />}
                href="tel:+15551234567"
                sx={{ py: 1.75, fontSize: '1.05rem' }}
              >
                Call (555) 123-4567
              </Button>

              {/* Service areas */}
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                }}
              >
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Service Areas
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Proudly serving the greater Denver Metro area:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {serviceAreas.map((area) => (
                    <Box
                      key={area}
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        bgcolor: 'rgba(45,90,39,0.08)',
                        borderRadius: 10,
                        border: '1px solid rgba(45,90,39,0.15)',
                      }}
                    >
                      <Typography variant="caption" sx={{ color: 'primary.dark', fontWeight: 600 }}>
                        {area}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
