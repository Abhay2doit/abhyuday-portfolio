import { useEffect, useRef, useState } from "react";
import { ArrowDown, Download, Globe2 } from "lucide-react";
import { profile, sitePath } from "@/data/profile";
import { monogram } from "./BrandMark";
import type { mountStudio } from "@/artwork/studio";

function Location() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="studio-location">
      <Globe2 aria-hidden size={18} strokeWidth={1.55} /> {profile.location} {time && <span>{time} IST</span>}
    </div>
  );
}

export default function StudioHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let studio: ReturnType<typeof mountStudio> | undefined;
    const lost = () => {
      studio?.dispose();
      studio = undefined;
      setReady(false);
      setUnavailable(true);
    };
    const surface = canvas.current!;
    let cancelled = false;
    surface.addEventListener("webglcontextlost", lost);
    if (surface.getContext("webgl2", { alpha: true, antialias: true })) {
      import("@/artwork/studio")
        .then(({ mountStudio }) => {
          if (cancelled) return;
          studio = mountStudio(surface, monogram);
          setReady(true);
        })
        .catch(() => {
          if (!cancelled) lost();
        });
    } else lost();
    return () => {
      cancelled = true;
      surface.removeEventListener("webglcontextlost", lost);
      studio?.dispose();
    };
  }, []);

  return (
    <section className="studio-hero" data-static={unavailable} aria-labelledby="intro-title">
      <div className="studio-layout container mx-auto">
        <div className="studio-copy">
          <p className="studio-role">
            <span aria-hidden />
            {profile.role} <i /> {profile.company}
          </p>
          <h1 id="intro-title">
            Abhyuday
            <br />
            Bhadauriya<span>.</span>
          </h1>
          <p className="studio-bio">
            I build AI systems and integrations, from the first customer conversation to production.
          </p>
          <div className="studio-actions">
            <a className="view-work" href="#projects">
              View work <ArrowDown size={18} aria-hidden />
            </a>
            <a className="resume-link" href={sitePath("/Abhyuday_Bhadauriya_Resume.pdf")} download>
              Résumé <Download size={17} strokeWidth={1.8} aria-hidden />
            </a>
          </div>
        </div>
        <div className="studio-view" data-ready={ready}>
          <div className="studio-shadow" />
          <img
            src={sitePath("/artwork/ab-01.webp")}
            alt="AB-01, a hovering white robot with a reflective visor"
            width="1200"
            height="1200"
          />
          <canvas ref={canvas} role="img" aria-label="AB-01, a hovering white robot with a reflective visor" />
        </div>
        <Location />
        <a className="studio-scroll" href="#customer-first">
          <ArrowDown size={16} strokeWidth={1.6} aria-hidden /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
