"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./WaterScene.module.css";

// La imagen estática, incluida en CSS, sirve también para ahorro de energía
// o para navegadores que impiden la reproducción automática.
function WaveFilm() {
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = film.current;
    if (!player) return;
    const phone = matchMedia("(max-width: 767px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function sync() {
      if (!player) return;
      if (reduced.matches || !visible || document.hidden) {
        player.pause();
        return;
      }
      const src = phone.matches ? "/olas/movil.mp4" : "/olas/escritorio.mp4";
      if (player.getAttribute("src") !== src) {
        player.src = src;
        player.muted = true;
      }
      void player.play().catch(() => {
        // La imagen de respaldo permanece visible sin reproducción automática.
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(player);
    phone.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      player.pause();
      observer.disconnect();
      phone.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div aria-hidden="true" className={styles.waves}>
      <video ref={film} muted playsInline loop preload="none" disablePictureInPicture />
    </div>
  );
}

export function InsightsMotion({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scene.current;
    if (!container) return;
    const observer = new IntersectionObserver(([entry]) => {
      container.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={scene} className={styles.insights}>
      <WaveFilm />
      {children}
    </div>
  );
}

type Props = {
  children: ReactNode;
  as?: "div" | "main";
  className?: string;
  reading?: boolean;
};

export default function WaterScene({ children, reading, as: Root = "div", className = "" }: Props) {
  return (
    <Root className={"isolate bg-white " + className}>
      <div data-water-site="" aria-hidden="true" className={reading ? styles.reading : styles.background}>
        <WaveFilm />
      </div>
      {children}
    </Root>
  );
}
