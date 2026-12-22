import{B as e,C as t,E as n,H as r,J as i,M as a,Q as o,R as s,St as c,Tt as l,a as u,bt as d,d as f,dt as p,h as m,i as h,j as g,k as _,lt as ee,n as v,o as y,ot as b,r as x,rt as S,s as te,t as ne,u as C,wt as w,xt as T,yt as re}from"./pagina.DYq77Cbo.js";import{t as ie}from"./recursos.Ct64w5E1.js";function ae(t,n){return{viewArea:1.35,waterLevel:.23,flow:new d(.001,.006),waterSpeed:.5,ripples:.2,microRipples:.3,simCell:.004,simRate:120,surfCell:n?.0036:.003,bakeMargin:.035,spongeMargin:.12,sunElevation:e.degToRad(52),glintTarget:[-.55,.7],minEyeHeight:.75,maxDPR:2,maxPixels:n?26e5:38e5,gbufMaxPixels:n?36e5:85e5,causticCell:n?.002:.0015,seed:1337,exposure:1,debug:Number(t.get(`debug`)||0)}}var E=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,D=e=>{let t=parseInt(e.slice(1),16);return[E((t>>16&255)/255),E((t>>8&255)/255),E((t&255)/255)]};function O(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function k(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1442695041);return r=Math.imul(r^r>>>13,1274126177),(r^r>>>16)>>>0}function oe(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=(e,t)=>(k(e,t,n)&16777215)/16777215,c=a*a*(3-2*a),l=o*o*(3-2*o),u=s(r,i),d=s(r+1,i),f=s(r,i+1),p=s(r+1,i+1);return u+(d-u)*c+(f-u)*l+(u-d-f+p)*c*l}var A=(e,t,n)=>e+(t-e)*n,j=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},M=(e,t)=>j(.3,.7,.6*oe(e*1.5,t*1.5,11)+.4*oe(e*3.7,t*3.7,23)),N=[{w:15,type:0,c:[`#8c8882`,`#3a3836`,`#cfcac0`]},{w:6,type:0,c:[`#a08277`,`#3c3532`,`#d9cfc2`]},{w:13,type:1,c:[`#4a4c4e`,`#323335`,`#a9a49a`]},{w:6,type:1,c:[`#5d646b`,`#474c52`,`#9ea5aa`]},{w:7,type:1,c:[`#6b6762`,`#57534f`,`#9a958d`]},{w:9,type:2,c:[`#d2cabb`,`#ad8a5c`,`#ebe6dc`]},{w:9,type:3,c:[`#8a5a43`,`#6a4232`,`#b08a6c`]},{w:7,type:3,c:[`#a08a66`,`#7f6b4c`,`#c4b08e`]},{w:10,type:4,c:[`#4a4c4d`,`#36393a`,`#e2dfd8`]},{w:6,type:5,c:[`#5e6657`,`#434b3f`,`#99a08b`]},{w:8,type:6,c:[`#827f7a`,`#45423f`,`#c6c0b5`]},{w:9,type:7,c:[`#76624f`,`#57473a`,`#9e8875`]}].map(e=>({...e,lin:[D(e.c[0]),D(e.c[1]),D(e.c[2])]})),P=N.reduce((e,t)=>e+t.w,0);function F(e){let t=0;for(let n of N)if(t+=n.w/P,e<=t)return n;return N[N.length-1]}function I(e,t,n,r){let i=1+r()**1.5*.75,a=n*Math.sqrt(i),o=n/Math.sqrt(i),s=F(r()),c=A(.8,1.18,r()),l=[A(.95,1.05,r()),A(.96,1.04,r()),A(.94,1.06,r())],u=e=>[Math.min(1,e[0]*c*l[0]),Math.min(1,e[1]*c*l[1]),Math.min(1,e[2]*c*l[2])],d=[u(s.lin[0]),u(s.lin[1]),u(s.lin[2])];return{x:e,y:t,r:n,rot:r()*Math.PI*2,seed:r()*10,a,b:o,H:o*A(.55,1,r()),bury:A(.12,.4,r()),sp:A(1.9,2.6,r()),flat:A(1.6,2.3,r()),amp:A(.02,.08,r()),type:s.type,texScale:A(.8,1.3,r()),biofilm:r()<.65?A(.1,.5,r()):0,bump:A(.03,.08,r()),c1:d[0],c2:d[1],c3:d[2]}}function se(e,t,n){let r=.2,i=.1,a=[],o=new Map,s=(e,t,n,r)=>{let a=Math.floor(e/i),s=Math.floor(t/i),c=Math.ceil((n+.1)/i);for(let i=s-c;i<=s+c;i++)for(let s=a-c;s<=a+c;s++){let a=o.get(s+`,`+i);if(a)for(let i of a){let a=e-i.x,o=t-i.y,s=(n+i.r)*r;if(a*a+o*o<s*s)return!0}}return!1},c=e=>{let t=Math.floor(e.x/i)+`,`+Math.floor(e.y/i),n=o.get(t);n||(n=[],o.set(t,n)),n.push(e),a.push(e)},l=Math.floor(-e/r),u=Math.floor(e/r),d=Math.floor(-t/r),f=Math.floor(t/r);return[{rMin:.045,rMax:.095,n:(e,t)=>+(t()<e*.55)+ +(t()<e*.15),k:.92},{rMin:.018,rMax:.045,n:(e,t)=>Math.floor(e*7*t()+e*1.5+t()),k:.8},{rMin:.007,rMax:.018,n:(e,t)=>Math.floor(e*16*t()+e*4+t()*2),k:.75}].forEach((e,t)=>{for(let i=d;i<=f;i++)for(let a=l;a<=u;a++){let o=O(k(a,i,n+t*101)),l=.1+.9*M((a+.5)*r,(i+.5)*r),u=e.n(l,o);for(let t=0;t<u;t++)for(let t=0;t<6;t++){let t=(a+o())*r,n=(i+o())*r;if(o()>.35+.65*M(t,n))continue;let l=A(e.rMin,e.rMax,o()**1.6);if(!s(t,n,l,e.k)){c(I(t,n,l,o));break}}}}),a}function ce(e){let t=new a;t.setAttribute(`position`,new n([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let r=e.length,i=new Float32Array(r*4),o=new Float32Array(r*4),s=new Float32Array(r*4),c=new Float32Array(r*4),l=new Float32Array(r*3),u=new Float32Array(r*3),d=new Float32Array(r*3);return e.forEach((e,t)=>{i.set([e.x,e.y,e.rot,e.seed],t*4),o.set([e.a,e.b,e.H,e.bury],t*4),s.set([e.sp,e.flat,e.amp,e.type],t*4),c.set([e.texScale,e.biofilm,e.bump,0],t*4),l.set(e.c1,t*3),u.set(e.c2,t*3),d.set(e.c3,t*3)}),t.setAttribute(`iA`,new g(i,4)),t.setAttribute(`iB`,new g(o,4)),t.setAttribute(`iC`,new g(s,4)),t.setAttribute(`iD`,new g(c,4)),t.setAttribute(`iCol1`,new g(l,3)),t.setAttribute(`iCol2`,new g(u,3)),t.setAttribute(`iCol3`,new g(d,3)),t.instanceCount=r,t}var le=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,L=`
  #define PI 3.14159265359
  float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
  vec3 hash32(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }
  float hash13(vec3 p3) { p3 = fract(p3 * .1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
  vec3 hash33(vec3 p3) { p3 = fract(p3 * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
  vec3 hash31(float p) { vec3 p3 = fract(vec3(p) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }

  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 10.0) * x); }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }

  // Simplex 2D (Ashima Arts / Stefan Gustavson, licencia MIT)
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Simplex 3D (Ashima Arts / Stefan Gustavson, licencia MIT)
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = 1.79284291400159 - 0.85373472095314 * vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  // Ruido de gradiente 3D con derivadas analíticas (x = valor, yzw = gradiente). Inigo Quilez.
  vec4 noised(vec3 x) {
    vec3 i = floor(x);
    vec3 w = fract(x);
    vec3 u = w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
    vec3 du = 30.0 * w * w * (w * (w - 2.0) + 1.0);
    vec3 ga = hash33(i + vec3(0.0, 0.0, 0.0)) * 2.0 - 1.0;
    vec3 gb = hash33(i + vec3(1.0, 0.0, 0.0)) * 2.0 - 1.0;
    vec3 gc = hash33(i + vec3(0.0, 1.0, 0.0)) * 2.0 - 1.0;
    vec3 gd = hash33(i + vec3(1.0, 1.0, 0.0)) * 2.0 - 1.0;
    vec3 ge = hash33(i + vec3(0.0, 0.0, 1.0)) * 2.0 - 1.0;
    vec3 gf = hash33(i + vec3(1.0, 0.0, 1.0)) * 2.0 - 1.0;
    vec3 gg = hash33(i + vec3(0.0, 1.0, 1.0)) * 2.0 - 1.0;
    vec3 gh = hash33(i + vec3(1.0, 1.0, 1.0)) * 2.0 - 1.0;
    float va = dot(ga, w - vec3(0.0, 0.0, 0.0));
    float vb = dot(gb, w - vec3(1.0, 0.0, 0.0));
    float vc = dot(gc, w - vec3(0.0, 1.0, 0.0));
    float vd = dot(gd, w - vec3(1.0, 1.0, 0.0));
    float ve = dot(ge, w - vec3(0.0, 0.0, 1.0));
    float vf = dot(gf, w - vec3(1.0, 0.0, 1.0));
    float vg = dot(gg, w - vec3(0.0, 1.0, 1.0));
    float vh = dot(gh, w - vec3(1.0, 1.0, 1.0));
    return vec4(
      va + u.x * (vb - va) + u.y * (vc - va) + u.z * (ve - va) + u.x * u.y * (va - vb - vc + vd) + u.y * u.z * (va - vc - ve + vg) + u.z * u.x * (va - vb - ve + vf) + (-va + vb + vc - vd + ve - vf - vg + vh) * u.x * u.y * u.z,
      ga + u.x * (gb - ga) + u.y * (gc - ga) + u.z * (ge - ga) + u.x * u.y * (ga - gb - gc + gd) + u.y * u.z * (ga - gc - ge + gg) + u.z * u.x * (ga - gb - ge + gf) + (-ga + gb + gc - gd + ge - gf - gg + gh) * u.x * u.y * u.z +
      du * (vec3(vb, vc, ve) - va + u.yzx * vec3(va - vb - vc + vd, va - vc - ve + vg, va - vb - ve + vf) + u.zxy * vec3(va - vb - ve + vf, va - vb - vc + vd, va - vc - ve + vg) + u.yzx * u.zxy * (-va + vb + vc - vd + ve - vf - vg + vh))
    );
  }

  // Celular 3D: (distancia al punto más cercano, id aleatorio de la celda)
  vec2 worley3(vec3 p) {
    vec3 ip = floor(p), fp = fract(p);
    float d1 = 9.0, id = 0.0;
    for (int k = -1; k <= 1; k++)
    for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
      vec3 g = vec3(float(i), float(j), float(k));
      vec3 r = g + hash33(ip + g) - fp;
      float d = dot(r, r);
      if (d < d1) { d1 = d; id = hash13(ip + g + 7.31); }
    }
    return vec2(sqrt(d1), id);
  }
`,R=`
  float depthFromZ(float z) { return clamp(0.5 - z * 2.0, 0.0, 1.0); }

  // Forma general del fondo (suaves hondonadas + ligera pendiente lateral)
  float sandBase(vec2 p) {
    float n = snoise(p * 0.85 + vec2(3.1, 7.7)) * 0.65 + snoise(p * 2.2 + vec2(-1.3, 2.9)) * 0.35;
    return 0.011 * n - 0.016 * clamp(p.y, -1.2, 1.2);
  }

  // Rizaduras de corriente (asimétricas, perpendiculares al flujo +x)
  float sandRipple(vec2 p, out float trough) {
    vec2 w = p;
    w.x += snoise(p * vec2(2.2, 3.4) + 11.0) * 0.022 + snoise(p * 7.0 - 4.0) * 0.006;
    float ph = w.x / 0.095 + snoise(vec2(p.y * 2.6, p.x * 0.7) + 2.0) * 0.55;
    float f = fract(ph);
    float prof = smoothstep(0.0, 0.74, f) - smoothstep(0.76, 1.0, f);
    float amp = smoothstep(-0.35, 0.45, snoise(p * 1.25 + vec2(5.0, -2.0)));
    trough = (1.0 - prof) * amp;
    return (prof - 0.5) * 0.0085 * amp;
  }

  vec3 gravelColor(float t) {
    vec3 c = vec3(0.30, 0.29, 0.27);
    c = mix(c, vec3(0.07, 0.07, 0.075), step(0.32, t));
    c = mix(c, vec3(0.60, 0.56, 0.48), step(0.55, t));
    c = mix(c, vec3(0.34, 0.16, 0.09), step(0.72, t));
    c = mix(c, vec3(0.44, 0.35, 0.21), step(0.85, t));
    c = mix(c, vec3(0.17, 0.20, 0.15), step(0.94, t));
    return c * (0.8 + 0.4 * fract(t * 13.7));
  }

  // Grava fina incrustada en la arena (2–6 mm)
  float gravel(vec2 p, float density, out vec3 col, out float mask) {
    const float CS = 0.012;
    vec2 pc = p / CS;
    vec2 ip = floor(pc);
    vec2 fp = pc - ip;
    float best = 0.0;
    col = vec3(0.0);
    mask = 0.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 id = ip + g;
        vec3 r = hash32(id);
        if (r.z > density) continue;
        vec2 c = g + 0.15 + 0.7 * hash22(id + 19.19) - fp;
        float ang = r.y * 6.2832;
        vec2 cs = vec2(cos(ang), sin(ang));
        vec2 q = vec2(dot(c, cs), dot(c, vec2(-cs.y, cs.x)));
        q.y *= 1.15 + 0.6 * fract(r.x * 7.13);
        float rad = 0.16 + 0.26 * r.x;
        float d = length(q) / rad;
        if (d < 1.0) {
          float hh = rad * CS * 0.6 * sqrt(1.0 - d * d);
          if (hh > best) {
            best = hh;
            col = gravelColor(fract(r.x * 31.7 + r.y * 7.3));
            mask = 1.0 - smoothstep(0.8, 1.0, d);
          }
        }
      }
    }
    return best;
  }

  vec3 sandAlbedo(vec2 p, float trough) {
    vec3 base = vec3(0.56, 0.42, 0.22);
    vec3 dark = vec3(0.40, 0.31, 0.19);
    float n1 = snoise(p * 3.0 + 1.7) * 0.6 + snoise(p * 9.0 - 3.3) * 0.4;
    vec3 col = mix(base, dark, smoothstep(-0.6, 0.9, n1) * 0.6);
    col *= 0.9 + 0.1 * snoise(p * 650.0) + 0.06 * snoise(p * 1500.0 + 7.0);
    col = mix(col, vec3(0.07, 0.06, 0.05), smoothstep(0.62, 0.85, snoise(p * 1100.0 + 13.0)) * 0.55);
    col = mix(col, vec3(0.80, 0.76, 0.66), smoothstep(0.70, 0.90, snoise(p * 900.0 - 21.0)) * 0.5);
    col = mix(col, vec3(0.45, 0.20, 0.10), smoothstep(0.75, 0.92, snoise(p * 800.0 + 41.0)) * 0.4);
    col *= 1.0 - 0.18 * trough;
    float silt = smoothstep(0.35, 0.95, snoise(p * 2.1 + vec2(-7.0, 3.0)) * 0.7 + snoise(p * 6.0) * 0.3);
    col = mix(col, vec3(0.20, 0.19, 0.11), silt * 0.35);
    return col;
  }
`,ue=`
  uniform float uMode;
  uniform vec2 uBakeHalf;
  uniform float uPix;
  varying vec2 vUv;
  ${L}
  ${R}
  float sandHeight(vec2 p, out vec3 gcol, out float gmask, out float trough) {
    float h = sandBase(p) + sandRipple(p, trough);
    h += 0.00028 * snoise(p * 240.0) + 0.00012 * snoise(p * 700.0);
    float dens = 0.04 + 0.42 * smoothstep(-0.1, 0.8, snoise(p * 1.6 + 9.0));
    h += gravel(p, dens, gcol, gmask);
    return h;
  }
  void main() {
    vec2 p = (vUv - 0.5) * 2.0 * uBakeHalf;
    vec3 gcol; float gmask; float trough;
    float h = sandHeight(p, gcol, gmask, trough);
    if (uMode > 0.5) {
      vec3 c_; float m_; float t_;
      float e = uPix;
      float hx = sandHeight(p + vec2(e, 0.0), c_, m_, t_) - sandHeight(p - vec2(e, 0.0), c_, m_, t_);
      float hy = sandHeight(p + vec2(0.0, e), c_, m_, t_) - sandHeight(p - vec2(0.0, e), c_, m_, t_);
      vec3 n = normalize(vec3(-hx, -hy, 2.0 * e));
      gl_FragColor = vec4(n.xy, h, 1.0);
    } else {
      vec3 alb = mix(sandAlbedo(p, trough), gcol, gmask);
      gl_FragColor = vec4(alb, 1.0);
    }
    gl_FragDepth = depthFromZ(h);
  }
`,de=`
  attribute vec4 iA;   // x, y, rotación, semilla
  attribute vec4 iB;   // semieje a, semieje b, altura, fracción enterrada
  attribute vec4 iC;   // superelipse, perfil, irregularidad, tipo de roca
  attribute vec4 iD;   // escala textura, biofilm, abollado, -
  attribute vec3 iCol1;
  attribute vec3 iCol2;
  attribute vec3 iCol3;
  uniform vec2 uBakeHalf;
  varying vec2 vQ;
  varying vec4 vA;
  varying vec4 vB;
  varying vec4 vC;
  varying vec4 vD;
  varying vec3 vCol1;
  varying vec3 vCol2;
  varying vec3 vCol3;
  varying float vBaseZ;
  ${L}
  ${R}
  void main() {
    vec2 q = position.xy * (1.0 + iC.z) * 1.03;
    vec2 lw = q * iB.xy;
    float c = cos(iA.z), s = sin(iA.z);
    vec2 w = vec2(c * lw.x - s * lw.y, s * lw.x + c * lw.y) + iA.xy;
    vQ = q; vA = iA; vB = iB; vC = iC; vD = iD;
    vCol1 = iCol1; vCol2 = iCol2; vCol3 = iCol3;
    vBaseZ = sandBase(iA.xy) - iB.w * iB.z;
    gl_Position = vec4(w / uBakeHalf, 0.0, 1.0);
  }
`,fe=`
  uniform float uMode;
  uniform float uPix;
  varying vec2 vQ;
  varying vec4 vA;
  varying vec4 vB;
  varying vec4 vC;
  varying vec4 vD;
  varying vec3 vCol1;
  varying vec3 vCol2;
  varying vec3 vCol3;
  varying float vBaseZ;
  ${L}
  ${R}

  // Altura de la piedra sobre su base (m). Negativo = fuera del contorno.
  float stoneH(vec2 q) {
    float sd = vA.w;
    float ang = atan(q.y, q.x + 1e-7);
    float m = 1.0 + vC.z * (0.62 * sin(2.0 * ang + sd * 6.1) + 0.32 * sin(3.0 * ang + sd * 12.7) + 0.06 * sin(5.0 * ang + sd * 3.3));
    float p = vC.x;
    float r = pow(pow(abs(q.x), p) + pow(abs(q.y), p), 1.0 / p) / m;
    if (r >= 1.0) return -1.0;
    float fl = vC.y;
    float prof = pow(max(1.0 - pow(r, fl), 0.0), 1.0 / fl);
    vec2 qm = q * vB.xy;
    float bump = 1.0 + vD.z * snoise(vec3(qm * 14.0, sd * 17.0));
    return vB.z * prof * bump + 0.0001 * snoise(vec3(qm * 520.0, sd * 3.0)) * prof;
  }

  // Texturas minerales sólidas (3D) para cada tipo de roca
  vec3 rockAlbedo(vec3 p, float type, vec3 c1, vec3 c2, vec3 c3, float seed) {
    vec3 sp = p + seed * 7.31;
    float n1 = snoise(sp * 16.0);
    float n2 = snoise(sp * 42.0 + 3.1);
    float n3 = snoise(sp * 120.0 - 1.7);
    float n4 = snoise(sp * 450.0 + 5.3);
    vec3 col = c1;
    if (type < 0.5) {            // granito: cristales entrelazados
      vec2 w = worley3(sp * 380.0);
      float id = w.y;
      vec3 cr = c1 * (0.88 + 0.24 * fract(id * 3.71));
      if (id < 0.12) cr = mix(c1, c2, 0.8);
      else if (id < 0.30) cr = mix(c1, c3, 0.65);
      col = mix(c1 * (0.95 + 0.1 * n2), cr, 0.75);
      col *= 0.93 + 0.09 * n1 + 0.04 * n4;
    } else if (type < 1.5) {     // grano fino oscuro: basalto / pizarra
      col = mix(c1, c2, smoothstep(-0.6, 0.8, 0.6 * n1 + 0.4 * n2));
      col *= 0.93 + 0.05 * n3 + 0.05 * n4;
      col = mix(col, c3, smoothstep(0.74, 0.88, snoise(sp * 650.0)) * 0.45);
    } else if (type < 2.5) {     // cuarcita clara con manchas de óxido
      float stain = smoothstep(0.05, 0.9, 0.65 * n1 + 0.35 * n2);
      col = mix(c1, c2, stain * 0.65);
      col = mix(col, c3, smoothstep(0.5, 0.95, n3) * 0.35);
      col *= 0.96 + 0.04 * n4;
    } else if (type < 3.5) {     // arenisca: grano + laminación
      vec3 dir = normalize(vec3(0.3, 1.0, 0.4) + (hash31(seed * 13.7) - 0.5));
      float lam = sin(dot(sp, dir) * 170.0 + n1 * 2.6 + n2 * 0.6);
      col = mix(c1, c2, 0.5 + 0.35 * lam);
      col = mix(col, c3, smoothstep(0.45, 1.0, n2) * 0.3);
      col *= 0.9 + 0.07 * n4 + 0.05 * n3;
    } else if (type < 4.5) {     // oscura con vetas de cuarzo
      col = mix(c1, c2, smoothstep(-0.5, 0.7, n1));
      col *= 0.94 + 0.06 * n4;
      float v1 = abs(snoise(sp * 9.0 + 11.0) + 0.02 * n3);
      float v2 = abs(snoise(sp * 19.0 - 5.0));
      float vein = max(1.0 - smoothstep(0.012, 0.04, v1), (1.0 - smoothstep(0.006, 0.02, v2)) * 0.75);
      col = mix(col, c3, vein);
    } else if (type < 5.5) {     // roca verde moteada
      col = mix(c1, c2, smoothstep(-0.3, 0.6, 0.7 * n2 + 0.3 * n1));
      float vl = 1.0 - smoothstep(0.0, 0.035, abs(snoise(sp * 24.0 + 2.0)));
      col = mix(col, c3, vl * 0.45);
      col *= 0.95 + 0.05 * n4;
    } else if (type < 6.5) {     // gneis bandeado
      vec3 dir = normalize(vec3(1.0, 0.25, 0.3) + (hash31(seed * 5.3) - 0.5));
      float b = dot(sp, dir) * 115.0 + n1 * 3.2 + n2 * 0.9;
      float band = smoothstep(0.2, 0.8, 0.5 + 0.5 * sin(b));
      float band2 = smoothstep(0.86, 0.98, 0.5 + 0.5 * sin(b * 2.3 + 1.0));
      col = mix(mix(c2, c1, 0.35), c1, band);
      col = mix(col, c3, band2 * 0.6);
      col *= 0.92 + 0.16 * fract(worley3(sp * 380.0).y * 7.1);
    } else {                     // marrón moteado / conglomerado
      col = mix(c1, c2, smoothstep(-0.4, 0.6, 0.6 * n1 + 0.4 * n2));
      vec2 cw = worley3(sp * 48.0);
      float clast = (1.0 - smoothstep(0.22, 0.3, cw.x)) * step(0.55, cw.y);
      col = mix(col, mix(c3, c1 * 1.25, fract(cw.y * 9.0)), clast * 0.7);
      col *= 0.93 + 0.07 * n4;
    }
    return max(col, vec3(0.0));
  }

  void main() {
    float h = stoneH(vQ);
    if (h < 0.0) discard;
    float z = vBaseZ + h;
    // normal por diferencias finitas en espacio mundo
    float e = uPix;
    float c = cos(vA.z), s = sin(vA.z);
    vec2 ex = vec2(c, -s) * e / vB.xy;
    vec2 ey = vec2(s, c) * e / vB.xy;
    float hx = max(stoneH(vQ + ex), 0.0) - max(stoneH(vQ - ex), 0.0);
    float hy = max(stoneH(vQ + ey), 0.0) - max(stoneH(vQ - ey), 0.0);
    vec3 n = normalize(vec3(-hx, -hy, 2.0 * e));
    if (uMode > 0.5) {
      gl_FragColor = vec4(n.xy, z, 1.0);
    } else {
      vec3 lp = vec3(vQ * vB.xy, h) * vD.x;
      vec3 alb = rockAlbedo(lp, vC.w, vCol1, vCol2, vCol3, vA.w);
      // película de algas/biofilm sobre las caras superiores
      float bf = vD.y * smoothstep(0.35, 0.95, n.z) * (0.55 + 0.45 * snoise(vec3(lp.xy * 30.0, vA.w * 5.0)));
      alb = mix(alb, vec3(0.13, 0.12, 0.06), clamp(bf, 0.0, 0.7));
      gl_FragColor = vec4(alb, 1.0);
    }
    gl_FragDepth = depthFromZ(z);
  }
`,pe=`
  uniform sampler2D uG1;
  uniform vec2 uBakeHalf;
  uniform vec3 uSunUp;   // dirección hacia el sol dentro del agua
  varying vec2 vUv;
  ${L}
  float hAt(vec2 w) { return texture2D(uG1, w / (2.0 * uBakeHalf) + 0.5).b; }
  void main() {
    vec4 g = texture2D(uG1, vUv);
    vec3 N = vec3(g.xy, sqrt(max(1.0 - dot(g.xy, g.xy), 0.0)));
    float h0 = g.b;
    vec2 w = (vUv - 0.5) * 2.0 * uBakeHalf;
    vec2 sd = normalize(uSunUp.xy);
    float tanE = uSunUp.z / length(uSunUp.xy);
    float sh = 1.0;
    for (int i = 0; i < 40; i++) {
      float t = 0.0008 + 0.08 * pow((float(i) + 0.5) / 40.0, 1.7);
      float hs = hAt(w + sd * t);
      float ray = h0 + 0.0004 + t * tanE;
      sh = min(sh, smoothstep(-0.06, 0.06, (ray - hs) / t));
    }
    float jit = hash12(gl_FragCoord.xy);
    float occ = 0.0;
    for (int i = 0; i < 24; i++) {
      float fi = float(i) + 0.5;
      float r = 0.003 + 0.055 * pow(fi / 24.0, 1.8);
      float a = fi * 2.39996323 + jit * 6.2831853;
      float dh = hAt(w + vec2(cos(a), sin(a)) * r) - h0;
      occ += max(dh, 0.0) / sqrt(dh * dh + r * r);
    }
    float ao = clamp(1.0 - occ / 24.0 * 2.0, 0.0, 1.0);
    float ndl = max(dot(N, uSunUp), 0.0);
    gl_FragColor = vec4(ndl * sh, ao * (0.6 + 0.4 * N.z), sh, 1.0);
  }
`,me=`
  #define PI 3.14159265359
  varying vec2 vUv;
  float h1(float n) { return fract(sin(n * 127.1 + 0.37) * 43758.5453); }
  void main() {
    vec2 g = vec2(0.0);
    for (int i = 0; i < 48; i++) {
      float fi = float(i);
      float ang = h1(fi + 0.5) * 2.0 * PI;
      float mag = mix(5.0, 17.0, pow(h1(fi + 17.3), 0.8));
      vec2 k = floor(vec2(cos(ang), sin(ang)) * mag + 0.5);
      if (dot(k, k) < 9.0) k = vec2(5.0, 2.0);
      float arg = 2.0 * PI * dot(k, vUv) + h1(fi + 41.7) * 2.0 * PI;
      g += cos(arg) * k / length(k);
    }
    gl_FragColor = vec4(g / sqrt(48.0 * 0.5), 0.0, 1.0);
  }
`,he=`
  uniform sampler2D uG0;
  uniform sampler2D uG1;
  varying vec2 vUv;
  void main() { gl_FragColor = vec4(texture2D(uG0, vUv).rgb, texture2D(uG1, vUv).b); }
`,ge=`
  #define PI 3.14159265359
  uniform sampler2D uState;
  uniform vec2 uTexel;
  uniform vec2 uSimHalf;
  uniform vec2 uViewHalf;
  uniform vec2 uFlowOffset;
  uniform vec4 uDrops[24];
  uniform int uDropCount;
  varying vec2 vUv;
  void main() {
    vec4 s = texture2D(uState, vUv);
    vec2 tx = vec2(uTexel.x, 0.0), ty = vec2(0.0, uTexel.y);
    float n = texture2D(uState, vUv + ty).r;
    float so = texture2D(uState, vUv - ty).r;
    float e = texture2D(uState, vUv + tx).r;
    float w = texture2D(uState, vUv - tx).r;
    float ne = texture2D(uState, vUv + tx + ty).r;
    float nw = texture2D(uState, vUv - tx + ty).r;
    float se = texture2D(uState, vUv + tx - ty).r;
    float sw = texture2D(uState, vUv - tx - ty).r;
    // Laplaciano isótropo de 9 puntos -> ondas circulares
    float lap = (4.0 * (n + so + e + w) + (ne + nw + se + sw) - 20.0 * s.r) / 6.0;
    float vel = (s.g + 0.3 * lap) * 0.998;  // c ≈ 0,55 celdas/paso ≈ 0,26 m/s
    float h = s.r + vel;
    // gotas / dedo
    for (int i = 0; i < 24; i++) {
      if (i >= uDropCount) break;
      vec4 d = uDrops[i];
      vec2 dv = vUv - d.xy;
      dv -= floor(dv + 0.5);
      float r = length(dv * 2.0 * uSimHalf) / d.z;
      if (r < 1.0) h += d.w * (0.5 + 0.5 * cos(PI * r));
    }
    // zona esponja fuera de pantalla: absorbe las ondas en lugar de rebotarlas
    vec2 wp = vUv * 2.0 * uSimHalf - uSimHalf + uFlowOffset;
    wp = mod(wp + uSimHalf, 2.0 * uSimHalf) - uSimHalf;
    vec2 ex = max(abs(wp) - uViewHalf, 0.0) / (uSimHalf - uViewHalf);
    float sp = clamp(max(ex.x, ex.y), 0.0, 1.0);
    float damp = 1.0 - 0.14 * sp * sp;
    h = clamp(h * damp, -25.0, 25.0);
    vel *= damp;
    gl_FragColor = vec4(h, vel, 0.0, 1.0);
  }
`,_e=`
  uniform sampler2D uSim;
  uniform vec2 uSimHalf;
  uniform vec2 uSimTexel;
  uniform vec2 uFlowOffset;
  uniform vec2 uBakeHalf;
  uniform vec2 uFlow;
  uniform float uTime;
  uniform float uRipples;
  varying vec2 vUv;
  ${L}

  // Oleaje procedural: trenes de onda + ruido que evoluciona, arrastrados por la corriente
  vec3 flowWaves(vec2 p) {
    float t = uTime;
    vec2 pa = p - uFlow * t;
    vec3 acc = vec3(0.0);
    // mar de fondo: pocas ondas largas y suaves (bamboleo lento del fondo)
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      vec3 r = hash31(fi * 17.13 + 3.7);
      float ang = (r.x - 0.5) * 2.2;
      vec2 dir = vec2(cos(ang), sin(ang));
      float lambda = mix(0.09, 0.25, r.y);
      float k = 2.0 * PI / lambda;
      float steep = mix(0.01, 0.018, r.z);
      float om = sqrt(9.81 * k) * 0.35;
      float ph = k * dot(dir, pa) - om * t + r.x * 37.0;
      acc += vec3(steep / k * sin(ph), dir * (steep * cos(ph)));
    }
    // campo aleatorio de rizos (3–8 cm): muchas ondas de amplitud parecida en direcciones
    // dispersas. Su curvatura enfoca el sol justo por encima del fondo -> red de cáusticas
    // de líneas finas (con más pendiente el fondo queda "pasado de foco" y salen manchas).
    for (int i = 0; i < 20; i++) {
      float fi = float(i);
      vec3 r = hash31(fi * 7.31 + 101.7);
      vec3 r2 = hash31(fi * 3.17 + 57.3);
      float ang = (r.x - 0.5) * 3.6 + step(0.82, r2.z) * PI;
      vec2 dir = vec2(cos(ang), sin(ang));
      float lambda = mix(0.03, 0.08, pow(r.y, 1.2));
      float k = 2.0 * PI / lambda;
      float steep = mix(0.017, 0.027, r.z) * uRipples;
      float om = sqrt(9.81 * k + 7.28e-5 * k * k * k) * 0.4;
      float ph = k * dot(dir, pa) - om * t + r2.y * 53.0;
      acc += vec3(steep / k * sin(ph), dir * (steep * cos(ph)));
    }
    // modulación orgánica (ruido que evoluciona y deriva)
    vec4 n1 = noised(vec3((p - uFlow * t * 0.9) * 13.0, t * 0.32));
    acc += vec3(n1.x, n1.yz * 13.0) * (0.0012 * uRipples);
    float patchy = 0.64 + 0.32 * snoise(p * 1.5 - uFlow * t * 0.6 + vec2(0.0, t * 0.02));
    return acc * patchy;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0 * uBakeHalf;
    vec2 su = (p - uFlowOffset + uSimHalf) / (2.0 * uSimHalf);
    float h = texture2D(uSim, su).r;
    float hx = texture2D(uSim, su + vec2(uSimTexel.x, 0.0)).r - texture2D(uSim, su - vec2(uSimTexel.x, 0.0)).r;
    float hy = texture2D(uSim, su + vec2(0.0, uSimTexel.y)).r - texture2D(uSim, su - vec2(0.0, uSimTexel.y)).r;
    vec2 cell = 2.0 * uSimHalf * uSimTexel;
    vec3 sim = vec3(h, hx / (2.0 * cell.x), hy / (2.0 * cell.y)) * 0.001;
    vec3 s = sim + flowWaves(p);
    // intensidad local de los micro-rizos (zonas rizadas por la brisa y zonas lisas)
    float micro = 0.4 + 0.6 * smoothstep(-0.4, 0.7, snoise(p * 2.6 + vec2(uTime * 0.05, -uTime * 0.03)));
    gl_FragColor = vec4(s, micro);
  }
`,ve=`
  uniform sampler2D uSurf;
  uniform sampler2D uBedA;
  uniform vec2 uBakeHalf;
  uniform vec3 uSunDir;   // hacia el sol (aire)
  uniform vec3 uSunW;     // rayo refractado con agua plana (hacia abajo)
  uniform float uWaterLevel;
  uniform vec2 uSurfSize;
  varying vec2 vOld;
  varying vec2 vNew;
  vec2 toBake(vec2 w) { return w / (2.0 * uBakeHalf) + 0.5; }
  // Muestreo B-spline cúbico (4 lecturas bilineales): curvatura continua -> sin "cuentas"
  // en las líneas de cáustica por culpa de la rejilla de la textura.
  vec4 cubicW(float v) {
    vec4 n = vec4(1.0, 2.0, 3.0, 4.0) - v;
    vec4 s = n * n * n;
    float x = s.x, y = s.y - 4.0 * s.x, z = s.z - 4.0 * s.y + 6.0 * s.x;
    return vec4(x, y, z, 6.0 - x - y - z) * (1.0 / 6.0);
  }
  vec4 textureBicubic(sampler2D tex, vec2 uv, vec2 size) {
    uv = uv * size - 0.5;
    vec2 f = fract(uv);
    uv -= f;
    vec4 xc = cubicW(f.x), yc = cubicW(f.y);
    vec4 c = uv.xxyy + vec2(-0.5, 1.5).xyxy;
    vec4 s = vec4(xc.xz + xc.yw, yc.xz + yc.yw);
    vec4 o = (c + vec4(xc.yw, yc.yw) / s) / size.xxyy;
    vec4 s0 = texture2D(tex, o.xz), s1 = texture2D(tex, o.yz);
    vec4 s2 = texture2D(tex, o.xw), s3 = texture2D(tex, o.yw);
    float sx = s.x / (s.x + s.y), sy = s.z / (s.z + s.w);
    return mix(mix(s3, s2, sx), mix(s1, s0, sx), sy);
  }
  void main() {
    vec2 w = position.xy;
    vec4 s = textureBicubic(uSurf, toBake(w), uSurfSize);
    vec3 n = normalize(vec3(-s.yz, 1.0));
    vec3 T = refract(-uSunDir, n, 0.75018755);
    vec2 dsl = T.xy / -T.z - uSunW.xy / -uSunW.z;
    float zs = uWaterLevel + s.x;
    float d = max(zs - texture2D(uBedA, toBake(w)).a, 0.004);
    vec2 off = dsl * d;
    d = max(zs - texture2D(uBedA, toBake(w + off)).a, 0.004);
    off = dsl * d;
    vOld = w;
    vNew = w + off;
    gl_Position = vec4(vNew / uBakeHalf, 0.0, 1.0);
  }
`,ye=`
  varying vec2 vOld;
  varying vec2 vNew;
  void main() {
    vec2 ox = dFdx(vOld), oy = dFdy(vOld);
    vec2 nx = dFdx(vNew), ny = dFdy(vNew);
    float oldA = abs(ox.x * oy.y - ox.y * oy.x);
    float newA = abs(nx.x * ny.y - nx.y * ny.x);
    float I = oldA / max(newA, 1e-14);
    gl_FragColor = vec4(min(I, 60.0), 0.0, 0.0, 1.0);
  }
`,be=`
  uniform sampler2D uSurf;
  uniform sampler2D uBedA;
  uniform sampler2D uBedL;
  uniform sampler2D uCaus;
  uniform sampler2D uDetail;
  uniform vec2 uScreenHalf;
  uniform vec2 uBakeHalf;
  uniform float uPortrait;
  uniform vec3 uEye;
  uniform vec3 uSunDir;
  uniform vec3 uSunW;
  uniform vec3 uSunCol;
  uniform vec3 uSkyAmb;
  uniform vec3 uAbsorb;
  uniform vec3 uScatter;
  uniform float uSunE;
  uniform float uAmbE;
  uniform float uWaterLevel;
  uniform float uTime;
  uniform float uWaterTime;
  uniform float uMicro;
  uniform vec2 uFlow;
  uniform float uDebug;
  uniform sampler2D uFishA;   // pez: color (premultiplicado) + cobertura
  uniform sampler2D uFishN;   // pez: normal + brillo
  uniform sampler2D uFishS;   // pez: silueta difuminada (sombra)
  uniform vec3 uFishBox;      // recuadro de las texturas del pez: centro (x, y) y semilado (m)
  uniform float uFishZ;       // altura del pez sobre la arena media (m)
  varying vec2 vUv;
  ${L}

  vec2 toBake(vec2 w) { return w / (2.0 * uBakeHalf) + 0.5; }
  vec4 fishTex(sampler2D t, vec2 p) {
    vec2 uv = (p - uFishBox.xy) / (2.0 * uFishBox.z) + 0.5;
    if (uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0) return vec4(0.0);
    return texture2D(t, uv);
  }
  float ggx(float NdH, float a) { float a2 = a * a; float d = NdH * NdH * (a2 - 1.0) + 1.0; return a2 / (PI * d * d); }

  // Rizos capilares diminutos (dos capas de una textura periódica que se deslizan en
  // direcciones distintas): dan el centelleo de los destellos y un leve temblor del fondo.
  vec2 microRipples(vec2 p, float amount) {
    vec2 pa = p - uFlow * uWaterTime;
    vec2 g1 = texture2D(uDetail, pa * 16.0 + uWaterTime * vec2(0.96, 0.32)).rg;
    const vec2 R0 = vec2(0.8, 0.6);
    vec2 q = vec2(R0.x * pa.x - R0.y * pa.y, R0.y * pa.x + R0.x * pa.y);
    vec2 g2t = texture2D(uDetail, q * 10.5 + vec2(0.37, 0.71) + uWaterTime * vec2(-0.32, 0.58)).rg;
    vec2 g2 = vec2(R0.x * g2t.x + R0.y * g2t.y, -R0.y * g2t.x + R0.x * g2t.y);
    return (g1 * 0.028 + g2 * 0.022) * amount;
  }

  // Cielo que se refleja: degradado, nubes que pasan y copas de árboles hacia el horizonte
  vec3 skyColor(vec3 R) {
    float up = clamp(R.z, 0.0, 1.0);
    vec3 col = mix(vec3(0.62, 0.74, 0.86), vec3(0.22, 0.42, 0.78), pow(up, 0.7)) * 1.15;
    vec2 cp = R.xy / max(R.z, 0.1) * 0.7 + vec2(uTime * 0.006, uTime * 0.002);
    float c = snoise(cp * 1.3) * 0.65 + snoise(cp * 3.4 + 4.0) * 0.35;
    col = mix(col, vec3(1.15, 1.15, 1.12), smoothstep(0.05, 0.6, c) * 0.85);
    float leaves = smoothstep(0.62, 0.4, up + 0.08 * snoise(R.xy * 9.0));
    col = mix(col, vec3(0.04, 0.07, 0.035), leaves * 0.9);
    return col;
  }

  void main() {
    vec2 s = (vUv * 2.0 - 1.0) * uScreenHalf;
    vec2 w = uPortrait > 0.5 ? vec2(-s.y, s.x) : s;
    vec4 surf = texture2D(uSurf, toBake(w));
    vec2 micro = microRipples(w, surf.a) * uMicro;
    vec3 N = normalize(vec3(-(surf.yz + micro * 1.3), 1.0));    // brillo y reflejos
    vec3 Nr = normalize(vec3(-(surf.yz + micro * 0.35), 1.0));  // refracción del fondo
    vec3 P = vec3(w, uWaterLevel + surf.x);
    vec3 V = normalize(uEye - P);
    float NdV = max(dot(N, V), 1e-3);

    // --- refracción: dónde vemos el fondo a través de la superficie ondulada ---
    const float ETA = 0.75018755;
    vec3 T = refract(-V, Nr, ETA);
    vec3 T0 = refract(-V, vec3(0.0, 0.0, 1.0), ETA);
    vec2 dsl = T.xy / -T.z - T0.xy / -T0.z;
    float d = max(P.z - texture2D(uBedA, toBake(w)).a, 0.002);
    vec2 pb = w + dsl * d;
    d = max(P.z - texture2D(uBedA, toBake(pb)).a, 0.002);
    pb = w + dsl * d;
    vec2 bu = toBake(pb);
    vec4 bedA = texture2D(uBedA, bu);
    vec4 bedL = texture2D(uBedL, bu);
    float caus = texture2D(uCaus, bu).r;
    d = max(P.z - bedA.a, 0.0);

    // --- sombra del pez: tapa el sol directo (y sus cáusticas) sobre el fondo ---
    vec3 sunUpW = -uSunW;
    float fishSh = 0.0;
    float hOver = uFishZ - bedA.a;
    if (hOver > 0.0) fishSh = fishTex(uFishS, pb + sunUpW.xy / sunUpW.z * hOver).r;
    float fishAO = 1.0 - 0.16 * fishTex(uFishS, pb).r; // tapa también un poco de cielo

    // --- luz que llega al fondo y vuelve a la superficie ---
    float sunPath = d / max(-uSunW.z, 0.3);
    float viewPath = d / max(-T.z, 0.3);
    float aoSun = mix(1.0, clamp(bedL.g * 1.25, 0.0, 1.0), 0.3);
    vec3 sunLight = uSunCol * uSunE * exp(-uAbsorb * sunPath) * caus * bedL.r * aoSun * (1.0 - 0.86 * fishSh);
    vec3 ambLight = uSkyAmb * uAmbE * exp(-uAbsorb * d * 1.3) * bedL.g * fishAO;
    vec3 bed = bedA.rgb * (sunLight + ambLight);
    vec3 trans = exp(-uAbsorb * viewPath);
    vec3 inscat = uScatter * (uSunE * 0.55 + uAmbE) * (1.0 - exp(-(uAbsorb + 1.2) * viewPath));
    vec3 under = bed * trans + inscat;

    // --- el pez: el rayo refractado lo encuentra antes de llegar al fondo ---
    vec2 pf = w + dsl * (P.z - uFishZ);
    vec4 fA = fishTex(uFishA, pf);
    if (fA.a > 0.002) {
      float bz = texture2D(uBedA, toBake(pf)).a;
      if (bz < uFishZ - 0.004) {
        vec4 fN = fishTex(uFishN, pf);
        float ia = 1.0 / max(fN.a, 1e-4);
        vec2 nxy = fN.xy * ia * 2.0 - 1.0;
        vec3 Nf = vec3(nxy, sqrt(max(1.0 - dot(nxy, nxy), 0.0)));
        float sm = fN.z * ia;
        float df = max(P.z - uFishZ, 0.0);
        float sunPathF = df / max(-uSunW.z, 0.3);
        float viewPathF = df / max(-T.z, 0.3);
        // las cáusticas también bailan sobre el lomo (algo menos enfocadas que en el fondo)
        vec2 pc = pf - uSunW.xy / uSunW.z * (uFishZ - bz);
        float causF = mix(1.0, texture2D(uCaus, toBake(pc)).r, 0.5);
        vec3 Lsun = uSunCol * uSunE * exp(-uAbsorb * sunPathF) * causF;
        float ndlF = max(dot(Nf, sunUpW), 0.0);
        vec3 ambF = uSkyAmb * uAmbE * exp(-uAbsorb * df * 1.3) * (0.5 + 0.5 * Nf.z);
        float nh = max(dot(Nf, normalize(sunUpW - T)), 0.0);
        float specF = sm * (0.1 * pow(nh, 80.0) + 0.025 * pow(nh, 10.0));
        vec3 fishCol = fA.rgb * (Lsun * ndlF + ambF) + Lsun * specF * fA.a;
        fishCol = fishCol * exp(-uAbsorb * viewPathF) +
          uScatter * (uSunE * 0.55 + uAmbE) * (1.0 - exp(-(uAbsorb + 1.2) * viewPathF)) * fA.a;
        under = under * (1.0 - fA.a) + fishCol;
      }
    }

    // --- reflejo del cielo (Fresnel) y destellos del sol ---
    float F = 0.02 + 0.98 * pow(1.0 - NdV, 5.0);
    vec3 R = reflect(-V, N);
    vec3 refl = skyColor(R);
    vec3 Hv = normalize(V + uSunDir);
    float NdH = max(dot(N, Hv), 0.0);
    float VdH = max(dot(V, Hv), 0.0);
    float Fh = 0.02 + 0.98 * pow(1.0 - VdH, 5.0);
    float spec = (ggx(NdH, 0.014) * 0.94 + ggx(NdH, 0.08) * 0.06) * Fh / (4.0 * NdV);
    vec3 glint = uSunCol * uSunE * spec * step(0.0, dot(N, uSunDir));

    vec3 col = under * (1.0 - F) + refl * F + glint;

    if (uDebug > 0.5) {
      if (uDebug < 1.5) col = bedA.rgb;
      else if (uDebug < 2.5) col = vec3(bedL.r, bedL.g, bedL.b);
      else if (uDebug < 3.5) col = vec3(caus * 0.35);
      else col = N * 0.5 + 0.5;
    }
    gl_FragColor = vec4(col, 1.0);
  }
`,xe=`
  uniform sampler2D uSrc;
  uniform vec2 uSrcTexel;
  uniform float uThreshold;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(uSrc, vUv + vec2(-1.0, -1.0) * uSrcTexel).rgb;
    c += texture2D(uSrc, vUv + vec2(1.0, -1.0) * uSrcTexel).rgb;
    c += texture2D(uSrc, vUv + vec2(-1.0, 1.0) * uSrcTexel).rgb;
    c += texture2D(uSrc, vUv + vec2(1.0, 1.0) * uSrcTexel).rgb;
    c *= 0.25;
    float br = max(c.r, max(c.g, c.b));
    float k = max(br - uThreshold, 0.0) / max(br, 1e-4);
    gl_FragColor = vec4(min(c * k, vec3(60.0)), 1.0);
  }
`,Se=`
  uniform sampler2D uSrc;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(uSrc, vUv).rgb * 0.2270270270;
    c += (texture2D(uSrc, vUv + uDir * 1.3846153846).rgb + texture2D(uSrc, vUv - uDir * 1.3846153846).rgb) * 0.3162162162;
    c += (texture2D(uSrc, vUv + uDir * 3.2307692308).rgb + texture2D(uSrc, vUv - uDir * 3.2307692308).rgb) * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }
`,Ce=`
  uniform sampler2D uSrc;
  uniform vec2 uSrcTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(uSrc, vUv + vec2(-1.0, -1.0) * uSrcTexel).rgb;
    c += texture2D(uSrc, vUv + vec2(1.0, -1.0) * uSrcTexel).rgb;
    c += texture2D(uSrc, vUv + vec2(-1.0, 1.0) * uSrcTexel).rgb;
    c += texture2D(uSrc, vUv + vec2(1.0, 1.0) * uSrcTexel).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }
`,we=`
  uniform sampler2D uHDR;
  uniform sampler2D uBloom1;
  uniform sampler2D uBloom2;
  uniform float uExposure;
  uniform float uTime;
  uniform vec2 uAspect;
  varying vec2 vUv;
  vec3 RRTAndODTFit(vec3 v) {
    vec3 a = v * (v + 0.0245786) - 0.000090537;
    vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
    return a / b;
  }
  vec3 ACESFitted(vec3 c) {
    const mat3 IN = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
    const mat3 OUT = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
    return clamp(OUT * RRTAndODTFit(IN * c), 0.0, 1.0);
  }
  vec3 toSRGB(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  void main() {
    vec3 c = texture2D(uHDR, vUv).rgb;
    c += texture2D(uBloom1, vUv).rgb * 0.55 + texture2D(uBloom2, vUv).rgb * 0.45;
    vec2 q = (vUv - 0.5) * uAspect;
    c *= mix(1.0, 0.8, smoothstep(0.35, 1.0, length(q)));
    c = ACESFitted(c * uExposure / 0.6);
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = max(mix(vec3(lum), c, 1.12), 0.0);
    c = toSRGB(c);
    c += (h12(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 255.0;
    gl_FragColor = vec4(c, 1.0);
  }
`,z=`
  attribute vec2 aLoc;   // (s, n) en longitudes de cuerpo
  attribute vec2 aTan;   // dirección hacia la cabeza (mundo)
  uniform vec3 uBox;     // centro (x, y) y semilado del recuadro de la textura del pez (m)
  varying vec2 vLoc;
  varying vec2 vTan;
  void main() {
    vLoc = aLoc;
    vTan = aTan;
    gl_Position = vec4((position.xy - uBox.xy) / uBox.z, 0.0, 1.0);
  }
`,Te=`
  uniform float uMode;   // 0 = color + cobertura, 1 = normal + brillo, 2 = silueta (sombra)
  uniform vec4 uFins;    // apertura pectoral izq. y der., pélvicas (rad), apertura de la cola
  uniform float uSeed;
  varying vec2 vLoc;     // s: 0 = hocico, 1 = punta de la cola · n > 0 = lado izquierdo
  varying vec2 vTan;
  ${L}

  // Semianchura del cuerpo vista desde arriba (en longitudes de cuerpo)
  float bodyHW(float s) {
    float a = clamp(s / 0.31, 0.0, 1.0);
    float front = pow(max(1.0 - (1.0 - a) * (1.0 - a), 0.0), 0.55);
    float b = clamp((s - 0.31) / 0.55, 0.0, 1.0);
    return 0.074 * front * (1.0 - 0.72 * pow(b, 1.6));
  }
  // Altura del lomo (sección elíptica, algo más alta que ancha)
  float backZ(float s, float n) {
    float hw = bodyHW(s);
    float r = abs(n) / max(hw, 1e-5);
    return 1.3 * hw * sqrt(max(1.0 - r * r, 0.0));
  }
  // Aleta en forma de gota que sale de 'base' con un ángulo 'ang' respecto al eje de la cola
  float finSD(vec2 p, vec2 base, float ang, float side, float len, float wid, out vec2 fl) {
    vec2 dir = vec2(cos(ang), side * sin(ang));
    vec2 q = p - base;
    float u = dot(q, dir);
    float v = dot(q, vec2(-dir.y, dir.x));
    float t = clamp(u / len, 0.0, 1.0);
    float hw = 0.5 * wid * sqrt(max(sin(PI * pow(t, 0.7)), 0.0));
    fl = vec2(t, v / max(hw, 1e-4));
    return max(abs(v) - hw, max(-u, u - len));
  }
  float cov(float d, float aa) { return clamp(0.5 - d / aa, 0.0, 1.0); }
  vec4 over(vec4 top, vec4 bot) { return top + bot * (1.0 - top.a); }

  void main() {
    vec2 p = vLoc;
    float s = p.x, n = p.y;
    float side = n >= 0.0 ? 1.0 : -1.0;
    vec2 T = normalize(vTan);     // hacia la cabeza
    vec2 Lw = vec2(-T.y, T.x);    // hacia +n
    float aa = length(fwidth(p)) * 0.85 + 1e-5;

    // ---- cuerpo y ojos ----
    float hw = bodyHW(s);
    float dB = max(abs(n) - hw, max(-s, s - 0.885));
    const float EYE_S = 0.088;
    const float EYE_R = 0.0175;
    vec2 eC = vec2(EYE_S, side * bodyHW(EYE_S) * 0.8);
    float dE = length(p - eC) - EYE_R;
    float aBody = cov(min(dB, dE), aa);
    float eyeA = cov(dE, aa);

    // Color: lomo oliva oscuro, flancos dorados, borde del vientre claro
    float r = clamp(abs(n) / max(hw, 1e-4), 0.0, 1.0);
    vec3 col = mix(vec3(0.06, 0.058, 0.034), vec3(0.14, 0.122, 0.058), smoothstep(0.2, 0.62, r));
    col = mix(col, vec3(0.29, 0.235, 0.10), smoothstep(0.58, 0.86, r));
    col = mix(col, vec3(0.40, 0.36, 0.24), smoothstep(0.88, 1.0, r));
    float mott = 0.6 * snoise(vec2(s * 22.0, n * 40.0) + uSeed) + 0.4 * snoise(vec2(s * 60.0, n * 95.0) - uSeed);
    col *= 0.88 + 0.2 * mott;
    // cabeza: lomo más oscuro y liso; borde del opérculo
    float head = 1.0 - smoothstep(0.16, 0.24, s);
    col *= mix(1.0, 0.78, head * (1.0 - smoothstep(0.3, 0.8, r)));
    float gill = abs(s - (0.205 - 0.05 * r * r));
    col *= 1.0 - 0.5 * (1.0 - smoothstep(0.002, 0.007, gill)) * smoothstep(0.3, 0.65, r);

    // Manchas negras por todo el lomo y rojas con halo claro en los flancos
    const vec2 CS = vec2(0.034, 0.026);
    vec2 ip = floor(p / CS);
    float dk = 9.0, rd = 9.0;
    for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
      vec2 id = ip + vec2(float(i), float(j));
      vec3 h = hash32(id + uSeed * 3.17);
      vec2 c = (id + 0.2 + 0.6 * h.xy) * CS;
      float rad = mix(0.0055, 0.0095, h.z);
      float dd = length((p - c) * vec2(0.85, 1.0)) / rad;
      float kind = hash12(id * 1.37 + uSeed);
      if (kind < 0.6) dk = min(dk, dd);
      else if (kind < 0.74) rd = min(rd, dd);
    }
    float spotMask = smoothstep(0.035, 0.07, s) * (1.0 - smoothstep(0.8, 0.95, r)) * step(s, 0.86);
    float redMask = smoothstep(0.45, 0.65, r) * (1.0 - smoothstep(0.9, 1.0, r)) *
                    smoothstep(0.22, 0.3, s) * (1.0 - smoothstep(0.7, 0.8, s));
    col = mix(col, vec3(0.62, 0.56, 0.42), (1.0 - smoothstep(1.3, 1.7, rd)) * redMask * 0.7);
    col = mix(col, vec3(0.42, 0.06, 0.03), (1.0 - smoothstep(0.7, 1.0, rd)) * redMask);
    col = mix(col, vec3(0.02, 0.018, 0.013), (1.0 - smoothstep(0.7, 1.0, dk)) * spotMask * 0.9);
    // aletas dorsal y adiposa: son verticales, desde arriba se ven de canto
    float dors = (1.0 - smoothstep(0.003, 0.0065, abs(n))) * smoothstep(0.36, 0.385, s) * (1.0 - smoothstep(0.52, 0.55, s));
    col = mix(col, vec3(0.045, 0.04, 0.028), dors * 0.85);
    float adip = 1.0 - smoothstep(0.6, 1.0, length(vec2((s - 0.765) / 0.022, n / 0.0055)));
    col = mix(col, vec3(0.09, 0.05, 0.03), adip * 0.85);
    // ojo: iris dorado y pupila
    vec2 ep = (p - eC) / EYE_R;
    vec3 eyeCol = mix(vec3(0.34, 0.27, 0.09), vec3(0.008), 1.0 - smoothstep(0.5, 0.64, length(ep - vec2(0.0, 0.15 * side))));
    col = mix(col, eyeCol, eyeA);

    // Normal del cuerpo (diferencias finitas de la altura del lomo) en coordenadas de mundo
    const float E = 0.004;
    float gS = (backZ(s + E, n) - backZ(s - E, n)) / (2.0 * E);
    float gN = (backZ(s, n + E) - backZ(s, n - E)) / (2.0 * E);
    vec2 grad = gS * (-T) + gN * Lw;
    grad /= max(1.0, length(grad) / 2.5);
    vec3 nBody = normalize(vec3(-grad, 1.0));
    vec2 eW = -T * ep.x + Lw * ep.y;
    vec3 nEye = normalize(vec3(eW * 0.9, sqrt(max(1.0 - dot(ep, ep), 0.0)) + 0.25));
    nBody = normalize(mix(nBody, nEye, eyeA));
    float specBody = mix(0.35 + 0.65 * smoothstep(0.5, 0.95, r), 1.0, eyeA);

    // ---- aletas ----
    vec2 fl;
    // pectorales: translúcidas, ámbar, con radios
    vec2 pBase = vec2(0.215, side * bodyHW(0.215) * 0.72);
    float dP = finSD(p, pBase, side > 0.0 ? uFins.x : uFins.y, side, 0.125, 0.062, fl);
    float raysP = 0.5 + 0.5 * cos(fl.y * PI * 4.5);
    float aP = cov(dP, aa) * mix(0.74, 0.4, fl.x) * (0.82 + 0.18 * raysP);
    vec3 cP = mix(vec3(0.15, 0.105, 0.05), vec3(0.24, 0.18, 0.085), fl.x) * (0.8 + 0.2 * raysP);
    // pélvicas, con el borde de ataque blanco típico de la trucha
    vec2 vBase = vec2(0.53, side * bodyHW(0.53) * 0.45);
    float dV = finSD(p, vBase, uFins.z, side, 0.078, 0.036, fl);
    float raysV = 0.5 + 0.5 * cos(fl.y * PI * 3.5);
    float aV = cov(dV, aa) * mix(0.68, 0.42, fl.x);
    vec3 cV = mix(vec3(0.17, 0.12, 0.055), vec3(0.62, 0.6, 0.52), smoothstep(0.45, 0.9, side * fl.y)) * (0.85 + 0.15 * raysV);
    // caudal: casi vertical, desde arriba se ve como una cuña estrecha
    float tt = clamp((s - 0.83) / 0.17, 0.0, 1.0);
    float thw = mix(0.017, 0.042 * uFins.w, pow(tt, 0.85));
    float tEnd = 1.0 - 0.03 * (1.0 - smoothstep(0.2, 1.0, abs(n) / thw));
    float dT = max(abs(n) - thw, max(0.83 - s, s - tEnd));
    float raysT = 0.5 + 0.5 * cos(n / thw * PI * 3.5);
    float aT = cov(dT, aa) * mix(0.9, 0.62, tt);
    vec3 cT = mix(vec3(0.11, 0.095, 0.055), vec3(0.17, 0.14, 0.08), tt) * (0.8 + 0.2 * raysT);
    cT = mix(cT, vec3(0.03), (1.0 - smoothstep(0.7, 1.0, dk)) * 0.6 * step(0.86, s));
    vec3 nFin = normalize(vec3(Lw * side * 0.3, 1.0)); // aletas algo caídas hacia fuera

    // ---- composición (premultiplicada): pélvicas < pectorales < cola < cuerpo ----
    vec4 res;
    if (uMode < 0.5) {
      res = vec4(cV * aV, aV);
      res = over(vec4(cP * aP, aP), res);
      res = over(vec4(cT * aT, aT), res);
      res = over(vec4(col * aBody, aBody), res);
    } else if (uMode < 1.5) {
      vec3 eF = vec3(nFin.xy * 0.5 + 0.5, 0.15);
      vec3 eB = vec3(nBody.xy * 0.5 + 0.5, specBody);
      res = vec4(eF * aV, aV);
      res = over(vec4(eF * aP, aP), res);
      res = over(vec4(vec3(0.5, 0.5, 0.2) * aT, aT), res);
      res = over(vec4(eB * aBody, aBody), res);
    } else {
      float a = aV;
      a = aP + a * (1.0 - aP);
      a = aT + a * (1.0 - aT);
      a = aBody + a * (1.0 - aBody);
      res = vec4(a);
    }
    if (res.a < 0.002) discard;
    gl_FragColor = res;
  }
`,B={length:.14,zMin:.125,zMax:.172,startleRadius:.2,alertRadius:.36,noticeRadius:.55},V=-.03,H=(e,t,n)=>Math.min(n,Math.max(t,e)),U=(e,t)=>e+Math.random()*(t-e),W=e=>e-2*Math.PI*Math.floor((e+Math.PI)/(2*Math.PI)),G=e=>.8*e+6*e*e,K=e=>e>.15&&e<.4?.2:e>.45&&e<.66?.12:e>.8?.066:.088;function Ee(e){let{viewHalf:n,pointers:i,addDrop:a,fishBox:o,uFishZ:s}=e,l=Math.atan2(-e.flow.y,-e.flow.x),u=[],d=0,m={init:!1,x:0,y:0,z:.15,zT:.15,psi:0,psiDes:0,hoverPsi:0,u:0,uDes:0,omega:0,thrust:0,kappa:0,phase:0,freq:1.6,amp:.02,wMax:1.5,gain:2.6,tauW:.18,tauK:.1,tauA:.25,tMax:.8,force:-1,pectL:.9,pectR:.9,pectPh:0,pelv:.5,tailS:1,state:`hover`,t:0,dur:2,tx:0,ty:0,cruise:.1,gliding:!1,glideT:1,fear:0,cooldown:0,esc:null,seed:Math.random()*100,pts:new Float32Array(90)},h=new Float32Array(270),g=new Float32Array(180),_=new Float32Array(180),v=new Float32Array(45),y=new Float32Array(45),b=new Float32Array(45),x=new Float32Array(45),S=new Float32Array(45),te=new Float32Array(45),ne=0;{let e=1.06/44,t=0,n=0;for(let r=0;r<=44;r++){let i=V+r*e,a=j(.05,.3,i);r>0&&(t+=.5*(a+n)*e),n=a,te[r]=t;let o=K(i);g.set([i,o,i,-o],r*4)}ne=A(te[16],te[17],.18867924528301927)}let w=new f,T=new C(h,3).setUsage(t),re=new C(_,2).setUsage(t);w.setAttribute(`position`,T),w.setAttribute(`aLoc`,new C(g,2)),w.setAttribute(`aTan`,re);{let e=[];for(let t=0;t<44;t++){let n=2*t;e.push(n,n+2,n+1,n+1,n+2,n+3)}w.setIndex(e)}let ie=new c(.9,.9,.5,1),ae=new p({vertexShader:z,fragmentShader:Te,uniforms:{uMode:{value:0},uBox:{value:o},uFins:{value:ie},uSeed:{value:3.7}},blending:5,blendEquation:100,blendSrc:201,blendDst:205,depthTest:!1,depthWrite:!1,transparent:!0,side:2}),E=new ee,D=new r(w,ae);D.frustumCulled=!1,E.add(D);function O(){let e=.05+.45*B.length;return[Math.max(.05,n.x-e),Math.max(.05,n.y-e)]}function k(e,t=0){m.state=e,m.t=0,m.dur=t}function oe(){let[e,t]=O(),n=m;n.init?(n.x=H(n.x,-e,e),n.y=H(n.y,-t,t)):(n.x=U(-e,e)*.6,n.y=U(-t,t)*.6,n.psi=n.psiDes=n.hoverPsi=U(-Math.PI,Math.PI),n.z=n.zT=U(B.zMin,B.zMax),k(`hover`,U(1,2.5)),n.init=!0),ue()}function M(e,t,n){let r=0;for(let a of i.values())r+=Math.max(0,n-Math.hypot(e-a.x,t-a.y));return r}function N(){let e=m,[t,n]=O(),r=Math.max(.03,t-.06),i=Math.max(.03,n-.06),a=null,o=-1e9;for(let t=0;t<28;t++){let t,n,s=0;if(u.length&&Math.random()<.35){let e=u[Math.random()*u.length|0],r=Math.random()*2*Math.PI,i=e.r+U(.03,.07);t=e.x+Math.cos(r)*i,n=e.y+Math.sin(r)*i,s+=.08}else{let r=e.psi+U(-1.7,1.7),i=U(.12,.55);t=e.x+Math.cos(r)*i,n=e.y+Math.sin(r)*i}if(Math.abs(t)>r||Math.abs(n)>i)continue;let c=Math.hypot(t-e.x,n-e.y);s+=-Math.abs(c-.3)+Math.random()*.2-M(t,n,.35)*4,s>o&&(o=s,a=[t,n])}a??=[U(-r,r)*.7,U(-i,i)*.7],e.tx=a[0],e.ty=a[1]}function P(){let e=m,[t,n]=O();for(let r=0;r<6;r++){let r=e.psi+U(-.6,.6),i=U(.05,.1),a=e.x+Math.cos(r)*i,o=e.y+Math.sin(r)*i;if(Math.abs(a)<t&&Math.abs(o)<n&&M(a,o,.3)===0)return e.tx=a,e.ty=o,!0}return!1}function F(e,t){let n=m,[r,i]=O(),a=Math.max(.03,r-.04),o=Math.max(.03,i-.04),s=Math.hypot(n.x-e,n.y-t),c=null,l=-1e9;for(let r=0;r<42;r++){let i,d,f=0;if(u.length&&r%3==0){let e=u[Math.random()*u.length|0],t=Math.random()*2*Math.PI;i=e.x+Math.cos(t)*(e.r+.05),d=e.y+Math.sin(t)*(e.r+.05),f+=.12}else{let e=Math.random()*2*Math.PI,t=U(.05,.4);i=n.x+Math.cos(e)*t,d=n.y+Math.sin(e)*t}if(Math.abs(i)>a||Math.abs(d)>o)continue;let p=Math.hypot(i-e,d-t);f+=Math.min(p,.7)*2-Math.hypot(i-n.x,d-n.y)*.6-Math.max(0,s-p)*2+Math.random()*.05,f-=M(i,d,.4)*4,f>l&&(l=f,c=[i,d])}c??=[H(n.x+(n.x-e),-a,a),H(n.y+(n.y-t),-o,o)],n.tx=c[0],n.ty=c[1]}function I(e,t){let n=m,[r,i]=O(),a=Math.atan2(n.y-t,n.x-e),o=a,s=-1e9;for(let c=-9;c<=9;c++){let l=a+c*.16+U(-.05,.05),u=n.x+Math.cos(l)*.42,d=n.y+Math.sin(l)*.42,f=H(u,-r,r),p=H(d,-i,i),m=Math.hypot(u-f,d-p),h=Math.hypot(f-e,p-t)-1.4*m-.04*Math.abs(W(l-n.psi))+U(0,.03);h>s&&(s=h,o=l)}let c=W(o-n.psi);if(Math.abs(c)<.5){let r=Math.cos(n.psi)*(t-n.y)-Math.sin(n.psi)*(e-n.x)>0;c=(Math.abs(c)>.05?Math.sign(c):r?-1:1)*.5}return n.psi+c}function se(e,t,n){let r=m,i=I(e,t),a=W(i-r.psi);r.esc={dir:i,qx:e,qy:t,power:n,stage:0,burst:U(.1,.2)*n,bend:Math.sign(a)*H(1.2+.8*Math.abs(a),0,2.5)/B.length,boilT:0},k(`escape`),r.t=-U(.025,.07),r.fear=1,r.gliding=!1}function ce(e,t,n){let r=m;if(!r.init)return;let i=1/0;for(let n=0;n<=44;n+=3)i=Math.min(i,Math.hypot(r.pts[2*n]-e,r.pts[2*n+1]-t));let a=.75+.25*n,o=(B.startleRadius+.1*r.fear)*a,s=r.state===`escape`;if(i<o){if(s&&(r.t<0||(r.esc?.stage??0)<4))return;se(e,t,.8+.3*(1-i/o))}else if(i<(B.alertRadius+.08*r.fear)*a){if(s||r.state===`refuge`||r.cooldown>0)return;r.fear=Math.min(1,r.fear+.5),F(e,t),r.cruise=U(.14,.22),k(`refuge`,4),r.cooldown=.6}else i<B.noticeRadius&&n>=1&&(r.state===`cruise`||r.state===`dart`||r.state===`hover`)&&(r.fear=Math.min(1,r.fear+.25),k(`wary`,U(1,2.5)),r.hoverPsi=r.psi)}function le(e,t){let n=m,[r,i]=O(),a=.1,o=(e,t)=>e>t-a?-(((e-t+a)/a)**2):e<-t+a?((-t+a-e)/a)**2:0,s=n.x+Math.cos(n.psi)*t,c=n.y+Math.sin(n.psi)*t,l=Math.cos(e)+2.2*o(s,r)+3.5*o(n.x,r),u=Math.sin(e)+2.2*o(c,i)+3.5*o(n.y,i);return Math.atan2(u,l)}function L(e){let t=m;t.t+=e,t.fear=Math.max(0,t.fear-e*.07),t.cooldown=Math.max(0,t.cooldown-e),t.wMax=1.4+2.5*H(t.u/.3,0,1),t.gain=2.6,t.tauW=.18,t.tauK=.1,t.tauA=.25,t.tMax=.8,t.force=-1;let n=.06+t.u*.5;switch(t.state){case`hover`:case`wary`:t.hoverPsi=W(t.hoverPsi+W(l-t.hoverPsi)*.06*e),t.hoverPsi=le(t.hoverPsi,.08),t.psiDes=t.hoverPsi+.22*Math.sin(d*.31+t.seed)+.08*Math.sin(d*.87+2.1*t.seed),t.uDes=.004,t.wMax=.9,t.t>t.dur&&(t.state===`hover`&&Math.random()<.28&&P()?k(`dart`,.8):(N(),t.cruise=U(.06,.13)*(1+.4*t.fear),t.zT=U(B.zMin,B.zMax),k(`cruise`,U(4,9))));break;case`cruise`:case`refuge`:{let n=t.tx-t.x,r=t.ty-t.y,i=Math.hypot(n,r);t.psiDes=Math.atan2(r,n)+(t.state===`cruise`?.16*Math.sin(d*.9+t.seed):0);let a=Math.abs(W(t.psiDes-t.psi));t.uDes=t.cruise*j(0,.1,i)*H(1-a/1.7,.12,1)+.004,t.state===`cruise`?(t.glideT-=e,t.glideT<=0&&(t.gliding=!t.gliding&&t.u>.06&&Math.random()<.55,t.glideT=t.gliding?U(.35,.8):U(.9,2.4)),t.gliding&&(t.force=0)):t.tMax=1.5,(i<.035||t.t>t.dur)&&(t.state===`refuge`?k(`wary`,U(3,7)):Math.random()<.6?k(`hover`,U(1.5,6)):(N(),k(`cruise`,U(4,9))),t.hoverPsi=t.psi,t.gliding=!1);break}case`dart`:{let e=t.tx-t.x,n=t.ty-t.y,r=Math.hypot(e,n);t.psiDes=Math.atan2(n,e),t.wMax=5,t.gain=10,t.tauW=.06,t.tMax=3,t.tauA=.1,t.uDes=r>.02?.3:0,(r<.02||t.t>t.dur)&&(k(`hover`,U(1,3.5)),t.hoverPsi=t.psi);break}case`escape`:{let r=t.esc;if(!r||t.t<0){t.uDes=t.u,t.psiDes=t.psi;break}t.zT=B.zMin,t.tauA=.03,n=.08+t.u*.3,t.t<.07?(r.stage=1,t.wMax=26,t.gain=90,t.tauW=.012,t.tauK=.012,t.force=1.2):t.t<.15?(r.stage<2&&a(t.x,t.y,.035,.9),r.stage=2,t.wMax=12,t.gain=40,t.tauW=.03,t.tauK=.03,t.force=9.5*r.power):t.t<.15+r.burst?(r.stage=3,t.wMax=8,t.gain=20,t.tauW=.05,t.tauK=.05,t.force=6.5*r.power,r.boilT-=e,r.boilT<=0&&(r.boilT=.05,a(t.x,t.y,.03,.35))):(r.stage=4,t.wMax=3,t.gain=6,t.tauW=.1,t.tauK=.08,t.force=0,t.tauA=.12,t.u<.16&&(F(r.qx,r.qy),t.cruise=U(.12,.2),k(`refuge`,4))),t.psiDes=r.dir;break}}t.psiDes=le(t.psiDes,n)}function R(e){let t=m,n=B.length,r=t=>Math.min(1,e/t),i=H(W(t.psiDes-t.psi)*t.gain,-t.wMax,t.wMax);t.omega+=(i-t.omega)*r(t.tauW),t.psi=W(t.psi+t.omega*e);let a=t.force>=0?t.force:H(G(t.uDes)+2.2*(t.uDes-t.u),0,t.tMax);t.thrust+=(a-t.thrust)*r(t.force>=0?.01:.12);let o=t.force<0&&t.u>t.uDes+.02,s=o?1.6*(t.u-t.uDes):0;t.u=Math.max(0,t.u+(t.thrust-G(t.u)-s)*e),t.x+=Math.cos(t.psi)*t.u*e,t.y+=Math.sin(t.psi)*t.u*e,t.z+=(t.zT-t.z)*r(t.state===`escape`?.4:2.5);let c=t.state===`escape`&&t.t>=0?t.esc:null,l=c?c.stage:0,u=H(t.omega/Math.max(t.u,1.2*n),-2.6/n,2.6/n);c&&l===1?u=c.bend:c&&l===2&&t.t<.1&&(u=-.4*c.bend),t.kappa+=(u-t.kappa)*r(t.tauK);let d,f;l===2||l===3?(d=12,f=l===2?.13:.11):l===1?(d=3,f=.03):t.thrust<.03&&t.u>.05?(d=1.2,f=.006):(d=1.5+2.6*Math.min(t.u/n,4)+1.2*Math.min(t.thrust,2),f=.022+.06*H(t.thrust/.25,0,1)),t.freq+=(d-t.freq)*r(t.tauA),t.amp+=(f-t.amp)*r(t.tauA),t.phase=(t.phase+2*Math.PI*t.freq*e)%(2e3*Math.PI);let p=1-H(t.u/(2.2*n),0,1),h=.22+.85*p+(o?.35:0);l>0&&(h=.12),t.pectPh+=e*2*Math.PI*(1.6+.6*p);let g=.2*p,_=H(t.omega*.25,-.35,.35)*p,ee=h+g*Math.sin(t.pectPh)+Math.max(0,_),v=h+g*Math.sin(t.pectPh+2.6)+Math.max(0,-_),y=r(l>0?.02:.06);t.pectL+=(H(ee,.1,1.3)-t.pectL)*y,t.pectR+=(H(v,.1,1.3)-t.pectR)*y,t.pelv+=(.15+.45*p-t.pelv)*r(.1),t.tailS+=((l>0?1.2:1)-t.tailS)*r(.1)}function ue(){let e=m,t=B.length,n=1.06/44,r=0,i=0;for(let a=0;a<=44;a++){let o=e.psi-e.kappa*t*(te[a]-ne);if(a>0){let e=.5*(o+v[a-1]);r-=Math.cos(e)*n*t,i-=Math.sin(e)*n*t}v[a]=o,y[a]=r,b[a]=i}let a=e.x-A(y[16],y[17],.18867924528301927),c=e.y-A(b[16],b[17],.18867924528301927);for(let r=0;r<=44;r++){let i=H(V+r*n,0,1),o=.2-.8*i+1.6*i*i,s=e.amp*t*o*Math.sin(2*Math.PI*i/.95-e.phase);x[r]=y[r]+a-Math.sin(v[r])*s,S[r]=b[r]+c+Math.cos(v[r])*s,e.pts[2*r]=x[r],e.pts[2*r+1]=S[r]}let l=1/0,u=-1/0,d=1/0,f=-1/0;for(let e=0;e<=44;e++){let r=Math.max(0,e-1),i=Math.min(44,e+1),a=x[r]-x[i],o=S[r]-S[i],s=Math.hypot(a,o)||1;a/=s,o/=s;let c=K(V+e*n)*t,p=-o*c,m=a*c,g=e*6;h[g]=x[e]+p,h[g+1]=S[e]+m,h[g+3]=x[e]-p,h[g+4]=S[e]-m,_.set([a,o,a,o],e*4),l=Math.min(l,h[g],h[g+3]),u=Math.max(u,h[g],h[g+3]),d=Math.min(d,h[g+1],h[g+4]),f=Math.max(f,h[g+1],h[g+4])}T.needsUpdate=!0,re.needsUpdate=!0,o.set(.5*(l+u),.5*(d+f),Math.max(.62*t,.5*(u-l)+.002,.5*(f-d)+.002)),ie.set(e.pectL,e.pectR,e.pelv,e.tailS),s.value=e.z}function de(e,t){if(d=t,!m.init)return;let n=Math.max(1,Math.ceil(e*240));for(let t=0;t<n;t++)L(e/n),R(e/n);ue()}return{fish:m,fishScene:E,fishMat:ae,placeFish:oe,fishDisturb:ce,updateFish:de,fishLimits:O,setBigStones:e=>{u=e}}}function q(e,t,{type:n=_,filter:r=s,wrap:i=m,depth:a=!1}={}){return new w(Math.max(1,e|0),Math.max(1,t|0),{type:n,format:S,minFilter:r,magFilter:r,wrapS:i,wrapT:i,depthBuffer:a,stencilBuffer:!1,generateMipmaps:!1})}function De(e,t,n={}){return new p({vertexShader:le,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,...n})}async function J(e){let t=matchMedia(`(pointer: coarse)`).matches,s=ae(new URLSearchParams(location.search),t),m=u(`pista`,HTMLElement),g=u(`boton-pantalla`,HTMLButtonElement),_;try{_=new l({antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`})}catch(e){throw new ne(`Este efecto necesita un navegador con WebGL 2.`,{cause:e})}let x=_.domElement;x.setAttribute(`role`,`img`),x.setAttribute(`aria-label`,`Río poco profundo visto desde arriba, con piedras en el fondo y una trucha que nada.`),_.autoClear=!1,e.appendChild(x);let S=new v,{escuchar:C}=S,w=[],E=e=>(w.push(e),e),D=null,O=0,k=0,oe=!1,A=new i(-1,1,1,-1,0,1),j=E(new f);j.setAttribute(`position`,new n([-1,-1,0,3,-1,0,-1,3,0],3)),j.setAttribute(`uv`,new n([0,0,2,0,0,2],2));let M=new r(j);M.frustumCulled=!1;let N=new ee;N.add(M);function P(e,t){M.material=e,_.setRenderTarget(t),_.render(N,A)}let F=(e,t,n)=>E(De(e,t,n)),I=new d,L=new d,R=new d,z=new d,Te=new d,B=new d,V=new T,H=new T,U=new T,W=new T,G=0,K=0,J=!1,Y=[1,1],X=[1,1],Oe=[1,1],Z=[1,1],ke=1,Ae={value:0},je={value:.001},Me={value:0},Ne={value:0},Pe={value:R},Fe=[],Ie=()=>{if(!oe){if(oe=!0,_.setAnimationLoop(null),window.clearTimeout(O),window.clearTimeout(k),S.quitarTodas(),D)for(let e of Object.values(D))e.dispose();D=null;for(let e of w.splice(0).reverse())e.dispose();for(let e of Fe)ie(e);_.dispose(),x.remove()}};try{let e=E(new p({vertexShader:le,fragmentShader:ue,uniforms:{uMode:Ae,uBakeHalf:Pe,uPix:je},depthTest:!0,depthWrite:!0})),n=E(new p({vertexShader:de,fragmentShader:fe,uniforms:{uMode:Ae,uBakeHalf:Pe,uPix:je},depthTest:!0,depthWrite:!0,side:2})),i=new ee,l=new r(j,e);l.frustumCulled=!1,l.renderOrder=0;let u=new r(new a,n);u.frustumCulled=!1,u.renderOrder=1,i.add(l,u);let v=F(pe,{uG1:{value:null},uBakeHalf:Pe,uSunUp:{value:U}}),S=F(he,{uG0:{value:null},uG1:{value:null}}),ne=Array.from({length:24},()=>new c),w={value:0},ie={value:null},ae=F(ge,{uState:ie,uTexel:{value:Te},uSimHalf:{value:z},uViewHalf:{value:I},uFlowOffset:{value:B},uDrops:{value:ne},uDropCount:w}),M=F(_e,{uSim:{value:null},uSimHalf:{value:z},uSimTexel:{value:Te},uFlowOffset:{value:B},uBakeHalf:Pe,uFlow:{value:s.flow},uTime:Ne,uRipples:{value:s.ripples}}),N=new d(1,1),De=E(new p({vertexShader:ve,fragmentShader:ye,uniforms:{uSurf:{value:null},uBedA:{value:null},uBakeHalf:Pe,uSunDir:{value:V},uSunW:{value:H},uWaterLevel:{value:s.waterLevel},uSurfSize:{value:N}},blending:5,blendEquation:100,blendSrc:201,blendDst:201,depthTest:!1,depthWrite:!1,transparent:!0,side:2})),Le=new ee,Re=new r(new f,De);Re.frustumCulled=!1,Le.add(Re);let ze=E(q(256,256,{wrap:b})),Be=F(me,{});P(Be,ze);let Q={a:E(q(384,384)),n:E(q(384,384)),s:E(q(128,128)),st:E(q(128,128))},Ve=new T(0,0,.1),He={value:.15},Ue=e=>new T(e[0],e[1],e[2]),We={value:0},Ge=F(be,{uFishA:{value:Q.a.texture},uFishN:{value:Q.n.texture},uFishS:{value:Q.s.texture},uFishBox:{value:Ve},uFishZ:He,uSurf:{value:null},uBedA:{value:null},uBedL:{value:null},uCaus:{value:null},uDetail:{value:ze.texture},uScreenHalf:{value:L},uBakeHalf:Pe,uPortrait:We,uEye:{value:W},uSunDir:{value:V},uSunW:{value:H},uSunCol:{value:Ue([1,.94,.82])},uSkyAmb:{value:Ue([.55,.68,.88])},uAbsorb:{value:Ue([.38,.12,.16])},uScatter:{value:Ue([.01,.035,.034])},uSunE:{value:1.35},uAmbE:{value:.3},uWaterLevel:{value:s.waterLevel},uTime:Me,uWaterTime:Ne,uMicro:{value:s.microRipples},uFlow:{value:s.flow},uDebug:{value:s.debug}}),Ke=new d,qe=F(xe,{uSrc:{value:null},uSrcTexel:{value:Ke},uThreshold:{value:2}}),Je=new d,Ye=F(Se,{uSrc:{value:null},uDir:{value:Je}}),Xe=new d,Ze=F(Ce,{uSrc:{value:null},uSrcTexel:{value:Xe}}),Qe=new d(1,1),$e=F(we,{uHDR:{value:null},uBloom1:{value:null},uBloom2:{value:null},uExposure:{value:s.exposure},uTime:Me,uAspect:{value:Qe}}),et=[],tt=new Map;function nt(e,t,n,r){et.length<96&&et.push([e,t,n,r])}let $=Ee({flow:s.flow,viewHalf:I,pointers:tt,addDrop:nt,fishBox:Ve,uFishZ:He}),{fishDisturb:rt}=$;Fe.push(i,Le,$.fishScene),E($.fishMat);function it(e){let t=x.getBoundingClientRect(),n=(e.clientX-t.left)/t.width,r=1-(e.clientY-t.top)/t.height,i=(n*2-1)*L.x,a=(r*2-1)*L.y;return J?{x:-a,y:i}:{x:i,y:a}}m.textContent=t?`Toca el agua cerca del pez y verás cómo huye`:`Haz clic en el agua cerca del pez y verás cómo huye`,k=window.setTimeout(()=>m.classList.add(`oculta`),9e3);function at(){window.clearTimeout(k),k=window.setTimeout(()=>m.classList.add(`oculta`),2500)}C(x,`pointerdown`,e=>{let t=e;t.preventDefault();try{x.setPointerCapture(t.pointerId)}catch{}let n=it(t);tt.set(t.pointerId,{x:n.x,y:n.y,lx:n.x,ly:n.y}),nt(n.x,n.y,.02,-5),rt(n.x,n.y,1),at()}),C(x,`pointermove`,e=>{let t=e,n=tt.get(t.pointerId);if(!n)return;let r=it(t);n.x=r.x,n.y=r.y});let ot=e=>{tt.delete(e.pointerId)};C(x,`pointerup`,ot),C(x,`pointercancel`,ot),C(x,`lostpointercapture`,ot),C(x,`contextmenu`,e=>e.preventDefault());function st(e){for(let t of tt.values()){let n=t.x-t.lx,r=t.y-t.ly,i=Math.hypot(n,r);if(i>5e-4){let e=Math.min(12,Math.ceil(i/.007)),a=-1.1*Math.min(1.6,i/e/.007);for(let i=1;i<=e;i++)nt(t.lx+n*i/e,t.ly+r*i/e,.011,a);t.lx=t.x,t.ly=t.y,rt(t.x,t.y,1)}else nt(t.x,t.y,.01,-.2*Math.min(2,e*60)),rt(t.x,t.y,.55)}}te(g,C);function ct(){if(D)for(let e of Object.values(D))e.dispose();D=null}function lt(){let e=x.clientWidth||innerWidth,t=x.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,s.maxDPR)*ke;e*t*n*n>s.maxPixels&&(n=Math.sqrt(s.maxPixels/(e*t))),_.setPixelRatio(n),_.setSize(e,t,!1);let r=_.getDrawingBufferSize(new d);G=r.x,K=r.y,J=K>G;let i=Math.max(G,K),a=i/Math.min(G,K);I.set(Math.sqrt(s.viewArea*a)/2,Math.sqrt(s.viewArea/a)/2),J?L.set(I.y,I.x):L.copy(I),R.set(I.x+s.bakeMargin,I.y+s.bakeMargin);let o=i/(2*I.x);Y=[Math.round(2*R.x*o),Math.round(2*R.y*o)],z.set(I.x+s.spongeMargin,I.y+s.spongeMargin),X=[Math.round(2*z.x/s.simCell),Math.round(2*z.y/s.simCell)],Te.set(1/X[0],1/X[1]),Oe=[Math.round(2*R.x/s.surfCell),Math.round(2*R.y/s.surfCell)],Z=[Math.min(Math.round(2*R.x/s.causticCell),Math.round(Y[0]*.6)),Math.min(Math.round(2*R.y/s.causticCell),Math.round(Y[1]*.6))];let c=new d(s.glintTarget[0]*L.x,s.glintTarget[1]*L.y),l=J?new d(-c.y,c.x):c.clone(),u=l.length(),f=l.clone().normalize(),p=s.sunElevation;V.set(f.x*Math.cos(p),f.y*Math.cos(p),Math.sin(p)),W.set(0,0,s.waterLevel+Math.max(s.minEyeHeight,u/Math.tan(Math.PI/2-p)));let m=1/1.333,h=V.z,g=1-m*m*(1-h*h);H.set(-V.x*m,-V.y*m,-V.z*m+(m*h-Math.sqrt(g))),H.normalize(),U.copy(H).negate(),We.value=+!!J,Qe.set(G/Math.max(G,K),K/Math.max(G,K))}function ut(){let e=se(R.x+.1,R.y+.1,s.seed);$.setBigStones(e.filter(e=>e.r>.04&&Math.abs(e.x)<I.x-.12&&Math.abs(e.y)<I.y-.12).map(e=>({x:e.x,y:e.y,r:e.r}))),u.geometry.dispose(),u.geometry=ce(e);let t=Math.min(2,Math.max(1,Math.sqrt(s.gbufMaxPixels/(Y[0]*Y[1])))),n=Math.round(Y[0]*t),r=Math.round(Y[1]*t),a=q(n,r,{depth:!0}),o=q(n,r,{depth:!0});je.value=2*R.x/n*.75,_.setClearColor(0,0),[a,o].forEach((e,t)=>{Ae.value=t,_.setRenderTarget(e),_.clear(!0,!0,!1),_.render(i,A)});let c=q(Y[0],Y[1]),l=q(Y[0],Y[1],{type:re});return v.uniforms.uG1.value=o.texture,P(v,l),S.uniforms.uG0.value=a.texture,S.uniforms.uG1.value=o.texture,P(S,c),a.dispose(),o.dispose(),{bedA:c,bedL:l}}function dt(){let e=.02,n=R.x+e,r=R.y+e,i=1.5,a=Math.round(Z[0]/i*(n/R.x)),s=Math.round(Z[1]/i*(r/R.y)),c=Math.sqrt((t?15e4:32e4)/((a+1)*(s+1)));c<1&&(a=Math.round(a*c),s=Math.round(s*c)),Re.geometry.dispose(),Re.geometry=new o(2*n,2*r,a,s)}function ft(){ct(),lt();let{bedA:e,bedL:t}=ut(),n={bedA:e,bedL:t,simA:q(X[0],X[1],{wrap:b}),simB:q(X[0],X[1],{wrap:b}),surf:q(Oe[0],Oe[1]),caus:q(Z[0],Z[1]),causT:q(Z[0],Z[1]),hdr:q(G,K),b1:q(G/4,K/4),b1t:q(G/4,K/4),b2:q(G/8,K/8),b2t:q(G/8,K/8)};D=n,N.set(Oe[0],Oe[1]),dt(),$.placeFish(),_.setClearColor(0,0);for(let e of[n.simA,n.simB])_.setRenderTarget(e),_.clear(!0,!1,!1);et.length=0,xt=0,St=0}function pt(e,t){let n=0;if(t){let e=2*z.x,t=2*z.y;for(;n<24&&et.length;){let r=et.shift();if(!r)break;let[i,a,o,s]=r,c=((i-B.x+z.x)/e%1+1)%1,l=((a-B.y+z.y)/t%1+1)%1;ne[n++].set(c,l,o,s)}}w.value=n,ie.value=e.simA.texture,P(ae,e.simB);let r=e.simA;e.simA=e.simB,e.simB=r}function mt(e,t,n=1){Ye.uniforms.uSrc.value=e.texture,Je.set(n/e.width,0),P(Ye,t),Ye.uniforms.uSrc.value=t.texture,Je.set(0,n/e.height),P(Ye,e)}function ht(){_.setClearColor(0,0),[Q.a,Q.n,Q.s].forEach((e,t)=>{$.fishMat.uniforms.uMode.value=t,_.setRenderTarget(e),_.clear(!0,!1,!1),_.render($.fishScene,A)}),mt(Q.s,Q.st,1.4)}function gt(e){M.uniforms.uSim.value=e.simA.texture,P(M,e.surf),De.uniforms.uSurf.value=e.surf.texture,De.uniforms.uBedA.value=e.bedA.texture,_.setRenderTarget(e.caus),_.setClearColor(0,0),_.clear(!0,!1,!1),_.render(Le,A),mt(e.caus,e.causT,.7),Ge.uniforms.uSurf.value=e.surf.texture,Ge.uniforms.uBedA.value=e.bedA.texture,Ge.uniforms.uBedL.value=e.bedL.texture,Ge.uniforms.uCaus.value=e.caus.texture,P(Ge,e.hdr),qe.uniforms.uSrc.value=e.hdr.texture,Ke.set(1/G,1/K),P(qe,e.b1),mt(e.b1,e.b1t),Ze.uniforms.uSrc.value=e.b1.texture,Xe.set(1/e.b1.width,1/e.b1.height),P(Ze,e.b2),mt(e.b2,e.b2t),$e.uniforms.uHDR.value=e.hdr.texture,$e.uniforms.uBloom1.value=e.b1.texture,$e.uniforms.uBloom2.value=e.b2.texture,P($e,null)}let _t=performance.now(),vt=0,yt=0,bt=0,xt=0,St=0,Ct=0,wt=!0,Tt=e=>{let t=D;if(!t)return;let n=Math.min(.1,Math.max(0,(e-_t)/1e3));_t=e,yt+=n,Me.value=yt;let r=n*s.waterSpeed;bt+=r,Ne.value=bt,B.x=(B.x+s.flow.x*r)%(2*z.x),B.y=(B.y+s.flow.y*r)%(2*z.y),st(n),vt+=n;let i=Math.floor(vt*s.simRate);i>4?(i=4,vt=0):vt-=i/s.simRate;for(let e=0;e<i;e++)pt(t,e===0);$.updateFish(n,yt),ht(),gt(t),wt&&(wt=!1,y()),yt>2.5&&Ct<2&&(xt++,St+=n,xt>=90&&(St/xt>.028&&(ke*=.75,Ct++,ft()),xt=0,St=0))},Et=``,Dt=()=>`${x.clientWidth}x${x.clientHeight}x${devicePixelRatio}`,Ot=()=>{window.clearTimeout(O),O=window.setTimeout(()=>{let e=Dt();e!==Et&&(Et=e,ft())},180)};C(window,`resize`,Ot),C(window,`orientationchange`,Ot),C(x,`webglcontextrestored`,()=>{P(Be,ze),ft()}),await h(),Et=Dt(),ft(),await h();let kt=new ee;for(let e of[ae,M,Ge,qe,Ye,Ze,$e])kt.add(new r(j,e));kt.add(new r(Re.geometry,De));for(let e of $.fishScene.children)kt.add(e.clone());return await _.compileAsync(kt,A),oe||(_t=performance.now(),_.setAnimationLoop(Tt)),{destruir:Ie}}catch(e){throw Ie(),e}}x(J);