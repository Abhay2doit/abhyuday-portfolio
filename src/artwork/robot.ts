import { BufferGeometry, CanvasTexture, Float32BufferAttribute, Group, Mesh, Vector3 } from "three";
import { studioLights } from "./studio-lights";

// Profile samples are [depth, radius, ambient occlusion]. Cross sections can
// vary from a circle to a rounded rectangle. Rings progress back to front.
type Ring = [number, number, number?];
type Point = [number, number, number];
const pi = Math.PI;

function surface(profile: Ring[], width = 1, height = 1, power = 2, wrap = 0, sides = 64, profileType = "") {
  const positions: number[] = [],
    uv: number[] = [],
    shade: number[] = [],
    indices: number[] = [];
  const stride = sides + 1;
  const zMin = profile[0][0],
    length = profile[profile.length - 1][0] - zMin;
  for (let j = 0; j < profile.length; j++) {
    const [z, radius, occlusion = 1] = profile[j];
    for (let i = 0; i <= sides; i++) {
      const u = i / sides,
        theta = (u * 2 + 0.5) * pi;
      const c = Math.cos(theta),
        s = Math.sin(theta);
      // Taper the front of the housing to meet the compound curve of the glass.
      const front = profileType === "bezel" ? Math.min(1, Math.max(0, z / 0.95)) ** 1.6 : 0;
      const p = power - 0.11 * front;
      const r = Math.max(0.00001, radius) / Math.pow(Math.abs(c) ** p + Math.abs(s) ** p, 1 / p);
      const x = (width - 0.155 * front) * r * c,
        y = (height - 0.239 * front) * r * s;
      const depth = z - (wrap + 0.154 * front) * (x * x + 0.8 * y * y);
      positions.push(x, y - 0.048 * front, depth);
      let ao = occlusion;
      if (profileType === "bezel" || profileType === "rear") {
        const rim = Math.max(0, Math.hypot(y + 0.065, depth + 0.055) - 0.57);
        const neck = Math.hypot(x, depth);
        ao *= 1 - 0.58 * Math.exp(-rim * 9) * Math.min(1, Math.abs(x));
        if (y < -0.5) ao *= 1 - 0.6 * Math.exp(-neck * 1.8);
        if (y > 0.5) ao *= 1 - 0.38 * Math.exp(-Math.hypot(x - 1.03, depth + 0.36) * 5);
      }
      if (profileType === "chest") {
        const distance = Math.hypot(Math.abs(x) - 0.92, depth - 0.125, y) - 0.29;
        ao *= 1 - 0.68 * Math.exp(-Math.max(0, distance) * 5);
      }
      if (profileType === "fin") {
        const inside = Math.hypot(x + 0.35, y, depth - 0.33);
        const rim = Math.max(0, Math.hypot(x - 0.34, y, depth - 0.35) - 0.216);
        ao *= 1 - 0.48 * Math.exp(-rim * 12) - 0.68 * Math.exp(-inside * 3);
      }
      shade.push(ao);
      uv.push(u, (z - zMin) / length);
      if (j && i) {
        const a = j * stride + i;
        indices.push(a - stride - 1, a - stride, a, a - stride - 1, a, a - 1);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry.setAttribute("shade", new Float32BufferAttribute(shade, 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  // Match normals across the unwrapped texture seam.
  const normal = geometry.attributes.normal;
  for (let j = 0; j < profile.length; j++) {
    const a = j * stride,
      b = a + sides;
    const n = new Vector3()
      .fromBufferAttribute(normal, a)
      .add(new Vector3().fromBufferAttribute(normal, b))
      .normalize();
    normal.setXYZ(a, n.x, n.y, n.z);
    normal.setXYZ(b, n.x, n.y, n.z);
  }
  return geometry;
}

function label(path: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#202125";
  ctx.save();
  ctx.translate(1024, 256);
  ctx.scale(1.94, 2.35);
  ctx.translate(-30.5, -19);
  ctx.fill(new Path2D(path), "evenodd");
  ctx.restore();
  ctx.fillStyle = "#323336";
  ctx.textAlign = "center";
  ctx.font = "bold 21px monospace";
  ctx.fillText("A B  –  0 1", 1024, 336);
  for (const x of [0, 2048]) {
    ctx.fillRect(x - 38, 235, 76, 5);
    ctx.fillRect(x - 38, 250, 76, 5);
    ctx.fillRect(x - 38, 265, 76, 5);
  }
  const map = new CanvasTexture(canvas);
  map.anisotropy = 4;
  return map;
}

export function createRobot(monogram: string) {
  const lights = studioLights();
  const { material } = lights;
  const pearl = material(0xf6f7f8, 0.38);
  const ceramic = material(0xf9fafa, 0.26);
  const alloy = material(0xdce1e7, 0.43, 0.56);
  const steel = material(0xf6f8ff, 0.16, 0.93);
  const graphite = material(0x27282b, 0.36, 0.48);
  const rubber = material(0x111113, 0.69);
  const edge = material(0x434447, 0.37, 0.54);
  const visor = material(0x111111, 0.16, 0, "VISOR");
  const accent = material(0, 0.28, 0, "COLOR_PANEL");
  const decal = label(monogram);
  const enamel = material(0xf6f7f8, 0.32, 0, "PRINT", decal);
  const root = new Group();
  function group(parent, x = 0, y = 0, z = 0) {
    const part = new Group();
    part.position.set(x, y, z);
    parent.add(part);
    return part;
  }
  function add(parent, geo, finish, x = 0, y = 0, z = 0) {
    const mesh = new Mesh(geo, finish);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function disk(parent, finish, z: number, radius: number, depth: number, bevel = 0.01, shade = 1) {
    const b = Math.min(bevel, depth * 0.48, radius * 0.48);
    return add(
      parent,
      surface(
        [
          [0, 0, shade],
          [0, radius - b, shade],
          [b * 0.28, radius - b * 0.28, shade],
          [b, radius, shade],
          [depth - b, radius, shade],
          [depth - b * 0.28, radius - b * 0.28, shade],
          [depth, radius - b, shade],
          [depth, 0, shade],
        ],
        1,
        1,
        2,
        0,
        radius < 0.1 ? 16 : 64,
      ),
      finish,
      0,
      0,
      z,
    );
  }
  function bead(parent, finish, radii: Point, pos: Point) {
    const rings: Ring[] = [];
    for (let i = 0; i <= 20; i++) {
      const a = pi * (i / 20 - 0.5);
      rings.push([radii[2] * Math.sin(a), Math.cos(a)]);
    }
    return add(parent, surface(rings, radii[0], radii[1], 2, 0, radii[0] < 0.05 ? 12 : 40), finish, ...pos);
  }

  const head = group(root, 0, 0.68, 0);
  const rear = group(head);
  const bezel = group(head);
  const internals = group(head);
  const ears = [];
  const caps = [];
  // Pearl polymer rear housing, graphite gasket, front bezel and curved glass.
  const casing = (housing, rings: Ring[], finish) =>
    add(housing, surface(rings, 1.66, 1.17, 2.72, 0, 128, housing === rear ? "rear" : "bezel"), finish);
  casing(
    rear,
    [
      [-1.17, 0],
      [-1.16, 0.2],
      [-1.13, 0.4],
      [-1.06, 0.58],
      [-0.96, 0.715],
      [-0.825, 0.825],
      [-0.69, 0.898],
      [-0.55, 0.945],
      [-0.42, 0.974],
      [-0.29, 0.991],
      [-0.155, 0.999],
      [-0.127, 0.999, 0.91],
      [-0.116, 0.993, 0.7],
    ],
    pearl,
  );
  casing(
    rear,
    [
      [-0.123, 0.994, 0.56],
      [-0.093, 0.994, 0.66],
    ],
    graphite,
  );
  casing(
    bezel,
    [
      [-0.102, 0.993, 0.62],
      [-0.094, 0.998, 0.9],
      [-0.075, 1],
      [0.03, 1],
      [0.18, 1.002],
      [0.34, 1.006],
      [0.51, 1.017],
      [0.64, 1.024],
      [0.74, 1.028],
      [0.825, 1.027],
      [0.89, 1.021],
      [0.925, 1.012, 0.95],
      [0.942, 1, 0.8],
      [0.945, 0.987, 0.42],
      [0.89, 0.978, 0.32],
    ],
    ceramic,
  );
  const lens = group(head, 0, -0.048, 0);
  const shell = (rings: Ring[], finish) => add(lens, surface(rings, 1.505, 0.931, 2.61, 0.154, 128), finish);
  shell(
    [
      [0.91, 0.987, 0.45],
      [0.953, 0.992, 0.63],
      [0.972, 0.989],
      [0.99, 0.979],
      [1.005, 0.973],
      [1.009, 0.963],
    ],
    alloy,
  );
  shell(
    [
      [0.972, 0.972, 0.75],
      [1.01, 0.969],
      [1.033, 0.959],
      [1.054, 0.949],
      [1.065, 0.932],
    ],
    rubber,
  );
  shell(
    [
      [1.024, 0.949, 0.7],
      [1.055, 0.951, 0.82],
      [1.082, 0.944],
      [1.106, 0.932],
      [1.131, 0.916],
      [1.158, 0.892],
      [1.181, 0.862],
      [1.197, 0.822],
      [1.209, 0.774],
      [1.219, 0.712],
      [1.228, 0.64],
      [1.236, 0.56],
      [1.244, 0.48],
      [1.251, 0.4],
      [1.257, 0.32],
      [1.261, 0.24],
      [1.264, 0.16],
      [1.266, 0.08],
      [1.267, 0],
    ],
    visor,
  );

  // These faces close the shell when the exploded view exposes the inside.
  function plate(parent, z: number, radius: number, finish, rearFacing = false, bend = 0) {
    const rings: Ring[] = [
      [z, 0],
      [z, radius * 0.25],
      [z, radius * 0.5],
      [z, radius * 0.8],
      [z, radius * 0.985],
      [z + (rearFacing ? 0.009 : -0.009), radius],
    ];
    const plate = add(
      parent,
      surface(
        rearFacing ? rings : rings.reverse(),
        bend ? 1.505 : 1.66,
        bend ? 0.931 : 1.17,
        bend ? 2.61 : 2.72,
        bend,
        128,
      ),
      finish,
    );
    if (parent === bezel && bend) plate.position.y = -0.048;
  }
  plate(rear, -0.092, 0.994, graphite);
  plate(bezel, -0.103, 0.996, edge, true);
  plate(bezel, 0.927, 0.991, graphite, false, 0.154);
  plate(lens, 0.917, 0.989, rubber, true, 0.154);
  plate(lens, 0.906, 0.923, alloy, true, 0.154);
  plate(lens, 0.901, 0.902, graphite, true, 0.154);

  const socket = group(rear, 0, 0, -0.094);
  disk(socket, alloy, 0, 0.865, 0.044);
  disk(socket, graphite, 0.04, 0.803, 0.045);
  disk(socket, accent, 0.081, 0.714, 0.026);
  disk(socket, rubber, 0.1, 0.651, 0.035);
  disk(socket, steel, 0.128, 0.272, 0.04);
  const frontMount = group(bezel, 0, -0.048, 0.89);
  disk(frontMount, alloy, -0.06, 0.675, 0.082);
  disk(frontMount, rubber, 0.016, 0.64, 0.035);
  disk(frontMount, accent, 0.043, 0.501, 0.035);
  disk(frontMount, graphite, 0.067, 0.46, 0.04);

  // Rotor and optical stack slide out along the head's local axis.
  const motor = group(internals, 0, 0, -0.12);
  disk(motor, alloy, -0.13, 0.9, 0.26, 0.045);
  disk(motor, graphite, -0.096, 0.928, 0.195, 0.03);
  disk(motor, accent, -0.032, 0.942, 0.064, 0.01);
  for (const side of [-1, 1]) {
    const rotor = group(motor);
    rotor.rotation.y = side === 1 ? 0 : pi;
    disk(rotor, graphite, 0.108, 0.797, 0.079);
    disk(rotor, steel, 0.184, 0.664, 0.044);
    disk(rotor, accent, 0.217, 0.587, 0.03);
    disk(rotor, rubber, 0.24, 0.501, 0.072);
    disk(rotor, alloy, 0.304, 0.364, 0.033);
    disk(rotor, graphite, 0.33, 0.28, 0.04);
    for (let j = 0; j < 12; j++) {
      const angle = (j * pi) / 6;
      const lug = group(rotor, 0.73 * Math.sin(angle), 0.73 * Math.cos(angle), 0.176);
      disk(lug, alloy, 0, 0.034, 0.028);
    }
  }
  const optics = group(internals, 0, 0, 1.04);
  disk(optics, graphite, -0.105, 0.625, 0.19, 0.03);
  disk(optics, alloy, 0.058, 0.567, 0.08);
  disk(optics, accent, 0.13, 0.524, 0.05);
  disk(optics, graphite, 0.17, 0.438, 0.103);
  disk(optics, steel, 0.25, 0.35, 0.047);
  disk(optics, rubber, 0.289, 0.3, 0.03);

  // A pair of machined acoustic modules. Each has a swept metal flange,
  // a recessed LED ring, four fasteners and a perforated outer plate.

  for (const side of [-1, 1]) {
    const ear = group(head, side * 1.49, -0.065, -0.055);
    ear.rotation.y = (side * pi) / 2;
    const cap = group(ear);
    caps.push(cap);
    ears.push(ear);
    const coupler = group(ear);
    coupler.rotation.y = pi;
    disk(coupler, alloy, -0.02, 0.445, 0.045);
    disk(coupler, graphite, 0.02, 0.36, 0.06);
    disk(coupler, accent, 0.072, 0.254, 0.022);
    disk(coupler, rubber, 0.09, 0.172, 0.02);
    disk(ear, rubber, 0, 0.611, 0.158, 0.069);
    disk(ear, graphite, 0.14, 0.568, 0.105, 0.038);
    disk(ear, steel, 0.22, 0.558, 0.048);
    disk(ear, accent, 0.25, 0.538, 0.106, 0.027);
    disk(ear, graphite, 0.345, 0.531, 0.093, 0.024);
    disk(cap, alloy, 0.392, 0.51, 0.078, 0.03);
    disk(cap, rubber, 0.45, 0.454, 0.04);
    disk(cap, ceramic, 0.465, 0.435, 0.095, 0.045);
    disk(cap, alloy, 0.55, 0.255, 0.02);
    disk(cap, graphite, 0.56, 0.231, 0.036, 0.014);
    disk(cap, accent, 0.59, 0.176, 0.025);
    for (let i = 0; i < 4; i++) {
      const a = (pi * (i + 0.5)) / 2;
      const screw = group(cap, 0.353 * Math.sin(a), 0.353 * Math.cos(a), 0.558);
      disk(screw, edge, 0, 0.029, 0.005);
      disk(screw, alloy, 0.004, 0.02, 0.004);
    }
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.155;
      bead(cap, rubber, [0.013, 0.013, 0.006], [0.347 * Math.sin(a), 0.347 * Math.cos(a), 0.558]);
    }
  }
  const antenna = group(rear, 0.94, 0.8, -0.36);
  antenna.rotation.order = "ZXY";
  antenna.rotation.x = -pi / 2;
  antenna.rotation.z = -0.32;
  disk(antenna, graphite, 0, 0.18, 0.237, 0.034);
  disk(antenna, alloy, 0.22, 0.154, 0.066, 0.02);
  disk(antenna, rubber, 0.28, 0.094, 0.132, 0.022);
  disk(antenna, steel, 0.4, 0.046, 0.419);
  disk(antenna, graphite, 0.763, 0.082, 0.092);
  bead(antenna, accent, [0.13, 0.13, 0.147], [0, 0, 0.933]);

  const back = group(rear, 0, 0, -1.18);
  back.rotation.y = pi;
  disk(back, edge, -0.055, 0.265, 0.056);
  disk(back, alloy, 0, 0.24, 0.04);
  disk(back, graphite, 0.014, 0.215, 0.036);
  disk(back, accent, 0.045, 0.118, 0.02);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      bead(back, rubber, [0.024, 0.116, 0.019], [side * (0.5 + i * 0.087), 0, -0.036 - i * 0.021]);
    }
  }

  // The upper shell shades the neck, shoulders and upper chest. The baked
  // occlusion values travel with each profile ring as the joints articulate.
  const body = group(root, 0, -1.11, 0);
  const trunk = group(body);
  trunk.rotation.x = -pi / 2;
  disk(trunk, graphite, 0.36, 0.462, 0.4, 0.055);
  disk(trunk, alloy, 0.516, 0.488, 0.076);
  disk(trunk, accent, 0.58, 0.461, 0.06);
  add(
    trunk,
    surface(
      [
        [-0.695, 0.394, 0.7],
        [-0.673, 0.502, 0.87],
        [-0.615, 0.607, 0.94],
        [-0.522, 0.693],
        [-0.4, 0.75],
        [-0.2, 0.81],
        [0.01, 0.864, 0.95],
        [0.16, 0.877, 0.84],
        [0.27, 0.855, 0.71],
        [0.37, 0.793, 0.56],
        [0.445, 0.695, 0.45],
        [0.494, 0.581, 0.31],
        [0.51, 0.44, 0.33],
      ],
      1,
      0.87,
      2.35,
      0,
      112,
      "chest",
    ),
    enamel,
  );
  const base = group(trunk);
  disk(trunk, rubber, -0.684, 0.49, 0.04);
  disk(base, graphite, -0.779, 0.482, 0.132, 0.034);
  disk(base, steel, -0.77, 0.48, 0.044);
  disk(base, accent, -0.83, 0.419, 0.082, 0.027);
  disk(base, rubber, -0.88, 0.362, 0.073, 0.036);
  disk(base, accent, -0.891, 0.25, 0.027);
  const arms = [];
  for (const side of [-1, 1]) {
    const shoulder = group(body, 0.865 * side, 0.125, 0);
    const mount = group(shoulder);
    mount.rotation.y = (side * pi) / 2;
    disk(mount, rubber, -0.088, 0.329, 0.239, 0.068, 0.74);
    disk(mount, alloy, 0.09, 0.297, 0.115, 0.022, 0.78);
    disk(mount, accent, 0.175, 0.254, 0.09, 0.023);
    const arm = group(shoulder, 0.304 * side, 0, 0);
    arms.push(arm);
    const fin = group(arm, 0, -0.33, 0);
    fin.rotation.x = -pi / 2;
    add(
      fin,
      surface(
        [
          [-0.657, 0],
          [-0.636, 0.25],
          [-0.57, 0.465],
          [-0.476, 0.62],
          [-0.342, 0.74],
          [-0.163, 0.844],
          [0.05, 0.93],
          [0.24, 0.99],
          [0.36, 1, 0.96],
          [0.47, 0.955, 0.91],
          [0.557, 0.849, 0.88],
          [0.633, 0.675, 0.86],
          [0.686, 0.422, 0.83],
          [0.704, 0, 0.8],
        ],
        0.329,
        0.413,
        2.12,
        0,
        64,
        "fin",
      ),
      pearl,
    ).rotation.z = side < 0 ? pi : 0;
    const port = group(arm, 0.3 * side, 0.018, 0);
    port.rotation.y = (side * pi) / 2;
    disk(port, graphite, -0.046, 0.224, 0.057, 0.015);
    disk(port, alloy, 0.009, 0.192, 0.037, 0.015);
    disk(port, rubber, 0.041, 0.158, 0.012);
    disk(port, accent, 0.047, 0.108, 0.02);
    for (let i = 0; i < 3; i++) {
      bead(arm, graphite, [0.026, 0.066, 0.022], [side * (0.295 - i * 0.025), -0.274 - i * 0.094, 0]).rotation.x =
        pi / 2;
    }
  }
  function separate(progress: number, aspect: number, vertical: number) {
    // Give the optical axis more room to open on a wide screen. On a phone
    // the same stack opens in a tighter footprint above the drive module.
    const wide = (aspect - 1) / 0.85;
    const tall = (vertical - 1) / 0.64;
    const release = (start: number, end: number) => {
      const u = Math.min(1, Math.max(0, (progress - start) / (end - start)));
      return u * u * (3 - 2 * u);
    };
    const joints = release(0, 0.65);
    const housing = release(0.1, 0.91);
    const opticsOut = release(0.21, 1);
    const spacing = 1 + 0.64 * wide;
    // Keep the hidden mechanism out of the normal render pass.
    internals.visible = housing > 0.05;
    socket.visible = frontMount.visible = housing > 0.01;
    const expansion = release(0.18, 0.72);
    internals.scale.setScalar(0.02 + 0.98 * expansion);
    root.scale.setScalar(1 - 0.32 * progress);
    head.position.y = 0.68 + (0.23 + 0.75 * tall) * joints;
    rear.position.z = -1.73 * housing * spacing;
    bezel.position.z = 0.75 * housing * spacing;
    lens.position.z = (0.75 * housing + 1.54 * opticsOut) * spacing;
    lens.rotation.y = (0.4 + 0.25 * wide) * opticsOut;
    lens.position.y = -0.048 - (0.33 + 0.82 * tall) * opticsOut;
    optics.position.z = 1.04 + (0.75 * housing + 0.41 * opticsOut) * spacing;
    body.position.y = -1.11 - (0.73 + 1.1 * tall) * joints;
    base.position.z = -(0.66 + 0.58 * tall) * release(0.34, 1);
    antenna.position.y = 0.8 + 0.5 * opticsOut;
    for (let i = 0; i < 2; i++) {
      const side = 2 * i - 1;
      ears[i].position.x = side * (1.49 + (0.81 + 0.74 * wide) * joints);
      ears[i].position.y = -0.065 + (i ? -1.2 : 1.72 + 0.56 * tall) * joints;
      ears[i].position.z = -0.055 + (i ? -1.25 - 0.78 * wide : 0.64) * housing;
      caps[i].position.z = 0.54 * opticsOut;
      arms[i].position.x = side * (0.304 + (0.79 + 0.33 * wide) * joints);
    }
  }
  return { root, head, body, arms, lights, decal, separate };
}
