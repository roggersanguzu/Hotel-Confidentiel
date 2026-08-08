"use client";

import { Music2, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function BackgroundAmbience() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = audio.current;
    if (!player) return;
    const isMobile = window.matchMedia("(max-width: 700px)").matches;
    player.volume = isMobile ? 0.28 : 0.24;
    const startAfterInteraction = (event: PointerEvent) => {
      if (
        (event.target as Element | null)?.closest(".ambience-control") ||
        (!isMobile && localStorage.getItem("hlc-ambience") === "off")
      )
        return;
      player
        .play()
        .then(() => setPlaying(true))
        .catch(() => undefined);
      document.removeEventListener("pointerdown", startAfterInteraction);
    };
    // Mobile browsers may defer autoplay until the first gesture. Always make
    // the attempt on mobile, then resume at that first gesture when required.
    if (isMobile || localStorage.getItem("hlc-ambience") !== "off") {
      player
        .play()
        .then(() => setPlaying(true))
        .catch(() =>
          document.addEventListener("pointerdown", startAfterInteraction),
        );
    }
    return () =>
      document.removeEventListener("pointerdown", startAfterInteraction);
  }, []);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (playing) {
      player.pause();
      setPlaying(false);
      localStorage.setItem("hlc-ambience", "off");
    } else {
      try {
        await player.play();
        setPlaying(true);
        localStorage.setItem("hlc-ambience", "on");
      } catch {
        setPlaying(false);
      }
    }
  }

  return (
    <>
      <audio
        ref={audio}
        src="/audio/long-trail-kevin-macleod.ogg"
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className={`ambience-control ${playing ? "playing" : ""}`}
        onClick={toggle}
        aria-label={
          playing ? "Pause background ambience" : "Play background ambience"
        }
        aria-pressed={playing}
        title={`${playing ? "Pause" : "Play"} background ambience · Long Trail`}
      >
        <Music2 className="music-note" />
        {playing ? <Pause /> : <Play />}
        <span>{playing ? "Pause ambience" : "Play ambience"}</span>
      </button>
    </>
  );
}
