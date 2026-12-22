import{$ as e,A as t,B as n,Ct as r,D as i,E as a,Et as o,F as s,G as c,H as l,J as u,K as d,N as f,O as p,Q as m,R as h,S as g,St as _,T as v,Tt as y,U as b,V as x,W as S,X as C,Y as w,Z as ee,_ as T,_t as te,a as ne,at as re,b as ie,bt as E,c as D,d as O,dt as k,et as ae,f as oe,ft as se,g as ce,ht as le,i as ue,it as de,j as fe,k as A,l as pe,lt as j,n as me,nt as he,o as ge,ot as _e,p as ve,q as ye,rt as be,s as xe,st as Se,t as Ce,u as M,ut as we,v as Te,vt as Ee,wt as N,x as De,xt as P,y as Oe,z as ke}from"./pagina.DYq77Cbo.js";function Ae(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var je=(()=>{let e=Ae(2027),t=Uint8Array.from({length:256},(e,t)=>t);for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}return Uint8Array.from({length:768},(e,n)=>t[n&255])})(),Me=Float64Array.from({length:256},(e,t)=>Math.cos(t*Math.PI/128)),Ne=Float64Array.from({length:256},(e,t)=>Math.sin(t*Math.PI/128));function Pe(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10),c=r&255,l=je[n&255]+c,u=je[(n&255)+1]+c,d=je[l],f=je[u],p=je[l+1],m=je[u+1],h=Me[d]*i+Ne[d]*a,g=Me[f]*(i-1)+Ne[f]*a,_=Me[p]*i+Ne[p]*(a-1),v=Me[m]*(i-1)+Ne[m]*(a-1),y=h+(g-h)*o;return Math.SQRT2*(y+(_+(v-_)*o-y)*s)}function F(e,t,n,r=3){let i=0,a=.5,o=e+n*19.7,s=t-n*7.3;for(let e=0;e<r;e++)i+=a*Pe(o,s),o=o*2.03+5.1,s=s*2.03+1.7,a*=.5;return i}function Fe(e,t,n,r=2){let i=0,a=.5,o=e+n*19.7,s=t-n*7.3;for(let e=0;e<r;e++){let e=1-Math.abs(Pe(o,s));i+=a*e*e,o=o*2.1+5.1,s=s*2.1+1.7,a*=.5}return i/(1-2*a)}function I(e,t,n){return new T().setRGB(e,t,n,Se)}var Ie=`
  float azar13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float ruido3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(azar13(i), azar13(i + vec3(1.0, 0.0, 0.0)), f.x),
                   mix(azar13(i + vec3(0.0, 1.0, 0.0)), azar13(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
               mix(mix(azar13(i + vec3(0.0, 0.0, 1.0)), azar13(i + vec3(1.0, 0.0, 1.0)), f.x),
                   mix(azar13(i + vec3(0.0, 1.0, 1.0)), azar13(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
  }
`,Le=-1.6,Re=2.3,ze=.17,Be=.021,Ve=7.5,He=n.degToRad(30),Ue=1.1,We=9.81,Ge=[-1926,1943],Ke=.045,qe=.1,Je=.12,Ye=1.6,Xe=.22,Ze=.78,Qe=5.5,$e=.75,et=7.3,tt=4.6,nt={elevacion:52,azimut:-35},rt=.4,it={x:-430,z:-1150},at={desde:-250,ancho:580,alto:90},ot={distanciaIda:102,distanciaVuelta:130,mitadTramo:60,salida:34,viento:7,vientoX:Math.SQRT1_2,vientoZ:Math.SQRT1_2},st={...ot,mitadTramo:42,salida:12},ct=8;function lt(e,t,r,i){if(e===null||e.trim()===``)return t;let a=Number(e);return Number.isFinite(a)?n.clamp(a,r,i):t}function ut(e){return{velocidad:lt(e.get(`vel`),1,0,ct),inicio:lt(e.get(`t`),0,0,86400),olas:lt(e.get(`olas`),1,.4,1.6)}}var dt=9.81,ft=(2*Xe/(3*Je))**3,pt=ft**(2/3),mt=1.5/Math.sqrt(dt*Xe),ht=dt*Qe/(2*Math.PI),gt=(ht*ht/(dt*Xe))**1.5-ft,_t=mt*((gt+ft)**(2/3)-pt),vt=dt*Je*1.25,yt=e=>e-Math.floor(e),bt=e=>Math.min(1,Math.max(0,e)),xt=(e,t,n)=>e+(t-e)*n,St=(e,t,n)=>{let r=bt((n-e)/(t-e));return r*r*(3-2*r)};function Ct(e){return e<0?Ye*(1-Math.exp(e*Je/Ye)):-Xe*((e+ft)**(2/3)-pt)}var wt=Le-Ct(-14);function Tt(e){return Math.max(-Ct(e),0)}function Et(e){return Math.min(Xe*(Math.max(e,0)+ft)**(2/3),ht*ht/dt)}function Dt(e){return e<0?e/Math.sqrt(dt*Xe*pt):e<gt?mt*((e+ft)**(2/3)-pt):_t+(e-gt)/ht}function Ot(e){let t=yt(e*.1031);return t*=t+33.33,t*=t+t,yt(t)}function kt(e){let t=Math.floor(e),n=yt(e),r=n*n*(3-2*n);return Ot(t)+(Ot(t+1)-Ot(t))*r}function At(e,t){return 2.2*(2*kt(e/47+.011*t+3.1)-1)+.7*(2*kt(e/13+.02*t+8.7)-1)+.35*(2*kt(e/5.3+.03*t+5.9)-1)+.6*Math.sin(2*Math.PI*t/71)}function jt(e,t=1){let n=.5+.5*Math.sin(2*Math.PI*e/et+1.7);return $e*t*(.72+.56*n)*(.85+.3*Ot(e*1.37+.11))}function Mt(e,t,n=1){let r=97.3*Ot(e*.73+5.3);return jt(e,n)*(1+.3*(2*kt(t/29+r)-1)+.12*(2*kt(t/9+1.7*r)-1))}function Nt(e,t){return((1+Math.cos(Math.PI*bt(e)))/2)**t}function Pt(e){return 1/Math.sqrt(Math.PI*(e+.25))}function Ft(e,t,n,r=1){let i=(5/Et(n))**.25,a=Mt(e,t,r)*i,o=Ze*Tt(n),s=a/Math.max(o,1e-4),c=a/(1+s**4)**.25,l=bt(s),u=St(.92,1.12,s);return{altura:c,afilado:xt(1+2.3*l*l,1.5,u),rotura:s,rota:u,seno:xt(.5+.34*l*l*l,.9,u)}}function It(e,t,n){return(n+Dt(t)+At(e,n))/Qe}function Lt(e,t,n,r=1){let i=It(e,t,n),a=Math.floor(i),o=i-a,s=Ft(a,e,t,r),c=Ft(a+1,e,t,r);return(o<c.seno?s.altura*Nt(o/c.seno,s.afilado):c.altura*Nt((1-o)/(1-c.seno),c.afilado))-xt(s.altura*Pt(s.afilado),c.altura*Pt(c.afilado),o)}function Rt(e,t,n=1){let r=tt*(Mt(e,t,n)/$e)**.8*(1+.1*Math.cos(2*Math.PI*t/16+1.3*e)),i=Math.sqrt(2*r/vt);return{alcance:r,subida:i,bajada:1.5*i}}function zt(e=1){return 1.1*tt*(1.472*1.42*e)**.8}function Bt(e,t,n){let r=e*Qe-Dt(n);for(let i=0;i<2;i++)r=e*Qe-Dt(n)-At(t,r);return r}function Vt(e,t,n=1){let r=0,i=400;for(let a=0;a<40;a++){let a=(r+i)/2;Ft(e,t,a,n).rotura>=1?r=a:i=a}return(r+i)/2}function Ht(e,t=1){let n=Vt(e,0,t);return{ola:e,rompe:Bt(e,0,n),distancia:n,altura:Ze*Tt(n),orilla:Bt(e,0,0),ascenso:Rt(e,0,t)}}var Ut=`
  uniform vec3 uSolDir;
  uniform vec3 uSolColor;
  uniform samplerCube uCieloCalima;
  uniform vec4 uNiebla;
  uniform vec3 uColorBruma;
  vec3 atmosfera(vec3 color, vec3 pos, float factorBruma) {
    vec3 rayo = pos - cameraPosition;
    float d = length(rayo);
    vec3 rd = rayo / max(d, 1e-4);
    // Bruma: densidad exponencial que crece al bajar hacia las nubes (integral analítica)
    float b = uNiebla.y;
    float k = b * rd.y;
    float densidadCamara = uNiebla.x * exp(-b * (cameraPosition.y - uNiebla.w));
    float tauBruma = abs(k) > 1e-6
      ? densidadCamara * (1.0 - exp(min(-k * d, 60.0))) / k
      : densidadCamara * d;
    tauBruma *= factorBruma;
    float tauCalima = uNiebla.z * d;
    float tau = max(tauBruma + tauCalima, 1e-6);
    vec3 colorCalima = textureCube(uCieloCalima, normalize(vec3(rd.x, abs(rd.y) * 0.15 + 0.04, rd.z))).rgb;
    vec3 dispersion = (tauBruma * uColorBruma + tauCalima * colorCalima) / tau;
    return mix(dispersion, color, exp(-tau));
  }
`;function Wt(e){let{direccionSol:t,colorSol:n,cuboCalima:r}=e,i=e.luzSol.intensity,a={uSolDir:{value:t},uSolColor:{value:n.clone().multiplyScalar(i)},uCieloCalima:{value:r.texture},uNiebla:{value:new _(3e-5,.0067,3e-5,wt)},uColorBruma:{value:new T(.62,.9,1.15)}};return{uniformesAtmosfera:a,conAtmosfera:(e,t,n={})=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,a,n.uniformes);let t=`varying vec3 vPosAtm;
`+(n.declaracionesVertex??``)+e.vertexShader.replace(`#include <fog_vertex>`,`#include <fog_vertex>
          vec4 posAtm = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            posAtm = instanceMatrix * posAtm;
          #endif
          vPosAtm = (modelMatrix * posAtm).xyz;
          ${n.vertex??``}`);n.beginVertex&&(t=t.replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${n.beginVertex}`)),e.vertexShader=t;let r=`varying vec3 vPosAtm;
`+Ut+Ie+(n.declaracionesFragment??``)+e.fragmentShader;r=r.replace(`#include <fog_fragment>`,`#include <fog_fragment>
        gl_FragColor.rgb = atmosfera(gl_FragColor.rgb, vPosAtm, 1.0);`),e.fragmentShader=n.fragment?n.fragment(r):r},e.customProgramCacheKey=()=>t,e)}}var Gt=class e extends l{constructor(){let t=e.SkyShader,n=new k({name:t.name,uniforms:Ee.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new pe(1,1,1),n),this.isSky=!0}};Gt.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new P},up:{value:new P(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Kt(e,t,n){let r=t.getCenter(new P);e.target.position.copy(r),e.position.copy(r).addScaledVector(n,6e3);let i=e.shadow.camera;i.position.copy(e.position),i.lookAt(r),i.updateMatrixWorld();let a=new P(1/0,1/0,1/0),o=a.clone().negate(),s=new P;for(let e=0;e<8;e++)s.set(e&1?t.max.x:t.min.x,e&2?t.max.y:t.min.y,e&4?t.max.z:t.min.z),s.applyMatrix4(i.matrixWorldInverse),a.min(s),o.max(s);Object.assign(i,{left:a.x,right:o.x,bottom:a.y,top:o.y,near:-o.z-50,far:-a.z+50}),i.updateProjectionMatrix()}var qt=`vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );`,Jt=`vec3 retColor = 0.48 * sqrt( texColor );`,Yt=`
  vec3 suelo = mix(vec3(0.09, 0.18, 0.22), vec3(0.75, 0.5, 0.32), smoothstep(-0.25, -0.7, direction.y));
  retColor = mix(retColor, suelo, smoothstep(0.0, -0.04, direction.y));`;function Xt(e,t){let r=n.degToRad(t),i=n.degToRad(e);return new P(-Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i))}function Zt(e,t){let{escena:i,esMovil:a,lejano:o,registro:s}=e,c=Xt(nt.elevacion,nt.azimut);function l(e,t){let n=e.material;if(!n.fragmentShader.includes(qt))throw Error(`No se encuentra el color final del cielo de three.js.`);n.fragmentShader=n.fragmentShader.replace(qt,Jt);let r=n.uniforms;return r.turbidity.value=5,r.rayleigh.value=.45,r.mieCoefficient.value=.006,r.mieDirectionalG.value=.8,r.sunPosition.value.copy(c),e.scale.setScalar(t),e.frustumCulled=!1,e}i.add(o(l(new Gt,1e3)));let u=new Gt;u.material.fragmentShader=u.material.fragmentShader.replace(`L0 += ( vSunE * 19000.0 * Fex ) * sundisk;`,``),s.registrar(u.geometry),s.registrar(u.material),l(u,10),u.material.fragmentShader=u.material.fragmentShader.replace(Jt,Jt+Yt);let d=new j;d.add(u);let f=s.registrar(new r(64,{type:A})),p=new Oe(.1,100,f),m=null;s.registrar({dispose:()=>m?.dispose()});function h(){let e=new w(t);m?.dispose(),m=e.fromScene(d,0,.1,100),i.environment=m.texture,e.dispose(),p.update(t,d),y.shadow.needsUpdate=!0}i.environmentIntensity=.75;let _=I(1,.97,.92),v=new g(_,4.6);v.castShadow=!0,v.shadow.mapSize.setScalar(a?1024:2048),Object.assign(v.shadow.camera,{left:-1.8,right:1.8,top:1.8,bottom:-1.8,near:1,far:60}),v.shadow.camera.updateProjectionMatrix(),v.shadow.bias=-5e-4,v.shadow.normalBias=.012,i.add(v,v.target);let y=o(new g(_,v.intensity));y.position.copy(c).multiplyScalar(1e3),y.castShadow=!0,y.shadow.mapSize.setScalar(a?1024:2048),y.shadow.autoUpdate=!1,y.shadow.camera.layers.set(1),y.shadow.bias=-4e-4,y.shadow.normalBias=1.2,i.add(y,y.target);let b=new le(I(1,.95,.88),190,0,n.degToRad(17),.6,2);return h(),{direccionSol:c,colorSol:_,cuboCalima:f,luzSol:v,luzSolLejos:y,luzRelleno:b,regenerar:h}}function Qt(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new O,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=$t(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=$t(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function $t(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new M(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var en=new P(1,0,0);function tn(e,t,n,r,i){let a=new P(e*n,t*r,-1);return a.applyAxisAngle(en,i),a}function nn(e,t,n){let{MathUtils:r}=o,i=e/t,a=r.smoothstep(i,.55,1.5),s=r.lerp(60,42,a),c=r.degToRad(-6),l=r.degToRad(r.lerp(4,0,a)),u=Math.tan(r.degToRad(s/2)),d=u*i,f=r.lerp(.8,.6,a),p=Ve*Math.sin(He)+Re/2/(d*f),m=tn(0,-.08,d,u,c).normalize().multiplyScalar(p),h=new P(0,m.y+Ve,m.z),g=Ve+.15,_=Math.sqrt(We/g)/(1+He**2/16)/Ue,v=n/(p*d);return{aspecto:i,t:a,fovVertical:s,cabeceo:c,guinada:l,tanV:u,tanH:d,distancia:p,reposo:m,pivote:h,omega:_,xEntrada:Math.min(1.02,r.lerp(1.02,v*1.5,a))}}function rn(e,t,n=1/0){let r=-1/0;for(let i=0;i<t.length;i+=2){let a=(i+2)%t.length,o=t[i],s=t[i+1],c=t[a],l=t[a+1];if((o-e)*(c-e)>0||o===c)continue;let u=s+(l-s)*(e-o)/(c-o);u>r&&u<n&&(r=u)}return r}var an={texto:`madialeva`,em:1e3,caja:{minX:-2104,maxX:2103,minY:-6,maxY:713},piezas:[{exterior:[-80,555,-65,560,-52,567,-39,577,-29,589,-22,603,-17,617,-16,633,-17,649,-22,664,-29,677,-39,690,-52,700,-65,707,-80,712,-96,713,-112,712,-126,707,-140,700,-152,690,-162,677,-169,664,-174,649,-175,633,-174,617,-169,603,-162,589,-152,577,-140,567,-126,560,-112,555,-96,554],agujeros:[]},{exterior:[516,141,507,125,498,111,487,100,481,95,475,92,469,89,463,87,456,85,449,85,439,86,431,88,424,91,418,96,414,102,411,109,409,118,408,128,409,145,484,500,340,500,329,447,329,454,328,465,324,475,318,483,309,491,298,497,284,502,267,504,248,505,228,504,209,501,190,497,173,491,156,483,139,473,123,462,109,449,94,434,81,419,69,403,57,386,47,368,37,350,28,330,21,311,14,290,8,270,3,250,-2,231,-5,212,-7,192,-9,174,-9,147,-10,144,-20,129,-32,116,-45,105,-58,97,-72,93,-86,91,-96,92,-105,93,-112,96,-117,100,-122,104,-125,111,-126,119,-127,128,-126,145,-51,500,-195,500,-263,179,-270,160,-277,143,-286,128,-295,115,-306,105,-318,97,-330,93,-344,91,-354,92,-363,93,-370,96,-375,100,-380,104,-383,111,-384,119,-385,128,-384,145,-266,700,-414,680,-463,450,-464,465,-468,475,-474,483,-483,491,-494,497,-508,502,-525,504,-544,505,-564,504,-583,501,-602,497,-619,491,-636,483,-653,473,-669,462,-683,449,-698,434,-711,419,-723,403,-735,386,-745,368,-755,350,-764,330,-771,311,-778,290,-784,270,-789,250,-794,231,-797,212,-799,192,-801,174,-801,155,-801,144,-811,125,-820,111,-831,100,-837,95,-843,92,-849,89,-855,87,-862,85,-869,85,-879,86,-887,88,-894,91,-900,96,-904,102,-907,109,-909,118,-910,128,-909,145,-834,500,-978,500,-989,447,-989,454,-990,465,-994,475,-1e3,483,-1009,491,-1020,497,-1034,502,-1051,504,-1070,505,-1090,504,-1109,501,-1128,497,-1145,491,-1162,483,-1179,473,-1195,462,-1209,449,-1224,434,-1237,419,-1249,403,-1261,386,-1271,368,-1281,350,-1290,330,-1297,311,-1304,290,-1310,270,-1315,250,-1320,231,-1323,212,-1325,192,-1327,174,-1327,150,-1332,140,-1341,125,-1350,113,-1360,103,-1371,96,-1384,92,-1398,91,-1408,92,-1417,94,-1424,97,-1429,102,-1433,108,-1436,115,-1437,124,-1438,133,-1436,153,-1431,180,-1405,287,-1397,327,-1392,360,-1390,376,-1390,391,-1390,405,-1392,418,-1394,430,-1397,441,-1402,451,-1407,460,-1413,469,-1420,476,-1428,483,-1436,488,-1445,493,-1455,497,-1466,500,-1477,502,-1489,504,-1501,504,-1522,503,-1541,499,-1560,492,-1578,483,-1595,471,-1611,456,-1626,439,-1640,419,-1645,439,-1652,457,-1656,464,-1662,471,-1667,478,-1673,484,-1680,489,-1687,493,-1695,497,-1704,500,-1722,504,-1743,505,-1760,504,-1777,501,-1793,497,-1809,491,-1824,483,-1838,473,-1852,461,-1865,448,-1854,500,-1998,500,-2104,0,-1960,0,-1892,321,-1885,341,-1878,359,-1869,375,-1859,389,-1849,400,-1837,408,-1831,410,-1825,412,-1818,414,-1811,414,-1804,413,-1798,411,-1793,408,-1788,403,-1785,397,-1783,389,-1781,380,-1781,370,-1782,357,-1857,0,-1713,0,-1645,321,-1638,341,-1631,358,-1622,374,-1613,388,-1603,399,-1591,407,-1586,409,-1580,411,-1573,413,-1567,413,-1559,412,-1551,410,-1545,406,-1540,400,-1536,393,-1533,384,-1532,374,-1531,362,-1533,338,-1538,307,-1553,238,-1560,206,-1571,155,-1575,129,-1576,107,-1576,95,-1574,84,-1572,73,-1569,63,-1565,53,-1560,44,-1554,35,-1547,27,-1540,19,-1531,12,-1522,7,-1511,2,-1499,-1,-1486,-4,-1473,-5,-1458,-6,-1445,-5,-1432,-4,-1419,-1,-1407,3,-1394,9,-1382,15,-1370,23,-1357,32,-1346,42,-1334,55,-1323,70,-1316,80,-1312,68,-1306,55,-1298,43,-1289,33,-1279,24,-1269,16,-1258,9,-1246,4,-1234,-1,-1221,-4,-1208,-5,-1194,-6,-1182,-6,-1170,-4,-1159,-2,-1148,0,-1138,4,-1128,8,-1119,14,-1109,20,-1092,33,-1076,49,-1060,66,-1045,86,-1041,65,-1038,55,-1035,46,-1031,38,-1026,31,-1021,24,-1014,18,-1008,12,-1001,7,-993,3,-985,0,-976,-3,-967,-5,-947,-6,-933,-5,-920,-4,-906,-1,-892,4,-878,9,-865,16,-851,23,-837,33,-824,43,-811,56,-799,71,-791,83,-786,68,-780,55,-772,43,-763,33,-753,24,-743,16,-732,9,-720,4,-708,-1,-695,-4,-682,-5,-668,-6,-656,-6,-644,-4,-633,-2,-622,1,-612,4,-602,9,-592,14,-582,20,-565,34,-549,50,-534,67,-520,86,-516,66,-509,49,-505,41,-500,34,-495,28,-488,22,-482,17,-475,12,-467,9,-459,6,-442,1,-422,0,-405,1,-388,3,-372,6,-357,11,-342,17,-328,25,-315,34,-302,45,-289,57,-278,70,-269,82,-267,73,-264,62,-259,51,-254,41,-248,32,-241,24,-234,17,-226,11,-217,6,-207,2,-197,-2,-187,-4,-176,-6,-164,-6,-150,-5,-135,-4,-121,-1,-107,4,-92,9,-78,16,-63,23,-49,33,-35,43,-21,56,-8,71,0,84,6,68,12,55,20,43,29,33,39,24,49,16,60,9,72,4,84,-1,97,-4,110,-5,124,-6,136,-6,148,-4,159,-2,170,0,180,4,190,8,199,14,209,20,226,33,242,49,258,66,273,86,277,65,280,55,283,46,287,38,292,31,297,24,304,18,310,12,317,7,325,3,333,0,342,-3,351,-5,371,-6,385,-5,398,-4,412,-1,426,4,440,9,453,16,467,23,481,33,494,43,507,56,519,71,525,80,526,73,529,62,534,51,539,41,545,32,552,24,559,17,567,11,576,6,586,2,596,-2,606,-4,617,-6,629,-6,643,-5,658,-4,672,-1,686,4,701,9,715,16,730,23,744,33,758,43,772,56,785,71,794,84,800,67,807,54,815,43,825,33,836,23,848,16,860,9,874,4,889,-1,905,-4,922,-5,940,-6,960,-5,980,-3,1e3,1,1019,6,1037,12,1056,20,1073,29,1091,40,1108,53,1124,66,1140,81,1156,98,1172,117,1173,98,1174,84,1177,72,1180,60,1185,50,1190,40,1197,31,1205,24,1213,17,1222,11,1232,6,1243,1,1255,-2,1268,-4,1281,-6,1295,-6,1318,-5,1341,-1,1362,4,1382,12,1402,22,1420,35,1438,49,1454,66,1469,84,1484,104,1497,124,1510,146,1522,171,1522,155,1523,135,1524,116,1527,99,1532,83,1537,68,1543,55,1551,43,1560,33,1570,24,1580,16,1591,9,1603,4,1615,-1,1628,-4,1641,-5,1655,-6,1667,-6,1679,-4,1690,-2,1701,0,1711,4,1721,8,1730,14,1740,20,1757,33,1773,49,1789,66,1804,86,1808,65,1811,55,1814,46,1818,38,1823,31,1828,24,1835,18,1841,12,1848,7,1856,3,1864,0,1873,-3,1882,-5,1902,-6,1916,-5,1929,-4,1943,-1,1957,4,1971,9,1984,16,1998,23,2012,33,2025,43,2038,56,2050,71,2062,88,2073,108,2083,129,2093,153,2103,179,2061,179,2054,159,2047,141,2038,125,2029,111,2018,100,2012,95,2006,92,2e3,89,1994,87,1987,85,1980,85,1970,86,1962,88,1955,91,1949,96,1945,102,1942,109,1940,118,1939,128,1940,145,2015,500,1871,500,1860,447,1860,454,1859,465,1855,475,1849,483,1840,491,1829,497,1815,502,1798,504,1779,505,1759,504,1740,501,1721,497,1704,491,1687,483,1670,473,1654,462,1640,449,1625,434,1612,419,1600,403,1588,386,1576,364,1578,387,1580,410,1580,433,1579,451,1576,468,1572,482,1565,496,1561,501,1556,506,1551,510,1546,514,1539,517,1532,518,1525,520,1517,520,1502,519,1490,516,1479,512,1471,505,1464,497,1459,488,1456,477,1455,466,1456,457,1457,448,1460,439,1465,431,1470,424,1476,419,1483,416,1491,415,1500,416,1510,418,1519,421,1521,423,1523,425,1522,395,1517,362,1510,326,1499,287,1486,248,1471,213,1454,179,1436,149,1426,135,1415,124,1405,114,1394,106,1384,99,1373,95,1361,92,1350,91,1342,92,1335,93,1329,96,1325,99,1321,104,1318,110,1317,116,1316,124,1317,139,1321,160,1393,500,1249,500,1181,179,1158,155,1137,135,1116,117,1097,103,1087,97,1076,92,1065,88,1054,84,1042,82,1030,80,1017,78,1004,78,986,79,971,82,959,88,954,91,949,96,945,100,942,106,939,113,936,121,933,139,932,162,934,202,964,206,992,212,1020,222,1047,235,1060,242,1072,250,1084,258,1095,268,1105,277,1115,288,1124,299,1132,310,1140,322,1146,334,1152,347,1156,359,1160,372,1162,386,1164,399,1164,413,1164,425,1162,436,1160,446,1157,455,1153,464,1149,472,1143,479,1137,485,1129,491,1121,496,1112,500,1102,503,1091,506,1080,508,1054,509,1031,508,1009,505,988,500,968,494,949,485,932,475,915,463,899,449,884,433,871,417,858,400,847,382,836,364,827,345,818,325,811,305,799,264,791,226,786,188,784,170,784,147,783,144,773,129,761,116,748,105,735,97,721,93,707,91,697,92,688,93,681,96,676,100,671,104,668,111,667,119,666,128,667,145,785,700,637,680,530,179,523,159],agujeros:[[951,289,962,326,975,360,992,393,1e3,408,1009,421,1018,431,1026,440,1035,447,1044,452,1053,455,1062,456,1068,455,1073,453,1077,450,1081,446,1083,440,1085,433,1087,425,1087,415,1086,395,1082,375,1075,356,1067,337,1055,319,1043,303,1028,289,1013,276,996,265,978,258,960,252,942,250],[1710,92,1701,95,1692,99,1685,105,1681,109,1678,114,1674,128,1671,146,1670,169,1671,195,1675,223,1680,253,1688,285,1698,316,1710,345,1723,372,1738,397,1746,407,1755,417,1763,425,1772,431,1781,436,1791,440,1800,442,1810,443,1820,442,1828,440,1835,436,1841,431,1845,424,1849,418,1850,411,1851,405,1803,179,1798,160,1790,142,1781,127,1770,115,1757,104,1745,97,1732,92,1720,91],[179,92,170,95,161,99,154,105,150,109,147,114,143,128,140,146,139,169,140,195,144,223,149,253,157,285,167,316,179,345,192,372,207,397,215,407,224,417,232,425,241,431,250,436,260,440,269,442,279,443,289,442,297,440,304,436,310,431,314,424,318,418,319,411,320,405,272,179,267,160,259,142,250,127,239,115,226,104,214,97,201,92,189,91],[-613,92,-622,95,-631,99,-638,105,-642,109,-645,114,-649,128,-652,146,-653,169,-652,195,-648,223,-643,253,-635,285,-625,316,-613,345,-600,372,-585,397,-577,407,-568,417,-560,425,-551,431,-542,436,-532,440,-523,442,-513,443,-505,442,-498,441,-492,438,-487,434,-482,429,-478,423,-475,416,-472,408,-521,179,-521,174,-526,156,-534,139,-543,125,-554,113,-567,103,-579,97,-591,92,-603,91],[-1139,92,-1148,95,-1157,99,-1164,105,-1168,109,-1171,114,-1175,128,-1178,146,-1179,169,-1178,195,-1174,223,-1169,253,-1161,285,-1151,316,-1139,345,-1126,372,-1111,397,-1103,407,-1094,417,-1086,425,-1077,431,-1068,436,-1058,440,-1049,442,-1039,443,-1029,442,-1021,440,-1014,436,-1008,431,-1004,424,-1e3,418,-999,411,-998,405,-1046,179,-1051,160,-1059,142,-1068,127,-1079,115,-1092,104,-1104,97,-1117,92,-1129,91]]}]};function on(e,t){let n=e.getAttribute(`position`).array,r=n.length/3,i=r/3,a=new Float32Array(i*3),o=new Float64Array(r),s=new Map,c=131072;for(let e=0;e<i;e++){let t=e*9,r=n[t+6]-n[t+3],i=n[t+7]-n[t+4],l=n[t+8]-n[t+5],u=n[t]-n[t+3],d=n[t+1]-n[t+4],f=n[t+2]-n[t+5],p=i*f-l*d,m=l*u-r*f,h=r*d-i*u,g=Math.sqrt(p*p+m*m+h*h)||1;a[e*3]=p/g,a[e*3+1]=m/g,a[e*3+2]=h/g;for(let r=0;r<3;r++){let i=t+r*3,a=Math.round(n[i]*10)+65536+(Math.round(n[i+1]*10)+65536)*c+(Math.round(n[i+2]*10)+65536)*c*c;o[e*3+r]=a;let l=s.get(a);l?l.push(e):s.set(a,[e])}}let l=Math.cos(t),u=new Float32Array(r*3);for(let e=0;e<r;e++){let t=e/3|0,n=a[t*3],r=a[t*3+1],i=a[t*3+2],c=0,d=0,f=0;for(let t of s.get(o[e])??[]){let e=a[t*3],o=a[t*3+1],s=a[t*3+2];n*e+r*o+i*s>l&&(c+=e,d+=o,f+=s)}let p=Math.sqrt(c*c+d*d+f*f)||1;u[e*3]=c/p,u[e*3+1]=d/p,u[e*3+2]=f/p}e.setAttribute(`normal`,new M(u,3))}function sn(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);if(t){t.fillStyle=`#b39a74`,t.fillRect(0,0,128,128);let e=Ae(77);for(let n=0;n<260;n++){let n=e()*128,r=120+e()*110;t.strokeStyle=`rgba(${r|0}, ${r*.86|0}, ${r*.64|0}, ${.35+e()*.5})`,t.lineWidth=.5+e()*1.6;for(let e of[-128,0,128])t.beginPath(),t.moveTo(-10,n+e),t.lineTo(138,n+e+46),t.stroke()}}let n=new ve(e);return n.colorSpace=Se,n.wrapS=n.wrapT=_e,n.anisotropy=4,n}function cn(e,t){let{escena:r,esMovil:i,conAtmosfera:o,registro:s}=e,u=an,f=u.piezas.reduce((e,t)=>t.exterior.length>e.exterior.length?t:e),m=Re/(u.caja.maxX-u.caja.minX),h=o(new c({color:16777215,roughness:.5,clearcoat:.55,clearcoatRoughness:.22}),`madera`,{declaracionesVertex:`varying vec3 vPosObjeto;
`,vertex:`vPosObjeto = position;`,declaracionesFragment:`
        varying vec3 vPosObjeto;
        vec3 madera(vec3 p, out float veta) {
          vec3 q = vec3(p.x, p.y + p.x * 0.04, p.z) + vec3(0.0, 0.62, -0.02);
          float distorsion = ruido3(p * vec3(0.8, 5.0, 5.0)) * 6.0 + ruido3(p * vec3(2.5, 14.0, 14.0)) * 1.4;
          float r = length(q.yz) * 95.0 + distorsion;
          float anillo = fract(r);
          float nitidez = 1.0 - smoothstep(0.2, 0.65, fwidth(r));
          veta = smoothstep(0.62, 0.93, anillo) * (1.0 - smoothstep(0.94, 1.0, anillo)) * nitidez;
          float fibras = ruido3(p * vec3(4.0, 240.0, 240.0)) * 0.6 + ruido3(p * vec3(1.5, 70.0, 70.0)) * 0.4;
          float tono = ruido3(p * vec3(0.5, 9.0, 9.0)) * 0.6 + ruido3(p * vec3(0.2, 3.0, 3.0)) * 0.4;
          vec3 claro = mix(vec3(0.4, 0.21, 0.085), vec3(0.58, 0.33, 0.14), tono);
          vec3 c = mix(claro, claro * vec3(0.5, 0.45, 0.4), veta * 0.75 + 0.12 * nitidez * (1.0 - nitidez));
          c *= 0.88 + 0.14 * fibras;
          return c;
        }
      `,fragment:e=>e.replace(`#include <color_fragment>`,`#include <color_fragment>
          float vetaMadera;
          diffuseColor.rgb *= madera(vPosObjeto, vetaMadera);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
          roughnessFactor = clamp(roughnessFactor + vetaMadera * 0.18, 0.0, 1.0);`)}),g=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new E(e[n],e[n+1]));return t},_=u.piezas.map(e=>{let t=new se(g(e.exterior));return t.holes=e.agujeros.map(e=>new C(g(e))),t}),y=ze/m,b=new v(_,{depth:y-48,bevelEnabled:!0,bevelThickness:24,bevelSize:15,bevelSegments:5,curveSegments:1});b.translate(0,-500,-(y-48)/2),on(b,n.degToRad(40)),b.scale(m,m,m);let x=s.registrar(sn()),S=o(new c({color:14205856,map:x,bumpMap:x,bumpScale:1.4,roughness:.92,sheen:.6,sheenRoughness:.75,sheenColor:I(1,.86,.66)}),`cuerda`),w=o(new d({color:I(.86,.68,.38),metalness:1,roughness:.32}),`laton`);function ee(e,t=Be){let n=t*.52,r=t*.5,o=t*7.5,s=i?9:12,c=Math.max(6,Math.ceil(e/o*s)),l=[],u=new P,d=new P,f=new P,p=new P;for(let i=0;i<3;i++){let s=[],m=[],h=[],g=[];for(let a=0;a<=c;a++){let l=-e*(a/c),g=-l/o*Math.PI*2+i*Math.PI*2/3;u.set(Math.cos(g),0,Math.sin(g));let _=Math.PI*2*r/o;d.set(-Math.sin(g)*_,-1,Math.cos(g)*_).normalize(),f.crossVectors(d,u).normalize();for(let e=0;e<=7;e++){let i=e/7*Math.PI*2;p.copy(u).multiplyScalar(Math.cos(i)).addScaledVector(f,Math.sin(i)),s.push(u.x*r+p.x*n,l+p.y*n,u.z*r+p.z*n),m.push(p.x,p.y,p.z),h.push(-l/(t*9),e/7)}}for(let e=0;e<c;e++)for(let t=0;t<7;t++){let n=e*8+t,r=n+7+1;g.push(n,n+1,r,r,n+1,r+1)}let _=new O;_.setAttribute(`position`,new a(s,3)),_.setAttribute(`normal`,new a(m,3)),_.setAttribute(`uv`,new a(h,2)),_.setIndex(g),l.push(_)}return Qt(l)}let T=new p;r.add(T),t.position.set(0,1.6,6),T.add(t),r.add(t.target);let ne=new p;T.add(ne);let re=new l(b,h);re.castShadow=re.receiveShadow=!0,ne.add(re);let D=u.piezas.find(e=>e!==f&&e.agujeros.length===0);if(D){let e=1/0,t=-1/0,n=1/0;for(let r=0;r<D.exterior.length;r+=2)e=Math.min(e,D.exterior[r]),t=Math.max(t,D.exterior[r]),n=Math.min(n,D.exterior[r+1]);let r=e+(t-e)*.42,i=rn(r-12,f.exterior,n),a=(n-i+60)*m,o=new l(new ie(.0045,.0045,a,8),w);o.position.set(r*m,((n+i)/2-500)*m,0),o.rotation.z=.08,ne.add(o)}return{marco:T,asiento:ne,enganches:Ge.map(e=>{let t=rn(e,f.exterior),n=new P(e*m,(t-500)*m,0),r=new p;r.position.copy(n);let i=new l(new ie(.016,.016,.004,16),w);i.position.y=.002;let a=new l(new ie(.0055,.0055,.02,8),w);a.position.y=.012;let o=new l(new te(.019,.0052,8,22),w);o.position.y=.022+.019,o.rotation.y=Math.PI/2,r.add(i,a,o);for(let e of r.children)e.castShadow=!0;ne.add(r);let s=new p;s.position.copy(n).add(new P(0,Ke,0));let c=new l(new te(.032,Be*.62,8,26),S);c.position.y=.028;let u=new l(new ie(Be*1.25,Be*1.25,.05,12),S);u.position.y=.085,s.add(c,u);for(let e of s.children)e.castShadow=!0;ne.add(s);let d=new l(new O,S);return d.castShadow=!0,d.frustumCulled=!1,T.add(d),{base:n,lazo:s,cuerda:d,anclaje:new P,local:new P,longitud:1}}),crearGeometriaCuerda:ee}}function ln(e,t,n){performance.measure(`columpio:${e}`,{start:t,end:n})}function un(e={}){let t=e.ceder??ue,n=e.medir??ln,r=e.reloj??(()=>performance.now());return async(i,a)=>{e.senal?.throwIfAborted();let o=r(),s=await a();return n(i,o,r()),await t(),s}}function dn(e,t=e=>requestAnimationFrame(e),n=e=>cancelAnimationFrame(e)){let r=null;return{programar:()=>{r===null&&(r=t(()=>{r=null,e()}))},cancelar:()=>{r!==null&&(n(r),r=null)}}}var fn=9.81;function L(e){if(!Number.isFinite(e))throw Error(`Constante no válida para GLSL: ${e}`);let t=String(Number(e.toPrecision(9)));return/[.e]/.test(t)?t:`${t}.0`}var pn=`
  const float PI_OLAS = 3.14159265;
  const float PERIODO = ${L(Qe)};
  const float NIVEL_MAR = ${L(wt)};
  const float D_ORILLA = ${L(14)};
  const float PENDIENTE = ${L(Je)};
  const float BERMA = ${L(Ye)};
  const float PERFIL_A = ${L(Xe)};
  const float S0 = ${L(ft)};
  const float S0_23 = ${L(ft**(2/3))};
  const float K_VIAJE = ${L(1.5/Math.sqrt(fn*Xe))};
  const float C_ORILLA = ${L(Math.sqrt(fn*Xe*ft**(2/3)))};
  const float S_HONDO = ${L(gt)};
  const float T_HONDO = ${L(Dt(gt))};
  const float C_HONDO = ${L(ht)};
  const float H_HONDO = ${L(ht*ht/fn)};
  const float PROF_REF = ${L(5)};
  const float INDICE = ${L(Ze)};
  const float ALTURA_OLA = ${L($e)};
  const float OLAS_SERIE = ${L(et)};
  const float ASCENSO_MEDIO = ${L(tt)};
  const float FRENO = ${L(vt)};
  const float SIN_OLAS = ${L(-1)};
  const float ALCANCE_MAXIMO = ${L(zt())};

  uniform float uTiempo;
  uniform float uEscalaOlas;

  float azar11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }
  float ruido1(float x) {
    float i = floor(x);
    float u = fract(x);
    u = u * u * (3.0 - 2.0 * u);
    return mix(azar11(i), azar11(i + 1.0), u);
  }

  // Altura de la arena sobre el nivel medio, sin los detalles a lo largo de la playa
  float elevacionBase(float s) {
    return s < 0.0
      ? BERMA * (1.0 - exp(s * PENDIENTE / BERMA))
      : -PERFIL_A * (pow(max(s, 0.0) + S0, 2.0 / 3.0) - S0_23);
  }
  // Con cúspides en la zona de ascenso y suaves ondulaciones a lo largo de la playa
  float elevacionArena(vec2 p) {
    float z = (p.y + 3.0) / 3.2;
    float zona = exp(-z * z);
    float cuspides = 0.045 * cos(6.2831853 * p.x / 16.0 + 0.7) * zona;
    float ondulacion = 0.07 * (2.0 * ruido1(p.x / 43.0 + 11.0) - 1.0)
      * smoothstep(-24.0, -2.0, p.y) * (1.0 - smoothstep(4.0, 30.0, p.y));
    return elevacionBase(p.y) + cuspides + ondulacion;
  }
  float profundidadCalma(float s) {
    return max(-elevacionBase(s), 0.0);
  }
  float profundidadEficaz(float s) {
    return min(PERFIL_A * pow(max(s, 0.0) + S0, 2.0 / 3.0), H_HONDO);
  }
  float tiempoViaje(float s) {
    if (s < 0.0) return s / C_ORILLA;
    if (s < S_HONDO) return K_VIAJE * (pow(s + S0, 2.0 / 3.0) - S0_23);
    return T_HONDO + (s - S_HONDO) / C_HONDO;
  }
  float retraso(float x, float t) {
    return 2.2 * (2.0 * ruido1(x / 47.0 + 0.011 * t + 3.1) - 1.0)
      + 0.7 * (2.0 * ruido1(x / 13.0 + 0.02 * t + 8.7) - 1.0)
      + 0.35 * (2.0 * ruido1(x / 5.3 + 0.03 * t + 5.9) - 1.0)
      + 0.6 * sin(6.2831853 * t / 71.0);
  }
  float alturaBase(float n) {
    float serie = 0.5 + 0.5 * sin(6.2831853 * n / OLAS_SERIE + 1.7);
    return ALTURA_OLA * uEscalaOlas * (0.72 + 0.56 * serie) * (0.85 + 0.3 * azar11(n * 1.37 + 0.11));
  }
  float alturaLateral(float n, float x) {
    float desfase = 97.3 * azar11(n * 0.73 + 5.3);
    return alturaBase(n) * (1.0 + 0.3 * (2.0 * ruido1(x / 29.0 + desfase) - 1.0)
      + 0.12 * (2.0 * ruido1(x / 9.0 + 1.7 * desfase) - 1.0));
  }
  float silueta(float x, float k) {
    return pow(max(0.5 + 0.5 * cos(PI_OLAS * clamp(x, 0.0, 1.0)), 0.0), k);
  }
  float mediaSilueta(float k) {
    return inversesqrt(PI_OLAS * (k + 0.25));
  }

  struct Ola {
    float altura;
    float afilado;
    float rotura;
    float rota;
    float seno;
  };
  // someramiento y tope dependen solo de s: se calculan una vez para las dos olas
  Ola estadoOla(float n, float x, float someramiento, float tope) {
    float libre = alturaLateral(n, x) * someramiento;
    Ola o;
    o.rotura = libre / max(tope, 1e-4);
    o.altura = libre * inversesqrt(sqrt(1.0 + pow(o.rotura, 4.0)));
    float r = clamp(o.rotura, 0.0, 1.0);
    o.rota = smoothstep(0.92, 1.12, o.rotura);
    o.afilado = mix(1.0 + 2.3 * r * r, 1.5, o.rota);
    o.seno = mix(0.5 + 0.34 * r * r * r, 0.9, o.rota);
    return o;
  }

  struct Mar {
    float eta;
    // Fase dentro del ciclo: 0 al pasar la cresta n, 1 al llegar la n + 1
    float f;
    float n;
    Ola pasada;
    Ola llega;
  };
  Mar evaluarMar(vec2 p, float t) {
    Mar m;
    float u = (t + tiempoViaje(p.y) + retraso(p.x, t)) / PERIODO;
    m.n = floor(u);
    m.f = u - m.n;
    float someramiento = sqrt(sqrt(PROF_REF / profundidadEficaz(p.y)));
    float tope = INDICE * profundidadCalma(p.y);
    m.pasada = estadoOla(m.n, p.x, someramiento, tope);
    m.llega = estadoOla(m.n + 1.0, p.x, someramiento, tope);
    float forma = m.f < m.llega.seno
      ? m.pasada.altura * silueta(m.f / m.llega.seno, m.pasada.afilado)
      : m.llega.altura * silueta((1.0 - m.f) / (1.0 - m.llega.seno), m.llega.afilado);
    float media = mix(m.pasada.altura * mediaSilueta(m.pasada.afilado),
                      m.llega.altura * mediaSilueta(m.llega.afilado), m.f);
    m.eta = forma - media;
    return m;
  }

  // Ascenso por la arena de la ola k en x: alcance, subida y bajada
  vec3 ascenso(float k, float x) {
    float relativa = alturaLateral(k, x) / ALTURA_OLA;
    float alcance = ASCENSO_MEDIO * pow(relativa, 0.8) * (1.0 + 0.1 * cos(6.2831853 * x / 16.0 + 1.3 * k));
    float subida = sqrt(2.0 * alcance / FRENO);
    return vec3(alcance, subida, 1.5 * subida);
  }
  float bordeAscenso(vec3 a, float tiempo) {
    if (tiempo < 0.0) return 0.0;
    if (tiempo < a.y) {
      float q = 1.0 - tiempo / a.y;
      return a.x * (1.0 - q * q);
    }
    float q = (tiempo - a.y) / a.z;
    return q < 1.0 ? a.x * (1.0 - pow(q, 1.7)) : 0.0;
  }

  struct Orilla {
    // Espesor de la lámina de agua que sube y baja por la arena
    float lamina;
    // Espuma del frente que sube, de la lámina y de la marca que deja arriba
    float frente;
    float manto;
    float marca;
    // Arena recién escurrida (brilla) y arena húmeda
    float brillo;
    float humedad;
    // Cuánto ha avanzado la lámina (para arrastrar el dibujo de la espuma)
    float arrastre;
  };
  const Orilla ORILLA_SECA = Orilla(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  const float LAMINA = 0.07;
  const float BAJO_ORILLA = 1.5;

  // Donde puede haber agua de la que sube por la arena: entre lo más que sube una ola y unos metros
  // mar adentro. Fuera de ahí no hace falta calcularla
  bool esOrilla(float s) {
    return s < 7.0 && -s < ALCANCE_MAXIMO * pow(uEscalaOlas, 0.8);
  }

  // Las tres últimas olas que llegaron a la orilla en x: la que sube y las que aún escurren. Es lo que
  // más cuesta y solo depende de x: así lo comparten los puntos que están en la misma
  struct Llegadas {
    // Segundos desde que llegó la última; las otras dos, un periodo antes cada una
    float tiempo;
    vec3 ascensos[3];
  };
  Llegadas evaluarLlegadas(float x, float t) {
    float llegada = t + retraso(x, t);
    float ultima = floor(llegada / PERIODO);
    Llegadas l;
    l.tiempo = llegada - ultima * PERIODO;
    for (int i = 0; i < 3; i++) l.ascensos[i] = ascenso(ultima - float(i), x);
    return l;
  }

  Orilla evaluarOrilla(Llegadas l, float s, bool completa) {
    Orilla o = ORILLA_SECA;
    float X = -s;
    for (int i = 0; i < 3; i++) {
      float tiempo = l.tiempo + float(i) * PERIODO;
      vec3 a = l.ascensos[i];
      float borde = bordeAscenso(a, tiempo);
      bool sube = tiempo < a.y;
      float q = sube ? tiempo / a.y : (tiempo - a.y) / a.z;
      float espesor = sube ? LAMINA * (1.0 - 0.55 * q) : LAMINA * 0.35 * (1.0 - q) * (1.0 - q);
      if (borde > 0.0) {
        float perfil = clamp(1.0 - (X + BAJO_ORILLA) / (borde + BAJO_ORILLA), 0.0, 1.0);
        float lamina = espesor * pow(perfil, sube ? 1.2 : 0.7) * smoothstep(-BAJO_ORILLA - 5.0, -BAJO_ORILLA, X);
        o.lamina += lamina;
        if (completa && lamina > 0.0) {
          float detras = borde - X;
          float banda = detras / (sube ? 0.45 : 0.25);
          o.frente = max(o.frente, exp(-banda * banda) * (sube ? 1.0 : 0.35 * (1.0 - q)));
          // Mar adentro el manto crece mientras el frente sube: si apareciera de golpe al llegar la ola,
          // se vería correr su borde recto a lo largo de la playa
          float crecido = max(smoothstep(0.0, 0.8, tiempo), smoothstep(-1.5, 0.0, X));
          o.manto = max(o.manto, exp(-tiempo / 2.6) * smoothstep(0.0, 0.6, detras) * crecido);
          o.arrastre = max(o.arrastre, borde * (sube ? 1.0 : 1.0 - q));
        }
      }
      if (completa && !sube && X > 0.0 && X < a.x) {
        // Momento en que el borde, al bajar, dejó al descubierto este punto
        float descubre = a.y + pow(1.0 - X / a.x, 1.0 / 1.7) * a.z;
        float seco = tiempo - descubre;
        if (seco > 0.0) {
          o.brillo = max(o.brillo, exp(-seco / 2.4));
          o.humedad = max(o.humedad, exp(-seco / 40.0));
        }
        float linea = (X - a.x) / 0.14;
        o.marca = max(o.marca, exp(-linea * linea) * exp(-(tiempo - a.y) / 5.0));
      }
    }
    return o;
  }
  // Espesor de la lámina en p
  float laminaOrilla(vec2 p, float t) {
    return esOrilla(p.y) ? evaluarOrilla(evaluarLlegadas(p.x, t), p.y, false).lamina : 0.0;
  }

  // Altura de la superficie que se ve: la arena, con su lámina de agua, o el mar que la cubre
  float alturaSuperficie(vec2 p, float t, float lamina) {
    float arena = NIVEL_MAR + elevacionArena(p) + lamina;
    return p.y < SIN_OLAS ? arena : max(arena, NIVEL_MAR + evaluarMar(p, t).eta);
  }
`,mn=.84,hn=[.36,.28,.22],gn=[.42,.39,.35],_n=class{#e;#t;#n;#r;#i;#a;constructor(e,t,n,r){this.#e=e,this.#t=n,this.#n=t%4*n,this.#r=Math.floor(t/4)*n,this.#i=new Float32Array(n*n).fill(-1/0),this.#a=r}disco(e,t,n,r,i,a,o,s){let c=this.#t,l=c*mn,u=(c-l)/2,d=c/2+e*l,f=u+t*l,p=r*l,{ancho:m,color:h,normales:g}=this.#e;for(let e=Math.max(Math.floor(f-p),1);e<=Math.min(f+p,c-2);e++)for(let t=Math.max(Math.floor(d-p),1);t<=Math.min(d+p,c-2);t++){let l=(t+.5-d)/p,u=(e+.5-f)/p,_=l*l+u*u;if(_>1||a>0&&_>.45&&this.#a()<.55)continue;let v=Math.sqrt(1-_),y=e*c+t;if(n+v*r<=this.#i[y])continue;this.#i[y]=n+v*r;let b=i[0]+a*l,x=i[1]+a*u,S=i[2]+a*v,C=Math.hypot(b,x,S)||1,w=((this.#r+e)*m+this.#n+t)*4;h[w]=Math.min(255,Math.max(0,o[0]*255)),h[w+1]=Math.min(255,Math.max(0,o[1]*255)),h[w+2]=Math.min(255,Math.max(0,o[2]*255)),h[w+3]=255,g[w]=(b/C*.5+.5)*255,g[w+1]=(x/C*.5+.5)*255,g[w+2]=(S/C*.5+.5)*255,g[w+3]=s*255}}rama(e,t,n,r,i,a=0){let o=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),s=Math.max(3,Math.ceil(o*this.#t*1.2));for(let o=0;o<=s;o++){let c=o/s,l=.8+.35*this.#a();this.disco(e[0]+(t[0]-e[0])*c+a*Math.sin(Math.PI*c),e[1]+(t[1]-e[1])*c,e[2]+(t[2]-e[2])*c,Math.max(n+(r-n)*c,.6/this.#t),[.25,.1,.8],0,[i[0]*l,i[1]*l,i[2]*l],0)}}copa(e,t,n,r,i){let a=this.#a,o=e.map(e=>e.ancho*(e.ancho+e.alto)),s=o.reduce((e,t)=>e+t,0),c=Math.max(...e.map(e=>e.y+e.alto)),l=Math.min(...e.map(e=>e.y-e.alto)),u=e.reduce((e,t,n)=>e+t.x*o[n],0)/s,d=Math.max(...e.map(e=>Math.abs(e.x-u)+e.ancho));for(let[f,p]of e.entries()){let e=Math.round(t*o[f]/s);for(let t=0;t<e;t++){let e=a()*2*Math.PI,t=2*a()-1;t<-.25&&a()<.7&&(t=-t);let o=Math.sqrt(1-t*t),s=o*Math.cos(e),f=o*Math.sin(e),m=.62+.46*Math.sqrt(a()),h=p.x+s*m*p.ancho,g=Math.max(p.y+t*m*p.alto,0),_=p.z+f*m*p.ancho,v=(g-l)/(c-l),y=(.42+.58*(.5+.5*t))*(.62+.38*v)*(.8+.4*a()),b=Math.max(0,t*.7+m-.75)*(.5+a()),x=Math.min(1,b*1.3),S=[0,1,2].map(e=>(r[e]+(i[e]-r[e])*x)*y);this.disco(h,g,_,n*(.7+.7*a()),[s+.7*(h-u)/d,t+.7*(v-.35),.55*f+.25],.55,[S[0],S[1],S[2]],.35+.65*v)}}}};function vn(e,t,{x:n,y:r,ancho:i,alto:a,radio:o}){return Array.from({length:t},(s,c)=>{let l=t===1?0:2*c/(t-1)-1,u=o*(.75+.5*e());return{x:n+l*i+.05*(e()-.5),y:r+a*(1-l*l)*(.6+.5*e())+.05*(e()-.5),z:.24*(e()-.5),ancho:u*1.15,alto:u*.72}})}function yn(e){let t=Math.max(...e.map(e=>Math.abs(e.x)+1.1*e.ancho)),n=Math.min(1,.49/t);return e.map(e=>({...e,x:e.x*n,ancho:e.ancho*n}))}function bn(e,t,n){let r=[n*.5,.36+.08*t(),0],i=[n,.8,0];e.rama([0,0,0],r,.027,.02,hn,.03*(t()-.5)),e.rama(r,i,.02,.009,hn,.04*(t()-.5));let a=yn([...vn(t,5,{x:n*.7,y:.36,ancho:.31,alto:.13,radio:.135}),...vn(t,4,{x:n,y:.55,ancho:.25,alto:.13,radio:.14}),...vn(t,3,{x:n*1.2,y:.76,ancho:.13,alto:.1,radio:.115})]);for(let t of a){let r=Math.min(1,Math.max(0,(t.y-.36)/.5)),i=[n*r,.28+.46*r,0];e.rama(i,[t.x,t.y,t.z],.008,.004,hn,.02)}e.copa(a,860,.026,[.31,.37,.17],[.52,.56,.26])}function xn(e,t,n){let r=[n,.46,0];e.rama([0,0,0],r,.029,.021,hn,.02*(t()-.5));let i=yn([...vn(t,6,{x:n*1.2,y:.66,ancho:.37,alto:.1,radio:.135}),...vn(t,4,{x:n*1.2,y:.76,ancho:.24,alto:.1,radio:.13})]);for(let t of i)e.rama(r,[t.x,t.y-.03,t.z],.013,.006,hn,.015);e.copa(i,820,.024,[.27,.35,.17],[.46,.53,.25])}function Sn(e,t,n,r){e.rama([0,0,0],[.02,.3,0],.026,.018,gn,.02);let i=yn([...vn(t,5,{x:0,y:.17,ancho:.29,alto:.1,radio:.18}),...vn(t,5,{x:.02,y:.4,ancho:.27,alto:.12,radio:.18}),...vn(t,3,{x:.02,y:.66,ancho:.15,alto:.1,radio:.16})]);e.copa(i,900,.025,n,r)}function Cn(e,t){e.rama([0,0,0],[0,.2,0],.02,.015,gn);let n=Array.from({length:8},(e,n)=>{let r=n/7,i=.17*(1-.78*r)*(.85+.3*t());return{x:.05*(t()-.5),y:.17+.74*r,z:0,ancho:i,alto:.1}});e.copa(n,620,.022,[.22,.29,.16],[.36,.42,.22])}function wn(e,t,n,r,i){let a=yn([...vn(t,6,{x:0,y:n*.08,ancho:.36,alto:n*.2,radio:n*.3}),...vn(t,4,{x:0,y:n*.36,ancho:.24,alto:n*.28,radio:n*.3})]);e.copa(a,620,.024,r,i)}var Tn=[(e,t)=>bn(e,t,.07),(e,t)=>bn(e,t,-.05),(e,t)=>bn(e,t,.13),(e,t)=>xn(e,t,.03),(e,t)=>xn(e,t,-.06),(e,t)=>Sn(e,t,[.24,.29,.16],[.4,.44,.24]),(e,t)=>Sn(e,t,[.31,.35,.21],[.5,.52,.33]),(e,t)=>Cn(e,t),(e,t)=>wn(e,t,.62,[.27,.33,.16],[.45,.5,.25]),(e,t)=>wn(e,t,.5,[.35,.37,.21],[.56,.55,.34]),(e,t)=>wn(e,t,.56,[.22,.28,.14],[.37,.42,.21]),(e,t)=>wn(e,t,.4,[.44,.42,.25],[.66,.6,.38])],En={pinos:[0,1,2],pinoneros:[3,4],encinas:[5,6],sabinas:[7],matas:[8,9,10,11]};function Dn(e){let t=4*e,n=3*e,r={ancho:t,alto:n,color:new Uint8Array(t*n*4),normales:new Uint8Array(t*n*4)};for(let e=0;e<t*n;e++)r.color.set([72,82,42,0],e*4),r.normales.set([128,170,235,128],e*4);for(let[t,n]of Tn.entries()){let i=Ae(5021+37*t);n(new _n(r,t,e,i),i)}return r}function On(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){let[r,i]=e[n];if(t>r)continue;let[a,o]=e[n-1];return o+(i-o)*(t-a)/(r-a)}return e[e.length-1][1]}function kn(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){let[r,i]=e[n];if(t>r)continue;let[a,o]=e[n-1],s=e[Math.max(n-2,0)],c=e[Math.min(n+1,e.length-1)],l=r-a,u=(i-s[1])/(r-s[0])*l,d=(c[1]-o)/(c[0]-a)*l,f=(t-a)/l,p=f*f,m=p*f;return(2*m-3*p+1)*o+(m-2*p+f)*u+(3*p-2*m)*i+(m-p)*d}return e[e.length-1][1]}var{clamp:An,lerp:jn,smoothstep:Mn}=n,R=(e,t)=>Math.exp(-((e/t)**2)),Nn=-.17,Pn=4.4;function Fn(e,t,n,r){let i=Math.hypot(e/n,t/r);return(1-i)*i/Math.max(Math.hypot(e/n**2,t/r**2),1e-6)}var In=[[-215,24],[-180,41],[-148,50],[-112,60],[-84,63],[-52,55],[-20,43],[8,38],[40,42],[68,43],[100,35],[140,24],[180,14],[215,7]],Ln={x:-30,z:58},Rn={semilla:0,mitadX:246,mitadZ:150,corte:2.3,costa(e,t){let n=Fn(e,t,208,104*(1-.42*Mn(e,40,215)));return n-=52*R(e-Ln.x,27)*R(t-104,40),n-=24*R(e-112,15)*R(t-84,24),n+=24*R(e+108,30)*R(t-100,30),n+=22*R(e-34,22)*R(t-100,24),n+=30*F(e/80,t/80,2.2,3)+10*F(e/24,t/24,7.7,3),n+7*(Fe(e/23,t/23,3.3,2)-.52)},ladera(e,t){let n=kn(In,e),r=t-(-20+13*Math.sin(e/57+.6)+16*F(e/70,3.3,1.1,2)),i=Math.min(Math.abs(r)/(r>0?172:150),1),a=n*Math.cos(i*Math.PI/2)**1.7,o=Mn(Math.abs(r),4,46),s=e+13*F(e/50,t/50,6.1,2);a+=o*15*(Fe(s/47,t/150,4.4,2)-.56),a+=9*F(e/38,t/38,1.9,3)+2.6*F(e/9,t/9,5.2,2);let c=e-(Ln.x+12*Math.sin((Ln.z-t)/34)),l=4+.36*Math.max(Ln.z-8-t,0)+3*F(e/19,t/19,3.7,2),u=R(c,17+.16*Math.max(t+20,0))*Mn(r,4,40);a=jn(a,Math.min(a,l),u);let d=Mn(Fe(e/24,t/24,9.4,2),.66,.84);return a+6.5*d*R(e+96,54)*R(r,24)},cala:(e,t)=>R(e-Ln.x,24)*Mn(t,Ln.z-26,Ln.z-6)},zn={semilla:7.3,mitadX:44,mitadZ:36,corte:3.4,costa(e,t){return Fn(e,t,24,17)+9*F(e/17,t/17,7.3,3)+5*(Fe(e/9,t/9,2.6,2)-.52)},ladera(e,t){return 21-.42*e-11*R(e-7.5-.15*t,2.6)+8*F(e/12,t/12,3.1,3)-.012*t*t},cala:()=>0};function Bn(e,t,n){let r=An(.5+.5*(t-e)/n,0,1);return jn(t,e,r)-n*r*(1-r)}function Vn(e,t,n){let r=e.costa(t,n);if(r<=0)return Math.max(.55*r,-9);let i=e.cala(t,n),a=1+6*An(.4+1.6*F(t/31,n/31,4.8+e.semilla,2),0,1),o=.3*Math.min(r,a)+e.corte*Math.max(r-a,0),s=.16*r+.9*Math.max(r-20,0);return Bn(e.ladera(t,n),jn(o,s,i),5)}function Hn(e,t){let n=Math.round(2*e.mitadX/t)+1,r=Math.round(2*e.mitadZ/t)+1,i=new Float32Array(n*r);for(let a=0;a<r;a++)for(let r=0;r<n;r++)i[a*n+r]=Vn(e,r*t-e.mitadX,a*t-e.mitadZ);let a=new Float32Array(n*r);for(let e=0;e<r;e++){let o=e*n,s=Math.max(e-1,0)*n,c=Math.min(e+1,r-1)*n;for(let e=0;e<n;e++){let r=i[o+Math.min(e+1,n-1)],l=i[o+Math.max(e-1,0)],u=i[c+e]-i[s+e];a[o+e]=Math.hypot(r-l,u)/(2*t)}}return{pena:e,paso:t,columnas:n,filas:r,alturas:i,pendientes:a}}function z(e,t,n,r){let{pena:i,paso:a,columnas:o,filas:s}=e,c=An((n+i.mitadX)/a,0,o-1.001),l=An((r+i.mitadZ)/a,0,s-1.001),u=Math.floor(c),d=Math.floor(l),f=d*o+u,p=c-u,m=t[f]+(t[f+1]-t[f])*p;return m+(t[f+o]+(t[f+o+1]-t[f+o])*p-m)*(l-d)}function Un(e,t,n){let r=z(e,e.alturas,t,n);if(r<.6)return r;let i=Mn(z(e,e.pendientes,t,n),.6,1.5);if(i===0)return r;let a=e.pena.semilla,o=(r-Nn*t+3.4*F(t/46,n/46,8.8+a,2))/Pn,s=o-Math.floor(o);return r+Pn*An(.75+1.1*F(Math.floor(o)*.71+a,t/60,2.7,2),.25,1)*i*(Mn(s,.3,.86)-s)*.92}var Wn=Math.atan2(-it.x,-it.z),Gn=4,B=(e,t,n)=>{let r=I(e,t,n);return`vec3(${L(r.r)}, ${L(r.g)}, ${L(r.b)})`},Kn=`
  const vec3 ORIGEN_ISLOTE = vec3(${L(it.x)}, ${L(wt)}, ${L(it.z)});
  const mat3 GIRO_ISLOTE = mat3(
    ${L(Math.cos(Wn))}, 0.0, ${L(-Math.sin(Wn))},
    0.0, 1.0, 0.0,
    ${L(Math.sin(Wn))}, 0.0, ${L(Math.cos(Wn))}
  );
`;function qn(e){return e.replace(`atmosfera(gl_FragColor.rgb, vPosAtm, 1.0)`,`atmosfera(gl_FragColor.rgb, vPosAtm, ${L(Gn)})`)}var Jn=`
  const vec3 CALIZA = ${B(.7,.66,.59)};
  const vec3 CALIZA_OCRE = ${B(.67,.54,.39)};
  const vec3 CALIZA_GRIS = ${B(.5,.49,.46)};
  const vec3 GRIETA = ${B(.2,.18,.16)};
  const vec3 LAVADA = ${B(.79,.76,.69)};
  const vec3 ALGAS = ${B(.16,.15,.12)};
`,Yn=`
  const vec3 CANTOS = ${B(.8,.75,.66)};
  const vec3 TIERRA = ${B(.52,.41,.29)};
  const vec3 PASTO = ${B(.56,.52,.32)};
  const vec3 MATORRAL = ${B(.31,.35,.18)};
  const vec3 MATORRAL_OSCURO = ${B(.19,.24,.12)};
  const float BUZAMIENTO = ${L(Nn)};
  const float ESTRATO = ${L(Pn)};

  // Ruido entre -1 y 1 que se apaga cuando su grano no cabe en el píxel
  float detalle(vec3 p, float escala, float huella) {
    return (2.0 * ruido3(p / escala) - 1.0) * (1.0 - smoothstep(0.3 * escala, 0.9 * escala, huella));
  }

  // Coordenada a través de los estratos: constante a lo largo de cada capa, que ondula un poco
  float alturaEstrato(vec3 p) {
    return p.y - BUZAMIENTO * p.x + 2.4 * (2.0 * ruido3(p * 0.021) - 1.0) + 0.4 * (2.0 * ruido3(p * 0.13) - 1.0);
  }
  // Capas duras que vuelan (1) y blandas que se retiran (0)
  float capas(float q, float grosor, float huella) {
    float k = floor(q / grosor);
    float a = azar13(vec3(k, grosor, 1.7));
    float b = azar13(vec3(k + 1.0, grosor, 1.7));
    float valor = mix(a, b, smoothstep(0.7, 1.0, fract(q / grosor)));
    return mix(valor, 0.5, smoothstep(0.35 * grosor, 1.1 * grosor, huella));
  }
  // Diaclasas: dos familias de grietas verticales que parten cada estrato en bloques sin coincidir
  // con las del estrato de al lado. x: la grieta (0 a 1); y: el azar de cada bloque
  vec2 diaclasas(vec3 p, float q) {
    float capa = floor(q / ESTRATO);
    float azar = azar13(vec3(capa, 5.3, 1.1));
    vec2 lado = vec2(3.1 + 2.6 * azar, 5.4);
    vec2 u = vec2(dot(p.xz, vec2(0.95, 0.31)), dot(p.xz, vec2(-0.31, 0.95))) / lado;
    u += 9.0 * vec2(azar, fract(azar * 7.7)) + 0.03 * q;
    vec2 d = (0.5 - abs(fract(u) - 0.5)) * lado;
    float bloque = azar13(vec3(floor(u), capa));
    float grieta = 1.0 - smoothstep(0.08, 0.5, min(d.x, d.y));
    return vec2(grieta * smoothstep(0.2, 0.6, bloque), bloque);
  }

  // Relieve fino, en metros: escalones y grietas en la roca, copas redondas donde hay matas
  float relieveFino(vec3 p, float mata, float cortado, float huella) {
    float q = alturaEstrato(p);
    vec2 bloques = diaclasas(p, q) * vec2(cortado, 1.0);
    float roca = 0.9 * capas(q, ESTRATO, huella) + 0.55 * capas(q, 1.5, huella)
      + 0.2 * capas(q, 0.6, huella) + 0.45 * bloques.y - 0.8 * bloques.x;
    return (1.0 - mata) * roca
      + mix(0.75, 1.1, mata) * detalle(p, 4.3, huella)
      + mix(0.34, 0.6, mata) * detalle(p + 7.1, 1.7, huella)
      + mix(0.13, 0.2, mata) * detalle(p + 3.7, 0.7, huella);
  }

  // datos: monte bajo, cielo que se ve, cala y arboleda (0 a 1)
  void evaluarPiel(vec3 p, vec3 n, vec4 datos, out vec3 albedo, out vec3 normal, out float cielo, out float rugosidad) {
    float huella = max(length(dFdx(p)), length(dFdy(p)));
    float monte = datos.x;
    float cala = datos.z;

    // Dónde hay matas: por corros, y nunca sobre los cortados
    float corros = 0.5 + 0.5 * detalle(p + 2.3, 13.0, huella) + 0.34 * detalle(p + 9.1, 4.1, huella);
    float cubierta = 1.25 * monte - 0.42 + 0.55 * corros;
    float mata = smoothstep(0.42, 0.62, cubierta);
    // Las grietas solo se marcan en las paredes: en lo llano las tapan la tierra y los derrubios
    float cortado = smoothstep(0.86, 0.55, n.y);

    // Relieve: diferencias finitas de los bultos
    float e = clamp(0.7 * huella, 0.15, 0.8);
    float h0 = relieveFino(p, mata, cortado, huella);
    vec3 g = vec3(
      relieveFino(p + vec3(e, 0.0, 0.0), mata, cortado, huella) - h0,
      relieveFino(p + vec3(0.0, e, 0.0), mata, cortado, huella) - h0,
      relieveFino(p + vec3(0.0, 0.0, e), mata, cortado, huella) - h0
    ) / e;
    g *= 1.0 - 0.8 * cala;
    normal = normalize(n - 0.75 * (g - dot(g, n) * n));

    // Roca: cada capa y cada bloque con su tono, manchas de óxido y chorreras
    float q = alturaEstrato(p);
    vec2 bloques = diaclasas(p, q) * vec2(cortado, 1.0);
    float fino = capas(q, 1.1, huella);
    vec3 roca = mix(CALIZA, CALIZA_GRIS, smoothstep(0.3, 0.85, capas(q, ESTRATO, huella)));
    float oxido = ruido3(p * vec3(0.045, 0.09, 0.045) + 4.0) + 0.25 * (fino - 0.5) + 0.2 * (bloques.y - 0.5);
    roca = mix(roca, CALIZA_OCRE, 0.8 * smoothstep(0.35, 0.8, oxido));
    roca *= (0.84 + 0.32 * fino) * (0.88 + 0.24 * bloques.y) * (0.88 + 0.24 * ruido3(p * 1.3));
    float chorrera = ruido3(vec3(p.x * 0.55, p.y * 0.05, p.z * 0.55) + 1.9);
    roca *= 1.0 - 0.36 * smoothstep(0.55, 0.85, chorrera);
    roca = mix(roca, GRIETA, 0.6 * bloques.x);

    // Franjas del mar: algas negras donde baten las olas, roca lavada y pálida justo encima
    float marea = p.y + 1.1 * (2.0 * ruido3(p * vec3(0.12, 0.3, 0.12)) - 1.0);
    float lavada = smoothstep(2.4, 4.2, marea) * (1.0 - smoothstep(6.0, 13.0, marea));
    roca = mix(roca, LAVADA * (0.82 + 0.3 * fino), 0.5 * lavada);
    float algas = 1.0 - smoothstep(1.7, 3.2, marea);
    roca = mix(roca, ALGAS, 0.92 * algas);

    // La cala: cantos claros, mojados al borde del agua
    vec3 cantos = CANTOS * (0.8 + 0.3 * ruido3(p * 1.7)) * (0.86 + 0.24 * ruido3(p * 0.35));
    cantos *= mix(0.45, 1.0, smoothstep(0.3, 1.2, p.y));
    float playa = smoothstep(0.35, 0.7, cala) * (1.0 - smoothstep(2.6, 4.4, p.y + 1.6 * (ruido3(p * 0.3) - 0.5)));
    roca = mix(roca, cantos, playa);

    // Monte bajo: pasto seco y tierra en los claros, matas verdes, más oscuras en lo hondo
    float verdor = 0.5 + 0.5 * detalle(p + 17.0, 21.0, huella) + 0.4 * detalle(p + 1.0, 5.2, huella);
    vec3 matas = mix(MATORRAL, MATORRAL_OSCURO, smoothstep(0.25, 0.8, verdor));
    matas = mix(matas, PASTO, 0.8 * smoothstep(0.62, 0.95, 1.0 - verdor));
    matas *= clamp(0.8 + 0.4 * h0, 0.35, 1.25);
    vec3 claro = mix(TIERRA, PASTO, ruido3(p * 0.4));
    albedo = mix(roca, claro, 0.65 * smoothstep(0.18, 0.42, cubierta) * (1.0 - mata));
    albedo = mix(albedo, matas, mata);
    // Bajo los pinos, el suelo en sombra cubierto de pinaza
    albedo = mix(albedo, vec3(0.045, 0.035, 0.02), 0.6 * datos.w * mata);

    rugosidad = mix(0.94, 0.5, algas * (1.0 - mata));
    cielo = datos.y * (1.0 - 0.35 * mata * smoothstep(0.1, -0.8, h0)) * (1.0 - 0.4 * bloques.x * (1.0 - mata));
  }
`,Xn=`
  uniform float uTiempo;
  const vec3 ESPUMA = vec3(0.86, 0.89, 0.92);

  // Hasta dónde sube la espuma en este punto de la costa: cada ola llega a su hora, trepa deprisa y
  // escurre despacio. En las puntas bate más que al abrigo
  float altoEspuma(vec3 p, float abrigo) {
    float zona = ruido3(vec3(p.xz * 0.021, 3.1));
    float fase = uTiempo / ${L(Qe)} + 3.0 * ruido3(vec3(p.xz * 0.011, 7.7));
    float n = floor(fase);
    float x = fase - n;
    float ola = x < 0.16 ? smoothstep(0.0, 0.16, x) : exp(-3.6 * (x - 0.16));
    float fuerza = (0.2 + 0.8 * azar13(vec3(n, floor(zona * 6.0), 2.3))) * smoothstep(0.25, 0.8, zona);
    return 0.35 + (0.25 + 3.6 * fuerza * ola) * (1.0 - 0.85 * abrigo);
  }
  // Cuánta espuma hay (0 a 1): sube a jirones, más entera abajo
  float batiente(vec3 p, float abrigo) {
    if (p.y > 5.0) return 0.0;
    float jirones = 0.6 * ruido3(vec3(p.x * 0.55, p.y * 0.8, p.z * 0.55)) + 0.4 * ruido3(p * 1.9);
    return smoothstep(-0.2, 0.4, altoEspuma(p, abrigo) * (0.15 + 1.5 * jirones) - p.y);
  }
`,Zn=`
  vLocal = (vPosAtm - ORIGEN_ISLOTE) * GIRO_ISLOTE;
`;function Qn(e,t,n,r,a,o){let{registro:s}=e,c=s.registrar(new N(a,o,{count:2,depthBuffer:!1,generateMipmaps:!0,minFilter:ke,anisotropy:4}));t.initRenderTarget(c);let u=s.registrar(new k({glslVersion:i,side:2,depthTest:!1,depthWrite:!1,uniforms:{uOrigen:{value:r}},vertexShader:`
        in vec4 aDatos;
        uniform vec3 uOrigen;
        out vec3 vLocal;
        out vec3 vNormalLocal;
        out vec4 vDatos;
        void main() {
          vLocal = position + uOrigen;
          vNormalLocal = normal;
          vDatos = aDatos;
          gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
        }
      `,fragmentShader:`
        in vec3 vLocal;
        in vec3 vNormalLocal;
        in vec4 vDatos;
        layout(location = 0) out vec4 pielColor;
        layout(location = 1) out vec4 pielNormal;
        ${Ie}
        ${Jn}
        ${Yn}
        void main() {
          vec3 albedo;
          vec3 normal;
          float cielo;
          float rugosidad;
          evaluarPiel(vLocal, normalize(vNormalLocal), vDatos, albedo, normal, cielo, rugosidad);
          // El color se guarda en raíz cuadrada: con 8 bits, los tonos oscuros no se escalonan
          pielColor = vec4(sqrt(albedo), cielo);
          pielNormal = vec4(normal * 0.5 + 0.5, rugosidad);
        }
      `})),f=new j,p=new l(n,u);p.frustumCulled=!1,f.add(p);let m=new oe,h=e=>{let n=t.getRenderTarget();t.setRenderTarget(c);let r=e();return t.setRenderTarget(n),r};return{material:e.conAtmosfera(new d({roughness:1,metalness:0}),`islote-roca`,{uniformes:{uTiempo:e.tiempoEscena,uPielColor:{value:c.textures[0]},uPielNormal:{value:c.textures[1]}},declaracionesVertex:`
        ${Kn}
        attribute vec4 aDatos;
        varying vec3 vLocal;
        varying vec2 vPiel;
        varying float vCala;
      `,vertex:`${Zn}
        vPiel = uv;
        vCala = aDatos.z;`,declaracionesFragment:`
        ${Kn}
        ${Xn}
        uniform sampler2D uPielColor;
        uniform sampler2D uPielNormal;
        varying vec3 vLocal;
        varying vec2 vPiel;
        varying float vCala;
      `,fragment:e=>qn(e).replace(`#include <color_fragment>`,`#include <color_fragment>
            vec4 piel = texture2D(uPielColor, vPiel);
            vec4 pielNormal = texture2D(uPielNormal, vPiel);
            float espuma = batiente(vLocal, vCala);
            diffuseColor.rgb = mix(piel.rgb * piel.rgb, ESPUMA, espuma);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
            roughnessFactor = mix(pielNormal.a, 0.8, espuma);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
            vec3 normalRoca = mix(pielNormal.xyz * 2.0 - 1.0, vec3(0.0, 0.8, 0.6), 0.7 * espuma);
            normal = normalize((viewMatrix * vec4(GIRO_ISLOTE * normalRoca, 0.0)).xyz);`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= mix(piel.a, 1.0, espuma);
            reflectedLight.indirectSpecular *= piel.a;`)}),preparar:()=>h(()=>t.compileAsync(f,m)),hornear:()=>h(()=>t.render(f,m))}}function $n(e){return e.conAtmosfera(new d({roughness:.9,metalness:0,flatShading:!0}),`islote-bloques`,{uniformes:{uTiempo:e.tiempoEscena},declaracionesVertex:`
        ${Kn}
        varying vec3 vLocal;
      `,vertex:Zn,declaracionesFragment:`
        ${Xn}
        ${Jn}
        varying vec3 vLocal;
      `,fragment:e=>qn(e).replace(`#include <color_fragment>`,`#include <color_fragment>
            float tono = ruido3(vLocal * 0.5);
            vec3 roca = mix(CALIZA_GRIS, mix(CALIZA, CALIZA_OCRE, tono), smoothstep(2.0, 6.0, vLocal.y));
            roca = mix(ALGAS, roca, smoothstep(1.6, 3.4, vLocal.y + 1.6 * tono - 0.8));
            // Entre las olas, los bloques asoman negros y mojados, con la espuma alrededor
            float espuma = 0.9 * batiente(vLocal + vec3(0.0, 0.5, 0.0), 0.4);
            diffuseColor.rgb = mix(roca * (0.8 + 0.4 * tono), ESPUMA, espuma);`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= mix(0.75, 1.0, espuma);`)})}var{lerp:er,smoothstep:tr}=n,nr=(e,t)=>Math.exp(-((e/t)**2));function rr(e,t,r){let i=z(e,e.alturas,t,r),a=5+9*tr(Math.abs(t+10),110,215);if(i<a*.8)return 0;let o=1-tr(z(e,e.pendientes,t,r),.75,1.5),s=.86+.9*F(t/42,r/42,12.4+e.pena.semilla,3);return n.clamp(o*tr(i,a*.8,a*1.7)*s,0,1)}function ir(e,t,r){if(e.pena!==Rn)return 0;let i=rr(e,t,r);if(i<.12)return 0;let a=z(e,e.alturas,t,r),o=nr(t-Ln.x-6,46)*tr(r,-30,8),s=nr(t+78,44)*nr(r-34,44),c=nr(t-92,46)*nr(r-22,52),l=Math.max(o,.8*s,.9*c),u=.5+1.5*F(t/30,r/30,21.7,3),d=l*(.75+.6*u)+.14*tr(u,.55,.9);return n.clamp(d*tr(i,.12,.5)*tr(a,6,13),0,1)}function ar({columnas:e,filas:t,alturas:n}){let r=new Float32Array(n.length).fill(-1/0);for(let i=t-2;i>=0;i--)for(let t=0;t<e;t++){let a=i*e+t;r[a]=Math.max(r[a+e],n[a+e])}return r}function or(e,t=1){let n=Ae(1789),{mitadX:r,mitadZ:i}=e.pena,a=ar(e),o=[],s=e=>e[Math.min(Math.floor(n()*e.length),e.length-1)],c=(t,s)=>{for(let c=-i;c<i;c+=t)for(let i=-r;i<r;i+=t){let r=i+t*n(),l=c+t*n(),u=z(e,e.alturas,r,l);if(u<3)continue;let d=s(r,l,u);if(!d||z(e,a,r,l)>u+d.alto+1)continue;let f=.86+.46*n(),p=n();o.push({...d,x:r,y:Un(e,r,l)-.05*d.alto,z:l,espejo:n()<.5,tono:[f*(.94+.2*p),f,f*(1.02-.24*p)]})}};return c(4.9/Math.sqrt(t),(t,r,i)=>{let a=ir(e,t,r);if(n()>a)return null;let o=a*(1-.35*tr(i,34,58)),c=er(4.2,9.5,o)*(.78+.5*n()),l=n();return l<.13&&o>.4?{alto:c*1.05,celda:s(En.pinoneros)}:l<.75?{alto:c,celda:s(En.pinos)}:l<.95?{alto:c*.72,celda:s(En.encinas)}:{alto:c*.8,celda:s(En.sabinas)}}),c(2.8/Math.sqrt(t),(t,r,i)=>{let a=rr(e,t,r),o=z(e,e.pendientes,t,r),c=i>9&&o>.8?.07:0;return n()>Math.max(.72*a,c)?null:{alto:1.4+2.4*n()**2,celda:s(En.matas)}}),o}function sr(e,t,n,r){let i=new De(e,t,n,be);return i.colorSpace=r,i.minFilter=ke,i.magFilter=h,i.generateMipmaps=!0,i.needsUpdate=!0,i}var cr=`
  attribute vec2 aCelda;
  const vec2 CELDA_ATLAS = vec2(${L(1/4)}, ${L(1/3)});
`;function lr(e,t,n){let{esMovil:r,muestras:i,registro:a,conAtmosfera:o,lejano:s}=e,c=Dn(r?64:96),l=a.registrar(sr(c.color,c.ancho,c.alto,Se)),u=a.registrar(sr(c.normales,c.ancho,c.alto,``)),p=o(new d({map:l,roughness:.9,metalness:0,side:2,alphaToCoverage:i>0}),`islote-plantas`,{uniformes:{uNormales:{value:u}},declaracionesVertex:`
        ${cr}
        uniform vec3 uSolDir;
        varying float vEspejo;
        varying float vAlto;
      `,vertex:`
        vMapUv = (aCelda + uv) * CELDA_ATLAS;
        vEspejo = sign(instanceMatrix[0][0]);
        vAlto = uv.y;
        // La sombra que recibe se mira a medio camino de la copa hacia el sol: la suya propia ya está
        // en las normales y en el color del atlas
        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
          vDirectionalShadowCoord[0] = directionalShadowMatrix[0]
            * (worldPosition + vec4(uSolDir * 0.42 * instanceMatrix[1][1], 0.0));
        #endif
      `,declaracionesFragment:`
        ${Kn}
        uniform sampler2D uNormales;
        varying float vEspejo;
        varying float vAlto;
      `,fragment:e=>qn(e).replace(`#include <map_fragment>`,`#include <map_fragment>
            diffuseColor.a = smoothstep(0.12, 0.8, diffuseColor.a);
            if (diffuseColor.a < ${i>0?`0.06`:`0.5`}) discard;
            vec4 hoja = texture2D(uNormales, vMapUv);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
            vec3 normalHoja = normalize(hoja.xyz * 2.0 - 1.0);
            normalHoja.x *= vEspejo;
            normal = normalize((viewMatrix * vec4(GIRO_ISLOTE * normalHoja, 0.0)).xyz);`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
            // El sol atraviesa las hojas: las copas a contraluz se encienden de un verde amarillo
            #if NUM_DIR_LIGHTS > 0
              reflectedLight.directDiffuse += directLight.color * diffuseColor.rgb
                * vec3(0.42, 0.44, 0.13) * RECIPROCAL_PI * hoja.a;
            #endif`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= mix(0.45, 1.0, smoothstep(0.0, 0.7, vAlto));
            reflectedLight.indirectSpecular *= 0.4;`)}),h=(1-mn)/2,g=new m(1/mn,1/mn).translate(0,.5/mn-h/mn,0),_=s(new f(g,p,t.length)),v=new Float32Array(t.length*2),y=new x,b=new T;for(let[e,n]of t.entries())y.makeScale(n.espejo?-n.alto:n.alto,n.alto,1),y.setPosition(n.x,n.y,n.z),_.setMatrixAt(e,y),_.setColorAt(e,b.setRGB(...n.tono)),v[e*2]=n.celda%4,v[e*2+1]=Math.floor(n.celda/4);return g.setAttribute(`aCelda`,new fe(v,2)),_.frustumCulled=!1,_.castShadow=_.receiveShadow=!0,_.customDepthMaterial=a.registrar(ur(l,n)),_}function ur(e,t){let n=t.clone().applyAxisAngle(ye.DEFAULT_UP,-Wn),r=new P().crossVectors(ye.DEFAULT_UP,n).normalize(),i=new P().crossVectors(n,r),a=e=>`vec3(${L(e.x)}, ${L(e.y)}, ${L(e.z)})`,o=new S({depthPacking:he,map:e,alphaTest:.4,side:2});return o.onBeforeCompile=e=>{e.vertexShader=cr+e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
          vMapUv = (aCelda + uv) * CELDA_ATLAS;`).replace(`#include <begin_vertex>`,`vec3 transformed = ${a(r)} * position.x + ${a(i)} * (position.y - 0.5)
            + vec3(0.0, 0.5, 0.0);
          transformed *= vec3(sign(instanceMatrix[0][0]), 1.0, instanceMatrix[1][1]);`)},o.customProgramCacheKey=()=>`islote-plantas-sombra`,o}var{clamp:dr}=n,fr={x:264,z:16};function pr(e,t,n){let{mitadX:r,mitadZ:i}=e.pena,a=Math.ceil(2*i/(.36*e.paso)),o=2*i/a,s=new Float32Array(a+1),c=new Float32Array(a+1),l=new Float32Array((t+1)*(n+1)*3),u=new Float32Array((t+1)*(n+1)*2);for(let d=0;d<=t;d++){let f=-r+2*r*d/t,p=-1/0;for(let t=0;t<=a;t++){if(s[t]=Un(e,f,i-t*o),t>0){let e=s[t]>p-.4?1:.22,n=s[t]<-1.2&&s[t-1]<-1.2?.12:1,r=Math.hypot(o,1.5*(s[t]-s[t-1]));c[t]=c[t-1]+r*e*n}p=Math.max(p,s[t])}let m=1;for(let e=0;e<=n;e++){let r=c[a]*e/n;for(;m<a&&c[m]<r;)m++;let p=Math.max(c[m]-c[m-1],1e-6),h=dr((r-c[m-1])/p,0,1),g=e*(t+1)+d;l[g*3]=f,l[g*3+1]=s[m-1]+(s[m]-s[m-1])*h,l[g*3+2]=i-(m-1+h)*o,u[g*2]=d/t,u[g*2+1]=e/n}}let d=new Uint32Array(t*n*6),f=0;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,i=r+t+1;d.set([r,r+1,i,r+1,i+1,i],f),f+=6}let p=new O;return p.setAttribute(`position`,new M(l,3)),p.setAttribute(`uv`,new M(u,2)),p.setIndex(new M(d,1)),p.computeVertexNormals(),p}function mr(e,t){let n=t.getAttribute(`position`),r=t.getAttribute(`normal`),i=new Float32Array(n.count*4),{pena:a,paso:o,columnas:s,filas:c,alturas:l}=e,u=Array.from({length:8},(e,t)=>{let n=t*Math.PI/4+.2;return[Math.cos(n),Math.sin(n)]}),d=[4,10,24,56];for(let t=0;t<n.count;t++){let f=n.getX(t),p=n.getY(t),m=n.getZ(t);if(p<-1.5){i[t*4+1]=1;continue}let h=Math.max(r.getY(t),.08),g=0;for(let[e,n]of u){let i=-(r.getX(t)*e+r.getZ(t)*n)/h,u=i;for(let t of d){let r=dr(Math.round((f+e*t+a.mitadX)/o),0,s-1),i=dr(Math.round((m+n*t+a.mitadZ)/o),0,c-1);u=Math.max(u,(l[i*s+r]-p)/t)}g+=u/Math.hypot(1,u)-i/Math.hypot(1,i)}let _=ir(e,f,m);i[t*4]=rr(e,f,m),i[t*4+1]=dr(1-.95*g/u.length,.15,1)*(1-.4*_),i[t*4+2]=a.cala(f,m),i[t*4+3]=_}return i}function hr(){let e=Ae(311),n=Array.from({length:13},()=>{let t=2*e()-1,n=2*Math.PI*e(),r=Math.sqrt(1-t*t);return{normal:new P(r*Math.cos(n),t,r*Math.sin(n)),d:.62+.3*e()}}),r=new t(1,1),i=r.getAttribute(`position`),a=new P;for(let e=0;e<i.count;e++){a.fromBufferAttribute(i,e).normalize();let t=1.1;for(let{normal:e,d:r}of n){let n=a.dot(e);n>.05&&(t=Math.min(t,r/n))}i.setXYZ(e,a.x*t,a.y*t,a.z*t)}return r.computeVertexNormals(),r}function gr(e,t,n){let r=Ae(977),i=[],a=new ye,o=(e,t,n,o)=>{a.position.set(e,t,n),a.rotation.set(r()*.7-.35,r()*2*Math.PI,r()*.7-.35),a.scale.set(o*(.8+.6*r()),o*(.5+.45*r()),o*(.8+.5*r())),a.updateMatrix(),i.push(a.matrix.clone())},{pena:s}=t;for(let e=0;e<9e3&&i.length<330;e++){let e=(2*r()-1)*s.mitadX,n=(2*r()-1)*s.mitadZ,i=z(t,t.alturas,e,n),a=r();if(i>-1.6&&i<1.8&&n>-30)o(e,i-.2,n,(.8+3*r()**3)*(1-.6*s.cala(e,n)));else if(i>9&&a<.1){let i=z(t,t.pendientes,e,n);i>.45&&i<1.2&&o(e,Un(t,e,n),n,.9+2.2*r()**2)}}for(let[e,t,n]of[[214,26,4.2],[226,18,6],[236,28,3.4],[298,22,5],[309,14,2.6],[-214,44,4.6],[-226,34,3.2],[-203,58,2.6]])o(e,-.2*n,t,n);for(let e=0;e<400&&i.length<380;e++){let e=(2*r()-1)*n.pena.mitadX,t=(2*r()-1)*n.pena.mitadZ,i=z(n,n.alturas,e,t);i>-1.4&&i<1.4&&o(e+fr.x,i-.2,t+fr.z,.7+2*r()**2)}let c=e.lejano(new f(hr(),$n(e),i.length));for(let[e,t]of i.entries())c.setMatrixAt(e,t);return c.frustumCulled=!1,c.castShadow=c.receiveShadow=!0,c}function _r(e,t,n=256){let{desde:r,ancho:i,alto:a}=at,o=new Uint8Array(n),s=(e,t,s)=>{let c=Math.max(Math.floor((e-s-r)/i*n),0),l=Math.min(Math.floor((e+s-r)/i*n),n-1),u=Math.round(dr(t/a,0,1)*255);for(let e=c;e<=l;e++)o[e]=Math.max(o[e],u)};for(let{pena:t,paso:n,columnas:r,alturas:i}of e){let e=t===zn?fr.x:0;for(let[a,o]of i.entries())o>0&&s(e-t.mitadX+a%r*n,o,n/2)}for(let e of t)s(e.x,e.y+.9*e.alto,.3*e.alto);return o}var vr=[{pena:Rn,x:0,z:0,paso:1.8,columnas:240,filas:84,ancho:1024,alto:512},{pena:zn,...fr,paso:.8,columnas:60,filas:48,ancho:256,alto:128}];async function yr(e,t,n,r){let{escena:i,esMovil:a,lejano:o,registro:s,uniformesAtmosfera:c}=e,u=a?.7:1,d=await r(`islote-relieve`,()=>vr.map(e=>Hn(e.pena,e.paso))),f=await r(`islote-malla`,()=>vr.map(({columnas:e,filas:t},n)=>pr(d[n],Math.round(e*u),Math.round(t*u))));await r(`islote-suelo`,()=>{for(let[e,t]of f.entries()){let n=mr(d[e],t);t.setAttribute(`aDatos`,new M(n,4))}});let{plantas:m,arboles:g}=await r(`islote-plantas`,()=>{let t=or(d[0],a?.6:1);return{plantas:t,arboles:lr(e,t,c.uSolDir.value)}});return r(`islote`,()=>{let r=new p;r.position.set(it.x,wt,it.z),r.rotation.y=Wn;let c=a?2:1,u=vr.map(({x:n,z:i,ancho:a,alto:s},u)=>{let d=new P(n,0,i),p=Qn(e,t,f[u],d,a/c,s/c),m=o(new l(f[u],p.material));return m.position.copy(d),m.castShadow=m.receiveShadow=!0,r.add(m),p});i.add(r),r.updateMatrixWorld(!0);let _=new D().setFromObject(r);_.min.y=wt-1,_.max.y+=10,r.add(gr(e,d[0],d[1]),g);let v=_r(d,m),y=s.registrar(new De(v,v.length,1,re));return y.minFilter=y.magFilter=h,y.needsUpdate=!0,n.uSilueta.value=y,{caja:_,preparar:()=>Promise.all(u.map(e=>e.preparar())),hornear:()=>{for(let e of u)e.hornear()}}})}var br=[{cuantas:4,azimut:[-12,16],elevacion:[7,20]},{cuantas:9,azimut:[-46,-10],elevacion:[2,15]},{cuantas:6,azimut:[16,66],elevacion:[2,13]}],xr=[{peso:.35,torre:[0,.2],jirones:[0,.3],alto:[.55,.8],ancho:[1,1.45]},{peso:.3,torre:[.3,.65],jirones:[0,.3],alto:[.85,1.1],ancho:[.8,1.2]},{peso:.15,torre:[.7,1],jirones:[0,.2],alto:[1.1,1.4],ancho:[.7,1]},{peso:.2,torre:[0,.3],jirones:[.65,1],alto:[.4,.65],ancho:[.35,.7]}];function Sr(e,t){let{escena:r,uniformesAtmosfera:i,tiempoEscena:a,lejano:o}=e,s=Ae(1907),{degToRad:c,lerp:l}=n,u=e=>l(e[0],e[1],s()),d=()=>{let e=s();for(let t of xr)if(e-=t.peso,e<=0)return t;return xr[0]},p=[];for(let e of br)for(let t=0;t<e.cuantas;t++){let t=c(u(e.azimut)),n=900+600*s(),r=n/Math.tan(c(u(e.elevacion))),i=d(),a=r*c(4+13*s()**1.6)*u(i.ancho),o=new P(-Math.sin(t)*r,n,-Math.cos(t)*r);p.push({posicion:o,ancho:a,alto:u(i.alto),forma:[Math.floor(s()*1e3),u(i.torre),u(i.jirones),s()*.8-.4]});let l=new P(Math.cos(t),0,-Math.sin(t)),f=i.jirones[0]>.5?0:Math.floor(s()*2.6);for(let e=0;e<f;e++){let e=s()<.5?-1:1;p.push({posicion:o.clone().addScaledVector(l,e*a*(.55+.35*s())).add(new P(0,-60*s(),0)),ancho:a*(.26+.25*s()),alto:.38+.22*s(),forma:[Math.floor(s()*1e3),.15*s(),.7+.3*s(),s()*.6-.3]})}}p.sort((e,t)=>t.posicion.length()-e.posicion.length());let h=new m(2,1.5).translate(0,.75,0),g=new k({uniforms:{...i,uNubes:{value:t},uTiempo:a},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aForma;
      varying vec2 vLocal;
      varying vec3 vPosAtm;
      varying vec4 vForma;
      void main() {
        vLocal = position.xy;
        vForma = aForma;
        vec4 posMundo = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vPosAtm = posMundo.xyz;
        gl_Position = projectionMatrix * viewMatrix * posMundo;
      }
    `,fragmentShader:`
      varying vec2 vLocal;
      varying vec3 vPosAtm;
      varying vec4 vForma;
      uniform sampler2D uNubes;
      uniform float uTiempo;
      ${Ut}
      // La semilla es entera: redondeada, la interpolación no la altera de un píxel a otro
      float semilla;
      float torre;
      float jirones;
      float centro;
      vec2 deriva;
      float azarNube(float n) {
        return fract(sin(n * 12.9898 + semilla * 78.233) * 43758.5453);
      }
      float ruidoNube(vec2 q) {
        return texture2D(uNubes, q).g;
      }
      // Grumos redondeados: el centro de las celdas del encaje de la espuma (canal R)
      float grumoNube(vec2 q) {
        return 1.0 - texture2D(uNubes, q).r;
      }
      float bola(vec2 q, vec2 c, float r) {
        return r > 0.0 ? exp(8.0 * (1.0 - length(q - c) / r)) : 0.0;
      }
      // Densidad de la nube: bolas sobre una base recta, fundidas entre sí, con la textura de
      // coliflor de los cúmulos en tres escalas
      float densidadNube(vec2 q) {
        // Cuerpo principal desplazado a un lado y, a veces, un segundo cuerpo al otro
        float segundo = step(0.55, azarNube(60.0)) * (0.45 + 0.55 * azarNube(62.0));
        float centro2 = -sign(centro + 1e-3) * (0.3 + 0.35 * azarNube(61.0));
        float suma = 0.0;
        // Una fila de bolas sobre la base; falta alguna
        for (int i = 0; i < 9; i++) {
          float fi = float(i);
          float x = mix(-0.84, 0.84, (fi + azarNube(fi)) / 9.0);
          // Las nubes de pocas torres se extienden a lo ancho
          float perfil = exp(-pow((x - centro) / (0.55 + 0.45 * (1.0 - torre)), 2.0));
          perfil = max(perfil, segundo * exp(-pow((x - centro2) / 0.3, 2.0)));
          float r = (0.08 + 0.24 * perfil) * (0.5 + 0.5 * azarNube(fi + 7.0));
          r *= step(0.18, azarNube(fi + 31.0));
          suma += bola(q, vec2(x, 0.04 + 0.65 * r), r);
        }
        // Las torres, sobre el cuerpo principal, tan altas como el tipo de nube
        for (int i = 0; i < 6; i++) {
          float fi = float(i) + 20.0;
          float x = centro + 0.75 * (azarNube(fi) - 0.5) * (1.0 - 0.4 * torre);
          float r = (0.07 + 0.17 * azarNube(fi + 3.0)) * (0.6 + 0.6 * torre);
          float y = 0.15 + torre * (0.25 + 0.75 * azarNube(fi + 5.0)) * max(1.0 - abs(x - centro), 0.0);
          r *= step(0.25, azarNube(fi + 41.0)) * step(0.05, torre);
          suma += bola(q, vec2(x, y + 0.5 * r), r);
        }
        float d = log(suma + 1e-6) / 8.0;
        vec2 qr = q * 0.6 + deriva;
        float coliflor = 0.45 * grumoNube(qr * 1.3) + 0.33 * grumoNube(qr * 3.1 + 0.37)
          + 0.22 * ruidoNube(qr * 7.3 + 0.71);
        d += (0.7 + 0.5 * jirones) * (coliflor - 0.5);
        // Los jirones, más ralos y con los bordes sueltos
        d += jirones * (0.4 * (ruidoNube(qr * 2.3 + 1.3) - 0.5) - 0.12);
        // Base plana, apenas rota (la de los jirones, deshecha)
        float base = q.y - 0.02 - (0.025 + 0.15 * jirones) * (ruidoNube(qr * 3.3 + 0.5) - 0.5);
        return min(d, base * 5.0);
      }
      void main() {
        semilla = floor(vForma.x + 0.5);
        torre = vForma.y;
        jirones = vForma.z;
        centro = vForma.w;
        deriva = vec2(semilla * 0.037, semilla * 0.011) + uTiempo * vec2(0.0012, 0.0004);
        vec2 q = vLocal;
        float densidad = densidadNube(q);
        float alfa = smoothstep(0.0, 0.32 + 0.3 * jirones, densidad) * (1.0 - 0.3 * jirones);
        if (alfa <= 0.003) discard;
        // Luz del sol (a la derecha y alto): cuánta nube atraviesa hasta este punto
        vec2 haciaSolLocal = normalize(vec2(0.45, 1.0));
        float camino = 0.0;
        float primera = 0.0;
        for (int k = 1; k <= 4; k++) {
          float dk = densidadNube(q + haciaSolLocal * 0.06 * float(k));
          if (k == 1) primera = dk;
          camino += max(dk, 0.0);
        }
        // Relieve de los grumos: los que miran al sol, más claros; los de detrás, más grises
        float relieve = clamp((densidad - primera) * 3.0, -1.0, 1.0);
        float sol = exp(-1.8 * camino);
        // Luz del cielo y del suelo: la base, gris azulada; el cuerpo, casi blanco; lo que ve el
        // sol, blanco brillante
        float altura = smoothstep(0.0, 0.6, q.y);
        vec3 color = mix(vec3(0.85, 0.9, 1.0), vec3(1.65, 1.67, 1.72), altura);
        color += vec3(1.3, 1.27, 1.2) * sol;
        color *= 0.9 + 0.16 * relieve;
        // Los bordes finos que tapan el sol se iluminan (dispersión hacia delante)
        vec3 rd = normalize(vPosAtm - cameraPosition);
        float haciaSol = pow(max(dot(rd, uSolDir), 0.0), 3.0);
        color += vec3(1.0, 0.98, 0.92) * haciaSol * (1.0 - smoothstep(0.0, 0.35, densidad));
        color = atmosfera(color, vPosAtm, 1.0);
        gl_FragColor = vec4(color, alfa);
      }
    `}),_=new f(h,g,p.length),v=new Float32Array(p.length*4),y=new ye;for(let[e,t]of p.entries())y.position.copy(t.posicion),y.scale.set(t.ancho/2,t.ancho/2*t.alto,1),y.lookAt(0,t.posicion.y,0),y.updateMatrix(),_.setMatrixAt(e,y.matrix),v.set(t.forma,e*4);h.setAttribute(`aForma`,new fe(v,4)),_.frustumCulled=!1,r.add(o(_))}function Cr(e,t,n,r,i){let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=9,u=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=s+t,d=c+e,f=(d%n+n)%n*n+(i%n+n)%n,p=i+r[f*2]-a,m=d+r[f*2+1]-o,h=p*p+m*m;h<l?(u=l,l=h):h<u&&(u=h)}i[0]=Math.sqrt(l),i[1]=Math.sqrt(u)}function wr(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=(o%n+n)%n,p=(s%n+n)%n,m=(f+1)%n,h=(p+1)%n,g=r[p*n+f],_=r[p*n+m],v=r[h*n+f],y=r[h*n+m];return g+(_-g)*u+(v-g)*d+(g-_-v+y)*u*d}var Tr=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Er(e=256){let t=new Uint8Array(e*e*4),n=Ae(4707),r=e=>Float32Array.from({length:e*e*2},n),i=e=>Float32Array.from({length:e*e},n),a={celdas:5,puntos:r(5)},o={celdas:11,puntos:r(11)},s=[i(8),i(8)],c={celdas:29,puntos:r(29)},l=[4,8,16,32].map(e=>({celdas:e,rejilla:i(e)})),u={celdas:64,rejilla:i(64)},d=new Float32Array(2);for(let r=0;r<e;r++)for(let i=0;i<e;i++){let f=i/e,p=r/e,m=0,h=.5;for(let e of l)m+=h*wr(f,p,e.celdas,e.rejilla),h*=.5;m/=.9375;let g=.07*(wr(f,p,8,s[0])-.5),_=.07*(wr(f,p,8,s[1])-.5);Cr(f+g,p+_,a.celdas,a.puntos,d);let v=Tr(0,.62,d[1]-d[0]);Cr(f+g,p+_,o.celdas,o.puntos,d);let y=Tr(0,.55,d[1]-d[0]),b=Math.max(v*(.7+.3*m),y*(.95-.3*m)),x=Math.min(1,Math.max(0,1-b+.3*(m-.5)));Cr(f,p,c.celdas,c.puntos,d);let S=1-Tr(.12,.32,d[0]),C=.6*wr(f,p,u.celdas,u.rejilla)+.4*n(),w=(r*e+i)*4;t[w]=Math.round(x*255),t[w+1]=Math.round(m*255),t[w+2]=Math.round(S*255),t[w+3]=Math.round(C*255)}let f=new De(t,e,e,be);return f.wrapS=f.wrapT=_e,f.minFilter=ke,f.magFilter=h,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var Dr=24,Or=28,kr=1.2,Ar=15,jr=[[[0,0],[0,1],[1,.5],[1,0]],[[0,0],[0,1],[1,0]],[[0,0],[0,.55],[0,1],[1,.7],[1,.35],[1,0]]],Mr=jr.flat().length,Nr=()=>({uRastro:{value:Array.from({length:Dr},()=>new P)},uZonaRastro:{value:new P},uVelero:{value:new _},uTraves:{value:new E(1,0)},uContorno:{value:Array.from({length:Mr},()=>new E)}}),Pr=e=>Or*(e/23)**1.4,Fr=new P;function Ir({uRastro:e,uZonaRastro:t},n,r){let[i,a,o,s]=[1/0,-1/0,1/0,-1/0];e.value.forEach((e,t)=>{let c=Pr(t);n.situar(r+kr-c,Fr),e.set(Fr.x,Fr.y,c),i=Math.min(i,Fr.x),a=Math.max(a,Fr.x),o=Math.min(o,Fr.y),s=Math.max(s,Fr.y)}),t.value.set((i+a)/2,(o+s)/2,Math.hypot(a-i,s-o)/2+Ar)}var Lr=jr.map((e,t)=>`tramoVela(x, ${jr.slice(0,t).flat().length}, ${e.length})`),Rr=`
  uniform vec3 uRastro[${Dr}];
  uniform vec3 uZonaRastro;
  uniform vec4 uVelero;
  uniform vec2 uTraves;
  uniform vec2 uContorno[${Mr}];

  struct Estela {
    float espuma;
    // Agua removida: sin rizos y con burbujas que la aclaran
    float lisa;
    float burbujas;
    // Pendiente de las olas del barco (d/dx, d/ds)
    vec2 pendiente;
  };

  // Una familia de las olas de Kelvin, las que un barco arrastra consigo. X, hacia popa desde la
  // proa; Y, al costado; T, la tangente del ángulo con que avanzan. Da la pendiente en esos ejes
  vec2 olaKelvin(float X, float Y, float T, float k0, float huella) {
    float q = sqrt(1.0 + T * T);
    float k = k0 * q * q;
    float visible = 1.0 - smoothstep(0.25, 0.8, huella * k / 6.2831853);
    return visible * cos(k0 * q * (X - Y * T)) * vec2(1.0, -T) / q;
  }

  // Una franja de cierto ancho, a la distancia d de su eje. De lejos, un píxel abarca más mar que
  // ella: se ensancha y se aclara en la misma medida, en lugar de aparecer y desaparecer
  float banda(float d, float ancho, float huella) {
    float visto = sqrt(ancho * ancho + 0.36 * huella * huella);
    return ancho / visto * exp(-d * d / (visto * visto));
  }

  Estela estelaVelero(vec2 xz, float huella) {
    Estela e = Estela(0.0, 0.0, 0.0, vec2(0.0));
    if (distance(xz, uZonaRastro.xy) > uZonaRastro.z) return e;
    // El tramo del rastro que pasa más cerca
    float cerca = 1e6;
    float edad = 0.0;
    vec2 popa = vec2(-1.0, 0.0);
    vec2 separa = vec2(0.0, 1.0);
    for (int i = 0; i < 23; i++) {
      vec3 a = uRastro[i];
      vec3 b = uRastro[i + 1];
      vec2 ab = b.xy - a.xy;
      float h = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
      vec2 d = xz - a.xy - ab * h;
      float dist = dot(d, d);
      if (dist < cerca) {
        cerca = dist;
        edad = mix(a.z, b.z, h);
        popa = ab;
        separa = d;
      }
    }
    float Y = sqrt(cerca);
    if (Y > ${L(Ar)}) return e;
    popa = normalize(popa);
    separa /= max(Y, 1e-3);
    float X = edad * uVelero.z;
    float a_lo_largo = dot(xz, popa);
    // Por delante de la proa y más allá del final no hay nada
    float dentro = smoothstep(0.0, 0.5, edad) * (1.0 - smoothstep(0.7, 1.0, edad / ${L(Or)}));

    // El surco: agua batida que se ensancha poco a poco, con más espuma en las dos orillas; y las
    // dos olas de proa, que rompen un poco cerca del barco. Se deshacen a trozos: cuanto más
    // viejos, más huecos
    float trasPopa = max(edad - 10.0 / max(uVelero.z, 1.0), 0.0);
    float ancho = 1.3 + 0.2 * pow(trasPopa, 0.85);
    float trozos = ruido2(vec2(a_lo_largo * 0.8, 3.7 + 0.15 * Y));
    float queda = 0.62 * trozos + 0.38 * ruido2(vec2(a_lo_largo * 2.9, 9.1 + 0.3 * Y));
    vec3 donde = vec3(
      banda(Y, ancho, huella),
      banda(Y - 0.92 * ancho, 0.24 * ancho, huella),
      banda(Y - 0.9 - 0.33 * X, 0.35 + 0.05 * X, huella)
    );
    vec3 densidad = 1.35 * vec3(exp(-trasPopa / 4.0), 0.75 * exp(-trasPopa / 8.0), 0.8 * exp(-X / 7.0));
    donde *= smoothstep(1.0 - densidad, 1.35 - densidad, vec3(queda));
    e.espuma = dentro * max(max(donde.x, donde.y), donde.z);

    float detras = dentro * banda(Y, 1.2 * ancho, huella);
    e.lisa = detras * exp(-edad / 16.0);
    e.burbujas = detras * exp(-edad / 7.5) * (0.6 + 0.6 * trozos);

    float dentroV = X * X - 8.0 * Y * Y;
    if (dentroV > 0.0 && uVelero.z > 1.0) {
      float k0 = 9.81 / (uVelero.z * uVelero.z);
      float raiz = sqrt(dentroV);
      float lado = 4.0 * max(Y, 0.1);
      vec2 ola = 0.055 * olaKelvin(X, Y, (X - raiz) / lado, k0, huella)
        + 0.1 * olaKelvin(X, Y, (X + raiz) / lado, k0, huella);
      ola *= dentro * exp(-edad / 9.0) * smoothstep(0.0, 3.0, raiz);
      vec2 g = ola.x * popa + ola.y * separa;
      e.pendiente = vec2(g.x, -g.y);
    }
    return e;
  }

  // De qué altura a qué altura hay tela en la vertical x
  vec2 tramoVela(float x, int desde, int puntos) {
    vec2 tramo = vec2(1e3, -1e3);
    for (int i = 0; i < puntos; i++) {
      vec2 a = uContorno[desde + i];
      vec2 b = uContorno[desde + (i + 1 == puntos ? 0 : i + 1)];
      if ((a.x - x) * (b.x - x) >= 0.0) continue;
      float y = mix(a.y, b.y, (x - a.x) / (b.x - a.x));
      tramo = vec2(min(tramo.x, y), max(tramo.y, y));
    }
    return tramo;
  }

  // Dónde corta un rayo que sale del agua el plano del barco: distancia (negativa si no llega), lo
  // que se aparta de él y altura
  vec3 enPlanoVelero(vec3 P, vec3 R) {
    vec2 fondo = vec2(uTraves.y, -uTraves.x);
    float t = dot(uVelero.xy - P.xz, fondo) / dot(R.xz, fondo);
    return vec3(t, dot(P.xz + R.xz * t - uVelero.xy, uTraves), P.y + R.y * t);
  }

  // Cuánto sol le quitan al agua las velas y el casco
  float sombraVelero(vec3 P) {
    if (distance(P.xz, uVelero.xy) > 18.0) return 0.0;
    vec3 corte = enPlanoVelero(P, uSolDir);
    if (corte.x < 0.0) return 0.0;
    float x = corte.y;
    float sombra = (1.0 - smoothstep(-1.0, 0.4, abs(x) - uVelero.w)) * (1.0 - smoothstep(0.9, 1.4, corte.z - NIVEL_MAR));
    vec2 tramos[${Lr.length}];
    ${Lr.map((e,t)=>`tramos[${t}] = ${e};`).join(`
    `)}
    for (int i = 0; i < ${Lr.length}; i++) {
      vec2 v = tramos[i];
      sombra = max(sombra, 0.7 * smoothstep(-0.4, 0.4, corte.z - v.x) * (1.0 - smoothstep(-0.4, 0.4, corte.z - v.y)));
    }
    return sombra;
  }

  // El reflejo del barco. Los rizos que no caben en un píxel (dispersion, la desviación de sus
  // pendientes) lo estiran en vertical: de cada punto del agua salen rayos hacia muchas alturas y
  // aquí se cuenta qué parte da en cada cosa. Da el color reflejado y, en a, cuánto cielo tapa
  float bajoAltura(float altura, float t, float centro, float reparto) {
    return smoothstep(-1.0, 1.0, (altura / t - centro) / reparto);
  }
  vec4 reflejoVelero(vec3 P, vec3 R, float dispersion) {
    vec3 corte = enPlanoVelero(P, R);
    float t = max(corte.x, 0.5);
    if (corte.x < 0.0 || corte.x > 130.0 || abs(corte.y) > 9.0) return vec4(0.0);
    float x = corte.y;
    float reparto = 2.0 * dispersion + 0.02;
    float arriba = 1.0 - bajoAltura(0.0, t, R.y, reparto);
    float casco = (1.0 - smoothstep(-1.4, 0.4, abs(x) - uVelero.w))
      * (bajoAltura(1.1, t, R.y, reparto) - bajoAltura(0.0, t, R.y, reparto));
    vec4 total = vec4(vec3(0.3, 0.02, 0.02) * casco, casco);
    vec2 tramos[${Lr.length}];
    ${Lr.map((e,t)=>`tramos[${t}] = ${e};`).join(`
    `)}
    for (int i = 0; i < ${Lr.length}; i++) {
      vec2 v = tramos[i] - P.y;
      if (v.y < v.x) continue;
      // El gennaker va del amarillo de arriba al carmín del pujamen
      vec3 color = i < 2 ? vec3(0.95, 0.86, 0.7)
        : mix(vec3(0.8, 0.05, 0.08), vec3(1.2, 0.5, 0.05), smoothstep(0.25, 0.8, 0.5 * (v.x + v.y) / 14.0));
      float parte = bajoAltura(v.y, t, R.y, reparto) - bajoAltura(v.x, t, R.y, reparto);
      parte *= 1.0 - total.a;
      total += vec4(color * parte, parte);
    }
    return total / max(arriba, 0.25);
  }
`,zr=400;function Br(e,t,n){let r=e.length,i=new Float32Array(r*(t+1)*3),a=new Float32Array(r*(t+1)*3),o=0;for(let r of e)for(let e=0;e<=t;e++){let s=-n+2*n*e/t;i[o]=r*Math.sin(s),i[o+1]=wt,i[o+2]=-r*Math.cos(s),a[o+1]=1,o+=3}let s=[];for(let e=0;e<r-1;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,i=r+t+1;s.push(r,r+1,i,r+1,i+1,i)}let c=new O;return c.setAttribute(`position`,new M(i,3)),c.setAttribute(`normal`,new M(a,3)),c.setIndex(s),c}function Vr(e,t,n){let r=[];for(let i=e;i<t;i+=n(i))r.push(i);return r.push(t),r}function Hr(e){return Math.max(.1+.012*e,Math.min(.00103*e*e,.04*e))}var Ur=`
  uniform sampler2D uEspuma;
  uniform sampler2D uSilueta;
  ${Kn}

  const vec3 BLANCO_ESPUMA = vec3(0.90, 0.92, 0.94);
  const vec3 ARENA_SECA = vec3(0.76, 0.51, 0.34);
  // Luz que devuelve el agua: poca y verdosa mar adentro, donde el azul es casi todo reflejo del
  // cielo, y verde oliva donde la rompiente levanta la arena
  const vec3 DISPERSION_HONDA = vec3(0.002, 0.012, 0.010);
  const vec3 DISPERSION_TURBIA = vec3(0.045, 0.07, 0.05);
  const vec3 ABSORCION = vec3(0.46, 0.085, 0.065);

  float azar21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float ruido2(vec2 p) {
    vec2 i = floor(p);
    vec2 u = fract(p);
    u = u * u * (3.0 - 2.0 * u);
    return mix(mix(azar21(i), azar21(i + vec2(1.0, 0.0)), u.x),
               mix(azar21(i + vec2(0.0, 1.0)), azar21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  #ifndef LEJOS
    ${Rr}
  #endif

  // Rizos de la brisa sobre el agua, que van hacia la playa, con las pendientes de un mar de viento de
  // unos 7 m/s (Cox y Munk): devuelve la pendiente (d/dx, d/ds) y, en varianza, la de los rizos que no
  // caben en un píxel (se convierten en rugosidad: así no centellean de lejos)
  vec2 rizos(vec2 p, float t, float huella, out float varianza) {
    vec2 g = vec2(0.0);
    varianza = 0.0;
    // dirección (x, s), longitud de onda, amplitud
    vec4 R[7];
    R[0] = vec4(-0.20, -0.98, 9.0, 0.15);
    R[1] = vec4(0.55, -0.83, 5.3, 0.093);
    R[2] = vec4(-0.71, -0.70, 3.1, 0.053);
    R[3] = vec4(0.18, -0.98, 1.9, 0.033);
    R[4] = vec4(-0.47, -0.88, 1.1, 0.018);
    R[5] = vec4(0.80, -0.60, 0.62, 0.0105);
    R[6] = vec4(-0.05, -1.0, 0.37, 0.0063);
    for (int i = 0; i < 7; i++) {
      float k = 6.2831853 / R[i].z;
      float w = sqrt(9.81 * k);
      float visible = 1.0 - smoothstep(0.25 * R[i].z, 0.8 * R[i].z, huella);
      float pendiente = R[i].w * k;
      g += pendiente * cos(k * dot(R[i].xy, p) - w * t + float(i) * 1.7) * R[i].xy * visible;
      varianza += 0.5 * pendiente * pendiente * (1.0 - visible);
    }
    return g;
  }

  // Una fila de pisadas: hoyos alargados que alternan pie izquierdo y derecho, con un reborde de
  // arena empujada. q: (a lo largo del camino, a través de él). Devuelve la pendiente en esos ejes
  vec2 pisadas(vec2 q, float paso, float hondo, float semilla) {
    vec2 g = vec2(0.0);
    float k0 = floor(q.x / paso + 0.5);
    for (int i = -1; i <= 1; i++) {
      float k = k0 + float(i);
      float lado = mod(k, 2.0) < 0.5 ? 1.0 : -1.0;
      float azar = azar21(vec2(k, semilla));
      if (azar < 0.06) continue;
      float azar2 = azar21(vec2(semilla, k * 1.31));
      vec2 centro = vec2(k * paso + 0.16 * (azar2 - 0.5), lado * (0.1 + 0.05 * azar));
      float giro = lado * 0.14 + 0.3 * (azar2 - 0.5);
      hondo *= 0.6 + 0.8 * azar2;
      float c = cos(giro);
      float s = sin(giro);
      vec2 d = q - centro;
      d = vec2(c * d.x + s * d.y, -s * d.x + c * d.y);
      float largo = 0.13 + 0.03 * azar;
      vec2 radio = vec2(largo, (0.05 + 0.016 * clamp(d.x / largo, -1.0, 1.0)) * (1.0 + 0.3 * azar2));
      vec2 u = d / radio;
      float r2 = dot(u, u);
      if (r2 > 1.7) continue;
      // Hoyo suave y un reborde bajo de arena empujada
      float pendiente = r2 < 1.0
        ? 2.0 * hondo * (1.0 - r2)
        : -0.1 * hondo * 5.236 * cos(5.236 * (r2 - 1.0) * 0.857) * (1.0 - smoothstep(1.3, 1.7, r2));
      vec2 gl = pendiente * 2.0 * u / radio;
      g += vec2(c * gl.x - s * gl.y, s * gl.x + c * gl.y);
    }
    return g;
  }
  // Un paseo: pisadas a lo largo de una recta que ondula un poco; devuelve la pendiente en (x, s)
  vec2 paseo(vec2 p, vec2 origen, float angulo, float paso, float hondo, float semilla) {
    vec2 eje = vec2(cos(angulo), sin(angulo));
    vec2 lado = vec2(-eje.y, eje.x);
    vec2 q = vec2(dot(p - origen, eje), dot(p - origen, lado));
    q.y -= 0.35 * sin(q.x / 6.1 + semilla);
    // Ninguna huella, con su reborde, se aparta más del camino
    if (abs(q.y) > 0.33) return vec2(0.0);
    vec2 g = pisadas(q, paso, hondo, semilla);
    return g.x * eje + g.y * lado;
  }

  struct Superficie {
    vec3 albedo;
    float rugosidad;
    vec3 normal;
    vec3 emision;
    float f0;
    // Reflejo a ras: la arena seca, mate, casi no brilla ni mirándola de lado
    float f90;
    float agua;
    float espuma;
    // Parte del sol que le deja el velero
    float sol;
  };

  // Espuma de las olas: el rodillo de la ola que llega ya rota, el estallido al romper, la cresta
  // que se afila justo antes y el rastro que deja la que ya pasó, que en un par de segundos se
  // deshace en encaje y deja manchas sueltas: entre ola y ola se ve el agua de la rompiente
  float espumaOlas(Mar m, vec2 p, float huella) {
    float segundos = m.f * PERIODO;
    float rastro = m.pasada.rota * exp(-segundos / 1.6);
    float resto = smoothstep(1.0, 1.8, m.pasada.rotura) * (0.16 + 0.24 * exp(-segundos / 5.0));
    // El dibujo de la espuma va y viene con el agua al pasar cada ola
    float A = mix(m.pasada.altura, m.llega.altura, m.f);
    float excursion = 0.5 * A * sqrt(9.81 / max(profundidadEficaz(p.y), 0.25)) * PERIODO / 6.2831853;
    vec2 q = p + vec2(0.0, excursion * sin(6.2831853 * m.f));
    vec4 e1 = texture2D(uEspuma, q * vec2(0.075, 0.1));
    vec4 e2 = texture2D(uEspuma, q * vec2(0.23, 0.29) + vec2(0.37, 0.11));
    float dibujo = 0.62 * max(e1.r, 0.85 * e2.r) + 0.38 * (0.6 * e1.g + 0.4 * e2.g);

    // La ola no rompe a la vez a lo largo de una línea, sino a trozos: el umbral es algo irregular
    float rotura = m.llega.rotura + 0.18 * (e1.g - 0.5) + 0.1 * (e2.g - 0.5);
    float rota = smoothstep(0.9, 1.15, rotura);
    // Tramos que rompen con más fuerza que otros: el frente cambia de grosor y de densidad
    float tramo = smoothstep(0.15, 0.85, 0.6 * e1.r + 0.4 * e1.b);
    float frente = rota * smoothstep(0.8 - 0.12 * tramo, 0.975, m.f);
    float estallido = smoothstep(0.92, 1.1, rotura) * (1.0 - smoothstep(1.35, 2.0, rotura));
    frente = max(frente, estallido * smoothstep(0.78, 0.985, m.f));
    frente *= 0.4 + 0.6 * tramo;
    float borrego = smoothstep(0.84, 1.0, rotura) * (1.0 - rota) * smoothstep(0.95, 0.993, m.f);

    float manchas = smoothstep(0.3, 0.75, e1.g);
    float cobertura = clamp(rastro * (0.8 + 0.3 * e1.g) + resto * manchas, 0.0, 1.0);
    float espuma = smoothstep(1.0 - cobertura, 1.0 - cobertura + 0.16, dibujo);
    // El frente de la ola rota es una masa de grumos: a trozos cuando empieza a romper, casi
    // entero cuando ya ha roto del todo; los borregos de la cresta, igual pero más ralos
    vec4 e3 = texture2D(uEspuma, q * vec2(0.55, 0.8) + vec2(0.13, 0.57));
    float grumos = 0.55 * e3.r + 0.25 * e2.b + 0.2 * e3.g;
    float espumaFrente = smoothstep(1.0 - frente, 1.22 - frente, 0.85 * grumos + 0.12);
    float espumaBorrego = smoothstep(1.0 - 0.7 * borrego, 1.2 - 0.7 * borrego, grumos);
    return max(espuma, max(espumaFrente, espumaBorrego));
  }

  // Cuánto tapa el islote el cielo que refleja el agua. Se mira por dónde corta el rayo reflejado el
  // plano de su silueta. Los rizos que no caben en un píxel (dispersion, la desviación de sus
  // pendientes) reparten el reflejo en vertical: con mar rizada solo queda una sombra tenue
  float reflejoIslote(vec3 P, vec3 R, float dispersion, out vec3 punto) {
    vec3 o = (P - ORIGEN_ISLOTE) * GIRO_ISLOTE;
    vec3 d = R * GIRO_ISLOTE;
    float t = o.z / max(-d.z, 0.05);
    punto = P + R * max(t, 0.0);
    if (o.z < 0.0 || d.z > -0.05) return 0.0;
    float x = o.x + d.x * t;
    float alto = ${L(at.alto)} * texture2D(uSilueta, vec2((x - ${L(at.desde)}) / ${L(at.ancho)}, 0.5)).r;
    float angulo = alto / max(t, 1.0);
    float reparto = 2.0 * dispersion;
    return angulo / (angulo + 1.6 * reparto + 0.004) * (1.0 - smoothstep(angulo, angulo + reparto + 0.02, R.y));
  }

  Superficie evaluarSuperficie(vec3 pos) {
    Superficie sup;
    vec2 p = vec2(pos.x, -pos.z - D_ORILLA);
    float t = uTiempo;
    float huella = length(fwidth(p));
    vec3 V = normalize(cameraPosition - pos);
    float contraluz = pow(max(dot(-V, uSolDir), 0.0), 4.0);
    // Con el sol alto delante, la luz entra por arriba y atraviesa las crestas
    float trasluz = pow(max(dot(-V, uSolDir), 0.0), 2.0);

    #ifdef LEJOS
      const bool conOrilla = false;
      float arena = -1e4;
    #else
      bool conOrilla = esOrilla(p.y);
      float arena = NIVEL_MAR + elevacionArena(p);
    #endif
    // La normal sale de diferencias finitas de la superficie, con un paso a la medida del píxel
    float e = clamp(huella * 0.75, 0.03, 12.0);
    // La orilla aquí y el espesor de su lámina en los dos puntos vecinos (en x y en s)
    Orilla o = ORILLA_SECA;
    vec2 laminas = vec2(0.0);
    if (conOrilla) {
      Llegadas llegadas = evaluarLlegadas(p.x, t);
      o = evaluarOrilla(llegadas, p.y, true);
      laminas.x = laminaOrilla(p + vec2(e, 0.0), t);
      laminas.y = evaluarOrilla(llegadas, p.y + e, false).lamina;
    }
    // En la arena sin agua no hace falta calcular las olas
    bool conAgua = p.y >= SIN_OLAS || o.lamina > 0.0;
    Mar m;
    m.eta = -1e4;
    if (conAgua) m = evaluarMar(p, t);
    float agua = max(NIVEL_MAR + m.eta, conOrilla ? arena + o.lamina : -1e4);
    float profundo = agua - arena;
    float mojado = smoothstep(0.0, 0.006, profundo);

    float h0 = max(arena, agua);
    float hx = alturaSuperficie(p + vec2(e, 0.0), t, laminas.x);
    float hs = alturaSuperficie(p + vec2(0.0, e), t, laminas.y);
    vec2 gradiente = vec2(hx - h0, hs - h0) / e;

    // Espuma de las olas y de la orilla
    float espuma = 0.0;
    float tonoEspuma = 1.0;
    #ifndef LEJOS
      if (conAgua) espuma = espumaOlas(m, p, huella) * smoothstep(0.0, 0.03, profundo);
      if (conOrilla) {
        vec2 qs = p + vec2(0.0, o.arrastre * 0.55);
        vec4 es = texture2D(uEspuma, qs * vec2(0.16, 0.22) + vec2(0.61, 0.23));
        float dibujo = 0.6 * es.r + 0.4 * es.g;
        float manto = smoothstep(1.0 - o.manto, 1.0 - o.manto + 0.18, dibujo);
        float frenteOrilla = smoothstep(1.0 - o.frente, 1.25 - o.frente, 0.7 * dibujo + 0.3 * es.b + 0.12);
        float orilla = max(frenteOrilla, manto);
        espuma = max(espuma, orilla * mojado);
        espuma = max(espuma, o.marca * es.b * 0.9);
      }
      Estela estela = estelaVelero(pos.xz, huella);
      espuma = max(espuma, estela.espuma);
      gradiente += estela.pendiente;
      // De cerca, la espuma no es lisa: grumos con relieve y algo de sombra entre ellos
      float cercaEspuma = 1.0 - smoothstep(0.15, 0.5, huella);
      if (espuma > 0.02 && cercaEspuma > 0.0) {
        vec2 qe = p * vec2(0.45, 0.6) + vec2(0.29, 0.83);
        float dx = texture2D(uEspuma, qe + vec2(0.012, 0.0)).r - texture2D(uEspuma, qe - vec2(0.012, 0.0)).r;
        float ds = texture2D(uEspuma, qe + vec2(0.0, 0.012)).r - texture2D(uEspuma, qe - vec2(0.0, 0.012)).r;
        gradiente += vec2(dx, ds) * 2.0 * espuma * cercaEspuma;
        tonoEspuma = mix(1.0, 0.84 + 0.16 * texture2D(uEspuma, qe).r, cercaEspuma);
      }
    #else
      espuma = 0.35 * smoothstep(1.0, 1.6, m.pasada.rotura) * exp(-m.f * PERIODO / 12.0);
    #endif

    // Rizos del viento: más suaves bajo la espuma y en la lámina de la orilla
    float varianza = 0.0;
    if (mojado > 0.0) {
      vec2 rizo = rizos(p, t, huella, varianza);
      #ifndef LEJOS
        // Detrás del velero el agua queda alisada un buen rato
        rizo *= 1.0 - 0.7 * estela.lisa;
        varianza *= 1.0 - 0.85 * estela.lisa;
      #endif
      float calma = (1.0 - espuma) * smoothstep(0.02, 0.25, profundo);
      gradiente += rizo * mojado * mix(0.25, 1.0, calma);
    }

    // La arena: seca, húmeda o recién escurrida (que brilla como un espejo)
    #ifndef LEJOS
      float zonaHumeda = 1.0 - smoothstep(6.8, 8.6, -p.y + 0.6 * sin(p.x * 0.21));
      float humedad = max(max(o.humedad, zonaHumeda * 0.8), smoothstep(-0.3, 0.6, p.y));
      float grande = ruido2(p * 0.15);
      vec4 grano = texture2D(uEspuma, p * 1.9 + vec2(0.13, 0.71));
      vec3 colorArena = ARENA_SECA * (0.86 + 0.22 * grande) * (0.9 + 0.2 * grano.a);
      colorArena *= 1.0 - 0.35 * smoothstep(0.8, 0.98, grano.b) * (1.0 - smoothstep(0.004, 0.02, huella));
      colorArena = mix(colorArena, colorArena * vec3(0.42, 0.33, 0.3), humedad);
      // Línea de la pleamar: arena algo más oscura con restos de algas y conchas
      float pleamar = p.y + 9.2 - 0.5 * sin(p.x / 13.0 + 0.4) - 0.3 * ruido2(vec2(p.x * 0.2, 0.0));
      float linea = exp(-pleamar * pleamar / 0.05);
      float restos = smoothstep(0.55, 0.9, grano.b) * linea * (1.0 - smoothstep(0.006, 0.03, huella));
      colorArena *= 1.0 - 0.22 * linea;
      colorArena = mix(colorArena, vec3(0.08, 0.07, 0.04), 0.7 * restos * step(0.5, azar21(floor(p * 9.0))));
      if (mojado < 1.0) {
        // Rizos de arena: los del viento en la seca, los del agua en la mojada
        float cercania = 1.0 - smoothstep(0.004, 0.016, huella);
        float deriva = 0.06 * sin(p.x * 1.7 + 0.8 * ruido2(p * 0.35) * 6.0) + 0.05 * ruido2(p * 1.1);
        float faseArena = (p.y + deriva) * 6.2831853 / (0.1 + 0.03 * ruido2(p * 0.23));
        float rizado = smoothstep(0.35, 0.75, ruido2(p * 0.18 + 3.0));
        vec2 gArena = vec2(0.0, 0.035 * cos(faseArena) * rizado) * cercania * (1.0 - humedad);
        // Arena pisada y removida: bultos suaves y algún hoyo
        float bx = ruido2(p * 1.6 + vec2(0.06, 0.0)) - ruido2(p * 1.6 - vec2(0.06, 0.0));
        float bs = ruido2(p * 1.6 + vec2(0.0, 0.06)) - ruido2(p * 1.6 - vec2(0.0, 0.06));
        gArena += vec2(bx, bs) * 0.11 * (1.0 - 0.7 * humedad) * (1.0 - smoothstep(0.01, 0.05, huella));
        gradiente += gArena * (1.0 - mojado);
      }
      // Pisadas: dos paseos a lo largo de la playa y alguien que bajó al agua (las borra el agua)
      float verPisadas = (1.0 - smoothstep(0.012, 0.035, huella)) * (1.0 - smoothstep(-7.5, -5.0, p.y));
      if (verPisadas > 0.0) {
        vec2 gp = paseo(p, vec2(0.0, -9.6), 0.08, 0.7, 0.012, 1.0);
        gp += paseo(p, vec2(-3.5, -12.6), 0.62, 0.68, 0.008, 2.0);
        gp += paseo(p, vec2(2.4, -14.0), 1.68, 0.74, 0.01, 3.0);
        gp += paseo(p, vec2(-1.0, -12.9), 2.9, 0.64, 0.006, 4.0);
        gradiente += gp * verPisadas * (1.0 - 0.6 * o.humedad);
      }
    #else
      float humedad = 1.0;
      vec3 colorArena = ARENA_SECA * 0.5;
    #endif

    sup.normal = normalize(vec3(-gradiente.x, 1.0, gradiente.y));

    // El agua: la arena del fondo vista a través del agua más la luz que dispersa el agua
    float cosI = max(dot(sup.normal, V), 0.03);
    float cosT = sqrt(1.0 - (1.0 - cosI * cosI) / 1.769);
    float sedimento = smoothstep(40.0, 6.0, p.y);
    float camino = max(profundo, 0.0) * (1.0 + 1.0 / max(cosT, 0.3));
    vec3 paso = exp(-(ABSORCION + 0.25 * sedimento) * camino);
    vec3 fondo = colorArena * mix(1.0, 0.75, smoothstep(0.0, 0.3, profundo));
    vec3 dispersion = mix(DISPERSION_HONDA, DISPERSION_TURBIA, sedimento);
    vec3 cuerpo = fondo * paso + dispersion * (1.0 - paso.g);
    #ifndef LEJOS
      cuerpo += vec3(0.05, 0.14, 0.13) * estela.burbujas;
    #endif
    sup.albedo = mix(colorArena, cuerpo, mojado);

    // Luz que atraviesa la cresta (verde mar)
    float cresta = 0.0;
    if (conAgua) {
      float A = max(mix(m.pasada.altura, m.llega.altura, m.f), 0.05);
      cresta = clamp(m.eta / A + 0.3, 0.0, 1.0);
      cresta *= cresta * smoothstep(0.0, 0.25, profundo);
    }
    sup.emision = uSolColor * vec3(0.04, 0.28, 0.2) * 0.6 * cresta * trasluz * (1.0 - espuma);

    // La espuma: blanca, mate y translúcida (la atraviesa la luz del sol, sobre todo a contraluz)
    sup.albedo = mix(sup.albedo, BLANCO_ESPUMA * tonoEspuma, espuma);
    sup.emision += uSolColor * espuma * (0.02 + 0.1 * contraluz);
    sup.sol = 1.0;
    #ifndef LEJOS
      sup.sol -= sombraVelero(pos);
      sup.emision *= 0.3 + 0.7 * sup.sol;
    #endif

    // La rugosidad (al cuadrado) es la desviación de las pendientes que no se ven: de lejos, el mar
    // rizado refleja un cielo más alto y oscuro que el del horizonte
    float rugosidadAgua = clamp(sqrt(sqrt(varianza + 0.0002)), 0.08, 0.5);
    #ifndef LEJOS
      float rugosidadArena = mix(0.92, 0.6, humedad);
      float brillo = o.brillo * smoothstep(0.15, 0.7, ruido2(p * vec2(0.9, 2.2)) + 0.25 * grano.a);
      rugosidadArena = mix(rugosidadArena, 0.14, brillo);
      sup.rugosidad = mix(rugosidadArena, rugosidadAgua, mojado);
      sup.f0 = mix(mix(0.04, 0.02, brillo), 0.02, mojado);
      sup.f90 = mix(mix(0.3, 1.0, max(humedad * 0.6, brillo)), 1.0, mojado);
    #else
      sup.rugosidad = rugosidadAgua;
      sup.f0 = 0.02;
      sup.f90 = 1.0;
    #endif
    sup.rugosidad = mix(sup.rugosidad, 0.8, espuma);
    sup.f0 = mix(sup.f0, 0.03, espuma);
    sup.f90 = mix(sup.f90, 0.5, espuma);
    sup.agua = mojado * (1.0 - espuma);
    sup.espuma = espuma;
    return sup;
  }
`,Wr=we.lights_physical_pars_fragment.replace(`float D_GGX( const in float alpha, const in float dotNH ) {`,`float pesoBeckmann = 0.0;
  float D_Beckmann( const in float alpha, const in float dotNH ) {
    float a2 = max( pow2( alpha ), 1e-4 );
    float c2 = max( pow2( dotNH ), 1e-4 );
    return exp( ( c2 - 1.0 ) / ( a2 * c2 ) ) / ( PI * a2 * pow2( c2 ) );
  }
  float D_GGX_three( const in float alpha, const in float dotNH );
  float D_GGX( const in float alpha, const in float dotNH ) {
    return mix( D_GGX_three( alpha, dotNH ), D_Beckmann( alpha, dotNH ), pesoBeckmann );
  }
  float D_GGX_three( const in float alpha, const in float dotNH ) {`),Gr=we.lights_fragment_begin.replace(`#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )`,`#if 0`);function Kr(e,t,n){if(Gr===we.lights_fragment_begin)throw Error(`No se encuentra el bloque de luces de foco en three.js.`);if(Wr===we.lights_physical_pars_fragment)throw Error(`No se encuentra la distribución GGX de three.js.`);let r=n?`#define LEJOS
`:``,i=new c({color:16777215,roughness:1,metalness:0,ior:1.333});return e.conAtmosfera(i,n?`mar-lejos`:`playa`,{uniformes:t,declaracionesVertex:r+pn,beginVertex:`vec2 pMar = vec2(transformed.x, -transformed.z - D_ORILLA);
      transformed.y = alturaSuperficie(pMar, uTiempo, ${n?`0.0`:`laminaOrilla(pMar, uTiempo)`});`,declaracionesFragment:r+pn+Ur,fragment:e=>e.replace(`#include <color_fragment>`,`#include <color_fragment>
          Superficie sup = evaluarSuperficie(vPosAtm);
          diffuseColor.rgb = sup.albedo;
          pesoBeckmann = sup.agua;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
          roughnessFactor = sup.rugosidad;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
          normal = normalize((viewMatrix * vec4(sup.normal, 0.0)).xyz);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          totalEmissiveRadiance += sup.emision;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
          material.specularColor = vec3(sup.f0);
          material.specularF90 = sup.f90;`).replace(`#include <lights_fragment_begin>`,`${Gr}
          reflectedLight.directDiffuse *= sup.sol;
          reflectedLight.directSpecular *= sup.sol;`).replace(`#include <lights_physical_pars_fragment>`,Wr).replace(`#include <dithering_fragment>`,`gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(${L(zr)}));
          #include <dithering_fragment>`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
          // El agua refleja el cielo entero (la escena lo atenúa para el resto de materiales)
          radiance *= mix(1.0, 1.33, sup.agua);
          // La espuma recoge luz de todo el cielo, también de la que rebota entre sus burbujas
          iblIrradiance *= mix(1.0, 1.45, sup.espuma);
          if (sup.agua > 0.0) {
            vec3 puntoIslote;
            vec3 reflejo = reflect(-normalize(cameraPosition - vPosAtm), sup.normal);
            float tapa = sup.agua * reflejoIslote(vPosAtm, reflejo, sup.rugosidad * sup.rugosidad, puntoIslote);
            radiance = mix(radiance, atmosfera(vec3(0.05, 0.055, 0.04), puntoIslote, 1.0), tapa);
            #ifndef LEJOS
              vec4 velero = sup.agua * reflejoVelero(vPosAtm, reflejo, sup.rugosidad * sup.rugosidad);
              radiance = radiance * (1.0 - min(velero.a, 1.0)) + velero.rgb;
            #endif
          }`)})}function qr(e,t){let{escena:r,esMovil:i,lejano:a,registro:o,tiempoEscena:s}=e,c={uTiempo:s,uEscalaOlas:{value:t},uEspuma:{value:o.registrar(Er())},...Nr(),uSilueta:{value:null}},u=new l(Br(Vr(1,420,Hr),160,n.degToRad(68)),Kr(e,c,!1));u.frustumCulled=!1,r.add(u);let d=i?.65:1,f=Vr(370,3e4,e=>e*.03/d),p=a(new l(Br(f,Math.round(170*d),n.degToRad(68)),Kr(e,c,!0)));return p.frustumCulled=!1,r.add(p),{uniformes:c,cerca:u,lejos:p}}var Jr={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Yr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Xr=new u(-1,1,1,-1,0,1),Zr=new class extends O{constructor(){super(),this.setAttribute(`position`,new a([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new a([0,2,0,0,2,0],2))}},Qr=class{constructor(e){this._mesh=new l(Zr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},$r=class extends Yr{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof k?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ee.clone(e.uniforms),this.material=new k({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Qr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},ei=class extends Yr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},ti=class extends Yr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ni=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new E);this._width=n.width,this._height=n.height,t=new N(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:A}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $r(Jr),this.copyPass.material.blending=0,this.clock=new ce}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}ei!==void 0&&(r instanceof ei?n=!0:r instanceof ti&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new E);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ri={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ii=class extends Yr{constructor(){super();let e=ri;this.uniforms=Ee.clone(e.uniforms),this.material=new de({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Qr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Te.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},ai={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new T(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},oi=class e extends Yr{constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new E(256,256):new E(e.x,e.y),this.clearColor=new T(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new N(i,a,{type:A}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new N(i,a,{type:A});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new N(i,a,{type:A});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=ai;this.highPassUniforms=Ee.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new k({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new E(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=Jr;this.copyUniforms=Ee.clone(l.uniforms),this.blendMaterial=new k({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new T,this.oldClearAlpha=1,this.basic=new b,this.fsQuad=new Qr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new E(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new k({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new E(.5,.5)},direction:{value:new E(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new k({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};oi.BlurDirectionX=new E(1,0),oi.BlurDirectionY=new E(0,1);function si(e){return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(e)}function ci(e){if(navigator.userAgent.includes(`OculusBrowser`))return 0;let t=e.getContext(),n=String(t.getParameter(t.RENDERER)),r=n.includes(`WebKit`)?t.getExtension(`WEBGL_debug_renderer_info`):null;return r&&(n=String(t.getParameter(r.UNMASKED_RENDERER_WEBGL))),si(n)?0:4}var li=class extends Yr{#e;#t;#n;#r;#i;#a;constructor(e,t,n,r){super(),this.#e=e,this.#t=t,this.#n=n,this.#r=new N(1,1,{type:A,samples:r,resolveDepthBuffer:!1}),this.#i=new k({...Jr,uniforms:{tDiffuse:{value:this.#r.texture},opacity:{value:1}},blending:0,depthTest:!1,depthWrite:!1}),this.#a=new Qr(this.#i),this.needsSwap=!1,this.clear=!1}quitarAntialias(){return this.#r.samples!==0&&(this.#r.samples=0,this.#r.dispose(),!0)}setSize(e,t){this.#r.setSize(e,t)}render(e,t,n){let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.#r),e.clear(),e.render(this.#e,this.#n),e.clearDepth(),e.render(this.#e,this.#t),e.setRenderTarget(n),this.#a.render(e),e.autoClear=r}dispose(){this.#r.dispose(),this.#i.dispose(),this.#a.dispose()}};function ui(e){let t=e/2;return Array.from({length:Math.ceil(3*t)},(e,n)=>Math.exp(-.5*(n/t)**2))}function di(e,t,n,r){let{escena:i,registro:a,muestras:o}=e,s=new ni(t,new N(1,1,{type:A,depthBuffer:!1})),c=new li(i,n,r,o);s.addPass(c);let l=.57/t.toneMappingExposure,u=new oi(new E(256,256),.22,.6,l);for(let{defines:e,uniforms:t}of u.separableBlurMaterials){let n=ui(Number(e.KERNEL_RADIUS));e.KERNEL_RADIUS=n.length,t.gaussianCoefficients={value:n}}let d=u.setSize.bind(u);u.setSize=(e,t)=>{d(Math.max(1,e>>1),Math.max(1,t>>1))},s.addPass(u),s.addPass(new ii);let f=new $r({uniforms:{tDiffuse:{value:null},uTiempo:{value:0},uResolucion:{value:new E(1,1)}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uTiempo;
      uniform vec2 uResolucion;
      varying vec2 vUv;
      void main() {
        vec4 color = texture2D(tDiffuse, vUv);
        float luminancia = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
        color.rgb = mix(vec3(luminancia), color.rgb, 1.14);
        color.rgb = clamp((color.rgb - 0.5) * 1.07 + 0.5, 0.0, 1.0);
        vec2 d = vUv - 0.5;
        color.rgb *= mix(1.0, 0.72, smoothstep(0.3, 0.85, length(d * vec2(1.0, 0.9)) * 1.25));
        vec2 p = vUv * uResolucion + fract(uTiempo * 7.13) * vec2(97.0, 41.0);
        float grano = fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5;
        color.rgb += grano * 0.03;
        gl_FragColor = color;
      }
    `});s.addPass(f);for(let e of s.passes)a.registrar(e);return a.registrar(s),{composer:s,bloom:u,acabado:f,quitarAntialias:()=>c.quitarAntialias()}}var fi=class{#e=[];#t=!1;registrar(e){return this.#t?e.dispose():this.#e.push(e),e}liberar(){if(!this.#t){this.#t=!0;for(let e of this.#e.reverse())try{e.dispose()}catch(e){console.warn(`No se pudo liberar un recurso de la escena.`,e)}this.#e.length=0}}get liberado(){return this.#t}};function pi(t){t.traverse(t=>{if(t instanceof l||t instanceof e){let e=t;e.geometry.dispose();for(let t of Array.isArray(e.material)?e.material:[e.material])t.dispose();e instanceof f&&e.dispose()}else t instanceof s&&t.dispose()})}function mi(e,t,n){let r=1-Math.exp(-2*Math.PI*t/n),i=new Float32Array(e.length),a=0;for(let t=0;t<e.length;t++)a+=r*(e[t]-a),i[t]=a;return i}function hi(e,t,n){let r=mi(e,t,n);for(let t=0;t<e.length;t++)r[t]=e[t]-r[t];return r}function gi(e){let t=new Float32Array(e.length),n=0,r=0,i=0,a=0,o=0,s=0,c=0;for(let l=0;l<e.length;l++){let u=e[l];n=.99886*n+u*.0555179,r=.99332*r+u*.0750759,i=.969*i+u*.153852,a=.8665*a+u*.3104856,o=.55*o+u*.5329522,s=-.7616*s-u*.016898,t[l]=n+r+i+a+o+s+c+u*.5362,c=u*.115926}return t}function _i(e){let t=new Float32Array(e.length),n=0;for(let r=0;r<e.length;r++)n=(n+.02*e[r])/1.02,t[r]=n;return t}function vi(e){let t=e.sampleRate,n=Math.floor(t*.08),r=(e,n,i)=>i>0?r(hi(e,n,t),n,i-1):e,i=(e,n,r)=>r>0?i(mi(e,n,t),n,r-1):e,a=(r,i)=>{let a=Math.floor(t*r),o=e.createBuffer(2,a,t);for(let e=0;e<2;e++){let t=new Float32Array(a+n);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;let r=i(t);for(let e=0;e<n;e++){let t=e/n;r[e]=r[e]*Math.sqrt(t)+r[a+e]*Math.sqrt(1-t)}let s=0;for(let e=0;e<a;e++)s+=r[e]*r[e];let c=.25/Math.sqrt(s/a||1),l=o.getChannelData(e);for(let e=0;e<a;e++)l[e]=r[e]*c}return o};return{rumor:a(9.7,e=>mi(r(gi(e),75,3),950,t)),siseo:a(7.3,e=>i(hi(e,700,t),2400,2)),burbujeo:a(6.1,e=>i(r(e,2e3,2),5e3,2)),grave:a(5.3,e=>r(_i(e),55,2))}}var yi=Float32Array.from({length:32},(e,t)=>Math.sin(Math.PI/2*(t/31))**2);function bi(e,t,n,r,i){let a=Math.max(n,.01);return e.setValueCurveAtTime(yi.map(e=>e*r),t,a),e.setTargetAtTime(0,t+a,i),t+a+i*6}var xi=1,Si=[[-30,-.7],[0,0],[30,.7]],Ci=1.3,wi=class{#e=null;#t=!1;#n=null;#r=new Set;#i=new Map;#a=-1/0;#o=!1;#s;constructor(e=1){this.#s=e}get on(){return this.#t}#c(){if(this.#e)return this.#e;let e=window.AudioContext??window.webkitAudioContext;if(!e)return null;let t=new e,n=t.createGain();n.gain.value=.38;let r=t.createDynamicsCompressor();r.threshold.value=-10,r.knee.value=8,r.ratio.value=3,r.attack.value=.02,r.release.value=.4,n.connect(r).connect(t.destination);let i={ctx:t,master:n,...vi(t)};return this.#e=i,this.#l(i),i}#l({ctx:e,master:t,rumor:n}){let r=e.createBufferSource();r.buffer=n,r.loop=!0;let i=e.createGain();i.gain.value=.11;let a=e.createOscillator();a.frequency.value=.047;let o=e.createGain();o.gain.value=.025,a.connect(o).connect(i.gain),r.connect(i).connect(t);let s=e.createBufferSource();s.buffer=n,s.loop=!0,s.playbackRate.value=.83;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=420,c.Q.value=.5;let l=e.createGain();l.gain.value=.08,s.connect(c).connect(l).connect(t),r.start(0,Math.random()*n.duration),s.start(0,Math.random()*n.duration),a.start()}alternar(){let e=this.#c();return e&&(this.#t=!this.#t,this.#t&&!this.#o?e.ctx.resume().catch(()=>{}):e.ctx.suspend().catch(()=>{}),this.#u()),this.#t}ocultar(e){this.#o=e;let t=this.#e;t&&this.#t&&(e?t.ctx.suspend().catch(()=>{}):t.ctx.resume().catch(()=>{}),this.#u())}#u(){this.#n&&=(this.#n.disconnect(),null),this.#r.clear(),this.#a=-1/0}#d(e){let t=this.#i.get(e);if(!t){let n=Ht(e,this.#s),r=Si.map(([e,t])=>{let r=e===0?n.distancia:Vt(n.ola,e,this.#s),i=Ze*Tt(r),a=e===0?n.rompe:Bt(n.ola,e,r),o=Math.hypot(e,14+r)/30;return{rompe:a,fuerza:(i/xi)**1.5/Math.max(o,.6)*(e===0?.8:.55),panorama:t}});if(t={evento:n,roturas:r,empieza:Math.min(...r.map(e=>e.rompe))-Ci},this.#i.set(e,t),this.#i.size>64){let e=this.#i.keys().next().value;e!==void 0&&this.#i.delete(e)}}return t}actualizar(e,t){let n=this.#e;if(!this.#t||this.#o||!n||n.ctx.state!==`running`||t<=0||e<this.#a)return;this.#a=e+.5,this.#n||(this.#n=n.ctx.createGain(),this.#n.connect(n.master));let r=Math.floor(e/Qe)-3;for(let i=r;i<r+8;i++){if(this.#r.has(i))continue;let r=this.#d(i),a=(r.empieza-e)/t;a>2.5||a<-.5||(this.#r.add(i),this.#f(n,this.#n,r,e,t))}}#f(e,t,n,r,i){let a=e.ctx.currentTime,o=e=>a+Math.max(0,(e-r)/i);for(let{rompe:r,fuerza:i,panorama:a}of n.roturas)this.#m(e,t,o(r),i,a);let{evento:s}=n,c=Rt(s.ola,0,this.#s),l=(s.altura/xi)**1.2,u=o(s.orilla);this.#h(e,t,u,c.subida/i,l),this.#g(e,t,u+c.subida/i,c.bajada/i,l)}#p(e,t,n,r){let i=e.ctx.createBufferSource();return i.buffer=t,i.loop=!0,i.playbackRate.value=.92+Math.random()*.16,i.start(n,Math.random()*t.duration),i.stop(r+.05),i}#m(e,t,n,r,i){let{ctx:a}=e,o=a.createStereoPanner();o.pan.value=i,o.connect(t);let s=Math.max(a.currentTime,n-Ci),c=a.createGain(),l=bi(c.gain,s,n+.2-s,.32*r,.6);this.#p(e,e.siseo,s,l).connect(c).connect(o);let u=Math.max(a.currentTime,n-.15),d=a.createBiquadFilter();d.type=`lowpass`,d.Q.value=.5,d.frequency.setValueAtTime(900,u),d.frequency.linearRampToValueAtTime(2400,u+.45),d.frequency.setTargetAtTime(1e3,u+.45,.9);let f=a.createGain(),p=bi(f.gain,u,.45,1.3*r,.85);this.#p(e,e.rumor,u,p).connect(d).connect(f).connect(o);let m=a.createBiquadFilter();m.type=`lowpass`,m.frequency.value=160,m.Q.value=.5;let h=a.createGain(),g=bi(h.gain,u+.1,.22,.7*r,.4);this.#p(e,e.grave,u+.1,g).connect(m).connect(h).connect(o)}#h(e,t,n,r,i){let{ctx:a}=e,o=a.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(1400,n),o.frequency.linearRampToValueAtTime(700,n+r),o.Q.value=.5;let s=a.createGain(),c=bi(s.gain,n,.6,.3*i,r*.45);this.#p(e,e.rumor,n,c).connect(o).connect(s).connect(t);let l=a.createGain();bi(l.gain,n,.5,.16*i,r*.4),this.#p(e,e.siseo,n,c).connect(l).connect(t)}#g(e,t,n,r,i){let{ctx:a}=e,o=a.createGain(),s=bi(o.gain,n,Math.min(.8,r*.3),.07*i,r*.35);this.#p(e,e.burbujeo,n,s).connect(o).connect(t);let c=a.createGain();bi(c.gain,n,Math.min(.6,r*.25),.09*i,r*.3),this.#p(e,e.siseo,n,s).connect(c).connect(t)}destruir(){this.#t=!1,this.#u(),this.#e?.ctx.close().catch(()=>{}),this.#e=null}};function Ti(e){let{minX:t,maxY:n}=e.caja,r=e=>{let r=``;for(let i=0;i+1<e.length;i+=2)r+=`${i===0?`M`:`L`}${(e[i]??0)-t} ${n-(e[i+1]??0)}`;return`${r}Z`};return e.piezas.map(e=>r(e.exterior)+e.agujeros.map(r).join(``)).join(``)}function Ei(e,t,n,r){let i=document.createElement(`canvas`);[i.width,i.height]=n;let a=i.getContext(`2d`,{willReadFrequently:!0});a&&(a.scale(i.width/e,-i.height/t),a.translate(0,-t),r(a));let o=new ve(i);return o.colorSpace=Se,o.anisotropy=8,o}var Di=new P,Oi=new P,ki=new P,Ai=new P,ji=new P(0,1,0),Mi=new P(0,0,1),Ni=class{#e=[];#t=[];#n=[];#r(e,t){return this.#e.push(e.x,e.y,e.z),this.#t.push(t.r,t.g,t.b),this.#e.length/3-1}#i(e,t,n,r){for(let i=0;i<n;i++){let n=(i+1)%r;this.#n.push(e+i,e+n,t+i,e+n,t+n,t+i)}}superficie(e,t,n,r){let i=-1;for(let a=0;a<=t;a++){let o=-1;for(let i=0;i<=e;i++){r(i/e,a/t,Di);let s=this.#r(Di,n);i===0&&(o=s)}a>0&&this.#i(i,o,e,e+1),i=o}return this}tubo(e,t,n,r){let i=-1,a=e.length-1;for(let o=0;o<=a;o++){Oi.subVectors(e[Math.min(o+1,a)],e[Math.max(o-1,0)]).normalize(),ki.crossVectors(Oi,Math.abs(Oi.y)>.9?Mi:ji).normalize(),Math.abs(Oi.y)>.9&&ki.cross(Oi).normalize(),Ai.crossVectors(ki,Oi).normalize();let[s,c]=t(o/a),l=-1;for(let t=0;t<n;t++){let i=t/n*2*Math.PI;Di.copy(e[o]).addScaledVector(Ai,s*Math.cos(i)).addScaledVector(ki,c*Math.sin(i));let a=this.#r(Di,r);t===0&&(l=a)}if(o>0&&this.#i(i,l,n,n),o===0||o===a){let t=this.#r(e[o],r);for(let e=0;e<n;e++){let r=l+e,i=l+(e+1)%n;this.#n.push(...o===0?[t,i,r]:[t,r,i])}}i=l}return this}capsula(e,t,n,r,i,a=8){let o=new P().subVectors(t,e).normalize(),s=[],c=[],l=[.98,.72,.3,0];for(let t of l)s.push(e.clone().addScaledVector(o,-t*n)),c.push(n*Math.sqrt(1-t*t));for(let e of[...l].reverse())s.push(t.clone().addScaledVector(o,e*r)),c.push(r*Math.sqrt(1-e*e));return this.tubo(s,e=>{let t=c[Math.round(e*(c.length-1))];return[t,t]},a,i)}elipsoide(e,t,n,r=10){return this.superficie(r,Math.ceil(r*.7),n,(n,r,i)=>{let a=2*Math.PI*n,o=Math.PI*r;i.set(Math.sin(o)*Math.cos(a),-Math.cos(o),Math.sin(o)*Math.sin(a)).multiply(t).add(e)})}caja(e,t,n){for(let[r,i,a]of[[1,2,0],[2,0,1],[0,1,2]])for(let o of[-1,1])this.superficie(1,1,n,(n,s,c)=>{c.setComponent(r,o*(n-.5)*t.getComponent(r)),c.setComponent(i,(s-.5)*t.getComponent(i)),c.setComponent(a,o/2*t.getComponent(a)),c.add(e)});return this}crear(){let e=new O;return e.setAttribute(`position`,new a(this.#e,3)),e.setAttribute(`color`,new a(this.#t,3)),e.setIndex(this.#n),e.computeVertexNormals(),e}},{clamp:Pi,lerp:Fi,smoothstep:Ii}=n,V=-5.55,Li=5.9;function H(e){let t=(e-V)/11.45;return t>.32?.92+.5*((t-.32)/.68)**2:.92+.12*((.32-t)/.32)**2}function Ri(e){let t=Pi((e-V)/11.45,0,1);return t>.44?1.58*(1-((t-.44)/.56)**2.15)**.92:.92+.66*(1-((.44-t)/.44)**1.9)}var zi=[[V,.46],[-4.9,.16],[-4.2,-.08],[-2.5,-.42],[-.3,-.58],[2,-.5],[3.6,-.26],[4.6,.02],[5.3,.46],[5.75,1.02],[Li,1.42]],Bi=e=>kn(zi,e);function Vi(e,t,n){let r=H(e),i=Math.min(Bi(e),r),a=t*Math.PI/2,o=Fi(.6,1.02,Ii(e,.5,5.4))+.16*Ii(-e,2.5,5.5),s=r-(r-i)*Math.sin(a),c=.3*Ii(-e,4.4,5.55)*((s-.46)/.58);return n.set(e-c,s,Ri(e)*Math.max(Math.cos(a),0)**o)}var Hi=15.6,U=e=>1-.03*(e-1)+.12*Math.sin(Math.PI*Pi((e-2)/13.4,0,1)),Ui=2.2,Wi=4.75,Gi={abajo:new P(5.6,1.44,0),arriba:new P(U(13.4)+.08,13.4,0)},Ki={base:new P(4.7,1.36,0),punta:new P(7.05,1.66,0)},W={popa:-4.35,proa:-.95,ancho:.9,piso:.4},{clamp:qi,lerp:G,smoothstep:Ji}=n,K=(e,t,n)=>new P(e,t,n),q={x0:-5.95,x1:5.95,y0:-.65,y1:1.5},Yi=I(.74,.58,.4),Xi=I(.66,.54,.4),Zi=I(.95,.92,.85),Qi=I(.62,.27,.11),$i=I(.95,.68,.34),ea=I(.05,.07,.09),ta=I(.82,.82,.8),na=I(.86,.66,.3),ra=I(1,.78,.05);function ia(){let e=[],t=[],n=[],r=new P;for(let i of[-1,1]){let a=e.length/3;for(let o=0;o<=46;o++){let s=o/46,c=G(V,Li,s-Math.sin(2*Math.PI*s)/14);for(let s=0;s<=14;s++){Vi(c,s/14,r),e.push(r.x,r.y,i*r.z);let l=(r.y-q.y0)/(q.y1-q.y0);if(t.push((r.x-q.x0)/(q.x1-q.x0),(l+ +(i>0))/2),o===0||s===0)continue;let u=a+o*15+s,[d,f,p]=[u-14-2,u-14-1,u-1];n.push(...i>0?[d,f,p,f,u,p]:[d,p,f,f,p,u])}}}let i=new O;i.setAttribute(`position`,new a(e,3)),i.setAttribute(`uv`,new a(t,2));let o=new Float32Array(e.length).fill(1);return i.setAttribute(`color`,new M(o,3)),i.setIndex(n),i.computeVertexNormals(),i}function aa(){let e=q.x1-q.x0,t=q.y1-q.y0;return Ei(e,2*t,[2048,512],n=>{for(let r of[-1,1]){let i=r>0?t:0;n.save(),n.beginPath(),n.rect(0,i,e,t),n.clip(),n.translate(-q.x0,i-q.y0),n.fillStyle=`#e4141c`,n.fillRect(q.x0,q.y0,e,t);let a=(e,t,r,i=q.x0,a=q.x1)=>{n.beginPath();for(let e=0;e<=60;e++){let r=G(i,a,e/60);n.lineTo(r,t(r))}for(let t=60;t>=0;t--){let r=G(i,a,t/60);n.lineTo(r,e(r))}n.fillStyle=r,n.fill()},o=e=>.07+.0035*e*e;a(()=>q.y0,o,`#0d2036`),a(o,e=>o(e)+.13,`#f7f1e2`);let s=e=>H(e)-.2;a(s,e=>s(e)+.045*Ji(5.2-e,0,.8),`#f3bf52`,V+.35,5.2),a(e=>H(e)-.05,e=>H(e)+.1,`#a80c14`),n.translate(-3.55,.62),n.scale(r,1);let{caja:c}=an,l=1.75/(c.maxX-c.minX);n.scale(l,-l),n.translate((c.minX-c.maxX)/2,(c.minY-c.maxY)/2),n.fillStyle=`#ffe9b8`,n.fill(new Path2D(Ti(an)),`evenodd`),n.restore()}})}function J(e,t){let n=Math.max(Ri(e),.05);return H(e)-.05+.08*(1-Math.min(Math.abs(t)/n,1)**2)}var oa={popa:W.proa,proa:3.35},sa=e=>G(1.02,.42,Ji(e,.2,3.6))*(1-.5*Ji(e,2.9,oa.proa)),ca=e=>G(.48,.3,Ji(e,oa.popa,3))*(1-.85*Ji(e,2.85,oa.proa));function la(){let e=new Ni,t=new P;e.superficie(12,6,Qi,(e,n,r)=>{Vi(V,n,t),r.set(t.x,t.y,G(-t.z,t.z,e))});for(let n of[-1,1]){let r=[];for(let e=0;e<=40;e++)Vi(G(V,Li,e/40),0,t),r.push(K(t.x,t.y+.012,n*Math.max(t.z-.03,0)));e.tubo(r,()=>[.032,.055],6,$i)}Vi(V,0,t),e.tubo([K(t.x,t.y+.012,-t.z),K(t.x,t.y+.03,0),K(t.x,t.y+.012,t.z)],()=>[.032,.05],6,$i);for(let t of[-1,1]){let n=(e,n,r)=>{let i=sa(e)-.09*n;return r.set(e,J(e,i)-.03+(ca(e)+.03)*n,t*i)};e.superficie(18,2,Qi,(e,t,r)=>n(G(oa.popa,oa.proa,e),t,r));for(let r of[-.45,.42,1.42,2.28]){let i=(i,a,o)=>{e.superficie(16,1,o,(e,o,s)=>{let c=2*Math.PI*e,l=Math.cos(c),u=Math.sin(c),d=Math.sign(l)*Math.abs(l)**.7*(.25+i)*o,f=Math.sign(u)*Math.abs(u)**.8*(.22+i*2.4)*o;n(r+d,.56+f,s),s.z+=t*a})};i(.035,.008,na),i(0,.016,ea)}}e.superficie(1,1,Qi,(e,t,n)=>{let r=G(-1,1,e)*sa(oa.popa);n.set(oa.popa,G(W.piso,J(oa.popa,0)+.46,t),r)}),e.caja(K(-.5,J(-.5,0)+.54,0),K(.95,.07,.78),Qi);for(let t of[-1,1]){let n=[.1,.7,1.3,1.9,2.4].map(e=>{let n=sa(e)-.24;return K(e,J(e,n)+ca(e)+.12,t*n)});e.tubo(n,()=>[.022,.022],5,$i)}for(let t of[-1,1]){for(let n of[0,.05])e.superficie(10,1,Qi,(e,r,i)=>{let a=G(W.popa,W.proa,e),o=W.ancho+n+.02;i.set(a,J(a,o)-.04+(.12+.2*e**1.5)*r,t*o)});let n=Array.from({length:9},(e,n)=>{let r=G(W.popa,W.proa,n/8);return K(r,J(r,.95)+.08+.2*(n/8)**1.5,t*(W.ancho+.045))});e.tubo(n,()=>[.02,.05],6,$i);for(let n of[-1.5,-2.9]){let r=J(n,1.08);e.tubo([K(n,r,t*1.12),K(n,r+.14,t*1.12),K(n,r+.2,t*1.12)],e=>e<.9?[.075,.075]:[.055,.055],10,ta)}}e.tubo([K(-5.05,1.06,0),K(-4.5,1.12,0),K(-3.85,1.2,0)],e=>[.04-.015*e,.035-.012*e],6,$i);let n=Array.from({length:19},(e,t)=>G(.95,Hi,t/18));e.tubo(n.map(e=>K(U(e),e,0)),e=>{let t=1-.45*Ji(e,.55,1);return[.115*t,.08*t]},10,$i);for(let{y:t,largo:n}of ua)for(let r of[-1,1])e.tubo([K(U(t),t,0),K(U(t)-.1,t+.05,r*n/2),da(t,n,r)],e=>[.018,.05-.015*e],6,$i);return e.tubo([Ki.base,Ki.punta],e=>[.075-.02*e,.075-.02*e],8,$i),e.tubo([K(5.72,1.45,0),K(5.92,1.48,0)],()=>[.1,.1],8,ta),e.crear()}var ua=[{y:5.9,largo:1.02},{y:10,largo:.8}],da=(e,t,n)=>K(U(e)-.2,e+.1,n*t);function fa(){return new Ni().tubo([K(-.05,0,0),K(-Wi*.5,.01,0),K(-Wi,.02,0)],e=>[.095-.02*e,.06-.01*e],8,$i).crear()}function pa(){let e=new Ni,t=[[Vi(V,0,new P).x,V,1,0],[V,W.popa,4,0],[W.popa,W.proa,10,W.ancho],[W.proa,Li-.02,22,0]];for(let n of[-1,1]){for(let[r,i,a,o]of t)e.superficie(a,4,Yi,(e,t,a)=>{let s=G(r,i,e),c=G(Math.max(Ri(s)-.04,0),o,t);a.set(s,J(Math.max(s,V),c),n*c)});e.superficie(8,1,Zi,(e,t,r)=>{let i=G(W.popa,W.proa,e);r.set(i,G(W.piso,J(i,W.ancho),t),n*W.ancho)}),e.caja(K((W.popa+W.proa)/2+.2,W.piso+.36,n*(W.ancho-.23)),K(W.proa-W.popa-.6,.06,.46),Xi),e.superficie(1,1,Zi,(e,t,r)=>r.set(G(W.popa+.5,W.proa,e),W.piso+.34*t,n*(W.ancho-.45)))}e.superficie(1,1,Xi,(e,t,n)=>n.set(G(W.popa,W.proa,e),W.piso,G(-1,1,t)*W.ancho)),e.superficie(1,1,Zi,(e,t,n)=>n.set(W.popa,G(W.piso,J(W.popa,0),t),G(-1,1,e)*W.ancho)),e.superficie(18,8,Zi,(e,t,n)=>{let r=G(oa.popa-.05,oa.proa,e),i=sa(r)-.06,a=G(-i,i,t),o=Math.abs(2*t-1);n.set(r,J(r,i)+ca(r)+.07*(1-o**2)-.02*o**6,a)}),e.caja(K(4.05,J(4.05,0)+.04,0),K(.5,.08,.5),Zi);let n=Array.from({length:11},(e,t)=>{let n=G(-.8,.8,t/10)*Math.PI+Math.PI/2;return K(-5.35+.05*Math.sin(n),1.62+.24*Math.sin(n),.62+.2*Math.cos(n))});return e.tubo(n,()=>[.07,.07],7,ra),e.crear()}var ma=(e,t=.75)=>K(t,H(t),e*(Ri(t)-.06)),ha=[-4.3,-2.75,-1.1,.45,2,3.45,4.6],ga=(e,t,n)=>K(e,H(e)+n,t*(qi(Ri(e)-.08,0,2)+.05*n)),Y=(e,t,n)=>new P(e,t,n),_a=new T(.55,.56,.58),va=new T(.72,.73,.74),ya=new T(1.1,1.02,.86),ba=new T(1,.2,.12);function xa(){let e=[],t=(t,n,...r)=>{e.push({puntos:r,grueso:t,color:n})},n=Y(U(13.4),13.4,0),r=Y(U(Hi),Hi-.05,0),[i,a]=ua;for(let e of[-1,1]){let r=da(i.y,i.largo,e),o=da(a.y,a.largo,e);t(.011,_a,ma(e),r,o,n),t(.01,_a,ma(e,1.25),Y(U(i.y),i.y-.1,0)),t(.01,_a,ma(e,.4),Y(U(i.y),i.y-.1,0)),t(.008,_a,r,Y(U(a.y),a.y-.1,0));for(let n of ha)t(.025,va,ga(n,e,0),ga(n,e,.64));for(let n of[.34,.62])t(.007,va,...ha.map(t=>ga(t,e,n)));t(.028,va,ga(4.6,e,.64),Y(5.45,H(5.45)+.68,e*.42),Y(Li+.12,H(Li)+.66,e*.16),Y(Li+.16,H(Li)+.66,0)),t(.025,va,Y(5.45,H(5.45),e*.4),Y(5.45,H(5.45)+.68,e*.42));let s=Y(V-.05,H(V)+.66,e*.84);t(.028,va,ga(-4.3,e,.64),s,Y(V-.12,H(V)+.66,0)),t(.025,va,Y(V+.02,H(V),e*.84),s),t(.009,_a,Y(V+.05,H(V),e*.55),Y(-4.55,4.2,0))}return t(.01,_a,Y(-4.55,4.2,0),r),t(.012,_a,Gi.abajo,Gi.arriba),t(.012,_a,Ki.punta,Y(5.45,.5,0)),t(.008,ya,Y(Ki.punta.x-.05,Ki.punta.y,0),Y(U(14.1)+.2,14.1,0)),t(.01,ya,Y(U(1.4)-.14,1.4,.05),Y(U(15)-.12,15,.03)),e}function Sa(e){let{botavara:t,comba:n,punoFoque:r,punoGennaker:i}=e,a=e=>Y(U(Ui)-Math.cos(t)*e,Ui-.08,Math.sin(t)*e),o=n>=0?1:-1,s=-.35,c=Y(s,J(s,1.25)+.05,o*(Ri(s)-.3)),l=Y(-4.7,H(-4.7)+.05,o*(Ri(-4.7)-.05)),u=e=>Y(e,J(e,1.12)+.15,o*1.12),d=Y(-3.55,J(-3.55,0)+.1,Math.sin(t)*W.ancho);return[{puntos:[a(Wi-.35),d],grueso:.03,color:ya},{puntos:[a(1.5),Y(.88,1.25,0)],grueso:.022,color:ya},{puntos:[r,c,u(-1.5)],grueso:.016*Math.min(1,4*e.despliegueFoque),color:ba},{puntos:[i,l,u(-2.9)],grueso:.016*Math.min(1,4*e.despliegueGennaker),color:ba}]}var Ca=class{malla;#e;#t;#n;#r;constructor({conAtmosfera:e},t){let n=t.reduce((e,{puntos:t})=>e+t.length-1,0),r=new O,i=(e,t)=>{let i=new M(new Float32Array(n*4*t),t);return r.setAttribute(e,i),i};this.#e=i(`position`,3),this.#t=i(`final`,3),this.#n=i(`color`,4),this.#r=i(`grueso`,1);let a=i(`esquina`,2),o=[];for(let e=0;e<n;e++){let t=e*4;for(let e=0;e<4;e++)a.setXY(t+e,e>>1,(e&1)*2-1);o.push(t,t+1,t+2,t+2,t+1,t+3)}r.setIndex(o);let s={value:new E(1920,1080)},c=e(new b({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}),`jarcia`,{uniformes:{uPantalla:s},declaracionesVertex:`
          uniform vec2 uPantalla;
          attribute vec3 final;
          attribute vec2 esquina;
          attribute float grueso;
        `,vertex:`
          vec4 desde = gl_Position;
          vec4 hasta = projectionMatrix * modelViewMatrix * vec4(final, 1.0);
          vec2 tramo = (hasta.xy / hasta.w - desde.xy / desde.w) * uPantalla;
          vec2 traves = vec2(-tramo.y, tramo.x) / max(length(tramo), 1e-4);
          gl_Position = mix(desde, hasta, esquina.x);
          // Grueso en píxeles: por debajo de uno y cuarto, se pinta de ese ancho y más transparente
          float enPantalla = grueso * projectionMatrix[1][1] * 0.5 * uPantalla.y / gl_Position.w;
          float pintado = max(enPantalla, 1.25);
          vColor.a *= min(enPantalla / pintado, 1.0);
          gl_Position.xy += traves * esquina.y * pintado / uPantalla * gl_Position.w;
        `});this.malla=new l(r,c),this.malla.frustumCulled=!1;let u=s.value;this.malla.onBeforeRender=e=>{let t=e.getRenderTarget();t?u.set(t.width,t.height):e.getDrawingBufferSize(u)},this.tender(t)}tender(e){let t=0;for(let{puntos:n,grueso:r,color:i}of e)for(let e=0;e+1<n.length;e++)for(let a=0;a<4;a++,t++)this.#e.setXYZ(t,n[e].x,n[e].y,n[e].z),this.#t.setXYZ(t,n[e+1].x,n[e+1].y,n[e+1].z),this.#n.setXYZW(t,i.r,i.g,i.b,1),this.#r.setX(t,r);for(let e of[this.#e,this.#t,this.#n,this.#r])e.needsUpdate=!0}},{clamp:wa,lerp:Ta,smoothstep:Ea}=n,Da=[[-5.5,.1],[-4.7,.3],[-3.4,.2],[-1.5,.1],[.8,.14],[2.4,.34],[3.6,.52],[4.4,.4],[4.9,.05]],Oa=[[-5.5,.7],[-3,.45],[0,.55],[2.4,.75],[3.8,.5],[4.9,.08]],ka=[[-5.5,.75],[-4,.7],[-2,.42],[.4,.45],[2.2,.72],[3.6,.95],[4.9,.9]],Aa=e=>Math.max(Ri(e)*(1-.35*Ea(e,2,5))-.06,.02)*(1-Ea(e,4.2,4.95));function ja(){let e=[],t=[],n=[];for(let r of[-1,1]){let i=e.length/3;for(let a=0;a<=56;a++){let o=Ta(-5.5,4.9,a/56);for(let s=0;s<=5;s++){let c=s/5,l=kn(Oa,o)*c**1.3,u=kn(Da,o)*(1-c**1.6);if(e.push(o,u,r*(Aa(o)+l)),t.push(kn(ka,o),c,r*(l+.6*u+.01)),a===0||s===0)continue;let d=i+a*6+s,[f,p,m]=[d-5-2,d-5-1,d-1];n.push(f,p,m,p,d,m)}}}let r=new O;return r.setAttribute(`position`,new a(e,3)),r.setAttribute(`espumada`,new a(t,3)),r.setIndex(n),r.computeVertexNormals(),r}var Ma=420,Na=3.2;function Pa(){let e=Ae(4711),t=[],n=[],r=[];for(let i=0;i<Ma;i++){let a=i%3==0?-1:1,o=3.1+1.6*e();t.push(o,.1+.25*e(),a*(Aa(o)+.05)),n.push(-1.4-1.6*e(),1.5+2.6*e()**2,a*(.7+1.3*e()),.7*e()**1.5),r.push(i%8==0?.2+.15*e():.012+.02*e())}let i=new O;return i.setAttribute(`position`,new a(t,3)),i.setAttribute(`impulso`,new a(n,4)),i.setAttribute(`radio`,new a(r,1)),i}function Fa({escena:t,conAtmosfera:n,uniformesAtmosfera:r},i){let a={value:1},o={value:4},s={value:0},c={value:0},u={value:1080},f={...i,uEmpuje:a,uMarcha:o,uRocion:s,uSombraCasco:c,uPantalla:u},m=new l(ja(),n(new d({color:new T(.9,.92,.94),roughness:.85,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}),`bigote`,{uniformes:f,declaracionesVertex:`${pn}
          uniform float uEmpuje;
          uniform float uMarcha;
          attribute vec3 espumada;
          varying vec3 vEspumada;
          varying float vLargo;
        `,beginVertex:`
          vec4 enMar = modelMatrix * vec4(transformed.x, 0.0, transformed.z, 1.0);
          vEspumada = espumada;
          // El dibujo de la espuma se queda en el agua: visto desde el barco, corre hacia popa
          vLargo = position.x + uMarcha * uTiempo;
          // La cresta sube y baja a trozos. El pie queda un poco por encima, para que no lo tape la
          // malla del mar
          transformed.y = 0.05 + transformed.y * uEmpuje * (0.7 + 0.6 * ruido1(vLargo * 1.7))
            + alturaSuperficie(vec2(enMar.x, -enMar.z - D_ORILLA), uTiempo, 0.0);
        `,declaracionesFragment:`
          uniform sampler2D uEspuma;
          uniform float uEmpuje;
          uniform float uSombraCasco;
          varying vec3 vEspumada;
          varying float vLargo;
        `,fragment:e=>e.replace(`#include <color_fragment>`,`#include <color_fragment>
              vec4 grumos = texture2D(uEspuma, vec2(vLargo * 0.27, 0.5 * vEspumada.y));
              vec4 hilos = texture2D(uEspuma, vec2(vLargo * 0.71, 1.1 * vEspumada.y) + 0.37);
              float dibujo = 0.4 * grumos.g + 0.3 * grumos.r + 0.3 * hilos.r;
              // Cerrada al pie, sobre el agua, y deshecha en la cresta
              float carga = vEspumada.x * min(uEmpuje, 1.15) * (0.68 + 0.42 * vEspumada.y);
              diffuseColor.a = smoothstep(1.0 - carga, 1.3 - carga, dibujo)
                * smoothstep(-0.05, 0.12, vEspumada.y)
                * (1.0 - 0.7 * smoothstep(0.85, 1.0, vEspumada.y));
              diffuseColor.rgb *= 0.84 + 0.2 * hilos.g;`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
              float enSombra = step(0.0, vEspumada.z * uSombraCasco)
                * (1.0 - smoothstep(0.75, 1.1, abs(vEspumada.z) / max(abs(uSombraCasco), 0.01)));
              reflectedLight.directDiffuse *= 1.0 - 0.75 * enSombra;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
              totalEmissiveRadiance += uSolColor * 0.03;`)})),h=new e(Pa(),n(new ae({color:new T(1.5,1.55,1.6),transparent:!0,depthWrite:!1}),`rociones`,{uniformes:f,declaracionesVertex:`${pn}
          uniform float uRocion;
          uniform float uPantalla;
          attribute vec4 impulso;
          attribute float radio;
          varying float vGota;
        `,beginVertex:`
          // Salen cuando la proa toca fondo; unas veces más y otras menos
          float ciclos = (uTiempo + 0.35) / ${L(Na)};
          float fuerza = uRocion * azar11(floor(ciclos) * 0.37 + 2.1);
          float vida = fract(ciclos) * ${L(Na)} - impulso.w;
          vec3 vuelo = impulso.xyz * (0.6 + 0.6 * fuerza);
          transformed += vuelo * max(vida, 0.0) - vec3(0.0, 4.9 * vida * vida, 0.0);
          vec4 enMar = modelMatrix * vec4(transformed.x, 0.0, transformed.z, 1.0);
          transformed.y += alturaSuperficie(vec2(enMar.x, -enMar.z - D_ORILLA), uTiempo, 0.0);
          // Se deshacen en el aire
          vGota = step(0.0, vida) * (1.0 - smoothstep(0.45, 1.05, vida)) * smoothstep(0.12, 0.6, fuerza);
        `,vertex:`
          float enPantalla = radio * (1.0 + 1.5 * max(vida, 0.0)) * projectionMatrix[1][1] * uPantalla / gl_Position.w;
          gl_PointSize = max(enPantalla, 1.5);
          vGota *= min(enPantalla / 1.5, 1.0) * (radio > 0.1 ? 0.16 : 1.0);
        `,declaracionesFragment:`varying float vGota;
`,fragment:e=>e.replace(`#include <color_fragment>`,`#include <color_fragment>
            float borde = length(gl_PointCoord - 0.5) * 2.0;
            diffuseColor.a = 0.7 * vGota * (1.0 - smoothstep(0.2, 1.0, borde));`)}));h.onBeforeRender=e=>{u.value=e.getRenderTarget()?.height??e.domElement.height};let g=new p;for(let e of[m,h])e.frustumCulled=!1,g.add(e);return m.renderOrder=1,h.renderOrder=2,t.add(g),{actualizar({x:e,z:t,rumbo:n,velocidad:i,vientoProa:l,vientoEstribor:u},d){g.position.set(e,0,t),g.rotation.y=n,o.value=i;let f=Math.min(i/3.4,1.15);a.value=f*f*wa(1+1.6*d,.6,1.7),s.value=Math.min(Math.hypot(l,u)/8,1)*Ea(i,1.5,3);let p=r.uSolDir.value,m=p.x*Math.sin(n)+p.z*Math.cos(n);c.value=-1.05*m/p.y}}}var{degToRad:Ia,lerp:La,smoothstep:Ra}=n,za=new P,X=new P,Ba=new P,Va=new P,Ha=class{geometria=new O;columnas;filas;#e;#t;#n;#r;constructor(e,t,n){this.columnas=e,this.filas=t;let r=(e+1)*(t+1);this.#e=new Float32Array(r*3),this.#t=new Float32Array(r*3),this.#n=new Float32Array(r*2),this.#r=Float32Array.from({length:e+1},(t,r)=>n(r/e));let i=Math.max(...this.#r);for(let t=0;t<=e;t++)this.#r[t]/=i;let a=[];for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*(e+1)+t,i=r+e+1;a.push(r,i,r+1,r+1,i,i+1)}let{geometria:o}=this;o.setAttribute(`position`,new M(this.#e,3)),o.setAttribute(`normal`,new M(this.#t,3)),o.setAttribute(`uv`,new M(this.#n,2)),o.setIndex(a)}colocar(e,t,n,r,i,a,o=0){let{columnas:s}=this,c=e*(s+1)*3;for(let e=0;e<=s;e++){let l=e/s,u=i*this.#r[e]+a(l);this.#e[c++]=t.x+n.x*l+r.x*u,this.#e[c++]=t.y+n.y*l+r.y*u-o*4*l*(1-l),this.#e[c++]=t.z+n.z*l+r.z*u}}dibujar(e,t,n,r){let i=e*(this.columnas+1)*2;for(let e=0;e<=this.columnas;e++)this.#n[i++]=t+(n-t)*e/this.columnas,this.#n[i++]=r;this.geometria.getAttribute(`uv`).needsUpdate=!0}punto(e,t,n){let r=Math.round(e*this.columnas),i=Math.round(t*this.filas);return n.fromArray(this.#e,(i*(this.columnas+1)+r)*3)}terminar(){let{columnas:e,filas:t}=this,n=this.#e,r=(e+1)*3;for(let i=0;i<=t;i++){let a=Math.max(i-1,0)*r,o=Math.min(i+1,t)*r,s=i*r;for(let t=0;t<=e;t++){let r=t*3,i=s+Math.max(t-1,0)*3,c=s+Math.min(t+1,e)*3,l=n[c]-n[i],u=n[c+1]-n[i+1],d=n[c+2]-n[i+2],f=n[o+r]-n[a+r],p=n[o+r+1]-n[a+r+1],m=n[o+r+2]-n[a+r+2],h=p*d-m*u,g=m*l-f*d,_=f*u-p*l,v=Math.hypot(h,g,_)||1;this.#t[s+r]=h/v,this.#t[s+r+1]=g/v,this.#t[s+r+2]=_/v}}this.geometria.getAttribute(`position`).needsUpdate=!0,this.geometria.getAttribute(`normal`).needsUpdate=!0}},Ua=e=>e**.75*(1-e)**1.05,Wa=e=>Math.sin(Math.PI*e**.94)**.86,Ga={ancho:4.8,alto:12.7,pie:4.5},Ka={ancho:4.3,alto:11.7,pie:4},qa={ancho:8.4,alto:12.6},Ja=e=>Ga.pie*(.045+.955*(1-e)**.66),Ya=e=>Ka.pie*((1-e)*(1-.1*Math.sin(Math.PI*e))+.015);function Xa(e,t,n,r){let i=.075*e*r;return e=>i*e*Math.sin(7.5*e-15*t+5*n)+.01*Ra(e,.8,1)*Math.sin(31*t+17*n)}function Za(e){let t=new Ha(Math.round(14*e),Math.round(26*e),Ua);for(let e=0;e<=t.filas;e++){let n=e/t.filas;t.dibujar(e,0,Ja(n)/Ga.ancho,n)}return t}function Qa(e,{botavara:t,comba:n,flameo:r,t:i}){let a=Ra(Math.abs(t),.15,1),o=n*Ia(La(9,17,a));for(let s=0;s<=e.filas;s++){let c=s/e.filas,l=Ui+.12+Ga.alto*c,u=Ja(c),d=t+o*c**1.2;za.set(U(l)-.09,l,0),X.set(-Math.cos(d),La(.03,-.07,c),Math.sin(d)).multiplyScalar(u),Ba.set(Math.sin(d),0,Math.cos(d));let f=(.045+.075*Ra(c,0,.25))*La(1,1.25,a);e.colocar(s,za,X,Ba,n*f*u,Xa(r,i,c,u))}e.terminar()}function $a(e){return new Ha(Math.round(12*e),Math.round(24*e),Ua)}function eo(e,t){let{foque:n,comba:r,flameo:i,t:a}=t,o=Math.max(t.despliegueFoque,.001);for(let t=0;t<=e.filas;t++){let s=t/e.filas,c=Ya(s),l=c*o,u=n+r*Ia(11)*s,d=.11*Math.sin(Math.PI*s)*o;za.lerpVectors(Gi.abajo,Gi.arriba,.03+.93*s),za.x-=.5*d,za.z+=r*d,X.set(-Math.cos(u),La(.17,0,s),Math.sin(u)).multiplyScalar(l),Ba.set(Math.sin(u),0,Math.cos(u));let f=r*La(.115,.145,s)*l;e.colocar(t,za,X,Ba,f,Xa(i,a,s,l));let p=c/Ka.ancho;e.dibujar(t,p*(1-o),p,s)}e.terminar()}var to=e=>e**1.1*(1-e)**.6/.369,no=e=>Math.min(6.7*(1-e**3.4)**.62+.12,qa.ancho);function ro(e){return new Ha(Math.round(18*e),Math.round(28*e),Wa)}function io(e,t){let{comba:n,t:r}=t,i=Math.max(t.despliegueGennaker,.001),a=.6*Math.sin(.83*r+.4)+.4*Math.sin(1.97*r+2),o=.3*Ra(Math.sin(.61*r+1.1)*Math.sin(.27*r),.25,.9);for(let t=0;t<=e.filas;t++){let s=t/e.filas,c=to(s)*i;za.set(La(Ki.punta.x,U(14.1)+.24,s)+1.55*c,La(Ki.punta.y+.14,14.1,s),n*(.55+.08*a)*c),Va.set(La(1.65,U(14.1)+.24,s)-1.15*c,La(2.95+.06*a,14.1,s),n*(La(2.45,0,s)+(.95+.06*a)*c)),X.subVectors(Va,za).multiplyScalar(i);let l=Math.hypot(X.x,X.z)||1,u=La(-.1,.12,s)+.95*Ra(s,.55,1);Ba.set(X.z/l,0,-X.x/l).multiplyScalar(Math.cos(u)),Ba.y=n*Math.sin(u);let d=(.225+.05*Math.sin(Math.PI*s)+.1*s**3)*(1+.035*a),f=o*Math.exp(-(((s-.62)/.16)**2))*i,p=e=>{let t=Math.max(1-e/.16,0);return n*(-f*t*t+.012*e*Math.sin(23*r+13*s))},m=.55*(1-s)**5*i;e.colocar(t,za,X,Ba,n*d*X.length(),p,m);let h=no(s)/qa.ancho;e.dibujar(t,.5+h*(.5-i),.5+h*.5,s)}e.terminar()}var{lerp:ao}=n,oo=.92,so=`#fbf4e4`,co=`#f04a34`,lo=`#14304f`,Z=e=>`rgba(94, 70, 40, ${e})`;function Q(e,t,n,r){e.beginPath();for(let[n,r]of t)e.lineTo(n,r);e.lineWidth=n,e.strokeStyle=r,e.stroke()}function uo(e,[t,n],r,i,a){for(let o of[1,.72,.46]){e.beginPath(),e.moveTo(t,n);for(let s=0;s<=5;s++){let c=ao(r,i,s/5);e.lineTo(t+Math.cos(c)*a*o,n+Math.sin(c)*a*o)}e.fillStyle=Z(.055),e.fill()}for(let o=0;o<=5;o++){let s=ao(r,i,o/5);Q(e,[[t,n],[t+Math.cos(s)*a,n+Math.sin(s)*a]],.02,Z(.08))}}var fo=(e,t)=>Array.from({length:41},(n,r)=>[t(r/40),e*r/40]);function po(e,t,n,r){for(let i=-2;i*oo<n+1;i++){let n=i*oo;e.beginPath(),e.moveTo(-.1,n+r),e.lineTo(t+.1,n-r),e.lineTo(t+.1,n-r+oo),e.lineTo(-.1,n+r+oo),e.fillStyle=Z(.008+.014*((i*7+21)%3)),e.fill(),Q(e,[[-.1,n+r],[t+.1,n-r]],.035,Z(.13))}}function mo(e,t){let n=e=>5.75-4.6*(Math.max(e+3.8,0)/8.8)**1.6;[co,`#ff8f2a`,`#ffc53a`].forEach((r,i)=>{e.beginPath();for(let r of[0,1])for(let a=0;a<=40;a++){let o=ao(-4.2,6,r?1-a/40:a/40),s=ao(.62,.4,(o+4.2)/10.2);e.lineTo(...t(o,n(o)+(i*1.26+r)*s))}e.fillStyle=r,e.fill()})}function ho(){let{ancho:e,alto:t}=Ga;return Ei(2*e,t,[1024,1024],n=>{for(let r of[0,1]){n.save(),n.beginPath(),n.rect(r*e,0,e,t),n.clip(),n.translate(r*e,0),n.fillStyle=so,n.fillRect(0,0,e,t),mo(n,(e,t)=>[U(t)-.09-e,t-Ui-.12]),po(n,e,t,.12),uo(n,[0,0],0,Math.PI/2,1.15),uo(n,[Ja(0),0],Math.PI*.52,Math.PI,1.35),uo(n,[0,t],-Math.PI/2,-Math.PI*.42,1.7);for(let e of[1.75,3.5]){let r=Ja(e/t);uo(n,[0,e],-.5,.9,.55),uo(n,[r,e],Math.PI*.72,Math.PI*1.12,.75)}for(let e of[.17,.36,.54,.71,.86]){let r=Ja(e);Q(n,[[0,t*e-.1],[r,t*e+.12]],.075,Z(.17))}Q(n,fo(t,Ja),.14,Z(.2)),Q(n,[[0,0],[0,t]],.16,Z(.24)),Q(n,[[0,0],[e,0]],.16,Z(.24));let i=r===1?-1:1;n.save(),n.translate(1.42,t*.615),n.scale(i,1),n.beginPath(),n.arc(0,0,.56,0,Math.PI),n.fillStyle=co,n.fill();for(let[e,t]of[[-.12,.62],[-.29,.44],[-.46,.26]])Q(n,[[-t,e],[t,e]],.085,co);n.restore(),n.save(),n.translate(1.68,t*.425),n.scale(i/100,-1/100),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=lo,n.font=`700 62px system-ui, sans-serif`,n.fillText(`ESP 2170`,0,0,230),n.restore(),n.restore()}})}function go(){let{ancho:e,alto:t}=Ka;return Ei(e,t,[512,1024],n=>{n.fillStyle=so,n.fillRect(0,0,e,t);let{abajo:r,arriba:i}=Gi;mo(n,(e,n)=>{let a=(n-r.y)/(i.y-r.y);return[ao(r.x,i.x,a)-e,(a-.03)/.93*t]}),po(n,e,t,.16),uo(n,[0,0],0,Math.PI/2,1.1),uo(n,[0,t],-Math.PI/2,-Math.PI*.4,1.5),Q(n,fo(t,Ya),.6,co),Q(n,[[0,0],[e,0]],.6,co),uo(n,[Ya(0),0],Math.PI*.55,Math.PI,1.2),Q(n,[[0,0],[0,t]],.14,Z(.24))})}var _o=[{hasta:.15,color:`#ffe04a`},{hasta:.34,color:`#ffbb22`},{hasta:.54,color:`#ff8a22`},{hasta:.75,color:`#fb5038`},{hasta:1.2,color:`#e8285c`}];function vo(){let{ancho:e,alto:t}=qa,n=e/2;return Ei(e,t,[512,1024],r=>{let i=0;for(let{hasta:e,color:a}of _o)r.beginPath(),r.arc(n,t,e*t,0,2*Math.PI),r.arc(n,t,i*t,0,2*Math.PI,!0),r.fillStyle=a,r.fill(),i=e;_o.slice(0,-1).forEach(({hasta:e},i)=>{r.beginPath(),r.arc(n,t,e*t,0,2*Math.PI),r.lineWidth=i===2?.34:.13,r.strokeStyle=`#fff6e4`,r.stroke()});let a=.46*t,o=[[[n,t],-Math.PI*.8,-Math.PI*.2,[0,a],[e,t]],[[n-no(0)/2,0],.02,Math.PI*.5,[0,0],[n,a]],[[n+no(0)/2,0],Math.PI*.5,Math.PI*.98,[n,0],[e,a]]];for(let[[e,n],i,a,[s,c],[l,u]]of o){r.save(),r.beginPath(),r.rect(s,c,l-s,u-c),r.clip();for(let o=0;o<=9;o++){let s=ao(i,a,o/9);Q(r,[[e,n],[e+Math.cos(s)*t,n+Math.sin(s)*t]],.032,Z(.13))}uo(r,[e,n],i,a,.8),r.restore()}Q(r,[[n,0],[n,a]],.032,Z(.13)),Q(r,[[0,a],[e,a]],.032,Z(.13));for(let e of[-1,1])Q(r,fo(t,t=>n+e*no(t)/2),.13,Z(.2));Q(r,[[0,0],[e,0]],.13,Z(.2))})}var yo=e=>e.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
    iblIrradiance *= 1.33;
    radiance *= 1.33;
    #ifdef USE_CLEARCOAT
      clearcoatRadiance *= 1.33;
    #endif`);function bo({conAtmosfera:e},{dibujo:t,plano:n,punos:r,dosCaras:i=!1,transmision:a=.85}){return e(new d({map:t,roughness:.58,side:2}),`tela`,{uniformes:{uDosCaras:{value:+!!i},uTransmision:{value:a},uPlanoTela:{value:n},uPunos:{value:r}},declaracionesFragment:`
      uniform float uDosCaras;
      uniform float uTransmision;
      uniform vec2 uPlanoTela;
      uniform vec2 uPunos[3];
      // Relieve de la tela (m) en un punto del plano
      float relieveTela(vec2 q) {
        float h = 0.0035 * cos(${L(2*Math.PI/oo)} * q.y) + 0.012 * ruido3(vec3(q * vec2(0.9, 0.6), 1.7));
        for (int i = 0; i < 3; i++) {
          vec2 d = q - uPunos[i];
          float r = length(d) + 0.05;
          float giro = atan(d.y, d.x);
          h += 0.011 * r * exp(-r / 2.1) * sin(19.0 * giro + 2.5 * sin(0.9 * r + float(i)));
        }
        return h;
      }
    `,fragment:e=>yo(e).replace(`#include <map_fragment>`,`vec2 enTela = vMapUv;
          enTela.x = mix(enTela.x, 0.5 * enTela.x + (gl_FrontFacing ? 0.5 : 0.0), uDosCaras);
          diffuseColor *= texture2D(map, enTela);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
          float relieve = relieveTela(vMapUv * uPlanoTela);
          vec3 enX = dFdx(-vViewPosition);
          vec3 enY = dFdy(-vViewPosition);
          vec3 r1 = cross(enY, normal);
          vec3 r2 = cross(normal, enX);
          float area = dot(enX, r1);
          normal = normalize(abs(area) * normal - sign(area) * (dFdx(relieve) * r1 + dFdy(relieve) * r2));`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
          vec3 alTrasluz = uTransmision * RECIPROCAL_PI * diffuseColor.rgb * diffuseColor.rgb;
          vec3 normalMundo = inverseTransformDirection(normal, viewMatrix);
          reflectedLight.directDiffuse += alTrasluz * uSolColor * max(-dot(normalMundo, uSolDir), 0.0);
          reflectedLight.indirectDiffuse += 1.33 * alTrasluz * getIBLIrradiance(-normal);`)})}var xo=(...e)=>e.map(([e,t])=>new E(e,t)),So=()=>({dibujo:ho(),plano:new E(Ga.ancho,Ga.alto),punos:xo([0,0],[Ja(0),0],[0,Ga.alto]),dosCaras:!0}),Co=()=>({dibujo:go(),plano:new E(Ka.ancho,Ka.alto),punos:xo([0,0],[Ya(0),0],[0,Ka.alto])}),wo=()=>{let{ancho:e,alto:t}=qa,n=no(0);return{dibujo:vo(),plano:new E(e,t),punos:xo([(e-n)/2,0],[(e+n)/2,0],[e/2,t]),transmision:1.1}},{clamp:To,degToRad:Eo,radToDeg:Do,smoothstep:Oo}=n,ko=[`distancia`,`velocidad`,`vientoProa`,`vientoEstribor`,`escora`,`botavara`,`foque`,`comba`,`despliegueFoque`,`despliegueGennaker`,`izadoGennaker`,`flameo`,`banda`],Ao=[[0,.4],[28,1.7],[42,3.2],[60,3.7],[90,4],[112,3.9],[135,3.5],[160,3.1],[180,2.9]],jo=.5,Mo=[[0,0],[20,3],[31,6],[45,14],[60,26],[80,42],[101,58],[122,68],[146,72],[164,42],[180,0]],No=[[0,0],[20,9],[31,11],[60,21],[90,33],[140,40]],Po=[[0,0],[14,3],[25,14],[32,16],[50,15],[75,11],[101,8],[135,5],[180,.5]];function Fo(e,t,n){let r=new Float64Array(513),i=new Float64Array(513),a=e=>Math.PI*(e-Math.sin(2*Math.PI*e)/(2*Math.PI));for(let e=1;e<=512;e++){let t=a((e-.5)/512);r[e]=r[e-1]+Math.cos(t)/512,i[e]=i[e-1]+Math.sin(t)/512}let o=(t-n)/i[512],s=2*e,c=2*(s+o),l=(e,t)=>{let n=Math.min(Math.floor(t*512),511);return o*(e[n]+(e[n+1]-e[n])*(t*512-n))};return{longitud:c,punto(u,d){let f=(u%c+c)%c,p=f<c/2?0:1,m=f-p*c/2,h=Math.max(m-s,0)/o,g=Math.min(m,s)-e+l(r,h),_=l(i,h);return p===0?d.set(g,t-_,a(h)):d.set(-g,n+_,Math.PI+a(h))}}}function Io(e,t,n,r){return e+To(t-e,-n*r,n*r)}function Lo(e,t,n,r){return e+(t-e)*(1-Math.exp(-r/n))}function Ro(e=ot){let{viento:t,vientoX:n,vientoZ:r,salida:i}=e,{longitud:a,punto:o}=Fo(e.mitadTramo,-e.distanciaIda,-e.distanciaVuelta),s=2*e.mitadTramo,c=new P,l={distancia:i-a,velocidad:3,vientoProa:0,vientoEstribor:0,escora:0,botavara:0,foque:0,comba:1,despliegueFoque:1,despliegueGennaker:0,izadoGennaker:0,flameo:0,banda:-1};function u(e){l.distancia+=l.velocidad*e;let{z:i}=o(l.distancia,c),u=Math.cos(i),d=-Math.sin(i),f=On(Ao,Do(Math.acos(To(-(n*u+r*d),-1,1))))+jo*l.despliegueGennaker;l.velocidad=Lo(l.velocidad,f,f<l.velocidad?7:5,e);let p=l.velocidad*u-t*n,m=l.velocidad*d-t*r;l.vientoProa=p*u+m*d,l.vientoEstribor=m*u-p*d;let h=Do(Math.atan2(Math.abs(l.vientoEstribor),l.vientoProa)),g=l.vientoEstribor>0?-1:1;l.botavara=Io(l.botavara,g*Eo(On(Mo,h)),.9,e),l.foque=Io(l.foque,g*Eo(On(No,h)),.7,e),l.escora=Lo(l.escora,g*Eo(On(Po,h)),1.5,e),l.flameo=Lo(l.flameo,1-Oo(h,9,25),.35,e),l.comba=Io(l.comba,g,1.8,e),l.banda=Io(l.banda,-g,.7,e);let _=(l.distancia%a+a)%a,v=_<s-30||_>a-6,y=v||l.despliegueGennaker>0||_>a-18;l.izadoGennaker=Io(l.izadoGennaker,+!!y,.3,e);let b=_>12&&_<s-44;l.despliegueGennaker=Io(l.despliegueGennaker,+!!v,.23,e),l.despliegueFoque=Io(l.despliegueFoque,+!b,.28,e)}let d=1/30;for(;l.distancia<i;)u(d);let f=Object.fromEntries(ko.map(e=>[e,[]])),p=l.distancia,m=()=>{for(let e of ko)f[e].push(l[e])};for(m();l.distancia<p+a;)u(d),m();let h=f.distancia,g=h.length-1,_=(g-(h[g]-p-a)/(h[g]-h[g-1]))*d,v=e=>(e%_+_)%_/d,y=(e,t)=>{let n=f[e],r=Math.min(Math.floor(t),g-1);return n[r]+(n[r+1]-n[r])*(t-r)};return{longitud:a,vuelta:_,situar:(e,t)=>o(y(`distancia`,v(e)),t),estado(e){let t=v(e),{x:n,y:r,z:i}=o(y(`distancia`,t),c);return{x:n,z:r,rumbo:i,velocidad:y(`velocidad`,t),vientoProa:y(`vientoProa`,t),vientoEstribor:y(`vientoEstribor`,t),escora:y(`escora`,t),botavara:y(`botavara`,t),foque:y(`foque`,t),comba:y(`comba`,t),despliegueFoque:y(`despliegueFoque`,t),despliegueGennaker:y(`despliegueGennaker`,t),izadoGennaker:y(`izadoGennaker`,t),flameo:y(`flameo`,t),banda:y(`banda`,t)}}}}var{lerp:zo,smoothstep:Bo}=n,$=(e,t,n)=>new P(e,t,n);function Vo(e,{manos:t,respaldo:n,mirada:r}){let i=new Ni,{chaqueta:a,pantalon:o,piel:s,pelo:c,gorra:l,chaleco:u,corto:d}=e,f=(e,t,r)=>$(e-n*t,t+.1,r),p=[[.1,.155],[.125,.175],[.11,.155],[.13,.19],[.115,.205],[.06,.09]];if(i.tubo([-.09,0,.17,.36,.48,.565].map(e=>f(0,e,0)),e=>p[Math.round(e*(p.length-1))],12,a),u)for(let e of[-1,1])i.capsula(f(.1,.12,e*.075),f(.1,.45,e*.09),.055,.05,u),i.capsula(f(.08,.45,e*.09),f(-.06,.53,e*.08),.045,.04,u);i.capsula(f(0,.52,0),f(.02,.64,0),.055,.05,s);let m=f(.035,.75,0),h=$(Math.cos(r),0,-Math.sin(r)),g=(e,t)=>m.clone().addScaledVector(h,e).add($(0,t,0));return i.elipsoide(m,$(.095,.12,.09),s),i.capsula(g(.085,-.01),g(.105,-.025),.018,.02,s,6),i.elipsoide(g(-.022,.028),$(.1,.113,.1),c),l?(i.elipsoide(g(-.005,.062),$(.113,.078,.108),l),i.capsula(g(.06,.055),g(.15,.04),.045,.03,l)):i.capsula(g(-.09,.02),g(-.135,-.14),.045,.022,c),[-1,1].forEach((e,n)=>{let r=f(0,.47,e*.19),c=t[n],l=r.clone().lerp(c,.48).add($(-.05,-.1,e*.07));i.capsula(r,l,.066,.05,a),i.capsula(l,c,.05,.036,a),i.capsula(c,c.clone().add($(.05,-.01,0)),.04,.034,s,6);let u=$(.02,.05,e*.09),p=$(.46,.09,e*.13),m=$(.5,-.36,e*.12);i.capsula(u,p,.088,.064,o),i.capsula(p,m,d?.054:.062,.042,d?s:o),i.capsula(m.clone().add($(0,-.04,0)),$(.66,-.41,e*.13),.045,.036,Ho)}),i.crear()}var Ho=I(.94,.93,.9),Uo=[{x:-3.95,z:.98,giro:.95,ropa:{chaqueta:I(.96,.95,.92),pantalon:I(.1,.17,.32),piel:I(.8,.56,.42),pelo:I(.2,.13,.08),gorra:I(.93,.2,.14)},pose:{manos:[$(.42,.32,-.16),$(.3,.2,.2)],respaldo:.1,mirada:-.8}},{x:-2.55,z:1,giro:1.15,ropa:{chaqueta:I(1,.77,.08),pantalon:I(.13,.2,.3),piel:I(.72,.48,.34),pelo:I(.09,.06,.05)},pose:{manos:[$(.36,.16,-.12),$(.4,.2,.1)],respaldo:.02,mirada:-.5}},{x:-1.65,z:1.02,giro:1.35,ropa:{chaqueta:I(.08,.55,.62),pantalon:I(.95,.93,.88),piel:I(.84,.6,.46),pelo:I(.45,.24,.1),chaleco:I(.95,.24,.12),corto:!0},pose:{manos:[$(.42,.13,-.13),$(.02,0,.34)],respaldo:.16,mirada:-.9}}];function Wo(e){let t=new p,r=Uo.map(({ropa:n,pose:r})=>{let i=new l(Vo(n,r),e);return i.rotation.order=`YXZ`,t.add(i),i});return{grupo:t,colocar(e,t,i){r.forEach((r,a)=>{let{x:o,z:s,giro:c}=Uo[a],l=n.clamp(e*1.5+(a-1)*.35*Math.sign(e),-1,1),u=1-Bo(Math.abs(l),.35,1),d=J(o,s)+.12;r.position.set(o+.15*u,zo(d,W.piso+.5,u)+.006*Math.sin(1.7*i+2*a),l*s),r.rotation.set(-.45*t+.02*Math.sin(.9*i+a),l*c,-.35*u)})}}}function Go({conAtmosfera:e,registro:t}){let n=t.registrar(new De(new Uint8Array(4).fill(255),1,1));n.needsUpdate=!0;let r=t=>e(new c({map:n,vertexColors:!0,clearcoat:1,side:2,...t}),`barco`,{fragment:yo}),i=r({map:t.registrar(aa()),roughness:.5,clearcoatRoughness:.06}),a=r({roughness:.55,clearcoatRoughness:.1}),o=r({roughness:.75,clearcoat:.01}),s=new l(fa(),a);return s.position.set(U(Ui)-.08,Ui,0),{piezas:[new l(ia(),i),new l(la(),a),new l(pa(),o),s],botavara:s,mate:o}}function Ko(e,t,n){let r=[new P,new P(0,e.distanceTo(t),0)],i=new Ni().tubo(r,e=>[1-.55*e,1-.55*e],8,I(.93,.24,.17)).crear(),a=new l(i,n);return a.position.copy(e),a.quaternion.setFromUnitVectors(ye.DEFAULT_UP,t.clone().sub(e).normalize()),a}function qo(e,t){let{registro:n,esMovil:r}=e,i=r?1:1.5,a=Za(i),o=$a(i),s=ro(i),c=(t,r)=>(n.registrar(r.dibujo),new l(t.geometria,bo(e,r))),u=c(a,So()),d=c(o,Co()),f=c(s,wo()),p=Ko(Gi.abajo,Gi.arriba,t),m=Ko(new P(Ki.punta.x-.05,Ki.punta.y+.14,0),new P(U(14.1)+.24,14.1,0),t),h=new Ha(10,1,()=>1);for(let e of[0,1])h.dibujar(e,.5,.52,.56);let g=new l(h.geometria,f.material),_=new P,v=new P,y=new P;function b({vientoProa:e,vientoEstribor:t},n){let r=Math.hypot(e,t)||1;v.set(-e/r,0,-t/r).multiplyScalar(1.15),y.set(-v.z,0,v.x).normalize();let i=e=>.09*e*Math.sin(9*e-17*n);for(let e of[0,1])_.set(U(Hi),Hi+.12+.3*e,0),v.y=.09-.3*e,h.colocar(e,_,v,y,0,i);h.terminar()}let x=[u,d,f,g];for(let e of x)e.frustumCulled=!1;return{piezas:[...x,p,m],velas:[a,o,s],orientar(e,t){let n={...e,t};Qa(a,n),eo(o,n),io(s,n),b(e,t),f.visible=e.despliegueGennaker>.01;let r=.035+.065*Math.sqrt(1-e.despliegueFoque);p.scale.set(r,1,r);let i=.012+.06*Math.sqrt(1-e.despliegueGennaker);m.scale.set(i,e.izadoGennaker,i),m.visible=e.izadoGennaker>.01}}}async function Jo(e,t,n,r){let{escena:i,esMovil:a}=e,o=new p;o.rotation.order=`YXZ`;let s=await r(`velero-circuito`,()=>Ro(a?st:ot)),{piezas:c,botavara:l,mate:u}=await r(`velero-casco`,()=>Go(e)),d=await r(`velero-velas`,()=>qo(e,u)),f={botavara:0,comba:1,punoFoque:new P,punoGennaker:new P,despliegueFoque:1,despliegueGennaker:1},{tripulacion:m,labor:h,salpicaduras:g}=await r(`velero`,()=>{let n=Wo(u),r=new Ca(e,Sa(f)),a=new Ca(e,xa());return o.add(...c,...d.piezas,n.grupo,a.malla,r.malla),i.add(o),{tripulacion:n,labor:r,salpicaduras:Fa(e,t)}});function _(e,t){let r=Math.cos(e.rumbo),i=-Math.sin(e.rumbo),a=(a,o)=>Lt(e.x+r*a-i*o,-(e.z+i*a+r*o)-14,t,n),s=a(0,0),c=a(3.6,0),l=a(-3.6,0),u=(a(0,1.4)-a(0,-1.4))/2.8,d=-.018*Math.cos(2*Math.PI*t/Na)+.008*Math.sin(2.71*t+1.3),f=.014*Math.sin(1.13*t+.7)+.009*Math.sin(.47*t);o.position.set(e.x,wt+(2*s+c+l)/4,e.z),o.rotation.set(e.escora+f-.6*Math.atan(u),e.rumbo,.8*Math.atan2(c-l,7.2)+d);let p=wt+a(4.6,0)-o.position.y-4.6*o.rotation.z;g.actualizar(e,p)}let v=new P;function y(e){let{uTraves:n,uVelero:r,uContorno:i}=t,a=Math.hypot(e.x,e.z),s=n.value.set(-e.z/a,e.x/a),c=Math.abs(Math.cos(e.rumbo)*s.x-Math.sin(e.rumbo)*s.y),l=5.3*c+1.3*Math.sqrt(1-Math.min(c,1)**2);r.value.set(e.x,e.z,e.velocidad,l),o.updateMatrixWorld();let u=0;jr.forEach((t,n)=>{for(let[r,a]of t){d.velas[n].punto(r,a,v).applyMatrix4(o.matrixWorld);let t=(v.x-e.x)*s.x+(v.z-e.z)*s.y;i.value[u++].set(t,v.y)}})}function b(e){let n=s.estado(e);_(n,e),l.rotation.y=n.botavara,d.orientar(n,e),m.colocar(n.banda,o.rotation.x,e);let[,r,i]=d.velas;f.botavara=n.botavara,f.comba=n.comba,r.punto(1,0,f.punoFoque),i.punto(1,0,f.punoGennaker),f.despliegueFoque=n.despliegueFoque,f.despliegueGennaker=n.despliegueGennaker,h.tender(Sa(f)),Ir(t,s,e),y(n)}return{barco:o,actualizar:b}}function Yo(e,t){let n=[];e.traverse(e=>{e.layers.test(t.layers)&&n.push(e)});let r=new ye;return r.traverse=e=>n.forEach(e),r.traverseVisible=()=>{},r}async function Xo(e){let t=ut(new URLSearchParams(location.search)),r=matchMedia(`(pointer: coarse)`).matches,i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=ne(`boton-sonido`,HTMLButtonElement),o=ne(`boton-pantalla`,HTMLButtonElement),s=new j,c=new fi,l=new me,{escuchar:u}=l,d=new wi(t.olas),f=un(),p=[],m,h=!1,g=()=>{if(!h){h=!0,m?.setAnimationLoop(null),l.quitarTodas();for(let e of p.splice(0))e();d.destruir(),c.liberar(),pi(s),m&&(m.dispose(),m.domElement.remove())}};try{xe(o,u),u(a,`click`,()=>{let e=d.alternar();a.classList.toggle(`silenciado`,!e),a.setAttribute(`aria-pressed`,String(e))}),u(document,`visibilitychange`,()=>d.ocultar(document.hidden));let l=Math.min(window.devicePixelRatio||1,r?1.75:2),_=await f(`renderizador`,()=>{let t;try{t=new y({antialias:!1,stencil:!1,powerPreference:`high-performance`})}catch(e){throw new Ce(`Esta animación necesita un navegador con WebGL 2.`,{cause:e})}m=t,t.setPixelRatio(l),t.toneMapping=4,t.toneMappingExposure=rt,t.shadowMap.enabled=!0,t.shadowMap.type=2;let n=t.domElement;return n.setAttribute(`role`,`img`),n.setAttribute(`aria-label`,`Un columpio con la palabra madialeva se mece sobre una playa a mediodía. Las olas rompen en la orilla y un velero rojo, con velas de colores, navega frente a un islote.`),e.appendChild(n),t}),v=new ee(50,1,.2,400);v.rotation.order=`YXZ`;let b=new ee(50,1,100,6e4);b.layers.set(1);let x={escena:s,esMovil:r,muestras:ci(_),lejano:e=>(e.layers.set(1),e),registro:c},{cielo:S,contexto:C}=await f(`cielo`,()=>{let e=Zt(x,_),{uniformesAtmosfera:n,conAtmosfera:r}=Wt(e);return{cielo:e,contexto:{...x,conAtmosfera:r,tiempoEscena:{value:t.inicio},uniformesAtmosfera:n}}}),{tiempoEscena:w}=C,{direccionSol:T,luzSol:te,luzSolLejos:ne,luzRelleno:re}=S,ie;u(_.domElement,`webglcontextrestored`,()=>{S.regenerar(),ie?.hornear()});let E=await f(`playa`,()=>qr(C,t.olas));await f(`nubes`,()=>Sr(C,E.uniformes.uEspuma.value));let{marco:D,asiento:O,enganches:k,crearGeometriaCuerda:ae}=await f(`columpio`,()=>cn(C,re)),{composer:oe,bloom:se,acabado:le,quitarAntialias:ue}=await f(`posprocesado`,()=>di(C,_,v,b));ie=await yr(C,_,E.uniformes,f),Kt(ne,ie.caja,T),ne.shadow.needsUpdate=!0;let de=await Jo(C,E.uniformes,t.olas,f),fe={pivote:new P,omega:1},A={cabeceo:0,guinada:0};function pe(){let t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight,r=nn(t,n,Math.abs(k[1].base.x));A.cabeceo=r.cabeceo,A.guinada=r.guinada,D.position.set(0,0,0),D.rotation.y=r.guinada;for(let e of[v,b])e.fov=r.fovVertical,e.aspect=r.aspecto,e.updateProjectionMatrix();fe.pivote.copy(r.pivote),fe.omega=r.omega,D.updateMatrixWorld(!0),re.target.position.copy(r.reposo),D.localToWorld(re.target.position),k.forEach((e,t)=>{let n=tn((t===0?-1:1)*r.xEntrada,1.02,r.tanH,r.tanV,r.cabeceo),i=n.multiplyScalar(r.reposo.z/n.z),a=e.base.clone().add(new P(0,Ke,0)).add(r.reposo),o=(fe.pivote.y-a.y)/(i.y-a.y);e.anclaje.copy(a).addScaledVector(i.clone().sub(a),o);let s=e.anclaje.clone().sub(a).normalize();e.lazo.quaternion.setFromUnitVectors(ye.DEFAULT_UP,s),e.local.copy(e.base).add(new P(0,Ke,0)).addScaledVector(s,qe),e.longitud=e.anclaje.distanceTo(e.local.clone().add(r.reposo)),e.cuerda.geometry.dispose(),e.cuerda.geometry=ae(e.longitud)}),_.setPixelRatio(l),_.setSize(t,n,!1),oe.setPixelRatio(l),oe.setSize(t,n),le.uniforms.uResolucion.value.set(t*l,n*l)}let j={x:0,y:0,objetivoX:0,objetivoY:0};if(await f(`encuadre`,()=>{pe();let e=dn(pe);u(window,`resize`,e.programar),p.push(e.cancelar),!r&&!i&&u(window,`pointermove`,e=>{let t=e;j.objetivoX=t.clientX/window.innerWidth*2-1,j.objetivoY=t.clientY/window.innerHeight*2-1})}),await f(`compilacion`,async()=>{de.actualizar(w.value),_.setRenderTarget(oe.readBuffer);let e=[_.compileAsync(Yo(s,v),v,s),_.compileAsync(Yo(s,b),b,s)];_.setRenderTarget(null),ie&&e.push(ie.preparar()),await Promise.all(e)}),await f(`horneado`,()=>{h||ie?.hornear()}),h)return{destruir:g};let me=new ce,he=0,_e=t.inicio,ve=i?He*.25:He,be=+!i,Se=new P,M=new P,we=new P,Te=new P(0,-1,0),Ee=0,N={esperaHasta:1/0,anterior:-1,intervalos:[],lentas:0,minimo:r?.9:.7};function De(){let e=performance.now(),t=e-N.anterior;if(N.anterior=e,document.hidden||e<N.esperaHasta||t>250)return;N.intervalos.push(t);let n=N.intervalos;if(n.length<30||n.reduce((e,t)=>e+t,0)<750)return;let r=n.sort((e,t)=>e-t)[n.length>>1];if(n.length=0,N.lentas=r>20?N.lentas+1:0,N.lentas<2)return;N.lentas=0;let i=l>N.minimo;(r>40||!i)&&ue()?N.esperaHasta=e+1e3:i?(l=Math.max(N.minimo,l*.85),pe(),N.esperaHasta=e+1e3):r>26&&se.enabled&&(se.enabled=!1)}function Oe(){let e=me.getElapsedTime(),r=n.clamp(e-he,0,.1);he=e;let i=r*t.velocidad;_e+=i;let a=_e;De();let o=1-Math.exp(-r*1.8);j.x+=(j.objetivoX-j.x)*o,j.y+=(j.objetivoY-j.y)*o;let s=.012*Math.sin(a*.23)*be+.16*j.x;v.position.set(s*Math.cos(A.guinada),.008*Math.sin(a*.31+1)*be-.06*j.y,-s*Math.sin(A.guinada)),v.rotation.set(A.cabeceo+.0012*Math.sin(a*.27)*be,A.guinada+.0015*Math.sin(a*.19)*be,0),b.position.copy(v.position),b.quaternion.copy(v.quaternion);let c=ve*Math.sin(fe.omega*a-Math.PI/2);Se.set(0,-Math.cos(c),Math.sin(c)).multiplyScalar(Ve).add(fe.pivote),O.position.copy(Se),O.rotation.set(-c,.02*Math.sin(a*.61+1.3)*be,.008*Math.sin(a*1.13)*be,`XYZ`),O.updateMatrix();for(let e of k){M.copy(e.local).applyMatrix4(O.matrix),we.copy(M).sub(e.anclaje);let t=we.length();e.cuerda.position.copy(e.anclaje),e.cuerda.quaternion.setFromUnitVectors(Te,we.divideScalar(t)),e.cuerda.scale.set(1,t/e.longitud,1)}D.updateMatrixWorld(!0),O.getWorldPosition(te.target.position),te.position.copy(te.target.position).addScaledVector(T,20),w.value=a,de.actualizar(a),d.actualizar(a,t.velocidad),le.uniforms.uTiempo.value=e,oe.render(),Ee+=1,Ee===1&&(ge(),N.esperaHasta=performance.now()+4e3)}return _.setAnimationLoop(Oe),{destruir:g}}catch(e){throw g(),e}}export{Xo as iniciar};