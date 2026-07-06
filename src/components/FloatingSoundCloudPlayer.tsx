import { motion } from "motion/react";
import type { RefObject } from "react";

interface FloatingSoundCloudPlayerProps {
  visible: boolean;
  iframeRef: RefObject<HTMLIFrameElement | null>;
}

// Fixed bottom bar hosting the native SoundCloud widget directly — no custom
// play/progress UI duplicated in React. The widget's own controls are the
// single source of truth for playback state, progress, and scrubbing.
//
// The iframe stays mounted at all times (the SoundCloud Widget API needs it
// present to initialize and fire PLAY/PAUSE events) — only its visibility is
// toggled once the user scrolls past the Hero, so it behaves like a real
// sticky player instead of only appearing after playback already started.
export default function FloatingSoundCloudPlayer({ visible, iframeRef }: FloatingSoundCloudPlayerProps) {
  return (
    <motion.div
      initial={false}
      animate={{ y: visible ? 0 : 100, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="fixed inset-x-0 bottom-0 z-50 bg-zinc-950/95 shadow-[inset_0_1px_0_rgba(34,197,94,0.25),0_-8px_30px_rgba(0,0,0,0.4)] backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      style={{ pointerEvents: visible ? "auto" : "none" }}
      aria-hidden={!visible}
    >
      <div className="mx-auto w-full max-w-7xl px-2 py-2 sm:px-4">
        <iframe
          ref={iframeRef}
          id="soundcloud-widget"
          title="DJ Porron — SoundCloud player"
          width="100%"
          height="120"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          className="block w-full rounded-lg"
          src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/porron-deejay/la-calle-me-lo-pidio-porron-dj&color=%2322c55e&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false"
        />
      </div>
    </motion.div>
  );
}
