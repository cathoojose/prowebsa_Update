import React, { useRef, useEffect } from 'react'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Card from '@mui/material/Card'
import { Link as RouterLink } from 'react-router-dom'
import CarouselLogos from "./CarouselLogos";

import CodeIcon from '@mui/icons-material/Code'
import MarketingIcon from '@mui/icons-material/Campaign';
import SecurityIcon from '@mui/icons-material/Security';

// i18n
import { useTranslation } from "react-i18next";

// Nouveau composant pour l'animation d'ondes
const WaveBackground = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let objects = [];

    // Ajuster la taille du canvas
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    // Classe point avec ondes
    class WavePoint {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = 3;
        this.waves = [];
      }

      update() {
        if (Math.random() < 0.01) {
          this.waves.push({ r: this.radius, alpha: 1 });
        }
        this.draw();
      }

      draw() {
        // Point central
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Ondes circulaires
        for (let i = 0; i < this.waves.length; i++) {
          this.waves[i].r += 0.6;
          this.waves[i].alpha -= 0.01;
          if (this.waves[i].alpha <= 0) {
            this.waves.splice(i, 1);
            i--;
          } else {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.waves[i].r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(56,189,248,${this.waves[i].alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }

    const init = () => {
      objects = Array.from({ length: 30 }, () => new WavePoint());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      objects.forEach(o => o.update());
      animationFrameId = requestAnimationFrame(animate);
    };

    // Initialisation
    resizeCanvas();
    init();
    animate();

    // Gestion du redimensionnement
    const handleResize = () => {
      resizeCanvas();
      init();
    };

    window.addEventListener('resize', handleResize);

    // Nettoyage
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
        background: 'radial-gradient(circle at center, #0a192f 0%, #000 100%)'
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block'
        }}
      />
    </Box>
  );
};

