import { Color, ShaderMaterial, Vector2 } from "three";

// The three studio softboxes are evaluated in reflection space. This also lets
// the curved display reflect the lights above the emissive LED layer.
const vertexShader = /* glsl */ `
  varying vec3 vLocal, vNormal, vView;
  varying vec2 vUv;
  varying float vShade;
  attribute float shade;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.);
    vView = -p.xyz;
    vNormal = normalMatrix * normal;
    vLocal = position;
    vShade = shade;
    vUv = uv;
    gl_Position = projectionMatrix * p;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vLocal, vNormal, vView;
  varying vec2 vUv;
  varying float vShade;
  uniform vec3 tint, accent;
  uniform float roughness, metal, blink, joy;
  uniform vec2 gaze;
  #ifdef PRINT
    uniform sampler2D label;
  #endif

  float softbox(vec3 r, vec3 center, vec2 size, float blur) {
    vec3 axis = normalize(center);
    vec3 horizontal = normalize(cross(axis, vec3(0.,1.,0.)));
    vec3 vertical = cross(horizontal,axis);
    float z = dot(r,axis);
    vec2 p = vec2(dot(r,horizontal),dot(r,vertical)) / max(.001,z);
    vec2 d = abs(p) - size;
    return (1. - smoothstep(-blur, blur, max(d.x,d.y))) * step(.01,z);
  }

  #ifdef VISOR
  vec3 display(vec2 p) {
    p -= gaze;
    vec2 q = vec2(abs(p.x)-.48,p.y-.04);
    q.y += joy * (q.x*q.x*3.4-.042);
    float h = .255 * (1.-blink) * (1.-.68*joy);
    float w = .112 + joy*.03;
    float radius = min(w,h+.024);
    vec2 eye = abs(q) - vec2(w,h+.024) + radius;
    float dist = length(max(eye,vec2(0))) + min(max(eye.x,eye.y),0.) - radius;
    vec2 smile = vec2(p.x, p.y+.105);
    float t = clamp(atan(smile.x, -smile.y),-.78-joy*.22,.78+joy*.22);
    float mouth = length(smile - .236*vec2(sin(t),-cos(t))) - .025;
    float d = min(mouth,dist);
    float aa = max(.004, fwidth(d)*.7);
    float led = 1.-smoothstep(-aa,aa,d);
    float raster = 1.-smoothstep(.004,.008, max(fwidth(p.x),fwidth(p.y)));
    float grid = length(fract(p*46.)-.5);
    vec3 emitter = mix(accent,vec3(1.),.13);
    return emitter * (led * (1.03 - .28*raster*smoothstep(.33,.62,grid))) + (1.-led*.91)*
      accent*(.29*exp(-abs(d)*29.) + .105*exp(-abs(d)*8.));
  }
  #endif

  void main() {
    vec3 n = normalize(vNormal), v = normalize(vView);
    vec3 r = reflect(-v,n);
    float f = 1.0 - clamp(dot(n,v),0.,1.);
    float fresnel = pow(f,4.);
    float blur = .012 + roughness * roughness * 1.75;
    float key = softbox(r, vec3(-.79,1.23,.95),vec2(.52,.235),blur);
    float strip = softbox(r, vec3(.83,.47,-.55),vec2(.09,1.75),blur*.65);
    float rim = softbox(r, vec3(-.38,.17,-.88),vec2(.24,1.25),blur);
    float overhead = softbox(r, vec3(.23,1.,-.68),vec2(1.35,.10),blur);
    float floorBounce = softbox(r, vec3(.18,-1.,-.7),vec2(1.5,.68),blur+.22);
    float soft = pow(max(0.,dot(r,normalize(vec3(-.7,.78,.52)))),4.);
    vec3 windows = vec3(.95,.98,1.) * (key*.84 + strip + rim*.75 + overhead*.96 + floorBounce*.28);
    vec3 env = vec3(.055,.057,.06) + windows;
    env += vec3(.28,.32,.36)*smoothstep(.08,.82,r.y) + vec3(.37,.4,.44)*soft;
    env += vec3(.35,.36,.37)*(1.-smoothstep(-.87,-.14,r.y));
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
    #ifdef VISOR
      vec3 c = vec3(.021,.03,.044) + env*(.085 + .64*fresnel);
      c += vec3(.052,.062,.081) * smoothstep(.24,.85,r.y);
      c += vec3(.16,.17,.19) * pow(f,2.);
      c += windows * (.13 + .13*max(0.,r.y));
      c += display(vLocal.xy);
    #else
      vec3 paint = tint;
      #ifdef COLOR_PANEL
        paint = accent;
      #endif
      #ifdef PRINT
        vec4 ink = texture2D(label, vUv);
        paint = mix(paint, ink.rgb, ink.a);
      #endif
      vec3 light = normalize(vec3(-.64,1.,.64));
      float lambert = dot(light,n);
      float wrap = smoothstep(-.76,1.,lambert);
      vec3 bounce = vec3(.375,.396,.415)+vec3(.61,.59,.58)*wrap;
      bounce += vec3(.21,.23,.25)*pow(max(dot(n,normalize(vec3(.95,.6,-.7))),0.),3.);
      bounce += vec3(.265,.26,.25)*max(-n.y,0.)*max(-n.y,0.);
      vec3 c = paint*bounce;
      c += env*(.12-.11*roughness) + vec3(.024)*soft;
      c += vec3(.056)*soft;
      c = mix(c, paint * (env*.73 + bounce*.30),metal);
      c += (.12+.24*fresnel)*windows*pow(f,.65);
      c += vec3(.25,.27,.32)*fresnel;
      #ifdef COLOR_PANEL
        c = mix(c,paint,.34);
      #endif
    #endif
    // Smooth shoulder on the highlights keeps detail in the white polymer.
    c = min(c,vec3(.84)) + .16*(1.-exp(-max(c-.84,vec3(0.))*6.25));
    gl_FragColor = vec4(c * vShade + grain*(.006 + .021*roughness),1.);
  }
`;

// Shader swatches and reflected light are authored directly in display space.
export function studioLights() {
  const accent = { value: new Color("#baff31").convertLinearToSRGB() };
  const blink = { value: 0 },
    joy = { value: 0 },
    gaze = { value: new Vector2() };
  function material(hex: number, roughness: number, metal = 0, mode = "", label = null) {
    return new ShaderMaterial({
      vertexShader,
      fragmentShader,
      defines: mode ? { [mode]: 1 } : {},
      uniforms: {
        accent,
        blink,
        joy,
        gaze,
        tint: { value: new Color(hex).convertLinearToSRGB() },
        metal: { value: metal },
        roughness: { value: roughness },
        label: { value: label },
      },
    });
  }
  return { material, blink, joy, gaze };
}
