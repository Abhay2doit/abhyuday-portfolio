import { PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { createRobot } from "./robot";

const smooth = (t: number, start: number, end: number) => {
  const value = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return value * value * (3 - 2 * value);
};

export function mountStudio(canvas: HTMLCanvasElement, mark: string) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(27, 1, 0.1, 40);
  camera.position.set(0, 0.076, 12.25);
  const { root, head, body, arms, lights, decal, separate } = createRobot(mark);
  const view = canvas.parentElement!;
  const layout = view.parentElement!;
  const hero = layout.parentElement!;
  const shadow = view.querySelector<HTMLElement>(".studio-shadow")!;
  scene.add(root);
  let time = 0,
    previous = performance.now(),
    frame = 0,
    visible = true,
    disposed = false;
  let resolution = Math.min(Math.max(devicePixelRatio, 1.65), 2);
  let slowFrames = 0;
  let scroll = 0,
    progress = 0,
    range = 0,
    pin = 0,
    aspect = 1,
    vertical = 1;
  const events = new AbortController();
  const signal = events.signal;
  function draw(now: number) {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    const dt = Math.min(0.067, Math.max(0, (now - previous) / 1000));
    // Preserve smooth animation on slower embedded GPUs and high-DPI phones.
    if (!reducedMotion.matches && dt > 0.035) slowFrames++;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames >= 16 && resolution > 1) {
      slowFrames = 0;
      resolution = Math.max(1, resolution - 0.4);
      resize();
    }
    previous = now;
    if (!reducedMotion.matches) time += dt;
    // Native scrolling is the timeline. Ease only the final few pixels of input
    // so reversing direction never waits on a previously started animation.
    if (progress !== scroll) {
      progress += (scroll - progress) * (reducedMotion.matches ? 1 : 1 - Math.exp(-dt * 21));
      if (Math.abs(scroll - progress) < 0.0005) progress = scroll;
      layout.style.setProperty("--intro", String(smooth(progress, 0, 0.37)));
      layout.style.setProperty("--pan", String(smooth(progress, 0.12, 0.7)));
      layout.dataset.centered = String(progress >= 0.37);
    }
    const separation = smooth(progress, 0.01, 0.94);
    separate(separation, aspect, vertical);
    const wave = Math.sin(time * 1.9);
    const lift = wave * 0.076;
    const lookX = Math.sin(time * 0.81) * 0.26;
    const lookY = Math.sin(time * 1.13) * 0.14;
    root.position.set(0.04 * Math.sin(time * 1.2), lift, 0);
    root.rotation.set(
      separation * 0.28,
      -0.41 - separation * 0.62 + Math.sin(time * 0.94) * 0.055,
      -0.032 + Math.sin(time * 1.33) * 0.036 - separation * 0.11,
      "YXZ",
    );
    head.rotation.set(
      0.018 + Math.sin(time * 1.45) * 0.042 - lookY * 0.124,
      lookX * 0.2 * (1 - separation * 0.83),
      0.092 + lookX * 0.036,
      "YXZ",
    );
    body.rotation.set(0.1 + 0.032 * wave, 0.13 + 0.88 * separation, -0.096 + 0.19 * separation);
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1;
      arms[i].rotation.set(
        -0.18 + 0.075 * Math.sin(time * 1.9 + i),
        -0.13 * side,
        side * (0.36 + 0.09 * wave),
        "ZXY",
      );
    }
    const blinkTime = time % 5.7;
    lights.blink.value = Math.exp(-(((blinkTime - 3.6) * 14) ** 2)) + Math.exp(-(((blinkTime - 3.92) * 16) ** 2));
    lights.gaze.value.set(0.088 * lookX, 0.068 * lookY);
    lights.joy.value = 0.12 * (1 - Math.cos(time * 1.3));
    shadow.style.transform = "scale(" + (1 - lift * 0.65 + separation * 0.16) + ")";
    shadow.style.opacity = String(0.92 - lift * 1.55 - separation * 0.52);
    shadow.style.top = 86.5 + 28 * (vertical - 1) * separation + "%";
    renderer.render(scene, camera);
    if (!reducedMotion.matches) request();
  }
  function request() {
    if (!disposed && !frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function measure() {
    const next = range ? Math.min(1, Math.max(0, (pin - hero.getBoundingClientRect().top) / range)) : 0;
    if (scroll !== next) {
      scroll = next;
      request();
    }
  }
  function resize() {
    // On short phones let the introduction scroll out of the way first.
    const nav = document.querySelector(".masthead")!.getBoundingClientRect().height;
    const width = Math.max(1, view.offsetWidth);
    range = Math.max(0, hero.offsetHeight - layout.offsetHeight);
    pin = Math.min(nav, innerHeight - layout.offsetHeight);
    const footerSpace = layout.querySelector<HTMLElement>(".studio-location")!.offsetHeight ? 56 : 0;
    const centerY = nav - pin + (Math.min(innerHeight - pin, layout.offsetHeight) - nav + pin - footerSpace) / 2;
    layout.style.setProperty("--pin", pin + "px");
    layout.style.setProperty("--travel-x", layout.offsetWidth / 2 - view.offsetLeft - width / 2 + "px");
    layout.style.setProperty("--travel-y", centerY - view.offsetTop - width / 2 + "px");
    aspect = range ? Math.min(1.85, Math.max(1, (layout.offsetWidth / width) * 0.94)) : 1;
    layout.style.setProperty("--field", aspect * 100 + "%");
    vertical = range ? Math.max(1, Math.min(1.64, (innerHeight - nav - footerSpace - 8) / width)) : 1;
    layout.style.setProperty("--field-height", vertical * 100 + "%");
    camera.fov = (360 / Math.PI) * Math.atan(Math.tan((27 * Math.PI) / 360) * vertical);
    camera.aspect = aspect / vertical;
    camera.updateProjectionMatrix();
    const size = Math.round(Math.min(width * resolution, 1440 / Math.sqrt(aspect * vertical)));
    const wide = Math.round(size * aspect);
    const high = Math.round(size * vertical);
    if (wide !== canvas.width || high !== canvas.height) renderer.setSize(wide, high, false);
    measure();
    request();
  }
  reducedMotion.addEventListener("change", resize, { signal });
  document.addEventListener("visibilitychange", request, { signal });
  window.addEventListener("scroll", measure, { signal, passive: true });
  window.addEventListener("resize", resize, { signal, passive: true });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      measure();
      request();
    }
  });
  observer.observe(canvas);
  const sizing = new ResizeObserver(resize);
  sizing.observe(layout);
  sizing.observe(view);
  sizing.observe(hero);
  resize();
  cancelAnimationFrame(frame);
  draw(performance.now());
  return {
    dispose() {
      disposed = true;
      shadow.removeAttribute("style");
      layout.removeAttribute("data-centered");
      for (const property of [
        "--intro",
        "--pan",
        "--pin",
        "--field",
        "--field-height",
        "--travel-x",
        "--travel-y",
      ])
        layout.style.removeProperty(property);
      cancelAnimationFrame(frame);
      events.abort();
      sizing.disconnect();
      observer.disconnect();
      scene.traverse((mesh) => {
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      decal.dispose();
      renderer.dispose();
    },
  };
}