export default function Homepage() {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const services = [
    { title: t("homepage.services.web.title"), desc: t("homepage.services.web.desc"), icon: <CodeIcon sx={{ mr: 1, color: '#ff5600' }} /> },
    { title: t("homepage.services.marketing.title"), desc: t("homepage.services.marketing.desc"), icon: <MarketingIcon sx={{ mr: 1, color: '#ff5600' }} /> },
    { title: t("homepage.services.security.title"), desc: t("homepage.services.security.desc"), icon: <SecurityIcon sx={{ mr: 1, color: '#ff5600' }} /> },
  ];

  const teamMembers = [
    { name: t("homepage.team.0.name"), role: t("homepage.team.0.role") },
    { name: t("homepage.team.1.name"), role: t("homepage.team.1.role") },
    { name: t("homepage.team.2.name"), role: t("homepage.team.2.role") },
    { name: t("homepage.team.3.name"), role: t("homepage.team.3.role") },
  ];

  const titleBlueGradientStyle = {
    background: 'linear-gradient(90deg, rgba(55,138,232,1) 0%, rgba(86,141,255,1) 50%, rgba(120,170,255,1) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent'
  };

  const textBlocks = [
    {
      title: t("homepage.blocks.0.title"),
      textLines: t("homepage.blocks.0.lines", { returnObjects: true }),
      align: "left",
    },
    {
      title: t("homepage.blocks.1.title"),
      textLines: t("homepage.blocks.1.lines", { returnObjects: true }),
      align: "right",
    },
    {
      title: t("homepage.blocks.2.title"),
      textLines: t("homepage.blocks.2.lines", { returnObjects: true }),
      align: "left",
    },
    {
      title: t("homepage.blocks.3.title"),
      textLines: t("homepage.blocks.3.lines", { returnObjects: true }),
      align: "right",
    },
  ];

  return (
    <>
      {/* ===== Hero Section ===== */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          minHeight: { xs: 420, md: 700 },
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: `
          radial-gradient(1200px 800px at 70% 0%, #0a1c63ff, rgba(17,29,77,0.4) 60%),
          radial-gradient(900px 600px at 0% 20%, #0b1536, rgba(11,21,54,0.2) 60%),
          linear-gradient(180deg, #1a234b 70%,  #0e1738 100%)`,
        }}
      >
        <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.10)' }} />
        {/* Animated blue bubbles background (clusters) */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
            '&::before, &::after': {
              content: '""',
              position: 'absolute',
              borderRadius: '50%',
              filter: 'blur(8px)',
              background: 'radial-gradient(circle at 30% 30%, rgba(55, 138, 232, 0.7), rgba(11, 26, 81, 1) 60%)',
              width: 340,
              height: 340,
              animation: 'floatY 9s ease-in-out infinite',
              boxShadow: 'inset -20px -30px 60px rgba(0, 0, 0, 0.38), 0 20px 40px rgba(0,0,0,0.35)'
            },
            '&::before': { top: -80, left: -60, animationDelay: '0s' },
            '&::after': {
              bottom: -120, right: -100,
              background: 'radial-gradient(circle at 70% 70%, rgba(86,141,255,0.5), rgba(30,100,220,0.0) 60%)',
              width: 420, height: 420, animationDelay: '3s'
            },
            '@keyframes floatY': {
              '0%, 100%': { transform: 'translateY(0) scale(1)' },
              '50%': { transform: 'translateY(-20px) scale(1.05)' }
            }
          }}
        />
        {/* Additional bubbles for depth */}
        <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <Box sx={{
            position: 'absolute', top: 60, left: 80, width: 140, height: 140, borderRadius: '50%',
            background: 'radial-gradient( circle at 35% 35%, rgba(110,160,255,0.6), rgba(20,80,200,0) 70% )',
            filter: 'blur(2px)', animation: 'floatX 12s ease-in-out infinite',
            boxShadow: 'inset -10px -20px 40px rgba(0,0,0,0.25), 0 10px 20px rgba(0,0,0,0.25)'
          }} />
          <Box sx={{
            position: 'absolute', top: 120, left: 180, width: 90, height: 90, borderRadius: '50%',
            background: 'radial-gradient( circle at 35% 35%, rgba(110,160,255,0.5), rgba(20,80,200,0) 65% )',
            filter: 'blur(1px)', animation: 'floatX 14s ease-in-out -2s infinite',
            boxShadow: 'inset -8px -16px 32px rgba(0,0,0,0.25), 0 8px 16px rgba(0,0,0,0.25)'
          }} />
          <Box sx={{
            position: 'absolute', top: 200, right: 140, width: 190, height: 190, borderRadius: '50%',
            background: 'radial-gradient( circle at 35% 35%, rgba(90,150,255,0.55), rgba(20,80,200,0) 60% )',
            filter: 'blur(3px)', animation: 'floatX 16s ease-in-out -4s infinite',
            boxShadow: 'inset -14px -24px 48px rgba(0,0,0,0.28), 0 14px 28px rgba(0,0,0,0.28)'
          }} />
          <Box sx={{
            position: 'absolute', bottom: 60, right: 60, width: 120, height: 120, borderRadius: '50%',
            background: 'radial-gradient( circle at 35% 35%, rgba(120,170,255,0.55), rgba(20,80,200,0) 60% )',
            filter: 'blur(2px)', animation: 'floatX 18s ease-in-out -6s infinite',
            boxShadow: 'inset -10px -20px 40px rgba(0,0,0,0.25), 0 10px 20px rgba(0,0,0,0.25)'
          }} />
          <Box sx={{
            '@keyframes floatX': {
              '0%, 100%': { transform: 'translateX(0) translateY(0)' },
              '50%': { transform: 'translateX(18px) translateY(-10px)' }
            }
          }} />
        </Box>
        {/* Parallax waves at the bottom */}
        <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <Box sx={{
            position: 'absolute', bottom: -40, left: '-20%', width: '140%', height: '32%',
            background: 'radial-gradient(120% 100% at 50% 100%, rgba(7,16,40,0.95) 55%, rgba(7,16,40,0) 56%)',
            animation: 'drift 22s linear infinite', opacity: 0.9
          }} />
          <Box sx={{
            position: 'absolute', bottom: -30, left: '-25%', width: '150%', height: '26%',
            background: 'radial-gradient(120% 100% at 50% 100%, rgba(9,19,48,0.95) 55%, rgba(9,19,48,0) 56%)',
            animation: 'drift 28s linear -6s infinite', opacity: 0.8
          }} />
          <Box sx={{
            position: 'absolute', bottom: -20, left: '-30%', width: '160%', height: '22%',
            background: 'radial-gradient(120% 100% at 50% 100%, rgba(11,22,58,0.95) 55%, rgba(11,22,58,0) 56%)',
            animation: 'drift 36s linear -12s infinite', opacity: 0.75
          }} />
          <Box sx={{
            '@keyframes drift': {
              '0%': { transform: 'translateX(0)' },
              '100%': { transform: 'translateX(-6%)' }
            }
          }} />
        </Box>
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          {/* Glassmorphism hero panel */}
          <Box
            sx={{
              maxWidth: { xs: '100%', md: '72%' },
              px: { xs: 2, md: 4 },
              py: { xs: 3, md: 4 },
              borderRadius: 3,
              pt: { xs: 12, md: 16 } // ✅ ajoute du padding top pour mobile/tablette

            }}
          >
            <Stack spacing={2}>
            <Typography variant="h3" fontWeight={800} sx={{ color: 'common.white' }}>
              {t("homepage.hero.title")}
            </Typography>
            <Typography variant="h6" sx={{ color: 'common.white', opacity: 0.95, fontWeight: 400 }}>
              {t("homepage.hero.subtitle")}
            </Typography>
            <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
              <Button component={RouterLink} to="/about" variant="contained"
                sx={{ bgcolor: '#ff5600', '&:hover': { bgcolor: '#bf3a27' } }}>
                {t("homepage.hero.learn_more")}
              </Button>
              <Button component={RouterLink} to="/contact" variant="outlined"
                  sx={{
                    color: 'common.white', borderColor: 'common.white',
                    '&:hover': { borderColor: 'common.white', bgcolor: 'rgba(255,255,255,0.1)' }
                  }}>
                {t("homepage.hero.hire")}
              </Button>
            </Stack>
          </Stack>
          </Box>
        </Container>
      </Box>

      {/* ===== Explore Our Services ===== */}
      <Box component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: 'grey.50' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight={900} sx={{ mb: 3, textAlign: 'center', ...titleBlueGradientStyle }}>
            {t("homepage.services.title")}
          </Typography>

         <Box 
  sx={{ 
    display: 'grid',
    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, 
    gap: 3, 
    alignItems: 'stretch' 
  }}
