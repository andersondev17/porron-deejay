import { useEffect, useRef, useState, type RefObject } from "react";

interface UseSoundCloudPlayerResult {
  iframeRef: RefObject<HTMLIFrameElement | null>;
  vinylPlaying: boolean;
  rotationAngle: number;
  handleVinylDragStart: () => void;
  handleVinylDragEnd: () => void;
  handleVinylRotationChange: (deltaAngle: number) => void;
}

// Encapsulates the SoundCloud Widget API lifecycle plus vinyl-drag <-> playback-position sync.
// The native SoundCloud iframe widget owns its own play/pause and progress UI — this hook only
// tracks what the vinyl and floating cards need (play state, rotation angle for card sync).
export function useSoundCloudPlayer(): UseSoundCloudPlayerResult {
  const [vinylPlaying, setVinylPlaying] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const widgetRef = useRef<any>(null);
  const lastSeekTimeRef = useRef<number>(0);

  // SoundCloud tracking refs for lag-free real-time sync during dragging
  const soundcloudPositionRef = useRef<number>(0);
  const isDraggingVinylRef = useRef<boolean>(false);
  const dragCumulativeAngleRef = useRef<number>(0);
  const dragBaselinePositionRef = useRef<number>(0);

  // Coalesces rotation updates to one React commit per animation frame instead of
  // one per pointermove — the vinyl mesh itself already rotates via three.js refs
  // outside React, so this only smooths how often the floating cards re-render.
  const pendingRotationDeltaRef = useRef<number>(0);
  const rotationFrameIdRef = useRef<number | null>(null);

  useEffect(() => {
    const scriptId = "sc-widget-api";
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    const initWidget = () => {
      if (!iframeRef.current || !(window as any).SC) return;
      try {
        const SC = (window as any).SC;
        const widget = SC.Widget(iframeRef.current);
        if (widget) {
          widgetRef.current = widget;
          widget.bind(SC.Widget.Events.PLAY, () => {
            setVinylPlaying(true);
            setRotationAngle(0); // Auto-center the Live Transmission card!
          });
          widget.bind(SC.Widget.Events.PAUSE, () => {
            setVinylPlaying(false);
          });
          widget.bind(SC.Widget.Events.FINISH, () => {
            setVinylPlaying(false);
          });
        }
      } catch (e) {
        console.warn("SoundCloud Widget API load warning:", e);
      }
    };

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://w.soundcloud.com/player/api.js";
      script.onload = () => {
        initWidget();
      };
      document.body.appendChild(script);
    } else {
      if ((window as any).SC) {
        initWidget();
      } else {
        script.addEventListener("load", initWidget);
      }
    }

    return () => {
      if (rotationFrameIdRef.current !== null) {
        cancelAnimationFrame(rotationFrameIdRef.current);
      }
    };
  }, []);

  const handleVinylDragStart = () => {
    isDraggingVinylRef.current = true;
    dragCumulativeAngleRef.current = 0;
    dragBaselinePositionRef.current = soundcloudPositionRef.current;

    if (widgetRef.current) {
      try {
        widgetRef.current.getPosition((currentPosMs: number) => {
          if (typeof currentPosMs === "number" && isDraggingVinylRef.current) {
            soundcloudPositionRef.current = currentPosMs;
            dragBaselinePositionRef.current = currentPosMs;
          }
        });
      } catch (e) {
        console.warn("Error getting position on drag start:", e);
      }
    }
  };

  const handleVinylDragEnd = () => {
    isDraggingVinylRef.current = false;
    // Final seek to make sure the final position is exactly synchronized on drag end
    if (widgetRef.current) {
      try {
        const finalPosMs = Math.max(0, dragBaselinePositionRef.current + dragCumulativeAngleRef.current * 36000);
        widgetRef.current.seekTo(finalPosMs);
        soundcloudPositionRef.current = finalPosMs;
      } catch (err) {
        console.warn("Error seeking on drag end:", err);
      }
    }
  };

  const handleVinylRotationChange = (deltaAngle: number) => {
    // Accumulate deltas from every pointermove, but only flush one setState per
    // animation frame — this is the part that was causing jank, not the vinyl's
    // own rotation (which three.js already drives independently via refs).
    pendingRotationDeltaRef.current += deltaAngle;
    rotationFrameIdRef.current ??= requestAnimationFrame(() => {
      setRotationAngle(prev => prev + pendingRotationDeltaRef.current);
      pendingRotationDeltaRef.current = 0;
      rotationFrameIdRef.current = null;
    });

    if (!widgetRef.current) return;

    dragCumulativeAngleRef.current += deltaAngle;

    // 36000 ms (36 seconds) per radian sensitivity multiplier for extremely easy and fast rewinding/scrubbing
    const targetPosMs = Math.max(0, dragBaselinePositionRef.current + dragCumulativeAngleRef.current * 36000);
    soundcloudPositionRef.current = targetPosMs;

    const now = performance.now();
    // Throttle seek operations to 50ms for highly responsive and extremely fluid real-time audio scrubbing
    if (now - lastSeekTimeRef.current > 50) {
      try {
        widgetRef.current.seekTo(targetPosMs);
        lastSeekTimeRef.current = now;
      } catch (err) {
        console.warn("Error seeking SoundCloud playback:", err);
      }
    }
  };

  return {
    iframeRef,
    vinylPlaying,
    rotationAngle,
    handleVinylDragStart,
    handleVinylDragEnd,
    handleVinylRotationChange,
  };
}
