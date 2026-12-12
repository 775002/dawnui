// GLSL for the dawn scene. Kept in one file so the look can be tuned in one place.

export const NOISE = /* glsl */ `
vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float hash1(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// gradient noise, quintic fade, range about -0.7..0.7
float gnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(dot(hash2(i), f), dot(hash2(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
             mix(dot(hash2(i + vec2(0, 1)), f - vec2(0, 1)), dot(hash2(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * gnoise(p); p = p * 2.03 + vec2(17.1, 9.3); a *= 0.5; }
  return s;
}
`;

// Full-screen triangle: positions are already in clip space.
export const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// ---------------------------------------------------------------------------------------------
// Sea and sky. Ray-cast per pixel: sky gradient + sun + stars + mist; the sea is the plane y = 0
// with swell + gradient-noise chop, Fresnel reflection of the sky, sun glitter, cursor light and
// expanding ripples spawned from the cursor (stored in screen space, projected per pixel).
// uSun 0 → 1: night → sunrise. uDay 0 → 1: sunrise → bright morning (used at the contact section).
// ---------------------------------------------------------------------------------------------
export const SEA_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime, uSun, uDay, uLook, uVis;
uniform vec2 uMouse;        // ndc
uniform float uMouseOn;
uniform vec4 uRip[8];       // ndc.x, ndc.y, start time, strength
uniform vec3 uBg;           // page background (linear) to fade to
uniform float uWaveAmp, uMist, uStars;
${NOISE}

vec3 F, U, R;               // camera frame
const vec3 RO = vec3(0.0, 1.0, 0.0);

vec3 camRay(vec2 ndc) {
  vec2 sc = ndc * vec2(uRes.x / uRes.y, 1.0) * 0.5;
  return normalize(R * sc.x + U * sc.y + F);
}

vec3 sunDir() { return normalize(vec3(0.0, mix(-0.07, 0.11, uSun) + 0.06 * uDay, -1.0)); }

vec3 skyCol(vec3 rd, bool disc) {
  float y = max(rd.y, 0.0);
  vec3 sd = sunDir();
  vec3 top = mix(vec3(0.0042, 0.0045, 0.0052), vec3(0.075, 0.078, 0.085), uSun);
  vec3 hor = mix(vec3(0.026, 0.027, 0.030), vec3(0.54, 0.47, 0.39), uSun);
  top = mix(top, vec3(0.62, 0.65, 0.69), uDay);
  hor = mix(hor, vec3(1.25, 1.24, 1.22), uDay);
  float hz = exp(-y * mix(9.0, 4.0, uDay));
  vec3 col = mix(top, hor, hz);
  float s = max(dot(rd, sd), 0.0);
  vec3 sunC = mix(vec3(1.0, 0.86, 0.66), vec3(1.0, 0.97, 0.92), uDay); // warm at sunrise, whiter by morning
  col += sunC * (pow(s, 8.0) * 0.10 + pow(s, 60.0) * 0.32 + pow(s, 600.0) * 1.4) * uSun;
  if (disc) col += sunC * 7.0 * smoothstep(0.99962, 0.9998, s) * uSun;
  // stars (night only)
  if (uStars > 0.0) {
    vec2 sp = rd.xy / max(-rd.z, 0.05) * 230.0;
    vec2 cell = floor(sp);
    float h = hash1(cell);
    float st = step(0.9975, h) * smoothstep(0.3, 0.0, length(fract(sp) - 0.5)) * (0.4 + 0.6 * fract(h * 91.7));
    st *= 0.6 + 0.4 * sin(uTime * (1.0 + h * 3.0) + h * 40.0);
    col += vec3(0.8, 0.85, 1.0) * st * uStars * (1.0 - uSun) * smoothstep(0.02, 0.25, y);
  }
  // mist: slow gradient-noise flow along the horizon
  float m = fbm(vec2(rd.x * 2.2 + uTime * 0.012, y * 14.0 - uTime * 0.02));
  m = smoothstep(-0.15, 0.55, m) * exp(-y * 16.0);
  col = mix(col, hor * 0.92, m * uMist);
  return col;
}

