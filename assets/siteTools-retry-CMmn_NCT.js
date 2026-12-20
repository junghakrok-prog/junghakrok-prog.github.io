const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as Ce,bT as Jt,j as F,cD as Do,cG as Ya,e as $a,r as Ka,_ as Za}from"./index-Ct1YGyaG.js";import{V as Je,al as Ja,I as Fo,D as gn,y as tn,L as Vt,B as kt,F as Ye,ay as Qt,x as nn,M as dt,f as Re,az as oa,m as ro,t as es,r as pn,s as ts,R as Rn,aA as sa,ah as vn,b as Gt,J as xn,aB as aa,X as Eo,aw as ia,ao as fn,ap as ns,O as Qa,o as ei,aC as go,aD as vo,aE as ti,W as ra,w as fs,k as ni,aF as oi,S as In,a9 as la,n as lo,ar as us,aG as si,aH as hs,C as ai,aI as ii,T as ri,a5 as ca,aJ as li,a2 as ci,aK as fi}from"./vendor-three-dzB7JZT_.js";import{n as co,f as ui,s as kn,l as ds,t as Ht,a as qt,b as fa,c as hi,i as fo,d as di}from"./siteSources-retry-Chpqe134.js";import{bM as pi,bN as En,bO as mi,bP as xo,bQ as gi,bR as vi,bS as ua,bT as ha,bU as ps,bV as xi,bW as bi,bX as yi,bY as wi,bZ as da,b_ as ms,b$ as Mi,c0 as gs,c1 as ki,c2 as Si,c3 as zi,c4 as Ci,c5 as Ai,c6 as os,c7 as Ge,c8 as Mt,c9 as en,ca as ji,cb as vs,cc as ss,cd as uo,ce as Ui,cf as xs,cg as Pi,ch as Bi}from"./usePreviewWarm-CEdOhWVF.js";import{l as bo,a as Ri,b as Ii,h as pa,s as Di,c as Fi,d as jt,e as Ei,m as Li,t as _i}from"./siteEnvironment-retry-CO0OnX2Y.js";import{b as bs}from"./siteLocator-retry-D_ZoeOsN.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-fB0Iyu24.js";function Vi(e,t,a){const o=e*Math.PI/180,i=Math.sin(o),s=Math.cos(o);return Math.atan2(-i*t-s*a,s*t-i*a)*180/Math.PI}const Jn=new WeakMap;function ma(e,t){e.style.setProperty("--north",t+"deg")}function Ni(e,t){const a=Jn.get(e)||{};return a.node=t,Jn.set(e,a),a.angle!=null&&ma(t,a.angle),()=>{a.node===t&&(a.node=null)}}function Ti(e,t,a){if(!e||!Number.isFinite(a))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(Vi(a,o[0],o[2])*10)/10;let s=Jn.get(e);s||Jn.set(e,s={}),i!==s.angle&&(s.angle=i,s.node&&ma(s.node,i))}const dn=new WeakMap,ct=new Je,Wi=135;function Oi(e,t=!1,a=!1){return a?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Gi(e,t,a=!1){return a?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Hi(e){const t=dn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function ys(e){const t=dn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function qi(e,t,a={}){const o={host:t,expanded:null,onExpand:a.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};dn.set(e,o);let i=null;const s=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},r=(u,h)=>{for(let d=o.visibleRects.length-1;d>=0;d--){const m=o.visibleRects[d];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&h>=m.top-6&&h<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||o.host?.hidden)return;const d=r(u.clientX,u.clientY);d?(s(o.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&s(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",c,!0)),dn.get(e)===o&&dn.delete(e)}}function Xi(e,t,a,o,i=16){const s=new Set,r=[];for(const f of e){const{name:l,half:n}=f;let{x:c,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),m=l.replace(/\s+/gu,"").toLowerCase();if(!s.has(m)){if(f.expanded){if(c<-24||c>t+24||u<4||u>a+24)continue;const p=Math.min(n+6,t/2),v=Math.max(t-n-6,t/2),x=Math.min(Math.max(28,h+2),a-6);c=Math.max(p,Math.min(v,c)),u=Math.max(x,Math.min(a-6,u))}else if(c<n+5||c>t-n-5||u<Math.max(28,h+2)||u>a-6||o.some(([p,v,x,y])=>c+n>p&&c-n<x&&u>v&&u-h<y))continue;if(!r.some(p=>Math.abs(c-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(r.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),s.add(m),r.length>=i))break}}return r}function Yi([e,t,a],[o,i,s],r){const f=o-e,l=s-a;if(i<.75*Math.hypot(f,l))return!0;for(const{pts:n,H:c,owner:u}of r){const h=u?.H??c;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,m]=n.at(-1);for(const[p,v]of n){const x=p-d,y=v-m,b=f*y-l*x;if(Math.abs(b)>1e-8){const w=((d-e)*y-(m-a)*x)/b;if(w>0&&w<1&&t+w*(i-t)<h){const M=((d-e)*l-(m-a)*f)/b;if(M>=0&&M<=1)return!0}}d=p,m=v}}return!1}function $i(e,t,a){const[o,i,s,r]=a?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,s+4,r+4]}function Ki(e,t,a){let o=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[r,f]=e[i],[l,n]=e[s];f>a!=n>a&&t<(l-r)*(a-f)/(n-f)+r&&(o=!o)}return o}const ws=new WeakMap;function Zi(e){let t=ws.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[a,o]of e.pts)t[0]=Math.min(t[0],a),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],a),t[3]=Math.max(t[3],o);ws.set(e,t)}return t}function Ji([e,t,a],[o,i,s],r,f=2.5){const l=o-e,n=s-a,c=Math.hypot(l,n);if(c<4)return!1;const u=Math.min(e,o),h=Math.max(e,o),d=Math.min(a,s),m=Math.max(a,s);for(const p of r||[]){const{pts:v,H:x,owner:y}=p,[b,w,M,z]=Zi(p);if(M<u||b>h||z<d||w>m)continue;const S=y?.H??x;if(S<=Math.min(t,i)||y?.mesh?.visible===!1||Ki(v,e,a))continue;let[g,k]=v.at(-1);for(const[C,j]of v){const U=C-g,A=j-k,D=l*A-n*U;if(Math.abs(D)>1e-8){const B=((g-e)*A-(k-a)*U)/D;if(B*c>f&&B<.98&&t+B*(i-t)<S){const N=((g-e)*n-(k-a)*l)/D;if(N>=0&&N<=1)return!0}}g=C,k=j}}return!1}function Qi([e,t,a],[o,i,s],r,f,l){let n=.01,c=.99;const u=[[e,o,0,r],[t,i,0,f],[a,s,0,l]];for(const[h,d,m,p]of u){const v=d-h;if(Math.abs(v)<1e-8){if(h<=m||h>=p)return!1;continue}let x=(m-h)/v,y=(p-h)/v;if(x>y&&([x,y]=[y,x]),n=Math.max(n,x),c=Math.min(c,y),n>=c)return!1}return!0}function er(e,t,a,o,i,s,r){let f=1/0,l=1/0,n=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,a]){if(ct.set(w,M,z).project(e),ct.z<-1||ct.z>1)continue;u++;const S=(ct.x+1)*i/2,g=(1-ct.y)*s/2;f=Math.min(f,S),n=Math.max(n,S),l=Math.min(l,g),c=Math.max(c,g)}ct.set(t/2,Math.min(2,o*.5),a/2).project(e);const h=(ct.x+1)*i/2,d=(1-ct.y)*s/2;if(u<4||!Number.isFinite(f))return[h-24/r,d-22/r,h+24/r,d+20/r];const m=i*.46,p=s*.44,v=Math.min(m,Math.max(44/r,n-f+14/r)),x=Math.min(p,Math.max(40/r,c-l+12/r)),y=(f+n)/2,b=(l+c)/2;return[y-v/2,b-x/2,y+v/2,b+x/2]}function tr({renderer:e,camera:t,w:a,d:o,h:i,scene:s},r,f,l){const n=e.domElement,c=dn.get(n);if(!c)return;const{host:u}=c,h=!!l;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(c.expanded||"");if(c.signature===d&&c.layout===f&&c.width===n.width&&c.height===n.height)return;c.layout!==f&&(c.places=co(r,a,o),c.nodeSizes.clear()),(c.width!==n.width||c.height!==n.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:d,width:n.width,height:n.height});const p=u.clientWidth,v=u.clientHeight;if(!(p>0&&v>0))return;const x=u.getBoundingClientRect(),y=!!globalThis.__rot90,b=x[y?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const V of w){const _=V.dataset?.place;_&&M.set(_,V)}const z=[],S=s?.userData?.__neoBounds?.topH||i||5;h||z.push(er(t,a,o,S,p,v,b));const g=u.parentElement?.querySelector?.(".ns-stamp");g&&g.offsetWidth>0&&z.push([g.offsetLeft-6,g.offsetTop-5,g.offsetLeft+g.offsetWidth+6,v]),z.push([0,0,p,Math.min(v*.12,46/b)],[0,v-42/b,p,v]);const k=typeof performance<"u"?performance.now():0;if(!c.blockedCache||k-c.blockedAt>220){const V=[],q=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],Z=(x.width||p)*.85,he=(x.height||v)*.85,ue=new Set,fe=ke=>{if(!ke||ue.has(ke)||ke===u||ke===n||ke===g||ke.contains?.(u)||ke.contains?.(n))return;ue.add(ke);const Me=ke.getBoundingClientRect?.();Me&&Me.width>0&&Me.height>0&&(Me.width<Z||Me.height<he)&&V.push($i(x,Me,y))};for(const ke of q)fe(ke);for(const ke of[n?.parentElement,n?.parentElement?.parentElement])for(const Me of ke?.children||[]){const le=Me.getBoundingClientRect?.();le&&le.width>0&&le.height>0&&le.width<(x.width||p)*.55&&le.height<(x.height||v)*.35&&fe(Me)}c.blockedCache=V,c.blockedAt=k}const C=[...z.map(V=>V.map(_=>_*b)),...c.blockedCache],j=[a/2-t.position.x,t.position.y,t.position.z-o/2],U=[t.position.x,t.position.y,t.position.z],A=c.expanded?[...c.places.filter(V=>V.name===c.expanded),...c.places.filter(V=>V.name!==c.expanded)]:c.places,D=[];for(const V of A){if(h&&V.kind==="road")continue;const _=f.baseAt?.(V.block,V.x,V.z)??0;if(V.kind==="road"&&Yi([V.x,_+1,V.z],j,f.walls)||V.block&&!f.displayed(V.block))continue;const q=M.get(V.name);if(!q)continue;let Z=c.nodeSizes.get(q);Z||(Z={w:q.offsetWidth||64,h:q.offsetHeight||26},c.nodeSizes.set(q,Z));const he=c.expanded===V.name,ue=h?[Math.min(Math.max(V.height*.45,3.8),8.5),Math.max(3.6,V.height+1)]:V.height>14?[V.height+1.2,V.height*.55,V.height*.25]:[V.height>0?V.height+(V.kind==="park"?4:1.2):V.kind==="park"?4:V.kind==="road"?1:3.5];for(const[fe,ke]of[[V.x,V.z],...V.near?[V.near]:[]]){const Me=a/2-fe,le=o/2+ke;for(const je of ue){const se=je+_,W=Math.hypot(Me-t.position.x,se-t.position.y,le-t.position.z);if(h&&W>Wi||(h||t.position.y<S+6)&&Qi(U,[Me,se,le],a,S,o)||(ct.set(Me,se,le).project(t),ct.z>1||ct.z<-1))continue;const E=(1+ct.x)*p/2,ne=(1-ct.y)*v/2;if(!he&&(E<0||E>p||ne<0||ne>v)||Ji([fe,se,ke],j,f.walls,h?2.5:15))continue;const Se=V.kind==="road"?1:Oi(W,h,he),O=Z.w*b*Se/2,ve=Z.h*b*Se;D.push({...V,node:q,x:E*b,y:ne*b,half:O,boxH:ve,scaleFactor:Se,camDist:W,expanded:he})}}}const B=Gi(p*b,v*b,h),N=Xi(D,p*b,v*b,C,B),T=new Map;for(const V of N)T.set(V.node,V);const L=[];for(const V of w){const _=T.get(V);if(!_){V.style.visibility="hidden";continue}V.style.visibility="visible";const q=Math.round(_.x/b*2)/2,Z=Math.round(_.y/b*2)/2,he=_.scaleFactor??1;V.style.transform=he===1?`translate(${q}px,${Z}px) translate(-50%, -100%)`:`translate(${q}px,${Z}px) translate(-50%, -100%) scale(${he})`;const ue=_.expanded||_.camDist<=140?1:Math.max(.86,Math.round((1-(_.camDist-140)*.14/450)*100)/100);if(V.style.opacity=ue===1?"":String(ue),!y&&Number.isFinite(x.left)&&Number.isFinite(x.top))L.push({name:_.name,kind:_.kind,left:x.left+_.x-_.half,right:x.left+_.x+_.half,top:x.top+_.y-_.boxH,bottom:x.top+_.y});else if(y&&typeof V.getBoundingClientRect=="function"){const fe=V.getBoundingClientRect();L.push({name:_.name,kind:_.kind,left:fe.left,right:fe.right,top:fe.top,bottom:fe.bottom})}}c.visibleRects=L}function nr({camera:e,renderer:t,w:a,d:o,h:i,scene:s,canApproach:r},f,l,n,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:m}=t.domElement.getBoundingClientRect();if(!(d>0&&m>0))return!1;const p=s.userData.__neoBounds?.topH||i||4,v=new Je;let x=1/0,y=-1/0,b=1/0,w=-1/0;for(const S of[0,a])for(const g of[0,p])for(const k of[0,o]){if(v.set(S,g,k).project(e),!(v.z>=-1&&v.z<=1))return!1;const C=u+d*(1+(c?v.y:v.x))/2,j=h+m*(1+(c?v.x:-v.y))/2;x=Math.min(x,C),y=Math.max(y,C),b=Math.min(b,j),w=Math.max(w,j)}if(y-x>d*.46||w-b>m*.46)return!1;const M=(l-(x+y)/2)/Math.max(22,(y-x)*.55),z=(n-(b+w)/2)/Math.max(22,(w-b)*.55);return M*M+z*z<=1&&r?.(l,n)!==!1}function or(e,t,a){let o;const i=()=>{o=null};function s(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=t();!c||n.target!==c.element||!c.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:c,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function r(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){r(n);const c=o;if(i(),!c||!n.isPrimary||n.button!==0||n.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&a(u)&&u.site.finishBuildingTap()}const l={pointerdown:s,pointermove:r,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,c]of Object.entries(l))e.addEventListener(n,c,{capture:!0,passive:!0});return()=>{i();for(const[n,c]of Object.entries(l))e.removeEventListener(n,c,!0)}}const sr={spring:"04",summer:"07",autumn:"10",winter:"01"},ar=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function rn(e,t=Date.now()){const a=new Date(t+324e5).toISOString(),{pin:o,season:i,day:s,bearing:r,forecast:f}=e,l=i==="now"?a.slice(0,10):a.slice(0,5)+sr[i]+"-15",n=s==="now"?a.slice(11,16):s,c=h=>pi({...o,date:l,time:h,bearing:r});let u=c(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?ar(+l.slice(5,7)):i,weather:f?.weather||e.weather}}function ir(e,t,a,o=globalThis){let i=!1,s,r,f;const l=()=>{i||(i=!0,s?.(),r!==void 0&&o.clearTimeout(r),t=a=s=r=f=null)},n=c=>{if(i)return;const u=a;l(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||o.document?.hidden)return n(c);f=c,c.detail.then(h=>{i||n({...f,...h,detail:null})}),s=u.beforeFrame(()=>n(f)),r=o.setTimeout(()=>n(f),100)}),l}const rr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function lr(e,t,a,o,i){const s=e[t-1],r=e[t];let f=s[0]+a*(r[0]-s[0]),l=s[1]+a*(r[1]-s[1]),n=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&n<o;c+=i){const[u,h]=e[c],d=Math.hypot(u-f,h-l);if(!d)continue;const m=Math.min(o-n,d);f+=(u-f)*m/d,l+=(h-l)*m/d,n+=m}return{x:f,y:l,length:n}}function cr({road:e,index:t,along:a,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const s=m=>lr(e.points,t,a/o,50,m),r=s(-1),f=s(1),l=r.length+f.length,n=f.x-r.x,c=f.y-r.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,c)<.9*l)return;const u=i.elevation(f.x,f.y)-i.elevation(r.x,r.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const h=Math.atan2(n*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function fr(e,t,a){const o=ui(e,t);if(!o)return"";const i=o.road,s=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",rr[i.surface],i.lanes&&i.lanes+"차로",s,cr(o,a)].filter(Boolean).join(" · ")}const ur={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Qn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},ut=[0,0];function eo(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function hr({shown:e,children:t,overlap:a,canvas:o}){const[i,s]=Ce.useState(!1);Ce.useEffect(()=>{const n=()=>s(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const r=Ce.useRef(null);Jt.useLayoutEffect(()=>{const n=r.current.closest(".ns-stamp"),c=n.parentElement,h=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=c.getBoundingClientRect(),v=h.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-v+8)*c.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},m=new ResizeObserver(d);return m.observe(c),m.observe(h),d(),()=>m.disconnect()},[o]),Ce.useEffect(()=>{const n=r.current;let c;const u=()=>{clearTimeout(c),n.open&&(c=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(c),n.removeEventListener("toggle",u)}},[]),Ce.useEffect(()=>{function n(c){const u=r.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=a?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsx("div",{className:"ns-origin",children:F.jsxs("details",{ref:r,className:a?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),F.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&F.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Qn[e.forecast.weather]:Qn[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(da,{}),e.osm&&!f&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),eo(f,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function dr({canvas:e,action:t,onPress:a}){const o=Ce.useRef(null),[i,s]=Ce.useState(null);return Jt.useLayoutEffect(()=>{const r=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>s(r.querySelector(".ns-dial-slot"));f();const l=new MutationObserver(f);return l.observe(r,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),Jt.useLayoutEffect(()=>i?Ni(e,o.current):void 0,[e,i]),i&&Do.createPortal(F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:r=>r.stopPropagation(),onClick:a,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,f)=>F.jsx("b",{style:{"--turn":f*90+"deg"},children:F.jsx("i",{children:r})},r)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function pr({category:e}){switch(e){case"station":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),F.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),F.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),F.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function mr({canvas:e,state:t,dimensions:a,onWake:o}){const i=Ce.useRef(null),[s,r]=Ce.useState(null),f=s?.data===t?.data?s?.name:null,l=Ce.useRef(t?.data),n=Ce.useRef(o);Jt.useLayoutEffect(()=>{l.current=t?.data,n.current=o}),Jt.useLayoutEffect(()=>qi(e,i.current,{onExpand:h=>r(h?{data:l.current,name:h}:null)}),[e]),$a(!!f,()=>{ys(e),r(null)},{esc:!0}),Jt.useLayoutEffect(()=>{f||ys(e),Hi(e),n.current?.()},[e,f,t,a]);const c=Ce.useMemo(()=>co(t,...a),[t,a]),u=Ce.useMemo(()=>c.filter((h,d)=>c.findIndex(m=>m.name===h.name)===d),[c]);return F.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",m=!d&&f===h.name;return F.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":m?"true":void 0,children:d?h.name:F.jsxs(F.Fragment,{children:[F.jsx(pr,{category:h.category}),F.jsx("em",{className:"ns-place-name",children:m?h.name:h.shortName||h.name}),m?F.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?F.jsx("small",{children:h.range}):null]})},h.name)})})}function gr({data:e,offset:t,setOffset:a,bearing:o,dimensions:i,addressPin:s}){const[r,f]=i,l=Ce.useMemo(()=>ua(e,o,t,r,f),[e,o,t,r,f]),n=Ce.useMemo(()=>ha(e,s,t),[e,s,t]),c=Ci(e),u=e.roads.filter(y=>y.bridge),[h,d]=Ce.useState(null),m=Ai(e,o,t,r,f),p=y=>y.map(([b,w])=>b+","+-w).join(" "),v=Ce.useRef(null),x=y=>{const b=new DOMPoint(y.clientX,y.clientY).matrixTransform(v.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if(os(e,w))return d(e);d(null),a(w)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:v,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:y,east:b,north:w,south:M},z)=>F.jsx("rect",{x:y,y:-w,width:b-y,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((y,b)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((y,b)=>!y.bridge&&F.jsx("polyline",{points:p(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((y,b)=>F.jsx("polyline",{points:p(y.points),strokeWidth:y.width+1.8,stroke:bs.edge},"edge"+b)),u.map((y,b)=>F.jsx("polyline",{"data-bridge":"",points:p(y.points),strokeWidth:y.width,stroke:bs.deck},"deck"+b))]}),e.buildings.map((y,b)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[F.jsx("rect",{x:-r/2,y:-f/2,width:r,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:eo(!0,!1)})]}),(l.building||l.road||l.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{d(null),a(ut)},children:"중심 복원"})]})]})}function fu({onSiteRegion:e,commit:t,beginScene:a,records:o,setRecords:i,api:s,active:r,hidden:f,close:l,clearRef:n,onLight:c,photoMode:u}){const[h,d]=Ce.useState(""),[m,p]=Ce.useState([]),[v,x]=Ce.useState(En),y=!!v.city&&!h.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=Ce.useRef(null);Ce.useEffect(()=>()=>w.current?.abort(),[r,o]);const[M,z]=Ce.useState(null),[S,g]=Ce.useState(null),[k,C]=Ce.useState(ut),[j,U]=Ce.useState(null),A=Ce.useMemo(()=>mi(S,k),[S,k]),[D,B]=Ce.useState("now"),[N,T]=Ce.useState("now"),[L,V]=Ce.useState("clear"),[_,q]=Ce.useState(null),[Z,he]=Ce.useState(!0),ue=Ce.useMemo(()=>kn(A,k,_),[A,k,_]),fe=ue??_??180,ke=Ce.useMemo(()=>fr(A,k,M),[A,k,M]),[Me,le]=Ce.useState(null),[je,se]=Ce.useState(""),[W,E]=Ce.useState(""),[ne,Se]=Ce.useState(null),[O,ve]=Ce.useState(null),[xe,Pe]=Ce.useState(null),G=Ce.useRef(null),te=Ce.useRef(null),X=Ce.useRef(null),[ae,pe]=Ce.useState(!1);Jt.useImperativeHandle(t,()=>Y);function ze(K,de=O){const we=K.read();K.overview(de)&&(X.current||(X.current=we),pe(!0))}function I(K){return!X.current||!K?.move(X.current)?!1:(X.current=null,pe(!1),!0)}Ce.useEffect(()=>{if(!(!ae||f||u||!O?.data))return or(window,()=>s.current?.review,I)},[s,ae,f,u,O?.data]);const J=()=>s.current?.review,ce=xo.address||!!o,ge=()=>{w.current?.abort(),G.current?.abort(),G.current=null,E("")};function Q(){I(J()),ge(),ve(null),Pe(null),J()?.site.apply(null)}Ce.useEffect(()=>{if(!O?.data)return;const K=s.current?.review?.element;if(!K)return;const de=()=>{const we=s.current?.review;we?.element===K&&Pe(we.site.summary())};return K.addEventListener("neo-site-layout",de),de(),()=>K.removeEventListener("neo-site-layout",de)},[s,O?.data]),Ce.useEffect(()=>{n.current=Q}),Ce.useEffect(()=>{u&&I(s.current?.review)},[s,u]),Ce.useEffect(()=>()=>{n.current=null,G.current?.abort()},[n]);function P(K){R(),d(K),w.current=Mi(K,v,o,de=>{!de[0].exact&&(!de[0].regional||de[0].lot)&&p(de)})}function R(){Q(),q(null),U(null),p([]),g(null),z(null),C(ut),le(null),se("")}function $(K){R(),U(K),v.province||d(K.label||K.latitude.toFixed(6)+", "+K.longitude.toFixed(6))}async function H(K,de){ge();const we=new AbortController;G.current=we,E(K),se("");try{const Ne=await de(we.signal);we.signal.aborted||Ne()}catch(Ne){we.signal.aborted||se(Ne instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ne.message||"지금은 불러올 수 없습니다.")}finally{G.current===we&&ge()}}async function Y(K,de,we,Ne,Le,_e){a?.();const Be={...K,bearing:kn(K.data)??180,season:"now",day:"now",offset:ut,weather:"clear"},at=await gi(J,Le,rt=>rt.site.apply(rn(Be)));if(Le.aborted||!at)return;const{pin:bn,regional:yn}=Be;(Be.data?.extra?.length||Be.data?.places?.length&&co(Be,...at.dimensions).some(rt=>rt.kind!=="road"&&rt.distance<100))&&ze(at,Be),_e&&e?.(_e),x(we),q(null),C(ut),d(we.province?Ne:de||bn.latitude.toFixed(6)+", "+bn.longitude.toFixed(6)),U({...bn,addressPin:Be.addressPin,regional:yn,osm:Be.osm,officialAddress:Be.officialAddress}),he(!yn),g(Be.data),z(Be.terrain),le(Be.forecast),ve(Be),Pe(at.site.summary()),c(at.light()),se(yn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Be.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Be.data?!Be.detail&&!Be.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ee(){if(R(),x(En),d(""),!navigator.geolocation)return se("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");H("위치 확인 중",async()=>{const K=await new Promise((Ne,Le)=>navigator.geolocation.getCurrentPosition(Ne,()=>Le(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),de=gs(K.coords.latitude+", "+K.coords.longitude);if(!de)throw new Error("국내 위치만 지원합니다.");const we=ki(de,K.coords.accuracy);return()=>{we.exact?(U(we),d(de.latitude+", "+de.longitude)):p([we]),se(we.label+" · 지도에서 위치를 확인해 주세요.")}})}function ie(K){const de=K||h;te.current?.querySelector('input[type="search"]')?.blur();const we=!v.province&&gs(de,{allowCenter:!1});if(we)return $(we);R(),H("주소 찾는 중",async Ne=>{const Le=await Si(de,Ne,o,v),[_e]=Le;if(Le.length===1&&!_e.confirmPlace&&!_e.regional&&!_e.missingRoads?.length&&(_e.source!=="Esri_KR"||_e.singleBuilding)){const Be=await bo(_e,Ne,D==="now"&&N==="now"&&L==="clear",!0,!0);return()=>{U(_e),g(Be.data),he(!0),z(Be.terrain),le(Be.forecast),Ae({...Be,offset:ut,bearing:kn(Be.data)??180,season:D,day:N,weather:L})}}return()=>{p(Le),Le.length?Le[0].warning&&!(Le[0].lot&&Le[0].verifyOnMap)?se(Le[0].warning):Le[0].regional&&!y&&se("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):se("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function oe(K){Se(null),H("현장 이동 중",async de=>{const we=await bo(K,de,D==="now"&&N==="now"&&L==="clear",!0,!0);return()=>{U(K),he(!0),C(ut),g(we.data),z(we.terrain),le(we.forecast),x(En),p([]),d(K.label||K.latitude.toFixed(6)+", "+K.longitude.toFixed(6)),Ae({...we,offset:ut,bearing:_??kn(we.data)??180,season:D,day:N,weather:L})}})}function re(){H("주변 지도 읽는 중",async K=>{const[de,we]=await Promise.allSettled([Ri(j,K),Ii(j,{signal:K})]);if(de.status==="rejected")throw de.reason;const Ne=de.value,Le=[];return zi(Ne)?(we.status==="rejected"&&Le.push("먼 지형은 불러오지 못했습니다."),()=>{g(Ne),z(we.value||null),he(!0),C(ut),k!==ut&&le(null),se(Le.join(" "))}):()=>se(Ne.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ye=j&&vi(j,k);function be(){Q(),le(null),H("예보 확인 중",async K=>{const de=await ds(ye,{signal:K,accepted:!0});return()=>{le(de),T("now"),B("now")}})}Ce.useEffect(()=>{r||ge()},[r]);function Ue(){if(!j&&(h.trim()||v.province||m.length)){if(!m.length)return ie();const de=te.current?.querySelector(".ns-options");de?.scrollIntoView({block:"nearest"}),de?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!S&&!Me&&!O)return H("선택한 현장 불러오는 중",async de=>{const we=await bo(j,de,j.regional||D==="now"&&N==="now"&&L==="clear",!1,!0);return()=>{g(we.data),he(!j.regional),z(we.terrain),le(we.forecast),Ae({...we,osm:we.osm||j.osm,offset:ut,bearing:kn(we.data,ut,_)??_??180,season:D,day:N,weather:L})}});if(Me&&Me.expiresAt<=Date.now())return le(null),se("예보가 만료되었습니다. 다시 조회해 주세요.");const K={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:ms(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:ye||{latitude:36.8,longitude:127},bearing:fe,season:D,day:N,weather:L,data:Z?A:null,terrain:Z?M:null,offset:k,forecast:Me};O?.detail&&K.data&&O.data===K.data&&O.offset===K.offset&&O.pin?.latitude===K.pin.latitude&&O.pin?.longitude===K.pin.longitude&&O.forecast===K.forecast&&O.terrain===K.terrain&&O.season===K.season&&O.day===K.day&&O.weather===K.weather&&(K.detail=O.detail),Ae(K)}function Ae(K){const de=J();if(!de)return se("3D 화면을 준비 중입니다.");try{const we=rn(K);de.site.apply(we),K.data&&(!O?.data||ae&&(K.data!==O.data||K.offset!==O.offset||K.bearing!==O.bearing))&&ze(de,K),K.data||I(de),ve(K),Pe(de.site.summary()),c(de.light()),K.detail&&G.current&&(G.current=null,E("")),l()}catch{Q(),se("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Ce.useEffect(()=>{if(!O?.detail||r)return;let K=!1;const de=ir(O.detail,()=>s.current?.review?.site,({forecast:we,terrain:Ne,data:Le=O.data,detail:_e=null})=>{if(K||!s.current?.review)return;const Be={...O,detail:_e,forecast:we,terrain:Ne,data:Le};try{s.current.review.site.apply(rn(Be),!0),Le!==O.data&&(g(Le),Pe(s.current.review.site.summary())),le(we),z(Ne),ve(Be),_e||se(we?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const at={...O,detail:_e};s.current.review.site.apply(rn(at)),ve(at),se(_e?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{K=!0,de()}},[s,O,r]),Ce.useEffect(()=>{if(!O)return;const K=new AbortController;let de=!1;async function we(){if(!(document.hidden||de||K.signal.aborted)){de=!0;try{let Le=O;if(O.forecast)try{const _e=await ds(O.pin,{signal:K.signal,accepted:!0});if(K.signal.aborted)return;(_e.time!==O.forecast.time||_e.expiresAt!==O.forecast.expiresAt)&&(Le={...O,forecast:_e},ve(Le),le(Be=>Be===O.forecast?_e:Be))}catch{if(K.signal.aborted)return;if(le(null),O.data){const _e={...O,forecast:null};s.current?.review?.site.apply(rn(_e)),ve(_e),se("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else I(s.current?.review),ve(null),s.current?.review?.site.apply(null),se("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Le.day==="now"||Le!==O)&&s.current?.review?.site.apply(rn(Le),!0)}catch{I(s.current?.review),ve(null),se("현장을 다시 적용해 주세요.")}finally{de=!1}}}const Ne=setInterval(we,6e4);return document.addEventListener("visibilitychange",we),()=>{clearInterval(Ne),K.abort(),document.removeEventListener("visibilitychange",we)}},[s,O]);const me=(K,de,we,Ne)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":K,children:Object.entries(de).map(([Le,_e])=>F.jsx("button",{type:"button","aria-pressed":String(we)===Le,onClick:()=>Ne(Le),children:_e},Le))}),[Ve,We]=J()?.dimensions||[],qe=Ce.useMemo(()=>O?.data?.full&&Ve&&We?ua(O.data,O.bearing,O.offset,Ve,We):null,[O,Ve,We]),$e=xe?.cutRoads||qe?.road,Xe=xe?.omitted||qe?.building,Ke=xe?.cutBridges||qe?.bridge,pt=Ke?$e?"도로·교량":"교량":"도로",ot=Ce.useMemo(()=>ha(O?.data,O?.addressPin,O?.offset),[O]),St=J()?.bounds(),Ut=!!(O&&j&&!u&&!O.regional&&!f&&!W);return Ce.useEffect(()=>(ps(Ut?()=>Se([{...O.pin,label:"현재 현장",addressPin:O.addressPin,osm:O.osm,officialAddress:O.officialAddress}]):null),()=>ps(null)),[Ut,O]),F.jsxs(F.Fragment,{children:[ne&&O&&!f&&F.jsx(xi,{api:s,bearing:O.bearing,points:ne,initialIndex:0,onPick:oe,onClose:()=>Se(null)}),O?.data?.places?.length>0&&!u&&St&&J().element.parentElement&&Do.createPortal(F.jsx(mr,{canvas:J().element,state:O,dimensions:J().dimensions,onWake:()=>J()?.site?.wake?.()}),J().element.parentElement),O&&!f&&St&&J().element.parentElement&&Do.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":O.bearing,"data-buildings":O.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,St.width-24)+"px"},children:[O.data&&!u&&F.jsx(dr,{canvas:J().element,action:ae?"내 건물 확대":"주변 조감도",onPress:()=>ae?I(J()):ze(J())}),F.jsxs(hr,{canvas:J().element,shown:O,overlap:!!($e||Ke||Xe),children:[O.data?.missing||O.data?.truncated||!O.data&&O.emptyMap?F.jsx("span",{className:"ns-risk",children:O.emptyMap?"지도 자료 없음":O.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,$e||Ke||Xe?F.jsx("span",{className:"ns-risk",children:$e||Ke?pt+" 겹침 가능 · "+(Xe?"건물 겹침 가능":Ke?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ot?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),J().element.parentElement),r&&F.jsxs("div",{className:"ns-editor",ref:te,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),O?.data&&!u&&F.jsx("button",{type:"button",onClick:()=>{ae?I(J()):ze(J()),l()},children:ae?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:ee,children:"내 위치"})]}),F.jsx(bi,{region:v,onChange:K=>{R(),x(K),d("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:yi(v),onKeyDown:K=>{K.key==="Enter"&&!K.nativeEvent.isComposing&&(h.trim()||y)&&!W&&(K.preventDefault(),ie())},onChange:K=>P(K.target.value)}),F.jsx(Ya,{label:"주소",disabled:!!W,onText:P},JSON.stringify([v.province,v.city,v.town,W,h])),!b&&F.jsx("button",{type:"button",disabled:!h.trim()&&!y||!!W,onClick:()=>ie(),children:y?"지도":ce?"검색":"위치 설정"})]}),m.length>0&&F.jsx(wi,{api:s,bearing:_,openMap:y&&m[0]?.regional,points:m,onPick:$,onDirect:oe,editor:!0,onAlternate:K=>{const de=v.town&&(!/[읍면]$/.test(v.town)||v.village)?K.number:K.address;d(de),ie(de)}}),(v.province||m[0]?.regional||j?.regional)&&F.jsx(da,{}),m[0]?.source==="OpenStreetMap"&&eo(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:xo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:K=>{const de=K.target.files[0];de&&(R(),i(null),H("주소록 확인 중",async()=>{if(de.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const we=JSON.parse(await de.text());if(!Array.isArray(we)||!we.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(we),se("주소록 "+we.length+"건을 열었습니다.")}}))}})]}),j&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!j.regional&&F.jsx("button",{type:"button",disabled:!!W,onClick:re,children:"주변 지도 보기"}),xo.weather&&F.jsx("button",{type:"button",disabled:!!W,onClick:be,children:"현재 예보 조회"})]})]}),W&&F.jsx("div",{role:"status",children:W}),je&&F.jsx("div",{role:"status",className:"ns-notice",children:je}),S&&F.jsxs(F.Fragment,{children:[Ve&&We?F.jsx(gr,{addressPin:ms(j),data:A,offset:k,setOffset:K=>{ge(),le(null),C(K)},bearing:fe,dimensions:[Ve,We]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&F.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:Z,onChange:K=>he(K.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",ue!=null&&" · 도로 평행 "+Math.round(fe*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ue!=null&&F.jsx("button",{type:"button","aria-pressed":_==null,onClick:()=>q(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((K,de)=>F.jsx("button",{type:"button","aria-pressed":(ue==null?fe:_)===de*90,onClick:()=>q(de*90),children:K},K))]}),ke&&F.jsx("small",{className:"ns-street",children:ke}),S&&ue==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",fe,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:fe,onChange:K=>q(+K.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),me("계절",{now:"현재",...ur},D,K=>{B(K),le(null)}),me("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},N,T),F.jsx("b",{children:"날씨"}),me("날씨",Qn,Me?"":L,K=>{V(K),le(null)}),Me&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[Qn[Me.weather]," · ",Me.temperature," °C · 풍속 ",Me.wind," m/s"]}),F.jsxs("small",{children:[Me.time.replace("T"," ")," 한국 시각부터 ",Me.periodHours,"시간 예보 · 강수량 ",Me.precipitation,"mm"]}),eo(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Z&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),xe&&O?.data===A&&Z&&O.bearing===fe&&O.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",xe.buildings,"개",xe.illustrated?" · 대장 면적 기반 배치 추정 "+xe.illustrated+"개":""," · 겹친 윤곽 ",xe.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",xe.cutRoads,"곳",xe.cutBridges?" · 교량 "+xe.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{R(),x(En),i(null),d(""),T("now"),B("now"),V("clear"),c(J()?.light()),l()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!W,onClick:Ue,children:"3D에 적용"})]})]})]})}const ga=14,Lt=34,to=135,un=1.24,va=e=>e/2+(e<=6?2.1:4.6);function Lo(e,t,a,o,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Lt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let r=2;r<=Lt-2;r++){const f=r/Lt,l=a(e.en.map((n,c)=>n+(t.en[c]-n)*f),1.14);if(!l||e.top+(t.top-e.top)*f-2.48*f*(1-f)-l.y<5)return}const s=new Je(0,1,0);for(let r=0;r<e.studs.length;r++){const f=e.studs[r],l=t.studs[r];let n=new Je(f[0],e.top,f[2]);for(let c=1;c<=i;c++){const u=c/i,h=new Je(f[0]+(l[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(l[2]-f[2])*u),d=h.clone().sub(n),m=d.length(),p=new Ja().setFromUnitVectors(s,d.normalize()),v=h.clone().lerp(n,.5);o.push([v.x,v.y,v.z,.032,m,.032,0,2698545,!1,p]),n=h}}return!0}const Sn=(e,t)=>e[0]-t[0]||e[1]-t[1],It=e=>e[0]+","+e[1],vr=(e,t,a)=>{const o=t[0]-e[0],i=t[1]-e[1],s=a[0]-t[0],r=a[1]-t[1];return o*s+i*r>0&&Math.abs(o*r-i*s)<1e-7},xr=Math.tan(Math.PI/8);function _o(e,t,a){const o=t[0]-e[0],i=t[1]-e[1],s=a[0]-t[0],r=a[1]-t[1],f=o*s+i*r;return f>0&&Math.abs(o*r-i*s)<=f*xr}const br=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(a=>!!e[a]==!!t[a]);function Vo(e){return xa(e)}const yr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function wr(e,t){return!yr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(a=>e[a]===t[a])}function Mr(e){if(e.roads.length<2)return e;const t=new Map;if(xa(e.roads,t,e.full?.roads),!t.size)return e;function a(i){const s=new Set,r=[];for(const f of i){const l=t.get(f);l?s.has(l)||(s.add(l),r.push(l)):r.push(f)}return r}const o={...e,roads:a(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:a(e.full.roads)}),o}function xa(e,t,a){const o=[],i=new Map;for(const l of e){if(!l?.points?.length||!l.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const n=[];for(const u of l.points){const h=n.at(-1);(!h||Sn(h,u))&&n.push(u)}if(n.length<2)continue;const c={...l,points:n,sourceRoad:l};o.push(c);for(const u of[0,n.length-1]){const h=It(n[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:c,i:u})}}for(const{points:l}of o)for(let n=1;n<l.length-1;n++)i.delete(It(l[n]));if(a&&a.length>e.length){const l=new Set(e);for(const n of a)if(!l.has(n))for(const c of n.points)i.get(It(c))?.some(u=>u.row.bridge)&&i.delete(It(c))}const s=new Map;for(const l of i.values()){if(l.length!==2)continue;const[n,c]=l;if(n.row===c.row||!br(n.row,c.row)||t&&!wr(n.row,c.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];_o(u(n),n.row.points[n.i],u(c))&&s.set(It(n.row.points[n.i]),l)}const r=new Set,f=[];for(const l of o){if(r.has(l))continue;const n=s.has(It(l.points[0]));if(n&&s.has(It(l.points.at(-1)))||t&&!n&&!s.has(It(l.points.at(-1))))continue;const c=[];let u=l,h=n;const d=[];for(;u&&!r.has(u);){r.add(u),c.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const x of p){const y=d.at(-1),b=d.at(-2);y&&!Sn(y,x)||(b&&vr(b,y,x)&&Math.hypot(x[0]-b[0],x[1]-b[1])<2e3&&d.pop(),d.push(x))}const v=s.get(It(p.at(-1)))?.find(x=>x.row!==u);u=v?.row,h=!!v?.i}Sn(d[0],d.at(-1))>0&&d.reverse();const m={...l.sourceRoad,points:d};if(t){if(c.length>1)for(const p of c)t.set(p,m)}else f.push(m)}if(!t){for(const l of o)r.has(l)||f.push(l.sourceRoad);return f.sort((l,n)=>Sn(l.points[0],n.points[0])||Sn(l.points.at(-1),n.points.at(-1))||l.width-n.width)}}function kr(e){if(!e.some(i=>i[8]))return new Fo;const t=new Fo(1,1,1,4,1,4),a=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<a.count;i++){const s=a.getX(i),r=a.getZ(i),f=Math.max(Math.abs(s),Math.abs(r));if(!f)continue;const l=Math.hypot(s,r);a.setX(i,f*s/l),a.setZ(i,f*r/l),o.getY(i)||o.setXYZ(i,s/l,0,r/l)}return t.morphAttributes.position=[a],t.morphAttributes.normal=[o],t}function ba(e,t,{e:a,s:o}){const i=a.dx*t.dz-a.dz*t.dx,s=Math.min(t.half,a.r*.88)*Math.abs(i),r=e.get(a.line)||[];for(const f of[-1,1]){const l=o+f*a.r/i,n=Math.min(1.5,.38*a.r);l<-n||l>t.length+n||r.push({c:t,side:f,at:l,half:s})}r.length&&e.set(a.line,r)}function Sr(e,t,a,o){if(!t?.length)return[];const{a:i,b:s,normalA:r,normalB:f,side:l,width:n}=e,c=[(i[1]-s[1])/o,(s[0]-i[0])/o],u=(b,w=c)=>b.map((M,z)=>M-l*(n/2+.15)*w[z]),h=u(i,r),d=u(s,f),[m,p]=a(h),[v,x]=a(d),y=[];for(const b of t){if(b.side!==l)continue;const{c:w,at:M,half:z}=b,S=(v-m)*w.dz-(x-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(v-m,x-p)||Math.abs(S)<.01)continue;const g=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(v-m)*g)*w.dx+(p-w.z+(x-p)*g)*w.dz;if(Math.abs(k-M)>1.6)continue;const C=g*o,j=z*o/Math.abs(S);if(C+j+1.2<0||C-j-1.2>o)continue;const U=h.map((B,N)=>B+(d[N]-B)*g),A=(d[0]-h[0])/o,D=(d[1]-h[1])/o;y.push({lo:C-j,hi:C+j,point:U,tx:A,tz:D})}return y}function zr(e,t,a){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:a.some(({lo:o,hi:i,point:s,tx:r,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const l=Math.hypot(r,f);for(let n=1;n<e.points.length;n++){const[c,u]=e.points[n-1],h=e.points[n][0]-c,d=e.points[n][1]-u,m=h*f-d*r;if(!m||Math.abs(m)<.5*l*Math.hypot(h,d))continue;const p=((s[0]-c)*f-(s[1]-u)*r)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const v=((s[0]-c)*d-(s[1]-u)*h)/m;if(Math.abs(v)<=(i-o)/2)return!0}return!1})}function Cr(e,t){const a=[];for(const{lo:i,hi:s}of e)for(const r of[i-1.2,i,s,s+1.2])r>.001&&r<t-.001&&a.push(r);function o(i){let s=0;for(const{lo:r,hi:f}of e)s=Math.max(s,1-Math.max(r-i,i-f,0)/1.2);return s}return{rows:a,depth:o}}const De=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Ar=new Set(["school","university","kindergarten","college"]),jr=new Set(["civic","government","public","hospital","train_station"]),Ur=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),ya=new Set(["greenhouse","glasshouse"]),wa=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ma=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),ka=new Set(["retail","supermarket","commercial","office","hotel"]),No=new Set(["factory","industrial","manufacture"]),To=new Set(["warehouse","hangar","shed"]);function Pr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let a=0,o=e.length-1;a<e.length;o=a++)t=Math.max(t,Math.hypot(e[a][0]-e[o][0],e[a][1]-e[o][1]));return{area:Math.abs(Ht(e))/2,span:t}}function Sa(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const a=e.industrialZones||[];let o=0,i=0,s=0,r=0,f=e.shops?.length||0,l=0,n=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:m,span:p}=Pr(h?.points),v=Number(h?.height)||0,x=Number(h?.floors||h?.levels||h?.housingFloors)||0,y=a.length>0&&Array.isArray(h?.points)&&h.points.length>0&&a.some(b=>Ge(b,h.points[0],!0)===0);(v>=16||x>=5)&&l++,h?.industrial===!0||No.has(d)||To.has(d)||!h?.residential&&(y||!d&&x<=3&&(!v||v<=15)&&(p>=20&&m>=240||(x===1||!x&&v>0&&v<=9.5)&&p>=18&&m>=200))&&h?.industrial!==!1?(o++,i+=m,n+=m):ya.has(d)||wa.has(d)?(s++,n+=m):Ma.has(d)||h?.residential&&x>0&&x<=3?(r++,n+=m):ka.has(d)?(f++,n+=m):(h?.residential||d==="apartments")&&(n+=m)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return a.length>0&&o>=1||o>=3&&(o>=(r+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&l<=2?"industrial":(s>=1||u||t.length>=2&&t.length<30&&r>=1)&&l<=2&&f<4?"rural":t.length>=3||f>0||l>0?"urban":null}function Br(e,t,{kind:a,levels:o,hall:i,district:s,area:r=0,span:f=0,inIndustrialZone:l=!1}={}){const n=De,c=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(ya.has(c))return n.greenhouse;if(wa.has(c))return n.barn;if(Ur.has(c))return n.religious;if(Ar.has(c))return n.school;if(jr.has(c))return n.civic;if(e.industrial===!0)return To.has(c)?n.warehouse:No.has(c)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(c==="apartments")return n.apartment;if(Ma.has(c))return n.house;if(c==="office"||c==="hotel")return o<=4?n.shop:n.other;if(ka.has(c))return n.shop;if(c==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(To.has(c))return n.warehouse;if(No.has(c))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(l||s==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||r>=420)&&o===1?n.warehouse:n.factory:s==="rural"?o===1&&f>=17&&r>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:s==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&a!==5?n.shop:n.other}const za=new Set(["primary","secondary","tertiary"]),Ca=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Rr=new Set(["asphalt","paved"]),Ir=new Set(["driveway","parking_aisle","alley"]),Dr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),no=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),jn=e=>e!=null&&!["no","false","0"].includes(String(e));function Fr(e){return e.frontage===!1?!1:(za.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!jn(e.bridge)&&!jn(e.tunnel)&&!e.tracktype&&!jn(e.ramp)&&!jn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Ca.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Wo(e,t){const a=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(a)&&a>=.8&&a<=10?a:null}function yo(e,t){const a=t>0?e.sidewalkLeft:e.sidewalkRight;return a!=null?a==="yes":e.sidewalk==null?Wo(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Wo(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Er(e){const t=[],a=new Set;for(const o of e.slice(0,650)){if(!o||a.has(o))continue;a.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(no))continue;let s=0,r=0;for(const[n,c]of i)s+=n,r+=c;const f=Number(o.floors??o.levels??o.housingFloors)||0,l=Dr.has(o.building)||f>=3||Number(o.height)>=9;t.push([s/i.length,r/i.length,l])}return t}function Lr(e){const t=[];if(!Array.isArray(e))return t;for(const a of e.slice(0,300))no(a?.point)&&t.push(a.point);return t}function _r({a:e,dx:t,dy:a,length:o},i,s){let r=0,f=0;for(const[l,n,c]of i){const u=l-e[0],h=n-e[1],d=u*t+h*a;if(d>=-30&&d<=o+30&&Math.abs(t*h-a*u)<=60){if(++r>=3)return!0;c&&f++}}return!!(r>=2&&(f>=1||s.some(([l,n])=>{const c=l-e[0],u=n-e[1],h=c*t+u*a;return h>=-25&&h<=o+25&&Math.abs(t*u-a*c)<=48})))}function Vr({line:e,a:t,dx:a,dy:o,length:i},s,r){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Ir.has(e.service)||e.surface&&!Rr.has(e.surface)||s.length<6)return!1;let f=0,l=0,n=0;for(const[c,u,h]of s){const d=c-t[0],m=u-t[1],p=d*a+m*o,v=Math.abs(a*m-o*d);p>=-25&&p<=i+25&&v<=55&&(f++,h&&n++,p>=-18&&p<=i+18&&v<=36&&l++)}return!!(s.length>=10&&f>=6&&l>=3||f>=4&&l>=2&&(n>=2||r.some(([c,u])=>{const h=c-t[0],d=u-t[1],m=h*a+d*o;return m>=-25&&m<=i+25&&Math.abs(a*d-o*h)<=45})))}function Nr(e,t){const{line:a,a:o,dx:i,dy:s,length:r}=e;let f=0,l;for(const n of t){if(n.line===a||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*s)<.94)continue;const c=n.a[0]-o[0],u=n.a[1]-o[1],h=c*i+u*s,d=h+n.length*(n.dx*i+n.dy*s),m=Math.max(0,Math.min(h,d)),p=Math.min(r,Math.max(h,d));if(p<=m)continue;const v=p-m<Math.min(4,.6*r,.6*n.length);if(v&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const x=((m+p)*.5-h)/(d-h),y=i*u-s*c+x*n.length*(i*n.dy-s*n.dx),b=(a.width+n.line.width)*.5;if(Math.abs(y)<b*.55||Math.abs(y)>b+10)continue;const w=y>0?1:2;if(v){const M=l;if(l={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*s)<1-1e-8||M.span+p-m<r-1e-8)continue}f|=w}return f}function Tr(e,t,a){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),s=a*i;(o<.5?(Math.abs(a)+t.edge.width/2)*Math.abs(i):Math.abs(s))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*s,t.edge.a[1]+t.dy*s])}function Wr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],a=Er(t),o=Lr(e.shops),i=Sa(e)==="urban",s=[],r=[];let f=2048;const l=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!Fr(u)||!Array.isArray(u.points))continue;const h=yo(u,1),d=yo(u,-1),m=h!==null||d!==null;(h||d?l:n).push({line:u,explicit:m})}for(const{line:u,explicit:h}of l.concat(n).slice(0,130)){const d=jn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&s.length<768;m++,f--){const p=u.points[m-1],v=u.points[m];if(!no(p)||!no(v))continue;const x=v[0]-p[0],y=v[1]-p[1],b=Math.hypot(x,y);b>=.05&&s.push({line:u,explicit:h,oneway:d,index:m,a:p,b:v,dx:x/b,dy:y/b,length:b})}}s.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const c=new Map;for(const u of s){const{line:h,a:d,b:m,dx:p,dy:v,explicit:x}=u,y=h.lanes>=4&&h.width>=10&&(Ca.has(h.surface)||!h.surface&&i),b=za.has(h.roadClass)&&h.width>=5&&(y||_r(u,a,o)),w=i&&Vr(u,a,o);if(!x&&!b&&!w)continue;const M=Nr(u,s),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||yo(h,S)===!1)continue;const g=Wo(h,S)??z,k=S*(h.width*.5+g*.5+.15),C=([A,D])=>[A-v*k,D+p*k],j={a:C(d),b:C(m),width:g,owner:h,side:S},U=c.get(S);if(U?.line===h&&Tr(U,{...u,edge:j},k),c.set(S,{...u,edge:j}),r.push(j),r.length===384)return r}}return r}const Ms=e=>Number.isFinite(e)&&Math.abs(e)<=Mt+.01,Or=e=>Array.isArray(e)&&e.length===2&&Ms(e[0])&&Ms(e[1]),as=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Or),wo=e=>as(e,3)&&Math.abs(Ht(e))>2,Mo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],oo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Oo=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a];function Gr({latitude:e,longitude:t}={}){const a=[[0,-Mt],[0,Mt],[1,-Mt],[1,Mt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,s=2*Math.PI*6378137*Math.cos(o)/i,r=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;a.push([0,(Math.round(r)-r)*s],[1,(f-Math.round(f))*s])}return(o,i)=>a.some(([s,r])=>Math.abs(o[s]-r)<.05&&Math.abs(i[s]-r)<.05)}function Kn(e,t,a,o){const i=oo(t,a);if(i<2)return!1;const s=(a[0]-t[0])/i,r=(a[1]-t[1])/i,f=u=>(u[0]-t[0])*s+(u[1]-t[1])*r,l=u=>(u[0]-t[0])*r-(u[1]-t[1])*s,n=f(e.a),c=f(e.b);return Math.min(n,c)>=-1.5&&Math.max(n,c)<=i+1.5&&Math.abs(n-c)>=.96*oo(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=o}function Hr(e,t,a,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let s=4e5;for(const r of t){if(!["wall","fence"].includes(r.kind))continue;const f=Oo(r.a,r.b,.5);for(const l of a){const n=l.points;if(s-=n.length,s<0)return;if(l.holes?.length||!n.some((h,d)=>{const m=n[(d+1)%n.length];return!o(h,m)&&Kn(r,h,m,8)}))continue;const c=Ge(l,f,!0);if(c<.25||c>64)continue;i.every(h=>!as(h?.points,2)||(s-=h.points.length,s<0)?!1:Ge(h,f,!1)>(Math.sqrt(c)+(h.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function qr(e){const t=[],a=Gr(e?.origin||{}),o=new Set;let i=1600;function s(n,c,u,h=!1,d,m=!1,p=!1){const v=oo(n,c);if(v<.5||v>i||t.length>=160||a(n,c))return;const x=[n,c].map(y=>y.map(b=>Math.round(b*10)).join(",")).sort().join("/");o.has(x)||(o.add(x),i-=v,t.push({a:n.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const n of Mo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!as(n.points,2)))for(let c=1;c<n.points.length;c++){if(n.inferred){const u=n.points[c-1],h=n.points[c];if(a(u,h)||t.some(d=>Kn(d,u,h,1.6)||Kn({a:u,b:h},d.a,d.b,1.6)))continue}if(s(n.points[c-1],n.points[c],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=Mo(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!wo(n.points))return!1;const c=n.housingFloors??n.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Ht(n.points))>=240});if(!r.length)return t;if(!e.estates?.length)return Hr(e,t,r,a),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let l=5e5;for(const n of Mo(e.estates,20)){if(!wo(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:c,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(wo))continue;const h=u.reduce((m,p)=>m+p.length,c.length),d=m=>(l-=h,l>=0&&Ge(n,m,!0)===0);if(!r.some(m=>m.points.every(d))){if(l<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],v=c[(m+1)%c.length],x=oo(p,v);if(a(p,v))continue;for(const g of f)!g.residential&&Kn(g,p,v,1.5)&&(g.residential=!0);if(x<6||t.length>=160||i<.5)continue;const y=(v[0]-p[0])/x,b=(v[1]-p[1])/x,w=g=>(g[0]-p[0])*y+(g[1]-p[1])*b,M=g=>Math.abs((g[0]-p[0])*b-(g[1]-p[1])*y)<1.5;if(t.some(g=>M(g.a)&&M(g.b)&&Math.min(w(g.a),w(g.b))<x&&Math.max(w(g.a),w(g.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let g=0;g<z&&(s(Oo(p,v,g/z+S),Oo(p,v,(g+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));g++);}}return t}const Xr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),ks=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Ss=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Yr(e,t,a,o,i,s){const r=s*s;for(const f of e){const l=f.b[0]-f.a[0],n=f.b[1]-f.a[1],c=Math.hypot(l,n);if(c<.4||Math.abs((l*o+n*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*l+(a-f.a[1])*n)/(c*c))),h=f.a[0]+l*u-t,d=f.a[1]+n*u-a;if(h*h+d*d<=r)return!0}return!1}function $r(e,t,a,o,i){for(const s of e){if(s.owner!==t||s.side!==a)continue;const r=s.b[0]-s.a[0],f=s.b[1]-s.a[1],l=r*r+f*f;if(l<.01)continue;const n=((o-s.a[0])*r+(i-s.a[1])*f)/l;if(n>=-.05&&n<=1.05)return s.width||2}return 0}function Kr(e,t,a=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const s=[];let r=1400;for(const f of e.roads.slice(0,160)){if(s.length>=96||r<4)break;if(!f||f.bridge||f.tunnel||!Xr.has(f.roadClass)||ks.has(f.highway)||ks.has(f.subclass))continue;const l=Number(f.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=l*.5;for(let c=1;c<f.points.length&&s.length<96&&r>=4;c++){const u=f.points[c-1],h=f.points[c];if(!Ss(u)||!Ss(h))continue;const d=h[0]-u[0],m=h[1]-u[1],p=Math.hypot(d,m);if(p<3.5)continue;const v=d/p,x=m/p,y=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const w=-x*b,M=v*b,z=[];for(let S=0;S<y;S++){const g=S/y,k=(S+1)/y,C=(g+k)*.5,j=u[0]+d*C,U=u[1]+m*C;if(Math.max(Math.abs(j),Math.abs(U))>Mt-4)continue;const A=$r(a,f,b,j,U),D=i(j+w*n,U+M*n),B=i(j+w*(n+A+4.5),U+M*(n+A+4.5)),N=i(j+w*(n+A+9),U+M*(n+A+9));if(![D,B,N].every(Number.isFinite))continue;const T=N-D,L=B-D;let V=null,_=0,q=0;if(T>=2&&L>=.65?(V="retaining",_=n+(A>0?A+.42:.52),q=Math.min(4.2,Math.max(2,Math.round(T*10)/10))):T<=-2&&L<=-.65&&A===0&&(V="guardrail",_=n+.36,q=.83),!V)continue;const Z=j+w*_,he=U+M*_;if(Yr(o,Z,he,v,x,2.4))continue;const ue=z[z.length-1];ue&&ue.kind===V&&Math.abs(ue.offsetDist-_)<.35&&Math.abs(ue.t1-g)<1e-6?(ue.t1=k,ue.height=Math.max(ue.height,q)):z.push({t0:g,t1:k,kind:V,offsetDist:_,height:q})}for(const S of z){if(s.length>=96||r<4)break;const g=(S.t1-S.t0)*p;if(g<4)continue;const k=Math.min(g,r),C=S.t0+k/p,j=[u[0]+d*S.t0+w*S.offsetDist,u[1]+m*S.t0+M*S.offsetDist],U=[u[0]+d*C+w*S.offsetDist,u[1]+m*C+M*S.offsetDist];r-=k,s.push({a:j,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return s}function Aa(e,t,a,o,i=[0,0],s,r=null){const f=Wr(e),l=qr(e),n=[],c=r?Kr(e,r,f,l):[];if(!f.length&&!l.length&&!c.length)return n;const u=(g,k)=>g&&g[0]*g[0]+g[1]*g[1]>4/3?Math.hypot(...g)*(k/2+.15):0,h=f.reduce((g,k)=>Math.max(g,k.width*.5+.75,u(k.normalA,k.width),u(k.normalB,k.width)),2),d=new Map,m=g=>Math.floor(g/14),p=e.full||e;let v=42e3,x=12e5;function y(g,k,C=!1,j=!1,U=!1,A=!1){const D=g.points;if(!D?.length)return;let B=1/0,N=1/0,T=-1/0,L=-1/0;for(const[q,Z]of D)B=Math.min(B,q),T=Math.max(T,q),N=Math.min(N,Z),L=Math.max(L,Z);const V=k+h,_={row:g,r:k,closed:C,gate:j,building:U,road:A,cost:D.length+(g.holes||[]).reduce((q,Z)=>q+Z.length,0)};for(let q=m(B-V);q<=m(T+V);q++)for(let Z=m(N-V);Z<=m(L+V);Z++){if(--v<0)return;const he=q*100+Z;d.has(he)||d.set(he,[]),d.get(he).push(_)}}for(const g of p.roads||[])g.bridge||y(g,Math.min(20,g.width/2||2.5)+.33,!1,!1,!1,!0);for(const g of p.buildings||[])y(g,.32,!0,!1,!0);for(const g of e.extra||[])y(g,.32,!0,!1,!0);for(const g of p.land||[])["water","beach"].includes(g.kind)&&y(g,.3,!0);for(const g of e.gates||[])y({points:[g]},2.5,!1,!0);const b=new Set;for(const g of e.roads||[])!g.bridge&&Ge(g,i,!1)<(g.width/2)**2&&b.add(g);const w=(g,k,C,j,U,A=!1,D="walk",B=k)=>{const[N,T]=t(g);if(Math.max(Math.abs(g[0]),Math.abs(g[1]))+k>Mt||os(e,g)||!b.has(C)&&Math.abs(N)<a/2+k+1&&Math.abs(T)<o/2+k+1)return!1;const L=D==="guardrail"||D==="retaining";for(const{row:V,r:_,closed:q,gate:Z,building:he,road:ue,cost:fe}of d.get(m(g[0])*100+m(g[1]))||[]){if(V===C||Z&&D==="walk"||A&&he)continue;if((x-=fe)<0)return!1;const ke=Z?(V.points[0][0]-g[0])**2+(V.points[0][1]-g[1])**2:Ge(V,g,q),Me=L&&ue?Math.max(.5,_-.33+B+.08):_+k;if(ke<Me*Me&&!(U.length&&zr(V,j,U)))return!1}return!0},M=(g,k,C,j,U,A,D,B)=>{if(w(g,k,A,D,B))return C;if(!w(g,k,A,D,B,!0))return 0;const N=g[0]-j*(C*.5+.15),T=g[1]-U*(C*.5+.15),L=(d.get(m(g[0])*100+m(g[1]))||[]).filter(_=>_.building);for(const _ of L)if((x-=_.cost)<0||Ge(_.row,[N,T],!0)<.22*.22)return 0;const V=[C,1.5,1.15,.85].filter((_,q,Z)=>_<=C&&(q===0||Z[q-1]-_>.05));e:for(const _ of V){const q=(_+.15)*.5,Z=N+j*q,he=T+U*q;for(const ue of L){if((x-=ue.cost)<0)return 0;if(Ge(ue.row,[Z,he],!0)<(q+.12)**2)continue e}return _}return 0};let z=9e3;function S(g){const{a:k,b:C,owner:j,kind:U="walk",residential:A,side:D,normalA:B,normalB:N}=g,T=g.width??(U==="hedge"?.76:A?.5:.24),L=C[0]-k[0],V=C[1]-k[1],_=Math.hypot(L,V);if(!(_>.05))return;const q=Math.ceil(_/1.25),Z=ne=>[k[0]+L*ne/q,k[1]+V*ne/q],he=U==="walk"?-V/_*(D||1):0,ue=U==="walk"?L/_*(D||1):0,fe=U==="walk"&&j?Sr(g,s?.get(j),t,_):[],ke=Math.hypot(T/2,_/(2*q)),Me=u(B,T),le=u(N,T),je=Me&&!w(k,Me,j,0,fe,!1,U,T/2),se=le&&!w(C,le,j,_,fe,!1,U,T/2);let W=-1,E=T;for(let ne=0;ne<=q;ne++){if(--z<0||x<0||v<0||n.length>=420)return;const O=ne<q&&!(ne===0&&je)&&!(ne===q-1&&se)?U==="walk"?M(Z(ne+.5),ke,T,he,ue,j,(ne+.5)*_/q,fe):w(Z(ne+.5),ke,j,(ne+.5)*_/q,fe,!1,U,T/2)?T:0:0;if(O>0)W<0?(W=ne,E=O):O<E&&(E=O);else if(W>=0){if((ne-W)*_/q>=Math.min(_,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const ve={a:Z(W),b:Z(ne),kind:U,width:T,...g.height!=null?{height:g.height}:{},...g.agri?{agri:!0}:{},...g.stone?{stone:!0}:{},residential:A,side:D,dropA:W>0,dropB:ne<q,...U==="walk"&&E<T-1e-6?{backLimit:E-T*.5}:{},normalA:W===0?B:null,normalB:ne===q?N:null},xe=W*_/q;if(fe.length&&(ve.bands=fe.filter(Pe=>Pe.hi+1.2>xe&&Pe.lo-1.2<ne*_/q).map(Pe=>({lo:Pe.lo-xe,hi:Pe.hi-xe}))),U==="walk"&&(ve.normalA||ve.normalB)){const Pe=ae=>ae?(L*ae[0]+V*ae[1])/_:0,G=D*(Pe(ve.normalB)-Pe(ve.normalA)),te=(ne-W)*_/q,X=ve.backLimit??T/2;te+Math.min((-T/2-.15)*G,X*G)>.001?n.push(ve):G<0&&ve.dropA!==ve.dropB&&!ve.bands?.length&&(ve.backLimit=Math.min(X,(te-.02)/-G),n.push(ve))}else n.push(ve)}W=-1,E=T}}}for(const g of f)S(g);for(const{a:g,b:k,width:C}of n)y({points:[g,k]},C/2);for(const g of l)S(g);for(const g of c)S(g);return n}const ko=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function zs(e,t){const a=[],o=new Map;for(const s of e){const r=s.width/2;if(!(r>=1.25))continue;let f=0;for(let l=1;l<s.points.length;l++){const[n,c]=s.points[l-1],[u,h]=s.points[l],d=Math.hypot(u-n,h-c);d<.01||(a.push({line:s,x:n,z:c,u,v:h,start:f,length:d,r,dx:(u-n)/d,dz:(h-c)/d,left:Math.min(n,u)-r,right:Math.max(n,u)+r,low:Math.min(c,h)-r,high:Math.max(c,h)+r}),f+=d)}}function i(s,r,f,l,n){const c=s.r>=ko(s.line);if(!c&&!(t&&s.r>=1.5))return;const u=s.start+Math.max(0,Math.min(r,s.length)),h=(f.r+s.r*n+.55)/l,d=Math.min(18,h);let m=u-d,p=u+d;if(t&&s.r>=1.5){const x=t.get(s.line)||[];x.push([m,p]),t.set(s.line,x)}if(!c)return;const v=o.get(s.line)||[];if(h>18){let x=Math.max(-r,-h),y=Math.min(s.length-r,h);const b=s.dx*f.dx+s.dz*f.dz;if(Math.abs(b)>1e-8){const w=(s.x+r*s.dx-f.x)*f.dx+(s.z+r*s.dz-f.z)*f.dz,M=s.r*l+.55,z=(-M-w)/b,S=(f.length+M-w)/b,g=(-.55-w)*b,k=(f.length+.55-w)*b,C=(f.r+.55)*l;x=Math.max(x,Math.min(z,S),Math.min(g,k)-C),y=Math.min(y,Math.max(z,S),Math.max(g,k)+C)}y>x&&(m=Math.min(m,s.start+r+x),p=Math.max(p,s.start+r+y))}v.push([m,p]),o.set(s.line,v)}a.sort((s,r)=>s.left-r.left);for(let s=0;s<a.length;s++){const r=a[s];for(let f=s+1;f<a.length&&a[f].left<=r.right;f++){const l=a[f];if(r.line===l.line||r.high<l.low||r.low>l.high||r.r<ko(r.line)&&l.r<ko(l.line)&&!t||r.line.bridge===!0!=(l.line.bridge===!0))continue;const n=r.dx*l.dz-r.dz*l.dx,c=Math.abs(n);if(c<.14)continue;const u=l.x-r.x,h=l.z-r.z,d=(u*l.dz-h*l.dx)/n,m=(u*r.dz-h*r.dx)/n,p=l.r+(r.line.roadClass&&l.line.roadClass?1.2:0),v=r.r+(r.line.roadClass&&l.line.roadClass?1.2:0);if(d<-p||d>r.length+p||m<-v||m>l.length+v)continue;const x=Math.abs(r.dx*l.dx+r.dz*l.dz);i(r,d,l,c,x),i(l,m,r,c,x)}}for(const s of o.values())s.sort((r,f)=>r[0]-f[0]);return o}const Go=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Zr=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Jr(e,t){if(!Array.isArray(e)||e.length<2)return e;const a=[];for(const s of e){const r=(s?.width||0)/2;if(!(!s||s.bridge===!0||Go.has(s.roadClass)||!(r>=1.25)||!Array.isArray(s.points)||s.points.length<2))for(let f=1;f<s.points.length;f++){const[l,n]=s.points[f-1],[c,u]=s.points[f],h=Math.hypot(c-l,u-n);h<.05||a.push({line:s,x:l,y:n,dx:(c-l)/h,dy:(u-n)/h,len:h,r})}}if(!a.length)return e;let o=!1;const i=e.map(s=>{const r=s?.points,f=(s?.width||0)/2;if(!s?.roadClass||s.bridge===!0||Go.has(s.roadClass)||!(f>=1.25)||!Array.isArray(r)||r.length<2)return s;let l=null;for(const c of[0,r.length-1]){const u=r[c],h=r[c===0?1:c-1],d=u[0]-h[0],m=u[1]-h[1],p=Math.hypot(d,m);if(p<.05)continue;const v=d/p,x=m/p;let y=!1,b=null,w=1/0;for(const M of a){if(M.line===s)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,g=M.y+M.dy*z,k=Math.hypot(S-u[0],g-u[1]);if(k<=.05){y=!0;break}if(k>M.r+1.8)continue;const C=v*M.dy-x*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],A=M.y-u[1],D=(U*M.dy-A*M.dx)/C,B=(U*x-A*v)/C,N=M.r+Math.max(2.4,f*.8);if(D<=0||D>N||B<-.8||B>M.len+.8)continue;const T=Math.max(0,Math.min(M.len,B)),L=D+Math.abs(B-T);L<w&&(w=L,b=[M.x+M.dx*T,M.y+M.dy*T])}!y&&b&&(l??=r.map(M=>[M[0],M[1]]),l[c]=b)}if(!l)return s;o=!0;const n={...s,points:l};return t?.set(s,n),n});return o?i:e}function Qr(e,t){if(!Array.isArray(e)||e.length<2)return[];const a=[];for(const f of e){const l=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Go.has(f.roadClass)||Zr.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(l>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const n=f.points.map(t);for(let c=1;c<n.length;c++){const[u,h]=n[c-1],[d,m]=n[c],p=Math.hypot(d-u,m-h);p>=1.2&&a.push({line:f,x:u,z:h,u:d,v:m,len:p,r:l,dx:(d-u)/p,dz:(m-h)/p})}}if(a.length<2)return[];const o=new Map,i=72;let s=null;for(let f=0;f<a.length;f++){const l=a[f];for(let n=f+1;n<a.length;n++){const c=a[n];if(l.line===c.line)continue;const u=l.dx*c.dz-l.dz*c.dx;if(Math.abs(u)<.32)continue;const d=c.x-l.x,m=c.z-l.z,p=(d*c.dz-m*c.dx)/u,v=(d*l.dz-m*l.dx)/u;if(p<-c.r*.6||p>l.len+c.r*.6||v<-l.r*.6||v>c.len+l.r*.6)continue;const x=l.x+l.dx*Math.max(0,Math.min(l.len,p)),y=l.z+l.dz*Math.max(0,Math.min(l.len,p)),b=x*x+y*y;if(s&&b>s.distance)continue;const w=Math.round(x*2)+":"+Math.round(y*2);let M=o.get(w);const z=[];if(p>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:p}),l.len-p>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-p}),v>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:v}),c.len-v>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-v}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,g)=>S.ang-g.ang);for(let S=0;S<z.length;S++){const g=z[S],k=z[(S+1)%z.length];if(g.line===k.line)continue;let C=k.ang-g.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const j=Math.round(g.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(j))continue;const U=Math.sin(C),A=Math.cos(C),D=(k.r+g.r*A)/U,B=(g.r+k.r*A)/U,N=Math.min(4.6,Math.max(1.8,Math.min(g.r,k.r)*.9)),T=N/Math.tan(C/2);if(D+T>g.avail+1.2||B+T>k.avail+1.2)continue;if(!M&&(M={centre:w,distance:b,corners:new Map},o.set(w,M),o.size>i&&(o.delete(s.centre),s=null),o.size===i))for(const O of o.values())(!s||O.distance>s.distance)&&(s=O);const L=[-g.dz,g.dx],V=x+g.dx*D+L[0]*g.r,_=y+g.dz*D+L[1]*g.r,q=V+g.dx*T,Z=_+g.dz*T,he=V+k.dx*T,ue=_+k.dz*T,fe=q+L[0]*N,ke=Z+L[1]*N,Me=Math.atan2(Z-ke,q-fe);let le=Math.atan2(ue-ke,he-fe)-Me;for(;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;const je=4,se=[];for(let O=0;O<=je;O++){const ve=Me+le*O/je;se.push([fe+Math.cos(ve)*N,ke+Math.sin(ve)*N])}const W=V+(x-V)*.12,E=_+(y-_)*.12,ne=g.r<=k.r?g.line:k.line,Se=[];for(let O=0;O<je;O++)Se.push([[W,.1192,E],[se[O][0],.1192,se[O][1]],[se[O+1][0],.1192,se[O+1][1]]]);M.corners.set(j,{line:ne,tris:Se})}}}}const r=[];for(const f of[...o.values()].sort((l,n)=>l.distance-n.distance))if(r.length+f.corners.size<=i&&r.push(...f.corners.values()),r.length===i)break;return r}function ja(e,t,a){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[s,r]of e){if(s>=t+a)break;const f=Math.max(0,(s-t)/a),l=Math.min(1,(r-t)/a);l<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=l:o.push([Math.max(i,f),l,0]),i=l)}return i<1&&o.push([i,1,1]),o}function Ua(e,t){const a=[];for(let o=1;o<e.length-1;o++){const[i,s]=e[o],r=e[o-1],f=e[o+1],l=i-r[0],n=s-r[1],c=f[0]-i,u=f[1]-s,h=Math.hypot(l,n),d=Math.hypot(c,u);if(Math.min(h,d)<.01)continue;const m=1+(l*c+n*u)/(h*d);m<.5||t*Math.abs(l*u-n*c)/(h*d*m)>.45*Math.min(h,d)||(a[o]=[(n/h+u/d)/m,-(l/h+c/d)/m])}return a}const el=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Pa(e,t,a){const o=e.points;if(e.bridge||!el.has(e.roadClass)||o.length<3||a.left<4)return e;const i=e.width,s=i/2;if(!(i>=3&&i<=40))return e;const r=[o[0]];let f=0;for(let l=1;l<o.length-1;l++){const n=o[l],[c,u]=n,h=c-o[l-1][0],d=u-o[l-1][1],m=o[l+1][0]-c,p=o[l+1][1]-u,v=Math.hypot(h,d),x=Math.hypot(m,p);f+=v;const y=Math.atan2(h*p-d*m,h*m+d*p),b=Math.abs(y);if(b<.045||b>1.96||Math.min(v,x)<.85){r.push(n);continue}const w=Math.tan(b/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(v,x)/w,Math.min(3.4,i*.29)/(1-Math.cos(b/2))),z=M*w,S=Math.max(3,Math.ceil(b/.063));if(M<s+3.2||S>a.left||t?.some(([A,D])=>A<f+z&&D>f-z)){r.push(n);continue}const g=h/v,k=d/v,C=Math.sign(y),j=c-g*z,U=u-k*z;r.push([j,U]);for(let A=1;A<S;A++){const D=b*A/S,B=M*Math.sin(D),N=C*M*(1-Math.cos(D));r.push([j+g*B-k*N,U+k*B+g*N])}r.push([c+z*m/x,u+z*p/x]),a.left-=S}return r.push(o.at(-1)),r.length===o.length?e:{...e,points:r}}function Ho(e){const t=Mr(e),a=new Map,o=Jr(t.roads,a),i=o===t.roads?t:{...t,roads:o},s=new Map,r=zs(i.roads,s),f={left:640},l=i.roads.map((c,u)=>{const h=Pa(c,s.get(c),f);return h!==c&&a.set(t.roads[u],h),h});if(!a.size)return{visual:t,junctions:r};const n={...t,roads:l};return t.full&&(n.full={...t.full,roads:t.full.roads.map(c=>a.get(c)||c)}),{visual:n,junctions:zs(l)}}const Wt=1024,ft=Wt/2;let tl,nl;function Cs(e=!1){const t=new Uint8Array(Wt*Wt*4);let a=3417;const o=()=>(a=a*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(c,u,h,d,m,p){const v=Math.cos(m),x=Math.sin(m),y=Math.ceil(Math.abs(v*h)+Math.abs(x*d)),b=Math.ceil(Math.abs(x*h)+Math.abs(v*d)),w=1/(h*h),M=1/(d*d);for(let z=Math.max(4,Math.floor(u)-b);z<=Math.min(ft-5,u+b);z++){const S=z-u;for(let g=Math.max(4,Math.floor(c)-y);g<=Math.min(ft-5,c+y);g++){const k=g-c,C=v*k+x*S,j=v*S-x*k;if(C*C*w+j*j*M>1||e&&p&&!s&&Math.abs(j)>d*(1-C*C*w))continue;const U=(r+z*Wt+g)*4;p&&z>(s?54:88)?(t[U]=Math.min(225,e?p*(j>0?1.18:.71):Math.max(t[U],p*(j>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},l=function(c,u,h,d,m,p){const v=Math.cos(h)*d,x=Math.sin(h)*d;if(f(c+v*.5,u+x*.5,d*.56,m,h,0),c+=v,u+=x,p>0){const y=(o()-.5)*.52+(Math.PI/2-h)*.28;for(let b=-1;b<=1;b++){const w=h+y+b*(.48+o()*.6),M=b===0?.75+o()*.12:.55+o()*.24;l(c-b*b*v*.19,u-b*b*x*.19,w,d*M,m*.7,p-1)}}if(p<=2){const y=76+o()*66+.035*u;for(let b=0;b<(p?9:19);b++){const w=o()*6.283,M=Math.sqrt(o())*(p?16:27),z=3.2+o()*4.8;f(c+Math.cos(w)*M,u+Math.sin(w)*M,z,z*(.34+.28*o()),w+o()*.8,y*(.58+o()*.58))}}},n=function(c,u,h,d,m,p){const v=Math.cos(h)*d,x=Math.sin(h)*d;f(c+v*.5,u+x*.5,d*.55,m,h,0);const y=c+v,b=u+x;if(p>0){const w=p>=3?3:2;for(let M=0;M<w;M++){const z=(M+.35)/w,S=c+v*z,g=u+x*z;for(const k of[-1,1]){const C=h+k*(.72+.28*o())+(o()-.5)*.18;n(S,g,C,d*(.54-.12*z)*(1+.18*o()),m*.66,p-1)}}n(y,b,h+(o()-.5)*.16,d*(.64+.1*o()),m*.72,p-1)}if(p<=2){const w=68+o()*58+.032*b,M=p?14:26;for(let z=0;z<M;z++){const S=h+(o()-.5)*2.35,g=Math.sqrt(o())*(p?14:23),k=5.5+o()*6.5;f(y+Math.cos(S)*g,b+Math.sin(S)*g,k,k*(.14+.09*o()),S,w*(.54+o()*.54))}}};const s=i>=2,r=ft*((i&1)+(i>>1)*Wt);if(e){let c=function(u,h,d,m,p){const v=Math.cos(d)*m,x=Math.sin(d)*m;if(f(u+v*.5,h+x*.5,m*.53,.9+p*1.1,d,0),p)for(let y=-1;y<=1;y++){const b=y===0?1:.54+.36*o(),w=y*(.48+.74*o())+.32*(o()-.5)+.22*(1.57-d);c(u+v*b,h+x*b,d+w,m*(y===0?.78:.63+.15*o()),p-1)}else{const y=85+o()*100,b=s?32:11;for(let w=0;w<b;w++){const M=w/b,z=d+(w%2?1:-1)*(.45+.86*o()),S=s?13+17*o():10+11*o(),g=u+v*M+Math.cos(z)*S*.84,k=h+x*M+Math.sin(z)*S*.84;f(g,k,S,S*(s?.14:.38+.19*o()),z,y*(.65+.58*o()))}}};c(256,5,Math.PI*.5,125,4);for(const u of[-1,1])c(256,80,1.57+u*.85,108,3)}else if(s){n(256,10,1.57+(o()-.5)*.08,132,6.5,4);for(const c of[-1,1])n(256,52,1.57+c*(.78+.22*o()),92+o()*16,4.2,3)}else{l(256,6,1.57+(o()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*o()),85+o()*15,4,4)}if(!e){const c=new Float32Array(ft*ft);for(const u of[51,22,9,4]){const h=Math.ceil(ft/u)+1,d=Float32Array.from({length:h*h},()=>o()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<ft;p++){const v=p/u,x=v%1;for(let y=0;y<ft;y++){const b=y/u,w=b%1,M=Math.floor(b)+Math.floor(v)*h;c[p*ft+y]+=m*((1-x)*((1-w)*d[M]+w*d[M+1])+x*((1-w)*d[M+h]+w*d[M+h+1]))}}}for(let u=0;u<ft;u++)for(let h=0;h<ft;h++){const d=(r+u*Wt+h)*4;if(!t[d+2])continue;const m=c[u*ft+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+m*1.75)),m<-51&&(t[d+2]=0)}}}return t}function Ba(e=!1){const t=e?nl??=Cs(!0):tl??=Cs(),a=new gn(t,Wt,Wt);return a.generateMipmaps=!0,a.minFilter=tn,a.magFilter=Vt,a.needsUpdate=!0,a}const ol=new Re(7231815),sl=new Re(7886916),al=[4877107,5798203,4152878,5337399].map(e=>new Re(e)),il=[3694395,4549955,3167542].map(e=>new Re(e)),So=2*Math.PI,qo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function rl(e,t,a,o,i,s,r,f=0,l=null){const{pos:n,rgb:c,norm:u,uv:h,index:d}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const v=l===!0||p()<(r?.46:.24)&&l!==!1,x=v?il:al,y=x[Math.floor(p()*x.length)],b=v?sl:ol,w=o*(v?3.35+.75*p():2.78+.82*p()),M=s+So*p();e.shadows.push({x:t,z:a,r:o,h:w,evergreen:v});function z(C,j,U,A,D,B,N,T,L,V,_){return n.push(t+C,f+j,a+U),u.push(A,D,B),c.push(N.r*T,N.g*T,N.b*T),h.push(L,V,_),n.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const g=n.length/3,k=v?w*.82:w*.68;for(let C=0;C<6;C++){const j=M+C*So/6,U=Math.cos(j),A=Math.sin(j);z(.072*o*U,0,.072*o*A,U,0,A,b,.52,C,0,-1),z((v?.018:.022)*o*U,k,(v?.018:.022)*o*A,U,0,A,b,.82,C,k,-1);const D=g+C*2,B=g+(C+1)%6*2;d.push(D,D+1,B,D+1,B+1,B)}for(let C=0;C<10;C++){const j=M+2.39996*C,U=Math.cos(j),A=Math.sin(j),D=C/9,B=v?w*(.18+.54*D):w*(.245+.21*D),N=v?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),T=o*Math.sqrt(Math.max(.04,1-N*N))*(v?.62*(1-.42*D):.92),L=v?Math.min(w*1.02,B+w*(.28-.08*D)+.06*w*(p()-.5)):w*(.7+.31*D+.19*(p()-.5)),V=o*N;if(C<5){const Z=n.length/3;for(let he=0;he<3;he++){const ue=j+So*he/3,fe=Math.cos(ue),ke=Math.sin(ue);z(o*.042*fe,B,o*.042*ke,fe,0,ke,b,.66,he,B,-1)}z(U*V*.72,B+(L-B)*.72,A*V*.72,U,0,A,b,.72,1,L,-1),d.push(Z,Z+1,Z+3,Z+1,Z+2,Z+3,Z+2,Z,Z+3)}const _=(v?2:0)+Math.floor(p()*2),q=(r?.78:.86)*(.72+.28*p());S(n.length/3);for(const[Z,he]of[[-1,0],[1,0],[1,1],[-1,1]]){const ue=v&&he>0?.52:1,fe=U*V*he-A*T*Z*ue,ke=A*V*he+U*T*Z*ue,Me=(_%2+.5+.496*Z)*.5,le=(Math.floor(_/2)+.004+.992*he)*.5,je=Math.min(.92,q*(.34+.48*he+.12*D));z(fe,B+(L-B)*he,ke,U*.82-A*Z,-.12+.78*he,A*.82+U*Z,y,je,Me,le,v?1:0)}}}const zo=new Map;function ll(e,t){let a=zo.get(t);a||(a={texture:Ba(t),users:0},zo.set(t,a)),a.users++;function o(){e.removeEventListener("dispose",o),--a.users===0&&(zo.delete(t),a.texture.dispose())}return e.addEventListener("dispose",o),a.texture}function Xo(e,t,a,o,i=null){if(!a.pos.length)return;const s=new kt;for(const[n,c]of Object.entries({position:a.pos,normal:a.norm,color:a.rgb,spray:a.uv}))s.setAttribute(n,new Ye(c,3));s.setIndex(a.index);const r=new Qt({side:nn,vertexColors:!0}),f=ll(r,!!i);r.customProgramCacheKey=()=>"map-tree-sprays-v4-"+i,r.onBeforeCompile=n=>{n.uniforms.seasonTint={value:o},n.uniforms.sprays={value:f},n.uniforms.leafSeason=e.userData.leafSeason,n.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),i&&(n.vertexShader=`attribute float treePhase; varying float variety;
`+n.vertexShader.replace("#include <begin_vertex>",`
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
      `)),n.fragmentShader=`
      ${i?"varying float variety;":"const float variety=0.;"}
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      #endif`)};const l=new dt(s,r);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...a.shadows),e.add(l)}function cl(e,t=!1){const a=qo();let o=e?20117:8581;const i=()=>(o=o*16807%2147483647)/2147483647,s=new Re(e?8410428:7496020),r=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(v=>new Re(v)),f=Math.PI*2,l=e?3.08:2.68;function n([v,x,y],b,w,M,z,S,g,k,C){const j=1/Math.max(1,Math.hypot(v,y));return a.pos.push(v*j,Math.min(l,x),y*j),a.norm.push(b,w,M),a.rgb.push(z.r*S,z.g*S,z.b*S),a.uv.push(g,k,C),a.pos.length/3-1}function c([v,x,y],b,w,M){return[v+Math.cos(b)*w,x+M,y+Math.sin(b)*w]}function u(v,x,y,b,w=4){const M=Math.atan2(x[2]-v[2],x[0]-v[0]),z=Math.atan2(Math.hypot(x[2]-v[2],x[0]-v[0]),x[1]-v[1]),S=a.pos.length/3;for(let g=0;g<w;g++){const k=f*g/w,C=Math.cos(k),j=Math.sin(k),U=C*Math.cos(z)*Math.cos(M)-j*Math.sin(M),A=C*Math.cos(z)*Math.sin(M)+j*Math.cos(M),D=-C*Math.sin(z);for(const T of[v,x]){const L=T===v?y:b;n([T[0]+L*U,T[1]+L*D,T[2]+L*A],U,D,A,s,.68+T[1]*.12,g,T[1],-1)}const B=S+2*g,N=S+2*((g+1)%w);a.index.push(B,B+1,N,B+1,N+1,N)}}function h(v,x,y,b,w){const M=(e?2:0)+(i()<.5?0:1),z=r[Math.floor(i()*3)],S=l-v[1],g=c(v,x,y,Math.min(b,S*(.72+.27*i()))),k=(i()-.5)*Math.min(w*.48,Math.max(0,l-g[1])),C=a.pos.length/3;for(const[j,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const A=c(U?g:v,x+Math.PI/2,w*j,k*j),D=Math.cos(x)-Math.sin(x)*j*.74,B=Math.sin(x)+Math.cos(x)*j*.74,N=(.57+.69*A[1]/l)*(.67+.52*U);n(A,D,.23+.73*U,B,z,N,(M%2+.5+.494*j)*.5,(Math.floor(M/2)+.006+.988*U)*.5,e?1:0)}a.index.push(C,C+1,C+2,C,C+2,C+3)}const d=v=>[.038*Math.sin(v*6),v*l,.047*Math.sin(v*4)],m=e?t?18:29:t?12:16;let p=d(0);for(let v=0;v<m;v++){const x=v/(m-1),y=e?.22+.67*x:.235+.37*x,b=d(y),w=v*2.39996+.45*i(),M=U=>.065*Math.pow(1-U,.84)+.005;u(p,b,M(p[1]/l),M(y),v?5:9),p=b;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*x,g=c(b,w,.49*z,S*.37),k=c(g,w+.6*(i()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);u(b,g,C,C*.68),u(g,k,C*.72,C*.28,3);const j=t||e?2:3;for(let U=0;U<j;U++){const A=w+(U%2?-1:1)*(.52+.6*i())*(U===2?.1:1),D=U===j-1?k:g,B=c(D,A,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(D,B,C*.42,.004,3);const N=.19+.24*i();h(B,A,N,e?.31+.24*i():.43+.32*i(),e?.32-.14*x:.38),(!e||!t)&&h(B,A+1.2,N*.52,e?.43:.57,e?.22:.31)}}for(let v=0;v<5;v++)h(p,v*f/5,.18,l-p[1],e?.15:.32);return a}const fl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},ul=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(a=>[a,e]))),hl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),dl=new Set(["motorway","trunk","primary","secondary","tertiary"]),pl=new Set(["driveway","parking_aisle","alley"]);function Ra(e={}){const t=e.roadClass,a=t==="track",o=hl.has(t),i=a&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[s,r]=fl[ul.get(e.surface)||(i?"loose":"plain")],f=s>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=dl.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||pl.has(e.service),m=s===1&&!(l>=2||(n||e.estimated===!1)&&h>=5.5)||s===2&&l<2,p=!!e.tracktype&&!n&&l<2,v=t==="service"&&l<2;let x=0;!f&&!o&&!a&&!d&&!m&&!p&&!v&&l!==1&&(l>=2?x=!n&&!u&&h>0&&h<4.5?0:l:(e.lanes==null||e.lanes===0)&&(h>=5.5||n&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const y=x?u?2:1:0;return{surface:s,base:r,natural:f,track:a,walk:o,lanes:x,flow:y,centerline:x>=2&&y===1,edgeLine:x>=2&&(h>=5||n)}}function ml(e){const{surface:t,base:a,natural:o,track:i,walk:s,lanes:r,flow:f}=Ra(e),l=new Re(a);t===0&&!e.surface&&(i||s)&&l.setHex(i?9012346:9737101);const n=o||s||i?.12:.45,c=n<.45?l.clone().multiplyScalar(.69):new Re(8948104);return{paving:l,curb:c,margin:n,info:[t,r,f,s?2:i?1:0]}}function gl(){const e=[];return{startRoad(t,a){const o=ml(t);return e.push({first:a,info:o.info}),o},bindRoads(t){const a=t.attributes.position.count,o=new Uint8Array(a*4);for(let i=0;i<e.length;i++){const{first:s,info:r}=e[i],f=e[i+1]?.first??a;for(let l=s;l<f;l++)o.set(r,l*4)}t.setAttribute("roadInfo",new oa(o,4)),e.length=0}}}const vl=`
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
`,xl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],bl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function yl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const a=xl.filter(n=>n[1].test(t));if(a.length!==1)return;const[o,,i,s,r,f,l]=a[0];return{id:o,shell:i,accent:s,roof:r,stripe:f,signHeight:l,rise:1,...bl.get(t)}}function so(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function wl(e,t,a){const o=new Map;for(let i=0,s=e.length-1;i<e.length;s=i++){const[r,f]=e[s],l=e[i][0]-r,n=e[i][1]-f,c=Math.hypot(l,n),u=so(c);if(u<6||u>=16||Math.abs(l*t+n*a)>=c*.4)continue;const h=Math.sign(l*a-n*t),d=h*((r+l*.5)*t+(f+n*.5)*a)+c*.35;(!o.has(h)||o.get(h).score<d)&&o.set(h,{score:d,i})}return new Set([...o.values()].map(i=>i.i))}const Ml=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],kl=[8424592,9606806,7572872,8750981,9605258],ht=e=>e-Math.floor(e),As=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],js=[11779783,14209472,5600922,10661817,6587043],Sl=[4023178,5858672,8359062,4287326],zl=[9656905,8281418,10252884],Cl=[14275267,13353131,13816524],Al=[4936024,8277308,4152954,7107191],jl=[12696496,11183257,7764865,9335139,11906721],Ul=[7830913,8685704,7173241],Pl=[13813942,13221545,10841435],Bl=[6187891,7886410],Rl=[9195843,8214346,12170151],Il=[4935767,7030846],Dl=[13025975,11647681,10331821],Fl=[4023174,4287317,8014911];function El(e,t,a,o,i=!1){if(i)return{shell:a,roof:o};const s=f=>f[Math.min(f.length-1,Math.floor(ht(t*17.31)*f.length))],r=f=>f[Math.min(f.length-1,Math.floor(ht(t*11.73)*f.length))];if(e===De.factory||e===De.warehouse){const f=e===De.warehouse?Math.floor(ht(t*13.7)*4):Math.floor(ht(t*17.31)*js.length);return{shell:js[f],roof:r(Sl)}}if(e===De.house){const f=ht(t*3.7)<.52;return{shell:s(f?zl:Cl),roof:r(Al)}}return e===De.shop?{shell:s(jl),roof:r(Ul)}:e===De.school?{shell:s(Pl),roof:r(Bl)}:e===De.religious?{shell:s(Rl),roof:r(Il)}:e===De.greenhouse?{shell:13293272,roof:12372686}:e===De.barn?{shell:s(Dl),roof:r(Fl)}:e===De.civic?{shell:s([12894391,11843772,12365730]),roof:r([7239808,8159877])}:{shell:a,roof:o}}const Yo=1e-9,Ia=e=>e>=17-Yo;function Ll(e,t,a,o,i,s){if(a<3||t?.industrial===!1||a>=10&&!t?.industrial||!Ia(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,f=-1/0,l=1/0,n=-1/0;for(const[h,d]of e){const m=h*i+d*s,p=d*i-h*s;r=Math.min(r,m),f=Math.max(f,m),l=Math.min(l,p),n=Math.max(n,p)}const c=f-r,u=n-l;return u>=8-Yo&&o>=c*.85-Yo&&Math.abs(Ht(e))>=1.8*c*u?o:0}function _l(e,t,a){let o=1/0,i=1/0,s=0,r=1,f=0;for(let v=0,x=e.length-1;v<e.length;x=v++){const[y,b]=e[v],w=y-e[x][0],M=b-e[x][1];o=Math.min(o,y),i=Math.min(i,b);const z=Math.hypot(w,M);if(!z||z<s)continue;const S=w<0||w===0&&M<0?-1:1,g=w*S/z,k=M*S/z;(z>s||g>r||g===r&&k>f)&&(s=z,r=g||0,f=k||0)}const l=ht(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=ht(l*23.37),c=Ll(e,a,t,s,r,f),u=a?.residential?5:c?4:a?.floors?1:t<10&&Ia(s)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,h=Math.floor(ht(l*13.51)*5),d=u===4||a?.industrial===!0?[6585223,9017241,8161685][h%3]:kl[Math.floor(ht(l*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*ht(l*41)),p=a?.levels||a?.floors||a?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(a?.sign&&a.residential&&t>=18){let v=0;for(const M of a.sign)v=Math.imul(v,31)+M.charCodeAt(0)>>>0;const x=yl(a.sign);if(x)return{kind:u,seed:ht(v*.61803398875),pitch:3.8,levels:p,ux:r,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[y,b,w]=As[v%As.length];return{kind:u,seed:ht(v*.61803398875),pitch:3.8,levels:p,roof:w,shell:y,accent:b,ux:r,uy:f}}return a?.levels?{kind:u,seed:l,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:r,uy:f}:{kind:u,seed:l,pitch:m,levels:p,roof:d,shell:Ml[u-1][h],ux:r,uy:f,hall:c}}const Vl=`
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
    bool greenhouse=useId==10.,barn=useId==11.;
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
    if(!frontage&&!home&&!school&&!civic&&!greenhouse&&!barn&&mod(cell.x,2.)>.5){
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
`,Nl=`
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
`;function Tl(){const e={value:0},t={value:0},a={value:0},o={value:0},i=f=>{const l=new ts({vertexColors:!0,side:nn,roughness:f?.98:.8});return l.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",l.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:a});const c=`varying vec3 sitePos; varying vec4 siteUV;
`+(f?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);n.vertexShader=c+(f?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${f?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),n.fragmentShader=c+`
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
      `+n.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 groundUV=sitePos.xz;
        float pores=hashSite(floor(groundUV*29.));
        float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
        `+(f?vl:Vl)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Nl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},s=i(!0),r=i(!1);return{road:s,wall:r,...gl(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),a.value=+(f.weather==="snow")},dispose(){s.dispose(),r.dispose()}}}function Wl(e,t,a,o,i,s){if(!e||!(s>0)||!o&&!i)return 1;const r=e(t,a),f=s*.66;if(!Number.isFinite(r))return 1;let l=0,n=f;for(const c of[.5,1,1.5,2.25]){const u=e(t+o*f*c,a+i*f*c);if(!Number.isFinite(u))return 1;const h=f*(1-c)-(u-r);if(h<=0)return l+(c-l)*n/(n-h);l=c,n=h}return l}function Da(e,t=[],a){if(!globalThis.document)return null;const o=globalThis.window?.__neoMemTier?512:1024,i=320,s=document.createElement("canvas");s.width=s.height=o;const r=s.getContext("2d");if(!r)return null;const f=new ro(s),l=new es({map:f,transparent:!0,depthWrite:!1,color:924456}),n=new dt(new pn(i,i),l);n.position.y=.145,n.rotation.x=-Math.PI/2,n.renderOrder=4,n.userData.siteBackdrop=!0,n.userData.__noGtao=!0;let c="",u;function h(d,m,p,v){u=[d,m,p,v];const[x,y,b]=p?.dir||[.42,.76,-.35],w=-x/Math.max(y,.26),M=-b/Math.max(y,.26),z=[w.toFixed(2),M.toFixed(2),m,d,v].join("/");if(z!==c){c=z,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,o,o),r.setTransform(o/i,0,0,o/i,o/2,o/2),r.fillStyle="white",r.globalAlpha=m?.06:d==="clear"?.35:.14,r.beginPath();for(const{pts:S,H:g,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*g,j=M*g;for(let U=0,A=S.length-1;U<S.length;A=U++){const[D,B]=S[A],[N,T]=S[U];(N-D)*j-(T-B)*C<=0||(r.moveTo(D,B),r.lineTo(N,T),r.lineTo(N+C,T+j),r.lineTo(D+C,B+j),r.closePath())}}r.fill(),r.strokeStyle="white";for(const{x:S,z:g,r:k,h:C,evergreen:j,phase:U=0}of t){if(Math.abs(S)>i/2+30||Math.abs(g)>i/2+30)continue;const A=C*Wl(a,S,g,w,M,C),D=w*A*.66,B=M*A*.66;r.fillStyle="white",r.globalAlpha=.14,r.beginPath(),r.arc(S,g,.46*k,0,Math.PI*2),r.fill();const N=m?.025:d==="clear"?.14:.063,T=j?1:v==="winter"?.06:v==="spring"?.78:1;if(r.ellipse){r.globalAlpha=N*1.6,r.lineWidth=Math.max(.17,k*.12),r.beginPath(),r.moveTo(S,g),r.lineTo(S+D,g+B),r.stroke(),r.lineWidth=.13,r.globalAlpha=N;for(let L=0;L<18;L++){const V=L*2.39996+S*.81+g*.57,_=L/18,q=j?.26+.7*_:.43+.51*_,Z=k*(Math.sin(U)>0?.78:1)*(j?.94-.68*_:.82-.4*_)*(.86+.14*Math.sin(L*17+S)),he=S+q*w*A+Z*Math.cos(V),ue=g+q*M*A+Z*Math.sin(V);if(r.globalAlpha=N*.68,r.beginPath(),r.moveTo(S+q*w*A*.68,g+q*M*A*.68),r.lineTo(he,ue),r.stroke(),T>.1){r.globalAlpha=N*T;const fe=k*(.28+.1*Math.sin(V));r.beginPath(),r.ellipse(he,ue,fe,.64*fe,V,0,Math.PI*2),r.fill()}}}r.globalAlpha=N*T;for(let L=0;L<5;L++){const V=L*2.4+S,_=L?.39*k:0;r.beginPath(),r.arc(S+D*(.64+.17*L)+_*Math.cos(V),g+B*(.64+.17*L)+_*Math.sin(V),k*(L?.47:.62)*(j?1.2-.15*L:1),0,Math.PI*2),r.fill()}}r.lineJoin="round",r.strokeStyle="white";for(const{pts:S,owner:g}of e)if(g?.mesh?.visible!==!1){r.beginPath();for(const[k,C]of S)r.lineTo(k,C);r.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])r.lineWidth=k,r.globalAlpha=C,r.stroke()}f.needsUpdate=!0}}return{mesh:n,paint:h,refresh(){u&&(c="",h(...u))},dispose(){n.geometry.dispose(),l.dispose(),f.dispose()}}}const yt=256;let Us;function Ol(){const e=new Uint8Array(yt*yt*4);let t=2917;const a=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+a()*19,e[o+1]=a()*255,e[o+2]=90+a()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=a()*yt,s=a()*yt,r=4+a()*9,f=115+a()*112,l=40+155*a();for(let n=Math.floor(s-r);n<=s+r;n++)for(let c=Math.floor(i-r);c<=i+r;c++){const u=(c-i)/r,h=(n-s)/r,d=u*u+h*h;if(d>.9+a()*.19)continue;const m=4*((n+yt)%yt*yt+(c+yt)%yt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+a()*.25);e[m]=Math.min(255,p),e[m+2]=l}}return e}function Fa(){Us??=Ol();const e=new gn(Us,yt,yt);return e.wrapS=e.wrapT=Rn,e.generateMipmaps=!0,e.minFilter=tn,e.magFilter=Vt,e.needsUpdate=!0,e}const Ps={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ea(e,t){const a=new Je(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:s,weather:r})=>{e.userData.leafSeason.value=s==="winter"?0:s==="spring"?.78:1,a.fromArray(Ps[s]||Ps.summer),r==="snow"?a.lerp(new Je(1.16,1.18,1.22),.42):r==="rain"&&a.multiplyScalar(.83)},!t)return a;const o=Fa(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=s=>{s.uniforms.plants={value:o},s.uniforms.seasonTint={value:a},s.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
enKind=cover; cropPhase=rowPhase;`),s.fragmentShader=`uniform sampler2D plants; uniform vec3 seasonTint; varying vec3 enKind; varying float cropPhase;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
          grain*=.95+.12*cos(t*3.2)*(1.-smoothstep(.2,.9,fwidth(t)));
        }else if(enKind.z>.5){
          grain*=.34+.89*fine.r+.39*broad.r;
          tint*=vec3(.72+.72*fine.b,.85+.34*broad.b,.91);
        }
        diffuseColor.rgb*=tint*grain;`)},a}const La=1520,wt=1024,zn=wt/La,Co=new WeakMap;function Gl(e){const t=new Uint8Array(wt*wt);let a=18e5;for(const{points:o,width:i}of e){const s=Math.min(18,Math.max(.65,i*zn*.5));for(let r=1;r<o.length;r++){let[f,l]=o[r-1],[n,c]=o[r];const u=Math.abs(n-f)<Math.abs(c-l);u&&([f,l]=[l,f],[n,c]=[c,n]),f>n&&([f,l,n,c]=[n,c,f,l]);const h=(n-f)*zn,d=(c-l)*zn;if(!(h>0))continue;const m=h*h+d*d;f=f*zn+(wt-1)/2,l=l*zn+(wt-1)/2;const p=Math.max(0,Math.ceil(f-s-1)),v=Math.min(wt-1,f+h+s+1);for(let x=p;x<=v;x++){const y=l+d*Math.min(1,Math.max(0,(x-f)/h)),b=(s+1)*1.415,w=Math.max(0,Math.ceil(y-b)),M=Math.min(wt-1,y+b);for(let z=w;z<=M;z++){if(--a<0)return null;const S=Math.max(0,Math.min(1,((x-f)*h+(z-l)*d)/m)),g=Math.sqrt((x-f-h*S)**2+(z-l-d*S)**2),k=u?x*wt+z:z*wt+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(s+.5-g))))}}}}return t}function Hl(e){if(!e?.length)return null;Co.has(e)||Co.set(e,Gl(e));const t=Co.get(e);if(!t)return null;const a=new gn(t,wt,wt,sa);return a.generateMipmaps=!0,a.minFilter=tn,a.magFilter=Vt,a.needsUpdate=!0,a}function ql(e,{data:t,bearing:a=180,offset:o=[0,0]}){const i=e.attributes.position,s=new Uint8Array(i.count*3),r=a*Math.PI/180,f=Math.cos(r),l=Math.sin(r),n=t?.coverGrid;if(n)for(let c=0;c<i.count;c++){const u=i.getX(c),h=i.getY(c),d=o[0]+u*f+h*l,m=o[1]-u*l+h*f;s[3*c]=Math.round(qt(n,d,m)*255),s[3*c+1]=Math.round(qt(n,d,m,"field")*255),s[3*c+2]=Math.round(qt(n,d,m,"grass")*255)}e.setAttribute("siteCover",new vn(s,3,!0))}function Xl(e){const t=e.attributes.position,a=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let s=0;s<t.count;s++){const r=Math.floor(s/o),f=s%o,l=t.getZ(s),n=t.getX(s),c=t.getY(s);let u=0;for(let h=-1;h<=1;h+=2){let d=0,m=0;for(let p=0;p<3;p++){const x=h*(p===0?1:p===1?3:8),y=s+x*o,b=s+x;r+x>=0&&r+x<i&&(d=Math.max(d,(t.getZ(y)-l)/Math.abs(t.getX(y)-n))),f+x>=0&&f+x<o&&(m=Math.max(m,(t.getZ(b)-l)/Math.abs(t.getY(b)-c)))}u+=Math.min(1,d)+Math.min(1,m)}a[s]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new vn(a,1,!0))}const Bs={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Rs={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Yl=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,$l=`
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
  uniform sampler2D siteNoise,siteFoliage,siteRoad;
  uniform vec3 sitePaving,siteSand;
  uniform sampler2D siteShore;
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
    float street=texture2D(siteRoad,en/${La}.+.5).r;
    float tail=smoothstep(${Mt-12}.,${Mt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Di}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Fi).toFixed(3)};
      float damp=inland+2.8*(fine-.5)+.74*(leaf-.5);
      float wash=1.-smoothstep(3.,18.,damp+5.*(mid-.5));
      float band=1.-smoothstep(.1,1.7,abs(damp-6.));
      float strand=1.-smoothstep(.1,1.1,abs(damp-13.-2.*low));
      float fleck=texture2D(siteNoise,en*.043).r;
      float speckle=texture2D(siteNoise,q*.156).r;
      float grain=.12*(speckle-.5)+.13*(fleck-.5)+.080*(leaf-.5)+.044*(broad.r-.5);
      vec3 dry=siteSand*vec3(1.+grain+.12*dapple,1.+grain+.23*dapple,1.+grain+.33*dapple);
      vec3 wet=dry*vec3(.56,.61,.67)+siteHaze*.056;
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
`;function Kl(e,{w:t,d:a,grain:o,data:i,geometry:s,shore:r,weather:f="clear",season:l="summer",night:n,sun:c,groundSun:u,bearing:h=180,offset:d=[0,0]}){const m=e.material,p=m.clone();Xl(s);const v=Hl(i?.distantRoads),x=Fa(),y=h*Math.PI/180,b=new Float32Array([Math.cos(y),Math.sin(y),...d]),w=k=>{const C=new Re(k);return f==="snow"&&C.lerp(new Re(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Re(3687519)),{value:C}},[M,z,S,g]=(Bs[l]||Bs.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:v},sitePaving:w(7567226),siteShore:{value:r||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:x},siteNoise:{value:o},sitePad:{value:new Gt(t/2,a/2)},siteSunDir:u||{value:new Je(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:g,siteHaze:{value:new Re(pa(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:Rs[f]??Rs.clear}}),k.vertexShader=Yl+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=$l+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),v?.dispose(),x.dispose(),p.dispose()}}const mn=480,Is=32;function _a(e,t){const a=[0];for(let o=t;o<e&&o<=mn;o+=t)a.push(o);for(let o=mn+Is;o<e&&o<=2080;o+=Is)a.push(o);return a.push(e),[...a.slice(1).reverse().map(o=>-o),...a]}function Ds(e,t,a,o){if(!e?.length)return null;const i=_a(2112,o),s=i.length,r=new Uint8Array(s*s),f=l=>{let n=0,c=s-1;for(;c-n>1;){const u=n+c>>1;i[u]<=l?n=u:c=u}return n};for(const l of e){const n=Array.from({length:s},()=>[]);for(const c of[l.points,...l.holes||[]]){if(!c?.length)continue;let[u,h]=en(c.at(-1),a,t);for(const d of c){const[m,p]=en(d,a,t),v=Math.min(h,p),x=Math.max(h,p),y=b=>h===p?u:u+(m-u)*(b-h)/(p-h);for(let b=f(v),w=f(x);b<=w;b++){const M=i[b];v<=M&&M<x&&n[b].push(y(M));const z=h===p?u:y(Math.max(v,M)),S=h===p?m:y(Math.min(x,i[b+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||v>i.at(-1)||x<i[0])continue;const g=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=g;C<=k;C++)r[b*s+C]=r[(b+1)*s+C]=1}u=m,h=p}}n.forEach((c,u)=>{c.sort((h,d)=>h-d);for(let h=1;h<c.length;h+=2){const d=f(c[h-1]),m=f(c[h]);for(let p=d;p<=m;p++)i[p]>=c[h-1]&&i[p]<=c[h]&&(r[u*s+p]=1)}})}return(l,n)=>!!r[f(n)*s+f(l)]}function Zl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),a=256;try{t.width=t.height=a;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,a,a);const i=o.getImageData(0,0,a,a).data;return(s,r,f=!1)=>{const l=Math.floor((s-e.west)*a/(e.east-e.west)),n=Math.floor((e.north-r)*a/(e.north-e.south));if(l<0||l>=a||n<0||n>=a)return null;const c=4*(l+n*a),u=i[c],h=i[c+1],d=i[c+2];return i[c+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function Cn(e,t){const a=new Map,o=f=>Math.floor(f/48);function i(f,l=0,n=!1){if(!f.points?.length)return;let c=1/0,u=1/0,h=-1/0,d=-1/0;for(const[v,x]of f.points)c=Math.min(c,v),h=Math.max(h,v),u=Math.min(u,x),d=Math.max(d,x);const m=l+5,p={item:f,radius:l,road:n};for(let v=o(Math.max(c-m,e[0]-t));v<=o(Math.min(h+m,e[0]+t));v++)for(let x=o(Math.max(u-m,e[1]-t));x<=o(Math.min(d+m,e[1]+t));x++){const y=v*1e4+x;a.has(y)||a.set(y,[]),a.get(y).push(p)}}return{add:i,blocked:(f,l)=>a.get(o(f[0])*1e4+o(f[1]))?.some(({item:n,radius:c,road:u})=>Ge(n,f,!u)<(c+l+.65)**2),contains:f=>a.get(o(f[0])*1e4+o(f[1]))?.some(({item:l})=>Ge(l,f,!0)===0)}}function $o(e,t=ia,a=!1){const o=new Qt({color:e,side:t});return o.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${a?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},o.customProgramCacheKey=()=>"horizon-vegetation-1",o}function Jl(e,t){const a=$o(16777215,ia,!0),o=a.onBeforeCompile,i=Ba();return a.userData.crownLayer=!0,t&&(a.defines={...a.defines,WINTER_STAND:1}),a.addEventListener("dispose",()=>i.dispose()),a.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),a.onBeforeCompile=s=>{o(s),s.uniforms.crowns={value:i},s.uniforms.canopyRange={value:e||3200},e&&(s.fragmentShader=s.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),s.fragmentShader=`uniform float canopyRange;
`+s.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/canopyRange));
        #endif`),s.vertexShader=`attribute vec3 stand; varying float variation; varying float crownWeight; varying vec4 crownUV;
`+s.vertexShader.replace("#include <project_vertex>",`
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
    `),s.fragmentShader=`uniform sampler2D crowns; varying float variation; varying float crownWeight; varying vec4 crownUV;
`+s.fragmentShader.replace("#include <color_fragment>",`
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
        reflectedLight.directDiffuse*=.80;`)},a}function Ql({data:e,nearPoles:t=[],terrain:a,level:o,bearing:i=180,offset:s=[0,0],w:r=0,d:f=0,atlas:l,renderer:n,season:c,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||n?.capabilities?.maxTextureSize<1024)return null;const d=h>0||n?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],v=(e.forestLots||[]).filter(I=>I?.points?.length),x=[...new Set([...m.land||[],...e.land||[]])],y=[...x.filter(I=>I.kind==="wood"&&I.points?.length),...v],b=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(o?.connected&&typeof a?.elevation=="function"),M=w&&b.length>0||v.length>0,{add:z,blocked:S}=Cn(s,w?1800:601),g=Cn(s,w?1800:601);for(const I of x)I.kind==="field"&&g.add(I,2);const k=(I,J)=>fa(e.coverGrid,I,J)||g.blocked(I,J);for(const I of b)z(I);for(const I of[...x,...e.distantBeach||[],...a?.coast||[]])(!I.kind||I.kind==="water"||I.kind==="beach"||I.ocean)&&z(I,3);for(const I of p)z(I,(I.width||5)/2,!0);const C=I=>en(I,i,s),j=([I,J])=>Math.hypot(I-s[0],J-s[1]),U=(I,J,ce=600,ge=140+J)=>{if(j(I)<ge||j(I)>ce-J||os(e,I)||S(I,J))return;const[Q,P]=C(I);if(Math.abs(Q)<r/2+J+15&&Math.abs(P)<f/2+J+15)return;const R=o?.(Q,P)??0;if(Number.isFinite(R))return[Q,R,P]},A=new xn,D=[],B=[],N=[],T=[],L=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(r/2,0,f/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let V=419;const _=()=>(V=V*16807%2147483647)/2147483647,q=Zl(l?.far),Z=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],he=[3826754,4550988,3365435,4880208],ue=[],fe=([I,J])=>{const ce=Math.sin(I*2.41+J*5.83)*10427.47,ge=ce-Math.floor(ce),Q=ge<.46+.21*Math.cos(I/28)+.19*Math.sin(J/35);ue.push(Math.abs(Math.floor(ce))%2,Number(Q),ge);const P=Q?he:Z;return{isConifer:Q,color:new Re(P[Math.floor(_()*P.length)]).multiplyScalar(.82+_()*.2)}},ke=d?M?880:245:M?3e3:680,Me=Cn(s,w?1800:601),le=Cn(s,w?1800:601);for(const I of y){Me.add(I);for(const J of I.holes||[])le.add({points:J})}for(const I of x)I.kind==="grass"&&le.add(I);const je=(I,J)=>{if(!o)return 0;const[ce,ge]=C([I,J]),Q=o(ce+12,ge),P=o(ce-12,ge),R=o(ce,ge+12),$=o(ce,ge-12);return[Q,P,R,$].every(Number.isFinite)?Math.hypot(Q-P,R-$)/24:0},se=(I,J)=>{if(!o)return 0;const[ce,ge]=C([I,J]),Q=o(ce,ge);return Number.isFinite(Q)?Q:0},W=(I,J,ce=!1)=>{const ge=[I,J];if(Me.contains(ge))return!0;if(le.contains(ge))return!1;if(qt(e.coverGrid,I,J)>.5)return!0;if(qt(e.coverGrid,I,J,"grass")>.5)return!1;const Q=!ce&&je(I,J)>=.12;return q?.(I,J,Q)??(M&&Q&&se(I,J)>12&&qt(e.coverGrid,I,J,"field")<.3)},E=M?24:9;function ne(I,J=600,ce=!1){if(L.length>=ke)return;const ge=J>600&&j(I)>480,Q=ce?1.38+.55*_():(ge?2.75:2.15)+_()*(ge?2.45:2.1),P=U(I,Q,J);if(!P||k(I,Q*1.06)||L.some(re=>(I[0]-re[0])**2+(I[1]-re[1])**2<(J>600?E:9)))return;L.push(I);const{isConifer:R,color:$}=fe(I),[H,Y,ee]=P,ie=Q*(R?2.8+_()*1.35:2.3+_()*1.35),oe=_()*Math.PI*2;D.push([H,Y+ie*.5,ee,Q*(R?1.82:2.12),ie,1,oe,$]),J<=600&&B.push([H,Y+ie*.17-.3,ee,.2,ie*.35+.6,.2,oe,4932411])}if(w&&(q||e.coverGrid?.length||y.length)){const I=d?84:160,J=Math.floor(ke*.8);for(let ce=0;ce<I&&L.length<J;ce++){const ge=ce*(d?31:61)%I*2*Math.PI/I,Q=Math.cos(ge),P=Math.sin(ge);let R=-1/0,$;const H=[];for(let ee=180;ee<1740;ee+=d?60:32){const ie=[s[0]+ee*Q,s[1]+ee*P];if(!W(...ie)||k(ie,6))continue;const oe=U(ie,6,1800);if(!oe)continue;const re=(oe[1]+10)/ee;re>R&&(R=re,$=ie),M&&ee<1580&&oe[1]>8&&H.length<11&&je(...ie)>=.105&&H.push(ie)}const Y=$?[$,...H]:H;for(const ee of Y){const ie=ee===$?d?3:6:d?1:2;for(let oe=0;oe<ie&&L.length<J;oe++){const re=(oe-(ie-1)/2)*6.9+2*Math.sin(oe*5+ce),ye=_()*12-6,be=[ee[0]-P*re+Q*ye,ee[1]+Q*re+P*ye];if(!W(...be)||k(be,6))continue;const Ue=U(be,6,1800);if(!Ue)continue;const{isConifer:Ae,color:me}=fe(be),[Ve,We,qe]=Ue,$e=11.5+_()*10;D.push([Ve,We+$e*.45,qe,(Ae?7.8:9.4)+_()*2.8,$e,1,0,me]),L.push(be)}}}}const Se=L.length,O={left:640},ve=Vo(p).map(I=>Pa(I,null,O));if(y.length||e.coverGrid?.length||q){const I=Math.min(ke,L.length+(d?32:96)),J=(Q,P)=>W(Q,P,!0),ce=[];for(const Q of ve){if(Q.bridge||Q.tunnel||Q.ramp||Q.motorroad||!(Q.width>=2&&Q.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(Q.roadClass))continue;let P=6;for(let R=1;R<Q.points.length;R++){const[$,H]=Q.points[R-1],Y=Q.points[R][0]-$,ee=Q.points[R][1]-H,ie=Math.hypot(Y,ee);if(ie>0&&ie<2e3){for(;P<ie;P+=11)for(const oe of[-1,1]){const re=oe*(Q.width/2+5.7),ye=[$+(P*Y-re*ee)/ie,H+(P*ee+re*Y)/ie],be=j(ye);be>142&&be<480&&ce.push({p:ye,dist:be,ux:Y/ie,uy:ee/ie})}P-=ie}}}let ge=0;for(const{p:Q,ux:P,uy:R}of ce.sort(($,H)=>$.dist-H.dist)){if(L.length>=I||++ge>1200)break;const[$,H]=Q;J($,H)&&J($-2*P,H-2*R)&&J($+2*P,H+2*R)&&ne(Q,600,!0)}}const xe=M?3800:2300;if(q||y.length||e.coverGrid?.length)for(let I=0;I<xe&&L.length<ke;I++){const J=I*2.39996323,ce=145+450*_(),ge=s[0]+ce*Math.cos(J),Q=s[1]+ce*Math.sin(J);if(!W(ge,Q))continue;const P=4+Math.floor((M?10:9)*_());for(let R=0;R<P;R++){const $=ge+_()*34-17,H=Q+_()*24-12;W($,H)&&ne([$,H])}}if(M)for(let I=0;I<5400&&L.length<ke;I++){const J=(I+317)*2.39996323,ce=220+1360*Math.sqrt(_()),ge=s[0]+ce*Math.cos(J),Q=s[1]+ce*Math.sin(J);if(je(ge,Q)<.1||se(ge,Q)<=8||!W(ge,Q))continue;const P=2+Math.floor(4*_());for(let R=0;R<P&&L.length<ke;R++){const $=ge+_()*36-18,H=Q+_()*36-18;je($,H)>=.095&&W($,H)&&ne([$,H],1650)}}const Pe=Cn(s,601);L.forEach((I,J)=>{j(I)<=606&&Pe.add({points:[I,I]},D[J][3]/2,!0)});const G=(I,J)=>{if(Pe.blocked(I,J))return;const ce=U(I,J,600,0);return ce&&{y:ce[1]}};for(const I of ve){if(T.length>=(d?28:70))break;const J=I.width||5;if(I.bridge||I.tunnel||I.ramp||I.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(I.roadClass)||J<2||J>17||!I.points?.length)continue;let ce=ga,ge=0,Q;for(let P=1;P<I.points.length;P++){const[R,$]=I.points[P-1],H=I.points[P][0]-R,Y=I.points[P][1]-$,ee=Math.hypot(H,Y);if(ee>0&&ee<3e3){for(;ce<ee&&!(T.length>=(d?28:70));ce+=Lt,ge+=Lt){const ie=va(J),oe=[R+(ce*H-ie*Y)/ee,$+(ce*Y+ie*H)/ee];if(j(oe)+un<=to){const qe=t.find(Xe=>Xe.sign===1&&Xe.width===J&&Xe.roadClass===I.roadClass&&Math.hypot(Xe.en[0]-oe[0],Xe.en[1]-oe[1])<.01);if(!qe){Q=null;continue}const $e={...qe,station:ge,near:!0};Q&&!Q.near&&Lo(Q,$e,G,B,4),Q=$e;continue}const re=U(oe,un,600,0);if(!re||T.some(qe=>Math.hypot(qe[0]-oe[0],qe[1]-oe[1])<28))continue;T.push(oe);const[ye,be,Ue]=re,Ae=10.9+.9*Math.sin(oe[0]+oe[1]),me=Math.PI/2-Math.atan2(Y,H)-i*Math.PI/180;N.push([ye,be+Ae*.5-.35,Ue,.34,Ae+.7,.34,me,7960171]),B.push([ye,be+Ae-.6,Ue,2.3,.22,.22,me,5262920]);const Ve=[-.91,-.49,.49,.91].map(qe=>[ye+Math.cos(me)*qe,be+Ae-.37,Ue-Math.sin(me)*qe,.13,.24,.13,0,7831413]);B.push(...Ve);const We={station:ge,angle:me,sign:1,en:oe,top:be+Ae-.25,studs:Ve};Lo(Q,We,G,B,4),Q=We}ce-=ee}}}function te(I,J){I.name=J,I.userData.siteBackdrop=I.userData.__noGtao=!0;const ce=I.material.userData.crownLayer?D.reduce((ge,Q)=>Math.max(ge,Q[1]),-1/0)+190:56;I.onBeforeRender=(ge,Q,P)=>{I.geometry.setDrawRange(0,P.matrixWorld.elements[13]>=ce?0:1/0)},A.add(I)}function X(I,J,ce,ge=$o(16777215)){const Q=new fn(J,ge,I.length),P=new ns,R=new Re;I.forEach(([$,H,Y,ee,ie,oe,re,ye],be)=>{P.position.set($,H,Y),P.scale.set(ee,ie,oe),I[be][9]?P.quaternion.copy(I[be][9]):P.rotation.set(0,re,0),P.updateMatrix(),Q.setMatrixAt(be,P.matrix),Q.setColorAt(be,R.set(ye))}),te(Q,ce)}const ae={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(D.length){const I=new pn;I.setAttribute("stand",new aa(new Float32Array(ue),3)),X(D,I,"원경 수관",Jl(w?ae[u]??ae.clear:0,c==="winter"))}N.length&&X(N,new Eo(.5,.5,1,16),"원경 전주 몸통"),B.length&&X(B,new Fo,"원경 줄기와 전주");const pe=new Set([...e.buildings||[],...e.extra||[],...o?.connected?e.distantBuildings||[]:[]]),ze=[];for(const I of b){if(ze.length>(d?3500:9600))break;if(pe.has(I)||!(I.height>0&&I.height<=650)||!I.points?.length||I.points.some(P=>j(P)<140||j(P)>600))continue;const J=jt(I,C,96);if(!J)continue;const ce=J.rings.flat(),ge=ce.map(([P,R])=>o?.(P,R)??0),Q=ge.reduce((P,R)=>P+R,0)/ge.length+Number(I.height);if(!(!Number.isFinite(Q)||Math.max(...ge)>=Q)){for(const P of J.faces)for(const R of P)ze.push(ce[R][0],Q,ce[R][1]);for(const P of J.rings)for(let R=0;R<P.length;R++){const[$,H]=P[R],[Y,ee]=P.at(R-1),ie=Math.min(o?.($,H)??0,o?.(Y,ee)??0)-.5;ze.push($,ie,H,$,Q,H,Y,Q,ee,$,ie,H,Y,Q,ee,Y,ie,ee)}pe.add(I)}}if(ze.length){const I=new kt;I.setAttribute("position",new Ye(ze,3)),I.computeVertexNormals(),te(new dt(I,$o(10328718,nn)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:L.length,poles:T.length,ridgeTrees:Se},{group:A,dispose(){A.removeFromParent();for(const I of A.children)I.dispose?.(),I.geometry.dispose(),I.material.dispose();A.clear()}}):null}function ec(e,t,a){const o=e.indexOf(0),i=t.indexOf(0),s=t.length;let r,f;const l={minimum:-1/0,ground:0};return(n,c)=>{if(n===r&&c===f||(r=n,f=c,l.minimum=-1/0,l.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(c)))return l;const u=n<0?-1:1,h=c<0?-1:1;let d=o-(n<0?1:0),m=i-(c<0?1:0),p=0;function v(x,y){l.minimum=Math.max(l.minimum,(y-.2)/x+1.7),x===1&&(l.ground=y)}for(;d>=0&&d+1<e.length&&m>=0&&m+1<s;){const x=n===0?1/0:e[n>0?d+1:d]/n,y=c===0?1/0:t[c>0?m+1:m]/c,b=Math.min(x,y,1),w=e[d+1]-e[d],M=t[m+1]-t[m],z=d*s+m,S=a.getZ(z),g=a.getZ(z+s+1),k=n/w-c/M;if(k!==0){const A=(e[d]/w-t[m]/M)/k;A>p&&A<b&&v(A,S+(g-S)*(n*A-e[d])/w)}const C=(n*b-e[d])/w,j=(c*b-t[m])/M,U=a.getZ(z+(C>j?s:1));if(v(b,S*(1-Math.max(C,j))+U*Math.abs(C-j)+g*Math.min(C,j)),b===1)break;x<=y&&(d+=u),y<=x&&(m+=h),p=b}return l}}const He=16,An=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function tc({terrain:e,bearing:t=180,offset:a=[0,0],w:o,d:i,data:s,connected:r=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...a);if(!Number.isFinite(f))return null;const l=(s?.full?.land||s?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,g=-1/0,k=-1/0;for(const[C,j]of M.points)z=Math.min(z,C),g=Math.max(g,C),k=Math.max(k,j),S=Math.min(S,j);return{a:M,l:z-44,b:S-44,r:g+44,t:k+44}}),n=t*Math.PI/180,c=Math.cos(n),u=Math.sin(n),h=r?mn/He:16,d=2*h+1,m=new Float32Array(d*d),p=r?Ds(e.coast,a,t,He):null,v=r&&e.coast?.length?[...(s?.land||[]).filter(M=>M.kind==="beach"),...s?.distantBeach||[]]:null,x=Ds(v,a,t,He);let y=0;function b(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const g=a[0]-M*c-z*u,k=a[1]+M*u-z*c,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let j=An((C-He)/32);if(r&&(j*=An((2064-S)/220)),x?.(M,z)&&(j*=.12),r||(j*=An((243-S)/55)*An((224-Math.max(Math.abs(g),Math.abs(k)))/45)),!j)return 0;for(const{a:N,l:T,b:L,r:V,t:_}of l){if(g<T||g>V||k<L||k>_)continue;const q=Math.sqrt(Ge(N,[g,k],!0));if(j=Math.min(j,An((q-23)/21)),j===0)break}if(!j)return 0;const U=S>2e3?2e3/S:1,A=a[0]+(g-a[0])*U,D=a[1]+(k-a[1])*U,B=e.edgeWeight?.(A,D)??1;return B?((e.surfaceElevation??e.elevation)(A,D)-f)*B*j:0}for(let M=-h;M<=h;M++)for(let z=-h;z<=h;z++){const S=b(M*He,z*He);if(!Number.isFinite(S))return null;m[(M+h)*d+z+h]=S,y=Math.max(y,Math.abs(S))}if(!r&&y<.25)return null;function w(M,z){if(r&&Math.max(Math.abs(M),Math.abs(z))>=mn){const D=b(M,z);return Number.isFinite(D)?D:0}const S=M/He+h,g=z/He+h,k=Math.floor(S),C=Math.floor(g);if(k<0||k>=d-1||C<0||C>=d-1)return 0;const j=S-k,U=g-C,A=k*d+C;return(1-Math.max(j,U))*m[A]+Math.min(j,U)*m[A+d+1]+(j>U?(j-U)*m[A+d]:(U-j)*m[A+1])}return r&&(w.connected=!0),w}function Fs(e,t,a,o,i){let s=Math.min(e(t,a),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(a),Math.abs(o),Math.abs(i))>=mn&&(s=Math.min(s,e((t+o)/2,(a+i)/2)));for(let r=0;r<3;r++){const f=r===0?t:r===1?a:t-a,l=r===0?o:r===1?i:o-i,n=Math.max(f,l);for(let c=(Math.floor(Math.min(f,l)/He)+1)*He;c<n;c+=He){const u=(c-f)/(l-f);s=Math.min(s,e(t+(o-t)*u,a+(i-a)*u))}}return s}function ao(e,t){if(!t)return;const a=Object.entries(e.attributes).filter(([l])=>l!=="normal"),o=a.map(()=>[]),i=e.attributes.position,s=l=>a.flatMap(([,n])=>Array.from(n.array.subarray(l*n.itemSize,(l+1)*n.itemSize))),r=l=>{let n=0;for(let c=0;c<a.length;c++){const u=a[c][1].itemSize;for(let h=0;h<u;h++,n++)o[c].push(n===1?l[n]+t(l[0],l[2]):l[n])}};function f(l,n){if(n===3){for(let y=2;y<l.length;y++)r(l[0]),r(l[y-1]),r(l[y]);return}const c=y=>n===0?y[0]:n===1?y[2]:y[0]-y[2];let u=1/0,h=-1/0;for(const y of l)u=Math.min(u,c(y)),h=Math.max(h,c(y));const d=Math.round((u+h)/(2*He))*He;if(d<=u+1e-5||d>=h-1e-5)return f(l,n+1);const m=[],p=[];let v=l.at(-1),x=c(v)-d;for(const y of l){const b=c(y)-d;if(x*b<0){const w=x/(x-b),M=v.map((z,S)=>z+(y[S]-z)*w);m.push(M),p.push(M)}b<=0&&m.push(y),b>=0&&p.push(y),v=y,x=b}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let l=0;l<i.count;l+=3)f([s(l),s(l+1),s(l+2)],0);a.forEach(([l,n],c)=>e.setAttribute(l,new vn(new n.array.constructor(o[c]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function nc(e){const t=e.attributes.position.array,a=e.index.array,o=new Float32Array(t.length);for(let s=0;s<a.length;s+=3){const r=3*a[s],f=3*a[s+1],l=3*a[s+2],n=t[l]-t[f],c=t[l+1]-t[f+1],u=t[l+2]-t[f+2],h=t[r]-t[f],d=t[r+1]-t[f+1],m=t[r+2]-t[f+2],p=c*m-u*d,v=u*h-n*m,x=n*d-c*h;for(let y=s;y<s+3;y++){const b=3*a[y];o[b]+=p,o[b+1]+=v,o[b+2]+=x}}for(let s=0;s<o.length;s+=3){const r=o[s],f=o[s+1],l=o[s+2],n=1/(Math.sqrt(r*r+f*f+l*l)||1);o[s]=r*n,o[s+1]=f*n,o[s+2]=l*n}const i=new vn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function is(e,t,a=!1,o=!1){const{width:i,height:s}=e.parameters,r=t.connected?mn/He:16,f=x=>{if(t.connected)return _a(o?Math.max(x/2,2112):x/2,He);const y=[-x/2];for(let b=-r;b<=r;b++)Math.abs(b*He)<x/2&&y.push(b*He);return y.push(x/2),y},l=f(i),n=f(s),c=[],u=[],h=[],d=n.length;function m(x,y){const b=a?x:-x,w=-y,M=c.length/3;return c.push(b,w,t(x,y)),u.push(b/i+.5,w/s+.5),M}for(const x of l)for(const y of n)m(x,y);function p(x,y,b){a?h.push(x,b,y):h.push(x,y,b)}for(let x=0;x<l.length-1;x++)for(let y=0;y<d-1;y++){const b=x*d+y,w=b+d,M=b+d+1,z=b+1,S=l[x],g=n[y],k=l[x+1],C=n[y+1];if(k-S===He&&C-g===He||Math.max(Math.abs(S),Math.abs(g),Math.abs(k),Math.abs(C))>r*He){p(b,w,M),p(b,M,z);continue}const j=He*(Math.floor(S/He)-Math.floor(g/He));if(S-C>=j||k-g<=j){p(b,w,M),p(b,M,z);continue}const U=[[b,S,g],[w,k,g],[M,k,C],[z,S,C]],A=[],D=[];for(let B=0;B<4;B++){const[N,T,L]=U[B],[,V,_]=U[(B+1)%4],q=T-L-j,Z=V-_-j;if(q>=0&&A.push(N),q<=0&&D.push(N),q*Z<0){const he=m(T+(V-T)*q/(q-Z),L+(_-L)*q/(q-Z));A.push(he),D.push(he)}}for(const B of[A,D])for(let N=2;N<B.length;N++)p(B[0],B[N-1],B[N])}const v=new kt;return v.setAttribute("position",new Ye(c,3)),v.setAttribute("uv",new Ye(u,2)),v.setIndex(h),nc(v),v.parameters={...e.parameters},o&&!a&&(v.orbitSurface=ec(l,n,v.attributes.position)),v}function oc(e,t,a){if(!t)return;const o=new Map;function i(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const f=r.geometry,l=is(f,t,!1,!!r.userData.reviewGround);let n;t.connected&&r.userData.reviewGround&&a?.grain&&r.material?.isMeshBasicMaterial&&(ql(l,a),n=Kl(r,{...a,geometry:l})),o.set(r,{original:f,placed:l,reset:n}),r.geometry=l}const s=r=>i(r.child);return e.traverse(i),e.addEventListener("childadded",s),()=>{e.removeEventListener("childadded",s);for(const[r,{original:f,placed:l,reset:n}]of o)n?.(),r.geometry===l&&(r.geometry=f),l.dispose();o.clear()}}function Es(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,a=document.createElement("canvas");try{a.width=a.height=t;const o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(s,r,f=!1)=>{const l=Math.floor(t*(s-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-r)/(e.north-e.south));if(!(l>=0&&n>=0&&l<t&&n<t))return null;const c=4*(l+n*t),u=i[c],h=i[c+1],d=i[c+2];return i[c+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{a.width=a.height=0}}const Un=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Ao=(e,t,a)=>[...new Set([...e||[],...t||[],...a||[]])].filter(Un),Kt=to;function sc({data:e,terrain:t,level:a,bearing:o=180,offset:i=[0,0],w:s,d:r,atlas:f,renderer:l,season:n,layout:c,sun:u,weather:h,night:d}={}){if(!e||!(s>0&&r>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Ka(m),v=l?.capabilities?.maxTextureSize??4096;if(p<2||v<1024)return null;const x=p===2||v<2048,y=x?6:12,b=x?28:64,w=P=>en(P,o,i),M=a||c?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Un),{visual:g}=Ho({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Aa(g,w,s,r,i),C=Ao(z.buildings,e.buildings,e.extra),j=Ao(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Un),A=[...j.filter(P=>P.kind==="wood"),...U],D=j.filter(P=>P.kind==="field"),B=(P,R)=>{if(!a&&!c?.level)return 0;const $=M(P+4,R),H=M(P-4,R),Y=M(P,R+4),ee=M(P,R-4);return[$,H,Y,ee].every(Number.isFinite)?Math.hypot($-H,Y-ee)/8:0};let N=U.length>0;if(!N&&(a||c?.level))for(let P=0;P<16;P++){const R=P*Math.PI/8;if(B(85*Math.cos(R),85*Math.sin(R))>=.14){N=!0;break}}const T=x?N?108:38:N||A.length?320:180,L=[],V=[],_=[],q=[],Z=[];function he(P,R=0,$=!0,H=!1){let Y=1/0,ee=-1/0,ie=1/0,oe=-1/0;for(const[be,Ue]of P.points)Y=Math.min(Y,be),ee=Math.max(ee,be),ie=Math.min(ie,Ue),oe=Math.max(oe,Ue);const[re,ye]=i;re<Y-Kt-R||re>ee+Kt+R||ye<ie-Kt-R||ye>oe+Kt+R||L.push({row:P,l:Y-R,r:ee+R,b:ie-R,t:oe+R,pad:R,closed:$,fence:H})}for(const P of[...C,...(e.distantBuildings||[]).filter(Un)])he(P,.45);for(const P of[...j,...(t?.coast||[]).filter(Un)])(!P.kind||P.ocean||["water","beach"].includes(P.kind))&&he(P,1);for(const P of Ao(z.roads,g.roads,e.distantRoads))he(P,(P.width||5)/2+.45,!1);for(const P of k)he({points:[P.a,P.b]},P.width/2+.22,!1,P.kind==="fence");for(const P of e.gates||[])he({points:[P]},2.5,!1);for(const P of e.gaps||[])he({points:[[P.west,P.north],[P.east,P.north],[P.east,P.south],[P.west,P.south]]});c?.group?.traverse?.(P=>{for(const R of P.userData.treeShadows||[])V.push(R)});function ue(P,R,$=!1,H=!1,Y=null){const[ee,ie]=P,[oe,re]=w(P);if(Math.hypot(oe,re)+R>Kt||Math.max(Math.abs(ee),Math.abs(ie))+R>Mt||Math.abs(oe)<s/2+15+R&&Math.abs(re)<r/2+15+R)return;for(const me of L){if(ee+R<me.l||ee-R>me.r||ie+R<me.b||ie-R>me.t||$&&me.fence)continue;if((me.row.points.length===1?(ee-me.row.points[0][0])**2+(ie-me.row.points[0][1])**2:Ge(me.row,P,me.closed))<=(me.pad+R)**2)return}const ye=H?.61:1;if(V.some(me=>me!==Y&&(me.x-oe)**2+(me.z-re)**2<((me.r+R)*ye+(H?0:.28))**2))return;const be=M(oe,re);if(!Number.isFinite(be))return;const Ue=H?1.35:.65,Ae=H?.35:.1;for(const[me,Ve]of[[R,0],[0,R],[-R,0],[0,-R]]){const We=M(oe+me,re+Ve);if(!Number.isFinite(We)||Math.abs(We-be)>R*Ue+Ae)return}return{x:oe,y:be,z:re,r:R,phase:ee*2.137+ie*4.711}}let fe=0;const ke=k.filter(P=>P.kind==="fence").sort((P,R)=>{const $=((P.a[0]+P.b[0])*.5-i[0])**2+((P.a[1]+P.b[1])*.5-i[1])**2,H=((R.a[0]+R.b[0])*.5-i[0])**2+((R.a[1]+R.b[1])*.5-i[1])**2;return $-H}),Me=x?2.4:2;for(const P of ke){if(fe>=b)break;const[R,$]=P.a,H=P.b[0]-R,Y=P.b[1]-$,ee=Math.hypot(H,Y),ie=Math.max(1,Math.ceil(ee/Me)),oe=P.height??1.4,re=P.agri?.075:.095,ye=P.agri?4020292:5988711,be=P.agri?6060131:9212568;for(let Ue=0;Ue<=ie&&fe<b;Ue++){const Ae=ue([R+H*Ue/ie,$+Y*Ue/ie],.12,!0);if(!Ae)continue;const{x:me,y:Ve,z:We}=Ae;V.push(Ae),fe++,q.push([me,Ve+oe*.5-.11,We,re,oe+.22,re,0,ye],[me,Ve+oe+.02,We,re*1.34,.06,re*1.34,0,be])}}const le=(P,R)=>P[0]-R[0]||P[1]-R[1],je=Vo(S);let se=je;je.length===S.length?g.roads!==S&&(se=Vo(g.roads)):je.some(P=>P.points.length>2)&&(se=Ho({roads:je}).visual.roads);const W=[],E=[];for(const P of se){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!["minor","service","tertiary","secondary"].includes(P.roadClass)||!(P.width>=2&&P.width<=14)||_.length>=y)continue;let R=ga,$=0,H;const Y=P.points.reduce((ee,ie,oe,re)=>oe?ee+Math.hypot(ie[0]-re[oe-1][0],ie[1]-re[oe-1][1]):0,0);for(let ee=1;ee<P.points.length&&_.length<y;ee++){const[ie,oe]=P.points[ee-1],re=P.points[ee][0]-ie,ye=P.points[ee][1]-oe,be=Math.hypot(re,ye);if(be>0&&be<2e3){for(;R<be&&_.length<y;R+=Lt)if(!($+R<4||Y-$-R<4)&&!(R<4&&ee>1&&!_o(P.points[ee-2],P.points[ee-1],P.points[ee]))&&!(be-R<4&&ee+1<P.points.length&&!_o(P.points[ee-1],P.points[ee],P.points[ee+1])))for(const Ue of[1,-1]){const Ae=Ue*va(P.width),me=[ie+(R*re-Ae*ye)/be,oe+(R*ye+Ae*re)/be];if(Ue===1&&Math.hypot(me[0]-i[0],me[1]-i[1])+un>Kt)break;const Ve=ue(me,un);if(!Ve||_.some(ot=>Math.hypot(ot.x-Ve.x,ot.z-Ve.z)<23))continue;const{x:We,y:qe,z:$e}=Ve,Xe=8.65+.36*Math.sin(We+$e),Ke=-Math.atan2(ye,re)-o*Math.PI/180+Math.PI/2;_.push(Ve),q.push([We,qe+Xe/2-.3,$e,.21,Xe+.6,.21,0,10328462,!0],[We,qe+Xe-.43,$e,2.15,.13,.13,Ke,7169886]);for(const ot of[-.91,-.49,.49,.91])q.push([We+Math.cos(Ke)*ot,qe+Xe-.25,$e-Math.sin(Ke)*ot,.11,.24,.11,0,7831413]);const pt={pos:Ve,en:me,sign:Ue,angle:Ke,width:P.width,roadClass:P.roadClass,station:$+R,top:qe+Xe-.13,studs:q.slice(-4)};if(Lo(H,pt,(ot,St)=>ue(ot,St,!1,!1,H.pos),q)&&W.push({points:[H.en,me],bottom:Math.min(H.top,pt.top)-.62}),H=pt,E.push(pt),Ue===1&&Math.hypot(We,$e)>to-Lt-un)for(const ot of[-Lt,Lt]){if(pt.station+ot<0||pt.station+ot>Y)continue;const St=[me[0]+ot*re/be,me[1]+ot*ye/be],[Ut,K]=w(St);if(Math.hypot(Ut,K)+un<=to)continue;const de=M(Ut,K);Number.isFinite(de)&&W.push({points:[me,St],bottom:Math.min(pt.top,de+9.75)-.62})}V.push(Ve);break}$+=be,R-=be}}}const ne=Es(f?.near),Se=Es(f?.far),O=(P,R,$=!1)=>ne?.(P,R,$)??Se?.(P,R,$),ve=(P,R)=>P.some($=>Ge($,R,!0)===0),xe=j.filter(P=>P.kind==="grass").concat(A.flatMap(P=>(P.holes||[]).map(R=>({points:R}))));let Pe=13791;const G=()=>(Pe=Pe*16807%2147483647)/2147483647;function te(P,R,$=!1){if(fa(e.coverGrid,P,R)||D.some(Y=>Ge(Y,P,!0)<=R*R))return;const H=ue(P,R,!1,$);if(H){for(const Y of W)if(Ge(Y,P,!1)<(R+1.1)**2&&(H.cap=Math.min(H.cap??1/0,Y.bottom-H.y-1.85),H.cap<2))return;return H}}function X(P,R=!1){V.push(P);const{x:$,y:H,z:Y,r:ee}=P,ie=R?.58+ee*(.64+.46*G()):.48+ee*(.55+.5*G()),oe=R?ee*(.76+.22*G()):ee*(.72+.28*G());Z.push([$,H-.15,Y,ee,ie,oe,G()*6.283,new Re(.72+.24*G(),.75+.22*G(),.7+.22*G()),R?1:0,null,P.cap,P.phase])}const ae=[];for(const P of se){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!(P.width>=2&&P.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(P.roadClass))continue;const R=[];let $=6;for(let H=1;H<P.points.length;H++){const[Y,ee]=P.points[H-1],ie=P.points[H][0]-Y,oe=P.points[H][1]-ee,re=Math.hypot(ie,oe);if(re>0&&re<2e3){for(;$<re;$+=11){const ye=$;for(const be of[-1,1]){const Ue=be*(P.width/2+3.1),Ae=[Y+(ye*ie-Ue*oe)/re,ee+(ye*oe+Ue*ie)/re],me=Math.hypot(Ae[0]-i[0],Ae[1]-i[1]);me<Kt&&R.push({p:Ae,dist:me})}}$-=re}}R.sort((H,Y)=>H.dist-Y.dist||le(H.p,Y.p)),R.forEach((H,Y)=>ae.push({...H,rank:Y}))}for(const{p:P}of ae.sort((R,$)=>R.rank-$.rank||R.dist-$.dist||le(R.p,$.p))){if(Z.length>=(x?16:32))break;if(ve(D,P))continue;const R=te(P,1.32+G()*1.15);!R||Z.some(([$,,H])=>Math.hypot(R.x-$,R.z-H)<8)||X(R,Z.length%4===1)}const pe=Z.length,ze=x?N?920:380:N||A.length?2600:1100;if(ne||Se||A.length||e.coverGrid?.length||N)for(let P=0;P<ze&&Z.length<T;P++){const R=P*2.399963,$=16+116*Math.sqrt(G()),H=i[0]+$*Math.cos(R),Y=i[1]+$*Math.sin(R),ee=[H,Y],[ie,oe]=w(ee),re=B(ie,oe)>=.15,ye=ve(A,ee);if(!ye&&ve(xe,ee))continue;const be=ye||qt(e.coverGrid,H,Y)>=.52;if(!be&&qt(e.coverGrid,H,Y,"grass")>.5)continue;if(!be){if(re&&!ne&&!Se){if(C.some(Ae=>Ge(Ae,ee,!0)<225))continue}else if(!O(H,Y,re)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Ae,me])=>O(H+Ae,Y+me,re)).length<(re?2:3))continue}const Ue=te(ee,1.25+(be?2.85:2.35)*G(),be||re);Ue&&X(Ue,G()<(re||ve(U,ee)?.54:.44))}if(!Z.length&&!q.length)return null;const I=new xn,J=new ns,ce=new Re;I.name="근경 식생·도로변 시설",I.userData.siteBackdrop=!0,I.userData.counts={trees:Z.length,roadside:pe,poles:_.length,posts:fe},I.position.set(s/2,0,r/2),I.scale.x=-1;function ge(P,R,$,H){const Y=new fn(R,$,H.length);Y.name=P,Y.receiveShadow=!0,Y.userData.siteBackdrop=Y.userData.__noGtao=!0,H.forEach(([ee,ie,oe,re,ye,be,Ue,Ae],me)=>{J.position.set(ee,ie,oe),J.scale.set(re,ye,be),H[me][9]?J.quaternion.copy(H[me][9]):J.rotation.set(0,Ue,0),J.updateMatrix(),Y.setMatrixAt(me,J.matrix),Y.setColorAt(me,ce.set(Ae))}),R.morphAttributes.position&&(H.forEach((ee,ie)=>Y.setMorphAt(ie,{morphTargetInfluences:[ee[8]?1:0]})),Y.morphTexture.needsUpdate=!0),I.add(Y)}q.length&&ge("도로변 전주·울타리 기둥",kr(q),new Qt,q);let Q;if(Z.length){const P=Ea(I,null);I.userData.applySeason({season:n});const R=[],$=[Z.filter(H=>!H[8]),Z.filter(H=>H[8]===1)];(!$[0].length||!$[1].length)&&($[0]=Z.filter((H,Y)=>Y%2===0),$[1]=Z.filter((H,Y)=>Y%2===1));for(let H=0;H<2&&H<Z.length;H++){const Y=$[H];if(!Y.length)continue;const ee=H===1,ie=cl(ee,x);let oe=0;for(let ye=1;ye<ie.pos.length;ye+=3)oe=Math.max(oe,ie.pos[ye]);for(const ye of Y)ye[10]&&(ye[4]=Math.min(ye[4],ye[10]/oe)),R.push({x:ye[0],z:ye[2],r:ye[3],h:oe*ye[4],evergreen:ee,phase:ye[11]});Xo(I,"근경 수목",ie,P,ee?"pine":"broad");const re=I.children.at(-1);I.remove(re),re.geometry.setAttribute("treePhase",new aa(Float32Array.from(Y,ye=>ye[11]),1)),ge(re.name,re.geometry,re.material,Y)}if(delete I.userData.treeShadows,l?.domElement&&(Q=Da([],R,M)),Q){if(a||c?.level){const H=Q.mesh.geometry;Q.mesh.geometry=is(H,M,!0),H.dispose()}Q.mesh.name="근경 수목 그림자",Q.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),I.add(Q.mesh)}}return{group:I,poleEnds:E,dispose(){I.removeFromParent(),Q&&(I.remove(Q.mesh),Q.dispose(),Q=null);for(const P of I.children)P.dispose(),P.geometry.dispose(),P.material.dispose();I.clear()}}}const Ko=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Pn=512,jo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,ac=`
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
}`,ic=`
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
}`,rc=`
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
}`;function Ls(e,t){const a=new ra(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of a.textures)o.minFilter=Vt,o.magFilter=Vt,o.wrapS=fs,o.wrapT=fs,o.generateMipmaps=!1;return a}function lc(e,t){const a=t?.image;if(!e?.render||!a?.width||!a?.height)return null;const o=Math.max(64,Math.min(1024,a.width>=512?a.width>>1:a.width)),i=Math.max(64,Math.min(1024,a.height>=512?a.height>>1:a.height)),s=Ls(o,i),r=Ls(o,i),f=new kt;f.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));const l=new Qa(-1,1,1,-1,0,1),n=new ei,c=new dt(f,null);c.frustumCulled=!1,n.add(c);const u=new go({glslVersion:vo,vertexShader:jo,fragmentShader:ac,uniforms:{nearMap:{value:t},texel:{value:new Gt(1/a.width,1/a.height)}},depthTest:!1,depthWrite:!1}),h=new go({glslVersion:vo,vertexShader:jo,fragmentShader:ic,uniforms:{featA:{value:r.textures[0]},featB:{value:r.textures[1]},stepUv:{value:new Gt(1/o,1/i)}},depthTest:!1,depthWrite:!1}),d=new go({glslVersion:vo,vertexShader:jo,fragmentShader:rc,uniforms:{srcA:{value:s.textures[0]},srcB:{value:s.textures[1]},axisStep:{value:new Gt(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(r),e.render(n,l),c.material=h,e.setRenderTarget(s),e.render(n,l),c.material=d,e.setRenderTarget(r),e.render(n,l),d.uniforms.srcA.value=r.textures[0],d.uniforms.srcB.value=r.textures[1],d.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(s),e.render(n,l)}catch{return s.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,r.dispose(),u.dispose(),h.dispose(),d.dispose(),f.dispose()}return{weightA:s.textures[0],weightB:s.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){s.dispose()}}}const cc=`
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
};`;async function fc(e,t,a){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([cc],{type:"text/javascript"})),i=new Worker(o);return new Promise((s,r)=>{const f=()=>{a?.removeEventListener("abort",l),i.terminate(),URL.revokeObjectURL(o)},l=()=>{f(),r(new DOMException("Aborted","AbortError"))};if(a?.aborted){l();return}a?.addEventListener("abort",l,{once:!0}),i.onmessage=n=>{f(),s(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),s(null)},i.postMessage({urls:e,size:t})})}async function uc(e,t,a){const o=t*t*4,i=new Uint8Array(o*e.length),s=document.createElement("canvas");s.width=s.height=t;try{const r=s.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const l=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:a});if(!l.ok)throw new Error("material");const n=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(a.aborted||n.width!==t||n.height!==t)throw new Error("material size");r.drawImage(n,0,0),i.set(r.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{s.width=s.height=0}}async function hc(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=Ko.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),s=await fc(i,Pn,e)??await uc(i,Pn,e),r=new ti(s,Pn,Pn,Ko.length);return r.wrapS=r.wrapT=Rn,r.generateMipmaps=!0,r.minFilter=tn,r.magFilter=Vt,r.anisotropy=t,r.needsUpdate=!0,r}function dc(e,t,a,o){const i=e.domElement,s=new AbortController,{signal:r}=s,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Je(...o.dir).normalize()}};let l=!1,n=!1,c=null;function u(d){n||!d?.near?.texture||(c?.dispose(),c=lc(e,d.near.texture),f.scanWeightA.value=c?.weightA??null,f.scanWeightB.value=c?.weightB??null,f.scanWeightsReady.value=c?1:0)}u(t);async function h(){const d=setTimeout(()=>s.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await hc(r,m);if(n||r.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${Pn}x${Ko.length}`,a()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:f,updateAtlas(d){u(d)},consider(d){l||n||Math.abs(d.position.y)>260&&d.matrixWorld.elements[9]>.7||(l=!0,i.dataset.groundDetail="loading",h())},dispose(){n=!0,s.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,c?.dispose(),c=null,f.scanWeightA.value=null,f.scanWeightB.value=null,l&&delete i.dataset.groundDetail}}}const _s=`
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
`;async function pc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:a},o]=await Promise.all([Za(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:s,width:r,height:f,type:l}=new a().parse(i);if(r!==1024||f!==512||s.length!==4*r*f)return null;const n=new gn(s,r,f,ni,l);return n.colorSpace=oi,n.wrapS=Rn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=tn,n.magFilter=Vt,n.needsUpdate=!0,new In({side:la,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Re},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Vs(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function mc({skyScene:e,renderer:t,wake:a}){const o=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),i=t?.domElement;let s=0,r=null,f=null,l=null,n=null,c,u=!1;function h(){s++,r&&o.material===f&&(o.material=r),r=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function m(){if(!l){const x=n=new AbortController;c=setTimeout(()=>x.abort(),12e3),l=pc(x.signal).then(y=>y&&(u||x.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):f=y).catch(()=>null).finally(()=>clearTimeout(c))}return l}async function p(x,y=x){const b=r?.uniforms??o?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!Vs(x,y))return h(),!1;const M=++s,z=o.material,S=f||await m();if(!S||u||M!==s||i.dataset.aerial!=="active"||o.material!==z||!Vs(x,y))return!1;z!==S&&(r=z);const g=S.uniforms;return g.horizon.value.copy(r.uniforms?.horizon?.value??new Re(12374749)),g.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),g.targetAlt.value=x.alt*Math.PI/180,o.material=S,a?.(),!0}function v(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(c),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=l=n=null)}return{show:p,pause:h,dispose:v}}const Ns=[60,80],Zn=`smoothstep(${Ns[0]}.,${Ns[1]}.,length(blendView))`,Uo=new WeakMap;function Va(e){return Uo.has(e)||Uo.set(e,{value:0}),Uo.get(e)}function Ts(e,t=0){Va(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function gc(e,t,a,o,i){const s=new Map;function r(l){const n=t?.__neoTexCache?.near,c=l?.material;if(!n||c?.map!==n||!c.isMeshBasicMaterial||!c.transparent||!l.userData.siteBackdrop||s.has(l))return;const u=c.clone(),h=l.geometry.parameters,d=l.position,m=({position:p})=>new Je((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(o?11780828:a==="rain"?7702166:a==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,v){c.onBeforeCompile.call(this,p,v),p.uniforms.yardAerialRadius=Va(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Gt(1,h.height/h.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform float yardAerialRadius;
        varying vec3 blendView;
        ${o?`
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
          float eyeFar=${Zn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=u,s.set(l,()=>{l.material===u&&(l.material=c),u.dispose()})}for(const l of e.children)r(l);const f=l=>r(l.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const l of s.values())l();s.clear()}}const Zo=Math.PI/180,vc=2*Math.PI*6378137,xc=Math.atan(Math.sinh(Math.PI))/Zo,bc=19,yc=(e,t)=>(e%t+t)%t,Et=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function wc(e,t){const a=2**t;return{n:a,step:e.metres/a,x:e.x*a,y:e.y*a}}function Mc(e,t,a){const{c:o,s:i}=e;return[-t*o+a*i,-t*i-a*o]}function Na(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function kc(e,t){return Na(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Ta(e,t,[a,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[a,o],[a+i,o],[a+i,o+i],[a,o+i]]}}function Ws(e,t,a,o,i){const{x:s,y:r,n:f,step:l}=wc(e,t),n=o/l,c=Math.floor(s-n),u=Math.ceil(s+n),h=Math.max(0,Math.floor(r-n)),d=Math.min(f,Math.ceil(r+n)),m=u-c,p=d-h;if(m<1||p<1||m>f||m*p>i)return null;const v=(b,w)=>Mc(e,(b-s)*l,(r-w)*l),x=[];for(let b=h;b<d;b++)for(let w=c;w<u;w++){const M={z:t,x:yc(w,f),y:b},z=[v(w,b),v(w+1,b),v(w+1,b+1),v(w,b+1)];x.push(Ta({tile:M,col:w-c,row:b-h,inner:a,outer:o,corners:z},M,[0,0,1]))}const y={z:t,columns:m,rows:p,metresPerTile:l,west:(c-s)*l,north:(r-h)*l,corners:[v(c,h),v(u,h),v(u,d),v(c,d)]};return{cells:x,bounds:y}}function Sc(e={}){const{origin:t,offset:a=[0,0],bearing:o=180,nearRadius:i=170,farRadius:s=920,farZoom:r=16,maxTiles:f=74}=e||{},{longitude:l,latitude:n}=t||{};if(!Array.isArray(a)||a.length!==2||![l,n,o,i,s,...a].every(Number.isFinite)||Math.abs(l)>180||Math.abs(n)>xc||!(i>0&&s>i)||![16,17].includes(r)||!Number.isSafeInteger(f)||f<0)return Et("invalid");const c=n*Zo,u=o%360*Zo,h=vc*Math.cos(c),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+a[0]/h,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-a[1]/h};if(Math.abs(a[0])>h/2||s>=h/2||d.y-s/h<0||d.y+s/h>1)return Et("extent");const m=Ws(d,bc,0,i,f);if(!m)return Et("budget");const p=m.cells;for(let v=r;v>=16;v--){const x=Ws(d,v,i,s,f-p.length);if(!x)continue;const y=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:s,farZoom:v,near:p,far:y,nearGrid:m.bounds,farGrid:x.bounds,tiles:[...p,...y].map(b=>b.tile)}}return Et("budget")}function zc(e,t){if(e?.mode!=="aerial")return Et(e?.reason||"invalid");const a=t?.tiles;if(!Array.isArray(a)||a.length!==e.tiles.length)return Et("incomplete");const o=[...e.near,...e.far],i=[];for(let s=0;s<o.length;s++){const r=o[s],f=a[s];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Et("missing");if(!Na(r.tile,f.tile))return Et("mismatch");const l=kc(r.tile,f.source);if(!l)return Et("mismatch");i.push(Ta(r,f.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function Cc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Ac({z:e,x:t,y:a}){const o=Cc(e);if(![t,a].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:a}}const Dt=({z:e,x:t,y:a})=>[e,a,t].join("/"),Ln=({z:e,x:t,y:a})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(a/2)});function ho(e){try{e?.close()}catch{return!1}}async function jc(e,t,a,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),s=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(s))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await i.blob();if(o.aborted||!(r?.size>=1024))return null;const f=await a(r,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(ho(f),null):f}function Uc(e,t,a){return new Promise(o=>{const i=new AbortController;let s=!1;function r(n){if(s){ho(n);return}s=!0,clearTimeout(l),a.delete(f),o(n)}function f(){r(null),i.abort()}const l=setTimeout(f,t.timeoutMs);a.add(f),jc(e,t.fetchImpl,t.decode,i.signal).then(r,()=>r(null))})}function Pc(e,t,a){a.users++;const o=e.z!==t.z,i=a.image.width/(o?2:1),s=a.image.height/(o?2:1);let r=!1;return{tile:e,source:t,sw:i,sh:s,sx:o?e.x%2*i:0,sy:o?e.y%2*s:0,get bitmap(){return r?null:a.image},release(){r||(r=!0,--a.users===0&&(ho(a.image),a.image=null))}}}function Bc({urlFor:e,fetchImpl:t,decode:a=s=>globalThis.createImageBitmap(s),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const s={fetchImpl:t,decode:a,timeoutMs:o},r=new Set;let f=0;function l(){for(;f<i&&r.size;){const h=r.values().next().value;r.delete(h),h()}}function n(h,d){return new Promise((m,p)=>{function v(){r.delete(x),m(null)}function x(){d.delete(v),f++,h().then(m,p).finally(()=>{f--,l()})}r.add(x),d.add(v),l()})}async function c(h,{signal:d,requireComplete:m=!1}={}){const p=Array.from(h,Ac),v=new Set;let x=!1;const y=new Map,b=new Map,w=()=>{for(const k of v)k();v.clear()};function M(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||d?.aborted)return null;let j;try{j=e({...k,path:Dt(k)})}catch{return null}if(!j)return null;for(let U=0;U<C&&!x&&!d?.aborted;U++){const A=await Uc(j,s,v);if(A)return{image:A,users:0}}return null}async function S(k){const C=Ln(k),j=Dt(C);return y.has(j)||y.set(j,n(()=>z(C,1),v).then(U=>(b.set(j,U),U))),y.get(j)}async function g(k,C,j=!1){const U=[];for(const B of k){const N=Dt(B);b.has(N)||(b.set(N,null),U.push(B))}let A=0;async function D(){for(;A<U.length&&!x&&!d?.aborted;){const B=U[A++],N=await n(()=>z(B,C),v);b.set(Dt(B),N),j&&!N&&!x&&!d?.aborted&&(!B.z||!await S(B))&&(x=!0,w())}}await Promise.all(Array.from({length:Math.min(i,U.length)},D)),M()}M(),d?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(Dt)),C=m&&!p.some(A=>A.z>0&&k.has(Dt(Ln(A))));if(await g(p,3,C),x)return{tiles:p.map(()=>null),release(){}};const j=p.filter(A=>A.z>0&&!b.get(Dt(A)));j.length&&await g(j.map(Ln),1),M();const U=p.map(A=>{const D=b.get(Dt(A))||!A.z?A:Ln(A),B=b.get(Dt(D));return B?Pc(A,D,B):null});return{tiles:U,release(){for(const A of U)A?.release()}}}finally{d?.removeEventListener("abort",w);for(const k of b.values())k&&!k.users&&ho(k.image);b.clear()}}async function u(h,d){return(await c([h],d)).tiles[0]}return{loadTile:u,loadTiles:c}}const Rc=Bc({urlFor:({path:e})=>ji({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),ln=256;function _n(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Ic(e){const t=[];function a(){e?.removeEventListener("abort",a);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:a}}function Dc(e,t,a,o=.35){const i=new Uint8ClampedArray(e),s=t*4,r=1+4*o;for(let f=1;f<a-1;f++)for(let l=1;l<t-1;l++){const n=f*s+l*4;for(let c=0;c<3;c++){const u=n+c;e[u]=r*i[u]-o*(i[u-4]+i[u+4]+i[u-s]+i[u+s])}}return e}function Os(e,t,a,o,[i,s],r,f=!1){const l=document.createElement("canvas");l.width=e.columns*ln,l.height=e.rows*ln;try{const n=l.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:m,row:p}=t[d],{bitmap:v,sx:x,sy:y,sw:b,sh:w}=a[o+d];n.drawImage(v,x,y,b,w,m*ln,p*ln,ln,ln)}if(f){const d=n.getImageData(0,0,l.width,l.height);Dc(d.data,l.width,l.height),n.putImageData(d,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const c=new ro(l);r.push(c),c.colorSpace=lo,c.flipY=!1;const u=e.west+i,h=e.north+s;return{texture:c,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(n){throw l.width=l.height=0,n}}async function Fc({pin:e,offset:t=[0,0],bearing:a=180,signal:o}={}){if(_n(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Sc({origin:e,offset:t,bearing:a,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const s=[...t],{textures:r,dispose:f}=Ic(o);let l,n=!1;try{l=await Rc.loadTiles(i.tiles,{signal:o,requireComplete:!0}),_n(o);const c=zc(i,l);if(c.mode!=="aerial")return null;const u=Os(c.nearGrid,c.near,l.tiles,0,s,r,!0),h=Os(c.farGrid,c.far,l.tiles,c.near.length,s,r);return _n(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:h,dispose:f}}catch(c){if(_n(o),c?.name==="AbortError")throw c;return null}finally{l?.release(),n||f()}}const Gs=3;function Ec({radius:e=50,w:t,d:a,offset:o=[0,0],bearing:i=180}){if(![e,t,a,i,...o].every(Number.isFinite)||o.length!==2||t<=0||a<=0||e<40||e>70)throw Error("invalid geometry");const s=i*Math.PI/180;return{radius:e,inner:e-Gs,outer:e+Gs,x:t/2,z:a/2,c:Math.cos(s),s:Math.sin(s),east:o[0],north:o[1]}}function Lc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const a=!!(e.near||e.far),o=a?e.near:e,i=a?e.far:e;for(const s of[o,i]){const r=s?.texture?.image;if(!s?.texture?.isTexture||s.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![s.east,s.north,s.west,s.south].every(Number.isFinite)||s.east<=s.west||s.north<=s.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function _c(e,{near:t,far:a}){const o=i=>new us(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Gt(e.x,e.z)},blendGrid:{value:new us(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(a)},blendRange:{value:new Gt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:a.texture}}}function Vn(e,t,a){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+a)}function Vc(e,t,a){const o=e.clone(),i=!!a.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(s,r){if(e.onBeforeCompile.call(this,s,r),Object.assign(s.uniforms,a),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Vn(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?_s:""}
   `+Vn(s.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Zn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Vn(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Zn});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?_s:""}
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
  `+Vn(s.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Zn};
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
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(sampleBlend).rgb,fBlend);
     ${i?`
     // 건물 주변 150m 안에서만 7종 실사 디테일 밝기 결을 얹고, 150m 밖 원경은 지금 그대로 둔다(사장님 2026-12-18 1번 안).
     float radial150=1.-smoothstep(136.,150.,length(enBlend-blendGrid.zw));
     float viewFade=1.-smoothstep(165.,245.,length(blendView));
     float nearWeight=fBlend*detailBlend*radial150*viewFade;
     if(scanReady>.5 && nearWeight>.004){
      vec3 photoSrgb=linearToOutputTexel(vec4(sampleBlend.rgb,1.)).rgb;
      vec2 landHint=${t==="ground"&&s.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":t==="cover"&&s.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      float grain=computeGroundGrain(enBlend,uvN,photoSrgb,landHint);
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},o}function Nc({ground:e,group:t,options:a,atlas:o,detail:i,verify:s}){const r=Ec(a);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Lc(o,r),l=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Je(.49,.72,.49)}}:null,n={..._c(r,f),...l,...i?.uniforms},c=[],u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:v,mat:x}of c)p.material===x&&(p===e&&(v.map=x.map),p.material=v),x.dispose()}}function m(p,v){const{material:x}=p;if(Array.isArray(x)||p.isInstancedMesh)throw Error("unsupported surface");const y=Vc(x,v,n);c.push({mesh:p,material:x,mat:y})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const v=p.geometry.attributes;if(v.roadInfo)m(p,"road");else if(v.parking)m(p,"parking");else{if(v.edge)return;v.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof s!="function"||s()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,v,x,...y){u?.call(this,p,v,x,...y),i.consider(x)}),{restore:d}}catch(p){throw d(),p}}function Tc(e,t,a){const o=e.getContext();if(o.isContextLost())return!1;for(let c=0;;c++){const u=o.getError();if(u===o.NO_ERROR)break;if(c>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new ra(2,2),s=e.getRenderTarget(),r=e.debug,f=r.onShaderError,l=r.checkShaderErrors;let n=!0;try{return r.onShaderError=()=>{n=!1},r.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,a),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(s),r.checkShaderErrors=l,r.onShaderError=f,i.dispose()}}function Nn(e=180){const o=Math.PI/180,i=(135-e)*o,s=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*s,Math.sin(46.2*o),-Math.cos(i)*s]}}function Wc(e){return(e.buildings||[]).filter(a=>Number(a.height)>=40).length>=3||!e.buildings?.length?40:50}const Tn=new WeakMap;function Oc(e,t,a){let o=Tn.get(e);if(o?.key!==t){o?.controller.abort();const s=new AbortController,r=setTimeout(()=>s.abort(),3e4),f=Fc({...a,signal:s.signal}).catch(()=>null).finally(()=>clearTimeout(r));o={key:t,controller:s,pending:f},Tn.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||Tn.get(e)!==o||(Tn.delete(e),o.controller.abort())}}}function Gc({scene:e,skyScene:t,camera:a,renderer:o,w:i,d:s},r,f){const l=o.domElement;let n,c,u,h,d,m=0;function p(g){!l?.dataset||l.dataset.aerial===g||(l.dataset.aerial=g,l.dispatchEvent(new Event("neo-aerial")))}function v(){d?.dispose(),d=null,n?.release(),n=null}let x;function y(g,k,C,j,U){try{g.nature=sc({...k,w:i,d:s,level:C.level,atlas:U,renderer:o,sun:j,layout:C}),g.nature&&e.add(g.nature.group)}catch{g.nature?.dispose(),g.nature=null}try{const A=Ql({...k,nearPoles:g.nature?.poleEnds,w:i,d:s,level:C.level,atlas:U,renderer:o,sun:j});A&&(A.group.name="site-horizon-belt",e.add(A.group),g.horizon=A)}catch{g.horizon=null}}function b(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function w(g,k){b(),!(!g?.data||!k||g.regional||c)&&(x={},y(x,g,k,g.sun))}function M(){b(),++m,Ts(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function z(){M(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const g=n;n=null,g&&queueMicrotask(g.release)}function S(g,k,C){b();const{pin:j,offset:U=[0,0],bearing:A=180,data:D}=g;if(!k||!D||!j||g.regional||!vs(globalThis.location)){z(),w(g,k);return}if(u===g){w(g,k),p("fallback");return}u=null;const B=[j.latitude,j.longitude,...U].join("/"),N=++m;B!==n?.key&&(v(),n=Oc(l,B,{pin:j,offset:U,bearing:A})),p("loading"),n.pending.then(T=>{if(N===m){try{if(!T||!vs(globalThis.location)){u=g,v(),w(g,k),p("fallback"),f();return}const L=o.capabilities.getMaxAnisotropy?.()||1;for(const Z of[T.near?.texture,T.far?.texture])Z&&Z.anisotropy!==L&&(Z.anisotropy=L,Z.needsUpdate=!0);const V={w:i,d:s,bearing:A,offset:U,radius:Wc(D)},_=!g.day||g.day==="now"?Nn(A):g.sun;d?d.updateAtlas?.(T):d=dc(o,T,f,_?.dir?_:Nn(A)),_?.dir&&d.uniforms.scanLight.value.set(..._.dir).normalize(),c={layer:Nc({ground:r,group:k.group,options:V,atlas:T,detail:d,verify:()=>Tc(o,e,a)}),layout:k},y(c,g,k,_,T),k.setAerial(!0,T),Ts(e,V.radius),(!g.day||g.day==="now")&&C(Nn(A)),p("active"),h??=mc({skyScene:t,renderer:o,wake:f}),h.show(Nn(A),g).catch(()=>h?.pause())}catch{const L=!!c;z(),u=g,L&&C(g.sun),w(g,k),p("fallback")}f()}})}return{pause:M,show:S,showVector:w,dispose:z}}const Bn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Hs={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Hc(e,t){const a=new AbortController,{signal:o}=a,i={url:e,texture:null,dispose(){a.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async s=>{if(!s.ok||o.aborted)return;const r=await s.blob();if(o.aborted)return;const f=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const l=new ri(f);l.flipY=!1,l.colorSpace=lo,l.wrapS=Rn,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const Po={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function qc(e){return()=>(e=e*16807%2147483647)/2147483647}function Xc(e){const t=Uint8Array.from({length:16384},()=>e()*256),a=new gn(t,128,128,sa);return a.wrapS=a.wrapT=Rn,a.generateMipmaps=!0,a.magFilter=Vt,a.minFilter=tn,a.needsUpdate=!0,a}const Wa=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Yc({profile:e,weather:t,night:a,season:o,mapped:i,grain:s,haze:r,horizon:f,lightDir:l,join:n}){return new In({side:la,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:f},night:{value:a},cover:{value:e.clouds},lightDir:{value:l},sky:{value:a?new Re(529970):new Re(o.sky).lerp(r.value,e.clouds*.83)},autumn:{value:o===Bn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Wa}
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
      }`})}function $c(e,t,a,o){const i=e.material,s=e.material=i.clone();return s.blending=ai,s.blendSrcAlpha=ii,s.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",s.onBeforeCompile=function(r,f){i.onBeforeCompile.call(this,r,f),r.uniforms.siteJoin=t,r.uniforms.siteGrain=a,r.uniforms.siteSnow={value:o},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=s.map,e.material=i,s.dispose()}}function Kc({w:e,d:t,h:a,size:o,weather:i,night:s,grain:r,haze:f,time:l}){const n=new dt(new pn(o*14,o*14),new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:f,time:l,height:{value:a},size:{value:o},halfSize:{value:new Gt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:s}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Wa}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Zc({size:e,w:t,d:a,h:o,weather:i,random:s,time:r,renderer:f,night:l}){const n=i==="snow",c=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),h=new Float32Array(u*c*3);for(let v=0;v<u;v++){const x=v*c*3;h[x]=s()-.5,h[x+1]=s(),h[x+2]=s()-.5,n||h.copyWithin(x+3,x,x+3)}const d=new kt;d.setAttribute("position",new vn(h,3));const m=new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:n},night:{value:l},size:{value:e},room:{value:new Je(t/2+.35,o+.45,a/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new li(d,m):new ci(d,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,a/2),p.renderOrder=6,p.frustumCulled=!1,p}function Jc(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,s=e()*2*Math.PI,r=Math.round(48+i*Math.cos(s)),f=Math.round(48+i*Math.sin(s)),l=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let c=-2;c<=2;c++)n*n+c*c>2||t.set([l,l,l,255],((f+n)*96+r+c)*4)}const a=new gn(t,96,96);return a.generateMipmaps=!0,a.magFilter=Vt,a.minFilter=tn,a.needsUpdate=!0,a}function Qc({group:e,w:t,d:a,size:o,season:i,random:s,weather:r},f,l){const n=ca.clamp(o*.5,10,19)+6.5,c=i===Bn.winter;for(const u of[-1,0,1]){const h=new xn;h.name="site-trees",h.position.set(t/2+u*(t/2+n),0,u?a/2:a+n),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?a:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new fn(new Eo(.64,1,1,6),new Qt({color:6508610}),m*9),v=new fn(new Eo(1,1,.085,16),new Qt({color:r==="snow"?14213869:6577746}),m),x=new fn(new pn,new Qt({map:l,alphaTest:.43,side:nn}),m*99),y=new fn(new pn(5,5),new In({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);y.renderOrder=2,h.add(p,v,x,y);const b=new ns,w=new Je(0,1,0),M=new Re,z=(S,g,k,C)=>{const j=k.clone().sub(g);b.position.lerpVectors(g,k,.5),b.scale.set(C,j.length(),C),b.quaternion.setFromUnitVectors(w,j.normalize()),b.updateMatrix(),p.setMatrixAt(S,b.matrix)};for(let S=0;S<m;S++){const g=d*((S+.38+s()*.24)/m-.5),k=s()*3.1,C=3.9+s()*2.7,j=new Je(g,0,k),U=i.leaves[(S+u+1)%i.leaves.length];b.position.set(g,.043,k),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),v.setMatrixAt(S,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),y.setMatrixAt(S,b.matrix),z(9*S,j,new Je(g,C*.93,k),C*.018);for(let A=0;A<9;A++){const D=A*2.4+g,B=.45+A*.062,N=C*(c?(1-B)*.29:(1-B)*.41),T=new Je(g+N*Math.cos(D),C*B,k+N*Math.sin(D));A<8&&z(9*S+A+1,new Je(g,C*(B-.21),k),T,C*.006);for(let L=0;L<11;L++){b.position.copy(T),b.position.x+=(s()-.5)*1.5,b.position.z+=(s()-.5)*1.5,b.position.y+=s()*.55,b.rotation.set((s()-.5)*2,L*1.76,s()-.5);const V=C*(.19+s()*.13)*(c?1.3-B*.84:1);b.scale.set(V,V*(c?.75:1),1),b.updateMatrix();const _=S*99+A*11+L;x.setMatrixAt(_,b.matrix),M.setHex(U).multiplyScalar(.69+s()*.46+B*.31),r==="snow"&&M.lerp(new Re(15134450),L%3===0?.47:.12),x.setColorAt(_,M)}}}}}function ef({scene:e,skyScene:t,camera:a,renderer:o,w:i,d:s,h:r,sun:f,sunRoof:l}){const n=e.userData.__neoBounds?.topH||r||4,c=Math.max(i,s,n,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let v=null,x=0,y=null;function b(){y?.dispose(),y=null}function w(){if(!v)return;const{group:S,sky:g,original:k,lights:C,grain:j,foliage:U}=v;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),m&&(m.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:A,color:D,intensity:B}of C)A.color.copy(D),A.intensity=B;S.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),g?.dispose(),j.value.dispose(),U?.dispose(),v=null}function M(S){if(!v)return!1;const{animated:g,original:k,sky:C,sides:j}=v,U=y?.texture,A=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),a){const D=a.position,B=D.x-i/2,N=D.z-s/2,T=Math.hypot(B,D.y-n*.4,N);if(k.resetPaving&&!v.mapped&&(v.join.value=Math.min(.087,Math.abs(D.y)/(c*5.75))),o&&v.darkMap){const L=ca.smoothstep(T/c,3,13);o.toneMappingExposure=k.exposure*(.235+.067*L)}e.fog.near=Math.max(c*.06,T-c*.89),e.fog.far=e.fog.near+v.range*Math.max(c,v.minSpan);for(const{line:L,side:V}of j)L.visible=D.y>n+9||(V?V*B:N)<Math.hypot(B,N)*.25}if(g){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(D-x)/1e3)),x=D}return g||!!A}function z(S){if(w(),!S){y&&queueMicrotask(()=>{v||b()});return}const{weather:g="clear",night:k=!1,mapped:C=!1}=S,j=Object.hasOwn(Po,g)?Po[g]:Po.clear,U=Object.hasOwn(Bn,S.season)?Bn[S.season]:Bn.summer,A=qc(32873),D=(g==="rain"||g==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},N=[f,l].filter(Boolean).map(se=>({light:se,color:se.color.clone(),intensity:se.intensity})),T=f?f.position.clone().sub(f.target.position).normalize():new Je(.5,.8,-.3).normalize(),L=new xn,V=[];L.name="site-atmosphere";const _={value:Xc(A)},q={value:new Re(pa(g,k))},Z=q.value.clone();if(!C&&g!=="fog"){const se=k?g==="snow"?6385798:2635592:g==="rain"?5002847:g==="snow"?14017002:9145999;Z.lerp(new Re(se),.89)}const he={value:0};!C&&g!=="fog"&&u&&d?.isMeshBasicMaterial&&a&&(B.resetPaving=$c(h,he,_,g==="snow"));const ue={size:c,w:i,d:s,h:n,season:U,profile:j,weather:g,night:k,mapped:C,group:L,renderer:o,random:A,time:p,grain:_,haze:q,horizon:Z,lightDir:T,join:he},fe=u?Yc(ue):null,ke=fe&&!k&&!C&&g!=="fog"&&g!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Hs,S.season)?Hs[S.season]:null;(y?.url||null)!==ke&&(b(),ke&&(y=Hc(ke,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const Me=C||ke?null:Jc(A),le=S.data?.distantBuildings?.length?g==="clear"?91:104:42;v={original:B,group:L,sky:fe,mapped:C,darkMap:k&&C,grain:_,foliage:Me,lights:N,sides:V,join:he,range:j.range,animated:D,minSpan:g==="fog"?10:C?le:17},u&&(u.material=fe),e.fog=new si(Z,0,c*j.range),o&&(o.toneMappingExposure=B.exposure*(k?.205:g==="rain"?.73:1)),v.relight=()=>{f&&T.copy(f.position).sub(f.target.position).normalize();for(const{light:se}of N)se.intensity*=k?.52:j.sunlight,se.color.lerp(new Re(k?9418736:U.sun),k?1:.55)},v.relight(),d&&h.material.color.multiply(new Re(k?11780828:g==="rain"?7702166:g==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:j.sunlight),Me&&Qc(ue,V,Me);const je=[];if(k){const se=Math.max(9,Math.min(35,c*.86)),W=new hs(16766639,se*se*3.42,se*3.6,2);W.position.set(i*.72,n*1.45,-se);const E=new hs(9812976,se*se*1.9,se*3.6,2);E.position.set(-se*1.1,n*1.55,s*.91),C&&(W.position.set(i*.76+se*.25,n*1.6,-se*.8),E.position.set(-se*.76,n*1.68,s+se*.63),W.intensity*=1.58,E.intensity*=2.12),je.push(W,E),L.add(W,E)}C&&(B.resetPaving=gc(e,o,g,k,je)),(g==="rain"||g==="snow")&&L.add(Kc(ue)),(g==="rain"||g==="snow")&&L.add(Zc(ue)),L.traverse(se=>{se.userData.siteBackdrop=!0,se.userData.__noGtao=!0}),e.add(L),x=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>v?.relight(),get grain(){return v?.grain.value},dispose(){w(),b()}}}function tf([e,t,a,o],i,s,r){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),l=(f(e,t)+f(o,a))/2,n=Math.min(8,Math.max(1,Math.round(l/7))),c=Math.max(1,Math.round((f(e,o)+f(t,a))/3)),u=8,h=(m,p,v,x,y)=>[m[0]+v*(p[0]-m[0]),m[1]+x,m[2]+v*(p[2]-m[2]),y,v*n,-3,m[6]],d=[];for(let m=0;m<n;m++){const p=(m+.5)/n,v=h(e,t,p,0,0),x=h(o,a,p,0,c);let y,b;for(let w=0;w<=u;w++){const M=(m+w/u)/n,z=i*(1-(2*w/u-1)**2),S=h(e,t,M,z,0),g=h(o,a,M,z,c);w&&(s(y,S,g,b),d.push([y,v,S],[b,g,x])),y=S,b=g}}r(d)}function nf(e,t){let a=1/0,o;for(let i=0;i<e.length;i++){const s=e.at(i-1),r=e[i],f=r[0]-s[0],l=r[1]-s[1],n=Math.hypot(f,l);if(n<3)continue;const c=-l/n,u=f/n,h=(s[0]+r[0])/2,d=(s[1]+r[1])/2,m=p=>{p<a&&(a=p,o={a:s,b:r,i,x:h,z:d,nx:c,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,v,x,y,b]of t){if(Math.abs(h-p)>80+Math.abs(x)||Math.abs(d-v)>80+Math.abs(y))continue;const w=Math.min(1,Math.max(0,((h-p)*x+(d-v)*y)*b)),M=p+w*x-h,z=v+w*y-d,S=Math.hypot(M,z),g=(c*M+u*z)/S;S<70&&g>.45&&m(S+14*(1-g)-Math.min(20,n)*.28)}}return o}function of(e,t){const a=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let s=1;s<i.length;s++){const[r,f]=i[s-1],l=i[s][0]-r,n=i[s][1]-f,c=l*l+n*n;if(c>.01&&a.push([r,f,l,n,1/c]),a.length>=1200)return a}}return a}const st=[255,255,255],Wn=[32,34,39],qs=[102,46,145],sf=[155,203,58],Zt=[11,66,130],Ft=[255,194,23],af=[0,109,86],Bo=[203,39,47],rf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,st,qs,1.05,[[0,.16,qs],[.84,.16,sf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],st,1.02,[[0,.1,Zt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,st,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,af],[.67,.26,Bo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Wn,Ft,1,[[.89,.11,Ft]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Ft,Zt,1.08,[[0,.15,Zt],[.85,.15,Zt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Bo,st,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Ft,st,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Zt,st,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Wn,Ft,1,[[.86,.14,Ft]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],st,1,[[.88,.12,Bo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Wn,Ft,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Wn,st,1.08,[[.93,.07,Ft]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],st,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],st,1.12,[[0,.12,Ft]],"left"],["bank",/^신한은행/,[18,75,173],st,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],st,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],st,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,st,Zt,1,[[0,.085,Zt]],"center"]],Xs=e=>"rgb("+e.join(",")+")";function lf(e,t){for(const[a,o,i,s,r,f,l]of rf){if(t!==a&&!(t==="store"&&a==="convenience"))continue;const n=o.exec(e);if(!n)continue;const c=e.slice(n[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:n[0],branch:c,board:i,letter:s,height:r,stripes:f,layout:l}}}function cf(e,t,a,o){const{title:i,branch:s,board:r,letter:f,stripes:l,layout:n}=t,c=(p,v,x,y,b)=>{e.fillStyle=Xs(p),e.fillRect(v,x,y,b)};c(r,0,0,a,o);for(const[p,v,x]of l)c(x,0,o*p,a,o*v);const u=n==="left",h=n==="plate",d=s?.54:h?.79:.84,m=u?a*.08:s?a*.36:a*.5;h&&c(st,.08*a,0,.84*a,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Xs(f),e.fillText(i,m,o*.51,a*d),s&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(s,a*.89,o*.54,a*.245))}function Ys(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function ff({a:e,b:t,nx:a,nz:o,height:i,levels:s,base:r=0,owner:f,shops:l,project:n},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/s;if(!Number.isInteger(s)||s<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const m of l){const{name:p,kind:v,floor:x=1}=m;if(!Number.isInteger(x)||x<1||x>s||typeof p!="string"||!p.trim())continue;d.has(x)||d.set(x,new Map);let y=1/0;if(n&&m.point?.every(Number.isFinite)){const[b,w]=n(m.point);y=(b-e[0])*o-(w-e[1])*a}d.get(x).set(p,{name:p,kind:v,along:y})}for(const[m,p]of d){const v=m>1,x=.86*u/p.size;let y=0;const b=[...p.values()];n&&b.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of b){const z=v?null:lf(w,M),S=v?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),g=r+(v?(m-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(y+++.5)/p.size;c.push({profile:z,owner:f,name:w,kind:M,glass:v,nx:a,nz:o,y:g,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+a*.065,z:e[1]+(t[1]-e[1])*k+o*.065})}}}function uf(e,{profile:t,name:a,kind:o,glass:i,w:s,h:r},f,l,n,c){if(e.save(),e.translate(f,l),e.scale(n/s,c/r),t){cf(e,t,s,r),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&s>2*r?r:0;i||(e.fillStyle=Ys(o),e.fillRect(0,0,s,r),e.fillStyle="#ffffff25",e.fillRect(0,0,s,.06*r),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,r),e.font="bold "+.75*r+"px sans-serif",e.fillStyle=Ys(o),e.fillText("약",u/2,r/2)));const h=(s-u)*.89,d=(s+u)/2;e.font="bold "+.68*r+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=r*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(a,d,r/2,h)),e.fillText(a,d,r/2,h),e.restore()}const On=()=>{};function hf(e,t){if(!globalThis.document||!t?.length)return On;const a=[];for(const b of t)b.shops?.length&&ff(b,a);if(!a.length)return On;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(a.length/6)),s=Math.ceil(a.length/i),r=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/s));if(f<10)return On;o.width=i*r,o.height=s*f;const l=o.getContext("2d");if(!l)return On;l.textAlign="center",l.textBaseline="middle";const n=[],c=[],u=[];a.forEach((b,w)=>{const{x:M,y:z,z:S,nx:g,nz:k,w:C,h:j}=b,U=w%i*r+3,A=Math.floor(w/i)*f+3;uf(l,b,U,A,r-6,f-6);for(const[B,N]of[[0,0],[1,0],[1,1],[0,1]]){const T=(B-.5)*C;n.push(M+k*T,z+(N-.5)*j,S-g*T),c.push((U+(e.scale.x<0?1-B:B)*(r-6))/o.width,1-(A+(1-N)*(f-6))/o.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const h=new kt;h.setAttribute("position",new Ye(n,3)),h.setAttribute("uv",new Ye(c,2)),h.setIndex(u);const d=new ro(o);d.colorSpace=lo,d.anisotropy=4;const m=new es({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new dt(h,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let v=!1;function x(){if(v)return;let b=0;const w=h.index;for(let M=0;M<a.length;M++)a[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),b),b+=6);w.needsUpdate=!0,h.setDrawRange(0,b),p.visible=b>0}x();function y(){v||(v=!0,e.remove(p),h.dispose(),m.dispose(),d.dispose())}return y.sync=x,y}function df(e,t,a){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(l,n)=>Math.hypot(l[0]-n[0],l[1]-n[1]),i=e.map((l,n)=>o(l,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let l=0;l<4;l++){const[n,c]=e[l],u=e[(l+1)%4],h=e[(l+3)%4];if(Math.abs((u[0]-n)*(h[0]-n)+(u[1]-c)*(h[1]-c))>.08*i[l]*i[(l+3)%4])return null}const s=i[0]<i[1]?0:1,r=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:s,rise:Math.min(r,a*(t>=9?.3:.28),i[s]*f)}}function $s(e,t,a){let o=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[r,f]=e[i],[l,n]=e[s];f>a!=n>a&&t<(l-r)*(a-f)/(n-f)+r&&(o=!o)}return o}function pf({points:e,holes:t=[]},a){let o=1/0,i=-1/0,s=1/0,r=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),s=Math.min(s,M),r=Math.max(r,M);let f=0,l=0,n=0,c=0,u=0,h=0,d=0,m=0,p=0,v=0,x=0,y=0,b;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,S=s+(r-s)*M/8;if(!$s(e,z,S)||t.some(A=>$s(A,z,S)))continue;u++;const g=w>=3&&w<=5&&M>=3&&M<=5;g&&h++;const k=a(z,S);if(!k)continue;const[C,j,U]=k;if(!(Math.max(C,j,U)<38)){if(j>C*1.2&&j>U*1.2){g&&d++,m++,p+=C,v+=j,x+=U,y+=C*C+j*j+U*U,ArrayBuffer.isView(k)&&(b??=new Map,b.has(k.buffer)||b.set(k.buffer,new Set),b.get(k.buffer).add(k.byteOffset));continue}l+=C,n+=j,c+=U,f++}}if(m>=16&&m>=.82*u&&h>=4&&d>=.75*h&&(!b||[...b.values()].some(w=>w.size>=12))){const w=p/m,M=v/m,z=x/m;if(y/m-w*w-M*M-z*z<=432)return new Re().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Re().setRGB(l/(255*f),n/(255*f),c/(255*f),"srgb")}function Ks(e){if(!e)return null;try{return mf(e)}catch{return null}}function mf({texture:e,west:t,east:a,north:o,south:i}){const s=document.createElement("canvas");s.width=s.height=512;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(e.image,0,0,512,512);const f=r.getImageData(0,0,512,512).data;return s.width=s.height=0,(l,n)=>{const c=Math.floor((l-t)*512/(a-t)),u=Math.floor((o-n)*512/(o-i)),h=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function gf(e,t){let a;if(t){const o=Ks(t.near),i=Ks(t.far);(o||i)&&(a=(s,r)=>o?.(s,r)??i?.(s,r))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const s of o.parts){if(!s.roof)continue;const{block:r,end:f,original:l}=s.roof,n=a&&pf(r,a),c=n?l.clone().lerp(n,.87):l;for(let u=s.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function vf(e,t,a,o,i,s,r){const f=i-a,l=r-o;let[n,c]=e.at(-1);for(const[u,h]of e){const d=u-n,m=h-c,p=f*m-l*d;if(Math.abs(p)>1e-8){const v=((n-a)*m-(c-o)*d)/p;if(v>0&&v<1&&1.2+v*(s-1.2)<t+.25){const x=((n-a)*l-(c-o)*f)/p;if(x>=0&&x<=1)return!0}}n=u,c=h}return!1}function Zs({mesh:e,parts:t},a,o,i,s,r){let f=!1,l=0;for(const h of t){const d=r||!a.some(([m,p])=>h.rings.some(v=>vf(v,h.H,m,p,o,i,s)));d&&l++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=l>0,!l)return!0;const n=e.geometry;if(l===t.length&&!n.index)return!0;if(!n.index){const h=n.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);n.setIndex(new vn(d,1).setUsage(fi))}const c=n.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)c.array[u++]=d;return c.needsUpdate=!0,n.setDrawRange(0,u),!0}const Js=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function xf(e){const t=new Map,a=[];function o(i,s,r){const f=i,l=s==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),c=s==="raemian2021"?384:128;n.width=l?c:512,n.height=l?512:c;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new ro(n);d.colorSpace=lo,d.anisotropy=4;const m=new es({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Js.has(s)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const v=s==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*v,y=p.naturalHeight*v;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-x/2,-y/2,x,y),l){const b=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=s,d.needsUpdate=!0,e?.()},p.src=Js.get(s),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,s,r,f,l,n,c,u,h){if(!globalThis.document||!r)return;const d=Math.hypot(n,c);if(so(d)<6)return;const m=h?.mark,p=o(r,m,h?.inverse);if(!p)return;const v=m==="ipark2021"?4:m==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,y=u*(h?.signHeight??.78),b=Math.min(d*(2-2*x-.09),v===4?2.3:m?7.6:9.6,(u-y-.55)*2/v);if(b<=0)return;const w=new dt(new pn(b,b*v),p);w.name="단지 외벽 · "+r,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*x-c*.07/d,y+(s.base||0),l+c*x+n*.07/d),w.rotation.y=-Math.atan2(c,n),w.scale.x=-1,a.push({owner:s,mesh:w}),i.add(w)},show(i){for(const{mesh:s,owner:r}of a)s.visible=r.mesh.visible;for(const s of t.values())s.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const bf=900,Gn=.72,Qs=12;function yf(e){const t=e.length,a=e.map(([f,l],n)=>{const[c,u]=e[(n+1)%t],h=Math.hypot(c-f,u-l);return{x:f,z:l,l:h,dx:(c-f)/h,dz:(u-l)/h}});let o=1/0,i=1;const s=[];for(let f=0;f<t;f++){const l=a.at(f-1),n=a[f],c=1+l.dx*n.dx+l.dz*n.dz;if(c<.22)return null;const u=(l.dz+n.dz)/c,h=-(l.dx+n.dx)/c;i=Math.max(i,Math.hypot(u,h)),s.push([u,h]);for(const d of a){if(d===l||d===n)continue;const m=n.x-d.x,p=n.z-d.z,v=Math.max(0,Math.min(d.l,m*d.dx+p*d.dz));o=Math.min(o,Math.hypot(m-v*d.dx,p-v*d.dz))}}const r=Math.min(.26,.41*o/i);return r>=.075?{edges:a,inner:s.map(([f,l],n)=>[a[n].x+r*f,a[n].z+r*l])}:null}function wf(e){const t=e.reduce((r,f)=>r+f.x,0)/e.length,a=e.reduce((r,f)=>r+f.z,0)/e.length;let o=null,i=-1/0;function s(r,f){let l=!1,n=1/0;for(const u of e){const h=r-u.x,d=f-u.z,m=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));n=Math.min(n,Math.hypot(h-m*u.dx,d-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(l=!l)}const c=Math.min(n,6)-.06*Math.hypot(r-t,f-a);l&&n>4.16&&c>i+1e-6&&(i=c,o=[r,f])}s(t,a);for(const r of e)r.l>7&&s(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return o}function Mf({ring:e,H:t,U:a,V:o,shell:i,roof:s,quad:r,budget:f}){const l=e.length,n=2*l;if(l>36||n>f)return null;const c=yf(e);if(!c)return null;const{inner:u,edges:h}=c,d=s.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([g,k])=>{const C=g-e[0][0],j=k-e[0][1];return[g,t+Gn,k,(C*a+j*o)/4,(-C*o+j*a)/4,-1]},v=([g,k],C)=>[g,t+C,k];for(let g=0,k=l-1;g<l;k=g++)r(p(e[k]),p(e[g]),p(u[g]),p(u[k]),m),r(v(u[g],0),v(u[k],0),v(u[k],Gn),v(u[g],Gn),d);const x={rise:Gn,quads:n};if(t<24||f-n<Qs)return x;const y=wf(h);if(!y)return x;const b=(g,k,C,j=!1)=>[y[0]+g*a-k*o,t+C,y[1]+g*o+k*a,g/3,k/3,j?-1:0],w=(g,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,U])=>b(j*(2.45+k),U*(1.65+k),g,C)),M=w(.035,0),z=w(1.93,0),S=w(2.12,.09);r(...w(.035,.29),d);for(let g=0,k=3;g<4;k=g++)r(M[k],M[g],z[g],z[k],i),r(z[k],z[g],S[g],S[k],d);r(...w(2.12,.09,!0),m);for(const g of[-1.68,1.68])r(b(-1.5,g,.93),b(-.1,g,.93),b(-.1,g,1.52),b(-1.5,g,1.52),d);return x.quads+=Qs,x}const Oa=new Set(["trunk","primary","secondary","tertiary"]),kf=new Set(["minor","residential","unclassified","service"]),Sf=new Set(["minor","residential","unclassified"]),zf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),Cf=new Set(["school","university","college","kindergarten","civic","government","public"]),Af=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,po=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),_t=e=>!!e&&e!=="no"&&e!=="0",mo=e=>_t(e.bridge)||_t(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function jf(e){const t=Oa.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!_t(e.motorroad);return(t||kf.has(e.roadClass))&&!_t(e.ramp)&&!_t(e.motorroad)&&!mo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ea(e){return!e?.roadClass||_t(e.ramp)||_t(e.motorroad)||mo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Oa.has(e.roadClass)&&!Sf.has(e.roadClass)?!1:Ra(e).centerline}function Uf(e){return zf.has(e?.roadClass)&&!_t(e.ramp)&&!_t(e.motorroad)&&!mo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Pf(e,t){const a=e?.points;if(![1,2,3].includes(e?.kind)||mo(e)||!Array.isArray(a)||a.length<2||a.length>48||!a.every(po))return;const o=a.map(t),[i,s]=o[0],[r,f]=o.at(-1),l=Math.hypot(r-i,f-s);if(!Number.isFinite(l)||l<2||l>74)return;const n=(r-i)/l,c=(f-s)/l;let u=0;for(const[h,d]of o){const m=(h-i)*n+(d-s)*c;if(m<u-.06||Math.abs((h-i)*c-(d-s)*n)>.62)return;u=m}return{x:i,z:s,dx:n,dz:c,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Jo(e,t,a=jf){const o=[];for(const i of e.roads){if(!i||!a(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(po))continue;const s=i.points.map(t),r=i.width/2,f=Ua(s,r+.45),l=[];let n=0;for(let c=1;c<s.length;c++){const[u,h]=s[c-1],[d,m]=s[c],p=Math.hypot(d-u,m-h);if(!Number.isFinite(p)||p<.01)continue;const v=(d-u)/p,x=(m-h)/p,y={x:u,z:h,dx:v,dz:x,len:p,start:n,r,line:i,edges:l,p:f[c-1],q:f[c]};l.push(y),o.push(y),n+=p}}return o}function Bf(e,t){const a=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const s=e.x-o.x,r=e.z-o.z,f=(r*e.dx-s*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const l=(r*o.dx-s*o.dz)/i,n=l*Math.abs(i),c=(e.length-l)*Math.abs(i);if(Math.min(n,c)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(a.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(a.length>=4)return[];const h=o.r-.42,d=-Math.min(h,(i>0?n:c)-.12),m=Math.min(h,(i>0?c:n)-.12);m-d<2||a.push({e:o,at:u,s:l,lo:d,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return a.sort((o,i)=>o.s-i.s),a.some((o,i)=>i&&o.s-a[i-1].s<o.e.r+a[i-1].e.r-.1)?[]:a}function Ga(e,{e:t,at:a,lo:o,hi:i,skew:s},r,f,l){const n=Math.min(e.half,t.r*.88),c=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),h=(i-o)/u,d=e.kind===1?0:.245*h,m=[];let p=1/0,v=-1/0;for(let x=0;x<u;x++){const y=o+x*h+d,b=o+(x+1)*h-d,w=a+(y+b)*s*.5,M=e.kind===1?(b-y)*s*.5:0;for(const[z,S]of c){const g=w+z,k=w+S,C=g-Math.abs(M),j=k+Math.abs(M);if(p=Math.min(p,C),v=Math.max(v,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=j)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=l)return;const A=(B,N)=>{const T=Math.min(1,Math.max(0,(B-U.start)/U.len)),L=(U.p?.[0]??U.dz)*(1-T)+(U.q?.[0]??U.dz)*T,V=(U.p?.[1]??-U.dx)*(1-T)+(U.q?.[1]??-U.dx)*T;return[U.x+U.dx*U.len*T+N*L,.132,U.z+U.dz*U.len*T+N*V]},D=[A(g+M,b),A(g-M,y),A(k-M,y),A(k+M,b)];if(![0,2].some(B=>D.every(N=>N[B]>(B===0?r:f)/2+.35)||D.every(N=>N[B]<-(B===0?r:f)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:p,end:v}:null}function Ro(e,t,a){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(a-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-a)**2}function ta(e,t){if(!Array.isArray(e)||e.length<3||!e.every(po))return null;let a=0,o=0;for(const i of e){const[s,r]=t(i);a+=s,o+=r}return[a/e.length,o/e.length]}function Rf(e,t,a,o,i,s,r,f,l){const n=Jo(e,t,ea);if(!n.length||r.length>=f)return;const c=Jo(e,t,Uf),u=new Map;for(const y of n)u.has(y.line)||u.set(y.line,{line:y.line,edges:y.edges,total:y.edges.at(-1).start+y.edges.at(-1).len});const h=[...u.values()];function d(y,b,w){if(r.length>=f||b<2.4||b>y.total-2.4)return!1;const M=i.get(y.line)||[];if(M.some(([q,Z])=>b>q-w&&b<Z+w))return!1;const z=y.edges.find(q=>b>=q.start&&b<=q.start+q.len);if(!z||z.r<2.75)return!1;const S=b-z.start,g=z.x+z.dx*S,k=z.z+z.dz*S;if(l.some(q=>{const Z=Math.hypot(q[0]-g,q[1]-k),he=q.length>=4?Math.abs(q[2]*z.dx+q[3]*z.dz)>.7:!0;return Z<(he?10.5:4.8)}))return!1;const C=-z.dz,j=z.dx,U=z.r+1.2,A=g-C*U,D=k-j*U,B=g+C*U,N=k+j*U;if(ss([A,D],[B,N],a/2+.45,o/2+.45))return!1;for(const q of c){if(q.line===y.line)continue;const Z=(q.r+1.05)**2;if(Ro(q,g,k)<Z||Ro(q,g-C*(z.r*.7),k-j*(z.r*.7))<Z||Ro(q,g+C*(z.r*.7),k+j*(z.r*.7))<Z)return!1}const T={x:A,z:D,dx:C,dz:j,length:U*2,kind:2,half:1.65},L=z.r-.42;if(L*2<2)return!1;const V={e:z,at:b,s:U,lo:-L,hi:L,skew:0},_=Ga(T,V,a,o,f-r.length);return!_||M.some(([q,Z])=>q<_.end+.1&&Z>_.start-.1)?!1:(M.push([_.start-.1,_.end+.1]),i.set(y.line,M),l.push([g,k,z.dx,z.dz]),s&&ba(s,T,V),r.push(..._.pieces),!0)}function m(y,b,w){let M=1/0,z=0;for(const S of y.edges){const g=Math.max(0,Math.min(S.len,(b-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*g-b)**2+(S.z+S.dz*g-w)**2;k<M&&(M=k,z=S.start+g)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const y of[...e.buildings||[],...e.extra||[]]){if(!Cf.has(y?.building))continue;const b=ta(y.points,t);b&&p.push(b)}for(const y of e.places||[])po(y?.point)&&(y.kind==="civic"||Af.test(String(y.name||"")))&&p.push(t(y.point));p.sort((y,b)=>y[0]*y[0]+y[1]*y[1]-b[0]*b[0]-b[1]*b[1]);for(const[y,b]of p){if(r.length>=f)break;let w=null,M=null;for(const z of h){const S=m(z,y,b);S.dist<=48&&(!M||S.dist<M.dist)&&(w=z,M=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(d(w,M.station+z,26))break}}const v=[];for(const y of h)for(const b of y.edges)for(const w of c){if(w.line===y.line||!ea(w.line))continue;const M=b.dx*w.dz-b.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const S=w.x-b.x,g=w.z-b.z,k=(S*w.dz-g*w.dx)/M,C=(S*b.dz-g*b.dx)/M;if(k<-w.r*.85||k>b.len+w.r*.85||C<-b.r*.85||C>w.len+b.r*.85)continue;const j=b.start+Math.max(0,Math.min(b.len,k)),U=b.x+b.dx*Math.max(0,Math.min(b.len,k)),A=b.z+b.dz*Math.max(0,Math.min(b.len,k));if(v.some(T=>T.chain===y&&Math.abs(T.at-j)<22))continue;const D=Math.abs(b.dx*w.dx+b.dz*w.dz),B=(w.r+b.r*D)/z+3.4,N=b.r>=4.25&&w.r>=3.75&&j>B+8&&y.total-j>B+8&&C>b.r+8&&w.len-C>b.r+8;v.push({chain:y,at:j,ix:U,iz:A,setback:B,fourWay:N,d2:U*U+A*A})}v.sort((y,b)=>y.d2-b.d2);for(const y of v){if(r.length>=f)break;const b=[y.at-y.setback,y.at+y.setback].map(M=>{const z=y.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):y.ix,g=z?z.z+z.dz*(M-z.start):y.iz;return{st:M,d2:S*S+g*g}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of b)if(d(y.chain,M,24)&&(w++,!y.fourWay||w>=2))break}const x=[];for(const y of e.buildings||[]){if(!y||y.industrial)continue;const b=ta(y.points,t);b&&h.some(w=>m(w,b[0],b[1]).dist<=45)&&x.push(b)}if(x.length>=5){const y=new Uint8Array(x.length),b=[];for(let w=0;w<x.length;w++){if(y[w])continue;const M=[x[w]];y[w]=1;for(let z=w+1;z<x.length;z++)!y[z]&&Math.hypot(x[z][0]-x[w][0],x[z][1]-x[w][1])<=38&&(y[z]=1,M.push(x[z]));if(M.length>=5){const z=M.reduce((g,k)=>g+k[0],0)/M.length,S=M.reduce((g,k)=>g+k[1],0)/M.length;b.push([z,S])}}b.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of b){if(r.length>=f)break;let z=null,S=null;for(const g of h){const k=m(g,w,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=g,S=k)}if(z){for(const g of[0,-6,6,-12,12])if(d(z,S.station+g,38))break}}}}function If(e,t,a,o,i=new Map,s){if(!e?.roads?.length)return[];const r=globalThis.window?.__neoMemTier?176:416,f=[],l=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Jo(e,t);if(c.length){let u=18e4;const h=new Map;for(const m of e.crossings){const p=Pf(m,t);if(!p)continue;const v=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(ss([p.x,p.z],[v,x],a/2+.35,o/2+.35))continue;const y=[p.x.toFixed(3)+","+p.z.toFixed(3),v.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(y)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+v,p.z+x)/2,h.set(y,p))}const d=[...h.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of d.slice(0,192)){if((u-=c.length)<0||f.length>=r)break;for(const p of Bf(m,c)){const v=p.e.line,x=l.get(v)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const y=Ga(m,p,a,o,r-f.length);if(!y||x.some(([w,M])=>w<y.end+.1&&M>y.start-.1))continue;x.push([y.start-.1,y.end+.1]),l.set(v,x);const b=p.at-p.e.start;n.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),s&&ba(s,m,p),f.push(...y.pieces)}}}}Rf(e,t,a,o,l,s,f,r,n);for(const[c,u]of l)i.set(c,[...i.get(c)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const Df=new Re(5398890),Ff=new Re(12502728),Io=new Re(3752776),Hn=.12,cn=.24,qn=.31;function Ef(e,t,a,o,i,s=Df){const r=[];for(const[h,d]of e){const m=r.at(-1);if(!m){r.push({x:h,z:d,along:0});continue}const p=h-m.x,v=d-m.z,x=Math.hypot(p,v);x<.01||(m.n=[v/x,-p/x],r.push({x:h,z:d,along:m.along+x}))}if(r.length<2)return;const f=r.at(-1).along,l=Math.min(1.5,f/3),n=[],c=[],u=t+.45;for(let h=0;h<r.length;h++){const d=r[h],m=r[h-1]?.n||d.n,p=d.n||m,v=m[0]*p[0]+m[1]*p[1];d.nx=v<-.5?p[0]:(m[0]+p[0])/(1+v),d.nz=v<-.5?p[1]:(m[1]+p[1])/(1+v),n.push([d.x-d.nx*t,d.z-d.nz*t]),c.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:n.concat(c.reverse()),H:cn});for(let h=1;h<r.length;h++){const d=r[h-1],m=r[h],p=m.along-d.along,v=(y,b,w,M=0,z=0)=>{const S=(y-d.along)/p,g=Math.max(0,Math.min(1,y/l,(f-y)/l));return[d.x+(m.x-d.x)*S+b*(d.nx+(m.nx-d.nx)*S),w===0?0:Hn+(w-Hn)*g,d.z+(m.z-d.z)*S+b*(d.nz+(m.nz-d.nz)*S),b,y,M,z]},x=y=>o(v(y,-u,Hn),v(y,u,Hn),v(y,u,0),v(y,-u,0),Io);h===1&&x(0),h===r.length-1&&x(f);for(const[y,b,w]of ja(a,d.along,p)){let M=d.along+y*p;const z=d.along+b*p;for(const S of[l,f-l,z])if(!(S<=M||S>z)){o(v(M,t,cn,t,w),v(M,-t,cn,t,w),v(S,-t,cn,t,w),v(S,t,cn,t,w),s);for(const g of[-1,1]){const k=(C,j,U,A,D)=>o(v(M,C*g,j),v(S,C*g,j),v(S,U*g,A),v(M,U*g,A),D);k(t,cn,t+.12,qn,Io),k(t+.12,qn,u,qn,Ff),k(u,qn,u,0,Io)}M=S}}}}const Lf=`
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
`;function _f(){const e=new Qt({side:nn}),t={value:0},a={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),a.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:a}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
edgeUV=edge;edgePos=position;`),o.fragmentShader=`
      varying vec4 edgeUV; varying vec3 edgePos;
      uniform float edgeRain,edgeSnow;
      float edgeHash(vec2 a){
        vec3 p=fract(a.xyx*.1031);
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Lf)},e}function Vf(e,t,a){if(!e.length)return null;const o=[],i=[];let s=0,r=0;function f(h,d,m){for(const p of[h,d,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function l(h,d,m,p){f(h,d,m),f(m,p,h)}const n=t([0,0]);for(const{a:h,b:d,width:m,kind:p,height:v,agri:x,stone:y,residential:b,dropA:w,dropB:M,side:z,normalA:S,normalB:g,bands:k,backLimit:C}of e){let fe=function(W,E,ne,Se,O,ve){const xe=te=>[[-ne,Se],[-ne,O],[ne,O],[ne,Se]].map(([X,ae])=>{const pe=ue(te,X,ae);return pe[6]=ve,pe}),Pe=xe(W),G=xe(E);for(let te=0;te<4;te++){const X=(te+1)%4;l(Pe[te],Pe[X],G[X],G[te])}l(...Pe),l(...G.reverse())},se=function(W){V?V!==2&&l(...W):(l(W[0],W[1],W[3],W[6]),f(W[1],W[2],W[3]),l(W[3],W[4],W[5],W[6]))};const[j,U]=t(h),[A,D]=t(d),B=Math.hypot(A-j,D-U),N=(A-j)/B,T=(D-U)/B,L=m*.5,V=p==="retaining"&&y?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],_=V===2?x?-(v??1.5):v??1.31:L,q=W=>{if(!W)return[-T,N];const E=t(W);return[E[0]-n[0],E[1]-n[1]]},Z=q(S),he=q(g),ue=(W,E,ne)=>{const Se=W/B,O=Z[0]*(1-Se)+he[0]*Se,ve=Z[1]*(1-Se)+he[1]*Se;return[j+N*W+O*E,ne,U+T*W+ve*E,W,V?ne:E*z,_,V]};if(V?r+=B:s+=B,p==="guardrail"){const W=Math.max(1,Math.ceil(B/5));for(let E=0;E<W;E++)fe(B*E/W,B*(E+1)/W,.065,.45,.77,7);for(let E=.2;E<B;E+=2.5)fe(Math.max(0,E-.065),Math.min(B,E+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const W=v??2,E=a?Math.min(1.65,Math.max(1.05,W*.45)):W,ne=a?-1.25:-.45,Se=Math.max(1,Math.ceil(B/4));for(let O=0;O<Se;O++){const ve=B*O/Se,xe=B*(O+1)/Se;if(y){fe(ve,xe,.24,ne,E,10);continue}fe(ve,xe,.15,ne,E,8),fe(ve,xe,.175,E,E+.08,9)}continue}if(p==="block"){const W=v??1.18;if(fe(0,B,.105,0,W,4),fe(0,B,.125,W,W+.06,6),W>=1.3&&B>=2.4){const E=Math.max(1,Math.round(B/3.2));for(let ne=0;ne<=E;ne++){const Se=.18+(B-.36)*ne/E;fe(Se-.16,Se+.16,.16,0,W+.12,5),fe(Se-.19,Se+.19,.19,W+.12,W+.18,6)}}continue}if(b){const W=p==="hedge",E=v!=null?v-.085:W?1.1:p==="wall"?1.44:1.03;if(fe(0,B,W?.23:.135,0,E,4),fe(0,B,W?.27:.175,E,E+.085,6),v==null&&B>=.5){const ne=Math.max(1,Math.round((B-.5)/4.2));for(let Se=0;Se<=ne;Se++){const O=.25+(B-.5)*Se/ne;if(Se&&B<1.05)break;fe(O-.206,O+.206,.206,0,E+.24,5),fe(O-.245,O+.245,.245,E+.24,E+.34,6)}}if(!W)continue}const ke=k?.length?Cr(k,B):null,Me=W=>{const E=p==="hedge",ne=p==="fence",Se=Math.min(1,w?W:1,M?B-W:1);if(!V){const G=ke?.depth(W)??0,te=C??L,X=Math.min(Se,1-G),ae=.126+.144*X,pe=[ue(W,(-L-.15)*z,.06),ue(W,(-L-.15)*z,ae-.022),ue(W,(-L-.127)*z,ae),ue(W,(-L-.025)*z,ae),ue(W,-L*z,.126+.124*X),ue(W,te*z,.126+.124*Se),ue(W,te*z,.06)];if(G)for(const ze of pe)ze[6]=-G;return pe}const O=E?(b?1.49:.94)+.055*Math.sin((j+U+W)*1.7):v??1.31,ve=E?(b?.22:L)*(.81+.07*Math.sin(j+3*W+U)):L;if(ne)return[ue(W,0,0),ue(W,0,O)];const xe=b?1.185:0,Pe=b?.2:L;return[ue(W,-Pe,xe),ue(W,-ve,O),ue(W,ve,O),ue(W,Pe,xe)]},le=[0];if(p==="hedge")for(let W=1.6;W<B-.25;W+=1.6)le.push(W);if(!V){const W=Math.min(1,B/2);w&&le.push(W),M&&B-W>le.at(-1)&&le.push(B-W)}if(ke){le.push(...ke.rows),le.sort((W,E)=>W-E);for(let W=le.length-1;W>0;W--)le[W]-le[W-1]<.001&&le.splice(W,1)}le.push(B);let je=Me(0);S||se(je);for(const W of le.slice(1)){const E=Me(W);for(let ne=1;ne<E.length;ne++)l(je[ne-1],je[ne],E[ne],E[ne-1]);je=E}g||se(je)}const c=new kt;c.setAttribute("position",new Ye(o,3)),c.setAttribute("edge",new Ye(i,4)),a?ao(c,a):c.computeVertexNormals();const u=new dt(c,_f());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:s,boundaryMetres:r}),u.receiveShadow=!0,u}const Tt=.06,na={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Nf={beach:Tt+.001,estate:Tt-.02,field:Tt-.002,grass:Tt,park:Tt+.002,wood:Tt+.004,water:Tt+.006};function io([e,t],a){let o=!1;for(let i=0,s=a.length-1;i<a.length;s=i++){const[r,f]=a[s],[l,n]=a[i];f>t!=n>t&&e<r+(l-r)*(t-f)/(n-f)&&(o=!o)}return o}function hn([e,t],a,o,i=!0){for(let s=i?0:1,r=i?a.length-1:0;s<a.length;r=s++){const[f,l]=a[r],n=a[s][0]-f,c=a[s][1]-l,u=Math.max(0,Math.min(1,((e-f)*n+(t-l)*c)/(n*n+c*c||1)));if((e-f-n*u)**2+(t-l-c*u)**2<o*o)return!0}return!1}function Xn(e,{points:t,holes:a},o){return hn(e,t,o)||io(e,t)&&!a?.some(i=>i?.length>=3&&io(e,i)&&!hn(e,i,o))}function Yn(e,t,a,o,i,s){if(!a.length)return;const r=new kt;r.setAttribute("position",new Ye(a,3)),r.setAttribute("color",new Ye(o,3)),r.computeVertexNormals();const f=new ts({vertexColors:!0,roughness:i,side:nn}),l=new dt(r,f);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Tf(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const a=t.map(i=>jt(i,s=>s,2048)?.rings).filter(Boolean);if(a.length<2||a.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return fo.union(...a.map(i=>i.map(s=>s.map(([r,f])=>[o(r),o(f)])))).map(([i,...s])=>({kind:"park",points:i,holes:s}))}catch{return t}}function Ha([e]){const t=e.map(o=>o[0]),a=e.map(o=>o[1]);return[Math.min(...t),Math.min(...a),Math.max(...t),Math.max(...a)]}function Wf(e,t){const[a,o,i,s]=Ha(e.rings),r=t.filter(({box:[f,l,n,c]})=>f<i&&l<s&&n>a&&c>o);if(!r.length)return[e];try{return fo.difference(e.rings,...r.map(f=>f.rings)).map(([f,...l])=>jt({points:f,holes:l},n=>n,8192)).filter(Boolean)}catch{return[e]}}function Of(e,t,a,o){const{rings:i}=e;if(!uo(i[0],a,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const s=a/2+.4,r=o/2+.4;try{return fo.difference(i,[[[-s,-r],[s,-r],[s,r],[-s,r]]]).map(([l,...n])=>jt({points:l,holes:n},c=>c,2048)).filter(Boolean)}catch{return[]}}const Ot=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Gf(e,t,a=!1){const o=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),s=a&&e.kind==="wood"?6.5:9,r=s*.22,f=Math.max(...o),l=Math.max(...i),n=[];for(let c=Math.floor(Math.min(...o)/s)*s;c<=f;c+=s)for(let u=Math.floor(Math.min(...i)/s)*s;u<=l;u+=s){const h=Math.round(c*487+u),d=[c+Ot(h)*2*r-r,u+Ot(h+1)*2*r-r];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*n.sort((c,u)=>Ot(c.seed+31)-Ot(u.seed+31));else if(e.kind==="estate"){for(const c of n)c.rank=Math.sqrt(c.d)+Ot(c.seed+15)*83;yield*n.sort((c,u)=>c.rank-u.rank)}else yield*n.sort((c,u)=>c.d-u.d)}function Hf({data:e,edges:t=[],bearing:a=0,offset:o=[0,0],w:i,d:s,shore:r,level:f,continuous:l=!1}){const n=new xn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(E=>E?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return n;const u=E=>en(E,a,o),h=[],d=[],m=[],p=[],v=[],x=[],y=[],b=[],w=[],M=[],z=[],S=[],g=[],k=a*Math.PI/180,C=Math.cos(k),j=Math.sin(k),U=[],A=(e.full?.land||e.land||[]).filter(E=>E.kind==="water"&&E.points?.length),D=Tf(e.land||[]).sort((E,ne)=>Ge(E,o,!0)-Ge(ne,o,!0)),B=(e.estates||[]).filter(E=>E.points.length<=512).sort((E,ne)=>Ge(E,o,!0)-Ge(ne,o,!0)).slice(0,20).map(E=>({...E,kind:"estate"})),N=(e.land||[]).filter(E=>E.kind==="field"&&E.points?.length).map(E=>jt(E,u,2048)).filter(Boolean).map(({rings:E})=>({rings:E,box:Ha(E)}));for(const E of[...D,...(e.land||[]).filter(ne=>ne.kind!=="park"),...B]){if(r&&E.kind==="beach"||!Object.hasOwn(na,E.kind)||!E.points?.length)continue;const ne=jt(E,u,2048);if(!ne)continue;const Se=E.kind==="water"&&E.ocean===!0;let O=Of(ne,Se?"ocean":E.kind,i,s);if(Se&&y.push(E),l&&E.kind==="wood"&&e.coverGrid?.some(te=>E.points.every(([X,ae])=>X>=te.west-.01&&X<=te.east+.01&&ae>=te.south-.01&&ae<=te.north+.01))){O.length&&U.push(E);continue}if(E.kind==="wood"&&N.length&&(O=O.flatMap(te=>Wf(te,N))),!O.length)continue;const ve=E.kind==="water",xe=new Re(na[E.kind]),Pe=Nf[E.kind],G=E.kind==="field"?E.rowNormal??hi(E.points):null;for(const{rings:te,faces:X}of O){const ae=te.flat();for(const[pe,ze,I]of X)for(const J of[pe,I,ze]){const[ce,ge]=ae[J];if(Se){v.push(ce,Pe,ge),x.push(o[0]-C*ce-j*ge,o[1]+j*ce-C*ge);continue}if(E.kind==="beach"){m.push(ce,Pe,ge),p.push(xe.r,xe.g,xe.b);continue}if(ve&&E.channel){S.push(ce,Pe,ge),g.push(xe.r,xe.g,xe.b);continue}if(!ve){const Q=o[0]-C*ce-j*ge,P=o[1]+j*ce-C*ge;d.push(Q,P,E.kind==="estate"?-1:G?2:E.kind==="wood"?1:0),h.push(G?Q*G[0]+P*G[1]:0)}(ve?M:b).push(ce,Pe,ge),(ve?z:w).push(xe.r,xe.g,xe.b)}}(E.kind==="wood"||E.kind==="park"||E.kind==="estate")&&U.push(E)}for(const E of c)U.push(E);const T=()=>{Yn(n,"지도 녹지",b,w,.96);const E=n.getObjectByName("지도 녹지");return E&&E.geometry.setAttribute("cover",new Ye(d,3)),E&&E.geometry.setAttribute("rowPhase",new Ye(h,1)),Ea(n,E)};if(Yn(n,"지도 수면",M,z,.34),Yn(n,"지도 수로",S,g,.34),m.length){Yn(n,"지도 해변",m,p,1);const E=n.children.at(-1).material;E.onBeforeCompile=ne=>{ne.vertexShader=`varying vec2 sandPoint;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ne.fragmentShader=`varying vec2 sandPoint;
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(v.length){const E=new kt;E.setAttribute("position",new Ye(v,3)),E.setAttribute("uv",new Ye(x,2));const ne=new dt(E,Ei(n,y,r));ne.name="지도 바다 · 해안선",ne.userData.siteBackdrop=ne.userData.__noGtao=!0,n.add(ne)}if(!U.length)return T(),n;const L=new Set,V=qo(),_=qo(),q=e.full||e,Z=t.map(E=>({points:[E.a,E.b],radius:E.width/2})),he=(e.buildings||[]).filter(E=>E.residential&&E.sign&&E.height>=18),ue=[...q.buildings||[],...e.extra||[]],fe=(q.land||[]).filter(E=>E.points?.length),ke=[...new Set([...fe,...e.land||[]])].filter(E=>E.kind==="field"&&E.points?.length);let Me=0;const le=!!(l||c.length),je=le?220:96;let se=U.filter(E=>E.kind==="wood").length;for(const E of U){const ne=E.kind==="estate",Se=E.kind==="park",O=Se?48:ne?96:je;let ve=O;if(E.kind==="wood"&&(ve=L.size+Math.ceil((O-L.size)/Math.max(1,se)),se--),!(L.size>=ve))for(const{p:xe,seed:Pe}of Gf(E,o,le)){if(L.size>=ve)break;const G=Se?1.68+Ot(Pe+2)*1.2:ne?1.72+Ot(Pe+2)*1.28:1.8+Ot(Pe+2)*1.55;if(ne){if(Me>=48)break;if(!he.some(ae=>{const pe=Ge(ae,xe,!0);return pe>16&&pe<361})||fe.some(ae=>Xn(xe,ae,G)))continue}if(L.has(Pe)||!io(xe,E.points)||hn(xe,E.points,G)||E.holes?.some(ae=>io(xe,ae)||hn(xe,ae,G))||ke.some(ae=>Xn(xe,ae,G))||A.some(ae=>Xn(xe,ae,G))||ue.some(ae=>Xn(xe,ae,G))||Z.some(ae=>hn(xe,ae.points,ae.radius+(ne?G:.4),!1))||q.roads?.some(ae=>hn(xe,ae.points,G+(ae.width||5)/2+.5,!1)))continue;const[te,X]=u(xe);if(!(Math.abs(te)<i/2+G+1&&Math.abs(X)<s/2+G+1)){if(L.add(Pe),ne){Me++;const[ae,pe]=xe,ze=(I,J)=>{const ce=ae+J*G*Math.cos(I),ge=pe+J*G*Math.sin(I),[Q,P]=u([ce,ge]);b.push(Q,Tt-.008,P),w.push(.14,.21,.075),d.push(ce,ge,-2-J),h.push(0)};for(let I=0;I<10;I++)ze(0,0),ze((I+1)*Math.PI/5,1),ze(I*Math.PI/5,1)}rl(Se||l&&!ne?V:_,te,X,G,Pe,a*Math.PI/180,E.kind==="wood",f?.(te,X)??0)}}}const W=T();return Xo(n,"공원 조경 · 위치 추정",V,W),Xo(n,"수림 표현 · 위치 추정",_,W),n}const qf=.076;function Xf(e){let t=0,a=1,o=0;for(let i=0,s=e.length-1;i<e.length;s=i++){const r=e[i][0]-e[s][0],f=e[i][1]-e[s][1],l=Math.hypot(r,f);if(l>t){t=l;const n=r<0||r===0&&f<0?-1:1;a=r*n/l,o=f*n/l}}return[a,o]}function Qo(e){let t=1/0,a=1/0,o=-1/0,i=-1/0;for(const[s,r]of e)t=Math.min(t,s),o=Math.max(o,s),a=Math.min(a,r),i=Math.max(i,r);return[t,a,o,i]}function Yf(e,t,a,o,i){const{rings:s}=e,[r,f,l,n]=Qo(s[0]),c=[];if(t>0&&a>0&&uo(s[0],t,a,s.slice(1))){const u=t/2+.4,h=a/2+.4;c.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of o)u.r<=r||u.l>=l||u.t<=f||u.b>=n||c.push(u.rings);for(const u of i)u.r<=r||u.l>=l||u.t<=f||u.b>=n||c.push(u.rings);if(!c.length)return[e];try{return fo.difference(s,...c).map(([h,...d])=>jt({points:h,holes:d},m=>m,2048)).filter(Boolean)}catch{return[e]}}const $f=`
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
`;function Kf(){const e={value:0},t={value:0},a={value:0},o=new ts({color:4671820,roughness:.95,side:nn});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),a.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:a}),i.vertexShader=`attribute vec4 parking;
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
      ${$f}
    `)},o}function Zf({data:e,project:t,w:a=0,d:o=0,level:i}){if(!e)return null;const s=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!s.length)return null;const r=[...e.buildings||[],...e.extra||[]],f=[];for(const x of r){if(!x?.points?.length||x.size)continue;const y=jt(x,t,512);if(!y)continue;const[b,w,M,z]=Qo(y.rings[0]);f.push({rings:y.rings,l:b-.2,b:w-.2,r:M+.2,t:z+.2})}const l=[],n=[],c=[];let u=0,h=0;const d=new Set;for(const x of s.slice(0,64)){const y=jt(x,t,2048);if(!y)continue;const b=y.rings[0],w=Math.abs(Ht(b))/2;if(w<28)continue;const[M,z,S,g]=Qo(b),k=[Math.round((M+S)*2),Math.round((z+g)*2),Math.round(w/4)].join(":");if(d.has(k))continue;d.add(k);let[C,j]=Xf(b),U=-j,A=C,D=1/0,B=-1/0,N=1/0,T=-1/0;for(const[le,je]of b){const se=le*C+je*j,W=le*U+je*A;D=Math.min(D,se),B=Math.max(B,se),N=Math.min(N,W),T=Math.max(T,W)}if(T-N>B-D){[C,j,U,A]=[U,A,-C,-j],D=1/0,B=-1/0,N=1/0,T=-1/0;for(const[le,je]of b){const se=le*C+je*j,W=le*U+je*A;D=Math.min(D,se),B=Math.max(B,se),N=Math.min(N,W),T=Math.max(T,W)}}const L=B-D,V=T-N,_=(D+B)*.5,q=(N+T)*.5,Z=Math.max(0,L*.5-1.05),he=Math.max(0,V*.5-1.05),ue=V>=13.5&&L>=5.5?2:V>=6.2&&L>=5?1:0,fe=ue===2?he:ue===1?-he:0,Me=Yf(y,a,o,f,c).filter(le=>Math.abs(Ht(le.rings[0]))/2>=18);if(Me.length){c.push({rings:y.rings,l:M,b:z,r:S,t:g}),u++;for(const le of Me)h+=Math.abs(Ht(le.rings[0]))/2;for(const le of Me){const je=le.rings.flat();for(const[se,W,E]of le.faces)for(const ne of[se,E,W]){const[Se,O]=je[ne],ve=Se*C+O*j-_,xe=Se*U+O*A-q;l.push(Se,qf,O),n.push(ve,xe,Z,fe)}}}}if(!l.length)return null;const m=new kt;m.setAttribute("position",new Ye(l,3)),m.setAttribute("parking",new Ye(n,4)),i?ao(m,i):m.computeVertexNormals();const p=Kf(),v=new dt(m,p);return v.name="지도 주차장",Object.assign(v.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),v.receiveShadow=!0,v}function Jf({data:e,bearing:t=180,offset:a=[0,0],w:o,d:i,terrain:s,connected:r=!1,wake:f}){const l=tc({terrain:s,data:e,bearing:t,offset:a,w:o,d:i,connected:r}),n=new xn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),h=Math.sin(c),d=G=>en(G,t,a),m=Tl(),p=[],v=xf(f);let x=!1,y=!1;const b=[];function w(){if(v.show(x),y)for(const G of b)G.visible=!1}const M=l?.connected?Li(e,s):null,{visual:z,junctions:S}=Ho(e),g=new Map,k=If(z,d,o,i,S,g),C=Aa(z,d,o,i,a,g,s),j=Hf({data:z,edges:C,bearing:t,offset:a,w:o,d:i,shore:M,level:l,continuous:!!l?.connected});if(n.add(j),l)for(const G of j.children)(G.name==="지도 녹지"||G.name==="지도 해변"||G.name==="지도 수로")&&ao(G.geometry,l);const U=Zf({data:z,project:d,w:o,d:i,level:l});U&&n.add(U);const A=new Map,D=[],B=new Map;function N(G){return A.has(G)||A.set(G,{pos:[],rgb:[],attr:[]}),A.get(G)}function T(G,te,X,ae,pe){for(const ze of[te,X,ae])G.pos.push(ze[0],ze[1],ze[2]),G.attr.push(ze[3]||0,ze[4]||0,ze[5]||0,ze[6]||0);for(let ze=0;ze<3;ze++)G.rgb.push(pe.r,pe.g,pe.b)}function L(G,te,X,ae,pe,ze){T(G,te,X,ae,ze),T(G,ae,pe,te,ze)}let V=bf,_=0,q=0,Z=0,he=0,ue=0;const fe=e.extra?[...e.buildings,...e.extra]:e.buildings,ke=Sa(e),Me=di(fe,e.shops),le=of(e.roads||[],d),je=[],se=l?.connected?e.distantBuildings:null;let W=0;for(let G=0;G<fe.length+(se?.length||0);G++){const te=G>=fe.length,X=te?se[G-fe.length]:fe[G],ae=jt(X,d);if(!ae)continue;const{rings:pe,faces:ze}=ae;if(uo(pe[0],o,i,pe.slice(1))&&(te||X.size||!Ui(pe,o,i))){!te&&!X.size&&Z++;continue}const I=pe[0].reduce(([Ie,Fe],[Te,Oe])=>[Ie+Te,Fe+Oe],[0,0]),J=Me.get(X),ce=J?.length&&!X.residential&&!X.industrial,ge=X.estimated&&!X.explicitHeight&&!X.registryHeight&&X.floors&&X.height===X.floors*3,Q=X.building==="house"?2.8:X.building==="greenhouse"?3.1:X.building==="barn"?3.8:X.building==="religious"?4.2:X.building==="school"?3.6:ce||X.building==="retail"?3.5:3,R=X.industrial&&X.floors===1&&X.estimated&&!X.registryHeight&&!X.explicitHeight?Math.max(6,X.height):ge?Q*X.floors:Math.min(te?650:400,Math.max(2,Number(X.height)||7)),$=N(te?"skyline":Math.round(Math.atan2(I[0],I[1])*12/Math.PI));let H=l?l(I[0]/pe[0].length,I[1]/pe[0].length):0;const Y={mesh:{visible:!0},start:$.pos.length/3,rings:pe,H:R+H,base:H};($.parts??=[]).push(Y),te||B.set(X,Y);const ee=pe[0],ie=ee.reduce((Ie,Fe,Te)=>{const Oe=ee[(Te+1)%ee.length];return Math.max(Ie,Math.hypot(Fe[0]-Oe[0],Fe[1]-Oe[1]))},0),oe=Math.abs(Ht(pe[0]))/2,re=!!(e?.industrialZones?.length&&X.points?.length&&e.industrialZones.some(Ie=>Ge(Ie,X.points[0],!0)===0)),{kind:ye,seed:be,pitch:Ue,levels:Ae,ux:me,uy:Ve,shell:We,roof:qe,accent:$e,design:Xe,hall:Ke}=_l(X.points,R,X);Y.use=ce?De.shop:Br(X,R,{kind:ye,levels:Ae,hall:Ke,district:ke,area:oe,span:ie,inIndustrialZone:re});const pt=!!Xe||!!X.levels||!!X.sign&&X.residential===!0&&R>=18,{shell:ot,roof:St}=El(Y.use,be,We,qe,pt),Ut=te?null:nf(pe[0],le);J&&Ut&&!X.industrial&&!X.residential&&je.push({...Ut,project:d,base:H,height:R-.23,levels:Ae,shops:J,owner:Y});const K=new Re(ot),de=new Re(St),we=K.clone().multiplyScalar(.68),Ne=pe.flat(),Le=ye===4||Y.use===De.factory||Y.use===De.warehouse||Y.use===De.barn,_e=-me*u+Ve*h,Be=-me*h-Ve*u,at=Ie=>{const[Fe,Te]=Ne[Ie],Oe=Fe-Ne[0][0],it=Te-Ne[0][1];return[Fe,R,Te,(Oe*_e+it*Be)/(Le?.72:3.6),(-Oe*Be+it*_e)/5,Le?-2:-1,be]},bn=X.estimated!==!1,yn=[De.house,De.factory,De.warehouse,De.religious,De.greenhouse,De.barn].includes(Y.use),rt=X.roof!=="flat"&&(X.industrial||X.building||l?.connected&&(Ke>0||yn))&&!te&&!X.size&&!X.registryHeight&&!X.explicitHeight&&bn&&pe.length===1&&(Ae<=2||Y.use===De.religious&&Ae<=3)&&df(Ne,Y.use,R),rs=rt&&Y.use===De.greenhouse&&Ae===1&&!X.roof;if(rs){if(l){const Fe=(Te,Oe)=>-l(Te,Oe);Fe.connected=l.connected;for(let Te=0;Te<Ne.length;Te++)H=Math.max(H,-Fs(Fe,...Ne.at(Te-1),...Ne[Te]));Y.base=H,Y.H=H+R}const Ie=[0,1,2,3].map(Fe=>at((Fe+rt.i)%4));tf(Ie,rt.rise,(...Fe)=>L($,...Fe,de),Fe=>{Y.H+=rt.rise,Y.roof={block:X,end:$.pos.length/3,original:de};for(const Te of Fe)T($,...Te.map(Oe=>Oe.slice(0,3)),K)})}else if(rt){const[Ie,Fe,Te,Oe]=[0,1,2,3].map(Ze=>at((Ze+rt.i)%4)),it=(Ze,Nt)=>Ze.map((on,mt)=>mt===1?R+rt.rise:(on+Nt[mt])/2),Qe=it(Ie,Fe),et=it(Te,Oe);L($,Ie,Qe,et,Oe,de),L($,Qe,Fe,Te,et,de),Y.H+=rt.rise,Y.roof={block:X,end:$.pos.length/3,original:de};const Ee=Ze=>Ze.slice(0,3);T($,Ee(Ie),Ee(Fe),Ee(Qe),K),T($,Ee(Te),Ee(Oe),Ee(et),K)}else{for(const[Ie,Fe,Te]of ze)T($,at(Ie),at(Te),at(Fe),de);!te&&!X.size&&(Y.roof={block:X,end:$.pos.length/3,original:de})}const Dn=!te&&X.residential&&R>=18&&pe.length===1&&V>0&&Mf({ring:pe[0],H:R,U:_e,V:Be,shell:K,roof:de,quad:(...Ie)=>L($,...Ie),budget:V});if(Dn&&(V-=Dn.quads),!te)for(const Ie of pe)p.push({pts:Ie,H:R,owner:Y});const qa=!te&&X.sign?wl(pe[0],_e,Be):null;for(const Ie of pe)for(let Fe=0,Te=Ie.length-1;Fe<Ie.length;Te=Fe++){const[Oe,it]=Ie[Te],[Qe,et]=[Ie[Fe][0]-Oe,Ie[Fe][1]-it],Ee=Math.hypot(Qe,et);if(Ee<1e-6)continue;const Ze=Ie===pe[0]&&Fe===Ut?.i,Nt=Y.use===De.factory||Y.use===De.warehouse||Y.use===De.barn,on=le.length||!Ke?Ze:Ie===pe[0]&&Qe*_e+et*Be<-.8*Ke,mt=(X.industrial===!0||["factory","warehouse","barn"].includes(X.building)||(re||ke==="industrial")&&!X.residential&&Ee>=9)&&!X.holes?.length,Pt=(R-.23)/Math.max(1,Ae),gt=Nt&&on&&!te&&Ee>=6&&R>=3&&(Ae===1&&Ke>0||mt&&Ae<=2&&Pt>=2.7),zt=Nt?4.6:Y.use===De.greenhouse?3.2:Y.use===De.shop?3.3:Y.use===De.religious?3.8:3.55,Xt=te?Math.max(1,Math.round(Ee/Ue)):gt?Math.max(Ee>=6?3:1,2*Math.floor(Ee/zt/2)+1):Y.use===De.house?Ze?Math.min(4,Math.max(1,Math.round(Ee/4.2))):Math.max(1,Math.min(2,Math.floor(Ee/6.5))):Math.max(1,Math.round(Ee/(Ze?zt:zt*1.4))),Yt=gt?6+Math.min(.86,4.2/Pt):ye+.1+.8*((be+(Fe+1)*.61803398875)%1),$t=(lt,vt,sn)=>[Oe+lt*Qe,vt,it+lt*et,lt*Xt-(gt||Ze&&Y.use===De.shop?Math.floor(Xt/2):0),vt*Ae/(te?R:R-.23),sn,be],Bt=(lt,vt,sn,wn)=>L($,$t(0,lt,wn),$t(1,lt,wn),$t(1,vt,wn),$t(0,vt,wn),sn);if(!te&&(X.levels||X.sign&&R>=18)&&Ie===pe[0]){const lt=new Re($e??7049602),vt=new Re(10197902),sn=so(Ee);if(sn<16&&(!X.housingFloors||Math.abs(Qe*_e+et*Be)<Ee*.4)){if(Bt(0,3,vt,0),Bt(3,R-.23,K,0),qa?.has(Fe)){const nt=n.children.length;v.add(n,Y,X.sign,Oe,it,Qe,et,R,Xe),n.children.length>nt&&b.push(n.children[nt])}const Ct=(nt,bt)=>[Oe+nt*Qe-et*.04/Ee,bt,it+nt*et+Qe*.04/Ee],tt=Xe?.stripe??.24,xt=R*(Xe?.rise??1)-.23,Rt=(nt,bt,Mn,At,an)=>L($,Ct(nt,Mn),Ct(bt,Mn),Ct(bt,At),Ct(nt,At),an);Rt(.025,tt,3,xt,lt),Xe&&(Rt(tt+.01,tt+.027,3,R-.23,we),Rt(.86,.98,3,Math.min(.39*R,15),lt),.13*R>3&&Rt(tt+.027,.86,3,Math.min(.13*R,5.5),vt))}else if(sn<6)Bt(0,R-.23,K,Ee>=2.1?Yt:0);else{const Ct=Math.max(1,Math.round((Ee+1e-9)/12)),tt=(xt,Rt,nt,bt)=>[Oe+xt*Qe-nt*et/Ee,Rt,it+xt*et+nt*Qe/Ee,xt*Ct*3,Rt*Ae/(R-.23),bt,be];for(let xt=0;xt<Ct;xt++){const Rt=xt/Ct,nt=(xt+1/3)/Ct,bt=(xt+1)/Ct,Mn=(At,an,ls,cs,Xa,Fn)=>L($,tt(At,ls,an,Fn),tt(cs,ls,an,Fn),tt(cs,R-.23,an,Fn),tt(At,R-.23,an,Fn),Xa);Mn(Rt,0,0,nt,lt,Yt),Mn(nt,.57,0,bt,K,Yt);for(const At of[nt,bt])L($,tt(At,0,0,0),tt(At,0,.57,0),tt(At,R-.23,.57,0),tt(At,R-.23,0,0),we);L($,tt(nt,R-.23,0,0),tt(bt,R-.23,0,0),tt(bt,R-.23,.57,0),tt(nt,R-.23,.57,0),de)}}}else{const lt=X.residential&&R>=18&&so(Ee)<=16&&Math.abs(Qe*_e+et*Be)<.2*Ee,vt=!te&&!lt&&Ee>2&&R>=2.6&&R<3.5&&Y.use!==De.other&&(!Ke||Y.use===De.house||Y.use===De.shop||Y.use===De.greenhouse||Y.use===De.barn);vt&&(Y.low??=[]).push($.pos.length/3),(Ze||gt)&&(Y.front??=[]).push($.pos.length/3),Bt(0,te?R:R-.23,K,!lt&&Ee>2&&(R>=3.5||(Ke>0||vt)&&!te)?Yt:0)}te||(Dn?Bt(R-.23,R+Dn.rise,K,0):Bt(R-.23,R,we,0))}if(l){for(let Ie=Y.start*3+1;Ie<$.pos.length;Ie+=3)$.pos[Ie]+=H;for(const Ie of pe)for(let Fe=0;Fe<Ie.length;Fe++){const[Te,Oe]=Ie.at(Fe-1),[it,Qe]=Ie[Fe],et=Math.ceil(Math.hypot(it-Te,Qe-Oe)/(te?16:6));let Ee=Te,Ze=Oe;for(let Nt=1;Nt<=et;Nt++){const on=Nt/et,mt=Te+(it-Te)*on,Pt=Oe+(Qe-Oe)*on,gt=Fs(l,Ee,Ze,mt,Pt)-.2;if(gt<H-.2){const zt=rs?Math.max(gt,H-.32):gt;if(L($,[Ee,zt,Ze],[mt,zt,Pt],[mt,H,Pt],[Ee,H,Ze],we),zt>gt){const Xt=(Yt,$t,Bt)=>[Yt,$t,Bt,Math.hypot(Yt-Te,Bt-Oe),zt-$t,0,-1];L($,Xt(Ee,gt,Ze),Xt(mt,gt,Pt),Xt(mt,zt,Pt),Xt(Ee,zt,Ze),we)}}Ee=mt,Ze=Pt}}}Y.end=$.pos.length/3,te?W++:X.size?q++:_++}const E=N("roads");for(const G of e.roads){const te=xs(G);let X;for(const ae of G.points){const pe=d(ae);if(X&&ss(X,pe,o/2+te,i/2+te)){G.bridge===!0?ue++:he++;break}X=pe}}for(const G of z.roads){const{paving:te,curb:X,margin:ae}=m.startRoad(G,E.pos.length/3),pe=G.points.map(d),ze=xs(G);if(G.bridge===!0){Ef(pe,ze,S.get(G),(...ce)=>L(E,...ce),p,te);continue}const I=Ua(pe,ze+ae);let J=0;for(let ce=1;ce<pe.length;ce++){const[ge,Q]=pe[ce-1],[P,R]=pe[ce],$=P-ge,H=R-Q,Y=Math.hypot($,H);if(Y<.01)continue;const ee=(oe,re,ye,be=0,Ue=0)=>{const Ae=I[ce-1],me=I[ce],Ve=H/Y,We=-$/Y;return[ge+$*oe+re*((Ae?.[0]??Ve)*(1-oe)+(me?.[0]??Ve)*oe),ye,Q+H*oe+re*((Ae?.[1]??We)*(1-oe)+(me?.[1]??We)*oe),re,J+Y*oe,be,Ue]},ie=G.roadClass==="path"?.106:.12;for(const[oe,re,ye]of[[ze+ae,.087,X],[ze,ie,te]]){const be=oe===ze?ze:0;for(const[Ue,Ae,me]of be?ja(S.get(G),J,Y):[[0,1,0]])L(E,ee(Ue,oe,re,be,me),ee(Ue,-oe,re,be,me),ee(Ae,-oe,re,be,me),ee(Ae,oe,re,be,me),ye);for(const Ue of ce===1?[0,1]:[1]){if(I[ce-1+Ue])continue;const Ae=me=>[ge+$*Ue+oe*Math.cos(me*Math.PI/6),re-.009,Q+H*Ue+oe*Math.sin(me*Math.PI/6)];for(let me=0;me<12;me++)T(E,ee(Ue,0,re-.009),Ae(me),Ae(me+1),ye)}}J+=Y}}for(const{line:G,tris:te}of Qr(z.roads,d)){const{paving:X}=m.startRoad({...G,lanes:1,width:3},E.pos.length/3);for(const[ae,pe,ze]of te)T(E,ae,pe,ze,X)}if(k.length){m.startRoad({surface:"asphalt"},E.pos.length/3);const G=new Re(15329503);for(const[te,X,ae,pe]of k)L(E,te,X,ae,pe,G)}for(const[G,te]of A){if(!te.pos.length)continue;const X=new kt;if(X.setAttribute("position",new Ye(te.pos,3)),X.setAttribute("color",new Ye(te.rgb,3)),X.computeVertexNormals(),X.setAttribute("street",new Ye(te.attr,4)),G!=="roads"){const pe=new Uint8Array(te.pos.length/3);for(const ze of te.parts){pe.fill(ze.use,ze.start,ze.end);for(const I of ze.low||[])pe.fill(ze.use+20,I,I+6);for(const I of ze.front||[])pe.fill(pe[I]+40,I,I+6)}X.setAttribute("facadeUse",new oa(pe,1))}G==="roads"&&(m.bindRoads(X),l&&ao(X,l));const ae=new dt(X,G==="roads"?m.road:m.wall);ae.userData.siteBackdrop=!0,ae.userData.__noGtao=!0,ae.receiveShadow=!0,n.add(ae),te.mesh=ae,G==="skyline"&&(ae.name="원경 건물"),G!=="roads"&&D.push({mesh:ae,parts:te.parts,far:G==="skyline",outside:!1})}const ne=Vf(C,d,l);ne&&n.add(ne);const Se=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],O=Mt-Math.max(Math.abs(a[0]),Math.abs(a[1]));let ve;const xe=Da(p,j.userData.treeShadows,l);if(xe&&l){const G=xe.mesh.geometry;xe.mesh.geometry=is(G,l,!0),G.dispose()}xe&&n.add(xe.mesh);const Pe=hf(n,je);return{group:n,shore:M,count:_,distantCount:W,illustrated:q,omitted:Z,cutRoads:he,cutBridges:ue,walls:p,level:l,setAerial(G,te){gf(D,G?te:null),m.setAerial(G),y=G===!0,w()},baseAt:(G,te,X)=>B.get(G)?.base??l?.(te,X)??0,displayed:G=>!!B.get(G)?.mesh?.visible,lighting(G){j.userData.applyWater?.(G),j.userData.applySeason?.(G),U?.material.userData.apply?.(G),ne?.material.userData.weather(G.weather),m.apply(G),x=G.night;const te=G.sun;xe?.paint(G.weather,G.night,te?.dir?{dir:[-te.dir[0],te.dir[1],te.dir[2]]}:te,G.season)},update(G,te=!1){const X=o/2-G.position.x,ae=G.position.z-i/2,pe=G.position.y;if(!ve||ve.x!==X||ve.z!==ae||ve.h!==pe||ve.walking!==te){ve={x:X,h:pe,z:ae,walking:te};let ze=!1;for(const I of D)if(I.far){const J=Math.max(Math.hypot(X,ae),Math.hypot(o,i)/2)>=O;(J||I.outside)&&Zs(I,Se,X,pe,ae,te),I.outside=J}else Zs(I,Se,X,pe,ae,te)&&(ze=!0);ze&&(Pe.sync?.(),xe?.refresh())}w()},dispose(){n.removeFromParent(),xe?.dispose(),j.removeFromParent();for(const G of j.children)G.geometry.dispose(),G.material.dispose();Pe();for(const G of n.children)G.geometry.dispose();U?.material.dispose(),ne?.material.dispose(),v.dispose(),m.dispose(),M?.dispose()}}}function Qf(e,t){if(!e?.sun||!t?.sun)return!1;const a=e.sun,o=t.sun;if(a.alt!==o.alt||a.az!==o.az||!a.dir||!o.dir||a.dir.length!==o.dir.length||a.dir.some((s,r)=>s!==o.dir[r]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(s=>s==="sun"||Object.hasOwn(t,s)&&Object.is(e[s],t[s]))}function uu(e,t,a,o){const{scene:i,camera:s,w:r,d:f}=e;let l,n,c,u,h,d;const m=i.children.find(A=>A.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,v=i.children.filter(A=>A.userData.yardStripe),x=new Set,y={value:null},b=[-.55,.64,.53],w=p?Gc(e,m,o):null;let M=null,z=null;function S(){if(!(!n?.group.visible||!d))return m?.geometry?.orbitSurface?.(r/2-s.position.x,s.position.z-f/2)}function g(){M&&s.near===M.near&&(s.near=M.base,s.updateProjectionMatrix()),M=null}function k(){if(g(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),l?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const A of x)A.visible=!0;x.clear()}}function C(){if(c){if(n){n.group.visible=!0;for(const D of v)D.visible&&(x.add(D),D.visible=!1);n.update(s,!!(t.fp?.on||t.fp?.trans)),n.lighting(c);const A=new Map;for(const{pts:D,owner:B}of n.walls||[])A.has(B)||A.set(B,[]),A.get(B).push(D.map(([N,T])=>[r/2-N,f/2+T]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),l.apply({...c,mapped:!!n}),y.value=c.sun?.dir||b,n?.level&&!d&&(d=oc(i,n.level,{...c,w:r,d:f,groundSun:y,grain:l.grain,shore:n.shore})),d){const A=n.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:f/2,radius:D,height(B,N){const T=r/2-B,L=N-f/2,V=D/Math.max(D,Math.hypot(T,L));return A(T*V,L*V)}}}h.apply(c),d?w?.show(c,n,A=>{const D={...c,sun:A};t.siteSun=A?.alt>0?A:null,a(t.siteSun?"현장":"기본"),n.lighting(D),l.relight(),y.value=A?.dir||b}):(w?.dispose(),w?.showVector(c,n)),o()}}function j(A,D=!1){if(D&&Qf(c,A)||!A&&!c)return;if(k(),(!A?.data||c?.data!==A.data||c?.terrain!==A.terrain||c?.bearing!==A.bearing||c?.offset!==A.offset)&&(n?.dispose(),n=null),(!u||!A||c?.terrain!==A.terrain||c?.offset!==A.offset||c?.bearing!==A.bearing||c?.data!==A.data||c?.season!==A.season||c?.weather!==A.weather||c?.night!==A.night)&&(u?.dispose(),u=null),c=t.siteContext=A,!c){w?.dispose(),a("기본");return}try{l??=ef(e),h??=Pi(e),A.data&&!n&&(n=Jf({...A,w:r,d:f,connected:p,wake:o}),i.add(n.group)),A.terrain&&!u&&(u=_i({...A,w:r,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,a(t.siteSun?"현장":"기본"),C()}catch(N){throw k(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,c=t.siteContext=null,a("기본"),N}}function U(){k(),w?.dispose(),u?.dispose(),u=null,l?.dispose(),n?.dispose(),h?.dispose(),h=null,n=null,l=null,c=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,o(),()=>{z===A&&(z=null)}},apply:j,suspend:k,resume:C,dispose:U,active:()=>!!c,clearOrbit(){const A=S();A&&Number.isFinite(A.minimum)&&(s.position.y=Math.max(s.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,D)=>!!n?.group.visible&&nr(e,t,A,D,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!c))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&s.position.y>40){const D=M&&s.near===M.near?M.base:s.near,B=s.position.y-(S()?.ground??0),N=Math.max(D,Math.min(12,B/32));N!==s.near&&(s.near=N,s.updateProjectionMatrix(),M={base:D,near:N})}else g();return n?.update(s,!!(t.fp?.on||t.fp?.trans)),n&&Ti(e.renderer.domElement,s,c.bearing),tr(e,c,n,t.fp?.on||t.fp?.trans),!!l.update()||!!A}}}const $n=(e,t,a)=>Math.max(t,Math.min(a,e));function eu({data:e,bearing:t=180,offset:a=[0,0]},o,i,s){const r=S=>en(S,t,a),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const g=Bi(S,r);if(!g||uo(g[0],o,i,g.slice(1)))continue;const k=Math.sqrt(Ge(S,a,!0)),C=$n(S.height||5,2,400);let j=0,U=0;for(const A of g[0])j+=A[0],U+=A[1];f.push({distance:k,height:C,angle:Math.atan2(j,U)})}f.sort((S,g)=>S.distance-g.distance);const l=e.roads.map(S=>Math.sqrt(Ge(S,a,!1))).sort((S,g)=>S-g),n=Math.max(o,i),c=f.slice(0,4),u=Math.max(0,...c.map(S=>S.height)),h=c[0]?.distance||0,d=l.length?Math.min(l[0]+9,c.length?2*h+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,v=-1/0;for(let S=0;S<12;S++){const g=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of c){const j=Math.cos(g-C.angle);k+=(j>.65?-3:-j)/(1+C.distance/50)}k>v&&(v=k,p=g)}const x=co({data:e,bearing:t,offset:a},o,i).filter(S=>S.kind!=="road"&&S.distance<100),y=x.filter((S,g)=>x.findIndex(k=>k.name===S.name)===g).slice(0,3);let b=m;if(y.length){let S=0,g=0;for(const k of y){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,g+=C*k.z/k.distance,b=Math.max(b,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,g)>.45&&(p=Math.atan2(-S,-g))}const w=y.length&&e.extra?.length?1.06:$n(.84+u*.002,.84,1.04),M=s>=1.8,z=Math.max(b*2/$n(s,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/$n(s,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function hu(e,t,a,o,i){if(!e?.data)return!1;const{rx:s,ry:r,span:f,vx9:l,vy9:n}=eu(e,t,a,o.aspect),c={rx:s,ry:-r,zoom:.88,dk9:1,vx9:l,vy9:n};if(!i(c))return!1;const h=2*(Math.hypot(o.position.x-t/2,o.position.z-a/2)/Math.cos(s))*Math.tan(o.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/h)})}export{fu as Controls,hu as moveOverview,uu as siteView};
