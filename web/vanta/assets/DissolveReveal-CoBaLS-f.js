import{R as o,r,g as p}from"./main-gBm0B9tI.js";import{t as h,u as d,v as g,S as x,L as m,q as C}from"./react-three-fiber.esm-CiAi_tVe.js";import"./jsx-runtime-u17CrQMm.js";class E extends r.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(){this.props.onFailure?.()}render(){return this.state.failed?null:this.props.children}}const T=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.99, 1.0);
  }
`,w=`
  uniform sampler2D uPhoto;
  uniform float uDissolve;
  uniform float uTime;
  uniform float uAspect;
  uniform float uImageAspect;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; }
    return v;
  }
  void main() {
    vec2 ratio = vec2(min(uAspect / uImageAspect, 1.0), min(uImageAspect / uAspect, 1.0));
    vec2 uv = (vUv - 0.5) * ratio + 0.5;
    float warp = fbm(uv * 4.0 + uTime * 0.05);
    float n = fbm(uv * 3.1 + warp * 0.35 + vec2(uTime * 0.02, -uTime * 0.015));
    float d = clamp(uDissolve * 1.2 - 0.1, 0.0, 1.0);
    if (n < d) discard;
    vec3 color = texture2D(uPhoto, uv).rgb;
    float band = smoothstep(d - 0.09, d, n) * (1.0 - smoothstep(d, d + 0.02, n));
    color = mix(color, vec3(0.78, 1.0, 0.0), band * 0.85);
    float grain = fract(sin(dot(gl_FragCoord.xy + floor(uTime * 14.0), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    color += grain * 0.02;
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function A({url:s,instant:i,onDone:l}){const e=r.useMemo(()=>({uPhoto:{value:null},uDissolve:{value:0},uTime:{value:0},uAspect:{value:1},uImageAspect:{value:1}}),[]),{size:n}=d(),[u,v]=r.useState(null),c=r.useRef(l);return c.current=l,r.useEffect(()=>{let a=!1,f=null;return new g().load(s,t=>{if(a){t.dispose();return}f=t,t.colorSpace=x,t.generateMipmaps=!1,t.minFilter=m,t.magFilter=m,e.uPhoto.value=t,e.uImageAspect.value=t.image.width/Math.max(t.image.height,1),v(t)},void 0,()=>{a||c.current?.()}),()=>{a=!0,f?.dispose()}},[s,e]),r.useEffect(()=>{e.uAspect.value=n.width/Math.max(n.height,1)},[n.width,n.height,e]),r.useEffect(()=>{if(!u)return;const a=p.to(e.uDissolve,{value:1,duration:i?.01:1.15,delay:i?0:.12,ease:"power2.inOut",onComplete:()=>c.current?.()});return()=>{a.kill()}},[u,e,i]),C(({clock:a})=>{e.uTime.value=a.elapsedTime}),u?o.createElement("mesh",{frustumCulled:!1,renderOrder:-10},o.createElement("planeGeometry",{args:[2,2]}),o.createElement("shaderMaterial",{vertexShader:T,fragmentShader:w,uniforms:e,depthWrite:!1,depthTest:!1,toneMapped:!1})):null}function F({url:s,instant:i,onDone:l}){return o.createElement("div",{className:"inspection-dissolve","aria-hidden":"true"},o.createElement(h,{frameloop:"always",dpr:[1,1.5],camera:{position:[0,0,1],fov:45,near:.1,far:5},gl:{antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:"high-performance"},onCreated:({gl:e})=>e.setClearColor(790541,1)},o.createElement(E,null,o.createElement(A,{url:s,instant:i,onDone:l}))))}export{F as default};
