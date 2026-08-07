// Portfolio.js - DESIGN STYLE FIVERR avec 4 cartes par ligne
// CORRECTION : Suppression des doublons pour Miceva, GraceInvite, CMP
// CORRECTION : Images séparées pour La Parole Qui Change (Web vs Mobile)

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Container,
  Box,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Chip,
  Stack,
  Tooltip,
  Fade,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Avatar,
  Rating,
} from "@mui/material";
import {
  Web as WebIcon,
  PhoneAndroid as MobileIcon,
  DesignServices as DesignIcon,
  FilterList as FilterIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  Visibility as ViewIcon,
  Launch as LaunchIcon,
  Language as WebLinkIcon,
  Apple as AppleIcon,
  Android as AndroidIcon,
  ExpandMore as ExpandMoreIcon,
  ViewModule as TemplateIcon,
  PlayCircleOutline as VideoIcon,
  Description as PdfIcon,
  Download as DownloadIcon,
  Verified as VerifiedIcon,
  Storefront as StorefrontIcon,
} from "@mui/icons-material";
import ProjectPopup from "./ProjectPopup";

// Assets Web
import sitebannerImage from "../assets/sitebanner1.png";
import siteImage from "../assets/sitebanner1.png";
import sitebanner2 from "../assets/site2.png";
import site2 from "../assets/sitebanner2.png";
import sitebanner3 from "../assets/site3.png";
import site3 from "../assets/sitebanner3.png";
import site1 from "../assets/site1.png";
import miceva from "../assets/miceva.png";
import cmp from "../assets/cmpbanner.png";
import grace from "../assets/graceinvitebanner.png";
import cyberBanner from "../assets/Cyberbanner.png";
import laparolequichangeBanner from "../assets/laparolequichangebanner.png"; // NOUVEAU : Banner Web pour La Parole Qui Change

// Assets Mobile
import akademixBanner from "../assets/akademix_banner.jpg";
import akademixScreen1 from "../assets/akademix_screen1.jpg";
import lapawoliBanner from "../assets/lapawoli_banner.jpg";
import lapawoliScreen1 from "../assets/lapawoli_screen1.jpg";
import lpqcBanner from "../assets/lpqc_banner.jpg";
import lpqcScreen1 from "../assets/lpqc_screen1.jpg";
import gracebanner from "../assets/Graceappbanner.png";

// Assets Design
import menu3cmockup from "../assets/Menu3cmockup.jpg";
import menubook1 from "../assets/menubook1.png";
import magazine1 from "../assets/Magazine1.png";
import magazine from "../assets/magazine.png";

// Assets Templates Video Thumbnails
import sitevideo from "../assets/sitevideo.png";
import sitevideo1 from "../assets/sitevideo1.png";

// Assets NOUVEAUX PROJETS
import micevaBanner from "../assets/miceva_banner.png";
import graceinviteBanner from "../assets/graceinvite_banner.png";
import cmBanner from "../assets/cm_banner.png";

const backgroundPattern = "about.jpeg";

