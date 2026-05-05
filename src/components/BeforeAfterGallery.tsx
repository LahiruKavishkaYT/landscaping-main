import { useState, useRef, useCallback } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import CompareIcon from '@mui/icons-material/Compare';

function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(pos, 2), 98));
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updatePosition(e.clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  return (
    <Box
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16/9',
        borderRadius: 3,
        overflow: 'hidden',
        cursor: 'ew-resize',
        userSelect: 'none',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
      }}
    >
      {/* After (full width base) */}
      <Box
        component="img"
        src="/after-yard.webp"
        alt="After landscaping"
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* Before (clipped) */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
        }}
      >
        <Box
          component="img"
          src="/before-yard.webp"
          alt="Before landscaping"
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Box>

      {/* Divider line */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${sliderPos}%`,
          width: 3,
          bgcolor: 'common.white',
          transform: 'translateX(-50%)',
          boxShadow: '0 0 8px rgba(0,0,0,0.4)',
        }}
      />

      {/* Handle */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: `${sliderPos}%`,
          transform: 'translate(-50%, -50%)',
          width: 48,
          height: 48,
          borderRadius: '50%',
          bgcolor: 'common.white',
          boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
        }}
      >
        <CompareIcon sx={{ color: 'primary.main', fontSize: 24 }} />
      </Box>

      {/* Labels */}
      <Chip
        label="BEFORE"
        size="small"
        sx={{
          position: 'absolute',
          top: 16,
          left: 16,
          bgcolor: 'rgba(0,0,0,0.6)',
          color: 'white',
          fontWeight: 700,
          letterSpacing: '0.08em',
          fontSize: '0.7rem',
        }}
      />
      <Chip
        label="AFTER"
        size="small"
        sx={{
          position: 'absolute',
          top: 16,
          right: 16,
          bgcolor: 'primary.main',
          color: 'white',
          fontWeight: 700,
          letterSpacing: '0.08em',
          fontSize: '0.7rem',
        }}
      />
    </Box>
  );
}

export default function BeforeAfterGallery() {
  return (
    <Box
      id="gallery"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: '#f5f3ee',
        scrollMarginTop: 80,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}
          >
            Transformations
          </Typography>
          <Typography variant="h2" sx={{ mb: 2 }}>
            See the Difference
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 540, mx: 'auto', fontSize: '1.1rem' }}>
            Drag the slider to reveal the stunning transformation we created for a Denver homeowner.
          </Typography>
        </Box>

        <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
          <BeforeAfterSlider />
          <Box sx={{ pt: 2.5, px: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Highlands Ranch Backyard Makeover
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Complete landscape design, sod installation, stone patio & garden beds
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" color="primary.main" fontWeight={800}>6</Typography>
                <Typography variant="caption" color="text.secondary">Days to complete</Typography>
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" color="secondary.main" fontWeight={800}>+28%</Typography>
                <Typography variant="caption" color="text.secondary">Home value increase</Typography>
              </Box>
            </Box>
          </Box>
        </Paper>

        <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary', mt: 3 }}>
          Drag the slider to compare &bull; All work completed by our Denver team
        </Typography>
      </Container>
    </Box>
  );
}
