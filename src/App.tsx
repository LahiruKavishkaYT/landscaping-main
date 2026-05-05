import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import theme from './theme';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SocialProofStrip from './components/SocialProofStrip';
import ServicesSection from './components/ServicesSection';
import BeforeAfterGallery from './components/BeforeAfterGallery';
import WhyChooseUs from './components/WhyChooseUs';
import ProcessSection from './components/ProcessSection';
import Testimonials from './components/Testimonials';
import CtaSection from './components/CtaSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: 'background.default', overflowX: 'hidden' }}>
        <Header />
        <HeroSection />
        <SocialProofStrip />
        <ServicesSection />
        <BeforeAfterGallery />
        <WhyChooseUs />
        <ProcessSection />
        <Testimonials />
        <CtaSection />
        <ContactSection />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
