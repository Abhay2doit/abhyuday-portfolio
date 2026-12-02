/** Normalized geometry for the scroll study. Shapes are illustrative, not measured data. */
export const PARTICLE_COUNT = 1900;

/** Fade the ink into theme-derived colors during the latter part of the scroll. */
export function mixParticleColor(start, end, progress) {
  const t = Math.max(0, Math.min(1, (progress - .3) / .7));
  const blend = t * t * (3 - 2 * t);
  const channels = start.map((channel, index) => Math.round(channel + (end[index] - channel) * blend));
  return `rgb(${channels.join(" ")})`;
}

export function noise(index, salt = 0) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function resamplePoints(points, count = PARTICLE_COUNT) {
  if (!points.length) return Array.from({ length: count }, () => ({ x: .5, y: .5 }));
  const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  return Array.from({ length: count }, (_, index) => {
    const point = sorted[Math.min(sorted.length - 1, Math.floor((index + .5) * sorted.length / count))];
    return { x: point.x, y: point.y };
  });
}

export function barShape(count = PARTICLE_COUNT) {
  const heights = [.22, .37, .29, .54, .43, .65];
  const points = [];
  for (let column = 0; column < heights.length; column++) {
    for (let x = 0; x < .087; x += .0065) {
      for (let y = 0; y < heights[column]; y += .013) {
        points.push({ x: .12 + column * .13 + x, y: .81 - y });
      }
    }
  }
  return resamplePoints(points, count);
}

export function lineShape(count = PARTICLE_COUNT) {
  const points = [];
  for (let t = 0; t <= 1; t += .0075) {
    const curve = .72 - .38 * t - Math.sin(t * Math.PI * 2.2) * .13;
    for (let y = curve; y <= .82; y += .012) points.push({ x: .09 + .82 * t, y });
  }
  return resamplePoints(points, count);
}

export function networkShape(count = PARTICLE_COUNT) {
  const nodes = [
    { x: .18, y: .4 }, { x: .39, y: .2 }, { x: .7, y: .27 },
    { x: .84, y: .57 }, { x: .57, y: .77 }, { x: .28, y: .7 }, { x: .5, y: .48 },
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6]];
  const points = [];
  for (const [start, end] of edges) {
    const a = nodes[start], b = nodes[end];
    const steps = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / .004);
    for (let step = 0; step <= steps; step++) {
      const t = step / steps;
      points.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  }
  for (const node of nodes) {
    for (let radius = .006; radius <= .048; radius += .006) {
      const samples = Math.ceil(2 * Math.PI * radius / .006);
      for (let sample = 0; sample < samples; sample++) {
        const angle = sample / samples * Math.PI * 2;
        points.push({ x: node.x + Math.cos(angle) * radius, y: node.y + Math.sin(angle) * radius });
      }
    }
  }
  return resamplePoints(points, count);
}

export function morphPoint(a, b, progress, index) {
  const delay = (noise(index, 21) - .5) * .16;
  const t = Math.max(0, Math.min(1, (progress - .1 - delay) / .8));
  if (t === 0) return a;
  if (t === 1) return b;
  const ease = t * t * (3 - 2 * t);
  const scatter = Math.sin(Math.PI * ease) * .15;
  return {
    x: a.x + (b.x - a.x) * ease + (noise(index, 22) - .5) * scatter,
    y: a.y + (b.y - a.y) * ease + (noise(index, 23) - .5) * scatter,
  };
}
