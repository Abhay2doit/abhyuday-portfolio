import { useCallback, useEffect, useRef, useState } from "react";

/** Two passes, under five seconds total. Manual inspection always ends autoplay. */
export const useFlowPreview = (steps: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>();
  const inspected = useRef(false);
  const [stage, setStage] = useState(0);
  const [running, setRunning] = useState(false);
  const stop = useCallback(() => {
    clearInterval(timer.current);
    setRunning(false);
  }, []);

  useEffect(() => {
    const element = ref.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || preference.matches || !("IntersectionObserver" in window)) return;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (started) stop();
        return;
      }
      if (started || inspected.current || preference.matches) return;
      started = true;
      let tick = 0;
      setRunning(true);
      timer.current = setInterval(() => {
        tick += 1;
        if (tick >= steps * 2) {
          stop();
          observer.disconnect();
        } else {
          setStage(tick % steps);
        }
      }, 4800 / (steps * 2));
    }, { threshold: 0.3 });
    observer.observe(element);
    const handlePreference = () => {
      if (preference.matches) { stop(); observer.disconnect(); }
    };
    preference.addEventListener("change", handlePreference);
    return () => {
      clearInterval(timer.current);
      observer.disconnect();
      preference.removeEventListener("change", handlePreference);
    };
  }, [steps, stop]);

  return { ref, stage, running, select: (index: number) => {
    inspected.current = true;
    stop();
    setStage(index);
  } };
};
