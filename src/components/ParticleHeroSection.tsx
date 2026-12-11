import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { sitePath } from "@/data/profile";
import { projects } from "@/data/projects";
import { PARTICLE_COUNT, barShape, lineShape, mixParticleColor, morphPoint, networkShape, noise, resamplePoints } from "@/artwork/particle-shapes.mjs";

type Point = { x: number; y: number };
const projectCount = projects.length;
const projectCountLabel = String(projectCount).padStart(2, "0");
const chapters = [
  { label: "Context", form: "FDE", title: "Let the constraints inform the architecture.", copy: "Understand the customer’s workflow, data, and access boundaries before selecting the implementation." },
  { label: "Focus", form: projectCountLabel, title: `${projectCount} architecture case ${projectCount === 1 ? "study" : "studies"}.`, copy: "AWS ingestion, enterprise data delivery, reusable connections, and MCP integration design." },
  { label: "Structure", form: "Bars", title: "Make the system boundaries explicit.", copy: "Separate orchestration, processing, and source-specific integration responsibilities." },
  { label: "Validate", form: "Curve", title: "Carry the design into operations.", copy: "Validate the implementation, investigate exceptions, and keep the delivery accountable to the customer’s requirements." },
  { label: "Connect", form: "Network", title: "Own the path through rollout.", copy: "Work across customers, Product, and Engineering to resolve delivery constraints and turn recurring needs into reusable capability." },
];

function textShape(text: string): Point[] {
  const mask = document.createElement("canvas");
  mask.width = 1000;
  mask.height = 700;
  const context = mask.getContext("2d", { willReadFrequently: true });
  if (!context) return resamplePoints([]);
  context.fillStyle = "#000";
  context.textAlign = "center";
  context.textBaseline = "middle";
  const isCount = /^\d+$/.test(text);
  let fontSize = isCount ? 420 : 340;
  context.font = `600 ${fontSize}px "Space Grotesk", sans-serif`;
  if (isCount) {
    fontSize *= Math.min(1, 620 / Math.max(1, context.measureText(text).width));
    context.font = `600 ${fontSize}px "Space Grotesk", sans-serif`;
  }
  context.fillText(text, 500, 360);
  const pixels = context.getImageData(0, 0, 1000, 700).data;
  const points: Point[] = [];
  for (let y = 50; y < 650; y += 5) {
    for (let x = 40; x < 960; x += 5) {
      if (pixels[(y * 1000 + x) * 4 + 3] > 150) points.push({ x: (x / 1000 - .5) * 1.45 + .5, y: (y / 700 - .5) * 1.6 + .5 });
    }
  }
  return resamplePoints(points);
}

