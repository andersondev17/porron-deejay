import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface CinematicTextSectionProps {
  shouldReduceMotion?: boolean;
}

// Section 2: 3D scroll-scrubbed philosophy statement, driven by a GSAP ScrollTrigger timeline
export default function CinematicTextSection({ shouldReduceMotion = false }: CinematicTextSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (shouldReduceMotion) {
        gsap.set(textRef.current, { rotationX: 0, y: 0, z: 0, opacity: 1 });
        return;
      }

      gsap.set(textRef.current, { rotationX: 24, z: 15, opacity: 0 });

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.4,
        },
      })
        .fromTo(
          textRef.current,
          { y: 60 },
          { y: -120, ease: "none" },
          0
        )
        .fromTo(
          textRef.current,
          { opacity: 0 },
          { opacity: 1, ease: "none" },
          0.08
        )
        .to(textRef.current, { opacity: 0, ease: "none" }, 0.28);
    },
    { scope: sectionRef, dependencies: [shouldReduceMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 flex items-center justify-center overflow-hidden"
      aria-label="Artist Philosophy"
    >
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-60 brightness-110"
        src="/images/porron-back.png"
        alt="High-energy visualizer loop background"
      />

      {/* Top gradient overlay */}
      <div className="absolute top-0 left-0 right-0 h-[180px] bg-gradient-to-b from-[#010103] to-transparent z-10 pointer-events-none" />

      {/* Immersive 3D Text Container */}
      <div style={{ perspective: "400px" }} className="w-full flex justify-center items-center relative z-20">
        <p
          ref={textRef}
          style={{ transformStyle: "preserve-3d" }}
          className="font-sans font-black text-[22px] sm:text-[30px] md:text-[36px] lg:text-[42px] text-white leading-[1.3] tracking-[-0.03em] select-none px-6 sm:px-12 text-center max-w-5xl uppercase"
        >
          La *rave* se cimentaba en la energía, en la emoción de todo aquello y en ese deseo de perderse; para mí, ahora es como una nueva era.
        </p>
      </div>
    </section>
  );
}
