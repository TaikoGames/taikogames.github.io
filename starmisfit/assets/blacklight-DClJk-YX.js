import{D as e,F as t,M as n,T as r,f as i,g as a,u as o,v as s,w as c}from"./pixi-C7ORMfG_.js";import{St as l,Tt as u,bt as d}from"./data-BL1FDHA2.js";import{$r as f,Gr as p,Jr as m,Kr as h,Qr as g,Xr as _,Yr as v,Zr as y,ai as b,ci as x,di as S,ei as ee,fi as C,ii as te,li as ne,ni as re,oi as ie,qr as ae,ri as oe,si as se,ti as ce,ui as le}from"./packs-Cmvrw3up.js";var ue=[`galaiko.lookPack`,`galaiko.lookPack.classicSelected`],de=Object.assign({"../../packs/blacklight/audio.json":C,"../../packs/blacklight/biomes.csv":S,"../../packs/blacklight/colors.csv":le,"../../packs/blacklight/pack.json":ne,"../../packs/blacklight/shots.json":x,"../../packs/blacklight/style.json":se,"../../packs/blacklight/visuals.json":ie,"../../packs/blacklight/world.json":b,"../../packs/v1/biomes.csv":te,"../../packs/v1/colors.csv":oe,"../../packs/v1/pack.json":re,"../../packs/v1/style.json":ce,"../../packs/v2/biomes.csv":ee,"../../packs/v2/colors.csv":f,"../../packs/v2/pack.json":g,"../../packs/v2/style.json":y,"../../packs/v2/visuals.json":_,"../../packs/v3/biomes.csv":v,"../../packs/v3/colors.csv":m,"../../packs/v3/pack.json":ae,"../../packs/v3/style.json":h,"../../packs/v3/visuals.json":p});function fe(){let e=new Map;for(let[t,n]of Object.entries(de)){let[,r,i]=/packs\/([^/]+)\/([^/]+)$/.exec(t)??[];r&&i&&(e.has(r)||e.set(r,{}),e.get(r)[i]=n)}return e}function pe(){try{let e=globalThis.galaikoDesktop;return new Map(Object.entries(e?.packs?.read()??{}))}catch{return new Map}}function w(e){let t=[];for(let[n,r]of e)try{t.push(l(n,r))}catch(e){console.warn(e instanceof Error?e.message:e)}return t.sort((e,t)=>e.name.localeCompare(t.name))}function me(){try{for(let e of ue)globalThis.localStorage?.removeItem(e);return null}catch{return null}}var T=new Map([...w(fe()),...w(pe())].map(e=>[e.id,e])),he=[d,...[...T.values()].sort((e,t)=>e.name.localeCompare(t.name))];function ge(e,t=null){return e.find(e=>e.id===t)??e.find(e=>e.id===`blacklight`)??d}var E=ge(he,me()),D=new URL(`aurora-Cky_3h2t.webp`,import.meta.url).href,O=new URL(`rings-XD_kNnIj.webp`,import.meta.url).href,k=new URL(`lava-5dbusHGU.webp`,import.meta.url).href,A=new URL(`tide-Dpa0Vi5t.webp`,import.meta.url).href,j=8,M=4,_e=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},N=e=>e*e*(3-2*e);function ve(e,t,n,r=j){let i=0,a=.5,o=r;for(let r=0;r<M;r++){let s=Math.floor(e),c=Math.floor(t),l=N(e-s),u=N(t-c),d=(e,t)=>_e((s+e)%o,(c+t)%o,n+r*13);i+=a*((d(0,0)*(1-l)+d(1,0)*l)*(1-u)+(d(0,1)*(1-l)+d(1,1)*l)*u),e*=2,t*=2,o*=2,a*=.5}return i/(1-.5**M)}var P=null;function F(){if(P&&!P.destroyed)return P;let e=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(t*256+n)*4;for(let i=0;i<3;i++)e[r+i]=ve(n/256*j,t/256*j,i*101+7)*255;e[r+3]=255}return P=new t({resource:e,width:256,height:256,addressMode:`repeat`,scaleMode:`linear`}),P}var ye=`
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uArt;
uniform sampler2D uNoise;
uniform vec4 uDisc;   // centre x, y in the picture, radius (of its width), height over width of the picture
uniform vec4 uTurn;   // cos, sin of the tilt, stream, seconds
uniform vec4 uStorm[2];
uniform vec4 uRing;   // cos, sin of its tilt, half length, squash (0 = none)
uniform vec4 uKind;   // gas, lava, ocean (one of them is 1), colours turned round (a moon)
uniform vec4 uMood;   // how alive it is, light from inside, alpha, how much of it moves
uniform vec4 uTint;   // rgb, share of the distance over it
uniform vec4 uHaze;   // colour of the distance, brightness
uniform vec4 uDepth;  // how pure its inks are, haze gathered at the limb, lightning, light of its cities
uniform vec4 uAir;    // colour of its atmosphere
uniform vec4 uCity;   // colour of the lights of its night side

vec2 place(vec2 p) { return vec2(uDisc.x + p.x * uDisc.z, uDisc.y + p.y * uDisc.z / uDisc.w); }
vec4 art(vec2 p) {
  vec2 uv = place(p);
  return texture(uArt, clamp(uv, 0.002, 0.998)) * step(abs(uv.x - 0.5), 0.498) * step(abs(uv.y - 0.5), 0.498);
}
float top(vec3 c) { return max(c.r, max(c.g, c.b)); }
// A slow swell with a sharp crest, 0..1.
float swell(float x) { float s = 0.5 + 0.5 * sin(x); return s * s * s; }

void main() {
  vec2 p = (vUV - 0.5) * 2.0 * uTint.w;
  float r = length(p);
  float t = uTurn.w;
  float z = sqrt(max(0.0, 1.0 - r * r));
  vec2 axis = uTurn.xy;
  float lat = -p.x * axis.y + p.y * axis.x;
  float ringAt = 9.0;
  vec2 q = vec2(p.x * uRing.x + p.y * uRing.y, -p.x * uRing.y + p.y * uRing.x);
  if (uRing.w > 0.0) ringAt = length(vec2(q.x, q.y / uRing.w)) / uRing.z;
  float ring = smoothstep(0.47, 0.52, ringAt) * smoothstep(1.04, 1.0, ringAt) * (q.y > 0.0 || r > 1.0 ? 1.0 : 0.0);
  // Nothing to paint past its air and its ring: a third of the rectangle.
  if (r > 1.25 && ringAt > 1.1) { finalColor = vec4(0.0); return; }
  float life = uMood.x;
  // The surface streams along its bands and turns around its storms. It moves with the depth of the ball, so it slides in the
  // middle and gathers at the edge like something round that turns; two copies half a cycle apart hide the start of each cycle.
  vec2 flow = axis * uTurn.z * (0.55 + 0.45 * sin(lat * 9.0 + 1.0)) * 0.17;
  float eye = 0.0;
  for (int i = 0; i < 2; i++) {
    vec2 e = p - uStorm[i].xy;
    float d = length(e) / max(0.01, uStorm[i].z);
    float k = max(0.0, 1.0 - d) * step(0.01, uStorm[i].z);
    flow = mix(flow, vec2(-e.y, e.x) * 1.1, smoothstep(0.0, 0.5, k));
    // Light turns with the arms of the storm and comes out of its eye.
    eye += smoothstep(0.0, 0.6, k) * swell(atan(e.y, e.x) * 2.0 + d * 9.0 - t * 0.9);
  }
  flow *= z * uMood.w * life * (1.0 - ring);
  float a0 = fract(t / 16.0), a1 = fract(t / 16.0 + 0.5);
  vec2 slide = flow * (a0 - 0.5);
  vec4 c = art(p);
  float ball = smoothstep(0.985, 0.9, r) * (1.0 - ring);
  if (r < 0.985 && uMood.w * life > 0.0)
    c = mix(c, mix(art(p - slide), art(p - flow * (a1 - 0.5)), abs(1.0 - 2.0 * a0)), ball);
  vec3 soft = texture(uArt, clamp(place(p - slide), 0.02, 0.98), 4.6).rgb;
  // A moon wears the same stone with its colours turned round: its fire is blue.
  c.rgb = mix(c.rgb, c.bgr, uKind.w);
  soft = mix(soft, soft.bgr, uKind.w);
  vec3 n = texture(uNoise, p * 0.21 + vec2(t * 0.004, 0.0)).rgb;
  float glow = top(c.rgb);
  float chroma = glow - min(c.r, min(c.g, c.b));
  float ink = smoothstep(0.3, 0.75, glow) * smoothstep(0.2, 0.55, chroma);

  // Its rhythm: bands of gas light up one after another, lava beats from the core out, the sea answers in slow patches.
  float beat = uKind.x * swell(lat * 6.5 + n.r * 6.0 - t * 0.34)
    + uKind.y * swell(t * 0.72 - r * 2.6 + n.g * 5.0)
    + uKind.z * swell(n.g * 22.0 - t * 0.41);
  beat = max(beat, min(1.0, eye) * (uKind.x + uKind.z));

  // The night side falls into the black, and there the light from inside is all there is.
  float day = max(smoothstep(-0.7, 0.6, dot(p, vec2(-0.62, -0.5)) + z * 0.3), step(1.0, r));
  day = max(day, ring * 0.75);
  float inside = uMood.y * life * (1.0 - ring);
  vec3 col = c.rgb * mix(mix(0.2, 0.62, ink * life), 1.0, day);
  // The faintest strokes of the night side are veins: they carry their own light, whatever the paint gave them.
  col += c.rgb / max(0.12, glow) * smoothstep(0.1, 0.4, glow) * smoothstep(0.08, 0.3, chroma) * (1.0 - day) * inside
    * (0.1 + 0.45 * beat);
  // Under the skin: the blurred paint fills the dark between the strokes, stronger in the middle of the ball.
  col += soft * inside * (0.16 + 0.95 * beat) * (0.35 + 0.65 * z) * (1.0 - 0.7 * ink) * c.a;
  // Out of the cracks, the bands and the coasts.
  col += c.rgb * ink * inside * (0.08 + 0.6 * beat);
  // Cities: grains of light on the land of the night side.
  if (uDepth.w > 0.0 && r < 0.97) {
    float land = smoothstep(0.015, 0.08, c.g - c.b) * smoothstep(0.62, 0.4, glow);
    vec2 g = p * 40.0;
    float h = fract(sin(dot(floor(g), vec2(127.1, 311.7))) * 43758.5453);
    float spot = smoothstep(0.42, 0.12, length(fract(g) - 0.5)) * step(0.52, h) * smoothstep(0.4, 0.55, n.b + 0.1) * 1.4;
    col += uCity.rgb * spot * land * smoothstep(0.75, 0.25, day) * uDepth.w * (0.75 + 0.25 * sin(t * 0.8 + h * 40.0));
  }
  if (ring > 0.0) {
    // Dust runs around the ring, the inner lanes faster, and its stripes take turns to shine.
    float turn = atan(q.y / uRing.w, q.x) / 6.2832;
    float pace = t * 0.012 / ringAt * uMood.w;
    float grain = texture(uNoise, vec2(turn * 3.0 - pace, ringAt * 1.7)).g;
    float speck = texture(uNoise, vec2(turn * 14.0 - pace * 9.0, ringAt * 6.0)).r;
    float lane = swell(ringAt * 21.0 - t * 0.5 * uMood.w);
    vec3 shine = c.rgb * (0.5 + 0.9 * smoothstep(0.35, 0.7, grain) + (0.55 * lane + 1.6 * smoothstep(0.64, 0.8, speck)) * uMood.y);
    col = mix(col, c.rgb * mix(0.5, 1.0, grain) * 0.7, ring);
    col = mix(col, shine, ring * life);
  }
  // Now and then a storm lights up in the dark side.
  float flash = pow(max(0.0, sin(t * 0.61) * sin(t * 1.7 + 2.0)), 14.0) * (0.5 + 0.5 * sin(t * 47.0));
  vec2 at = vec2(0.42 * sin(floor(t * 0.2) * 5.1), 0.45 + 0.3 * sin(floor(t * 0.2) * 2.3));
  col += uAir.rgb * flash * uDepth.z * life * smoothstep(0.42, 0.0, length(p - at) + n.b * 0.25) * c.a * (1.0 - ring);

  col -= min(col.r, min(col.g, col.b)) * 0.35 * life; // light keeps its ink: less white in it
  col *= uTint.rgb;
  float grey = dot(col, vec3(0.3, 0.55, 0.15));
  // A dead world has lost its inks as well.
  col = max(vec3(0.0), mix(vec3(grey), col, uDepth.x * mix(0.3, 1.0, life))) * uHaze.w * mix(0.62, 1.0, life);
  // Thin air around the lit edge, breathing slowly; a dead world has none.
  float lit = smoothstep(-0.5, 0.8, dot(p / max(r, 0.01), vec2(-0.78, -0.62)));
  float shell = r > 1.0 ? exp(-(r - 1.0) * 26.0) * smoothstep(1.25, 1.1, r) : pow(r, 9.0) * 0.8;
  vec3 air = uAir.rgb * shell * lit * (0.62 + 0.1 * sin(t * 0.7)) * uHaze.w * life * (1.0 - ring * c.a);
  // The distance is in the air, not over the paint: it gathers at the limb and leaves the middle of the ball bright.
  col = mix(col, uHaze.rgb * c.a, uDepth.y * (r > 1.0 ? 0.25 : 0.06 + 0.94 * pow(r, 6.0)) * (1.0 - 0.6 * ring));
  col += air;
  // Brighter than the screen can show: it keeps its hue.
  col /= max(1.0, top(col));
  finalColor = vec4(col, c.a) * uMood.z;
}`,be=`
in vec2 aPosition;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
  gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
  vUV = aPosition;
}`,I=(t,n)=>e.from({vertex:be,fragment:n,name:t}),L=class{mesh;uniforms;constructor(e,t,n,i){this.uniforms=new r(Object.fromEntries(Object.entries(n).map(([e,t])=>[e,{value:new Float32Array(4*t),type:`vec4<f32>`,...t>1?{size:t}:{}}])));let a={[`${e.replace(/-/g,``)}Uniforms`]:this.uniforms};for(let[e,t]of Object.entries(i))a[e]=t,a[`${e}Sampler`]=t.style;this.mesh=new o({geometry:new s({attributes:{aPosition:{buffer:new Float32Array([0,0,1,0,1,1,0,1]),format:`float32x2`}},indexBuffer:[0,1,2,0,2,3]}),shader:new c({glProgram:I(e,t),resources:a})});let{shader:l,geometry:u}=this.mesh;this.mesh.once(`destroyed`,()=>{l?.destroy(),u.destroy(!0)})}set(e,t,n=0,r=0,i=0,a=0){let o=this.uniforms.uniforms[e];o[a*4]=t,o[a*4+1]=n,o[a*4+2]=r,o[a*4+3]=i}color(e,t,n=1,r=0){this.set(e,(t>>16&255)/255,(t>>8&255)/255,(t&255)/255,n,r)}array(e){return this.uniforms.uniforms[e]}},R={rings:{disc:[.484,.503,.344],tilt:-.42,stream:1,storms:[[.47,-.55,.36]],ring:[-.513,1.575,.22],kind:`gas`,lightning:1,cities:0},lava:{disc:[.4755,.503,.428],tilt:.9,stream:.25,storms:[],ring:null,kind:`lava`,lightning:0,cities:0},tide:{disc:[.506,.51,.441],tilt:-.3,stream:.7,storms:[[.42,-.52,.62],[-.65,.37,.3]],ring:null,kind:`ocean`,lightning:.7,cities:1}},z={ring:1.62,bare:1.26},xe=40,B=class{texture;art;haze;quad;alpha=0;reach;constructor(e,t,n,r=!1){this.texture=e,this.art=t,this.haze=n,this.quad=new L(`planet`,ye,{uDisc:1,uTurn:1,uStorm:2,uRing:1,uKind:1,uMood:1,uTint:1,uHaze:1,uDepth:1,uAir:1,uCity:1},{uArt:e.source,uNoise:F()});let[i,a,o]=t.disc;this.reach=t.ring?z.ring:z.bare,this.quad.set(`uDisc`,i,a,o,e.height/e.width),t.storms.forEach(([e,t,n],r)=>this.quad.set(`uStorm`,e,t,n,0,r)),t.ring&&this.quad.set(`uRing`,Math.cos(t.ring[0]),Math.sin(t.ring[0]),t.ring[1],t.ring[2]),this.quad.set(`uKind`,+(t.kind===`gas`),+(t.kind===`lava`),+(t.kind===`ocean`),+r)}update(e,t,n){let{mesh:r}=this.quad,{art:i,reach:a}=this,[o,s,c]=i.disc,[l,u]=[Math.cos(e.tilt),Math.sin(e.tilt)],d=(o-.5)*e.span,f=(s-.5)*e.span*(this.texture.height/this.texture.width);r.scale.set(e.span*c*a*2),r.pivot.set(.5,.5),r.rotation=e.tilt,r.position.set(e.x+d*l-f*u,e.y+d*u+f*l),this.quad.set(`uTurn`,Math.cos(i.tilt),Math.sin(i.tilt),i.stream,n.moving?n.time:xe),this.quad.set(`uMood`,n.life,n.inside,this.alpha,+!!n.moving),this.quad.set(`uDepth`,n.vivid,this.haze,i.lightning*n.flashes,i.cities*n.life),this.quad.color(`uTint`,t.tint,a),this.quad.color(`uHaze`,t.base,n.light),this.quad.color(`uAir`,t.air),this.quad.color(`uCity`,t.city)}},V=`
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uArt;
uniform sampler2D uNoise;
uniform vec4 uNear;    // corner and size of the screen in the painting, near ribbon
uniform vec4 uFar;     // the same for the far one, painted backwards
uniform vec4 uInks[4]; // strokes, second stroke, body, accent
uniform vec4 uLight;   // strength of the near ribbon, of the far one, light inside it
uniform vec4 uTime;    // seconds, how much it moves, how pure the inks are, light that runs along them

// The painting is three inks: cyan strokes, pink strokes and a blue body. Each one is printed again in the ink of the zone.
vec3 print(vec3 c) {
  float stroke = min(c.g, c.b);
  float second = max(0.0, c.r - c.g);
  float body = max(0.0, c.b - max(c.g, c.r));
  return uInks[0].rgb * stroke + uInks[1].rgb * second + uInks[2].rgb * body;
}
void main() {
  vec2 uv = uNear.xy + vUV * uNear.zw;
  // The paint flows in place: a slow current, never far from where it was painted.
  vec3 n = texture(uNoise, uv * vec2(1.6, 0.8) + vec2(uTime.x * 0.0021, -uTime.x * 0.0013)).rgb - 0.5;
  vec2 at = clamp(uv + n.xy * 0.034 * uTime.y, 0.001, 0.999);
  vec3 paint = texture(uArt, at).rgb;
  vec3 near = print(paint);
  float top = max(paint.r, max(paint.g, paint.b));
  // Light runs along it: a slow swell over the whole band and a bright front on the strokes.
  float wave = 0.5 + 0.5 * sin((uv.x + uv.y * 0.5) * 9.0 + n.z * 7.0 - uTime.x * 0.23);
  float front = pow(0.5 + 0.5 * sin((uv.x + uv.y * 0.35) * 15.0 + n.x * 9.0 - uTime.x * 0.55), 5.0);
  float hot = smoothstep(0.35, 0.8, top);
  near *= mix(1.0, 0.86 + 0.3 * wave, uTime.y) + hot * uTime.w * mix(0.35, front, uTime.y);
  // A few hearts of its pink strokes carry the accent.
  near = mix(near, uInks[3].rgb * top, smoothstep(0.35, 0.7, paint.r - paint.g) * smoothstep(0.11, 0.2, n.z) * 0.85);
  // It glows from inside: the same paint out of focus fills the dark between its strokes.
  near += print(texture(uArt, at, 3.6).rgb) * uLight.z * (0.12 + 0.2 * wave + 0.5 * top) * (1.0 - 0.8 * hot);
  // Two inks on the same spot make white: most of it goes and the light stays, so the print is vivid instead of pale.
  float bright = max(near.r, max(near.g, near.b));
  near -= min(near.r, min(near.g, near.b)) * 0.6;
  near *= bright / max(0.02, max(near.r, max(near.g, near.b)));
  near = max(vec3(0.0), mix(vec3(dot(near, vec3(0.3, 0.5, 0.2))), near, uTime.z));
  // The faintest paint is a veil, not a print: between two strokes there is black.
  near *= smoothstep(0.03, 0.24, max(near.r, max(near.g, near.b)));
  vec2 back = uFar.xy + vUV * uFar.zw;
  // The far band is too dim for its own current: it drifts whole.
  vec3 far = print(texture(uArt, clamp(vec2(1.0 - back.x, back.y), 0.001, 0.999)).rgb);
  far *= smoothstep(0.08, 0.4, max(far.r, max(far.g, far.b)));
  vec3 sky = near * uLight.x + (far * 0.45 + uInks[2].rgb * dot(far, vec3(0.3))) * uLight.y;
  finalColor = vec4(sky / max(1.0, max(sky.r, max(sky.g, sky.b)) * 1.06), 0.0); // too bright to show: it keeps its hue
}`,Se=2.5,H=class{flow;inside;static program=()=>I(`sky-ink`,V);quad;inks=null;constructor(e,t,n){this.flow=t,this.inside=n,this.quad=new L(`sky-ink`,V,{uNear:1,uFar:1,uInks:4,uLight:1,uTime:1},{uArt:e.source,uNoise:F()}),this.quad.mesh.blendMode=`add`}update(e,t,n,r,i,a,o,s,c,l){this.quad.mesh.scale.set(n,r);let u=e.width/2;this.quad.set(`uNear`,.5-e.x/e.width,.5-e.y/u,n/e.width,r/u);let[d,f]=[n/e.width*.72,r/u*.72];this.quad.set(`uFar`,(1-d)/2+.02*Math.sin(t.x/5200),(1-f)/2+.03*Math.sin(t.y/5e3),d,f),this.quad.set(`uLight`,a,a*.42,this.inside);let p=i.flatMap(e=>[e>>16&255,e>>8&255,e&255]).map(e=>e/255),m=1-Math.exp(-3*l/Se),h=this.inks??=p;for(let e=0;e<4;e++){for(let t=e*3;t<e*3+3;t++)h[t]=h[t]+(p[t]-h[t])*m;this.quad.set(`uInks`,h[e*3],h[e*3+1],h[e*3+2],1,e)}this.quad.set(`uTime`,c,+!!s,o,this.flow)}},U=u(E.world),W=(e,t=U)=>({...t.zone,...t.zones[e]}),G=(e,t=U)=>t.zones[e]?.inks??t.sky.inks;function Ce(e,t){let[n,r]=e.gust,i=t*Math.PI*2/r,a=1+n*(.7*Math.sin(i)+.3*Math.sin(i*2.3+1));return{x:e.flow[0]*a,y:e.flow[1]*a}}var we=(e,t=U)=>t.quality[e],K={rings:O,lava:k,tide:A},q={haven:[`rings`,.82,.27,.85,0],rust:[`lava`,.12,.68,.87,-.35],ember:[`lava`,.9,.69,1.12,-1.4],frost:[`tide`,.15,.16,.7,.6],storm:[`rings`,.18,.78,.82,.97],plasma:[`lava`,.82,.11,.62,-.9],void:[`rings`,.91,.42,.29,-.5],gold:[`lava`,.18,.12,.76,1.6],iron:[`rings`,.82,.84,.64,1.3],reef:[`tide`,.88,.22,.83,-.35],prism:[`rings`,.19,.34,.93,.35],graveyard:[`tide`,.18,.85,.58,2.4],maw:[`lava`,.12,.42,.98,-.8],sanctum:[`tide`,.83,.73,.73,1.3],veil:[`rings`,.18,.16,.6,-.77]};function J(e,t,n,r){let[i,a,o,s,c]=q[e]??q.haven,l=Math.min(r,n*.65);return{kind:i,tilt:c,span:l*s,x:n*a-Math.sin((t.x-1e3)/2600)*l*.115,y:r*o-Math.sin((t.y-1e3)/2150)*l*.18}}function Y(e,t,n,r=2.5){return e+(t-e)*(1-Math.exp(-3*Math.min(.075,Math.max(0,n))/r))}var X={x:.057,y:.068};function Te(e,t,n){return{x:t*(.5-X.x*Math.sin(e.x/1800)),y:n*(.5-X.y*Math.sin(e.y/1700)),width:Math.max(t*(1+2*X.x),2*n*(1+2*X.y))*1.01}}var Ee=class{pending=``;age=0;active=``;update(e,t){return this.active||=e,e===this.active?(this.pending=``,this.age=0):e===this.pending?(this.age+=Math.min(.075,Math.max(0,t)),this.age>=.65&&(this.active=e,this.pending=``,this.age=0)):(this.pending=e,this.age=0),this.active}},De=.38,Oe=.5,Z=e=>Math.min(1,Math.max(0,((e>>16&255)-(e&255))/255*1.5));function Q(e,t,n){let r=1-t;return[(1-(1-e.fight)*r)*(1-Oe*n*r),e.vivid+r*De*(1-n)]}var ke=.007,Ae=.3;function je(e,t){let n=e+t*ke,[r,i]=[Math.cos(n),Math.sin(n)*.34];return{x:r*.94-i*.34,y:r*.34+i*.94,front:Math.sin(n)>0}}var Me=class{mix;look;ink=new n;planets=new n({sortableChildren:!0});layers=new Map;textures=new Map;biome=new Ee;ribbons=null;inkAlpha=0;constructor(e,t){this.mix=e,this.look=t,a.load({src:D,data:{autoGenerateMipmaps:!0}}).then(e=>{this.ink.destroyed||(this.ribbons=new H(e,this.look.flow,this.look.inside),this.ink.addChild(this.ribbons.quad.mesh))}).catch(()=>{});for(let e of Object.keys(K))a.load({src:K[e],data:{autoGenerateMipmaps:!0}}).then(t=>{this.planets.destroyed||this.textures.set(e,t)}).catch(()=>{})}update(e,t,n,r,i,a){let{ribbons:o,planet:s}=this.look;if(this.ribbons){this.inkAlpha=Y(this.inkAlpha,o*W(e.biomeId).ribbon,i);let s=G(e.biomeId),[c,l]=Q({fight:this.look.ribbonFight,vivid:this.look.vivid},a.calm,Math.max(Z(s[0]),Z(s[1])));this.ribbons.update(Te(t,n,r),t,n,r,s,this.inkAlpha*c,l,a.moving,a.time,i)}let c=this.biome.update(e.biomeId,i);this.layers.has(c)||this.open(c,e);for(let[o,l]of this.layers){let{view:u,moon:d}=l,f=J(o,t,n,r),p=+(o===c);if(u.alpha=Y(u.alpha,p,i,2.8),!p&&u.alpha<.005){this.layers.delete(o),u.quad.mesh.destroy(),d?.quad.mesh.destroy();continue}o===c&&(l.colors=this.colors(e));let m=W(o),[h,g]=Q(this.look,a.calm,+(f.kind===`lava`)),_={light:s*h,vivid:g,life:m.life,flashes:+!!a.flashes,moving:a.moving,time:a.time,inside:this.look.inside*(Ae+.7*a.calm)};if(u.update(f,l.colors,_),!d||!m.moon)continue;let[v,y,b]=m.moon,x=je(b,a.moving?a.time:0),S=f.span*R[f.kind].disc[2]*v;d.alpha=u.alpha,d.update({x:f.x+x.x*S,y:f.y+x.y*S,span:f.span*y,tilt:.4},{...l.colors,tint:0xffffff},{..._,life:Math.max(.6,m.life)}),d.quad.mesh.zIndex=x.front?1:-1}}open(e,t){let{kind:n}=J(e,{x:0,y:0},1,1),[r,i]=[this.textures.get(n),this.textures.get(`lava`)];if(!r||!i)return;let a=new B(r,R[n],this.look.haze),o=W(e).moon?new B(i,R.lava,this.look.haze,!0):null;this.planets.addChild(a.quad.mesh),o&&this.planets.addChild(o.quad.mesh),this.layers.set(e,{view:a,moon:o,colors:this.colors(t)})}colors(e){return{tint:this.mix(0xffffff,e.rockCore,.65),base:this.mix(e.base,e.nebulaA,.25),air:e.rock,city:G(e.biomeId)[3]}}},$=.34,Ne=class{ink=new i;path=[];constructor(){this.ink.blendMode=`add`}reset(){this.path.length=0,this.ink.clear()}draw(e,t,n,r,i,a,o,s,c,l=1,u=1.08){let d=this.path,f=d[0];if(!o||i<.08||a>$||f&&Math.hypot(f.x-e,f.y-t)>r*7){this.reset();return}if(a<=0)return;for(let e of d)e.age+=a;for(;d.length&&d[d.length-1].age>=$;)d.pop();if(d.length>1&&d[1].age<1/75&&d.shift(),d.unshift({x:e,y:t,dx:Math.cos(n),dy:Math.sin(n),age:0}),this.ink.clear(),d.length<2)return;let p=Math.min(1,i*1.2)*Math.min(1,o);for(let e of[-1,1]){let t=e<0?s:c;this.ribbon(e,r,.27,t,.2*p,l,u),this.ribbon(e,r,.105,t,.88*p,l,u),this.ribbon(e,r,.036,0xffffff,.76*p,l,u)}}ribbon(e,t,n,r,i,a,o){let s=[];for(let r of[1,-1])for(let i=0;i<this.path.length;i++){let c=this.path[r===1?i:this.path.length-1-i],l=1-c.age/$,u=t*(e*(o-.56+.56*l)+r*n*l*l);s.push(c.x-c.dx*t*a-c.dy*u,c.y-c.dy*t*a+c.dx*u)}this.ink.poly(s,!0).fill({color:r,alpha:i})}};export{k as _,Z as a,E as b,we as c,R as d,B as f,A as g,F as h,Q as i,W as l,I as m,Me as n,U as o,L as p,Y as r,Ce as s,Ne as t,H as u,O as v,D as y};