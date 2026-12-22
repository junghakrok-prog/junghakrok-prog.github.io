const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as Re,bT as Bn,j as W,cD as ja,cG as Xi,e as Yi,r as Ki,_ as $i}from"./index-C0Nov1dT.js";import{bM as Zi,bN as mo,bO as Ji,bP as ca,bQ as Qi,bR as er,bS as Qs,bT as ei,bU as es,bV as tr,bW as nr,bX as or,bY as ar,bZ as sr,b_ as ti,b$ as ts,c0 as ir,c1 as ns,c2 as rr,c3 as lr,c4 as cr,c5 as fr,c6 as ur,c7 as Oa,c8 as Je,c9 as Pa,ca as $t,cb as gn,cc as Eo,cd as hr,ce as os,cf as Kn,cg as Qo,ch as as,ci as dr,cj as pr}from"./usePreviewWarm-ON2nclB3.js";import{V as Mt,D as Ln,k as ni,l as mr,L as Zt,w as _o,ar as Sn,al as gr,I as No,y as En,B as Et,F as ft,ay as Rn,x as kn,M as Rt,f as et,az as oi,m as ea,t as Ga,r as $n,s as ta,J as Zn,aw as ai,aA as si,X as Vo,ao as On,ap as qa,R as fo,aB as ii,ah as Jn,b as an,O as xr,o as vr,aC as fa,aD as ua,aE as br,W as ri,aF as yr,S as uo,a9 as li,n as na,aG as wr,aH as ss,C as Mr,aI as Sr,T as kr,a5 as ci,aJ as zr,a2 as Ar,aK as Cr}from"./vendor-three-Bqw9Q3Fk.js";import{n as oa,f as jr,s as to,l as is,a as fi,t as Wt,b as nn,c as ui,i as ho,d as Pr}from"./siteSources-retry-DEpSU3r2.js";import{l as ha,a as Ur,b as Fr,s as Jt,h as hi,c as Ir,d as Br,e as di,f as Rr,g as Dr,m as Lr,t as Er}from"./siteEnvironment-retry-DtE4q6F2.js";import{b as rs}from"./siteLocator-retry-b9X9tFGm.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-CcQT2KyY.js";function _r(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*r,a*t-i*r)*180/Math.PI}const To=new WeakMap;function pi(e,t){e.style.setProperty("--north",t+"deg")}function Nr(e,t){const r=To.get(e)||{};return r.node=t,To.set(e,r),r.angle!=null&&pi(t,r.angle),()=>{r.node===t&&(r.node=null)}}function Vr(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(_r(r,n[0],n[2])*10)/10;let a=To.get(e);a||To.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&pi(a.node,i))}const Yn=new WeakMap,Lt=new Mt,Tr=135;function Wr(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Hr(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Or(e){const t=Yn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function ls(e){const t=Yn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Gr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};Yn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const p=n.visibleRects[d];if(p.kind!=="road"&&u>=p.left-6&&u<=p.right+6&&h>=p.top-6&&h<=p.bottom+6)return p.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",c,!0)),Yn.get(e)===n&&Yn.delete(e)}}function cs(e,t,r,n,i=16){const a=new Set,s=[];for(const f of e){const{name:l,half:o}=f;let{x:c,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),p=l.replace(/\s+/gu,"").toLowerCase();if(!a.has(p)){if(f.expanded){if(c<-24||c>t+24||u<4||u>r+24)continue;const g=Math.min(o+6,t/2),m=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),r-6);c=Math.max(g,Math.min(m,c)),u=Math.max(x,Math.min(r-6,u))}else if(c<o+5||c>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([g,m,x,b])=>c+o>g&&c-o<x&&u>m&&u-h<b))continue;if(!s.some(g=>Math.abs(c-g.x)<o+g.half+6&&Math.abs(u-g.y)<Math.max(d,g.gapY??34))&&(s.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(p),s.length>=i))break}}return s}function qr([e,t,r],[n,i,a],s){const f=n-e,l=a-r;if(i<.75*Math.hypot(f,l))return!0;for(const{pts:o,H:c,owner:u}of s){const h=u?.H??c;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,p]=o.at(-1);for(const[g,m]of o){const x=g-d,b=m-p,v=f*b-l*x;if(Math.abs(v)>1e-8){const w=((d-e)*b-(p-r)*x)/v;if(w>0&&w<1&&t+w*(i-t)<h){const y=((d-e)*l-(p-r)*f)/v;if(y>=0&&y<=1)return!0}}d=g,p=m}}return!1}function Xr(e,t,r){const[n,i,a,s]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,s+4]}function Yr(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[l,o]=e[a];f>r!=o>r&&t<(l-s)*(r-f)/(o-f)+s&&(n=!n)}return n}const fs=new WeakMap;function Kr(e){let t=fs.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);fs.set(e,t)}return t}function $r([e,t,r],[n,i,a],s,f=2.5){const l=n-e,o=a-r,c=Math.hypot(l,o);if(c<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(r,a),p=Math.max(r,a);for(const g of s||[]){const{pts:m,H:x,owner:b}=g,[v,w,y,z]=Kr(g);if(y<u||v>h||z<d||w>p)continue;const k=b?.H??x;if(k<=Math.min(t,i)||b?.mesh?.visible===!1||Yr(m,e,r))continue;let[M,S]=m.at(-1);for(const[A,C]of m){const U=A-M,j=C-S,D=l*j-o*U;if(Math.abs(D)>1e-8){const F=((M-e)*j-(S-r)*U)/D;if(F*c>f&&F<.98&&t+F*(i-t)<k){const E=((M-e)*o-(S-r)*l)/D;if(E>=0&&E<=1)return!0}}M=A,S=C}}return!1}function Zr([e,t,r],[n,i,a],s,f,l){let o=.01,c=.99;const u=[[e,n,0,s],[t,i,0,f],[r,a,0,l]];for(const[h,d,p,g]of u){const m=d-h;if(Math.abs(m)<1e-8){if(h<=p||h>=g)return!1;continue}let x=(p-h)/m,b=(g-h)/m;if(x>b&&([x,b]=[b,x]),o=Math.max(o,x),c=Math.min(c,b),o>=c)return!1}return!0}function Jr(e,t,r,n,i,a,s){let f=1/0,l=1/0,o=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const y of[0,n])for(const z of[0,r]){if(Lt.set(w,y,z).project(e),Lt.z<-1||Lt.z>1)continue;u++;const k=(Lt.x+1)*i/2,M=(1-Lt.y)*a/2;f=Math.min(f,k),o=Math.max(o,k),l=Math.min(l,M),c=Math.max(c,M)}Lt.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(Lt.x+1)*i/2,d=(1-Lt.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,d-22/s,h+24/s,d+20/s];const p=i*.46,g=a*.44,m=Math.min(p,Math.max(44/s,o-f+14/s)),x=Math.min(g,Math.max(40/s,c-l+12/s)),b=(f+o)/2,v=(l+c)/2;return[b-m/2,v-x/2,b+m/2,v+x/2]}function Qr({renderer:e,camera:t,w:r,d:n,h:i,scene:a},s,f,l){const o=e.domElement,c=Yn.get(o);if(!c)return;const{host:u}=c,h=!!l;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(c.expanded||"");if(c.signature===d&&c.layout===f&&c.width===o.width&&c.height===o.height)return;c.layout!==f&&(c.places=oa(s,r,n),c.nodeSizes.clear());const p=c.width!==o.width||c.height!==o.height;c.walking!==h&&(c.walking=h,u.setAttribute?.("data-walking",String(h)),c.nodeSizes.clear(),c.blockedCache=null),p&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:d,width:o.width,height:o.height});const g=u.clientWidth,m=u.clientHeight;if(!(g>0&&m>0))return;const x=u.getBoundingClientRect(),b=!!globalThis.__rot90,v=x[b?"height":"width"]/g||1,w=[...u.children],y=new Map;for(const L of w){const N=L.dataset?.place;N&&y.set(N,L)}const z=[],k=a?.userData?.__neoBounds?.topH||i||5;h||z.push(Jr(t,r,n,k,g,m,v));const M=u.parentElement?.querySelector?.(".ns-stamp");M&&M.offsetWidth>0&&z.push([M.offsetLeft-6,M.offsetTop-5,M.offsetLeft+M.offsetWidth+6,m]),z.push([0,0,g,Math.min(m*.12,46/v)],[0,m-42/v,g,m]);const S=typeof performance<"u"?performance.now():0;if(!c.blockedCache||S-c.blockedAt>220){const L=[],G=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],Z=(x.width||g)*.85,ne=(x.height||m)*.85,pe=new Set,Me=we=>{if(!we||pe.has(we)||we===u||we===o||we===M||we.contains?.(u)||we.contains?.(o))return;pe.add(we);const ue=we.getBoundingClientRect?.();ue&&ue.width>0&&ue.height>0&&(ue.width<Z||ue.height<ne)&&L.push(Xr(x,ue,b))};for(const we of G)Me(we);for(const we of[o?.parentElement,o?.parentElement?.parentElement])for(const ue of we?.children||[]){const ke=ue.getBoundingClientRect?.();ke&&ke.width>0&&ke.height>0&&ke.width<(x.width||g)*.55&&ke.height<(x.height||m)*.35&&Me(ue)}c.blockedCache=L,c.blockedAt=S}const A=[...z.map(L=>L.map(N=>N*v)),...c.blockedCache],C=[r/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],j=c.expanded?[...c.places.filter(L=>L.name===c.expanded),...c.places.filter(L=>L.name!==c.expanded)]:c.places,D=[],F=[];for(const L of j){const N=h&&L.kind==="road",G=f.baseAt?.(L.block,L.x,L.z)??0;if(!h&&L.kind==="road"&&qr([L.x,G+1,L.z],C,f.walls)||L.block&&!f.displayed(L.block))continue;const Z=y.get(L.name);if(!Z)continue;let ne=c.nodeSizes.get(Z);ne||(ne={w:Z.offsetWidth||64,h:Z.offsetHeight||26},c.nodeSizes.set(Z,ne));const pe=c.expanded===L.name,Me=N?[.06]:h?[Math.min(Math.max(L.height*.45,3.8),8.5),Math.max(3.6,L.height+1)]:L.height>14?[L.height+1.2,L.height*.55,L.height*.25]:[L.height>0?L.height+(L.kind==="park"?4:1.2):L.kind==="park"?4:L.kind==="road"?1:3.5];for(const[we,ue]of N?L.walkPoints:[[L.x,L.z],...L.near?[L.near]:[]]){if(N){const J=Math.hypot(we-C[0],ue-C[2]);if(J<3||J>28)continue}const ke=r/2-we,me=n/2+ue;for(const J of Me){const ge=J+(N?f.baseAt?.(null,we,ue)??0:G),H=Math.hypot(ke-t.position.x,ge-t.position.y,me-t.position.z);if(h&&H>Tr||(h||t.position.y<k+6)&&Zr(U,[ke,ge,me],r,k,n)||(Lt.set(ke,ge,me).project(t),Lt.z>1||Lt.z<-1))continue;const he=(1+Lt.x)*g/2,$=(1-Lt.y)*m/2;if(!pe&&(he<0||he>g||$<0||$>m)||$r([we,ge,ue],C,f.walls,N?0:h?2.5:15))continue;const Fe=L.kind==="road"?1:Wr(H,h,pe),Ae=ne.w*v*Fe/2,De=ne.h*v*Fe,Pe={...L,node:Z,x:he*v,y:$*v,half:Ae,boxH:De,scaleFactor:Fe,camDist:H,expanded:pe};N?(Pe.y+=De/2,Pe.score=Math.abs(he/g-.5)+Math.abs($/m-.68)+Math.abs(H-9)*.015,F.push(Pe)):D.push(Pe)}}}const E=Hr(g*v,m*v,h),V=cs(D,g*v,m*v,A,E);if(F.length&&V.length<E){F.sort((N,G)=>N.score-G.score);const L=A.concat(V.map(N=>[N.x-N.half-6,N.y-N.boxH-6,N.x+N.half+6,N.y+6]));V.push(...cs(F,g*v,m*v,L,1))}const _=new Map;for(const L of V)_.set(L.node,L);const Y=[];for(const L of w){const N=_.get(L);if(!N){L.style.visibility="hidden";continue}L.style.visibility="visible";const G=Math.round(N.x/v*2)/2,Z=Math.round(N.y/v*2)/2,ne=N.scaleFactor??1;L.style.transform=ne===1?`translate(${G}px,${Z}px) translate(-50%, -100%)`:`translate(${G}px,${Z}px) translate(-50%, -100%) scale(${ne})`;const pe=N.expanded||N.camDist<=140?1:Math.max(.86,Math.round((1-(N.camDist-140)*.14/450)*100)/100);if(L.style.opacity=pe===1?"":String(pe),!b&&Number.isFinite(x.left)&&Number.isFinite(x.top))Y.push({name:N.name,kind:N.kind,left:x.left+N.x-N.half,right:x.left+N.x+N.half,top:x.top+N.y-N.boxH,bottom:x.top+N.y});else if(b&&typeof L.getBoundingClientRect=="function"){const Me=L.getBoundingClientRect();Y.push({name:N.name,kind:N.kind,left:Me.left,right:Me.right,top:Me.top,bottom:Me.bottom})}}c.visibleRects=Y}function el({camera:e,renderer:t,w:r,d:n,h:i,scene:a,canApproach:s},f,l,o,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:p}=t.domElement.getBoundingClientRect();if(!(d>0&&p>0))return!1;const g=a.userData.__neoBounds?.topH||i||4,m=new Mt;let x=1/0,b=-1/0,v=1/0,w=-1/0;for(const k of[0,r])for(const M of[0,g])for(const S of[0,n]){if(m.set(k,M,S).project(e),!(m.z>=-1&&m.z<=1))return!1;const A=u+d*(1+(c?m.y:m.x))/2,C=h+p*(1+(c?m.x:-m.y))/2;x=Math.min(x,A),b=Math.max(b,A),v=Math.min(v,C),w=Math.max(w,C)}if(b-x>d*.46||w-v>p*.46)return!1;const y=(l-(x+b)/2)/Math.max(22,(b-x)*.55),z=(o-(v+w)/2)/Math.max(22,(w-v)*.55);return y*y+z*z<=1&&s?.(l,o)!==!1}function tl(e,t,r){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const c=t();!c||o.target!==c.element||!c.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:c,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){s(o);const c=n;if(i(),!c||!o.isPrimary||o.button!==0||o.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const l={pointerdown:a,pointermove:s,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,c]of Object.entries(l))e.addEventListener(o,c,{capture:!0,passive:!0});return()=>{i();for(const[o,c]of Object.entries(l))e.removeEventListener(o,c,!0)}}const nl={spring:"04",summer:"07",autumn:"10",winter:"01"},ol=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Tn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:f}=e,l=i==="now"?r.slice(0,10):r.slice(0,5)+nl[i]+"-15",o=a==="now"?r.slice(11,16):a,c=h=>Zi({...n,date:l,time:h,bearing:s});let u=c(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?ol(+l.slice(5,7)):i,weather:f?.weather||e.weather}}function al(e,t,r,n=globalThis){let i=!1,a,s,f;const l=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=r=a=s=f=null)},o=c=>{if(i)return;const u=r;l(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||n.document?.hidden)return o(c);f=c,c.detail.then(h=>{i||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),l}const sl={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function il(e,t,r,n,i){const a=e[t-1],s=e[t];let f=a[0]+r*(s[0]-a[0]),l=a[1]+r*(s[1]-a[1]),o=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&o<n;c+=i){const[u,h]=e[c],d=Math.hypot(u-f,h-l);if(!d)continue;const p=Math.min(n-o,d);f+=(u-f)*p/d,l+=(h-l)*p/d,o+=p}return{x:f,y:l,length:o}}function rl({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=p=>il(e.points,t,r/n,50,p),s=a(-1),f=a(1),l=s.length+f.length,o=f.x-s.x,c=f.y-s.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,c)<.9*l)return;const u=i.elevation(f.x,f.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const h=Math.atan2(o*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function ll(e,t,r){const n=jr(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",sl[i.surface],i.lanes&&i.lanes+"차로",a,rl(n,r)].filter(Boolean).join(" · ")}const cl={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Wo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Nt=[0,0];function Ho(e,t){return W.jsxs(W.Fragment,{children:[e&&W.jsxs("span",{children:[W.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",W.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",W.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&W.jsxs("span",{children:[W.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",W.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function fl({shown:e,children:t,overlap:r,canvas:n}){const[i,a]=Re.useState(!1);Re.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=Re.useRef(null);Bn.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),c=o.parentElement,h=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const g=c.getBoundingClientRect(),m=h.getBoundingClientRect().top;if(!g.height)return;const x=(g.bottom-m+8)*c.offsetHeight/g.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},p=new ResizeObserver(d);return p.observe(c),p.observe(h),d(),()=>p.disconnect()},[n]),Re.useEffect(()=>{const o=s.current;let c;const u=()=>{clearTimeout(c),o.open&&(c=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(c),o.removeEventListener("toggle",u)}},[]),Re.useEffect(()=>{function o(c){const u=s.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return W.jsx("div",{className:"ns-origin",children:W.jsxs("details",{ref:s,className:r?"ns-attention":void 0,children:[W.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),W.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&W.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),W.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Wo[e.forecast.weather]:Wo[e.weather]+" 예시"]}),t,W.jsx("strong",{children:"자료 출처"}),W.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&W.jsxs("span",{children:[W.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&W.jsxs("span",{children:[W.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&W.jsxs(W.Fragment,{children:[" · ",W.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&W.jsxs("span",{children:[W.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",W.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",W.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&W.jsxs("span",{children:[W.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",W.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&W.jsxs(W.Fragment,{children:[" · ",W.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&W.jsx(ti,{}),e.osm&&!f&&W.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Ho(f,e.forecast),e.terrain?.partial&&W.jsx("span",{children:"지형 일부 누락"}),e.terrain&&W.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function ul({canvas:e,action:t,onPress:r}){const n=Re.useRef(null),[i,a]=Re.useState(null);return Bn.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const l=new MutationObserver(f);return l.observe(s,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),Bn.useLayoutEffect(()=>i?Nr(e,n.current):void 0,[e,i]),i&&ja.createPortal(W.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:r,children:W.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>W.jsx("b",{style:{"--turn":f*90+"deg"},children:W.jsx("i",{children:s})},s)),W.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[W.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),W.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function hl({category:e}){switch(e){case"station":return W.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[W.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),W.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return W.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[W.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),W.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return W.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[W.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),W.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return W.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:W.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function dl({canvas:e,state:t,dimensions:r,onWake:n}){const i=Re.useRef(null),[a,s]=Re.useState(null),f=a?.data===t?.data?a?.name:null,l=Re.useRef(t?.data),o=Re.useRef(n);Bn.useLayoutEffect(()=>{l.current=t?.data,o.current=n}),Bn.useLayoutEffect(()=>Gr(e,i.current,{onExpand:h=>s(h?{data:l.current,name:h}:null)}),[e]),Yi(!!f,()=>{ls(e),s(null)},{esc:!0}),Bn.useLayoutEffect(()=>{f||ls(e),Or(e),o.current?.()},[e,f,t,r]);const c=Re.useMemo(()=>oa(t,...r),[t,r]),u=Re.useMemo(()=>c.filter((h,d)=>c.findIndex(p=>p.name===h.name)===d),[c]);return W.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",p=!d&&f===h.name;return W.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":p?"true":void 0,children:d?h.name:W.jsxs(W.Fragment,{children:[W.jsx(hl,{category:h.category}),W.jsx("em",{className:"ns-place-name",children:p?h.name:h.shortName||h.name}),p?W.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?W.jsx("small",{children:h.range}):null]})},h.name)})})}function pl({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:a}){const[s,f]=i,l=Re.useMemo(()=>Qs(e,n,t,s,f),[e,n,t,s,f]),o=Re.useMemo(()=>ei(e,a,t),[e,a,t]),c=fr(e),u=e.roads.filter(b=>b.bridge),[h,d]=Re.useState(null),p=ur(e,n,t,s,f),g=b=>b.map(([v,w])=>v+","+-w).join(" "),m=Re.useRef(null),x=b=>{const v=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.current.getScreenCTM().inverse()),w=[Math.round(v.x),-Math.round(v.y)];if(Oa(e,w))return d(e);d(null),r(w)};return W.jsxs(W.Fragment,{children:[W.jsxs("div",{className:"ns-plan",children:[W.jsxs("svg",{ref:m,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:b,east:v,north:w,south:y},z)=>W.jsx("rect",{x:b,y:-w,width:v-b,height:w-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,v)=>W.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+g(w)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),e.roads.map((b,v)=>!b.bridge&&W.jsx("polyline",{points:g(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),u.length>0&&W.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,v)=>W.jsx("polyline",{points:g(b.points),strokeWidth:b.width+1.8,stroke:rs.edge},"edge"+v)),u.map((b,v)=>W.jsx("polyline",{"data-bridge":"",points:g(b.points),strokeWidth:b.width,stroke:rs.deck},"deck"+v))]}),e.buildings.map((b,v)=>W.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+g(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),W.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[W.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),W.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),W.jsx("circle",{r:"2",fill:"white"})]}),W.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[W.jsx("text",{x:"110",y:"-69",children:"↑ N"}),W.jsx("text",{x:"-120",y:"70",children:"50 m"}),W.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),W.jsx("div",{className:"ns-credit",children:Ho(!0,!1)})]}),(l.building||l.road||l.bridge)&&W.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&W.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),W.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&W.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&W.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),W.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),W.jsxs("div",{className:"nr-row",children:[W.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),W.jsx("button",{type:"button",onClick:()=>{d(null),r(Nt)},children:"중심 복원"})]})]})}function Gh({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:a,active:s,hidden:f,close:l,clearRef:o,onLight:c,photoMode:u}){const[h,d]=Re.useState(""),[p,g]=Re.useState([]),[m,x]=Re.useState(mo),b=!!m.city&&!h.trim(),v=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),w=Re.useRef(null);Re.useEffect(()=>()=>w.current?.abort(),[s,n]);const[y,z]=Re.useState(null),[k,M]=Re.useState(null),[S,A]=Re.useState(Nt),[C,U]=Re.useState(null),j=Re.useMemo(()=>Ji(k,S),[k,S]),[D,F]=Re.useState("now"),[E,V]=Re.useState("now"),[_,Y]=Re.useState("clear"),[L,N]=Re.useState(null),[G,Z]=Re.useState(!0),ne=Re.useMemo(()=>to(j,S,L),[j,S,L]),pe=ne??L??180,Me=Re.useMemo(()=>ll(j,S,y),[j,S,y]),[we,ue]=Re.useState(null),[ke,me]=Re.useState(""),[J,ge]=Re.useState(""),[H,he]=Re.useState(null),[$,Fe]=Re.useState(null),[Ae,De]=Re.useState(null),Pe=Re.useRef(null),Ee=Re.useRef(null),Ve=Re.useRef(null),[Te,Ue]=Re.useState(!1);Bn.useImperativeHandle(t,()=>le);function Ke(P,R=$){const T=P.read();P.overview(R)&&(Ve.current||(Ve.current=T),Ue(!0))}function ot(P){return!Ve.current||!P?.move(Ve.current)?!1:(Ve.current=null,Ue(!1),!0)}Re.useEffect(()=>{if(!(!Te||f||u||!$?.data))return tl(window,()=>a.current?.review,ot)},[a,Te,f,u,$?.data]);const Ne=()=>a.current?.review,q=ca.address||!!n,ie=()=>{w.current?.abort(),Pe.current?.abort(),Pe.current=null,ge("")};function ye(){ot(Ne()),ie(),Fe(null),De(null),Ne()?.site.apply(null)}Re.useEffect(()=>{if(!$?.data)return;const P=a.current?.review?.element;if(!P)return;const R=()=>{const T=a.current?.review;T?.element===P&&De(T.site.summary())};return P.addEventListener("neo-site-layout",R),R(),()=>P.removeEventListener("neo-site-layout",R)},[a,$?.data]),Re.useEffect(()=>{o.current=ye}),Re.useEffect(()=>{u&&ot(a.current?.review)},[a,u]),Re.useEffect(()=>()=>{o.current=null,Pe.current?.abort()},[o]);function se(P){re(),d(P),w.current=ir(P,m,n,R=>{!R[0].exact&&(!R[0].regional||R[0].lot)&&g(R)})}function re(){ye(),N(null),U(null),g([]),M(null),z(null),A(Nt),ue(null),me("")}function O(P){re(),U(P),m.province||d(P.label||P.latitude.toFixed(6)+", "+P.longitude.toFixed(6))}async function te(P,R){ie();const T=new AbortController;Pe.current=T,ge(P),me("");try{const Q=await R(T.signal);T.signal.aborted||Q()}catch(Q){T.signal.aborted||me(Q instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Q.message||"지금은 불러올 수 없습니다.")}finally{Pe.current===T&&ie()}}async function le(P,R,T,Q,ee,ce){r?.();const de={...P,bearing:to(P.data)??180,season:"now",day:"now",offset:Nt,weather:"clear"},Ce=await Qi(Ne,ee,_e=>_e.site.apply(Tn(de)));if(ee.aborted||!Ce)return;const{pin:je,regional:Ie}=de;(de.data?.extra?.length||de.data?.places?.length&&oa(de,...Ce.dimensions).some(_e=>_e.kind!=="road"&&_e.distance<100))&&Ke(Ce,de),ce&&e?.(ce),x(T),N(null),A(Nt),d(T.province?Q:R||je.latitude.toFixed(6)+", "+je.longitude.toFixed(6)),U({...je,addressPin:de.addressPin,regional:Ie,osm:de.osm,officialAddress:de.officialAddress}),Z(!Ie),M(de.data),z(de.terrain),ue(de.forecast),Fe(de),De(Ce.site.summary()),c(Ce.light()),me(Ie?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":de.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":de.data?!de.detail&&!de.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function B(){if(re(),x(mo),d(""),!navigator.geolocation)return me("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");te("위치 확인 중",async()=>{const P=await new Promise((Q,ee)=>navigator.geolocation.getCurrentPosition(Q,()=>ee(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),R=ns(P.coords.latitude+", "+P.coords.longitude);if(!R)throw new Error("국내 위치만 지원합니다.");const T=rr(R,P.coords.accuracy);return()=>{T.exact?(U(T),d(R.latitude+", "+R.longitude)):g([T]),me(T.label+" · 지도에서 위치를 확인해 주세요.")}})}function I(P){const R=P||h;Ee.current?.querySelector('input[type="search"]')?.blur();const T=!m.province&&ns(R,{allowCenter:!1});if(T)return O(T);re(),te("주소 찾는 중",async Q=>{const ee=await lr(R,Q,n,m),[ce]=ee;if(ee.length===1&&!ce.confirmPlace&&!ce.regional&&!ce.missingRoads?.length&&(ce.source!=="Esri_KR"||ce.singleBuilding)){const de=await ha(ce,Q,D==="now"&&E==="now"&&_==="clear",!0,!0);return()=>{U(ce),M(de.data),Z(!0),z(de.terrain),ue(de.forecast),ve({...de,offset:Nt,bearing:to(de.data)??180,season:D,day:E,weather:_})}}return()=>{g(ee),ee.length?ee[0].warning&&!(ee[0].lot&&ee[0].verifyOnMap)?me(ee[0].warning):ee[0].regional&&!b&&me("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):me("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function K(P){he(null),te("현장 이동 중",async R=>{const T=await ha(P,R,D==="now"&&E==="now"&&_==="clear",!0,!0);return()=>{U(P),Z(!0),A(Nt),M(T.data),z(T.terrain),ue(T.forecast),x(mo),g([]),d(P.label||P.latitude.toFixed(6)+", "+P.longitude.toFixed(6)),ve({...T,offset:Nt,bearing:L??to(T.data)??180,season:D,day:E,weather:_})}})}function X(){te("주변 지도 읽는 중",async P=>{const[R,T]=await Promise.allSettled([Ur(C,P),Fr(C,{signal:P})]);if(R.status==="rejected")throw R.reason;const Q=R.value,ee=[];return cr(Q)?(T.status==="rejected"&&ee.push("먼 지형은 불러오지 못했습니다."),()=>{M(Q),z(T.value||null),Z(!0),A(Nt),S!==Nt&&ue(null),me(ee.join(" "))}):()=>me(Q.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const oe=C&&er(C,S);function ae(){ye(),ue(null),te("예보 확인 중",async P=>{const R=await is(oe,{signal:P,accepted:!0});return()=>{ue(R),V("now"),F("now")}})}Re.useEffect(()=>{s||ie()},[s]);function be(){if(!C&&(h.trim()||m.province||p.length)){if(!p.length)return I();const R=Ee.current?.querySelector(".ns-options");R?.scrollIntoView({block:"nearest"}),R?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!k&&!we&&!$)return te("선택한 현장 불러오는 중",async R=>{const T=await ha(C,R,C.regional||D==="now"&&E==="now"&&_==="clear",!1,!0);return()=>{M(T.data),Z(!C.regional),z(T.terrain),ue(T.forecast),ve({...T,osm:T.osm||C.osm,offset:Nt,bearing:to(T.data,Nt,L)??L??180,season:D,day:E,weather:_})}});if(we&&we.expiresAt<=Date.now())return ue(null),me("예보가 만료되었습니다. 다시 조회해 주세요.");const P={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:ts(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:oe||{latitude:36.8,longitude:127},bearing:pe,season:D,day:E,weather:_,data:G?j:null,terrain:G?y:null,offset:S,forecast:we};$?.detail&&P.data&&$.data===P.data&&$.offset===P.offset&&$.pin?.latitude===P.pin.latitude&&$.pin?.longitude===P.pin.longitude&&$.forecast===P.forecast&&$.terrain===P.terrain&&$.season===P.season&&$.day===P.day&&$.weather===P.weather&&(P.detail=$.detail),ve(P)}function ve(P){const R=Ne();if(!R)return me("3D 화면을 준비 중입니다.");try{const T=Tn(P);R.site.apply(T),P.data&&(!$?.data||Te&&(P.data!==$.data||P.offset!==$.offset||P.bearing!==$.bearing))&&Ke(R,P),P.data||ot(R),Fe(P),De(R.site.summary()),c(R.light()),P.detail&&Pe.current&&(Pe.current=null,ge("")),l()}catch{ye(),me("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Re.useEffect(()=>{if(!$?.detail||s)return;let P=!1;const R=al($.detail,()=>a.current?.review?.site,({forecast:T,terrain:Q,data:ee=$.data,detail:ce=null})=>{if(P||!a.current?.review)return;const de={...$,detail:ce,forecast:T,terrain:Q,data:ee};try{a.current.review.site.apply(Tn(de),!0),ee!==$.data&&(M(ee),De(a.current.review.site.summary())),ue(T),z(Q),Fe(de),ce||me(T?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const Ce={...$,detail:ce};a.current.review.site.apply(Tn(Ce)),Fe(Ce),me(ce?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{P=!0,R()}},[a,$,s]),Re.useEffect(()=>{if(!$)return;const P=new AbortController;let R=!1;async function T(){if(!(document.hidden||R||P.signal.aborted)){R=!0;try{let ee=$;if($.forecast)try{const ce=await is($.pin,{signal:P.signal,accepted:!0});if(P.signal.aborted)return;(ce.time!==$.forecast.time||ce.expiresAt!==$.forecast.expiresAt)&&(ee={...$,forecast:ce},Fe(ee),ue(de=>de===$.forecast?ce:de))}catch{if(P.signal.aborted)return;if(ue(null),$.data){const ce={...$,forecast:null};a.current?.review?.site.apply(Tn(ce)),Fe(ce),me("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else ot(a.current?.review),Fe(null),a.current?.review?.site.apply(null),me("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(ee.day==="now"||ee!==$)&&a.current?.review?.site.apply(Tn(ee),!0)}catch{ot(a.current?.review),Fe(null),me("현장을 다시 적용해 주세요.")}finally{R=!1}}}const Q=setInterval(T,6e4);return document.addEventListener("visibilitychange",T),()=>{clearInterval(Q),P.abort(),document.removeEventListener("visibilitychange",T)}},[a,$]);const Se=(P,R,T,Q)=>W.jsx("div",{className:"ns-choices",role:"group","aria-label":P,children:Object.entries(R).map(([ee,ce])=>W.jsx("button",{type:"button","aria-pressed":String(T)===ee,onClick:()=>Q(ee),children:ce},ee))}),[ze,Be]=Ne()?.dimensions||[],We=Re.useMemo(()=>$?.data?.full&&ze&&Be?Qs($.data,$.bearing,$.offset,ze,Be):null,[$,ze,Be]),fe=Ae?.cutRoads||We?.road,xe=Ae?.omitted||We?.building,He=Ae?.cutBridges||We?.bridge,Oe=He?fe?"도로·교량":"교량":"도로",ut=Re.useMemo(()=>ei($?.data,$?.addressPin,$?.offset),[$]),it=Ne()?.bounds(),rt=!!($&&C&&!u&&!$.regional&&!f&&!J);return Re.useEffect(()=>(es(rt?()=>he([{...$.pin,label:"현재 현장",addressPin:$.addressPin,osm:$.osm,officialAddress:$.officialAddress}]):null),()=>es(null)),[rt,$]),W.jsxs(W.Fragment,{children:[H&&$&&!f&&W.jsx(tr,{api:a,bearing:$.bearing,points:H,initialIndex:0,onPick:K,onClose:()=>he(null)}),$?.data?.places?.length>0&&!u&&it&&Ne().element.parentElement&&ja.createPortal(W.jsx(dl,{canvas:Ne().element,state:$,dimensions:Ne().dimensions,onWake:()=>Ne()?.site?.wake?.()}),Ne().element.parentElement),$&&!f&&it&&Ne().element.parentElement&&ja.createPortal(W.jsxs("div",{className:"ns-stamp","data-bearing":$.bearing,"data-buildings":$.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,it.width-24)+"px"},children:[$.data&&!u&&W.jsx(ul,{canvas:Ne().element,action:Te?"내 건물 확대":"주변 조감도",onPress:()=>Te?ot(Ne()):Ke(Ne())}),W.jsxs(fl,{canvas:Ne().element,shown:$,overlap:!!(fe||He||xe),children:[$.data?.missing||$.data?.truncated||!$.data&&$.emptyMap?W.jsx("span",{className:"ns-risk",children:$.emptyMap?"지도 자료 없음":$.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,fe||He||xe?W.jsx("span",{className:"ns-risk",children:fe||He?Oe+" 겹침 가능 · "+(xe?"건물 겹침 가능":He?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ut?W.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),Ne().element.parentElement),s&&W.jsxs("div",{className:"ns-editor",ref:Ee,children:[W.jsxs("div",{className:"nr-row",children:[W.jsx("b",{children:"현장 위치"}),$?.data&&!u&&W.jsx("button",{type:"button",onClick:()=>{Te?ot(Ne()):Ke(Ne()),l()},children:Te?"내 건물 확대":"주변 조감도"}),W.jsx("button",{type:"button",onClick:B,children:"내 위치"})]}),W.jsx(nr,{region:m,onChange:P=>{re(),x(P),d("")}}),W.jsxs("div",{className:"ns-search",children:[W.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:or(m),onKeyDown:P=>{P.key==="Enter"&&!P.nativeEvent.isComposing&&(h.trim()||b)&&!J&&(P.preventDefault(),I())},onChange:P=>se(P.target.value)}),W.jsx(Xi,{label:"주소",disabled:!!J,onText:P=>se(ar(P))},JSON.stringify([m.province,m.city,m.town,J,h])),!v&&W.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!J,onClick:()=>I(),children:b?"지도":q?"검색":"위치 설정"})]}),p.length>0&&W.jsx(sr,{api:a,bearing:L,openMap:b&&p[0]?.regional,points:p,onPick:O,onDirect:K,editor:!0,onAlternate:P=>{const R=m.town&&(!/[읍면]$/.test(m.town)||m.village)?P.number:P.address;d(R),I(R)}}),(m.province||p[0]?.regional||C?.regional)&&W.jsx(ti,{}),p[0]?.source==="OpenStreetMap"&&Ho(!0,!1),W.jsxs("details",{children:[W.jsx("summary",{children:"주소로 위치 찾기"}),W.jsx("small",{children:ca.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),W.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),W.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),W.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:P=>{const R=P.target.files[0];R&&(re(),i(null),te("주소록 확인 중",async()=>{if(R.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const T=JSON.parse(await R.text());if(!Array.isArray(T)||!T.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(T),me("주소록 "+T.length+"건을 열었습니다.")}}))}})]}),C&&W.jsxs(W.Fragment,{children:[W.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),W.jsxs("div",{className:"nr-grid two",children:[!C.regional&&W.jsx("button",{type:"button",disabled:!!J,onClick:X,children:"주변 지도 보기"}),ca.weather&&W.jsx("button",{type:"button",disabled:!!J,onClick:ae,children:"현재 예보 조회"})]})]}),J&&W.jsx("div",{role:"status",children:J}),ke&&W.jsx("div",{role:"status",className:"ns-notice",children:ke}),k&&W.jsxs(W.Fragment,{children:[ze&&Be?W.jsx(pl,{addressPin:ts(C),data:j,offset:S,setOffset:P=>{ie(),ue(null),A(P)},bearing:pe,dimensions:[ze,Be]}):W.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&W.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",W.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),W.jsxs("label",{children:[W.jsx("input",{type:"checkbox",checked:G,onChange:P=>Z(P.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),W.jsxs("b",{children:["건물 정면",ne!=null&&" · 도로 평행 "+Math.round(pe*10)%3600/10+"°"]}),W.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ne!=null&&W.jsx("button",{type:"button","aria-pressed":L==null,onClick:()=>N(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((P,R)=>W.jsx("button",{type:"button","aria-pressed":(ne==null?pe:L)===R*90,onClick:()=>N(R*90),children:P},P))]}),Me&&W.jsx("small",{className:"ns-street",children:Me}),k&&ne==null&&W.jsxs("label",{children:["도로 방향 미확인 · ",pe,"° ",W.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:pe,onChange:P=>N(+P.target.value)})]}),W.jsx("b",{children:"계절과 시간"}),Se("계절",{now:"현재",...cl},D,P=>{F(P),ue(null)}),Se("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},E,V),W.jsx("b",{children:"날씨"}),Se("날씨",Wo,we?"":_,P=>{Y(P),ue(null)}),we&&W.jsxs("div",{className:"ns-forecast",children:[W.jsxs("b",{children:[Wo[we.weather]," · ",we.temperature," °C · 풍속 ",we.wind," m/s"]}),W.jsxs("small",{children:[we.time.replace("T"," ")," 한국 시각부터 ",we.periodHours,"시간 예보 · 강수량 ",we.precipitation,"mm"]}),Ho(!1,!0)]}),W.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",G&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Ae&&$?.data===j&&G&&$.bearing===pe&&$.offset===S&&W.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Ae.buildings,"개",Ae.illustrated?" · 대장 면적 기반 배치 추정 "+Ae.illustrated+"개":""," · 겹친 윤곽 ",Ae.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Ae.cutRoads,"곳",Ae.cutBridges?" · 교량 "+Ae.cutBridges+"곳":""]}),W.jsxs("div",{className:"ns-actions",children:[W.jsx("button",{type:"button",onClick:()=>{re(),x(mo),i(null),d(""),V("now"),F("now"),Y("clear"),c(Ne()?.light()),l()},children:"기본 복원"}),W.jsx("button",{type:"button",disabled:!!J,onClick:be,children:"3D에 적용"})]})]})]})}function ml(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,f=1/0,l=-1/0;for(const c of i.points){if(!Number.isFinite(c?.[0])||!Number.isFinite(c?.[1])){a=NaN;break}a=Math.min(a,c[0]),s=Math.max(s,c[0]),f=Math.min(f,c[1]),l=Math.max(l,c[1])}if(!(s-a>=6&&l-f>=6&&s-a<=250&&l-f<=250))continue;const o=Math.hypot(Math.max(a-t,t-s,0),Math.max(f-r,r-l,0));o<130&&n.push({dist:o,box:[(a+s)/2,(f+l)/2,(s-a)/2,(l-f)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const gl=.2126,xl=.7152,vl=.0722,us=Array.from({length:12},(e,t)=>{const r=t*Math.PI/6;return[Math.cos(r),Math.sin(r)]}),go=Array.from({length:18},(e,t)=>{const r=t*Math.PI/18;return[Math.cos(r),Math.sin(r)]}),hs=Array.from({length:9},(e,t)=>{const r=t*Math.PI/9;return[Math.cos(r),Math.sin(r)]});function Vt(e){return e<0?0:e>1?1:e}function yt(e,t,r){return e<t?t:e>r?r:e}function xt(e,t,r){return e+(t-e)*r}function Gn(e,t,r){const n=Vt((r-e)/(t-e));return n*n*(3-2*n)}function ds(e,t,r){return gl*e+xl*t+vl*r}function bl(e,t,r){let n=1e4;for(let i=0;i<8;i++){const a=e?.[i];if(!a||!(a[2]>0)||!(a[3]>0))continue;const s=Math.abs(t-a[0])-a[2],f=Math.abs(r-a[1])-a[3];n=Math.min(n,Math.hypot(Math.max(s,0),Math.max(f,0))+Math.min(Math.max(s,f),0))}return n}function yl(e,t,r,n,i){const a=Math.max(i,0),s=a*a;let f=1e4;for(let l=0;l<8;l++){const o=t?.[l];if(!o)continue;const c=o[2]*o[2]+o[3]*o[3];if(!(c>=.01))continue;const u=r-o[0],h=n-o[1],d=Vt((u*o[2]+h*o[3])/c),p=u-o[2]*d,g=h-o[3]*d;f=Math.min(f,p*p+g*g)}return Math.max(1-Gn(900,1600,s),1-Gn(100,256,f))}function wl(e,t=[],r=[]){if(!e||!t?.length)return null;let n=1/0,i=-1/0,a=1/0,s=-1/0;for(let f=0;f<8;f++){const l=t[f];!l||!(l[2]>0)||!(l[3]>0)||(n=Math.min(n,l[0]-l[2]-48),i=Math.max(i,l[0]+l[2]+48),a=Math.min(a,l[1]-l[3]-48),s=Math.max(s,l[1]+l[3]+48))}for(let f=0;f<8;f++){const l=r?.[f];if(!l||!(l[2]*l[2]+l[3]*l[3]>=.01))continue;const o=Math.min(l[0],l[0]+l[2]),c=Math.max(l[0],l[0]+l[2]),u=Math.min(l[1],l[1]+l[3]),h=Math.max(l[1],l[1]+l[3]);n=Math.min(n,o-24),i=Math.max(i,c+24),a=Math.min(a,u-24),s=Math.max(s,h+24)}return n=Math.max(n,e.west),i=Math.min(i,e.east),a=Math.max(a,e.south),s=Math.min(s,e.north),i-n>=4&&s-a>=4?{west:n,east:i,south:a,north:s}:null}function Bo(e,t,r,n){let i=1/0,a=0;for(let s=0;s<hs.length;s++){const[f,l]=hs[s];let o=1/0,c=-1/0,u=1/0,h=-1/0;for(let x=0;x<e.length;x++){const b=e[x],v=b%t,w=(b-v)/t,y=(v+.5)*r,z=(w+.5)*n,k=y*f+z*l,M=-y*l+z*f;k<o&&(o=k),k>c&&(c=k),M<u&&(u=M),M>h&&(h=M)}const d=c-o+r*.85,p=h-u+n*.85,g=Math.min(d,p),m=Math.max(d,p);g<i&&(i=g),m>a&&(a=m)}return{minW:i,maxL:a}}function Ml(e,t,r,n,i){const a=t*r,s=new Uint8Array(e),f=new Uint8Array(a),l=new Int32Array(a);let o=0,c=0;const u=p=>{!s[p]&&!f[p]&&(f[p]=1,l[c++]=p)};for(let p=0;p<t;p++)u(p),u((r-1)*t+p);for(let p=0;p<r;p++)u(p*t),u(p*t+t-1);for(;o<c;){const p=l[o++],g=p%t,m=(p-g)/t;g>0&&u(p-1),g+1<t&&u(p+1),m>0&&u(p-t),m+1<r&&u(p+t)}const h=n*i,d=[];for(let p=0;p<a;p++){if(s[p]||f[p])continue;const g=[];for(o=0,c=0,f[p]=1,l[c++]=p;o<c;){const m=l[o++],x=m%t,b=(m-x)/t;g.push(m),x>0&&!s[m-1]&&!f[m-1]&&(f[m-1]=1,l[c++]=m-1),x+1<t&&!s[m+1]&&!f[m+1]&&(f[m+1]=1,l[c++]=m+1),b>0&&!s[m-t]&&!f[m-t]&&(f[m-t]=1,l[c++]=m-t),b+1<r&&!s[m+t]&&!f[m+t]&&(f[m+t]=1,l[c++]=m+t)}if(g.length*h<=8.5){const{minW:m}=Bo(g,t,n,i);if(m<=1.85)for(let x=0;x<g.length;x++)s[g[x]]=1,d.push(g[x])}}return d}function xo(e,t,r,n,i,a){n.fill(0);const s=t*r;for(let f=0;f<s;f++){if(!e[f]||n[f])continue;let l=0,o=0;const c=[];for(n[f]=1,i[o++]=f;l<o;){const u=i[l++],h=u%t,d=(u-h)/t;c.push(u);for(let p=-1;p<=1;p++){const g=d+p;if(!(g<0||g>=r))for(let m=-1;m<=1;m++){if(!m&&!p)continue;const x=h+m;if(x<0||x>=t)continue;const b=g*t+x;e[b]&&!n[b]&&(n[b]=1,i[o++]=b)}}}a(c)}}function vo(e,t,r,n=1){let i=new Float32Array(e),a=new Float32Array(t*r);for(let s=0;s<n;s++){for(let f=0;f<r;f++){const l=f*t;for(let o=0;o<t;o++){const c=o>0?o-1:0,u=o+1<t?o+1:t-1;a[l+o]=.25*i[l+c]+.5*i[l+o]+.25*i[l+u]}}for(let f=0;f<r;f++){const l=(f>0?f-1:0)*t,o=f*t,c=(f+1<r?f+1:r-1)*t;for(let u=0;u<t;u++)i[o+u]=.25*a[l+u]+.5*a[o+u]+.25*a[c+u]}}return i}function ps({bounds:e,hallBoxes:t=[],yardEdges:r=[],roadCast:n=[0,0],cellM:i=.5,sampleSrgb:a}={}){if(!e||typeof a!="function"||!t?.length)return null;const{west:s,east:f,south:l,north:o}=e,c=f-s,u=o-l;if(!(c>=4&&u>=4))return null;const h=Math.max(.48,Math.min(.85,Math.max(i||.5,Math.max(c,u)/512))),d=Math.max(8,Math.round(c/h)),p=Math.max(8,Math.round(u/h)),g=c/d,m=u/p,x=d*2,b=p*2,v=g*.5,w=m*.5,y=n?.[0]||0,z=y-(n?.[1]||0),k=new Float32Array(x*b),M=new Float32Array(x*b),S=new Float32Array(x*b),A=new Float32Array(x*b);for(let P=0;P<b;P++){const R=o-(P+.5)*w,T=P*x;for(let Q=0;Q<x;Q++){const ee=s+(Q+.5)*v,ce=a(ee,R),de=Vt(ce[0]),Ce=Vt(ce[1]-y),je=Vt(ce[2]-z),Ie=T+Q;M[Ie]=de,S[Ie]=Ce,A[Ie]=je,k[Ie]=ds(de,Ce,je)}}const C=d*p,U=new Float32Array(C),j=new Float32Array(C),D=new Float32Array(C),F=new Float32Array(C),E=new Float32Array(C),V=new Float32Array(C),_=new Float32Array(C),Y=new Float32Array(C);for(let P=0;P<p;P++){const R=o-(P+.5)*m,T=P*2*x,Q=T+x;for(let ee=0;ee<d;ee++){const ce=s+(ee+.5)*g,de=ee*2,Ce=T+de,je=Ce+1,Ie=Q+de,_e=Ie+1,Ze=.25*(M[Ce]+M[je]+M[Ie]+M[_e]),$e=.25*(S[Ce]+S[je]+S[Ie]+S[_e]),Ge=.25*(A[Ce]+A[je]+A[Ie]+A[_e]),Xe=k[Ce],nt=k[je],mt=k[Ie],Ct=k[_e];let Pt=Xe,ht=-1;for(const vt of[nt,mt,Ct])vt>=Pt?(ht=Pt,Pt=vt):vt>ht&&(ht=vt);const Ye=P*d+ee;U[Ye]=Ze,j[Ye]=$e,D[Ye]=Ge,F[Ye]=.25*(Xe+nt+mt+Ct),E[Ye]=.5*(Pt+ht);const dt=Math.max(Ze,$e,Ge),gt=Math.min(Ze,$e,Ge),It=Gn(.035,.095,($e-Math.max(Ze,Ge))/Math.max(.08,$e));V[Ye]=(1-Gn(.1,.22,dt-gt))*(1-It);const jt=bl(t,ce,R);_[Ye]=jt,Y[Ye]=yl(t,r,ce,R,jt)}}const L=(d>>1)+2,N=(p>>1)+2,G=new Float32Array(L*N),Z=new Float32Array(L*N),ne=new Float32Array(L*N),pe=new Float32Array(L*N),Me=new Float32Array(36),we=new Int32Array(36);for(let P=0;P<N;P++){const R=yt(P*2,0,p-1);for(let T=0;T<L;T++){const Q=yt(T*2,0,d-1),ee=R*d+Q,ce=P*L+T,de=_[ee];let Ce=0;for(const je of[3.5,7.5,11.5])for(let Ie=0;Ie<12;Ie++){const _e=Math.round(Q+us[Ie][0]*je/g),Ze=Math.round(R-us[Ie][1]*je/m);if(_e<0||_e>=d||Ze<0||Ze>=p)continue;const $e=Ze*d+_e,Ge=_[$e];if(!(Ge>1.8||Ge>de+1))continue;let Xe=Ce++;const nt=F[$e];for(;Xe>0&&Me[Xe-1]>nt;)Me[Xe]=Me[Xe-1],we[Xe]=we[Xe-1],Xe--;Me[Xe]=nt,we[Xe]=$e}if(Ce>=3){pe[ce]=Me[Math.min(Ce-1,Math.floor(Ce*.72))];const je=Math.max(1,Math.ceil(Ce*.45));let Ie=0,_e=0,Ze=0,$e=0;for(let Ge=0;Ge<je;Ge++){const Xe=we[Ge],nt=.05+Gn(.05,.14,Me[Ge]);Ie+=U[Xe]*nt,_e+=j[Xe]*nt,Ze+=D[Xe]*nt,$e+=nt}G[ce]=Ie/$e,Z[ce]=_e/$e,ne[ce]=Ze/$e}else G[ce]=U[ee],Z[ce]=j[ee],ne[ce]=D[ee],pe[ce]=F[ee]}}let ue=new Float32Array(C),ke=new Float32Array(C),me=new Float32Array(C);const J=new Float32Array(C),ge=new Float32Array(C);for(let P=0;P<p;P++){const R=P*.5,T=Math.floor(R),Q=R-T,ee=Math.min(N-1,T+1);for(let ce=0;ce<d;ce++){const de=ce*.5,Ce=Math.floor(de),je=de-Ce,Ie=Math.min(L-1,Ce+1),_e=T*L+Ce,Ze=T*L+Ie,$e=ee*L+Ce,Ge=ee*L+Ie,Xe=P*d+ce;ue[Xe]=xt(xt(G[_e],G[Ze],je),xt(G[$e],G[Ge],je),Q),ke[Xe]=xt(xt(Z[_e],Z[Ze],je),xt(Z[$e],Z[Ge],je),Q),me[Xe]=xt(xt(ne[_e],ne[Ze],je),xt(ne[$e],ne[Ge],je),Q),ge[Xe]=xt(xt(pe[_e],pe[Ze],je),xt(pe[$e],pe[Ge],je),Q)}}ue=vo(ue,d,p,1),ke=vo(ke,d,p,1),me=vo(me,d,p,1);for(let P=0;P<C;P++)J[P]=ds(ue[P],ke[P],me[P]);const H=(P,R,T)=>{const Q=(R-s)/v-.5,ee=(o-T)/w-.5,ce=Math.floor(Q),de=Math.floor(ee),Ce=Q-ce,je=ee-de,Ie=yt(ce,0,x-1),_e=yt(ce+1,0,x-1),Ze=yt(de,0,b-1),$e=yt(de+1,0,b-1),Ge=Ze*x,Xe=$e*x;return xt(xt(P[Ge+Ie],P[Ge+_e],Ce),xt(P[Xe+Ie],P[Xe+_e],Ce),je)},he=new Uint8Array(C),$=[[-1,-.5,0,.5,1],[-2,-1.5,-1,-.5,0],[0,.5,1,1.5,2]],Fe=[.88,1,1.14],Ae=[-.5,-.25,0,.25,.5],De=41,Pe=.22,Ee=20,Ve=new Float32Array(De),Te=new Float32Array(De),Ue=new Float32Array(De),Ke=(P,R)=>{const T=R/Pe+Ee,Q=yt(Math.floor(T),0,De-2),ee=Vt(T-Q);return P[Q]+(P[Q+1]-P[Q])*ee};for(let P=0;P<p;P++){const R=o-(P+.5)*m;for(let T=0;T<d;T++){const Q=P*d+T;if(Y[Q]<=.005||V[Q]<=.22||E[Q]<.42)continue;let ee=F[Q];for(let Ce=-2;Ce<=2;Ce++){const je=P+Ce;if(!(je<0||je>=p))for(let Ie=-2;Ie<=2;Ie++){const _e=T+Ie;_e>=0&&_e<d&&F[je*d+_e]<ee&&(ee=F[je*d+_e])}}if(E[Q]-ee<.024)continue;const ce=s+(T+.5)*g;let de=!1;for(let Ce=0;Ce<go.length&&!de;Ce++){const[je,Ie]=go[Ce],_e=-Ie,Ze=je;for(let $e=0;$e<$.length&&!de;$e++){const Ge=$[$e];for(let Xe=0;Xe<De;Xe++){const nt=(Xe-Ee)*Pe,mt=ce+je*nt,Ct=R+Ie*nt,Pt=H(k,mt+_e*Ge[0],Ct+Ze*Ge[0]),ht=H(k,mt+_e*Ge[1],Ct+Ze*Ge[1]),Ye=H(k,mt+_e*Ge[2],Ct+Ze*Ge[2]),dt=H(k,mt+_e*Ge[3],Ct+Ze*Ge[3]),gt=H(k,mt+_e*Ge[4],Ct+Ze*Ge[4]);Ve[Xe]=.2*(Pt+ht+Ye+dt+gt),Te[Xe]=.5*(Pt+ht),Ue[Xe]=.5*(dt+gt)}for(let Xe=0;Xe<Fe.length&&!de;Xe++){const nt=Fe[Xe],mt=.5*nt;for(let Ct=0;Ct<Ae.length&&!de;Ct++){const Pt=Ae[Ct]*nt;for(const ht of[0,-1,1,-2,2]){const Ye=Pt+ht*nt,dt=Ke(Ve,Ye-nt),gt=Ke(Ve,Ye),It=Ke(Ve,Ye+nt);if(Math.min(dt,gt,It)<.43||Math.max(dt,gt,It)-Math.min(dt,gt,It)>.21)continue;const jt=Ke(Ve,Ye-3*mt),vt=Ke(Ve,Ye-mt),Ut=Ke(Ve,Ye+mt),xn=Ke(Ve,Ye+3*mt);if(dt-jt<.012||dt-vt<.012||gt-vt<.012||gt-Ut<.012||It-Ut<.012||It-xn<.012)continue;const sn=Ke(Te,Ye-nt),zn=Ke(Te,Ye),An=Ke(Te,Ye+nt),pt=Ke(Te,Ye-mt),rn=Ke(Te,Ye+mt);if(Math.min(sn-pt,zn-pt,zn-rn,An-rn)<.008)continue;const Cn=Ke(Ue,Ye-nt),jn=Ke(Ue,Ye),la=Ke(Ue,Ye+nt),qe=Ke(Ue,Ye-mt),Qe=Ke(Ue,Ye+mt);if(Math.min(Cn-qe,jn-qe,jn-Qe,la-Qe)>=.008){de=!0;break}}}}}}de&&(he[Q]=1)}}const ot=new Uint8Array(C);for(let P=0;P<p;P++)for(let R=0;R<d;R++)if(he[P*d+R])for(let T=-3;T<=3;T++){const Q=P+T;if(!(Q<0||Q>=p))for(let ee=-3;ee<=3;ee++)ee*ee+T*T<=10&&R+ee>=0&&R+ee<d&&(ot[Q*d+R+ee]=1)}const Ne=new Uint8Array(C),q=new Uint8Array(C);for(let P=0;P<C;P++){if(ot[P]||Y[P]<=.005||_[P]<.32||V[P]<=.34)continue;const R=E[P],T=R-J[P];R>=.48&&T>=.085&&(Ne[P]=1,R>=.57&&T>=.155&&(q[P]=1))}const ie=new Uint8Array(C),ye=new Int32Array(C),se=new Uint8Array(C),re=g*m;xo(Ne,d,p,ie,ye,P=>{if(!P.some(Q=>q[Q]))return;const{minW:R}=Bo(P,d,g,m),T=P.length*re;if(R>6.4||T>115&&R>4.8)for(let Q=0;Q<P.length;Q++){const ee=P[Q],ce=E[ee]-ge[ee];ce>=.13&&(se[ee]=ce>=.18?2:1)}else for(let Q=0;Q<P.length;Q++)se[P[Q]]=2});const O=new Uint8Array(C);xo(se,d,p,ie,ye,P=>{if(P.some(R=>se[R]===2))for(let R=0;R<P.length;R++)O[P[R]]=1});const te=new Uint8Array(C);for(let P=0;P<p;P++)for(let R=0;R<d;R++)if(O[P*d+R])for(let T=-1;T<=1;T++){const Q=P+T;if(!(Q<0||Q>=p))for(let ee=-1;ee<=1;ee++){const ce=R+ee;if(ce<0||ce>=d)continue;const de=Q*d+ce;!ot[de]&&Y[de]>.005&&V[de]>.28&&(te[de]=1)}}const le=new Uint8Array(x*b);for(let P=0;P<p;P++){const R=P*2*x,T=R+x;for(let Q=0;Q<d;Q++){const ee=P*d+Q;if(!te[ee])continue;const ce=Math.max(.41,J[ee]+.065),de=Q*2;k[R+de]>=ce&&(le[R+de]=1),k[R+de+1]>=ce&&(le[R+de+1]=1),k[T+de]>=ce&&(le[T+de]=1),k[T+de+1]>=ce&&(le[T+de+1]=1)}}const B=Ml(le,x,b,v,w),I=new Uint8Array(O),K=new Float32Array(k);for(let P=0;P<B.length;P++){const R=B[P],T=R%x,Q=(R-T)/x,ee=T>>1,ce=Q>>1,de=ce*d+ee;I[de]=1;let Ce=.75;for(let je=-2;je<=2;je++){const Ie=yt(ce+je,0,p-1);for(let _e=-2;_e<=2;_e++){const Ze=yt(ee+_e,0,d-1);Ce=Math.max(Ce,E[Ie*d+Ze])}}for(let je=-1;je<=1;je++){const Ie=yt(Q+je,0,b-1);for(let _e=-1;_e<=1;_e++){const Ze=yt(T+_e,0,x-1),$e=Ie*x+Ze;K[$e]<Ce&&(K[$e]=Ce)}}}const X=new Uint8Array(C);for(let P=0;P<p;P++){const R=o-(P+.5)*m;for(let T=0;T<d;T++){const Q=P*d+T;if(!I[Q])continue;const ee=s+(T+.5)*g,ce=J[Q];let de=!1;for(let Ce=0;Ce<go.length&&!de;Ce++){const[je,Ie]=go[Ce],_e=-Ie,Ze=je;let $e=0,Ge=H(K,ee,R);for(const Ye of[-.32,-.16,.16,.32]){const dt=H(K,ee+je*Ye,R+Ie*Ye);dt>Ge&&(Ge=dt,$e=Ye)}const Xe=ee+je*$e,nt=R+Ie*$e,mt=Math.min(H(K,Xe-je*.48,nt-Ie*.48),H(K,Xe-je*.76,nt-Ie*.76)),Ct=Math.min(H(K,Xe+je*.48,nt+Ie*.48),H(K,Xe+je*.76,nt+Ie*.76)),Pt=Math.max(.042,(Ge-ce)*.58);if(Math.min(Ge-mt,Ge-Ct)<Pt)continue;let ht=0;for(const Ye of[1,-1])for(let dt=1;dt<=7;dt++){const gt=Ye*dt*.45,It=Xe+_e*gt,jt=nt+Ze*gt;let vt=0,Ut=H(K,It,jt);for(const rn of[-.15,.15]){const Cn=H(K,It+je*rn,jt+Ie*rn);Cn>Ut&&(Ut=Cn,vt=rn)}if(Math.abs(Ut-Ge)>.18)break;const xn=It+je*vt,sn=jt+Ie*vt,zn=Math.min(H(K,xn-je*.48,sn-Ie*.48),H(K,xn-je*.76,sn-Ie*.76)),An=Math.min(H(K,xn+je*.48,sn+Ie*.48),H(K,xn+je*.76,sn+Ie*.76)),pt=Math.max(.038,(Ut-ce)*.54);if(Math.min(Ut-zn,Ut-An)<pt)break;ht++}ht*.45>=2.5&&(de=!0)}de&&(X[Q]=1)}}const oe=new Uint8Array(C);for(let P=0;P<C;P++)I[P]&&!X[P]&&!ot[P]&&(oe[P]=1);const ae=new Uint8Array(C);for(let P=0;P+1<p;P++){const R=P*d,T=R+d;for(let Q=0;Q+1<d;Q++)oe[R+Q]&&oe[R+Q+1]&&oe[T+Q]&&oe[T+Q+1]&&(ae[R+Q]=ae[R+Q+1]=ae[T+Q]=ae[T+Q+1]=1)}const be=new Uint8Array(oe);for(let P=0;P<p;P++)for(let R=0;R<d;R++){const T=P*d+R;if(!be[T]||ae[T])continue;let Q=0;for(let ee=-1;ee<=1;ee++){const ce=P+ee;if(!(ce<0||ce>=p))for(let de=-1;de<=1;de++)(de||ee)&&R+de>=0&&R+de<d&&oe[ce*d+R+de]&&Q++}Q<=1&&(be[T]=0)}const ve=new Uint8Array(C);xo(be,d,p,ie,ye,P=>{if(!P.some(ee=>ae[ee])||P.length*re<.65)return;const{minW:T,maxL:Q}=Bo(P,d,g,m);if(!(T<.75&&Q>2.4)&&!(T>6.4))for(let ee=0;ee<P.length;ee++)ve[P[ee]]=1});const Se=new Uint8Array(C),ze=new Uint8Array(C);for(let P=0;P<p;P++)for(let R=0;R<d;R++)if(ve[P*d+R])for(let T=-2;T<=2;T++){const Q=P+T;if(!(Q<0||Q>=p))for(let ee=-2;ee<=2;ee++){const ce=R+ee;ce<0||ce>=d||(Math.hypot(ee*g,T*m)<=1.05&&(Se[Q*d+ce]=1),Math.abs(ee)<=1&&Math.abs(T)<=1&&(ze[Q*d+ce]=1))}}const Be=new Uint8Array(C),We=new Uint8Array(ve),fe=new Uint8Array(C);for(let P=0;P<C;P++)X[P]&&(ze[P]?ot[P]||(We[P]=1):Se[P]||(fe[P]=1));xo(X,d,p,ie,ye,P=>{if(!P.some(T=>ze[T])){for(let T=0;T<P.length;T++)Be[P[T]]=1;return}const R=[];for(let T=0;T<P.length;T++)fe[P[T]]&&R.push(P[T]);if(R.length>=3){const{maxL:T}=Bo(R,d,g,m);if(T>=2.35){for(let Q=0;Q<P.length;Q++)ze[P[Q]]||(Be[P[Q]]=1);return}}for(let T=0;T<P.length;T++)ot[P[T]]||(We[P[T]]=1)});const xe=new Uint8Array(C),He=Math.min(.82,Math.max(.62,Math.hypot(g,m)*.98)),Oe=Math.max(1,Math.ceil(He/g)),ut=Math.max(1,Math.ceil(He/m));for(let P=0;P<p;P++)for(let R=0;R<d;R++)if(We[P*d+R])for(let T=-ut;T<=ut;T++){const Q=P+T;if(!(Q<0||Q>=p))for(let ee=-Oe;ee<=Oe;ee++){if(Math.hypot(ee*g,T*m)>He)continue;const ce=R+ee;if(ce<0||ce>=d)continue;const de=Q*d+ce;!ot[de]&&!Be[de]&&(xe[de]=1)}}let it=new Float32Array(C);for(let P=0;P<C;P++)xe[P]&&(it[P]=1);for(let P=0;P<4;P++){it=vo(it,d,p,1);for(let R=0;R<C;R++)xe[R]?it[R]=1:(ot[R]||Be[R])&&(it[R]=0)}const rt=new Uint8Array(C*4);for(let P=0;P<C;P++){const R=P*4,T=Gn(0,.92,it[P])*Y[P];rt[R]=Math.round(Vt(ue[P])*255),rt[R+1]=Math.round(Vt(ke[P])*255),rt[R+2]=Math.round(Vt(me[P])*255),rt[R+3]=Math.round(Vt(T)*255)}return{width:d,height:p,bounds:{west:s,east:f,south:l,north:o},dxM:g,dyM:m,data:rt}}function Sl(e,t,r,n){const{width:i,height:a,data:s}=e,f=(r-t.west)/(t.east-t.west),l=(t.north-n)/(t.north-t.south),o=Vt(f)*i-.5,c=Vt(l)*a-.5,u=Math.floor(o),h=Math.floor(c),d=o-u,p=c-h,g=yt(u,0,i-1),m=yt(u+1,0,i-1),x=yt(h,0,a-1),b=yt(h+1,0,a-1),v=(x*i+g)*4,w=(x*i+m)*4,y=(b*i+g)*4,z=(b*i+m)*4;return[0,1,2].map(k=>xt(xt(s[v+k],s[w+k],d),xt(s[y+k],s[z+k],d),p)/255)}function kl(e,{hallBoxes:t=[],yardEdges:r=[],roadCast:n=[0,0]}={}){const i=e?.texture?.image;if(!i?.width||!i?.height||!t?.length)return null;const a=wl(e,t,r);if(!a)return null;let s=null;if(i.data?.length>=i.width*i.height*4)s=ps({bounds:a,hallBoxes:t,yardEdges:r,roadCast:n,sampleSrgb:(h,d)=>Sl(i,e,h,d)});else if(typeof document<"u"){const h=a.east-a.west,d=a.north-a.south,p=Math.max(.48,Math.min(.85,Math.max(.5,Math.max(h,d)/512))),g=Math.max(8,Math.round(h/p)),m=Math.max(8,Math.round(d/p)),x=g*2,b=m*2,v=document.createElement("canvas");try{v.width=x,v.height=b;const w=v.getContext("2d",{willReadFrequently:!0});if(!w)return null;const y=e.east-e.west,z=e.north-e.south,k=(a.west-e.west)/y*i.width,M=(e.north-a.north)/z*i.height,S=h/y*i.width,A=d/z*i.height;w.drawImage(i,k,M,S,A,0,0,x,b);const C=w.getImageData(0,0,x,b).data,U=h/x,j=d/b;s=ps({bounds:a,hallBoxes:t,yardEdges:r,roadCast:n,cellM:p,sampleSrgb:(D,F)=>{const E=(D-a.west)/U-.5,V=(a.north-F)/j-.5,_=Math.floor(E),Y=Math.floor(V),L=E-_,N=V-Y,G=yt(_,0,x-1),Z=yt(_+1,0,x-1),ne=yt(Y,0,b-1),pe=yt(Y+1,0,b-1),Me=(ne*x+G)*4,we=(ne*x+Z)*4,ue=(pe*x+G)*4,ke=(pe*x+Z)*4;return[0,1,2].map(me=>xt(xt(C[Me+me],C[we+me],L),xt(C[ue+me],C[ke+me],L),N)/255)}})}catch{return null}finally{v.width=v.height=0}}if(!s)return null;const f=new Ln(s.data,s.width,s.height,ni,mr);f.minFilter=Zt,f.magFilter=Zt,f.wrapS=_o,f.wrapT=_o,f.generateMipmaps=!1,f.flipY=!1,f.needsUpdate=!0;const{west:l,north:o,east:c,south:u}=s.bounds;return{texture:f,blobMap:s,boundsVector:new Sn(l,o,1/(c-l),1/(u-o)),dispose(){f.dispose()}}}const zl=`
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
`;function Al(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const f of t)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let l=1;l<f.points.length;l++){const[o,c]=f.points[l-1],u=f.points[l][0]-o,h=f.points[l][1]-c,d=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let p=0;p<d;p++){const g=(p+.5)/d,m=Math.floor(o+u*g-r[0]+80),x=Math.floor(r[1]-c-h*g+80);if(m<0||m>=160||x<0||x>=160)continue;const b=4*(160*x+m),v=e[b],w=e[b+1],y=e[b+2];e[b+3]!==255||w<55||w>175||Math.max(v,w,y)-Math.min(v,w,y)>36||n.set(b,[w-v,w-y])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(f=>i.map(l=>l[f]).sort((l,o)=>l-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([f,l])=>Math.abs(f-a)<=7&&Math.abs(l-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Xa(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:l}=e;return i.drawImage(e.texture.image,a-r[0]+80,r[1]-s+80,f-a,s-l),Al(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function Cl(e,t){const r=[];for(const i of e||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const f=s[0]-a[0],l=s[1]-a[1];Math.hypot(f,l)<2||r.push([a[0],a[1],f,l])}const n=([i,a,s,f])=>Math.hypot(i+s/2-t[0],a+f/2-t[1]);return r.sort((i,a)=>n(i)-n(a)).slice(0,8)}function jl(e,t,r,n,i){if(!(n>0))return[];const a=e.filter(p=>p.jimok==="과"&&p.points?.length>=3).map(p=>({a:p,d:Je(p,t,!0)})).filter(p=>p.d<r*r).sort((p,g)=>p.d-g.d),s=[];let f=3200;for(const{a:p}of a){const[g,m]=fi(p.points),x=Math.hypot(g,m),b=g/x,v=m/x,w=([F,E])=>F*b+E*v,y=([F,E])=>E*b-F*v,z=F=>{const E=p.points.map(F),V=Math.min(...E),_=Math.max(...E);return[(V+_)/2,(_-V)/2]},[k,M]=z(w),[S,A]=z(y),C=Math.max(1.3-M,w(t)-k-r),U=Math.min(M-1.3,w(t)-k+r),j=Math.max(1.3-A,y(t)-S-r),D=Math.min(A-1.3,y(t)-S+r);for(let F=Math.ceil(C/5);F<=U/5&&f>0;F++)for(let E=Math.ceil(j/4);E<=D/4&&f>0;E++,f--){const V=[b*(k+F*5)-v*(S+E*4),v*(k+F*5)+b*(S+E*4)],_=Math.hypot(V[0]-t[0],V[1]-t[1]);if(_>r)continue;const Y=Pa(p.points,V,!0);!Y.inside||Y.min<1.69||p.holes?.some(L=>{const N=Pa(L,V,!0);return N.inside||N.min<1.69})||s.push({p:V,d:_,plot:p,column:F})}if(!f)break}const l=s.sort((p,g)=>p.d-g.d);if(l.length<=n)return l.map(p=>p.p);const o=[];let c=0;for(;c<l.length&&o.length<Math.floor(n/3)&&c<n*5;){const{p}=l[c++];(!i||i(p))&&o.push(p)}if(l.splice(0,c),!l.length)return o;const u=Math.ceil(l.length/(n-o.length)),h=new Map;for(const{plot:p,column:g,p:m}of l){h.has(p)||h.set(p,new Map);const x=h.get(p);x.has(g)||x.set(g,[]),x.get(g).push(m)}const d=[];for(const p of h.values()){const g=Array.from(p.values()).flat(),m=Math.ceil(g.length/4);for(let x=0;x<m;x++){const b=x%u;d.push({rank:b+(x+.5)/m,points:g.slice(4*x,4*x+4)})}}return o.concat(d.sort((p,g)=>p.rank-g.rank).flatMap(p=>p.points)).slice(0,n*5)}const mi=14,on=34,Oo=135,qn=1.24,gi=e=>e/2+(e<=6?2.1:4.6);function Go(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-on)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=on-2;s++){const f=s/on,l=r(e.en.map((o,c)=>o+(t.en[c]-o)*f),1.14);if(!l||e.top+(t.top-e.top)*f-2.48*f*(1-f)-l.y<5)return}if(n===null)return!0;const a=new Mt(0,1,0);for(let s=0;s<e.studs.length;s++){const f=e.studs[s],l=t.studs[s];let o=new Mt(f[0],e.top,f[2]);for(let c=1;c<=i;c++){const u=c/i,h=new Mt(f[0]+(l[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(l[2]-f[2])*u),d=h.clone().sub(o),p=d.length(),g=new gr().setFromUnitVectors(a,d.normalize()),m=h.clone().lerp(o,.5);n.push([m.x,m.y,m.z,.032,p,.032,0,2698545,!1,g]),o=h}}return!0}const no=(e,t)=>e[0]-t[0]||e[1]-t[1],un=e=>e[0]+","+e[1],Pl=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},Ul=Math.tan(Math.PI/8);function Ua(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1],f=n*a+i*s;return f>0&&Math.abs(n*s-i*a)<=f*Ul}const Fl=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function Fa(e){return xi(e)}const Il=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Bl(e,t){return!Il.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function Rl(e){if(e.roads.length<2)return e;const t=new Map;if(xi(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const a=new Set,s=[];for(const f of i){const l=t.get(f);l?a.has(l)||(a.add(l),s.push(l)):s.push(f)}return s}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function xi(e,t,r){const n=[],i=new Map;for(const l of e){if(!l?.points?.length||!l.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of l.points){const h=o.at(-1);(!h||no(h,u))&&o.push(u)}if(o.length<2)continue;const c={...l,points:o,sourceRoad:l};n.push(c);for(const u of[0,o.length-1]){const h=un(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:c,i:u})}}for(const{points:l}of n)for(let o=1;o<l.length-1;o++)i.delete(un(l[o]));if(r&&r.length>e.length){const l=new Set(e);for(const o of r)if(!l.has(o))for(const c of o.points)i.get(un(c))?.some(u=>u.row.bridge)&&i.delete(un(c))}const a=new Map;for(const l of i.values()){if(l.length!==2)continue;const[o,c]=l;if(o.row===c.row||!Fl(o.row,c.row)||t&&!Bl(o.row,c.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];Ua(u(o),o.row.points[o.i],u(c))&&a.set(un(o.row.points[o.i]),l)}const s=new Set,f=[];for(const l of n){if(s.has(l))continue;const o=a.has(un(l.points[0]));if(o&&a.has(un(l.points.at(-1)))||t&&!o&&!a.has(un(l.points.at(-1))))continue;const c=[];let u=l,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),c.push(u.sourceRoad);const g=h?u.points.slice().reverse():u.points;for(const x of g){const b=d.at(-1),v=d.at(-2);b&&!no(b,x)||(v&&Pl(v,b,x)&&Math.hypot(x[0]-v[0],x[1]-v[1])<2e3&&d.pop(),d.push(x))}const m=a.get(un(g.at(-1)))?.find(x=>x.row!==u);u=m?.row,h=!!m?.i}no(d[0],d.at(-1))>0&&d.reverse();const p={...l.sourceRoad,points:d};if(t){if(c.length>1)for(const g of c)t.set(g,p)}else f.push(p)}if(!t){for(const l of n)s.has(l)||f.push(l.sourceRoad);return f.sort((l,o)=>no(l.points[0],o.points[0])||no(l.points.at(-1),o.points.at(-1))||l.width-o.width)}}function Dl(e){if(!e.some(i=>i[8]))return new No;const t=new No(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const a=r.getX(i),s=r.getZ(i),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const l=Math.hypot(a,s);r.setX(i,f*a/l),r.setZ(i,f*s/l),n.getY(i)||n.setXYZ(i,a/l,0,s/l)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function vi(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,a=Math.min(t.half,r.r*.88)*Math.abs(i),s=e.get(r.line)||[];for(const f of[-1,1]){const l=n+f*r.r/i,o=Math.min(1.5,.38*r.r);l<-o||l>t.length+o||s.push({c:t,side:f,at:l,half:a})}s.length&&e.set(r.line,s)}function Ll(e,t,r,n){if(!t?.length)return[];const{a:i,b:a,normalA:s,normalB:f,side:l,width:o}=e,c=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(v,w=c)=>v.map((y,z)=>y-l*(o/2+.15)*w[z]),h=u(i,s),d=u(a,f),[p,g]=r(h),[m,x]=r(d),b=[];for(const v of t){if(v.side!==l)continue;const{c:w,at:y,half:z}=v,k=(m-p)*w.dz-(x-g)*w.dx;if(Math.abs(k)<.76*Math.hypot(m-p,x-g)||Math.abs(k)<.01)continue;const M=((w.x-p)*w.dz-(w.z-g)*w.dx)/k,S=(p-w.x+(m-p)*M)*w.dx+(g-w.z+(x-g)*M)*w.dz;if(Math.abs(S-y)>1.6)continue;const A=M*n,C=z*n/Math.abs(k);if(A+C+1.2<0||A-C-1.2>n)continue;const U=h.map((F,E)=>F+(d[E]-F)*M),j=(d[0]-h[0])/n,D=(d[1]-h[1])/n;b.push({lo:A-C,hi:A+C,point:U,tx:j,tz:D})}return b}function El(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:a,tx:s,tz:f})=>{if(t<=n-1.2||t>=i+1.2)return!1;const l=Math.hypot(s,f);for(let o=1;o<e.points.length;o++){const[c,u]=e.points[o-1],h=e.points[o][0]-c,d=e.points[o][1]-u,p=h*f-d*s;if(!p||Math.abs(p)<.5*l*Math.hypot(h,d))continue;const g=((a[0]-c)*f-(a[1]-u)*s)/p;if(Math.abs(g-Math.max(0,Math.min(1,g)))*Math.hypot(h,d)>1.5)continue;const m=((a[0]-c)*d-(a[1]-u)*h)/p;if(Math.abs(m)<=(i-n)/2)return!0}return!1})}function _l(e,t){const r=[];for(const{lo:i,hi:a}of e)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<t-.001&&r.push(s);function n(i){let a=0;for(const{lo:s,hi:f}of e)a=Math.max(a,1-Math.max(s-i,i-f,0)/1.2);return a}return{rows:r,depth:n}}const Le=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Nl=new Set(["school","university","kindergarten","college"]),Vl=new Set(["civic","government","public","hospital","train_station"]),Tl=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),bi=new Set(["greenhouse","glasshouse"]),yi=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ya=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]);function Wl(e){return Ya.has(e?.building)||e?.useGroup==="house"}const wi=new Set(["retail","supermarket","commercial","office","hotel"]),qo=new Set(["factory","industrial","manufacture"]),Ia=new Set(["warehouse","hangar","shed"]);function Mi(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(Wt(e))/2,span:t}}function aa(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,a=0,s=0,f=0,l=e.shops?.length||0,o=0,c=0;for(const p of t){if(p?.size)continue;const g=p?.building,{area:m,span:x}=Mi(p?.points),b=Number(p?.height)||0,v=Number(p?.floors||p?.levels||p?.housingFloors)||0,w=r.length>0&&Array.isArray(p?.points)&&p.points.length>0&&r.some(y=>Je(y,p.points[0],!0)===0);(b>=16||v>=5)&&o++,p?.industrial===!0||qo.has(g)||Ia.has(g)||!p?.residential&&(w||!g&&v<=3&&(!b||b<=15)&&(x>=20&&m>=240||(v===1||!v&&b>0&&b<=9.5)&&x>=18&&m>=200))&&p?.industrial!==!1?(i++,a+=m,c+=m,(p?.industrial===!0||qo.has(g))&&n++):bi.has(g)||yi.has(g)?(s++,c+=m):Ya.has(g)||p?.residential&&v>0&&v<=3?(f++,c+=m):wi.has(g)?(l++,c+=m):(p?.residential||g==="apartments")&&(c+=m)}const h=(e.land||[]).some(p=>p?.kind==="field"||p?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&i>=1||(a>=4e3||n>=3)&&(i>=3&&(i>=(f+l)*.35||a>=c*.4)||i>=2&&l<=3&&o<=2)?"industrial":(s>=1||h||t.length>=2&&t.length<30&&f>=1)&&o<=2&&l<4?"rural":t.length>=3||l>0||o>0?"urban":null}function Si(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([s,f],[l,o])=>[s+l/n.length,f+o/n.length],[0,0]);if(!r.some(s=>Je(s,i,!0)===0&&n.every(([f,l])=>Je(s,[.8*f+.2*i[0],.8*l+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:f}=Mi(n),l=f/s;if(s>=22&&l>=4&&l<=10&&s>=3.5*l&&n.every(([o,c],u)=>{const[h,d]=n[(u+1)%4],[p,g]=n[(u+3)%4];return Math.abs((h-o)*(p-o)+(d-c)*(g-c))<.06*f}))return Le.greenhouse}return Le.barn}function Hl(e,t,{kind:r,levels:n,hall:i,district:a,area:s=0,span:f=0,inIndustrialZone:l=!1,crops:o}={}){const c=Le,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return c.apartment;if(bi.has(u))return c.greenhouse;if(yi.has(u))return c.barn;if(Tl.has(u))return c.religious;if(Nl.has(u))return c.school;if(Vl.has(u))return c.civic;if(e.industrial===!0)return Ia.has(u)?c.warehouse:qo.has(u)?c.factory:i>=32&&n===1?c.warehouse:c.factory;if(u==="apartments")return c.apartment;if(Ya.has(u))return c.house;if(u==="office"||u==="hotel")return n<=4?c.shop:c.other;if(wi.has(u))return c.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return c.other;if(e.residential)return n>=5||t>=16?c.apartment:c.house;if(!l&&n===1){const h=Si(e,t,o);if(h)return h}if(e.industrial!==!1){if(Ia.has(u))return c.warehouse;if(qo.has(u))return c.factory;if(i>0&&n===1)return i>=32?c.warehouse:c.factory}return e.size?c.other:(l||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||s>=420)&&n===1?c.warehouse:c.factory:a==="rural"?n===1&&f>=17&&s>=150&&e.industrial!==!1?c.warehouse:n<=2&&t<=9?c.house:n<=4?c.shop:c.other:a==="urban"?n<=8&&t<=30?c.shop:c.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?c.shop:c.other}const ki=new Set(["primary","secondary","tertiary"]),zi=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Ol=new Set(["asphalt","paved"]),Gl=new Set(["driveway","parking_aisle","alley"]),ql=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),Xo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),io=e=>e!=null&&!["no","false","0"].includes(String(e));function Xl(e){return e.frontage===!1?!1:(ki.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!io(e.bridge)&&!io(e.tunnel)&&!e.tracktype&&!io(e.ramp)&&!io(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||zi.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Ba(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function da(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?Ba(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Ba(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Yl(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(Xo))continue;let a=0,s=0;for(const[o,c]of i)a+=o,s+=c;const f=Number(n.floors??n.levels??n.housingFloors)||0,l=ql.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/i.length,s/i.length,l])}return t}function Kl(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))Xo(r?.point)&&t.push(r.point);return t}function $l({a:e,dx:t,dy:r,length:n},i,a){let s=0,f=0;for(const[l,o,c]of i){const u=l-e[0],h=o-e[1],d=u*t+h*r;if(d>=-30&&d<=n+30&&Math.abs(t*h-r*u)<=60){if(++s>=3)return!0;c&&f++}}return!!(s>=2&&(f>=1||a.some(([l,o])=>{const c=l-e[0],u=o-e[1],h=c*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*c)<=48})))}function Zl({line:e,a:t,dx:r,dy:n,length:i},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Gl.has(e.service)||e.surface&&!Ol.has(e.surface)||a.length<6)return!1;let f=0,l=0,o=0;for(const[c,u,h]of a){const d=c-t[0],p=u-t[1],g=d*r+p*n,m=Math.abs(r*p-n*d);g>=-25&&g<=i+25&&m<=55&&(f++,h&&o++,g>=-18&&g<=i+18&&m<=36&&l++)}return!!(a.length>=10&&f>=6&&l>=3||f>=4&&l>=2&&(o>=2||s.some(([c,u])=>{const h=c-t[0],d=u-t[1],p=h*r+d*n;return p>=-25&&p<=i+25&&Math.abs(r*d-n*h)<=45})))}function Jl(e,t){const{line:r,a:n,dx:i,dy:a,length:s}=e;let f=0,l;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const c=o.a[0]-n[0],u=o.a[1]-n[1],h=c*i+u*a,d=h+o.length*(o.dx*i+o.dy*a),p=Math.max(0,Math.min(h,d)),g=Math.min(s,Math.max(h,d));if(g<=p)continue;const m=g-p<Math.min(4,.6*s,.6*o.length);if(m&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((p+g)*.5-h)/(d-h),b=i*u-a*c+x*o.length*(i*o.dy-a*o.dx),v=(r.width+o.line.width)*.5;if(Math.abs(b)<v*.55||Math.abs(b)>v+10)continue;const w=b>0?1:2;if(m){const y=l;if(l={q:o,side:w,span:g-p},!y||y.side!==w||y.q.line!==o.line||y.q.index+1!==o.index||y.q.dx*o.dx+y.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||y.span+g-p<s-1e-8)continue}f|=w}return f}function Ql(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function ec(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=Yl(t),n=Kl(e.shops),i=aa(e)==="urban",a=[],s=[];let f=2048;const l=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!Xl(u)||!Array.isArray(u.points))continue;const h=da(u,1),d=da(u,-1),p=h!==null||d!==null;(h||d?l:o).push({line:u,explicit:p})}for(const{line:u,explicit:h}of l.concat(o).slice(0,130)){const d=io(u.oneway)||u.paintFlow==="one-way";for(let p=1;p<u.points.length&&f>0&&a.length<768;p++,f--){const g=u.points[p-1],m=u.points[p];if(!Xo(g)||!Xo(m))continue;const x=m[0]-g[0],b=m[1]-g[1],v=Math.hypot(x,b);v>=.05&&a.push({line:u,explicit:h,oneway:d,index:p,a:g,b:m,dx:x/v,dy:b/v,length:v})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:h,a:d,b:p,dx:g,dy:m,explicit:x}=u,b=h.lanes>=4&&h.width>=10&&(zi.has(h.surface)||!h.surface&&i),v=ki.has(h.roadClass)&&h.width>=5&&(b||i&&$l(u,r,n)),w=i&&Zl(u,r,n);if(!x&&!v&&!w)continue;const y=Jl(u,a),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const k of[1,-1]){if(y&(k>0?1:2)||da(h,k)===!1)continue;const M=Ba(h,k)??z,S=k*(h.width*.5+M*.5+.15),A=([j,D])=>[j-m*S,D+g*S],C={a:A(d),b:A(p),width:M,owner:h,side:k},U=c.get(k);if(U?.line===h&&Ql(U,{...u,edge:C},S),c.set(k,{...u,edge:C}),s.push(C),s.length===384)return s}}return s}const ms=e=>Number.isFinite(e)&&Math.abs(e)<=$t+.01,tc=e=>Array.isArray(e)&&e.length===2&&ms(e[0])&&ms(e[1]),Ka=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(tc),pa=e=>Ka(e,3)&&Math.abs(Wt(e))>2,ma=(e,t)=>Array.isArray(e)?e.slice(0,t):[],Yo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Ra=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function nc({latitude:e,longitude:t}={}){const r=[[0,-$t],[0,$t],[1,-$t],[1,$t]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(t+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,i)=>r.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function Ro(e,t,r,n){const i=Yo(t,r);if(i<2)return!1;const a=(r[0]-t[0])/i,s=(r[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,l=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=f(e.a),c=f(e.b);return Math.min(o,c)>=-1.5&&Math.max(o,c)<=i+1.5&&Math.abs(o-c)>=.96*Yo(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=n}function oc(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const f=Ra(s.a,s.b,.5);for(const l of r){const o=l.points;if(a-=o.length,a<0)return;if(l.holes?.length||!o.some((h,d)=>{const p=o[(d+1)%o.length];return!n(h,p)&&Ro(s,h,p,8)}))continue;const c=Je(l,f,!0);if(c<.25||c>64)continue;i.every(h=>!Ka(h?.points,2)||(a-=h.points.length,a<0)?!1:Je(h,f,!1)>(Math.sqrt(c)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function ac(e){const t=[],r=nc(e?.origin||{}),n=new Set;let i=1600;function a(o,c,u,h=!1,d,p=!1,g=!1){const m=Yo(o,c);if(m<.5||m>i||t.length>=160||r(o,c))return;const x=[o,c].map(b=>b.map(v=>Math.round(v*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),i-=m,t.push({a:o.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&p?{agri:!0}:{},...u==="retaining"&&g?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of ma(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!Ka(o.points,2)))for(let c=1;c<o.points.length;c++){if(o.inferred){const u=o.points[c-1],h=o.points[c];if(r(u,h)||t.some(d=>Ro(d,u,h,1.6)||Ro({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[c-1],o.points[c],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=ma(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!pa(o.points))return!1;const c=o.housingFloors??o.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Wt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return oc(e,t,s,r),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let l=5e5;for(const o of ma(e.estates,20)){if(!pa(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:c,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(pa))continue;const h=u.reduce((p,g)=>p+g.length,c.length),d=p=>(l-=h,l>=0&&Je(o,p,!0)===0);if(!s.some(p=>p.points.every(d))){if(l<0)break;continue}for(let p=0;p<c.length;p++){const g=c[p],m=c[(p+1)%c.length],x=Yo(g,m);if(r(g,m))continue;for(const M of f)!M.residential&&Ro(M,g,m,1.5)&&(M.residential=!0);if(x<6||t.length>=160||i<.5)continue;const b=(m[0]-g[0])/x,v=(m[1]-g[1])/x,w=M=>(M[0]-g[0])*b+(M[1]-g[1])*v,y=M=>Math.abs((M[0]-g[0])*v-(M[1]-g[1])*b)<1.5;if(t.some(M=>y(M.a)&&y(M.b)&&Math.min(w(M.a),w(M.b))<x&&Math.max(w(M.a),w(M.b))>0))continue;const z=Math.ceil(x/32),k=Math.min(3,x*.2)/x;for(let M=0;M<z&&(a(Ra(g,m,M/z+k),Ra(g,m,(M+1)/z-k),"hedge",!0),!(t.length>=160||i<.5));M++);}}return t}const sc=new Set(["primary","secondary","tertiary","trunk","minor","service"]),gs=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),xs=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function ic(e,t,r,n,i,a){const s=a*a;for(const f of e){const l=f.b[0]-f.a[0],o=f.b[1]-f.a[1],c=Math.hypot(l,o);if(c<.4||Math.abs((l*n+o*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*l+(r-f.a[1])*o)/(c*c))),h=f.a[0]+l*u-t,d=f.a[1]+o*u-r;if(h*h+d*d<=s)return!0}return!1}function rc(e,t,r,n,i){for(const a of e){if(a.owner!==t||a.side!==r)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],l=s*s+f*f;if(l<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*f)/l;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function lc(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!sc.has(f.roadClass)||gs.has(f.highway)||gs.has(f.subclass))continue;const l=Number(f.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=l*.5;for(let c=1;c<f.points.length&&a.length<96&&s>=4;c++){const u=f.points[c-1],h=f.points[c];if(!xs(u)||!xs(h))continue;const d=h[0]-u[0],p=h[1]-u[1],g=Math.hypot(d,p);if(g<3.5)continue;const m=d/g,x=p/g,b=Math.max(1,Math.ceil(g/6));for(const v of[1,-1]){const w=-x*v,y=m*v,z=[];for(let k=0;k<b;k++){const M=k/b,S=(k+1)/b,A=(M+S)*.5,C=u[0]+d*A,U=u[1]+p*A;if(Math.max(Math.abs(C),Math.abs(U))>$t-4)continue;const j=rc(r,f,v,C,U),D=i(C+w*o,U+y*o),F=i(C+w*(o+j+4.5),U+y*(o+j+4.5)),E=i(C+w*(o+j+9),U+y*(o+j+9));if(![D,F,E].every(Number.isFinite))continue;const V=E-D,_=F-D;let Y=null,L=0,N=0;if(V>=2&&_>=.65?(Y="retaining",L=o+(j>0?j+.42:.52),N=Math.min(4.2,Math.max(2,Math.round(V*10)/10))):V<=-2&&_<=-.65&&j===0&&(Y="guardrail",L=o+.36,N=.83),!Y)continue;const G=C+w*L,Z=U+y*L;if(ic(n,G,Z,m,x,2.4))continue;const ne=z[z.length-1];ne&&ne.kind===Y&&Math.abs(ne.offsetDist-L)<.35&&Math.abs(ne.t1-M)<1e-6?(ne.t1=S,ne.height=Math.max(ne.height,N)):z.push({t0:M,t1:S,kind:Y,offsetDist:L,height:N})}for(const k of z){if(a.length>=96||s<4)break;const M=(k.t1-k.t0)*g;if(M<4)continue;const S=Math.min(M,s),A=k.t0+S/g,C=[u[0]+d*k.t0+w*k.offsetDist,u[1]+p*k.t0+y*k.offsetDist],U=[u[0]+d*A+w*k.offsetDist,u[1]+p*A+y*k.offsetDist];s-=S,a.push({a:C,b:U,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function Ai(e,t,r,n,i=[0,0],a,s=null,f=null){const l=ec(e),o=ac(e),c=[],u=s?lc(e,s,l,o):[];if(!l.length&&!o.length&&!u.length&&!(f&&e.walkFronts?.length))return c;const h=(S,A)=>S&&S[0]*S[0]+S[1]*S[1]>4/3?Math.hypot(...S)*(A/2+.15):0,d=l.reduce((S,A)=>Math.max(S,A.width*.5+.75,h(A.normalA,A.width),h(A.normalB,A.width)),2),p=new Map,g=S=>Math.floor(S/14),m=e.full||e;let x=42e3,b=12e5;function v(S,A,C=!1,U=!1,j=!1,D=!1){const F=S.points;if(!F?.length)return;let E=1/0,V=1/0,_=-1/0,Y=-1/0;for(const[G,Z]of F)E=Math.min(E,G),_=Math.max(_,G),V=Math.min(V,Z),Y=Math.max(Y,Z);const L=A+d,N={row:S,r:A,closed:C,gate:U,building:j,road:D,cost:F.length+(S.holes||[]).reduce((G,Z)=>G+Z.length,0)};for(let G=g(E-L);G<=g(_+L);G++)for(let Z=g(V-L);Z<=g(Y+L);Z++){if(--x<0)return;const ne=G*100+Z;p.has(ne)||p.set(ne,[]),p.get(ne).push(N)}}for(const S of m.roads||[])S.bridge||v(S,Math.min(20,S.width/2||2.5)+.33,!1,!1,!1,!0);for(const S of m.buildings||[])v(S,.32,!0,!1,!0);for(const S of e.extra||[])v(S,.32,!0,!1,!0);for(const S of m.land||[])["water","beach"].includes(S.kind)&&v(S,.3,!0);for(const S of e.gates||[])v({points:[S]},2.5,!1,!0);const w=new Set;for(const S of e.roads||[])!S.bridge&&Je(S,i,!1)<(S.width/2)**2&&w.add(S);const y=(S,A,C,U,j,D=!1,F="walk",E=A)=>{const[V,_]=t(S);if(Math.max(Math.abs(S[0]),Math.abs(S[1]))+A>$t||Oa(e,S)||!w.has(C)&&Math.abs(V)<r/2+A+1&&Math.abs(_)<n/2+A+1)return!1;const Y=F==="guardrail"||F==="retaining";for(const{row:L,r:N,closed:G,gate:Z,building:ne,road:pe,cost:Me}of p.get(g(S[0])*100+g(S[1]))||[]){if(L===C||Z&&F==="walk"||D&&ne)continue;if((b-=Me)<0)return!1;const we=Z?(L.points[0][0]-S[0])**2+(L.points[0][1]-S[1])**2:Je(L,S,G),ue=Y&&pe?Math.max(.5,N-.33+E+.08):N+A;if(we<ue*ue&&!(j.length&&El(L,U,j)))return!1}return!0},z=(S,A,C,U,j,D,F,E)=>{if(y(S,A,D,F,E))return C;if(!y(S,A,D,F,E,!0))return 0;const V=S[0]-U*(C*.5+.15),_=S[1]-j*(C*.5+.15),Y=(p.get(g(S[0])*100+g(S[1]))||[]).filter(N=>N.building);for(const N of Y)if((b-=N.cost)<0||Je(N.row,[V,_],!0)<.22*.22)return 0;const L=[C,1.5,1.15,.85].filter((N,G,Z)=>N<=C&&(G===0||Z[G-1]-N>.05));e:for(const N of L){const G=(N+.15)*.5,Z=V+U*G,ne=_+j*G;for(const pe of Y){if((b-=pe.cost)<0)return 0;if(Je(pe.row,[Z,ne],!0)<(G+.12)**2)continue e}return N}return 0};let k=9e3;function M(S){const{a:A,b:C,owner:U,kind:j="walk",residential:D,side:F,normalA:E,normalB:V}=S,_=S.width??(j==="hedge"?.76:D?.5:.24),Y=C[0]-A[0],L=C[1]-A[1],N=Math.hypot(Y,L);if(!(N>.05))return;const G=Math.ceil(N/1.25),Z=he=>[A[0]+Y*he/G,A[1]+L*he/G],ne=j==="walk"?-L/N*(F||1):0,pe=j==="walk"?Y/N*(F||1):0,Me=j==="walk"&&U?Ll(S,a?.get(U),t,N):[],we=Math.hypot(_/2,N/(2*G)),ue=h(E,_),ke=h(V,_),me=ue&&!y(A,ue,U,0,Me,!1,j,_/2),J=ke&&!y(C,ke,U,N,Me,!1,j,_/2);let ge=-1,H=_;for(let he=0;he<=G;he++){if(--k<0||b<0||x<0||c.length>=420)return;const Fe=he<G&&!(he===0&&me)&&!(he===G-1&&J)?j==="walk"?z(Z(he+.5),we,_,ne,pe,U,(he+.5)*N/G,Me):y(Z(he+.5),we,U,(he+.5)*N/G,Me,!1,j,_/2)?_:0:0;if(Fe>0)ge<0?(ge=he,H=Fe):Fe<H&&(H=Fe);else if(ge>=0){if((he-ge)*N/G>=Math.min(N,j==="retaining"?4.8:j==="guardrail"?3.2:j==="walk"?1.6:.8)){const Ae={a:Z(ge),b:Z(he),kind:j,width:_,...S.height!=null?{height:S.height}:{},...S.agri?{agri:!0}:{},...S.stone?{stone:!0}:{},residential:D,side:F,dropA:ge>0,dropB:he<G,...j==="walk"&&H<_-1e-6?{backLimit:H-_*.5}:{},normalA:ge===0?E:null,normalB:he===G?V:null},De=ge*N/G;if(Me.length&&(Ae.bands=Me.filter(Pe=>Pe.hi+1.2>De&&Pe.lo-1.2<he*N/G).map(Pe=>({lo:Pe.lo-De,hi:Pe.hi-De}))),j==="walk"&&(Ae.normalA||Ae.normalB)){const Pe=Ue=>Ue?(Y*Ue[0]+L*Ue[1])/N:0,Ee=F*(Pe(Ae.normalB)-Pe(Ae.normalA)),Ve=(he-ge)*N/G,Te=Ae.backLimit??_/2;Ve+Math.min((-_/2-.15)*Ee,Te*Ee)>.001?c.push(Ae):Ee<0&&Ae.dropA!==Ae.dropB&&!Ae.bands?.length&&(Ae.backLimit=Math.min(Te,(Ve-.02)/-Ee),c.push(Ae))}else c.push(Ae)}ge=-1,H=_}}}for(const S of l)M(S);for(const{a:S,b:A,width:C}of c)v({points:[S,A]},C/2);for(const S of o)M(S);for(const S of u)M(S);if(f&&e.walkFronts?.length){const S=c.length;for(const A of c)A.kind!=="walk"&&v({points:[A.a,A.b]},A.width/2+.25);for(const A of e.walkFronts)M(A);for(const A of c.splice(S))Math.hypot(A.a[0]-A.b[0],A.a[1]-A.b[1])>=2&&f.push(A)}return c}const ga=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function vs(e,t){const r=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let l=1;l<a.points.length;l++){const[o,c]=a.points[l-1],[u,h]=a.points[l],d=Math.hypot(u-o,h-c);d<.01||(r.push({line:a,x:o,z:c,u,v:h,start:f,length:d,r:s,dx:(u-o)/d,dz:(h-c)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(c,h)-s,high:Math.max(c,h)+s}),f+=d)}}function i(a,s,f,l,o){const c=a.r>=ga(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/l,d=Math.min(18,h);let p=u-d,g=u+d;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([p,g]),t.set(a.line,x)}if(!c)return;const m=n.get(a.line)||[];if(h>18){let x=Math.max(-s,-h),b=Math.min(a.length-s,h);const v=a.dx*f.dx+a.dz*f.dz;if(Math.abs(v)>1e-8){const w=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,y=a.r*l+.55,z=(-y-w)/v,k=(f.length+y-w)/v,M=(-.55-w)*v,S=(f.length+.55-w)*v,A=(f.r+.55)*l;x=Math.max(x,Math.min(z,k),Math.min(M,S)-A),b=Math.min(b,Math.max(z,k),Math.max(M,S)+A)}b>x&&(p=Math.min(p,a.start+s+x),g=Math.max(g,a.start+s+b))}m.push([p,g]),n.set(a.line,m)}r.sort((a,s)=>a.left-s.left);for(let a=0;a<r.length;a++){const s=r[a];for(let f=a+1;f<r.length&&r[f].left<=s.right;f++){const l=r[f];if(s.line===l.line||s.high<l.low||s.low>l.high||s.r<ga(s.line)&&l.r<ga(l.line)&&!t||s.line.bridge===!0!=(l.line.bridge===!0))continue;const o=s.dx*l.dz-s.dz*l.dx,c=Math.abs(o);if(c<.14)continue;const u=l.x-s.x,h=l.z-s.z,d=(u*l.dz-h*l.dx)/o,p=(u*s.dz-h*s.dx)/o,g=l.r+(s.line.roadClass&&l.line.roadClass?1.2:0),m=s.r+(s.line.roadClass&&l.line.roadClass?1.2:0);if(d<-g||d>s.length+g||p<-m||p>l.length+m)continue;const x=Math.abs(s.dx*l.dx+s.dz*l.dz);i(s,d,l,c,x),i(l,p,s,c,x)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const Da=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),cc=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function fc(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||Da.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[l,o]=a.points[f-1],[c,u]=a.points[f],h=Math.hypot(c-l,u-o);h<.05||r.push({line:a,x:l,y:o,dx:(c-l)/h,dy:(u-o)/h,len:h,r:s})}}if(!r.length)return e;let n=!1;const i=e.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Da.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let l=null;for(const c of[0,s.length-1]){const u=s[c],h=s[c===0?1:c-1],d=u[0]-h[0],p=u[1]-h[1],g=Math.hypot(d,p);if(g<.05)continue;const m=d/g,x=p/g;let b=!1,v=null,w=1/0;for(const y of r){if(y.line===a)continue;const z=Math.max(0,Math.min(y.len,(u[0]-y.x)*y.dx+(u[1]-y.y)*y.dy)),k=y.x+y.dx*z,M=y.y+y.dy*z,S=Math.hypot(k-u[0],M-u[1]);if(S<=.05){b=!0;break}if(S>y.r+1.8)continue;const A=m*y.dy-x*y.dx;if(Math.abs(A)<.24)continue;const U=y.x-u[0],j=y.y-u[1],D=(U*y.dy-j*y.dx)/A,F=(U*x-j*m)/A,E=y.r+Math.max(2.4,f*.8);if(D<=0||D>E||F<-.8||F>y.len+.8)continue;const V=Math.max(0,Math.min(y.len,F)),_=D+Math.abs(F-V);_<w&&(w=_,v=[y.x+y.dx*V,y.y+y.dy*V])}!b&&v&&(l??=s.map(y=>[y[0],y[1]]),l[c]=v)}if(!l)return a;n=!0;const o={...a,points:l};return t?.set(a,o),o});return n?i:e}function uc(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const f of e){const l=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Da.has(f.roadClass)||cc.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(l>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let c=1;c<o.length;c++){const[u,h]=o[c-1],[d,p]=o[c],g=Math.hypot(d-u,p-h);g>=1.2&&r.push({line:f,x:u,z:h,u:d,v:p,len:g,r:l,dx:(d-u)/g,dz:(p-h)/g})}}if(r.length<2)return[];const n=new Map,i=72;let a=null;for(let f=0;f<r.length;f++){const l=r[f];for(let o=f+1;o<r.length;o++){const c=r[o];if(l.line===c.line)continue;const u=l.dx*c.dz-l.dz*c.dx;if(Math.abs(u)<.32)continue;const d=c.x-l.x,p=c.z-l.z,g=(d*c.dz-p*c.dx)/u,m=(d*l.dz-p*l.dx)/u;if(g<-c.r*.6||g>l.len+c.r*.6||m<-l.r*.6||m>c.len+l.r*.6)continue;const x=l.x+l.dx*Math.max(0,Math.min(l.len,g)),b=l.z+l.dz*Math.max(0,Math.min(l.len,g)),v=x*x+b*b;if(a&&v>a.distance)continue;const w=Math.round(x*2)+":"+Math.round(b*2);let y=n.get(w);const z=[];if(g>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:g}),l.len-g>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-g}),m>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:m}),c.len-m>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-m}),!(z.length<2)){for(const k of z)k.ang=Math.atan2(k.dz,k.dx);z.sort((k,M)=>k.ang-M.ang);for(let k=0;k<z.length;k++){const M=z[k],S=z[(k+1)%z.length];if(M.line===S.line)continue;let A=S.ang-M.ang;if(A<=0&&(A+=Math.PI*2),A<.48||A>2.62)continue;const C=Math.round(M.ang*20)+":"+Math.round(S.ang*20);if(y?.corners.has(C))continue;const U=Math.sin(A),j=Math.cos(A),D=(S.r+M.r*j)/U,F=(M.r+S.r*j)/U,E=Math.min(4.6,Math.max(1.8,Math.min(M.r,S.r)*.9)),V=E/Math.tan(A/2);if(D+V>M.avail+1.2||F+V>S.avail+1.2)continue;if(!y&&(y={centre:w,distance:v,corners:new Map},n.set(w,y),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const $ of n.values())(!a||$.distance>a.distance)&&(a=$);const _=[-M.dz,M.dx],Y=x+M.dx*D+_[0]*M.r,L=b+M.dz*D+_[1]*M.r,N=Y+M.dx*V,G=L+M.dz*V,Z=Y+S.dx*V,ne=L+S.dz*V,pe=N+_[0]*E,Me=G+_[1]*E,we=Math.atan2(G-Me,N-pe);let ue=Math.atan2(ne-Me,Z-pe)-we;for(;ue>Math.PI;)ue-=Math.PI*2;for(;ue<-Math.PI;)ue+=Math.PI*2;const ke=4,me=[];for(let $=0;$<=ke;$++){const Fe=we+ue*$/ke;me.push([pe+Math.cos(Fe)*E,Me+Math.sin(Fe)*E])}const J=Y+(x-Y)*.12,ge=L+(b-L)*.12,H=M.r<=S.r?M.line:S.line,he=[];for(let $=0;$<ke;$++)he.push([[J,.1192,ge],[me[$][0],.1192,me[$][1]],[me[$+1][0],.1192,me[$+1][1]]]);y.corners.set(C,{line:H,tris:he})}}}}const s=[];for(const f of[...n.values()].sort((l,o)=>l.distance-o.distance))if(s.length+f.corners.size<=i&&s.push(...f.corners.values()),s.length===i)break;return s}function Ci(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of e){if(a>=t+r)break;const f=Math.max(0,(a-t)/r),l=Math.min(1,(s-t)/r);l<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(i,f),l,0]),i=l)}return i<1&&n.push([i,1,1]),n}function ji(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],s=e[n-1],f=e[n+1],l=i-s[0],o=a-s[1],c=f[0]-i,u=f[1]-a,h=Math.hypot(l,o),d=Math.hypot(c,u);if(Math.min(h,d)<.01)continue;const p=1+(l*c+o*u)/(h*d);p<.5||t*Math.abs(l*u-o*c)/(h*d*p)>.45*Math.min(h,d)||(r[n]=[(o/h+u/d)/p,-(l/h+c/d)/p])}return r}const hc=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Pi(e,t,r){const n=e.points;if(e.bridge||!hc.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const s=[n[0]];let f=0;for(let l=1;l<n.length-1;l++){const o=n[l],[c,u]=o,h=c-n[l-1][0],d=u-n[l-1][1],p=n[l+1][0]-c,g=n[l+1][1]-u,m=Math.hypot(h,d),x=Math.hypot(p,g);f+=m;const b=Math.atan2(h*g-d*p,h*p+d*g),v=Math.abs(b);if(v<.045||v>1.96||Math.min(m,x)<.85){s.push(o);continue}const w=Math.tan(v/2),y=Math.min(Math.max(13,i*3.1),.43*Math.min(m,x)/w,Math.min(3.4,i*.29)/(1-Math.cos(v/2))),z=y*w,k=Math.max(3,Math.ceil(v/.063));if(y<a+3.2||k>r.left||t?.some(([j,D])=>j<f+z&&D>f-z)){s.push(o);continue}const M=h/m,S=d/m,A=Math.sign(b),C=c-M*z,U=u-S*z;s.push([C,U]);for(let j=1;j<k;j++){const D=v*j/k,F=y*Math.sin(D),E=A*y*(1-Math.cos(D));s.push([C+M*F-S*E,U+S*F+M*E])}s.push([c+z*p/x,u+z*g/x]),r.left-=k}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function La(e){const t=Rl(e),r=new Map,n=fc(t.roads,r),i=n===t.roads?t:{...t,roads:n},a=new Map,s=vs(i.roads,a),f={left:640},l=i.roads.map((c,u)=>{const h=Pi(c,a.get(c),f);return h!==c&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:s};const o={...t,roads:l};return t.full&&(o.full={...t.full,roads:t.full.roads.map(c=>r.get(c)||c)}),{visual:o,junctions:vs(l)}}const wn=1024,_t=wn/2;let dc,pc;function bs(e=!1){const t=new Uint8Array(wn*wn*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(c,u,h,d,p,g){const m=Math.cos(p),x=Math.sin(p),b=Math.ceil(Math.abs(m*h)+Math.abs(x*d)),v=Math.ceil(Math.abs(x*h)+Math.abs(m*d)),w=1/(h*h),y=1/(d*d);for(let z=Math.max(4,Math.floor(u)-v);z<=Math.min(_t-5,u+v);z++){const k=z-u;for(let M=Math.max(4,Math.floor(c)-b);M<=Math.min(_t-5,c+b);M++){const S=M-c,A=m*S+x*k,C=m*k-x*S;if(A*A*w+C*C*y>1||e&&g&&!a&&Math.abs(C)>d*(1-A*A*w))continue;const U=(s+z*wn+M)*4;g&&z>(a?54:88)?(t[U]=Math.min(225,e?g*(C>0?1.18:.71):Math.max(t[U],g*(C>0?1.04:.84))),t[U+2]=255):g||(t[U+1]=255),t[U+3]=255}}},l=function(c,u,h,d,p,g){const m=Math.cos(h)*d,x=Math.sin(h)*d;if(f(c+m*.5,u+x*.5,d*.56,p,h,0),c+=m,u+=x,g>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let v=-1;v<=1;v++){const w=h+b+v*(.48+n()*.6),y=v===0?.75+n()*.12:.55+n()*.24;l(c-v*v*m*.19,u-v*v*x*.19,w,d*y,p*.7,g-1)}}if(g<=2){const b=76+n()*66+.035*u;for(let v=0;v<(g?9:19);v++){const w=n()*6.283,y=Math.sqrt(n())*(g?16:27),z=3.2+n()*4.8;f(c+Math.cos(w)*y,u+Math.sin(w)*y,z,z*(.34+.28*n()),w+n()*.8,b*(.58+n()*.58))}}},o=function(c,u,h,d,p,g){const m=Math.cos(h)*d,x=Math.sin(h)*d;f(c+m*.5,u+x*.5,d*.55,p,h,0);const b=c+m,v=u+x;if(g>0){const w=g>=3?3:2;for(let y=0;y<w;y++){const z=(y+.35)/w,k=c+m*z,M=u+x*z;for(const S of[-1,1]){const A=h+S*(.72+.28*n())+(n()-.5)*.18;o(k,M,A,d*(.54-.12*z)*(1+.18*n()),p*.66,g-1)}}o(b,v,h+(n()-.5)*.16,d*(.64+.1*n()),p*.72,g-1)}if(g<=2){const w=68+n()*58+.032*v,y=g?14:26;for(let z=0;z<y;z++){const k=h+(n()-.5)*2.35,M=Math.sqrt(n())*(g?14:23),S=5.5+n()*6.5;f(b+Math.cos(k)*M,v+Math.sin(k)*M,S,S*(.14+.09*n()),k,w*(.54+n()*.54))}}};const a=i>=2,s=_t*((i&1)+(i>>1)*wn);if(e){let c=function(h,d,p,g,m){const x=Math.cos(p)*g,b=Math.sin(p)*g;if(f(h+x*.5,d+b*.5,g*.53,.9+m*1.1,p,0),m)for(let v=-1;v<=1;v++){const w=v===0?1:.54+.36*n(),y=v*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-p);c(h+x*w,d+b*w,p+y,g*(v===0?.78:.63+.15*n()),m-1)}else{const v=85+n()*100,w=a?28:11;for(let y=0;y<w;y++){const z=y/w,k=p+(y%2?1:-1)*((a?.88-.55*z:.45)+.86*n()),M=a?9+14*n():10+11*n(),S=h+x*z+Math.cos(k)*M*.84,A=d+b*z+Math.sin(k)*M*.84;f(S,A,M,M*(a?.095:.38+.19*n()),k,v*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;c(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])c(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const c of[-1,1])o(256,52,1.57+c*(.78+.22*n()),92+n()*16,4.2,3)}else{l(256,6,1.57+(n()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*n()),85+n()*15,4,4)}if(!e){const c=new Float32Array(_t*_t);for(const u of[51,22,9,4]){const h=Math.ceil(_t/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),p=u>30?90:u>15?74:54;for(let g=0;g<_t;g++){const m=g/u,x=m%1;for(let b=0;b<_t;b++){const v=b/u,w=v%1,y=Math.floor(v)+Math.floor(m)*h;c[g*_t+b]+=p*((1-x)*((1-w)*d[y]+w*d[y+1])+x*((1-w)*d[y+h]+w*d[y+h+1]))}}}for(let u=0;u<_t;u++)for(let h=0;h<_t;h++){const d=(s+u*wn+h)*4;if(!t[d+2])continue;const p=c[u*_t+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+p*1.75)),p<-51&&(t[d+2]=0)}}}return t}function Ui(e=!1){const t=e?pc??=bs(!0):dc??=bs(),r=new Ln(t,wn,wn);return r.generateMipmaps=!0,r.minFilter=En,r.magFilter=Zt,r.needsUpdate=!0,r}const mc=new et(7231815),gc=new et(7886916),xc=[4877107,5798203,4152878,5337399].map(e=>new et(e)),vc=[3694395,4549955,3167542].map(e=>new et(e)),xa=2*Math.PI,Ea=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function bc(e,t,r,n,i,a,s,f=0,l=null){const{pos:o,rgb:c,norm:u,uv:h,index:d}=e;let p=1021+((i+187009)%174659+174659)%174659;const g=()=>(p=p*16807%2147483647)/2147483647;g(),g(),g();const m=l===!0||g()<(s?.46:.24)&&l!==!1,x=m?vc:xc,b=x[Math.floor(g()*x.length)],v=m?gc:mc,w=n*(m?3.35+.75*g():2.78+.82*g()),y=a+xa*g();e.shadows.push({x:t,z:r,r:n,h:w,evergreen:m});function z(A,C,U,j,D,F,E,V,_,Y,L){return o.push(t+A,f+C,r+U),u.push(j,D,F),c.push(E.r*V,E.g*V,E.b*V),h.push(_,Y,L),o.length/3-1}function k(A){d.push(A,A+1,A+2,A+2,A+3,A)}const M=o.length/3,S=m?w*.82:w*.68;for(let A=0;A<6;A++){const C=y+A*xa/6,U=Math.cos(C),j=Math.sin(C);z(.072*n*U,0,.072*n*j,U,0,j,v,.52,A,0,-1),z((m?.018:.022)*n*U,S,(m?.018:.022)*n*j,U,0,j,v,.82,A,S,-1);const D=M+A*2,F=M+(A+1)%6*2;d.push(D,D+1,F,D+1,F+1,F)}for(let A=0;A<10;A++){const C=y+2.39996*A,U=Math.cos(C),j=Math.sin(C),D=A/9,F=m?w*(.18+.54*D):w*(.245+.21*D),E=m?.76*(1-.74*D)+.05:.72*(1-D)+.13*g(),V=n*Math.sqrt(Math.max(.04,1-E*E))*(m?.62*(1-.42*D):.92),_=m?Math.min(w*1.02,F+w*(.28-.08*D)+.06*w*(g()-.5)):w*(.7+.31*D+.19*(g()-.5)),Y=n*E;if(A<5){const G=o.length/3;for(let Z=0;Z<3;Z++){const ne=C+xa*Z/3,pe=Math.cos(ne),Me=Math.sin(ne);z(n*.042*pe,F,n*.042*Me,pe,0,Me,v,.66,Z,F,-1)}z(U*Y*.72,F+(_-F)*.72,j*Y*.72,U,0,j,v,.72,1,_,-1),d.push(G,G+1,G+3,G+1,G+2,G+3,G+2,G,G+3)}const L=(m?2:0)+Math.floor(g()*2),N=(s?.78:.86)*(.72+.28*g());k(o.length/3);for(const[G,Z]of[[-1,0],[1,0],[1,1],[-1,1]]){const ne=m&&Z>0?.52:1,pe=U*Y*Z-j*V*G*ne,Me=j*Y*Z+U*V*G*ne,we=(L%2+.5+.496*G)*.5,ue=(Math.floor(L/2)+.004+.992*Z)*.5,ke=Math.min(.92,N*(.34+.48*Z+.12*D));z(pe,F+(_-F)*Z,Me,U*.82-j*G,-.12+.78*Z,j*.82+U*G,b,ke,we,ue,m?1:0)}}}const va=new Map;function yc(e,t){let r=va.get(t);r||(r={texture:Ui(t),users:0},va.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(va.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function _a(e,t,r,n,i=null){if(!r.pos.length)return;const a=new Et;for(const[o,c]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new ft(c,3));a.setIndex(r.index);const s=new Rn({side:kn,vertexColors:!0}),f=yc(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const l=new Rt(a,s);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(l)}function wc(e,t=!1){const r=Ea();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new et(e?7362117:6773584),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(m=>new et(m)),f=Math.PI*2,l=e?3.08:2.68;function o([m,x,b],v,w,y,z,k,M,S,A){const C=1/Math.max(1,Math.hypot(m,b));return r.pos.push(m*C,Math.min(l,x),b*C),r.norm.push(v,w,y),r.rgb.push(z.r*k,z.g*k,z.b*k),r.uv.push(M,S,A),r.pos.length/3-1}function c([m,x,b],v,w,y){return[m+Math.cos(v)*w,x+y,b+Math.sin(v)*w]}function u(m,x,b,v,w=4){const y=Math.atan2(x[2]-m[2],x[0]-m[0]),z=Math.atan2(Math.hypot(x[2]-m[2],x[0]-m[0]),x[1]-m[1]),k=r.pos.length/3;for(let M=0;M<w;M++){const S=f*M/w,A=Math.cos(S),C=Math.sin(S),U=A*Math.cos(z)*Math.cos(y)-C*Math.sin(y),j=A*Math.cos(z)*Math.sin(y)+C*Math.cos(y),D=-A*Math.sin(z);for(const V of[m,x]){const _=V===m?b:v;o([V[0]+_*U,V[1]+_*D,V[2]+_*j],U,D,j,a,.68+V[1]*.12,M,V[1],-1)}const F=k+2*M,E=k+2*((M+1)%w);r.index.push(F,F+1,E,F+1,E+1,E)}}function h(m,x,b,v,w){const y=(e?2:0)+(i()<.5?0:1),z=s[Math.floor(i()*3)],k=l-m[1],M=c(m,x,b,Math.min(v,k*(.72+.27*i()))),S=(i()-.5)*Math.min(w*.48,Math.max(0,l-M[1])),A=r.pos.length/3;for(const[C,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=c(U?M:m,x+Math.PI/2,w*C,S*C),D=Math.cos(x)-Math.sin(x)*C*.74,F=Math.sin(x)+Math.cos(x)*C*.74,E=(.57+.69*j[1]/l)*(.67+.52*U);o(j,D,.23+.73*U,F,z,E,(y%2+.5+.494*C)*.5,(Math.floor(y/2)+.006+.988*U)*.5,e?1:0)}r.index.push(A,A+1,A+2,A,A+2,A+3)}const d=m=>[.038*Math.sin(m*6),m*l,.047*Math.sin(m*4)],p=e?t?18:29:t?12:16;let g=d(0);for(let m=0;m<p;m++){const x=m/(p-1),b=e?.22+.67*x:.235+.37*x,v=d(b),w=m*2.39996+.45*i(),y=U=>.065*Math.pow(1-U,.84)+.005;if(m===0){const U=d(.046),j=d(.12);u(g,U,.119,.078,9),u(U,j,.078,y(.12),9),u(j,v,y(.12),y(b),9)}else u(g,v,y(g[1]/l),y(b),5);g=v;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*i(),k=e?.04+.15*i():.34+.27*i()-.17*x,M=c(v,w,.49*z,k*.37),S=c(M,w+.6*(i()-.5),.4*z,k*.63),A=(e?.021:.037)*(1-.56*x);if(!t&&m<6){const U=c(v,w+.15*Math.sin(m*3.7),z*.23,k*.31);u(v,U,A*1.14,A*.84),u(U,M,A*.84,A*.68)}else u(v,M,A,A*.68);u(M,S,A*.72,A*.28,3);const C=t||e?2:3;for(let U=0;U<C;U++){const j=w+(U%2?-1:1)*(.52+.6*i())*(U===2?.1:1),D=U===C-1?S:M,F=c(D,j,z*(e?.06:U===2?.14:.33),k*(U===2?.15:.55));u(D,F,A*.42,.004,3);const E=.19+.24*i();if(e){const V=i(),_=.1+.21*V+.19*x;h(F,j,E*(1.12-.27*x),_,(.35-.15*x)*(.82+.32*V)),t||h(F,j+(U?-1:1)*(1.06+.4*V),E*.67,.39-.16*V+.08*x,.15+.1*V)}else h(F,j,E,.43+.32*i(),.38),h(F,j+1.2,E*.52,.57,.31)}}for(let m=0;m<5;m++)h(g,m*f/5,.18,l-g[1],e?.15:.32);return r}const Mc={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Sc=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),kc=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),zc=new Set(["motorway","trunk","primary","secondary","tertiary"]),Ac=new Set(["driveway","parking_aisle","alley"]);function $a(e={}){const t=e.roadClass,r=t==="track",n=kc.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=Mc[Sc.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=zc.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Ac.has(e.service),p=a===1&&!(l>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&l<2,g=!!e.tracktype&&!o&&l<2,m=t==="service"&&l<2;let x=0;!f&&!n&&!r&&!d&&!p&&!g&&!m&&l!==1&&(l>=2?x=!o&&!u&&h>0&&h<4.5?0:l:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const b=x?u?2:1:0;return{surface:a,base:s,natural:f,track:r,walk:n,lanes:x,flow:b,centerline:x>=2&&b===1,edgeLine:x>=2&&(h>=5||o)}}function Cc(e){const{surface:t,base:r,natural:n,track:i,walk:a,lanes:s,flow:f}=$a(e),l=new et(r);t===0&&!e.surface&&(i||a)&&l.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,c=o<.45?l.clone().multiplyScalar(.69):new et(8948104);return{paving:l,curb:c,margin:o,info:[t,s,f,a?2:i?1:0]}}function jc(){const e=[];return{startRoad(t,r){const n=Cc(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:a,info:s}=e[i],f=e[i+1]?.first??r;for(let l=a;l<f;l++)n.set(s,l*4)}t.setAttribute("roadInfo",new oi(n,4)),e.length=0}}}const Pc=`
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
`,Uc=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Fc=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Ic(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=Uc.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,a,s,f,l]=r[0];return{id:n,shell:i,accent:a,roof:s,stripe:f,signHeight:l,rise:1,...Fc.get(t)}}function Ko(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Bc(e,t,r){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[a],l=e[i][0]-s,o=e[i][1]-f,c=Math.hypot(l,o),u=Ko(c);if(u<6||u>=16||Math.abs(l*t+o*r)>=c*.4)continue;const h=Math.sign(l*r-o*t),d=h*((s+l*.5)*t+(f+o*.5)*r)+c*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i})}return new Set([...n.values()].map(i=>i.i))}const Fi="vec3(1.064,0.993,0.921)",Rc=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Dc=[8424592,9606806,7572872,8750981,9605258],Tt=e=>e-Math.floor(e),ys=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],ws=[10066585,11579308,6776937,8882311,7829625],Lc=[7631989,6579558,8947847,7895417],Ec=[9656905,8281418,10252884],_c=[14275267,13353131,13816524],Nc=[4936024,8277308,4152954,7107191],Vc=[12696496,11183257,7764865,9335139,11906721],Tc=[7830913,8685704,7173241],Wc=[13813942,13221545,10841435],Hc=[6187891,7886410],Oc=[9195843,8214346,12170151],Gc=[4935767,7030846],qc=[13025975,11647681,10331821],Xc=[6055276,4287317,8014911];function Yc(e,t,r,n,i=!1,a=!1){if(i)return{shell:r,roof:n};const s=l=>l[Math.min(l.length-1,Math.floor(Tt(t*17.31)*l.length))],f=l=>l[Math.min(l.length-1,Math.floor(Tt(t*11.73)*l.length))];if(e===Le.factory||e===Le.warehouse){const l=e===Le.warehouse?Math.floor(Tt(t*13.7)*4):Math.floor(Tt(t*17.31)*ws.length);return{shell:ws[l],roof:f(Lc)}}if(e===Le.house){const l=a&&Tt(t*3.7)<.52;return{shell:s(l?Ec:_c),roof:f(Nc)}}return e===Le.shop?{shell:s(Vc),roof:f(Tc)}:e===Le.school?{shell:s(Wc),roof:f(Hc)}:e===Le.religious?{shell:s(Oc),roof:f(Gc)}:e===Le.greenhouse?{shell:13293272,roof:12372686}:e===Le.barn?{shell:s(qc),roof:f(Xc)}:e===Le.civic?{shell:s([12894391,11843772,12365730]),roof:f([7239808,8159877])}:{shell:r,roof:n}}const Na=1e-9,Ii=e=>e>=17-Na;function Kc(e,t,r,n,i,a){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!Ii(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,f=-1/0,l=1/0,o=-1/0;for(const[h,d]of e){const p=h*i+d*a,g=d*i-h*a;s=Math.min(s,p),f=Math.max(f,p),l=Math.min(l,g),o=Math.max(o,g)}const c=f-s,u=o-l;return u>=8-Na&&n>=c*.85-Na&&Math.abs(Wt(e))>=1.8*c*u?n:0}function $c(e,t,r){let n=1/0,i=1/0,a=0,s=1,f=0;for(let m=0,x=e.length-1;m<e.length;x=m++){const[b,v]=e[m],w=b-e[x][0],y=v-e[x][1];n=Math.min(n,b),i=Math.min(i,v);const z=Math.hypot(w,y);if(!z||z<a)continue;const k=w<0||w===0&&y<0?-1:1,M=w*k/z,S=y*k/z;(z>a||M>s||M===s&&S>f)&&(a=z,s=M||0,f=S||0)}const l=Tt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=Tt(l*23.37),c=Kc(e,r,t,a,s,f),u=r?.residential?5:c?4:r?.floors?1:t<10&&Ii(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(Tt(l*13.51)*5),d=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:Dc[Math.floor(Tt(l*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*Tt(l*41)),g=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let m=0;for(const y of r.sign)m=Math.imul(m,31)+y.charCodeAt(0)>>>0;const x=Ic(r.sign);if(x)return{kind:u,seed:Tt(m*.61803398875),pitch:3.8,levels:g,ux:s,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[b,v,w]=ys[m%ys.length];return{kind:u,seed:Tt(m*.61803398875),pitch:3.8,levels:g,roof:w,shell:b,accent:v,ux:s,uy:f}}return r?.levels?{kind:u,seed:l,pitch:3.8,levels:g,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:l,pitch:p,levels:g,roof:d,shell:Rc[u-1][h],ux:s,uy:f,hall:c}}const Zc=`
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
`,Jc=`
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
`;function Qc(){const e={value:0},t={value:0},r={value:0},n={value:0},i=f=>{const l=new ta({vertexColors:!0,side:kn,roughness:f?.98:.8});return l.customProgramCacheKey=()=>f?"site-road-finish-v5":"site-facade-v7",l.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?Pc:Zc)+`
        // [2026-12-21 주변환경 1차] A1-① 주변 벽·지붕·도로 diffuse 만. 손님 건물은 이 재질을 쓰지 않는다.
        diffuseColor.rgb*=${Fi};
        `),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${Jc}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=i(!0),s=i(!1);return{road:a,wall:s,...jc(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),r.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function ef(e,t,r,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const s=e(t,r),f=a*.66;if(!Number.isFinite(s))return 1;let l=0,o=f;for(const c of[.5,1,1.5,2.25]){const u=e(t+n*f*c,r+i*f*c);if(!Number.isFinite(u))return 1;const h=f*(1-c)-(u-s);if(h<=0)return l+(c-l)*o/(o-h);l=c,o=h}return l}function Bi(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new ea(a),l=new Ga({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new Rt(new $n(i,i),l);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let c="",u;function h(d,p,g,m){u=[d,p,g,m];const[x,b,v]=g?.dir||[.42,.76,-.35],w=-x/Math.max(b,.26),y=-v/Math.max(b,.26),z=[w.toFixed(2),y.toFixed(2),p,d,m].join("/");if(z!==c){c=z,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=p?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:k,H:M,owner:S}of e){if(S?.mesh?.visible===!1)continue;const A=w*M,C=y*M;for(let U=0,j=k.length-1;U<k.length;j=U++){const[D,F]=k[j],[E,V]=k[U];(E-D)*C-(V-F)*A<=0||(s.moveTo(D,F),s.lineTo(E,V),s.lineTo(E+A,V+C),s.lineTo(D+A,F+C),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:k,z:M,r:S,h:A,evergreen:C,phase:U=0}of t){if(Math.abs(k)>i/2+30||Math.abs(M)>i/2+30)continue;const j=A*ef(r,k,M,w,y,A),D=w*j*.66,F=y*j*.66;s.fillStyle="white";for(const[_,Y]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=Y,s.beginPath(),s.arc(k,M,_*S,0,Math.PI*2),s.fill();const E=p?.025:d==="clear"?.14:.063,V=C?1:m==="winter"?.06:m==="spring"?.78:1;if(s.ellipse){s.globalAlpha=E*1.6,s.lineWidth=Math.max(.17,S*.12),s.beginPath(),s.moveTo(k,M),s.lineTo(k+D,M+F),s.stroke(),s.lineWidth=.13,s.globalAlpha=E;for(let _=0;_<18;_++){const Y=_*2.39996+k*.81+M*.57,L=_/18,N=C?.26+.7*L:.43+.51*L,G=S*(Math.sin(U)>0?.78:1)*(C?.94-.68*L:.82-.4*L)*(.86+.14*Math.sin(_*17+k)),Z=k+N*w*j+G*Math.cos(Y),ne=M+N*y*j+G*Math.sin(Y);if(s.globalAlpha=E*.68,s.beginPath(),s.moveTo(k+N*w*j*.68,M+N*y*j*.68),s.lineTo(Z,ne),s.stroke(),V>.1){s.globalAlpha=E*V;const pe=S*(.28+.1*Math.sin(Y));s.beginPath(),s.ellipse(Z,ne,pe,.64*pe,Y,0,Math.PI*2),s.fill()}}}s.globalAlpha=E*V;for(let _=0;_<5;_++){const Y=_*2.4+k,L=_?.39*S:0;s.beginPath(),s.arc(k+D*(.64+.17*_)+L*Math.cos(Y),M+F*(.64+.17*_)+L*Math.sin(Y),S*(_?.47:.62)*(C?1.2-.15*_:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:k,owner:M}of e)if(M?.mesh?.visible!==!1){s.beginPath();for(const[S,A]of k)s.lineTo(S,A);s.closePath();for(const[S,A]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=S,s.globalAlpha=A,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(c="",h(...u))},dispose(){o.geometry.dispose(),l.dispose(),f.dispose()}}}function tf({grid:e,step:t,extent:r,span:n,data:i,offset:a,bearing:s,w:f,d:l,protectedAt:o}){if(!i?.buildings?.length||aa(i)!=="industrial")return;const c=s*Math.PI/180,u=Math.cos(c),h=Math.sin(c),d=new Map,p=new Map;function g(x){if(!x.points?.length)return!0;if(p.has(x))return p.get(x);let b=!1;const v=x.points.map(w=>gn(w,s,a));for(let w=1;w<v.length;w++){const[y,z]=v[w-1],[k,M]=v[w],S=Math.hypot(y-k,z-M),A=Math.ceil(S/t);let C;for(let U=0;U<=A&&S>0;U++){const j=(y+(k-y)*U/A)/t+r,D=(z+(M-z)*U/A)/t+r,F=Math.floor(j),E=Math.floor(D),V=j-F,_=D-E,Y=F*n+E;if(F<0||E<0||F>=n-1||E>=n-1)continue;const L=(1-Math.max(V,_))*e[Y]+Math.min(V,_)*e[Y+n+1]+(V>_?(V-_)*e[Y+n]:(_-V)*e[Y+1]);C!=null&&Math.abs(L-C)>.22*S/A&&(b=!0),C=L}}return p.set(x,!b),!b}for(const x of[...i.buildings,...i.extra||[]]){if(!x.official||x.size||x.holes?.length||x.residential||x.floors!==1||x.industrial===!1||x.landmark||x.sign||x.roofEvidence||!x.points?.length||x.building&&!["factory","warehouse","industrial","hangar"].includes(x.building)||!x.building&&x.useGroup&&x.useGroup!=="unknown"||Math.abs(Wt(x.points))<8e3)continue;const b=x.points.map(F=>gn(F,s,a)),v={points:b},w=b.map(F=>F[0]),y=b.map(F=>F[1]),z=[],k=[],M=r-2,S=Math.max(-M,Math.floor(Math.min(...w)/t)-6),A=Math.min(M,Math.ceil(Math.max(...w)/t)+6),C=Math.max(-M,Math.floor(Math.min(...y)/t)-6),U=Math.min(M,Math.ceil(Math.max(...y)/t)+6);for(let F=S;F<=A;F++)for(let E=C;E<=U;E++){const V=F*t,_=E*t,Y=Math.sqrt(Je(v,[V,_],!0));if(Y>=t*6)continue;const L=(F+r)*n+E+r;Y||k.push(e[L]),z.push({k:L,x:V,z:_,gap:Y})}if(k.length<5||(k.sort((F,E)=>F-E),k.at(-1)-k[0]<Math.max(10,x.height||0)))continue;const j=k.length>=40&&k.at(-1)-k[0]>20,D=k[Math.floor(k.length/2)];for(const{k:F,x:E,z:V,gap:_}of z){if(Math.max(Math.abs(E)-f/2,Math.abs(V)-l/2)<=t||o(E,V))continue;const Y=[a[0]-E*u-V*h,a[1]+E*h-V*u];if(i.roads?.some(Z=>(!j||Z.bridge||Z.tunnel||Z.width>10||g(Z))&&Z.points?.length&&Je(Z,Y,!1)<(Math.SQRT2*t+Eo(Z))**2)||!j&&_>=t*4)continue;const L=Math.max(0,(_/t-1.45)/(j?6-1.45:2.55)),N=1-L*L*(3-2*L);if(N<1e-6)continue;const G=d.get(F)||{sum:0,weight:0,blend:0};j&&(G.severe=!0),G.sum+=D*N,G.weight+=N,G.blend=Math.max(G.blend,N),d.set(F,G)}}if(!d.size)return;const m=e.slice();for(const[x,b]of d)m[x]+=Math.min(b.severe?18:1.5,(b.sum/b.weight-e[x])*b.blend);for(let x=0;x<50;x++){let b=!1;for(const v of d.keys())for(const w of[v-1,v+1,v-n,v+n]){const y=Math.max(d.get(v).severe?t/3:t/4,Math.abs(e[v]-e[w])),z=m[v]-m[w];if(Math.abs(z)<=y+.001)continue;const k=Math.sign(z)*(Math.abs(z)-y);(m[v]-e[v])*k<=0||(m[v]-=Math.sign(k)*Math.min(Math.abs(k),Math.abs(m[v]-e[v])),b=!0)}if(!b){e.set(m);return}}}function nf({offset:e,light:t,locate:r,palette:n,interior:i}){const a=t?16:10,s=Math.floor(540/a),f=new Map,l=new Map,o=new Map,c=[],u=[],h=[];function d(y,z){const k=y*512+z;if(!f.has(k)){const M=e[0]+a*y,S=e[1]+a*z,A=Math.hypot(y,z)*a>=110&&Math.hypot(y,z)*a<=540?r([M,S],a*.72):null;f.set(k,A)}return f.get(k)}const p=[],g=new Set;function m(y,z){const k=y*512+z;if(l.has(k))return l.get(k);const[M,S,A]=d(y,z),C=c.length/3,U=Math.sin(y*31.377+z*97.17)*12133,j=U-Math.floor(U);c.push(M,S+8+2*j,A),p.push(S);const D=new et(n[Math.floor(j*n.length)]).multiplyScalar(.72+.35*j);return u.push(D.r,D.g,D.b),l.set(k,C),C}function x(y,z){const k=Math.min(y,z)*65536+Math.max(y,z);o.delete(k)||o.set(k,[y,z])}for(let y=-s;y<s;y++)for(let z=-s;z<s;z++){if(!d(y,z)||!d(y+1,z)||!d(y+1,z+1)||!d(y,z+1)||!d(y+.5,z+.5))continue;const k=m(y,z),M=m(y,z+1),S=m(y+1,z+1),A=m(y+1,z);g.add(y*512+z),h.push(k,M,S,k,S,A),x(k,M),x(M,S),x(S,A),x(A,k)}if(!h.length)return null;const b=h.length/6,v=new Set;for(const[y,z]of o.values())v.add(y),v.add(z);for(const y of v){const z=c[y*3+1]-p[y];c[y*3+1]=p[y]+1.3+(z-8)*1.35}if(i)for(const y of g)[1,-1,512,-512,511,-511,513,-513].every(z=>g.has(y+z))&&i.add(y);for(const[y,z]of o.values()){const k=c.length/3;for(const M of[y,z])c.push(c[3*M],p[M]-1,c[3*M+2]),u.push(...u.slice(3*M,3*M+3).map(S=>S*.32));h.push(z,y,k,z,k,k+1)}const w=new Et;return w.setAttribute("position",new ft(c,3)),w.setAttribute("color",new ft(u,3)),w.setIndex(h),w.computeVertexNormals(),w.userData.cells=b,w}function of([e,t],r,n,i){const a=n?16:10;return i.has(Math.floor((e-r[0])/a)*512+Math.floor((t-r[1])/a))}function af(e){const t=Math.sqrt(e),r=new Map;function n(a){const s=Math.floor(a[0]/t)*65536+Math.floor(a[1]/t),f=r.get(s);f?f.push(a):r.set(s,[a])}function i([a,s],f){const l=Math.floor(a/t),o=Math.floor(s/t);for(let c=l-1;c<=l+1;c++)for(let u=o-1;u<=o+1;u++){const h=r.get(c*65536+u);if(h){for(const d of h)if((a-d[0])**2+(s-d[1])**2<f)return!0}}return!1}return{add:n,crowded:i}}const Dn=480,Ms=32;function Ri(e,t){const r=[0];for(let n=t;n<e&&n<=Dn;n+=t)r.push(n);for(let n=Dn+Ms;n<e&&n<=2080;n+=Ms)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function Ss(e,t,r,n){if(!e?.length)return null;const i=Ri(2112,n),a=i.length,s=new Uint8Array(a*a),f=l=>{let o=0,c=a-1;for(;c-o>1;){const u=o+c>>1;i[u]<=l?o=u:c=u}return o};for(const l of e){const o=Array.from({length:a},()=>[]);for(const c of[l.points,...l.holes||[]]){if(!c?.length)continue;let[u,h]=gn(c.at(-1),r,t);for(const d of c){const[p,g]=gn(d,r,t),m=Math.min(h,g),x=Math.max(h,g),b=v=>h===g?u:u+(p-u)*(v-h)/(g-h);for(let v=f(m),w=f(x);v<=w;v++){const y=i[v];m<=y&&y<x&&o[v].push(b(y));const z=h===g?u:b(Math.max(m,y)),k=h===g?p:b(Math.min(x,i[v+1]));if(Math.max(z,k)<i[0]||Math.min(z,k)>i.at(-1)||m>i.at(-1)||x<i[0])continue;const M=f(Math.min(z,k)),S=f(Math.max(z,k))+1;for(let A=M;A<=S;A++)s[v*a+A]=s[(v+1)*a+A]=1}u=p,h=g}}o.forEach((c,u)=>{c.sort((h,d)=>h-d);for(let h=1;h<c.length;h+=2){const d=f(c[h-1]),p=f(c[h]);for(let g=d;g<=p;g++)i[g]>=c[h-1]&&i[g]<=c[h]&&(s[u*a+g]=1)}})}return(l,o)=>!!s[f(o)*a+f(l)]}function sf(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(a,s,f=!1)=>{const l=Math.floor((a-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-s)*r/(e.north-e.south));if(l<0||l>=r||o<0||o>=r)return null;const c=4*(l+o*r),u=i[c],h=i[c+1],d=i[c+2];return i[c+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function oo(e,t){const r=new Map,n=f=>Math.floor(f/48);function i(f,l=0,o=!1){if(!f.points?.length)return;let c=1/0,u=1/0,h=-1/0,d=-1/0;for(const[m,x]of f.points)c=Math.min(c,m),h=Math.max(h,m),u=Math.min(u,x),d=Math.max(d,x);const p=l+13,g={item:f,radius:l,road:o};for(let m=n(Math.max(c-p,e[0]-t));m<=n(Math.min(h+p,e[0]+t));m++)for(let x=n(Math.max(u-p,e[1]-t));x<=n(Math.min(d+p,e[1]+t));x++){const b=m*1e4+x;r.has(b)||r.set(b,[]),r.get(b).push(g)}}return{add:i,blocked:(f,l)=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:c,road:u})=>Je(o,f,!u)<(c+l+.65)**2),contains:f=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:l})=>Je(l,f,!0)===0)}}function Do(e,t=ai,r=!1){const n=new Rn({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function rf(e,t){const r=Do(16777215,ai,!0),n=r.onBeforeCompile,i=Ui();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},r}function lf({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:f=0,atlas:l,renderer:o,season:c,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,p=e.full||e,g=[...p.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(q=>q?.points?.length),x=[...new Set([...p.land||[],...e.land||[]])],b=[...x.filter(q=>q.kind==="wood"&&q.points?.length),...m],v=[...p.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(n?.connected&&typeof r?.elevation=="function"),y=w&&v.length>0||m.length>0,{add:z,blocked:k}=oo(a,w?1800:601),M=oo(a,w?1800:601);for(const q of x)q.kind==="field"&&M.add(q,2);const S=(q,ie)=>ui(e.coverGrid,q,ie)||M.blocked(q,ie);for(const q of v)z(q);for(const q of[...x,...e.distantBeach||[],...r?.coast||[]])(!q.kind||q.kind==="water"||q.kind==="beach"||q.ocean)&&z(q,3);for(const q of g)z(q,(q.width||5)/2,!0);const A=q=>gn(q,i,a),C=([q,ie])=>Math.hypot(q-a[0],ie-a[1]),U=(q,ie,ye=600,se=140+ie)=>{if(C(q)<se||C(q)>ye-ie||Oa(e,q)||k(q,ie))return;const[re,O]=A(q);if(Math.abs(re)<s/2+ie+15&&Math.abs(O)<f/2+ie+15)return;const te=n?.(re,O)??0;if(Number.isFinite(te))return[re,te,O]},j=new Zn,D=[],F=[],E=[],V=[],_=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(s/2,0,f/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let Y=419;const L=()=>(Y=Y*16807%2147483647)/2147483647,N=sf(l?.far),G=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],Z=c==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ne=[],pe=([q,ie])=>{const ye=Math.sin(q*2.41+ie*5.83)*10427.47,se=ye-Math.floor(ye),re=se<.46+.21*Math.cos(q/28)+.19*Math.sin(ie/35);ne.push(Math.abs(Math.floor(ye))%2,Number(re),se);const O=re?Z:G;return{isConifer:re,color:new et(O[Math.floor(L()*O.length)]).multiplyScalar(.82+L()*.2)}},Me=d?y?880:245:y?3e3:680,we=oo(a,w?1800:601),ue=oo(a,w?1800:601);for(const q of b){we.add(q);for(const ie of q.holes||[])ue.add({points:ie})}for(const q of x)q.kind==="grass"&&ue.add(q);const ke=(q,ie)=>{if(!n)return 0;const[ye,se]=A([q,ie]),re=n(ye+12,se),O=n(ye-12,se),te=n(ye,se+12),le=n(ye,se-12);return[re,O,te,le].every(Number.isFinite)?Math.hypot(re-O,te-le)/24:0},me=(q,ie)=>{if(!n)return 0;const[ye,se]=A([q,ie]),re=n(ye,se);return Number.isFinite(re)?re:0},J=(q,ie,ye=!1)=>{const se=[q,ie];if(we.contains(se))return!0;if(ue.contains(se))return!1;if(nn(e.coverGrid,q,ie)>.5)return!0;if(nn(e.coverGrid,q,ie,"grass")>.5)return!1;const re=!ye&&ke(q,ie)>=.12;return N?.(q,ie,re)??(y&&re&&me(q,ie)>12&&nn(e.coverGrid,q,ie,"field")<.3)},ge={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},H=new Set;if(w&&(b.length||e.coverGrid?.length||N)){const q=nf({offset:a,light:d,interior:H,palette:[...Z,...G],locate(ie,ye){const[se,re]=ie;if(!(!we.contains(ie)&&(ue.contains(ie)||nn(e.coverGrid,se,re,"grass")>.5||!(nn(e.coverGrid,se,re)>.55||N?.(se,re,!0)&&ke(se,re)>.15)))&&!(S(ie,ye)||ue.blocked(ie,ye)))return U(ie,ye,600,100)}});if(q){const ie=Do(16777215,kn);ie.vertexColors=!0;const ye=ie.onBeforeCompile;ie.customProgramCacheKey=()=>"forest-mass-2",ie.onBeforeCompile=se=>{ye(se),se.uniforms.forestRange={value:ge[u]??ge.clear},se.vertexShader=`varying vec3 forestPosition;
`+se.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          forestPosition=position;`),se.fragmentShader=`varying vec3 forestPosition;uniform float forestRange;
`+se.fragmentShader.replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/forestRange));
          #endif`).replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 f=forestPosition.xz;
          float broad=sin(f.x*.89+sin(f.y*.71))*sin(f.y*1.43+cos(f.x*.6));
          float leaf=sin(f.x*3.1+f.y*1.2)*cos(f.y*4.-f.x*2.);
          diffuseColor.rgb*=.67+.21*broad+.17*leaf;`)},Ue(new Rt(q,ie),"산림 수관")}}const he=y?24:9,$=af(he);function Fe(q,ie=600,ye=!1){if(_.length>=Me||!ye&&H.size&&of(q,a,d,H))return;const se=ie>600&&C(q)>480,re=ye?1.38+.55*L():(se?2.75:2.15)+L()*(se?2.45:2.1),O=U(q,re,ie);if(!O||S(q,re*1.06)||$.crowded(q,ie>600?he:9))return;_.push(q),$.add(q);const{isConifer:te,color:le}=pe(q),[B,I,K]=O,X=re*(te?2.8+L()*1.35:2.3+L()*1.35),oe=L()*Math.PI*2;D.push([B,I+X*.5,K,re*(te?1.82:2.12),X,1,oe,le]),ie<=600&&F.push([B,I+X*.17-.3,K,.2,X*.35+.6,.2,oe,4932411])}if(w&&(N||e.coverGrid?.length||b.length)){const q=d?84:160,ie=Math.floor(Me*.8),ye=[];for(let se=0;se<q;se++){const re=se*(d?31:61)%q*2*Math.PI/q,O=Math.cos(re),te=Math.sin(re);let le=-1/0,B;const I=[];for(let K=180;K<1740;K+=d?60:32){const X=[a[0]+K*O,a[1]+K*te];if(!J(...X)||S(X,6))continue;const oe=U(X,6,1800);if(!oe)continue;const ae=(oe[1]+10)/K;ae>le&&(le=ae,B=X),y&&K<1580&&oe[1]>8&&I.length<11&&ke(...X)>=.105&&I.push(X)}B&&ye.push({i:se,c:O,s:te,centre:B,bands:I.filter(K=>K!==B)})}for(let se=0;se<=11&&_.length<ie;se++)for(const{i:re,c:O,s:te,centre:le,bands:B}of ye){if(_.length>=ie)break;if(se>B.length)continue;const I=se===0?le:B[(re+se-1)%B.length],K=I===le?d?3:6:d?1:2;for(let X=0;X<K&&_.length<ie;X++){const oe=(X-(K-1)/2)*6.9+2*Math.sin(X*5+re),ae=L()*12-6;let be=[I[0]-te*oe+O*ae,I[1]+O*oe+te*ae];if(!J(...be)||S(be,6))continue;let ve=U(be,6,1800);if(!ve)continue;if(se>0&&we.contains(be)){const He=((re+X+se)%2?1:-1)*(9+ae*.48),Oe=[be[0]+O*He,be[1]+te*He],ut=we.contains(Oe)&&!S(Oe,6)&&U(Oe,6,1800);ut&&Math.abs(ut[1]-ve[1])<7&&(be=Oe,ve=ut)}const{isConifer:Se,color:ze}=pe(be),[Be,We,fe]=ve,xe=11.5+L()*10;D.push([Be,We+xe*.45,fe,(Se?7.8:9.4)+L()*2.8,xe,1,0,ze]),_.push(be),$.add(be)}}}const Ae=_.length,De={left:640},Pe=Fa(g).map(q=>Pi(q,null,De));if(b.length||e.coverGrid?.length||N){const q=Math.min(Me,_.length+(d?32:96)),ie=(re,O)=>J(re,O,!0),ye=[];for(const re of Pe){if(re.bridge||re.tunnel||re.ramp||re.motorroad||!(re.width>=2&&re.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(re.roadClass))continue;let O=6;for(let te=1;te<re.points.length;te++){const[le,B]=re.points[te-1],I=re.points[te][0]-le,K=re.points[te][1]-B,X=Math.hypot(I,K);if(X>0&&X<2e3){for(;O<X;O+=11)for(const oe of[-1,1]){const ae=oe*(re.width/2+5.7),be=[le+(O*I-ae*K)/X,B+(O*K+ae*I)/X],ve=C(be);ve>142&&ve<480&&ye.push({p:be,dist:ve,ux:I/X,uy:K/X})}O-=X}}}let se=0;for(const{p:re,ux:O,uy:te}of ye.sort((le,B)=>le.dist-B.dist)){if(_.length>=q||++se>1200)break;const[le,B]=re;ie(le,B)&&ie(le-2*O,B-2*te)&&ie(le+2*O,B+2*te)&&Fe(re,600,!0)}}const Ee=y?3800:2300;if(N||b.length||e.coverGrid?.length)for(let q=0;q<Ee&&_.length<Me;q++){const ie=q*2.39996323,ye=145+450*L(),se=a[0]+ye*Math.cos(ie),re=a[1]+ye*Math.sin(ie);if(!J(se,re))continue;const O=4+Math.floor((y?10:9)*L());for(let te=0;te<O;te++){const le=se+L()*34-17,B=re+L()*24-12;J(le,B)&&Fe([le,B])}}if(y)for(let q=0;q<5400&&_.length<Me;q++){const ie=(q+317)*2.39996323,ye=220+1360*Math.sqrt(L()),se=a[0]+ye*Math.cos(ie),re=a[1]+ye*Math.sin(ie);if(ke(se,re)<.1||me(se,re)<=8||!J(se,re))continue;const O=2+Math.floor(4*L());for(let te=0;te<O&&_.length<Me;te++){const le=se+L()*36-18,B=re+L()*36-18;ke(le,B)>=.095&&J(le,B)&&Fe([le,B],1650)}}const Ve=oo(a,601);_.forEach((q,ie)=>{C(q)<=606&&Ve.add({points:[q,q]},D[ie][3]/2,!0)});const Te=(q,ie)=>{if(Ve.blocked(q,ie))return;const ye=U(q,ie,600,0);return ye&&{y:ye[1]}};for(const q of Pe){if(V.length>=(d?28:70))break;const ie=q.width||5;if(q.bridge||q.tunnel||q.ramp||q.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(q.roadClass)||ie<2||ie>17||!q.points?.length)continue;let ye=mi,se=0,re;for(let O=1;O<q.points.length;O++){const[te,le]=q.points[O-1],B=q.points[O][0]-te,I=q.points[O][1]-le,K=Math.hypot(B,I);if(K>0&&K<3e3){for(;ye<K&&!(V.length>=(d?28:70));ye+=on,se+=on){const X=gi(ie),oe=[te+(ye*B-X*I)/K,le+(ye*I+X*B)/K];if(C(oe)+qn<=Oo){const xe=t.find(Oe=>Oe.sign===1&&Oe.width===ie&&Oe.roadClass===q.roadClass&&Math.hypot(Oe.en[0]-oe[0],Oe.en[1]-oe[1])<.01);if(!xe){re=null;continue}const He={...xe,station:se,near:!0};re&&!re.near&&Go(re,He,Te,F,4),re=He;continue}const ae=U(oe,qn,600,0);if(!ae||V.some(xe=>Math.hypot(xe[0]-oe[0],xe[1]-oe[1])<28))continue;V.push(oe);const[be,ve,Se]=ae,ze=10.9+.9*Math.sin(oe[0]+oe[1]),Be=Math.PI/2-Math.atan2(I,B)-i*Math.PI/180;E.push([be,ve+ze*.5-.35,Se,.34,ze+.7,.34,Be,7960171]),F.push([be,ve+ze-.6,Se,2.3,.22,.22,Be,5262920]);const We=[-.91,-.49,.49,.91].map(xe=>[be+Math.cos(Be)*xe,ve+ze-.37,Se-Math.sin(Be)*xe,.13,.24,.13,0,7831413]);F.push(...We);const fe={station:se,angle:Be,sign:1,en:oe,top:ve+ze-.25,studs:We};Go(re,fe,Te,F,4),re=fe}ye-=K}}}function Ue(q,ie){q.name=ie,q.userData.siteBackdrop=q.userData.__noGtao=!0;const ye=q.material.userData.crownLayer?D.reduce((se,re)=>Math.max(se,re[1]),-1/0)+190:56;q.onBeforeRender=(se,re,O)=>{q.geometry.setDrawRange(0,O.matrixWorld.elements[13]>=ye?0:1/0)},j.add(q)}function Ke(q,ie,ye,se=Do(16777215)){const re=new On(ie,se,q.length),O=new qa,te=new et;q.forEach(([le,B,I,K,X,oe,ae,be],ve)=>{O.position.set(le,B,I),O.scale.set(K,X,oe),q[ve][9]?O.quaternion.copy(q[ve][9]):O.rotation.set(0,ae,0),O.updateMatrix(),re.setMatrixAt(ve,O.matrix),re.setColorAt(ve,te.set(be))}),Ue(re,ye)}if(D.length){const q=new $n;q.setAttribute("stand",new si(new Float32Array(ne),3)),Ke(D,q,"원경 수관",rf(w?ge[u]??ge.clear:0,c==="winter"))}E.length&&Ke(E,new Vo(.5,.5,1,16),"원경 전주 몸통"),F.length&&Ke(F,new No,"원경 줄기와 전주");const ot=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),Ne=[];for(const q of v){if(Ne.length>(d?3500:9600))break;if(ot.has(q)||!(q.height>0&&q.height<=650)||!q.points?.length||q.points.some(O=>C(O)<140||C(O)>600))continue;const ie=Jt(q,A,96);if(!ie)continue;const ye=ie.rings.flat(),se=ye.map(([O,te])=>n?.(O,te)??0),re=se.reduce((O,te)=>O+te,0)/se.length+Number(q.height);if(!(!Number.isFinite(re)||Math.max(...se)>=re)){for(const O of ie.faces)for(const te of O)Ne.push(ye[te][0],re,ye[te][1]);for(const O of ie.rings)for(let te=0;te<O.length;te++){const[le,B]=O[te],[I,K]=O.at(te-1),X=Math.min(n?.(le,B)??0,n?.(I,K)??0)-.5;Ne.push(le,X,B,le,re,B,I,re,K,le,X,B,I,re,K,I,X,K)}ot.add(q)}}if(Ne.length){const q=new Et;q.setAttribute("position",new ft(Ne,3)),q.computeVertexNormals(),Ue(new Rt(q,Do(10328718,kn)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:_.length,poles:V.length,ridgeTrees:Ae},{group:j,dispose(){j.removeFromParent();for(const q of j.children)q.dispose?.(),q.geometry.dispose(),q.material.dispose();j.clear()}}):null}function cf(e,t,r,n,i){const a=new Map,s=new Map,f=new Map,l=i?1:-1;for(let u=0;u<t.length/3;u++){const h=l*t[3*u],d=-t[3*u+1],p=t[3*u+2];for(const g of e)p>g.h&&g.contains(h,d)&&a.set(u,Math.min(a.get(u)??1/0,g.h))}if(!a.size)return n;const o=[],c=(u,h,d)=>{if(t[3*u+2]===d)return u;if(t[3*h+2]===d)return h;u>h&&([u,h]=[h,u]);const p=u===h?s:f,g=u+","+h;if(p.has(g))return p.get(g);const m=u===h?0:(d-t[3*u+2])/(t[3*h+2]-t[3*u+2]),x=(v,w,y)=>v[w*u+y]*(1-m)+v[w*h+y]*m,b=t.length/3;return t.push(x(t,3,0),x(t,3,1),d),r.push(x(r,2,0),x(r,2,1)),p.set(g,b),b};for(let u=0;u<n.length;u+=3){const h=n[u],d=n[u+1],p=n[u+2];if(!a.has(h)&&!a.has(d)&&!a.has(p)){o.push(h,d,p);continue}const g=Math.min(a.get(h)??1/0,a.get(d)??1/0,a.get(p)??1/0),m=[h,d,p],x=[],b=[];for(let v=0;v<3;v++){const w=m[v],y=m[(v+1)%3],z=t[3*w+2]-g,k=t[3*y+2]-g;if(z<=0&&x.push(w),z>=0&&b.push(c(w,w,g)),z*k<0){const M=c(w,y,g);x.push(M),b.push(M)}}for(const v of[x,b])for(let w=2;w<v.length;w++)o.push(v[0],v[w-1],v[w])}return o}function ff(e,t,r,n){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[c,u]of t[0])i=Math.min(i,c),a=Math.max(a,c),s=Math.min(s,u),f=Math.max(f,u);if(Math.max(-i,a,-s,f)>=Dn-n)return;const l={points:t[0],holes:t.slice(1)},o=(c,u)=>c>=i&&c<=a&&u>=s&&u<=f&&Je(l,[c,u],!0)===0;for(let c=Math.ceil(i/n)*n;c<=a;c+=n)for(let u=Math.ceil(s/n)*n;u<=f;u+=n)if(e(c,u)>r-.1&&o(c,u)){(e.caps??=[]).push({h:r-.1,contains:o});return}}const Yt=256;let ks;function uf(){const e=new Uint8Array(Yt*Yt*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*Yt,a=r()*Yt,s=4+r()*9,f=115+r()*112,l=40+155*r();for(let o=Math.floor(a-s);o<=a+s;o++)for(let c=Math.floor(i-s);c<=i+s;c++){const u=(c-i)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+r()*.19)continue;const p=4*((o+Yt)%Yt*Yt+(c+Yt)%Yt),g=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+r()*.25);e[p]=Math.min(255,g),e[p+2]=l}}return e}function Di(){ks??=uf();const e=new Ln(ks,Yt,Yt);return e.wrapS=e.wrapT=fo,e.generateMipmaps=!0,e.minFilter=En,e.magFilter=Zt,e.needsUpdate=!0,e}const zs={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Li(e,t){const r=new Mt(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(zs[a]||zs.summer),s==="snow"?r.lerp(new Mt(1.16,1.18,1.22),.42):s==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=Di(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},r}const Ei=1520,Kt=1024,ao=Kt/Ei,ba=new WeakMap;function hf(e){const t=new Uint8Array(Kt*Kt);let r=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*ao*.5));for(let s=1;s<n.length;s++){let[f,l]=n[s-1],[o,c]=n[s];const u=Math.abs(o-f)<Math.abs(c-l);u&&([f,l]=[l,f],[o,c]=[c,o]),f>o&&([f,l,o,c]=[o,c,f,l]);const h=(o-f)*ao,d=(c-l)*ao;if(!(h>0))continue;const p=h*h+d*d;f=f*ao+(Kt-1)/2,l=l*ao+(Kt-1)/2;const g=Math.max(0,Math.ceil(f-a-1)),m=Math.min(Kt-1,f+h+a+1);for(let x=g;x<=m;x++){const b=l+d*Math.min(1,Math.max(0,(x-f)/h)),v=(a+1)*1.415,w=Math.max(0,Math.ceil(b-v)),y=Math.min(Kt-1,b+v);for(let z=w;z<=y;z++){if(--r<0)return null;const k=Math.max(0,Math.min(1,((x-f)*h+(z-l)*d)/p)),M=Math.sqrt((x-f-h*k)**2+(z-l-d*k)**2),S=u?x*Kt+z:z*Kt+x;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-M))))}}}}return t}function df(e){if(!e?.length)return null;ba.has(e)||ba.set(e,hf(e));const t=ba.get(e);if(!t)return null;const r=new Ln(t,Kt,Kt,ii);return r.generateMipmaps=!0,r.minFilter=En,r.magFilter=Zt,r.needsUpdate=!0,r}function pf(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),s=r*Math.PI/180,f=Math.cos(s),l=Math.sin(s),o=t?.coverGrid;if(o)for(let c=0;c<i.count;c++){const u=i.getX(c),h=i.getY(c),d=n[0]+u*f+h*l,p=n[1]-u*l+h*f;a[3*c]=Math.round(nn(o,d,p)*255),a[3*c+1]=Math.round(nn(o,d,p,"field")*255),a[3*c+2]=Math.round(nn(o,d,p,"grass")*255)}e.setAttribute("siteCover",new Jn(a,3,!0))}function mf(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255),n=e.siteGridCount??t.count;let i=1;for(;i<n&&t.getX(i)===t.getX(0);)i++;if(i>2&&n%i===0){const a=n/i;for(let s=0;s<n;s++){const f=Math.floor(s/i),l=s%i,o=t.getZ(s),c=t.getX(s),u=t.getY(s);let h=0;for(let d=-1;d<=1;d+=2){let p=0,g=0;for(let m=0;m<3;m++){const b=d*(m===0?1:m===1?3:8),v=s+b*i,w=s+b;f+b>=0&&f+b<a&&(p=Math.max(p,(t.getZ(v)-o)/Math.abs(t.getX(v)-c))),l+b>=0&&l+b<i&&(g=Math.max(g,(t.getZ(w)-o)/Math.abs(t.getY(w)-u)))}h+=Math.min(1,p)+Math.min(1,g)}r[s]=Math.round(255*(1-.23*h))}}e.setAttribute("siteSky",new Jn(r,1,!0))}const As={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Cs={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},gf=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,xf=`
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
    float street=texture2D(siteRoad,en/${Ei}.+.5).r;
    float tail=smoothstep(${$t-12}.,${$t}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Ir}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Br).toFixed(3)};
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
`;function vf(e,{w:t,d:r,grain:n,data:i,geometry:a,shore:s,weather:f="clear",season:l="summer",night:o,sun:c,groundSun:u,bearing:h=180,offset:d=[0,0]}){const p=e.material,g=p.clone();mf(a);const m=df(i?.distantRoads),x=Di(),b=h*Math.PI/180,v=new Float32Array([Math.cos(b),Math.sin(b),...d]),w=S=>{const A=new et(S);return f==="snow"&&A.lerp(new et(14937070),.81),f==="rain"&&A.multiplyScalar(.62),o&&A.multiply(new et(3687519)),{value:A}},[y,z,k,M]=(As[l]||As.summer).map(w);return g.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",g.onBeforeCompile=function(S,A){p.onBeforeCompile.call(this,S,A),Object.assign(S.uniforms,{siteRoad:{value:m},sitePaving:w(7567226),siteShore:{value:s||null},siteSand:w(14929832),siteGrid:{value:v},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new an(t/2,r/2)},siteSunDir:u||{value:new Mt(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:z,siteGrass:k,siteSoil:M,siteHaze:{value:new et(hi(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:Cs[f]??Cs.clear}}),S.vertexShader=gf+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=xf+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=g,()=>{e.material===g&&(p.map=g.map,e.material=p),m?.dispose(),x.dispose(),g.dispose()}}function bf(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let s,f;const l={minimum:-1/0,ground:0};return(o,c)=>{if(o===s&&c===f||(s=o,f=c,l.minimum=-1/0,l.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(c)))return l;const u=o<0?-1:1,h=c<0?-1:1;let d=n-(o<0?1:0),p=i-(c<0?1:0),g=0;function m(x,b){l.minimum=Math.max(l.minimum,(b-.2)/x+1.7),x===1&&(l.ground=b)}for(;d>=0&&d+1<e.length&&p>=0&&p+1<a;){const x=o===0?1/0:e[o>0?d+1:d]/o,b=c===0?1/0:t[c>0?p+1:p]/c,v=Math.min(x,b,1),w=e[d+1]-e[d],y=t[p+1]-t[p],z=d*a+p,k=r.getZ(z),M=r.getZ(z+a+1),S=o/w-c/y;if(S!==0){const j=(e[d]/w-t[p]/y)/S;j>g&&j<v&&m(j,k+(M-k)*(o*j-e[d])/w)}const A=(o*v-e[d])/w,C=(c*v-t[p])/y,U=r.getZ(z+(A>C?a:1));if(m(v,k*(1-Math.max(A,C))+U*Math.abs(A-C)+M*Math.min(A,C)),v===1)break;x<=b&&(d+=u),b<=x&&(p+=h),g=v}return l}}const ct=16,so=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function yf({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...r);if(!Number.isFinite(f))return null;const l=(a?.full?.land||a?.land||[]).filter(y=>y.kind==="water"&&!y.channel&&y.points?.length>2).map(y=>{let z=1/0,k=1/0,M=-1/0,S=-1/0;for(const[A,C]of y.points)z=Math.min(z,A),M=Math.max(M,A),S=Math.max(S,C),k=Math.min(k,C);return{a:y,l:z-44,b:k-44,r:M+44,t:S+44}}),o=t*Math.PI/180,c=Math.cos(o),u=Math.sin(o),h=s?Dn/ct:16,d=2*h+1,p=new Float32Array(d*d),g=s?Ss(e.coast,r,t,ct):null,m=s&&e.coast?.length?[...(a?.land||[]).filter(y=>y.kind==="beach"),...a?.distantBeach||[]]:null,x=Ss(m,r,t,ct);let b=0;function v(y,z){const k=Math.hypot(y,z);if(k>=2064||g?.(y,z))return 0;const M=r[0]-y*c-z*u,S=r[1]+y*u-z*c,A=Math.max(Math.abs(y)-n/2,Math.abs(z)-i/2);let C=so((A-ct)/32);if(s&&(C*=so((2064-k)/220)),x?.(y,z)&&(C*=.12),s||(C*=so((243-k)/55)*so((224-Math.max(Math.abs(M),Math.abs(S)))/45)),!C)return 0;for(const{a:E,l:V,b:_,r:Y,t:L}of l){if(M<V||M>Y||S<_||S>L)continue;const N=Math.sqrt(Je(E,[M,S],!0));if(C=Math.min(C,so((N-23)/21)),C===0)break}if(!C)return 0;const U=k>2e3?2e3/k:1,j=r[0]+(M-r[0])*U,D=r[1]+(S-r[1])*U,F=e.edgeWeight?.(j,D)??1;return F?((e.surfaceElevation??e.elevation)(j,D)-f)*F*C:0}for(let y=-h;y<=h;y++)for(let z=-h;z<=h;z++){const k=v(y*ct,z*ct);if(!Number.isFinite(k))return null;p[(y+h)*d+z+h]=k,b=Math.max(b,Math.abs(k))}if(s&&b>=6&&tf({grid:p,step:ct,extent:h,span:d,data:a,offset:r,bearing:t,w:n,d:i,protectedAt:(y,z)=>{if(g?.(y,z)||x?.(y,z))return!0;const k=[r[0]-y*c-z*u,r[1]+y*u-z*c];return l.some(({a:M})=>Je(M,k,!0)<44**2)||a.land?.some(M=>["field","wood","beach","water"].includes(M.kind)&&M.points?.length&&Je(M,k,!0)===0)}}),!s&&b<.25)return null;function w(y,z){if(s&&Math.max(Math.abs(y),Math.abs(z))>=Dn){const D=v(y,z);return Number.isFinite(D)?D:0}const k=y/ct+h,M=z/ct+h,S=Math.floor(k),A=Math.floor(M);if(S<0||S>=d-1||A<0||A>=d-1)return 0;const C=k-S,U=M-A,j=S*d+A;return(1-Math.max(C,U))*p[j]+Math.min(C,U)*p[j+d+1]+(C>U?(C-U)*p[j+d]:(U-C)*p[j+1])}return s&&(w.connected=!0,w.limitRoof=(y,z)=>ff(w,y,z,ct)),w}function $o(e,t,r,n,i){let a=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=Dn&&(a=Math.min(a,e((t+n)/2,(r+i)/2)));for(let s=0;s<3;s++){const f=s===0?t:s===1?r:t-r,l=s===0?n:s===1?i:n-i,o=Math.max(f,l);for(let c=(Math.floor(Math.min(f,l)/ct)+1)*ct;c<o;c+=ct){const u=(c-f)/(l-f);a=Math.min(a,e(t+(n-t)*u,r+(i-r)*u))}}return a}function Zo(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([l])=>l!=="normal"),n=r.map(()=>[]),i=e.attributes.position,a=l=>r.flatMap(([,o])=>Array.from(o.array.subarray(l*o.itemSize,(l+1)*o.itemSize))),s=l=>{let o=0;for(let c=0;c<r.length;c++){const u=r[c][1].itemSize;for(let h=0;h<u;h++,o++)n[c].push(o===1?l[o]+t(l[0],l[2]):l[o])}};function f(l,o){if(o===3){for(let b=2;b<l.length;b++)s(l[0]),s(l[b-1]),s(l[b]);return}const c=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of l)u=Math.min(u,c(b)),h=Math.max(h,c(b));const d=Math.round((u+h)/(2*ct))*ct;if(d<=u+1e-5||d>=h-1e-5)return f(l,o+1);const p=[],g=[];let m=l.at(-1),x=c(m)-d;for(const b of l){const v=c(b)-d;if(x*v<0){const w=x/(x-v),y=m.map((z,k)=>z+(b[k]-z)*w);p.push(y),g.push(y)}v<=0&&p.push(b),v>=0&&g.push(b),m=b,x=v}p.length>=3&&f(p,o),g.length>=3&&f(g,o)}for(let l=0;l<i.count;l+=3)f([a(l),a(l+1),a(l+2)],0);r.forEach(([l,o],c)=>e.setAttribute(l,new Jn(new o.array.constructor(n[c]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function wf(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let a=0;a<r.length;a+=3){const s=3*r[a],f=3*r[a+1],l=3*r[a+2],o=t[l]-t[f],c=t[l+1]-t[f+1],u=t[l+2]-t[f+2],h=t[s]-t[f],d=t[s+1]-t[f+1],p=t[s+2]-t[f+2],g=c*p-u*d,m=u*h-o*p,x=o*d-c*h;for(let b=a;b<a+3;b++){const v=3*r[b];n[v]+=g,n[v+1]+=m,n[v+2]+=x}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],l=n[a+2],o=1/(Math.sqrt(s*s+f*f+l*l)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=l*o}const i=new Jn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function Za(e,t,r=!1,n=!1){const{width:i,height:a}=e.parameters,s=t.connected?Dn/ct:16,f=v=>{if(t.connected)return Ri(n?Math.max(v/2,2112):v/2,ct);const w=[-v/2];for(let y=-s;y<=s;y++)Math.abs(y*ct)<v/2&&w.push(y*ct);return w.push(v/2),w},l=f(i),o=f(a),c=[],u=[],h=[],d=o.length;function p(v,w){const y=r?v:-v,z=-w,k=c.length/3;return c.push(y,z,t(v,w)),u.push(y/i+.5,z/a+.5),k}for(const v of l)for(const w of o)p(v,w);function g(v,w,y){r?h.push(v,y,w):h.push(v,w,y)}for(let v=0;v<l.length-1;v++)for(let w=0;w<d-1;w++){const y=v*d+w,z=y+d,k=y+d+1,M=y+1,S=l[v],A=o[w],C=l[v+1],U=o[w+1];if(C-S===ct&&U-A===ct||Math.max(Math.abs(S),Math.abs(A),Math.abs(C),Math.abs(U))>s*ct){g(y,z,k),g(y,k,M);continue}const j=ct*(Math.floor(S/ct)-Math.floor(A/ct));if(S-U>=j||C-A<=j){g(y,z,k),g(y,k,M);continue}const D=[[y,S,A],[z,C,A],[k,C,U],[M,S,U]],F=[],E=[];for(let V=0;V<4;V++){const[_,Y,L]=D[V],[,N,G]=D[(V+1)%4],Z=Y-L-j,ne=N-G-j;if(Z>=0&&F.push(_),Z<=0&&E.push(_),Z*ne<0){const pe=p(Y+(N-Y)*Z/(Z-ne),L+(G-L)*Z/(Z-ne));F.push(pe),E.push(pe)}}for(const V of[F,E])for(let _=2;_<V.length;_++)g(V[0],V[_-1],V[_])}const m=new Et,x=c.length/3,b=t.caps?cf(t.caps,c,u,h,r):h;return b!==h&&(m.siteGridCount=x),m.setAttribute("position",new ft(c,3)),m.setAttribute("uv",new ft(u,2)),m.setIndex(b),wf(m),m.parameters={...e.parameters},n&&!r&&(m.orbitSurface=bf(l,o,m.attributes.position)),m}function Mf(e,t,r){if(!t)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,l=Za(f,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&r?.grain&&s.material?.isMeshBasicMaterial&&(pf(l,r),o=vf(s,{...r,geometry:l})),n.set(s,{original:f,placed:l,reset:o}),s.geometry=l}const a=s=>i(s.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:f,placed:l,reset:o}]of n)o?.(),s.geometry===l&&(s.geometry=f),l.dispose();n.clear()}}function js(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,s,f=!1)=>{const l=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(l>=0&&o>=0&&l<t&&o<t))return null;const c=4*(l+o*t),u=i[c],h=i[c+1],d=i[c+2];return i[c+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{r.width=r.height=0}}const ro=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),ya=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(ro),bn=Oo;function Sf({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:f,renderer:l,season:o,layout:c,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,g=Ki(p),m=l?.capabilities?.maxTextureSize??4096;if(g<2||m<1024)return null;const x=g===2||m<2048,b=x?6:12,v=x?28:64,w=B=>gn(B,n,i),y=r||c?.level||(()=>0),z=e.full||e,k=(e.roads||[]).filter(ro),{visual:M}=La({...e,roads:k,full:e.full&&{...z,roads:z.roads||k}}),S=Ai(M,w,a,s,i),A=ya(z.buildings,e.buildings,e.extra),C=ya(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(ro),j=[...C.filter(B=>B.kind==="wood"),...U],D=C.filter(B=>B.kind==="field"),F=(B,I)=>{if(!r&&!c?.level)return 0;const K=y(B+4,I),X=y(B-4,I),oe=y(B,I+4),ae=y(B,I-4);return[K,X,oe,ae].every(Number.isFinite)?Math.hypot(K-X,oe-ae)/8:0};let E=U.length>0;if(!E&&(r||c?.level))for(let B=0;B<16;B++){const I=B*Math.PI/8;if(F(85*Math.cos(I),85*Math.sin(I))>=.14){E=!0;break}}const V=x?E?108:38:E||j.length?320:180,_=[],Y=[],L=[],N=[],G=[];function Z(B,I=0,K=!0,X=!1){let oe=1/0,ae=-1/0,be=1/0,ve=-1/0;for(const[Be,We]of B.points)oe=Math.min(oe,Be),ae=Math.max(ae,Be),be=Math.min(be,We),ve=Math.max(ve,We);const[Se,ze]=i;Se<oe-bn-I||Se>ae+bn+I||ze<be-bn-I||ze>ve+bn+I||_.push({row:B,l:oe-I,r:ae+I,b:be-I,t:ve+I,pad:I,closed:K,fence:X})}for(const B of[...A,...(e.distantBuildings||[]).filter(ro)])Z(B,.45);for(const B of[...C,...(t?.coast||[]).filter(ro)])(!B.kind||B.ocean||["water","beach"].includes(B.kind))&&Z(B,1);for(const B of ya(z.roads,M.roads,e.distantRoads))Z(B,(B.width||5)/2+.45,!1);for(const B of S)Z({points:[B.a,B.b]},B.width/2+.22,!1,B.kind==="fence");for(const B of e.gates||[])Z({points:[B]},2.5,!1);for(const B of e.gaps||[])Z({points:[[B.west,B.north],[B.east,B.north],[B.east,B.south],[B.west,B.south]]});c?.group?.traverse?.(B=>{for(const I of B.userData.treeShadows||[])Y.push(I)});function ne(B,I,K=!1,X=!1,oe=null){const[ae,be]=B,[ve,Se]=w(B);if(Math.hypot(ve,Se)+I>bn||Math.max(Math.abs(ae),Math.abs(be))+I>$t||Math.abs(ve)<a/2+15+I&&Math.abs(Se)<s/2+15+I)return;for(const xe of _){if(ae+I<xe.l||ae-I>xe.r||be+I<xe.b||be-I>xe.t||K&&xe.fence)continue;if((xe.row.points.length===1?(ae-xe.row.points[0][0])**2+(be-xe.row.points[0][1])**2:Je(xe.row,B,xe.closed))<=(xe.pad+I)**2)return}const ze=X?.61:1;if(Y.some(xe=>xe!==oe&&(xe.x-ve)**2+(xe.z-Se)**2<((xe.r+I)*ze+(X?0:.28))**2))return;const Be=y(ve,Se);if(!Number.isFinite(Be))return;const We=X?1.35:.65,fe=X?.35:.1;for(const[xe,He]of[[I,0],[0,I],[-I,0],[0,-I]]){const Oe=y(ve+xe,Se+He);if(!Number.isFinite(Oe)||Math.abs(Oe-Be)>I*We+fe)return}return{x:ve,y:Be,z:Se,r:I,phase:ae*2.137+be*4.711}}let pe=0;const Me=S.filter(B=>B.kind==="fence").sort((B,I)=>{const K=((B.a[0]+B.b[0])*.5-i[0])**2+((B.a[1]+B.b[1])*.5-i[1])**2,X=((I.a[0]+I.b[0])*.5-i[0])**2+((I.a[1]+I.b[1])*.5-i[1])**2;return K-X}),we=x?2.4:2;for(const B of Me){if(pe>=v)break;const[I,K]=B.a,X=B.b[0]-I,oe=B.b[1]-K,ae=Math.hypot(X,oe),be=Math.max(1,Math.ceil(ae/we)),ve=B.height??1.4,Se=B.agri?.075:.095,ze=B.agri?4020292:5988711,Be=B.agri?6060131:9212568;for(let We=0;We<=be&&pe<v;We++){const fe=ne([I+X*We/be,K+oe*We/be],.12,!0);if(!fe)continue;const{x:xe,y:He,z:Oe}=fe;Y.push(fe),pe++,N.push([xe,He+ve*.5-.11,Oe,Se,ve+.22,Se,0,ze],[xe,He+ve+.02,Oe,Se*1.34,.06,Se*1.34,0,Be])}}const ue=(B,I)=>B[0]-I[0]||B[1]-I[1],ke=Fa(k);let me=ke;ke.length===k.length?M.roads!==k&&(me=Fa(M.roads)):ke.some(B=>B.points.length>2)&&(me=La({roads:ke}).visual.roads);const J=[],ge=[];for(const B of me){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!["minor","service","tertiary","secondary"].includes(B.roadClass)||!(B.width>=2&&B.width<=14)||L.length>=b)continue;let I=mi,K=0,X;const oe=B.points.reduce((ae,be,ve,Se)=>ve?ae+Math.hypot(be[0]-Se[ve-1][0],be[1]-Se[ve-1][1]):0,0);for(let ae=1;ae<B.points.length&&L.length<b;ae++){const[be,ve]=B.points[ae-1],Se=B.points[ae][0]-be,ze=B.points[ae][1]-ve,Be=Math.hypot(Se,ze);if(Be>0&&Be<2e3){for(;I<Be&&L.length<b;I+=on){if(K+I<4||oe-K-I<4||I<4&&ae>1&&!Ua(B.points[ae-2],B.points[ae-1],B.points[ae])||Be-I<4&&ae+1<B.points.length&&!Ua(B.points[ae-1],B.points[ae],B.points[ae+1]))continue;const We=K+I,fe=-Math.atan2(ze,Se)-n*Math.PI/180+Math.PI/2,xe=it=>[be+(I*Se-it*ze)/Be,ve+(I*ze+it*Se)/Be],He=gi(B.width),Oe=xe(He);if(Math.hypot(Oe[0]-i[0],Oe[1]-i[1])+qn>bn)continue;const ut=X?.sign===-1&&Math.abs(We-X.station-on)<.01;for(let it=ut?-1:0;it<=1;it++){const rt=it===0?1:-1,P=rt===1?Oe:xe(-He),R=ne(P,qn);if(!R||L.some(Ce=>Math.hypot(Ce.x-R.x,Ce.z-R.z)<23))continue;const{x:T,y:Q,z:ee}=R,ce=8.65+.36*Math.sin(T+ee);if(it<0&&!Go(X,{sign:rt,station:We,angle:fe,en:P,top:Q+ce-.13},(Ce,je)=>ne(Ce,je,!1,!1,X.pos),null))continue;L.push(R),N.push([T,Q+ce/2-.3,ee,.21,ce+.6,.21,0,10328462,!0],[T,Q+ce-.43,ee,2.15,.13,.13,fe,7169886]);for(const Ce of[-.91,-.49,.49,.91])N.push([T+Math.cos(fe)*Ce,Q+ce-.25,ee-Math.sin(fe)*Ce,.11,.24,.11,0,7831413]);const de={pos:R,en:P,sign:rt,angle:fe,width:B.width,roadClass:B.roadClass,station:We,top:Q+ce-.13,studs:N.slice(-4)};if(Go(X,de,(Ce,je)=>ne(Ce,je,!1,!1,X.pos),N)&&J.push({points:[X.en,P],bottom:Math.min(X.top,de.top)-.62}),X=de,ge.push(de),rt===1&&Math.hypot(T,ee)>Oo-on-qn)for(const Ce of[-on,on]){if(de.station+Ce<0||de.station+Ce>oe)continue;const je=[P[0]+Ce*Se/Be,P[1]+Ce*ze/Be],[Ie,_e]=w(je);if(Math.hypot(Ie,_e)+qn<=Oo)continue;const Ze=y(Ie,_e);Number.isFinite(Ze)&&J.push({points:[P,je],bottom:Math.min(de.top,Ze+9.75)-.62})}Y.push(R);break}}K+=Be,I-=Be}}}const H=js(f?.near),he=js(f?.far),$=(B,I,K=!1)=>H?.(B,I,K)??he?.(B,I,K),Fe=(B,I)=>B.some(K=>Je(K,I,!0)===0),Ae=C.filter(B=>B.kind==="grass").concat(j.flatMap(B=>(B.holes||[]).map(I=>({points:I}))));let De=13791;const Pe=()=>(De=De*16807%2147483647)/2147483647;function Ee(B,I,K=!1,X=!1){if(!X&&(ui(e.coverGrid,B,I)||D.some(ae=>Je(ae,B,!0)<=I*I)))return;const oe=ne(B,I,!1,K);if(oe){for(const ae of J)if(Je(ae,B,!1)<(I+1.1)**2&&(oe.cap=Math.min(oe.cap??1/0,ae.bottom-oe.y-1.85),oe.cap<2))return;return oe}}function Ve(B,I=!1){Y.push(B);const{x:K,y:X,z:oe,r:ae}=B,be=I?.58+ae*(.64+.46*Pe()):.48+ae*(.55+.5*Pe()),ve=I?ae*(.76+.22*Pe()):ae*(.72+.28*Pe());G.push([K,X-.15,oe,ae,be,ve,Pe()*6.283,new et(.72+.24*Pe(),.75+.22*Pe(),.7+.22*Pe()),I?1:0,null,B.cap,B.phase])}const Te=aa(e),Ue=Te!=="rural"||!!H,Ke=[],ot=[[2,0],[-2,0],[0,2],[0,-2]];for(const B of Ue?me:[]){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!(B.width>=2&&B.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(B.roadClass))continue;const I=[];let K=6;for(let X=1;X<B.points.length;X++){const[oe,ae]=B.points[X-1],be=B.points[X][0]-oe,ve=B.points[X][1]-ae,Se=Math.hypot(be,ve);if(Se>0&&Se<2e3){for(;K<Se;K+=11){const ze=K;for(const Be of[-1,1]){const We=Be*(B.width/2+3.1),fe=[oe+(ze*be-We*ve)/Se,ae+(ze*ve+We*be)/Se],xe=Math.hypot(fe[0]-i[0],fe[1]-i[1]);xe<bn&&I.push({p:fe,dist:xe,tangent:[be/Se,ve/Se]})}}K-=Se}}I.sort((X,oe)=>X.dist-oe.dist||ue(X.p,oe.p)),I.forEach((X,oe)=>Ke.push({...X,rank:oe}))}for(const{p:B,tangent:I}of Ke.sort((K,X)=>K.rank-X.rank||K.dist-X.dist||ue(K.p,X.p))){if(G.length>=(x?16:32))break;let K=B;if(Te!=="industrial"&&H&&H(...B)!==null){let ae=-1;for(const be of[0,-2,2,-4,4]){const ve=[B[0]+be*I[0],B[1]+be*I[1]];if(!H(...ve)||Fe(D,ve))continue;let Se=0,ze=0;for(const[We,fe]of ot)H(ve[0]+We,ve[1]+fe)&&Se++,H(ve[0]+We*2.6,ve[1]+fe*2.6)&&ze++;if(Se<3||ze===4||Te==="rural"&&ze>=3||[-5,-3,3,5].every(We=>H(ve[0]+We*I[0],ve[1]+We*I[1])))continue;const Be=Se-ze*.45-Math.abs(be)*.09;Be>ae&&(K=ve,ae=Be)}if(ae<0)continue}else if(Te==="rural")continue;if(Fe(D,K))continue;const X=1.32+Pe()*1.15;if(Te==="industrial"&&!($(...K)&&ot.filter(([ae,be])=>$(K[0]+ae,K[1]+be)).length>=3))continue;const oe=Ee(K,X);!oe||G.some(([ae,,be])=>Math.hypot(oe.x-ae,oe.z-be)<8)||Ve(oe,!1)}const Ne=G.length;let q=0;const ie=Math.min(V-G.length,x?24:84);for(const B of jl(D,i,bn,ie,I=>Ee(I,1.18,!1,!0))){const I=Ee(B,1.18,!1,!0);if(I&&(I.cap=Math.min(I.cap??1/0,3.1+.42*Math.sin(I.phase)),Ve(I),++q>=ie))break}const ye=x?E?920:380:E||j.length?2600:1100;if(H||he||j.length||e.coverGrid?.length||E)for(let B=0;B<ye&&G.length<V;B++){const I=B*2.399963,K=16+116*Math.sqrt(Pe()),X=i[0]+K*Math.cos(I),oe=i[1]+K*Math.sin(I),ae=[X,oe],[be,ve]=w(ae),Se=F(be,ve)>=.15,ze=Fe(j,ae);if(!ze&&Fe(Ae,ae))continue;const Be=ze||nn(e.coverGrid,X,oe)>=.52;if(!Be&&nn(e.coverGrid,X,oe,"grass")>.5)continue;if(!Be){if(Se&&!H&&!he){if(A.some(fe=>Je(fe,ae,!0)<225))continue}else if(!$(X,oe,Se)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([fe,xe])=>$(X+fe,oe+xe,Se)).length<(Se?2:3))continue}const We=Ee(ae,1.25+(Be?2.85:2.35)*Pe(),Be||Se);We&&Ve(We,Pe()<(Se||Fe(U,ae)?.54:.44))}if(!G.length&&!N.length)return null;const se=new Zn,re=new qa,O=new et;se.name="근경 식생·도로변 시설",se.userData.siteBackdrop=!0,se.userData.counts={trees:G.length,roadside:Ne,poles:L.length,posts:pe},q&&(se.userData.counts.orchardTrees=q),se.position.set(a/2,0,s/2),se.scale.x=-1;function te(B,I,K,X){const oe=new On(I,K,X.length);oe.name=B,oe.receiveShadow=!0,oe.userData.siteBackdrop=oe.userData.__noGtao=!0,X.forEach(([ae,be,ve,Se,ze,Be,We,fe],xe)=>{re.position.set(ae,be,ve),re.scale.set(Se,ze,Be),X[xe][9]?re.quaternion.copy(X[xe][9]):re.rotation.set(0,We,0),re.updateMatrix(),oe.setMatrixAt(xe,re.matrix),oe.setColorAt(xe,O.set(fe))}),I.morphAttributes.position&&(X.forEach((ae,be)=>oe.setMorphAt(be,{morphTargetInfluences:[ae[8]?1:0]})),oe.morphTexture.needsUpdate=!0),se.add(oe)}N.length&&te("도로변 전주·울타리 기둥",Dl(N),new Rn,N);let le;if(G.length){const B=Li(se,null);se.userData.applySeason({season:o});const I=[],K=[G.filter(X=>!X[8]),G.filter(X=>X[8]===1)];for(let X=0;X<2&&X<G.length;X++){const oe=K[X];if(!oe.length)continue;const ae=X===1,be=wc(ae,x);let ve=0;for(let ze=1;ze<be.pos.length;ze+=3)ve=Math.max(ve,be.pos[ze]);for(const ze of oe)ze[10]&&(ze[4]=Math.min(ze[4],ze[10]/ve)),I.push({x:ze[0],z:ze[2],r:ze[3],h:ve*ze[4],evergreen:ae,phase:ze[11]});_a(se,"근경 수목",be,B,ae?"pine":"broad");const Se=se.children.at(-1);se.remove(Se),Se.geometry.setAttribute("treePhase",new si(Float32Array.from(oe,ze=>ze[11]),1)),te(Se.name,Se.geometry,Se.material,oe)}if(delete se.userData.treeShadows,l?.domElement&&(le=Bi([],I,y)),le){if(r||c?.level){const X=le.mesh.geometry;le.mesh.geometry=Za(X,y,!0),X.dispose()}le.mesh.name="근경 수목 그림자",le.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),se.add(le.mesh)}}return{group:se,poleEnds:ge,dispose(){se.removeFromParent(),le&&(se.remove(le.mesh),le.dispose(),le=null);for(const B of se.children)B.dispose(),B.geometry.dispose(),B.material.dispose();se.clear()}}}const Va=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],lo=512,wa=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,kf=`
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
}`,zf=`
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
}`,Af=`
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
}`;function Ps(e,t){const r=new ri(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=Zt,n.magFilter=Zt,n.wrapS=_o,n.wrapT=_o,n.generateMipmaps=!1;return r}function Cf(e,t,r=[0,0]){const n=t?.image;if(!e?.render||!n?.width||!n?.height)return null;const i=Math.max(64,Math.min(1024,n.width>=512?n.width>>1:n.width)),a=Math.max(64,Math.min(1024,n.height>=512?n.height>>1:n.height)),s=Ps(i,a),f=Ps(i,a),l=new Et;l.setAttribute("position",new ft([-1,-1,0,3,-1,0,-1,3,0],3));const o=new xr(-1,1,1,-1,0,1),c=new vr,u=new Rt(l,null);u.frustumCulled=!1,c.add(u);const h=new fa({glslVersion:ua,vertexShader:wa,fragmentShader:kf,uniforms:{nearMap:{value:t},texel:{value:new an(1/n.width,1/n.height)},castNeutral:{value:new an(r[0]||0,r[1]||0)}},depthTest:!1,depthWrite:!1}),d=new fa({glslVersion:ua,vertexShader:wa,fragmentShader:zf,uniforms:{featA:{value:f.textures[0]},featB:{value:f.textures[1]},stepUv:{value:new an(1/i,1/a)}},depthTest:!1,depthWrite:!1}),p=new fa({glslVersion:ua,vertexShader:wa,fragmentShader:Af,uniforms:{srcA:{value:s.textures[0]},srcB:{value:s.textures[1]},axisStep:{value:new an(1/i,0)}},depthTest:!1,depthWrite:!1}),g=e.getRenderTarget(),m=e.autoClear;try{e.autoClear=!1,u.material=h,e.setRenderTarget(f),e.render(c,o),u.material=d,e.setRenderTarget(s),e.render(c,o),u.material=p,e.setRenderTarget(f),e.render(c,o),p.uniforms.srcA.value=f.textures[0],p.uniforms.srcB.value=f.textures[1],p.uniforms.axisStep.value.set(0,1/a),e.setRenderTarget(s),e.render(c,o)}catch{return s.dispose(),null}finally{e.setRenderTarget(g),e.autoClear=m,f.dispose(),h.dispose(),d.dispose(),p.dispose(),l.dispose()}return{weightA:s.textures[0],weightB:s.textures[1],width:i,height:a,bytes:i*a*4*2,dispose(){s.dispose()}}}const jf=`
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
};`;async function Pf(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([jf],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const f=()=>{r?.removeEventListener("abort",l),i.terminate(),URL.revokeObjectURL(n)},l=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(r?.aborted){l();return}r?.addEventListener("abort",l,{once:!0}),i.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function Uf(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const l=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:r});if(!l.ok)throw new Error("material");const o=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function Ff(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=Va.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await Pf(i,lo,e)??await Uf(i,lo,e),s=new br(a,lo,lo,Va.length);return s.wrapS=s.wrapT=fo,s.generateMipmaps=!0,s.minFilter=En,s.magFilter=Zt,s.anisotropy=t,s.needsUpdate=!0,s}function If(e,t,r,n,i=[0,0]){const a=e.domElement;let s,f=!1,l=t;const o={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Mt(...n.dir).normalize()}};let c=!1,u=!1,h=null,d=Array.isArray(i)?i:[0,0];function p(v){u||(l=v,!(f||!v?.near?.texture)&&(h?.dispose(),h=Cf(e,v.near.texture,d),o.scanWeightA.value=h?.weightA??null,o.scanWeightB.value=h?.weightB??null,o.scanWeightsReady.value=h?1:0))}p(t);async function g(){const v=s=new AbortController,{signal:w}=v,y=setTimeout(()=>v.abort(),14e3);try{const z=e.capabilities.getMaxAnisotropy?.()||1,k=await Ff(w,z);if(u||w.aborted)throw k.dispose(),new Error("aborted");o.scanDetail.value=k,o.scanReady.value=1,a.dataset.groundDetail=`${lo}x${Va.length}`,r()}catch{!u&&!f&&s===v&&(a.dataset.groundDetail="fallback")}finally{clearTimeout(y)}}function m(){s?.abort(),s=null,o.scanReady.value=o.scanWeightsReady.value=0,o.scanDetail.value?.dispose(),o.scanDetail.value=null,h?.dispose(),h=null,o.scanWeightA.value=o.scanWeightB.value=null,c&&delete a.dataset.groundDetail,c=!1}function x(){f=!0,m()}function b(){if(!(!f||u)){f=!1;try{p(l)}catch{h=null}r()}}return a.addEventListener?.("webglcontextlost",x),a.addEventListener?.("webglcontextrestored",b),{uniforms:o,setCast(v){d=Array.isArray(v)?v:[0,0]},updateAtlas(v){p(v)},consider(v){c||u||f||Math.abs(v.position.y)>260&&v.matrixWorld.elements[9]>.7||(c=!0,a.dataset.groundDetail="loading",g())},dispose(){u=!0,a.removeEventListener?.("webglcontextlost",x),a.removeEventListener?.("webglcontextrestored",b),l=null,m()}}}const Us=`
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
`;async function Bf(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([$i(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:l}=new r().parse(i);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new Ln(a,s,f,ni,l);return o.colorSpace=yr,o.wrapS=fo,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=En,o.magFilter=Zt,o.needsUpdate=!0,new uo({side:li,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new et},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Fs(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Rf({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,s=null,f=null,l=null,o=null,c,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function p(){if(!l){const x=o=new AbortController;c=setTimeout(()=>x.abort(),12e3),l=Bf(x.signal).then(b=>b&&(u||x.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(c))}return l}async function g(x,b=x){const v=s?.uniforms??n?.material?.uniforms,w=v?.night?.value||(v?.cover?.value??0)>.5;if(u||w||!n||i?.dataset?.aerial!=="active"||!Fs(x,b))return h(),!1;const y=++a,z=n.material,k=f||await p();if(!k||u||y!==a||i.dataset.aerial!=="active"||n.material!==z||!Fs(x,b))return!1;z!==k&&(s=z);const M=k.uniforms;return M.horizon.value.copy(s.uniforms?.horizon?.value??new et(12374749)),M.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),M.targetAlt.value=x.alt*Math.PI/180,n.material=k,r?.(),!0}function m(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(c),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=l=o=null)}return{show:g,pause:h,dispose:m}}const Is=[60,80],Lo=`smoothstep(${Is[0]}.,${Is[1]}.,length(blendView))`,Ma=new WeakMap;function _i(e){return Ma.has(e)||Ma.set(e,{value:0}),Ma.get(e)}function Bs(e,t=0){_i(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Df(e,t,r,n,i){const a=new Map;function s(l){const o=t?.__neoTexCache?.near,c=l?.material;if(!o||c?.map!==o||!c.isMeshBasicMaterial||!c.transparent||!l.userData.siteBackdrop||a.has(l))return;const u=c.clone(),h=l.geometry.parameters,d=l.position,p=({position:g})=>new Mt((g.x-d.x)/h.width,(g.z-d.z)/h.height,Math.max(g.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(g,m){c.onBeforeCompile.call(this,g,m),g.uniforms.yardAerialRadius=_i(e),g.vertexShader=`varying vec3 blendView;
`+g.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(g.uniforms.yardKey={value:p(i[0])},g.uniforms.yardFill={value:p(i[1])},g.uniforms.yardRatio={value:new an(1,h.height/h.width)}),g.fragmentShader=g.fragmentShader.replace("#include <common>",`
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
      `)},l.material=u,a.set(l,()=>{l.material===u&&(l.material=c),u.dispose()})}for(const l of e.children)s(l);const f=l=>s(l.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const l of a.values())l();a.clear()}}const Ta=Math.PI/180,Lf=2*Math.PI*6378137,Ef=Math.atan(Math.sinh(Math.PI))/Ta,_f=19,Nf=(e,t)=>(e%t+t)%t,pn=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Vf(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function Tf(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function Ni(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Wf(e,t){return Ni(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Vi(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function Rs(e,t,r,n,i){const{x:a,y:s,n:f,step:l}=Vf(e,t),o=n/l,c=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(f,Math.ceil(s+o)),p=u-c,g=d-h;if(p<1||g<1||p>f||p*g>i)return null;const m=(v,w)=>Tf(e,(v-a)*l,(s-w)*l),x=[];for(let v=h;v<d;v++)for(let w=c;w<u;w++){const y={z:t,x:Nf(w,f),y:v},z=[m(w,v),m(w+1,v),m(w+1,v+1),m(w,v+1)];x.push(Vi({tile:y,col:w-c,row:v-h,inner:r,outer:n,corners:z},y,[0,0,1]))}const b={z:t,columns:p,rows:g,metresPerTile:l,west:(c-a)*l,north:(s-h)*l,corners:[m(c,h),m(u,h),m(u,d),m(c,d)]};return{cells:x,bounds:b}}function Hf(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=e||{},{longitude:l,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![l,o,n,i,a,...r].every(Number.isFinite)||Math.abs(l)>180||Math.abs(o)>Ef||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return pn("invalid");const c=o*Ta,u=n%360*Ta,h=Lf*Math.cos(c),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return pn("extent");const p=Rs(d,_f,0,i,f);if(!p)return pn("budget");const g=p.cells;for(let m=s;m>=16;m--){const x=Rs(d,m,i,a,f-g.length);if(!x)continue;const b=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:a,farZoom:m,near:g,far:b,nearGrid:p.bounds,farGrid:x.bounds,tiles:[...g,...b].map(v=>v.tile)}}return pn("budget")}function Of(e,t){if(e?.mode!=="aerial")return pn(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return pn("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],f=r[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return pn("missing");if(!Ni(s.tile,f.tile))return pn("mismatch");const l=Wf(s.tile,f.source);if(!l)return pn("mismatch");i.push(Vi(s,f.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function Gf(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function qf({z:e,x:t,y:r}){const n=Gf(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const hn=({z:e,x:t,y:r})=>[e,r,t].join("/"),bo=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function sa(e){try{e?.close()}catch{return!1}}async function Xf(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await r(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(sa(f),null):f}function Yf(e,t,r){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){sa(o);return}a=!0,clearTimeout(l),r.delete(f),n(o)}function f(){s(null),i.abort()}const l=setTimeout(f,t.timeoutMs);r.add(f),Xf(e,t.fetchImpl,t.decode,i.signal).then(s,()=>s(null))})}function Kf(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:r.image},release(){s||(s=!0,--r.users===0&&(sa(r.image),r.image=null))}}}function $f({urlFor:e,fetchImpl:t,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:r,timeoutMs:n},s=new Set;let f=0;function l(){for(;f<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((p,g)=>{function m(){s.delete(x),p(null)}function x(){d.delete(m),f++,h().then(p,g).finally(()=>{f--,l()})}s.add(x),d.add(m),l()})}async function c(h,{signal:d,requireComplete:p=!1}={}){const g=Array.from(h,qf),m=new Set;let x=!1;const b=new Map,v=new Map,w=()=>{for(const S of m)S();m.clear()};function y(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(S,A){if(!e||!t||d?.aborted)return null;let C;try{C=e({...S,path:hn(S)})}catch{return null}if(!C)return null;for(let U=0;U<A&&!x&&!d?.aborted;U++){const j=await Yf(C,a,m);if(j)return{image:j,users:0}}return null}async function k(S){const A=bo(S),C=hn(A);return b.has(C)||b.set(C,o(()=>z(A,1),m).then(U=>(v.set(C,U),U))),b.get(C)}async function M(S,A,C=!1){const U=[];for(const F of S){const E=hn(F);v.has(E)||(v.set(E,null),U.push(F))}let j=0;async function D(){for(;j<U.length&&!x&&!d?.aborted;){const F=U[j++],E=await o(()=>z(F,A),m);v.set(hn(F),E),C&&!E&&!x&&!d?.aborted&&(!F.z||!await k(F))&&(x=!0,w())}}await Promise.all(Array.from({length:Math.min(i,U.length)},D)),y()}y(),d?.addEventListener("abort",w,{once:!0});try{const S=new Set(g.map(hn)),A=p&&!g.some(j=>j.z>0&&S.has(hn(bo(j))));if(await M(g,3,A),x)return{tiles:g.map(()=>null),release(){}};const C=g.filter(j=>j.z>0&&!v.get(hn(j)));C.length&&await M(C.map(bo),1),y();const U=g.map(j=>{const D=v.get(hn(j))||!j.z?j:bo(j),F=v.get(hn(D));return F?Kf(j,D,F):null});return{tiles:U,release(){for(const j of U)j?.release()}}}finally{d?.removeEventListener("abort",w);for(const S of v.values())S&&!S.users&&sa(S.image);v.clear()}}async function u(h,d){return(await c([h],d)).tiles[0]}return{loadTile:u,loadTiles:c}}const Zf=$f({urlFor:({path:e})=>hr({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Wn=256;function yo(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Jf(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function Qf(e,t,r,n=.35){const i=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let f=1;f<r-1;f++)for(let l=1;l<t-1;l++){const o=f*a+l*4;for(let c=0;c<3;c++){const u=o+c;e[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Ds(e,t,r,n,[i,a],s,f=!1){const l=document.createElement("canvas");l.width=e.columns*Wn,l.height=e.rows*Wn;try{const o=l.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:p,row:g}=t[d],{bitmap:m,sx:x,sy:b,sw:v,sh:w}=r[n+d];o.drawImage(m,x,b,v,w,p*Wn,g*Wn,Wn,Wn)}if(f){const d=o.getImageData(0,0,l.width,l.height);Qf(d.data,l.width,l.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const c=new ea(l);s.push(c),c.colorSpace=na,c.flipY=!1;const u=e.west+i,h=e.north+a;return{texture:c,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw l.width=l.height=0,o}}async function eu({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if(yo(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Hf({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:f}=Jf(n);let l,o=!1;try{l=await Zf.loadTiles(i.tiles,{signal:n,requireComplete:!0}),yo(n);const c=Of(i,l);if(c.mode!=="aerial")return null;const u=Ds(c.nearGrid,c.near,l.tiles,0,a,s,!0),h=Ds(c.farGrid,c.far,l.tiles,c.near.length,a,s);return yo(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(c){if(yo(n),c?.name==="AbortError")throw c;return null}finally{l?.release(),o||f()}}const Ls=3;function tu({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Ls,outer:e+Ls,x:t/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function nu(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function ou(e,{near:t,far:r}){const n=i=>new Sn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new an(e.x,e.z)},blendGrid:{value:new Sn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new an(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function wo(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function au(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v18:"+t+a+i,n.onBeforeCompile=function(s,f){if(e.onBeforeCompile.call(this,s,f),(t==="cover"||t==="parking")&&!s.fragmentShader.includes("주변환경 1차")&&s.fragmentShader.includes("#include <color_fragment>")&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
// [2026-12-21 주변환경 1차] A1-①
diffuseColor.rgb*=${Fi};`)),i&&Object.assign(s.uniforms,{yardBlobMap:{value:null},yardBlobBounds:{value:new Sn(0,0,0,0)},yardBlobReady:{value:0}}),Object.assign(s.uniforms,r),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+wo(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?Us:""}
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
   ${a?Us:""}
   ${i?zl:`uniform vec2 roadCast;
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
  `)},n}function su({ground:e,group:t,options:r,atlas:n,detail:i,verify:a}){const s=tu(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=nu(n,s),l=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Mt(.49,.72,.49)}}:null,o={...ou(s,f),...l,...i?.uniforms},c=[],u=Array.isArray(r.roadCast)?r.roadCast:Xa(f.near,r.yardRoads,r.offset||[0,0]);o.roadCast={value:new an(u[0]||0,u[1]||0)};let h=null;if(r.yards?.length){const x=r.yards.map(w=>new Sn(...w));for(;x.length<8;)x.push(x[0]);o.hallBoxes={value:x};const b=Cl(r.yardEdges,r.offset||[0,0]),v=b.map(w=>new Sn(...w));for(;v.length<8;)v.push(new Sn(1e4,1e4,0,0));o.yardEdges={value:v},h=kl(f.near,{hallBoxes:r.yards.slice(0,8),yardEdges:b,roadCast:u}),o.yardBlobMap={value:h?.texture??null},o.yardBlobBounds={value:h?.boundsVector??new Sn(0,0,0,0)},o.yardBlobReady={value:h?1:0}}const d=e.onBeforeRender;let p=!1;function g(){if(!p){p=!0,h?.dispose(),h=null,e.onBeforeRender=d;for(const{mesh:x,material:b,mat:v}of c)x.material===v&&(x===e&&(b.map=v.map),x.material=b),v.dispose()}}function m(x,b){const{material:v}=x;if(Array.isArray(v)||x.isInstancedMesh)throw Error("unsupported surface");const w=au(v,b,o);c.push({mesh:x,material:v,mat:w})}try{m(e,"ground"),t.traverse(x=>{if(!x.isMesh)return;const b=x.geometry.attributes;if(b.roadInfo)m(x,"road");else if(b.parking)m(x,"parking");else{if(b.edge)return;b.cover?m(x,"cover"):x.name==="지도 해변"?m(x,"beach"):x.userData.siteBackdrop&&x.material.isMeshBasicMaterial&&x.material.map?.isCanvasTexture&&x.material.transparent&&!x.material.depthWrite&&x.renderOrder===4&&x.position.y===.145&&m(x,"shadow")}});for(const x of c)x.mesh.material=x.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(x,b,v,...w){d?.call(this,x,b,v,...w),i.consider(v)}),{restore:g}}catch(x){throw g(),x}}let Es="";function iu(e,t,r,n){return[n&&e?.getShaderInfoLog?.(n),r&&e?.getShaderInfoLog?.(r),t&&e?.getProgramInfoLog?.(t)].map(a=>(a||"").trim()).filter(Boolean).join(`
`)||"셰이더 컴파일 실패(오류 글 없음)"}function ru(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let c=0;;c++){const u=n.getError();if(u===n.NO_ERROR)break;if(c>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new ri(2,2),a=e.getRenderTarget(),s=e.debug,f=s.onShaderError,l=s.checkShaderErrors;let o=!0;try{return s.onShaderError=(c,u,h,d)=>{o=!1,Es=iu(c,u,h,d)},s.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o||console.warn("[주변환경] 항공사진 셰이더 컴파일 실패 — 벡터 지도로 대신함:",Es),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=l,s.onShaderError=f,i.dispose()}}function Mo(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function lu(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const So=new WeakMap;function cu(e,t,r){let n=So.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=eu({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:f},So.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||So.get(e)!==n||(So.delete(e),n.controller.abort())}}}function fu({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a},s,f){const l=n.domElement;let o,c,u,h,d,p=0;function g(M){!l?.dataset||l.dataset.aerial===M||(l.dataset.aerial=M,l.dispatchEvent(new Event("neo-aerial")))}function m(){d?.dispose(),d=null,o?.release(),o=null}let x;function b(M,S,A,C,U){try{M.nature=Sf({...S,w:i,d:a,level:A.level,atlas:U,renderer:n,sun:C,layout:A}),M.nature&&e.add(M.nature.group)}catch{M.nature?.dispose(),M.nature=null}try{const j=lf({...S,nearPoles:M.nature?.poleEnds,w:i,d:a,level:A.level,atlas:U,renderer:n,sun:C});j&&(j.group.name="site-horizon-belt",e.add(j.group),M.horizon=j)}catch{M.horizon=null}}function v(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function w(M,S){v(),!(!M?.data||!S||M.regional||c)&&(x={},b(x,M,S,M.sun))}function y(){v(),++p,Bs(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),g("off")}function z(){y(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const M=o;o=null,M&&queueMicrotask(M.release)}function k(M,S,A){v();const{pin:C,offset:U=[0,0],bearing:j=180,data:D}=M;if(!S||!D||!C||M.regional||!os(globalThis.location)){z(),w(M,S);return}if(u===M){w(M,S),g("fallback");return}u=null;const F=[C.latitude,C.longitude,...U].join("/"),E=++p;F!==o?.key&&(m(),o=cu(l,F,{pin:C,offset:U,bearing:j})),g("loading"),o.pending.then(V=>{if(E===p){try{if(!V||!os(globalThis.location)){u=M,m(),w(M,S),g("fallback"),f();return}const _=n.capabilities.getMaxAnisotropy?.()||1;for(const G of[V.near?.texture,V.far?.texture])G&&G.anisotropy!==_&&(G.anisotropy=_,G.needsUpdate=!0);const Y={w:i,d:a,bearing:j,offset:U,radius:lu(D),yardEdges:D.walkFronts,yardRoads:D.roads,yards:ml(D.buildings,U)};Y.roadCast=Xa(V.near,D.roads,U);const L=!M.day||M.day==="now"?Mo(j):M.sun;d?(d.setCast?.(Y.roadCast),d.updateAtlas?.(V)):d=If(n,V,f,L?.dir?L:Mo(j),Y.roadCast),L?.dir&&d.uniforms.scanLight.value.set(...L.dir).normalize(),c={layer:su({ground:s,group:S.group,options:Y,atlas:V,detail:d,verify:()=>ru(n,e,r)}),layout:S},b(c,M,S,L,V),S.setAerial(!0,V,Y.roadCast),Bs(e,Y.radius),(!M.day||M.day==="now")&&A(Mo(j)),g("active"),h??=Rf({skyScene:t,renderer:n,wake:f}),h.show(Mo(j),M).catch(()=>h?.pause())}catch{const _=!!c;z(),u=M,_&&A(M.sun),w(M,S),g("fallback")}f()}})}return{pause:y,show:k,showVector:w,dispose:z}}const co={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},_s={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function uu(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const l=new kr(f);l.flipY=!1,l.colorSpace=na,l.wrapS=fo,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const Sa={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function hu(e){return()=>(e=e*16807%2147483647)/2147483647}function du(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new Ln(t,128,128,ii);return r.wrapS=r.wrapT=fo,r.generateMipmaps=!0,r.magFilter=Zt,r.minFilter=En,r.needsUpdate=!0,r}const Ti=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function pu({profile:e,weather:t,night:r,season:n,mapped:i,grain:a,haze:s,horizon:f,lightDir:l,join:o}){return new uo({side:li,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:r},cover:{value:e.clouds},lightDir:{value:l},sky:{value:r?new et(529970):new et(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===co.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ti}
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
      }`})}function mu(e,t,r,n){const i=e.material,a=e.material=i.clone();return a.blending=Mr,a.blendSrcAlpha=Sr,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){i.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=t,s.uniforms.siteGrain=r,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function gu({w:e,d:t,h:r,size:n,weather:i,night:a,grain:s,haze:f,time:l}){const o=new Rt(new $n(n*14,n*14),new uo({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:l,height:{value:r},size:{value:n},halfSize:{value:new an(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ti}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function xu({size:e,w:t,d:r,h:n,weather:i,random:a,time:s,renderer:f,night:l}){const o=i==="snow",c=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*c*3);for(let m=0;m<u;m++){const x=m*c*3;h[x]=a()-.5,h[x+1]=a(),h[x+2]=a()-.5,o||h.copyWithin(x+3,x,x+3)}const d=new Et;d.setAttribute("position",new Jn(h,3));const p=new uo({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:l},size:{value:e},room:{value:new Mt(t/2+.35,n+.45,r/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),g=o?new zr(d,p):new Ar(d,p);return g.name=o?"site-snow":"site-rain",g.position.set(t/2,0,r/2),g.renderOrder=6,g.frustumCulled=!1,g}function vu(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),l=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++)o*o+c*c>2||t.set([l,l,l,255],((f+o)*96+s+c)*4)}const r=new Ln(t,96,96);return r.generateMipmaps=!0,r.magFilter=Zt,r.minFilter=En,r.needsUpdate=!0,r}function bu({group:e,w:t,d:r,size:n,season:i,random:a,weather:s},f,l){const o=ci.clamp(n*.5,10,19)+6.5,c=i===co.winter;for(const u of[-1,0,1]){const h=new Zn;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?r:t)+o*1.4,p=Math.min(18,Math.max(3,Math.floor(d/5.8))),g=new On(new Vo(.64,1,1,6),new Rn({color:6508610}),p*9),m=new On(new Vo(1,1,.085,16),new Rn({color:s==="snow"?14213869:6577746}),p),x=new On(new $n,new Rn({map:l,alphaTest:.43,side:kn}),p*99),b=new On(new $n(5,5),new uo({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);b.renderOrder=2,h.add(g,m,x,b);const v=new qa,w=new Mt(0,1,0),y=new et,z=(k,M,S,A)=>{const C=S.clone().sub(M);v.position.lerpVectors(M,S,.5),v.scale.set(A,C.length(),A),v.quaternion.setFromUnitVectors(w,C.normalize()),v.updateMatrix(),g.setMatrixAt(k,v.matrix)};for(let k=0;k<p;k++){const M=d*((k+.38+a()*.24)/p-.5),S=a()*3.1,A=3.9+a()*2.7,C=new Mt(M,0,S),U=i.leaves[(k+u+1)%i.leaves.length];v.position.set(M,.043,S),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),m.setMatrixAt(k,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),b.setMatrixAt(k,v.matrix),z(9*k,C,new Mt(M,A*.93,S),A*.018);for(let j=0;j<9;j++){const D=j*2.4+M,F=.45+j*.062,E=A*(c?(1-F)*.29:(1-F)*.41),V=new Mt(M+E*Math.cos(D),A*F,S+E*Math.sin(D));j<8&&z(9*k+j+1,new Mt(M,A*(F-.21),S),V,A*.006);for(let _=0;_<11;_++){v.position.copy(V),v.position.x+=(a()-.5)*1.5,v.position.z+=(a()-.5)*1.5,v.position.y+=a()*.55,v.rotation.set((a()-.5)*2,_*1.76,a()-.5);const Y=A*(.19+a()*.13)*(c?1.3-F*.84:1);v.scale.set(Y,Y*(c?.75:1),1),v.updateMatrix();const L=k*99+j*11+_;x.setMatrixAt(L,v.matrix),y.setHex(U).multiplyScalar(.69+a()*.46+F*.31),s==="snow"&&y.lerp(new et(15134450),_%3===0?.47:.12),x.setColorAt(L,y)}}}}}function yu({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a,h:s,sun:f,sunRoof:l}){const o=e.userData.__neoBounds?.topH||s||4,c=Math.max(i,a,o,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),h=e.children.find(k=>k.userData.reviewGround),d=h?.material,p=e.children.find(k=>k.material?.isShadowMaterial)?.material,g={value:0};let m=null,x=0,b=null;function v(){b?.dispose(),b=null}function w(){if(!m)return;const{group:k,sky:M,original:S,lights:A,grain:C,foliage:U}=m;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),d&&d.color.copy(S.ground),p&&(p.opacity=S.shadow),n&&(n.toneMappingExposure=S.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:j,color:D,intensity:F}of A)j.color.copy(D),j.intensity=F;k.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),M?.dispose(),C.value.dispose(),U?.dispose(),m=null}function y(k){if(!m)return!1;const{animated:M,original:S,sky:A,sides:C}=m,U=b?.texture,j=U&&A&&!A.uniforms.strip.value;if(A&&(A.uniforms.photo.value=U||S.sky.map,A.uniforms.withPhoto.value=!!S.sky.map,A.uniforms.strip.value=!!U),r){const D=r.position,F=D.x-i/2,E=D.z-a/2,V=Math.hypot(F,D.y-o*.4,E);if(S.resetPaving&&!m.mapped&&(m.join.value=Math.min(.087,Math.abs(D.y)/(c*5.75))),n&&m.darkMap){const _=ci.smoothstep(V/c,3,13);n.toneMappingExposure=S.exposure*(.235+.067*_)}e.fog.near=Math.max(c*.06,V-c*.89),e.fog.far=e.fog.near+m.range*Math.max(c,m.minSpan);for(const{line:_,side:Y}of C)_.visible=D.y>o+9||(Y?Y*F:E)<Math.hypot(F,E)*.25}if(M){const D=performance.now();g.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(D-x)/1e3)),x=D}return M||!!j}function z(k){if(w(),!k){b&&queueMicrotask(()=>{m||v()});return}const{weather:M="clear",night:S=!1,mapped:A=!1}=k,C=Object.hasOwn(Sa,M)?Sa[M]:Sa.clear,U=Object.hasOwn(co,k.season)?co[k.season]:co.summer,j=hu(32873),D=(M==="rain"||M==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,F={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:p?.opacity,exposure:n?.toneMappingExposure},E=[f,l].filter(Boolean).map(me=>({light:me,color:me.color.clone(),intensity:me.intensity})),V=f?f.position.clone().sub(f.target.position).normalize():new Mt(.5,.8,-.3).normalize(),_=new Zn,Y=[];_.name="site-atmosphere";const L={value:du(j)},N={value:new et(hi(M,S))},G=N.value.clone();if(!A&&M!=="fog"){const me=S?M==="snow"?6385798:2635592:M==="rain"?5002847:M==="snow"?14017002:9145999;G.lerp(new et(me),.89)}const Z={value:0};!A&&M!=="fog"&&u&&d?.isMeshBasicMaterial&&r&&(F.resetPaving=mu(h,Z,L,M==="snow"));const ne={size:c,w:i,d:a,h:o,season:U,profile:C,weather:M,night:S,mapped:A,group:_,renderer:n,random:j,time:g,grain:L,haze:N,horizon:G,lightDir:V,join:Z},pe=u?pu(ne):null,Me=pe&&!S&&!A&&M!=="fog"&&M!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(_s,k.season)?_s[k.season]:null;(b?.url||null)!==Me&&(v(),Me&&(b=uu(Me,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const we=A||Me?null:vu(j),ue=k.data?.distantBuildings?.length?M==="clear"?91:104:42;m={original:F,group:_,sky:pe,mapped:A,darkMap:S&&A,grain:L,foliage:we,lights:E,sides:Y,join:Z,range:C.range,animated:D,minSpan:M==="fog"?10:A?ue:17},u&&(u.material=pe),e.fog=new wr(G,0,c*C.range),n&&(n.toneMappingExposure=F.exposure*(S?.205:M==="rain"?.73:1)),m.relight=()=>{f&&V.copy(f.position).sub(f.target.position).normalize();for(const{light:me}of E)me.intensity*=S?.52:C.sunlight,me.color.lerp(new et(S?9418736:U.sun),S?1:.55)},m.relight(),d&&h.material.color.multiply(new et(S?11780828:M==="rain"?7702166:M==="cloudy"?14936303:16777215)),p&&(p.opacity*=S?.44:C.sunlight),we&&bu(ne,Y,we);const ke=[];if(S){const me=Math.max(9,Math.min(35,c*.86)),J=new ss(16766639,me*me*3.42,me*3.6,2);J.position.set(i*.72,o*1.45,-me);const ge=new ss(9812976,me*me*1.9,me*3.6,2);ge.position.set(-me*1.1,o*1.55,a*.91),A&&(J.position.set(i*.76+me*.25,o*1.6,-me*.8),ge.position.set(-me*.76,o*1.68,a+me*.63),J.intensity*=1.58,ge.intensity*=2.12),ke.push(J,ge),_.add(J,ge)}A&&(F.resetPaving=Df(e,n,M,S,ke)),(M==="rain"||M==="snow")&&_.add(gu(ne)),(M==="rain"||M==="snow")&&_.add(xu(ne)),_.traverse(me=>{me.userData.siteBackdrop=!0,me.userData.__noGtao=!0}),e.add(_),x=performance.now(),y(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:y,relight:()=>m?.relight(),get grain(){return m?.grain.value},dispose(){w(),v()}}}const bt=384;function wu(e,[t,r]){if(!e?.texture?.image||typeof document>"u")return null;const n=document.createElement("canvas"),{west:i,east:a,south:s,north:f}=e;try{n.width=n.height=bt;const l=n.getContext("2d",{willReadFrequently:!0});return l.drawImage(e.texture.image,192+2*(i-t),192+2*(r-f),2*(a-i),2*(f-s)),{rgba:l.getImageData(0,0,bt,bt).data,e:t,n:r,at(c,u){const h=Math.floor(192+2*(c-t)),d=Math.floor(192+2*(r-u));return h>=0&&d>=0&&h<bt&&d<bt?4*(d*bt+h):-1}}}catch{return null}finally{n.width=n.height=0}}function Mu(e,t,[r,n],[i,a]){if(!e||t.width<4.5||t.width>8||t.lanes||t.oneway||t.paintFlow==="one-way"||t.bridge||t.tunnel||t.ramp||!["minor","residential","unclassified","tertiary"].includes(t.roadClass)||t.service||t.tracktype||t.surface&&!["asphalt","concrete","paved"].includes(t.surface)||$a(t).lanes||t.highway==="living_street"||t.subclass==="living_street")return!1;const s=Math.hypot(i-r,a-n);if(s<9||s>120)return!1;const f=(i-r)/s,l=(a-n)/s,o=e.rgba,c=u=>u<0||o[u+3]<250?-999:Math.min(o[u],o[u+1])-o[u+2];for(const u of[0,.5,-.5]){let h=0;for(let d=0;d<12;d++){const p=s*(d+.5)/12,g=r+p*f-u*l,m=n+p*l+u*f,x=e.at(g,m),b=e.at(g-l,m+f),v=e.at(g+l,m-f),w=c(b),y=c(v);if(x<0||Math.abs(w)>=24||Math.abs(y)>=24)continue;const z=o[x+1]-Math.max(o[b+1],o[v+1]);if(c(x)<80&&z<30)continue;const k=o[x]-o[x+1];k>=0&&k<62&&c(x)>2*k&&c(x)>Math.max(18,Math.max(w,y)+14)&&o[x]>100&&h++}if(h>=9)return!0}return!1}function Su(e,t,r,n,i){if(!e)return[];const a=t.parking||[],s=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(m=>["water","field","wood","park","grass","beach"].includes(m.kind)),...t.forestLots||[]],f=t.full?.roads||t.roads,{rgba:l,e:o,n:c}=e,u=[],h=new Uint8Array(bt*bt);for(let m=0;m<h.length;m++){const x=m*4,b=l[x],v=l[x+1],w=l[x+2];l[x+3]===255&&Math.min(b,v,w)>165&&Math.max(b,v,w)-Math.min(b,v,w)<36&&(h[m]=1)}const d=new Int32Array(h.length);for(let m=0;m<h.length&&u.length<96;m++){if(!h[m])continue;h[m]=0,d[0]=m;let x=1;for(let N=0;N<x;N++){const G=d[N];for(let Z=0;Z<4;Z++){const ne=G+(Z===0?1:Z===1?-1:Z===2?bt:-bt);h[ne]&&Math.abs(ne%bt-G%bt)<=1&&(d[x++]=ne,h[ne]=0)}}if(x<15||x>45)continue;let b=0,v=0;for(let N=0;N<x;N++)b+=d[N]%bt,v+=Math.floor(d[N]/bt);if(b/=x,v/=x,!d.subarray(0,x).includes(Math.round(v)*bt+Math.round(b)))continue;let w=0,y=0,z=0;for(let N=0;N<x;N++){const G=d[N]%bt-b,Z=v-Math.floor(d[N]/bt);w+=G*G,y+=Z*Z,z+=G*Z}const k=Math.atan2(2*z,w-y)/2,M=Math.cos(k),S=Math.sin(k);let A=0,C=0;for(let N=0;N<x;N++){const G=d[N]%bt-b,Z=v-Math.floor(d[N]/bt);A=Math.max(A,Math.abs(M*G+S*Z)),C=Math.max(C,Math.abs(M*Z-S*G))}if(A+=.5,C+=.5,A<2.8||A>5.2||C<1.2||C>2.35||A<1.7*C||x<.58*4*A*C)continue;const U=o+(b+.5-192)/2,j=c-(v+.5-192)/2,D=[U,j],F=Math.hypot(U-o,j-c);if(F>88)continue;const E=a.some(N=>Je(N,D,!0)===0&&[[-2,-1],[-2,1],[2,-1],[2,1]].every(([G,Z])=>Je(N,[U+G*M-Z*S,j+G*S+Z*M],!0)===0));if(!E){if(a.some(G=>Je(G,D,!0)<9)||x<.66*4*A*C)continue;let N=0;for(const G of[-3,3])for(const Z of[-.8,0,.8]){const ne=e.at(U+G*M-Z*S,j+G*S+Z*M),pe=Math.max(l[ne],l[ne+1],l[ne+2]),Me=Math.min(l[ne],l[ne+1],l[ne+2]);ne>=0&&l[ne+3]===255&&Me>42&&pe<162&&pe-Me<30&&N++}if(N<4)continue}const[V,_]=r(D),[Y,L]=r([U+M,j+S]);Math.abs(V)<n/2+3&&Math.abs(_)<i/2+3||s.some(N=>N.points?.length&&Je(N,D,!0)<6.25)||f.some(N=>Je(N,D,!1)<((N.width||5)/2+2.5)**2)||u.push({x:V,z:_,c:Y-V,s:L-_,dist:F,mapped:E})}const p=[],g=new Set;for(const m of u){let x,b;for(const v of u){if(m.mapped!==v.mapped)continue;const w=v.x-m.x,y=v.z-m.z,z=Math.abs(y*m.c-w*m.s);z<2.1||z>3.8||Math.abs(w*m.c+y*m.s)>1.1||Math.abs(m.c*v.s-m.s*v.c)>.22||(y*m.c-w*m.s<0?x=v:b=v)}(m.mapped&&(x||b)||x&&b)&&(g.add(m),x&&g.add(x),b&&g.add(b))}for(const m of[...g].sort((x,b)=>x.dist-b.dist))if(p.some(x=>Math.abs((x.x-m.x)*m.c+(x.z-m.z)*m.s)<4.7&&Math.abs((x.z-m.z)*m.c-(x.x-m.x)*m.s)<2.1)||p.push(m),p.length===24)break;return p}function ku(e,t){if(!e.length)return null;const r=new No,n=r.toNonIndexed(),i=n.attributes.position,a=[],s=[];r.dispose();const f=new Vo(1,1,1,12).rotateX(Math.PI/2),l=f.toNonIndexed();f.dispose();let o=0;for(const{x:h,z:d,c:p,s:g,mapped:m}of e){let A=function(j,D,F,E,V,_,Y,L=i,N=null){const G=new et(Y);for(let Z=0;Z<L.count;Z++){const ne=L.getX(Z),pe=L.getY(Z),Me=L.getZ(Z),[we,ue,ke]=N?N(ne,pe,Me):[j+E*ne,D+pe*V,F+_*Me];a.push(h+p*we-g*ke,S+ue+k*we+M*ke,d+g*we+p*ke),s.push(G.r,G.g,G.b)}},U=function(j,D,F,E,V,_,Y,L,N){A(0,0,0,0,0,0,N,i,(G,Z,ne)=>{const pe=Z+.5;return[F+G*E+pe*(G<0?_:-Y),j+pe*D,ne*(V-L*pe)]})};const x=(j,D)=>t?.(h+p*j-g*D,d+g*j+p*D)??0,b=x(1.36,.84),v=x(1.36,-.84),w=x(-1.36,.84),y=x(-1.36,-.84),z=(b+v+w+y)/4,k=(b+v-w-y)/5.44,M=(b+w-v-y)/3.36;if(Math.abs(b+y-v-w)>.08||Math.abs(x(0,0)-z)>.055)continue;const S=z+(m?.076:0)+.045;if(!Number.isFinite(S+k+M)||Math.hypot(k,M)>.14)continue;o++;const C=14869471;A(0,.49,0,4.34,.53,1.8,C),U(.75,.17,0,4.34,1.8,.16,.41,.12,C),U(.92,.49,-.18,3.21,1.65,.53,.82,.32,3426132),U(1.41,.065,-.325,1.88,1.35,.13,.12,.09,C),A(0,.235,0,3.97,.14,1.64,2434858),A(2.175,.49,0,.02,.2,.99,2304044);for(const j of[-1,1]){A(-.26,1.16,0,.085,.5,1,1382426,i,(D,F,E)=>[-.26+.085*D,1.16+.5*F,j*(.83-.16*(F+.5)+.02*E)]),A(.99,.99,.91*j,.19,.11,.22,C),A(-2.17,.68,.64*j,.04,.16,.43,10299427),A(2.17,.67,.63*j,.04,.15,.45,16184028);for(const D of[-1.36,1.36])A(D,.275,.84*j,.32,.32,.21,1842979,l.attributes.position),A(D,.275,.952*j,.2,.2,.016,9146517,l.attributes.position)}A(0,-.032,0,4.32,.008,1.89,3684665)}if(n.dispose(),l.dispose(),!a.length)return null;const c=new Et;c.setAttribute("position",new ft(a,3)),c.setAttribute("color",new ft(s,3)),c.computeVertexNormals();const u=new Rt(c,new ta({vertexColors:!0,roughness:.76}));return u.name="항공 주차 차량 추정",u.userData.siteBackdrop=!0,u.receiveShadow=!0,u.userData.count=o,u}function zu(e,t,r,n,i){return!n||i||!e.official||e.industrial===!1||e.building||e.holes?.length||e.landmark||e.sign||e.size||e.residential||e.levels||e.housingFloors||e.roofEvidence||e.registryHeight||e.explicitHeight||e.estimated!==!0||e.floors!==1||e.height!==3||e.useGroup&&e.useGroup!=="unknown"||t<240||r<17||t/r<6?0:di(t,r>=30||t>=420?"warehouse":"factory")}function Au(e,t,r,n,i){const a=(o,c)=>-e(o,c);a.connected=!0;let s=-1/0,f=1/0;for(const o of t)for(let c=0;c<o.length;c++){const u=o.at(c-1),h=o[c];s=Math.max(s,-$o(a,...u,...h)),i&&(f=Math.min(f,$o(e,...u,...h)))}const l=i?Math.min(r,Math.max(f+.32,s-n+Math.min(2.4,n*.35))):r;return Math.max(l,s-n+.23)}function Cu(e,t,r){return!e.estimated||e.registryHeight||e.explicitHeight||e.size||e.roofEvidence||e.levels||e.housingFloors||e.residential||e.holes?.length||e.landmark||e.sign||e.industrial===!1||e.building||e.useGroup&&e.useGroup!=="unknown"?t:!e.official&&!e.floors&&r>=4e3&&t===8?di(r,"warehouse"):e.official?e.floors===2&&t===6&&r>=420?7.5:e.floors!==1||t!==3?t:r<100?4:r<400?5.5:7:t}const st=200;function ju(e){if(e.length<180||e.length>2800||e.some(m=>m%st===0||m%st===st-1||m<st||m>=st*(st-1)))return null;let t;for(let m=0;m<90;m+=2){const x=m*Math.PI/180,b=Math.cos(x),v=Math.sin(x);let w=1/0,y=-1/0,z=1/0,k=-1/0;for(const C of e){const U=C%st+.5,j=Math.floor(C/st)+.5,D=U*b+j*v,F=j*b-U*v;w=Math.min(w,D),y=Math.max(y,D),z=Math.min(z,F),k=Math.max(k,F)}const M=y-w+1,S=k-z+1,A=M*S;(!t||A<t.area)&&(t={c:b,s:v,w:M,d:S,area:A,u:(w+y)/2,v:(z+k)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s:a,u:s,v:f}=t,l=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const m of e){const x=m%st+.5,b=Math.floor(m/st)+.5;l[Math.floor(x*i+b*a-s+r/2)]++,o[Math.floor(b*i-x*a-f+n/2)]++}function c(m,x){let b=0,v=m.length;for(;b<v&&m[b]<x*.55;)b++;for(;v>b&&m[v-1]<x*.55;)v--;return[b,v]}const[u,h]=c(l,n),[d,p]=c(o,r);if(h-u<9||p-d<9||(h-u)*(p-d)<170)return null;let g=0;t.u+=(u+h-r)/2,t.v+=(d+p-n)/2,t.w=h-u,t.d=p-d;for(const m of e){const x=m%st+.5,b=Math.floor(m/st)+.5;Math.abs(x*i+b*a-t.u)<=t.w/2&&Math.abs(b*i-x*a-t.v)<=t.d/2&&g++}return g<.89*t.w*t.d||g<.9*e.length?null:t}function Pu(e,t=[0,0]){if(e?.length!==4*st*st)return[];const r=new Uint8Array(st*st),n=[];for(let i=0;i<r.length;i++){const a=i*4,s=e[a],f=e[a+1],l=e[a+2];e[a+3]===255&&s>=122&&f>=135&&l>=135&&f>=s-8&&l>=f-12&&l-s<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let p=function(w,y){const[z,k]=d(w,y);if(z<0||k<0||z>=st||k>=st)return NaN;const M=(Math.floor(k)*st+Math.floor(z))*4;return e[M+3]===255?(e[M]+e[M+1]+e[M+2])/3:NaN};if(!r[i])continue;r[i]=0;const a=[i];for(let w=0;w<a.length;w++){const y=a[w];for(const z of[y-st,y+st,y-1,y+1])!r[z]||Math.abs(y%st-z%st)>1||(r[z]=0,a.push(z))}const s=ju(a);if(!s)continue;const{c:f,s:l,w:o,d:c,u,v:h}=s,d=(w,y)=>[(u+w)*f-(h+y)*l,(u+w)*l+(h+y)*f];let g=0,m=0;for(const w of[-1,1])for(const y of[!0,!1]){let z=0,k=0;for(let M=-5;M<=5;M++){const S=U=>y?p(w*(o/2+U),c*M/13):p(o*M/13,w*(c/2+U)),A=S(-2),C=S(2);A-C>30&&z++,C<90&&A-C>55&&k++}z>=8&&g++,k>=7&&m++}if(g<3||!m)continue;const x=(w,y)=>{const[z,k]=d(w,y);return[t[0]+z-st/2,t[1]+st/2-k]},b=(o-1)/2,v=(c-1)/2;n.push({area:a.length,points:[x(-b,-v),x(b,-v),x(b,v),x(-b,v)],c:f,s:l,l:b,h:v,centre:x(0,0)})}return n}function Uu(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:a,points:s,c:f,s:l,l:o,h:c,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*c<180||!t.buildings.some(m=>m.industrial===!0&&m.points?.length&&Je(m,[u,h],!0)<6400))continue;const d=([m,x])=>[(m-u)*f-(x-h)*l,(m-u)*l+(x-h)*f];if(i.some(m=>m.points?.length&&Kn(m.points.map(d),o*2,c*2))||(t.full?.roads||t.roads).some(m=>{const x=Eo(m)+.5;return m.points.some((b,v)=>v&&Qo(d(m.points[v-1]),d(b),o+x,c+x))}))continue;const p=Rr(s,[],a);if(p<=3)continue;const g={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:p,floors:1};if(n.push(g),i.push(g),n.length===3)break}return n}function Fu(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=st;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:l}=e;i.drawImage(e.texture.image,a-r[0]+st/2,r[1]-s+st/2,f-a,s-l);const o=Pu(i.getImageData(0,0,st,st).data,r);return Uu(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function Ns(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(Wt(e.points))/2}}function Iu(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(Ns),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=Ns(i);if(!(a.area>0))continue;let s=null;for(const f of r){if(i.floors!==f.block.floors||i.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const l=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(l<.65*o))try{const u=ho.intersection([i.points],[f.block.points]).reduce((h,[d,...p])=>h+Math.abs(Wt(d))/2-p.reduce((g,m)=>g+Math.abs(Wt(m))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(s){s=null;break}s=f.block}catch{s=null;break}}s&&t(s)&&n.add(i)}return n}function Wi(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],p=e[(u+1)%4],g=e[(u+3)%4];if(Math.abs((p[0]-h)*(g[0]-h)+(p[1]-d)*(g[1]-d))>f*a[u]*a[(u+3)%4])return null}const l=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,c=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:l,rise:Math.min(o,r*(t>=9?.3:.28),a[l]*c)}}function ko(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[l,o]=e[a];f>r!=o>r&&t<(l-s)*(r-f)/(o-f)+s&&(n=!n)}return n}function Bu(e,t,r,n){const i=(n?.[0]||0)*255,a=(n?.[1]||0)*255;return[e,Math.max(0,Math.min(255,t-i)),Math.max(0,Math.min(255,r-(i-a)))]}function ka(e){if(!e.length)return 0;const t=e.slice().sort((n,i)=>n-i),r=t.length>>1;return t.length%2?t[r]:(t[r-1]+t[r])/2}function Vs(e){if(e.length<5)return e;const t=e.map(i=>i.l).sort((i,a)=>i-a),r=t[Math.floor(t.length*.2)],n=e.filter(i=>i.l>=r);return n.length>=5?n:e}function Ts(e){return new et().setRGB(ka(e.map(t=>t.r))/255,ka(e.map(t=>t.g))/255,ka(e.map(t=>t.b))/255,"srgb")}function Ru(e,t,r,n,i){if(!ko(e,r,n)||t.some(a=>ko(a,r,n)))return 0;if(!(i>0))return 2;for(const[a,s]of[[i,0],[-i,0],[0,i],[0,-i]])if(!ko(e,r+a,n+s)||t.some(f=>ko(f,r+a,n+s)))return 1;return 2}function Du({points:e,holes:t=[]},r,n=[0,0]){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[M,S]of e)i=Math.min(i,M),a=Math.max(a,M),s=Math.min(s,S),f=Math.max(f,S);const l=Math.min(Math.max(a-i,0),Math.max(f-s,0)),o=Math.min(1.2,Math.max(.35,l*.12)),c=[],u=[],h=[];let d=0,p=0,g=0,m=0,x=0,b=0,v=0,w=0,y;for(let M=1;M<8;M++)for(let S=1;S<8;S++){const A=i+(a-i)*M/8,C=s+(f-s)*S/8,U=Ru(e,t,A,C,o);if(!U)continue;d++;const j=M>=3&&M<=5&&S>=3&&S<=5;j&&p++;const D=r(A,C);if(!D)continue;const[F,E,V]=Bu(D[0],D[1],D[2],n),_={r:F,g:E,b:V,l:.2126*F+.7152*E+.0722*V};if(E>F*1.2&&E>V*1.2){j&&g++,m++,x+=F,b+=E,v+=V,w+=F*F+E*E+V*V,h.push(_),ArrayBuffer.isView(D)&&(y??=new Map,y.has(D.buffer)||y.set(D.buffer,new Set),y.get(D.buffer).add(D.byteOffset));continue}(U===2?c:u).push(_)}if(m>=16&&m>=.82*d&&p>=4&&g>=.75*p&&(!y||[...y.values()].some(M=>M.size>=12))){const M=x/m,S=b/m,A=v/m;if(w/m-M*M-S*S-A*A<=432)return Ts(Vs(h))}const z=c.length>=5?c:c.concat(u),k=Vs(z);return k.length<5?null:Ts(k)}function Ws(e){if(!e)return null;try{return Lu(e)}catch{return null}}function Lu({texture:e,west:t,east:r,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(l,o)=>{const c=Math.floor((l-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function Eu(e,t,r=[0,0]){let n;if(t){const i=Ws(t.near),a=Ws(t.far);(i||a)&&(n=(s,f)=>i?.(s,f)??a?.(s,f))}for(const i of e){if(i.far)continue;const a=i.mesh.geometry.attributes.color;for(const s of i.parts){if(!s.roof)continue;const{block:f,end:l,original:o}=s.roof,c=n&&Du(f,n,r),u=c?o.clone().lerp(c,.87):o;for(let h=s.start;h<l;h++)a.setXYZ(h,u.r,u.g,u.b)}a.needsUpdate=!0}}function _u([e,t,r,n],i,a,s){const f=(p,g)=>Math.hypot(g[0]-p[0],g[2]-p[2]),l=(f(e,t)+f(n,r))/2,o=Math.min(8,Math.max(1,Math.round(l/7))),c=Math.max(1,Math.round((f(e,n)+f(t,r))/3)),u=8,h=(p,g,m,x,b)=>[p[0]+m*(g[0]-p[0]),p[1]+x,p[2]+m*(g[2]-p[2]),b,m*o,-3,p[6]],d=[];for(let p=0;p<o;p++){const g=(p+.5)/o,m=h(e,t,g,0,0),x=h(n,r,g,0,c);let b,v;for(let w=0;w<=u;w++){const y=(p+w/u)/o,z=i*(1-(2*w/u-1)**2),k=h(e,t,y,z,0),M=h(n,r,y,z,c);w&&(a(b,k,M,v),d.push([b,m,k],[v,M,x])),b=k,v=M}}s(d)}function Nu(e,t,r,n){const i=[],a=new Set;if(!t?.length)return a;for(const s of e){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const l=Wi(f,Le.greenhouse,s.height,!0);if(!l)continue;const[o,c]=f[l.i],[u,h]=f[(l.i+1)%4],[d,p]=f[(l.i+3)%4],[g,m]=f[(l.i+2)%4],x=(Math.hypot(u-o,h-c)+Math.hypot(g-d,m-p))/2,b=(d-o+g-u)/2,v=(p-c+m-h)/2,w=Math.hypot(b,v);if(x<4||x>10||w<16||w<2.8*x||r?.some(k=>f.some(M=>Je(k,M,!0)===0))||Si(s,s.height,t)!==Le.barn)continue;const[y,z]=f.reduce(([k,M],[S,A])=>[k+S/4,M+A/4],[0,0]);i.push({block:s,cx:y,cy:z,w:x,l:w,dx:b/w,dy:v/w})}for(const s of i){let f,l;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const c=o.cx-s.cx,u=o.cy-s.cy,h=c*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(c*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:l=o)}if(f&&l)for(const o of[f,s,l])a.add(o.block)}return a}function Vu(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),s=e[i],f=s[0]-a[0],l=s[1]-a[1],o=Math.hypot(f,l);if(o<3)continue;const c=-l/o,u=f/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,p=g=>{g<r&&(r=g,n={a,b:s,i,x:h,z:d,nx:c,nz:u,width:o})};p(200-Math.min(o,100));for(const[g,m,x,b,v]of t){if(Math.abs(h-g)>80+Math.abs(x)||Math.abs(d-m)>80+Math.abs(b))continue;const w=Math.min(1,Math.max(0,((h-g)*x+(d-m)*b)*v)),y=g+w*x-h,z=m+w*b-d,k=Math.hypot(y,z),M=(c*y+u*z)/k;k<70&&M>.45&&p(k+14*(1-M)-Math.min(20,o)*.28)}}return n}function Tu(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[s,f]=i[a-1],l=i[a][0]-s,o=i[a][1]-f,c=l*l+o*o;if(c>.01&&r.push([s,f,l,o,1/c]),r.length>=1200)return r}}return r}const Ft=[255,255,255],zo=[32,34,39],Hs=[102,46,145],Wu=[155,203,58],In=[11,66,130],dn=[255,194,23],Hu=[0,109,86],za=[203,39,47],Ou=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Ft,Hs,1.05,[[0,.16,Hs],[.84,.16,Wu]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Ft,1.02,[[0,.1,In],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Ft,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Hu],[.67,.26,za]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,zo,dn,1,[[.89,.11,dn]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,dn,In,1.08,[[0,.15,In],[.85,.15,In]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,za,Ft,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,dn,Ft,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,In,Ft,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,zo,dn,1,[[.86,.14,dn]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Ft,1,[[.88,.12,za]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,zo,dn,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,zo,Ft,1.08,[[.93,.07,dn]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Ft,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Ft,1.12,[[0,.12,dn]],"left"],["bank",/^신한은행/,[18,75,173],Ft,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Ft,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Ft,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Ft,In,1,[[0,.085,In]],"center"]],Os=e=>"rgb("+e.join(",")+")";function Gu(e,t){for(const[r,n,i,a,s,f,l]of Ou){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const c=e.slice(o[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:o[0],branch:c,board:i,letter:a,height:s,stripes:f,layout:l}}}function qu(e,t,r,n){const{title:i,branch:a,board:s,letter:f,stripes:l,layout:o}=t,c=(g,m,x,b,v)=>{e.fillStyle=Os(g),e.fillRect(m,x,b,v)};c(s,0,0,r,n);for(const[g,m,x]of l)c(x,0,n*g,r,n*m);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,p=u?r*.08:a?r*.36:r*.5;h&&c(Ft,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=Os(f),e.fillText(i,p,n*.51,r*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,r*.89,n*.54,r*.245))}function Gs(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Xu({a:e,b:t,nx:r,nz:n,height:i,levels:a,base:s=0,owner:f,shops:l,project:o},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const p of l){const{name:g,kind:m,floor:x=1}=p;if(!Number.isInteger(x)||x<1||x>a||typeof g!="string"||!g.trim())continue;d.has(x)||d.set(x,new Map);let b=1/0;if(o&&p.point?.every(Number.isFinite)){const[v,w]=o(p.point);b=(v-e[0])*n-(w-e[1])*r}d.get(x).set(g,{name:g,kind:m,along:b})}for(const[p,g]of d){const m=p>1,x=.86*u/g.size;let b=0;const v=[...g.values()];o&&v.sort((w,y)=>w.along-y.along||w.name.localeCompare(y.name,"ko"));for(const{name:w,kind:y}of v){const z=m?null:Gu(w,y),k=m?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),M=s+(m?(p-.46)*h:Math.min(h-.19-k/2,.81*h)),S=.07+.86*(b+++.5)/g.size;c.push({profile:z,owner:f,name:w,kind:y,glass:m,nx:r,nz:n,y:M,h:k,w:x*.96,x:e[0]+(t[0]-e[0])*S+r*.065,z:e[1]+(t[1]-e[1])*S+n*.065})}}}function Yu(e,{profile:t,name:r,kind:n,glass:i,w:a,h:s},f,l,o,c){if(e.save(),e.translate(f,l),e.scale(o/a,c/s),t){qu(e,t,a,s),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(e.fillStyle=Gs(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=Gs(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,d,s/2,h)),e.fillText(r,d,s/2,h),e.restore()}const Ao=()=>{};function Ku(e,t){if(!globalThis.document||!t?.length)return Ao;const r=[];for(const v of t)v.shops?.length&&Xu(v,r);if(!r.length)return Ao;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/i),s=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Ao;n.width=i*s,n.height=a*f;const l=n.getContext("2d");if(!l)return Ao;l.textAlign="center",l.textBaseline="middle";const o=[],c=[],u=[];r.forEach((v,w)=>{const{x:y,y:z,z:k,nx:M,nz:S,w:A,h:C}=v,U=w%i*s+3,j=Math.floor(w/i)*f+3;Yu(l,v,U,j,s-6,f-6);for(const[F,E]of[[0,0],[1,0],[1,1],[0,1]]){const V=(F-.5)*A;o.push(y+S*V,z+(E-.5)*C,k-M*V),c.push((U+(e.scale.x<0?1-F:F)*(s-6))/n.width,1-(j+(1-E)*(f-6))/n.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const h=new Et;h.setAttribute("position",new ft(o,3)),h.setAttribute("uv",new ft(c,2)),h.setIndex(u);const d=new ea(n);d.colorSpace=na,d.anisotropy=4;const p=new Ga({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),g=new Rt(h,p);g.name="지도 상호 · 간판과 유리 글자",g.userData.siteBackdrop=g.userData.__noGtao=!0,e.add(g);let m=!1;function x(){if(m)return;let v=0;const w=h.index;for(let y=0;y<r.length;y++)r[y].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(y*6,y*6+6),v),v+=6);w.needsUpdate=!0,h.setDrawRange(0,v),g.visible=v>0}x();function b(){m||(m=!0,e.remove(g),h.dispose(),p.dispose(),d.dispose())}return b.sync=x,b}function $u(e,t,r,n,i,a,s){const f=i-r,l=s-n;let[o,c]=e.at(-1);for(const[u,h]of e){const d=u-o,p=h-c,g=f*p-l*d;if(Math.abs(g)>1e-8){const m=((o-r)*p-(c-n)*d)/g;if(m>0&&m<1&&1.2+m*(a-1.2)<t+.25){const x=((o-r)*l-(c-n)*f)/g;if(x>=0&&x<=1)return!0}}o=u,c=h}return!1}function qs({mesh:e,parts:t},r,n,i,a,s){let f=!1,l=0;for(const h of t){const d=s||!r.some(([p,g])=>h.rings.some(m=>$u(m,h.H,p,g,n,i,a)));d&&l++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=l>0,!l)return!0;const o=e.geometry;if(l===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new Jn(d,1).setUsage(Cr))}const c=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)c.array[u++]=d;return c.needsUpdate=!0,o.setDrawRange(0,u),!0}const Xs=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Zu(e){const t=new Map,r=[];function n(i,a,s){const f=i,l=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),c=a==="raemian2021"?384:128;o.width=l?c:512,o.height=l?512:c;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new ea(o);d.colorSpace=na,d.anisotropy=4;const p=new Ga({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,p),Xs.has(a)&&globalThis.Image){const g=new Image;g.onload=()=>{if(!t.has(f))return;const m=a==="ipark2021"?500/g.naturalWidth:1.14,x=g.naturalWidth*m,b=g.naturalHeight*m;if(u.clearRect(-256,-c/2,512,c),u.drawImage(g,-x/2,-b/2,x,b),l){const v=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>v,p.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},p.needsUpdate=!0}p.userData.mark=a,d.needsUpdate=!0,e?.()},g.src=Xs.get(a),p.addEventListener("dispose",()=>{g.onload=null})}return p}return{add(i,a,s,f,l,o,c,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,c);if(Ko(d)<6)return;const p=h?.mark,g=n(s,p,h?.inverse);if(!g)return;const m=p==="ipark2021"?4:p==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),v=Math.min(d*(2-2*x-.09),m===4?2.3:p?7.6:9.6,(u-b-.55)*2/m);if(v<=0)return;const w=new Rt(new $n(v,v*m),g);w.name="단지 외벽 · "+s,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+o*x-c*.07/d,b+(a.base||0),l+c*x+o*.07/d),w.rotation.y=-Math.atan2(c,o),w.scale.x=-1,r.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:s}of r)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const Ju=900,Co=.72,Ys=12;function Qu(e){const t=e.length,r=e.map(([f,l],o)=>{const[c,u]=e[(o+1)%t],h=Math.hypot(c-f,u-l);return{x:f,z:l,l:h,dx:(c-f)/h,dz:(u-l)/h}});let n=1/0,i=1;const a=[];for(let f=0;f<t;f++){const l=r.at(f-1),o=r[f],c=1+l.dx*o.dx+l.dz*o.dz;if(c<.22)return null;const u=(l.dz+o.dz)/c,h=-(l.dx+o.dx)/c;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const d of r){if(d===l||d===o)continue;const p=o.x-d.x,g=o.z-d.z,m=Math.max(0,Math.min(d.l,p*d.dx+g*d.dz));n=Math.min(n,Math.hypot(p-m*d.dx,g-m*d.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:r,inner:a.map(([f,l],o)=>[r[o].x+s*f,r[o].z+s*l])}:null}function eh(e){const t=e.reduce((s,f)=>s+f.x,0)/e.length,r=e.reduce((s,f)=>s+f.z,0)/e.length;let n=null,i=-1/0;function a(s,f){let l=!1,o=1/0;for(const u of e){const h=s-u.x,d=f-u.z,p=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-p*u.dx,d-p*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(l=!l)}const c=Math.min(o,6)-.06*Math.hypot(s-t,f-r);l&&o>4.16&&c>i+1e-6&&(i=c,n=[s,f])}a(t,r);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function th({ring:e,H:t,U:r,V:n,shell:i,roof:a,quad:s,budget:f}){const l=e.length,o=2*l;if(l>36||o>f)return null;const c=Qu(e);if(!c)return null;const{inner:u,edges:h}=c,d=a.clone().multiplyScalar(.52),p=i.clone().multiplyScalar(1.09),g=([M,S])=>{const A=M-e[0][0],C=S-e[0][1];return[M,t+Co,S,(A*r+C*n)/4,(-A*n+C*r)/4,-1]},m=([M,S],A)=>[M,t+A,S];for(let M=0,S=l-1;M<l;S=M++)s(g(e[S]),g(e[M]),g(u[M]),g(u[S]),p),s(m(u[M],0),m(u[S],0),m(u[S],Co),m(u[M],Co),d);const x={rise:Co,quads:o};if(t<24||f-o<Ys)return x;const b=eh(h);if(!b)return x;const v=(M,S,A,C=!1)=>[b[0]+M*r-S*n,t+A,b[1]+M*n+S*r,M/3,S/3,C?-1:0],w=(M,S,A=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,U])=>v(C*(2.45+S),U*(1.65+S),M,A)),y=w(.035,0),z=w(1.93,0),k=w(2.12,.09);s(...w(.035,.29),d);for(let M=0,S=3;M<4;S=M++)s(y[S],y[M],z[M],z[S],i),s(z[S],z[M],k[M],k[S],d);s(...w(2.12,.09,!0),p);for(const M of[-1.68,1.68])s(v(-1.5,M,.93),v(-.1,M,.93),v(-.1,M,1.52),v(-1.5,M,1.52),d);return x.quads+=Ys,x}const Hi=new Set(["trunk","primary","secondary","tertiary"]),nh=new Set(["minor","residential","unclassified","service"]),oh=new Set(["minor","residential","unclassified"]),ah=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),sh=new Set(["school","university","college","kindergarten","civic","government","public"]),ih=new Set(["school","kindergarten","hospital","civic"]),rh=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,ia=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),mn=e=>!!e&&e!=="no"&&e!=="0",ra=e=>mn(e.bridge)||mn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function lh(e){const t=Hi.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!mn(e.motorroad);return(t||nh.has(e.roadClass))&&!mn(e.ramp)&&!mn(e.motorroad)&&!ra(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Ks(e){return!e?.roadClass||mn(e.ramp)||mn(e.motorroad)||ra(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Hi.has(e.roadClass)&&!oh.has(e.roadClass)?!1:$a(e).centerline}function ch(e){return ah.has(e?.roadClass)&&!mn(e.ramp)&&!mn(e.motorroad)&&!ra(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function fh(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||ra(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(ia))return;const n=r.map(t),[i,a]=n[0],[s,f]=n.at(-1),l=Math.hypot(s-i,f-a);if(!Number.isFinite(l)||l<2||l>74)return;const o=(s-i)/l,c=(f-a)/l;let u=0;for(const[h,d]of n){const p=(h-i)*o+(d-a)*c;if(p<u-.06||Math.abs((h-i)*c-(d-a)*o)>.62)return;u=p}return{x:i,z:a,dx:o,dz:c,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Wa(e,t,r=lh){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(ia))continue;const a=i.points.map(t),s=i.width/2,f=ji(a,s+.45),l=[];let o=0;for(let c=1;c<a.length;c++){const[u,h]=a[c-1],[d,p]=a[c],g=Math.hypot(d-u,p-h);if(!Number.isFinite(g)||g<.01)continue;const m=(d-u)/g,x=(p-h)/g,b={x:u,z:h,dx:m,dz:x,len:g,start:o,r:s,line:i,edges:l,p:f[c-1],q:f[c]};l.push(b),n.push(b),o+=g}}return n}function uh(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,s=e.z-n.z,f=(s*e.dx-a*e.dz)/i;if(f<-.001||f>n.len+.001)continue;const l=(s*n.dx-a*n.dz)/i,o=l*Math.abs(i),c=(e.length-l)*Math.abs(i);if(Math.min(o,c)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(r.some(g=>g.e.line===n.line&&Math.abs(g.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(i>0?o:c)-.12),p=Math.min(h,(i>0?c:o)-.12);p-d<2||r.push({e:n,at:u,s:l,lo:d,hi:p,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function Oi(e,{e:t,at:r,lo:n,hi:i,skew:a},s,f,l){const o=Math.min(e.half,t.r*.88),c=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,d=e.kind===1?0:.245*h,p=[];let g=1/0,m=-1/0;for(let x=0;x<u;x++){const b=n+x*h+d,v=n+(x+1)*h-d,w=r+(b+v)*a*.5,y=e.kind===1?(v-b)*a*.5:0;for(const[z,k]of c){const M=w+z,S=w+k,A=M-Math.abs(y),C=S+Math.abs(y);if(g=Math.min(g,A),m=Math.max(m,C),A<0||C>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=C)break;if(U.start+U.len<=A)continue;if(U.dx*t.dx+U.dz*t.dz<.955||p.length>=l)return;const j=(F,E)=>{const V=Math.min(1,Math.max(0,(F-U.start)/U.len)),_=(U.p?.[0]??U.dz)*(1-V)+(U.q?.[0]??U.dz)*V,Y=(U.p?.[1]??-U.dx)*(1-V)+(U.q?.[1]??-U.dx)*V;return[U.x+U.dx*U.len*V+E*_,.132,U.z+U.dz*U.len*V+E*Y]},D=[j(M+y,v),j(M-y,b),j(S-y,b),j(S+y,v)];if(![0,2].some(F=>D.every(E=>E[F]>(F===0?s:f)/2+.35)||D.every(E=>E[F]<-(F===0?s:f)/2-.35)))return;p.push(D)}}}return p.length?{pieces:p,start:g,end:m}:null}function Aa(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function $s(e,t){if(!Array.isArray(e)||e.length<3||!e.every(ia))return null;let r=0,n=0;for(const i of e){const[a,s]=t(i);r+=a,n+=s}return[r/e.length,n/e.length]}function hh(e,t,r,n,i,a,s,f,l){const o=Wa(e,t,Ks);if(!o.length||s.length>=f)return;const c=Wa(e,t,ch),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,v,w){if(s.length>=f||v<2.4||v>b.total-2.4)return!1;const y=i.get(b.line)||[];if(y.some(([N,G])=>v>N-w&&v<G+w))return!1;const z=b.edges.find(N=>v>=N.start&&v<=N.start+N.len);if(!z||z.r<2.75)return!1;const k=v-z.start,M=z.x+z.dx*k,S=z.z+z.dz*k;if(l.some(N=>{const G=Math.hypot(N[0]-M,N[1]-S),Z=N.length>=4?Math.abs(N[2]*z.dx+N[3]*z.dz)>.7:!0;return G<(Z?10.5:4.8)}))return!1;const A=-z.dz,C=z.dx,U=z.r+1.2,j=M-A*U,D=S-C*U,F=M+A*U,E=S+C*U;if(Qo([j,D],[F,E],r/2+.45,n/2+.45))return!1;for(const N of c){if(N.line===b.line)continue;const G=(N.r+1.05)**2;if(Aa(N,M,S)<G||Aa(N,M-A*(z.r*.7),S-C*(z.r*.7))<G||Aa(N,M+A*(z.r*.7),S+C*(z.r*.7))<G)return!1}const V={x:j,z:D,dx:A,dz:C,length:U*2,kind:2,half:1.65},_=z.r-.42;if(_*2<2)return!1;const Y={e:z,at:v,s:U,lo:-_,hi:_,skew:0},L=Oi(V,Y,r,n,f-s.length);return!L||y.some(([N,G])=>N<L.end+.1&&G>L.start-.1)?!1:(y.push([L.start-.1,L.end+.1]),i.set(b.line,y),l.push([M,S,z.dx,z.dz]),a&&vi(a,V,Y),s.push(...L.pieces),!0)}function p(b,v,w){let y=1/0,z=0;for(const k of b.edges){const M=Math.max(0,Math.min(k.len,(v-k.x)*k.dx+(w-k.z)*k.dz)),S=(k.x+k.dx*M-v)**2+(k.z+k.dz*M-w)**2;S<y&&(y=S,z=k.start+M)}return{dist:Math.sqrt(y),station:z}}const g=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!sh.has(b?.building))continue;const v=$s(b.points,t);v&&g.push(v)}for(const b of e.places||[])ia(b?.point)&&(b.category?ih.has(b.category):rh.test(String(b.name||"").trim()))&&g.push(t(b.point));g.sort((b,v)=>b[0]*b[0]+b[1]*b[1]-v[0]*v[0]-v[1]*v[1]);for(const[b,v]of g){if(s.length>=f)break;let w=null,y=null;for(const z of h){const k=p(z,b,v);k.dist<=48&&(!y||k.dist<y.dist)&&(w=z,y=k)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(d(w,y.station+z,26))break}}const m=[];for(const b of h)for(const v of b.edges)for(const w of c){if(w.line===b.line||!Ks(w.line))continue;const y=v.dx*w.dz-v.dz*w.dx,z=Math.abs(y);if(z<.34)continue;const k=w.x-v.x,M=w.z-v.z,S=(k*w.dz-M*w.dx)/y,A=(k*v.dz-M*v.dx)/y;if(S<-w.r*.85||S>v.len+w.r*.85||A<-v.r*.85||A>w.len+v.r*.85)continue;const C=v.start+Math.max(0,Math.min(v.len,S)),U=v.x+v.dx*Math.max(0,Math.min(v.len,S)),j=v.z+v.dz*Math.max(0,Math.min(v.len,S));if(m.some(L=>L.chain===b&&Math.abs(L.at-C)<22))continue;const D=Math.abs(v.dx*w.dx+v.dz*w.dz),F=(w.r+v.r*D)/z+3.4,E=w.start+A,V=w.edges.at(-1).start+w.edges.at(-1).len-E,_=E>v.r+8&&V>v.r+8&&w.edges.every(L=>L.start+L.len<=E-v.r-8||L.start>=E+v.r+8||w.dx*L.dx+w.dz*L.dz>.995),Y=v.r>=4.25&&w.r>=3.75&&C>F+8&&b.total-C>F+8&&_;m.push({chain:b,at:C,ix:U,iz:j,setback:F,fourWay:Y,d2:U*U+j*j})}m.sort((b,v)=>b.d2-v.d2);for(const b of m){if(s.length>=f)break;const v=[b.at-b.setback,b.at+b.setback].map(y=>{const z=b.chain.edges.find(S=>y>=S.start&&y<=S.start+S.len),k=z?z.x+z.dx*(y-z.start):b.ix,M=z?z.z+z.dz*(y-z.start):b.iz;return{st:y,d2:k*k+M*M}}).sort((y,z)=>y.d2-z.d2);let w=0;for(const{st:y}of v)if(d(b.chain,y,24)&&(w++,!b.fourWay||w>=2))break}const x=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const v=$s(b.points,t);v&&h.some(w=>p(w,v[0],v[1]).dist<=45)&&x.push(v)}if(x.length>=5){const b=new Uint8Array(x.length),v=[];for(let w=0;w<x.length;w++){if(b[w])continue;const y=[x[w]];b[w]=1;for(let z=w+1;z<x.length;z++)!b[z]&&Math.hypot(x[z][0]-x[w][0],x[z][1]-x[w][1])<=38&&(b[z]=1,y.push(x[z]));if(y.length>=5){const z=y.reduce((M,S)=>M+S[0],0)/y.length,k=y.reduce((M,S)=>M+S[1],0)/y.length;v.push([z,k])}}v.sort((w,y)=>w[0]*w[0]+w[1]*w[1]-y[0]*y[0]-y[1]*y[1]);for(const[w,y]of v){if(s.length>=f)break;let z=null,k=null;for(const M of h){const S=p(M,w,y);S.dist<=45&&(!k||S.dist<k.dist)&&(z=M,k=S)}if(z){for(const M of[0,-6,6,-12,12])if(d(z,k.station+M,38))break}}}}function dh(e,t,r,n,i=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],l=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Wa(e,t);if(c.length){let u=18e4;const h=new Map;for(const p of e.crossings){const g=fh(p,t);if(!g)continue;const m=g.x+g.dx*g.length,x=g.z+g.dz*g.length;if(Qo([g.x,g.z],[m,x],r/2+.35,n/2+.35))continue;const b=[g.x.toFixed(3)+","+g.z.toFixed(3),m.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=g.kind||(g.distance=Math.hypot(g.x+m,g.z+x)/2,h.set(b,g))}const d=[...h.values()].sort((p,g)=>p.distance-g.distance||g.kind-p.kind);for(const p of d.slice(0,192)){if((u-=c.length)<0||f.length>=s)break;for(const g of uh(p,c)){const m=g.e.line,x=l.get(m)||[];if((u-=g.e.edges.length*(p.kind===1?2:Math.ceil(g.e.r*2.3)*(p.kind===3?2:1)))<0)break;const b=Oi(p,g,r,n,s-f.length);if(!b||x.some(([w,y])=>w<b.end+.1&&y>b.start-.1))continue;x.push([b.start-.1,b.end+.1]),l.set(m,x);const v=g.at-g.e.start;o.push([g.e.x+g.e.dx*v,g.e.z+g.e.dz*v,g.e.dx,g.e.dz]),a&&vi(a,p,g),f.push(...b.pieces)}}}}hh(e,t,r,n,l,a,f,s,o);for(const[c,u]of l)i.set(c,[...i.get(c)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const ph=new et(5398890),mh=new et(12502728),Ca=new et(3752776),jo=.12,Hn=.24,Po=.31;function gh(e,t,r,n,i,a=ph){const s=[];for(const[h,d]of e){const p=s.at(-1);if(!p){s.push({x:h,z:d,along:0});continue}const g=h-p.x,m=d-p.z,x=Math.hypot(g,m);x<.01||(p.n=[m/x,-g/x],s.push({x:h,z:d,along:p.along+x}))}if(s.length<2)return;const f=s.at(-1).along,l=Math.min(1.5,f/3),o=[],c=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],p=s[h-1]?.n||d.n,g=d.n||p,m=p[0]*g[0]+p[1]*g[1];d.nx=m<-.5?g[0]:(p[0]+g[0])/(1+m),d.nz=m<-.5?g[1]:(p[1]+g[1])/(1+m),o.push([d.x-d.nx*t,d.z-d.nz*t]),c.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:o.concat(c.reverse()),H:Hn});for(let h=1;h<s.length;h++){const d=s[h-1],p=s[h],g=p.along-d.along,m=(b,v,w,y=0,z=0)=>{const k=(b-d.along)/g,M=Math.max(0,Math.min(1,b/l,(f-b)/l));return[d.x+(p.x-d.x)*k+v*(d.nx+(p.nx-d.nx)*k),w===0?0:jo+(w-jo)*M,d.z+(p.z-d.z)*k+v*(d.nz+(p.nz-d.nz)*k),v,b,y,z]},x=b=>n(m(b,-u,jo),m(b,u,jo),m(b,u,0),m(b,-u,0),Ca);h===1&&x(0),h===s.length-1&&x(f);for(const[b,v,w]of Ci(r,d.along,g)){let y=d.along+b*g;const z=d.along+v*g;for(const k of[l,f-l,z])if(!(k<=y||k>z)){n(m(y,t,Hn,t,w),m(y,-t,Hn,t,w),m(k,-t,Hn,t,w),m(k,t,Hn,t,w),a);for(const M of[-1,1]){const S=(A,C,U,j,D)=>n(m(y,A*M,C),m(k,A*M,C),m(k,U*M,j),m(y,U*M,j),D);S(t,Hn,t+.12,Po,Ca),S(t+.12,Po,u,Po,mh),S(u,Po,u,0,Ca)}y=k}}}}const xh=`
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
`;function vh(){const e=new Rn({side:kn}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+xh)},e}function Zs(e,t,r){if(!e.length)return null;const n=[],i=[];let a=0,s=0;function f(h,d,p){for(const g of[h,d,p])n.push(g[0],g[1],g[2]),i.push(g[3],g[4],g[5],g[6])}function l(h,d,p,g){f(h,d,p),f(p,g,h)}const o=t([0,0]);for(const{a:h,b:d,width:p,kind:g,height:m,agri:x,stone:b,residential:v,dropA:w,dropB:y,side:z,normalA:k,normalB:M,bands:S,backLimit:A}of e){let pe=function(J,ge,H,he,$,Fe){const Ae=Ee=>[[-H,he],[-H,$],[H,$],[H,he]].map(([Ve,Te])=>{const Ue=ne(Ee,Ve,Te);return Ue[6]=Fe,Ue}),De=Ae(J),Pe=Ae(ge);for(let Ee=0;Ee<4;Ee++){const Ve=(Ee+1)%4;l(De[Ee],De[Ve],Pe[Ve],Pe[Ee])}l(...De),l(...Pe.reverse())},me=function(J){Y?Y!==2&&l(...J):(l(J[0],J[1],J[3],J[6]),f(J[1],J[2],J[3]),l(J[3],J[4],J[5],J[6]))};const[C,U]=t(h),[j,D]=t(d),F=Math.hypot(j-C,D-U),E=(j-C)/F,V=(D-U)/F,_=p*.5,Y=g==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[g],L=Y===2?x?-(m??1.5):m??1.31:_,N=J=>{if(!J)return[-V,E];const ge=t(J);return[ge[0]-o[0],ge[1]-o[1]]},G=N(k),Z=N(M),ne=(J,ge,H)=>{const he=J/F,$=G[0]*(1-he)+Z[0]*he,Fe=G[1]*(1-he)+Z[1]*he;return[C+E*J+$*ge,H,U+V*J+Fe*ge,J,Y?H:ge*z,L,Y]};if(Y?s+=F:a+=F,g==="guardrail"){const J=Math.max(1,Math.ceil(F/5));for(let ge=0;ge<J;ge++)pe(F*ge/J,F*(ge+1)/J,.065,.45,.77,7);for(let ge=.2;ge<F;ge+=2.5)pe(Math.max(0,ge-.065),Math.min(F,ge+.065),.055,-.35,.83,7);continue}if(g==="retaining"){const J=m??2,ge=r?Math.min(1.65,Math.max(1.05,J*.45)):J,H=r?-1.25:-.45,he=Math.max(1,Math.ceil(F/4));for(let $=0;$<he;$++){const Fe=F*$/he,Ae=F*($+1)/he;if(b){pe(Fe,Ae,.24,H,ge,10);continue}pe(Fe,Ae,.15,H,ge,8),pe(Fe,Ae,.175,ge,ge+.08,9)}continue}if(g==="block"){const J=m??1.18;if(pe(0,F,.105,0,J,4),pe(0,F,.125,J,J+.06,6),J>=1.3&&F>=2.4){const ge=Math.max(1,Math.round(F/3.2));for(let H=0;H<=ge;H++){const he=.18+(F-.36)*H/ge;pe(he-.16,he+.16,.16,0,J+.12,5),pe(he-.19,he+.19,.19,J+.12,J+.18,6)}}continue}if(v){const J=g==="hedge",ge=m!=null?m-.085:J?1.1:g==="wall"?1.44:1.03;if(pe(0,F,J?.23:.135,0,ge,4),pe(0,F,J?.27:.175,ge,ge+.085,6),m==null&&F>=.5){const H=Math.max(1,Math.round((F-.5)/4.2));for(let he=0;he<=H;he++){const $=.25+(F-.5)*he/H;if(he&&F<1.05)break;pe($-.206,$+.206,.206,0,ge+.24,5),pe($-.245,$+.245,.245,ge+.24,ge+.34,6)}}if(!J)continue}const Me=S?.length?_l(S,F):null,we=J=>{const ge=g==="hedge",H=g==="fence",he=Math.min(1,w?J:1,y?F-J:1);if(!Y){const Pe=Me?.depth(J)??0,Ee=A??_,Ve=Math.min(he,1-Pe),Te=.126+.144*Ve,Ue=[ne(J,(-_-.15)*z,.06),ne(J,(-_-.15)*z,Te-.022),ne(J,(-_-.127)*z,Te),ne(J,(-_-.025)*z,Te),ne(J,-_*z,.126+.124*Ve),ne(J,Ee*z,.126+.124*he),ne(J,Ee*z,.06)];if(Pe)for(const Ke of Ue)Ke[6]=-Pe;return Ue}const $=ge?(v?1.49:.94)+.055*Math.sin((C+U+J)*1.7):m??1.31,Fe=ge?(v?.22:_)*(.81+.07*Math.sin(C+3*J+U)):_;if(H)return[ne(J,0,0),ne(J,0,$)];const Ae=v?1.185:0,De=v?.2:_;return[ne(J,-De,Ae),ne(J,-Fe,$),ne(J,Fe,$),ne(J,De,Ae)]},ue=[0];if(g==="hedge")for(let J=1.6;J<F-.25;J+=1.6)ue.push(J);if(!Y){const J=Math.min(1,F/2);w&&ue.push(J),y&&F-J>ue.at(-1)&&ue.push(F-J)}if(Me){ue.push(...Me.rows),ue.sort((J,ge)=>J-ge);for(let J=ue.length-1;J>0;J--)ue[J]-ue[J-1]<.001&&ue.splice(J,1)}ue.push(F);let ke=we(0);k||me(ke);for(const J of ue.slice(1)){const ge=we(J);for(let H=1;H<ge.length;H++)l(ke[H-1],ke[H],ge[H],ge[H-1]);ke=ge}M||me(ke)}const c=new Et;c.setAttribute("position",new ft(n,3)),c.setAttribute("edge",new ft(i,4)),r?Zo(c,r):c.computeVertexNormals();const u=new Rt(c,vh());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function bh(e,t,r,n,i,a){const s=e.flat(),f=new Map,l=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(d))return f.get(d);const p=s[u].map((x,b)=>(x+s[h][b])/2);let g=1/0;for(const x of e)g=Math.min(g,Pa(x,p,!0).min);const m=[...p,Math.sqrt(g)];return f.set(d,m),m}function c(u,h,d){for(const[p,g,m]of[u,h,d])n.push(p,r,g),i.push(.105,.109,.102),a.push(m)}for(const[u,h,d]of t){if(s.length>192){c([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const p=o(u,d),g=o(d,h),m=o(h,u);c(l(u),p,m),c(p,l(d),g),c(m,g,l(h)),c(p,g,m)}}function yh(e,t){e.geometry.setAttribute("bankDistance",new ft(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const yn=.06,Js={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},wh={beach:yn+.001,estate:yn-.02,field:yn-.002,grass:yn,park:yn+.002,wood:yn+.004,water:yn+.006};function Jo([e,t],r){let n=!1;for(let i=0,a=r.length-1;i<r.length;a=i++){const[s,f]=r[a],[l,o]=r[i];f>t!=o>t&&e<s+(l-s)*(t-f)/(o-f)&&(n=!n)}return n}function Xn([e,t],r,n,i=!0){for(let a=i?0:1,s=i?r.length-1:0;a<r.length;s=a++){const[f,l]=r[s],o=r[a][0]-f,c=r[a][1]-l,u=Math.max(0,Math.min(1,((e-f)*o+(t-l)*c)/(o*o+c*c||1)));if((e-f-o*u)**2+(t-l-c*u)**2<n*n)return!0}return!1}function Uo(e,{points:t,holes:r},n){return Xn(e,t,n)||Jo(e,t)&&!r?.some(i=>i?.length>=3&&Jo(e,i)&&!Xn(e,i,n))}function Fo(e,t,r,n,i,a){if(!r.length)return;const s=new Et;s.setAttribute("position",new ft(r,3)),s.setAttribute("color",new ft(n,3)),s.computeVertexNormals();const f=new ta({vertexColors:!0,roughness:i,side:kn}),l=new Rt(s,f);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Mh(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>Jt(i,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return ho.union(...r.map(i=>i.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Gi([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Sh(e,t){const[r,n,i,a]=Gi(e.rings),s=t.filter(({box:[f,l,o,c]})=>f<i&&l<a&&o>r&&c>n);if(!s.length)return[e];try{return ho.difference(e.rings,...s.map(f=>f.rings)).map(([f,...l])=>Jt({points:f,holes:l},o=>o,8192)).filter(Boolean)}catch{return[e]}}function kh(e,t,r,n){const{rings:i}=e;if(!Kn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=r/2+.4,s=n/2+.4;try{return ho.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([l,...o])=>Jt({points:l,holes:o},c=>c,2048)).filter(Boolean)}catch{return[]}}const Mn=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*zh(e,t,r=!1){const n=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=r&&e.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),l=Math.max(...i),o=[];for(let c=Math.floor(Math.min(...n)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=l;u+=a){const h=Math.round(c*487+u),d=[c+Mn(h)*2*s-s,u+Mn(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((c,u)=>Mn(c.seed+31)-Mn(u.seed+31));else if(e.kind==="estate"){for(const c of o)c.rank=Math.sqrt(c.d)+Mn(c.seed+15)*83;yield*o.sort((c,u)=>c.rank-u.rank)}else yield*o.sort((c,u)=>c.d-u.d)}function Ah({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:a,shore:s,level:f,continuous:l=!1}){const o=new Zn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(H=>H?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return o;const u=H=>gn(H,r,n),h=[],d=[],p=[],g=[],m=[],x=[],b=[],v=[],w=[],y=[],z=[],k=[],M=[],S=[],A=r*Math.PI/180,C=Math.cos(A),U=Math.sin(A),j=[],D=(e.full?.land||e.land||[]).filter(H=>H.kind==="water"&&H.points?.length),F=Mh(e.land||[]).sort((H,he)=>Je(H,n,!0)-Je(he,n,!0)),E=(e.estates||[]).filter(H=>H.points.length<=512).sort((H,he)=>Je(H,n,!0)-Je(he,n,!0)).slice(0,20).map(H=>({...H,kind:"estate"})),V=(e.land||[]).filter(H=>H.kind==="field"&&H.points?.length).map(H=>Jt(H,u,2048)).filter(Boolean).map(({rings:H})=>({rings:H,box:Gi(H)}));for(const H of[...F,...(e.land||[]).filter(he=>he.kind!=="park"),...E]){if(s&&H.kind==="beach"||!Object.hasOwn(Js,H.kind)||!H.points?.length)continue;const he=Jt(H,u,2048);if(!he)continue;const $=H.kind==="water"&&H.ocean===!0;let Fe=kh(he,$?"ocean":H.kind,i,a);if($&&b.push(H),l&&H.kind==="wood"&&e.coverGrid?.some(Ve=>H.points.every(([Te,Ue])=>Te>=Ve.west-.01&&Te<=Ve.east+.01&&Ue>=Ve.south-.01&&Ue<=Ve.north+.01))){Fe.length&&j.push(H);continue}if(H.kind==="wood"&&V.length&&(Fe=Fe.flatMap(Ve=>Sh(Ve,V))),!Fe.length)continue;const Ae=H.kind==="water",De=new et(H.jimok==="답"?9672540:H.jimok==="과"?9279574:Js[H.kind]),Pe=wh[H.kind]+(H.kind==="field"&&H.jimok?.003:0),Ee=H.kind==="field"?H.rowNormal??fi(H.points):null;for(const{rings:Ve,faces:Te}of Fe){if(Ae&&H.channel){bh(Ve,Te,Pe,k,M,S);continue}const Ue=Ve.flat();for(const[Ke,ot,Ne]of Te)for(const q of[Ke,Ne,ot]){const[ie,ye]=Ue[q];if($){m.push(ie,Pe,ye),x.push(n[0]-C*ie-U*ye,n[1]+U*ie-C*ye);continue}if(H.kind==="beach"){p.push(ie,Pe,ye),g.push(De.r,De.g,De.b);continue}if(!Ae){const se=n[0]-C*ie-U*ye,re=n[1]+U*ie-C*ye;d.push(se,re,H.kind==="estate"?-1:Ee?H.jimok==="답"?3:H.jimok==="과"?4:2:H.kind==="wood"?1:0),h.push(Ee?se*Ee[0]+re*Ee[1]:0)}(Ae?y:v).push(ie,Pe,ye),(Ae?z:w).push(De.r,De.g,De.b)}}(H.kind==="wood"||H.kind==="park"||H.kind==="estate")&&j.push(H)}for(const H of c)j.push(H);const _=()=>{Fo(o,"지도 녹지",v,w,.96);const H=o.getObjectByName("지도 녹지");return H&&H.geometry.setAttribute("cover",new ft(d,3)),H&&H.geometry.setAttribute("rowPhase",new ft(h,1)),Li(o,H)};if(Fo(o,"지도 수면",y,z,.34),Fo(o,"지도 수로",k,M,.56),k.length&&yh(o.children.at(-1),S),p.length){Fo(o,"지도 해변",p,g,1);const H=o.children.at(-1).material;H.onBeforeCompile=he=>{he.vertexShader=`varying vec2 sandPoint;
`+he.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),he.fragmentShader=`varying vec2 sandPoint;
`+he.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const H=new Et;H.setAttribute("position",new ft(m,3)),H.setAttribute("uv",new ft(x,2));const he=new Rt(H,Dr(o,b,s));he.name="지도 바다 · 해안선",he.userData.siteBackdrop=he.userData.__noGtao=!0,o.add(he)}if(!j.length)return _(),o;const Y=new Set,L=Ea(),N=Ea(),G=e.full||e,Z=t.map(H=>({points:[H.a,H.b],radius:H.width/2})),ne=(e.buildings||[]).filter(H=>H.residential&&H.sign&&H.height>=18),pe=[...G.buildings||[],...e.extra||[]],Me=(G.land||[]).filter(H=>H.points?.length),we=[...new Set([...Me,...e.land||[]])].filter(H=>H.kind==="field"&&H.points?.length);let ue=0;const ke=!!(l||c.length),me=ke?220:96;let J=j.filter(H=>H.kind==="wood").length;for(const H of j){const he=H.kind==="estate",$=H.kind==="park",Fe=$?48:he?96:me;let Ae=Fe;if(H.kind==="wood"&&(Ae=Y.size+Math.ceil((Fe-Y.size)/Math.max(1,J)),J--),!(Y.size>=Ae))for(const{p:De,seed:Pe}of zh(H,n,ke)){if(Y.size>=Ae)break;const Ee=$?1.68+Mn(Pe+2)*1.2:he?1.72+Mn(Pe+2)*1.28:1.8+Mn(Pe+2)*1.55;if(he){if(ue>=48)break;if(!ne.some(Ue=>{const Ke=Je(Ue,De,!0);return Ke>16&&Ke<361})||Me.some(Ue=>Uo(De,Ue,Ee)))continue}if(Y.has(Pe)||!Jo(De,H.points)||Xn(De,H.points,Ee)||H.holes?.some(Ue=>Jo(De,Ue)||Xn(De,Ue,Ee))||we.some(Ue=>Uo(De,Ue,Ee))||D.some(Ue=>Uo(De,Ue,Ee))||pe.some(Ue=>Uo(De,Ue,Ee))||Z.some(Ue=>Xn(De,Ue.points,Ue.radius+(he?Ee:.4),!1))||G.roads?.some(Ue=>Xn(De,Ue.points,Ee+(Ue.width||5)/2+.5,!1)))continue;const[Ve,Te]=u(De);if(!(Math.abs(Ve)<i/2+Ee+1&&Math.abs(Te)<a/2+Ee+1)){if(Y.add(Pe),he){ue++;const[Ue,Ke]=De,ot=(Ne,q)=>{const ie=Ue+q*Ee*Math.cos(Ne),ye=Ke+q*Ee*Math.sin(Ne),[se,re]=u([ie,ye]);v.push(se,yn-.008,re),w.push(.14,.21,.075),d.push(ie,ye,-2-q),h.push(0)};for(let Ne=0;Ne<10;Ne++)ot(0,0),ot((Ne+1)*Math.PI/5,1),ot(Ne*Math.PI/5,1)}bc($||l&&!he?L:N,Ve,Te,Ee,Pe,r*Math.PI/180,H.kind==="wood",f?.(Ve,Te)??0)}}}const ge=_();return _a(o,"공원 조경 · 위치 추정",L,ge),_a(o,"수림 표현 · 위치 추정",N,ge),o}const Ch=.076;function jh(e){let t=0,r=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const s=e[i][0]-e[a][0],f=e[i][1]-e[a][1],l=Math.hypot(s,f);if(l>t){t=l;const o=s<0||s===0&&f<0?-1:1;r=s*o/l,n=f*o/l}}return[r,n]}function Ha(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,s),i=Math.max(i,s);return[t,r,n,i]}function Ph(e,t,r,n,i){const{rings:a}=e,[s,f,l,o]=Ha(a[0]),c=[];if(t>0&&r>0&&Kn(a[0],t,r,a.slice(1))){const u=t/2+.4,h=r/2+.4;c.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=l||u.t<=f||u.b>=o||c.push(u.rings);for(const u of i)u.r<=s||u.l>=l||u.t<=f||u.b>=o||c.push(u.rings);if(!c.length)return[e];try{return ho.difference(a,...c).map(([h,...d])=>Jt({points:h,holes:d},p=>p,2048)).filter(Boolean)}catch{return[e]}}const Uh=`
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
`;function Fh(){const e={value:0},t={value:0},r={value:0},n=new ta({color:4671820,roughness:.95,side:kn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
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
      ${Uh}
    `)},n}function Ih({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],f=[];for(const x of s){if(!x?.points?.length||x.size)continue;const b=Jt(x,t,512);if(!b)continue;const[v,w,y,z]=Ha(b.rings[0]);f.push({rings:b.rings,l:v-.2,b:w-.2,r:y+.2,t:z+.2})}const l=[],o=[],c=[];let u=0,h=0;const d=new Set;for(const x of a.slice(0,64)){const b=Jt(x,t,2048);if(!b)continue;const v=b.rings[0],w=Math.abs(Wt(v))/2;if(w<28)continue;const[y,z,k,M]=Ha(v),S=[Math.round((y+k)*2),Math.round((z+M)*2),Math.round(w/4)].join(":");if(d.has(S))continue;d.add(S);let[A,C]=jh(v),U=-C,j=A,D=1/0,F=-1/0,E=1/0,V=-1/0;for(const[ue,ke]of v){const me=ue*A+ke*C,J=ue*U+ke*j;D=Math.min(D,me),F=Math.max(F,me),E=Math.min(E,J),V=Math.max(V,J)}if(V-E>F-D){[A,C,U,j]=[U,j,-A,-C],D=1/0,F=-1/0,E=1/0,V=-1/0;for(const[ue,ke]of v){const me=ue*A+ke*C,J=ue*U+ke*j;D=Math.min(D,me),F=Math.max(F,me),E=Math.min(E,J),V=Math.max(V,J)}}const _=F-D,Y=V-E,L=(D+F)*.5,N=(E+V)*.5,G=Math.max(0,_*.5-1.05),Z=Math.max(0,Y*.5-1.05),ne=Y>=13.5&&_>=5.5?2:Y>=6.2&&_>=5?1:0,pe=ne===2?Z:ne===1?-Z:0,we=Ph(b,r,n,f,c).filter(ue=>Math.abs(Wt(ue.rings[0]))/2>=18);if(we.length){c.push({rings:b.rings,l:y,b:z,r:k,t:M}),u++;for(const ue of we)h+=Math.abs(Wt(ue.rings[0]))/2;for(const ue of we){const ke=ue.rings.flat();for(const[me,J,ge]of ue.faces)for(const H of[me,ge,J]){const[he,$]=ke[H],Fe=he*A+$*C-L,Ae=he*U+$*j-N;l.push(he,Ch,$),o.push(Fe,Ae,G,pe)}}}}if(!l.length)return null;const p=new Et;p.setAttribute("position",new ft(l,3)),p.setAttribute("parking",new ft(o,4)),i?Zo(p,i):p.computeVertexNormals();const g=Fh(),m=new Rt(p,g);return m.name="지도 주차장",Object.assign(m.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),m.receiveShadow=!0,m}function Bh({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:f}){const l=yf({terrain:a,data:e,bearing:t,offset:r,w:n,d:i,connected:s}),o=new Zn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),h=Math.sin(c),d=O=>gn(O,t,r),p=Qc(),g=[],m=Zu(f);let x=!1,b=!1;const v=[];function w(){if(m.show(x),b)for(const O of v)O.visible=!1}const y=l?.connected?Lr(e,a):null,{visual:z,junctions:k}=La(e),M=new Map,S=dh(z,d,n,i,k,M),A=[],C=Ai(z,d,n,i,r,M,a,A),U=Ah({data:z,edges:C,bearing:t,offset:r,w:n,d:i,shore:y,level:l,continuous:!!l?.connected});if(o.add(U),l)for(const O of U.children)(O.name==="지도 녹지"||O.name==="지도 해변"||O.name==="지도 수로")&&Zo(O.geometry,l);const j=Ih({data:z,project:d,w:n,d:i,level:l});j&&o.add(j);const D=new Map,F=[],E=new Map;function V(O){return D.has(O)||D.set(O,{pos:[],rgb:[],attr:[]}),D.get(O)}function _(O,te,le,B,I){for(const K of[te,le,B])O.pos.push(K[0],K[1],K[2]),O.attr.push(K[3]||0,K[4]||0,K[5]||0,K[6]||0);for(let K=0;K<3;K++)O.rgb.push(I.r,I.g,I.b)}function Y(O,te,le,B,I,K){_(O,te,le,B,K),_(O,B,I,te,K)}let L=Ju,N=0,G=0,Z=0,ne=0,pe=0;const Me=e.extra?[...e.buildings,...e.extra]:e.buildings,we=Iu(Me,O=>{const te=Jt(O,d);if(!te)return!1;const{rings:le}=te;return!Kn(le[0],n,i,le.slice(1))||!O.size&&as(le,n,i)}),ue=aa(e),ke=(e.land||[]).filter(O=>O.kind==="field"&&O.points?.length&&["전","답","과"].includes(O.jimok)),me=Pr(Me,e.shops),J=Nu(Me,ke,e.industrialZones,me),ge=Tu(e.roads||[],d),H=[],he=l?.connected?e.distantBuildings:null;let $=0;function Fe(O,te){for(let le=0;le<O.length+(te?.length||0);le++){const B=le>=O.length,I=B?te[le-O.length]:O[le];if(!B&&we.has(I))continue;const K=Jt(I,d);if(!K)continue;const{rings:X,faces:oe}=K;if(Kn(X[0],n,i,X.slice(1))){if(I.roofEvidence)continue;if(B||I.size||!as(X,n,i)){!B&&!I.size&&Z++;continue}}const ae=X[0].reduce(([qe,Qe],[at,lt])=>[qe+at,Qe+lt],[0,0]),be=me.get(I),ve=be?.length&&!I.residential&&!I.industrial,Se=I.estimated&&!I.explicitHeight&&!I.registryHeight&&I.floors&&I.height===I.floors*3,ze=!I.building&&I.landmark?.category==="school"&&!I.residential&&I.industrial!==!0&&(!I.useGroup||["school","unknown"].includes(I.useGroup)),Be=I.building==="house"?2.8:I.building==="greenhouse"?3.1:I.building==="barn"?3.8:I.building==="religious"?4.2:ze||I.building==="school"?3.6:ve||I.building==="retail"?3.5:3;let fe=I.industrial&&I.floors===1&&I.estimated&&!I.registryHeight&&!I.explicitHeight?Math.max(6,I.height):Se?Be*I.floors:Math.min(B?650:400,Math.max(2,Number(I.height)||7));const xe=V(I.roofEvidence?"aerial-halls":B?"skyline":Math.round(Math.atan2(ae[0],ae[1])*12/Math.PI));let He=l?l(ae[0]/X[0].length,ae[1]/X[0].length):0;const Oe=X[0],ut=Oe.reduce((qe,Qe,at)=>{const lt=Oe[(at+1)%Oe.length];return Math.max(qe,Math.hypot(Qe[0]-lt[0],Qe[1]-lt[1]))},0),it=Math.abs(Wt(X[0]))/2,rt=!!(e?.industrialZones?.length&&I.points?.length&&e.industrialZones.some(qe=>Je(qe,I.points[0],!0)===0)),P=!B&&l?.connected&&zu(I,it,ut,rt||ue==="industrial",ve);P&&(fe=P);const R={mesh:{visible:!0},start:xe.pos.length/3,rings:X,H:fe+He,base:He};(xe.parts??=[]).push(R),!B&&!I.roofEvidence&&E.set(I,R);const{kind:T,seed:Q,pitch:ee,levels:ce,ux:de,uy:Ce,shell:je,roof:Ie,accent:_e,design:Ze,hall:$e}=$c(I.points,fe,I);R.use=ve?Le.shop:Hl(I,fe,{kind:T,levels:ce,hall:$e,district:ue,area:it,span:ut,inIndustrialZone:rt,crops:B?null:ke}),ze&&(R.use===Le.factory||R.use===Le.warehouse)&&(R.use=Le.school);const Ge=R.use===Le.barn&&J.has(I);Ge&&(R.use=Le.greenhouse);const Xe=!!Ze||!!I.levels||!!I.sign&&I.residential===!0&&fe>=18,nt=R.use===Le.house&&Wl(I);R.brickHouse=nt;const{shell:mt,roof:Ct}=Yc(R.use,Q,je,Ie,Xe,nt);if(R.use===Le.other&&I.official&&I.useGroup==="office"&&!Xe&&(R.wallPaint=12),l?.connected&&!B&&!I.size&&!I.roofEvidence&&(R.use===Le.factory||R.use===Le.warehouse||ze&&R.use===Le.school)){!ze&&(rt||ue==="industrial")&&(fe=Cu(I,fe,it));const qe=I.estimated&&!I.explicitHeight&&!I.registryHeight&&(I.floors===1||I.floors===2)&&fe>=4&&!I.holes?.length;He=Au(l,X,He,fe,qe),R.hallPlinth=!0,R.base=He,R.H=He+fe}const Pt=B?null:Vu(X[0],ge);be&&Pt&&!I.industrial&&!I.residential&&H.push({...Pt,project:d,base:He,height:fe-.23,levels:ce,shops:be,owner:R});const ht=new et(mt),Ye=new et(Ct),dt=ht.clone().multiplyScalar(.68),gt=X.flat(),It=T===4||R.use===Le.factory||R.use===Le.warehouse||R.use===Le.barn,jt=-de*u+Ce*h,vt=-de*h-Ce*u,Ut=qe=>{const[Qe,at]=gt[qe],lt=Qe-gt[0][0],Bt=at-gt[0][1];return[Qe,fe,at,(lt*jt+Bt*vt)/(It?.72:3.6),(-lt*vt+Bt*jt)/5,It?-2:-1,Q]},xn=I.estimated!==!1,sn=[Le.house,Le.factory,Le.warehouse,Le.religious,Le.greenhouse,Le.barn].includes(R.use),zn=I.roofFallback===!0,An=!!(I.registryHeight||I.explicitHeight);let pt=(Ge||I.roof!=="flat"||zn)&&(Ge||I.industrial||I.building||zn&&sn||l?.connected&&($e>0||sn))&&!B&&!I.size&&xn&&X.length===1&&(ce<=2||R.use===Le.religious&&ce<=3)&&Wi(gt,R.use,fe,Ge);if(pt&&An&&(Ge||R.use===Le.greenhouse)&&(pt=null),pt&&An){const qe=Math.min(pt.rise,Math.max(0,fe-2));qe<.15?pt=null:(pt={...pt,rise:qe},fe-=qe)}const rn=!!(pt&&An),Cn=pt&&R.use===Le.greenhouse&&ce===1&&(Ge||!I.roof);if(Cn){if(l){const Qe=(at,lt)=>-l(at,lt);Qe.connected=l.connected;for(let at=0;at<gt.length;at++)He=Math.max(He,-$o(Qe,...gt.at(at-1),...gt[at]));R.base=He,R.H=He+fe}const qe=[0,1,2,3].map(Qe=>Ut((Qe+pt.i)%4));_u(qe,pt.rise,(...Qe)=>Y(xe,...Qe,Ye),Qe=>{R.H+=pt.rise,rn&&(R.H=He+fe+pt.rise),R.roof={block:I,end:xe.pos.length/3,original:Ye};for(const at of Qe)_(xe,...at.map(lt=>lt.slice(0,3)),ht)})}else if(pt){const[qe,Qe,at,lt]=[0,1,2,3].map(wt=>Ut((wt+pt.i)%4)),Bt=(wt,vn)=>wt.map((_n,Ht)=>Ht===1?fe+pt.rise:(_n+vn[Ht])/2),St=Bt(qe,Qe),kt=Bt(at,lt);Y(xe,qe,St,kt,lt,Ye),Y(xe,St,Qe,at,kt,Ye),R.H+=pt.rise,rn&&(R.H=He+fe+pt.rise),R.roof={block:I,end:xe.pos.length/3,original:Ye};const tt=wt=>wt.slice(0,3);_(xe,tt(qe),tt(Qe),tt(St),ht),_(xe,tt(at),tt(lt),tt(kt),ht)}else{!B&&!I.size&&!I.roofEvidence&&(R.use===Le.factory||R.use===Le.warehouse)&&l?.limitRoof?.(X,He+fe);for(const[qe,Qe,at]of oe)_(xe,Ut(qe),Ut(at),Ut(Qe),Ye);!B&&!I.size&&(R.roof={block:I,end:xe.pos.length/3,original:Ye})}const jn=!B&&I.residential&&fe>=18&&X.length===1&&L>0&&th({ring:X[0],H:fe,U:jt,V:vt,shell:ht,roof:Ye,quad:(...qe)=>Y(xe,...qe),budget:L});if(jn&&(L-=jn.quads),!B)for(const qe of X)g.push({pts:qe,H:fe,owner:R});const la=!B&&I.sign?Bc(X[0],jt,vt):null;for(const qe of X)for(let Qe=0,at=qe.length-1;Qe<qe.length;at=Qe++){const[lt,Bt]=qe[at],[St,kt]=[qe[Qe][0]-lt,qe[Qe][1]-Bt],tt=Math.hypot(St,kt);if(tt<1e-6)continue;const wt=qe===X[0]&&Qe===Pt?.i,vn=R.use===Le.factory||R.use===Le.warehouse||R.use===Le.barn,_n=ge.length||!$e?wt:qe===X[0]&&St*jt+kt*vt<-.8*$e,Ht=(I.industrial===!0||["factory","warehouse","barn"].includes(I.building)||(rt||ue==="industrial")&&!I.residential&&tt>=9)&&!I.holes?.length,ln=(fe-.23)/Math.max(1,ce),Ot=vn&&_n&&!B&&tt>=6&&fe>=3&&(ce===1&&$e>0||Ht&&ce<=2&&ln>=2.7),Qt=vn?4.6:R.use===Le.greenhouse?3.2:R.use===Le.shop?3.3:R.use===Le.religious?3.8:3.55,Pn=B?Math.max(1,Math.round(tt/ee)):Ot?Math.max(tt>=6?3:1,2*Math.floor(tt/Qt/2)+1):R.use===Le.house?wt?Math.min(4,Math.max(1,Math.round(tt/4.2))):Math.max(1,Math.min(2,Math.floor(tt/6.5))):Math.max(1,Math.round(tt/(wt?Qt:Qt*1.4))),Un=Ot?6+Math.min(.86,4.2/ln):T+.1+.8*((Q+(Qe+1)*.61803398875)%1),Fn=(Dt,Gt,Nn)=>[lt+Dt*St,Gt,Bt+Dt*kt,Dt*Pn-(Ot||wt&&R.use===Le.shop?Math.floor(Pn/2):0),Gt*ce/(B?fe:fe-.23),Nn,Q],cn=(Dt,Gt,Nn,Qn)=>Y(xe,Fn(0,Dt,Qn),Fn(1,Dt,Qn),Fn(1,Gt,Qn),Fn(0,Gt,Qn),Nn);if(!B&&(I.levels||I.sign&&fe>=18)&&qe===X[0]){const Dt=new et(_e??7049602),Gt=new et(10197902),Nn=Ko(tt);if(Nn<16&&(!I.housingFloors||Math.abs(St*jt+kt*vt)<tt*.4)){if(cn(0,3,Gt,0),cn(3,fe-.23,ht,0),la?.has(Qe)){const At=o.children.length;m.add(o,R,I.sign,lt,Bt,St,kt,fe,Ze),o.children.length>At&&v.push(o.children[At])}const en=(At,Xt)=>[lt+At*St-kt*.04/tt,Xt,Bt+At*kt+St*.04/tt],zt=Ze?.stripe??.24,qt=fe*(Ze?.rise??1)-.23,fn=(At,Xt,eo,tn,Vn)=>Y(xe,en(At,eo),en(Xt,eo),en(Xt,tn),en(At,tn),Vn);fn(.025,zt,3,qt,Dt),Ze&&(fn(zt+.01,zt+.027,3,fe-.23,dt),fn(.86,.98,3,Math.min(.39*fe,15),Dt),.13*fe>3&&fn(zt+.027,.86,3,Math.min(.13*fe,5.5),Gt))}else if(Nn<6)cn(0,fe-.23,ht,tt>=2.1?Un:0);else{const en=Math.max(1,Math.round((tt+1e-9)/12)),zt=(qt,fn,At,Xt)=>[lt+qt*St-At*kt/tt,fn,Bt+qt*kt+At*St/tt,qt*en*3,fn*ce/(fe-.23),Xt,Q];for(let qt=0;qt<en;qt++){const fn=qt/en,At=(qt+1/3)/en,Xt=(qt+1)/en,eo=(tn,Vn,Ja,Qa,qi,po)=>Y(xe,zt(tn,Ja,Vn,po),zt(Qa,Ja,Vn,po),zt(Qa,fe-.23,Vn,po),zt(tn,fe-.23,Vn,po),qi);eo(fn,0,0,At,Dt,Un),eo(At,.57,0,Xt,ht,Un);for(const tn of[At,Xt])Y(xe,zt(tn,0,0,0),zt(tn,0,.57,0),zt(tn,fe-.23,.57,0),zt(tn,fe-.23,0,0),dt);Y(xe,zt(At,fe-.23,0,0),zt(Xt,fe-.23,0,0),zt(Xt,fe-.23,.57,0),zt(At,fe-.23,.57,0),Ye)}}}else{const Dt=I.residential&&fe>=18&&Ko(tt)<=16&&Math.abs(St*jt+kt*vt)<.2*tt,Gt=!B&&!Dt&&tt>2&&fe>=2.6&&fe<3.5&&R.use!==Le.other&&(!$e||R.use===Le.house||R.use===Le.shop||R.use===Le.greenhouse||R.use===Le.barn);Gt&&(R.low??=[]).push(xe.pos.length/3),(wt||Ot)&&(R.front??=[]).push(xe.pos.length/3),cn(0,B?fe:fe-.23,ht,!Dt&&tt>2&&(fe>=3.5||($e>0||Gt)&&!B)?Un:0)}B||(jn?cn(fe-.23,fe+jn.rise,ht,0):cn(fe-.23,fe,dt,0))}if(l){for(let qe=R.start*3+1;qe<xe.pos.length;qe+=3)xe.pos[qe]+=He;for(const qe of X)for(let Qe=0;Qe<qe.length;Qe++){const[at,lt]=qe.at(Qe-1),[Bt,St]=qe[Qe],kt=Math.ceil(Math.hypot(Bt-at,St-lt)/(B?16:6));let tt=at,wt=lt;for(let vn=1;vn<=kt;vn++){const _n=vn/kt,Ht=at+(Bt-at)*_n,ln=lt+(St-lt)*_n,Ot=$o(l,tt,wt,Ht,ln)-.2;if(Ot<He-.2){const Qt=Cn||R.hallPlinth?Math.max(Ot,He-.32):Ot;if(Y(xe,[tt,Qt,wt],[Ht,Qt,ln],[Ht,He,ln],[tt,He,wt],dt),Qt>Ot){const Pn=(Un,Fn,cn)=>[Un,Fn,cn,Math.hypot(Un-at,cn-lt),Qt-Fn,0,-1];Y(xe,Pn(tt,Ot,wt),Pn(Ht,Ot,ln),Pn(Ht,Qt,ln),Pn(tt,Qt,wt),dt)}}tt=Ht,wt=ln}}}R.end=xe.pos.length/3,!I.roofEvidence&&(B?$++:I.size?G++:N++)}}Fe(Me,he);const Ae=V("roads");for(const O of e.roads){const te=Eo(O);let le;for(const B of O.points){const I=d(B);if(le&&Qo(le,I,n/2+te,i/2+te)){O.bridge===!0?pe++:ne++;break}le=I}}const De=[];for(const O of z.roads){const{paving:te,curb:le,margin:B}=p.startRoad(O,Ae.pos.length/3),I=O.points.map(d),K=Eo(O);if(O.bridge===!0){gh(I,K,k.get(O),(...ae)=>Y(Ae,...ae),g,te);continue}const X=ji(I,K+B);let oe=0;for(let ae=1;ae<I.length;ae++){const[be,ve]=I[ae-1],[Se,ze]=I[ae],Be=Se-be,We=ze-ve,fe=Math.hypot(Be,We);if(fe<.01)continue;const xe=(Oe,ut,it,rt=0,P=0)=>{const R=X[ae-1],T=X[ae],Q=We/fe,ee=-Be/fe;return[be+Be*Oe+ut*((R?.[0]??Q)*(1-Oe)+(T?.[0]??Q)*Oe),it,ve+We*Oe+ut*((R?.[1]??ee)*(1-Oe)+(T?.[1]??ee)*Oe),ut,oe+fe*Oe,rt,P]},He=O.roadClass==="path"?.106:.12;for(const[Oe,ut,it]of[[K+B,.087,le],[K,He,te]]){const rt=Oe===K?K:0;for(const[P,R,T]of rt?Ci(k.get(O),oe,fe):[[0,1,0]]){if(T&&rt&&fe*(R-P)>=9&&O.width>=4.5&&O.width<=8&&!O.lanes){const Q=O.points[ae-1],ee=O.points[ae],ce=de=>[Q[0]+de*(ee[0]-Q[0]),Q[1]+de*(ee[1]-Q[1])];De.push({first:Ae.pos.length/3,line:O,a:ce(P),b:ce(R)})}Y(Ae,xe(P,Oe,ut,rt,T),xe(P,-Oe,ut,rt,T),xe(R,-Oe,ut,rt,T),xe(R,Oe,ut,rt,T),it)}for(const P of ae===1?[0,1]:[1]){if(X[ae-1+P])continue;const R=T=>[be+Be*P+Oe*Math.cos(T*Math.PI/6),ut-.009,ve+We*P+Oe*Math.sin(T*Math.PI/6)];for(let T=0;T<12;T++)_(Ae,xe(P,0,ut-.009),R(T),R(T+1),it)}}oe+=fe}}for(const{line:O,tris:te}of uc(z.roads,d)){const{paving:le}=p.startRoad({...O,lanes:1,width:3},Ae.pos.length/3);for(const[B,I,K]of te)_(Ae,B,I,K,le)}if(S.length){p.startRoad({surface:"asphalt"},Ae.pos.length/3);const O=new et(15329503);for(const[te,le,B,I]of S)Y(Ae,te,le,B,I,O)}function Pe(){for(const[O,te]of D){if(!te.pos.length)continue;const le=new Et;if(le.setAttribute("position",new ft(te.pos,3)),le.setAttribute("color",new ft(te.rgb,3)),le.computeVertexNormals(),le.setAttribute("street",new ft(te.attr,4)),O!=="roads"){const I=new Uint8Array(te.pos.length/3);for(const K of te.parts){const X=K.brickHouse?80:0;I.fill((K.wallPaint??K.use)+X,K.start,K.end);for(const oe of K.low||[])I.fill(K.use+20+X,oe,oe+6);for(const oe of K.front||[])I.fill(I[oe]+40,oe,oe+6)}le.setAttribute("facadeUse",new oi(I,1))}O==="roads"&&(p.bindRoads(le),l&&Zo(le,l));const B=new Rt(le,O==="roads"?p.road:p.wall);B.userData.siteBackdrop=!0,B.userData.__noGtao=!0,B.receiveShadow=!0,o.add(B),te.mesh=B,O==="skyline"&&(B.name="원경 건물"),O!=="roads"&&F.push({mesh:B,parts:te.parts,far:O==="skyline",outside:!1})}D.clear()}Pe();const Ee=F.length,Ve=g.length,Te=Zs(C,d,l);Te&&o.add(Te);const Ue=Zs(A,d,l);Ue&&(Ue.visible=!1,Ue.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Ue));const Ke=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],ot=$t-Math.max(Math.abs(r[0]),Math.abs(r[1]));let Ne,q,ie;function ye(O){if(ie===O)return;ie=O;const te=wu(O,r),le=Ae.mesh?.geometry.attributes.roadInfo;let B=!1,I=0;if(le)for(const K of De){const X=te&&Mu(te,K.line,K.a,K.b);if(X&&I++,!!X!=!!K.active){K.active=!!X,B=!0;for(let oe=K.first;oe<K.first+6;oe++)le.setXYZ(oe,le.getX(oe),X?2:0,X?1:0)}}B&&(le.needsUpdate=!0),q&&(q.removeFromParent(),q.geometry.dispose(),q.material.dispose(),q=null),te&&(q=ku(Su(te,e,d,n,i),l)),q&&o.add(q),o.userData.aerialPaint=I,o.userData.aerialCars=q?.userData.count||0}const se=Bi(g,U.userData.treeShadows,l);if(se&&l){const O=se.mesh.geometry;se.mesh.geometry=Za(O,l,!0),O.dispose()}se&&o.add(se.mesh);const re=Ku(o,H);return{group:o,shore:y,count:N,distantCount:$,illustrated:G,omitted:Z,cutRoads:ne,cutBridges:pe,walls:g,level:l,setAerial(O,te,le){const B=F.splice(Ee);for(const{mesh:K}of B)K.removeFromParent(),K.geometry.dispose();if(g.length=Ve,O&&ue==="industrial"&&te?.near){const K=Fu(te.near,e,r);K.length&&(Fe(K,null),Pe())}o.userData.inferredHalls=F[Ee]?.parts.length||0,(B.length||o.userData.inferredHalls)&&(Ne=null,se?.refresh());const I=O&&te?.near?Array.isArray(le)?le:Xa(te.near,e.roads,r):[0,0];Eu(F,O?te:null,I),ye(O?te?.near:null),p.setAerial(O),b=O===!0,w()},baseAt:(O,te,le)=>E.get(O)?.base??l?.(te,le)??0,displayed:O=>!!E.get(O)?.mesh?.visible,lighting(O){U.userData.applyWater?.(O),U.userData.applySeason?.(O),j?.material.userData.apply?.(O),Te?.material.userData.weather(O.weather),Ue?.material.userData.weather(O.weather),p.apply(O),x=O.night;const te=O.sun;se?.paint(O.weather,O.night,te?.dir?{dir:[-te.dir[0],te.dir[1],te.dir[2]]}:te,O.season)},update(O,te=!1){Ue&&(Ue.visible=te);const le=n/2-O.position.x,B=O.position.z-i/2,I=O.position.y;if(!Ne||Ne.x!==le||Ne.z!==B||Ne.h!==I||Ne.walking!==te){Ne={x:le,h:I,z:B,walking:te};let K=!1;for(const X of F)if(X.far){const oe=Math.max(Math.hypot(le,B),Math.hypot(n,i)/2)>=ot;(oe||X.outside)&&qs(X,Ke,le,I,B,te),X.outside=oe}else qs(X,Ke,le,I,B,te)&&(K=!0);K&&(re.sync?.(),se?.refresh())}w()},dispose(){o.removeFromParent(),se?.dispose(),U.removeFromParent();for(const O of U.children)O.geometry.dispose(),O.material.dispose();re();for(const O of o.children)O.geometry.dispose();q?.material.dispose(),ie=null,j?.material.dispose(),Te?.material.dispose(),Ue?.material.dispose(),m.dispose(),p.dispose(),y?.dispose()}}}function Rh(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function qh(e,t,r,n){const{scene:i,camera:a,w:s,d:f}=e;let l,o,c,u,h,d;const p=i.children.find(j=>j.userData.reviewGround),g=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,m=i.children.filter(j=>j.userData.yardStripe),x=new Set,b={value:null},v=[-.55,.64,.53],w=g?fu(e,p,n):null;let y=null,z=null;function k(){if(!(!o?.group.visible||!d))return p?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function M(){y&&a.near===y.near&&(a.near=y.base,a.updateProjectionMatrix()),y=null}function S(){if(M(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),l?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const j of x)j.visible=!0;x.clear()}}function A(){if(c){if(o){o.group.visible=!0;for(const D of m)D.visible&&(x.add(D),D.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(c);const j=new Map;for(const{pts:D,owner:F}of o.walls||[])j.has(F)||j.set(F,[]),j.get(F).push(D.map(([E,V])=>[s/2-E,f/2+V]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),l.apply({...c,mapped:!!o}),b.value=c.sun?.dir||v,o?.level&&!d&&(d=Mf(i,o.level,{...c,w:s,d:f,groundSun:b,grain:l.grain,shore:o.shore})),d){const j=o.level,D=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:f/2,radius:D,height(F,E){const V=s/2-F,_=E-f/2,Y=D/Math.max(D,Math.hypot(V,_));return j(V*Y,_*Y)}}}h.apply(c),d?w?.show(c,o,j=>{const D={...c,sun:j};t.siteSun=j?.alt>0?j:null,r(t.siteSun?"현장":"기본"),o.lighting(D),l.relight(),b.value=j?.dir||v}):(w?.dispose(),w?.showVector(c,o)),n()}}function C(j,D=!1){if(D&&Rh(c,j)||!j&&!c)return;if(S(),(!j?.data||c?.data!==j.data||c?.terrain!==j.terrain||c?.bearing!==j.bearing||c?.offset!==j.offset)&&(o?.dispose(),o=null),(!u||!j||c?.terrain!==j.terrain||c?.offset!==j.offset||c?.bearing!==j.bearing||c?.data!==j.data||c?.season!==j.season||c?.weather!==j.weather||c?.night!==j.night)&&(u?.dispose(),u=null),c=t.siteContext=j,!c){w?.dispose(),r("기본");return}try{l??=yu(e),h??=dr(e),j.data&&!o&&(o=Bh({...j,w:s,d:f,connected:g,wake:n}),i.add(o.group)),j.terrain&&!u&&(u=Er({...j,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,r(t.siteSun?"현장":"기본"),A()}catch(E){throw S(),w?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,c=t.siteContext=null,r("기본"),E}}function U(){S(),w?.dispose(),u?.dispose(),u=null,l?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,l=null,c=null}return t.siteContext&&C(t.siteContext),{beforeFrame(j){return z=j,n(),()=>{z===j&&(z=null)}},apply:C,suspend:S,resume:A,dispose:U,active:()=>!!c,clearOrbit(){const j=k();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,D)=>!!o?.group.visible&&el(e,t,j,D,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!c))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const D=y&&a.near===y.near?y.base:a.near,F=a.position.y-(k()?.ground??0),E=Math.max(D,Math.min(12,F/32));E!==a.near&&(a.near=E,a.updateProjectionMatrix(),y={base:D,near:E})}else M();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&Vr(e.renderer.domElement,a,c.bearing),Qr(e,c,o,t.fp?.on||t.fp?.trans),!!l.update()||!!j}}}const Io=(e,t,r)=>Math.max(t,Math.min(r,e));function Dh({data:e,bearing:t=180,offset:r=[0,0]},n,i,a){const s=k=>gn(k,t,r),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const M=pr(k,s);if(!M||Kn(M[0],n,i,M.slice(1)))continue;const S=Math.sqrt(Je(k,r,!0)),A=Io(k.height||5,2,400);let C=0,U=0;for(const j of M[0])C+=j[0],U+=j[1];f.push({distance:S,height:A,angle:Math.atan2(C,U)})}f.sort((k,M)=>k.distance-M.distance);const l=e.roads.map(k=>Math.sqrt(Je(k,r,!1))).sort((k,M)=>k-M),o=Math.max(n,i),c=f.slice(0,4),u=Math.max(0,...c.map(k=>k.height)),h=c[0]?.distance||0,d=l.length?Math.min(l[0]+9,c.length?2*h+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(c.at(-1)?.distance||0)+12))));let g=Math.PI-.58,m=-1/0;for(let k=0;k<12;k++){const M=Math.PI-.58+k*Math.PI/6;let S=0;for(const A of c){const C=Math.cos(M-A.angle);S+=(C>.65?-3:-C)/(1+A.distance/50)}S>m&&(m=S,g=M)}const x=oa({data:e,bearing:t,offset:r},n,i).filter(k=>k.kind!=="road"&&k.distance<100),b=x.filter((k,M)=>x.findIndex(S=>S.name===k.name)===M).slice(0,3);let v=p;if(b.length){let k=0,M=0;for(const S of b){const A=S.height>20?1.85:1;k+=A*S.x/S.distance,M+=A*S.z/S.distance,v=Math.max(v,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,M)>.45&&(g=Math.atan2(-k,-M))}const w=b.length&&e.extra?.length?1.06:Io(.84+u*.002,.84,1.04),y=a>=1.8,z=Math.max(v*2/Io(a,.42,1.22),Math.hypot(n,i)*(y?1.85:1.55)/Io(a,.42,1));return{rx:w,ry:g,span:z,vx9:y?-.15:0,vy9:y?.087:0}}function Xh(e,t,r,n,i){if(!e?.data)return!1;const{rx:a,ry:s,span:f,vx9:l,vy9:o}=Dh(e,t,r,n.aspect),c={rx:a,ry:-s,zoom:.88,dk9:1,vx9:l,vy9:o};if(!i(c))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/h)})}export{Gh as Controls,Xh as moveOverview,qh as siteView};