export default function Portfolio() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [viewCounts, setViewCounts] = useState({});

  const getSafeTranslation = (key, defaultValue = []) => {
    try {
      const value = t(key, { returnObjects: true });
      if (Array.isArray(value)) return value;
      if (typeof value === 'string' && value.includes(key)) return defaultValue;
      if (value && typeof value === 'object' && !Array.isArray(value)) return Object.values(value);
      return defaultValue;
    } catch (error) {
      console.error(`Erreur traduction ${key}:`, error);
      return defaultValue;
    }
  };

  const portfolioItemsWeb = React.useMemo(() => {
    const existingWebItems = getSafeTranslation("portfolio.portfolioItems", []);
    return existingWebItems;
  }, [t]);

  const portfolioItemsMobile = React.useMemo(() => {
    const existingMobileItems = getSafeTranslation("portfolio.portfolioItemsMobile", []);
    return existingMobileItems;
  }, [t]);

  const faqs = React.useMemo(() =>
    getSafeTranslation("portfolio.faqs", []), [t]);

  const resources = React.useMemo(() =>
    getSafeTranslation("portfolio.resources", []), [t]);

  const portfolioItemsTemplates = React.useMemo(() => {
    const templates = getSafeTranslation("portfolio.templates", []);
    if (!Array.isArray(templates) || templates.length === 0) return [];
    return templates
      .filter(template => template.videoDemo && template.videoDemo !== "")
      .map((template) => {
        let videoThumbnail = siteImage;
        if (template.title && (
          template.title.includes("Institutionnelle") ||
          template.title.includes("Église") ||
          template.title.includes("Eglise")
        )) {
          videoThumbnail = template.title.includes("Institutionnelle") ? sitevideo : sitevideo1;
        } else if (template.title && (
          template.title.includes("Institutional") ||
          template.title.includes("Church")
        )) {
          videoThumbnail = template.title.includes("Institutional") ? sitevideo : sitevideo1;
        }
        return {
          id: template.id || `template-${Date.now()}-${Math.random()}`,
          title: template.title || "Template sans nom",
          description: template.description || template.desc || "Description non disponible",
          thumbnail: videoThumbnail,
          videoDemo: template.videoDemo,
          features: Array.isArray(template.features) ? template.features : [],
          tech: Array.isArray(template.tech) ? template.tech : [],
          demoUrl: template.demoUrl || "#",
          price: template.price || "",
          available: template.available !== false,
        };
      });
  }, [t]);

  const portfolioItemsDesign = React.useMemo(() => {
    try {
      const designProjects = t("portfolio.designProjects", { returnObjects: true });
      if (Array.isArray(designProjects) && designProjects.length > 0) return designProjects;
      return [
        { title: "Menu 3C", desc: "Design de menu pour restaurant", tech: ["Print Design", "Typography"] },
        { title: "Magazine Design", desc: "Conception de magazine digital", tech: ["InDesign", "Editorial Design", "Layout Design"] },
      ];
    } catch (error) {
      return [];
    }
  }, [t]);

  const categories = React.useMemo(() => [
    { id: "all",       label: "Tous",       count: portfolioItemsWeb.length + portfolioItemsMobile.length + portfolioItemsDesign.length + portfolioItemsTemplates.length + resources.length, icon: null },
    { id: "web",       label: "Site Web",   count: portfolioItemsWeb.length,       icon: <WebIcon /> },
    { id: "mobile",    label: "Mobile",     count: portfolioItemsMobile.length,    icon: <MobileIcon /> },
    { id: "design",    label: "Design",     count: portfolioItemsDesign.length,    icon: <DesignIcon />, comingSoon: false },
    { id: "template",  label: "Templates",  count: portfolioItemsTemplates.length, icon: <TemplateIcon />, comingSoon: false },
    { id: "resources", label: "Ressources", count: resources.length,               icon: <PdfIcon />, comingSoon: false },
  ], [portfolioItemsWeb.length, portfolioItemsMobile.length, portfolioItemsDesign.length, portfolioItemsTemplates.length, resources.length]);



  const getImagesForProject = (title, category) => {
    if (title?.includes("Miceva") || title?.includes("MICEVA")) return [micevaBanner || sitebannerImage, miceva];

    // GraceInvite : Web vs Mobile
    if (title?.includes("GraceInvite") || title?.includes("graceInvite") || title?.includes("Grace Invite")) {
      if (category === "mobile") return [gracebanner];        
      return [graceinviteBanner || sitebanner3, grace];          
    }

    if (title?.includes("CMP") || title?.includes("Centre Universitaire")) return [cmBanner || sitebanner2, cmp];
    if (title?.includes("Université") || title?.includes("Universite")) return [sitebannerImage, site1];

    // Lapawoli : Web vs Mobile
    if (title?.includes("Lapawoli") || title?.includes("lapawoli")) {
      if (category === "mobile") return [lapawoliBanner, lapawoliScreen1];
      return [site3, sitebanner3];                                          
    }

    // La Parole Qui Change : Web vs Mobile
    if (title?.includes("La Parole Qui Change") || title?.includes("La Parole") || title?.includes("la parole")) {
      if (category === "mobile") return [lpqcBanner, lpqcScreen1];         
      return [laparolequichangeBanner, lpqcScreen1];                        
    }

    if (title?.includes("Akademix")) return [akademixBanner, akademixScreen1];
    if (title?.includes("Calvary Chapel")) return [sitebanner2, site2];
    if (title?.includes("Universite Espoir") || title?.includes("Université Espoir")) return [sitebannerImage, site1];
    if (title?.includes("Menu") || title?.includes("Menu Restaurant")) return [menu3cmockup, menubook1];
    if (title?.includes("Magazine") || title?.includes("Magazine Design")) return [magazine1, magazine];

    return null;
  };

  const getThumbnailsForProject = (title, category) => {
    if (title?.includes("Miceva") || title?.includes("MICEVA")) return [micevaBanner || sitebannerImage];

    // GraceInvite : Web vs Mobile
    if (title?.includes("GraceInvite") || title?.includes("graceInvite") || title?.includes("Grace Invite")) {
      if (category === "mobile") return [gracebanner];         
      return [graceinviteBanner || sitebanner3];                 
    }

    if (title?.includes("CMP") || title?.includes("Centre Universitaire")) return [cmBanner || sitebanner2];
    if (title?.includes("Université") || title?.includes("Universite")) return [sitebannerImage];

    // Lapawoli : Web vs Mobile
    if (title?.includes("Lapawoli") || title?.includes("lapawoli")) {
      if (category === "mobile") return [lapawoliBanner];  
      return [sitebanner3];                             
    }

    // La Parole Qui Change : Web vs Mobile
    if (title?.includes("La Parole Qui Change") || title?.includes("La Parole") || title?.includes("la parole")) {
      if (category === "mobile") return [lpqcBanner];                
      return [laparolequichangeBanner];                            
    }

    if (title?.includes("Akademix")) return [akademixBanner];
    if (title?.includes("Calvary Chapel")) return [sitebanner2];
    if (title?.includes("Universite Espoir") || title?.includes("Université Espoir")) return [sitebannerImage];
    if (title?.includes("Menu") || title?.includes("Menu Restaurant")) return [menu3cmockup];
    if (title?.includes("Magazine") || title?.includes("Magazine Design")) return [magazine1];

    return null;
  };

  const getLinksForProject = (title, type) => {
    if (title?.includes("MICEVA") && type === "web") {
      return { web: "https://www.miceva.org" };
    }
    if (title?.includes("GraceInvite") && type === "web") {
      return { web: "https://graceinvite.prowebsa.com/" };
    }
    if (title?.includes("GraceInvite") && type === "mobile") {
      return { 
        playStore: "https://play.google.com/store/apps/details?id=com.graceinvite",
         status:"coming-soon", // ou "active", "disabled"
         label: "Play Store - Coming Soon"
      };
    }
    if (title?.includes("CMP") && type === "web") {
      return { web: "https://www.cmp.edu.ht" };
    }
    if (title?.includes("Université") && type === "web") {
      return { web: "https://www.uespoir.com" };
    }
    if (title?.includes("Lapawoli") && type === "web") {
      return { web: "https://www.lapawoli.com", playStore: "https://play.google.com/store/apps/details?id=com.prowebsa.lapawoli" };
    }
    if ((title?.includes("La Parole") || title?.includes("La Parole Qui Change")) && type === "web") {
      return { web: "https://www.laparolequichange.org" };
    }
    if (title?.includes("Akademix") && type === "mobile") {
      return { web: "https://ns.uespoir.edu.ht/", playStore: "https://play.google.com/store/apps/details?id=com.uespoir.akademix", appStore: "https://apps.apple.com/us/app/akademix/id6756327241" };
    }
    if ((title?.includes("La Parole") || title?.includes("La Parole Qui Change")) && type === "mobile") {
      return { playStore: "https://play.google.com/store/apps/details?id=org.laparolequichange.lpqc", appStore: "https://apps.apple.com/us/app/la-parole-qui-change/id6751372532", web: "https://www.laparolequichange.org" };
    }
    return null;
  };

  const allProjects = React.useMemo(() => {
    const createSafeProject = (item, idx, category, defaultType) => {
      if (!item) return null;
      
      let images, thumbnails, links;
      
      // On passe maintenant la category aux fonctions d'images
      const customImages = getImagesForProject(item.title, category);
      const customThumbnails = getThumbnailsForProject(item.title, category);
      const customLinks = getLinksForProject(item.title, category);
      
      if (customImages) {
        images = customImages;
        thumbnails = customThumbnails;
        links = customLinks || {};
      } else {
        images = [sitebannerImage, site1];
        thumbnails = [sitebannerImage];
        links = {};
      }
      
      return {
        ...item,
        id: item.id || `${category}-${idx}-${Date.now()}`,
        category,
        type: defaultType,
        rating: category === "template" ? 5.0 : 4.9,
        reviews: Math.floor(Math.random() * 300) + 50,
        images,
        thumbnails,
        links,
        featured: idx === 0 && category === "web",
        date: "2025",
        title: item.title || `Projet ${idx + 1}`,
        desc: item.desc || item.description || "Description du projet",
        tech: Array.isArray(item.tech) ? item.tech : [],
        seller: "PROWEBSA",
        verified: true,
      };
    };

    const createResourceProject = (resource, idx) => ({
      ...resource,
      id: resource.id || `resource-${idx}`,
      category: "resources",
      type: "Ressource PDF",
      rating: 5.0,
      reviews: Math.floor(Math.random() * 50) + 20,
      images: [cyberBanner],
      thumbnails: [cyberBanner],
      links: {},
      featured: false,
      date: "2024",
      isResource: true,
      fileUrl: resource.fileUrl,
      fileName: resource.fileName,
      seller: "PROWEBSA",
      verified: true,
    });

    return [
      ...portfolioItemsWeb.map((item, idx) => createSafeProject(item, idx, "web", "Site Web")).filter(Boolean),
      ...portfolioItemsMobile.map((item, idx) => createSafeProject(item, idx, "mobile", "Application")).filter(Boolean),
      ...portfolioItemsDesign.map((item, idx) => createSafeProject(item, idx, "design", "Design Graphique")).filter(Boolean),
      ...portfolioItemsTemplates.map((item, idx) => ({
        ...item,
        id: item.id || `template-${idx}`,
        category: "template",
        type: "Template",
        rating: 5.0,
        reviews: Math.floor(Math.random() * 30) + 10,
        images: item.thumbnail ? [item.thumbnail] : [siteImage],
        thumbnails: item.thumbnail ? [item.thumbnail] : [siteImage],
        links: item.demoUrl ? { web: item.demoUrl } : {},
        videoDemo: item.videoDemo,
        features: item.features || [],
        price: item.price || "",
        available: true,
        featured: false,
        date: "2024",
        seller: "PROWEBSA",
        verified: true,
      })),
      ...resources.map((resource, idx) => createResourceProject(resource, idx)),
    ].filter(Boolean);
  }, [portfolioItemsWeb, portfolioItemsMobile, portfolioItemsDesign, portfolioItemsTemplates, resources]);

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "all") return allProjects;
    return allProjects.filter(project => project.category === selectedCategory);
  }, [selectedCategory, allProjects]);

  const handleProjectView = (projectId) => {
    setViewCounts(prev => ({ ...prev, [projectId]: (prev[projectId] || 0) + 1 }));
  };

  const handleDownload = (fileUrl, fileName) => {
    window.open(fileUrl, '_blank');
  };

  return (
    <Box sx={{ bgcolor: "#f8f9fa", minHeight: "100vh" }}>
      {/* ── HERO ── */}
      <Box sx={{ bgcolor: "#0d47a1", py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="h1" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, fontWeight: 800, mb: 2, color: "white" }}>
              {t("portfolio.hero.title", "Portfolio")}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 400, color: "rgba(255,255,255,0.9)", fontSize: { xs: "1rem", md: "1.2rem" } }}>
              {t("portfolio.hero.subtitle", "Découvrez nos réalisations professionnelles")}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* ── FILTRES + GRILLE ── */}
      <Box sx={{ width: "100%", px: { xs: 2, sm: 3, md: 5, lg: 6 }, py: 4, boxSizing: "border-box" }}>
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, justifyContent: "center", mb: 4 }}>
          {categories.map((category) => (
            <Chip
              key={category.id}
              icon={category.icon}
              label={`${category.label}${category.count > 0 ? ` (${category.count})` : ''}`}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? "filled" : "outlined"}
              color={selectedCategory === category.id ? "primary" : "default"}
              sx={{ fontWeight: 600, borderRadius: "30px", px: 1.5, py: 2.5, fontSize: "0.85rem", '& .MuiChip-icon': { fontSize: "1.1rem" } }}
              disabled={category.comingSoon}
            />
          ))}
        </Stack>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }} />
        </Box>

        {filteredProjects.length > 0 ? (
          <Box sx={{ display: "grid", gap: "20px", gridTemplateColumns: { xs: "repeat(1, 1fr)", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" } }}>
            {filteredProjects.map((project) => (
              <FiverrStyleCard
                key={project.id}
                project={project}
                onView={() => { handleProjectView(project.id); setSelectedProject(project); }}
                viewCount={viewCounts[project.id] || 0}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                isHovered={hoveredProject === project.id}
                t={t}
                onDownload={handleDownload}
              />
            ))}
          </Box>
        ) : (
          <Box sx={{ textAlign: "center", py: 10, bgcolor: "white", borderRadius: 2 }}>
            <FilterIcon sx={{ fontSize: 60, color: "#94a3b8", mb: 3 }} />
            <Typography variant="h5" color="#475569" gutterBottom sx={{ fontWeight: 700 }}>Aucun projet trouvé</Typography>
            <Button variant="contained" onClick={() => setSelectedCategory("all")} sx={{ bgcolor: "#1dbf73", mt: 2 }}>Voir tous les projets</Button>
          </Box>
        )}
      </Box>

      {/* ── FAQ ── */}
      <Box component="section" sx={{ py: 8, bgcolor: "white", mt: 4 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, color: "#1e293b", fontSize: { xs: "1.8rem", md: "2.2rem" } }}>Questions Fréquentes</Typography>
          </Box>
          <Box sx={{ maxWidth: "800px", margin: "0 auto" }}>
            {Array.isArray(faqs) && faqs.length > 0 ? (
              faqs.map((f, i) => (
                <Accordion key={i} disableGutters sx={{ mb: 2, borderRadius: "8px !important", border: "1px solid #e2e8f0", '&:before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#1dbf73" }} />} sx={{ bgcolor: "white" }}>
                    <Typography variant="h6" fontWeight={600}>{f.q || `Question ${i + 1}`}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" color="#475569">{f.a || "Réponse non disponible"}</Typography>
                  </AccordionDetails>
                </Accordion>
              ))
            ) : (
              <Typography variant="body1" color="text.secondary" textAlign="center">Aucune question disponible.</Typography>
            )}
          </Box>
        </Container>
      </Box>

      {selectedProject && <ProjectPopup open={Boolean(selectedProject)} onClose={() => setSelectedProject(null)} project={selectedProject} />}
    </Box>
  );
}


function FiverrStyleCard({ project, onView, viewCount, onMouseEnter, onMouseLeave, isHovered, t, onDownload }) {
  const getCategoryColor = (category) => {
    switch (category) {
      case "web":       return "#0d47a1";
      case "mobile":    return "#ff5600";
      case "design":    return "#ff5600";
      case "template":  return "#0d47a1";
      case "resources": return "#ff5600";
      default:          return "#0d47a1";
    }
  };

  const isTemplate = project.category === "template";
  const isResource  = project.category === "resources";
  const hasVideo    = isTemplate && project.videoDemo;

  const handleResourceDownload = (e) => {
    e.stopPropagation();
    if (onDownload && project.fileUrl) onDownload(project.fileUrl, project.fileName);
  };

  const truncateDesc = (desc, maxLength = 90) => {
    if (!desc) return "";
    return desc.length <= maxLength ? desc : desc.substring(0, maxLength) + "...";
  };

  return (
    <Fade in={true}>
      <Card
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClick={isResource ? undefined : onView}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderRadius: "8px",
          overflow: "hidden",
          border: "1px solid #e4e5e7",
          bgcolor: "white",
          cursor: isResource ? "default" : "pointer",
          transition: "all 0.2s ease",
          '&:hover': {
            borderColor: "#c5c6c9",
            boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
            transform: "translateY(-3px)",
          },
        }}
      >
        <Box sx={{ position: "relative", paddingTop: "56.25%", overflow: "hidden", bgcolor: "#f5f5f5" }}>
          <CardMedia
            component="img"
            image={Array.isArray(project.thumbnails) && project.thumbnails.length > 0 ? project.thumbnails[0] : "/placeholder-image.jpg"}
            alt={project.title || "Projet"}
            sx={{
              position: "absolute",
              top: 0, left: 0,
              width: "100%", height: "100%",
              objectFit: "cover",
              transition: "transform 0.35s ease",
            }}
          />

          {isHovered && !isResource && (
            <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Button variant="contained" startIcon={hasVideo ? <VideoIcon /> : <ViewIcon />}
                sx={{ bgcolor: "white", color: "#222", fontWeight: 700, fontSize: "0.8rem", px: 2.5, py: 0.8, borderRadius: "4px", textTransform: "none", '&:hover': { bgcolor: "#f0f0f0" } }}>
                {hasVideo ? "Voir la démo" : "Voir le projet"}
              </Button>
            </Box>
          )}

          {isResource && isHovered && (
            <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Button variant="contained" startIcon={<DownloadIcon />} onClick={handleResourceDownload}
                sx={{ bgcolor: "white", color: "#222", fontWeight: 700, fontSize: "0.8rem", px: 2.5, py: 0.8, borderRadius: "4px", textTransform: "none", '&:hover': { bgcolor: "#f0f0f0" } }}>
                Télécharger
              </Button>
            </Box>
          )}

          {project.featured && (
            <Chip label="EN VEDETTE" size="small"
              sx={{ position: "absolute", top: 10, left: 10, bgcolor: "#0d47a1", color: "white", fontWeight: 700, fontSize: "0.62rem", height: 20, borderRadius: "3px", '& .MuiChip-label': { px: 1 } }} />
          )}

          {hasVideo && (
            <Chip
              icon={<VideoIcon sx={{ fontSize: "12px !important", color: "white !important" }} />}
              label="Vidéo"
              size="small"
              sx={{ position: "absolute", bottom: 10, left: 10, bgcolor: "rgba(0,0,0,0.65)", color: "white", fontWeight: 600, fontSize: "0.62rem", height: 20, borderRadius: "3px", '& .MuiChip-label': { px: 0.8 } }} />
          )}
        </Box>

        <CardContent sx={{ flexGrow: 1, p: "12px 14px 8px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <Avatar sx={{ width: 22, height: 22, bgcolor: "#0d47a1", fontSize: "0.7rem" }}>P</Avatar>
            <Typography variant="caption" sx={{ color: "#74767e", fontWeight: 500, fontSize: "0.75rem" }}>{project.seller || "PROWEBSA"}</Typography>
            {project.verified && <VerifiedIcon sx={{ fontSize: 13, color: "#0d47a1" }} />}
          </Box>

          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.875rem", lineHeight: 1.35, color: "#404145", display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: "2.4em" }}>
            {project.title || "Titre du projet"}
          </Typography>

          <Typography variant="caption" sx={{ color: "#74767e", fontSize: "0.75rem", lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {truncateDesc(project.desc || project.description || "")}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Rating value={project.rating || 4.8} precision={0.1} size="small" readOnly sx={{ color: "#ffb33e", fontSize: "0.9rem" }} />
            <Typography variant="caption" sx={{ fontWeight: 700, color: "#ffb33e", fontSize: "0.78rem" }}>
              {typeof project.rating === 'number' ? project.rating.toFixed(1) : "4.8"}
            </Typography>
            <Typography variant="caption" sx={{ color: "#74767e", fontSize: "0.72rem" }}>
              ({project.reviews || 0})
            </Typography>
          </Box>
        </CardContent>

        <Box sx={{ px: 1.8, py: 1.2, borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {isResource ? (
            <Button variant="contained" startIcon={<DownloadIcon />} onClick={handleResourceDownload} fullWidth size="small"
              sx={{ bgcolor: "#0d47a1", textTransform: "none", fontSize: "0.75rem", '&:hover': { bgcolor: "#0a3d7a" } }}>
              Télécharger
            </Button>
          ) : (
            <>
              <Box>
                {isTemplate && project.price ? (
                  <Typography variant="body2" sx={{ fontWeight: 700, color: "#404145", fontSize: "0.82rem" }}>
                    À partir de {project.price}
                  </Typography>
                ) : (
                  <Typography variant="caption" sx={{ color: "#74767e", fontSize: "0.72rem" }}>
                    {project.type}
                  </Typography>
                )}
              </Box>
              <Button size="small" variant="contained"
                onClick={(e) => { e.stopPropagation(); onView(); }}
                sx={{ bgcolor: "#0d47a1", color: "white", fontWeight: 600, fontSize: "0.72rem", textTransform: "none", px: 1.8, py: 0.5, borderRadius: "4px", '&:hover': { bgcolor: "#0a3d7a" } }}>
                {t("portfolio.projectCard.details", "Détails")}
              </Button>
            </>
          )}
        </Box>
      </Card>
    </Fade>
  );
}




// // Portfolio.js - DESIGN STYLE FIVERR avec 4 cartes par ligne
// // TOUS les textes originaux sont conservés

// import React, { useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   Container,
//   Box,
//   Grid,
//   Typography,
//   Button,
//   Card,
//   CardContent,
//   CardMedia,
//   CardActions,
//   Chip,
//   Stack,
//   Tooltip,
//   Fade,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Avatar,
//   Rating,
// } from "@mui/material";
// import {
//   Web as WebIcon,
//   PhoneAndroid as MobileIcon,
//   DesignServices as DesignIcon,
//   FilterList as FilterIcon,
//   Star as StarIcon,
//   StarBorder as StarBorderIcon,
//   Visibility as ViewIcon,
//   Launch as LaunchIcon,
//   Language as WebLinkIcon,
//   Apple as AppleIcon,
//   Android as AndroidIcon,
//   ExpandMore as ExpandMoreIcon,
//   ViewModule as TemplateIcon,
//   PlayCircleOutline as VideoIcon,
//   Description as PdfIcon,
//   Download as DownloadIcon,
//   Verified as VerifiedIcon,
//   Storefront as StorefrontIcon,
// } from "@mui/icons-material";
// import ProjectPopup from "./ProjectPopup";

// // Assets Web
// import sitebannerImage from "../assets/sitebanner1.png";
// import siteImage from "../assets/sitebanner1.png";
// import sitebanner2 from "../assets/site2.png";
// import site2 from "../assets/sitebanner2.png";
// import sitebanner3 from "../assets/site3.png";
// import site3 from "../assets/sitebanner3.png";
// import site1 from "../assets/site1.png";
// import cyberBanner from "../assets/Cyberbanner.png";

// // Assets Mobile
// import akademixBanner from "../assets/akademix_banner.jpg";
// import akademixScreen1 from "../assets/akademix_screen1.jpg";
// import lapawoliBanner from "../assets/lapawoli_banner.jpg";
// import lapawoliScreen1 from "../assets/lapawoli_screen1.jpg";
// import lpqcBanner from "../assets/lpqc_banner.jpg";
// import lpqcScreen1 from "../assets/lpqc_screen1.jpg";

// // Assets Design
// import menu3cmockup from "../assets/Menu3cmockup.jpg";
// import menubook1 from "../assets/menubook1.png";
// import magazine1 from "../assets/Magazine1.png";
// import magazine from "../assets/magazine.png";

// // Assets Templates Video Thumbnails
// import sitevideo from "../assets/sitevideo.png";
// import sitevideo1 from "../assets/sitevideo1.png";

// const backgroundPattern = "about.jpeg";

// export default function Portfolio() {
//   const { t } = useTranslation();
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [selectedProject, setSelectedProject] = useState(null);
//   const [hoveredProject, setHoveredProject] = useState(null);
//   const [viewCounts, setViewCounts] = useState({});

//   const getSafeTranslation = (key, defaultValue = []) => {
//     try {
//       const value = t(key, { returnObjects: true });
//       if (Array.isArray(value)) return value;
//       if (typeof value === 'string' && value.includes(key)) return defaultValue;
//       if (value && typeof value === 'object' && !Array.isArray(value)) return Object.values(value);
//       return defaultValue;
//     } catch (error) {
//       console.error(`Erreur traduction ${key}:`, error);
//       return defaultValue;
//     }
//   };

//   const portfolioItemsWeb = React.useMemo(() =>
//     getSafeTranslation("portfolio.portfolioItems", []), [t]);

//   const portfolioItemsMobile = React.useMemo(() =>
//     getSafeTranslation("portfolio.portfolioItemsMobile", []), [t]);

//   const faqs = React.useMemo(() =>
//     getSafeTranslation("portfolio.faqs", []), [t]);

//   const resources = React.useMemo(() =>
//     getSafeTranslation("portfolio.resources", []), [t]);

//   const portfolioItemsTemplates = React.useMemo(() => {
//     const templates = getSafeTranslation("portfolio.templates", []);
//     if (!Array.isArray(templates) || templates.length === 0) return [];
//     return templates
//       .filter(template => template.videoDemo && template.videoDemo !== "")
//       .map((template) => {
//         let videoThumbnail = siteImage;
//         if (template.title && (
//           template.title.includes("Institutionnelle") ||
//           template.title.includes("Église") ||
//           template.title.includes("Eglise")
//         )) {
//           videoThumbnail = template.title.includes("Institutionnelle") ? sitevideo : sitevideo1;
//         } else if (template.title && (
//           template.title.includes("Institutional") ||
//           template.title.includes("Church")
//         )) {
//           videoThumbnail = template.title.includes("Institutional") ? sitevideo : sitevideo1;
//         }
//         return {
//           id: template.id || `template-${Date.now()}-${Math.random()}`,
//           title: template.title || "Template sans nom",
//           description: template.description || template.desc || "Description non disponible",
//           thumbnail: videoThumbnail,
//           videoDemo: template.videoDemo,
//           features: Array.isArray(template.features) ? template.features : [],
//           tech: Array.isArray(template.tech) ? template.tech : [],
//           demoUrl: template.demoUrl || "#",
//           price: template.price || "",
//           available: template.available !== false,
//         };
//       });
//   }, [t]);

//   const portfolioItemsDesign = React.useMemo(() => {
//     try {
//       const designProjects = t("portfolio.designProjects", { returnObjects: true });
//       if (Array.isArray(designProjects) && designProjects.length > 0) return designProjects;
//       return [
//         { title: "Menu 3C", desc: "Design de menu pour restaurant", tech: ["Print Design", "Typography"] },
//         { title: "Magazine Design", desc: "Conception de magazine digital", tech: ["InDesign", "", "Editorial Design", "Layout Design"] },
//       ];
//     } catch (error) {
//       return [];
//     }
//   }, [t]);

//   const categories = React.useMemo(() => [
//     { id: "all",       label: "Tous",       count: portfolioItemsWeb.length + portfolioItemsMobile.length + portfolioItemsDesign.length + portfolioItemsTemplates.length + resources.length, icon: null },
//     { id: "web",       label: "Site Web",   count: portfolioItemsWeb.length,       icon: <WebIcon /> },
//     { id: "mobile",    label: "Mobile",     count: portfolioItemsMobile.length,    icon: <MobileIcon /> },
//     { id: "design",    label: "Design",     count: portfolioItemsDesign.length,    icon: <DesignIcon />, comingSoon: false },
//     { id: "template",  label: "Templates",  count: portfolioItemsTemplates.length, icon: <TemplateIcon />, comingSoon: false },
//     { id: "resources", label: "Ressources", count: resources.length,               icon: <PdfIcon />, comingSoon: false },
//   ], [portfolioItemsWeb.length, portfolioItemsMobile.length, portfolioItemsDesign.length, portfolioItemsTemplates.length, resources.length]);

//   const allProjects = React.useMemo(() => {
//     const createSafeProject = (item, idx, category, defaultType) => ({
//       ...item,
//       id: item.id || `${category}-${idx}-${Date.now()}`,
//       category,
//       type: defaultType,
//       rating: category === "template" ? 5.0 : (4.8 + Math.random() * 0.2),
//       reviews: Math.floor(Math.random() * 300) + 50,
//       images: getProjectImages(item.title || `Projet ${idx}`, idx, category),
//       thumbnails: getProjectThumbnails(item.title || `Projet ${idx}`, idx, category),
//       links: getProjectLinks(item.title || `Projet ${idx}`, category),
//       featured: idx === 0 && category === "web",
//       date: "2024",
//       title: item.title || `Projet ${idx + 1}`,
//       desc: item.desc || item.description || "Description du projet",
//       tech: Array.isArray(item.tech) ? item.tech : [],
//       seller: "ProWebSA",
//       verified: true,
//     });

//     const createResourceProject = (resource, idx) => ({
//       ...resource,
//       id: resource.id || `resource-${idx}`,
//       category: "resources",
//       type: "Ressource",
//       rating: 5.0,
//       reviews: Math.floor(Math.random() * 50) + 20,
//       images: [cyberBanner],
//       thumbnails: [cyberBanner],
//       links: {},
//       featured: false,
//       date: "2024",
//       isResource: true,
//       fileUrl: resource.fileUrl,
//       fileName: resource.fileName,
//       seller: "ProWebSA",
//       verified: true,
//     });

//     return [
//       ...portfolioItemsWeb.map((item, idx) => createSafeProject(item, idx, "web", "Site Web")),
//       ...portfolioItemsMobile.map((item, idx) => createSafeProject(item, idx, "mobile", "Application")),
//       ...portfolioItemsDesign.map((item, idx) => createSafeProject(item, idx, "design", "Design")),
//       ...portfolioItemsTemplates.map((item, idx) => ({
//         ...item,
//         id: item.id || `template-${idx}`,
//         category: "template",
//         type: "Template",
//         rating: 5.0,
//         reviews: Math.floor(Math.random() * 30) + 10,
//         images: item.thumbnail ? [item.thumbnail] : [siteImage],
//         thumbnails: item.thumbnail ? [item.thumbnail] : [siteImage],
//         links: item.demoUrl ? { web: item.demoUrl } : {},
//         videoDemo: item.videoDemo,
//         features: item.features || [],
//         price: item.price || "",
//         available: true,
//         featured: false,
//         date: "2024",
//         seller: "ProWebSA",
//         verified: true,
//       })),
//       ...resources.map((resource, idx) => createResourceProject(resource, idx)),
//     ].filter(Boolean);
//   }, [portfolioItemsWeb, portfolioItemsMobile, portfolioItemsDesign, portfolioItemsTemplates, resources]);

//   const filteredProjects = React.useMemo(() => {
//     if (selectedCategory === "all") return allProjects;
//     return allProjects.filter(project => project.category === selectedCategory);
//   }, [selectedCategory, allProjects]);

//   const handleProjectView = (projectId) => {
//     setViewCounts(prev => ({ ...prev, [projectId]: (prev[projectId] || 0) + 1 }));
//   };

//   const handleDownload = (fileUrl, fileName) => {
//     window.open(fileUrl, '_blank');
//   };

//   return (
//     <Box sx={{ bgcolor: "#f8f9fa", minHeight: "100vh" }}>

//       {/* ── HERO ── */}
//       <Box sx={{ bgcolor: "#0d47a1", py: { xs: 6, md: 8 } }}>
//         <Container maxWidth="lg">
//           <Box sx={{ textAlign: "center" }}>
//             <Typography variant="h1" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, fontWeight: 800, mb: 2, color: "white" }}>
//               {t("portfolio.hero.title", "Portfolio")}
//             </Typography>
//             <Typography variant="h5" sx={{ fontWeight: 400, color: "rgba(255,255,255,0.9)", fontSize: { xs: "1rem", md: "1.2rem" } }}>
//               {t("portfolio.hero.subtitle", "Découvrez nos réalisations professionnelles")}
//             </Typography>
//           </Box>
//         </Container>
//       </Box>

//       {/* ── FILTRES + GRILLE ──
//           On n'utilise PAS Container ici pour ne pas limiter la largeur.
//           On gère le padding nous-mêmes.                                  */}
//       <Box sx={{ width: "100%", px: { xs: 2, sm: 3, md: 5, lg: 6 }, py: 4, boxSizing: "border-box" }}>

//         {/* Filtres catégories */}
//         <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, justifyContent: "center", mb: 4 }}>
//           {categories.map((category) => (
//             <Chip
//               key={category.id}
//               icon={category.icon}
//               label={`${category.label}${category.count > 0 ? ` (${category.count})` : ''}`}
//               onClick={() => setSelectedCategory(category.id)}
//               variant={selectedCategory === category.id ? "filled" : "outlined"}
//               color={selectedCategory === category.id ? "primary" : "default"}
//               sx={{
//                 fontWeight: 600,
//                 borderRadius: "30px",
//                 px: 1.5,
//                 py: 2.5,
//                 fontSize: "0.85rem",
//                 '& .MuiChip-icon': { fontSize: "1.1rem" },
//               }}
//               disabled={category.comingSoon}
//             />
//           ))}
//         </Stack>

//         {/* Ligne résultats */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           {/* <Typography variant="body2" sx={{ color: "#74767e" }}>
//             {filteredProjects.length}+ résultats
//           </Typography> */}
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             {/* <Typography variant="body2" sx={{ color: "#74767e" }}>Trier par :</Typography> */}
//             {/* <Button size="small" endIcon={<ExpandMoreIcon />} sx={{ textTransform: 'none', color: "#1dbf73", fontWeight: 600 }}>
//               Meilleures ventes
//             </Button> */}
//           </Box>
//         </Box>

//         {/* ── GRILLE CSS NATIVE : TOUJOURS 4 colonnes sur desktop ──
//             gridTemplateColumns utilise repeat(4,1fr) dès 960px.
//             Cela ignore complètement le système de breakpoints MUI
//             et le maxWidth du Container parent.                      */}
//         {filteredProjects.length > 0 ? (
//           <Box
//             sx={{
//               display: "grid",
//               gap: "20px",
//               gridTemplateColumns: {
//                 xs: "repeat(1, 1fr)",   // mobile       : 1 colonne
//                 sm: "repeat(2, 1fr)",   // tablette      : 2 colonnes
//                 md: "repeat(4, 1fr)",   // desktop 960px+: 4 colonnes ← FIVERR
//               },
//             }}
//           >
//             {filteredProjects.map((project) => (
//               <FiverrStyleCard
//                 key={project.id}
//                 project={project}
//                 onView={() => {
//                   handleProjectView(project.id);
//                   setSelectedProject(project);
//                 }}
//                 viewCount={viewCounts[project.id] || 0}
//                 onMouseEnter={() => setHoveredProject(project.id)}
//                 onMouseLeave={() => setHoveredProject(null)}
//                 isHovered={hoveredProject === project.id}
//                 t={t}
//                 onDownload={handleDownload}
//               />
//             ))}
//           </Box>
//         ) : (
//           <Box sx={{ textAlign: "center", py: 10, bgcolor: "white", borderRadius: 2 }}>
//             <FilterIcon sx={{ fontSize: 60, color: "#94a3b8", mb: 3 }} />
//             <Typography variant="h5" color="#475569" gutterBottom sx={{ fontWeight: 700 }}>
//               Aucun projet trouvé
//             </Typography>
//             <Button variant="contained" onClick={() => setSelectedCategory("all")} sx={{ bgcolor: "#1dbf73", mt: 2 }}>
//               Voir tous les projets
//             </Button>
//           </Box>
//         )}
//       </Box>

//       {/* ── FAQ ── */}
//       <Box component="section" sx={{ py: 8, bgcolor: "white", mt: 4 }}>
//         <Container maxWidth="lg">
//           <Box sx={{ textAlign: "center", mb: 6 }}>
//             <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, color: "#1e293b", fontSize: { xs: "1.8rem", md: "2.2rem" } }}>
//               Questions Fréquentes
//             </Typography>
//           </Box>
//           <Box sx={{ maxWidth: "800px", margin: "0 auto" }}>
//             {Array.isArray(faqs) && faqs.length > 0 ? (
//               faqs.map((f, i) => (
//                 <Accordion key={i} disableGutters sx={{ mb: 2, borderRadius: "8px !important", border: "1px solid #e2e8f0", '&:before': { display: 'none' } }}>
//                   <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#1dbf73" }} />} sx={{ bgcolor: "white" }}>
//                     <Typography variant="h6" fontWeight={600}>{f.q || `Question ${i + 1}`}</Typography>
//                   </AccordionSummary>
//                   <AccordionDetails>
//                     <Typography variant="body1" color="#475569">{f.a || "Réponse non disponible"}</Typography>
//                   </AccordionDetails>
//                 </Accordion>
//               ))
//             ) : (
//               <Typography variant="body1" color="text.secondary" textAlign="center">
//                 Aucune question disponible.
//               </Typography>
//             )}
//           </Box>
//         </Container>
//       </Box>

//       {selectedProject && (
//         <ProjectPopup
//           open={Boolean(selectedProject)}
//           onClose={() => setSelectedProject(null)}
//           project={selectedProject}
//         />
//       )}
//     </Box>
//   );
// }

// // ─────────────────────────────────────────────────────────────
// // COMPOSANT CARD STYLE FIVERR
// // ─────────────────────────────────────────────────────────────
// function FiverrStyleCard({ project, onView, viewCount, onMouseEnter, onMouseLeave, isHovered, t, onDownload }) {
//   const getCategoryColor = (category) => {
//     switch (category) {
//       case "web":       return "#0d47a1";
//       case "mobile":    return "#ff5600";
//       case "design":    return "#ff5600";
//       case "template":  return "#0d47a1";
//       case "resources": return "#ff5600";
//       default:          return "#0d47a1";
//     }
//   };

//   const isTemplate = project.category === "template";
//   const isResource  = project.category === "resources";
//   const hasVideo    = isTemplate && project.videoDemo;

//   const handleResourceDownload = (e) => {
//     e.stopPropagation();
//     if (onDownload && project.fileUrl) onDownload(project.fileUrl, project.fileName);
//   };

//   const truncateDesc = (desc, maxLength = 90) => {
//     if (!desc) return "";
//     return desc.length <= maxLength ? desc : desc.substring(0, maxLength) + "...";
//   };

//   return (
//     <Fade in={true}>
//       <Card
//         onMouseEnter={onMouseEnter}
//         onMouseLeave={onMouseLeave}
//         onClick={isResource ? undefined : onView}
//         sx={{
//           height: "100%",
//           display: "flex",
//           flexDirection: "column",
//           borderRadius: "8px",
//           overflow: "hidden",
//           border: "1px solid #e4e5e7",
//           bgcolor: "white",
//           cursor: isResource ? "default" : "pointer",
//           transition: "all 0.2s ease",
//           '&:hover': {
//             borderColor: "#c5c6c9",
//             boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
//             transform: "translateY(-3px)",
//           },
//         }}
//       >
//         {/* ── THUMBNAIL ratio 16:9 ── */}
//         <Box sx={{ position: "relative", paddingTop: "56.25%", overflow: "hidden", bgcolor: "#f5f5f5" }}>
//           <CardMedia
//             component="img"
//             image={Array.isArray(project.thumbnails) && project.thumbnails.length > 0 ? project.thumbnails[0] : "/placeholder-image.jpg"}
//             alt={project.title || "Projet"}
//             sx={{
//               position: "absolute",
//               top: 0, left: 0,
//               width: "100%", height: "100%",
//               objectFit: "cover",
//               transition: "transform 0.35s ease",
//             }}
//           />

//           {/* Overlay hover — projet */}
//           {isHovered && !isResource && (
//             <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
//               <Button variant="contained" startIcon={hasVideo ? <VideoIcon /> : <ViewIcon />}
//                 sx={{ bgcolor: "white", color: "#222", fontWeight: 700, fontSize: "0.8rem", px: 2.5, py: 0.8, borderRadius: "4px", textTransform: "none", '&:hover': { bgcolor: "#f0f0f0" } }}>
//                 {hasVideo ? "Voir la démo" : "Voir le projet"}
//               </Button>
//             </Box>
//           )}

//           {/* Overlay hover — ressource */}
//           {isResource && isHovered && (
//             <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
//               <Button variant="contained" startIcon={<DownloadIcon />} onClick={handleResourceDownload}
//                 sx={{ bgcolor: "white", color: "#222", fontWeight: 700, fontSize: "0.8rem", px: 2.5, py: 0.8, borderRadius: "4px", textTransform: "none", '&:hover': { bgcolor: "#f0f0f0" } }}>
//                 Télécharger
//               </Button>
//             </Box>
//           )}

//           {/* Badge EN VEDETTE */}
//           {project.featured && (
//             <Chip label="EN VEDETTE" size="small"
//               sx={{ position: "absolute", top: 10, left: 10, bgcolor: "#0d47a1", color: "white", fontWeight: 700, fontSize: "0.62rem", height: 20, borderRadius: "3px", '& .MuiChip-label': { px: 1 } }} />
//           )}

//           {/* Badge Vidéo */}
//           {hasVideo && (
//             <Chip
//               icon={<VideoIcon sx={{ fontSize: "12px !important", color: "white !important" }} />}
//               label="Vidéo"
//               size="small"
//               sx={{ position: "absolute", bottom: 10, left: 10, bgcolor: "rgba(0,0,0,0.65)", color: "white", fontWeight: 600, fontSize: "0.62rem", height: 20, borderRadius: "3px", '& .MuiChip-label': { px: 0.8 } }} />
//           )}
//         </Box>

//         {/* ── BODY ── */}
//         <CardContent sx={{ flexGrow: 1, p: "12px 14px 8px", display: "flex", flexDirection: "column", gap: "6px" }}>

//           {/* Vendeur */}
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
//             <Avatar sx={{ width: 22, height: 22, bgcolor: "#0d47a1", fontSize: "0.7rem" }}>P</Avatar>
//             <Typography variant="caption" sx={{ color: "#74767e", fontWeight: 500, fontSize: "0.75rem" }}>ProWebSA</Typography>
//             {project.verified && <VerifiedIcon sx={{ fontSize: 13, color: "#0d47a1" }} />}
//           </Box>

//           {/* Titre */}
//           <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.875rem", lineHeight: 1.35, color: "#404145", display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: "2.4em" }}>
//             {project.title || "Titre du projet"}
//           </Typography>

//           {/* Description */}
//           <Typography variant="caption" sx={{ color: "#74767e", fontSize: "0.75rem", lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
//             {truncateDesc(project.desc || project.description || "")}
//           </Typography>

//           {/* Rating */}
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//             <Rating value={project.rating || 4.8} precision={0.1} size="small" readOnly sx={{ color: "#ffb33e", fontSize: "0.9rem" }} />
//             <Typography variant="caption" sx={{ fontWeight: 700, color: "#ffb33e", fontSize: "0.78rem" }}>
//               {typeof project.rating === 'number' ? project.rating.toFixed(1) : "4.8"}
//             </Typography>
//             <Typography variant="caption" sx={{ color: "#74767e", fontSize: "0.72rem" }}>
//               ({project.reviews || 0})
//             </Typography>
//           </Box>
//         </CardContent>

//         {/* ── FOOTER prix + bouton ── */}
//         <Box sx={{ px: 1.8, py: 1.2, borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           {isResource ? (
//             <Button variant="contained" startIcon={<DownloadIcon />} onClick={handleResourceDownload} fullWidth size="small"
//               sx={{ bgcolor: "#0d47a1", textTransform: "none", fontSize: "0.75rem", '&:hover': { bgcolor: "#0a3d7a" } }}>
//               Télécharger
//             </Button>
//           ) : (
//             <>
//               <Box>
//                 {isTemplate && project.price ? (
//                   <Typography variant="body2" sx={{ fontWeight: 700, color: "#404145", fontSize: "0.82rem" }}>
//                     À partir de {project.price}
//                   </Typography>
//                 ) : (
//                   <Typography variant="caption" sx={{ color: "#74767e", fontSize: "0.72rem" }}>
//                     {project.type}
//                   </Typography>
//                 )}
//               </Box>
//               <Button size="small" variant="contained"
//                 onClick={(e) => { e.stopPropagation(); onView(); }}
//                 sx={{ bgcolor: "#0d47a1", color: "white", fontWeight: 600, fontSize: "0.72rem", textTransform: "none", px: 1.8, py: 0.5, borderRadius: "4px", '&:hover': { bgcolor: "#0a3d7a" } }}>
//                 {t("portfolio.projectCard.details", "Détails")}
//               </Button>
//             </>
//           )}
//         </Box>
//       </Card>
//     </Fade>
//   );
// }

// // ─────────────────────────────────────────────────────────────
// // HELPERS (inchangés)
// // ─────────────────────────────────────────────────────────────
// function getProjectImages(title, idx, type) {
//   try {
//     if (type === "web") {
//       if (title.includes("Universite Espoir") || title.includes("Université Espoir")) return [sitebannerImage, site1];
//       if (title.includes("Calvary Chapel")) return [sitebanner2, site2];
//       if (title === "Lapawoli") return [site3, sitebanner3];
//       if (title === "La Parole Qui Change") return [lpqcBanner, lpqcScreen1];
//       switch (idx) {
//         case 0: return [sitebannerImage, site1];
//         case 1: return [sitebanner2, site2];
//         case 2: return [sitebanner3, site3];
//         default: return [sitebannerImage, site1];
//       }
//     } else if (type === "mobile") {
//       if (title === "Akademix") return [akademixBanner, akademixScreen1];
//       if (title === "Lapawoli" || title === "Lapawoli App") return [lapawoliBanner, lapawoliScreen1];
//       if (title === "La Parole Qui Change") return [lpqcBanner, lpqcScreen1];
//       return [akademixBanner, akademixScreen1];
//     } else if (type === "design") {
//       if (title.includes("Menu") || idx === 0) return [menu3cmockup, menubook1];
//       if (title.includes("Magazine") || idx === 1) return [magazine1, magazine];
//       return [menu3cmockup, menubook1];
//     }
//     return [sitebannerImage, site1];
//   } catch (error) {
//     return [sitebannerImage];
//   }
// }

// function getProjectThumbnails(title, idx, type) {
//   try {
//     if (type === "web") {
//       if (title.includes("Universite Espoir") || title.includes("Université Espoir")) return [sitebannerImage];
//       if (title.includes("Calvary Chapel")) return [sitebanner2];
//       if (title === "Lapawoli") return [sitebanner3];
//       if (title === "La Parole Qui Change") return [lpqcBanner];
//       switch (idx) {
//         case 0: return [sitebannerImage];
//         case 1: return [sitebanner2];
//         case 2: return [sitebanner3];
//         default: return [sitebannerImage];
//       }
//     } else if (type === "mobile") {
//       if (title === "Akademix") return [akademixBanner];
//       if (title === "Lapawoli" || title === "Lapawoli App") return [lapawoliBanner];
//       if (title === "La Parole Qui Change") return [lpqcBanner];
//       switch (idx) {
//         case 0: return [akademixBanner];
//         case 1: return [lapawoliBanner];
//         case 2: return [lpqcBanner];
//         default: return [akademixBanner];
//       }
//     } else if (type === "design") {
//       switch (idx) {
//         case 0: return [menu3cmockup];
//         case 1: return [magazine1];
//         default: return [menu3cmockup];
//       }
//     }
//     return [sitebannerImage];
//   } catch (error) {
//     return [sitebannerImage];
//   }
// }

// function getProjectLinks(title, type) {
//   try {
//     if (type === "web") {
//       if (title.includes("Universite Espoir") || title.includes("Université Espoir")) return { web: "https://www.uespoir.com" };
//       if (title.includes("Calvary Chapel")) return { web: "https://www.calvarychapelhaiti.com" };
//       if (title === "Lapawoli") return { web: "https://www.lapawoli.com", playStore: "https://play.google.com/store/apps/details?id=com.prowebsa.lapawoli" };
//       if (title === "La Parole Qui Change") return { web: "https://www.laparolequichange.org" };
//       return { web: "#" };
//     } else if (type === "mobile") {
//       if (title === "Akademix") return { web: "https://ns.uespoir.edu.ht/", playStore: "https://play.google.com/store/apps/details?id=com.uespoir.akademix", appStore: "https://apps.apple.com/us/app/akademix/id6756327241" };
//       if (title === "La Parole Qui Change") return { playStore: "https://play.google.com/store/apps/details?id=org.laparolequichange.lpqc", appStore: "https://apps.apple.com/us/app/la-parole-qui-change/id6751372532", web: "https://www.laparolequichange.org" };
//       return { playStore: "https://play.google.com/store/apps" };
//     }
//     return {};
//   } catch (error) {
//     console.error("Erreur dans getProjectLinks:", error);
//     return {};
//   }
// }