import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrambleIn from "./ScrambleIn";

// Register useGSAP with GSAP (optional but good practice)
gsap.registerPlugin();

interface HeroProps {
  entranceComplete: boolean;
  onEntranceComplete: () => void;
  shouldReduceMotion?: boolean;
  onExplore: () => void;
}

export default function Hero({
  entranceComplete,
  onEntranceComplete,
  shouldReduceMotion = false,
  onExplore,
}: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const textLeftColRef = useRef<HTMLDivElement>(null);
  const descParagraphRef = useRef<HTMLParagraphElement>(null);
  const exploreButtonRef = useRef<HTMLButtonElement>(null);
  const rightColRef = useRef<HTMLHeadingElement>(null);

  // GSAP Entrance Timeline Sequence
  useGSAP(
    () => {
      if (shouldReduceMotion) {
        // Direct instant reveal for reduced motion
        gsap.set(watermarkRef.current, { opacity: 0.1, y: 50 });
        gsap.set(descParagraphRef.current, { opacity: 1, y: 0 });
        gsap.set(exploreButtonRef.current, { opacity: 1, y: 0 });
        onEntranceComplete();
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          onEntranceComplete();
        },
      });

      // 1. Initially hide or shift elements to set up a clean baseline
      tl.set(watermarkRef.current, { opacity: 0, scale: 0.8, y: 100 });
      tl.set(descParagraphRef.current, { opacity: 0, y: 25 });
      tl.set(exploreButtonRef.current, { opacity: 0, y: 25 });
      tl.set(textLeftColRef.current, { opacity: 0 });
      tl.set(rightColRef.current, { opacity: 0 });

      // 2. Fade in and expand the background watermark text "TRANSCENDENCE"
      tl.to(
         watermarkRef.current,
        {
          opacity: 0.1,
          scale: 1,
          y: 50,
          duration: 1.6,
          ease: "power3.out",
        },
        "+=0.2"
      );

      // 3. Make structural headings containers visible just before scrambling triggers
      tl.to(
        [textLeftColRef.current, rightColRef.current],
        {
          opacity: 1,
          duration: 0.4,
        },
        "-=0.8"
      );

      // 4. Fade in and slide up description paragraph smoothly
      tl.to(
        descParagraphRef.current,
        {
          opacity: 0.7, // Matching text-white/70 opacity
          y: 0,
          duration: 1.0,
          ease: "power3.out",
        },
        "-=0.4"
      );

      // 5. Fade in and slide up the Explore Button smoothly
      tl.to(
        exploreButtonRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
        },
        "-=0.6"
      );
    },
    { scope: containerRef, dependencies: [shouldReduceMotion] }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen h-[100dvh] flex flex-col overflow-hidden select-none"
      aria-label="Introduction"
    >
      {/* Background Image /images/hero.png */}
      <img
        src="/images/hero.png"
        alt="Interactive DJ backdrop"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover z-0 filter brightness-[0.65] transition-all duration-700"
      />

      {/* Ambient glowing green overlay for high-energy vibe */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/50 z-0 pointer-events-none" />

      {/* Dot grid overlay */}
      <div
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        className="absolute inset-0 opacity-5 pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* Large background watermark text */}
      <div
        ref={watermarkRef}
        style={{
          fontFamily: '"Anton SC", sans-serif',
          fontSize: "clamp(80px, 20vw, 360px)",
          letterSpacing: "-2px",
          backgroundImage: "radial-gradient(circle, rgba(34,197,94,0) 0%, #22c55e 75%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none text-center font-display leading-none z-10 opacity-20"
        aria-hidden="true"
      >
        DJ PORRON
      </div>

      {/* Bottom row content layout */}
      <div className="relative z-20 flex-1 flex flex-col justify-end px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 pb-8 sm:pb-12">
        <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
          {/* Left Column */}
          <div ref={textLeftColRef} className="flex flex-col gap-3 sm:gap-4">
            <h1 className="text-white font-black leading-[0.9] tracking-[-0.04em] text-[26px] xs:text-[34px] sm:text-[48px] md:text-[60px] lg:text-[76px] xl:text-[92px] uppercase">
              <ScrambleIn
                text="ALEJANDRO"
                delay={shouldReduceMotion ? 0 : 200}
                triggered={entranceComplete}
              />
              <br />
              <span className="text-[#22c55e]">
                <ScrambleIn
                  text="LÓPEZ"
                  delay={shouldReduceMotion ? 0 : 500}
                  triggered={entranceComplete}
                />
              </span>
            </h1>

            <p
              ref={descParagraphRef}
              className="max-w-md text-[12px] sm:text-[14px] md:text-[15px] text-white/80 leading-relaxed font-normal"
            >
              DJ Crossover-Urbano
            </p>

            <div className="mt-2 sm:mt-4 flex flex-wrap gap-3">
              <button
                ref={exploreButtonRef}
                onClick={onExplore}
                className="group btn-editorial relative inline-flex items-center justify-center py-2 px-5 sm:py-3.5 sm:px-10 rounded-full text-[12px] sm:text-[14px] font-bold tracking-wide border-2 border-[#22c55e] bg-[#22c55e] text-black hover:bg-black hover:text-[#22c55e] hover:border-[#22c55e] transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]"
                aria-label="Book DJ Porron"
              >
                <span>BOOKINGS / CONTRATAR</span>
                <i className="bi bi-whatsapp ml-2 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column */}
          <h1
            ref={rightColRef}
            className="text-white font-black leading-[0.9] tracking-[-0.04em] text-[26px] xs:text-[34px] sm:text-[48px] md:text-[60px] lg:text-[76px] xl:text-[92px] text-left md:text-right uppercase"
          >
            <ScrambleIn
              text="DJ PORRON"
              delay={shouldReduceMotion ? 0 : 700}
              triggered={entranceComplete}
            />
            <br />
            <span className="text-white/60">
              <ScrambleIn
                text="CROSSOVER"
                delay={shouldReduceMotion ? 0 : 1000}
                triggered={entranceComplete}
              />
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