float waves(vec2 p, float lod) {
  float t = uTime;
  float h = 0.10 * sin(dot(p, vec2(0.18, 0.98)) * 0.85 + t * 0.62);
  h += 0.05 * sin(dot(p, vec2(-0.62, 0.78)) * 1.7 + t * 1.05);
  vec2 q = p * 0.85 + vec2(t * 0.11, t * 0.27);
  h += 0.075 * gnoise(q) * lod;
  h += 0.035 * gnoise(q * 2.4 - vec2(t * 0.21, 0.0)) * lod;
  h += 0.016 * gnoise(q * 5.3 + t * 0.35) * lod * lod;
  return h * uWaveAmp;
}

vec2 hitPlane(vec3 rd) { return (RO + rd * (-RO.y / rd.y)).xz; }

void main() {
  float a = uLook;
  F = vec3(0.0, sin(a), -cos(a));
  U = vec3(0.0, cos(a), sin(a));
  R = vec3(1.0, 0.0, 0.0);
  // handheld micro-vibration
  vec2 shake = vec2(gnoise(vec2(uTime * 0.45, 1.7)), gnoise(vec2(4.2, uTime * 0.38))) * 0.0035;
  vec2 ndc = vUv * 2.0 - 1.0 + shake;
  vec3 rd = camRay(ndc);
  vec3 col;

  if (rd.y >= 0.0) {
    col = skyCol(rd, true);
  } else {
    float t = -RO.y / rd.y;
    vec3 p = RO + rd * t;
    float lod = exp(-t * 0.045);
    float e = 0.02 + t * 0.002;
    float h0 = waves(p.xz, lod);
    vec3 n = normalize(vec3(h0 - waves(p.xz + vec2(e, 0.0), lod), e, h0 - waves(p.xz + vec2(0.0, e), lod)));
    // cursor ripples
    for (int i = 0; i < 8; i++) {
      vec4 r = uRip[i];
      float age = uTime - r.z;
      if (r.w <= 0.0 || age < 0.0 || age > 4.5) continue;
      vec3 rrd = camRay(r.xy);
      if (rrd.y >= -0.002) continue;
      vec2 c = hitPlane(rrd);
      vec2 dv = p.xz - c;
      float d = length(dv);
      float front = age * 1.35;
      float ring = exp(-pow((d - front) * 2.4, 2.0));
      float slope = cos((d - front) * 11.0) * ring * r.w * exp(-age * 0.85) * 0.5;
      n.xz -= (dv / max(d, 1e-3)) * slope;
    }
    n = normalize(n);
    float ndv = max(dot(n, -rd), 0.0);
    float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
    vec3 rf = reflect(rd, n); rf.y = abs(rf.y);
    vec3 refl = skyCol(rf, false);
    vec3 base = mix(vec3(0.0028, 0.003, 0.0035), vec3(0.034, 0.036, 0.04), uSun);
    base = mix(base, vec3(0.20, 0.22, 0.24), uDay);
    col = mix(base, refl, fres);
    // sun glitter: a sharp lobe and a broad sheen
    vec3 sd = sunDir();
    float g = max(dot(rf, sd), 0.0);
    col += mix(vec3(1.0, 0.84, 0.62), vec3(1.0, 0.96, 0.9), uDay) * (pow(g, 900.0) * 22.0 + pow(g, 70.0) * 0.18) * uSun * smoothstep(-0.08, 0.0, sd.y);
    // cursor local illumination: a small lamp hovering above the water where the cursor points
    vec3 mrd = camRay(uMouse);
    if (mrd.y < -0.002 && uMouseOn > 0.0) {
      vec2 mh = hitPlane(mrd);
      vec3 L = vec3(mh.x, 0.35, mh.y) - p;
      float ld = length(L); L /= ld;
      float spec = pow(max(dot(rf, L), 0.0), 50.0);
      float att = 1.0 / (1.0 + ld * ld * 1.6);
      col += vec3(0.86, 0.9, 1.0) * (spec * 1.6 + max(dot(n, L), 0.0) * 0.05) * att * uMouseOn;
    }
    // distance haze into the horizon colour
    float fog = 1.0 - exp(-t * 0.03);
    col = mix(col, skyCol(normalize(vec3(rd.x, 0.002, rd.z)), false), fog);
  }
  col = mix(uBg, col, uVis);
  gl_FragColor = vec4(col, 1.0);
}
`;

// Middle of the page: flat background plus a faint horizon glow at the bottom edge that grows (uMid) as the
// visitor moves toward the daybreak, so the ending is foreshadowed instead of sudden.
export const MID_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec3 uBg;
uniform float uMid, uTime, uAsp;
${NOISE}
void main() {
  float band = exp(-vUv.y * 5.5);
  float drift = 0.8 + 0.2 * gnoise(vec2(vUv.x * uAsp * 1.4 + uTime * 0.03, uTime * 0.05));
  // the light below the horizon: pre-dawn blue through the middle of the page, warming toward daybreak
  vec3 tint = mix(vec3(0.52, 0.64, 0.95), vec3(1.0, 0.84, 0.66), smoothstep(0.2, 0.9, uMid));
  float k = smoothstep(0.0, 0.08, uMid) * (0.35 + 0.65 * uMid);
  vec3 glow = tint * 0.05 * band * drift * k;
  gl_FragColor = vec4(uBg + glow, 1.0);
}
`;

