import type { ReactNode } from "react";

interface CardData {
  id: number;
  title: string;
  tag: string;
  content: ReactNode;
}

interface FloatingSyncedCardsProps {
  cards: CardData[];
  windowWidth: number;
  rotationAngle: number;
}

// Positions the 3 DJ control cards along an arc above the vinyl, synced to its rotation
export default function FloatingSyncedCards({ cards, windowWidth, rotationAngle }: FloatingSyncedCardsProps) {
  const isMobileViewport = windowWidth < 768;
  const R = isMobileViewport ? 220 : 330;
  const bottomOffset = isMobileViewport ? -60 : -40;
  const baseStep = 0.52; // Angular spacing

  return (
    <>
      {cards.map((card, i) => {
        const offset = (i - 1) * baseStep;
        // Rotate along with the vinyl's rotationAngle
        const angle = offset + rotationAngle * 0.18;

        const distanceToCenter = Math.abs(angle);
        const isActive = distanceToCenter < 0.28;
        const scale = Math.max(0.76, 1.05 - distanceToCenter * 0.3);
        const opacity = Math.max(0.2, 1.0 - distanceToCenter * 1.2);
        const zIndex = isActive ? 30 : 10;

        const x = Math.sin(angle) * R;
        const y = Math.cos(angle) * R;

        return (
          <div
            key={card.id}
            style={{
              position: "absolute",
              left: `calc(50% + ${x}px)`,
              bottom: `calc(${bottomOffset}px + ${y}px)`,
              transform: `translate(-50%, -50%) scale(${scale}) rotate(${angle * 12}deg)`,
              opacity: opacity,
              zIndex: zIndex,
              transition: "opacity 0.15s ease-out, transform 0.1s ease-out",
            }}
            className={`w-[210px] sm:w-[250px] p-4 rounded-[12px] bg-zinc-950/90 border ${isActive ? "border-[#22c55e]/50" : "border-white/5"} shadow-2xl backdrop-blur-md flex flex-col gap-1.5`}
          >
            <div className="flex justify-between items-center">
              <span className="text-[8px] text-white/30 font-black tracking-widest font-mono uppercase">
                {card.tag}
              </span>
              <span className={`w-1 h-1 rounded-full ${isActive ? "bg-[#22c55e] animate-ping" : "bg-white/10"}`} />
            </div>
            <h4 className="text-white font-black text-[12px] sm:text-[13px] tracking-wider uppercase font-mono">
              {card.title}
            </h4>
            {card.content}
          </div>
        );
      })}
    </>
  );
}
