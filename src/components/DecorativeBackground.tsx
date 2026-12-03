"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ThreeBackground = dynamic(() => import("./ThreeBackground"), { ssr: false });

export default function DecorativeBackground() {
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let timer = 0;

    function scheduleScene() {
      window.clearTimeout(timer);
      if (!desktop.matches) {
        setShowScene(false);
        return;
      }

      // Leave the initial render to the content before starting WebGL.
      timer = window.setTimeout(() => setShowScene(true), 1200);
    }

    scheduleScene();
    desktop.addEventListener("change", scheduleScene);
    return () => {
      desktop.removeEventListener("change", scheduleScene);
      window.clearTimeout(timer);
    };
  }, []);

  return showScene ? <ThreeBackground /> : null;
}