// Volumetric light (Tyndall shafts): radial blur of bright parts of the frame toward the sun.
export const RAYS_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform vec2 uSunUv;
uniform float uDensity;
${NOISE}
void main() {
  const int N = 30;
  vec2 d = (vUv - uSunUv) * uDensity / float(N);
  vec2 uv = vUv - d * hash1(vUv * 913.7);
  float illum = 1.0;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < N; i++) {
    uv -= d;
    vec3 c = texture2D(tScene, uv).rgb;
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    acc += c * smoothstep(0.45, 1.6, l) * illum;
    illum *= 0.955;
  }
  gl_FragColor = vec4(acc / float(N), 1.0);
}
`;

// Final pass: chromatic aberration, light shafts, exposure, soft-shoulder HDR tone curve (identity in
// the darks so the page background stays exactly #0b0b0c), a light film grade, vignette, grain, flash.
export const COMPOSITE_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene, tRays;
uniform vec2 uRes;
uniform float uTime, uRays, uExposure, uVig, uAberr, uGrain, uFlash, uGrade;
${NOISE}
vec3 shoulder(vec3 x) {
  const float k = 0.62;
  vec3 over = max(x - k, 0.0);
  return min(x, vec3(k)) + (1.0 - k) * (1.0 - exp(-over / (1.0 - k)));
}
vec3 toSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
void main() {
  vec2 cc = vUv - 0.5;
  float r2 = dot(cc, cc);
  vec2 off = cc * r2 * uAberr; // only while scrolling fast (uAberr follows scroll speed); still frames stay clean
  vec3 col;
  col.r = texture2D(tScene, vUv + off).r;
  col.g = texture2D(tScene, vUv).g;
  col.b = texture2D(tScene, vUv - off).b;
  col += texture2D(tRays, vUv).rgb * uRays;
  col *= uExposure;
  col = shoulder(col);
  // grade: a touch of desaturation, cool shadows, warm highlights
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 g = mix(col, vec3(l), 0.12);
  g += vec3(0.012, 0.004, -0.012) * smoothstep(0.4, 1.0, l); // warm highlights only; the darks stay neutral
  col = mix(col, g, uGrade);
  col = toSRGB(col);
  col *= 1.0 - uVig * smoothstep(0.08, 0.55, r2);
  col += (hash1(vUv * uRes + fract(uTime * 7.31) * 113.0) - 0.5) * uGrain;
  col = mix(col, vec3(1.0), uFlash);
  gl_FragColor = vec4(col, 1.0);
}
`;

