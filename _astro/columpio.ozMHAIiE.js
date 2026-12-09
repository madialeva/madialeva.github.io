import{$ as e,A as t,B as n,C as r,F as i,G as a,H as o,I as s,J as c,K as l,L as u,M as d,N as f,O as p,P as m,R as h,T as g,V as _,W as v,X as y,Y as b,_ as x,at as S,b as C,c as w,ct as T,d as E,f as D,g as O,i as k,it as A,j,k as M,l as ee,lt as te,m as N,n as P,nt as F,ot as I,p as L,r as R,s as ne,st as re,t as ie,tt as z,u as ae,ut as B,v as V,y as H,z as U}from"./three.module.hhqKoqkA.js";var W=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let e=0;e<256;e++)W[256+e]=W[e];function oe(e){return e*e*e*(e*(e*6-15)+10)}function G(e,t,n){return t+e*(n-t)}function K(e,t,n,r){let i=e&15,a=i<8?t:n,o=i<4?n:i==12||i==14?t:r;return(i&1?-a:a)+(i&2?-o:o)}var se=new class{noise(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=r&255,s=i&255,c=a&255;e-=r,t-=i,n-=a;let l=e-1,u=t-1,d=n-1,f=oe(e),p=oe(t),m=oe(n),h=W[o]+s,g=W[h]+c,_=W[h+1]+c,v=W[o+1]+s,y=W[v]+c,b=W[v+1]+c;return G(m,G(p,G(f,K(W[g],e,t,n),K(W[y],l,t,n)),G(f,K(W[_],e,u,n),K(W[b],l,u,n))),G(p,G(f,K(W[g+1],e,t,d),K(W[y+1],l,t,d)),G(f,K(W[_+1],e,u,d),K(W[b+1],l,u,d))))}};function q(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ce(e,t,n){return se.noise(e,t,n)}function J(e,t,n,r=4){let i=0,a=.5,o=1;for(let s=0;s<r;s++)i+=a*se.noise(e*o+.31,t*o+.17,n*o+.73),o*=2.03,a*=.5;return i}function Y(e,t,n,r=3){let i=0,a=.5,o=1;for(let s=0;s<r;s++){let r=1-Math.abs(se.noise(e*o+.31,t*o+.17,n*o+.73));i+=a*r*r,o*=2.1,a*=.5}return i}function X(e,t,n){return new w().setRGB(e,t,n,l)}function le(e,t){return Array.from({length:e+1},(n,r)=>(r/e)**t)}var Z=new Float64Array(5);function ue(e,t,n,r=5){let i=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,1442695041)|0;for(let e=0;e<r;e++)i=Math.imul(i^i>>>15,2246822519),i=Math.imul(i^i>>>13,3266489917),i^=i>>>16,Z[e]=(i>>>0)/4294967296;return Z}function Q(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=1/0,o=0,s=0,c=0,l=0;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){ue(r+d,i+u,n,2);let f=e-(r+d+.1+.8*Z[0]),p=t-(i+u+.1+.8*Z[1]),m=f*f+p*p;m<a&&(a=m,o=r+d,s=i+u,c=f,l=p)}return ue(o,s,n,5),Z[2]+(Z[3]-.5)*.5*c+(Z[4]-.5)*.35*l}var de=`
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
`,fe=`
  vec3 azar33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx) * 2.0 - 1.0;
  }
  float ruidoG(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(mix(dot(azar33(i), f), dot(azar33(i + vec3(1.0, 0.0, 0.0)), f - vec3(1.0, 0.0, 0.0)), u.x),
                   mix(dot(azar33(i + vec3(0.0, 1.0, 0.0)), f - vec3(0.0, 1.0, 0.0)), dot(azar33(i + vec3(1.0, 1.0, 0.0)), f - vec3(1.0, 1.0, 0.0)), u.x), u.y),
               mix(mix(dot(azar33(i + vec3(0.0, 0.0, 1.0)), f - vec3(0.0, 0.0, 1.0)), dot(azar33(i + vec3(1.0, 0.0, 1.0)), f - vec3(1.0, 0.0, 1.0)), u.x),
                   mix(dot(azar33(i + vec3(0.0, 1.0, 1.0)), f - vec3(0.0, 1.0, 1.0)), dot(azar33(i + vec3(1.0, 1.0, 1.0)), f - vec3(1.0, 1.0, 1.0)), u.x), u.y), u.z);
  }
`,pe=-1.6,me=-700,he=2.3,ge=.17,_e=.021,ve=7.5,ye=t.degToRad(30),be=1.1,xe=9.81,Se={elevacion:2.6,azimut:-66},Ce=4e4,we={x:-7,y:3.5},Te=2600,Ee=5.5,De=[-1926,1943],Oe=.045,ke=.1,Ae=`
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
`;function je(e){let{direccionSol:t,colorSol:n,cuboCalima:r}=e,i=e.luzSol.intensity,a={uSolDir:{value:t},uSolColor:{value:n.clone().multiplyScalar(i)},uCieloCalima:{value:r.texture},uNiebla:{value:new I(.03,.022,6e-5,me)},uColorBruma:{value:X(.93,.8,.76)}};return{uniformesAtmosfera:a,conAtmosfera:(e,t,n={})=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,a,n.uniformes);let t=`varying vec3 vPosAtm;
`+(n.declaracionesVertex??``)+e.vertexShader.replace(`#include <fog_vertex>`,`#include <fog_vertex>
          vec4 posAtm = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            posAtm = instanceMatrix * posAtm;
          #endif
          vPosAtm = (modelMatrix * posAtm).xyz;
          ${n.vertex??``}`);n.beginVertex&&(t=t.replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${n.beginVertex}`)),e.vertexShader=t;let r=`varying vec3 vPosAtm;
`+Ae+de+(n.declaracionesFragment??``)+e.fragmentShader;r=r.replace(`#include <fog_fragment>`,`#include <fog_fragment>
        gl_FragColor.rgb = atmosfera(gl_FragColor.rgb, vPosAtm, 1.0);`),e.fragmentShader=n.fragment?n.fragment(r):r},e.customProgramCacheKey=()=>t,e)}}var Me=class e extends d{constructor(){let t=e.SkyShader,n=new b({name:t.name,uniforms:F.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new ie(1,1,1),n),this.isSky=!0}};Me.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new S},up:{value:new S(0,1,0)}},vertexShader:`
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

		}`};function Ne(e,t,n){let r=t.getCenter(new S);e.target.position.copy(r),e.position.copy(r).addScaledVector(n,6e3);let i=e.shadow.camera;i.position.copy(e.position),i.lookAt(r),i.updateMatrixWorld();let a=new S(1/0,1/0,1/0),o=a.clone().negate(),s=new S;for(let e=0;e<8;e++)s.set(e&1?t.max.x:t.min.x,e&2?t.max.y:t.min.y,e&4?t.max.z:t.min.z),s.applyMatrix4(i.matrixWorldInverse),a.min(s),o.max(s);Object.assign(i,{left:a.x,right:o.x,bottom:a.y,top:o.y,near:-o.z-50,far:-a.z+50}),i.updateProjectionMatrix()}function Pe(t,n){let{escena:r,esMovil:i,lejano:a,registro:o}=t,{MathUtils:s}=B,l=s.degToRad(Se.azimut),u=s.degToRad(Se.elevacion),d=new S(-Math.sin(l)*Math.cos(u),Math.sin(u),-Math.cos(l)*Math.cos(u));function f(e,t){let n=e.material.uniforms;return n.turbidity.value=8.5,n.rayleigh.value=3.1,n.mieCoefficient.value=.0055,n.mieDirectionalG.value=.86,n.sunPosition.value.copy(d),e.scale.setScalar(t),e.frustumCulled=!1,e}r.add(a(f(new Me,1e3)));let p=new Me;p.material.fragmentShader=p.material.fragmentShader.replace(`L0 += ( vSunE * 19000.0 * Fex ) * sundisk;`,``),o.registrar(p.geometry),o.registrar(p.material);let m=new c;m.add(f(p,10));let g=new h(n);r.environment=o.registrar(g.fromScene(m,0,.1,100)).texture,r.environmentIntensity=.75,g.dispose();let _=o.registrar(new re(64,{type:C}));new E(.1,100,_).update(n,m);let v=X(1,.76,.52),y=new N(v,4.2);y.castShadow=!0,y.shadow.mapSize.setScalar(i?1024:2048),Object.assign(y.shadow.camera,{left:-1.8,right:1.8,top:1.8,bottom:-1.8,near:1,far:40}),y.shadow.camera.updateProjectionMatrix(),y.shadow.bias=-5e-4,y.shadow.normalBias=.012,r.add(y,y.target);let b=a(new N(v,y.intensity));return b.position.copy(d).multiplyScalar(1e3),b.castShadow=!0,b.shadow.mapSize.setScalar(2048),b.shadow.autoUpdate=!1,b.shadow.needsUpdate=!0,b.shadow.camera.layers.set(1),b.shadow.bias=-3e-4,b.shadow.normalBias=2.5,r.add(b,b.target),{direccionSol:d,colorSol:v,cuboCalima:_,luzSol:y,luzSolLejos:b,luzRelleno:new e(X(1,.86,.74),190,0,s.degToRad(17),.6,2)}}function Fe(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new R,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ie(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ie(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function Ie(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new P(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Le=new S(1,0,0);function Re(e,t,n,r,i){let a=new S(e*n,t*r,-1);return a.applyAxisAngle(Le,i),a}function ze(e,t,n,r){let{MathUtils:i}=B,a=e/t,o=i.smoothstep(a,.55,1.5),s=i.lerp(60,42,o),c=i.degToRad(i.lerp(-15,-11,o)),l=i.degToRad(i.lerp(4,0,o)),u=Math.tan(i.degToRad(s/2)),d=u*a,f=i.lerp(-.66,-.78,o),p=-c-Math.atan(f*u),m=n-pe/Math.tan(p),h=i.lerp(.8,.6,o),g=ve*Math.sin(ye)+he/2/(d*h),_=Re(0,-.08,d,u,c).normalize().multiplyScalar(g),v=new S(0,_.y+ve,_.z),y=ve+.15,b=Math.sqrt(xe/y)/(1+ye**2/16)/be,x=r/(g*d);return{aspecto:a,t:o,fovVertical:s,cabeceo:c,guinada:l,tanV:u,tanH:d,posicionZ:m,distancia:g,reposo:_,pivote:v,omega:b,xEntrada:Math.min(1.02,i.lerp(1.02,x*1.5,o))}}function Be(e,t,n=1/0){let r=-1/0;for(let i=0;i<t.length;i+=2){let a=(i+2)%t.length,o=t[i],s=t[i+1],c=t[a],l=t[a+1];if((o-e)*(c-e)>0||o===c)continue;let u=s+(l-s)*(e-o)/(c-o);u>r&&u<n&&(r=u)}return r}var Ve={texto:`madialeva`,em:1e3,caja:{minX:-2104,maxX:2103,minY:-6,maxY:713},piezas:[{exterior:[-80,555,-65,560,-52,567,-39,577,-29,589,-22,603,-17,617,-16,633,-17,649,-22,664,-29,677,-39,690,-52,700,-65,707,-80,712,-96,713,-112,712,-126,707,-140,700,-152,690,-162,677,-169,664,-174,649,-175,633,-174,617,-169,603,-162,589,-152,577,-140,567,-126,560,-112,555,-96,554],agujeros:[]},{exterior:[516,141,507,125,498,111,487,100,481,95,475,92,469,89,463,87,456,85,449,85,439,86,431,88,424,91,418,96,414,102,411,109,409,118,408,128,409,145,484,500,340,500,329,447,329,454,328,465,324,475,318,483,309,491,298,497,284,502,267,504,248,505,228,504,209,501,190,497,173,491,156,483,139,473,123,462,109,449,94,434,81,419,69,403,57,386,47,368,37,350,28,330,21,311,14,290,8,270,3,250,-2,231,-5,212,-7,192,-9,174,-9,147,-10,144,-20,129,-32,116,-45,105,-58,97,-72,93,-86,91,-96,92,-105,93,-112,96,-117,100,-122,104,-125,111,-126,119,-127,128,-126,145,-51,500,-195,500,-263,179,-270,160,-277,143,-286,128,-295,115,-306,105,-318,97,-330,93,-344,91,-354,92,-363,93,-370,96,-375,100,-380,104,-383,111,-384,119,-385,128,-384,145,-266,700,-414,680,-463,450,-464,465,-468,475,-474,483,-483,491,-494,497,-508,502,-525,504,-544,505,-564,504,-583,501,-602,497,-619,491,-636,483,-653,473,-669,462,-683,449,-698,434,-711,419,-723,403,-735,386,-745,368,-755,350,-764,330,-771,311,-778,290,-784,270,-789,250,-794,231,-797,212,-799,192,-801,174,-801,155,-801,144,-811,125,-820,111,-831,100,-837,95,-843,92,-849,89,-855,87,-862,85,-869,85,-879,86,-887,88,-894,91,-900,96,-904,102,-907,109,-909,118,-910,128,-909,145,-834,500,-978,500,-989,447,-989,454,-990,465,-994,475,-1e3,483,-1009,491,-1020,497,-1034,502,-1051,504,-1070,505,-1090,504,-1109,501,-1128,497,-1145,491,-1162,483,-1179,473,-1195,462,-1209,449,-1224,434,-1237,419,-1249,403,-1261,386,-1271,368,-1281,350,-1290,330,-1297,311,-1304,290,-1310,270,-1315,250,-1320,231,-1323,212,-1325,192,-1327,174,-1327,150,-1332,140,-1341,125,-1350,113,-1360,103,-1371,96,-1384,92,-1398,91,-1408,92,-1417,94,-1424,97,-1429,102,-1433,108,-1436,115,-1437,124,-1438,133,-1436,153,-1431,180,-1405,287,-1397,327,-1392,360,-1390,376,-1390,391,-1390,405,-1392,418,-1394,430,-1397,441,-1402,451,-1407,460,-1413,469,-1420,476,-1428,483,-1436,488,-1445,493,-1455,497,-1466,500,-1477,502,-1489,504,-1501,504,-1522,503,-1541,499,-1560,492,-1578,483,-1595,471,-1611,456,-1626,439,-1640,419,-1645,439,-1652,457,-1656,464,-1662,471,-1667,478,-1673,484,-1680,489,-1687,493,-1695,497,-1704,500,-1722,504,-1743,505,-1760,504,-1777,501,-1793,497,-1809,491,-1824,483,-1838,473,-1852,461,-1865,448,-1854,500,-1998,500,-2104,0,-1960,0,-1892,321,-1885,341,-1878,359,-1869,375,-1859,389,-1849,400,-1837,408,-1831,410,-1825,412,-1818,414,-1811,414,-1804,413,-1798,411,-1793,408,-1788,403,-1785,397,-1783,389,-1781,380,-1781,370,-1782,357,-1857,0,-1713,0,-1645,321,-1638,341,-1631,358,-1622,374,-1613,388,-1603,399,-1591,407,-1586,409,-1580,411,-1573,413,-1567,413,-1559,412,-1551,410,-1545,406,-1540,400,-1536,393,-1533,384,-1532,374,-1531,362,-1533,338,-1538,307,-1553,238,-1560,206,-1571,155,-1575,129,-1576,107,-1576,95,-1574,84,-1572,73,-1569,63,-1565,53,-1560,44,-1554,35,-1547,27,-1540,19,-1531,12,-1522,7,-1511,2,-1499,-1,-1486,-4,-1473,-5,-1458,-6,-1445,-5,-1432,-4,-1419,-1,-1407,3,-1394,9,-1382,15,-1370,23,-1357,32,-1346,42,-1334,55,-1323,70,-1316,80,-1312,68,-1306,55,-1298,43,-1289,33,-1279,24,-1269,16,-1258,9,-1246,4,-1234,-1,-1221,-4,-1208,-5,-1194,-6,-1182,-6,-1170,-4,-1159,-2,-1148,0,-1138,4,-1128,8,-1119,14,-1109,20,-1092,33,-1076,49,-1060,66,-1045,86,-1041,65,-1038,55,-1035,46,-1031,38,-1026,31,-1021,24,-1014,18,-1008,12,-1001,7,-993,3,-985,0,-976,-3,-967,-5,-947,-6,-933,-5,-920,-4,-906,-1,-892,4,-878,9,-865,16,-851,23,-837,33,-824,43,-811,56,-799,71,-791,83,-786,68,-780,55,-772,43,-763,33,-753,24,-743,16,-732,9,-720,4,-708,-1,-695,-4,-682,-5,-668,-6,-656,-6,-644,-4,-633,-2,-622,1,-612,4,-602,9,-592,14,-582,20,-565,34,-549,50,-534,67,-520,86,-516,66,-509,49,-505,41,-500,34,-495,28,-488,22,-482,17,-475,12,-467,9,-459,6,-442,1,-422,0,-405,1,-388,3,-372,6,-357,11,-342,17,-328,25,-315,34,-302,45,-289,57,-278,70,-269,82,-267,73,-264,62,-259,51,-254,41,-248,32,-241,24,-234,17,-226,11,-217,6,-207,2,-197,-2,-187,-4,-176,-6,-164,-6,-150,-5,-135,-4,-121,-1,-107,4,-92,9,-78,16,-63,23,-49,33,-35,43,-21,56,-8,71,0,84,6,68,12,55,20,43,29,33,39,24,49,16,60,9,72,4,84,-1,97,-4,110,-5,124,-6,136,-6,148,-4,159,-2,170,0,180,4,190,8,199,14,209,20,226,33,242,49,258,66,273,86,277,65,280,55,283,46,287,38,292,31,297,24,304,18,310,12,317,7,325,3,333,0,342,-3,351,-5,371,-6,385,-5,398,-4,412,-1,426,4,440,9,453,16,467,23,481,33,494,43,507,56,519,71,525,80,526,73,529,62,534,51,539,41,545,32,552,24,559,17,567,11,576,6,586,2,596,-2,606,-4,617,-6,629,-6,643,-5,658,-4,672,-1,686,4,701,9,715,16,730,23,744,33,758,43,772,56,785,71,794,84,800,67,807,54,815,43,825,33,836,23,848,16,860,9,874,4,889,-1,905,-4,922,-5,940,-6,960,-5,980,-3,1e3,1,1019,6,1037,12,1056,20,1073,29,1091,40,1108,53,1124,66,1140,81,1156,98,1172,117,1173,98,1174,84,1177,72,1180,60,1185,50,1190,40,1197,31,1205,24,1213,17,1222,11,1232,6,1243,1,1255,-2,1268,-4,1281,-6,1295,-6,1318,-5,1341,-1,1362,4,1382,12,1402,22,1420,35,1438,49,1454,66,1469,84,1484,104,1497,124,1510,146,1522,171,1522,155,1523,135,1524,116,1527,99,1532,83,1537,68,1543,55,1551,43,1560,33,1570,24,1580,16,1591,9,1603,4,1615,-1,1628,-4,1641,-5,1655,-6,1667,-6,1679,-4,1690,-2,1701,0,1711,4,1721,8,1730,14,1740,20,1757,33,1773,49,1789,66,1804,86,1808,65,1811,55,1814,46,1818,38,1823,31,1828,24,1835,18,1841,12,1848,7,1856,3,1864,0,1873,-3,1882,-5,1902,-6,1916,-5,1929,-4,1943,-1,1957,4,1971,9,1984,16,1998,23,2012,33,2025,43,2038,56,2050,71,2062,88,2073,108,2083,129,2093,153,2103,179,2061,179,2054,159,2047,141,2038,125,2029,111,2018,100,2012,95,2006,92,2e3,89,1994,87,1987,85,1980,85,1970,86,1962,88,1955,91,1949,96,1945,102,1942,109,1940,118,1939,128,1940,145,2015,500,1871,500,1860,447,1860,454,1859,465,1855,475,1849,483,1840,491,1829,497,1815,502,1798,504,1779,505,1759,504,1740,501,1721,497,1704,491,1687,483,1670,473,1654,462,1640,449,1625,434,1612,419,1600,403,1588,386,1576,364,1578,387,1580,410,1580,433,1579,451,1576,468,1572,482,1565,496,1561,501,1556,506,1551,510,1546,514,1539,517,1532,518,1525,520,1517,520,1502,519,1490,516,1479,512,1471,505,1464,497,1459,488,1456,477,1455,466,1456,457,1457,448,1460,439,1465,431,1470,424,1476,419,1483,416,1491,415,1500,416,1510,418,1519,421,1521,423,1523,425,1522,395,1517,362,1510,326,1499,287,1486,248,1471,213,1454,179,1436,149,1426,135,1415,124,1405,114,1394,106,1384,99,1373,95,1361,92,1350,91,1342,92,1335,93,1329,96,1325,99,1321,104,1318,110,1317,116,1316,124,1317,139,1321,160,1393,500,1249,500,1181,179,1158,155,1137,135,1116,117,1097,103,1087,97,1076,92,1065,88,1054,84,1042,82,1030,80,1017,78,1004,78,986,79,971,82,959,88,954,91,949,96,945,100,942,106,939,113,936,121,933,139,932,162,934,202,964,206,992,212,1020,222,1047,235,1060,242,1072,250,1084,258,1095,268,1105,277,1115,288,1124,299,1132,310,1140,322,1146,334,1152,347,1156,359,1160,372,1162,386,1164,399,1164,413,1164,425,1162,436,1160,446,1157,455,1153,464,1149,472,1143,479,1137,485,1129,491,1121,496,1112,500,1102,503,1091,506,1080,508,1054,509,1031,508,1009,505,988,500,968,494,949,485,932,475,915,463,899,449,884,433,871,417,858,400,847,382,836,364,827,345,818,325,811,305,799,264,791,226,786,188,784,170,784,147,783,144,773,129,761,116,748,105,735,97,721,93,707,91,697,92,688,93,681,96,676,100,671,104,668,111,667,119,666,128,667,145,785,700,637,680,530,179,523,159],agujeros:[[951,289,962,326,975,360,992,393,1e3,408,1009,421,1018,431,1026,440,1035,447,1044,452,1053,455,1062,456,1068,455,1073,453,1077,450,1081,446,1083,440,1085,433,1087,425,1087,415,1086,395,1082,375,1075,356,1067,337,1055,319,1043,303,1028,289,1013,276,996,265,978,258,960,252,942,250],[1710,92,1701,95,1692,99,1685,105,1681,109,1678,114,1674,128,1671,146,1670,169,1671,195,1675,223,1680,253,1688,285,1698,316,1710,345,1723,372,1738,397,1746,407,1755,417,1763,425,1772,431,1781,436,1791,440,1800,442,1810,443,1820,442,1828,440,1835,436,1841,431,1845,424,1849,418,1850,411,1851,405,1803,179,1798,160,1790,142,1781,127,1770,115,1757,104,1745,97,1732,92,1720,91],[179,92,170,95,161,99,154,105,150,109,147,114,143,128,140,146,139,169,140,195,144,223,149,253,157,285,167,316,179,345,192,372,207,397,215,407,224,417,232,425,241,431,250,436,260,440,269,442,279,443,289,442,297,440,304,436,310,431,314,424,318,418,319,411,320,405,272,179,267,160,259,142,250,127,239,115,226,104,214,97,201,92,189,91],[-613,92,-622,95,-631,99,-638,105,-642,109,-645,114,-649,128,-652,146,-653,169,-652,195,-648,223,-643,253,-635,285,-625,316,-613,345,-600,372,-585,397,-577,407,-568,417,-560,425,-551,431,-542,436,-532,440,-523,442,-513,443,-505,442,-498,441,-492,438,-487,434,-482,429,-478,423,-475,416,-472,408,-521,179,-521,174,-526,156,-534,139,-543,125,-554,113,-567,103,-579,97,-591,92,-603,91],[-1139,92,-1148,95,-1157,99,-1164,105,-1168,109,-1171,114,-1175,128,-1178,146,-1179,169,-1178,195,-1174,223,-1169,253,-1161,285,-1151,316,-1139,345,-1126,372,-1111,397,-1103,407,-1094,417,-1086,425,-1077,431,-1068,436,-1058,440,-1049,442,-1039,443,-1029,442,-1021,440,-1014,436,-1008,431,-1004,424,-1e3,418,-999,411,-998,405,-1046,179,-1051,160,-1059,142,-1068,127,-1079,115,-1092,104,-1104,97,-1117,92,-1129,91]]}]};function He(e,t){let n=e.getAttribute(`position`).array,r=n.length/3,i=r/3,a=new Float32Array(i*3),o=new Float64Array(r),s=new Map,c=131072;for(let e=0;e<i;e++){let t=e*9,r=n[t+6]-n[t+3],i=n[t+7]-n[t+4],l=n[t+8]-n[t+5],u=n[t]-n[t+3],d=n[t+1]-n[t+4],f=n[t+2]-n[t+5],p=i*f-l*d,m=l*u-r*f,h=r*d-i*u,g=Math.sqrt(p*p+m*m+h*h)||1;a[e*3]=p/g,a[e*3+1]=m/g,a[e*3+2]=h/g;for(let r=0;r<3;r++){let i=t+r*3,a=Math.round(n[i]*10)+65536+(Math.round(n[i+1]*10)+65536)*c+(Math.round(n[i+2]*10)+65536)*c*c;o[e*3+r]=a;let l=s.get(a);l?l.push(e):s.set(a,[e])}}let l=Math.cos(t),u=new Float32Array(r*3);for(let e=0;e<r;e++){let t=e/3|0,n=a[t*3],r=a[t*3+1],i=a[t*3+2],c=0,d=0,f=0;for(let t of s.get(o[e])??[]){let e=a[t*3],o=a[t*3+1],s=a[t*3+2];n*e+r*o+i*s>l&&(c+=e,d+=o,f+=s)}let p=Math.sqrt(c*c+d*d+f*f)||1;u[e*3]=c/p,u[e*3+1]=d/p,u[e*3+2]=f/p}e.setAttribute(`normal`,new P(u,3))}function Ue(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);if(t){t.fillStyle=`#b39a74`,t.fillRect(0,0,128,128);let e=q(77);for(let n=0;n<260;n++){let n=e()*128,r=120+e()*110;t.strokeStyle=`rgba(${r|0}, ${r*.86|0}, ${r*.64|0}, ${.35+e()*.5})`,t.lineWidth=.5+e()*1.6;for(let e of[-128,0,128])t.beginPath(),t.moveTo(-10,n+e),t.lineTo(138,n+e+46),t.stroke()}}let n=new k(e);return n.colorSpace=l,n.wrapS=n.wrapT=a,n.anisotropy=4,n}function We(e,n){let{escena:r,esMovil:a,conAtmosfera:o,registro:s}=e,c=Ve,l=c.piezas.reduce((e,t)=>t.exterior.length>e.exterior.length?t:e),u=he/(c.caja.maxX-c.caja.minX),f=o(new m({color:16777215,roughness:.5,clearcoat:.55,clearcoatRoughness:.22}),`madera`,{declaracionesVertex:`varying vec3 vPosObjeto;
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
          roughnessFactor = clamp(roughnessFactor + vetaMadera * 0.18, 0.0, 1.0);`)}),p=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new A(e[n],e[n+1]));return t},h=c.piezas.map(e=>{let t=new y(p(e.exterior));return t.holes=e.agujeros.map(e=>new U(p(e))),t}),g=ge/u,_=new x(h,{depth:g-48,bevelEnabled:!0,bevelThickness:24,bevelSize:15,bevelSegments:5,curveSegments:1});_.translate(0,-500,-(g-48)/2),He(_,t.degToRad(40)),_.scale(u,u,u);let v=s.registrar(Ue()),b=o(new m({color:14205856,map:v,bumpMap:v,bumpScale:1.4,roughness:.92,sheen:.6,sheenRoughness:.75,sheenColor:X(1,.86,.66)}),`cuerda`),C=o(new i({color:X(.86,.68,.38),metalness:1,roughness:.32}),`laton`);function w(e,t=_e){let n=t*.52,r=t*.5,i=t*7.5,o=a?9:12,s=Math.max(6,Math.ceil(e/i*o)),c=[],l=new S,u=new S,d=new S,f=new S;for(let a=0;a<3;a++){let o=[],p=[],m=[],h=[];for(let c=0;c<=s;c++){let h=-e*(c/s),g=-h/i*Math.PI*2+a*Math.PI*2/3;l.set(Math.cos(g),0,Math.sin(g));let _=Math.PI*2*r/i;u.set(-Math.sin(g)*_,-1,Math.cos(g)*_).normalize(),d.crossVectors(u,l).normalize();for(let e=0;e<=7;e++){let i=e/7*Math.PI*2;f.copy(l).multiplyScalar(Math.cos(i)).addScaledVector(d,Math.sin(i)),o.push(l.x*r+f.x*n,h+f.y*n,l.z*r+f.z*n),p.push(f.x,f.y,f.z),m.push(-h/(t*9),e/7)}}for(let e=0;e<s;e++)for(let t=0;t<7;t++){let n=e*8+t,r=n+7+1;h.push(n,n+1,r,r,n+1,r+1)}let g=new R;g.setAttribute(`position`,new V(o,3)),g.setAttribute(`normal`,new V(p,3)),g.setAttribute(`uv`,new V(m,2)),g.setIndex(h),c.push(g)}return Fe(c)}let T=new H;r.add(T),n.position.set(0,1.6,6),T.add(n),r.add(n.target);let E=new H;T.add(E);let O=new d(_,f);O.castShadow=O.receiveShadow=!0,E.add(O);let k=c.piezas.find(e=>e!==l&&e.agujeros.length===0);if(k){let e=1/0,t=-1/0,n=1/0;for(let r=0;r<k.exterior.length;r+=2)e=Math.min(e,k.exterior[r]),t=Math.max(t,k.exterior[r]),n=Math.min(n,k.exterior[r+1]);let r=e+(t-e)*.42,i=Be(r-12,l.exterior,n),a=(n-i+60)*u,o=new d(new D(.0045,.0045,a,8),C);o.position.set(r*u,((n+i)/2-500)*u,0),o.rotation.z=.08,E.add(o)}return{marco:T,asiento:E,enganches:De.map(e=>{let t=Be(e,l.exterior),n=new S(e*u,(t-500)*u,0),r=new H;r.position.copy(n);let i=new d(new D(.016,.016,.004,16),C);i.position.y=.002;let a=new d(new D(.0055,.0055,.02,8),C);a.position.y=.012;let o=new d(new z(.019,.0052,8,22),C);o.position.y=.022+.019,o.rotation.y=Math.PI/2,r.add(i,a,o);for(let e of r.children)e.castShadow=!0;E.add(r);let s=new H;s.position.copy(n).add(new S(0,Oe,0));let c=new d(new z(.032,_e*.62,8,26),b);c.position.y=.028;let f=new d(new D(_e*1.25,_e*1.25,.05,12),b);f.position.y=.085,s.add(c,f);for(let e of s.children)e.castShadow=!0;E.add(s);let p=new d(new R,b);return p.castShadow=!0,p.frustumCulled=!1,T.add(p),{base:n,lazo:s,cuerda:p,anclaje:new S,local:new S,longitud:1}}),crearGeometriaCuerda:w}}function Ge(){let e=globalThis.scheduler;return typeof e?.yield==`function`?e.yield():new Promise(e=>setTimeout(e,0))}function Ke(e,t,n){performance.measure(`columpio:${e}`,{start:t,end:n})}function qe(e={}){let t=e.ceder??Ge,n=e.medir??Ke,r=e.reloj??(()=>performance.now());return async(i,a)=>{e.senal?.throwIfAborted();let o=r(),s=await a();return n(i,o,r()),await t(),s}}async function Je(e,t=Ge,n){for(let r=e.next();;r=e.next()){if(r.done)return r.value;await t(),n?.throwIfAborted()}}function Ye(e){for(let t=e.next();;t=e.next())if(t.done)return t.value}function Xe(e,t=e=>requestAnimationFrame(e),n=e=>cancelAnimationFrame(e)){let r=null;return{programar:()=>{r===null&&(r=t(()=>{r=null,e()}))},cancelar:()=>{r!==null&&(n(r),r=null)}}}var Ze=`
  uniform sampler2D uNubes;
  uniform float uTiempo;
  uniform vec3 uColorCielo;
  uniform vec3 uColorSombra;
  uniform vec3 uColorHueco;
  const float NUBES_ESCALA = 4200.0;   // metros por repetición de la textura
  const float NUBES_ALTURA = 170.0;    // altura de las burbujas más grandes
  const float NUBES_RADIO = ${Ce.toFixed(1)};  // a partir de la mitad, el mar se funde con el cielo
  const vec2 VIENTO = vec2(${we.x.toFixed(2)}, ${we.y.toFixed(2)});  // m/s en el plano (x, z)
  // Altura de la superficie de las nubes (metros sobre su nivel) en el punto p del plano
  float alturaNubes(vec2 p) {
    vec2 q = (p - VIENTO * uTiempo) / NUBES_ESCALA;
    float cobertura = texture2D(uNubes, q * 0.29 + 0.27 + uTiempo * vec2(0.00004, -0.00003)).r * 0.6
                    + texture2D(uNubes, q * 0.83).r * 0.4;
    float h = 0.0;
    float a = 1.0;
    mat2 giro = mat2(0.8, -0.6, 0.6, 0.8);
    const vec2 DERIVA[4] = vec2[4](vec2(0.0), vec2(-0.00081, 0.00074), vec2(0.00019, -0.00219), vec2(0.00201, 0.00262));
    for (int i = 0; i < 4; i++) {
      h += a * texture2D(uNubes, q + uTiempo * DERIVA[i]).g;
      q = giro * q * 2.07 + vec2(0.37, 0.11);
      a *= 0.5;
    }
    return NUBES_ALTURA * h * smoothstep(0.25, 0.6, cobertura);
  }
  // Color de la superficie de las nubes en p, vista en la dirección rd (sin la atmósfera)
  vec3 colorNubes(vec2 p, vec3 rd) {
    float h = alturaNubes(p);
    float e = 10.0;
    vec3 n = normalize(vec3(h - alturaNubes(p + vec2(e, 0.0)), e, h - alturaNubes(p + vec2(0.0, e))));
    vec2 haciaSol = normalize(uSolDir.xz);
    float subida = uSolDir.y / length(uSolDir.xz);
    float luz = 1.0;
    for (int i = 1; i <= 3; i++) {
      float s = float(i * i) * 26.0;
      luz *= clamp(1.0 - (alturaNubes(p + haciaSol * s) - h - s * subida) / 45.0, 0.0, 1.0);
    }
    float masa = clamp(h / NUBES_ALTURA, 0.0, 1.0);
    float difusa = clamp(dot(n, uSolDir) * 0.7 + 0.3, 0.0, 1.0) * mix(0.2, 1.0, luz);
    vec3 color = uSolColor * 0.4 * difusa;
    color += mix(uColorSombra, uColorCielo, n.y * 0.5 + 0.5) * 0.5;
    float haciaElSol = max(dot(rd, uSolDir), 0.0);
    color += uSolColor * (0.3 * pow(haciaElSol, 4.0) * (1.0 - masa) + 0.06 * pow(1.0 - max(dot(-rd, n), 0.0), 3.0));
    color = mix(uColorHueco, color, smoothstep(0.0, 0.1, masa));
    color *= 0.93 + 0.12 * texture2D(uNubes, (p - VIENTO * uTiempo) / NUBES_ESCALA * 23.0).r;
    color += uSolColor * 0.12 * pow(haciaElSol, 10.0);
    return color;
  }
  float opacidadNubes(vec2 p) {
    return 1.0 - smoothstep(NUBES_RADIO * 0.45, NUBES_RADIO * 0.97, length(p - cameraPosition.xz));
  }
  // Color medio de una niebla iluminada como las nubes, sin su textura de cúmulos
  vec3 colorNiebla() {
    return uSolColor * 0.2 + mix(uColorSombra, uColorCielo, 0.75) * 0.5;
  }
`;function Qe(e=256){let t=new Uint8Array(e*e*4),n=Float32Array.from({length:64},q(11)),r=q(31),i=Array.from({length:100},()=>({x:r(),y:r(),radio:.55+.5*r(),alto:.5+.5*r()})),o=e=>e*e*e*(e*(e*6-15)+10),s=(e,t)=>(e%t+t)%t;for(let r=0;r<e;r++)for(let a=0;a<e;a++){let c=(r*e+a)*4,l=a/e*8,u=r/e*8,d=Math.floor(l),f=Math.floor(u),p=o(l-d),m=o(u-f),h=(e,t)=>n[s(t,8)*8+s(e,8)],g=h(d,f)+(h(d+1,f)-h(d,f))*p,_=h(d,f+1)+(h(d+1,f+1)-h(d,f+1))*p;t[c]=Math.round((g+(_-g)*m)*255);let v=a/e*10,y=r/e*10,b=Math.floor(v),x=Math.floor(y),S=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=i[s(x+e,10)*10+s(b+t,10)],r=b+t+n.x-v,a=x+e+n.y-y,o=(r*r+a*a)/(n.radio*n.radio);if(o<1){let e=n.alto*(1-o),t=Math.max(.22-Math.abs(e-S),0)/.22;S=Math.max(e,S)+t*t*.055}}t[c+1]=Math.round(S*255),t[c+3]=255}let c=new L(t,e,e);return c.wrapS=c.wrapT=a,c.minFilter=M,c.magFilter=p,c.generateMipmaps=!0,c.needsUpdate=!0,c}function $e(e,t){return{uNubes:{value:e},uTiempo:t,uColorCielo:{value:X(.55,.6,.76)},uColorSombra:{value:X(.44,.41,.55)},uColorHueco:{value:X(.24,.25,.35)}}}function et(e){let{escena:t,uniformesAtmosfera:n,uniformesNubes:r,tiempoEscena:i,lejano:a}=e,o=r.uNubes.value,s=`
    varying vec3 vPosAtm;
    void main() {
      vec4 posMundo = modelMatrix * vec4(position, 1.0);
      vPosAtm = posMundo.xyz;
      gl_Position = projectionMatrix * viewMatrix * posMundo;
    }
  `,c=new b({uniforms:{...n,...r},transparent:!0,depthWrite:!1,vertexShader:s,fragmentShader:`
      varying vec3 vPosAtm;
      ${Ae}
      ${Ze}
      void main() {
        vec3 color = atmosfera(colorNubes(vPosAtm.xz, normalize(vPosAtm - cameraPosition)), vPosAtm, 0.0);
        gl_FragColor = vec4(color, opacidadNubes(vPosAtm.xz));
      }
    `}),l=new d(new _(Ce*2,Ce*2).rotateX(-Math.PI/2),c);l.position.y=me,t.add(a(l));let u=new b({uniforms:{...n,uNubes:{value:o},uTiempo:i,uColorOro:{value:X(1,.66,.38)},uColorRosa:{value:X(.78,.58,.66)}},transparent:!0,depthWrite:!1,vertexShader:s,fragmentShader:`
      varying vec3 vPosAtm;
      uniform sampler2D uNubes;
      uniform float uTiempo;
      uniform vec3 uColorOro;
      uniform vec3 uColorRosa;
      ${Ae}
      float fbmCirros(vec2 q) {
        float v = 0.0;
        float a = 0.5;
        mat2 giro = mat2(0.94, -0.34, 0.34, 0.94);
        for (int i = 0; i < 5; i++) {
          v += a * texture2D(uNubes, q).r;
          q = giro * q * 2.13 + vec2(0.21, 0.47);
          a *= 0.5;
        }
        return v / 0.97;
      }
      void main() {
        vec2 p = vPosAtm.xz;
        vec2 q = vec2((p.x + 16.0 * uTiempo) * 0.00007, (p.y - 5.0 * uTiempo) * 0.00013);
        float d = fbmCirros(q + 0.5 * vec2(fbmCirros(q * 0.6 + 1.7), fbmCirros(q * 0.6 + 4.3)));
        float densidad = smoothstep(0.52, 0.82, d);
        vec3 rd = normalize(vPosAtm - cameraPosition);
        float haciaSol = max(dot(normalize(rd.xz), normalize(uSolDir.xz)), 0.0);
        vec3 color = mix(uColorRosa, uColorOro, haciaSol * haciaSol) * (0.55 + 0.9 * pow(haciaSol, 5.0));
        color *= 0.75 + 0.6 * smoothstep(0.5, 0.9, d);
        color = atmosfera(color, vPosAtm, 0.0);
        float distancia = length(p - cameraPosition.xz);
        float alfa = densidad * 0.85 * (1.0 - smoothstep(16000.0, 34000.0, distancia));
        gl_FragColor = vec4(color, alfa);
      }
    `}),f=new d(new _(8e4,8e4).rotateX(Math.PI/2),u);f.position.y=Te,t.add(a(f))}function tt(e){return-2.6+.04*e*e+.3*J(e*.2+3.1,.5,.2,3)+.06*J(e*1.4,1.7,.4,2)}function nt(e){return .4+.22*J(e*.6,4.2,1.1,3)}function rt(e){return .03+.16*Math.max(0,J(e*1.3,2.2,.7,3)+.25)}function it(e){let t=(tt(e+.01)-tt(e-.01))/.02,n=Math.sqrt(t*t+1);return[t/n,-1/n]}function at(e,n,r){return pe+.07*J(e*.7,3.3,n*.7,3)+.025*J(e*2.6,1.1,n*2.6,2)-.012*r-.07*(1-t.smoothstep(r,.3,1.4))}function ot(e){let{escena:t,esMovil:n,tiempoEscena:a,conAtmosfera:s}=e,{MathUtils:c}=B,l=s(new i({color:16777215,roughness:.86}),`cabo`,{declaracionesVertex:`attribute float aTierra;
varying float vTierra;
`,vertex:`vTierra = aTierra;`,declaracionesFragment:`varying float vTierra;
`+fe+`
      float relieveRoca(vec3 p) {
        return ruidoG(p * 1.7) * 0.9 + ruidoG(p * 4.0) * 0.5 + ruidoG(p * 11.0) * 0.25 + ruidoG(p * 29.0) * 0.12;
      }
    `,fragment:e=>e.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 pr = vPosAtm;
        float huella = length(fwidth(pr));
        float mancha = clamp(ruidoG(pr * 0.7) * 0.7 + 0.5, 0.0, 1.0);
        vec3 roca = mix(vec3(0.4, 0.36, 0.33), vec3(0.66, 0.6, 0.54), mancha);
        roca *= mix(vec3(1.0), vec3(1.08, 0.97, 0.93), smoothstep(-0.2, 0.4, ruidoG(pr * 1.9 + 4.0)));
        roca *= 0.88 + 0.24 * ruidoG(pr * 3.3);
        float cristales = clamp(1.3 - huella * 90.0, 0.0, 1.0);
        float intemperie = smoothstep(-0.15, 0.35, ruidoG(pr * 2.1 + 11.0) + 0.5 * ruidoG(pr * 7.3));
        cristales *= 1.0 - 0.75 * intemperie;
        roca = mix(roca, vec3(0.08, 0.075, 0.07), smoothstep(0.22, 0.34, ruidoG(pr * 190.0)) * 0.6 * cristales);
        roca = mix(roca, vec3(0.8, 0.79, 0.76), smoothstep(0.34, 0.44, ruidoG(pr * 110.0 + 9.0)) * 0.5 * cristales);
        roca *= 1.0 + 0.18 * ruidoG(pr * 45.0) * cristales;
        roca = mix(roca, roca * vec3(0.62, 0.58, 0.52), intemperie * 0.7);
        float grieta = 1.0 - smoothstep(0.0, 0.016 + huella * 2.0, abs(ruidoG(pr * vec3(1.2, 0.45, 1.2))));
        roca = mix(roca, vec3(0.06, 0.05, 0.045), grieta * 0.85);
        float liquen = smoothstep(0.22, 0.3, ruidoG(pr * 2.4 + 7.0));
        roca = mix(roca, vec3(0.62, 0.6, 0.44), liquen * 0.55);
        float liquenNaranja = smoothstep(0.3, 0.36, ruidoG(pr * 4.1 + 19.0));
        roca = mix(roca, vec3(0.72, 0.36, 0.1), liquenNaranja * 0.5);
        vec3 tierra = mix(vec3(0.1, 0.085, 0.045), vec3(0.17, 0.17, 0.07), clamp(mancha, 0.0, 1.0));
        diffuseColor.rgb *= mix(roca, tierra, vTierra);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor - grieta * 0.2 + vTierra * 0.1, 0.0, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        float cercania = 1.0 - smoothstep(4.0, 40.0, length(vPosAtm - cameraPosition));
        if (cercania > 0.0) {
          float hRoca = relieveRoca(vPosAtm) * 0.022 * cercania * (1.0 - 0.6 * vTierra);
          vec3 sp = -vViewPosition;
          vec3 dpx = dFdx(sp), dpy = dFdy(sp);
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
          float det = dot(dpx, r1);
          vec3 grad = sign(det) * (dFdx(hRoca) * r1 + dFdy(hRoca) * r2);
          normal = normalize(abs(det) * normal - grad);
        }`)}),u=[0];for(let e=.035,t=0;t<16;e*=1.012)t+=e,u.push(t),u.unshift(-t);let f=[];le(60,1.9).reverse().forEach(e=>f.push({tipo:`meseta`,t:e}));for(let e=1;e<=10;e++)f.push({tipo:`filo`,t:e/10});le(56,2.6).slice(1).forEach(e=>f.push({tipo:`pared`,t:e}));let p=u.length,m=f.length,h=new Float32Array(p*m*3),g=new Float32Array(p*m);for(let e=0;e<p;e++){let t=u[e],n=tt(t),[r,i]=it(t),a=nt(t),o=rt(t);for(let s=0;s<m;s++){let{tipo:l,t:u}=f[s],d,p=0;if(l===`meseta`)d=-a-u*Ee;else if(l===`filo`){let e=u*Math.PI/2;d=-a+a*Math.sin(e),p=-a+a*Math.cos(e)}else{let e=u*46;p=-a-e,d=.1*e+1.6*J(t*.15,p*.05,2.3,3)*Math.min(1,e/6)}let _=t+r*d,v=n+i*d,y;if(l===`meseta`){let t=c.smoothstep(-d,o-.15,o+.25);y=at(_,v,-d)+.05*Q(_/.7,v/.7,23)*(1-t),g[e*m+s]=t}else{y=pe+p;let e=.04+.13*Q(t/.45,y/.55,21)+.035*J(_*4,y*4,v*4,2);_+=r*e,v+=i*e}h.set([_,y,v],(e*m+s)*3)}}let _=[];for(let e=0;e<p-1;e++)for(let t=0;t<m-1;t++){let n=e*m+t,r=n+m;_.push(n,r,n+1,r,r+1,n+1)}let v=new R;v.setAttribute(`position`,new P(h,3)),v.setAttribute(`aTierra`,new P(g,1)),v.setIndex(_),v.computeVertexNormals();let y=new d(v,l);y.receiveShadow=!0,t.add(y);let b=s(new i({color:16777215,roughness:.75,side:2}),`hierba`,{uniformes:{uTiempo:a},declaracionesVertex:`attribute float aAltura;
varying float vAltura;
uniform float uTiempo;
`,beginVertex:`
        vAltura = aAltura;
        vec3 origenHoja = vec3(instanceMatrix[3]);
        float fase = uTiempo * 1.7 + origenHoja.x * 1.9 + origenHoja.z * 1.3;
        float rafaga = sin(fase) * 0.6 + sin(fase * 2.3 + 1.7) * 0.3 + sin(uTiempo * 0.37 + origenHoja.x * 0.2) * 0.5;
        transformed.x += rafaga * 0.16 * aAltura * aAltura;
        transformed.z += rafaga * 0.06 * aAltura * aAltura;
      `,declaracionesFragment:`varying float vAltura;
`,fragment:e=>e.replace(`#include <color_fragment>`,`#include <color_fragment>
        diffuseColor.rgb *= mix(0.3, 1.0, vAltura);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float haciaSol = max(dot(normalize(vPosAtm - cameraPosition), uSolDir), 0.0);
        totalEmissiveRadiance += uSolColor * diffuseColor.rgb * 0.5 * (0.15 + pow(haciaSol, 3.0)) * vAltura;`)}),x=[],C=[],T=[];for(let e=0;e<=4;e++){let t=e/4,n=.5*(.14+.86*(1-t)**.8),r=.28*t*t;x.push(-n,t,r,n,t,r),C.push(t,t)}for(let e=0;e<4;e++){let t=e*2;T.push(t,t+1,t+2,t+1,t+3,t+2)}let E=new R;E.setAttribute(`position`,new V(x,3)),E.setAttribute(`aAltura`,new V(C,1)),E.setIndex(T),E.computeVertexNormals();let D=E.getAttribute(`normal`);for(let e=0;e<D.count;e++){let t=new S().fromBufferAttribute(D,e).lerp(new S(0,1,0),.45).normalize();D.setXYZ(e,t.x,t.y,t.z)}let k=n?5e3:8e3,A=new r(E,b,k),M=q(4242),ee=new j,te=new o,N=new S,F=new S,I=new O,L=X(.3,.38,.12),ne=X(.66,.55,.26),re=X(.5,.42,.28),ie=new w;for(let e=0;e<k;e++){let t=(M()*2-1)*6,[n,r]=it(t),i=nt(t)*.55+rt(t)+M()**3.2*3,a=t-n*i,o=tt(t)-r*i;I.set((M()-.5)*.5,M()*Math.PI*2,(M()-.5)*.5),te.setFromEuler(I);let s=.1+M()**1.4*.32;N.set(.006+M()*.01,s,s),ee.compose(F.set(a,at(a,o,i)-.01,o),te,N),A.setMatrixAt(e,ee),ie.copy(L).lerp(ne,M()**.8).lerp(re,M()*.3),A.setColorAt(e,ie)}A.frustumCulled=!1,t.add(A)}function*st(e,t,n,r=!0,i=1/0){let{MathUtils:a}=B,o=e.getAttribute(`position`).array,s=e.getAttribute(`normal`),c=s.count,l=new Float32Array(c*3),u=X(.66,.6,.53),d=X(.24,.22,.21),f=X(.7,.5,.34),p=X(.13,.18,.09),m=X(.92,.93,.95),h=new w;for(let e=0;e<c;e++){let c=o[e*3],g=o[e*3+1],_=o[e*3+2],v=s.getY(e),y=r?a.smoothstep(ce(c*.045,g*.0025,_*.045),.05,.45):0;if(h.copy(u).lerp(f,a.clamp(J(c*.006,g*.01,_*.006,2)*2,0,.55)),h.lerp(d,y*.75),n){let e=a.smoothstep(g+120*J(c*.002,.3,_*.002,3),n-60,n+60)*a.smoothstep(v,.35,.6);h.lerp(m,e)}else{let e=a.smoothstep(v,.5,.82);h.lerp(p,e*a.clamp(.8+J(c*.05,g*.05,_*.05,2),0,1))}t&&h.multiplyScalar(t[e]),l.set([h.r,h.g,h.b],e*3),(e+1)%i===0&&(yield)}e.setAttribute(`color`,new P(l,3))}function ct(e,t,n,r=!0){Ye(st(e,t,n,r))}function*lt(e,t,n=1/0){let{MathUtils:r}=B,{cx:i,cz:a,radio:o,cima:s,desde:c,hasta:l,nAng:u,nAlt:d}=e,f=me-120,p=e.semilla*37.7,m=e=>s+.07*o*J(e*2.2+p,p,.5,4)+14*J(e*40+p,.3,p,3)-9*Y(e*120,p,.7,2),h=(e,t)=>{let n=Math.cos(e)*o,r=Math.sin(e)*o;return o*(1+.1*J(n*.003+p,t*.0015,r*.003-p,3))+.05*(s-t)},g=(t,n)=>{let r=t*o,i=h(t,n);i+=20*Y(r*.0032+p,n*.0011,p,3),i+=42*Q(r/95,n/270,e.semilla),i+=13*Q(r/30,n/75,e.semilla+7),i+=4*Q(r/10,n/24,e.semilla+13);let a=ue(Math.floor((n+16*J(r*.004,.5,p,2))/31),0,e.semilla+3);return i+=3*(a[0]-.5),i+=1*J(r*.13,n*.09,p,2),i},_=[];[.86,.93,.975].forEach(e=>_.push({meseta:e})),le(d,1.5).forEach(e=>_.push({y:e}));let v=u+1,y=_.length,b=new Float32Array(v*y*3),x=new Float32Array(v*y),S=new Float32Array(v*y);for(let e=0;e<v;e++){let t=c+(l-c)*(e/u),s=m(t);for(let n=0;n<y;n++){let c=_[n],l,u,d=1;c.meseta===void 0?(u=s-(s-f)*(c.y??0),l=g(t,u),d=r.clamp(.55+.006*(l-h(t,u)),.43,1.05)):(u=s+6*(1-c.meseta)+4*J(t*9+p,c.meseta*5,1.5,2),l=g(t,s)*c.meseta),b.set([i+Math.cos(t)*l,u,a+Math.sin(t)*l],(e*y+n)*3),x[e*y+n]=d,S[e*y+n]=t*o}(e+1)%n===0&&(yield)}let C=[];for(let e=0;e<v-1;e++)for(let t=0;t<y-1;t++){let n=e*y+t,r=n+y;C.push(n,r,n+1,r,r+1,n+1)}let w=new R;w.setAttribute(`position`,new P(b,3)),w.setAttribute(`aU`,new P(S,1)),w.setAttribute(`aPared`,new P(new Float32Array(v*y).fill(1),1)),w.setIndex(C),w.computeVertexNormals(),yield*st(w,x,0,!1,n*y);let T=q(e.semilla*101+7),E=Math.round(Math.abs(l-c)*o*.5);for(let e=0;e<E;e++){let e=c+(l-c)*T(),n=.9+.08*T(),r=g(e,m(e))*n;t.push({x:i+Math.cos(e)*r,y:m(e)+6*(1-n)-1.5,z:a+Math.sin(e)*r,escala:14+T()*16,giro:T()*Math.PI,tono:T()})}return w}function ut({cx:e,cz:t,radio:n,altura:r,semilla:i,nieve:a,n:o=80}){let s=[],c=[],l=i*11.3;for(let i=0;i<=o;i++)for(let a=0;a<=o;a++){let c=a/o*2-1,u=i/o*2-1,d=e+c*n,f=t+u*n,p=Math.sqrt(c*c+u*u)*(1+.25*J(c*1.5+l,u*1.5,l,3)),m=Math.max(0,1-p)**1.25,h=r*(m*(.3+.95*Y(d/n*1.7+l,l,f/n*1.7,5))+.16*m**.5*Y(d/n*6.5-l,l*.5,f/n*6.5,4));s.push(d,me-180+h,f)}for(let e=0;e<o;e++)for(let t=0;t<o;t++){let n=e*(o+1)+t,r=n+o+1;c.push(n,r,n+1,r,r+1,n+1)}let u=new R;u.setAttribute(`position`,new V(s,3));let d=s.length/3;return u.setAttribute(`aU`,new P(new Float32Array(d),1)),u.setAttribute(`aPared`,new P(new Float32Array(d),1)),u.setIndex(c),u.computeVertexNormals(),ct(u,null,a),u}function dt({distancia:e,altura:n,semilla:r}){let i=e*.3,a=[],o=[],s=[],c=X(.5,.48,.48);for(let s=0;s<=22;s++){let l=s/22,u=e-i/2+i*l;for(let e=0;e<=260;e++){let i=t.degToRad(-120+e/260*240),s=Math.sin(i)*u,d=-Math.cos(i)*u,f=n*Math.sin(l*Math.PI)**.8*(.25+Y(s*25e-5+r,r,d*25e-5,5)*1.5);a.push(s,me-200+f,d),o.push(c.r,c.g,c.b)}}for(let e=0;e<22;e++)for(let t=0;t<260;t++){let n=e*261+t,r=n+260+1;s.push(n,n+1,r,r,n+1,r+1)}let l=new R;l.setAttribute(`position`,new V(a,3)),l.setAttribute(`color`,new V(o,3));let u=a.length/3;return l.setAttribute(`aU`,new P(new Float32Array(u),1)),l.setAttribute(`aPared`,new P(new Float32Array(u),1)),l.setIndex(s),l.computeVertexNormals(),l}function ft(){let e=new ae(.36,.62,6,1).translate(0,.42,0),t=new ae(.24,.5,6,1).translate(0,.78,0),n=new D(.04,.06,.2,4).translate(0,.1,0);return Fe([e.toNonIndexed(),t.toNonIndexed(),n.toNonIndexed()])}var pt=32;function mt(e){return{cx:-1700,cz:-1700,radio:1200,cima:200,desde:-.55,hasta:1.75,nAng:e?380:520,nAlt:e?130:170,semilla:1}}function ht(e,t){let{escena:n,esMovil:a,uniformesNubes:c,conAtmosfera:l,lejano:u}=e,{luzSolLejos:f,direccionSol:p}=t,m=l(new i({vertexColors:!0,roughness:.94}),`macizo`,{uniformes:c,declaracionesVertex:`attribute float aU;
attribute float aPared;
varying float vU;
varying float vPared;
`,vertex:`vU = aU;
 vPared = aPared;`,declaracionesFragment:`varying float vU;
varying float vPared;
`+Ze+fe,fragment:e=>e.replace(`gl_FragColor.rgb = atmosfera(gl_FragColor.rgb, vPosAtm, 1.0);`,`
        vec3 colorRoca = gl_FragColor.rgb;
        float sobreMar = vPosAtm.y - uNiebla.w;
        if (sobreMar < 420.0) {
          vec3 q = (vPosAtm - vec3(VIENTO.x, 0.0, VIENTO.y) * uTiempo) * vec3(0.0055, 0.016, 0.0055) + vec3(0.0, uTiempo * 0.004, 0.0);
          float velo = ruido3(q) * 0.6 + ruido3(q * 2.3 + 3.1) * 0.3 + ruido3(q * 5.3 + 7.7) * 0.1;
          float jiron = smoothstep(0.55, 0.82, velo) * smoothstep(40.0, 140.0, sobreMar) * (1.0 - smoothstep(200.0, 420.0, sobreMar)) * 0.55;
          colorRoca = mix(colorRoca, colorNiebla() * (0.9 + 0.25 * velo), jiron);
        }
        gl_FragColor.rgb = atmosfera(colorRoca, vPosAtm, 0.03);
        if (sobreMar < NUBES_ALTURA * 1.9 + 90.0) {
          vec3 rd = normalize(vPosAtm - cameraPosition);
          float sobre = sobreMar - alturaNubes(vPosAtm.xz) - 26.0 * (ruido3(vPosAtm * 0.012) - 0.5);
          float fundido = max(1.0 - smoothstep(-10.0, 110.0, sobre), 1.0 - smoothstep(4.0, 45.0, sobreMar));
          fundido *= rd.y < -1e-4 ? opacidadNubes((cameraPosition + rd * ((uNiebla.w - cameraPosition.y) / rd.y)).xz) : 0.0;
          vec3 niebla = atmosfera(colorNiebla() * (0.86 + 0.12 * ruido3(vPosAtm * 0.05)), vPosAtm, 0.0);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, niebla, smoothstep(0.0, 0.92, fundido));
          if (fundido > 0.92) discard;
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if (vPared > 0.5) {
          vec2 w = vec2(vU, vPosAtm.y);
          float huella = length(fwidth(w));
          float chorreon = smoothstep(0.6, 0.74, ruido3(vec3(w.x * 0.085, w.y * 0.0042, 5.0)))
                         * (0.55 + 0.45 * ruido3(vec3(w.x * 0.02, w.y * 0.01, 9.0)));
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.45, 0.43, 0.45), chorreon * 0.75);
          float cicatriz = smoothstep(0.68, 0.8, ruido3(vec3(w * vec2(0.03, 0.012), 2.0)));
          diffuseColor.rgb *= mix(vec3(1.0), vec3(1.16, 1.1, 1.04), cicatriz * 0.7);
          float granoFino = ruidoG(vPosAtm * 0.55) * clamp(1.5 - huella * 1.1, 0.0, 1.0)
                          + ruidoG(vPosAtm * 1.7) * 0.6 * clamp(1.5 - huella * 3.4, 0.0, 1.0);
          diffuseColor.rgb *= 1.0 + 0.16 * granoFino;
        } else {
          float grano = ruido3(vPosAtm * 0.35) * 0.5 + ruido3(vPosAtm * 1.3) * 0.3 + ruido3(vPosAtm * vec3(0.12, 0.012, 0.12)) * 0.5;
          diffuseColor.rgb *= 0.7 + 0.5 * grano;
        }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          float huella = length(fwidth(vPosAtm));
          float hRoca = vPared > 0.5
            ? 0.0
            : ruido3(vPosAtm * vec3(0.05, 0.008, 0.05)) * 12.0 * clamp(1.6 - huella * 0.1, 0.0, 1.0)
              + ruido3(vPosAtm * vec3(0.16, 0.025, 0.16)) * 5.0 * clamp(1.6 - huella * 0.32, 0.0, 1.0)
              + ruido3(vPosAtm * vec3(0.5, 0.12, 0.5)) * 1.6 * clamp(1.6 - huella * 1.0, 0.0, 1.0);
          vec3 sp = -vViewPosition;
          vec3 dpx = dFdx(sp), dpy = dFdy(sp);
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
          float det = dot(dpx, r1);
          vec3 grad = sign(det) * (dFdx(hRoca) * r1 + dFdy(hRoca) * r2);
          normal = normalize(abs(det) * normal - grad * 0.8);
        }`)}),h=l(new i({color:16777215,roughness:1}),`arbol`),g=[],_=[];return{async macizo(e,t){let n=await Je(lt(mt(a),_,pt),e,t);n.computeBoundingBox(),n.boundingBox&&Ne(f,n.boundingBox,p),g.push(n)},picos(){gt.forEach(e=>g.push(ut(e)));let e=u(new d(Fe(g),m));e.castShadow=e.receiveShadow=!0,n.add(e)},bosque(){let e=new r(ft(),h,_.length),t=new j,i=new o,a=new S,c=new S,l=X(.07,.11,.06),d=X(.16,.22,.1),f=new w;_.forEach((n,r)=>{i.setFromAxisAngle(s.DEFAULT_UP,n.giro),a.set(n.escala*.75,n.escala,n.escala*.75),t.compose(c.set(n.x,n.y,n.z),i,a),e.setMatrixAt(r,t),e.setColorAt(r,f.copy(l).lerp(d,n.tono))}),n.add(u(e))},cordilleras(){for(let e of _t)n.add(u(new d(dt(e),m)))}}}var gt=[{cx:2300,cz:-5400,radio:1500,altura:1250,semilla:2,nieve:260},{cx:-1100,cz:-7800,radio:2e3,altura:1350,semilla:3,nieve:330},{cx:5600,cz:-9800,radio:2600,altura:1700,semilla:4,nieve:420,n:60},{cx:-5600,cz:-12500,radio:3e3,altura:2e3,semilla:5,nieve:480,n:56},{cx:700,cz:-15500,radio:3600,altura:2400,semilla:6,nieve:560,n:56}],_t=[{distancia:22e3,altura:1600,semilla:3},{distancia:32e3,altura:2400,semilla:9}],vt={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},$=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},yt=new u(-1,1,1,-1,0,1),bt=new class extends R{constructor(){super(),this.setAttribute(`position`,new V([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new V([0,2,0,0,2,0],2))}},xt=class{constructor(e){this._mesh=new d(bt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},St=class extends ${constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof b?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=F.clone(e.uniforms),this.material=new b({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new xt(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Ct=class extends ${constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},wt=class extends ${constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Tt=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new A);this._width=n.width,this._height=n.height,t=new T(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:C}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new St(vt),this.copyPass.material.blending=0,this.clock=new ne}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Ct!==void 0&&(r instanceof Ct?n=!0:r instanceof wt&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new A);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Et={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Dt=class extends ${constructor(){super();let e=Et;this.uniforms=F.clone(e.uniforms),this.material=new v({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new xt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Ot={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new w(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},kt=class e extends ${constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new A(256,256):new A(e.x,e.y),this.clearColor=new w(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new T(i,a,{type:C}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new T(i,a,{type:C});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new T(i,a,{type:C});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ot;this.highPassUniforms=F.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new b({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new A(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=vt;this.copyUniforms=F.clone(l.uniforms),this.blendMaterial=new b({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new w,this.oldClearAlpha=1,this.basic=new f,this.fsQuad=new xt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new A(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new b({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new A(.5,.5)},direction:{value:new A(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new b({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};kt.BlurDirectionX=new A(1,0),kt.BlurDirectionY=new A(0,1);var At=class extends ${#e;#t;#n;constructor(e,t,n){super(),this.#e=e,this.#t=t,this.#n=n,this.needsSwap=!1,this.clear=!1}render(e,t,n){let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(n),e.clear(),e.render(this.#e,this.#n),e.clearDepth(),e.render(this.#e,this.#t),e.autoClear=r}};function jt(e,t,n,r){let{escena:i,registro:a}=e,o=!navigator.userAgent.includes(`OculusBrowser`),s=new T(1,1,{type:C,samples:o?4:0});s.resolveDepthBuffer=!1;let c=new Tt(t,s);c.addPass(new At(i,n,r)),c.renderTarget2.samples=0;let l=new kt(new A(256,256),.28,.6,.95),u=l.setSize.bind(l);l.setSize=(e,t)=>{u(Math.max(1,e>>1),Math.max(1,t>>1))},c.addPass(l),c.addPass(new Dt);let d=new St({uniforms:{tDiffuse:{value:null},uTiempo:{value:0},uResolucion:{value:new A(1,1)}},vertexShader:`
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
    `});c.addPass(d);for(let e of c.passes)a.registrar(e);return a.registrar(c),{composer:c,bloom:l,acabado:d}}var Mt=class{#e=[];#t=!1;registrar(e){return this.#t?e.dispose():this.#e.push(e),e}liberar(){if(!this.#t){this.#t=!0;for(let e of this.#e.reverse())try{e.dispose()}catch(e){console.warn(`No se pudo liberar un recurso de la escena.`,e)}this.#e.length=0}}get liberado(){return this.#t}};function Nt(e){e.traverse(e=>{if(e instanceof d){let t=e;t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])e.dispose();t instanceof r&&t.dispose()}else e instanceof g&&e.dispose()})}var Pt=2;function Ft(){document.body.classList.remove(`escena-lista`),document.body.classList.add(`sin-webgl`)}async function It(e,t={}){let n=null,r=null,i=0,a=!1,o=async()=>{try{let s=await Rt(e,{senal:t.senal,alPerderContexto:Ft,alRestaurarContexto:()=>{n?.destruir(),n=null,a||i>=Pt||(i+=1,o())}});r=s,a?s.destruir():n=s}catch(e){if(t.senal?.aborted)return;console.warn(`No se pudo preparar la escena 3D: se muestra la portada estática.`,e),Ft()}};return await o(),{destruir:()=>{a=!0,n?.destruir(),n=null},diagnostico:()=>({...r?.diagnostico()??{geometrias:0,texturas:0,programas:0,fotogramas:0},reintentos:i})}}function Lt(e,t){let n=[];e.traverse(e=>{e.layers.test(t.layers)&&n.push(e)});let r=new s;return r.traverse=e=>n.forEach(e),r.traverseVisible=()=>{},r}async function Rt(e,t){let{MathUtils:r}=B,i=matchMedia(`(pointer: coarse)`).matches,a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=qe({senal:t.senal}),l=new c,u=new Mt,d=[],f=(e,t,n)=>{e.addEventListener(t,n),d.push(()=>e.removeEventListener(t,n))},p,m=!1,h=0,g=()=>{if(!m){m=!0,p?.setAnimationLoop(null);for(let e of d.splice(0))e();u.liberar(),Nt(l),p&&(p.dispose(),p.domElement.remove())}};try{let c=Math.min(window.devicePixelRatio||1,i?1.75:2),m=await o(`renderizador`,()=>{let t=new te({antialias:!1,stencil:!1,powerPreference:`high-performance`});return p=t,t.setPixelRatio(c),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=4,t.toneMappingExposure=.6,t.shadowMap.enabled=!0,t.shadowMap.type=2,t.domElement.setAttribute(`aria-hidden`,`true`),e.appendChild(t.domElement),t});f(m.domElement,`webglcontextlost`,e=>{e.preventDefault(),m.setAnimationLoop(null),t.alPerderContexto()}),f(m.domElement,`webglcontextrestored`,()=>t.alRestaurarContexto());let _=new n(50,window.innerWidth/window.innerHeight,.2,400);_.rotation.order=`YXZ`;let v=new n(50,window.innerWidth/window.innerHeight,100,6e4);v.layers.set(1);let y={escena:l,esMovil:i,lejano:e=>(e.layers.set(1),e),registro:u},{iluminacion:b,contexto:x}=await o(`cielo`,()=>{let e=Pe(y,m),{uniformesAtmosfera:t,conAtmosfera:n}=je(e),r={value:0},i=u.registrar(Qe());return{iluminacion:e,contexto:{...y,conAtmosfera:n,tiempoEscena:r,uniformesAtmosfera:t,uniformesNubes:$e(i,r)}}}),{tiempoEscena:C}=x,{direccionSol:w,luzSol:T,luzRelleno:E}=b;await o(`nubes`,()=>et(x));let{marco:D,asiento:O,enganches:k,crearGeometriaCuerda:A}=await o(`columpio`,()=>We(x,E)),{composer:j,bloom:M,acabado:ee}=await o(`posprocesado`,()=>jt(x,m,_,v));await o(`cabo-y-hierba`,()=>ot(x));let N=ht(x,b);await o(`macizo`,()=>N.macizo(Ge,t.senal)),await o(`picos`,()=>N.picos()),await o(`bosque`,()=>N.bosque()),await o(`cordilleras`,()=>N.cordilleras());let P={pivote:new S,omega:1},F={posicion:new S,cabeceo:0,guinada:0};function I(){let e=window.innerWidth,t=window.innerHeight,n=Math.abs(k[1].base.x),r=ze(e,t,tt(0),n);F.posicion.set(0,0,r.posicionZ),F.cabeceo=r.cabeceo,F.guinada=r.guinada,D.position.set(F.posicion.x,0,F.posicion.z),D.rotation.y=r.guinada;for(let e of[_,v])e.fov=r.fovVertical,e.aspect=r.aspecto,e.updateProjectionMatrix();P.pivote.copy(r.pivote),P.omega=r.omega,D.updateMatrixWorld(!0),E.target.position.copy(r.reposo),D.localToWorld(E.target.position),k.forEach((e,t)=>{let n=Re((t===0?-1:1)*r.xEntrada,1.02,r.tanH,r.tanV,r.cabeceo),i=n.multiplyScalar(r.reposo.z/n.z),a=e.base.clone().add(new S(0,Oe,0)).add(r.reposo),o=(P.pivote.y-a.y)/(i.y-a.y);e.anclaje.copy(a).addScaledVector(i.clone().sub(a),o);let c=e.anclaje.clone().sub(a).normalize();e.lazo.quaternion.setFromUnitVectors(s.DEFAULT_UP,c),e.local.copy(e.base).add(new S(0,Oe,0)).addScaledVector(c,ke),e.longitud=e.anclaje.distanceTo(e.local.clone().add(r.reposo)),e.cuerda.geometry.dispose(),e.cuerda.geometry=A(e.longitud)}),m.setSize(e,t),j.setPixelRatio(c),j.setSize(e,t),ee.uniforms.uResolucion.value.set(e*c,t*c)}let L={x:0,y:0,objetivoX:0,objetivoY:0};await o(`encuadre`,()=>{I();let e=Xe(I);f(window,`resize`,e.programar),d.push(e.cancelar),!i&&!a&&f(window,`pointermove`,e=>{let t=e;L.objetivoX=t.clientX/window.innerWidth*2-1,L.objetivoY=t.clientY/window.innerHeight*2-1})}),await o(`compilacion`,async()=>{m.setRenderTarget(j.readBuffer);let e=[m.compileAsync(Lt(l,_),_,l),m.compileAsync(Lt(l,v),v,l)];m.setRenderTarget(null),await Promise.all(e)});let R=new ne,re=0,ie=a?ye*.25:ye,z=+!a,ae=new S,B=new S,V=new S,H=new S(0,-1,0),U={esperaHasta:1/0,anterior:-1,intervalos:[],lentas:0,minimo:i?.9:.7};function W(){let e=performance.now(),t=e-U.anterior;if(U.anterior=e,document.hidden||e<U.esperaHasta||t>250)return;U.intervalos.push(t);let n=U.intervalos;if(n.length<30||n.reduce((e,t)=>e+t,0)<750)return;let r=n.sort((e,t)=>e-t)[n.length>>1];n.length=0,U.lentas=r>20?U.lentas+1:0,U.lentas<2||(U.lentas=0,c>U.minimo?(c=Math.max(U.minimo,c*.85),m.setPixelRatio(c),I(),U.esperaHasta=e+1e3):r>26&&M.enabled&&(M.enabled=!1))}function oe(){let e=R.getElapsedTime(),t=r.clamp(e-re,0,.1);re=e,W();let n=1-Math.exp(-t*1.8);L.x+=(L.objetivoX-L.x)*n,L.y+=(L.objetivoY-L.y)*n;let i=.012*Math.sin(e*.23)*z+.16*L.x;_.position.copy(F.posicion),_.position.x+=i*Math.cos(F.guinada),_.position.z-=i*Math.sin(F.guinada),_.position.y+=.008*Math.sin(e*.31+1)*z-.06*L.y,_.rotation.set(F.cabeceo+.0012*Math.sin(e*.27)*z,F.guinada+.0015*Math.sin(e*.19)*z,0),v.position.copy(_.position),v.quaternion.copy(_.quaternion);let a=ie*Math.sin(P.omega*e-Math.PI/2);ae.set(0,-Math.cos(a),Math.sin(a)).multiplyScalar(ve).add(P.pivote),O.position.copy(ae),O.rotation.set(-a,.02*Math.sin(e*.61+1.3)*z,.008*Math.sin(e*1.13)*z,`XYZ`),O.updateMatrix();for(let e of k){B.copy(e.local).applyMatrix4(O.matrix),V.copy(B).sub(e.anclaje);let t=V.length();e.cuerda.position.copy(e.anclaje),e.cuerda.quaternion.setFromUnitVectors(H,V.divideScalar(t)),e.cuerda.scale.set(1,t/e.longitud,1)}D.updateMatrixWorld(!0),O.getWorldPosition(T.target.position),T.position.copy(T.target.position).addScaledVector(w,20),C.value=e,ee.uniforms.uTiempo.value=e,j.render(),h+=1,h===1&&(document.body.classList.remove(`sin-webgl`),document.body.classList.add(`escena-lista`),U.esperaHasta=performance.now()+4e3)}return t.senal?.throwIfAborted(),m.setAnimationLoop(oe),{destruir:g,diagnostico:()=>({geometrias:m.info.memory.geometries,texturas:m.info.memory.textures,programas:m.info.programs?.length??0,fotogramas:h})}}catch(e){throw g(),e}}export{It as iniciarEscenaColumpio};