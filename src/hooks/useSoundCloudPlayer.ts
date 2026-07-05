import { useEffect, useRef, useState, type RefObject } from "react";

interface UseSoundCloudPlayerResult {
  iframeRef: RefObject<HTMLIFrameElement | null>;
  vinylPlaying: boolean;
  rotationAngle: number;
  hasPlayed: boolean;
  trackDuration: number;
  trackPosition: number;
  handleVinylDragStart: () => void;
  handleVinylDragEnd: () => void;
  handleVinylRotationChange: (deltaAngle: number) => void;
  togglePlay: () => void;
  handleFloatingSeek: (percent: number) => void;
}

// Encapsulates the SoundCloud Widget API lifecycle plus vinyl-drag <-> playback-position sync
export function useSoundCloudPlayer(): UseSoundCloudPlayerResult {
  const [vinylPlaying, setVinylPlaying] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [trackDuration, setTrackDuration] = useState<number>(0);
  const [trackPosition, setTrackPosition] = useState<number>(0);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const widgetRef = useRef<any>(null);
  const lastSeekTimeRef = useRef<number>(0);

  // SoundCloud tracking refs for lag-free real-time sync during dragging
  const soundcloudPositionRef = useRef<number>(0);
  const isDraggingVinylRef = useRef<boolean>(false);
  const dragCumulativeAngleRef = useRef<number>(0);
  const dragBaselinePositionRef = useRef<number>(0);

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
          widget.bind(SC.Widget.Events.READY, () => {
            widget.getDuration((dur: number) => {
              setTrackDuration(dur || 0);
            });
          });
          widget.bind(SC.Widget.Events.PLAY, () => {
            setVinylPlaying(true);
            setHasPlayed(true);
            setRotationAngle(0); // Auto-center the Live Transmission card!
            widget.getDuration((dur: number) => {
              setTrackDuration(dur || 0);
            });
          });
          widget.bind(SC.Widget.Events.PAUSE, () => {
            setVinylPlaying(false);
          });
          widget.bind(SC.Widget.Events.FINISH, () => {
            setVinylPlaying(false);
          });
          widget.bind(SC.Widget.Events.PLAY_PROGRESS, (progress: any) => {
            if (progress && typeof progress.currentPosition === "number") {
              soundcloudPositionRef.current = progress.currentPosition;
              setTrackPosition(progress.currentPosition);
              if (progress.relativePosition && progress.relativePosition > 0) {
                const calcDuration = progress.currentPosition / progress.relativePosition;
                setTrackDuration(prev => prev || Math.floor(calcDuration));
              }
            }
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
        const finalPosMs = Math.max(0, dragBaselinePositionRef.current + dragCumulativeAngleRef.current * 12000);
        widgetRef.current.seekTo(finalPosMs);
        setTrackPosition(finalPosMs);
        soundcloudPositionRef.current = finalPosMs;
      } catch (err) {
        console.warn("Error seeking on drag end:", err);
      }
    }
  };

  const handleVinylRotationChange = (deltaAngle: number) => {
    setRotationAngle(prev => prev + deltaAngle);
    if (!widgetRef.current) return;

    dragCumulativeAngleRef.current += deltaAngle;

    // 12000 ms (12 seconds) per radian sensitivity multiplier for extremely easy and fast rewinding/scrubbing
    const targetPosMs = Math.max(0, dragBaselinePositionRef.current + dragCumulativeAngleRef.current * 12000);

    // Update local state instantly so the progress bar in the floating controller is 100% real-time responsive
    setTrackPosition(targetPosMs);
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

  const togglePlay = () => {
    if (widgetRef.current) {
      try {
        widgetRef.current.toggle();
      } catch (err) {
        console.warn("Error toggling SoundCloud playback:", err);
      }
    }
  };

  const handleFloatingSeek = (percent: number) => {
    if (widgetRef.current && trackDuration > 0) {
      const targetMs = percent * trackDuration;
      try {
        widgetRef.current.seekTo(targetMs);
        setTrackPosition(targetMs);
        soundcloudPositionRef.current = targetMs;
      } catch (err) {
        console.warn("Error seeking SoundCloud playback:", err);
      }
    }
  };

  return {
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
  };
}
