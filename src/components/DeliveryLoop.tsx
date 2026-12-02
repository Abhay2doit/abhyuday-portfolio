import { useEffect, useRef, useState } from "react";
import { CheckCheck, Code2, MessagesSquare, Pause, Play, Send } from "lucide-react";
import BrandMark from "./BrandMark";

const stages = [
  { label: "Discover", detail: "Understand the workflow, constraints, and what success means.", icon: MessagesSquare },
  { label: "Build", detail: "Connect the data, APIs, and tools the solution needs.", icon: Code2 },
  { label: "Validate", detail: "Check the data and behavior against the customer’s requirements.", icon: CheckCheck },
  { label: "Roll out", detail: "Support delivery and bring recurring needs back to product and engineering.", icon: Send },
];

const DeliveryLoop = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    }) : null;
    if (root.current) observer?.observe(root.current);
    return () => { preference.removeEventListener("change", sync); observer?.disconnect(); };
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const interval = window.setInterval(() => {
      if (visible.current && document.visibilityState === "visible") setActive((step) => (step + 1) % stages.length);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion]);

  return (
    <div ref={root} className="delivery-loop" data-active={active} data-paused={paused || reducedMotion}>
      <div className="delivery-loop-top">
        <span>How I work</span>
        {!reducedMotion && <button type="button" className="motion-toggle" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play delivery animation" : "Pause delivery animation"}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          {paused ? "Play" : "Pause"}
        </button>}
      </div>
      <div className="delivery-map">
        <svg className="delivery-paths" viewBox="0 0 480 340" preserveAspectRatio="none" aria-hidden="true">
          <path className="delivery-wire" d="M90 76H390V264H90V76Z" />
          <path className="delivery-trace" d="M90 76H390V264H90V76Z" pathLength="100" />
          <path className="delivery-spoke" d="m90 76 150 94L390 76M90 264l150-94 150 94" />
        </svg>
        <div className="delivery-center" aria-hidden="true"><BrandMark /><strong>FDE</strong><span>Context into code</span></div>
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          return <button key={stage.label} type="button" className={`delivery-node delivery-node-${index}`} aria-pressed={active === index} onClick={() => { setActive(index); setPaused(true); }} aria-controls="delivery-stage-detail">
            <Icon size={20} aria-hidden="true" /><span>{stage.label}</span>
          </button>;
        })}
      </div>
      <div id="delivery-stage-detail" className="delivery-detail">
        <span className="delivery-stage-label">{stages[active].label}</span>
        <p>{stages[active].detail}</p>
      </div>
      <p className="delivery-caption">Customer context in. Product learning back.</p>
    </div>
  );
};

export default DeliveryLoop;
