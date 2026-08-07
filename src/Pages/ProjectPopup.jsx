// ProjectPopup.js - Version avec AUTOPLAY pour templates vidéo
import React, { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  Button,
  Stack,
  Chip,
  Grid,
  LinearProgress,
  Card,
  CardContent,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LaunchIcon from "@mui/icons-material/Launch";
import AppleIcon from "@mui/icons-material/Apple";
import ShopIcon from "@mui/icons-material/Shop";
import LanguageIcon from "@mui/icons-material/Language";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import PauseCircleOutlineIcon from "@mui/icons-material/PauseCircleOutline";
import ReplayIcon from "@mui/icons-material/Replay";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import PictureInPictureIcon from "@mui/icons-material/PictureInPicture";
import PictureInPictureAltIcon from "@mui/icons-material/PictureInPictureAlt";
import DownloadIcon from "@mui/icons-material/Download";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function ProjectPopup({ open, onClose, project }) {
  const { t } = useTranslation();
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPictureInPicture, setIsPictureInPicture] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [videoError, setVideoError] = useState(false);

  if (!project) return null;

  // Configuration du slider SANS dots, AVEC flèches personnalisées
  const settings = {
    dots: false, // Désactive les dots
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };

  // Composants pour les flèches personnalisées
  function CustomPrevArrow(props) {
    const { onClick } = props;
    return (
      <IconButton
        onClick={onClick}
        sx={{
          position: "absolute",
          left: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 2,
          backgroundColor: "rgba(0,0,0,0.6)",
          color: "white",
          "&:hover": {
            backgroundColor: "rgba(0,0,0,0.8)",
          },
          "&.slick-disabled": {
            opacity: 0.3,
            cursor: "not-allowed",
          },
        }}
      >
        <ArrowBackIosNewIcon />
      </IconButton>
    );
  }

  function CustomNextArrow(props) {
    const { onClick } = props;
    return (
      <IconButton
        onClick={onClick}
        sx={{
          position: "absolute",
          right: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 2,
          backgroundColor: "rgba(0,0,0,0.6)",
          color: "white",
          "&:hover": {
            backgroundColor: "rgba(0,0,0,0.8)",
          },
          "&.slick-disabled": {
            opacity: 0.3,
            cursor: "not-allowed",
          },
        }}
      >
        <ArrowForwardIosIcon />
      </IconButton>
    );
  }

  // Extract project data
  const title = project.title || "";
  const description = project.desc || project.description || "";
  const images = project.images || [];
  const links = project.links || {};
  const tech = project.tech || [];
  const isTemplate = project.category === "template";
  const isDesign = project.category === "design";
  const videoDemo = project.videoDemo || null;
  const features = project.features || [];
  const price = project.price || "";

  // Check what platforms are available
  const hasWeb = links?.web;
  const hasPlayStore = links?.playStore;
  const hasAppStore = links?.appStore;

  const videoSrc = videoDemo || null;

  // Log pour debugging
  useEffect(() => {
    if (open) {
      console.log("📹 POPUP OUVERT:", {
        title,
        isTemplate,
        isDesign,
        videoDemo,
        videoSrc,
        imagesCount: images.length,
        project,
      });
    }
  }, [open, title, isTemplate, isDesign, videoDemo, videoSrc, images.length, project]);

  // Gestionnaires d'événements vidéo
  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch((error) => {
          console.error("❌ Erreur de lecture vidéo:", error);
          setVideoError(true);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      if (videoRef.current.duration && !duration) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  const handleVolumeChange = (event, newValue) => {
    if (videoRef.current) {
      videoRef.current.volume = newValue;
      setVolume(newValue);
      setIsMuted(newValue === 0);
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current
        ?.requestFullscreen?.()
        .then(() => {
          setIsFullscreen(true);
        })
        .catch((error) => {
          console.error("Erreur plein écran:", error);
        });
    } else {
      document
        .exitFullscreen?.()
        .then(() => {
          setIsFullscreen(false);
        })
        .catch((error) => {
          console.error("Erreur sortie plein écran:", error);
        });
    }
  };

  const handlePictureInPicture = async () => {
    if (!document.pictureInPictureElement) {
      try {
        await videoRef.current?.requestPictureInPicture?.();
        setIsPictureInPicture(true);
      } catch (error) {
        console.error("Error entering Picture-in-Picture:", error);
      }
    } else {
      try {
        await document.exitPictureInPicture?.();
        setIsPictureInPicture(false);
      } catch (error) {
        console.error("Error exiting Picture-in-Picture:", error);
      }
    }
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // Réinitialiser l'état vidéo quand le popup s'ouvre
  useEffect(() => {
    if (open && videoRef.current) {
      setIsPlaying(true);
      setCurrentTime(0);
      setIsLoading(true);
      setVideoError(false);
      setIsMuted(true);

      // Forcer le rechargement de la vidéo
      if (videoSrc && videoRef.current.src !== videoSrc) {
        videoRef.current.src = videoSrc;
        videoRef.current.load();
      }
    }
  }, [open, videoSrc]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "16px",
          overflow: "hidden",
          maxHeight: "90vh",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: "bold",
          background: isTemplate
            ? "#1976d2"
            : isDesign
            ? "#ed6c02"
            : "#1976d2",
          color: "#fff",
          py: 2.5,
          px: 3,
        }}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          {title}
          {videoSrc && (
            <Chip
              icon={<PlayCircleOutlineIcon sx={{ fontSize: 16 }} />}
              label="Vidéo démo"
              size="small"
              sx={{
                bgcolor: "rgba(255,255,255,0.2)",
                color: "white",
                fontWeight: 600,
                ml: 2,
                height: 24,
              }}
            />
          )}
        </Typography>
        <IconButton onClick={onClose} sx={{ color: "#fff" }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent dividers sx={{ p: 0 }}>
        <Box sx={{ p: 3 }}>
          {/* TEMPLATE AVEC VIDÉO */}
          {isTemplate && videoSrc ? (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                {/* Section Vidéo */}
                <Box sx={{ mb: 3 }}>
                  <Card
                    sx={{
                      overflow: "hidden",
                      borderRadius: "12px",
                      boxShadow: 3,
                    }}
                  >
                    {/* Conteneur vidéo */}
                    <Box
                      sx={{ position: "relative", backgroundColor: "#000" }}
                    >
                      {videoError ? (
                        // Message d'erreur si la vidéo ne charge pas
                        <Box
                          sx={{
                            width: "100%",
                            height: "400px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "#1e293b",
                            color: "white",
                          }}
                        >
                          <ErrorOutlineIcon
                            sx={{ fontSize: 60, mb: 2, color: "#ef4444" }}
                          />
                          <Typography variant="h6" sx={{ mb: 1 }}>
                            Erreur de chargement de la vidéo
                          </Typography>
                          <Typography
                            variant="body2"
                            color="rgba(255,255,255,0.7)"
                            sx={{ mb: 2 }}
                          >
                            Chemin: {videoSrc}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="rgba(255,255,255,0.5)"
                          >
                            Vérifiez que le fichier existe dans le dossier
                            public/templates/
                          </Typography>
                          <Button
                            variant="contained"
                            onClick={() => window.location.reload()}
                            sx={{ mt: 2 }}
                          >
                            Réessayer
                          </Button>
                        </Box>
                      ) : (
                        <>
                          {/* Video element avec AUTOPLAY */}
                          <video
                            ref={videoRef}
                            style={{
                              width: "100%",
                              height: "auto",
                              maxHeight: "500px",
                              display: "block",
                              cursor: "pointer",
                              outline: "none",
                            }}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            onClick={handlePlayPause}
                            onTimeUpdate={handleTimeUpdate}
                            onLoadedMetadata={(e) => {
                              console.log(" Vidéo chargée avec succès");
                              setDuration(e.target.duration || 0);
                              setIsLoading(false);
                              setVideoError(false);
                            }}
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            onWaiting={() => setIsLoading(true)}
                            onCanPlay={() => setIsLoading(false)}
                            onEnded={() => setIsPlaying(false)}
                            onError={(e) => {
                              console.error("❌ Erreur vidéo:", e);
                              console.error(
                                "❌ Chemin tentée:",
                                videoSrc
                              );
                              setIsLoading(false);
                              setVideoError(true);
                            }}
                          >
                            <source src={videoSrc} type="video/mp4" />
                            Votre navigateur ne supporte pas la lecture de
                            vidéos.
                          </video>

                          {/* Overlay de chargement */}
                          {isLoading && !videoError && (
                            <Box
                              sx={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "rgba(0,0,0,0.7)",
                              }}
                            >
                              <LinearProgress
                                sx={{ width: "80%", mb: 2 }}
                              />
                              <Typography
                                variant="body2"
                                sx={{ color: "white" }}
                              >
                                Chargement de la vidéo...
                              </Typography>
                            </Box>
                          )}

                          {/* Barre de contrôle personnalisée */}
                          <Box
                            sx={{
                              position: "absolute",
                              bottom: 0,
                              left: 0,
                              right: 0,
                              background:
                                "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                              p: 2,
                              pb: 3,
                              opacity: isPlaying ? 1 : 0.8,
                              transition: "opacity 0.3s",
                              "&:hover": { opacity: 1 },
                            }}
                          >
                            {/* Barre de progression */}
                            <LinearProgress
                              variant="determinate"
                              value={
                                duration > 0
                                  ? (currentTime / duration) * 100
                                  : 0
                              }
                              sx={{
                                mb: 2,
                                height: 4,
                                borderRadius: 2,
                                backgroundColor: "rgba(255,255,255,0.2)",
                                "& .MuiLinearProgress-bar": {
                                  backgroundColor: "#9c27b0",
                                },
                              }}
                            />

                            {/* Contrôles */}
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                color: "white",
                              }}
                            >
                              <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                              >
                                <IconButton
                                  onClick={handlePlayPause}
                                  sx={{
                                    color: "white",
                                    p: 0.5,
                                    "&:hover": {
                                      bgcolor: "rgba(255,255,255,0.1)",
                                    },
                                  }}
                                  size="small"
                                >
                                  {isPlaying ? (
                                    <PauseCircleOutlineIcon />
                                  ) : (
                                    <PlayCircleOutlineIcon />
                                  )}
                                </IconButton>

                                <Typography
                                  variant="caption"
                                  sx={{
                                    color: "rgba(255,255,255,0.8)",
                                    minWidth: "100px",
                                  }}
                                >
                                  {formatTime(currentTime)} /{" "}
                                  {formatTime(duration)}
                                </Typography>

                                <IconButton
                                  onClick={handleMuteToggle}
                                  sx={{
                                    color: "white",
                                    p: 0.5,
                                    "&:hover": {
                                      bgcolor: "rgba(255,255,255,0.1)",
                                    },
                                  }}
                                  size="small"
                                >
                                  {isMuted ? (
                                    <VolumeOffIcon />
                                  ) : (
                                    <VolumeUpIcon />
                                  )}
                                </IconButton>
                              </Stack>

                              <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                              >
                                {document.pictureInPictureEnabled && (
                                  <IconButton
                                    onClick={handlePictureInPicture}
                                    sx={{
                                      color: "white",
                                      p: 0.5,
                                      "&:hover": {
                                        bgcolor: "rgba(255,255,255,0.1)",
                                      },
                                    }}
                                    size="small"
                                    title="Picture-in-Picture"
                                  >
                                    {isPictureInPicture ? (
                                      <PictureInPictureAltIcon />
                                    ) : (
                                      <PictureInPictureIcon />
                                    )}
                                  </IconButton>
                                )}

                                <IconButton
                                  onClick={handleFullscreen}
                                  sx={{
                                    color: "white",
                                    p: 0.5,
                                    "&:hover": {
                                      bgcolor: "rgba(255,255,255,0.1)",
                                    },
                                  }}
                                  size="small"
                                  title="Plein écran"
                                >
                                  {isFullscreen ? (
                                    <FullscreenExitIcon />
                                  ) : (
                                    <FullscreenIcon />
                                  )}
                                </IconButton>

                                <Button
                                  startIcon={<DownloadIcon />}
                                  href={videoSrc}
                                  download
                                  size="small"
                                  sx={{
                                    color: "white",
                                    textTransform: "none",
                                    fontSize: "0.75rem",
                                    bgcolor: "rgba(255,255,255,0.1)",
                                    "&:hover": {
                                      bgcolor: "rgba(255,255,255,0.2)",
                                    },
                                  }}
                                >
                                  Télécharger
                                </Button>
                              </Stack>
                            </Box>
                          </Box>
                        </>
                      )}
                    </Box>

                    <CardContent
                      sx={{ p: 2, bgcolor: "#f8f9fa" }}
                    >
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: "0.875rem" }}
                      >
                        <strong>Démonstration vidéo</strong> • Lecture
                        automatique activée
                      </Typography>
                      {videoError && (
                        <Typography
                          variant="caption"
                          color="error"
                          sx={{ display: "block", mt: 1 }}
                        >
                          ⚠️ Assurez-vous que le fichier vidéo se trouve
                          dans: <code>public{videoSrc}</code>
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Box>
              </Grid>

              <Grid item xs={12} md={8}>
                {/* Description */}
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, mb: 2, color: "#1e293b" }}
                  >
                    Description
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "text.secondary",
                      mb: 2,
                      lineHeight: 1.7,
                    }}
                  >
                    {description}
                  </Typography>
                </Box>

                {/* Features */}
                {features.length > 0 && (
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, mb: 2, color: "#1e293b" }}
                    >
                      Fonctionnalités
                    </Typography>
                    <Grid container spacing={1}>
                      {features.map((feature, idx) => (
                        <Grid item xs={12} sm={6} key={idx}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              mb: 1,
                            }}
                          >
                            <CheckCircleIcon
                              sx={{
                                color: "#4caf50",
                                fontSize: 20,
                                mt: 0.25,
                                mr: 1.5,
                              }}
                            />
                            <Typography
                              variant="body2"
                              sx={{ color: "#475569", lineHeight: 1.5 }}
                            >
                              {feature}
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}

                {/* Technologies */}
                {tech.length > 0 && (
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, mb: 2, color: "#1e293b" }}
                    >
                      Technologies utilisées
                    </Typography>
                    <Box
                      sx={{ display: "flex", gap: 0.75, flexWrap: "wrap" }}
                    >
                      {tech.map((t, idx) => (
                        <Chip
                          key={idx}
                          label={t}
                          size="small"
                          variant="outlined"
                          sx={{
                            fontSize: "0.75rem",
                            borderColor: "#1976d2",
                            color: "#1976d2",
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                )}
              </Grid>

              <Grid item xs={12} md={4}>
                {/* Sidebar */}
                <Box
                  sx={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    p: 3,
                    bgcolor: "#f8fafc",
                    mb: 3,
                  }}
                >
                  <Box
                    sx={{
                      mt: 3,
                      pt: 3,
                      borderTop: "1px solid #e2e8f0",
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="#64748b"
                      sx={{
                        fontWeight: 600,
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Ce template inclut:
                    </Typography>
                    <Stack spacing={1}>
                      {[
                        "Code source complet",
                        "Documentation détaillée",
                        "Support technique",
                        "Démonstration vidéo",
                      ].map((item) => (
                        <Box
                          key={item}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <CheckCircleIcon
                            sx={{ color: "#4caf50", fontSize: 16 }}
                          />
                          <Typography variant="caption" color="#475569">
                            {item}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          ) : images.length > 0 ? (
            <Box sx={{ position: "relative" }}>
              {images.length > 1 ? (
                // PLUSIEURS IMAGES - AVEC FLÈCHES
                <Slider {...settings}>
                  {/* Première slide avec infos complètes */}
                  <div>
                    <Box sx={{ p: 1 }}>
                      <Box
                        component="img"
                        src={images[0]}
                        alt="banner"
                        sx={{
                          width: "100%",
                          height: "auto",
                          maxHeight: "400px",
                          borderRadius: 2,
                          objectFit: "cover",
                          mb: 2,
                        }}
                      />
                      <Typography
                        variant="body1"
                        sx={{ color: "text.secondary", mb: 2 }}
                      >
                        {description}
                      </Typography>
                      {tech.length > 0 && (
                        <Box sx={{ mb: 2 }}>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              fontWeight: 600,
                              textTransform: "uppercase",
                              letterSpacing: 1,
                            }}
                          >
                            Technologies
                          </Typography>
                          <Box
                            sx={{
                              display: "flex",
                              gap: 0.75,
                              flexWrap: "wrap",
                              mt: 1,
                            }}
                          >
                            {tech.map((t, idx) => (
                              <Chip
                                key={idx}
                                label={t}
                                size="small"
                                variant="outlined"
                                sx={{ fontSize: "0.75rem" }}
                              />
                            ))}
                          </Box>
                        </Box>
                      )}
                      {/* Action Buttons */}
                      <Stack
                        direction="row"
                        spacing={1}
                        flexWrap="wrap"
                        sx={{ gap: 1 }}
                      >
                        {hasWeb && (
                          <Button
                            size="small"
                            startIcon={<LanguageIcon />}
                            endIcon={<LaunchIcon />}
                            href={links.web}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="contained"
                            sx={{
                              bgcolor: "#1976d2",
                              "&:hover": { bgcolor: "#1565c0" },
                            }}
                          >
                            Visiter le site
                          </Button>
                        )}
                        {hasPlayStore && (
                          <Button
                            size="small"
                            startIcon={<ShopIcon />}
                            href={links.playStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="contained"
                            sx={{
                              bgcolor: "#ff5600",
                              "&:hover": { bgcolor: "#e39066" },
                            }}
                          >
                            Play Store
                          </Button>
                        )}
                        {hasAppStore && (
                          <Button
                            size="small"
                            startIcon={<AppleIcon />}
                            href={links.appStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="contained"
                            sx={{
                              bgcolor: "#000000",
                              "&:hover": { bgcolor: "#333333" },
                            }}
                          >
                            App Store
                          </Button>
                        )}
                        {!hasWeb && !hasPlayStore && !hasAppStore && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontStyle: "italic", mt: 1 }}
                          >
                          </Typography>
                        )}
                      </Stack>
                    </Box>
                  </div>

                  {/* Slides suivantes — images seulement */}
                  {images.slice(1).map((img, idx) => (
                    <div key={idx}>
                      <Box sx={{ p: 1 }}>
                        <Box
                          component="img"
                          src={img}
                          alt={`detail-${idx}`}
                          sx={{
                            width: "100%",
                            height: "auto",
                            maxHeight: "400px",
                            borderRadius: 2,
                            objectFit: "cover",
                          }}
                        />
                      </Box>
                    </div>
                  ))}
                </Slider>
              ) : (
                // UNE SEULE IMAGE
                <Box>
                  <Box
                    component="img"
                    src={images[0]}
                    alt={title}
                    sx={{
                      width: "100%",
                      height: "auto",
                      maxHeight: "400px",
                      borderRadius: 2,
                      objectFit: "cover",
                      mb: 2,
                    }}
                  />
                  <Typography
                    variant="body1"
                    sx={{ color: "text.secondary", mb: 2 }}
                  >
                    {description}
                  </Typography>
                  {tech.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: 1,
                        }}
                      >
                        Technologies
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          gap: 0.75,
                          flexWrap: "wrap",
                          mt: 1,
                        }}
                      >
                        {tech.map((t, idx) => (
                          <Chip
                            key={idx}
                            label={t}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: "0.75rem" }}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              )}
            </Box>
          ) : (
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ textAlign: "center", py: 4 }}
            >
              Aucune image disponible
            </Typography>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}