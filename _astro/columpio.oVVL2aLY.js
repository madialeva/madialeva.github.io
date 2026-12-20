import{$ as e,B as t,D as n,E as r,G as i,H as a,I as o,J as s,K as c,L as l,N as u,O as d,Q as f,R as p,S as m,T as h,U as g,V as _,W as v,X as y,Z as b,_ as x,_t as S,a as C,b as w,c as ee,d as T,f as E,ft as D,g as O,gt as k,ht as A,i as j,it as M,j as N,k as te,l as P,lt as F,mt as ne,n as re,nt as I,o as ie,ot as ae,p as oe,pt as L,q as se,rt as R,s as ce,st as le,t as ue,tt as de,u as z,ut as fe,v as B,vt as pe,x as me,y as he,z as V}from"./pagina.tr1PSBH0.js";var H=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let e=0;e<256;e++)H[256+e]=H[e];function U(e){return e*e*e*(e*(e*6-15)+10)}function W(e,t,n){return t+e*(n-t)}function G(e,t,n,r){let i=e&15,a=i<8?t:n,o=i<4?n:i==12||i==14?t:r;return(i&1?-a:a)+(i&2?-o:o)}var ge=new class{noise(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=r&255,s=i&255,c=a&255;e-=r,t-=i,n-=a;let l=e-1,u=t-1,d=n-1,f=U(e),p=U(t),m=U(n),h=H[o]+s,g=H[h]+c,_=H[h+1]+c,v=H[o+1]+s,y=H[v]+c,b=H[v+1]+c;return W(m,W(p,W(f,G(H[g],e,t,n),G(H[y],l,t,n)),W(f,G(H[_],e,u,n),G(H[b],l,u,n))),W(p,W(f,G(H[g+1],e,t,d),G(H[y+1],l,t,d)),W(f,G(H[_+1],e,u,d),G(H[b+1],l,u,d))))}};function _e(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ve(e,t,n,r=4){let i=0,a=.5,o=1;for(let s=0;s<r;s++)i+=a*ge.noise(e*o+.31,t*o+.17,n*o+.73),o*=2.03,a*=.5;return i}function ye(e,t,n,r=3){let i=0,a=.5,o=1;for(let s=0;s<r;s++){let r=1-Math.abs(ge.noise(e*o+.31,t*o+.17,n*o+.73));i+=a*r*r,o*=2.1,a*=.5}return i}function K(t,n,r){return new x().setRGB(t,n,r,e)}var be=`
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
`,xe=-1.6,Se=2.3,Ce=.17,we=.021,Te=7.5,Ee=p.degToRad(30),De=1.1,Oe=9.81,ke=[-1926,1943],Ae=.045,je=.1,Me=.12,Ne=1.6,q=.22,Pe=.78,Fe=5.5,Ie=.75,Le=7.3,Re=4.6,ze={elevacion:52,azimut:-35},Be=.4,J={x:-430,z:-1150,radioX:190,radioZ:120,altura:58},Ve={distanciaIda:104,distanciaVuelta:86,mitadTramo:60,velocidad:4.3,velocidadVirada:1.9,velocidadTrasluchada:3.2,viento:6.5},He=8;function Ue(e,t,n,r){if(e===null||e.trim()===``)return t;let i=Number(e);return Number.isFinite(i)?p.clamp(i,n,r):t}function We(e){return{velocidad:Ue(e.get(`vel`),1,0,He),inicio:Ue(e.get(`t`),0,0,86400),olas:Ue(e.get(`olas`),1,.4,1.6)}}var Ge=9.81,Y=(2*q/(3*Me))**3,Ke=Y**(2/3),qe=1.5/Math.sqrt(Ge*q),X=Ge*Fe/(2*Math.PI),Je=(X*X/(Ge*q))**1.5-Y,Ye=qe*((Je+Y)**(2/3)-Ke),Xe=Ge*Me*1.25,Ze=e=>e-Math.floor(e),Qe=e=>Math.min(1,Math.max(0,e)),$e=(e,t,n)=>e+(t-e)*n,et=(e,t,n)=>{let r=Qe((n-e)/(t-e));return r*r*(3-2*r)};function tt(e){return e<0?Ne*(1-Math.exp(e*Me/Ne)):-q*((e+Y)**(2/3)-Ke)}var nt=xe-tt(-14);function rt(e){return Math.max(-tt(e),0)}function it(e){return Math.min(q*(Math.max(e,0)+Y)**(2/3),X*X/Ge)}function at(e){return e<0?e/Math.sqrt(Ge*q*Ke):e<Je?qe*((e+Y)**(2/3)-Ke):Ye+(e-Je)/X}function ot(e){let t=Ze(e*.1031);return t*=t+33.33,t*=t+t,Ze(t)}function st(e){let t=Math.floor(e),n=Ze(e),r=n*n*(3-2*n);return ot(t)+(ot(t+1)-ot(t))*r}function ct(e,t){return 2.2*(2*st(e/47+.011*t+3.1)-1)+.7*(2*st(e/13+.02*t+8.7)-1)+.35*(2*st(e/5.3+.03*t+5.9)-1)+.6*Math.sin(2*Math.PI*t/71)}function lt(e,t=1){let n=.5+.5*Math.sin(2*Math.PI*e/Le+1.7);return Ie*t*(.72+.56*n)*(.85+.3*ot(e*1.37+.11))}function ut(e,t,n=1){let r=97.3*ot(e*.73+5.3);return lt(e,n)*(1+.3*(2*st(t/29+r)-1)+.12*(2*st(t/9+1.7*r)-1))}function dt(e,t){return((1+Math.cos(Math.PI*Qe(e)))/2)**t}function ft(e){return 1/Math.sqrt(Math.PI*(e+.25))}function pt(e,t,n,r=1){let i=(5/it(n))**.25,a=ut(e,t,r)*i,o=Pe*rt(n),s=a/Math.max(o,1e-4),c=a/(1+s**4)**.25,l=Qe(s),u=et(.92,1.12,s);return{altura:c,afilado:$e(1+2.3*l*l,1.5,u),rotura:s,rota:u,seno:$e(.5+.34*l*l*l,.9,u)}}function mt(e,t,n){return(n+at(t)+ct(e,n))/Fe}function ht(e,t,n,r=1){let i=mt(e,t,n),a=Math.floor(i),o=i-a,s=pt(a,e,t,r),c=pt(a+1,e,t,r);return(o<c.seno?s.altura*dt(o/c.seno,s.afilado):c.altura*dt((1-o)/(1-c.seno),c.afilado))-$e(s.altura*ft(s.afilado),c.altura*ft(c.afilado),o)}function gt(e,t,n=1){let r=Re*(ut(e,t,n)/Ie)**.8*(1+.1*Math.cos(2*Math.PI*t/16+1.3*e)),i=Math.sqrt(2*r/Xe);return{alcance:r,subida:i,bajada:1.5*i}}function _t(e,t,n){let r=e*Fe-at(n);for(let i=0;i<2;i++)r=e*Fe-at(n)-ct(t,r);return r}function vt(e,t,n=1){let r=0,i=400;for(let a=0;a<40;a++){let a=(r+i)/2;pt(e,t,a,n).rotura>=1?r=a:i=a}return(r+i)/2}function yt(e,t=1){let n=vt(e,0,t);return{ola:e,rompe:_t(e,0,n),distancia:n,altura:Pe*rt(n),orilla:_t(e,0,0),ascenso:gt(e,0,t)}}var bt=`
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
`;function xt(e){let{direccionSol:t,colorSol:n,cuboCalima:r}=e,i=e.luzSol.intensity,a={uSolDir:{value:t},uSolColor:{value:n.clone().multiplyScalar(i)},uCieloCalima:{value:r.texture},uNiebla:{value:new ne(3e-5,.0067,3e-5,nt)},uColorBruma:{value:new x(.62,.9,1.15)}};return{uniformesAtmosfera:a,conAtmosfera:(e,t,n={})=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,a,n.uniformes);let t=`varying vec3 vPosAtm;
`+(n.declaracionesVertex??``)+e.vertexShader.replace(`#include <fog_vertex>`,`#include <fog_vertex>
          vec4 posAtm = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            posAtm = instanceMatrix * posAtm;
          #endif
          vPosAtm = (modelMatrix * posAtm).xyz;
          ${n.vertex??``}`);n.beginVertex&&(t=t.replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${n.beginVertex}`)),e.vertexShader=t;let r=`varying vec3 vPosAtm;
`+bt+be+(n.declaracionesFragment??``)+e.fragmentShader;r=r.replace(`#include <fog_fragment>`,`#include <fog_fragment>
        gl_FragColor.rgb = atmosfera(gl_FragColor.rgb, vPosAtm, 1.0);`),e.fragmentShader=n.fragment?n.fragment(r):r},e.customProgramCacheKey=()=>t,e)}}var St=class e extends V{constructor(){let t=e.SkyShader,n=new R({name:t.name,uniforms:fe.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new P(1,1,1),n),this.isSky=!0}};St.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},up:{value:new L(0,1,0)}},vertexShader:`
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

		}`};function Ct(e,t,n){let r=t.getCenter(new L);e.target.position.copy(r),e.position.copy(r).addScaledVector(n,6e3);let i=e.shadow.camera;i.position.copy(e.position),i.lookAt(r),i.updateMatrixWorld();let a=new L(1/0,1/0,1/0),o=a.clone().negate(),s=new L;for(let e=0;e<8;e++)s.set(e&1?t.max.x:t.min.x,e&2?t.max.y:t.min.y,e&4?t.max.z:t.min.z),s.applyMatrix4(i.matrixWorldInverse),a.min(s),o.max(s);Object.assign(i,{left:a.x,right:o.x,bottom:a.y,top:o.y,near:-o.z-50,far:-a.z+50}),i.updateProjectionMatrix()}var wt=`vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );`,Tt=`vec3 retColor = 0.48 * sqrt( texColor );`,Et=`
  vec3 suelo = mix(vec3(0.09, 0.18, 0.22), vec3(0.75, 0.5, 0.32), smoothstep(-0.25, -0.7, direction.y));
  retColor = mix(retColor, suelo, smoothstep(0.0, -0.04, direction.y));`;function Dt(e,t){let n=p.degToRad(t),r=p.degToRad(e);return new L(-Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}function Ot(e,t){let{escena:n,esMovil:r,lejano:a,registro:o}=e,s=Dt(ze.elevacion,ze.azimut);function c(e,t){let n=e.material;if(!n.fragmentShader.includes(wt))throw Error(`No se encuentra el color final del cielo de three.js.`);n.fragmentShader=n.fragmentShader.replace(wt,Tt);let r=n.uniforms;return r.turbidity.value=5,r.rayleigh.value=.45,r.mieCoefficient.value=.006,r.mieDirectionalG.value=.8,r.sunPosition.value.copy(s),e.scale.setScalar(t),e.frustumCulled=!1,e}n.add(a(c(new St,1e3)));let l=new St;l.material.fragmentShader=l.material.fragmentShader.replace(`L0 += ( vSunE * 19000.0 * Fex ) * sundisk;`,``),o.registrar(l.geometry),o.registrar(l.material),c(l,10),l.material.fragmentShader=l.material.fragmentShader.replace(Tt,Tt+Et);let u=new de;u.add(l);let f=o.registrar(new A(64,{type:d})),h=new he(.1,100,f),g=null;o.registrar({dispose:()=>g?.dispose()});function _(){let e=new i(t);g?.dispose(),g=e.fromScene(u,0,.1,100),n.environment=g.texture,e.dispose(),h.update(t,u),b.shadow.needsUpdate=!0}n.environmentIntensity=.75;let v=K(1,.97,.92),y=new m(v,4.6);y.castShadow=!0,y.shadow.mapSize.setScalar(r?1024:2048),Object.assign(y.shadow.camera,{left:-1.8,right:1.8,top:1.8,bottom:-1.8,near:1,far:60}),y.shadow.camera.updateProjectionMatrix(),y.shadow.bias=-5e-4,y.shadow.normalBias=.012,n.add(y,y.target);let b=a(new m(v,y.intensity));b.position.copy(s).multiplyScalar(1e3),b.castShadow=!0,b.shadow.mapSize.setScalar(r?1024:2048),b.shadow.autoUpdate=!1,b.shadow.camera.layers.set(1),b.shadow.bias=-4e-4,b.shadow.normalBias=1.2,n.add(b,b.target);let x=new le(K(1,.95,.88),190,0,p.degToRad(17),.6,2);return _(),{direccionSol:s,colorSol:v,cuboCalima:f,luzSol:y,luzSolLejos:b,luzRelleno:x,regenerar:_}}function kt(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new T,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=At(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=At(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function At(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new z(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var jt=new L(1,0,0);function Mt(e,t,n,r,i){let a=new L(e*n,t*r,-1);return a.applyAxisAngle(jt,i),a}function Nt(e,t,n){let{MathUtils:r}=pe,i=e/t,a=r.smoothstep(i,.55,1.5),o=r.lerp(60,42,a),s=r.degToRad(-6),c=r.degToRad(r.lerp(4,0,a)),l=Math.tan(r.degToRad(o/2)),u=l*i,d=r.lerp(.8,.6,a),f=Te*Math.sin(Ee)+Se/2/(u*d),p=Mt(0,-.08,u,l,s).normalize().multiplyScalar(f),m=new L(0,p.y+Te,p.z),h=Te+.15,g=Math.sqrt(Oe/h)/(1+Ee**2/16)/De,_=n/(f*u);return{aspecto:i,t:a,fovVertical:o,cabeceo:s,guinada:c,tanV:l,tanH:u,distancia:f,reposo:p,pivote:m,omega:g,xEntrada:Math.min(1.02,r.lerp(1.02,_*1.5,a))}}function Pt(e,t,n=1/0){let r=-1/0;for(let i=0;i<t.length;i+=2){let a=(i+2)%t.length,o=t[i],s=t[i+1],c=t[a],l=t[a+1];if((o-e)*(c-e)>0||o===c)continue;let u=s+(l-s)*(e-o)/(c-o);u>r&&u<n&&(r=u)}return r}var Ft={texto:`madialeva`,em:1e3,caja:{minX:-2104,maxX:2103,minY:-6,maxY:713},piezas:[{exterior:[-80,555,-65,560,-52,567,-39,577,-29,589,-22,603,-17,617,-16,633,-17,649,-22,664,-29,677,-39,690,-52,700,-65,707,-80,712,-96,713,-112,712,-126,707,-140,700,-152,690,-162,677,-169,664,-174,649,-175,633,-174,617,-169,603,-162,589,-152,577,-140,567,-126,560,-112,555,-96,554],agujeros:[]},{exterior:[516,141,507,125,498,111,487,100,481,95,475,92,469,89,463,87,456,85,449,85,439,86,431,88,424,91,418,96,414,102,411,109,409,118,408,128,409,145,484,500,340,500,329,447,329,454,328,465,324,475,318,483,309,491,298,497,284,502,267,504,248,505,228,504,209,501,190,497,173,491,156,483,139,473,123,462,109,449,94,434,81,419,69,403,57,386,47,368,37,350,28,330,21,311,14,290,8,270,3,250,-2,231,-5,212,-7,192,-9,174,-9,147,-10,144,-20,129,-32,116,-45,105,-58,97,-72,93,-86,91,-96,92,-105,93,-112,96,-117,100,-122,104,-125,111,-126,119,-127,128,-126,145,-51,500,-195,500,-263,179,-270,160,-277,143,-286,128,-295,115,-306,105,-318,97,-330,93,-344,91,-354,92,-363,93,-370,96,-375,100,-380,104,-383,111,-384,119,-385,128,-384,145,-266,700,-414,680,-463,450,-464,465,-468,475,-474,483,-483,491,-494,497,-508,502,-525,504,-544,505,-564,504,-583,501,-602,497,-619,491,-636,483,-653,473,-669,462,-683,449,-698,434,-711,419,-723,403,-735,386,-745,368,-755,350,-764,330,-771,311,-778,290,-784,270,-789,250,-794,231,-797,212,-799,192,-801,174,-801,155,-801,144,-811,125,-820,111,-831,100,-837,95,-843,92,-849,89,-855,87,-862,85,-869,85,-879,86,-887,88,-894,91,-900,96,-904,102,-907,109,-909,118,-910,128,-909,145,-834,500,-978,500,-989,447,-989,454,-990,465,-994,475,-1e3,483,-1009,491,-1020,497,-1034,502,-1051,504,-1070,505,-1090,504,-1109,501,-1128,497,-1145,491,-1162,483,-1179,473,-1195,462,-1209,449,-1224,434,-1237,419,-1249,403,-1261,386,-1271,368,-1281,350,-1290,330,-1297,311,-1304,290,-1310,270,-1315,250,-1320,231,-1323,212,-1325,192,-1327,174,-1327,150,-1332,140,-1341,125,-1350,113,-1360,103,-1371,96,-1384,92,-1398,91,-1408,92,-1417,94,-1424,97,-1429,102,-1433,108,-1436,115,-1437,124,-1438,133,-1436,153,-1431,180,-1405,287,-1397,327,-1392,360,-1390,376,-1390,391,-1390,405,-1392,418,-1394,430,-1397,441,-1402,451,-1407,460,-1413,469,-1420,476,-1428,483,-1436,488,-1445,493,-1455,497,-1466,500,-1477,502,-1489,504,-1501,504,-1522,503,-1541,499,-1560,492,-1578,483,-1595,471,-1611,456,-1626,439,-1640,419,-1645,439,-1652,457,-1656,464,-1662,471,-1667,478,-1673,484,-1680,489,-1687,493,-1695,497,-1704,500,-1722,504,-1743,505,-1760,504,-1777,501,-1793,497,-1809,491,-1824,483,-1838,473,-1852,461,-1865,448,-1854,500,-1998,500,-2104,0,-1960,0,-1892,321,-1885,341,-1878,359,-1869,375,-1859,389,-1849,400,-1837,408,-1831,410,-1825,412,-1818,414,-1811,414,-1804,413,-1798,411,-1793,408,-1788,403,-1785,397,-1783,389,-1781,380,-1781,370,-1782,357,-1857,0,-1713,0,-1645,321,-1638,341,-1631,358,-1622,374,-1613,388,-1603,399,-1591,407,-1586,409,-1580,411,-1573,413,-1567,413,-1559,412,-1551,410,-1545,406,-1540,400,-1536,393,-1533,384,-1532,374,-1531,362,-1533,338,-1538,307,-1553,238,-1560,206,-1571,155,-1575,129,-1576,107,-1576,95,-1574,84,-1572,73,-1569,63,-1565,53,-1560,44,-1554,35,-1547,27,-1540,19,-1531,12,-1522,7,-1511,2,-1499,-1,-1486,-4,-1473,-5,-1458,-6,-1445,-5,-1432,-4,-1419,-1,-1407,3,-1394,9,-1382,15,-1370,23,-1357,32,-1346,42,-1334,55,-1323,70,-1316,80,-1312,68,-1306,55,-1298,43,-1289,33,-1279,24,-1269,16,-1258,9,-1246,4,-1234,-1,-1221,-4,-1208,-5,-1194,-6,-1182,-6,-1170,-4,-1159,-2,-1148,0,-1138,4,-1128,8,-1119,14,-1109,20,-1092,33,-1076,49,-1060,66,-1045,86,-1041,65,-1038,55,-1035,46,-1031,38,-1026,31,-1021,24,-1014,18,-1008,12,-1001,7,-993,3,-985,0,-976,-3,-967,-5,-947,-6,-933,-5,-920,-4,-906,-1,-892,4,-878,9,-865,16,-851,23,-837,33,-824,43,-811,56,-799,71,-791,83,-786,68,-780,55,-772,43,-763,33,-753,24,-743,16,-732,9,-720,4,-708,-1,-695,-4,-682,-5,-668,-6,-656,-6,-644,-4,-633,-2,-622,1,-612,4,-602,9,-592,14,-582,20,-565,34,-549,50,-534,67,-520,86,-516,66,-509,49,-505,41,-500,34,-495,28,-488,22,-482,17,-475,12,-467,9,-459,6,-442,1,-422,0,-405,1,-388,3,-372,6,-357,11,-342,17,-328,25,-315,34,-302,45,-289,57,-278,70,-269,82,-267,73,-264,62,-259,51,-254,41,-248,32,-241,24,-234,17,-226,11,-217,6,-207,2,-197,-2,-187,-4,-176,-6,-164,-6,-150,-5,-135,-4,-121,-1,-107,4,-92,9,-78,16,-63,23,-49,33,-35,43,-21,56,-8,71,0,84,6,68,12,55,20,43,29,33,39,24,49,16,60,9,72,4,84,-1,97,-4,110,-5,124,-6,136,-6,148,-4,159,-2,170,0,180,4,190,8,199,14,209,20,226,33,242,49,258,66,273,86,277,65,280,55,283,46,287,38,292,31,297,24,304,18,310,12,317,7,325,3,333,0,342,-3,351,-5,371,-6,385,-5,398,-4,412,-1,426,4,440,9,453,16,467,23,481,33,494,43,507,56,519,71,525,80,526,73,529,62,534,51,539,41,545,32,552,24,559,17,567,11,576,6,586,2,596,-2,606,-4,617,-6,629,-6,643,-5,658,-4,672,-1,686,4,701,9,715,16,730,23,744,33,758,43,772,56,785,71,794,84,800,67,807,54,815,43,825,33,836,23,848,16,860,9,874,4,889,-1,905,-4,922,-5,940,-6,960,-5,980,-3,1e3,1,1019,6,1037,12,1056,20,1073,29,1091,40,1108,53,1124,66,1140,81,1156,98,1172,117,1173,98,1174,84,1177,72,1180,60,1185,50,1190,40,1197,31,1205,24,1213,17,1222,11,1232,6,1243,1,1255,-2,1268,-4,1281,-6,1295,-6,1318,-5,1341,-1,1362,4,1382,12,1402,22,1420,35,1438,49,1454,66,1469,84,1484,104,1497,124,1510,146,1522,171,1522,155,1523,135,1524,116,1527,99,1532,83,1537,68,1543,55,1551,43,1560,33,1570,24,1580,16,1591,9,1603,4,1615,-1,1628,-4,1641,-5,1655,-6,1667,-6,1679,-4,1690,-2,1701,0,1711,4,1721,8,1730,14,1740,20,1757,33,1773,49,1789,66,1804,86,1808,65,1811,55,1814,46,1818,38,1823,31,1828,24,1835,18,1841,12,1848,7,1856,3,1864,0,1873,-3,1882,-5,1902,-6,1916,-5,1929,-4,1943,-1,1957,4,1971,9,1984,16,1998,23,2012,33,2025,43,2038,56,2050,71,2062,88,2073,108,2083,129,2093,153,2103,179,2061,179,2054,159,2047,141,2038,125,2029,111,2018,100,2012,95,2006,92,2e3,89,1994,87,1987,85,1980,85,1970,86,1962,88,1955,91,1949,96,1945,102,1942,109,1940,118,1939,128,1940,145,2015,500,1871,500,1860,447,1860,454,1859,465,1855,475,1849,483,1840,491,1829,497,1815,502,1798,504,1779,505,1759,504,1740,501,1721,497,1704,491,1687,483,1670,473,1654,462,1640,449,1625,434,1612,419,1600,403,1588,386,1576,364,1578,387,1580,410,1580,433,1579,451,1576,468,1572,482,1565,496,1561,501,1556,506,1551,510,1546,514,1539,517,1532,518,1525,520,1517,520,1502,519,1490,516,1479,512,1471,505,1464,497,1459,488,1456,477,1455,466,1456,457,1457,448,1460,439,1465,431,1470,424,1476,419,1483,416,1491,415,1500,416,1510,418,1519,421,1521,423,1523,425,1522,395,1517,362,1510,326,1499,287,1486,248,1471,213,1454,179,1436,149,1426,135,1415,124,1405,114,1394,106,1384,99,1373,95,1361,92,1350,91,1342,92,1335,93,1329,96,1325,99,1321,104,1318,110,1317,116,1316,124,1317,139,1321,160,1393,500,1249,500,1181,179,1158,155,1137,135,1116,117,1097,103,1087,97,1076,92,1065,88,1054,84,1042,82,1030,80,1017,78,1004,78,986,79,971,82,959,88,954,91,949,96,945,100,942,106,939,113,936,121,933,139,932,162,934,202,964,206,992,212,1020,222,1047,235,1060,242,1072,250,1084,258,1095,268,1105,277,1115,288,1124,299,1132,310,1140,322,1146,334,1152,347,1156,359,1160,372,1162,386,1164,399,1164,413,1164,425,1162,436,1160,446,1157,455,1153,464,1149,472,1143,479,1137,485,1129,491,1121,496,1112,500,1102,503,1091,506,1080,508,1054,509,1031,508,1009,505,988,500,968,494,949,485,932,475,915,463,899,449,884,433,871,417,858,400,847,382,836,364,827,345,818,325,811,305,799,264,791,226,786,188,784,170,784,147,783,144,773,129,761,116,748,105,735,97,721,93,707,91,697,92,688,93,681,96,676,100,671,104,668,111,667,119,666,128,667,145,785,700,637,680,530,179,523,159],agujeros:[[951,289,962,326,975,360,992,393,1e3,408,1009,421,1018,431,1026,440,1035,447,1044,452,1053,455,1062,456,1068,455,1073,453,1077,450,1081,446,1083,440,1085,433,1087,425,1087,415,1086,395,1082,375,1075,356,1067,337,1055,319,1043,303,1028,289,1013,276,996,265,978,258,960,252,942,250],[1710,92,1701,95,1692,99,1685,105,1681,109,1678,114,1674,128,1671,146,1670,169,1671,195,1675,223,1680,253,1688,285,1698,316,1710,345,1723,372,1738,397,1746,407,1755,417,1763,425,1772,431,1781,436,1791,440,1800,442,1810,443,1820,442,1828,440,1835,436,1841,431,1845,424,1849,418,1850,411,1851,405,1803,179,1798,160,1790,142,1781,127,1770,115,1757,104,1745,97,1732,92,1720,91],[179,92,170,95,161,99,154,105,150,109,147,114,143,128,140,146,139,169,140,195,144,223,149,253,157,285,167,316,179,345,192,372,207,397,215,407,224,417,232,425,241,431,250,436,260,440,269,442,279,443,289,442,297,440,304,436,310,431,314,424,318,418,319,411,320,405,272,179,267,160,259,142,250,127,239,115,226,104,214,97,201,92,189,91],[-613,92,-622,95,-631,99,-638,105,-642,109,-645,114,-649,128,-652,146,-653,169,-652,195,-648,223,-643,253,-635,285,-625,316,-613,345,-600,372,-585,397,-577,407,-568,417,-560,425,-551,431,-542,436,-532,440,-523,442,-513,443,-505,442,-498,441,-492,438,-487,434,-482,429,-478,423,-475,416,-472,408,-521,179,-521,174,-526,156,-534,139,-543,125,-554,113,-567,103,-579,97,-591,92,-603,91],[-1139,92,-1148,95,-1157,99,-1164,105,-1168,109,-1171,114,-1175,128,-1178,146,-1179,169,-1178,195,-1174,223,-1169,253,-1161,285,-1151,316,-1139,345,-1126,372,-1111,397,-1103,407,-1094,417,-1086,425,-1077,431,-1068,436,-1058,440,-1049,442,-1039,443,-1029,442,-1021,440,-1014,436,-1008,431,-1004,424,-1e3,418,-999,411,-998,405,-1046,179,-1051,160,-1059,142,-1068,127,-1079,115,-1092,104,-1104,97,-1117,92,-1129,91]]}]};function It(e,t){let n=e.getAttribute(`position`).array,r=n.length/3,i=r/3,a=new Float32Array(i*3),o=new Float64Array(r),s=new Map,c=131072;for(let e=0;e<i;e++){let t=e*9,r=n[t+6]-n[t+3],i=n[t+7]-n[t+4],l=n[t+8]-n[t+5],u=n[t]-n[t+3],d=n[t+1]-n[t+4],f=n[t+2]-n[t+5],p=i*f-l*d,m=l*u-r*f,h=r*d-i*u,g=Math.sqrt(p*p+m*m+h*h)||1;a[e*3]=p/g,a[e*3+1]=m/g,a[e*3+2]=h/g;for(let r=0;r<3;r++){let i=t+r*3,a=Math.round(n[i]*10)+65536+(Math.round(n[i+1]*10)+65536)*c+(Math.round(n[i+2]*10)+65536)*c*c;o[e*3+r]=a;let l=s.get(a);l?l.push(e):s.set(a,[e])}}let l=Math.cos(t),u=new Float32Array(r*3);for(let e=0;e<r;e++){let t=e/3|0,n=a[t*3],r=a[t*3+1],i=a[t*3+2],c=0,d=0,f=0;for(let t of s.get(o[e])??[]){let e=a[t*3],o=a[t*3+1],s=a[t*3+2];n*e+r*o+i*s>l&&(c+=e,d+=o,f+=s)}let p=Math.sqrt(c*c+d*d+f*f)||1;u[e*3]=c/p,u[e*3+1]=d/p,u[e*3+2]=f/p}e.setAttribute(`normal`,new z(u,3))}function Lt(){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);if(n){n.fillStyle=`#b39a74`,n.fillRect(0,0,128,128);let e=_e(77);for(let t=0;t<260;t++){let t=e()*128,r=120+e()*110;n.strokeStyle=`rgba(${r|0}, ${r*.86|0}, ${r*.64|0}, ${.35+e()*.5})`,n.lineWidth=.5+e()*1.6;for(let e of[-128,0,128])n.beginPath(),n.moveTo(-10,t+e),n.lineTo(138,t+e+46),n.stroke()}}let r=new E(t);return r.colorSpace=e,r.wrapS=r.wrapT=f,r.anisotropy=4,r}function Rt(e,t){let{escena:i,esMovil:o,conAtmosfera:s,registro:l}=e,u=Ft,d=u.piezas.reduce((e,t)=>t.exterior.length>e.exterior.length?t:e),f=Se/(u.caja.maxX-u.caja.minX),m=s(new _({color:16777215,roughness:.5,clearcoat:.55,clearcoatRoughness:.22}),`madera`,{declaracionesVertex:`varying vec3 vPosObjeto;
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
          roughnessFactor = clamp(roughnessFactor + vetaMadera * 0.18, 0.0, 1.0);`)}),g=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new D(e[n],e[n+1]));return t},v=u.piezas.map(e=>{let t=new M(g(e.exterior));return t.holes=e.agujeros.map(e=>new c(g(e))),t}),y=Ce/f,b=new h(v,{depth:y-48,bevelEnabled:!0,bevelThickness:24,bevelSize:15,bevelSegments:5,curveSegments:1});b.translate(0,-500,-(y-48)/2),It(b,p.degToRad(40)),b.scale(f,f,f);let x=l.registrar(Lt()),S=s(new _({color:14205856,map:x,bumpMap:x,bumpScale:1.4,roughness:.92,sheen:.6,sheenRoughness:.75,sheenColor:K(1,.86,.66)}),`cuerda`),C=s(new a({color:K(.86,.68,.38),metalness:1,roughness:.32}),`laton`);function ee(e,t=we){let n=t*.52,i=t*.5,a=t*7.5,s=o?9:12,c=Math.max(6,Math.ceil(e/a*s)),l=[],u=new L,d=new L,f=new L,p=new L;for(let o=0;o<3;o++){let s=[],m=[],h=[],g=[];for(let r=0;r<=c;r++){let l=-e*(r/c),g=-l/a*Math.PI*2+o*Math.PI*2/3;u.set(Math.cos(g),0,Math.sin(g));let _=Math.PI*2*i/a;d.set(-Math.sin(g)*_,-1,Math.cos(g)*_).normalize(),f.crossVectors(d,u).normalize();for(let e=0;e<=7;e++){let r=e/7*Math.PI*2;p.copy(u).multiplyScalar(Math.cos(r)).addScaledVector(f,Math.sin(r)),s.push(u.x*i+p.x*n,l+p.y*n,u.z*i+p.z*n),m.push(p.x,p.y,p.z),h.push(-l/(t*9),e/7)}}for(let e=0;e<c;e++)for(let t=0;t<7;t++){let n=e*8+t,r=n+7+1;g.push(n,n+1,r,r,n+1,r+1)}let _=new T;_.setAttribute(`position`,new r(s,3)),_.setAttribute(`normal`,new r(m,3)),_.setAttribute(`uv`,new r(h,2)),_.setIndex(g),l.push(_)}return kt(l)}let E=new n;i.add(E),t.position.set(0,1.6,6),E.add(t),i.add(t.target);let O=new n;E.add(O);let k=new V(b,m);k.castShadow=k.receiveShadow=!0,O.add(k);let A=u.piezas.find(e=>e!==d&&e.agujeros.length===0);if(A){let e=1/0,t=-1/0,n=1/0;for(let r=0;r<A.exterior.length;r+=2)e=Math.min(e,A.exterior[r]),t=Math.max(t,A.exterior[r]),n=Math.min(n,A.exterior[r+1]);let r=e+(t-e)*.42,i=Pt(r-12,d.exterior,n),a=(n-i+60)*f,o=new V(new w(.0045,.0045,a,8),C);o.position.set(r*f,((n+i)/2-500)*f,0),o.rotation.z=.08,O.add(o)}return{marco:E,asiento:O,enganches:ke.map(e=>{let t=Pt(e,d.exterior),r=new L(e*f,(t-500)*f,0),i=new n;i.position.copy(r);let a=new V(new w(.016,.016,.004,16),C);a.position.y=.002;let o=new V(new w(.0055,.0055,.02,8),C);o.position.y=.012;let s=new V(new F(.019,.0052,8,22),C);s.position.y=.022+.019,s.rotation.y=Math.PI/2,i.add(a,o,s);for(let e of i.children)e.castShadow=!0;O.add(i);let c=new n;c.position.copy(r).add(new L(0,Ae,0));let l=new V(new F(.032,we*.62,8,26),S);l.position.y=.028;let u=new V(new w(we*1.25,we*1.25,.05,12),S);u.position.y=.085,c.add(l,u);for(let e of c.children)e.castShadow=!0;O.add(c);let p=new V(new T,S);return p.castShadow=!0,p.frustumCulled=!1,E.add(p),{base:r,lazo:c,cuerda:p,anclaje:new L,local:new L,longitud:1}}),crearGeometriaCuerda:ee}}function zt(e,t,n){performance.measure(`columpio:${e}`,{start:t,end:n})}function Bt(e={}){let t=e.ceder??j,n=e.medir??zt,r=e.reloj??(()=>performance.now());return async(i,a)=>{e.senal?.throwIfAborted();let o=r(),s=await a();return n(i,o,r()),await t(),s}}function Vt(e,t=e=>requestAnimationFrame(e),n=e=>cancelAnimationFrame(e)){let r=null;return{programar:()=>{r===null&&(r=t(()=>{r=null,e()}))},cancelar:()=>{r!==null&&(n(r),r=null)}}}var Ht=[{...J,semilla:0},{x:J.x+J.radioX+70,z:J.z+35,radioX:26,radioZ:22,altura:27,semilla:7.3}];function Ut(e,t,n){let r=(t-e.x)/e.radioX,i=(n-e.z)/e.radioZ,a=e.semilla,o=.2*ve(r*1.6+a,i*1.6-a,.37,4),s=Math.hypot(r,i)*(1-o);if(s>=1)return-Math.min((s-1)*e.altura*1.2,12);let c=(1-s**3.2)**.42,l=.78+.22*ve(r*2.4-a,i*2.4+a,1.3,4)+.2*ye(r*3.1,i*3.1,a);return e.altura*c*l+.6}var Wt=K(.5,.43,.36),Gt=K(.3,.27,.25),Kt=K(.68,.66,.6),qt=K(.2,.23,.13),Jt=K(.12,.16,.09);function Yt(e,t){let n=1.25,r=Math.round(t*(e.radioZ/e.radioX)),i=new s(e.radioX*2*n,e.radioZ*2*n,t,Math.max(r,8)).rotateX(-Math.PI/2),a=i.getAttribute(`position`);for(let t=0;t<a.count;t++){let n=a.getX(t)+e.x,r=a.getZ(t)+e.z;a.setXYZ(t,n,nt+Ut(e,n,r),r)}i.computeVertexNormals();let o=i.getAttribute(`normal`),c=new Float32Array(a.count*3),l=new x;for(let t=0;t<a.count;t++){let n=a.getX(t),r=a.getZ(t),i=a.getY(t)-nt,s=o.getY(t),u=ve(n*.05,r*.05,e.semilla+3,3);l.copy(Wt).lerp(Gt,.5+.8*u);let d=p.smoothstep(i,1.5,3.5)*(1-p.smoothstep(i,6,11));l.lerp(Kt,.55*d),i<2&&l.lerp(Gt,.7*(1-p.smoothstep(i,-.5,2)));let f=p.smoothstep(s,.62,.86)*p.smoothstep(i,e.altura*.35,e.altura*.6)*p.smoothstep(u,-.35,.05);l.lerp(u>.12?Jt:qt,f),c[t*3]=l.r,c[t*3+1]=l.g,c[t*3+2]=l.b}return i.setAttribute(`color`,new z(c,3)),i}function Xt(e){let{escena:t,esMovil:n,lejano:r,conAtmosfera:i}=e,o=i(new a({vertexColors:!0,roughness:.95,metalness:0}),`islote`),s=new ee;return Ht.forEach((e,i)=>{let a=r(new V(Yt(e,Math.round((i===0?150:36)*(n?.7:1))),o));a.castShadow=a.receiveShadow=!0,t.add(a),a.geometry.computeBoundingBox(),a.geometry.boundingBox&&s.union(a.geometry.boundingBox)}),s}var Zt=[{cuantas:4,azimut:[-12,16],elevacion:[7,20]},{cuantas:9,azimut:[-46,-10],elevacion:[2,15]},{cuantas:6,azimut:[16,66],elevacion:[2,13]}],Qt=[{peso:.35,torre:[0,.2],jirones:[0,.3],alto:[.55,.8],ancho:[1,1.45]},{peso:.3,torre:[.3,.65],jirones:[0,.3],alto:[.85,1.1],ancho:[.8,1.2]},{peso:.15,torre:[.7,1],jirones:[0,.2],alto:[1.1,1.4],ancho:[.7,1]},{peso:.2,torre:[0,.3],jirones:[.65,1],alto:[.4,.65],ancho:[.35,.7]}];function $t(e,t){let{escena:n,uniformesAtmosfera:r,tiempoEscena:i,lejano:a}=e,o=_e(1907),{degToRad:c,lerp:l}=p,u=e=>l(e[0],e[1],o()),d=()=>{let e=o();for(let t of Qt)if(e-=t.peso,e<=0)return t;return Qt[0]},f=[];for(let e of Zt)for(let t=0;t<e.cuantas;t++){let t=c(u(e.azimut)),n=900+600*o(),r=n/Math.tan(c(u(e.elevacion))),i=d(),a=r*c(4+13*o()**1.6)*u(i.ancho),s=new L(-Math.sin(t)*r,n,-Math.cos(t)*r);f.push({posicion:s,ancho:a,alto:u(i.alto),forma:[Math.floor(o()*1e3),u(i.torre),u(i.jirones),o()*.8-.4]});let l=new L(Math.cos(t),0,-Math.sin(t)),p=i.jirones[0]>.5?0:Math.floor(o()*2.6);for(let e=0;e<p;e++){let e=o()<.5?-1:1;f.push({posicion:s.clone().addScaledVector(l,e*a*(.55+.35*o())).add(new L(0,-60*o(),0)),ancho:a*(.26+.25*o()),alto:.38+.22*o(),forma:[Math.floor(o()*1e3),.15*o(),.7+.3*o(),o()*.6-.3]})}}f.sort((e,t)=>t.posicion.length()-e.posicion.length());let m=new s(2,1.5).translate(0,.75,0),h=new R({uniforms:{...r,uNubes:{value:t},uTiempo:i},transparent:!0,depthWrite:!1,vertexShader:`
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
      ${bt}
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
    `}),_=new N(m,h,f.length),v=new Float32Array(f.length*4),y=new g;for(let[e,t]of f.entries())y.position.copy(t.posicion),y.scale.set(t.ancho/2,t.ancho/2*t.alto,1),y.lookAt(0,t.posicion.y,0),y.updateMatrix(),_.setMatrixAt(e,y.matrix),v.set(t.forma,e*4);m.setAttribute(`aForma`,new te(v,4)),_.frustumCulled=!1,n.add(a(_))}function en(e,t,n,r,i){let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=9,u=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=s+t,d=c+e,f=(d%n+n)%n*n+(i%n+n)%n,p=i+r[f*2]-a,m=d+r[f*2+1]-o,h=p*p+m*m;h<l?(u=l,l=h):h<u&&(u=h)}i[0]=Math.sqrt(l),i[1]=Math.sqrt(u)}function tn(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=(o%n+n)%n,p=(s%n+n)%n,m=(f+1)%n,h=(p+1)%n,g=r[p*n+f],_=r[p*n+m],v=r[h*n+f],y=r[h*n+m];return g+(_-g)*u+(v-g)*d+(g-_-v+y)*u*d}var nn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function rn(e=256){let t=new Uint8Array(e*e*4),n=_e(4707),r=e=>Float32Array.from({length:e*e*2},n),i=e=>Float32Array.from({length:e*e},n),a={celdas:5,puntos:r(5)},s={celdas:11,puntos:r(11)},c=[i(8),i(8)],u={celdas:29,puntos:r(29)},d=[4,8,16,32].map(e=>({celdas:e,rejilla:i(e)})),p={celdas:64,rejilla:i(64)},m=new Float32Array(2);for(let r=0;r<e;r++)for(let i=0;i<e;i++){let o=i/e,l=r/e,f=0,h=.5;for(let e of d)f+=h*tn(o,l,e.celdas,e.rejilla),h*=.5;f/=.9375;let g=.07*(tn(o,l,8,c[0])-.5),_=.07*(tn(o,l,8,c[1])-.5);en(o+g,l+_,a.celdas,a.puntos,m);let v=nn(0,.62,m[1]-m[0]);en(o+g,l+_,s.celdas,s.puntos,m);let y=nn(0,.55,m[1]-m[0]),b=Math.max(v*(.7+.3*f),y*(.95-.3*f)),x=Math.min(1,Math.max(0,1-b+.3*(f-.5)));en(o,l,u.celdas,u.puntos,m);let S=1-nn(.12,.32,m[0]),C=.6*tn(o,l,p.celdas,p.rejilla)+.4*n(),w=(r*e+i)*4;t[w]=Math.round(x*255),t[w+1]=Math.round(f*255),t[w+2]=Math.round(S*255),t[w+3]=Math.round(C*255)}let h=new me(t,e,e,y);return h.wrapS=h.wrapT=f,h.minFilter=l,h.magFilter=o,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}var an=9.81;function Z(e){if(!Number.isFinite(e))throw Error(`Constante no válida para GLSL: ${e}`);let t=String(Number(e.toPrecision(9)));return/[.e]/.test(t)?t:`${t}.0`}var on=`
  const float PI_OLAS = 3.14159265;
  const float PERIODO = ${Z(Fe)};
  const float NIVEL_MAR = ${Z(nt)};
  const float D_ORILLA = ${Z(14)};
  const float PENDIENTE = ${Z(Me)};
  const float BERMA = ${Z(Ne)};
  const float PERFIL_A = ${Z(q)};
  const float S0 = ${Z(Y)};
  const float S0_23 = ${Z(Y**(2/3))};
  const float K_VIAJE = ${Z(1.5/Math.sqrt(an*q))};
  const float C_ORILLA = ${Z(Math.sqrt(an*q*Y**(2/3)))};
  const float S_HONDO = ${Z(Je)};
  const float T_HONDO = ${Z(at(Je))};
  const float C_HONDO = ${Z(X)};
  const float H_HONDO = ${Z(X*X/an)};
  const float PROF_REF = ${Z(5)};
  const float INDICE = ${Z(Pe)};
  const float ALTURA_OLA = ${Z(Ie)};
  const float OLAS_SERIE = ${Z(Le)};
  const float ASCENSO_MEDIO = ${Z(Re)};
  const float FRENO = ${Z(Xe)};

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
  const float LAMINA = 0.07;
  const float BAJO_ORILLA = 1.5;

  // Las tres últimas olas que llegaron a la orilla en x: la que sube y las que aún escurren
  Orilla evaluarOrilla(vec2 p, float t, bool completa) {
    Orilla o;
    o.lamina = 0.0;
    o.frente = 0.0;
    o.manto = 0.0;
    o.marca = 0.0;
    o.brillo = 0.0;
    o.humedad = 0.0;
    o.arrastre = 0.0;
    float X = -p.y;
    float d = retraso(p.x, t);
    float ultima = floor((t + d) / PERIODO);
    for (int i = 0; i < 3; i++) {
      float k = ultima - float(i);
      float tiempo = t + d - k * PERIODO;
      vec3 a = ascenso(k, p.x);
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
          o.manto = max(o.manto, exp(-tiempo / 2.6) * smoothstep(0.0, 0.6, detras));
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

  // Altura del agua (sin la arena que asoma) y de la superficie que se ve
  float alturaAgua(vec2 p, float t, float arena, bool conOrilla) {
    float agua = NIVEL_MAR + evaluarMar(p, t).eta;
    if (conOrilla) agua = max(agua, arena + evaluarOrilla(p, t, false).lamina);
    return agua;
  }
  float alturaSuperficie(vec2 p, float t, bool conOrilla) {
    float arena = NIVEL_MAR + elevacionArena(p);
    return max(arena, alturaAgua(p, t, arena, conOrilla));
  }
`,sn=400;function cn(e,t,n){let r=e.length,i=new Float32Array(r*(t+1)*3),a=new Float32Array(r*(t+1)*3),o=0;for(let r of e)for(let e=0;e<=t;e++){let s=-n+2*n*e/t;i[o]=r*Math.sin(s),i[o+1]=nt,i[o+2]=-r*Math.cos(s),a[o+1]=1,o+=3}let s=[];for(let e=0;e<r-1;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,i=r+t+1;s.push(r,r+1,i,r+1,i+1,i)}let c=new T;return c.setAttribute(`position`,new z(i,3)),c.setAttribute(`normal`,new z(a,3)),c.setIndex(s),c}function ln(e,t,n){let r=[];for(let i=e;i<t;i+=n(i))r.push(i);return r.push(t),r}var un=`
  uniform sampler2D uEspuma;
  uniform vec3 uEstela[24];
  uniform vec4 uVelero;
  uniform vec3 uZonaEstela;

  const vec3 BLANCO_ESPUMA = vec3(0.90, 0.92, 0.94);
  const vec3 ARENA_SECA = vec3(0.76, 0.51, 0.34);
  // Luz que devuelve el agua: poca y verdosa mar adentro, donde el azul es casi todo reflejo del
  // cielo, y verde oliva donde la rompiente levanta la arena
  const vec3 DISPERSION_HONDA = vec3(0.002, 0.012, 0.010);
  const vec3 DISPERSION_TURBIA = vec3(0.045, 0.07, 0.05);
  const vec3 ABSORCION = vec3(0.46, 0.085, 0.065);
  const vec4 ISLOTE = vec4(${Z(J.x)}, ${Z(J.z)}, ${Z(J.radioX)}, ${Z(J.radioZ)});
  const float ALTO_ISLOTE = ${Z(J.altura)};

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

  // Rizos del viento sobre el agua, con las pendientes de un mar de viento de unos 7 m/s (Cox y
  // Munk): devuelve la pendiente (d/dx, d/ds) y, en varianza, la de los rizos que no caben en un
  // píxel (se convierten en rugosidad: así no centellean de lejos)
  vec2 rizos(vec2 p, float t, float huella, out float varianza) {
    vec2 g = vec2(0.0);
    varianza = 0.0;
    // dirección (x, s), longitud de onda, amplitud
    vec4 R[7];
    R[0] = vec4(0.20, 0.98, 9.0, 0.15);
    R[1] = vec4(-0.55, 0.83, 5.3, 0.093);
    R[2] = vec4(0.71, 0.70, 3.1, 0.053);
    R[3] = vec4(-0.18, 0.98, 1.9, 0.033);
    R[4] = vec4(0.47, 0.88, 1.1, 0.018);
    R[5] = vec4(-0.80, 0.60, 0.62, 0.0105);
    R[6] = vec4(0.05, 1.0, 0.37, 0.0063);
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

  // Estela del velero: la espuma que deja la popa y las dos olas de su V
  vec2 estelaVelero(vec2 xz) {
    if (uVelero.w < 0.5 || distance(xz, uZonaEstela.xy) > uZonaEstela.z) return vec2(0.0);
    float espuma = 0.0;
    float onda = 0.0;
    for (int i = 0; i < 23; i++) {
      vec3 a = uEstela[i];
      vec3 b = uEstela[i + 1];
      vec2 ab = b.xy - a.xy;
      float h = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
      float dist = distance(xz, a.xy + ab * h);
      float edad = mix(a.z, b.z, h);
      float ancho = 0.45 + 0.3 * edad;
      float rel = dist / ancho;
      espuma = max(espuma, exp(-rel * rel) * exp(-edad / 5.0));
      float brazo = (dist - 0.35 * edad * uVelero.z) / (0.35 + 0.08 * edad);
      onda = max(onda, exp(-brazo * brazo) * exp(-edad / 6.0) * smoothstep(0.2, 1.0, edad));
    }
    return vec2(espuma, onda);
  }

  #ifdef LEJOS
  // Cuánto tapa el islote el cielo que refleja el agua (el reflejo es un elipsoide que lo envuelve)
  float reflejoIslote(vec3 P, vec3 R, out vec3 punto) {
    vec3 centro = vec3(ISLOTE.x, NIVEL_MAR, ISLOTE.y);
    vec3 radios = vec3(ISLOTE.z * 0.92, ALTO_ISLOTE * 0.95, ISLOTE.w * 0.9);
    vec3 o = (P - centro) / radios;
    vec3 d = R / radios;
    float a = dot(d, d);
    float b = dot(o, d);
    float c = dot(o, o) - 1.0;
    float disc = b * b - a * c;
    float tImpacto = (-b - sqrt(max(disc, 0.0))) / a;
    punto = P + R * max(tImpacto, 0.0);
    return smoothstep(-0.0005, 0.004, disc / a) * step(0.0, -b);
  }
  #endif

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
      bool conOrilla = p.y < 7.0;
      float arena = NIVEL_MAR + elevacionArena(p);
    #endif
    Mar m = evaluarMar(p, t);
    float agua = NIVEL_MAR + m.eta;
    Orilla o;
    o.lamina = 0.0; o.frente = 0.0; o.manto = 0.0; o.marca = 0.0;
    o.brillo = 0.0; o.humedad = 0.0; o.arrastre = 0.0;
    if (conOrilla) {
      o = evaluarOrilla(p, t, true);
      agua = max(agua, arena + o.lamina);
    }
    float profundo = agua - arena;
    float mojado = smoothstep(0.0, 0.006, profundo);

    // Normal: diferencias finitas de la superficie, con un paso a la medida del píxel
    float e = clamp(huella * 0.75, 0.03, 12.0);
    float h0 = max(arena, agua);
    float hx = alturaSuperficie(p + vec2(e, 0.0), t, conOrilla);
    float hs = alturaSuperficie(p + vec2(0.0, e), t, conOrilla);
    vec2 gradiente = vec2(hx - h0, hs - h0) / e;

    // Espuma de las olas y de la orilla
    float espuma = 0.0;
    float tonoEspuma = 1.0;
    #ifndef LEJOS
      espuma = espumaOlas(m, p, huella) * smoothstep(0.0, 0.03, profundo);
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
      vec2 estela = estelaVelero(pos.xz);
      espuma = max(espuma, estela.x * (0.55 + 0.45 * texture2D(uEspuma, p * 0.35).r));
      gradiente += estela.y * 0.06 * vec2(0.6, 0.8);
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
    float varianza;
    vec2 rizo = rizos(p, t, huella, varianza);
    float calma = (1.0 - espuma) * smoothstep(0.02, 0.25, profundo);
    gradiente += rizo * mojado * mix(0.25, 1.0, calma);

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
      // Pisadas: dos paseos a lo largo de la playa y alguien que bajó al agua (las borra el agua)
      float verPisadas = (1.0 - smoothstep(0.012, 0.035, huella)) * (1.0 - smoothstep(-7.5, -5.0, p.y));
      if (verPisadas > 0.0) {
        vec2 gp = paseo(p, vec2(0.0, -9.6), 0.08, 0.7, 0.012, 1.0);
        gp += paseo(p, vec2(-3.5, -12.6), 0.62, 0.68, 0.008, 2.0);
        gp += paseo(p, vec2(2.4, -14.0), 1.68, 0.74, 0.01, 3.0);
        gp += paseo(p, vec2(-1.0, -12.9), 2.9, 0.64, 0.006, 4.0);
        gradiente += gp * verPisadas * (1.0 - 0.6 * o.humedad);
      }
      gradiente += gArena * (1.0 - mojado);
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
    sup.albedo = mix(colorArena, cuerpo, mojado);

    // Luz que atraviesa la cresta (verde mar)
    float A = max(mix(m.pasada.altura, m.llega.altura, m.f), 0.05);
    float cresta = clamp(m.eta / A + 0.3, 0.0, 1.0);
    cresta *= cresta * smoothstep(0.0, 0.25, profundo);
    sup.emision = uSolColor * vec3(0.04, 0.28, 0.2) * 0.6 * cresta * trasluz * (1.0 - espuma);

    // La espuma: blanca, mate y translúcida (la atraviesa la luz del sol, sobre todo a contraluz)
    sup.albedo = mix(sup.albedo, BLANCO_ESPUMA * tonoEspuma, espuma);
    sup.emision += uSolColor * espuma * (0.02 + 0.1 * contraluz);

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
`,dn=I.lights_physical_pars_fragment.replace(`float D_GGX( const in float alpha, const in float dotNH ) {`,`float pesoBeckmann = 0.0;
  float D_Beckmann( const in float alpha, const in float dotNH ) {
    float a2 = max( pow2( alpha ), 1e-4 );
    float c2 = max( pow2( dotNH ), 1e-4 );
    return exp( ( c2 - 1.0 ) / ( a2 * c2 ) ) / ( PI * a2 * pow2( c2 ) );
  }
  float D_GGX_three( const in float alpha, const in float dotNH );
  float D_GGX( const in float alpha, const in float dotNH ) {
    return mix( D_GGX_three( alpha, dotNH ), D_Beckmann( alpha, dotNH ), pesoBeckmann );
  }
  float D_GGX_three( const in float alpha, const in float dotNH ) {`),fn=I.lights_fragment_begin.replace(`#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )`,`#if 0`);function pn(e,t,n){if(fn===I.lights_fragment_begin)throw Error(`No se encuentra el bloque de luces de foco en three.js.`);if(dn===I.lights_physical_pars_fragment)throw Error(`No se encuentra la distribución GGX de three.js.`);let r=n?`#define LEJOS
`:``,i=new _({color:16777215,roughness:1,metalness:0,ior:1.333});return e.conAtmosfera(i,n?`mar-lejos`:`playa`,{uniformes:t,declaracionesVertex:r+on,beginVertex:`transformed.y = alturaSuperficie(vec2(transformed.x, -transformed.z - D_ORILLA), uTiempo, ${n?`false`:`transformed.z > -D_ORILLA - 8.0`});`,declaracionesFragment:r+on+un,fragment:e=>e.replace(`#include <color_fragment>`,`#include <color_fragment>
          Superficie sup = evaluarSuperficie(vPosAtm);
          diffuseColor.rgb = sup.albedo;
          pesoBeckmann = sup.agua;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
          roughnessFactor = sup.rugosidad;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
          normal = normalize((viewMatrix * vec4(sup.normal, 0.0)).xyz);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          totalEmissiveRadiance += sup.emision;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
          material.specularColor = vec3(sup.f0);
          material.specularF90 = sup.f90;`).replace(`#include <lights_fragment_begin>`,fn).replace(`#include <lights_physical_pars_fragment>`,dn).replace(`#include <dithering_fragment>`,`gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(${Z(sn)}));
          #include <dithering_fragment>`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
          // El agua refleja el cielo entero (la escena lo atenúa para el resto de materiales)
          radiance *= mix(1.0, 1.33, sup.agua);
          // La espuma recoge luz de todo el cielo, también de la que rebota entre sus burbujas
          iblIrradiance *= mix(1.0, 1.45, sup.espuma);
          #ifdef LEJOS
            vec3 puntoIslote;
            vec3 reflejo = reflect(-normalize(cameraPosition - vPosAtm), sup.normal);
            float tapa = reflejoIslote(vPosAtm, reflejo, puntoIslote);
            radiance = mix(radiance, atmosfera(vec3(0.012, 0.014, 0.012), puntoIslote, 1.0), tapa);
          #endif`)})}function mn(e,t){let{escena:n,esMovil:r,lejano:i,registro:a,tiempoEscena:o}=e,s={uTiempo:o,uEscalaOlas:{value:t},uEspuma:{value:a.registrar(rn())},uEstela:{value:Array.from({length:24},()=>new L)},uVelero:{value:new ne},uZonaEstela:{value:new L}},c=r?.65:1,l=ln(1,420,e=>(.1+.012*e+Math.max(0,e-80)*.02)/c),u=new V(cn(l,Math.round(250*c),p.degToRad(68)),pn(e,s,!1));u.frustumCulled=!1,n.add(u);let d=ln(90,3e4,e=>e*.03/c),f=i(new V(cn(d,Math.round(170*c),p.degToRad(68)),pn(e,s,!0)));return f.frustumCulled=!1,n.add(f),{uniformes:s,cerca:u,lejos:f}}var hn={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_n=new v(-1,1,1,-1,0,1),vn=new class extends T{constructor(){super(),this.setAttribute(`position`,new r([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new r([0,2,0,0,2,0],2))}},yn=class{constructor(e){this._mesh=new V(vn,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_n)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},bn=class extends gn{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof R?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fe.clone(e.uniforms),this.material=new R({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},xn=class extends gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Sn=class extends gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Cn=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new D);this._width=n.width,this._height=n.height,t=new k(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:d}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bn(hn),this.copyPass.material.blending=0,this.clock=new O}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}xn!==void 0&&(r instanceof xn?n=!0:r instanceof Sn&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new D);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},wn={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Tn=class extends gn{constructor(){super();let e=wn;this.uniforms=fe.clone(e.uniforms),this.material=new b({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new yn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},B.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},En={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new x(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Dn=class e extends gn{constructor(e,n,r,i){super(),this.strength=n===void 0?1:n,this.radius=r,this.threshold=i,this.resolution=e===void 0?new D(256,256):new D(e.x,e.y),this.clearColor=new x(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new k(a,o,{type:d}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new k(a,o,{type:d});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new k(a,o,{type:d});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=En;this.highPassUniforms=fe.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new R({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new D(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=hn;this.copyUniforms=fe.clone(u.uniforms),this.blendMaterial=new R({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new x,this.oldClearAlpha=1,this.basic=new t,this.fsQuad=new yn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new D(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new R({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new D(.5,.5)},direction:{value:new D(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new R({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Dn.BlurDirectionX=new D(1,0),Dn.BlurDirectionY=new D(0,1);var On=class extends gn{#e;#t;#n;constructor(e,t,n){super(),this.#e=e,this.#t=t,this.#n=n,this.needsSwap=!1,this.clear=!1}render(e,t,n){let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(n),e.clear(),e.render(this.#e,this.#n),e.clearDepth(),e.render(this.#e,this.#t),e.autoClear=r}};function kn(e,t,n,r){let{escena:i,registro:a}=e,o=!navigator.userAgent.includes(`OculusBrowser`),s=new k(1,1,{type:d,samples:o?4:0});s.resolveDepthBuffer=!1;let c=new Cn(t,s);c.addPass(new On(i,n,r)),c.renderTarget2.samples=0;let l=.57/t.toneMappingExposure,u=new Dn(new D(256,256),.22,.6,l),f=u.setSize.bind(u);u.setSize=(e,t)=>{f(Math.max(1,e>>1),Math.max(1,t>>1))},c.addPass(u),c.addPass(new Tn);let p=new bn({uniforms:{tDiffuse:{value:null},uTiempo:{value:0},uResolucion:{value:new D(1,1)}},vertexShader:`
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
    `});c.addPass(p);for(let e of c.passes)a.registrar(e);return a.registrar(c),{composer:c,bloom:u,acabado:p}}var An=class{#e=[];#t=!1;registrar(e){return this.#t?e.dispose():this.#e.push(e),e}liberar(){if(!this.#t){this.#t=!0;for(let e of this.#e.reverse())try{e.dispose()}catch(e){console.warn(`No se pudo liberar un recurso de la escena.`,e)}this.#e.length=0}}get liberado(){return this.#t}};function jn(e){e.traverse(e=>{if(e instanceof V){let t=e;t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])e.dispose();t instanceof N&&t.dispose()}else e instanceof u&&e.dispose()})}function Mn(e,t,n){let r=1-Math.exp(-2*Math.PI*t/n),i=new Float32Array(e.length),a=0;for(let t=0;t<e.length;t++)a+=r*(e[t]-a),i[t]=a;return i}function Nn(e,t,n){let r=Mn(e,t,n);for(let t=0;t<e.length;t++)r[t]=e[t]-r[t];return r}function Pn(e){let t=new Float32Array(e.length),n=0,r=0,i=0,a=0,o=0,s=0,c=0;for(let l=0;l<e.length;l++){let u=e[l];n=.99886*n+u*.0555179,r=.99332*r+u*.0750759,i=.969*i+u*.153852,a=.8665*a+u*.3104856,o=.55*o+u*.5329522,s=-.7616*s-u*.016898,t[l]=n+r+i+a+o+s+c+u*.5362,c=u*.115926}return t}function Fn(e){let t=new Float32Array(e.length),n=0;for(let r=0;r<e.length;r++)n=(n+.02*e[r])/1.02,t[r]=n;return t}function In(e){let t=e.sampleRate,n=Math.floor(t*.08),r=(e,n,i)=>i>0?r(Nn(e,n,t),n,i-1):e,i=(e,n,r)=>r>0?i(Mn(e,n,t),n,r-1):e,a=(r,i)=>{let a=Math.floor(t*r),o=e.createBuffer(2,a,t);for(let e=0;e<2;e++){let t=new Float32Array(a+n);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;let r=i(t);for(let e=0;e<n;e++){let t=e/n;r[e]=r[e]*Math.sqrt(t)+r[a+e]*Math.sqrt(1-t)}let s=0;for(let e=0;e<a;e++)s+=r[e]*r[e];let c=.25/Math.sqrt(s/a||1),l=o.getChannelData(e);for(let e=0;e<a;e++)l[e]=r[e]*c}return o};return{rumor:a(9.7,e=>Mn(r(Pn(e),75,3),950,t)),siseo:a(7.3,e=>i(Nn(e,700,t),2400,2)),burbujeo:a(6.1,e=>i(r(e,2e3,2),5e3,2)),grave:a(5.3,e=>r(Fn(e),55,2))}}var Ln=Float32Array.from({length:32},(e,t)=>Math.sin(Math.PI/2*(t/31))**2);function Rn(e,t,n,r,i){let a=Math.max(n,.01);return e.setValueCurveAtTime(Ln.map(e=>e*r),t,a),e.setTargetAtTime(0,t+a,i),t+a+i*6}var zn=1,Bn=[[-30,-.7],[0,0],[30,.7]],Vn=1.3,Hn=class{#e=null;#t=!1;#n=null;#r=new Set;#i=new Map;#a=-1/0;#o=!1;#s;constructor(e=1){this.#s=e}get on(){return this.#t}#c(){if(this.#e)return this.#e;let e=window.AudioContext??window.webkitAudioContext;if(!e)return null;let t=new e,n=t.createGain();n.gain.value=.38;let r=t.createDynamicsCompressor();r.threshold.value=-10,r.knee.value=8,r.ratio.value=3,r.attack.value=.02,r.release.value=.4,n.connect(r).connect(t.destination);let i={ctx:t,master:n,...In(t)};return this.#e=i,this.#l(i),i}#l({ctx:e,master:t,rumor:n}){let r=e.createBufferSource();r.buffer=n,r.loop=!0;let i=e.createGain();i.gain.value=.11;let a=e.createOscillator();a.frequency.value=.047;let o=e.createGain();o.gain.value=.025,a.connect(o).connect(i.gain),r.connect(i).connect(t);let s=e.createBufferSource();s.buffer=n,s.loop=!0,s.playbackRate.value=.83;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=420,c.Q.value=.5;let l=e.createGain();l.gain.value=.08,s.connect(c).connect(l).connect(t),r.start(0,Math.random()*n.duration),s.start(0,Math.random()*n.duration),a.start()}alternar(){let e=this.#c();return e&&(this.#t=!this.#t,this.#t&&!this.#o?e.ctx.resume().catch(()=>{}):e.ctx.suspend().catch(()=>{}),this.#u()),this.#t}ocultar(e){this.#o=e;let t=this.#e;t&&this.#t&&(e?t.ctx.suspend().catch(()=>{}):t.ctx.resume().catch(()=>{}),this.#u())}#u(){this.#n&&=(this.#n.disconnect(),null),this.#r.clear(),this.#a=-1/0}#d(e){let t=this.#i.get(e);if(!t){let n=yt(e,this.#s),r=Bn.map(([e,t])=>{let r=e===0?n.distancia:vt(n.ola,e,this.#s),i=Pe*rt(r),a=e===0?n.rompe:_t(n.ola,e,r),o=Math.hypot(e,14+r)/30;return{rompe:a,fuerza:(i/zn)**1.5/Math.max(o,.6)*(e===0?.8:.55),panorama:t}});if(t={evento:n,roturas:r,empieza:Math.min(...r.map(e=>e.rompe))-Vn},this.#i.set(e,t),this.#i.size>64){let e=this.#i.keys().next().value;e!==void 0&&this.#i.delete(e)}}return t}actualizar(e,t){let n=this.#e;if(!this.#t||this.#o||!n||n.ctx.state!==`running`||t<=0||e<this.#a)return;this.#a=e+.5,this.#n||(this.#n=n.ctx.createGain(),this.#n.connect(n.master));let r=Math.floor(e/Fe)-3;for(let i=r;i<r+8;i++){if(this.#r.has(i))continue;let r=this.#d(i),a=(r.empieza-e)/t;a>2.5||a<-.5||(this.#r.add(i),this.#f(n,this.#n,r,e,t))}}#f(e,t,n,r,i){let a=e.ctx.currentTime,o=e=>a+Math.max(0,(e-r)/i);for(let{rompe:r,fuerza:i,panorama:a}of n.roturas)this.#m(e,t,o(r),i,a);let{evento:s}=n,c=gt(s.ola,0,this.#s),l=(s.altura/zn)**1.2,u=o(s.orilla);this.#h(e,t,u,c.subida/i,l),this.#g(e,t,u+c.subida/i,c.bajada/i,l)}#p(e,t,n,r){let i=e.ctx.createBufferSource();return i.buffer=t,i.loop=!0,i.playbackRate.value=.92+Math.random()*.16,i.start(n,Math.random()*t.duration),i.stop(r+.05),i}#m(e,t,n,r,i){let{ctx:a}=e,o=a.createStereoPanner();o.pan.value=i,o.connect(t);let s=Math.max(a.currentTime,n-Vn),c=a.createGain(),l=Rn(c.gain,s,n+.2-s,.32*r,.6);this.#p(e,e.siseo,s,l).connect(c).connect(o);let u=Math.max(a.currentTime,n-.15),d=a.createBiquadFilter();d.type=`lowpass`,d.Q.value=.5,d.frequency.setValueAtTime(900,u),d.frequency.linearRampToValueAtTime(2400,u+.45),d.frequency.setTargetAtTime(1e3,u+.45,.9);let f=a.createGain(),p=Rn(f.gain,u,.45,1.3*r,.85);this.#p(e,e.rumor,u,p).connect(d).connect(f).connect(o);let m=a.createBiquadFilter();m.type=`lowpass`,m.frequency.value=160,m.Q.value=.5;let h=a.createGain(),g=Rn(h.gain,u+.1,.22,.7*r,.4);this.#p(e,e.grave,u+.1,g).connect(m).connect(h).connect(o)}#h(e,t,n,r,i){let{ctx:a}=e,o=a.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(1400,n),o.frequency.linearRampToValueAtTime(700,n+r),o.Q.value=.5;let s=a.createGain(),c=Rn(s.gain,n,.6,.3*i,r*.45);this.#p(e,e.rumor,n,c).connect(o).connect(s).connect(t);let l=a.createGain();Rn(l.gain,n,.5,.16*i,r*.4),this.#p(e,e.siseo,n,c).connect(l).connect(t)}#g(e,t,n,r,i){let{ctx:a}=e,o=a.createGain(),s=Rn(o.gain,n,Math.min(.8,r*.3),.07*i,r*.35);this.#p(e,e.burbujeo,n,s).connect(o).connect(t);let c=a.createGain();Rn(c.gain,n,Math.min(.6,r*.25),.09*i,r*.3),this.#p(e,e.siseo,n,s).connect(c).connect(t)}destruir(){this.#t=!1,this.#u(),this.#e?.ctx.close().catch(()=>{}),this.#e=null}};function Un(e,t){let n=Math.min(1,Math.abs(e)/t);return .5+.5*Math.cos(Math.PI*n)}function Wn(e=Ve){let{mitadTramo:t,velocidad:n,velocidadVirada:r,velocidadTrasluchada:i,viento:a}=e,o=-e.distanciaIda,s=-e.distanciaVuelta,c=(s-o)/2,l=2*t,u=Math.PI*c,d=[{longitud:l,punto:e=>[-t+e,o,1,0]},{longitud:u,punto:e=>{let n=e/c;return[t+c*Math.sin(n),o+c-c*Math.cos(n),Math.cos(n),Math.sin(n)]}},{longitud:l,punto:e=>[t-e,s,-1,0]},{longitud:u,punto:e=>{let n=e/c;return[-t-c*Math.sin(n),s-c+c*Math.cos(n),-Math.cos(n),-Math.sin(n)]}}],f=d.reduce((e,t)=>e+t.longitud,0),p=l+u/2,m=2*l+1.5*u,h=u/2+22,g=e=>{let t=Un(e-p,h),a=Un(e-m,h);return n-(n-r)*t-(n-i)*a},_=4096,v=f/_,y=new Float64Array(4097);for(let e=1;e<=_;e++){let t=g((e-1)*v),n=g(e*v);y[e]=y[e-1]+v*2/(t+n)}let b=y[_],x=e=>{let t=(e%f+f)%f;for(let e of d){if(t<=e.longitud)return e.punto(t);t-=e.longitud}return d[0].punto(0)},S=e=>{let t=(e%b+b)%b,n=0,r=_;for(;r-n>1;){let e=n+r>>1;y[e]<=t?n=e:r=e}let i=(t-y[n])/(y[r]-y[n]);return(n+i)*v};return{longitud:f,vuelta:b,estado(e){let t=S(e),[n,r,i,o]=x(t),s=g(t),c=-s*i,l=-a-s*o,u=Math.hypot(c,l),d=-c/u,f=-l/u,p=d*i+f*o,m=d*-o+f*i;return{x:n,z:r,rumboX:i,rumboZ:o,velocidad:s,vientoAparente:Math.atan2(m,p),fuerzaViento:u}}}}var Gn=4.7,Kn=.35,qn=6.78,Jn=p.degToRad(3),Yn=.85,Xn=2.35,Zn=8,Qn=12,Q=e=>.3+.1*e*e,$n=e=>.84*Math.sin(Math.PI*(.2+.8*e))**.65,er=e=>-.2*Math.max(Math.sin(Math.PI*(.08+.92*e)),0)**.6+.2*e**6;function tr(){let e=[],t=[];for(let t=0;t<=22;t++){let n=t/22,r=-4.7/2+Gn*n,i=Math.max($n(n),.002),a=er(n),o=Q(n);for(let t=0;t<17;t++){let n=t<8?-1:1,s=Math.abs(t-8)/8*Math.PI/2;e.push(r,a+(o-a)*(1-Math.cos(s))**1.1,n*i*Math.sin(s)**.75)}}for(let e=0;e<22;e++)for(let n=0;n<16;n++){let r=e*17+n,i=r+17;t.push(r,r+1,i,r+1,i+1,i)}let n=e.length/3;for(let t=0;t<=22;t++){let n=t/22;e.push(-4.7/2+Gn*n,Q(n)-.01,0)}for(let e=0;e<22;e++){let r=e*17,i=e*17+17-1;t.push(n+e,r+17,r,n+e,n+e+1,r+17),t.push(n+e,i,i+17,n+e,i+17,n+e+1)}for(let e=0;e<16;e++)t.push(n,e+1,e);let i=new T;return i.setAttribute(`position`,new r(e,3)),i.setIndex(t),i.computeVertexNormals(),i}function nr(){return new s(1,1,Zn,Qn)}var rr=new L,ir=new L,$=new L,ar=new L,or=new L(0,1,0);function sr(e,t){let n=e.getAttribute(`position`);for(let e=0;e<=Qn;e++){let r=e/Qn;rr.lerpVectors(t.gratilAbajo,t.gratilArriba,r),ir.lerpVectors(t.balumaAbajo,t.balumaArriba,r),$.subVectors(ir,rr);let i=$.length();$.multiplyScalar(1+t.alunamiento*Math.sin(Math.PI*r)/Math.max(i,.2)),$.applyAxisAngle(or,t.lado*t.torsion*r),ar.set($.z,0,-$.x).multiplyScalar(t.lado).normalize();let a=(.1+.02*r)*t.bolsa;for(let t=0;t<=Zn;t++){let r=t/Zn,o=4*r*(1-r)*(1+.35*(1-2*r)),s=(Qn-e)*9+t;n.setXYZ(s,rr.x+$.x*r+ar.x*o*a*i,rr.y+$.y*r,rr.z+$.z*r+ar.z*o*a*i)}}n.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingSphere()}function cr(){let t=document.createElement(`canvas`);t.width=256,t.height=512;let n=t.getContext(`2d`);n&&(n.fillStyle=`#f4f1ea`,n.fillRect(0,0,t.width,t.height),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#1d3f7a`,n.font=`italic 700 74px system-ui, sans-serif`,n.fillText(`470`,92,150),n.fillStyle=`#b3261e`,n.font=`700 46px system-ui, sans-serif`,n.fillText(`ESP 21`,100,262));let r=new E(t);return r.colorSpace=e,r.anisotropy=4,r}function lr(e,t,r){let i=new n,a=new oe(.075,.72,3,6);for(let t of[-1,1]){let n=new V(a,e);n.position.set(0,.44,t*.09),i.add(n);let r=new V(new oe(.05,.5,3,6),e);r.position.set(.04,1.16,t*.21),r.rotation.x=t*.12,i.add(r)}let o=new V(new oe(.16,.38,3,8),t);o.position.y=1.12,o.scale.set(.85,1,1.15);let s=new V(new ae(.1,10,8),r);return s.position.y=1.55,i.add(o,s),i}function ur(e,t,n,r){let i=n*r;return e+p.clamp(t-e,-i,i)}function dr(e,t,r){let{escena:i,conAtmosfera:o,registro:s}=e,c=Wn(),l=o(new _({color:K(.93,.93,.91),roughness:.32,clearcoat:.6,clearcoatRoughness:.2,side:2}),`casco`),u=o(new a({color:K(.62,.64,.66),metalness:.8,roughness:.4}),`aparejo`),d=(e,t)=>o(e,t,{fragment:e=>e.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          vec3 normalMundo = inverseTransformDirection(normal, viewMatrix);
          totalEmissiveRadiance += uSolColor * diffuseColor.rgb * 0.22 * max(-dot(normalMundo, uSolDir), 0.0);`)}),f=s.registrar(cr()),m=d(new a({color:16777215,map:f,roughness:.72,side:2}),`mayor`),h=d(new a({color:K(.96,.95,.92),roughness:.72,side:2}),`foque`),g=o(new a({color:K(.06,.07,.09),roughness:.6}),`traje`),v=o(new a({color:K(.86,.16,.08),roughness:.7}),`chaleco`),y=o(new a({color:K(.72,.5,.38),roughness:.6}),`piel`),b=new n;b.rotation.order=`YXZ`,i.add(b),b.add(new V(tr(),l));let x=new V(new w(.03,.04,qn,6),u);x.position.set(Kn-Math.sin(Jn)*qn/2,Q(.6)+qn/2,0),x.rotation.z=Jn,b.add(x);let S=new n;S.position.set(Kn,Q(.6)+Yn,0);let C=new V(new w(.028,.028,Xn,6).rotateZ(Math.PI/2),u);C.position.x=-2.35/2,S.add(C),b.add(S);let ee=nr(),T=nr(),E=new V(ee,m),D=new V(T,h);E.frustumCulled=D.frustumCulled=!1,b.add(E,D);let O=()=>{let e=new n,t=lr(g,v,y);return e.add(t),b.add(e),{cuerpo:e,figura:t}},k=O(),A=O();A.figura.children.filter(e=>e.position.y<.6).forEach(e=>{e.position.set(.4,.8,e.position.z),e.rotation.z=-Math.PI/2}),A.figura.position.y=-.85;let j={botavara:.5,foque:.4,banda:1,trapecio:1,escora:0,iniciado:!1},M={gratilAbajo:new L,gratilArriba:new L,balumaAbajo:new L,balumaArriba:new L,alunamiento:.28,lado:1,bolsa:1,torsion:p.degToRad(14)},N={gratilAbajo:new L(2.22,Q(.97)+.05,0),gratilArriba:new L(.47,Q(.6)+4.55,0),balumaAbajo:new L,balumaArriba:new L(.47,Q(.6)+4.55,0),alunamiento:0,lado:1,bolsa:1,torsion:p.degToRad(8)},te=new L(Kn,Q(.6),0);function P(e,n){let i=c.estado(e),a=i.vientoAparente,o=Math.abs(a),s=a>=0?1:-1,l=p.clamp((p.radToDeg(o)-20)*.55+4,4,86),u=-s*p.degToRad(l),d=-s*p.degToRad(Math.min(l*.75,32)),f=1-p.smoothstep(p.radToDeg(o),12,26),m=p.smoothstep(p.radToDeg(o),38,50)*(1-p.smoothstep(p.radToDeg(o),115,135))*p.smoothstep(i.velocidad,2.6,3.6);j.iniciado||Object.assign(j,{botavara:u,foque:d,banda:s,trapecio:m,iniciado:!0}),j.botavara=ur(j.botavara,u,o>2.6?2.6:.9,n),j.foque=ur(j.foque,d,1.2,n),j.banda=ur(j.banda,s,1.3,n),j.trapecio=ur(j.trapecio,m,.9,n);let h=-s*p.degToRad(7)*Math.sin(o)*(i.velocidad/4.3)*(1.2-.4*j.trapecio);j.escora=ur(j.escora,h,.12,n);let g=-i.z-14,_=(t,n)=>ht(i.x+t,g-n,e,r),v=_(0,0),y=_(i.rumboX*1.8,i.rumboZ*1.8),x=_(-i.rumboX*1.8,-i.rumboZ*1.8),C=_(i.rumboZ*.7,-i.rumboX*.7),w=_(-i.rumboZ*.7,i.rumboX*.7);b.position.set(i.x,nt+v*.8+(y+x)*.1,i.z),b.rotation.set(j.escora-Math.atan2(w-C,1.4)*.6,Math.atan2(-i.rumboZ,i.rumboX),Math.atan2(y-x,3.6)*.7),S.rotation.y=j.botavara;let E=j.botavara>=0?-1:1;M.gratilAbajo.copy(te).setY(te.y+Yn+.02),M.gratilArriba.set(Kn-Math.sin(Jn)*6.2,te.y+6.55,0),M.balumaAbajo.set(Kn-Math.cos(j.botavara)*Xn,M.gratilAbajo.y+.03,-Math.sin(j.botavara)*Xn),M.balumaArriba.copy(M.gratilArriba).add(new L(-.1,0,0)),M.lado=E,M.bolsa=p.lerp(1,.25*Math.sin(e*17)*Math.sin(e*5.3),f),sr(ee,M);let D=j.foque>=0?-1:1;N.balumaAbajo.set(N.gratilAbajo.x-Math.cos(j.foque)*1.75,Q(.6)+.32,-Math.sin(j.foque)*1.75),N.lado=D,N.bolsa=p.lerp(1,.3*Math.sin(e*19+1)*Math.sin(e*6.1),f),sr(T,N);let O=j.banda;k.cuerpo.position.set(.15,Q(.5),O*.72*Math.min(1,Math.abs(O)*1.4)),k.cuerpo.rotation.set(O*p.lerp(.15,1.42,j.trapecio),0,0),A.cuerpo.position.set(-1.15,Q(.25)+.05,O*.74*Math.min(1,Math.abs(O)*1.4)),A.cuerpo.rotation.set(O*p.lerp(.2,.75,j.trapecio),0,0);let P=t.uEstela.value,F={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let t=0;t<24;t++){let n=t*.55,r=t===0?i:c.estado(e-n),a=P[t].set(r.x-r.rumboX*2.2,r.z-r.rumboZ*2.2,n);F.x0=Math.min(F.x0,a.x),F.x1=Math.max(F.x1,a.x),F.z0=Math.min(F.z0,a.y),F.z1=Math.max(F.z1,a.y)}t.uVelero.value.set(i.x,i.z,i.velocidad,1);let ne=4.4275*Ve.velocidad+2;t.uZonaEstela.value.set((F.x0+F.x1)/2,(F.z0+F.z1)/2,Math.hypot(F.x1-F.x0,F.z1-F.z0)/2+ne)}return{barco:b,actualizar:P}}function fr(e,t){let n=[];e.traverse(e=>{e.layers.test(t.layers)&&n.push(e)});let r=new g;return r.traverse=e=>n.forEach(e),r.traverseVisible=()=>{},r}async function pr(e){let t=We(new URLSearchParams(location.search)),n=matchMedia(`(pointer: coarse)`).matches,r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=C(`boton-sonido`,HTMLButtonElement),a=C(`boton-pantalla`,HTMLButtonElement),o=new de,s=new An,c=new re,{escuchar:l}=c,u=new Hn(t.olas),d=Bt(),f=[],m,h=!1,_=()=>{if(!h){h=!0,m?.setAnimationLoop(null),c.quitarTodas();for(let e of f.splice(0))e();u.destruir(),s.liberar(),jn(o),m&&(m.dispose(),m.domElement.remove())}};try{ce(a,l),l(i,`click`,()=>{let e=u.alternar();i.classList.toggle(`silenciado`,!e),i.setAttribute(`aria-pressed`,String(e))}),l(document,`visibilitychange`,()=>u.ocultar(document.hidden));let c=Math.min(window.devicePixelRatio||1,n?1.75:2),v=await d(`renderizador`,()=>{let t;try{t=new S({antialias:!1,stencil:!1,powerPreference:`high-performance`})}catch(e){throw new ue(`Esta animación necesita un navegador con WebGL 2.`,{cause:e})}m=t,t.setPixelRatio(c),t.toneMapping=4,t.toneMappingExposure=Be,t.shadowMap.enabled=!0,t.shadowMap.type=2;let n=t.domElement;return n.setAttribute(`role`,`img`),n.setAttribute(`aria-label`,`Un columpio con la palabra madialeva se mece sobre una playa a mediodía. Las olas rompen en la orilla y un velero 470 navega frente a un islote.`),e.appendChild(n),t}),y=new se(50,1,.2,400);y.rotation.order=`YXZ`;let b=new se(50,1,100,6e4);b.layers.set(1);let x={escena:o,esMovil:n,lejano:e=>(e.layers.set(1),e),registro:s},{cielo:C,contexto:w}=await d(`cielo`,()=>{let e=Ot(x,v),{uniformesAtmosfera:n,conAtmosfera:r}=xt(e);return{cielo:e,contexto:{...x,conAtmosfera:r,tiempoEscena:{value:t.inicio},uniformesAtmosfera:n}}}),{tiempoEscena:ee}=w,{direccionSol:T,luzSol:E,luzSolLejos:D,luzRelleno:k}=C;l(v.domElement,`webglcontextrestored`,()=>C.regenerar());let A=await d(`playa`,()=>mn(w,t.olas));await d(`nubes`,()=>$t(w,A.uniformes.uEspuma.value));let{marco:j,asiento:M,enganches:N,crearGeometriaCuerda:te}=await d(`columpio`,()=>Rt(w,k)),{composer:P,bloom:F,acabado:ne}=await d(`posprocesado`,()=>kn(w,v,y,b));await d(`islote`,()=>{Ct(D,Xt(w),T),D.shadow.needsUpdate=!0});let re=await d(`velero`,()=>dr(w,A.uniformes,t.olas)),I={pivote:new L,omega:1},ae={cabeceo:0,guinada:0};function oe(){let t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight,r=Nt(t,n,Math.abs(N[1].base.x));ae.cabeceo=r.cabeceo,ae.guinada=r.guinada,j.position.set(0,0,0),j.rotation.y=r.guinada;for(let e of[y,b])e.fov=r.fovVertical,e.aspect=r.aspecto,e.updateProjectionMatrix();I.pivote.copy(r.pivote),I.omega=r.omega,j.updateMatrixWorld(!0),k.target.position.copy(r.reposo),j.localToWorld(k.target.position),N.forEach((e,t)=>{let n=Mt((t===0?-1:1)*r.xEntrada,1.02,r.tanH,r.tanV,r.cabeceo),i=n.multiplyScalar(r.reposo.z/n.z),a=e.base.clone().add(new L(0,Ae,0)).add(r.reposo),o=(I.pivote.y-a.y)/(i.y-a.y);e.anclaje.copy(a).addScaledVector(i.clone().sub(a),o);let s=e.anclaje.clone().sub(a).normalize();e.lazo.quaternion.setFromUnitVectors(g.DEFAULT_UP,s),e.local.copy(e.base).add(new L(0,Ae,0)).addScaledVector(s,je),e.longitud=e.anclaje.distanceTo(e.local.clone().add(r.reposo)),e.cuerda.geometry.dispose(),e.cuerda.geometry=te(e.longitud)}),v.setPixelRatio(c),v.setSize(t,n,!1),P.setPixelRatio(c),P.setSize(t,n),ne.uniforms.uResolucion.value.set(t*c,n*c)}let R={x:0,y:0,objetivoX:0,objetivoY:0};if(await d(`encuadre`,()=>{oe();let e=Vt(oe);l(window,`resize`,e.programar),f.push(e.cancelar),!n&&!r&&l(window,`pointermove`,e=>{let t=e;R.objetivoX=t.clientX/window.innerWidth*2-1,R.objetivoY=t.clientY/window.innerHeight*2-1})}),await d(`compilacion`,async()=>{re.actualizar(ee.value,0),v.setRenderTarget(P.readBuffer);let e=[v.compileAsync(fr(o,y),y,o),v.compileAsync(fr(o,b),b,o)];v.setRenderTarget(null),await Promise.all(e)}),h)return{destruir:_};let le=new O,de=0,z=t.inicio,fe=r?Ee*.25:Ee,B=+!r,pe=new L,me=new L,he=new L,V=new L(0,-1,0),H=0,U={esperaHasta:1/0,anterior:-1,intervalos:[],lentas:0,minimo:n?.9:.7};function W(){let e=performance.now(),t=e-U.anterior;if(U.anterior=e,document.hidden||e<U.esperaHasta||t>250)return;U.intervalos.push(t);let n=U.intervalos;if(n.length<30||n.reduce((e,t)=>e+t,0)<750)return;let r=n.sort((e,t)=>e-t)[n.length>>1];n.length=0,U.lentas=r>20?U.lentas+1:0,U.lentas<2||(U.lentas=0,c>U.minimo?(c=Math.max(U.minimo,c*.85),oe(),U.esperaHasta=e+1e3):r>26&&F.enabled&&(F.enabled=!1))}function G(){let e=le.getElapsedTime(),n=p.clamp(e-de,0,.1);de=e;let r=n*t.velocidad;z+=r;let i=z;W();let a=1-Math.exp(-n*1.8);R.x+=(R.objetivoX-R.x)*a,R.y+=(R.objetivoY-R.y)*a;let o=.012*Math.sin(i*.23)*B+.16*R.x;y.position.set(o*Math.cos(ae.guinada),.008*Math.sin(i*.31+1)*B-.06*R.y,-o*Math.sin(ae.guinada)),y.rotation.set(ae.cabeceo+.0012*Math.sin(i*.27)*B,ae.guinada+.0015*Math.sin(i*.19)*B,0),b.position.copy(y.position),b.quaternion.copy(y.quaternion);let s=fe*Math.sin(I.omega*i-Math.PI/2);pe.set(0,-Math.cos(s),Math.sin(s)).multiplyScalar(Te).add(I.pivote),M.position.copy(pe),M.rotation.set(-s,.02*Math.sin(i*.61+1.3)*B,.008*Math.sin(i*1.13)*B,`XYZ`),M.updateMatrix();for(let e of N){me.copy(e.local).applyMatrix4(M.matrix),he.copy(me).sub(e.anclaje);let t=he.length();e.cuerda.position.copy(e.anclaje),e.cuerda.quaternion.setFromUnitVectors(V,he.divideScalar(t)),e.cuerda.scale.set(1,t/e.longitud,1)}j.updateMatrixWorld(!0),M.getWorldPosition(E.target.position),E.position.copy(E.target.position).addScaledVector(T,20),ee.value=i,re.actualizar(i,r),u.actualizar(i,t.velocidad),ne.uniforms.uTiempo.value=e,P.render(),H+=1,H===1&&(ie(),U.esperaHasta=performance.now()+4e3)}return v.setAnimationLoop(G),{destruir:_}}catch(e){throw _(),e}}export{pr as iniciar};