// ---------------------------------------------------------------------------------------------
// Title made of light: points sampled from the rendered name. They gather on load, are pushed by
// the cursor (magnetic field), and rise into the light as the sun comes up.
// ---------------------------------------------------------------------------------------------
export const TITLE_VERT = /* glsl */ `
attribute vec2 aHome;
attribute vec4 aRand;
uniform float uTime, uIn, uOut, uPx, uSize;
uniform vec2 uMouse, uOrigin, uSunPx;
varying float vA;
void main() {
  vec2 home = uOrigin + aHome;
  float d = clamp((uIn - aRand.x * 0.45) / 0.55, 0.0, 1.0);
  d = 1.0 - pow(1.0 - d, 3.0);
  vec2 start = home + (aRand.yz - 0.5) * vec2(1400.0, 700.0) + vec2(0.0, 260.0);
  vec2 p = mix(start, home, d);
  p += vec2(sin(uTime * 1.3 + aRand.y * 40.0), cos(uTime * 1.1 + aRand.z * 40.0)) * 0.55;
  vec2 dm = p - uMouse;
  float dist = length(dm);
  float f = smoothstep(140.0, 0.0, dist);
  p += dm / max(dist, 0.001) * f * f * 34.0;
  // out: each point lifts, then curves into the rising sun and is absorbed by it
  float o = clamp((uOut - aRand.w * 0.5) / 0.5, 0.0, 1.0);
  float lift = smoothstep(0.0, 0.45, o);
  float pull = smoothstep(0.15, 1.0, o);
  vec2 target = uSunPx + (aRand.yz - 0.5) * vec2(120.0, 40.0) * (1.0 - pull);
  vec2 bend = vec2(sin(aRand.x * 31.0) * 90.0, -60.0 - aRand.y * 140.0) * lift * (1.0 - pull);
  p = mix(p, target, pull * pull) + bend;
  vA = (0.15 + 0.85 * d) * (1.0 - smoothstep(0.7, 1.0, o)) * (0.55 + 0.45 * aRand.w) + f * 0.35;
  gl_Position = projectionMatrix * viewMatrix * vec4(p.x, -p.y, 0.0, 1.0);
  gl_PointSize = uSize * uPx * (1.0 + f * 0.7 + lift * 0.6 * (1.0 - pull));
}
`;
export const TITLE_FRAG = /* glsl */ `
precision highp float;
varying float vA;
void main() {
  float r = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.5, 0.1, r);
  float a = core * core * vA;
  gl_FragColor = vec4(vec3(1.5) * a, a); // slightly over white so the tone curve and shafts treat it as light
}
`;