>
  {services.map((svc) => (
    <Box key={svc.title} sx={{ minWidth: 0 }}>
      <Card 
        variant="outlined" 
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          textAlign: 'left', 
          py: 3 
        }}
      >
        <Box sx={{ mb: 2 }}>
          {React.cloneElement(svc.icon, { sx: { fontSize: 50, color: '#ff5600' } })}
        </Box>
        <Typography variant="h6" fontWeight={800} sx={{ mb: 3.5, textAlign: 'center' }}>
          {svc.title}
        </Typography>
        <Typography 
          variant="body2" 
          color="text.secondary"
         
          sx={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'auto', px: 4, xs:8, md:8 }}
        >
          {svc.desc}
        </Typography>
      </Card>
    </Box>
  ))}
</Box>


          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button component={RouterLink} to="/services" variant="contained" size="large"
              sx={{ bgcolor: '#ff5600', '&:hover': { bgcolor: '#bf3a27' }, px: 5 }}>
              {t("homepage.services.all")}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* ===== Web Image Section avec NOUVELLE animation d'ondes ===== */}
      <Box component="section"
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          minHeight: '600px'
        }}
      >
        {/* Nouvelle animation d'ondes en arrière-plan */}
        <WaveBackground />
        
        {/* Overlay sombre pour améliorer la lisibilité du texte */}
        <Box sx={{ 
          position: 'absolute', 
          inset: 0, 
          background: 'rgba(10, 25, 47, 0.7)',
          zIndex: 1 
        }} />
        
        <Container maxWidth="lg" sx={{ position: 'relative', py: { xs: 6, md: 10 }, px: { xs: 2, md: 0 }, zIndex: 2 }}>
          <Stack spacing={4}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography variant="h4" fontWeight={800} sx={{ textAlign: 'center', mb: 2, color: 'common.white' }}>
                {t("homepage.vision.title")}
              </Typography>
              {t("homepage.vision.lines", { returnObjects: true }).map((line, i) => (
                <Typography key={i} variant="body1"
                  sx={{ color: 'common.white', maxWidth: 820, mx: 'auto', textJustify: 'inter-word', mb: 2 }}>
                  {line}
                </Typography>
              ))}
            </Box>

            {textBlocks.map((block, idx) => (
              <Grid container spacing={4} key={idx}
                justifyContent={block.align === "left" ? "flex-start" : "flex-end"}>
                <Grid item xs={12} md={6} sx={{ textAlign: block.align }}>
                  <Typography variant="h5" fontWeight={900} sx={{ color: 'common.white', mb: 1 }}>
                    {block.title}
                  </Typography>

                  {block.textLines.map((line, i) => (
                    <Typography key={i} variant={block.highlight ? "h6" : "body1"}
                      sx={{
                        color: block.highlight ? '#ff5600' : 'common.white',
                        fontWeight: block.highlight ? 800 : 400,
                        textAlign: block.align,
                        textJustify: 'inter-word',
                      }}>
                      {line}
                    </Typography>
                  ))}
                </Grid>
              </Grid>
            ))}
          </Stack>
        </Container>
      </Box>

      <CarouselLogos />

      <div>
       
      </div>

      {/* ===== Join Us ===== */}
      <Box component="section" sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Box sx={{ bgcolor: '#efefef', borderRadius: 2, px: { xs: 2, md: 6 }, py: { xs: 4, md: 6 }, textAlign: 'center' }}>
            <Typography variant="h4" fontWeight={900} sx={{ mb: 1, textAlign: 'center', ...titleBlueGradientStyle }}>
              {t("homepage.join.title")}
            </Typography>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 3, textAlign: 'center' }}>
              {t("homepage.join.subtitle")}
            </Typography>
            <Button component={RouterLink} to="/contact" onClick={scrollToTop} size="large"
              variant="contained" sx={{ bgcolor: '#ff5600', '&:hover': { bgcolor: '#f27438' }, px: 5, borderRadius: 2 }}>
              {t("homepage.join.button")}
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}