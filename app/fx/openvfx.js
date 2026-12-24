/*! OpenVFX beea1f2, zlib License, (C) 2026 OpenVFX Contributors, https://github.com/open-era/OpenVFX. 12 effects, bundled from the unchanged source with esbuild. Licences: app/fx/LICENSES.txt */
(()=>{var qo=["core","primary","secondary","accent","dark","light","good","bad","gold","ink"],qn=["disc","glow","ring","square","diamond","streak","star","triangle","smoke","petal","drop","cross"];var Xo=["hit","heavy","explosion","zap","thunder","whoosh","slash","shoot","coin","sparkle","heal","shield","portal","rain","rise","pop","charge","sweep","chime","pickup","shimmer","click","tick","step","boom","splash","bubble","drip","water","hum","wind","hiss","fire"];var Yt=["debris","sparks","vortex","fountain","swarm","flutter","spiral-rise","splash-crown","orbit-shell","drift"];function cs(e,t,n){return(e[t+n]+(e[t+3]>>2*n&3)*256-512)/192}function us(e,t,n,r){let{samples:o,particles:a,takes:s,bytes:i}=e,l=t%s*a+n%a,c=r*(o-1),u=Math.min(Math.floor(c),o-2),f=(l*o+u)*4,d=cs(i,f,2),h=cs(i,f+4,2);return d+(h-d)*(c-u)}function Cc(e,t,n){let r=t,o=a=>typeof a=="number"&&Number.isInteger(a)&&a>0&&a<=2048;if(!Yt.includes(e)||r?.format!=="openvfx-path-rgb10-v1"||r.name!==e||!o(r.samples)||r.samples<2||!o(r.particles)||!o(r.takes)||r.particles*r.takes>2048||n.length!==r.samples*r.particles*r.takes*4)throw new Error(`Invalid field path: ${e}`);return{name:e,samples:r.samples,particles:r.particles,takes:r.takes,bytes:n}}async function fs(e,t="paths"){let n={};for(let r of new Set(e)){if(!Yt.includes(r))throw new Error("Unknown field path");let o=`${t.replace(/\/$/,"")}/${r}`,[a,s]=await Promise.all([fetch(`${o}.json`),fetch(`${o}.bin`)]);if(!a.ok||!s.ok)throw new Error(`Cannot load field path: ${r}`);n[r]=Cc(r,await a.json(),new Uint8Array(await s.arrayBuffer()))}return n}var Ko=["physical","light","cue","ornament"];var fe=e=>e<0?0:e>1?1:e,at=(e,t,n)=>e+(t-e)*n,Me=6.283185307179586,U={linear:e=>e,in:e=>e*e,out:e=>1-(1-e)*(1-e),inOut:e=>e<.5?2*e*e:1-2*(1-e)*(1-e),inCubic:e=>e*e*e,outCubic:e=>1-(1-e)**3,outQuint:e=>1-(1-e)**5,outExpo:e=>e>=1?1:1-2**(-10*e),outBack:e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,outElastic:e=>e<=0?0:e>=1?1:2**(-10*e)*Math.sin((e*10-.75)*(Me/3))+1,smooth:e=>e*e*(3-2*e)};function pe(e,t,n=1){return e===void 0?n:typeof e=="number"?e:e(fe(t))}function _e(e,t,n=0){return e===void 0?n:typeof e=="number"?e:e[0]+(e[1]-e[0])*t}function Ke(e){return typeof e=="number"?e:Math.max(e[0],e[1])}function le(e,t,n=U.linear){return r=>e+(t-e)*n(r)}function $(...e){return t=>{let n=e[0];if(!n)return 0;if(t<=n[0])return n[1];for(let o=1;o<e.length;o+=1){let a=e[o-1],s=e[o];if(a&&s&&t<=s[0])return at(a[1],s[1],(t-a[0])/Math.max(1e-6,s[0]-a[0]))}let r=e[e.length-1];return r?r[1]:0}}function Se(e=.1,t=.3){return n=>Math.min(e<=0?1:fe(n/e),t<=0?1:fe((1-n)/t))}function Xn(e=.5){return t=>t<e?e>0?U.out(t/e):0:e>=1||t<=0&&e<=0?0:U.out((1-t)/(1-e))}function Ee(e=0,t=U.linear){return n=>n<=e?1:1-t((n-e)/(1-e))}function yn(e=1){return t=>.5-.5*Math.cos(t*e*Me)}function ds(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function hs(e){let t=Number.parseInt(e.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var re=e=>typeof e=="number"&&Number.isFinite(e),ce=(e,t,n)=>Math.min(n,Math.max(t,e)),Ic=["normal","add","multiply","screen"],ps=e=>typeof e=="string"&&Ic.includes(e),Zn=e=>typeof e=="object"&&e!==null&&"image"in e&&e.image!=null,ms=e=>typeof e=="string"&&qn.includes(e),Dr=e=>Array.isArray(e)&&re(e[0])&&re(e[1]),Zt=e=>re(e)?ce(e,0,60):0;function ea(e){for(let t=e.length-1;t>=0;t--){let n=e[t]?.repeat,r=typeof n=="number"?n:n?.count;if(!re(r))continue;let{offset:o,delay:a}=typeof n=="object"&&n?n:{};return{count:ce(Math.floor(r),1,32),offset:Dr(o)?[o[0],o[1]]:[0,0],delay:Zt(a)}}}function ta(e){let t=e?.variant;return typeof t=="string"?t===""?[]:[t]:Array.isArray(t)?t.filter(n=>typeof n=="string"&&n!==""):[]}function ys(e){for(let t=e.length-1;t>=0;t-=1)if(ta(e[t]).length>0)return t;return-1}var Dc=()=>({off:!1,size:1,opacity:1,glow:1,density:1,hue:0,saturation:1,brightness:1,delay:0,speed:1,dx:0,dy:0,rot:0,sx:1,sy:1,sprite:null,blend:null,colors:[]});function vn(e){let t,n,r=1,o=1,a=1,s=1,i=1,l=1,c=1,u=1,f=1,d=1,h=1,p=1,m=1,y=1,g=1,v=1,k=1,z=1,M=0,x=0,w=0,S=0,R=0,L=!1,W=!1,F=!1,D=null,B=null,N=null,V=null,Z=null,A=null,_=null,Y=null,I=null,ae=null,J=null,X=null,oe=null,he=null,ge=null,G=null,j=null,K=null,be=null,ee=null,Re;for(let T of e)if(T){if(T.depthLayout===!1&&(t=!1),re(T.scale)&&T.scale>0&&(r*=T.scale),re(T.intensity)&&(o*=Math.max(0,T.intensity)),re(T.level)&&(n=ce(T.level,0,1)),re(T.speed)&&(a*=Math.max(0,T.speed)),re(T.opacity)&&(s*=Math.max(0,T.opacity)),re(T.glow)&&(i*=Math.max(0,T.glow)),re(T.density)&&(l*=Math.max(0,T.density)),re(T.particleSize)&&(c*=Math.max(0,T.particleSize)),re(T.gravity)&&(u*=T.gravity),re(T.volume)&&(f*=Math.max(0,T.volume)),re(T.pitch)&&(d*=Math.max(0,T.pitch)),re(T.shake)&&(h*=Math.max(0,T.shake)),re(T.zoom)&&(p*=Math.max(0,T.zoom)),re(T.hitstop)&&(m*=Math.max(0,T.hitstop)),re(T.light)&&(y*=Math.max(0,T.light)),re(T.flash)&&(g*=Math.max(0,T.flash)),re(T.flashMax)&&(v=ce(T.flashMax,0,1)),re(T.saturation)&&(k*=Math.max(0,T.saturation)),re(T.brightness)&&(z*=Math.max(0,T.brightness)),re(T.hue)&&(M+=T.hue),re(T.wind)&&(x=T.wind),re(T.spin)&&(w=T.spin),re(T.order)&&(S=T.order),re(T.delay)&&(R=Zt(T.delay)),typeof T.reverse=="boolean"&&(F=T.reverse),(typeof T.mirror=="boolean"||T.mirror==="x")&&(L=T.mirror),typeof T.reduced=="boolean"&&(W=T.reduced),re(T.lift)&&(D=T.lift),re(T.jitter)&&(B=ce(T.jitter,0,1)),re(T.edge)&&(N=ce(T.edge,0,1)),re(T.outline)&&(V=ce(T.outline,0,.5)),re(T.pixel)&&(Z=ce(T.pixel,0,16)),re(T.fps)&&(A=ce(T.fps,0,120)),re(T.chunk)&&(_=ce(T.chunk,.25,4)),re(T.solid)&&(Y=ce(T.solid,0,1)),(T.backdrop==="dark"||T.backdrop==="light"||T.backdrop==="auto")&&(I=T.backdrop),jc(T.theme)&&(ae=T.theme),ps(T.blend)&&(X=T.blend),T.floor===null?oe=null:T.floor&&typeof T.floor=="object"&&re(T.floor.y)&&(oe={y:T.floor.y,bounce:ce(re(T.floor.bounce)?T.floor.bounce:.45,0,1),friction:ce(re(T.floor.friction)?T.floor.friction:.35,0,1)}),T.clip===null?he=null:Nc(T.clip)&&(he=T.clip),T.font&&typeof T.font=="object"){let ue={...J??{}};typeof T.font.family=="string"&&T.font.family!==""&&(ue.family=T.font.family),re(T.font.weight)&&(ue.weight=ce(T.font.weight,100,900)),re(T.font.outline)&&(ue.outline=ce(T.font.outline,0,1)),J=ue}if(bs(T.colors)&&(ge??=[]).push(T.colors),T.shapes&&typeof T.shapes=="object")for(let ue of Object.keys(T.shapes)){let Q=T.shapes[ue];Zn(Q)?((j??={})[ue]=Q,G&&delete G[ue]):ms(Q)&&((G??={})[ue]=Q,j&&delete j[ue])}if(T.params&&typeof T.params=="object")for(let[ue,Q]of Object.entries(T.params))re(Q)&&((Re??={})[ue]=Q);if(Dr(T.stretch)&&T.stretch[0]>0&&T.stretch[1]>0&&(K=[ce((K?.[0]??1)*T.stretch[0],.1,10),ce((K?.[1]??1)*T.stretch[1],.1,10)]),T.sounds&&typeof T.sounds=="object")for(let ue of Object.keys(T.sounds)){let Q=T.sounds[ue];if(!Xo.includes(ue))continue;let we=typeof Q=="string"&&Xo.includes(Q),Rt=typeof Q=="object"&&Q!==null&&(typeof Q.url=="string"||Q.buffer!=null);(Q===!1||we||Rt||typeof Q=="function")&&((be??={})[ue]=Q)}if(T.parts&&typeof T.parts=="object"){ee??={};for(let ue of Object.keys(T.parts)){let Q=T.parts[ue];if(!Q||typeof Q!="object")continue;let we=ee[ue]??=Dc();Q.depthLayout===!1&&(we.depthLayout=!1),Q.particles3d===!1&&(we.particles3d=!1),Q.volumetric===!1&&(we.volumetric=!1),typeof Q.off=="boolean"&&(we.off=Q.off),re(Q.size)&&(we.size*=Math.max(0,Q.size)),re(Q.opacity)&&(we.opacity*=Math.max(0,Q.opacity)),re(Q.glow)&&(we.glow*=Math.max(0,Q.glow)),re(Q.density)&&(we.density*=Math.max(0,Q.density)),re(Q.hue)&&(we.hue+=Q.hue),re(Q.saturation)&&(we.saturation*=Math.max(0,Q.saturation)),re(Q.brightness)&&(we.brightness*=Math.max(0,Q.brightness)),re(Q.delay)&&(we.delay+=Q.delay),re(Q.speed)&&(we.speed*=Math.max(0,Q.speed)),Dr(Q.offset)&&(we.dx+=Q.offset[0],we.dy+=Q.offset[1]),re(Q.rotation)&&(we.rot+=Q.rotation),Dr(Q.stretch)&&Q.stretch[0]>0&&Q.stretch[1]>0&&(we.sx*=Q.stretch[0],we.sy*=Q.stretch[1]),(ms(Q.sprite)||Zn(Q.sprite))&&(we.sprite=Q.sprite),ps(Q.blend)&&(we.blend=Q.blend),bs(Q.colors)&&we.colors.push(Q.colors)}}}if(ee)for(let T of Object.keys(ee)){let ue=ee[T];ue&&(ue.size=ce(ue.size,0,8),ue.opacity=ce(ue.opacity,0,1),ue.glow=ce(ue.glow,0,4),ue.density=ce(ue.density,0,2),ue.saturation=ce(ue.saturation,0,4),ue.brightness=ce(ue.brightness,0,4),ue.delay=ce(ue.delay,-10,10),ue.speed=ce(ue.speed,.1,10),ue.sx=ce(ue.sx,.1,10),ue.sy=ce(ue.sy,.1,10))}n!==void 0&&(o*=.25+.75*n);let Be=ea(e);return{...F&&{reverse:F},...Be&&{repeat:Be},scale:r>0?r:1,intensity:ce(o,.25,3),speed:ce(a,.1,10),opacity:ce(s,0,1),glow:ce(i,0,4),density:ce(l,0,2),particleSize:ce(c,.1,8),gravity:ce(u,-4,4),wind:ce(x,-200,200),spin:ce(w,-60,60),volume:ce(f,0,4),pitch:ce(d,.25,4),shake:ce(h,0,4),zoom:ce(p,0,4),hitstop:ce(m,0,4),light:ce(y,0,4),flash:ce(g,0,1),flashMax:ce(v,0,1),hue:M,saturation:ce(k,0,4),brightness:ce(z,0,4),order:S,mirror:L,reduced:W,stretch:K&&(K[0]!==1||K[1]!==1)?K:null,delay:R,sounds:be,colors:ge??[],shapes:G,pictures:j,lift:D,jitter:B,backdrop:I,theme:ae,edge:N,outline:V,pixel:Z,fps:A,chunk:_,solid:Y,font:J,blend:X,floor:oe,clip:he,parts:ee,params:Re,...t===!1?{depthLayout:t}:{}}}function bs(e){return typeof e=="string"||typeof e=="number"||Array.isArray(e)||typeof e=="object"&&e!==null}function Nc(e){if(typeof e!="object"||e===null)return!1;let t=e,n=Array.isArray(t.box)&&t.box.length>=4&&t.box.every(re)&&(t.box[2]??0)>0&&(t.box[3]??0)>0,r=Array.isArray(t.circle)&&t.circle.length>=3&&t.circle.every(re)&&(t.circle[2]??0)>0;return n||r}function jc(e){if(typeof e!="object"||e===null)return!1;let t=e;return typeof t.roles=="object"&&t.roles!==null&&typeof t.sprites=="object"&&t.sprites!==null&&re(t.edge)&&re(t.outline)&&re(t.glow)&&re(t.fps)&&re(t.pixel)&&re(t.chunk)&&typeof t.sound=="object"&&t.sound!==null&&typeof t.font=="object"&&t.font!==null}function $t(e){if(typeof e=="number")return!Number.isInteger(e)||e<0||e>16777215?null:[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255];if(typeof e!="string")return null;let t=e.trim(),n=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);if(n&&n[1]){let o=n[1].length===3?n[1].replace(/./g,s=>s+s):n[1],a=Number.parseInt(o,16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}let r=/^rgba?\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*(?:[,/]\s*[\d.]+%?\s*)?\)$/i.exec(t);if(r){let o=Number(r[1]),a=Number(r[2]),s=Number(r[3]);if(o<=255&&a<=255&&s<=255)return[o/255,a/255,s/255]}return null}function xs(e){let t=Math.max(e[0],e[1],e[2]),n=Math.min(e[0],e[1],e[2]),r=(t+n)/2,o=t-n;if(o<1e-6)return[0,0,r];let a=o/(1-Math.abs(2*r-1));return[(t===e[0]?((e[1]-e[2])/o+6)%6:t===e[1]?(e[2]-e[0])/o+2:(e[0]-e[1])/o+4)/6,Math.min(1,a),r]}function vs(e,t,n){let r=s=>(s+(e%1+1)*12)%12,o=t*Math.min(n,1-n),a=s=>n-o*Math.max(-1,Math.min(r(s)-3,9-r(s),1));return[a(0),a(8),a(4)]}var $c=(e,t,n)=>[e[0]+(t-e[0])*n,e[1]+(t-e[1])*n,e[2]+(t-e[2])*n];function gs(e,t,n){let[r,o,a]=xs(e);return vs(r+t,o,ce(a+n,.08,.94))}var Kn=["primary","good","bad","gold"],Vc=["primary","secondary","accent","core"];function jr(e){if(!e)return;let t=Kn.some(n=>e.has(n))?["primary"]:[];for(let n of["secondary","accent","core"])e.has(n)&&t.push(n);return t.length>0?t:void 0}function $r(e){if(!Array.isArray(e)||e.length===0)return null;let t=[];for(let n of e){if(typeof n!="object"||n===null||!("color"in n))return null;let r=n,o=$t(r.color);o&&re(r.at)&&t.push({at:ce(r.at,0,1),rgb:o})}return t.length>0?t.sort((n,r)=>n.at-r.at):null}function Qn(e,t,n){let r=e[0],o=e[e.length-1];if(!r||!o)return;if(t<=r.at){n[0]=r.rgb[0],n[1]=r.rgb[1],n[2]=r.rgb[2];return}if(t>=o.at){n[0]=o.rgb[0],n[1]=o.rgb[1],n[2]=o.rgb[2];return}let a=1;for(;a<e.length-1&&(e[a]?.at??1)<t;)a+=1;let s=e[a-1]??r,i=e[a]??o,l=i.at>s.at?(t-s.at)/(i.at-s.at):0;n[0]=s.rgb[0]+(i.rgb[0]-s.rgb[0])*l,n[1]=s.rgb[1]+(i.rgb[1]-s.rgb[1])*l,n[2]=s.rgb[2]+(i.rgb[2]-s.rgb[2])*l}var Yn=(e,t)=>{let n=[0,0,0];return Qn(e,t,n),n},xn=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Yo=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;function tt(e){let t=xn(e[0]),n=xn(e[1]),r=xn(e[2]),o=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),a=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),s=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r),i=1.9779984951*o-2.428592205*a+.4505937099*s,l=.0259040371*o+.7827717662*a-.808675766*s,c=Math.atan2(l,i)*180/Math.PI;return[.2104542553*o+.793617785*a-.0040720468*s,Math.hypot(i,l),c<0?c+360:c]}function Zo(e,t,n){let r=t*Math.cos(n*Math.PI/180),o=t*Math.sin(n*Math.PI/180),a=(e+.3963377774*r+.2158037573*o)**3,s=(e-.1055613458*r-.0638541728*o)**3,i=(e-.0894841775*r-1.291485548*o)**3;return[4.0767416621*a-3.3077115913*s+.2309699292*i,-1.2684380046*a+2.6097574011*s-.3413193965*i,-.0041960863*a-.7034186147*s+1.707614701*i]}var ws=e=>e.every(t=>t>=-1e-4&&t<=1+1e-4);function na(e,t){let n=0,r=.4;for(let o=0;o<14;o+=1){let a=(n+r)/2;ws(Zo(e,a,t))?n=a:r=a}return n}function Qt(e){let t=ce(e[0],0,1),n=Math.max(0,e[1]);ws(Zo(t,n,e[2]))||(n=na(t,e[2]));let r=Zo(t,n,e[2]);return[Yo(ce(r[0],0,1)),Yo(ce(r[1],0,1)),Yo(ce(r[2],0,1))]}var Uc=[17/255,19/255,27/255],Nr=[233/255,236/255,239/255],Ir=e=>.2126*xn(e[0])+.7152*xn(e[1])+.0722*xn(e[2]),ks=(e,t)=>(Math.max(Ir(e),Ir(t))+.05)/(Math.min(Ir(e),Ir(t))+.05),Ss=(e,t)=>Math.max(...e.map((n,r)=>Math.abs(Math.round(n*255)-Math.round((t[r]??0)*255))));function Qo(e,t,n){let r=t==="dark"?Uc:Nr,o=e[0];for(let a=0;a<100;a+=1){let s=Qt([o,e[1],e[2]]);if(ks(s,r)>=n&&Ss(s,r)>=32)break;o=ce(o+(t==="dark"?.01:-.01),0,1)}return[o,e[1],e[2]]}var Rs={core:[.48,4],primary:[.66,2.3],secondary:[.56,2.8],accent:[.64,2.3],light:[.62,2.2],good:[.62,2.4],bad:[.6,2.6],gold:[.72,1.9]},Wc=Object.keys(Rs),Ms=1.9,ra=e=>e.outline>=.08?"inked":e.edge<=.2?"flat":"soft";function Bc(e){let t=tt(e),n=tt(Nr),r=(o,a)=>o[1]*a(o[2]*Math.PI/180);return Math.hypot(t[0]-n[0],r(t,Math.cos)-r(n,Math.cos),r(t,Math.sin)-r(n,Math.sin))}var Hc=(e,t="soft")=>ks(e,Nr)>=Ms&&Ss(e,Nr)>=32||t!=="soft"&&Bc(e)>=(t==="inked"?.07:.16),Es=e=>{let t=(e%360+360)%360;return t>62&&t<135},Ps=e=>{let t=(e%360+360)%360;return t>38&&t<135},oa=.012;function Gc(e,t,n){if(e[1]<oa)return Qo([Math.min(e[0],t),e[1],e[2]],"light",n);let r=Es(e[2]),o=r?e[2]<105?e[2]-.6*(e[2]-70):e[2]+.7*(148-e[2]):e[2],a=Math.min(e[0],r&&o<105?Math.max(t,.72):t);return Qo([a,Math.max(e[1],.85*Math.min(1,e[1]/.03)*na(a,o)),o],"light",r&&o<105?Math.min(n,1.9):n)}function As(e,t,n,r="soft"){let o=n&&n[1]>=oa?n:null,a=o?Ps(o[2])?[o[0],Math.max(o[1],.12),(o[2]%360+360)%360<105?36:150]:o:null,s=(e==="core"||e==="light")&&t[1]<.07&&a&&a[1]>t[1],[i,l]=e==="core"&&r!=="soft"?[.72,Ms]:Rs[e]??[.6,2.4];return Gc(s?[t[0],a[1],a[2]]:t,e==="core"&&n?Math.min(i,n[0]-.08):i,l)}var Jo=(e,t,n,r)=>Hc(t,r)?t:Qt(As(e,tt(t),tt(n),r));function Fs(e,t="soft"){let n=Yn(e,.5);return e.map((r,o)=>({at:r.at,rgb:Jo(o===0?"core":"primary",r.rgb,n,t)}))}function Ts(e,t,n=!1,r=Vc,o="soft"){let a={...e},s=$r(t),i=s&&n?Fs(s,o):s;if(i){let c=Yn(i,.5);for(let u of Kn)a[u]=c;return a.core=Yn(i,0),a.accent=Yn(i,.25),a.secondary=Yn(i,1),a}if(typeof t=="string"||typeof t=="number"||Array.isArray(t)){let c=Array.isArray(t)?t:[t],u=$t(c[0]);if(!u)return a;for(let d of Kn)a[d]=u;a.secondary=gs(u,-30/360,-.08),a.accent=gs(u,30/360,.1),a.core=$c(u,1,.78);let f=new Set;if(r.forEach((d,h)=>{let p=Kn.includes(d)?null:$t(c[h]);p&&(a[d]=p,f.add(d))}),n){let d=Jo("primary",u,u,o);for(let p of Kn)a[p]=d;let h=tt(u)[1]<oa;for(let p of["secondary","accent","core"]){let m=h&&!f.has(p)?Qt([tt(a[p])[0],0,0]):a[p];a[p]=Jo(p,m,u,o)}}return a}let l=t;for(let c of Object.keys(l)){if(!Object.hasOwn(e,c))continue;let u=$t(l[c]);u&&(a[c]=u)}return a}function zs(e,t,n,r){let[o,a,s]=xs(e);return vs(o+t/360,ce(a*n,0,1),ce(s*r,0,1))}function qc(e,t,n,r){let o={...e};for(let a of Object.keys(e))a!=="ink"&&(o[a]=zs(e[a],t,n,r));return o}var Ls=new WeakMap,aa=e=>Ls.get(e.rgb);function Os(e,t,n,r,o,a,s=e.backdrop==="light"){let i=e.rgb,l=e.ramp,c=ra(e),u=aa(e),f=u?.exact,d=u?.brightness??1;for(let h of t){let p=i;if(i=Ts(i,h,s,a,c),typeof h=="object"&&!Array.isArray(h)){let y=Object.keys(h);f=new Set([...f??[],...y.filter(g=>i[g]!==p[g])])}else i.primary!==p.primary&&(d=1,f&&(f=new Set([...f].filter(y=>i[y]===p[y]))));let m=$r(h);m?l=s?Fs(m,c):m:(typeof h!="object"||Array.isArray(h))&&i.primary!==p.primary&&(l=void 0)}return(n!==0||r!==1||o!==1)&&(i=qc(i,n,r,o),l&&(l=l.map(h=>({at:h.at,rgb:zs(h.rgb,n,r,o)})))),i!==e.rgb&&(f?.size||d*o!==1)&&Ls.set(i,{exact:f??new Set,brightness:d*o}),{rgb:i,ramp:l}}function Jn(e,t){let n=t.theme??e;return t.edge===null&&t.outline===null&&t.pixel===null&&t.fps===null&&t.chunk===null&&t.solid===null&&!t.font?n:{...n,edge:t.edge??n.edge,outline:t.outline??n.outline,pixel:t.pixel??n.pixel,fps:t.fps??n.fps,chunk:t.chunk??n.chunk,solid:t.solid??n.solid,font:t.font?{...n.font,...t.font}:n.font}}var wn=e=>e!==void 0&&e.some(t=>typeof t!="object"||Array.isArray(t));function kn(e,t,n=null,r,o=e.backdrop==="light"){let a=t.hue!==0||t.saturation!==1||t.brightness!==1;if(t.colors.length===0&&!a&&t.glow===1&&!t.shapes&&!t.pictures&&t.lift===null&&t.jitter===null&&t.gravity===1&&t.wind===0&&!t.blend&&!n)return e;let{rgb:s,ramp:i}=Os(e,t.colors,t.hue,t.saturation,t.brightness,r,o),l={...e,rgb:s,glow:Math.min(1,e.glow*t.glow),sprites:t.shapes?{...e.sprites,...t.shapes}:e.sprites,lift:t.lift??e.lift,jitter:t.jitter??e.jitter,gravity:e.gravity*t.gravity,wind:e.wind+t.wind};return i?l.ramp=i:delete l.ramp,wn(t.colors)&&(l.recoloured=!0),t.blend&&(l.blend=t.blend),t.pictures&&(l.pictures={...e.pictures??{},...t.pictures}),n&&(l.floor=n),l}function Sn(e,t,n,r=e.backdrop==="light"){if(!t)return e;let o=t.hue!==0||t.saturation!==1||t.brightness!==1;if(t.colors.length===0&&!o&&t.glow===1&&!t.blend&&!t.sprite)return e;let{rgb:a,ramp:s}=Os(e,t.colors,t.hue,t.saturation,t.brightness,n,r),i={...e,rgb:a,glow:Math.min(1,e.glow*t.glow)};return s?i.ramp=s:delete i.ramp,wn(t.colors)&&(i.recoloured=!0),t.blend&&(i.blend=t.blend),t.sprite&&(i.mark=t.sprite),i}var er=["core","accent","primary","secondary","dark"],sa=["core","primary","accent","secondary","dark"],Xc=["dark","secondary","primary","accent","core"],ia={fire:{axis:"heat",order:er,bright:"start",onLight:"invert",why:"A pale centre burns through a luminous body and cools to char."},smoke:{axis:"thinning",order:Xc,bright:"end",onLight:"keep",why:"A dense soot pocket scatters more light as it disperses."},embers:{axis:"heat",order:er,bright:"start",onLight:"invert",why:"A flying spark loses its white heat before its last afterglow."},lightning:{axis:"charge",order:["core","accent","primary","secondary","ink"],bright:"start",onLight:"invert",why:"The ionised channel outshines its corona and fading branches."},ice:{axis:"thickness",order:er,bright:"start",onLight:"keep",why:"A frost glint gives way to a translucent face and a shaded fracture."},water:{axis:"depth",order:sa,bright:"start",onLight:"keep",why:"A surface reflection fades through the shallows to a deep trough."},steam:{axis:"thinning",order:["secondary","primary","accent","core","light"],bright:"end",onLight:"keep",why:"Dense vapour lifts into fine, light-scattering mist."},earth:{axis:"density",order:sa,bright:"start",onLight:"keep",why:"Lit dust settles into progressively denser grit and soil."},poison:{axis:"concentration",order:er,bright:"start",onLight:"keep",why:"Bright acid foam breaks over a deeper pool of residue."},holy:{axis:"radiance",order:er,bright:"start",onLight:"invert",why:"The source outshines its halo and the halo outshines the spill."},shadow:{axis:"transmission",order:["ink","secondary","primary","accent","core"],bright:"end",onLight:"keep",why:"The umbra blocks the most light and softens towards its fringe."},blood:{axis:"drying",order:sa,bright:"start",onLight:"keep",why:"A wet glint gives way to a darkening stain."}};function Kc(e,t){return e.backdrop==="light"&&ia[t].onLight==="invert"&&ra(e)!=="inked"}function Vr(e,t,n=!1){if(e.ramp)return e;let r=ia[t],o=Kc(e,t),a={...e.rgb},s=aa(e),i=s?.brightness??1,l=t==="smoke"||t==="steam",c=t==="fire"||t==="embers",u=tt(a.primary),f=o?[.4,.5,.6,.7,.8]:[.93,.82,.7,.54,.32];for(let[d,h]of r.order.entries()){if(s?.exact.has(h))continue;let p=r.bright==="start"?d:4-d,m=h==="dark"||h==="ink"||h==="light",y=e.recoloured&&m?e.rgb[h==="light"?"core":"secondary"]:e.rgb[h],[g,v,k]=tt(y),z=f[p],M=Math.max(z-.045,Math.min(z+.045,g)),x=i<=1?M*i:1-(1-M)/i,w=v;e.recoloured||(l&&(w=Math.min(v,.035)),c&&(h==="core"||h==="accent")&&Math.cos((k-u[2])*Math.PI/180)<0&&(w=Math.min(v,.025))),a[h]=Qt([x,w,k])}if(n&&e.recoloured&&!s?.exact.has("core")){let[d,h,p]=tt(ds(a.core,a.accent,.4)),m=(tt(a.core)[0]+tt(a.primary)[0])/2;a.core=Qt([o?Math.min(d,m):Math.max(d,m),h,p])}return{...e,rgb:a}}var la=new DataView(new ArrayBuffer(8));function tr(e){if((e|0)===e||e>>>0===e)return e|0;if(!Number.isFinite(e))return 0;la.setFloat64(0,e);let t=la.getUint32(0)^1779033703;return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),t=t^t>>>16^la.getUint32(4)|0,t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),t^t>>>16}function je(e,t=0,n=0,r=0){let o=2654435769^Math.imul(tr(e),2246822507);return o=Math.imul(o^o>>>15,739982445)^Math.imul(tr(t),3266489909),o=Math.imul(o^o>>>13,695872825)^Math.imul(tr(n),668265263),o=Math.imul(o^o>>>16,2246822507)^Math.imul(tr(r),374761393),o=Math.imul(o^o>>>15,3266489909),(o^o>>>16)>>>0}function Pe(e,t=0,n=0,r=0){return je(e,t,n,r)/4294967296}var Ye=class{s=1;constructor(t=1){this.reset(t)}reset(t){return this.s=tr(t)||1831565813,this}next(){let t=this.s=this.s+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,n){return t+(n-t)*this.next()}int(t){return Math.floor(this.next()*t)}angle(){return this.next()*6.283185307179586}sign(){return this.next()<.5?-1:1}};function Ur(e,t){let n=Math.floor(e),r=e-n,o=Pe(n,t)*2-1,a=Pe(n+1,t)*2-1,s=r*r*(3-2*r);return o+(a-o)*s}var _s=`
uniform vec4 uSheet[33];
uniform sampler2D uSixWay;
#ifdef VOLUME_SHEET
vec4 vSheetU; vec3 vSheetV, vSheetPos, vSheetCenter;
float volumeShadow(vec3 delta);
vec3 foldColor;
float foldAngle, foldSky;
// Limit total in-scatter, not each channel, preserving hue and sky contrast.
vec3 volumeScatter(vec3 scatter, float sky) {
  float peak = max(scatter.r,max(scatter.g,scatter.b));
  return scatter*((.27+.5*sky)*mix(.55,1.,foldAngle)/(1.+1.4*peak));
}
#else
flat in vec4 vSheetU; flat in vec3 vSheetV;
in vec3 vSheetPos;
flat in vec3 vSheetCenter;
#endif
vec4 sheetSample(vec2 uv, float cell) {
  vec2 grid = uSheet[0].xy;
  vec2 tile = vec2(mod(cell, grid.x), floor(cell / grid.x));
  vec2 span = uTexUv.zw / grid;
  vec2 halfTexel = 0.5 / vec2(textureSize(uTex, 0));
  vec2 p = vec2(uv.x * 0.5 + 0.5, 0.5 - uv.y * 0.5);
  return textureLod(uTex, uTexUv.xy + tile * span + clamp(p * span, halfTexel, span - halfTexel), 0.0);
}
// Half-texel clamps are per cell, and the two panels share normalized region coordinates.
vec2 sixUV(vec2 uv, float cell) {
  vec2 grid = uSheet[0].xy;
  vec2 tile = vec2(mod(cell, grid.x), floor(cell / grid.x));
  vec2 span = uTexUv.zw / grid;
  vec2 border = vec2(0.5, 1.0) / vec2(textureSize(uSixWay, 0));
  vec2 p = vec2(uv.x, -uv.y) * 0.5 + 0.5;
  return (uTexUv.xy + tile * span + clamp(p * span, border, span - border)) * vec2(1.0, 0.5);
}
vec4 sheetPixel(vec2 uv, float cursor) {
  float n = abs(uSheet[0].z);
  float cell = clamp(floor(cursor), 0.0, n - 1.0);
  float nextCell = cell + 1.0 < n ? cell + 1.0 : (uSheet[0].z > 0.0 ? 0.0 : cell);
  // Both hosts premultiply on upload. The bake's A is a copy of density: interpolating
  // premultiplied samples weights heat and transmittance by the contributing coverage.
  vec4 t = mix(sheetSample(uv, cell), sheetSample(uv, nextCell), fract(cursor));
  #ifdef VOLUME_SHEET
  float heat = t.g / max(.001,t.a);
  float sky = mix(t.b / max(.001,t.a), foldSky, foldAngle);
  #else
  if (uSheet[0].w < 0.5 || t.a <= 0.0) return t;
  float heat = t.g / t.a;
  float sky = t.b / t.a;
  #endif
  vec3 cool = uSheet[1].rgb;
  vec3 soot = mix(vec3(dot(cool, vec3(0.30, 0.59, 0.11))), cool, 0.40);
  vec3 light = vec3(0.12 + sky * 0.72);
  vec3 scatter = vec3(0.0);
  if (uSheet[0].w > 1.5) {
    vec2 p = sixUV(uv, cell), q = sixUV(uv, nextCell), bottom = vec2(0.0, 0.5);
    vec4 plus = mix(textureLod(uSixWay, p, 0.0), textureLod(uSixWay, q, 0.0), fract(cursor));
    vec4 minus = mix(textureLod(uSixWay, p+bottom, 0.0), textureLod(uSixWay, q+bottom, 0.0), fract(cursor));
    // A low-res voxel can miss the fine turbulent silhouette. Treat it as thin mist.
    vec3 hi = plus.a > 0.0 ? plus.rgb / plus.a : vec3(1.0);
    vec3 lo = minus.a > 0.0 ? minus.rgb / minus.a : vec3(1.0);
    vec3 x = normalize(vSheetU.xyz), y = normalize(vSheetV);
    vec3 z = normalize(cross(x, y)) * vSheetU.w;
    for (int i = 5; i < 5 + 2 * int(uSheet[1].w); i += 2) {
      vec4 lamp = uSheet[i];
      if (lamp.w <= 0.0) break;
      vec3 delta = lamp.xyz - vSheetPos;
      float falloff = max(0.0, 1.0 - length(delta) / lamp.w);
      vec3 dir = lamp.xyz - vSheetCenter;
      vec3 d = vec3(dot(dir, x), dot(dir, y), dot(dir, z));
      float norm = dot(d, d);
      float response = norm > 1e-12 ? dot(d*d / norm, mix(lo, hi, step(vec3(0.0), d))) : (hi.z + lo.z) * 0.5;
      vec4 power = uSheet[i+1];
      #ifdef VOLUME_SHEET
      response = mix(response, .85, foldAngle)*volumeShadow(delta);
      #endif
      scatter += power.rgb * power.w * falloff * falloff * response;
    }
    #ifdef VOLUME_SHEET
    scatter = volumeScatter(scatter, sky);
    #endif
    light += scatter;
  } else {
    // Radial lobe on a camera-facing puff. Position and reach are in the same host space,
    // even when the particle is rotated, lying on a floor or drawn by a perspective camera.
    vec3 radial = vSheetPos - vSheetCenter;
    for (int i = 5; i < 5 + 2 * int(uSheet[1].w); i += 2) {
      vec4 lamp = uSheet[i];
      if (lamp.w <= 0.0) break;
      vec3 delta = lamp.xyz - vSheetPos;
      float falloff = max(0.0, 1.0 - length(delta) / lamp.w);
      vec3 toLamp = lamp.xyz - vSheetCenter;
      float facing = dot(radial, toLamp) / max(1e-12, length(radial) * length(toLamp));
      vec4 power = uSheet[i+1];
      #ifdef VOLUME_SHEET
      scatter += power.rgb * power.w * falloff * falloff * (0.65 + 0.55 * facing) * volumeShadow(delta);
      #else
      light += power.rgb * power.w * falloff * falloff * (0.65 + 0.55 * facing) * (0.45 + sky);
      #endif
    }
    #ifdef VOLUME_SHEET
    light += volumeScatter(scatter, sky);
    #endif
  }
  vec3 flame = mix(uSheet[2].rgb, uSheet[3].rgb, smoothstep(0.38, 0.76, heat));
  flame = mix(flame, uSheet[4].rgb, smoothstep(0.73, 1.0, heat));
  vec3 matter = mix(soot * light, flame * (0.83 + sky * 0.32), smoothstep(0.23, 0.55, heat));
  // Self-emission survives. Hot gas still scatters some of the coloured incident light.
  if (uSheet[0].w > 1.5) matter += scatter * 0.20 * smoothstep(0.23, 0.55, heat);
  #ifdef VOLUME_SHEET
  foldColor = matter;
  #endif
  return vec4(matter * t.a, t.a);
}`;function Cs(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}function Jt(e,t,n,r,o){let a=e.normal;return((e.distance??Cs(a,n,r,o))-Cs(a,t.ox,t.oy,t.oz))/Math.max(1e-8,t.s)}var Wr={sparks:{bounce:.53,friction:.29,limit:-2},embers:{bounce:.24,friction:.56,limit:-1},debris:{bounce:.44,friction:.42,limit:3},drops:{bounce:0,friction:1,limit:0}};function Br(e,t){let n=t?.path??e.flight?.path;if(n!=="vortex"){if(n==="fountain"||e.sprite==="drop"||e.material==="water")return Wr.drops;if(n==="debris"||e.sprite==="shard"||e.material==="earth"||e.name==="debris")return Wr.debris;if(n==="sparks"||e.sprite==="spark"||e.sprite==="streak")return Wr.sparks;if(e.sheet==="ember"||e.material==="embers"||e.name==="embers")return Wr.embers}}var ca=228,en=48,Hr=en+1,nr=80;function Rn(e){return!!e.from3d||!!e.path||e.tilt!==void 0||e.gravityZ!==void 0||e.dragZ!==void 0||e.flow?.z!==void 0}function Is(e,t){let n=new Float32Array(ca),r=e.from??{shape:"point"},o=r.shape==="line"?r.from:r.at??[0,0],a=r.shape==="box"?r.w:r.shape==="line"?r.to[0]-o[0]:"r"in r?r.r:0,s=r.shape==="box"?r.h:r.shape==="line"?r.to[1]-o[1]:0,i=typeof t.rotMode=="string"?0:t.rotMode,l=t.picAspect||e.aspect,c=t.top&&(t.vertical||e.dir===void 0)?t.look.lift:0;n.set([0,0,Number.isFinite(t.period)?t.period:0,t.emit,0,0,0,0,...o,a,s,["point","disc","ring","arc","box","line"].indexOf(r.shape),r.shape==="arc"?r.a0:0,r.shape==="arc"?r.a1:Me,c,_e(e.life,0),_e(e.life,1),_e(e.speed,0),_e(e.speed,1),t.vertical?0:e.dir??0,t.vertical?Me:e.spread??(e.dir===void 0?0:.5),e.dir===void 0?1:0,t.drag,t.ax,t.ay,e.depth??0,t.floor?.y??0,e.flow?.strength??0,1/Math.max(.001,e.flow?.scale??1),e.flow?.scroll??1,t.floor?1:0,_e(e.orbit,0),_e(e.orbit,1),...e.pull?.to??[0,0],_e(e.size,0),_e(e.size,1),_e(l,0,1),_e(l,1,1),_e(i,0),_e(i,1),_e(e.spin,0),_e(e.spin,1),t.shape,t.soft,t.param,t.outline,0,t.add,t.solid,t.look.chunk,0,0,t.rotMode==="velocity"?1:t.rotMode==="radial"?2:0,0]);let u=Rn(e),f=u&&Br(e,e);if(u){let p=e.from3d;if(p){let[m,y,g]=p.at??[0,0,0];n.set([m,y,p.shape==="box"?p.w:p.r,p.shape==="sphere"?0:p.h],8),n[12]=p.shape==="sphere"?6:p.shape==="cone"?7:8,n[82]=g,n[83]=p.shape==="box"?p.d:0}n.set([e.tilt??0,(e.gravityZ??0)*t.look.gravity,Math.max(0,e.dragZ??t.drag),e.flow?.z??0],84),n[88]=e.pathScale??1,n[89]=e.tilt!==void 0?1:0,n[90]=e.path?Yt.indexOf(e.path)+2:1}let d=[0,0,0],h=Math.min(Ke(e.life),t.period);return(p,m,y,g,v,k,z,M,x,w,S=!1)=>{let R=Math.min(y.limit,y.count);if(!R||!(z>0&&M>0&&k>0)||g>=Math.min(v,t.period===1/0?t.emit:1/0)+h||Number.isFinite(t.period)&&t.emit+h<t.period&&g%t.period>t.emit+h)return;let L=je(p.seed,t.index);if(p.seamless&&Number.isFinite(t.period)&&g<=v){let B=t.period*t.turns;g>=B+(e.prewarm===!1?t.period:0)&&(g=g%B+(e.prewarm===!1?B:0))}n[0]=g,n[1]=Math.min(g,v),n.set([L&65535,L>>>16,p.seamless?t.turns:0,x===null?0:1],4),n[Hr]=t.add,n[en]=M*(e.alpha??1)*t.level.a,n[52]=k,n[53]=z*t.level.size,n[55]=x??0,n.set([m.ox,m.oy,m.oz,m.s,m.bxx,m.bxy,m.bxz,0,m.byx,m.byy,m.byz,0,m.bnx,m.bny,m.bnz,0,m.fxx,m.fxy,m.fxz,0,m.fyx,m.fyy,m.fyz,0],56);let W=!p.frame.deferSpatial&&!p.frame.skipPaths&&e.path?p.fieldPaths?.[e.path]:void 0;if(u){let B=p.frame.flatParticles&&!W&&!(e.path&&p.frame.lazyPaths);n[90]=p.frame.deferSpatial||B?0:e.path&&!p.frame.skipPaths?Yt.indexOf(e.path)+2:1,n[63]=W?.particles??0,n[67]=W?.takes??0,n[71]=t.look.wind,n[75]=t.look.lift,n[79]=t.look.gravity,n[91]=!S&&p.view.normal[2]===1?1:0}let F=0;for(let B=0;B<=16;B++){let N=B/16;t.paint(N,0,d);let V=pe(t.alphaOver,N);F=Math.max(F,V*k),n.set([...d,V,pe(e.sizeOver,N),pe(e.pull?.over,N,0),0,0],92+8*B)}n[81]=e.prewarm===!1?1:0,n[nr]=t.solid>0?Math.max(1,F):F;let D=p.frame.stamp({kind:"field",count:R,data:n,lying:m.lying,floor:m.floor});f&&S&&p.frame.contact&&(D.contact=[Jt(p.frame.contact,m,p.ox,p.oy,p.oz),f.bounce,f.friction,f.limit]),W&&(D.path=W),w&&(D.tex=w),p.frame.items.push(D)}}var Ds=`
uniform highp sampler2D uPath;
vec3 pathPoint(ivec2 ij) {
  ivec4 b = ivec4(texelFetch(uPath, ij, 0) * 255.0 + 0.5);
  ivec3 top = ivec3(b.w, b.w >> 2, b.w >> 4) & ivec3(3);
  return (vec3(b.xyz + 256 * top) - 512.0) / 192.0;
}`,Ns=`
  vec4 volume = uField[20], normalF = uField[21];
  float z = volume.z + forceF.z * (fieldRand(seed,12u) - 0.5), vz = 0.0;
  float speed = mix(launch.z, launch.w, fieldRand(seed,6u));
  vec2 tilt = fieldDir(normalF.x);
  vec3 dir3 = vec3(fieldDir(theta)*tilt.x, tilt.y);
  if (shapeF.x == 6.0) {
    float height = 2.0 * ab.x - 1.0;
    vec3 radial = vec3(fieldDir(bearing) * sqrt(max(0.0,1.0-height*height)), height);
    vec3 offset = radial * originF.z * pow(ab.y, 1.0/3.0);
    startF += offset.xy; z += offset.z;
    if (cone.z > 0.0 && uField[22].y == 0.0) dir3 = vec3(fieldDir(theta)*length(radial.xy), height);
  } else if (shapeF.x == 7.0) {
    vec2 axis = fieldDir(cone.z > 0.0 ? 1.57079632679 : cone.x);
    vec3 forward = vec3(axis * tilt.x, tilt.y);
    vec3 side = vec3(-axis.y,axis.x,0.0);
    vec3 rim = side*cos(bearing) + cross(forward,side)*sin(bearing);
    vec3 ray = forward*originF.w + rim*originF.z*sqrt(ab.x);
    vec3 offset = ray*pow(ab.y, 1.0/3.0);
    startF += offset.xy; z += offset.z;
    dir3 = dot(ray,ray) > 0.0 ? normalize(ray) : forward;
  } else if (shapeF.x == 8.0) {
    startF += (ab - 0.5) * originF.zw; z += (fieldRand(seed,14u) - 0.5)*volume.w;
  }
  float startZ = z;
  vel = dir3.xy * speed;
  float dz = age, gz = 0.5 * age * age, decayZ = 1.0;
  if (normalF.z * age > 0.001) {
    decayZ = exp(-normalF.z * age); dz = (1.0-decayZ)/normalF.z; gz = (age-dz)/normalF.z;
  }
  z += dir3.z*speed*dz + normalF.y*gz;
  vz = dir3.z*speed*decayZ + normalF.y*dz;`,js=`
  if (uField[15].w > 0.0) {
    // One take per play. Repeated rows fan out in longitude instead of stacking.
    highp uint root = uint(keyF.x) | (uint(keyF.y) << 16u);
    int rows = int(uField[15].w), take = int(root % uint(uField[16].w));
    int row = take*rows + id%rows;
    float phi = 6.28318530718 * fieldRand(root,17u) + float(id/rows)*2.39996323;
    vec2 cs = fieldDir(phi);
    mat2 turn = mat2(cs, vec2(-cs.y,cs.x)) * mat2((root & 256u) == 0u ? 1.0 : -1.0,0.0,0.0,1.0);
    float offset = (fieldRand(seed,15u)-0.5)*0.16;
    float last = float(textureSize(uPath, 0).x - 1);
    float f = (u + u*(1.0-u)*offset)*last;
    int col = min(int(f),int(last)-1);
    vec3 a = pathPoint(ivec2(col,row)), b = pathPoint(ivec2(col+1,row));
    vec3 point = mix(a,b,f-float(col))*uField[22].x;
    vec3 tangent = (b-a)*(last/life)*(1.0+(1.0-2.0*u)*offset)*uField[22].x;
    point.xz = turn * point.xz; tangent.xz = turn * tangent.xz;
    vec2 bias = vec2(uField[17].w, uField[18].w + (1.0-uField[19].w)*4.0);
    posF = startF + point.xy + bias*g + drift;
    speedF = tangent.xy + bias*d;
    z = startZ + point.z;
    vz = tangent.z;
  }
  if (normalF.w != 0.0) {
    float t = (phaseBirth + cycleF*clockF.z + age*0.5)*flow.z;
    float liftZ = normalF.w*cos(dot(posF,vec2(0.9,-1.2))*flow.y+t);
    z += age*liftZ; vz += liftZ;
  }`,$s=`
  if (endF.z > 0.0) {
    vec3 motion = uField[15].xyz*axis.x + uField[16].xyz*axis.y + uField[17].xyz*(endF.z == 1.0 ? vz : z);
    axis = vec2(dot(motion,uField[18].xyz), dot(motion,uField[19].xyz));
  }`;var Vs=`
uniform vec4 uImpact; // floor, restitution, friction (zero disables), signed hop limit
vec3 flightTerms(float t, float drag) {
  if (drag*t <= .001) return vec3(t,.5*t*t,1.0);
  float decay = exp(-drag*t), d = (1.0-decay)/drag;
  return vec3(d,(t-d)/drag,decay);
}
float impactTime(float h, float v, float a, float drag, float span) {
  if (drag*span <= .001) {
    // Descending root. Use the conjugate for a downward launch to avoid cancellation.
    float det = v*v - 2.0*a*h;
    if (det < 0.0 || (v >= 0.0 && a >= 0.0)) return -1.0;
    float speed = sqrt(det);
    return v < 0.0 ? 2.0*h/(speed-v) : (v+speed)/(-a);
  }
  if (a > 0.0 && v < 0.0) span = min(span,log(1.0-v*drag/a)/drag);
  if (h + dot(vec2(v,a),flightTerms(span,drag).xy) >= 0.0) return -1.0;
  // Exponential drag has no quadratic root. Bracket the first descending crossing
  // on the exact trajectory; no integration, frame clock or previous position.
  // A bracket independent of the requested age keeps landed particles exactly still.
  if (a > 0.0 && v < 0.0) span = log(1.0-v*drag/a)/drag;
  else {
    span = .125;
    for (int i=0; i<10; ++i) {
      if (h + dot(vec2(v,a),flightTerms(span,drag).xy) < 0.0) break;
      span *= 2.0;
    }
  }
  float lo = 0.0;
  for (int j=0; j<12; ++j) {
    float t = .5*(lo+span);
    if (h + dot(vec2(v,a),flightTerms(t,drag).xy) >= 0.0) lo = t; else span = t;
  }
  return span;
}`,Us=`
  if (uImpact.z > 0.0) {
    float floorY = uImpact.x;
    if (uField[15].w > 0.0) {
      // The recorded rebounds are relative to zero. Settle the emitter offset too.
      posF.y += (floorY-startF.y)*smoothstep(0.0,.32,u);
    } else if (flow.w == 0.0 && orbit == 0.0 && curves.y == 0.0) {
      vec3 p = vec3(startF.x,max(startF.y,floorY),startZ);
      vec3 v = vec3(vel,dir3.z*speed);
      float left = age;
      posF.y += max(0.0, floorY-startF.y);
      for (int hop=0; hop<=3; ++hop) {
        float hit = impactTime(max(0.0,p.y-floorY),v.y,acc.y,cone.w,left);
        bool flying = hit < 0.0 || hit > left;
        if (flying && hop == 0) break;
        float span = flying ? left : hit;
        vec3 xy = flightTerms(span,cone.w), depth = flightTerms(span,normalF.z);
        p.xy += v.xy*xy.x + acc*xy.y;
        p.z += v.z*depth.x + normalF.y*depth.y;
        v.xy = v.xy*xy.z + acc*xy.x;
        v.z = v.z*depth.z + normalF.y*depth.x;
        if (!flying) {
          left -= hit;
          p.y = floorY;
          v.y = max(0.0,-v.y*uImpact.y);
          v.xz *= 1.0-uImpact.z;
          if (float(hop) < abs(uImpact.w) && v.y*v.y >= -.004*acc.y) continue;
          if (uImpact.w < 0.0) return;
          if (uImpact.w == 0.0) {
            if (left >= .09) return;
            alphaF *= 1.0-left/.09; radius *= .48; aspectF = 3.0+left*44.0;
          }
          v = vec3(0.0);
        }
        posF = p.xy; z = p.z; speedF = v.xy; vz = v.z;
        break;
      }
    }
    posF.y = max(posF.y,floorY);
  }`;function ua(e,t=!1){return`
uniform highp vec4 uField[${ca/4}];${e?Ds:""}${t?Vs:""}
float fieldRand(uint seed, uint lane) {
  highp uint h = seed + lane * 2654435761u;
  h = (h ^ (h >> 16u)) * 2246822507u;
  h = (h ^ (h >> 13u)) * 3266489909u;
  highp float r = float((h ^ (h >> 16u)) >> 8u);
  highp float inv = 16777216.0;
  return r / inv;
}
// Curl of a travelling sum of three oblique sine potentials. Each velocity is perpendicular
// to its wave vector, so the field stirs without piling particles up at stationary sinks.
vec2 fieldCurl(vec2 p, float t) {
  vec3 waves = cos(vec3(p.x + 0.7*p.y + t, 1.6*p.y - 0.4*p.x - 1.3*t, 2.3*p.x - 1.8*p.y + 0.6*t));
  return vec2(0.7,-1.0)*waves.x*0.52 + vec2(1.6,0.4)*waves.y*0.33 + vec2(-1.8,-2.3)*waves.z*0.12;
}
vec2 fieldDir(float a) { return vec2(cos(a), sin(a)); }
void fieldMark(int id, out vec4 a0, out vec4 a1, out vec4 a2, out vec4 a3, out vec4 a4) {
  a0 = vec4(0.0); a1 = a0; a2 = a0; a3 = a0; a4 = a0;
  highp vec4 clockF = uField[0], keyF = uField[1];
  highp uint kx = uint(keyF.x), ky = uint(keyF.y), uid = uint(id);
  highp uint seed = (kx | (ky << 16u)) ^ (uid * 747796405u);
  // Hash the birth phase so any prefix (adaptive budget or Canvas) covers the whole window.
  float birth = clockF.w * fieldRand(seed, 0u);
  float phaseBirth = birth;
  float cycleF = 0.0;
  if (clockF.z > 0.0) {
    cycleF = floor((clockF.y - birth) / clockF.z);
    if (cycleF < 0.0 && (keyF.z == 0.0 || uField[20].y > 0.0)) return;
    birth += cycleF * clockF.z;
    if (keyF.z > 0.0) cycleF = mod(cycleF, keyF.z);
  } else if (birth > clockF.y) return;
  highp uint cyc = uint(cycleF);
  seed ^= cyc * 2891336453u;
  vec4 launch = uField[4], cone = uField[5], forceF = uField[6], flow = uField[7];
  float life = mix(launch.x, launch.y, fieldRand(seed, 1u));
  if (clockF.z > 0.0) life = min(life, clockF.z);
  float age = clockF.x - birth;
  if (age < 0.0 || age >= life) return;
  float u = age / life;
  float phase = u * 16.0;
  int cell = min(15, int(phase));
  int ix = 23 + cell * 2;
  vec4 paintF = mix(uField[ix], uField[ix+2], phase - float(cell));
  vec2 curves = mix(uField[ix+1].xy, uField[ix+3].xy, phase - float(cell));
  vec4 originF = uField[2], shapeF = uField[3];
  vec2 ab = vec2(fieldRand(seed,2u), fieldRand(seed,3u));
  vec2 startF = originF.xy;
  float bearing = fieldRand(seed,4u) * 6.28318530718;
  if (shapeF.x >= 1.0 && shapeF.x <= 3.0) {
    bearing = mix(shapeF.y,shapeF.z,ab.x);
    startF += fieldDir(bearing) * originF.z * (shapeF.x == 1.0 ? sqrt(ab.y) : 1.0);
  } else if (shapeF.x == 4.0) startF += (ab - 0.5) * originF.zw;
  else if (shapeF.x == 5.0) startF += ab.x * originF.zw;
  float theta = cone.x + bearing * cone.z + (fieldRand(seed,5u) - 0.5) * cone.y;
  vec2 vel = fieldDir(theta) * mix(launch.z, launch.w, fieldRand(seed,6u));${e?Ns:""}
  vec2 acc = forceF.xy + shapeF.w * fieldDir(cone.z > 0.0 ? bearing : theta);
  float d = age, g = 0.5 * age * age, decay = 1.0;
  if (cone.w * age > 0.001) {
    decay = exp(-cone.w * age); d = (1.0 - decay) / cone.w; g = (age - d) / cone.w;
  }
  vec2 travel = vel*d + acc*g;
  vec2 drift = vec2(0.0);
  vec2 speedF = vel*decay + acc*d;
  if (flow.x != 0.0) {
    float t0 = phaseBirth + cycleF * clockF.z;
    for (int j = 0; j < 3; ++j) {
      float q = (float(j)+0.5)/3.0;
      vec2 forceV = flow.x * fieldCurl((startF + travel*q + drift)*flow.y, (t0 + q*age)*flow.z);
      drift += forceV * (age/3.0);
      if (j == 2) speedF += forceV;
    }
  }
  vec2 posF = startF + travel + drift;${e?js:""}
  vec4 orbitF = uField[8];
  float orbit = mix(orbitF.x,orbitF.y,fieldRand(seed,7u));
  if (orbit != 0.0) {
    vec2 cs = fieldDir(orbit * age);
    mat2 turn = mat2(cs, vec2(-cs.y,cs.x));
    posF = turn * posF;
    speedF = turn * speedF + orbit * vec2(-posF.y,posF.x);
  }
  posF = mix(posF, orbitF.zw, curves.y);
  if (flow.w > 0.0 && startF.y >= forceF.w && posF.y < forceF.w) { posF.y = forceF.w; speedF.y = 0.0; }
  vec4 sizes = uField[9], spinF = uField[10], artF = uField[11], styleF = uField[12], endF = uField[13];
  float radius = mix(sizes.x,sizes.y,fieldRand(seed,8u));
  radius *= curves.x * endF.y * (1.0 + (styleF.w - 1.0)*clamp((0.8-radius)*2.0,0.0,1.0));
  float fade = paintF.w * endF.x;
  float alphaF = fade * styleF.x;
  if (styleF.z > 0.0 && fade > 0.003 && fade < 1.0) {
    float weight = pow(fade,styleF.z); radius *= sqrt(weight); alphaF /= weight;
  }
  if (alphaF <= 0.003 || radius <= 0.0) return;
  float aspectF = mix(sizes.z,sizes.w,fieldRand(seed,9u));${t?Us:""}
  vec2 axis = endF.z == 1.0 ? speedF : posF;${e?$s:""}
  float rot = mix(spinF.x,spinF.y,fieldRand(seed,10u)) + age*mix(spinF.z,spinF.w,fieldRand(seed,11u));
  vec2 facing = keyF.w > 0.0 ? fieldDir(endF.w) : endF.z == 0.0 ? fieldDir(rot) : dot(axis,axis) > 0.0 ? normalize(axis) : vec2(1.0,0.0);
  vec4 baseF = uField[14];
  vec3 fx = uField[18].xyz, fy = uField[19].xyz;
  ${e?"":"float z = forceF.z * (fieldRand(seed,12u) - 0.5);"}
  a0 = vec4(baseF.xyz + baseF.w * (uField[15].xyz*posF.x + uField[16].xyz*posF.y + uField[17].xyz*z), artF.x);
  a1 = vec4((fx*facing.x + fy*facing.y)*radius*baseF.w*aspectF,artF.y);
  a2 = vec4((fy*facing.x - fx*facing.y)*radius*baseF.w,artF.z);
  a3 = vec4(paintF.rgb,alphaF);
  a4 = vec4(styleF.y,artF.w,fieldRand(seed,13u),u);
}`}var Ws=ua(!1),Bs=ua(!0),Hs=ua(!0,!0);function fa(e){let{taps:t=1,channels:n,symmetric:r}=e;if(!Number.isInteger(t)||t<1||t>16||r&&t===1)throw new Error(`Shape "${e.name}": use 1..16 warp taps, at least two for symmetric blur`);if(n&&(n.length!==3||!n.every(o=>Number.isFinite(o)&&Math.abs(o)<=16)))throw new Error(`Shape "${e.name}": use three warp channel scales in -16..16`);return t===1&&!n?"":`:${t}${r?"s":""}:${n?.join(",")??""}`}function Gs(e){if(!fa(e))return["","texture(uScene, clamp(st + off * vec2(uViewport.y / uViewport.x, 1.0), 0.0, 1.0))"];let{taps:t=1,channels:n,symmetric:r}=e,o=n?Math.max(...n.map(Math.abs)):1,a=t===1?"1.0":r?`2.0 * float(i) / ${t-1}.0 - 1.0`:`float(i) / ${t-1}.0`,s=l=>`texture(uScene, clamp(st + delta * float(${l}), 0.0, 1.0)).rgb`,i=n?`vec3(${s(n[0])}.r, ${s(n[1])}.g, ${s(n[2])}.b)`:s(1);return[`vec2 stepUV = off * vec2(uViewport.y / uViewport.x, 1.0) * min(1.0, 0.25 / max(0.00001, far * float(${o})));
  vec3 summed = vec3(0.0);
  for (int i = 0; i < ${t}; ++i) {
    vec2 delta = stepUV * (${a});
    summed += ${i};
  }
  `,`vec4(summed / ${t}.0, 1.0)`]}var Ie=20,He=12,Yc=`uniform vec2 uPull; // x: own-size pull (0 for layers lying on the ground), y: 1 when the effect stands on a floor
out vec3 vfxWorld; out vec2 vfxZW; flat out vec3 vfxOwn;
#define VFX_PULL(world, size) vfxWorld = world; vfxZW = gl_Position.zw; vfxOwn = vec3(uPull.x * (size), projectionMatrix[2][2], projectionMatrix[2][3]);
`,Zc=`
#ifdef VFX_SOFT
uniform highp sampler2D uSceneDepth;
uniform vec3 uSoft; // camera near, far, fade distance in world units (0 for screen and ground layers)
uniform vec4 uContactViewport;
float vfxDistance(float z) {
  if (isOrthographic) return mix(uSoft.x, uSoft.y, z);
  return uSoft.x * uSoft.y / mix(uSoft.y, uSoft.x, z);
}
float vfxContact() {
  if (uSoft.z <= 0.0) return 1.0;
  vec2 uv = (gl_FragCoord.xy - uContactViewport.xy) / uContactViewport.zw;
  float z = texture(uSceneDepth, uv).x;
  // The visibility bias is not a displacement: fade at the particle's actual plane.
  if (z >= 1.0) return 1.0;
  return smoothstep(0.0, uSoft.z, vfxDistance(z) - vfxDistance(gl_FragCoord.z));
}
#endif
#ifdef VFX_EMISSIVE
uniform float uEmissiveGain;
#endif
`,Qc=`uniform vec4 uFloor; // xyz: the ground's normal, w: height of the effect's floor along it
uniform vec2 uPull;
in vec3 vfxWorld; in vec2 vfxZW; flat in vec3 vfxOwn;
float vfxDepth() {
  vec3 back = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 ray = isOrthographic ? -back : normalize(vfxWorld - cameraPosition);
  float pull = vfxOwn.x;
  if (uPull.y > 0.5) {
    float below = uFloor.w - dot(vfxWorld, uFloor.xyz);
    float steep = -dot(ray, uFloor.xyz);
    // Along the ray to where it meets the floor, as a distance in view depth. Below about 10 degrees the floor is
    // seen nearly edge-on and the distance runs away, so it is capped there.
    if (below > 0.0 && steep > 0.0) pull = max(pull, below / max(steep, 0.17) * dot(ray, -back));
  }
  pull += 0.003 * max(abs(vfxZW.y), 1.0);
  vec2 near = vfxZW + vfxOwn.yz * pull;
  return (near.y > 1e-6 ? clamp(near.x / near.y, -1.0, 1.0) : -1.0) * 0.5 + 0.5;
}
#define VFX_DEPTH gl_FragDepth = vfxDepth();
`,Jc="length(vec3(uViewProj[0][1], uViewProj[1][1], uViewProj[2][1])) / length(vec3(uViewProj[0][0], uViewProj[1][0], uViewProj[2][0]))",At=(e,t,n=!1)=>e==="gl2"?`#version 300 es
precision highp float;
precision highp int;
${t==="vs"?`uniform mat4 uViewProj;
#define VFX_VIEWPROJ uViewProj
#define VFX_ASPECT (${Jc})
#define VFX_PULL(world, size)
`:`out vec4 vfxFrag;
#define VFX_DEPTH
`}`:t==="vs"?`#define VFX_VIEWPROJ (projectionMatrix * viewMatrix)
#define VFX_ASPECT abs(projectionMatrix[1][1] / projectionMatrix[0][0])
${n?Yc:`#define VFX_PULL(world, size)
`}`:`layout(location = 0) out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
${n?Qc:`#define VFX_DEPTH
`}${Zc}`,qs=(e,t,n)=>`#if defined(VFX_SCREEN)
  { vec3 s = clamp(${t}, 0.0, 1.0); ${e} = vec4(s * a, a * dot(s, VFX_LUMA)); }
#elif defined(VFX_MULTIPLY)
  { vec3 s = clamp(${t}, 0.0, 1.0); ${e} = vec4(1.0 - a + a * s, a * (1.0 - dot(s, VFX_LUMA))); }
#else
  if (uLight.x < 0.5) ${e} = vec4(${t} * a, a * (1.0 - add));
  else ${e} = vfxLit(${t}, a, add, ${n});
#endif`,qr=e=>e==="multiply"?"VFX_MULTIPLY":e==="screen"?"VFX_SCREEN":null,tn=(e,t)=>t===null?e:e.replace(`
`,`
#define ${t}
`),rr=(e,t="1.0")=>e==="gl2"?qs("vfxFrag","rgb",t):`pc_fragColor = sRGBTransferEOTF(vec4(max(rgb, 0.0), 1.0));
  #ifdef VFX_SOFT
    a *= vfxContact();
  #endif
  #if defined(VFX_EMISSIVE) && !defined(VFX_MULTIPLY) && !defined(VFX_SCREEN)
    pc_fragColor.rgb *= mix(1.0, uEmissiveGain, add);
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  ${qs("pc_fragColor","pc_fragColor.rgb",t)}`,Ks=`
  int vid = gl_VertexID % 6;
  vec2 corner = vec2((vid == 1 || vid >= 4) ? 1.0 : -1.0, (vid == 2 || vid == 3 || vid == 5) ? 1.0 : -1.0);`,Mn=`
uniform vec4 uStyle; // x: art pixel size in device pixels (0 off), y: edge softness, z: outline width, w: viewport height in device pixels
uniform vec4 uInk;   // rgb: outline colour
const float BAYER[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
float bayer4(vec2 p) {
  ivec2 i = ivec2(mod(p, 4.0));
  return (BAYER[i.x + i.y * 4] + 0.5) / 16.0;
}
vec2 pixelUv(vec2 uv) {
  if (uStyle.x < 0.5) return uv;
  vec2 d = (floor(gl_FragCoord.xy / uStyle.x) + 0.5) * uStyle.x - gl_FragCoord.xy;
  return uv + dFdx(uv) * d.x + dFdy(uv) * d.y;
}
float pixelAlpha(float a) {
  if (uStyle.x < 0.5) return a;
  // Pixel art fades in three steps: solid, a checkerboard, gone. A finer dither turns thin shapes into stray dots.
  float q = a < 0.2 ? 0.0 : (a < 0.6 ? 0.5 : 1.0);
  return step(bayer4(floor(gl_FragCoord.xy / uStyle.x)), q * 1.02 - 0.01);
}
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return v;
}
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
const vec3 VFX_LUMA = vec3(0.2126, 0.7152, 0.0722);
// The light path (render/gl2, DrawOptions.hdr) draws every item twice. x: 0 the usual output (all a renderer that
// never sets this gets), 1 the body pass, 2 the light pass. y: emissive gain.
uniform vec4 uLight;
// Body pass: the item without its light share, laid over the picture as always. Light pass: that share alone, as
// linear light for a float target, lifted by the gain and more where the colour is bright, with the item's plain
// coverage in alpha so that what is drawn later in front still hides light behind it. Coverage is authored for
// display: taken as it is, every soft falloff would grow a wide grey skirt in linear light, and fully decoded (a to
// the power 2.2) the light would only be as wide as before. The power 1.5 lies between: the body of a glow fills
// out and its rim still fades to nothing.
vec4 vfxLit(vec3 rgb, float a, float add, float hot) {
  float cover = a * (1.0 - add);
  if (hot <= 0.0) return uLight.x < 1.5 ? vec4(rgb * a, cover) : vec4(0.0, 0.0, 0.0, cover);
  float s = clamp(add, 0.0, 1.0);
  if (uLight.x < 1.5) return vec4(rgb * (a * (1.0 - s)), cover);
  vec3 lin = pow(max(rgb, 0.0), vec3(2.2));
  return vec4(lin * (s * a * sqrt(a) * (1.0 + uLight.y * (0.25 + dot(lin, VFX_LUMA)) * hot)), cover);
}
uniform vec4 uClipA;  // clip area: xy centre in host x and y, zw half width and half height (a circle's radius is z)
uniform vec4 uClipB;  // x: width of the soft edge in host units, y: 1 keeps the outside, z: 0 no clip, 1 box, 2 circle, w: 1 with a mask
uniform vec4 uClipUv; // the mask over the box: texture uv = xy + (place in the box, 0..1 along host x and y) * zw
uniform sampler2D uClipMask;
in vec3 vfxClipH;     // host x and y of this fragment, homogeneous: x / z, y / z
/** How much of this fragment the play's clip area keeps, 0..1; exactly 1 with no clip. Call before any discard. */
float vfxClip() {
  if (uClipB.z < 0.5) return 1.0;
  vec2 p = vfxClipH.xy / max(vfxClipH.z, 1e-6);
  // Pixel themes: decide each art pixel whole, at its centre, so a clipped edge stays on the theme's grid.
  if (uStyle.x > 0.5) {
    vec2 d = (floor(gl_FragCoord.xy / uStyle.x) + 0.5) * uStyle.x - gl_FragCoord.xy;
    p += dFdx(p) * d.x + dFdy(p) * d.y;
  }
  vec2 q = p - uClipA.xy;
  vec2 e = abs(q) - uClipA.zw;
  float dist = uClipB.z > 1.5 ? length(q) - uClipA.z : length(max(e, 0.0)) + min(max(e.x, e.y), 0.0);
  // A point on screen whose line of sight meets the effect's plane only behind the camera lies in no area.
  if (vfxClipH.z <= 0.0) dist = 1e4;
  // The soft edge is centred on the area's edge; with none, the edge itself still counts as inside.
  float k = uClipB.x > 0.0 ? 1.0 - smoothstep(-0.5 * uClipB.x, 0.5 * uClipB.x, dist) : step(dist, 0.0);
  if (uClipB.w > 0.5 && k > 0.0) k *= textureLod(uClipMask, uClipUv.xy + (q / (2.0 * max(uClipA.zw, vec2(1e-6))) + 0.5) * uClipUv.zw, 0.0).a;
  return uClipB.y > 0.5 ? 1.0 - k : k;
}
`;function Ys(e,t=!1,n=!1){return da(e,t,!0,n)}var or={header:At,COMMON_FS:Mn,emit:rr};function da(e,t=!1,n=!1,r=!1){return`${At(e,"vs",t)}
${n?r?e==="three"?Hs:Bs:Ws:"in vec4 a0; in vec4 a1; in vec4 a2; in vec4 a3; in vec4 a4;"}
uniform vec4 uStyle; // x: art pixel size in device pixels (0 off), w: viewport height in device pixels
out vec3 vSheetPos; flat out vec3 vSheetCenter;
flat out vec4 vSheetU; flat out vec3 vSheetV;
out vec2 vUV; flat out vec4 vColor; flat out vec4 vA; flat out vec4 vB; out vec3 vfxClipH;
void main() {${Ks}${n?`
  vec4 a0, a1, a2, a3, a4;
  fieldMark(gl_InstanceID, a0, a1, a2, a3, a4);
  if (a3.w <= 0.003) { gl_Position = vec4(2.0,2.0,2.0,1.0); return; }`:""}
  ${n&&r&&e==="gl2"?`if (uField[22].w > 0.0 && uViewProj[2][2] == -1.0 && uViewProj[2][3] == 0.0) a0.z = uField[14].z;
  `:""}vUV = corner;
  vColor = a3;
  vA = vec4(a0.w, a1.w, a2.w, a4.x);
  vB = a4;
  vec3 U = a1.xyz, V = a2.xyz;
  vec4 c = VFX_VIEWPROJ * vec4(a0.xyz, 1.0);
  if (uStyle.x > 0.5 && uStyle.w > 0.5) {
    // Pixel themes: a mark thinner than one art pixel would fall between pixel centres and break into dots.
    // Widen it on screen to just over one art pixel, so thin streaks stay unbroken lines.
    vec2 halfPx = vec2(uStyle.w * VFX_ASPECT, uStyle.w) * 0.5;
    vec4 eu = VFX_VIEWPROJ * vec4(a0.xyz + U, 1.0);
    vec4 ev = VFX_VIEWPROJ * vec4(a0.xyz + V, 1.0);
    float pu = length((eu.xy / eu.w - c.xy / c.w) * halfPx);
    float pv = length((ev.xy / ev.w - c.xy / c.w) * halfPx);
    float need = uStyle.x * 0.8;
    if (pu > 1e-4 && pu < need) U *= need / pu;
    if (pv > 1e-4 && pv < need) V *= need / pv;
  }
  vec3 world = a0.xyz + U * corner.x + V * corner.y;
  vSheetPos = world; vSheetCenter = a0.xyz;
  vSheetU = vec4(U, 1.0); vSheetV = V;
  if (a0.w == 12.0) {
    // Orient the local normal towards the camera, even for a y-down projection.
    vec4 dn = VFX_VIEWPROJ * vec4(cross(U, V), 0.0);
    vSheetU.w = dn.z * c.w > dn.w * c.z ? -1.0 : 1.0;
  }
  gl_Position = VFX_VIEWPROJ * vec4(world, 1.0);
  ${e==="gl2"?`gl_Position.z = 0.0;
  `:""}vfxClipH = vec3(world.xy, 1.0);
  VFX_PULL(world, min(length(U), length(V)))
}`}function ha(e,t=!1,n=""){return`${At(e,"fs",t)}
in vec2 vUV; flat in vec4 vColor; flat in vec4 vA; flat in vec4 vB;
${Mn}
uniform sampler2D uTex; // picture marks: the item's picture, uploaded premultiplied
uniform vec4 uTexUv;    // its region: uv of the top left corner, then width and height
${_s}${n}
const float R = 0.86;
float sdMark(int s, vec2 p, float k, float rnd) {
  vec2 q = abs(p);
  if (s == 0) return length(p) - R;
  if (s == 2) { float w = R * clamp(k, 0.04, 1.0) * 0.5; return abs(length(p) - (R - w)) - w; }
  if (s == 3) return max(q.x, q.y) - R * 0.84;
  if (s == 4) return (q.x + q.y - R) * 0.7071;
  if (s == 5) {
    float h = p.x > 0.4 ? sqrt(max(0.0, 1.0 - pow((p.x - 0.4) / 0.5, 2.0))) : pow(clamp((p.x + 0.96) / 1.36, 0.0, 1.0), 1.4);
    return q.y - R * h;
  }
  if (s == 6) { float e = sqrt(q.x) + sqrt(q.y); return (e * e - R) * 0.5; }
  if (s == 7) return max(-p.x - 0.56, dot(vec2(p.x - 0.86, q.y), vec2(0.4092, 0.9124)));
  if (s == 8) {
    float ang = dot(p, p) > 1e-12 ? atan(p.y, p.x) : 0.0;
    float lump = 0.76 + 0.1 * sin(ang * 3.0 + rnd * 40.0) + 0.07 * sin(ang * 5.0 - rnd * 23.0) + 0.05 * sin(ang * 8.0 + rnd * 11.0);
    return length(p) - R * lump;
  }
  if (s == 9) return length(vec2(p.x, q.y + 0.62)) - 1.0525;
  if (s == 10) {
    float h = p.x > 0.36 ? sqrt(max(0.0, 0.25 - (p.x - 0.36) * (p.x - 0.36))) : 0.5 * pow(clamp((p.x + 0.9) / 1.26, 0.0, 1.0), 0.8);
    return q.y - h;
  }
  if (s == 11) return min(max(q.x - R, q.y - 0.27), max(q.y - R, q.x - 0.27));
  return length(p) - R;
}
float thick(int s, float k) {
  if (s == 2) return R * clamp(k, 0.04, 1.0) * 0.5;
  if (s == 11) return 0.27;
  if (s == 6) return 0.22;
  if (s == 5 || s == 10) return 0.45;
  if (s == 7) return 0.4;
  return R;
}
void main() {
  VFX_DEPTH
  vec2 uv = pixelUv(${n?"vfxSurface(vUV)":"vUV"});
  int shape = int(vA.x + 0.5);
  float soft = vA.y, add = vA.w, outline = vB.y;
  vec3 rgb = vColor.rgb;
  float a;
  if (shape == 12) {
    // A picture of the game's own (PICTURE_MARK in core/frame.ts), filling the quad, top row at the mark's up side.
    // Sampled premultiplied so its edges filter cleanly, then turned back into straight colour; float 11 tints it.
    vec4 t = uSheet[0].x > 0.0 ? sheetPixel(uv, vA.y) : textureLod(uTex, uTexUv.xy + vec2(uv.x * 0.5 + 0.5, 0.5 - uv.y * 0.5) * uTexUv.zw, 0.0);
    rgb = t.a > 0.0 ? t.rgb / t.a : vec3(0.0);
    if (vA.z > 0.5) rgb *= vColor.rgb;
    a = t.a;
  } else if (shape == 1) {
    float r = clamp(1.0 - length(uv), 0.0, 1.0);
    a = r * r * (3.0 - 2.0 * r);
    a *= a;
  } else {
    float d = sdMark(shape, uv, vA.z, vB.z);
    float aa = fwidth(d) * 0.75 + 0.0005;
    // A soft edge may eat at most half of the mark's own thickness, so thin marks keep a solid centre in soft themes.
    float w = max(aa, min(soft * 0.5, thick(shape, vA.z) * 0.5));
    a = 1.0 - smoothstep(-2.0 * w, 0.0, d);
    // Pixel themes: hard edges, as shapes have (fill, inked). Every fragment of an art pixel reads the same uv, so a
    // soft edge there is a step wherever a 2x2 quad straddles two art pixels: holes and a checker fringe inside the mark.
    if (uStyle.x > 0.5) a = step(d, 0.0);
    if (outline > 0.0) rgb = mix(rgb, uInk.rgb, uStyle.x > 0.5 ? step(-outline, d) : smoothstep(-outline - aa, -outline + aa, d));
  }
  a = pixelAlpha(a * vColor.a * vfxClip());${n?`
  vfxShade(rgb, a);`:""}
  if (a < 0.002) discard;
  ${rr(e)}
}`}function Zs(e,t=!1){return`${At(e,"vs",t)}
in vec4 b0; in vec4 b1; in vec4 b2;
out vec4 vR; out vec4 vColor; out float vAdd; out vec3 vfxClipH;
void main() {
  vR = b1;
  vColor = b2;
  vAdd = b0.w;
  gl_Position = VFX_VIEWPROJ * vec4(b0.xyz, 1.0);
  vfxClipH = vec3(b0.xy, 1.0);
  VFX_PULL(b0.xyz, 0.0)
}`}function Qs(e,t=!1){return`${At(e,"fs",t)}
in vec4 vR; in vec4 vColor; in float vAdd;
${Mn}
void main() {
  VFX_DEPTH
  float v = abs(vR.y);
  float aa = fwidth(v) * 0.75 + 0.0005;
  float w = max(aa, vR.z * 0.5);
  float a = 1.0 - smoothstep(1.0 - 2.0 * w, 1.0, v);
  vec3 rgb = vColor.rgb;
  if (uStyle.z > 0.0 && vAdd < 0.5) rgb = mix(rgb, uInk.rgb, smoothstep(1.0 - uStyle.z * 1.6 - aa, 1.0 - uStyle.z * 1.6 + aa, v));
  float add = vAdd;
  a = pixelAlpha(a * vColor.a * vfxClip());
  if (a < 0.002) discard;
  // Light path: a ribbon (a bolt, a beam, a trail) burns hottest along its spine and keeps its colour on the flanks.
  ${rr(e,"0.35 + 2.4 * pow(1.0 - min(v, 1.0), 3.0)")}
}`}function Xr(e,t=!1){return`${At(e,"vs",t)}
uniform vec4 uPos; // xyz centre; w: 1 when in clip space (screen shapes)
uniform vec3 uU; uniform vec3 uV;
// Screen shapes: from a point on screen (clip x, y, 1) to where its line of sight meets the plane of the effect, as
// homogeneous host x, y (see screenToPlane). A projective map, so it interpolates exactly across the screen.
uniform mat3 uClipM;
out vec2 vUV; out vec3 vfxClipH;
void main() {${Ks}
  vUV = corner;
  vec3 world = uPos.xyz + uU * corner.x + uV * corner.y;
  gl_Position = uPos.w > 0.5 ? vec4(world.xy, 0.0, 1.0) : VFX_VIEWPROJ * vec4(world, 1.0);
  vfxClipH = uPos.w > 0.5 ? uClipM * vec3(world.xy, 1.0) : vec3(world.xy, 1.0);
  VFX_PULL(world, min(length(uU), length(uV)))
}`}var Js=e=>Object.keys(e.params).map((t,n)=>`#define p_${t} uP${Math.floor(n/4)}.${"xyzw"[n%4]}`).join(`
`),ei=`
in vec2 vUV;
uniform vec4 uP0; uniform vec4 uP1; uniform vec4 uP2; uniform vec4 uP3;
uniform vec4 uC0; uniform vec4 uC1; uniform vec4 uC2; // rgb: the three colours; w: play seed, half-width, half-height
uniform vec4 uT; // x: seconds since the layer began, y: u 0..1, z: seed 0..1, w: alpha
uniform vec4 uQ; // x: light share, y: quad width over height, zw: anchor for screen shapes
#define T uT.x
#define U uT.y
#define SEED uT.z
#define PLAY uC0.w
#define SIZE vec2(uC1.w, uC2.w)
// Screen shapes (fx.post) only: the length of one effect unit at the effect, in the round coordinates
// (uv - ANCHOR) * vec2(ASPECT, 1.0), where the screen is 2 high. Divide by it to work in effect units.
#define UNIT uC2.w
#define ASPECT uQ.y
#define ANCHOR uQ.zw
#define c0 uC0.rgb
#define c1 uC1.rgb
#define c2 uC2.rgb
#define EDGE uStyle.y
#define INK uInk.rgb
// Pixel themes: the size of one art pixel in the shape's own coordinates (the quad is 2 high); 0 in other themes.
// Every fragment of an art pixel gets the same uv there, so fill() and stroke() decide each art pixel whole, and a
// line is never thinner than one art pixel (a thinner one would break into dots).
#define PIXEL (uStyle.x > 0.5 ? length(vec2(dFdx(vUV.y), dFdy(vUV.y))) * uStyle.x : 0.0)
/** fill() for a detail about s times the size of the quad (0.2 for a small mark inside a large shape): its edge softens in proportion to the detail. */
float fillw(float d, float s) {
  if (uStyle.x > 0.5) return step(d, 0.0);
  float w = max(fwidth(d) * 0.75 + 0.0005, EDGE * 0.12 * s);
  return 1.0 - smoothstep(-2.0 * w, 0.0, d);
}
/** Coverage of a filled region from its signed distance (negative inside), with the theme's edge softness. */
float fill(float d) { return fillw(d, 1.0); }
/** Coverage of a line of half-width w around distance 0. The soft edge takes at most half the line, so its centre stays solid. */
float stroke(float d, float w) {
  if (uStyle.x > 0.5) return step(abs(d), max(w, 0.5 * PIXEL));
  float s = max(fwidth(d) * 0.75 + 0.0005, min(EDGE * 0.12, w * 0.5));
  return 1.0 - smoothstep(-2.0 * s, 0.0, abs(d) - w);
}
/** Soft light falloff: 1 at d = 0, fading to 0 at d = r. */
float halo(float d, float r) { float x = clamp(1.0 - d / max(r, 1e-5), 0.0, 1.0); return x * x * (3.0 - 2.0 * x) * x; }
/** Fill with the theme's ink outline on the outer rim. */
vec3 inked(vec3 rgb, float d) {
  if (uStyle.z <= 0.0) return rgb;
  if (uStyle.x > 0.5) return mix(rgb, INK, step(-uStyle.z * 0.22, d));
  float o = uStyle.z * 0.22, aa = fwidth(d) * 0.75 + 0.0005;
  return mix(rgb, INK, smoothstep(-o - aa, -o + aa, d));
}
`;function ti(e,t,n=!1,r=""){return`${At(e,"fs",n)}
${Mn}${ei}${r}
${Js(t)}
${t.glsl}
void main() {
  VFX_DEPTH
  vec4 c = shape(pixelUv(${r?"vfxSurface(vUV)":"vUV"}));
  vec3 rgb = c.rgb;
  float add = uQ.x;
  float a = clamp(c.a, 0.0, 1.0) * uT.w * vfxClip();
  // Whole-screen layers stay smooth in pixel themes: a dithered screen tint is a grid of dots over the game.
  if (uC1.w > 0.0) a = pixelAlpha(a);${r?`
  vfxShade(rgb, a);`:""}
  if (a < 0.002) discard;
  // Light path: a layer over the whole screen (no size of its own) is a grade, not a light in the scene.
  ${rr(e,"uC1.w > 0.0 ? 1.0 : 0.0")}
}`}function ni(e,t="gl2",n=!1){let[r,o]=Gs(e);return`${At(t,"fs")}
${Mn}${ei}
uniform sampler2D uScene; ${t==="three"?"uniform vec4 uContactViewport;":"uniform vec2 uViewport;"}
${Js(e)}
${e.glsl}
void main() {
  // A clipped warp fades back to the unbent picture at the clip's edge: drawn over it with this as alpha.
  float keep = vfxClip();
  // Pixel themes bend whole blocks, so the warped picture keeps the theme's grid.
  ${t==="three"?`vec2 uViewport = uContactViewport.zw;
  vec2 fc = gl_FragCoord.xy - uContactViewport.xy;
  if (uStyle.x > 1.0) fc = (floor(fc / uStyle.x) + 0.5) * uStyle.x;`:"vec2 fc = uStyle.x > 1.0 ? (floor(gl_FragCoord.xy / uStyle.x) + 0.5) * uStyle.x : gl_FragCoord.xy;"}
  vec2 st = fc / uViewport;
  vec2 off = warp(st * 2.0 - 1.0) * uT.w;
  float far = length(off);
  if (far < 0.0002) discard;
  // Pixel themes: a bend of under half an art pixel would move only a few blocks here and there, as broken dashes.
  if (uStyle.x > 1.0 && far * uViewport.y < 0.5 * uStyle.x) discard;
  ${r||`if (far > 0.25) off *= 0.25 / far;
  `}${t==="three"?`// Render-target samples are already linear, including any HDR light.
  pc_fragColor = ${o};
  ${n?"":`#include <tonemapping_fragment>
  #include <colorspace_fragment>`}
  pc_fragColor = vec4(pc_fragColor.rgb * keep, keep);`:`vfxFrag = vec4(${o}.rgb * keep, keep);`}
}`}function ri(e,t=!1){return`${At(e,"fs",t)}
in vec2 vUV;
${Mn}
uniform sampler2D uTex; uniform vec4 uTint;
void main() {
  VFX_DEPTH
  vec4 t = texture(uTex, vec2(vUV.x * 0.5 + 0.5, 0.5 - vUV.y * 0.5));
  // Pixel themes: hard-edged letters that fade in the theme's steps. They keep the screen's own resolution, because
  // letters a few art pixels tall cannot be read.
  if (uStyle.x > 0.5) t = step(0.5, t);
  vec3 rgb = mix(uInk.rgb, uTint.rgb, t.r);
  float a = t.a * pixelAlpha(uTint.a * vfxClip());
  float add = 0.0;
  if (a < 0.002) discard;
  ${rr(e,"0.0")}
}`}var Xs=new WeakMap;function eu(e){let t=Xs.get(e);if(t!==void 0)return t;let n=`${Object.keys(e.params??{}).join(",")}\0${e.glsl}`,r=2166136261,o=2654435769;for(let a=0;a<n.length;a+=1){let s=n.charCodeAt(a);r=Math.imul(r^s,16777619),o=Math.imul(o^s,2246822507)}return r^=r>>>16,r=Math.imul(r,2246822507),r^=r>>>13,o^=o>>>16,o=Math.imul(o,3266489909),o^=o>>>13,t=`${(r>>>0).toString(16).padStart(8,"0")}${(o>>>0).toString(16).padStart(8,"0").slice(0,4)}`,Xs.set(e,t),t}function tu(e){let t=eu(e);return e.warp?`warp:${e.name}:${t}${fa(e)}`:`shape:${e.name}:${t}`}function ar(e){let t=e.kind==="shape"&&e.shape?tu(e.shape):e.kind==="field"&&e.spatial?"field3":e.kind,n=e.kind==="shape"&&e.shape?.warp?null:qr(e.blend);return n===null?t:`${t}|${n}`}function En(e){if(typeof e!="object"||e===null)return null;let t=e,n=a=>typeof a=="number"&&Number.isFinite(a)?a:0,r=0,o=0;if("naturalWidth"in t){if(t.complete!==!0)return null;r=n(t.naturalWidth)||n(t.width),o=n(t.naturalHeight)||n(t.height)}else if("videoWidth"in t){if(n(t.readyState)<2)return null;r=n(t.videoWidth),o=n(t.videoHeight)}else"displayWidth"in t?(r=n(t.displayWidth),o=n(t.displayHeight)):(r=n(t.width),o=n(t.height));return r>0&&o>0?[r,o]:null}function pa(e,t,n,r=0){let[o,a]=t,s=e.region;n[r]=(s?s[0]:0)/o,n[r+1]=(s?s[1]:0)/a,n[r+2]=(s?s[2]:o)/o,n[r+3]=(s?s[3]:a)/a}function oi(e,t,n,r){if(r.fill(0),!e||(r[0]=e.cx,r[1]=e.cy,r[2]=e.hx,r[3]=e.hy,r[4]=Math.max(0,e.soft),r[5]=e.invert?1:0,r[6]=e.circle?2:1,!e.mask||!t))return;r[7]=1,pa(e.mask,t,r,8);let o=(n[0]??1)>=0,a=(n[5]??1)>=0;o||(r[8]=(r[8]??0)+(r[10]??0),r[10]=-(r[10]??0)),a&&(r[9]=(r[9]??0)+(r[11]??0),r[11]=-(r[11]??0))}function ai(e,t,n){let r=h=>e[h]??0,o=r(0),a=r(4),s=r(8)*t+r(12),i=r(1),l=r(5),c=r(9)*t+r(13),u=r(3),f=r(7),d=r(11)*t+r(15);if(n[0]=l*d-c*f,n[1]=c*u-i*d,n[2]=i*f-l*u,n[3]=s*f-a*d,n[4]=o*d-s*u,n[5]=a*u-o*f,n[6]=a*c-s*l,n[7]=s*i-o*c,n[8]=o*l-a*i,o*(n[0]??0)+a*(n[1]??0)+s*(n[2]??0)<0)for(let h=0;h<9;h+=1)n[h]=-(n[h]??0)}var si=`#version 300 es
precision highp float;
out vec2 vSt;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vSt = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`,Gr=`#version 300 es
precision highp float;
in vec2 vSt;
out vec4 vfxFrag;
uniform sampler2D uTex;
uniform vec2 uTexel; // one texel of uTex
uniform vec4 uK;
`,sr={bright:`${Gr}void main() {
  vec3 c = 0.25 * (texture(uTex, vSt + uTexel * vec2(-0.5, -0.5)).rgb + texture(uTex, vSt + uTexel * vec2(0.5, -0.5)).rgb
    + texture(uTex, vSt + uTexel * vec2(-0.5, 0.5)).rgb + texture(uTex, vSt + uTexel * vec2(0.5, 0.5)).rgb);
  float peak = max(c.r, max(c.g, c.b));
  float k = smoothstep(uK.x, uK.x + uK.y, peak);
  vfxFrag = vec4(c * k * max(peak - uK.x * 0.5, 0.0) / max(peak, 0.0001) / (1.0 + 0.04 * peak), 1.0);
}`,down:`${Gr}void main() {
  vec3 c = texture(uTex, vSt).rgb * 0.28;
  c += (texture(uTex, vSt + uTexel * vec2(-1.0, -1.0)).rgb + texture(uTex, vSt + uTexel * vec2(1.0, -1.0)).rgb
    + texture(uTex, vSt + uTexel * vec2(-1.0, 1.0)).rgb + texture(uTex, vSt + uTexel * vec2(1.0, 1.0)).rgb) * 0.12;
  c += (texture(uTex, vSt + uTexel * vec2(-2.0, 0.0)).rgb + texture(uTex, vSt + uTexel * vec2(2.0, 0.0)).rgb
    + texture(uTex, vSt + uTexel * vec2(0.0, -2.0)).rgb + texture(uTex, vSt + uTexel * vec2(0.0, 2.0)).rgb) * 0.06;
  vfxFrag = vec4(c, 1.0);
}`,up:`${Gr}void main() {
  vec3 c = texture(uTex, vSt).rgb * 4.0;
  c += (texture(uTex, vSt + uTexel * vec2(-1.0, 0.0)).rgb + texture(uTex, vSt + uTexel * vec2(1.0, 0.0)).rgb
    + texture(uTex, vSt + uTexel * vec2(0.0, -1.0)).rgb + texture(uTex, vSt + uTexel * vec2(0.0, 1.0)).rgb) * 2.0;
  c += texture(uTex, vSt + uTexel * vec2(-1.0, -1.0)).rgb + texture(uTex, vSt + uTexel * vec2(1.0, -1.0)).rgb
    + texture(uTex, vSt + uTexel * vec2(-1.0, 1.0)).rgb + texture(uTex, vSt + uTexel * vec2(1.0, 1.0)).rgb;
  vfxFrag = vec4(c / 16.0 * uK.x, 1.0);
}`,out:`${Gr}uniform sampler2D uBloom;
float vfxRoll(float x, float k) { return x < k ? x : k + (1.0 - k) * (1.0 - exp(-(x - k) / (1.0 - k))); }
float vfxGrain(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
void main() {
  vec3 c = max(texture(uTex, vSt).rgb, 0.0) + texture(uBloom, vSt).rgb * uK.x;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < 0.00002) discard;
  // The strongest channel is rolled off and the others follow it, so a light keeps its hue as it brightens; only what
  // is far over 1 turns white.
  float base = vfxRoll(uK.w, uK.y);
  c = base + mix(c / peak, vec3(1.0), smoothstep(1.2, 7.0, peak)) * (vfxRoll(uK.w + peak, uK.y) - base);
  // What a screen blend must be given so that the assumed level becomes this colour: full light is then white on any picture.
  float under = pow(base, 1.0 / 2.2);
  c = (pow(c, vec3(1.0 / 2.2)) - under) / (1.0 - under);
  if (uK.z > 0.5) c = max(c + (vfxGrain(gl_FragCoord.xy) + vfxGrain(gl_FragCoord.xy + 71.3) - 1.0) / 255.0, 0.0);
  vfxFrag = vec4(c, 0.0);
}`};var ma=12,Kr=new WeakSet,nn=class{ox=0;oy=0;oz=0;s=1;bxx=1;bxy=0;bxz=0;byx=0;byy=1;byz=0;bnx=0;bny=0;bnz=1;fxx=1;fxy=0;fxz=0;fyx=0;fyy=1;fyz=0;lying=!1;floor=null;set(t,n,r,o,a,s,i,l,c=!1){let u=n||c?t.groundX:t.right,f=c?t.groundN:n?t.groundY:t.up,d=c?[-t.groundY[0],-t.groundY[1],-t.groundY[2]]:n?t.groundN:t.normal,h=Math.cos(o),p=Math.sin(o);return this.ox=a,this.oy=s,this.oz=i,this.s=l,this.bxx=u[0]*h+f[0]*p,this.bxy=u[1]*h+f[1]*p,this.bxz=u[2]*h+f[2]*p,this.byx=f[0]*h-u[0]*p,this.byy=f[1]*h-u[1]*p,this.byz=f[2]*h-u[2]*p,this.bnx=d[0],this.bny=d[1],this.bnz=d[2],this.lying=n&&r&&!c,r||!n&&!c?(this.fxx=this.bxx,this.fxy=this.bxy,this.fxz=this.bxz,this.fyx=this.byx,this.fyy=this.byy,this.fyz=this.byz):(this.fxx=t.right[0],this.fxy=t.right[1],this.fxz=t.right[2],this.fyx=t.up[0],this.fyy=t.up[1],this.fyz=t.up[2]),this}shift(t,n,r,o,a){let s=this.fxx===this.bxx&&this.fxy===this.bxy&&this.fxz===this.bxz&&this.fyx===this.byx&&this.fyy===this.byy&&this.fyz===this.byz;this.ox+=this.s*(this.bxx*t+this.byx*n),this.oy+=this.s*(this.bxy*t+this.byy*n),this.oz+=this.s*(this.bxz*t+this.byz*n);let i=Math.cos(r),l=Math.sin(r),c=(this.bxx*i+this.byx*l)*o,u=(this.bxy*i+this.byy*l)*o,f=(this.bxz*i+this.byz*l)*o,d=(this.byx*i-this.bxx*l)*a,h=(this.byy*i-this.bxy*l)*a,p=(this.byz*i-this.bxz*l)*a;return this.bxx=c,this.bxy=u,this.bxz=f,this.byx=d,this.byy=h,this.byz=p,s&&(this.fxx=c,this.fxy=u,this.fxz=f,this.fyx=d,this.fyy=h,this.fyz=p),this}},ir=class{marks=new Float32Array(Ie*1024);markCount=0;markLimit=1/0;verts=new Float32Array(He*1024);vertCount=0;items=[];lights=[];style=[0,1,0,0];ink=[0,0,0];art=null;blend=null;tex=null;clip=null;ground=[0,0,1];begin(){this.reach&&delete this.reach,this.volumeSlots!==void 0&&delete this.volumeSlots,this.volumeQuality&&delete this.volumeQuality,this.contact&&delete this.contact,this.deferSpatial&&delete this.deferSpatial,this.needsSpatial&&delete this.needsSpatial,this.lazyPaths&&delete this.lazyPaths,this.skipPaths&&delete this.skipPaths,this.flatParticles&&delete this.flatParticles,this.flatSolids&&delete this.flatSolids,this.spatialRibbons!==void 0&&delete this.spatialRibbons,this.markCount=0,this.vertCount=0,this.items.length=0,this.lights.length=0,this.art=null,this.blend=null,this.tex=null,this.clip=null}same(t){return(t.art??null)===this.art&&(t.blend??null)===this.blend&&(t.tex??null)===this.tex&&(t.clip??null)===this.clip}stamp(t){return this.art&&(t.art=this.art),this.blend&&(t.blend=this.blend),this.tex&&(t.tex=this.tex),this.clip&&(t.clip=this.clip),t}mark(t,n,r,o,a,s,i,l,c,u,f,d,h,p,m,y,g,v,k=0,z=0,M=0){if(!(d>.003)||!(a>0)||this.markCount>=this.markLimit)return;if((this.markCount+1)*Ie>this.marks.length){let B=new Float32Array(this.marks.length*2);B.set(this.marks),this.marks=B}let x=this.marks,w=this.markCount*Ie,S=t.s,R=Math.cos(i),L=Math.sin(i),W=a*s*S,F=a*S;x[w]=t.ox+k+S*(t.bxx*n+t.byx*r+t.bnx*o),x[w+1]=t.oy+z+S*(t.bxy*n+t.byy*r+t.bny*o),x[w+2]=t.oz+M+S*(t.bxz*n+t.byz*r+t.bnz*o),x[w+3]=l,x[w+4]=(t.fxx*R+t.fyx*L)*W,x[w+5]=(t.fxy*R+t.fyy*L)*W,x[w+6]=(t.fxz*R+t.fyz*L)*W,x[w+7]=h,x[w+8]=(t.fyx*R-t.fxx*L)*F,x[w+9]=(t.fyy*R-t.fxy*L)*F,x[w+10]=(t.fyz*R-t.fxz*L)*F,x[w+11]=p,x[w+12]=c,x[w+13]=u,x[w+14]=f,x[w+15]=d,x[w+16]=m,x[w+17]=y,x[w+18]=g,x[w+19]=v;let D=this.items[this.items.length-1];D&&D.kind==="marks"&&D.first+D.count===this.markCount&&D.lying===t.lying&&D.floor===t.floor&&this.same(D)?D.count+=1:this.items.push(this.stamp({kind:"marks",first:this.markCount,count:1,lying:t.lying,floor:t.floor})),this.markCount+=1}vert(t,n,r,o,a,s,i,l,c,u,f){if((this.vertCount+1)*He>this.verts.length){let m=new Float32Array(this.verts.length*2);m.set(this.verts),this.verts=m}let d=this.verts,h=this.vertCount*He;d[h]=t,d[h+1]=n,d[h+2]=r,d[h+3]=o,d[h+4]=a,d[h+5]=s,d[h+6]=i,d[h+7]=0,d[h+8]=l,d[h+9]=c,d[h+10]=u,d[h+11]=f;let p=this.items[this.items.length-1];p&&p.kind==="ribbon"&&p.first+p.count===this.vertCount&&this.same(p)?p.count+=1:this.items.push(this.stamp({kind:"ribbon",first:this.vertCount,count:1})),this.vertCount+=1}};function ba(e,t){return(t??e.backdrop??e.profile?.backdrop)==="auto"}function lr(e,t,n){return t==="dark"||t==="light"?t:n&&ba(e,t)?n:e.backdrop==="dark"||e.backdrop==="light"?e.backdrop:e.profile?.backdrop==="light"?"light":"dark"}function ii(e){return Math.floor(e*4+1e-9)}var Yr=class{choice;last;due(t,n){return this.last===void 0||n&&(t<this.last||ii(t)>ii(this.last))}sample(t,n){this.last=t,n===null||!Number.isFinite(n)?this.choice=void 0:this.choice===void 0?this.choice=n>=.55?"light":"dark":n>=.62?this.choice="light":n<=.48&&(this.choice="dark")}};var rn=class{count;limit;candidates;level=1;instanced=!1;schedule;at;onStop;until=1/0;constructor(t,n=0,r=!1){this.at=n,this.onStop=r,this.count=this.candidates=this.limit=t}reset(t){this.level=t,this.candidates=this.limit=this.count?Math.max(1,Math.round(this.count*t)):0}demand(t){if(!this.schedule)return this.candidates;let{period:n,emit:r,window:o,life:a,rate:s}=this.schedule,i=this.at+(this.onStop?t.stopAge:0),l=(t.age-i)*s,c=Math.min(l,o,this.onStop||t.reversed?1/0:(t.stopAge-i)*s),u=l-a;if(c<=u)return 0;let f=n===1/0?0:Math.floor(l/n)*n,d=0;for(let h=0;h<2;h++){let p=h===0?f:f-n;if(p<0&&!t.seamless||p+r<=u||p===-1/0)break;if(p>c)continue;if(r<=0)return this.candidates;let m=Math.max(0,Math.floor((u-p)*this.count/r)),y=Math.min(this.count,1+Math.floor((c-p)*this.count/r));d+=Math.max(0,y-m)}return this.instanced&&d>0?this.candidates:Math.min(this.candidates,d)}order;swaps;index(t,n,r){if(this.limit>=this.count)return t;let o=this.order??=[];if(t<o.length)return o[t];let a=this.swaps??=new Map,s=t+je(n,r,t,20973)%(this.count-t),i=a.get(s)??s;return a.set(s,a.get(t)??t),a.delete(t),o.push(i),i}};function li(e,t,n,r){let o=e.rate!==void 0,a=o?Ke(e.life):n.loop?n.dur:1/0,s=o?(e.rate??0)*a:e.count??1,i=s>0&&t>0?Math.max(1,Math.round(s*t)):0,l=new rn(i,n.at+r.delay,n.stop),c=o?a:Math.min(e.emit??0,a),u=!n.loop&&o?n.dur:1/0;return l.schedule={period:a,emit:c,window:u,life:Math.min(a,Ke(e.life)),rate:r.rate},{particles:l,period:a,emit:c,window:u}}var Pn=e=>typeof e=="number"&&Number.isFinite(e)&&e>=0?e:1/0,cr=class{average=0;streak=0;trial=0;trialCost=0;recovery=45;target;constructor(t){this.target=t}step(t,n,r){if(this.target===1/0||!(t>0)||!Number.isFinite(t))return 0;let o=Math.min(2,t*1e3/this.target);return this.average+=(o-this.average)*(this.average===0?1:.125),this.average>1.05?this.streak=Math.max(0,this.streak)+1:this.average<.9?this.streak=Math.min(0,this.streak)-1:this.streak=0,this.trial>0&&--this.trial===0&&(this.recovery=45),this.average<this.trialCost*.85&&(this.recovery=45),n&&this.streak>=6?(this.recovery=this.trial>0?Math.min(2880,this.recovery*4):45,this.trial=0,this.streak=0,-1):r&&this.streak<=-this.recovery?(this.trialCost=this.average,this.trial=45,this.streak=0,1):0}},Zr=class{effects;volumes;particles;brightness;sheetLights;target;feedback;fieldScale=1;level=1;hits=[];background=[];constructor(t){this.effects=Math.floor(Pn(t.effects));let n=Pn(t.volumes);n!==1/0&&(this.volumes=Math.floor(n)),this.particles=Math.floor(Pn(t.particles)),this.brightness=Pn(t.brightness),this.sheetLights=Math.min(14,Math.floor(Pn(t.sheetLights))),this.target=Pn(t.frameMs)||1/0,this.feedback=new cr(this.target)}building=0;admit(t,n,r){let o=this.effects-this.building,a;if(t.length>=o&&this.active(t)>=o){if(this.building||!n||n.timing!=="once"||n.category==="ambient"||n.duration>1)return;for(let s of t)if(s.alive){if(s.cyclic||s.def.category==="ambient"){a=s;break}s.def.timing==="once"&&s.def.duration>1&&(a??=s)}if(!a)return}this.building++;try{let s=r();return s.alive&&a&&this.active(t)>this.effects&&(a.evict?a.evict():a.kill()),s}finally{this.building--}}active(t){if(this.effects===1/0)return t.length;let n=0;for(let r of t)r.alive&&n++;return n}step(t){this.level+=this.feedback.step(t,this.level>.25,this.level<1)*.25}replace(t,n){if(!(this.particles===1/0&&this.target===1/0&&this.fieldScale===1))for(let r=0;r<n.length;r++){let o=n[r]?.particles;o&&(o.reset(o.instanced?this.level*this.fieldScale:this.level),this.particles!==1/0&&(o.limit=Math.min(o.limit,t[r]?.particles?.limit??0)))}}prepare(t,n=1){if(this.particles===1/0&&this.target===1/0&&n===1&&this.fieldScale===1)return;this.fieldScale=n;let{hits:r,background:o,level:a}=this,s=this.particles===0?0:Math.max(1,Math.floor(this.particles*a)),i=0,l=0,c=0;for(let d of t)for(let h of d.layers){let p=h.particles;if(!p||!p.count)continue;p.reset(p.instanced?a*n:a);let m=d.age-(p.onStop?d.stopAge:0);if(m+1e-9<p.at||m>p.until){p.limit=0;continue}p.count===1/0?l++:i+=p.limit,c++}if(s===1/0||!l&&i<=s)return;let u=i+l*Math.max(1,Math.floor(s/c))>s;i=0;for(let d of t){let h=d.cyclic||d.def.category==="ambient"?o:r;for(let p of d.layers){let m=p.particles;m?.limit&&(u&&(m.limit=m.demand(d)),m.limit&&(m.count!==1/0&&(i+=m.limit),h.push(m)))}}let f=r.length+o.length;if(l){let d=Math.max(1,Math.floor(s/f),Math.floor((s-i)/l));for(let h of[r,o])for(let p of h)p.count===1/0&&(p.limit=d);i+=d*l}if(i>s){let d=s>=f?1:0,h=s-f*d;h=this.divide(r,h,d),this.divide(o,h,d)}r.length=o.length=0}divide(t,n,r){let o=0;for(let i of t)o+=i.limit-r;if(n>=o)return n-o;let a=0,s=0;for(let i of t){a+=i.limit-r;let l=Math.floor(a*n/o);i.limit=r+l-s,s=l}return 0}finish(t){if(this.brightness===1/0)return t;let{marks:n,verts:r,lights:o,items:a}=t,s=0;for(let d of o)s+=d.intensity;for(let d of a){if(d.kind==="field"&&(s+=d.count*d.data[nr]*d.data[en]*d.data[Hr]),d.kind==="mesh"){let h=d.add>0?d.count*d.alpha*d.add:0,p=d.fallback&&d.fallback.add>0?d.fallback.t[3]*d.fallback.add:0;s+=Math.max(h,p)}d.kind==="volume"&&!d.sheet&&d.fallback.add>0&&(s+=d.fallback.t[3]*d.fallback.add),d.kind==="shape"&&d.add>0&&(s+=d.t[3]*d.add)}for(let d=0;d<t.markCount*Ie;d+=Ie)n[d+16]>0&&(s+=n[d+15]*n[d+16]);for(let d=0;d<t.vertCount*He;d+=12*He)r[d+3]>0&&(s+=r[d+11]*r[d+3]);if(!(s>this.brightness))return t;let i=this.brightness/s,l=Math.sqrt(i),c=d=>d>=1?i:d*i+(1-d)*l,u=(d,h,p)=>{let m=d[p];if(!(m>0))return;let y=c(m);d[h]=d[h]*y,d[p]=y>0?m*i/y:0};for(let d of o)d.intensity*=i;for(let d of a)d.kind==="field"&&u(d.data,en,Hr);let f=d=>{if(!(d.add>0))return;let h=c(d.add);d.kind==="mesh"?d.alpha*=h:d.t[3]*=h,d.add=h>0?d.add*i/h:0};for(let d of a)d.kind==="volume"&&!d.sheet&&f(d.fallback),d.kind==="shape"?f(d):d.kind==="mesh"&&(f(d),d.fallback&&f(d.fallback));for(let d=0;d<t.markCount*Ie;d+=Ie)u(n,d+15,d+16);for(let d=0;d<t.vertCount*He;d+=He)u(r,d+11,d+3);return t}};var ru=["tiny","small","normal","large","huge"];function ci(e){return typeof e=="number"?Number.isFinite(e)&&e>0:e!==void 0&&ru.includes(e)}function ui(e){return ci(e)?typeof e!="number"?e:e<12?"tiny":e<32?"small":e<80?"normal":e<160?"large":"huge":"normal"}function fi(e,t){return t??(e?.quality==="low"?0:e?.quality==="mid"?2:3)}function Jr(e){if(e.profile===void 0)return e;if(!e.profile||typeof e.profile!="object"||Array.isArray(e.profile))return{...e,profile:void 0};let t={...e.profile};t.view!==void 0&&!["side","top","iso","3d"].includes(t.view)&&delete t.view,t.look!==void 0&&!["game","real"].includes(t.look)&&delete t.look,t.size!==void 0&&!ci(t.size)&&delete t.size,t.quality!==void 0&&!["low","mid","high"].includes(t.quality)&&delete t.quality,t.backdrop!==void 0&&!["auto","dark","light"].includes(t.backdrop)&&delete t.backdrop,t.hideCues!==void 0&&typeof t.hideCues!="boolean"&&delete t.hideCues,t.ambient!==void 0&&(typeof t.ambient!="string"||!/^#[0-9a-f]{6}$/i.test(t.ambient))&&delete t.ambient;let n={...e,profile:t};if(t.view==="iso"&&(n.groundSquash??=.5),t.view==="top"&&(n.groundSquash??=1,Number.isFinite(n.gravity)||(n.gravity=0)),(t.backdrop==="dark"||t.backdrop==="light")&&(n.backdrop??=t.backdrop),!Number.isFinite(n.density)&&(t.size!==void 0||t.quality!==void 0)){let r=ui(t.size),o=r==="tiny"?.5:r==="small"?.75:1,a=t.quality==="low"?.5:t.quality==="mid"?.75:1;n.density=o*a}return n}function di(e,t,n){if(!t){n("OpenVFX: profile must be an object. Using the defaults.");return}for(let[r,o]of Object.entries(e)){if(o===void 0||Object.hasOwn(t,r))continue;let a=o!==null&&typeof o=="object"?"an object":String(o);n(`OpenVFX: invalid profile.${r} value "${a}". Using the default.`)}}function hi(e,t,n){let r=e.profile,o=e.gravity,a;if(Number.isFinite(o)&&!n.some(c=>Number.isFinite(c?.gravity))&&(a={gravity:o}),!r||!t.roles)return a;let s=r.look==="real"||ui(r.size)==="tiny";if(!s&&!r.hideCues)return a;let i=Object.entries(t.roles);if(!i.length)return a;r.look==="real"&&!n.some(c=>Number.isFinite(c?.saturation))&&((a??={}).saturation=.85);let l=Object.create(null);for(let[c,u]of i)(u==="ornament"&&s||u==="cue"&&r.hideCues)&&(n.some(f=>typeof f?.parts?.[c]?.off=="boolean")||(l[c]={off:!0},(a??={}).parts=l));return a}function eo(e,t,n,r,o,a){if(!t.profileHidden||!t.parts)return;let s=[],i=!1;for(let c of n){if(c.kind==="light"||c.empty||c.flash&&!t.flash||o&&(c.flash||c.warp)||c.warp&&!a&&!c.fallbackShape)continue;let u=c.name,f=u===void 0?void 0:t.parts[u];if(!(f?.opacity===0||f?.size===0)&&!((c.kind==="sprites"||c.kind==="field"||c.kind==="sim"||c.kind==="mesh")&&(!r||f?.density===0))){if(!f?.off||u===void 0)return;Object.hasOwn(t.profileHidden,u)&&(e.roles?.[u]==="cue"&&(i=!0),s.push(u))}}if(!s.length)return;let l={...t.parts};for(let c of s)(!i||e.roles?.[c]==="cue")&&(l[c]={...l[c],off:!1});return{...t,parts:l,profileHidden:void 0}}function Ft(e,t,n="dark"){let r={},o=n==="light";for(let a of qo)r[a]=hs((o?t?.onLight?.[a]:void 0)??t?.roles[a]??(o?e.onLight?.[a]:void 0)??e.roles[a]);return{theme:e,element:t,backdrop:n,rgb:r,sprites:{...e.sprites,...t?.sprites??{}},edge:e.edge,outline:e.outline,glow:e.glow*(n==="light"?.25:1),chunk:e.chunk,solid:Math.min(1,Math.max(0,e.solid??0)),lift:t?.lift??0,jitter:t?.jitter??0,gravity:1,wind:0}}function to(e){if(typeof e!="object"||e===null)return!1;let t=e,n=o=>o===void 0||typeof o=="number"&&Number.isFinite(o),r=t.sound;return typeof t.roles=="object"&&t.roles!==null&&n(t.lift)&&n(t.jitter)&&(r===void 0||typeof r=="object"&&r!==null&&n(r.pitch))}function ga(e,t,n){let r=typeof e=="string"?`the name "${e}"`:Array.isArray(e)?"a list":`a ${typeof e}`;return`OpenVFX: the element given to ${t} is ${r}, not an element. Pass the object: one imported from elements/index.ts (fire, ice, earth and the rest) or one built with makeElement. Drawn ${n}.`}function no(e,t=1){let n=e?-1:1;return{right:[1,0,0],up:[0,n,0],normal:[0,0,1],groundX:[1,0,0],groundY:[0,n*t,0],groundN:[0,0,1]}}var vt=(e,t,n,r)=>e[0]*t+e[1]*n+e[2]*r,Ue=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;function An(e,t,n){let r={};for(let o in e.params){let a=e.params[o];if(!a)continue;let s=t?.[o]??n?.[o]??a.default;r[o]=Math.min(a.max,Math.max(a.min,Number.isFinite(s)?s:a.default))}return r}function ya(e,t){return Math.min(3,Math.max(.25,Ue(e,1)*Ue(t,1)))}function xa(e,t,n){let r=[...t],o=ys(r);if(o>=0){let a=[];for(let s of ta(r[o])){let i=e.variants&&Object.hasOwn(e.variants,s)?e.variants[s]:void 0;if(i)a.push(i);else if(n){let l=Object.keys(e.variants??{});n(`OpenVFX: effect "${e.id}" has no variant "${s}"${l.length>0?` (it has: ${l.join(", ")})`:""}. Played without it.`)}}r.splice(o,0,...a)}return r}function ur(e,t,n,r){let o=xa(e,t,n),a=o.length-1,s=null;for(;a>=0&&(s=su(o[a]?.vary),!s);a-=1);s&&o.splice(a,0,{params:iu(e,s.seed,s.amount,vn(o.slice(0,a)).params)});for(let[l,c]of o.entries()){let u=c?.parts;if(!u||typeof u!="object")continue;let f=Object.keys(u).filter(h=>h.startsWith("@"));if(!f.length)continue;let d={...u};for(let h of f)delete d[h],Ko.some(p=>h===`@${p}`)||n(`OpenVFX: unknown part role "${h}". Use @${Ko.join(", @")}. Ignored.`);for(let[h,p]of Object.entries(e.roles??{})){let m=`@${p}`;if(Object.hasOwn(u,m)&&!Object.hasOwn(u,h)){let y=u[m];y&&(d[h]=y)}}o[l]={...c,parts:Object.keys(d).length?d:void 0}}let i=au(e,o);if(i&&o.push(i),r&&(r.profile||r.gravity!==void 0)){let l=hi(r,e,o);if(l){let c=vn([l,...o]);return l.parts&&(c.profileHidden=l.parts),c}}return vn(o)}function ou(e){for(let t=e.length-1;t>=0;t-=1){let n=e[t]?.objects;if(typeof n=="boolean")return n}return!0}function au(e,t){let n=Array.isArray(e.objects)?e.objects.filter(r=>typeof r=="string"&&r!==""):[];return n.length===0||ou(t)?null:{parts:Object.fromEntries(n.map(r=>[r,{off:!0}]))}}function Vt(e){let t=[];for(let n=e;typeof n=="object"&&n!==null&&t.length<16;n=n.shared)t.unshift(n);return t}function su(e){if(typeof e=="number")return Number.isFinite(e)?{seed:e,amount:.5}:null;if(typeof e!="object"||e===null)return null;let{seed:t,amount:n}=e;return typeof t=="number"&&Number.isFinite(t)?{seed:t,amount:fe(Ue(n,.5))}:null}function iu(e,t,n,r){let o={};for(let a of Object.keys(e.params)){let s=e.params[a];if(!s)continue;let i=2166136261;for(let u=0;u<a.length;u+=1)i=Math.imul(i^a.charCodeAt(u),16777619);let l=r?.[a],c=typeof l=="number"&&Number.isFinite(l)?Math.min(s.max,Math.max(s.min,l)):s.default;o[a]=c+(s.min+(s.max-s.min)*Pe(t,i,31339)-c)*n}return o}var mi={depthLayout:!0,x:!0,y:!0,z:!0,rotation:!0,direction:!0,seed:!0,text:!0,target:!0,element:!0,offset:!0,hold:!0,onSignal:!0,onEnd:!0,anchor:!0,follow:!0,shared:!0,surface:!0,surfaceNormal:!0,colors:!0,hue:!0,saturation:!0,brightness:!0,backdrop:!0,variant:!0,vary:!0,theme:!0,edge:!0,outline:!0,pixel:!0,fps:!0,chunk:!0,solid:!0,font:!0,scale:!0,stretch:!0,delay:!0,intensity:!0,level:!0,speed:!0,reverse:!0,repeat:!0,opacity:!0,glow:!0,density:!0,particleSize:!0,gravity:!0,wind:!0,spin:!0,volume:!0,pitch:!0,sounds:!0,shake:!0,zoom:!0,hitstop:!0,flash:!0,flashMax:!0,reduced:!0,order:!0,light:!0,mirror:!0,shapes:!0,blend:!0,floor:!0,clip:!0,lift:!0,jitter:!0,parts:!0,objects:!0,params:!0},lu={...mi,effect:!0},cu={off:!0,depthLayout:!0,particles3d:!0,volumetric:!0,colors:!0,size:!0,opacity:!0,glow:!0,density:!0,hue:!0,saturation:!0,brightness:!0,delay:!0,speed:!0,offset:!0,rotation:!0,stretch:!0,sprite:!0,blend:!0},uu={color:"colors",colour:"colors",colours:"colors",tint:"colors",alpha:"opacity",angle:"rotation",loudness:"volume",hidden:"off",visible:"off",picture:"sprite",image:"sprite",shape:"sprite",duration:"speed",amount:"density"};function fu(e,t){let n=Array.from({length:t.length+1},(r,o)=>o);for(let r=1;r<=e.length;r+=1){let o=[r];for(let a=1;a<=t.length;a+=1)o[a]=Math.min((n[a]??0)+1,(o[a-1]??0)+1,(n[a-1]??0)+(e[r-1]===t[a-1]?0:1));n=o}return n[t.length]??0}function pi(e,t,n,r){for(let o of Object.keys(e)){if(Object.hasOwn(t,o))continue;let a=o.toLowerCase(),s=uu[a],i=Object.keys(t),l=s!==void 0&&Object.hasOwn(t,s)?s:i.find(c=>c.toLowerCase()===a)??i.find(c=>fu(c.toLowerCase(),a)<=(a.length>4?2:1));r(`OpenVFX: "${o}" is not an option of ${n}.${l?` Did you mean "${l}"?`:""} Ignored.`)}}function va(e,t,n,r){for(let o of t)if(!(!o||typeof o!="object")){if(pi(o,o===r?lu:mi,`a play of "${e.id}"`,n),o.parts&&typeof o.parts=="object")for(let[a,s]of Object.entries(o.parts))s&&typeof s=="object"&&pi(s,cu,`part "${a}" of "${e.id}"`,n);if(!(!o.params||typeof o.params!="object"))for(let a of Object.keys(o.params))Object.hasOwn(e.params,a)||n(`OpenVFX: effect "${e.id}" has no parameter "${a}" (it has: ${Object.keys(e.params).join(", ")||"none"}). Ignored.`)}}function fr(e,t){let n={...e,...t};if(t.params&&typeof t.params=="object"&&(n.params={...e.params??{},...t.params}),t.parts&&typeof t.parts=="object"){let r={...e.parts??{}};for(let o of Object.keys(t.parts)){let a=t.parts[o];a&&typeof a=="object"&&(r[o]={...r[o]??{},...a})}n.parts=r}return n}var du=new Set(["level","opacity","light","scale","stretch","mirror","spin","order","shake","zoom","hitstop","volume","pitch","sounds","clip","speed","delay","reverse","repeat"]);function bi(e,t){for(let n of Object.keys(e))if(!du.has(n)||t&&(n==="scale"||n==="stretch"))return!0;return!1}function gi(e){if("density"in e||"intensity"in e||"params"in e||"variant"in e||"vary"in e||"reduced"in e||"objects"in e)return!1;for(let t of Object.values(e.parts??{}))if(t&&("density"in t||"off"in t||"speed"in t||"delay"in t))return!1;return!0}function yi(e,t){let n=e.floor;return n?{y:n.y/(t*(e.stretch?.[1]??1)),bounce:n.bounce,friction:n.friction}:null}function xi(e){let t=e.clip;if(!t)return null;let n=Math.max(0,Ue(t.soft,0)),r=t.invert===!0,o=t.box;if(o&&o[2]>0&&o[3]>0){let s={circle:!1,cx:o[0]+o[2]/2,cy:o[1]+o[3]/2,hx:o[2]/2,hy:o[3]/2,soft:n,invert:r};return Zn(t.mask)&&(s.mask=t.mask),s}let a=t.circle;return a&&a[2]>0?{circle:!0,cx:a[0],cy:a[1],hx:a[2],hy:a[2],soft:n,invert:r}:null}var wi=["x","y","z","rotation","direction","target","element","seed","text","follow","surfaceNormal","offset"],ki={id:0,alive:!1,stop(){},kill(){},moveTo(){},aim(){},set(){},style(){}},dt=e=>typeof e=="number"&&Number.isFinite(e),Fn=Symbol("shared surface");function Si(e){let t=e[Fn];return t?t.used?!1:(t.used=!0,!0):!0}var on=class{members;offsets;constructor(t=[],n){this.members=t,this.offsets=n}waiting=0;off=!1;contact;changes=null;place=null;aimed=null;inputs=new Map;get id(){return this.members[0]?.id??0}get alive(){return!this.off&&this.waiting>0||this.members.some(t=>t.alive)}stop(){this.off=!0;for(let t of this.members)t.stop()}kill(){this.off=!0;for(let t of this.members)t.kill()}moveTo(t,n,r=0){if(!(!dt(t)||!dt(n))){this.place=[t,n,dt(r)?r:0];for(let o=0;o<this.members.length;o++){let a=this.offsets?.[o];this.members[o]?.moveTo(a?t+a[0]:t,a?n+a[1]:n,r)}}}aim(t,n,r=0){if(!(!dt(t)||!dt(n))){this.aimed=[t,n,dt(r)?r:0];for(let o of this.members)o.aim(t,n,r)}}set(t,n){if(dt(n)){this.inputs.set(t,n);for(let r of this.members)r.set(t,n)}}style(t){if(!(typeof t!="object"||t===null)){this.changes=fr(this.changes??{},t);for(let n of this.members)n.style(t)}}start(t,n,r,o,a){let{effect:s,event:i,after:l,...c}=n,u={...c,shared:r};c.surface===void 0&&r.surface!==void 0&&(u.surface=r.surface,u[Fn]=r[Fn]??(this.contact??={used:!1}));for(let d of wi)u[d]===void 0&&r[d]!==void 0&&(u[d]=r[d]);o!==null&&(u.delay=o+Zt(c.delay)),this.changes&&(u=fr(u,this.changes)),this.place&&(u.x=this.place[0],u.y=this.place[1],u.z=this.place[2]),this.aimed&&(u.target=this.aimed),u.onEnd=()=>{try{c.onEnd?.()}finally{a.end()}},u.onSignal=d=>{try{c.onSignal?.(d),r.onSignal?.(d)}finally{a.signal?.(d)}};let f=s!==void 0?t.play(s,u):typeof i=="string"?t.cue(i,u):ki;if(f.alive){this.members.push(f);for(let[d,h]of this.inputs)f.set(d,h)}return f}};function oo(e,t,n={}){let r=new on,o=t.length;for(let a of t){let s=!1,i=()=>{s||(s=!0,o-=1,o===0&&n.onEnd?.())};!r.start(e,a,n,null,{end:i}).alive&&!s&&(s=!0,o-=1)}return r}function ao(e,t,n={}){let r=new on;r.waiting=t.length;let o=(a,s)=>{let i=t[a];if(!i||r.off){r.waiting=0;return}r.waiting=t.length-a-1;let l=t[a+1],c=l?l.after??"end":"end",u=!1,f=()=>{u||(u=!0,l?o(a+1,0):n.onEnd?.())},d=l!==void 0&&dt(c),h=r.start(e,i,n,s,{end:f,signal:typeof c=="string"&&c!=="end"?p=>{p===c&&f()}:void 0});d?(u=!0,o(a+1,s+Zt(i.delay)+Math.max(0,c))):!h.alive&&l&&f()};return o(0,Zt(n.delay)),r}var vi=Symbol("combo"),ro=class{live=[];keep(t){return this.live.length>=64&&(this.live=this.live.filter(n=>n.alive)),this.live.push(t),t}end(){for(let t of this.live.splice(0))t.kill()}repeat(t,n,r,o){let a=[],s=[],i=new on(a,s),l=n.count,c=()=>{--l===0&&typeof t.onEnd=="function"&&t.onEnd()},u=typeof t.follow=="function"?t.follow:void 0,f;for(let d=0;d<n.count;d++){let h=d*n.offset[0],p=d*n.offset[1],m=a.length,y={...t,x:(dt(t.x)?t.x:0)+h,y:(dt(t.y)?t.y:0)+p,seed:d===0?r:je(r,d),onEnd:c};u&&(y.follow=()=>{if(!u)return null;if(a.findIndex(v=>v.alive)===m)try{f=u.call(t)}catch(v){throw u=void 0,v}return f&&[f[0]+h,f[1]+p,f[2]]});let g=o(y,{row:i,lag:d*n.delay});if(!g.alive){l--;continue}a.push(g),s.push([h,p])}return a.length?this.keep(i):ki}play(t,n,r,o,a,s,i){let{hold:l,...c}=s??{},{shared:u,...f}=a,d=Vt(u);if(d.some(p=>p[vi]===n))return i(`OpenVFX: combo "${n}" plays itself. Not played.`),null;let h={};for(let p of[r.style,o,c,...d,f])typeof p=="object"&&p!==null&&(h={...p,shared:h});for(let p of Vt(h)){dt(p.delay)&&(h.delay=Zt(p.delay));for(let m of wi)p[m]!==void 0&&(h[m]=p[m]);p.surface!==void 0&&(h.surface=p.surface,p[Fn]!==void 0&&(h[Fn]=p[Fn]))}return h[vi]=n,this.keep((r.chain===!0?ao:oo)(t,Array.isArray(r.steps)?r.steps:[],h))}};var Ri={};var Mi={};var Pi=["impact","explosion","slash","projectile","muzzle","beam","pickup","reward","heal","buff","debuff","shield","aura","spawn","death","portal","teleport","summon","charge","dash","jump","footstep","trail","fire","smoke","water","ice","lightning","wind","earth","poison","holy","shadow","arcane","nature","weather","ambient","light","screen","transition","ui","text","status","celebration","vehicle","destruction","liquid","energy","tech","cosmic","signature"],hu=["once","loop","sustained","reactive","transition"],Tt=10,Ei=/^[a-z]+\.[a-z0-9]+(-[a-z0-9]+)*$/;function pu(e){let t=[],n=(l,c)=>{l||t.push(c)};n(Ei.test(e.id),'id must look like "category.kebab-name"'),n(e.id.split(".")[0]===e.category,"id must start with its category"),n(Pi.includes(e.category),`category "${e.category}" is not in CATEGORIES`),n(e.title.length>=3&&e.title.length<=40,"title must be 3 to 40 characters"),n(e.use.length>=30&&e.use.length<=240,'"use" must be one sentence of 30 to 240 characters'),n(e.find.en.length>=3,"find.en needs at least three search phrases"),n(e.find.zh.length>=2,"find.zh needs at least two search phrases"),n(hu.includes(e.timing),"timing is not one of the five modes"),n(e.duration>0&&e.duration<=30,"duration must be between 0 and 30 seconds"),n(e.peakAgeSec===void 0||typeof e.peakAgeSec=="number"&&Number.isFinite(e.peakAgeSec)&&e.peakAgeSec>=0&&e.peakAgeSec<=e.duration,"peakAgeSec must be between 0 and duration"),n(e.extent>0&&e.extent<=40,"extent must be between 0 and 40 units"),n(e.extentMax===void 0||e.extentMax>=e.extent&&e.extentMax<=40,"extentMax must be at least extent and at most 40 units");let r=e.timing==="loop"||e.timing==="sustained"||e.timing==="reactive";n(!r||e.release!==void 0&&e.release>0,"loop, sustained and reactive effects need a release time"),n(e.release===void 0||e.release>0&&e.release<=Tt,`release must be more than 0 and at most ${Tt} seconds`),n(e.attack===void 0||e.attack>=0&&e.attack<=Tt,`attack must be between 0 and ${Tt} seconds`);let o=Object.keys(e.variants??{});n(o.length<=12,"at most 12 variants");for(let l of o){let c=e.variants?.[l];n(/^[a-z][a-zA-Z0-9]*$/.test(l),`variant "${l}" must be camelCase`),n(typeof c?.about=="string"&&c.about.length>=8,`variant "${l}" needs an "about" sentence`),n(c?.variant===void 0,`variant "${l}" cannot name another variant`)}n(e.kind===void 0||typeof e.kind=="string"&&/^[a-z][a-z0-9]*$/.test(e.kind),'kind must be a kind id such as "glow" (kinds/<kind>.json)');let a=e.objects;n(a===void 0||Array.isArray(a)&&a.every(l=>typeof l=="string"&&/^[a-z][a-zA-Z0-9]*$/.test(l))&&new Set(a).size===a.length,"objects must be a list of distinct part names");let s=e.aliases;n(s===void 0||Array.isArray(s)&&s.every(l=>typeof l=="string"&&Ei.test(l)&&l!==e.id)&&new Set(s).size===s.length,'aliases must be distinct former ids like "category.kebab-name", other than the id'),e.aliasVariants!==void 0&&n(!!e.aliasVariants&&typeof e.aliasVariants=="object"&&!Array.isArray(e.aliasVariants)&&Object.entries(e.aliasVariants).every(([l,c])=>Array.isArray(s)&&s.includes(l)&&o.includes(c)),"aliasVariants must map former ids to declared variants");let i=Object.keys(e.params);n(i.length<=24,"at most 24 parameters");for(let l of i){let c=e.params[l];c&&(n(/^[a-z][a-zA-Z0-9]*$/.test(l),`parameter "${l}" must be camelCase`),n(c.min<c.max&&c.default>=c.min&&c.default<=c.max,`parameter "${l}" needs min < max and a default in range`),n(c.about.length>=8,`parameter "${l}" needs a description`))}return t}var mu=new WeakMap,bu=new WeakMap;function wa(e){return e.kind??bu.get(e)??Mi[e.id]}function Te(e){let t=e,n=pu(t);if(n.length>0)throw new Error(`Effect "${e.id}": ${n.join("; ")}`);return Object.isExtensible(t)&&!Object.hasOwn(t,"roles")&&Object.defineProperty(t,"roles",{get:()=>mu.get(t)??Ri[t.id]}),Object.freeze(t)}function dr(e){let t=new Map;for(let r of e)t.set(r.id,r);let n=new Set(t.keys());for(let r of e)for(let o of Array.isArray(r.aliases)?r.aliases:[])typeof o=="string"&&!n.has(o)&&!t.has(o)&&t.set(o,r);return t}function me(e){if(!/^[a-z][a-z0-9-]*$/.test(e.name))throw new Error(`Shape "${e.name}": name must be kebab case`);if(Object.keys(e.params).length>16)throw new Error(`Shape "${e.name}": at most 16 parameters`);if(!e.glsl.includes(e.warp?"vec2 warp(":"vec4 shape("))throw new Error(`Shape "${e.name}": glsl must define ${e.warp?"vec2 warp(vec2 uv)":"vec4 shape(vec2 uv)"}`);return Object.freeze(e)}function nt(e){return e.groundN[0]!==e.normal[0]||e.groundN[1]!==e.normal[1]||e.groundN[2]!==e.normal[2]||e.groundY[2]===-1}function sn({frame:e,view:t}){return e.spatialRibbons??(!e.flatParticles&&nt(t))}var zi={size:1,opacity:1,density:1,delay:0,rate:1,tf:null};function Li(e){let t=e.dx!==0||e.dy!==0||e.rot!==0||e.sx!==1||e.sy!==1;return{size:e.size,opacity:e.opacity,density:e.density,delay:e.delay,rate:e.speed,tf:t?{dx:e.dx,dy:e.dy,rot:e.rot,sx:e.sx,sy:e.sy}:null}}function Ze(e,t,n,r,o=!1){let a=e.place(t,n,o),s=r.tf;return s?a.shift(s.dx,s.dy,s.rot,s.sx,s.sy):a}var hr=new Map(qn.map((e,t)=>[e,t]));function ln(e,t){return typeof t.mark=="string"?t.mark:e==="spark"||e==="mote"||e==="puff"||e==="shard"||e==="flare"?t.sprites[e]:e}function Tn(e,t){if(t.mark!==void 0)return typeof t.mark=="string"?null:t.mark;let n=t.pictures;return n&&Object.hasOwn(n,e)?n[e]??null:null}var an=e=>typeof e=="number"&&Number.isFinite(e)&&e>0;function Ai(e){let t=e.region;if(t&&an(t[2])&&an(t[3]))return t[2]/t[3];let n=typeof e.image=="object"&&e.image!==null?e.image:{},r=an(n.naturalWidth)?n.naturalWidth:n.width,o=an(n.naturalHeight)?n.naturalHeight:n.height;return an(r)&&an(o)?r/o:an(e.aspect)?e.aspect:1}function pr(e,t){return{shape:ma,param:e.tint===!0?1:0,aspect:t?Ai(e)*t.rows/t.columns:Ai(e)}}function mr(e,t){let n=t.right,r=t.up,o=e.fxx*n[0]+e.fxy*n[1]+e.fxz*n[2],a=e.fxx*r[0]+e.fxy*r[1]+e.fxz*r[2],s=e.fyx*n[0]+e.fyy*n[1]+e.fyz*n[2],i=e.fyx*r[0]+e.fyy*r[1]+e.fyz*r[2],l=Math.atan2(a,o);return o*i-a*s<0?l:-l}var ht=(e,t)=>e.blend===void 0?t:e.blend==="add"?1:0;function pt(e,t){let n=t.blend==="multiply"||t.blend==="screen"?t.blend:null;if(!n)return e;let r={draw(o){let a=o.frame,s=a.blend,i=a.items.length;a.blend=n;try{e.draw(o)}finally{a.blend=s}for(let l=i;l<a.items.length;l+=1){let c=a.items[l];c&&(c.kind==="shape"||c.kind==="text")&&(c.blend=n)}}};return e.mem&&(r.mem=e.mem),e.particles&&(r.particles=e.particles),r}var Fi=128,gu=.5;function ka(e,t){let n=Math.min(1,e);return n>.003&&n<1?t?{a:1/n,size:1,thin:Math.min(1,n/gu)}:{a:1/n,size:Math.sqrt(n),thin:1}:{a:1,size:1,thin:1}}function Oi(e,t){let n=e.thin??"width",r=n===""?-1:Object.keys(e.params).indexOf(n),o=pe(t,0,1);if(typeof t=="function")for(let s=1;s<=Fi;s+=1)o=Math.max(o,t(s/Fi));o=o>0?Math.min(1,o):1;let a=r>=0&&r<16?r:-1;return{slot:a,peak:o,...ka(o,a>=0)}}var yu=.5,st={a:1,thin:1,size:1};function _i(e,t,n){st.a=e.a,st.thin=e.thin,st.size=e.size,n>.003&&n<1&&(st.a*=n**-t,e.slot<0?st.size*=n**(t*.5):n**t<yu?st.a=0:st.thin*=n**t)}var ye={x:0,y:0,vx:0,vy:0,z:0,vz:0,landed:!1,since:0};function Ti(e,t,n,r,o,a,s,i){let l=i,c=.5*i*i,u=1;s>1e-4&&(u=Math.exp(-s*i),l=(1-u)/s,c=(i-l)/s),ye.x=e+n*l+o*c,ye.y=t+r*l+a*c,ye.vx=n*u+o*(s>1e-4?l:i),ye.vy=r*u+a*(s>1e-4?l:i)}function so(e,t,n,r,o){if(r>1e-4){let a=(1-Math.exp(-r*o))/r;return e+t*a+n*(o-a)/r}return e+t*o+n*.5*o*o}function xu(e,t,n,r,o,a,s=!1){let i=o;if(s&&r<=1e-4){let c=e-a,u=t*t-2*n*c;if(u<0||t>=0&&n>=0)return-1;let f=Math.sqrt(u),d=t<0?2*c/(f-t):(t+f)/-n;return d<=o?d:-1}if(so(e,t,n,r,o)>=a){if(!(n>0&&t<0))return-1;let c=r>1e-4?Math.log(1-t*r/n)/r:-t/n;if(!(c>0&&c<o)||so(e,t,n,r,c)>=a)return-1;i=c}else if(s)if(n>0&&t<0)i=Math.log(1-t*r/n)/r;else for(i=.125;i<o&&so(e,t,n,r,i)>=a;)i*=2;let l=0;for(let c=0;c<32;c+=1){let u=(l+i)/2;so(e,t,n,r,u)>=a?l=u:i=u}return i}var vu=6;function zn(e,t,n,r,o,a,s,i,l,c=0,u=0,f=s){ye.landed=!1,ye.since=0;let d=i;for(let h=0;;h+=1){let p=t>=l.y?xu(t,r,a,s,d,l.y,l.limit!==void 0):-1;if(l.limit!==void 0){let m=p<0?d:p,y=f>1e-4?Math.exp(-f*m):1;c+=u*(f>1e-4?(1-y)/f:m),ye.z=c,ye.vz=u*y,u=ye.vz*(1-l.friction)}if(p<0){Ti(e,t,n,r,o,a,s,d);return}if(Ti(e,t,n,r,o,a,s,p),e=ye.x,t=l.y,n=ye.vx*(1-l.friction),r=Math.max(0,-ye.vy)*l.bounce,d-=p,h>=Math.abs(l.limit??vu)||a<0&&r*r<.004*-a){ye.landed=!0,ye.since=d,ye.vz=0,ye.x=e,ye.y=t,ye.vx=0,ye.vy=0;return}}}var wu=["rolling-smoke","plume","fireball","flame","puff","steam","wisp","dust","dust-ring","ember"];function io(e,t,n){let{right:r,up:o,groundX:a,groundN:s}=e.view,i=t[0]-(n?e.ox:0),l=t[1]-(n?e.oy:0),c=t[2]-(n?e.oz:0),u=i*r[0]+l*r[1]+c*r[2],f=i*o[0]+l*o[1]+c*o[2];return[u*a[0]+f*s[0],u*a[1]+f*s[1],u*a[2]+f*s[2]]}function br(e,t,n){if(e.volumetric===!1||e.space==="ground"||e.facing&&e.facing!=="camera"||!n?.matter)return;let r=wu.find(a=>a===n.volumeSequence);if(!r||["core","glow","burst","disc","ring","shockfront"].includes(t.name))return;let o=e.material??(r==="fireball"||r==="flame"||r==="ember"?"fire":r==="steam"||r==="wisp"?"steam":r.startsWith("dust")?"earth":"smoke");return{name:e.name??t.name,fallback:t,material:o,size:e.size,sequence:r,thickness:r==="dust-ring"?1:.75,density:1}}function ku(e,t,n){let r=t.st?.parts,o=r&&Object.hasOwn(r,e.name)?r[e.name]:void 0;if(t.look.recoloured||t.look.ramp||wn(o?.colors))return null;let a=Sn(t.look,o),s=Vr({...a,recoloured:!0},"smoke").rgb,i=n.c.slice();return[e.color??"core",e.color2??"primary",e.color3??"secondary"].forEach((c,u)=>{c!=="dark"&&i.set(s[c],4*u)}),i.some((c,u)=>c!==n.c[u])?i:null}function gr(e,t,n){let r,o;return{particles:t.particles,draw(a,s){let i=a.frame,l=i.items.length;t.draw(a,s);let c=i.items[l],u=n&&c?.kind==="marks"&&c.tex?.matter?c:void 0;if(n&&(!u||i.volumeSlots===void 0))return;let f=u?n:c;if(f?.kind!=="shape")return;if(u){let w=u.first*Ie;for(let S=0;S<3;S++)f.pos[S]=i.marks[w+S],f.u[S]=i.marks[w+4+S],f.v[S]=i.marks[w+8+S]}let d=-1;if(n&&!i.volumeSlots&&i.volumeStart!==void 0){let w=Math.hypot(...f.u)*Math.hypot(...f.v);for(let S=l-1;S>=i.volumeStart;S--){let R=i.items[S];if(R?.kind!=="volume"||!R.promoted)continue;let L=Math.hypot(...R.fallback.u)*Math.hypot(...R.fallback.v);L<w&&(w=L,d=S)}}let h=(i.volumeSlots||d>=0)&&!i.clip&&!i.blend&&!a.look.theme.pixel&&!a.look.solid;if(n&&!h)return;let p=f.t[1],m=Math.max(0,pe(e.density,p,1));if(!m){i.items.pop();return}n||(f.t[3]*=Math.min(1,m));let{groundN:y,groundY:g,normal:v}=a.view,k=y[0]!==v[0]||y[1]!==v[1]||y[2]!==v[2],z=k&&!t.spatialPos;if(z&&!n){let w=io(a,f.pos,!0);f.pos[0]=a.ox+w[0],f.pos[1]=a.oy+w[1],f.pos[2]=a.oz+w[2]}if(!h||i.volumeSlots===void 0)return;r??=new Float32Array(16),f.clip&&delete f.clip,i.art?f.art=i.art:delete f.art;let M=Math.hypot(...f.u)*pe(e.thickness,p,1);if(!(M>0))return;r.set(k?io(a,f.u,!1):f.u),r.set(k?io(a,f.v,!1):f.v,4);for(let w=0;w<3;w++)r[8+w]=M*(k?-g[w]:v[w]);if(z&&n){let w=io(a,f.pos,!0);f.pos[0]=a.ox+w[0],f.pos[1]=a.oy+w[1],f.pos[2]=a.oz+w[2]}if(r.set(f.pos,12),r[15]=1,d>=0){let w=i.items[d];i.items[d]=w.sheet??w.fallback}else i.volumeSlots--;let x=i.stamp({kind:"volume",fallback:f,sheet:u,box:r,density:m,...n?{promoted:e.material,name:e.name}:{},turbulence:pe(e.turbulence,p,1),flow:pe(e.flow,p,.45)+a.look.lift,sequence:e.sequence});if(!n&&e.material==="smoke"&&i.volumeQuality&&(o===void 0&&(o=ku(e,a,f)),o)){for(let w=3;w<12;w+=4)o[w]=f.c[w];x.smokePaint=o}i.items[l]=x}}}var Su=[[/^(flame|vapour|spray|glow)$/,/\bfire ?balls?\b/,"fireball"],[/^(flame|vapour|glow)$/,/\b(embers?|cinders?)\b/,"ember"],[/^(flame|vapour|glow)$/,/\b(fire|flames?|flames? tips?|blaze)\b/,"flame"],[/^(fog|vapour|spray|drops|liquid|flame)$/,/\b(steam|vapou?r)\b/,"steam"],[/^(fog|vapour|spray|drops|liquid)$/,/\b(mist|fog|wisps?|haze)\b/,"wisp"],[/^(vapour|spray|debris|grains|vortex)$/,/\b(dust|powder|chalk)\b/,"dust"],[/^(vapour|fog|flame|spray|debris)$/,/\bplumes?\b/,"plume"],[/^(vapour|fog|flame|spray|debris)$/,/\b(smoke|billows?|clouds?)\b/,"rolling-smoke"],[/^(vapour|fog)$/,/\bpuffs?\b/,"puff"]],Ru=[[/^vortex$/,/\b(debris|motes?|sparks?|leaves|petals?|grit)\b/,"vortex"],[/^(spray|debris|grains)$/,/\b(chips?|debris|fragments?|shards?|splinters?|grit|rocks?)\b/,"debris"],[/^(spray|drops|liquid|bubbles)$/,/\b(fountain|jets?|splash|spray)\b/,"fountain"],[/^(spray|debris|flame|motes|vapour|glow|trail)$/,/\b(sparks?|embers?|cinders?)\b/,"sparks"],[/^(spray|drops|liquid|bubbles)$/,/\b(drops?|droplets?|beads?|drips?|bubbles?|confetti)\b/,void 0]],Ci=/\b(rings?|bolts?|glyphs?|text|letters?|hud|icons?|runes?|lines?|outlines?|edges?|contours?|frames?|borders?)\b/,Mu=/\b(sparks?|embers?|cinders?|debris|chips?|shards?|splinters?|droplets?|drops?|spray|glints?|motes?|confetti|flecks?)\b/,Eu=/\b(halo|aura|glow|backdrop|backlight|bloom|radiance|wash|afterglow|haze|penumbra)\b/,Pu=/\b(smoke|steam|vapou?r|clouds?|billows?|plumes?|mist|dust|wisps?|puffs?)\b/,Au=/\b(dust|powder|pollen|spores|grit|grains|silt|flakes|lint|crumbs|chips|shards|debris|splinters|flecks|specks|seeds|petals|embers|cinders|confetti|sparks|motes|fireflies|particles|glints|sparkles|twinkles|droplets|bubbles|drips|drops|spray|spatter|fizz|snow|rain|feathers)$/,Ii=/\b(birds|bats|gnats|flies|midges|bugs|moths|fish|crows|bees|doves|scouts|leaders|followers|outriders|stragglers|swarm|flock|shoal)$/,Fu=/^(motes|glints|flock|orbit|bubbles|drops|vapour|fog|grains|debris|spray|flame|vortex)$/;function Tu(e,t,n){if(n.pull||n.each||n.velocityStretch||n.from?.shape==="arc"||n.from?.shape==="line"||(n.count??1/0)<=1||/\b(frame|rim|edge|tip|outline|border|seam|ring|contact|surface)\b/.test(t)||!Au.test(t)&&!(e==="flock"&&Ii.test(t))&&!(Fu.test(e)&&/\b(stars|pearls|beads|crystals|leaves|puffs|wisps|tufts|fluff|kernels|sand|chaff|mist|haze|billows|plumes|clouds)$/.test(t)))return!1;let r=n.from;return Ke(n.speed??0)>0||!!(r&&(r.shape==="box"?r.w>0:"r"in r&&r.r>0))}function zu(e,t,n,r){let o=r.from;if(!(r.pull||r.velocityStretch)){if(o?.shape==="line"||o?.shape==="arc")return t==="rings"&&e.category==="impact"&&e.timing==="once"&&!r.loop&&r.rate===void 0&&(r.count??0)>1&&Number.isFinite(r.count)&&Number.isFinite(r.emit??0)&&Number.isFinite(r.dir)&&!r.each&&r.orbit===void 0&&Ke(r.speed??0)>0&&(typeof r.gravity=="number"?r.gravity>0:(r.gravity?.[1]??0)<0)&&(o.shape==="arc"&&n==="droplets"&&r.sprite==="drop"||o.shape==="line"&&n==="sparks"&&r.sprite==="spark")?"cloud":void 0;if(e.category==="weather"&&o?.shape==="box"&&o.w>0&&!r.orbit&&/\b(rain|drops|snow|streaks|splashes)$/.test(n)&&(r.sprite==="streak"||r.sprite==="drop"||n==="splashes"))return"weather";if(o?.shape==="box"&&o.w>0&&!r.each&&!r.orbit&&/^(glow|rim|vortex|motes)$/.test(t)&&/^(heal|buff|status|holy|portal|summon|aura)$/.test(e.category)&&/^(motes?|crosses|sparks?|embers?|particles?|glints?)$/.test(n))return"column";if(o?.shape==="ring"&&!o.at&&!r.each&&e.category==="shield"&&/^(twinkles|sparks|shards|glints|motes)$/.test(n))return"shell";if(e.category==="explosion"&&/^(fire ?balls?|debris|smoke|embers?|sparks?|shards?)$/.test(n)&&Ke(r.speed??0)>0&&!o?.at&&o?.shape!=="box")return"burst"}}function Lu(e,t,n,r,o){if(t==="sky")return;let a=/^(disc|ring|solid-ring|shockfront|glow)$/.test(r.name);if(a&&/^(ground (ring|disc|shadow)|shock ?wave( disc)?|scorch( mark)?|shadow|contact shadow|cast shadow)$/.test(n)||a&&/^(creep|growth|peel|liquid|shadow|rings|debris|vapour|spray|flame)$/.test(t)&&/^(puddle|ground (glow|pool|pulse)|floor (glow|ring|shadow)|foot shadow|scorch (ring|disc)|burn mark|crater|ground contact)$/.test(n)||t==="creep"&&(n==="pits"&&r.name==="pitting"||n==="splash"&&r.name==="ring")||t==="growth"&&a&&n==="roots"&&e.category==="nature"||t==="rings"&&e.category==="jump"&&n==="ring"&&(a||/^(stomp|air)-ring$/.test(r.name)))return"ground";if(!(o.p?.pass!==void 0||o.p?.layer!==void 0||o.p?.part!==void 0||o.p?.mode!==void 0)){if(/^(shadow|sweep|deform|peel|figure|debris|growth|liquid|glow|lightcast)$/.test(t)&&/^(shadow|shadows|penumbra|cast shadow|foot shadows|main shadow|second shadow)$/.test(n)||/^(glow|rim|lightcast|lamprow|glints|rings|sweep|orbit|bubbles|flock|figure|shadow|echo)$/.test(t)&&/^(halo|halos|aura|backlight|backdrop|afterglow|bloom|radiance|spill|back glow|haze|glare|lamplight|backwash)$/.test(n))return"back";if(/^(fog|vapour)$/.test(t)&&!/^(billow|smoke-bank|fireball|flame|licking-fire)$/.test(r.name)){if(/^(near|front|crossing|low) (mist|fog|bank|veil)$/.test(n))return"front";if(/^((far|back|high|sea|valley) )?(mist|fog|haze|veil|bank|fog bank|fog veil)$/.test(n))return"back"}}}function Ou(e,t,n,r,o,a=!1){let s=wa(e)??"";if(!s&&e.category!=="shield"&&e.category!=="explosion"&&e.category!=="weather"||!t.name||t.depthLayout===!1||r?.depthLayout===!1||t.space==="ground"||t.sheet||n.theme.pixel||n.solid||n.outline||n.mark!==void 0||n.blend==="multiply"||n.blend==="screen"||/^(hud|glyph|transition|wash|jolt|trace|pathpulse|shimmer)$/.test(s)||/^(ui|text|screen|transition)$/.test(e.category)||o&&"facing"in t&&t.facing!==void 0)return;let i=t.name.replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase(),l="sprite"in t?t:void 0;if(l&&(l.flight||l.flat||l.world||l.depth||l.depthOffset!==void 0||Tn(l.sprite,n)))return;if(s!=="sky"&&l&&!a&&l.particles3d!==!1&&r?.particles3d!==!1){let d=zu(e,s,i,l);if(d)return{role:"centre",spread:d}}if(!s)return;if(o&&!("sprite"in t)){let d=Lu(e,s,i,o,t);if(d==="ground"&&(i==="roots"||i==="ring"&&e.category==="jump"))return{role:d,foreshortened:!0};if(d)return{role:d}}let c=s!=="sky"&&l&&!a&&l.particles3d!==!1&&r?.particles3d!==!1&&!Ci.test(i)&&Tu(s,i,l);if(s==="rings"){if(!c||!l||l.orbit||l.from?.shape==="ring")return;if(Ke(l.speed??0)>0){if(/\b(dust|sparks|chips|crumbs|confetti|debris|splinters|shards|grit|spray|droplets|bubbles|motes)$/.test(i))return{role:"centre",spread:"cloud"};if(/\b(embers|cinders)$/.test(i)&&(!l.from||l.from.shape==="disc"||l.from.shape==="point")&&(typeof l.gravity=="number"?l.gravity<0:(l.gravity?.[1]??0)>0))return{role:"centre",spread:"cloud"}}else if(e.timing==="sustained"&&l.loop!==!1&&l.when!=="stop"&&(l.rate??0)>0&&i==="motes"&&l.sprite==="mote"&&l.from?.shape==="disc"&&l.from.r>0&&(typeof l.speed=="number"?l.speed===0:!l.speed||l.speed[0]===0&&l.speed[1]===0))return{role:"centre",spread:"cloud"};return}if(Ci.test(i))return;let u=l&&ln(l.sprite,n),f=o?/^(billow|smoke-bank|fireball|flame|licking-fire)$/.test(o.name):u==="smoke"||u==="glow"&&/\bember glow\b/.test(i);if(!(f&&l&&(typeof l.gravity=="number"?l.gravity>0:(l.gravity?.[1]??0)<0))&&!(s==="vapour"&&o?.name==="billow"&&"pos"in t&&typeof t.pos=="function")&&!(!e.kind&&s==="spray"&&f&&/\bdust\b/.test(i))){if(f&&t.volumetric!==!1&&r?.volumetric!==!1&&!l?.each&&!l?.velocityStretch){let d=Su.find(([h,p])=>h.test(s)&&p.test(i))?.[2];if(d)return{sheet:d,role:/^(fireball|flame|ember)$/.test(d)?"centre":"rise"}}if(l&&!l.each&&!l.pull&&l.particles3d!==!1&&r?.particles3d!==!1&&(!l.from||l.from.shape==="point"||l.from.shape==="disc")&&!/^(ring|square|cross|star|smoke)$/.test(u)){let d=Ru.find(([h,p])=>h.test(s)&&p.test(i));if(d&&(Ke(l.speed??0)>0||l.orbit!==void 0)){let[h,p]=l.from?.at??[0,0],m=l.orbit!==void 0&&d[2]!=="vortex"?void 0:d[2];return{role:"front",launch:{from3d:{shape:"sphere",at:[h,p,0],r:l.from?.shape==="disc"?l.from.r:0},path:m,pathScale:Math.min(e.extent*.18,Ke(l.speed??1)*Ke(l.life)*.25)}}}}if(c)return{role:"centre",spread:"cloud"};if(o&&"pos"in t&&t.pos&&t.p?.pass===void 0&&t.p?.layer===void 0&&(s==="flock"&&Ii.test(i)||/^(glow|glints|motes|orbit|bubbles|drops|vapour|fog|grains|debris|spray)$/.test(s)&&/\b(bubbles|pearls|wisps|clouds|glints|sparkles|fireflies|flakes|spores|petals|drops|droplets|specks|moths|stars|lights|embers|motes|grains|chips|shards)$/.test(i)))return{role:"cluster"};if(f&&Pu.test(i))return{role:"rise"};if(Eu.test(i)&&(o?.name==="glow"||u==="glow"||u==="smoke"))return{role:"back"};if(l&&Mu.test(i)&&u!=="smoke"&&u!=="ring"&&!l.pull)return{role:"front"}}}function Di(e,t,n,r,o){if(!(n>0)||o?.depthLayout===!1||o?.particles3d===!1||r.theme.pixel||r.solid||r.outline||r.mark!==void 0)return t(e);let a,s,i=t({...e,draw(l,c,u,f){if(!a)return e.draw(l,c,u,f);let d=a.seed;e.draw(l,{mark(h){c.mark({...h,y:(Pe(d,h.x)-.5)*n,z:s??h.y})}},u,f)}});return{...i,draw(l){let c=l.frame;if(!c.reach||c.flatParticles||l.depthLayout===!1||l.reduced||c.clip||c.blend)return i.draw(l);let u=l.place(!0,!0),f=c.markCount;s=!r.floor&&c.contact?Jt(c.contact,u,l.ox,l.oy,l.oz):void 0,a=l;try{i.draw(Object.create(l,{place:{value:()=>u}}))}finally{a=void 0}c.markCount>f&&c.reach.used?.("layout")}}}function Ni(e,t,n,r){if(!t.name||t.space==="ground"||t.world||t.depthLayout===!1||r?.depthLayout===!1||n.theme.pixel||n.solid||n.outline||n.mark!==void 0||n.blend==="multiply"||n.blend==="screen"||/^(ui|text|screen|transition)$/.test(e.category))return!1;let o=wa(e),a=t.name.replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase();return o==="cord"?/\b(cords?|leads?|threads?|strings?|cables?|ropes?|tethers?|straps?|loops?|twine|braids?|strands?|fibres?|fibers?|yarn|filaments?|leash|bindings?|whipping)$/.test(a):o==="strips"?/\b(strips?|ribbons?|streamers?|tails?|threads?|tendrils?|cloth|hems?|scarves|flags?|pennants?|gusts?|wisps?|airflow|wind|breeze|trails?|silk|lining|folds|pleats)$/.test(a):o==="trail"?/\b(trails?|ribbons?|wakes?|streaks?|slipstream|filaments?|threads?|strands?|corona|vortex|tails?)$/.test(a):/^(sweep|vortex|orbit|wave|peel|flame|vapour|fog|flock)$/.test(o??"")&&/\b(trails?|ribbons?|streamers?|wisps?|swoosh|slipstream|tendrils?|gusts?|whirls?|spirals?|vortex|plumes?)$/.test(a)}function _u(e,t,n,r,o){let{ox:a,oy:s,oz:i,view:l,frame:c}=e,u=c.items.length,f=c.markCount,d=Math.min(3,n)*e.s*(1+.025*Math.min(6,r)),h=d*(t.role==="cluster"?(Pe(e.seed,r,734)-.5)*.34:t.role==="front"?.046:t.role==="back"?-.065:t.role==="rise"?-.05:0),p=t.role==="rise"?d*.012:0;e.ox+=p*l.groundN[0]-h*l.groundY[0],e.oy+=p*l.groundN[1]-h*l.groundY[1],e.oz+=p*l.groundN[2]-h*l.groundY[2];try{o()}finally{e.ox=a,e.oy=s,e.oz=i}(c.items.length>u||c.markCount>f)&&(t.role!=="centre"&&c.reach?.used?.("layout"),(t.launch||t.spread)&&!c.flatParticles&&c.reach?.used?.("flight"))}function Cu(e,t,n){let r=br({name:e.name,color:"primary",size:1,material:e.material},n.def,t);if(!r)return;let o,a=gr(r,{spatialPos:!0,draw(s){s.frame.items.push(o)}},n);return(s,i)=>{let l=s.frame,c=l.items[i];if(c?.kind!=="marks"||!c.tex?.matter||l.volumeStart===void 0||l.volumeSlots===void 0)return;let u=c.first,f=0;for(let p=c.first;p<c.first+c.count;p++){let m=p*Ie,y=Math.hypot(l.marks[m+4],l.marks[m+5],l.marks[m+6])*Math.hypot(l.marks[m+8],l.marks[m+9],l.marks[m+10]);y>f&&(f=y,u=p)}l.items.pop(),u>c.first&&l.items.push({...c,count:u-c.first}),o={...c,first:u,count:1};let d=u*Ie;if(n.t[1]=l.marks[d+19],n.t[2]=l.marks[d+18],n.t[3]=l.marks[d+15],a.draw(s),l.items.at(-1)===o){l.items.length=i,l.items.push(c);return}let h=c.first+c.count-u-1;h&&l.items.push({...c,first:u+1,count:h})}}function lo(e,t,n,r,o,a,s,i,l){let c,u,f,d;return{particles:e.particles,draw(h){let p=h.frame,m=p.reach;if(!m||h.depthLayout===!1||h.reduced||p.clip||p.blend||(c===void 0&&(c=Ou(t,n,r,o,i,!i&&!l)??null),!c))return e.draw(h);let y=e.shapePos?.(h);if(y?.length===3)return e.draw(h,y);let g=c;_u(h,g,t.extent,a,()=>{let v=(i||l)&&g.sheet?r.pictures?.[g.sheet]??m.picture(g.sheet):void 0,k=v?.matter&&v.volumeSequence===g.sheet?v:void 0,z=(g.launch||g.spread)&&!p.flatParticles;if(!k&&!z&&g.role!=="ground")return e.draw(h,y);(!u||f!==k)&&(f=k,u=s(g,k),d=k&&l&&"sprite"in n?Cu(n,k,l(m.fallback)):void 0),u.particles&&e.particles&&(u.particles.limit=e.particles.limit,u.particles.candidates=e.particles.candidates,u.particles.level=e.particles.level);let M=p.items.length;u.draw(h,y),k&&p.items.length>M&&(m.used?.("sheet"),d?.(h,M))})}}}var Sa=(e,t)=>e!==void 0&&Number.isSafeInteger(e)&&e>0?e:t;function Ln(e,t){if(!e||!e.grid&&!e.matter)return null;let n=Sa(e.grid?.columns,1),r=Sa(e.grid?.rows,1),o=Math.min(n*r,Sa(e.frames,n*r));return{...e,image:e.image,columns:n,rows:r,frames:o,palette:t.rgb}}function yr(e,t,n,r){let{frames:o,fps:a,loop:s}=e,l=(e.randomStart?Math.floor((r-Math.floor(r))*o):0)+(typeof a=="number"&&Number.isFinite(a)&&a>0?t*a:n*(s?o:o-1));return s?l%o:Math.min(l,o-1)}var ji=new WeakMap,Ma=6e3,Ut=e=>Number.isFinite(Math.fround(e));function Ge(e,t){if(!e)throw new RangeError(`Mesh: ${t}`)}function On(e,t,n){let r=Math.hypot(e,t,n);return Ge(r>0&&Number.isFinite(r),"zero normal or degenerate triangle"),[e/r,t/r,n/r]}function Ea(e,t,n){let r=t[0]-e[0],o=t[1]-e[1],a=t[2]-e[2],s=n[0]-e[0],i=n[1]-e[1],l=n[2]-e[2];return On(o*l-a*i,a*s-r*l,r*i-o*s)}function wt(e,t,n,r,o=Ea(t,n,r)){e.push(...t,...o,...n,...o,...r,...o)}function Ra(e,t,n,r,o){let a=Ea(t,n,r);wt(e,t,n,r,a),wt(e,t,r,o,a)}var Oe=([e,t],n=0)=>[e,n,t],mt=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),Pa=(e,t)=>e[0]===t[0]&&e[1]===t[1];function Iu({profile:e,segments:t=24},n,r){Ge(Number.isInteger(t)&&t>=3&&t<=256,"lathe needs 3 to 256 segments"),Ge(e.length>=2&&e.length<=128,"lathe needs 2 to 128 points");let o=e.length-1,a=[];for(let[i,l]of e.entries()){let[c,u]=l;if(Ge(Ut(c)&&Ut(u)&&c>=0&&(c>0||!i||i===o),"invalid lathe radius or height"),!i)continue;let[f,d]=e[i-1];Ge(u>=d&&(c||f)>0,"lathe heights must run bottom to top"),a.push(On(u-d,0,f-c)),u>d&&(f&&wt(r,[-f,0,d],[f,0,d],[c,0,u]),c&&wt(r,[-f,0,d],[c,0,u],[-c,0,u]))}Ge(r.length>0&&2*t*(o+1-+!e[0][0]-+!e[o][0])<=Ma,"lathe needs height and at most 6000 triangles including caps");let s=e.map(([i,l],c)=>{let u=a[Math.max(0,c-1)],f=a[Math.min(o-1,c)],d=i?On(u[0]+f[0],0,u[2]+f[2]):On(0,0,c?1:-1);return Array.from({length:t},(h,p)=>{let m=p*2*Math.PI/t,y=Math.cos(m),g=Math.sin(m);return[i*y,i*g,l,y*d[0],g*d[0],d[2]]})});for(let i=0;i<t;i++){let l=(i+1)%t;for(let c=0;c<o;c++){let u=s[c],f=s[c+1];e[c][0]&&n.push(...u[i],...u[l],...f[l]),e[c+1][0]&&n.push(...u[i],...f[l],...f[i])}for(let c of[0,o]){let[u,f]=e[c];if(!u)continue;let d=s[c][c?i:l],h=s[c][c?l:i];wt(n,[0,0,f],[d[0],d[1],f],[h[0],h[1],f],[0,0,c?1:-1])}}}function $i(e){for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length];Ge(!Pa(n,r),"repeated outline vertex");for(let o=t+2;o<e.length;o++){if(!t&&o===e.length-1)continue;let a=e[o],s=e[(o+1)%e.length];mt(n,r,a)*mt(n,r,s)>0||mt(a,s,n)*mt(a,s,r)>0||Ge([0,1].some(i=>Math.max(n[i],r[i])<Math.min(a[i],s[i])||Math.max(a[i],s[i])<Math.min(n[i],r[i])),"outline or bevel intersects itself")}}}function Vi(e,t){let n=e.slice();for(;n.length>2;){let r=n.length,o=n.findIndex((a,s)=>{let i=n[(s+r-1)%r],l=n[(s+1)%r];return mt(i,a,l)<=0||n.some(c=>c!==i&&c!==a&&c!==l&&mt(i,a,c)>=0&&mt(a,l,c)>=0&&mt(l,i,c)>=0)?!1:(t(i,a,l),!0)});Ge(o!==-1,"invalid outline or bevel"),n.splice(o,1)}}function Du({outline:e,depth:t,bevel:n=0},r,o){Ge(e.length>=3&&e.length<=257&&e.every(([f,d])=>Ut(f)&&Ut(d)),"invalid outline (3 to 256 points)"),Ge(Ut(t)&&t>0&&Ut(n)&&n>=0&&n<t/2,"bevel must be nonnegative and less than half the positive depth");let a=e.slice();Pa(a[0],a[a.length-1])&&a.pop();let s=a.length;Ge(s>=3&&s<=256,"outline needs 3 to 256 points"),$i(a),a.reduce((f,d,h)=>f+mt(a[0],d,a[(h+1)%s]),0)<0&&a.reverse(),Vi(a,(f,d,h)=>wt(o,Oe(f),Oe(d),Oe(h)));let i=t/2,l=i-n,c=a.map(([f,d],h)=>{let p=a[(h+1)%s];return On(d-p[1],p[0]-f,0)}),u=n?a.map(([f,d],h)=>{let p=c[(h+s-1)%s],m=c[h],y=n/(1+p[0]*m[0]+p[1]*m[1]);return[f+y*(p[0]+m[0]),d+y*(p[1]+m[1])]}):a;n&&$i(u);for(let f=0;f<s;f++){let d=(f+1)%s,h=a[f],p=a[d],m=u[f],y=u[d];Ra(r,Oe(h,l),Oe(p,l),Oe(p,-l),Oe(h,-l)),n&&(Ge((y[0]-m[0])*(p[0]-h[0])+(y[1]-m[1])*(p[1]-h[1])>0,"bevel collapses outline edge"),Ra(r,Oe(h,-l),Oe(p,-l),Oe(y,-i),Oe(m,-i)),Ra(r,Oe(m,i),Oe(y,i),Oe(p,l),Oe(h,l)))}Vi(u,(f,d,h)=>{wt(r,Oe(f,-i),Oe(d,-i),Oe(h,-i)),wt(r,Oe(h,i),Oe(d,i),Oe(f,i))})}function Nu(e){e.sort((r,o)=>r[0]-o[0]||r[1]-o[1]);let t=e.filter((r,o)=>!o||!Pa(r,e[o-1]));if(t.length<3)return[];function n(r){let o=[];for(let a of r){for(;o.length>=2&&mt(o[o.length-2],o[o.length-1],a)<=0;)o.pop();o.push(a)}return o.pop(),o}return n(t).concat(n(t.slice().reverse()))}function ju({positions:e,indices:t,normals:n},r,o){Ge(t.length>0&&t.length<=Ma*3&&t.length%3===0,"custom needs 1 to 6000 indexed triangles"),Ge(e.length<=Ma*9&&e.length%3===0&&e.every(Ut),"invalid custom positions (at most 18000 XYZ triples)"),Ge(!n||n.length===e.length&&n.every(Ut),"custom normals must match positions");let a=new Map;function s(i){Ge(Number.isInteger(i)&&i>=0&&i*3<e.length,"custom vertex index out of bounds");let l=a.get(i)??[e[i*3],e[i*3+1],e[i*3+2]];return a.set(i,l),l}for(let i=0;i<t.length;i+=3){let l=s(t[i]),c=s(t[i+1]),u=s(t[i+2]),f=Ea(l,c,u);if(!n)wt(r,l,c,u,f);else for(let d=i;d<i+3;d++){let h=t[d],p=3*h;r.push(...a.get(h),...On(n[p],n[p+1],n[p+2]))}}for(let[i,l]of[[0,2],[0,1],[1,2]]){let c=Nu(Array.from(a.values(),u=>[u[i],u[l]]));for(let u=2;u<c.length;u++)mt(c[0],c[u-1],c[u])>0&&wt(o,Oe(c[0]),Oe(c[u-1]),Oe(c[u]),[0,-1,0]);if(o.length)break}}function Ui(e){let t=ji.get(e);if(t)return t;let n=[],r=[];e.kind==="lathe"?Iu(e,n,r):e.kind==="extrude"?Du(e,n,r):ju(e,n,r);let o={solid:new Float32Array(n),flat:new Float32Array(r)};return Ge(o.solid.every(Number.isFinite)&&o.flat.every(Number.isFinite),"coordinates exceed float range"),ji.set(e,o),o}var Bi={shards:24,chunks:72,dome:1056,ring3:1152,cracks:96,column:192,spikes:42},zt=(e,t,n,r)=>[Math.cos(e*2*Math.PI/t)*n,Math.sin(e*2*Math.PI/t)*n,r],Wi=new Map;function co(e,t=!1){if(typeof e!="string")return Ui(e)[t?"flat":"solid"];let n=Wi.get(e);if(n)return n;let r=[],o=(l,c=l)=>{let u=Math.hypot(...c)||1;r.push(...l,c[0]/u,c[1]/u,c[2]/u)},a=(l,c,u,f)=>{o(l,f),o(c,f),o(u,f)},s=(l,c,u,f,d)=>{a(l,c,u,d),a(l,u,f,d)};if(e==="shards"||e==="chunks"){let l=e==="shards",c=l?4:6,u=(f,d)=>l?zt(f,c,(f%2?.26:.63)*(f%c===2?.68:1),-.22):zt(f+(d?.44:0),c,.82+.12*Math.sin(f%c*8),d?.39:-.44);for(let f=0;f<c;f++){let d=u(f,!1),h=u(f+1,!1),p=u(f+1,!0),m=u(f,!0);a([.19,.08,1],m,p),a([-.13,0,l?-.65:-.9],h,d),l||s(d,h,p,m)}}else if(e==="dome"){let l=(c,u)=>zt(c,32,Math.cos(u*Math.PI/12),Math.sin(u*Math.PI/12));for(let c=0;c<32;c++){for(let u=0;u<5;u++)s(l(c,u),l(c+1,u),l(c+1,u+1),l(c,u+1));a(l(c,5),l(c+1,5),[0,0,1])}}else if(e==="ring3"){let l=(c,u)=>{let f=u*Math.PI/3;o(zt(c,32,.92+.08*Math.cos(f),.08*Math.sin(f)),zt(c,32,Math.cos(f),Math.sin(f)))};for(let c=0;c<32;c++)for(let u=0;u<6;u++)l(c,u),l(c+1,u),l(c+1,u+1),l(c,u),l(c+1,u+1),l(c,u+1)}else if(e==="cracks"){let l=c=>{let u;for(let[f,d,h]of c){let p=[[f,d-h,.002],[f,d,h+.002],[f,d+h,.002]];if(u)for(let m of[0,1]){let y=m===0?1:2;s(u[m],p[m],p[y],u[y],[0,m?1:-1,1])}u=p}};l([[0,0,.036],[.25,.04,.03],[.39,-.06,.026],[.71,.02,.014],[1,-.14,.001]]),l([[.25,.04,.016],[.37,.18,.01],[.59,.22,.001]]),l([[.39,-.06,.013],[.54,-.16,.008],[.6,-.31,.001]])}else{let l=e==="spikes",c=l?7:16;for(let u=0;u<c;u++){let f=zt(u,c,.22,0),d=zt(u+1,c,.22,0);if(a([0,0,0],d,f,[0,0,-1]),l)a(f,d,[0,0,1]);else{let h=zt(u+1,c,.22,1),p=zt(u,c,.22,1);o(f),o(d),o(h,d),o(f),o(h,d),o(p,f),a([0,0,1],p,h,[0,0,1])}}}let i=new Float32Array(r);return Wi.set(e,i),i}function Hi(e,t,n,r){let o=e.geometry,a=typeof o=="string"?Bi[o]:co(o).length/6,s=o==="shards"||o==="chunks",i=(e.count??1)*r*n.density,l=i>0?Math.min(4096,Math.max(1,Math.round(i))):0,c=new Float32Array(l*12),u=[t.rgb[e.color??"primary"],t.rgb[e.color2??"secondary"],t.rgb[e.color3??"accent"]],f=ht(t,fe(e.emissive??.25)*t.glow),d=fe(e.variation??(s||l>1?.36:0)),h=e.space!=="view";return(p,m,y,g,v,k)=>{let z=fe(pe(e.erode,m,0));if(!l||!(v>0)||!(k>.003)||z>=1)return;let[M,x,w]=typeof e.pos=="function"?e.pos(m):e.pos??[0,0,0],S=p.view.groundN[2]===1&&p.view.normal[2]===1,R=Ze(p,h,!0,n,!h&&!S),L=typeof o!="string"&&(S||!!p.frame.flatSolids),W=p.view.up[1],F=h&&S?[R.bxx,R.bxy*.5,-R.bxy*W*Math.sqrt(.75)]:[R.bxx,R.bxy,R.bxz],D=h&&S?[R.byx,R.byy*.5,-R.byy*W*Math.sqrt(.75)]:[R.byx,R.byy,R.byz],B=h&&S?[0,W*Math.sqrt(.75),.5]:[R.bnx,R.bny,R.bnz],N=Math.hypot(R.bxx,R.bxy,R.bxz),V=h&&Math.hypot(p.view.groundY[0],p.view.groundY[1],p.view.groundY[2])||1,Z=Math.hypot(R.byx,R.byy,R.byz)/V,A=pe(e.radius,m,o==="spikes"&&l>1?v:0),_=pe(e.rot,m,0)+Me*Pe(g,9)*d,Y=pe(e.tilt,m,0),I=e.speed??(s?1:0),ae=e.lift??(s?1.5:0),J=-(e.gravity??(s?4:0))*t.gravity,X=s||I||ae||J?t.wind:0,oe=Math.max(0,e.drag??0),he=oe>1e-4?(1-Math.exp(-oe*y))/oe:y,ge=oe>1e-4?(y-he)/oe:y*y*.5;for(let j=0;j<l;j++){let K=ne=>d*(Pe(g,j,ne)*2-1),be=_+Me*(j+K(0)*.48)/l,ee=Math.cos(be),Re=Math.sin(be),Be=A*(1+K(1)*.5),T=I*(1+K(2)),ue=ae*(1+K(3)),Q=M+ee*(Be+he*T)+X*ge,we=x+Re*(Be+he*T),Rt=w+ue*he+J*ge;t.floor&&(ue||J||s)&&(zn(M+ee*Be,w,T*ee,ue,X,J,oe,y,t.floor),Q=ye.x,Rt=ye.y,zn(x+Re*Be,w,T*Re,ue,0,J,oe,y,t.floor),we=ye.x);let Ct=(e.spin??(s?6:0))*y*(1+K(4)),b=be+Ct*.63,O=Y+Ct+(s?Me*K(5):0),E=Math.cos(b),P=Math.sin(b),C=Math.cos(O),q=Math.sin(O),te=v*R.s*(1+.8*K(6)),se=1+K(7)*.5,H=j*12;for(let ne of[0,1,2]){if(L){let ie=p.view.right[ne]*N,De=p.view.up[ne]*Z*(S&&h?Math.sqrt(.75):1);c[H+ne]=te*(ie*C-De*q),c[H+4+ne]=-te*p.view.normal[ne],c[H+8+ne]=te*(ie*q+De*C)}else{let ie=F[ne]*E+D[ne]*P;c[H+ne]=te*(ie*C-B[ne]*q),c[H+4+ne]=te*(D[ne]*E-F[ne]*P)*se,c[H+8+ne]=te*(ie*q+B[ne]*C)}c[H+4*ne+3]=(ne===0?R.ox:ne===1?R.oy:R.oz)+R.s*(F[ne]*Q+D[ne]*we+B[ne]*Rt)}}let G=p.frame.stamp({kind:"mesh",geometry:o,count:l,vertices:l*a,instances:c,firstLight:0,lightCount:0,colors:u,alpha:k,add:f,rim:e.rim??.45,erode:z,age:y,seed:Pe(g,13)});return L&&(G.silhouette=!0),G}}var uo=1/60,Aa=36e3,Fa={from:0,target:[0,0],inputs:new Map};function $u(e,t,n){let r=e.controls?.at(-1)??Fa,[o,a]=n.target??Fa.target,s=r.target[0]===o&&r.target[1]===a,i=r.inputs.size===n.inputs.size;if(i){for(let[c,u]of n.inputs)if(r.inputs.get(c)!==u){i=!1;break}}if(s&&i)return;let l=e.controls??=[];l.length>=Aa+512&&l.splice(0,512),l.push({from:t,target:s?r.target:[o,a],inputs:i?r.inputs:new Map(n.inputs)})}var _n={a:1,s:1};function Gi(e,t){let n=t>0&&e>.003&&e<1;_n.a=n?e**(1-t):e,_n.s=n?e**(t*.5):1}function qi(e,t,n,r,o,a=1,s=()=>!1){let i=e.at??0,l=e.space==="ground",c={state:null,steps:0,seed:-1,stopSeen:1/0,rng:new Ye(1)},u=null,f=null,d=null,h=!1,p={partOff:s,input:(x,w)=>(f??u)?.inputs.get(x)??w,get target(){return(f??u)?.target??[0,0]},get intensity(){return u?.intensity??1},density:r,gravity:t.gravity,wind:t.wind,floor:t.floor??null,stopped:!1,sinceStop:0},m=new rn(1/0,i+o.delay),y=0,g=0,v=0,k=new Map,z=0,M={mark(x){if(!u||!d)return;let w=u.frame,S=g++;if(w.markCount-y>=m.limit)return;if(m.level<1){if(v+=m.level,v<1)return;v-=1}let R=h?x.z??0:0,L=Tn(x.sprite,t);if(L){let N=k.get(L)??Ln(L,t);N&&!k.has(L)&&k.set(L,N);let V=pr(L,N),Z=x.age??z,A=x.rand??(N?.randomStart?Pe(u.seed,n,S):0),_=N?yr(N,Z,fe(Z/(x.life||a)),A):t.edge,Y=typeof x.color=="string"?t.rgb[x.color]:x.color,I=w.tex;w.tex=N??L,Gi(u.env,t.solid),w.mark(d,x.x,x.y,R,x.size*t.chunk*o.size*_n.s,V.aspect,L.upright===!0?mr(d,u.view):x.rot??0,V.shape,Y[0],Y[1],Y[2],(x.alpha??1)*_n.a*u.opacity*o.opacity,_,V.param,ht(t,0),0,x.rand??0,0),w.tex=I;return}let W=ln(x.sprite,t),F=W==="glow",D=typeof x.color=="string"?t.rgb[x.color]:x.color,B=ht(t,fe(x.glow??(F?1:.5))*t.glow);Gi(u.env,F?0:t.solid),w.mark(d,x.x,x.y,R,x.size*t.chunk*o.size*_n.s,x.aspect??1,x.rot??0,hr.get(W)??0,D[0],D[1],D[2],(x.alpha??1)*_n.a*u.opacity*o.opacity,F?1:t.edge,.35,B,t.outline>0&&B<.5&&!F?t.outline:0,x.rand??0,0)}};return{mem:c,particles:m,draw(x){let w=(x.age-i-o.delay)*o.rate;if(w<0&&w>-1e-9&&(w=0),!(w>=0))return;let S=Math.floor(w/uo+1e-6);if(!Number.isSafeInteger(S))return;let R=c.rng;u=x;let L=(x.stopAge-i-o.delay)*o.rate,W=x.stopAge!==c.stopSeen&&(c.steps-1)*uo>=(Math.min(x.stopAge,c.stopSeen)-i-o.delay)*o.rate;c.stopSeen=x.stopAge;let F=c.seed===x.seed?c.steps:0;if(c.seed!==x.seed&&delete c.controls,c.controls&&S<F)for(;(c.controls.at(-1)?.from??-1)>=S;)c.controls.pop();(c.state===null||S<c.steps||c.seed!==x.seed||W)&&(c.seed=x.seed,R.reset(je(x.seed,n,81)),c.state=e.init(R),c.steps=0),S-c.steps>Aa&&(R.reset(je(x.seed,n,81)),c.state=e.init(R),c.steps=S-Aa);let D=Math.max(F,c.steps);S>D&&(c.controls||x.target||x.inputs.size)&&$u(c,D,x);let B=c.state,N=0;f=c.steps<F?Fa:null;let V=f?c.controls?.[0]:void 0;for(;c.steps<S;){if(f)if(c.steps>=F)f=null;else for(;V&&V.from<=c.steps;)f=V,V=c.controls?.[++N];let A=c.steps*uo;p.stopped=A>=L,p.sinceStop=p.stopped?A-L:0,e.step(B,uo,A,R,p),c.steps+=1}f=null,p.stopped=w>=L,p.sinceStop=p.stopped?w-L:0,h=sn(x);let Z=!l&&e.facing==="upright"&&h&&nt(x.view);d=Ze(x,l,!1,o,Z),y=x.frame.markCount,g=0,v=1-m.level,z=w,e.draw(B,M,w,p),u=null}}}function Ta(e,t){let n=Math.floor(e),r=e-n;return 12*r*(1-r)*(Pe(n+1,t)-Pe(n,t))}function Xi(e,t,n){if(typeof e=="number")return 0;let r=Math.max(0,t-1e-4),o=Math.min(1,t+1e-4);return(e(o)-e(r))/((o-r)*n)}function Ki(e,t,n,r,o,a,s=0){let i=t.bxx*e.vx+t.byx*e.vy+t.bnx*s,l=t.bxy*e.vx+t.byy*e.vy+t.bny*s,c=t.bxz*e.vx+t.byz*e.vy+t.bnz*s,u=i*n.right[0]+l*n.right[1]+c*n.right[2],f=i*n.up[0]+l*n.up[1]+c*n.up[2],d=Math.hypot(u,f)*r;if(!(d>1e-8))return;let h=t.fxx===t.bxx&&t.fxy===t.bxy&&t.fxz===t.bxz&&t.fyx===t.byx&&t.fyy===t.byy&&t.fyz===t.byz;e.rot=h?Math.atan2(e.vy,e.vx):Math.atan2(f,u),e.aspect*=Math.min(a,1+o*d)}var Vu=new Set(["streak","drop","triangle","petal"]),Yi=new Set(["core","primary","secondary","accent","good","bad","gold"]);function La(e,t){if(typeof e=="function")return(o,a,s)=>{let i=e(o,a);s[0]=i[0],s[1]=i[1],s[2]=i[2]};let n=t.ramp;if(n&&(typeof e=="string"?Yi.has(e):e.some(o=>Yi.has(o))))return(o,a,s)=>Qn(n,fe(o),s);if(typeof e=="string"){let o=t.rgb[e];return(a,s,i)=>{i[0]=o[0],i[1]=o[1],i[2]=o[2]}}let r=e.map(o=>t.rgb[o]);return(o,a,s)=>{let i=fe(o)*(r.length-1),l=Math.min(r.length-2,Math.floor(i)),c=r[Math.max(0,l)]??[1,1,1],u=r[l+1]??c,f=i-l;s[0]=at(c[0],u[0],f),s[1]=at(c[1],u[1],f),s[2]=at(c[2],u[2],f)}}function Lt(e,t){let n=t.timing==="loop"||t.timing==="sustained"||t.timing==="reactive",r=e.at??0,o=e.when==="stop",a=e.loop??(n&&!o),s=e.dur??(a?t.duration:o?(t.release??t.duration)-r:t.duration-r);return{at:r,dur:Math.max(1e-4,s),loop:a,stop:o,ground:e.space==="ground"}}var $e={u:0,k:0},fo=1e-9;function Bt(e,t,n){let r=(t.age-(e.stop?t.stopAge:0)-e.at-n.delay)*n.rate;if(r<0&&r>-fo&&(r=0),!(r>=0))return-1;if(e.loop)return $e.k=Math.floor(r/e.dur),$e.u=r/e.dur-$e.k,r;if(r>e.dur){if(r-e.dur>fo)return-1;r=e.dur}return $e.k=0,$e.u=r/e.dur,r}var xe={a:1,s:1,o:1};function Oa(e,t,n){if(!(t>0)||t===1/0)return 1;let r=e.duration*n/t,o=Math.round(r);return o>=1&&Math.abs(r-o)<=1e-6?o:1}var _a=(e,t)=>(e%t+t)%t,bt={draw(){}};function Ht(e,t,n,r){if(xe.s=r.size,xe.o=n.opacity*r.opacity,t.stop){xe.a=1;return}let o=e.close;if(!o||n.end<=0){xe.a=n.env;return}xe.a=Math.max(0,pe(o.alpha,n.end,1)),xe.s*=Math.max(0,pe(o.size,n.end,1))}var qe=new Ye(1),Ce=[1,1,1],Wt=[0,0,0],Uu={i:0,n:0,u:0,age:0,life:1,r:[0,0,0,0],x:0,y:0,z:0,vx:0,vy:0,size:1,aspect:1,rot:0,alpha:1,rgb:[1,1,1],glow:0};function Zi(e,t,n,r,o,a,s,i,l=!1,c=n,u){let f=e.velocityStretch,d=typeof f=="number"?f:f?.amount??0,h=typeof f=="object"?f.max??5:5,p=Lt(e,t),m=(e.sheet&&n.mark===void 0?n.pictures?.[e.sheet]:void 0)??Tn(e.sprite,n),y=i&&Ln(m,n)?null:m,g=Ln(y,n),v=y?pr(y,g):null,k=ln(e.sprite,n),z=v?v.shape:hr.get(k)??0,M=!y&&k==="glow",x=La(e.color,c),{particles:w,period:S,emit:R,window:L}=li(e,o,p,a),W=p.loop?Oa(t,S,a.rate):1,F=n.jitter,D=e.from??{shape:"point"},B=(typeof e.gravity=="number"?0:e.gravity?.[0]??0)*n.gravity+n.wind,N=(typeof e.gravity=="number"?-e.gravity:e.gravity?.[1]??0)*n.gravity+(s?0:n.lift),V=s&&!p.ground&&e.dir!==void 0&&Math.abs(Math.sin(e.dir))>Math.SQRT1_2,Z=Math.max(0,e.drag??0),A=e.alphaOver??Ee(.6),_=Vu.has(k),Y=e.rot??(_||e.sprite==="spark"||e.sprite==="shard"&&k==="square"?"velocity":0),I=ht(n,y?0:fe(e.glow??(M?1:.5))*n.glow),ae=M?1:n.edge,J=!y&&n.outline>0&&I<.5&&!M?n.outline:0,X=v?v.param:.35,oe=v?v.aspect:1,he=p.ground||e.orbit!==void 0||e.pull?null:n.floor??null,ge=n.blend!==void 0,G=a.delay!==0||a.rate!==1,j=e.alpha??1,K=M?0:n.solid,be=ka(K>0?j:1,!1);i&&(w.instanced=!0);let ee=e.flight,Re=e.depthOffset,Be=u==="weather",T=t.category==="weather"&&!u&&!e.depth,ue=!i&&!p.ground&&!e.orbit&&!e.pull&&!Be&&(ee||N<0&&!T)&&Br(e),Q=!!ee||i&&Rn(i),we=!l&&ee?.path&&Re===void 0&&!g&&!e.each&&!f&&typeof e.color!="function"?{...e,...ee,color:e.color}:void 0,Rt=i??we,Ct=Rt&&Is(Rt,{index:r,look:n,top:s,vertical:V,ax:B,ay:N,drag:Z,paint:x,alphaOver:A,period:S,emit:R,turns:W,shape:z,soft:ae,param:X,add:I,outline:J,solid:K,level:be,rotMode:Y,picAspect:y?oe:0,floor:p.ground?null:n.floor}),b=Uu,O=b.r;return{particles:w,draw(E){let P=w.count,C=(p.stop?E.stopAge:0)+p.at,q=(E.age-C-a.delay)*a.rate;if(q<0&&q>-fo&&(q=0),!(q>=0))return;let te=Math.min(L,p.stop||E.reversed?1/0:(E.stopAge-C-a.delay)*a.rate);Ht(e,p,E,a);let se=xe.a,H=xe.s,ne=xe.o,ie=E.frame.deferSpatial&&Q&&(i||we)&&w.limit>0&&q<Math.min(te,S===1/0?R:1/0)+Ke(e.life);ie&&(E.frame.needsSpatial=!0);let De=ue&&E.frame.contact,Ne=(Q||!!De)&&!ie&&!E.frame.flatParticles&&!p.ground&&nt(E.view),ve=E.frame,Le=Re!==void 0&&(ve.spatialRibbons??(!ve.flatParticles&&nt(E.view))),It=Le&&!p.ground&&nt(E.view),Wn=u&&u!=="cloud",Ac=!p.ground&&nt(E.view)&&(!!Wn||It||Ne&&!l),gt=Ze(E,p.ground,e.flat===!0,a,Ac),Lo=Be&&!he&&ve.contact?Jt(ve.contact,gt,E.ox,E.oy,E.oz):void 0,os=y?.upright===!0?mr(gt,E.view):null;if(Ct&&(!we||!ie&&!E.frame.skipPaths&&(Ne||E.frame.lazyPaths||we.path&&E.fieldPaths?.[we.path]))){Ct(E,gt,w,q,te,se*(p.loop?E.rise:1),H,ne,os,y,Ne);return}let Dt=Ne&&De&&ue&&!l?{...ue,y:Jt(De,gt,E.ox,E.oy,E.oz)}:null;(Ne&&ee&&l||u==="cloud"&&!Dt)&&(gt.bnx=-E.view.groundY[0],gt.bny=-E.view.groundY[1],gt.bnz=-E.view.groundY[2]);let as=l&&Ne&&ee?.path&&!ve.skipPaths?E.fieldPaths?.[ee.path]??ve.reach?.path(ee.path):void 0,Er=d>0&&h>1&&Number.isFinite(h)&&!E.reduced&&!y,Fc=ve.tex;y&&(ve.tex=g??y);let Pr=S!==1/0,Tc=ve.markCount+w.limit;for(let Oo=0;Oo<w.candidates&&ve.markCount<Tc;Oo++){let qt=w.index(Oo,E.seed,r),pn=R>0?R*(qt+Pe(E.seed,r,qt,7919))/P:0,yt=0,Ae=q-pn;if(Pr){if(yt=Math.floor(Ae/S),Ae-=yt*S,yt*S+pn>te&&(yt-=1,Ae+=S),yt*S+pn>te||yt<0&&!E.seamless)continue}else if(Ae<0||pn>te)continue;qe.reset(je(E.seed,r,qt,Pr?E.seamless?_a(yt,W):yt:0)),O[0]=qe.next(),O[1]=qe.next(),O[2]=qe.next(),O[3]=qe.next();let Bn=Math.min(_e(e.life,qe.next(),1),S);if(Ae>=Bn)continue;let Mt=Ae/Bn,Et=0,xt=0,mn=qe.next()*Me,Nt=qe.next(),_o=qe.next();if(D.shape==="disc"||D.shape==="ring"){let de=Nt*Me,Fe=D.shape==="ring"?D.r:D.r*Math.sqrt(_o);Et=Math.cos(de)*Fe+(D.at?.[0]??0),xt=Math.sin(de)*Fe+(D.at?.[1]??0),mn=de}else if(D.shape==="arc"){let de=at(D.a0,D.a1,Nt);Et=Math.cos(de)*D.r+(D.at?.[0]??0),xt=Math.sin(de)*D.r+(D.at?.[1]??0),mn=de}else D.shape==="box"?(Et=(Nt-.5)*D.w+(D.at?.[0]??0),xt=(_o-.5)*D.h+(D.at?.[1]??0)):D.shape==="line"?(Et=at(D.from[0],D.to[0],Nt),xt=at(D.from[1],D.to[1],Nt)):(Et=D.at?.[0]??0,xt=D.at?.[1]??0);let Co=qe.next()-.5,Io=V?Co*Me:e.dir===void 0?mn+Co*(e.spread??0):e.dir+Co*(e.spread??.5),Hn=B,Gn=N;if(s&&n.lift!==0&&(V||e.dir===void 0)){let de=V?Io:mn;Hn+=Math.cos(de)*n.lift,Gn+=Math.sin(de)*n.lift}let Ar=_e(e.speed,qe.next(),0),Pt=0,Fr=0,Do=Ar,bn=0,Xt=0;if(Ne&&ee){let de=2*(l?O[3]:Nt)-1,Fe=ee.from3d.r*Math.cbrt(_o),Kt=Fe*Math.sqrt(1-de*de);l||(Et=ee.from3d.at[0]+Math.cos(mn)*Kt,xt=ee.from3d.at[1]+Math.sin(mn)*Kt);let Cr=(ee.tilt??0)+Math.asin(2*O[3]-1)*.74,Ho=ee.dragZ??Z,Go=Math.sin(Cr)*Ar,ls=Math.exp(-Ho*Ae);Xt=ee.from3d.at[2]+de*Fe,bn=Go,Pt=Xt+Go*(Ho>1e-4?(1-ls)/Ho:Ae),Fr=Go*ls,ee.flowZ&&(Pt+=ee.flowZ*Ae*Math.sin(6*O[1]+Ae)),l?(Pt=de*Fe*.4+(as?us(as,je(E.seed,r),qt,Mt)*(ee.pathScale??1):Pt*.3),Fr*=.3):Do*=Math.cos(Cr)}let Tr=Math.cos(Io)*Do,zr=Math.sin(Io)*Do,jt=Ae,No=.5*Ae*Ae,Lr=1;if(Z>1e-4&&(Lr=Math.exp(-Z*Ae),jt=(1-Lr)/Z,No=(Ae-jt)/Z),u==="cloud"){let de=D.shape==="arc"||D.shape==="line",Fe=D.shape==="box"?D.w*.16:D.shape==="disc"||D.shape==="ring"?D.r*.35:0,Kt=2*O[3]-1;Xt=Kt*Math.min(Fe,t.extent*.16),bn=Kt*Math.min(Math.abs(Ar)*.24,t.extent*.14/Bn)*(de?.5:1),Pt=Xt+bn*jt}else if(u==="burst"){let de=D.shape==="disc"||D.shape==="ring"?D.r:0,Fe=2*O[3]-1;Xt=Fe*de*.65,bn=Fe*Ar*(e.dir===void 0?.68:.22),Pt=Xt+bn*jt}let Je=Et+Tr*jt+Hn*No,et=xt+zr*jt+Gn*No,ut=Tr*Lr+Hn*(Z>1e-4?jt:Ae),ft=zr*Lr+Gn*(Z>1e-4?jt:Ae),gn=0;if(Dt&&!he){if(zn(Et,Math.max(Dt.y,xt),Tr,zr,Hn,Gn,Z,Ae,Dt,Xt,bn,ee?.dragZ),ye.landed&&Dt.limit<0||ye.landed&&Dt.limit===0&&(gn=Math.min(1,ye.since/.09),gn===1))continue;Je=ye.x,et=ye.y,ut=ye.vx,ft=ye.vy,Pt=ye.z,Fr=ye.vz,ee?.flowZ&&!ye.landed&&(Pt+=ee.flowZ*Ae*Math.sin(6*O[1]+Ae))}else he&&(zn(Et,xt,Tr,zr,Hn,Gn,Z,Ae,he),Je=ye.x,et=ye.y,ut=ye.vx,ft=ye.vy);if(e.wobble){let de=Ae*e.wobble.freq;if(Je+=e.wobble.amp*Ur(de+O[0]*97,11),et+=e.wobble.amp*Ur(de+O[1]*97,23),Er){let Fe=e.wobble.amp*e.wobble.freq;ut+=Fe*Ta(de+O[0]*97,11),ft+=Fe*Ta(de+O[1]*97,23)}}let Or=e.orbit===void 0?0:_e(e.orbit,qe.next(),0),jo=Or*Ae;if(jo!==0){let de=Math.cos(jo),Fe=Math.sin(jo),Kt=Je*de-et*Fe;et=Je*Fe+et*de,Je=Kt;let Cr=ut*de-ft*Fe;ft=ut*Fe+ft*de,ut=Cr}if(Er&&Or!==0&&(ut-=Or*et,ft+=Or*Je),e.pull){let de=pe(e.pull.over,Mt,0);if(Er){let Fe=Xi(e.pull.over,Mt,Bn);ut=(1-de)*ut+(e.pull.to[0]-Je)*Fe,ft=(1-de)*ft+(e.pull.to[1]-et)*Fe}Je=at(Je,e.pull.to[0],de),et=at(et,e.pull.to[1],de)}if(F>0){let de=Math.floor(E.age*24+1e-6);Je+=(Pe(E.seed,r+4096,qt,de)-.5)*.24*F,et+=(Pe(E.seed,r+8192,qt,de)-.5)*.24*F}let ss=_e(e.size,qe.next(),1),zc=ss*pe(e.sizeOver,Mt,1)*(1+(n.chunk-1)*fe((.8-ss)/.5)),is=_e(e.aspect,qe.next(),1),Lc=e.spin===void 0?0:_e(e.spin,qe.next(),0)*Ae,Oc=Y==="velocity"?_||e.rot!==void 0||is>=1.25?Math.atan2(ft,ut):0:Y==="radial"?Math.atan2(et,Je):_e(Y,qe.next(),0)+Lc;x(Mt,O[2],Ce),b.i=qt,b.n=P,b.u=Mt,b.age=Ae,b.life=Bn,b.x=Je,b.y=et,b.z=e.depth?(O[3]-.5)*e.depth:Pt,b.vx=ut,b.vy=ft,b.size=zc,b.aspect=is,b.rot=Oc;let _r=pe(A,Mt,1);if(b.alpha=j*_r,b.rgb[0]=Ce[0],b.rgb[1]=Ce[1],b.rgb[2]=Ce[2],b.glow=I,e.each&&e.each(b),Be&&Lo!==void 0&&D.shape==="box"){if(e.name==="splashes")b.y+=Lo-(D.at?.[1]??0)+D.h/2;else if(b.y<Lo)continue}if(u&&!b.z){let de=2*O[3]-1;if(u==="column"&&D.shape==="box")b.z=D.w*Math.sqrt(Nt*(1-Nt))*de;else if(u==="shell"){let Fe=de*1.25;b.z=b.y*Math.sin(Fe),b.y*=Math.cos(Fe)}}gn&&(b.rot=0,b.size*=.48,b.aspect=3+gn*4,b.alpha*=1-gn),Er&&!gn&&Ki(b,gt,E.view,a.rate,d,h,Fr);let _c=e.each&&b.alpha<j*_r?Math.max(0,b.alpha)/(j*_r):1;ge&&(b.glow=I),he&&xt>=he.y&&b.y<he.y&&(b.y=he.y);let $o=0,Vo=0,Uo=0;if(e.world&&(E.originAt(G?C+a.delay+((Pr?yt*S:0)+pn)/a.rate:C+(Pr?yt*S:0)+pn,Wt),$o=Wt[0]-E.ox,Vo=Wt[1]-E.oy,Uo=Wt[2]-E.oz),Dt&&De){let de=De.normal;b.y=Math.max(b.y,Dt.y-($o*de[0]+Vo*de[1]+Uo*de[2])/Math.max(1e-8,gt.s))}Re!==void 0&&(b.z=Le?b.z+(typeof Re=="function"?Re(b):Re):0);let Wo=b.alpha*se*(p.loop?E.rise:1),Bo=b.size*H;if(K>0){Bo*=be.size,Wo*=be.a;let de=fe(_r*_c*se*(p.loop?E.rise:1));de>.003&&de<1&&(Bo*=de**(K*.5),Wo*=de**-K)}ve.mark(gt,b.x,b.y,b.z,Bo,y?oe:b.aspect,os??b.rot,z,b.rgb[0],b.rgb[1],b.rgb[2],Wo*ne,g?yr(g,Ae,Mt,O[2]):ae,X,b.glow,J,O[2],Mt,$o,Vo,Uo)}y&&(ve.tex=Fc)}}}var it=[],lt=[],ct=[],Cn=[];function Ji(e,t,n,r,o,a,s,i,l,c,u){let f=0,d=0,h=0,p=0,m=0,y=0,g=0,v=0,k=0,z=0;for(let M=0;M<t;M+=1){let x=Math.max(0,M-1),w=Math.min(t-1,M+1),S=(it[w]??0)-(it[x]??0),R=(lt[w]??0)-(lt[x]??0),L=(ct[w]??0)-(ct[x]??0),W=r*L-o*R,F=o*S-n*L,D=n*R-r*S,B=Math.hypot(W,F,D)||1,N=t>1?M/(t-1):0,V=a(N)/B;W*=V,F*=V,D*=V;let Z=it[M]??0,A=lt[M]??0,_=ct[M]??0;if(s(i(N),0,Ce),M>0){let Y=Z-W,I=A-F,ae=_-D,J=Z+W,X=A+F,oe=_+D,he=(f+g+Y+J)/4,ge=(d+v+I+X)/4,G=(h+k+ae+oe)/4,j=(z+N)/2,K=(p+Ce[0])/2,be=(m+Ce[1])/2,ee=(y+Ce[2])/2;e.vert(f,d,h,c,z,-1,u,p,m,y,l),e.vert(g,v,k,c,z,1,u,p,m,y,l),e.vert(he,ge,G,c,j,0,u,K,be,ee,l),e.vert(g,v,k,c,z,1,u,p,m,y,l),e.vert(J,X,oe,c,N,1,u,Ce[0],Ce[1],Ce[2],l),e.vert(he,ge,G,c,j,0,u,K,be,ee,l),e.vert(J,X,oe,c,N,1,u,Ce[0],Ce[1],Ce[2],l),e.vert(Y,I,ae,c,N,-1,u,Ce[0],Ce[1],Ce[2],l),e.vert(he,ge,G,c,j,0,u,K,be,ee,l),e.vert(Y,I,ae,c,N,-1,u,Ce[0],Ce[1],Ce[2],l),e.vert(f,d,h,c,z,-1,u,p,m,y,l),e.vert(he,ge,G,c,j,0,u,K,be,ee,l)}f=Z-W,d=A-F,h=_-D,g=Z+W,v=A+F,k=_+D,p=Ce[0],m=Ce[1],y=Ce[2],z=N}}function Wu(e,t,n,r,o){let a,s=Lt(e,t),i=La(e.color,n),l=Math.max(2,e.segments??24),c=ht(n,fe(e.glow??.5)*n.glow),u=e.taper??(f=>Math.sin(Math.PI*f)**.6);return{draw(f){if(Bt(s,f,r)<0)return;let d=$e.u,h=fe(pe(e.head,d,1)),p=fe(pe(e.tail,d,0));Ht(e,s,f,r);let m=xe.s,y=xe.o,g=pe(e.alpha,d,1)*xe.a*(s.loop?f.rise:1);if(h-p<1e-4||g*y<=.003)return;let v=1;n.solid>0&&g<1&&(v=g**n.solid,g**=1-n.solid);let k=Ze(f,s.ground,!0,r),{frame:z,view:M}=f,x=sn(f),w=!1;for(let R=0;R<=l;R+=1){let L=e.path(at(p,h,R/l),d);L.length===3&&(w=!0),!(x&&(Cn[3*R]=L[0],Cn[3*R+1]=L[1],Cn[3*R+2]=L[2]??0,w))&&(it[R]=k.ox+k.s*(k.bxx*L[0]+k.byx*L[1]),lt[R]=k.oy+k.s*(k.bxy*L[0]+k.byy*L[1]),ct[R]=k.oz+k.s*(k.bxz*L[0]+k.byz*L[1]))}if(w&&x){let L=!s.ground&&nt(M)?Ze(f,!1,!1,r,!0):k;for(let W=0;W<=l;W+=1){let F=Cn[3*W],D=Cn[3*W+1],B=Cn[3*W+2];it[W]=L.ox+L.s*(L.bxx*F+L.byx*D+L.bnx*B),lt[W]=L.oy+L.s*(L.bxy*F+L.byy*D+L.bny*B),ct[W]=L.oz+L.s*(L.bxz*F+L.byz*D+L.bnz*B)}}if(!w&&z.reach&&f.depthLayout!==!1&&!f.reduced&&!z.clip&&!z.blend&&(a??=Ni(t,e,n,o))){let R=Math.hypot(it[l]-it[0],lt[l]-lt[0],ct[l]-ct[0]),L=Math.min(R*.085,k.s*t.extent*.12),W=f.view.groundY;if(L>0){for(let F=1;F<l;F++){let D=F/l,B=4*L*D*(1-D);it[F]=it[F]-B*W[0],lt[F]=lt[F]-B*W[1],ct[F]=ct[F]-B*W[2]}z.reach.used?.("layout")}}let S=pe(e.width,d,.1)*.5*k.s*v*m;Ji(f.frame,l+1,k.bnx,k.bny,k.bnz,R=>S*u(R),i,R=>at(p,h,R),g*y,c,n.edge)}}}function Bu(e,t,n,r){let o=Lt(e,t),a=La(e.color,n),s=Math.max(2,e.segments??20),i=ht(n,fe(e.glow??.6)*n.glow);return{draw(l){if(Bt(o,l,r)<0)return;let c=$e.u;Ht(e,o,l,r);let u=xe.s,f=xe.o,d=pe(e.alpha,c,1)*xe.a*(o.loop?l.rise:1);if(d*xe.o<=.003)return;let h=1;n.solid>0&&d<1&&(h=d**n.solid,d**=1-n.solid);let p=Ze(l,o.ground,!0,r),m=l.reversed?l.rawAge:Math.min(l.rawAge,l.stopAge);for(let g=0;g<=s;g+=1)l.originAt(Math.max(0,m-e.length*(1-g/s)),Wt),it[g]=Wt[0],lt[g]=Wt[1],ct[g]=Wt[2];if(r.tf){let g=p.ox-l.ox,v=p.oy-l.oy,k=p.oz-l.oz;for(let z=0;z<=s;z+=1)it[z]=(it[z]??0)+g,lt[z]=(lt[z]??0)+v,ct[z]=(ct[z]??0)+k}let y=pe(e.width,c,.1)*.5*p.s*h*u;Ji(l.frame,s+1,p.bnx,p.bny,p.bnz,g=>y*g**.7,a,g=>g,d*f,i,n.edge)}}}function Ca(e){return{kind:"shape",def:e,screen:!1,anchor:null,pos:[0,0,0],u:[1,0,0],v:[0,1,0],p:new Float32Array(16),c:new Float32Array(12),t:[0,0,0,1],add:0,aspect:1,unit:0}}function za(e,t,n,r,o,a,s,i,l,c=0,u=-1,f=1){let d=0;for(let y in t.params){if(d>=16)break;let g=pe(n.p?.[y],o,t.params[y]??0),v=l?g*pe(l[y],c,1):g;e.p[d]=d===u?v*f:v,d+=1}let h=r.rgb[n.color??"primary"],p=r.rgb[n.color2??n.color??"primary"],m=r.rgb[n.color3??n.color2??n.color??"primary"];e.c.set(h,0),e.c.set(p,4),e.c.set(m,8),e.c[3]=a,e.c[7]=s,e.c[11]=i}function el(e,t,n,r,o){let a=t.space==="ground",s=(r.length===3||t.facing!==void 0)&&sn(e);if(o&&(o.spatialPos=s&&r.length===3),!s)return Ze(e,a,!0,n);let i=r.length===3&&!a&&nt(e.view),l=Ze(e,a,!0,n,i),c=t.facing??(a?"floor":"camera"),u=c!=="camera",f=u===a&&!i?l:Ze(e,u,!0,n);if(l.lying=f.lying,l.fxx=f.bxx,l.fxy=f.bxy,l.fxz=f.bxz,l.fyx=f.byx,l.fyy=f.byy,l.fyz=f.byz,c!=="camera"&&c!=="floor"){let d=c==="upright"?0:c[0],h=c==="upright"?0:a?c[2]:c[1],p=c==="upright"?1:a?-c[1]:c[2],m=Math.hypot(d,p),y=Math.hypot(m,h),g=m?p/m:1,v=m?d/m:0,k=y?h/y:0,z=y?m/y:1,M=Math.hypot(f.bxx,f.bxy,f.bxz),x=Math.hypot(f.byx,f.byy,f.byz),w=v*M/(x||1),S=v*x/(M||1);l.fxx=g*f.bxx+w*f.byx,l.fxy=g*f.bxy+w*f.byy,l.fxz=g*f.bxz+w*f.byz,l.fyx=k*(g*f.byx-S*f.bxx)+z*x*f.bnx,l.fyy=k*(g*f.byy-S*f.bxy)+z*x*f.bny,l.fyz=k*(g*f.byz-S*f.bxz)+z*x*f.bnz,l.lying=m===0&&y>0}return l}function Qi(e,t,n,r,o){return el(e,t,n,r,o)}function In(e,t,n,r,o,a,s,i=!1){let l=Lt(t,n),c=l.loop?Oa(n,l.dur,a.rate):1,u=Ca(e),f=ht(r,fe(t.glow??.5)*r.glow),d=typeof t.size=="object"?t.size[0]:t.size,h=typeof t.size=="object"?t.size[1]:t.size,p=r.solid,m=p>0?Oi(e,t.alpha):null,y=typeof r.mark=="object"?r.mark:null,g=Ln(r.mark===void 0&&t.sheet?r.pictures?.[t.sheet]??null:y,r),v=y??g,k=v?pr(v,g):typeof r.mark=="string"?{shape:hr.get(r.mark)??0,param:.35,aspect:1}:null,z=r.mark==="glow",M=v?ht(r,0):f,x=k?new rn(1,l.at+a.delay,l.stop):void 0;x&&!l.loop&&(x.until=x.at+(l.dur+fo)/a.rate);let w=R=>typeof t.pos=="function"?t.pos(R):t.pos??[0,0],S={particles:x,shapePos:t.pos?R=>Bt(l,R,a)<0?void 0:w($e.u):void 0,draw(R,L){let W=Bt(l,R,a);if(W<0)return;let F=$e.u;Ht(t,l,R,a);let D=pe(t.alpha,F,1),B=xe.a*(l.loop?R.rise:1);if(k){if(x?.limit===0)return;let oe=D*B,he=xe.s;p>0&&!z&&oe>.003&&oe<1&&(he*=oe**(p*.5),oe**=1-p);let ge=pe(d,F,1)*he,G=pe(h,F,1)*he;if(oe*xe.o<=.003||ge<=0||G<=0)return;let j=L??w(F),K=Qi(R,t,a,j,S),be=r.rgb[t.color??"primary"],ee=R.frame,Re=ee.tex;v&&(ee.tex=g??v),ee.mark(K,j[0],j[1],S.spatialPos?j[2]:0,v?Math.min(G,ge/k.aspect):G,v?k.aspect:ge/G,v?.upright===!0?mr(K,R.view):pe(t.rot,F,0),k.shape,be[0],be[1],be[2],oe*xe.o,g?yr(g,F*l.dur,F,Pe(R.seed,o)):z?1:r.edge,k.param,M,!v&&!z&&r.outline>0&&M<.5?r.outline:0,.5,F),v&&(ee.tex=Re),s&&g&&ee.volumeSlots!==void 0&&(za(u,e,t,r,F,Pe(R.seed,37287),ge,G),u.t[0]=W,u.t[1]=F,u.t[2]=Pe(R.seed,o,$e.k),u.t[3]=oe*xe.o,u.add=f);return}m&&_i(m,p,fe(D/m.peak*B));let N=D*B*(m?st.a:1),V=pe(d,F,1)*xe.s*(m?st.size:1),Z=pe(h,F,1)*xe.s*(m?st.size:1);if(N*xe.o<=.003||V<=0||Z<=0)return;i&&Z<V&&(Z=Math.sqrt(V*Z));let A=L??w(F),_=Qi(R,t,a,A,S),Y=pe(t.rot,F,0),I=Math.cos(Y),ae=Math.sin(Y);S.spatialPos?(u.pos[0]=_.ox+_.s*(_.bxx*A[0]+_.byx*A[1]+_.bnx*A[2]),u.pos[1]=_.oy+_.s*(_.bxy*A[0]+_.byy*A[1]+_.bny*A[2]),u.pos[2]=_.oz+_.s*(_.bxz*A[0]+_.byz*A[1]+_.bnz*A[2])):(u.pos[0]=_.ox+_.s*(_.bxx*A[0]+_.byx*A[1]),u.pos[1]=_.oy+_.s*(_.bxy*A[0]+_.byy*A[1]),u.pos[2]=_.oz+_.s*(_.bxz*A[0]+_.byz*A[1]));let J=V*_.s,X=Z*_.s;u.u[0]=(_.fxx*I+_.fyx*ae)*J,u.u[1]=(_.fxy*I+_.fyy*ae)*J,u.u[2]=(_.fxz*I+_.fyz*ae)*J,u.v[0]=(_.fyx*I-_.fxx*ae)*X,u.v[1]=(_.fyy*I-_.fxy*ae)*X,u.v[2]=(_.fyz*I-_.fxz*ae)*X,u.lying=_.lying,u.floor=_.floor,za(u,e,t,r,F,Pe(R.seed,37287),V,Z,l.stop||R.end<=0?void 0:t.close?.p,R.end,m?m.slot:-1,st.thin),u.t[0]=W,u.t[1]=F,u.t[2]=Pe(R.seed,o,R.seamless?_a($e.k,c):$e.k),u.t[3]=N*xe.o,u.add=f,u.aspect=V/Z,R.frame.items.push(u)}};return s?gr(s,S,u):S}function Hu(e,t,n,r,o,a){let s=Lt(t,n),i=Ca(e);i.screen=!0;let l=t.fallback&&t.fallback!=="none"?In(t.fallback.shape,t.fallback.spec,n,r,o,a):null,c=s.at+a.delay,u=s.dur/a.rate;return{particles:l?.particles,draw(f){if(e.warp&&(!f.sceneImage||f.reduced)){l&&!f.reduced&&l.draw(f);return}if(t.flash&&f.reduced)return;let d=Bt(s,f,a);if(d<0)return;let h=$e.u;Ht(t,s,f,a);let p=pe(t.alpha,h,1)*xe.a*(s.loop?f.rise:1),m=t.flash?Math.min(p*xe.o,f.flashMax??1):p*xe.o;m<=.003||t.flash&&!f.flashOn(o,$e.k,(s.stop?f.stopAge:0)+c+$e.k*u)||(i.anchor=t.anchored?[f.ox,f.oy,f.oz]:null,i.pos[0]=f.ox,i.pos[1]=f.oy,i.pos[2]=f.oz,i.unit=f.s*a.size,za(i,e,t,r,h,Pe(f.seed,37287),0,0),i.t[0]=d,i.t[1]=h,i.t[2]=Pe(f.seed,o),i.t[3]=m,i.add=0,f.frame.items.push(i))}}}function Gu(e,t,n,r,o){let a=Lt(e,t),s=n.theme.font,i={kind:"text",text:e.text??r,family:s.family,weight:s.weight,outline:s.outline,pos:[0,0,0],u:[1,0,0],v:[0,1,0],rgba:[1,1,1,1]},l=n.rgb[e.color];return{draw(c){if(Bt(a,c,o)<0||i.text==="")return;let u=$e.u;Ht(e,a,c,o);let f=pe(e.alpha,u,1)*xe.a*(a.loop?c.rise:1),d=pe(e.size,u,.5)*xe.s;if(f*xe.o<=.003||d<=0)return;let h=typeof e.pos=="function"?e.pos(u):e.pos??[0,0],p=pe(e.rot,u,0),m=d*.5;if((h.length===3||e.facing!==void 0)&&sn(c)){let g=el(c,e,o,h),v=Math.cos(p),k=Math.sin(p),z=h.length===3?h[2]:0;i.pos[0]=g.ox+g.s*(g.bxx*h[0]+g.byx*h[1]+g.bnx*z),i.pos[1]=g.oy+g.s*(g.bxy*h[0]+g.byy*h[1]+g.bny*z),i.pos[2]=g.oz+g.s*(g.bxz*h[0]+g.byz*h[1]+g.bnz*z);let M=m*g.s;i.u[0]=(g.fxx*v+g.fyx*k)*M,i.u[1]=(g.fxy*v+g.fyy*k)*M,i.u[2]=(g.fxz*v+g.fyz*k)*M,i.v[0]=(g.fyx*v-g.fxx*k)*M,i.v[1]=(g.fyy*v-g.fxy*k)*M,i.v[2]=(g.fyz*v-g.fxz*k)*M,i.lying=g.lying,i.rgba[0]=l[0],i.rgba[1]=l[1],i.rgba[2]=l[2],i.rgba[3]=f*xe.o,i.floor=g.floor}else{let g=o.tf?p+o.tf.rot:p,v=Math.cos(g),k=Math.sin(g),z=o.tf?m*o.tf.sx:m,M=o.tf?m*o.tf.sy:m,x=Ze(c,!1,!1,o),w=z*x.s,S=M*x.s,R=c.view.right,L=c.view.up;i.pos[0]=x.ox+x.s*(R[0]*h[0]+L[0]*h[1]),i.pos[1]=x.oy+x.s*(R[1]*h[0]+L[1]*h[1]),i.pos[2]=x.oz+x.s*(R[2]*h[0]+L[2]*h[1]),i.u[0]=(R[0]*v+L[0]*k)*w,i.u[1]=(R[1]*v+L[1]*k)*w,i.u[2]=(R[2]*v+L[2]*k)*w,i.v[0]=(L[0]*v-R[0]*k)*S,i.v[1]=(L[1]*v-R[1]*k)*S,i.v[2]=(L[2]*v-R[2]*k)*S,i.lying=!1,i.rgba[0]=l[0],i.rgba[1]=l[1],i.rgba[2]=l[2],i.rgba[3]=f*xe.o,i.floor=x.floor}c.frame.items.push(i)}}}function qu(e,t,n,r){let o=Lt(e,t),a=n.rgb[e.color];return{draw(s){if(!s.lights||Bt(o,s,r)<0)return;Ht(e,o,s,r);let i=pe(e.intensity,$e.u,1)*xe.a*(o.loop?s.rise:1)*xe.o*s.lightGain;if(i<=.003)return;let l=e.pos?.length===3&&sn(s),c=l&&!o.ground&&nt(s.view),u=Ze(s,o.ground,!1,r,c),f=e.pos?.[0]??0,d=e.pos?.[1]??0,h=l?e.pos?.[2]??0:0,p={x:u.ox+u.s*(u.bxx*f+u.byx*d+u.bnx*h),y:u.oy+u.s*(u.bxy*f+u.byy*d+u.bny*h),z:u.oz+u.s*(u.bxz*f+u.byz*d+u.bnz*h),r:a[0],g:a[1],b:a[2],intensity:i,radius:e.radius*u.s};s.reduced&&Kr.add(p),s.frame.lights.push(p)}}}var cn=class{layers=[];timed=[];motionFn=null;flashes=0;flashClocks=[];loopSounds=0;uses=[];paints=new Set;p;strength;get intensity(){return this.strength.read=!0,this.strength.value}duration;label;look;rand;def;density;top;reduced;inputs;aim;parts;flash;flashMax;particleSize;pictured=new Set;constructor(t){this.def=t.def,this.look=t.look,this.p=t.params,this.strength={value:t.intensity,read:!1},this.duration=t.def.duration,this.label=t.text,this.rand=new Ye(je(t.seed,45341)),this.density=t.density*(t.reduced?.5:1),this.reduced=t.reduced,this.inputs=t.inputs,this.aim=t.aim,this.parts=t.parts??null,this.flash=t.flash??1,this.flashMax=t.flashMax??1,this.particleSize=t.particleSize??1,this.top=t.top===!0}grains(t){return this.particleSize===1?t:{...t,size:t.size*this.particleSize}}partMods(t){return t!==void 0&&this.parts&&Object.hasOwn(this.parts,t)?this.parts[t]:void 0}partOff(t){return this.partMods(t)?.off===!0}part(t,...n){let r=new Set;for(let a of n)if(typeof a=="function")r=this.paints=null;else for(let s of typeof a=="string"?[a]:a??[])r?.add(s),this.paints?.add(s);let o=this.partMods(t);return o?o.off?null:{look:Sn(this.look,o,jr(r),this.look.backdrop==="light"&&this.def.timing!=="transition"),mods:Li(o)}:{look:this.look,mods:zi}}paintedPart(t){let n=t.color,r=Array.isArray(n)?n:void 0,o=t.material??r?.material,a=!!o&&n==="core"&&"color2"in t&&t.color2==="primary"&&t.color3==="secondary",s="color2"in t||"color3"in t?this.part(t.name,n,t.color2,t.color3,a?"accent":void 0):this.part(t.name,n);if(!o)return s;let i=this.uses[this.uses.length-1];i.material=o;let l=r?[...r]:typeof n=="string"?[n]:[];return"color2"in t&&t.color2&&l.push(t.color2),"color3"in t&&t.color3&&l.push(t.color3),i.materialRoles=r?.start==="head"?l.reverse():l,s&&(s.look=Vr(s.look,o,a),i.materialColors=l.map(c=>s.look.rgb[c])),s}get target(){return this.aim.target}input(t,n){return this.inputs.get(t)??n}recoloured(t,n=!1){return!n&&this.look.recoloured===!0||t!==void 0&&wn(this.parts?.[t]?.colors)}field(t){let n={kind:"field",name:t.name,at:t.at??0,when:t.when??"start",ground:t.space==="ground"};t.from3d&&(n.from3d=t.from3d),t.path&&(n.path=t.path),(t.rate??t.count)===0&&(n.empty=!0),this.uses.push(n);let r=this.paintedPart(t);if(!r){this.layers.push(bt);return}let o=this.layers.length,{look:a,mods:s}=r,i=c=>Zi(c,this.def,a,o,this.density*s.density,this.grains(s),this.top,c),l=i(t);this.layers.push(pt(Rn(t)?l:lo(l,this.def,t,a,this.parts?.[t.name??""],o,c=>i({...t,...c.launch})),a))}sprites(t){let n={kind:"sprites",...t.sheet?{sheet:t.sheet}:{},name:t.name,at:t.at??0,when:t.when??"start",ground:t.space==="ground"};t.flight&&(n.from3d=t.flight.from3d),t.flight?.path&&(n.path=t.flight.path),(t.rate??t.count)===0&&(n.empty=!0),this.uses.push(n);let r=this.paintedPart(t);if(!r){this.layers.push(bt);return}let o=this.layers.length,{look:a,mods:s}=r,i=(l,c,u=!1,f=c,d)=>Zi(l,this.def,c,o,this.density*s.density,this.grains(s),this.top,void 0,u,f,d);this.layers.push(pt(lo(i(t,a),this.def,t,a,this.parts?.[t.name??""],o,(l,c)=>{if(!c){let f=l.spread==="weather"&&t.from?.shape==="box"?this.p.area||t.from.w:t.depth;return i({...t,depth:f,flight:l.launch},a,!l.spread,a,l.spread)}let u=[1,1,1];return i(t,{...a,mark:{...c,tint:!0},rgb:{...a.rgb,secondary:u,primary:u,accent:u,core:u}},!1,a)},void 0,Ca),a))}ribbon(t){this.uses.push({kind:"ribbon",name:t.name,at:t.at??0,when:t.when??"start",ground:t.space==="ground"});let n=this.paintedPart(t);this.layers.push(n?pt(Wu(t,this.def,n.look,n.mods,this.parts?.[t.name??""]),n.look):bt)}trail(t){this.uses.push({kind:"trail",name:t.name,at:t.at??0,when:t.when??"start",ground:t.space==="ground"});let n=this.paintedPart(t);this.layers.push(n?pt(Bu(t,this.def,n.look,n.mods),n.look):bt)}shape(t,n){if(t.flash)throw new Error(`Flash "${t.name}" must use fx.post so the flash limiter can count it`);if(t.warp)throw new Error(`shape "${t.name}" is a warp: draw it with fx.post(shape, { anchored: true, fallback }), not fx.shape`);this.uses.push({kind:"shape",...n.sheet?{sheet:n.sheet}:{},name:n.name,at:n.at??0,when:n.when??"start",ground:n.space==="ground",shape:t.name,...n.p?{p:n.p}:{}});let r=this.paintedPart(n),o=r!==null&&typeof r.look.mark=="object"&&n.name!==void 0&&this.pictured.has(n.name);r&&typeof r.look.mark=="object"&&n.name!==void 0&&this.pictured.add(n.name);let a=r&&r.look.mark===void 0&&(!n.name||this.parts?.[n.name]?.volumetric!==!1)?br(n,t,n.sheet?r.look.pictures?.[n.sheet]:void 0):void 0;if(!r||o){this.layers.push(bt);return}let s=this.layers.length,{look:i,mods:l}=r,c=In(t,n,this.def,i,s,l,a);this.layers.push(pt(lo(c,this.def,n,i,this.parts?.[n.name??""],s,(u,f)=>{if(!f||!u.sheet)return In(t,{...n,space:"ground"},this.def,i,s,l,void 0,u.foreshortened);let d=i.rgb[n.color],h=i.rgb[n.color2??n.color],p={...i.rgb,core:d,accent:d,primary:h,secondary:i.rgb[n.color3??n.color2??n.color]};return In(t,{...n,sheet:u.sheet},this.def,{...i,rgb:p,pictures:{...i.pictures,[u.sheet]:f}},s,l,br(n,t,f))},t),i))}volume(t){let{fallback:n,sequence:r,material:o}=t;if(!n?.name||n.flash||n.warp)throw new Error("A volume needs an ordinary fallback shape");this.uses.push({kind:"volume",name:t.name,at:t.at??0,when:t.when??"start",fallback:!0,fallbackShape:!0,shape:n.name,sequence:r,p:t.p});let a={...t,material:o,color:t.color??"core",color2:t.color2??"primary",color3:t.color3??"secondary",glow:t.glow??(o==="fire"?.65:0)},s=this.paintedPart(a);if(!s){this.layers.push(bt);return}let i=In(n,a,this.def,s.look,this.layers.length,s.mods);this.layers.push(pt(t.volumetric===!1||this.parts?.[t.name]?.volumetric===!1?i:gr(t,i),s.look))}mesh(t){if(this.uses.push({kind:"mesh",name:t.name,at:t.at??0,when:t.when??"start",ground:t.space!=="view",geometry:t.geometry,fallback:t.fallback!==void 0,empty:t.count===0}),t.fallback&&t.fallback!=="none"&&(t.fallback.shape.flash||t.fallback.shape.warp))throw new Error(`mesh "${t.name}": its fallback "${t.fallback.shape.name}" is a flash or a warp. A fallback is an ordinary shape`);let n=this.part(t.name,t.color??"primary",t.color2??"secondary",t.color3??"accent");if(!n){this.layers.push(bt);return}let{look:r,mods:o}=n,a=this.layers.length,s=Lt(t,this.def),i=Oa(this.def,s.dur,o.rate),l=Hi(t,r,o,this.density),c=t.fallback&&t.fallback!=="none"?In(t.fallback.shape,t.fallback.spec,this.def,r.mark?{...r,mark:void 0}:r,a,o):null;this.layers.push(pt({draw(u){if(Bt(s,u,o)<0)return;Ht(t,s,u,o);let f=$e.u,d=je(u.seed,a,u.seamless?_a($e.k,i):$e.k),h=pe(t.alpha,f)*xe.a*(s.loop?u.rise:1),p=pe(t.size,f)*xe.s;r.solid>0&&h>.003&&h<1&&(p*=h**(r.solid*.5),h**=1-r.solid);let m=l(u,f,f*s.dur,d,p,h*xe.o);if(m){if(c){let y=u.frame.items.length;c.draw(u);let g=u.frame.items.length>y?u.frame.items.pop():null;g?.kind==="shape"&&(m.fallback=g)}u.frame.items.push(m)}}},r))}post(t,n){if(n.fallback&&n.fallback!=="none"&&n.fallback.shape.flash)throw new Error("A flash cannot be a warp fallback");t.flash&&(n={...n,flash:!0});let r=n.flash?this.flashMax>0?this.flash:0:1,o=r>0?this.part(n.name,n.color??"primary",n.color2,n.color3):null,a=o&&r<1?{look:o.look,mods:{...o.mods,opacity:o.mods.opacity*r}}:o;if(n.flash&&a){this.flashes+=1;let s=Lt(n,this.def);this.flashClocks.push({layer:this.layers.length,at:s.at+a.mods.delay,dur:s.dur/a.mods.rate,loop:s.loop,stop:s.stop})}this.uses.push({kind:"post",name:n.name,at:n.at??0,when:n.when??"start",shape:t.name,flash:n.flash===!0,warp:t.warp===!0,fallback:n.fallback!==void 0,...n.p?{p:n.p}:{},...n.fallback&&n.fallback!=="none"?{fallbackShape:!0}:{}}),this.layers.push(a?pt(Hu(t,n,this.def,a.look,this.layers.length,a.mods),a.look):bt)}text(t){this.uses.push({kind:"text",name:t.name,at:t.at??0,when:t.when??"start",ground:t.space==="ground"});let n=this.part(t.name,t.color);this.layers.push(n?pt(Gu(t,this.def,n.look,this.label,n.mods),n.look):bt)}light(t){this.uses.push({kind:"light",name:t.name,at:t.at??0,when:t.when??"start",ground:t.space==="ground"});let n=this.part(t.name,t.color);this.layers.push(n?qu(t,this.def,n.look,n.mods):bt)}sim(t){this.uses.push({kind:"sim",name:t.name,at:t.at??0,when:"start",ground:t.space==="ground"}),this.paints=null;let n=this.part(t.name);if(!n){this.layers.push(bt);return}let r=a=>qi(a,n.look,this.layers.length,this.density*n.mods.density,this.grains(n.mods),this.duration,s=>this.partOff(s)),o=this.def.category==="weather"&&t.name==="splashes"&&t.space!=="ground"?Di(t,r,this.p.area??0,n.look,this.partMods(t.name)):r(t);this.layers.push(pt(o,n.look))}feel(t){let n=this.reduced?{...t,shake:0,zoom:0,hitstop:Math.min(t.hitstop??0,60)}:t;this.timed.push({at:t.at??0,when:t.when??"start",kind:"feel",feel:n})}sound(t,n={}){n.loop&&(this.loopSounds+=1),this.timed.push({at:n.at??0,when:n.when??"start",kind:"sound",sound:n,name:t})}signal(t,n){this.timed.push({at:n,when:"start",kind:"signal",name:t})}motion(t){this.motionFn=t}};var tl=new WeakMap;function nl(e,t){let n=tl.get(e);if(n||tl.set(e,n=new WeakMap),n.has(t))return n.get(t);let r;try{let o=new cn({def:e,look:{...t,recoloured:!0},params:An(e),intensity:1,text:"",seed:1,density:1,reduced:!1,inputs:new Map,aim:{target:null}});e.build(o),r=jr(o.paints)}catch{r=void 0}return n.set(t,r),r}var ho=class extends cn{found=[];restyled;warps;constructor(t,n){super(t),this.restyled=t.parts??null,this.warps=n}note(t,n,r,o=!1,a=!1){let s=n!==void 0&&this.restyled&&Object.hasOwn(this.restyled,n)?this.restyled[n]:void 0;if(s?.off)return;let i=r?{kind:t,shape:r}:{kind:t};if(o&&(i.screen=!0),a&&(i.spatial=!0),t==="text"){let c=this.look.theme.font;i.font={family:c.family,weight:c.weight,outline:c.outline}}let l=r?.warp?void 0:Sn(this.look,s).blend;(l==="multiply"||l==="screen")&&(i.blend=l),this.found.push(i)}field(t){this.note("field",t.name,void 0,!1,Rn(t)),super.field(t)}sprites(t){this.note("marks",t.name),super.sprites(t)}sim(t){this.note("marks",t.name),super.sim(t)}ribbon(t){this.note("ribbon",t.name),super.ribbon(t)}trail(t){this.note("ribbon",t.name),super.trail(t)}text(t){this.note("text",t.name),super.text(t)}shape(t,n){this.note("shape",n.name,t),super.shape(t,n)}volume(t){this.note("shape",t.name,t.fallback),super.volume(t)}mesh(t){this.note("mesh",t.name),typeof t.geometry!="string"&&t.fallback&&t.fallback!=="none"&&this.note("shape",t.name,t.fallback.shape),super.mesh(t)}post(t,n){!t.warp||this.warps?this.note("shape",n.name,t,!0):n.fallback&&n.fallback!=="none"&&this.note("shape",n.name,n.fallback.shape),super.post(t,n)}};function Xu(e,t){let n={};for(let[r,o]of Object.entries(e.params))n[r]=o[t];return n}function Ku(e,t,n,r){let o=Jn(e.theme,n),a=lr(e,n.backdrop),s=t.elemental?e.element??null:null;if(o!==e.theme)return kn(Ft(o,s,a),n);let i=`${s?s.id:""}|${a}`,l=r.get(i);return l||(l=Ft(o,s,a),r.set(i,l)),kn(l,n)}function Yu(e){let t=new Set(e.effects.map(c=>c.id)),n=dr(e.effects),r=e.styles?.["*"],o=new Map,a=(c,u)=>{if(!t.has(c))return;let f=o.get(c)??[];f.push([r,e.styles?.[c],...u]),o.set(c,f)},s=c=>e.theme.events?.[c]??e.events?.[c],i=(c,u,f)=>{if(t.has(c)){a(c,u);return}let d=e.combos&&Object.hasOwn(e.combos,c)?e.combos[c]:void 0,h=d?void 0:n.get(c);if(h){a(h.id,u);return}if(!d||f>=8)return;let p=[d.style,e.styles?.[c],...u];for(let m of d.steps??[])l(m,p,f+1)},l=(c,u,f)=>{if(!(typeof c!="object"||c===null)){if(typeof c.effect=="string")i(c.effect,[...u,c],f);else if(c.effect)a(c.effect.id,[...u,c]);else if(typeof c.event=="string"){let d=s(c.event);typeof d?.effect=="string"&&i(d.effect,[d,...u,c],f)}}};for(let c of[e.theme.events,e.events])for(let u of Object.values(c??{}))typeof u?.effect=="string"&&i(u.effect,[u],0);for(let c of Object.keys(e.combos??{}))i(c,[],0);return o}function Zu(e,t,n,r){let o=[e.styles?.["*"],e.styles?.[t.id]],a=[{styles:o,bare:!0},{styles:o},{styles:o,reduced:!0},{styles:o,intensity:.25},{styles:o,intensity:3},{styles:o,params:"min"},{styles:o,params:"max"}];for(let i of Object.keys(t.variants??{}))a.push({styles:[...o,{variant:i}]});for(let i of n)a.push({styles:i});let s=[];for(let i of a){let l=ur(t,i.styles,()=>{},e),c=i.reduced===!0||l.reduced,u={def:t,look:Ku(e,t,l,r),params:An(t,i.params?Xu(t,i.params):l.params),intensity:i.intensity===void 0?l.intensity:ya(i.intensity),text:i.bare?"":"1",seed:1,density:1,reduced:c,inputs:new Map,aim:{target:i.bare?null:[1,0]},parts:l.parts,flash:l.flash,particleSize:l.particleSize},f=new ho(u,e.sceneImage===!0);try{if(c&&t.reduced?t.reduced(f):t.build(f),l.profileHidden){let d=eo(t,l,f.uses,(e.density??1)*l.density,c,e.sceneImage===!0);d&&(f=new ho({...u,parts:d.parts},e.sceneImage===!0),c&&t.reduced?t.reduced(f):t.build(f))}}catch{}s.push(...f.found)}return s}function*Qu(e,t={}){e=Jr(e);let n=Yu(e),r=new Map,o=["multiply","screen"].filter(s=>t.blends?.includes(s)),a=new Set;for(let s of e.effects)for(let i of Zu(e,s,n.get(s.id)??[],r)){let l=i.shape?.warp?[i]:[i,...o.filter(c=>c!==i.blend).map(c=>({...i,blend:c}))];for(let c of l){let u=ar(c);a.has(u)||(a.add(u),yield c)}}}function Ia(e,t){return t===!1?[]:Qu(e,typeof t=="object"&&t!==null?t:{})}var rl={hit:"impact",impact:"impact",land:"impact",landed:"impact",strike:"impact",bounce:"impact",bite:"impact",break:"impact",crash:"impact",detonate:"impact",plunge:"impact",splash:"impact",pop:"impact",arrive:"arrive",arrived:"arrive",appeared:"reveal",emerge:"reveal",reveal:"reveal",gone:"vanish",vanish:"vanish",snap:"snap",snapped:"snap",catch:"lit",lit:"lit",end:"travel-end",apart:"apart",apex:"apex",beat:"beat",begin:"begin",caught:"caught",checked:"checked",chord:"chord",cleared:"cleared",coiled:"coiled",collect:"collect",covered:"covered",crest:"crest",dark:"dark",dried:"dried",drop:"drop",erupt:"erupt",full:"full",go:"go",latch:"latch",launch:"launch",locked:"locked",open:"open",peak:"peak",pulse:"pulse",release:"release",resume:"resume",return:"return",revived:"revived",settled:"settled",shrunk:"shrunk",stacked:"stacked",swap:"swap",tick:"tick",tied:"tied",tuck:"tuck",zero:"zero"},ol=new WeakMap,Ju=new WeakMap,ef=new WeakMap,tf=new Set(["hit.light","hit.heavy","hit.crit","hit.blocked","bullet.impact","shield.hit","land","land.heavy"]);function nf(e){let t=[];for(let r of e.timed){if(r.kind!=="signal"||!r.name||!Object.hasOwn(rl,r.name))continue;let o=rl[r.name];t.some(a=>a.name===o&&a.at===r.at&&a.stop===(r.when==="stop"))||t.push({name:o,at:r.at,stop:r.when==="stop"})}let n=e.def.category==="impact"||e.def.events.some(r=>tf.has(r));for(let r of[!1,!0]){if(t.some(s=>s.name==="impact"&&s.stop===r))continue;let o=e.timed.filter(s=>s.when==="stop"===r),a=o.filter(s=>(s.feel?.hitstop??0)>0);!a.length&&n&&(a=o.filter(s=>s.kind==="sound"&&!s.sound?.loop&&(s.name==="hit"||s.name==="heavy"))),!a.length&&e.def.category==="impact"&&(a=o.filter(s=>s.kind==="feel"));for(let s of new Set(a.map(i=>i.at)))t.push({name:"impact",at:s,stop:r})}return t}function al(e){let{marks:t,verts:n}=e,r=0;for(let o=0,a=0;o<e.markCount;o++,a+=Ie){let s=Math.hypot(t[a+4],t[a+5],t[a+6]),i=Math.hypot(t[a+8],t[a+9],t[a+10]);r+=4*s*i*t[a+15]}for(let o=0,a=0;o+2<e.vertCount;o+=3,a+=3*He){let s=a+He,i=s+He,l=(n[s]-n[a])*(n[i+1]-n[a+1])-(n[i]-n[a])*(n[s+1]-n[a+1]);r+=Math.abs(l)*.5*n[a+11]}for(let o of e.items)if(o.kind==="shape"&&!o.screen)r+=4*Math.hypot(...o.u)*Math.hypot(...o.v)*o.t[3];else if(o.kind==="field"){let a=o.data,s=.5*(a[36]+a[37])*a[53]*a[59];r+=o.count*4*s*s*a[nr]*a[en]}else if(o.kind==="mesh"){let a=o.instances;for(let s=0,i=0;s<o.count;s++,i+=12)r+=4*Math.hypot(a[i],a[i+1],a[i+2])*Math.hypot(a[i+4],a[i+5],a[i+6])*o.alpha}return r}function sl(e){let t=0;for(let n of e.lights)t+=n.intensity;return t}function rf(e,t){let{def:n,look:r,st:o}=e,a=t({theme:r.theme,effects:[],lights:!0,reducedMotion:e.reduced,on:{warn(){}}});a.play(n,{seed:1,params:o.params,intensity:o.intensity,...o.reverse?{reverse:!0}:{}});let s=32,i=n.duration/s,l=0,c=1/0,u=0,f=0,d=1/0,h=0,p=0,m=0,y=0;for(let g=0;g<s;g++){let v=g*i;a.setTime(v);let k=a.frame(),z=al(k);z>l&&(l=z,u=v),c=Math.min(c,z);let M=sl(k);M>f&&(f=M,h=v,p=z),d=Math.min(d,M);let x=0;for(let w of k.items)w.kind==="shape"&&w.screen&&(x+=w.t[3]),w.kind==="text"&&(x+=Math.hypot(...w.u)*Math.hypot(...w.v)*w.rgba[3]);x>m&&(m=x,y=v)}if(f>d&&(l===0||e.cyclic||Math.abs(h-u)<=2*i)){let g=h;for(let v=-7;v<=7;v++){let k=g+v*i/8;if(v===0||k<0||k>=n.duration)continue;a.setTime(k);let z=a.frame(),M=sl(z);M>f&&(f=M,h=k,p=al(z))}if(p>=.9*l)return h}return l>c?u:l===0&&m>0?y:void 0}function of(e,t){let{def:n,st:r}=e,o=r.reverse===!0,a=n.duration*(o?.7:.3),s=!r.params&&r.intensity===1&&!e.reduced,i=o?ef:Ju,l=i.get(n),c=s?l?.get(e.look.theme):void 0;if(c!==void 0)return c;try{let u=rf(e,t)??a;return s&&(l||i.set(n,l=new WeakMap),l.set(e.look.theme,u)),u}catch{return a}}var af=(e,t)=>e.time-t.time||e.id-t.id,po=class{events=[];makePlayer;constructor(t){this.makePlayer=t}add(t,n,r,o,a,s=!1){(a>n||s&&a===n)&&a<=t.rawAge&&a>=0&&a<=r&&this.events.push({name:o,age:a,time:t.start+a/t.st.speed,effect:t.def.id,id:t.id})}collect(t,n,r){let{def:o,start:a,prevAge:s,rawAge:i,cyclic:l,stopAge:c,timed:u}=t;if(i<0||!Number.isFinite(i))return;let f=Number.isFinite(o.release)?Math.min(Tt,o.release):.3,d=l?c+f:o.duration,h=s<0&&n>a+1e-9?(n-a)*t.st.speed:0,p=h>0?h:s;this.add(t,p,d,"start",h,h>0);let m=ol.get(t);if(!m||m.timed!==u){let g=nf(t),v=m?.peak??g.find(k=>k.name==="peak"&&!k.stop)?.at??of(t,this.makePlayer);m={timed:u,cues:g,peak:v},ol.set(t,m)}for(let g=0;g<m.cues.length;g++){let v=m.cues[g];v.name!=="peak"&&this.add(t,p,d,v.name,v.at+(v.stop?c:0),r&&v.stop)}let{peak:y}=m;if(!l)this.add(t,p,d,"peak",y);else if(o.duration>0){c<=y&&this.add(t,p,d,"peak",c,r&&c<y);let g=Math.floor((Math.min(i,c)-y)/o.duration),v=Math.max(0,Math.floor((p-y)/o.duration),g-4095);for(let k=v;k<=Number.MAX_SAFE_INTEGER;k++){let z=y+k*o.duration;if(!(z<=i&&z<c))break;this.add(t,p,d,"peak",z)}}this.add(t,p,d,"end",d)}send(t,n){this.events.length>1&&this.events.sort(af);for(let r=0;r<this.events.length;r++){let o=this.events[r];try{t(o)}catch(a){n.warn(`OpenVFX: the onStandard callback of "${o.effect}" threw: ${a instanceof Error?a.message:String(a)}`)}}this.events.length=0}};var mo=class{safe;flashes=[];until=Number.NEGATIVE_INFINITY;list=[];constructor(t){this.safe=t}on(t,n,r,o){if(t.reduced)return!1;if(!this.safe)return!0;let a=t.flashDecided(n,r);if(a!==void 0)return a;let s=this.allow(o);return t.flashDecide(n,r,o,s),s}decide(t,n,r){let o=this.list;o.length=0;for(let a of r)!a.reduced&&a.flashClocks.length>0&&a.flashStarts(t,n,o);o.sort((a,s)=>a.at-s.at||a.inst.id-s.inst.id||a.layer-s.layer||a.k-s.k);for(let a of o)a.inst.flashDecided(a.layer,a.k)===void 0&&a.inst.flashDecide(a.layer,a.k,a.at,this.allow(a.at));o.length=0}clock(t,n){if(!(!this.safe||t===this.until)){if(t<this.until){let r=this.flashes;for(;r.length>0&&(r[r.length-1]??0)>t;)r.pop();for(let o of n)o.flashForget(t)}else this.decide(Math.max(this.until,t-60),t,n);this.until=t}}catchUp(t){t.reduced||!this.safe||this.until===Number.NEGATIVE_INFINITY||this.decide(this.until-60,this.until,[t])}allow(t){let n=this.flashes;for(let o=-1;o<n.length;o+=1){let a=o<0?t:n[o]??0;if(a<t||a>=t+1)continue;let s=0;for(let i of n)i>a-1&&i<=a&&(s+=1);if(s>=3)return!1}let r=n.length;for(;r>0&&(n[r-1]??0)>t;)r-=1;return n.splice(r,0,t),n.length>256&&n.splice(0,n.length-256),!0}clear(){this.flashes.length=0,this.until=Number.NEGATIVE_INFINITY}};var We={off:!0},un={rotation:-Math.PI/2},Da={scorch:We,flash:We,light:We},il={scuff:We,puff:{rotation:-2.6,offset:[-.17,0],size:1.5},specks:{rotation:-2.88,size:1.2},wisps:{rotation:-2.48,size:1.25}},ll={metal:{effect:"impact.bullet-ricochet",style:{scale:.72,intensity:1,colors:["#ffd25d","#ff9138","#fff8d4"],params:{bounceAngle:0,fanWidth:1.15,sparks:13,dots:0,dust:0},parts:{tracer:We,flash:We,light:We}}},stone:{effect:"impact.surface-hit",style:{variant:"concrete",scale:.65,intensity:.7,parts:Da}},dirt:{effect:"impact.surface-hit",style:{variant:"dirt",scale:.7,intensity:.85,parts:Da}},sand:{effect:"footstep.dust",style:{variant:"sand",scale:1.45,intensity:1.15,stretch:[.72,2.05],params:{kickBack:.74,lift:.55,specks:10,billow:1.1},parts:il}},water:{effect:"footstep.splash",style:{scale:1.15,intensity:1,colors:["#44bcfc","#186eb1","#e6fcff"],params:{droplets:10},parts:{crown:un,droplets:un,spray:un,light:un}}},wood:{effect:"impact.surface-hit",style:{variant:"wood",scale:.78,intensity:.85,parts:Da}},flesh:{effect:"footstep.splash",style:{scale:1.32,intensity:1,colors:["#e64354","#aa233c","#ff897a"],glow:0,params:{droplets:14,dropSize:1.65,height:1.3,spread:1.9},parts:{droplets:un,crown:We,ripple:We,innerRipple:We,spray:We,light:We}}},ice:{effect:"ice.hockey-stop-ice-spray",style:{scale:.75,intensity:.95,colors:["#88eaff","#3d99d9","#ffffff"],params:{sprayCount:34,frostGlitter:0},parts:{tracks:We,skidWave:We,sheet:We,light:We,snowCloud:{opacity:.18,rotation:-.46},shards:{sprite:"triangle",size:1.9,rotation:-.52}}}},grass:{effect:"nature.leaf-dust-puff",style:{scale:.85,intensity:1,colors:["#8ebd3e","#438132","#d4ed75"],params:{crumbCount:18,leafSize:.6},parts:{leaf:We,dustPuff:We,dustRing:We,crumbs:{...un,sprite:"petal",size:1.7},motes:un}}},snow:{effect:"footstep.dust",style:{variant:"snow",scale:1.45,intensity:1.15,stretch:[.78,2.1],params:{kickBack:.68,lift:.55,wisps:10,billow:1.55},parts:il}}},sf=/^(?:(?:hit|impact|footstep|land|bullet|explode)(?:\.|$)|shield\.hit$|barrel\.explode$)/;function ul(e,t,n){if(typeof t!="string"||!Object.hasOwn(ll,t)){let r=typeof t=="string"?JSON.stringify(t):typeof t;n(`OpenVFX: unknown surface ${r}. Played without a material reaction.`);return}if(!["screen","ui","text","transition"].includes(e.category)&&(["impact","explosion","footstep"].includes(e.category)||e.events.some(r=>r!=="hit.miss"&&sf.test(r))))return ll[t]}function cl(e){if(!e)return;let t=e[2]??0;if(Number.isFinite(e[0])&&Number.isFinite(e[1])&&Number.isFinite(t)&&(e[0]||e[1]||t))return[e[0],e[1],t]}var lf=["scale","intensity","delay","speed","density","opacity","reduced","clip","order","theme","backdrop","gravity","wind","colors"];function bo(e){let t={};for(let n of lf)Object.hasOwn(e,n)&&(t[n]=e[n]);return t}var Na=class extends on{style(t){!t||typeof t!="object"||(this.members[0]?.style(t),this.members[1]?.style(bo(t)))}};function fl(e,t,n,r,o,a){let s=2,i=()=>{--s===0&&typeof e.onEnd=="function"&&e.onEnd()},l=typeof e.follow=="function"?e.follow:void 0,c,u=()=>{c=void 0;try{return c=l?.call(e)}catch(m){throw l=void 0,m}},f=o({...e,onEnd:i,follow:l&&u});if(!f.alive)return f;let d={volume:0,shake:0,zoom:0,hitstop:0};t&&(d={...bo(t),colors:void 0,shared:d});for(let m of[n,...Vt(e.shared)])m&&(d={...bo(m),shared:d});let h=cl(e.surfaceNormal)??cl(e.direction),p=a({...bo(e),shared:d,x:e.x,y:e.y,z:e.z,seed:e.seed,offset:e.offset,element:null,follow:l&&(()=>f.alive?c:u()),direction:h,rotation:Number.isFinite(e.rotation)?e.rotation:(r?-1:1)*Math.PI/2,onEnd:i},f.id);return p.alive?new Na([f,p]):(s-=1,f)}var xr={id:0,alive:!1,stop(){},kill(){},moveTo(){},aim(){},set(){},style(){}},cf=512,uf=600,go=4096,ja=class{volumeCap;get depthLayout(){return this.st.depthLayout}get fieldPaths(){return this.sys.options.fieldPaths}id;def;look;seed;soundSeed;intensity=1;liveStrength=null;uses=[];get endAge(){return this.cyclic?this.stopAge+this.release:this.def.duration}get speed(){return this.rate}layers=[];timed=[];authored=[];picture;reversed;cycle=0;inputs=new Map;aimState={target:null};get start(){return this.visibleAt-this.offset/this.rate}visibleAt;offset;cyclic;hold;release;attack;loopsOn=!1;flashClocks=[];flashSeen=new Map;onSignal;alive=!0;age=0;rawAge=0;prevAge=-1;stopAge=1/0;heldStop=!1;stopFresh=!1;env=1;end=0;opacity=1;lightGain=1;flashMax=1;st;rate;turn=0;order=0;art=null;clip=null;onEnd;row;completed=!1;follow;anchor;rise=1;seamless=!1;depth=0;reduced=!1;get lights(){return this.sys.options.lights===!0}sceneImage;frame;view;ox=0;oy=0;oz=0;s=1;sys;rotation;direction;motion=null;pt=[];px=[];py=[];pz=[];aimHost=null;placeView=new nn;placeGround=new nn;placeUpright=new nn;grounded=!1;pieces;element;text;calm;grain;constructor(t,n,r,o,a,s,i){this.sys=t,this.id=n,this.def=r,this.seed=a,Number.isFinite(o.seed)&&(this.soundSeed=a),this.pieces=s,this.st=i,this.element=o.element==null||to(o.element)?o.element:void 0,this.element!==o.element&&t.warn(ga(o.element,`the play of "${r.id}"`,"with the game's element")),this.text=o.text??"",this.calm=t.reduced,this.grain=t.density,this.rate=i.speed,this.onEnd=typeof o.onEnd=="function"?o.onEnd.bind(o):null,this.follow=typeof o.follow=="function"?o.follow.bind(o):null,this.anchor=o.anchor&&typeof o.anchor=="object"?o.anchor:null;let l=o.offset??0;this.offset=Math.max(0,l),this.visibleAt=t.time+i.delay-Math.min(0,l)/this.rate,this.cyclic=r.timing==="loop"||r.timing==="sustained"||r.timing==="reactive",this.hold=this.offset+(o.hold??1/0)*this.rate;let c=r.release??.3;this.release=Number.isFinite(c)?Math.min(c,Tt):.3;let u=r.attack??.2;this.attack=Number.isFinite(u)?Math.min(u,Tt):.2,this.onSignal=o.onSignal??null,this.sceneImage=t.options.sceneImage===!0,this.frame=t.frameData,this.view=t.view,this.rotation=(t.options.yDown?-1:1)*(o.rotation??0),this.direction=o.direction??null,this.pt.push(0),this.px.push(o.x??0),this.py.push(o.y??0),this.pz.push(o.z??0),o.target&&(this.aimHost=[o.target[0],o.target[1],o.target[2]??0]),this.dress(i),this.refreshAim(),this.adopt(this.assemble(i))}dress(t){this.auto=ba(this.sys.options,t.backdrop)?this.auto??new Yr:void 0,this.st=t,this.intensity=t.intensity,this.opacity=t.opacity,this.lightGain=t.light,this.flashMax=t.flashMax,this.order=t.order,this.turn=(this.sys.options.yDown?-1:1)*t.spin,this.s=this.sys.unit*t.scale,this.clip=xi(t)}assemble(t){let n=this.sys,r=this.def,o=n.lookFor(r,t,this.element,this.auto?.choice),a=n.options.theme,s=o.rgb.ink,i=n.plainLook.rgb.ink,l=o.theme.pixel!==a.pixel||o.edge!==a.edge||o.outline!==a.outline||s[0]!==i[0]||s[1]!==i[1]||s[2]!==i[2]?{pixel:o.theme.pixel,edge:o.edge,outline:o.outline,ink:[s[0],s[1],s[2]]}:null,c=this.calm||t.reduced,u=new cn({def:r,look:o,params:An(r,t.params),intensity:t.intensity,text:this.text,seed:this.seed,density:this.grain*t.density,reduced:c,inputs:this.inputs,aim:this.aimState,parts:t.parts,flash:t.flash,flashMax:t.flashMax,particleSize:t.particleSize,top:n.options.profile?.view==="top"});if(c&&r.reduced?r.reduced(u):r.build(u),t.profileHidden){let f=eo(r,t,u.uses,this.grain*t.density,c,this.sceneImage);if(f)return this.assemble(f)}return{liveStrength:u.strength.read?null:u.strength,look:o,reduced:c,art:l,uses:n.projection?u.uses:[],layers:u.layers,timed:u.timed,motion:u.motionFn,grounded:u.uses.some(f=>f.ground===!0),flashClocks:u.flashClocks}}adopt(t){this.look=t.look,this.reduced=t.reduced,this.art=t.art,this.liveStrength=t.liveStrength,this.uses=t.uses,this.layers=t.layers,this.authored=t.timed,this.motion=t.motion,this.grounded=t.grounded,this.flashClocks=t.flashClocks,this.directionOfTime()}directionOfTime(){let{timing:t,duration:n,id:r}=this.def,o=this.st.reverse===!0;if(o){let a=this.layers.some(s=>s.mem)?"a stepped simulation":t==="sustained"||t==="reactive"?`${t} timing`:null;a&&(this.sys.warn(`OpenVFX: reverse is ignored for "${r}" because it uses ${a}. Played forward.`),o=!1)}if(!o)this.picture=void 0;else if(!this.picture){let a=Object.create(this);a.reversed=!0,a.originAt=(s,i)=>this.originAt(s,i),a.flashOn=(s,i,l)=>this.flashOn(s,i,l);for(let s of["ox","oy","oz"])Object.defineProperty(a,s,{enumerable:!0,configurable:!0,get:()=>this[s],set:i=>{this[s]=i}});this.picture=a}this.timed=!o||this.cyclic?this.authored:this.authored.map(a=>a.when==="stop"?a:{...a,at:Math.max(0,n-a.at)}).sort((a,s)=>a.at-s.at)}style(t){if(!this.alive||typeof t!="object"||t===null)return;let n=this.sys,r=this.pieces.length-1,o=this.pieces[r];if(Object.keys(t).every(d=>d!=="parts"&&d!=="params"&&Object.is(o[d],t[d])))return;let s=d=>n.warn(d),i=fr(o,t),l=ur(this.def,[...this.pieces.slice(0,r),i],s,n.options);va(this.def,[t],s);let c=null;if("level"in t&&!this.liveStrength&&l.intensity!==this.intensity||bi(t,l.floor!==null||this.st.floor!==null)){let d=this.aimState.target?[this.aimState.target[0],this.aimState.target[1]]:null;this.refreshAim(l);try{c=this.assemble(l)}catch(h){this.aimState.target=d,n.warn(`OpenVFX: effect "${this.def.id}" could not be restyled and plays on as it was: ${h instanceof Error?h.message:String(h)}`);return}}if(this.pieces[r]=i,l.speed!==this.rate){let d=Math.max(0,(n.time-this.visibleAt)*this.rate),h=this.offset+d;d>0&&(this.visibleAt=n.time-d/l.speed),this.hold!==1/0&&(this.hold=h+(this.hold-h)/this.rate*l.speed),this.rate=l.speed}let f=l.reverse!==this.st.reverse;this.dress(l),this.refreshAim(),c?this.replace(c,gi(t)):f&&(this.directionOfTime(),this.flashClocks.length&&n.limiter.catchUp(this)),this.liveStrength&&(this.liveStrength.value=l.intensity),l.volume<=0&&this.endLoops()}replace(t,n){if(n)for(let r=0;r<t.layers.length;r+=1){let o=this.layers[r]?.mem,a=t.layers[r]?.mem;o&&a&&Object.assign(a,o)}this.sys.budget?.replace(this.layers,t.layers),this.adopt(t),this.flashClocks.length>0&&this.sys.limiter.catchUp(this)}auto;needsBackdrop(t){return this.auto!==void 0&&this.alive&&t>=this.visibleAt&&this.auto.due(t,this.cyclic)}measure(t){let n=this.auto;if(!n||!n.due(this.sys.time,this.cyclic))return;let r=Math.abs(this.def.extent*this.s),o=this.st.stretch;try{n.sample(this.sys.time,t(this.ox,this.oy,r*(o?.[0]??1),r*(o?.[1]??1))),(n.choice??this.sys.look.backdrop)!==this.look.backdrop&&this.replace(this.assemble(this.st),!0)}catch(a){n.sample(this.sys.time,null),this.sys.warn(`OpenVFX: could not adapt "${this.def.id}" to its backdrop: ${a instanceof Error?a.message:String(a)}`)}}track(){if(this.alive){if(this.follow){try{let t=this.follow();t&&this.moveTo(t[0],t[1],t[2])}catch(t){this.follow=null,this.sys.warn(`OpenVFX: the follow callback of "${this.def.id}" threw and is not called again: ${t instanceof Error?t.message:String(t)}`)}return}if(this.anchor)try{let t=this.anchor.x,n=this.anchor.y,r=this.anchor.z;Number.isFinite(t)&&Number.isFinite(n)&&this.moveTo(t,n,r)}catch(t){this.anchor=null,this.sys.warn(`OpenVFX: the anchor of "${this.def.id}" threw and is not read again: ${t instanceof Error?t.message:String(t)}`)}}}viewRot(t=!0){let n=this.direction;return(n?Math.atan2(vt(this.view.up,n[0],n[1],n[2]),vt(this.view.right,n[0],n[1],n[2])):this.rotation)+(t?this.turn*this.age:0)}groundRot(){let t=this.direction;return(t?Math.atan2(vt(this.view.groundY,t[0],t[1],t[2]),vt(this.view.groundX,t[0],t[1],t[2])):this.rotation)+this.turn*this.age}uprightRot(){let t=this.direction;return(t?Math.atan2(vt(this.view.groundN,t[0],t[1],t[2]),vt(this.view.groundX,t[0],t[1],t[2])):this.rotation)+this.turn*this.age}place(t,n,r=!1){let o=r?this.placeUpright.set(this.view,!1,n,this.uprightRot(),this.ox,this.oy,this.oz,this.s,!0):t?this.placeGround.set(this.view,!0,n,this.groundRot(),this.ox,this.oy,this.oz,this.s):this.placeView.set(this.view,!1,n,this.viewRot(),this.ox,this.oy,this.oz,this.s),a=this.st.stretch;if(a){let s=o.fxx===o.bxx&&o.fxy===o.bxy&&o.fxz===o.bxz&&o.fyx===o.byx&&o.fyy===o.byy&&o.fyz===o.byz,i=a[0],l=a[1];o.bxx*=i,o.bxy*=i,o.bxz*=i,o.byx*=l,o.byy*=l,o.byz*=l,s&&(o.fxx=o.bxx,o.fxy=o.bxy,o.fxz=o.bxz,o.fyx=o.byx,o.fyy=o.byy,o.fyz=o.byz)}if(this.st.mirror===!0){let s=o.fyx===o.byx&&o.fyy===o.byy&&o.fyz===o.byz;o.byx=-o.byx,o.byy=-o.byy,o.byz=-o.byz,s&&(o.fyx=o.byx,o.fyy=o.byy,o.fyz=o.byz)}else if(this.st.mirror==="x"){let s=o.fxx===o.bxx&&o.fxy===o.bxy&&o.fxz===o.bxz;o.bxx=-o.bxx,o.bxy=-o.bxy,o.bxz=-o.bxz,s&&(o.fxx=o.bxx,o.fxy=o.bxy,o.fxz=o.bxz)}return o.floor=this.grounded?vt(this.view.groundN,this.ox,this.oy,this.oz):null,o}anchorAt(t,n){let r=this.picture?this.rawAge-(this.picture.rawAge-t):t,o=this.pt.length,a=o-1;for(;a>0&&(this.pt[a]??0)>r;)a-=1;let s=Math.min(o-1,a+1),i=this.pt[a]??0,l=this.pt[s]??i,c=l>i?fe((r-i)/(l-i)):0;n[0]=(this.px[a]??0)+((this.px[s]??0)-(this.px[a]??0))*c,n[1]=(this.py[a]??0)+((this.py[s]??0)-(this.py[a]??0))*c,n[2]=(this.pz[a]??0)+((this.pz[s]??0)-(this.pz[a]??0))*c}originAt(t,n){if(this.anchorAt(t,n),this.motion){let r=this.motion(Math.max(0,t)),o=this.st.stretch,a=this.st.mirror,s=r[0]*(o?.[0]??1)*(a==="x"?-1:1),i=r[1]*(o?.[1]??1)*(a===!0?-1:1);if(r.length===3&&nt(this.view)&&!this.frame.flatParticles){let l=this.view.groundX,c=this.view.groundN,u=this.view.groundY,f=this.direction?Math.atan2(vt(c,this.direction[0],this.direction[1],this.direction[2]),vt(l,this.direction[0],this.direction[1],this.direction[2])):this.rotation,d=Math.cos(f)*this.s,h=Math.sin(f)*this.s,p=s*d-i*h,m=s*h+i*d,y=r[2]*this.s;n[0]+=l[0]*p+c[0]*m-u[0]*y,n[1]+=l[1]*p+c[1]*m-u[1]*y,n[2]+=l[2]*p+c[2]*m-u[2]*y}else{let l=this.viewRot(!1),c=Math.cos(l)*this.s,u=Math.sin(l)*this.s,f=this.view.right,d=this.view.up,h=s*c-i*u,p=s*u+i*c;n[0]+=f[0]*h+d[0]*p,n[1]+=f[1]*h+d[1]*p,n[2]+=f[2]*h+d[2]*p}}}refreshAim(t=this.st){let n=this.aimHost;if(!n){this.aimState.target=null;return}let r=this.st,o=this.s,a=this.turn;t!==this.st&&(this.st=t,this.s=this.sys.unit*t.scale,this.turn=(this.sys.options.yDown?-1:1)*t.spin);let s=this.place(!1,!1);t!==r&&(this.st=r,this.s=o,this.turn=a);let i=[0,0,0];this.anchorAt(this.picture?.rawAge??this.rawAge,i);let l=n[0]-i[0],c=n[1]-i[1],u=n[2]-i[2],f=this.aimState.target??[0,0],d=t.stretch?.[0]??1,h=t.stretch?.[1]??1,p=this.sys.unit*t.scale;f[0]=(s.bxx*l+s.bxy*c+s.bxz*u)/(p*d*d),f[1]=(s.byx*l+s.byy*c+s.byz*u)/(p*h*h),this.aimState.target=f}get target(){return this.aimState.target}ageAt(t){let n=(t-this.visibleAt)*this.rate;return n<0?n:this.offset+n}tick(t,n){this.view=n,this.rawAge=this.ageAt(t),this.rawAge>=this.hold?this.halt(this.hold,!1,!0):this.heldStop&&(this.stopAge=1/0,this.heldStop=!1);let r=this.look.theme.fps;this.age=r>0?(Math.floor(this.rawAge*r+1e-6)+.5)/r:this.rawAge;let o=this.cyclic?this.attack:0;this.rise=o>0?U.smooth(fe(this.age/o)):1;let a=Math.max(.001,this.release);if(this.end=this.stopAge===1/0?0:fe((this.age-this.stopAge)/a),this.env=1-U.smooth(this.end),this.picture){let i=this.def.duration,l=Math.max(0,this.rawAge);this.cycle=this.cyclic?Math.floor(l/i):0;let c=Math.max(0,i-(l-this.cycle*i)),u=this.cyclic&&c>=i?i*(1-1e-9):c;this.picture.rawAge=u;let f=this.age;this.age=r>0?(Math.max(1,Math.ceil(c*r-1e-6))-.5)/r:u,this.picture.stopAge=f>=this.stopAge?this.age-(f-this.stopAge):1/0}let s=[0,0,0];this.originAt(this.picture?.rawAge??this.rawAge,s),this.ox=s[0],this.oy=s[1],this.oz=s[2],this.refreshAim()}beforeEnd(t){return this.ageAt(t)<(this.cyclic?this.stopAge+this.release:this.def.duration)}get ended(){return this.alive?this.cyclic?this.rawAge>=this.stopAge+this.release:this.rawAge>=this.def.duration:!0}halt(t,n,r=!1){!this.cyclic||this.stopAge!==1/0||!this.alive||(this.stopAge=Math.max(0,t),this.stopFresh=n,this.heldStop=r,this.endLoops(),this.flashClocks.length>0&&this.sys.limiter.catchUp(this))}endLoops(){this.loopsOn&&(this.loopsOn=!1,this.sys.options.on?.soundStop?.(this.id))}loopStarted(){this.loopsOn=!0}flashOn(t,n,r){if(this.picture){let o=this.flashClocks.find(a=>a.layer===t);if(o?.stop)r=this.stopAge+o.at+n*o.dur;else if(o){if(r>=this.def.duration)return!1;r=this.cycle*this.def.duration+Math.max(0,this.def.duration-r-o.dur),n=this.reverseKey(o,this.cycle,n)}}return this.sys.limiter.on(this,t,n,Math.max(this.visibleAt,this.start+r/this.rate))}reverseKey(t,n,r){return-1-r-n*(t.loop?1+Math.ceil((this.def.duration-t.at)/t.dur):1)}reverseFlashes(t,n,r,o,a){let s=this.def.duration;if(!(s>0&&t.dur>0&&t.at<s))return;let i=(Math.max(n,this.visibleAt)-this.start)*this.rate,l=Math.min(o,(r-this.start)*this.rate),c=this.cyclic?Math.floor(l/s):0,u=go;for(let f=Math.max(0,Math.floor(i/s),c-go+1);f<=c&&f<=Number.MAX_SAFE_INTEGER;f++){let d=f*s,h=t.loop?Math.max(0,Math.floor((s-t.at-(l-d))/t.dur)-1):0;for(let p=h;p<=Number.MAX_SAFE_INTEGER;p++){if(u--<=0)return;let m=t.at+p*t.dur;if(m>=s)break;let y=d+Math.max(0,s-m-t.dur),g=Math.min(o,d+Math.min(s,s-m)),v=this.start+y/this.rate;if(this.start+g/this.rate<=this.visibleAt)break;let k=Math.max(v,this.visibleAt);if(k<=n||(m+t.dur>=0&&y<o&&k<=r&&a.push({at:k,inst:this,layer:t.layer,k:this.reverseKey(t,f,p)}),!t.loop))break}}}flashDecided(t,n){return this.flashSeen.get(`${t}:${n}`)?.on}flashDecide(t,n,r,o){this.flashSeen.set(`${t}:${n}`,{at:r,on:o})}flashForget(t){for(let[n,r]of this.flashSeen)r.at>t&&this.flashSeen.delete(n)}flashStarts(t,n,r){if(!this.alive||n<this.visibleAt)return;let o=this.cyclic?this.stopAge+this.release:this.def.duration;for(let a of this.flashClocks){if(this.picture&&!a.stop){this.reverseFlashes(a,t,n,o,r);continue}let s=(a.stop?this.stopAge:0)+a.at;if(!(s<1/0))continue;let i=Math.floor((Math.min(o,(n-this.start)*this.rate)-s)/a.dur),l=a.loop?Math.max(0,Math.floor(((Math.max(t,this.visibleAt)-this.start)*this.rate-s)/a.dur)-1,i-go+1):0;for(let c=l;c<=Number.MAX_SAFE_INTEGER&&c-l<=go;c++){let u=s+c*a.dur,f=this.start+u/this.rate;if(!(u<o)||f>n)break;if(this.start+Math.min(o,u+a.dur)/this.rate<=this.visibleAt){if(!a.loop)break;continue}let d=Math.max(f,this.visibleAt);if(d>t&&d<=n&&r.push({at:d,inst:this,layer:a.layer,k:c}),!a.loop)break}}}stop(){this.halt(Math.max(this.offset,this.ageAt(this.sys.time)),!0)}kill(){this.alive&&this.endLoops(),this.alive=!1}evicted=!1;evict(){this.alive&&(this.evicted=!0),this.kill()}moveTo(t,n,r=0){if(!Number.isFinite(t)||!Number.isFinite(n))return;r=Ue(r,0);let o=this.ageAt(this.sys.time);for(;this.pt.length>1&&(this.pt[this.pt.length-1]??0)>o;)this.pt.pop(),this.px.pop(),this.py.pop(),this.pz.pop();let a=this.pt.length-1;if((this.pt[a]??0)>=o){this.px[a]=t,this.py[a]=n,this.pz[a]=r;return}this.pt.push(o),this.px.push(t),this.py.push(n),this.pz.push(r),this.pt.length>cf&&(this.pt.shift(),this.px.shift(),this.py.shift(),this.pz.shift())}aim(t,n,r=0){!Number.isFinite(t)||!Number.isFinite(n)||(this.aimHost=[t,n,Ue(r,0)])}set(t,n){Number.isFinite(n)&&this.inputs.set(t,n)}},$a=class{time=0;projection;frameData=new ir;budget;effects=new Map;aliases=new Map;answers=new Map;insts=[];finishedCopies=[];warned=new Set;view;unit;density;reduced;look;plainLook;options;counter=0;groups=new ro;limiter;standard=null;order=[];constructor(t,n){this.options=t,t.budget&&(this.budget=new Zr(t.budget),this.frameData.markLimit=this.budget.particles),t.lights&&t.sheetLights&&(this.frameData.sheetLights=t.sheetLights),n!==void 0&&di(n,t.profile,a=>this.warn(a)),t.profile?.ambient&&(this.frameData.ambient=t.profile.ambient);for(let a of t.effects){this.effects.set(a.id,a);for(let s of a.events)this.answers.has(s)||this.answers.set(s,a)}for(let[a,s]of dr(t.effects))a!==s.id&&this.aliases.set(a,s);this.view=no(t.yDown===!0,t.groundSquash??1),this.unit=t.unit??1,this.density=fe(Ue(t.density,1)),this.reduced=t.reducedMotion===!0;let r=t.element==null||to(t.element)?t.element??null:null;r!==(t.element??null)&&this.warn(ga(t.element,"createVfx","with no element"));let o=lr(t);this.look=Ft(t.theme,r,o),this.plainLook=Ft(t.theme,null,o),this.limiter=new mo(t.flashSafe!==!1)}add(t){let n=Array.isArray(t)?t:[t],r=[];for(let o of n){if(!o||typeof o.id!="string"||!Array.isArray(o.events)){this.warn(`OpenVFX: add() was given something that is not an effect definition: ${String(o?.id??o)}.`);continue}let a=this.effects.get(o.id);if(a){a!==o&&this.warn(`OpenVFX: the effect "${o.id}" is already installed; add() keeps the first definition.`);continue}this.effects.set(o.id,o),this.aliases.delete(o.id);for(let s of o.events)this.answers.has(s)||this.answers.set(s,o);for(let s of o.aliases??[])!this.effects.has(s)&&!this.aliases.has(s)&&this.aliases.set(s,o);r.push(o)}return r.length>0&&(this.options={...this.options,effects:[...this.options.effects,...r]}),r}lookFor(t,n,r,o){let a=r===void 0?this.look.element:r,s=Jn(this.options.theme,n),i=lr(this.options,n.backdrop,o),l=s===this.options.theme&&i===this.look.backdrop,c=t.elemental&&a?a:null,u=l&&!c?this.plainLook:l&&c===this.look.element?this.look:Ft(s,c,i);return kn(u,n,yi(n,this.unit*n.scale),n.colors.length>0?nl(t,u):void 0,i==="light"&&t.timing!=="transition")}setOptions(t){let n=typeof t.reducedMotion=="boolean"?t.reducedMotion:this.reduced,r=typeof t.density=="number"&&Number.isFinite(t.density)?fe(t.density):this.density;n===this.reduced&&r===this.density||(this.reduced=n,this.density=r,this.options={...this.options,reducedMotion:n,density:r})}warn(t){this.warned.has(t)||(this.warned.add(t),this.options.on?.warn?this.options.on.warn(t):console.warn(t))}named(t){return this.effects.get(t)??this.aliases.get(t)}styleOf(t,n){let r=this.options.styles;if(!r)return;if(n&&Object.hasOwn(r,n))return r[n];if(Object.hasOwn(r,t.id))return r[t.id];let o=(t.aliases??[]).find(a=>!t.aliasVariants?.[a]&&Object.hasOwn(r,a)&&this.aliases.get(a)===t);return o===void 0?void 0:r[o]}comboOf(t){let n=this.options.combos;return n&&!this.effects.has(t)&&Object.hasOwn(n,t)?n[t]:void 0}play(t,n={},r){(r?.surface!==void 0||r?.surfaceNormal!==void 0)&&(n={...n,surface:n.surface??r.surface,surfaceNormal:n.surfaceNormal??r.surfaceNormal});let o=typeof t=="string"?this.comboOf(t):void 0;if(o){let c=this.options.styles,u=t;return this.groups.play(this,u,o,c&&Object.hasOwn(c,u)?c[u]:void 0,n,r,f=>this.warn(f))??xr}let a=typeof t=="string"?this.named(t):t;if(!a)return this.warn(`OpenVFX: effect "${String(t)}" is not in the effects given to createVfx. Add it with the fetch tool: vfx.mjs add ${String(t)}`),xr;let s=typeof t=="string"&&t!==a.id&&a.aliasVariants?.[t]?t:void 0,i=this.styleOf(a,s),l=this.options.styles?.["*"];if(n.repeat!==void 0||r?.repeat!==void 0||i?.repeat!==void 0||l?.repeat!==void 0||n.shared||s||n.variant||i?.variant||r?.variant||l?.variant){let c=[l,i,r,...Vt(n.shared),n];s&&c.unshift({variant:a.aliasVariants?.[s]});let u=ea(xa(a,c));if(u&&u.count>1){let f=Ue(n.seed,je(this.options.seed??1,this.counter+1));return this.groups.repeat(n,u,f,(d,h)=>this.placed(a,d,r,s,h))}}return this.placed(a,n,r,s,void 0)}placed(t,n,r,o,a){if(n.surface!==void 0){let s=ul(t,n.surface,i=>this.warn(i));if(s&&Si(n)){let i=this.named(s.effect);if(t.id===s.effect||i?.id===t.id)return this.single(t,n,r,a,void 0,o);if(i){let l=(c,u)=>this.single(i,c,void 0,a,{defaults:s.style,id:u+.5},i.aliasVariants?.[s.effect]?s.effect:void 0);return fl(n,this.styleOf(t,o),r,this.options.yDown===!0,c=>this.single(t,c,r,a,void 0,o),l)}this.warn(`OpenVFX: surface "${n.surface}" needs "${s.effect}". Played without it.`)}}return this.single(t,n,r,a,void 0,o)}single(t,n,r,o,a,s){return!this.budget||this.budget.effects===1/0?this.start(t,n,r,o,a,s):this.budget.admit(this.insts,a?void 0:t,()=>this.start(t,n,r,o,a,s))??xr}start(t,n,r,o,a,s){a||(this.counter+=1);try{let l=this.options.styles?.["*"],c=this.styleOf(t,s),u=Vt(n.shared),f=M=>this.warn(M),d=[l,c,r,...u,n];a&&d.unshift(a.defaults),s&&d.unshift({variant:t.aliasVariants?.[s]});let h=ur(t,d,f,this.options);va(t,[c,r,n],f,r);let p=a?.id??this.counter,m=typeof n.seed=="number"&&Number.isFinite(n.seed)?n.seed:je(this.options.seed??1,p),y=M=>typeof M=="number"&&!Number.isNaN(M)?Math.max(0,M):void 0,g=n.target&&Number.isFinite(n.target[0])&&Number.isFinite(n.target[1])?n.target:void 0,v=n.anchor&&typeof n.anchor=="object"?n.anchor:null,k={...n,x:Ue(n.x,v?Ue(v.x,0):0),y:Ue(n.y,v?Ue(v.y,0):0),z:Ue(n.z,v?Ue(v.z,0):0),rotation:Ue(n.rotation,0),direction:n.direction&&n.direction.every(M=>Number.isFinite(M))?n.direction:void 0,target:g?[g[0],g[1],Ue(g[2],0)]:void 0,offset:Math.min(uf,Ue(n.offset,0)),hold:y(n.hold)??y(r?.hold)};d[d.length-1]=k;let z=new ja(this,p,t,k,m,d,h);return o&&(z.visibleAt+=o.lag,z.row=o.row),this.insts.push(z),z.flashClocks.length>0&&this.limiter.catchUp(z),z}catch(i){return this.warn(`OpenVFX: effect "${t.id}" failed to build: ${i instanceof Error?i.message:String(i)}`),xr}}cue(t,n={}){let r=this.options.theme.events?.[t]??this.options.events?.[t];if(r&&(this.named(r.effect)||this.comboOf(r.effect)))return this.play(r.effect,n,r);let o=this.answers.get(t),a=o?.timing==="loop"||o?.timing==="sustained";return o?this.play(o,n,a?{hold:o.duration}:void 0):(this.warn(`OpenVFX: no installed effect answers the event "${t}".`),xr)}fire(t,n,r){let o=this.options.on,a=t.stopFresh;t.stopFresh=!1;let s=t.stopAge;for(let i of t.timed){if(!t.alive)break;let l=i.when==="stop",c=l?s+i.at:i.at;if(!((c>n||a&&l&&c===n)&&c<=r))continue;let u=t.st;if(i.kind==="feel"&&i.feel&&o?.feel){if(u.shake<=0&&u.zoom<=0&&u.hitstop<=0)continue;let f=Math.min(1.5,t.intensity);try{o.feel({shake:(i.feel.shake??0)*f*u.shake,hitstop:(i.feel.hitstop??0)*u.hitstop,zoom:(i.feel.zoom??0)*f*u.zoom,x:t.ox,y:t.oy,z:t.oz})}catch(d){this.warn(`OpenVFX: the feel callback of "${t.def.id}" threw: ${d instanceof Error?d.message:String(d)}`)}}else if(i.kind==="sound"&&i.sound&&i.name){if(u.volume<=0)continue;let f=u.sounds?.[i.name];if(f===!1||typeof f!="function"&&!o?.sound)continue;let d=t.look.theme,h={name:typeof f=="string"?f:i.name,pitch:Math.min(4,Math.max(.25,(i.sound.pitch??1)*d.sound.pitch*(t.look.element?.sound?.pitch??1)*u.pitch)),volume:Math.min(1,(i.sound.volume??1)*(.6+.4*t.intensity)*u.volume),bright:d.sound.bright,loop:i.sound.loop===!0,scale:u.scale,intensity:t.intensity,id:t.id,x:t.ox,y:t.oy,z:t.oz};if(t.soundSeed!==void 0&&(h.seed=t.soundSeed),typeof f=="function")try{f(h)}catch(p){this.warn(`OpenVFX: the sound callback for "${i.name}" of "${t.def.id}" threw: ${p instanceof Error?p.message:String(p)}`)}else{typeof f=="object"&&(h.asset=f,h.volume=Math.min(1,h.volume*Math.max(0,Ue(f.volume,1))));try{o?.sound?.(h)}catch(p){this.warn(`OpenVFX: the sound callback for "${i.name}" of "${t.def.id}" threw: ${p instanceof Error?p.message:String(p)}`)}}i.sound.loop===!0&&t.loopStarted()}else if(i.kind==="signal"&&i.name){if(t.onSignal)try{t.onSignal(i.name)}catch(f){this.warn(`OpenVFX: the onSignal callback of "${t.def.id}" threw: ${f instanceof Error?f.message:String(f)}`)}if(o?.signal&&t.alive)try{o.signal({name:i.name,effect:t.def.id,id:t.id})}catch(f){this.warn(`OpenVFX: the signal callback of "${t.def.id}" threw: ${f instanceof Error?f.message:String(f)}`)}}}}update(t){if(!(t>0)||t===Number.POSITIVE_INFINITY)return;this.budget?.step(t),this.time+=t;for(let s of this.insts.slice())s.track();let n=this.insts.slice(),r=new Array(n.length);for(let s=n.length-1;s>=0;s-=1){let i=n[s];r[s]=i?this.tick(i,this.time):!1}this.limiter.clock(this.time,this.insts);let o=this.options.onStandard?this.standard??new po(Dn):null;o&&(this.standard=null);let a=null;for(let s=n.length-1;s>=0;s-=1){let i=n[s];if(i&&(r[s]===!0&&(o&&i.alive&&o.collect(i,Math.max(this.time-t,i.visibleAt),i.stopFresh),i.alive&&this.fire(i,i.prevAge,i.rawAge),i.alive&&i.stopFresh&&i.ended&&(o&&o.collect(i,Math.max(this.time-t,i.visibleAt),!0),this.fire(i,i.rawAge,i.rawAge)),i.prevAge=i.rawAge),i.ended)){let l=!i.completed&&(i.alive||i.evicted)?i.onEnd:null;i.alive&&i.row&&(i.completed=!0,this.finishedCopies.push(i)),i.alive&&(this.projection?.retire?.(i,this.time),i.kill());let c=this.insts.indexOf(i);c>=0&&this.insts.splice(c,1),l&&(i.completed=!0,(a??=[]).push({id:i.def.id,done:l}))}}for(let s=this.finishedCopies.length-1;s>=0;s--)this.finishedCopies[s]?.row?.alive||this.finishedCopies.splice(s,1);if(o&&this.options.onStandard&&(o.send(this.options.onStandard,this),this.standard=o),a)for(let s of a)try{s.done()}catch(i){this.warn(`OpenVFX: the onEnd callback of "${s.id}" threw: ${i instanceof Error?i.message:String(i)}`)}}setTime(t){if(Number.isFinite(t)){if(t<this.time&&this.finishedCopies.length)for(let n=this.finishedCopies.length-1;n>=0;n--){let r=this.finishedCopies[n];if(r.flashForget(t),!r.row?.alive||!r.beforeEnd(t)||this.budget&&this.budget.active(this.insts)>=this.budget.effects)continue;this.finishedCopies.splice(n,1),r.alive=!0;let o=this.insts.findIndex(a=>a.id>r.id);o<0?this.insts.push(r):this.insts.splice(o,0,r)}this.time=t;for(let n of this.insts)this.tick(n,t)&&(n.prevAge=n.rawAge===0?-1:n.rawAge);this.limiter.clock(t,this.insts)}}tick(t,n){try{return t.tick(n,this.view),!0}catch(r){return this.broke(t,r),!1}}broke(t,n){this.warn(`OpenVFX: effect "${t.def.id}" failed while playing and was ended: ${n instanceof Error?n.message:String(n)}`),t.kill()}frame(t,n=!1,r){let o=r?.probe;t&&(this.view=t);let a=this.frameData;a.begin(),this.options.lights&&this.options.sheetLights?a.sheetLights=this.options.sheetLights:a.sheetLights&&delete a.sheetLights;let s=Math.min(this.budget?.sheetLights??14,r?.sheetLightLimit??(this.options.budget?.sheetLights===void 0?4:14));if(s!==4?a.sheetLightLimit=s:a.sheetLightLimit!==void 0&&delete a.sheetLightLimit,r?.volumes){let h=fi(this.options.profile,this.budget?.volumes);a.volumeSlots=Math.min(r.volumeCeiling??1/0,Math.floor(h*(this.budget?.level??1))),r.volumeQuality&&(a.volumeQuality=r.volumeQuality)}r?.contact&&(a.contact=r.contact),r?.deferSpatial&&(a.deferSpatial=!0),r?.reach&&(a.reach=r.reach),r?.lazyPaths&&(a.lazyPaths=!0),r?.skipPaths&&(a.skipPaths=!0),r?.flatParticles&&(a.flatParticles=!0),r?.flatSolids&&(a.flatSolids=!0),r?.spatialRibbons!==void 0&&(a.spatialRibbons=r.spatialRibbons);let i=a.volumeSlots??0,l=this.view.groundN;a.ground[0]=l[0],a.ground[1]=l[1],a.ground[2]=l[2];let c=this.options.theme;a.style[0]=c.pixel,a.style[1]=c.edge,a.style[2]=c.outline,a.style[3]=0;let u=this.plainLook.rgb.ink;a.ink[0]=u[0],a.ink[1]=u[1],a.ink[2]=u[2];let f=this.order;f.length=0;let d=!0;for(let h of this.insts){if(!h.alive||!this.tick(h,this.time)||h.rawAge<0)continue;if(h.ended){r?.projection?.draw(h);continue}if(h.picture&&!h.cyclic&&h.rawAge===0)continue;o&&h.measure(o),h.seamless=n;let p=this.view.normal;h.depth=p[0]*h.ox+p[1]*h.oy+p[2]*h.oz,f.length>0&&(h.depth!==(f[0]?.depth??0)||h.order!==(f[0]?.order??0))&&(d=!1),f.push(h)}if(this.budget){let h=f.some(p=>p.picture)?f.map(p=>p.picture??p):f;this.budget.prepare(h,r?.fieldScale)}this.limiter.clock(this.time,this.insts),d||f.sort((h,p)=>h.order-p.order||h.depth-p.depth||h.id-p.id);for(let h of f){a.art=h.art,a.clip=h.clip;let p=a.markCount,m=a.vertCount,y=a.items.length,g=a.volumeSlots,v=a.lights.length,k=a.items[y-1],z=k&&(k.kind==="marks"||k.kind==="ribbon")?k.count:0;try{if(g!==void 0&&r?.volumeCap!==void 0){let S=h.volumeCap=Math.max(h.volumeCap??0,r.volumeCap);a.volumeSlots=Math.max(0,Math.min(i,S)-(i-g))}let M=a.volumeSlots??0;M&&(a.volumeStart=y);let x=h.picture??h,w=r?.projection;if(w){for(let[S,R]of h.layers.entries()){let L=a.items.length,W=a.markCount,F=a.vertCount;R.draw(x);let D=h.uses[S];D&&(a.items.length>L||a.markCount>W||a.vertCount>F)&&w.layer(h,D,L,W)}w.draw(h)}else for(let S of h.layers)S.draw(x);M&&delete a.volumeStart,g!==void 0&&(a.volumeSlots=g-(M-(a.volumeSlots??0)));for(let S=y;S<a.items.length;S+=1){let R=a.items[S];R&&(R.kind==="mesh"&&(R.firstLight=v,R.lightCount=a.lights.length-v),h.art&&(R.art=h.art),h.clip?R.clip=h.clip:R.clip&&delete R.clip)}}catch(M){a.blend=null,a.tex=null,a.markCount=p,a.vertCount=m,a.items.length=y,a.lights.length=v,g!==void 0&&(a.volumeSlots=g,delete a.volumeStart),k&&(k.kind==="marks"||k.kind==="ribbon")&&(k.count=z),this.broke(h,M)}}if(a.art=null,a.clip=null,this.options.sceneImage){let h=0;for(let p=0;p<a.items.length;p+=1){let m=a.items[p];!m||m.kind!=="shape"||m.def.warp!==!0||(p!==h&&(a.items.splice(p,1),a.items.splice(h,0,m)),h+=1)}}return a.reach&&delete a.reach,a.flatSolids&&delete a.flatSolids,a.spatialRibbons!==void 0&&delete a.spatialRibbons,this.budget?.finish(a)??a}clear(){this.projection?.clear(),this.groups.end();for(let t of this.insts)t.kill();this.insts.length=0,this.finishedCopies.length=0,this.limiter.clear()}};function Dn(e){return ff(e)}function ff(e,t){if(e?.theme?.roles==null)throw new TypeError("OpenVFX createVfx needs a theme object. With script tags use theme: OpenVFX.neon.");if(e.effects==null)throw new TypeError("OpenVFX createVfx needs an effects list. With script tags use effects: OpenVFX.EFFECTS.");let n=Jr(e),r=new $a(n,e.profile);r.projection=t;let o={play:(a,s)=>r.play(a,s),cue:(a,s)=>r.cue(a,s)};return{play:(a,s)=>r.play(a,s),cue:(a,s)=>r.cue(a,s),update:a=>r.update(a),setTime:a=>r.setTime(a),frame:(a,s,i)=>r.frame(a,s,i),get needsBackdrop(){return r.insts.some(a=>a.needsBackdrop(r.time))},clear:()=>r.clear(),sequence:(a,s)=>r.groups.keep(ao(o,a,s)),compose:(a,s)=>r.groups.keep(oo(o,a,s)),setOptions:a=>r.setOptions(a),has:a=>r.named(a)!==void 0||r.comboOf(a)!==void 0,add:a=>r.add(a),get time(){return r.time},get active(){let a=0;for(let s of r.insts)s.alive&&(a+=1);return a},get budgetLevel(){return r.budget?.level??1},get look(){return r.look},get options(){return r.options}}}var N0={tiny:{scale:.35},small:{scale:.65},big:{scale:1.5},huge:{scale:2},giant:{scale:2.5},slow:{speed:.5},fast:{speed:1.6},quick:{speed:2},lingering:{speed:.4},faint:{intensity:.45,opacity:.5},soft:{intensity:.7,edge:.8},intense:{intensity:1.6},violent:{intensity:2},sparse:{density:.4},dense:{density:1.8},wide:{stretch:[1,1.6]},narrow:{stretch:[1,.55]},upward:{rotation:-Math.PI/2},downward:{rotation:Math.PI/2},leftward:{rotation:Math.PI},rightward:{rotation:0},clockwise:{spin:2},counterclockwise:{spin:-2}};var yo="[\\u3400-\\u9fff\\uf900-\\ufaff]",j0=new RegExp(`${yo}+`,"g"),$0=new RegExp(yo);var V0=new RegExp("[\\u0300-\\u036f]","g");var U0={ja:new RegExp(`[${yo.slice(1,-1)}\\u3040-\\u30ff\\u31f0-\\u31ff]+`,"g"),ko:new RegExp(`[${yo.slice(1,-1)}\\u1100-\\u11ff\\u3130-\\u318f\\uac00-\\ud7af]+`,"g")};var W0=new RegExp([/-+>|=>|→|;/,/\b(?:(?:and\s+)?then|and\s+(?:finally|lastly)|after\s+that|followed\s+by|(?:ending|finishing)\s+(?:in|with))\b/,/\bon\s+(?:impact|hit)\b|\bwhen\s+it\s+(?:hits|lands)\b/,/\bleaving\s+behind\b|\b(?:and\s+leaves?|(?:that|which)\s+leaves)(?:\s+behind)?(?=\s+(?:an?|the)\b)/,/\b(?:that|which)\s+(?:(?:splits|bursts|explodes|shatters)\s+into|makes|creates|spawns|triggers|releases|kicks\s+up)\b/,/\bbefore(?:\s+(?:releasing|firing|launching|casting|triggering))?(?=\s+an?\s+(?!(?:second|moment|minute|hour|beat|pause|delay|while)\b))/,/\bto\s+reveal(?=\s+an?\s)/,/\band\s+(?:on|upon)\s+hitting(?:\s+[\w'-]+){1,3}?(?=[,:]|\s+an?\b)/,/\bon\s+(?:death|landing|contact|expiry|destruction),?\s+leaving(?=\s+(?:an?|the)\b)/].map(e=>e.source).join("|"),"gi");var B0=new Set("at to in into onto from over under up down out off through by as across around along between above below behind front near toward towards it its itself that this these those them their they he she his her him you your we our me my then where when while if before after during until once upon which who is are was were be being been has have had does do can will would should some few about just only each every all any or but also there here".split(" ")),H0=new Set("player hero heroes mage wizard knight enemy monster boss zombie character ally caster opponent target npc arena room level scene world battlefield path floor ground screen sky".split(" "));var Ve=me({name:"ring",about:"A circle line. Animate radius outward and width down for a shockwave.",params:{radius:.7,width:.12,bloom:1},glsl:`vec4 shape(vec2 uv) {
  float d = abs(length(uv) - p_radius) - p_width * 0.5;
  float a = max(fill(d), EDGE * 0.55 * p_bloom * halo(max(d, 0.0), p_width * 1.5 + 0.02));
  // The ink outline is a fixed share of the quad: on a thin ring it would be all ink, a dark circle. Scaling the
  // distance keeps it to a sliver of the band as the ring thins (a flat theme thins a fading ring).
  float inkD = d * max(1.0, 0.12 / max(p_width, 1e-4));
  return vec4(inked(mix(c0, c1, clamp(d / max(p_width, 0.001) + 0.5, 0.0, 1.0)), inkD), a);
}`}),vr=me({name:"disc",about:"A filled circle shading from c1 at the centre to c0 at the rim. Use hole for a donut.",params:{radius:.8,hole:0,bloom:1},glsl:`vec4 shape(vec2 uv) {
  float r = length(uv);
  float d = max(r - p_radius, p_hole - r);
  float a = max(fill(d), EDGE * 0.5 * p_bloom * halo(max(d, 0.0), 0.18));
  return vec4(inked(mix(c1, c0, smoothstep(0.0, p_radius, r)), d), a);
}`}),kt=me({name:"burst",about:"Spikes radiating from the centre: impact stars, muzzle flashes, comic pows.",params:{radius:.9,spikes:8,sharp:1.6,inner:.25,jitter:.5},glsl:`vec4 shape(vec2 uv) {
  float r = length(uv);
  float turn = atan(uv.y, uv.x) / 6.2831853 + SEED;
  float cell = floor(turn * p_spikes);
  float s = abs(fract(turn * p_spikes) - 0.5) * 2.0;
  float len = 1.0 - p_jitter * hash21(vec2(cell, floor(SEED * 91.0)));
  float edge = mix(p_inner, len, pow(1.0 - s, p_sharp)) * p_radius;
  float d = r - edge;
  return vec4(inked(mix(c1, c0, smoothstep(0.0, p_radius * 0.7, r)), d), fill(d));
}`}),Qe=me({name:"glow",about:"A soft round light with no edge. Use behind other layers.",params:{radius:1,power:2},glsl:`vec4 shape(vec2 uv) {
  float x = clamp(1.0 - length(uv) / p_radius, 0.0, 1.0);
  return vec4(mix(c0, c1, x * x), pow(x, p_power));
}`}),xo=me({name:"screen-tint",about:"Covers the screen with c0. Use with fx.post for flashes and tints; raise radial for a vignette.",params:{radial:0},glsl:`vec4 shape(vec2 uv) {
  vec2 q = (uv - ANCHOR) * vec2(ASPECT, 1.0);
  return vec4(c0, mix(1.0, smoothstep(0.35, 1.25, length(q)), p_radial));
}`});var dl=me({name:"crit-star",about:"A sharp four-point star glint whose horizontal ray is longest: c0 outer gold blades and tapered halo, c1 hot inner cross spine and diamond hub, c2 deeper outer tip tint. Animate len and width to snap open, hold crisp, and pinch to a point.",params:{len:.86,ratio:.55,width:.105,hub:.15,solid:0,bloom:1},glsl:`
// Exact signed distance to a sharp convex diamond blade with tips (+-len, 0) and hub (0, +-halfW).
float critBladeSd(vec2 p, float len, float halfW) {
  vec2 q = abs(p);
  vec2 a = vec2(0.0, halfW);
  vec2 b = vec2(len, 0.0);
  vec2 ba = b - a;
  vec2 qa = q - a;
  float t = clamp(dot(qa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  float dist = length(qa - ba * t);
  float insideSign = qa.x * ba.y - qa.y * ba.x;
  return insideSign > 0.0 ? -dist : dist;
}

vec4 critOver(vec4 top, vec4 under) {
  float a = top.a + under.a * (1.0 - top.a);
  vec3 c = (top.rgb * top.a + under.rgb * under.a * (1.0 - top.a)) / max(a, 1e-4);
  return vec4(c, a);
}

vec4 shape(vec2 uv) {
  float S = clamp(p_solid, 0.0, 1.0);
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  float lx = p_len;
  float ly = lx * clamp(p_ratio, 0.15, 1.2);
  float wx = max(p_width, mix(0.004, 0.85 * px, S));
  float wy = max(p_width * (0.7 + 0.25 * clamp(p_ratio, 0.15, 1.2)), mix(0.004, 0.85 * px, S));
  float on = step(max(0.015, 1.2 * px), lx) * step(max(0.004, 0.65 * px), p_width);

  float dH = critBladeSd(uv, max(lx, 1e-4), wx);
  float dV = critBladeSd(uv.yx, max(ly, 1e-4), wy);
  float dCross = min(dH, dV);

  // Subtle crisp 45-degree diamond core hub so the intersection reads as a cut jewel glint.
  float hubR = max(lx * p_hub, wx * 1.05);
  vec2 q45 = rot2(0.7853982) * uv;
  float dHub = critBladeSd(q45, max(hubR, 1e-4), max(hubR * 0.56, 1e-4));
  float dBody = min(dCross, dHub);

  // Razor-sharp inner hot core spine (c1) nested inside the golden blades (c0).
  float cWx = max(wx * 0.44, 0.55 * PIXEL);
  float cWy = max(wy * 0.44, 0.55 * PIXEL);
  float dCoreH = critBladeSd(uv, max(lx * 0.88, 1e-4), cWx);
  float dCoreV = critBladeSd(uv.yx, max(ly * 0.88, 1e-4), cWy);
  float dCoreHub = critBladeSd(q45, max(hubR * 0.62, 1e-4), max(hubR * 0.36, 1e-4));
  float dCore = min(min(dCoreH, dCoreV), dCoreHub);

  // Keep blade edges razor-crisp in both soft and flat themes.
  float bodyA = fillw(dBody, max(wx * 0.9, 0.01)) * on;
  float coreA = fillw(dCore, max(cWx * 0.9, 0.008)) * on;

  // Tapered golden aura: lush glow near the hub, pinching razor-tight toward the needle tips so rays never look blunt.
  float rFrac = clamp(length(uv) / max(lx, 0.01), 0.0, 1.0);
  float edgeFade = 1.0 - smoothstep(0.84, 0.99, max(abs(uv.x), abs(uv.y)));
  float auraR = mix(max(wx * 1.45, 0.06), max(wx * 0.42, 0.018), rFrac);
  float auraA = (1.0 - S) * EDGE * p_bloom * 0.62 * (1.0 - 0.55 * rFrac) * halo(max(dCross, 0.0), auraR) * edgeFade * on;
  float hubGlow = (1.0 - S) * EDGE * p_bloom * 0.52 * halo(max(length(uv) - hubR * 0.35, 0.0), max(hubR * 1.4, 0.1)) * edgeFade * on;

  // Composite: tapered outer halo -> razor-sharp graded star blades -> hot inner spine.
  float tipMix = smoothstep(0.05, 0.65, rFrac);
  vec4 col = vec4(mix(c0, c2, 0.88 * tipMix), clamp(max(auraA, hubGlow), 0.0, 1.0));
  vec3 bladeRgb = mix(c0, c2, 0.85 * tipMix);
  col = critOver(vec4(bladeRgb, bodyA), col);
  col = critOver(vec4(c1, coreA * mix(0.95, 1.0, S)), col);

  // Keep toon ink outline a crisp comic hairline even along the tapered needle tips and while pinching down.
  float tipInk = 1.0 + 1.8 * rFrac;
  float inkD = dBody * max(1.0, 0.14 / max(wx * 2.0, 1e-4)) * tipInk;
  return vec4(inked(col.rgb, inkD), col.a);
}
`});var rt=me({name:"solid-ring",about:"A solid circle line: c0 outer half, c1 inner half. radius and width are fractions of the quad half-size; under about 1.5 pixels wide it is gone.",params:{radius:.8,width:.1},glsl:`vec4 shape(vec2 uv) {
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  float r = length(uv) - p_radius;
  float w = p_width * 0.5;
  float d = abs(r) - w;
  // The ink outline is a fixed share of the quad: on a thin band it would be all ink, a dark hairline. Scaling the
  // distance keeps the ink to a sliver of the band as it thins.
  float inkD = d * max(1.0, 0.12 / max(w, 1e-4));
  return vec4(inked(mix(c1, c0, step(0.0, r)), inkD), stroke(r, max(w, 0.75 * PIXEL)) * step(0.75 * px, w));
}`});var mf=.6,Va=1.2,fn=1.22;function hl(e,t){let n=Math.sqrt(e.intensity),r=e.look.solid>0,o=e.look.chunk,a=e.p.starLength*n,s=e.p.starRatio,i=e.p.starWidth,l=["core","accent","accent"],c=["secondary","secondary","secondary"],u=["core","accent","accent"],f=r?0:.72,d=.23,h=a*Va,p=1/Va,m=.11*i*(r?Math.sqrt(o)*1.15:1)/Va,y=$([0,p*.4],[.1,p],[.64,p],[.94,0],[1,0]),g=$([0,m*.7],[.1,m],[.62,m*.9],[.94,0],[1,0]),v=r?0:$([0,.75],[.15,1.1],[.64,.9],[.95,0],[1,0]);e.shape(dl,{name:"star",dur:d,size:h,color:"primary",color2:"core",color3:"secondary",glow:r?0:.75,alpha:r?1:$([0,1],[.7,1],[.96,0],[1,0]),p:{len:y,ratio:s,width:g,hub:.15*(.75+.25*i),solid:r?1:0,bloom:v}});let k=(t?.52:1)*(5.6+2.4*e.p.starLength);e.sprites({name:"lines",at:.008,sprite:"spark",count:Math.round(e.p.lineCount*e.intensity),emit:.02,life:[.11,.17],from:{shape:"ring",r:.48*n},speed:[k*.58,k],drag:5.8,size:[.044,.064],aspect:[6.2,11.2],sizeOver:$([0,.35],[.18,1],[.72,.65],[1,0]),alphaOver:r?1:Ee(.32),color:l,glow:f});let z=e.p.ringSize*n*fn;r?e.shape(rt,{name:"ring",at:.01,dur:.22,size:z,color:"accent",color2:"secondary",glow:0,p:{radius:le(.14/fn,.92/fn,U.outExpo),width:le(.11*Math.sqrt(o),0,U.out)}}):e.shape(Ve,{name:"ring",at:.01,dur:.22,size:z,color:"accent",color2:"secondary",glow:.75,alpha:$([0,.95],[.35,.8],[.92,0],[1,0]),p:{radius:le(.14/fn,.92/fn,U.outExpo),width:le(.095/fn,.014/fn,U.out),bloom:.8}}),e.sprites({name:"sparks",at:.01,sprite:"spark",count:Math.round(e.p.sparks*e.intensity),emit:.025,life:[.16,.34],from:{shape:"arc",r:.28*n,a0:-.55,a1:.55},dir:0,spread:1.05,speed:t?[3.6,6.8]:[6.5,12.2],drag:4.8,gravity:5.8,size:[.06,.095],aspect:[2.6,4.8],sizeOver:Ee(.28),alphaOver:r?1:Ee(.38),color:c,glow:f}),e.p.flash>.01&&e.post(xo,{name:"flash",dur:.13,color:"primary",flash:!0,alpha:$([0,0],[.18,Math.min(.26,.15*e.p.flash)],[1,0]),p:{radial:.2}}),e.sprites({name:"motes",at:.18,sprite:"flare",count:1,life:.11,from:{shape:"point"},speed:0,size:.22*n,sizeOver:Xn(.28),alphaOver:r?1:Xn(.28),spin:t?0:2.5,color:["core","accent"],glow:f}),e.sprites({name:"motes",at:.19,emit:.04,sprite:"mote",count:Math.round(e.p.motes*e.intensity),life:[.27,.36],from:{shape:"disc",r:.32*n},speed:t?[.7,1.5]:[1.4,3.2],drag:3.4,gravity:-.75,size:[.075,.125],sizeOver:$([0,.3],[.16,1],[.72,.85],[1,0]),alphaOver:r?1:Se(.08,.38),wobble:{amp:.07,freq:2.2},color:u,glow:f}),e.light({name:"light",dur:.24,color:"primary",intensity:$([0,2.1],[.45,1.5],[1,0]),radius:3.8*n}),e.sound("heavy",{volume:.82,pitch:1.18}),e.sound("sparkle",{at:.02,volume:.72,pitch:1.32}),e.sound("coin",{at:.18,volume:.35,pitch:1.55}),t||e.feel({shake:.28,hitstop:55,zoom:.035})}var pl=Te({id:"impact.critical-hit",title:"Critical hit",category:"impact",kind:"glints",objects:[],use:"A rare, extra-damage strike lands on a target: a sharp golden four-point star glint holds crisp amid radial camera-burst lines and +x sparks, brightens the screen once, and pops into lingering gold motes.",find:{en:["critical hit","crit","crit spark","critical strike","gold glint","star flash","heavy crit","super hit"],zh:["\u66B4\u51FB","\u4F1A\u5FC3\u4E00\u51FB","\u81F4\u547D\u4E00\u51FB","\u91D1\u8272\u95EA\u5149","\u5341\u5B57\u661F\u8292","\u66B4\u51FB\u7279\u6548"]},events:["hit.crit"],timing:"once",duration:mf,extent:2.6,extentMax:4.4,params:{starLength:{default:1.85,min:.8,max:3.2,about:"Half-length of the star glint horizontal ray in units; the vertical ray stays shorter."},lineCount:{default:16,min:6,max:32,about:"Number of thin radial camera-burst lines streaking outward around the star."},starRatio:{default:.55,min:.25,max:1,about:"Vertical ray length as a share of the horizontal ray: 0.25 is a wide slash glint, 1 is an equal four-point star."},starWidth:{default:1,min:.5,max:1.8,about:"Thickness of the four-point star blades and central diamond hub."},ringSize:{default:1.3,min:.5,max:2.2,about:"Radius the sharp shock ring expands to, in units."},sparks:{default:14,min:4,max:32,about:"Directional sparks thrown forward along +x from the contact point."},motes:{default:10,min:2,max:24,about:"Gold motes that pop out as the star shrinks to a point and hang to the end."},flash:{default:1,min:0,max:1.8,about:"Strength of the single low-strength whole-screen brighten pulse; 0 disables it."}},variants:{royal:{about:"A grand golden critical: an extra-long horizontal glint, a wide halo of camera-burst lines and lush lingering motes.",colors:["#ffd94a","#ff9914","#fff8d4"],params:{starLength:2.6,lineCount:26,ringSize:1.8,motes:18},shake:1.5,zoom:1.5},crimson:{about:"A lethal crimson-gold strike: a wide, razor-flat blade glint in red and gold with fierce directional sparks.",colors:["#ff3855","#8c0c24","#ffd86b"],params:{starRatio:.35,starWidth:1.25,sparks:26,lineCount:20},pitch:.85,shake:1.6},precision:{about:"A surgical sniper crit: a needle-thin, equal four-point ice-cyan star with no screen flash and minimal motes.",colors:["#5cf0ff","#1b6be8","#e6ffff"],params:{starLength:2.1,starRatio:.95,starWidth:.6,lineCount:12,motes:4,flash:0},parts:{flash:{off:!0}},pitch:1.3},cosmic:{about:"An arcane star-break: a broad violet cross glint bursting into diamond motes and a wide shock ring.",colors:["#c06bff","#5b14b8","#ff8af5"],shapes:{mote:"diamond",spark:"star"},params:{starLength:2.2,starRatio:.8,ringSize:2,motes:20,sparks:18},pitch:1.2},subtle:{about:"A crisp, restrained amber crit for rapid combos: a shorter, punchier glint, fewer lines and no screen flash or shock ring.",colors:["#ff8c1a","#b83200","#ffe066"],blend:"normal",params:{starLength:1.45,starRatio:.65,starWidth:1.25,lineCount:10,sparks:10,motes:8,flash:0},parts:{ring:{off:!0},flash:{off:!0}},shake:.4,hitstop:.4,volume:.7},fishScaleGlint:{about:"A sharp white glint flashes across a fish\u2019s flank and pinches down to a point.",colors:["#ffffff","#b6e8fa","#f5fdff"],params:{starLength:1.9,starRatio:.25,starWidth:.5,flash:0},parts:{lines:{off:!0},ring:{off:!0},sparks:{off:!0},flash:{off:!0},motes:{off:!0},light:{off:!0}},speed:1.4,glow:.3,shake:0,hitstop:0,zoom:0,volume:0}},build(e){hl(e,!1)},reduced(e){hl(e,!0)}});var ml=`
float sdBlade(vec2 p, float L, float W) {
  vec2 q = abs(p);
  vec2 a = vec2(L, 0.0);
  vec2 b = vec2(0.0, W);
  vec2 ba = b - a;
  float h = clamp(dot(q - a, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  float d = length(q - a - ba * h);
  float s = sign(q.x * W + q.y * L - W * L);
  return d * s;
}`,bl=me({name:"parry-cross",about:"Two thin bright tapered lines crossing in an X at the contact point: c1 at the hot crossing, c0 along the blades.",params:{length:.92,width:.045,angle:.72,bloom:1},glsl:`${ml}
vec4 shape(vec2 uv) {
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  float L = max(p_length, 1e-4);
  float W = max(p_width, 0.0);
  float shown = step(0.45 * px, W) * step(1e-4, p_length);
  float effW = max(W, 0.7 * PIXEL);
  float d1 = sdBlade(rot2(p_angle) * uv, L, effW);
  float d2 = sdBlade(rot2(-p_angle) * uv, L, effW);
  float d = min(d1, d2);
  float r = length(uv);
  float body = fillw(d, max(effW * 2.4, 0.045));
  float glowA = EDGE * p_bloom * 0.62 * halo(max(d, 0.0), effW * 2.2 + 0.032) * (1.0 - smoothstep(0.88, 1.0, r));
  float a = max(body, glowA) * shown;
  // Scale ink distance on thin blades so cartoon outlines stay crisp instead of swallowing the colour.
  float inkD = d * max(1.0, 0.11 / max(effW, 1e-4));
  vec3 col = inked(mix(c1, c0, smoothstep(0.0, L * 0.42, r)), inkD);
  return vec4(col, a);
}`}),gl=me({name:"parry-glint",about:"A sharp four-point star glint with a hot diamond core: c1 at the core, c0 along the four needle rays.",params:{radius:.92,width:.06,core:.18,vert:.84,minor:.28,bloom:1},glsl:`${ml}
vec4 shape(vec2 uv) {
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  float L = max(p_radius, 1e-4);
  float W = max(p_width, 0.0);
  float shown = step(0.45 * px, W) * step(0.6 * px, p_radius);
  float effW = max(W, 0.75 * PIXEL);
  float dH = sdBlade(uv, L, effW);
  float dV = sdBlade(uv.yx, max(L * p_vert, 1e-4), effW * 0.92);
  vec2 diag = rot2(0.78539816) * uv;
  float C = max(L * p_core, effW * 1.2);
  float dCore = sdBlade(diag, C, C);
  float d = min(min(dH, dV), dCore);
  float mL = L * p_minor;
  float mW = max(effW * 0.52, 0.6 * PIXEL);
  float dMinor = min(sdBlade(diag, max(mL, 1e-4), mW), sdBlade(diag.yx, max(mL, 1e-4), mW));
  d = mix(d, min(d, dMinor), step(0.04, p_minor));
  float r = length(uv);
  float body = fillw(d, max(effW * 2.5, 0.06));
  float glowA = EDGE * p_bloom * 0.72 * halo(max(d, 0.0), effW * 2.6 + 0.04) * (1.0 - smoothstep(0.88, 1.0, r));
  float a = max(body, glowA) * shown;
  float inkD = d * max(1.0, 0.12 / max(effW, 1e-4));
  vec3 col = inked(mix(c1, c0, smoothstep(C * 0.25, L * 0.42, r)), inkD);
  return vec4(col, a);
}`});var bf=Math.PI,vo=.4;function yl(e,t){let n=Math.sqrt(e.intensity),r=e.look.edge>.2,o=e.look.solid>0,a=e.look.theme.pixel>0,s=e.look.chunk,i=e.p.pause,l=e.p.crossSize*n,c=e.p.glintSize*n,u=e.p.ringSize*n,f=e.p.sparkLength;t?e.shape(vr,{name:"flash",dur:.11,size:Math.max(.14,.15*c),color:"primary",color2:"core",glow:r?.7:0,alpha:o?1:$([0,0],[.3,.75],[1,0]),p:{radius:o?$([0,.15],[.35,.65],[1,0]):le(.25,.65,U.out),hole:-1,bloom:r?.5:0}}):(r&&e.shape(Qe,{name:"flash",dur:.11,size:le(.32*c,.72*c,U.outExpo),color:"primary",color2:"core",glow:1,alpha:$([0,.92],[.3,.7],[1,0]),p:{power:2.1}}),e.shape(vr,{name:"flash",dur:.08,size:Math.max(.16,.17*c),color:"primary",color2:"core",glow:r?1:0,alpha:o?1:Ee(.35,U.out),p:{radius:o?$([0,.45],[.3,.85],[.7,.65],[1,0]):le(.45,.85,U.outExpo),hole:-1,bloom:r?.8:0}}));let d=Math.min(.28,.14+i),h=fe((.02+i*.85)/d),p=a?.068:o?.074:.036;e.shape(bl,{name:"cross",dur:d,size:l,rot:(e.rand.next()-.5)*.16,color:"primary",color2:"core",glow:r?.88:0,alpha:o?1:$([0,1],[h,1],[.85,.55],[1,0]),p:{length:$([0,.42],[.14,.94],[h,.94],[1,.98]),width:$([0,p*.7],[.14,p*1.15],[h,p],[1,0]),angle:e.p.crossAngle,bloom:r?1:0}});let m=t?.02:.025,y=Math.min(vo-m-.12,.145+i*.85),g=fe((i*.65+.03)/y),v=a?.092:o?.095:.05;e.shape(gl,{name:"glint",at:m,dur:y,size:c,rot:t?0:le(-.06,.06,U.out),color:"accent",color2:"core",glow:r?.88:0,alpha:o?1:$([0,.3],[.2,1],[.82,.88],[1,0]),p:{radius:$([0,.18],[.22,.94],[g,.94],[1,0]),width:$([0,v*.45],[.22,v],[g,v*.9],[1,0]),core:$([0,.1],[.22,.2],[g,.18],[1,0]),vert:.84,minor:.28,bloom:r?1:0}});let k=.01,z=Math.min(vo-k-.1,.21+i),M=fe(i/z),x=w=>{if(w<=M)return .25;let S=(w-M)/Math.max(1e-4,1-M);return .25+.68*U.outCubic(S)};if(o){let w=.105*Math.sqrt(s);e.shape(rt,{name:"ring",at:k,dur:z,size:u,color:"accent",color2:"primary",glow:0,p:{radius:x,width:S=>{if(S<=M)return w*.88;let R=(S-M)/Math.max(1e-4,1-M);return w*(1.2-1.2*U.out(R))}}})}else e.shape(Ve,{name:"ring",at:k,dur:z,size:u,color:"core",color2:"accent",glow:.85,alpha:w=>{if(w<=M)return .62;let S=(w-M)/Math.max(1e-4,1-M);return(t?.84:1)*(1-S)**1.65},p:{radius:x,width:w=>{if(w<=M)return .052;let S=(w-M)/Math.max(1e-4,1-M);return .115-.098*U.out(S)},bloom:.95}});if(e.p.sparks>=1){let w=Math.min(.11,.02+i*.55),S=.02,R=Math.max(.13,vo-w-S-.1),L=R*.72,W=(t?14:21)*(.72+.28*f),F=W*.58,D=(a?3.8:o?5.6:10.2)*f;e.sprites({name:"sparks",at:w,sprite:"spark",count:e.p.sparks*e.intensity,emit:S,life:[L,R],from:{shape:"disc",r:.05},dir:bf,spread:e.p.spread,speed:[F,W],drag:3.3,gravity:5,size:o?[.044,.066]:[.036,.056],aspect:[D*.78,D*1.25],sizeOver:o?$([0,.8],[.15,1],[.76,.85],[.95,0]):$([0,.75],[.12,1],[.7,.85],[1,0]),alphaOver:Se(.04,.32),color:["core","accent","primary"],glow:1})}e.light({name:"light",dur:.22,color:"primary",radius:3.5*n,intensity:$([0,t?1:2.1],[.35,t?.8:1.5],[1,0])}),e.feel(t?{hitstop:60}:{hitstop:120,shake:.14,zoom:.045}),e.sound("hit",{at:0,pitch:1.85,volume:t?.7:.92}),e.sound("sparkle",{at:.02,pitch:1.55,volume:t?.5:.68})}var xl=Te({id:"impact.parry",title:"Parry",category:"impact",kind:"glints",objects:[],use:"A perfectly timed deflection: crossed bright lines, a crisp star glint, a frozen beat before the ring snaps out, and straight sparks deflected back toward the attacker (-x). Play it at the contact point pointing along the incoming blow.",find:{en:["parry","deflect","perfect block","just guard","counter","riposte","clash","blade parry","glint"],zh:["\u683C\u6321","\u5F39\u53CD","\u5B8C\u7F8E\u683C\u6321","\u62DB\u67B6","\u95EA\u5149","\u53CD\u51FB"]},events:["hit.blocked"],timing:"once",duration:vo,extent:2.35,center:[-.55,0],extentMax:4.5,elemental:!0,params:{glintSize:{default:1.25,min:.45,max:2,about:"Half-size of the crisp four-point star glint at the hot core, in units."},sparks:{default:9,min:0,max:24,about:"How many long, straight sparks shoot back toward the attacker (-x); 0 for none."},crossSize:{default:1.5,min:.55,max:2.3,about:"Half-length of the two bright lines crossing in an X at the contact point, in units."},crossAngle:{default:.72,min:.25,max:1.3,about:"Half-angle between the two crossed clash lines in radians; 0.72 is a balanced X."},ringSize:{default:1.45,min:.6,max:2.2,about:"Radius the shock ring races out to after the frozen beat, in units."},pause:{default:.07,min:.01,max:.14,about:"Seconds the ring and glint hold still in the frozen beat before snapping outward; 0.07 is about four frames."},spread:{default:.52,min:.15,max:1.5,about:"Width of the fan of deflected sparks shooting back toward -x, in radians."},sparkLength:{default:1,min:.5,max:2,about:"Length and reach of the straight deflected sparks: 0.5 short needles, 2 long streaks."}},variants:{perfect:{about:"A master-timed parry: a dazzling cyan-white glint, longer frozen beat, wide ring and a fierce burst of long sparks.",colors:["#6bf0ff","#2878ff","#ffffff"],params:{glintSize:1.8,crossSize:1.9,ringSize:1.9,pause:.11,sparks:18,sparkLength:1.6},zoom:1.5,volume:1.2},steel:{about:"A cold metallic sword clash: silver-blue crossed lines in a tight scissor X with narrow sparks and a higher ring.",colors:["#c8dcff","#5b7699","#ffffff"],params:{glintSize:.78,crossSize:1.65,crossAngle:.45,spread:.3,sparks:12},pitch:1.25},counter:{about:"An aggressive riposte parry: crimson-gold crossed slash and a wide volley of long deflected sparks.",colors:["#ff5a36","#a81224","#ffd859"],params:{crossSize:1.95,sparks:22,spread:1.15,sparkLength:1.5,pause:.04},shake:1.6},quick:{about:"A fast, light deflection for rapid multi-hit parries: emerald-teal flash, short pause, compact X and a handful of brisk sparks.",colors:["#10b981","#0e7490","#fef08a"],speed:1.4,params:{glintSize:1,crossSize:1.2,ringSize:1.25,pause:.04,sparks:8,sparkLength:.9},hitstop:.5,volume:.75},clean:{about:"Minimal crossed X flash and crisp star glint with no shock ring or sparks, for sleek combat UI.",params:{glintSize:1.6,crossSize:1.8,pause:.09},parts:{ring:{off:!0},sparks:{off:!0}}}},build(e){yl(e,!1)},reduced(e){yl(e,!0)}});var vl=me({name:"ground-slam-ground-cracks",about:"Jagged radial floor cracks with secondary fork branches and a shattered centre: glows bright c1/c0 when hot and cools to dark c2 seams as heat drops. Animate progress 0..1 to race cracks outward and width down to close.",params:{cracks:6,reach:.84,progress:1,width:.055,heat:1,jag:.14,phase:0,solid:0},glsl:`vec4 shape(vec2 uv) {
  const float TURN = 6.2831853;
  float S = clamp(p_solid, 0.0, 1.0);
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  float on = step(mix(1e-4, 0.5 * px, S), p_width) * step(0.01, p_progress);
  if (on < 0.5) return vec4(0.0);

  float N = max(3.0, floor(p_cracks + 0.5));
  float cell = TURN / N;
  float ph = p_phase * TURN;
  float baseAng = atan(uv.y, uv.x) - ph;
  float baseIdx = floor(baseAng / cell);
  float d = 10.0;
  float minW = S * 0.75 * px;

  // Check this sector and its two neighbours so jagged cracks and forks never clip across sector edges.
  for (int j = -1; j <= 1; j++) {
    float idx = mod(baseIdx + float(j), N);
    float sd = fract(p_phase * 13.7 + idx * 0.271);
    float h1 = hash21(vec2(idx + 1.0, sd * 17.0));
    float h2 = hash21(vec2(idx + 5.0, sd * 29.0));
    float h3 = hash21(vec2(idx + 9.0, sd * 43.0));

    float a = (idx + 0.5 + (h1 - 0.5) * 0.42) * cell + ph;
    vec2 dir = vec2(cos(a), sin(a));
    vec2 perpV = vec2(-dir.y, dir.x);
    float along = dot(uv, dir);
    float perp = dot(uv, perpV);

    float maxL = p_reach * (0.74 + 0.26 * h2);
    float curL = maxL * clamp(p_progress, 0.0, 1.0);

    // Piecewise-linear jagged fracture displacement along the ray (continuous at every kink).
    float seg = clamp(along, 0.0, maxL) / max(p_reach, 0.05) * 5.0;
    float si = floor(seg);
    float sf = fract(seg);
    float z0 = si < 0.5 ? 0.0 : (hash21(vec2(idx * 7.0 + si, sd * 31.0)) - 0.5);
    float z1 = hash21(vec2(idx * 7.0 + si + 1.0, sd * 31.0)) - 0.5;
    float zig = mix(z0, z1, sf) * p_jag * smoothstep(0.0, 0.14, along);

    float taper = clamp(1.0 - max(along, 0.0) / max(curL, 0.001), 0.0, 1.0);
    float hw = p_width * (0.16 + 0.84 * pow(taper, 0.72));
    float endDist = max(0.0, max(-along, along - curL));
    float dMain = hw > minW ? length(vec2(perp - zig, endDist)) - hw : 10.0;
    d = min(d, dMain);

    // Secondary fork branch splitting off partway down the main crack.
    float bStart = maxL * (0.34 + 0.18 * h3);
    float bLen = max(0.0, min(curL - bStart, maxL * 0.38));
    if (bLen > 0.02) {
      float bSeg = bStart / max(p_reach, 0.05) * 5.0;
      float bsi = floor(bSeg);
      float bsf = fract(bSeg);
      float bz0 = bsi < 0.5 ? 0.0 : (hash21(vec2(idx * 7.0 + bsi, sd * 31.0)) - 0.5);
      float bz1 = hash21(vec2(idx * 7.0 + bsi + 1.0, sd * 31.0)) - 0.5;
      float bZig = mix(bz0, bz1, bsf) * p_jag * smoothstep(0.0, 0.14, bStart);
      vec2 bOrig = dir * bStart + perpV * bZig;
      float bSign = h3 > 0.5 ? 1.0 : -1.0;
      float bAng = a + bSign * (0.48 + 0.22 * h1);
      vec2 bDir = vec2(cos(bAng), sin(bAng));
      vec2 bPerp = vec2(-bDir.y, bDir.x);
      vec2 rel = uv - bOrig;
      float bAlong = dot(rel, bDir);
      float bP = dot(rel, bPerp);
      float bTaper = clamp(1.0 - max(bAlong, 0.0) / max(bLen, 0.001), 0.0, 1.0);
      float bHw = p_width * 0.58 * (0.14 + 0.86 * bTaper);
      float bEnd = max(0.0, max(-bAlong, bAlong - bLen));
      float dFork = bHw > minW ? length(vec2(bP, bEnd)) - bHw : 10.0;
      d = min(d, dFork);
    }
  }

  // Jagged shattered crater hub joining the crack roots at the contact point.
  float r = length(uv);
  float hubJag = 0.85 + 0.22 * sin(atan(uv.y, uv.x) * N + ph);
  float dHub = r - p_width * 2.2 * hubJag * clamp(p_progress * 2.5, 0.0, 1.0);
  d = min(d, dHub);

  // In pixel themes widen slightly so diagonal crack segments stay connected as whole art pixels.
  float dDraw = d - S * PIXEL * 0.32;
  float body = fillw(dDraw, max(p_width * 2.2, 0.08));

  // Inner molten/glowing fissure line cooling into a dark charred seam (derived from c2 so recolours reach it).
  float hotCore = 1.0 - smoothstep(-p_width * 0.55, -p_width * 0.05, d);
  float heat = clamp(p_heat, 0.0, 1.0);
  vec3 seamCol = mix(c2 * mix(0.46, 0.44, S), mix(c0, c1, 0.5) * 0.58, hotCore * 0.42);
  vec3 glowCol = mix(c0, c1, hotCore * 0.9);
  vec3 crackCol = mix(seamCol, glowCol, heat);

  // Scale ink distance on thin lines so toon outlines stay a fine edge instead of turning the crack all ink.
  float inkD = dDraw * max(1.0, 0.075 / max(p_width, 1e-4));
  vec3 solidRgb = inked(crackCol, inkD);

  // Glowing aura around hot cracks on soft themes, fading as the cracks cool and tapering before the quad edge.
  float outer = (1.0 - S) * EDGE * (0.22 + 0.78 * heat) * halo(max(d, 0.0), p_width * 2.6 + 0.055)
    * (1.0 - smoothstep(0.88, 1.0, r));
  float cover = max(body, outer);
  vec3 outCol = mix(mix(c2 * 0.5, c0, heat), solidRgb, clamp(body / max(cover, 0.0001), 0.0, 1.0));
  return vec4(outCol, cover);
}`});var gf=1.05,Gt=1.25,wl=.84;function kl(e,t){let n=e.p.radius,r=Math.sqrt(e.intensity),o=e.intensity,a=e.look.edge>.2,s=e.look.solid>0,i=e.look.chunk,l=e.look.theme.pixel>0;t?a&&e.shape(Qe,{name:"impact",dur:.2,size:1*n*r,color:"primary",color2:"core",alpha:$([0,.35],[.25,.72],[1,0]),glow:.85,p:{power:1.7}}):(e.shape(kt,{name:"impact",dur:.11,size:le(.45*n*r,1.25*n*r,U.outExpo),rot:e.rand.angle(),color:"primary",color2:"core",alpha:Ee(.32),glow:1,p:{spikes:9,sharp:2.3,inner:le(.36,.1),jitter:.5}}),a&&e.shape(Qe,{name:"impact",dur:.09,size:1.15*n*r,color:"primary",color2:"core",alpha:Ee(.2),glow:1,p:{power:1.6}}));let c=e.rand.next(),u=(l?.06:s?.052*Math.sqrt(i):.048)*e.p.crackWidth,f=h=>{if(h>=.92)return 0;let p=U.outCubic(fe(h/.08)),m=h>.66?1-U.in(fe((h-.66)/.26)):1;return u*p*m};if(e.shape(vl,{name:"cracks",space:"ground",dur:.96,size:n*1.05/wl*r,color:"primary",color2:"accent",color3:"secondary",glow:.72,alpha:s?1:$([0,1],[.74,1],[.94,0]),p:{cracks:Math.round(e.p.cracks),reach:wl,progress:h=>{let p=U.outCubic(fe(h/(t?.22:.15))),m=h>.72?1-.75*U.in(fe((h-.72)/.2)):1;return p*m},width:f,heat:$([0,1],[.18,1],[.55,.12],[.78,0]),jag:.135,phase:c,solid:s?1:0}}),e.p.dust>=1){let h=n/1.8/Math.sqrt(i);e.sprites({name:"dustRing",space:"ground",sprite:"puff",at:.02,count:e.p.dust*o,emit:.03,life:[.34,.54],from:{shape:"ring",r:n*.54},speed:t?[1.6*n,2.6*n]:[2.8*n,4.4*n],drag:4.2,size:[.22*h,.34*h],sizeOver:$([0,.45],[.3,1.1],[.72,.95],[1,0]),rot:[0,Me],spin:[-1.4,1.4],color:e.recoloured("dustRing")?["accent","primary","secondary","secondary"]:["primary","secondary","dark","dark"],alpha:s?.95:.72,alphaOver:Se(.08,.28),glow:.18})}let d=n*e.p.shock*r*Gt;if(s?e.shape(rt,{name:"shockRing",space:"ground",at:.02,dur:t?.48:.36,size:d,color:"accent",color2:"primary",glow:0,p:{radius:le(.18/Gt,.96/Gt,U.outCubic),width:le((l?.15:.14)/Gt,0,U.out)}}):e.shape(Ve,{name:"shockRing",space:"ground",at:.02,dur:t?.48:.36,size:d,color:"primary",color2:"accent",glow:.95,alpha:Ee(.25,U.out),p:{radius:le(.16/Gt,.96/Gt,U.outCubic),width:le(.14/Gt,.02/Gt,U.out),bloom:.9}}),e.p.debris>=1){let h=e.p.bounce,p=15.5;e.sim({name:"rocks",at:.01,init(){return{spawned:!1,pieces:[]}},step(m,y,g,v,k){if(!m.spawned){m.spawned=!0;let z=Math.max(1,Math.round(e.p.debris*k.intensity*k.density)),M=t?.55:1;for(let x=0;x<z;x+=1){let w=x<z*.45,S=v.angle(),R=v.range(.08,.42)*n,L=Math.cos(S)*R,W=Math.sin(S)*R*.32,F=(w?v.range(1.2,2.6):v.range(1.7,3.8))*Math.sqrt(n/1.8)*M,D=(w?v.range(3.8,6.2):v.range(4.4,7.2))*Math.sqrt(n/1.8)*M;m.pieces.push({x:L,y:W+.08,floorY:W,vx:Math.cos(S)*F,vy:D,rot:v.angle(),spin:v.range(-10,10)*M,size:w?v.range(.11,.175):v.range(.058,.092),aspect:w?v.range(1.1,1.55):v.range(1,1.4),life:w?v.range(.64,.9):v.range(.54,.82),big:w,rand:v.next()})}}for(let z=0;z<m.pieces.length;z+=1){let M=m.pieces[z];if(M&&(M.vx+=k.wind*y,M.vy-=p*k.gravity*y,M.x+=M.vx*y,M.y+=M.vy*y,M.rot+=M.spin*y,k.gravity>0&&M.y<M.floorY&&M.vy<0)){M.y=M.floorY;let x=-M.vy*h;x>.45?(M.vy=x,M.vx*=.68,M.spin*=.55):(M.vy=0,M.vx*=.82,M.spin*=.5)}}},draw(m,y,g){for(let v=0;v<m.pieces.length;v+=1){let k=m.pieces[v];if(k&&g<k.life){let z=fe(g/k.life),M=z>.72?1-U.in((z-.72)/.28):1,x=k.size*M;if(x>.004){let w=z<.14?"core":k.big?"secondary":k.rand<.5?"primary":"accent";y.mark({x:k.x,y:k.y,size:x,sprite:k.big?"shard":"mote",color:w,alpha:s?1:Se(.04,.28)(z),rot:k.rot,aspect:k.aspect,glow:z<.22?.65:.15,rand:k.rand})}}}}})}e.p.sparks>=1&&e.sprites({name:"sparks",sprite:"spark",at:.01,count:e.p.sparks*o,emit:.02,life:[.22,.44],from:{shape:"disc",r:.2*n},dir:Math.PI/2,spread:2.35,speed:t?[2.2*n,4.2*n]:[4.2*n,7.6*n],drag:5,gravity:7.5,size:[.05,.085],aspect:[2.4,4.2],sizeOver:Ee(.35),alphaOver:Ee(.45),color:["core","accent","primary"],glow:1}),e.light({name:"light",dur:.68,color:"primary",intensity:t?$([0,0],[.14,1.3],[1,0]):$([0,2.4],[.16,1.5],[1,0]),radius:4.5*n}),e.feel(t?{hitstop:60}:{shake:.55,hitstop:80,zoom:.028}),e.sound("heavy",{volume:1}),e.sound("explosion",{at:.02,pitch:.72,volume:.55})}var Sl=Te({id:"impact.ground-slam",title:"Ground slam",category:"impact",kind:"rings",objects:[],use:"A hammer, fist or heavy body smashes into the floor: play it at the point of impact.",find:{en:["ground slam","slam","earth shatter","crater","floor cracks","heavy strike","smash","stomp","seismic impact"],zh:["\u7838\u5730","\u91CD\u51FB\u5730\u9762","\u9707\u5730","\u88C2\u5730","\u5730\u9762\u88C2\u7EB9","\u91CD\u843D"]},events:["attack.heavy","land.heavy"],timing:"once",duration:gf,extent:3.1,center:[0,.25],extentMax:8.8,elemental:!0,params:{radius:{default:1.8,min:.9,max:3.4,about:"Reach of the floor cracks and shock ring in units; 1.8 suits a heavy slam."},cracks:{default:6,min:4,max:10,about:"Number of jagged crack lines racing out across the floor; rounded to a whole number."},crackWidth:{default:1,min:.5,max:2,about:"Thickness of the glowing floor cracks: 0.5 hairlines, 2 wide fissures."},debris:{default:20,min:0,max:48,about:"Number of rock chunks and gravel pieces thrown up to bounce on the floor; 0 for none."},bounce:{default:.45,min:.1,max:.75,about:"How high the rock chunks rebound on landing: 0.1 dull thud, 0.75 lively bounce."},dust:{default:16,min:0,max:36,about:"How many puffs make the outward-rolling dust ring; 0 leaves a clean shock."},shock:{default:1.35,min:.7,max:2,about:"How far the thin shock ring races past the cracks, as a share of radius."},sparks:{default:14,min:0,max:32,about:"Hot sparks thrown upward from the contact point on impact; 0 for none."}},variants:{seismic:{about:"A massive earth-shatter for a boss or titan: wide cracks, broad fissures, a storm of bouncing boulders and heavy shake.",params:{radius:2.8,cracks:9,crackWidth:1.7,debris:40,dust:28,sparks:22},shake:1.6,pitch:.75},magma:{about:"A volcanic lava smash: blazing orange-red molten fissures, wide glowing cracks and a shower of hot sparks.",colors:["#ff6a1a","#8c1500","#ffe04a"],glow:1.4,params:{crackWidth:1.8,sparks:28,dust:8}},frost:{about:"A glacial ice shatter: eight sharp cyan-blue hairline fractures with lively bouncing ice chunks and no dust cloud.",colors:["#6be6ff","#1c5ec4","#eefcff"],params:{cracks:8,crackWidth:.65,bounce:.7,debris:28,dust:0},parts:{dustRing:{off:!0}}},holy:{about:"A radiant paladin hammer smash: golden cracks, a far-reaching shock ring and bright sparks with no flying rock debris.",colors:["#ffd94a","#c97b00","#fff9d6"],params:{shock:1.75,sparks:26,debris:0},parts:{rocks:{off:!0}}},light:{about:"A brisk fist smash or heavy stomp: a compact crack star with fewer rocks, faster timing and lighter camera shake.",speed:1.35,shake:.5,params:{radius:1.1,cracks:5,debris:10,dust:10,sparks:8}},clayFissure:{about:"A small impact lights a thin branching fissure in dry clay that cools to a red-brown seam.",colors:["#f47539","#79321e","#ffc174"],glow:.35,shake:.2,params:{radius:2.65,cracks:4,crackWidth:.5,debris:4,bounce:.14,dust:0,sparks:0},parts:{impact:{size:.24},shockRing:{off:!0},rocks:{size:.65,colors:["#bb5b37","#843722","#db8654"]}}}},build(e){kl(e,!1)},reduced(e){kl(e,!0)}});var Ua=me({name:"charge-orb",about:"A flickering energy orb with a hot c1 core, c0 plasma body, c2 outer rim and soft halo on glowing themes.",params:{radius:.54,core:.52,flicker:1,lobes:5,cycles:2,cool:1,phase:0,bloom:1},glsl:`vec4 shape(vec2 uv) {
  float r = length(uv);
  float ang = atan(uv.y, uv.x);
  float soft = smoothstep(0.15, 0.5, EDGE);
  float lobes = max(3.0, floor(p_lobes + 0.5));
  float cyc = max(1.0, floor(p_cycles + 0.5));
  float t1 = 6.2831853 * (U * cyc + p_phase);
  float t2 = 6.2831853 * (U * cyc * 2.0 - p_phase * 1.37);
  float t3 = 6.2831853 * (U * cyc * 3.0 + p_phase * 0.73);
  float flare = clamp(1.0 - p_cool, 0.0, 1.0);
  float flk = p_flicker;

  // Irregular plasma flicker along the rim: asymmetric harmonics avoid a stiff gear-like polygon in flat themes.
  float w1 = sin(ang * lobes + t1) * (0.65 + 0.35 * sin(ang * 2.0 - t2));
  float w2 = sin(ang * (lobes + 3.0) - t2) * 0.65;
  float w3 = sin(ang * 3.0 + t3) * 0.45;
  float pulse = 0.6 * sin(t2) + 0.4 * sin(t3 + 1.1);
  // Keep silhouette perturbation subtler on flat inked themes so the orb reads as a hot round ball, not a flower.
  float rimScale = mix(0.032, 0.052, soft);
  float rimBump = (w1 + 0.6 * w2 + 0.45 * w3) * rimScale * flk * p_radius;
  float rad = p_radius * (1.0 + 0.06 * flk * pulse) + rimBump;
  float d = r - rad;

  // Hot flickering inner core with subtle star-like scintillation as energy compresses.
  float glint = pow(max(0.0, cos(ang * 4.0 + t1 * 0.5)), 6.0) * 0.12 * clamp(flk, 0.0, 1.5);
  float coreR = p_radius * clamp(p_core * (1.0 + 0.1 * flk * pulse + glint) + 0.46 * flare, 0.14, 0.98);
  float dCore = r - coreR;

  // Crisp filled body in every theme, plus a soft outer halo on glowing themes that tapers before the quad edge.
  float body = fill(d);
  float edgeFade = 1.0 - smoothstep(0.84, 1.0, r);
  float glowA = soft * p_bloom * 0.68 * halo(max(d, 0.0), max(0.36, 0.96 - p_radius)) * edgeFade;
  float a = max(body, glowA);

  // Colour bands: smooth incandescent gradient on soft themes, crisp stepped core and rim on flat themes.
  float tCore = mix(fillw(dCore, 0.55), 1.0 - smoothstep(coreR * 0.22, rad * 0.9, r), soft);
  float tRim = smoothstep(rad * 0.55, rad, r);
  vec3 bodyCol = mix(c0, c2, tRim * 0.7 * (1.0 - flare));
  bodyCol = mix(bodyCol, c1, clamp(tCore + flare * 0.72, 0.0, 1.0));

  // Subtle churning energy inside the ball on soft themes, zero at r=0 to avoid any origin pinch.
  float swirl = 0.5 + 0.5 * sin(ang * 3.0 + r * 9.0 - t1);
  bodyCol = mix(bodyCol, c1, soft * 0.22 * swirl * clamp(flk, 0.0, 1.5) * smoothstep(0.0, rad * 0.35, r) * (1.0 - tRim));

  vec3 col = mix(c0, inked(bodyCol, d), clamp(body / max(a, 1e-4), 0.0, 1.0));
  return vec4(col, a);
}`});var Pl=2,Nn=1,yf=.45,Rl=.54,dn=1.18;function Ml(e){return e<.2?1+.36*U.out(e/.2):e<.38?1.36*(1-U.in((e-.2)/.18)):0}function El(e,t){let n=e.p.gatherRadius,r=e.p.ballSize,o=Math.sqrt(e.intensity),a=r/Rl,s=e.look.edge>.2,i=e.look.solid>0,l=e.look.theme.pixel>0,c=e.look.chunk,u=t?0:e.p.flicker,f=e.rand.next(),d=e.p.rings>0?Math.max(1,Math.round(e.p.rings)):0,h=e.p.popBurst,p={radius:Rl,core:.52,flicker:u,lobes:5,phase:f,bloom:s?1:0},m={size:Ml,p:{cool:$([0,1],[.16,.1],[.38,0])}},y={size:$([0,1],[.16,0])};if(d>0){let x=Pl/d,w=n*dn,S=.92/dn,R=Math.min(.45,Math.max(.08,r*.72/w)),L=t?U.linear:U.in;if(i){let W=(l?.16:.085)/w;e.shape(rt,{name:"rings",facing:"upright",pos:F=>[0,0,.25*n*(1-L(F))],dur:x,size:w,color:e.recoloured("rings")?"secondary":"primary",color2:"core",glow:0,p:{radius:le(S,R,L),width:$([0,0],[.12,W*.9],[.78,W*1.2],[1,0])},close:{size:$([0,1],[.12,1],[.14,0]),p:{width:$([0,1],[.12,0])}}})}else e.shape(Ve,{name:"rings",facing:"upright",pos:W=>[0,0,.25*n*(1-L(W))],dur:x,size:w,color:e.recoloured("rings")?"secondary":"primary",color2:"core",glow:.85,alpha:$([0,0],[.16,.56],[.8,.72],[1,0]),p:{radius:le(S,R,L),width:le(.018,.048,L),bloom:.7},close:{alpha:$([0,1],[.14,0])}})}let g=t?x=>x**1.15:x=>x**1.9,v=e.p.streakLength;e.sprites({name:"streaks",sprite:"spark",rate:e.p.streakRate*e.intensity,life:[.34,.5],from:{shape:"ring",r:n},depthOffset:x=>(x.r[3]-.5)*1.8*n*(1-g(x.u)),speed:[-.72*n,0],pull:{to:[0,0],over:g},size:s?[.052,.08]:[.042,.066],aspect:[3.3*v,5.6*v],sizeOver:$([0,.2],[.14,1],[.76,.92],[1,0]),alphaOver:Se(.1,.18),color:e.recoloured("streaks")?["secondary","secondary","accent"]:["primary","core","core"],glow:1,close:y,each:x=>{x.rot=Math.atan2(-x.y,-x.x),x.aspect*=.72+(t?.35:.95)*x.u}});let k=t?x=>x**1.1:x=>x**1.65;if(e.sprites({name:"motes",sprite:"mote",rate:e.p.moteRate*e.intensity,life:[.55,1],from:{shape:"ring",r:n},depthOffset:x=>(x.r[3]-.5)*1.8*n*(1-k(x.u)),speed:[-.58*n,0],pull:{to:[0,0],over:k},size:[.055,.1],sizeOver:$([0,.2],[.16,1],[.8,.85],[1,0]),alphaOver:Se(.1,.2),color:e.recoloured("motes")?["secondary","primary"]:["primary","core"],glow:1,close:y}),s){let x={size:Ml,alpha:$([0,1],[.2,.95],[.4,0])};e.shape(Qe,{name:"ball",facing:"camera",pos:[0,0,-.28*r],loop:!1,dur:Nn,size:w=>r*(.7+1.55*U.outCubic(w)),color:"primary",color2:"core",glow:1,alpha:w=>w>=1-1e-8?0:.24+.38*U.outCubic(w),p:{power:2},close:x}),e.shape(Qe,{name:"ball",facing:"camera",pos:[0,0,-.28*r],at:Nn,size:r*2.25,color:"primary",color2:"core",glow:1,alpha:w=>.62+.09*u*Math.sin(w*Me*4),p:{power:2},close:x})}e.shape(Ua,{name:"ball",loop:!1,dur:Nn,size:x=>x>=1-1e-8?0:a*(.2+.8*U.outCubic(x)),color:"primary",color2:e.recoloured("ball")?"accent":"core",color3:"secondary",glow:s?.85:0,p:{...p,cycles:1,cool:1},close:m}),e.shape(Ua,{name:"ball",at:Nn,size:a,color:"primary",color2:e.recoloured("ball")?"accent":"core",color3:"secondary",glow:s?.85:0,p:{...p,cycles:2,cool:1},close:m}),e.light({name:"light",loop:!1,dur:Nn,color:"primary",intensity:x=>x>=1-1e-8?0:.25+1.15*U.outCubic(x),radius:n*1.8+r*2,close:{alpha:$([0,1],[.2,1.6],[.55,0])}}),e.light({name:"light",at:Nn,color:"primary",intensity:x=>1.4+.22*u*Math.sin(x*Me*4),radius:n*1.8+r*2,close:{alpha:$([0,1],[.2,1.6],[.55,0])}});let z=.65+.35*(h/12),M=Math.min(n*.9,Math.max(.75,r*2.15)*Math.min(1.3,z));if(h>0){e.shape(kt,{name:"pop",when:"stop",at:.08,dur:.17,size:i?$([0,M*.35],[.32,M*.92],[.7,M*.72],[1,0]):le(M*.3,M*.95,U.outExpo),rot:e.rand.angle(),color:"primary",color2:"core",alpha:i?1:Ee(.35,U.out),glow:s?.95:0,p:{spikes:6,sharp:3.1,inner:le(.22,.06),jitter:.5}});let x=M*1.28*dn;i?e.shape(rt,{name:"pop",facing:"upright",when:"stop",at:.08,dur:.21,size:x,color:"primary",color2:"core",glow:0,p:{radius:le(.32/dn,.9/dn,U.outCubic),width:$([0,.12*c],[.65,.055*c],[.9,0],[1,0])}}):e.shape(Ve,{name:"pop",facing:"upright",when:"stop",at:.08,dur:.22,size:x,color:"primary",color2:"core",alpha:Ee(.2,U.out),glow:.9,p:{radius:le(.28/dn,.9/dn,U.outCubic),width:le(.13,.025,U.out)}}),e.sprites({name:"pop",when:"stop",at:.08,sprite:"spark",count:h*o,emit:.02,life:[.13,.24],from:{shape:"ring",r:r*.55},depthOffset:w=>(w.r[3]-.5)*M*1.4*w.u,speed:t?[1.2,2.5]:[2.8,5.8],drag:6.5,size:[.05,.082],aspect:[2.2,4],sizeOver:$([0,1],[.55,.85],[.92,0],[1,0]),alphaOver:Ee(.45),color:["core","primary","secondary"],glow:1}),e.sprites({name:"pop",when:"stop",at:.08,sprite:"mote",count:h*.5*o,emit:.02,life:[.14,.25],from:{shape:"disc",r:r*.6},depthOffset:w=>(w.r[3]-.5)*M*1.2*w.u,speed:t?[.6,1.5]:[1.4,3.2],drag:4.8,size:[.052,.088],sizeOver:$([0,1],[.55,.8],[.92,0],[1,0]),alphaOver:Ee(.45),color:["core","primary"],glow:1})}e.sound("rise",{volume:.5}),e.sound("charge",{loop:!0,volume:.65}),e.sound("pop",{when:"stop",at:.08,volume:.72}),t||e.feel({when:"stop",at:.08,shake:.09,zoom:.018})}var Al=Te({id:"charge.gather",kind:"motes",title:"Charge up",category:"charge",use:"A character gathers power into a hand or weapon before a release: place it at the hand or weapon tip and stop it when the charge ends.",find:{en:["charge up","charge","gather power","power up","energy ball","focus energy","charging","build up"],zh:["\u84C4\u529B","\u805A\u80FD","\u5145\u80FD","\u51DD\u805A\u80FD\u91CF","\u84C4\u6C14","\u80FD\u91CF\u7403"]},events:["charge.gather","absorb"],timing:"sustained",duration:Pl,release:yf,attack:.2,extent:2.4,extentMax:4.5,elemental:!0,params:{gatherRadius:{default:2,min:1,max:3.5,about:"Distance in units from which streaks, motes and rings are pulled inward."},streakRate:{default:32,min:0,max:60,about:"Thin energy streaks converging toward the ball per second, 0 for none."},ballSize:{default:.42,min:.2,max:.9,about:"Full radius of the central glowing ball in units once grown."},moteRate:{default:18,min:0,max:45,about:"Glowing motes pulled straight into the ball per second, 0 for none."},rings:{default:3,min:0,max:6,about:"Contracting rings snapping onto the ball per 2 s cycle; 3 is one every 0.66 s, 0 turns them off. Rounded to a whole number."},flicker:{default:1,min:0,max:2.5,about:"Strength of the energy ball's corona shimmer and flicker while held; 0 holds it smooth."},streakLength:{default:1,min:.4,max:2,about:"Length of the converging streaks: 0.4 draws short darts, 2 long razor needles."},popBurst:{default:12,min:0,max:30,about:"Sparks in the small pop burst when stopped; 0 ends with a quiet collapse."}},variants:{plasma:{about:"A volatile magenta-violet plasma charge with long razor streaks, rapid rings and a fiercely flickering core.",colors:["#ff3da5","#7a1cff","#ffe07d"],params:{streakRate:46,streakLength:1.75,flicker:2,rings:4}},solar:{about:"A warm golden sun charge: a large, calm core drawing in a dense field of bright motes and slow rings.",colors:["#ffd53d","#ff7b1a","#fff7cc"],params:{ballSize:.72,gatherRadius:2.8,streakRate:10,moteRate:38,flicker:.35,rings:2}},void:{about:"A dark arcane siphon: deep violet rings and sharp needles pulling swiftly from afar into a compact core.",colors:["#7a4dff","#1a0b3d","#e0d4ff"],params:{ballSize:.3,gatherRadius:3.1,streakRate:48,moteRate:8,rings:5,popBurst:20}},quick:{about:"A tight, snappy weapon charge: small gather field, fast tempo and a brisk pop.",speed:1.4,params:{gatherRadius:1.25,ballSize:.34,streakRate:22,moteRate:10,rings:3,popBurst:16}},overcharge:{about:"A massive unstable build-up: wide gather field, oversized blazing orb, rapid rings and a heavy pop.",params:{gatherRadius:3.2,ballSize:.8,streakRate:54,moteRate:34,rings:6,flicker:2.2,popBurst:28},shake:1.8,pitch:.85}},source:"energy-weapons/hand-gathering-light",build(e){El(e,!1)},reduced(e){El(e,!0)}});var Fl=me({name:"bolt",about:"A jagged lightning channel climbing from the bottom centre of its quad, with forks, crackle, a top-down leader and cooling.",params:{hw:3,hh:3.25,mid:2.15,len:5,width:.11,jag:.34,lean:.3,crackle:22,settle:.3,reach:1,halo:.8,glow:1,forks:2,grow:1,fade:1,cool:0},glsl:`// Straight lines between random values in -1..1, so the channel kinks instead of curving.
float boltKink(float x, float s) {
  float i = floor(x);
  return mix(hash21(vec2(i, s)), hash21(vec2(i + 1.0, s)), x - i) * 2.0 - 1.0;
}
// Sideways offset of a channel at t (0 where it starts, 1 at its far end). Big kinks every 1/6, fine kinks every
// 1/18, pinned to 0 at the start: all its corners sit on multiples of 1/18.
float boltPath(float t, float jag, float lean, float s1, float s2) {
  return min(1.0, t * 18.0) * jag * (boltKink(t * 6.0, s1) + 0.38 * boltKink(t * 18.0, s2)) + lean * t;
}
float boltSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0));
}
// Distance from p to a channel leaving the origin along +y for len units; t is where along it p is.
// x: to the straight pieces around p's height, exact near the line, for the body. y: to the whole outline of its big
// kinks, all six pieces, for the soft glow: a glow reaches further than one band of height, so a distance found in
// a window of bands would jump from band to band and cut the glow into bars.
vec2 boltDist(vec2 p, float len, float jag, float lean, float s1, float s2, out float t) {
  t = clamp(p.y / len, 0.0, 1.0);
  float fine = floor(t * 18.0);
  vec2 d = vec2(1e3);
  vec2 fa = vec2(0.0);
  for (int j = -1; j <= 2; j++) {
    float tf = clamp((fine + float(j)) / 18.0, 0.0, 1.0);
    vec2 fb = vec2(boltPath(tf, jag, lean, s1, s2), tf * len);
    if (j > -1) d.x = min(d.x, boltSeg(p, fa, fb));
    fa = fb;
  }
  vec2 ba = vec2(0.0);
  for (int k = 1; k <= 6; k++) {
    float tb = float(k) / 6.0;
    vec2 bb = vec2(jag * boltKink(tb * 6.0, s1) + lean * tb, tb * len);
    d.y = min(d.y, boltSeg(p, ba, bb));
    ba = bb;
  }
  return d;
}
// Distance from p to a channel's fine path, measured over the fine pieces of the two big pieces nearest p (two
// loops of six, under the cap of eight). The fine path only wanders a little from the big one, so near the channel
// this is the exact distance, and a glow measured by it hugs the channel instead of breaking into bands of height.
float boltFull(vec2 p, float len, float jag, float lean, float s1, float s2) {
  float n1 = 1e3;
  float n2 = 1e3;
  float k1 = 0.0;
  float k2 = 0.0;
  vec2 ba = vec2(0.0);
  for (int k = 0; k < 6; k++) {
    float tb = float(k + 1) / 6.0;
    vec2 bb = vec2(jag * boltKink(tb * 6.0, s1) + lean * tb, tb * len);
    float e = boltSeg(p, ba, bb);
    float kf = float(k);
    if (e < n1) {
      n2 = n1;
      k2 = k1;
      n1 = e;
      k1 = kf;
    } else if (e < n2) {
      n2 = e;
      k2 = kf;
    }
    ba = bb;
  }
  float d = 1e3;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float j = fi < 3.0 ? k1 * 3.0 + fi : k2 * 3.0 + fi - 3.0;
    float ta = j / 18.0;
    float tc = (j + 1.0) / 18.0;
    d = min(d, boltSeg(p, vec2(boltPath(ta, jag, lean, s1, s2), ta * len), vec2(boltPath(tc, jag, lean, s1, s2), tc * len)));
  }
  return d;
}
vec4 shape(vec2 uv) {
  vec2 p = vec2(uv.x * p_hw, uv.y * p_hh + p_mid);
  // Seeds stay small: hash21 multiplies by hundreds, and large floats would lose the fraction it relies on.
  float s1 = 3.0 + SEED * 97.0;
  float s2 = s1 + 17.0 + 5.0 * floor(min(T, p_settle) * p_crackle);
  // Sharpen the theme's edge softness so a line this thin keeps a body.
  const float K = 4.0;
  // Hard-edged themes draw no see-through paint (a pixel theme would dither it, a flat one show it as a pale patch,
  // or as a flat square cut where a channel ends): there whatever fades below thins to nothing at full strength
  // instead, and is left out once it is a sliver.
  float hard = 1.0 - smoothstep(0.1, 0.3, EDGE);
  float gone = mix(0.02, 0.3, hard);
  // The band round the channel in hard-edged themes, as wide as the glow is strong.
  float bandW = p_width * 0.45 * p_glow;

  // The main channel. The leader lights it from the top down; the top end fades into the sky.
  float t = clamp(p.y / p_len, 0.0, 1.0);
  float d = boltFull(p, p_len, p_jag, p_lean, s1, s2);
  float lit = p_reach >= 1.0 ? 1.0 : smoothstep(0.96 - p_reach, 1.01 - p_reach, t);
  float shade = lit * (1.0 - smoothstep(0.88, 1.0, t));
  float thin = mix(1.0, shade, hard);
  float keep = mix(shade, step(gone, shade), hard);
  float w = p_width * mix(1.0, 0.5, t) * thin;
  float body = fill((d - w) * K) * keep;
  float inner = fill((d - w * 0.7) * K) * keep;
  float core = fill((d - w * 0.35) * K) * keep;
  float cut = (1.0 - step(gone, shade)) * 9.0;
  float rim = d - w + cut;
  // The width of the channel nearest, main or fork, for its ink outline.
  float wr = w;
  float bandD = d - w - bandW * thin + cut;
  // The glow reaches p_halo units to the sides, so its top fades over at least 0.6 of that: on a short bolt the
  // channel's own fade (the top 12%) would end the wide glow in a flat horizontal edge. It is measured to the
  // channel's own fine path, all of it, so it is centred on the channel and has no breaks.
  float glowTop = max(0.12, 0.6 * p_halo / max(p_len, 1e-3));
  float glowA = halo(max(d - w, 0.0), p_halo) * lit * (1.0 - smoothstep(1.0 - glowTop, 1.0, t));

  // Forks leave the main channel at staggered heights, angling down and away on alternate sides.
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    // Forks past p_forks are switched off by a 0 or 1 factor, never by leaving the loop early: on Direct3D a loop
    // that is cut short loses its screen-space derivatives, and with them every soft edge drawn inside it.
    float live = fk < p_forks ? 1.0 : 0.0;
    float h0 = hash21(vec2(s1 + 3.0, fk * 7.0 + 1.0));
    float h1 = hash21(vec2(s1 + 11.0, fk * 7.0 + 2.0));
    float tb = 0.3 + 0.17 * fk + 0.12 * h0;
    vec2 root = vec2(boltPath(tb, p_jag, p_lean, s1, s2), tb * p_len);
    float side = mod(fk + floor(SEED * 2.0), 2.0) < 0.5 ? 1.0 : -1.0;
    float ang = side * (0.55 + 0.4 * h1);
    vec2 dir = vec2(sin(ang), -cos(ang));
    vec2 q = p - root;
    vec2 lq = vec2(dot(q, vec2(-dir.y, dir.x)), dot(q, dir));
    float flen = max(p_len * (0.2 + 0.12 * h1) * p_grow, 0.15);
    float tf;
    vec2 ddf = boltDist(lq, flen, p_jag * 0.4, 0.0, s1 + 40.0 + fk, s2 + 40.0 + fk, tf);
    float df = ddf.x;
    float sf = live * smoothstep(0.0, 0.25, p_grow) * p_fade * clamp((p_reach - (1.0 - tb)) * 12.0, 0.0, 1.0)
      * (1.0 - 0.7 * smoothstep(0.7, 1.0, tf));
    float thinf = mix(1.0, sf, hard);
    float keepf = mix(sf, step(gone, sf), hard);
    float wf = p_width * 0.8 * (1.0 - 0.6 * tf) * thinf;
    float cutf = (1.0 - step(gone, sf)) * 9.0;
    body = max(body, fill((df - wf) * K) * keepf);
    inner = max(inner, fill((df - wf * 0.7) * K) * keepf);
    core = max(core, fill((df - wf * 0.35) * K) * keepf);
    float rf = df - wf + cutf;
    wr = rf < rim ? wf : wr;
    rim = min(rim, rf);
    bandD = min(bandD, df - wf - bandW * thinf * (1.0 - 0.6 * tf) + cutf);
    glowA = max(glowA, halo(max(ddf.y - wf, 0.0), p_halo * 0.7) * sf * 0.8);
  }

  // Body: white-hot core, c1 around it and a c2 rim, with the theme's ink outline; cooling turns it to c2.
  float b = max(body, 1e-4);
  vec3 hot = mix(c2, mix(c1, c0, clamp(core / b, 0.0, 1.0)), clamp(inner / b, 0.0, 1.0));
  hot = mix(hot, mix(c2, c1, 0.35), p_cool);
  // The ink outline is held to a share of the nearest channel's width, so a channel thinning away (the cooling end,
  // the top, a fork fading or its tip) never leaves only its outline, as a dark crack.
  hot = inked(hot, rim * max(0.6, 0.08 / max(wr, 1e-3)));
  // Around it: soft light in glowing themes; in hard-edged ones the solid band, which tapers with the channel.
  float soft = EDGE * glowA * p_glow;
  float band = (1.0 - EDGE) * mix(0.45 * p_glow * fill((rim - p_width * 1.1) * K), fill(bandD * K), hard);
  float outA = max(soft, band);
  vec3 outRgb = mix(c2, c1, clamp(glowA * 1.4 - p_cool, 0.0, 1.0));
  float a = body + outA * (1.0 - body);
  vec3 rgb = (hot * body + outRgb * outA * (1.0 - body)) / max(a, 1e-4);
  return vec4(rgb, a);
}`});var Wa=.62,ze=e=>e/Wa;function Tl(e,t){let n=e.p.height,r=Math.sqrt(e.intensity),o=e.intensity,a=.06,s=e.p.width*e.look.chunk*r,i=e.p.jag/.4,l=(e.rand.range(-.5,.5)*i+e.p.lean)*(n/5),c=3+1.4*Math.max(0,e.p.jag-.4)+(.5*Math.max(0,i-1)+Math.abs(e.p.lean))*(n/5)+.26*Math.max(0,n-5),u=n/2+.75,f=n/2-.35,d=t?$([0,0],[ze(.06),1],[ze(.2),.9],[1,0]):$([0,.75],[ze(.055),.75],[ze(.065),1],[ze(.3),1],[1,0]),h=t?$([0,0],[ze(.06),.8],[ze(.3),.5],[1,0]):$([0,.3],[ze(.055),.3],[ze(.065),1],[ze(.14),.9],[ze(.2),.25],[ze(.24),.85],[ze(.36),.35],[1,0]),p=t?s:$([0,s*.5],[ze(.055),s*.5],[ze(.065),s],[ze(.15),s],[ze(.2),s*.6],[ze(.24),s*1.05],[ze(.32),s],[1,s*.6]);e.shape(Fl,{name:"bolt",dur:Wa,pos:[0,f],size:[c,u],color:"core",color2:"primary",color3:"secondary",alpha:d,glow:.9,p:{hw:c,hh:u,mid:f,len:n,jag:e.p.jag+.2*e.look.jitter,lean:l,width:p,crackle:t?0:22,settle:.3,reach:t?1:g=>Math.min(1,(g/ze(a))**1.2),halo:1,glow:h,forks:Math.round(e.p.forks),grow:t?1:$([0,0],[ze(a),1]),fade:$([0,1],[ze(.28),1],[ze(.42),0]),cool:$([0,0],[ze(.25),0],[ze(.5),1])}}),!t&&e.look.backdrop!=="light"&&e.post(xo,{name:"flash",at:a,dur:.09,flash:!0,color:"core",alpha:$([0,.35],[.3,.2],[1,0])}),t||e.shape(kt,{name:"burst",at:a,dur:.14,pos:[0,.05],size:le(.7*r,1.45*r,U.outExpo),rot:e.rand.angle(),color:"primary",color2:e.recoloured("burst")?"primary":"core",alpha:Ee(.4),glow:.9,p:{spikes:8,sharp:2.2,inner:le(.35,.15),jitter:.6}}),e.shape(Ve,{name:"ring",space:"ground",at:a,dur:.3,size:e.p.ring*r,color:"primary",color2:"core",alpha:Ee(.2,U.out),glow:.8,p:{radius:le(.15,.95,U.outCubic),width:le(.18,.02,U.out)}});let m=$([0,.9],[.3,.55],[1,0]),y=e.p.pool*r;e.look.edge>.2?e.shape(Qe,{name:"pool",space:"ground",at:a,dur:.6,size:y,color:"secondary",color2:"primary",alpha:m,glow:1,p:{power:1.5}}):e.shape(vr,{name:"pool",space:"ground",at:a,dur:.5,size:le(y*(.9/1.7),y*(1.2/1.7),U.outCubic),color:"secondary",color2:"primary",alpha:g=>.45*m(g),glow:.6,p:{radius:.8,bloom:0}}),e.sprites({name:"sparks",sprite:"spark",at:a,count:e.p.sparks*o,emit:.02,life:[.18,.45],dir:Math.PI/2,spread:2.9,speed:[3.5,8],drag:3.5,gravity:14,size:[.05,.08],aspect:[3,5],sizeOver:Ee(.3),color:["core","primary","secondary"],glow:1}),t||e.sprites({name:"sparks",sprite:"spark",at:.24,count:e.p.sparks*6/14*o,life:[.15,.3],dir:Math.PI/2,spread:2.6,speed:[2.5,5.5],drag:3.5,gravity:14,size:[.045,.07],aspect:[3,4.5],sizeOver:Ee(.3),color:["core","primary"],glow:1}),e.sprites({name:"afterglow",sprite:"mote",at:a+.03,count:e.p.afterglow*o,emit:.08,life:[.3,.48],from:{shape:"disc",r:.35},dir:Math.PI/2,spread:2,speed:[.5,2],drag:2,size:[.17,.27],sizeOver:$([0,.3],[.2,1],[.75,.85],[1,.3]),color:["core","primary","secondary"],glow:1}),e.light({name:"light",dur:Wa,color:"primary",intensity:g=>3*h(g),radius:7,pos:[0,1]}),e.feel({at:a,shake:.35,hitstop:50}),e.sound("zap"),e.sound("thunder",{at:a})}var zl=Te({id:"lightning.strike",title:"Lightning strike",category:"lightning",use:"A bolt of lightning comes down from the sky and hits a spot: a lightning spell, a storm, a smite. Play it where the bolt lands.",find:{en:["lightning strike","lightning bolt","thunderbolt","thunder","smite","zap","storm strike","electric strike"],zh:["\u96F7\u51FB","\u95EA\u7535","\u843D\u96F7","\u96F7\u7535","\u5929\u96F7"]},events:["strike.lightning","spell.lightning","weather.thunder"],timing:"once",duration:.8,peakAgeSec:.14,extent:3.9,extentMax:6.9,center:[0,1.5],elemental:!0,params:{height:{default:5,min:2.5,max:8,about:"How far above the strike point the bolt starts, in units."},forks:{default:2,min:0,max:3,about:"Short side branches off the main bolt."},width:{default:.13,min:.06,max:.26,about:"Thickness of the bolt in units: 0.06 a thin thread, 0.26 a heavy column."},jag:{default:.4,min:.1,max:1,about:"How jagged the bolt is: how far its kinks swing sideways and its top slants at random. 0.1 is nearly straight."},lean:{default:0,min:-1.5,max:1.5,about:"A set slant: how many units sideways the top of the bolt sits for every 5 units of height; negative leans left."},sparks:{default:14,min:0,max:40,about:"Sparks thrown up where it lands, and a smaller spray on the second stroke; 0 for none."},ring:{default:2.3,min:.8,max:4,about:"Size of the ring that runs out along the ground from the strike point, in units."},pool:{default:1.7,min:.6,max:3.5,about:"Size of the pool of light left on the ground, in units."},afterglow:{default:7,min:0,max:20,about:"Glowing motes left hanging over the strike point; 0 for none."}},variants:{fire:{about:"A bolt of fire: orange-red lightning with an ember-coloured pool.",colors:["#ff6a1a","#c8261a","#ffd36b"]},holy:{about:"A divine smite: a thick, nearly straight golden column with a wide ring and pool.",colors:["#ffc83a","#fff0a8","#ffffff"],params:{width:.22,jag:.12,forks:0,ring:3.4,pool:2.6}},wild:{about:"A violent storm bolt: very jagged, every fork, slanting, with a big spray of sparks.",params:{jag:.85,forks:3,lean:.8,sparks:30,afterglow:14}},distant:{about:"A strike far away: small and faint, with no screen flash, shake or hitstop and quieter thunder.",scale:.55,opacity:.8,flash:0,shake:0,hitstop:0,volume:.45,params:{sparks:6,afterglow:3}}},build(e){Tl(e,!1)},reduced(e){Tl(e,!0)}});var xm=me({name:"fireball",about:"An expanding detonation. Ramp age from 0 to 1; give c2 a smoke colour and c0 the hottest light.",params:{age:.25,turbulence:.85},glsl:`vec4 shape(vec2 uv) {
  float a = clamp(p_age, 0.0, 1.0);
  float scale = 0.22 + 0.56 * (1.0 - pow(1.0 - a, 4.0));
  vec2 q = uv / scale;
  float r = length(q);
  vec2 flow = q * (2.7 - a) + vec2(SEED * 38.0, -a * 1.4);
  vec2 warp = vec2(fbm(flow), fbm(flow + 8.7)) - 0.47;
  vec2 cloud = flow + warp * p_turbulence * 2.1;
  float n = fbm(cloud * 1.65 + a);
  float folds = abs(n - 0.51) * 2.0;
  float rough = (warp.x + warp.y + 0.65 * (n - 0.47)) * p_turbulence;
  float coal = fbm(2.1 * cloud + warp + 5.4);
  float d = r - 0.9 - 0.58 * rough - 0.15 * (coal - 0.47);
  float holes = smoothstep(0.42, 1.0, a) - n - 0.31 + 0.24 * r;
  d = max(d, holes);
  float heat = 1.59 - 1.36 * a - r * 0.92 + rough * 0.37 - folds * 0.89 + (coal - 0.47) * 1.18;
  float s = 0.035 + EDGE * 0.19;
  vec3 rgb = mix(c2 * (0.55 + n), c1, smoothstep(0.27 - s, 0.27 + s, heat));
  rgb = mix(rgb, c0 * 1.26 + c1 * 0.18, smoothstep(0.8 - s, 0.8 + s, heat));
  return vec4(inked(rgb, d), fillw(d, 0.55));
}`}),vm=me({name:"matter-flame",about:"A looping upright flame with a hot foot. Animate sway for gusts and width as the fuel dies down.",params:{width:.48,sway:1,speed:1},glsl:`vec4 shape(vec2 uv) {
  float h = (uv.y + 0.88) * 0.55;
  float cycle = T * p_speed + SEED;
  float t = fract(cycle);
  float b = fract(cycle + 0.5);
  float phase = cycle * 6.2831853;
  float x = uv.x - p_sway * h * (0.21 * sin(phase - 7.0 * h) + 0.09 * sin(2.0 * phase - 11.0 * h));
  vec2 q = vec2(x * 5.3 + 24.0 * SEED, h * 3.0);
  float n = mix(fbm(q - vec2(0.0, 3.3 * t)), fbm(q + vec2(9.1, -3.3 * b)), abs(2.0 * t - 1.0));
  float body = p_width * sqrt(max(0.0, 1.0 - h)) * smoothstep(-0.06, 0.19, h);
  float d = abs(x) - body * (1.04 - 0.74 * h) + (n - 0.47) * (0.4 + h);
  d = max(d, max(-h + 0.49 * x * x, h - 0.86 + (n - 0.47) * 0.53 + 0.52 * abs(x)));
  float heat = -d + 0.2 - h * 0.54 + (0.47 - n) * 0.22;
  float s = 0.03 + 0.16 * EDGE;
  vec3 rgb = mix(c2, c1, smoothstep(-s, s, heat));
  rgb = mix(rgb, c0 * 1.3 + c1 * 0.24, smoothstep(0.29 - s, 0.29 + s, heat));
  return vec4(inked(rgb, d), max(fillw(d, 0.46), EDGE * 0.4 * halo(d, 0.12)));
}`}),wm=me({name:"billow",about:"A rolling smoke bank. Sweep light toward the flash, then raise age from 0 to 1 to tear the cloud apart.",params:{age:.18,light:2.3,relief:1},glsl:`float bank(vec2 q) {
  vec2 p = q * 2.6 + vec2(23.0 * SEED, -p_age * 1.1);
  return 0.62 * fbm(p) + 0.38 * vnoise(rot2(0.8) * p + 7.1);
}
vec4 shape(vec2 uv) {
  float a = clamp(p_age, 0.0, 1.0);
  vec2 q = uv * (1.22 - 0.22 * a);
  vec2 l = vec2(cos(p_light), sin(p_light));
  float n = bank(q);
  float h = 0.52 - dot(q, q) + (n - 0.47) * 1.25;
  float d = max(-h, smoothstep(0.34, 1.0, a) * 0.86 - n - h * 0.24);
  float slope = (n - bank(q + l * 0.065)) * 3.7;
  float shade = max(0.0, bank(q + l * 0.21) - n - dot(q, l) * 0.12) * 1.6;
  float light = clamp(0.53 + dot(q, l) * 0.54 + (slope - shade) * p_relief * 0.68, 0.0, 1.0);
  float s = 0.055 + EDGE * 0.29;
  vec3 rgb = mix(c2, mix(c1, c0, 0.22), smoothstep(0.29 - s, 0.29 + s, light));
  rgb = mix(rgb, c0, smoothstep(0.77 - s, 0.77 + s, light));
  return vec4(inked(rgb, d), fillw(d, 0.95));
}`}),km=me({name:"shockfront",about:"A pressure wave with a split inner reflection. Grow radius from 0.1 to 0.9 while raising breakup to 1.",params:{radius:.65,width:.035,breakup:.24},glsl:`vec4 shape(vec2 uv) {
  float r = length(uv);
  vec2 ray = uv / max(0.001, r);
  float n = fbm(ray * 4.5 + vec2(SEED * 17.0, -p_radius));
  float w = max(p_width, 0.55 * PIXEL);
  float d = r - p_radius + (n - 0.47) * (0.025 + 0.13 * p_breakup);
  float crest = stroke(d, w);
  float trough = stroke(d + w * 1.8, 1.55 * w);
  float echo = stroke(d + w * (2.9 + n * 1.7), 0.79 * w) * smoothstep(0.18, 0.45, n) * smoothstep(3.0 * w, 9.0 * w, p_radius);
  float keep = smoothstep(-0.12, 0.09, n - 0.64 * p_breakup);
  vec3 rgb = mix(c2, c1, max(crest, echo));
  rgb = mix(rgb, c0, stroke(d - 0.24 * w, w * 0.56));
  float alpha = max(max(crest, 0.65 * trough), max(echo, EDGE * 0.42 * halo(abs(d), w * 4.2)));
  return vec4(inked(rgb, (d - w) * 3.0), keep * alpha);
}`}),Sm=me({name:"core",about:"A charged nucleus with twisting filaments. Pulse radius and flare corona on release.",params:{radius:.48,corona:.8,speed:1},glsl:`vec4 shape(vec2 uv) {
  float t = T * p_speed;
  vec2 q = uv / max(0.01, p_radius);
  float r = length(q);
  vec2 spin = rot2(t + 0.9 * r) * q;
  float gas = fbm(spin * 2.4 + vec2(SEED * 35.0, t));
  float vein = fbm(spin * 3.0 - vec2(t, gas * 2.4));
  float wire = stroke(vein - 0.47, max(0.067, fwidth(vein) * 0.83));
  float d = r - 0.94 - (gas - 0.47) * 0.31;
  float reach = max(0.01, p_corona * (0.12 + gas * 1.07));
  float shell = fillw(d - reach, 0.65);
  float hot = max(wire, 1.0 - smoothstep(0.26, 0.84, r + gas * 0.17));
  vec3 rgb = mix(c2, c1, max(fill(d) * (0.3 + 0.7 * vein), halo(abs(d), reach)));
  rgb = mix(rgb, c0 * 1.48 + c1 * 0.33, max(stroke(d, 0.069), hot * fillw(d, 0.5)));
  float alpha = max(fillw(d, 0.33), mix(shell, halo(d, reach), EDGE));
  return vec4(inked(rgb, d - reach), alpha);
}`}),Rm=me({name:"flow",about:"Streaming bands for beams or auras. Stretch along x and raise erosion from 0 to 1 to dissolve the current.",params:{width:.58,speed:1,erosion:.18},glsl:`vec4 shape(vec2 uv) {
  float t = T * p_speed;
  vec2 q = vec2(uv.x - t * 1.8, uv.y / max(0.01, p_width));
  float bend = fbm(q * vec2(1.5, 1.2) + SEED * 53.0) - 0.47;
  float y = q.y + bend * 0.64;
  float n = fbm(vec2(q.x * 2.4 - t, y * 7.0 + SEED * 31.0));
  float band = abs(sin(y * 10.0 + n * 3.6));
  float power = 0.85 - 0.55 * abs(y) - band * 0.26 + (n - 0.47) * 0.86;
  float taper = smoothstep(0.5 + 0.21 * n, 1.0, abs(uv.x)) * (1.08 + 0.25 * abs(y));
  float d = max(abs(uv.x) - 0.99, max(abs(y) - 1.05, p_erosion + taper - power));
  float s = 0.03 + EDGE * 0.16;
  vec3 rgb = mix(c2, c1, smoothstep(0.4 - s, 0.4 + s, power));
  rgb = mix(rgb, c0, smoothstep(0.66 - s, 0.66 + s, power));
  return vec4(inked(rgb, d * 1.7), fillw(d, 0.48));
}`}),Ll=me({name:"splash",about:"An upright splash crown. Ramp age from 0 to 1 for the rise, separation into beads and fall.",params:{age:.34,lift:1,spread:1},glsl:`vec4 shape(vec2 uv) {
  float a = clamp(p_age, 0.0, 1.0);
  float y = uv.y + 0.72;
  float fan = max(0.02, p_spread * (0.24 + a * 0.55));
  float x = uv.x / (fan + 0.18 * max(y, 0.0));
  float cell = x * 3.25 + 0.5 + 0.29 * sin(x * 5.1 + y * 2.4 + SEED * 7.0);
  float id = floor(cell);
  float n = hash21(vec2(id, SEED));
  float u = fract(cell) - 0.38 - 0.24 * n;
  float arc = 4.0 * a * (1.0 - a) * p_lift;
  float tip = (0.58 + n * 0.64 + abs(id) * 0.09) * arc;
  float drop = smoothstep(0.26, 0.82, a);
  float crest = tip * (1.0 - drop) * (1.0 - smoothstep(0.0, 0.37, abs(u)));
  float basin = (0.41 + 0.46 * x * x) * arc * (1.0 - drop);
  float top = basin + 0.39 * crest;
  float d = max(max(abs(x) - 1.0, y - top), -y - 0.07 + 0.11 * x * x) + 0.11 * drop;
  float bead = length(vec2(u * 0.23, y - tip)) - (0.032 + n * 0.042);
  bead = max(bead, abs(id) - 3.1);
  float shine = max(stroke(y - top + 0.08, 0.09), halo(length(vec2(u * 0.23 + 0.015, y - tip - 0.02)), 0.055));
  vec3 rgb = mix(c2, c1, clamp(0.32 + y * 0.55 + 0.26 * cos(cell * 6.2831853), 0.0, 1.0));
  d = min(d, bead);
  return vec4(inked(mix(rgb, c0, shine), d * 1.9), fillw(d, 0.23));
}`}),Mm=me({name:"scorch",about:"A charred impact scar with glowing fissures. Lower heat from 1 to 0 and fade the layer later.",params:{radius:.86,heat:.7,cracks:13},glsl:`vec4 shape(vec2 uv) {
  vec2 q = uv / max(0.01, p_radius);
  float r = length(q);
  float n = fbm(q * 7.0 + SEED * 24.0);
  float grain = vnoise(q * 47.0 + SEED);
  float count = max(1.0, floor(p_cracks + 0.5));
  float turn = atan(q.y, q.x + 0.00001) / 6.2831853 + SEED;
  float cell = turn * count + (n - 0.47) * 0.62;
  float h = hash21(vec2(mod(floor(cell), count), SEED));
  float dist = (fract(cell) - 0.28 - h * 0.44) * r * 6.2831853 / count;
  float line = abs(dist) - max(0.63 * PIXEL, 0.044 - r * 0.023);
  float crack = max(line, r - 0.58 - h * 0.45);
  float pit = r - 0.58 + (n - 0.47) * 0.63 + (grain - 0.5) * 0.12;
  float d = min(pit, crack);
  float fire = p_heat * max(halo(abs(dist), 0.075), halo(abs(pit + 0.08), 0.17)) * (0.46 + grain) * smoothstep(0.1, 0.44, r);
  vec3 rgb = mix(c2 * (0.37 + n + 0.28 * grain), c1, smoothstep(0.04, 0.58, fire));
  rgb = mix(rgb, c0, smoothstep(0.64, 1.25, fire));
  return vec4(inked(rgb, 3.0 * d), max(fillw(d, 0.19), EDGE * 0.48 * halo(pit, 0.25)));
}`});var xf=1.7,Xe=.11,Ol=Te({id:"lightning.forked-sea-strike",title:"Forked sea strike",category:"lightning",use:"Place on the sea surface where a branching lightning bolt comes down to raise a water plume, thrown droplets and spreading foam rings.",find:{en:["branching lightning splash at sea","forked lightning strikes the sea","bolt hitting ocean water","sea strike plume and foam rings","lightning splash on water"],zh:["\u6D77\u4E0A\u5206\u53C9\u95EA\u7535","\u95EA\u7535\u51FB\u4E2D\u6D77\u9762","\u5206\u53C9\u96F7\u7535\u5165\u6D77","\u6D77\u6C34\u6E85\u8D77\u95EA\u7535","\u6D77\u9762\u96F7\u51FB\u6C34\u82B1"]},events:["strike.lightning"],timing:"once",duration:xf,center:[0,2],extent:3,extentMax:3.6,kind:"branch",objects:[],elemental:!0,params:{height:{default:4,min:2.8,max:5,about:"Height of the descending bolt above the sea surface."},thickness:{default:.15,min:.09,max:.24,about:"Thickness of the main lightning channel and its forks."},forks:{default:3,min:1,max:4,about:"Number of branches that split off the main channel."},jag:{default:.3,min:.14,max:.46,about:"Sideways and depth kink of each bend in the bolt."},plume:{default:1.9,min:1.2,max:2.8,about:"Height of the water plume and the throw of its droplets."},spray:{default:48,min:22,max:90,about:"Number of droplets and puffs thrown up from the contact point."},reach:{default:2.2,min:1.4,max:3,about:"Outer radius of the foam rings spreading over the sea."},foam:{default:.16,min:.09,max:.25,about:"Thickness of the foam ring rims as a share of their radius."}},variants:{nightSquall:{about:"A cold blue-white strike with more forks and broad slow foam for a dark storm sea.",colors:["#7fa8ff","#2b46c8","#cfe6ff","#ffffff"],params:{height:4.5,thickness:.1,forks:4,jag:.36,reach:2.8,foam:.13,plume:2.1,spray:56}},closeSnap:{about:"A low thick bolt snapping close to the water with a small tight splash.",colors:["#ffcf6b","#d96b2b","#fff1c9","#ffffff"],params:{height:2.9,thickness:.19,forks:2,jag:.15,plume:1.25,spray:26,reach:1.5,foam:.22}},foamBloom:{about:"A tall spout and a broad heavy foam bloom with a dense spray for an open-sea strike.",colors:["#5ff0e0","#1a6f9e","#d8fff8","#ffffff"],params:{height:4.6,thickness:.14,forks:3,jag:.32,plume:2.75,spray:86,reach:3,foam:.25}}},build(e){let{height:t,thickness:n,forks:r,jag:o,plume:a,spray:s,reach:i,foam:l}=e.p,c=Math.sqrt(e.intensity),u=e.look.edge>.2,f=t*c,d=a*c,h=e.rand.angle(),p=10,m=e.rand.range(-.13,.13)*f,y=e.rand.range(-.24,.24)*f,g=[];for(let _=0;_<=p;_+=1){let Y=_/p;if(_===0)g.push([m,f,y]);else if(_===p)g.push([0,0,0]);else{let I=Math.sin(Math.PI*Y),ae=_%2===0?1:-1,J=ae*e.rand.range(.55,1.1)+e.rand.range(-.25,.25),X=-ae*e.rand.range(.45,1)+e.rand.range(-.25,.25);g.push([m*(1-Y)+o*c*1.5*I*J,f*(1-Y)+f*e.rand.range(-.02,.02),y*(1-Y)+o*c*1.6*I*X])}}let v=(_,Y)=>{let I=Math.max(0,Math.min(1,Y))*(_.length-1),ae=Math.min(_.length-2,Math.floor(I)),J=_[ae],X=_[ae+1],oe=I-ae;return[J[0]+(X[0]-J[0])*oe,J[1]+(X[1]-J[1])*oe,J[2]+(X[2]-J[2])*oe]},k=.86,z=$([0,.05],[.14,1],[.28,.78],[.4,1],[.52,.72],[.64,.9],[.78,.45],[.9,.18],[1,0]),M=_=>Math.min(1,_*k/Xe),x=_=>Math.max(0,n*c*z(_)*(1+.4*e.look.solid)),w=_=>v(g,_);u&&e.ribbon({name:"bolt",dur:k,segments:p,head:M,tail:0,path:w,width:_=>x(_)*6.5,taper:_=>.55+.45*_,color:["secondary","primary"],alpha:_=>.4*z(_),glow:1}),e.ribbon({name:"bolt",dur:k,segments:p,head:M,tail:0,path:w,width:_=>x(_)*2.5,taper:_=>.62+.38*_,color:["secondary","secondary","primary","accent"],glow:.65}),e.ribbon({name:"bolt",dur:k,segments:p,head:M,tail:0,path:w,width:_=>x(_)*.7,taper:_=>.7+.3*_,color:["accent","core","core"],glow:1});let S=[2,4,6,7],R=Math.max(1,Math.min(4,Math.round(r)));for(let _=0;_<R;_+=1){let Y=S[_],I=g[Y],ae=_%2===0?1:-1,J=_<2?-1:1,X=e.rand.range(.34,.52)*f*.82,oe=Math.min(I[1]*.72,f*e.rand.range(.16,.32)),he=Math.max(.08*f,I[1]-oe),ge=[[I[0],I[1],I[2]]],G=5;for(let ee=1;ee<G;ee+=1){let Re=ee/G,Be=Math.sin(Math.PI*Re);ge.push([I[0]+ae*X*Re+o*c*.55*Be*e.rand.range(-1,1),I[1]+(he-I[1])*Re+o*c*.32*Be*e.rand.range(-.6,.6),I[2]+J*X*.72*Re+o*c*.55*Be*e.rand.range(-1,1)])}ge.push([I[0]+ae*X,he,I[2]+J*X*.72]);let j=Y/p*Xe,K=Math.max(.34,k-j),be=$([0,.08],[.2,1],[.42,.75],[.56,.95],[.72,.6],[.88,.2],[1,0]);e.ribbon({name:"forks",at:j,dur:K,segments:G,tail:0,head:ee=>Math.min(1,ee*K/.07),path:ee=>v(ge,ee),width:ee=>Math.max(0,n*c*1.15*be(ee)*(1+.4*e.look.solid)),taper:ee=>(1-ee)*(1-.35*ee),color:["core","accent","primary","secondary"],glow:.7})}let L=(.8+.2*a)*c;e.shape(kt,{name:"flash",at:Xe-.012,dur:.36,pos:[0,.12*c],size:_=>L*Ee(.16)(_),rot:h,color:"accent",color2:"core",glow:.85,p:{spikes:9,sharp:2.3,inner:.24,jitter:.46}}),e.shape(Qe,{name:"flash",space:"ground",at:Xe-.01,dur:.55,pos:[0,0],size:[1.85*c,.74*c],color:"secondary",color2:"primary",glow:.85,alpha:$([0,0],[.1,1],[.36,.52],[1,0])}),e.light({name:"flash",at:Xe,dur:.42,color:"primary",intensity:$([0,0],[.1,1.9],[.45,.6],[1,0]),radius:4.4*c});let W=Math.max(.03,l);e.shape(Ve,{name:"foam",space:"ground",at:Xe,dur:1.12,size:[i*c*1.04,i*c*.44],color:"primary",color2:"secondary",glow:.45,alpha:Ee(.22),p:{radius:le(.1,.94,U.outCubic),width:le(W,.018,U.out)}}),e.shape(Ve,{name:"foam",space:"ground",at:Xe+.14,dur:.98,size:[i*c*.72,i*c*.31],color:"accent",color2:"core",glow:.5,alpha:Ee(.2),p:{radius:le(.08,.92,U.outCubic),width:le(W*1.2,.022,U.out)}});let F=.66*d+.42,D=$([0,0],[.1,1],[.3,.92],[.56,.56],[.8,.24],[1,0]),B=$([0,0],[.3,0],[.55,.3],[.78,.7],[1,1]),N={kind:"lathe",profile:[[.06,0],[.3,.14],[.34,.36],[.2,.66],[0,1]],segments:12};e.mesh({name:"plume",geometry:N,at:Xe,dur:.95,size:_=>d*.95*D(_),count:1,variation:.08,pos:[0,0,0],color:"primary",color2:"secondary",color3:"accent",rim:.9,emissive:.22,erode:B,fallback:{shape:Ll,spec:{name:"plume",at:Xe,dur:.82,pos:[0,F*.63],size:F,color:"core",color2:"secondary",color3:"primary",glow:u?.16:.08,alpha:Ee(.72),p:{age:le(0,1),lift:1,spread:1}}}});let V=$([0,0],[.12,1],[.34,.9],[.6,.55],[.84,.2],[1,0]),Z=$([0,0],[.32,0],[.58,.28],[.82,.72],[1,1]);e.mesh({name:"plume",geometry:N,at:Xe+.01,dur:.86,count:7,variation:.3,pos:[0,0,0],radius:_=>(.16+.34*U.outCubic(_))*d*.62,size:_=>d*.62*V(_),color:"primary",color2:"secondary",color3:"accent",rim:.9,emissive:.2,erode:Z,fallback:"none"});let A=8.5;e.field({name:"spray",sprite:"drop",at:Xe+.01,emit:.12,count:Math.max(6,Math.round(s*e.intensity)),life:[.4,.68],from3d:{shape:"sphere",at:[0,.25*d,0],r:.22*d},from:{shape:"disc",at:[0,.25*d],r:.3*d},dir:Math.PI/2,spread:1.2,tilt:.35,speed:[Math.sqrt(2*A*d*.72),Math.sqrt(2*A*d*1.28)],gravity:A,gravityZ:0,drag:.8,dragZ:.8,size:[.06*c,.12*c],aspect:[1.7,3],rot:"velocity",sizeOver:$([0,.3],[.14,1],[.7,.75],[1,0]),alphaOver:$([0,.2],[.08,1],[.68,.9],[1,0]),color:["core","primary","accent"],glow:.28}),e.field({name:"spray",sprite:"puff",at:Xe+.05,emit:.3,count:Math.max(3,Math.round(s*.32*e.intensity)),life:[.42,.72],from3d:{shape:"sphere",at:[0,.52*d,0],r:.36*d},from:{shape:"disc",at:[0,.55*d],r:.4*d},dir:Math.PI/2,spread:1.5,tilt:.5,speed:[.18*c,.62*c],gravity:-.55,gravityZ:0,drag:1.3,dragZ:1.3,size:[.11*d,.24*d],sizeOver:$([0,0],[.22,1],[.62,.95],[1,0]),alphaOver:$([0,.2],[.16,.8],[.6,.45],[1,0]),color:["core","primary","secondary"],glow:u?.12:.05}),e.feel({at:Xe,shake:.26}),e.sound("zap",{at:0,pitch:.9,volume:.78}),e.sound("thunder",{at:Xe,pitch:.82,volume:.95}),e.sound("splash",{at:Xe+.03,pitch:1.02,volume:.8}),e.signal("contact",Xe)}});var vf=`
float splashSmin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-4), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
`,_l=me({name:"splash-crown-2",about:"A flared crown of water sheets with scalloped upper cusps that jump up around an impact, tear open at the rim, and collapse back cleanly without alpha ghosts.",params:{height:.82,spread:.92,spikes:7,tear:.25,bloom:1},glsl:`vec4 shape(vec2 uv) {
  // Remap uv.y from [-0.84, 0.84] to h in [0, 1] so borders stay completely clear on all four sides.
  float hRaw = (uv.y + 0.84) / 1.68;
  float h = clamp(hRaw, 0.0, 1.0);
  float ax = abs(uv.x);
  float hasH = step(0.025, p_height) * step(-0.04, hRaw) * step(hRaw, 1.02);

  // Flared tulip/cup silhouette: wider at the top rim than at the water surface.
  float halfW = (0.3 + 0.44 * pow(h, 0.72)) * p_spread;
  float u = clamp(uv.x / max(halfW, 0.04), -1.0, 1.0);
  float nSpikes = clamp(floor(p_spikes + 0.5), 4.0, 11.0);

  // Outer wings lift higher like a real splash crown; scalloped cusps rise along the upper rim.
  float cup = 0.68 + 0.32 * u * u;
  float waveArg = u * (nSpikes - 1.0) * 3.14159265;
  float cusp = pow(0.5 + 0.5 * cos(waveArg), 1.6);
  float jitter = 0.88 + 0.24 * hash21(vec2(floor((u + 1.0) * nSpikes * 0.5), floor(PLAY * 73.0) + 2.1));
  float rimH = p_height * clamp(cup * 0.62 + 0.38 * cusp * jitter, 0.0, 0.98);

  // Outer crown distance: bounded by flared side walls, scalloped top rim, and smoothly curved elliptical water base.
  float dSide = ax - halfW;
  float dTop = hRaw - rimH;
  float baseCurve = 0.09 * u * u - 0.06;
  float dBot = baseCurve - hRaw;
  float dOuter = max(max(dSide, dTop), dBot);

  // Hollow inner cup shadow so it reads as a 3D ring of thin sheets.
  float innerH = p_height * (0.28 + 0.22 * (1.0 - u * u)) * (1.0 - 0.35 * p_tear);
  float dInner = max(ax - halfW * 0.64, innerH - hRaw);

  // Sheet breakup holes: upper sheets tear into lacy strands as p_tear rises.
  float n = vnoise(vec2(u * nSpikes * 1.15 + PLAY * 5.0, h * 4.2 - U * 2.2));
  float upperZone = smoothstep(0.22, 0.8, h / max(rimH, 0.08));
  float holeCut = (p_tear * 0.78 - n) * upperZone;
  float dCrown = max(dOuter, holeCut * 0.26);

  // Beaded droplets detaching just above the cusp tips as the rim breaks.
  float cuspPeak = pow(0.5 + 0.5 * cos(waveArg), 7.0);
  float beadY = rimH + 0.05 + 0.1 * p_tear;
  float beadR = 0.046 * (1.0 - 0.7 * p_tear) * step(0.14, p_tear);
  float dBead = length(vec2((1.0 - cuspPeak) * 0.18, hRaw - beadY)) - beadR;
  dBead = mix(1.0, dBead, step(ax, halfW * 1.06) * step(0.12, p_height) * step(0.006, beadR));
  float dFinal = min(dCrown, dBead);

  float bodyA = fillw(dFinal, 0.24) * hasH;
  float quadFade = (1.0 - smoothstep(0.78, 0.96, ax)) * (1.0 - smoothstep(0.84, 0.97, abs(uv.y)));
  float glowA = EDGE * p_bloom * 0.48 * halo(max(dFinal, 0.0), 0.16) * hasH * quadFade;

  // Vertical sheet flutes + deep secondary shadow in lower cup/inner wall + crisp white-foam crest along top cusps.
  float flute = 0.5 + 0.5 * cos(waveArg);
  float isInner = (1.0 - smoothstep(-0.06, 0.06, dInner));
  float rimFoam = (1.0 - smoothstep(0.0, 0.18, abs(hRaw - rimH))) + (1.0 - smoothstep(-0.02, 0.02, dBead));
  float shade = clamp(0.28 + 0.46 * (h / max(rimH, 0.08)) + 0.26 * flute - 0.34 * isInner, 0.0, 1.0);
  vec3 waterRgb = mix(c2, c0, shade);
  vec3 colRgb = mix(waterRgb, c1, clamp(rimFoam * 0.88 + 0.2 * flute * upperZone, 0.0, 1.0));

  // Only ink the thicker lower skirt in flat themes so delicate upper crown spikes stay bright frothy water.
  float inkAmt = (1.0 - smoothstep(0.16, 0.58, h / max(rimH, 0.1))) * step(0.0, dBead);
  vec3 litRgb = mix(colRgb, inked(colRgb, dFinal), inkAmt * (1.0 - rimFoam * 0.8));

  float a = max(bodyA, glowA);
  vec3 finalRgb = mix(c0, litRgb, clamp(bodyA / max(a, 1e-4), 0.0, 1.0));
  return vec4(finalRgb, clamp(a, 0.0, 1.0));
}`}),Cl=me({name:"splash-column",about:"A central rebound column of water that shoots upward after the crown opens, forms a beaded droplet apex, and falls cleanly back into the surface.",params:{rise:.78,width:.28,sway:0,pinch:.5,bloom:1},glsl:`${vf}
vec4 shape(vec2 uv) {
  float hRaw = (uv.y + 0.84) / 1.68;
  float h = clamp(hRaw, 0.0, 1.0);
  float hasR = step(0.035, p_rise) * step(-0.02, hRaw) * step(hRaw, 1.02);

  // Gentle sideways sway toward the top so the rebound feels liquid and organic.
  float tH = clamp(h / max(p_rise, 0.05), 0.0, 1.0);
  float cx = p_sway * tH * tH * 0.12;
  float dx = uv.x - cx;
  float ax = abs(dx);

  // Tapered liquid shaft with curved elliptical water base and a neck pinch just beneath the apex bead.
  float baseFlare = 1.0 + 0.88 * exp(-h * 10.0);
  float neckPinch = 1.0 - p_pinch * 0.44 * exp(-pow(abs((tH - 0.74) * 5.0), 2.0));
  float shaftW = p_width * 0.58 * baseFlare * (1.0 - 0.3 * tH) * neckPinch;
  float baseArc = 0.055 * pow(abs(clamp(dx / max(p_width * 1.05, 0.05), -1.0, 1.0)), 2.0) - 0.035;
  float dShaft = max(max(ax - shaftW, hRaw - p_rise * 0.9), baseArc - hRaw);

  // Bulbous droplet bead at the top of the rebound spout.
  float headR = p_width * 0.68 * smoothstep(0.05, 0.28, p_rise);
  vec2 headPos = vec2(p_sway * 0.11, max(headR * 0.5, p_rise - headR * 0.62));
  vec2 hp = vec2(uv.x - headPos.x, (hRaw - headPos.y) * 1.12);
  float dHead = length(hp) - headR;

  float d = splashSmin(dShaft, dHead, 0.06 * p_width / 0.28);

  float bodyA = fillw(d, 0.22) * hasR;
  float quadFade = (1.0 - smoothstep(0.76, 0.96, abs(uv.x))) * (1.0 - smoothstep(0.84, 0.97, abs(uv.y)));
  float glowA = EDGE * p_bloom * 0.48 * halo(max(d, 0.0), 0.16) * hasR * quadFade;

  // Glossy liquid shading: deeper c2 shadow on right & base, vivid c0 body, bright c1 specular highlight along left & bead.
  float sideShade = clamp(0.55 - 0.58 * (dx / max(shaftW + 0.05, 0.05)), 0.0, 1.0);
  float spec = (1.0 - smoothstep(0.0, 0.045, abs(dx + shaftW * 0.34))) * smoothstep(0.08, 0.85, tH);
  float topGlint = smoothstep(headR * 0.9, 0.0, length(hp - vec2(-headR * 0.25, headR * 0.22)));
  vec3 waterRgb = mix(c2, c0, clamp(0.24 + 0.76 * sideShade * (0.45 + 0.55 * tH), 0.0, 1.0));
  vec3 colRgb = mix(waterRgb, c1, clamp(0.74 * spec + 0.88 * topGlint, 0.0, 1.0));

  float a = max(bodyA, glowA);
  // Subtle ink only on the lower shaft so the liquid tip never gets a heavy black cap.
  vec3 litRgb = mix(colRgb, inked(colRgb, d), 0.55 * (1.0 - smoothstep(0.2, 0.85, tH)));
  vec3 finalRgb = mix(c0, litRgb, clamp(bodyA / max(a, 1e-4), 0.0, 1.0));
  return vec4(finalRgb, clamp(a, 0.0, 1.0));
}`}),Ba=me({name:"splash-ripple",about:"An expanding water surface ripple ring with a bright crest and a soft inner wave shade that thins cleanly to zero with no hairline stippling.",params:{radius:.6,width:.045,wobble:.012,bloom:1},glsl:`vec4 shape(vec2 uv) {
  float r = length(uv);
  float safeX = (abs(uv.x) < 1e-5 && abs(uv.y) < 1e-5) ? 1.0 : uv.x;
  float ang = atan(uv.y, safeX);
  float wave = p_wobble * p_radius * (0.6 * sin(ang * 5.0 + PLAY * 6.2831853) + 0.4 * cos(ang * 3.0 - PLAY * 4.1));
  float rWave = p_radius + wave;

  float w = p_width;
  // Clean cutoff before sub-pixel widths so flat themes never break into dotted hairlines.
  float hasW = step(0.011, w);
  float d = abs(r - rWave);

  float aWave = stroke(d, w) * hasW;
  float aRidge = stroke(r - (rWave + w * 0.25), w * 0.34) * hasW;
  float dTrough = abs(r - (rWave - w * 1.35));
  float aTrough = stroke(dTrough, w * 0.65) * hasW;

  float quadFade = 1.0 - smoothstep(0.86, 0.98, r);
  float gWave = EDGE * p_bloom * 0.45 * halo(d, w * 3.0 + 0.03) * hasW * quadFade;
  float gTrough = EDGE * p_bloom * 0.4 * halo(dTrough, w * 2.6 + 0.025) * hasW * quadFade;
  float glowA = max(gWave, gTrough);
  vec3 glowRgb = mix(c2, c0, clamp(gWave / max(gWave + gTrough, 1e-4), 0.0, 1.0));

  float lineA = max(aWave, aTrough);
  vec3 bodyRgb = mix(c2, c0, clamp(aWave / max(lineA, 1e-4), 0.0, 1.0));
  vec3 lineRgb = mix(bodyRgb, c1, clamp(aRidge * 0.72, 0.0, 1.0));
  float a = max(lineA, glowA);
  vec3 finalRgb = mix(glowRgb, lineRgb, clamp(lineA / max(a, 1e-4), 0.0, 1.0));
  return vec4(finalRgb, clamp(a, 0.0, 1.0));
}`}),Il=me({name:"splash-plops",about:"Up to eight staggered tiny expanding water rings on the surface where arcing droplets land, coloured cleanly without ink outlines.",params:{count:6,ringRadius:.55,plopSize:.1,width:.015,bloom:1},glsl:`vec4 shape(vec2 uv) {
  float N = clamp(floor(p_count + 0.5), 2.0, 8.0);
  float seedF = floor(PLAY * 83.0) + 1.9;
  float bestA = 0.0;
  float bestHot = 0.0;
  float bestGlow = 0.0;

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float used = step(fi, N - 0.5);
    // Stagger each droplet landing smoothly across U in [0, 1].
    float t0 = (fi / N) * 0.58;
    float localU = (U - t0) / 0.42;
    float live = used * step(0.0, localU) * step(localU, 1.0);
    float u = clamp(localU, 0.0, 1.0);

    float hA = hash21(vec2(fi + 1.3, seedF));
    float hR = hash21(vec2(fi + 9.7, seedF + 4.1));
    float ang = (fi + 0.35 + 0.55 * hA) * 6.2831853 / N + PLAY * 6.2831853;
    float rad = p_ringRadius * (0.68 + 0.44 * hR);
    vec2 center = rad * vec2(cos(ang), sin(ang));

    // Tiny ring opens outward and thins smoothly to zero before u = 1.
    float curR = p_plopSize * (0.18 + 0.82 * (1.0 - pow(1.0 - u, 2.2)));
    float curW = p_width * (1.0 - smoothstep(0.55, 0.96, u)) * live;
    float hasW = step(0.005, curW);
    float d = abs(length(uv - center) - curR);

    float aRing = stroke(d, curW) * hasW;
    float hot = stroke(d, curW * 0.42) * hasW * (1.0 - 0.5 * u);
    float gRing = EDGE * p_bloom * 0.45 * halo(d, curW * 3.0 + 0.02) * hasW;

    bestA = max(bestA, aRing);
    bestHot = max(bestHot, hot);
    bestGlow = max(bestGlow, gRing);
  }

  float quadFade = 1.0 - smoothstep(0.86, 0.98, length(uv));
  float a = max(bestA, bestGlow * quadFade);
  vec3 rgb = mix(c0, c1, clamp(bestHot * 0.78, 0.0, 1.0));
  return vec4(rgb, clamp(a, 0.0, 1.0));
}`});var wf=1.25,Dl=Math.PI/2;function Nl(e,t){let n=e.p.size,r=Math.sqrt(e.intensity),o=e.look.edge>.2,a=e.look.chunk,s=n*1.18*e.p.crownHeight*(t?.76:1),i=n*1.48*e.p.columnHeight*(t?.76:1),l=e.p.spraySpread,c=n*e.p.rippleReach,u=e.rand.next()<.5?-1:1,f=c*1.16,d=(o?.044:.052)*(.88+.12*a);e.shape(Ba,{name:"ripples",space:"ground",at:.02,dur:1.06,size:f,color:"primary",color2:"core",color3:"secondary",glow:.72,p:{radius:le(.18,.84,U.outCubic),width:$([0,d*1.15],[.16,d],[.76,d*.48],[.9,.014],[1,0]),wobble:t?.004:.01,bloom:o?1:0}}),e.shape(Ba,{name:"ripples",space:"ground",at:.28,dur:.88,size:f*.84,color:"accent",color2:"core",color3:"secondary",glow:.68,p:{radius:le(.16,.82,U.outCubic),width:$([0,d*1.05],[.18,d*.88],[.76,d*.44],[.9,.014],[1,0]),wobble:t?.004:.009,bloom:o?.9:0}});let h=n*1.48,p=s/1.68;e.shape(_l,{name:"crown",at:0,dur:.38,pos:[0,s*.5],size:[h,p],color:"primary",color2:"core",color3:"secondary",glow:.74,p:{height:$([0,.16],[.26,.92],[.54,.84],[.85,.28],[1,0]),spread:$([0,.54],[.28,.9],[.8,.96],[1,.76]),spikes:Math.round(e.p.spikes),tear:$([0,0],[.22,.12],[.58,.65],[1,1]),bloom:o?1:0}});let m=n*.84,y=i/1.68;e.shape(Cl,{name:"column",at:.08,dur:.46,pos:[0,i*.5],size:[m,y],color:"primary",color2:"core",color3:"secondary",glow:.78,p:{rise:$([0,.08],[.34,.92],[.52,.86],[.86,.24],[1,0]),width:$([0,.34],[.3,.28],[.75,.22],[1,.14]),sway:t?0:le(0,u*.65,U.out),pinch:$([0,.1],[.42,.72],[1,.2]),bloom:o?1:0}});let g=Math.max(4,Math.round(e.p.droplets*e.intensity)),v=Math.max(3,Math.round(g*.68)),k=Math.max(2,g-v),z=16.5*Math.sqrt(n/1.2),M=Math.sqrt(n/1.2)*(.75+.25*l)*(t?.72:1),x=["core","accent","secondary"],w=$([0,.45],[.14,1],[.82,.85],[1,0]);e.sprites({name:"droplets",sprite:"drop",at:.04,emit:.1,count:v,life:[.32,.5],from:{shape:"line",from:[-n*.62,s*.38],to:[n*.62,s*.38]},dir:Dl,spread:Math.min(2.1,1.25*l),speed:[3.2*M,5.1*M],gravity:z,drag:.55,rot:"velocity",size:[.06*r,.105*r],aspect:[1.4,2.3],sizeOver:w,alphaOver:Se(.05,.12),color:x,glow:.8}),e.sprites({name:"droplets",sprite:"drop",at:.18,emit:.08,count:k,life:[.34,.52],from:{shape:"disc",r:n*.2,at:[0,i*.72]},dir:Dl,spread:Math.min(1.6,.85*l),speed:[2.4*M,4.2*M],gravity:z,drag:.5,rot:"velocity",size:[.052*r,.09*r],aspect:[1.3,2],sizeOver:w,alphaOver:Se(.05,.12),color:["core","accent","primary"],glow:.84});let S=Math.min(8,Math.max(3,Math.round(2+e.p.droplets*.12))),R=n*(1.2+.78*l);if(e.shape(Il,{name:"plops",space:"ground",at:.32,dur:.68,size:R,color:"accent",color2:"core",color3:"primary",glow:.8,p:{count:S,ringRadius:.58,plopSize:.095,width:(o?.016:.02)*(.9+.1*a),bloom:o?1:0}}),e.p.foam>=1){let L=Math.round(e.p.foam*e.intensity),W=Math.max(1,Math.round(L*.55)),F=Math.max(1,L-W),D=$([0,.22],[.12,1],[.76,.88],[1,0]);e.sprites({name:"foam",space:"ground",sprite:"puff",at:.04,emit:.16,count:W,life:[.72,.98],from:{shape:"ring",r:n*.36},speed:[.32*n,.88*n],drag:3.6,size:[.095*n,.175*n],sizeOver:D,alphaOver:o?Se(.08,.28):Se(.05,.05),color:["core","primary","secondary"],glow:.6}),e.sprites({name:"foam",space:"ground",sprite:"mote",at:.12,emit:.22,count:F,life:[.68,.88],from:{shape:"disc",r:n*.62},speed:[.18*n,.52*n],drag:3.2,size:[.055*n,.095*n],sizeOver:D,alphaOver:o?Se(.08,.25):Se(.05,.05),color:["core","accent","primary"],glow:.82})}e.feel({at:0,shake:.16,zoom:.02}),e.sound("whoosh",{at:0,volume:.75,pitch:.88}),e.sound("heavy",{at:.01,volume:.32,pitch:1.25}),e.sound("pop",{at:.14,volume:.52,pitch:1.05}),e.sound("pop",{at:.42,volume:.28,pitch:1.48})}var jl=Te({id:"water.splash",title:"Splash",category:"water",kind:"spray",objects:[],use:"Something falls or plunges into water: a flared crown jumps up, a central rebound column pops up and falls back, droplets arc out into tiny surface rings, two ripples spread and foam lingers. Place at the entry point on the water surface.",find:{en:["water splash","splash","plunge","water drop","dive","puddle splash","water impact","liquid splash"],zh:["\u6C34\u82B1","\u6E85\u6C34","\u843D\u6C34","\u6C34\u82B1\u56DB\u6E85","\u6C34\u67F1","\u6C34\u9762\u6D9F\u6F2A"]},events:["water.splash"],timing:"once",duration:wf,extent:2.8,center:[0,.4],extentMax:7.7,elemental:!0,params:{size:{default:1.2,min:.6,max:2.2,about:"Overall radius and scale of the splash crown and surface ripples in units."},droplets:{default:24,min:6,max:56,about:"Number of water droplets arcing out from the splash and making tiny landing rings."},crownHeight:{default:1,min:.5,max:1.8,about:"How high the initial water crown jumps, relative to splash size."},spikes:{default:7,min:4,max:11,about:"Number of scalloped cusps and sheet points around the crown rim; rounded to a whole number."},columnHeight:{default:1.3,min:.5,max:2.2,about:"Peak height of the delayed central rebound column, relative to splash size."},spraySpread:{default:1,min:.45,max:1.6,about:"How wide the arcing droplets scatter outward across the water surface."},rippleReach:{default:1.8,min:.9,max:2.8,about:"Outer radius the two surface ripple rings reach, relative to splash size."},foam:{default:14,min:0,max:32,about:"Lingering surface foam puffs and bubbles left around the entry point; 0 for none."}},variants:{cannonball:{about:"A huge heavy plunge: tall jagged crown, towering rebound column, wide ripples, dense droplets and strong camera shake.",params:{size:1.85,droplets:48,crownHeight:1.45,columnHeight:1.85,foam:28},shake:2},pebble:{about:"A tiny crisp plop from a skipped stone: small compact crown, slender tall rebound bead, few droplets and no lingering foam.",params:{size:.65,droplets:8,crownHeight:.65,columnHeight:1.55,rippleReach:1.3,foam:0},parts:{foam:{off:!0}}},riverFlick:{about:"A light flick sends blue-green droplets arcing back into the river, leaving small rings where they land.",colors:["#197b99","#14557a","#5dded4"],scale:1.65,speed:1.16,shake:0,glow:.9,params:{size:.96,droplets:13,crownHeight:.5,columnHeight:.5,spraySpread:1.45,foam:0},parts:{crown:{off:!0},column:{off:!0},ripples:{off:!0},droplets:{size:1.55}}},acid:{about:"A sizzling toxic acid splash in bright lime and dark bile green with heavy bubbling foam.",colors:["#7dff2b","#1b6e12","#e8ff7a"],params:{spikes:9,foam:30,droplets:34,crownHeight:1.15}},lava:{about:"A thick molten magma splash in orange-gold and deep crimson: slow, heavy, low wide crown with glowing embers.",colors:["#ff7b1a","#8c1200","#ffe45e"],speed:.72,params:{crownHeight:.75,columnHeight:.9,spikes:5,spraySpread:1.25,droplets:32}},mud:{about:"A thick opaque swamp splash in earthy ochre and dark umber: heavy low splatter with wide droplets and no surface ripples.",colors:["#9e703b","#472c12","#d9b57e"],speed:.82,params:{crownHeight:.7,columnHeight:.75,spraySpread:1.35,droplets:36,foam:22},parts:{ripples:{off:!0}}},petalCrown:{about:"A broad slow bloom: the crown opens in wide petal-like lobes with no central jet, scattering a few droplets over gentle ripples.",colors:["#48c9c2","#1d6e78","#fbe7f2"],speed:.78,params:{size:1.35,crownHeight:1.55,spikes:4,droplets:14,spraySpread:1.15,rippleReach:1.55,foam:10,columnHeight:.5},parts:{column:{off:!0}}},seafoam:{about:"A breaker's aftermath: wide slow rings of white seafoam and dense lingering foam circling flat water, with the tall crown and jet gone.",colors:["#e3fff7","#3a9e94","#ffffff"],speed:.86,glow:.72,params:{size:1.5,droplets:14,crownHeight:.5,columnHeight:.5,spraySpread:1.4,rippleReach:2.25,foam:32},parts:{crown:{off:!0},column:{off:!0},foam:{size:1.45}}}},build(e){Nl(e,!1)},reduced(e){Nl(e,!0)}});var $l=`
struct WhirlCoord {
  float len;
  float r;
  float ang;
  float arms;
  float rotOuter;
  float rotInner;
  float edgeWave;
};

WhirlCoord whirlCoord(vec2 uv, float rad, float armsIn, float spinIn, float turnIn, float phaseIn, float chopIn) {
  WhirlCoord w;
  w.len = length(uv);
  w.r = w.len / max(rad, 0.01);
  w.ang = atan(uv.y, uv.x + 1e-6);
  w.arms = max(1.0, floor(armsIn + 0.5));
  // Outer flow turns spin whole turns per period; inner throat turns twice as fast (2 * spin).
  w.rotOuter = 6.2831853 * (spinIn * U + turnIn + phaseIn);
  w.rotInner = 6.2831853 * (2.0 * spinIn * U + 2.0 * turnIn + phaseIn);
  // Subtle organic choppy shoreline ripple in integer harmonics of the angle and turn.
  float w1 = sin(w.ang * 7.0 - w.rotOuter);
  float w2 = cos(w.ang * 11.0 + w.rotInner);
  w.edgeWave = (0.022 * w1 + 0.012 * w2) * clamp(chopIn, 0.0, 1.5);
  return w;
}
`,Ha=me({name:"whirlpool-basin",about:"Swirling liquid water vortex disc on the floor, stepping darker into a central sinking funnel eye.",params:{radius:.84,eye:.26,arms:4,twist:5.5,spin:1,turn:1,phase:0,chop:1,solid:0,px:0},glsl:`${$l}
vec4 shape(vec2 uv) {
  WhirlCoord w = whirlCoord(uv, p_radius, p_arms, p_spin, p_turn, p_phase, p_chop);
  float rBound = p_radius * (1.0 + w.edgeWave);
  float d = w.len - rBound;
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  float hard = step(0.5, p_px);
  float isSolid = step(0.01, p_solid);
  float aa = max(px * 0.9, 0.004);
  float body = mix(1.0 - smoothstep(-aa, aa, d), step(d, 0.0), hard);
  if (body <= 0.002) return vec4(c0, 0.0);

  // Concentric terraced funnel ripples swirling inward (inner ripples turn faster).
  float logR = log(max(w.r, 0.04));
  float outerSpiral = 0.5 + 0.5 * cos(w.arms * (w.ang - w.rotOuter) + p_twist * logR);
  float innerSpiral = 0.5 + 0.5 * cos((w.arms + 1.0) * (w.ang - w.rotInner) + p_twist * 1.25 * logR);
  float swirlMix = mix(innerSpiral, outerSpiral, smoothstep(p_eye * 0.9, 0.72, w.r));
  float terrace = 0.5 + 0.5 * sin(logR * 11.0 - w.rotOuter + swirlMix * 1.3);

  // Base water gradient: deep darkened secondary in the sinking eye -> rich secondary -> vibrant primary body.
  vec3 abyss = c1 * 0.14;
  vec3 waterCol = mix(c1, c0, smoothstep(p_eye * 0.85, 0.88, w.r));
  // Subtle submerged accent current sheen along the outer-mid terraces.
  float currentBand = smoothstep(0.58, 0.88, swirlMix) * smoothstep(p_eye * 1.05, 0.55, w.r) * (1.0 - smoothstep(0.84, 1.0, w.r));
  waterCol = mix(waterCol, c2, currentBand * (0.26 + 0.16 * clamp(p_chop, 0.0, 1.5)));
  // Concentric liquid depth ripples modulate shading gently (stepped slightly crisper on flat themes).
  float shade = mix(0.84 + 0.20 * terrace, 0.82 + 0.22 * smoothstep(0.35, 0.65, terrace), isSolid);
  waterCol *= shade;
  // Funnel centre dips distinctly darker into the sinking throat.
  float eyeMask = smoothstep(p_eye * 0.42, p_eye * 1.15, w.r);
  vec3 col = mix(abyss, waterCol, eyeMask);
  // Subtle water meniscus glint right around the sinking eye lip.
  float lip = exp(-pow(abs((w.r - p_eye * 1.08) / max(0.05, p_eye * 0.18)), 2.0)) * clamp(p_chop, 0.0, 1.2);
  col = mix(col, c2, lip * 0.30);

  vec3 finalCol = mix(col, inked(col, d), isSolid * (1.0 - hard));
  float alpha = mix(body, step(0.5, body), hard);
  return vec4(finalCol, alpha);
}`}),Ga=me({name:"whirlpool-foam",about:"Broken curved streaks of frothy foam spiralling inward around a whirlpool, turning faster near the centre.",params:{radius:.84,eye:.26,arms:4,twist:5.5,spin:1,turn:1,phase:0,chop:1,solid:0,px:0,glowAmt:1},glsl:`${$l}
vec4 shape(vec2 uv) {
  if (p_chop <= 0.01) return vec4(c0, 0.0);
  WhirlCoord w = whirlCoord(uv, p_radius, p_arms, p_spin, p_turn, p_phase, p_chop);
  if (w.r > 0.99 || w.r < p_eye * 0.62) return vec4(c0, 0.0);
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  float hard = step(0.5, p_px);
  float isSolid = step(0.01, p_solid);

  float logR = log(max(w.r, 0.04));
  // Outer band: long sweeping curved foam streaks turning at 1x spin.
  float outerPhase = w.arms * (w.ang - w.rotOuter) + p_twist * logR;
  float outerRidge = 0.5 + 0.5 * cos(outerPhase);
  float outerDash = 0.5 + 0.5 * sin(w.arms * (w.ang - w.rotOuter) - logR * 2.6 + 0.9);
  float outerGate = smoothstep(0.18, 0.72, outerDash);
  float outerZone = smoothstep(p_eye * 1.32, p_eye * 1.95, w.r) * (1.0 - smoothstep(0.80, 0.96, w.r));
  float outerWidth = clamp(0.145 * p_chop, 0.015, 0.29) * outerGate * outerZone;
  float dOuter = (1.0 - outerRidge) - outerWidth;

  // Mid-inner band: faster-turning sleek frothy streaks hugging the steeper funnel slope (turning at 2x spin).
  float innerArms = w.arms + 1.0;
  float innerPhase = innerArms * (w.ang - w.rotInner) + p_twist * 1.32 * logR + 1.57;
  float innerRidge = 0.5 + 0.5 * cos(innerPhase);
  float innerDash = 0.5 + 0.5 * cos(innerArms * (w.ang - w.rotInner) + logR * 3.1 - 0.5);
  float innerGate = smoothstep(0.16, 0.70, innerDash);
  float innerZone = smoothstep(p_eye * 0.76, p_eye * 1.20, w.r) * (1.0 - smoothstep(0.56, 0.76, w.r));
  float innerWidth = clamp(0.170 * p_chop, 0.015, 0.31) * innerGate * innerZone;
  float dInner = (1.0 - innerRidge) - innerWidth;

  // Fine trailing secondary froth arcs offset half a phase in the outer water.
  float midPhase = w.arms * (w.ang - w.rotOuter) + p_twist * logR + 3.14159;
  float midRidge = 0.5 + 0.5 * cos(midPhase);
  float midDash = 0.5 + 0.5 * cos(w.arms * (w.ang - w.rotOuter) - logR * 2.4 + 2.1);
  float midGate = smoothstep(0.32, 0.82, midDash);
  float midZone = smoothstep(0.45, 0.65, w.r) * (1.0 - smoothstep(0.84, 0.96, w.r));
  float midWidth = clamp(0.105 * p_chop, 0.01, 0.21) * midGate * midZone;
  float dMid = (1.0 - midRidge) - midWidth;

  float d = min(min(dOuter, dInner), dMid);
  float gradScale = max(0.08, w.r * 0.34);
  float dUv = d * gradScale;
  float aa = max(px * 0.85, 0.004);
  float body = mix(1.0 - smoothstep(-aa, aa, dUv), step(dUv, 0.0), hard);
  // In flat themes, drop cleanly once foam streaks thin below ~0.7 px so no ghost hairlines appear on close.
  float maxW = max(max(outerWidth, innerWidth), midWidth) * gradScale;
  float thinDrop = mix(1.0, step(px * 0.68, maxW), isSolid);
  body *= thinDrop;

  float softHalo = (1.0 - isSolid) * EDGE * 0.34 * p_glowAmt * halo(max(dUv, 0.0), 0.036) * clamp(p_chop, 0.0, 1.2);
  float cov = max(body, softHalo);
  if (cov <= 0.002) return vec4(c0, 0.0);

  // Crisp frothy shading: bright whitecap core spine bordered by vivid accent seafoam and primary water edges.
  float spineT = smoothstep(0.0, -max(0.010, 0.022 * p_chop), dUv);
  float coreSpine = mix(spineT, step(0.42, spineT), isSolid);
  float isInner = step(dInner, min(dOuter, dMid));
  vec3 edgeTint = mix(c1, c2, 0.30 * (1.0 - isInner) * smoothstep(0.55, 0.95, w.r));
  vec3 col = mix(edgeTint, c0, coreSpine * (0.68 + 0.22 * isInner));

  float alpha = mix(cov, step(0.5, body), hard);
  alpha = mix(alpha, body, isSolid * (1.0 - hard));
  return vec4(col, alpha);
}`}),qa=me({name:"whirlpool-rim",about:"A broken ring of choppy lapping water waves and whitecap crests around the rim of a whirlpool.",params:{radius:.78,waves:9,spin:1,turn:1,phase:0,chop:1,solid:0,px:0,glowAmt:1},glsl:`vec4 shape(vec2 uv) {
  if (p_chop <= 0.01) return vec4(c0, 0.0);
  float r = length(uv);
  float ang = atan(uv.y, uv.x + 1e-6);
  float n = max(4.0, floor(p_waves + 0.5));
  float rot = 6.2831853 * (p_spin * U + p_turn + p_phase);
  // Broken wave segments bobbing gently in radial offset and width along the perimeter.
  float waveA = n * (ang - rot);
  float crest = 0.5 + 0.5 * cos(waveA);
  float chop2 = 0.5 + 0.5 * sin((n + 3.0) * ang - rot * 2.0);
  float radOff = (0.022 * sin(waveA + 0.8) + 0.014 * (chop2 - 0.5)) * clamp(p_chop, 0.0, 1.4);
  float rRing = p_radius + radOff;
  // Taper each choppy wave arc cleanly to pointed tips at its troughs.
  float arcGate = smoothstep(0.24, 0.72, crest * (0.72 + 0.28 * chop2));
  float hw = (0.032 + 0.020 * clamp(p_chop, 0.0, 1.8)) * arcGate * min(1.0, p_chop * 1.15);
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  float hard = step(0.5, p_px);
  float isSolid = step(0.01, p_solid);
  if (isSolid > 0.5 && hw < px * 0.65) return vec4(c0, 0.0);

  float d = abs(r - rRing) - hw;
  float aa = max(px * 0.9, 0.004);
  float body = mix(1.0 - smoothstep(-aa, aa, d), step(d, 0.0), hard);
  float softHalo = (1.0 - isSolid) * EDGE * 0.34 * p_glowAmt * halo(max(d, 0.0), 0.036);
  float cov = max(body, softHalo);
  if (cov <= 0.002) return vec4(c0, 0.0);

  // Outer swell in primary (c1), frothy body in accent (c0), razor inner crest in core (c2).
  float across = clamp((r - rRing) / max(hw * 2.0, 0.004) + 0.5, 0.0, 1.0);
  vec3 col = mix(c0, c1, smoothstep(0.48, 0.95, across) * 0.72);
  col = mix(col, c2, (1.0 - smoothstep(0.0, 0.35, across)) * smoothstep(0.55, 0.95, crest) * 0.62);
  vec3 inkedCol = mix(col, inked(col, d * (0.035 / max(hw * 0.32, 0.004))), smoothstep(0.016, 0.032, hw));
  vec3 finalCol = mix(col, inkedCol, isSolid * (1.0 - hard));

  float alpha = mix(cov, step(0.5, body), hard);
  alpha = mix(alpha, body, isSolid * (1.0 - hard));
  return vec4(finalCol, alpha);
}`});var wo=2,hn=.34,Wl=.78,Vl=.84,Xa=Math.PI/2;function Ka(e){if(e<.18)return 1-.04*U.out(e/.18);let t=Math.min(1,(e-.18)/.64);return .96*(1-U.inCubic(t))}function Ul(e,t){let n=e.p.radius,r=Math.sqrt(e.intensity),o=n/Vl,a=Math.round(e.p.arms),s=t?0:Math.round(e.p.spin),i=-e.p.twist*(s<0?-1:1),l=Me*s/wo,c=e.rand.next(),u=e.look.solid,f=u>0,d=e.look.theme.pixel>0,h=e.look.theme.pixel,p=f?0:1,m=S=>s*(S-1)*(hn/wo)-(t?0:.16*(1-S)**2),y=S=>o*(.14+.86*U.outBack(S)),g=f?1:Se(.14,0),v=S=>1-s*(Wl/wo)*.56*S*S,k=$([0,1],[.56,.04],[.68,0]),z={radius:Vl,eye:e.p.eye,arms:a,twist:i,phase:c,solid:u,px:h};if(e.shape(Ha,{name:"basin",space:"ground",loop:!1,dur:hn,size:y,color:"primary",color2:"secondary",color3:"accent",glow:f?0:.1,alpha:g,p:{...z,spin:0,turn:m,chop:e.p.chop}}),e.shape(Ha,{name:"basin",space:"ground",at:hn,size:o,color:"primary",color2:"secondary",color3:"accent",glow:f?0:.1,p:{...z,spin:s,turn:1,chop:e.p.chop},close:{size:Ka,p:{turn:v,chop:k}}}),e.p.foam>0&&(e.shape(Ga,{name:"foam",space:"ground",loop:!1,dur:hn,size:y,color:"core",color2:"accent",color3:"primary",glow:f?0:.55,alpha:g,p:{...z,spin:0,turn:m,chop:S=>e.p.foam*U.outCubic(S),glowAmt:p}}),e.shape(Ga,{name:"foam",space:"ground",at:hn,size:o,color:"core",color2:"accent",color3:"primary",glow:f?0:.55,p:{...z,spin:s,turn:1,chop:e.p.foam,glowAmt:p},close:{size:Ka,p:{turn:v,chop:k}}})),e.p.chop>0){let S=n*1.22,L={radius:.8,waves:Math.max(6,a*2+1),phase:c,solid:u,px:h,glowAmt:p};e.shape(qa,{name:"rim",space:"ground",loop:!1,dur:hn,size:W=>S*(.2+.8*U.outBack(W)),color:"accent",color2:"primary",color3:"core",glow:f?0:.48,alpha:g,p:{...L,spin:0,turn:m,chop:W=>e.p.chop*U.outCubic(W)}}),e.shape(qa,{name:"rim",space:"ground",at:hn,size:S,color:"accent",color2:"primary",color3:"core",glow:f?0:.48,p:{...L,spin:s,turn:1,chop:e.p.chop},close:{size:Ka,p:{turn:v,chop:k}}})}let M={size:$([0,1],[.35,0])},x=$([0,.35],[.14,1],[.76,.8],[1,0]),w=$([0,.25],[.14,1],[.75,.65],[1,.15]);if(e.p.debris>0){let S=R=>R**1.55;e.sprites({name:"debris",space:"ground",sprite:"shard",rate:e.p.debris*e.intensity,life:[.65,1],from:{shape:"ring",r:n*.94},speed:0,orbit:t?0:[l*.95,l*1.45],pull:{to:[0,0],over:S},rot:t?[0,Me]:"velocity",size:[.055,.095],aspect:[1.3,2.2],sizeOver:f?x:w,alphaOver:f?void 0:Se(.08,.24),color:["accent","primary","secondary"],glow:f?0:.45,close:M})}if(e.p.spray>0){let S=e.p.spray*e.intensity;e.sprites({name:"spray",sprite:"mote",rate:S,life:[.34,.5],from:{shape:"box",w:1.75*n,h:.22*n,at:[0,.14*n]},dir:Xa,spread:.72,speed:[1.65,2.65],gravity:5.2,drag:.45,size:[.065,.105],aspect:[1.05,1.5],sizeOver:f?x:le(1,.3),alphaOver:f?void 0:Se(.08,.28),color:["core","accent","primary"],glow:f?0:.75,close:{size:$([0,1],[.3,0])}}),e.sprites({name:"spray",loop:!1,sprite:"mote",count:Math.max(4,Math.round(e.p.spray*.55*r)),emit:.14,life:[.3,.46],from:{shape:"box",w:1.3*n,h:.22*n,at:[0,.1*n]},dir:Xa,spread:.9,speed:[1.7,2.7],gravity:5.2,drag:.65,size:[.065,.105],sizeOver:f?x:le(1,.25),alphaOver:f?void 0:Se(.06,.3),color:["core","accent","primary"],glow:f?0:.8}),e.sprites({name:"spray",when:"stop",sprite:"mote",count:Math.max(3,Math.round(e.p.spray*.4*r)),emit:.12,life:[.22,.32],from:{shape:"box",w:1.1*n,h:.2*n,at:[0,.08*n]},dir:Xa,spread:.8,speed:[1.1,1.75],gravity:4.2,drag:.85,size:[.055,.09],sizeOver:d?$([0,1],[.65,.8],[1,0]):f?x:le(1,.2),alphaOver:f?void 0:Se(.06,.35),color:["core","accent","primary"],glow:f?0:.65})}e.light({name:"light",space:"ground",color:"primary",intensity:S=>(.65+.15*Math.cos(S*Me))*r,radius:n*2.8,close:{alpha:$([0,1],[.72,0])}}),e.feel({at:.05,shake:.06*r}),e.sound("rain",{loop:!0,pitch:.78,volume:.65}),e.sound("whoosh",{pitch:.85,volume:.5}),e.sound("sweep",{when:"stop",pitch:.72,volume:.45})}var Bl=Te({id:"water.whirlpool",title:"Whirlpool",category:"water",kind:"vortex",objects:["basin"],use:"A spinning water vortex pulls debris inward on a liquid surface; place on the water floor and stop when it subsides.",find:{en:["whirlpool","maelstrom","water vortex","eddy","drain","swirling water","water hazard","ocean vortex"],zh:["\u6F29\u6DA1","\u6C34\u6F29\u6DA1","\u5927\u6F29\u6DA1","\u6DA1\u6D41","\u6C34\u9762\u6F29\u6DA1","\u6C34\u6D41\u9677\u9631"]},events:[],timing:"loop",duration:wo,release:Wl,attack:.25,extent:2,extentMax:3.6,elemental:!0,params:{radius:{default:1.35,min:.65,max:2.6,about:"Radius of the whirlpool basin on the water floor, in units."},spin:{default:1,min:-3,max:3,about:"Whole turns the outer water makes per 2 s loop; negative turns the other way, 0 holds the currents steady."},arms:{default:4,min:2,max:7,about:"Number of foaming spiral current arms converging into the funnel; rounded to a whole number."},twist:{default:5.5,min:2,max:11,about:"How tightly the foam streaks wind inward: 2 is wide open, 11 is a tight coil."},eye:{default:.26,min:.12,max:.42,about:"Width of the dark sinking funnel eye, as a share of the basin radius."},foam:{default:1,min:0,max:1.8,about:"Thickness and prominence of the curved inward foam streaks; 0 for none."},chop:{default:1,min:0,max:1.8,about:"Weight of the choppy lapping wave crests marking the outer rim; 0 for none."},debris:{default:14,min:0,max:36,about:"Floating debris flecks circling inward per second; 0 for none."},spray:{default:12,min:0,max:32,about:"Water spray droplets arcing up off the choppy rim per second; 0 for none."}},variants:{maelstrom:{about:"A furious ocean maelstrom: wide deep-sea basin, six tightly wound arms, fast spin and heavy rim spray.",colors:["#168aad","#062c43","#90f1ef"],params:{radius:2.2,spin:2,arms:6,twist:9.5,foam:1.5,chop:1.5,debris:26,spray:26}},eddy:{about:"A gentle river eddy: small clear turquoise swirl with three soft foam arms and no rim spray.",colors:["#38c6d9","#145873","#d0fbff"],params:{radius:.85,arms:3,twist:3.5,eye:.18,foam:.75,chop:.7,debris:8,spray:0}},acid:{about:"A corrosive toxic drain: vivid lime-emerald whirlpool turning backward with thick frothy foam and dense debris.",colors:["#7ae538","#1f5c1a","#e9ff70"],params:{spin:-2,arms:5,twist:7.5,eye:.34,foam:1.45,debris:30,spray:18}},lava:{about:"A molten magma vortex: glowing crimson-orange drain with tight incandescent streaks and sparks of molten spray.",colors:["#ff5714","#4d0a00","#ffd23f"],params:{radius:1.65,arms:4,twist:8.5,eye:.32,foam:1.35,chop:1.3,spray:22}},foamRing:{about:"A pale ring of sea foam sheds flecks toward the center and fades inward when stopped.",colors:["#b0edf3","#73c7d8","#edffff"],parts:{basin:{off:!0},light:{off:!0},debris:{size:.72}},speed:.8,glow:.25,density:2,params:{spin:1,arms:7,foam:0,chop:1.25,debris:36,spray:0}},rustyRing:{about:"A swirling ring of rusty water draws flecks of iron sediment inward from its rippling edge.",colors:["#78321e","#47251c","#b35a30"],parts:{basin:{off:!0},light:{off:!0},debris:{colors:["#c86b33","#85371e","#e8a569"],size:1.15},foam:{colors:["#6e4130","#ad5931","#a7c9c7"]}},speed:.78,glow:.08,density:3,params:{arms:3,twist:10,eye:.42,foam:.85,chop:.85,debris:36,spray:0}},sandyCurrent:{about:"A shallow turquoise current sweeps golden sand grains into a tight spiral.",colors:["#238b97","#134963","#8ad6dc"],parts:{debris:{colors:["#ffcb73","#da903b","#ffe6a8"],size:1.05},foam:{colors:["#b67938","#d6a55e","#f6ce86"]}},speed:.8,density:3,glow:.12,params:{radius:1.25,arms:3,twist:6,eye:.15,foam:.5,chop:.65,debris:36,spray:0}},calm:{about:"A quiet sinkhole drain: smooth deep indigo current with fine streaks and no choppy outer wave rim.",colors:["#2b6cb0","#0c1f3f","#a3d5ff"],speed:.7,params:{arms:3,twist:4,foam:.7,chop:0,debris:10,spray:4}},murkyBucket:{about:"Murky brown-green water swirling cloudy silt in a small shallow bucket.",colors:["#474c36","#1c1f17","#7d8268"],saturation:.72,brightness:.86,parts:{debris:{colors:["#c7c2a8","#969279","#e6e1cb"],size:1.4},foam:{colors:["#737867","#4e5347","#9ea391"],size:1.15,brightness:.78}},speed:.85,density:3,glow:.02,params:{radius:.9,spin:1,arms:5,twist:3.5,eye:.14,foam:1,chop:.7,debris:36,spray:0}},greenSparks:{about:"Glowing green sparks spiral inward down a dark drain with an emerald light pool.",colors:["#22dd55","#062b12","#a6ff6b"],parts:{basin:{colors:["#0a3d1c","#03140a","#1e7a3b"],opacity:.9},foam:{off:!0},rim:{off:!0},spray:{off:!0},debris:{colors:["#4dff88","#22dd55","#d6ffb0"],size:2}},speed:1.15,density:3,glow:1.15,params:{spin:2,arms:3,twist:8.5,eye:.36,foam:0,chop:0,debris:36,spray:0}},driftShadow:{about:"A dark spiral shadow of deep water drifting slowly beneath the surface, with bright foam, spray and wave rim smoothed away and a few dark flecks circling inward.",colors:["#1e3559","#03070f","#5885b3"],parts:{basin:{opacity:.9},debris:{colors:["#4a6a90","#2a405f","#6b8db5"],size:.85,opacity:.85},rim:{off:!0},light:{off:!0}},saturation:.9,brightness:.95,speed:.45,glow:.05,params:{radius:1.6,spin:1,arms:5,twist:8.5,eye:.28,foam:0,chop:.35,debris:8,spray:0}}},build(e){Ul(e,!1)},reduced(e){Ul(e,!0)}});var kf=2,ko=1.2,Hl=Math.PI/2;function Gl(e,t){let n=e.look.solid>0,r=e.look.edge>.2,o=e.look.theme.pixel>0,a=e.look.chunk,s=e.p.height,i=e.p.spread,l=Math.min(e.p.sizeMin,e.p.sizeMax),c=Math.max(e.p.sizeMin,e.p.sizeMax),u=t?e.p.wobble*.25:e.p.wobble,f=t?0:e.p.split,d=e.p.speed,h=e.p.rate,p=Math.max(.35,i*1.05),m=$([0,1],[.32,0]);n?e.shape(rt,{name:"vent",space:"ground",size:p,color:"primary",color2:"accent",glow:0,p:{radius:S=>.42+.16*yn(2)(S),width:S=>.14*a*(.7+.3*yn(2)(S))},close:{size:m}}):e.shape(Ve,{name:"vent",space:"ground",size:p*1.15,color:"primary",color2:"accent",alpha:S=>.45+.22*yn(2)(S),glow:.65,p:{radius:S=>.42+.16*yn(2)(S),width:.12,bloom:.7},close:{size:m,alpha:m}});let y=e.rand.int(2147483647),g=(S,R,L=0)=>{let W=S.rng,F=W.next()**1.15,D=l+(c-l)*F,B=c>l+1e-4?(D-l)/(c-l):.5,N=(1.35+1.45*B)*d*(.72+.08*s),V=(W.next()-.5)*i*1.5;S.bubbles.push({x:V,y:R,vx:(W.next()-.5)*.45,vy:N*W.range(.55,.85),r:D,big:B,age:L,phase:W.angle(),freq:B>.5?W.range(3.2,5.4):W.range(6.2,9.6),buoy:N*2.2,canSplit:B>.55&&f>0&&W.next()<f,splitAt:s*W.range(.3,.64),pop:0,rand:W.next()})},v=()=>({rng:new Ye(y),bubbles:[],owed:0,warmed:!1}),k=(S,R,L,W,F)=>{if(!S.warmed){S.warmed=!0;let Z=Math.max(3,Math.round(h*.28*F.intensity*F.density));for(let A=0;A<Z;A+=1)g(S,S.rng.range(.1,Math.min(.95,s*.26)),S.rng.range(.08,.2))}F.stopped||(S.owed+=h*F.intensity*F.density*R);let D=Math.max(8,Math.round(140*F.intensity*Math.max(.25,F.density)));for(;S.owed>=1&&S.bubbles.length<D;)S.owed-=1,g(S,S.rng.range(0,.08));let B=2.1,N=2.7,V=Math.max(.95,i*1.45+.55*u);for(let Z=S.bubbles.length-1;Z>=0;Z-=1){let A=S.bubbles[Z];A.age+=R,A.pop>0&&(A.pop=Math.max(0,A.pop-R*4.5));let _=A.buoy*F.gravity,Y=(A.big>.5?1.8:3.6)*u,I=Math.sin(A.age*A.freq+A.phase)*Y+F.wind,ae=Math.abs(A.x)>V*.68?-Math.sign(A.x)*(Math.abs(A.x)-V*.68)*4.5:0,J=0;for(let ge=0;ge<S.bubbles.length;ge+=1)if(ge!==Z){let G=S.bubbles[ge],j=A.x-G.x,K=A.y-G.y,be=(A.r+G.r)*1.15,ee=j*j+K*K;if(ee>1e-5&&ee<be*be){let Re=Math.sqrt(ee);J+=j/Re*(be-Re)*4.2}}A.vx+=(I+ae+J-A.vx*N)*R,A.vy+=(_-A.vy*B)*R,A.x+=A.vx*R,A.y+=A.vy*R,F.floor!==null&&A.y-A.r<F.floor.y&&(A.y=F.floor.y+A.r,A.vy<0&&(A.vy=Math.abs(A.vy)*F.floor.bounce),A.vx*=Math.max(0,1-F.floor.friction));let X=V+.55;if(A.x>X&&(A.x=X,A.vx=Math.min(0,A.vx)),A.x<-X&&(A.x=-X,A.vx=Math.max(0,A.vx)),A.canSplit&&A.y>=A.splitAt&&S.bubbles.length<D){A.canSplit=!1;let ge=Math.max(l,A.r*.72),G=Math.max(l,A.r*.62),j=.72+.38*u;A.r=ge,A.big=c>l+1e-4?fe((ge-l)/(c-l)):.4,A.buoy*=.88,A.vx-=j,A.pop=1,S.bubbles.push({x:A.x+ge*.72,y:A.y-G*.22,vx:A.vx+j*2,vy:A.vy*.92,r:G,big:c>l+1e-4?fe((G-l)/(c-l)):.3,age:A.age,phase:A.phase+2.1,freq:A.freq*1.35,buoy:A.buoy*.9,canSplit:!1,splitAt:s*2,pop:1,rand:S.rng.next()})}let oe=Math.max(3.6,s/Math.max(.4,d)+1.5),he=n&&F.stopped&&F.sinceStop>=ko*.37;(A.y>=s||A.y<-.6||A.age>oe||he||F.stopped&&F.sinceStop>=ko*.9)&&S.bubbles.splice(Z,1)}},z=(S,R,L,W)=>{let F=1,D=1;if(W.stopped){let B=fe(W.sinceStop/ko);n?F=B<.08?1:fe(1-(B-.08)/.28):D=B<.4?1:fe(1-(B-.4)/.46)}if(!(F<=.01||D<=.01))for(let B=0;B<S.bubbles.length;B+=1){let N=S.bubbles[B],V=fe(N.y/Math.max(.5,s)),Z=U.out(fe(N.age/.09)),A=V>.76?fe((1-V)/.24):1,_=Z*F*(n?A:.85+.15*A),Y=D*(n?1:Z*U.smooth(A)),I=N.r*_*(e.look.outline>0&&!r&&!o?.84:1);if(I>=.028&&Y>.01){let ae=N.big>.4&&!o?1+.14*N.big*Math.min(1.4,u)*Math.sin(N.age*N.freq*1.4+N.phase):1,J=N.big>.4&&!o?.18*Math.cos(N.age*N.freq+N.phase):0,X=N.pop>.2||N.rand>.62?"accent":N.rand<.28?"secondary":"primary";if(e.look.outline>0&&!r&&!o)R.mark({x:N.x,y:N.y,size:I,sprite:"disc",color:X,alpha:Y,aspect:ae,rot:J,glow:0,rand:N.rand}),I>=.08&&R.mark({x:N.x-I*.34,y:N.y+I*.34,size:Math.max(.028,I*.15),sprite:"disc",color:"core",alpha:Y,aspect:1.75,rot:.78,glow:0,rand:N.rand}),I>=.18&&R.mark({x:N.x-I*.1,y:N.y+I*.54,size:Math.max(.024,I*.075),sprite:"disc",color:"core",alpha:Y,glow:0,rand:N.rand});else{if(r&&R.mark({x:N.x,y:N.y,size:I*.92,sprite:"disc",color:"secondary",alpha:.22*Y,aspect:ae,rot:J,glow:.2,rand:N.rand}),R.mark({x:N.x,y:N.y,size:I,sprite:"ring",color:X,alpha:(r?.94:1)*Y,aspect:ae,rot:J,glow:r?.72:0,rand:N.rand}),I>=.13&&r){let he=X==="accent"?"primary":"accent";R.mark({x:N.x+I*.26,y:N.y-I*.26,size:I*.24,sprite:"disc",color:he,alpha:.42*Y,glow:.65,rand:N.rand})}let oe=Math.max(.032,I*(o?.28:.22));R.mark({x:N.x-I*.33,y:N.y+I*.33,size:oe,sprite:o?"square":"disc",color:"core",alpha:(r?.95:1)*Y,aspect:o?1:1.5,rot:o?0:.78,glow:r?.85:0,rand:N.rand})}}}};e.sim({name:"bubbles",init:v,step:k,draw:z});let M=h*.9*e.intensity,x=(1.1+.38*s)*d,w=S=>{if(S.y>=s||S.y<-.5){S.alpha=0,S.size=0;return}let R=fe(S.y/Math.max(.5,s));if(R>.72){let L=fe((1-R)/.28);n?S.size*=L:S.alpha*=L}};e.sprites({name:"fizz",sprite:"mote",rate:M,life:[.55,1],from:{shape:"disc",r:Math.max(.14,i*.58)},dir:Hl,spread:.38,speed:[x*.65,x*1.1],gravity:-2.2*d,drag:.75,wobble:{amp:.14*u,freq:3.4},size:[.04,.075],sizeOver:$([0,.4],[.15,1],[.85,.85],[1,.2]),alpha:r?.75:1,alphaOver:Se(.08,.28),color:["core","accent","primary"],glow:.8,each:w,close:{size:$([0,1],[.32,0])}}),e.sprites({name:"surface",at:.45,sprite:"flare",rate:Math.max(2,h*.32)*e.intensity,life:[.25,.5],from:{shape:"box",w:i*2.2,h:.24,at:[0,s-.14]},dir:Hl,spread:1.6,speed:[.15,.55],gravity:-.6*d,drag:2.8,size:[.06,.12],sizeOver:$([0,.2],[.35,1],[1,0]),rot:[0,1.57],spin:[-2,2],alpha:r?.78:1,alphaOver:Se(.1,.45),color:["core","accent","primary"],glow:.85,close:{size:$([0,1],[.3,0])}}),e.light({name:"light",pos:[0,s*.45],color:"primary",intensity:S=>.45+.15*yn(1)(S),radius:Math.max(2.6,s*.9),close:{alpha:$([0,1],[.65,0])}}),e.sound("rain",{loop:!0,pitch:.65,volume:.22}),e.sound("pop",{at:.1,pitch:1.15,volume:.35}),e.sound("pop",{when:"stop",at:.16,pitch:1.35,volume:.3})}var ql=Te({id:"water.bubbles",title:"Underwater bubbles",category:"water",kind:"bubbles",objects:[],use:"Bubbles rising underwater from a vent, a diver or a sunken object; play at the source and stop it when the bubbling ends.",find:{en:["underwater bubbles","bubbles","air bubbles","vent bubbles","diver bubbles","sea vent","oxygen","aquarium","water"],zh:["\u6C34\u4E0B\u6C14\u6CE1","\u6C14\u6CE1","\u6CE1\u6CE1","\u5192\u6CE1","\u6D77\u5E95\u6C14\u5B54","\u6F5C\u6C34\u6C14\u6CE1"]},events:[],timing:"loop",duration:kf,release:ko,attack:.25,extent:2.3,center:[0,1.9],extentMax:4.8,params:{rate:{default:14,min:3,max:32,about:"Bubbles rising from the source per second."},height:{default:3.8,min:1.8,max:6.2,about:"Height of the rising bubble column in units before bubbles reach the surface and fade out."},sizeMin:{default:.09,min:.05,max:.2,about:"Smallest bubble radius in units (low end of the size range)."},sizeMax:{default:.34,min:.16,max:.56,about:"Largest bubble radius in units (high end of the size range)."},spread:{default:.58,min:.18,max:1.3,about:"Width of the source and loose rising column in units."},wobble:{default:1,min:.1,max:2,about:"How strongly large bubbles wobble and small bubbles zigzag as they rise."},split:{default:.35,min:0,max:.85,about:"Chance that a large bubble splits into two smaller bubbles mid-column; 0 keeps every bubble whole."},speed:{default:1,min:.5,max:1.8,about:"How fast bubbles rise through the water, as a share of normal buoyancy."}},variants:{thermal:{about:"A vigorous hydrothermal vent: a tall, fast column of large, frequently splitting bubbles.",colors:["#6cf2ff","#1b72b8","#fff4b8"],params:{rate:26,height:5.2,sizeMax:.48,speed:1.5,split:.7}},diver:{about:"A diver exhaling underwater: a narrow, gentle stream of small cool-blue bubbles with no floor vent.",colors:["#8ce8ff","#2c68c4","#e8fbff"],params:{rate:10,height:3.2,sizeMin:.07,sizeMax:.24,spread:.28,split:.15},parts:{vent:{off:!0}}},acid:{about:"A bubbling acid vat: huge, slow, heavily wobbling toxic-green bubbles that frequently split.",colors:["#8eff3a","#266b14","#f2ff8a"],params:{rate:12,sizeMin:.14,sizeMax:.52,wobble:1.7,speed:.7,split:.6}},champagne:{about:"Fine sparkling fizz: a dense, brisk stream of tiny golden bubbles rising nearly straight.",colors:["#ffe89e","#c9932e","#fffdf0"],params:{rate:30,height:4.8,sizeMin:.05,sizeMax:.16,wobble:.35,speed:1.4,split:0}},deep:{about:"A quiet abyssal ocean seep: sparse, slow-drifting teal-violet bubbles with no surface pop.",colors:["#5ce6d0","#1a2f6e","#b89eff"],speed:.65,params:{rate:6,height:4.4,spread:.75,wobble:1.3},parts:{surface:{off:!0}}},statueGlints:{about:"Pale turquoise sparkles wink across the crown of a submerged statue as fine flecks drift up its sides.",colors:["#00c9ba","#146499","#50daff"],speed:.78,glow:1.8,density:1.8,params:{rate:29,height:2.8,spread:1.25,wobble:.55,speed:.8},parts:{vent:{off:!0},bubbles:{off:!0},fizz:{size:2.25,offset:[0,.65],brightness:1.2},surface:{size:4,offset:[0,-.14],brightness:1.2}}},sparkleMist:{about:"A wide, slow-drifting underwater veil of tiny sparkling aqua-white bubbles and shimmering micro-bubble mist.",colors:["#5cf0ff","#1b8cc4","#e8ffff"],glow:1.65,density:1.75,intensity:1.1,params:{rate:32,height:3.5,sizeMin:.05,sizeMax:.16,spread:1.3,wobble:1,split:0,speed:.72},parts:{vent:{off:!0},bubbles:{size:.65},fizz:{colors:["#7ef5ff","#28b8e0","#e6ffff"],size:1.5,stretch:[1.15,1.35],offset:[0,.5],brightness:1.1},surface:{colors:["#ffffff","#9ef8ff","#ffffff"],size:1.85,offset:[0,-.8],brightness:1.3}}},microMotes:{about:"A loose cloud of tiny fine motes streaming steadily upward underwater, with no large bubble rims.",colors:["#00b4d8","#006f9e","#7ce8f7"],glow:1.55,density:2,intensity:1.2,params:{rate:32,height:3.6,spread:.72,wobble:.35,split:0,speed:1.55},parts:{vent:{off:!0},bubbles:{off:!0},fizz:{size:1.45,stretch:[1.15,1.45],brightness:1.2},surface:{size:1.5,brightness:1.15}}}},build(e){Gl(e,!1)},reduced(e){Gl(e,!0)}});var Xl=me({name:"stone-cracks",about:"Jagged branching fracture cracks shooting across a stone block before it breaks apart.",params:{reach:1,width:.068,rays:6,split:0,plate:.72,bloom:.65},glsl:`float crackSeg(vec2 p, vec2 a, vec2 b, out float along) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  along = h;
  return length(pa - ba * h);
}

vec4 shape(vec2 uv) {
  float s0 = 5.0 + fract(SEED) * 73.0;
  vec2 orig = vec2(hash21(vec2(s0, 1.3)) - 0.5, hash21(vec2(s0, 2.7)) - 0.5) * 0.14;
  float reach = clamp(p_reach, 0.0, 1.0);
  float baseW = max(p_width, 0.0);
  float rayCount = clamp(floor(p_rays + 0.5), 3.0, 6.0);

  // Track signed distance to the outer fissure (dOuter) and the bright inner seam (dCore).
  float dOuter = 1e3;
  float dCore = 1e3;
  float dGlow = 1e3;

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float live = fi < rayCount ? 1.0 : 0.0;
    float h0 = hash21(vec2(s0 + 11.0, fi * 5.0 + 1.0));
    float h1 = hash21(vec2(s0 + 23.0, fi * 5.0 + 2.0));
    float h2 = hash21(vec2(s0 + 37.0, fi * 5.0 + 3.0));
    float h3 = hash21(vec2(s0 + 51.0, fi * 5.0 + 4.0));

    float ang = (fi + 0.42 * (h0 - 0.5)) * (6.2831853 / rayCount) + fract(SEED) * 6.2831853;
    vec2 dir = vec2(cos(ang), sin(ang));
    vec2 perp = vec2(-dir.y, dir.x);
    float maxLen = (0.64 + 0.20 * h1) * reach;

    // Three kinked segments per main crack ray so it reads as sharp fractured stone.
    float k1 = (h1 - 0.5) * 0.26;
    float k2 = (h2 - 0.5) * 0.30;
    float k3 = (h3 - 0.5) * 0.22;
    vec2 p0 = orig;
    vec2 p1 = orig + dir * (maxLen * 0.36) + perp * (k1 * maxLen);
    vec2 p2 = orig + dir * (maxLen * 0.72) + perp * (k2 * maxLen);
    vec2 p3 = orig + dir * maxLen + perp * (k3 * maxLen);

    float t1, t2, t3;
    float s1 = crackSeg(uv, p0, p1, t1);
    float s2 = crackSeg(uv, p1, p2, t2);
    float s3 = crackSeg(uv, p2, p3, t3);

    // Taper smoothly from epicenter (1.1) toward a sharp fracture tip (0.18).
    float w1 = baseW * mix(1.12, 0.82, t1);
    float w2 = baseW * mix(0.82, 0.48, t2);
    float w3 = baseW * mix(0.48, 0.18, t3);

    float mOut = min(s1 - w1, min(s2 - w2, s3 - w3));
    float cw = 0.45 + 0.30 * p_split;
    float mIn = min(s1 - w1 * cw, min(s2 - w2 * cw, s3 - w3 * cw));

    // One angular side fork branching off mid-crack once the crack has extended past it.
    float forkReach = smoothstep(0.25, 0.80, reach);
    float fSide = h3 < 0.5 ? -1.0 : 1.0;
    float fAng = ang + fSide * (0.62 + 0.36 * h0);
    vec2 fDir = vec2(cos(fAng), sin(fAng));
    vec2 fEnd = p1 + fDir * (0.30 + 0.18 * h2) * forkReach;
    float tf;
    float sf = crackSeg(uv, p1, fEnd, tf);
    float wf = baseW * mix(0.60, 0.16, tf) * step(0.02, forkReach);
    float fOut = sf - wf;
    float fIn = sf - wf * cw;

    float off = (1.0 - live) * 9.0;
    dOuter = min(dOuter, min(mOut, fOut) + off);
    dCore = min(dCore, min(mIn, fIn) + off);
    dGlow = min(dGlow, min(s1, min(s2, s3)) + off);
  }

  // Central angular fracture chip where the cracks meet.
  float chipR = baseW * (1.45 + 0.9 * p_split) * smoothstep(0.0, 0.25, reach);
  vec2 q = uv - orig;
  float chipD = (abs(q.x) + abs(q.y)) * 0.76 - chipR;
  dOuter = min(dOuter, chipD);
  dCore = min(dCore, chipD + chipR * (0.42 - 0.24 * p_split));

  // Fractured octagonal stone-block silhouette behind the cracks, staying solid on flat themes
  // so it never dithers into a checkerboard, and shrinking to zero as baseW closes.
  vec2 bp = abs(uv * vec2(1.06, 0.94));
  float corner = (bp.x + bp.y) * 0.72;
  float blockScale = smoothstep(0.0, 0.3, reach) * smoothstep(0.0, 0.02, baseW);
  float blockD = max(max(bp.x, bp.y), corner * 0.92) - (0.56 + 0.08 * p_split) * blockScale;
  float plateVis = p_plate * step(0.004, baseW) * (1.0 - smoothstep(0.82, 0.95, length(uv)));
  float plateGain = p_bloom > 0.0 ? mix(0.66, 0.42, EDGE) : 1.0;
  float plateA = fill(blockD) * plateVis * plateGain;

  // Keep everything strictly inside the quad so no border ever clips.
  float bound = 1.0 - smoothstep(0.84, 0.96, length(uv));
  float vis = step(0.002, baseW) * step(0.01, reach) * bound;

  // Crisp edge softness scaled to crack size so thin fissures stay sharp in neon and solid in toon/pixel.
  float outerA = fillw(dOuter, max(baseW * 2.1, 0.08)) * vis;
  float coreA = fillw(dCore, max(baseW * 1.35, 0.06)) * vis;
  float rimA = fillw(dOuter + baseW * 0.22, max(baseW * 1.7, 0.07)) * vis;

  // Soft fracture glow only in soft-light themes.
  float glowA = EDGE * p_bloom * (0.48 + 0.45 * p_split) * halo(max(dGlow - baseW * 0.45, 0.0), 0.14) * vis;

  // Paint: shadowed fractured stone plate (c2/c1), deep fissure border (c2), bright edge (c1), hot split seam (c0).
  vec3 plateRgb = inked(mix(c2, c1, clamp(0.28 + 0.28 * (uv.y + 0.5), 0.0, 1.0)), blockD);
  vec3 fissure = mix(c2, c1, clamp(rimA, 0.0, 1.0));
  vec3 seam = mix(fissure, c0, clamp(coreA * (0.68 + 0.32 * p_split), 0.0, 1.0));

  float fgA = max(outerA, glowA);
  vec3 fgRgb = mix(c1, seam, clamp(outerA / max(fgA, 1e-4), 0.0, 1.0));
  float a = fgA + plateA * (1.0 - fgA);
  vec3 rgb = (fgRgb * fgA + plateRgb * plateA * (1.0 - fgA)) / max(a, 1e-4);
  return vec4(rgb, a);
}`});var jn=1.4;function Kl(e,t){let n=e.p.size,r=Math.sqrt(e.intensity),o=e.intensity,a=e.p.crackTime,s=a,i=-.52*n,l=.36*n,c=(.35+.65*e.p.tumble)*(t?.65:1),u=.45+.55*e.p.dustSpread,f=e.look.edge>.2,d=e.look.theme.pixel>0,h=1/Math.pow(e.look.chunk,.72),p=n/Math.sqrt(e.look.chunk),m=e.recoloured("dust"),y=Math.max(.5,jn-s-.16),g=Math.min(.62,y*.7),v=Math.min(.96,y*.95),k=f?$([0,.45],[.22,1.2],[.72,1.32],[1,.15]):$([0,.42],[.18,1.15],[.68,1.12],[.92,.28],[1,0]),z=f?$([0,0],[.14,.92],[.62,.78],[1,0]):$([0,.65],[.08,1],[.82,1],[1,0]),M=[1.65*n*u*(t?.65:1),3.35*n*u*(t?.65:1)],x=f?1.18:1;if(e.p.dust>0){let B=Math.max(1,e.p.dust*.34)*o,N=Math.max(1,e.p.dust*.28)*o;e.sprites({name:"dust",sprite:"puff",at:s+.04,count:N,emit:.16,life:[g,v],from:{shape:"box",w:1.05*n,h:.38*n,at:[0,i+.38*n]},dir:Math.PI/2,spread:1.4,speed:[.6*n,1.5*n],drag:2.1,gravity:-.32*n,size:[.42*p*x,.68*p*x],sizeOver:k,rot:[0,Me],spin:[-.8,.8],wobble:{amp:.06*n,freq:1.1},color:m?["accent","primary","secondary"]:["light","core","dark","dark"],alpha:f?.74:1,alphaOver:z,glow:f?.1:.02});for(let V of[-1,1])e.sprites({name:"dust",sprite:"puff",at:s+.02,count:B,emit:.14,life:[g,v],from:{shape:"box",w:.48*n,h:.26*n,at:[V*.24*n,i+.22*n]},dir:V>0?.2:Math.PI-.2,spread:.5,speed:M,drag:2.8,gravity:-.36*n,size:[.36*p*x,.58*p*x],sizeOver:k,rot:[0,Me],spin:[-1.4,1.4],wobble:{amp:.05*n,freq:1.4},color:m?["primary","accent","secondary"]:["light","core","dark"],alpha:f?.78:1,alphaOver:z,glow:f?.12:.02})}let w=Math.min(.28,jn-s-.18);e.shape(Ve,{name:"impact",space:"ground",at:s+.02,dur:w,pos:[0,i],size:[1.5*n*u,.52*n*u],color:"primary",color2:"core",alpha:f?Ee(.18,U.out):1,glow:f?.55:.08,p:{radius:le(.18,.86,U.outCubic),width:le(.22,0,U.out),bloom:f?.45:0}});let S=a+.06,R=a/S,L=(.064+.016*(e.look.chunk-1))*(t?.92:1);e.shape(Xl,{name:"cracks",at:0,dur:S,pos:[0,l],size:1.28*n*Math.min(1.25,.82+.18*r),color:"core",color2:"primary",color3:"secondary",alpha:f?$([0,.95],[R,1],[1,0]):1,glow:f?.72:.1,p:{reach:B=>U.outExpo(Math.min(1,.18+.82*(B/Math.max(.05,R)))),width:$([0,L*.65],[R*.6,L],[R,L*1.2],[1,0]),rays:6,split:t?.25:$([0,0],[R*.65,.25],[R,1],[1,1]),plate:f?.72:1,bloom:f?.7:0}});let W=e.rand.int(2147483647),F=Math.max(.55,jn-s-.12),D=Math.max(1,Math.round(e.p.chunks));if(e.sim({name:"chunks",at:Math.max(0,s-1/60),init:()=>({rng:new Ye(W),items:[],spawned:!1}),step(B,N,V,Z,A){if(!B.spawned){B.spawned=!0;let Y=B.rng,I=Math.max(1,Math.round(D*A.intensity*A.density)),ae=["primary","secondary","primary","accent"];for(let J=0;J<I;J+=1){let oe=((I>1?J/(I-1):.5)-.5)*2+Y.range(-.2,.2),he=J%3/2*.9+Y.range(-.1,.12),ge=oe*.5*n,G=l+(he-.38)*.92*n,j=(oe*Y.range(.38,.85)+Y.range(-.16,.16))*n*c,K=(Y.range(-.2,.8)+he*.42)*n*(t?.65:1),be=Y.range(.23,.35)*n*e.p.chunkSize*h*(f?1.15:1),ee=F*Y.range(.75,.98),Re=ae[J%ae.length];B.items.push({x:ge,y:G,vx:j,vy:K,rot:Y.angle(),omega:(oe>=0?-1:1)*Y.range(1.5,3.5)*(t?.45:1),size:be,aspect:Y.range(1.04,1.38),age:0,life:ee,bounces:0,r:Y.next(),sprite:J%2===0?"square":"shard",tone:Re,shade:Re==="secondary"?"primary":"secondary",highlight:Re==="secondary"?"primary":"core"})}}let _=14.5*n*A.gravity;for(let Y=B.items.length-1;Y>=0;Y-=1){let I=B.items[Y];if(I.age+=N,I.age>=I.life)B.items.splice(Y,1);else{if(I.vx+=A.wind*N,I.vy-=_*N,Math.abs(A.gravity)<=.05){let ae=Math.max(0,1-3.8*N);I.vx*=ae,I.vy*=ae,I.omega*=Math.max(0,1-4.2*N)}if(I.x+=I.vx*N,I.y+=I.vy*N,I.rot+=I.omega*N,A.gravity>.05){let ae=(A.floor?.y??i)+I.size*.56*e.look.chunk;I.y<=ae&&I.vy<0&&(I.y=ae,I.bounces<2&&Math.abs(I.vy)>1.15*n?(I.vy=-I.vy*(A.floor?.bounce??(t?.14:.18+.08*I.r)),I.vx*=1-(A.floor?.friction??.5),I.omega*=.45,I.bounces+=1):(I.vy=0,I.vx*=Math.max(0,1-10*N),I.omega*=Math.max(0,1-12*N)))}}}},draw(B,N){for(let V of B.items){let Z=V.life-V.age,A=Z<.22?U.out(Math.max(0,Z/.22)):1,_=Math.min(1,V.age/.04),Y=V.size*A*(.75+.25*_);if(Y>.004){if(f){N.mark({x:V.x,y:V.y,size:Y,aspect:V.aspect,rot:V.rot,sprite:V.sprite,color:V.shade,alpha:.95,glow:.08,rand:V.r}),N.mark({x:V.x,y:V.y,size:Y*.72,aspect:V.aspect*.92,rot:V.rot+.12,sprite:V.sprite,color:V.tone,alpha:.95,glow:.34,rand:V.r});let I=V.size*.16;N.mark({x:V.x-Math.sin(V.rot)*I,y:V.y+Math.cos(V.rot)*I,size:Y*.34,aspect:V.aspect*.8,rot:V.rot+.28,sprite:"shard",color:V.highlight,alpha:.9,glow:.72,rand:V.r})}else if(N.mark({x:V.x,y:V.y,size:Y,aspect:V.aspect,rot:V.rot,sprite:V.sprite,color:V.tone,alpha:1,glow:.04,rand:V.r}),!d&&Y>.07){let I=V.size*.17;N.mark({x:V.x-Math.sin(V.rot)*I,y:V.y+Math.cos(V.rot)*I,size:Y*.48,aspect:V.aspect*.85,rot:V.rot+.28,sprite:"shard",color:V.highlight,alpha:1,glow:.06,rand:V.r})}}}}}),e.p.pebbles>0){let B=e.rand.int(2147483647),N=Math.max(.45,jn-s-.18),V=Math.max(1,Math.round(e.p.pebbles*.65));e.sim({name:"pebbles",at:Math.max(0,s-1/60),init:()=>({rng:new Ye(B),items:[],spawned:!1}),step(Z,A,_,Y,I){if(!Z.spawned){Z.spawned=!0;let J=Z.rng,X=Math.max(1,Math.round(V*I.intensity*I.density)),oe=["primary","secondary","accent","core"];for(let he=0;he<X;he+=1){let ge=he%2===0?1:-1,G=ge*J.range(.14,.54)*n,j=l+J.range(-.46,.34)*n,K=ge*J.range(1.5,3.05)*n*c,be=J.range(.6,2.25)*n*(t?.6:1);Z.items.push({x:G,y:j,vx:K,vy:be,rot:J.angle(),omega:-ge*J.range(5,11)*(t?.5:1),size:J.range(.07,.115)*n*h,aspect:J.range(1,1.42),age:0,life:N*J.range(.6,.96),r:J.next(),tone:oe[he%oe.length]})}}let ae=14.5*n*I.gravity;for(let J=Z.items.length-1;J>=0;J-=1){let X=Z.items[J];if(X.age+=A,X.age>=X.life)Z.items.splice(J,1);else{if(X.vx=(X.vx+I.wind*A)*Math.exp(-1.35*A),X.vy-=ae*A,Math.abs(I.gravity)<=.05){let oe=Math.max(0,1-3.2*A);X.vx*=oe,X.vy*=oe,X.omega*=Math.max(0,1-4*A)}if(X.x+=X.vx*A,X.y+=X.vy*A,X.rot+=X.omega*A,I.gravity>.05){let oe=(I.floor?.y??i)+X.size*.55*e.look.chunk;X.y<=oe&&X.vy<0&&(X.y=oe,Math.abs(X.vy)>.7*n?(X.vy=-X.vy*(I.floor?.bounce??(t?.25:.44+.12*X.r)),X.vx*=1-(I.floor?.friction??.24),X.omega*=.72):(X.vy=0,X.vx*=Math.max(0,1-8*A),X.omega*=Math.max(0,1-10*A)))}}}},draw(Z,A){for(let _ of Z.items){let Y=_.life-_.age,I=Y<.16?U.out(Math.max(0,Y/.16)):1,ae=_.size*I;ae>.004&&A.mark({x:_.x,y:_.y,size:ae,aspect:_.aspect,rot:_.rot,sprite:"shard",color:_.tone,alpha:1,glow:f?.42:.05,rand:_.r})}}}),e.sprites({name:"pebbles",sprite:"shard",at:s,count:Math.max(2,e.p.pebbles*.65)*o,emit:.07,life:[.24,Math.min(.55,N)],from:{shape:"box",w:.9*n,h:.7*n,at:[0,l]},dir:Math.PI/2,spread:2.35,speed:[1.2*n*c,2.85*n*c],drag:1.4,gravity:11.5*n,size:[.058,.092],aspect:[1,1.45],rot:[0,Me],spin:[-6,6],sizeOver:$([0,.85],[.7,1],[1,0]),alphaOver:Se(.04,.28),color:["core","primary","secondary"],glow:f?.45:.08})}if(e.p.dust>0){let B=Math.max(1,e.p.dust*.12)*o,N=[1.85*n*u*(t?.65:1),3.4*n*u*(t?.65:1)];for(let V of[-1,1])e.sprites({name:"dust",sprite:"puff",at:s+.05,count:B,emit:.12,life:[g*.8,v*.88],from:{shape:"box",w:.35*n,h:.16*n,at:[V*.48*n,i+.08*n]},dir:V>0?.12:Math.PI-.12,spread:.36,speed:N,drag:3,gravity:-.22*n,size:[.22*p*x,.38*p*x],sizeOver:k,rot:[0,Me],spin:[-1.8,1.8],color:m?["accent","secondary"]:["core","dark"],alpha:f?.6:1,alphaOver:z,glow:f?.08:.02})}e.light({name:"light",at:0,dur:a+.22,pos:[0,l],color:"primary",intensity:$([0,.35],[.45,1.25],[1,0]),radius:3.6*n}),e.feel(t?{at:s,hitstop:40}:{at:s,shake:.48,hitstop:45,zoom:.025}),e.sound("hit",{at:.01,pitch:1.35,volume:.45}),e.sound("heavy",{at:s,pitch:.65,volume:.95}),e.sound("hit",{at:Math.min(jn-.15,s+.24),pitch:.72,volume:.42})}var Yl=Te({id:"destruction.stone-crumble",title:"Stone crumble",category:"destruction",use:"A stone block, pillar or statue cracks apart and collapses into heavy rubble and floor-rolling dust. Play it at the centre of the breaking stone.",find:{en:["stone crumble","rock break","stone break","pillar collapse","statue shatter","rubble","masonry break","boulder crumble","wall crumble"],zh:["\u77F3\u5757\u5D29\u584C","\u5CA9\u77F3\u7834\u788E","\u788E\u77F3","\u77F3\u67F1\u574D\u584C","\u96D5\u50CF\u788E\u88C2","\u74E6\u783E"]},events:["break.stone"],timing:"once",duration:jn,extent:2.4,center:[0,.02],extentMax:7.6,elemental:!0,params:{chunks:{default:7,min:3,max:16,about:"How many heavy stone chunks the block breaks into."},size:{default:1,min:.5,max:2,about:"Scale of the stone block, chunks and collapse area; 1 suits a character-sized block."},dust:{default:16,min:0,max:36,about:"How many puffs make the floor-rolling dust cloud; 0 leaves dry rubble."},crackTime:{default:.1,min:.06,max:.28,about:"Seconds the cracks shoot across the stone before it breaks apart."},chunkSize:{default:1,min:.5,max:1.7,about:"Relative heft of each falling stone chunk: 0.5 small masonry blocks, 1.7 massive boulders."},pebbles:{default:14,min:0,max:32,about:"How many small pebbles and grit chips spill and skip outward along the floor, 0 for none."},tumble:{default:1,min:.2,max:2.2,about:"How far the chunks and pebbles bounce and roll outward: 0.2 drops almost straight down, 2.2 scatters wider."},dustSpread:{default:1,min:.4,max:2,about:"How far the thick dust cloud rolls outward along the floor."}},variants:{sandstone:{about:"A crumbling desert sandstone pillar: warm ochre chunks engulfed in a wide, billowing dust cloud and heavy grit.",colors:["#e0a96d","#8c5a2b","#f7dfb8","#fff5e0"],params:{dust:30,dustSpread:1.6,pebbles:24,tumble:1.2}},obsidian:{about:"A fractured volcanic glass monolith: slower glowing fissures shattering into many sharp violet chunks with faint dust.",colors:["#6b4ce6","#261447","#b89eff","#efe8ff"],params:{crackTime:.22,chunks:12,chunkSize:.75,dust:4,tumble:1.7},parts:{dust:{opacity:.45}}},boulder:{about:"A massive temple block collapsing straight down: fewer, huge boulders with a deep thud and heavy camera shake.",params:{size:1.5,chunks:5,chunkSize:1.55,tumble:.45,dust:24},shake:1.6,pitch:.75},ruin:{about:"Ancient mossy temple stone giving way slowly: jade-tinted rubble with light dust and no ground impact ring.",colors:["#67b87a","#2c5c3e","#c6f0b4","#eefce6"],speed:.8,params:{chunks:9,dust:10,pebbles:20},parts:{impact:{off:!0}}}},build(e){Kl(e,!1)},reduced(e){Kl(e,!0)}});var wr=me({name:"damage-vignette",about:"A four-edge screen vignette thickest in the corners, with jagged corner cracks/veins and clear centre.",params:{mode:1,thickness:.52,corners:.55,veins:.85,spread:1,seed:.25,chunk:1,onDark:1},glsl:`vec4 shape(vec2 uv) {
  vec2 a = abs(uv);
  float soft = smoothstep(0.15, 0.5, EDGE);
  float edge = max(a.x, a.y);
  float corner = a.x * a.y;
  float radial = length(a * 0.86) * 0.56 + edge * mix(0.68, 0.32, p_corners) + corner * mix(0.08, 0.58, p_corners);

  // Organic edge modulation so the vignette feels visceral rather than a sterile oval.
  float grain = (fbm(uv * 3.2 + vec2(p_seed * 11.3, p_seed * 7.1)) - 0.5) * 0.16;
  float reach = clamp(p_thickness, 0.15, 0.92);
  // Keep centre strictly clear (inner floor >= 0.48 even at max thickness).
  float inner = mix(1.02, 0.48, reach);
  float outer = mix(1.38, 1.18, reach);
  float vigSmooth = smoothstep(inner, outer, radial + grain * smoothstep(0.35, 0.92, radial));
  // Guarantee exact zero in the middle of the screen.
  float centerClear = smoothstep(0.34, 0.58, length(a));
  vigSmooth *= centerClear;

  // Flat and pixel themes step the vignette into crisp graphic bands; soft themes keep a smooth velvety feather.
  float vigStep = floor(vigSmooth * 3.5 + 0.12) / 3.5;
  float vig = mix(vigStep, vigSmooth, soft);

  // Mode 0: dark outer shadow tinted toward c1 so recolours shift it and light backgrounds gain depth.
  if (p_mode < 0.5) {
    float shad = pow(vigSmooth, 1.3) * smoothstep(0.46, 0.98, radial);
    shad = mix(floor(shad * 3.0 + 0.15) / 3.0, shad, soft);
    vec3 col = mix(c0, c1, 0.36);
    return vec4(col, shad);
  }

  // Mode 1: vivid damage tint along all four edges, deepest crimson in the corners.
  if (p_mode < 1.5) {
    float deep = smoothstep(0.32, 0.95, vigSmooth);
    vec3 col = mix(c0, c1, 0.68 * deep);
    col = mix(col, c2, 0.42 * (1.0 - deep));
    return vec4(col, vig);
  }

  // Mode 2: organic jagged cracks and veins branching inward from all four corners inside the tint.
  if (p_mode < 2.5) {
    vec2 sgn = vec2(uv.x < 0.0 ? -1.0 : 1.0, uv.y < 0.0 ? -1.0 : 1.0);
    vec2 cSeed = sgn * vec2(2.31, 3.17) + vec2(p_seed * 9.7, p_seed * 6.3);
    vec2 fromCorner = vec2(1.0) - a;
    float cr = length(fromCorner);
    float ca = atan(fromCorner.y, fromCorner.x);

    // Domain-warped ridged fractures for crisp branching veins and angular shatter cracks.
    vec2 p1 = uv * 4.4 + cSeed;
    vec2 warp = vec2(vnoise(p1 * 1.4) - 0.5, vnoise(p1 * 1.4 + 4.7) - 0.5) * 0.48;
    float ridgeA = 1.0 - abs(vnoise(p1 + warp) * 2.0 - 1.0);
    float ridgeB = 1.0 - abs(vnoise((uv + warp * 0.65) * 8.2 - cSeed * 1.3) * 2.0 - 1.0);

    // Radial jagged corner fractures radiating inward from each corner, merged with the branching veins.
    float wAng = (vnoise(vec2(cr * 6.5, ca * 3.0) + cSeed) - 0.5) * 0.42;
    float spoke = 1.0 - abs(fract((ca + wAng) * 3.5 + hash21(sgn + floor(p_seed * 37.0))) * 2.0 - 1.0);

    float sharp = mix(3.4, 4.8, soft);
    float veinNet = max(pow(ridgeA, sharp), 0.85 * pow(ridgeB, sharp + 1.1));
    float cornerCracks = pow(spoke, sharp + 2.2) * (1.0 - smoothstep(0.05, 0.68, cr));
    float raw = max(veinNet, cornerCracks);
    float lines = mix(smoothstep(0.28, 0.42, raw), smoothstep(0.15, 0.5, raw), soft);

    float maxReach = mix(0.52, 0.96, reach) * (0.35 + 0.65 * clamp(p_spread, 0.0, 1.0));
    float cornerMask = smoothstep(maxReach, maxReach * 0.14, cr) * smoothstep(0.04, 0.34, vigSmooth) * centerClear;
    float aVein = clamp(lines * cornerMask * p_veins, 0.0, 1.0);

    // High-contrast fracture shading: glowing bright c0 core over dark backdrops, deep crimson-ink crevices over light.
    float coreLine = smoothstep(0.42, 0.85, raw);
    vec3 darkCol = mix(c0 * 0.4, c1, 0.56);
    vec3 brightCol = min(vec3(1.0), c0 * 1.32);
    vec3 col = mix(mix(c0, darkCol, 0.42 + 0.46 * coreLine), mix(darkCol, brightCol, 0.35 + 0.65 * coreLine), p_onDark * (0.35 + 0.55 * soft));
    return vec4(col, aVein);
  }

  // Mode 3: organic outer impact border hugging all four screen edges, swelling into the corners.
  float cornerSwell = 0.55 + 0.85 * pow(corner, 0.7);
  float rimW = (0.02 + 0.044 * reach) * cornerSwell * (0.85 + 0.18 * p_chunk);
  float border = smoothstep(1.0 - rimW * 1.9, 1.0 - rimW * 0.15, edge + grain * 0.12);
  border = mix(floor(border * 2.5 + 0.15) / 2.5, border, soft);
  float rimA = clamp(border, 0.0, 1.0) * centerClear;
  vec3 col = mix(c0, c1, 0.22 * smoothstep(1.0 - rimW * 0.6, 1.0, edge));
  return vec4(col, rimA);
}`});var Ql=.65,Sf=.05;function Zl(e,t){let n=Math.min(1.25,.6+.4*e.intensity),r=Math.min(1,e.p.strength*n*(t?.78:1)),o=e.p.thickness,a=e.p.corners,s=t?e.p.veins*.45:e.p.veins,i=e.p.darkness,l=e.p.decay,c=e.look.chunk,u=e.look.backdrop==="light"?0:1,f=e.rand.next(),d=t?.12:Sf,h=Math.min(Ql-.02,d+l),p=d/h,m=g=>g<=p?U.out(g/Math.max(.001,p)):(1-Math.min(1,(g-p)/Math.max(.001,1-p)))**2.1,y={thickness:o,corners:a,veins:s,spread:t?1:le(.3,1,U.outCubic),seed:f,chunk:c,onDark:u};if(i>.005&&e.post(wr,{name:"shadow",dur:h,color:"ink",color2:"secondary",alpha:g=>Math.min(.88,r*i*.92)*m(g),p:{...y,mode:0}}),e.post(wr,{name:"tint",dur:h,color:"bad",color2:"secondary",color3:"core",alpha:g=>Math.min(.92,r*.88)*m(g),p:{...y,mode:1}}),s>.01&&e.post(wr,{name:"veins",dur:h,color:"secondary",color2:"ink",alpha:g=>Math.min(.95,r*.88)*m(g),p:{...y,mode:2}}),!t){let g=Math.min(h*.72,.28);e.post(wr,{name:"rim",dur:g,color:"bad",color2:"ink",alpha:v=>Math.min(.78,r*.65)*$([0,.28],[.18,1],[.55,.45],[1,0])(v),p:{...y,mode:3}})}t||e.feel({at:0,shake:.14}),e.sound("hit",{pitch:.78,volume:.65})}var Jl=Te({id:"screen.damage-vignette",title:"Damage vignette",category:"screen",kind:"wash",objects:[],use:"The player takes a hit: play it on the screen when hurt to pulse darkened, cracked red edges without obscuring the centre.",find:{en:["damage vignette","player hurt","hurt flash","screen damage","blood vignette","red edges","hit screen","damage border"],zh:["\u53D7\u4F24\u7EA2\u5C4F","\u53D7\u51FB\u6697\u89D2","\u5C4F\u5E55\u8FB9\u7F18\u6CDB\u7EA2","\u53D7\u4F24\u63D0\u793A","\u7EA2\u8FB9","\u53D7\u51FB\u7279\u6548"]},events:["player.hurt"],timing:"once",duration:Ql,extent:4,params:{strength:{default:.76,min:.25,max:1,about:"Peak opacity of the edge tint, corner cracks and darkening."},thickness:{default:.52,min:.2,max:.9,about:"How far the vignette reaches inward from the screen edges and corners; the centre always stays clear."},corners:{default:.55,min:0,max:1,about:"How strongly the vignette gathers in the four corners compared to the straight edges."},veins:{default:.85,min:0,max:1.5,about:"Visibility of the jagged crack and vein texture in the corners; 0 draws a smooth tint."},darkness:{default:.5,min:0,max:1,about:"How deeply the outer screen border darkens behind the damage tint; 0 is pure colour tint."},decay:{default:.5,min:.18,max:.56,about:"Seconds the vignette takes to fade away after its 0.05 s rise."}},variants:{critical:{about:"A severe blow: thick crimson corners, bold jagged cracks, deep edge shadow and heavier shake.",params:{strength:.96,thickness:.84,veins:1.45,darkness:.85,decay:.56},shake:1.9,pitch:.82},graze:{about:"A light scratch: a thin, brief red border with no dark shadow or corner veins.",params:{strength:.62,thickness:.32,veins:0,darkness:0,decay:.46},parts:{shadow:{off:!0},veins:{off:!0}},shake:.4,volume:.6},poison:{about:"A toxic venom hit: sickly green screen edges laced with creeping organic corner veins.",colors:["#7dff36","#215c0c","#e6ff8a"],params:{strength:.82,thickness:.64,veins:1.3,darkness:.45,decay:.54}},frost:{about:"A freezing chill hit: icy cyan corners spider-webbed with sharp frost cracks and no dark shadow.",colors:["#4de2ff","#1652a8","#eefcff"],params:{strength:.84,thickness:.68,corners:.85,veins:1.45,darkness:.12},parts:{shadow:{off:!0}}},shielded:{about:"A blue shield absorb: crisp electric screen border and light corner ripple with minimal darkening.",colors:["#3da9ff","#1b47b8","#e0f4ff"],params:{strength:.66,thickness:.4,corners:.28,veins:.35,darkness:.08,decay:.46},shake:.5}},build(e){Zl(e,!1)},reduced(e){Zl(e,!0)}});var ec=me({name:"victory-rays",about:"A turning wheel of broad light rays from a central hub: c0 primary rays, c1 alternate rays. Animate reach and width to grow open and retract cleanly in every art style.",params:{reach:.88,rays:12,width:.56,angle:0,hub:.24,alt:.18,shimmer:.6},glsl:`float vrSmin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-4), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

vec4 shape(vec2 uv) {
  float r = length(uv);
  float reach = clamp(p_reach, 0.0, 0.90);
  float w = clamp(p_width, 0.0, 0.82);
  float px = max(PIXEL, 0.7071 * length(fwidth(uv)));
  if (reach <= px * 2.5 || w <= 0.02) return vec4(c0, 0.0);

  float count = max(3.0, floor(p_rays + 0.5));
  float cell = 6.2831853 / count;
  float ang = atan(uv.y, uv.x) - p_angle;
  float shifted = ang + 0.5 * cell;
  float idx = floor(shifted / cell);
  float k = mod(idx, count);
  float local = abs(mod(shifted, cell) - 0.5 * cell);

  // Alternate primary and slightly shorter secondary rays on even counts for depth.
  float isEven = 1.0 - step(0.5, mod(count, 2.0));
  float primary = 1.0 - step(0.5, mod(k, 2.0));
  float altScale = mix(1.0, mix(1.0 - clamp(p_alt, 0.0, 0.45), 1.0, primary), isEven);
  float rayR = reach * altScale;

  // Exact SDF of a circular sector (wedge) in the folded cell frame.
  float widthScale = mix(0.88, 1.0, mix(1.0, primary, isEven));
  float halfA = 0.5 * cell * w * widthScale;
  vec2 q = vec2(r * cos(local), r * sin(local));
  vec2 cs = vec2(cos(halfA), sin(halfA));
  float dArc = r - rayR;
  float proj = clamp(dot(q, cs), 0.0, rayR);
  float dSeg = length(q - cs * proj);
  float side = dSeg * sign(q.y * cs.x - q.x * cs.y);
  float dWedge = max(dArc, side);

  // Smoothly join the rays into a central hub so flat themes show one continuous sunburst without pinched necks.
  float hubR = reach * clamp(p_hub, 0.08, 0.45);
  float d = vrSmin(dWedge, r - hubR, hubR * 0.3 + 0.01);

  // Guarantee zero brightness at the quad border so quad-clipped never fires.
  float quadGuard = 1.0 - smoothstep(0.84, 0.96, r);
  float soft = smoothstep(0.15, 0.5, EDGE);

  // Soft themes: broad volumetric light shafts (plateau across each wedge, softly feathered edges and tips).
  float angBroad = 1.0 - smoothstep(halfA * 0.42, halfA * 1.12, local);
  float angRidge = 1.0 - smoothstep(0.0, halfA * 0.85, local);
  float radFade = 1.0 - smoothstep(rayR * 0.30, rayR * 1.02, r);
  float hubGlow = pow(clamp(1.0 - r / max(reach * 0.42, 0.01), 0.0, 1.0), 1.9);
  float wave = 1.0 - clamp(p_shimmer, 0.0, 1.0) * 0.14 * (0.5 - 0.5 * cos(k * 6.2831853 * 2.0 / count + T * 2.4));
  float beamStrength = mix(0.84, 1.0, mix(1.0, primary, isEven));
  float softA = clamp(((angBroad * 0.78 + angRidge * 0.14) * radFade * beamStrength * wave + hubGlow * 0.58) * quadGuard, 0.0, 1.0);

  // Flat themes: crisp solid sunburst wedges, cleanly cutting off before shrinking into a sub-pixel speck.
  float flatA = fill(d) * quadGuard * smoothstep(px * 2.5, px * 4.5, reach);
  float a = mix(flatA, softA, soft);

  // Colour: alternate primary rays (c0) and secondary rays (c1) on even counts, or blend radially on odd counts.
  float inRays = smoothstep(hubR * 0.55, hubR * 1.15, r);
  float altMix = (1.0 - primary) * inRays;
  float oddMix = smoothstep(hubR * 0.5, max(reach * 0.85, 0.01), r) * 0.82;
  float c1Weight = mix(oddMix, altMix, isEven);
  float hubBlend = (1.0 - inRays) * 0.25;
  vec3 col = mix(c0, c1, clamp(c1Weight + hubBlend, 0.0, 1.0));
  // Subtle tonal depth between primary and secondary rays in flat themes, keeping the central hub unified.
  col *= mix(1.0, mix(0.87, 1.0, primary), isEven * inRays * (1.0 - soft * 0.65));

  // Keep comic ink outlines crisp and slender along every ray edge without pinching narrow bases shut.
  float neckW = hubR * sin(halfA);
  float inkScale = max(2.2, 0.095 / max(neckW, 0.012));
  vec3 rgb = mix(inked(col, d * inkScale), col, soft);

  return vec4(rgb, a);
}`});var ke=.4,St=.52,Rf=3.4,kr=1.2,tc=e=>.2126*e[0]+.7152*e[1]+.0722*e[2];function nc(e,t){let n=Math.sqrt(e.intensity),r=e.p.radius*(1+.16*(n-1)),o=e.p.hold,a=ke+o+St,s=Math.round(e.p.rays),i=e.p.rayWidth,l=t?0:e.p.spinSpeed,c=Me*l,u=e.rand.angle(),f=e.look.edge>.2,d=e.look.solid>0,h=G=>e.recoloured(G)?"primary":"gold",p=G=>e.recoloured(G)?"secondary":"gold",m=G=>e.recoloured(G)?"accent":"gold",y=G=>e.recoloured(G)||tc(e.look.rgb.core)>tc(e.look.rgb.gold)?"core":"gold",g=r*1.08,v=l<0?-1:1,k=t||Math.abs(l)<1e-4?0:v*(.45+.65*Math.abs(l)),z=G=>{let j=G*a;if(j<ke){let K=1-j/ke;return u+c*j-k*K*K}return u+c*j},M=G=>{let j=G*a;if(j<ke)return .88*(.14+.86*U.outCubic(j/ke));if(j<=ke+o)return .88;let K=Math.min(1,(j-ke-o)/St);return d?K>=.72?0:.88*(1-.35*U.in(K/.72)):.88*(1-.12*U.in(K))},x=G=>{let j=G*a;if(j<ke)return i*(.42+.58*U.out(j/ke));if(j<=ke+o)return i;let K=Math.min(1,(j-ke-o)/St);return d?K>=.72?0:i*(1-.3*U.in(K/.72)):i*(1-.15*U.in(K))},w=G=>{if(!d)return g;let j=G*a;if(j<=ke+o)return g;let K=Math.min(1,(j-ke-o)/St);return K>=.72?0:g*(1-U.in(K/.72))},S=G=>{if(d)return 1;let j=G*a,K=f?.84:.95;if(j<ke)return K*(.18+.82*U.out(Math.min(1,j/ke*2)));if(j<=ke+o)return K;let be=Math.min(1,(j-ke-o)/St);return K*(1-U.inOut(be))},R=G=>{let j=G*a;return j<ke?-.14+.24*U.outCubic(j/ke):j<=ke+o?.1:.1*(1-U.in(Math.min(1,(j-ke-o)/St)))};e.shape(ec,{name:"rays",dur:a,size:w,color:h("rays"),color2:p("rays"),glow:f?.5:0,alpha:S,pos:G=>[0,0,R(G)],facing:"upright",p:{reach:M,rays:s,width:x,angle:z,hub:.24,alt:.18,shimmer:t?0:.6}}),f&&e.shape(Qe,{name:"glow",dur:a,size:r*.88,color:p("glow"),color2:m("glow"),glow:.55,pos:[0,0,-.45],facing:"upright",alpha:G=>{let j=G*a;if(j<ke)return .36*U.out(j/ke);if(j<=ke+o)return .32+.04*Math.sin((j-ke)/Math.max(o,.1)*Me);let K=Math.min(1,(j-ke-o)/St);return .36*(1-U.inOut(K))},p:{radius:.94,power:2.1}});let L=e.p.ringSize*(1+.14*(n-1));d?e.shape(rt,{name:"ring",at:.04,dur:.64,size:L,color:m("ring"),color2:y("ring"),glow:0,pos:[0,0,.32],facing:"upright",p:{radius:le(.14,.9,U.outCubic),width:le(.21,0,U.out)}}):e.shape(Ve,{name:"ring",at:.04,dur:t?.65:.58,size:L*kr,color:m("ring"),color2:y("ring"),glow:t?.5:.8,pos:[0,0,.32],facing:"upright",alpha:$([0,0],[.14,t?.55:.82],[.55,t?.4:.62],[1,0]),p:{radius:le(.14/kr,.86/kr,U.outCubic),width:le(.14/kr,.025/kr,U.out),bloom:.65}});let W=e.p.starSize*(1+.18*(n-1)),F=.02,D=a-F,B=e.rand.angle(),N=.56,V=d?.86:.7,Z=G=>{let j=G*D;if(j<.14)return W*(.16+.92*U.outCubic(j/.14));if(j<N)return W*(1.08-(1.08-V)*U.inOut((j-.14)/(N-.14)));if(j<=ke+o-F){let be=t?0:.04*Math.sin((j-N)/Math.max(o,.2)*Me*1.5);return W*(V+be)}let K=Math.min(1,(j-(ke+o-F))/St);return d?K>=.72?0:W*V*(1-U.in(K/.72)):W*(V-.24*U.in(K))},A=G=>{if(d)return 1;let j=G*D,K=f?.9:.95,be=f?.7:.84;if(j<.1)return K*(.25+.75*U.out(j/.1));if(j<N)return K-(K-be)*U.inOut((j-.1)/(N-.1));if(j<=ke+o-F)return be;let ee=Math.min(1,(j-(ke+o-F))/St);return be*(1-U.inOut(ee))},_=d?.48:.42,Y=G=>{let j=G*D;return j<N?.36+(_-.36)*U.out(j/N):_};e.shape(kt,{name:"star",at:F,dur:D,size:Z,pos:[0,0,.42],facing:"upright",rot:G=>{let j=G*D;return B+(t?0:.45*U.outCubic(Math.min(1,j/.7))-c*.25*j)},color:m("star"),color2:y("star"),glow:f?.72:0,alpha:A,p:{radius:.88,spikes:8,sharp:2,inner:Y,jitter:.08}});let I=d?.88:1,ae=$([0,0],[.15,1],[.45,.35],[.72,.95],[1,0]),J=e.p.sparkles*e.intensity,X=Math.round(J*.32),oe=Math.round(J*.68),he=Math.max(.25,o-.18);X>=1&&e.sprites({name:"sparkles",sprite:"flare",at:.05,count:X,emit:.24,life:[.55,.92],from:{shape:"ring",r:r*.28},flight:{from3d:{shape:"sphere",at:[0,0,0],r:r*.3}},speed:t?[.55*r,1.15*r]:[1.05*r,2.25*r],drag:3,gravity:-.6,depthOffset:G=>(G.r[1]-.5)*.7*G.u,size:[.18*I,.32*I],sizeOver:ae,rot:[0,1.57],spin:t?0:[-2,2],color:[y("sparkles"),m("sparkles")],glow:.9,alphaOver:Se(.08,.3)}),oe>=1&&e.sprites({name:"sparkles",sprite:"flare",at:.22,count:oe,emit:he,life:[.55,.9],from:{shape:"disc",r:r*.9},flight:{from3d:{shape:"sphere",at:[0,0,0],r:r*.55}},speed:[.12,.4],drag:1.8,gravity:-.5,orbit:t?0:[c*.35,c*.7],depthOffset:G=>(G.r[1]-.5)*.6*(.25+.75*G.u),size:[.17*I,.3*I],sizeOver:ae,rot:[0,1.57],spin:t?0:[-1.5,1.5],color:[y("sparkles"),m("sparkles")],glow:.9,alphaOver:Se(.08,.3)});let ge=Math.max(0,Math.round(e.p.sparkles*.45*e.intensity));ge>=1&&e.sprites({name:"motes",sprite:"mote",at:.14,count:ge,emit:he,life:[.55,.88],from:{shape:"disc",r:r*.74},flight:{from3d:{shape:"sphere",at:[0,0,0],r:r*.5}},dir:Math.PI/2,spread:1.4,speed:[.35,.95],drag:1.6,gravity:-.85,wobble:{amp:.07,freq:1.5},depthOffset:G=>(G.r[1]-.5)*.6*(.2+.8*G.u),size:[.065*I,.115*I],sizeOver:Xn(.3),color:[y("motes"),m("motes")],glow:.9,alphaOver:Se(.12,.35)}),e.light({name:"light",dur:a,color:h("light"),radius:r*3.4,intensity:G=>{let j=G*a;if(j<ke)return 1.5*U.out(j/ke);if(j<=ke+o)return 1.1;let K=Math.min(1,(j-ke-o)/St);return 1.1*(1-U.inOut(K))}}),t||e.feel({zoom:.04,shake:.08}),e.sound("sparkle",{at:0,volume:.85,pitch:1.05}),e.sound("rise",{at:.04,volume:.65,pitch:1.15}),e.sound("coin",{at:.18,volume:.45,pitch:1.25})}var rc=Te({id:"celebration.victory-rays",title:"Victory burst",category:"celebration",kind:"lightcast",objects:[],use:"A triumphant sunburst of turning light rays behind a trophy, character or banner when the player wins or claims a big reward.",find:{en:["victory rays","victory burst","sunburst","god rays","win screen","celebration","results screen","triumph","jackpot"],zh:["\u80DC\u5229\u5149\u8292","\u80DC\u5229\u5149\u675F","\u653E\u5C04\u5149\u8292","\u7ED3\u7B97\u7279\u6548","\u5E86\u795D","\u5927\u5956\u5149\u8292"]},events:["victory","reward.big"],timing:"once",duration:Rf,extent:2.7,extentMax:4.5,params:{rays:{default:12,min:4,max:20,about:"Number of light rays round the wheel; rounded to a whole number."},spinSpeed:{default:.12,min:-.5,max:.5,about:"Turns the rays make per second while holding; negative turns the other way, 0 holds them still."},hold:{default:2,min:.6,max:2.4,about:"Seconds the rays hold at full size before fading out."},radius:{default:2.4,min:1.2,max:4,about:"Reach of the light rays in units; 2.4 frames a trophy or character nicely."},rayWidth:{default:.56,min:.24,max:.78,about:"Share of the circle filled by the rays: 0.24 thin beams, 0.78 broad fans."},starSize:{default:1.25,min:.5,max:2,about:"Size of the bright starburst that pops at the centre, in units."},ringSize:{default:1.8,min:.8,max:3.2,about:"Radius of the expanding celebration ring in units."},sparkles:{default:32,min:0,max:60,about:"How many twinkling sparkles and motes appear in the rays over the celebration (0 for none)."}},variants:{royal:{about:"A grand purple-and-gold fanfare: sixteen broad rays turning slowly, a big starburst and lush sparkles.",colors:["#c76bff","#5b2dff","#ffe066","#fff6ff"],params:{rays:16,rayWidth:.62,radius:3,starSize:1.55,sparkles:44,spinSpeed:.08},volume:1.2},quick:{about:"A snappy stage-clear flash: fewer rays spinning faster, a brief hold and a punchy pop.",speed:1.25,params:{rays:8,spinSpeed:.32,hold:.8,radius:1.9,ringSize:1.5,sparkles:16}},emerald:{about:"A bright emerald-green clear for rank-up or bonus stages, with narrow beams and diamond sparkles.",colors:["#3df296","#0e8f5c","#d4ff8a","#f2fff6"],shapes:{flare:"diamond",mote:"diamond"},params:{rays:14,rayWidth:.32,spinSpeed:-.18,sparkles:36}},minimal:{about:"Calm, clean turning rays for a busy results screen: no centre starburst, no ring and just a few soft glints.",params:{rays:10,rayWidth:.46,spinSpeed:.06,sparkles:8},parts:{star:{off:!0},ring:{off:!0}},shake:0,zoom:0},jackpot:{about:"An explosive jackpot celebration: wide golden-orange rays, a huge ring and a shower of sparkling stars.",colors:["#ffae1a","#ff521a","#fff078","#fffbe6"],params:{rays:18,rayWidth:.66,radius:3.4,ringSize:2.8,starSize:1.75,sparkles:54,spinSpeed:.22},shake:1.5,zoom:1.5,volume:1.3}},build(e){nc(e,!1)},reduced(e){nc(e,!0)}});var oc="vec3 safeNorm(vec3 v, vec3 fb) { float l = dot(v, v); return l > 1e-12 ? v * inversesqrt(l) : fb; }",ac=["aPoint","aSmooth","aX","aY","aZ"];function sc(e){return`${or.header(e,"vs")}
in vec4 aPoint; in vec4 aSmooth; in vec4 aX; in vec4 aY; in vec4 aZ;
out vec3 vWorld; out vec3 vSmooth; out vec3 vLocal; out vec3 vfxClipH;
${oc}
void main() {
  mat3 basis = mat3(aX.xyz, aY.xyz, aZ.xyz);
  vLocal = aPoint.xyz;
  vWorld = basis * vLocal + vec3(aX.w, aY.w, aZ.w);
  vSmooth = safeNorm(basis * (aSmooth.xyz / max(vec3(dot(aX.xyz,aX.xyz), dot(aY.xyz,aY.xyz), dot(aZ.xyz,aZ.xyz)), vec3(1e-12))), vec3(0.0, 0.0, 1.0));
  vfxClipH = vec3(vWorld.xy, 1.0);
  gl_Position = VFX_VIEWPROJ * vec4(vWorld, 1.0);
  ${e==="gl2"?"gl_Position.z = 0.0;":""}
}`}function ic(e){return`${or.header(e,"fs")}
in vec3 vWorld; in vec3 vSmooth; in vec3 vLocal;
${or.COMMON_FS}
uniform vec4 uMesh[12];
${oc}
void main() {
  vec3 eye = ${e==="gl2"?"vec3(0.0,0.0,1.0)":"isOrthographic ? vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]) : safeNorm(cameraPosition - vWorld, vec3(0.0,0.0,1.0))"};
  vec3 face = safeNorm(cross(dFdx(vWorld), dFdy(vWorld)), eye);
  face *= dot(face,eye) < 0.0 ? -1.0 : 1.0;
  vec3 smoothN = safeNorm(vSmooth, face);
  bool back = dot(face, smoothN) < 0.0;
  if (back) smoothN = -smoothN;
  float facing = dot(smoothN, eye);
  float edge = 1.0 - abs(facing);
  float rim = edge * edge * uMesh[2].w;
  float flatness = 1.0 - smoothstep(0.04,0.65,uStyle.y);
  vec3 n = safeNorm(mix(smoothN, face, 0.32 + 0.68 * flatness), face);
  float key = clamp(0.38 + 0.62 * dot(n, normalize(vec3(-0.48,0.72,0.55))),0.0,1.0);
  vec3 fill = vec3(0.0);
  for (int i=0; i<4; i++) {
    vec4 light = uMesh[4+i*2];
    vec3 delta = light.xyz - vWorld;
    float d = max(length(delta),0.00001);
    float atten = max(0.0,1.0-d/max(light.w,0.00001));
    fill += uMesh[5+i*2].rgb * (atten * atten * (0.25 + 0.75 * max(0.0,dot(n,delta/d))));
  }
  key = mix(key, floor(key*3.99)/3.0, flatness);
  vec3 rgb = mix(uMesh[1].rgb * 0.47, uMesh[0].rgb, key);
  rgb += rgb * min(fill,vec3(1.5)) + uMesh[2].rgb * rim;
  float a = uMesh[0].w * vfxClip();
  float add = uMesh[1].w;
  float threshold = uMesh[3].x;
  float outline = uStyle.z * 1.6 + min(fwidth(facing),0.4) * 0.55;
  float ink = 1.0-smoothstep(outline,outline+0.045,abs(facing));
  if (threshold > 0.0) {
    vec2 uv = pixelUv(vLocal.xy * 4.7 + vLocal.z * vec2(2.3,-3.8)) + uMesh[3].z * 18.0;
    vec2 yz = pixelUv(vLocal.zy * 6.3 - vLocal.x * vec2(3.1,1.7)) - uMesh[3].z * 9.0;
    float noise = mix(fbm(uv + vec2(0.7,-1.3) * uMesh[3].y), fbm(yz + vec2(-1.5,0.6) * uMesh[3].y), 0.45);
    float d = noise - threshold;
    float width = mix(0.08,0.001,flatness);
    a *= smoothstep(-width,width,d);
    rgb += uMesh[2].rgb * (1.0-smoothstep(0.0,0.065,abs(d)));
    ink = max(ink, 1.0-smoothstep(0.0,0.035,abs(d)));
  }
  ink *= step(0.001,uStyle.z);
  rgb = mix(rgb,uInk.rgb,ink);
  add *= 1.0-ink;
  if (uStyle.x > 0.5) rgb = floor(rgb*5.0+0.5)/5.0;
  a = pixelAlpha(a);
  if (a < 0.002 || (uMesh[3].w > 0.5 && back)) discard;
  ${or.emit(e)}
}`}function lc(e,t,n){n.fill(0),n.set(t.colors[0]),n[3]=t.alpha,n.set(t.colors[1],4),n[7]=t.add,n.set(t.colors[2],8),n[11]=t.rim,n[12]=t.erode,n[13]=t.age,n[14]=t.seed,n[15]=t.geometry==="cracks"?0:1;for(let r=0;r<Math.min(4,t.lightCount);r++){let o=e.lights[t.firstLight+r];if(!o)break;n.set([o.x,o.y,o.z,o.radius,o.r*o.intensity,o.g*o.intensity,o.b*o.intensity,0],16+r*8)}}function Ya(e){let t=new Map,n,r=e.createBuffer(),o=new Float32Array(48),a=new Float32Array(12);function s(i,l){if(e.isContextLost()||(r??=e.createBuffer(),!r))return 0;let c=typeof i=="string"?i:"silhouette",u=co(i,!0),f=t.get(c);if(f)e.bindVertexArray(f.vao),c==="silhouette"&&n!==u&&(e.bindBuffer(e.ARRAY_BUFFER,f.points),e.bufferData(e.ARRAY_BUFFER,u,e.DYNAMIC_DRAW),n=u),e.bindBuffer(e.ARRAY_BUFFER,r);else{let d=e.createVertexArray(),h=e.createBuffer();if(!d||!h)return d&&e.deleteVertexArray(d),h&&e.deleteBuffer(h),0;t.set(c,{vao:d,points:h}),e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,u,c==="silhouette"?e.DYNAMIC_DRAW:e.STATIC_DRAW),c==="silhouette"&&(n=u);for(let p=0;p<2;p++)e.enableVertexAttribArray(p),e.vertexAttribPointer(p,3,e.FLOAT,!1,24,p*12);e.bindBuffer(e.ARRAY_BUFFER,r);for(let p=0;p<3;p++)e.enableVertexAttribArray(p+2),e.vertexAttribPointer(p+2,4,e.FLOAT,!1,48,p*16),e.vertexAttribDivisor(p+2,1)}return e.bufferData(e.ARRAY_BUFFER,l,e.DYNAMIC_DRAW),u.length/6}return{draw(i,l,c){let u=s(l.geometry,l.instances);u&&(lc(i,l,o),e.uniform4fv(c,o),e.drawArraysInstanced(e.TRIANGLES,0,u,l.count))},prime(){s("shards",a)&&e.drawArraysInstanced(e.TRIANGLES,0,3,1)},dispose(){for(let{vao:i,points:l}of t.values())e.deleteVertexArray(i),e.deleteBuffer(l);e.deleteBuffer(r)}}}var cc=132,uc={sheetLightLimit:0};function Za(e){return"palette"in e&&"columns"in e&&"rows"in e?e:null}function Qa(e,t,n,r){e.fill(0);let o=Za(t);if(!o||(e[0]=o.columns,e[1]=o.rows,e[2]=o.loop?o.frames:-o.frames,!o.matter))return null;e[3]=1;let{secondary:a,primary:s,accent:i,core:l}=o.palette;e.set(a,4),e.set(s,8),e.set(i,12),e.set(l,16);let c=r?.sheetLightLimit===0?null:o.sixWay,f=20+Math.max(1,Math.min(14,Math.floor(r?.sheetLightLimit||4)))*8,d=c&&r?.sheetLights,h=20;for(let p=0;p<n.length+(d?.length??0);p++){let m=p<n.length?n[p]:d[p-n.length];if(!(Kr.has(m)||!(m.radius>0&&m.intensity>0))){if(h===f){let y=20;for(let g=28;g<f;g+=8)e[g+7]<=e[y+7]&&(y=g);if(Math.fround(m.intensity)<=e[y+7])continue;e.copyWithin(y,y+8,f),h-=8}e[h++]=m.x,e[h++]=m.y,e[h++]=m.z,e[h++]=m.radius,e[h++]=m.r,e[h++]=m.g,e[h++]=m.b,e[h++]=m.intensity}}return e[7]=(h-20)/8,h>20&&c?c:null}var fc=4,Mf=6,Ef=3,Pf=.5,Af=1,Ff=1.2,Tf=.62,zf=.04,Lf=new Float32Array(4),Of=["a0","a1","a2","a3","a4"],_f=["b0","b1","b2"],So=[],Cf=4,If=4,Df=32,Nf=37297;function jf(e){if(e.kind==="shape"&&e.shape)return e.shape.warp?[Xr("gl2"),ni(e.shape),So]:[Xr("gl2"),tn(ti("gl2",e.shape),qr(e.blend)),So];let t=qr(e.blend);return e.kind==="mesh"?[sc("gl2"),tn(ic("gl2"),t),ac]:e.kind==="ribbon"?[Zs("gl2"),tn(Qs("gl2"),t),_f]:e.kind==="text"?[Xr("gl2"),tn(ri("gl2"),t),So]:e.kind==="field"?[Ys("gl2",!1,e.spatial),tn(ha("gl2"),t),So]:[da("gl2"),tn(ha("gl2"),t),Of]}var Ro=()=>typeof performance=="object"?performance.now():Date.now(),Mo=64,$f=96,Vf=64,Ja=e=>e.blend==="multiply"?1:e.blend==="screen"?2:0;function $n(e,t,n){let r=e.getParameter(e.UNPACK_FLIP_Y_WEBGL),o=e.getParameter(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL),a=e.getParameter(e.PIXEL_UNPACK_BUFFER_BINDING),s=e.getParameter(e.UNPACK_ROW_LENGTH),i=e.getParameter(e.UNPACK_SKIP_ROWS),l=e.getParameter(e.UNPACK_SKIP_PIXELS),c=e.getParameter(e.UNPACK_ALIGNMENT),u=e.getParameter(e.UNPACK_COLORSPACE_CONVERSION_WEBGL),f=t.colorspace??e.NONE;try{return e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,t.flip??!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premul??!1),a&&e.bindBuffer(e.PIXEL_UNPACK_BUFFER,null),s&&e.pixelStorei(e.UNPACK_ROW_LENGTH,0),i&&e.pixelStorei(e.UNPACK_SKIP_ROWS,0),l&&e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),typeof c=="number"&&c!==4&&e.pixelStorei(e.UNPACK_ALIGNMENT,4),typeof u=="number"&&u!==f&&e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f),n()}finally{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o),a&&e.bindBuffer(e.PIXEL_UNPACK_BUFFER,a),s&&e.pixelStorei(e.UNPACK_ROW_LENGTH,s),i&&e.pixelStorei(e.UNPACK_SKIP_ROWS,i),l&&e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),typeof c=="number"&&c!==4&&e.pixelStorei(e.UNPACK_ALIGNMENT,c),typeof u=="number"&&u!==f&&e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u)}}function dc(e){let t=new Map,n=new Map,r=e.getExtension("KHR_parallel_shader_compile")!==null,o=0,a=!1,s=(b,O)=>{let[E,P,C]=jf(O),q=(ie,De)=>{let Ne=e.createShader(ie);return Ne?(e.shaderSource(Ne,De),e.compileShader(Ne),Ne):null},te=q(e.VERTEX_SHADER,E),se=q(e.FRAGMENT_SHADER,P),H=te&&se?e.createProgram():null;H&&te&&se&&(e.attachShader(H,te),e.attachShader(H,se),C.forEach((ie,De)=>e.bindAttribLocation(H,De,ie)),e.linkProgram(H));let ne={key:b,use:O,program:H,v:te,f:se};return n.set(b,ne),ne},i=b=>{n.delete(b.key);let O=null;if(b.program&&b.v&&b.f){if(e.getProgramParameter(b.program,e.LINK_STATUS))O={program:b.program,uniforms:new Map,pass:-1,style:[NaN,NaN,NaN,NaN],ink:[NaN,NaN,NaN],clip:void 0,clipPass:-1,maskUnit:!1,drawn:!1,light:[0,0]};else if(!e.isContextLost()){let E=e.getShaderParameter(b.v,e.COMPILE_STATUS)?e.getShaderParameter(b.f,e.COMPILE_STATUS)?null:b.f:b.v;console.error(E?`OpenVFX: shader "${b.key}" failed to compile:
${e.getShaderInfoLog(E)??""}`:`OpenVFX: program "${b.key}" failed to link:
${e.getProgramInfoLog(b.program)??""}`)}}return b.v&&e.deleteShader(b.v),b.f&&e.deleteShader(b.f),!O&&b.program&&e.deleteProgram(b.program),(O||!e.isContextLost())&&t.set(b.key,O),O},l=b=>{let O=ar(b),E=t.get(O);return E!==void 0?E:i(n.get(O)??s(O,b))},c,u=[],f=new Float32Array(Math.max(Ie,3*He)),d=b=>{let O=Ro(),E={asked:0,built:0,failed:[],parallel:r,ms:0},P=b[Symbol.iterator](),C=new Set,q=[],te=new Set,se=r?Df:1,H=!1;return new Promise(ne=>{let ie=()=>{E.ms=Ro()-O,ne(E)},De=()=>{if(a){ie();return}if(e.isContextLost()){E.lost=!0,console.warn(`OpenVFX: the WebGL context was lost while the shaders were warming up, after ${E.asked} of them were asked for${q.length>0?` (being built then: ${q.map(ve=>ve.key).join(", ")})`:""}.`),ie();return}for(let ve=0;ve<q.length;ve+=1){let Le=q[ve];if(!Le)continue;let It=n.get(Le.key)!==Le;if(!It&&r&&Le.program&&!e.getProgramParameter(Le.program,Nf))continue;let Wn=It?t.get(Le.key):i(Le);Wn?(E.built+=1,Wn.drawn||u.push({use:Le.use,program:Wn})):E.failed.push(Le.key),q.splice(ve,1),ve-=1}for(let ve of te)n.has(ve)||(t.get(ve)||E.failed.push(ve),te.delete(ve));let Ne=Ro()+Cf;for(;!H&&n.size<se&&Ro()<Ne;){let ve;try{ve=P.next()}catch(It){console.warn(`OpenVFX: the list of programs to warm up stopped early: ${It instanceof Error?It.message:String(It)}`),ve={done:!0,value:void 0}}if(a){ie();return}if(ve.done){H=!0;break}let Le=ar(ve.value);if(!C.has(Le)){if(C.add(Le),E.asked+=1,t.has(Le)){t.get(Le)||E.failed.push(Le);continue}if(n.has(Le)){te.add(Le);continue}if(q.push(s(Le,ve.value)),!r)break}}H&&q.length===0&&te.size===0?ie():setTimeout(De,r&&(H||n.size>=se)?If:0)};setTimeout(De,0)})},h=(b,O)=>{let E=b.uniforms.get(O);return E===void 0&&(E=e.getUniformLocation(b.program,O),b.uniforms.set(O,E)),E},p=e.createVertexArray(),m=e.createBuffer(),y=e.createVertexArray(),g=e.createBuffer(),v=e.createVertexArray();e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,m);for(let b=0;b<5;b+=1)e.enableVertexAttribArray(b),e.vertexAttribDivisor(b,1);e.bindVertexArray(y),e.bindBuffer(e.ARRAY_BUFFER,g);for(let b=0;b<3;b+=1)e.enableVertexAttribArray(b),e.vertexAttribPointer(b,4,e.FLOAT,!1,He*4,b*16);e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null);let k=new Map,z=b=>{let O=`${b.family}|${b.weight}|${b.outline}|${b.text}`,E=k.get(O);if(E)return k.delete(O),k.set(O,E),E;let P=document.createElement("canvas"),C=P.getContext("2d");if(!C)return null;let q=`${b.weight} ${Mo}px ${b.family}`;C.font=q;let te=Math.ceil(Mo*(.2+b.outline));P.width=Math.max(4,Math.ceil(C.measureText(b.text).width)+te*2),P.height=Math.ceil(Mo*1.3)+te*2,C.font=q,C.textBaseline="middle",C.textAlign="center",C.lineJoin="round",b.outline>0&&(C.lineWidth=Mo*b.outline*2,C.strokeStyle="#000",C.strokeText(b.text,P.width/2,P.height/2)),C.fillStyle="#fff",C.fillText(b.text,P.width/2,P.height/2);let se=e.createTexture();if(!se)return null;e.bindTexture(e.TEXTURE_2D,se),$n(e,{flip:!1,premul:!1},()=>{e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,P)}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let H={texture:se,aspect:P.width/P.height};if(k.set(O,H),k.size>$f){let ne=k.keys().next().value,ie=ne===void 0?void 0:k.get(ne);ie&&ne!==void 0&&(e.deleteTexture(ie.texture),k.delete(ne))}return H},M=new Map,x=new WeakSet,w=b=>{let O=b.image;if(typeof O!="object"||O===null||x.has(O))return null;let E=M.get(O);if(E)return M.delete(O),M.set(O,E),E;let P=En(O),C=P?e.createTexture():null;if(!P||!C)return null;e.bindTexture(e.TEXTURE_2D,C);let q=!0;try{$n(e,{flip:!1,premul:!0,colorspace:e.NONE},()=>{e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,O)})}catch(se){q=!1,x.add(O);let H=se instanceof Error?se.message:String(se);console.warn(`OpenVFX: a picture could not be made into a texture and is skipped: ${H}`)}if(!q)return e.deleteTexture(C),null;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let te={texture:C,size:P};if(M.set(O,te),M.size>Vf){let se=M.keys().next().value,H=se===void 0?void 0:M.get(se);H&&se!==void 0&&(e.deleteTexture(H.texture),M.delete(se))}return te},S=0,R=0,L=0,W=0,F=new Float32Array(12),D=new Float32Array(9),B=new Float32Array(cc),N=new Float32Array(4),V,Z=null,A,_=null,Y=null,I,ae=new Map,J=(b,O)=>{e.activeTexture(e.TEXTURE3),O&&I===void 0&&(I=e.getParameter(e.TEXTURE_BINDING_2D),Y=e.getParameter(e.SAMPLER_BINDING),e.bindSampler(3,null));let E=ae.get(b);if(E)e.bindTexture(e.TEXTURE_2D,E);else{let P=e.createTexture();if(!P){e.activeTexture(e.TEXTURE0);return}E=P,e.bindTexture(e.TEXTURE_2D,E),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),$n(e,{flip:!1,premul:!1},()=>{e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,b.samples,b.particles*b.takes,0,e.RGBA,e.UNSIGNED_BYTE,b.bytes)}),ae.set(b,E)}e.activeTexture(e.TEXTURE0)},X=(b,O,E,P)=>{let C=O.clip??null,q=C?.mask?w(C.mask):null;if(C?.mask&&!q)return!1;let te=P?0:Ja(O);return te!==R&&(te===1?e.blendFuncSeparate(e.DST_COLOR,e.ZERO,e.ONE,e.ONE_MINUS_SRC_ALPHA):te===2?e.blendFuncSeparate(e.ONE_MINUS_DST_COLOR,e.ONE,e.ONE,e.ONE_MINUS_SRC_ALPHA):e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),R=te),(b.clip!==C||C!==null&&b.clipPass!==S)&&(oi(C??void 0,q?q.size:null,E.viewProj,F),e.uniform4fv(h(b,"uClipA"),F.subarray(0,4)),e.uniform4fv(h(b,"uClipB"),F.subarray(4,8)),e.uniform4fv(h(b,"uClipUv"),F.subarray(8,12)),b.clip=C,b.clipPass=S),C&&O.kind==="shape"&&O.screen&&(ai(E.viewProj,O.pos[2],D),e.uniformMatrix3fv(h(b,"uClipM"),!1,D)),q&&(b.maskUnit||(e.uniform1i(h(b,"uClipMask"),1),b.maskUnit=!0),V===void 0&&E.isolate&&(e.activeTexture(e.TEXTURE1),V=e.getParameter(e.TEXTURE_BINDING_2D),Z=e.getParameter(e.SAMPLER_BINDING),e.bindSampler(1,null)),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,q.texture),e.activeTexture(e.TEXTURE0)),!0},oe=(b,O,E,P)=>{e.useProgram(b.program),b.pass!==S&&(e.uniformMatrix4fv(h(b,"uViewProj"),!1,E.viewProj),b.pass=S);let C=(P?P.pixel:O.style[0])*(E.pixelRatio??1),q=P?P.edge:O.style[1],te=P?P.outline:O.style[2],se=b.style;(se[0]!==C||se[1]!==q||se[2]!==te||se[3]!==E.height)&&(se[0]=C,se[1]=q,se[2]=te,se[3]=E.height,e.uniform4f(h(b,"uStyle"),C,q,te,E.height));let H=P?P.ink:O.ink,ne=b.ink;(ne[0]!==H[0]||ne[1]!==H[1]||ne[2]!==H[2])&&(ne[0]=H[0],ne[1]=H[1],ne[2]=H[2],e.uniform4f(h(b,"uInk"),H[0],H[1],H[2],1));let ie=b.light;(ie[0]!==L||ie[1]!==W)&&(ie[0]=L,ie[1]=W,e.uniform4f(h(b,"uLight"),L,W,0,0))},he=(b,O,E)=>{let P=b.def.warp===!0;if(P&&(!E.scene||L===2))return;let C=l({kind:"shape",shape:b.def,blend:b.blend});if(!C||(oe(C,O,E,b.art),!X(C,b,E,P)))return;let q=0,te=0,se=b.c[11]??0;if(b.screen){let H=E.viewProj,ne=Math.abs((H[3]??0)*b.pos[0]+(H[7]??0)*b.pos[1]+(H[11]??0)*b.pos[2]+(H[15]??1))||1;if(se=(b.unit??0)*Math.hypot(H[1]??0,H[5]??0,H[9]??0)/ne,e.uniform4f(h(C,"uPos"),0,0,0,1),e.uniform3f(h(C,"uU"),1,0,0),e.uniform3f(h(C,"uV"),0,1,0),b.anchor){let ie=E.viewProj,[De,Ne,ve]=b.anchor,Le=(ie[3]??0)*De+(ie[7]??0)*Ne+(ie[11]??0)*ve+(ie[15]??1)||1;q=((ie[0]??0)*De+(ie[4]??0)*Ne+(ie[8]??0)*ve+(ie[12]??0))/Le,te=((ie[1]??0)*De+(ie[5]??0)*Ne+(ie[9]??0)*ve+(ie[13]??0))/Le}}else e.uniform4f(h(C,"uPos"),b.pos[0],b.pos[1],b.pos[2],0),e.uniform3f(h(C,"uU"),b.u[0],b.u[1],b.u[2]),e.uniform3f(h(C,"uV"),b.v[0],b.v[1],b.v[2]);e.uniform4fv(h(C,"uP0"),b.p.subarray(0,4)),e.uniform4fv(h(C,"uP1"),b.p.subarray(4,8)),e.uniform4fv(h(C,"uP2"),b.p.subarray(8,12)),e.uniform4fv(h(C,"uP3"),b.p.subarray(12,16)),e.uniform4fv(h(C,"uC0"),b.c.subarray(0,4)),e.uniform4fv(h(C,"uC1"),b.c.subarray(4,8)),e.uniform4f(h(C,"uC2"),b.c[8]??0,b.c[9]??0,b.c[10]??0,se),e.uniform4f(h(C,"uT"),b.t[0],b.t[1],b.t[2],b.t[3]),e.uniform4f(h(C,"uQ"),b.add,b.screen?E.width/Math.max(1,E.height):b.aspect,q,te),P&&E.scene&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,E.scene),e.uniform1i(h(C,"uScene"),0),e.uniform2f(h(C,"uViewport"),E.width,E.height)),e.bindVertexArray(v),e.drawArrays(e.TRIANGLES,0,6),C.drawn=!0,o+=1},ge=(b,O,E)=>{let P=z(b),C=l({kind:"text",blend:b.blend});if(!P||!C||(oe(C,O,E,b.art),!X(C,b,E,!1)))return;let q=P.aspect*1.3;e.uniform4f(h(C,"uPos"),b.pos[0],b.pos[1],b.pos[2],0),e.uniform3f(h(C,"uU"),b.u[0]*q,b.u[1]*q,b.u[2]*q),e.uniform3f(h(C,"uV"),b.v[0]*1.3,b.v[1]*1.3,b.v[2]*1.3),e.uniform4f(h(C,"uTint"),b.rgba[0],b.rgba[1],b.rgba[2],b.rgba[3]),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,P.texture),e.uniform1i(h(C,"uTex"),0),e.bindVertexArray(v),e.drawArrays(e.TRIANGLES,0,6),C.drawn=!0,o+=1},G=(b,O)=>{let E=u.shift();for(;E&&E.program.drawn;)E=u.shift();if(!E)return;let{use:P,program:C}=E;C.drawn=!0,e.useProgram(C.program);let te=P.kind==="shape"&&P.shape?.warp===!0?0:P.blend==="multiply"?1:P.blend==="screen"?2:0;if(te===1?e.blendFuncSeparate(e.DST_COLOR,e.ZERO,e.ONE,e.ONE_MINUS_SRC_ALPHA):te===2&&e.blendFuncSeparate(e.ONE_MINUS_DST_COLOR,e.ONE,e.ONE,e.ONE_MINUS_SRC_ALPHA),P.kind==="field")e.bindVertexArray(v),e.drawArraysInstanced(e.TRIANGLES,0,6,1);else if(P.kind==="marks"){e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,m),b<1&&e.bufferData(e.ARRAY_BUFFER,f.subarray(0,Ie),e.DYNAMIC_DRAW);for(let se=0;se<5;se+=1)e.vertexAttribPointer(se,4,e.FLOAT,!1,Ie*4,se*16);e.drawArraysInstanced(e.TRIANGLES,0,6,1)}else P.kind==="mesh"?(c??=Ya(e)).prime():P.kind==="ribbon"?(e.bindVertexArray(y),O<3&&(e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,f.subarray(0,3*He),e.DYNAMIC_DRAW)),e.drawArrays(e.TRIANGLES,0,3)):(P.kind==="text"&&P.font&&typeof document=="object"&&z({kind:"text",text:"0",...P.font,pos:[0,0,0],u:[1,0,0],v:[0,1,0],rgba:[1,1,1,1]}),e.bindVertexArray(v),e.drawArrays(e.TRIANGLES,0,6));te!==0&&e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA)},j,K=!1,be=b=>{let O=(te,se)=>{let H=e.createShader(te);return H?(e.shaderSource(H,se),e.compileShader(H),H):null},E=O(e.VERTEX_SHADER,si),P=O(e.FRAGMENT_SHADER,b),C=E&&P?e.createProgram():null;C&&E&&P&&(e.attachShader(C,E),e.attachShader(C,P),e.linkProgram(C));let q=C!==null&&e.getProgramParameter(C,e.LINK_STATUS);return C&&!q&&!e.isContextLost()&&console.warn(`OpenVFX: the light path is off, one of its programs did not build:
${P&&e.getShaderInfoLog(P)||e.getProgramInfoLog(C)||""}`),E&&e.deleteShader(E),P&&e.deleteShader(P),!C||!q?(C&&e.deleteProgram(C),null):{program:C,tex:e.getUniformLocation(C,"uTex"),texel:e.getUniformLocation(C,"uTexel"),k:e.getUniformLocation(C,"uK"),bloom:e.getUniformLocation(C,"uBloom")}},ee=()=>{if(j!==void 0)return j;if(e.isContextLost())return null;if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return j=null;let b=[be(sr.bright),be(sr.down),be(sr.up),be(sr.out)],[O,E,P,C]=b;if(!O||!E||!P||!C){for(let q of b)q&&e.deleteProgram(q.program);return e.isContextLost()?null:j=null}return j={bright:O,down:E,up:P,out:C,vao:e.createVertexArray(),layer:null,chain:[],drawn:!1}},Re=b=>{for(let O of b.layer?[b.layer,...b.chain]:b.chain)e.deleteFramebuffer(O.fbo),e.deleteTexture(O.texture);b.layer=null,b.chain.length=0},Be=(b,O)=>{let E=e.createTexture(),P=e.createFramebuffer();return E&&P&&(e.bindTexture(e.TEXTURE_2D,E),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,b,O,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,E,0),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE)?{fbo:P,texture:E,width:b,height:O}:(E&&e.deleteTexture(E),P&&e.deleteFramebuffer(P),null)},T=(b,O,E)=>{if(b.layer&&b.layer.width===O&&b.layer.height===E)return!0;Re(b),b.layer=Be(O,E);for(let P=0,C=O,q=E;b.layer&&P<Mf;P+=1){C=Math.max(1,C>>1),q=Math.max(1,q>>1);let te=Be(C,q);if(!te){Re(b);break}if(b.chain.push(te),Math.min(C,q)<=2)break}return b.layer?!0:(e.isContextLost()||(console.warn("OpenVFX: the light path is off, this context would not draw to a half-float target."),ue(),j=null),!1)},ue=()=>{if(j){Re(j);for(let b of[j.bright,j.down,j.up,j.out])e.deleteProgram(b.program);e.deleteVertexArray(j.vao)}},Q=b=>{for(let O of b.items)if(!(Ja(O)!==0||O.kind==="text")&&(O.kind!=="shape"||!O.screen&&O.def.warp!==!0))return!0;return!1},we=(b,O,E,P,C)=>{let q=(H,ne,ie,De,Ne)=>{e.bindFramebuffer(e.FRAMEBUFFER,ne.fbo),e.viewport(0,0,ne.width,ne.height),e.useProgram(H.program),e.bindTexture(e.TEXTURE_2D,ie.texture),e.uniform1i(H.tex,0),e.uniform2f(H.texel,1/ie.width,1/ie.height),e.uniform4f(H.k,De,Ne,0,0),e.drawArrays(e.TRIANGLES,0,3),o+=1},te=b.chain,se=te[0];if(e.bindVertexArray(b.vao),e.activeTexture(e.TEXTURE0),e.disable(e.BLEND),se){q(b.bright,se,O,Af,Ff);for(let H=1;H<te.length;H+=1){let ne=te[H-1],ie=te[H];ne&&ie&&q(b.down,ie,ne,0,0)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let H=te.length-1;H>0;H-=1){let ne=te[H],ie=te[H-1];ne&&ie&&q(b.up,ie,ne,.85,0)}}e.bindFramebuffer(e.DRAW_FRAMEBUFFER,C.draw),e.bindFramebuffer(e.READ_FRAMEBUFFER,C.read),e.viewport(C.viewport[0]??0,C.viewport[1]??0,C.viewport[2]??E.width,C.viewport[3]??E.height),e.enable(e.BLEND),e.blendFuncSeparate(e.ONE_MINUS_DST_COLOR,e.ONE,e.ZERO,e.ONE),e.useProgram(b.out.program),V===void 0&&E.isolate&&(e.activeTexture(e.TEXTURE1),V=e.getParameter(e.TEXTURE_BINDING_2D),Z=e.getParameter(e.SAMPLER_BINDING),e.bindSampler(1,null)),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,se?se.texture:O.texture),e.uniform1i(b.out.bloom,1),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,O.texture),e.uniform1i(b.out.tex,0),e.uniform2f(b.out.texel,1/O.width,1/O.height),e.uniform4f(b.out.k,se?Pf*P:0,Tf,1,zf),e.drawArrays(e.TRIANGLES,0,3),o+=1,e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),R=0},Rt=(b,O)=>{if(o=0,K=!1,a||e.isContextLost())return;S+=1;let E=j!=null&&!j.drawn;if(b.items.length===0&&u.length===0&&!E)return;let P=O.isolate?{program:e.getParameter(e.CURRENT_PROGRAM),vao:e.getParameter(e.VERTEX_ARRAY_BINDING),buffer:e.getParameter(e.ARRAY_BUFFER_BINDING),unit:e.getParameter(e.ACTIVE_TEXTURE),blend:e.isEnabled(e.BLEND),depth:e.isEnabled(e.DEPTH_TEST),cull:e.isEnabled(e.CULL_FACE),scissor:e.isEnabled(e.SCISSOR_TEST),src:e.getParameter(e.BLEND_SRC_RGB),dst:e.getParameter(e.BLEND_DST_RGB),srcA:e.getParameter(e.BLEND_SRC_ALPHA),dstA:e.getParameter(e.BLEND_DST_ALPHA)}:null,C=null,q=null;e.activeTexture(e.TEXTURE0),P&&(C=e.getParameter(e.TEXTURE_BINDING_2D),q=e.getParameter(e.SAMPLER_BINDING),e.bindSampler(0,null));let te=O.hdr!==void 0&&O.hdr>0?Math.min(2,O.hdr):0,se=te>0&&Q(b),H=se||E?ee():null,ne=null;H&&(ne={draw:e.getParameter(e.DRAW_FRAMEBUFFER_BINDING),read:e.getParameter(e.READ_FRAMEBUFFER_BINDING),viewport:e.getParameter(e.VIEWPORT)},e.activeTexture(e.TEXTURE0),T(H,Math.max(1,Math.round(O.width)),Math.max(1,Math.round(O.height)))||(H=null),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,ne.draw),e.bindFramebuffer(e.READ_FRAMEBUFFER,ne.read));let ie=H?H.layer:null;K=se&&ie!==null,e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),R=0,V=A=I=void 0,e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),b.markCount>0&&(e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,b.marks.subarray(0,b.markCount*Ie),e.DYNAMIC_DRAW)),b.vertCount>0&&(e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,b.verts.subarray(0,b.vertCount*He),e.DYNAMIC_DRAW)),L=K?1:0,W=K?Ef*te:0,Ct(b,O),H&&ie&&ne&&(e.bindFramebuffer(e.FRAMEBUFFER,ie.fbo),e.viewport(0,0,ie.width,ie.height),e.clearBufferfv(e.COLOR,0,Lf),K&&(L=2,Ct(b,O)),we(H,ie,O,te,ne),H.drawn=!0),L=0,W=0,u.length>0&&G(b.markCount,b.vertCount),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),P&&(A!==void 0&&(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,A),e.bindSampler(2,_),e.activeTexture(e.TEXTURE0)),I!==void 0&&(e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,I),e.bindSampler(3,Y),e.activeTexture(e.TEXTURE0)),V!==void 0&&(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,V),e.bindSampler(1,Z),e.activeTexture(e.TEXTURE0)),e.useProgram(P.program),e.bindVertexArray(P.vao),e.bindBuffer(e.ARRAY_BUFFER,P.buffer),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,C),e.bindSampler(0,q),e.activeTexture(P.unit),e.blendFuncSeparate(P.src,P.dst,P.srcA,P.dstA),P.blend||e.disable(e.BLEND),P.depth&&e.enable(e.DEPTH_TEST),P.cull&&e.enable(e.CULL_FACE),P.scissor&&e.enable(e.SCISSOR_TEST))},Ct=(b,O)=>{for(let E of b.items){let P=E.kind==="volume"&&E.sheet?E.sheet:E;if(!(L===2&&Ja(P)!==0))if(P.kind==="marks"||P.kind==="field"){let C=P.kind==="field"&&!!P.data[90],q=l({kind:P.kind,blend:P.blend,spatial:C});if(!q)continue;let te=P.tex?w(P.tex):null;if(P.tex&&!te||(oe(q,b,O,P.art),!X(q,P,O,!1)))continue;if(P.tex&&te){let H=Qa(B,P.tex,b.lights,b);if(H){e.activeTexture(e.TEXTURE2),O.isolate&&A===void 0&&(A=e.getParameter(e.TEXTURE_BINDING_2D),_=e.getParameter(e.SAMPLER_BINDING),e.bindSampler(2,null));let ne=w(H);ne?(e.bindTexture(e.TEXTURE_2D,ne.texture),e.uniform1i(h(q,"uSixWay"),2),B[3]=2):Qa(B,P.tex,b.lights,uc)}e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,te.texture),pa(P.tex,te.size,N),e.uniform4fv(h(q,"uTexUv"),N),e.uniform4fv(h(q,"uSheet[0]"),B)}if(P.kind==="field"){C&&(P.path&&J(P.path,O.isolate),e.uniform1i(h(q,"uPath"),P.path?3:0)),e.uniform4fv(h(q,"uField[0]"),P.data),e.bindVertexArray(v),e.drawArraysInstanced(e.TRIANGLES,0,6,P.count),P.path&&e.uniform1i(h(q,"uPath"),0),P.tex&&B[3]===2&&e.uniform1i(h(q,"uSixWay"),0),q.drawn=!0,o+=1;continue}e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,m);let se=Ie*4;for(let H=0;H<5;H+=1)e.vertexAttribPointer(H,4,e.FLOAT,!1,se,P.first*se+H*16);e.drawArraysInstanced(e.TRIANGLES,0,6,P.count),P.tex&&B[3]===2&&e.uniform1i(h(q,"uSixWay"),0),q.drawn=!0,o+=1}else if(P.kind==="ribbon"){let C=l({kind:"ribbon",blend:P.blend});if(!C||(oe(C,b,O,P.art),!X(C,P,O,!1)))continue;e.bindVertexArray(y),e.drawArrays(e.TRIANGLES,P.first,P.count),C.drawn=!0,o+=1}else if(P.kind==="mesh"){if(P.silhouette&&P.fallback){he({...P.fallback,art:P.art,clip:P.clip,blend:P.blend},b,O);continue}let C=l({kind:"mesh",blend:P.blend});if(!C||(oe(C,b,O,P.art),!X(C,P,O,!1)))continue;(c??=Ya(e)).draw(b,P,h(C,"uMesh[0]")),C.drawn=!0,o+=1}else P.kind==="volume"?he(P.fallback,b,O):P.kind==="shape"?he(P,b,O):ge(P,b,O)}R!==0&&(e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),R=0)};return{draw:Rt,warm:d,prepareHdr:()=>!a&&ee()!==null,get programs(){let b=j?fc:0;for(let O of t.values())O&&(b+=1);return b},get unprimed(){let b=j&&!j.drawn?fc:0;for(let O of u)O.program.drawn||(b+=1);return b},get calls(){return o},get lit(){return K},dispose(){if(!a){a=!0,u.length=0,ue(),j=null;for(let b of n.values())b.v&&e.deleteShader(b.v),b.f&&e.deleteShader(b.f),b.program&&e.deleteProgram(b.program);n.clear();for(let b of t.values())b&&e.deleteProgram(b.program);for(let b of k.values())e.deleteTexture(b.texture);for(let b of ae.values())e.deleteTexture(b);ae.clear();for(let b of M.values())e.deleteTexture(b.texture);M.clear(),t.clear(),k.clear(),c?.dispose(),e.deleteBuffer(m),e.deleteBuffer(g),e.deleteVertexArray(p),e.deleteVertexArray(y),e.deleteVertexArray(v)}}}}function es(e){let t=null;return{upload(n){if(t??=e.createTexture(),!t)return null;let r=e.getParameter(e.ACTIVE_TEXTURE);e.activeTexture(e.TEXTURE0);let o=e.getParameter(e.TEXTURE_BINDING_2D);e.bindTexture(e.TEXTURE_2D,t);try{$n(e,{flip:!0,premul:!0},()=>{e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n)}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}finally{e.bindTexture(e.TEXTURE_2D,o),e.activeTexture(r)}return t},dispose(){t&&e.deleteTexture(t),t=null}}}function hc(e){for(let t of e.items)if(t.kind==="shape"&&t.def.warp===!0)return!0;return!1}function pc(e,t,n=!0){let r=new Float32Array(16);return r[0]=2/e,r[5]=n?-2/t:2/t,r[10]=-1,r[12]=-1,r[13]=n?1:-1,r[15]=1,r}var mc=new WeakMap;var Wf=5e3,Po=new Map,Vn=new Map,Un=new Map;function Eo(e,t){e.delete(t),Po.set(t,Date.now()+Wf)}function bc(e,t){return!e.has(t)&&Date.now()>=(Po.get(t)??0)}function Bf(e,t){if(!t)return;let n=typeof t=="string"?t:"./vfx/paths",r=n+"/"+e;return bc(Vn,r)&&(Vn.set(r,null),fs([e],n).then(o=>{let a=o[e];a?(Vn.set(r,a),Po.delete(r)):Eo(Vn,r)}).catch(()=>Eo(Vn,r))),Vn.get(r)??void 0}async function Hf(e,t,n){let r=await fetch(e);if(!r.ok){r.status!==404&&Eo(Un,e);return}let o=await r.blob(),a;if(typeof createImageBitmap=="function")a=await createImageBitmap(o,{premultiplyAlpha:"premultiply"});else{a=new Image,a.src=URL.createObjectURL(o);try{await a.decode()}finally{URL.revokeObjectURL(a.src)}}a.width===t*64&&a.height===n*128?(Un.set(e,{image:a}),Po.delete(e)):"close"in a&&a.close()}function gc(e,t=Bf){let n=!e,r=!1,o=new WeakSet,a=!1,s=(l,c)=>o.has(l)?!0:a||!c()?!1:(a=!0,o.add(l),!0);function i(l,c,u,f){a=!1,l.needsSpatial&&e&&!r&&f()&&(r=!0,e().then(h=>{n=!h.failed.length&&!h.lost,h.lost&&(r=!1)},()=>{r=!1}));let d=!1;for(let h of l.items){if(h.kind==="field"&&u&&!h.path){let v=Yt[h.data[90]-2];if(!v)continue;let k=t(v,u);k&&s(k,f)&&(h.path=k,h.data[63]=k.particles,h.data[67]=k.takes)}let p=h.kind==="volume"?h.sheet:h;if(p?.kind!=="marks"||!p.tex)continue;let m=Za(p.tex);if(!m?.matter||(d=!0,!c||l.sheetLightLimit===0))continue;let y=mc.get(m.image);if(!y||m.sixWay)continue;bc(Un,y)&&(Un.set(y,null),Hf(y,m.columns,m.rows).catch(()=>Eo(Un,y)));let g=Un.get(y);g&&s(g,f)&&(m.sixWay=g)}return c||(l.sheetLightLimit=0),d?Math.min(l.sheetLightLimit??4,l.lights.length+(l.sheetLights?.length??0)):0}return{prepare:i,get pending(){return!n}}}var Rr=new Set,Sr,Ao;function yc(){if(Ao!==void 0)return Ao;let e=typeof document>"u"?void 0:document.timeline?.currentTime;return typeof e=="number"?e:void 0}function Gf(e){Sr=void 0,Ao=e;try{for(let t of[...Rr])if(Rr.delete(t))try{t(e)}catch(n){queueMicrotask(()=>{throw n})}}finally{Ao=void 0}}function qf(e){Rr.add(e),Sr??=requestAnimationFrame(Gf)}function Xf(e){Rr.delete(e),!Rr.size&&Sr!==void 0&&(cancelAnimationFrame(Sr),Sr=void 0)}function xc(e,t=!1){let n,r=!1;return{get disposed(){return r},start(){if(r)return()=>{};if(n)return n;let o=performance.now(),a=()=>{n===a&&(n=void 0,t?Xf(s):cancelAnimationFrame(i))},s=c=>{if(n===a){try{e(Math.max(0,Math.min(.1,(c-o)/1e3)))}catch(u){throw n===a&&(n=void 0),u}o=c,n===a&&l()}},i=0,l=()=>{t?qf(s):i=requestAnimationFrame(s)};return l(),n=a,a},dispose(){r=!0,n?.()}}}var ts=[[14,4,0,0,.25],[14,4,0,0,.5],[14,4,0,0,.75],[14,4,0,0,1],[14,4,0,2,1],[14,4,0,4,1],[14,4,0,8,1],[14,4,1,8,1],[20,3,3,8,1],[28,2,3,8,1],[40,1,16,14,1]];function Kf(e){if(e?.quality)return e.quality==="low"?4:e.quality==="mid"?8:9;if(typeof navigator<"u"){let t=navigator.deviceMemory;if(t&&t<=2||navigator.hardwareConcurrency<=2)return 4;if(t&&t<=4||navigator.hardwareConcurrency<=6||navigator.maxTouchPoints>0)return 8}return 9}function vc(e){let t=new cr(e),n,r=3,o=0,a=0,s=!1;return{get level(){return r},tick(i,l,c){if(l&&n===i)return;o=a=0,s=!1;let u=n===void 0?0:i-n;n=i,u>0&&u<250&&(r=r+t.step(u/1e3,r>0,r<c))},grant(i,l){return[Math.max(0,i-o),Math.max(0,l-a)]},spend(i,l){o+=i,a+=l},upload(){return s?!1:(s=!0,!0)}}}var Yf;function wc(e,t=()=>performance.now()){let n=e.governor,r=e.sharedGovernor!==!1&&typeof requestAnimationFrame=="function"&&n!==!1&&typeof n!="number",o=e.budget?.frameMs,a=o&&o>0?o:20,s=r?Yf??=vc(a):vc(a),i=e.quality??"auto",l=!1,c=!0,u=!0,f=!1,d=Kf(e.profile),h=()=>i==="lite"?3:i==="balanced"?5:i==="high"?9:i==="best"?10:l?3:d,p=()=>n===!0||n==="auto"||n===void 0&&i==="auto",m=()=>typeof n=="number"&&ts[n]?n:p()?Math.min(h(),c?3:s.level):h(),y=()=>i!=="lite"&&m()>=4;return{get world(){return y()},get groundContact(){return y()&&e.groundContact!==!1&&e.particles3d!==!1},get decals(){return y()&&e.decals!==!1},get contactShadows(){return y()&&(e.contactShadows??m()>=5)},get heatHaze(){return y()&&m()>=8&&e.heatHaze!==!1},get preset(){return i},set preset(g){i=g,c=u=!0},get level(){return m()},get adaptive(){return p()},get initial(){return c},get limits(){return ts[m()]},get spatial(){return e.particles3d??m()>=4},get paths(){return e.paths??m()>=4},get sixWay(){return e.sixWay??(m()===10||m()>=4&&!!e.lights)},get lights(){return e.budget?.sheetLights??(ts[m()][3]||4)},sample(g=1/0){l=g<200,c=u,u=!1,f=c,p()&&s.tick(r?yc()??t():t(),r,i==="best"?10:9)},grant(g,v){return r&&p()?s.grant(g,v):[g,v]},spend(g,v){r&&p()&&s.spend(g,v)},upload(){return f||p()&&!s.upload()?!1:(f=!0,!0)}}}function kc(e){let t=!0,n=e&&"isConnected"in e&&e.isConnected&&typeof IntersectionObserver=="function"?new IntersectionObserver(r=>{t=r[r.length-1]?.isIntersecting??!0}):void 0;if(n&&e&&"isConnected"in e){let r=e.getBoundingClientRect();t=r.bottom>0&&r.right>0&&r.left<innerWidth&&r.top<innerHeight&&r.width>0&&r.height>0,n.observe(e)}return{get visible(){return t&&(typeof document>"u"||!document.hidden)},dispose:()=>n?.disconnect()}}function*ns(e){for(let t of e)yield t.spatial?{...t,spatial:!1}:t}var ot=()=>null;function rs(e,t,n){return(2126*e+7152*t+722*n)/1e4}function Fo(e,t,n,r=!1){return(o,a,s,i)=>{let l=Math.max(0,Math.floor((o-s)*t)),c=Math.min(t,Math.ceil((o+s)*t)),u=Math.max(0,Math.floor((a-i)*n)),f=Math.min(n,Math.ceil((a+i)*n)),d=0,h=0;for(let p=u;p<f;p+=1)for(let m=l;m<c;m+=1){let y=(p*t+m)*4,g=e[y+3]??0;g&&(d+=rs(e[y]??0,e[y+1]??0,e[y+2]??0)*(r?255:g),h+=g)}return h>0?Math.min(1,d/(255*h)):null}}function Zf(e,t,n=1,r=1){return(o,a,s,i)=>e((t.a*o+t.c*a+t.e)/n,(t.b*o+t.d*a+t.f)/r,(Math.abs(t.a)*s+Math.abs(t.c)*i)/n,(Math.abs(t.b)*s+Math.abs(t.d)*i)/r)}function zo(e,t,n=!1,r=1,o=1){let a=n?1:-1;return Zf(e,{a:t[0]??0,b:a*(t[1]??0),c:t[4]??0,d:a*(t[5]??0),e:1+(t[12]??0),f:1+a*(t[13]??0)},2/r,2/o)}var Mr=class{at;current=ot;cold({time:t}){return this.at===void 0||t<this.at||t-this.at>.5||this.current===ot}due({time:t,options:n}){let r=n.backdropIntervalMs??200,o=Number.isFinite(r)?Math.max(100,Math.min(250,r)):200;return this.at===void 0||t<this.at||(t-this.at)*1e3+1e-6>=o}sample(t,n){return this.due(t)&&(this.at=t.time,this.current=n()),this.current}},To=class{snapshot=new Mr;sample(t,n){return this.snapshot.sample(t,()=>this.read(typeof n=="function"?n():n))}ctx;reset(){this.ctx=null}shrink(t,n=!1){try{if(!this.ctx){let o=typeof OffscreenCanvas=="function"?new OffscreenCanvas(64,40):document.createElement("canvas");o.width=64,o.height=40,this.ctx=o.getContext("2d",{willReadFrequently:n})}let r=this.ctx;return r?(r.imageSmoothingQuality="medium",r.clearRect(0,0,64,40),r.drawImage(t,0,0,64,40),r):null}catch{return this.reset(),null}}read(t){if(!t)return ot;try{if(typeof ImageData<"u"&&t instanceof ImageData){let r=new Uint8ClampedArray(10240),o=Math.min(8,Math.ceil(t.width/64)),a=Math.min(8,Math.ceil(t.height/40)),s=o*a;for(let i=0;i<40;i++)for(let l=0;l<64;l++){let c=0,u=0,f=0,d=0;for(let p=0;p<a;p++){let m=Math.floor((i+(p+.5)/a)*t.height/40);for(let y=0;y<o;y++){let g=Math.floor((l+(y+.5)/o)*t.width/64),v=(m*t.width+g)*4,k=t.data[v+3];c+=t.data[v]*k,u+=t.data[v+1]*k,f+=t.data[v+2]*k,d+=k}}let h=(i*64+l)*4;r[h]=c/(255*s),r[h+1]=u/(255*s),r[h+2]=f/(255*s),r[h+3]=d/s}return Fo(r,64,40,!0)}let n=this.shrink(t,!0);return n?Fo(n.getImageData(0,0,64,40).data,64,40):ot}catch{return this.ctx=null,ot}}};function Sc(e){let t=null,n=new Map;function r(m){let y=n.get(m);if(y)return y.fb;let g=e.createFramebuffer(),v=e.createRenderbuffer();return!g||!v||(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,g),e.bindRenderbuffer(e.RENDERBUFFER,v),e.renderbufferStorage(e.RENDERBUFFER,e.RGBA8,64*m,40*m),e.framebufferRenderbuffer(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,v),e.checkFramebufferStatus(e.DRAW_FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)?(e.deleteFramebuffer(g),e.deleteRenderbuffer(v),null):(n.set(m,{fb:g,color:v}),g)}let o=new Mr,a,s=null,i,l=!1;function c(){i&&e.deleteSync(i.fence),i=void 0}function u(m){if(o.cold(m)&&c(),i&&a){let y=e.clientWaitSync(i.fence,0,0);if(y===e.TIMEOUT_EXPIRED)return o.current;if(y===e.WAIT_FAILED)l=!0;else{let g=e.getParameter(e.PIXEL_PACK_BUFFER_BINDING);try{e.bindBuffer(e.PIXEL_PACK_BUFFER,s),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,a),o.current=i.probe}finally{e.bindBuffer(e.PIXEL_PACK_BUFFER,g)}}c()}return o.due(m)?void 0:o.current}function f(m,y,g,v,k=!1){if(!m||y<=0||g<=0||e.isContextLost())return ot;let z=e.getParameter(e.READ_FRAMEBUFFER_BINDING),M=e.getParameter(e.DRAW_FRAMEBUFFER_BINDING),x=e.getParameter(e.RENDERBUFFER_BINDING),w=e.isEnabled(e.SCISSOR_TEST),S=e.getParameter(e.PIXEL_PACK_BUFFER_BINDING),R=e.getParameter(e.PACK_ROW_LENGTH),L=e.getParameter(e.PACK_SKIP_ROWS),W=e.getParameter(e.PACK_SKIP_PIXELS);try{if(t??=e.createFramebuffer(),!t)return ot;if(e.bindFramebuffer(e.READ_FRAMEBUFFER,t),e.framebufferTexture2D(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0),e.checkFramebufferStatus(e.READ_FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)return ot;w&&e.disable(e.SCISSOR_TEST);let F=m===h?0:1;for(;F&&F<8&&y>=2*F*64&&g>=2*F*40;)F*=2;for(;F>=1;F/=2){let N=r(F);if(!N)return ot;e.bindFramebuffer(e.DRAW_FRAMEBUFFER,N),e.blitFramebuffer(0,0,y,g,0,0,64*F,40*F,e.COLOR_BUFFER_BIT,e.LINEAR),e.bindFramebuffer(e.READ_FRAMEBUFFER,N),y=64*F,g=40*F}a??=new Uint8Array(2560*4),R&&e.pixelStorei(e.PACK_ROW_LENGTH,0),L&&e.pixelStorei(e.PACK_SKIP_ROWS,0),W&&e.pixelStorei(e.PACK_SKIP_PIXELS,0);let D=Fo(a,64,40,!0),B=v?zo(D,v,!0):(N,V,Z,A)=>D(N,1-V,Z,A);if(k&&!l&&typeof e.fenceSync=="function"&&typeof e.clientWaitSync=="function"&&typeof e.getBufferSubData=="function"){let N=!s;if(s??=e.createBuffer(),s){e.bindBuffer(e.PIXEL_PACK_BUFFER,s),N&&e.bufferData(e.PIXEL_PACK_BUFFER,a.byteLength,e.STREAM_READ),e.readPixels(0,0,64,40,e.RGBA,e.UNSIGNED_BYTE,0);let V=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);return V?(c(),i={fence:V,probe:B},e.flush(),o.current):(l=!0,e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,a),B)}}return e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.readPixels(0,0,64,40,e.RGBA,e.UNSIGNED_BYTE,a),B}finally{t&&(e.bindFramebuffer(e.READ_FRAMEBUFFER,t),e.framebufferTexture2D(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0)),e.bindBuffer(e.PIXEL_PACK_BUFFER,S),R&&e.pixelStorei(e.PACK_ROW_LENGTH,R),L&&e.pixelStorei(e.PACK_SKIP_ROWS,L),W&&e.pixelStorei(e.PACK_SKIP_PIXELS,W),w&&e.enable(e.SCISSOR_TEST),e.bindRenderbuffer(e.RENDERBUFFER,x),e.bindFramebuffer(e.READ_FRAMEBUFFER,z),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,M)}}let d=new To,h=null;function p(m,y){if(!m||e.isContextLost())return ot;if(typeof ImageData<"u"&&m instanceof ImageData)return d.read(m);let g=d.shrink(m);if(!g)return ot;if(h??=e.createTexture(),!h)return d.read(m);let v=e.getParameter(e.TEXTURE_BINDING_2D);try{e.bindTexture(e.TEXTURE_2D,h),$n(e,{flip:!0,premul:!0},()=>{e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,g.canvas)})}catch{return d.reset(),ot}finally{e.bindTexture(e.TEXTURE_2D,v)}return f(h,64,40,void 0,y)}return{read:f,cached:u,sample(m,y,g){let v=u(m);if(v)return v;let k=!o.cold(m);return o.sample(m,()=>{let z=typeof y=="function"?y():y,M=g&&En(z);return M?f(g,M[0],M[1],void 0,k):p(z,k)})},stage(m,y){let g=!o.cold(m);return o.sample(m,()=>f(y.scene,y.width,y.height,y.viewProj,g))},dispose(){c(),s&&e.deleteBuffer(s),h&&e.deleteTexture(h),t&&e.deleteFramebuffer(t);for(let{fb:m,color:y}of n.values())e.deleteFramebuffer(m),e.deleteRenderbuffer(y);n.clear()}}}function Rc(e,t){let n=e.add;return n&&(e.add=r=>{let o=n(r);if(o.length>0)try{Promise.resolve(t(o)).catch(()=>{})}catch{}return o}),e}function Qf(e){let t=$t(e);if(!t)throw new Error(`mountCanvas: background ${JSON.stringify(e)} is not a colour ('#e9ecef', 'rgb(233, 236, 239)' or 0xe9ecef)`);return[t[0],t[1],t[2]]}function Mc(e,t){let n=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:!0});if(!n)throw new Error("OpenVFX needs WebGL2, which this browser or device does not provide.");let r=dc(n),o=wc(t),a=gc(()=>r.warm([{kind:"field",spatial:!0}])),s=kc(e),i=es(n),l=Sc(n),c=Rc(Dn({unit:48,...t,lights:t.lights||t.sixWay===!0||t.quality==="best",budget:{...t.budget,frameMs:void 0},yDown:!0,sceneImage:t.scene!==void 0}),x=>r.warm(ns(Ia({...t,effects:x,sceneImage:t.scene!==void 0},t.warm)))),u=r.warm(ns(Ia({...t,sceneImage:t.scene!==void 0},t.warm))),f=t.hdr??t.theme.hdr??0;f>0&&t.warm!==!1&&r.prepareHdr();let d=t.background,h=d===void 0||typeof d=="function"?null:Qf(d),p=typeof d=="function"?es(n):null,m=null,y=x=>{let w=En(x),S=w&&p?p.upload(x):null;if(m??=n.createFramebuffer(),!w||!S||!m)return null;n.bindFramebuffer(n.READ_FRAMEBUFFER,m),n.framebufferTexture2D(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,S,0),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null);let R=w[0]===e.width&&w[1]===e.height;return n.blitFramebuffer(0,0,w[0],w[1],0,0,e.width,e.height,n.COLOR_BUFFER_BIT,R?n.NEAREST:n.LINEAR),n.bindFramebuffer(n.FRAMEBUFFER,null),S},g=1,v=1,k=1,z=xc(x=>{M.paused||!s.visible||(c.update(x),M.render())},t.sharedGovernor!==!1),M={vfx:c,renderer:r,gl:n,canvas:e,warmed:u,paused:!1,get quality(){return o.preset},set quality(x){o.preset=x,c.options.lights=t.lights||t.sixWay===!0||x==="best"},get qualityLevel(){return o.level},hdr:f>0?f:0,resize(x,w,S){let R="clientWidth"in e?e:null;g=Math.max(1,x??(R?.clientWidth||e.width)),v=Math.max(1,w??(R?.clientHeight||e.height)),k=S??t.pixelRatio??(typeof devicePixelRatio=="number"?Math.min(2,devicePixelRatio):1);let L=Math.max(1,Math.round(g*k)),W=Math.max(1,Math.round(v*k));e.width!==L&&(e.width=L),e.height!==W&&(e.height=W)},render(){if(M.paused||!s.visible||z.disposed)return;n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,e.width,e.height);let x=typeof d=="function"?d():null,w=x?y(x):null;w||(n.clearColor(h?.[0]??0,h?.[1]??0,h?.[2]??0,h?1:0),n.clear(n.COLOR_BUFFER_BIT));let S=pc(g,v),R,L=c.needsBackdrop?h?()=>rs(...h):zo(l.sample(c,()=>x??(R=t.scene===d?null:t.scene?.()??null),w),S):null;o.sample(Math.min(g,v));let[,W]=o.grant(0,o.lights),F=c.frame(void 0,!1,{probe:L??void 0,sheetLightLimit:W,fieldScale:o.limits[4],deferSpatial:a.pending&&(o.spatial||!!o.paths),flatParticles:!o.spatial,skipPaths:!o.paths,lazyPaths:!!o.paths});o.spend(0,a.prepare(F,o.sixWay,o.paths,o.upload));let D=t.scene!==void 0&&hc(F),B=D&&!(w&&t.scene===d)?R===void 0?t.scene?.()??null:R:null;r.draw(F,{viewProj:S,width:e.width,height:e.height,pixelRatio:k,scene:D&&w&&t.scene===d?w:B?i.upload(B):null,hdr:M.hdr})},start:z.start,dispose(){z.disposed||(s.dispose(),z.dispose(),c.clear(),i.dispose(),p?.dispose(),m&&n.deleteFramebuffer(m),l.dispose(),r.dispose())}};return M.resize(),M}function Ec(e={}){let t=e.shake??12,n=e.zoom??.06,r=Math.max(.05,e.decay??.6),o=e.maxHitstop??120,a=new Ye(e.seed??1),s={x:0,y:0,zoom:1,frozen:!1},i=0,l=0,c=0,u=0,f=0,d=0,h=0,p=1,m=y=>{y.shake&&y.shake>0&&(i=Math.min(1.5,Math.max(i,y.shake)+Math.min(i,y.shake)*.3)),y.zoom&&y.zoom>0&&(l=Math.min(1.5,Math.max(l,y.zoom))),y.hitstop&&y.hitstop>0&&(c=Math.max(c,Math.min(o,y.hitstop)/1e3))};return{callbacks:{feel:m},add:m,update(y){let g=Math.max(0,Math.min(.1,y));if(s.frozen=c>0,c=Math.max(0,c-g),i=Math.max(0,i-g/r),l=Math.max(0,l-g/(r*.6)),i<=0)u=0,f=0,d=0,h=0,p=1,s.x=0,s.y=0;else{for(p+=g*30;p>=1;)p-=1,u=d,f=h,d=a.range(-1,1),h=a.range(-1,1);let v=t*i*Math.min(1,i*10);s.x=(u+(d-u)*p)*v,s.y=(f+(h-f)*p)*v}return s.zoom=1+n*l*l,s},reset(){i=0,l=0,c=0,s.x=0,s.y=0,s.zoom=1,s.frozen=!1}}}var Pc={id:"toon",title:"Toon",about:"Flat colour with hard edges, an ink outline and hand-drawn stepped timing. Suits cartoon, comic and casual games.",roles:{core:"#fffbe6",primary:"#ffb21e",secondary:"#ff6a2b",accent:"#35c8ff",dark:"#5b4a6b",light:"#ffffff",good:"#56d364",bad:"#f0483e",gold:"#ffd23f",ink:"#2a1b3d"},onLight:{core:"#ffcf3a",light:"#6fb8ea"},sprites:{spark:"triangle",mote:"disc",puff:"smoke",shard:"triangle",flare:"star"},edge:.02,outline:.16,glow:.1,fps:15,pixel:0,chunk:1.7,solid:1,motion:{speed:1,snap:.8},sound:{pitch:1.15,bright:1},font:{family:'"Arial Rounded MT Bold", "Trebuchet MS", "Microsoft YaHei", sans-serif',weight:900,outline:.22},styles:["cartoon","comic","cel-shaded","kawaii","storybook","flat","casual"]};window.OV={EFFECTS:[pl,xl,Sl,Al,zl,Ol,jl,Bl,ql,Yl,Jl,rc],createVfx:Dn,mountCanvas:Mc,createFeel:Ec,toon:Pc};})();