// ---------------------------------------------------------------------------------------------
// Work tiles: WebGL planes that sit exactly on the DOM tiles. Noise-dissolve reveal with a lit edge,
// hover zoom + fluid displacement around the cursor + cursor light, scroll-speed bend and RGB split.
// Works without a poster yet get a procedural monochrome study (halftone, contours, pixels, grid).
// ---------------------------------------------------------------------------------------------
export const TILE_VERT = /* glsl */ `
uniform float uBend;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  w.y += sin(uv.x * 3.14159265) * uBend;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;
export const TILE_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tMap;
uniform vec2 uImg, uSize, uMouse;
uniform float uHasMap, uHover, uReveal, uTime, uKind, uSplit, uRadius;
${NOISE}
vec2 cover(vec2 uv) {
  float ra = uSize.x / uSize.y, ri = uImg.x / uImg.y;
  vec2 s = ra > ri ? vec2(1.0, ri / ra) : vec2(ra / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}
float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }

vec3 study(vec2 uv) {
  vec2 px = uv * uSize;
  float t = uTime * 0.06;
  float field = fbm(uv * vec2(uSize.x / uSize.y, 1.0) * 1.6 + vec2(t, -t * 0.7)) + 0.5;
  field *= 0.55 + 0.45 * smoothstep(0.95, 0.1, length(uv - vec2(0.5, 0.42)));
  float k = mod(uKind, 4.0);
  float v;
  if (k < 0.5) {                       // halftone dots
    float cell = 9.0;
    vec2 g = fract(px / cell) - 0.5;
    float r = clamp(field, 0.0, 1.0) * 0.62;
    v = smoothstep(r, r - 0.12, length(g)) * 0.55;
  } else if (k < 1.5) {                // contour lines
    float f = field * 9.0;
    v = smoothstep(0.08, 0.0, abs(fract(f) - 0.5) - 0.42) * (0.15 + 0.5 * field);
  } else if (k < 2.5) {                // dynamic pixelisation: cells shrink as the cursor comes in
    float cell = mix(18.0, 6.0, uHover);
    vec2 c = (floor(px / cell) + 0.5) * cell / uSize;
    float f = fbm(c * vec2(uSize.x / uSize.y, 1.0) * 1.6 + vec2(t, -t * 0.7)) + 0.5;
    vec2 g = fract(px / cell);
    v = f * f * 0.32 * step(0.1, g.x) * step(0.1, g.y);
  } else {                             // wireframe terrain
    vec2 q = vec2((uv.x - 0.5) / (1.15 - uv.y), 1.0 / (1.15 - uv.y));
    q.y += uTime * 0.12;
    float hgt = fbm(q * 1.2) * 0.25;
    vec2 gl = abs(fract(q * vec2(6.0, 3.0) + hgt) - 0.5);
    v = smoothstep(0.045, 0.0, min(gl.x, gl.y) - 0.0) * smoothstep(0.0, 0.5, uv.y) * 0.5;
  }
  return vec3(0.03) + vec3(v);
}

void main() {
  vec2 uv = vUv;
  vec2 asp = vec2(uSize.x / uSize.y, 1.0);
  float md = length((uv - uMouse) * asp);
  float infl = smoothstep(0.55, 0.0, md) * uHover;
  vec2 zuv = (uv - 0.5) * (1.0 - 0.07 * uHover) + 0.5;
  vec2 flow = vec2(gnoise(uv * 3.5 + uTime * 0.35), gnoise(uv * 3.5 - uTime * 0.31 + 7.0));
  zuv += flow * 0.028 * infl;
  vec3 c;
  if (uHasMap > 0.5) {
    vec2 cu = cover(zuv);
    vec2 sp = vec2(0.0, uSplit);
    c = vec3(texture2D(tMap, cu + sp).r, texture2D(tMap, cu).g, texture2D(tMap, cu - sp).b);
  } else {
    c = study(zuv);
  }
  c += vec3(0.9, 0.93, 1.0) * 0.12 * smoothstep(0.45, 0.0, md) * uHover;
  // reveal: noise dissolve that sweeps upward, with a lit edge
  float n = mix(gnoise(uv * asp * 3.2) * 0.7 + 0.5, 1.0 - uv.y, 0.55);
  float edge = uReveal * 1.25 - 0.12;
  float show = smoothstep(edge + 0.015, edge - 0.015, n);
  float line = smoothstep(0.035, 0.0, abs(n - edge)) * (1.0 - smoothstep(0.92, 1.0, uReveal)) * step(0.001, uReveal);
  // rounded corners
  float box = rbox((uv - 0.5) * uSize, uSize * 0.5, uRadius);
  float mask = smoothstep(1.0, -1.0, box);
  vec3 col = c * show + vec3(1.6) * line;
  float a = max(show, line) * mask;
  gl_FragColor = vec4(col * mask, a);
}
`;
