import { motion, AnimatePresence } from "motion/react";
import { Play, Pause } from "lucide-react";

function formatTime(ms: number) {
  if (isNaN(ms) || ms < 0) return "00:00";
  const totalSecs = Math.floor(ms / 1000);
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

interface FloatingPlayerBarProps {
  visible: boolean;
  vinylPlaying: boolean;
  trackPosition: number;
  trackDuration: number;
  onTogglePlay: () => void;
  onSeek: (percent: number) => void;
}

// Fixed bottom-center SoundCloud transport control, synced in real time with the vinyl
export default function FloatingPlayerBar({
  visible,
  vinylPlaying,
  trackPosition,
  trackDuration,
  onTogglePlay,
  onSeek,
}: FloatingPlayerBarProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          exit={{ y: 100, opacity: 0, x: "-50%" }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[480px] bg-zinc-950/95 border border-[#22c55e]/40 p-3 sm:p-4 rounded-[18px] shadow-[0_0_30px_rgba(34,197,94,0.15)] backdrop-blur-md flex flex-col gap-2.5"
        >
          {/* Header and Title */}
          <div className="flex justify-between items-center text-[10px] font-mono tracking-widest uppercase">
            <span className="text-white/40 flex items-center gap-1.5 font-bold">
              <span className={`w-1.5 h-1.5 rounded-full bg-[#22c55e] ${vinylPlaying ? "animate-ping" : ""}`} />
              LIVE TRANSMISSION
            </span>
            <span className="text-[#22c55e] font-black">
              SOUNDCLOUD ACTIVE
            </span>
          </div>

          {/* Main Row: Play/Pause, Title, Waveform, Time */}
          <div className="flex items-center justify-between gap-3 bg-black/40 p-2 rounded-[12px] border border-white/5">
            <button
              onClick={onTogglePlay}
              className={`w-11 h-11 rounded-full bg-[#22c55e] text-black flex items-center justify-center font-bold hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-lg shadow-[#22c55e]/20 flex-shrink-0 ${!vinylPlaying ? "animate-pulse ring-2 ring-[#22c55e] ring-offset-2 ring-offset-black" : ""}`}
              aria-label={vinylPlaying ? "Pause SoundCloud Live set" : "Play SoundCloud Live set"}
            >
              {vinylPlaying ? (
                <Pause className="w-5 h-5 text-black stroke-[3px]" />
              ) : (
                <Play className="w-5 h-5 text-black fill-black ml-0.5 stroke-[3px]" />
              )}
            </button>

            {/* Info */}
            <div className="flex-1 min-w-0 flex flex-col">
              <span className="text-[11px] font-bold text-white uppercase truncate tracking-wide font-mono">
                LA CALLE ME LO PIDIO - PORRON DJ
              </span>
              <span className={`text-[9px] font-bold uppercase font-mono tracking-wider truncate ${vinylPlaying ? "text-[#22c55e]" : "text-amber-500 animate-pulse"}`}>
                {vinylPlaying ? "REPRODUCIENDO EN VIVO" : "PAUSADO • TOCA EL BOTÓN PARA REANUDAR"}
              </span>
            </div>

            {/* Time display */}
            <div className="text-[10px] font-mono text-white/80 select-none bg-zinc-900/80 p-1 px-2.5 rounded-[6px] border border-white/10">
              {formatTime(trackPosition)}
            </div>
          </div>

          {/* Real-time Interactive Timeline Progress Slider */}
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[9px] font-mono text-white/40">{formatTime(trackPosition)}</span>
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const percent = Math.min(1, Math.max(0, clickX / rect.width));
                onSeek(percent);
              }}
              className="flex-1 h-3 bg-zinc-900 rounded-full cursor-pointer relative group border border-white/5 overflow-visible"
              title="Haz clic para retroceder o avanzar la música"
            >
              {/* Progress bar fill */}
              <div
                style={{ width: `${trackDuration > 0 ? (trackPosition / trackDuration) * 100 : 0}%` }}
                className="h-full bg-[#22c55e] rounded-full transition-all duration-100 ease-out relative"
              >
                {/* Pulsing glow point at the head */}
                <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md shadow-[#22c55e]/40 border-2 border-[#22c55e]" />
              </div>
            </div>
            <span className="text-[9px] font-mono text-white/40">{formatTime(trackDuration)}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
