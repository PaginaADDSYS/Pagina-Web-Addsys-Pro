"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./WaterScene.module.css";

function MotionFilm({ layer }: { layer: "insights" | "nodos" }) {
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = film.current;
    const container = player?.parentElement;
    if (!player || !container) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (document.hidden || !visible || reduced.matches) {
        player.pause();
        return;
      }
      // El archivo de la red se solicita solo al entrar en el campo visible.
      if (!player.hasAttribute("src")) {
        player.muted = true;
        player.src = "/olas/" + layer + ".mp4";
      }
      void player.play().catch(() => {
        // En modo de ahorro de energía se conserva el fondo estático.
      });
    };
    // El encabezado fijo tapa los primeros 80 px. El margen evita reproducir
    // la red cuando solo su borde inferior queda detrás del menú.
    const isNetwork = layer === "nodos";
    const threshold = isNetwork ? 0.02 : 0;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= threshold;
      if (visible) container.dataset.seen = "true";
      sync();
    }, { rootMargin: isNetwork ? "-80px 0px 0px" : "0px", threshold });
    observer.observe(container);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [layer]);

  return (
    <div aria-hidden="true" className={layer === "nodos" ? styles.nodes : styles.waves}>
      <video ref={film} data-layer={layer} muted playsInline loop preload="none" disablePictureInPicture />
    </div>
  );
}

export function InsightsMotion() {
  return <MotionFilm layer="nodos" />;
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
        <MotionFilm layer="insights" />
      </div>
      {children}
    </Root>
  );
}
