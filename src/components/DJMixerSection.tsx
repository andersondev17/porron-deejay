import { lazy, Suspense, type RefObject } from "react";
import { djAudio } from "../lib/djAudioSystem";
import FloatingSyncedCards from "./FloatingSyncedCards";

// three.js is the single largest dependency in the bundle; Vinyl3D is below-the-fold
// (Section 4), so it's split into its own chunk and only fetched once this section mounts.
const Vinyl3D = lazy(() => import("./Vinyl3D"));

interface DJMixerSectionProps {
  windowWidth: number;
  vinylPlaying: boolean;
  vinylPitch: number;
  onVinylPitchChange: (pitch: number) => void;
  rotationAngle: number;
  iframeRef: RefObject<HTMLIFrameElement | null>;
  onVinylDragStart: () => void;
  onVinylDragEnd: () => void;
  onVinylRotationChange: (deltaAngle: number) => void;
}

// Section 4: Interactive DJ Mixer & Soundboard (Flywheel Inspired)
export default function DJMixerSection({
  windowWidth,
  vinylPlaying,
  vinylPitch,
  onVinylPitchChange,
  rotationAngle,
  iframeRef,
  onVinylDragStart,
  onVinylDragEnd,
  onVinylRotationChange,
}: DJMixerSectionProps) {
  const cardsData = [
    {
      id: 0,
      title: "PITCH CONTROLLER",
      tag: "RPM SPEED",
      content: (
        <div className="flex flex-col gap-2 w-full mt-2">
          <div className="flex justify-between items-center text-[9px] font-mono text-white/40">
            <span>VELOCIDAD</span>
            <span className="text-[#22c55e] font-black">
              {(vinylPitch >= 0 ? "+" : "") + vinylPitch.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-white/30 text-[9px] font-mono">-8%</span>
            <input
              type="range"
              min="-8"
              max="8"
              step="0.5"
              value={vinylPitch}
              onChange={(e) => onVinylPitchChange(parseFloat(e.target.value))}
              className="flex-1 accent-[#22c55e] h-1 bg-zinc-900 rounded-lg cursor-pointer"
            />
            <span className="text-white/30 text-[9px] font-mono">+8%</span>
          </div>
          <p className="text-[9px] text-white/40 leading-relaxed font-mono uppercase mt-1">
            Ajusta el fader para cambiar las revoluciones.
          </p>
        </div>
      ),
    },
    {
      id: 1,
      title: "LIVE TRANSMISSION",
      tag: "SOUNDCLOUD PLAYER",
      content: (
        <div className="rounded-[8px] overflow-hidden border border-white/10 bg-black h-[120px] w-full mt-1.5">
          <iframe
            ref={iframeRef}
            id="soundcloud-widget"
            width="100%"
            height="120"
            scrolling="no"
            frameBorder="no"
            allow="autoplay"
            src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/porron-deejay/la-calle-me-lo-pidio-porron-dj&color=%2322c55e&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false"
          />
        </div>
      ),
    },
    {
      id: 2,
      title: "CONSOLA DE EFECTOS",
      tag: "LIVE FX SOUNDS",
      content: (
        <div className="grid grid-cols-2 gap-1.5 w-full mt-2">
          <button
            onClick={() => djAudio.playAirhorn()}
            className="py-1 bg-zinc-900/60 hover:bg-[#22c55e] hover:text-black border border-white/5 text-white rounded-[3px] text-[8px] font-black tracking-widest uppercase transition-all duration-200 cursor-pointer"
          >
            📯 HORN
          </button>
          <button
            onClick={() => djAudio.playScratch()}
            className="py-1 bg-zinc-900/60 hover:bg-[#22c55e] hover:text-black border border-white/5 text-white rounded-[3px] text-[8px] font-black tracking-widest uppercase transition-all duration-200 cursor-pointer"
          >
            💿 SCRATCH
          </button>
          <button
            onClick={() => djAudio.playBassDrop()}
            className="py-1 bg-zinc-900/60 hover:bg-[#22c55e] hover:text-black border border-white/5 text-white rounded-[3px] text-[8px] font-black tracking-widest uppercase transition-all duration-200 cursor-pointer"
          >
            💥 BASS
          </button>
          <button
            onClick={() => djAudio.playVoiceTag()}
            className="py-1 bg-zinc-900/60 hover:bg-[#22c55e] hover:text-black border border-white/5 text-white rounded-[3px] text-[8px] font-black tracking-widest uppercase transition-all duration-200 cursor-pointer"
          >
            🗣️ ROBOT
          </button>
        </div>
      ),
    },
  ];

  return (
    <section id="mixer" className="relative w-full py-16 sm:py-24 flex flex-col items-center justify-center overflow-hidden bg-[#070709]" aria-label="Interactive DJ Deck">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        {/* Ticks Divider Top */}
        <div className="relative w-full h-[1px] bg-zinc-800/80 mb-16">
          <div className="absolute left-0 top-[-4px] border-y-[4px] border-y-transparent border-l-[6px] border-l-zinc-600"></div>
          <div className="absolute right-0 top-[-4px] border-y-[4px] border-y-transparent border-r-[6px] border-r-zinc-600"></div>
        </div>

        {/* Main Interactive Stage: Giant Vinyl & Floating Synced Cards */}
        <div className="flex flex-col items-center gap-8 w-full">
          {/* Giant Interactive Stage with a huge cropped 3D Vinyl and 3 floating synced cards */}
          <div className="w-full max-w-[1200px] h-[480px] sm:h-[580px] md:h-[680px] relative overflow-hidden bg-zinc-950/10 rounded-[24px] border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.95)]">
            <FloatingSyncedCards cards={cardsData} windowWidth={windowWidth} rotationAngle={rotationAngle} />

            {/* Massive 3D Interactive Vinyl Platter positioned at the bottom border, cropped like the ref image */}
            <div className="absolute bottom-[-160px] sm:bottom-[-220px] md:bottom-[-280px] left-1/2 transform -translate-x-1/2 w-[550px] h-[550px] sm:w-[750px] sm:h-[750px] md:w-[950px] md:h-[950px] rounded-full border border-white/5 bg-zinc-950/20 overflow-hidden group">
              <Suspense fallback={<div className="w-full h-full rounded-full bg-zinc-900/40 animate-pulse" />}>
                <Vinyl3D
                  isPlaying={vinylPlaying}
                  pitch={vinylPitch}
                  onDragStart={onVinylDragStart}
                  onDragEnd={onVinylDragEnd}
                  onRotationChange={onVinylRotationChange}
                />
              </Suspense>
            </div>
          </div>
        </div>

        {/* Ticks Divider Bottom */}
        <div className="relative w-full h-[1px] bg-zinc-800/80 mt-16">
          <div className="absolute left-0 top-[-4px] border-y-[4px] border-y-transparent border-l-[6px] border-l-zinc-600"></div>
          <div className="absolute right-0 top-[-4px] border-y-[4px] border-y-transparent border-r-[6px] border-r-zinc-600"></div>
        </div>
      </div>
    </section>
  );
}
