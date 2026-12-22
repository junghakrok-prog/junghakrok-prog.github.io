const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as Oe,bT as Bn,j as G,cD as Ca,cG as Ki,e as $i,r as Zi,_ as Ji}from"./index-Chf65ywS.js";import{bM as Qi,bN as mo,bO as er,bP as ra,bQ as tr,bR as nr,bS as ti,bT as ni,bU as ns,bV as or,bW as ar,bX as sr,bY as ir,bZ as rr,b_ as oi,b$ as os,c0 as lr,c1 as as,c2 as cr,c3 as fr,c4 as ur,c5 as hr,c6 as dr,c7 as qa,c8 as at,c9 as Pa,ca as tn,cb as yn,cc as Eo,cd as pr,ce as ss,cf as Kn,cg as Zo,ch as is,ci as mr,cj as gr}from"./usePreviewWarm-D8MyimnS.js";import{V as Ct,D as Ln,k as ai,l as xr,L as nn,w as _o,ar as Cn,al as vr,I as ja,y as En,B as _t,F as bt,ay as Rn,x as wn,M as Rt,f as it,az as si,m as Jo,t as Xa,r as $n,s as Qo,J as Zn,aw as ii,aA as ri,X as Ua,ao as On,ap as Ya,R as fo,aB as li,ah as Jn,b as un,O as br,o as yr,aC as la,aD as ca,aE as wr,W as ci,aF as Mr,S as uo,a9 as fi,n as ea,aG as Sr,aH as rs,C as kr,aI as Ar,T as zr,a5 as ui,aJ as Cr,a2 as Pr,aK as jr}from"./vendor-three-Bqw9Q3Fk.js";import{n as ta,f as Ur,s as to,l as ls,a as hi,t as Ot,b as cn,c as di,i as ho,d as Fr}from"./siteSources-retry-hK1EKTHQ.js";import{l as fa,a as Ir,b as Br,s as on,h as pi,c as Rr,d as Dr,e as mi,f as Lr,g as Er,m as _r,t as Nr}from"./siteEnvironment-retry-DhxRyjfd.js";import{b as cs}from"./siteLocator-retry-DHybLmAY.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-DNANl50q.js";function Tr(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*r,a*t-i*r)*180/Math.PI}const No=new WeakMap;function gi(e,t){e.style.setProperty("--north",t+"deg")}function Vr(e,t){const r=No.get(e)||{};return r.node=t,No.set(e,r),r.angle!=null&&gi(t,r.angle),()=>{r.node===t&&(r.node=null)}}function Wr(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(Tr(r,n[0],n[2])*10)/10;let a=No.get(e);a||No.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&gi(a.node,i))}const Yn=new WeakMap,Et=new Ct,Hr=135;function Or(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Gr(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function qr(e){const t=Yn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function fs(e){const t=Yn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Xr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};Yn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const p=n.visibleRects[d];if(p.kind!=="road"&&u>=p.left-6&&u<=p.right+6&&h>=p.top-6&&h<=p.bottom+6)return p.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",c,!0)),Yn.get(e)===n&&Yn.delete(e)}}function us(e,t,r,n,i=16){const a=new Set,s=[];for(const f of e){const{name:l,half:o}=f;let{x:c,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),p=l.replace(/\s+/gu,"").toLowerCase();if(!a.has(p)){if(f.expanded){if(c<-24||c>t+24||u<4||u>r+24)continue;const g=Math.min(o+6,t/2),m=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),r-6);c=Math.max(g,Math.min(m,c)),u=Math.max(x,Math.min(r-6,u))}else if(c<o+5||c>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([g,m,x,b])=>c+o>g&&c-o<x&&u>m&&u-h<b))continue;if(!s.some(g=>Math.abs(c-g.x)<o+g.half+6&&Math.abs(u-g.y)<Math.max(d,g.gapY??34))&&(s.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(p),s.length>=i))break}}return s}function Yr([e,t,r],[n,i,a],s){const f=n-e,l=a-r;if(i<.75*Math.hypot(f,l))return!0;for(const{pts:o,H:c,owner:u}of s){const h=u?.H??c;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,p]=o.at(-1);for(const[g,m]of o){const x=g-d,b=m-p,v=f*b-l*x;if(Math.abs(v)>1e-8){const y=((d-e)*b-(p-r)*x)/v;if(y>0&&y<1&&t+y*(i-t)<h){const w=((d-e)*l-(p-r)*f)/v;if(w>=0&&w<=1)return!0}}d=g,p=m}}return!1}function Kr(e,t,r){const[n,i,a,s]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,s+4]}function $r(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[l,o]=e[a];f>r!=o>r&&t<(l-s)*(r-f)/(o-f)+s&&(n=!n)}return n}const hs=new WeakMap;function Zr(e){let t=hs.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);hs.set(e,t)}return t}function Jr([e,t,r],[n,i,a],s,f=2.5){const l=n-e,o=a-r,c=Math.hypot(l,o);if(c<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(r,a),p=Math.max(r,a);for(const g of s||[]){const{pts:m,H:x,owner:b}=g,[v,y,w,A]=Zr(g);if(w<u||v>h||A<d||y>p)continue;const k=b?.H??x;if(k<=Math.min(t,i)||b?.mesh?.visible===!1||$r(m,e,r))continue;let[M,S]=m.at(-1);for(const[z,C]of m){const F=z-M,P=C-S,L=l*P-o*F;if(Math.abs(L)>1e-8){const I=((M-e)*P-(S-r)*F)/L;if(I*c>f&&I<.98&&t+I*(i-t)<k){const E=((M-e)*o-(S-r)*l)/L;if(E>=0&&E<=1)return!0}}M=z,S=C}}return!1}function Qr([e,t,r],[n,i,a],s,f,l){let o=.01,c=.99;const u=[[e,n,0,s],[t,i,0,f],[r,a,0,l]];for(const[h,d,p,g]of u){const m=d-h;if(Math.abs(m)<1e-8){if(h<=p||h>=g)return!1;continue}let x=(p-h)/m,b=(g-h)/m;if(x>b&&([x,b]=[b,x]),o=Math.max(o,x),c=Math.min(c,b),o>=c)return!1}return!0}function el(e,t,r,n,i,a,s){let f=1/0,l=1/0,o=-1/0,c=-1/0,u=0;for(const y of[0,t])for(const w of[0,n])for(const A of[0,r]){if(Et.set(y,w,A).project(e),Et.z<-1||Et.z>1)continue;u++;const k=(Et.x+1)*i/2,M=(1-Et.y)*a/2;f=Math.min(f,k),o=Math.max(o,k),l=Math.min(l,M),c=Math.max(c,M)}Et.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(Et.x+1)*i/2,d=(1-Et.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,d-22/s,h+24/s,d+20/s];const p=i*.46,g=a*.44,m=Math.min(p,Math.max(44/s,o-f+14/s)),x=Math.min(g,Math.max(40/s,c-l+12/s)),b=(f+o)/2,v=(l+c)/2;return[b-m/2,v-x/2,b+m/2,v+x/2]}function tl({renderer:e,camera:t,w:r,d:n,h:i,scene:a},s,f,l){const o=e.domElement,c=Yn.get(o);if(!c)return;const{host:u}=c,h=!!l;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(c.expanded||"");if(c.signature===d&&c.layout===f&&c.width===o.width&&c.height===o.height)return;c.layout!==f&&(c.places=ta(s,r,n),c.nodeSizes.clear());const p=c.width!==o.width||c.height!==o.height;c.walking!==h&&(c.walking=h,u.setAttribute?.("data-walking",String(h)),c.nodeSizes.clear(),c.blockedCache=null),p&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:d,width:o.width,height:o.height});const g=u.clientWidth,m=u.clientHeight;if(!(g>0&&m>0))return;const x=u.getBoundingClientRect(),b=!!globalThis.__rot90,v=x[b?"height":"width"]/g||1,y=[...u.children],w=new Map;for(const B of y){const H=B.dataset?.place;H&&w.set(H,B)}const A=[],k=a?.userData?.__neoBounds?.topH||i||5;h||A.push(el(t,r,n,k,g,m,v));const M=u.parentElement?.querySelector?.(".ns-stamp");M&&M.offsetWidth>0&&A.push([M.offsetLeft-6,M.offsetTop-5,M.offsetLeft+M.offsetWidth+6,m]),A.push([0,0,g,Math.min(m*.12,46/v)],[0,m-42/v,g,m]);const S=typeof performance<"u"?performance.now():0;if(!c.blockedCache||S-c.blockedAt>220){const B=[],Z=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],oe=(x.width||g)*.85,Q=(x.height||m)*.85,ce=new Set,ye=Me=>{if(!Me||ce.has(Me)||Me===u||Me===o||Me===M||Me.contains?.(u)||Me.contains?.(o))return;ce.add(Me);const de=Me.getBoundingClientRect?.();de&&de.width>0&&de.height>0&&(de.width<oe||de.height<Q)&&B.push(Kr(x,de,b))};for(const Me of Z)ye(Me);for(const Me of[o?.parentElement,o?.parentElement?.parentElement])for(const de of Me?.children||[]){const Ue=de.getBoundingClientRect?.();Ue&&Ue.width>0&&Ue.height>0&&Ue.width<(x.width||g)*.55&&Ue.height<(x.height||m)*.35&&ye(de)}c.blockedCache=B,c.blockedAt=S}const z=[...A.map(B=>B.map(H=>H*v)),...c.blockedCache],C=[r/2-t.position.x,t.position.y,t.position.z-n/2],F=[t.position.x,t.position.y,t.position.z],P=c.expanded?[...c.places.filter(B=>B.name===c.expanded),...c.places.filter(B=>B.name!==c.expanded)]:c.places,L=[],I=[];for(const B of P){const H=h&&B.kind==="road",Z=f.baseAt?.(B.block,B.x,B.z)??0;if(!h&&B.kind==="road"&&Yr([B.x,Z+1,B.z],C,f.walls)||B.block&&!f.displayed(B.block))continue;const oe=w.get(B.name);if(!oe)continue;let Q=c.nodeSizes.get(oe);Q||(Q={w:oe.offsetWidth||64,h:oe.offsetHeight||26},c.nodeSizes.set(oe,Q));const ce=c.expanded===B.name,ye=H?[.06]:h?[Math.min(Math.max(B.height*.45,3.8),8.5),Math.max(3.6,B.height+1)]:B.height>14?[B.height+1.2,B.height*.55,B.height*.25]:[B.height>0?B.height+(B.kind==="park"?4:1.2):B.kind==="park"?4:B.kind==="road"?1:3.5];for(const[Me,de]of H?B.walkPoints:[[B.x,B.z],...B.near?[B.near]:[]]){if(H){const J=Math.hypot(Me-C[0],de-C[2]);if(J<3||J>28)continue}const Ue=r/2-Me,be=n/2+de;for(const J of ye){const we=J+(H?f.baseAt?.(null,Me,de)??0:Z),W=Math.hypot(Ue-t.position.x,we-t.position.y,be-t.position.z);if(h&&W>Hr||(h||t.position.y<k+6)&&Qr(F,[Ue,we,be],r,k,n)||(Et.set(Ue,we,be).project(t),Et.z>1||Et.z<-1))continue;const xe=(1+Et.x)*g/2,$=(1-Et.y)*m/2;if(!ce&&(xe<0||xe>g||$<0||$>m)||Jr([Me,we,de],C,f.walls,H?0:h?2.5:15))continue;const Fe=B.kind==="road"?1:Or(W,h,ce),Pe=Q.w*v*Fe/2,We=Q.h*v*Fe,Ie={...B,node:oe,x:xe*v,y:$*v,half:Pe,boxH:We,scaleFactor:Fe,camDist:W,expanded:ce};H?(Ie.y+=We/2,Ie.score=Math.abs(xe/g-.5)+Math.abs($/m-.68)+Math.abs(W-9)*.015,I.push(Ie)):L.push(Ie)}}}const E=Gr(g*v,m*v,h),T=us(L,g*v,m*v,z,E);if(I.length&&T.length<E){I.sort((H,Z)=>H.score-Z.score);const B=z.concat(T.map(H=>[H.x-H.half-6,H.y-H.boxH-6,H.x+H.half+6,H.y+6]));T.push(...us(I,g*v,m*v,B,1))}const _=new Map;for(const B of T)_.set(B.node,B);const N=[];for(const B of y){const H=_.get(B);if(!H){B.style.visibility="hidden";continue}B.style.visibility="visible";const Z=Math.round(H.x/v*2)/2,oe=Math.round(H.y/v*2)/2,Q=H.scaleFactor??1;B.style.transform=Q===1?`translate(${Z}px,${oe}px) translate(-50%, -100%)`:`translate(${Z}px,${oe}px) translate(-50%, -100%) scale(${Q})`;const ce=H.expanded||H.camDist<=140?1:Math.max(.86,Math.round((1-(H.camDist-140)*.14/450)*100)/100);if(B.style.opacity=ce===1?"":String(ce),!b&&Number.isFinite(x.left)&&Number.isFinite(x.top))N.push({name:H.name,kind:H.kind,left:x.left+H.x-H.half,right:x.left+H.x+H.half,top:x.top+H.y-H.boxH,bottom:x.top+H.y});else if(b&&typeof B.getBoundingClientRect=="function"){const ye=B.getBoundingClientRect();N.push({name:H.name,kind:H.kind,left:ye.left,right:ye.right,top:ye.top,bottom:ye.bottom})}}c.visibleRects=N}function nl({camera:e,renderer:t,w:r,d:n,h:i,scene:a,canApproach:s},f,l,o,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:p}=t.domElement.getBoundingClientRect();if(!(d>0&&p>0))return!1;const g=a.userData.__neoBounds?.topH||i||4,m=new Ct;let x=1/0,b=-1/0,v=1/0,y=-1/0;for(const k of[0,r])for(const M of[0,g])for(const S of[0,n]){if(m.set(k,M,S).project(e),!(m.z>=-1&&m.z<=1))return!1;const z=u+d*(1+(c?m.y:m.x))/2,C=h+p*(1+(c?m.x:-m.y))/2;x=Math.min(x,z),b=Math.max(b,z),v=Math.min(v,C),y=Math.max(y,C)}if(b-x>d*.46||y-v>p*.46)return!1;const w=(l-(x+b)/2)/Math.max(22,(b-x)*.55),A=(o-(v+y)/2)/Math.max(22,(y-v)*.55);return w*w+A*A<=1&&s?.(l,o)!==!1}function ol(e,t,r){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const c=t();!c||o.target!==c.element||!c.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:c,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){s(o);const c=n;if(i(),!c||!o.isPrimary||o.button!==0||o.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const l={pointerdown:a,pointermove:s,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,c]of Object.entries(l))e.addEventListener(o,c,{capture:!0,passive:!0});return()=>{i();for(const[o,c]of Object.entries(l))e.removeEventListener(o,c,!0)}}const al={spring:"04",summer:"07",autumn:"10",winter:"01"},sl=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Vn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:f}=e,l=i==="now"?r.slice(0,10):r.slice(0,5)+al[i]+"-15",o=a==="now"?r.slice(11,16):a,c=h=>Qi({...n,date:l,time:h,bearing:s});let u=c(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?sl(+l.slice(5,7)):i,weather:f?.weather||e.weather}}function il(e,t,r,n=globalThis){let i=!1,a,s,f;const l=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=r=a=s=f=null)},o=c=>{if(i)return;const u=r;l(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||n.document?.hidden)return o(c);f=c,c.detail.then(h=>{i||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),l}const rl={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ll(e,t,r,n,i){const a=e[t-1],s=e[t];let f=a[0]+r*(s[0]-a[0]),l=a[1]+r*(s[1]-a[1]),o=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&o<n;c+=i){const[u,h]=e[c],d=Math.hypot(u-f,h-l);if(!d)continue;const p=Math.min(n-o,d);f+=(u-f)*p/d,l+=(h-l)*p/d,o+=p}return{x:f,y:l,length:o}}function cl({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=p=>ll(e.points,t,r/n,50,p),s=a(-1),f=a(1),l=s.length+f.length,o=f.x-s.x,c=f.y-s.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,c)<.9*l)return;const u=i.elevation(f.x,f.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const h=Math.atan2(o*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function fl(e,t,r){const n=Ur(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",rl[i.surface],i.lanes&&i.lanes+"차로",a,cl(n,r)].filter(Boolean).join(" · ")}const ul={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},To={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Vt=[0,0];function Vo(e,t){return G.jsxs(G.Fragment,{children:[e&&G.jsxs("span",{children:[G.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",G.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",G.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&G.jsxs("span",{children:[G.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",G.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function hl({shown:e,children:t,overlap:r,canvas:n}){const[i,a]=Oe.useState(!1);Oe.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=Oe.useRef(null);Bn.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),c=o.parentElement,h=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const g=c.getBoundingClientRect(),m=h.getBoundingClientRect().top;if(!g.height)return;const x=(g.bottom-m+8)*c.offsetHeight/g.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},p=new ResizeObserver(d);return p.observe(c),p.observe(h),d(),()=>p.disconnect()},[n]),Oe.useEffect(()=>{const o=s.current;let c;const u=()=>{clearTimeout(c),o.open&&(c=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(c),o.removeEventListener("toggle",u)}},[]),Oe.useEffect(()=>{function o(c){const u=s.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return G.jsx("div",{className:"ns-origin",children:G.jsxs("details",{ref:s,className:r?"ns-attention":void 0,children:[G.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),G.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&G.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),G.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+To[e.forecast.weather]:To[e.weather]+" 예시"]}),t,G.jsx("strong",{children:"자료 출처"}),G.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&G.jsxs("span",{children:[G.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&G.jsxs("span",{children:[G.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&G.jsxs(G.Fragment,{children:[" · ",G.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&G.jsxs("span",{children:[G.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",G.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",G.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&G.jsxs("span",{children:[G.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",G.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&G.jsxs(G.Fragment,{children:[" · ",G.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&G.jsx(oi,{}),e.osm&&!f&&G.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Vo(f,e.forecast),e.terrain?.partial&&G.jsx("span",{children:"지형 일부 누락"}),e.terrain&&G.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function dl({canvas:e,action:t,onPress:r}){const n=Oe.useRef(null),[i,a]=Oe.useState(null);return Bn.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const l=new MutationObserver(f);return l.observe(s,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),Bn.useLayoutEffect(()=>i?Vr(e,n.current):void 0,[e,i]),i&&Ca.createPortal(G.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:r,children:G.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>G.jsx("b",{style:{"--turn":f*90+"deg"},children:G.jsx("i",{children:s})},s)),G.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[G.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),G.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function pl({category:e}){switch(e){case"station":return G.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[G.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),G.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return G.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[G.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),G.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return G.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[G.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),G.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return G.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:G.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function ml({canvas:e,state:t,dimensions:r,onWake:n}){const i=Oe.useRef(null),[a,s]=Oe.useState(null),f=a?.data===t?.data?a?.name:null,l=Oe.useRef(t?.data),o=Oe.useRef(n);Bn.useLayoutEffect(()=>{l.current=t?.data,o.current=n}),Bn.useLayoutEffect(()=>Xr(e,i.current,{onExpand:h=>s(h?{data:l.current,name:h}:null)}),[e]),$i(!!f,()=>{fs(e),s(null)},{esc:!0}),Bn.useLayoutEffect(()=>{f||fs(e),qr(e),o.current?.()},[e,f,t,r]);const c=Oe.useMemo(()=>ta(t,...r),[t,r]),u=Oe.useMemo(()=>c.filter((h,d)=>c.findIndex(p=>p.name===h.name)===d),[c]);return G.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",p=!d&&f===h.name;return G.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":p?"true":void 0,children:d?h.name:G.jsxs(G.Fragment,{children:[G.jsx(pl,{category:h.category}),G.jsx("em",{className:"ns-place-name",children:p?h.name:h.shortName||h.name}),p?G.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?G.jsx("small",{children:h.range}):null]})},h.name)})})}function gl({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:a}){const[s,f]=i,l=Oe.useMemo(()=>ti(e,n,t,s,f),[e,n,t,s,f]),o=Oe.useMemo(()=>ni(e,a,t),[e,a,t]),c=hr(e),u=e.roads.filter(b=>b.bridge),[h,d]=Oe.useState(null),p=dr(e,n,t,s,f),g=b=>b.map(([v,y])=>v+","+-y).join(" "),m=Oe.useRef(null),x=b=>{const v=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.current.getScreenCTM().inverse()),y=[Math.round(v.x),-Math.round(v.y)];if(qa(e,y))return d(e);d(null),r(y)};return G.jsxs(G.Fragment,{children:[G.jsxs("div",{className:"ns-plan",children:[G.jsxs("svg",{ref:m,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:b,east:v,north:y,south:w},A)=>G.jsx("rect",{x:b,y:-y,width:v-b,height:y-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+A)),e.land?.map((b,v)=>G.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+g(y)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),e.roads.map((b,v)=>!b.bridge&&G.jsx("polyline",{points:g(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),u.length>0&&G.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,v)=>G.jsx("polyline",{points:g(b.points),strokeWidth:b.width+1.8,stroke:cs.edge},"edge"+v)),u.map((b,v)=>G.jsx("polyline",{"data-bridge":"",points:g(b.points),strokeWidth:b.width,stroke:cs.deck},"deck"+v))]}),e.buildings.map((b,v)=>G.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+g(y)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),G.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[G.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),G.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),G.jsx("circle",{r:"2",fill:"white"})]}),G.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[G.jsx("text",{x:"110",y:"-69",children:"↑ N"}),G.jsx("text",{x:"-120",y:"70",children:"50 m"}),G.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),G.jsx("div",{className:"ns-credit",children:Vo(!0,!1)})]}),(l.building||l.road||l.bridge)&&G.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&G.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),G.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&G.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&G.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),G.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),G.jsxs("div",{className:"nr-row",children:[G.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),G.jsx("button",{type:"button",onClick:()=>{d(null),r(Vt)},children:"중심 복원"})]})]})}function $h({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:a,active:s,hidden:f,close:l,clearRef:o,onLight:c,photoMode:u}){const[h,d]=Oe.useState(""),[p,g]=Oe.useState([]),[m,x]=Oe.useState(mo),b=!!m.city&&!h.trim(),v=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),y=Oe.useRef(null);Oe.useEffect(()=>()=>y.current?.abort(),[s,n]);const[w,A]=Oe.useState(null),[k,M]=Oe.useState(null),[S,z]=Oe.useState(Vt),[C,F]=Oe.useState(null),P=Oe.useMemo(()=>er(k,S),[k,S]),[L,I]=Oe.useState("now"),[E,T]=Oe.useState("now"),[_,N]=Oe.useState("clear"),[B,H]=Oe.useState(null),[Z,oe]=Oe.useState(!0),Q=Oe.useMemo(()=>to(P,S,B),[P,S,B]),ce=Q??B??180,ye=Oe.useMemo(()=>fl(P,S,w),[P,S,w]),[Me,de]=Oe.useState(null),[Ue,be]=Oe.useState(""),[J,we]=Oe.useState(""),[W,xe]=Oe.useState(null),[$,Fe]=Oe.useState(null),[Pe,We]=Oe.useState(null),Ie=Oe.useRef(null),Ge=Oe.useRef(null),Ze=Oe.useRef(null),[Je,_e]=Oe.useState(!1);Bn.useImperativeHandle(t,()=>he);function nt(j,D=$){const V=j.read();j.overview(D)&&(Ze.current||(Ze.current=V),_e(!0))}function ht(j){return!Ze.current||!j?.move(Ze.current)?!1:(Ze.current=null,_e(!1),!0)}Oe.useEffect(()=>{if(!(!Je||f||u||!$?.data))return ol(window,()=>a.current?.review,ht)},[a,Je,f,u,$?.data]);const $e=()=>a.current?.review,X=ra.address||!!n,fe=()=>{y.current?.abort(),Ie.current?.abort(),Ie.current=null,we("")};function ge(){ht($e()),fe(),Fe(null),We(null),$e()?.site.apply(null)}Oe.useEffect(()=>{if(!$?.data)return;const j=a.current?.review?.element;if(!j)return;const D=()=>{const V=a.current?.review;V?.element===j&&We(V.site.summary())};return j.addEventListener("neo-site-layout",D),D(),()=>j.removeEventListener("neo-site-layout",D)},[a,$?.data]),Oe.useEffect(()=>{o.current=ge}),Oe.useEffect(()=>{u&&ht(a.current?.review)},[a,u]),Oe.useEffect(()=>()=>{o.current=null,Ie.current?.abort()},[o]);function ne(j){ue(),d(j),y.current=lr(j,m,n,D=>{!D[0].exact&&(!D[0].regional||D[0].lot)&&g(D)})}function ue(){ge(),H(null),F(null),g([]),M(null),A(null),z(Vt),de(null),be("")}function O(j){ue(),F(j),m.province||d(j.label||j.latitude.toFixed(6)+", "+j.longitude.toFixed(6))}async function ae(j,D){fe();const V=new AbortController;Ie.current=V,we(j),be("");try{const ee=await D(V.signal);V.signal.aborted||ee()}catch(ee){V.signal.aborted||be(ee instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ee.message||"지금은 불러올 수 없습니다.")}finally{Ie.current===V&&fe()}}async function he(j,D,V,ee,te,me){r?.();const ve={...j,bearing:to(j.data)??180,season:"now",day:"now",offset:Vt,weather:"clear"},Le=await tr($e,te,pe=>pe.site.apply(Vn(ve)));if(te.aborted||!Le)return;const{pin:q,regional:se}=ve;(ve.data?.extra?.length||ve.data?.places?.length&&ta(ve,...Le.dimensions).some(pe=>pe.kind!=="road"&&pe.distance<100))&&nt(Le,ve),me&&e?.(me),x(V),H(null),z(Vt),d(V.province?ee:D||q.latitude.toFixed(6)+", "+q.longitude.toFixed(6)),F({...q,addressPin:ve.addressPin,regional:se,osm:ve.osm,officialAddress:ve.officialAddress}),oe(!se),M(ve.data),A(ve.terrain),de(ve.forecast),Fe(ve),We(Le.site.summary()),c(Le.light()),be(se?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":ve.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":ve.data?!ve.detail&&!ve.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function R(){if(ue(),x(mo),d(""),!navigator.geolocation)return be("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");ae("위치 확인 중",async()=>{const j=await new Promise((ee,te)=>navigator.geolocation.getCurrentPosition(ee,()=>te(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),D=as(j.coords.latitude+", "+j.coords.longitude);if(!D)throw new Error("국내 위치만 지원합니다.");const V=cr(D,j.coords.accuracy);return()=>{V.exact?(F(V),d(D.latitude+", "+D.longitude)):g([V]),be(V.label+" · 지도에서 위치를 확인해 주세요.")}})}function U(j){const D=j||h;Ge.current?.querySelector('input[type="search"]')?.blur();const V=!m.province&&as(D,{allowCenter:!1});if(V)return O(V);ue(),ae("주소 찾는 중",async ee=>{const te=await fr(D,ee,n,m),[me]=te;if(te.length===1&&!me.confirmPlace&&!me.regional&&!me.missingRoads?.length&&(me.source!=="Esri_KR"||me.singleBuilding)){const ve=await fa(me,ee,L==="now"&&E==="now"&&_==="clear",!0,!0);return()=>{F(me),M(ve.data),oe(!0),A(ve.terrain),de(ve.forecast),ze({...ve,offset:Vt,bearing:to(ve.data)??180,season:L,day:E,weather:_})}}return()=>{g(te),te.length?te[0].warning&&!(te[0].lot&&te[0].verifyOnMap)?be(te[0].warning):te[0].regional&&!b&&be("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):be("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Y(j){xe(null),ae("현장 이동 중",async D=>{const V=await fa(j,D,L==="now"&&E==="now"&&_==="clear",!0,!0);return()=>{F(j),oe(!0),z(Vt),M(V.data),A(V.terrain),de(V.forecast),x(mo),g([]),d(j.label||j.latitude.toFixed(6)+", "+j.longitude.toFixed(6)),ze({...V,offset:Vt,bearing:B??to(V.data)??180,season:L,day:E,weather:_})}})}function K(){ae("주변 지도 읽는 중",async j=>{const[D,V]=await Promise.allSettled([Ir(C,j),Br(C,{signal:j})]);if(D.status==="rejected")throw D.reason;const ee=D.value,te=[];return ur(ee)?(V.status==="rejected"&&te.push("먼 지형은 불러오지 못했습니다."),()=>{M(ee),A(V.value||null),oe(!0),z(Vt),S!==Vt&&de(null),be(te.join(" "))}):()=>be(ee.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ie=C&&nr(C,S);function re(){ge(),de(null),ae("예보 확인 중",async j=>{const D=await ls(ie,{signal:j,accepted:!0});return()=>{de(D),T("now"),I("now")}})}Oe.useEffect(()=>{s||fe()},[s]);function Ce(){if(!C&&(h.trim()||m.province||p.length)){if(!p.length)return U();const D=Ge.current?.querySelector(".ns-options");D?.scrollIntoView({block:"nearest"}),D?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!k&&!Me&&!$)return ae("선택한 현장 불러오는 중",async D=>{const V=await fa(C,D,C.regional||L==="now"&&E==="now"&&_==="clear",!1,!0);return()=>{M(V.data),oe(!C.regional),A(V.terrain),de(V.forecast),ze({...V,osm:V.osm||C.osm,offset:Vt,bearing:to(V.data,Vt,B)??B??180,season:L,day:E,weather:_})}});if(Me&&Me.expiresAt<=Date.now())return de(null),be("예보가 만료되었습니다. 다시 조회해 주세요.");const j={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:os(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:ie||{latitude:36.8,longitude:127},bearing:ce,season:L,day:E,weather:_,data:Z?P:null,terrain:Z?w:null,offset:S,forecast:Me};$?.detail&&j.data&&$.data===j.data&&$.offset===j.offset&&$.pin?.latitude===j.pin.latitude&&$.pin?.longitude===j.pin.longitude&&$.forecast===j.forecast&&$.terrain===j.terrain&&$.season===j.season&&$.day===j.day&&$.weather===j.weather&&(j.detail=$.detail),ze(j)}function ze(j){const D=$e();if(!D)return be("3D 화면을 준비 중입니다.");try{const V=Vn(j);D.site.apply(V),j.data&&(!$?.data||Je&&(j.data!==$.data||j.offset!==$.offset||j.bearing!==$.bearing))&&nt(D,j),j.data||ht(D),Fe(j),We(D.site.summary()),c(D.light()),j.detail&&Ie.current&&(Ie.current=null,we("")),l()}catch{ge(),be("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Oe.useEffect(()=>{if(!$?.detail||s)return;let j=!1;const D=il($.detail,()=>a.current?.review?.site,({forecast:V,terrain:ee,data:te=$.data,detail:me=null})=>{if(j||!a.current?.review)return;const ve={...$,detail:me,forecast:V,terrain:ee,data:te};try{a.current.review.site.apply(Vn(ve),!0),te!==$.data&&(M(te),We(a.current.review.site.summary())),de(V),A(ee),Fe(ve),me||be(V?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const Le={...$,detail:me};a.current.review.site.apply(Vn(Le)),Fe(Le),be(me?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{j=!0,D()}},[a,$,s]),Oe.useEffect(()=>{if(!$)return;const j=new AbortController;let D=!1;async function V(){if(!(document.hidden||D||j.signal.aborted)){D=!0;try{let te=$;if($.forecast)try{const me=await ls($.pin,{signal:j.signal,accepted:!0});if(j.signal.aborted)return;(me.time!==$.forecast.time||me.expiresAt!==$.forecast.expiresAt)&&(te={...$,forecast:me},Fe(te),de(ve=>ve===$.forecast?me:ve))}catch{if(j.signal.aborted)return;if(de(null),$.data){const me={...$,forecast:null};a.current?.review?.site.apply(Vn(me)),Fe(me),be("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else ht(a.current?.review),Fe(null),a.current?.review?.site.apply(null),be("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(te.day==="now"||te!==$)&&a.current?.review?.site.apply(Vn(te),!0)}catch{ht(a.current?.review),Fe(null),be("현장을 다시 적용해 주세요.")}finally{D=!1}}}const ee=setInterval(V,6e4);return document.addEventListener("visibilitychange",V),()=>{clearInterval(ee),j.abort(),document.removeEventListener("visibilitychange",V)}},[a,$]);const Be=(j,D,V,ee)=>G.jsx("div",{className:"ns-choices",role:"group","aria-label":j,children:Object.entries(D).map(([te,me])=>G.jsx("button",{type:"button","aria-pressed":String(V)===te,onClick:()=>ee(te),children:me},te))}),[De,Ne]=$e()?.dimensions||[],He=Oe.useMemo(()=>$?.data?.full&&De&&Ne?ti($.data,$.bearing,$.offset,De,Ne):null,[$,De,Ne]),le=Pe?.cutRoads||He?.road,Se=Pe?.omitted||He?.building,Ye=Pe?.cutBridges||He?.bridge,Ke=Ye?le?"도로·교량":"교량":"도로",ft=Oe.useMemo(()=>ni($?.data,$?.addressPin,$?.offset),[$]),Te=$e()?.bounds(),rt=!!($&&C&&!u&&!$.regional&&!f&&!J);return Oe.useEffect(()=>(ns(rt?()=>xe([{...$.pin,label:"현재 현장",addressPin:$.addressPin,osm:$.osm,officialAddress:$.officialAddress}]):null),()=>ns(null)),[rt,$]),G.jsxs(G.Fragment,{children:[W&&$&&!f&&G.jsx(or,{api:a,bearing:$.bearing,points:W,initialIndex:0,onPick:Y,onClose:()=>xe(null)}),$?.data?.places?.length>0&&!u&&Te&&$e().element.parentElement&&Ca.createPortal(G.jsx(ml,{canvas:$e().element,state:$,dimensions:$e().dimensions,onWake:()=>$e()?.site?.wake?.()}),$e().element.parentElement),$&&!f&&Te&&$e().element.parentElement&&Ca.createPortal(G.jsxs("div",{className:"ns-stamp","data-bearing":$.bearing,"data-buildings":$.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Te.width-24)+"px"},children:[$.data&&!u&&G.jsx(dl,{canvas:$e().element,action:Je?"내 건물 확대":"주변 조감도",onPress:()=>Je?ht($e()):nt($e())}),G.jsxs(hl,{canvas:$e().element,shown:$,overlap:!!(le||Ye||Se),children:[$.data?.missing||$.data?.truncated||!$.data&&$.emptyMap?G.jsx("span",{className:"ns-risk",children:$.emptyMap?"지도 자료 없음":$.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,le||Ye||Se?G.jsx("span",{className:"ns-risk",children:le||Ye?Ke+" 겹침 가능 · "+(Se?"건물 겹침 가능":Ye?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ft?G.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),$e().element.parentElement),s&&G.jsxs("div",{className:"ns-editor",ref:Ge,children:[G.jsxs("div",{className:"nr-row",children:[G.jsx("b",{children:"현장 위치"}),$?.data&&!u&&G.jsx("button",{type:"button",onClick:()=>{Je?ht($e()):nt($e()),l()},children:Je?"내 건물 확대":"주변 조감도"}),G.jsx("button",{type:"button",onClick:R,children:"내 위치"})]}),G.jsx(ar,{region:m,onChange:j=>{ue(),x(j),d("")}}),G.jsxs("div",{className:"ns-search",children:[G.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:sr(m),onKeyDown:j=>{j.key==="Enter"&&!j.nativeEvent.isComposing&&(h.trim()||b)&&!J&&(j.preventDefault(),U())},onChange:j=>ne(j.target.value)}),G.jsx(Ki,{label:"주소",disabled:!!J,onText:j=>ne(ir(j))},JSON.stringify([m.province,m.city,m.town,J,h])),!v&&G.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!J,onClick:()=>U(),children:b?"지도":X?"검색":"위치 설정"})]}),p.length>0&&G.jsx(rr,{api:a,bearing:B,openMap:b&&p[0]?.regional,points:p,onPick:O,onDirect:Y,editor:!0,onAlternate:j=>{const D=m.town&&(!/[읍면]$/.test(m.town)||m.village)?j.number:j.address;d(D),U(D)}}),(m.province||p[0]?.regional||C?.regional)&&G.jsx(oi,{}),p[0]?.source==="OpenStreetMap"&&Vo(!0,!1),G.jsxs("details",{children:[G.jsx("summary",{children:"주소로 위치 찾기"}),G.jsx("small",{children:ra.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),G.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),G.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),G.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:j=>{const D=j.target.files[0];D&&(ue(),i(null),ae("주소록 확인 중",async()=>{if(D.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const V=JSON.parse(await D.text());if(!Array.isArray(V)||!V.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(V),be("주소록 "+V.length+"건을 열었습니다.")}}))}})]}),C&&G.jsxs(G.Fragment,{children:[G.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),G.jsxs("div",{className:"nr-grid two",children:[!C.regional&&G.jsx("button",{type:"button",disabled:!!J,onClick:K,children:"주변 지도 보기"}),ra.weather&&G.jsx("button",{type:"button",disabled:!!J,onClick:re,children:"현재 예보 조회"})]})]}),J&&G.jsx("div",{role:"status",children:J}),Ue&&G.jsx("div",{role:"status",className:"ns-notice",children:Ue}),k&&G.jsxs(G.Fragment,{children:[De&&Ne?G.jsx(gl,{addressPin:os(C),data:P,offset:S,setOffset:j=>{fe(),de(null),z(j)},bearing:ce,dimensions:[De,Ne]}):G.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&G.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",G.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),G.jsxs("label",{children:[G.jsx("input",{type:"checkbox",checked:Z,onChange:j=>oe(j.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),G.jsxs("b",{children:["건물 정면",Q!=null&&" · 도로 평행 "+Math.round(ce*10)%3600/10+"°"]}),G.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[Q!=null&&G.jsx("button",{type:"button","aria-pressed":B==null,onClick:()=>H(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((j,D)=>G.jsx("button",{type:"button","aria-pressed":(Q==null?ce:B)===D*90,onClick:()=>H(D*90),children:j},j))]}),ye&&G.jsx("small",{className:"ns-street",children:ye}),k&&Q==null&&G.jsxs("label",{children:["도로 방향 미확인 · ",ce,"° ",G.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ce,onChange:j=>H(+j.target.value)})]}),G.jsx("b",{children:"계절과 시간"}),Be("계절",{now:"현재",...ul},L,j=>{I(j),de(null)}),Be("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},E,T),G.jsx("b",{children:"날씨"}),Be("날씨",To,Me?"":_,j=>{N(j),de(null)}),Me&&G.jsxs("div",{className:"ns-forecast",children:[G.jsxs("b",{children:[To[Me.weather]," · ",Me.temperature," °C · 풍속 ",Me.wind," m/s"]}),G.jsxs("small",{children:[Me.time.replace("T"," ")," 한국 시각부터 ",Me.periodHours,"시간 예보 · 강수량 ",Me.precipitation,"mm"]}),Vo(!1,!0)]}),G.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Z&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Pe&&$?.data===P&&Z&&$.bearing===ce&&$.offset===S&&G.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Pe.buildings,"개",Pe.illustrated?" · 대장 면적 기반 배치 추정 "+Pe.illustrated+"개":""," · 겹친 윤곽 ",Pe.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Pe.cutRoads,"곳",Pe.cutBridges?" · 교량 "+Pe.cutBridges+"곳":""]}),G.jsxs("div",{className:"ns-actions",children:[G.jsx("button",{type:"button",onClick:()=>{ue(),x(mo),i(null),d(""),T("now"),I("now"),N("clear"),c($e()?.light()),l()},children:"기본 복원"}),G.jsx("button",{type:"button",disabled:!!J,onClick:Ce,children:"3D에 적용"})]})]})]})}function xl(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,f=1/0,l=-1/0;for(const c of i.points){if(!Number.isFinite(c?.[0])||!Number.isFinite(c?.[1])){a=NaN;break}a=Math.min(a,c[0]),s=Math.max(s,c[0]),f=Math.min(f,c[1]),l=Math.max(l,c[1])}if(!(s-a>=6&&l-f>=6&&s-a<=250&&l-f<=250))continue;const o=Math.hypot(Math.max(a-t,t-s,0),Math.max(f-r,r-l,0));o<130&&n.push({dist:o,box:[(a+s)/2,(f+l)/2,(s-a)/2,(l-f)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const vl=.2126,bl=.7152,yl=.0722,ds=Array.from({length:12},(e,t)=>{const r=t*Math.PI/6;return[Math.cos(r),Math.sin(r)]}),go=Array.from({length:18},(e,t)=>{const r=t*Math.PI/18;return[Math.cos(r),Math.sin(r)]}),ps=Array.from({length:9},(e,t)=>{const r=t*Math.PI/9;return[Math.cos(r),Math.sin(r)]});function Wt(e){return e<0?0:e>1?1:e}function At(e,t,r){return e<t?t:e>r?r:e}function St(e,t,r){return e+(t-e)*r}function Gn(e,t,r){const n=Wt((r-e)/(t-e));return n*n*(3-2*n)}function ms(e,t,r){return vl*e+bl*t+yl*r}function wl(e,t,r){let n=1e4;for(let i=0;i<8;i++){const a=e?.[i];if(!a||!(a[2]>0)||!(a[3]>0))continue;const s=Math.abs(t-a[0])-a[2],f=Math.abs(r-a[1])-a[3];n=Math.min(n,Math.hypot(Math.max(s,0),Math.max(f,0))+Math.min(Math.max(s,f),0))}return n}function Ml(e,t,r,n,i){const a=Math.max(i,0),s=a*a;let f=1e4;for(let l=0;l<8;l++){const o=t?.[l];if(!o)continue;const c=o[2]*o[2]+o[3]*o[3];if(!(c>=.01))continue;const u=r-o[0],h=n-o[1],d=Wt((u*o[2]+h*o[3])/c),p=u-o[2]*d,g=h-o[3]*d;f=Math.min(f,p*p+g*g)}return Math.max(1-Gn(900,1600,s),1-Gn(100,256,f))}function Sl(e,t=[],r=[]){if(!e||!t?.length)return null;let n=1/0,i=-1/0,a=1/0,s=-1/0;for(let f=0;f<8;f++){const l=t[f];!l||!(l[2]>0)||!(l[3]>0)||(n=Math.min(n,l[0]-l[2]-48),i=Math.max(i,l[0]+l[2]+48),a=Math.min(a,l[1]-l[3]-48),s=Math.max(s,l[1]+l[3]+48))}for(let f=0;f<8;f++){const l=r?.[f];if(!l||!(l[2]*l[2]+l[3]*l[3]>=.01))continue;const o=Math.min(l[0],l[0]+l[2]),c=Math.max(l[0],l[0]+l[2]),u=Math.min(l[1],l[1]+l[3]),h=Math.max(l[1],l[1]+l[3]);n=Math.min(n,o-24),i=Math.max(i,c+24),a=Math.min(a,u-24),s=Math.max(s,h+24)}return n=Math.max(n,e.west),i=Math.min(i,e.east),a=Math.max(a,e.south),s=Math.min(s,e.north),i-n>=4&&s-a>=4?{west:n,east:i,south:a,north:s}:null}function Bo(e,t,r,n){let i=1/0,a=0;for(let s=0;s<ps.length;s++){const[f,l]=ps[s];let o=1/0,c=-1/0,u=1/0,h=-1/0;for(let x=0;x<e.length;x++){const b=e[x],v=b%t,y=(b-v)/t,w=(v+.5)*r,A=(y+.5)*n,k=w*f+A*l,M=-w*l+A*f;k<o&&(o=k),k>c&&(c=k),M<u&&(u=M),M>h&&(h=M)}const d=c-o+r*.85,p=h-u+n*.85,g=Math.min(d,p),m=Math.max(d,p);g<i&&(i=g),m>a&&(a=m)}return{minW:i,maxL:a}}function kl(e,t,r,n,i){const a=t*r,s=new Uint8Array(e),f=new Uint8Array(a),l=new Int32Array(a);let o=0,c=0;const u=p=>{!s[p]&&!f[p]&&(f[p]=1,l[c++]=p)};for(let p=0;p<t;p++)u(p),u((r-1)*t+p);for(let p=0;p<r;p++)u(p*t),u(p*t+t-1);for(;o<c;){const p=l[o++],g=p%t,m=(p-g)/t;g>0&&u(p-1),g+1<t&&u(p+1),m>0&&u(p-t),m+1<r&&u(p+t)}const h=n*i,d=[];for(let p=0;p<a;p++){if(s[p]||f[p])continue;const g=[];for(o=0,c=0,f[p]=1,l[c++]=p;o<c;){const m=l[o++],x=m%t,b=(m-x)/t;g.push(m),x>0&&!s[m-1]&&!f[m-1]&&(f[m-1]=1,l[c++]=m-1),x+1<t&&!s[m+1]&&!f[m+1]&&(f[m+1]=1,l[c++]=m+1),b>0&&!s[m-t]&&!f[m-t]&&(f[m-t]=1,l[c++]=m-t),b+1<r&&!s[m+t]&&!f[m+t]&&(f[m+t]=1,l[c++]=m+t)}if(g.length*h<=8.5){const{minW:m}=Bo(g,t,n,i);if(m<=1.85)for(let x=0;x<g.length;x++)s[g[x]]=1,d.push(g[x])}}return d}function xo(e,t,r,n,i,a){n.fill(0);const s=t*r;for(let f=0;f<s;f++){if(!e[f]||n[f])continue;let l=0,o=0;const c=[];for(n[f]=1,i[o++]=f;l<o;){const u=i[l++],h=u%t,d=(u-h)/t;c.push(u);for(let p=-1;p<=1;p++){const g=d+p;if(!(g<0||g>=r))for(let m=-1;m<=1;m++){if(!m&&!p)continue;const x=h+m;if(x<0||x>=t)continue;const b=g*t+x;e[b]&&!n[b]&&(n[b]=1,i[o++]=b)}}}a(c)}}function vo(e,t,r,n=1){let i=new Float32Array(e),a=new Float32Array(t*r);for(let s=0;s<n;s++){for(let f=0;f<r;f++){const l=f*t;for(let o=0;o<t;o++){const c=o>0?o-1:0,u=o+1<t?o+1:t-1;a[l+o]=.25*i[l+c]+.5*i[l+o]+.25*i[l+u]}}for(let f=0;f<r;f++){const l=(f>0?f-1:0)*t,o=f*t,c=(f+1<r?f+1:r-1)*t;for(let u=0;u<t;u++)i[o+u]=.25*a[l+u]+.5*a[o+u]+.25*a[c+u]}}return i}function gs({bounds:e,hallBoxes:t=[],yardEdges:r=[],roadCast:n=[0,0],cellM:i=.5,sampleSrgb:a}={}){if(!e||typeof a!="function"||!t?.length)return null;const{west:s,east:f,south:l,north:o}=e,c=f-s,u=o-l;if(!(c>=4&&u>=4))return null;const h=Math.max(.48,Math.min(.85,Math.max(i||.5,Math.max(c,u)/512))),d=Math.max(8,Math.round(c/h)),p=Math.max(8,Math.round(u/h)),g=c/d,m=u/p,x=d*2,b=p*2,v=g*.5,y=m*.5,w=n?.[0]||0,A=w-(n?.[1]||0),k=new Float32Array(x*b),M=new Float32Array(x*b),S=new Float32Array(x*b),z=new Float32Array(x*b);for(let j=0;j<b;j++){const D=o-(j+.5)*y,V=j*x;for(let ee=0;ee<x;ee++){const te=s+(ee+.5)*v,me=a(te,D),ve=Wt(me[0]),Le=Wt(me[1]-w),q=Wt(me[2]-A),se=V+ee;M[se]=ve,S[se]=Le,z[se]=q,k[se]=ms(ve,Le,q)}}const C=d*p,F=new Float32Array(C),P=new Float32Array(C),L=new Float32Array(C),I=new Float32Array(C),E=new Float32Array(C),T=new Float32Array(C),_=new Float32Array(C),N=new Float32Array(C);for(let j=0;j<p;j++){const D=o-(j+.5)*m,V=j*2*x,ee=V+x;for(let te=0;te<d;te++){const me=s+(te+.5)*g,ve=te*2,Le=V+ve,q=Le+1,se=ee+ve,pe=se+1,ke=.25*(M[Le]+M[q]+M[se]+M[pe]),Ae=.25*(S[Le]+S[q]+S[se]+S[pe]),je=.25*(z[Le]+z[q]+z[se]+z[pe]),Re=k[Le],et=k[q],ot=k[se],Ve=k[pe];let Qe=Re,qe=-1;for(const vt of[et,ot,Ve])vt>=Qe?(qe=Qe,Qe=vt):vt>qe&&(qe=vt);const Ee=j*d+te;F[Ee]=ke,P[Ee]=Ae,L[Ee]=je,I[Ee]=.25*(Re+et+ot+Ve),E[Ee]=.5*(Qe+qe);const lt=Math.max(ke,Ae,je),mt=Math.min(ke,Ae,je),ct=Gn(.035,.095,(Ae-Math.max(ke,je))/Math.max(.08,Ae));T[Ee]=(1-Gn(.1,.22,lt-mt))*(1-ct);const yt=wl(t,me,D);_[Ee]=yt,N[Ee]=Ml(t,r,me,D,yt)}}const B=(d>>1)+2,H=(p>>1)+2,Z=new Float32Array(B*H),oe=new Float32Array(B*H),Q=new Float32Array(B*H),ce=new Float32Array(B*H),ye=new Float32Array(36),Me=new Int32Array(36);for(let j=0;j<H;j++){const D=At(j*2,0,p-1);for(let V=0;V<B;V++){const ee=At(V*2,0,d-1),te=D*d+ee,me=j*B+V,ve=_[te];let Le=0;for(const q of[3.5,7.5,11.5])for(let se=0;se<12;se++){const pe=Math.round(ee+ds[se][0]*q/g),ke=Math.round(D-ds[se][1]*q/m);if(pe<0||pe>=d||ke<0||ke>=p)continue;const Ae=ke*d+pe,je=_[Ae];if(!(je>1.8||je>ve+1))continue;let Re=Le++;const et=I[Ae];for(;Re>0&&ye[Re-1]>et;)ye[Re]=ye[Re-1],Me[Re]=Me[Re-1],Re--;ye[Re]=et,Me[Re]=Ae}if(Le>=3){ce[me]=ye[Math.min(Le-1,Math.floor(Le*.72))];const q=Math.max(1,Math.ceil(Le*.45));let se=0,pe=0,ke=0,Ae=0;for(let je=0;je<q;je++){const Re=Me[je],et=.05+Gn(.05,.14,ye[je]);se+=F[Re]*et,pe+=P[Re]*et,ke+=L[Re]*et,Ae+=et}Z[me]=se/Ae,oe[me]=pe/Ae,Q[me]=ke/Ae}else Z[me]=F[te],oe[me]=P[te],Q[me]=L[te],ce[me]=I[te]}}let de=new Float32Array(C),Ue=new Float32Array(C),be=new Float32Array(C);const J=new Float32Array(C),we=new Float32Array(C);for(let j=0;j<p;j++){const D=j*.5,V=Math.floor(D),ee=D-V,te=Math.min(H-1,V+1);for(let me=0;me<d;me++){const ve=me*.5,Le=Math.floor(ve),q=ve-Le,se=Math.min(B-1,Le+1),pe=V*B+Le,ke=V*B+se,Ae=te*B+Le,je=te*B+se,Re=j*d+me;de[Re]=St(St(Z[pe],Z[ke],q),St(Z[Ae],Z[je],q),ee),Ue[Re]=St(St(oe[pe],oe[ke],q),St(oe[Ae],oe[je],q),ee),be[Re]=St(St(Q[pe],Q[ke],q),St(Q[Ae],Q[je],q),ee),we[Re]=St(St(ce[pe],ce[ke],q),St(ce[Ae],ce[je],q),ee)}}de=vo(de,d,p,1),Ue=vo(Ue,d,p,1),be=vo(be,d,p,1);for(let j=0;j<C;j++)J[j]=ms(de[j],Ue[j],be[j]);const W=(j,D,V)=>{const ee=(D-s)/v-.5,te=(o-V)/y-.5,me=Math.floor(ee),ve=Math.floor(te),Le=ee-me,q=te-ve,se=At(me,0,x-1),pe=At(me+1,0,x-1),ke=At(ve,0,b-1),Ae=At(ve+1,0,b-1),je=ke*x,Re=Ae*x;return St(St(j[je+se],j[je+pe],Le),St(j[Re+se],j[Re+pe],Le),q)},xe=new Uint8Array(C),$=[[-1,-.5,0,.5,1],[-2,-1.5,-1,-.5,0],[0,.5,1,1.5,2]],Fe=[.88,1,1.14],Pe=[-.5,-.25,0,.25,.5],We=41,Ie=.22,Ge=20,Ze=new Float32Array(We),Je=new Float32Array(We),_e=new Float32Array(We),nt=(j,D)=>{const V=D/Ie+Ge,ee=At(Math.floor(V),0,We-2),te=Wt(V-ee);return j[ee]+(j[ee+1]-j[ee])*te};for(let j=0;j<p;j++){const D=o-(j+.5)*m;for(let V=0;V<d;V++){const ee=j*d+V;if(N[ee]<=.005||T[ee]<=.22||E[ee]<.42)continue;let te=I[ee];for(let Le=-2;Le<=2;Le++){const q=j+Le;if(!(q<0||q>=p))for(let se=-2;se<=2;se++){const pe=V+se;pe>=0&&pe<d&&I[q*d+pe]<te&&(te=I[q*d+pe])}}if(E[ee]-te<.024)continue;const me=s+(V+.5)*g;let ve=!1;for(let Le=0;Le<go.length&&!ve;Le++){const[q,se]=go[Le],pe=-se,ke=q;for(let Ae=0;Ae<$.length&&!ve;Ae++){const je=$[Ae];for(let Re=0;Re<We;Re++){const et=(Re-Ge)*Ie,ot=me+q*et,Ve=D+se*et,Qe=W(k,ot+pe*je[0],Ve+ke*je[0]),qe=W(k,ot+pe*je[1],Ve+ke*je[1]),Ee=W(k,ot+pe*je[2],Ve+ke*je[2]),lt=W(k,ot+pe*je[3],Ve+ke*je[3]),mt=W(k,ot+pe*je[4],Ve+ke*je[4]);Ze[Re]=.2*(Qe+qe+Ee+lt+mt),Je[Re]=.5*(Qe+qe),_e[Re]=.5*(lt+mt)}for(let Re=0;Re<Fe.length&&!ve;Re++){const et=Fe[Re],ot=.5*et;for(let Ve=0;Ve<Pe.length&&!ve;Ve++){const Qe=Pe[Ve]*et;for(const qe of[0,-1,1,-2,2]){const Ee=Qe+qe*et,lt=nt(Ze,Ee-et),mt=nt(Ze,Ee),ct=nt(Ze,Ee+et);if(Math.min(lt,mt,ct)<.43||Math.max(lt,mt,ct)-Math.min(lt,mt,ct)>.21)continue;const yt=nt(Ze,Ee-3*ot),vt=nt(Ze,Ee-ot),Mt=nt(Ze,Ee+ot),Dt=nt(Ze,Ee+3*ot);if(lt-yt<.012||lt-vt<.012||mt-vt<.012||mt-Mt<.012||ct-Mt<.012||ct-Dt<.012)continue;const Gt=nt(Je,Ee-et),qt=nt(Je,Ee),an=nt(Je,Ee+et),gt=nt(Je,Ee-ot),Nt=nt(Je,Ee+ot);if(Math.min(Gt-gt,qt-gt,qt-Nt,an-Nt)<.008)continue;const Xt=nt(_e,Ee-et),Pn=nt(_e,Ee),ia=nt(_e,Ee+et),tt=nt(_e,Ee-ot),st=nt(_e,Ee+ot);if(Math.min(Xt-tt,Pn-tt,Pn-st,ia-st)>=.008){ve=!0;break}}}}}}ve&&(xe[ee]=1)}}const ht=new Uint8Array(C);for(let j=0;j<p;j++)for(let D=0;D<d;D++)if(xe[j*d+D])for(let V=-3;V<=3;V++){const ee=j+V;if(!(ee<0||ee>=p))for(let te=-3;te<=3;te++)te*te+V*V<=10&&D+te>=0&&D+te<d&&(ht[ee*d+D+te]=1)}const $e=new Uint8Array(C),X=new Uint8Array(C);for(let j=0;j<C;j++){if(ht[j]||N[j]<=.005||_[j]<.32||T[j]<=.34)continue;const D=E[j],V=D-J[j];D>=.48&&V>=.085&&($e[j]=1,D>=.57&&V>=.155&&(X[j]=1))}const fe=new Uint8Array(C),ge=new Int32Array(C),ne=new Uint8Array(C),ue=g*m;xo($e,d,p,fe,ge,j=>{if(!j.some(ee=>X[ee]))return;const{minW:D}=Bo(j,d,g,m),V=j.length*ue;if(D>6.4||V>115&&D>4.8)for(let ee=0;ee<j.length;ee++){const te=j[ee],me=E[te]-we[te];me>=.13&&(ne[te]=me>=.18?2:1)}else for(let ee=0;ee<j.length;ee++)ne[j[ee]]=2});const O=new Uint8Array(C);xo(ne,d,p,fe,ge,j=>{if(j.some(D=>ne[D]===2))for(let D=0;D<j.length;D++)O[j[D]]=1});const ae=new Uint8Array(C);for(let j=0;j<p;j++)for(let D=0;D<d;D++)if(O[j*d+D])for(let V=-1;V<=1;V++){const ee=j+V;if(!(ee<0||ee>=p))for(let te=-1;te<=1;te++){const me=D+te;if(me<0||me>=d)continue;const ve=ee*d+me;!ht[ve]&&N[ve]>.005&&T[ve]>.28&&(ae[ve]=1)}}const he=new Uint8Array(x*b);for(let j=0;j<p;j++){const D=j*2*x,V=D+x;for(let ee=0;ee<d;ee++){const te=j*d+ee;if(!ae[te])continue;const me=Math.max(.41,J[te]+.065),ve=ee*2;k[D+ve]>=me&&(he[D+ve]=1),k[D+ve+1]>=me&&(he[D+ve+1]=1),k[V+ve]>=me&&(he[V+ve]=1),k[V+ve+1]>=me&&(he[V+ve+1]=1)}}const R=kl(he,x,b,v,y),U=new Uint8Array(O),Y=new Float32Array(k);for(let j=0;j<R.length;j++){const D=R[j],V=D%x,ee=(D-V)/x,te=V>>1,me=ee>>1,ve=me*d+te;U[ve]=1;let Le=.75;for(let q=-2;q<=2;q++){const se=At(me+q,0,p-1);for(let pe=-2;pe<=2;pe++){const ke=At(te+pe,0,d-1);Le=Math.max(Le,E[se*d+ke])}}for(let q=-1;q<=1;q++){const se=At(ee+q,0,b-1);for(let pe=-1;pe<=1;pe++){const ke=At(V+pe,0,x-1),Ae=se*x+ke;Y[Ae]<Le&&(Y[Ae]=Le)}}}const K=new Uint8Array(C);for(let j=0;j<p;j++){const D=o-(j+.5)*m;for(let V=0;V<d;V++){const ee=j*d+V;if(!U[ee])continue;const te=s+(V+.5)*g,me=J[ee];let ve=!1;for(let Le=0;Le<go.length&&!ve;Le++){const[q,se]=go[Le],pe=-se,ke=q;let Ae=0,je=W(Y,te,D);for(const Ee of[-.32,-.16,.16,.32]){const lt=W(Y,te+q*Ee,D+se*Ee);lt>je&&(je=lt,Ae=Ee)}const Re=te+q*Ae,et=D+se*Ae,ot=Math.min(W(Y,Re-q*.48,et-se*.48),W(Y,Re-q*.76,et-se*.76)),Ve=Math.min(W(Y,Re+q*.48,et+se*.48),W(Y,Re+q*.76,et+se*.76)),Qe=Math.max(.042,(je-me)*.58);if(Math.min(je-ot,je-Ve)<Qe)continue;let qe=0;for(const Ee of[1,-1])for(let lt=1;lt<=7;lt++){const mt=Ee*lt*.45,ct=Re+pe*mt,yt=et+ke*mt;let vt=0,Mt=W(Y,ct,yt);for(const Nt of[-.15,.15]){const Xt=W(Y,ct+q*Nt,yt+se*Nt);Xt>Mt&&(Mt=Xt,vt=Nt)}if(Math.abs(Mt-je)>.18)break;const Dt=ct+q*vt,Gt=yt+se*vt,qt=Math.min(W(Y,Dt-q*.48,Gt-se*.48),W(Y,Dt-q*.76,Gt-se*.76)),an=Math.min(W(Y,Dt+q*.48,Gt+se*.48),W(Y,Dt+q*.76,Gt+se*.76)),gt=Math.max(.038,(Mt-me)*.54);if(Math.min(Mt-qt,Mt-an)<gt)break;qe++}qe*.45>=2.5&&(ve=!0)}ve&&(K[ee]=1)}}const ie=new Uint8Array(C);for(let j=0;j<C;j++)U[j]&&!K[j]&&!ht[j]&&(ie[j]=1);const re=new Uint8Array(C);for(let j=0;j+1<p;j++){const D=j*d,V=D+d;for(let ee=0;ee+1<d;ee++)ie[D+ee]&&ie[D+ee+1]&&ie[V+ee]&&ie[V+ee+1]&&(re[D+ee]=re[D+ee+1]=re[V+ee]=re[V+ee+1]=1)}const Ce=new Uint8Array(ie);for(let j=0;j<p;j++)for(let D=0;D<d;D++){const V=j*d+D;if(!Ce[V]||re[V])continue;let ee=0;for(let te=-1;te<=1;te++){const me=j+te;if(!(me<0||me>=p))for(let ve=-1;ve<=1;ve++)(ve||te)&&D+ve>=0&&D+ve<d&&ie[me*d+D+ve]&&ee++}ee<=1&&(Ce[V]=0)}const ze=new Uint8Array(C);xo(Ce,d,p,fe,ge,j=>{if(!j.some(te=>re[te])||j.length*ue<.65)return;const{minW:V,maxL:ee}=Bo(j,d,g,m);if(!(V<.75&&ee>2.4)&&!(V>6.4))for(let te=0;te<j.length;te++)ze[j[te]]=1});const Be=new Uint8Array(C),De=new Uint8Array(C);for(let j=0;j<p;j++)for(let D=0;D<d;D++)if(ze[j*d+D])for(let V=-2;V<=2;V++){const ee=j+V;if(!(ee<0||ee>=p))for(let te=-2;te<=2;te++){const me=D+te;me<0||me>=d||(Math.hypot(te*g,V*m)<=1.05&&(Be[ee*d+me]=1),Math.abs(te)<=1&&Math.abs(V)<=1&&(De[ee*d+me]=1))}}const Ne=new Uint8Array(C),He=new Uint8Array(ze),le=new Uint8Array(C);for(let j=0;j<C;j++)K[j]&&(De[j]?ht[j]||(He[j]=1):Be[j]||(le[j]=1));xo(K,d,p,fe,ge,j=>{if(!j.some(V=>De[V])){for(let V=0;V<j.length;V++)Ne[j[V]]=1;return}const D=[];for(let V=0;V<j.length;V++)le[j[V]]&&D.push(j[V]);if(D.length>=3){const{maxL:V}=Bo(D,d,g,m);if(V>=2.35){for(let ee=0;ee<j.length;ee++)De[j[ee]]||(Ne[j[ee]]=1);return}}for(let V=0;V<j.length;V++)ht[j[V]]||(He[j[V]]=1)});const Se=new Uint8Array(C),Ye=Math.min(.82,Math.max(.62,Math.hypot(g,m)*.98)),Ke=Math.max(1,Math.ceil(Ye/g)),ft=Math.max(1,Math.ceil(Ye/m));for(let j=0;j<p;j++)for(let D=0;D<d;D++)if(He[j*d+D])for(let V=-ft;V<=ft;V++){const ee=j+V;if(!(ee<0||ee>=p))for(let te=-Ke;te<=Ke;te++){if(Math.hypot(te*g,V*m)>Ye)continue;const me=D+te;if(me<0||me>=d)continue;const ve=ee*d+me;!ht[ve]&&!Ne[ve]&&(Se[ve]=1)}}let Te=new Float32Array(C);for(let j=0;j<C;j++)Se[j]&&(Te[j]=1);for(let j=0;j<4;j++){Te=vo(Te,d,p,1);for(let D=0;D<C;D++)Se[D]?Te[D]=1:(ht[D]||Ne[D])&&(Te[D]=0)}const rt=new Uint8Array(C*4);for(let j=0;j<C;j++){const D=j*4,V=Gn(0,.92,Te[j])*N[j];rt[D]=Math.round(Wt(de[j])*255),rt[D+1]=Math.round(Wt(Ue[j])*255),rt[D+2]=Math.round(Wt(be[j])*255),rt[D+3]=Math.round(Wt(V)*255)}return{width:d,height:p,bounds:{west:s,east:f,south:l,north:o},dxM:g,dyM:m,data:rt}}function Al(e,t,r,n){const{width:i,height:a,data:s}=e,f=(r-t.west)/(t.east-t.west),l=(t.north-n)/(t.north-t.south),o=Wt(f)*i-.5,c=Wt(l)*a-.5,u=Math.floor(o),h=Math.floor(c),d=o-u,p=c-h,g=At(u,0,i-1),m=At(u+1,0,i-1),x=At(h,0,a-1),b=At(h+1,0,a-1),v=(x*i+g)*4,y=(x*i+m)*4,w=(b*i+g)*4,A=(b*i+m)*4;return[0,1,2].map(k=>St(St(s[v+k],s[y+k],d),St(s[w+k],s[A+k],d),p)/255)}function zl(e,{hallBoxes:t=[],yardEdges:r=[],roadCast:n=[0,0]}={}){const i=e?.texture?.image;if(!i?.width||!i?.height||!t?.length)return null;const a=Sl(e,t,r);if(!a)return null;let s=null;if(i.data?.length>=i.width*i.height*4)s=gs({bounds:a,hallBoxes:t,yardEdges:r,roadCast:n,sampleSrgb:(h,d)=>Al(i,e,h,d)});else if(typeof document<"u"){const h=a.east-a.west,d=a.north-a.south,p=Math.max(.48,Math.min(.85,Math.max(.5,Math.max(h,d)/512))),g=Math.max(8,Math.round(h/p)),m=Math.max(8,Math.round(d/p)),x=g*2,b=m*2,v=document.createElement("canvas");try{v.width=x,v.height=b;const y=v.getContext("2d",{willReadFrequently:!0});if(!y)return null;const w=e.east-e.west,A=e.north-e.south,k=(a.west-e.west)/w*i.width,M=(e.north-a.north)/A*i.height,S=h/w*i.width,z=d/A*i.height;y.drawImage(i,k,M,S,z,0,0,x,b);const C=y.getImageData(0,0,x,b).data,F=h/x,P=d/b;s=gs({bounds:a,hallBoxes:t,yardEdges:r,roadCast:n,cellM:p,sampleSrgb:(L,I)=>{const E=(L-a.west)/F-.5,T=(a.north-I)/P-.5,_=Math.floor(E),N=Math.floor(T),B=E-_,H=T-N,Z=At(_,0,x-1),oe=At(_+1,0,x-1),Q=At(N,0,b-1),ce=At(N+1,0,b-1),ye=(Q*x+Z)*4,Me=(Q*x+oe)*4,de=(ce*x+Z)*4,Ue=(ce*x+oe)*4;return[0,1,2].map(be=>St(St(C[ye+be],C[Me+be],B),St(C[de+be],C[Ue+be],B),H)/255)}})}catch{return null}finally{v.width=v.height=0}}if(!s)return null;const f=new Ln(s.data,s.width,s.height,ai,xr);f.minFilter=nn,f.magFilter=nn,f.wrapS=_o,f.wrapT=_o,f.generateMipmaps=!1,f.flipY=!1,f.needsUpdate=!0;const{west:l,north:o,east:c,south:u}=s.bounds;return{texture:f,blobMap:s,boundsVector:new Cn(l,o,1/(c-l),1/(u-o)),dispose(){f.dispose()}}}const Cl=`
 uniform vec2 roadCast;
 uniform vec4 yardEdges[8];
 uniform vec4 hallBoxes[8];
 uniform sampler2D yardBlobMap;
 uniform vec4 yardBlobBounds;
 uniform float yardBlobReady;
 const vec3 YARD_LUMA=vec3(.2126,.7152,.0722);
 // [2026-12-22 주변환경 5a-4] 저해상도 덩어리 지도를 선형 보간으로 1회 읽고 밝기 초과분의 넓은 smoothstep만 곱해 점무늬 없이 누른다.
 void yardApplyBlob(vec2 en,vec3 srgb0,vec2 castRemain,vec3 view,float yardGround,out float mapOut,out float blobOut,out vec3 paveOut){
  mapOut=0.;blobOut=0.;paveOut=srgb0;
  if(yardBlobReady<.5||yardGround<.001)return;
  vec2 uvB=(en-yardBlobBounds.xy)*yardBlobBounds.zw;
  if(uvB.x<=0.||uvB.x>=1.||uvB.y<=0.||uvB.y>=1.)return;
  float rise=abs(dot(view,viewMatrix[1].xyz));
  float eye=1.-smoothstep(.35,.68,rise/max(1.,length(view)));
  float streetEye=max(eye,1.-smoothstep(65.,110.,rise));
  float nearView=1.-smoothstep(95.,140.,length(view));
  float viewScope=streetEye*nearView*yardGround;
  if(viewScope<.001)return;
  vec4 blobTex=texture2D(yardBlobMap,uvB);
  if(blobTex.a<.001)return;
  float mx=max(srgb0.r,max(srgb0.g,srgb0.b)),mn=min(srgb0.r,min(srgb0.g,srgb0.b));
  float leaf=smoothstep(.035,.095,(srgb0.g-max(srgb0.r,srgb0.b))/max(.08,srgb0.g));
  float neutral0=(1.-smoothstep(.10,.22,mx-mn))*(1.-leaf);
  paveOut=vec3(blobTex.r,clamp(blobTex.g+castRemain.x,0.,1.),clamp(blobTex.b+castRemain.y,0.,1.));
  mapOut=blobTex.a*viewScope;
  float y0=dot(srgb0,YARD_LUMA);
  float yPave=dot(paveOut,YARD_LUMA);
  float excessWeight=smoothstep(-.18,.28,y0-yPave);
  blobOut=clamp(mapOut*neutral0*excessWeight*.94,0.,1.);
 }
 float pavementHint(vec2 en,vec3 c,vec3 view,out float paint){
  paint=0.;
  // Compare height to the visible surface rather than the distant site datum.
  float rise=abs(dot(view,viewMatrix[1].xyz));
  float eye=1.-smoothstep(.35,.68,rise/max(1.,length(view)));
  float cool=smoothstep(.005,.05,min(c.g,c.b)-c.r)*(1.-smoothstep(.025,.065,abs(c.g-c.b)));
  float mute=1.-smoothstep(.15,.23,max(c.g,c.b)-c.r);
  // Muted foliage can have a small absolute green-blue gap in shadow.
  float foliage=smoothstep(.035,.105,(c.g-max(c.r,c.b))/max(.08,c.g));
  vec2 error=abs(vec2(c.g-c.r,c.g-c.b)-roadCast);
  float matched=step(.001,roadCast.y)*(1.-smoothstep(.02,.056,error.x))*(1.-smoothstep(.009,.032,error.y));
  float weight=eye*max(cool*mute*(1.-foliage),matched)*smoothstep(.09,.24,c.g)*(1.-smoothstep(.73,.91,c.g));
  // Only sharpen existing, nearly neutral light areas close to the viewer.
  float neutral=1.-smoothstep(.045,.12,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)));
  float pale=neutral*eye*smoothstep(.39,.62,c.g)*(1.-smoothstep(19.,35.,length(view)));
  if(max(weight,pale)<.001)return 0.;
  float d2=1100.;
  for(int i=0;i<8;i++){
   vec4 box=hallBoxes[i];
   if(box.z<=0.||box.w<=0.)continue;
   vec2 d=max(abs(en-box.xy)-box.zw,vec2(0.));
   d2=min(d2,dot(d,d));
  }
  paint=pale*(1.-smoothstep(144.,576.,d2));
  float nearHall=weight*(1.-smoothstep(576.,1024.,d2));
  // A factory parcel can be known even when its building has no use tag.
  // Only extend to a narrow entrance strip with a matching road tint.
  if(matched>0. && d2>576.){
   float strip=225.;
   for(int j=0;j<8;j++){
    vec4 edge=yardEdges[j];
    if(dot(edge.zw,edge.zw)<.01)continue;
    vec2 rel=en-edge.xy;
    float t=clamp(dot(rel,edge.zw)/max(.01,dot(edge.zw,edge.zw)),0.,1.);
    vec2 delta=rel-edge.zw*t;
    strip=min(strip,dot(delta,delta));
   }
   nearHall=max(nearHall,weight*matched*(1.-smoothstep(64.,196.,strip)));
  }
  return nearHall;
 }
`;function Pl(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const f of t)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let l=1;l<f.points.length;l++){const[o,c]=f.points[l-1],u=f.points[l][0]-o,h=f.points[l][1]-c,d=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let p=0;p<d;p++){const g=(p+.5)/d,m=Math.floor(o+u*g-r[0]+80),x=Math.floor(r[1]-c-h*g+80);if(m<0||m>=160||x<0||x>=160)continue;const b=4*(160*x+m),v=e[b],y=e[b+1],w=e[b+2];e[b+3]!==255||y<55||y>175||Math.max(v,y,w)-Math.min(v,y,w)>36||n.set(b,[y-v,y-w])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(f=>i.map(l=>l[f]).sort((l,o)=>l-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([f,l])=>Math.abs(f-a)<=7&&Math.abs(l-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Ka(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:l}=e;return i.drawImage(e.texture.image,a-r[0]+80,r[1]-s+80,f-a,s-l),Pl(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function jl(e,t){const r=[];for(const i of e||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const f=s[0]-a[0],l=s[1]-a[1];Math.hypot(f,l)<2||r.push([a[0],a[1],f,l])}const n=([i,a,s,f])=>Math.hypot(i+s/2-t[0],a+f/2-t[1]);return r.sort((i,a)=>n(i)-n(a)).slice(0,8)}function Ul(e,t,r,n,i){if(!(n>0))return[];const a=e.filter(p=>p.jimok==="과"&&p.points?.length>=3).map(p=>({a:p,d:at(p,t,!0)})).filter(p=>p.d<r*r).sort((p,g)=>p.d-g.d),s=[];let f=3200;for(const{a:p}of a){const[g,m]=hi(p.points),x=Math.hypot(g,m),b=g/x,v=m/x,y=([I,E])=>I*b+E*v,w=([I,E])=>E*b-I*v,A=I=>{const E=p.points.map(I),T=Math.min(...E),_=Math.max(...E);return[(T+_)/2,(_-T)/2]},[k,M]=A(y),[S,z]=A(w),C=Math.max(1.3-M,y(t)-k-r),F=Math.min(M-1.3,y(t)-k+r),P=Math.max(1.3-z,w(t)-S-r),L=Math.min(z-1.3,w(t)-S+r);for(let I=Math.ceil(C/5);I<=F/5&&f>0;I++)for(let E=Math.ceil(P/4);E<=L/4&&f>0;E++,f--){const T=[b*(k+I*5)-v*(S+E*4),v*(k+I*5)+b*(S+E*4)],_=Math.hypot(T[0]-t[0],T[1]-t[1]);if(_>r)continue;const N=Pa(p.points,T,!0);!N.inside||N.min<1.69||p.holes?.some(B=>{const H=Pa(B,T,!0);return H.inside||H.min<1.69})||s.push({p:T,d:_,plot:p,column:I})}if(!f)break}const l=s.sort((p,g)=>p.d-g.d);if(l.length<=n)return l.map(p=>p.p);const o=[];let c=0;for(;c<l.length&&o.length<Math.floor(n/3)&&c<n*5;){const{p}=l[c++];(!i||i(p))&&o.push(p)}if(l.splice(0,c),!l.length)return o;const u=Math.ceil(l.length/(n-o.length)),h=new Map;for(const{plot:p,column:g,p:m}of l){h.has(p)||h.set(p,new Map);const x=h.get(p);x.has(g)||x.set(g,[]),x.get(g).push(m)}const d=[];for(const p of h.values()){const g=Array.from(p.values()).flat(),m=Math.ceil(g.length/4);for(let x=0;x<m;x++){const b=x%u;d.push({rank:b+(x+.5)/m,points:g.slice(4*x,4*x+4)})}}return o.concat(d.sort((p,g)=>p.rank-g.rank).flatMap(p=>p.points)).slice(0,n*5)}const xi=14,fn=34,Wo=135,qn=1.24,vi=e=>e/2+(e<=6?2.1:4.6);function Ho(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-fn)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=fn-2;s++){const f=s/fn,l=r(e.en.map((o,c)=>o+(t.en[c]-o)*f),1.14);if(!l||e.top+(t.top-e.top)*f-2.48*f*(1-f)-l.y<5)return}if(n===null)return!0;const a=new Ct(0,1,0);for(let s=0;s<e.studs.length;s++){const f=e.studs[s],l=t.studs[s];let o=new Ct(f[0],e.top,f[2]);for(let c=1;c<=i;c++){const u=c/i,h=new Ct(f[0]+(l[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(l[2]-f[2])*u),d=h.clone().sub(o),p=d.length(),g=new vr().setFromUnitVectors(a,d.normalize()),m=h.clone().lerp(o,.5);n.push([m.x,m.y,m.z,.032,p,.032,0,2698545,!1,g]),o=h}}return!0}const no=(e,t)=>e[0]-t[0]||e[1]-t[1],mn=e=>e[0]+","+e[1],Fl=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},Il=Math.tan(Math.PI/8);function Fa(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1],f=n*a+i*s;return f>0&&Math.abs(n*s-i*a)<=f*Il}const Bl=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function Ia(e){return bi(e)}const Rl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Dl(e,t){return!Rl.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function Ll(e){if(e.roads.length<2)return e;const t=new Map;if(bi(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const a=new Set,s=[];for(const f of i){const l=t.get(f);l?a.has(l)||(a.add(l),s.push(l)):s.push(f)}return s}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function bi(e,t,r){const n=[],i=new Map;for(const l of e){if(!l?.points?.length||!l.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of l.points){const h=o.at(-1);(!h||no(h,u))&&o.push(u)}if(o.length<2)continue;const c={...l,points:o,sourceRoad:l};n.push(c);for(const u of[0,o.length-1]){const h=mn(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:c,i:u})}}for(const{points:l}of n)for(let o=1;o<l.length-1;o++)i.delete(mn(l[o]));if(r&&r.length>e.length){const l=new Set(e);for(const o of r)if(!l.has(o))for(const c of o.points)i.get(mn(c))?.some(u=>u.row.bridge)&&i.delete(mn(c))}const a=new Map;for(const l of i.values()){if(l.length!==2)continue;const[o,c]=l;if(o.row===c.row||!Bl(o.row,c.row)||t&&!Dl(o.row,c.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];Fa(u(o),o.row.points[o.i],u(c))&&a.set(mn(o.row.points[o.i]),l)}const s=new Set,f=[];for(const l of n){if(s.has(l))continue;const o=a.has(mn(l.points[0]));if(o&&a.has(mn(l.points.at(-1)))||t&&!o&&!a.has(mn(l.points.at(-1))))continue;const c=[];let u=l,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),c.push(u.sourceRoad);const g=h?u.points.slice().reverse():u.points;for(const x of g){const b=d.at(-1),v=d.at(-2);b&&!no(b,x)||(v&&Fl(v,b,x)&&Math.hypot(x[0]-v[0],x[1]-v[1])<2e3&&d.pop(),d.push(x))}const m=a.get(mn(g.at(-1)))?.find(x=>x.row!==u);u=m?.row,h=!!m?.i}no(d[0],d.at(-1))>0&&d.reverse();const p={...l.sourceRoad,points:d};if(t){if(c.length>1)for(const g of c)t.set(g,p)}else f.push(p)}if(!t){for(const l of n)s.has(l)||f.push(l.sourceRoad);return f.sort((l,o)=>no(l.points[0],o.points[0])||no(l.points.at(-1),o.points.at(-1))||l.width-o.width)}}function El(e){if(!e.some(i=>i[8]))return new ja;const t=new ja(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const a=r.getX(i),s=r.getZ(i),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const l=Math.hypot(a,s);r.setX(i,f*a/l),r.setZ(i,f*s/l),n.getY(i)||n.setXYZ(i,a/l,0,s/l)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function yi(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,a=Math.min(t.half,r.r*.88)*Math.abs(i),s=e.get(r.line)||[];for(const f of[-1,1]){const l=n+f*r.r/i,o=Math.min(1.5,.38*r.r);l<-o||l>t.length+o||s.push({c:t,side:f,at:l,half:a})}s.length&&e.set(r.line,s)}function _l(e,t,r,n){if(!t?.length)return[];const{a:i,b:a,normalA:s,normalB:f,side:l,width:o}=e,c=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(v,y=c)=>v.map((w,A)=>w-l*(o/2+.15)*y[A]),h=u(i,s),d=u(a,f),[p,g]=r(h),[m,x]=r(d),b=[];for(const v of t){if(v.side!==l)continue;const{c:y,at:w,half:A}=v,k=(m-p)*y.dz-(x-g)*y.dx;if(Math.abs(k)<.76*Math.hypot(m-p,x-g)||Math.abs(k)<.01)continue;const M=((y.x-p)*y.dz-(y.z-g)*y.dx)/k,S=(p-y.x+(m-p)*M)*y.dx+(g-y.z+(x-g)*M)*y.dz;if(Math.abs(S-w)>1.6)continue;const z=M*n,C=A*n/Math.abs(k);if(z+C+1.2<0||z-C-1.2>n)continue;const F=h.map((I,E)=>I+(d[E]-I)*M),P=(d[0]-h[0])/n,L=(d[1]-h[1])/n;b.push({lo:z-C,hi:z+C,point:F,tx:P,tz:L})}return b}function Nl(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:a,tx:s,tz:f})=>{if(t<=n-1.2||t>=i+1.2)return!1;const l=Math.hypot(s,f);for(let o=1;o<e.points.length;o++){const[c,u]=e.points[o-1],h=e.points[o][0]-c,d=e.points[o][1]-u,p=h*f-d*s;if(!p||Math.abs(p)<.5*l*Math.hypot(h,d))continue;const g=((a[0]-c)*f-(a[1]-u)*s)/p;if(Math.abs(g-Math.max(0,Math.min(1,g)))*Math.hypot(h,d)>1.5)continue;const m=((a[0]-c)*d-(a[1]-u)*h)/p;if(Math.abs(m)<=(i-n)/2)return!0}return!1})}function Tl(e,t){const r=[];for(const{lo:i,hi:a}of e)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<t-.001&&r.push(s);function n(i){let a=0;for(const{lo:s,hi:f}of e)a=Math.max(a,1-Math.max(s-i,i-f,0)/1.2);return a}return{rows:r,depth:n}}const Xe=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Vl=new Set(["school","university","kindergarten","college"]),Wl=new Set(["civic","government","public","hospital","train_station"]),Hl=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),wi=new Set(["greenhouse","glasshouse"]),Mi=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),$a=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]);function Ol(e){return $a.has(e?.building)||e?.useGroup==="house"}const Si=new Set(["retail","supermarket","commercial","office","hotel"]),Oo=new Set(["factory","industrial","manufacture"]),Ba=new Set(["warehouse","hangar","shed"]);function ki(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(Ot(e))/2,span:t}}function na(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,a=0,s=0,f=0,l=e.shops?.length||0,o=0,c=0;for(const p of t){if(p?.size)continue;const g=p?.building,{area:m,span:x}=ki(p?.points),b=Number(p?.height)||0,v=Number(p?.floors||p?.levels||p?.housingFloors)||0,y=r.length>0&&Array.isArray(p?.points)&&p.points.length>0&&r.some(w=>at(w,p.points[0],!0)===0);(b>=16||v>=5)&&o++,p?.industrial===!0||Oo.has(g)||Ba.has(g)||!p?.residential&&(y||!g&&v<=3&&(!b||b<=15)&&(x>=20&&m>=240||(v===1||!v&&b>0&&b<=9.5)&&x>=18&&m>=200))&&p?.industrial!==!1?(i++,a+=m,c+=m,(p?.industrial===!0||Oo.has(g))&&n++):wi.has(g)||Mi.has(g)?(s++,c+=m):$a.has(g)||p?.residential&&v>0&&v<=3?(f++,c+=m):Si.has(g)?(l++,c+=m):(p?.residential||g==="apartments")&&(c+=m)}const h=(e.land||[]).some(p=>p?.kind==="field"||p?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&i>=1||(a>=4e3||n>=3)&&(i>=3&&(i>=(f+l)*.35||a>=c*.4)||i>=2&&l<=3&&o<=2)?"industrial":(s>=1||h||t.length>=2&&t.length<30&&f>=1)&&o<=2&&l<4?"rural":t.length>=3||l>0||o>0?"urban":null}function Ai(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([s,f],[l,o])=>[s+l/n.length,f+o/n.length],[0,0]);if(!r.some(s=>at(s,i,!0)===0&&n.every(([f,l])=>at(s,[.8*f+.2*i[0],.8*l+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:f}=ki(n),l=f/s;if(s>=22&&l>=4&&l<=10&&s>=3.5*l&&n.every(([o,c],u)=>{const[h,d]=n[(u+1)%4],[p,g]=n[(u+3)%4];return Math.abs((h-o)*(p-o)+(d-c)*(g-c))<.06*f}))return Xe.greenhouse}return Xe.barn}function Gl(e,t,{kind:r,levels:n,hall:i,district:a,area:s=0,span:f=0,inIndustrialZone:l=!1,crops:o}={}){const c=Xe,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return c.apartment;if(wi.has(u))return c.greenhouse;if(Mi.has(u))return c.barn;if(Hl.has(u))return c.religious;if(Vl.has(u))return c.school;if(Wl.has(u))return c.civic;if(e.industrial===!0)return Ba.has(u)?c.warehouse:Oo.has(u)?c.factory:i>=32&&n===1?c.warehouse:c.factory;if(u==="apartments")return c.apartment;if($a.has(u))return c.house;if(u==="office"||u==="hotel")return n<=4?c.shop:c.other;if(Si.has(u))return c.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return c.other;if(e.residential)return n>=5||t>=16?c.apartment:c.house;if(!l&&n===1){const h=Ai(e,t,o);if(h)return h}if(e.industrial!==!1){if(Ba.has(u))return c.warehouse;if(Oo.has(u))return c.factory;if(i>0&&n===1)return i>=32?c.warehouse:c.factory}return e.size?c.other:(l||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||s>=420)&&n===1?c.warehouse:c.factory:a==="rural"?n===1&&f>=17&&s>=150&&e.industrial!==!1?c.warehouse:n<=2&&t<=9?c.house:n<=4?c.shop:c.other:a==="urban"?n<=8&&t<=30?c.shop:c.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?c.shop:c.other}const zi=new Set(["primary","secondary","tertiary"]),Ci=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),ql=new Set(["asphalt","paved"]),Xl=new Set(["driveway","parking_aisle","alley"]),Yl=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),Go=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),io=e=>e!=null&&!["no","false","0"].includes(String(e));function Kl(e){return e.frontage===!1?!1:(zi.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!io(e.bridge)&&!io(e.tunnel)&&!e.tracktype&&!io(e.ramp)&&!io(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Ci.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Ra(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function ua(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?Ra(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Ra(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function $l(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(Go))continue;let a=0,s=0;for(const[o,c]of i)a+=o,s+=c;const f=Number(n.floors??n.levels??n.housingFloors)||0,l=Yl.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/i.length,s/i.length,l])}return t}function Zl(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))Go(r?.point)&&t.push(r.point);return t}function Jl({a:e,dx:t,dy:r,length:n},i,a){let s=0,f=0;for(const[l,o,c]of i){const u=l-e[0],h=o-e[1],d=u*t+h*r;if(d>=-30&&d<=n+30&&Math.abs(t*h-r*u)<=60){if(++s>=3)return!0;c&&f++}}return!!(s>=2&&(f>=1||a.some(([l,o])=>{const c=l-e[0],u=o-e[1],h=c*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*c)<=48})))}function Ql({line:e,a:t,dx:r,dy:n,length:i},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Xl.has(e.service)||e.surface&&!ql.has(e.surface)||a.length<6)return!1;let f=0,l=0,o=0;for(const[c,u,h]of a){const d=c-t[0],p=u-t[1],g=d*r+p*n,m=Math.abs(r*p-n*d);g>=-25&&g<=i+25&&m<=55&&(f++,h&&o++,g>=-18&&g<=i+18&&m<=36&&l++)}return!!(a.length>=10&&f>=6&&l>=3||f>=4&&l>=2&&(o>=2||s.some(([c,u])=>{const h=c-t[0],d=u-t[1],p=h*r+d*n;return p>=-25&&p<=i+25&&Math.abs(r*d-n*h)<=45})))}function ec(e,t){const{line:r,a:n,dx:i,dy:a,length:s}=e;let f=0,l;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const c=o.a[0]-n[0],u=o.a[1]-n[1],h=c*i+u*a,d=h+o.length*(o.dx*i+o.dy*a),p=Math.max(0,Math.min(h,d)),g=Math.min(s,Math.max(h,d));if(g<=p)continue;const m=g-p<Math.min(4,.6*s,.6*o.length);if(m&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((p+g)*.5-h)/(d-h),b=i*u-a*c+x*o.length*(i*o.dy-a*o.dx),v=(r.width+o.line.width)*.5;if(Math.abs(b)<v*.55||Math.abs(b)>v+10)continue;const y=b>0?1:2;if(m){const w=l;if(l={q:o,side:y,span:g-p},!w||w.side!==y||w.q.line!==o.line||w.q.index+1!==o.index||w.q.dx*o.dx+w.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||w.span+g-p<s-1e-8)continue}f|=y}return f}function tc(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function nc(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=$l(t),n=Zl(e.shops),i=na(e)==="urban",a=[],s=[];let f=2048;const l=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!Kl(u)||!Array.isArray(u.points))continue;const h=ua(u,1),d=ua(u,-1),p=h!==null||d!==null;(h||d?l:o).push({line:u,explicit:p})}for(const{line:u,explicit:h}of l.concat(o).slice(0,130)){const d=io(u.oneway)||u.paintFlow==="one-way";for(let p=1;p<u.points.length&&f>0&&a.length<768;p++,f--){const g=u.points[p-1],m=u.points[p];if(!Go(g)||!Go(m))continue;const x=m[0]-g[0],b=m[1]-g[1],v=Math.hypot(x,b);v>=.05&&a.push({line:u,explicit:h,oneway:d,index:p,a:g,b:m,dx:x/v,dy:b/v,length:v})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:h,a:d,b:p,dx:g,dy:m,explicit:x}=u,b=h.lanes>=4&&h.width>=10&&(Ci.has(h.surface)||!h.surface&&i),v=zi.has(h.roadClass)&&h.width>=5&&(b||i&&Jl(u,r,n)),y=i&&Ql(u,r,n);if(!x&&!v&&!y)continue;const w=ec(u,a),A=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const k of[1,-1]){if(w&(k>0?1:2)||ua(h,k)===!1)continue;const M=Ra(h,k)??A,S=k*(h.width*.5+M*.5+.15),z=([P,L])=>[P-m*S,L+g*S],C={a:z(d),b:z(p),width:M,owner:h,side:k},F=c.get(k);if(F?.line===h&&tc(F,{...u,edge:C},S),c.set(k,{...u,edge:C}),s.push(C),s.length===384)return s}}return s}const xs=e=>Number.isFinite(e)&&Math.abs(e)<=tn+.01,oc=e=>Array.isArray(e)&&e.length===2&&xs(e[0])&&xs(e[1]),Za=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(oc),ha=e=>Za(e,3)&&Math.abs(Ot(e))>2,da=(e,t)=>Array.isArray(e)?e.slice(0,t):[],qo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Da=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function ac({latitude:e,longitude:t}={}){const r=[[0,-tn],[0,tn],[1,-tn],[1,tn]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(t+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,i)=>r.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function Ro(e,t,r,n){const i=qo(t,r);if(i<2)return!1;const a=(r[0]-t[0])/i,s=(r[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,l=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=f(e.a),c=f(e.b);return Math.min(o,c)>=-1.5&&Math.max(o,c)<=i+1.5&&Math.abs(o-c)>=.96*qo(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=n}function sc(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const f=Da(s.a,s.b,.5);for(const l of r){const o=l.points;if(a-=o.length,a<0)return;if(l.holes?.length||!o.some((h,d)=>{const p=o[(d+1)%o.length];return!n(h,p)&&Ro(s,h,p,8)}))continue;const c=at(l,f,!0);if(c<.25||c>64)continue;i.every(h=>!Za(h?.points,2)||(a-=h.points.length,a<0)?!1:at(h,f,!1)>(Math.sqrt(c)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function ic(e){const t=[],r=ac(e?.origin||{}),n=new Set;let i=1600;function a(o,c,u,h=!1,d,p=!1,g=!1){const m=qo(o,c);if(m<.5||m>i||t.length>=160||r(o,c))return;const x=[o,c].map(b=>b.map(v=>Math.round(v*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),i-=m,t.push({a:o.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&p?{agri:!0}:{},...u==="retaining"&&g?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of da(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!Za(o.points,2)))for(let c=1;c<o.points.length;c++){if(o.inferred){const u=o.points[c-1],h=o.points[c];if(r(u,h)||t.some(d=>Ro(d,u,h,1.6)||Ro({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[c-1],o.points[c],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=da(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!ha(o.points))return!1;const c=o.housingFloors??o.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Ot(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return sc(e,t,s,r),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let l=5e5;for(const o of da(e.estates,20)){if(!ha(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:c,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(ha))continue;const h=u.reduce((p,g)=>p+g.length,c.length),d=p=>(l-=h,l>=0&&at(o,p,!0)===0);if(!s.some(p=>p.points.every(d))){if(l<0)break;continue}for(let p=0;p<c.length;p++){const g=c[p],m=c[(p+1)%c.length],x=qo(g,m);if(r(g,m))continue;for(const M of f)!M.residential&&Ro(M,g,m,1.5)&&(M.residential=!0);if(x<6||t.length>=160||i<.5)continue;const b=(m[0]-g[0])/x,v=(m[1]-g[1])/x,y=M=>(M[0]-g[0])*b+(M[1]-g[1])*v,w=M=>Math.abs((M[0]-g[0])*v-(M[1]-g[1])*b)<1.5;if(t.some(M=>w(M.a)&&w(M.b)&&Math.min(y(M.a),y(M.b))<x&&Math.max(y(M.a),y(M.b))>0))continue;const A=Math.ceil(x/32),k=Math.min(3,x*.2)/x;for(let M=0;M<A&&(a(Da(g,m,M/A+k),Da(g,m,(M+1)/A-k),"hedge",!0),!(t.length>=160||i<.5));M++);}}return t}const rc=new Set(["primary","secondary","tertiary","trunk","minor","service"]),vs=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),bs=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function lc(e,t,r,n,i,a){const s=a*a;for(const f of e){const l=f.b[0]-f.a[0],o=f.b[1]-f.a[1],c=Math.hypot(l,o);if(c<.4||Math.abs((l*n+o*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*l+(r-f.a[1])*o)/(c*c))),h=f.a[0]+l*u-t,d=f.a[1]+o*u-r;if(h*h+d*d<=s)return!0}return!1}function cc(e,t,r,n,i){for(const a of e){if(a.owner!==t||a.side!==r)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],l=s*s+f*f;if(l<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*f)/l;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function fc(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!rc.has(f.roadClass)||vs.has(f.highway)||vs.has(f.subclass))continue;const l=Number(f.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=l*.5;for(let c=1;c<f.points.length&&a.length<96&&s>=4;c++){const u=f.points[c-1],h=f.points[c];if(!bs(u)||!bs(h))continue;const d=h[0]-u[0],p=h[1]-u[1],g=Math.hypot(d,p);if(g<3.5)continue;const m=d/g,x=p/g,b=Math.max(1,Math.ceil(g/6));for(const v of[1,-1]){const y=-x*v,w=m*v,A=[];for(let k=0;k<b;k++){const M=k/b,S=(k+1)/b,z=(M+S)*.5,C=u[0]+d*z,F=u[1]+p*z;if(Math.max(Math.abs(C),Math.abs(F))>tn-4)continue;const P=cc(r,f,v,C,F),L=i(C+y*o,F+w*o),I=i(C+y*(o+P+4.5),F+w*(o+P+4.5)),E=i(C+y*(o+P+9),F+w*(o+P+9));if(![L,I,E].every(Number.isFinite))continue;const T=E-L,_=I-L;let N=null,B=0,H=0;if(T>=2&&_>=.65?(N="retaining",B=o+(P>0?P+.42:.52),H=Math.min(4.2,Math.max(2,Math.round(T*10)/10))):T<=-2&&_<=-.65&&P===0&&(N="guardrail",B=o+.36,H=.83),!N)continue;const Z=C+y*B,oe=F+w*B;if(lc(n,Z,oe,m,x,2.4))continue;const Q=A[A.length-1];Q&&Q.kind===N&&Math.abs(Q.offsetDist-B)<.35&&Math.abs(Q.t1-M)<1e-6?(Q.t1=S,Q.height=Math.max(Q.height,H)):A.push({t0:M,t1:S,kind:N,offsetDist:B,height:H})}for(const k of A){if(a.length>=96||s<4)break;const M=(k.t1-k.t0)*g;if(M<4)continue;const S=Math.min(M,s),z=k.t0+S/g,C=[u[0]+d*k.t0+y*k.offsetDist,u[1]+p*k.t0+w*k.offsetDist],F=[u[0]+d*z+y*k.offsetDist,u[1]+p*z+w*k.offsetDist];s-=S,a.push({a:C,b:F,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function Pi(e,t,r,n,i=[0,0],a,s=null,f=null){const l=nc(e),o=ic(e),c=[],u=s?fc(e,s,l,o):[];if(!l.length&&!o.length&&!u.length&&!(f&&e.walkFronts?.length))return c;const h=(S,z)=>S&&S[0]*S[0]+S[1]*S[1]>4/3?Math.hypot(...S)*(z/2+.15):0,d=l.reduce((S,z)=>Math.max(S,z.width*.5+.75,h(z.normalA,z.width),h(z.normalB,z.width)),2),p=new Map,g=S=>Math.floor(S/14),m=e.full||e;let x=42e3,b=12e5;function v(S,z,C=!1,F=!1,P=!1,L=!1){const I=S.points;if(!I?.length)return;let E=1/0,T=1/0,_=-1/0,N=-1/0;for(const[Z,oe]of I)E=Math.min(E,Z),_=Math.max(_,Z),T=Math.min(T,oe),N=Math.max(N,oe);const B=z+d,H={row:S,r:z,closed:C,gate:F,building:P,road:L,cost:I.length+(S.holes||[]).reduce((Z,oe)=>Z+oe.length,0)};for(let Z=g(E-B);Z<=g(_+B);Z++)for(let oe=g(T-B);oe<=g(N+B);oe++){if(--x<0)return;const Q=Z*100+oe;p.has(Q)||p.set(Q,[]),p.get(Q).push(H)}}for(const S of m.roads||[])S.bridge||v(S,Math.min(20,S.width/2||2.5)+.33,!1,!1,!1,!0);for(const S of m.buildings||[])v(S,.32,!0,!1,!0);for(const S of e.extra||[])v(S,.32,!0,!1,!0);for(const S of m.land||[])["water","beach"].includes(S.kind)&&v(S,.3,!0);for(const S of e.gates||[])v({points:[S]},2.5,!1,!0);const y=new Set;for(const S of e.roads||[])!S.bridge&&at(S,i,!1)<(S.width/2)**2&&y.add(S);const w=(S,z,C,F,P,L=!1,I="walk",E=z)=>{const[T,_]=t(S);if(Math.max(Math.abs(S[0]),Math.abs(S[1]))+z>tn||qa(e,S)||!y.has(C)&&Math.abs(T)<r/2+z+1&&Math.abs(_)<n/2+z+1)return!1;const N=I==="guardrail"||I==="retaining";for(const{row:B,r:H,closed:Z,gate:oe,building:Q,road:ce,cost:ye}of p.get(g(S[0])*100+g(S[1]))||[]){if(B===C||oe&&I==="walk"||L&&Q)continue;if((b-=ye)<0)return!1;const Me=oe?(B.points[0][0]-S[0])**2+(B.points[0][1]-S[1])**2:at(B,S,Z),de=N&&ce?Math.max(.5,H-.33+E+.08):H+z;if(Me<de*de&&!(P.length&&Nl(B,F,P)))return!1}return!0},A=(S,z,C,F,P,L,I,E)=>{if(w(S,z,L,I,E))return C;if(!w(S,z,L,I,E,!0))return 0;const T=S[0]-F*(C*.5+.15),_=S[1]-P*(C*.5+.15),N=(p.get(g(S[0])*100+g(S[1]))||[]).filter(H=>H.building);for(const H of N)if((b-=H.cost)<0||at(H.row,[T,_],!0)<.22*.22)return 0;const B=[C,1.5,1.15,.85].filter((H,Z,oe)=>H<=C&&(Z===0||oe[Z-1]-H>.05));e:for(const H of B){const Z=(H+.15)*.5,oe=T+F*Z,Q=_+P*Z;for(const ce of N){if((b-=ce.cost)<0)return 0;if(at(ce.row,[oe,Q],!0)<(Z+.12)**2)continue e}return H}return 0};let k=9e3;function M(S){const{a:z,b:C,owner:F,kind:P="walk",residential:L,side:I,normalA:E,normalB:T}=S,_=S.width??(P==="hedge"?.76:L?.5:.24),N=C[0]-z[0],B=C[1]-z[1],H=Math.hypot(N,B);if(!(H>.05))return;const Z=Math.ceil(H/1.25),oe=xe=>[z[0]+N*xe/Z,z[1]+B*xe/Z],Q=P==="walk"?-B/H*(I||1):0,ce=P==="walk"?N/H*(I||1):0,ye=P==="walk"&&F?_l(S,a?.get(F),t,H):[],Me=Math.hypot(_/2,H/(2*Z)),de=h(E,_),Ue=h(T,_),be=de&&!w(z,de,F,0,ye,!1,P,_/2),J=Ue&&!w(C,Ue,F,H,ye,!1,P,_/2);let we=-1,W=_;for(let xe=0;xe<=Z;xe++){if(--k<0||b<0||x<0||c.length>=420)return;const Fe=xe<Z&&!(xe===0&&be)&&!(xe===Z-1&&J)?P==="walk"?A(oe(xe+.5),Me,_,Q,ce,F,(xe+.5)*H/Z,ye):w(oe(xe+.5),Me,F,(xe+.5)*H/Z,ye,!1,P,_/2)?_:0:0;if(Fe>0)we<0?(we=xe,W=Fe):Fe<W&&(W=Fe);else if(we>=0){if((xe-we)*H/Z>=Math.min(H,P==="retaining"?4.8:P==="guardrail"?3.2:P==="walk"?1.6:.8)){const Pe={a:oe(we),b:oe(xe),kind:P,width:_,...S.height!=null?{height:S.height}:{},...S.agri?{agri:!0}:{},...S.stone?{stone:!0}:{},residential:L,side:I,dropA:we>0,dropB:xe<Z,...P==="walk"&&W<_-1e-6?{backLimit:W-_*.5}:{},normalA:we===0?E:null,normalB:xe===Z?T:null},We=we*H/Z;if(ye.length&&(Pe.bands=ye.filter(Ie=>Ie.hi+1.2>We&&Ie.lo-1.2<xe*H/Z).map(Ie=>({lo:Ie.lo-We,hi:Ie.hi-We}))),P==="walk"&&(Pe.normalA||Pe.normalB)){const Ie=_e=>_e?(N*_e[0]+B*_e[1])/H:0,Ge=I*(Ie(Pe.normalB)-Ie(Pe.normalA)),Ze=(xe-we)*H/Z,Je=Pe.backLimit??_/2;Ze+Math.min((-_/2-.15)*Ge,Je*Ge)>.001?c.push(Pe):Ge<0&&Pe.dropA!==Pe.dropB&&!Pe.bands?.length&&(Pe.backLimit=Math.min(Je,(Ze-.02)/-Ge),c.push(Pe))}else c.push(Pe)}we=-1,W=_}}}for(const S of l)M(S);for(const{a:S,b:z,width:C}of c)v({points:[S,z]},C/2);for(const S of o)M(S);for(const S of u)M(S);if(f&&e.walkFronts?.length){const S=c.length;for(const z of c)z.kind!=="walk"&&v({points:[z.a,z.b]},z.width/2+.25);for(const z of e.walkFronts)M(z);for(const z of c.splice(S))Math.hypot(z.a[0]-z.b[0],z.a[1]-z.b[1])>=2&&f.push(z)}return c}const pa=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function ys(e,t){const r=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let l=1;l<a.points.length;l++){const[o,c]=a.points[l-1],[u,h]=a.points[l],d=Math.hypot(u-o,h-c);d<.01||(r.push({line:a,x:o,z:c,u,v:h,start:f,length:d,r:s,dx:(u-o)/d,dz:(h-c)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(c,h)-s,high:Math.max(c,h)+s}),f+=d)}}function i(a,s,f,l,o){const c=a.r>=pa(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/l,d=Math.min(18,h);let p=u-d,g=u+d;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([p,g]),t.set(a.line,x)}if(!c)return;const m=n.get(a.line)||[];if(h>18){let x=Math.max(-s,-h),b=Math.min(a.length-s,h);const v=a.dx*f.dx+a.dz*f.dz;if(Math.abs(v)>1e-8){const y=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,w=a.r*l+.55,A=(-w-y)/v,k=(f.length+w-y)/v,M=(-.55-y)*v,S=(f.length+.55-y)*v,z=(f.r+.55)*l;x=Math.max(x,Math.min(A,k),Math.min(M,S)-z),b=Math.min(b,Math.max(A,k),Math.max(M,S)+z)}b>x&&(p=Math.min(p,a.start+s+x),g=Math.max(g,a.start+s+b))}m.push([p,g]),n.set(a.line,m)}r.sort((a,s)=>a.left-s.left);for(let a=0;a<r.length;a++){const s=r[a];for(let f=a+1;f<r.length&&r[f].left<=s.right;f++){const l=r[f];if(s.line===l.line||s.high<l.low||s.low>l.high||s.r<pa(s.line)&&l.r<pa(l.line)&&!t||s.line.bridge===!0!=(l.line.bridge===!0))continue;const o=s.dx*l.dz-s.dz*l.dx,c=Math.abs(o);if(c<.14)continue;const u=l.x-s.x,h=l.z-s.z,d=(u*l.dz-h*l.dx)/o,p=(u*s.dz-h*s.dx)/o,g=l.r+(s.line.roadClass&&l.line.roadClass?1.2:0),m=s.r+(s.line.roadClass&&l.line.roadClass?1.2:0);if(d<-g||d>s.length+g||p<-m||p>l.length+m)continue;const x=Math.abs(s.dx*l.dx+s.dz*l.dz);i(s,d,l,c,x),i(l,p,s,c,x)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const La=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),uc=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function hc(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||La.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[l,o]=a.points[f-1],[c,u]=a.points[f],h=Math.hypot(c-l,u-o);h<.05||r.push({line:a,x:l,y:o,dx:(c-l)/h,dy:(u-o)/h,len:h,r:s})}}if(!r.length)return e;let n=!1;const i=e.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||La.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let l=null;for(const c of[0,s.length-1]){const u=s[c],h=s[c===0?1:c-1],d=u[0]-h[0],p=u[1]-h[1],g=Math.hypot(d,p);if(g<.05)continue;const m=d/g,x=p/g;let b=!1,v=null,y=1/0;for(const w of r){if(w.line===a)continue;const A=Math.max(0,Math.min(w.len,(u[0]-w.x)*w.dx+(u[1]-w.y)*w.dy)),k=w.x+w.dx*A,M=w.y+w.dy*A,S=Math.hypot(k-u[0],M-u[1]);if(S<=.05){b=!0;break}if(S>w.r+1.8)continue;const z=m*w.dy-x*w.dx;if(Math.abs(z)<.24)continue;const F=w.x-u[0],P=w.y-u[1],L=(F*w.dy-P*w.dx)/z,I=(F*x-P*m)/z,E=w.r+Math.max(2.4,f*.8);if(L<=0||L>E||I<-.8||I>w.len+.8)continue;const T=Math.max(0,Math.min(w.len,I)),_=L+Math.abs(I-T);_<y&&(y=_,v=[w.x+w.dx*T,w.y+w.dy*T])}!b&&v&&(l??=s.map(w=>[w[0],w[1]]),l[c]=v)}if(!l)return a;n=!0;const o={...a,points:l};return t?.set(a,o),o});return n?i:e}function dc(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const f of e){const l=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||La.has(f.roadClass)||uc.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(l>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let c=1;c<o.length;c++){const[u,h]=o[c-1],[d,p]=o[c],g=Math.hypot(d-u,p-h);g>=1.2&&r.push({line:f,x:u,z:h,u:d,v:p,len:g,r:l,dx:(d-u)/g,dz:(p-h)/g})}}if(r.length<2)return[];const n=new Map,i=72;let a=null;for(let f=0;f<r.length;f++){const l=r[f];for(let o=f+1;o<r.length;o++){const c=r[o];if(l.line===c.line)continue;const u=l.dx*c.dz-l.dz*c.dx;if(Math.abs(u)<.32)continue;const d=c.x-l.x,p=c.z-l.z,g=(d*c.dz-p*c.dx)/u,m=(d*l.dz-p*l.dx)/u;if(g<-c.r*.6||g>l.len+c.r*.6||m<-l.r*.6||m>c.len+l.r*.6)continue;const x=l.x+l.dx*Math.max(0,Math.min(l.len,g)),b=l.z+l.dz*Math.max(0,Math.min(l.len,g)),v=x*x+b*b;if(a&&v>a.distance)continue;const y=Math.round(x*2)+":"+Math.round(b*2);let w=n.get(y);const A=[];if(g>1.4&&A.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:g}),l.len-g>1.4&&A.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-g}),m>1.4&&A.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:m}),c.len-m>1.4&&A.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-m}),!(A.length<2)){for(const k of A)k.ang=Math.atan2(k.dz,k.dx);A.sort((k,M)=>k.ang-M.ang);for(let k=0;k<A.length;k++){const M=A[k],S=A[(k+1)%A.length];if(M.line===S.line)continue;let z=S.ang-M.ang;if(z<=0&&(z+=Math.PI*2),z<.48||z>2.62)continue;const C=Math.round(M.ang*20)+":"+Math.round(S.ang*20);if(w?.corners.has(C))continue;const F=Math.sin(z),P=Math.cos(z),L=(S.r+M.r*P)/F,I=(M.r+S.r*P)/F,E=Math.min(4.6,Math.max(1.8,Math.min(M.r,S.r)*.9)),T=E/Math.tan(z/2);if(L+T>M.avail+1.2||I+T>S.avail+1.2)continue;if(!w&&(w={centre:y,distance:v,corners:new Map},n.set(y,w),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const $ of n.values())(!a||$.distance>a.distance)&&(a=$);const _=[-M.dz,M.dx],N=x+M.dx*L+_[0]*M.r,B=b+M.dz*L+_[1]*M.r,H=N+M.dx*T,Z=B+M.dz*T,oe=N+S.dx*T,Q=B+S.dz*T,ce=H+_[0]*E,ye=Z+_[1]*E,Me=Math.atan2(Z-ye,H-ce);let de=Math.atan2(Q-ye,oe-ce)-Me;for(;de>Math.PI;)de-=Math.PI*2;for(;de<-Math.PI;)de+=Math.PI*2;const Ue=4,be=[];for(let $=0;$<=Ue;$++){const Fe=Me+de*$/Ue;be.push([ce+Math.cos(Fe)*E,ye+Math.sin(Fe)*E])}const J=N+(x-N)*.12,we=B+(b-B)*.12,W=M.r<=S.r?M.line:S.line,xe=[];for(let $=0;$<Ue;$++)xe.push([[J,.1192,we],[be[$][0],.1192,be[$][1]],[be[$+1][0],.1192,be[$+1][1]]]);w.corners.set(C,{line:W,tris:xe})}}}}const s=[];for(const f of[...n.values()].sort((l,o)=>l.distance-o.distance))if(s.length+f.corners.size<=i&&s.push(...f.corners.values()),s.length===i)break;return s}function ji(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of e){if(a>=t+r)break;const f=Math.max(0,(a-t)/r),l=Math.min(1,(s-t)/r);l<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(i,f),l,0]),i=l)}return i<1&&n.push([i,1,1]),n}function Ui(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],s=e[n-1],f=e[n+1],l=i-s[0],o=a-s[1],c=f[0]-i,u=f[1]-a,h=Math.hypot(l,o),d=Math.hypot(c,u);if(Math.min(h,d)<.01)continue;const p=1+(l*c+o*u)/(h*d);p<.5||t*Math.abs(l*u-o*c)/(h*d*p)>.45*Math.min(h,d)||(r[n]=[(o/h+u/d)/p,-(l/h+c/d)/p])}return r}const pc=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Fi(e,t,r){const n=e.points;if(e.bridge||!pc.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const s=[n[0]];let f=0;for(let l=1;l<n.length-1;l++){const o=n[l],[c,u]=o,h=c-n[l-1][0],d=u-n[l-1][1],p=n[l+1][0]-c,g=n[l+1][1]-u,m=Math.hypot(h,d),x=Math.hypot(p,g);f+=m;const b=Math.atan2(h*g-d*p,h*p+d*g),v=Math.abs(b);if(v<.045||v>1.96||Math.min(m,x)<.85){s.push(o);continue}const y=Math.tan(v/2),w=Math.min(Math.max(13,i*3.1),.43*Math.min(m,x)/y,Math.min(3.4,i*.29)/(1-Math.cos(v/2))),A=w*y,k=Math.max(3,Math.ceil(v/.063));if(w<a+3.2||k>r.left||t?.some(([P,L])=>P<f+A&&L>f-A)){s.push(o);continue}const M=h/m,S=d/m,z=Math.sign(b),C=c-M*A,F=u-S*A;s.push([C,F]);for(let P=1;P<k;P++){const L=v*P/k,I=w*Math.sin(L),E=z*w*(1-Math.cos(L));s.push([C+M*I-S*E,F+S*I+M*E])}s.push([c+A*p/x,u+A*g/x]),r.left-=k}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function Ea(e){const t=Ll(e),r=new Map,n=hc(t.roads,r),i=n===t.roads?t:{...t,roads:n},a=new Map,s=ys(i.roads,a),f={left:640},l=i.roads.map((c,u)=>{const h=Fi(c,a.get(c),f);return h!==c&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:s};const o={...t,roads:l};return t.full&&(o.full={...t.full,roads:t.full.roads.map(c=>r.get(c)||c)}),{visual:o,junctions:ys(l)}}const An=1024,Tt=An/2;let mc,gc;function ws(e=!1){const t=new Uint8Array(An*An*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(c,u,h,d,p,g){const m=Math.cos(p),x=Math.sin(p),b=Math.ceil(Math.abs(m*h)+Math.abs(x*d)),v=Math.ceil(Math.abs(x*h)+Math.abs(m*d)),y=1/(h*h),w=1/(d*d);for(let A=Math.max(4,Math.floor(u)-v);A<=Math.min(Tt-5,u+v);A++){const k=A-u;for(let M=Math.max(4,Math.floor(c)-b);M<=Math.min(Tt-5,c+b);M++){const S=M-c,z=m*S+x*k,C=m*k-x*S;if(z*z*y+C*C*w>1||e&&g&&!a&&Math.abs(C)>d*(1-z*z*y))continue;const F=(s+A*An+M)*4;g&&A>(a?54:88)?(t[F]=Math.min(225,e?g*(C>0?1.18:.71):Math.max(t[F],g*(C>0?1.04:.84))),t[F+2]=255):g||(t[F+1]=255),t[F+3]=255}}},l=function(c,u,h,d,p,g){const m=Math.cos(h)*d,x=Math.sin(h)*d;if(f(c+m*.5,u+x*.5,d*.56,p,h,0),c+=m,u+=x,g>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let v=-1;v<=1;v++){const y=h+b+v*(.48+n()*.6),w=v===0?.75+n()*.12:.55+n()*.24;l(c-v*v*m*.19,u-v*v*x*.19,y,d*w,p*.7,g-1)}}if(g<=2){const b=76+n()*66+.035*u;for(let v=0;v<(g?9:19);v++){const y=n()*6.283,w=Math.sqrt(n())*(g?16:27),A=3.2+n()*4.8;f(c+Math.cos(y)*w,u+Math.sin(y)*w,A,A*(.34+.28*n()),y+n()*.8,b*(.58+n()*.58))}}},o=function(c,u,h,d,p,g){const m=Math.cos(h)*d,x=Math.sin(h)*d;f(c+m*.5,u+x*.5,d*.55,p,h,0);const b=c+m,v=u+x;if(g>0){const y=g>=3?3:2;for(let w=0;w<y;w++){const A=(w+.35)/y,k=c+m*A,M=u+x*A;for(const S of[-1,1]){const z=h+S*(.72+.28*n())+(n()-.5)*.18;o(k,M,z,d*(.54-.12*A)*(1+.18*n()),p*.66,g-1)}}o(b,v,h+(n()-.5)*.16,d*(.64+.1*n()),p*.72,g-1)}if(g<=2){const y=68+n()*58+.032*v,w=g?14:26;for(let A=0;A<w;A++){const k=h+(n()-.5)*2.35,M=Math.sqrt(n())*(g?14:23),S=5.5+n()*6.5;f(b+Math.cos(k)*M,v+Math.sin(k)*M,S,S*(.14+.09*n()),k,y*(.54+n()*.54))}}};const a=i>=2,s=Tt*((i&1)+(i>>1)*An);if(e){let c=function(h,d,p,g,m){const x=Math.cos(p)*g,b=Math.sin(p)*g;if(f(h+x*.5,d+b*.5,g*.53,.9+m*1.1,p,0),m)for(let v=-1;v<=1;v++){const y=v===0?1:.54+.36*n(),w=v*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-p);c(h+x*y,d+b*y,p+w,g*(v===0?.78:.63+.15*n()),m-1)}else{const v=85+n()*100,y=a?28:11;for(let w=0;w<y;w++){const A=w/y,k=p+(w%2?1:-1)*((a?.88-.55*A:.45)+.86*n()),M=a?9+14*n():10+11*n(),S=h+x*A+Math.cos(k)*M*.84,z=d+b*A+Math.sin(k)*M*.84;f(S,z,M,M*(a?.095:.38+.19*n()),k,v*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;c(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])c(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const c of[-1,1])o(256,52,1.57+c*(.78+.22*n()),92+n()*16,4.2,3)}else{l(256,6,1.57+(n()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*n()),85+n()*15,4,4)}if(!e){const c=new Float32Array(Tt*Tt);for(const u of[51,22,9,4]){const h=Math.ceil(Tt/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),p=u>30?90:u>15?74:54;for(let g=0;g<Tt;g++){const m=g/u,x=m%1;for(let b=0;b<Tt;b++){const v=b/u,y=v%1,w=Math.floor(v)+Math.floor(m)*h;c[g*Tt+b]+=p*((1-x)*((1-y)*d[w]+y*d[w+1])+x*((1-y)*d[w+h]+y*d[w+h+1]))}}}for(let u=0;u<Tt;u++)for(let h=0;h<Tt;h++){const d=(s+u*An+h)*4;if(!t[d+2])continue;const p=c[u*Tt+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+p*1.75)),p<-51&&(t[d+2]=0)}}}return t}function Ii(e=!1){const t=e?gc??=ws(!0):mc??=ws(),r=new Ln(t,An,An);return r.generateMipmaps=!0,r.minFilter=En,r.magFilter=nn,r.needsUpdate=!0,r}const xc=new it(7231815),vc=new it(7886916),bc=[4877107,5798203,4152878,5337399].map(e=>new it(e)),yc=[3694395,4549955,3167542].map(e=>new it(e)),ma=2*Math.PI,_a=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function wc(e,t,r,n,i,a,s,f=0,l=null){const{pos:o,rgb:c,norm:u,uv:h,index:d}=e;let p=1021+((i+187009)%174659+174659)%174659;const g=()=>(p=p*16807%2147483647)/2147483647;g(),g(),g();const m=l===!0||g()<(s?.46:.24)&&l!==!1,x=m?yc:bc,b=x[Math.floor(g()*x.length)],v=m?vc:xc,y=n*(m?3.35+.75*g():2.78+.82*g()),w=a+ma*g();e.shadows.push({x:t,z:r,r:n,h:y,evergreen:m});function A(z,C,F,P,L,I,E,T,_,N,B){return o.push(t+z,f+C,r+F),u.push(P,L,I),c.push(E.r*T,E.g*T,E.b*T),h.push(_,N,B),o.length/3-1}function k(z){d.push(z,z+1,z+2,z+2,z+3,z)}const M=o.length/3,S=m?y*.82:y*.68;for(let z=0;z<6;z++){const C=w+z*ma/6,F=Math.cos(C),P=Math.sin(C);A(.072*n*F,0,.072*n*P,F,0,P,v,.52,z,0,-1),A((m?.018:.022)*n*F,S,(m?.018:.022)*n*P,F,0,P,v,.82,z,S,-1);const L=M+z*2,I=M+(z+1)%6*2;d.push(L,L+1,I,L+1,I+1,I)}for(let z=0;z<10;z++){const C=w+2.39996*z,F=Math.cos(C),P=Math.sin(C),L=z/9,I=m?y*(.18+.54*L):y*(.245+.21*L),E=m?.76*(1-.74*L)+.05:.72*(1-L)+.13*g(),T=n*Math.sqrt(Math.max(.04,1-E*E))*(m?.62*(1-.42*L):.92),_=m?Math.min(y*1.02,I+y*(.28-.08*L)+.06*y*(g()-.5)):y*(.7+.31*L+.19*(g()-.5)),N=n*E;if(z<5){const Z=o.length/3;for(let oe=0;oe<3;oe++){const Q=C+ma*oe/3,ce=Math.cos(Q),ye=Math.sin(Q);A(n*.042*ce,I,n*.042*ye,ce,0,ye,v,.66,oe,I,-1)}A(F*N*.72,I+(_-I)*.72,P*N*.72,F,0,P,v,.72,1,_,-1),d.push(Z,Z+1,Z+3,Z+1,Z+2,Z+3,Z+2,Z,Z+3)}const B=(m?2:0)+Math.floor(g()*2),H=(s?.78:.86)*(.72+.28*g());k(o.length/3);for(const[Z,oe]of[[-1,0],[1,0],[1,1],[-1,1]]){const Q=m&&oe>0?.52:1,ce=F*N*oe-P*T*Z*Q,ye=P*N*oe+F*T*Z*Q,Me=(B%2+.5+.496*Z)*.5,de=(Math.floor(B/2)+.004+.992*oe)*.5,Ue=Math.min(.92,H*(.34+.48*oe+.12*L));A(ce,I+(_-I)*oe,ye,F*.82-P*Z,-.12+.78*oe,P*.82+F*Z,b,Ue,Me,de,m?1:0)}}}const ga=new Map;function Mc(e,t){let r=ga.get(t);r||(r={texture:Ii(t),users:0},ga.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(ga.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function Na(e,t,r,n,i=null){if(!r.pos.length)return;const a=new _t;for(const[o,c]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new bt(c,3));a.setIndex(r.index);const s=new Rn({side:wn,vertexColors:!0}),f=Mc(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),i&&(o.vertexShader=`attribute float treePhase; varying float variety; varying vec3 limbLocal;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase=treePhase;
          limbLocal=position;
          limbLocal.xz+=.11*vec2(cos(phase),sin(phase));
          float profile=step(0.,sin(phase));
          variety=profile;
          float h=clamp(position.y/${i==="pine"?"3.08":"2.68"},0.,1.);
          float reach=length(position.xz);
          float turn=.22*sin(h*5.+phase);
          mat2 twist=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
          float width=${i==="pine"?"mix(.96, .72+.21*(1.-h),profile)":"mix(1.,.48+.36*h,profile)"};
          transformed.xz=twist*position.xz*width*(.95+.05*sin(phase+h*9.));
          float curve=${i==="pine"?"mix(-.17+.13*sin(phase+h*10.),-.045,profile)":"mix(-.31,.26,profile)"};
          transformed.y=clamp(position.y+smoothstep(.0,.2,h)*(1.-smoothstep(.78,1.,h))*reach*(curve+.14*sin(phase+position.x*5.+position.z*3.)),0.,${i==="pine"?"3.08":"2.68"});
        #endif
      `)),o.fragmentShader=`
      ${i?"varying float variety; varying vec3 limbLocal;":"const float variety=0.;"}
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=sprig.xy;
      vec3 coverage=texture2D(sprays,at,-1.15).rgb;
      float pixel=length(fwidth(at))*1024.;
      if(sprig.z< -.5){
        ${i?`
        // Object coordinates are continuous across the cylinder seam.
        // Fade short fissures first when a limb is only a few pixels wide.
        vec2 p=limbLocal.xz;
        float y=limbLocal.y;
        float grain=dot(p,vec2(52.,41.))+1.25*sin(11.*y+32.*p.x)+.75*sin(28.*y+55.*p.y);
        float lines=sin(grain*2.2+.58*sin(39.*y));
        float ridges=sin(grain+1.35*sin(2.8*grain-8.*y));
        float close=1.-smoothstep(.004,.024,length(fwidth(p)));
        float fine=1.-smoothstep(.002,.009,length(fwidth(p)));
        float bark=.79+.21*smoothstep(.025,.3,y);
        bark+=close*(.21*ridges-.32*smoothstep(.52,.94,lines))+.13*fine*sin(6.*grain+50.*y);
        diffuseColor.rgb*=max(.36,bark);
        `:`
        float ridge=at.x*17.+.75*sin(5.6*at.y+at.x*6.)+.35*sin(at.y*19.);
        float grain=sin(ridge)*sin(ridge*.63+at.y)+.52*sin(ridge*2.7+4.*at.y);
        diffuseColor.rgb*=1.+.32*grain*(1.-smoothstep(.025,.15,fwidth(at.x)));
        `}
      }else{
        float retain=sprig.z>.5?1.:leafSeason;
        float leaf=coverage.b*retain;
        float fleck=sin(at.x*297.+sin(at.y*179.))*sin(at.y*237.+at.x*101.);
        float dappling=sin(at.y*97.+3.*sin(at.x*134.))*sin(at.x*83.+at.y*57.);
        float detail=1.-smoothstep(16.,58.,pixel);
        float lobe=sin(67.*at.y+2.*sin(at.x*72.))*sin(53.*at.x+at.y*30.);
        float rim=length((fract(at*2.)-vec2(.5,.51))*vec2(1.,.89));
        float serrate=(.115*fleck+.058*sin(at.x*113.+at.y*89.))*(1.-smoothstep(9.,32.,pixel));
        float threshold=mix(.54,.26,smoothstep(6.,54.,pixel))+serrate+.26*dappling*detail+.08*lobe+.42*smoothstep(.36,.54,rim)*smoothstep(.27,.49,fract(at.y*2.));
        if(max(leaf,coverage.g)<threshold)discard;
        vec3 hue=mix(seasonTint,vec3(.92,1.06,.93),sprig.z*.88);
        float lit=clamp(coverage.r/max(.18,coverage.b),0.,1.);
        hue*=mix(vec3(1.),sprig.z>.5?vec3(.86,1.,1.18):vec3(1.26,1.14,.78),variety);
        vec3 foliage=diffuseColor.rgb*hue*(mix(.44,.55,sprig.z)+mix(.54,.45,sprig.z)*lit);
        foliage*=1.42+(.64*fleck+.52*dappling)*detail+.3*lobe;
        vec3 innerShadow=sprig.z>.5?vec3(.11,.21,.12):vec3(.165,.13,.10);
        diffuseColor.rgb=mix(innerShadow,foliage,smoothstep(.14,.48,leaf));
      }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      if(sprig.z>-.5)normal*=faceDirection;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      if(sprig.z>-.5){
        reflectedLight.indirectDiffuse*=.83;
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*.20*max(0.,-normal.z);
        reflectedLight.directDiffuse*=.82;
      }`).replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        float treeMist=1.-exp(-max(vFogDepth-140.,0.)/3100.);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,treeMist);
      #endif`)};const l=new Rt(a,s);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(l)}function Sc(e,t=!1){const r=_a();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new it(e?7362117:6773584),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(m=>new it(m)),f=Math.PI*2,l=e?3.08:2.68;function o([m,x,b],v,y,w,A,k,M,S,z){const C=1/Math.max(1,Math.hypot(m,b));return r.pos.push(m*C,Math.min(l,x),b*C),r.norm.push(v,y,w),r.rgb.push(A.r*k,A.g*k,A.b*k),r.uv.push(M,S,z),r.pos.length/3-1}function c([m,x,b],v,y,w){return[m+Math.cos(v)*y,x+w,b+Math.sin(v)*y]}function u(m,x,b,v,y=4){const w=Math.atan2(x[2]-m[2],x[0]-m[0]),A=Math.atan2(Math.hypot(x[2]-m[2],x[0]-m[0]),x[1]-m[1]),k=r.pos.length/3;for(let M=0;M<y;M++){const S=f*M/y,z=Math.cos(S),C=Math.sin(S),F=z*Math.cos(A)*Math.cos(w)-C*Math.sin(w),P=z*Math.cos(A)*Math.sin(w)+C*Math.cos(w),L=-z*Math.sin(A);for(const T of[m,x]){const _=T===m?b:v;o([T[0]+_*F,T[1]+_*L,T[2]+_*P],F,L,P,a,.68+T[1]*.12,M,T[1],-1)}const I=k+2*M,E=k+2*((M+1)%y);r.index.push(I,I+1,E,I+1,E+1,E)}}function h(m,x,b,v,y){const w=(e?2:0)+(i()<.5?0:1),A=s[Math.floor(i()*3)],k=l-m[1],M=c(m,x,b,Math.min(v,k*(.72+.27*i()))),S=(i()-.5)*Math.min(y*.48,Math.max(0,l-M[1])),z=r.pos.length/3;for(const[C,F]of[[-1,0],[1,0],[1,1],[-1,1]]){const P=c(F?M:m,x+Math.PI/2,y*C,S*C),L=Math.cos(x)-Math.sin(x)*C*.74,I=Math.sin(x)+Math.cos(x)*C*.74,E=(.57+.69*P[1]/l)*(.67+.52*F);o(P,L,.23+.73*F,I,A,E,(w%2+.5+.494*C)*.5,(Math.floor(w/2)+.006+.988*F)*.5,e?1:0)}r.index.push(z,z+1,z+2,z,z+2,z+3)}const d=m=>[.038*Math.sin(m*6),m*l,.047*Math.sin(m*4)],p=e?t?18:29:t?12:16;let g=d(0);for(let m=0;m<p;m++){const x=m/(p-1),b=e?.22+.67*x:.235+.37*x,v=d(b),y=m*2.39996+.45*i(),w=F=>.065*Math.pow(1-F,.84)+.005;if(m===0){const F=d(.046),P=d(.12);u(g,F,.119,.078,9),u(F,P,.078,w(.12),9),u(P,v,w(.12),w(b),9)}else u(g,v,w(g[1]/l),w(b),5);g=v;const A=e?.13+.68*(1-x):.76*(1-.68*x)+.1*i(),k=e?.04+.15*i():.34+.27*i()-.17*x,M=c(v,y,.49*A,k*.37),S=c(M,y+.6*(i()-.5),.4*A,k*.63),z=(e?.021:.037)*(1-.56*x);if(!t&&m<6){const F=c(v,y+.15*Math.sin(m*3.7),A*.23,k*.31);u(v,F,z*1.14,z*.84),u(F,M,z*.84,z*.68)}else u(v,M,z,z*.68);u(M,S,z*.72,z*.28,3);const C=t||e?2:3;for(let F=0;F<C;F++){const P=y+(F%2?-1:1)*(.52+.6*i())*(F===2?.1:1),L=F===C-1?S:M,I=c(L,P,A*(e?.06:F===2?.14:.33),k*(F===2?.15:.55));u(L,I,z*.42,.004,3);const E=.19+.24*i();if(e){const T=i(),_=.1+.21*T+.19*x;h(I,P,E*(1.12-.27*x),_,(.35-.15*x)*(.82+.32*T)),t||h(I,P+(F?-1:1)*(1.06+.4*T),E*.67,.39-.16*T+.08*x,.15+.1*T)}else h(I,P,E,.43+.32*i(),.38),h(I,P+1.2,E*.52,.57,.31)}}for(let m=0;m<5;m++)h(g,m*f/5,.18,l-g[1],e?.15:.32);return r}const kc={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Ac=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),zc=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Cc=new Set(["motorway","trunk","primary","secondary","tertiary"]),Pc=new Set(["driveway","parking_aisle","alley"]);function Ja(e={}){const t=e.roadClass,r=t==="track",n=zc.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=kc[Ac.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Cc.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Pc.has(e.service),p=a===1&&!(l>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&l<2,g=!!e.tracktype&&!o&&l<2,m=t==="service"&&l<2;let x=0;!f&&!n&&!r&&!d&&!p&&!g&&!m&&l!==1&&(l>=2?x=!o&&!u&&h>0&&h<4.5?0:l:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const b=x?u?2:1:0;return{surface:a,base:s,natural:f,track:r,walk:n,lanes:x,flow:b,centerline:x>=2&&b===1,edgeLine:x>=2&&(h>=5||o)}}function jc(e){const{surface:t,base:r,natural:n,track:i,walk:a,lanes:s,flow:f}=Ja(e),l=new it(r);t===0&&!e.surface&&(i||a)&&l.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,c=o<.45?l.clone().multiplyScalar(.69):new it(8948104);return{paving:l,curb:c,margin:o,info:[t,s,f,a?2:i?1:0]}}function Uc(){const e=[];return{startRoad(t,r){const n=jc(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:a,info:s}=e[i],f=e[i+1]?.first??r;for(let l=a;l<f;l++)n.set(s,l*4)}t.setAttribute("roadInfo",new si(n,4)),e.length=0}}}const Fc=`
  // Filter sub-pixel grains and groove patterns as the camera backs out.
  float pixel=max(length(fwidth(groundUV)),.001);
  float grit=1.-smoothstep(.009,.044,pixel);
  float aggregate=mottling-(pores-.5)*.25*(1.-grit);
  // Filter the aggregate before its footprint falls below one screen
  // pixel. The two scales are fixed in metres, never in screen space.
  vec2 chipUV=mat2(.847,.531,-.531,.847)*groundUV;
  float fleck=(hashSite(floor(chipUV*103.+pores*.32))-.5)*(1.-smoothstep(.003,.014,pixel));
  float chips=(noiseSite(chipUV*17.8)-.5)*(1.-smoothstep(.022,.105,pixel));
  float stain=(noiseSite(groundUV*.63)-.5)*(1.-smoothstep(.48,1.55,pixel));
  float patina=noiseSite(groundUV*.064+vec2(18.2,-4.7));
  float halfWidth=siteUV.z,dist=abs(siteUV.x);
  float edgeAA=max(.012,fwidth(siteUV.x)*.52);
  float alongAA=max(.04,fwidth(siteUV.y)*.52);
  float polish=0.,paint=0.,joints=0.,centre=0.;
  vec4 flags=floor(surfaceInfo+.5);
  float surface=flags.x, lanes=flags.y;
  bool loose=surface>=3.,path=flags.w==2.;
  if(surface==0.&&flags.w==0.){
    float filtered=1.-smoothstep(.25,1.1,pixel);
    aggregate=.5+(aggregate-.5-.17*(pores-.5)*grit)*filtered+.85*fleck+.77*chips+.33*stain;
  }
  if(halfWidth>0.){
    if(surface==1.||surface==2.){
      // A subtle joint texture, not a structural slab or paving schedule.
      bool slab=surface==1.;
      float course=slab ? 4.5 : .22;
      float col=slab ? max(2.6,halfWidth) : .44;
      float joint=slab ? .012 : .006;
      float shift=slab ? 0. : mod(floor(siteUV.y/course),2.)*col*.5;
      float row=lineSite(mod(siteUV.y+course*.5,course)-course*.5,joint,alongAA);
      float seam=lineSite(mod(siteUV.x+shift+col*.5,col)-col*.5,joint,edgeAA);
      joints=max(row,seam)*(1.-smoothstep(.03,slab ? .42 : .125,pixel));
    }
    if(loose){
      float grain=hashSite(floor(groundUV*10.));
      aggregate+=(grain-.5)*(surface==3. ? .72 : .32)*(1.-smoothstep(.055,.32,pixel));
      aggregate+=.32*(patina-.5);
      if(flags.w==1.&&halfWidth>1.){
        float rut=lineSite(dist-min(.77,halfWidth*.56),.16,.19+edgeAA);
        polish=rut*(.65+.65*patina);
      }
      if(path)polish=(1.-smoothstep(0.,halfWidth,dist))*.52;
    }else if(lanes>0.&&siteUV.w>.5){
      // 왕복 2차로 이상: 황색 중앙선(실선) + 양쪽 흰 가장자리선(실선), 다차로는 백색 점선 차선.
      float stride=2.*halfWidth/lanes;
      float across=siteUV.x+halfWidth;
      float id=floor(across/stride+.5);
      float lane=mod(across,stride)-stride*.5;
      polish=lineSite(abs(lane)-min(.76,stride*.26),.18,.24+edgeAA)*(.4+.6*patina);
      float edgeDist=abs(halfWidth-dist-.24);
      float shoulder=halfWidth>=2.5?clamp((.068+edgeAA-edgeDist)/(2.*edgeAA),0.,min(1.,.068/edgeAA))*.86:0.;
      float laneStripe=0.;
      bool divider=false;
      if(id>0.&&id<lanes){
        divider=flags.z==1.&&(id*2.==lanes||(mod(lanes,2.)>.5&&id==floor(lanes*.5)));
        float dash=lineSite(mod(siteUV.y,8.)-4.,1.85,alongAA);
        float thickness=divider ? .095 : .076;
        float centreDist=abs(across-stride*id);
        // Pixel coverage instead of a hard threshold when orbiting out.
        float stripe=clamp((thickness+edgeAA-centreDist)/(2.*edgeAA),0.,min(1.,thickness/edgeAA));
        laneStripe=stripe*(divider?1.:dash);
      }
      centre=(divider&&laneStripe>=shoulder)?1.:0.;
      float wear=clamp(.89+.26*(aggregate-.5),.62,.98);
      paint=max(shoulder,laneStripe)*wear*(1.-smoothstep(.28,1.15,edgeAA));
    }
  }
  diffuseColor.rgb*=.98+.49*(aggregate-.5)+.18*(patina-.5)-.12*polish-.24*joints;
  vec3 marking=mix(vec3(.88,.87,.81),vec3(1.,.53,.013),centre);
  diffuseColor.rgb=mix(diffuseColor.rgb,marking,paint);
  float damp=siteWet*clamp(.78+.4*(patina-.5)+.1*polish,.55,1.);
  diffuseColor.rgb*=1.-damp*(loose ? .46 : .36);
  float dusting=siteSnow*smoothstep(.23,.78,aggregate+.21*(patina-.5)-.24*polish);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.67,.73),dusting);
`,Ic=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Bc=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Rc(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=Ic.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,a,s,f,l]=r[0];return{id:n,shell:i,accent:a,roof:s,stripe:f,signHeight:l,rise:1,...Bc.get(t)}}function Xo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Dc(e,t,r){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[a],l=e[i][0]-s,o=e[i][1]-f,c=Math.hypot(l,o),u=Xo(c);if(u<6||u>=16||Math.abs(l*t+o*r)>=c*.4)continue;const h=Math.sign(l*r-o*t),d=h*((s+l*.5)*t+(f+o*.5)*r)+c*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i})}return new Set([...n.values()].map(i=>i.i))}const Bi="vec3(1.064,0.993,0.921)",Lc=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Ec=[8424592,9606806,7572872,8750981,9605258],Ht=e=>e-Math.floor(e),Ms=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Ss=[10066585,11579308,6776937,8882311,7829625],_c=[7631989,6579558,8947847,7895417],Nc=[9656905,8281418,10252884],Tc=[14275267,13353131,13816524],Vc=[4936024,8277308,4152954,7107191],Wc=[12696496,11183257,7764865,9335139,11906721],Hc=[7830913,8685704,7173241],Oc=[13813942,13221545,10841435],Gc=[6187891,7886410],qc=[9195843,8214346,12170151],Xc=[4935767,7030846],Yc=[13025975,11647681,10331821],Kc=[6055276,4287317,8014911];function $c(e,t,r,n,i=!1,a=!1){if(i)return{shell:r,roof:n};const s=l=>l[Math.min(l.length-1,Math.floor(Ht(t*17.31)*l.length))],f=l=>l[Math.min(l.length-1,Math.floor(Ht(t*11.73)*l.length))];if(e===Xe.factory||e===Xe.warehouse){const l=e===Xe.warehouse?Math.floor(Ht(t*13.7)*4):Math.floor(Ht(t*17.31)*Ss.length);return{shell:Ss[l],roof:f(_c)}}if(e===Xe.house){const l=a&&Ht(t*3.7)<.52;return{shell:s(l?Nc:Tc),roof:f(Vc)}}return e===Xe.shop?{shell:s(Wc),roof:f(Hc)}:e===Xe.school?{shell:s(Oc),roof:f(Gc)}:e===Xe.religious?{shell:s(qc),roof:f(Xc)}:e===Xe.greenhouse?{shell:13293272,roof:12372686}:e===Xe.barn?{shell:s(Yc),roof:f(Kc)}:e===Xe.civic?{shell:s([12894391,11843772,12365730]),roof:f([7239808,8159877])}:{shell:r,roof:n}}const Ta=1e-9,Ri=e=>e>=17-Ta;function Zc(e,t,r,n,i,a){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!Ri(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,f=-1/0,l=1/0,o=-1/0;for(const[h,d]of e){const p=h*i+d*a,g=d*i-h*a;s=Math.min(s,p),f=Math.max(f,p),l=Math.min(l,g),o=Math.max(o,g)}const c=f-s,u=o-l;return u>=8-Ta&&n>=c*.85-Ta&&Math.abs(Ot(e))>=1.8*c*u?n:0}function Jc(e,t,r){let n=1/0,i=1/0,a=0,s=1,f=0;for(let m=0,x=e.length-1;m<e.length;x=m++){const[b,v]=e[m],y=b-e[x][0],w=v-e[x][1];n=Math.min(n,b),i=Math.min(i,v);const A=Math.hypot(y,w);if(!A||A<a)continue;const k=y<0||y===0&&w<0?-1:1,M=y*k/A,S=w*k/A;(A>a||M>s||M===s&&S>f)&&(a=A,s=M||0,f=S||0)}const l=Ht(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=Ht(l*23.37),c=Zc(e,r,t,a,s,f),u=r?.residential?5:c?4:r?.floors?1:t<10&&Ri(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(Ht(l*13.51)*5),d=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:Ec[Math.floor(Ht(l*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*Ht(l*41)),g=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let m=0;for(const w of r.sign)m=Math.imul(m,31)+w.charCodeAt(0)>>>0;const x=Rc(r.sign);if(x)return{kind:u,seed:Ht(m*.61803398875),pitch:3.8,levels:g,ux:s,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[b,v,y]=Ms[m%Ms.length];return{kind:u,seed:Ht(m*.61803398875),pitch:3.8,levels:g,roof:y,shell:b,accent:v,ux:s,uy:f}}return r?.levels?{kind:u,seed:l,pitch:3.8,levels:g,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:l,pitch:p,levels:g,roof:d,shell:Lc[u-1][h],ux:s,uy:f,hall:c}}const Qc=`
  float siteGlass=0.;
  vec3 siteEmission=vec3(0.);
  bool dressed=siteAerial>.5;
  // [2026-12-21 주변환경 1차] A3 +80 은 확인된 주택 태그. useId·정면·1층 판정에서는 뺀다.
  float useRaw=siteUse;
  bool brickOk=useRaw>79.5;
  float useBody=useRaw-(brickOk?80.:0.);
  // [2026-12-21 주변환경 3차] Apple·모바일 GPU에서 mod(44.,20.)이 4.000001로 계산되어 도로 정면 공장(44=4+40)에서
  // useId==4. 가 거짓이 되는 부동소수점 오차를 반올림으로 방지한다.
  float useId=floor(mod(floor(useBody+.5),20.)+.5);
  bool frontage=useBody>39.5;
  bool lowFace=mod(useBody,40.)>19.5;
  if(siteUV.z>0.||lowFace){
    float kind=floor(siteUV.z);
    vec2 uv=fract(siteUV.xy),cell=floor(siteUV.xy);
    vec2 pixel=fwidth(siteUV.xy);
    vec2 aa=clamp(pixel*.55,vec2(.001),vec2(.24));
    float detail=1.-smoothstep(.05,.31,max(pixel.x,pixel.y));
    float face=floor(fract(siteUV.z)*83.);
    float room=hashSite(cell+vec2(face,3.4));
    float suite=hashSite(vec2(floor((cell.x+face)/3.),cell.y+face));
    float row=hashSite(vec2(cell.y,floor(siteUV.w*37.)));
    float base=1.-step(.5,cell.y);
    bool factory=kind==4.||kind==6.;
    bool tower=kind==3.;
    bool home=kind==5.;
    bool strip=kind==2.;
    bool apartment=useId==1.,retail=useId==2.,house=useId==3.;
    bool works=useId==4.,warehouse=useId==5.,otherUse=useId==6.;
    bool civic=useId==7.,school=useId==8.,religious=useId==9.;
    bool greenhouse=useId==10.,barn=useId==11.,officeWall=useId==12.;
    if(useId>0.){
      factory=works||warehouse;
      home=apartment;
      tower=otherUse&&cell.y>=4.;
      strip=retail&&frontage;
    }
    float shop=(retail&&frontage)?base:0.;
    bool doorway=shop>.5&&cell.x==0.;
    // Derivatives in the same screen direction cancel perspective. Measure the
    // wall locally so the personnel door never shrinks with a capped shutter.
    float perMetreY=pixel.y/max(.00001,fwidth(sitePos.y));
    float metresAcross=length(dFdx(sitePos.xz))+length(dFdy(sitePos.xz));
    float perMetreX=pixel.x/max(.00001,metresAcross);
    float doorTop=clamp(2.1*perMetreY,.01,.81);
    bool serviceDoor=kind==6.&&cell.x==1.&&base>.5&&
      (barn||doorTop+.055>=.68||uv.y<doorTop+.035);
    float stack=hashSite(vec2(cell.x+face,siteUV.w*73.+2.));
    float bay=mod(cell.x,3.);
    float style=fract(siteUV.w*6.17+.2);
    float balcony=home?step(.5,bay):0.;
    float living=home?step(1.5,bay):0.;
    float pier=.10+siteUV.w*.075+step(.76,stack)*.13;
    vec2 lo=vec2(pier,.24+.09*style);
    vec2 hi=vec2(1.-pier,.80+.05*style);
    if(strip){
      float post=mix(.03,.11,step(.81,stack));
      lo=vec2(post,.21+.10*style);hi=vec2(1.-post,.84);
    }
    if(tower){
      float spine=mix(.03,.09,step(.85,stack));
      lo=vec2(spine,.14+.07*style);hi=vec2(1.-spine,.89);
    }
    if(home){
      float jamb=mix(.115,.038,living)+.032*style;
      lo=mix(vec2(.29+.045*style,.34),vec2(jamb,.16-.07*living),balcony);
      hi=mix(vec2(.71-.045*style,.76),vec2(1.-jamb,.88+.02*living),balcony);
    }else if(works){
      // Factory: high horizontal clerestory strip window above sandwich panel wall.
      lo=vec2(.055,.665+.03*style);hi=vec2(.945,.85);
    }else if(warehouse){
      // Warehouse: narrower, higher clerestory ventilation/daylight band.
      lo=vec2(.15,.715);hi=vec2(.85,.84);
    }else if(house){
      // Detached house: compact double-sash window with generous wall surrounding.
      float jamb=mix(.275,.345,step(.52,stack));
      lo=vec2(jamb,.385);hi=vec2(1.-jamb,.735);
    }else if(retail){
      float margin=frontage?.075:.22;
      lo=vec2(margin,.245);hi=vec2(1.-margin,.815);
    }else if(school){
      lo=vec2(.10,.275);hi=vec2(.90,.82);
    }else if(officeWall){
      float jamb=mix(.185,.285,style);
      lo=vec2(jamb,.125+.075*base);hi=vec2(1.-jamb,.89);
    }else if(civic){
      lo=vec2(.145,.245);hi=vec2(.855,.815);
    }else if(religious){
      lo=vec2(.30,.195);hi=vec2(.70,.855);
    }else if(greenhouse){
      lo=vec2(.025,.07);hi=vec2(.975,.94);
    }else if(barn){
      lo=vec2(.05,.39);hi=vec2(.95,.795);
    }else if(factory){
      lo=vec2(.065,.68);hi=vec2(.935,.865);
    }
    if(shop>.5){
      lo=vec2(.038,doorway?.005:.055);hi=vec2(.962,.675);
      if(doorway){lo.x=.22;hi.x=.78;}
    }
    // Don't split the barn curtain into a floating strip above the side door.
    if(serviceDoor){
      float halfDoor=clamp(.5*perMetreX,.01,.30);
      lo=vec2(.38-halfDoor,0.);hi=vec2(.38+halfDoor,doorTop);
    }
    vec2 gap=min(uv-lo,hi-uv);
    if(religious){
      // Semi-circular arched window head for churches / religious halls.
      float rx=(hi.x-lo.x)*.5,cy=hi.y-rx;
      if(uv.y>cy){
        float arch=rx-length(vec2(uv.x-(lo.x+hi.x)*.5,(uv.y-cy)*.92));
        gap=vec2(arch,arch);
      }
    }
    vec2 mask=smoothstep(-aa,aa,gap);
    float opening=mask.x*mask.y;
    if(!frontage&&!home&&!school&&!civic&&!officeWall&&!greenhouse&&!barn&&mod(cell.x,2.)>.5){
      if(!house||mod(cell.x,3.)>.5){opening=0.;mask.x=0.;}
    }
    if(warehouse&&!frontage&&mod(cell.x,2.)>.5){opening=0.;mask.x=0.;}
    vec2 edge=min(uv,1.-uv);
    float rib=lineSite(fract(uv.x*10.)-.5,.048,clamp(aa.x*10.,.02,.42));
    float seam=max(factory?0.:lineSite(edge.x,.004,aa.x),lineSite(edge.y,.009,aa.y));
    float wear=factory?noiseSite(vec2(siteUV.x*.75,siteUV.y*2.)+face):noiseSite(vec2(siteUV.x*4.,siteUV.y*.56)+face);
    float band=1.-smoothstep(.02,.09,edge.y);
    float shade=(.90+.15*wear)*(1.-.065*band-.13*seam*detail);

    // Exterior surface material rules (active in both base and aerial-blended modes).
    // [2026-12-21 주변환경 1차] A3 용도 미상(brickOk 없음)은 벽돌로 칠하지 않는다.
    bool brickHouse=house&&brickOk&&fract(siteUV.w*3.7)<.52;
    vec3 mineral=mix(vec3(.155,.19,.22),vec3(.28,.30,.315),style);
    float plinth=base*(1.-smoothstep(.085-aa.y,.112+aa.y,uv.y));
    float ledge=lineSite(uv.y-.111,.008,aa.y)*base*detail;

    if(factory){
      // [2026-12-21 주변환경 3차] 민 회색 상자였던 주변 공장·창고 외벽을 실물 크기(m) 샌드위치판넬·골판 벽으로 표현.
      // 한국 산단·농공단지 공장 외벽 실물 비율: 가로 중도리(C형강) 직결·배수에 유리한 종시공(세로 골판·세로 판넬) 약 65%,
      // 사무겸용·메탈사이딩 외관의 횡시공(1,000mm 가로 판넬 적층 + 판넬 내부 가는 가로 골) 약 35%.
      // 건물 단위 seed(siteUV.w)로 결정하여 한 건물·한 벽 안에서 결 방향이 섞이지 않게 하고, shell 고유 색상은 유지한다.
      diffuseColor.rgb*=mix(.94,1.04,style);
      bool vertPanel=fract(siteUV.w*29.41+.13)<.65;
      float panelVar=fract(siteUV.w*43.17);
      float panelShade=1.;
      if(vertPanel){
        // [2026-12-21 주변환경 3차] 유효폭 1,000mm 판넬 법칙에 맞춰 1m의 정수 등분인 0.20m(5골/m)·0.25m(4골/m, V-250) 세로 골을
        // (k+0.5) 중앙에 배치해 1.0m 세로 이음새가 항상 골 사이 평탄부에 놓이게 한다.
        // sRGB 감마·항공 혼합 후에도 눈높이 명암 대비가 약 10~12%(목표 8~14%)로 또렷하게 읽히게 하고, 골 주기 <3픽셀이면 평균(1.0)으로 소멸.
        float ribPitch=panelVar<.5?.20:.25;
        float ribCoord=siteAlong/ribPitch;
        float ribPx=fwidth(ribCoord);
        float ribFade1=1.-smoothstep(.17,.33,ribPx);
        float ribFade2=1.-smoothstep(.085,.165,ribPx);
        float ribAng=6.2831853*(fract(ribCoord)-.5);
        float ribWave=.096*(ribFade1*sin(ribAng)+.5*ribFade2*sin(2.*ribAng));
        float seamPx=fwidth(siteAlong);
        float seamDist=.5-abs(fract(siteAlong)-.5);
        float seamHalf=max(.014,seamPx*.65);
        float seamFade=1.-smoothstep(.17,.33,seamPx);
        float vSeam=(1.-smoothstep(seamHalf*.3,seamHalf*1.35,seamDist))*min(1.,.024/seamHalf)*seamFade;
        float panelTone=(hashSite(vec2(floor(siteAlong),face))-.5)*.036*seamFade;
        panelShade=1.+ribWave+panelTone-.24*vSeam;
      }else{
        // [2026-12-21 주변환경 3차] 횡시공: 월드 높이(sitePos.y) 기준 1.0m 가로 판넬 이음선(건물 4면 모서리 정합) +
        // 판넬 안 가는 가로 골(1/6m≈0.167m 또는 0.20m) + 5.0m 스팬 세로 조인트. 각 주기가 3픽셀 미만이면 평균 밝기로 소멸.
        float hPanel=sitePos.y-.22;
        float hRibPitch=panelVar<.5?(1./6.):.20;
        float hRibCoord=hPanel/hRibPitch;
        float hRibPx=fwidth(hRibCoord);
        float hRibFade=1.-smoothstep(.17,.33,hRibPx);
        float hRibWave=-.074*hRibFade*sin(6.2831853*(fract(hRibCoord)-.5));
        float hSeamPx=fwidth(hPanel);
        float hFrac=fract(hPanel);
        float hSeamDist=.5-abs(hFrac-.5);
        float hSeamHalf=max(.015,hSeamPx*.65);
        float hSeamFade=1.-smoothstep(.17,.33,hSeamPx);
        float hSeam=(1.-smoothstep(hSeamHalf*.3,hSeamHalf*1.35,hSeamDist))*min(1.,.025/hSeamHalf)*hSeamFade;
        float hLip=smoothstep(.92,.97,hFrac)*(1.-smoothstep(.97,1.,hFrac))*hSeamFade;
        float colCoord=siteAlong/5.;
        float colPx=fwidth(colCoord);
        float colDist=(.5-abs(fract(colCoord)-.5))*5.;
        float colHalf=max(.016,fwidth(siteAlong)*.65);
        float colSeam=(1.-smoothstep(colHalf*.3,colHalf*1.35,colDist))*min(1.,.024/colHalf)*(1.-smoothstep(.17,.33,colPx));
        float panelTone=(hashSite(vec2(floor(colCoord),floor(hPanel)+face))-.5)*.032*hSeamFade;
        panelShade=1.+hRibWave+panelTone+.045*hLip-.245*hSeam-.15*colSeam;
      }
      // [2026-12-21 주변환경 3차] 상부 마감 후레싱 띠(진한 동계열, 창 상단 위~파라펫 빈틈 없이 연결)와
      // 하부 콘크리트 줄기초 띠(약 0.22m 실제 높이, 하단 접지 감쇠에서도 읽히는 밝은 중립 콘크리트 회색 + 베이스 후레싱 턱 그림자) 보강.
      float capStart=1.-clamp(.26*perMetreY,.036,.11);
      float capBand=smoothstep(capStart-aa.y,capStart+aa.y,uv.y);
      float capDrip=smoothstep(capStart-.034,capStart,uv.y)*(1.-capBand);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.44,capBand*.92);
      float plinthTop=clamp(.22*perMetreY,.022,.095);
      float fPlinth=base*(1.-smoothstep(plinthTop-aa.y,plinthTop+aa.y,uv.y));
      float plinthLip=base*lineSite(uv.y-plinthTop,.007,aa.y)*detail;
      float lowLift=1./(.72+.28*smoothstep(0.,4.5,sitePos.y));
      vec3 concCol=mix(vec3(.49,.485,.46),vec3(.57,.565,.54),style)*(.94+.12*mottling)*lowLift;
      diffuseColor.rgb=mix(diffuseColor.rgb,concCol,fPlinth*.93);
      float panelZone=(1.-fPlinth)*(1.-capBand);
      float baseContact=base*(1.-fPlinth)*(1.-smoothstep(plinthTop,plinthTop+.055,uv.y));
      shade*=mix(1.,panelShade,panelZone)*(1.-.22*capDrip-.22*plinthLip*(1.-fPlinth)-.14*baseContact);
      plinth=0.;
      ledge=0.;
    }else if(house){
      if(brickHouse){
        vec3 brickCol=mix(vec3(.33,.145,.105),vec3(.26,.165,.115),style);
        diffuseColor.rgb=mix(diffuseColor.rgb,brickCol,dressed?.76:.52);
        // [2026-12-21 주변환경 1차] A3 줄눈은 층수(siteUV.y*13)가 아니라 한 단 0.067m.
        float course=sitePos.y/0.067;
        float rowIdx=floor(course);
        float hMortar=lineSite(abs(fract(course)-.5),.045,min(.45,fwidth(course)));
        float vMortar=lineSite(abs(fract(siteUV.x*8.+.5*mod(rowIdx,2.))-.5),.038,min(.45,8.*aa.x));
        float mortar=max(hMortar,vMortar*.85)*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.49,.45),mortar*.42);
        shade*=1.-.09*hMortar*detail-.22*smoothstep(.82,.99,uv.y);
      }else{
        // [2026-12-21 주변환경 1차] A1-① 크림 덮어쓰기 74%를 저채도 중립으로. 지붕색이 정점에 있으면 그 색상만 낮게 남긴다.
        float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
        vec3 stuccoCol=mix(vec3(yWall),diffuseColor.rgb,.26)*.82;
        diffuseColor.rgb=mix(diffuseColor.rgb,stuccoCol,dressed?.74:.48);
        shade*=1.-.22*smoothstep(.82,.99,uv.y);
      }
    }else if(retail){
      // [2026-12-21 주변환경 1차] A1-① 크림 덮어쓰기 68%를 저채도 중립으로.
      float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      vec3 kept=mix(vec3(yWall),diffuseColor.rgb,.24);
      vec3 retailWall=mix(kept*.92,vec3(yWall*.58),step(.58,style));
      diffuseColor.rgb=mix(diffuseColor.rgb,retailWall,dressed?.68:.42);
      float spandrel=lineSite(uv.y-.92,.022,aa.y)*detail;
      shade*=1.-.16*spandrel;
    }else if(school){
      // [2026-12-21 주변환경 1차] A1-① 크림 덮어쓰기 64%를 저채도 중립으로. 벽돌 기둥은 그대로.
      float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      vec3 cream=mix(vec3(yWall),diffuseColor.rgb,.22)*.86;
      vec3 brickPier=vec3(.34,.16,.12);
      float lowSkirt=base*(1.-smoothstep(.24-aa.y,.26+aa.y,uv.y));
      float pierBand=1.-smoothstep(.05,.085+aa.x,edge.x);
      diffuseColor.rgb=mix(diffuseColor.rgb,cream,.64);
      diffuseColor.rgb=mix(diffuseColor.rgb,brickPier,max(lowSkirt*.82,pierBand*.55));
      shade*=1.-.18*lineSite(uv.y-.94,.025,aa.y)*detail;
    }else if(religious){
      vec3 churchBrick=fract(siteUV.w*5.3)<.72?mix(vec3(.32,.14,.105),vec3(.25,.15,.11),style):vec3(.46,.44,.40);
      diffuseColor.rgb=mix(diffuseColor.rgb,churchBrick,.70);
      float hCourse=lineSite(abs(fract(siteUV.y*12.)-.5),.04,min(.45,12.*aa.y));
      shade*=1.-.10*hCourse*detail;
    }else if(greenhouse){
      vec3 poly=vec3(.52,.59,.61);
      diffuseColor.rgb=mix(diffuseColor.rgb,poly,.75);
    }else if(barn){
      // Livestock barn: lower 38% concrete wall + upper panel/frame.
      float wallLow=1.-smoothstep(.36-aa.y,.39+aa.y,uv.y);
      vec3 conc=vec3(.42,.41,.38);
      // [2026-12-21 주변환경 1차] A1-① 고채도 파랑 vec3(.20,.31,.42) 제거. 저채도 중립.
      float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      vec3 upperPanel=mix(vec3(yWall),diffuseColor.rgb,.18)*.90;
      diffuseColor.rgb=mix(upperPanel,conc,wallLow);
      shade*=1.-.16*rib*detail*(1.-wallLow);
      plinth=0.;
    }else if(apartment){
      float pierSide=1.-smoothstep(.038,.09+aa.x,edge.x);
      float course=1.-smoothstep(.025,.078+aa.y,edge.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,mineral,.28*(1.-balcony)+.26*pierSide*detail);
      shade*=1.+.20*course-.19*lineSite(uv.y-.938,.025,aa.y)*detail;
    }else if(officeWall){
      vec3 stone=mix(vec3(.29,.28,.26),vec3(.46,.45,.415),style);
      float joints=lineSite(fract(uv.y*5.+.5)-.5,.019,min(.48,aa.y*5.));
      float pilaster=1.-smoothstep(.065,.09+aa.x,edge.x);
      float recess=lineSite(edge.x-.095,.017,aa.x);
      diffuseColor.rgb=mix(diffuseColor.rgb,stone,.82);
      shade*=1.+detail*(.065*pilaster-.21*recess-.12*joints-.18*band);
    }else if(dressed){
      // [2026-12-21 주변환경 1차] A1-① 용도 미상 크림(0.53,0.52,0.49) 대신 정점색의 낮은 채도.
      float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      vec3 neutralWall=mix(vec3(yWall),diffuseColor.rgb,.22);
      diffuseColor.rgb=mix(diffuseColor.rgb,neutralWall,.45);
    }

    if(home){
      float soffit=smoothstep(.73,.976,uv.y)*(1.-smoothstep(.976,1.,uv.y));
      float slab=lineSite(uv.y-.058,.022,aa.y);
      shade*=mix(.85,.99,balcony)*(1.-.24*soffit+.115*slab*detail);
    }
    if(strip||tower)shade*=.81+.17*smoothstep(.02,.17,edge.y);
    if(!greenhouse)diffuseColor.rgb=mix(diffuseColor.rgb,mineral,plinth*.82);
    shade*=1.+ledge*.24;
    diffuseColor.rgb*=shade;

    // Retail 1F text-free colored sign fascia band above ground-floor shopfront glazing.
    if(shop>.5){
      float fasciaX=1.-smoothstep(.93-aa.x,.95+aa.x,abs(uv.x-.5)*2.);
      float fasciaY=smoothstep(.705-aa.y,.725+aa.y,uv.y)*(1.-smoothstep(.905-aa.y,.925+aa.y,uv.y));
      float fascia=fasciaX*fasciaY;
      if(fascia>.001){
        float fPick=floor(fract(siteUV.w*19.7)*6.);
        vec3 bandCol=fPick<1.?vec3(.08,.19,.40):
          fPick<2.?vec3(.13,.16,.20):
          fPick<3.?vec3(.07,.24,.16):
          fPick<4.?vec3(.34,.09,.10):
          fPick<5.?vec3(.27,.15,.08):vec3(.42,.28,.08);
        float accentLine=smoothstep(.855-aa.y,.875+aa.y,uv.y);
        vec3 accentCol=mix(bandCol*1.65+vec3(.10),vec3(.74,.67,.52),.42);
        vec3 signPlate=mix(bandCol,accentCol,accentLine*.84);
        float border=max(lineSite(uv.y-.715,.010,aa.y),lineSite(uv.y-.915,.010,aa.y));
        signPlate*=.88+.14*smoothstep(.71,.90,uv.y);
        signPlate=mix(signPlate,vec3(.04,.045,.05),border*.60*detail);
        diffuseColor.rgb=mix(diffuseColor.rgb,signPlate,fascia);
      }
    }

    if(kind==6.&&(!dressed||factory||barn)&&cell.x==0.&&base>.5){
      // Large industrial / barn metal overhead roll shutter.
      float top=fract(siteUV.z);
      float edgeX=abs(uv.x-.5);
      float halfW=min(.465,2.25*perMetreX);
      float jamb=lineSite(edgeX-halfW,.019,aa.x);
      float rail=lineSite(uv.y-top,.024,aa.y);
      float pitch=max(.001,.105*perMetreY);
      float slat=lineSite(fract(uv.y/pitch)-.5,.075,clamp(aa.y/pitch,.01,.45));
      float fine=1.-smoothstep(.24,.8,pixel.y/pitch);
      float shutter=(1.-smoothstep(halfW-aa.x,halfW+aa.x,edgeX))*
        (1.-smoothstep(top-aa.y,top+aa.y,uv.y));
      float frame=max(jamb*(1.-smoothstep(top,top+.04,uv.y)),rail*(1.-smoothstep(halfW,halfW+.045,edgeX)));
      vec3 metal=mix(vec3(.18,.22,.26),vec3(.38,.41,.43),style);
      metal*=(.68+.32*smoothstep(0.,.20,top-uv.y))*(1.-.42*slat*fine);
      float sill=lineSite(uv.y-.022,.015,aa.y);
      float hood=lineSite(uv.y-top+.038,.016,aa.y);
      metal*=1.-(.38*sill+.26*hood)*detail;
      metal*=.84+.16*smoothstep(.0,.085,halfW-edgeX);
      diffuseColor.rgb=mix(diffuseColor.rgb,metal,shutter);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.06,.078),frame*detail);
      diffuseColor.rgb*=.64+.36*smoothstep(0.,.32,uv.y);
      if(uv.y<top+.035||top+.06>=lo.y){opening=0.;mask.x=0.;}
    }

    float sill=lineSite(uv.y-lo.y+.026,.012,aa.y)*mask.x;
    float head=1.-smoothstep(0.,.125,hi.y-uv.y);
    if(!greenhouse)diffuseColor.rgb*=1.+.22*sill*detail;
    float depth=min(gap.x,gap.y);
    float frame=1.-smoothstep(.006-min(aa.x,aa.y),.033+min(aa.x,aa.y),depth);
    float spanX=max(.05,hi.x-lo.x);
    float sashX=(uv.x-lo.x)/spanX;
    float cut=.5;
    float sideLite=home?(.185+.045*style):.25;
    float pair=max(living,max(shop,float(school)));
    if(doorway)pair=0.;
    float splitDist=mix(abs(sashX-cut),abs(abs(sashX-.5)-(.5-sideLite)),pair);
    float vertical=lineSite(splitDist*spanX,.009,aa.x);
    if(factory){
      // Industrial multi-pane horizontal band mullions.
      float mullions=abs(fract(sashX*4.)-.5);
      vertical=lineSite(mullions*(spanX*.25),.008,aa.x);
    }else if(greenhouse){
      float hoops=abs(fract(sashX*6.)-.5);
      vertical=lineSite(hoops*(spanX/6.),.007,aa.x);
    }else if(barn){
      float posts=abs(fract(sashX*5.)-.5);
      vertical=lineSite(posts*(spanX*.2),.008,aa.x);
    }
    float transom=home?mix(.62,.335,balcony):school?.65:greenhouse?.48:mix(.68,.71,shop);
    float across=lineSite(uv.y-transom,.008,aa.y);
    if(factory||house||religious||barn)across=0.;
    if(tower||strip)across*=.62;
    if(retail&&base>.5){
      float door=lineSite(abs(sashX-.5)-.19,.013,aa.x);
      vertical=max(door,lineSite(sashX-.5,.008,aa.x));
    }
    float bars=max(frame,max(vertical,across))*detail;
    float blindTop=hi.y-(hi.y-lo.y)*(.14+.63*fract(room*3.93));
    float blind=step(.54,.67*suite+.33*room)*smoothstep(blindTop-aa.y,blindTop+aa.y,uv.y);
    float drape=abs(sashX-.5+.085*(suite-.5));
    float curtain=step(.53,room)*smoothstep(.21+.10*suite,.25+.10*suite,drape);
    if(!home&&!house){blind=0.;curtain=0.;}
    float screen=max(blind,curtain*.83);
    float corners=smoothstep(.0,.085,depth);
    float reveal=(.59+.41*corners)*(1.-.47*head*detail);
    vec3 pane=mix(vec3(.027,.048,.062),vec3(.058,.106,.133),siteUV.w);
    pane*=.58+.33*suite+.25*room+.15*uv.y;
    if(factory)pane=mix(pane,vec3(.12,.165,.19),.58);
    if(shop>.5)pane=mix(vec3(.022,.034,.042),vec3(.085,.12,.138),smoothstep(.05,.67,uv.y));
    if(apartment)pane*=.81+.24*balcony;
    if(greenhouse){
      // Translucent vinyl / polycarbonate diffusing sky light over low green crop rows.
      vec3 crop=mix(vec3(.09,.18,.08),vec3(.34,.43,.45),smoothstep(.15,.72,uv.y));
      pane=mix(crop,vec3(.42,.50,.53),.55);
      reveal=.88+.12*corners;
    }else if(barn){
      // Semi-open barn curtain (blue/grey tarpaulin top roll + shaded interior).
      float tarp=smoothstep(.66,.70,uv.y);
      // [2026-12-21 주변환경 1차] A1-① 파란 타폴린 vec3(.10,.22,.38)을 중립 회색으로.
      vec3 tarpCol=fract(siteUV.w*7.1)<.55?vec3(.30,.30,.29):vec3(.36,.36,.35);
      pane=mix(vec3(.045,.042,.038),tarpCol,tarp);
    }
    vec3 linen=mix(vec3(.155,.17,.18),vec3(.34,.301,.25),suite);
    pane=mix(pane,linen,screen*(.47+.26*room));
    float blade=abs(fract(uv.y*32.+row)-.5)-.25;
    pane*=1.+.24*blade*blind*(1.-smoothstep(.006,.021,pixel.y));
    float pleat=abs(fract(sashX*13.+suite)-.5);
    pane*=1.+.23*curtain*(pleat-.25)*(1.-smoothstep(.008,.035,pixel.x/spanX));
    pane*=.88+.12*smoothstep(.0,.15,uv.x-lo.x);
    vec3 trim=mix(vec3(.044,.052,.058),vec3(.16,.19,.20),siteUV.w);
    if(house)trim=vec3(.56,.57,.56);
    else if(greenhouse)trim=vec3(.48,.52,.54);
    else if(home)trim=mix(vec3(.12,.14,.15),vec3(.43,.45,.45),style);
    else if(!factory)trim*=1.25+.35*style;
    vec3 panel=mix(pane*reveal,trim*(.61+.52*uv.y),bars);
    float guard=0.;
    if(home&&balcony>.5){
      float top=.396+.024*style;
      float below=1.-smoothstep(top-aa.y,top+aa.y,uv.y);
      float hand=lineSite(uv.y-top,.009,aa.y)*detail;
      float posts=abs(fract(sashX*12.+.5)-.5);
      float thin=(1.-smoothstep(.012,.056,pixel.x/spanX));
      float picket=lineSite(posts,.045,clamp(aa.x*12./spanX,.005,.46))*thin;
      float metal=step(.48,style);
      float guardBody=mix(.25,mix(.08,1.,picket),metal);
      guard=max(hand,below*guardBody);
      vec3 guardTint=mix(vec3(.20,.29,.32),vec3(.28,.30,.31),metal);
      panel=mix(panel,guardTint+vec3(.22*hand),guard);
    }
    if(shop>.5){
      panel=mix(panel,vec3(.022,.038,.049),.58*(1.-bars));
      if(doorway){
        float pull=lineSite(abs(sashX-.5)-.07,.014,aa.x)*step(.25,uv.y)*step(uv.y,.43);
        panel=mix(panel,vec3(.72),pull);
      }
    }
    if(serviceDoor){
      float latch=lineSite(sashX-.82,.052,aa.x)*lineSite(uv.y-.48*doorTop,.018*doorTop,aa.y);
      panel=mix(mix(vec3(.22,.245,.26),trim,frame),vec3(.025),latch);
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,panel,opening);
    diffuseColor.rgb*=.55+.45*smoothstep(0.,4.5,sitePos.y);
    float glint=.78+.36*room+.08*step(cut,sashX)*detail;
    float glassWeight=barn?.12:greenhouse?.64:1.;
    siteGlass=opening*glassWeight*min(1.,glint)*(1.-bars*.95)*(.84+.16*reveal)*(1.-.36*screen)*(1.-guard);
    float occupied=smoothstep(.55,.76,suite*.45+row*.23+room*.32+.13*shop);
    if(greenhouse||barn||warehouse)occupied*=.15;
    float light=(1.-guard)*occupied*siteNight*opening*(1.-bars*.99)*reveal;
    float ceiling=.48+.63*smoothstep(lo.y,hi.y,uv.y);
    float divider=.55+.45*smoothstep(.035,.12,abs(uv.x-.16-.55*room));
    vec3 lamp=mix(vec3(1.,.52,.245),vec3(.74,.86,1.),smoothstep(.3,.85,fract(row+suite*.45)));
    siteEmission=lamp*light*(.32+1.05*room)*ceiling*mix(1.,divider,detail)*(1.-.5*screen);
    if(serviceDoor){siteGlass=0.;siteEmission=vec3(0.);}
  }else{
    diffuseColor.rgb*=.78+.38*mottling;
    if(siteUV.w<-.5&&(useId==10.||useId==4.||useId==5.)){
      vec2 courses=siteUV.xy/vec2(.82,.31);
      vec2 aa=clamp(fwidth(courses)*.55,.01,.45);
      courses.x+=.5*mod(floor(courses.y),2.);
      vec2 edge=abs(fract(courses+.5)-.5);
      float joint=max(lineSite(edge.x,.013,aa.x),lineSite(edge.y,.025,aa.y));
      float detail=1.-smoothstep(.16,.45,max(aa.x,aa.y));
      vec3 stone=mix(vec3(.185,.158,.121),vec3(.29,.265,.215),hashSite(floor(courses)));
      diffuseColor.rgb=mix(vec3(.23,.21,.17),stone,detail)*(.76+.36*mottling)
        *(1.-.47*joint*detail)*(.62+.38*smoothstep(0.,.23,siteUV.y));
    }else if(siteUV.z<-.9){
      vec2 aa=clamp(fwidth(siteUV.xy)*.55,.005,.42);
      if(useId==3.||useId==9.){
        // Pitched tile / slate roof courses on detached houses and churches.
        vec2 tileUV=vec2(siteUV.x*5.5,siteUV.y*9.);
        vec2 tAA=clamp(fwidth(tileUV)*.55,.01,.44);
        float course=lineSite(abs(fract(tileUV.y+.5)-.5),.055,tAA.y)*(1.-smoothstep(.14,.44,tAA.y));
        float wave=sin(tileUV.x*6.2831853)*.06*(1.-smoothstep(.10,.38,tAA.x));
        diffuseColor.rgb*=1.-.18*course+wave;
      }else if(useId==10.){
        // Translucent greenhouse roof hoops and sky reflection.
        bool arched=siteUV.z<-2.5;
        float phase=siteUV.x*(arched?1.:2.4);
        float blur=clamp(fwidth(phase)*.55,.005,.42);
        float hoop=lineSite(abs(fract(phase+.5)-.5),.026,blur)*(1.-smoothstep(.12,.4,blur));
        float rib=lineSite(abs(fract(siteUV.y*2.+.5)-.5),.012,min(aa.y*2.,.42));
        diffuseColor.rgb*=1.-.28*hoop-(arched?.16:0.)*rib*(1.-smoothstep(.05,.23,aa.y));
        siteGlass=.46;
      }else{
        vec2 edge=abs(fract(siteUV.xy+.5)-.5);
        float joint=lineSite(edge.x,.018,aa.x);
        float fade=1.-smoothstep(.12,.47,aa.x);
        diffuseColor.rgb*=1.-joint*fade*(siteUV.z<-1.5?.29:.14);
        diffuseColor.rgb*=1.-.08*lineSite(edge.y,.008,aa.y)*(1.-smoothstep(.1,.4,aa.y));
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.65,.71,.78),siteSnow*.77);
    }
  }
`,ef=`
  if(siteGlass>0.){
    vec3 eye=normalize(vViewPosition);
    vec3 reflected=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
    float grazing=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
    float az=reflected.x+.59*reflected.z;
    float horizon=.045+.17*noiseSite(vec2(az*9.,1.4))-.004*sitePos.y;
    float sky=smoothstep(horizon-.065,horizon+.055,reflected.y);
    float haze=noiseSite(reflected.xz*3.8+reflected.y*2.1);
    vec3 tint=mix(vec3(.29,.39,.48),vec3(.53,.64,.7),haze);
    float reflection=(.085+.43*grazing)*(.16+sky*.84);
    outgoingLight+=tint*siteGlass*reflection*(1.-.9*siteNight);
  }
  outgoingLight+=siteEmission;
`;function tf(){const e={value:0},t={value:0},r={value:0},n={value:0},i=f=>{const l=new Qo({vertexColors:!0,side:wn,roughness:f?.98:.8});return l.customProgramCacheKey=()=>f?"site-road-finish-v5":"site-facade-v7",l.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const c=`varying vec3 sitePos; varying vec4 siteUV;
`+(f?`varying vec4 surfaceInfo;
`:`varying float siteUse,siteAlong;
`);o.vertexShader=c+(f?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${f?"surfaceInfo=roadInfo;":"siteUse=facadeUse;siteAlong=dot(position.xz,length(normal.xz)>.001?normalize(vec2(normal.z,-normal.x)):vec2(1.,0.));"}`),o.fragmentShader=c+`
        uniform float siteNight,siteWet,siteSnow;
        float hashSite(vec2 a){
          vec3 p=fract(a.xyx*.1031);
          p+=dot(p,p.yzx+33.33);
          return fract((p.x+p.y)*p.z);
        }
        float noiseSite(vec2 p){
          vec2 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(hashSite(i),hashSite(i+vec2(1,0)),f.x),
            mix(hashSite(i+vec2(0,1)),hashSite(i+vec2(1,1)),f.x),f.y);
        }
        float lineSite(float d,float width,float aa){
          return 1.-smoothstep(width-aa,width+aa,abs(d));
        }
      `+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 groundUV=sitePos.xz;
        float pores=hashSite(floor(groundUV*29.));
        float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
        `+(f?Fc:Qc)+`
        // [2026-12-21 주변환경 1차] A1-① 주변 벽·지붕·도로 diffuse 만. 손님 건물은 이 재질을 쓰지 않는다.
        diffuseColor.rgb*=${Bi};
        `),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${ef}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=i(!0),s=i(!1);return{road:a,wall:s,...Uc(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),r.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function nf(e,t,r,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const s=e(t,r),f=a*.66;if(!Number.isFinite(s))return 1;let l=0,o=f;for(const c of[.5,1,1.5,2.25]){const u=e(t+n*f*c,r+i*f*c);if(!Number.isFinite(u))return 1;const h=f*(1-c)-(u-s);if(h<=0)return l+(c-l)*o/(o-h);l=c,o=h}return l}function Di(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new Jo(a),l=new Xa({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new Rt(new $n(i,i),l);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let c="",u;function h(d,p,g,m){u=[d,p,g,m];const[x,b,v]=g?.dir||[.42,.76,-.35],y=-x/Math.max(b,.26),w=-v/Math.max(b,.26),A=[y.toFixed(2),w.toFixed(2),p,d,m].join("/");if(A!==c){c=A,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=p?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:k,H:M,owner:S}of e){if(S?.mesh?.visible===!1)continue;const z=y*M,C=w*M;for(let F=0,P=k.length-1;F<k.length;P=F++){const[L,I]=k[P],[E,T]=k[F];(E-L)*C-(T-I)*z<=0||(s.moveTo(L,I),s.lineTo(E,T),s.lineTo(E+z,T+C),s.lineTo(L+z,I+C),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:k,z:M,r:S,h:z,evergreen:C,phase:F=0}of t){if(Math.abs(k)>i/2+30||Math.abs(M)>i/2+30)continue;const P=z*nf(r,k,M,y,w,z),L=y*P*.66,I=w*P*.66;s.fillStyle="white";for(const[_,N]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=N,s.beginPath(),s.arc(k,M,_*S,0,Math.PI*2),s.fill();const E=p?.025:d==="clear"?.14:.063,T=C?1:m==="winter"?.06:m==="spring"?.78:1;if(s.ellipse){s.globalAlpha=E*1.6,s.lineWidth=Math.max(.17,S*.12),s.beginPath(),s.moveTo(k,M),s.lineTo(k+L,M+I),s.stroke(),s.lineWidth=.13,s.globalAlpha=E;for(let _=0;_<18;_++){const N=_*2.39996+k*.81+M*.57,B=_/18,H=C?.26+.7*B:.43+.51*B,Z=S*(Math.sin(F)>0?.78:1)*(C?.94-.68*B:.82-.4*B)*(.86+.14*Math.sin(_*17+k)),oe=k+H*y*P+Z*Math.cos(N),Q=M+H*w*P+Z*Math.sin(N);if(s.globalAlpha=E*.68,s.beginPath(),s.moveTo(k+H*y*P*.68,M+H*w*P*.68),s.lineTo(oe,Q),s.stroke(),T>.1){s.globalAlpha=E*T;const ce=S*(.28+.1*Math.sin(N));s.beginPath(),s.ellipse(oe,Q,ce,.64*ce,N,0,Math.PI*2),s.fill()}}}s.globalAlpha=E*T;for(let _=0;_<5;_++){const N=_*2.4+k,B=_?.39*S:0;s.beginPath(),s.arc(k+L*(.64+.17*_)+B*Math.cos(N),M+I*(.64+.17*_)+B*Math.sin(N),S*(_?.47:.62)*(C?1.2-.15*_:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:k,owner:M}of e)if(M?.mesh?.visible!==!1){s.beginPath();for(const[S,z]of k)s.lineTo(S,z);s.closePath();for(const[S,z]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=S,s.globalAlpha=z,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(c="",h(...u))},dispose(){o.geometry.dispose(),l.dispose(),f.dispose()}}}function of({grid:e,step:t,extent:r,span:n,data:i,offset:a,bearing:s,w:f,d:l,protectedAt:o}){if(!i?.buildings?.length||na(i)!=="industrial")return;const c=s*Math.PI/180,u=Math.cos(c),h=Math.sin(c),d=new Map,p=new Map;function g(x){if(!x.points?.length)return!0;if(p.has(x))return p.get(x);let b=!1;const v=x.points.map(y=>yn(y,s,a));for(let y=1;y<v.length;y++){const[w,A]=v[y-1],[k,M]=v[y],S=Math.hypot(w-k,A-M),z=Math.ceil(S/t);let C;for(let F=0;F<=z&&S>0;F++){const P=(w+(k-w)*F/z)/t+r,L=(A+(M-A)*F/z)/t+r,I=Math.floor(P),E=Math.floor(L),T=P-I,_=L-E,N=I*n+E;if(I<0||E<0||I>=n-1||E>=n-1)continue;const B=(1-Math.max(T,_))*e[N]+Math.min(T,_)*e[N+n+1]+(T>_?(T-_)*e[N+n]:(_-T)*e[N+1]);C!=null&&Math.abs(B-C)>.22*S/z&&(b=!0),C=B}}return p.set(x,!b),!b}for(const x of[...i.buildings,...i.extra||[]]){if(!x.official||x.size||x.holes?.length||x.residential||x.floors!==1||x.industrial===!1||x.landmark||x.sign||x.roofEvidence||!x.points?.length||x.building&&!["factory","warehouse","industrial","hangar"].includes(x.building)||!x.building&&x.useGroup&&x.useGroup!=="unknown"||Math.abs(Ot(x.points))<8e3)continue;const b=x.points.map(I=>yn(I,s,a)),v={points:b},y=b.map(I=>I[0]),w=b.map(I=>I[1]),A=[],k=[],M=r-2,S=Math.max(-M,Math.floor(Math.min(...y)/t)-6),z=Math.min(M,Math.ceil(Math.max(...y)/t)+6),C=Math.max(-M,Math.floor(Math.min(...w)/t)-6),F=Math.min(M,Math.ceil(Math.max(...w)/t)+6);for(let I=S;I<=z;I++)for(let E=C;E<=F;E++){const T=I*t,_=E*t,N=Math.sqrt(at(v,[T,_],!0));if(N>=t*6)continue;const B=(I+r)*n+E+r;N||k.push(e[B]),A.push({k:B,x:T,z:_,gap:N})}if(k.length<5||(k.sort((I,E)=>I-E),k.at(-1)-k[0]<Math.max(10,x.height||0)))continue;const P=k.length>=40&&k.at(-1)-k[0]>20,L=k[Math.floor(k.length/2)];for(const{k:I,x:E,z:T,gap:_}of A){if(Math.max(Math.abs(E)-f/2,Math.abs(T)-l/2)<=t||o(E,T))continue;const N=[a[0]-E*u-T*h,a[1]+E*h-T*u];if(i.roads?.some(oe=>(!P||oe.bridge||oe.tunnel||oe.width>10||g(oe))&&oe.points?.length&&at(oe,N,!1)<(Math.SQRT2*t+Eo(oe))**2)||!P&&_>=t*4)continue;const B=Math.max(0,(_/t-1.45)/(P?6-1.45:2.55)),H=1-B*B*(3-2*B);if(H<1e-6)continue;const Z=d.get(I)||{sum:0,weight:0,blend:0};P&&(Z.severe=!0),Z.sum+=L*H,Z.weight+=H,Z.blend=Math.max(Z.blend,H),d.set(I,Z)}}if(!d.size)return;const m=e.slice();for(const[x,b]of d)m[x]+=Math.min(b.severe?18:1.5,(b.sum/b.weight-e[x])*b.blend);for(let x=0;x<50;x++){let b=!1;for(const v of d.keys())for(const y of[v-1,v+1,v-n,v+n]){const w=Math.max(d.get(v).severe?t/3:t/4,Math.abs(e[v]-e[y])),A=m[v]-m[y];if(Math.abs(A)<=w+.001)continue;const k=Math.sign(A)*(Math.abs(A)-w);(m[v]-e[v])*k<=0||(m[v]-=Math.sign(k)*Math.min(Math.abs(k),Math.abs(m[v]-e[v])),b=!0)}if(!b){e.set(m);return}}}function af({offset:e,light:t,locate:r,palette:n,interior:i}){const a=t?16:10,s=Math.floor(540/a),f=new Map,l=new Map,o=new Map,c=[],u=[],h=[];function d(w,A){const k=w*512+A;if(!f.has(k)){const M=e[0]+a*w,S=e[1]+a*A,z=Math.hypot(w,A)*a>=110&&Math.hypot(w,A)*a<=540?r([M,S],a*.72):null;f.set(k,z)}return f.get(k)}const p=[],g=new Set;function m(w,A){const k=w*512+A;if(l.has(k))return l.get(k);const[M,S,z]=d(w,A),C=c.length/3,F=Math.sin(w*31.377+A*97.17)*12133,P=F-Math.floor(F);c.push(M,S+8+2*P,z),p.push(S);const L=new it(n[Math.floor(P*n.length)]).multiplyScalar(.72+.35*P);return u.push(L.r,L.g,L.b),l.set(k,C),C}function x(w,A){const k=Math.min(w,A)*65536+Math.max(w,A);o.delete(k)||o.set(k,[w,A])}for(let w=-s;w<s;w++)for(let A=-s;A<s;A++){if(!d(w,A)||!d(w+1,A)||!d(w+1,A+1)||!d(w,A+1)||!d(w+.5,A+.5))continue;const k=m(w,A),M=m(w,A+1),S=m(w+1,A+1),z=m(w+1,A);g.add(w*512+A),h.push(k,M,S,k,S,z),x(k,M),x(M,S),x(S,z),x(z,k)}if(!h.length)return null;const b=h.length/6,v=new Set;for(const[w,A]of o.values())v.add(w),v.add(A);for(const w of v){const A=c[w*3+1]-p[w];c[w*3+1]=p[w]+1.3+(A-8)*1.35}if(i)for(const w of g)[1,-1,512,-512,511,-511,513,-513].every(A=>g.has(w+A))&&i.add(w);for(const[w,A]of o.values()){const k=c.length/3;for(const M of[w,A])c.push(c[3*M],p[M]-1,c[3*M+2]),u.push(...u.slice(3*M,3*M+3).map(S=>S*.32));h.push(A,w,k,A,k,k+1)}const y=new _t;return y.setAttribute("position",new bt(c,3)),y.setAttribute("color",new bt(u,3)),y.setIndex(h),y.computeVertexNormals(),y.userData.cells=b,y}function sf([e,t],r,n,i){const a=n?16:10;return i.has(Math.floor((e-r[0])/a)*512+Math.floor((t-r[1])/a))}function rf(e){const t=Math.sqrt(e),r=new Map;function n(a){const s=Math.floor(a[0]/t)*65536+Math.floor(a[1]/t),f=r.get(s);f?f.push(a):r.set(s,[a])}function i([a,s],f){const l=Math.floor(a/t),o=Math.floor(s/t);for(let c=l-1;c<=l+1;c++)for(let u=o-1;u<=o+1;u++){const h=r.get(c*65536+u);if(h){for(const d of h)if((a-d[0])**2+(s-d[1])**2<f)return!0}}return!1}return{add:n,crowded:i}}const Dn=480,ks=32;function Li(e,t){const r=[0];for(let n=t;n<e&&n<=Dn;n+=t)r.push(n);for(let n=Dn+ks;n<e&&n<=2080;n+=ks)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function As(e,t,r,n){if(!e?.length)return null;const i=Li(2112,n),a=i.length,s=new Uint8Array(a*a),f=l=>{let o=0,c=a-1;for(;c-o>1;){const u=o+c>>1;i[u]<=l?o=u:c=u}return o};for(const l of e){const o=Array.from({length:a},()=>[]);for(const c of[l.points,...l.holes||[]]){if(!c?.length)continue;let[u,h]=yn(c.at(-1),r,t);for(const d of c){const[p,g]=yn(d,r,t),m=Math.min(h,g),x=Math.max(h,g),b=v=>h===g?u:u+(p-u)*(v-h)/(g-h);for(let v=f(m),y=f(x);v<=y;v++){const w=i[v];m<=w&&w<x&&o[v].push(b(w));const A=h===g?u:b(Math.max(m,w)),k=h===g?p:b(Math.min(x,i[v+1]));if(Math.max(A,k)<i[0]||Math.min(A,k)>i.at(-1)||m>i.at(-1)||x<i[0])continue;const M=f(Math.min(A,k)),S=f(Math.max(A,k))+1;for(let z=M;z<=S;z++)s[v*a+z]=s[(v+1)*a+z]=1}u=p,h=g}}o.forEach((c,u)=>{c.sort((h,d)=>h-d);for(let h=1;h<c.length;h+=2){const d=f(c[h-1]),p=f(c[h]);for(let g=d;g<=p;g++)i[g]>=c[h-1]&&i[g]<=c[h]&&(s[u*a+g]=1)}})}return(l,o)=>!!s[f(o)*a+f(l)]}function lf(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(a,s,f=!1)=>{const l=Math.floor((a-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-s)*r/(e.north-e.south));if(l<0||l>=r||o<0||o>=r)return null;const c=4*(l+o*r),u=i[c],h=i[c+1],d=i[c+2];return i[c+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function oo(e,t){const r=new Map,n=f=>Math.floor(f/48);function i(f,l=0,o=!1){if(!f.points?.length)return;let c=1/0,u=1/0,h=-1/0,d=-1/0;for(const[m,x]of f.points)c=Math.min(c,m),h=Math.max(h,m),u=Math.min(u,x),d=Math.max(d,x);const p=l+13,g={item:f,radius:l,road:o};for(let m=n(Math.max(c-p,e[0]-t));m<=n(Math.min(h+p,e[0]+t));m++)for(let x=n(Math.max(u-p,e[1]-t));x<=n(Math.min(d+p,e[1]+t));x++){const b=m*1e4+x;r.has(b)||r.set(b,[]),r.get(b).push(g)}}return{add:i,blocked:(f,l)=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:c,road:u})=>at(o,f,!u)<(c+l+.65)**2),contains:f=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:l})=>at(l,f,!0)===0)}}function Do(e,t=ii,r=!1){const n=new Rn({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function cf(e,t){const r=Do(16777215,ii,!0),n=r.onBeforeCompile,i=Ii();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
`+a.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/canopyRange));
        #endif`),a.vertexShader=`attribute vec3 stand; varying float variation; varying float crownWeight; varying vec4 crownUV;
`+a.vertexShader.replace("#include <project_vertex>",`
      vec3 root=(modelMatrix*instanceMatrix[3]).xyz;
      // Measure from this tree, not sea level. Fold out steep overhead
      // views before the upright card turns into a line.
      vec3 eye=cameraPosition-root;
      float downward=eye.y/max(1.,length(eye));
      crownWeight=(1.-smoothstep(76.,190.,eye.y))*(1.-smoothstep(.72,.97,downward));
      vec3 rightAxis=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);
      float width=length(instanceMatrix[0].xyz);
      float height=length(instanceMatrix[1].xyz);
      // The horizon group mirrors X, so this projection must also do so.
      vec3 point=root-position.x*width*rightAxis/max(.001,length(rightAxis));
      point.y+=position.y*height;
      vec4 mvPosition=viewMatrix*vec4(point,1.);
      gl_Position=projectionMatrix*mvPosition;
      variation=stand.z;
      crownUV=vec4(uv,stand.xy);
    `),a.fragmentShader=`uniform sampler2D crowns; varying float variation; varying float crownWeight; varying vec4 crownUV;
`+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 local=crownUV.xy;
      bool conifer=crownUV.w>.5;
      float edge=abs(local.x-.5)*2.;
      float phase=variation*6.283;
      float bend=sin(local.y*9.+phase);
      float clump=sin(local.y*34.+phase+sin(local.x*41.))*sin(local.x*23.+local.y*6.+phase);
      local.y+=.012*clump*smoothstep(.18,.65,local.y);
      local.x+=.032*bend*local.y;
      local.y+=edge*(.030*sin(14.*local.x+crownUV.w*3.)-(conifer?.04:.11)*smoothstep(.42,.85,local.y));
      local=clamp(local,0.,1.);
      vec2 tileBase=vec2(crownUV.z,crownUV.w);
      vec2 tileAlt=vec2(1.-crownUV.z,crownUV.w);
      vec2 uv1=.5*(tileBase+.016+.968*local);
      vec2 uv2=.5*(tileAlt+clamp(vec2(1.04-local.x,local.y*1.08-.01),.016,.984));
      vec3 mainLeaf=texture2D(crowns,uv1,-.65).rgb;
      vec3 backLeaf=texture2D(crowns,uv2).rgb;
      float leaves=max(mainLeaf.b,backLeaf.b*.48);
      float stem=mainLeaf.g;
      float footprint=max(1.,length(fwidth(uv1))*1024.);
      float cone=conifer?mix(1.,.12,pow(local.y,.82+.65*variation))+.115*sin(local.y*34.+phase):
        .94-.55*pow(abs(local.y-.57)*2.,3.)+.10*bend;
      float serrate=.045*sin(local.x*37.+local.y*29.+phase)+.096*clump;
      float outline=(1.-smoothstep(cone*.74,cone,edge-serrate))*(1.-smoothstep(.95,1.,crownUV.y));
      float brush=0.;
      #ifdef WINTER_STAND
        // Keep the woody channel intact. Residual leaves collect in
        // irregular bunches; evergreen needles retain their silhouette.
        if(!conifer){
          leaves*=smoothstep(.47,.94,clump+.16*bend)*min(1.,mainLeaf.g+backLeaf.g+.31);
          stem=max(stem,backLeaf.g*.63);
        }
        // Sample a low, compressed twig layer inside the same footprint.
        // No extra instances, shadow maps or seasonal placement changes.
        float thicket=sin(crownUV.x*27.+phase)+.6*sin(crownUV.x*51.-phase);
        float v=crownUV.y/(.105+.092*variation+.033*thicket);
        vec2 shrubUV=vec2(mix(.12,.88,crownUV.x),clamp(.29+.69*v,.29,.985));
        vec3 twig=texture2D(crowns,.5*(vec2(1.-crownUV.z,0.)+shrubUV)).rgb;
        float grass=sin(121.*crownUV.x+phase+v*4.)*sin(crownUV.x*73.-v*3.)*(1.-smoothstep(.012,.031,fwidth(crownUV.x)));
        float fringe=1.-smoothstep(.60,1.,edge+.15*bend);
        brush=max(twig.g,twig.b*(.54+.24*clump+.12*thicket+.33*grass))*fringe*(1.-smoothstep(.68,1.,v+.16*clump))
          *smoothstep(-.8,.22,sin(phase*3.+.8)+.44*bend);
      #endif
      if(max(brush,outline*max(leaves,stem))<mix(.50,.33,smoothstep(1.,32.,footprint)))discard;
      float light=clamp((mainLeaf.r+.52*backLeaf.r)/max(.18,mainLeaf.b+.52*backLeaf.b),0.,1.);
      vec3 tint=diffuseColor.rgb*(.44+1.68*light)*(.58+.83*local.y)*(1.+.09*clump+.055*bend);
      diffuseColor.rgb=mix(vec3(.11,.09,.068),tint,smoothstep(.14,.48,leaves));
      #ifdef WINTER_STAND
        vec3 dry=vec3(.18,.114,.065)*(max(.21,.59+.72*v+.25*clump+.14*thicket+.37*grass));
        diffuseColor.rgb=mix(diffuseColor.rgb,dry,smoothstep(.26,.70,brush)*(1.-.72*stem));
      #endif
      `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal=normalize(mat3(viewMatrix)*vec3((crownUV.x-.5)*1.25,.38+.56*crownUV.y,.58));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=.68;
        reflectedLight.directDiffuse*=.80;`)},r}function ff({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:f=0,atlas:l,renderer:o,season:c,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,p=e.full||e,g=[...p.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(X=>X?.points?.length),x=[...new Set([...p.land||[],...e.land||[]])],b=[...x.filter(X=>X.kind==="wood"&&X.points?.length),...m],v=[...p.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],y=!!(n?.connected&&typeof r?.elevation=="function"),w=y&&v.length>0||m.length>0,{add:A,blocked:k}=oo(a,y?1800:601),M=oo(a,y?1800:601);for(const X of x)X.kind==="field"&&M.add(X,2);const S=(X,fe)=>di(e.coverGrid,X,fe)||M.blocked(X,fe);for(const X of v)A(X);for(const X of[...x,...e.distantBeach||[],...r?.coast||[]])(!X.kind||X.kind==="water"||X.kind==="beach"||X.ocean)&&A(X,3);for(const X of g)A(X,(X.width||5)/2,!0);const z=X=>yn(X,i,a),C=([X,fe])=>Math.hypot(X-a[0],fe-a[1]),F=(X,fe,ge=600,ne=140+fe)=>{if(C(X)<ne||C(X)>ge-fe||qa(e,X)||k(X,fe))return;const[ue,O]=z(X);if(Math.abs(ue)<s/2+fe+15&&Math.abs(O)<f/2+fe+15)return;const ae=n?.(ue,O)??0;if(Number.isFinite(ae))return[ue,ae,O]},P=new Zn,L=[],I=[],E=[],T=[],_=[];P.name="원경 · 수목과 전주 위치 추정",P.position.set(s/2,0,f/2),P.scale.x=-1,P.userData.siteBackdrop=!0;let N=419;const B=()=>(N=N*16807%2147483647)/2147483647,H=lf(l?.far),Z=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],oe=c==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],Q=[],ce=([X,fe])=>{const ge=Math.sin(X*2.41+fe*5.83)*10427.47,ne=ge-Math.floor(ge),ue=ne<.46+.21*Math.cos(X/28)+.19*Math.sin(fe/35);Q.push(Math.abs(Math.floor(ge))%2,Number(ue),ne);const O=ue?oe:Z;return{isConifer:ue,color:new it(O[Math.floor(B()*O.length)]).multiplyScalar(.82+B()*.2)}},ye=d?w?880:245:w?3e3:680,Me=oo(a,y?1800:601),de=oo(a,y?1800:601);for(const X of b){Me.add(X);for(const fe of X.holes||[])de.add({points:fe})}for(const X of x)X.kind==="grass"&&de.add(X);const Ue=(X,fe)=>{if(!n)return 0;const[ge,ne]=z([X,fe]),ue=n(ge+12,ne),O=n(ge-12,ne),ae=n(ge,ne+12),he=n(ge,ne-12);return[ue,O,ae,he].every(Number.isFinite)?Math.hypot(ue-O,ae-he)/24:0},be=(X,fe)=>{if(!n)return 0;const[ge,ne]=z([X,fe]),ue=n(ge,ne);return Number.isFinite(ue)?ue:0},J=(X,fe,ge=!1)=>{const ne=[X,fe];if(Me.contains(ne))return!0;if(de.contains(ne))return!1;if(cn(e.coverGrid,X,fe)>.5)return!0;if(cn(e.coverGrid,X,fe,"grass")>.5)return!1;const ue=!ge&&Ue(X,fe)>=.12;return H?.(X,fe,ue)??(w&&ue&&be(X,fe)>12&&cn(e.coverGrid,X,fe,"field")<.3)},we={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},W=new Set;if(y&&(b.length||e.coverGrid?.length||H)){const X=af({offset:a,light:d,interior:W,palette:[...oe,...Z],locate(fe,ge){const[ne,ue]=fe;if(!(!Me.contains(fe)&&(de.contains(fe)||cn(e.coverGrid,ne,ue,"grass")>.5||!(cn(e.coverGrid,ne,ue)>.55||H?.(ne,ue,!0)&&Ue(ne,ue)>.15)))&&!(S(fe,ge)||de.blocked(fe,ge)))return F(fe,ge,600,100)}});if(X){const fe=Do(16777215,wn);fe.vertexColors=!0;const ge=fe.onBeforeCompile;fe.customProgramCacheKey=()=>"forest-mass-2",fe.onBeforeCompile=ne=>{ge(ne),ne.uniforms.forestRange={value:we[u]??we.clear},ne.vertexShader=`varying vec3 forestPosition;
`+ne.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          forestPosition=position;`),ne.fragmentShader=`varying vec3 forestPosition;uniform float forestRange;
`+ne.fragmentShader.replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/forestRange));
          #endif`).replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 f=forestPosition.xz;
          float broad=sin(f.x*.89+sin(f.y*.71))*sin(f.y*1.43+cos(f.x*.6));
          float leaf=sin(f.x*3.1+f.y*1.2)*cos(f.y*4.-f.x*2.);
          diffuseColor.rgb*=.67+.21*broad+.17*leaf;`)},_e(new Rt(X,fe),"산림 수관")}}const xe=w?24:9,$=rf(xe);function Fe(X,fe=600,ge=!1){if(_.length>=ye||!ge&&W.size&&sf(X,a,d,W))return;const ne=fe>600&&C(X)>480,ue=ge?1.38+.55*B():(ne?2.75:2.15)+B()*(ne?2.45:2.1),O=F(X,ue,fe);if(!O||S(X,ue*1.06)||$.crowded(X,fe>600?xe:9))return;_.push(X),$.add(X);const{isConifer:ae,color:he}=ce(X),[R,U,Y]=O,K=ue*(ae?2.8+B()*1.35:2.3+B()*1.35),ie=B()*Math.PI*2;L.push([R,U+K*.5,Y,ue*(ae?1.82:2.12),K,1,ie,he]),fe<=600&&I.push([R,U+K*.17-.3,Y,.2,K*.35+.6,.2,ie,4932411])}if(y&&(H||e.coverGrid?.length||b.length)){const X=d?84:160,fe=Math.floor(ye*.8),ge=[];for(let ne=0;ne<X;ne++){const ue=ne*(d?31:61)%X*2*Math.PI/X,O=Math.cos(ue),ae=Math.sin(ue);let he=-1/0,R;const U=[];for(let Y=180;Y<1740;Y+=d?60:32){const K=[a[0]+Y*O,a[1]+Y*ae];if(!J(...K)||S(K,6))continue;const ie=F(K,6,1800);if(!ie)continue;const re=(ie[1]+10)/Y;re>he&&(he=re,R=K),w&&Y<1580&&ie[1]>8&&U.length<11&&Ue(...K)>=.105&&U.push(K)}R&&ge.push({i:ne,c:O,s:ae,centre:R,bands:U.filter(Y=>Y!==R)})}for(let ne=0;ne<=11&&_.length<fe;ne++)for(const{i:ue,c:O,s:ae,centre:he,bands:R}of ge){if(_.length>=fe)break;if(ne>R.length)continue;const U=ne===0?he:R[(ue+ne-1)%R.length],Y=U===he?d?3:6:d?1:2;for(let K=0;K<Y&&_.length<fe;K++){const ie=(K-(Y-1)/2)*6.9+2*Math.sin(K*5+ue),re=B()*12-6;let Ce=[U[0]-ae*ie+O*re,U[1]+O*ie+ae*re];if(!J(...Ce)||S(Ce,6))continue;let ze=F(Ce,6,1800);if(!ze)continue;if(ne>0&&Me.contains(Ce)){const Ye=((ue+K+ne)%2?1:-1)*(9+re*.48),Ke=[Ce[0]+O*Ye,Ce[1]+ae*Ye],ft=Me.contains(Ke)&&!S(Ke,6)&&F(Ke,6,1800);ft&&Math.abs(ft[1]-ze[1])<7&&(Ce=Ke,ze=ft)}const{isConifer:Be,color:De}=ce(Ce),[Ne,He,le]=ze,Se=11.5+B()*10;L.push([Ne,He+Se*.45,le,(Be?7.8:9.4)+B()*2.8,Se,1,0,De]),_.push(Ce),$.add(Ce)}}}const Pe=_.length,We={left:640},Ie=Ia(g).map(X=>Fi(X,null,We));if(b.length||e.coverGrid?.length||H){const X=Math.min(ye,_.length+(d?32:96)),fe=(ue,O)=>J(ue,O,!0),ge=[];for(const ue of Ie){if(ue.bridge||ue.tunnel||ue.ramp||ue.motorroad||!(ue.width>=2&&ue.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(ue.roadClass))continue;let O=6;for(let ae=1;ae<ue.points.length;ae++){const[he,R]=ue.points[ae-1],U=ue.points[ae][0]-he,Y=ue.points[ae][1]-R,K=Math.hypot(U,Y);if(K>0&&K<2e3){for(;O<K;O+=11)for(const ie of[-1,1]){const re=ie*(ue.width/2+5.7),Ce=[he+(O*U-re*Y)/K,R+(O*Y+re*U)/K],ze=C(Ce);ze>142&&ze<480&&ge.push({p:Ce,dist:ze,ux:U/K,uy:Y/K})}O-=K}}}let ne=0;for(const{p:ue,ux:O,uy:ae}of ge.sort((he,R)=>he.dist-R.dist)){if(_.length>=X||++ne>1200)break;const[he,R]=ue;fe(he,R)&&fe(he-2*O,R-2*ae)&&fe(he+2*O,R+2*ae)&&Fe(ue,600,!0)}}const Ge=w?3800:2300;if(H||b.length||e.coverGrid?.length)for(let X=0;X<Ge&&_.length<ye;X++){const fe=X*2.39996323,ge=145+450*B(),ne=a[0]+ge*Math.cos(fe),ue=a[1]+ge*Math.sin(fe);if(!J(ne,ue))continue;const O=4+Math.floor((w?10:9)*B());for(let ae=0;ae<O;ae++){const he=ne+B()*34-17,R=ue+B()*24-12;J(he,R)&&Fe([he,R])}}if(w)for(let X=0;X<5400&&_.length<ye;X++){const fe=(X+317)*2.39996323,ge=220+1360*Math.sqrt(B()),ne=a[0]+ge*Math.cos(fe),ue=a[1]+ge*Math.sin(fe);if(Ue(ne,ue)<.1||be(ne,ue)<=8||!J(ne,ue))continue;const O=2+Math.floor(4*B());for(let ae=0;ae<O&&_.length<ye;ae++){const he=ne+B()*36-18,R=ue+B()*36-18;Ue(he,R)>=.095&&J(he,R)&&Fe([he,R],1650)}}const Ze=oo(a,601);_.forEach((X,fe)=>{C(X)<=606&&Ze.add({points:[X,X]},L[fe][3]/2,!0)});const Je=(X,fe)=>{if(Ze.blocked(X,fe))return;const ge=F(X,fe,600,0);return ge&&{y:ge[1]}};for(const X of Ie){if(T.length>=(d?28:70))break;const fe=X.width||5;if(X.bridge||X.tunnel||X.ramp||X.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(X.roadClass)||fe<2||fe>17||!X.points?.length)continue;let ge=xi,ne=0,ue;for(let O=1;O<X.points.length;O++){const[ae,he]=X.points[O-1],R=X.points[O][0]-ae,U=X.points[O][1]-he,Y=Math.hypot(R,U);if(Y>0&&Y<3e3){for(;ge<Y&&!(T.length>=(d?28:70));ge+=fn,ne+=fn){const K=vi(fe),ie=[ae+(ge*R-K*U)/Y,he+(ge*U+K*R)/Y];if(C(ie)+qn<=Wo){const Se=t.find(Ke=>Ke.sign===1&&Ke.width===fe&&Ke.roadClass===X.roadClass&&Math.hypot(Ke.en[0]-ie[0],Ke.en[1]-ie[1])<.01);if(!Se){ue=null;continue}const Ye={...Se,station:ne,near:!0};ue&&!ue.near&&Ho(ue,Ye,Je,I,4),ue=Ye;continue}const re=F(ie,qn,600,0);if(!re||T.some(Se=>Math.hypot(Se[0]-ie[0],Se[1]-ie[1])<28))continue;T.push(ie);const[Ce,ze,Be]=re,De=10.9+.9*Math.sin(ie[0]+ie[1]),Ne=Math.PI/2-Math.atan2(U,R)-i*Math.PI/180;E.push([Ce,ze+De*.5-.35,Be,.34,De+.7,.34,Ne,7960171]),I.push([Ce,ze+De-.6,Be,2.3,.22,.22,Ne,5262920]);const He=[-.91,-.49,.49,.91].map(Se=>[Ce+Math.cos(Ne)*Se,ze+De-.37,Be-Math.sin(Ne)*Se,.13,.24,.13,0,7831413]);I.push(...He);const le={station:ne,angle:Ne,sign:1,en:ie,top:ze+De-.25,studs:He};Ho(ue,le,Je,I,4),ue=le}ge-=Y}}}function _e(X,fe){X.name=fe,X.userData.siteBackdrop=X.userData.__noGtao=!0;const ge=X.material.userData.crownLayer?L.reduce((ne,ue)=>Math.max(ne,ue[1]),-1/0)+190:56;X.onBeforeRender=(ne,ue,O)=>{X.geometry.setDrawRange(0,O.matrixWorld.elements[13]>=ge?0:1/0)},P.add(X)}function nt(X,fe,ge,ne=Do(16777215)){const ue=new On(fe,ne,X.length),O=new Ya,ae=new it;X.forEach(([he,R,U,Y,K,ie,re,Ce],ze)=>{O.position.set(he,R,U),O.scale.set(Y,K,ie),X[ze][9]?O.quaternion.copy(X[ze][9]):O.rotation.set(0,re,0),O.updateMatrix(),ue.setMatrixAt(ze,O.matrix),ue.setColorAt(ze,ae.set(Ce))}),_e(ue,ge)}if(L.length){const X=new $n;X.setAttribute("stand",new ri(new Float32Array(Q),3)),nt(L,X,"원경 수관",cf(y?we[u]??we.clear:0,c==="winter"))}E.length&&nt(E,new Ua(.5,.5,1,16),"원경 전주 몸통"),I.length&&nt(I,new ja,"원경 줄기와 전주");const ht=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),$e=[];for(const X of v){if($e.length>(d?3500:9600))break;if(ht.has(X)||!(X.height>0&&X.height<=650)||!X.points?.length||X.points.some(O=>C(O)<140||C(O)>600))continue;const fe=on(X,z,96);if(!fe)continue;const ge=fe.rings.flat(),ne=ge.map(([O,ae])=>n?.(O,ae)??0),ue=ne.reduce((O,ae)=>O+ae,0)/ne.length+Number(X.height);if(!(!Number.isFinite(ue)||Math.max(...ne)>=ue)){for(const O of fe.faces)for(const ae of O)$e.push(ge[ae][0],ue,ge[ae][1]);for(const O of fe.rings)for(let ae=0;ae<O.length;ae++){const[he,R]=O[ae],[U,Y]=O.at(ae-1),K=Math.min(n?.(he,R)??0,n?.(U,Y)??0)-.5;$e.push(he,K,R,he,ue,R,U,ue,Y,he,K,R,U,ue,Y,U,K,Y)}ht.add(X)}}if($e.length){const X=new _t;X.setAttribute("position",new bt($e,3)),X.computeVertexNormals(),_e(new Rt(X,Do(10328718,wn)),"원경 미표시 건물")}return P.children.length?(P.userData.detailCounts={trees:_.length,poles:T.length,ridgeTrees:Pe},{group:P,dispose(){P.removeFromParent();for(const X of P.children)X.dispose?.(),X.geometry.dispose(),X.material.dispose();P.clear()}}):null}function uf(e,t,r,n,i){const a=new Map,s=new Map,f=new Map,l=i?1:-1;for(let u=0;u<t.length/3;u++){const h=l*t[3*u],d=-t[3*u+1],p=t[3*u+2];for(const g of e)p>g.h&&g.contains(h,d)&&a.set(u,Math.min(a.get(u)??1/0,g.h))}if(!a.size)return n;const o=[],c=(u,h,d)=>{if(t[3*u+2]===d)return u;if(t[3*h+2]===d)return h;u>h&&([u,h]=[h,u]);const p=u===h?s:f,g=u+","+h;if(p.has(g))return p.get(g);const m=u===h?0:(d-t[3*u+2])/(t[3*h+2]-t[3*u+2]),x=(v,y,w)=>v[y*u+w]*(1-m)+v[y*h+w]*m,b=t.length/3;return t.push(x(t,3,0),x(t,3,1),d),r.push(x(r,2,0),x(r,2,1)),p.set(g,b),b};for(let u=0;u<n.length;u+=3){const h=n[u],d=n[u+1],p=n[u+2];if(!a.has(h)&&!a.has(d)&&!a.has(p)){o.push(h,d,p);continue}const g=Math.min(a.get(h)??1/0,a.get(d)??1/0,a.get(p)??1/0),m=[h,d,p],x=[],b=[];for(let v=0;v<3;v++){const y=m[v],w=m[(v+1)%3],A=t[3*y+2]-g,k=t[3*w+2]-g;if(A<=0&&x.push(y),A>=0&&b.push(c(y,y,g)),A*k<0){const M=c(y,w,g);x.push(M),b.push(M)}}for(const v of[x,b])for(let y=2;y<v.length;y++)o.push(v[0],v[y-1],v[y])}return o}function hf(e,t,r,n){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[c,u]of t[0])i=Math.min(i,c),a=Math.max(a,c),s=Math.min(s,u),f=Math.max(f,u);if(Math.max(-i,a,-s,f)>=Dn-n)return;const l={points:t[0],holes:t.slice(1)},o=(c,u)=>c>=i&&c<=a&&u>=s&&u<=f&&at(l,[c,u],!0)===0;for(let c=Math.ceil(i/n)*n;c<=a;c+=n)for(let u=Math.ceil(s/n)*n;u<=f;u+=n)if(e(c,u)>r-.1&&o(c,u)){(e.caps??=[]).push({h:r-.1,contains:o});return}}const Qt=256;let zs;function df(){const e=new Uint8Array(Qt*Qt*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*Qt,a=r()*Qt,s=4+r()*9,f=115+r()*112,l=40+155*r();for(let o=Math.floor(a-s);o<=a+s;o++)for(let c=Math.floor(i-s);c<=i+s;c++){const u=(c-i)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+r()*.19)continue;const p=4*((o+Qt)%Qt*Qt+(c+Qt)%Qt),g=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+r()*.25);e[p]=Math.min(255,g),e[p+2]=l}}return e}function Ei(){zs??=df();const e=new Ln(zs,Qt,Qt);return e.wrapS=e.wrapT=fo,e.generateMipmaps=!0,e.minFilter=En,e.magFilter=nn,e.needsUpdate=!0,e}const Cs={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function _i(e,t){const r=new Ct(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(Cs[a]||Cs.summer),s==="snow"?r.lerp(new Ct(1.16,1.18,1.22),.42):s==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=Ei(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
enKind=cover; cropPhase=rowPhase;`),a.fragmentShader=`uniform sampler2D plants; uniform vec3 seasonTint; varying vec3 enKind; varying float cropPhase;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 en=enKind.xy;
        vec3 broad=texture2D(plants,mat2(.79,.61,-.61,.79)*en/211.).rgb;
        vec2 scatter=vec2(sin(en.y*1.6+en.x*.7),sin(en.x*1.1-en.y*.91));
        vec3 fine=texture2D(plants,(en+.31*scatter)/64.).rgb;
        vec3 tint=seasonTint;
        float grain=.85+.19*broad.r+.13*fine.g;
        if(enKind.z< -1.5){
          float radius=-enKind.z-2.;
          float ring=smoothstep(.82,.93,radius);
          grain*=mix(.58+.73*fine.r,.76,ring);
          tint=mix(tint,vec3(.81,.46,.57),ring);
        }else if(enKind.z< -.5){
          // Pavers keep a neutral stone tone through autumn and winter.
          vec2 grid=en/vec2(1.2,.6);
          vec2 aa=max(fwidth(grid),vec2(.0001));
          grid.x+=mod(floor(grid.y),2.)*.5;
          vec2 joints=abs(fract(grid+.5)-.5);
          vec2 grout=(1.-smoothstep(vec2(.004),vec2(.008)+aa,joints))*
            (1.-smoothstep(.04,.57,aa));
          float paver=fract(sin(dot(floor(grid),vec2(17.3,5.7)))*4375.);
          grain*=.94+.13*paver*(1.-smoothstep(.28,1.,aa.y))-.25*max(grout.x,grout.y);
          tint=vec3(mix(.95,1.05,broad.g))*clamp(seasonTint.g+.16,.78,1.15);
        }else if(enKind.z>1.5){
          // Agricultural field only. The furrows illustrate a texture, not parcel limits.
          float t=cropPhase;
          float aa=1.-smoothstep(.2,.9,fwidth(t));
          if(enKind.z>3.5){
            grain*=.92+.13*cos(t*1.571)*aa;
          }else if(enKind.z>2.5){
            // Low contrast rice stubble, without implying standing water.
            grain*=.97+.04*cos(t*7.)*aa+.06*(fine.g-.5);
          }else grain*=.95+.12*cos(t*3.2)*aa;
        }else if(enKind.z>.5){
          grain*=.34+.89*fine.r+.39*broad.r;
          tint*=vec3(.72+.72*fine.b,.85+.34*broad.b,.91);
        }
        diffuseColor.rgb*=tint*grain;`)},r}const Ni=1520,en=1024,ao=en/Ni,xa=new WeakMap;function pf(e){const t=new Uint8Array(en*en);let r=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*ao*.5));for(let s=1;s<n.length;s++){let[f,l]=n[s-1],[o,c]=n[s];const u=Math.abs(o-f)<Math.abs(c-l);u&&([f,l]=[l,f],[o,c]=[c,o]),f>o&&([f,l,o,c]=[o,c,f,l]);const h=(o-f)*ao,d=(c-l)*ao;if(!(h>0))continue;const p=h*h+d*d;f=f*ao+(en-1)/2,l=l*ao+(en-1)/2;const g=Math.max(0,Math.ceil(f-a-1)),m=Math.min(en-1,f+h+a+1);for(let x=g;x<=m;x++){const b=l+d*Math.min(1,Math.max(0,(x-f)/h)),v=(a+1)*1.415,y=Math.max(0,Math.ceil(b-v)),w=Math.min(en-1,b+v);for(let A=y;A<=w;A++){if(--r<0)return null;const k=Math.max(0,Math.min(1,((x-f)*h+(A-l)*d)/p)),M=Math.sqrt((x-f-h*k)**2+(A-l-d*k)**2),S=u?x*en+A:A*en+x;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-M))))}}}}return t}function mf(e){if(!e?.length)return null;xa.has(e)||xa.set(e,pf(e));const t=xa.get(e);if(!t)return null;const r=new Ln(t,en,en,li);return r.generateMipmaps=!0,r.minFilter=En,r.magFilter=nn,r.needsUpdate=!0,r}function gf(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),s=r*Math.PI/180,f=Math.cos(s),l=Math.sin(s),o=t?.coverGrid;if(o)for(let c=0;c<i.count;c++){const u=i.getX(c),h=i.getY(c),d=n[0]+u*f+h*l,p=n[1]-u*l+h*f;a[3*c]=Math.round(cn(o,d,p)*255),a[3*c+1]=Math.round(cn(o,d,p,"field")*255),a[3*c+2]=Math.round(cn(o,d,p,"grass")*255)}e.setAttribute("siteCover",new Jn(a,3,!0))}function xf(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255),n=e.siteGridCount??t.count;let i=1;for(;i<n&&t.getX(i)===t.getX(0);)i++;if(i>2&&n%i===0){const a=n/i;for(let s=0;s<n;s++){const f=Math.floor(s/i),l=s%i,o=t.getZ(s),c=t.getX(s),u=t.getY(s);let h=0;for(let d=-1;d<=1;d+=2){let p=0,g=0;for(let m=0;m<3;m++){const b=d*(m===0?1:m===1?3:8),v=s+b*i,y=s+b;f+b>=0&&f+b<a&&(p=Math.max(p,(t.getZ(v)-o)/Math.abs(t.getX(v)-c))),l+b>=0&&l+b<i&&(g=Math.max(g,(t.getZ(y)-o)/Math.abs(t.getY(y)-u)))}h+=Math.min(1,p)+Math.min(1,g)}r[s]=Math.round(255*(1-.23*h))}}e.setAttribute("siteSky",new Jn(r,1,!0))}const Ps={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},js={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},vf=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,bf=`
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
  uniform sampler2D siteNoise,siteFoliage,siteRoad;
  uniform vec3 sitePaving,siteSand;
  uniform sampler2D siteShore;
  float mappedSand=0.;
  uniform vec4 siteGrid;
  uniform vec3 siteSunDir,siteWood,siteField,siteGrass,siteSoil,siteHaze;
  uniform vec2 sitePad;
  uniform float siteVisibility,siteContrast;
  // The yard keeps its original material and shadows, including changes
  // between concrete and asphalt. Fade to ground only outside its edge.
  vec3 reliefColour(vec3 yard){
    vec2 delta=abs(vSiteXY)-sitePad;
    float fromPad=max(delta.x,delta.y);
    if(fromPad<=.4)return yard;
    vec2 p=vSiteXY;
    // Grain and crown positions use metres east/north of the map origin.
    vec2 en=mat2(siteGrid.x,-siteGrid.y,siteGrid.y,siteGrid.x)*p+siteGrid.zw;
    vec3 norm=normalize(vSlope);
    float steep=1.-clamp(norm.y,0.,1.);
    float shade=clamp(dot(norm,siteSunDir),0.,1.);
    float rangeM=length(p);
    vec2 q=vec2(en.x+.56*en.y,en.y-.56*en.x);
    float low=texture2D(siteNoise,q*.00039).r;
    float mid=texture2D(siteNoise,en*.00176).r;
    float fine=texture2D(siteNoise,q*.0063).r;
    float leaf=texture2D(siteNoise,en*.0131).r;
    float variation=.36*low+.32*mid+.20*fine+.12*leaf;
    vec3 cover=smoothstep(vec3(.04),vec3(.96),vCover);
    float natural=max(cover.r,max(cover.g,cover.b));
    float edge=smoothstep(22.,144.,fromPad);
    float ridge=smoothstep(.003,.074,steep);
    vec3 broad=texture2D(siteFoliage,mat2(.79,.61,-.61,.79)*en/211.).rgb;
    vec2 scatter=vec2(sin(en.y*1.6+en.x*.7),sin(en.x*1.1-en.y*.91));
    vec3 crown=texture2D(siteFoliage,(en+.26*scatter)/52.).rgb;
    vec3 tips=texture2D(siteFoliage,(q+.23*scatter)/26.).rgb;
    float dapple=variation-.5;
    vec3 terrain=mix(siteSoil,siteGrass,.14+.44*ridge+.16*low);
    terrain=mix(terrain,siteWood,ridge*(.38+.36*mid));
    terrain=mix(terrain,siteGrass,cover.b);
    terrain=mix(terrain,siteField,cover.g);
    float canopy=(.79+.30*broad.r+.14*crown.g)*(.24+.91*crown.r+.51*tips.r+.29*broad.r);
    vec3 crownColor=vec3(.72+.72*crown.b,.85+.34*broad.b,.91);
    float woods=cover.r*(1.-smoothstep(.20,.75,cover.g));
    terrain=mix(terrain,siteWood*crownColor*canopy,woods);
    float rock=smoothstep(.25,.62,steep)*(.56+.44*low);
    terrain=mix(terrain,siteSoil*.84,rock);
    float micro=.27*(leaf-.5)+.46*(fine-.5);
    float light=.98+siteContrast*(1.15*shade-.67);
    float textureWeight=.85-.40*woods;
    terrain*=light*max(.44,1.+textureWeight*(dapple*1.06+micro*(.24+.30*ridge)));
    terrain*=mix(vec3(.39,.48,.57),vec3(1.),vSky);
    float across=max(abs(en.x),abs(en.y));
    float street=texture2D(siteRoad,en/${Ni}.+.5).r;
    float tail=smoothstep(${tn-12}.,${tn}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Rr}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Dr).toFixed(3)};
      float damp=inland+2.8*(fine-.5)+.74*(leaf-.5);
      float wash=1.-smoothstep(3.,18.,damp+5.*(mid-.5));
      float band=1.-smoothstep(.1,1.7,abs(damp-6.));
      float strand=1.-smoothstep(.1,1.1,abs(damp-13.-2.*low));
      float fleck=texture2D(siteNoise,en*.043).r;
      // Break the square noise repeat with a second, rotated sampling axis.
      vec2 drift=vec2(fine,leaf)*.34+vec2(mid,low);
      float speckle=texture2D(siteNoise,q*.156+drift).r;
      float hollows=texture2D(siteNoise,mat2(.6,.8,-.8,.6)*en*.031+drift*.23).r;
      float relief=(hollows-.5)*.31*(1.-.8*wash);
      float grain=relief+.15*(speckle-.5)+.13*(fleck-.5)+.080*(leaf-.5)+.044*(broad.r-.5);
      vec3 dry=siteSand*vec3(1.+grain+.12*dapple,1.+grain+.23*dapple,1.+grain+.33*dapple);
      vec3 wet=dry*vec3(.49,.51,.54)+siteHaze*.056;
      vec3 beachColour=mix(dry,wet,wash);
      beachColour*=1.-.08*band-.055*strand;
      beachColour=mix(beachColour,siteHaze*1.15,.76*(1.-smoothstep(-.2,2.1,damp))*(.32+.68*fleck));
      terrain=mix(terrain,beachColour*(.91+.19*shade),sand);
    }
    float weight=mix(.24,.94,edge);
    weight=max(weight,max(natural,ridge*.97));
    weight=max(sand,weight*smoothstep(3.,24.,fromPad));
    float viewDepth=length(cameraPosition-vec3(vSiteXY.x+sitePad.x,vElevation,sitePad.y-vSiteXY.y));
    float mist=1.-exp(-max(viewDepth-160.,0.)/siteVisibility);
    mist*=.38+.62*smoothstep(40.,840.,rangeM);
    mist=mix(mist,1.,smoothstep(1360.,2050.,rangeM));
    vec3 colour=mix(terrain,siteHaze,mist);
    return mix(yard,linearToOutputTexel(vec4(colour,1.)).rgb,max(weight,smoothstep(180.,440.,rangeM)));
  }
`;function yf(e,{w:t,d:r,grain:n,data:i,geometry:a,shore:s,weather:f="clear",season:l="summer",night:o,sun:c,groundSun:u,bearing:h=180,offset:d=[0,0]}){const p=e.material,g=p.clone();xf(a);const m=mf(i?.distantRoads),x=Ei(),b=h*Math.PI/180,v=new Float32Array([Math.cos(b),Math.sin(b),...d]),y=S=>{const z=new it(S);return f==="snow"&&z.lerp(new it(14937070),.81),f==="rain"&&z.multiplyScalar(.62),o&&z.multiply(new it(3687519)),{value:z}},[w,A,k,M]=(Ps[l]||Ps.summer).map(y);return g.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",g.onBeforeCompile=function(S,z){p.onBeforeCompile.call(this,S,z),Object.assign(S.uniforms,{siteRoad:{value:m},sitePaving:y(7567226),siteShore:{value:s||null},siteSand:y(14929832),siteGrid:{value:v},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new un(t/2,r/2)},siteSunDir:u||{value:new Ct(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:A,siteGrass:k,siteSoil:M,siteHaze:{value:new it(pi(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:js[f]??js.clear}}),S.vertexShader=vf+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=bf+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=g,()=>{e.material===g&&(p.map=g.map,e.material=p),m?.dispose(),x.dispose(),g.dispose()}}function wf(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let s,f;const l={minimum:-1/0,ground:0};return(o,c)=>{if(o===s&&c===f||(s=o,f=c,l.minimum=-1/0,l.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(c)))return l;const u=o<0?-1:1,h=c<0?-1:1;let d=n-(o<0?1:0),p=i-(c<0?1:0),g=0;function m(x,b){l.minimum=Math.max(l.minimum,(b-.2)/x+1.7),x===1&&(l.ground=b)}for(;d>=0&&d+1<e.length&&p>=0&&p+1<a;){const x=o===0?1/0:e[o>0?d+1:d]/o,b=c===0?1/0:t[c>0?p+1:p]/c,v=Math.min(x,b,1),y=e[d+1]-e[d],w=t[p+1]-t[p],A=d*a+p,k=r.getZ(A),M=r.getZ(A+a+1),S=o/y-c/w;if(S!==0){const P=(e[d]/y-t[p]/w)/S;P>g&&P<v&&m(P,k+(M-k)*(o*P-e[d])/y)}const z=(o*v-e[d])/y,C=(c*v-t[p])/w,F=r.getZ(A+(z>C?a:1));if(m(v,k*(1-Math.max(z,C))+F*Math.abs(z-C)+M*Math.min(z,C)),v===1)break;x<=b&&(d+=u),b<=x&&(p+=h),g=v}return l}}const wt=16,so=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Mf({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...r);if(!Number.isFinite(f))return null;const l=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&!w.channel&&w.points?.length>2).map(w=>{let A=1/0,k=1/0,M=-1/0,S=-1/0;for(const[z,C]of w.points)A=Math.min(A,z),M=Math.max(M,z),S=Math.max(S,C),k=Math.min(k,C);return{a:w,l:A-44,b:k-44,r:M+44,t:S+44}}),o=t*Math.PI/180,c=Math.cos(o),u=Math.sin(o),h=s?Dn/wt:16,d=2*h+1,p=new Float32Array(d*d),g=s?As(e.coast,r,t,wt):null,m=s&&e.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,x=As(m,r,t,wt);let b=0;function v(w,A){const k=Math.hypot(w,A);if(k>=2064||g?.(w,A))return 0;const M=r[0]-w*c-A*u,S=r[1]+w*u-A*c,z=Math.max(Math.abs(w)-n/2,Math.abs(A)-i/2);let C=so((z-wt)/32);if(s&&(C*=so((2064-k)/220)),x?.(w,A)&&(C*=.12),s||(C*=so((243-k)/55)*so((224-Math.max(Math.abs(M),Math.abs(S)))/45)),!C)return 0;for(const{a:E,l:T,b:_,r:N,t:B}of l){if(M<T||M>N||S<_||S>B)continue;const H=Math.sqrt(at(E,[M,S],!0));if(C=Math.min(C,so((H-23)/21)),C===0)break}if(!C)return 0;const F=k>2e3?2e3/k:1,P=r[0]+(M-r[0])*F,L=r[1]+(S-r[1])*F,I=e.edgeWeight?.(P,L)??1;return I?((e.surfaceElevation??e.elevation)(P,L)-f)*I*C:0}for(let w=-h;w<=h;w++)for(let A=-h;A<=h;A++){const k=v(w*wt,A*wt);if(!Number.isFinite(k))return null;p[(w+h)*d+A+h]=k,b=Math.max(b,Math.abs(k))}if(s&&b>=6&&of({grid:p,step:wt,extent:h,span:d,data:a,offset:r,bearing:t,w:n,d:i,protectedAt:(w,A)=>{if(g?.(w,A)||x?.(w,A))return!0;const k=[r[0]-w*c-A*u,r[1]+w*u-A*c];return l.some(({a:M})=>at(M,k,!0)<44**2)||a.land?.some(M=>["field","wood","beach","water"].includes(M.kind)&&M.points?.length&&at(M,k,!0)===0)}}),!s&&b<.25)return null;function y(w,A){if(s&&Math.max(Math.abs(w),Math.abs(A))>=Dn){const L=v(w,A);return Number.isFinite(L)?L:0}const k=w/wt+h,M=A/wt+h,S=Math.floor(k),z=Math.floor(M);if(S<0||S>=d-1||z<0||z>=d-1)return 0;const C=k-S,F=M-z,P=S*d+z;return(1-Math.max(C,F))*p[P]+Math.min(C,F)*p[P+d+1]+(C>F?(C-F)*p[P+d]:(F-C)*p[P+1])}return s&&(y.connected=!0,y.limitRoof=(w,A)=>hf(y,w,A,wt)),y}function Yo(e,t,r,n,i){let a=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=Dn&&(a=Math.min(a,e((t+n)/2,(r+i)/2)));for(let s=0;s<3;s++){const f=s===0?t:s===1?r:t-r,l=s===0?n:s===1?i:n-i,o=Math.max(f,l);for(let c=(Math.floor(Math.min(f,l)/wt)+1)*wt;c<o;c+=wt){const u=(c-f)/(l-f);a=Math.min(a,e(t+(n-t)*u,r+(i-r)*u))}}return a}function Ko(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([l])=>l!=="normal"),n=r.map(()=>[]),i=e.attributes.position,a=l=>r.flatMap(([,o])=>Array.from(o.array.subarray(l*o.itemSize,(l+1)*o.itemSize))),s=l=>{let o=0;for(let c=0;c<r.length;c++){const u=r[c][1].itemSize;for(let h=0;h<u;h++,o++)n[c].push(o===1?l[o]+t(l[0],l[2]):l[o])}};function f(l,o){if(o===3){for(let b=2;b<l.length;b++)s(l[0]),s(l[b-1]),s(l[b]);return}const c=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of l)u=Math.min(u,c(b)),h=Math.max(h,c(b));const d=Math.round((u+h)/(2*wt))*wt;if(d<=u+1e-5||d>=h-1e-5)return f(l,o+1);const p=[],g=[];let m=l.at(-1),x=c(m)-d;for(const b of l){const v=c(b)-d;if(x*v<0){const y=x/(x-v),w=m.map((A,k)=>A+(b[k]-A)*y);p.push(w),g.push(w)}v<=0&&p.push(b),v>=0&&g.push(b),m=b,x=v}p.length>=3&&f(p,o),g.length>=3&&f(g,o)}for(let l=0;l<i.count;l+=3)f([a(l),a(l+1),a(l+2)],0);r.forEach(([l,o],c)=>e.setAttribute(l,new Jn(new o.array.constructor(n[c]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Sf(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let a=0;a<r.length;a+=3){const s=3*r[a],f=3*r[a+1],l=3*r[a+2],o=t[l]-t[f],c=t[l+1]-t[f+1],u=t[l+2]-t[f+2],h=t[s]-t[f],d=t[s+1]-t[f+1],p=t[s+2]-t[f+2],g=c*p-u*d,m=u*h-o*p,x=o*d-c*h;for(let b=a;b<a+3;b++){const v=3*r[b];n[v]+=g,n[v+1]+=m,n[v+2]+=x}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],l=n[a+2],o=1/(Math.sqrt(s*s+f*f+l*l)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=l*o}const i=new Jn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function Qa(e,t,r=!1,n=!1){const{width:i,height:a}=e.parameters,s=t.connected?Dn/wt:16,f=v=>{if(t.connected)return Li(n?Math.max(v/2,2112):v/2,wt);const y=[-v/2];for(let w=-s;w<=s;w++)Math.abs(w*wt)<v/2&&y.push(w*wt);return y.push(v/2),y},l=f(i),o=f(a),c=[],u=[],h=[],d=o.length;function p(v,y){const w=r?v:-v,A=-y,k=c.length/3;return c.push(w,A,t(v,y)),u.push(w/i+.5,A/a+.5),k}for(const v of l)for(const y of o)p(v,y);function g(v,y,w){r?h.push(v,w,y):h.push(v,y,w)}for(let v=0;v<l.length-1;v++)for(let y=0;y<d-1;y++){const w=v*d+y,A=w+d,k=w+d+1,M=w+1,S=l[v],z=o[y],C=l[v+1],F=o[y+1];if(C-S===wt&&F-z===wt||Math.max(Math.abs(S),Math.abs(z),Math.abs(C),Math.abs(F))>s*wt){g(w,A,k),g(w,k,M);continue}const P=wt*(Math.floor(S/wt)-Math.floor(z/wt));if(S-F>=P||C-z<=P){g(w,A,k),g(w,k,M);continue}const L=[[w,S,z],[A,C,z],[k,C,F],[M,S,F]],I=[],E=[];for(let T=0;T<4;T++){const[_,N,B]=L[T],[,H,Z]=L[(T+1)%4],oe=N-B-P,Q=H-Z-P;if(oe>=0&&I.push(_),oe<=0&&E.push(_),oe*Q<0){const ce=p(N+(H-N)*oe/(oe-Q),B+(Z-B)*oe/(oe-Q));I.push(ce),E.push(ce)}}for(const T of[I,E])for(let _=2;_<T.length;_++)g(T[0],T[_-1],T[_])}const m=new _t,x=c.length/3,b=t.caps?uf(t.caps,c,u,h,r):h;return b!==h&&(m.siteGridCount=x),m.setAttribute("position",new bt(c,3)),m.setAttribute("uv",new bt(u,2)),m.setIndex(b),Sf(m),m.parameters={...e.parameters},n&&!r&&(m.orbitSurface=wf(l,o,m.attributes.position)),m}function kf(e,t,r){if(!t)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,l=Qa(f,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&r?.grain&&s.material?.isMeshBasicMaterial&&(gf(l,r),o=yf(s,{...r,geometry:l})),n.set(s,{original:f,placed:l,reset:o}),s.geometry=l}const a=s=>i(s.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:f,placed:l,reset:o}]of n)o?.(),s.geometry===l&&(s.geometry=f),l.dispose();n.clear()}}function Us(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,s,f=!1)=>{const l=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(l>=0&&o>=0&&l<t&&o<t))return null;const c=4*(l+o*t),u=i[c],h=i[c+1],d=i[c+2];return i[c+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{r.width=r.height=0}}const ro=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),va=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(ro),Sn=Wo;function Af({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:f,renderer:l,season:o,layout:c,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,g=Zi(p),m=l?.capabilities?.maxTextureSize??4096;if(g<2||m<1024)return null;const x=g===2||m<2048,b=x?6:12,v=x?28:64,y=R=>yn(R,n,i),w=r||c?.level||(()=>0),A=e.full||e,k=(e.roads||[]).filter(ro),{visual:M}=Ea({...e,roads:k,full:e.full&&{...A,roads:A.roads||k}}),S=Pi(M,y,a,s,i),z=va(A.buildings,e.buildings,e.extra),C=va(A.land,e.land,e.distantBeach),F=(e.forestLots||[]).filter(ro),P=[...C.filter(R=>R.kind==="wood"),...F],L=C.filter(R=>R.kind==="field"),I=(R,U)=>{if(!r&&!c?.level)return 0;const Y=w(R+4,U),K=w(R-4,U),ie=w(R,U+4),re=w(R,U-4);return[Y,K,ie,re].every(Number.isFinite)?Math.hypot(Y-K,ie-re)/8:0};let E=F.length>0;if(!E&&(r||c?.level))for(let R=0;R<16;R++){const U=R*Math.PI/8;if(I(85*Math.cos(U),85*Math.sin(U))>=.14){E=!0;break}}const T=x?E?108:38:E||P.length?320:180,_=[],N=[],B=[],H=[],Z=[];function oe(R,U=0,Y=!0,K=!1){let ie=1/0,re=-1/0,Ce=1/0,ze=-1/0;for(const[Ne,He]of R.points)ie=Math.min(ie,Ne),re=Math.max(re,Ne),Ce=Math.min(Ce,He),ze=Math.max(ze,He);const[Be,De]=i;Be<ie-Sn-U||Be>re+Sn+U||De<Ce-Sn-U||De>ze+Sn+U||_.push({row:R,l:ie-U,r:re+U,b:Ce-U,t:ze+U,pad:U,closed:Y,fence:K})}for(const R of[...z,...(e.distantBuildings||[]).filter(ro)])oe(R,.45);for(const R of[...C,...(t?.coast||[]).filter(ro)])(!R.kind||R.ocean||["water","beach"].includes(R.kind))&&oe(R,1);for(const R of va(A.roads,M.roads,e.distantRoads))oe(R,(R.width||5)/2+.45,!1);for(const R of S)oe({points:[R.a,R.b]},R.width/2+.22,!1,R.kind==="fence");for(const R of e.gates||[])oe({points:[R]},2.5,!1);for(const R of e.gaps||[])oe({points:[[R.west,R.north],[R.east,R.north],[R.east,R.south],[R.west,R.south]]});c?.group?.traverse?.(R=>{for(const U of R.userData.treeShadows||[])N.push(U)});function Q(R,U,Y=!1,K=!1,ie=null){const[re,Ce]=R,[ze,Be]=y(R);if(Math.hypot(ze,Be)+U>Sn||Math.max(Math.abs(re),Math.abs(Ce))+U>tn||Math.abs(ze)<a/2+15+U&&Math.abs(Be)<s/2+15+U)return;for(const Se of _){if(re+U<Se.l||re-U>Se.r||Ce+U<Se.b||Ce-U>Se.t||Y&&Se.fence)continue;if((Se.row.points.length===1?(re-Se.row.points[0][0])**2+(Ce-Se.row.points[0][1])**2:at(Se.row,R,Se.closed))<=(Se.pad+U)**2)return}const De=K?.61:1;if(N.some(Se=>Se!==ie&&(Se.x-ze)**2+(Se.z-Be)**2<((Se.r+U)*De+(K?0:.28))**2))return;const Ne=w(ze,Be);if(!Number.isFinite(Ne))return;const He=K?1.35:.65,le=K?.35:.1;for(const[Se,Ye]of[[U,0],[0,U],[-U,0],[0,-U]]){const Ke=w(ze+Se,Be+Ye);if(!Number.isFinite(Ke)||Math.abs(Ke-Ne)>U*He+le)return}return{x:ze,y:Ne,z:Be,r:U,phase:re*2.137+Ce*4.711}}let ce=0;const ye=S.filter(R=>R.kind==="fence").sort((R,U)=>{const Y=((R.a[0]+R.b[0])*.5-i[0])**2+((R.a[1]+R.b[1])*.5-i[1])**2,K=((U.a[0]+U.b[0])*.5-i[0])**2+((U.a[1]+U.b[1])*.5-i[1])**2;return Y-K}),Me=x?2.4:2;for(const R of ye){if(ce>=v)break;const[U,Y]=R.a,K=R.b[0]-U,ie=R.b[1]-Y,re=Math.hypot(K,ie),Ce=Math.max(1,Math.ceil(re/Me)),ze=R.height??1.4,Be=R.agri?.075:.095,De=R.agri?4020292:5988711,Ne=R.agri?6060131:9212568;for(let He=0;He<=Ce&&ce<v;He++){const le=Q([U+K*He/Ce,Y+ie*He/Ce],.12,!0);if(!le)continue;const{x:Se,y:Ye,z:Ke}=le;N.push(le),ce++,H.push([Se,Ye+ze*.5-.11,Ke,Be,ze+.22,Be,0,De],[Se,Ye+ze+.02,Ke,Be*1.34,.06,Be*1.34,0,Ne])}}const de=(R,U)=>R[0]-U[0]||R[1]-U[1],Ue=Ia(k);let be=Ue;Ue.length===k.length?M.roads!==k&&(be=Ia(M.roads)):Ue.some(R=>R.points.length>2)&&(be=Ea({roads:Ue}).visual.roads);const J=[],we=[];for(const R of be){if(R.bridge||R.tunnel||R.ramp||R.motorroad||!["minor","service","tertiary","secondary"].includes(R.roadClass)||!(R.width>=2&&R.width<=14)||B.length>=b)continue;let U=xi,Y=0,K;const ie=R.points.reduce((re,Ce,ze,Be)=>ze?re+Math.hypot(Ce[0]-Be[ze-1][0],Ce[1]-Be[ze-1][1]):0,0);for(let re=1;re<R.points.length&&B.length<b;re++){const[Ce,ze]=R.points[re-1],Be=R.points[re][0]-Ce,De=R.points[re][1]-ze,Ne=Math.hypot(Be,De);if(Ne>0&&Ne<2e3){for(;U<Ne&&B.length<b;U+=fn){if(Y+U<4||ie-Y-U<4||U<4&&re>1&&!Fa(R.points[re-2],R.points[re-1],R.points[re])||Ne-U<4&&re+1<R.points.length&&!Fa(R.points[re-1],R.points[re],R.points[re+1]))continue;const He=Y+U,le=-Math.atan2(De,Be)-n*Math.PI/180+Math.PI/2,Se=Te=>[Ce+(U*Be-Te*De)/Ne,ze+(U*De+Te*Be)/Ne],Ye=vi(R.width),Ke=Se(Ye);if(Math.hypot(Ke[0]-i[0],Ke[1]-i[1])+qn>Sn)continue;const ft=K?.sign===-1&&Math.abs(He-K.station-fn)<.01;for(let Te=ft?-1:0;Te<=1;Te++){const rt=Te===0?1:-1,j=rt===1?Ke:Se(-Ye),D=Q(j,qn);if(!D||B.some(Le=>Math.hypot(Le.x-D.x,Le.z-D.z)<23))continue;const{x:V,y:ee,z:te}=D,me=8.65+.36*Math.sin(V+te);if(Te<0&&!Ho(K,{sign:rt,station:He,angle:le,en:j,top:ee+me-.13},(Le,q)=>Q(Le,q,!1,!1,K.pos),null))continue;B.push(D),H.push([V,ee+me/2-.3,te,.21,me+.6,.21,0,10328462,!0],[V,ee+me-.43,te,2.15,.13,.13,le,7169886]);for(const Le of[-.91,-.49,.49,.91])H.push([V+Math.cos(le)*Le,ee+me-.25,te-Math.sin(le)*Le,.11,.24,.11,0,7831413]);const ve={pos:D,en:j,sign:rt,angle:le,width:R.width,roadClass:R.roadClass,station:He,top:ee+me-.13,studs:H.slice(-4)};if(Ho(K,ve,(Le,q)=>Q(Le,q,!1,!1,K.pos),H)&&J.push({points:[K.en,j],bottom:Math.min(K.top,ve.top)-.62}),K=ve,we.push(ve),rt===1&&Math.hypot(V,te)>Wo-fn-qn)for(const Le of[-fn,fn]){if(ve.station+Le<0||ve.station+Le>ie)continue;const q=[j[0]+Le*Be/Ne,j[1]+Le*De/Ne],[se,pe]=y(q);if(Math.hypot(se,pe)+qn<=Wo)continue;const ke=w(se,pe);Number.isFinite(ke)&&J.push({points:[j,q],bottom:Math.min(ve.top,ke+9.75)-.62})}N.push(D);break}}Y+=Ne,U-=Ne}}}const W=Us(f?.near),xe=Us(f?.far),$=(R,U,Y=!1)=>W?.(R,U,Y)??xe?.(R,U,Y),Fe=(R,U)=>R.some(Y=>at(Y,U,!0)===0),Pe=C.filter(R=>R.kind==="grass").concat(P.flatMap(R=>(R.holes||[]).map(U=>({points:U}))));let We=13791;const Ie=()=>(We=We*16807%2147483647)/2147483647;function Ge(R,U,Y=!1,K=!1){if(!K&&(di(e.coverGrid,R,U)||L.some(re=>at(re,R,!0)<=U*U)))return;const ie=Q(R,U,!1,Y);if(ie){for(const re of J)if(at(re,R,!1)<(U+1.1)**2&&(ie.cap=Math.min(ie.cap??1/0,re.bottom-ie.y-1.85),ie.cap<2))return;return ie}}function Ze(R,U=!1){N.push(R);const{x:Y,y:K,z:ie,r:re}=R,Ce=U?.58+re*(.64+.46*Ie()):.48+re*(.55+.5*Ie()),ze=U?re*(.76+.22*Ie()):re*(.72+.28*Ie());Z.push([Y,K-.15,ie,re,Ce,ze,Ie()*6.283,new it(.72+.24*Ie(),.75+.22*Ie(),.7+.22*Ie()),U?1:0,null,R.cap,R.phase])}const Je=na(e),_e=Je!=="rural"||!!W,nt=[],ht=[[2,0],[-2,0],[0,2],[0,-2]];for(const R of _e?be:[]){if(R.bridge||R.tunnel||R.ramp||R.motorroad||!(R.width>=2&&R.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(R.roadClass))continue;const U=[];let Y=6;for(let K=1;K<R.points.length;K++){const[ie,re]=R.points[K-1],Ce=R.points[K][0]-ie,ze=R.points[K][1]-re,Be=Math.hypot(Ce,ze);if(Be>0&&Be<2e3){for(;Y<Be;Y+=11){const De=Y;for(const Ne of[-1,1]){const He=Ne*(R.width/2+3.1),le=[ie+(De*Ce-He*ze)/Be,re+(De*ze+He*Ce)/Be],Se=Math.hypot(le[0]-i[0],le[1]-i[1]);Se<Sn&&U.push({p:le,dist:Se,tangent:[Ce/Be,ze/Be]})}}Y-=Be}}U.sort((K,ie)=>K.dist-ie.dist||de(K.p,ie.p)),U.forEach((K,ie)=>nt.push({...K,rank:ie}))}for(const{p:R,tangent:U}of nt.sort((Y,K)=>Y.rank-K.rank||Y.dist-K.dist||de(Y.p,K.p))){if(Z.length>=(x?16:32))break;let Y=R;if(Je!=="industrial"&&W&&W(...R)!==null){let re=-1;for(const Ce of[0,-2,2,-4,4]){const ze=[R[0]+Ce*U[0],R[1]+Ce*U[1]];if(!W(...ze)||Fe(L,ze))continue;let Be=0,De=0;for(const[He,le]of ht)W(ze[0]+He,ze[1]+le)&&Be++,W(ze[0]+He*2.6,ze[1]+le*2.6)&&De++;if(Be<3||De===4||Je==="rural"&&De>=3||[-5,-3,3,5].every(He=>W(ze[0]+He*U[0],ze[1]+He*U[1])))continue;const Ne=Be-De*.45-Math.abs(Ce)*.09;Ne>re&&(Y=ze,re=Ne)}if(re<0)continue}else if(Je==="rural")continue;if(Fe(L,Y))continue;const K=1.32+Ie()*1.15;if(Je==="industrial"&&!($(...Y)&&ht.filter(([re,Ce])=>$(Y[0]+re,Y[1]+Ce)).length>=3))continue;const ie=Ge(Y,K);!ie||Z.some(([re,,Ce])=>Math.hypot(ie.x-re,ie.z-Ce)<8)||Ze(ie,!1)}const $e=Z.length;let X=0;const fe=Math.min(T-Z.length,x?24:84);for(const R of Ul(L,i,Sn,fe,U=>Ge(U,1.18,!1,!0))){const U=Ge(R,1.18,!1,!0);if(U&&(U.cap=Math.min(U.cap??1/0,3.1+.42*Math.sin(U.phase)),Ze(U),++X>=fe))break}const ge=x?E?920:380:E||P.length?2600:1100;if(W||xe||P.length||e.coverGrid?.length||E)for(let R=0;R<ge&&Z.length<T;R++){const U=R*2.399963,Y=16+116*Math.sqrt(Ie()),K=i[0]+Y*Math.cos(U),ie=i[1]+Y*Math.sin(U),re=[K,ie],[Ce,ze]=y(re),Be=I(Ce,ze)>=.15,De=Fe(P,re);if(!De&&Fe(Pe,re))continue;const Ne=De||cn(e.coverGrid,K,ie)>=.52;if(!Ne&&cn(e.coverGrid,K,ie,"grass")>.5)continue;if(!Ne){if(Be&&!W&&!xe){if(z.some(le=>at(le,re,!0)<225))continue}else if(!$(K,ie,Be)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([le,Se])=>$(K+le,ie+Se,Be)).length<(Be?2:3))continue}const He=Ge(re,1.25+(Ne?2.85:2.35)*Ie(),Ne||Be);He&&Ze(He,Ie()<(Be||Fe(F,re)?.54:.44))}if(!Z.length&&!H.length)return null;const ne=new Zn,ue=new Ya,O=new it;ne.name="근경 식생·도로변 시설",ne.userData.siteBackdrop=!0,ne.userData.counts={trees:Z.length,roadside:$e,poles:B.length,posts:ce},X&&(ne.userData.counts.orchardTrees=X),ne.position.set(a/2,0,s/2),ne.scale.x=-1;function ae(R,U,Y,K){const ie=new On(U,Y,K.length);ie.name=R,ie.receiveShadow=!0,ie.userData.siteBackdrop=ie.userData.__noGtao=!0,K.forEach(([re,Ce,ze,Be,De,Ne,He,le],Se)=>{ue.position.set(re,Ce,ze),ue.scale.set(Be,De,Ne),K[Se][9]?ue.quaternion.copy(K[Se][9]):ue.rotation.set(0,He,0),ue.updateMatrix(),ie.setMatrixAt(Se,ue.matrix),ie.setColorAt(Se,O.set(le))}),U.morphAttributes.position&&(K.forEach((re,Ce)=>ie.setMorphAt(Ce,{morphTargetInfluences:[re[8]?1:0]})),ie.morphTexture.needsUpdate=!0),ne.add(ie)}H.length&&ae("도로변 전주·울타리 기둥",El(H),new Rn,H);let he;if(Z.length){const R=_i(ne,null);ne.userData.applySeason({season:o});const U=[],Y=[Z.filter(K=>!K[8]),Z.filter(K=>K[8]===1)];for(let K=0;K<2&&K<Z.length;K++){const ie=Y[K];if(!ie.length)continue;const re=K===1,Ce=Sc(re,x);let ze=0;for(let De=1;De<Ce.pos.length;De+=3)ze=Math.max(ze,Ce.pos[De]);for(const De of ie)De[10]&&(De[4]=Math.min(De[4],De[10]/ze)),U.push({x:De[0],z:De[2],r:De[3],h:ze*De[4],evergreen:re,phase:De[11]});Na(ne,"근경 수목",Ce,R,re?"pine":"broad");const Be=ne.children.at(-1);ne.remove(Be),Be.geometry.setAttribute("treePhase",new ri(Float32Array.from(ie,De=>De[11]),1)),ae(Be.name,Be.geometry,Be.material,ie)}if(delete ne.userData.treeShadows,l?.domElement&&(he=Di([],U,w)),he){if(r||c?.level){const K=he.mesh.geometry;he.mesh.geometry=Qa(K,w,!0),K.dispose()}he.mesh.name="근경 수목 그림자",he.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),ne.add(he.mesh)}}return{group:ne,poleEnds:we,dispose(){ne.removeFromParent(),he&&(ne.remove(he.mesh),he.dispose(),he=null);for(const R of ne.children)R.dispose(),R.geometry.dispose(),R.material.dispose();ne.clear()}}}const Va=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],lo=512,ba=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,zf=`
precision highp float;
uniform sampler2D nearMap;
uniform vec2 texel;
uniform vec2 castNeutral;
in vec2 vUv;
layout(location = 0) out vec4 outColorOsc;
layout(location = 1) out vec4 outTensor;

vec3 toSrgb(vec3 c) {
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
  return mix(lo, hi, step(vec3(0.0031308), c));
}
float lumaOf(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// 1/2 해상도 FBO 에서도 반드시 원본 줌19(Mip 0, 0.24m/px) 픽셀을 직접 읽어 75cm 이랑과 자갈 알갱이를 놓치지 않는다.
vec3 sampleSrgb(vec2 uv) { return clamp(toSrgb(textureLod(nearMap, clamp(uv, vec2(0.0005), vec2(0.9995)), 0.0).rgb), 0.0, 1.0); }

// 4점 연속 기울기 부호 교차(오르막-내리막-오르막 또는 내리막-오르막-내리막):
// 건물 지붕·그림자 단차(계단 경계)와 주차선 같은 단일 선은 정확히 0 이 되고, 반복 이랑 파형만 검출된다.
float wave4(float a, float b, float c, float d) {
  float d0 = b - a, d1 = c - b, d2 = d - c;
  return (d0 * d1 < 0.0 && d1 * d2 < 0.0) ? min(abs(d0), min(abs(d1), abs(d2))) : 0.0;
}

void main() {
  vec2 d1 = texel;
  vec2 d2 = texel * 2.0;

  vec3 c00 = sampleSrgb(vUv);
  vec3 cm0 = sampleSrgb(vUv - vec2(d1.x, 0.0));
  vec3 cp0 = sampleSrgb(vUv + vec2(d1.x, 0.0));
  vec3 c0m = sampleSrgb(vUv - vec2(0.0, d1.y));
  vec3 c0p = sampleSrgb(vUv + vec2(0.0, d1.y));
  vec3 cmm = sampleSrgb(vUv - d1);
  vec3 cpp = sampleSrgb(vUv + d1);
  vec3 cmp = sampleSrgb(vUv + vec2(-d1.x, d1.y));
  vec3 cpm = sampleSrgb(vUv + vec2(d1.x, -d1.y));

  vec3 meanRgb = c00 * 0.28 + (cm0 + cp0 + c0m + c0p) * 0.11 + (cmm + cpp + cmp + cpm) * 0.07;
  float y00 = lumaOf(c00);
  float ym0 = lumaOf(cm0), yp0 = lumaOf(cp0), y0m = lumaOf(c0m), y0p = lumaOf(c0p);
  float ymm = lumaOf(cmm), ypp = lumaOf(cpp), ymp = lumaOf(cmp), ypm = lumaOf(cpm);
  float ym = lumaOf(meanRgb);

  float varSum =
    (y00 - ym) * (y00 - ym) + (ym0 - ym) * (ym0 - ym) + (yp0 - ym) * (yp0 - ym) +
    (y0m - ym) * (y0m - ym) + (y0p - ym) * (y0p - ym) + (ymm - ym) * (ymm - ym) +
    (ypp - ym) * (ypp - ym) + (ymp - ym) * (ymp - ym) + (ypm - ym) * (ypm - ym);
  float microStd = sqrt(varSum / 9.0);

  // 위상 불변(직교) 기울기 및 2차 미분 진동 에너지: 1/2 해상도 샘플링 위상과 무관하게 0.6~1.1m 이랑 검출
  float yR2 = lumaOf(sampleSrgb(vUv + vec2(d2.x, 0.0)));
  float yL2 = lumaOf(sampleSrgb(vUv - vec2(d2.x, 0.0)));
  float yU2 = lumaOf(sampleSrgb(vUv + vec2(0.0, d2.y)));
  float yD2 = lumaOf(sampleSrgb(vUv - vec2(0.0, d2.y)));

  float gx0 = (yp0 - ym0) * 0.3125 + (ypp + ypm - ymm - ymp) * 0.09375;
  float gy0 = (y0p - y0m) * 0.3125 + (ypp + ymp - ymm - ypm) * 0.09375;
  float gx1 = (yR2 - y00) * 0.5;
  float gy1 = (yU2 - y00) * 0.5;
  vec2 t0 = vec2(gx0 * gx0 - gy0 * gy0, 2.0 * gx0 * gy0) / (length(vec2(gx0, gy0)) + 0.0015);
  vec2 t1 = vec2(gx1 * gx1 - gy1 * gy1, 2.0 * gx1 * gy1) / (length(vec2(gx1, gy1)) + 0.0015);
  vec2 linTensor = 0.6 * t0 + 0.4 * t1;
  float gradMag = 0.6 * length(vec2(gx0, gy0)) + 0.4 * length(vec2(gx1, gy1));

  // 한국 밭 표준 이랑 반주기(0.38m ≈ 1.6px) 간격 4점 부호 교차(직교 2위상):
  // 0.65~1.1m 반복 이랑은 최대 진폭(2A)으로 잡고, 건물 지붕·그림자 단차와 단일 주차선은 정확히 0 으로 걸러낸다.
  vec2 pX = vec2(d1.x * 1.6, 0.0), qX = vec2(d1.x * 0.8, 0.0);
  vec2 pY = vec2(0.0, d1.y * 1.6), qY = vec2(0.0, d1.y * 0.8);
  float oscX = max(
    wave4(lumaOf(sampleSrgb(vUv - pX)), y00, lumaOf(sampleSrgb(vUv + pX)), lumaOf(sampleSrgb(vUv + pX * 2.0))),
    wave4(lumaOf(sampleSrgb(vUv - pX + qX)), lumaOf(sampleSrgb(vUv + qX)), lumaOf(sampleSrgb(vUv + pX + qX)), lumaOf(sampleSrgb(vUv + pX * 2.0 + qX)))
  );
  float oscY = max(
    wave4(lumaOf(sampleSrgb(vUv - pY)), y00, lumaOf(sampleSrgb(vUv + pY)), lumaOf(sampleSrgb(vUv + pY * 2.0))),
    wave4(lumaOf(sampleSrgb(vUv - pY + qY)), lumaOf(sampleSrgb(vUv + qY)), lumaOf(sampleSrgb(vUv + pY + qY)), lumaOf(sampleSrgb(vUv + pY * 2.0 + qY)))
  );
  vec2 pD1 = d1 * 1.2, pD2 = vec2(d1.x, -d1.y) * 1.2;
  float oscD1 = wave4(lumaOf(sampleSrgb(vUv - pD1)), y00, lumaOf(sampleSrgb(vUv + pD1)), lumaOf(sampleSrgb(vUv + pD1 * 2.0)));
  float oscD2 = wave4(lumaOf(sampleSrgb(vUv - pD2)), y00, lumaOf(sampleSrgb(vUv + pD2)), lumaOf(sampleSrgb(vUv + pD2 * 2.0)));
  float osc = min(0.12, max(max(oscX, oscY), max(oscD1, oscD2)));

  // [2026-12-21 주변환경 1차] B1-② 밝기 분산은 원본으로 두고, 재질 판정에 넘기는 색만 청록을 뺀다.
  vec3 judged = meanRgb;
  judged.g = clamp(judged.g - castNeutral.x, 0.0, 1.0);
  judged.b = clamp(judged.b - (castNeutral.x - castNeutral.y), 0.0, 1.0);
  outColorOsc = vec4(judged, clamp(osc * 8.0, 0.0, 1.0));
  outTensor = vec4(
    0.5 + 0.5 * clamp(linTensor.x * 10.0, -1.0, 1.0),
    0.5 + 0.5 * clamp(linTensor.y * 10.0, -1.0, 1.0),
    clamp(gradMag * 10.0, 0.0, 1.0),
    clamp(microStd * 8.0, 0.0, 1.0)
  );
}`,Cf=`
precision highp float;
uniform sampler2D featA, featB;
uniform vec2 stepUv;
in vec2 vUv;
layout(location = 0) out vec4 outWeightA;
layout(location = 1) out vec4 outWeightB;

void main() {
  // [2026-12-21 주변환경 1차] B1-② featA.rgb 는 청록을 뺀 색이다. 풀·흙 판정은 이 색으로 한다.
  const vec2 offsets[9] = vec2[9](
    vec2(0.0, 0.0),
    vec2(1.4, 0.0), vec2(-1.4, 0.0), vec2(0.0, 1.4), vec2(0.0, -1.4),
    vec2(2.2, 2.2), vec2(-2.2, 2.2), vec2(2.2, -2.2), vec2(-2.2, -2.2)
  );
  const float kw[9] = float[9](0.24, 0.12, 0.12, 0.12, 0.12, 0.07, 0.07, 0.07, 0.07);

  vec4 a = vec4(0.0);
  vec2 t12 = vec2(0.0);
  vec2 em = vec2(0.0);
  for (int i = 0; i < 9; i++) {
    vec2 uv = clamp(vUv + offsets[i] * stepUv, vec2(0.001), vec2(0.999));
    a += kw[i] * texture(featA, uv);
    vec4 b = texture(featB, uv);
    t12 += kw[i] * ((b.xy - 0.5) * 2.0 / 10.0);
    em += kw[i] * vec2(b.z / 10.0, b.w / 8.0);
  }

  float r = a.r, g = a.g, bCol = a.b, osc = a.a / 8.0;
  float gradE = em.x, micro = em.y;
  float Y = dot(vec3(r, g, bCol), vec3(0.2126, 0.7152, 0.0722));
  float mx = max(r, max(g, bCol)), mn = min(r, min(g, bCol));
  float sat = (mx - mn) / (mx + 0.04);
  float veg = (2.0 * g - r - bCol) / (r + g + bCol + 0.06);
  float olive = smoothstep(-0.02, 0.05, (g - bCol) - 0.25 * max(0.0, r - g)) *
                smoothstep(0.05, 0.20, 0.5 * (r + g) - bCol);
  float warm = smoothstep(0.025, 0.12, r - bCol) * smoothstep(-0.02, 0.065, r - g * 0.96);
  float achrom = 1.0 - smoothstep(0.11, 0.25, sat + max(0.0, veg) * 1.4);

  float tensorMag = length(t12);
  float coh = tensorMag / (gradE + 0.006);
  float naturalEarth = 1.0 - smoothstep(0.0, 0.07, bCol - r);
  float furrowness = smoothstep(0.28, 0.56, coh) *
                     smoothstep(0.02, 0.075, osc) *
                     naturalEarth *
                     (1.0 - achrom * smoothstep(0.50, 0.70, Y));
  float flatness = 1.0 - smoothstep(0.075, 0.20, micro);
  float earthOrCrop = max(warm, max(olive, smoothstep(-0.01, 0.08, veg)));

  float paddyHue = olive * smoothstep(-0.04, 0.06, r - g * 0.80);
  float s6 = furrowness * (0.35 + 0.65 * earthOrCrop) * 2.1;
  float s5 = flatness * paddyHue * 1.15 *
             (1.0 - 0.90 * furrowness) * (1.0 - 0.65 * achrom);
  float s4 = smoothstep(0.02, 0.095, veg) * (0.52 + 0.68 * smoothstep(0.035, 0.16, micro)) *
             (1.0 - 0.82 * furrowness);
  float s2 = warm * (1.0 - smoothstep(0.035, 0.11, veg)) * (1.0 - 0.88 * furrowness) *
             (0.42 + 0.58 * smoothstep(0.035, 0.15, micro));
  float s3 = achrom * smoothstep(0.24, 0.39, Y) * (1.0 - smoothstep(0.60, 0.76, Y)) *
             smoothstep(0.085, 0.21, micro) * (1.0 - 0.55 * min(1.0, coh));
  float s1 = achrom * smoothstep(0.45, 0.60, Y) * (1.0 - 0.60 * smoothstep(0.14, 0.28, micro));
  float s0 = achrom * (1.0 - smoothstep(0.36, 0.51, Y)) * (1.0 - 0.50 * smoothstep(0.15, 0.30, micro)) + 0.015;

  float total = s0 + s1 + s2 + s3 + s4 + s5 + s6;
  vec2 dir2 = (-t12 / max(0.002, tensorMag)) * clamp(coh * 1.25, 0.0, 1.0);

  outWeightA = vec4(s1, s2, s3, s4) / total;
  outWeightB = vec4(s5 / total, s6 / total, 0.5 + 0.5 * dir2.x, 0.5 + 0.5 * dir2.y);
}`,Pf=`
precision highp float;
uniform sampler2D srcA, srcB;
uniform vec2 axisStep;
in vec2 vUv;
layout(location = 0) out vec4 blurA;
layout(location = 1) out vec4 blurB;

void main() {
  const float gw[5] = float[5](0.204164, 0.180174, 0.123832, 0.066282, 0.027630);
  vec4 a = gw[0] * texture(srcA, vUv);
  vec4 b = gw[0] * texture(srcB, vUv);
  for (int i = 1; i <= 4; i++) {
    vec2 d = axisStep * float(i);
    vec2 uvP = clamp(vUv + d, vec2(0.001), vec2(0.999));
    vec2 uvM = clamp(vUv - d, vec2(0.001), vec2(0.999));
    a += gw[i] * (texture(srcA, uvP) + texture(srcA, uvM));
    b += gw[i] * (texture(srcB, uvP) + texture(srcB, uvM));
  }
  blurA = a;
  blurB = b;
}`;function Fs(e,t){const r=new ci(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=nn,n.magFilter=nn,n.wrapS=_o,n.wrapT=_o,n.generateMipmaps=!1;return r}function jf(e,t,r=[0,0]){const n=t?.image;if(!e?.render||!n?.width||!n?.height)return null;const i=Math.max(64,Math.min(1024,n.width>=512?n.width>>1:n.width)),a=Math.max(64,Math.min(1024,n.height>=512?n.height>>1:n.height)),s=Fs(i,a),f=Fs(i,a),l=new _t;l.setAttribute("position",new bt([-1,-1,0,3,-1,0,-1,3,0],3));const o=new br(-1,1,1,-1,0,1),c=new yr,u=new Rt(l,null);u.frustumCulled=!1,c.add(u);const h=new la({glslVersion:ca,vertexShader:ba,fragmentShader:zf,uniforms:{nearMap:{value:t},texel:{value:new un(1/n.width,1/n.height)},castNeutral:{value:new un(r[0]||0,r[1]||0)}},depthTest:!1,depthWrite:!1}),d=new la({glslVersion:ca,vertexShader:ba,fragmentShader:Cf,uniforms:{featA:{value:f.textures[0]},featB:{value:f.textures[1]},stepUv:{value:new un(1/i,1/a)}},depthTest:!1,depthWrite:!1}),p=new la({glslVersion:ca,vertexShader:ba,fragmentShader:Pf,uniforms:{srcA:{value:s.textures[0]},srcB:{value:s.textures[1]},axisStep:{value:new un(1/i,0)}},depthTest:!1,depthWrite:!1}),g=e.getRenderTarget(),m=e.autoClear;try{e.autoClear=!1,u.material=h,e.setRenderTarget(f),e.render(c,o),u.material=d,e.setRenderTarget(s),e.render(c,o),u.material=p,e.setRenderTarget(f),e.render(c,o),p.uniforms.srcA.value=f.textures[0],p.uniforms.srcB.value=f.textures[1],p.uniforms.axisStep.value.set(0,1/a),e.setRenderTarget(s),e.render(c,o)}catch{return s.dispose(),null}finally{e.setRenderTarget(g),e.autoClear=m,f.dispose(),h.dispose(),d.dispose(),p.dispose(),l.dispose()}return{weightA:s.textures[0],weightB:s.textures[1],width:i,height:a,bytes:i*a*4*2,dispose(){s.dispose()}}}const Uf=`
self.onmessage = async (e) => {
  const { urls, size } = e.data;
  try {
    if (typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap !== 'function') {
      throw new Error('no-offscreen');
    }
    const stride = size * size * 4;
    const out = new Uint8Array(stride * urls.length);
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const bitmaps = await Promise.all(urls.map(async (u) => {
      const res = await fetch(u, { mode: 'same-origin', credentials: 'omit' });
      if (!res.ok) throw new Error('tile ' + res.status);
      return createImageBitmap(await res.blob(), { colorSpaceConversion: 'none' });
    }));
    try {
      for (let i = 0; i < bitmaps.length; i++) {
        const bm = bitmaps[i];
        if (bm.width !== size || bm.height !== size) throw new Error('size');
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(bm, 0, 0);
        out.set(ctx.getImageData(0, 0, size, size).data, i * stride);
      }
    } finally {
      for (const bm of bitmaps) bm.close();
    }
    self.postMessage({ ok: true, buffer: out.buffer }, [out.buffer]);
  } catch (err) {
    self.postMessage({ ok: false, reason: String(err && err.message || err) });
  }
};`;async function Ff(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Uf],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const f=()=>{r?.removeEventListener("abort",l),i.terminate(),URL.revokeObjectURL(n)},l=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(r?.aborted){l();return}r?.addEventListener("abort",l,{once:!0}),i.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function If(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const l=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:r});if(!l.ok)throw new Error("material");const o=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function Bf(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=Va.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await Ff(i,lo,e)??await If(i,lo,e),s=new wr(a,lo,lo,Va.length);return s.wrapS=s.wrapT=fo,s.generateMipmaps=!0,s.minFilter=En,s.magFilter=nn,s.anisotropy=t,s.needsUpdate=!0,s}function Rf(e,t,r,n,i=[0,0]){const a=e.domElement;let s,f=!1,l=t;const o={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Ct(...n.dir).normalize()}};let c=!1,u=!1,h=null,d=Array.isArray(i)?i:[0,0];function p(v){u||(l=v,!(f||!v?.near?.texture)&&(h?.dispose(),h=jf(e,v.near.texture,d),o.scanWeightA.value=h?.weightA??null,o.scanWeightB.value=h?.weightB??null,o.scanWeightsReady.value=h?1:0))}p(t);async function g(){const v=s=new AbortController,{signal:y}=v,w=setTimeout(()=>v.abort(),14e3);try{const A=e.capabilities.getMaxAnisotropy?.()||1,k=await Bf(y,A);if(u||y.aborted)throw k.dispose(),new Error("aborted");o.scanDetail.value=k,o.scanReady.value=1,a.dataset.groundDetail=`${lo}x${Va.length}`,r()}catch{!u&&!f&&s===v&&(a.dataset.groundDetail="fallback")}finally{clearTimeout(w)}}function m(){s?.abort(),s=null,o.scanReady.value=o.scanWeightsReady.value=0,o.scanDetail.value?.dispose(),o.scanDetail.value=null,h?.dispose(),h=null,o.scanWeightA.value=o.scanWeightB.value=null,c&&delete a.dataset.groundDetail,c=!1}function x(){f=!0,m()}function b(){if(!(!f||u)){f=!1;try{p(l)}catch{h=null}r()}}return a.addEventListener?.("webglcontextlost",x),a.addEventListener?.("webglcontextrestored",b),{uniforms:o,setCast(v){d=Array.isArray(v)?v:[0,0]},updateAtlas(v){p(v)},consider(v){c||u||f||Math.abs(v.position.y)>260&&v.matrixWorld.elements[9]>.7||(c=!0,a.dataset.groundDetail="loading",g())},dispose(){u=!0,a.removeEventListener?.("webglcontextlost",x),a.removeEventListener?.("webglcontextrestored",b),l=null,m()}}}const Is=`
 uniform highp sampler2DArray scanDetail;
 uniform sampler2D scanWeightA, scanWeightB;
 uniform vec3 scanLight;
 uniform float scanReady, scanWeightsReady;

 // 정삼각형 격자 무게중심 확률 패치 회전: 2m 타일 반복 줄무늬를 없애면서 미분(gx,gy)은 연속 유지
 void isoPatchCorner(vec2 vertex, vec2 p, vec2 dx, vec2 dy, float layer, float w, inout vec3 acc) {
  vec3 h = fract(vec3(vertex.xyx) * vec3(0.1031, 0.1030, 0.0973) + vec3(0.36, 0.62, 0.17 + layer * 0.19));
  h += dot(h, h.yzx + 33.33);
  h = fract((h.xxy + h.yzz) * h.zyx);
  vec2 axis = h.xy * 2.0 - 1.0;
  axis = dot(axis, axis) < 0.0001 ? vec2(1.0, 0.0) : normalize(axis);
  mat2 rot = mat2(axis, vec2(-axis.y, axis.x));
  mat2 frame = rot * (h.z < 0.28 ? 0.67 : 1.0);
  vec3 s = textureGrad(scanDetail, vec3(frame * p + h.yz, layer), frame * dx, frame * dy).rgb;
  acc += w * vec3(s.x - 0.5, (s.yz - 0.5) * 2.0 * rot);
 }

 vec3 sampleIsoLayer(vec2 en, float scale, float layer) {
  vec2 p = en / scale;
  vec2 dx = dFdx(p), dy = dFdy(p);
  // 눈높이(1.8m) 비스듬한 시선에서 저사양 모바일/이방성 미지원 GPU 가 과도하게 높은 밉 단계로 뭉개는 현상 방지
  float lx = length(dx), ly = length(dy);
  float cap = min(lx, ly) * 2.4 + 0.00015;
  if (lx > cap) dx *= cap / lx;
  if (ly > cap) dy *= cap / ly;
  vec2 grid = vec2(p.x - p.y * 0.57735027, p.y * 1.15470054) * 0.88;
  vec2 cell = floor(grid), f = fract(grid);
  float side = step(1.0, f.x + f.y);
  vec2 edge = mix(f, 1.0 - f, side);
  vec3 bw = vec3(max(0.0, 1.0 - edge.x - edge.y), edge);
  bw *= bw;
  bw /= dot(bw, vec3(1.0));
  vec3 acc = vec3(0.0);
  isoPatchCorner(cell + vec2(side), p, dx, dy, layer, bw.x, acc);
  isoPatchCorner(cell + vec2(1.0 - side, side), p, dx, dy, layer, bw.y, acc);
  isoPatchCorner(cell + vec2(side, 1.0 - side), p, dx, dy, layer, bw.z, acc);
  float gain = min(1.42, inversesqrt(dot(bw, bw)));
  float foot = max(length(dx), length(dy));
  float mipComp = 1.0 + 0.36 * smoothstep(0.0025, 0.018, foot) * (1.0 - smoothstep(0.06, 0.14, foot));
  return acc * (gain * mipComp);
 }

 // 논(5)·밭 이랑(6): 배각 텐서의 반각 한 방향으로만 맞춘다.
 // 방향이 약한 곳은 등방 패치로 돌아가 줄무늬를 만들지 않는다.
 vec3 sampleAlignedLayer(vec2 en, float scale, float layer, vec2 dir2) {
  float coh = length(dir2);
  float alignW = smoothstep(0.18, 0.48, coh);
  if (alignW <= 0.01) return sampleIsoLayer(en, scale, layer);
  vec2 p = en / scale;
  vec2 dx = dFdx(p), dy = dFdy(p);
  float lx = length(dx), ly = length(dy);
  float cap = min(lx, ly) * 2.4 + 0.00015;
  if (lx > cap) dx *= cap / lx;
  if (ly > cap) dy *= cap / ly;
  // [2026-12-21 주변환경 1차] B2-① 배각(dir2)의 반각 한 방향만. rotA·rotB 두 장을 겹치지 않는다. 탭 2→1.
  float theta = 0.5 * atan(dir2.y, dir2.x);
  float ct = cos(theta), st = sin(theta);
  mat2 rot = mat2(ct, st, -st, ct);
  vec3 sA = textureGrad(scanDetail, vec3(rot * p + vec2(0.13, 0.29) * layer, layer), rot * dx, rot * dy).rgb;
  vec3 aligned = vec3(sA.x - 0.5, (sA.yz - 0.5) * 2.0 * rot);
  float foot = max(length(dx), length(dy));
  float mipComp = 1.0 + 0.34 * smoothstep(0.0025, 0.020, foot) * (1.0 - smoothstep(0.07, 0.16, foot));
  aligned *= mipComp;
  return alignW >= 0.99 ? aligned : mix(sampleIsoLayer(en, scale, layer), aligned, alignW);
 }

 // 밝은 콘크리트 하이라이트 클리핑과 어두운 아스팔트 암부 뭉개짐을 동시에 막고 색채(R:G:B 비율)를 보존
 vec3 applyLuminanceGrain(vec3 baseRgb, float grain) {
  const vec3 lumaW = vec3(0.2126, 0.7152, 0.0722);
  float y = dot(baseRgb, lumaW);
  float g = clamp(grain, 0.70, 1.36);
  float lo = y * g;
  float hi = 1.0 - (1.0 - y) / max(0.5, g);
  float yOut = clamp(mix(lo, hi, clamp(y, 0.0, 1.0)), 0.0, 1.0);
  float ratio = y > 0.004 ? yOut / y : g;
  float maxCh = max(baseRgb.r, max(baseRgb.g, baseRgb.b));
  if (maxCh * ratio > 1.0) ratio = 1.0 / maxCh;
  return baseRgb * ratio;
 }

 float groundFinish(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint, out vec3 tint, bool parcelRows) {
  vec4 wA = vec4(0.0);
  vec4 wB = vec4(0.0, 0.0, 0.5, 0.5);
  if (scanWeightsReady > 0.5) {
   wA = texture2D(scanWeightA, uvN);
   wB = texture2D(scanWeightB, uvN);
  } else {
   // 가중치 맵 미준비 폴백 시에도 하드 분기 대신 연속 smoothstep 가중치 사용
   float Y = dot(photoSrgb, vec3(0.2126, 0.7152, 0.0722));
   float veg = (2.0 * photoSrgb.g - photoSrgb.r - photoSrgb.b) / (photoSrgb.r + photoSrgb.g + photoSrgb.b + 0.06);
   float warm = smoothstep(0.03, 0.12, photoSrgb.r - photoSrgb.b);
   float w4 = smoothstep(0.025, 0.10, veg);
   float w2 = warm * (1.0 - w4);
   float rest = max(0.0, 1.0 - w4 - w2);
   float w1 = rest * smoothstep(0.46, 0.60, Y);
   float w3 = rest * (1.0 - smoothstep(0.46, 0.60, Y)) * smoothstep(0.32, 0.44, Y);
   wA = vec4(w1, w2, w3, w4);
  }

  float w1 = wA.x, w2 = wA.y, w3 = wA.z, w4 = wA.w;
  float w5 = wB.x, w6 = wB.y;
  float w0 = max(0.0, 1.0 - (w1 + w2 + w3 + w4 + w5 + w6));
  vec2 dir2 = (wB.zw - 0.5) * 2.0;

  // 지도 농경지(landHint.y = field)·녹지(landHint.x = grass/wood) 힌트는 포장면(콘크리트·아스팔트)이 아닐 때만 부드럽게 보강
  float nonPaved = 1.0 - clamp(w0 + w1, 0.0, 1.0);
  float fieldBoost = landHint.y * nonPaved * 0.35;
  if (fieldBoost > 0.005) {
   float stripe = smoothstep(0.08, 0.35, w6);
   w6 += fieldBoost * stripe;
   w5 += fieldBoost * (1.0 - stripe);
  }
  float grassBoost = landHint.x * nonPaved * 0.25;
  w4 += grassBoost;
  float normSum = w0 + w1 + w2 + w3 + w4 + w5 + w6;
  float invSum = 1.0 / max(0.001, normSum);
  w0 *= invSum; w1 *= invSum; w2 *= invSum; w3 *= invSum; w4 *= invSum; w5 *= invSum; w6 *= invSum;

  // A metre-wide filter can bleed grass back into the yard after its
  // aerial colour was corrected. Retain mapped cover and green peaks.
  float peakRatio = (photoSrgb.g - max(photoSrgb.r,photoSrgb.b)) / max(.20,photoSrgb.g);
  float spill = w4 * (1. - max(max(landHint.x,landHint.y),smoothstep(.028,.085,peakRatio)));
  float lightSurface = smoothstep(.40,.60,dot(photoSrgb,vec3(.2126,.7152,.0722)));
  w4 -= spill;
  w0 += spill * (1. - lightSurface);
  w1 += spill * lightSurface;

  // 상대 반사색만 보정한다. 포장은 중립, 흙·자갈은 따뜻하게.
  // [2026-12-21 주변환경 1차·총괄 검수] 청록은 앞 단계(roadCast)에서 이미 뺐으므로 녹색 피크 판정은 그대로 둔다 — 지도 농지로만 좁히면 실제 잔디밭 초록까지 꺼진다(site-ground-detail-7 시험).
  float greenPeak = smoothstep(0.012, 0.065, photoSrgb.g - max(photoSrgb.r, photoSrgb.b));
  float plants = max(greenPeak, max(landHint.x, landHint.y));
  tint = vec3(1.) + w2 * vec3(.16,-.03,-.20) + w3 * vec3(.03,0.,-.04)
       + plants * (w4 * vec3(-.13,.08,-.28) + (w5+w6) * vec3(.02,.05,-.26));
  // Only boost confirmed soil layers with a warm red-brown source. Do not turn dry fields green.
  float ochre=smoothstep(.035,.115,photoSrgb.r-photoSrgb.g)*smoothstep(.02,.095,photoSrgb.g-photoSrgb.b)
    *clamp(w2+landHint.y*(w5+w6),0.,1.);
  tint=mix(tint,vec3(1.29,.96,.67),ochre);
  tint /= dot(tint,vec3(.2126,.7152,.0722));

  // The cover shader already supplies one row axis per agricultural
  // parcel. Retain crop colours but use soil microrelief underneath:
  // a second directional atlas creates crossed rows at walking height.
  if(parcelRows){
    w2 += w5 + w6;
    w5 = 0.0;
    w6 = 0.0;
  }
  // 0.015 이하 미세 가중치 레이어는 건너뛰어 모바일 GPU 텍스처 탭 수를 1~3회로 유지
  vec3 detailAcc = vec3(0.0);
  float activeW = 0.0;
  if (w0 > 0.015) { detailAcc += w0 * 0.94 * sampleIsoLayer(en, 2.3, 0.0); activeW += w0; }
  if (w1 > 0.015) { detailAcc += w1 * 0.88 * sampleIsoLayer(en, 2.4, 1.0); activeW += w1; }
  if (w2 > 0.015) { detailAcc += w2 * 1.02 * sampleIsoLayer(en, 2.2, 2.0); activeW += w2; }
  if (w3 > 0.015) { detailAcc += w3 * 1.08 * sampleIsoLayer(en, 2.8, 3.0); activeW += w3; }
  if (w4 > 0.015) { detailAcc += w4 * 1.00 * sampleIsoLayer(en, 2.0, 4.0); activeW += w4; }
  if (w5 > 0.015) { detailAcc += w5 * 0.96 * sampleAlignedLayer(en, 2.4, 5.0, dir2); activeW += w5; }
  if (w6 > 0.015) { detailAcc += w6 * 1.12 * sampleAlignedLayer(en, 3.0, 6.0, dir2); activeW += w6; }
  if (activeW > 0.001) detailAcc /= activeW;

  // 여러 재질이 50:50 섞이는 경계에서도 분산 감쇠(√(Σw²))로 결이 흐려지지 않게 대비 보정
  float w2Sum = w0*w0 + w1*w1 + w2*w2 + w3*w3 + w4*w4 + w5*w5 + w6*w6;
  detailAcc *= min(1.32, inversesqrt(max(0.25, w2Sum)));

  vec2 slope = detailAcc.yz * 0.62;
  vec2 horiz = mat2(blendGrid.x, blendGrid.y, blendGrid.y, -blendGrid.x) * slope;
  vec3 n = normalize(vec3(horiz.x, sqrt(max(0.12, 1.0 - dot(slope, slope))), horiz.y));
  float photoY = dot(photoSrgb, vec3(0.2126, 0.7152, 0.0722));
  // 짙은 건물·수목 그림자 속에서는 직사광 미세 음영을 줄이고 차폐 결(detailAcc.x) 위주로 표현
  float sunVis = smoothstep(0.08, 0.28, photoY);
  float deltaShade = (dot(n, scanLight) - scanLight.y) * sunVis;
  return 1.0 + (detailAcc.x * 1.05 + deltaShade * 0.52)*(1.+.24*ochre);
 }

 float computeGroundGrain(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint) {
  vec3 tint;
  return groundFinish(en,uvN,photoSrgb,landHint,tint,false);
 }
 vec3 applyRoadGrain(vec2 en, vec3 baseRgb) {
  vec3 d = sampleIsoLayer(en, 2.3, 0.0);
  vec2 slope = d.yz * 0.55;
  vec2 horiz = mat2(blendGrid.x, blendGrid.y, blendGrid.y, -blendGrid.x) * slope;
  vec3 n = normalize(vec3(horiz.x, sqrt(max(0.12, 1.0 - dot(slope, slope))), horiz.y));
  float grain = 1.0 + d.x * 0.78 + (dot(n, scanLight) - scanLight.y) * 0.36;
  float keepPaint = smoothstep(0.51, 0.77, max(baseRgb.g, baseRgb.r));
  return mix(applyLuminanceGrain(baseRgb, grain), baseRgb, keepPaint);
 }
`;async function Df(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([Ji(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:l}=new r().parse(i);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new Ln(a,s,f,ai,l);return o.colorSpace=Mr,o.wrapS=fo,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=En,o.magFilter=nn,o.needsUpdate=!0,new uo({side:fi,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new it},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
      varying vec3 viewRay;
      void main(){
        viewRay=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D skyHDR;
      uniform vec3 horizon;
      uniform float yaw,targetAlt,sourceAlt;
      varying vec3 viewRay;
      void main(){
        vec3 ray=normalize(viewRay);
        float alt=asin(clamp(ray.y,0.,1.));
        float v=alt<targetAlt ? alt*sourceAlt/targetAlt :
          sourceAlt+(alt-targetAlt)*(1.57079633-sourceAlt)/(1.57079633-targetAlt);
        vec2 st=vec2(atan(ray.z,ray.x)*.15915494309+yaw,.5+v*.31830988618);
        gl_FragColor=vec4(texture2D(skyHDR,st).rgb,1.);
        #include <tonemapping_fragment>
        gl_FragColor.rgb=mix(horizon,gl_FragColor.rgb,smoothstep(0.,.07,ray.y));
        #include <colorspace_fragment>
      }`})}function Bs(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Lf({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,s=null,f=null,l=null,o=null,c,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function p(){if(!l){const x=o=new AbortController;c=setTimeout(()=>x.abort(),12e3),l=Df(x.signal).then(b=>b&&(u||x.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(c))}return l}async function g(x,b=x){const v=s?.uniforms??n?.material?.uniforms,y=v?.night?.value||(v?.cover?.value??0)>.5;if(u||y||!n||i?.dataset?.aerial!=="active"||!Bs(x,b))return h(),!1;const w=++a,A=n.material,k=f||await p();if(!k||u||w!==a||i.dataset.aerial!=="active"||n.material!==A||!Bs(x,b))return!1;A!==k&&(s=A);const M=k.uniforms;return M.horizon.value.copy(s.uniforms?.horizon?.value??new it(12374749)),M.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),M.targetAlt.value=x.alt*Math.PI/180,n.material=k,r?.(),!0}function m(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(c),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=l=o=null)}return{show:g,pause:h,dispose:m}}const Rs=[60,80],Lo=`smoothstep(${Rs[0]}.,${Rs[1]}.,length(blendView))`,ya=new WeakMap;function Ti(e){return ya.has(e)||ya.set(e,{value:0}),ya.get(e)}function Ds(e,t=0){Ti(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Ef(e,t,r,n,i){const a=new Map;function s(l){const o=t?.__neoTexCache?.near,c=l?.material;if(!o||c?.map!==o||!c.isMeshBasicMaterial||!c.transparent||!l.userData.siteBackdrop||a.has(l))return;const u=c.clone(),h=l.geometry.parameters,d=l.position,p=({position:g})=>new Ct((g.x-d.x)/h.width,(g.z-d.z)/h.height,Math.max(g.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(g,m){c.onBeforeCompile.call(this,g,m),g.uniforms.yardAerialRadius=Ti(e),g.vertexShader=`varying vec3 blendView;
`+g.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(g.uniforms.yardKey={value:p(i[0])},g.uniforms.yardFill={value:p(i[1])},g.uniforms.yardRatio={value:new un(1,h.height/h.width)}),g.fragmentShader=g.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform float yardAerialRadius;
        varying vec3 blendView;
        ${n?`
          uniform vec3 yardKey,yardFill;
          uniform vec2 yardRatio;
          float yardLight(vec2 p,vec3 lamp){
            vec2 delta=(p-lamp.xy)*yardRatio;
            float spread=max(.007,lamp.z*lamp.z*1.8);
            float attenuation=spread/(spread+dot(delta,delta));
            return attenuation*sqrt(attenuation);
          }`:""}
      `).replace("#include <opaque_fragment>",`
        vec2 yardUV=(vMapUv-.5)*vec2(1.,-1.);
        float border=1.-smoothstep(.25,.485,length(yardUV));
        diffuseColor.a*=border;
        if(yardAerialRadius>0.){
          // This is generic asphalt wear, not a surveyed yard boundary.
          float eyeFar=${Lo};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=u,a.set(l,()=>{l.material===u&&(l.material=c),u.dispose()})}for(const l of e.children)s(l);const f=l=>s(l.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const l of a.values())l();a.clear()}}const Wa=Math.PI/180,_f=2*Math.PI*6378137,Nf=Math.atan(Math.sinh(Math.PI))/Wa,Tf=19,Vf=(e,t)=>(e%t+t)%t,vn=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Wf(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function Hf(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function Vi(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Of(e,t){return Vi(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Wi(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function Ls(e,t,r,n,i){const{x:a,y:s,n:f,step:l}=Wf(e,t),o=n/l,c=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(f,Math.ceil(s+o)),p=u-c,g=d-h;if(p<1||g<1||p>f||p*g>i)return null;const m=(v,y)=>Hf(e,(v-a)*l,(s-y)*l),x=[];for(let v=h;v<d;v++)for(let y=c;y<u;y++){const w={z:t,x:Vf(y,f),y:v},A=[m(y,v),m(y+1,v),m(y+1,v+1),m(y,v+1)];x.push(Wi({tile:w,col:y-c,row:v-h,inner:r,outer:n,corners:A},w,[0,0,1]))}const b={z:t,columns:p,rows:g,metresPerTile:l,west:(c-a)*l,north:(s-h)*l,corners:[m(c,h),m(u,h),m(u,d),m(c,d)]};return{cells:x,bounds:b}}function Gf(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=e||{},{longitude:l,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![l,o,n,i,a,...r].every(Number.isFinite)||Math.abs(l)>180||Math.abs(o)>Nf||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return vn("invalid");const c=o*Wa,u=n%360*Wa,h=_f*Math.cos(c),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return vn("extent");const p=Ls(d,Tf,0,i,f);if(!p)return vn("budget");const g=p.cells;for(let m=s;m>=16;m--){const x=Ls(d,m,i,a,f-g.length);if(!x)continue;const b=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:a,farZoom:m,near:g,far:b,nearGrid:p.bounds,farGrid:x.bounds,tiles:[...g,...b].map(v=>v.tile)}}return vn("budget")}function qf(e,t){if(e?.mode!=="aerial")return vn(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return vn("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],f=r[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return vn("missing");if(!Vi(s.tile,f.tile))return vn("mismatch");const l=Of(s.tile,f.source);if(!l)return vn("mismatch");i.push(Wi(s,f.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function Xf(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Yf({z:e,x:t,y:r}){const n=Xf(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const gn=({z:e,x:t,y:r})=>[e,r,t].join("/"),bo=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function oa(e){try{e?.close()}catch{return!1}}async function Kf(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await r(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(oa(f),null):f}function $f(e,t,r){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){oa(o);return}a=!0,clearTimeout(l),r.delete(f),n(o)}function f(){s(null),i.abort()}const l=setTimeout(f,t.timeoutMs);r.add(f),Kf(e,t.fetchImpl,t.decode,i.signal).then(s,()=>s(null))})}function Zf(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:r.image},release(){s||(s=!0,--r.users===0&&(oa(r.image),r.image=null))}}}function Jf({urlFor:e,fetchImpl:t,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:r,timeoutMs:n},s=new Set;let f=0;function l(){for(;f<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((p,g)=>{function m(){s.delete(x),p(null)}function x(){d.delete(m),f++,h().then(p,g).finally(()=>{f--,l()})}s.add(x),d.add(m),l()})}async function c(h,{signal:d,requireComplete:p=!1}={}){const g=Array.from(h,Yf),m=new Set;let x=!1;const b=new Map,v=new Map,y=()=>{for(const S of m)S();m.clear()};function w(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function A(S,z){if(!e||!t||d?.aborted)return null;let C;try{C=e({...S,path:gn(S)})}catch{return null}if(!C)return null;for(let F=0;F<z&&!x&&!d?.aborted;F++){const P=await $f(C,a,m);if(P)return{image:P,users:0}}return null}async function k(S){const z=bo(S),C=gn(z);return b.has(C)||b.set(C,o(()=>A(z,1),m).then(F=>(v.set(C,F),F))),b.get(C)}async function M(S,z,C=!1){const F=[];for(const I of S){const E=gn(I);v.has(E)||(v.set(E,null),F.push(I))}let P=0;async function L(){for(;P<F.length&&!x&&!d?.aborted;){const I=F[P++],E=await o(()=>A(I,z),m);v.set(gn(I),E),C&&!E&&!x&&!d?.aborted&&(!I.z||!await k(I))&&(x=!0,y())}}await Promise.all(Array.from({length:Math.min(i,F.length)},L)),w()}w(),d?.addEventListener("abort",y,{once:!0});try{const S=new Set(g.map(gn)),z=p&&!g.some(P=>P.z>0&&S.has(gn(bo(P))));if(await M(g,3,z),x)return{tiles:g.map(()=>null),release(){}};const C=g.filter(P=>P.z>0&&!v.get(gn(P)));C.length&&await M(C.map(bo),1),w();const F=g.map(P=>{const L=v.get(gn(P))||!P.z?P:bo(P),I=v.get(gn(L));return I?Zf(P,L,I):null});return{tiles:F,release(){for(const P of F)P?.release()}}}finally{d?.removeEventListener("abort",y);for(const S of v.values())S&&!S.users&&oa(S.image);v.clear()}}async function u(h,d){return(await c([h],d)).tiles[0]}return{loadTile:u,loadTiles:c}}const Qf=Jf({urlFor:({path:e})=>pr({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Wn=256;function yo(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function eu(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function tu(e,t,r,n=.35){const i=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let f=1;f<r-1;f++)for(let l=1;l<t-1;l++){const o=f*a+l*4;for(let c=0;c<3;c++){const u=o+c;e[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Es(e,t,r,n,[i,a],s,f=!1){const l=document.createElement("canvas");l.width=e.columns*Wn,l.height=e.rows*Wn;try{const o=l.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:p,row:g}=t[d],{bitmap:m,sx:x,sy:b,sw:v,sh:y}=r[n+d];o.drawImage(m,x,b,v,y,p*Wn,g*Wn,Wn,Wn)}if(f){const d=o.getImageData(0,0,l.width,l.height);tu(d.data,l.width,l.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const c=new Jo(l);s.push(c),c.colorSpace=ea,c.flipY=!1;const u=e.west+i,h=e.north+a;return{texture:c,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw l.width=l.height=0,o}}async function nu({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if(yo(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Gf({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:f}=eu(n);let l,o=!1;try{l=await Qf.loadTiles(i.tiles,{signal:n,requireComplete:!0}),yo(n);const c=qf(i,l);if(c.mode!=="aerial")return null;const u=Es(c.nearGrid,c.near,l.tiles,0,a,s,!0),h=Es(c.farGrid,c.far,l.tiles,c.near.length,a,s);return yo(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(c){if(yo(n),c?.name==="AbortError")throw c;return null}finally{l?.release(),o||f()}}const _s=3;function ou({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-_s,outer:e+_s,x:t/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function au(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function su(e,{near:t,far:r}){const n=i=>new Cn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new un(e.x,e.z)},blendGrid:{value:new Cn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new un(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function wo(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function iu(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v18:"+t+a+i,n.onBeforeCompile=function(s,f){if(e.onBeforeCompile.call(this,s,f),(t==="cover"||t==="parking")&&!s.fragmentShader.includes("주변환경 1차")&&s.fragmentShader.includes("#include <color_fragment>")&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
// [2026-12-21 주변환경 1차] A1-①
diffuseColor.rgb*=${Bi};`)),i&&Object.assign(s.uniforms,{yardBlobMap:{value:null},yardBlobBounds:{value:new Cn(0,0,0,0)},yardBlobReady:{value:0}}),Object.assign(s.uniforms,r),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+wo(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?Is:""}
   `+wo(s.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Lo};
    float fade=min(siteFar,eyeFar);
    ${a?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+wo(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Lo});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Is:""}
   ${i?Cl:`uniform vec2 roadCast;
`}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
   // 줌19 한 칸(약 0.24m)이 화면에서 여러 칸으로 늘어날 때 GPU 기본(직선 보간)은 네모·번짐이 난다.
   // 그때만 캐트멀-롬 곡선 보간(9칸을 4번 읽기 + 5번)으로 경계를 살린다. 줄어 보일 땐 원래 밉맵.
   vec4 blendSharp(sampler2D map,vec2 uv){
    vec2 size=vec2(textureSize(map,0));
    vec2 texel=uv*size;
    float spread=max(length(dFdx(texel)),length(dFdy(texel)));
    vec4 plain=texture2D(map,uv);
    if(spread>=1.)return plain;
    vec2 p=floor(texel-.5)+.5,f=texel-p;
    vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
    vec2 w12=w1+w2,o12=w2/w12;
    vec2 t0=(p-1.)/size,t3=(p+2.)/size,t12=(p+o12)/size;
    vec4 c=(textureLod(map,vec2(t0.x,t0.y),0.)*w0.x+textureLod(map,vec2(t12.x,t0.y),0.)*w12.x+textureLod(map,vec2(t3.x,t0.y),0.)*w3.x)*w0.y
      +(textureLod(map,vec2(t0.x,t12.y),0.)*w0.x+textureLod(map,vec2(t12.x,t12.y),0.)*w12.x+textureLod(map,vec2(t3.x,t12.y),0.)*w3.x)*w12.y
      +(textureLod(map,vec2(t0.x,t3.y),0.)*w0.x+textureLod(map,vec2(t12.x,t3.y),0.)*w12.x+textureLod(map,vec2(t3.x,t3.y),0.)*w3.x)*w3.y;
    return mix(clamp(c,0.,1.),plain,smoothstep(.6,1.,spread));
   }
  `+wo(s.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Lo};
     // 항공사진은 가까운 곳에서도 그대로 보인다(사장님 2026-12-17 「푸르딩딩하게 뭉개진거」).
     // 예전엔 카메라 60~80m 안에서 사진을 끄고 7m 크기로 흐린 색(밉 4.6)만 써서 큰 네모 모자이크가 났다.
     // 사진을 끄는 곳은 우리 건물 바닥 둘레 2.5m 뿐이다. 지도 녹지·주차장 면(cover)도 같다.
     float siteFar=${t==="ground"||t==="cover"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
     float photoWeight=siteFar;
     vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
     vec2 uvN=(enBlend-blendNearBounds.xy)*blendNearBounds.zw;
     vec2 uvF=(enBlend-blendFarBounds.xy)*blendFarBounds.zw;
     float fBlend=photoWeight*smoothstep(0.,5.,blendMargin(uvF,blendFarBounds));
     float detailBlend=smoothstep(0.,8.,blendMargin(uvN,blendNearBounds));
     vec4 sampleBlend=detailBlend>=1.?blendSharp(blendNear,uvN):
       mix(texture2D(blendFar,uvF),blendSharp(blendNear,uvN),detailBlend);
     // On a steep face the top-down image is too foreshortened at eye
     // level. Retain the terrain finish when viewing that slope edge-on.
     ${t==="ground"&&s.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      // A gentle rise already fills a large angle when the observer is
      // on the ground. Blend back to the terrain shader on such slopes.
      float steep=1.-smoothstep(.965,.9995,normalize(vSlope).y);
      fBlend*=1.-steep*(1.-smoothstep(.12,.4,rise));
     `:""}
     ${t==="ground"&&s.fragmentShader.includes("float mappedSand=0.;")?`
      // Keep the aerial footprint but restore fine sand relief at walking height.
      float sandDetail=mappedSand*(1.-smoothstep(18.,70.,length(blendView)));
      fBlend*=1.-.57*sandDetail;
     `:""}
     vec3 photoSrgb=linearToOutputTexel(sampleBlend).rgb;
     // [2026-12-21 주변환경 1차] B1-② 청록 중화는 40~65m에서 0이 되지 않는다. 원경은 약 0.34까지 남긴다.
     vec3 photoRaw=photoSrgb;
     float farKeep=mix(1.,.34,smoothstep(48.,640.,length(blendView)));
     photoSrgb.g=clamp(photoSrgb.g-roadCast.x*farKeep,0.,1.);
     photoSrgb.b=clamp(photoSrgb.b-(roadCast.x-roadCast.y)*farKeep,0.,1.);
     ${i?`
     float paintHint;
     float yardGround=detailBlend;
     ${s.fragmentShader.includes("vCover,vSlope")?"yardGround*=1.-smoothstep(.08,.42,max(vCover.r,max(vCover.g,vCover.b)));":""}
     // [2026-12-22 주변환경 5a-4] 저해상도 덩어리 지도를 선형 보간으로 읽어 매끄럽게 누르고 횡단보도·정지선·주차선은 수정 전 밝기를 그대로 유지한다.
     float blobMapVal=0.,blobWeight=0.,paintLift=0.;
     vec3 paveSrgb=photoSrgb;
     vec2 castFull=vec2(roadCast.x,roadCast.x-roadCast.y);
     vec2 castShift=castFull*farKeep;
     yardApplyBlob(enBlend,photoSrgb,castFull*(1.-farKeep),blendView,yardGround,blobMapVal,blobWeight,paveSrgb);
     // 맞추기는 보정 전 색(눌린 흰 얼룩 자리도 주변 포장 색과 같은 청록 중화를 받도록 rawForHint 에 반영).
     vec3 rawForHint=blobWeight>.001?mix(photoRaw,vec3(paveSrgb.r,clamp(paveSrgb.g+castShift.x,0.,1.),clamp(paveSrgb.b+castShift.y,0.,1.)),blobWeight):photoRaw;
     float yardMix=pavementHint(enBlend,rawForHint,blendView,paintHint)*yardGround;
     paintHint*=1.-smoothstep(.06,.32,blobMapVal);
     // Use the local average of the same aerial image. Do not infer a
     // crosswalk from white pixels or draw new markings on the parcel.
     if(paintHint*yardGround>.001){
      vec3 coarse=linearToOutputTexel(textureLod(blendNear,uvN,2.)).rgb;
      float edge=dot(photoRaw-coarse,vec3(.2126,.7152,.0722));
      paintLift=smoothstep(.025,.19,edge)*.456*paintHint*yardGround;
      photoSrgb=mix(photoSrgb,max(photoSrgb,vec3(.96)),paintLift);
     }
     if(blobWeight>.001){
      photoSrgb=mix(photoSrgb,paveSrgb,blobWeight);
     }
     float pavementY=dot(photoSrgb,vec3(.2126,.7152,.0722));
     photoSrgb=mix(photoSrgb,vec3(pavementY),yardMix*.96);
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,photoSrgb,fBlend);
     ${t==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?`
     // Keep measured photo colours. Restore row relief lost in oblique mip levels.
     // [2026-12-21 주변환경 1차] B2-① 항공사진이 보이면(fBlend>=0.55) 인조 이랑을 끈다. 한 방향만 남긴다.
     if(enKind.z>1.5 && fBlend<0.55){
       float freq=enKind.z>3.5?1.571:(enKind.z>2.5?7.:3.2);
       float wave=cropPhase*freq;
       float fade=(1.-smoothstep(.65,2.9,fwidth(wave)))*(1.-smoothstep(28.,85.,length(blendView)));
       float depth=enKind.z>3.5?.14:(enKind.z>2.5?.045:.11);
       gl_FragColor.rgb*=1.+fBlend*fade*depth*cos(wave);
     }
     `:""}
     ${a?`
     // 건물 주변 150m 안에서만 7종 실사 디테일 밝기 결을 얹고, 150m 밖 원경은 지금 그대로 둔다(사장님 2026-12-18 1번 안).
     float radial150=1.-smoothstep(136.,150.,length(enBlend-blendGrid.zw));
     float viewFade=1.-smoothstep(165.,245.,length(blendView));
     float nearWeight=fBlend*detailBlend*radial150*viewFade;
     if(scanReady>.5 && nearWeight>.004){

      vec2 landHint=${t==="ground"&&s.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":t==="cover"&&s.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      vec3 tint;
      float grain=groundFinish(enBlend,uvN,photoSrgb,landHint,tint,
        ${t==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?"enKind.z>1.5":"false"});
      // [2026-12-21 주변환경 1차] B1-② 재질 당김도 40~65m에서 끊지 않는다. 청록 빼기는 위의 farKeep.
      float eyeLevel=1.-smoothstep(4.,12.,abs(dot(blendView,viewMatrix[1].xyz)));
      float closeMix=eyeLevel*farKeep;
      float y=dot(photoSrgb,vec3(.2126,.7152,.0722));
      float teal=smoothstep(.01,.08,min(photoSrgb.g,photoSrgb.b)-photoSrgb.r);
      // [2026-12-21 주변환경 1차] B1-② 지도 수면은 별도 메쉬. 이 바닥에서 파랑을 보호하지 않는다.
      float strength=mix(.30,.86,teal)*(1.-smoothstep(.68,.88,y));
      // [2026-12-22 주변환경 5a] 눌린 흰 얼룩 자리는 가중치 맵의 옛 흰색 분류가 흙·자갈 포장 톤을 회색으로 탈색하지 않게 하고 바닥 골재 결은 그대로 살린다.
      float amount=nearWeight*closeMix*strength*scanWeightsReady${i?"*(1.-blobWeight)":""};
      // 답의 청회색 수면은 건조한 고랑과 녹색 보정을 억제한다. 물을 새로 만들지 않는다.
      ${t==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?`
      if(enKind.z>2.5&&enKind.z<3.5){
        float flood=smoothstep(.035,.115,photoSrgb.b-photoSrgb.r)
          *(1.-smoothstep(.04,.12,abs(photoSrgb.g-photoSrgb.b)))*smoothstep(.17,.36,y);
        grain=mix(grain,1.,flood*.88);
        amount*=1.-flood;
      }`:""}
      gl_FragColor.rgb+=amount*(y*tint-photoSrgb);
      ${i?"grain=mix(grain,1.,.72*paintLift);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function ru({ground:e,group:t,options:r,atlas:n,detail:i,verify:a}){const s=ou(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=au(n,s),l=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Ct(.49,.72,.49)}}:null,o={...su(s,f),...l,...i?.uniforms},c=[],u=Array.isArray(r.roadCast)?r.roadCast:Ka(f.near,r.yardRoads,r.offset||[0,0]);o.roadCast={value:new un(u[0]||0,u[1]||0)};let h=null;if(r.yards?.length){const x=r.yards.map(y=>new Cn(...y));for(;x.length<8;)x.push(x[0]);o.hallBoxes={value:x};const b=jl(r.yardEdges,r.offset||[0,0]),v=b.map(y=>new Cn(...y));for(;v.length<8;)v.push(new Cn(1e4,1e4,0,0));o.yardEdges={value:v},h=zl(f.near,{hallBoxes:r.yards.slice(0,8),yardEdges:b,roadCast:u}),o.yardBlobMap={value:h?.texture??null},o.yardBlobBounds={value:h?.boundsVector??new Cn(0,0,0,0)},o.yardBlobReady={value:h?1:0}}const d=e.onBeforeRender;let p=!1;function g(){if(!p){p=!0,h?.dispose(),h=null,e.onBeforeRender=d;for(const{mesh:x,material:b,mat:v}of c)x.material===v&&(x===e&&(b.map=v.map),x.material=b),v.dispose()}}function m(x,b){const{material:v}=x;if(Array.isArray(v)||x.isInstancedMesh)throw Error("unsupported surface");const y=iu(v,b,o);c.push({mesh:x,material:v,mat:y})}try{m(e,"ground"),t.traverse(x=>{if(!x.isMesh)return;const b=x.geometry.attributes;if(b.roadInfo)m(x,"road");else if(b.parking)m(x,"parking");else{if(b.edge)return;b.cover?m(x,"cover"):x.name==="지도 해변"?m(x,"beach"):x.userData.siteBackdrop&&x.material.isMeshBasicMaterial&&x.material.map?.isCanvasTexture&&x.material.transparent&&!x.material.depthWrite&&x.renderOrder===4&&x.position.y===.145&&m(x,"shadow")}});for(const x of c)x.mesh.material=x.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(x,b,v,...y){d?.call(this,x,b,v,...y),i.consider(v)}),{restore:g}}catch(x){throw g(),x}}let Ns="";function lu(e,t,r,n){return[n&&e?.getShaderInfoLog?.(n),r&&e?.getShaderInfoLog?.(r),t&&e?.getProgramInfoLog?.(t)].map(a=>(a||"").trim()).filter(Boolean).join(`
`)||"셰이더 컴파일 실패(오류 글 없음)"}function cu(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let c=0;;c++){const u=n.getError();if(u===n.NO_ERROR)break;if(c>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new ci(2,2),a=e.getRenderTarget(),s=e.debug,f=s.onShaderError,l=s.checkShaderErrors;let o=!0;try{return s.onShaderError=(c,u,h,d)=>{o=!1,Ns=lu(c,u,h,d)},s.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o||console.warn("[주변환경] 항공사진 셰이더 컴파일 실패 — 벡터 지도로 대신함:",Ns),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=l,s.onShaderError=f,i.dispose()}}function Mo(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function fu(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const So=new WeakMap;function uu(e,t,r){let n=So.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=nu({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:f},So.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||So.get(e)!==n||(So.delete(e),n.controller.abort())}}}function hu({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a},s,f){const l=n.domElement;let o,c,u,h,d,p=0;function g(M){!l?.dataset||l.dataset.aerial===M||(l.dataset.aerial=M,l.dispatchEvent(new Event("neo-aerial")))}function m(){d?.dispose(),d=null,o?.release(),o=null}let x;function b(M,S,z,C,F){try{M.nature=Af({...S,w:i,d:a,level:z.level,atlas:F,renderer:n,sun:C,layout:z}),M.nature&&e.add(M.nature.group)}catch{M.nature?.dispose(),M.nature=null}try{const P=ff({...S,nearPoles:M.nature?.poleEnds,w:i,d:a,level:z.level,atlas:F,renderer:n,sun:C});P&&(P.group.name="site-horizon-belt",e.add(P.group),M.horizon=P)}catch{M.horizon=null}}function v(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function y(M,S){v(),!(!M?.data||!S||M.regional||c)&&(x={},b(x,M,S,M.sun))}function w(){v(),++p,Ds(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),g("off")}function A(){w(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const M=o;o=null,M&&queueMicrotask(M.release)}function k(M,S,z){v();const{pin:C,offset:F=[0,0],bearing:P=180,data:L}=M;if(!S||!L||!C||M.regional||!ss(globalThis.location)){A(),y(M,S);return}if(u===M){y(M,S),g("fallback");return}u=null;const I=[C.latitude,C.longitude,...F].join("/"),E=++p;I!==o?.key&&(m(),o=uu(l,I,{pin:C,offset:F,bearing:P})),g("loading"),o.pending.then(T=>{if(E===p){try{if(!T||!ss(globalThis.location)){u=M,m(),y(M,S),g("fallback"),f();return}const _=n.capabilities.getMaxAnisotropy?.()||1;for(const Z of[T.near?.texture,T.far?.texture])Z&&Z.anisotropy!==_&&(Z.anisotropy=_,Z.needsUpdate=!0);const N={w:i,d:a,bearing:P,offset:F,radius:fu(L),yardEdges:L.walkFronts,yardRoads:L.roads,yards:xl(L.buildings,F)};N.roadCast=Ka(T.near,L.roads,F);const B=!M.day||M.day==="now"?Mo(P):M.sun;d?(d.setCast?.(N.roadCast),d.updateAtlas?.(T)):d=Rf(n,T,f,B?.dir?B:Mo(P),N.roadCast),B?.dir&&d.uniforms.scanLight.value.set(...B.dir).normalize(),c={layer:ru({ground:s,group:S.group,options:N,atlas:T,detail:d,verify:()=>cu(n,e,r)}),layout:S},b(c,M,S,B,T),S.setAerial(!0,T,N.roadCast),Ds(e,N.radius),(!M.day||M.day==="now")&&z(Mo(P)),g("active"),h??=Lf({skyScene:t,renderer:n,wake:f}),h.show(Mo(P),M).catch(()=>h?.pause())}catch{const _=!!c;A(),u=M,_&&z(M.sun),y(M,S),g("fallback")}f()}})}return{pause:w,show:k,showVector:y,dispose:A}}const co={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Ts={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function du(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const l=new zr(f);l.flipY=!1,l.colorSpace=ea,l.wrapS=fo,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const wa={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function pu(e){return()=>(e=e*16807%2147483647)/2147483647}function mu(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new Ln(t,128,128,li);return r.wrapS=r.wrapT=fo,r.generateMipmaps=!0,r.magFilter=nn,r.minFilter=En,r.needsUpdate=!0,r}const Hi=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function gu({profile:e,weather:t,night:r,season:n,mapped:i,grain:a,haze:s,horizon:f,lightDir:l,join:o}){return new uo({side:fi,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:r},cover:{value:e.clouds},lightDir:{value:l},sky:{value:r?new it(529970):new it(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===co.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Hi}
      varying vec2 st;
      varying vec3 direction;
      uniform vec3 sky,haze,horizon,lightDir;
      uniform float cover,photoWeight,join;
      uniform bool night,withPhoto,autumn,strip;
      uniform sampler2D photo;
      void main(){
        vec3 ray=normalize(direction);
        // Let photographed ground descend into the real yard. The same
        // angular width controls the pavement opacity in the foreground pass.
        float up=max(0.,ray.y+join);
        vec3 col=mix(haze,sky,1.-exp(-12.*up));
        vec2 p=ray.xz*3.4/(up+.16);
        float n=.74*field(p+.83*field(p*.52))+.26*field(p*3.7);
        float cloud=smoothstep(.56-cover*.41,.78-cover*.37,n);
        float edge=smoothstep(.0,.2,up);
        if(night){
          float star=texture2D(grain,ray.xy*2.+ray.zz).r;
          col+=.22*(1.-cover)*smoothstep(.987,1.,star)*edge;
        }
        float sun=distance(ray,lightDir);
        col+=vec3(1.,.91,.73)*(1.-cover)*(.22*exp(-sun*10.)+1.-smoothstep(.019,.022,sun));
        vec3 cloudColor=mix(haze*.5,night?haze*1.5:mix(vec3(1.),haze*1.2,cover),smoothstep(.2,.9,n));
        col=mix(col,cloudColor,edge*mix(cloud,1.,cover*.56)*(1.-cover*.38));
        if(strip){
          // 120 degrees horizontally per tile and 30 vertically. Use the actual
          // spherical coordinates and feather out before the photo's top edge.
          float altitude=asin(clamp(up,0.,1.))*(6./3.14159265);
          vec3 view=texture2D(photo,vec2(st.x*.75+.105,1.-altitude)).rgb;
          float bright=dot(view,vec3(.213,.715,.072));
          // The autumn photograph was made near sunset. Preserve the foliage
          // but match its bright sky to the sun/weather picked in the UI.
          if(autumn){
            float skyMask=smoothstep(.11,.29,view.g)*smoothstep(.055,.29,altitude);
            view=mix(view,mix(col,vec3(bright),.18),skyMask*.91);
          }
          float dim=smoothstep(.14,1.,cover);
          view=mix(view,mix(view,bright*vec3(.82,.9,1.),.57)*.38,dim);
          float clouds=smoothstep(.11,.47,altitude)*dim;
          float fade=(1.-smoothstep(.18,.61,altitude))*(1.-clouds*.95);
          col=mix(col,view,fade*mix(.95,.75,dim));
        }else if(withPhoto){
          // A crop of the existing photo above the highest ridge adds fine cirrus
          // even for maps. No extra panorama is decoded on a phone.
          vec3 upper=texture2D(photo,vec2(st.x,.708+.29*sqrt(up))).rgb;
          col=mix(col,upper,(night?0.:.36)*(1.-cover)*smoothstep(.0,.09,up));
          vec3 tex=texture2D(photo,st+vec2(0.,join*1.27324)).rgb;
          float tree=(1.-smoothstep(.045,.19,tex.b))*smoothstep(.0,.035,tex.g-tex.b);
          if(autumn)tex=mix(tex,tex.g*vec3(1.4,.70,.29),tree*.82);

          // Keep the photographed hills and blend the blue sky into a weather-dependent cloud deck.
          float blue=smoothstep(.025,.16,tex.b-tex.r);
          float mask=(1.-smoothstep(.095,.198,up))*(1.-blue*smoothstep(.06,.12,up));
          tex*=night?vec3(.047,.077,.14):mix(vec3(1.),vec3(.44,.51,.6),cover);
          col=mix(col,tex,mask*photoWeight*smoothstep(.0,join>0. ? .006 : .032,up));
        }
        float boundary=join>0. ? .015 : .034;
        gl_FragColor=vec4(mix(horizon,col,smoothstep(0.,boundary,up)),1.);
        #include <colorspace_fragment>
      }`})}function xu(e,t,r,n){const i=e.material,a=e.material=i.clone();return a.blending=kr,a.blendSrcAlpha=Ar,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){i.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=t,s.uniforms.siteGrain=r,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float siteJoin; uniform sampler2D siteGrain; uniform bool siteSnow;`).replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          // Background FOV is wider (50 vs 35 degrees), so a given angle
          // occupies about 0.68 times as many pixels on the sky pass.
          float slope=abs(cameraPosition.y)/max(vFogDepth,.01);
          float t=slope/max(.001,siteJoin);
          float coverage=smoothstep(.32,.81,t);
          float mist=(siteSnow?.87:.29)*(1.-smoothstep(.53,1.94,t));
          #ifdef USE_MAP
            // Large-scale variation survives where the asphalt texture's last
            // mip level has converged to a single averaged grey.
            float mottling=texture2D(siteGrain,vMapUv*.0013).r-.5;
            float shoulder=texture2D(siteGrain,vMapUv*.00037).r-.5;
            gl_FragColor.rgb*=1.+(.065*mottling+.087*shoulder)*(1.-smoothstep(1.5,4.5,t));
          #endif
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,mist);
          gl_FragColor.a=coverage;
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function vu({w:e,d:t,h:r,size:n,weather:i,night:a,grain:s,haze:f,time:l}){const o=new Rt(new $n(n*14,n*14),new uo({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:l,height:{value:r},size:{value:n},halfSize:{value:new un(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Hi}
      uniform float size,time,height;
      uniform bool night,snow,rain;
      uniform vec2 halfSize;
      uniform vec3 haze;
      varying vec2 pos;
      void main(){
        vec2 edge=abs(pos)-halfSize;
        if(max(edge.x,edge.y)<.0) discard;
        vec2 v=cameraPosition.xz-halfSize-pos;
        float fresnel=1.-normalize(vec3(v,cameraPosition.y)).z;
        float margin=length(max(edge,vec2(0.)));
        float occlusion=exp(-margin*3.7);
        float fine=texture2D(grain,pos*.48).r-.5;
        float drift=field(pos*vec2(1.7,5.6))-.5;
        float strength=.0;
        vec3 color=haze;
        if(snow){
          // Snow remains continuous. The base asphalt is visible in a narrow
          // band in contact with the building, but never in random black holes.
          strength=.86+.06*drift+.035*fine-.18*occlusion;
          color=night?vec3(.136,.183,.26):vec3(.77,.858,.925);
          color*=1.+.092*fine+.12*drift-.44*occlusion;
        } else if(rain){
          // Approximate the reflection of the building at ground level. Ripples
          // disturb the direction, and the reflection fades at grazing distance.
          vec2 ray=-v+vec2(drift,fine)*1.75;
          vec2 inv=sign(ray)/max(abs(ray),vec2(.0001));
          vec2 a=(-halfSize-pos)*inv,b=(halfSize-pos)*inv;
          float enter=max(min(a.x,b.x),min(a.y,b.y));
          float leave=min(max(a.x,b.x),max(a.y,b.y));
          float wall=smoothstep(.0,.21,leave-max(.0,enter))*
            (1.-smoothstep(.82,1.15,enter*cameraPosition.y/height));
          float sheen=.24+.11*drift+.12*fine;
          vec2 cell=pos*4.8;
          float seed=texture2D(grain,(floor(cell)+.5)/128.).r;
          float cycle=fract(time*2.1+seed*9.);
          float ring=abs(length(fract(cell)-.35-.30*fract(seed*vec2(8.,35.)))-cycle*.31);
          float ripple=(1.-smoothstep(.0,.027,ring))*(1.-cycle)*(1.-smoothstep(.05,.42,length(fwidth(cell))));
          color=mix(haze,night?vec3(.018,.032,.05):vec3(.077,.095,.108),wall);
          color+=.1*ripple;
          strength=sheen*(.18+.82*fresnel)+.08*ripple;
          color*=1.-.59*occlusion;
        }
        gl_FragColor=vec4(color,strength*(1.-smoothstep(3.,6.,length(pos)/size)));
        #include <colorspace_fragment>
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function bu({size:e,w:t,d:r,h:n,weather:i,random:a,time:s,renderer:f,night:l}){const o=i==="snow",c=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*c*3);for(let m=0;m<u;m++){const x=m*c*3;h[x]=a()-.5,h[x+1]=a(),h[x+2]=a()-.5,o||h.copyWithin(x+3,x,x+3)}const d=new _t;d.setAttribute("position",new Jn(h,3));const p=new uo({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:l},size:{value:e},room:{value:new Ct(t/2+.35,n+.45,r/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
      uniform bool snow;
      uniform vec3 room;
      uniform float size,time,ratio;
      varying float alpha;
      void main(){
        float id=fract(position.x*52.3+position.z*11.);
        float speed=snow?(.63+id*.74):8.+id*5.;
        vec3 p=position*vec3(2.8,1.3,2.8)*size;
        p.y=mod(p.y-time*speed,1.3*size);
        p.x-=(.087+id*.053)*p.y;
        if(snow) p.xz+=.6*vec2(sin(id*32.+time),cos(id*56.+time*.84));
        // Keep the near streaks below roughly one percent of the viewport.
        float tip=float(gl_VertexID%2);
        if(!snow){
          float depthM=-(modelViewMatrix*vec4(p,1.)).z;
          float streak=min(.065+.09*id,depthM*.024/projectionMatrix[1][1]);
          p+=tip*vec3(-.087-id*.053,1.,.0)*streak;
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float depth=-mv.z/size;
        alpha=smoothstep(.12,.51,depth)*(1.-smoothstep(1.75,3.37,depth));
        alpha*=snow?(.61+.39*id):mix(.48+.52*id,.13,tip);
        if(all(lessThan(abs(p),room)))alpha=.0;
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((1.62+id*3.0)*ratio*size/max(-mv.z,1.),1.37,6.);
      }`,fragmentShader:`
      uniform bool night,snow;
      varying float alpha;
      void main(){
        float opacity=snow?.89:(night?.23:.38);
        if(snow)opacity*=1.-smoothstep(.05,.5,distance(gl_PointCoord,vec2(.5)));
        gl_FragColor=vec4(.79,.88,1.,alpha*opacity);
        #include <colorspace_fragment>
      }`}),g=o?new Cr(d,p):new Pr(d,p);return g.name=o?"site-snow":"site-rain",g.position.set(t/2,0,r/2),g.renderOrder=6,g.frustumCulled=!1,g}function yu(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),l=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++)o*o+c*c>2||t.set([l,l,l,255],((f+o)*96+s+c)*4)}const r=new Ln(t,96,96);return r.generateMipmaps=!0,r.magFilter=nn,r.minFilter=En,r.needsUpdate=!0,r}function wu({group:e,w:t,d:r,size:n,season:i,random:a,weather:s},f,l){const o=ui.clamp(n*.5,10,19)+6.5,c=i===co.winter;for(const u of[-1,0,1]){const h=new Zn;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?r:t)+o*1.4,p=Math.min(18,Math.max(3,Math.floor(d/5.8))),g=new On(new Ua(.64,1,1,6),new Rn({color:6508610}),p*9),m=new On(new Ua(1,1,.085,16),new Rn({color:s==="snow"?14213869:6577746}),p),x=new On(new $n,new Rn({map:l,alphaTest:.43,side:wn}),p*99),b=new On(new $n(5,5),new uo({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);b.renderOrder=2,h.add(g,m,x,b);const v=new Ya,y=new Ct(0,1,0),w=new it,A=(k,M,S,z)=>{const C=S.clone().sub(M);v.position.lerpVectors(M,S,.5),v.scale.set(z,C.length(),z),v.quaternion.setFromUnitVectors(y,C.normalize()),v.updateMatrix(),g.setMatrixAt(k,v.matrix)};for(let k=0;k<p;k++){const M=d*((k+.38+a()*.24)/p-.5),S=a()*3.1,z=3.9+a()*2.7,C=new Ct(M,0,S),F=i.leaves[(k+u+1)%i.leaves.length];v.position.set(M,.043,S),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),m.setMatrixAt(k,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),b.setMatrixAt(k,v.matrix),A(9*k,C,new Ct(M,z*.93,S),z*.018);for(let P=0;P<9;P++){const L=P*2.4+M,I=.45+P*.062,E=z*(c?(1-I)*.29:(1-I)*.41),T=new Ct(M+E*Math.cos(L),z*I,S+E*Math.sin(L));P<8&&A(9*k+P+1,new Ct(M,z*(I-.21),S),T,z*.006);for(let _=0;_<11;_++){v.position.copy(T),v.position.x+=(a()-.5)*1.5,v.position.z+=(a()-.5)*1.5,v.position.y+=a()*.55,v.rotation.set((a()-.5)*2,_*1.76,a()-.5);const N=z*(.19+a()*.13)*(c?1.3-I*.84:1);v.scale.set(N,N*(c?.75:1),1),v.updateMatrix();const B=k*99+P*11+_;x.setMatrixAt(B,v.matrix),w.setHex(F).multiplyScalar(.69+a()*.46+I*.31),s==="snow"&&w.lerp(new it(15134450),_%3===0?.47:.12),x.setColorAt(B,w)}}}}}function Mu({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a,h:s,sun:f,sunRoof:l}){const o=e.userData.__neoBounds?.topH||s||4,c=Math.max(i,a,o,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),h=e.children.find(k=>k.userData.reviewGround),d=h?.material,p=e.children.find(k=>k.material?.isShadowMaterial)?.material,g={value:0};let m=null,x=0,b=null;function v(){b?.dispose(),b=null}function y(){if(!m)return;const{group:k,sky:M,original:S,lights:z,grain:C,foliage:F}=m;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),d&&d.color.copy(S.ground),p&&(p.opacity=S.shadow),n&&(n.toneMappingExposure=S.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:P,color:L,intensity:I}of z)P.color.copy(L),P.intensity=I;k.traverse(P=>{P.isInstancedMesh&&P.dispose(),P.material?.dispose(),P.geometry?.dispose()}),M?.dispose(),C.value.dispose(),F?.dispose(),m=null}function w(k){if(!m)return!1;const{animated:M,original:S,sky:z,sides:C}=m,F=b?.texture,P=F&&z&&!z.uniforms.strip.value;if(z&&(z.uniforms.photo.value=F||S.sky.map,z.uniforms.withPhoto.value=!!S.sky.map,z.uniforms.strip.value=!!F),r){const L=r.position,I=L.x-i/2,E=L.z-a/2,T=Math.hypot(I,L.y-o*.4,E);if(S.resetPaving&&!m.mapped&&(m.join.value=Math.min(.087,Math.abs(L.y)/(c*5.75))),n&&m.darkMap){const _=ui.smoothstep(T/c,3,13);n.toneMappingExposure=S.exposure*(.235+.067*_)}e.fog.near=Math.max(c*.06,T-c*.89),e.fog.far=e.fog.near+m.range*Math.max(c,m.minSpan);for(const{line:_,side:N}of C)_.visible=L.y>o+9||(N?N*I:E)<Math.hypot(I,E)*.25}if(M){const L=performance.now();g.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(L-x)/1e3)),x=L}return M||!!P}function A(k){if(y(),!k){b&&queueMicrotask(()=>{m||v()});return}const{weather:M="clear",night:S=!1,mapped:z=!1}=k,C=Object.hasOwn(wa,M)?wa[M]:wa.clear,F=Object.hasOwn(co,k.season)?co[k.season]:co.summer,P=pu(32873),L=(M==="rain"||M==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,I={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:p?.opacity,exposure:n?.toneMappingExposure},E=[f,l].filter(Boolean).map(be=>({light:be,color:be.color.clone(),intensity:be.intensity})),T=f?f.position.clone().sub(f.target.position).normalize():new Ct(.5,.8,-.3).normalize(),_=new Zn,N=[];_.name="site-atmosphere";const B={value:mu(P)},H={value:new it(pi(M,S))},Z=H.value.clone();if(!z&&M!=="fog"){const be=S?M==="snow"?6385798:2635592:M==="rain"?5002847:M==="snow"?14017002:9145999;Z.lerp(new it(be),.89)}const oe={value:0};!z&&M!=="fog"&&u&&d?.isMeshBasicMaterial&&r&&(I.resetPaving=xu(h,oe,B,M==="snow"));const Q={size:c,w:i,d:a,h:o,season:F,profile:C,weather:M,night:S,mapped:z,group:_,renderer:n,random:P,time:g,grain:B,haze:H,horizon:Z,lightDir:T,join:oe},ce=u?gu(Q):null,ye=ce&&!S&&!z&&M!=="fog"&&M!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Ts,k.season)?Ts[k.season]:null;(b?.url||null)!==ye&&(v(),ye&&(b=du(ye,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const Me=z||ye?null:yu(P),de=k.data?.distantBuildings?.length?M==="clear"?91:104:42;m={original:I,group:_,sky:ce,mapped:z,darkMap:S&&z,grain:B,foliage:Me,lights:E,sides:N,join:oe,range:C.range,animated:L,minSpan:M==="fog"?10:z?de:17},u&&(u.material=ce),e.fog=new Sr(Z,0,c*C.range),n&&(n.toneMappingExposure=I.exposure*(S?.205:M==="rain"?.73:1)),m.relight=()=>{f&&T.copy(f.position).sub(f.target.position).normalize();for(const{light:be}of E)be.intensity*=S?.52:C.sunlight,be.color.lerp(new it(S?9418736:F.sun),S?1:.55)},m.relight(),d&&h.material.color.multiply(new it(S?11780828:M==="rain"?7702166:M==="cloudy"?14936303:16777215)),p&&(p.opacity*=S?.44:C.sunlight),Me&&wu(Q,N,Me);const Ue=[];if(S){const be=Math.max(9,Math.min(35,c*.86)),J=new rs(16766639,be*be*3.42,be*3.6,2);J.position.set(i*.72,o*1.45,-be);const we=new rs(9812976,be*be*1.9,be*3.6,2);we.position.set(-be*1.1,o*1.55,a*.91),z&&(J.position.set(i*.76+be*.25,o*1.6,-be*.8),we.position.set(-be*.76,o*1.68,a+be*.63),J.intensity*=1.58,we.intensity*=2.12),Ue.push(J,we),_.add(J,we)}z&&(I.resetPaving=Ef(e,n,M,S,Ue)),(M==="rain"||M==="snow")&&_.add(vu(Q)),(M==="rain"||M==="snow")&&_.add(bu(Q)),_.traverse(be=>{be.userData.siteBackdrop=!0,be.userData.__noGtao=!0}),e.add(_),x=performance.now(),w(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:A,update:w,relight:()=>m?.relight(),get grain(){return m?.grain.value},dispose(){y(),v()}}}const Ha=[["sorentoMQ4","suv",108830,4815,1900,1695,2815,377,930,[.041,.121,.601,.755,1010,126,48,.441,.253]],["sportageNQ5","suv",82945,4685,1865,1660,2755,363,905,[.066,.166,.582,.749,1020,149,75,.429,.244]],["santafeMX5","suv",57889,4830,1900,1720,2815,382,910,[.021,.056,.615,.757,1015,98,32,.454,.222]],["grandeurGN7","sedan",71775,5035,1880,1460,2895,352,950,[.126,.339,.554,.752,955,164,91,.464,.268]],["avanteCN7","sedan",79335,4710,1825,1420,2720,321,910,[.144,.356,.553,.775,938,167,100,.456,0]],["carnivalKA4","mpv",78218,5155,1995,1775,3090,373,935,[.025,.082,.635,.795,1030,105,46,.487,.276]],["rayTAM","hatch",48654,3595,1595,1700,2520,291,675,[.024,.061,.648,.837,931,75,43,.473,.225]],["morningJA","hatch",15500,3595,1595,1485,2400,285,695,[.048,.143,.575,.789,912,137,70,.456,0]],["soulSK3","hatch",4200,4195,1800,1600,2600,327,865,[.032,.083,.584,.762,1006,120,47,.443,.248]],["stariaUS4","van",1,5255,1995,1990,3275,352,945,[.017,.057,.69,.924,871,124,87,.514,.295]],["porter2","truck",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]],["porter2Box","box",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]]].map(([e,t,r,n,i,a,s,f,l,o])=>({id:e,kind:t,weight:r,dimensions:[n,i,a,f].map(c=>c/1e3),wheelbase:s/1e3,over:l/1e3,roof:o})),Su=Ha.slice(0,9);function ku({model:e,length:t,width:r},n,i){const a=Ha.find(l=>l.id===e);if(a)return a;if(n>=22216&&!(t<4.4||r<1.55))return Ha[n<25909?10:n<26528?9:11];const s=Su.filter(l=>{const o=l.dimensions[0];return t<3.8&&r<1.9?o<4.2:!(t<4.4&&o>5||t>4.7&&o<4.3)});let f=i*s.reduce((l,o)=>l+o.weight,0);for(const l of s)if((f-=l.weight)<0)return l;return s[0]}function Ma(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Au(e){const{x:t,z:r,roof:n}=e,i=e.seed??Math.imul(Math.round(t*2),73856093)^Math.imul(Math.round(r*2),19349663),a=ku(e,Ma(i)*26677,Ma(i^233980));let s=15330022;if(n){const[f,,l]=n,o=Math.max(...n),c=Math.min(...n);o-c<36?s=c>165?c>205?16053488:14869732:o<65?2238255:o>148?11843770:7502208:s=f>l?10366518:2641527}return{...a,paint:s,variant:Ma(i^35420)>.5}}function zu(e,t){if(!e.length)return null;const r=[],n=[],i=[],a=[],s=[],f=new Map,l=1514272,o=4738645,c=11647685,u=10554649;for(const p of e.slice(0,24)){let $=function([q,se,pe],ke,Ae=0){i.push(Ae),f.has(ke)||f.set(ke,new it(ke));const je=f.get(ke);return n.push(je.r,je.g,je.b),r.push(g+x*q-b*pe,W+se+J*q+we*pe,m+b*q+x*pe),r.length/3-1},Fe=function(q,se,pe,ke,Ae){const je=$(q,Ae);$(se,Ae),$(pe,Ae),$(ke,Ae),a.push(je,je+1,je+2,je,je+2,je+3)},Pe=function(q,se,pe,ke,Ae){return[[se,q,-ke+Ae],[se+Ae,q,-ke],[pe-Ae,q,-ke],[pe,q,-ke+Ae],[pe,q,ke-Ae],[pe-Ae,q,ke],[se+Ae,q,ke],[se,q,ke-Ae]]},We=function(q,se){function pe(Re,et){const ot=et===S?1:et===l||et===o?0:2,Ve=[];for(let Qe=0;Qe<8;Qe++){const qe=Re[Qe],Ee=Re[(Qe+1)%8];if(Ve.push($(qe,et,ot)),xe&&Qe%2===0){const lt=[Qe===0||Qe===6?qe[0]<Ee[0]?qe[0]:Ee[0]:Math.max(qe[0],Ee[0]),qe[1],Qe<4?Math.min(qe[2],Ee[2]):Math.max(qe[2],Ee[2])];for(const mt of[.25,.5,.75]){const ct=Math.cos(mt*Math.PI/2),yt=Math.sin(mt*Math.PI/2);Ve.push($(qe.map((vt,Mt)=>lt[Mt]+(vt-lt[Mt])*(1-yt)+(Ee[Mt]-lt[Mt])*(1-ct)),et,ot))}}}return Ve}let ke;for(let Re=1;Re<q.length;Re++){const et=se[Re-1],ot=ke&&et===se[Re-2]?ke:pe(q[Re-1],et),Ve=pe(q[Re],et);for(let Qe=0;Qe<ot.length;Qe++){const qe=(Qe+1)%ot.length;a.push(ot[Qe],Ve[Qe],Ve[qe],ot[Qe],Ve[qe],ot[qe])}ke=Ve}const Ae=q.at(-1),je=$([(Ae[0][0]+Ae[3][0])*.5,Ae[0][1],0],S,1);for(let Re=0;Re<ke.length;Re++)a.push(je,ke[(Re+1)%ke.length],ke[Re])},He=function(q,se,pe,ke,Ae,je){Fe([q,se,pe-Ae],[q,se+ke,pe-Ae],[q,se+ke,pe+Ae],[q,se,pe+Ae],je)},le=function(q,se,pe,ke,Ae,je){Fe([se,ke,q],[pe,ke,q],[pe,Ae,q],[se,Ae,q],je)},Se=function(q,se,pe,ke,Ae,je){for(const Re of[-1,1])le(Re*Ae,q,se,pe,ke,je);for(const Re of[q,se])He(Re,pe,0,ke-pe,Ae,je);Fe([q,ke,-Ae],[se,ke,-Ae],[se,ke,Ae],[q,ke,Ae],je)},Te=function(q,se,pe,ke,Ae,je=.01){He(Ke+je,q,se,pe,ke*.5,Ae)},rt=function(q,se,pe,ke){const Ae=Ke+.002;Fe([Ae,q,-pe],[Ae,q,pe],[Ae,q+ke,se],[Ae,q+ke,-se],l);for(let je=1;je<5;je++)Te(q+je*ke/5,0,.009,2*(pe+(se-pe)*je/5)-.04,o)};const{x:g,z:m,c:x,s:b,mapped:v}=p,{id:y,roof:w,wheelbase:A,over:k,kind:M,paint:S,dimensions:[z,C,F,P],variant:L}=Au(p),I=F,E=M==="truck"||M==="box",T=M==="van",_=M==="sedan",N=z/2,B=C/2,H=A/2,Z=B-.095,oe=N-k,Q=oe-A,ce=(q,se)=>t?.(g+x*q-b*se,m+b*q+x*se)??0,ye=ce(oe,Z),Me=ce(oe,-Z),de=ce(Q,Z),Ue=ce(Q,-Z),be=(ye+Me+de+Ue)/4,J=(ye+Me-de-Ue)/(4*H),we=(ye+de-Me-Ue)/(4*Z);if(Math.abs(ye+Ue-Me-de)>.08||Math.abs(ce(oe-H,0)-be)>.055||!Number.isFinite(be+J+we)||Math.hypot(J,we)>.14)continue;const W=be-J*(oe-H)+(v?.076:0);s.push({id:y,kind:M,paint:S,x:g,z:m,c:x,s:b,base:W});const xe=s.length<=8,Ie=q=>z*q-N,[Ge,Ze,Je,_e,nt,ht,$e,X,fe]=w,ge=nt/1e3,ne=Ie(Ge),ue=Ie(Ze),O=Ie(_e),ae=Ie(Je),he=y==="grandeurGN7"||y==="avanteCN7",R=y==="santafeMX5"||y==="rayTAM",U=E?ne:-N,Y=R?.088:E?.105:he?.225:.166;We([Pe(.17,U+.13,N-.14,B-.09,.14),Pe(.252,U+.055,N-.052,B-.038,Y),Pe(.31,U+.035,N-.023,B-.016,Y),Pe(.53,U+.014,N,B-.004,Y),Pe(ge-.21,U,N,B,Y),Pe(ge-.135,U+.023,N-.022,B-.009,Y+.016),Pe(ge-.075,U+.063,N-(R?.04:.095),B-.033,Y+.032),Pe(ge-.035,U+.106,N-(R?.112:.192),B-.062,Y+.045),Pe(ge,U+.152,N-(E?.196:.343),B-.094,Y+.052)],[l,o,S,S,S,S,S,S]);const K=L?3491155:2899275,ie=I-$e/1e3,re=q=>Pe(ge-.014+(ie-ge+.014)*q,ne+(ue-ne)*q-(he?.094:.045)*Math.sin(Math.PI*q),O+(ae-O)*q+.05*Math.sin(Math.PI*q),B-.055-ht*.001*q,R?.055:.092),Ce=re(0),ze=re(.42),Be=re(.82),De=re(1),Ne=B-.055-ht*.001;We([Ce,re(.056),ze,Be,De,Pe(ie+.49*(I-ie),ue+.045,ae-.045,Ne-.038,.097),Pe(I,ue+(he?.26:.125),ae-(he?.23:.116),Ne-.103,.104)],[l,K,K,K,S,S]);const Ye=f.get(S).clone().multiplyScalar(.48).getHex();if(E){if(Se(-N+.05,ne,.26,.48,B-.12,l),Se(-N+.23,ne-.19,.44,.81,B-.26,o),M==="box")Se(-N,ne-.025,.78,2.38,B-.01,S);else{Se(-N,ne-.025,.78,.895,B-.01,S);for(const q of[-1,1])le(q*(B-.01),-N,ne-.025,.89,1.13,S);He(-N,.88,0,.25,B-.01,S)}for(const q of[-1,1]){for(const se of[.815,1.035])le(B*q,-N,ne-.02,se,se+.025,Ye);for(const se of[-N+.04,-N+1.35,ne-.12])le(B*q,se,se+.05,.81,1.12,c)}if(M==="truck"){const q=ne-.025;Se(-N+.018,q,.889,.905,B-.027,o);for(const se of[-1,1]){const pe=se*(B-.041);Fe([-N,.9,pe],[q,.9,pe],[q,1.13,pe],[-N,1.13,pe],Ye),Fe([-N,1.13,pe],[q,1.13,pe],[q,1.13,pe+se*.033],[-N,1.13,pe+se*.033],S),le(pe,-N+.12,q-.12,.62,.705,c)}He(-N+.025,.9,0,.23,B-.04,S)}}const Ke=N+.006,ft=15923711,j=M==="truck"||M==="box",D=y==="grandeurGN7"||y==="stariaUS4",V=y==="sorentoMQ4"||y==="carnivalKA4"||y==="sportageNQ5",ee=y==="santafeMX5",te=y==="rayTAM",me=y==="soulSK3";if(j)rt(.42,.34,.3,.16),Te(.79,0,.038,.58,c);else if(D){rt(.28,T?.53:.697,T?.48:.644,T?.31:.396);for(let q=-7;q<=7;q++)Te(.3,q*.077,T?.26:.34,.009,o,.013);Te(ge-.234,0,.067,1.58,l),Te(ge-.214,0,.024,1.56,ft,.018)}else if(V){const q=y==="carnivalKA4";rt(.49,q?.66:.607,q?.594:.499,q?.331:.303),rt(.274,.44,.52,.149),Te(.458,0,.018,1.23,c);for(let se=-5;se<=5;se++)Te(.536,se*.091,.234,.021,o,.013)}else ee?(rt(.58,.68,.69,.16),rt(.29,.45,.51,.16),Te(.708,0,.025,1.52,ft,.018)):te||me?(rt(.267,me?.526:.368,me?.61:.446,me?.323:.174),Te(.637,0,.08,1.22,l)):y==="avanteCN7"?(rt(.27,.676,.47,.288),Te(.635,0,.019,1.32,c)):(rt(.29,.432,.49,.237),Te(.639,0,.05,1.12,l));Te(.385,0,.104,.44,15067369,.029),Te(ge-.274,0,.028,.068,c,.024),He(-N-.008,E?.36:.49,0,.108,.213,14212058),(D||he||ee)&&He(-N-.011,ge-.24,0,.04,B-.155,u),E||He(-N-.014,ge-.225,0,.035,.063,c);for(const q of[-1,1]){const se=q*(B+.002),pe=q*(B-.238),ke=q*(B-.165),Ae=q*(B-.021),je=j?.62:V?.55:.608,Re=Math.min(ge-.121,je+(j?.268:V?.24:.103));if(Fe([Ke+.01,je,ke],[Ke+.01,Re,ke],[N-.184,Re,Ae],[N-.135,je,Ae],o),Fe([Ke+.018,Re-.044,ke],[Ke+.018,Re-.017,ke],[N-.184,Re-.017,Ae],[N-.173,Re-.044,Ae],ft),j)Te(.61,pe,.294,.202,o),Te(.665,pe,.195,.148,ft,.02),Te(.606,pe,.044,.148,16162103,.02),Te(.285,pe,.077,.163,l);else if(V||te||y==="morningJA"){Te(.47,pe,.327,.166,l);for(let Ve=0;Ve<3;Ve++)Te(.51+Ve*.091,pe,.063,.079,c,.02);Te(.47,pe+q*.071,.332,.021,ft,.024),Te(.789,pe-q*(te?.051:.137),.022,te?.26:.414,ft,.024),y==="sportageNQ5"&&Te(.498,pe-q*.087,.022,.18,ft,.022)}else if(ee){Te(.615,pe-q*.04,.172,.24,l,.02);for(const Ve of[-.13,.035])Te(.639,pe+Ve*q,.114,.029,ft,.024);Te(.687,pe-q*.043,.022,.18,ft,.026)}else if(D){Te(.4,pe,.196,.142,l,.017);for(let Ve=0;Ve<2;Ve++)Te(.429+Ve*.072,pe,.05,.096,c,.021)}else Te(.6,pe-q*.118,.098,.34,l),Te(.648,pe-q*.118,.029,.327,ft,.02),Te(.342,pe,.154,.083,l);if(He(-N-.012,E?.36:ge-.285,q*(B-.31),.112,.15,u),le(se,U+.19,N-.19,.26,.3,o),!E){for(const Ve of[ne+.08,Ie(X),O-.06])le(se,Ve,Ve+.014,.31,ge-.18,Ye);le(se,Q+.36,oe-.36,.34,.357,Ye),!_&&!te&&!T&&le(q*(B-.31),ue+.1,ae-.07,I-.017,I+.023,o)}const et=[["rear",.045],["front",.041],[X,.048]];fe&&et.push([fe,y==="carnivalKA4"?.116:.052]);for(const[Ve,Qe]of et){const qe=(lt,mt)=>{const ct=re(lt);return[(Ve==="rear"?ct[1][0]:Ve==="front"?ct[2][0]:Math.max(ct[1][0],Math.min(ct[2][0],Ie(Ve)-(Ve===fe&&he?-.23:.08)*lt)))+mt,ct[1][1],q*(-ct[1][2]+.005)]},Ee=typeof Ve=="string"?S:Ve===fe&&y==="carnivalKA4"?c:l;Fe(qe(0,-Qe),qe(0,Qe),qe(1,Qe),qe(1,-Qe),Ee)}if((y==="carnivalKA4"||T)&&le(se,ne+.06,Ie(.425),ge-.16,ge-.135,o),(ee||y==="sorentoMQ4"||te||T)&&He(-N-.017,ge-.561,q*(B-.194),.412,.065,u),te||me||T){const Ve=(Qe,qe)=>{const Ee=re(Qe)[0];return[Ee[0]-.006,Ee[1],-q*(Ee[2]+qe)]};for(const[Qe,qe]of[[0,.056],[.056,.42],[.42,.82]])Fe(Ve(Qe,.01),Ve(Qe,.085),Ve(qe,.085),Ve(qe,.01),u)}const ot=O-.23;Fe([ot-.11,ge,se],[ot+.1,ge,se],[ot+.09,ge+.1,se+q*.135],[ot-.1,ge+.1,se+q*.135],l),le(se+q*.13,ot-.11,ot+.08,ge+.084,ge+.148,S),Fe([ot-.11,ge+.084,se+q*.13],[ot+.08,ge+.084,se+q*.13],[ot+.07,ge+.14,se],[ot-.08,ge+.14,se],o);for(const Ve of E?[ne+.2]:[ne+.19,-.26])le(se,Ve,Ve+.17,ge-.2,ge-.176,c);for(const Ve of[Q,oe]){let lt=function(ct,yt,vt,Mt,Dt,Gt=qe){let qt=$(Ee(0,ct,yt),Dt),an=$(Ee(0,vt,Mt),Dt);for(let gt=1;gt<=Gt;gt++){const Nt=$(Ee(gt,ct,yt),Dt),Xt=$(Ee(gt,vt,Mt),Dt);a.push(qt,Nt,Xt,qt,Xt,an),qt=Nt,an=Xt}};const Qe=E&&Ve===Q?.257:P,qe=xe?24:12,Ee=(ct,yt,vt)=>[Ve+Math.cos(ct*Math.PI*2/qe)*yt*Qe,Qe+Math.sin(ct*Math.PI*2/qe)*yt*Qe,q*vt];lt(1,.004+B,1.14,.006+B,_?Ye:o,qe/2),lt(1,B-.2,1,B+.02,l),lt(1,B+.02,.66,B+.023,2237224),lt(.66,B+.023,.6,B+.026,c),lt(.6,B+.021,0,B+.021,l);const mt=E?6:_?10:8;for(let ct=0;ct<qe;ct+=qe/mt)Fe(Ee(ct,.62,B+.027),Ee(ct+.63,.62,B+.027),Ee(ct+.9,.18,B+.033),Ee(ct-.25,.18,B+.033),c);le(q*(B+.036),Ve-.061,Ve+.061,Qe-.061,Qe+.061,c)}}const ve=Pe(.012,-N+.065,N-.065,B-.035,.24),Le=$([0,.012,0],1053205);for(let q=0;q<8;q++)a.push(Le,$(ve[q],4737354),$(ve[(q+1)%8],4737354))}if(!r.length)return null;const h=new _t;h.setAttribute("position",new bt(r,3)),h.setAttribute("color",new bt(n,3)),h.setAttribute("carFinish",new bt(i,1)),h.setIndex(a),h.computeVertexNormals();const d=new Rt(h,new Qo({vertexColors:!0,roughness:.5,side:wn}));return d.material.onBeforeCompile=p=>{p.vertexShader=`attribute float carFinish; varying float vCarFinish;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCarFinish=carFinish;`),p.fragmentShader=`varying float vCarFinish;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
      if(vCarFinish>.5){
        vec3 rayCar=normalize(vViewPosition);
        vec3 reflCar=inverseTransformDirection(reflect(-rayCar,normal),viewMatrix);
        float upCar=reflCar.y;
        float edgeCar=pow(1.-clamp(dot(normal,rayCar),0.,1.),3.);
        float horizonCar=1.-smoothstep(.015,.19,abs(upCar-.11));
        float skyCar=smoothstep(.00,.20,upCar);
        vec3 tintCar=mix(vec3(.035,.043,.048),vec3(.35,.49,.64),skyCar);
        tintCar+=horizonCar*vec3(.37,.39,.41);
        float nearCar=1.-smoothstep(24.,62.,length(vViewPosition));
        if(vCarFinish>1.5){
          outgoingLight=outgoingLight*.43+tintCar*(.14+.24*edgeCar)*nearCar+vec3(.006,.009,.014);
        }else{
          outgoingLight=outgoingLight*(.90+.09*skyCar)+tintCar*(.035+.19*edgeCar)*nearCar;
        }
      }
      #include <opaque_fragment>`)},d.name="항공 주차 차량 추정",d.userData.siteBackdrop=!0,d.receiveShadow=!0,d.userData.count=s.length,d.userData.vehicles=s,d}const kt=384;function Cu(e,[t,r]){if(!e?.texture?.image||typeof document>"u")return null;const n=document.createElement("canvas"),{west:i,east:a,south:s,north:f}=e;try{n.width=n.height=kt;const l=n.getContext("2d",{willReadFrequently:!0});return l.drawImage(e.texture.image,192+2*(i-t),192+2*(r-f),2*(a-i),2*(f-s)),{rgba:l.getImageData(0,0,kt,kt).data,e:t,n:r,at(c,u){const h=Math.floor(192+2*(c-t)),d=Math.floor(192+2*(r-u));return h>=0&&d>=0&&h<kt&&d<kt?4*(d*kt+h):-1}}}catch{return null}finally{n.width=n.height=0}}function Pu(e,t,[r,n],[i,a]){if(!e||t.width<4.5||t.width>8||t.lanes||t.oneway||t.paintFlow==="one-way"||t.bridge||t.tunnel||t.ramp||!["minor","residential","unclassified","tertiary"].includes(t.roadClass)||t.service||t.tracktype||t.surface&&!["asphalt","concrete","paved"].includes(t.surface)||Ja(t).lanes||t.highway==="living_street"||t.subclass==="living_street")return!1;const s=Math.hypot(i-r,a-n);if(s<9||s>120)return!1;const f=(i-r)/s,l=(a-n)/s,o=e.rgba,c=u=>u<0||o[u+3]<250?-999:Math.min(o[u],o[u+1])-o[u+2];for(const u of[0,.5,-.5]){let h=0;for(let d=0;d<12;d++){const p=s*(d+.5)/12,g=r+p*f-u*l,m=n+p*l+u*f,x=e.at(g,m),b=e.at(g-l,m+f),v=e.at(g+l,m-f),y=c(b),w=c(v);if(x<0||Math.abs(y)>=24||Math.abs(w)>=24)continue;const A=o[x+1]-Math.max(o[b+1],o[v+1]);if(c(x)<80&&A<30)continue;const k=o[x]-o[x+1];k>=0&&k<62&&c(x)>2*k&&c(x)>Math.max(18,Math.max(y,w)+14)&&o[x]>100&&h++}if(h>=9)return!0}return!1}function ju(e,t,r,n,i){if(!e)return[];const a=t.parking||[],s=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(m=>["water","field","wood","park","grass","beach"].includes(m.kind)),...t.forestLots||[]],f=t.full?.roads||t.roads,{rgba:l,e:o,n:c}=e,u=[],h=new Uint8Array(kt*kt);for(let m=0;m<h.length;m++){const x=m*4,b=l[x],v=l[x+1],y=l[x+2];if(l[x+3]!==255)continue;const w=Math.max(b,v,y),A=Math.min(b,v,y);A>165&&w-A<36?h[m]=1:w<65&&w-A<25?h[m]=2:A>=120&&w<178&&w-A<23?h[m]=3:y>90&&y-b>35&&y-v>16?h[m]=4:b>110&&b-v>47&&b-y>36&&(h[m]=5)}const d=new Int32Array(h.length);for(let m=0;m<h.length&&u.length<96;m++){if(!h[m])continue;const x=h[m];h[m]=0,d[0]=m;let b=1;for(let Q=0;Q<b;Q++){const ce=d[Q];for(let ye=0;ye<4;ye++){const Me=ce+(ye===0?1:ye===1?-1:ye===2?kt:-kt);h[Me]===x&&Math.abs(Me%kt-ce%kt)<=1&&(d[b++]=Me,h[Me]=0)}}if(b<15||b>45)continue;let v=0,y=0;for(let Q=0;Q<b;Q++)v+=d[Q]%kt,y+=Math.floor(d[Q]/kt);if(v/=b,y/=b,!d.subarray(0,b).includes(Math.round(y)*kt+Math.round(v)))continue;let w=0,A=0,k=0;for(let Q=0;Q<b;Q++){const ce=d[Q]%kt-v,ye=y-Math.floor(d[Q]/kt);w+=ce*ce,A+=ye*ye,k+=ce*ye}const M=Math.atan2(2*k,w-A)/2,S=Math.cos(M),z=Math.sin(M);let C=0,F=0;for(let Q=0;Q<b;Q++){const ce=d[Q]%kt-v,ye=y-Math.floor(d[Q]/kt);C=Math.max(C,Math.abs(S*ce+z*ye)),F=Math.max(F,Math.abs(S*ye-z*ce))}if(C+=.5,F+=.5,C<2.8||C>5.2||F<1.2||F>2.35||C<1.7*F||b<.58*4*C*F)continue;const P=o+(v+.5-192)/2,L=c-(y+.5-192)/2,I=[P,L],E=Math.hypot(P-o,L-c);if(E>88)continue;const T=a.some(Q=>at(Q,I,!0)===0&&[[-2,-1],[-2,1],[2,-1],[2,1]].every(([ce,ye])=>at(Q,[P+ce*S-ye*z,L+ce*z+ye*S],!0)===0));if(!T){if(a.some(ce=>at(ce,I,!0)<9)||b<.66*4*C*F)continue;let Q=0;for(const ce of[-3,3])for(const ye of[-.8,0,.8]){const Me=e.at(P+ce*S-ye*z,L+ce*z+ye*S),de=Math.max(l[Me],l[Me+1],l[Me+2]),Ue=Math.min(l[Me],l[Me+1],l[Me+2]);Me>=0&&l[Me+3]===255&&Ue>42&&de<162&&de-Ue<30&&Q++}if(Q<4)continue}const _=Q=>Array.from(d.subarray(0,b),ce=>l[4*ce+Q]).sort((ce,ye)=>ce-ye)[b>>1],N=[_(0),_(1),_(2)];if(x!==1){let Q=0;for(const ce of[-1,1])for(const ye of[-1,0,1]){const Me=ce*(F*.5+.55),de=e.at(P+ye*S-Me*z,L+ye*z+Me*S);if(de<0||l[de+3]!==255)continue;const Ue=N[1]-l[de+1];(x===2?Ue<-34:x===3?Ue>32:Math.max(...N.map((be,J)=>Math.abs(be-l[de+J])))>44)&&Q++}if(Q<5)continue}const[B,H]=r(I),[Z,oe]=r([P+S,L+z]);Math.abs(B)<n/2+3&&Math.abs(H)<i/2+3||s.some(Q=>Q.points?.length&&at(Q,I,!0)<6.25)||f.some(Q=>at(Q,I,!1)<((Q.width||5)/2+2.5)**2)||u.push({x:B,z:H,c:Z-B,s:oe-H,dist:E,mapped:T,roof:N,length:C,width:F,seed:Math.imul(Math.round(P*2),73856093)^Math.imul(Math.round(L*2),19349663)})}const p=[],g=new Set;for(const m of u){let x,b;for(const v of u){if(m.mapped!==v.mapped)continue;const y=v.x-m.x,w=v.z-m.z,A=Math.abs(w*m.c-y*m.s);A<2.1||A>3.8||Math.abs(y*m.c+w*m.s)>1.1||Math.abs(m.c*v.s-m.s*v.c)>.22||(w*m.c-y*m.s<0?x=v:b=v)}(m.mapped&&(x||b)||x&&b)&&(g.add(m),x&&g.add(x),b&&g.add(b))}for(const m of[...g].sort((x,b)=>x.dist-b.dist))if(p.some(x=>Math.abs((x.x-m.x)*m.c+(x.z-m.z)*m.s)<4.7&&Math.abs((x.z-m.z)*m.c-(x.x-m.x)*m.s)<2.1)||p.push(m),p.length===24)break;return p}function Uu(e,t,r,n,i){return!n||i||!e.official||e.industrial===!1||e.building||e.holes?.length||e.landmark||e.sign||e.size||e.residential||e.levels||e.housingFloors||e.roofEvidence||e.registryHeight||e.explicitHeight||e.estimated!==!0||e.floors!==1||e.height!==3||e.useGroup&&e.useGroup!=="unknown"||t<240||r<17||t/r<6?0:mi(t,r>=30||t>=420?"warehouse":"factory")}function Fu(e,t,r,n,i){const a=(o,c)=>-e(o,c);a.connected=!0;let s=-1/0,f=1/0;for(const o of t)for(let c=0;c<o.length;c++){const u=o.at(c-1),h=o[c];s=Math.max(s,-Yo(a,...u,...h)),i&&(f=Math.min(f,Yo(e,...u,...h)))}const l=i?Math.min(r,Math.max(f+.32,s-n+Math.min(2.4,n*.35))):r;return Math.max(l,s-n+.23)}function Iu(e,t,r){return!e.estimated||e.registryHeight||e.explicitHeight||e.size||e.roofEvidence||e.levels||e.housingFloors||e.residential||e.holes?.length||e.landmark||e.sign||e.industrial===!1||e.building||e.useGroup&&e.useGroup!=="unknown"?t:!e.official&&!e.floors&&r>=4e3&&t===8?mi(r,"warehouse"):e.official?e.floors===2&&t===6&&r>=420?7.5:e.floors!==1||t!==3?t:r<100?4:r<400?5.5:7:t}const pt=200;function Bu(e){if(e.length<180||e.length>2800||e.some(m=>m%pt===0||m%pt===pt-1||m<pt||m>=pt*(pt-1)))return null;let t;for(let m=0;m<90;m+=2){const x=m*Math.PI/180,b=Math.cos(x),v=Math.sin(x);let y=1/0,w=-1/0,A=1/0,k=-1/0;for(const C of e){const F=C%pt+.5,P=Math.floor(C/pt)+.5,L=F*b+P*v,I=P*b-F*v;y=Math.min(y,L),w=Math.max(w,L),A=Math.min(A,I),k=Math.max(k,I)}const M=w-y+1,S=k-A+1,z=M*S;(!t||z<t.area)&&(t={c:b,s:v,w:M,d:S,area:z,u:(y+w)/2,v:(A+k)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s:a,u:s,v:f}=t,l=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const m of e){const x=m%pt+.5,b=Math.floor(m/pt)+.5;l[Math.floor(x*i+b*a-s+r/2)]++,o[Math.floor(b*i-x*a-f+n/2)]++}function c(m,x){let b=0,v=m.length;for(;b<v&&m[b]<x*.55;)b++;for(;v>b&&m[v-1]<x*.55;)v--;return[b,v]}const[u,h]=c(l,n),[d,p]=c(o,r);if(h-u<9||p-d<9||(h-u)*(p-d)<170)return null;let g=0;t.u+=(u+h-r)/2,t.v+=(d+p-n)/2,t.w=h-u,t.d=p-d;for(const m of e){const x=m%pt+.5,b=Math.floor(m/pt)+.5;Math.abs(x*i+b*a-t.u)<=t.w/2&&Math.abs(b*i-x*a-t.v)<=t.d/2&&g++}return g<.89*t.w*t.d||g<.9*e.length?null:t}function Ru(e,t=[0,0]){if(e?.length!==4*pt*pt)return[];const r=new Uint8Array(pt*pt),n=[];for(let i=0;i<r.length;i++){const a=i*4,s=e[a],f=e[a+1],l=e[a+2];e[a+3]===255&&s>=122&&f>=135&&l>=135&&f>=s-8&&l>=f-12&&l-s<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let p=function(y,w){const[A,k]=d(y,w);if(A<0||k<0||A>=pt||k>=pt)return NaN;const M=(Math.floor(k)*pt+Math.floor(A))*4;return e[M+3]===255?(e[M]+e[M+1]+e[M+2])/3:NaN};if(!r[i])continue;r[i]=0;const a=[i];for(let y=0;y<a.length;y++){const w=a[y];for(const A of[w-pt,w+pt,w-1,w+1])!r[A]||Math.abs(w%pt-A%pt)>1||(r[A]=0,a.push(A))}const s=Bu(a);if(!s)continue;const{c:f,s:l,w:o,d:c,u,v:h}=s,d=(y,w)=>[(u+y)*f-(h+w)*l,(u+y)*l+(h+w)*f];let g=0,m=0;for(const y of[-1,1])for(const w of[!0,!1]){let A=0,k=0;for(let M=-5;M<=5;M++){const S=F=>w?p(y*(o/2+F),c*M/13):p(o*M/13,y*(c/2+F)),z=S(-2),C=S(2);z-C>30&&A++,C<90&&z-C>55&&k++}A>=8&&g++,k>=7&&m++}if(g<3||!m)continue;const x=(y,w)=>{const[A,k]=d(y,w);return[t[0]+A-pt/2,t[1]+pt/2-k]},b=(o-1)/2,v=(c-1)/2;n.push({area:a.length,points:[x(-b,-v),x(b,-v),x(b,v),x(-b,v)],c:f,s:l,l:b,h:v,centre:x(0,0)})}return n}function Du(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:a,points:s,c:f,s:l,l:o,h:c,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*c<180||!t.buildings.some(m=>m.industrial===!0&&m.points?.length&&at(m,[u,h],!0)<6400))continue;const d=([m,x])=>[(m-u)*f-(x-h)*l,(m-u)*l+(x-h)*f];if(i.some(m=>m.points?.length&&Kn(m.points.map(d),o*2,c*2))||(t.full?.roads||t.roads).some(m=>{const x=Eo(m)+.5;return m.points.some((b,v)=>v&&Zo(d(m.points[v-1]),d(b),o+x,c+x))}))continue;const p=Lr(s,[],a);if(p<=3)continue;const g={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:p,floors:1};if(n.push(g),i.push(g),n.length===3)break}return n}function Lu(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=pt;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:l}=e;i.drawImage(e.texture.image,a-r[0]+pt/2,r[1]-s+pt/2,f-a,s-l);const o=Ru(i.getImageData(0,0,pt,pt).data,r);return Du(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function Vs(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(Ot(e.points))/2}}function Eu(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(Vs),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=Vs(i);if(!(a.area>0))continue;let s=null;for(const f of r){if(i.floors!==f.block.floors||i.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const l=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(l<.65*o))try{const u=ho.intersection([i.points],[f.block.points]).reduce((h,[d,...p])=>h+Math.abs(Ot(d))/2-p.reduce((g,m)=>g+Math.abs(Ot(m))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(s){s=null;break}s=f.block}catch{s=null;break}}s&&t(s)&&n.add(i)}return n}function Oi(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],p=e[(u+1)%4],g=e[(u+3)%4];if(Math.abs((p[0]-h)*(g[0]-h)+(p[1]-d)*(g[1]-d))>f*a[u]*a[(u+3)%4])return null}const l=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,c=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:l,rise:Math.min(o,r*(t>=9?.3:.28),a[l]*c)}}function ko(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[l,o]=e[a];f>r!=o>r&&t<(l-s)*(r-f)/(o-f)+s&&(n=!n)}return n}function _u(e,t,r,n){const i=(n?.[0]||0)*255,a=(n?.[1]||0)*255;return[e,Math.max(0,Math.min(255,t-i)),Math.max(0,Math.min(255,r-(i-a)))]}function Sa(e){if(!e.length)return 0;const t=e.slice().sort((n,i)=>n-i),r=t.length>>1;return t.length%2?t[r]:(t[r-1]+t[r])/2}function Ws(e){if(e.length<5)return e;const t=e.map(i=>i.l).sort((i,a)=>i-a),r=t[Math.floor(t.length*.2)],n=e.filter(i=>i.l>=r);return n.length>=5?n:e}function Hs(e){return new it().setRGB(Sa(e.map(t=>t.r))/255,Sa(e.map(t=>t.g))/255,Sa(e.map(t=>t.b))/255,"srgb")}function Nu(e,t,r,n,i){if(!ko(e,r,n)||t.some(a=>ko(a,r,n)))return 0;if(!(i>0))return 2;for(const[a,s]of[[i,0],[-i,0],[0,i],[0,-i]])if(!ko(e,r+a,n+s)||t.some(f=>ko(f,r+a,n+s)))return 1;return 2}function Tu({points:e,holes:t=[]},r,n=[0,0]){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[M,S]of e)i=Math.min(i,M),a=Math.max(a,M),s=Math.min(s,S),f=Math.max(f,S);const l=Math.min(Math.max(a-i,0),Math.max(f-s,0)),o=Math.min(1.2,Math.max(.35,l*.12)),c=[],u=[],h=[];let d=0,p=0,g=0,m=0,x=0,b=0,v=0,y=0,w;for(let M=1;M<8;M++)for(let S=1;S<8;S++){const z=i+(a-i)*M/8,C=s+(f-s)*S/8,F=Nu(e,t,z,C,o);if(!F)continue;d++;const P=M>=3&&M<=5&&S>=3&&S<=5;P&&p++;const L=r(z,C);if(!L)continue;const[I,E,T]=_u(L[0],L[1],L[2],n),_={r:I,g:E,b:T,l:.2126*I+.7152*E+.0722*T};if(E>I*1.2&&E>T*1.2){P&&g++,m++,x+=I,b+=E,v+=T,y+=I*I+E*E+T*T,h.push(_),ArrayBuffer.isView(L)&&(w??=new Map,w.has(L.buffer)||w.set(L.buffer,new Set),w.get(L.buffer).add(L.byteOffset));continue}(F===2?c:u).push(_)}if(m>=16&&m>=.82*d&&p>=4&&g>=.75*p&&(!w||[...w.values()].some(M=>M.size>=12))){const M=x/m,S=b/m,z=v/m;if(y/m-M*M-S*S-z*z<=432)return Hs(Ws(h))}const A=c.length>=5?c:c.concat(u),k=Ws(A);return k.length<5?null:Hs(k)}function Os(e){if(!e)return null;try{return Vu(e)}catch{return null}}function Vu({texture:e,west:t,east:r,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(l,o)=>{const c=Math.floor((l-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function Wu(e,t,r=[0,0]){let n;if(t){const i=Os(t.near),a=Os(t.far);(i||a)&&(n=(s,f)=>i?.(s,f)??a?.(s,f))}for(const i of e){if(i.far)continue;const a=i.mesh.geometry.attributes.color;for(const s of i.parts){if(!s.roof)continue;const{block:f,end:l,original:o}=s.roof,c=n&&Tu(f,n,r),u=c?o.clone().lerp(c,.87):o;for(let h=s.start;h<l;h++)a.setXYZ(h,u.r,u.g,u.b)}a.needsUpdate=!0}}function Hu([e,t,r,n],i,a,s){const f=(p,g)=>Math.hypot(g[0]-p[0],g[2]-p[2]),l=(f(e,t)+f(n,r))/2,o=Math.min(8,Math.max(1,Math.round(l/7))),c=Math.max(1,Math.round((f(e,n)+f(t,r))/3)),u=8,h=(p,g,m,x,b)=>[p[0]+m*(g[0]-p[0]),p[1]+x,p[2]+m*(g[2]-p[2]),b,m*o,-3,p[6]],d=[];for(let p=0;p<o;p++){const g=(p+.5)/o,m=h(e,t,g,0,0),x=h(n,r,g,0,c);let b,v;for(let y=0;y<=u;y++){const w=(p+y/u)/o,A=i*(1-(2*y/u-1)**2),k=h(e,t,w,A,0),M=h(n,r,w,A,c);y&&(a(b,k,M,v),d.push([b,m,k],[v,M,x])),b=k,v=M}}s(d)}function Ou(e,t,r,n){const i=[],a=new Set;if(!t?.length)return a;for(const s of e){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const l=Oi(f,Xe.greenhouse,s.height,!0);if(!l)continue;const[o,c]=f[l.i],[u,h]=f[(l.i+1)%4],[d,p]=f[(l.i+3)%4],[g,m]=f[(l.i+2)%4],x=(Math.hypot(u-o,h-c)+Math.hypot(g-d,m-p))/2,b=(d-o+g-u)/2,v=(p-c+m-h)/2,y=Math.hypot(b,v);if(x<4||x>10||y<16||y<2.8*x||r?.some(k=>f.some(M=>at(k,M,!0)===0))||Ai(s,s.height,t)!==Xe.barn)continue;const[w,A]=f.reduce(([k,M],[S,z])=>[k+S/4,M+z/4],[0,0]);i.push({block:s,cx:w,cy:A,w:x,l:y,dx:b/y,dy:v/y})}for(const s of i){let f,l;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const c=o.cx-s.cx,u=o.cy-s.cy,h=c*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(c*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:l=o)}if(f&&l)for(const o of[f,s,l])a.add(o.block)}return a}function Gu(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),s=e[i],f=s[0]-a[0],l=s[1]-a[1],o=Math.hypot(f,l);if(o<3)continue;const c=-l/o,u=f/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,p=g=>{g<r&&(r=g,n={a,b:s,i,x:h,z:d,nx:c,nz:u,width:o})};p(200-Math.min(o,100));for(const[g,m,x,b,v]of t){if(Math.abs(h-g)>80+Math.abs(x)||Math.abs(d-m)>80+Math.abs(b))continue;const y=Math.min(1,Math.max(0,((h-g)*x+(d-m)*b)*v)),w=g+y*x-h,A=m+y*b-d,k=Math.hypot(w,A),M=(c*w+u*A)/k;k<70&&M>.45&&p(k+14*(1-M)-Math.min(20,o)*.28)}}return n}function qu(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[s,f]=i[a-1],l=i[a][0]-s,o=i[a][1]-f,c=l*l+o*o;if(c>.01&&r.push([s,f,l,o,1/c]),r.length>=1200)return r}}return r}const It=[255,255,255],Ao=[32,34,39],Gs=[102,46,145],Xu=[155,203,58],In=[11,66,130],xn=[255,194,23],Yu=[0,109,86],ka=[203,39,47],Ku=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,It,Gs,1.05,[[0,.16,Gs],[.84,.16,Xu]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],It,1.02,[[0,.1,In],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,It,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Yu],[.67,.26,ka]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Ao,xn,1,[[.89,.11,xn]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,xn,In,1.08,[[0,.15,In],[.85,.15,In]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,ka,It,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,xn,It,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,In,It,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Ao,xn,1,[[.86,.14,xn]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],It,1,[[.88,.12,ka]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Ao,xn,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Ao,It,1.08,[[.93,.07,xn]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],It,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],It,1.12,[[0,.12,xn]],"left"],["bank",/^신한은행/,[18,75,173],It,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],It,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],It,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,It,In,1,[[0,.085,In]],"center"]],qs=e=>"rgb("+e.join(",")+")";function $u(e,t){for(const[r,n,i,a,s,f,l]of Ku){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const c=e.slice(o[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:o[0],branch:c,board:i,letter:a,height:s,stripes:f,layout:l}}}function Zu(e,t,r,n){const{title:i,branch:a,board:s,letter:f,stripes:l,layout:o}=t,c=(g,m,x,b,v)=>{e.fillStyle=qs(g),e.fillRect(m,x,b,v)};c(s,0,0,r,n);for(const[g,m,x]of l)c(x,0,n*g,r,n*m);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,p=u?r*.08:a?r*.36:r*.5;h&&c(It,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=qs(f),e.fillText(i,p,n*.51,r*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,r*.89,n*.54,r*.245))}function Xs(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Ju({a:e,b:t,nx:r,nz:n,height:i,levels:a,base:s=0,owner:f,shops:l,project:o},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const p of l){const{name:g,kind:m,floor:x=1}=p;if(!Number.isInteger(x)||x<1||x>a||typeof g!="string"||!g.trim())continue;d.has(x)||d.set(x,new Map);let b=1/0;if(o&&p.point?.every(Number.isFinite)){const[v,y]=o(p.point);b=(v-e[0])*n-(y-e[1])*r}d.get(x).set(g,{name:g,kind:m,along:b})}for(const[p,g]of d){const m=p>1,x=.86*u/g.size;let b=0;const v=[...g.values()];o&&v.sort((y,w)=>y.along-w.along||y.name.localeCompare(w.name,"ko"));for(const{name:y,kind:w}of v){const A=m?null:$u(y,w),k=m?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,A?.height??.28*h)),M=s+(m?(p-.46)*h:Math.min(h-.19-k/2,.81*h)),S=.07+.86*(b+++.5)/g.size;c.push({profile:A,owner:f,name:y,kind:w,glass:m,nx:r,nz:n,y:M,h:k,w:x*.96,x:e[0]+(t[0]-e[0])*S+r*.065,z:e[1]+(t[1]-e[1])*S+n*.065})}}}function Qu(e,{profile:t,name:r,kind:n,glass:i,w:a,h:s},f,l,o,c){if(e.save(),e.translate(f,l),e.scale(o/a,c/s),t){Zu(e,t,a,s),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(e.fillStyle=Xs(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=Xs(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,d,s/2,h)),e.fillText(r,d,s/2,h),e.restore()}const zo=()=>{};function eh(e,t){if(!globalThis.document||!t?.length)return zo;const r=[];for(const v of t)v.shops?.length&&Ju(v,r);if(!r.length)return zo;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/i),s=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return zo;n.width=i*s,n.height=a*f;const l=n.getContext("2d");if(!l)return zo;l.textAlign="center",l.textBaseline="middle";const o=[],c=[],u=[];r.forEach((v,y)=>{const{x:w,y:A,z:k,nx:M,nz:S,w:z,h:C}=v,F=y%i*s+3,P=Math.floor(y/i)*f+3;Qu(l,v,F,P,s-6,f-6);for(const[I,E]of[[0,0],[1,0],[1,1],[0,1]]){const T=(I-.5)*z;o.push(w+S*T,A+(E-.5)*C,k-M*T),c.push((F+(e.scale.x<0?1-I:I)*(s-6))/n.width,1-(P+(1-E)*(f-6))/n.height)}const L=y*4;u.push(L,L+1,L+2,L,L+2,L+3)});const h=new _t;h.setAttribute("position",new bt(o,3)),h.setAttribute("uv",new bt(c,2)),h.setIndex(u);const d=new Jo(n);d.colorSpace=ea,d.anisotropy=4;const p=new Xa({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),g=new Rt(h,p);g.name="지도 상호 · 간판과 유리 글자",g.userData.siteBackdrop=g.userData.__noGtao=!0,e.add(g);let m=!1;function x(){if(m)return;let v=0;const y=h.index;for(let w=0;w<r.length;w++)r[w].owner?.mesh?.visible!==!1&&(y.array.set(u.slice(w*6,w*6+6),v),v+=6);y.needsUpdate=!0,h.setDrawRange(0,v),g.visible=v>0}x();function b(){m||(m=!0,e.remove(g),h.dispose(),p.dispose(),d.dispose())}return b.sync=x,b}function th(e,t,r,n,i,a,s){const f=i-r,l=s-n;let[o,c]=e.at(-1);for(const[u,h]of e){const d=u-o,p=h-c,g=f*p-l*d;if(Math.abs(g)>1e-8){const m=((o-r)*p-(c-n)*d)/g;if(m>0&&m<1&&1.2+m*(a-1.2)<t+.25){const x=((o-r)*l-(c-n)*f)/g;if(x>=0&&x<=1)return!0}}o=u,c=h}return!1}function Ys({mesh:e,parts:t},r,n,i,a,s){let f=!1,l=0;for(const h of t){const d=s||!r.some(([p,g])=>h.rings.some(m=>th(m,h.H,p,g,n,i,a)));d&&l++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=l>0,!l)return!0;const o=e.geometry;if(l===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new Jn(d,1).setUsage(jr))}const c=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)c.array[u++]=d;return c.needsUpdate=!0,o.setDrawRange(0,u),!0}const Ks=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function nh(e){const t=new Map,r=[];function n(i,a,s){const f=i,l=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),c=a==="raemian2021"?384:128;o.width=l?c:512,o.height=l?512:c;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new Jo(o);d.colorSpace=ea,d.anisotropy=4;const p=new Xa({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,p),Ks.has(a)&&globalThis.Image){const g=new Image;g.onload=()=>{if(!t.has(f))return;const m=a==="ipark2021"?500/g.naturalWidth:1.14,x=g.naturalWidth*m,b=g.naturalHeight*m;if(u.clearRect(-256,-c/2,512,c),u.drawImage(g,-x/2,-b/2,x,b),l){const v=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>v,p.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},p.needsUpdate=!0}p.userData.mark=a,d.needsUpdate=!0,e?.()},g.src=Ks.get(a),p.addEventListener("dispose",()=>{g.onload=null})}return p}return{add(i,a,s,f,l,o,c,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,c);if(Xo(d)<6)return;const p=h?.mark,g=n(s,p,h?.inverse);if(!g)return;const m=p==="ipark2021"?4:p==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),v=Math.min(d*(2-2*x-.09),m===4?2.3:p?7.6:9.6,(u-b-.55)*2/m);if(v<=0)return;const y=new Rt(new $n(v,v*m),g);y.name="단지 외벽 · "+s,y.userData.siteBackdrop=y.userData.__noGtao=!0,y.position.set(f+o*x-c*.07/d,b+(a.base||0),l+c*x+o*.07/d),y.rotation.y=-Math.atan2(c,o),y.scale.x=-1,r.push({owner:a,mesh:y}),i.add(y)},show(i){for(const{mesh:a,owner:s}of r)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const oh=900,Co=.72,$s=12;function ah(e){const t=e.length,r=e.map(([f,l],o)=>{const[c,u]=e[(o+1)%t],h=Math.hypot(c-f,u-l);return{x:f,z:l,l:h,dx:(c-f)/h,dz:(u-l)/h}});let n=1/0,i=1;const a=[];for(let f=0;f<t;f++){const l=r.at(f-1),o=r[f],c=1+l.dx*o.dx+l.dz*o.dz;if(c<.22)return null;const u=(l.dz+o.dz)/c,h=-(l.dx+o.dx)/c;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const d of r){if(d===l||d===o)continue;const p=o.x-d.x,g=o.z-d.z,m=Math.max(0,Math.min(d.l,p*d.dx+g*d.dz));n=Math.min(n,Math.hypot(p-m*d.dx,g-m*d.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:r,inner:a.map(([f,l],o)=>[r[o].x+s*f,r[o].z+s*l])}:null}function sh(e){const t=e.reduce((s,f)=>s+f.x,0)/e.length,r=e.reduce((s,f)=>s+f.z,0)/e.length;let n=null,i=-1/0;function a(s,f){let l=!1,o=1/0;for(const u of e){const h=s-u.x,d=f-u.z,p=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-p*u.dx,d-p*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(l=!l)}const c=Math.min(o,6)-.06*Math.hypot(s-t,f-r);l&&o>4.16&&c>i+1e-6&&(i=c,n=[s,f])}a(t,r);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function ih({ring:e,H:t,U:r,V:n,shell:i,roof:a,quad:s,budget:f}){const l=e.length,o=2*l;if(l>36||o>f)return null;const c=ah(e);if(!c)return null;const{inner:u,edges:h}=c,d=a.clone().multiplyScalar(.52),p=i.clone().multiplyScalar(1.09),g=([M,S])=>{const z=M-e[0][0],C=S-e[0][1];return[M,t+Co,S,(z*r+C*n)/4,(-z*n+C*r)/4,-1]},m=([M,S],z)=>[M,t+z,S];for(let M=0,S=l-1;M<l;S=M++)s(g(e[S]),g(e[M]),g(u[M]),g(u[S]),p),s(m(u[M],0),m(u[S],0),m(u[S],Co),m(u[M],Co),d);const x={rise:Co,quads:o};if(t<24||f-o<$s)return x;const b=sh(h);if(!b)return x;const v=(M,S,z,C=!1)=>[b[0]+M*r-S*n,t+z,b[1]+M*n+S*r,M/3,S/3,C?-1:0],y=(M,S,z=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,F])=>v(C*(2.45+S),F*(1.65+S),M,z)),w=y(.035,0),A=y(1.93,0),k=y(2.12,.09);s(...y(.035,.29),d);for(let M=0,S=3;M<4;S=M++)s(w[S],w[M],A[M],A[S],i),s(A[S],A[M],k[M],k[S],d);s(...y(2.12,.09,!0),p);for(const M of[-1.68,1.68])s(v(-1.5,M,.93),v(-.1,M,.93),v(-.1,M,1.52),v(-1.5,M,1.52),d);return x.quads+=$s,x}const Gi=new Set(["trunk","primary","secondary","tertiary"]),rh=new Set(["minor","residential","unclassified","service"]),lh=new Set(["minor","residential","unclassified"]),ch=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),fh=new Set(["school","university","college","kindergarten","civic","government","public"]),uh=new Set(["school","kindergarten","hospital","civic"]),hh=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,aa=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),bn=e=>!!e&&e!=="no"&&e!=="0",sa=e=>bn(e.bridge)||bn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function dh(e){const t=Gi.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!bn(e.motorroad);return(t||rh.has(e.roadClass))&&!bn(e.ramp)&&!bn(e.motorroad)&&!sa(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Zs(e){return!e?.roadClass||bn(e.ramp)||bn(e.motorroad)||sa(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Gi.has(e.roadClass)&&!lh.has(e.roadClass)?!1:Ja(e).centerline}function ph(e){return ch.has(e?.roadClass)&&!bn(e.ramp)&&!bn(e.motorroad)&&!sa(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function mh(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||sa(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(aa))return;const n=r.map(t),[i,a]=n[0],[s,f]=n.at(-1),l=Math.hypot(s-i,f-a);if(!Number.isFinite(l)||l<2||l>74)return;const o=(s-i)/l,c=(f-a)/l;let u=0;for(const[h,d]of n){const p=(h-i)*o+(d-a)*c;if(p<u-.06||Math.abs((h-i)*c-(d-a)*o)>.62)return;u=p}return{x:i,z:a,dx:o,dz:c,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Oa(e,t,r=dh){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(aa))continue;const a=i.points.map(t),s=i.width/2,f=Ui(a,s+.45),l=[];let o=0;for(let c=1;c<a.length;c++){const[u,h]=a[c-1],[d,p]=a[c],g=Math.hypot(d-u,p-h);if(!Number.isFinite(g)||g<.01)continue;const m=(d-u)/g,x=(p-h)/g,b={x:u,z:h,dx:m,dz:x,len:g,start:o,r:s,line:i,edges:l,p:f[c-1],q:f[c]};l.push(b),n.push(b),o+=g}}return n}function gh(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,s=e.z-n.z,f=(s*e.dx-a*e.dz)/i;if(f<-.001||f>n.len+.001)continue;const l=(s*n.dx-a*n.dz)/i,o=l*Math.abs(i),c=(e.length-l)*Math.abs(i);if(Math.min(o,c)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(r.some(g=>g.e.line===n.line&&Math.abs(g.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(i>0?o:c)-.12),p=Math.min(h,(i>0?c:o)-.12);p-d<2||r.push({e:n,at:u,s:l,lo:d,hi:p,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function qi(e,{e:t,at:r,lo:n,hi:i,skew:a},s,f,l){const o=Math.min(e.half,t.r*.88),c=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,d=e.kind===1?0:.245*h,p=[];let g=1/0,m=-1/0;for(let x=0;x<u;x++){const b=n+x*h+d,v=n+(x+1)*h-d,y=r+(b+v)*a*.5,w=e.kind===1?(v-b)*a*.5:0;for(const[A,k]of c){const M=y+A,S=y+k,z=M-Math.abs(w),C=S+Math.abs(w);if(g=Math.min(g,z),m=Math.max(m,C),z<0||C>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const F of t.edges){if(F.start>=C)break;if(F.start+F.len<=z)continue;if(F.dx*t.dx+F.dz*t.dz<.955||p.length>=l)return;const P=(I,E)=>{const T=Math.min(1,Math.max(0,(I-F.start)/F.len)),_=(F.p?.[0]??F.dz)*(1-T)+(F.q?.[0]??F.dz)*T,N=(F.p?.[1]??-F.dx)*(1-T)+(F.q?.[1]??-F.dx)*T;return[F.x+F.dx*F.len*T+E*_,.132,F.z+F.dz*F.len*T+E*N]},L=[P(M+w,v),P(M-w,b),P(S-w,b),P(S+w,v)];if(![0,2].some(I=>L.every(E=>E[I]>(I===0?s:f)/2+.35)||L.every(E=>E[I]<-(I===0?s:f)/2-.35)))return;p.push(L)}}}return p.length?{pieces:p,start:g,end:m}:null}function Aa(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function Js(e,t){if(!Array.isArray(e)||e.length<3||!e.every(aa))return null;let r=0,n=0;for(const i of e){const[a,s]=t(i);r+=a,n+=s}return[r/e.length,n/e.length]}function xh(e,t,r,n,i,a,s,f,l){const o=Oa(e,t,Zs);if(!o.length||s.length>=f)return;const c=Oa(e,t,ph),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,v,y){if(s.length>=f||v<2.4||v>b.total-2.4)return!1;const w=i.get(b.line)||[];if(w.some(([H,Z])=>v>H-y&&v<Z+y))return!1;const A=b.edges.find(H=>v>=H.start&&v<=H.start+H.len);if(!A||A.r<2.75)return!1;const k=v-A.start,M=A.x+A.dx*k,S=A.z+A.dz*k;if(l.some(H=>{const Z=Math.hypot(H[0]-M,H[1]-S),oe=H.length>=4?Math.abs(H[2]*A.dx+H[3]*A.dz)>.7:!0;return Z<(oe?10.5:4.8)}))return!1;const z=-A.dz,C=A.dx,F=A.r+1.2,P=M-z*F,L=S-C*F,I=M+z*F,E=S+C*F;if(Zo([P,L],[I,E],r/2+.45,n/2+.45))return!1;for(const H of c){if(H.line===b.line)continue;const Z=(H.r+1.05)**2;if(Aa(H,M,S)<Z||Aa(H,M-z*(A.r*.7),S-C*(A.r*.7))<Z||Aa(H,M+z*(A.r*.7),S+C*(A.r*.7))<Z)return!1}const T={x:P,z:L,dx:z,dz:C,length:F*2,kind:2,half:1.65},_=A.r-.42;if(_*2<2)return!1;const N={e:A,at:v,s:F,lo:-_,hi:_,skew:0},B=qi(T,N,r,n,f-s.length);return!B||w.some(([H,Z])=>H<B.end+.1&&Z>B.start-.1)?!1:(w.push([B.start-.1,B.end+.1]),i.set(b.line,w),l.push([M,S,A.dx,A.dz]),a&&yi(a,T,N),s.push(...B.pieces),!0)}function p(b,v,y){let w=1/0,A=0;for(const k of b.edges){const M=Math.max(0,Math.min(k.len,(v-k.x)*k.dx+(y-k.z)*k.dz)),S=(k.x+k.dx*M-v)**2+(k.z+k.dz*M-y)**2;S<w&&(w=S,A=k.start+M)}return{dist:Math.sqrt(w),station:A}}const g=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!fh.has(b?.building))continue;const v=Js(b.points,t);v&&g.push(v)}for(const b of e.places||[])aa(b?.point)&&(b.category?uh.has(b.category):hh.test(String(b.name||"").trim()))&&g.push(t(b.point));g.sort((b,v)=>b[0]*b[0]+b[1]*b[1]-v[0]*v[0]-v[1]*v[1]);for(const[b,v]of g){if(s.length>=f)break;let y=null,w=null;for(const A of h){const k=p(A,b,v);k.dist<=48&&(!w||k.dist<w.dist)&&(y=A,w=k)}if(y){for(const A of[0,-5.5,5.5,-11,11])if(d(y,w.station+A,26))break}}const m=[];for(const b of h)for(const v of b.edges)for(const y of c){if(y.line===b.line||!Zs(y.line))continue;const w=v.dx*y.dz-v.dz*y.dx,A=Math.abs(w);if(A<.34)continue;const k=y.x-v.x,M=y.z-v.z,S=(k*y.dz-M*y.dx)/w,z=(k*v.dz-M*v.dx)/w;if(S<-y.r*.85||S>v.len+y.r*.85||z<-v.r*.85||z>y.len+v.r*.85)continue;const C=v.start+Math.max(0,Math.min(v.len,S)),F=v.x+v.dx*Math.max(0,Math.min(v.len,S)),P=v.z+v.dz*Math.max(0,Math.min(v.len,S));if(m.some(B=>B.chain===b&&Math.abs(B.at-C)<22))continue;const L=Math.abs(v.dx*y.dx+v.dz*y.dz),I=(y.r+v.r*L)/A+3.4,E=y.start+z,T=y.edges.at(-1).start+y.edges.at(-1).len-E,_=E>v.r+8&&T>v.r+8&&y.edges.every(B=>B.start+B.len<=E-v.r-8||B.start>=E+v.r+8||y.dx*B.dx+y.dz*B.dz>.995),N=v.r>=4.25&&y.r>=3.75&&C>I+8&&b.total-C>I+8&&_;m.push({chain:b,at:C,ix:F,iz:P,setback:I,fourWay:N,d2:F*F+P*P})}m.sort((b,v)=>b.d2-v.d2);for(const b of m){if(s.length>=f)break;const v=[b.at-b.setback,b.at+b.setback].map(w=>{const A=b.chain.edges.find(S=>w>=S.start&&w<=S.start+S.len),k=A?A.x+A.dx*(w-A.start):b.ix,M=A?A.z+A.dz*(w-A.start):b.iz;return{st:w,d2:k*k+M*M}}).sort((w,A)=>w.d2-A.d2);let y=0;for(const{st:w}of v)if(d(b.chain,w,24)&&(y++,!b.fourWay||y>=2))break}const x=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const v=Js(b.points,t);v&&h.some(y=>p(y,v[0],v[1]).dist<=45)&&x.push(v)}if(x.length>=5){const b=new Uint8Array(x.length),v=[];for(let y=0;y<x.length;y++){if(b[y])continue;const w=[x[y]];b[y]=1;for(let A=y+1;A<x.length;A++)!b[A]&&Math.hypot(x[A][0]-x[y][0],x[A][1]-x[y][1])<=38&&(b[A]=1,w.push(x[A]));if(w.length>=5){const A=w.reduce((M,S)=>M+S[0],0)/w.length,k=w.reduce((M,S)=>M+S[1],0)/w.length;v.push([A,k])}}v.sort((y,w)=>y[0]*y[0]+y[1]*y[1]-w[0]*w[0]-w[1]*w[1]);for(const[y,w]of v){if(s.length>=f)break;let A=null,k=null;for(const M of h){const S=p(M,y,w);S.dist<=45&&(!k||S.dist<k.dist)&&(A=M,k=S)}if(A){for(const M of[0,-6,6,-12,12])if(d(A,k.station+M,38))break}}}}function vh(e,t,r,n,i=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],l=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Oa(e,t);if(c.length){let u=18e4;const h=new Map;for(const p of e.crossings){const g=mh(p,t);if(!g)continue;const m=g.x+g.dx*g.length,x=g.z+g.dz*g.length;if(Zo([g.x,g.z],[m,x],r/2+.35,n/2+.35))continue;const b=[g.x.toFixed(3)+","+g.z.toFixed(3),m.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=g.kind||(g.distance=Math.hypot(g.x+m,g.z+x)/2,h.set(b,g))}const d=[...h.values()].sort((p,g)=>p.distance-g.distance||g.kind-p.kind);for(const p of d.slice(0,192)){if((u-=c.length)<0||f.length>=s)break;for(const g of gh(p,c)){const m=g.e.line,x=l.get(m)||[];if((u-=g.e.edges.length*(p.kind===1?2:Math.ceil(g.e.r*2.3)*(p.kind===3?2:1)))<0)break;const b=qi(p,g,r,n,s-f.length);if(!b||x.some(([y,w])=>y<b.end+.1&&w>b.start-.1))continue;x.push([b.start-.1,b.end+.1]),l.set(m,x);const v=g.at-g.e.start;o.push([g.e.x+g.e.dx*v,g.e.z+g.e.dz*v,g.e.dx,g.e.dz]),a&&yi(a,p,g),f.push(...b.pieces)}}}}xh(e,t,r,n,l,a,f,s,o);for(const[c,u]of l)i.set(c,[...i.get(c)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const bh=new it(5398890),yh=new it(12502728),za=new it(3752776),Po=.12,Hn=.24,jo=.31;function wh(e,t,r,n,i,a=bh){const s=[];for(const[h,d]of e){const p=s.at(-1);if(!p){s.push({x:h,z:d,along:0});continue}const g=h-p.x,m=d-p.z,x=Math.hypot(g,m);x<.01||(p.n=[m/x,-g/x],s.push({x:h,z:d,along:p.along+x}))}if(s.length<2)return;const f=s.at(-1).along,l=Math.min(1.5,f/3),o=[],c=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],p=s[h-1]?.n||d.n,g=d.n||p,m=p[0]*g[0]+p[1]*g[1];d.nx=m<-.5?g[0]:(p[0]+g[0])/(1+m),d.nz=m<-.5?g[1]:(p[1]+g[1])/(1+m),o.push([d.x-d.nx*t,d.z-d.nz*t]),c.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:o.concat(c.reverse()),H:Hn});for(let h=1;h<s.length;h++){const d=s[h-1],p=s[h],g=p.along-d.along,m=(b,v,y,w=0,A=0)=>{const k=(b-d.along)/g,M=Math.max(0,Math.min(1,b/l,(f-b)/l));return[d.x+(p.x-d.x)*k+v*(d.nx+(p.nx-d.nx)*k),y===0?0:Po+(y-Po)*M,d.z+(p.z-d.z)*k+v*(d.nz+(p.nz-d.nz)*k),v,b,w,A]},x=b=>n(m(b,-u,Po),m(b,u,Po),m(b,u,0),m(b,-u,0),za);h===1&&x(0),h===s.length-1&&x(f);for(const[b,v,y]of ji(r,d.along,g)){let w=d.along+b*g;const A=d.along+v*g;for(const k of[l,f-l,A])if(!(k<=w||k>A)){n(m(w,t,Hn,t,y),m(w,-t,Hn,t,y),m(k,-t,Hn,t,y),m(k,t,Hn,t,y),a);for(const M of[-1,1]){const S=(z,C,F,P,L)=>n(m(w,z*M,C),m(k,z*M,C),m(k,F*M,P),m(w,F*M,P),L);S(t,Hn,t+.12,jo,za),S(t+.12,jo,u,jo,yh),S(u,jo,u,0,za)}w=k}}}}const Mh=`
  vec2 uv=edgeUV.xy;
  float v=uv.y,kind=edgeUV.w;
  float pixel=max(.001,length(fwidth(edgePos)));
  // Oblique world axes keep the tops and end faces textured too.
  vec2 foliageUV=edgePos.xz+edgePos.y*vec2(.69,-.88);
  float grain=edgeHash(floor(foliageUV*42.))-.5;
  float fine=1.-smoothstep(.012,.064,pixel);
  float closeUp=1.-smoothstep(.055,.36,pixel);
  float speckle=grain*fine;
  vec3 tone;
  if(kind<.5){
    float offset=edgeUV.z+v;
    float kerb=1.-smoothstep(-.025,.002,offset);
    // Square 300 mm blocks, graphite courses and a warm field.
    vec2 p=vec2(uv.x,offset)/.30;
    vec2 joint=abs(fract(p+.5)-.5)*.30;
    vec2 footprint=clamp(fwidth(p)*.30,vec2(.001),vec2(.16));
    vec2 mortar=1.-smoothstep(vec2(.002),.008+footprint*.42,joint);
    float seam=max(mortar.x,mortar.y);
    float variation=edgeHash(floor(p))-.5;
    float accent=max(1.-step(1.,mod(floor(p.x),6.)),1.-step(1.,floor(p.y)));
    vec3 paving=mix(vec3(.43,.38,.32),vec3(.215,.219,.212),mix(.31,accent,closeUp));
    paving*=1.+(.21*variation-.51*seam)*closeUp;
    // Warm tactile strip on the ramp only. Use local metre coordinates
    // and soften individual studs before they become smaller than a pixel.
    if(kind<-.01){
      float ramp=smoothstep(.94,.99,-kind);
      float strip=1.-smoothstep(.14,.16,abs(offset-.44));
      vec2 tile=vec2(uv.x,offset-.29);
      vec2 stud=fract(tile/.06)-.5;
      float dots=(1.-smoothstep(.15,.26,length(stud)))*(1.-smoothstep(.006,.028,pixel));
      float edge=1.-smoothstep(.002,.009,abs(fract(uv.x/.30+.5)-.5)*.30);
      vec3 amber=vec3(.74,.45,.061)*(1.+.17*dots-.21*edge*closeUp+.17*speckle);
      paving=mix(paving,amber,ramp*strip*(1.-smoothstep(.16,.65,pixel)));
    }
    float cut=1.-smoothstep(.002,.013,abs(fract(uv.x+.5)-.5));
    tone=mix(paving,vec3(.47,.46,.43)*(1.-.36*cut*closeUp),kerb);
    // The vertical riser has a constant offset. Light catches only the bevel.
    float face=1.-smoothstep(-.150,-.144,offset);
    float bevel=smoothstep(-.149,-.139,offset)*(1.-smoothstep(-.132,-.122,offset));
    tone*=(1.+.22*speckle)*(1.-.56*face+.13*bevel);
  }else if(kind>9.5){
    // 자연석 석축(#22): 크기가 고르지 않은 막돌(0.4~0.8m)을 가로로 눕혀 어긋나게 쌓은 면. 0.55m 칸마다 돌 하나(보로노이),
    // 돌마다 색이 다르고 가장자리는 둥글게 어두워지며, 줄눈은 그늘처럼 깊다. 멀어지면 줄눈을 흐려 반짝임을 막는다.
    vec2 q=vec2(uv.x,max(0.,v))/.55,cell=floor(q),f=fract(q),near=cell;
    float d1=8.,d2=8.;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 g=vec2(float(i),float(j));
      vec2 o=.1+.8*vec2(edgeHash(cell+g),edgeHash(cell+g+17.31));
      float dd=length((g+o-f)*vec2(1.,1.45));
      if(dd<d1){d2=d1;d1=dd;near=cell+g;}else if(dd<d2)d2=dd;
    }
    float gap=d2-d1;
    float joint=(1.-smoothstep(.035,.10+pixel*3.,gap))*closeUp;
    float bulge=mix(1.,.72+.28*smoothstep(.02,.38,gap),closeUp);
    float rock=edgeHash(near+3.7)-.5,hue=edgeHash(near+9.1)-.5;
    vec3 field=mix(vec3(.47,.44,.39),vec3(.33,.33,.32),.5+rock)+vec3(.03,.015,-.01)*hue*2.;
    tone=field*bulge*(1.+.20*speckle)*(1.-.72*joint)*(.74+.26*smoothstep(-.05,.6,v));
  }else if(kind>7.5){
    // 노출 콘크리트 옹벽(D16): 무채 회백색 + 1.2m 거푸집 수직 이음선 + 폼타이 콘 + 하부 배수공
    float coping=step(8.5,kind);
    float panelSeam=1.-smoothstep(.003,.014+pixel*.16,abs(fract(uv.x/1.2+.5)-.5)*1.2);
    float liftSeam=1.-smoothstep(.003,.012+pixel*.16,abs(fract(max(0.,v)/1.2+.5)-.5)*1.2);
    float panelVar=edgeHash(vec2(floor(uv.x/1.2),floor(max(0.,v)/1.2)))-.5;
    vec2 tieGrid=abs(fract(vec2(uv.x/.6,max(0.,v)/.6)+.5)-.5)*vec2(.6,.6);
    float tieHole=(1.-smoothstep(.012,.024+pixel*.12,length(tieGrid)))*step(.15,v);
    float weepX=abs(fract(uv.x/2.4+.25)-.5)*2.4;
    float weepHole=(1.-smoothstep(.022,.038+pixel*.15,length(vec2(weepX,v-.32))))*step(0.,v);
    float dampBase=1.-smoothstep(-.05,.42,v);
    vec3 conc=mix(vec3(.33,.335,.328),vec3(.39,.395,.385),clamp(.5+panelVar*.9,0.,1.));
    conc*=1.+(.10*panelVar-.30*max(panelSeam,liftSeam*.65)-.38*tieHole-.62*weepHole)*closeUp+.16*speckle;
    conc*=1.-.18*dampBase;
    float capSeam=1.-smoothstep(.003,.014,abs(fract(uv.x/1.2+.5)-.5)*1.2);
    tone=mix(conc,vec3(.42,.425,.415)*(1.+.14*speckle-.28*capSeam*closeUp),coping);
  }else if(kind>6.5){
    float rib=cos((v-.5)*37.);
    tone=vec3(.45,.48,.50)*(.84+.15*rib+.12*speckle);
  }else if(kind>3.5){
    // Staggered, split-face stone courses and honed coping, in metres.
    float pier=step(4.5,kind),coping=step(5.5,kind);
    float base=1.-step(.215,v);
    vec2 size=vec2(mix(.61,.42,pier),.205);
    vec2 tile=uv/size;
    tile.x+=mod(floor(tile.y),2.)*(.5-.5*pier);
    vec2 gap=abs(fract(tile+.5)-.5)*size;
    float joint=1.-smoothstep(.002,.010+pixel*.18,min(gap.x,gap.y));
    float piece=edgeHash(floor(tile))-.5;
    float split=edgeHash(floor(foliageUV*vec2(14.,29.)))-.5;
    vec3 ashlar=mix(vec3(.344,.300,.245),vec3(.245,.241,.226),.5+.9*piece);
    ashlar*=1.+(.42*piece-.54*joint+.14*split)*closeUp+.28*speckle;
    ashlar*=1.-.24*pier-.42*base;
    float seam=1.-smoothstep(.002,.012,abs(fract(uv.x+.5)-.5));
    tone=mix(ashlar,vec3(.212,.209,.194)*(1.+.23*speckle-.48*seam*closeUp),coping);
    tone*=.66+.34*smoothstep(.04,.52,v);
  }else if(kind<1.5){
    float seam=1.-smoothstep(.004,.017,abs(fract(uv.x*.5+.5)-.5));
    tone=vec3(.34,.32,.29)*(1.+speckle*.21-.32*seam*closeUp);
    if(v>1.23)tone*=.73;
  }else if(kind<2.5){
    float agri=step(edgeUV.z,-.01);
    float topH=max(.8,abs(edgeUV.z));
    float curbH=mix(.24,mix(.15,0.,agri),step(1.42,topH));
    float post=abs(fract(uv.x/2.+.5)-.5);
    if(topH>=1.42){
      vec2 meshCell=abs(fract(vec2(uv.x/.05,v/.15)+.5)-.5);
      float rail=min(abs(v-curbH-.035),min(abs(v-topH+.045),abs(v-(curbH+topH)*.52)));
      // Preserve openings when the mesh pitch becomes smaller than a pixel.
      // Keep rails and uprights solid, with a constant screen-space coverage
      // pattern at distance rather than turning a wire fence into a wall.
      vec2 footprint=max(fwidth(uv)/vec2(.05,.15),vec2(.001));
      vec2 wire=1.-smoothstep(vec2(.061,.024)-.5*footprint,vec2(.061,.024)+.5*footprint,meshCell);
      wire=mix(wire,vec2(.122,.048),smoothstep(vec2(.25),vec2(.85),footprint));
      float coverage=1.-(1.-wire.x)*(1.-wire.y);
      float threshold=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));
      if(v>curbH&&v<topH-.03&&post>.018&&rail>.02&&coverage<threshold)discard;
      // 공장·농장 메쉬 휀스는 한국에서 대부분 초록 도장(대책표 D15). 농장용은 조금 더 밝게.
      vec3 wireNear=mix(vec3(.08,.17,.11),vec3(.09,.19,.12),agri);
      vec3 wireFar=mix(vec3(.14,.22,.16),vec3(.15,.24,.17),agri);
      tone=v<curbH?vec3(.33,.33,.31):mix(wireNear,wireFar,1.-closeUp);
    }else{
      float picket=abs(fract(uv.x/.13+.5)-.5);
      if(v>.24&&v<topH-.07&&post>.025&&abs(v-.38)>.026&&picket>.09&&pixel<.14)discard;
      tone=v<.24?vec3(.31,.31,.29):vec3(.065,.086,.089);
      if(v>.24)tone=mix(tone,vec3(.145,.17,.154),1.-closeUp);
    }
  }else{
    // Break up directional streaks on the vertical and top faces.
    foliageUV+=vec2(.052,-.037)*edgeHash(floor(foliageUV.yx*17.));
    float leaves=edgeHash(floor(foliageUV*11.))-.5;
    float clump=edgeHash(floor(foliageUV*1.63))-.5;
    float twig=edgeHash(floor(foliageUV*26.))-.5;
    vec3 shrub=mix(vec3(.054,.107,.043),vec3(.165,.236,.083),smoothstep(.12,1.,v));
    shrub*=1.+.21*clump+.56*leaves*closeUp+.65*twig*fine;
    tone=v<.21?vec3(.225,.211,.189):shrub;
  }
  diffuseColor.rgb*=tone*(1.-.24*edgeRain);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.63,.66,.71),edgeSnow*(kind<.5?.65:.12));
`;function Sh(){const e=new Rn({side:wn}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
edgeUV=edge;edgePos=position;`),n.fragmentShader=`
      varying vec4 edgeUV; varying vec3 edgePos;
      uniform float edgeRain,edgeSnow;
      float edgeHash(vec2 a){
        vec3 p=fract(a.xyx*.1031);
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
    `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Mh)},e}function Qs(e,t,r){if(!e.length)return null;const n=[],i=[];let a=0,s=0;function f(h,d,p){for(const g of[h,d,p])n.push(g[0],g[1],g[2]),i.push(g[3],g[4],g[5],g[6])}function l(h,d,p,g){f(h,d,p),f(p,g,h)}const o=t([0,0]);for(const{a:h,b:d,width:p,kind:g,height:m,agri:x,stone:b,residential:v,dropA:y,dropB:w,side:A,normalA:k,normalB:M,bands:S,backLimit:z}of e){let ce=function(J,we,W,xe,$,Fe){const Pe=Ge=>[[-W,xe],[-W,$],[W,$],[W,xe]].map(([Ze,Je])=>{const _e=Q(Ge,Ze,Je);return _e[6]=Fe,_e}),We=Pe(J),Ie=Pe(we);for(let Ge=0;Ge<4;Ge++){const Ze=(Ge+1)%4;l(We[Ge],We[Ze],Ie[Ze],Ie[Ge])}l(...We),l(...Ie.reverse())},be=function(J){N?N!==2&&l(...J):(l(J[0],J[1],J[3],J[6]),f(J[1],J[2],J[3]),l(J[3],J[4],J[5],J[6]))};const[C,F]=t(h),[P,L]=t(d),I=Math.hypot(P-C,L-F),E=(P-C)/I,T=(L-F)/I,_=p*.5,N=g==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[g],B=N===2?x?-(m??1.5):m??1.31:_,H=J=>{if(!J)return[-T,E];const we=t(J);return[we[0]-o[0],we[1]-o[1]]},Z=H(k),oe=H(M),Q=(J,we,W)=>{const xe=J/I,$=Z[0]*(1-xe)+oe[0]*xe,Fe=Z[1]*(1-xe)+oe[1]*xe;return[C+E*J+$*we,W,F+T*J+Fe*we,J,N?W:we*A,B,N]};if(N?s+=I:a+=I,g==="guardrail"){const J=Math.max(1,Math.ceil(I/5));for(let we=0;we<J;we++)ce(I*we/J,I*(we+1)/J,.065,.45,.77,7);for(let we=.2;we<I;we+=2.5)ce(Math.max(0,we-.065),Math.min(I,we+.065),.055,-.35,.83,7);continue}if(g==="retaining"){const J=m??2,we=r?Math.min(1.65,Math.max(1.05,J*.45)):J,W=r?-1.25:-.45,xe=Math.max(1,Math.ceil(I/4));for(let $=0;$<xe;$++){const Fe=I*$/xe,Pe=I*($+1)/xe;if(b){ce(Fe,Pe,.24,W,we,10);continue}ce(Fe,Pe,.15,W,we,8),ce(Fe,Pe,.175,we,we+.08,9)}continue}if(g==="block"){const J=m??1.18;if(ce(0,I,.105,0,J,4),ce(0,I,.125,J,J+.06,6),J>=1.3&&I>=2.4){const we=Math.max(1,Math.round(I/3.2));for(let W=0;W<=we;W++){const xe=.18+(I-.36)*W/we;ce(xe-.16,xe+.16,.16,0,J+.12,5),ce(xe-.19,xe+.19,.19,J+.12,J+.18,6)}}continue}if(v){const J=g==="hedge",we=m!=null?m-.085:J?1.1:g==="wall"?1.44:1.03;if(ce(0,I,J?.23:.135,0,we,4),ce(0,I,J?.27:.175,we,we+.085,6),m==null&&I>=.5){const W=Math.max(1,Math.round((I-.5)/4.2));for(let xe=0;xe<=W;xe++){const $=.25+(I-.5)*xe/W;if(xe&&I<1.05)break;ce($-.206,$+.206,.206,0,we+.24,5),ce($-.245,$+.245,.245,we+.24,we+.34,6)}}if(!J)continue}const ye=S?.length?Tl(S,I):null,Me=J=>{const we=g==="hedge",W=g==="fence",xe=Math.min(1,y?J:1,w?I-J:1);if(!N){const Ie=ye?.depth(J)??0,Ge=z??_,Ze=Math.min(xe,1-Ie),Je=.126+.144*Ze,_e=[Q(J,(-_-.15)*A,.06),Q(J,(-_-.15)*A,Je-.022),Q(J,(-_-.127)*A,Je),Q(J,(-_-.025)*A,Je),Q(J,-_*A,.126+.124*Ze),Q(J,Ge*A,.126+.124*xe),Q(J,Ge*A,.06)];if(Ie)for(const nt of _e)nt[6]=-Ie;return _e}const $=we?(v?1.49:.94)+.055*Math.sin((C+F+J)*1.7):m??1.31,Fe=we?(v?.22:_)*(.81+.07*Math.sin(C+3*J+F)):_;if(W)return[Q(J,0,0),Q(J,0,$)];const Pe=v?1.185:0,We=v?.2:_;return[Q(J,-We,Pe),Q(J,-Fe,$),Q(J,Fe,$),Q(J,We,Pe)]},de=[0];if(g==="hedge")for(let J=1.6;J<I-.25;J+=1.6)de.push(J);if(!N){const J=Math.min(1,I/2);y&&de.push(J),w&&I-J>de.at(-1)&&de.push(I-J)}if(ye){de.push(...ye.rows),de.sort((J,we)=>J-we);for(let J=de.length-1;J>0;J--)de[J]-de[J-1]<.001&&de.splice(J,1)}de.push(I);let Ue=Me(0);k||be(Ue);for(const J of de.slice(1)){const we=Me(J);for(let W=1;W<we.length;W++)l(Ue[W-1],Ue[W],we[W],we[W-1]);Ue=we}M||be(Ue)}const c=new _t;c.setAttribute("position",new bt(n,3)),c.setAttribute("edge",new bt(i,4)),r?Ko(c,r):c.computeVertexNormals();const u=new Rt(c,Sh());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function kh(e,t,r,n,i,a){const s=e.flat(),f=new Map,l=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(d))return f.get(d);const p=s[u].map((x,b)=>(x+s[h][b])/2);let g=1/0;for(const x of e)g=Math.min(g,Pa(x,p,!0).min);const m=[...p,Math.sqrt(g)];return f.set(d,m),m}function c(u,h,d){for(const[p,g,m]of[u,h,d])n.push(p,r,g),i.push(.105,.109,.102),a.push(m)}for(const[u,h,d]of t){if(s.length>192){c([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const p=o(u,d),g=o(d,h),m=o(h,u);c(l(u),p,m),c(p,l(d),g),c(m,g,l(h)),c(p,g,m)}}function Ah(e,t){e.geometry.setAttribute("bankDistance",new bt(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
creek=vec3(position.xz,bankDistance);`),r.fragmentShader=`varying vec3 creek;
      float creekHash(vec2 cell){
        vec3 h=fract(cell.xyx*vec3(.1031,.1030,.0973));
        h+=dot(h,h.yzx+33.33);
        return fract((h.x+h.y)*h.z);
      }
      float creekNoise(vec2 q){
        vec2 i=floor(q),a=smoothstep(vec2(0.),vec2(1.),fract(q));
        return mix(mix(creekHash(i),creekHash(i+vec2(1,0)),a.x),
          mix(creekHash(i+vec2(0,1)),creekHash(i+vec2(1,1)),a.x),a.y);
      }
      `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 p=creek.xy;
        float fade=1.-smoothstep(.025,.18,max(fwidth(p.x),fwidth(p.y)));
        float bend=creekNoise(p*1.8)-.5;
        float grit=creekNoise(p*11.)-.5;
        float bank=1.-smoothstep(.05,.39,creek.z+.38*bend+.13*fade*grit);
        vec2 gravel=p*vec2(5.2,6.)+vec2(bend,grit)*.64;
        float tone=creekHash(floor(gravel));
        vec2 jitter=vec2(tone,creekHash(floor(gravel)+17.))-.5;
        float stone=1.-smoothstep(.16,.43+.09*tone,length(fract(gravel)-.5-.41*jitter));
        vec3 silt=mix(vec3(.12,.098,.069),vec3(.106,.148,.057),smoothstep(-.3,.35,bend));
        silt+=fade*(stone*(.02+.12*tone)+.055*grit-.022);
        float shine=creekNoise(p*vec2(4.,15.)+bend*2.)-.5;
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.26*bend+.25*fade*shine),silt,bank);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.56,.96,bank);`)}}const kn=.06,ei={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},zh={beach:kn+.001,estate:kn-.02,field:kn-.002,grass:kn,park:kn+.002,wood:kn+.004,water:kn+.006};function $o([e,t],r){let n=!1;for(let i=0,a=r.length-1;i<r.length;a=i++){const[s,f]=r[a],[l,o]=r[i];f>t!=o>t&&e<s+(l-s)*(t-f)/(o-f)&&(n=!n)}return n}function Xn([e,t],r,n,i=!0){for(let a=i?0:1,s=i?r.length-1:0;a<r.length;s=a++){const[f,l]=r[s],o=r[a][0]-f,c=r[a][1]-l,u=Math.max(0,Math.min(1,((e-f)*o+(t-l)*c)/(o*o+c*c||1)));if((e-f-o*u)**2+(t-l-c*u)**2<n*n)return!0}return!1}function Uo(e,{points:t,holes:r},n){return Xn(e,t,n)||$o(e,t)&&!r?.some(i=>i?.length>=3&&$o(e,i)&&!Xn(e,i,n))}function Fo(e,t,r,n,i,a){if(!r.length)return;const s=new _t;s.setAttribute("position",new bt(r,3)),s.setAttribute("color",new bt(n,3)),s.computeVertexNormals();const f=new Qo({vertexColors:!0,roughness:i,side:wn}),l=new Rt(s,f);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Ch(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>on(i,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return ho.union(...r.map(i=>i.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Xi([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Ph(e,t){const[r,n,i,a]=Xi(e.rings),s=t.filter(({box:[f,l,o,c]})=>f<i&&l<a&&o>r&&c>n);if(!s.length)return[e];try{return ho.difference(e.rings,...s.map(f=>f.rings)).map(([f,...l])=>on({points:f,holes:l},o=>o,8192)).filter(Boolean)}catch{return[e]}}function jh(e,t,r,n){const{rings:i}=e;if(!Kn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=r/2+.4,s=n/2+.4;try{return ho.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([l,...o])=>on({points:l,holes:o},c=>c,2048)).filter(Boolean)}catch{return[]}}const zn=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Uh(e,t,r=!1){const n=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=r&&e.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),l=Math.max(...i),o=[];for(let c=Math.floor(Math.min(...n)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=l;u+=a){const h=Math.round(c*487+u),d=[c+zn(h)*2*s-s,u+zn(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((c,u)=>zn(c.seed+31)-zn(u.seed+31));else if(e.kind==="estate"){for(const c of o)c.rank=Math.sqrt(c.d)+zn(c.seed+15)*83;yield*o.sort((c,u)=>c.rank-u.rank)}else yield*o.sort((c,u)=>c.d-u.d)}function Fh({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:a,shore:s,level:f,continuous:l=!1}){const o=new Zn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(W=>W?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return o;const u=W=>yn(W,r,n),h=[],d=[],p=[],g=[],m=[],x=[],b=[],v=[],y=[],w=[],A=[],k=[],M=[],S=[],z=r*Math.PI/180,C=Math.cos(z),F=Math.sin(z),P=[],L=(e.full?.land||e.land||[]).filter(W=>W.kind==="water"&&W.points?.length),I=Ch(e.land||[]).sort((W,xe)=>at(W,n,!0)-at(xe,n,!0)),E=(e.estates||[]).filter(W=>W.points.length<=512).sort((W,xe)=>at(W,n,!0)-at(xe,n,!0)).slice(0,20).map(W=>({...W,kind:"estate"})),T=(e.land||[]).filter(W=>W.kind==="field"&&W.points?.length).map(W=>on(W,u,2048)).filter(Boolean).map(({rings:W})=>({rings:W,box:Xi(W)}));for(const W of[...I,...(e.land||[]).filter(xe=>xe.kind!=="park"),...E]){if(s&&W.kind==="beach"||!Object.hasOwn(ei,W.kind)||!W.points?.length)continue;const xe=on(W,u,2048);if(!xe)continue;const $=W.kind==="water"&&W.ocean===!0;let Fe=jh(xe,$?"ocean":W.kind,i,a);if($&&b.push(W),l&&W.kind==="wood"&&e.coverGrid?.some(Ze=>W.points.every(([Je,_e])=>Je>=Ze.west-.01&&Je<=Ze.east+.01&&_e>=Ze.south-.01&&_e<=Ze.north+.01))){Fe.length&&P.push(W);continue}if(W.kind==="wood"&&T.length&&(Fe=Fe.flatMap(Ze=>Ph(Ze,T))),!Fe.length)continue;const Pe=W.kind==="water",We=new it(W.jimok==="답"?9672540:W.jimok==="과"?9279574:ei[W.kind]),Ie=zh[W.kind]+(W.kind==="field"&&W.jimok?.003:0),Ge=W.kind==="field"?W.rowNormal??hi(W.points):null;for(const{rings:Ze,faces:Je}of Fe){if(Pe&&W.channel){kh(Ze,Je,Ie,k,M,S);continue}const _e=Ze.flat();for(const[nt,ht,$e]of Je)for(const X of[nt,$e,ht]){const[fe,ge]=_e[X];if($){m.push(fe,Ie,ge),x.push(n[0]-C*fe-F*ge,n[1]+F*fe-C*ge);continue}if(W.kind==="beach"){p.push(fe,Ie,ge),g.push(We.r,We.g,We.b);continue}if(!Pe){const ne=n[0]-C*fe-F*ge,ue=n[1]+F*fe-C*ge;d.push(ne,ue,W.kind==="estate"?-1:Ge?W.jimok==="답"?3:W.jimok==="과"?4:2:W.kind==="wood"?1:0),h.push(Ge?ne*Ge[0]+ue*Ge[1]:0)}(Pe?w:v).push(fe,Ie,ge),(Pe?A:y).push(We.r,We.g,We.b)}}(W.kind==="wood"||W.kind==="park"||W.kind==="estate")&&P.push(W)}for(const W of c)P.push(W);const _=()=>{Fo(o,"지도 녹지",v,y,.96);const W=o.getObjectByName("지도 녹지");return W&&W.geometry.setAttribute("cover",new bt(d,3)),W&&W.geometry.setAttribute("rowPhase",new bt(h,1)),_i(o,W)};if(Fo(o,"지도 수면",w,A,.34),Fo(o,"지도 수로",k,M,.56),k.length&&Ah(o.children.at(-1),S),p.length){Fo(o,"지도 해변",p,g,1);const W=o.children.at(-1).material;W.onBeforeCompile=xe=>{xe.vertexShader=`varying vec2 sandPoint;
`+xe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),xe.fragmentShader=`varying vec2 sandPoint;
`+xe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const W=new _t;W.setAttribute("position",new bt(m,3)),W.setAttribute("uv",new bt(x,2));const xe=new Rt(W,Er(o,b,s));xe.name="지도 바다 · 해안선",xe.userData.siteBackdrop=xe.userData.__noGtao=!0,o.add(xe)}if(!P.length)return _(),o;const N=new Set,B=_a(),H=_a(),Z=e.full||e,oe=t.map(W=>({points:[W.a,W.b],radius:W.width/2})),Q=(e.buildings||[]).filter(W=>W.residential&&W.sign&&W.height>=18),ce=[...Z.buildings||[],...e.extra||[]],ye=(Z.land||[]).filter(W=>W.points?.length),Me=[...new Set([...ye,...e.land||[]])].filter(W=>W.kind==="field"&&W.points?.length);let de=0;const Ue=!!(l||c.length),be=Ue?220:96;let J=P.filter(W=>W.kind==="wood").length;for(const W of P){const xe=W.kind==="estate",$=W.kind==="park",Fe=$?48:xe?96:be;let Pe=Fe;if(W.kind==="wood"&&(Pe=N.size+Math.ceil((Fe-N.size)/Math.max(1,J)),J--),!(N.size>=Pe))for(const{p:We,seed:Ie}of Uh(W,n,Ue)){if(N.size>=Pe)break;const Ge=$?1.68+zn(Ie+2)*1.2:xe?1.72+zn(Ie+2)*1.28:1.8+zn(Ie+2)*1.55;if(xe){if(de>=48)break;if(!Q.some(_e=>{const nt=at(_e,We,!0);return nt>16&&nt<361})||ye.some(_e=>Uo(We,_e,Ge)))continue}if(N.has(Ie)||!$o(We,W.points)||Xn(We,W.points,Ge)||W.holes?.some(_e=>$o(We,_e)||Xn(We,_e,Ge))||Me.some(_e=>Uo(We,_e,Ge))||L.some(_e=>Uo(We,_e,Ge))||ce.some(_e=>Uo(We,_e,Ge))||oe.some(_e=>Xn(We,_e.points,_e.radius+(xe?Ge:.4),!1))||Z.roads?.some(_e=>Xn(We,_e.points,Ge+(_e.width||5)/2+.5,!1)))continue;const[Ze,Je]=u(We);if(!(Math.abs(Ze)<i/2+Ge+1&&Math.abs(Je)<a/2+Ge+1)){if(N.add(Ie),xe){de++;const[_e,nt]=We,ht=($e,X)=>{const fe=_e+X*Ge*Math.cos($e),ge=nt+X*Ge*Math.sin($e),[ne,ue]=u([fe,ge]);v.push(ne,kn-.008,ue),y.push(.14,.21,.075),d.push(fe,ge,-2-X),h.push(0)};for(let $e=0;$e<10;$e++)ht(0,0),ht(($e+1)*Math.PI/5,1),ht($e*Math.PI/5,1)}wc($||l&&!xe?B:H,Ze,Je,Ge,Ie,r*Math.PI/180,W.kind==="wood",f?.(Ze,Je)??0)}}}const we=_();return Na(o,"공원 조경 · 위치 추정",B,we),Na(o,"수림 표현 · 위치 추정",H,we),o}const Ih=.076;function Bh(e){let t=0,r=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const s=e[i][0]-e[a][0],f=e[i][1]-e[a][1],l=Math.hypot(s,f);if(l>t){t=l;const o=s<0||s===0&&f<0?-1:1;r=s*o/l,n=f*o/l}}return[r,n]}function Ga(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,s),i=Math.max(i,s);return[t,r,n,i]}function Rh(e,t,r,n,i){const{rings:a}=e,[s,f,l,o]=Ga(a[0]),c=[];if(t>0&&r>0&&Kn(a[0],t,r,a.slice(1))){const u=t/2+.4,h=r/2+.4;c.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=l||u.t<=f||u.b>=o||c.push(u.rings);for(const u of i)u.r<=s||u.l>=l||u.t<=f||u.b>=o||c.push(u.rings);if(!c.length)return[e];try{return ho.difference(a,...c).map(([h,...d])=>on({points:h,holes:d},p=>p,2048)).filter(Boolean)}catch{return[e]}}const Dh=`
  float pixel=max(length(fwidth(groundUV)),.001);
  float grit=1.-smoothstep(.009,.044,pixel);
  float aggregate=mottling-(pores-.5)*.25*(1.-grit);
  vec2 chipUV=mat2(.847,.531,-.531,.847)*groundUV;
  float fleck=(hashSite(floor(chipUV*97.+pores*.31))-.5)*(1.-smoothstep(.003,.014,pixel));
  float chips=(noiseSite(chipUV*16.4)-.5)*(1.-smoothstep(.022,.105,pixel));
  float patina=noiseSite(groundUV*.07+vec2(9.4,-6.1));
  float filtered=1.-smoothstep(.25,1.1,pixel);
  aggregate=.5+(aggregate-.5-.15*(pores-.5)*grit)*filtered+.75*fleck+.68*chips;

  float u=vParking.x,v=vParking.y,halfU=vParking.z,rawV=vParking.w;
  float halfV=abs(rawV);
  float aaU=max(.014,fwidth(u)*.55);
  float aaV=max(.014,fwidth(v)*.55);
  float paint=0.,stopper=0.;

  float nStalls=floor((2.*halfU)/2.5);
  float spanU=nStalls*1.25;
  if(nStalls>=2. && abs(u)<=spanU+.12){
    float localU=u+spanU;
    float cellU=mod(localU,2.5);
    float distDiv=min(cellU,2.5-cellU);
    float inSpanU=1.-smoothstep(spanU+.05-aaU,spanU+.08+aaU,abs(u));
    float divLine=clamp((.065+aaU-distDiv)/(2.*aaU),0.,min(1.,.065/aaU))*inSpanU;
    float inStallCenter=1.-smoothstep(.68-aaU,.74+aaU,abs(cellU-1.25));

    if(rawV>.05){
      // 양열 맞대기 주차칸(5.0m + 5.0m = 10.0m) + 6.0m 주행 통로 = 16.0m 주기 (주차장법 시행규칙 제3조 일반형 2.5×5.0m).
      float nBays=max(1.,floor((2.*halfV+6.)/16.));
      float totalV=nBays*16.-6.;
      float vRel=v+.5*totalV;
      if(vRel>=-.1 && vRel<=totalV+.1){
        float bayV=mod(max(0.,vRel),16.);
        float inBay=(1.-smoothstep(10.-aaV,10.+aaV,bayV))*smoothstep(-aaV,aaV,vRel)*(1.-smoothstep(totalV-aaV,totalV+aaV,vRel));
        if(inBay>.001){
          float spineDist=abs(bayV-5.);
          float spine=clamp((.065+aaV-spineDist)/(2.*aaV),0.,min(1.,.065/aaV))*inSpanU;
          float mouthDist=min(bayV,abs(10.-bayV));
          float mouthTick=clamp((.06+aaV-mouthDist)/(2.*aaV),0.,min(1.,.06/aaV))*(1.-smoothstep(.32-aaU,.38+aaU,distDiv))*inSpanU;
          paint=max(divLine,max(spine,mouthTick))*inBay;
          float stopDist=abs(spineDist-.78);
          stopper=inBay*inStallCenter*(1.-smoothstep(.075-aaV,.095+aaV,stopDist))*step(.5,float(nStalls>=2.));
        }
      }
    }else if(rawV<-.05){
      // 단열 주차칸(5.0m) + 주행 통로
      float vRel=v+halfV;
      float inRow=smoothstep(-aaV,aaV,vRel)*(1.-smoothstep(5.-aaV,5.+aaV,vRel));
      if(inRow>.001){
        float backLine=clamp((.065+aaV-abs(vRel-.065))/(2.*aaV),0.,min(1.,.065/aaV))*inSpanU;
        float mouthTick=clamp((.06+aaV-abs(5.-vRel))/(2.*aaV),0.,min(1.,.06/aaV))*(1.-smoothstep(.32-aaU,.38+aaU,distDiv))*inSpanU;
        paint=max(divLine,max(backLine,mouthTick))*inRow;
        stopper=inRow*inStallCenter*(1.-smoothstep(.075-aaV,.095+aaV,abs(vRel-.82)));
      }
    }
  }
  float fadeMark=1.-smoothstep(.28,1.15,max(aaU,aaV));
  paint*=clamp(.90+.22*(aggregate-.5),.68,.98)*fadeMark;
  stopper*=fadeMark;

  diffuseColor.rgb*=.97+.44*(aggregate-.5)+.15*(patina-.5);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.21,.22),stopper*.82);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.89,.84),paint);
  float damp=siteWet*clamp(.78+.36*(patina-.5),.55,1.);
  diffuseColor.rgb*=1.-damp*.35;
  float dusting=siteSnow*smoothstep(.24,.78,aggregate+.20*(patina-.5));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.68,.74),dusting*(1.-paint*.35));
`;function Lh(){const e={value:0},t={value:0},r={value:0},n=new Qo({color:4671820,roughness:.95,side:wn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
varying vec3 sitePos;
varying vec4 vParking;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sitePos=position;
vParking=parking;`),i.fragmentShader=`
      varying vec3 sitePos;
      varying vec4 vParking;
      uniform float siteNight,siteWet,siteSnow;
      float hashSite(vec2 a){
        vec3 p=fract(a.xyx*.1031);
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float noiseSite(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hashSite(i),hashSite(i+vec2(1,0)),f.x),
          mix(hashSite(i+vec2(0,1)),hashSite(i+vec2(1,1)),f.x),f.y);
      }
    `+i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 groundUV=sitePos.xz;
      float pores=hashSite(floor(groundUV*29.));
      float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
      ${Dh}
    `)},n}function Eh({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],f=[];for(const x of s){if(!x?.points?.length||x.size)continue;const b=on(x,t,512);if(!b)continue;const[v,y,w,A]=Ga(b.rings[0]);f.push({rings:b.rings,l:v-.2,b:y-.2,r:w+.2,t:A+.2})}const l=[],o=[],c=[];let u=0,h=0;const d=new Set;for(const x of a.slice(0,64)){const b=on(x,t,2048);if(!b)continue;const v=b.rings[0],y=Math.abs(Ot(v))/2;if(y<28)continue;const[w,A,k,M]=Ga(v),S=[Math.round((w+k)*2),Math.round((A+M)*2),Math.round(y/4)].join(":");if(d.has(S))continue;d.add(S);let[z,C]=Bh(v),F=-C,P=z,L=1/0,I=-1/0,E=1/0,T=-1/0;for(const[de,Ue]of v){const be=de*z+Ue*C,J=de*F+Ue*P;L=Math.min(L,be),I=Math.max(I,be),E=Math.min(E,J),T=Math.max(T,J)}if(T-E>I-L){[z,C,F,P]=[F,P,-z,-C],L=1/0,I=-1/0,E=1/0,T=-1/0;for(const[de,Ue]of v){const be=de*z+Ue*C,J=de*F+Ue*P;L=Math.min(L,be),I=Math.max(I,be),E=Math.min(E,J),T=Math.max(T,J)}}const _=I-L,N=T-E,B=(L+I)*.5,H=(E+T)*.5,Z=Math.max(0,_*.5-1.05),oe=Math.max(0,N*.5-1.05),Q=N>=13.5&&_>=5.5?2:N>=6.2&&_>=5?1:0,ce=Q===2?oe:Q===1?-oe:0,Me=Rh(b,r,n,f,c).filter(de=>Math.abs(Ot(de.rings[0]))/2>=18);if(Me.length){c.push({rings:b.rings,l:w,b:A,r:k,t:M}),u++;for(const de of Me)h+=Math.abs(Ot(de.rings[0]))/2;for(const de of Me){const Ue=de.rings.flat();for(const[be,J,we]of de.faces)for(const W of[be,we,J]){const[xe,$]=Ue[W],Fe=xe*z+$*C-B,Pe=xe*F+$*P-H;l.push(xe,Ih,$),o.push(Fe,Pe,Z,ce)}}}}if(!l.length)return null;const p=new _t;p.setAttribute("position",new bt(l,3)),p.setAttribute("parking",new bt(o,4)),i?Ko(p,i):p.computeVertexNormals();const g=Lh(),m=new Rt(p,g);return m.name="지도 주차장",Object.assign(m.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),m.receiveShadow=!0,m}function _h({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:f}){const l=Mf({terrain:a,data:e,bearing:t,offset:r,w:n,d:i,connected:s}),o=new Zn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),h=Math.sin(c),d=O=>yn(O,t,r),p=tf(),g=[],m=nh(f);let x=!1,b=!1;const v=[];function y(){if(m.show(x),b)for(const O of v)O.visible=!1}const w=l?.connected?_r(e,a):null,{visual:A,junctions:k}=Ea(e),M=new Map,S=vh(A,d,n,i,k,M),z=[],C=Pi(A,d,n,i,r,M,a,z),F=Fh({data:A,edges:C,bearing:t,offset:r,w:n,d:i,shore:w,level:l,continuous:!!l?.connected});if(o.add(F),l)for(const O of F.children)(O.name==="지도 녹지"||O.name==="지도 해변"||O.name==="지도 수로")&&Ko(O.geometry,l);const P=Eh({data:A,project:d,w:n,d:i,level:l});P&&o.add(P);const L=new Map,I=[],E=new Map;function T(O){return L.has(O)||L.set(O,{pos:[],rgb:[],attr:[]}),L.get(O)}function _(O,ae,he,R,U){for(const Y of[ae,he,R])O.pos.push(Y[0],Y[1],Y[2]),O.attr.push(Y[3]||0,Y[4]||0,Y[5]||0,Y[6]||0);for(let Y=0;Y<3;Y++)O.rgb.push(U.r,U.g,U.b)}function N(O,ae,he,R,U,Y){_(O,ae,he,R,Y),_(O,R,U,ae,Y)}let B=oh,H=0,Z=0,oe=0,Q=0,ce=0;const ye=e.extra?[...e.buildings,...e.extra]:e.buildings,Me=Eu(ye,O=>{const ae=on(O,d);if(!ae)return!1;const{rings:he}=ae;return!Kn(he[0],n,i,he.slice(1))||!O.size&&is(he,n,i)}),de=na(e),Ue=(e.land||[]).filter(O=>O.kind==="field"&&O.points?.length&&["전","답","과"].includes(O.jimok)),be=Fr(ye,e.shops),J=Ou(ye,Ue,e.industrialZones,be),we=qu(e.roads||[],d),W=[],xe=l?.connected?e.distantBuildings:null;let $=0;function Fe(O,ae){for(let he=0;he<O.length+(ae?.length||0);he++){const R=he>=O.length,U=R?ae[he-O.length]:O[he];if(!R&&Me.has(U))continue;const Y=on(U,d);if(!Y)continue;const{rings:K,faces:ie}=Y;if(Kn(K[0],n,i,K.slice(1))){if(U.roofEvidence)continue;if(R||U.size||!is(K,n,i)){!R&&!U.size&&oe++;continue}}const re=K[0].reduce(([tt,st],[dt,xt])=>[tt+dt,st+xt],[0,0]),Ce=be.get(U),ze=Ce?.length&&!U.residential&&!U.industrial,Be=U.estimated&&!U.explicitHeight&&!U.registryHeight&&U.floors&&U.height===U.floors*3,De=!U.building&&U.landmark?.category==="school"&&!U.residential&&U.industrial!==!0&&(!U.useGroup||["school","unknown"].includes(U.useGroup)),Ne=U.building==="house"?2.8:U.building==="greenhouse"?3.1:U.building==="barn"?3.8:U.building==="religious"?4.2:De||U.building==="school"?3.6:ze||U.building==="retail"?3.5:3;let le=U.industrial&&U.floors===1&&U.estimated&&!U.registryHeight&&!U.explicitHeight?Math.max(6,U.height):Be?Ne*U.floors:Math.min(R?650:400,Math.max(2,Number(U.height)||7));const Se=T(U.roofEvidence?"aerial-halls":R?"skyline":Math.round(Math.atan2(re[0],re[1])*12/Math.PI));let Ye=l?l(re[0]/K[0].length,re[1]/K[0].length):0;const Ke=K[0],ft=Ke.reduce((tt,st,dt)=>{const xt=Ke[(dt+1)%Ke.length];return Math.max(tt,Math.hypot(st[0]-xt[0],st[1]-xt[1]))},0),Te=Math.abs(Ot(K[0]))/2,rt=!!(e?.industrialZones?.length&&U.points?.length&&e.industrialZones.some(tt=>at(tt,U.points[0],!0)===0)),j=!R&&l?.connected&&Uu(U,Te,ft,rt||de==="industrial",ze);j&&(le=j);const D={mesh:{visible:!0},start:Se.pos.length/3,rings:K,H:le+Ye,base:Ye};(Se.parts??=[]).push(D),!R&&!U.roofEvidence&&E.set(U,D);const{kind:V,seed:ee,pitch:te,levels:me,ux:ve,uy:Le,shell:q,roof:se,accent:pe,design:ke,hall:Ae}=Jc(U.points,le,U);D.use=ze?Xe.shop:Gl(U,le,{kind:V,levels:me,hall:Ae,district:de,area:Te,span:ft,inIndustrialZone:rt,crops:R?null:Ue}),De&&(D.use===Xe.factory||D.use===Xe.warehouse)&&(D.use=Xe.school);const je=D.use===Xe.barn&&J.has(U);je&&(D.use=Xe.greenhouse);const Re=!!ke||!!U.levels||!!U.sign&&U.residential===!0&&le>=18,et=D.use===Xe.house&&Ol(U);D.brickHouse=et;const{shell:ot,roof:Ve}=$c(D.use,ee,q,se,Re,et);if(D.use===Xe.other&&U.official&&U.useGroup==="office"&&!Re&&(D.wallPaint=12),l?.connected&&!R&&!U.size&&!U.roofEvidence&&(D.use===Xe.factory||D.use===Xe.warehouse||De&&D.use===Xe.school)){!De&&(rt||de==="industrial")&&(le=Iu(U,le,Te));const tt=U.estimated&&!U.explicitHeight&&!U.registryHeight&&(U.floors===1||U.floors===2)&&le>=4&&!U.holes?.length;Ye=Fu(l,K,Ye,le,tt),D.hallPlinth=!0,D.base=Ye,D.H=Ye+le}const Qe=R?null:Gu(K[0],we);Ce&&Qe&&!U.industrial&&!U.residential&&W.push({...Qe,project:d,base:Ye,height:le-.23,levels:me,shops:Ce,owner:D});const qe=new it(ot),Ee=new it(Ve),lt=qe.clone().multiplyScalar(.68),mt=K.flat(),ct=V===4||D.use===Xe.factory||D.use===Xe.warehouse||D.use===Xe.barn,yt=-ve*u+Le*h,vt=-ve*h-Le*u,Mt=tt=>{const[st,dt]=mt[tt],xt=st-mt[0][0],Bt=dt-mt[0][1];return[st,le,dt,(xt*yt+Bt*vt)/(ct?.72:3.6),(-xt*vt+Bt*yt)/5,ct?-2:-1,ee]},Dt=U.estimated!==!1,Gt=[Xe.house,Xe.factory,Xe.warehouse,Xe.religious,Xe.greenhouse,Xe.barn].includes(D.use),qt=U.roofFallback===!0,an=!!(U.registryHeight||U.explicitHeight);let gt=(je||U.roof!=="flat"||qt)&&(je||U.industrial||U.building||qt&&Gt||l?.connected&&(Ae>0||Gt))&&!R&&!U.size&&Dt&&K.length===1&&(me<=2||D.use===Xe.religious&&me<=3)&&Oi(mt,D.use,le,je);if(gt&&an&&(je||D.use===Xe.greenhouse)&&(gt=null),gt&&an){const tt=Math.min(gt.rise,Math.max(0,le-2));tt<.15?gt=null:(gt={...gt,rise:tt},le-=tt)}const Nt=!!(gt&&an),Xt=gt&&D.use===Xe.greenhouse&&me===1&&(je||!U.roof);if(Xt){if(l){const st=(dt,xt)=>-l(dt,xt);st.connected=l.connected;for(let dt=0;dt<mt.length;dt++)Ye=Math.max(Ye,-Yo(st,...mt.at(dt-1),...mt[dt]));D.base=Ye,D.H=Ye+le}const tt=[0,1,2,3].map(st=>Mt((st+gt.i)%4));Hu(tt,gt.rise,(...st)=>N(Se,...st,Ee),st=>{D.H+=gt.rise,Nt&&(D.H=Ye+le+gt.rise),D.roof={block:U,end:Se.pos.length/3,original:Ee};for(const dt of st)_(Se,...dt.map(xt=>xt.slice(0,3)),qe)})}else if(gt){const[tt,st,dt,xt]=[0,1,2,3].map(zt=>Mt((zt+gt.i)%4)),Bt=(zt,Mn)=>zt.map((_n,Yt)=>Yt===1?le+gt.rise:(_n+Mn[Yt])/2),Pt=Bt(tt,st),jt=Bt(dt,xt);N(Se,tt,Pt,jt,xt,Ee),N(Se,Pt,st,dt,jt,Ee),D.H+=gt.rise,Nt&&(D.H=Ye+le+gt.rise),D.roof={block:U,end:Se.pos.length/3,original:Ee};const ut=zt=>zt.slice(0,3);_(Se,ut(tt),ut(st),ut(Pt),qe),_(Se,ut(dt),ut(xt),ut(jt),qe)}else{!R&&!U.size&&!U.roofEvidence&&(D.use===Xe.factory||D.use===Xe.warehouse)&&l?.limitRoof?.(K,Ye+le);for(const[tt,st,dt]of ie)_(Se,Mt(tt),Mt(dt),Mt(st),Ee);!R&&!U.size&&(D.roof={block:U,end:Se.pos.length/3,original:Ee})}const Pn=!R&&U.residential&&le>=18&&K.length===1&&B>0&&ih({ring:K[0],H:le,U:yt,V:vt,shell:qe,roof:Ee,quad:(...tt)=>N(Se,...tt),budget:B});if(Pn&&(B-=Pn.quads),!R)for(const tt of K)g.push({pts:tt,H:le,owner:D});const ia=!R&&U.sign?Dc(K[0],yt,vt):null;for(const tt of K)for(let st=0,dt=tt.length-1;st<tt.length;dt=st++){const[xt,Bt]=tt[dt],[Pt,jt]=[tt[st][0]-xt,tt[st][1]-Bt],ut=Math.hypot(Pt,jt);if(ut<1e-6)continue;const zt=tt===K[0]&&st===Qe?.i,Mn=D.use===Xe.factory||D.use===Xe.warehouse||D.use===Xe.barn,_n=we.length||!Ae?zt:tt===K[0]&&Pt*yt+jt*vt<-.8*Ae,Yt=(U.industrial===!0||["factory","warehouse","barn"].includes(U.building)||(rt||de==="industrial")&&!U.residential&&ut>=9)&&!U.holes?.length,hn=(le-.23)/Math.max(1,me),Kt=Mn&&_n&&!R&&ut>=6&&le>=3&&(me===1&&Ae>0||Yt&&me<=2&&hn>=2.7),sn=Mn?4.6:D.use===Xe.greenhouse?3.2:D.use===Xe.shop?3.3:D.use===Xe.religious?3.8:3.55,jn=R?Math.max(1,Math.round(ut/te)):Kt?Math.max(ut>=6?3:1,2*Math.floor(ut/sn/2)+1):D.use===Xe.house?zt?Math.min(4,Math.max(1,Math.round(ut/4.2))):Math.max(1,Math.min(2,Math.floor(ut/6.5))):Math.max(1,Math.round(ut/(zt?sn:sn*1.4))),Un=Kt?6+Math.min(.86,4.2/hn):V+.1+.8*((ee+(st+1)*.61803398875)%1),Fn=(Lt,$t,Nn)=>[xt+Lt*Pt,$t,Bt+Lt*jt,Lt*jn-(Kt||zt&&D.use===Xe.shop?Math.floor(jn/2):0),$t*me/(R?le:le-.23),Nn,ee],dn=(Lt,$t,Nn,Qn)=>N(Se,Fn(0,Lt,Qn),Fn(1,Lt,Qn),Fn(1,$t,Qn),Fn(0,$t,Qn),Nn);if(!R&&(U.levels||U.sign&&le>=18)&&tt===K[0]){const Lt=new it(pe??7049602),$t=new it(10197902),Nn=Xo(ut);if(Nn<16&&(!U.housingFloors||Math.abs(Pt*yt+jt*vt)<ut*.4)){if(dn(0,3,$t,0),dn(3,le-.23,qe,0),ia?.has(st)){const Ft=o.children.length;m.add(o,D,U.sign,xt,Bt,Pt,jt,le,ke),o.children.length>Ft&&v.push(o.children[Ft])}const rn=(Ft,Jt)=>[xt+Ft*Pt-jt*.04/ut,Jt,Bt+Ft*jt+Pt*.04/ut],Ut=ke?.stripe??.24,Zt=le*(ke?.rise??1)-.23,pn=(Ft,Jt,eo,ln,Tn)=>N(Se,rn(Ft,eo),rn(Jt,eo),rn(Jt,ln),rn(Ft,ln),Tn);pn(.025,Ut,3,Zt,Lt),ke&&(pn(Ut+.01,Ut+.027,3,le-.23,lt),pn(.86,.98,3,Math.min(.39*le,15),Lt),.13*le>3&&pn(Ut+.027,.86,3,Math.min(.13*le,5.5),$t))}else if(Nn<6)dn(0,le-.23,qe,ut>=2.1?Un:0);else{const rn=Math.max(1,Math.round((ut+1e-9)/12)),Ut=(Zt,pn,Ft,Jt)=>[xt+Zt*Pt-Ft*jt/ut,pn,Bt+Zt*jt+Ft*Pt/ut,Zt*rn*3,pn*me/(le-.23),Jt,ee];for(let Zt=0;Zt<rn;Zt++){const pn=Zt/rn,Ft=(Zt+1/3)/rn,Jt=(Zt+1)/rn,eo=(ln,Tn,es,ts,Yi,po)=>N(Se,Ut(ln,es,Tn,po),Ut(ts,es,Tn,po),Ut(ts,le-.23,Tn,po),Ut(ln,le-.23,Tn,po),Yi);eo(pn,0,0,Ft,Lt,Un),eo(Ft,.57,0,Jt,qe,Un);for(const ln of[Ft,Jt])N(Se,Ut(ln,0,0,0),Ut(ln,0,.57,0),Ut(ln,le-.23,.57,0),Ut(ln,le-.23,0,0),lt);N(Se,Ut(Ft,le-.23,0,0),Ut(Jt,le-.23,0,0),Ut(Jt,le-.23,.57,0),Ut(Ft,le-.23,.57,0),Ee)}}}else{const Lt=U.residential&&le>=18&&Xo(ut)<=16&&Math.abs(Pt*yt+jt*vt)<.2*ut,$t=!R&&!Lt&&ut>2&&le>=2.6&&le<3.5&&D.use!==Xe.other&&(!Ae||D.use===Xe.house||D.use===Xe.shop||D.use===Xe.greenhouse||D.use===Xe.barn);$t&&(D.low??=[]).push(Se.pos.length/3),(zt||Kt)&&(D.front??=[]).push(Se.pos.length/3),dn(0,R?le:le-.23,qe,!Lt&&ut>2&&(le>=3.5||(Ae>0||$t)&&!R)?Un:0)}R||(Pn?dn(le-.23,le+Pn.rise,qe,0):dn(le-.23,le,lt,0))}if(l){for(let tt=D.start*3+1;tt<Se.pos.length;tt+=3)Se.pos[tt]+=Ye;for(const tt of K)for(let st=0;st<tt.length;st++){const[dt,xt]=tt.at(st-1),[Bt,Pt]=tt[st],jt=Math.ceil(Math.hypot(Bt-dt,Pt-xt)/(R?16:6));let ut=dt,zt=xt;for(let Mn=1;Mn<=jt;Mn++){const _n=Mn/jt,Yt=dt+(Bt-dt)*_n,hn=xt+(Pt-xt)*_n,Kt=Yo(l,ut,zt,Yt,hn)-.2;if(Kt<Ye-.2){const sn=Xt||D.hallPlinth?Math.max(Kt,Ye-.32):Kt;if(N(Se,[ut,sn,zt],[Yt,sn,hn],[Yt,Ye,hn],[ut,Ye,zt],lt),sn>Kt){const jn=(Un,Fn,dn)=>[Un,Fn,dn,Math.hypot(Un-dt,dn-xt),sn-Fn,0,-1];N(Se,jn(ut,Kt,zt),jn(Yt,Kt,hn),jn(Yt,sn,hn),jn(ut,sn,zt),lt)}}ut=Yt,zt=hn}}}D.end=Se.pos.length/3,!U.roofEvidence&&(R?$++:U.size?Z++:H++)}}Fe(ye,xe);const Pe=T("roads");for(const O of e.roads){const ae=Eo(O);let he;for(const R of O.points){const U=d(R);if(he&&Zo(he,U,n/2+ae,i/2+ae)){O.bridge===!0?ce++:Q++;break}he=U}}const We=[];for(const O of A.roads){const{paving:ae,curb:he,margin:R}=p.startRoad(O,Pe.pos.length/3),U=O.points.map(d),Y=Eo(O);if(O.bridge===!0){wh(U,Y,k.get(O),(...re)=>N(Pe,...re),g,ae);continue}const K=Ui(U,Y+R);let ie=0;for(let re=1;re<U.length;re++){const[Ce,ze]=U[re-1],[Be,De]=U[re],Ne=Be-Ce,He=De-ze,le=Math.hypot(Ne,He);if(le<.01)continue;const Se=(Ke,ft,Te,rt=0,j=0)=>{const D=K[re-1],V=K[re],ee=He/le,te=-Ne/le;return[Ce+Ne*Ke+ft*((D?.[0]??ee)*(1-Ke)+(V?.[0]??ee)*Ke),Te,ze+He*Ke+ft*((D?.[1]??te)*(1-Ke)+(V?.[1]??te)*Ke),ft,ie+le*Ke,rt,j]},Ye=O.roadClass==="path"?.106:.12;for(const[Ke,ft,Te]of[[Y+R,.087,he],[Y,Ye,ae]]){const rt=Ke===Y?Y:0;for(const[j,D,V]of rt?ji(k.get(O),ie,le):[[0,1,0]]){if(V&&rt&&le*(D-j)>=9&&O.width>=4.5&&O.width<=8&&!O.lanes){const ee=O.points[re-1],te=O.points[re],me=ve=>[ee[0]+ve*(te[0]-ee[0]),ee[1]+ve*(te[1]-ee[1])];We.push({first:Pe.pos.length/3,line:O,a:me(j),b:me(D)})}N(Pe,Se(j,Ke,ft,rt,V),Se(j,-Ke,ft,rt,V),Se(D,-Ke,ft,rt,V),Se(D,Ke,ft,rt,V),Te)}for(const j of re===1?[0,1]:[1]){if(K[re-1+j])continue;const D=V=>[Ce+Ne*j+Ke*Math.cos(V*Math.PI/6),ft-.009,ze+He*j+Ke*Math.sin(V*Math.PI/6)];for(let V=0;V<12;V++)_(Pe,Se(j,0,ft-.009),D(V),D(V+1),Te)}}ie+=le}}for(const{line:O,tris:ae}of dc(A.roads,d)){const{paving:he}=p.startRoad({...O,lanes:1,width:3},Pe.pos.length/3);for(const[R,U,Y]of ae)_(Pe,R,U,Y,he)}if(S.length){p.startRoad({surface:"asphalt"},Pe.pos.length/3);const O=new it(15329503);for(const[ae,he,R,U]of S)N(Pe,ae,he,R,U,O)}function Ie(){for(const[O,ae]of L){if(!ae.pos.length)continue;const he=new _t;if(he.setAttribute("position",new bt(ae.pos,3)),he.setAttribute("color",new bt(ae.rgb,3)),he.computeVertexNormals(),he.setAttribute("street",new bt(ae.attr,4)),O!=="roads"){const U=new Uint8Array(ae.pos.length/3);for(const Y of ae.parts){const K=Y.brickHouse?80:0;U.fill((Y.wallPaint??Y.use)+K,Y.start,Y.end);for(const ie of Y.low||[])U.fill(Y.use+20+K,ie,ie+6);for(const ie of Y.front||[])U.fill(U[ie]+40,ie,ie+6)}he.setAttribute("facadeUse",new si(U,1))}O==="roads"&&(p.bindRoads(he),l&&Ko(he,l));const R=new Rt(he,O==="roads"?p.road:p.wall);R.userData.siteBackdrop=!0,R.userData.__noGtao=!0,R.receiveShadow=!0,o.add(R),ae.mesh=R,O==="skyline"&&(R.name="원경 건물"),O!=="roads"&&I.push({mesh:R,parts:ae.parts,far:O==="skyline",outside:!1})}L.clear()}Ie();const Ge=I.length,Ze=g.length,Je=Qs(C,d,l);Je&&o.add(Je);const _e=Qs(z,d,l);_e&&(_e.visible=!1,_e.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(_e));const nt=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],ht=tn-Math.max(Math.abs(r[0]),Math.abs(r[1]));let $e,X,fe;function ge(O){if(fe===O)return;fe=O;const ae=Cu(O,r),he=Pe.mesh?.geometry.attributes.roadInfo;let R=!1,U=0;if(he)for(const Y of We){const K=ae&&Pu(ae,Y.line,Y.a,Y.b);if(K&&U++,!!K!=!!Y.active){Y.active=!!K,R=!0;for(let ie=Y.first;ie<Y.first+6;ie++)he.setXYZ(ie,he.getX(ie),K?2:0,K?1:0)}}R&&(he.needsUpdate=!0),X&&(X.removeFromParent(),X.geometry.dispose(),X.material.dispose(),X=null),ae&&(X=zu(ju(ae,e,d,n,i),l)),X&&o.add(X),o.userData.aerialPaint=U,o.userData.aerialCars=X?.userData.count||0}const ne=Di(g,F.userData.treeShadows,l);if(ne&&l){const O=ne.mesh.geometry;ne.mesh.geometry=Qa(O,l,!0),O.dispose()}ne&&o.add(ne.mesh);const ue=eh(o,W);return{group:o,shore:w,count:H,distantCount:$,illustrated:Z,omitted:oe,cutRoads:Q,cutBridges:ce,walls:g,level:l,setAerial(O,ae,he){const R=I.splice(Ge);for(const{mesh:Y}of R)Y.removeFromParent(),Y.geometry.dispose();if(g.length=Ze,O&&de==="industrial"&&ae?.near){const Y=Lu(ae.near,e,r);Y.length&&(Fe(Y,null),Ie())}o.userData.inferredHalls=I[Ge]?.parts.length||0,(R.length||o.userData.inferredHalls)&&($e=null,ne?.refresh());const U=O&&ae?.near?Array.isArray(he)?he:Ka(ae.near,e.roads,r):[0,0];Wu(I,O?ae:null,U),ge(O?ae?.near:null),p.setAerial(O),b=O===!0,y()},baseAt:(O,ae,he)=>E.get(O)?.base??l?.(ae,he)??0,displayed:O=>!!E.get(O)?.mesh?.visible,lighting(O){F.userData.applyWater?.(O),F.userData.applySeason?.(O),P?.material.userData.apply?.(O),Je?.material.userData.weather(O.weather),_e?.material.userData.weather(O.weather),p.apply(O),x=O.night;const ae=O.sun;ne?.paint(O.weather,O.night,ae?.dir?{dir:[-ae.dir[0],ae.dir[1],ae.dir[2]]}:ae,O.season)},update(O,ae=!1){_e&&(_e.visible=ae);const he=n/2-O.position.x,R=O.position.z-i/2,U=O.position.y;if(!$e||$e.x!==he||$e.z!==R||$e.h!==U||$e.walking!==ae){$e={x:he,h:U,z:R,walking:ae};let Y=!1;for(const K of I)if(K.far){const ie=Math.max(Math.hypot(he,R),Math.hypot(n,i)/2)>=ht;(ie||K.outside)&&Ys(K,nt,he,U,R,ae),K.outside=ie}else Ys(K,nt,he,U,R,ae)&&(Y=!0);Y&&(ue.sync?.(),ne?.refresh())}y()},dispose(){o.removeFromParent(),ne?.dispose(),F.removeFromParent();for(const O of F.children)O.geometry.dispose(),O.material.dispose();ue();for(const O of o.children)O.geometry.dispose();X?.material.dispose(),fe=null,P?.material.dispose(),Je?.material.dispose(),_e?.material.dispose(),m.dispose(),p.dispose(),w?.dispose()}}}function Nh(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Zh(e,t,r,n){const{scene:i,camera:a,w:s,d:f}=e;let l,o,c,u,h,d;const p=i.children.find(P=>P.userData.reviewGround),g=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,m=i.children.filter(P=>P.userData.yardStripe),x=new Set,b={value:null},v=[-.55,.64,.53],y=g?hu(e,p,n):null;let w=null,A=null;function k(){if(!(!o?.group.visible||!d))return p?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function M(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function S(){if(M(),!!c){y?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),l?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const P of x)P.visible=!0;x.clear()}}function z(){if(c){if(o){o.group.visible=!0;for(const L of m)L.visible&&(x.add(L),L.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(c);const P=new Map;for(const{pts:L,owner:I}of o.walls||[])P.has(I)||P.set(I,[]),P.get(I).push(L.map(([E,T])=>[s/2-E,f/2+T]));t.siteSolids=[...P.values()]}if(u&&(u.visible=!0),l.apply({...c,mapped:!!o}),b.value=c.sun?.dir||v,o?.level&&!d&&(d=kf(i,o.level,{...c,w:s,d:f,groundSun:b,grain:l.grain,shore:o.shore})),d){const P=o.level,L=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:f/2,radius:L,height(I,E){const T=s/2-I,_=E-f/2,N=L/Math.max(L,Math.hypot(T,_));return P(T*N,_*N)}}}h.apply(c),d?y?.show(c,o,P=>{const L={...c,sun:P};t.siteSun=P?.alt>0?P:null,r(t.siteSun?"현장":"기본"),o.lighting(L),l.relight(),b.value=P?.dir||v}):(y?.dispose(),y?.showVector(c,o)),n()}}function C(P,L=!1){if(L&&Nh(c,P)||!P&&!c)return;if(S(),(!P?.data||c?.data!==P.data||c?.terrain!==P.terrain||c?.bearing!==P.bearing||c?.offset!==P.offset)&&(o?.dispose(),o=null),(!u||!P||c?.terrain!==P.terrain||c?.offset!==P.offset||c?.bearing!==P.bearing||c?.data!==P.data||c?.season!==P.season||c?.weather!==P.weather||c?.night!==P.night)&&(u?.dispose(),u=null),c=t.siteContext=P,!c){y?.dispose(),r("기본");return}try{l??=Mu(e),h??=mr(e),P.data&&!o&&(o=_h({...P,w:s,d:f,connected:g,wake:n}),i.add(o.group)),P.terrain&&!u&&(u=Nr({...P,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=P.sun?.alt>0?P.sun:null,r(t.siteSun?"현장":"기본"),z()}catch(E){throw S(),y?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,c=t.siteContext=null,r("기본"),E}}function F(){S(),y?.dispose(),u?.dispose(),u=null,l?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,l=null,c=null}return t.siteContext&&C(t.siteContext),{beforeFrame(P){return A=P,n(),()=>{A===P&&(A=null)}},apply:C,suspend:S,resume:z,dispose:F,active:()=>!!c,clearOrbit(){const P=k();P&&Number.isFinite(P.minimum)&&(a.position.y=Math.max(a.position.y,P.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(P,L)=>!!o?.group.visible&&nl(e,t,P,L,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const P=A;if(P&&(A=null,P(),!c))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const L=w&&a.near===w.near?w.base:a.near,I=a.position.y-(k()?.ground??0),E=Math.max(L,Math.min(12,I/32));E!==a.near&&(a.near=E,a.updateProjectionMatrix(),w={base:L,near:E})}else M();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&Wr(e.renderer.domElement,a,c.bearing),tl(e,c,o,t.fp?.on||t.fp?.trans),!!l.update()||!!P}}}const Io=(e,t,r)=>Math.max(t,Math.min(r,e));function Th({data:e,bearing:t=180,offset:r=[0,0]},n,i,a){const s=k=>yn(k,t,r),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const M=gr(k,s);if(!M||Kn(M[0],n,i,M.slice(1)))continue;const S=Math.sqrt(at(k,r,!0)),z=Io(k.height||5,2,400);let C=0,F=0;for(const P of M[0])C+=P[0],F+=P[1];f.push({distance:S,height:z,angle:Math.atan2(C,F)})}f.sort((k,M)=>k.distance-M.distance);const l=e.roads.map(k=>Math.sqrt(at(k,r,!1))).sort((k,M)=>k-M),o=Math.max(n,i),c=f.slice(0,4),u=Math.max(0,...c.map(k=>k.height)),h=c[0]?.distance||0,d=l.length?Math.min(l[0]+9,c.length?2*h+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(c.at(-1)?.distance||0)+12))));let g=Math.PI-.58,m=-1/0;for(let k=0;k<12;k++){const M=Math.PI-.58+k*Math.PI/6;let S=0;for(const z of c){const C=Math.cos(M-z.angle);S+=(C>.65?-3:-C)/(1+z.distance/50)}S>m&&(m=S,g=M)}const x=ta({data:e,bearing:t,offset:r},n,i).filter(k=>k.kind!=="road"&&k.distance<100),b=x.filter((k,M)=>x.findIndex(S=>S.name===k.name)===M).slice(0,3);let v=p;if(b.length){let k=0,M=0;for(const S of b){const z=S.height>20?1.85:1;k+=z*S.x/S.distance,M+=z*S.z/S.distance,v=Math.max(v,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,M)>.45&&(g=Math.atan2(-k,-M))}const y=b.length&&e.extra?.length?1.06:Io(.84+u*.002,.84,1.04),w=a>=1.8,A=Math.max(v*2/Io(a,.42,1.22),Math.hypot(n,i)*(w?1.85:1.55)/Io(a,.42,1));return{rx:y,ry:g,span:A,vx9:w?-.15:0,vy9:w?.087:0}}function Jh(e,t,r,n,i){if(!e?.data)return!1;const{rx:a,ry:s,span:f,vx9:l,vy9:o}=Th(e,t,r,n.aspect),c={rx:a,ry:-s,zoom:.88,dk9:1,vx9:l,vy9:o};if(!i(c))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/h)})}export{$h as Controls,Jh as moveOverview,Zh as siteView};
