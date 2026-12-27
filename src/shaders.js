const common = /* glsl */ `
vec2 cover(vec2 uv, vec2 box, vec2 res){
  float rb = box.x / box.y, ri = res.x / res.y;
  vec2 s = rb > ri ? vec2(1.0, ri / rb) : vec2(rb / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++){ v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
uniform float uMode;
// amount of texture B for a given uv at transition progress p
float transitionMask(vec2 uv, float p, float t){
  if (uMode < 0.5) {
    // organic noise dissolve, falling from the top
    float n = fbm(uv * 2.6 + vec2(0.0, t * 0.05));
    float v = n * 0.62 + (1.0 - uv.y) * 0.38;
    float e = p * 1.6 - 0.3;
    return 1.0 - smoothstep(e - 0.14, e + 0.14, v);
  } else if (uMode < 1.5) {
    // rippling iris from the centre
    float d = length(uv - 0.5) + fbm(uv * 5.0 + t * 0.2) * 0.12;
    float e = p * 1.0 - 0.06;
    return 1.0 - smoothstep(e - 0.05, e + 0.05, d);
  }
  // staggered vertical slices, like film strips dropping in
  float id = floor(uv.x * 6.0);
  float lp = clamp((p - hash(vec2(id, 7.0)) * 0.4) / 0.6, 0.0, 1.0);
  float e = lp * 1.1 - 0.05;
  return 1.0 - smoothstep(e - 0.04, e + 0.04, 1.0 - uv.y);
}
`;

export const bgVert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

export const bgFrag = /* glsl */ `
uniform sampler2D uTexA; uniform sampler2D uTexB;
uniform vec2 uResA; uniform vec2 uResB; uniform vec2 uScreen;
uniform float uProgress; uniform float uTime; uniform float uDim; uniform float uBlur;
uniform vec2 uMouse;
varying vec2 vUv;
${common}
vec3 blurred(sampler2D tex, vec2 uv, float r){
  vec3 acc = vec3(0.0);
  float golden = 2.39996;
  for (int i = 0; i < 14; i++){
    float fi = float(i);
    float rad = sqrt((fi + 0.5) / 14.0) * r;
    vec2 o = vec2(cos(fi * golden), sin(fi * golden)) * rad;
    acc += texture2D(tex, uv + o).rgb;
  }
  return acc / 14.0;
}
void main(){
  vec2 uv = vUv + uMouse * 0.012;
  float m = transitionMask(vUv, uProgress, uTime);
  vec2 uvA = cover(uv, uScreen, uResA);
  vec2 uvB = cover(uv, uScreen, uResB);
  uvA = (uvA - 0.5) * (1.0 - m * 0.08) + 0.5;
  uvB = (uvB - 0.5) * (0.92 + m * 0.08) + 0.5;
  float r = 0.045 * uBlur;
  vec3 a = blurred(uTexA, uvA, r);
  vec3 b = blurred(uTexB, uvB, r);
  vec3 col = mix(a, b, m);
  col *= 1.0 - uDim;
  float vig = smoothstep(1.25, 0.25, length((vUv - 0.5) * vec2(1.2, 1.0)));
  col *= mix(0.45, 1.0, vig);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const cardVert = /* glsl */ `
