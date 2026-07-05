import { useState } from "react";
import { useReducedMotion } from "motion/react";
import Hero from "./components/Hero";
import StageCategories from "./components/StageCategories";
import NavBar from "./components/NavBar";
import CinematicTextSection from "./components/CinematicTextSection";
import PerformanceMetrics from "./components/PerformanceMetrics";
import DJMixerSection from "./components/DJMixerSection";
import SiteFooter from "./components/SiteFooter";
import FloatingPlayerBar from "./components/FloatingPlayerBar";
import { useSoundCloudPlayer } from "./hooks/useSoundCloudPlayer";
import { useIsMobile, useWindowWidth } from "./hooks/useViewport";
import { useAutoplayPause } from "./hooks/useAutoplayPause";

const WHATSAPP_RSVP_URL =
  "https://wa.me/573148363686?text=Hola%20DJ%20Porron,%20quiero%20cotizar%20una%20contratacion%20para%20un%20evento%20o%20discoteca!";

export default function App() {
  const [entranceComplete, setEntranceComplete] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [vinylPitch, setVinylPitch] = useState(0);

  const isMobile = useIsMobile();
  const windowWidth = useWindowWidth();
  const shouldReduceMotion = useReducedMotion();

  useAutoplayPause();

  const {
    iframeRef,
    vinylPlaying,
    rotationAngle,
    hasPlayed,
    trackDuration,
    trackPosition,
    handleVinylDragStart,
    handleVinylDragEnd,
    handleVinylRotationChange,
    togglePlay,
    handleFloatingSeek,
  } = useSoundCloudPlayer();

  // Smooth scroll helper functions
  const scrollToAbout = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  const scrollToMetrics = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: window.innerHeight * 2, behavior: "smooth" });
  };

  const scrollToMixer = () => {
    setIsMenuOpen(false);
    // Section 4 (DJ Mixer) starts at roughly 3.3x window height
    window.scrollTo({ top: window.innerHeight * 3.3, behavior: "smooth" });
  };

  const handleRSVP = () => {
    window.open(WHATSAPP_RSVP_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      style={{ fontFamily: '"Space Mono", monospace' }}
      className="bg-black text-white relative min-h-screen selection:bg-[#22c55e] selection:text-black overflow-x-hidden"
    >
      {/* Keyboard Skip-Link */}
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:bg-white focus-visible:text-black focus-visible:px-4 focus-visible:py-2 focus-visible:rounded-md focus-visible:font-medium focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to main content
      </a>

      <NavBar
        entranceComplete={entranceComplete}
        shouldReduceMotion={shouldReduceMotion}
        isMobile={isMobile}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
        onNavigateAbout={scrollToAbout}
        onNavigateMetrics={scrollToMetrics}
        onNavigateMixer={scrollToMixer}
        onRSVP={handleRSVP}
      />

      <main id="main-content">
        <Hero
          entranceComplete={entranceComplete}
          onEntranceComplete={() => setEntranceComplete(true)}
          shouldReduceMotion={shouldReduceMotion}
          onExplore={scrollToAbout}
        />

        <CinematicTextSection shouldReduceMotion={shouldReduceMotion} />

        <PerformanceMetrics shouldReduceMotion={shouldReduceMotion} />

        <DJMixerSection
          windowWidth={windowWidth}
          vinylPlaying={vinylPlaying}
          vinylPitch={vinylPitch}
          onVinylPitchChange={setVinylPitch}
          rotationAngle={rotationAngle}
          iframeRef={iframeRef}
          onVinylDragStart={handleVinylDragStart}
          onVinylDragEnd={handleVinylDragEnd}
          onVinylRotationChange={handleVinylRotationChange}
        />

        <StageCategories />
      </main>

      <SiteFooter onRSVP={handleRSVP} />

      <FloatingPlayerBar
        visible={hasPlayed}
        vinylPlaying={vinylPlaying}
        trackPosition={trackPosition}
        trackDuration={trackDuration}
        onTogglePlay={togglePlay}
        onSeek={handleFloatingSeek}
      />
    </div>
  );
}
