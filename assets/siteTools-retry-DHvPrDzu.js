const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as Ce,bT as Qt,j as F,cD as Fo,cG as Js,e as Qs,r as ei,_ as ti}from"./index-DmHRr08R.js";import{V as $e,al as ni,I as Eo,D as xn,y as nn,L as Vt,B as kt,F as Ye,ay as en,x as on,M as pt,f as Ee,az as ss,m as lo,t as ta,r as gn,s as na,R as Dn,aA as is,ah as bn,b as qt,J as yn,aB as rs,X as Lo,aw as ls,ao as dn,ap as oa,O as oi,o as ai,aC as vo,aD as xo,aE as si,W as cs,w as ua,k as ii,aF as ri,S as In,a9 as fs,n as co,ar as da,aG as li,aH as ha,C as ci,aI as fi,T as ui,a5 as us,aJ as di,a2 as hi,aK as pi}from"./vendor-three-dzB7JZT_.js";import{n as fo,f as mi,s as Sn,l as pa,a as ds,t as Xt,b as Yt,c as hs,i as uo,d as gi}from"./siteSources-retry-CZib_OLe.js";import{bM as vi,bN as Ln,bO as xi,bP as bo,bQ as bi,bR as yi,bS as ps,bT as ms,bU as ma,bV as wi,bW as Mi,bX as ki,bY as Si,bZ as gs,b_ as ga,b$ as zi,c0 as va,c1 as Ci,c2 as Ai,c3 as ji,c4 as Ui,c5 as Pi,c6 as aa,c7 as He,c8 as xa,c9 as Mt,ca as tn,cb as Bi,cc as ba,cd as sa,ce as ho,cf as Ri,cg as ya,ch as Di,ci as Ii}from"./usePreviewWarm-Dzm86FaT.js";import{l as yo,a as Fi,b as Ei,h as vs,s as Li,c as _i,d as At,e as Vi,m as Ni,t as Ti}from"./siteEnvironment-retry-C0jB_Vhg.js";import{b as wa}from"./siteLocator-retry-DGmjFrc9.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-B0fDs3mG.js";function Wi(e,t,s){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const Qn=new WeakMap;function xs(e,t){e.style.setProperty("--north",t+"deg")}function Oi(e,t){const s=Qn.get(e)||{};return s.node=t,Qn.set(e,s),s.angle!=null&&xs(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Gi(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(Wi(s,n[0],n[2])*10)/10;let a=Qn.get(e);a||Qn.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&xs(a.node,i))}const mn=new WeakMap,ft=new $e,Hi=135;function qi(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Xi(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Yi(e){const t=mn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Ma(e){const t=mn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Ki(e,t,s={}){const n={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};mn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},r=(u,d)=>{for(let h=n.visibleRects.length-1;h>=0;h--){const m=n.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},c=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||n.host?.hidden)return;const h=r(u.clientX,u.clientY);h?(a(n.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},l=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",c,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",c,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",l,!0)),mn.get(e)===n&&mn.delete(e)}}function $i(e,t,s,n,i=16){const a=new Set,r=[];for(const f of e){const{name:c,half:o}=f;let{x:l,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=c.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(l<-24||l>t+24||u<4||u>s+24)continue;const p=Math.min(o+6,t/2),v=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,d+2),s-6);l=Math.max(p,Math.min(v,l)),u=Math.max(x,Math.min(s-6,u))}else if(l<o+5||l>t-o-5||u<Math.max(28,d+2)||u>s-6||n.some(([p,v,x,y])=>l+o>p&&l-o<x&&u>v&&u-d<y))continue;if(!r.some(p=>Math.abs(l-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(r.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(m),r.length>=i))break}}return r}function Zi([e,t,s],[n,i,a],r){const f=n-e,c=a-s;if(i<.75*Math.hypot(f,c))return!0;for(const{pts:o,H:l,owner:u}of r){const d=u?.H??l;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=o.at(-1);for(const[p,v]of o){const x=p-h,y=v-m,b=f*y-c*x;if(Math.abs(b)>1e-8){const w=((h-e)*y-(m-s)*x)/b;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*c-(m-s)*f)/b;if(M>=0&&M<=1)return!0}}h=p,m=v}}return!1}function Ji(e,t,s){const[n,i,a,r]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,r+4]}function Qi(e,t,s){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[i],[c,o]=e[a];f>s!=o>s&&t<(c-r)*(s-f)/(o-f)+r&&(n=!n)}return n}const ka=new WeakMap;function er(e){let t=ka.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,n]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],n);ka.set(e,t)}return t}function tr([e,t,s],[n,i,a],r,f=2.5){const c=n-e,o=a-s,l=Math.hypot(c,o);if(l<4)return!1;const u=Math.min(e,n),d=Math.max(e,n),h=Math.min(s,a),m=Math.max(s,a);for(const p of r||[]){const{pts:v,H:x,owner:y}=p,[b,w,M,z]=er(p);if(M<u||b>d||z<h||w>m)continue;const S=y?.H??x;if(S<=Math.min(t,i)||y?.mesh?.visible===!1||Qi(v,e,s))continue;let[g,k]=v.at(-1);for(const[C,A]of v){const U=C-g,j=A-k,D=c*j-o*U;if(Math.abs(D)>1e-8){const B=((g-e)*j-(k-s)*U)/D;if(B*l>f&&B<.98&&t+B*(i-t)<S){const N=((g-e)*o-(k-s)*c)/D;if(N>=0&&N<=1)return!0}}g=C,k=A}}return!1}function nr([e,t,s],[n,i,a],r,f,c){let o=.01,l=.99;const u=[[e,n,0,r],[t,i,0,f],[s,a,0,c]];for(const[d,h,m,p]of u){const v=h-d;if(Math.abs(v)<1e-8){if(d<=m||d>=p)return!1;continue}let x=(m-d)/v,y=(p-d)/v;if(x>y&&([x,y]=[y,x]),o=Math.max(o,x),l=Math.min(l,y),o>=l)return!1}return!0}function or(e,t,s,n,i,a,r){let f=1/0,c=1/0,o=-1/0,l=-1/0,u=0;for(const w of[0,t])for(const M of[0,n])for(const z of[0,s]){if(ft.set(w,M,z).project(e),ft.z<-1||ft.z>1)continue;u++;const S=(ft.x+1)*i/2,g=(1-ft.y)*a/2;f=Math.min(f,S),o=Math.max(o,S),c=Math.min(c,g),l=Math.max(l,g)}ft.set(t/2,Math.min(2,n*.5),s/2).project(e);const d=(ft.x+1)*i/2,h=(1-ft.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/r,h-22/r,d+24/r,h+20/r];const m=i*.46,p=a*.44,v=Math.min(m,Math.max(44/r,o-f+14/r)),x=Math.min(p,Math.max(40/r,l-c+12/r)),y=(f+o)/2,b=(c+l)/2;return[y-v/2,b-x/2,y+v/2,b+x/2]}function ar({renderer:e,camera:t,w:s,d:n,h:i,scene:a},r,f,c){const o=e.domElement,l=mn.get(o);if(!l)return;const{host:u}=l,d=!!c;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(l.expanded||"");if(l.signature===h&&l.layout===f&&l.width===o.width&&l.height===o.height)return;l.layout!==f&&(l.places=fo(r,s,n),l.nodeSizes.clear()),(l.width!==o.width||l.height!==o.height)&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:h,width:o.width,height:o.height});const p=u.clientWidth,v=u.clientHeight;if(!(p>0&&v>0))return;const x=u.getBoundingClientRect(),y=!!globalThis.__rot90,b=x[y?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const V of w){const L=V.dataset?.place;L&&M.set(L,V)}const z=[],S=a?.userData?.__neoBounds?.topH||i||5;d||z.push(or(t,s,n,S,p,v,b));const g=u.parentElement?.querySelector?.(".ns-stamp");g&&g.offsetWidth>0&&z.push([g.offsetLeft-6,g.offsetTop-5,g.offsetLeft+g.offsetWidth+6,v]),z.push([0,0,p,Math.min(v*.12,46/b)],[0,v-42/b,p,v]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const V=[],q=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],K=(x.width||p)*.85,ue=(x.height||v)*.85,ce=new Set,re=Se=>{if(!Se||ce.has(Se)||Se===u||Se===o||Se===g||Se.contains?.(u)||Se.contains?.(o))return;ce.add(Se);const we=Se.getBoundingClientRect?.();we&&we.width>0&&we.height>0&&(we.width<K||we.height<ue)&&V.push(Ji(x,we,y))};for(const Se of q)re(Se);for(const Se of[o?.parentElement,o?.parentElement?.parentElement])for(const we of Se?.children||[]){const le=we.getBoundingClientRect?.();le&&le.width>0&&le.height>0&&le.width<(x.width||p)*.55&&le.height<(x.height||v)*.35&&re(we)}l.blockedCache=V,l.blockedAt=k}const C=[...z.map(V=>V.map(L=>L*b)),...l.blockedCache],A=[s/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],j=l.expanded?[...l.places.filter(V=>V.name===l.expanded),...l.places.filter(V=>V.name!==l.expanded)]:l.places,D=[];for(const V of j){if(d&&V.kind==="road")continue;const L=f.baseAt?.(V.block,V.x,V.z)??0;if(V.kind==="road"&&Zi([V.x,L+1,V.z],A,f.walls)||V.block&&!f.displayed(V.block))continue;const q=M.get(V.name);if(!q)continue;let K=l.nodeSizes.get(q);K||(K={w:q.offsetWidth||64,h:q.offsetHeight||26},l.nodeSizes.set(q,K));const ue=l.expanded===V.name,ce=d?[Math.min(Math.max(V.height*.45,3.8),8.5),Math.max(3.6,V.height+1)]:V.height>14?[V.height+1.2,V.height*.55,V.height*.25]:[V.height>0?V.height+(V.kind==="park"?4:1.2):V.kind==="park"?4:V.kind==="road"?1:3.5];for(const[re,Se]of[[V.x,V.z],...V.near?[V.near]:[]]){const we=s/2-re,le=n/2+Se;for(const Re of ce){const se=Re+L,G=Math.hypot(we-t.position.x,se-t.position.y,le-t.position.z);if(d&&G>Hi||(d||t.position.y<S+6)&&nr(U,[we,se,le],s,S,n)||(ft.set(we,se,le).project(t),ft.z>1||ft.z<-1))continue;const E=(1+ft.x)*p/2,J=(1-ft.y)*v/2;if(!ue&&(E<0||E>p||J<0||J>v)||tr([re,se,Se],A,f.walls,d?2.5:15))continue;const ye=V.kind==="road"?1:qi(G,d,ue),H=K.w*b*ye/2,be=K.h*b*ye;D.push({...V,node:q,x:E*b,y:J*b,half:H,boxH:be,scaleFactor:ye,camDist:G,expanded:ue})}}}const B=Xi(p*b,v*b,d),N=$i(D,p*b,v*b,C,B),W=new Map;for(const V of N)W.set(V.node,V);const _=[];for(const V of w){const L=W.get(V);if(!L){V.style.visibility="hidden";continue}V.style.visibility="visible";const q=Math.round(L.x/b*2)/2,K=Math.round(L.y/b*2)/2,ue=L.scaleFactor??1;V.style.transform=ue===1?`translate(${q}px,${K}px) translate(-50%, -100%)`:`translate(${q}px,${K}px) translate(-50%, -100%) scale(${ue})`;const ce=L.expanded||L.camDist<=140?1:Math.max(.86,Math.round((1-(L.camDist-140)*.14/450)*100)/100);if(V.style.opacity=ce===1?"":String(ce),!y&&Number.isFinite(x.left)&&Number.isFinite(x.top))_.push({name:L.name,kind:L.kind,left:x.left+L.x-L.half,right:x.left+L.x+L.half,top:x.top+L.y-L.boxH,bottom:x.top+L.y});else if(y&&typeof V.getBoundingClientRect=="function"){const re=V.getBoundingClientRect();_.push({name:L.name,kind:L.kind,left:re.left,right:re.right,top:re.top,bottom:re.bottom})}}l.visibleRects=_}function sr({camera:e,renderer:t,w:s,d:n,h:i,scene:a,canApproach:r},f,c,o,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,v=new $e;let x=1/0,y=-1/0,b=1/0,w=-1/0;for(const S of[0,s])for(const g of[0,p])for(const k of[0,n]){if(v.set(S,g,k).project(e),!(v.z>=-1&&v.z<=1))return!1;const C=u+h*(1+(l?v.y:v.x))/2,A=d+m*(1+(l?v.x:-v.y))/2;x=Math.min(x,C),y=Math.max(y,C),b=Math.min(b,A),w=Math.max(w,A)}if(y-x>h*.46||w-b>m*.46)return!1;const M=(c-(x+y)/2)/Math.max(22,(y-x)*.55),z=(o-(b+w)/2)/Math.max(22,(w-b)*.55);return M*M+z*z<=1&&r?.(c,o)!==!1}function ir(e,t,s){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=t();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function r(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){r(o);const l=n;if(i(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&s(u)&&u.site.finishBuildingTap()}const c={pointerdown:a,pointermove:r,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,l]of Object.entries(c))e.addEventListener(o,l,{capture:!0,passive:!0});return()=>{i();for(const[o,l]of Object.entries(c))e.removeEventListener(o,l,!0)}}const rr={spring:"04",summer:"07",autumn:"10",winter:"01"},lr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function cn(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:r,forecast:f}=e,c=i==="now"?s.slice(0,10):s.slice(0,5)+rr[i]+"-15",o=a==="now"?s.slice(11,16):a,l=d=>vi({...n,date:c,time:d,bearing:r});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?lr(+c.slice(5,7)):i,weather:f?.weather||e.weather}}function cr(e,t,s,n=globalThis){let i=!1,a,r,f;const c=()=>{i||(i=!0,a?.(),r!==void 0&&n.clearTimeout(r),t=s=a=r=f=null)},o=l=>{if(i)return;const u=s;c(),u(l)};return e.then(l=>{if(i)return;const u=t();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);f=l,l.detail.then(d=>{i||o({...f,...d,detail:null})}),a=u.beforeFrame(()=>o(f)),r=n.setTimeout(()=>o(f),100)}),c}const fr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ur(e,t,s,n,i){const a=e[t-1],r=e[t];let f=a[0]+s*(r[0]-a[0]),c=a[1]+s*(r[1]-a[1]),o=0;for(let l=i>0?t:t-1;l>=0&&l<e.length&&o<n;l+=i){const[u,d]=e[l],h=Math.hypot(u-f,d-c);if(!h)continue;const m=Math.min(n-o,h);f+=(u-f)*m/h,c+=(d-c)*m/h,o+=m}return{x:f,y:c,length:o}}function dr({road:e,index:t,along:s,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>ur(e.points,t,s/n,50,m),r=a(-1),f=a(1),c=r.length+f.length,o=f.x-r.x,l=f.y-r.y;if(c+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,l)<.9*c)return;const u=i.elevation(f.x,f.y)-i.elevation(r.x,r.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,c*.035))return;const d=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function hr(e,t,s){const n=mi(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",fr[i.surface],i.lanes&&i.lanes+"차로",a,dr(n,s)].filter(Boolean).join(" · ")}const pr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},eo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},dt=[0,0];function to(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function mr({shown:e,children:t,overlap:s,canvas:n}){const[i,a]=Ce.useState(!1);Ce.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const r=Ce.useRef(null);Qt.useLayoutEffect(()=>{const o=r.current.closest(".ns-stamp"),l=o.parentElement,d=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=l.getBoundingClientRect(),v=d.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-v+8)*l.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},m=new ResizeObserver(h);return m.observe(l),m.observe(d),h(),()=>m.disconnect()},[n]),Ce.useEffect(()=>{const o=r.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),Ce.useEffect(()=>{function o(l){const u=r.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsx("div",{className:"ns-origin",children:F.jsxs("details",{ref:r,className:s?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":c,title:c,children:"ⓘ"}),F.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&F.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+eo[e.forecast.weather]:eo[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(gs,{}),e.osm&&!f&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),to(f,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function gr({canvas:e,action:t,onPress:s}){const n=Ce.useRef(null),[i,a]=Ce.useState(null);return Qt.useLayoutEffect(()=>{const r=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(r.querySelector(".ns-dial-slot"));f();const c=new MutationObserver(f);return c.observe(r,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),Qt.useLayoutEffect(()=>i?Oi(e,n.current):void 0,[e,i]),i&&Fo.createPortal(F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:r=>r.stopPropagation(),onClick:s,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,f)=>F.jsx("b",{style:{"--turn":f*90+"deg"},children:F.jsx("i",{children:r})},r)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function vr({category:e}){switch(e){case"station":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),F.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),F.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),F.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function xr({canvas:e,state:t,dimensions:s,onWake:n}){const i=Ce.useRef(null),[a,r]=Ce.useState(null),f=a?.data===t?.data?a?.name:null,c=Ce.useRef(t?.data),o=Ce.useRef(n);Qt.useLayoutEffect(()=>{c.current=t?.data,o.current=n}),Qt.useLayoutEffect(()=>Ki(e,i.current,{onExpand:d=>r(d?{data:c.current,name:d}:null)}),[e]),Qs(!!f,()=>{Ma(e),r(null)},{esc:!0}),Qt.useLayoutEffect(()=>{f||Ma(e),Yi(e),o.current?.()},[e,f,t,s]);const l=Ce.useMemo(()=>fo(t,...s),[t,s]),u=Ce.useMemo(()=>l.filter((d,h)=>l.findIndex(m=>m.name===d.name)===h),[l]);return F.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return F.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:F.jsxs(F.Fragment,{children:[F.jsx(vr,{category:d.category}),F.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?F.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?F.jsx("small",{children:d.range}):null]})},d.name)})})}function br({data:e,offset:t,setOffset:s,bearing:n,dimensions:i,addressPin:a}){const[r,f]=i,c=Ce.useMemo(()=>ps(e,n,t,r,f),[e,n,t,r,f]),o=Ce.useMemo(()=>ms(e,a,t),[e,a,t]),l=Ui(e),u=e.roads.filter(y=>y.bridge),[d,h]=Ce.useState(null),m=Pi(e,n,t,r,f),p=y=>y.map(([b,w])=>b+","+-w).join(" "),v=Ce.useRef(null),x=y=>{const b=new DOMPoint(y.clientX,y.clientY).matrixTransform(v.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if(aa(e,w))return h(e);h(null),s(w)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:v,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:y,east:b,north:w,south:M},z)=>F.jsx("rect",{x:y,y:-w,width:b-y,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((y,b)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((y,b)=>!y.bridge&&F.jsx("polyline",{points:p(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((y,b)=>F.jsx("polyline",{points:p(y.points),strokeWidth:y.width+1.8,stroke:wa.edge},"edge"+b)),u.map((y,b)=>F.jsx("polyline",{"data-bridge":"",points:p(y.points),strokeWidth:y.width,stroke:wa.deck},"deck"+b))]}),e.buildings.map((y,b)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[F.jsx("rect",{x:-r/2,y:-f/2,width:r,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:to(!0,!1)})]}),(c.building||c.road||c.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{h(null),s(dt)},children:"중심 복원"})]})]})}function mu({onSiteRegion:e,commit:t,beginScene:s,records:n,setRecords:i,api:a,active:r,hidden:f,close:c,clearRef:o,onLight:l,photoMode:u}){const[d,h]=Ce.useState(""),[m,p]=Ce.useState([]),[v,x]=Ce.useState(Ln),y=!!v.city&&!d.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=Ce.useRef(null);Ce.useEffect(()=>()=>w.current?.abort(),[r,n]);const[M,z]=Ce.useState(null),[S,g]=Ce.useState(null),[k,C]=Ce.useState(dt),[A,U]=Ce.useState(null),j=Ce.useMemo(()=>xi(S,k),[S,k]),[D,B]=Ce.useState("now"),[N,W]=Ce.useState("now"),[_,V]=Ce.useState("clear"),[L,q]=Ce.useState(null),[K,ue]=Ce.useState(!0),ce=Ce.useMemo(()=>Sn(j,k,L),[j,k,L]),re=ce??L??180,Se=Ce.useMemo(()=>hr(j,k,M),[j,k,M]),[we,le]=Ce.useState(null),[Re,se]=Ce.useState(""),[G,E]=Ce.useState(""),[J,ye]=Ce.useState(null),[H,be]=Ce.useState(null),[xe,Pe]=Ce.useState(null),Me=Ce.useRef(null),X=Ce.useRef(null),Q=Ce.useRef(null),[O,Ue]=Ce.useState(!1);Qt.useImperativeHandle(t,()=>ee);function fe($,de=H){const ve=$.read();$.overview(de)&&(Q.current||(Q.current=ve),Ue(!0))}function R($){return!Q.current||!$?.move(Q.current)?!1:(Q.current=null,Ue(!1),!0)}Ce.useEffect(()=>{if(!(!O||f||u||!H?.data))return ir(window,()=>a.current?.review,R)},[a,O,f,u,H?.data]);const Y=()=>a.current?.review,oe=bo.address||!!n,ae=()=>{w.current?.abort(),Me.current?.abort(),Me.current=null,E("")};function te(){R(Y()),ae(),be(null),Pe(null),Y()?.site.apply(null)}Ce.useEffect(()=>{if(!H?.data)return;const $=a.current?.review?.element;if(!$)return;const de=()=>{const ve=a.current?.review;ve?.element===$&&Pe(ve.site.summary())};return $.addEventListener("neo-site-layout",de),de(),()=>$.removeEventListener("neo-site-layout",de)},[a,H?.data]),Ce.useEffect(()=>{o.current=te}),Ce.useEffect(()=>{u&&R(a.current?.review)},[a,u]),Ce.useEffect(()=>()=>{o.current=null,Me.current?.abort()},[o]);function ie($){me(),h($),w.current=zi($,v,n,de=>{!de[0].exact&&(!de[0].regional||de[0].lot)&&p(de)})}function me(){te(),q(null),U(null),p([]),g(null),z(null),C(dt),le(null),se("")}function P($){me(),U($),v.province||h($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6))}async function I($,de){ae();const ve=new AbortController;Me.current=ve,E($),se("");try{const Te=await de(ve.signal);ve.signal.aborted||Te()}catch(Te){ve.signal.aborted||se(Te instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Te.message||"지금은 불러올 수 없습니다.")}finally{Me.current===ve&&ae()}}async function ee($,de,ve,Te,De,Oe){s?.();const Fe={...$,bearing:Sn($.data)??180,season:"now",day:"now",offset:dt,weather:"clear"},at=await bi(Y,De,an=>an.site.apply(cn(Fe)));if(De.aborted||!at)return;const{pin:Ut,regional:wn}=Fe;(Fe.data?.extra?.length||Fe.data?.places?.length&&fo(Fe,...at.dimensions).some(an=>an.kind!=="road"&&an.distance<100))&&fe(at,Fe),Oe&&e?.(Oe),x(ve),q(null),C(dt),h(ve.province?Te:de||Ut.latitude.toFixed(6)+", "+Ut.longitude.toFixed(6)),U({...Ut,addressPin:Fe.addressPin,regional:wn,osm:Fe.osm,officialAddress:Fe.officialAddress}),ue(!wn),g(Fe.data),z(Fe.terrain),le(Fe.forecast),be(Fe),Pe(at.site.summary()),l(at.light()),se(wn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Fe.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Fe.data?!Fe.detail&&!Fe.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function T(){if(me(),x(Ln),h(""),!navigator.geolocation)return se("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");I("위치 확인 중",async()=>{const $=await new Promise((Te,De)=>navigator.geolocation.getCurrentPosition(Te,()=>De(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),de=va($.coords.latitude+", "+$.coords.longitude);if(!de)throw new Error("국내 위치만 지원합니다.");const ve=Ci(de,$.coords.accuracy);return()=>{ve.exact?(U(ve),h(de.latitude+", "+de.longitude)):p([ve]),se(ve.label+" · 지도에서 위치를 확인해 주세요.")}})}function Z($){const de=$||d;X.current?.querySelector('input[type="search"]')?.blur();const ve=!v.province&&va(de,{allowCenter:!1});if(ve)return P(ve);me(),I("주소 찾는 중",async Te=>{const De=await Ai(de,Te,n,v),[Oe]=De;if(De.length===1&&!Oe.confirmPlace&&!Oe.regional&&!Oe.missingRoads?.length&&(Oe.source!=="Esri_KR"||Oe.singleBuilding)){const Fe=await yo(Oe,Te,D==="now"&&N==="now"&&_==="clear",!0,!0);return()=>{U(Oe),g(Fe.data),ue(!0),z(Fe.terrain),le(Fe.forecast),je({...Fe,offset:dt,bearing:Sn(Fe.data)??180,season:D,day:N,weather:_})}}return()=>{p(De),De.length?De[0].warning&&!(De[0].lot&&De[0].verifyOnMap)?se(De[0].warning):De[0].regional&&!y&&se("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):se("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function ne($){ye(null),I("현장 이동 중",async de=>{const ve=await yo($,de,D==="now"&&N==="now"&&_==="clear",!0,!0);return()=>{U($),ue(!0),C(dt),g(ve.data),z(ve.terrain),le(ve.forecast),x(Ln),p([]),h($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6)),je({...ve,offset:dt,bearing:L??Sn(ve.data)??180,season:D,day:N,weather:_})}})}function he(){I("주변 지도 읽는 중",async $=>{const[de,ve]=await Promise.allSettled([Fi(A,$),Ei(A,{signal:$})]);if(de.status==="rejected")throw de.reason;const Te=de.value,De=[];return ji(Te)?(ve.status==="rejected"&&De.push("먼 지형은 불러오지 못했습니다."),()=>{g(Te),z(ve.value||null),ue(!0),C(dt),k!==dt&&le(null),se(De.join(" "))}):()=>se(Te.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ge=A&&yi(A,k);function pe(){te(),le(null),I("예보 확인 중",async $=>{const de=await pa(ge,{signal:$,accepted:!0});return()=>{le(de),W("now"),B("now")}})}Ce.useEffect(()=>{r||ae()},[r]);function ke(){if(!A&&(d.trim()||v.province||m.length)){if(!m.length)return Z();const de=X.current?.querySelector(".ns-options");de?.scrollIntoView({block:"nearest"}),de?.querySelector("button")?.focus({preventScroll:!0});return}if(A&&!S&&!we&&!H)return I("선택한 현장 불러오는 중",async de=>{const ve=await yo(A,de,A.regional||D==="now"&&N==="now"&&_==="clear",!1,!0);return()=>{g(ve.data),ue(!A.regional),z(ve.terrain),le(ve.forecast),je({...ve,osm:ve.osm||A.osm,offset:dt,bearing:Sn(ve.data,dt,L)??L??180,season:D,day:N,weather:_})}});if(we&&we.expiresAt<=Date.now())return le(null),se("예보가 만료되었습니다. 다시 조회해 주세요.");const $={officialAddress:A?.officialAddress||A?.source==="Esri_KR",addressPin:ga(A),regional:!!A?.regional,osm:A?.osm||A?.source==="OpenStreetMap",pin:ge||{latitude:36.8,longitude:127},bearing:re,season:D,day:N,weather:_,data:K?j:null,terrain:K?M:null,offset:k,forecast:we};H?.detail&&$.data&&H.data===$.data&&H.offset===$.offset&&H.pin?.latitude===$.pin.latitude&&H.pin?.longitude===$.pin.longitude&&H.forecast===$.forecast&&H.terrain===$.terrain&&H.season===$.season&&H.day===$.day&&H.weather===$.weather&&($.detail=H.detail),je($)}function je($){const de=Y();if(!de)return se("3D 화면을 준비 중입니다.");try{const ve=cn($);de.site.apply(ve),$.data&&(!H?.data||O&&($.data!==H.data||$.offset!==H.offset||$.bearing!==H.bearing))&&fe(de,$),$.data||R(de),be($),Pe(de.site.summary()),l(de.light()),$.detail&&Me.current&&(Me.current=null,E("")),c()}catch{te(),se("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Ce.useEffect(()=>{if(!H?.detail||r)return;let $=!1;const de=cr(H.detail,()=>a.current?.review?.site,({forecast:ve,terrain:Te,data:De=H.data,detail:Oe=null})=>{if($||!a.current?.review)return;const Fe={...H,detail:Oe,forecast:ve,terrain:Te,data:De};try{a.current.review.site.apply(cn(Fe),!0),De!==H.data&&(g(De),Pe(a.current.review.site.summary())),le(ve),z(Te),be(Fe),Oe||se(ve?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const at={...H,detail:Oe};a.current.review.site.apply(cn(at)),be(at),se(Oe?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{$=!0,de()}},[a,H,r]),Ce.useEffect(()=>{if(!H)return;const $=new AbortController;let de=!1;async function ve(){if(!(document.hidden||de||$.signal.aborted)){de=!0;try{let De=H;if(H.forecast)try{const Oe=await pa(H.pin,{signal:$.signal,accepted:!0});if($.signal.aborted)return;(Oe.time!==H.forecast.time||Oe.expiresAt!==H.forecast.expiresAt)&&(De={...H,forecast:Oe},be(De),le(Fe=>Fe===H.forecast?Oe:Fe))}catch{if($.signal.aborted)return;if(le(null),H.data){const Oe={...H,forecast:null};a.current?.review?.site.apply(cn(Oe)),be(Oe),se("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else R(a.current?.review),be(null),a.current?.review?.site.apply(null),se("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(De.day==="now"||De!==H)&&a.current?.review?.site.apply(cn(De),!0)}catch{R(a.current?.review),be(null),se("현장을 다시 적용해 주세요.")}finally{de=!1}}}const Te=setInterval(ve,6e4);return document.addEventListener("visibilitychange",ve),()=>{clearInterval(Te),$.abort(),document.removeEventListener("visibilitychange",ve)}},[a,H]);const Ae=($,de,ve,Te)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":$,children:Object.entries(de).map(([De,Oe])=>F.jsx("button",{type:"button","aria-pressed":String(ve)===De,onClick:()=>Te(De),children:Oe},De))}),[Be,ze]=Y()?.dimensions||[],Ne=Ce.useMemo(()=>H?.data?.full&&Be&&ze?ps(H.data,H.bearing,H.offset,Be,ze):null,[H,Be,ze]),Xe=xe?.cutRoads||Ne?.road,ot=xe?.omitted||Ne?.building,Ze=xe?.cutBridges||Ne?.bridge,st=Ze?Xe?"도로·교량":"교량":"도로",jt=Ce.useMemo(()=>ms(H?.data,H?.addressPin,H?.offset),[H]),lt=Y()?.bounds(),Je=!!(H&&A&&!u&&!H.regional&&!f&&!G);return Ce.useEffect(()=>(ma(Je?()=>ye([{...H.pin,label:"현재 현장",addressPin:H.addressPin,osm:H.osm,officialAddress:H.officialAddress}]):null),()=>ma(null)),[Je,H]),F.jsxs(F.Fragment,{children:[J&&H&&!f&&F.jsx(wi,{api:a,bearing:H.bearing,points:J,initialIndex:0,onPick:ne,onClose:()=>ye(null)}),H?.data?.places?.length>0&&!u&&lt&&Y().element.parentElement&&Fo.createPortal(F.jsx(xr,{canvas:Y().element,state:H,dimensions:Y().dimensions,onWake:()=>Y()?.site?.wake?.()}),Y().element.parentElement),H&&!f&&lt&&Y().element.parentElement&&Fo.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":H.bearing,"data-buildings":H.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,lt.width-24)+"px"},children:[H.data&&!u&&F.jsx(gr,{canvas:Y().element,action:O?"내 건물 확대":"주변 조감도",onPress:()=>O?R(Y()):fe(Y())}),F.jsxs(mr,{canvas:Y().element,shown:H,overlap:!!(Xe||Ze||ot),children:[H.data?.missing||H.data?.truncated||!H.data&&H.emptyMap?F.jsx("span",{className:"ns-risk",children:H.emptyMap?"지도 자료 없음":H.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Xe||Ze||ot?F.jsx("span",{className:"ns-risk",children:Xe||Ze?st+" 겹침 가능 · "+(ot?"건물 겹침 가능":Ze?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):jt?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),Y().element.parentElement),r&&F.jsxs("div",{className:"ns-editor",ref:X,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),H?.data&&!u&&F.jsx("button",{type:"button",onClick:()=>{O?R(Y()):fe(Y()),c()},children:O?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:T,children:"내 위치"})]}),F.jsx(Mi,{region:v,onChange:$=>{me(),x($),h("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:ki(v),onKeyDown:$=>{$.key==="Enter"&&!$.nativeEvent.isComposing&&(d.trim()||y)&&!G&&($.preventDefault(),Z())},onChange:$=>ie($.target.value)}),F.jsx(Js,{label:"주소",disabled:!!G,onText:ie},JSON.stringify([v.province,v.city,v.town,G,d])),!b&&F.jsx("button",{type:"button",disabled:!d.trim()&&!y||!!G,onClick:()=>Z(),children:y?"지도":oe?"검색":"위치 설정"})]}),m.length>0&&F.jsx(Si,{api:a,bearing:L,openMap:y&&m[0]?.regional,points:m,onPick:P,onDirect:ne,editor:!0,onAlternate:$=>{const de=v.town&&(!/[읍면]$/.test(v.town)||v.village)?$.number:$.address;h(de),Z(de)}}),(v.province||m[0]?.regional||A?.regional)&&F.jsx(gs,{}),m[0]?.source==="OpenStreetMap"&&to(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:bo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:$=>{const de=$.target.files[0];de&&(me(),i(null),I("주소록 확인 중",async()=>{if(de.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ve=JSON.parse(await de.text());if(!Array.isArray(ve)||!ve.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(ve),se("주소록 "+ve.length+"건을 열었습니다.")}}))}})]}),A&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!A.regional&&F.jsx("button",{type:"button",disabled:!!G,onClick:he,children:"주변 지도 보기"}),bo.weather&&F.jsx("button",{type:"button",disabled:!!G,onClick:pe,children:"현재 예보 조회"})]})]}),G&&F.jsx("div",{role:"status",children:G}),Re&&F.jsx("div",{role:"status",className:"ns-notice",children:Re}),S&&F.jsxs(F.Fragment,{children:[Be&&ze?F.jsx(br,{addressPin:ga(A),data:j,offset:k,setOffset:$=>{ae(),le(null),C($)},bearing:re,dimensions:[Be,ze]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&F.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:K,onChange:$=>ue($.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",ce!=null&&" · 도로 평행 "+Math.round(re*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ce!=null&&F.jsx("button",{type:"button","aria-pressed":L==null,onClick:()=>q(null),children:"길 쪽"}),["북향","동향","남향","서향"].map(($,de)=>F.jsx("button",{type:"button","aria-pressed":(ce==null?re:L)===de*90,onClick:()=>q(de*90),children:$},$))]}),Se&&F.jsx("small",{className:"ns-street",children:Se}),S&&ce==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",re,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:re,onChange:$=>q(+$.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),Ae("계절",{now:"현재",...pr},D,$=>{B($),le(null)}),Ae("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},N,W),F.jsx("b",{children:"날씨"}),Ae("날씨",eo,we?"":_,$=>{V($),le(null)}),we&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[eo[we.weather]," · ",we.temperature," °C · 풍속 ",we.wind," m/s"]}),F.jsxs("small",{children:[we.time.replace("T"," ")," 한국 시각부터 ",we.periodHours,"시간 예보 · 강수량 ",we.precipitation,"mm"]}),to(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",A?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",K&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),xe&&H?.data===j&&K&&H.bearing===re&&H.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",xe.buildings,"개",xe.illustrated?" · 대장 면적 기반 배치 추정 "+xe.illustrated+"개":""," · 겹친 윤곽 ",xe.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",xe.cutRoads,"곳",xe.cutBridges?" · 교량 "+xe.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{me(),x(Ln),i(null),h(""),W("now"),B("now"),V("clear"),l(Y()?.light()),c()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!G,onClick:ke,children:"3D에 적용"})]})]})]})}function yr(e,t,s,n){if(!(n>0))return[];const i=e.filter(f=>f.jimok==="과"&&f.points?.length>=3).map(f=>({a:f,d:He(f,t,!0)})).filter(f=>f.d<s*s).sort((f,c)=>f.d-c.d),a=[];let r=3200;for(const{a:f}of i){const[c,o]=ds(f.points),l=Math.hypot(c,o),u=c/l,d=o/l,h=([g,k])=>g*u+k*d,m=([g,k])=>k*u-g*d,p=g=>{const k=f.points.map(g),C=Math.min(...k),A=Math.max(...k);return[(C+A)/2,(A-C)/2]},[v,x]=p(h),[y,b]=p(m),w=Math.max(1.3-x,h(t)-v-s),M=Math.min(x-1.3,h(t)-v+s),z=Math.max(1.3-b,m(t)-y-s),S=Math.min(b-1.3,m(t)-y+s);for(let g=Math.ceil(w/5);g<=M/5&&r>0;g++)for(let k=Math.ceil(z/4);k<=S/4&&r>0;k++,r--){const C=[u*(v+g*5)-d*(y+k*4),d*(v+g*5)+u*(y+k*4)],A=Math.hypot(C[0]-t[0],C[1]-t[1]);if(A>s)continue;const U=xa(f.points,C,!0);!U.inside||U.min<1.69||f.holes?.some(j=>{const D=xa(j,C,!0);return D.inside||D.min<1.69})||a.push({p:C,d:A})}if(!r)break}return a.sort((f,c)=>f.d-c.d).slice(0,n*5).map(f=>f.p)}const bs=14,Lt=34,no=135,hn=1.24,ys=e=>e/2+(e<=6?2.1:4.6);function _o(e,t,s,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Lt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let r=2;r<=Lt-2;r++){const f=r/Lt,c=s(e.en.map((o,l)=>o+(t.en[l]-o)*f),1.14);if(!c||e.top+(t.top-e.top)*f-2.48*f*(1-f)-c.y<5)return}const a=new $e(0,1,0);for(let r=0;r<e.studs.length;r++){const f=e.studs[r],c=t.studs[r];let o=new $e(f[0],e.top,f[2]);for(let l=1;l<=i;l++){const u=l/i,d=new $e(f[0]+(c[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(c[2]-f[2])*u),h=d.clone().sub(o),m=h.length(),p=new ni().setFromUnitVectors(a,h.normalize()),v=d.clone().lerp(o,.5);n.push([v.x,v.y,v.z,.032,m,.032,0,2698545,!1,p]),o=d}}return!0}const zn=(e,t)=>e[0]-t[0]||e[1]-t[1],Dt=e=>e[0]+","+e[1],wr=(e,t,s)=>{const n=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1];return n*a+i*r>0&&Math.abs(n*r-i*a)<1e-7},Mr=Math.tan(Math.PI/8);function Vo(e,t,s){const n=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1],f=n*a+i*r;return f>0&&Math.abs(n*r-i*a)<=f*Mr}const kr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function No(e){return ws(e)}const Sr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function zr(e,t){return!Sr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function Cr(e){if(e.roads.length<2)return e;const t=new Map;if(ws(e.roads,t,e.full?.roads),!t.size)return e;function s(i){const a=new Set,r=[];for(const f of i){const c=t.get(f);c?a.has(c)||(a.add(c),r.push(c)):r.push(f)}return r}const n={...e,roads:s(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:s(e.full.roads)}),n}function ws(e,t,s){const n=[],i=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of c.points){const d=o.at(-1);(!d||zn(d,u))&&o.push(u)}if(o.length<2)continue;const l={...c,points:o,sourceRoad:c};n.push(l);for(const u of[0,o.length-1]){const d=Dt(o[u]);i.has(d)||i.set(d,[]),i.get(d).push({row:l,i:u})}}for(const{points:c}of n)for(let o=1;o<c.length-1;o++)i.delete(Dt(c[o]));if(s&&s.length>e.length){const c=new Set(e);for(const o of s)if(!c.has(o))for(const l of o.points)i.get(Dt(l))?.some(u=>u.row.bridge)&&i.delete(Dt(l))}const a=new Map;for(const c of i.values()){if(c.length!==2)continue;const[o,l]=c;if(o.row===l.row||!kr(o.row,l.row)||t&&!zr(o.row,l.row))continue;const u=({row:d,i:h})=>d.points[h?h-1:1];Vo(u(o),o.row.points[o.i],u(l))&&a.set(Dt(o.row.points[o.i]),c)}const r=new Set,f=[];for(const c of n){if(r.has(c))continue;const o=a.has(Dt(c.points[0]));if(o&&a.has(Dt(c.points.at(-1)))||t&&!o&&!a.has(Dt(c.points.at(-1))))continue;const l=[];let u=c,d=o;const h=[];for(;u&&!r.has(u);){r.add(u),l.push(u.sourceRoad);const p=d?u.points.slice().reverse():u.points;for(const x of p){const y=h.at(-1),b=h.at(-2);y&&!zn(y,x)||(b&&wr(b,y,x)&&Math.hypot(x[0]-b[0],x[1]-b[1])<2e3&&h.pop(),h.push(x))}const v=a.get(Dt(p.at(-1)))?.find(x=>x.row!==u);u=v?.row,d=!!v?.i}zn(h[0],h.at(-1))>0&&h.reverse();const m={...c.sourceRoad,points:h};if(t){if(l.length>1)for(const p of l)t.set(p,m)}else f.push(m)}if(!t){for(const c of n)r.has(c)||f.push(c.sourceRoad);return f.sort((c,o)=>zn(c.points[0],o.points[0])||zn(c.points.at(-1),o.points.at(-1))||c.width-o.width)}}function Ar(e){if(!e.some(i=>i[8]))return new Eo;const t=new Eo(1,1,1,4,1,4),s=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),r=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(r));if(!f)continue;const c=Math.hypot(a,r);s.setX(i,f*a/c),s.setZ(i,f*r/c),n.getY(i)||n.setXYZ(i,a/c,0,r/c)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[n],t}function Ms(e,t,{e:s,s:n}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),r=e.get(s.line)||[];for(const f of[-1,1]){const c=n+f*s.r/i,o=Math.min(1.5,.38*s.r);c<-o||c>t.length+o||r.push({c:t,side:f,at:c,half:a})}r.length&&e.set(s.line,r)}function jr(e,t,s,n){if(!t?.length)return[];const{a:i,b:a,normalA:r,normalB:f,side:c,width:o}=e,l=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(b,w=l)=>b.map((M,z)=>M-c*(o/2+.15)*w[z]),d=u(i,r),h=u(a,f),[m,p]=s(d),[v,x]=s(h),y=[];for(const b of t){if(b.side!==c)continue;const{c:w,at:M,half:z}=b,S=(v-m)*w.dz-(x-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(v-m,x-p)||Math.abs(S)<.01)continue;const g=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(v-m)*g)*w.dx+(p-w.z+(x-p)*g)*w.dz;if(Math.abs(k-M)>1.6)continue;const C=g*n,A=z*n/Math.abs(S);if(C+A+1.2<0||C-A-1.2>n)continue;const U=d.map((B,N)=>B+(h[N]-B)*g),j=(h[0]-d[0])/n,D=(h[1]-d[1])/n;y.push({lo:C-A,hi:C+A,point:U,tx:j,tz:D})}return y}function Ur(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:n,hi:i,point:a,tx:r,tz:f})=>{if(t<=n-1.2||t>=i+1.2)return!1;const c=Math.hypot(r,f);for(let o=1;o<e.points.length;o++){const[l,u]=e.points[o-1],d=e.points[o][0]-l,h=e.points[o][1]-u,m=d*f-h*r;if(!m||Math.abs(m)<.5*c*Math.hypot(d,h))continue;const p=((a[0]-l)*f-(a[1]-u)*r)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const v=((a[0]-l)*h-(a[1]-u)*d)/m;if(Math.abs(v)<=(i-n)/2)return!0}return!1})}function Pr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const r of[i-1.2,i,a,a+1.2])r>.001&&r<t-.001&&s.push(r);function n(i){let a=0;for(const{lo:r,hi:f}of e)a=Math.max(a,1-Math.max(r-i,i-f,0)/1.2);return a}return{rows:s,depth:n}}const Ie=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Br=new Set(["school","university","kindergarten","college"]),Rr=new Set(["civic","government","public","hospital","train_station"]),Dr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),ks=new Set(["greenhouse","glasshouse"]),Ss=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),zs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Cs=new Set(["retail","supermarket","commercial","office","hotel"]),To=new Set(["factory","industrial","manufacture"]),Wo=new Set(["warehouse","hangar","shed"]);function As(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,n=e.length-1;s<e.length;n=s++)t=Math.max(t,Math.hypot(e[s][0]-e[n][0],e[s][1]-e[n][1]));return{area:Math.abs(Xt(e))/2,span:t}}function js(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let n=0,i=0,a=0,r=0,f=e.shops?.length||0,c=0,o=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=As(d?.points),v=Number(d?.height)||0,x=Number(d?.floors||d?.levels||d?.housingFloors)||0,y=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(b=>He(b,d.points[0],!0)===0);(v>=16||x>=5)&&c++,d?.industrial===!0||To.has(h)||Wo.has(h)||!d?.residential&&(y||!h&&x<=3&&(!v||v<=15)&&(p>=20&&m>=240||(x===1||!x&&v>0&&v<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(n++,i+=m,o+=m):ks.has(h)||Ss.has(h)?(a++,o+=m):zs.has(h)||d?.residential&&x>0&&x<=3?(r++,o+=m):Cs.has(h)?(f++,o+=m):(d?.residential||h==="apartments")&&(o+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&n>=1||n>=3&&(n>=(r+f)*.35||i>=o*.4)||n>=2&&i>=1400&&f<=3&&c<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&r>=1)&&c<=2&&f<4?"rural":t.length>=3||f>0||c>0?"urban":null}function Ir(e,t,s){const n=e.points;if(!s?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([r,f],[c,o])=>[r+c/n.length,f+o/n.length],[0,0]);if(!s.some(r=>He(r,i,!0)===0&&n.every(([f,c])=>He(r,[.8*f+.2*i[0],.8*c+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:r,area:f}=As(n),c=f/r;if(r>=22&&c>=4&&c<=10&&r>=3.5*c&&n.every(([o,l],u)=>{const[d,h]=n[(u+1)%4],[m,p]=n[(u+3)%4];return Math.abs((d-o)*(m-o)+(h-l)*(p-l))<.06*f}))return Ie.greenhouse}return Ie.barn}function Fr(e,t,{kind:s,levels:n,hall:i,district:a,area:r=0,span:f=0,inIndustrialZone:c=!1,crops:o}={}){const l=Ie,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return l.apartment;if(ks.has(u))return l.greenhouse;if(Ss.has(u))return l.barn;if(Dr.has(u))return l.religious;if(Br.has(u))return l.school;if(Rr.has(u))return l.civic;if(e.industrial===!0)return Wo.has(u)?l.warehouse:To.has(u)?l.factory:i>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(zs.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Cs.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return l.other;if(e.residential)return n>=5||t>=16?l.apartment:l.house;if(!c&&n===1){const d=Ir(e,t,o);if(d)return d}if(e.industrial!==!1){if(Wo.has(u))return l.warehouse;if(To.has(u))return l.factory;if(i>0&&n===1)return i>=32?l.warehouse:l.factory}return e.size?l.other:(c||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||r>=420)&&n===1?l.warehouse:l.factory:a==="rural"?n===1&&f>=17&&r>=150&&e.industrial!==!1?l.warehouse:n<=2&&t<=9?l.house:n<=4?l.shop:l.other:a==="urban"?n<=8&&t<=30?l.shop:l.other:t>=6&&t<=20&&n>=2&&n<=5&&s!==5?l.shop:l.other}const Us=new Set(["primary","secondary","tertiary"]),Ps=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Er=new Set(["asphalt","paved"]),Lr=new Set(["driveway","parking_aisle","alley"]),_r=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),oo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Un=e=>e!=null&&!["no","false","0"].includes(String(e));function Vr(e){return e.frontage===!1?!1:(Us.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Un(e.bridge)&&!Un(e.tunnel)&&!e.tracktype&&!Un(e.ramp)&&!Un(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Ps.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Oo(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function wo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?Oo(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Oo(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Nr(e){const t=[],s=new Set;for(const n of e.slice(0,650)){if(!n||s.has(n))continue;s.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(oo))continue;let a=0,r=0;for(const[o,l]of i)a+=o,r+=l;const f=Number(n.floors??n.levels??n.housingFloors)||0,c=_r.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/i.length,r/i.length,c])}return t}function Tr(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))oo(s?.point)&&t.push(s.point);return t}function Wr({a:e,dx:t,dy:s,length:n},i,a){let r=0,f=0;for(const[c,o,l]of i){const u=c-e[0],d=o-e[1],h=u*t+d*s;if(h>=-30&&h<=n+30&&Math.abs(t*d-s*u)<=60){if(++r>=3)return!0;l&&f++}}return!!(r>=2&&(f>=1||a.some(([c,o])=>{const l=c-e[0],u=o-e[1],d=l*t+u*s;return d>=-25&&d<=n+25&&Math.abs(t*u-s*l)<=48})))}function Or({line:e,a:t,dx:s,dy:n,length:i},a,r){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Lr.has(e.service)||e.surface&&!Er.has(e.surface)||a.length<6)return!1;let f=0,c=0,o=0;for(const[l,u,d]of a){const h=l-t[0],m=u-t[1],p=h*s+m*n,v=Math.abs(s*m-n*h);p>=-25&&p<=i+25&&v<=55&&(f++,d&&o++,p>=-18&&p<=i+18&&v<=36&&c++)}return!!(a.length>=10&&f>=6&&c>=3||f>=4&&c>=2&&(o>=2||r.some(([l,u])=>{const d=l-t[0],h=u-t[1],m=d*s+h*n;return m>=-25&&m<=i+25&&Math.abs(s*h-n*d)<=45})))}function Gr(e,t){const{line:s,a:n,dx:i,dy:a,length:r}=e;let f=0,c;for(const o of t){if(o.line===s||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],d=l*i+u*a,h=d+o.length*(o.dx*i+o.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(r,Math.max(d,h));if(p<=m)continue;const v=p-m<Math.min(4,.6*r,.6*o.length);if(v&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((m+p)*.5-d)/(h-d),y=i*u-a*l+x*o.length*(i*o.dy-a*o.dx),b=(s.width+o.line.width)*.5;if(Math.abs(y)<b*.55||Math.abs(y)>b+10)continue;const w=y>0?1:2;if(v){const M=c;if(c={q:o,side:w,span:p-m},!M||M.side!==w||M.q.line!==o.line||M.q.index+1!==o.index||M.q.dx*o.dx+M.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||M.span+p-m<r-1e-8)continue}f|=w}return f}function Hr(e,t,s){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=s*i;(n<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function qr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Nr(t),n=Tr(e.shops),i=js(e)==="urban",a=[],r=[];let f=2048;const c=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!Vr(u)||!Array.isArray(u.points))continue;const d=wo(u,1),h=wo(u,-1),m=d!==null||h!==null;(d||h?c:o).push({line:u,explicit:m})}for(const{line:u,explicit:d}of c.concat(o).slice(0,130)){const h=Un(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],v=u.points[m];if(!oo(p)||!oo(v))continue;const x=v[0]-p[0],y=v[1]-p[1],b=Math.hypot(x,y);b>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:v,dx:x/b,dy:y/b,length:b})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:v,explicit:x}=u,y=d.lanes>=4&&d.width>=10&&(Ps.has(d.surface)||!d.surface&&i),b=Us.has(d.roadClass)&&d.width>=5&&(y||Wr(u,s,n)),w=i&&Or(u,s,n);if(!x&&!b&&!w)continue;const M=Gr(u,a),z=d.width>=10||d.lanes>=4?2.4:!x&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||wo(d,S)===!1)continue;const g=Oo(d,S)??z,k=S*(d.width*.5+g*.5+.15),C=([j,D])=>[j-v*k,D+p*k],A={a:C(h),b:C(m),width:g,owner:d,side:S},U=l.get(S);if(U?.line===d&&Hr(U,{...u,edge:A},k),l.set(S,{...u,edge:A}),r.push(A),r.length===384)return r}}return r}const Sa=e=>Number.isFinite(e)&&Math.abs(e)<=Mt+.01,Xr=e=>Array.isArray(e)&&e.length===2&&Sa(e[0])&&Sa(e[1]),ia=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Xr),Mo=e=>ia(e,3)&&Math.abs(Xt(e))>2,ko=(e,t)=>Array.isArray(e)?e.slice(0,t):[],ao=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Go=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Yr({latitude:e,longitude:t}={}){const s=[[0,-Mt],[0,Mt],[1,-Mt],[1,Mt]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,r=(t+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;s.push([0,(Math.round(r)-r)*a],[1,(f-Math.round(f))*a])}return(n,i)=>s.some(([a,r])=>Math.abs(n[a]-r)<.05&&Math.abs(i[a]-r)<.05)}function Zn(e,t,s,n){const i=ao(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,r=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*r,c=u=>(u[0]-t[0])*r-(u[1]-t[1])*a,o=f(e.a),l=f(e.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=i+1.5&&Math.abs(o-l)>=.96*ao(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=n}function Kr(e,t,s,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(!["wall","fence"].includes(r.kind))continue;const f=Go(r.a,r.b,.5);for(const c of s){const o=c.points;if(a-=o.length,a<0)return;if(c.holes?.length||!o.some((d,h)=>{const m=o[(h+1)%o.length];return!n(d,m)&&Zn(r,d,m,8)}))continue;const l=He(c,f,!0);if(l<.25||l>64)continue;i.every(d=>!ia(d?.points,2)||(a-=d.points.length,a<0)?!1:He(d,f,!1)>(Math.sqrt(l)+(d.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function $r(e){const t=[],s=Yr(e?.origin||{}),n=new Set;let i=1600;function a(o,l,u,d=!1,h,m=!1,p=!1){const v=ao(o,l);if(v<.5||v>i||t.length>=160||s(o,l))return;const x=[o,l].map(y=>y.map(b=>Math.round(b*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),i-=v,t.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const o of ko(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!ia(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],d=o.points[l];if(s(u,d)||t.some(h=>Zn(h,u,d,1.6)||Zn({a:u,b:d},h.a,h.b,1.6)))continue}if(a(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=ko(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Mo(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Xt(o.points))>=240});if(!r.length)return t;if(!e.estates?.length)return Kr(e,t,r,s),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let c=5e5;for(const o of ko(e.estates,20)){if(!Mo(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Mo))continue;const d=u.reduce((m,p)=>m+p.length,l.length),h=m=>(c-=d,c>=0&&He(o,m,!0)===0);if(!r.some(m=>m.points.every(h))){if(c<0)break;continue}for(let m=0;m<l.length;m++){const p=l[m],v=l[(m+1)%l.length],x=ao(p,v);if(s(p,v))continue;for(const g of f)!g.residential&&Zn(g,p,v,1.5)&&(g.residential=!0);if(x<6||t.length>=160||i<.5)continue;const y=(v[0]-p[0])/x,b=(v[1]-p[1])/x,w=g=>(g[0]-p[0])*y+(g[1]-p[1])*b,M=g=>Math.abs((g[0]-p[0])*b-(g[1]-p[1])*y)<1.5;if(t.some(g=>M(g.a)&&M(g.b)&&Math.min(w(g.a),w(g.b))<x&&Math.max(w(g.a),w(g.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let g=0;g<z&&(a(Go(p,v,g/z+S),Go(p,v,(g+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));g++);}}return t}const Zr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),za=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Ca=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Jr(e,t,s,n,i,a){const r=a*a;for(const f of e){const c=f.b[0]-f.a[0],o=f.b[1]-f.a[1],l=Math.hypot(c,o);if(l<.4||Math.abs((c*n+o*i)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*c+(s-f.a[1])*o)/(l*l))),d=f.a[0]+c*u-t,h=f.a[1]+o*u-s;if(d*d+h*h<=r)return!0}return!1}function Qr(e,t,s,n,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const r=a.b[0]-a.a[0],f=a.b[1]-a.a[1],c=r*r+f*f;if(c<.01)continue;const o=((n-a.a[0])*r+(i-a.a[1])*f)/c;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function el(e,t,s=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let r=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||r<4)break;if(!f||f.bridge||f.tunnel||!Zr.has(f.roadClass)||za.has(f.highway)||za.has(f.subclass))continue;const c=Number(f.width);if(!Number.isFinite(c)||c<3.5||c>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=c*.5;for(let l=1;l<f.points.length&&a.length<96&&r>=4;l++){const u=f.points[l-1],d=f.points[l];if(!Ca(u)||!Ca(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const v=h/p,x=m/p,y=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const w=-x*b,M=v*b,z=[];for(let S=0;S<y;S++){const g=S/y,k=(S+1)/y,C=(g+k)*.5,A=u[0]+h*C,U=u[1]+m*C;if(Math.max(Math.abs(A),Math.abs(U))>Mt-4)continue;const j=Qr(s,f,b,A,U),D=i(A+w*o,U+M*o),B=i(A+w*(o+j+4.5),U+M*(o+j+4.5)),N=i(A+w*(o+j+9),U+M*(o+j+9));if(![D,B,N].every(Number.isFinite))continue;const W=N-D,_=B-D;let V=null,L=0,q=0;if(W>=2&&_>=.65?(V="retaining",L=o+(j>0?j+.42:.52),q=Math.min(4.2,Math.max(2,Math.round(W*10)/10))):W<=-2&&_<=-.65&&j===0&&(V="guardrail",L=o+.36,q=.83),!V)continue;const K=A+w*L,ue=U+M*L;if(Jr(n,K,ue,v,x,2.4))continue;const ce=z[z.length-1];ce&&ce.kind===V&&Math.abs(ce.offsetDist-L)<.35&&Math.abs(ce.t1-g)<1e-6?(ce.t1=k,ce.height=Math.max(ce.height,q)):z.push({t0:g,t1:k,kind:V,offsetDist:L,height:q})}for(const S of z){if(a.length>=96||r<4)break;const g=(S.t1-S.t0)*p;if(g<4)continue;const k=Math.min(g,r),C=S.t0+k/p,A=[u[0]+h*S.t0+w*S.offsetDist,u[1]+m*S.t0+M*S.offsetDist],U=[u[0]+h*C+w*S.offsetDist,u[1]+m*C+M*S.offsetDist];r-=k,a.push({a:A,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function Bs(e,t,s,n,i=[0,0],a,r=null){const f=qr(e),c=$r(e),o=[],l=r?el(e,r,f,c):[];if(!f.length&&!c.length&&!l.length)return o;const u=(g,k)=>g&&g[0]*g[0]+g[1]*g[1]>4/3?Math.hypot(...g)*(k/2+.15):0,d=f.reduce((g,k)=>Math.max(g,k.width*.5+.75,u(k.normalA,k.width),u(k.normalB,k.width)),2),h=new Map,m=g=>Math.floor(g/14),p=e.full||e;let v=42e3,x=12e5;function y(g,k,C=!1,A=!1,U=!1,j=!1){const D=g.points;if(!D?.length)return;let B=1/0,N=1/0,W=-1/0,_=-1/0;for(const[q,K]of D)B=Math.min(B,q),W=Math.max(W,q),N=Math.min(N,K),_=Math.max(_,K);const V=k+d,L={row:g,r:k,closed:C,gate:A,building:U,road:j,cost:D.length+(g.holes||[]).reduce((q,K)=>q+K.length,0)};for(let q=m(B-V);q<=m(W+V);q++)for(let K=m(N-V);K<=m(_+V);K++){if(--v<0)return;const ue=q*100+K;h.has(ue)||h.set(ue,[]),h.get(ue).push(L)}}for(const g of p.roads||[])g.bridge||y(g,Math.min(20,g.width/2||2.5)+.33,!1,!1,!1,!0);for(const g of p.buildings||[])y(g,.32,!0,!1,!0);for(const g of e.extra||[])y(g,.32,!0,!1,!0);for(const g of p.land||[])["water","beach"].includes(g.kind)&&y(g,.3,!0);for(const g of e.gates||[])y({points:[g]},2.5,!1,!0);const b=new Set;for(const g of e.roads||[])!g.bridge&&He(g,i,!1)<(g.width/2)**2&&b.add(g);const w=(g,k,C,A,U,j=!1,D="walk",B=k)=>{const[N,W]=t(g);if(Math.max(Math.abs(g[0]),Math.abs(g[1]))+k>Mt||aa(e,g)||!b.has(C)&&Math.abs(N)<s/2+k+1&&Math.abs(W)<n/2+k+1)return!1;const _=D==="guardrail"||D==="retaining";for(const{row:V,r:L,closed:q,gate:K,building:ue,road:ce,cost:re}of h.get(m(g[0])*100+m(g[1]))||[]){if(V===C||K&&D==="walk"||j&&ue)continue;if((x-=re)<0)return!1;const Se=K?(V.points[0][0]-g[0])**2+(V.points[0][1]-g[1])**2:He(V,g,q),we=_&&ce?Math.max(.5,L-.33+B+.08):L+k;if(Se<we*we&&!(U.length&&Ur(V,A,U)))return!1}return!0},M=(g,k,C,A,U,j,D,B)=>{if(w(g,k,j,D,B))return C;if(!w(g,k,j,D,B,!0))return 0;const N=g[0]-A*(C*.5+.15),W=g[1]-U*(C*.5+.15),_=(h.get(m(g[0])*100+m(g[1]))||[]).filter(L=>L.building);for(const L of _)if((x-=L.cost)<0||He(L.row,[N,W],!0)<.22*.22)return 0;const V=[C,1.5,1.15,.85].filter((L,q,K)=>L<=C&&(q===0||K[q-1]-L>.05));e:for(const L of V){const q=(L+.15)*.5,K=N+A*q,ue=W+U*q;for(const ce of _){if((x-=ce.cost)<0)return 0;if(He(ce.row,[K,ue],!0)<(q+.12)**2)continue e}return L}return 0};let z=9e3;function S(g){const{a:k,b:C,owner:A,kind:U="walk",residential:j,side:D,normalA:B,normalB:N}=g,W=g.width??(U==="hedge"?.76:j?.5:.24),_=C[0]-k[0],V=C[1]-k[1],L=Math.hypot(_,V);if(!(L>.05))return;const q=Math.ceil(L/1.25),K=J=>[k[0]+_*J/q,k[1]+V*J/q],ue=U==="walk"?-V/L*(D||1):0,ce=U==="walk"?_/L*(D||1):0,re=U==="walk"&&A?jr(g,a?.get(A),t,L):[],Se=Math.hypot(W/2,L/(2*q)),we=u(B,W),le=u(N,W),Re=we&&!w(k,we,A,0,re,!1,U,W/2),se=le&&!w(C,le,A,L,re,!1,U,W/2);let G=-1,E=W;for(let J=0;J<=q;J++){if(--z<0||x<0||v<0||o.length>=420)return;const H=J<q&&!(J===0&&Re)&&!(J===q-1&&se)?U==="walk"?M(K(J+.5),Se,W,ue,ce,A,(J+.5)*L/q,re):w(K(J+.5),Se,A,(J+.5)*L/q,re,!1,U,W/2)?W:0:0;if(H>0)G<0?(G=J,E=H):H<E&&(E=H);else if(G>=0){if((J-G)*L/q>=Math.min(L,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const be={a:K(G),b:K(J),kind:U,width:W,...g.height!=null?{height:g.height}:{},...g.agri?{agri:!0}:{},...g.stone?{stone:!0}:{},residential:j,side:D,dropA:G>0,dropB:J<q,...U==="walk"&&E<W-1e-6?{backLimit:E-W*.5}:{},normalA:G===0?B:null,normalB:J===q?N:null},xe=G*L/q;if(re.length&&(be.bands=re.filter(Pe=>Pe.hi+1.2>xe&&Pe.lo-1.2<J*L/q).map(Pe=>({lo:Pe.lo-xe,hi:Pe.hi-xe}))),U==="walk"&&(be.normalA||be.normalB)){const Pe=O=>O?(_*O[0]+V*O[1])/L:0,Me=D*(Pe(be.normalB)-Pe(be.normalA)),X=(J-G)*L/q,Q=be.backLimit??W/2;X+Math.min((-W/2-.15)*Me,Q*Me)>.001?o.push(be):Me<0&&be.dropA!==be.dropB&&!be.bands?.length&&(be.backLimit=Math.min(Q,(X-.02)/-Me),o.push(be))}else o.push(be)}G=-1,E=W}}}for(const g of f)S(g);for(const{a:g,b:k,width:C}of o)y({points:[g,k]},C/2);for(const g of c)S(g);for(const g of l)S(g);return o}const So=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Aa(e,t){const s=[],n=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.25))continue;let f=0;for(let c=1;c<a.points.length;c++){const[o,l]=a.points[c-1],[u,d]=a.points[c],h=Math.hypot(u-o,d-l);h<.01||(s.push({line:a,x:o,z:l,u,v:d,start:f,length:h,r,dx:(u-o)/h,dz:(d-l)/h,left:Math.min(o,u)-r,right:Math.max(o,u)+r,low:Math.min(l,d)-r,high:Math.max(l,d)+r}),f+=h)}}function i(a,r,f,c,o){const l=a.r>=So(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(r,a.length)),d=(f.r+a.r*o+.55)/c,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([m,p]),t.set(a.line,x)}if(!l)return;const v=n.get(a.line)||[];if(d>18){let x=Math.max(-r,-d),y=Math.min(a.length-r,d);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const w=(a.x+r*a.dx-f.x)*f.dx+(a.z+r*a.dz-f.z)*f.dz,M=a.r*c+.55,z=(-M-w)/b,S=(f.length+M-w)/b,g=(-.55-w)*b,k=(f.length+.55-w)*b,C=(f.r+.55)*c;x=Math.max(x,Math.min(z,S),Math.min(g,k)-C),y=Math.min(y,Math.max(z,S),Math.max(g,k)+C)}y>x&&(m=Math.min(m,a.start+r+x),p=Math.max(p,a.start+r+y))}v.push([m,p]),n.set(a.line,v)}s.sort((a,r)=>a.left-r.left);for(let a=0;a<s.length;a++){const r=s[a];for(let f=a+1;f<s.length&&s[f].left<=r.right;f++){const c=s[f];if(r.line===c.line||r.high<c.low||r.low>c.high||r.r<So(r.line)&&c.r<So(c.line)&&!t||r.line.bridge===!0!=(c.line.bridge===!0))continue;const o=r.dx*c.dz-r.dz*c.dx,l=Math.abs(o);if(l<.14)continue;const u=c.x-r.x,d=c.z-r.z,h=(u*c.dz-d*c.dx)/o,m=(u*r.dz-d*r.dx)/o,p=c.r+(r.line.roadClass&&c.line.roadClass?1.2:0),v=r.r+(r.line.roadClass&&c.line.roadClass?1.2:0);if(h<-p||h>r.length+p||m<-v||m>c.length+v)continue;const x=Math.abs(r.dx*c.dx+r.dz*c.dz);i(r,h,c,l,x),i(c,m,r,l,x)}}for(const a of n.values())a.sort((r,f)=>r[0]-f[0]);return n}const Ho=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),tl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function nl(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const r=(a?.width||0)/2;if(!(!a||a.bridge===!0||Ho.has(a.roadClass)||!(r>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[c,o]=a.points[f-1],[l,u]=a.points[f],d=Math.hypot(l-c,u-o);d<.05||s.push({line:a,x:c,y:o,dx:(l-c)/d,dy:(u-o)/d,len:d,r})}}if(!s.length)return e;let n=!1;const i=e.map(a=>{const r=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Ho.has(a.roadClass)||!(f>=1.25)||!Array.isArray(r)||r.length<2)return a;let c=null;for(const l of[0,r.length-1]){const u=r[l],d=r[l===0?1:l-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const v=h/p,x=m/p;let y=!1,b=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,g=M.y+M.dy*z,k=Math.hypot(S-u[0],g-u[1]);if(k<=.05){y=!0;break}if(k>M.r+1.8)continue;const C=v*M.dy-x*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],j=M.y-u[1],D=(U*M.dy-j*M.dx)/C,B=(U*x-j*v)/C,N=M.r+Math.max(2.4,f*.8);if(D<=0||D>N||B<-.8||B>M.len+.8)continue;const W=Math.max(0,Math.min(M.len,B)),_=D+Math.abs(B-W);_<w&&(w=_,b=[M.x+M.dx*W,M.y+M.dy*W])}!y&&b&&(c??=r.map(M=>[M[0],M[1]]),c[l]=b)}if(!c)return a;n=!0;const o={...a,points:c};return t?.set(a,o),o});return n?i:e}function ol(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const c=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Ho.has(f.roadClass)||tl.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(c>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let l=1;l<o.length;l++){const[u,d]=o[l-1],[h,m]=o[l],p=Math.hypot(h-u,m-d);p>=1.2&&s.push({line:f,x:u,z:d,u:h,v:m,len:p,r:c,dx:(h-u)/p,dz:(m-d)/p})}}if(s.length<2)return[];const n=new Map,i=72;let a=null;for(let f=0;f<s.length;f++){const c=s[f];for(let o=f+1;o<s.length;o++){const l=s[o];if(c.line===l.line)continue;const u=c.dx*l.dz-c.dz*l.dx;if(Math.abs(u)<.32)continue;const h=l.x-c.x,m=l.z-c.z,p=(h*l.dz-m*l.dx)/u,v=(h*c.dz-m*c.dx)/u;if(p<-l.r*.6||p>c.len+l.r*.6||v<-c.r*.6||v>l.len+c.r*.6)continue;const x=c.x+c.dx*Math.max(0,Math.min(c.len,p)),y=c.z+c.dz*Math.max(0,Math.min(c.len,p)),b=x*x+y*y;if(a&&b>a.distance)continue;const w=Math.round(x*2)+":"+Math.round(y*2);let M=n.get(w);const z=[];if(p>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:p}),c.len-p>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-p}),v>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:v}),l.len-v>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-v}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,g)=>S.ang-g.ang);for(let S=0;S<z.length;S++){const g=z[S],k=z[(S+1)%z.length];if(g.line===k.line)continue;let C=k.ang-g.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const A=Math.round(g.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(A))continue;const U=Math.sin(C),j=Math.cos(C),D=(k.r+g.r*j)/U,B=(g.r+k.r*j)/U,N=Math.min(4.6,Math.max(1.8,Math.min(g.r,k.r)*.9)),W=N/Math.tan(C/2);if(D+W>g.avail+1.2||B+W>k.avail+1.2)continue;if(!M&&(M={centre:w,distance:b,corners:new Map},n.set(w,M),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const H of n.values())(!a||H.distance>a.distance)&&(a=H);const _=[-g.dz,g.dx],V=x+g.dx*D+_[0]*g.r,L=y+g.dz*D+_[1]*g.r,q=V+g.dx*W,K=L+g.dz*W,ue=V+k.dx*W,ce=L+k.dz*W,re=q+_[0]*N,Se=K+_[1]*N,we=Math.atan2(K-Se,q-re);let le=Math.atan2(ce-Se,ue-re)-we;for(;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;const Re=4,se=[];for(let H=0;H<=Re;H++){const be=we+le*H/Re;se.push([re+Math.cos(be)*N,Se+Math.sin(be)*N])}const G=V+(x-V)*.12,E=L+(y-L)*.12,J=g.r<=k.r?g.line:k.line,ye=[];for(let H=0;H<Re;H++)ye.push([[G,.1192,E],[se[H][0],.1192,se[H][1]],[se[H+1][0],.1192,se[H+1][1]]]);M.corners.set(A,{line:J,tris:ye})}}}}const r=[];for(const f of[...n.values()].sort((c,o)=>c.distance-o.distance))if(r.length+f.corners.size<=i&&r.push(...f.corners.values()),r.length===i)break;return r}function Rs(e,t,s){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,r]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),c=Math.min(1,(r-t)/s);c<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=c:n.push([Math.max(i,f),c,0]),i=c)}return i<1&&n.push([i,1,1]),n}function Ds(e,t){const s=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],r=e[n-1],f=e[n+1],c=i-r[0],o=a-r[1],l=f[0]-i,u=f[1]-a,d=Math.hypot(c,o),h=Math.hypot(l,u);if(Math.min(d,h)<.01)continue;const m=1+(c*l+o*u)/(d*h);m<.5||t*Math.abs(c*u-o*l)/(d*h*m)>.45*Math.min(d,h)||(s[n]=[(o/d+u/h)/m,-(c/d+l/h)/m])}return s}const al=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Is(e,t,s){const n=e.points;if(e.bridge||!al.has(e.roadClass)||n.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const r=[n[0]];let f=0;for(let c=1;c<n.length-1;c++){const o=n[c],[l,u]=o,d=l-n[c-1][0],h=u-n[c-1][1],m=n[c+1][0]-l,p=n[c+1][1]-u,v=Math.hypot(d,h),x=Math.hypot(m,p);f+=v;const y=Math.atan2(d*p-h*m,d*m+h*p),b=Math.abs(y);if(b<.045||b>1.96||Math.min(v,x)<.85){r.push(o);continue}const w=Math.tan(b/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(v,x)/w,Math.min(3.4,i*.29)/(1-Math.cos(b/2))),z=M*w,S=Math.max(3,Math.ceil(b/.063));if(M<a+3.2||S>s.left||t?.some(([j,D])=>j<f+z&&D>f-z)){r.push(o);continue}const g=d/v,k=h/v,C=Math.sign(y),A=l-g*z,U=u-k*z;r.push([A,U]);for(let j=1;j<S;j++){const D=b*j/S,B=M*Math.sin(D),N=C*M*(1-Math.cos(D));r.push([A+g*B-k*N,U+k*B+g*N])}r.push([l+z*m/x,u+z*p/x]),s.left-=S}return r.push(n.at(-1)),r.length===n.length?e:{...e,points:r}}function qo(e){const t=Cr(e),s=new Map,n=nl(t.roads,s),i=n===t.roads?t:{...t,roads:n},a=new Map,r=Aa(i.roads,a),f={left:640},c=i.roads.map((l,u)=>{const d=Is(l,a.get(l),f);return d!==l&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:r};const o={...t,roads:c};return t.full&&(o.full={...t.full,roads:t.full.roads.map(l=>s.get(l)||l)}),{visual:o,junctions:Aa(c)}}const Gt=1024,ut=Gt/2;let sl,il;function ja(e=!1){const t=new Uint8Array(Gt*Gt*4);let s=3417;const n=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(l,u,d,h,m,p){const v=Math.cos(m),x=Math.sin(m),y=Math.ceil(Math.abs(v*d)+Math.abs(x*h)),b=Math.ceil(Math.abs(x*d)+Math.abs(v*h)),w=1/(d*d),M=1/(h*h);for(let z=Math.max(4,Math.floor(u)-b);z<=Math.min(ut-5,u+b);z++){const S=z-u;for(let g=Math.max(4,Math.floor(l)-y);g<=Math.min(ut-5,l+y);g++){const k=g-l,C=v*k+x*S,A=v*S-x*k;if(C*C*w+A*A*M>1||e&&p&&!a&&Math.abs(A)>h*(1-C*C*w))continue;const U=(r+z*Gt+g)*4;p&&z>(a?54:88)?(t[U]=Math.min(225,e?p*(A>0?1.18:.71):Math.max(t[U],p*(A>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},c=function(l,u,d,h,m,p){const v=Math.cos(d)*h,x=Math.sin(d)*h;if(f(l+v*.5,u+x*.5,h*.56,m,d,0),l+=v,u+=x,p>0){const y=(n()-.5)*.52+(Math.PI/2-d)*.28;for(let b=-1;b<=1;b++){const w=d+y+b*(.48+n()*.6),M=b===0?.75+n()*.12:.55+n()*.24;c(l-b*b*v*.19,u-b*b*x*.19,w,h*M,m*.7,p-1)}}if(p<=2){const y=76+n()*66+.035*u;for(let b=0;b<(p?9:19);b++){const w=n()*6.283,M=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;f(l+Math.cos(w)*M,u+Math.sin(w)*M,z,z*(.34+.28*n()),w+n()*.8,y*(.58+n()*.58))}}},o=function(l,u,d,h,m,p){const v=Math.cos(d)*h,x=Math.sin(d)*h;f(l+v*.5,u+x*.5,h*.55,m,d,0);const y=l+v,b=u+x;if(p>0){const w=p>=3?3:2;for(let M=0;M<w;M++){const z=(M+.35)/w,S=l+v*z,g=u+x*z;for(const k of[-1,1]){const C=d+k*(.72+.28*n())+(n()-.5)*.18;o(S,g,C,h*(.54-.12*z)*(1+.18*n()),m*.66,p-1)}}o(y,b,d+(n()-.5)*.16,h*(.64+.1*n()),m*.72,p-1)}if(p<=2){const w=68+n()*58+.032*b,M=p?14:26;for(let z=0;z<M;z++){const S=d+(n()-.5)*2.35,g=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;f(y+Math.cos(S)*g,b+Math.sin(S)*g,k,k*(.14+.09*n()),S,w*(.54+n()*.54))}}};const a=i>=2,r=ut*((i&1)+(i>>1)*Gt);if(e){let l=function(u,d,h,m,p){const v=Math.cos(h)*m,x=Math.sin(h)*m;if(f(u+v*.5,d+x*.5,m*.53,.9+p*1.1,h,0),p)for(let y=-1;y<=1;y++){const b=y===0?1:.54+.36*n(),w=y*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-h);l(u+v*b,d+x*b,h+w,m*(y===0?.78:.63+.15*n()),p-1)}else{const y=85+n()*100,b=a?32:11;for(let w=0;w<b;w++){const M=w/b,z=h+(w%2?1:-1)*(.45+.86*n()),S=a?13+17*n():10+11*n(),g=u+v*M+Math.cos(z)*S*.84,k=d+x*M+Math.sin(z)*S*.84;f(g,k,S,S*(a?.14:.38+.19*n()),z,y*(.65+.58*n()))}}};l(256,5,Math.PI*.5,125,4);for(const u of[-1,1])l(256,80,1.57+u*.85,108,3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{c(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])c(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!e){const l=new Float32Array(ut*ut);for(const u of[51,22,9,4]){const d=Math.ceil(ut/u)+1,h=Float32Array.from({length:d*d},()=>n()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<ut;p++){const v=p/u,x=v%1;for(let y=0;y<ut;y++){const b=y/u,w=b%1,M=Math.floor(b)+Math.floor(v)*d;l[p*ut+y]+=m*((1-x)*((1-w)*h[M]+w*h[M+1])+x*((1-w)*h[M+d]+w*h[M+d+1]))}}}for(let u=0;u<ut;u++)for(let d=0;d<ut;d++){const h=(r+u*Gt+d)*4;if(!t[h+2])continue;const m=l[u*ut+d];t[h]=Math.max(14,Math.min(225,t[h]*.66+m*1.75)),m<-51&&(t[h+2]=0)}}}return t}function Fs(e=!1){const t=e?il??=ja(!0):sl??=ja(),s=new xn(t,Gt,Gt);return s.generateMipmaps=!0,s.minFilter=nn,s.magFilter=Vt,s.needsUpdate=!0,s}const rl=new Ee(7231815),ll=new Ee(7886916),cl=[4877107,5798203,4152878,5337399].map(e=>new Ee(e)),fl=[3694395,4549955,3167542].map(e=>new Ee(e)),zo=2*Math.PI,Xo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function ul(e,t,s,n,i,a,r,f=0,c=null){const{pos:o,rgb:l,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const v=c===!0||p()<(r?.46:.24)&&c!==!1,x=v?fl:cl,y=x[Math.floor(p()*x.length)],b=v?ll:rl,w=n*(v?3.35+.75*p():2.78+.82*p()),M=a+zo*p();e.shadows.push({x:t,z:s,r:n,h:w,evergreen:v});function z(C,A,U,j,D,B,N,W,_,V,L){return o.push(t+C,f+A,s+U),u.push(j,D,B),l.push(N.r*W,N.g*W,N.b*W),d.push(_,V,L),o.length/3-1}function S(C){h.push(C,C+1,C+2,C+2,C+3,C)}const g=o.length/3,k=v?w*.82:w*.68;for(let C=0;C<6;C++){const A=M+C*zo/6,U=Math.cos(A),j=Math.sin(A);z(.072*n*U,0,.072*n*j,U,0,j,b,.52,C,0,-1),z((v?.018:.022)*n*U,k,(v?.018:.022)*n*j,U,0,j,b,.82,C,k,-1);const D=g+C*2,B=g+(C+1)%6*2;h.push(D,D+1,B,D+1,B+1,B)}for(let C=0;C<10;C++){const A=M+2.39996*C,U=Math.cos(A),j=Math.sin(A),D=C/9,B=v?w*(.18+.54*D):w*(.245+.21*D),N=v?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),W=n*Math.sqrt(Math.max(.04,1-N*N))*(v?.62*(1-.42*D):.92),_=v?Math.min(w*1.02,B+w*(.28-.08*D)+.06*w*(p()-.5)):w*(.7+.31*D+.19*(p()-.5)),V=n*N;if(C<5){const K=o.length/3;for(let ue=0;ue<3;ue++){const ce=A+zo*ue/3,re=Math.cos(ce),Se=Math.sin(ce);z(n*.042*re,B,n*.042*Se,re,0,Se,b,.66,ue,B,-1)}z(U*V*.72,B+(_-B)*.72,j*V*.72,U,0,j,b,.72,1,_,-1),h.push(K,K+1,K+3,K+1,K+2,K+3,K+2,K,K+3)}const L=(v?2:0)+Math.floor(p()*2),q=(r?.78:.86)*(.72+.28*p());S(o.length/3);for(const[K,ue]of[[-1,0],[1,0],[1,1],[-1,1]]){const ce=v&&ue>0?.52:1,re=U*V*ue-j*W*K*ce,Se=j*V*ue+U*W*K*ce,we=(L%2+.5+.496*K)*.5,le=(Math.floor(L/2)+.004+.992*ue)*.5,Re=Math.min(.92,q*(.34+.48*ue+.12*D));z(re,B+(_-B)*ue,Se,U*.82-j*K,-.12+.78*ue,j*.82+U*K,y,Re,we,le,v?1:0)}}}const Co=new Map;function dl(e,t){let s=Co.get(t);s||(s={texture:Fs(t),users:0},Co.set(t,s)),s.users++;function n(){e.removeEventListener("dispose",n),--s.users===0&&(Co.delete(t),s.texture.dispose())}return e.addEventListener("dispose",n),s.texture}function Yo(e,t,s,n,i=null){if(!s.pos.length)return;const a=new kt;for(const[o,l]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))a.setAttribute(o,new Ye(l,3));a.setIndex(s.index);const r=new en({side:on,vertexColors:!0}),f=dl(r,!!i);r.customProgramCacheKey=()=>"map-tree-sprays-v4-"+i,r.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),i&&(o.vertexShader=`attribute float treePhase; varying float variety;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase=treePhase;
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
      ${i?"varying float variety;":"const float variety=0.;"}
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=sprig.xy;
      vec3 coverage=texture2D(sprays,at,-1.15).rgb;
      float pixel=length(fwidth(at))*1024.;
      if(sprig.z< -.5){
        float ridge=at.x*17.+.75*sin(5.6*at.y+at.x*6.)+.35*sin(at.y*19.);
        float grain=sin(ridge)*sin(ridge*.63+at.y)+.52*sin(ridge*2.7+4.*at.y);
        diffuseColor.rgb*=1.+.32*grain*(1.-smoothstep(.025,.15,fwidth(at.x)));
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
      #endif`)};const c=new pt(a,r);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(c)}function hl(e,t=!1){const s=Xo();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new Ee(e?8410428:7496020),r=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(v=>new Ee(v)),f=Math.PI*2,c=e?3.08:2.68;function o([v,x,y],b,w,M,z,S,g,k,C){const A=1/Math.max(1,Math.hypot(v,y));return s.pos.push(v*A,Math.min(c,x),y*A),s.norm.push(b,w,M),s.rgb.push(z.r*S,z.g*S,z.b*S),s.uv.push(g,k,C),s.pos.length/3-1}function l([v,x,y],b,w,M){return[v+Math.cos(b)*w,x+M,y+Math.sin(b)*w]}function u(v,x,y,b,w=4){const M=Math.atan2(x[2]-v[2],x[0]-v[0]),z=Math.atan2(Math.hypot(x[2]-v[2],x[0]-v[0]),x[1]-v[1]),S=s.pos.length/3;for(let g=0;g<w;g++){const k=f*g/w,C=Math.cos(k),A=Math.sin(k),U=C*Math.cos(z)*Math.cos(M)-A*Math.sin(M),j=C*Math.cos(z)*Math.sin(M)+A*Math.cos(M),D=-C*Math.sin(z);for(const W of[v,x]){const _=W===v?y:b;o([W[0]+_*U,W[1]+_*D,W[2]+_*j],U,D,j,a,.68+W[1]*.12,g,W[1],-1)}const B=S+2*g,N=S+2*((g+1)%w);s.index.push(B,B+1,N,B+1,N+1,N)}}function d(v,x,y,b,w){const M=(e?2:0)+(i()<.5?0:1),z=r[Math.floor(i()*3)],S=c-v[1],g=l(v,x,y,Math.min(b,S*(.72+.27*i()))),k=(i()-.5)*Math.min(w*.48,Math.max(0,c-g[1])),C=s.pos.length/3;for(const[A,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=l(U?g:v,x+Math.PI/2,w*A,k*A),D=Math.cos(x)-Math.sin(x)*A*.74,B=Math.sin(x)+Math.cos(x)*A*.74,N=(.57+.69*j[1]/c)*(.67+.52*U);o(j,D,.23+.73*U,B,z,N,(M%2+.5+.494*A)*.5,(Math.floor(M/2)+.006+.988*U)*.5,e?1:0)}s.index.push(C,C+1,C+2,C,C+2,C+3)}const h=v=>[.038*Math.sin(v*6),v*c,.047*Math.sin(v*4)],m=e?t?18:29:t?12:16;let p=h(0);for(let v=0;v<m;v++){const x=v/(m-1),y=e?.22+.67*x:.235+.37*x,b=h(y),w=v*2.39996+.45*i(),M=U=>.065*Math.pow(1-U,.84)+.005;u(p,b,M(p[1]/c),M(y),v?5:9),p=b;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*x,g=l(b,w,.49*z,S*.37),k=l(g,w+.6*(i()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);u(b,g,C,C*.68),u(g,k,C*.72,C*.28,3);const A=t||e?2:3;for(let U=0;U<A;U++){const j=w+(U%2?-1:1)*(.52+.6*i())*(U===2?.1:1),D=U===A-1?k:g,B=l(D,j,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(D,B,C*.42,.004,3);const N=.19+.24*i();d(B,j,N,e?.31+.24*i():.43+.32*i(),e?.32-.14*x:.38),(!e||!t)&&d(B,j+1.2,N*.52,e?.43:.57,e?.22:.31)}}for(let v=0;v<5;v++)d(p,v*f/5,.18,c-p[1],e?.15:.32);return s}const pl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},ml=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),gl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),vl=new Set(["motorway","trunk","primary","secondary","tertiary"]),xl=new Set(["driveway","parking_aisle","alley"]);function Es(e={}){const t=e.roadClass,s=t==="track",n=gl.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,r]=pl[ml.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),c=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=vl.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||xl.has(e.service),m=a===1&&!(c>=2||(o||e.estimated===!1)&&d>=5.5)||a===2&&c<2,p=!!e.tracktype&&!o&&c<2,v=t==="service"&&c<2;let x=0;!f&&!n&&!s&&!h&&!m&&!p&&!v&&c!==1&&(c>=2?x=!o&&!u&&d>0&&d<4.5?0:c:(e.lanes==null||e.lanes===0)&&(d>=5.5||o&&!(d>0&&d<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):x=2));const y=x?u?2:1:0;return{surface:a,base:r,natural:f,track:s,walk:n,lanes:x,flow:y,centerline:x>=2&&y===1,edgeLine:x>=2&&(d>=5||o)}}function bl(e){const{surface:t,base:s,natural:n,track:i,walk:a,lanes:r,flow:f}=Es(e),c=new Ee(s);t===0&&!e.surface&&(i||a)&&c.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,l=o<.45?c.clone().multiplyScalar(.69):new Ee(8948104);return{paving:c,curb:l,margin:o,info:[t,r,f,a?2:i?1:0]}}function yl(){const e=[];return{startRoad(t,s){const n=bl(t);return e.push({first:s,info:n.info}),n},bindRoads(t){const s=t.attributes.position.count,n=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:r}=e[i],f=e[i+1]?.first??s;for(let c=a;c<f;c++)n.set(r,c*4)}t.setAttribute("roadInfo",new ss(n,4)),e.length=0}}}const wl=`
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
`,Ml=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],kl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Sl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=Ml.filter(o=>o[1].test(t));if(s.length!==1)return;const[n,,i,a,r,f,c]=s[0];return{id:n,shell:i,accent:a,roof:r,stripe:f,signHeight:c,rise:1,...kl.get(t)}}function so(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function zl(e,t,s){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[a],c=e[i][0]-r,o=e[i][1]-f,l=Math.hypot(c,o),u=so(l);if(u<6||u>=16||Math.abs(c*t+o*s)>=l*.4)continue;const d=Math.sign(c*s-o*t),h=d*((r+c*.5)*t+(f+o*.5)*s)+l*.35;(!n.has(d)||n.get(d).score<h)&&n.set(d,{score:h,i})}return new Set([...n.values()].map(i=>i.i))}const Cl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Al=[8424592,9606806,7572872,8750981,9605258],ht=e=>e-Math.floor(e),Ua=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Pa=[11779783,14209472,5600922,10661817,6587043],jl=[4023178,5858672,8359062,4287326],Ul=[9656905,8281418,10252884],Pl=[14275267,13353131,13816524],Bl=[4936024,8277308,4152954,7107191],Rl=[12696496,11183257,7764865,9335139,11906721],Dl=[7830913,8685704,7173241],Il=[13813942,13221545,10841435],Fl=[6187891,7886410],El=[9195843,8214346,12170151],Ll=[4935767,7030846],_l=[13025975,11647681,10331821],Vl=[4023174,4287317,8014911];function Nl(e,t,s,n,i=!1){if(i)return{shell:s,roof:n};const a=f=>f[Math.min(f.length-1,Math.floor(ht(t*17.31)*f.length))],r=f=>f[Math.min(f.length-1,Math.floor(ht(t*11.73)*f.length))];if(e===Ie.factory||e===Ie.warehouse){const f=e===Ie.warehouse?Math.floor(ht(t*13.7)*4):Math.floor(ht(t*17.31)*Pa.length);return{shell:Pa[f],roof:r(jl)}}if(e===Ie.house){const f=ht(t*3.7)<.52;return{shell:a(f?Ul:Pl),roof:r(Bl)}}return e===Ie.shop?{shell:a(Rl),roof:r(Dl)}:e===Ie.school?{shell:a(Il),roof:r(Fl)}:e===Ie.religious?{shell:a(El),roof:r(Ll)}:e===Ie.greenhouse?{shell:13293272,roof:12372686}:e===Ie.barn?{shell:a(_l),roof:r(Vl)}:e===Ie.civic?{shell:a([12894391,11843772,12365730]),roof:r([7239808,8159877])}:{shell:s,roof:n}}const Ko=1e-9,Ls=e=>e>=17-Ko;function Tl(e,t,s,n,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!Ls(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,f=-1/0,c=1/0,o=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;r=Math.min(r,m),f=Math.max(f,m),c=Math.min(c,p),o=Math.max(o,p)}const l=f-r,u=o-c;return u>=8-Ko&&n>=l*.85-Ko&&Math.abs(Xt(e))>=1.8*l*u?n:0}function Wl(e,t,s){let n=1/0,i=1/0,a=0,r=1,f=0;for(let v=0,x=e.length-1;v<e.length;x=v++){const[y,b]=e[v],w=y-e[x][0],M=b-e[x][1];n=Math.min(n,y),i=Math.min(i,b);const z=Math.hypot(w,M);if(!z||z<a)continue;const S=w<0||w===0&&M<0?-1:1,g=w*S/z,k=M*S/z;(z>a||g>r||g===r&&k>f)&&(a=z,r=g||0,f=k||0)}const c=ht(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=ht(c*23.37),l=Tl(e,s,t,a,r,f),u=s?.residential?5:l?4:s?.floors?1:t<10&&Ls(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,d=Math.floor(ht(c*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:Al[Math.floor(ht(c*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*ht(c*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let v=0;for(const M of s.sign)v=Math.imul(v,31)+M.charCodeAt(0)>>>0;const x=Sl(s.sign);if(x)return{kind:u,seed:ht(v*.61803398875),pitch:3.8,levels:p,ux:r,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[y,b,w]=Ua[v%Ua.length];return{kind:u,seed:ht(v*.61803398875),pitch:3.8,levels:p,roof:w,shell:y,accent:b,ux:r,uy:f}}return s?.levels?{kind:u,seed:c,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:r,uy:f}:{kind:u,seed:c,pitch:m,levels:p,roof:h,shell:Cl[u-1][d],ux:r,uy:f,hall:l}}const Ol=`
  float siteGlass=0.;
  vec3 siteEmission=vec3(0.);
  bool dressed=siteAerial>.5;
  float useId=mod(floor(siteUse+.5),20.);
  bool frontage=siteUse>39.5;
  bool lowFace=mod(siteUse,40.)>19.5;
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
    bool serviceDoor=kind==6.&&cell.x==1.&&base>.5;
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
    if(serviceDoor&&(uv.y<.6||barn)){lo=vec2(.18,.008);hi=vec2(.52,fract(siteUV.z)*.52);}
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
    float seam=max(lineSite(edge.x,.004,aa.x),lineSite(edge.y,.009,aa.y));
    float wear=noiseSite(vec2(siteUV.x*4.,siteUV.y*.56)+face);
    float band=1.-smoothstep(.02,.09,edge.y);
    float shade=(.90+.15*wear)*(1.-.065*band-.13*seam*detail);

    // Exterior surface material rules (active in both base and aerial-blended modes).
    bool brickHouse=house&&fract(siteUV.w*3.7)<.52;
    vec3 mineral=mix(vec3(.155,.19,.22),vec3(.28,.30,.315),style);
    float plinth=base*(1.-smoothstep(.085-aa.y,.112+aa.y,uv.y));
    float ledge=lineSite(uv.y-.111,.008,aa.y)*base*detail;

    if(factory){
      // Sandwich panel wall: silver-grey, ivory, or industrial blue with vertical V-ribs & 1 m joints.
      float pSel=fract(siteUV.w*17.31);
      vec3 panelTint=pSel<.35?mix(vec3(.43,.48,.53),vec3(.35,.40,.46),style):
        pSel<.68?mix(vec3(.60,.56,.47),vec3(.52,.48,.40),style):
        mix(vec3(.14,.26,.40),vec3(.19,.32,.46),style);
      if(warehouse&&pSel>=.84)panelTint=mix(vec3(.45,.49,.53),vec3(.56,.53,.46),style);
      // Classic Korean two-tone factory facade: ivory/silver lower wall + blue upper band on ~55% of halls.
      float upperTwoTone=smoothstep(.61-aa.y,.63+aa.y,uv.y)*step(.45,fract(siteUV.w*11.3))*step(pSel,.68);
      panelTint=mix(panelTint,vec3(.14,.25,.39),upperTwoTone*.82);
      diffuseColor.rgb=mix(diffuseColor.rgb,panelTint,dressed?.84:.64);
      float panelMod=abs(fract(siteUV.x*4.+.5)-.5);
      float joint=lineSite(panelMod,.024,min(.45,aa.x*4.));
      float capBand=smoothstep(.865-aa.y,.88+aa.y,uv.y)*(1.-smoothstep(.965-aa.y,.98+aa.y,uv.y));
      vec3 capTint=pSel<.68?vec3(.13,.24,.38):mineral;
      diffuseColor.rgb=mix(diffuseColor.rgb,capTint,capBand*.84);
      shade*=(1.-.26*rib*detail)*(1.-.28*joint*detail)*(.78+.22*smoothstep(.07,.10,uv.y));
    }else if(house){
      if(brickHouse){
        vec3 brickCol=mix(vec3(.33,.145,.105),vec3(.26,.165,.115),style);
        diffuseColor.rgb=mix(diffuseColor.rgb,brickCol,dressed?.76:.52);
        float rowIdx=floor(siteUV.y*13.);
        float hMortar=lineSite(abs(fract(siteUV.y*13.)-.5),.045,min(.45,13.*aa.y));
        float vMortar=lineSite(abs(fract(siteUV.x*8.+.5*mod(rowIdx,2.))-.5),.038,min(.45,8.*aa.x));
        float mortar=max(hMortar,vMortar*.85)*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.49,.45),mortar*.42);
        shade*=1.-.09*hMortar*detail-.22*smoothstep(.82,.99,uv.y);
      }else{
        vec3 stuccoCol=mix(vec3(.58,.54,.47),vec3(.49,.45,.39),style);
        diffuseColor.rgb=mix(diffuseColor.rgb,stuccoCol,dressed?.74:.48);
        shade*=1.-.22*smoothstep(.82,.99,uv.y);
      }
    }else if(retail){
      vec3 retailWall=mix(vec3(.46,.44,.40),vec3(.27,.29,.32),step(.58,style));
      diffuseColor.rgb=mix(diffuseColor.rgb,retailWall,dressed?.68:.42);
      float spandrel=lineSite(uv.y-.92,.022,aa.y)*detail;
      shade*=1.-.16*spandrel;
    }else if(school){
      // Korean school: brick skirt/piers with warm cream upper facade and crisp floor bands.
      vec3 cream=mix(vec3(.57,.52,.44),vec3(.50,.46,.39),style);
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
      vec3 upperPanel=mix(vec3(.48,.50,.52),vec3(.20,.31,.42),step(.62,style));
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
      vec3 neutralWall=mix(vec3(.42,.43,.42),vec3(.53,.52,.49),style);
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
      float halfW=.465;
      float jamb=lineSite(edgeX-halfW,.019,aa.x);
      float rail=lineSite(uv.y-top,.024,aa.y);
      float slat=lineSite(fract(uv.y*20./max(.15,top))-.5,.075,clamp(aa.y*20./max(.15,top),.01,.45));
      float fine=1.-smoothstep(.009,.042,pixel.y/max(.15,top));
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
      if(uv.y<top+.035||((warehouse||barn)&&top+.06>=lo.y)){opening=0.;mask.x=0.;}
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
      vec3 tarpCol=fract(siteUV.w*7.1)<.55?vec3(.10,.22,.38):vec3(.36,.38,.39);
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
    if(serviceDoor&&uv.y<.6){
      float latch=lineSite(sashX-.82,.052,aa.x)*lineSite(uv.y-.18,.012,aa.y);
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
  }else{
    diffuseColor.rgb*=.78+.38*mottling;
    if(siteUV.w<-.5&&useId==10.){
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
`,Gl=`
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
`;function Hl(){const e={value:0},t={value:0},s={value:0},n={value:0},i=f=>{const c=new na({vertexColors:!0,side:on,roughness:f?.98:.8});return c.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",c.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const l=`varying vec3 sitePos; varying vec4 siteUV;
`+(f?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);o.vertexShader=l+(f?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${f?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),o.fragmentShader=l+`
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
        `+(f?wl:Ol)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${Gl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},c},a=i(!0),r=i(!1);return{road:a,wall:r,...yl(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function ql(e,t,s,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const r=e(t,s),f=a*.66;if(!Number.isFinite(r))return 1;let c=0,o=f;for(const l of[.5,1,1.5,2.25]){const u=e(t+n*f*l,s+i*f*l);if(!Number.isFinite(u))return 1;const d=f*(1-l)-(u-r);if(d<=0)return c+(l-c)*o/(o-d);c=l,o=d}return c}function _s(e,t=[],s){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const r=a.getContext("2d");if(!r)return null;const f=new lo(a),c=new ta({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new pt(new gn(i,i),c);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function d(h,m,p,v){u=[h,m,p,v];const[x,y,b]=p?.dir||[.42,.76,-.35],w=-x/Math.max(y,.26),M=-b/Math.max(y,.26),z=[w.toFixed(2),M.toFixed(2),m,h,v].join("/");if(z!==l){l=z,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,n,n),r.setTransform(n/i,0,0,n/i,n/2,n/2),r.fillStyle="white",r.globalAlpha=m?.06:h==="clear"?.35:.14,r.beginPath();for(const{pts:S,H:g,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*g,A=M*g;for(let U=0,j=S.length-1;U<S.length;j=U++){const[D,B]=S[j],[N,W]=S[U];(N-D)*A-(W-B)*C<=0||(r.moveTo(D,B),r.lineTo(N,W),r.lineTo(N+C,W+A),r.lineTo(D+C,B+A),r.closePath())}}r.fill(),r.strokeStyle="white";for(const{x:S,z:g,r:k,h:C,evergreen:A,phase:U=0}of t){if(Math.abs(S)>i/2+30||Math.abs(g)>i/2+30)continue;const j=C*ql(s,S,g,w,M,C),D=w*j*.66,B=M*j*.66;r.fillStyle="white",r.globalAlpha=.14,r.beginPath(),r.arc(S,g,.46*k,0,Math.PI*2),r.fill();const N=m?.025:h==="clear"?.14:.063,W=A?1:v==="winter"?.06:v==="spring"?.78:1;if(r.ellipse){r.globalAlpha=N*1.6,r.lineWidth=Math.max(.17,k*.12),r.beginPath(),r.moveTo(S,g),r.lineTo(S+D,g+B),r.stroke(),r.lineWidth=.13,r.globalAlpha=N;for(let _=0;_<18;_++){const V=_*2.39996+S*.81+g*.57,L=_/18,q=A?.26+.7*L:.43+.51*L,K=k*(Math.sin(U)>0?.78:1)*(A?.94-.68*L:.82-.4*L)*(.86+.14*Math.sin(_*17+S)),ue=S+q*w*j+K*Math.cos(V),ce=g+q*M*j+K*Math.sin(V);if(r.globalAlpha=N*.68,r.beginPath(),r.moveTo(S+q*w*j*.68,g+q*M*j*.68),r.lineTo(ue,ce),r.stroke(),W>.1){r.globalAlpha=N*W;const re=k*(.28+.1*Math.sin(V));r.beginPath(),r.ellipse(ue,ce,re,.64*re,V,0,Math.PI*2),r.fill()}}}r.globalAlpha=N*W;for(let _=0;_<5;_++){const V=_*2.4+S,L=_?.39*k:0;r.beginPath(),r.arc(S+D*(.64+.17*_)+L*Math.cos(V),g+B*(.64+.17*_)+L*Math.sin(V),k*(_?.47:.62)*(A?1.2-.15*_:1),0,Math.PI*2),r.fill()}}r.lineJoin="round",r.strokeStyle="white";for(const{pts:S,owner:g}of e)if(g?.mesh?.visible!==!1){r.beginPath();for(const[k,C]of S)r.lineTo(k,C);r.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])r.lineWidth=k,r.globalAlpha=C,r.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:d,refresh(){u&&(l="",d(...u))},dispose(){o.geometry.dispose(),c.dispose(),f.dispose()}}}const yt=256;let Ba;function Xl(){const e=new Uint8Array(yt*yt*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+s()*19,e[n+1]=s()*255,e[n+2]=90+s()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=s()*yt,a=s()*yt,r=4+s()*9,f=115+s()*112,c=40+155*s();for(let o=Math.floor(a-r);o<=a+r;o++)for(let l=Math.floor(i-r);l<=i+r;l++){const u=(l-i)/r,d=(o-a)/r,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((o+yt)%yt*yt+(l+yt)%yt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=c}}return e}function Vs(){Ba??=Xl();const e=new xn(Ba,yt,yt);return e.wrapS=e.wrapT=Dn,e.generateMipmaps=!0,e.minFilter=nn,e.magFilter=Vt,e.needsUpdate=!0,e}const Ra={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ns(e,t){const s=new $e(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Ra[a]||Ra.summer),r==="snow"?s.lerp(new $e(1.16,1.18,1.22),.42):r==="rain"&&s.multiplyScalar(.83)},!t)return s;const n=Vs(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Ts=1520,wt=1024,Cn=wt/Ts,Ao=new WeakMap;function Yl(e){const t=new Uint8Array(wt*wt);let s=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*Cn*.5));for(let r=1;r<n.length;r++){let[f,c]=n[r-1],[o,l]=n[r];const u=Math.abs(o-f)<Math.abs(l-c);u&&([f,c]=[c,f],[o,l]=[l,o]),f>o&&([f,c,o,l]=[o,l,f,c]);const d=(o-f)*Cn,h=(l-c)*Cn;if(!(d>0))continue;const m=d*d+h*h;f=f*Cn+(wt-1)/2,c=c*Cn+(wt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),v=Math.min(wt-1,f+d+a+1);for(let x=p;x<=v;x++){const y=c+h*Math.min(1,Math.max(0,(x-f)/d)),b=(a+1)*1.415,w=Math.max(0,Math.ceil(y-b)),M=Math.min(wt-1,y+b);for(let z=w;z<=M;z++){if(--s<0)return null;const S=Math.max(0,Math.min(1,((x-f)*d+(z-c)*h)/m)),g=Math.sqrt((x-f-d*S)**2+(z-c-h*S)**2),k=u?x*wt+z:z*wt+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-g))))}}}}return t}function Kl(e){if(!e?.length)return null;Ao.has(e)||Ao.set(e,Yl(e));const t=Ao.get(e);if(!t)return null;const s=new xn(t,wt,wt,is);return s.generateMipmaps=!0,s.minFilter=nn,s.magFilter=Vt,s.needsUpdate=!0,s}function $l(e,{data:t,bearing:s=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),r=s*Math.PI/180,f=Math.cos(r),c=Math.sin(r),o=t?.coverGrid;if(o)for(let l=0;l<i.count;l++){const u=i.getX(l),d=i.getY(l),h=n[0]+u*f+d*c,m=n[1]-u*c+d*f;a[3*l]=Math.round(Yt(o,h,m)*255),a[3*l+1]=Math.round(Yt(o,h,m,"field")*255),a[3*l+2]=Math.round(Yt(o,h,m,"grass")*255)}e.setAttribute("siteCover",new bn(a,3,!0))}function Zl(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const i=t.count/n;for(let a=0;a<t.count;a++){const r=Math.floor(a/n),f=a%n,c=t.getZ(a),o=t.getX(a),l=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const x=d*(p===0?1:p===1?3:8),y=a+x*n,b=a+x;r+x>=0&&r+x<i&&(h=Math.max(h,(t.getZ(y)-c)/Math.abs(t.getX(y)-o))),f+x>=0&&f+x<n&&(m=Math.max(m,(t.getZ(b)-c)/Math.abs(t.getY(b)-l)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new bn(s,1,!0))}const Da={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ia={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Jl=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Ql=`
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
    float street=texture2D(siteRoad,en/${Ts}.+.5).r;
    float tail=smoothstep(${Mt-12}.,${Mt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Li}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*_i).toFixed(3)};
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
`;function ec(e,{w:t,d:s,grain:n,data:i,geometry:a,shore:r,weather:f="clear",season:c="summer",night:o,sun:l,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();Zl(a);const v=Kl(i?.distantRoads),x=Vs(),y=d*Math.PI/180,b=new Float32Array([Math.cos(y),Math.sin(y),...h]),w=k=>{const C=new Ee(k);return f==="snow"&&C.lerp(new Ee(14937070),.81),f==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new Ee(3687519)),{value:C}},[M,z,S,g]=(Da[c]||Da.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:v},sitePaving:w(7567226),siteShore:{value:r||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new qt(t/2,s/2)},siteSunDir:u||{value:new $e(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:g,siteHaze:{value:new Ee(vs(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:Ia[f]??Ia.clear}}),k.vertexShader=Jl+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Ql+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),v?.dispose(),x.dispose(),p.dispose()}}const vn=480,Fa=32;function Ws(e,t){const s=[0];for(let n=t;n<e&&n<=vn;n+=t)s.push(n);for(let n=vn+Fa;n<e&&n<=2080;n+=Fa)s.push(n);return s.push(e),[...s.slice(1).reverse().map(n=>-n),...s]}function Ea(e,t,s,n){if(!e?.length)return null;const i=Ws(2112,n),a=i.length,r=new Uint8Array(a*a),f=c=>{let o=0,l=a-1;for(;l-o>1;){const u=o+l>>1;i[u]<=c?o=u:l=u}return o};for(const c of e){const o=Array.from({length:a},()=>[]);for(const l of[c.points,...c.holes||[]]){if(!l?.length)continue;let[u,d]=tn(l.at(-1),s,t);for(const h of l){const[m,p]=tn(h,s,t),v=Math.min(d,p),x=Math.max(d,p),y=b=>d===p?u:u+(m-u)*(b-d)/(p-d);for(let b=f(v),w=f(x);b<=w;b++){const M=i[b];v<=M&&M<x&&o[b].push(y(M));const z=d===p?u:y(Math.max(v,M)),S=d===p?m:y(Math.min(x,i[b+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||v>i.at(-1)||x<i[0])continue;const g=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=g;C<=k;C++)r[b*a+C]=r[(b+1)*a+C]=1}u=m,d=p}}o.forEach((l,u)=>{l.sort((d,h)=>d-h);for(let d=1;d<l.length;d+=2){const h=f(l[d-1]),m=f(l[d]);for(let p=h;p<=m;p++)i[p]>=l[d-1]&&i[p]<=l[d]&&(r[u*a+p]=1)}})}return(c,o)=>!!r[f(o)*a+f(c)]}function tc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,s,s);const i=n.getImageData(0,0,s,s).data;return(a,r,f=!1)=>{const c=Math.floor((a-e.west)*s/(e.east-e.west)),o=Math.floor((e.north-r)*s/(e.north-e.south));if(c<0||c>=s||o<0||o>=s)return null;const l=4*(c+o*s),u=i[l],d=i[l+1],h=i[l+2];return i[l+3]<=200?null:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function An(e,t){const s=new Map,n=f=>Math.floor(f/48);function i(f,c=0,o=!1){if(!f.points?.length)return;let l=1/0,u=1/0,d=-1/0,h=-1/0;for(const[v,x]of f.points)l=Math.min(l,v),d=Math.max(d,v),u=Math.min(u,x),h=Math.max(h,x);const m=c+5,p={item:f,radius:c,road:o};for(let v=n(Math.max(l-m,e[0]-t));v<=n(Math.min(d+m,e[0]+t));v++)for(let x=n(Math.max(u-m,e[1]-t));x<=n(Math.min(h+m,e[1]+t));x++){const y=v*1e4+x;s.has(y)||s.set(y,[]),s.get(y).push(p)}}return{add:i,blocked:(f,c)=>s.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:l,road:u})=>He(o,f,!u)<(l+c+.65)**2),contains:f=>s.get(n(f[0])*1e4+n(f[1]))?.some(({item:c})=>He(c,f,!0)===0)}}function $o(e,t=ls,s=!1){const n=new en({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${s?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function nc(e,t){const s=$o(16777215,ls,!0),n=s.onBeforeCompile,i=Fs();return s.userData.crownLayer=!0,t&&(s.defines={...s.defines,WINTER_STAND:1}),s.addEventListener("dispose",()=>i.dispose()),s.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),s.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},s}function oc({data:e,nearPoles:t=[],terrain:s,level:n,bearing:i=180,offset:a=[0,0],w:r=0,d:f=0,atlas:c,renderer:o,season:l,weather:u}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||o?.capabilities?.maxTextureSize<1024)return null;const h=d>0||o?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],v=(e.forestLots||[]).filter(R=>R?.points?.length),x=[...new Set([...m.land||[],...e.land||[]])],y=[...x.filter(R=>R.kind==="wood"&&R.points?.length),...v],b=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(n?.connected&&typeof s?.elevation=="function"),M=w&&b.length>0||v.length>0,{add:z,blocked:S}=An(a,w?1800:601),g=An(a,w?1800:601);for(const R of x)R.kind==="field"&&g.add(R,2);const k=(R,Y)=>hs(e.coverGrid,R,Y)||g.blocked(R,Y);for(const R of b)z(R);for(const R of[...x,...e.distantBeach||[],...s?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&z(R,3);for(const R of p)z(R,(R.width||5)/2,!0);const C=R=>tn(R,i,a),A=([R,Y])=>Math.hypot(R-a[0],Y-a[1]),U=(R,Y,oe=600,ae=140+Y)=>{if(A(R)<ae||A(R)>oe-Y||aa(e,R)||S(R,Y))return;const[te,ie]=C(R);if(Math.abs(te)<r/2+Y+15&&Math.abs(ie)<f/2+Y+15)return;const me=n?.(te,ie)??0;if(Number.isFinite(me))return[te,me,ie]},j=new yn,D=[],B=[],N=[],W=[],_=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(r/2,0,f/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let V=419;const L=()=>(V=V*16807%2147483647)/2147483647,q=tc(c?.far),K=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],ue=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ce=[],re=([R,Y])=>{const oe=Math.sin(R*2.41+Y*5.83)*10427.47,ae=oe-Math.floor(oe),te=ae<.46+.21*Math.cos(R/28)+.19*Math.sin(Y/35);ce.push(Math.abs(Math.floor(oe))%2,Number(te),ae);const ie=te?ue:K;return{isConifer:te,color:new Ee(ie[Math.floor(L()*ie.length)]).multiplyScalar(.82+L()*.2)}},Se=h?M?880:245:M?3e3:680,we=An(a,w?1800:601),le=An(a,w?1800:601);for(const R of y){we.add(R);for(const Y of R.holes||[])le.add({points:Y})}for(const R of x)R.kind==="grass"&&le.add(R);const Re=(R,Y)=>{if(!n)return 0;const[oe,ae]=C([R,Y]),te=n(oe+12,ae),ie=n(oe-12,ae),me=n(oe,ae+12),P=n(oe,ae-12);return[te,ie,me,P].every(Number.isFinite)?Math.hypot(te-ie,me-P)/24:0},se=(R,Y)=>{if(!n)return 0;const[oe,ae]=C([R,Y]),te=n(oe,ae);return Number.isFinite(te)?te:0},G=(R,Y,oe=!1)=>{const ae=[R,Y];if(we.contains(ae))return!0;if(le.contains(ae))return!1;if(Yt(e.coverGrid,R,Y)>.5)return!0;if(Yt(e.coverGrid,R,Y,"grass")>.5)return!1;const te=!oe&&Re(R,Y)>=.12;return q?.(R,Y,te)??(M&&te&&se(R,Y)>12&&Yt(e.coverGrid,R,Y,"field")<.3)},E=M?24:9;function J(R,Y=600,oe=!1){if(_.length>=Se)return;const ae=Y>600&&A(R)>480,te=oe?1.38+.55*L():(ae?2.75:2.15)+L()*(ae?2.45:2.1),ie=U(R,te,Y);if(!ie||k(R,te*1.06)||_.some(he=>(R[0]-he[0])**2+(R[1]-he[1])**2<(Y>600?E:9)))return;_.push(R);const{isConifer:me,color:P}=re(R),[I,ee,T]=ie,Z=te*(me?2.8+L()*1.35:2.3+L()*1.35),ne=L()*Math.PI*2;D.push([I,ee+Z*.5,T,te*(me?1.82:2.12),Z,1,ne,P]),Y<=600&&B.push([I,ee+Z*.17-.3,T,.2,Z*.35+.6,.2,ne,4932411])}if(w&&(q||e.coverGrid?.length||y.length)){const R=h?84:160,Y=Math.floor(Se*.8),oe=[];for(let ae=0;ae<R;ae++){const te=ae*(h?31:61)%R*2*Math.PI/R,ie=Math.cos(te),me=Math.sin(te);let P=-1/0,I;const ee=[];for(let T=180;T<1740;T+=h?60:32){const Z=[a[0]+T*ie,a[1]+T*me];if(!G(...Z)||k(Z,6))continue;const ne=U(Z,6,1800);if(!ne)continue;const he=(ne[1]+10)/T;he>P&&(P=he,I=Z),M&&T<1580&&ne[1]>8&&ee.length<11&&Re(...Z)>=.105&&ee.push(Z)}I&&oe.push({i:ae,c:ie,s:me,centre:I,bands:ee.filter(T=>T!==I)})}for(let ae=0;ae<=11&&_.length<Y;ae++)for(const{i:te,c:ie,s:me,centre:P,bands:I}of oe){if(_.length>=Y)break;if(ae>I.length)continue;const ee=ae===0?P:I[(te+ae-1)%I.length],T=ee===P?h?3:6:h?1:2;for(let Z=0;Z<T&&_.length<Y;Z++){const ne=(Z-(T-1)/2)*6.9+2*Math.sin(Z*5+te),he=L()*12-6,ge=[ee[0]-me*ne+ie*he,ee[1]+ie*ne+me*he];if(!G(...ge)||k(ge,6))continue;const pe=U(ge,6,1800);if(!pe)continue;const{isConifer:ke,color:je}=re(ge),[Ae,Be,ze]=pe,Ne=11.5+L()*10;D.push([Ae,Be+Ne*.45,ze,(ke?7.8:9.4)+L()*2.8,Ne,1,0,je]),_.push(ge)}}}const ye=_.length,H={left:640},be=No(p).map(R=>Is(R,null,H));if(y.length||e.coverGrid?.length||q){const R=Math.min(Se,_.length+(h?32:96)),Y=(te,ie)=>G(te,ie,!0),oe=[];for(const te of be){if(te.bridge||te.tunnel||te.ramp||te.motorroad||!(te.width>=2&&te.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(te.roadClass))continue;let ie=6;for(let me=1;me<te.points.length;me++){const[P,I]=te.points[me-1],ee=te.points[me][0]-P,T=te.points[me][1]-I,Z=Math.hypot(ee,T);if(Z>0&&Z<2e3){for(;ie<Z;ie+=11)for(const ne of[-1,1]){const he=ne*(te.width/2+5.7),ge=[P+(ie*ee-he*T)/Z,I+(ie*T+he*ee)/Z],pe=A(ge);pe>142&&pe<480&&oe.push({p:ge,dist:pe,ux:ee/Z,uy:T/Z})}ie-=Z}}}let ae=0;for(const{p:te,ux:ie,uy:me}of oe.sort((P,I)=>P.dist-I.dist)){if(_.length>=R||++ae>1200)break;const[P,I]=te;Y(P,I)&&Y(P-2*ie,I-2*me)&&Y(P+2*ie,I+2*me)&&J(te,600,!0)}}const xe=M?3800:2300;if(q||y.length||e.coverGrid?.length)for(let R=0;R<xe&&_.length<Se;R++){const Y=R*2.39996323,oe=145+450*L(),ae=a[0]+oe*Math.cos(Y),te=a[1]+oe*Math.sin(Y);if(!G(ae,te))continue;const ie=4+Math.floor((M?10:9)*L());for(let me=0;me<ie;me++){const P=ae+L()*34-17,I=te+L()*24-12;G(P,I)&&J([P,I])}}if(M)for(let R=0;R<5400&&_.length<Se;R++){const Y=(R+317)*2.39996323,oe=220+1360*Math.sqrt(L()),ae=a[0]+oe*Math.cos(Y),te=a[1]+oe*Math.sin(Y);if(Re(ae,te)<.1||se(ae,te)<=8||!G(ae,te))continue;const ie=2+Math.floor(4*L());for(let me=0;me<ie&&_.length<Se;me++){const P=ae+L()*36-18,I=te+L()*36-18;Re(P,I)>=.095&&G(P,I)&&J([P,I],1650)}}const Pe=An(a,601);_.forEach((R,Y)=>{A(R)<=606&&Pe.add({points:[R,R]},D[Y][3]/2,!0)});const Me=(R,Y)=>{if(Pe.blocked(R,Y))return;const oe=U(R,Y,600,0);return oe&&{y:oe[1]}};for(const R of be){if(W.length>=(h?28:70))break;const Y=R.width||5;if(R.bridge||R.tunnel||R.ramp||R.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(R.roadClass)||Y<2||Y>17||!R.points?.length)continue;let oe=bs,ae=0,te;for(let ie=1;ie<R.points.length;ie++){const[me,P]=R.points[ie-1],I=R.points[ie][0]-me,ee=R.points[ie][1]-P,T=Math.hypot(I,ee);if(T>0&&T<3e3){for(;oe<T&&!(W.length>=(h?28:70));oe+=Lt,ae+=Lt){const Z=ys(Y),ne=[me+(oe*I-Z*ee)/T,P+(oe*ee+Z*I)/T];if(A(ne)+hn<=no){const Ne=t.find(ot=>ot.sign===1&&ot.width===Y&&ot.roadClass===R.roadClass&&Math.hypot(ot.en[0]-ne[0],ot.en[1]-ne[1])<.01);if(!Ne){te=null;continue}const Xe={...Ne,station:ae,near:!0};te&&!te.near&&_o(te,Xe,Me,B,4),te=Xe;continue}const he=U(ne,hn,600,0);if(!he||W.some(Ne=>Math.hypot(Ne[0]-ne[0],Ne[1]-ne[1])<28))continue;W.push(ne);const[ge,pe,ke]=he,je=10.9+.9*Math.sin(ne[0]+ne[1]),Ae=Math.PI/2-Math.atan2(ee,I)-i*Math.PI/180;N.push([ge,pe+je*.5-.35,ke,.34,je+.7,.34,Ae,7960171]),B.push([ge,pe+je-.6,ke,2.3,.22,.22,Ae,5262920]);const Be=[-.91,-.49,.49,.91].map(Ne=>[ge+Math.cos(Ae)*Ne,pe+je-.37,ke-Math.sin(Ae)*Ne,.13,.24,.13,0,7831413]);B.push(...Be);const ze={station:ae,angle:Ae,sign:1,en:ne,top:pe+je-.25,studs:Be};_o(te,ze,Me,B,4),te=ze}oe-=T}}}function X(R,Y){R.name=Y,R.userData.siteBackdrop=R.userData.__noGtao=!0;const oe=R.material.userData.crownLayer?D.reduce((ae,te)=>Math.max(ae,te[1]),-1/0)+190:56;R.onBeforeRender=(ae,te,ie)=>{R.geometry.setDrawRange(0,ie.matrixWorld.elements[13]>=oe?0:1/0)},j.add(R)}function Q(R,Y,oe,ae=$o(16777215)){const te=new dn(Y,ae,R.length),ie=new oa,me=new Ee;R.forEach(([P,I,ee,T,Z,ne,he,ge],pe)=>{ie.position.set(P,I,ee),ie.scale.set(T,Z,ne),R[pe][9]?ie.quaternion.copy(R[pe][9]):ie.rotation.set(0,he,0),ie.updateMatrix(),te.setMatrixAt(pe,ie.matrix),te.setColorAt(pe,me.set(ge))}),X(te,oe)}const O={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(D.length){const R=new gn;R.setAttribute("stand",new rs(new Float32Array(ce),3)),Q(D,R,"원경 수관",nc(w?O[u]??O.clear:0,l==="winter"))}N.length&&Q(N,new Lo(.5,.5,1,16),"원경 전주 몸통"),B.length&&Q(B,new Eo,"원경 줄기와 전주");const Ue=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),fe=[];for(const R of b){if(fe.length>(h?3500:9600))break;if(Ue.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(ie=>A(ie)<140||A(ie)>600))continue;const Y=At(R,C,96);if(!Y)continue;const oe=Y.rings.flat(),ae=oe.map(([ie,me])=>n?.(ie,me)??0),te=ae.reduce((ie,me)=>ie+me,0)/ae.length+Number(R.height);if(!(!Number.isFinite(te)||Math.max(...ae)>=te)){for(const ie of Y.faces)for(const me of ie)fe.push(oe[me][0],te,oe[me][1]);for(const ie of Y.rings)for(let me=0;me<ie.length;me++){const[P,I]=ie[me],[ee,T]=ie.at(me-1),Z=Math.min(n?.(P,I)??0,n?.(ee,T)??0)-.5;fe.push(P,Z,I,P,te,I,ee,te,T,P,Z,I,ee,te,T,ee,Z,T)}Ue.add(R)}}if(fe.length){const R=new kt;R.setAttribute("position",new Ye(fe,3)),R.computeVertexNormals(),X(new pt(R,$o(10328718,on)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:_.length,poles:W.length,ridgeTrees:ye},{group:j,dispose(){j.removeFromParent();for(const R of j.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();j.clear()}}):null}function ac(e,t,s){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let r,f;const c={minimum:-1/0,ground:0};return(o,l)=>{if(o===r&&l===f||(r=o,f=l,c.minimum=-1/0,c.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(l)))return c;const u=o<0?-1:1,d=l<0?-1:1;let h=n-(o<0?1:0),m=i-(l<0?1:0),p=0;function v(x,y){c.minimum=Math.max(c.minimum,(y-.2)/x+1.7),x===1&&(c.ground=y)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const x=o===0?1/0:e[o>0?h+1:h]/o,y=l===0?1/0:t[l>0?m+1:m]/l,b=Math.min(x,y,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,S=s.getZ(z),g=s.getZ(z+a+1),k=o/w-l/M;if(k!==0){const j=(e[h]/w-t[m]/M)/k;j>p&&j<b&&v(j,S+(g-S)*(o*j-e[h])/w)}const C=(o*b-e[h])/w,A=(l*b-t[m])/M,U=s.getZ(z+(C>A?a:1));if(v(b,S*(1-Math.max(C,A))+U*Math.abs(C-A)+g*Math.min(C,A)),b===1)break;x<=y&&(h+=u),y<=x&&(m+=d),p=b}return c}}const qe=16,jn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function sc({terrain:e,bearing:t=180,offset:s=[0,0],w:n,d:i,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const c=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,g=-1/0,k=-1/0;for(const[C,A]of M.points)z=Math.min(z,C),g=Math.max(g,C),k=Math.max(k,A),S=Math.min(S,A);return{a:M,l:z-44,b:S-44,r:g+44,t:k+44}}),o=t*Math.PI/180,l=Math.cos(o),u=Math.sin(o),d=r?vn/qe:16,h=2*d+1,m=new Float32Array(h*h),p=r?Ea(e.coast,s,t,qe):null,v=r&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,x=Ea(v,s,t,qe);let y=0;function b(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const g=s[0]-M*l-z*u,k=s[1]+M*u-z*l,C=Math.max(Math.abs(M)-n/2,Math.abs(z)-i/2);let A=jn((C-qe)/32);if(r&&(A*=jn((2064-S)/220)),x?.(M,z)&&(A*=.12),r||(A*=jn((243-S)/55)*jn((224-Math.max(Math.abs(g),Math.abs(k)))/45)),!A)return 0;for(const{a:N,l:W,b:_,r:V,t:L}of c){if(g<W||g>V||k<_||k>L)continue;const q=Math.sqrt(He(N,[g,k],!0));if(A=Math.min(A,jn((q-23)/21)),A===0)break}if(!A)return 0;const U=S>2e3?2e3/S:1,j=s[0]+(g-s[0])*U,D=s[1]+(k-s[1])*U,B=e.edgeWeight?.(j,D)??1;return B?((e.surfaceElevation??e.elevation)(j,D)-f)*B*A:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const S=b(M*qe,z*qe);if(!Number.isFinite(S))return null;m[(M+d)*h+z+d]=S,y=Math.max(y,Math.abs(S))}if(!r&&y<.25)return null;function w(M,z){if(r&&Math.max(Math.abs(M),Math.abs(z))>=vn){const D=b(M,z);return Number.isFinite(D)?D:0}const S=M/qe+d,g=z/qe+d,k=Math.floor(S),C=Math.floor(g);if(k<0||k>=h-1||C<0||C>=h-1)return 0;const A=S-k,U=g-C,j=k*h+C;return(1-Math.max(A,U))*m[j]+Math.min(A,U)*m[j+h+1]+(A>U?(A-U)*m[j+h]:(U-A)*m[j+1])}return r&&(w.connected=!0),w}function La(e,t,s,n,i){let a=Math.min(e(t,s),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(n),Math.abs(i))>=vn&&(a=Math.min(a,e((t+n)/2,(s+i)/2)));for(let r=0;r<3;r++){const f=r===0?t:r===1?s:t-s,c=r===0?n:r===1?i:n-i,o=Math.max(f,c);for(let l=(Math.floor(Math.min(f,c)/qe)+1)*qe;l<o;l+=qe){const u=(l-f)/(c-f);a=Math.min(a,e(t+(n-t)*u,s+(i-s)*u))}}return a}function io(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([c])=>c!=="normal"),n=s.map(()=>[]),i=e.attributes.position,a=c=>s.flatMap(([,o])=>Array.from(o.array.subarray(c*o.itemSize,(c+1)*o.itemSize))),r=c=>{let o=0;for(let l=0;l<s.length;l++){const u=s[l][1].itemSize;for(let d=0;d<u;d++,o++)n[l].push(o===1?c[o]+t(c[0],c[2]):c[o])}};function f(c,o){if(o===3){for(let y=2;y<c.length;y++)r(c[0]),r(c[y-1]),r(c[y]);return}const l=y=>o===0?y[0]:o===1?y[2]:y[0]-y[2];let u=1/0,d=-1/0;for(const y of c)u=Math.min(u,l(y)),d=Math.max(d,l(y));const h=Math.round((u+d)/(2*qe))*qe;if(h<=u+1e-5||h>=d-1e-5)return f(c,o+1);const m=[],p=[];let v=c.at(-1),x=l(v)-h;for(const y of c){const b=l(y)-h;if(x*b<0){const w=x/(x-b),M=v.map((z,S)=>z+(y[S]-z)*w);m.push(M),p.push(M)}b<=0&&m.push(y),b>=0&&p.push(y),v=y,x=b}m.length>=3&&f(m,o),p.length>=3&&f(p,o)}for(let c=0;c<i.count;c+=3)f([a(c),a(c+1),a(c+2)],0);s.forEach(([c,o],l)=>e.setAttribute(c,new bn(new o.array.constructor(n[l]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function ic(e){const t=e.attributes.position.array,s=e.index.array,n=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const r=3*s[a],f=3*s[a+1],c=3*s[a+2],o=t[c]-t[f],l=t[c+1]-t[f+1],u=t[c+2]-t[f+2],d=t[r]-t[f],h=t[r+1]-t[f+1],m=t[r+2]-t[f+2],p=l*m-u*h,v=u*d-o*m,x=o*h-l*d;for(let y=a;y<a+3;y++){const b=3*s[y];n[b]+=p,n[b+1]+=v,n[b+2]+=x}}for(let a=0;a<n.length;a+=3){const r=n[a],f=n[a+1],c=n[a+2],o=1/(Math.sqrt(r*r+f*f+c*c)||1);n[a]=r*o,n[a+1]=f*o,n[a+2]=c*o}const i=new bn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function ra(e,t,s=!1,n=!1){const{width:i,height:a}=e.parameters,r=t.connected?vn/qe:16,f=x=>{if(t.connected)return Ws(n?Math.max(x/2,2112):x/2,qe);const y=[-x/2];for(let b=-r;b<=r;b++)Math.abs(b*qe)<x/2&&y.push(b*qe);return y.push(x/2),y},c=f(i),o=f(a),l=[],u=[],d=[],h=o.length;function m(x,y){const b=s?x:-x,w=-y,M=l.length/3;return l.push(b,w,t(x,y)),u.push(b/i+.5,w/a+.5),M}for(const x of c)for(const y of o)m(x,y);function p(x,y,b){s?d.push(x,b,y):d.push(x,y,b)}for(let x=0;x<c.length-1;x++)for(let y=0;y<h-1;y++){const b=x*h+y,w=b+h,M=b+h+1,z=b+1,S=c[x],g=o[y],k=c[x+1],C=o[y+1];if(k-S===qe&&C-g===qe||Math.max(Math.abs(S),Math.abs(g),Math.abs(k),Math.abs(C))>r*qe){p(b,w,M),p(b,M,z);continue}const A=qe*(Math.floor(S/qe)-Math.floor(g/qe));if(S-C>=A||k-g<=A){p(b,w,M),p(b,M,z);continue}const U=[[b,S,g],[w,k,g],[M,k,C],[z,S,C]],j=[],D=[];for(let B=0;B<4;B++){const[N,W,_]=U[B],[,V,L]=U[(B+1)%4],q=W-_-A,K=V-L-A;if(q>=0&&j.push(N),q<=0&&D.push(N),q*K<0){const ue=m(W+(V-W)*q/(q-K),_+(L-_)*q/(q-K));j.push(ue),D.push(ue)}}for(const B of[j,D])for(let N=2;N<B.length;N++)p(B[0],B[N-1],B[N])}const v=new kt;return v.setAttribute("position",new Ye(l,3)),v.setAttribute("uv",new Ye(u,2)),v.setIndex(d),ic(v),v.parameters={...e.parameters},n&&!s&&(v.orbitSurface=ac(c,o,v.attributes.position)),v}function rc(e,t,s){if(!t)return;const n=new Map;function i(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const f=r.geometry,c=ra(f,t,!1,!!r.userData.reviewGround);let o;t.connected&&r.userData.reviewGround&&s?.grain&&r.material?.isMeshBasicMaterial&&($l(c,s),o=ec(r,{...s,geometry:c})),n.set(r,{original:f,placed:c,reset:o}),r.geometry=c}const a=r=>i(r.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:f,placed:c,reset:o}]of n)o?.(),r.geometry===c&&(r.geometry=f),c.dispose();n.clear()}}function _a(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const n=s.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,r,f=!1)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-r)/(e.north-e.south));if(!(c>=0&&o>=0&&c<t&&o<t))return null;const l=4*(c+o*t),u=i[l],d=i[l+1],h=i[l+2];return i[l+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const Pn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),jo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(Pn),Wt=no;function lc({data:e,terrain:t,level:s,bearing:n=180,offset:i=[0,0],w:a,d:r,atlas:f,renderer:c,season:o,layout:l,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&r>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=ei(m),v=c?.capabilities?.maxTextureSize??4096;if(p<2||v<1024)return null;const x=p===2||v<2048,y=x?6:12,b=x?28:64,w=P=>tn(P,n,i),M=s||l?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Pn),{visual:g}=qo({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Bs(g,w,a,r,i),C=jo(z.buildings,e.buildings,e.extra),A=jo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Pn),j=[...A.filter(P=>P.kind==="wood"),...U],D=A.filter(P=>P.kind==="field"),B=(P,I)=>{if(!s&&!l?.level)return 0;const ee=M(P+4,I),T=M(P-4,I),Z=M(P,I+4),ne=M(P,I-4);return[ee,T,Z,ne].every(Number.isFinite)?Math.hypot(ee-T,Z-ne)/8:0};let N=U.length>0;if(!N&&(s||l?.level))for(let P=0;P<16;P++){const I=P*Math.PI/8;if(B(85*Math.cos(I),85*Math.sin(I))>=.14){N=!0;break}}const W=x?N?108:38:N||j.length?320:180,_=[],V=[],L=[],q=[],K=[];function ue(P,I=0,ee=!0,T=!1){let Z=1/0,ne=-1/0,he=1/0,ge=-1/0;for(const[je,Ae]of P.points)Z=Math.min(Z,je),ne=Math.max(ne,je),he=Math.min(he,Ae),ge=Math.max(ge,Ae);const[pe,ke]=i;pe<Z-Wt-I||pe>ne+Wt+I||ke<he-Wt-I||ke>ge+Wt+I||_.push({row:P,l:Z-I,r:ne+I,b:he-I,t:ge+I,pad:I,closed:ee,fence:T})}for(const P of[...C,...(e.distantBuildings||[]).filter(Pn)])ue(P,.45);for(const P of[...A,...(t?.coast||[]).filter(Pn)])(!P.kind||P.ocean||["water","beach"].includes(P.kind))&&ue(P,1);for(const P of jo(z.roads,g.roads,e.distantRoads))ue(P,(P.width||5)/2+.45,!1);for(const P of k)ue({points:[P.a,P.b]},P.width/2+.22,!1,P.kind==="fence");for(const P of e.gates||[])ue({points:[P]},2.5,!1);for(const P of e.gaps||[])ue({points:[[P.west,P.north],[P.east,P.north],[P.east,P.south],[P.west,P.south]]});l?.group?.traverse?.(P=>{for(const I of P.userData.treeShadows||[])V.push(I)});function ce(P,I,ee=!1,T=!1,Z=null){const[ne,he]=P,[ge,pe]=w(P);if(Math.hypot(ge,pe)+I>Wt||Math.max(Math.abs(ne),Math.abs(he))+I>Mt||Math.abs(ge)<a/2+15+I&&Math.abs(pe)<r/2+15+I)return;for(const ze of _){if(ne+I<ze.l||ne-I>ze.r||he+I<ze.b||he-I>ze.t||ee&&ze.fence)continue;if((ze.row.points.length===1?(ne-ze.row.points[0][0])**2+(he-ze.row.points[0][1])**2:He(ze.row,P,ze.closed))<=(ze.pad+I)**2)return}const ke=T?.61:1;if(V.some(ze=>ze!==Z&&(ze.x-ge)**2+(ze.z-pe)**2<((ze.r+I)*ke+(T?0:.28))**2))return;const je=M(ge,pe);if(!Number.isFinite(je))return;const Ae=T?1.35:.65,Be=T?.35:.1;for(const[ze,Ne]of[[I,0],[0,I],[-I,0],[0,-I]]){const Xe=M(ge+ze,pe+Ne);if(!Number.isFinite(Xe)||Math.abs(Xe-je)>I*Ae+Be)return}return{x:ge,y:je,z:pe,r:I,phase:ne*2.137+he*4.711}}let re=0;const Se=k.filter(P=>P.kind==="fence").sort((P,I)=>{const ee=((P.a[0]+P.b[0])*.5-i[0])**2+((P.a[1]+P.b[1])*.5-i[1])**2,T=((I.a[0]+I.b[0])*.5-i[0])**2+((I.a[1]+I.b[1])*.5-i[1])**2;return ee-T}),we=x?2.4:2;for(const P of Se){if(re>=b)break;const[I,ee]=P.a,T=P.b[0]-I,Z=P.b[1]-ee,ne=Math.hypot(T,Z),he=Math.max(1,Math.ceil(ne/we)),ge=P.height??1.4,pe=P.agri?.075:.095,ke=P.agri?4020292:5988711,je=P.agri?6060131:9212568;for(let Ae=0;Ae<=he&&re<b;Ae++){const Be=ce([I+T*Ae/he,ee+Z*Ae/he],.12,!0);if(!Be)continue;const{x:ze,y:Ne,z:Xe}=Be;V.push(Be),re++,q.push([ze,Ne+ge*.5-.11,Xe,pe,ge+.22,pe,0,ke],[ze,Ne+ge+.02,Xe,pe*1.34,.06,pe*1.34,0,je])}}const le=(P,I)=>P[0]-I[0]||P[1]-I[1],Re=No(S);let se=Re;Re.length===S.length?g.roads!==S&&(se=No(g.roads)):Re.some(P=>P.points.length>2)&&(se=qo({roads:Re}).visual.roads);const G=[],E=[];for(const P of se){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!["minor","service","tertiary","secondary"].includes(P.roadClass)||!(P.width>=2&&P.width<=14)||L.length>=y)continue;let I=bs,ee=0,T;const Z=P.points.reduce((ne,he,ge,pe)=>ge?ne+Math.hypot(he[0]-pe[ge-1][0],he[1]-pe[ge-1][1]):0,0);for(let ne=1;ne<P.points.length&&L.length<y;ne++){const[he,ge]=P.points[ne-1],pe=P.points[ne][0]-he,ke=P.points[ne][1]-ge,je=Math.hypot(pe,ke);if(je>0&&je<2e3){for(;I<je&&L.length<y;I+=Lt)if(!(ee+I<4||Z-ee-I<4)&&!(I<4&&ne>1&&!Vo(P.points[ne-2],P.points[ne-1],P.points[ne]))&&!(je-I<4&&ne+1<P.points.length&&!Vo(P.points[ne-1],P.points[ne],P.points[ne+1])))for(const Ae of[1,-1]){const Be=Ae*ys(P.width),ze=[he+(I*pe-Be*ke)/je,ge+(I*ke+Be*pe)/je];if(Ae===1&&Math.hypot(ze[0]-i[0],ze[1]-i[1])+hn>Wt)break;const Ne=ce(ze,hn);if(!Ne||L.some(Je=>Math.hypot(Je.x-Ne.x,Je.z-Ne.z)<23))continue;const{x:Xe,y:ot,z:Ze}=Ne,st=8.65+.36*Math.sin(Xe+Ze),jt=-Math.atan2(ke,pe)-n*Math.PI/180+Math.PI/2;L.push(Ne),q.push([Xe,ot+st/2-.3,Ze,.21,st+.6,.21,0,10328462,!0],[Xe,ot+st-.43,Ze,2.15,.13,.13,jt,7169886]);for(const Je of[-.91,-.49,.49,.91])q.push([Xe+Math.cos(jt)*Je,ot+st-.25,Ze-Math.sin(jt)*Je,.11,.24,.11,0,7831413]);const lt={pos:Ne,en:ze,sign:Ae,angle:jt,width:P.width,roadClass:P.roadClass,station:ee+I,top:ot+st-.13,studs:q.slice(-4)};if(_o(T,lt,(Je,$)=>ce(Je,$,!1,!1,T.pos),q)&&G.push({points:[T.en,ze],bottom:Math.min(T.top,lt.top)-.62}),T=lt,E.push(lt),Ae===1&&Math.hypot(Xe,Ze)>no-Lt-hn)for(const Je of[-Lt,Lt]){if(lt.station+Je<0||lt.station+Je>Z)continue;const $=[ze[0]+Je*pe/je,ze[1]+Je*ke/je],[de,ve]=w($);if(Math.hypot(de,ve)+hn<=no)continue;const Te=M(de,ve);Number.isFinite(Te)&&G.push({points:[ze,$],bottom:Math.min(lt.top,Te+9.75)-.62})}V.push(Ne);break}ee+=je,I-=je}}}const J=_a(f?.near),ye=_a(f?.far),H=(P,I,ee=!1)=>J?.(P,I,ee)??ye?.(P,I,ee),be=(P,I)=>P.some(ee=>He(ee,I,!0)===0),xe=A.filter(P=>P.kind==="grass").concat(j.flatMap(P=>(P.holes||[]).map(I=>({points:I}))));let Pe=13791;const Me=()=>(Pe=Pe*16807%2147483647)/2147483647;function X(P,I,ee=!1,T=!1){if(!T&&(hs(e.coverGrid,P,I)||D.some(ne=>He(ne,P,!0)<=I*I)))return;const Z=ce(P,I,!1,ee);if(Z){for(const ne of G)if(He(ne,P,!1)<(I+1.1)**2&&(Z.cap=Math.min(Z.cap??1/0,ne.bottom-Z.y-1.85),Z.cap<2))return;return Z}}function Q(P,I=!1){V.push(P);const{x:ee,y:T,z:Z,r:ne}=P,he=I?.58+ne*(.64+.46*Me()):.48+ne*(.55+.5*Me()),ge=I?ne*(.76+.22*Me()):ne*(.72+.28*Me());K.push([ee,T-.15,Z,ne,he,ge,Me()*6.283,new Ee(.72+.24*Me(),.75+.22*Me(),.7+.22*Me()),I?1:0,null,P.cap,P.phase])}const O=[];for(const P of se){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!(P.width>=2&&P.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(P.roadClass))continue;const I=[];let ee=6;for(let T=1;T<P.points.length;T++){const[Z,ne]=P.points[T-1],he=P.points[T][0]-Z,ge=P.points[T][1]-ne,pe=Math.hypot(he,ge);if(pe>0&&pe<2e3){for(;ee<pe;ee+=11){const ke=ee;for(const je of[-1,1]){const Ae=je*(P.width/2+3.1),Be=[Z+(ke*he-Ae*ge)/pe,ne+(ke*ge+Ae*he)/pe],ze=Math.hypot(Be[0]-i[0],Be[1]-i[1]);ze<Wt&&I.push({p:Be,dist:ze})}}ee-=pe}}I.sort((T,Z)=>T.dist-Z.dist||le(T.p,Z.p)),I.forEach((T,Z)=>O.push({...T,rank:Z}))}for(const{p:P}of O.sort((I,ee)=>I.rank-ee.rank||I.dist-ee.dist||le(I.p,ee.p))){if(K.length>=(x?16:32))break;if(be(D,P))continue;const I=X(P,1.32+Me()*1.15);!I||K.some(([ee,,T])=>Math.hypot(I.x-ee,I.z-T)<8)||Q(I,K.length%4===1)}const Ue=K.length;let fe=0;const R=Math.min(W-K.length,x?24:84);for(const P of yr(D,i,Wt,R)){const I=X(P,1.18,!1,!0);if(I&&(I.cap=Math.min(I.cap??1/0,3.1+.42*Math.sin(I.phase)),Q(I),++fe>=R))break}const Y=x?N?920:380:N||j.length?2600:1100;if(J||ye||j.length||e.coverGrid?.length||N)for(let P=0;P<Y&&K.length<W;P++){const I=P*2.399963,ee=16+116*Math.sqrt(Me()),T=i[0]+ee*Math.cos(I),Z=i[1]+ee*Math.sin(I),ne=[T,Z],[he,ge]=w(ne),pe=B(he,ge)>=.15,ke=be(j,ne);if(!ke&&be(xe,ne))continue;const je=ke||Yt(e.coverGrid,T,Z)>=.52;if(!je&&Yt(e.coverGrid,T,Z,"grass")>.5)continue;if(!je){if(pe&&!J&&!ye){if(C.some(Be=>He(Be,ne,!0)<225))continue}else if(!H(T,Z,pe)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Be,ze])=>H(T+Be,Z+ze,pe)).length<(pe?2:3))continue}const Ae=X(ne,1.25+(je?2.85:2.35)*Me(),je||pe);Ae&&Q(Ae,Me()<(pe||be(U,ne)?.54:.44))}if(!K.length&&!q.length)return null;const oe=new yn,ae=new oa,te=new Ee;oe.name="근경 식생·도로변 시설",oe.userData.siteBackdrop=!0,oe.userData.counts={trees:K.length,roadside:Ue,poles:L.length,posts:re},fe&&(oe.userData.counts.orchardTrees=fe),oe.position.set(a/2,0,r/2),oe.scale.x=-1;function ie(P,I,ee,T){const Z=new dn(I,ee,T.length);Z.name=P,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,T.forEach(([ne,he,ge,pe,ke,je,Ae,Be],ze)=>{ae.position.set(ne,he,ge),ae.scale.set(pe,ke,je),T[ze][9]?ae.quaternion.copy(T[ze][9]):ae.rotation.set(0,Ae,0),ae.updateMatrix(),Z.setMatrixAt(ze,ae.matrix),Z.setColorAt(ze,te.set(Be))}),I.morphAttributes.position&&(T.forEach((ne,he)=>Z.setMorphAt(he,{morphTargetInfluences:[ne[8]?1:0]})),Z.morphTexture.needsUpdate=!0),oe.add(Z)}q.length&&ie("도로변 전주·울타리 기둥",Ar(q),new en,q);let me;if(K.length){const P=Ns(oe,null);oe.userData.applySeason({season:o});const I=[],ee=[K.filter(T=>!T[8]),K.filter(T=>T[8]===1)];!fe&&(!ee[0].length||!ee[1].length)&&(ee[0]=K.filter((T,Z)=>Z%2===0),ee[1]=K.filter((T,Z)=>Z%2===1));for(let T=0;T<2&&T<K.length;T++){const Z=ee[T];if(!Z.length)continue;const ne=T===1,he=hl(ne,x);let ge=0;for(let ke=1;ke<he.pos.length;ke+=3)ge=Math.max(ge,he.pos[ke]);for(const ke of Z)ke[10]&&(ke[4]=Math.min(ke[4],ke[10]/ge)),I.push({x:ke[0],z:ke[2],r:ke[3],h:ge*ke[4],evergreen:ne,phase:ke[11]});Yo(oe,"근경 수목",he,P,ne?"pine":"broad");const pe=oe.children.at(-1);oe.remove(pe),pe.geometry.setAttribute("treePhase",new rs(Float32Array.from(Z,ke=>ke[11]),1)),ie(pe.name,pe.geometry,pe.material,Z)}if(delete oe.userData.treeShadows,c?.domElement&&(me=_s([],I,M)),me){if(s||l?.level){const T=me.mesh.geometry;me.mesh.geometry=ra(T,M,!0),T.dispose()}me.mesh.name="근경 수목 그림자",me.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),oe.add(me.mesh)}}return{group:oe,poleEnds:E,dispose(){oe.removeFromParent(),me&&(oe.remove(me.mesh),me.dispose(),me=null);for(const P of oe.children)P.dispose(),P.geometry.dispose(),P.material.dispose();oe.clear()}}}const Zo=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Bn=512,Uo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,cc=`
precision highp float;
uniform sampler2D nearMap;
uniform vec2 texel;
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

  outColorOsc = vec4(meanRgb, clamp(osc * 8.0, 0.0, 1.0));
  outTensor = vec4(
    0.5 + 0.5 * clamp(linTensor.x * 10.0, -1.0, 1.0),
    0.5 + 0.5 * clamp(linTensor.y * 10.0, -1.0, 1.0),
    clamp(gradMag * 10.0, 0.0, 1.0),
    clamp(microStd * 8.0, 0.0, 1.0)
  );
}`,fc=`
precision highp float;
uniform sampler2D featA, featB;
uniform vec2 stepUv;
in vec2 vUv;
layout(location = 0) out vec4 outWeightA;
layout(location = 1) out vec4 outWeightB;

void main() {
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
}`,uc=`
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
}`;function Va(e,t){const s=new cs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of s.textures)n.minFilter=Vt,n.magFilter=Vt,n.wrapS=ua,n.wrapT=ua,n.generateMipmaps=!1;return s}function dc(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const n=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Va(n,i),r=Va(n,i),f=new kt;f.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));const c=new oi(-1,1,1,-1,0,1),o=new ai,l=new pt(f,null);l.frustumCulled=!1,o.add(l);const u=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:cc,uniforms:{nearMap:{value:t},texel:{value:new qt(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:fc,uniforms:{featA:{value:r.textures[0]},featB:{value:r.textures[1]},stepUv:{value:new qt(1/n,1/i)}},depthTest:!1,depthWrite:!1}),h=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:uc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new qt(1/n,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(r),e.render(o,c),l.material=d,e.setRenderTarget(a),e.render(o,c),l.material=h,e.setRenderTarget(r),e.render(o,c),h.uniforms.srcA.value=r.textures[0],h.uniforms.srcB.value=r.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(o,c)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,r.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:i,bytes:n*i*4*2,dispose(){a.dispose()}}}const hc=`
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
};`;async function pc(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([hc],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,r)=>{const f=()=>{s?.removeEventListener("abort",c),i.terminate(),URL.revokeObjectURL(n)},c=()=>{f(),r(new DOMException("Aborted","AbortError"))};if(s?.aborted){c();return}s?.addEventListener("abort",c,{once:!0}),i.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function mc(e,t,s){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const r=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const c=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!c.ok)throw new Error("material");const o=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||o.width!==t||o.height!==t)throw new Error("material size");r.drawImage(o,0,0),i.set(r.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function gc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=Zo.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await pc(i,Bn,e)??await mc(i,Bn,e),r=new si(a,Bn,Bn,Zo.length);return r.wrapS=r.wrapT=Dn,r.generateMipmaps=!0,r.minFilter=nn,r.magFilter=Vt,r.anisotropy=t,r.needsUpdate=!0,r}function vc(e,t,s,n){const i=e.domElement,a=new AbortController,{signal:r}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new $e(...n.dir).normalize()}};let c=!1,o=!1,l=null;function u(h){o||!h?.near?.texture||(l?.dispose(),l=dc(e,h.near.texture),f.scanWeightA.value=l?.weightA??null,f.scanWeightB.value=l?.weightB??null,f.scanWeightsReady.value=l?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await gc(r,m);if(o||r.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${Bn}x${Zo.length}`,s()}catch{o||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){c||o||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(c=!0,i.dataset.groundDetail="loading",d())},dispose(){o=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,l?.dispose(),l=null,f.scanWeightA.value=null,f.scanWeightB.value=null,c&&delete i.dataset.groundDetail}}}const Na=`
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

 // 논(5)·밭 이랑(6): 방향성(coh)이 뚜렷한 곳은 배각 구조 텐서(c2,s2) 축으로 정렬하고,
 // 방향성이 없는 평탄 필지는 등방 패치(sampleIsoLayer)로 부드럽게 수렴해 0°+45° 교차 격자 모아레를 원천 방지한다.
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
  mat2 rotA = dir2.x >= 0.0 ? mat2(1.0, 0.0, 0.0, 1.0) : mat2(0.0, 1.0, -1.0, 0.0);
  mat2 rotB = dir2.y >= 0.0 ? mat2(0.70710678, 0.70710678, -0.70710678, 0.70710678)
                            : mat2(0.70710678, -0.70710678, 0.70710678, 0.70710678);
  float wx = dir2.x * dir2.x;
  float wy = dir2.y * dir2.y;
  float a = wx / max(0.0001, wx + wy);
  float b = 1.0 - a;
  vec3 sA = textureGrad(scanDetail, vec3(rotA * p + vec2(0.13, 0.29) * layer, layer), rotA * dx, rotA * dy).rgb;
  vec3 sB = textureGrad(scanDetail, vec3(rotB * p + vec2(0.47, 0.71) * layer, layer), rotB * dx, rotB * dy).rgb;
  vec3 vA = vec3(sA.x - 0.5, (sA.yz - 0.5) * 2.0 * rotA);
  vec3 vB = vec3(sB.x - 0.5, (sB.yz - 0.5) * 2.0 * rotB);
  float foot = max(length(dx), length(dy));
  float mipComp = 1.0 + 0.34 * smoothstep(0.0025, 0.020, foot) * (1.0 - smoothstep(0.07, 0.16, foot));
  vec3 aligned = (a * vA + b * vB) * (min(1.36, inversesqrt(a * a + b * b)) * mipComp);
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

 float computeGroundGrain(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint) {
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
  return 1.0 + detailAcc.x * 1.05 + deltaShade * 0.52;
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
`;async function xc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},n]=await Promise.all([ti(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:r,height:f,type:c}=new s().parse(i);if(r!==1024||f!==512||a.length!==4*r*f)return null;const o=new xn(a,r,f,ii,c);return o.colorSpace=ri,o.wrapS=Dn,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=nn,o.magFilter=Vt,o.needsUpdate=!0,new In({side:fs,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new Ee},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ta(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function bc({skyScene:e,renderer:t,wake:s}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,r=null,f=null,c=null,o=null,l,u=!1;function d(){a++,r&&n.material===f&&(n.material=r),r=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!c){const x=o=new AbortController;l=setTimeout(()=>x.abort(),12e3),c=xc(x.signal).then(y=>y&&(u||x.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):f=y).catch(()=>null).finally(()=>clearTimeout(l))}return c}async function p(x,y=x){const b=r?.uniforms??n?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(u||w||!n||i?.dataset?.aerial!=="active"||!Ta(x,y))return d(),!1;const M=++a,z=n.material,S=f||await m();if(!S||u||M!==a||i.dataset.aerial!=="active"||n.material!==z||!Ta(x,y))return!1;z!==S&&(r=z);const g=S.uniforms;return g.horizon.value.copy(r.uniforms?.horizon?.value??new Ee(12374749)),g.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),g.targetAlt.value=x.alt*Math.PI/180,n.material=S,s?.(),!0}function v(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(l),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=c=o=null)}return{show:p,pause:d,dispose:v}}const Wa=[60,80],Jn=`smoothstep(${Wa[0]}.,${Wa[1]}.,length(blendView))`,Po=new WeakMap;function Os(e){return Po.has(e)||Po.set(e,{value:0}),Po.get(e)}function Oa(e,t=0){Os(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function yc(e,t,s,n,i){const a=new Map;function r(c){const o=t?.__neoTexCache?.near,l=c?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!c.userData.siteBackdrop||a.has(c))return;const u=l.clone(),d=c.geometry.parameters,h=c.position,m=({position:p})=>new $e((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(n?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,v){l.onBeforeCompile.call(this,p,v),p.uniforms.yardAerialRadius=Os(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new qt(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Jn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},c.material=u,a.set(c,()=>{c.material===u&&(c.material=l),u.dispose()})}for(const c of e.children)r(c);const f=c=>r(c.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const c of a.values())c();a.clear()}}const Jo=Math.PI/180,wc=2*Math.PI*6378137,Mc=Math.atan(Math.sinh(Math.PI))/Jo,kc=19,Sc=(e,t)=>(e%t+t)%t,Et=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function zc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function Cc(e,t,s){const{c:n,s:i}=e;return[-t*n+s*i,-t*i-s*n]}function Gs(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Ac(e,t){return Gs(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Hs(e,t,[s,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,n],[s+i,n],[s+i,n+i],[s,n+i]]}}function Ga(e,t,s,n,i){const{x:a,y:r,n:f,step:c}=zc(e,t),o=n/c,l=Math.floor(a-o),u=Math.ceil(a+o),d=Math.max(0,Math.floor(r-o)),h=Math.min(f,Math.ceil(r+o)),m=u-l,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const v=(b,w)=>Cc(e,(b-a)*c,(r-w)*c),x=[];for(let b=d;b<h;b++)for(let w=l;w<u;w++){const M={z:t,x:Sc(w,f),y:b},z=[v(w,b),v(w+1,b),v(w+1,b+1),v(w,b+1)];x.push(Hs({tile:M,col:w-l,row:b-d,inner:s,outer:n,corners:z},M,[0,0,1]))}const y={z:t,columns:m,rows:p,metresPerTile:c,west:(l-a)*c,north:(r-d)*c,corners:[v(l,d),v(u,d),v(u,h),v(l,h)]};return{cells:x,bounds:y}}function jc(e={}){const{origin:t,offset:s=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:r=16,maxTiles:f=74}=e||{},{longitude:c,latitude:o}=t||{};if(!Array.isArray(s)||s.length!==2||![c,o,n,i,a,...s].every(Number.isFinite)||Math.abs(c)>180||Math.abs(o)>Mc||!(i>0&&a>i)||![16,17].includes(r)||!Number.isSafeInteger(f)||f<0)return Et("invalid");const l=o*Jo,u=n%360*Jo,d=wc*Math.cos(l),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(c+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return Et("extent");const m=Ga(h,kc,0,i,f);if(!m)return Et("budget");const p=m.cells;for(let v=r;v>=16;v--){const x=Ga(h,v,i,a,f-p.length);if(!x)continue;const y=x.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:v,near:p,far:y,nearGrid:m.bounds,farGrid:x.bounds,tiles:[...p,...y].map(b=>b.tile)}}return Et("budget")}function Uc(e,t){if(e?.mode!=="aerial")return Et(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return Et("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const r=n[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Et("missing");if(!Gs(r.tile,f.tile))return Et("mismatch");const c=Ac(r.tile,f.source);if(!c)return Et("mismatch");i.push(Hs(r,f.source,c))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function Pc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Bc({z:e,x:t,y:s}){const n=Pc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const It=({z:e,x:t,y:s})=>[e,s,t].join("/"),_n=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function po(e){try{e?.close()}catch{return!1}}async function Rc(e,t,s,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await i.blob();if(n.aborted||!(r?.size>=1024))return null;const f=await s(r,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(po(f),null):f}function Dc(e,t,s){return new Promise(n=>{const i=new AbortController;let a=!1;function r(o){if(a){po(o);return}a=!0,clearTimeout(c),s.delete(f),n(o)}function f(){r(null),i.abort()}const c=setTimeout(f,t.timeoutMs);s.add(f),Rc(e,t.fetchImpl,t.decode,i.signal).then(r,()=>r(null))})}function Ic(e,t,s){s.users++;const n=e.z!==t.z,i=s.image.width/(n?2:1),a=s.image.height/(n?2:1);let r=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return r?null:s.image},release(){r||(r=!0,--s.users===0&&(po(s.image),s.image=null))}}}function Fc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:n},r=new Set;let f=0;function c(){for(;f<i&&r.size;){const d=r.values().next().value;r.delete(d),d()}}function o(d,h){return new Promise((m,p)=>{function v(){r.delete(x),m(null)}function x(){h.delete(v),f++,d().then(m,p).finally(()=>{f--,c()})}r.add(x),h.add(v),c()})}async function l(d,{signal:h,requireComplete:m=!1}={}){const p=Array.from(d,Bc),v=new Set;let x=!1;const y=new Map,b=new Map,w=()=>{for(const k of v)k();v.clear()};function M(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||h?.aborted)return null;let A;try{A=e({...k,path:It(k)})}catch{return null}if(!A)return null;for(let U=0;U<C&&!x&&!h?.aborted;U++){const j=await Dc(A,a,v);if(j)return{image:j,users:0}}return null}async function S(k){const C=_n(k),A=It(C);return y.has(A)||y.set(A,o(()=>z(C,1),v).then(U=>(b.set(A,U),U))),y.get(A)}async function g(k,C,A=!1){const U=[];for(const B of k){const N=It(B);b.has(N)||(b.set(N,null),U.push(B))}let j=0;async function D(){for(;j<U.length&&!x&&!h?.aborted;){const B=U[j++],N=await o(()=>z(B,C),v);b.set(It(B),N),A&&!N&&!x&&!h?.aborted&&(!B.z||!await S(B))&&(x=!0,w())}}await Promise.all(Array.from({length:Math.min(i,U.length)},D)),M()}M(),h?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(It)),C=m&&!p.some(j=>j.z>0&&k.has(It(_n(j))));if(await g(p,3,C),x)return{tiles:p.map(()=>null),release(){}};const A=p.filter(j=>j.z>0&&!b.get(It(j)));A.length&&await g(A.map(_n),1),M();const U=p.map(j=>{const D=b.get(It(j))||!j.z?j:_n(j),B=b.get(It(D));return B?Ic(j,D,B):null});return{tiles:U,release(){for(const j of U)j?.release()}}}finally{h?.removeEventListener("abort",w);for(const k of b.values())k&&!k.users&&po(k.image);b.clear()}}async function u(d,h){return(await l([d],h)).tiles[0]}return{loadTile:u,loadTiles:l}}const Ec=Fc({urlFor:({path:e})=>Bi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),fn=256;function Vn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Lc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:s}}function _c(e,t,s,n=.35){const i=new Uint8ClampedArray(e),a=t*4,r=1+4*n;for(let f=1;f<s-1;f++)for(let c=1;c<t-1;c++){const o=f*a+c*4;for(let l=0;l<3;l++){const u=o+l;e[u]=r*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Ha(e,t,s,n,[i,a],r,f=!1){const c=document.createElement("canvas");c.width=e.columns*fn,c.height=e.rows*fn;try{const o=c.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:v,sx:x,sy:y,sw:b,sh:w}=s[n+h];o.drawImage(v,x,y,b,w,m*fn,p*fn,fn,fn)}if(f){const h=o.getImageData(0,0,c.width,c.height);_c(h.data,c.width,c.height),o.putImageData(h,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new lo(c);r.push(l),l.colorSpace=co,l.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:l,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(o){throw c.width=c.height=0,o}}async function Vc({pin:e,offset:t=[0,0],bearing:s=180,signal:n}={}){if(Vn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=jc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:f}=Lc(n);let c,o=!1;try{c=await Ec.loadTiles(i.tiles,{signal:n,requireComplete:!0}),Vn(n);const l=Uc(i,c);if(l.mode!=="aerial")return null;const u=Ha(l.nearGrid,l.near,c.tiles,0,a,r,!0),d=Ha(l.farGrid,l.far,c.tiles,l.near.length,a,r);return Vn(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:d,dispose:f}}catch(l){if(Vn(n),l?.name==="AbortError")throw l;return null}finally{c?.release(),o||f()}}const qa=3;function Nc({radius:e=50,w:t,d:s,offset:n=[0,0],bearing:i=180}){if(![e,t,s,i,...n].every(Number.isFinite)||n.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-qa,outer:e+qa,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function Tc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),n=s?e.near:e,i=s?e.far:e;for(const a of[n,i]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function Wc(e,{near:t,far:s}){const n=i=>new da(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new qt(e.x,e.z)},blendGrid:{value:new da(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(s)},blendRange:{value:new qt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Nn(e,t,s){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Oc(e,t,s){const n=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,n.onBeforeCompile=function(a,r){if(e.onBeforeCompile.call(this,a,r),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Nn(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?Na:""}
   `+Nn(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Jn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Nn(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Jn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?Na:""}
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
  `+Nn(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Jn};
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
     ${t==="ground"&&a.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      // A gentle rise already fills a large angle when the observer is
      // on the ground. Blend back to the terrain shader on such slopes.
      float steep=1.-smoothstep(.965,.9995,normalize(vSlope).y);
      fBlend*=1.-steep*(1.-smoothstep(.12,.4,rise));
     `:""}
     ${t==="ground"&&a.fragmentShader.includes("float mappedSand=0.;")?`
      // Keep the aerial footprint but restore fine sand relief at walking height.
      float sandDetail=mappedSand*(1.-smoothstep(18.,70.,length(blendView)));
      fBlend*=1.-.57*sandDetail;
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(sampleBlend).rgb,fBlend);
     ${t==="cover"&&a.fragmentShader.includes("varying float cropPhase;")?`
     // Keep measured photo colours. Restore row relief lost in oblique mip levels.
     if(enKind.z>1.5){
       float freq=enKind.z>3.5?1.571:(enKind.z>2.5?7.:3.2);
       float wave=cropPhase*freq;
       float fade=(1.-smoothstep(.65,2.9,fwidth(wave)))*(1.-smoothstep(28.,85.,length(blendView)));
       float depth=enKind.z>3.5?.14:(enKind.z>2.5?.045:.11);
       gl_FragColor.rgb*=1.+fBlend*fade*depth*cos(wave);
     }
     `:""}
     ${i?`
     // 건물 주변 150m 안에서만 7종 실사 디테일 밝기 결을 얹고, 150m 밖 원경은 지금 그대로 둔다(사장님 2026-12-18 1번 안).
     float radial150=1.-smoothstep(136.,150.,length(enBlend-blendGrid.zw));
     float viewFade=1.-smoothstep(165.,245.,length(blendView));
     float nearWeight=fBlend*detailBlend*radial150*viewFade;
     if(scanReady>.5 && nearWeight>.004){
      vec3 photoSrgb=linearToOutputTexel(vec4(sampleBlend.rgb,1.)).rgb;
      vec2 landHint=${t==="ground"&&a.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":t==="cover"&&a.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      float grain=computeGroundGrain(enBlend,uvN,photoSrgb,landHint);
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function Gc({ground:e,group:t,options:s,atlas:n,detail:i,verify:a}){const r=Nc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Tc(n,r),c=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new $e(.49,.72,.49)}}:null,o={...Wc(r,f),...c,...i?.uniforms},l=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:v,mat:x}of l)p.material===x&&(p===e&&(v.map=x.map),p.material=v),x.dispose()}}function m(p,v){const{material:x}=p;if(Array.isArray(x)||p.isInstancedMesh)throw Error("unsupported surface");const y=Oc(x,v,o);l.push({mesh:p,material:x,mat:y})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const v=p.geometry.attributes;if(v.roadInfo)m(p,"road");else if(v.parking)m(p,"parking");else{if(v.edge)return;v.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,v,x,...y){u?.call(this,p,v,x,...y),i.consider(x)}),{restore:h}}catch(p){throw h(),p}}function Hc(e,t,s){const n=e.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new cs(2,2),a=e.getRenderTarget(),r=e.debug,f=r.onShaderError,c=r.checkShaderErrors;let o=!0;try{return r.onShaderError=()=>{o=!1},r.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=c,r.onShaderError=f,i.dispose()}}function Tn(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function qc(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Wn=new WeakMap;function Xc(e,t,s){let n=Wn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),f=Vc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));n={key:t,controller:a,pending:f},Wn.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Wn.get(e)!==n||(Wn.delete(e),n.controller.abort())}}}function Yc({scene:e,skyScene:t,camera:s,renderer:n,w:i,d:a},r,f){const c=n.domElement;let o,l,u,d,h,m=0;function p(g){!c?.dataset||c.dataset.aerial===g||(c.dataset.aerial=g,c.dispatchEvent(new Event("neo-aerial")))}function v(){h?.dispose(),h=null,o?.release(),o=null}let x;function y(g,k,C,A,U){try{g.nature=lc({...k,w:i,d:a,level:C.level,atlas:U,renderer:n,sun:A,layout:C}),g.nature&&e.add(g.nature.group)}catch{g.nature?.dispose(),g.nature=null}try{const j=oc({...k,nearPoles:g.nature?.poleEnds,w:i,d:a,level:C.level,atlas:U,renderer:n,sun:A});j&&(j.group.name="site-horizon-belt",e.add(j.group),g.horizon=j)}catch{g.horizon=null}}function b(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function w(g,k){b(),!(!g?.data||!k||g.regional||l)&&(x={},y(x,g,k,g.sun))}function M(){b(),++m,Oa(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function z(){M(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const g=o;o=null,g&&queueMicrotask(g.release)}function S(g,k,C){b();const{pin:A,offset:U=[0,0],bearing:j=180,data:D}=g;if(!k||!D||!A||g.regional||!ba(globalThis.location)){z(),w(g,k);return}if(u===g){w(g,k),p("fallback");return}u=null;const B=[A.latitude,A.longitude,...U].join("/"),N=++m;B!==o?.key&&(v(),o=Xc(c,B,{pin:A,offset:U,bearing:j})),p("loading"),o.pending.then(W=>{if(N===m){try{if(!W||!ba(globalThis.location)){u=g,v(),w(g,k),p("fallback"),f();return}const _=n.capabilities.getMaxAnisotropy?.()||1;for(const K of[W.near?.texture,W.far?.texture])K&&K.anisotropy!==_&&(K.anisotropy=_,K.needsUpdate=!0);const V={w:i,d:a,bearing:j,offset:U,radius:qc(D)},L=!g.day||g.day==="now"?Tn(j):g.sun;h?h.updateAtlas?.(W):h=vc(n,W,f,L?.dir?L:Tn(j)),L?.dir&&h.uniforms.scanLight.value.set(...L.dir).normalize(),l={layer:Gc({ground:r,group:k.group,options:V,atlas:W,detail:h,verify:()=>Hc(n,e,s)}),layout:k},y(l,g,k,L,W),k.setAerial(!0,W),Oa(e,V.radius),(!g.day||g.day==="now")&&C(Tn(j)),p("active"),d??=bc({skyScene:t,renderer:n,wake:f}),d.show(Tn(j),g).catch(()=>d?.pause())}catch{const _=!!l;z(),u=g,_&&C(g.sun),w(g,k),p("fallback")}f()}})}return{pause:M,show:S,showVector:w,dispose:z}}const Rn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Xa={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Kc(e,t){const s=new AbortController,{signal:n}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const r=await a.blob();if(n.aborted)return;const f=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const c=new ui(f);c.flipY=!1,c.colorSpace=co,c.wrapS=Dn,c.needsUpdate=!0,i.texture=c}).catch(()=>{}),i}const Bo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function $c(e){return()=>(e=e*16807%2147483647)/2147483647}function Zc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new xn(t,128,128,is);return s.wrapS=s.wrapT=Dn,s.generateMipmaps=!0,s.magFilter=Vt,s.minFilter=nn,s.needsUpdate=!0,s}const qs=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Jc({profile:e,weather:t,night:s,season:n,mapped:i,grain:a,haze:r,horizon:f,lightDir:c,join:o}){return new In({side:fs,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:c},sky:{value:s?new Ee(529970):new Ee(n.sky).lerp(r.value,e.clouds*.83)},autumn:{value:n===Rn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${qs}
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
      }`})}function Qc(e,t,s,n){const i=e.material,a=e.material=i.clone();return a.blending=ci,a.blendSrcAlpha=fi,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,f){i.onBeforeCompile.call(this,r,f),r.uniforms.siteJoin=t,r.uniforms.siteGrain=s,r.uniforms.siteSnow={value:n},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function ef({w:e,d:t,h:s,size:n,weather:i,night:a,grain:r,haze:f,time:c}){const o=new pt(new gn(n*14,n*14),new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:f,time:c,height:{value:s},size:{value:n},halfSize:{value:new qt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${qs}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function tf({size:e,w:t,d:s,h:n,weather:i,random:a,time:r,renderer:f,night:c}){const o=i==="snow",l=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),d=new Float32Array(u*l*3);for(let v=0;v<u;v++){const x=v*l*3;d[x]=a()-.5,d[x+1]=a(),d[x+2]=a()-.5,o||d.copyWithin(x+3,x,x+3)}const h=new kt;h.setAttribute("position",new bn(d,3));const m=new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:o},night:{value:c},size:{value:e},room:{value:new $e(t/2+.35,n+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new di(h,m):new hi(h,m);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function nf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),c=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||t.set([c,c,c,255],((f+o)*96+r+l)*4)}const s=new xn(t,96,96);return s.generateMipmaps=!0,s.magFilter=Vt,s.minFilter=nn,s.needsUpdate=!0,s}function of({group:e,w:t,d:s,size:n,season:i,random:a,weather:r},f,c){const o=us.clamp(n*.5,10,19)+6.5,l=i===Rn.winter;for(const u of[-1,0,1]){const d=new yn;d.name="site-trees",d.position.set(t/2+u*(t/2+o),0,u?s/2:s+o),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+o*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new dn(new Lo(.64,1,1,6),new en({color:6508610}),m*9),v=new dn(new Lo(1,1,.085,16),new en({color:r==="snow"?14213869:6577746}),m),x=new dn(new gn,new en({map:c,alphaTest:.43,side:on}),m*99),y=new dn(new gn(5,5),new In({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);y.renderOrder=2,d.add(p,v,x,y);const b=new oa,w=new $e(0,1,0),M=new Ee,z=(S,g,k,C)=>{const A=k.clone().sub(g);b.position.lerpVectors(g,k,.5),b.scale.set(C,A.length(),C),b.quaternion.setFromUnitVectors(w,A.normalize()),b.updateMatrix(),p.setMatrixAt(S,b.matrix)};for(let S=0;S<m;S++){const g=h*((S+.38+a()*.24)/m-.5),k=a()*3.1,C=3.9+a()*2.7,A=new $e(g,0,k),U=i.leaves[(S+u+1)%i.leaves.length];b.position.set(g,.043,k),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),v.setMatrixAt(S,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),y.setMatrixAt(S,b.matrix),z(9*S,A,new $e(g,C*.93,k),C*.018);for(let j=0;j<9;j++){const D=j*2.4+g,B=.45+j*.062,N=C*(l?(1-B)*.29:(1-B)*.41),W=new $e(g+N*Math.cos(D),C*B,k+N*Math.sin(D));j<8&&z(9*S+j+1,new $e(g,C*(B-.21),k),W,C*.006);for(let _=0;_<11;_++){b.position.copy(W),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,_*1.76,a()-.5);const V=C*(.19+a()*.13)*(l?1.3-B*.84:1);b.scale.set(V,V*(l?.75:1),1),b.updateMatrix();const L=S*99+j*11+_;x.setMatrixAt(L,b.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+B*.31),r==="snow"&&M.lerp(new Ee(15134450),_%3===0?.47:.12),x.setColorAt(L,M)}}}}}function af({scene:e,skyScene:t,camera:s,renderer:n,w:i,d:a,h:r,sun:f,sunRoof:c}){const o=e.userData.__neoBounds?.topH||r||4,l=Math.max(i,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),d=e.children.find(S=>S.userData.reviewGround),h=d?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let v=null,x=0,y=null;function b(){y?.dispose(),y=null}function w(){if(!v)return;const{group:S,sky:g,original:k,lights:C,grain:A,foliage:U}=v;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),h&&h.color.copy(k.ground),m&&(m.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:j,color:D,intensity:B}of C)j.color.copy(D),j.intensity=B;S.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),g?.dispose(),A.value.dispose(),U?.dispose(),v=null}function M(S){if(!v)return!1;const{animated:g,original:k,sky:C,sides:A}=v,U=y?.texture,j=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),s){const D=s.position,B=D.x-i/2,N=D.z-a/2,W=Math.hypot(B,D.y-o*.4,N);if(k.resetPaving&&!v.mapped&&(v.join.value=Math.min(.087,Math.abs(D.y)/(l*5.75))),n&&v.darkMap){const _=us.smoothstep(W/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*_)}e.fog.near=Math.max(l*.06,W-l*.89),e.fog.far=e.fog.near+v.range*Math.max(l,v.minSpan);for(const{line:_,side:V}of A)_.visible=D.y>o+9||(V?V*B:N)<Math.hypot(B,N)*.25}if(g){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(D-x)/1e3)),x=D}return g||!!j}function z(S){if(w(),!S){y&&queueMicrotask(()=>{v||b()});return}const{weather:g="clear",night:k=!1,mapped:C=!1}=S,A=Object.hasOwn(Bo,g)?Bo[g]:Bo.clear,U=Object.hasOwn(Rn,S.season)?Rn[S.season]:Rn.summer,j=$c(32873),D=(g==="rain"||g==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:n?.toneMappingExposure},N=[f,c].filter(Boolean).map(se=>({light:se,color:se.color.clone(),intensity:se.intensity})),W=f?f.position.clone().sub(f.target.position).normalize():new $e(.5,.8,-.3).normalize(),_=new yn,V=[];_.name="site-atmosphere";const L={value:Zc(j)},q={value:new Ee(vs(g,k))},K=q.value.clone();if(!C&&g!=="fog"){const se=k?g==="snow"?6385798:2635592:g==="rain"?5002847:g==="snow"?14017002:9145999;K.lerp(new Ee(se),.89)}const ue={value:0};!C&&g!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(B.resetPaving=Qc(d,ue,L,g==="snow"));const ce={size:l,w:i,d:a,h:o,season:U,profile:A,weather:g,night:k,mapped:C,group:_,renderer:n,random:j,time:p,grain:L,haze:q,horizon:K,lightDir:W,join:ue},re=u?Jc(ce):null,Se=re&&!k&&!C&&g!=="fog"&&g!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Xa,S.season)?Xa[S.season]:null;(y?.url||null)!==Se&&(b(),Se&&(y=Kc(Se,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const we=C||Se?null:nf(j),le=S.data?.distantBuildings?.length?g==="clear"?91:104:42;v={original:B,group:_,sky:re,mapped:C,darkMap:k&&C,grain:L,foliage:we,lights:N,sides:V,join:ue,range:A.range,animated:D,minSpan:g==="fog"?10:C?le:17},u&&(u.material=re),e.fog=new li(K,0,l*A.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:g==="rain"?.73:1)),v.relight=()=>{f&&W.copy(f.position).sub(f.target.position).normalize();for(const{light:se}of N)se.intensity*=k?.52:A.sunlight,se.color.lerp(new Ee(k?9418736:U.sun),k?1:.55)},v.relight(),h&&d.material.color.multiply(new Ee(k?11780828:g==="rain"?7702166:g==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:A.sunlight),we&&of(ce,V,we);const Re=[];if(k){const se=Math.max(9,Math.min(35,l*.86)),G=new ha(16766639,se*se*3.42,se*3.6,2);G.position.set(i*.72,o*1.45,-se);const E=new ha(9812976,se*se*1.9,se*3.6,2);E.position.set(-se*1.1,o*1.55,a*.91),C&&(G.position.set(i*.76+se*.25,o*1.6,-se*.8),E.position.set(-se*.76,o*1.68,a+se*.63),G.intensity*=1.58,E.intensity*=2.12),Re.push(G,E),_.add(G,E)}C&&(B.resetPaving=yc(e,n,g,k,Re)),(g==="rain"||g==="snow")&&_.add(ef(ce)),(g==="rain"||g==="snow")&&_.add(tf(ce)),_.traverse(se=>{se.userData.siteBackdrop=!0,se.userData.__noGtao=!0}),e.add(_),x=performance.now(),M(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>v?.relight(),get grain(){return v?.grain.value},dispose(){w(),b()}}}function sf([e,t,s,n],i,a,r){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),c=(f(e,t)+f(n,s))/2,o=Math.min(8,Math.max(1,Math.round(c/7))),l=Math.max(1,Math.round((f(e,n)+f(t,s))/3)),u=8,d=(m,p,v,x,y)=>[m[0]+v*(p[0]-m[0]),m[1]+x,m[2]+v*(p[2]-m[2]),y,v*o,-3,m[6]],h=[];for(let m=0;m<o;m++){const p=(m+.5)/o,v=d(e,t,p,0,0),x=d(n,s,p,0,l);let y,b;for(let w=0;w<=u;w++){const M=(m+w/u)/o,z=i*(1-(2*w/u-1)**2),S=d(e,t,M,z,0),g=d(n,s,M,z,l);w&&(a(y,S,g,b),h.push([y,v,S],[b,g,x])),y=S,b=g}}r(h)}function rf(e,t){let s=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),r=e[i],f=r[0]-a[0],c=r[1]-a[1],o=Math.hypot(f,c);if(o<3)continue;const l=-c/o,u=f/o,d=(a[0]+r[0])/2,h=(a[1]+r[1])/2,m=p=>{p<s&&(s=p,n={a,b:r,i,x:d,z:h,nx:l,nz:u,width:o})};m(200-Math.min(o,100));for(const[p,v,x,y,b]of t){if(Math.abs(d-p)>80+Math.abs(x)||Math.abs(h-v)>80+Math.abs(y))continue;const w=Math.min(1,Math.max(0,((d-p)*x+(h-v)*y)*b)),M=p+w*x-d,z=v+w*y-h,S=Math.hypot(M,z),g=(l*M+u*z)/S;S<70&&g>.45&&m(S+14*(1-g)-Math.min(20,o)*.28)}}return n}function lf(e,t){const s=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[r,f]=i[a-1],c=i[a][0]-r,o=i[a][1]-f,l=c*c+o*o;if(l>.01&&s.push([r,f,c,o,1/l]),s.length>=1200)return s}}return s}const it=[255,255,255],On=[32,34,39],Ya=[102,46,145],cf=[155,203,58],Jt=[11,66,130],Ft=[255,194,23],ff=[0,109,86],Ro=[203,39,47],uf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,it,Ya,1.05,[[0,.16,Ya],[.84,.16,cf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],it,1.02,[[0,.1,Jt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,it,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,ff],[.67,.26,Ro]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,On,Ft,1,[[.89,.11,Ft]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Ft,Jt,1.08,[[0,.15,Jt],[.85,.15,Jt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Ro,it,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Ft,it,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Jt,it,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,On,Ft,1,[[.86,.14,Ft]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],it,1,[[.88,.12,Ro]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,On,Ft,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,On,it,1.08,[[.93,.07,Ft]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],it,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],it,1.12,[[0,.12,Ft]],"left"],["bank",/^신한은행/,[18,75,173],it,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],it,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],it,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,it,Jt,1,[[0,.085,Jt]],"center"]],Ka=e=>"rgb("+e.join(",")+")";function df(e,t){for(const[s,n,i,a,r,f,c]of uf){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const o=n.exec(e);if(!o)continue;const l=e.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:i,letter:a,height:r,stripes:f,layout:c}}}function hf(e,t,s,n){const{title:i,branch:a,board:r,letter:f,stripes:c,layout:o}=t,l=(p,v,x,y,b)=>{e.fillStyle=Ka(p),e.fillRect(v,x,y,b)};l(r,0,0,s,n);for(const[p,v,x]of c)l(x,0,n*p,s,n*v);const u=o==="left",d=o==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&l(it,.08*s,0,.84*s,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=Ka(f),e.fillText(i,m,n*.51,s*h),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,n*.54,s*.245))}function $a(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function pf({a:e,b:t,nx:s,nz:n,height:i,levels:a,base:r=0,owner:f,shops:c,project:o},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of c){const{name:p,kind:v,floor:x=1}=m;if(!Number.isInteger(x)||x<1||x>a||typeof p!="string"||!p.trim())continue;h.has(x)||h.set(x,new Map);let y=1/0;if(o&&m.point?.every(Number.isFinite)){const[b,w]=o(m.point);y=(b-e[0])*n-(w-e[1])*s}h.get(x).set(p,{name:p,kind:v,along:y})}for(const[m,p]of h){const v=m>1,x=.86*u/p.size;let y=0;const b=[...p.values()];o&&b.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of b){const z=v?null:df(w,M),S=v?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),g=r+(v?(m-.46)*d:Math.min(d-.19-S/2,.81*d)),k=.07+.86*(y+++.5)/p.size;l.push({profile:z,owner:f,name:w,kind:M,glass:v,nx:s,nz:n,y:g,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+s*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function mf(e,{profile:t,name:s,kind:n,glass:i,w:a,h:r},f,c,o,l){if(e.save(),e.translate(f,c),e.scale(o/a,l/r),t){hf(e,t,a,r),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*r?r:0;i||(e.fillStyle=$a(n),e.fillRect(0,0,a,r),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*r),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,r),e.font="bold "+.75*r+"px sans-serif",e.fillStyle=$a(n),e.fillText("약",u/2,r/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*r+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=r*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,r/2,d)),e.fillText(s,h,r/2,d),e.restore()}const Gn=()=>{};function gf(e,t){if(!globalThis.document||!t?.length)return Gn;const s=[];for(const b of t)b.shops?.length&&pf(b,s);if(!s.length)return Gn;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),r=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Gn;n.width=i*r,n.height=a*f;const c=n.getContext("2d");if(!c)return Gn;c.textAlign="center",c.textBaseline="middle";const o=[],l=[],u=[];s.forEach((b,w)=>{const{x:M,y:z,z:S,nx:g,nz:k,w:C,h:A}=b,U=w%i*r+3,j=Math.floor(w/i)*f+3;mf(c,b,U,j,r-6,f-6);for(const[B,N]of[[0,0],[1,0],[1,1],[0,1]]){const W=(B-.5)*C;o.push(M+k*W,z+(N-.5)*A,S-g*W),l.push((U+(e.scale.x<0?1-B:B)*(r-6))/n.width,1-(j+(1-N)*(f-6))/n.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const d=new kt;d.setAttribute("position",new Ye(o,3)),d.setAttribute("uv",new Ye(l,2)),d.setIndex(u);const h=new lo(n);h.colorSpace=co,h.anisotropy=4;const m=new ta({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new pt(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let v=!1;function x(){if(v)return;let b=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),b),b+=6);w.needsUpdate=!0,d.setDrawRange(0,b),p.visible=b>0}x();function y(){v||(v=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return y.sync=x,y}function vf(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const n=(c,o)=>Math.hypot(c[0]-o[0],c[1]-o[1]),i=e.map((c,o)=>n(c,e[(o+1)%4]));if(Math.min(...i)<3)return null;for(let c=0;c<4;c++){const[o,l]=e[c],u=e[(c+1)%4],d=e[(c+3)%4];if(Math.abs((u[0]-o)*(d[0]-o)+(u[1]-l)*(d[1]-l))>.08*i[c]*i[(c+3)%4])return null}const a=i[0]<i[1]?0:1,r=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(r,s*(t>=9?.3:.28),i[a]*f)}}function Za(e,t,s){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[i],[c,o]=e[a];f>s!=o>s&&t<(c-r)*(s-f)/(o-f)+r&&(n=!n)}return n}function xf({points:e,holes:t=[]},s){let n=1/0,i=-1/0,a=1/0,r=-1/0;for(const[w,M]of e)n=Math.min(n,w),i=Math.max(i,w),a=Math.min(a,M),r=Math.max(r,M);let f=0,c=0,o=0,l=0,u=0,d=0,h=0,m=0,p=0,v=0,x=0,y=0,b;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=n+(i-n)*w/8,S=a+(r-a)*M/8;if(!Za(e,z,S)||t.some(j=>Za(j,z,S)))continue;u++;const g=w>=3&&w<=5&&M>=3&&M<=5;g&&d++;const k=s(z,S);if(!k)continue;const[C,A,U]=k;if(!(Math.max(C,A,U)<38)){if(A>C*1.2&&A>U*1.2){g&&h++,m++,p+=C,v+=A,x+=U,y+=C*C+A*A+U*U,ArrayBuffer.isView(k)&&(b??=new Map,b.has(k.buffer)||b.set(k.buffer,new Set),b.get(k.buffer).add(k.byteOffset));continue}c+=C,o+=A,l+=U,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!b||[...b.values()].some(w=>w.size>=12))){const w=p/m,M=v/m,z=x/m;if(y/m-w*w-M*M-z*z<=432)return new Ee().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Ee().setRGB(c/(255*f),o/(255*f),l/(255*f),"srgb")}function Ja(e){if(!e)return null;try{return bf(e)}catch{return null}}function bf({texture:e,west:t,east:s,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const r=a.getContext("2d",{willReadFrequently:!0});r.drawImage(e.image,0,0,512,512);const f=r.getImageData(0,0,512,512).data;return a.width=a.height=0,(c,o)=>{const l=Math.floor((c-t)*512/(s-t)),u=Math.floor((n-o)*512/(n-i)),d=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function yf(e,t){let s;if(t){const n=Ja(t.near),i=Ja(t.far);(n||i)&&(s=(a,r)=>n?.(a,r)??i?.(a,r))}for(const n of e){if(n.far)continue;const i=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:r,end:f,original:c}=a.roof,o=s&&xf(r,s),l=o?c.clone().lerp(o,.87):c;for(let u=a.start;u<f;u++)i.setXYZ(u,l.r,l.g,l.b)}i.needsUpdate=!0}}function wf(e,t,s,n,i,a,r){const f=i-s,c=r-n;let[o,l]=e.at(-1);for(const[u,d]of e){const h=u-o,m=d-l,p=f*m-c*h;if(Math.abs(p)>1e-8){const v=((o-s)*m-(l-n)*h)/p;if(v>0&&v<1&&1.2+v*(a-1.2)<t+.25){const x=((o-s)*c-(l-n)*f)/p;if(x>=0&&x<=1)return!0}}o=u,l=d}return!1}function Qa({mesh:e,parts:t},s,n,i,a,r){let f=!1,c=0;for(const d of t){const h=r||!s.some(([m,p])=>d.rings.some(v=>wf(v,d.H,m,p,n,i,a)));h&&c++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=c>0,!c)return!0;const o=e.geometry;if(c===t.length&&!o.index)return!0;if(!o.index){const d=o.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);o.setIndex(new bn(h,1).setUsage(pi))}const l=o.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)l.array[u++]=h;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const es=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Mf(e){const t=new Map,s=[];function n(i,a,r){const f=i,c=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),l=a==="raemian2021"?384:128;o.width=c?l:512,o.height=c?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),c&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new lo(o);h.colorSpace=co,h.anisotropy=4;const m=new ta({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),es.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const v=a==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*v,y=p.naturalHeight*v;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-x/2,-y/2,x,y),c){const b=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=es.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,r,f,c,o,l,u,d){if(!globalThis.document||!r)return;const h=Math.hypot(o,l);if(so(h)<6)return;const m=d?.mark,p=n(r,m,d?.inverse);if(!p)return;const v=m==="ipark2021"?4:m==="raemian2021"?.75:.25,x=.5+(d?.stripe??.24)*.5,y=u*(d?.signHeight??.78),b=Math.min(h*(2-2*x-.09),v===4?2.3:m?7.6:9.6,(u-y-.55)*2/v);if(b<=0)return;const w=new pt(new gn(b,b*v),p);w.name="단지 외벽 · "+r,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+o*x-l*.07/h,y+(a.base||0),c+l*x+o*.07/h),w.rotation.y=-Math.atan2(l,o),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:r}of s)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const kf=900,Hn=.72,ts=12;function Sf(e){const t=e.length,s=e.map(([f,c],o)=>{const[l,u]=e[(o+1)%t],d=Math.hypot(l-f,u-c);return{x:f,z:c,l:d,dx:(l-f)/d,dz:(u-c)/d}});let n=1/0,i=1;const a=[];for(let f=0;f<t;f++){const c=s.at(f-1),o=s[f],l=1+c.dx*o.dx+c.dz*o.dz;if(l<.22)return null;const u=(c.dz+o.dz)/l,d=-(c.dx+o.dx)/l;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===c||h===o)continue;const m=o.x-h.x,p=o.z-h.z,v=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));n=Math.min(n,Math.hypot(m-v*h.dx,p-v*h.dz))}}const r=Math.min(.26,.41*n/i);return r>=.075?{edges:s,inner:a.map(([f,c],o)=>[s[o].x+r*f,s[o].z+r*c])}:null}function zf(e){const t=e.reduce((r,f)=>r+f.x,0)/e.length,s=e.reduce((r,f)=>r+f.z,0)/e.length;let n=null,i=-1/0;function a(r,f){let c=!1,o=1/0;for(const u of e){const d=r-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));o=Math.min(o,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(c=!c)}const l=Math.min(o,6)-.06*Math.hypot(r-t,f-s);c&&o>4.16&&l>i+1e-6&&(i=l,n=[r,f])}a(t,s);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return n}function Cf({ring:e,H:t,U:s,V:n,shell:i,roof:a,quad:r,budget:f}){const c=e.length,o=2*c;if(c>36||o>f)return null;const l=Sf(e);if(!l)return null;const{inner:u,edges:d}=l,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([g,k])=>{const C=g-e[0][0],A=k-e[0][1];return[g,t+Hn,k,(C*s+A*n)/4,(-C*n+A*s)/4,-1]},v=([g,k],C)=>[g,t+C,k];for(let g=0,k=c-1;g<c;k=g++)r(p(e[k]),p(e[g]),p(u[g]),p(u[k]),m),r(v(u[g],0),v(u[k],0),v(u[k],Hn),v(u[g],Hn),h);const x={rise:Hn,quads:o};if(t<24||f-o<ts)return x;const y=zf(d);if(!y)return x;const b=(g,k,C,A=!1)=>[y[0]+g*s-k*n,t+C,y[1]+g*n+k*s,g/3,k/3,A?-1:0],w=(g,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,U])=>b(A*(2.45+k),U*(1.65+k),g,C)),M=w(.035,0),z=w(1.93,0),S=w(2.12,.09);r(...w(.035,.29),h);for(let g=0,k=3;g<4;k=g++)r(M[k],M[g],z[g],z[k],i),r(z[k],z[g],S[g],S[k],h);r(...w(2.12,.09,!0),m);for(const g of[-1.68,1.68])r(b(-1.5,g,.93),b(-.1,g,.93),b(-.1,g,1.52),b(-1.5,g,1.52),h);return x.quads+=ts,x}const Xs=new Set(["trunk","primary","secondary","tertiary"]),Af=new Set(["minor","residential","unclassified","service"]),jf=new Set(["minor","residential","unclassified"]),Uf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),Pf=new Set(["school","university","college","kindergarten","civic","government","public"]),Bf=new Set(["school","kindergarten","hospital","civic"]),Rf=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,mo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),_t=e=>!!e&&e!=="no"&&e!=="0",go=e=>_t(e.bridge)||_t(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Df(e){const t=Xs.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!_t(e.motorroad);return(t||Af.has(e.roadClass))&&!_t(e.ramp)&&!_t(e.motorroad)&&!go(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ns(e){return!e?.roadClass||_t(e.ramp)||_t(e.motorroad)||go(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Xs.has(e.roadClass)&&!jf.has(e.roadClass)?!1:Es(e).centerline}function If(e){return Uf.has(e?.roadClass)&&!_t(e.ramp)&&!_t(e.motorroad)&&!go(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Ff(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||go(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(mo))return;const n=s.map(t),[i,a]=n[0],[r,f]=n.at(-1),c=Math.hypot(r-i,f-a);if(!Number.isFinite(c)||c<2||c>74)return;const o=(r-i)/c,l=(f-a)/c;let u=0;for(const[d,h]of n){const m=(d-i)*o+(h-a)*l;if(m<u-.06||Math.abs((d-i)*l-(h-a)*o)>.62)return;u=m}return{x:i,z:a,dx:o,dz:l,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function Qo(e,t,s=Df){const n=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(mo))continue;const a=i.points.map(t),r=i.width/2,f=Ds(a,r+.45),c=[];let o=0;for(let l=1;l<a.length;l++){const[u,d]=a[l-1],[h,m]=a[l],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const v=(h-u)/p,x=(m-d)/p,y={x:u,z:d,dx:v,dz:x,len:p,start:o,r,line:i,edges:c,p:f[l-1],q:f[l]};c.push(y),n.push(y),o+=p}}return n}function Ef(e,t){const s=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,r=e.z-n.z,f=(r*e.dx-a*e.dz)/i;if(f<-.001||f>n.len+.001)continue;const c=(r*n.dx-a*n.dz)/i,o=c*Math.abs(i),l=(e.length-c)*Math.abs(i);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(s.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=n.r-.42,h=-Math.min(d,(i>0?o:l)-.12),m=Math.min(d,(i>0?l:o)-.12);m-h<2||s.push({e:n,at:u,s:c,lo:h,hi:m,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return s.sort((n,i)=>n.s-i.s),s.some((n,i)=>i&&n.s-s[i-1].s<n.e.r+s[i-1].e.r-.1)?[]:s}function Ys(e,{e:t,at:s,lo:n,hi:i,skew:a},r,f,c){const o=Math.min(e.half,t.r*.88),l=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),d=(i-n)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,v=-1/0;for(let x=0;x<u;x++){const y=n+x*d+h,b=n+(x+1)*d-h,w=s+(y+b)*a*.5,M=e.kind===1?(b-y)*a*.5:0;for(const[z,S]of l){const g=w+z,k=w+S,C=g-Math.abs(M),A=k+Math.abs(M);if(p=Math.min(p,C),v=Math.max(v,A),C<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=A)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=c)return;const j=(B,N)=>{const W=Math.min(1,Math.max(0,(B-U.start)/U.len)),_=(U.p?.[0]??U.dz)*(1-W)+(U.q?.[0]??U.dz)*W,V=(U.p?.[1]??-U.dx)*(1-W)+(U.q?.[1]??-U.dx)*W;return[U.x+U.dx*U.len*W+N*_,.132,U.z+U.dz*U.len*W+N*V]},D=[j(g+M,b),j(g-M,y),j(k-M,y),j(k+M,b)];if(![0,2].some(B=>D.every(N=>N[B]>(B===0?r:f)/2+.35)||D.every(N=>N[B]<-(B===0?r:f)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:p,end:v}:null}function Do(e,t,s){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-s)**2}function os(e,t){if(!Array.isArray(e)||e.length<3||!e.every(mo))return null;let s=0,n=0;for(const i of e){const[a,r]=t(i);s+=a,n+=r}return[s/e.length,n/e.length]}function Lf(e,t,s,n,i,a,r,f,c){const o=Qo(e,t,ns);if(!o.length||r.length>=f)return;const l=Qo(e,t,If),u=new Map;for(const y of o)u.has(y.line)||u.set(y.line,{line:y.line,edges:y.edges,total:y.edges.at(-1).start+y.edges.at(-1).len});const d=[...u.values()];function h(y,b,w){if(r.length>=f||b<2.4||b>y.total-2.4)return!1;const M=i.get(y.line)||[];if(M.some(([q,K])=>b>q-w&&b<K+w))return!1;const z=y.edges.find(q=>b>=q.start&&b<=q.start+q.len);if(!z||z.r<2.75)return!1;const S=b-z.start,g=z.x+z.dx*S,k=z.z+z.dz*S;if(c.some(q=>{const K=Math.hypot(q[0]-g,q[1]-k),ue=q.length>=4?Math.abs(q[2]*z.dx+q[3]*z.dz)>.7:!0;return K<(ue?10.5:4.8)}))return!1;const C=-z.dz,A=z.dx,U=z.r+1.2,j=g-C*U,D=k-A*U,B=g+C*U,N=k+A*U;if(sa([j,D],[B,N],s/2+.45,n/2+.45))return!1;for(const q of l){if(q.line===y.line)continue;const K=(q.r+1.05)**2;if(Do(q,g,k)<K||Do(q,g-C*(z.r*.7),k-A*(z.r*.7))<K||Do(q,g+C*(z.r*.7),k+A*(z.r*.7))<K)return!1}const W={x:j,z:D,dx:C,dz:A,length:U*2,kind:2,half:1.65},_=z.r-.42;if(_*2<2)return!1;const V={e:z,at:b,s:U,lo:-_,hi:_,skew:0},L=Ys(W,V,s,n,f-r.length);return!L||M.some(([q,K])=>q<L.end+.1&&K>L.start-.1)?!1:(M.push([L.start-.1,L.end+.1]),i.set(y.line,M),c.push([g,k,z.dx,z.dz]),a&&Ms(a,W,V),r.push(...L.pieces),!0)}function m(y,b,w){let M=1/0,z=0;for(const S of y.edges){const g=Math.max(0,Math.min(S.len,(b-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*g-b)**2+(S.z+S.dz*g-w)**2;k<M&&(M=k,z=S.start+g)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const y of[...e.buildings||[],...e.extra||[]]){if(!Pf.has(y?.building))continue;const b=os(y.points,t);b&&p.push(b)}for(const y of e.places||[])mo(y?.point)&&(y.category?Bf.has(y.category):Rf.test(String(y.name||"").trim()))&&p.push(t(y.point));p.sort((y,b)=>y[0]*y[0]+y[1]*y[1]-b[0]*b[0]-b[1]*b[1]);for(const[y,b]of p){if(r.length>=f)break;let w=null,M=null;for(const z of d){const S=m(z,y,b);S.dist<=48&&(!M||S.dist<M.dist)&&(w=z,M=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const v=[];for(const y of d)for(const b of y.edges)for(const w of l){if(w.line===y.line||!ns(w.line))continue;const M=b.dx*w.dz-b.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const S=w.x-b.x,g=w.z-b.z,k=(S*w.dz-g*w.dx)/M,C=(S*b.dz-g*b.dx)/M;if(k<-w.r*.85||k>b.len+w.r*.85||C<-b.r*.85||C>w.len+b.r*.85)continue;const A=b.start+Math.max(0,Math.min(b.len,k)),U=b.x+b.dx*Math.max(0,Math.min(b.len,k)),j=b.z+b.dz*Math.max(0,Math.min(b.len,k));if(v.some(L=>L.chain===y&&Math.abs(L.at-A)<22))continue;const D=Math.abs(b.dx*w.dx+b.dz*w.dz),B=(w.r+b.r*D)/z+3.4,N=w.start+C,W=w.edges.at(-1).start+w.edges.at(-1).len-N,_=N>b.r+8&&W>b.r+8&&w.edges.every(L=>L.start+L.len<=N-b.r-8||L.start>=N+b.r+8||w.dx*L.dx+w.dz*L.dz>.995),V=b.r>=4.25&&w.r>=3.75&&A>B+8&&y.total-A>B+8&&_;v.push({chain:y,at:A,ix:U,iz:j,setback:B,fourWay:V,d2:U*U+j*j})}v.sort((y,b)=>y.d2-b.d2);for(const y of v){if(r.length>=f)break;const b=[y.at-y.setback,y.at+y.setback].map(M=>{const z=y.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):y.ix,g=z?z.z+z.dz*(M-z.start):y.iz;return{st:M,d2:S*S+g*g}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of b)if(h(y.chain,M,24)&&(w++,!y.fourWay||w>=2))break}const x=[];for(const y of e.buildings||[]){if(!y||y.industrial)continue;const b=os(y.points,t);b&&d.some(w=>m(w,b[0],b[1]).dist<=45)&&x.push(b)}if(x.length>=5){const y=new Uint8Array(x.length),b=[];for(let w=0;w<x.length;w++){if(y[w])continue;const M=[x[w]];y[w]=1;for(let z=w+1;z<x.length;z++)!y[z]&&Math.hypot(x[z][0]-x[w][0],x[z][1]-x[w][1])<=38&&(y[z]=1,M.push(x[z]));if(M.length>=5){const z=M.reduce((g,k)=>g+k[0],0)/M.length,S=M.reduce((g,k)=>g+k[1],0)/M.length;b.push([z,S])}}b.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of b){if(r.length>=f)break;let z=null,S=null;for(const g of d){const k=m(g,w,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=g,S=k)}if(z){for(const g of[0,-6,6,-12,12])if(h(z,S.station+g,38))break}}}}function _f(e,t,s,n,i=new Map,a){if(!e?.roads?.length)return[];const r=globalThis.window?.__neoMemTier?176:416,f=[],c=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=Qo(e,t);if(l.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=Ff(m,t);if(!p)continue;const v=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(sa([p.x,p.z],[v,x],s/2+.35,n/2+.35))continue;const y=[p.x.toFixed(3)+","+p.z.toFixed(3),v.toFixed(3)+","+x.toFixed(3)].sort().join("/");(d.get(y)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+v,p.z+x)/2,d.set(y,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=l.length)<0||f.length>=r)break;for(const p of Ef(m,l)){const v=p.e.line,x=c.get(v)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const y=Ys(m,p,s,n,r-f.length);if(!y||x.some(([w,M])=>w<y.end+.1&&M>y.start-.1))continue;x.push([y.start-.1,y.end+.1]),c.set(v,x);const b=p.at-p.e.start;o.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),a&&Ms(a,m,p),f.push(...y.pieces)}}}}Lf(e,t,s,n,c,a,f,r,o);for(const[l,u]of c)i.set(l,[...i.get(l)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const Vf=new Ee(5398890),Nf=new Ee(12502728),Io=new Ee(3752776),qn=.12,un=.24,Xn=.31;function Tf(e,t,s,n,i,a=Vf){const r=[];for(const[d,h]of e){const m=r.at(-1);if(!m){r.push({x:d,z:h,along:0});continue}const p=d-m.x,v=h-m.z,x=Math.hypot(p,v);x<.01||(m.n=[v/x,-p/x],r.push({x:d,z:h,along:m.along+x}))}if(r.length<2)return;const f=r.at(-1).along,c=Math.min(1.5,f/3),o=[],l=[],u=t+.45;for(let d=0;d<r.length;d++){const h=r[d],m=r[d-1]?.n||h.n,p=h.n||m,v=m[0]*p[0]+m[1]*p[1];h.nx=v<-.5?p[0]:(m[0]+p[0])/(1+v),h.nz=v<-.5?p[1]:(m[1]+p[1])/(1+v),o.push([h.x-h.nx*t,h.z-h.nz*t]),l.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:o.concat(l.reverse()),H:un});for(let d=1;d<r.length;d++){const h=r[d-1],m=r[d],p=m.along-h.along,v=(y,b,w,M=0,z=0)=>{const S=(y-h.along)/p,g=Math.max(0,Math.min(1,y/c,(f-y)/c));return[h.x+(m.x-h.x)*S+b*(h.nx+(m.nx-h.nx)*S),w===0?0:qn+(w-qn)*g,h.z+(m.z-h.z)*S+b*(h.nz+(m.nz-h.nz)*S),b,y,M,z]},x=y=>n(v(y,-u,qn),v(y,u,qn),v(y,u,0),v(y,-u,0),Io);d===1&&x(0),d===r.length-1&&x(f);for(const[y,b,w]of Rs(s,h.along,p)){let M=h.along+y*p;const z=h.along+b*p;for(const S of[c,f-c,z])if(!(S<=M||S>z)){n(v(M,t,un,t,w),v(M,-t,un,t,w),v(S,-t,un,t,w),v(S,t,un,t,w),a);for(const g of[-1,1]){const k=(C,A,U,j,D)=>n(v(M,C*g,A),v(S,C*g,A),v(S,U*g,j),v(M,U*g,j),D);k(t,un,t+.12,Xn,Io),k(t+.12,Xn,u,Xn,Nf),k(u,Xn,u,0,Io)}M=S}}}}const Wf=`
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
      if(v>curbH&&v<topH-.03&&post>.018&&rail>.02&&meshCell.x>.11&&meshCell.y>.055&&pixel<.09)discard;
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
`;function Of(){const e=new en({side:on}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=n=>{t.value=+(n==="rain"),s.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:s}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Wf)},e}function Gf(e,t,s){if(!e.length)return null;const n=[],i=[];let a=0,r=0;function f(d,h,m){for(const p of[d,h,m])n.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function c(d,h,m,p){f(d,h,m),f(m,p,d)}const o=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:v,agri:x,stone:y,residential:b,dropA:w,dropB:M,side:z,normalA:S,normalB:g,bands:k,backLimit:C}of e){let re=function(G,E,J,ye,H,be){const xe=X=>[[-J,ye],[-J,H],[J,H],[J,ye]].map(([Q,O])=>{const Ue=ce(X,Q,O);return Ue[6]=be,Ue}),Pe=xe(G),Me=xe(E);for(let X=0;X<4;X++){const Q=(X+1)%4;c(Pe[X],Pe[Q],Me[Q],Me[X])}c(...Pe),c(...Me.reverse())},se=function(G){V?V!==2&&c(...G):(c(G[0],G[1],G[3],G[6]),f(G[1],G[2],G[3]),c(G[3],G[4],G[5],G[6]))};const[A,U]=t(d),[j,D]=t(h),B=Math.hypot(j-A,D-U),N=(j-A)/B,W=(D-U)/B,_=m*.5,V=p==="retaining"&&y?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],L=V===2?x?-(v??1.5):v??1.31:_,q=G=>{if(!G)return[-W,N];const E=t(G);return[E[0]-o[0],E[1]-o[1]]},K=q(S),ue=q(g),ce=(G,E,J)=>{const ye=G/B,H=K[0]*(1-ye)+ue[0]*ye,be=K[1]*(1-ye)+ue[1]*ye;return[A+N*G+H*E,J,U+W*G+be*E,G,V?J:E*z,L,V]};if(V?r+=B:a+=B,p==="guardrail"){const G=Math.max(1,Math.ceil(B/5));for(let E=0;E<G;E++)re(B*E/G,B*(E+1)/G,.065,.45,.77,7);for(let E=.2;E<B;E+=2.5)re(Math.max(0,E-.065),Math.min(B,E+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const G=v??2,E=s?Math.min(1.65,Math.max(1.05,G*.45)):G,J=s?-1.25:-.45,ye=Math.max(1,Math.ceil(B/4));for(let H=0;H<ye;H++){const be=B*H/ye,xe=B*(H+1)/ye;if(y){re(be,xe,.24,J,E,10);continue}re(be,xe,.15,J,E,8),re(be,xe,.175,E,E+.08,9)}continue}if(p==="block"){const G=v??1.18;if(re(0,B,.105,0,G,4),re(0,B,.125,G,G+.06,6),G>=1.3&&B>=2.4){const E=Math.max(1,Math.round(B/3.2));for(let J=0;J<=E;J++){const ye=.18+(B-.36)*J/E;re(ye-.16,ye+.16,.16,0,G+.12,5),re(ye-.19,ye+.19,.19,G+.12,G+.18,6)}}continue}if(b){const G=p==="hedge",E=v!=null?v-.085:G?1.1:p==="wall"?1.44:1.03;if(re(0,B,G?.23:.135,0,E,4),re(0,B,G?.27:.175,E,E+.085,6),v==null&&B>=.5){const J=Math.max(1,Math.round((B-.5)/4.2));for(let ye=0;ye<=J;ye++){const H=.25+(B-.5)*ye/J;if(ye&&B<1.05)break;re(H-.206,H+.206,.206,0,E+.24,5),re(H-.245,H+.245,.245,E+.24,E+.34,6)}}if(!G)continue}const Se=k?.length?Pr(k,B):null,we=G=>{const E=p==="hedge",J=p==="fence",ye=Math.min(1,w?G:1,M?B-G:1);if(!V){const Me=Se?.depth(G)??0,X=C??_,Q=Math.min(ye,1-Me),O=.126+.144*Q,Ue=[ce(G,(-_-.15)*z,.06),ce(G,(-_-.15)*z,O-.022),ce(G,(-_-.127)*z,O),ce(G,(-_-.025)*z,O),ce(G,-_*z,.126+.124*Q),ce(G,X*z,.126+.124*ye),ce(G,X*z,.06)];if(Me)for(const fe of Ue)fe[6]=-Me;return Ue}const H=E?(b?1.49:.94)+.055*Math.sin((A+U+G)*1.7):v??1.31,be=E?(b?.22:_)*(.81+.07*Math.sin(A+3*G+U)):_;if(J)return[ce(G,0,0),ce(G,0,H)];const xe=b?1.185:0,Pe=b?.2:_;return[ce(G,-Pe,xe),ce(G,-be,H),ce(G,be,H),ce(G,Pe,xe)]},le=[0];if(p==="hedge")for(let G=1.6;G<B-.25;G+=1.6)le.push(G);if(!V){const G=Math.min(1,B/2);w&&le.push(G),M&&B-G>le.at(-1)&&le.push(B-G)}if(Se){le.push(...Se.rows),le.sort((G,E)=>G-E);for(let G=le.length-1;G>0;G--)le[G]-le[G-1]<.001&&le.splice(G,1)}le.push(B);let Re=we(0);S||se(Re);for(const G of le.slice(1)){const E=we(G);for(let J=1;J<E.length;J++)c(Re[J-1],Re[J],E[J],E[J-1]);Re=E}g||se(Re)}const l=new kt;l.setAttribute("position",new Ye(n,3)),l.setAttribute("edge",new Ye(i,4)),s?io(l,s):l.computeVertexNormals();const u=new pt(l,Of());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),u.receiveShadow=!0,u}const Ot=.06,as={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Hf={beach:Ot+.001,estate:Ot-.02,field:Ot-.002,grass:Ot,park:Ot+.002,wood:Ot+.004,water:Ot+.006};function ro([e,t],s){let n=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[r,f]=s[a],[c,o]=s[i];f>t!=o>t&&e<r+(c-r)*(t-f)/(o-f)&&(n=!n)}return n}function pn([e,t],s,n,i=!0){for(let a=i?0:1,r=i?s.length-1:0;a<s.length;r=a++){const[f,c]=s[r],o=s[a][0]-f,l=s[a][1]-c,u=Math.max(0,Math.min(1,((e-f)*o+(t-c)*l)/(o*o+l*l||1)));if((e-f-o*u)**2+(t-c-l*u)**2<n*n)return!0}return!1}function Yn(e,{points:t,holes:s},n){return pn(e,t,n)||ro(e,t)&&!s?.some(i=>i?.length>=3&&ro(e,i)&&!pn(e,i,n))}function Kn(e,t,s,n,i,a){if(!s.length)return;const r=new kt;r.setAttribute("position",new Ye(s,3)),r.setAttribute("color",new Ye(n,3)),r.computeVertexNormals();const f=new na({vertexColors:!0,roughness:i,side:on}),c=new pt(r,f);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function qf(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>At(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return uo.union(...s.map(i=>i.map(a=>a.map(([r,f])=>[n(r),n(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Ks([e]){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return[Math.min(...t),Math.min(...s),Math.max(...t),Math.max(...s)]}function Xf(e,t){const[s,n,i,a]=Ks(e.rings),r=t.filter(({box:[f,c,o,l]})=>f<i&&c<a&&o>s&&l>n);if(!r.length)return[e];try{return uo.difference(e.rings,...r.map(f=>f.rings)).map(([f,...c])=>At({points:f,holes:c},o=>o,8192)).filter(Boolean)}catch{return[e]}}function Yf(e,t,s,n){const{rings:i}=e;if(!ho(i[0],s,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,r=n/2+.4;try{return uo.difference(i,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([c,...o])=>At({points:c,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Ht=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Kf(e,t,s=!1){const n=e.points.map(l=>l[0]),i=e.points.map(l=>l[1]),a=s&&e.kind==="wood"?6.5:9,r=a*.22,f=Math.max(...n),c=Math.max(...i),o=[];for(let l=Math.floor(Math.min(...n)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=c;u+=a){const d=Math.round(l*487+u),h=[l+Ht(d)*2*r-r,u+Ht(d+1)*2*r-r];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*o.sort((l,u)=>Ht(l.seed+31)-Ht(u.seed+31));else if(e.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Ht(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function $f({data:e,edges:t=[],bearing:s=0,offset:n=[0,0],w:i,d:a,shore:r,level:f,continuous:c=!1}){const o=new yn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(E=>E?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return o;const u=E=>tn(E,s,n),d=[],h=[],m=[],p=[],v=[],x=[],y=[],b=[],w=[],M=[],z=[],S=[],g=[],k=s*Math.PI/180,C=Math.cos(k),A=Math.sin(k),U=[],j=(e.full?.land||e.land||[]).filter(E=>E.kind==="water"&&E.points?.length),D=qf(e.land||[]).sort((E,J)=>He(E,n,!0)-He(J,n,!0)),B=(e.estates||[]).filter(E=>E.points.length<=512).sort((E,J)=>He(E,n,!0)-He(J,n,!0)).slice(0,20).map(E=>({...E,kind:"estate"})),N=(e.land||[]).filter(E=>E.kind==="field"&&E.points?.length).map(E=>At(E,u,2048)).filter(Boolean).map(({rings:E})=>({rings:E,box:Ks(E)}));for(const E of[...D,...(e.land||[]).filter(J=>J.kind!=="park"),...B]){if(r&&E.kind==="beach"||!Object.hasOwn(as,E.kind)||!E.points?.length)continue;const J=At(E,u,2048);if(!J)continue;const ye=E.kind==="water"&&E.ocean===!0;let H=Yf(J,ye?"ocean":E.kind,i,a);if(ye&&y.push(E),c&&E.kind==="wood"&&e.coverGrid?.some(X=>E.points.every(([Q,O])=>Q>=X.west-.01&&Q<=X.east+.01&&O>=X.south-.01&&O<=X.north+.01))){H.length&&U.push(E);continue}if(E.kind==="wood"&&N.length&&(H=H.flatMap(X=>Xf(X,N))),!H.length)continue;const be=E.kind==="water",xe=new Ee(E.jimok==="답"?9672540:E.jimok==="과"?9279574:as[E.kind]),Pe=Hf[E.kind]+(E.kind==="field"&&E.jimok?.003:0),Me=E.kind==="field"?E.rowNormal??ds(E.points):null;for(const{rings:X,faces:Q}of H){const O=X.flat();for(const[Ue,fe,R]of Q)for(const Y of[Ue,R,fe]){const[oe,ae]=O[Y];if(ye){v.push(oe,Pe,ae),x.push(n[0]-C*oe-A*ae,n[1]+A*oe-C*ae);continue}if(E.kind==="beach"){m.push(oe,Pe,ae),p.push(xe.r,xe.g,xe.b);continue}if(be&&E.channel){S.push(oe,Pe,ae),g.push(xe.r,xe.g,xe.b);continue}if(!be){const te=n[0]-C*oe-A*ae,ie=n[1]+A*oe-C*ae;h.push(te,ie,E.kind==="estate"?-1:Me?E.jimok==="답"?3:E.jimok==="과"?4:2:E.kind==="wood"?1:0),d.push(Me?te*Me[0]+ie*Me[1]:0)}(be?M:b).push(oe,Pe,ae),(be?z:w).push(xe.r,xe.g,xe.b)}}(E.kind==="wood"||E.kind==="park"||E.kind==="estate")&&U.push(E)}for(const E of l)U.push(E);const W=()=>{Kn(o,"지도 녹지",b,w,.96);const E=o.getObjectByName("지도 녹지");return E&&E.geometry.setAttribute("cover",new Ye(h,3)),E&&E.geometry.setAttribute("rowPhase",new Ye(d,1)),Ns(o,E)};if(Kn(o,"지도 수면",M,z,.34),Kn(o,"지도 수로",S,g,.34),m.length){Kn(o,"지도 해변",m,p,1);const E=o.children.at(-1).material;E.onBeforeCompile=J=>{J.vertexShader=`varying vec2 sandPoint;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),J.fragmentShader=`varying vec2 sandPoint;
`+J.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(v.length){const E=new kt;E.setAttribute("position",new Ye(v,3)),E.setAttribute("uv",new Ye(x,2));const J=new pt(E,Vi(o,y,r));J.name="지도 바다 · 해안선",J.userData.siteBackdrop=J.userData.__noGtao=!0,o.add(J)}if(!U.length)return W(),o;const _=new Set,V=Xo(),L=Xo(),q=e.full||e,K=t.map(E=>({points:[E.a,E.b],radius:E.width/2})),ue=(e.buildings||[]).filter(E=>E.residential&&E.sign&&E.height>=18),ce=[...q.buildings||[],...e.extra||[]],re=(q.land||[]).filter(E=>E.points?.length),Se=[...new Set([...re,...e.land||[]])].filter(E=>E.kind==="field"&&E.points?.length);let we=0;const le=!!(c||l.length),Re=le?220:96;let se=U.filter(E=>E.kind==="wood").length;for(const E of U){const J=E.kind==="estate",ye=E.kind==="park",H=ye?48:J?96:Re;let be=H;if(E.kind==="wood"&&(be=_.size+Math.ceil((H-_.size)/Math.max(1,se)),se--),!(_.size>=be))for(const{p:xe,seed:Pe}of Kf(E,n,le)){if(_.size>=be)break;const Me=ye?1.68+Ht(Pe+2)*1.2:J?1.72+Ht(Pe+2)*1.28:1.8+Ht(Pe+2)*1.55;if(J){if(we>=48)break;if(!ue.some(O=>{const Ue=He(O,xe,!0);return Ue>16&&Ue<361})||re.some(O=>Yn(xe,O,Me)))continue}if(_.has(Pe)||!ro(xe,E.points)||pn(xe,E.points,Me)||E.holes?.some(O=>ro(xe,O)||pn(xe,O,Me))||Se.some(O=>Yn(xe,O,Me))||j.some(O=>Yn(xe,O,Me))||ce.some(O=>Yn(xe,O,Me))||K.some(O=>pn(xe,O.points,O.radius+(J?Me:.4),!1))||q.roads?.some(O=>pn(xe,O.points,Me+(O.width||5)/2+.5,!1)))continue;const[X,Q]=u(xe);if(!(Math.abs(X)<i/2+Me+1&&Math.abs(Q)<a/2+Me+1)){if(_.add(Pe),J){we++;const[O,Ue]=xe,fe=(R,Y)=>{const oe=O+Y*Me*Math.cos(R),ae=Ue+Y*Me*Math.sin(R),[te,ie]=u([oe,ae]);b.push(te,Ot-.008,ie),w.push(.14,.21,.075),h.push(oe,ae,-2-Y),d.push(0)};for(let R=0;R<10;R++)fe(0,0),fe((R+1)*Math.PI/5,1),fe(R*Math.PI/5,1)}ul(ye||c&&!J?V:L,X,Q,Me,Pe,s*Math.PI/180,E.kind==="wood",f?.(X,Q)??0)}}}const G=W();return Yo(o,"공원 조경 · 위치 추정",V,G),Yo(o,"수림 표현 · 위치 추정",L,G),o}const Zf=.076;function Jf(e){let t=0,s=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const r=e[i][0]-e[a][0],f=e[i][1]-e[a][1],c=Math.hypot(r,f);if(c>t){t=c;const o=r<0||r===0&&f<0?-1:1;s=r*o/c,n=f*o/c}}return[s,n]}function ea(e){let t=1/0,s=1/0,n=-1/0,i=-1/0;for(const[a,r]of e)t=Math.min(t,a),n=Math.max(n,a),s=Math.min(s,r),i=Math.max(i,r);return[t,s,n,i]}function Qf(e,t,s,n,i){const{rings:a}=e,[r,f,c,o]=ea(a[0]),l=[];if(t>0&&s>0&&ho(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;l.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of n)u.r<=r||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);for(const u of i)u.r<=r||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);if(!l.length)return[e];try{return uo.difference(a,...l).map(([d,...h])=>At({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const eu=`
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
`;function tu(){const e={value:0},t={value:0},s={value:0},n=new na({color:4671820,roughness:.95,side:on});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
      ${eu}
    `)},n}function nu({data:e,project:t,w:s=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const r=[...e.buildings||[],...e.extra||[]],f=[];for(const x of r){if(!x?.points?.length||x.size)continue;const y=At(x,t,512);if(!y)continue;const[b,w,M,z]=ea(y.rings[0]);f.push({rings:y.rings,l:b-.2,b:w-.2,r:M+.2,t:z+.2})}const c=[],o=[],l=[];let u=0,d=0;const h=new Set;for(const x of a.slice(0,64)){const y=At(x,t,2048);if(!y)continue;const b=y.rings[0],w=Math.abs(Xt(b))/2;if(w<28)continue;const[M,z,S,g]=ea(b),k=[Math.round((M+S)*2),Math.round((z+g)*2),Math.round(w/4)].join(":");if(h.has(k))continue;h.add(k);let[C,A]=Jf(b),U=-A,j=C,D=1/0,B=-1/0,N=1/0,W=-1/0;for(const[le,Re]of b){const se=le*C+Re*A,G=le*U+Re*j;D=Math.min(D,se),B=Math.max(B,se),N=Math.min(N,G),W=Math.max(W,G)}if(W-N>B-D){[C,A,U,j]=[U,j,-C,-A],D=1/0,B=-1/0,N=1/0,W=-1/0;for(const[le,Re]of b){const se=le*C+Re*A,G=le*U+Re*j;D=Math.min(D,se),B=Math.max(B,se),N=Math.min(N,G),W=Math.max(W,G)}}const _=B-D,V=W-N,L=(D+B)*.5,q=(N+W)*.5,K=Math.max(0,_*.5-1.05),ue=Math.max(0,V*.5-1.05),ce=V>=13.5&&_>=5.5?2:V>=6.2&&_>=5?1:0,re=ce===2?ue:ce===1?-ue:0,we=Qf(y,s,n,f,l).filter(le=>Math.abs(Xt(le.rings[0]))/2>=18);if(we.length){l.push({rings:y.rings,l:M,b:z,r:S,t:g}),u++;for(const le of we)d+=Math.abs(Xt(le.rings[0]))/2;for(const le of we){const Re=le.rings.flat();for(const[se,G,E]of le.faces)for(const J of[se,E,G]){const[ye,H]=Re[J],be=ye*C+H*A-L,xe=ye*U+H*j-q;c.push(ye,Zf,H),o.push(be,xe,K,re)}}}}if(!c.length)return null;const m=new kt;m.setAttribute("position",new Ye(c,3)),m.setAttribute("parking",new Ye(o,4)),i?io(m,i):m.computeVertexNormals();const p=tu(),v=new pt(m,p);return v.name="지도 주차장",Object.assign(v.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),v.receiveShadow=!0,v}function ou({data:e,bearing:t=180,offset:s=[0,0],w:n,d:i,terrain:a,connected:r=!1,wake:f}){const c=sc({terrain:a,data:e,bearing:t,offset:s,w:n,d:i,connected:r}),o=new yn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),d=Math.sin(l),h=X=>tn(X,t,s),m=Hl(),p=[],v=Mf(f);let x=!1,y=!1;const b=[];function w(){if(v.show(x),y)for(const X of b)X.visible=!1}const M=c?.connected?Ni(e,a):null,{visual:z,junctions:S}=qo(e),g=new Map,k=_f(z,h,n,i,S,g),C=Bs(z,h,n,i,s,g,a),A=$f({data:z,edges:C,bearing:t,offset:s,w:n,d:i,shore:M,level:c,continuous:!!c?.connected});if(o.add(A),c)for(const X of A.children)(X.name==="지도 녹지"||X.name==="지도 해변"||X.name==="지도 수로")&&io(X.geometry,c);const U=nu({data:z,project:h,w:n,d:i,level:c});U&&o.add(U);const j=new Map,D=[],B=new Map;function N(X){return j.has(X)||j.set(X,{pos:[],rgb:[],attr:[]}),j.get(X)}function W(X,Q,O,Ue,fe){for(const R of[Q,O,Ue])X.pos.push(R[0],R[1],R[2]),X.attr.push(R[3]||0,R[4]||0,R[5]||0,R[6]||0);for(let R=0;R<3;R++)X.rgb.push(fe.r,fe.g,fe.b)}function _(X,Q,O,Ue,fe,R){W(X,Q,O,Ue,R),W(X,Ue,fe,Q,R)}let V=kf,L=0,q=0,K=0,ue=0,ce=0;const re=e.extra?[...e.buildings,...e.extra]:e.buildings,Se=js(e),we=(e.land||[]).filter(X=>X.kind==="field"&&X.points?.length&&["전","답","과"].includes(X.jimok)),le=gi(re,e.shops),Re=lf(e.roads||[],h),se=[],G=c?.connected?e.distantBuildings:null;let E=0;for(let X=0;X<re.length+(G?.length||0);X++){const Q=X>=re.length,O=Q?G[X-re.length]:re[X],Ue=At(O,h);if(!Ue)continue;const{rings:fe,faces:R}=Ue;if(ho(fe[0],n,i,fe.slice(1))&&(Q||O.size||!Ri(fe,n,i))){!Q&&!O.size&&K++;continue}const Y=fe[0].reduce(([Le,_e],[We,Ge])=>[Le+We,_e+Ge],[0,0]),oe=le.get(O),ae=oe?.length&&!O.residential&&!O.industrial,te=O.estimated&&!O.explicitHeight&&!O.registryHeight&&O.floors&&O.height===O.floors*3,ie=O.building==="house"?2.8:O.building==="greenhouse"?3.1:O.building==="barn"?3.8:O.building==="religious"?4.2:O.building==="school"?3.6:ae||O.building==="retail"?3.5:3,P=O.industrial&&O.floors===1&&O.estimated&&!O.registryHeight&&!O.explicitHeight?Math.max(6,O.height):te?ie*O.floors:Math.min(Q?650:400,Math.max(2,Number(O.height)||7)),I=N(Q?"skyline":Math.round(Math.atan2(Y[0],Y[1])*12/Math.PI));let ee=c?c(Y[0]/fe[0].length,Y[1]/fe[0].length):0;const T={mesh:{visible:!0},start:I.pos.length/3,rings:fe,H:P+ee,base:ee};(I.parts??=[]).push(T),Q||B.set(O,T);const Z=fe[0],ne=Z.reduce((Le,_e,We)=>{const Ge=Z[(We+1)%Z.length];return Math.max(Le,Math.hypot(_e[0]-Ge[0],_e[1]-Ge[1]))},0),he=Math.abs(Xt(fe[0]))/2,ge=!!(e?.industrialZones?.length&&O.points?.length&&e.industrialZones.some(Le=>He(Le,O.points[0],!0)===0)),{kind:pe,seed:ke,pitch:je,levels:Ae,ux:Be,uy:ze,shell:Ne,roof:Xe,accent:ot,design:Ze,hall:st}=Wl(O.points,P,O);T.use=ae?Ie.shop:Fr(O,P,{kind:pe,levels:Ae,hall:st,district:Se,area:he,span:ne,inIndustrialZone:ge,crops:Q?null:we});const jt=!!Ze||!!O.levels||!!O.sign&&O.residential===!0&&P>=18,{shell:lt,roof:Je}=Nl(T.use,ke,Ne,Xe,jt);T.use===Ie.other&&O.official&&O.useGroup==="office"&&!jt&&(T.wallPaint=12);const $=Q?null:rf(fe[0],Re);oe&&$&&!O.industrial&&!O.residential&&se.push({...$,project:h,base:ee,height:P-.23,levels:Ae,shops:oe,owner:T});const de=new Ee(lt),ve=new Ee(Je),Te=de.clone().multiplyScalar(.68),De=fe.flat(),Oe=pe===4||T.use===Ie.factory||T.use===Ie.warehouse||T.use===Ie.barn,Fe=-Be*u+ze*d,at=-Be*d-ze*u,Ut=Le=>{const[_e,We]=De[Le],Ge=_e-De[0][0],rt=We-De[0][1];return[_e,P,We,(Ge*Fe+rt*at)/(Oe?.72:3.6),(-Ge*at+rt*Fe)/5,Oe?-2:-1,ke]},wn=O.estimated!==!1,an=[Ie.house,Ie.factory,Ie.warehouse,Ie.religious,Ie.greenhouse,Ie.barn].includes(T.use),Nt=O.roof!=="flat"&&(O.industrial||O.building||c?.connected&&(st>0||an))&&!Q&&!O.size&&!O.registryHeight&&!O.explicitHeight&&wn&&fe.length===1&&(Ae<=2||T.use===Ie.religious&&Ae<=3)&&vf(De,T.use,P),la=Nt&&T.use===Ie.greenhouse&&Ae===1&&!O.roof;if(la){if(c){const _e=(We,Ge)=>-c(We,Ge);_e.connected=c.connected;for(let We=0;We<De.length;We++)ee=Math.max(ee,-La(_e,...De.at(We-1),...De[We]));T.base=ee,T.H=ee+P}const Le=[0,1,2,3].map(_e=>Ut((_e+Nt.i)%4));sf(Le,Nt.rise,(..._e)=>_(I,..._e,ve),_e=>{T.H+=Nt.rise,T.roof={block:O,end:I.pos.length/3,original:ve};for(const We of _e)W(I,...We.map(Ge=>Ge.slice(0,3)),de)})}else if(Nt){const[Le,_e,We,Ge]=[0,1,2,3].map(Ke=>Ut((Ke+Nt.i)%4)),rt=(Ke,Tt)=>Ke.map((sn,mt)=>mt===1?P+Nt.rise:(sn+Tt[mt])/2),Qe=rt(Le,_e),et=rt(We,Ge);_(I,Le,Qe,et,Ge,ve),_(I,Qe,_e,We,et,ve),T.H+=Nt.rise,T.roof={block:O,end:I.pos.length/3,original:ve};const Ve=Ke=>Ke.slice(0,3);W(I,Ve(Le),Ve(_e),Ve(Qe),de),W(I,Ve(We),Ve(Ge),Ve(et),de)}else{for(const[Le,_e,We]of R)W(I,Ut(Le),Ut(We),Ut(_e),ve);!Q&&!O.size&&(T.roof={block:O,end:I.pos.length/3,original:ve})}const Fn=!Q&&O.residential&&P>=18&&fe.length===1&&V>0&&Cf({ring:fe[0],H:P,U:Fe,V:at,shell:de,roof:ve,quad:(...Le)=>_(I,...Le),budget:V});if(Fn&&(V-=Fn.quads),!Q)for(const Le of fe)p.push({pts:Le,H:P,owner:T});const $s=!Q&&O.sign?zl(fe[0],Fe,at):null;for(const Le of fe)for(let _e=0,We=Le.length-1;_e<Le.length;We=_e++){const[Ge,rt]=Le[We],[Qe,et]=[Le[_e][0]-Ge,Le[_e][1]-rt],Ve=Math.hypot(Qe,et);if(Ve<1e-6)continue;const Ke=Le===fe[0]&&_e===$?.i,Tt=T.use===Ie.factory||T.use===Ie.warehouse||T.use===Ie.barn,sn=Re.length||!st?Ke:Le===fe[0]&&Qe*Fe+et*at<-.8*st,mt=(O.industrial===!0||["factory","warehouse","barn"].includes(O.building)||(ge||Se==="industrial")&&!O.residential&&Ve>=9)&&!O.holes?.length,Pt=(P-.23)/Math.max(1,Ae),gt=Tt&&sn&&!Q&&Ve>=6&&P>=3&&(Ae===1&&st>0||mt&&Ae<=2&&Pt>=2.7),St=Tt?4.6:T.use===Ie.greenhouse?3.2:T.use===Ie.shop?3.3:T.use===Ie.religious?3.8:3.55,Kt=Q?Math.max(1,Math.round(Ve/je)):gt?Math.max(Ve>=6?3:1,2*Math.floor(Ve/St/2)+1):T.use===Ie.house?Ke?Math.min(4,Math.max(1,Math.round(Ve/4.2))):Math.max(1,Math.min(2,Math.floor(Ve/6.5))):Math.max(1,Math.round(Ve/(Ke?St:St*1.4))),$t=gt?6+Math.min(.86,4.2/Pt):pe+.1+.8*((ke+(_e+1)*.61803398875)%1),Zt=(ct,vt,rn)=>[Ge+ct*Qe,vt,rt+ct*et,ct*Kt-(gt||Ke&&T.use===Ie.shop?Math.floor(Kt/2):0),vt*Ae/(Q?P:P-.23),rn,ke],Bt=(ct,vt,rn,Mn)=>_(I,Zt(0,ct,Mn),Zt(1,ct,Mn),Zt(1,vt,Mn),Zt(0,vt,Mn),rn);if(!Q&&(O.levels||O.sign&&P>=18)&&Le===fe[0]){const ct=new Ee(ot??7049602),vt=new Ee(10197902),rn=so(Ve);if(rn<16&&(!O.housingFloors||Math.abs(Qe*Fe+et*at)<Ve*.4)){if(Bt(0,3,vt,0),Bt(3,P-.23,de,0),$s?.has(_e)){const nt=o.children.length;v.add(o,T,O.sign,Ge,rt,Qe,et,P,Ze),o.children.length>nt&&b.push(o.children[nt])}const zt=(nt,bt)=>[Ge+nt*Qe-et*.04/Ve,bt,rt+nt*et+Qe*.04/Ve],tt=Ze?.stripe??.24,xt=P*(Ze?.rise??1)-.23,Rt=(nt,bt,kn,Ct,ln)=>_(I,zt(nt,kn),zt(bt,kn),zt(bt,Ct),zt(nt,Ct),ln);Rt(.025,tt,3,xt,ct),Ze&&(Rt(tt+.01,tt+.027,3,P-.23,Te),Rt(.86,.98,3,Math.min(.39*P,15),ct),.13*P>3&&Rt(tt+.027,.86,3,Math.min(.13*P,5.5),vt))}else if(rn<6)Bt(0,P-.23,de,Ve>=2.1?$t:0);else{const zt=Math.max(1,Math.round((Ve+1e-9)/12)),tt=(xt,Rt,nt,bt)=>[Ge+xt*Qe-nt*et/Ve,Rt,rt+xt*et+nt*Qe/Ve,xt*zt*3,Rt*Ae/(P-.23),bt,ke];for(let xt=0;xt<zt;xt++){const Rt=xt/zt,nt=(xt+1/3)/zt,bt=(xt+1)/zt,kn=(Ct,ln,ca,fa,Zs,En)=>_(I,tt(Ct,ca,ln,En),tt(fa,ca,ln,En),tt(fa,P-.23,ln,En),tt(Ct,P-.23,ln,En),Zs);kn(Rt,0,0,nt,ct,$t),kn(nt,.57,0,bt,de,$t);for(const Ct of[nt,bt])_(I,tt(Ct,0,0,0),tt(Ct,0,.57,0),tt(Ct,P-.23,.57,0),tt(Ct,P-.23,0,0),Te);_(I,tt(nt,P-.23,0,0),tt(bt,P-.23,0,0),tt(bt,P-.23,.57,0),tt(nt,P-.23,.57,0),ve)}}}else{const ct=O.residential&&P>=18&&so(Ve)<=16&&Math.abs(Qe*Fe+et*at)<.2*Ve,vt=!Q&&!ct&&Ve>2&&P>=2.6&&P<3.5&&T.use!==Ie.other&&(!st||T.use===Ie.house||T.use===Ie.shop||T.use===Ie.greenhouse||T.use===Ie.barn);vt&&(T.low??=[]).push(I.pos.length/3),(Ke||gt)&&(T.front??=[]).push(I.pos.length/3),Bt(0,Q?P:P-.23,de,!ct&&Ve>2&&(P>=3.5||(st>0||vt)&&!Q)?$t:0)}Q||(Fn?Bt(P-.23,P+Fn.rise,de,0):Bt(P-.23,P,Te,0))}if(c){for(let Le=T.start*3+1;Le<I.pos.length;Le+=3)I.pos[Le]+=ee;for(const Le of fe)for(let _e=0;_e<Le.length;_e++){const[We,Ge]=Le.at(_e-1),[rt,Qe]=Le[_e],et=Math.ceil(Math.hypot(rt-We,Qe-Ge)/(Q?16:6));let Ve=We,Ke=Ge;for(let Tt=1;Tt<=et;Tt++){const sn=Tt/et,mt=We+(rt-We)*sn,Pt=Ge+(Qe-Ge)*sn,gt=La(c,Ve,Ke,mt,Pt)-.2;if(gt<ee-.2){const St=la?Math.max(gt,ee-.32):gt;if(_(I,[Ve,St,Ke],[mt,St,Pt],[mt,ee,Pt],[Ve,ee,Ke],Te),St>gt){const Kt=($t,Zt,Bt)=>[$t,Zt,Bt,Math.hypot($t-We,Bt-Ge),St-Zt,0,-1];_(I,Kt(Ve,gt,Ke),Kt(mt,gt,Pt),Kt(mt,St,Pt),Kt(Ve,St,Ke),Te)}}Ve=mt,Ke=Pt}}}T.end=I.pos.length/3,Q?E++:O.size?q++:L++}const J=N("roads");for(const X of e.roads){const Q=ya(X);let O;for(const Ue of X.points){const fe=h(Ue);if(O&&sa(O,fe,n/2+Q,i/2+Q)){X.bridge===!0?ce++:ue++;break}O=fe}}for(const X of z.roads){const{paving:Q,curb:O,margin:Ue}=m.startRoad(X,J.pos.length/3),fe=X.points.map(h),R=ya(X);if(X.bridge===!0){Tf(fe,R,S.get(X),(...ae)=>_(J,...ae),p,Q);continue}const Y=Ds(fe,R+Ue);let oe=0;for(let ae=1;ae<fe.length;ae++){const[te,ie]=fe[ae-1],[me,P]=fe[ae],I=me-te,ee=P-ie,T=Math.hypot(I,ee);if(T<.01)continue;const Z=(he,ge,pe,ke=0,je=0)=>{const Ae=Y[ae-1],Be=Y[ae],ze=ee/T,Ne=-I/T;return[te+I*he+ge*((Ae?.[0]??ze)*(1-he)+(Be?.[0]??ze)*he),pe,ie+ee*he+ge*((Ae?.[1]??Ne)*(1-he)+(Be?.[1]??Ne)*he),ge,oe+T*he,ke,je]},ne=X.roadClass==="path"?.106:.12;for(const[he,ge,pe]of[[R+Ue,.087,O],[R,ne,Q]]){const ke=he===R?R:0;for(const[je,Ae,Be]of ke?Rs(S.get(X),oe,T):[[0,1,0]])_(J,Z(je,he,ge,ke,Be),Z(je,-he,ge,ke,Be),Z(Ae,-he,ge,ke,Be),Z(Ae,he,ge,ke,Be),pe);for(const je of ae===1?[0,1]:[1]){if(Y[ae-1+je])continue;const Ae=Be=>[te+I*je+he*Math.cos(Be*Math.PI/6),ge-.009,ie+ee*je+he*Math.sin(Be*Math.PI/6)];for(let Be=0;Be<12;Be++)W(J,Z(je,0,ge-.009),Ae(Be),Ae(Be+1),pe)}}oe+=T}}for(const{line:X,tris:Q}of ol(z.roads,h)){const{paving:O}=m.startRoad({...X,lanes:1,width:3},J.pos.length/3);for(const[Ue,fe,R]of Q)W(J,Ue,fe,R,O)}if(k.length){m.startRoad({surface:"asphalt"},J.pos.length/3);const X=new Ee(15329503);for(const[Q,O,Ue,fe]of k)_(J,Q,O,Ue,fe,X)}for(const[X,Q]of j){if(!Q.pos.length)continue;const O=new kt;if(O.setAttribute("position",new Ye(Q.pos,3)),O.setAttribute("color",new Ye(Q.rgb,3)),O.computeVertexNormals(),O.setAttribute("street",new Ye(Q.attr,4)),X!=="roads"){const fe=new Uint8Array(Q.pos.length/3);for(const R of Q.parts){fe.fill(R.wallPaint??R.use,R.start,R.end);for(const Y of R.low||[])fe.fill(R.use+20,Y,Y+6);for(const Y of R.front||[])fe.fill(fe[Y]+40,Y,Y+6)}O.setAttribute("facadeUse",new ss(fe,1))}X==="roads"&&(m.bindRoads(O),c&&io(O,c));const Ue=new pt(O,X==="roads"?m.road:m.wall);Ue.userData.siteBackdrop=!0,Ue.userData.__noGtao=!0,Ue.receiveShadow=!0,o.add(Ue),Q.mesh=Ue,X==="skyline"&&(Ue.name="원경 건물"),X!=="roads"&&D.push({mesh:Ue,parts:Q.parts,far:X==="skyline",outside:!1})}const ye=Gf(C,h,c);ye&&o.add(ye);const H=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],be=Mt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let xe;const Pe=_s(p,A.userData.treeShadows,c);if(Pe&&c){const X=Pe.mesh.geometry;Pe.mesh.geometry=ra(X,c,!0),X.dispose()}Pe&&o.add(Pe.mesh);const Me=gf(o,se);return{group:o,shore:M,count:L,distantCount:E,illustrated:q,omitted:K,cutRoads:ue,cutBridges:ce,walls:p,level:c,setAerial(X,Q){yf(D,X?Q:null),m.setAerial(X),y=X===!0,w()},baseAt:(X,Q,O)=>B.get(X)?.base??c?.(Q,O)??0,displayed:X=>!!B.get(X)?.mesh?.visible,lighting(X){A.userData.applyWater?.(X),A.userData.applySeason?.(X),U?.material.userData.apply?.(X),ye?.material.userData.weather(X.weather),m.apply(X),x=X.night;const Q=X.sun;Pe?.paint(X.weather,X.night,Q?.dir?{dir:[-Q.dir[0],Q.dir[1],Q.dir[2]]}:Q,X.season)},update(X,Q=!1){const O=n/2-X.position.x,Ue=X.position.z-i/2,fe=X.position.y;if(!xe||xe.x!==O||xe.z!==Ue||xe.h!==fe||xe.walking!==Q){xe={x:O,h:fe,z:Ue,walking:Q};let R=!1;for(const Y of D)if(Y.far){const oe=Math.max(Math.hypot(O,Ue),Math.hypot(n,i)/2)>=be;(oe||Y.outside)&&Qa(Y,H,O,fe,Ue,Q),Y.outside=oe}else Qa(Y,H,O,fe,Ue,Q)&&(R=!0);R&&(Me.sync?.(),Pe?.refresh())}w()},dispose(){o.removeFromParent(),Pe?.dispose(),A.removeFromParent();for(const X of A.children)X.geometry.dispose(),X.material.dispose();Me();for(const X of o.children)X.geometry.dispose();U?.material.dispose(),ye?.material.dispose(),v.dispose(),m.dispose(),M?.dispose()}}}function au(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,n=t.sun;if(s.alt!==n.alt||s.az!==n.az||!s.dir||!n.dir||s.dir.length!==n.dir.length||s.dir.some((a,r)=>a!==n.dir[r]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function gu(e,t,s,n){const{scene:i,camera:a,w:r,d:f}=e;let c,o,l,u,d,h;const m=i.children.find(j=>j.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,v=i.children.filter(j=>j.userData.yardStripe),x=new Set,y={value:null},b=[-.55,.64,.53],w=p?Yc(e,m,n):null;let M=null,z=null;function S(){if(!(!o?.group.visible||!h))return m?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-f/2)}function g(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(g(),!!l){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),c?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const j of x)j.visible=!0;x.clear()}}function C(){if(l){if(o){o.group.visible=!0;for(const D of v)D.visible&&(x.add(D),D.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(l);const j=new Map;for(const{pts:D,owner:B}of o.walls||[])j.has(B)||j.set(B,[]),j.get(B).push(D.map(([N,W])=>[r/2-N,f/2+W]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),c.apply({...l,mapped:!!o}),y.value=l.sun?.dir||b,o?.level&&!h&&(h=rc(i,o.level,{...l,w:r,d:f,groundSun:y,grain:c.grain,shore:o.shore})),h){const j=o.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:f/2,radius:D,height(B,N){const W=r/2-B,_=N-f/2,V=D/Math.max(D,Math.hypot(W,_));return j(W*V,_*V)}}}d.apply(l),h?w?.show(l,o,j=>{const D={...l,sun:j};t.siteSun=j?.alt>0?j:null,s(t.siteSun?"현장":"기본"),o.lighting(D),c.relight(),y.value=j?.dir||b}):(w?.dispose(),w?.showVector(l,o)),n()}}function A(j,D=!1){if(D&&au(l,j)||!j&&!l)return;if(k(),(!j?.data||l?.data!==j.data||l?.terrain!==j.terrain||l?.bearing!==j.bearing||l?.offset!==j.offset)&&(o?.dispose(),o=null),(!u||!j||l?.terrain!==j.terrain||l?.offset!==j.offset||l?.bearing!==j.bearing||l?.data!==j.data||l?.season!==j.season||l?.weather!==j.weather||l?.night!==j.night)&&(u?.dispose(),u=null),l=t.siteContext=j,!l){w?.dispose(),s("기본");return}try{c??=af(e),d??=Di(e),j.data&&!o&&(o=ou({...j,w:r,d:f,connected:p,wake:n}),i.add(o.group)),j.terrain&&!u&&(u=Ti({...j,w:r,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(N){throw k(),w?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=t.siteContext=null,s("기본"),N}}function U(){k(),w?.dispose(),u?.dispose(),u=null,c?.dispose(),o?.dispose(),d?.dispose(),d=null,o=null,c=null,l=null}return t.siteContext&&A(t.siteContext),{beforeFrame(j){return z=j,n(),()=>{z===j&&(z=null)}},apply:A,suspend:k,resume:C,dispose:U,active:()=>!!l,clearOrbit(){const j=S();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,D)=>!!o?.group.visible&&sr(e,t,j,D,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!l))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const D=M&&a.near===M.near?M.base:a.near,B=a.position.y-(S()?.ground??0),N=Math.max(D,Math.min(12,B/32));N!==a.near&&(a.near=N,a.updateProjectionMatrix(),M={base:D,near:N})}else g();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&Gi(e.renderer.domElement,a,l.bearing),ar(e,l,o,t.fp?.on||t.fp?.trans),!!c.update()||!!j}}}const $n=(e,t,s)=>Math.max(t,Math.min(s,e));function su({data:e,bearing:t=180,offset:s=[0,0]},n,i,a){const r=S=>tn(S,t,s),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const g=Ii(S,r);if(!g||ho(g[0],n,i,g.slice(1)))continue;const k=Math.sqrt(He(S,s,!0)),C=$n(S.height||5,2,400);let A=0,U=0;for(const j of g[0])A+=j[0],U+=j[1];f.push({distance:k,height:C,angle:Math.atan2(A,U)})}f.sort((S,g)=>S.distance-g.distance);const c=e.roads.map(S=>Math.sqrt(He(S,s,!1))).sort((S,g)=>S-g),o=Math.max(n,i),l=f.slice(0,4),u=Math.max(0,...l.map(S=>S.height)),d=l[0]?.distance||0,h=c.length?Math.min(c[0]+9,l.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,v=-1/0;for(let S=0;S<12;S++){const g=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of l){const A=Math.cos(g-C.angle);k+=(A>.65?-3:-A)/(1+C.distance/50)}k>v&&(v=k,p=g)}const x=fo({data:e,bearing:t,offset:s},n,i).filter(S=>S.kind!=="road"&&S.distance<100),y=x.filter((S,g)=>x.findIndex(k=>k.name===S.name)===g).slice(0,3);let b=m;if(y.length){let S=0,g=0;for(const k of y){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,g+=C*k.z/k.distance,b=Math.max(b,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,g)>.45&&(p=Math.atan2(-S,-g))}const w=y.length&&e.extra?.length?1.06:$n(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(b*2/$n(a,.42,1.22),Math.hypot(n,i)*(M?1.85:1.55)/$n(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function vu(e,t,s,n,i){if(!e?.data)return!1;const{rx:a,ry:r,span:f,vx9:c,vy9:o}=su(e,t,s,n.aspect),l={rx:a,ry:-r,zoom:.88,dk9:1,vx9:c,vy9:o};if(!i(l))return!1;const d=2*(Math.hypot(n.position.x-t/2,n.position.z-s/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...l,dk9:Math.max(1.5,f/d)})}export{mu as Controls,vu as moveOverview,gu as siteView};