uniform float uVel; uniform float uTime; uniform float uCurve;
varying vec2 vUv; varying float vShade;
void main(){
  vUv = uv;
  vec3 p = position;
  float wave = sin(uv.y * 3.14159) * uVel;
  p.z += wave;
  p.z -= sin(uv.x * 3.14159) * uCurve;
  vShade = clamp(wave * 0.0035, -0.35, 0.35);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const cardFrag = /* glsl */ `
uniform sampler2D uTexA; uniform sampler2D uTexB;
uniform vec2 uResA; uniform vec2 uResB; uniform vec2 uSize;
uniform float uProgress; uniform float uTime; uniform float uDim; uniform float uRadius;
uniform float uAlpha; uniform float uShift; uniform float uZoom;
varying vec2 vUv; varying float vShade;
${common}
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
vec3 sampleRGB(sampler2D tex, vec2 uv, float s){
  return vec3(texture2D(tex, uv + vec2(s, 0.0)).r, texture2D(tex, uv).g, texture2D(tex, uv - vec2(s, 0.0)).b);
}
void main(){
  vec2 p = (vUv - 0.5) * uSize;
  float d = sdRound(p, uSize * 0.5, uRadius);
  float a = 1.0 - smoothstep(-1.0, 0.5, d);
  if (a * uAlpha < 0.01) discard;

  float m = transitionMask(vUv, uProgress, uTime);
  vec2 dir = vec2(0.0, 1.0) * 0.12;
  vec2 uv = (vUv - 0.5) / uZoom + 0.5;
  vec2 uvA = cover(uv, uSize, uResA) + dir * m;
  vec2 uvB = cover(uv, uSize, uResB) - dir * (1.0 - m);
  vec3 ca = sampleRGB(uTexA, uvA, uShift);
  vec3 cb = sampleRGB(uTexB, uvB, uShift);
  vec3 col = mix(ca, cb, m);
  float edge = m * (1.0 - m) * 4.0;
  col += vec3(1.0, 0.72, 0.38) * edge * 0.35;
  col *= 1.0 - uDim;
  col *= 1.0 - abs(vShade) * 0.6;
  float vig = smoothstep(1.1, 0.35, length(vUv - 0.5));
  col *= mix(0.72, 1.0, vig);
  gl_FragColor = vec4(col, a * uAlpha);
}
`;

export const snowVert = /* glsl */ `
attribute float aRand; attribute float aSize;
uniform float uTime; uniform float uPixelRatio; uniform vec2 uMouse; uniform float uVel;
varying float vAlpha;
void main(){
  vec3 p = position;
  float speed = 0.35 + aRand * 0.65;
  p.y = mod(p.y - uTime * speed + uVel * (2.0 + aRand * 6.0) + 9.0, 18.0) - 9.0;
  p.x += sin(uTime * 0.6 * speed + aRand * 30.0) * 0.35 + uMouse.x * (p.z + 6.0) * 0.12;
  p.y += uMouse.y * (p.z + 6.0) * 0.06;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uPixelRatio * (14.0 / -mv.z);
  vAlpha = 0.35 + aRand * 0.65;
}
`;

export const snowFrag = /* glsl */ `
uniform float uOpacity;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vec3(1.0, 0.98, 0.95), a * a * vAlpha * uOpacity);
}
`;

export const reelFrag = /* glsl */ `
uniform sampler2D uTex; uniform vec2 uRes; uniform vec2 uSize;
uniform float uRadius; uniform float uAlpha; uniform float uFocus;
varying vec2 vUv; varying float vShade;
${common}
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 p = (vUv - 0.5) * uSize;
  float d = sdRound(p, uSize * 0.5, uRadius);
  float a = 1.0 - smoothstep(-1.0, 0.5, d);
  if (a * uAlpha < 0.01) discard;
  vec2 uv = (vUv - 0.5) / (1.0 + 0.14 * (1.0 - uFocus)) + 0.5;
  vec3 col = texture2D(uTex, cover(uv, uSize, uRes)).rgb;
  float g = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(g) * vec3(0.5, 0.56, 0.62), col, uFocus);
  col *= 1.0 - abs(vShade) * 0.6;
  float rim = smoothstep(-14.0, 0.0, d);
  col += vec3(1.0, 0.8, 0.5) * rim * 0.18 * uFocus;
  gl_FragColor = vec4(col, a * uAlpha);
}
`;

export const postFrag = /* glsl */ `
uniform sampler2D tScene;
uniform float uVel; uniform float uLeak; uniform float uAspect;
uniform vec3 uTint; uniform float uSat; uniform vec3 uLeakCol; uniform float uNight;
varying vec2 vUv;
${common}
uniform float uTime;
void main(){
  vec2 d = vUv - 0.5;
  float r = length(d * vec2(uAspect, 1.0));
  float v = clamp(uVel, -1.0, 1.0);
  float av = abs(v);

  // lens breathes under speed
  vec2 uv = 0.5 + d * (1.0 - av * 0.012 * r);

  // chromatic fringe + vertical motion streak
  vec2 o = normalize(d + 1e-5) * (0.0011 + av * 0.0022) * r;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 5; i++){
    vec2 s = vec2(0.0, (float(i) - 2.0) * 0.5 * v * 0.006);
    col += vec3(texture2D(tScene, uv + o + s).r, texture2D(tScene, uv + s).g, texture2D(tScene, uv - o + s).b);
  }
  col /= 5.0;

  // soft bloom from the highlights (snow, sky, headlights)
  vec3 glow = vec3(0.0);
  for (int i = 0; i < 12; i++){
    float fi = float(i);
    float a = fi * 2.39996;
    float rr = sqrt((fi + 0.5) / 12.0) * 0.04;
    vec3 c = texture2D(tScene, uv + vec2(cos(a) / uAspect, sin(a)) * rr).rgb;
    glow += max(c - 0.6, 0.0);
  }
  col += glow / 12.0 * 1.1;

  // film grade: cool shadows, warm highlights, gentle contrast
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, col * vec3(0.9, 1.0, 1.1), (1.0 - l) * 0.55);
  col = mix(col, col * vec3(1.08, 1.0, 0.9), l * 0.55);
  col = (col - 0.5) * 1.06 + 0.5;

  // time of day: the whole film drifts from first light to blue hour as you scroll
  col *= uTint;
  float lg = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lg), col, uSat);
  col = mix(col, col * vec3(0.82, 0.9, 1.12) + vec3(0.0, 0.006, 0.02), uNight * (1.0 - lg) * 0.6);

  // drifting light leak
  float n = fbm(vec2(vUv.x * 1.3 + uTime * 0.035, vUv.y * 1.7 - uTime * 0.02));
  float leak = smoothstep(0.3, 0.95, n) * smoothstep(1.15, 0.1, distance(vUv, vec2(1.05, 0.95)));
  col += uLeakCol * leak * uLeak;

  col *= mix(0.8, 1.0, smoothstep(1.0, 0.3, r));
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;
