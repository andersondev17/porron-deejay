import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ScrambleText from "./ScrambleText";
import SynapseXLogo from "./SynapseXLogo";
import SquashHamburger from "./SquashHamburger";

interface NavLinkProps {
  text: string;
  onClick: () => void;
  isMobile?: boolean;
}

function NavLink({ text, onClick, isMobile = false }: NavLinkProps) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`${
        isMobile ? "text-[14px] py-2 px-5" : "text-[16px] py-2.5 px-6"
      } font-bold text-white/90 hover:text-[#22c55e] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[6px] transition-all`}
    >
      <ScrambleText text={text} isHovered={isHovered} />
    </button>
  );
}

interface NavBarProps {
  entranceComplete: boolean;
  shouldReduceMotion?: boolean;
  isMobile: boolean;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onNavigateAbout: () => void;
  onNavigateMetrics: () => void;
  onNavigateMixer: () => void;
  onRSVP: () => void;
}

export default function NavBar({
  entranceComplete,
  shouldReduceMotion,
  isMobile,
  isMenuOpen,
  onToggleMenu,
  onNavigateAbout,
  onNavigateMetrics,
  onNavigateMixer,
  onRSVP,
}: NavBarProps) {
  const [isDownloadHovered, setIsDownloadHovered] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={entranceComplete ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 0.8 }}
      className="fixed top-0 left-0 right-0 h-20 z-50 px-4 sm:px-6 md:px-8 flex items-center justify-between bg-black/40 backdrop-blur-md"
      aria-label="Main Navigation"
    >
      {/* Left: Logo + Expanding Menu Container */}
      <div className="flex items-center gap-2">
        {/* Logo Pill */}
        <motion.button
          whileHover={!isMobile ? { scale: 1.02, backgroundColor: "rgba(34,197,94,0.22)" } : {}}
          whileTap={!isMobile ? { scale: 0.98 } : {}}
          animate={{
            width: isMobile && isMenuOpen ? 0 : "auto",
            opacity: isMobile && isMenuOpen ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          className={`flex-shrink-0 ${
            isMobile ? "h-10 px-4 rounded-[10px]" : "h-12 px-5 rounded-[14px]"
          } bg-white/10 backdrop-blur-md flex items-center gap-2 overflow-hidden text-white cursor-pointer border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]`}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="DJ PORRON home page"
        >
          <SynapseXLogo size={isMobile ? 16 : 20} className="text-[#22c55e]" />
          <span className={`${isMobile ? "text-[13px]" : "text-[16px]"} font-black tracking-wider uppercase`}>
            DJ PORRON
          </span>
        </motion.button>

        {/* Expanding Menu Pill */}
        <motion.div
          animate={{
            width: isMobile ? (isMenuOpen ? "calc(100vw - 32px)" : 40) : (isMenuOpen ? 450 : 48)
          }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          className={`${
            isMobile ? "h-10 rounded-[10px]" : "h-12 rounded-[14px]"
          } bg-white/10 backdrop-blur-md flex items-center overflow-hidden relative border border-white/10`}
        >
          <button
            onClick={onToggleMenu}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="navigation-links"
            className={`flex items-center justify-center transition-all ${
              isMobile
                ? isMenuOpen
                  ? "w-8 h-8 rounded-[8px] bg-white/10 ml-1"
                  : "w-10 h-10 rounded-[10px]"
                : isMenuOpen
                  ? "w-9 h-9 rounded-[11px] bg-white/10 hover:bg-white/20 ml-1.5"
                  : "w-12 h-12 rounded-[14px]"
            } cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]`}
          >
            <SquashHamburger isOpen={isMenuOpen} isMobile={isMobile} />
          </button>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                id="navigation-links"
                role="menu"
                aria-label="Navigation links"
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: shouldReduceMotion ? 0 : 15 }}
                transition={{ duration: 0.2 }}
                className={`flex items-center ${isMobile ? "gap-2 ml-2" : "gap-4 ml-4"}`}
              >
                <NavLink text="About" onClick={onNavigateAbout} isMobile={isMobile} />
                <NavLink text="Specs" onClick={onNavigateMetrics} isMobile={isMobile} />
                <NavLink text="Mixer" onClick={onNavigateMixer} isMobile={isMobile} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Right: RSVP Button */}
      <motion.div
        animate={{
          opacity: isMobile && isMenuOpen ? 0 : 1,
          scale: isMobile && isMenuOpen ? 0.8 : 1,
          width: isMobile && isMenuOpen ? 0 : "auto",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className="overflow-hidden flex-shrink-0"
      >
        <motion.button
          onMouseEnter={() => setIsDownloadHovered(true)}
          onMouseLeave={() => setIsDownloadHovered(false)}
          whileHover={{ scale: 1.03, backgroundColor: "#1e3a1e" }}
          whileTap={{ scale: 0.97 }}
          onClick={onRSVP}
          className={`btn-editorial ${
            isMobile ? "py-2 px-5 rounded-full text-[13px]" : "py-3 px-8 rounded-full text-[16px]"
          } bg-[#22c55e] text-black font-black flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e] focus-visible:ring-offset-2 focus-visible:ring-offset-black`}
          aria-label="RSVP via WhatsApp directly to DJ Porron"
        >
          <i className={`bi bi-whatsapp ${isMobile ? "text-[14px]" : "text-[17px]"}`} aria-hidden="true"></i>
          <span>
            <ScrambleText text="RSVP VIP" isHovered={isDownloadHovered} />
          </span>
        </motion.button>
      </motion.div>
    </motion.nav>
  );
}
