import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Pause, Play } from 'lucide-react';

const clip = 'https://res.cloudinary.com/dw4k14vmn/video/upload/v1785269449/VID-20260728-WA0082_sqfygz.mp4';
const poster = 'https://res.cloudinary.com/dw4k14vmn/video/upload/so_3/v1785269449/VID-20260728-WA0082_sqfygz.jpg';

export default function OpeningVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const media = video.current;
    if (!media) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyPreference = () => {
      if (preference.matches) media.pause();
      else void media.play().catch(() => setPaused(true));
    };
    applyPreference();
    preference.addEventListener('change', applyPreference);
    return () => preference.removeEventListener('change', applyPreference);
  }, []);

  const togglePlayback = () => {
    const media = video.current;
    if (!media) return;
    if (media.paused) void media.play().catch(() => setPaused(true));
    else media.pause();
  };

  return (
    <section id="inicio" className="opening-video" aria-label="Animación de Bio Extractos Medicinales">
      <video
        ref={video}
        src={clip}
        poster={poster}
        muted
        playsInline
        loop
        preload="auto"
        aria-hidden="true"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onError={() => setUnavailable(true)}
        className="opening-video-media"
      />
      <div className="opening-video-controls">
        <a className="opening-video-control" href="#presentacion" aria-label="Ir a la presentación">
          <ChevronDown aria-hidden="true" className="h-5 w-5" />
        </a>
        {!unavailable && (
          <button type="button" className="opening-video-control" onClick={togglePlayback}
            aria-label={paused ? 'Reproducir animación' : 'Pausar animación'}>
            {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
          </button>
        )}
      </div>
    </section>
  );
}