const ParticleHeroSection = () => {
  const section = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const targetProgress = useRef(0);
  const reduced = useRef(false);
  const wake = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const quietRef = useRef(false);

  useEffect(() => {
    const root = section.current, panel = sticky.current, element = canvas.current, stage = scene.current;
    if (!root || !panel || !element || !stage) return;
    const context = element.getContext("2d");
    if (!context) { setUnavailable(true); return; }
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1000, y: -1000, inside: false };
    const offsets = Array.from({ length: PARTICLE_COUNT }, () => ({ x: 0, y: 0 }));
    let shapes: Point[][] = [];
    let width = 0, height = 0, displayedProgress = 0, frame = 0, disposed = false, visible = true;
    let previousTime = 0;
    let introStarted: number | undefined;
    let palette = [[40, 69, 93], [69, 100, 126], [115, 148, 172]];
    let endPalette = palette;
    const colorProbe = document.createElement("canvas");
    colorProbe.width = colorProbe.height = 1;
    const colorContext = colorProbe.getContext("2d", { willReadFrequently: true });
    const readColor = (value: string, fallback: number[]) => {
      if (!colorContext || !CSS.supports("color", value)) return fallback;
      colorContext.clearRect(0, 0, 1, 1);
      colorContext.fillStyle = value;
      colorContext.fillRect(0, 0, 1, 1);
      return Array.from(colorContext.getImageData(0, 0, 1, 1).data).slice(0, 3);
    };

    const render = (time: number) => {
      frame = 0;
      if (disposed || !shapes.length || !visible || document.visibilityState === "hidden") return;
      const noMotion = reduced.current || quietRef.current;
      if (introStarted === undefined) introStarted = time - (noMotion ? 1000 : 0);
      const intro = noMotion ? 1 : Math.min(1, (time - introStarted) / 1000);
      const gather = 1 - Math.pow(1 - intro, 3);
      const dt = previousTime ? Math.min(40, time - previousTime) : 16;
      previousTime = time;
      const amount = 1 - Math.exp(-dt / 95);
      displayedProgress = noMotion ? targetProgress.current : displayedProgress + (targetProgress.current - displayedProgress) * amount;
      const scaled = displayedProgress * (shapes.length - 1);
      const from = Math.min(shapes.length - 2, Math.floor(scaled));
      const blend = scaled - from;
      const source = noMotion ? shapes[Math.round(scaled)] : shapes[from];
      const destination = shapes[from + 1];
      context.clearRect(0, 0, width, height);
      let moving = intro < 1 || Math.abs(targetProgress.current - displayedProgress) > .00002;
      const radius = Math.max(.75, Math.min(2.05, width / 370));
      const influence = Math.min(115, width * .16);

      for (let color = 0; color < palette.length; color++) {
        context.fillStyle = mixParticleColor(palette[color], endPalette[color], displayedProgress);
        context.beginPath();
        // The points are ordered from left to right; broad hue groups avoid a grey-looking dither.
        const first = Math.floor(color * PARTICLE_COUNT / palette.length);
        const last = Math.floor((color + 1) * PARTICLE_COUNT / palette.length);
        for (let index = first; index < last; index++) {
          const point = noMotion ? source[index] : morphPoint(source[index], destination[index], blend, index);
          const x = ((.08 + noise(index, 41) * .84) * (1 - gather) + point.x * gather) * width;
          const y = ((.08 + noise(index, 42) * .84) * (1 - gather) + point.y * gather) * height;
          let pushX = 0, pushY = 0;
          if (pointer.inside && !noMotion) {
            const dx = x - pointer.x, dy = y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance < influence) {
              const force = Math.pow(1 - distance / influence, 2) * 42;
              pushX = dx / Math.max(distance, 1) * force;
              pushY = dy / Math.max(distance, 1) * force;
            }
          }
          const offset = offsets[index];
          const oldX = offset.x, oldY = offset.y;
          offset.x = noMotion ? 0 : oldX + (pushX - oldX) * amount;
          offset.y = noMotion ? 0 : oldY + (pushY - oldY) * amount;
          if (Math.abs(offset.x - oldX) + Math.abs(offset.y - oldY) > .015) moving = true;
          const dotRadius = radius * (.73 + noise(index, 31) * .4);
          context.moveTo(x + offset.x + dotRadius, y + offset.y);
          context.arc(x + offset.x, y + offset.y, dotRadius, 0, Math.PI * 2);
        }
        context.fill();
      }
      if (moving && !noMotion) frame = requestAnimationFrame(render);
    };
    const requestRender = () => { if (!frame && !disposed) frame = requestAnimationFrame(render); };
    wake.current = requestRender;
    const readScroll = () => {
      if (reduced.current || getComputedStyle(panel).position !== "sticky") return;
      const top = parseFloat(getComputedStyle(panel).top) || 0;
      const distance = Math.max(1, root.offsetHeight - panel.offsetHeight);
      const progress = Math.max(0, Math.min(1, (top - root.getBoundingClientRect().top) / distance));
      targetProgress.current = progress;
      setActive((current) => Math.round(progress * 4) === current ? current : Math.round(progress * 4));
      root.style.setProperty("--particle-progress", String(progress));
      requestRender();
    };
    const resize = () => {
      const bounds = stage.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const style = getComputedStyle(stage);
      palette = ["--particle-ink", "--particle-mid", "--particle-soft"].map((token, index) => readColor(style.getPropertyValue(token).trim(), palette[index]));
      endPalette = ["--particle-end-ink", "--particle-end-mid", "--particle-end-soft"].map((token, index) => readColor(style.getPropertyValue(token).trim(), palette[index]));
      readScroll();
      requestRender();
    };
    const setPreference = () => {
      reduced.current = preference.matches;
      if (reduced.current) targetProgress.current = 0;
      requestRender();
      setActive(Math.round(targetProgress.current * 4));
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = stage.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.inside = true;
      requestRender();
    };
    const leave = () => { pointer.inside = false; requestRender(); };
    const visibility = () => { previousTime = 0; requestRender(); };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestRender();
    }) : null;
    const resizeObserver = new ResizeObserver(resize);
    observer?.observe(root);
    resizeObserver.observe(stage);
    preference.addEventListener("change", setPreference);
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", visibility);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", leave);
    setPreference();
    resize();
    document.fonts.ready.then(() => {
      if (disposed) return;
      shapes = [textShape("FDE"), textShape(projectCountLabel), barShape(), lineShape(), networkShape()];
      setReady(true);
      requestRender();
    }).catch(() => { if (!disposed) setUnavailable(true); });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      wake.current = () => {};
      observer?.disconnect();
      resizeObserver.disconnect();
      preference.removeEventListener("change", setPreference);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
    };
  }, []);

  const selectChapter = (index: number) => {
    const root = section.current, panel = sticky.current;
    if (!root || !panel) return;
    if (reduced.current || unavailable || getComputedStyle(panel).position !== "sticky") {
      targetProgress.current = index / 4;
      setActive(index);
      wake.current();
      return;
    }
    const top = parseFloat(getComputedStyle(panel).top) || 0;
    const start = window.scrollY + root.getBoundingClientRect().top - top;
    window.scrollTo({ top: start + (root.offsetHeight - panel.offsetHeight) * index / 4, behavior: quiet ? "instant" : "smooth" });
  };

  return (
    <section ref={section} className="particle-story" data-unavailable={unavailable} data-quiet={quiet} aria-labelledby="intro-title">
      <noscript><style>{".particle-story{height:auto}.particle-sticky{position:relative;top:0;height:auto;min-height:calc(100svh - 81px)}.particle-chapters,.particle-visual-heading button,.particle-scroll-hint{display:none}"}</style></noscript>
      <div ref={sticky} className="particle-sticky">
        <img className="particle-scenery" src={sitePath("/artwork/cloud-lake.jpg")} width="1672" height="941" alt="" aria-hidden="true" loading="eager" decoding="async" />
        <div className="container particle-layout mx-auto px-4 md:px-8">
          <div className="particle-intro">
            <p className="hero-role">Forward-Deployed Engineer <span>/ Solutions Architect</span></p>
            <h1 id="intro-title">Design the system.<br /><span>Own the delivery.</span></h1>
            <p className="particle-bio">I’m Abhyuday, a solutions architect working across applied AI and enterprise integrations. I own the path from customer discovery and architecture decisions to implementation, validation, and rollout.</p>
            <div className="hero-actions"><a className="action-link" href="#projects">Explore the architecture</a><a className="text-link" href={sitePath("/Abhyuday_Bhadauriya_Resume.pdf")} download><Download size={16} aria-hidden="true" /> Résumé</a></div>
            <p className="hero-location">At <strong>Enterpret</strong><span aria-hidden="true">·</span>Bengaluru, India</p>
          </div>
          <div className="particle-visual">
            <div className="particle-visual-heading"><span>Context, taking shape</span><button type="button" onClick={() => { quietRef.current = !quiet; setQuiet(!quiet); wake.current(); }} aria-pressed={!quiet}>{quiet ? "Motion off" : "Motion on"}</button></div>
            <div ref={scene} className="particle-canvas-stage" data-ready={ready} aria-hidden="true">
              <svg className="particle-poster" viewBox="0 0 1000 700"><defs><pattern id="particle-grid" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="2" fill="var(--particle-ink, #28455d)" /></pattern></defs><text x="500" y="460" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="340" fontWeight="600" fill="url(#particle-grid)">FDE</text></svg>
              <canvas ref={canvas} />
            </div>
            <div className="particle-caption"><div key={active} className="particle-chapter-copy"><p>{chapters[active].title}</p><span>{chapters[active].copy}</span></div><span className="particle-form-label" aria-hidden="true">{chapters[active].form}</span></div>
            <p className="particle-art-note">An illustrative study.</p>
          </div>
          <div className="particle-navigation">
            <p className="particle-scroll-hint"><span aria-hidden="true" />Scroll to transform</p>
            <div className="particle-chapters" role="group" aria-label="Explore the particle shapes">
              {chapters.map((chapter, index) => <button key={chapter.label} type="button" onClick={() => selectChapter(index)} aria-pressed={active === index} aria-label={`Show ${chapter.label.toLowerCase()}: ${chapter.form}`}><span className="chapter-dot" aria-hidden="true" /><span>{chapter.label}</span></button>)}
            </div>
            <a className="particle-skip" href="#projects">View case studies</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParticleHeroSection;
