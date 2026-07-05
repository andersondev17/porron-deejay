import { useEffect } from "react";

// Performance optimization: pauses autoplaying <video> elements once they scroll offscreen
export function useAutoplayPause() {
  useEffect(() => {
    const autoplayVideos = document.querySelectorAll("video[autoplay]");
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    autoplayVideos.forEach((v) => observer.observe(v));
    return () => {
      autoplayVideos.forEach((v) => observer.unobserve(v));
    };
  }, []);
}
