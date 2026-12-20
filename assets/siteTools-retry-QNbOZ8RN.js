const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as je,bT as Jt,j as I,cD as Io,cG as $s,e as Zs,r as Js,_ as Qs}from"./index-K9Jc0nRy.js";import{V as Qe,al as ei,I as Fo,D as gn,y as tn,L as _t,B as kt,F as Ke,ay as Qt,x as nn,M as pt,f as Ie,az as as,m as ro,t as ea,r as pn,s as ta,R as Rn,aA as ss,ah as vn,b as Ht,J as xn,aB as is,X as Eo,aw as rs,ao as fn,ap as na,O as ti,o as ni,aC as go,aD as vo,aE as oi,W as ls,w as fa,k as ai,aF as si,S as Dn,a9 as cs,n as lo,ar as ua,aG as ii,aH as da,C as ri,aI as li,T as ci,a5 as fs,aJ as fi,a2 as ui,aK as di}from"./vendor-three-dzB7JZT_.js";import{n as co,f as hi,s as kn,l as ha,a as us,t as qt,b as Xt,c as ds,i as fo,d as pi}from"./siteSources-retry-BacZ9n5l.js";import{bM as mi,bN as En,bO as gi,bP as xo,bQ as vi,bR as xi,bS as hs,bT as ps,bU as pa,bV as bi,bW as yi,bX as wi,bY as Mi,bZ as ms,b_ as ma,b$ as ki,c0 as ga,c1 as Si,c2 as zi,c3 as Ci,c4 as Ai,c5 as ji,c6 as oa,c7 as He,c8 as va,c9 as Mt,ca as en,cb as Ui,cc as xa,cd as aa,ce as uo,cf as Pi,cg as ba,ch as Bi,ci as Ri}from"./usePreviewWarm-CjJYJ0E3.js";import{l as bo,a as Di,b as Ii,h as gs,s as Fi,c as Ei,d as jt,e as Li,m as _i,t as Vi}from"./siteEnvironment-retry-DuyTSsXw.js";import{b as ya}from"./siteLocator-retry-BJDzPKtY.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-fEkTQwJ5.js";function Ni(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const Jn=new WeakMap;function vs(e,t){e.style.setProperty("--north",t+"deg")}function Ti(e,t){const s=Jn.get(e)||{};return s.node=t,Jn.set(e,s),s.angle!=null&&vs(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Wi(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(Ni(s,o[0],o[2])*10)/10;let a=Jn.get(e);a||Jn.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&vs(a.node,i))}const hn=new WeakMap,ft=new Qe,Oi=135;function Gi(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Hi(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function qi(e){const t=hn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function wa(e){const t=hn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Xi(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};hn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},r=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=r(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",c,!0)),hn.get(e)===o&&hn.delete(e)}}function Yi(e,t,s,o,i=16){const a=new Set,r=[];for(const f of e){const{name:l,half:n}=f;let{x:c,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=l.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(c<-24||c>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),v=Math.max(t-n-6,t/2),x=Math.min(Math.max(28,d+2),s-6);c=Math.max(p,Math.min(v,c)),u=Math.max(x,Math.min(s-6,u))}else if(c<n+5||c>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,v,x,y])=>c+n>p&&c-n<x&&u>v&&u-d<y))continue;if(!r.some(p=>Math.abs(c-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(r.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(m),r.length>=i))break}}return r}function Ki([e,t,s],[o,i,a],r){const f=o-e,l=a-s;if(i<.75*Math.hypot(f,l))return!0;for(const{pts:n,H:c,owner:u}of r){const d=u?.H??c;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,v]of n){const x=p-h,y=v-m,b=f*y-l*x;if(Math.abs(b)>1e-8){const w=((h-e)*y-(m-s)*x)/b;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*l-(m-s)*f)/b;if(M>=0&&M<=1)return!0}}h=p,m=v}}return!1}function $i(e,t,s){const[o,i,a,r]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,r+4]}function Zi(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[i],[l,n]=e[a];f>s!=n>s&&t<(l-r)*(s-f)/(n-f)+r&&(o=!o)}return o}const Ma=new WeakMap;function Ji(e){let t=Ma.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);Ma.set(e,t)}return t}function Qi([e,t,s],[o,i,a],r,f=2.5){const l=o-e,n=a-s,c=Math.hypot(l,n);if(c<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of r||[]){const{pts:v,H:x,owner:y}=p,[b,w,M,z]=Ji(p);if(M<u||b>d||z<h||w>m)continue;const S=y?.H??x;if(S<=Math.min(t,i)||y?.mesh?.visible===!1||Zi(v,e,s))continue;let[g,k]=v.at(-1);for(const[C,A]of v){const U=C-g,j=A-k,R=l*j-n*U;if(Math.abs(R)>1e-8){const B=((g-e)*j-(k-s)*U)/R;if(B*c>f&&B<.98&&t+B*(i-t)<S){const N=((g-e)*n-(k-s)*l)/R;if(N>=0&&N<=1)return!0}}g=C,k=A}}return!1}function er([e,t,s],[o,i,a],r,f,l){let n=.01,c=.99;const u=[[e,o,0,r],[t,i,0,f],[s,a,0,l]];for(const[d,h,m,p]of u){const v=h-d;if(Math.abs(v)<1e-8){if(d<=m||d>=p)return!1;continue}let x=(m-d)/v,y=(p-d)/v;if(x>y&&([x,y]=[y,x]),n=Math.max(n,x),c=Math.min(c,y),n>=c)return!1}return!0}function tr(e,t,s,o,i,a,r){let f=1/0,l=1/0,n=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,s]){if(ft.set(w,M,z).project(e),ft.z<-1||ft.z>1)continue;u++;const S=(ft.x+1)*i/2,g=(1-ft.y)*a/2;f=Math.min(f,S),n=Math.max(n,S),l=Math.min(l,g),c=Math.max(c,g)}ft.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(ft.x+1)*i/2,h=(1-ft.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/r,h-22/r,d+24/r,h+20/r];const m=i*.46,p=a*.44,v=Math.min(m,Math.max(44/r,n-f+14/r)),x=Math.min(p,Math.max(40/r,c-l+12/r)),y=(f+n)/2,b=(l+c)/2;return[y-v/2,b-x/2,y+v/2,b+x/2]}function nr({renderer:e,camera:t,w:s,d:o,h:i,scene:a},r,f,l){const n=e.domElement,c=hn.get(n);if(!c)return;const{host:u}=c,d=!!l;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(c.expanded||"");if(c.signature===h&&c.layout===f&&c.width===n.width&&c.height===n.height)return;c.layout!==f&&(c.places=co(r,s,o),c.nodeSizes.clear()),(c.width!==n.width||c.height!==n.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,v=u.clientHeight;if(!(p>0&&v>0))return;const x=u.getBoundingClientRect(),y=!!globalThis.__rot90,b=x[y?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const V of w){const L=V.dataset?.place;L&&M.set(L,V)}const z=[],S=a?.userData?.__neoBounds?.topH||i||5;d||z.push(tr(t,s,o,S,p,v,b));const g=u.parentElement?.querySelector?.(".ns-stamp");g&&g.offsetWidth>0&&z.push([g.offsetLeft-6,g.offsetTop-5,g.offsetLeft+g.offsetWidth+6,v]),z.push([0,0,p,Math.min(v*.12,46/b)],[0,v-42/b,p,v]);const k=typeof performance<"u"?performance.now():0;if(!c.blockedCache||k-c.blockedAt>220){const V=[],q=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],$=(x.width||p)*.85,he=(x.height||v)*.85,ue=new Set,fe=Se=>{if(!Se||ue.has(Se)||Se===u||Se===n||Se===g||Se.contains?.(u)||Se.contains?.(n))return;ue.add(Se);const ke=Se.getBoundingClientRect?.();ke&&ke.width>0&&ke.height>0&&(ke.width<$||ke.height<he)&&V.push($i(x,ke,y))};for(const Se of q)fe(Se);for(const Se of[n?.parentElement,n?.parentElement?.parentElement])for(const ke of Se?.children||[]){const ce=ke.getBoundingClientRect?.();ce&&ce.width>0&&ce.height>0&&ce.width<(x.width||p)*.55&&ce.height<(x.height||v)*.35&&fe(ke)}c.blockedCache=V,c.blockedAt=k}const C=[...z.map(V=>V.map(L=>L*b)),...c.blockedCache],A=[s/2-t.position.x,t.position.y,t.position.z-o/2],U=[t.position.x,t.position.y,t.position.z],j=c.expanded?[...c.places.filter(V=>V.name===c.expanded),...c.places.filter(V=>V.name!==c.expanded)]:c.places,R=[];for(const V of j){if(d&&V.kind==="road")continue;const L=f.baseAt?.(V.block,V.x,V.z)??0;if(V.kind==="road"&&Ki([V.x,L+1,V.z],A,f.walls)||V.block&&!f.displayed(V.block))continue;const q=M.get(V.name);if(!q)continue;let $=c.nodeSizes.get(q);$||($={w:q.offsetWidth||64,h:q.offsetHeight||26},c.nodeSizes.set(q,$));const he=c.expanded===V.name,ue=d?[Math.min(Math.max(V.height*.45,3.8),8.5),Math.max(3.6,V.height+1)]:V.height>14?[V.height+1.2,V.height*.55,V.height*.25]:[V.height>0?V.height+(V.kind==="park"?4:1.2):V.kind==="park"?4:V.kind==="road"?1:3.5];for(const[fe,Se]of[[V.x,V.z],...V.near?[V.near]:[]]){const ke=s/2-fe,ce=o/2+Se;for(const Pe of ue){const se=Pe+L,W=Math.hypot(ke-t.position.x,se-t.position.y,ce-t.position.z);if(d&&W>Oi||(d||t.position.y<S+6)&&er(U,[ke,se,ce],s,S,o)||(ft.set(ke,se,ce).project(t),ft.z>1||ft.z<-1))continue;const D=(1+ft.x)*p/2,ne=(1-ft.y)*v/2;if(!he&&(D<0||D>p||ne<0||ne>v)||Qi([fe,se,Se],A,f.walls,d?2.5:15))continue;const ze=V.kind==="road"?1:Gi(W,d,he),O=$.w*b*ze/2,ve=$.h*b*ze;R.push({...V,node:q,x:D*b,y:ne*b,half:O,boxH:ve,scaleFactor:ze,camDist:W,expanded:he})}}}const B=Hi(p*b,v*b,d),N=Yi(R,p*b,v*b,C,B),T=new Map;for(const V of N)T.set(V.node,V);const _=[];for(const V of w){const L=T.get(V);if(!L){V.style.visibility="hidden";continue}V.style.visibility="visible";const q=Math.round(L.x/b*2)/2,$=Math.round(L.y/b*2)/2,he=L.scaleFactor??1;V.style.transform=he===1?`translate(${q}px,${$}px) translate(-50%, -100%)`:`translate(${q}px,${$}px) translate(-50%, -100%) scale(${he})`;const ue=L.expanded||L.camDist<=140?1:Math.max(.86,Math.round((1-(L.camDist-140)*.14/450)*100)/100);if(V.style.opacity=ue===1?"":String(ue),!y&&Number.isFinite(x.left)&&Number.isFinite(x.top))_.push({name:L.name,kind:L.kind,left:x.left+L.x-L.half,right:x.left+L.x+L.half,top:x.top+L.y-L.boxH,bottom:x.top+L.y});else if(y&&typeof V.getBoundingClientRect=="function"){const fe=V.getBoundingClientRect();_.push({name:L.name,kind:L.kind,left:fe.left,right:fe.right,top:fe.top,bottom:fe.bottom})}}c.visibleRects=_}function or({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:r},f,l,n,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,v=new Qe;let x=1/0,y=-1/0,b=1/0,w=-1/0;for(const S of[0,s])for(const g of[0,p])for(const k of[0,o]){if(v.set(S,g,k).project(e),!(v.z>=-1&&v.z<=1))return!1;const C=u+h*(1+(c?v.y:v.x))/2,A=d+m*(1+(c?v.x:-v.y))/2;x=Math.min(x,C),y=Math.max(y,C),b=Math.min(b,A),w=Math.max(w,A)}if(y-x>h*.46||w-b>m*.46)return!1;const M=(l-(x+y)/2)/Math.max(22,(y-x)*.55),z=(n-(b+w)/2)/Math.max(22,(w-b)*.55);return M*M+z*z<=1&&r?.(l,n)!==!1}function ar(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=t();!c||n.target!==c.element||!c.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:c,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function r(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){r(n);const c=o;if(i(),!c||!n.isPrimary||n.button!==0||n.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const l={pointerdown:a,pointermove:r,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,c]of Object.entries(l))e.addEventListener(n,c,{capture:!0,passive:!0});return()=>{i();for(const[n,c]of Object.entries(l))e.removeEventListener(n,c,!0)}}const sr={spring:"04",summer:"07",autumn:"10",winter:"01"},ir=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function rn(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:r,forecast:f}=e,l=i==="now"?s.slice(0,10):s.slice(0,5)+sr[i]+"-15",n=a==="now"?s.slice(11,16):a,c=d=>mi({...o,date:l,time:d,bearing:r});let u=c(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?ir(+l.slice(5,7)):i,weather:f?.weather||e.weather}}function rr(e,t,s,o=globalThis){let i=!1,a,r,f;const l=()=>{i||(i=!0,a?.(),r!==void 0&&o.clearTimeout(r),t=s=a=r=f=null)},n=c=>{if(i)return;const u=s;l(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||o.document?.hidden)return n(c);f=c,c.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),r=o.setTimeout(()=>n(f),100)}),l}const lr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function cr(e,t,s,o,i){const a=e[t-1],r=e[t];let f=a[0]+s*(r[0]-a[0]),l=a[1]+s*(r[1]-a[1]),n=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&n<o;c+=i){const[u,d]=e[c],h=Math.hypot(u-f,d-l);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,l+=(d-l)*m/h,n+=m}return{x:f,y:l,length:n}}function fr({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>cr(e.points,t,s/o,50,m),r=a(-1),f=a(1),l=r.length+f.length,n=f.x-r.x,c=f.y-r.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,c)<.9*l)return;const u=i.elevation(f.x,f.y)-i.elevation(r.x,r.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const d=Math.atan2(n*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function ur(e,t,s){const o=hi(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",lr[i.surface],i.lanes&&i.lanes+"차로",a,fr(o,s)].filter(Boolean).join(" · ")}const dr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Qn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},dt=[0,0];function eo(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function hr({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=je.useState(!1);je.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const r=je.useRef(null);Jt.useLayoutEffect(()=>{const n=r.current.closest(".ns-stamp"),c=n.parentElement,d=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=c.getBoundingClientRect(),v=d.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-v+8)*c.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},m=new ResizeObserver(h);return m.observe(c),m.observe(d),h(),()=>m.disconnect()},[o]),je.useEffect(()=>{const n=r.current;let c;const u=()=>{clearTimeout(c),n.open&&(c=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(c),n.removeEventListener("toggle",u)}},[]),je.useEffect(()=>{function n(c){const u=r.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsx("div",{className:"ns-origin",children:I.jsxs("details",{ref:r,className:s?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),I.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&I.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Qn[e.forecast.weather]:Qn[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(ms,{}),e.osm&&!f&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),eo(f,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function pr({canvas:e,action:t,onPress:s}){const o=je.useRef(null),[i,a]=je.useState(null);return Jt.useLayoutEffect(()=>{const r=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(r.querySelector(".ns-dial-slot"));f();const l=new MutationObserver(f);return l.observe(r,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),Jt.useLayoutEffect(()=>i?Ti(e,o.current):void 0,[e,i]),i&&Io.createPortal(I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:r=>r.stopPropagation(),onClick:s,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,f)=>I.jsx("b",{style:{"--turn":f*90+"deg"},children:I.jsx("i",{children:r})},r)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function mr({category:e}){switch(e){case"station":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),I.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),I.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),I.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function gr({canvas:e,state:t,dimensions:s,onWake:o}){const i=je.useRef(null),[a,r]=je.useState(null),f=a?.data===t?.data?a?.name:null,l=je.useRef(t?.data),n=je.useRef(o);Jt.useLayoutEffect(()=>{l.current=t?.data,n.current=o}),Jt.useLayoutEffect(()=>Xi(e,i.current,{onExpand:d=>r(d?{data:l.current,name:d}:null)}),[e]),Zs(!!f,()=>{wa(e),r(null)},{esc:!0}),Jt.useLayoutEffect(()=>{f||wa(e),qi(e),n.current?.()},[e,f,t,s]);const c=je.useMemo(()=>co(t,...s),[t,s]),u=je.useMemo(()=>c.filter((d,h)=>c.findIndex(m=>m.name===d.name)===h),[c]);return I.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return I.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:I.jsxs(I.Fragment,{children:[I.jsx(mr,{category:d.category}),I.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?I.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?I.jsx("small",{children:d.range}):null]})},d.name)})})}function vr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[r,f]=i,l=je.useMemo(()=>hs(e,o,t,r,f),[e,o,t,r,f]),n=je.useMemo(()=>ps(e,a,t),[e,a,t]),c=Ai(e),u=e.roads.filter(y=>y.bridge),[d,h]=je.useState(null),m=ji(e,o,t,r,f),p=y=>y.map(([b,w])=>b+","+-w).join(" "),v=je.useRef(null),x=y=>{const b=new DOMPoint(y.clientX,y.clientY).matrixTransform(v.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if(oa(e,w))return h(e);h(null),s(w)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:v,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:y,east:b,north:w,south:M},z)=>I.jsx("rect",{x:y,y:-w,width:b-y,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((y,b)=>I.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((y,b)=>!y.bridge&&I.jsx("polyline",{points:p(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((y,b)=>I.jsx("polyline",{points:p(y.points),strokeWidth:y.width+1.8,stroke:ya.edge},"edge"+b)),u.map((y,b)=>I.jsx("polyline",{"data-bridge":"",points:p(y.points),strokeWidth:y.width,stroke:ya.deck},"deck"+b))]}),e.buildings.map((y,b)=>I.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[I.jsx("rect",{x:-r/2,y:-f/2,width:r,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:eo(!0,!1)})]}),(l.building||l.road||l.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{h(null),s(dt)},children:"중심 복원"})]})]})}function hu({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:r,hidden:f,close:l,clearRef:n,onLight:c,photoMode:u}){const[d,h]=je.useState(""),[m,p]=je.useState([]),[v,x]=je.useState(En),y=!!v.city&&!d.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=je.useRef(null);je.useEffect(()=>()=>w.current?.abort(),[r,o]);const[M,z]=je.useState(null),[S,g]=je.useState(null),[k,C]=je.useState(dt),[A,U]=je.useState(null),j=je.useMemo(()=>gi(S,k),[S,k]),[R,B]=je.useState("now"),[N,T]=je.useState("now"),[_,V]=je.useState("clear"),[L,q]=je.useState(null),[$,he]=je.useState(!0),ue=je.useMemo(()=>kn(j,k,L),[j,k,L]),fe=ue??L??180,Se=je.useMemo(()=>ur(j,k,M),[j,k,M]),[ke,ce]=je.useState(null),[Pe,se]=je.useState(""),[W,D]=je.useState(""),[ne,ze]=je.useState(null),[O,ve]=je.useState(null),[xe,Be]=je.useState(null),G=je.useRef(null),te=je.useRef(null),H=je.useRef(null),[re,me]=je.useState(!1);Jt.useImperativeHandle(t,()=>X);function Me(Y,pe=O){const ye=Y.read();Y.overview(pe)&&(H.current||(H.current=ye),me(!0))}function F(Y){return!H.current||!Y?.move(H.current)?!1:(H.current=null,me(!1),!0)}je.useEffect(()=>{if(!(!re||f||u||!O?.data))return ar(window,()=>a.current?.review,F)},[a,re,f,u,O?.data]);const Q=()=>a.current?.review,oe=xo.address||!!o,ie=()=>{w.current?.abort(),G.current?.abort(),G.current=null,D("")};function ae(){F(Q()),ie(),ve(null),Be(null),Q()?.site.apply(null)}je.useEffect(()=>{if(!O?.data)return;const Y=a.current?.review?.element;if(!Y)return;const pe=()=>{const ye=a.current?.review;ye?.element===Y&&Be(ye.site.summary())};return Y.addEventListener("neo-site-layout",pe),pe(),()=>Y.removeEventListener("neo-site-layout",pe)},[a,O?.data]),je.useEffect(()=>{n.current=ae}),je.useEffect(()=>{u&&F(a.current?.review)},[a,u]),je.useEffect(()=>()=>{n.current=null,G.current?.abort()},[n]);function de(Y){K(),h(Y),w.current=ki(Y,v,o,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&p(pe)})}function K(){ae(),q(null),U(null),p([]),g(null),z(null),C(dt),ce(null),se("")}function P(Y){K(),U(Y),v.province||h(Y.label||Y.latitude.toFixed(6)+", "+Y.longitude.toFixed(6))}async function E(Y,pe){ie();const ye=new AbortController;G.current=ye,D(Y),se("");try{const Ne=await pe(ye.signal);ye.signal.aborted||Ne()}catch(Ne){ye.signal.aborted||se(Ne instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ne.message||"지금은 불러올 수 없습니다.")}finally{G.current===ye&&ie()}}async function X(Y,pe,ye,Ne,Ve,Te){s?.();const Re={...Y,bearing:kn(Y.data)??180,season:"now",day:"now",offset:dt,weather:"clear"},st=await vi(Q,Ve,lt=>lt.site.apply(rn(Re)));if(Ve.aborted||!st)return;const{pin:bn,regional:yn}=Re;(Re.data?.extra?.length||Re.data?.places?.length&&co(Re,...st.dimensions).some(lt=>lt.kind!=="road"&&lt.distance<100))&&Me(st,Re),Te&&e?.(Te),x(ye),q(null),C(dt),h(ye.province?Ne:pe||bn.latitude.toFixed(6)+", "+bn.longitude.toFixed(6)),U({...bn,addressPin:Re.addressPin,regional:yn,osm:Re.osm,officialAddress:Re.officialAddress}),he(!yn),g(Re.data),z(Re.terrain),ce(Re.forecast),ve(Re),Be(st.site.summary()),c(st.light()),se(yn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Re.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Re.data?!Re.detail&&!Re.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Z(){if(K(),x(En),h(""),!navigator.geolocation)return se("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");E("위치 확인 중",async()=>{const Y=await new Promise((Ne,Ve)=>navigator.geolocation.getCurrentPosition(Ne,()=>Ve(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=ga(Y.coords.latitude+", "+Y.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const ye=Si(pe,Y.coords.accuracy);return()=>{ye.exact?(U(ye),h(pe.latitude+", "+pe.longitude)):p([ye]),se(ye.label+" · 지도에서 위치를 확인해 주세요.")}})}function ee(Y){const pe=Y||d;te.current?.querySelector('input[type="search"]')?.blur();const ye=!v.province&&ga(pe,{allowCenter:!1});if(ye)return P(ye);K(),E("주소 찾는 중",async Ne=>{const Ve=await zi(pe,Ne,o,v),[Te]=Ve;if(Ve.length===1&&!Te.confirmPlace&&!Te.regional&&!Te.missingRoads?.length&&(Te.source!=="Esri_KR"||Te.singleBuilding)){const Re=await bo(Te,Ne,R==="now"&&N==="now"&&_==="clear",!0,!0);return()=>{U(Te),g(Re.data),he(!0),z(Re.terrain),ce(Re.forecast),we({...Re,offset:dt,bearing:kn(Re.data)??180,season:R,day:N,weather:_})}}return()=>{p(Ve),Ve.length?Ve[0].warning&&!(Ve[0].lot&&Ve[0].verifyOnMap)?se(Ve[0].warning):Ve[0].regional&&!y&&se("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):se("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function J(Y){ze(null),E("현장 이동 중",async pe=>{const ye=await bo(Y,pe,R==="now"&&N==="now"&&_==="clear",!0,!0);return()=>{U(Y),he(!0),C(dt),g(ye.data),z(ye.terrain),ce(ye.forecast),x(En),p([]),h(Y.label||Y.latitude.toFixed(6)+", "+Y.longitude.toFixed(6)),we({...ye,offset:dt,bearing:L??kn(ye.data)??180,season:R,day:N,weather:_})}})}function ge(){E("주변 지도 읽는 중",async Y=>{const[pe,ye]=await Promise.allSettled([Di(A,Y),Ii(A,{signal:Y})]);if(pe.status==="rejected")throw pe.reason;const Ne=pe.value,Ve=[];return Ci(Ne)?(ye.status==="rejected"&&Ve.push("먼 지형은 불러오지 못했습니다."),()=>{g(Ne),z(ye.value||null),he(!0),C(dt),k!==dt&&ce(null),se(Ve.join(" "))}):()=>se(Ne.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const be=A&&xi(A,k);function le(){ae(),ce(null),E("예보 확인 중",async Y=>{const pe=await ha(be,{signal:Y,accepted:!0});return()=>{ce(pe),T("now"),B("now")}})}je.useEffect(()=>{r||ie()},[r]);function Ce(){if(!A&&(d.trim()||v.province||m.length)){if(!m.length)return ee();const pe=te.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(A&&!S&&!ke&&!O)return E("선택한 현장 불러오는 중",async pe=>{const ye=await bo(A,pe,A.regional||R==="now"&&N==="now"&&_==="clear",!1,!0);return()=>{g(ye.data),he(!A.regional),z(ye.terrain),ce(ye.forecast),we({...ye,osm:ye.osm||A.osm,offset:dt,bearing:kn(ye.data,dt,L)??L??180,season:R,day:N,weather:_})}});if(ke&&ke.expiresAt<=Date.now())return ce(null),se("예보가 만료되었습니다. 다시 조회해 주세요.");const Y={officialAddress:A?.officialAddress||A?.source==="Esri_KR",addressPin:ma(A),regional:!!A?.regional,osm:A?.osm||A?.source==="OpenStreetMap",pin:be||{latitude:36.8,longitude:127},bearing:fe,season:R,day:N,weather:_,data:$?j:null,terrain:$?M:null,offset:k,forecast:ke};O?.detail&&Y.data&&O.data===Y.data&&O.offset===Y.offset&&O.pin?.latitude===Y.pin.latitude&&O.pin?.longitude===Y.pin.longitude&&O.forecast===Y.forecast&&O.terrain===Y.terrain&&O.season===Y.season&&O.day===Y.day&&O.weather===Y.weather&&(Y.detail=O.detail),we(Y)}function we(Y){const pe=Q();if(!pe)return se("3D 화면을 준비 중입니다.");try{const ye=rn(Y);pe.site.apply(ye),Y.data&&(!O?.data||re&&(Y.data!==O.data||Y.offset!==O.offset||Y.bearing!==O.bearing))&&Me(pe,Y),Y.data||F(pe),ve(Y),Be(pe.site.summary()),c(pe.light()),Y.detail&&G.current&&(G.current=null,D("")),l()}catch{ae(),se("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}je.useEffect(()=>{if(!O?.detail||r)return;let Y=!1;const pe=rr(O.detail,()=>a.current?.review?.site,({forecast:ye,terrain:Ne,data:Ve=O.data,detail:Te=null})=>{if(Y||!a.current?.review)return;const Re={...O,detail:Te,forecast:ye,terrain:Ne,data:Ve};try{a.current.review.site.apply(rn(Re),!0),Ve!==O.data&&(g(Ve),Be(a.current.review.site.summary())),ce(ye),z(Ne),ve(Re),Te||se(ye?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const st={...O,detail:Te};a.current.review.site.apply(rn(st)),ve(st),se(Te?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{Y=!0,pe()}},[a,O,r]),je.useEffect(()=>{if(!O)return;const Y=new AbortController;let pe=!1;async function ye(){if(!(document.hidden||pe||Y.signal.aborted)){pe=!0;try{let Ve=O;if(O.forecast)try{const Te=await ha(O.pin,{signal:Y.signal,accepted:!0});if(Y.signal.aborted)return;(Te.time!==O.forecast.time||Te.expiresAt!==O.forecast.expiresAt)&&(Ve={...O,forecast:Te},ve(Ve),ce(Re=>Re===O.forecast?Te:Re))}catch{if(Y.signal.aborted)return;if(ce(null),O.data){const Te={...O,forecast:null};a.current?.review?.site.apply(rn(Te)),ve(Te),se("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else F(a.current?.review),ve(null),a.current?.review?.site.apply(null),se("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Ve.day==="now"||Ve!==O)&&a.current?.review?.site.apply(rn(Ve),!0)}catch{F(a.current?.review),ve(null),se("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Ne=setInterval(ye,6e4);return document.addEventListener("visibilitychange",ye),()=>{clearInterval(Ne),Y.abort(),document.removeEventListener("visibilitychange",ye)}},[a,O]);const Ue=(Y,pe,ye,Ne)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":Y,children:Object.entries(pe).map(([Ve,Te])=>I.jsx("button",{type:"button","aria-pressed":String(ye)===Ve,onClick:()=>Ne(Ve),children:Te},Ve))}),[Ee,Ae]=Q()?.dimensions||[],We=je.useMemo(()=>O?.data?.full&&Ee&&Ae?hs(O.data,O.bearing,O.offset,Ee,Ae):null,[O,Ee,Ae]),Xe=xe?.cutRoads||We?.road,Ye=xe?.omitted||We?.building,$e=xe?.cutBridges||We?.bridge,St=$e?Xe?"도로·교량":"교량":"도로",Vt=je.useMemo(()=>ps(O?.data,O?.addressPin,O?.offset),[O]),rt=Q()?.bounds(),Ze=!!(O&&A&&!u&&!O.regional&&!f&&!W);return je.useEffect(()=>(pa(Ze?()=>ze([{...O.pin,label:"현재 현장",addressPin:O.addressPin,osm:O.osm,officialAddress:O.officialAddress}]):null),()=>pa(null)),[Ze,O]),I.jsxs(I.Fragment,{children:[ne&&O&&!f&&I.jsx(bi,{api:a,bearing:O.bearing,points:ne,initialIndex:0,onPick:J,onClose:()=>ze(null)}),O?.data?.places?.length>0&&!u&&rt&&Q().element.parentElement&&Io.createPortal(I.jsx(gr,{canvas:Q().element,state:O,dimensions:Q().dimensions,onWake:()=>Q()?.site?.wake?.()}),Q().element.parentElement),O&&!f&&rt&&Q().element.parentElement&&Io.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":O.bearing,"data-buildings":O.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,rt.width-24)+"px"},children:[O.data&&!u&&I.jsx(pr,{canvas:Q().element,action:re?"내 건물 확대":"주변 조감도",onPress:()=>re?F(Q()):Me(Q())}),I.jsxs(hr,{canvas:Q().element,shown:O,overlap:!!(Xe||$e||Ye),children:[O.data?.missing||O.data?.truncated||!O.data&&O.emptyMap?I.jsx("span",{className:"ns-risk",children:O.emptyMap?"지도 자료 없음":O.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Xe||$e||Ye?I.jsx("span",{className:"ns-risk",children:Xe||$e?St+" 겹침 가능 · "+(Ye?"건물 겹침 가능":$e?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Vt?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),Q().element.parentElement),r&&I.jsxs("div",{className:"ns-editor",ref:te,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),O?.data&&!u&&I.jsx("button",{type:"button",onClick:()=>{re?F(Q()):Me(Q()),l()},children:re?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:Z,children:"내 위치"})]}),I.jsx(yi,{region:v,onChange:Y=>{K(),x(Y),h("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:wi(v),onKeyDown:Y=>{Y.key==="Enter"&&!Y.nativeEvent.isComposing&&(d.trim()||y)&&!W&&(Y.preventDefault(),ee())},onChange:Y=>de(Y.target.value)}),I.jsx($s,{label:"주소",disabled:!!W,onText:de},JSON.stringify([v.province,v.city,v.town,W,d])),!b&&I.jsx("button",{type:"button",disabled:!d.trim()&&!y||!!W,onClick:()=>ee(),children:y?"지도":oe?"검색":"위치 설정"})]}),m.length>0&&I.jsx(Mi,{api:a,bearing:L,openMap:y&&m[0]?.regional,points:m,onPick:P,onDirect:J,editor:!0,onAlternate:Y=>{const pe=v.town&&(!/[읍면]$/.test(v.town)||v.village)?Y.number:Y.address;h(pe),ee(pe)}}),(v.province||m[0]?.regional||A?.regional)&&I.jsx(ms,{}),m[0]?.source==="OpenStreetMap"&&eo(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:xo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:Y=>{const pe=Y.target.files[0];pe&&(K(),i(null),E("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ye=JSON.parse(await pe.text());if(!Array.isArray(ye)||!ye.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(ye),se("주소록 "+ye.length+"건을 열었습니다.")}}))}})]}),A&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!A.regional&&I.jsx("button",{type:"button",disabled:!!W,onClick:ge,children:"주변 지도 보기"}),xo.weather&&I.jsx("button",{type:"button",disabled:!!W,onClick:le,children:"현재 예보 조회"})]})]}),W&&I.jsx("div",{role:"status",children:W}),Pe&&I.jsx("div",{role:"status",className:"ns-notice",children:Pe}),S&&I.jsxs(I.Fragment,{children:[Ee&&Ae?I.jsx(vr,{addressPin:ma(A),data:j,offset:k,setOffset:Y=>{ie(),ce(null),C(Y)},bearing:fe,dimensions:[Ee,Ae]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&I.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:$,onChange:Y=>he(Y.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",ue!=null&&" · 도로 평행 "+Math.round(fe*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ue!=null&&I.jsx("button",{type:"button","aria-pressed":L==null,onClick:()=>q(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((Y,pe)=>I.jsx("button",{type:"button","aria-pressed":(ue==null?fe:L)===pe*90,onClick:()=>q(pe*90),children:Y},Y))]}),Se&&I.jsx("small",{className:"ns-street",children:Se}),S&&ue==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",fe,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:fe,onChange:Y=>q(+Y.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),Ue("계절",{now:"현재",...dr},R,Y=>{B(Y),ce(null)}),Ue("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},N,T),I.jsx("b",{children:"날씨"}),Ue("날씨",Qn,ke?"":_,Y=>{V(Y),ce(null)}),ke&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[Qn[ke.weather]," · ",ke.temperature," °C · 풍속 ",ke.wind," m/s"]}),I.jsxs("small",{children:[ke.time.replace("T"," ")," 한국 시각부터 ",ke.periodHours,"시간 예보 · 강수량 ",ke.precipitation,"mm"]}),eo(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",A?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",$&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),xe&&O?.data===j&&$&&O.bearing===fe&&O.offset===k&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",xe.buildings,"개",xe.illustrated?" · 대장 면적 기반 배치 추정 "+xe.illustrated+"개":""," · 겹친 윤곽 ",xe.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",xe.cutRoads,"곳",xe.cutBridges?" · 교량 "+xe.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{K(),x(En),i(null),h(""),T("now"),B("now"),V("clear"),c(Q()?.light()),l()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!W,onClick:Ce,children:"3D에 적용"})]})]})]})}function xr(e,t,s,o){if(!(o>0))return[];const i=e.filter(f=>f.jimok==="과"&&f.points?.length>=3).map(f=>({a:f,d:He(f,t,!0)})).filter(f=>f.d<s*s).sort((f,l)=>f.d-l.d),a=[];let r=3200;for(const{a:f}of i){const[l,n]=us(f.points),c=Math.hypot(l,n),u=l/c,d=n/c,h=([g,k])=>g*u+k*d,m=([g,k])=>k*u-g*d,p=g=>{const k=f.points.map(g),C=Math.min(...k),A=Math.max(...k);return[(C+A)/2,(A-C)/2]},[v,x]=p(h),[y,b]=p(m),w=Math.max(1.3-x,h(t)-v-s),M=Math.min(x-1.3,h(t)-v+s),z=Math.max(1.3-b,m(t)-y-s),S=Math.min(b-1.3,m(t)-y+s);for(let g=Math.ceil(w/5);g<=M/5&&r>0;g++)for(let k=Math.ceil(z/4);k<=S/4&&r>0;k++,r--){const C=[u*(v+g*5)-d*(y+k*4),d*(v+g*5)+u*(y+k*4)],A=Math.hypot(C[0]-t[0],C[1]-t[1]);if(A>s)continue;const U=va(f.points,C,!0);!U.inside||U.min<1.69||f.holes?.some(j=>{const R=va(j,C,!0);return R.inside||R.min<1.69})||a.push({p:C,d:A})}if(!r)break}return a.sort((f,l)=>f.d-l.d).slice(0,o*5).map(f=>f.p)}const xs=14,Et=34,to=135,un=1.24,bs=e=>e/2+(e<=6?2.1:4.6);function Lo(e,t,s,o,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Et)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let r=2;r<=Et-2;r++){const f=r/Et,l=s(e.en.map((n,c)=>n+(t.en[c]-n)*f),1.14);if(!l||e.top+(t.top-e.top)*f-2.48*f*(1-f)-l.y<5)return}const a=new Qe(0,1,0);for(let r=0;r<e.studs.length;r++){const f=e.studs[r],l=t.studs[r];let n=new Qe(f[0],e.top,f[2]);for(let c=1;c<=i;c++){const u=c/i,d=new Qe(f[0]+(l[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(l[2]-f[2])*u),h=d.clone().sub(n),m=h.length(),p=new ei().setFromUnitVectors(a,h.normalize()),v=d.clone().lerp(n,.5);o.push([v.x,v.y,v.z,.032,m,.032,0,2698545,!1,p]),n=d}}return!0}const Sn=(e,t)=>e[0]-t[0]||e[1]-t[1],Rt=e=>e[0]+","+e[1],br=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1];return o*a+i*r>0&&Math.abs(o*r-i*a)<1e-7},yr=Math.tan(Math.PI/8);function _o(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1],f=o*a+i*r;return f>0&&Math.abs(o*r-i*a)<=f*yr}const wr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Vo(e){return ys(e)}const Mr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function kr(e,t){return!Mr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function Sr(e){if(e.roads.length<2)return e;const t=new Map;if(ys(e.roads,t,e.full?.roads),!t.size)return e;function s(i){const a=new Set,r=[];for(const f of i){const l=t.get(f);l?a.has(l)||(a.add(l),r.push(l)):r.push(f)}return r}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function ys(e,t,s){const o=[],i=new Map;for(const l of e){if(!l?.points?.length||!l.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const n=[];for(const u of l.points){const d=n.at(-1);(!d||Sn(d,u))&&n.push(u)}if(n.length<2)continue;const c={...l,points:n,sourceRoad:l};o.push(c);for(const u of[0,n.length-1]){const d=Rt(n[u]);i.has(d)||i.set(d,[]),i.get(d).push({row:c,i:u})}}for(const{points:l}of o)for(let n=1;n<l.length-1;n++)i.delete(Rt(l[n]));if(s&&s.length>e.length){const l=new Set(e);for(const n of s)if(!l.has(n))for(const c of n.points)i.get(Rt(c))?.some(u=>u.row.bridge)&&i.delete(Rt(c))}const a=new Map;for(const l of i.values()){if(l.length!==2)continue;const[n,c]=l;if(n.row===c.row||!wr(n.row,c.row)||t&&!kr(n.row,c.row))continue;const u=({row:d,i:h})=>d.points[h?h-1:1];_o(u(n),n.row.points[n.i],u(c))&&a.set(Rt(n.row.points[n.i]),l)}const r=new Set,f=[];for(const l of o){if(r.has(l))continue;const n=a.has(Rt(l.points[0]));if(n&&a.has(Rt(l.points.at(-1)))||t&&!n&&!a.has(Rt(l.points.at(-1))))continue;const c=[];let u=l,d=n;const h=[];for(;u&&!r.has(u);){r.add(u),c.push(u.sourceRoad);const p=d?u.points.slice().reverse():u.points;for(const x of p){const y=h.at(-1),b=h.at(-2);y&&!Sn(y,x)||(b&&br(b,y,x)&&Math.hypot(x[0]-b[0],x[1]-b[1])<2e3&&h.pop(),h.push(x))}const v=a.get(Rt(p.at(-1)))?.find(x=>x.row!==u);u=v?.row,d=!!v?.i}Sn(h[0],h.at(-1))>0&&h.reverse();const m={...l.sourceRoad,points:h};if(t){if(c.length>1)for(const p of c)t.set(p,m)}else f.push(m)}if(!t){for(const l of o)r.has(l)||f.push(l.sourceRoad);return f.sort((l,n)=>Sn(l.points[0],n.points[0])||Sn(l.points.at(-1),n.points.at(-1))||l.width-n.width)}}function zr(e){if(!e.some(i=>i[8]))return new Fo;const t=new Fo(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),r=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(r));if(!f)continue;const l=Math.hypot(a,r);s.setX(i,f*a/l),s.setZ(i,f*r/l),o.getY(i)||o.setXYZ(i,a/l,0,r/l)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function ws(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),r=e.get(s.line)||[];for(const f of[-1,1]){const l=o+f*s.r/i,n=Math.min(1.5,.38*s.r);l<-n||l>t.length+n||r.push({c:t,side:f,at:l,half:a})}r.length&&e.set(s.line,r)}function Cr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:r,normalB:f,side:l,width:n}=e,c=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(b,w=c)=>b.map((M,z)=>M-l*(n/2+.15)*w[z]),d=u(i,r),h=u(a,f),[m,p]=s(d),[v,x]=s(h),y=[];for(const b of t){if(b.side!==l)continue;const{c:w,at:M,half:z}=b,S=(v-m)*w.dz-(x-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(v-m,x-p)||Math.abs(S)<.01)continue;const g=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(v-m)*g)*w.dx+(p-w.z+(x-p)*g)*w.dz;if(Math.abs(k-M)>1.6)continue;const C=g*o,A=z*o/Math.abs(S);if(C+A+1.2<0||C-A-1.2>o)continue;const U=d.map((B,N)=>B+(h[N]-B)*g),j=(h[0]-d[0])/o,R=(h[1]-d[1])/o;y.push({lo:C-A,hi:C+A,point:U,tx:j,tz:R})}return y}function Ar(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:r,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const l=Math.hypot(r,f);for(let n=1;n<e.points.length;n++){const[c,u]=e.points[n-1],d=e.points[n][0]-c,h=e.points[n][1]-u,m=d*f-h*r;if(!m||Math.abs(m)<.5*l*Math.hypot(d,h))continue;const p=((a[0]-c)*f-(a[1]-u)*r)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const v=((a[0]-c)*h-(a[1]-u)*d)/m;if(Math.abs(v)<=(i-o)/2)return!0}return!1})}function jr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const r of[i-1.2,i,a,a+1.2])r>.001&&r<t-.001&&s.push(r);function o(i){let a=0;for(const{lo:r,hi:f}of e)a=Math.max(a,1-Math.max(r-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const De=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Ur=new Set(["school","university","kindergarten","college"]),Pr=new Set(["civic","government","public","hospital","train_station"]),Br=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Ms=new Set(["greenhouse","glasshouse"]),ks=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ss=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),zs=new Set(["retail","supermarket","commercial","office","hotel"]),No=new Set(["factory","industrial","manufacture"]),To=new Set(["warehouse","hangar","shed"]);function Rr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(qt(e))/2,span:t}}function Cs(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,r=0,f=e.shops?.length||0,l=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=Rr(d?.points),v=Number(d?.height)||0,x=Number(d?.floors||d?.levels||d?.housingFloors)||0,y=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(b=>He(b,d.points[0],!0)===0);(v>=16||x>=5)&&l++,d?.industrial===!0||No.has(h)||To.has(h)||!d?.residential&&(y||!h&&x<=3&&(!v||v<=15)&&(p>=20&&m>=240||(x===1||!x&&v>0&&v<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):Ms.has(h)||ks.has(h)?(a++,n+=m):Ss.has(h)||d?.residential&&x>0&&x<=3?(r++,n+=m):zs.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(r+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&l<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&r>=1)&&l<=2&&f<4?"rural":t.length>=3||f>0||l>0?"urban":null}function Dr(e,t,{kind:s,levels:o,hall:i,district:a,area:r=0,span:f=0,inIndustrialZone:l=!1}={}){const n=De,c=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(Ms.has(c))return n.greenhouse;if(ks.has(c))return n.barn;if(Br.has(c))return n.religious;if(Ur.has(c))return n.school;if(Pr.has(c))return n.civic;if(e.industrial===!0)return To.has(c)?n.warehouse:No.has(c)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(c==="apartments")return n.apartment;if(Ss.has(c))return n.house;if(c==="office"||c==="hotel")return o<=4?n.shop:n.other;if(zs.has(c))return n.shop;if(c==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(To.has(c))return n.warehouse;if(No.has(c))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(l||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||r>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&r>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const As=new Set(["primary","secondary","tertiary"]),js=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Ir=new Set(["asphalt","paved"]),Fr=new Set(["driveway","parking_aisle","alley"]),Er=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),no=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),jn=e=>e!=null&&!["no","false","0"].includes(String(e));function Lr(e){return e.frontage===!1?!1:(As.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!jn(e.bridge)&&!jn(e.tunnel)&&!e.tracktype&&!jn(e.ramp)&&!jn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||js.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Wo(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function yo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?Wo(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Wo(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function _r(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(no))continue;let a=0,r=0;for(const[n,c]of i)a+=n,r+=c;const f=Number(o.floors??o.levels??o.housingFloors)||0,l=Er.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,r/i.length,l])}return t}function Vr(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))no(s?.point)&&t.push(s.point);return t}function Nr({a:e,dx:t,dy:s,length:o},i,a){let r=0,f=0;for(const[l,n,c]of i){const u=l-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++r>=3)return!0;c&&f++}}return!!(r>=2&&(f>=1||a.some(([l,n])=>{const c=l-e[0],u=n-e[1],d=c*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*c)<=48})))}function Tr({line:e,a:t,dx:s,dy:o,length:i},a,r){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Fr.has(e.service)||e.surface&&!Ir.has(e.surface)||a.length<6)return!1;let f=0,l=0,n=0;for(const[c,u,d]of a){const h=c-t[0],m=u-t[1],p=h*s+m*o,v=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&v<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&v<=36&&l++)}return!!(a.length>=10&&f>=6&&l>=3||f>=4&&l>=2&&(n>=2||r.some(([c,u])=>{const d=c-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function Wr(e,t){const{line:s,a:o,dx:i,dy:a,length:r}=e;let f=0,l;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const c=n.a[0]-o[0],u=n.a[1]-o[1],d=c*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(r,Math.max(d,h));if(p<=m)continue;const v=p-m<Math.min(4,.6*r,.6*n.length);if(v&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const x=((m+p)*.5-d)/(h-d),y=i*u-a*c+x*n.length*(i*n.dy-a*n.dx),b=(s.width+n.line.width)*.5;if(Math.abs(y)<b*.55||Math.abs(y)>b+10)continue;const w=y>0?1:2;if(v){const M=l;if(l={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||M.span+p-m<r-1e-8)continue}f|=w}return f}function Or(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Gr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=_r(t),o=Vr(e.shops),i=Cs(e)==="urban",a=[],r=[];let f=2048;const l=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!Lr(u)||!Array.isArray(u.points))continue;const d=yo(u,1),h=yo(u,-1),m=d!==null||h!==null;(d||h?l:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of l.concat(n).slice(0,130)){const h=jn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],v=u.points[m];if(!no(p)||!no(v))continue;const x=v[0]-p[0],y=v[1]-p[1],b=Math.hypot(x,y);b>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:v,dx:x/b,dy:y/b,length:b})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:v,explicit:x}=u,y=d.lanes>=4&&d.width>=10&&(js.has(d.surface)||!d.surface&&i),b=As.has(d.roadClass)&&d.width>=5&&(y||Nr(u,s,o)),w=i&&Tr(u,s,o);if(!x&&!b&&!w)continue;const M=Wr(u,a),z=d.width>=10||d.lanes>=4?2.4:!x&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||yo(d,S)===!1)continue;const g=Wo(d,S)??z,k=S*(d.width*.5+g*.5+.15),C=([j,R])=>[j-v*k,R+p*k],A={a:C(h),b:C(m),width:g,owner:d,side:S},U=c.get(S);if(U?.line===d&&Or(U,{...u,edge:A},k),c.set(S,{...u,edge:A}),r.push(A),r.length===384)return r}}return r}const ka=e=>Number.isFinite(e)&&Math.abs(e)<=Mt+.01,Hr=e=>Array.isArray(e)&&e.length===2&&ka(e[0])&&ka(e[1]),sa=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Hr),wo=e=>sa(e,3)&&Math.abs(qt(e))>2,Mo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],oo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Oo=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function qr({latitude:e,longitude:t}={}){const s=[[0,-Mt],[0,Mt],[1,-Mt],[1,Mt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,r=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(r)-r)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,r])=>Math.abs(o[a]-r)<.05&&Math.abs(i[a]-r)<.05)}function $n(e,t,s,o){const i=oo(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,r=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*r,l=u=>(u[0]-t[0])*r-(u[1]-t[1])*a,n=f(e.a),c=f(e.b);return Math.min(n,c)>=-1.5&&Math.max(n,c)<=i+1.5&&Math.abs(n-c)>=.96*oo(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=o}function Xr(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(!["wall","fence"].includes(r.kind))continue;const f=Oo(r.a,r.b,.5);for(const l of s){const n=l.points;if(a-=n.length,a<0)return;if(l.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&$n(r,d,m,8)}))continue;const c=He(l,f,!0);if(c<.25||c>64)continue;i.every(d=>!sa(d?.points,2)||(a-=d.points.length,a<0)?!1:He(d,f,!1)>(Math.sqrt(c)+(d.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function Yr(e){const t=[],s=qr(e?.origin||{}),o=new Set;let i=1600;function a(n,c,u,d=!1,h,m=!1,p=!1){const v=oo(n,c);if(v<.5||v>i||t.length>=160||s(n,c))return;const x=[n,c].map(y=>y.map(b=>Math.round(b*10)).join(",")).sort().join("/");o.has(x)||(o.add(x),i-=v,t.push({a:n.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of Mo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!sa(n.points,2)))for(let c=1;c<n.points.length;c++){if(n.inferred){const u=n.points[c-1],d=n.points[c];if(s(u,d)||t.some(h=>$n(h,u,d,1.6)||$n({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[c-1],n.points[c],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=Mo(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!wo(n.points))return!1;const c=n.housingFloors??n.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(qt(n.points))>=240});if(!r.length)return t;if(!e.estates?.length)return Xr(e,t,r,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let l=5e5;for(const n of Mo(e.estates,20)){if(!wo(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:c,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(wo))continue;const d=u.reduce((m,p)=>m+p.length,c.length),h=m=>(l-=d,l>=0&&He(n,m,!0)===0);if(!r.some(m=>m.points.every(h))){if(l<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],v=c[(m+1)%c.length],x=oo(p,v);if(s(p,v))continue;for(const g of f)!g.residential&&$n(g,p,v,1.5)&&(g.residential=!0);if(x<6||t.length>=160||i<.5)continue;const y=(v[0]-p[0])/x,b=(v[1]-p[1])/x,w=g=>(g[0]-p[0])*y+(g[1]-p[1])*b,M=g=>Math.abs((g[0]-p[0])*b-(g[1]-p[1])*y)<1.5;if(t.some(g=>M(g.a)&&M(g.b)&&Math.min(w(g.a),w(g.b))<x&&Math.max(w(g.a),w(g.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let g=0;g<z&&(a(Oo(p,v,g/z+S),Oo(p,v,(g+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));g++);}}return t}const Kr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Sa=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),za=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function $r(e,t,s,o,i,a){const r=a*a;for(const f of e){const l=f.b[0]-f.a[0],n=f.b[1]-f.a[1],c=Math.hypot(l,n);if(c<.4||Math.abs((l*o+n*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*l+(s-f.a[1])*n)/(c*c))),d=f.a[0]+l*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=r)return!0}return!1}function Zr(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const r=a.b[0]-a.a[0],f=a.b[1]-a.a[1],l=r*r+f*f;if(l<.01)continue;const n=((o-a.a[0])*r+(i-a.a[1])*f)/l;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Jr(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let r=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||r<4)break;if(!f||f.bridge||f.tunnel||!Kr.has(f.roadClass)||Sa.has(f.highway)||Sa.has(f.subclass))continue;const l=Number(f.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=l*.5;for(let c=1;c<f.points.length&&a.length<96&&r>=4;c++){const u=f.points[c-1],d=f.points[c];if(!za(u)||!za(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const v=h/p,x=m/p,y=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const w=-x*b,M=v*b,z=[];for(let S=0;S<y;S++){const g=S/y,k=(S+1)/y,C=(g+k)*.5,A=u[0]+h*C,U=u[1]+m*C;if(Math.max(Math.abs(A),Math.abs(U))>Mt-4)continue;const j=Zr(s,f,b,A,U),R=i(A+w*n,U+M*n),B=i(A+w*(n+j+4.5),U+M*(n+j+4.5)),N=i(A+w*(n+j+9),U+M*(n+j+9));if(![R,B,N].every(Number.isFinite))continue;const T=N-R,_=B-R;let V=null,L=0,q=0;if(T>=2&&_>=.65?(V="retaining",L=n+(j>0?j+.42:.52),q=Math.min(4.2,Math.max(2,Math.round(T*10)/10))):T<=-2&&_<=-.65&&j===0&&(V="guardrail",L=n+.36,q=.83),!V)continue;const $=A+w*L,he=U+M*L;if($r(o,$,he,v,x,2.4))continue;const ue=z[z.length-1];ue&&ue.kind===V&&Math.abs(ue.offsetDist-L)<.35&&Math.abs(ue.t1-g)<1e-6?(ue.t1=k,ue.height=Math.max(ue.height,q)):z.push({t0:g,t1:k,kind:V,offsetDist:L,height:q})}for(const S of z){if(a.length>=96||r<4)break;const g=(S.t1-S.t0)*p;if(g<4)continue;const k=Math.min(g,r),C=S.t0+k/p,A=[u[0]+h*S.t0+w*S.offsetDist,u[1]+m*S.t0+M*S.offsetDist],U=[u[0]+h*C+w*S.offsetDist,u[1]+m*C+M*S.offsetDist];r-=k,a.push({a:A,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function Us(e,t,s,o,i=[0,0],a,r=null){const f=Gr(e),l=Yr(e),n=[],c=r?Jr(e,r,f,l):[];if(!f.length&&!l.length&&!c.length)return n;const u=(g,k)=>g&&g[0]*g[0]+g[1]*g[1]>4/3?Math.hypot(...g)*(k/2+.15):0,d=f.reduce((g,k)=>Math.max(g,k.width*.5+.75,u(k.normalA,k.width),u(k.normalB,k.width)),2),h=new Map,m=g=>Math.floor(g/14),p=e.full||e;let v=42e3,x=12e5;function y(g,k,C=!1,A=!1,U=!1,j=!1){const R=g.points;if(!R?.length)return;let B=1/0,N=1/0,T=-1/0,_=-1/0;for(const[q,$]of R)B=Math.min(B,q),T=Math.max(T,q),N=Math.min(N,$),_=Math.max(_,$);const V=k+d,L={row:g,r:k,closed:C,gate:A,building:U,road:j,cost:R.length+(g.holes||[]).reduce((q,$)=>q+$.length,0)};for(let q=m(B-V);q<=m(T+V);q++)for(let $=m(N-V);$<=m(_+V);$++){if(--v<0)return;const he=q*100+$;h.has(he)||h.set(he,[]),h.get(he).push(L)}}for(const g of p.roads||[])g.bridge||y(g,Math.min(20,g.width/2||2.5)+.33,!1,!1,!1,!0);for(const g of p.buildings||[])y(g,.32,!0,!1,!0);for(const g of e.extra||[])y(g,.32,!0,!1,!0);for(const g of p.land||[])["water","beach"].includes(g.kind)&&y(g,.3,!0);for(const g of e.gates||[])y({points:[g]},2.5,!1,!0);const b=new Set;for(const g of e.roads||[])!g.bridge&&He(g,i,!1)<(g.width/2)**2&&b.add(g);const w=(g,k,C,A,U,j=!1,R="walk",B=k)=>{const[N,T]=t(g);if(Math.max(Math.abs(g[0]),Math.abs(g[1]))+k>Mt||oa(e,g)||!b.has(C)&&Math.abs(N)<s/2+k+1&&Math.abs(T)<o/2+k+1)return!1;const _=R==="guardrail"||R==="retaining";for(const{row:V,r:L,closed:q,gate:$,building:he,road:ue,cost:fe}of h.get(m(g[0])*100+m(g[1]))||[]){if(V===C||$&&R==="walk"||j&&he)continue;if((x-=fe)<0)return!1;const Se=$?(V.points[0][0]-g[0])**2+(V.points[0][1]-g[1])**2:He(V,g,q),ke=_&&ue?Math.max(.5,L-.33+B+.08):L+k;if(Se<ke*ke&&!(U.length&&Ar(V,A,U)))return!1}return!0},M=(g,k,C,A,U,j,R,B)=>{if(w(g,k,j,R,B))return C;if(!w(g,k,j,R,B,!0))return 0;const N=g[0]-A*(C*.5+.15),T=g[1]-U*(C*.5+.15),_=(h.get(m(g[0])*100+m(g[1]))||[]).filter(L=>L.building);for(const L of _)if((x-=L.cost)<0||He(L.row,[N,T],!0)<.22*.22)return 0;const V=[C,1.5,1.15,.85].filter((L,q,$)=>L<=C&&(q===0||$[q-1]-L>.05));e:for(const L of V){const q=(L+.15)*.5,$=N+A*q,he=T+U*q;for(const ue of _){if((x-=ue.cost)<0)return 0;if(He(ue.row,[$,he],!0)<(q+.12)**2)continue e}return L}return 0};let z=9e3;function S(g){const{a:k,b:C,owner:A,kind:U="walk",residential:j,side:R,normalA:B,normalB:N}=g,T=g.width??(U==="hedge"?.76:j?.5:.24),_=C[0]-k[0],V=C[1]-k[1],L=Math.hypot(_,V);if(!(L>.05))return;const q=Math.ceil(L/1.25),$=ne=>[k[0]+_*ne/q,k[1]+V*ne/q],he=U==="walk"?-V/L*(R||1):0,ue=U==="walk"?_/L*(R||1):0,fe=U==="walk"&&A?Cr(g,a?.get(A),t,L):[],Se=Math.hypot(T/2,L/(2*q)),ke=u(B,T),ce=u(N,T),Pe=ke&&!w(k,ke,A,0,fe,!1,U,T/2),se=ce&&!w(C,ce,A,L,fe,!1,U,T/2);let W=-1,D=T;for(let ne=0;ne<=q;ne++){if(--z<0||x<0||v<0||n.length>=420)return;const O=ne<q&&!(ne===0&&Pe)&&!(ne===q-1&&se)?U==="walk"?M($(ne+.5),Se,T,he,ue,A,(ne+.5)*L/q,fe):w($(ne+.5),Se,A,(ne+.5)*L/q,fe,!1,U,T/2)?T:0:0;if(O>0)W<0?(W=ne,D=O):O<D&&(D=O);else if(W>=0){if((ne-W)*L/q>=Math.min(L,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const ve={a:$(W),b:$(ne),kind:U,width:T,...g.height!=null?{height:g.height}:{},...g.agri?{agri:!0}:{},...g.stone?{stone:!0}:{},residential:j,side:R,dropA:W>0,dropB:ne<q,...U==="walk"&&D<T-1e-6?{backLimit:D-T*.5}:{},normalA:W===0?B:null,normalB:ne===q?N:null},xe=W*L/q;if(fe.length&&(ve.bands=fe.filter(Be=>Be.hi+1.2>xe&&Be.lo-1.2<ne*L/q).map(Be=>({lo:Be.lo-xe,hi:Be.hi-xe}))),U==="walk"&&(ve.normalA||ve.normalB)){const Be=re=>re?(_*re[0]+V*re[1])/L:0,G=R*(Be(ve.normalB)-Be(ve.normalA)),te=(ne-W)*L/q,H=ve.backLimit??T/2;te+Math.min((-T/2-.15)*G,H*G)>.001?n.push(ve):G<0&&ve.dropA!==ve.dropB&&!ve.bands?.length&&(ve.backLimit=Math.min(H,(te-.02)/-G),n.push(ve))}else n.push(ve)}W=-1,D=T}}}for(const g of f)S(g);for(const{a:g,b:k,width:C}of n)y({points:[g,k]},C/2);for(const g of l)S(g);for(const g of c)S(g);return n}const ko=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Ca(e,t){const s=[],o=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.25))continue;let f=0;for(let l=1;l<a.points.length;l++){const[n,c]=a.points[l-1],[u,d]=a.points[l],h=Math.hypot(u-n,d-c);h<.01||(s.push({line:a,x:n,z:c,u,v:d,start:f,length:h,r,dx:(u-n)/h,dz:(d-c)/h,left:Math.min(n,u)-r,right:Math.max(n,u)+r,low:Math.min(c,d)-r,high:Math.max(c,d)+r}),f+=h)}}function i(a,r,f,l,n){const c=a.r>=ko(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(r,a.length)),d=(f.r+a.r*n+.55)/l,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([m,p]),t.set(a.line,x)}if(!c)return;const v=o.get(a.line)||[];if(d>18){let x=Math.max(-r,-d),y=Math.min(a.length-r,d);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const w=(a.x+r*a.dx-f.x)*f.dx+(a.z+r*a.dz-f.z)*f.dz,M=a.r*l+.55,z=(-M-w)/b,S=(f.length+M-w)/b,g=(-.55-w)*b,k=(f.length+.55-w)*b,C=(f.r+.55)*l;x=Math.max(x,Math.min(z,S),Math.min(g,k)-C),y=Math.min(y,Math.max(z,S),Math.max(g,k)+C)}y>x&&(m=Math.min(m,a.start+r+x),p=Math.max(p,a.start+r+y))}v.push([m,p]),o.set(a.line,v)}s.sort((a,r)=>a.left-r.left);for(let a=0;a<s.length;a++){const r=s[a];for(let f=a+1;f<s.length&&s[f].left<=r.right;f++){const l=s[f];if(r.line===l.line||r.high<l.low||r.low>l.high||r.r<ko(r.line)&&l.r<ko(l.line)&&!t||r.line.bridge===!0!=(l.line.bridge===!0))continue;const n=r.dx*l.dz-r.dz*l.dx,c=Math.abs(n);if(c<.14)continue;const u=l.x-r.x,d=l.z-r.z,h=(u*l.dz-d*l.dx)/n,m=(u*r.dz-d*r.dx)/n,p=l.r+(r.line.roadClass&&l.line.roadClass?1.2:0),v=r.r+(r.line.roadClass&&l.line.roadClass?1.2:0);if(h<-p||h>r.length+p||m<-v||m>l.length+v)continue;const x=Math.abs(r.dx*l.dx+r.dz*l.dz);i(r,h,l,c,x),i(l,m,r,c,x)}}for(const a of o.values())a.sort((r,f)=>r[0]-f[0]);return o}const Go=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Qr=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function el(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const r=(a?.width||0)/2;if(!(!a||a.bridge===!0||Go.has(a.roadClass)||!(r>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[l,n]=a.points[f-1],[c,u]=a.points[f],d=Math.hypot(c-l,u-n);d<.05||s.push({line:a,x:l,y:n,dx:(c-l)/d,dy:(u-n)/d,len:d,r})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const r=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Go.has(a.roadClass)||!(f>=1.25)||!Array.isArray(r)||r.length<2)return a;let l=null;for(const c of[0,r.length-1]){const u=r[c],d=r[c===0?1:c-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const v=h/p,x=m/p;let y=!1,b=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,g=M.y+M.dy*z,k=Math.hypot(S-u[0],g-u[1]);if(k<=.05){y=!0;break}if(k>M.r+1.8)continue;const C=v*M.dy-x*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],j=M.y-u[1],R=(U*M.dy-j*M.dx)/C,B=(U*x-j*v)/C,N=M.r+Math.max(2.4,f*.8);if(R<=0||R>N||B<-.8||B>M.len+.8)continue;const T=Math.max(0,Math.min(M.len,B)),_=R+Math.abs(B-T);_<w&&(w=_,b=[M.x+M.dx*T,M.y+M.dy*T])}!y&&b&&(l??=r.map(M=>[M[0],M[1]]),l[c]=b)}if(!l)return a;o=!0;const n={...a,points:l};return t?.set(a,n),n});return o?i:e}function tl(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const l=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Go.has(f.roadClass)||Qr.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(l>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const n=f.points.map(t);for(let c=1;c<n.length;c++){const[u,d]=n[c-1],[h,m]=n[c],p=Math.hypot(h-u,m-d);p>=1.2&&s.push({line:f,x:u,z:d,u:h,v:m,len:p,r:l,dx:(h-u)/p,dz:(m-d)/p})}}if(s.length<2)return[];const o=new Map,i=72;let a=null;for(let f=0;f<s.length;f++){const l=s[f];for(let n=f+1;n<s.length;n++){const c=s[n];if(l.line===c.line)continue;const u=l.dx*c.dz-l.dz*c.dx;if(Math.abs(u)<.32)continue;const h=c.x-l.x,m=c.z-l.z,p=(h*c.dz-m*c.dx)/u,v=(h*l.dz-m*l.dx)/u;if(p<-c.r*.6||p>l.len+c.r*.6||v<-l.r*.6||v>c.len+l.r*.6)continue;const x=l.x+l.dx*Math.max(0,Math.min(l.len,p)),y=l.z+l.dz*Math.max(0,Math.min(l.len,p)),b=x*x+y*y;if(a&&b>a.distance)continue;const w=Math.round(x*2)+":"+Math.round(y*2);let M=o.get(w);const z=[];if(p>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:p}),l.len-p>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-p}),v>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:v}),c.len-v>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-v}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,g)=>S.ang-g.ang);for(let S=0;S<z.length;S++){const g=z[S],k=z[(S+1)%z.length];if(g.line===k.line)continue;let C=k.ang-g.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const A=Math.round(g.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(A))continue;const U=Math.sin(C),j=Math.cos(C),R=(k.r+g.r*j)/U,B=(g.r+k.r*j)/U,N=Math.min(4.6,Math.max(1.8,Math.min(g.r,k.r)*.9)),T=N/Math.tan(C/2);if(R+T>g.avail+1.2||B+T>k.avail+1.2)continue;if(!M&&(M={centre:w,distance:b,corners:new Map},o.set(w,M),o.size>i&&(o.delete(a.centre),a=null),o.size===i))for(const O of o.values())(!a||O.distance>a.distance)&&(a=O);const _=[-g.dz,g.dx],V=x+g.dx*R+_[0]*g.r,L=y+g.dz*R+_[1]*g.r,q=V+g.dx*T,$=L+g.dz*T,he=V+k.dx*T,ue=L+k.dz*T,fe=q+_[0]*N,Se=$+_[1]*N,ke=Math.atan2($-Se,q-fe);let ce=Math.atan2(ue-Se,he-fe)-ke;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const Pe=4,se=[];for(let O=0;O<=Pe;O++){const ve=ke+ce*O/Pe;se.push([fe+Math.cos(ve)*N,Se+Math.sin(ve)*N])}const W=V+(x-V)*.12,D=L+(y-L)*.12,ne=g.r<=k.r?g.line:k.line,ze=[];for(let O=0;O<Pe;O++)ze.push([[W,.1192,D],[se[O][0],.1192,se[O][1]],[se[O+1][0],.1192,se[O+1][1]]]);M.corners.set(A,{line:ne,tris:ze})}}}}const r=[];for(const f of[...o.values()].sort((l,n)=>l.distance-n.distance))if(r.length+f.corners.size<=i&&r.push(...f.corners.values()),r.length===i)break;return r}function Ps(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,r]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),l=Math.min(1,(r-t)/s);l<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=l:o.push([Math.max(i,f),l,0]),i=l)}return i<1&&o.push([i,1,1]),o}function Bs(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],r=e[o-1],f=e[o+1],l=i-r[0],n=a-r[1],c=f[0]-i,u=f[1]-a,d=Math.hypot(l,n),h=Math.hypot(c,u);if(Math.min(d,h)<.01)continue;const m=1+(l*c+n*u)/(d*h);m<.5||t*Math.abs(l*u-n*c)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(l/d+c/h)/m])}return s}const nl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Rs(e,t,s){const o=e.points;if(e.bridge||!nl.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const r=[o[0]];let f=0;for(let l=1;l<o.length-1;l++){const n=o[l],[c,u]=n,d=c-o[l-1][0],h=u-o[l-1][1],m=o[l+1][0]-c,p=o[l+1][1]-u,v=Math.hypot(d,h),x=Math.hypot(m,p);f+=v;const y=Math.atan2(d*p-h*m,d*m+h*p),b=Math.abs(y);if(b<.045||b>1.96||Math.min(v,x)<.85){r.push(n);continue}const w=Math.tan(b/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(v,x)/w,Math.min(3.4,i*.29)/(1-Math.cos(b/2))),z=M*w,S=Math.max(3,Math.ceil(b/.063));if(M<a+3.2||S>s.left||t?.some(([j,R])=>j<f+z&&R>f-z)){r.push(n);continue}const g=d/v,k=h/v,C=Math.sign(y),A=c-g*z,U=u-k*z;r.push([A,U]);for(let j=1;j<S;j++){const R=b*j/S,B=M*Math.sin(R),N=C*M*(1-Math.cos(R));r.push([A+g*B-k*N,U+k*B+g*N])}r.push([c+z*m/x,u+z*p/x]),s.left-=S}return r.push(o.at(-1)),r.length===o.length?e:{...e,points:r}}function Ho(e){const t=Sr(e),s=new Map,o=el(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,r=Ca(i.roads,a),f={left:640},l=i.roads.map((c,u)=>{const d=Rs(c,a.get(c),f);return d!==c&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:r};const n={...t,roads:l};return t.full&&(n.full={...t.full,roads:t.full.roads.map(c=>s.get(c)||c)}),{visual:n,junctions:Ca(l)}}const Ot=1024,ut=Ot/2;let ol,al;function Aa(e=!1){const t=new Uint8Array(Ot*Ot*4);let s=3417;const o=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(c,u,d,h,m,p){const v=Math.cos(m),x=Math.sin(m),y=Math.ceil(Math.abs(v*d)+Math.abs(x*h)),b=Math.ceil(Math.abs(x*d)+Math.abs(v*h)),w=1/(d*d),M=1/(h*h);for(let z=Math.max(4,Math.floor(u)-b);z<=Math.min(ut-5,u+b);z++){const S=z-u;for(let g=Math.max(4,Math.floor(c)-y);g<=Math.min(ut-5,c+y);g++){const k=g-c,C=v*k+x*S,A=v*S-x*k;if(C*C*w+A*A*M>1||e&&p&&!a&&Math.abs(A)>h*(1-C*C*w))continue;const U=(r+z*Ot+g)*4;p&&z>(a?54:88)?(t[U]=Math.min(225,e?p*(A>0?1.18:.71):Math.max(t[U],p*(A>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},l=function(c,u,d,h,m,p){const v=Math.cos(d)*h,x=Math.sin(d)*h;if(f(c+v*.5,u+x*.5,h*.56,m,d,0),c+=v,u+=x,p>0){const y=(o()-.5)*.52+(Math.PI/2-d)*.28;for(let b=-1;b<=1;b++){const w=d+y+b*(.48+o()*.6),M=b===0?.75+o()*.12:.55+o()*.24;l(c-b*b*v*.19,u-b*b*x*.19,w,h*M,m*.7,p-1)}}if(p<=2){const y=76+o()*66+.035*u;for(let b=0;b<(p?9:19);b++){const w=o()*6.283,M=Math.sqrt(o())*(p?16:27),z=3.2+o()*4.8;f(c+Math.cos(w)*M,u+Math.sin(w)*M,z,z*(.34+.28*o()),w+o()*.8,y*(.58+o()*.58))}}},n=function(c,u,d,h,m,p){const v=Math.cos(d)*h,x=Math.sin(d)*h;f(c+v*.5,u+x*.5,h*.55,m,d,0);const y=c+v,b=u+x;if(p>0){const w=p>=3?3:2;for(let M=0;M<w;M++){const z=(M+.35)/w,S=c+v*z,g=u+x*z;for(const k of[-1,1]){const C=d+k*(.72+.28*o())+(o()-.5)*.18;n(S,g,C,h*(.54-.12*z)*(1+.18*o()),m*.66,p-1)}}n(y,b,d+(o()-.5)*.16,h*(.64+.1*o()),m*.72,p-1)}if(p<=2){const w=68+o()*58+.032*b,M=p?14:26;for(let z=0;z<M;z++){const S=d+(o()-.5)*2.35,g=Math.sqrt(o())*(p?14:23),k=5.5+o()*6.5;f(y+Math.cos(S)*g,b+Math.sin(S)*g,k,k*(.14+.09*o()),S,w*(.54+o()*.54))}}};const a=i>=2,r=ut*((i&1)+(i>>1)*Ot);if(e){let c=function(u,d,h,m,p){const v=Math.cos(h)*m,x=Math.sin(h)*m;if(f(u+v*.5,d+x*.5,m*.53,.9+p*1.1,h,0),p)for(let y=-1;y<=1;y++){const b=y===0?1:.54+.36*o(),w=y*(.48+.74*o())+.32*(o()-.5)+.22*(1.57-h);c(u+v*b,d+x*b,h+w,m*(y===0?.78:.63+.15*o()),p-1)}else{const y=85+o()*100,b=a?32:11;for(let w=0;w<b;w++){const M=w/b,z=h+(w%2?1:-1)*(.45+.86*o()),S=a?13+17*o():10+11*o(),g=u+v*M+Math.cos(z)*S*.84,k=d+x*M+Math.sin(z)*S*.84;f(g,k,S,S*(a?.14:.38+.19*o()),z,y*(.65+.58*o()))}}};c(256,5,Math.PI*.5,125,4);for(const u of[-1,1])c(256,80,1.57+u*.85,108,3)}else if(a){n(256,10,1.57+(o()-.5)*.08,132,6.5,4);for(const c of[-1,1])n(256,52,1.57+c*(.78+.22*o()),92+o()*16,4.2,3)}else{l(256,6,1.57+(o()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*o()),85+o()*15,4,4)}if(!e){const c=new Float32Array(ut*ut);for(const u of[51,22,9,4]){const d=Math.ceil(ut/u)+1,h=Float32Array.from({length:d*d},()=>o()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<ut;p++){const v=p/u,x=v%1;for(let y=0;y<ut;y++){const b=y/u,w=b%1,M=Math.floor(b)+Math.floor(v)*d;c[p*ut+y]+=m*((1-x)*((1-w)*h[M]+w*h[M+1])+x*((1-w)*h[M+d]+w*h[M+d+1]))}}}for(let u=0;u<ut;u++)for(let d=0;d<ut;d++){const h=(r+u*Ot+d)*4;if(!t[h+2])continue;const m=c[u*ut+d];t[h]=Math.max(14,Math.min(225,t[h]*.66+m*1.75)),m<-51&&(t[h+2]=0)}}}return t}function Ds(e=!1){const t=e?al??=Aa(!0):ol??=Aa(),s=new gn(t,Ot,Ot);return s.generateMipmaps=!0,s.minFilter=tn,s.magFilter=_t,s.needsUpdate=!0,s}const sl=new Ie(7231815),il=new Ie(7886916),rl=[4877107,5798203,4152878,5337399].map(e=>new Ie(e)),ll=[3694395,4549955,3167542].map(e=>new Ie(e)),So=2*Math.PI,qo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function cl(e,t,s,o,i,a,r,f=0,l=null){const{pos:n,rgb:c,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const v=l===!0||p()<(r?.46:.24)&&l!==!1,x=v?ll:rl,y=x[Math.floor(p()*x.length)],b=v?il:sl,w=o*(v?3.35+.75*p():2.78+.82*p()),M=a+So*p();e.shadows.push({x:t,z:s,r:o,h:w,evergreen:v});function z(C,A,U,j,R,B,N,T,_,V,L){return n.push(t+C,f+A,s+U),u.push(j,R,B),c.push(N.r*T,N.g*T,N.b*T),d.push(_,V,L),n.length/3-1}function S(C){h.push(C,C+1,C+2,C+2,C+3,C)}const g=n.length/3,k=v?w*.82:w*.68;for(let C=0;C<6;C++){const A=M+C*So/6,U=Math.cos(A),j=Math.sin(A);z(.072*o*U,0,.072*o*j,U,0,j,b,.52,C,0,-1),z((v?.018:.022)*o*U,k,(v?.018:.022)*o*j,U,0,j,b,.82,C,k,-1);const R=g+C*2,B=g+(C+1)%6*2;h.push(R,R+1,B,R+1,B+1,B)}for(let C=0;C<10;C++){const A=M+2.39996*C,U=Math.cos(A),j=Math.sin(A),R=C/9,B=v?w*(.18+.54*R):w*(.245+.21*R),N=v?.76*(1-.74*R)+.05:.72*(1-R)+.13*p(),T=o*Math.sqrt(Math.max(.04,1-N*N))*(v?.62*(1-.42*R):.92),_=v?Math.min(w*1.02,B+w*(.28-.08*R)+.06*w*(p()-.5)):w*(.7+.31*R+.19*(p()-.5)),V=o*N;if(C<5){const $=n.length/3;for(let he=0;he<3;he++){const ue=A+So*he/3,fe=Math.cos(ue),Se=Math.sin(ue);z(o*.042*fe,B,o*.042*Se,fe,0,Se,b,.66,he,B,-1)}z(U*V*.72,B+(_-B)*.72,j*V*.72,U,0,j,b,.72,1,_,-1),h.push($,$+1,$+3,$+1,$+2,$+3,$+2,$,$+3)}const L=(v?2:0)+Math.floor(p()*2),q=(r?.78:.86)*(.72+.28*p());S(n.length/3);for(const[$,he]of[[-1,0],[1,0],[1,1],[-1,1]]){const ue=v&&he>0?.52:1,fe=U*V*he-j*T*$*ue,Se=j*V*he+U*T*$*ue,ke=(L%2+.5+.496*$)*.5,ce=(Math.floor(L/2)+.004+.992*he)*.5,Pe=Math.min(.92,q*(.34+.48*he+.12*R));z(fe,B+(_-B)*he,Se,U*.82-j*$,-.12+.78*he,j*.82+U*$,y,Pe,ke,ce,v?1:0)}}}const zo=new Map;function fl(e,t){let s=zo.get(t);s||(s={texture:Ds(t),users:0},zo.set(t,s)),s.users++;function o(){e.removeEventListener("dispose",o),--s.users===0&&(zo.delete(t),s.texture.dispose())}return e.addEventListener("dispose",o),s.texture}function Xo(e,t,s,o,i=null){if(!s.pos.length)return;const a=new kt;for(const[n,c]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))a.setAttribute(n,new Ke(c,3));a.setIndex(s.index);const r=new Qt({side:nn,vertexColors:!0}),f=fl(r,!!i);r.customProgramCacheKey=()=>"map-tree-sprays-v4-"+i,r.onBeforeCompile=n=>{n.uniforms.seasonTint={value:o},n.uniforms.sprays={value:f},n.uniforms.leafSeason=e.userData.leafSeason,n.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const l=new pt(a,r);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(l)}function ul(e,t=!1){const s=qo();let o=e?20117:8581;const i=()=>(o=o*16807%2147483647)/2147483647,a=new Ie(e?8410428:7496020),r=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(v=>new Ie(v)),f=Math.PI*2,l=e?3.08:2.68;function n([v,x,y],b,w,M,z,S,g,k,C){const A=1/Math.max(1,Math.hypot(v,y));return s.pos.push(v*A,Math.min(l,x),y*A),s.norm.push(b,w,M),s.rgb.push(z.r*S,z.g*S,z.b*S),s.uv.push(g,k,C),s.pos.length/3-1}function c([v,x,y],b,w,M){return[v+Math.cos(b)*w,x+M,y+Math.sin(b)*w]}function u(v,x,y,b,w=4){const M=Math.atan2(x[2]-v[2],x[0]-v[0]),z=Math.atan2(Math.hypot(x[2]-v[2],x[0]-v[0]),x[1]-v[1]),S=s.pos.length/3;for(let g=0;g<w;g++){const k=f*g/w,C=Math.cos(k),A=Math.sin(k),U=C*Math.cos(z)*Math.cos(M)-A*Math.sin(M),j=C*Math.cos(z)*Math.sin(M)+A*Math.cos(M),R=-C*Math.sin(z);for(const T of[v,x]){const _=T===v?y:b;n([T[0]+_*U,T[1]+_*R,T[2]+_*j],U,R,j,a,.68+T[1]*.12,g,T[1],-1)}const B=S+2*g,N=S+2*((g+1)%w);s.index.push(B,B+1,N,B+1,N+1,N)}}function d(v,x,y,b,w){const M=(e?2:0)+(i()<.5?0:1),z=r[Math.floor(i()*3)],S=l-v[1],g=c(v,x,y,Math.min(b,S*(.72+.27*i()))),k=(i()-.5)*Math.min(w*.48,Math.max(0,l-g[1])),C=s.pos.length/3;for(const[A,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=c(U?g:v,x+Math.PI/2,w*A,k*A),R=Math.cos(x)-Math.sin(x)*A*.74,B=Math.sin(x)+Math.cos(x)*A*.74,N=(.57+.69*j[1]/l)*(.67+.52*U);n(j,R,.23+.73*U,B,z,N,(M%2+.5+.494*A)*.5,(Math.floor(M/2)+.006+.988*U)*.5,e?1:0)}s.index.push(C,C+1,C+2,C,C+2,C+3)}const h=v=>[.038*Math.sin(v*6),v*l,.047*Math.sin(v*4)],m=e?t?18:29:t?12:16;let p=h(0);for(let v=0;v<m;v++){const x=v/(m-1),y=e?.22+.67*x:.235+.37*x,b=h(y),w=v*2.39996+.45*i(),M=U=>.065*Math.pow(1-U,.84)+.005;u(p,b,M(p[1]/l),M(y),v?5:9),p=b;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*x,g=c(b,w,.49*z,S*.37),k=c(g,w+.6*(i()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);u(b,g,C,C*.68),u(g,k,C*.72,C*.28,3);const A=t||e?2:3;for(let U=0;U<A;U++){const j=w+(U%2?-1:1)*(.52+.6*i())*(U===2?.1:1),R=U===A-1?k:g,B=c(R,j,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(R,B,C*.42,.004,3);const N=.19+.24*i();d(B,j,N,e?.31+.24*i():.43+.32*i(),e?.32-.14*x:.38),(!e||!t)&&d(B,j+1.2,N*.52,e?.43:.57,e?.22:.31)}}for(let v=0;v<5;v++)d(p,v*f/5,.18,l-p[1],e?.15:.32);return s}const dl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},hl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),pl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),ml=new Set(["motorway","trunk","primary","secondary","tertiary"]),gl=new Set(["driveway","parking_aisle","alley"]);function Is(e={}){const t=e.roadClass,s=t==="track",o=pl.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,r]=dl[hl.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=ml.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||gl.has(e.service),m=a===1&&!(l>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&l<2,p=!!e.tracktype&&!n&&l<2,v=t==="service"&&l<2;let x=0;!f&&!o&&!s&&!h&&!m&&!p&&!v&&l!==1&&(l>=2?x=!n&&!u&&d>0&&d<4.5?0:l:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):x=2));const y=x?u?2:1:0;return{surface:a,base:r,natural:f,track:s,walk:o,lanes:x,flow:y,centerline:x>=2&&y===1,edgeLine:x>=2&&(d>=5||n)}}function vl(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:r,flow:f}=Is(e),l=new Ie(s);t===0&&!e.surface&&(i||a)&&l.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,c=n<.45?l.clone().multiplyScalar(.69):new Ie(8948104);return{paving:l,curb:c,margin:n,info:[t,r,f,a?2:i?1:0]}}function xl(){const e=[];return{startRoad(t,s){const o=vl(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:r}=e[i],f=e[i+1]?.first??s;for(let l=a;l<f;l++)o.set(r,l*4)}t.setAttribute("roadInfo",new as(o,4)),e.length=0}}}const bl=`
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
`,yl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],wl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Ml(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=yl.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,r,f,l]=s[0];return{id:o,shell:i,accent:a,roof:r,stripe:f,signHeight:l,rise:1,...wl.get(t)}}function ao(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function kl(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[a],l=e[i][0]-r,n=e[i][1]-f,c=Math.hypot(l,n),u=ao(c);if(u<6||u>=16||Math.abs(l*t+n*s)>=c*.4)continue;const d=Math.sign(l*s-n*t),h=d*((r+l*.5)*t+(f+n*.5)*s)+c*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const Sl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],zl=[8424592,9606806,7572872,8750981,9605258],ht=e=>e-Math.floor(e),ja=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Ua=[11779783,14209472,5600922,10661817,6587043],Cl=[4023178,5858672,8359062,4287326],Al=[9656905,8281418,10252884],jl=[14275267,13353131,13816524],Ul=[4936024,8277308,4152954,7107191],Pl=[12696496,11183257,7764865,9335139,11906721],Bl=[7830913,8685704,7173241],Rl=[13813942,13221545,10841435],Dl=[6187891,7886410],Il=[9195843,8214346,12170151],Fl=[4935767,7030846],El=[13025975,11647681,10331821],Ll=[4023174,4287317,8014911];function _l(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(ht(t*17.31)*f.length))],r=f=>f[Math.min(f.length-1,Math.floor(ht(t*11.73)*f.length))];if(e===De.factory||e===De.warehouse){const f=e===De.warehouse?Math.floor(ht(t*13.7)*4):Math.floor(ht(t*17.31)*Ua.length);return{shell:Ua[f],roof:r(Cl)}}if(e===De.house){const f=ht(t*3.7)<.52;return{shell:a(f?Al:jl),roof:r(Ul)}}return e===De.shop?{shell:a(Pl),roof:r(Bl)}:e===De.school?{shell:a(Rl),roof:r(Dl)}:e===De.religious?{shell:a(Il),roof:r(Fl)}:e===De.greenhouse?{shell:13293272,roof:12372686}:e===De.barn?{shell:a(El),roof:r(Ll)}:e===De.civic?{shell:a([12894391,11843772,12365730]),roof:r([7239808,8159877])}:{shell:s,roof:o}}const Yo=1e-9,Fs=e=>e>=17-Yo;function Vl(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!Fs(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,f=-1/0,l=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;r=Math.min(r,m),f=Math.max(f,m),l=Math.min(l,p),n=Math.max(n,p)}const c=f-r,u=n-l;return u>=8-Yo&&o>=c*.85-Yo&&Math.abs(qt(e))>=1.8*c*u?o:0}function Nl(e,t,s){let o=1/0,i=1/0,a=0,r=1,f=0;for(let v=0,x=e.length-1;v<e.length;x=v++){const[y,b]=e[v],w=y-e[x][0],M=b-e[x][1];o=Math.min(o,y),i=Math.min(i,b);const z=Math.hypot(w,M);if(!z||z<a)continue;const S=w<0||w===0&&M<0?-1:1,g=w*S/z,k=M*S/z;(z>a||g>r||g===r&&k>f)&&(a=z,r=g||0,f=k||0)}const l=ht(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=ht(l*23.37),c=Vl(e,s,t,a,r,f),u=s?.residential?5:c?4:s?.floors?1:t<10&&Fs(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(ht(l*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:zl[Math.floor(ht(l*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*ht(l*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let v=0;for(const M of s.sign)v=Math.imul(v,31)+M.charCodeAt(0)>>>0;const x=Ml(s.sign);if(x)return{kind:u,seed:ht(v*.61803398875),pitch:3.8,levels:p,ux:r,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[y,b,w]=ja[v%ja.length];return{kind:u,seed:ht(v*.61803398875),pitch:3.8,levels:p,roof:w,shell:y,accent:b,ux:r,uy:f}}return s?.levels?{kind:u,seed:l,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:r,uy:f}:{kind:u,seed:l,pitch:m,levels:p,roof:h,shell:Sl[u-1][d],ux:r,uy:f,hall:c}}const Tl=`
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
`,Wl=`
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
`;function Ol(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const l=new ta({vertexColors:!0,side:nn,roughness:f?.98:.8});return l.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",l.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?bl:Tl)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Wl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=i(!0),r=i(!1);return{road:a,wall:r,...xl(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function Gl(e,t,s,o,i,a){if(!e||!(a>0)||!o&&!i)return 1;const r=e(t,s),f=a*.66;if(!Number.isFinite(r))return 1;let l=0,n=f;for(const c of[.5,1,1.5,2.25]){const u=e(t+o*f*c,s+i*f*c);if(!Number.isFinite(u))return 1;const d=f*(1-c)-(u-r);if(d<=0)return l+(c-l)*n/(n-d);l=c,n=d}return l}function Es(e,t=[],s){if(!globalThis.document)return null;const o=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=o;const r=a.getContext("2d");if(!r)return null;const f=new ro(a),l=new ea({map:f,transparent:!0,depthWrite:!1,color:924456}),n=new pt(new pn(i,i),l);n.position.y=.145,n.rotation.x=-Math.PI/2,n.renderOrder=4,n.userData.siteBackdrop=!0,n.userData.__noGtao=!0;let c="",u;function d(h,m,p,v){u=[h,m,p,v];const[x,y,b]=p?.dir||[.42,.76,-.35],w=-x/Math.max(y,.26),M=-b/Math.max(y,.26),z=[w.toFixed(2),M.toFixed(2),m,h,v].join("/");if(z!==c){c=z,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,o,o),r.setTransform(o/i,0,0,o/i,o/2,o/2),r.fillStyle="white",r.globalAlpha=m?.06:h==="clear"?.35:.14,r.beginPath();for(const{pts:S,H:g,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*g,A=M*g;for(let U=0,j=S.length-1;U<S.length;j=U++){const[R,B]=S[j],[N,T]=S[U];(N-R)*A-(T-B)*C<=0||(r.moveTo(R,B),r.lineTo(N,T),r.lineTo(N+C,T+A),r.lineTo(R+C,B+A),r.closePath())}}r.fill(),r.strokeStyle="white";for(const{x:S,z:g,r:k,h:C,evergreen:A,phase:U=0}of t){if(Math.abs(S)>i/2+30||Math.abs(g)>i/2+30)continue;const j=C*Gl(s,S,g,w,M,C),R=w*j*.66,B=M*j*.66;r.fillStyle="white",r.globalAlpha=.14,r.beginPath(),r.arc(S,g,.46*k,0,Math.PI*2),r.fill();const N=m?.025:h==="clear"?.14:.063,T=A?1:v==="winter"?.06:v==="spring"?.78:1;if(r.ellipse){r.globalAlpha=N*1.6,r.lineWidth=Math.max(.17,k*.12),r.beginPath(),r.moveTo(S,g),r.lineTo(S+R,g+B),r.stroke(),r.lineWidth=.13,r.globalAlpha=N;for(let _=0;_<18;_++){const V=_*2.39996+S*.81+g*.57,L=_/18,q=A?.26+.7*L:.43+.51*L,$=k*(Math.sin(U)>0?.78:1)*(A?.94-.68*L:.82-.4*L)*(.86+.14*Math.sin(_*17+S)),he=S+q*w*j+$*Math.cos(V),ue=g+q*M*j+$*Math.sin(V);if(r.globalAlpha=N*.68,r.beginPath(),r.moveTo(S+q*w*j*.68,g+q*M*j*.68),r.lineTo(he,ue),r.stroke(),T>.1){r.globalAlpha=N*T;const fe=k*(.28+.1*Math.sin(V));r.beginPath(),r.ellipse(he,ue,fe,.64*fe,V,0,Math.PI*2),r.fill()}}}r.globalAlpha=N*T;for(let _=0;_<5;_++){const V=_*2.4+S,L=_?.39*k:0;r.beginPath(),r.arc(S+R*(.64+.17*_)+L*Math.cos(V),g+B*(.64+.17*_)+L*Math.sin(V),k*(_?.47:.62)*(A?1.2-.15*_:1),0,Math.PI*2),r.fill()}}r.lineJoin="round",r.strokeStyle="white";for(const{pts:S,owner:g}of e)if(g?.mesh?.visible!==!1){r.beginPath();for(const[k,C]of S)r.lineTo(k,C);r.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])r.lineWidth=k,r.globalAlpha=C,r.stroke()}f.needsUpdate=!0}}return{mesh:n,paint:d,refresh(){u&&(c="",d(...u))},dispose(){n.geometry.dispose(),l.dispose(),f.dispose()}}}const yt=256;let Pa;function Hl(){const e=new Uint8Array(yt*yt*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*yt,a=s()*yt,r=4+s()*9,f=115+s()*112,l=40+155*s();for(let n=Math.floor(a-r);n<=a+r;n++)for(let c=Math.floor(i-r);c<=i+r;c++){const u=(c-i)/r,d=(n-a)/r,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+yt)%yt*yt+(c+yt)%yt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=l}}return e}function Ls(){Pa??=Hl();const e=new gn(Pa,yt,yt);return e.wrapS=e.wrapT=Rn,e.generateMipmaps=!0,e.minFilter=tn,e.magFilter=_t,e.needsUpdate=!0,e}const Ba={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function _s(e,t){const s=new Qe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Ba[a]||Ba.summer),r==="snow"?s.lerp(new Qe(1.16,1.18,1.22),.42):r==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=Ls(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Vs=1520,wt=1024,zn=wt/Vs,Co=new WeakMap;function ql(e){const t=new Uint8Array(wt*wt);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*zn*.5));for(let r=1;r<o.length;r++){let[f,l]=o[r-1],[n,c]=o[r];const u=Math.abs(n-f)<Math.abs(c-l);u&&([f,l]=[l,f],[n,c]=[c,n]),f>n&&([f,l,n,c]=[n,c,f,l]);const d=(n-f)*zn,h=(c-l)*zn;if(!(d>0))continue;const m=d*d+h*h;f=f*zn+(wt-1)/2,l=l*zn+(wt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),v=Math.min(wt-1,f+d+a+1);for(let x=p;x<=v;x++){const y=l+h*Math.min(1,Math.max(0,(x-f)/d)),b=(a+1)*1.415,w=Math.max(0,Math.ceil(y-b)),M=Math.min(wt-1,y+b);for(let z=w;z<=M;z++){if(--s<0)return null;const S=Math.max(0,Math.min(1,((x-f)*d+(z-l)*h)/m)),g=Math.sqrt((x-f-d*S)**2+(z-l-h*S)**2),k=u?x*wt+z:z*wt+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-g))))}}}}return t}function Xl(e){if(!e?.length)return null;Co.has(e)||Co.set(e,ql(e));const t=Co.get(e);if(!t)return null;const s=new gn(t,wt,wt,ss);return s.generateMipmaps=!0,s.minFilter=tn,s.magFilter=_t,s.needsUpdate=!0,s}function Yl(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),r=s*Math.PI/180,f=Math.cos(r),l=Math.sin(r),n=t?.coverGrid;if(n)for(let c=0;c<i.count;c++){const u=i.getX(c),d=i.getY(c),h=o[0]+u*f+d*l,m=o[1]-u*l+d*f;a[3*c]=Math.round(Xt(n,h,m)*255),a[3*c+1]=Math.round(Xt(n,h,m,"field")*255),a[3*c+2]=Math.round(Xt(n,h,m,"grass")*255)}e.setAttribute("siteCover",new vn(a,3,!0))}function Kl(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const r=Math.floor(a/o),f=a%o,l=t.getZ(a),n=t.getX(a),c=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const x=d*(p===0?1:p===1?3:8),y=a+x*o,b=a+x;r+x>=0&&r+x<i&&(h=Math.max(h,(t.getZ(y)-l)/Math.abs(t.getX(y)-n))),f+x>=0&&f+x<o&&(m=Math.max(m,(t.getZ(b)-l)/Math.abs(t.getY(b)-c)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new vn(s,1,!0))}const Ra={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Da={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},$l=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Zl=`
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
    float street=texture2D(siteRoad,en/${Vs}.+.5).r;
    float tail=smoothstep(${Mt-12}.,${Mt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Fi}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Ei).toFixed(3)};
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
`;function Jl(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:r,weather:f="clear",season:l="summer",night:n,sun:c,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();Kl(a);const v=Xl(i?.distantRoads),x=Ls(),y=d*Math.PI/180,b=new Float32Array([Math.cos(y),Math.sin(y),...h]),w=k=>{const C=new Ie(k);return f==="snow"&&C.lerp(new Ie(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Ie(3687519)),{value:C}},[M,z,S,g]=(Ra[l]||Ra.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:v},sitePaving:w(7567226),siteShore:{value:r||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:x},siteNoise:{value:o},sitePad:{value:new Ht(t/2,s/2)},siteSunDir:u||{value:new Qe(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:g,siteHaze:{value:new Ie(gs(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:Da[f]??Da.clear}}),k.vertexShader=$l+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Zl+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),v?.dispose(),x.dispose(),p.dispose()}}const mn=480,Ia=32;function Ns(e,t){const s=[0];for(let o=t;o<e&&o<=mn;o+=t)s.push(o);for(let o=mn+Ia;o<e&&o<=2080;o+=Ia)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function Fa(e,t,s,o){if(!e?.length)return null;const i=Ns(2112,o),a=i.length,r=new Uint8Array(a*a),f=l=>{let n=0,c=a-1;for(;c-n>1;){const u=n+c>>1;i[u]<=l?n=u:c=u}return n};for(const l of e){const n=Array.from({length:a},()=>[]);for(const c of[l.points,...l.holes||[]]){if(!c?.length)continue;let[u,d]=en(c.at(-1),s,t);for(const h of c){const[m,p]=en(h,s,t),v=Math.min(d,p),x=Math.max(d,p),y=b=>d===p?u:u+(m-u)*(b-d)/(p-d);for(let b=f(v),w=f(x);b<=w;b++){const M=i[b];v<=M&&M<x&&n[b].push(y(M));const z=d===p?u:y(Math.max(v,M)),S=d===p?m:y(Math.min(x,i[b+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||v>i.at(-1)||x<i[0])continue;const g=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=g;C<=k;C++)r[b*a+C]=r[(b+1)*a+C]=1}u=m,d=p}}n.forEach((c,u)=>{c.sort((d,h)=>d-h);for(let d=1;d<c.length;d+=2){const h=f(c[d-1]),m=f(c[d]);for(let p=h;p<=m;p++)i[p]>=c[d-1]&&i[p]<=c[d]&&(r[u*a+p]=1)}})}return(l,n)=>!!r[f(n)*a+f(l)]}function Ql(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,r,f=!1)=>{const l=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-r)*s/(e.north-e.south));if(l<0||l>=s||n<0||n>=s)return null;const c=4*(l+n*s),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?null:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function Cn(e,t){const s=new Map,o=f=>Math.floor(f/48);function i(f,l=0,n=!1){if(!f.points?.length)return;let c=1/0,u=1/0,d=-1/0,h=-1/0;for(const[v,x]of f.points)c=Math.min(c,v),d=Math.max(d,v),u=Math.min(u,x),h=Math.max(h,x);const m=l+5,p={item:f,radius:l,road:n};for(let v=o(Math.max(c-m,e[0]-t));v<=o(Math.min(d+m,e[0]+t));v++)for(let x=o(Math.max(u-m,e[1]-t));x<=o(Math.min(h+m,e[1]+t));x++){const y=v*1e4+x;s.has(y)||s.set(y,[]),s.get(y).push(p)}}return{add:i,blocked:(f,l)=>s.get(o(f[0])*1e4+o(f[1]))?.some(({item:n,radius:c,road:u})=>He(n,f,!u)<(c+l+.65)**2),contains:f=>s.get(o(f[0])*1e4+o(f[1]))?.some(({item:l})=>He(l,f,!0)===0)}}function Ko(e,t=rs,s=!1){const o=new Qt({color:e,side:t});return o.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${s?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},o.customProgramCacheKey=()=>"horizon-vegetation-1",o}function ec(e,t){const s=Ko(16777215,rs,!0),o=s.onBeforeCompile,i=Ds();return s.userData.crownLayer=!0,t&&(s.defines={...s.defines,WINTER_STAND:1}),s.addEventListener("dispose",()=>i.dispose()),s.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),s.onBeforeCompile=a=>{o(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},s}function tc({data:e,nearPoles:t=[],terrain:s,level:o,bearing:i=180,offset:a=[0,0],w:r=0,d:f=0,atlas:l,renderer:n,season:c,weather:u}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||n?.capabilities?.maxTextureSize<1024)return null;const h=d>0||n?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],v=(e.forestLots||[]).filter(F=>F?.points?.length),x=[...new Set([...m.land||[],...e.land||[]])],y=[...x.filter(F=>F.kind==="wood"&&F.points?.length),...v],b=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(o?.connected&&typeof s?.elevation=="function"),M=w&&b.length>0||v.length>0,{add:z,blocked:S}=Cn(a,w?1800:601),g=Cn(a,w?1800:601);for(const F of x)F.kind==="field"&&g.add(F,2);const k=(F,Q)=>ds(e.coverGrid,F,Q)||g.blocked(F,Q);for(const F of b)z(F);for(const F of[...x,...e.distantBeach||[],...s?.coast||[]])(!F.kind||F.kind==="water"||F.kind==="beach"||F.ocean)&&z(F,3);for(const F of p)z(F,(F.width||5)/2,!0);const C=F=>en(F,i,a),A=([F,Q])=>Math.hypot(F-a[0],Q-a[1]),U=(F,Q,oe=600,ie=140+Q)=>{if(A(F)<ie||A(F)>oe-Q||oa(e,F)||S(F,Q))return;const[ae,de]=C(F);if(Math.abs(ae)<r/2+Q+15&&Math.abs(de)<f/2+Q+15)return;const K=o?.(ae,de)??0;if(Number.isFinite(K))return[ae,K,de]},j=new xn,R=[],B=[],N=[],T=[],_=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(r/2,0,f/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let V=419;const L=()=>(V=V*16807%2147483647)/2147483647,q=Ql(l?.far),$=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],he=c==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ue=[],fe=([F,Q])=>{const oe=Math.sin(F*2.41+Q*5.83)*10427.47,ie=oe-Math.floor(oe),ae=ie<.46+.21*Math.cos(F/28)+.19*Math.sin(Q/35);ue.push(Math.abs(Math.floor(oe))%2,Number(ae),ie);const de=ae?he:$;return{isConifer:ae,color:new Ie(de[Math.floor(L()*de.length)]).multiplyScalar(.82+L()*.2)}},Se=h?M?880:245:M?3e3:680,ke=Cn(a,w?1800:601),ce=Cn(a,w?1800:601);for(const F of y){ke.add(F);for(const Q of F.holes||[])ce.add({points:Q})}for(const F of x)F.kind==="grass"&&ce.add(F);const Pe=(F,Q)=>{if(!o)return 0;const[oe,ie]=C([F,Q]),ae=o(oe+12,ie),de=o(oe-12,ie),K=o(oe,ie+12),P=o(oe,ie-12);return[ae,de,K,P].every(Number.isFinite)?Math.hypot(ae-de,K-P)/24:0},se=(F,Q)=>{if(!o)return 0;const[oe,ie]=C([F,Q]),ae=o(oe,ie);return Number.isFinite(ae)?ae:0},W=(F,Q,oe=!1)=>{const ie=[F,Q];if(ke.contains(ie))return!0;if(ce.contains(ie))return!1;if(Xt(e.coverGrid,F,Q)>.5)return!0;if(Xt(e.coverGrid,F,Q,"grass")>.5)return!1;const ae=!oe&&Pe(F,Q)>=.12;return q?.(F,Q,ae)??(M&&ae&&se(F,Q)>12&&Xt(e.coverGrid,F,Q,"field")<.3)},D=M?24:9;function ne(F,Q=600,oe=!1){if(_.length>=Se)return;const ie=Q>600&&A(F)>480,ae=oe?1.38+.55*L():(ie?2.75:2.15)+L()*(ie?2.45:2.1),de=U(F,ae,Q);if(!de||k(F,ae*1.06)||_.some(ge=>(F[0]-ge[0])**2+(F[1]-ge[1])**2<(Q>600?D:9)))return;_.push(F);const{isConifer:K,color:P}=fe(F),[E,X,Z]=de,ee=ae*(K?2.8+L()*1.35:2.3+L()*1.35),J=L()*Math.PI*2;R.push([E,X+ee*.5,Z,ae*(K?1.82:2.12),ee,1,J,P]),Q<=600&&B.push([E,X+ee*.17-.3,Z,.2,ee*.35+.6,.2,J,4932411])}if(w&&(q||e.coverGrid?.length||y.length)){const F=h?84:160,Q=Math.floor(Se*.8),oe=[];for(let ie=0;ie<F;ie++){const ae=ie*(h?31:61)%F*2*Math.PI/F,de=Math.cos(ae),K=Math.sin(ae);let P=-1/0,E;const X=[];for(let Z=180;Z<1740;Z+=h?60:32){const ee=[a[0]+Z*de,a[1]+Z*K];if(!W(...ee)||k(ee,6))continue;const J=U(ee,6,1800);if(!J)continue;const ge=(J[1]+10)/Z;ge>P&&(P=ge,E=ee),M&&Z<1580&&J[1]>8&&X.length<11&&Pe(...ee)>=.105&&X.push(ee)}E&&oe.push({i:ie,c:de,s:K,centre:E,bands:X.filter(Z=>Z!==E)})}for(let ie=0;ie<=11&&_.length<Q;ie++)for(const{i:ae,c:de,s:K,centre:P,bands:E}of oe){if(_.length>=Q)break;if(ie>E.length)continue;const X=ie===0?P:E[(ae+ie-1)%E.length],Z=X===P?h?3:6:h?1:2;for(let ee=0;ee<Z&&_.length<Q;ee++){const J=(ee-(Z-1)/2)*6.9+2*Math.sin(ee*5+ae),ge=L()*12-6,be=[X[0]-K*J+de*ge,X[1]+de*J+K*ge];if(!W(...be)||k(be,6))continue;const le=U(be,6,1800);if(!le)continue;const{isConifer:Ce,color:we}=fe(be),[Ue,Ee,Ae]=le,We=11.5+L()*10;R.push([Ue,Ee+We*.45,Ae,(Ce?7.8:9.4)+L()*2.8,We,1,0,we]),_.push(be)}}}const ze=_.length,O={left:640},ve=Vo(p).map(F=>Rs(F,null,O));if(y.length||e.coverGrid?.length||q){const F=Math.min(Se,_.length+(h?32:96)),Q=(ae,de)=>W(ae,de,!0),oe=[];for(const ae of ve){if(ae.bridge||ae.tunnel||ae.ramp||ae.motorroad||!(ae.width>=2&&ae.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(ae.roadClass))continue;let de=6;for(let K=1;K<ae.points.length;K++){const[P,E]=ae.points[K-1],X=ae.points[K][0]-P,Z=ae.points[K][1]-E,ee=Math.hypot(X,Z);if(ee>0&&ee<2e3){for(;de<ee;de+=11)for(const J of[-1,1]){const ge=J*(ae.width/2+5.7),be=[P+(de*X-ge*Z)/ee,E+(de*Z+ge*X)/ee],le=A(be);le>142&&le<480&&oe.push({p:be,dist:le,ux:X/ee,uy:Z/ee})}de-=ee}}}let ie=0;for(const{p:ae,ux:de,uy:K}of oe.sort((P,E)=>P.dist-E.dist)){if(_.length>=F||++ie>1200)break;const[P,E]=ae;Q(P,E)&&Q(P-2*de,E-2*K)&&Q(P+2*de,E+2*K)&&ne(ae,600,!0)}}const xe=M?3800:2300;if(q||y.length||e.coverGrid?.length)for(let F=0;F<xe&&_.length<Se;F++){const Q=F*2.39996323,oe=145+450*L(),ie=a[0]+oe*Math.cos(Q),ae=a[1]+oe*Math.sin(Q);if(!W(ie,ae))continue;const de=4+Math.floor((M?10:9)*L());for(let K=0;K<de;K++){const P=ie+L()*34-17,E=ae+L()*24-12;W(P,E)&&ne([P,E])}}if(M)for(let F=0;F<5400&&_.length<Se;F++){const Q=(F+317)*2.39996323,oe=220+1360*Math.sqrt(L()),ie=a[0]+oe*Math.cos(Q),ae=a[1]+oe*Math.sin(Q);if(Pe(ie,ae)<.1||se(ie,ae)<=8||!W(ie,ae))continue;const de=2+Math.floor(4*L());for(let K=0;K<de&&_.length<Se;K++){const P=ie+L()*36-18,E=ae+L()*36-18;Pe(P,E)>=.095&&W(P,E)&&ne([P,E],1650)}}const Be=Cn(a,601);_.forEach((F,Q)=>{A(F)<=606&&Be.add({points:[F,F]},R[Q][3]/2,!0)});const G=(F,Q)=>{if(Be.blocked(F,Q))return;const oe=U(F,Q,600,0);return oe&&{y:oe[1]}};for(const F of ve){if(T.length>=(h?28:70))break;const Q=F.width||5;if(F.bridge||F.tunnel||F.ramp||F.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(F.roadClass)||Q<2||Q>17||!F.points?.length)continue;let oe=xs,ie=0,ae;for(let de=1;de<F.points.length;de++){const[K,P]=F.points[de-1],E=F.points[de][0]-K,X=F.points[de][1]-P,Z=Math.hypot(E,X);if(Z>0&&Z<3e3){for(;oe<Z&&!(T.length>=(h?28:70));oe+=Et,ie+=Et){const ee=bs(Q),J=[K+(oe*E-ee*X)/Z,P+(oe*X+ee*E)/Z];if(A(J)+un<=to){const We=t.find(Ye=>Ye.sign===1&&Ye.width===Q&&Ye.roadClass===F.roadClass&&Math.hypot(Ye.en[0]-J[0],Ye.en[1]-J[1])<.01);if(!We){ae=null;continue}const Xe={...We,station:ie,near:!0};ae&&!ae.near&&Lo(ae,Xe,G,B,4),ae=Xe;continue}const ge=U(J,un,600,0);if(!ge||T.some(We=>Math.hypot(We[0]-J[0],We[1]-J[1])<28))continue;T.push(J);const[be,le,Ce]=ge,we=10.9+.9*Math.sin(J[0]+J[1]),Ue=Math.PI/2-Math.atan2(X,E)-i*Math.PI/180;N.push([be,le+we*.5-.35,Ce,.34,we+.7,.34,Ue,7960171]),B.push([be,le+we-.6,Ce,2.3,.22,.22,Ue,5262920]);const Ee=[-.91,-.49,.49,.91].map(We=>[be+Math.cos(Ue)*We,le+we-.37,Ce-Math.sin(Ue)*We,.13,.24,.13,0,7831413]);B.push(...Ee);const Ae={station:ie,angle:Ue,sign:1,en:J,top:le+we-.25,studs:Ee};Lo(ae,Ae,G,B,4),ae=Ae}oe-=Z}}}function te(F,Q){F.name=Q,F.userData.siteBackdrop=F.userData.__noGtao=!0;const oe=F.material.userData.crownLayer?R.reduce((ie,ae)=>Math.max(ie,ae[1]),-1/0)+190:56;F.onBeforeRender=(ie,ae,de)=>{F.geometry.setDrawRange(0,de.matrixWorld.elements[13]>=oe?0:1/0)},j.add(F)}function H(F,Q,oe,ie=Ko(16777215)){const ae=new fn(Q,ie,F.length),de=new na,K=new Ie;F.forEach(([P,E,X,Z,ee,J,ge,be],le)=>{de.position.set(P,E,X),de.scale.set(Z,ee,J),F[le][9]?de.quaternion.copy(F[le][9]):de.rotation.set(0,ge,0),de.updateMatrix(),ae.setMatrixAt(le,de.matrix),ae.setColorAt(le,K.set(be))}),te(ae,oe)}const re={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(R.length){const F=new pn;F.setAttribute("stand",new is(new Float32Array(ue),3)),H(R,F,"원경 수관",ec(w?re[u]??re.clear:0,c==="winter"))}N.length&&H(N,new Eo(.5,.5,1,16),"원경 전주 몸통"),B.length&&H(B,new Fo,"원경 줄기와 전주");const me=new Set([...e.buildings||[],...e.extra||[],...o?.connected?e.distantBuildings||[]:[]]),Me=[];for(const F of b){if(Me.length>(h?3500:9600))break;if(me.has(F)||!(F.height>0&&F.height<=650)||!F.points?.length||F.points.some(de=>A(de)<140||A(de)>600))continue;const Q=jt(F,C,96);if(!Q)continue;const oe=Q.rings.flat(),ie=oe.map(([de,K])=>o?.(de,K)??0),ae=ie.reduce((de,K)=>de+K,0)/ie.length+Number(F.height);if(!(!Number.isFinite(ae)||Math.max(...ie)>=ae)){for(const de of Q.faces)for(const K of de)Me.push(oe[K][0],ae,oe[K][1]);for(const de of Q.rings)for(let K=0;K<de.length;K++){const[P,E]=de[K],[X,Z]=de.at(K-1),ee=Math.min(o?.(P,E)??0,o?.(X,Z)??0)-.5;Me.push(P,ee,E,P,ae,E,X,ae,Z,P,ee,E,X,ae,Z,X,ee,Z)}me.add(F)}}if(Me.length){const F=new kt;F.setAttribute("position",new Ke(Me,3)),F.computeVertexNormals(),te(new pt(F,Ko(10328718,nn)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:_.length,poles:T.length,ridgeTrees:ze},{group:j,dispose(){j.removeFromParent();for(const F of j.children)F.dispose?.(),F.geometry.dispose(),F.material.dispose();j.clear()}}):null}function nc(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let r,f;const l={minimum:-1/0,ground:0};return(n,c)=>{if(n===r&&c===f||(r=n,f=c,l.minimum=-1/0,l.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(c)))return l;const u=n<0?-1:1,d=c<0?-1:1;let h=o-(n<0?1:0),m=i-(c<0?1:0),p=0;function v(x,y){l.minimum=Math.max(l.minimum,(y-.2)/x+1.7),x===1&&(l.ground=y)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const x=n===0?1/0:e[n>0?h+1:h]/n,y=c===0?1/0:t[c>0?m+1:m]/c,b=Math.min(x,y,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,S=s.getZ(z),g=s.getZ(z+a+1),k=n/w-c/M;if(k!==0){const j=(e[h]/w-t[m]/M)/k;j>p&&j<b&&v(j,S+(g-S)*(n*j-e[h])/w)}const C=(n*b-e[h])/w,A=(c*b-t[m])/M,U=s.getZ(z+(C>A?a:1));if(v(b,S*(1-Math.max(C,A))+U*Math.abs(C-A)+g*Math.min(C,A)),b===1)break;x<=y&&(h+=u),y<=x&&(m+=d),p=b}return l}}const qe=16,An=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function oc({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const l=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,g=-1/0,k=-1/0;for(const[C,A]of M.points)z=Math.min(z,C),g=Math.max(g,C),k=Math.max(k,A),S=Math.min(S,A);return{a:M,l:z-44,b:S-44,r:g+44,t:k+44}}),n=t*Math.PI/180,c=Math.cos(n),u=Math.sin(n),d=r?mn/qe:16,h=2*d+1,m=new Float32Array(h*h),p=r?Fa(e.coast,s,t,qe):null,v=r&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,x=Fa(v,s,t,qe);let y=0;function b(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const g=s[0]-M*c-z*u,k=s[1]+M*u-z*c,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let A=An((C-qe)/32);if(r&&(A*=An((2064-S)/220)),x?.(M,z)&&(A*=.12),r||(A*=An((243-S)/55)*An((224-Math.max(Math.abs(g),Math.abs(k)))/45)),!A)return 0;for(const{a:N,l:T,b:_,r:V,t:L}of l){if(g<T||g>V||k<_||k>L)continue;const q=Math.sqrt(He(N,[g,k],!0));if(A=Math.min(A,An((q-23)/21)),A===0)break}if(!A)return 0;const U=S>2e3?2e3/S:1,j=s[0]+(g-s[0])*U,R=s[1]+(k-s[1])*U,B=e.edgeWeight?.(j,R)??1;return B?((e.surfaceElevation??e.elevation)(j,R)-f)*B*A:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const S=b(M*qe,z*qe);if(!Number.isFinite(S))return null;m[(M+d)*h+z+d]=S,y=Math.max(y,Math.abs(S))}if(!r&&y<.25)return null;function w(M,z){if(r&&Math.max(Math.abs(M),Math.abs(z))>=mn){const R=b(M,z);return Number.isFinite(R)?R:0}const S=M/qe+d,g=z/qe+d,k=Math.floor(S),C=Math.floor(g);if(k<0||k>=h-1||C<0||C>=h-1)return 0;const A=S-k,U=g-C,j=k*h+C;return(1-Math.max(A,U))*m[j]+Math.min(A,U)*m[j+h+1]+(A>U?(A-U)*m[j+h]:(U-A)*m[j+1])}return r&&(w.connected=!0),w}function Ea(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=mn&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let r=0;r<3;r++){const f=r===0?t:r===1?s:t-s,l=r===0?o:r===1?i:o-i,n=Math.max(f,l);for(let c=(Math.floor(Math.min(f,l)/qe)+1)*qe;c<n;c+=qe){const u=(c-f)/(l-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function so(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([l])=>l!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=l=>s.flatMap(([,n])=>Array.from(n.array.subarray(l*n.itemSize,(l+1)*n.itemSize))),r=l=>{let n=0;for(let c=0;c<s.length;c++){const u=s[c][1].itemSize;for(let d=0;d<u;d++,n++)o[c].push(n===1?l[n]+t(l[0],l[2]):l[n])}};function f(l,n){if(n===3){for(let y=2;y<l.length;y++)r(l[0]),r(l[y-1]),r(l[y]);return}const c=y=>n===0?y[0]:n===1?y[2]:y[0]-y[2];let u=1/0,d=-1/0;for(const y of l)u=Math.min(u,c(y)),d=Math.max(d,c(y));const h=Math.round((u+d)/(2*qe))*qe;if(h<=u+1e-5||h>=d-1e-5)return f(l,n+1);const m=[],p=[];let v=l.at(-1),x=c(v)-h;for(const y of l){const b=c(y)-h;if(x*b<0){const w=x/(x-b),M=v.map((z,S)=>z+(y[S]-z)*w);m.push(M),p.push(M)}b<=0&&m.push(y),b>=0&&p.push(y),v=y,x=b}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let l=0;l<i.count;l+=3)f([a(l),a(l+1),a(l+2)],0);s.forEach(([l,n],c)=>e.setAttribute(l,new vn(new n.array.constructor(o[c]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function ac(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const r=3*s[a],f=3*s[a+1],l=3*s[a+2],n=t[l]-t[f],c=t[l+1]-t[f+1],u=t[l+2]-t[f+2],d=t[r]-t[f],h=t[r+1]-t[f+1],m=t[r+2]-t[f+2],p=c*m-u*h,v=u*d-n*m,x=n*h-c*d;for(let y=a;y<a+3;y++){const b=3*s[y];o[b]+=p,o[b+1]+=v,o[b+2]+=x}}for(let a=0;a<o.length;a+=3){const r=o[a],f=o[a+1],l=o[a+2],n=1/(Math.sqrt(r*r+f*f+l*l)||1);o[a]=r*n,o[a+1]=f*n,o[a+2]=l*n}const i=new vn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function ia(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,r=t.connected?mn/qe:16,f=x=>{if(t.connected)return Ns(o?Math.max(x/2,2112):x/2,qe);const y=[-x/2];for(let b=-r;b<=r;b++)Math.abs(b*qe)<x/2&&y.push(b*qe);return y.push(x/2),y},l=f(i),n=f(a),c=[],u=[],d=[],h=n.length;function m(x,y){const b=s?x:-x,w=-y,M=c.length/3;return c.push(b,w,t(x,y)),u.push(b/i+.5,w/a+.5),M}for(const x of l)for(const y of n)m(x,y);function p(x,y,b){s?d.push(x,b,y):d.push(x,y,b)}for(let x=0;x<l.length-1;x++)for(let y=0;y<h-1;y++){const b=x*h+y,w=b+h,M=b+h+1,z=b+1,S=l[x],g=n[y],k=l[x+1],C=n[y+1];if(k-S===qe&&C-g===qe||Math.max(Math.abs(S),Math.abs(g),Math.abs(k),Math.abs(C))>r*qe){p(b,w,M),p(b,M,z);continue}const A=qe*(Math.floor(S/qe)-Math.floor(g/qe));if(S-C>=A||k-g<=A){p(b,w,M),p(b,M,z);continue}const U=[[b,S,g],[w,k,g],[M,k,C],[z,S,C]],j=[],R=[];for(let B=0;B<4;B++){const[N,T,_]=U[B],[,V,L]=U[(B+1)%4],q=T-_-A,$=V-L-A;if(q>=0&&j.push(N),q<=0&&R.push(N),q*$<0){const he=m(T+(V-T)*q/(q-$),_+(L-_)*q/(q-$));j.push(he),R.push(he)}}for(const B of[j,R])for(let N=2;N<B.length;N++)p(B[0],B[N-1],B[N])}const v=new kt;return v.setAttribute("position",new Ke(c,3)),v.setAttribute("uv",new Ke(u,2)),v.setIndex(d),ac(v),v.parameters={...e.parameters},o&&!s&&(v.orbitSurface=nc(l,n,v.attributes.position)),v}function sc(e,t,s){if(!t)return;const o=new Map;function i(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const f=r.geometry,l=ia(f,t,!1,!!r.userData.reviewGround);let n;t.connected&&r.userData.reviewGround&&s?.grain&&r.material?.isMeshBasicMaterial&&(Yl(l,s),n=Jl(r,{...s,geometry:l})),o.set(r,{original:f,placed:l,reset:n}),r.geometry=l}const a=r=>i(r.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:f,placed:l,reset:n}]of o)n?.(),r.geometry===l&&(r.geometry=f),l.dispose();o.clear()}}function La(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,r,f=!1)=>{const l=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-r)/(e.north-e.south));if(!(l>=0&&n>=0&&l<t&&n<t))return null;const c=4*(l+n*t),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const Un=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Ao=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(Un),Tt=to;function ic({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:r,atlas:f,renderer:l,season:n,layout:c,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&r>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Js(m),v=l?.capabilities?.maxTextureSize??4096;if(p<2||v<1024)return null;const x=p===2||v<2048,y=x?6:12,b=x?28:64,w=P=>en(P,o,i),M=s||c?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Un),{visual:g}=Ho({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Us(g,w,a,r,i),C=Ao(z.buildings,e.buildings,e.extra),A=Ao(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Un),j=[...A.filter(P=>P.kind==="wood"),...U],R=A.filter(P=>P.kind==="field"),B=(P,E)=>{if(!s&&!c?.level)return 0;const X=M(P+4,E),Z=M(P-4,E),ee=M(P,E+4),J=M(P,E-4);return[X,Z,ee,J].every(Number.isFinite)?Math.hypot(X-Z,ee-J)/8:0};let N=U.length>0;if(!N&&(s||c?.level))for(let P=0;P<16;P++){const E=P*Math.PI/8;if(B(85*Math.cos(E),85*Math.sin(E))>=.14){N=!0;break}}const T=x?N?108:38:N||j.length?320:180,_=[],V=[],L=[],q=[],$=[];function he(P,E=0,X=!0,Z=!1){let ee=1/0,J=-1/0,ge=1/0,be=-1/0;for(const[we,Ue]of P.points)ee=Math.min(ee,we),J=Math.max(J,we),ge=Math.min(ge,Ue),be=Math.max(be,Ue);const[le,Ce]=i;le<ee-Tt-E||le>J+Tt+E||Ce<ge-Tt-E||Ce>be+Tt+E||_.push({row:P,l:ee-E,r:J+E,b:ge-E,t:be+E,pad:E,closed:X,fence:Z})}for(const P of[...C,...(e.distantBuildings||[]).filter(Un)])he(P,.45);for(const P of[...A,...(t?.coast||[]).filter(Un)])(!P.kind||P.ocean||["water","beach"].includes(P.kind))&&he(P,1);for(const P of Ao(z.roads,g.roads,e.distantRoads))he(P,(P.width||5)/2+.45,!1);for(const P of k)he({points:[P.a,P.b]},P.width/2+.22,!1,P.kind==="fence");for(const P of e.gates||[])he({points:[P]},2.5,!1);for(const P of e.gaps||[])he({points:[[P.west,P.north],[P.east,P.north],[P.east,P.south],[P.west,P.south]]});c?.group?.traverse?.(P=>{for(const E of P.userData.treeShadows||[])V.push(E)});function ue(P,E,X=!1,Z=!1,ee=null){const[J,ge]=P,[be,le]=w(P);if(Math.hypot(be,le)+E>Tt||Math.max(Math.abs(J),Math.abs(ge))+E>Mt||Math.abs(be)<a/2+15+E&&Math.abs(le)<r/2+15+E)return;for(const Ae of _){if(J+E<Ae.l||J-E>Ae.r||ge+E<Ae.b||ge-E>Ae.t||X&&Ae.fence)continue;if((Ae.row.points.length===1?(J-Ae.row.points[0][0])**2+(ge-Ae.row.points[0][1])**2:He(Ae.row,P,Ae.closed))<=(Ae.pad+E)**2)return}const Ce=Z?.61:1;if(V.some(Ae=>Ae!==ee&&(Ae.x-be)**2+(Ae.z-le)**2<((Ae.r+E)*Ce+(Z?0:.28))**2))return;const we=M(be,le);if(!Number.isFinite(we))return;const Ue=Z?1.35:.65,Ee=Z?.35:.1;for(const[Ae,We]of[[E,0],[0,E],[-E,0],[0,-E]]){const Xe=M(be+Ae,le+We);if(!Number.isFinite(Xe)||Math.abs(Xe-we)>E*Ue+Ee)return}return{x:be,y:we,z:le,r:E,phase:J*2.137+ge*4.711}}let fe=0;const Se=k.filter(P=>P.kind==="fence").sort((P,E)=>{const X=((P.a[0]+P.b[0])*.5-i[0])**2+((P.a[1]+P.b[1])*.5-i[1])**2,Z=((E.a[0]+E.b[0])*.5-i[0])**2+((E.a[1]+E.b[1])*.5-i[1])**2;return X-Z}),ke=x?2.4:2;for(const P of Se){if(fe>=b)break;const[E,X]=P.a,Z=P.b[0]-E,ee=P.b[1]-X,J=Math.hypot(Z,ee),ge=Math.max(1,Math.ceil(J/ke)),be=P.height??1.4,le=P.agri?.075:.095,Ce=P.agri?4020292:5988711,we=P.agri?6060131:9212568;for(let Ue=0;Ue<=ge&&fe<b;Ue++){const Ee=ue([E+Z*Ue/ge,X+ee*Ue/ge],.12,!0);if(!Ee)continue;const{x:Ae,y:We,z:Xe}=Ee;V.push(Ee),fe++,q.push([Ae,We+be*.5-.11,Xe,le,be+.22,le,0,Ce],[Ae,We+be+.02,Xe,le*1.34,.06,le*1.34,0,we])}}const ce=(P,E)=>P[0]-E[0]||P[1]-E[1],Pe=Vo(S);let se=Pe;Pe.length===S.length?g.roads!==S&&(se=Vo(g.roads)):Pe.some(P=>P.points.length>2)&&(se=Ho({roads:Pe}).visual.roads);const W=[],D=[];for(const P of se){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!["minor","service","tertiary","secondary"].includes(P.roadClass)||!(P.width>=2&&P.width<=14)||L.length>=y)continue;let E=xs,X=0,Z;const ee=P.points.reduce((J,ge,be,le)=>be?J+Math.hypot(ge[0]-le[be-1][0],ge[1]-le[be-1][1]):0,0);for(let J=1;J<P.points.length&&L.length<y;J++){const[ge,be]=P.points[J-1],le=P.points[J][0]-ge,Ce=P.points[J][1]-be,we=Math.hypot(le,Ce);if(we>0&&we<2e3){for(;E<we&&L.length<y;E+=Et)if(!(X+E<4||ee-X-E<4)&&!(E<4&&J>1&&!_o(P.points[J-2],P.points[J-1],P.points[J]))&&!(we-E<4&&J+1<P.points.length&&!_o(P.points[J-1],P.points[J],P.points[J+1])))for(const Ue of[1,-1]){const Ee=Ue*bs(P.width),Ae=[ge+(E*le-Ee*Ce)/we,be+(E*Ce+Ee*le)/we];if(Ue===1&&Math.hypot(Ae[0]-i[0],Ae[1]-i[1])+un>Tt)break;const We=ue(Ae,un);if(!We||L.some(Ze=>Math.hypot(Ze.x-We.x,Ze.z-We.z)<23))continue;const{x:Xe,y:Ye,z:$e}=We,St=8.65+.36*Math.sin(Xe+$e),Vt=-Math.atan2(Ce,le)-o*Math.PI/180+Math.PI/2;L.push(We),q.push([Xe,Ye+St/2-.3,$e,.21,St+.6,.21,0,10328462,!0],[Xe,Ye+St-.43,$e,2.15,.13,.13,Vt,7169886]);for(const Ze of[-.91,-.49,.49,.91])q.push([Xe+Math.cos(Vt)*Ze,Ye+St-.25,$e-Math.sin(Vt)*Ze,.11,.24,.11,0,7831413]);const rt={pos:We,en:Ae,sign:Ue,angle:Vt,width:P.width,roadClass:P.roadClass,station:X+E,top:Ye+St-.13,studs:q.slice(-4)};if(Lo(Z,rt,(Ze,Y)=>ue(Ze,Y,!1,!1,Z.pos),q)&&W.push({points:[Z.en,Ae],bottom:Math.min(Z.top,rt.top)-.62}),Z=rt,D.push(rt),Ue===1&&Math.hypot(Xe,$e)>to-Et-un)for(const Ze of[-Et,Et]){if(rt.station+Ze<0||rt.station+Ze>ee)continue;const Y=[Ae[0]+Ze*le/we,Ae[1]+Ze*Ce/we],[pe,ye]=w(Y);if(Math.hypot(pe,ye)+un<=to)continue;const Ne=M(pe,ye);Number.isFinite(Ne)&&W.push({points:[Ae,Y],bottom:Math.min(rt.top,Ne+9.75)-.62})}V.push(We);break}X+=we,E-=we}}}const ne=La(f?.near),ze=La(f?.far),O=(P,E,X=!1)=>ne?.(P,E,X)??ze?.(P,E,X),ve=(P,E)=>P.some(X=>He(X,E,!0)===0),xe=A.filter(P=>P.kind==="grass").concat(j.flatMap(P=>(P.holes||[]).map(E=>({points:E}))));let Be=13791;const G=()=>(Be=Be*16807%2147483647)/2147483647;function te(P,E,X=!1,Z=!1){if(!Z&&(ds(e.coverGrid,P,E)||R.some(J=>He(J,P,!0)<=E*E)))return;const ee=ue(P,E,!1,X);if(ee){for(const J of W)if(He(J,P,!1)<(E+1.1)**2&&(ee.cap=Math.min(ee.cap??1/0,J.bottom-ee.y-1.85),ee.cap<2))return;return ee}}function H(P,E=!1){V.push(P);const{x:X,y:Z,z:ee,r:J}=P,ge=E?.58+J*(.64+.46*G()):.48+J*(.55+.5*G()),be=E?J*(.76+.22*G()):J*(.72+.28*G());$.push([X,Z-.15,ee,J,ge,be,G()*6.283,new Ie(.72+.24*G(),.75+.22*G(),.7+.22*G()),E?1:0,null,P.cap,P.phase])}const re=[];for(const P of se){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!(P.width>=2&&P.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(P.roadClass))continue;const E=[];let X=6;for(let Z=1;Z<P.points.length;Z++){const[ee,J]=P.points[Z-1],ge=P.points[Z][0]-ee,be=P.points[Z][1]-J,le=Math.hypot(ge,be);if(le>0&&le<2e3){for(;X<le;X+=11){const Ce=X;for(const we of[-1,1]){const Ue=we*(P.width/2+3.1),Ee=[ee+(Ce*ge-Ue*be)/le,J+(Ce*be+Ue*ge)/le],Ae=Math.hypot(Ee[0]-i[0],Ee[1]-i[1]);Ae<Tt&&E.push({p:Ee,dist:Ae})}}X-=le}}E.sort((Z,ee)=>Z.dist-ee.dist||ce(Z.p,ee.p)),E.forEach((Z,ee)=>re.push({...Z,rank:ee}))}for(const{p:P}of re.sort((E,X)=>E.rank-X.rank||E.dist-X.dist||ce(E.p,X.p))){if($.length>=(x?16:32))break;if(ve(R,P))continue;const E=te(P,1.32+G()*1.15);!E||$.some(([X,,Z])=>Math.hypot(E.x-X,E.z-Z)<8)||H(E,$.length%4===1)}const me=$.length;let Me=0;const F=Math.min(T-$.length,x?24:84);for(const P of xr(R,i,Tt,F)){const E=te(P,1.18,!1,!0);if(E&&(E.cap=Math.min(E.cap??1/0,3.1+.42*Math.sin(E.phase)),H(E),++Me>=F))break}const Q=x?N?920:380:N||j.length?2600:1100;if(ne||ze||j.length||e.coverGrid?.length||N)for(let P=0;P<Q&&$.length<T;P++){const E=P*2.399963,X=16+116*Math.sqrt(G()),Z=i[0]+X*Math.cos(E),ee=i[1]+X*Math.sin(E),J=[Z,ee],[ge,be]=w(J),le=B(ge,be)>=.15,Ce=ve(j,J);if(!Ce&&ve(xe,J))continue;const we=Ce||Xt(e.coverGrid,Z,ee)>=.52;if(!we&&Xt(e.coverGrid,Z,ee,"grass")>.5)continue;if(!we){if(le&&!ne&&!ze){if(C.some(Ee=>He(Ee,J,!0)<225))continue}else if(!O(Z,ee,le)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Ee,Ae])=>O(Z+Ee,ee+Ae,le)).length<(le?2:3))continue}const Ue=te(J,1.25+(we?2.85:2.35)*G(),we||le);Ue&&H(Ue,G()<(le||ve(U,J)?.54:.44))}if(!$.length&&!q.length)return null;const oe=new xn,ie=new na,ae=new Ie;oe.name="근경 식생·도로변 시설",oe.userData.siteBackdrop=!0,oe.userData.counts={trees:$.length,roadside:me,poles:L.length,posts:fe},Me&&(oe.userData.counts.orchardTrees=Me),oe.position.set(a/2,0,r/2),oe.scale.x=-1;function de(P,E,X,Z){const ee=new fn(E,X,Z.length);ee.name=P,ee.receiveShadow=!0,ee.userData.siteBackdrop=ee.userData.__noGtao=!0,Z.forEach(([J,ge,be,le,Ce,we,Ue,Ee],Ae)=>{ie.position.set(J,ge,be),ie.scale.set(le,Ce,we),Z[Ae][9]?ie.quaternion.copy(Z[Ae][9]):ie.rotation.set(0,Ue,0),ie.updateMatrix(),ee.setMatrixAt(Ae,ie.matrix),ee.setColorAt(Ae,ae.set(Ee))}),E.morphAttributes.position&&(Z.forEach((J,ge)=>ee.setMorphAt(ge,{morphTargetInfluences:[J[8]?1:0]})),ee.morphTexture.needsUpdate=!0),oe.add(ee)}q.length&&de("도로변 전주·울타리 기둥",zr(q),new Qt,q);let K;if($.length){const P=_s(oe,null);oe.userData.applySeason({season:n});const E=[],X=[$.filter(Z=>!Z[8]),$.filter(Z=>Z[8]===1)];!Me&&(!X[0].length||!X[1].length)&&(X[0]=$.filter((Z,ee)=>ee%2===0),X[1]=$.filter((Z,ee)=>ee%2===1));for(let Z=0;Z<2&&Z<$.length;Z++){const ee=X[Z];if(!ee.length)continue;const J=Z===1,ge=ul(J,x);let be=0;for(let Ce=1;Ce<ge.pos.length;Ce+=3)be=Math.max(be,ge.pos[Ce]);for(const Ce of ee)Ce[10]&&(Ce[4]=Math.min(Ce[4],Ce[10]/be)),E.push({x:Ce[0],z:Ce[2],r:Ce[3],h:be*Ce[4],evergreen:J,phase:Ce[11]});Xo(oe,"근경 수목",ge,P,J?"pine":"broad");const le=oe.children.at(-1);oe.remove(le),le.geometry.setAttribute("treePhase",new is(Float32Array.from(ee,Ce=>Ce[11]),1)),de(le.name,le.geometry,le.material,ee)}if(delete oe.userData.treeShadows,l?.domElement&&(K=Es([],E,M)),K){if(s||c?.level){const Z=K.mesh.geometry;K.mesh.geometry=ia(Z,M,!0),Z.dispose()}K.mesh.name="근경 수목 그림자",K.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),oe.add(K.mesh)}}return{group:oe,poleEnds:D,dispose(){oe.removeFromParent(),K&&(oe.remove(K.mesh),K.dispose(),K=null);for(const P of oe.children)P.dispose(),P.geometry.dispose(),P.material.dispose();oe.clear()}}}const $o=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Pn=512,jo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,rc=`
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
}`,lc=`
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
}`,cc=`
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
}`;function _a(e,t){const s=new ls(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=_t,o.magFilter=_t,o.wrapS=fa,o.wrapT=fa,o.generateMipmaps=!1;return s}function fc(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=_a(o,i),r=_a(o,i),f=new kt;f.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));const l=new ti(-1,1,1,-1,0,1),n=new ni,c=new pt(f,null);c.frustumCulled=!1,n.add(c);const u=new go({glslVersion:vo,vertexShader:jo,fragmentShader:rc,uniforms:{nearMap:{value:t},texel:{value:new Ht(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new go({glslVersion:vo,vertexShader:jo,fragmentShader:lc,uniforms:{featA:{value:r.textures[0]},featB:{value:r.textures[1]},stepUv:{value:new Ht(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new go({glslVersion:vo,vertexShader:jo,fragmentShader:cc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Ht(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(r),e.render(n,l),c.material=d,e.setRenderTarget(a),e.render(n,l),c.material=h,e.setRenderTarget(r),e.render(n,l),h.uniforms.srcA.value=r.textures[0],h.uniforms.srcB.value=r.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,l)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,r.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const uc=`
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
};`;async function dc(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([uc],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,r)=>{const f=()=>{s?.removeEventListener("abort",l),i.terminate(),URL.revokeObjectURL(o)},l=()=>{f(),r(new DOMException("Aborted","AbortError"))};if(s?.aborted){l();return}s?.addEventListener("abort",l,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function hc(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const r=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const l=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!l.ok)throw new Error("material");const n=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");r.drawImage(n,0,0),i.set(r.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function pc(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=$o.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await dc(i,Pn,e)??await hc(i,Pn,e),r=new oi(a,Pn,Pn,$o.length);return r.wrapS=r.wrapT=Rn,r.generateMipmaps=!0,r.minFilter=tn,r.magFilter=_t,r.anisotropy=t,r.needsUpdate=!0,r}function mc(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:r}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Qe(...o.dir).normalize()}};let l=!1,n=!1,c=null;function u(h){n||!h?.near?.texture||(c?.dispose(),c=fc(e,h.near.texture),f.scanWeightA.value=c?.weightA??null,f.scanWeightB.value=c?.weightB??null,f.scanWeightsReady.value=c?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await pc(r,m);if(n||r.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${Pn}x${$o.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){l||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(l=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,c?.dispose(),c=null,f.scanWeightA.value=null,f.scanWeightB.value=null,l&&delete i.dataset.groundDetail}}}const Va=`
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
`;async function gc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([Qs(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:r,height:f,type:l}=new s().parse(i);if(r!==1024||f!==512||a.length!==4*r*f)return null;const n=new gn(a,r,f,ai,l);return n.colorSpace=si,n.wrapS=Rn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=tn,n.magFilter=_t,n.needsUpdate=!0,new Dn({side:cs,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Ie},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Na(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function vc({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,r=null,f=null,l=null,n=null,c,u=!1;function d(){a++,r&&o.material===f&&(o.material=r),r=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!l){const x=n=new AbortController;c=setTimeout(()=>x.abort(),12e3),l=gc(x.signal).then(y=>y&&(u||x.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):f=y).catch(()=>null).finally(()=>clearTimeout(c))}return l}async function p(x,y=x){const b=r?.uniforms??o?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!Na(x,y))return d(),!1;const M=++a,z=o.material,S=f||await m();if(!S||u||M!==a||i.dataset.aerial!=="active"||o.material!==z||!Na(x,y))return!1;z!==S&&(r=z);const g=S.uniforms;return g.horizon.value.copy(r.uniforms?.horizon?.value??new Ie(12374749)),g.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),g.targetAlt.value=x.alt*Math.PI/180,o.material=S,s?.(),!0}function v(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(c),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=l=n=null)}return{show:p,pause:d,dispose:v}}const Ta=[60,80],Zn=`smoothstep(${Ta[0]}.,${Ta[1]}.,length(blendView))`,Uo=new WeakMap;function Ts(e){return Uo.has(e)||Uo.set(e,{value:0}),Uo.get(e)}function Wa(e,t=0){Ts(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function xc(e,t,s,o,i){const a=new Map;function r(l){const n=t?.__neoTexCache?.near,c=l?.material;if(!n||c?.map!==n||!c.isMeshBasicMaterial||!c.transparent||!l.userData.siteBackdrop||a.has(l))return;const u=c.clone(),d=l.geometry.parameters,h=l.position,m=({position:p})=>new Qe((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,v){c.onBeforeCompile.call(this,p,v),p.uniforms.yardAerialRadius=Ts(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Ht(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
      `)},l.material=u,a.set(l,()=>{l.material===u&&(l.material=c),u.dispose()})}for(const l of e.children)r(l);const f=l=>r(l.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const l of a.values())l();a.clear()}}const Zo=Math.PI/180,bc=2*Math.PI*6378137,yc=Math.atan(Math.sinh(Math.PI))/Zo,wc=19,Mc=(e,t)=>(e%t+t)%t,Ft=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function kc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function Sc(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function Ws(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function zc(e,t){return Ws(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Os(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function Oa(e,t,s,o,i){const{x:a,y:r,n:f,step:l}=kc(e,t),n=o/l,c=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(r-n)),h=Math.min(f,Math.ceil(r+n)),m=u-c,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const v=(b,w)=>Sc(e,(b-a)*l,(r-w)*l),x=[];for(let b=d;b<h;b++)for(let w=c;w<u;w++){const M={z:t,x:Mc(w,f),y:b},z=[v(w,b),v(w+1,b),v(w+1,b+1),v(w,b+1)];x.push(Os({tile:M,col:w-c,row:b-d,inner:s,outer:o,corners:z},M,[0,0,1]))}const y={z:t,columns:m,rows:p,metresPerTile:l,west:(c-a)*l,north:(r-d)*l,corners:[v(c,d),v(u,d),v(u,h),v(c,h)]};return{cells:x,bounds:y}}function Cc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:r=16,maxTiles:f=74}=e||{},{longitude:l,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![l,n,o,i,a,...s].every(Number.isFinite)||Math.abs(l)>180||Math.abs(n)>yc||!(i>0&&a>i)||![16,17].includes(r)||!Number.isSafeInteger(f)||f<0)return Ft("invalid");const c=n*Zo,u=o%360*Zo,d=bc*Math.cos(c),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return Ft("extent");const m=Oa(h,wc,0,i,f);if(!m)return Ft("budget");const p=m.cells;for(let v=r;v>=16;v--){const x=Oa(h,v,i,a,f-p.length);if(!x)continue;const y=x.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:v,near:p,far:y,nearGrid:m.bounds,farGrid:x.bounds,tiles:[...p,...y].map(b=>b.tile)}}return Ft("budget")}function Ac(e,t){if(e?.mode!=="aerial")return Ft(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return Ft("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const r=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Ft("missing");if(!Ws(r.tile,f.tile))return Ft("mismatch");const l=zc(r.tile,f.source);if(!l)return Ft("mismatch");i.push(Os(r,f.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function jc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Uc({z:e,x:t,y:s}){const o=jc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const Dt=({z:e,x:t,y:s})=>[e,s,t].join("/"),Ln=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function ho(e){try{e?.close()}catch{return!1}}async function Pc(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await i.blob();if(o.aborted||!(r?.size>=1024))return null;const f=await s(r,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(ho(f),null):f}function Bc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function r(n){if(a){ho(n);return}a=!0,clearTimeout(l),s.delete(f),o(n)}function f(){r(null),i.abort()}const l=setTimeout(f,t.timeoutMs);s.add(f),Pc(e,t.fetchImpl,t.decode,i.signal).then(r,()=>r(null))})}function Rc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let r=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return r?null:s.image},release(){r||(r=!0,--s.users===0&&(ho(s.image),s.image=null))}}}function Dc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},r=new Set;let f=0;function l(){for(;f<i&&r.size;){const d=r.values().next().value;r.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function v(){r.delete(x),m(null)}function x(){h.delete(v),f++,d().then(m,p).finally(()=>{f--,l()})}r.add(x),h.add(v),l()})}async function c(d,{signal:h,requireComplete:m=!1}={}){const p=Array.from(d,Uc),v=new Set;let x=!1;const y=new Map,b=new Map,w=()=>{for(const k of v)k();v.clear()};function M(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||h?.aborted)return null;let A;try{A=e({...k,path:Dt(k)})}catch{return null}if(!A)return null;for(let U=0;U<C&&!x&&!h?.aborted;U++){const j=await Bc(A,a,v);if(j)return{image:j,users:0}}return null}async function S(k){const C=Ln(k),A=Dt(C);return y.has(A)||y.set(A,n(()=>z(C,1),v).then(U=>(b.set(A,U),U))),y.get(A)}async function g(k,C,A=!1){const U=[];for(const B of k){const N=Dt(B);b.has(N)||(b.set(N,null),U.push(B))}let j=0;async function R(){for(;j<U.length&&!x&&!h?.aborted;){const B=U[j++],N=await n(()=>z(B,C),v);b.set(Dt(B),N),A&&!N&&!x&&!h?.aborted&&(!B.z||!await S(B))&&(x=!0,w())}}await Promise.all(Array.from({length:Math.min(i,U.length)},R)),M()}M(),h?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(Dt)),C=m&&!p.some(j=>j.z>0&&k.has(Dt(Ln(j))));if(await g(p,3,C),x)return{tiles:p.map(()=>null),release(){}};const A=p.filter(j=>j.z>0&&!b.get(Dt(j)));A.length&&await g(A.map(Ln),1),M();const U=p.map(j=>{const R=b.get(Dt(j))||!j.z?j:Ln(j),B=b.get(Dt(R));return B?Rc(j,R,B):null});return{tiles:U,release(){for(const j of U)j?.release()}}}finally{h?.removeEventListener("abort",w);for(const k of b.values())k&&!k.users&&ho(k.image);b.clear()}}async function u(d,h){return(await c([d],h)).tiles[0]}return{loadTile:u,loadTiles:c}}const Ic=Dc({urlFor:({path:e})=>Ui({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),ln=256;function _n(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Fc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function Ec(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,r=1+4*o;for(let f=1;f<s-1;f++)for(let l=1;l<t-1;l++){const n=f*a+l*4;for(let c=0;c<3;c++){const u=n+c;e[u]=r*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Ga(e,t,s,o,[i,a],r,f=!1){const l=document.createElement("canvas");l.width=e.columns*ln,l.height=e.rows*ln;try{const n=l.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:v,sx:x,sy:y,sw:b,sh:w}=s[o+h];n.drawImage(v,x,y,b,w,m*ln,p*ln,ln,ln)}if(f){const h=n.getImageData(0,0,l.width,l.height);Ec(h.data,l.width,l.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const c=new ro(l);r.push(c),c.colorSpace=lo,c.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:c,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw l.width=l.height=0,n}}async function Lc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(_n(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Cc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:f}=Fc(o);let l,n=!1;try{l=await Ic.loadTiles(i.tiles,{signal:o,requireComplete:!0}),_n(o);const c=Ac(i,l);if(c.mode!=="aerial")return null;const u=Ga(c.nearGrid,c.near,l.tiles,0,a,r,!0),d=Ga(c.farGrid,c.far,l.tiles,c.near.length,a,r);return _n(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(c){if(_n(o),c?.name==="AbortError")throw c;return null}finally{l?.release(),n||f()}}const Ha=3;function _c({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Ha,outer:e+Ha,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Vc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function Nc(e,{near:t,far:s}){const o=i=>new ua(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Ht(e.x,e.z)},blendGrid:{value:new ua(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Ht(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Vn(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Tc(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,r){if(e.onBeforeCompile.call(this,a,r),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Vn(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?Va:""}
   `+Vn(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Zn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Vn(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Zn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?Va:""}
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
  `+Vn(a.fragmentShader,"#include <dithering_fragment>",`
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
  `)},o}function Wc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const r=_c(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Vc(o,r),l=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Qe(.49,.72,.49)}}:null,n={...Nc(r,f),...l,...i?.uniforms},c=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:v,mat:x}of c)p.material===x&&(p===e&&(v.map=x.map),p.material=v),x.dispose()}}function m(p,v){const{material:x}=p;if(Array.isArray(x)||p.isInstancedMesh)throw Error("unsupported surface");const y=Tc(x,v,n);c.push({mesh:p,material:x,mat:y})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const v=p.geometry.attributes;if(v.roadInfo)m(p,"road");else if(v.parking)m(p,"parking");else{if(v.edge)return;v.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,v,x,...y){u?.call(this,p,v,x,...y),i.consider(x)}),{restore:h}}catch(p){throw h(),p}}function Oc(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let c=0;;c++){const u=o.getError();if(u===o.NO_ERROR)break;if(c>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new ls(2,2),a=e.getRenderTarget(),r=e.debug,f=r.onShaderError,l=r.checkShaderErrors;let n=!0;try{return r.onShaderError=()=>{n=!1},r.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=l,r.onShaderError=f,i.dispose()}}function Nn(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function Gc(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Tn=new WeakMap;function Hc(e,t,s){let o=Tn.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),f=Lc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));o={key:t,controller:a,pending:f},Tn.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||Tn.get(e)!==o||(Tn.delete(e),o.controller.abort())}}}function qc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},r,f){const l=o.domElement;let n,c,u,d,h,m=0;function p(g){!l?.dataset||l.dataset.aerial===g||(l.dataset.aerial=g,l.dispatchEvent(new Event("neo-aerial")))}function v(){h?.dispose(),h=null,n?.release(),n=null}let x;function y(g,k,C,A,U){try{g.nature=ic({...k,w:i,d:a,level:C.level,atlas:U,renderer:o,sun:A,layout:C}),g.nature&&e.add(g.nature.group)}catch{g.nature?.dispose(),g.nature=null}try{const j=tc({...k,nearPoles:g.nature?.poleEnds,w:i,d:a,level:C.level,atlas:U,renderer:o,sun:A});j&&(j.group.name="site-horizon-belt",e.add(j.group),g.horizon=j)}catch{g.horizon=null}}function b(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function w(g,k){b(),!(!g?.data||!k||g.regional||c)&&(x={},y(x,g,k,g.sun))}function M(){b(),++m,Wa(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function z(){M(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const g=n;n=null,g&&queueMicrotask(g.release)}function S(g,k,C){b();const{pin:A,offset:U=[0,0],bearing:j=180,data:R}=g;if(!k||!R||!A||g.regional||!xa(globalThis.location)){z(),w(g,k);return}if(u===g){w(g,k),p("fallback");return}u=null;const B=[A.latitude,A.longitude,...U].join("/"),N=++m;B!==n?.key&&(v(),n=Hc(l,B,{pin:A,offset:U,bearing:j})),p("loading"),n.pending.then(T=>{if(N===m){try{if(!T||!xa(globalThis.location)){u=g,v(),w(g,k),p("fallback"),f();return}const _=o.capabilities.getMaxAnisotropy?.()||1;for(const $ of[T.near?.texture,T.far?.texture])$&&$.anisotropy!==_&&($.anisotropy=_,$.needsUpdate=!0);const V={w:i,d:a,bearing:j,offset:U,radius:Gc(R)},L=!g.day||g.day==="now"?Nn(j):g.sun;h?h.updateAtlas?.(T):h=mc(o,T,f,L?.dir?L:Nn(j)),L?.dir&&h.uniforms.scanLight.value.set(...L.dir).normalize(),c={layer:Wc({ground:r,group:k.group,options:V,atlas:T,detail:h,verify:()=>Oc(o,e,s)}),layout:k},y(c,g,k,L,T),k.setAerial(!0,T),Wa(e,V.radius),(!g.day||g.day==="now")&&C(Nn(j)),p("active"),d??=vc({skyScene:t,renderer:o,wake:f}),d.show(Nn(j),g).catch(()=>d?.pause())}catch{const _=!!c;z(),u=g,_&&C(g.sun),w(g,k),p("fallback")}f()}})}return{pause:M,show:S,showVector:w,dispose:z}}const Bn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},qa={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Xc(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const r=await a.blob();if(o.aborted)return;const f=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const l=new ci(f);l.flipY=!1,l.colorSpace=lo,l.wrapS=Rn,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const Po={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Yc(e){return()=>(e=e*16807%2147483647)/2147483647}function Kc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new gn(t,128,128,ss);return s.wrapS=s.wrapT=Rn,s.generateMipmaps=!0,s.magFilter=_t,s.minFilter=tn,s.needsUpdate=!0,s}const Gs=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function $c({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:r,horizon:f,lightDir:l,join:n}){return new Dn({side:cs,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:l},sky:{value:s?new Ie(529970):new Ie(o.sky).lerp(r.value,e.clouds*.83)},autumn:{value:o===Bn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Gs}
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
      }`})}function Zc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=ri,a.blendSrcAlpha=li,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,f){i.onBeforeCompile.call(this,r,f),r.uniforms.siteJoin=t,r.uniforms.siteGrain=s,r.uniforms.siteSnow={value:o},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Jc({w:e,d:t,h:s,size:o,weather:i,night:a,grain:r,haze:f,time:l}){const n=new pt(new pn(o*14,o*14),new Dn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:f,time:l,height:{value:s},size:{value:o},halfSize:{value:new Ht(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Gs}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Qc({size:e,w:t,d:s,h:o,weather:i,random:a,time:r,renderer:f,night:l}){const n=i==="snow",c=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*c*3);for(let v=0;v<u;v++){const x=v*c*3;d[x]=a()-.5,d[x+1]=a(),d[x+2]=a()-.5,n||d.copyWithin(x+3,x,x+3)}const h=new kt;h.setAttribute("position",new vn(d,3));const m=new Dn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:n},night:{value:l},size:{value:e},room:{value:new Qe(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new fi(h,m):new ui(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function ef(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),l=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let c=-2;c<=2;c++)n*n+c*c>2||t.set([l,l,l,255],((f+n)*96+r+c)*4)}const s=new gn(t,96,96);return s.generateMipmaps=!0,s.magFilter=_t,s.minFilter=tn,s.needsUpdate=!0,s}function tf({group:e,w:t,d:s,size:o,season:i,random:a,weather:r},f,l){const n=fs.clamp(o*.5,10,19)+6.5,c=i===Bn.winter;for(const u of[-1,0,1]){const d=new xn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new fn(new Eo(.64,1,1,6),new Qt({color:6508610}),m*9),v=new fn(new Eo(1,1,.085,16),new Qt({color:r==="snow"?14213869:6577746}),m),x=new fn(new pn,new Qt({map:l,alphaTest:.43,side:nn}),m*99),y=new fn(new pn(5,5),new Dn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);y.renderOrder=2,d.add(p,v,x,y);const b=new na,w=new Qe(0,1,0),M=new Ie,z=(S,g,k,C)=>{const A=k.clone().sub(g);b.position.lerpVectors(g,k,.5),b.scale.set(C,A.length(),C),b.quaternion.setFromUnitVectors(w,A.normalize()),b.updateMatrix(),p.setMatrixAt(S,b.matrix)};for(let S=0;S<m;S++){const g=h*((S+.38+a()*.24)/m-.5),k=a()*3.1,C=3.9+a()*2.7,A=new Qe(g,0,k),U=i.leaves[(S+u+1)%i.leaves.length];b.position.set(g,.043,k),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),v.setMatrixAt(S,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),y.setMatrixAt(S,b.matrix),z(9*S,A,new Qe(g,C*.93,k),C*.018);for(let j=0;j<9;j++){const R=j*2.4+g,B=.45+j*.062,N=C*(c?(1-B)*.29:(1-B)*.41),T=new Qe(g+N*Math.cos(R),C*B,k+N*Math.sin(R));j<8&&z(9*S+j+1,new Qe(g,C*(B-.21),k),T,C*.006);for(let _=0;_<11;_++){b.position.copy(T),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,_*1.76,a()-.5);const V=C*(.19+a()*.13)*(c?1.3-B*.84:1);b.scale.set(V,V*(c?.75:1),1),b.updateMatrix();const L=S*99+j*11+_;x.setMatrixAt(L,b.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+B*.31),r==="snow"&&M.lerp(new Ie(15134450),_%3===0?.47:.12),x.setColorAt(L,M)}}}}}function nf({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:r,sun:f,sunRoof:l}){const n=e.userData.__neoBounds?.topH||r||4,c=Math.max(i,a,n,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),d=e.children.find(S=>S.userData.reviewGround),h=d?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let v=null,x=0,y=null;function b(){y?.dispose(),y=null}function w(){if(!v)return;const{group:S,sky:g,original:k,lights:C,grain:A,foliage:U}=v;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),h&&h.color.copy(k.ground),m&&(m.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:j,color:R,intensity:B}of C)j.color.copy(R),j.intensity=B;S.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),g?.dispose(),A.value.dispose(),U?.dispose(),v=null}function M(S){if(!v)return!1;const{animated:g,original:k,sky:C,sides:A}=v,U=y?.texture,j=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),s){const R=s.position,B=R.x-i/2,N=R.z-a/2,T=Math.hypot(B,R.y-n*.4,N);if(k.resetPaving&&!v.mapped&&(v.join.value=Math.min(.087,Math.abs(R.y)/(c*5.75))),o&&v.darkMap){const _=fs.smoothstep(T/c,3,13);o.toneMappingExposure=k.exposure*(.235+.067*_)}e.fog.near=Math.max(c*.06,T-c*.89),e.fog.far=e.fog.near+v.range*Math.max(c,v.minSpan);for(const{line:_,side:V}of A)_.visible=R.y>n+9||(V?V*B:N)<Math.hypot(B,N)*.25}if(g){const R=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(R-x)/1e3)),x=R}return g||!!j}function z(S){if(w(),!S){y&&queueMicrotask(()=>{v||b()});return}const{weather:g="clear",night:k=!1,mapped:C=!1}=S,A=Object.hasOwn(Po,g)?Po[g]:Po.clear,U=Object.hasOwn(Bn,S.season)?Bn[S.season]:Bn.summer,j=Yc(32873),R=(g==="rain"||g==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},N=[f,l].filter(Boolean).map(se=>({light:se,color:se.color.clone(),intensity:se.intensity})),T=f?f.position.clone().sub(f.target.position).normalize():new Qe(.5,.8,-.3).normalize(),_=new xn,V=[];_.name="site-atmosphere";const L={value:Kc(j)},q={value:new Ie(gs(g,k))},$=q.value.clone();if(!C&&g!=="fog"){const se=k?g==="snow"?6385798:2635592:g==="rain"?5002847:g==="snow"?14017002:9145999;$.lerp(new Ie(se),.89)}const he={value:0};!C&&g!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(B.resetPaving=Zc(d,he,L,g==="snow"));const ue={size:c,w:i,d:a,h:n,season:U,profile:A,weather:g,night:k,mapped:C,group:_,renderer:o,random:j,time:p,grain:L,haze:q,horizon:$,lightDir:T,join:he},fe=u?$c(ue):null,Se=fe&&!k&&!C&&g!=="fog"&&g!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(qa,S.season)?qa[S.season]:null;(y?.url||null)!==Se&&(b(),Se&&(y=Xc(Se,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const ke=C||Se?null:ef(j),ce=S.data?.distantBuildings?.length?g==="clear"?91:104:42;v={original:B,group:_,sky:fe,mapped:C,darkMap:k&&C,grain:L,foliage:ke,lights:N,sides:V,join:he,range:A.range,animated:R,minSpan:g==="fog"?10:C?ce:17},u&&(u.material=fe),e.fog=new ii($,0,c*A.range),o&&(o.toneMappingExposure=B.exposure*(k?.205:g==="rain"?.73:1)),v.relight=()=>{f&&T.copy(f.position).sub(f.target.position).normalize();for(const{light:se}of N)se.intensity*=k?.52:A.sunlight,se.color.lerp(new Ie(k?9418736:U.sun),k?1:.55)},v.relight(),h&&d.material.color.multiply(new Ie(k?11780828:g==="rain"?7702166:g==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:A.sunlight),ke&&tf(ue,V,ke);const Pe=[];if(k){const se=Math.max(9,Math.min(35,c*.86)),W=new da(16766639,se*se*3.42,se*3.6,2);W.position.set(i*.72,n*1.45,-se);const D=new da(9812976,se*se*1.9,se*3.6,2);D.position.set(-se*1.1,n*1.55,a*.91),C&&(W.position.set(i*.76+se*.25,n*1.6,-se*.8),D.position.set(-se*.76,n*1.68,a+se*.63),W.intensity*=1.58,D.intensity*=2.12),Pe.push(W,D),_.add(W,D)}C&&(B.resetPaving=xc(e,o,g,k,Pe)),(g==="rain"||g==="snow")&&_.add(Jc(ue)),(g==="rain"||g==="snow")&&_.add(Qc(ue)),_.traverse(se=>{se.userData.siteBackdrop=!0,se.userData.__noGtao=!0}),e.add(_),x=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>v?.relight(),get grain(){return v?.grain.value},dispose(){w(),b()}}}function of([e,t,s,o],i,a,r){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),l=(f(e,t)+f(o,s))/2,n=Math.min(8,Math.max(1,Math.round(l/7))),c=Math.max(1,Math.round((f(e,o)+f(t,s))/3)),u=8,d=(m,p,v,x,y)=>[m[0]+v*(p[0]-m[0]),m[1]+x,m[2]+v*(p[2]-m[2]),y,v*n,-3,m[6]],h=[];for(let m=0;m<n;m++){const p=(m+.5)/n,v=d(e,t,p,0,0),x=d(o,s,p,0,c);let y,b;for(let w=0;w<=u;w++){const M=(m+w/u)/n,z=i*(1-(2*w/u-1)**2),S=d(e,t,M,z,0),g=d(o,s,M,z,c);w&&(a(y,S,g,b),h.push([y,v,S],[b,g,x])),y=S,b=g}}r(h)}function af(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),r=e[i],f=r[0]-a[0],l=r[1]-a[1],n=Math.hypot(f,l);if(n<3)continue;const c=-l/n,u=f/n,d=(a[0]+r[0])/2,h=(a[1]+r[1])/2,m=p=>{p<s&&(s=p,o={a,b:r,i,x:d,z:h,nx:c,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,v,x,y,b]of t){if(Math.abs(d-p)>80+Math.abs(x)||Math.abs(h-v)>80+Math.abs(y))continue;const w=Math.min(1,Math.max(0,((d-p)*x+(h-v)*y)*b)),M=p+w*x-d,z=v+w*y-h,S=Math.hypot(M,z),g=(c*M+u*z)/S;S<70&&g>.45&&m(S+14*(1-g)-Math.min(20,n)*.28)}}return o}function sf(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[r,f]=i[a-1],l=i[a][0]-r,n=i[a][1]-f,c=l*l+n*n;if(c>.01&&s.push([r,f,l,n,1/c]),s.length>=1200)return s}}return s}const at=[255,255,255],Wn=[32,34,39],Xa=[102,46,145],rf=[155,203,58],Zt=[11,66,130],It=[255,194,23],lf=[0,109,86],Bo=[203,39,47],cf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,at,Xa,1.05,[[0,.16,Xa],[.84,.16,rf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],at,1.02,[[0,.1,Zt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,at,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,lf],[.67,.26,Bo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Wn,It,1,[[.89,.11,It]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,It,Zt,1.08,[[0,.15,Zt],[.85,.15,Zt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Bo,at,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,It,at,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Zt,at,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Wn,It,1,[[.86,.14,It]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],at,1,[[.88,.12,Bo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Wn,It,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Wn,at,1.08,[[.93,.07,It]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],at,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],at,1.12,[[0,.12,It]],"left"],["bank",/^신한은행/,[18,75,173],at,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],at,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],at,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,at,Zt,1,[[0,.085,Zt]],"center"]],Ya=e=>"rgb("+e.join(",")+")";function ff(e,t){for(const[s,o,i,a,r,f,l]of cf){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const c=e.slice(n[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:n[0],branch:c,board:i,letter:a,height:r,stripes:f,layout:l}}}function uf(e,t,s,o){const{title:i,branch:a,board:r,letter:f,stripes:l,layout:n}=t,c=(p,v,x,y,b)=>{e.fillStyle=Ya(p),e.fillRect(v,x,y,b)};c(r,0,0,s,o);for(const[p,v,x]of l)c(x,0,o*p,s,o*v);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&c(at,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Ya(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function Ka(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function df({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:r=0,owner:f,shops:l,project:n},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of l){const{name:p,kind:v,floor:x=1}=m;if(!Number.isInteger(x)||x<1||x>a||typeof p!="string"||!p.trim())continue;h.has(x)||h.set(x,new Map);let y=1/0;if(n&&m.point?.every(Number.isFinite)){const[b,w]=n(m.point);y=(b-e[0])*o-(w-e[1])*s}h.get(x).set(p,{name:p,kind:v,along:y})}for(const[m,p]of h){const v=m>1,x=.86*u/p.size;let y=0;const b=[...p.values()];n&&b.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of b){const z=v?null:ff(w,M),S=v?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),g=r+(v?(m-.46)*d:Math.min(d-.19-S/2,.81*d)),k=.07+.86*(y+++.5)/p.size;c.push({profile:z,owner:f,name:w,kind:M,glass:v,nx:s,nz:o,y:g,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+s*.065,z:e[1]+(t[1]-e[1])*k+o*.065})}}}function hf(e,{profile:t,name:s,kind:o,glass:i,w:a,h:r},f,l,n,c){if(e.save(),e.translate(f,l),e.scale(n/a,c/r),t){uf(e,t,a,r),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*r?r:0;i||(e.fillStyle=Ka(o),e.fillRect(0,0,a,r),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*r),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,r),e.font="bold "+.75*r+"px sans-serif",e.fillStyle=Ka(o),e.fillText("약",u/2,r/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*r+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=r*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,r/2,d)),e.fillText(s,h,r/2,d),e.restore()}const On=()=>{};function pf(e,t){if(!globalThis.document||!t?.length)return On;const s=[];for(const b of t)b.shops?.length&&df(b,s);if(!s.length)return On;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),r=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return On;o.width=i*r,o.height=a*f;const l=o.getContext("2d");if(!l)return On;l.textAlign="center",l.textBaseline="middle";const n=[],c=[],u=[];s.forEach((b,w)=>{const{x:M,y:z,z:S,nx:g,nz:k,w:C,h:A}=b,U=w%i*r+3,j=Math.floor(w/i)*f+3;hf(l,b,U,j,r-6,f-6);for(const[B,N]of[[0,0],[1,0],[1,1],[0,1]]){const T=(B-.5)*C;n.push(M+k*T,z+(N-.5)*A,S-g*T),c.push((U+(e.scale.x<0?1-B:B)*(r-6))/o.width,1-(j+(1-N)*(f-6))/o.height)}const R=w*4;u.push(R,R+1,R+2,R,R+2,R+3)});const d=new kt;d.setAttribute("position",new Ke(n,3)),d.setAttribute("uv",new Ke(c,2)),d.setIndex(u);const h=new ro(o);h.colorSpace=lo,h.anisotropy=4;const m=new ea({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new pt(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let v=!1;function x(){if(v)return;let b=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),b),b+=6);w.needsUpdate=!0,d.setDrawRange(0,b),p.visible=b>0}x();function y(){v||(v=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return y.sync=x,y}function mf(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(l,n)=>Math.hypot(l[0]-n[0],l[1]-n[1]),i=e.map((l,n)=>o(l,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let l=0;l<4;l++){const[n,c]=e[l],u=e[(l+1)%4],d=e[(l+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-c)*(d[1]-c))>.08*i[l]*i[(l+3)%4])return null}const a=i[0]<i[1]?0:1,r=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(r,s*(t>=9?.3:.28),i[a]*f)}}function $a(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[i],[l,n]=e[a];f>s!=n>s&&t<(l-r)*(s-f)/(n-f)+r&&(o=!o)}return o}function gf({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,r=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),a=Math.min(a,M),r=Math.max(r,M);let f=0,l=0,n=0,c=0,u=0,d=0,h=0,m=0,p=0,v=0,x=0,y=0,b;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,S=a+(r-a)*M/8;if(!$a(e,z,S)||t.some(j=>$a(j,z,S)))continue;u++;const g=w>=3&&w<=5&&M>=3&&M<=5;g&&d++;const k=s(z,S);if(!k)continue;const[C,A,U]=k;if(!(Math.max(C,A,U)<38)){if(A>C*1.2&&A>U*1.2){g&&h++,m++,p+=C,v+=A,x+=U,y+=C*C+A*A+U*U,ArrayBuffer.isView(k)&&(b??=new Map,b.has(k.buffer)||b.set(k.buffer,new Set),b.get(k.buffer).add(k.byteOffset));continue}l+=C,n+=A,c+=U,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!b||[...b.values()].some(w=>w.size>=12))){const w=p/m,M=v/m,z=x/m;if(y/m-w*w-M*M-z*z<=432)return new Ie().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Ie().setRGB(l/(255*f),n/(255*f),c/(255*f),"srgb")}function Za(e){if(!e)return null;try{return vf(e)}catch{return null}}function vf({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const r=a.getContext("2d",{willReadFrequently:!0});r.drawImage(e.image,0,0,512,512);const f=r.getImageData(0,0,512,512).data;return a.width=a.height=0,(l,n)=>{const c=Math.floor((l-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function xf(e,t){let s;if(t){const o=Za(t.near),i=Za(t.far);(o||i)&&(s=(a,r)=>o?.(a,r)??i?.(a,r))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:r,end:f,original:l}=a.roof,n=s&&gf(r,s),c=n?l.clone().lerp(n,.87):l;for(let u=a.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function bf(e,t,s,o,i,a,r){const f=i-s,l=r-o;let[n,c]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-c,p=f*m-l*h;if(Math.abs(p)>1e-8){const v=((n-s)*m-(c-o)*h)/p;if(v>0&&v<1&&1.2+v*(a-1.2)<t+.25){const x=((n-s)*l-(c-o)*f)/p;if(x>=0&&x<=1)return!0}}n=u,c=d}return!1}function Ja({mesh:e,parts:t},s,o,i,a,r){let f=!1,l=0;for(const d of t){const h=r||!s.some(([m,p])=>d.rings.some(v=>bf(v,d.H,m,p,o,i,a)));h&&l++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=l>0,!l)return!0;const n=e.geometry;if(l===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new vn(h,1).setUsage(di))}const c=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)c.array[u++]=h;return c.needsUpdate=!0,n.setDrawRange(0,u),!0}const Qa=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function yf(e){const t=new Map,s=[];function o(i,a,r){const f=i,l=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),c=a==="raemian2021"?384:128;n.width=l?c:512,n.height=l?512:c;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new ro(n);h.colorSpace=lo,h.anisotropy=4;const m=new ea({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Qa.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const v=a==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*v,y=p.naturalHeight*v;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-x/2,-y/2,x,y),l){const b=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=Qa.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,r,f,l,n,c,u,d){if(!globalThis.document||!r)return;const h=Math.hypot(n,c);if(ao(h)<6)return;const m=d?.mark,p=o(r,m,d?.inverse);if(!p)return;const v=m==="ipark2021"?4:m==="raemian2021"?.75:.25,x=.5+(d?.stripe??.24)*.5,y=u*(d?.signHeight??.78),b=Math.min(h*(2-2*x-.09),v===4?2.3:m?7.6:9.6,(u-y-.55)*2/v);if(b<=0)return;const w=new pt(new pn(b,b*v),p);w.name="단지 외벽 · "+r,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*x-c*.07/h,y+(a.base||0),l+c*x+n*.07/h),w.rotation.y=-Math.atan2(c,n),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:r}of s)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const wf=900,Gn=.72,es=12;function Mf(e){const t=e.length,s=e.map(([f,l],n)=>{const[c,u]=e[(n+1)%t],d=Math.hypot(c-f,u-l);return{x:f,z:l,l:d,dx:(c-f)/d,dz:(u-l)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const l=s.at(f-1),n=s[f],c=1+l.dx*n.dx+l.dz*n.dz;if(c<.22)return null;const u=(l.dz+n.dz)/c,d=-(l.dx+n.dx)/c;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===l||h===n)continue;const m=n.x-h.x,p=n.z-h.z,v=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-v*h.dx,p-v*h.dz))}}const r=Math.min(.26,.41*o/i);return r>=.075?{edges:s,inner:a.map(([f,l],n)=>[s[n].x+r*f,s[n].z+r*l])}:null}function kf(e){const t=e.reduce((r,f)=>r+f.x,0)/e.length,s=e.reduce((r,f)=>r+f.z,0)/e.length;let o=null,i=-1/0;function a(r,f){let l=!1,n=1/0;for(const u of e){const d=r-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(l=!l)}const c=Math.min(n,6)-.06*Math.hypot(r-t,f-s);l&&n>4.16&&c>i+1e-6&&(i=c,o=[r,f])}a(t,s);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return o}function Sf({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:r,budget:f}){const l=e.length,n=2*l;if(l>36||n>f)return null;const c=Mf(e);if(!c)return null;const{inner:u,edges:d}=c,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([g,k])=>{const C=g-e[0][0],A=k-e[0][1];return[g,t+Gn,k,(C*s+A*o)/4,(-C*o+A*s)/4,-1]},v=([g,k],C)=>[g,t+C,k];for(let g=0,k=l-1;g<l;k=g++)r(p(e[k]),p(e[g]),p(u[g]),p(u[k]),m),r(v(u[g],0),v(u[k],0),v(u[k],Gn),v(u[g],Gn),h);const x={rise:Gn,quads:n};if(t<24||f-n<es)return x;const y=kf(d);if(!y)return x;const b=(g,k,C,A=!1)=>[y[0]+g*s-k*o,t+C,y[1]+g*o+k*s,g/3,k/3,A?-1:0],w=(g,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,U])=>b(A*(2.45+k),U*(1.65+k),g,C)),M=w(.035,0),z=w(1.93,0),S=w(2.12,.09);r(...w(.035,.29),h);for(let g=0,k=3;g<4;k=g++)r(M[k],M[g],z[g],z[k],i),r(z[k],z[g],S[g],S[k],h);r(...w(2.12,.09,!0),m);for(const g of[-1.68,1.68])r(b(-1.5,g,.93),b(-.1,g,.93),b(-.1,g,1.52),b(-1.5,g,1.52),h);return x.quads+=es,x}const Hs=new Set(["trunk","primary","secondary","tertiary"]),zf=new Set(["minor","residential","unclassified","service"]),Cf=new Set(["minor","residential","unclassified"]),Af=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),jf=new Set(["school","university","college","kindergarten","civic","government","public"]),Uf=new Set(["school","kindergarten","hospital","civic"]),Pf=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,po=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Lt=e=>!!e&&e!=="no"&&e!=="0",mo=e=>Lt(e.bridge)||Lt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Bf(e){const t=Hs.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Lt(e.motorroad);return(t||zf.has(e.roadClass))&&!Lt(e.ramp)&&!Lt(e.motorroad)&&!mo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ts(e){return!e?.roadClass||Lt(e.ramp)||Lt(e.motorroad)||mo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Hs.has(e.roadClass)&&!Cf.has(e.roadClass)?!1:Is(e).centerline}function Rf(e){return Af.has(e?.roadClass)&&!Lt(e.ramp)&&!Lt(e.motorroad)&&!mo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Df(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||mo(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(po))return;const o=s.map(t),[i,a]=o[0],[r,f]=o.at(-1),l=Math.hypot(r-i,f-a);if(!Number.isFinite(l)||l<2||l>74)return;const n=(r-i)/l,c=(f-a)/l;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*c;if(m<u-.06||Math.abs((d-i)*c-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:c,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Jo(e,t,s=Bf){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(po))continue;const a=i.points.map(t),r=i.width/2,f=Bs(a,r+.45),l=[];let n=0;for(let c=1;c<a.length;c++){const[u,d]=a[c-1],[h,m]=a[c],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const v=(h-u)/p,x=(m-d)/p,y={x:u,z:d,dx:v,dz:x,len:p,start:n,r,line:i,edges:l,p:f[c-1],q:f[c]};l.push(y),o.push(y),n+=p}}return o}function If(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,r=e.z-o.z,f=(r*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const l=(r*o.dx-a*o.dz)/i,n=l*Math.abs(i),c=(e.length-l)*Math.abs(i);if(Math.min(n,c)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:c)-.12),m=Math.min(d,(i>0?c:n)-.12);m-h<2||s.push({e:o,at:u,s:l,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function qs(e,{e:t,at:s,lo:o,hi:i,skew:a},r,f,l){const n=Math.min(e.half,t.r*.88),c=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,v=-1/0;for(let x=0;x<u;x++){const y=o+x*d+h,b=o+(x+1)*d-h,w=s+(y+b)*a*.5,M=e.kind===1?(b-y)*a*.5:0;for(const[z,S]of c){const g=w+z,k=w+S,C=g-Math.abs(M),A=k+Math.abs(M);if(p=Math.min(p,C),v=Math.max(v,A),C<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=A)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=l)return;const j=(B,N)=>{const T=Math.min(1,Math.max(0,(B-U.start)/U.len)),_=(U.p?.[0]??U.dz)*(1-T)+(U.q?.[0]??U.dz)*T,V=(U.p?.[1]??-U.dx)*(1-T)+(U.q?.[1]??-U.dx)*T;return[U.x+U.dx*U.len*T+N*_,.132,U.z+U.dz*U.len*T+N*V]},R=[j(g+M,b),j(g-M,y),j(k-M,y),j(k+M,b)];if(![0,2].some(B=>R.every(N=>N[B]>(B===0?r:f)/2+.35)||R.every(N=>N[B]<-(B===0?r:f)/2-.35)))return;m.push(R)}}}return m.length?{pieces:m,start:p,end:v}:null}function Ro(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function ns(e,t){if(!Array.isArray(e)||e.length<3||!e.every(po))return null;let s=0,o=0;for(const i of e){const[a,r]=t(i);s+=a,o+=r}return[s/e.length,o/e.length]}function Ff(e,t,s,o,i,a,r,f,l){const n=Jo(e,t,ts);if(!n.length||r.length>=f)return;const c=Jo(e,t,Rf),u=new Map;for(const y of n)u.has(y.line)||u.set(y.line,{line:y.line,edges:y.edges,total:y.edges.at(-1).start+y.edges.at(-1).len});const d=[...u.values()];function h(y,b,w){if(r.length>=f||b<2.4||b>y.total-2.4)return!1;const M=i.get(y.line)||[];if(M.some(([q,$])=>b>q-w&&b<$+w))return!1;const z=y.edges.find(q=>b>=q.start&&b<=q.start+q.len);if(!z||z.r<2.75)return!1;const S=b-z.start,g=z.x+z.dx*S,k=z.z+z.dz*S;if(l.some(q=>{const $=Math.hypot(q[0]-g,q[1]-k),he=q.length>=4?Math.abs(q[2]*z.dx+q[3]*z.dz)>.7:!0;return $<(he?10.5:4.8)}))return!1;const C=-z.dz,A=z.dx,U=z.r+1.2,j=g-C*U,R=k-A*U,B=g+C*U,N=k+A*U;if(aa([j,R],[B,N],s/2+.45,o/2+.45))return!1;for(const q of c){if(q.line===y.line)continue;const $=(q.r+1.05)**2;if(Ro(q,g,k)<$||Ro(q,g-C*(z.r*.7),k-A*(z.r*.7))<$||Ro(q,g+C*(z.r*.7),k+A*(z.r*.7))<$)return!1}const T={x:j,z:R,dx:C,dz:A,length:U*2,kind:2,half:1.65},_=z.r-.42;if(_*2<2)return!1;const V={e:z,at:b,s:U,lo:-_,hi:_,skew:0},L=qs(T,V,s,o,f-r.length);return!L||M.some(([q,$])=>q<L.end+.1&&$>L.start-.1)?!1:(M.push([L.start-.1,L.end+.1]),i.set(y.line,M),l.push([g,k,z.dx,z.dz]),a&&ws(a,T,V),r.push(...L.pieces),!0)}function m(y,b,w){let M=1/0,z=0;for(const S of y.edges){const g=Math.max(0,Math.min(S.len,(b-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*g-b)**2+(S.z+S.dz*g-w)**2;k<M&&(M=k,z=S.start+g)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const y of[...e.buildings||[],...e.extra||[]]){if(!jf.has(y?.building))continue;const b=ns(y.points,t);b&&p.push(b)}for(const y of e.places||[])po(y?.point)&&(y.category?Uf.has(y.category):Pf.test(String(y.name||"").trim()))&&p.push(t(y.point));p.sort((y,b)=>y[0]*y[0]+y[1]*y[1]-b[0]*b[0]-b[1]*b[1]);for(const[y,b]of p){if(r.length>=f)break;let w=null,M=null;for(const z of d){const S=m(z,y,b);S.dist<=48&&(!M||S.dist<M.dist)&&(w=z,M=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const v=[];for(const y of d)for(const b of y.edges)for(const w of c){if(w.line===y.line||!ts(w.line))continue;const M=b.dx*w.dz-b.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const S=w.x-b.x,g=w.z-b.z,k=(S*w.dz-g*w.dx)/M,C=(S*b.dz-g*b.dx)/M;if(k<-w.r*.85||k>b.len+w.r*.85||C<-b.r*.85||C>w.len+b.r*.85)continue;const A=b.start+Math.max(0,Math.min(b.len,k)),U=b.x+b.dx*Math.max(0,Math.min(b.len,k)),j=b.z+b.dz*Math.max(0,Math.min(b.len,k));if(v.some(L=>L.chain===y&&Math.abs(L.at-A)<22))continue;const R=Math.abs(b.dx*w.dx+b.dz*w.dz),B=(w.r+b.r*R)/z+3.4,N=w.start+C,T=w.edges.at(-1).start+w.edges.at(-1).len-N,_=N>b.r+8&&T>b.r+8&&w.edges.every(L=>L.start+L.len<=N-b.r-8||L.start>=N+b.r+8||w.dx*L.dx+w.dz*L.dz>.995),V=b.r>=4.25&&w.r>=3.75&&A>B+8&&y.total-A>B+8&&_;v.push({chain:y,at:A,ix:U,iz:j,setback:B,fourWay:V,d2:U*U+j*j})}v.sort((y,b)=>y.d2-b.d2);for(const y of v){if(r.length>=f)break;const b=[y.at-y.setback,y.at+y.setback].map(M=>{const z=y.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):y.ix,g=z?z.z+z.dz*(M-z.start):y.iz;return{st:M,d2:S*S+g*g}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of b)if(h(y.chain,M,24)&&(w++,!y.fourWay||w>=2))break}const x=[];for(const y of e.buildings||[]){if(!y||y.industrial)continue;const b=ns(y.points,t);b&&d.some(w=>m(w,b[0],b[1]).dist<=45)&&x.push(b)}if(x.length>=5){const y=new Uint8Array(x.length),b=[];for(let w=0;w<x.length;w++){if(y[w])continue;const M=[x[w]];y[w]=1;for(let z=w+1;z<x.length;z++)!y[z]&&Math.hypot(x[z][0]-x[w][0],x[z][1]-x[w][1])<=38&&(y[z]=1,M.push(x[z]));if(M.length>=5){const z=M.reduce((g,k)=>g+k[0],0)/M.length,S=M.reduce((g,k)=>g+k[1],0)/M.length;b.push([z,S])}}b.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of b){if(r.length>=f)break;let z=null,S=null;for(const g of d){const k=m(g,w,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=g,S=k)}if(z){for(const g of[0,-6,6,-12,12])if(h(z,S.station+g,38))break}}}}function Ef(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const r=globalThis.window?.__neoMemTier?176:416,f=[],l=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Jo(e,t);if(c.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=Df(m,t);if(!p)continue;const v=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(aa([p.x,p.z],[v,x],s/2+.35,o/2+.35))continue;const y=[p.x.toFixed(3)+","+p.z.toFixed(3),v.toFixed(3)+","+x.toFixed(3)].sort().join("/");(d.get(y)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+v,p.z+x)/2,d.set(y,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=c.length)<0||f.length>=r)break;for(const p of If(m,c)){const v=p.e.line,x=l.get(v)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const y=qs(m,p,s,o,r-f.length);if(!y||x.some(([w,M])=>w<y.end+.1&&M>y.start-.1))continue;x.push([y.start-.1,y.end+.1]),l.set(v,x);const b=p.at-p.e.start;n.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),a&&ws(a,m,p),f.push(...y.pieces)}}}}Ff(e,t,s,o,l,a,f,r,n);for(const[c,u]of l)i.set(c,[...i.get(c)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const Lf=new Ie(5398890),_f=new Ie(12502728),Do=new Ie(3752776),Hn=.12,cn=.24,qn=.31;function Vf(e,t,s,o,i,a=Lf){const r=[];for(const[d,h]of e){const m=r.at(-1);if(!m){r.push({x:d,z:h,along:0});continue}const p=d-m.x,v=h-m.z,x=Math.hypot(p,v);x<.01||(m.n=[v/x,-p/x],r.push({x:d,z:h,along:m.along+x}))}if(r.length<2)return;const f=r.at(-1).along,l=Math.min(1.5,f/3),n=[],c=[],u=t+.45;for(let d=0;d<r.length;d++){const h=r[d],m=r[d-1]?.n||h.n,p=h.n||m,v=m[0]*p[0]+m[1]*p[1];h.nx=v<-.5?p[0]:(m[0]+p[0])/(1+v),h.nz=v<-.5?p[1]:(m[1]+p[1])/(1+v),n.push([h.x-h.nx*t,h.z-h.nz*t]),c.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(c.reverse()),H:cn});for(let d=1;d<r.length;d++){const h=r[d-1],m=r[d],p=m.along-h.along,v=(y,b,w,M=0,z=0)=>{const S=(y-h.along)/p,g=Math.max(0,Math.min(1,y/l,(f-y)/l));return[h.x+(m.x-h.x)*S+b*(h.nx+(m.nx-h.nx)*S),w===0?0:Hn+(w-Hn)*g,h.z+(m.z-h.z)*S+b*(h.nz+(m.nz-h.nz)*S),b,y,M,z]},x=y=>o(v(y,-u,Hn),v(y,u,Hn),v(y,u,0),v(y,-u,0),Do);d===1&&x(0),d===r.length-1&&x(f);for(const[y,b,w]of Ps(s,h.along,p)){let M=h.along+y*p;const z=h.along+b*p;for(const S of[l,f-l,z])if(!(S<=M||S>z)){o(v(M,t,cn,t,w),v(M,-t,cn,t,w),v(S,-t,cn,t,w),v(S,t,cn,t,w),a);for(const g of[-1,1]){const k=(C,A,U,j,R)=>o(v(M,C*g,A),v(S,C*g,A),v(S,U*g,j),v(M,U*g,j),R);k(t,cn,t+.12,qn,Do),k(t+.12,qn,u,qn,_f),k(u,qn,u,0,Do)}M=S}}}}const Nf=`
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
`;function Tf(){const e=new Qt({side:nn}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Nf)},e}function Wf(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,r=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function l(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:v,agri:x,stone:y,residential:b,dropA:w,dropB:M,side:z,normalA:S,normalB:g,bands:k,backLimit:C}of e){let fe=function(W,D,ne,ze,O,ve){const xe=te=>[[-ne,ze],[-ne,O],[ne,O],[ne,ze]].map(([H,re])=>{const me=ue(te,H,re);return me[6]=ve,me}),Be=xe(W),G=xe(D);for(let te=0;te<4;te++){const H=(te+1)%4;l(Be[te],Be[H],G[H],G[te])}l(...Be),l(...G.reverse())},se=function(W){V?V!==2&&l(...W):(l(W[0],W[1],W[3],W[6]),f(W[1],W[2],W[3]),l(W[3],W[4],W[5],W[6]))};const[A,U]=t(d),[j,R]=t(h),B=Math.hypot(j-A,R-U),N=(j-A)/B,T=(R-U)/B,_=m*.5,V=p==="retaining"&&y?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],L=V===2?x?-(v??1.5):v??1.31:_,q=W=>{if(!W)return[-T,N];const D=t(W);return[D[0]-n[0],D[1]-n[1]]},$=q(S),he=q(g),ue=(W,D,ne)=>{const ze=W/B,O=$[0]*(1-ze)+he[0]*ze,ve=$[1]*(1-ze)+he[1]*ze;return[A+N*W+O*D,ne,U+T*W+ve*D,W,V?ne:D*z,L,V]};if(V?r+=B:a+=B,p==="guardrail"){const W=Math.max(1,Math.ceil(B/5));for(let D=0;D<W;D++)fe(B*D/W,B*(D+1)/W,.065,.45,.77,7);for(let D=.2;D<B;D+=2.5)fe(Math.max(0,D-.065),Math.min(B,D+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const W=v??2,D=s?Math.min(1.65,Math.max(1.05,W*.45)):W,ne=s?-1.25:-.45,ze=Math.max(1,Math.ceil(B/4));for(let O=0;O<ze;O++){const ve=B*O/ze,xe=B*(O+1)/ze;if(y){fe(ve,xe,.24,ne,D,10);continue}fe(ve,xe,.15,ne,D,8),fe(ve,xe,.175,D,D+.08,9)}continue}if(p==="block"){const W=v??1.18;if(fe(0,B,.105,0,W,4),fe(0,B,.125,W,W+.06,6),W>=1.3&&B>=2.4){const D=Math.max(1,Math.round(B/3.2));for(let ne=0;ne<=D;ne++){const ze=.18+(B-.36)*ne/D;fe(ze-.16,ze+.16,.16,0,W+.12,5),fe(ze-.19,ze+.19,.19,W+.12,W+.18,6)}}continue}if(b){const W=p==="hedge",D=v!=null?v-.085:W?1.1:p==="wall"?1.44:1.03;if(fe(0,B,W?.23:.135,0,D,4),fe(0,B,W?.27:.175,D,D+.085,6),v==null&&B>=.5){const ne=Math.max(1,Math.round((B-.5)/4.2));for(let ze=0;ze<=ne;ze++){const O=.25+(B-.5)*ze/ne;if(ze&&B<1.05)break;fe(O-.206,O+.206,.206,0,D+.24,5),fe(O-.245,O+.245,.245,D+.24,D+.34,6)}}if(!W)continue}const Se=k?.length?jr(k,B):null,ke=W=>{const D=p==="hedge",ne=p==="fence",ze=Math.min(1,w?W:1,M?B-W:1);if(!V){const G=Se?.depth(W)??0,te=C??_,H=Math.min(ze,1-G),re=.126+.144*H,me=[ue(W,(-_-.15)*z,.06),ue(W,(-_-.15)*z,re-.022),ue(W,(-_-.127)*z,re),ue(W,(-_-.025)*z,re),ue(W,-_*z,.126+.124*H),ue(W,te*z,.126+.124*ze),ue(W,te*z,.06)];if(G)for(const Me of me)Me[6]=-G;return me}const O=D?(b?1.49:.94)+.055*Math.sin((A+U+W)*1.7):v??1.31,ve=D?(b?.22:_)*(.81+.07*Math.sin(A+3*W+U)):_;if(ne)return[ue(W,0,0),ue(W,0,O)];const xe=b?1.185:0,Be=b?.2:_;return[ue(W,-Be,xe),ue(W,-ve,O),ue(W,ve,O),ue(W,Be,xe)]},ce=[0];if(p==="hedge")for(let W=1.6;W<B-.25;W+=1.6)ce.push(W);if(!V){const W=Math.min(1,B/2);w&&ce.push(W),M&&B-W>ce.at(-1)&&ce.push(B-W)}if(Se){ce.push(...Se.rows),ce.sort((W,D)=>W-D);for(let W=ce.length-1;W>0;W--)ce[W]-ce[W-1]<.001&&ce.splice(W,1)}ce.push(B);let Pe=ke(0);S||se(Pe);for(const W of ce.slice(1)){const D=ke(W);for(let ne=1;ne<D.length;ne++)l(Pe[ne-1],Pe[ne],D[ne],D[ne-1]);Pe=D}g||se(Pe)}const c=new kt;c.setAttribute("position",new Ke(o,3)),c.setAttribute("edge",new Ke(i,4)),s?so(c,s):c.computeVertexNormals();const u=new pt(c,Tf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),u.receiveShadow=!0,u}const Wt=.06,os={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Of={beach:Wt+.001,estate:Wt-.02,field:Wt-.002,grass:Wt,park:Wt+.002,wood:Wt+.004,water:Wt+.006};function io([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[r,f]=s[a],[l,n]=s[i];f>t!=n>t&&e<r+(l-r)*(t-f)/(n-f)&&(o=!o)}return o}function dn([e,t],s,o,i=!0){for(let a=i?0:1,r=i?s.length-1:0;a<s.length;r=a++){const[f,l]=s[r],n=s[a][0]-f,c=s[a][1]-l,u=Math.max(0,Math.min(1,((e-f)*n+(t-l)*c)/(n*n+c*c||1)));if((e-f-n*u)**2+(t-l-c*u)**2<o*o)return!0}return!1}function Xn(e,{points:t,holes:s},o){return dn(e,t,o)||io(e,t)&&!s?.some(i=>i?.length>=3&&io(e,i)&&!dn(e,i,o))}function Yn(e,t,s,o,i,a){if(!s.length)return;const r=new kt;r.setAttribute("position",new Ke(s,3)),r.setAttribute("color",new Ke(o,3)),r.computeVertexNormals();const f=new ta({vertexColors:!0,roughness:i,side:nn}),l=new pt(r,f);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Gf(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>jt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return fo.union(...s.map(i=>i.map(a=>a.map(([r,f])=>[o(r),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Xs([e]){const t=e.map(o=>o[0]),s=e.map(o=>o[1]);return[Math.min(...t),Math.min(...s),Math.max(...t),Math.max(...s)]}function Hf(e,t){const[s,o,i,a]=Xs(e.rings),r=t.filter(({box:[f,l,n,c]})=>f<i&&l<a&&n>s&&c>o);if(!r.length)return[e];try{return fo.difference(e.rings,...r.map(f=>f.rings)).map(([f,...l])=>jt({points:f,holes:l},n=>n,8192)).filter(Boolean)}catch{return[e]}}function qf(e,t,s,o){const{rings:i}=e;if(!uo(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,r=o/2+.4;try{return fo.difference(i,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([l,...n])=>jt({points:l,holes:n},c=>c,2048)).filter(Boolean)}catch{return[]}}const Gt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Xf(e,t,s=!1){const o=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=s&&e.kind==="wood"?6.5:9,r=a*.22,f=Math.max(...o),l=Math.max(...i),n=[];for(let c=Math.floor(Math.min(...o)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=l;u+=a){const d=Math.round(c*487+u),h=[c+Gt(d)*2*r-r,u+Gt(d+1)*2*r-r];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((c,u)=>Gt(c.seed+31)-Gt(u.seed+31));else if(e.kind==="estate"){for(const c of n)c.rank=Math.sqrt(c.d)+Gt(c.seed+15)*83;yield*n.sort((c,u)=>c.rank-u.rank)}else yield*n.sort((c,u)=>c.d-u.d)}function Yf({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:r,level:f,continuous:l=!1}){const n=new xn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(D=>D?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return n;const u=D=>en(D,s,o),d=[],h=[],m=[],p=[],v=[],x=[],y=[],b=[],w=[],M=[],z=[],S=[],g=[],k=s*Math.PI/180,C=Math.cos(k),A=Math.sin(k),U=[],j=(e.full?.land||e.land||[]).filter(D=>D.kind==="water"&&D.points?.length),R=Gf(e.land||[]).sort((D,ne)=>He(D,o,!0)-He(ne,o,!0)),B=(e.estates||[]).filter(D=>D.points.length<=512).sort((D,ne)=>He(D,o,!0)-He(ne,o,!0)).slice(0,20).map(D=>({...D,kind:"estate"})),N=(e.land||[]).filter(D=>D.kind==="field"&&D.points?.length).map(D=>jt(D,u,2048)).filter(Boolean).map(({rings:D})=>({rings:D,box:Xs(D)}));for(const D of[...R,...(e.land||[]).filter(ne=>ne.kind!=="park"),...B]){if(r&&D.kind==="beach"||!Object.hasOwn(os,D.kind)||!D.points?.length)continue;const ne=jt(D,u,2048);if(!ne)continue;const ze=D.kind==="water"&&D.ocean===!0;let O=qf(ne,ze?"ocean":D.kind,i,a);if(ze&&y.push(D),l&&D.kind==="wood"&&e.coverGrid?.some(te=>D.points.every(([H,re])=>H>=te.west-.01&&H<=te.east+.01&&re>=te.south-.01&&re<=te.north+.01))){O.length&&U.push(D);continue}if(D.kind==="wood"&&N.length&&(O=O.flatMap(te=>Hf(te,N))),!O.length)continue;const ve=D.kind==="water",xe=new Ie(D.jimok==="답"?9672540:D.jimok==="과"?9279574:os[D.kind]),Be=Of[D.kind]+(D.kind==="field"&&D.jimok?.003:0),G=D.kind==="field"?D.rowNormal??us(D.points):null;for(const{rings:te,faces:H}of O){const re=te.flat();for(const[me,Me,F]of H)for(const Q of[me,F,Me]){const[oe,ie]=re[Q];if(ze){v.push(oe,Be,ie),x.push(o[0]-C*oe-A*ie,o[1]+A*oe-C*ie);continue}if(D.kind==="beach"){m.push(oe,Be,ie),p.push(xe.r,xe.g,xe.b);continue}if(ve&&D.channel){S.push(oe,Be,ie),g.push(xe.r,xe.g,xe.b);continue}if(!ve){const ae=o[0]-C*oe-A*ie,de=o[1]+A*oe-C*ie;h.push(ae,de,D.kind==="estate"?-1:G?D.jimok==="답"?3:D.jimok==="과"?4:2:D.kind==="wood"?1:0),d.push(G?ae*G[0]+de*G[1]:0)}(ve?M:b).push(oe,Be,ie),(ve?z:w).push(xe.r,xe.g,xe.b)}}(D.kind==="wood"||D.kind==="park"||D.kind==="estate")&&U.push(D)}for(const D of c)U.push(D);const T=()=>{Yn(n,"지도 녹지",b,w,.96);const D=n.getObjectByName("지도 녹지");return D&&D.geometry.setAttribute("cover",new Ke(h,3)),D&&D.geometry.setAttribute("rowPhase",new Ke(d,1)),_s(n,D)};if(Yn(n,"지도 수면",M,z,.34),Yn(n,"지도 수로",S,g,.34),m.length){Yn(n,"지도 해변",m,p,1);const D=n.children.at(-1).material;D.onBeforeCompile=ne=>{ne.vertexShader=`varying vec2 sandPoint;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ne.fragmentShader=`varying vec2 sandPoint;
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(v.length){const D=new kt;D.setAttribute("position",new Ke(v,3)),D.setAttribute("uv",new Ke(x,2));const ne=new pt(D,Li(n,y,r));ne.name="지도 바다 · 해안선",ne.userData.siteBackdrop=ne.userData.__noGtao=!0,n.add(ne)}if(!U.length)return T(),n;const _=new Set,V=qo(),L=qo(),q=e.full||e,$=t.map(D=>({points:[D.a,D.b],radius:D.width/2})),he=(e.buildings||[]).filter(D=>D.residential&&D.sign&&D.height>=18),ue=[...q.buildings||[],...e.extra||[]],fe=(q.land||[]).filter(D=>D.points?.length),Se=[...new Set([...fe,...e.land||[]])].filter(D=>D.kind==="field"&&D.points?.length);let ke=0;const ce=!!(l||c.length),Pe=ce?220:96;let se=U.filter(D=>D.kind==="wood").length;for(const D of U){const ne=D.kind==="estate",ze=D.kind==="park",O=ze?48:ne?96:Pe;let ve=O;if(D.kind==="wood"&&(ve=_.size+Math.ceil((O-_.size)/Math.max(1,se)),se--),!(_.size>=ve))for(const{p:xe,seed:Be}of Xf(D,o,ce)){if(_.size>=ve)break;const G=ze?1.68+Gt(Be+2)*1.2:ne?1.72+Gt(Be+2)*1.28:1.8+Gt(Be+2)*1.55;if(ne){if(ke>=48)break;if(!he.some(re=>{const me=He(re,xe,!0);return me>16&&me<361})||fe.some(re=>Xn(xe,re,G)))continue}if(_.has(Be)||!io(xe,D.points)||dn(xe,D.points,G)||D.holes?.some(re=>io(xe,re)||dn(xe,re,G))||Se.some(re=>Xn(xe,re,G))||j.some(re=>Xn(xe,re,G))||ue.some(re=>Xn(xe,re,G))||$.some(re=>dn(xe,re.points,re.radius+(ne?G:.4),!1))||q.roads?.some(re=>dn(xe,re.points,G+(re.width||5)/2+.5,!1)))continue;const[te,H]=u(xe);if(!(Math.abs(te)<i/2+G+1&&Math.abs(H)<a/2+G+1)){if(_.add(Be),ne){ke++;const[re,me]=xe,Me=(F,Q)=>{const oe=re+Q*G*Math.cos(F),ie=me+Q*G*Math.sin(F),[ae,de]=u([oe,ie]);b.push(ae,Wt-.008,de),w.push(.14,.21,.075),h.push(oe,ie,-2-Q),d.push(0)};for(let F=0;F<10;F++)Me(0,0),Me((F+1)*Math.PI/5,1),Me(F*Math.PI/5,1)}cl(ze||l&&!ne?V:L,te,H,G,Be,s*Math.PI/180,D.kind==="wood",f?.(te,H)??0)}}}const W=T();return Xo(n,"공원 조경 · 위치 추정",V,W),Xo(n,"수림 표현 · 위치 추정",L,W),n}const Kf=.076;function $f(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const r=e[i][0]-e[a][0],f=e[i][1]-e[a][1],l=Math.hypot(r,f);if(l>t){t=l;const n=r<0||r===0&&f<0?-1:1;s=r*n/l,o=f*n/l}}return[s,o]}function Qo(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,r]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,r),i=Math.max(i,r);return[t,s,o,i]}function Zf(e,t,s,o,i){const{rings:a}=e,[r,f,l,n]=Qo(a[0]),c=[];if(t>0&&s>0&&uo(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;c.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=r||u.l>=l||u.t<=f||u.b>=n||c.push(u.rings);for(const u of i)u.r<=r||u.l>=l||u.t<=f||u.b>=n||c.push(u.rings);if(!c.length)return[e];try{return fo.difference(a,...c).map(([d,...h])=>jt({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Jf=`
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
`;function Qf(){const e={value:0},t={value:0},s={value:0},o=new ta({color:4671820,roughness:.95,side:nn});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
      ${Jf}
    `)},o}function eu({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const r=[...e.buildings||[],...e.extra||[]],f=[];for(const x of r){if(!x?.points?.length||x.size)continue;const y=jt(x,t,512);if(!y)continue;const[b,w,M,z]=Qo(y.rings[0]);f.push({rings:y.rings,l:b-.2,b:w-.2,r:M+.2,t:z+.2})}const l=[],n=[],c=[];let u=0,d=0;const h=new Set;for(const x of a.slice(0,64)){const y=jt(x,t,2048);if(!y)continue;const b=y.rings[0],w=Math.abs(qt(b))/2;if(w<28)continue;const[M,z,S,g]=Qo(b),k=[Math.round((M+S)*2),Math.round((z+g)*2),Math.round(w/4)].join(":");if(h.has(k))continue;h.add(k);let[C,A]=$f(b),U=-A,j=C,R=1/0,B=-1/0,N=1/0,T=-1/0;for(const[ce,Pe]of b){const se=ce*C+Pe*A,W=ce*U+Pe*j;R=Math.min(R,se),B=Math.max(B,se),N=Math.min(N,W),T=Math.max(T,W)}if(T-N>B-R){[C,A,U,j]=[U,j,-C,-A],R=1/0,B=-1/0,N=1/0,T=-1/0;for(const[ce,Pe]of b){const se=ce*C+Pe*A,W=ce*U+Pe*j;R=Math.min(R,se),B=Math.max(B,se),N=Math.min(N,W),T=Math.max(T,W)}}const _=B-R,V=T-N,L=(R+B)*.5,q=(N+T)*.5,$=Math.max(0,_*.5-1.05),he=Math.max(0,V*.5-1.05),ue=V>=13.5&&_>=5.5?2:V>=6.2&&_>=5?1:0,fe=ue===2?he:ue===1?-he:0,ke=Zf(y,s,o,f,c).filter(ce=>Math.abs(qt(ce.rings[0]))/2>=18);if(ke.length){c.push({rings:y.rings,l:M,b:z,r:S,t:g}),u++;for(const ce of ke)d+=Math.abs(qt(ce.rings[0]))/2;for(const ce of ke){const Pe=ce.rings.flat();for(const[se,W,D]of ce.faces)for(const ne of[se,D,W]){const[ze,O]=Pe[ne],ve=ze*C+O*A-L,xe=ze*U+O*j-q;l.push(ze,Kf,O),n.push(ve,xe,$,fe)}}}}if(!l.length)return null;const m=new kt;m.setAttribute("position",new Ke(l,3)),m.setAttribute("parking",new Ke(n,4)),i?so(m,i):m.computeVertexNormals();const p=Qf(),v=new pt(m,p);return v.name="지도 주차장",Object.assign(v.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),v.receiveShadow=!0,v}function tu({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:r=!1,wake:f}){const l=oc({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:r}),n=new xn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),d=Math.sin(c),h=G=>en(G,t,s),m=Ol(),p=[],v=yf(f);let x=!1,y=!1;const b=[];function w(){if(v.show(x),y)for(const G of b)G.visible=!1}const M=l?.connected?_i(e,a):null,{visual:z,junctions:S}=Ho(e),g=new Map,k=Ef(z,h,o,i,S,g),C=Us(z,h,o,i,s,g,a),A=Yf({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:M,level:l,continuous:!!l?.connected});if(n.add(A),l)for(const G of A.children)(G.name==="지도 녹지"||G.name==="지도 해변"||G.name==="지도 수로")&&so(G.geometry,l);const U=eu({data:z,project:h,w:o,d:i,level:l});U&&n.add(U);const j=new Map,R=[],B=new Map;function N(G){return j.has(G)||j.set(G,{pos:[],rgb:[],attr:[]}),j.get(G)}function T(G,te,H,re,me){for(const Me of[te,H,re])G.pos.push(Me[0],Me[1],Me[2]),G.attr.push(Me[3]||0,Me[4]||0,Me[5]||0,Me[6]||0);for(let Me=0;Me<3;Me++)G.rgb.push(me.r,me.g,me.b)}function _(G,te,H,re,me,Me){T(G,te,H,re,Me),T(G,re,me,te,Me)}let V=wf,L=0,q=0,$=0,he=0,ue=0;const fe=e.extra?[...e.buildings,...e.extra]:e.buildings,Se=Cs(e),ke=pi(fe,e.shops),ce=sf(e.roads||[],h),Pe=[],se=l?.connected?e.distantBuildings:null;let W=0;for(let G=0;G<fe.length+(se?.length||0);G++){const te=G>=fe.length,H=te?se[G-fe.length]:fe[G],re=jt(H,h);if(!re)continue;const{rings:me,faces:Me}=re;if(uo(me[0],o,i,me.slice(1))&&(te||H.size||!Pi(me,o,i))){!te&&!H.size&&$++;continue}const F=me[0].reduce(([Fe,Le],[Oe,Ge])=>[Fe+Oe,Le+Ge],[0,0]),Q=ke.get(H),oe=Q?.length&&!H.residential&&!H.industrial,ie=H.estimated&&!H.explicitHeight&&!H.registryHeight&&H.floors&&H.height===H.floors*3,ae=H.building==="house"?2.8:H.building==="greenhouse"?3.1:H.building==="barn"?3.8:H.building==="religious"?4.2:H.building==="school"?3.6:oe||H.building==="retail"?3.5:3,K=H.industrial&&H.floors===1&&H.estimated&&!H.registryHeight&&!H.explicitHeight?Math.max(6,H.height):ie?ae*H.floors:Math.min(te?650:400,Math.max(2,Number(H.height)||7)),P=N(te?"skyline":Math.round(Math.atan2(F[0],F[1])*12/Math.PI));let E=l?l(F[0]/me[0].length,F[1]/me[0].length):0;const X={mesh:{visible:!0},start:P.pos.length/3,rings:me,H:K+E,base:E};(P.parts??=[]).push(X),te||B.set(H,X);const Z=me[0],ee=Z.reduce((Fe,Le,Oe)=>{const Ge=Z[(Oe+1)%Z.length];return Math.max(Fe,Math.hypot(Le[0]-Ge[0],Le[1]-Ge[1]))},0),J=Math.abs(qt(me[0]))/2,ge=!!(e?.industrialZones?.length&&H.points?.length&&e.industrialZones.some(Fe=>He(Fe,H.points[0],!0)===0)),{kind:be,seed:le,pitch:Ce,levels:we,ux:Ue,uy:Ee,shell:Ae,roof:We,accent:Xe,design:Ye,hall:$e}=Nl(H.points,K,H);X.use=oe?De.shop:Dr(H,K,{kind:be,levels:we,hall:$e,district:Se,area:J,span:ee,inIndustrialZone:ge});const St=!!Ye||!!H.levels||!!H.sign&&H.residential===!0&&K>=18,{shell:Vt,roof:rt}=_l(X.use,le,Ae,We,St);X.use===De.other&&H.official&&H.useGroup==="office"&&!St&&(X.wallPaint=12);const Ze=te?null:af(me[0],ce);Q&&Ze&&!H.industrial&&!H.residential&&Pe.push({...Ze,project:h,base:E,height:K-.23,levels:we,shops:Q,owner:X});const Y=new Ie(Vt),pe=new Ie(rt),ye=Y.clone().multiplyScalar(.68),Ne=me.flat(),Ve=be===4||X.use===De.factory||X.use===De.warehouse||X.use===De.barn,Te=-Ue*u+Ee*d,Re=-Ue*d-Ee*u,st=Fe=>{const[Le,Oe]=Ne[Fe],Ge=Le-Ne[0][0],it=Oe-Ne[0][1];return[Le,K,Oe,(Ge*Te+it*Re)/(Ve?.72:3.6),(-Ge*Re+it*Te)/5,Ve?-2:-1,le]},bn=H.estimated!==!1,yn=[De.house,De.factory,De.warehouse,De.religious,De.greenhouse,De.barn].includes(X.use),lt=H.roof!=="flat"&&(H.industrial||H.building||l?.connected&&($e>0||yn))&&!te&&!H.size&&!H.registryHeight&&!H.explicitHeight&&bn&&me.length===1&&(we<=2||X.use===De.religious&&we<=3)&&mf(Ne,X.use,K),ra=lt&&X.use===De.greenhouse&&we===1&&!H.roof;if(ra){if(l){const Le=(Oe,Ge)=>-l(Oe,Ge);Le.connected=l.connected;for(let Oe=0;Oe<Ne.length;Oe++)E=Math.max(E,-Ea(Le,...Ne.at(Oe-1),...Ne[Oe]));X.base=E,X.H=E+K}const Fe=[0,1,2,3].map(Le=>st((Le+lt.i)%4));of(Fe,lt.rise,(...Le)=>_(P,...Le,pe),Le=>{X.H+=lt.rise,X.roof={block:H,end:P.pos.length/3,original:pe};for(const Oe of Le)T(P,...Oe.map(Ge=>Ge.slice(0,3)),Y)})}else if(lt){const[Fe,Le,Oe,Ge]=[0,1,2,3].map(Je=>st((Je+lt.i)%4)),it=(Je,Nt)=>Je.map((on,mt)=>mt===1?K+lt.rise:(on+Nt[mt])/2),et=it(Fe,Le),tt=it(Oe,Ge);_(P,Fe,et,tt,Ge,pe),_(P,et,Le,Oe,tt,pe),X.H+=lt.rise,X.roof={block:H,end:P.pos.length/3,original:pe};const _e=Je=>Je.slice(0,3);T(P,_e(Fe),_e(Le),_e(et),Y),T(P,_e(Oe),_e(Ge),_e(tt),Y)}else{for(const[Fe,Le,Oe]of Me)T(P,st(Fe),st(Oe),st(Le),pe);!te&&!H.size&&(X.roof={block:H,end:P.pos.length/3,original:pe})}const In=!te&&H.residential&&K>=18&&me.length===1&&V>0&&Sf({ring:me[0],H:K,U:Te,V:Re,shell:Y,roof:pe,quad:(...Fe)=>_(P,...Fe),budget:V});if(In&&(V-=In.quads),!te)for(const Fe of me)p.push({pts:Fe,H:K,owner:X});const Ys=!te&&H.sign?kl(me[0],Te,Re):null;for(const Fe of me)for(let Le=0,Oe=Fe.length-1;Le<Fe.length;Oe=Le++){const[Ge,it]=Fe[Oe],[et,tt]=[Fe[Le][0]-Ge,Fe[Le][1]-it],_e=Math.hypot(et,tt);if(_e<1e-6)continue;const Je=Fe===me[0]&&Le===Ze?.i,Nt=X.use===De.factory||X.use===De.warehouse||X.use===De.barn,on=ce.length||!$e?Je:Fe===me[0]&&et*Te+tt*Re<-.8*$e,mt=(H.industrial===!0||["factory","warehouse","barn"].includes(H.building)||(ge||Se==="industrial")&&!H.residential&&_e>=9)&&!H.holes?.length,Ut=(K-.23)/Math.max(1,we),gt=Nt&&on&&!te&&_e>=6&&K>=3&&(we===1&&$e>0||mt&&we<=2&&Ut>=2.7),zt=Nt?4.6:X.use===De.greenhouse?3.2:X.use===De.shop?3.3:X.use===De.religious?3.8:3.55,Yt=te?Math.max(1,Math.round(_e/Ce)):gt?Math.max(_e>=6?3:1,2*Math.floor(_e/zt/2)+1):X.use===De.house?Je?Math.min(4,Math.max(1,Math.round(_e/4.2))):Math.max(1,Math.min(2,Math.floor(_e/6.5))):Math.max(1,Math.round(_e/(Je?zt:zt*1.4))),Kt=gt?6+Math.min(.86,4.2/Ut):be+.1+.8*((le+(Le+1)*.61803398875)%1),$t=(ct,vt,an)=>[Ge+ct*et,vt,it+ct*tt,ct*Yt-(gt||Je&&X.use===De.shop?Math.floor(Yt/2):0),vt*we/(te?K:K-.23),an,le],Pt=(ct,vt,an,wn)=>_(P,$t(0,ct,wn),$t(1,ct,wn),$t(1,vt,wn),$t(0,vt,wn),an);if(!te&&(H.levels||H.sign&&K>=18)&&Fe===me[0]){const ct=new Ie(Xe??7049602),vt=new Ie(10197902),an=ao(_e);if(an<16&&(!H.housingFloors||Math.abs(et*Te+tt*Re)<_e*.4)){if(Pt(0,3,vt,0),Pt(3,K-.23,Y,0),Ys?.has(Le)){const ot=n.children.length;v.add(n,X,H.sign,Ge,it,et,tt,K,Ye),n.children.length>ot&&b.push(n.children[ot])}const Ct=(ot,bt)=>[Ge+ot*et-tt*.04/_e,bt,it+ot*tt+et*.04/_e],nt=Ye?.stripe??.24,xt=K*(Ye?.rise??1)-.23,Bt=(ot,bt,Mn,At,sn)=>_(P,Ct(ot,Mn),Ct(bt,Mn),Ct(bt,At),Ct(ot,At),sn);Bt(.025,nt,3,xt,ct),Ye&&(Bt(nt+.01,nt+.027,3,K-.23,ye),Bt(.86,.98,3,Math.min(.39*K,15),ct),.13*K>3&&Bt(nt+.027,.86,3,Math.min(.13*K,5.5),vt))}else if(an<6)Pt(0,K-.23,Y,_e>=2.1?Kt:0);else{const Ct=Math.max(1,Math.round((_e+1e-9)/12)),nt=(xt,Bt,ot,bt)=>[Ge+xt*et-ot*tt/_e,Bt,it+xt*tt+ot*et/_e,xt*Ct*3,Bt*we/(K-.23),bt,le];for(let xt=0;xt<Ct;xt++){const Bt=xt/Ct,ot=(xt+1/3)/Ct,bt=(xt+1)/Ct,Mn=(At,sn,la,ca,Ks,Fn)=>_(P,nt(At,la,sn,Fn),nt(ca,la,sn,Fn),nt(ca,K-.23,sn,Fn),nt(At,K-.23,sn,Fn),Ks);Mn(Bt,0,0,ot,ct,Kt),Mn(ot,.57,0,bt,Y,Kt);for(const At of[ot,bt])_(P,nt(At,0,0,0),nt(At,0,.57,0),nt(At,K-.23,.57,0),nt(At,K-.23,0,0),ye);_(P,nt(ot,K-.23,0,0),nt(bt,K-.23,0,0),nt(bt,K-.23,.57,0),nt(ot,K-.23,.57,0),pe)}}}else{const ct=H.residential&&K>=18&&ao(_e)<=16&&Math.abs(et*Te+tt*Re)<.2*_e,vt=!te&&!ct&&_e>2&&K>=2.6&&K<3.5&&X.use!==De.other&&(!$e||X.use===De.house||X.use===De.shop||X.use===De.greenhouse||X.use===De.barn);vt&&(X.low??=[]).push(P.pos.length/3),(Je||gt)&&(X.front??=[]).push(P.pos.length/3),Pt(0,te?K:K-.23,Y,!ct&&_e>2&&(K>=3.5||($e>0||vt)&&!te)?Kt:0)}te||(In?Pt(K-.23,K+In.rise,Y,0):Pt(K-.23,K,ye,0))}if(l){for(let Fe=X.start*3+1;Fe<P.pos.length;Fe+=3)P.pos[Fe]+=E;for(const Fe of me)for(let Le=0;Le<Fe.length;Le++){const[Oe,Ge]=Fe.at(Le-1),[it,et]=Fe[Le],tt=Math.ceil(Math.hypot(it-Oe,et-Ge)/(te?16:6));let _e=Oe,Je=Ge;for(let Nt=1;Nt<=tt;Nt++){const on=Nt/tt,mt=Oe+(it-Oe)*on,Ut=Ge+(et-Ge)*on,gt=Ea(l,_e,Je,mt,Ut)-.2;if(gt<E-.2){const zt=ra?Math.max(gt,E-.32):gt;if(_(P,[_e,zt,Je],[mt,zt,Ut],[mt,E,Ut],[_e,E,Je],ye),zt>gt){const Yt=(Kt,$t,Pt)=>[Kt,$t,Pt,Math.hypot(Kt-Oe,Pt-Ge),zt-$t,0,-1];_(P,Yt(_e,gt,Je),Yt(mt,gt,Ut),Yt(mt,zt,Ut),Yt(_e,zt,Je),ye)}}_e=mt,Je=Ut}}}X.end=P.pos.length/3,te?W++:H.size?q++:L++}const D=N("roads");for(const G of e.roads){const te=ba(G);let H;for(const re of G.points){const me=h(re);if(H&&aa(H,me,o/2+te,i/2+te)){G.bridge===!0?ue++:he++;break}H=me}}for(const G of z.roads){const{paving:te,curb:H,margin:re}=m.startRoad(G,D.pos.length/3),me=G.points.map(h),Me=ba(G);if(G.bridge===!0){Vf(me,Me,S.get(G),(...oe)=>_(D,...oe),p,te);continue}const F=Bs(me,Me+re);let Q=0;for(let oe=1;oe<me.length;oe++){const[ie,ae]=me[oe-1],[de,K]=me[oe],P=de-ie,E=K-ae,X=Math.hypot(P,E);if(X<.01)continue;const Z=(J,ge,be,le=0,Ce=0)=>{const we=F[oe-1],Ue=F[oe],Ee=E/X,Ae=-P/X;return[ie+P*J+ge*((we?.[0]??Ee)*(1-J)+(Ue?.[0]??Ee)*J),be,ae+E*J+ge*((we?.[1]??Ae)*(1-J)+(Ue?.[1]??Ae)*J),ge,Q+X*J,le,Ce]},ee=G.roadClass==="path"?.106:.12;for(const[J,ge,be]of[[Me+re,.087,H],[Me,ee,te]]){const le=J===Me?Me:0;for(const[Ce,we,Ue]of le?Ps(S.get(G),Q,X):[[0,1,0]])_(D,Z(Ce,J,ge,le,Ue),Z(Ce,-J,ge,le,Ue),Z(we,-J,ge,le,Ue),Z(we,J,ge,le,Ue),be);for(const Ce of oe===1?[0,1]:[1]){if(F[oe-1+Ce])continue;const we=Ue=>[ie+P*Ce+J*Math.cos(Ue*Math.PI/6),ge-.009,ae+E*Ce+J*Math.sin(Ue*Math.PI/6)];for(let Ue=0;Ue<12;Ue++)T(D,Z(Ce,0,ge-.009),we(Ue),we(Ue+1),be)}}Q+=X}}for(const{line:G,tris:te}of tl(z.roads,h)){const{paving:H}=m.startRoad({...G,lanes:1,width:3},D.pos.length/3);for(const[re,me,Me]of te)T(D,re,me,Me,H)}if(k.length){m.startRoad({surface:"asphalt"},D.pos.length/3);const G=new Ie(15329503);for(const[te,H,re,me]of k)_(D,te,H,re,me,G)}for(const[G,te]of j){if(!te.pos.length)continue;const H=new kt;if(H.setAttribute("position",new Ke(te.pos,3)),H.setAttribute("color",new Ke(te.rgb,3)),H.computeVertexNormals(),H.setAttribute("street",new Ke(te.attr,4)),G!=="roads"){const me=new Uint8Array(te.pos.length/3);for(const Me of te.parts){me.fill(Me.wallPaint??Me.use,Me.start,Me.end);for(const F of Me.low||[])me.fill(Me.use+20,F,F+6);for(const F of Me.front||[])me.fill(me[F]+40,F,F+6)}H.setAttribute("facadeUse",new as(me,1))}G==="roads"&&(m.bindRoads(H),l&&so(H,l));const re=new pt(H,G==="roads"?m.road:m.wall);re.userData.siteBackdrop=!0,re.userData.__noGtao=!0,re.receiveShadow=!0,n.add(re),te.mesh=re,G==="skyline"&&(re.name="원경 건물"),G!=="roads"&&R.push({mesh:re,parts:te.parts,far:G==="skyline",outside:!1})}const ne=Wf(C,h,l);ne&&n.add(ne);const ze=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],O=Mt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let ve;const xe=Es(p,A.userData.treeShadows,l);if(xe&&l){const G=xe.mesh.geometry;xe.mesh.geometry=ia(G,l,!0),G.dispose()}xe&&n.add(xe.mesh);const Be=pf(n,Pe);return{group:n,shore:M,count:L,distantCount:W,illustrated:q,omitted:$,cutRoads:he,cutBridges:ue,walls:p,level:l,setAerial(G,te){xf(R,G?te:null),m.setAerial(G),y=G===!0,w()},baseAt:(G,te,H)=>B.get(G)?.base??l?.(te,H)??0,displayed:G=>!!B.get(G)?.mesh?.visible,lighting(G){A.userData.applyWater?.(G),A.userData.applySeason?.(G),U?.material.userData.apply?.(G),ne?.material.userData.weather(G.weather),m.apply(G),x=G.night;const te=G.sun;xe?.paint(G.weather,G.night,te?.dir?{dir:[-te.dir[0],te.dir[1],te.dir[2]]}:te,G.season)},update(G,te=!1){const H=o/2-G.position.x,re=G.position.z-i/2,me=G.position.y;if(!ve||ve.x!==H||ve.z!==re||ve.h!==me||ve.walking!==te){ve={x:H,h:me,z:re,walking:te};let Me=!1;for(const F of R)if(F.far){const Q=Math.max(Math.hypot(H,re),Math.hypot(o,i)/2)>=O;(Q||F.outside)&&Ja(F,ze,H,me,re,te),F.outside=Q}else Ja(F,ze,H,me,re,te)&&(Me=!0);Me&&(Be.sync?.(),xe?.refresh())}w()},dispose(){n.removeFromParent(),xe?.dispose(),A.removeFromParent();for(const G of A.children)G.geometry.dispose(),G.material.dispose();Be();for(const G of n.children)G.geometry.dispose();U?.material.dispose(),ne?.material.dispose(),v.dispose(),m.dispose(),M?.dispose()}}}function nu(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,r)=>a!==o.dir[r]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function pu(e,t,s,o){const{scene:i,camera:a,w:r,d:f}=e;let l,n,c,u,d,h;const m=i.children.find(j=>j.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,v=i.children.filter(j=>j.userData.yardStripe),x=new Set,y={value:null},b=[-.55,.64,.53],w=p?qc(e,m,o):null;let M=null,z=null;function S(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-f/2)}function g(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(g(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),l?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const j of x)j.visible=!0;x.clear()}}function C(){if(c){if(n){n.group.visible=!0;for(const R of v)R.visible&&(x.add(R),R.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(c);const j=new Map;for(const{pts:R,owner:B}of n.walls||[])j.has(B)||j.set(B,[]),j.get(B).push(R.map(([N,T])=>[r/2-N,f/2+T]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),l.apply({...c,mapped:!!n}),y.value=c.sun?.dir||b,n?.level&&!h&&(h=sc(i,n.level,{...c,w:r,d:f,groundSun:y,grain:l.grain,shore:n.shore})),h){const j=n.level,R=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:f/2,radius:R,height(B,N){const T=r/2-B,_=N-f/2,V=R/Math.max(R,Math.hypot(T,_));return j(T*V,_*V)}}}d.apply(c),h?w?.show(c,n,j=>{const R={...c,sun:j};t.siteSun=j?.alt>0?j:null,s(t.siteSun?"현장":"기본"),n.lighting(R),l.relight(),y.value=j?.dir||b}):(w?.dispose(),w?.showVector(c,n)),o()}}function A(j,R=!1){if(R&&nu(c,j)||!j&&!c)return;if(k(),(!j?.data||c?.data!==j.data||c?.terrain!==j.terrain||c?.bearing!==j.bearing||c?.offset!==j.offset)&&(n?.dispose(),n=null),(!u||!j||c?.terrain!==j.terrain||c?.offset!==j.offset||c?.bearing!==j.bearing||c?.data!==j.data||c?.season!==j.season||c?.weather!==j.weather||c?.night!==j.night)&&(u?.dispose(),u=null),c=t.siteContext=j,!c){w?.dispose(),s("기본");return}try{l??=nf(e),d??=Bi(e),j.data&&!n&&(n=tu({...j,w:r,d:f,connected:p,wake:o}),i.add(n.group)),j.terrain&&!u&&(u=Vi({...j,w:r,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(N){throw k(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,c=t.siteContext=null,s("기본"),N}}function U(){k(),w?.dispose(),u?.dispose(),u=null,l?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,l=null,c=null}return t.siteContext&&A(t.siteContext),{beforeFrame(j){return z=j,o(),()=>{z===j&&(z=null)}},apply:A,suspend:k,resume:C,dispose:U,active:()=>!!c,clearOrbit(){const j=S();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,R)=>!!n?.group.visible&&or(e,t,j,R,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!c))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const R=M&&a.near===M.near?M.base:a.near,B=a.position.y-(S()?.ground??0),N=Math.max(R,Math.min(12,B/32));N!==a.near&&(a.near=N,a.updateProjectionMatrix(),M={base:R,near:N})}else g();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Wi(e.renderer.domElement,a,c.bearing),nr(e,c,n,t.fp?.on||t.fp?.trans),!!l.update()||!!j}}}const Kn=(e,t,s)=>Math.max(t,Math.min(s,e));function ou({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const r=S=>en(S,t,s),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const g=Ri(S,r);if(!g||uo(g[0],o,i,g.slice(1)))continue;const k=Math.sqrt(He(S,s,!0)),C=Kn(S.height||5,2,400);let A=0,U=0;for(const j of g[0])A+=j[0],U+=j[1];f.push({distance:k,height:C,angle:Math.atan2(A,U)})}f.sort((S,g)=>S.distance-g.distance);const l=e.roads.map(S=>Math.sqrt(He(S,s,!1))).sort((S,g)=>S-g),n=Math.max(o,i),c=f.slice(0,4),u=Math.max(0,...c.map(S=>S.height)),d=c[0]?.distance||0,h=l.length?Math.min(l[0]+9,c.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,v=-1/0;for(let S=0;S<12;S++){const g=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of c){const A=Math.cos(g-C.angle);k+=(A>.65?-3:-A)/(1+C.distance/50)}k>v&&(v=k,p=g)}const x=co({data:e,bearing:t,offset:s},o,i).filter(S=>S.kind!=="road"&&S.distance<100),y=x.filter((S,g)=>x.findIndex(k=>k.name===S.name)===g).slice(0,3);let b=m;if(y.length){let S=0,g=0;for(const k of y){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,g+=C*k.z/k.distance,b=Math.max(b,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,g)>.45&&(p=Math.atan2(-S,-g))}const w=y.length&&e.extra?.length?1.06:Kn(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(b*2/Kn(a,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/Kn(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function mu(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:r,span:f,vx9:l,vy9:n}=ou(e,t,s,o.aspect),c={rx:a,ry:-r,zoom:.88,dk9:1,vx9:l,vy9:n};if(!i(c))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/d)})}export{hu as Controls,mu as moveOverview,pu as siteView};
