const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as Ce,bT as tn,j as F,cD as Fo,cG as ni,e as oi,r as ai,_ as si}from"./index-ChvYBYSR.js";import{V as Ze,al as ii,I as _o,D as bn,y as an,L as Tt,B as Ct,F as Ye,ay as nn,x as sn,M as pt,f as _e,az as ss,m as lo,t as na,r as vn,s as oa,R as Rn,aA as is,ah as yn,b as Yt,J as wn,aB as rs,X as Eo,aw as ls,ao as dn,ap as aa,O as ri,o as li,aC as vo,aD as xo,aE as ci,W as cs,w as ha,k as fi,aF as ui,S as In,a9 as fs,n as co,ar as da,aG as hi,aH as pa,C as di,aI as pi,T as mi,a5 as us,aJ as gi,a2 as vi,aK as xi}from"./vendor-three-dzB7JZT_.js";import{n as fo,f as bi,s as Sn,l as ma,a as hs,t as Kt,b as $t,c as ds,i as uo,d as yi}from"./siteSources-retry-S3zkE7sW.js";import{bM as wi,bN as En,bO as Mi,bP as bo,bQ as ki,bR as Si,bS as ps,bT as ms,bU as ga,bV as zi,bW as Ci,bX as Ai,bY as ji,bZ as gs,b_ as va,b$ as Ui,c0 as xa,c1 as Pi,c2 as Bi,c3 as Di,c4 as Ri,c5 as Ii,c6 as sa,c7 as Ge,c8 as Lo,c9 as zt,ca as on,cb as Fi,cc as ba,cd as ia,ce as ho,cf as _i,cg as ya,ch as Ei,ci as Li}from"./usePreviewWarm-DPJbTtIb.js";import{l as yo,a as Vi,b as Ni,h as vs,s as Ti,c as Wi,d as Bt,e as Oi,m as Gi,t as Hi}from"./siteEnvironment-retry-0NgwJARs.js";import{b as wa}from"./siteLocator-retry-BzauoXmP.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-DKWgAhia.js";function qi(e,t,i){const n=e*Math.PI/180,r=Math.sin(n),a=Math.cos(n);return Math.atan2(-r*t-a*i,a*t-r*i)*180/Math.PI}const Qn=new WeakMap;function xs(e,t){e.style.setProperty("--north",t+"deg")}function Xi(e,t){const i=Qn.get(e)||{};return i.node=t,Qn.set(e,i),i.angle!=null&&xs(t,i.angle),()=>{i.node===t&&(i.node=null)}}function Yi(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,r=Math.round(qi(i,n[0],n[2])*10)/10;let a=Qn.get(e);a||Qn.set(e,a={}),r!==a.angle&&(a.angle=r,a.node&&xs(a.node,r))}const gn=new WeakMap,ft=new Ze,Ki=135;function $i(e,t=!1,i=!1){return i?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Zi(e,t,i=!1){return i?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Ji(e){const t=gn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Ma(e){const t=gn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Qi(e,t,i={}){const n={host:t,expanded:null,onExpand:i.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};gn.set(e,n);let r=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const m=n.visibleRects[d];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&h>=m.top-6&&h<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(r={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},c=u=>{r&&(r.id!==u.pointerId||Math.hypot(u.clientX-r.x,u.clientY-r.y)>6)&&(r=null)},o=u=>{const h=r;if(r=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},l=()=>{r=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",c,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",c,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",l,!0)),gn.get(e)===n&&gn.delete(e)}}function er(e,t,i,n,r=16){const a=new Set,s=[];for(const f of e){const{name:c,half:o}=f;let{x:l,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),m=c.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(l<-24||l>t+24||u<4||u>i+24)continue;const p=Math.min(o+6,t/2),g=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),i-6);l=Math.max(p,Math.min(g,l)),u=Math.max(x,Math.min(i-6,u))}else if(l<o+5||l>t-o-5||u<Math.max(28,h+2)||u>i-6||n.some(([p,g,x,y])=>l+o>p&&l-o<x&&u>g&&u-h<y))continue;if(!s.some(p=>Math.abs(l-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(s.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(m),s.length>=r))break}}return s}function tr([e,t,i],[n,r,a],s){const f=n-e,c=a-i;if(r<.75*Math.hypot(f,c))return!0;for(const{pts:o,H:l,owner:u}of s){const h=u?.H??l;if(h<=Math.min(t,r)||!u?.mesh?.visible)continue;let[d,m]=o.at(-1);for(const[p,g]of o){const x=p-d,y=g-m,b=f*y-c*x;if(Math.abs(b)>1e-8){const w=((d-e)*y-(m-i)*x)/b;if(w>0&&w<1&&t+w*(r-t)<h){const M=((d-e)*c-(m-i)*f)/b;if(M>=0&&M<=1)return!0}}d=p,m=g}}return!1}function nr(e,t,i){const[n,r,a,s]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,r-4,a+4,s+4]}function or(e,t,i){let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,f]=e[r],[c,o]=e[a];f>i!=o>i&&t<(c-s)*(i-f)/(o-f)+s&&(n=!n)}return n}const ka=new WeakMap;function ar(e){let t=ka.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[i,n]of e.pts)t[0]=Math.min(t[0],i),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],i),t[3]=Math.max(t[3],n);ka.set(e,t)}return t}function sr([e,t,i],[n,r,a],s,f=2.5){const c=n-e,o=a-i,l=Math.hypot(c,o);if(l<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(i,a),m=Math.max(i,a);for(const p of s||[]){const{pts:g,H:x,owner:y}=p,[b,w,M,z]=ar(p);if(M<u||b>h||z<d||w>m)continue;const S=y?.H??x;if(S<=Math.min(t,r)||y?.mesh?.visible===!1||or(g,e,i))continue;let[v,k]=g.at(-1);for(const[C,j]of g){const U=C-v,A=j-k,R=c*A-o*U;if(Math.abs(R)>1e-8){const D=((v-e)*A-(k-i)*U)/R;if(D*l>f&&D<.98&&t+D*(r-t)<S){const N=((v-e)*o-(k-i)*c)/R;if(N>=0&&N<=1)return!0}}v=C,k=j}}return!1}function ir([e,t,i],[n,r,a],s,f,c){let o=.01,l=.99;const u=[[e,n,0,s],[t,r,0,f],[i,a,0,c]];for(const[h,d,m,p]of u){const g=d-h;if(Math.abs(g)<1e-8){if(h<=m||h>=p)return!1;continue}let x=(m-h)/g,y=(p-h)/g;if(x>y&&([x,y]=[y,x]),o=Math.max(o,x),l=Math.min(l,y),o>=l)return!1}return!0}function rr(e,t,i,n,r,a,s){let f=1/0,c=1/0,o=-1/0,l=-1/0,u=0;for(const w of[0,t])for(const M of[0,n])for(const z of[0,i]){if(ft.set(w,M,z).project(e),ft.z<-1||ft.z>1)continue;u++;const S=(ft.x+1)*r/2,v=(1-ft.y)*a/2;f=Math.min(f,S),o=Math.max(o,S),c=Math.min(c,v),l=Math.max(l,v)}ft.set(t/2,Math.min(2,n*.5),i/2).project(e);const h=(ft.x+1)*r/2,d=(1-ft.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,d-22/s,h+24/s,d+20/s];const m=r*.46,p=a*.44,g=Math.min(m,Math.max(44/s,o-f+14/s)),x=Math.min(p,Math.max(40/s,l-c+12/s)),y=(f+o)/2,b=(c+l)/2;return[y-g/2,b-x/2,y+g/2,b+x/2]}function lr({renderer:e,camera:t,w:i,d:n,h:r,scene:a},s,f,c){const o=e.domElement,l=gn.get(o);if(!l)return;const{host:u}=l,h=!!c;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(l.expanded||"");if(l.signature===d&&l.layout===f&&l.width===o.width&&l.height===o.height)return;l.layout!==f&&(l.places=fo(s,i,n),l.nodeSizes.clear()),(l.width!==o.width||l.height!==o.height)&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:d,width:o.width,height:o.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const x=u.getBoundingClientRect(),y=!!globalThis.__rot90,b=x[y?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const L of w){const _=L.dataset?.place;_&&M.set(_,L)}const z=[],S=a?.userData?.__neoBounds?.topH||r||5;h||z.push(rr(t,i,n,S,p,g,b));const v=u.parentElement?.querySelector?.(".ns-stamp");v&&v.offsetWidth>0&&z.push([v.offsetLeft-6,v.offsetTop-5,v.offsetLeft+v.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/b)],[0,g-42/b,p,g]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const L=[],X=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],$=(x.width||p)*.85,de=(x.height||g)*.85,he=new Set,ue=ye=>{if(!ye||he.has(ye)||ye===u||ye===o||ye===v||ye.contains?.(u)||ye.contains?.(o))return;he.add(ye);const we=ye.getBoundingClientRect?.();we&&we.width>0&&we.height>0&&(we.width<$||we.height<de)&&L.push(nr(x,we,y))};for(const ye of X)ue(ye);for(const ye of[o?.parentElement,o?.parentElement?.parentElement])for(const we of ye?.children||[]){const ce=we.getBoundingClientRect?.();ce&&ce.width>0&&ce.height>0&&ce.width<(x.width||p)*.55&&ce.height<(x.height||g)*.35&&ue(we)}l.blockedCache=L,l.blockedAt=k}const C=[...z.map(L=>L.map(_=>_*b)),...l.blockedCache],j=[i/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],A=l.expanded?[...l.places.filter(L=>L.name===l.expanded),...l.places.filter(L=>L.name!==l.expanded)]:l.places,R=[];for(const L of A){if(h&&L.kind==="road")continue;const _=f.baseAt?.(L.block,L.x,L.z)??0;if(L.kind==="road"&&tr([L.x,_+1,L.z],j,f.walls)||L.block&&!f.displayed(L.block))continue;const X=M.get(L.name);if(!X)continue;let $=l.nodeSizes.get(X);$||($={w:X.offsetWidth||64,h:X.offsetHeight||26},l.nodeSizes.set(X,$));const de=l.expanded===L.name,he=h?[Math.min(Math.max(L.height*.45,3.8),8.5),Math.max(3.6,L.height+1)]:L.height>14?[L.height+1.2,L.height*.55,L.height*.25]:[L.height>0?L.height+(L.kind==="park"?4:1.2):L.kind==="park"?4:L.kind==="road"?1:3.5];for(const[ue,ye]of[[L.x,L.z],...L.near?[L.near]:[]]){const we=i/2-ue,ce=n/2+ye;for(const Be of he){const ae=Be+_,O=Math.hypot(we-t.position.x,ae-t.position.y,ce-t.position.z);if(h&&O>Ki||(h||t.position.y<S+6)&&ir(U,[we,ae,ce],i,S,n)||(ft.set(we,ae,ce).project(t),ft.z>1||ft.z<-1))continue;const ie=(1+ft.x)*p/2,E=(1-ft.y)*g/2;if(!de&&(ie<0||ie>p||E<0||E>g)||sr([ue,ae,ye],j,f.walls,h?2.5:15))continue;const se=L.kind==="road"?1:$i(O,h,de),G=$.w*b*se/2,ve=$.h*b*se;R.push({...L,node:X,x:ie*b,y:E*b,half:G,boxH:ve,scaleFactor:se,camDist:O,expanded:de})}}}const D=Zi(p*b,g*b,h),N=er(R,p*b,g*b,C,D),W=new Map;for(const L of N)W.set(L.node,L);const V=[];for(const L of w){const _=W.get(L);if(!_){L.style.visibility="hidden";continue}L.style.visibility="visible";const X=Math.round(_.x/b*2)/2,$=Math.round(_.y/b*2)/2,de=_.scaleFactor??1;L.style.transform=de===1?`translate(${X}px,${$}px) translate(-50%, -100%)`:`translate(${X}px,${$}px) translate(-50%, -100%) scale(${de})`;const he=_.expanded||_.camDist<=140?1:Math.max(.86,Math.round((1-(_.camDist-140)*.14/450)*100)/100);if(L.style.opacity=he===1?"":String(he),!y&&Number.isFinite(x.left)&&Number.isFinite(x.top))V.push({name:_.name,kind:_.kind,left:x.left+_.x-_.half,right:x.left+_.x+_.half,top:x.top+_.y-_.boxH,bottom:x.top+_.y});else if(y&&typeof L.getBoundingClientRect=="function"){const ue=L.getBoundingClientRect();V.push({name:_.name,kind:_.kind,left:ue.left,right:ue.right,top:ue.top,bottom:ue.bottom})}}l.visibleRects=V}function cr({camera:e,renderer:t,w:i,d:n,h:r,scene:a,canApproach:s},f,c,o,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:m}=t.domElement.getBoundingClientRect();if(!(d>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||r||4,g=new Ze;let x=1/0,y=-1/0,b=1/0,w=-1/0;for(const S of[0,i])for(const v of[0,p])for(const k of[0,n]){if(g.set(S,v,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+d*(1+(l?g.y:g.x))/2,j=h+m*(1+(l?g.x:-g.y))/2;x=Math.min(x,C),y=Math.max(y,C),b=Math.min(b,j),w=Math.max(w,j)}if(y-x>d*.46||w-b>m*.46)return!1;const M=(c-(x+y)/2)/Math.max(22,(y-x)*.55),z=(o-(b+w)/2)/Math.max(22,(w-b)*.55);return M*M+z*z<=1&&s?.(c,o)!==!1}function fr(e,t,i){let n;const r=()=>{n=null};function a(o){if(r(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=t();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&r()}function f(o){s(o);const l=n;if(r(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&i(u)&&u.site.finishBuildingTap()}const c={pointerdown:a,pointermove:s,pointerup:f,pointercancel:r,wheel:r,blur:o=>{o.target===e&&r()},resize:r};for(const[o,l]of Object.entries(c))e.addEventListener(o,l,{capture:!0,passive:!0});return()=>{r();for(const[o,l]of Object.entries(c))e.removeEventListener(o,l,!0)}}const ur={spring:"04",summer:"07",autumn:"10",winter:"01"},hr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function fn(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:n,season:r,day:a,bearing:s,forecast:f}=e,c=r==="now"?i.slice(0,10):i.slice(0,5)+ur[r]+"-15",o=a==="now"?i.slice(11,16):a,l=h=>wi({...n,date:c,time:h,bearing:s});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:r==="now"?hr(+c.slice(5,7)):r,weather:f?.weather||e.weather}}function dr(e,t,i,n=globalThis){let r=!1,a,s,f;const c=()=>{r||(r=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=i=a=s=f=null)},o=l=>{if(r)return;const u=i;c(),u(l)};return e.then(l=>{if(r)return;const u=t();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);f=l,l.detail.then(h=>{r||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),c}const pr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function mr(e,t,i,n,r){const a=e[t-1],s=e[t];let f=a[0]+i*(s[0]-a[0]),c=a[1]+i*(s[1]-a[1]),o=0;for(let l=r>0?t:t-1;l>=0&&l<e.length&&o<n;l+=r){const[u,h]=e[l],d=Math.hypot(u-f,h-c);if(!d)continue;const m=Math.min(n-o,d);f+=(u-f)*m/d,c+=(h-c)*m/d,o+=m}return{x:f,y:c,length:o}}function gr({road:e,index:t,along:i,len:n},r){if(typeof r?.elevation!="function"||e.bridge)return;const a=m=>mr(e.points,t,i/n,50,m),s=a(-1),f=a(1),c=s.length+f.length,o=f.x-s.x,l=f.y-s.y;if(c+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(o,l)<.9*c)return;const u=r.elevation(f.x,f.y)-r.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,c*.035))return;const h=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function vr(e,t,i){const n=bi(e,t);if(!n)return"";const r=n.road,a=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",pr[r.surface],r.lanes&&r.lanes+"차로",a,gr(n,i)].filter(Boolean).join(" · ")}const xr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},eo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},ht=[0,0];function to(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function br({shown:e,children:t,overlap:i,canvas:n}){const[r,a]=Ce.useState(!1);Ce.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=Ce.useRef(null);tn.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),l=o.parentElement,h=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=l.getBoundingClientRect(),g=h.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-g+8)*l.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},m=new ResizeObserver(d);return m.observe(l),m.observe(h),d(),()=>m.disconnect()},[n]),Ce.useEffect(()=>{const o=s.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),Ce.useEffect(()=>{function o(l){const u=s.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsx("div",{className:"ns-origin",children:F.jsxs("details",{ref:s,className:i?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":c,title:c,children:"ⓘ"}),F.jsxs("div",{className:"ns-sources",children:[(r||e.data?.viaWorld||e.data?.parcels)&&F.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+eo[e.forecast.weather]:eo[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(gs,{}),e.osm&&!f&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),to(f,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function yr({canvas:e,action:t,onPress:i}){const n=Ce.useRef(null),[r,a]=Ce.useState(null);return tn.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const c=new MutationObserver(f);return c.observe(s,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),tn.useLayoutEffect(()=>r?Xi(e,n.current):void 0,[e,r]),r&&Fo.createPortal(F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:i,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>F.jsx("b",{style:{"--turn":f*90+"deg"},children:F.jsx("i",{children:s})},s)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function wr({category:e}){switch(e){case"station":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),F.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),F.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),F.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Mr({canvas:e,state:t,dimensions:i,onWake:n}){const r=Ce.useRef(null),[a,s]=Ce.useState(null),f=a?.data===t?.data?a?.name:null,c=Ce.useRef(t?.data),o=Ce.useRef(n);tn.useLayoutEffect(()=>{c.current=t?.data,o.current=n}),tn.useLayoutEffect(()=>Qi(e,r.current,{onExpand:h=>s(h?{data:c.current,name:h}:null)}),[e]),oi(!!f,()=>{Ma(e),s(null)},{esc:!0}),tn.useLayoutEffect(()=>{f||Ma(e),Ji(e),o.current?.()},[e,f,t,i]);const l=Ce.useMemo(()=>fo(t,...i),[t,i]),u=Ce.useMemo(()=>l.filter((h,d)=>l.findIndex(m=>m.name===h.name)===d),[l]);return F.jsx("div",{className:"ns-places",ref:r,children:u.map(h=>{const d=h.kind==="road",m=!d&&f===h.name;return F.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":m?"true":void 0,children:d?h.name:F.jsxs(F.Fragment,{children:[F.jsx(wr,{category:h.category}),F.jsx("em",{className:"ns-place-name",children:m?h.name:h.shortName||h.name}),m?F.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?F.jsx("small",{children:h.range}):null]})},h.name)})})}function kr({data:e,offset:t,setOffset:i,bearing:n,dimensions:r,addressPin:a}){const[s,f]=r,c=Ce.useMemo(()=>ps(e,n,t,s,f),[e,n,t,s,f]),o=Ce.useMemo(()=>ms(e,a,t),[e,a,t]),l=Ri(e),u=e.roads.filter(y=>y.bridge),[h,d]=Ce.useState(null),m=Ii(e,n,t,s,f),p=y=>y.map(([b,w])=>b+","+-w).join(" "),g=Ce.useRef(null),x=y=>{const b=new DOMPoint(y.clientX,y.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if(sa(e,w))return d(e);d(null),i(w)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:y,east:b,north:w,south:M},z)=>F.jsx("rect",{x:y,y:-w,width:b-y,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((y,b)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((y,b)=>!y.bridge&&F.jsx("polyline",{points:p(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((y,b)=>F.jsx("polyline",{points:p(y.points),strokeWidth:y.width+1.8,stroke:wa.edge},"edge"+b)),u.map((y,b)=>F.jsx("polyline",{"data-bridge":"",points:p(y.points),strokeWidth:y.width,stroke:wa.deck},"deck"+b))]}),e.buildings.map((y,b)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[F.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:to(!0,!1)})]}),(c.building||c.road||c.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{d(null),i(ht)},children:"중심 복원"})]})]})}function yu({onSiteRegion:e,commit:t,beginScene:i,records:n,setRecords:r,api:a,active:s,hidden:f,close:c,clearRef:o,onLight:l,photoMode:u}){const[h,d]=Ce.useState(""),[m,p]=Ce.useState([]),[g,x]=Ce.useState(En),y=!!g.city&&!h.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=Ce.useRef(null);Ce.useEffect(()=>()=>w.current?.abort(),[s,n]);const[M,z]=Ce.useState(null),[S,v]=Ce.useState(null),[k,C]=Ce.useState(ht),[j,U]=Ce.useState(null),A=Ce.useMemo(()=>Mi(S,k),[S,k]),[R,D]=Ce.useState("now"),[N,W]=Ce.useState("now"),[V,L]=Ce.useState("clear"),[_,X]=Ce.useState(null),[$,de]=Ce.useState(!0),he=Ce.useMemo(()=>Sn(A,k,_),[A,k,_]),ue=he??_??180,ye=Ce.useMemo(()=>vr(A,k,M),[A,k,M]),[we,ce]=Ce.useState(null),[Be,ae]=Ce.useState(""),[O,ie]=Ce.useState(""),[E,se]=Ce.useState(null),[G,ve]=Ce.useState(null),[Re,ke]=Ce.useState(null),Me=Ce.useRef(null),Ue=Ce.useRef(null),Y=Ce.useRef(null),[te,H]=Ce.useState(!1);tn.useImperativeHandle(t,()=>Z);function Se(Q,ge=G){const xe=Q.read();Q.overview(ge)&&(Y.current||(Y.current=xe),H(!0))}function P(Q){return!Y.current||!Q?.move(Y.current)?!1:(Y.current=null,H(!1),!0)}Ce.useEffect(()=>{if(!(!te||f||u||!G?.data))return fr(window,()=>a.current?.review,P)},[a,te,f,u,G?.data]);const q=()=>a.current?.review,ne=bo.address||!!n,oe=()=>{w.current?.abort(),Me.current?.abort(),Me.current=null,ie("")};function J(){P(q()),oe(),ve(null),ke(null),q()?.site.apply(null)}Ce.useEffect(()=>{if(!G?.data)return;const Q=a.current?.review?.element;if(!Q)return;const ge=()=>{const xe=a.current?.review;xe?.element===Q&&ke(xe.site.summary())};return Q.addEventListener("neo-site-layout",ge),ge(),()=>Q.removeEventListener("neo-site-layout",ge)},[a,G?.data]),Ce.useEffect(()=>{o.current=J}),Ce.useEffect(()=>{u&&P(a.current?.review)},[a,u]),Ce.useEffect(()=>()=>{o.current=null,Me.current?.abort()},[o]);function re(Q){fe(),d(Q),w.current=Ui(Q,g,n,ge=>{!ge[0].exact&&(!ge[0].regional||ge[0].lot)&&p(ge)})}function fe(){J(),X(null),U(null),p([]),v(null),z(null),C(ht),ce(null),ae("")}function I(Q){fe(),U(Q),g.province||d(Q.label||Q.latitude.toFixed(6)+", "+Q.longitude.toFixed(6))}async function B(Q,ge){oe();const xe=new AbortController;Me.current=xe,ie(Q),ae("");try{const Ee=await ge(xe.signal);xe.signal.aborted||Ee()}catch(Ee){xe.signal.aborted||ae(Ee instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ee.message||"지금은 불러올 수 없습니다.")}finally{Me.current===xe&&oe()}}async function Z(Q,ge,xe,Ee,Ie,We){i?.();const Fe={...Q,bearing:Sn(Q.data)??180,season:"now",day:"now",offset:ht,weather:"clear"},mt=await ki(q,Ie,At=>At.site.apply(fn(Fe)));if(Ie.aborted||!mt)return;const{pin:gt,regional:vt}=Fe;(Fe.data?.extra?.length||Fe.data?.places?.length&&fo(Fe,...mt.dimensions).some(At=>At.kind!=="road"&&At.distance<100))&&Se(mt,Fe),We&&e?.(We),x(xe),X(null),C(ht),d(xe.province?Ee:ge||gt.latitude.toFixed(6)+", "+gt.longitude.toFixed(6)),U({...gt,addressPin:Fe.addressPin,regional:vt,osm:Fe.osm,officialAddress:Fe.officialAddress}),de(!vt),v(Fe.data),z(Fe.terrain),ce(Fe.forecast),ve(Fe),ke(mt.site.summary()),l(mt.light()),ae(vt?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Fe.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Fe.data?!Fe.detail&&!Fe.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function K(){if(fe(),x(En),d(""),!navigator.geolocation)return ae("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");B("위치 확인 중",async()=>{const Q=await new Promise((Ee,Ie)=>navigator.geolocation.getCurrentPosition(Ee,()=>Ie(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ge=xa(Q.coords.latitude+", "+Q.coords.longitude);if(!ge)throw new Error("국내 위치만 지원합니다.");const xe=Pi(ge,Q.coords.accuracy);return()=>{xe.exact?(U(xe),d(ge.latitude+", "+ge.longitude)):p([xe]),ae(xe.label+" · 지도에서 위치를 확인해 주세요.")}})}function T(Q){const ge=Q||h;Ue.current?.querySelector('input[type="search"]')?.blur();const xe=!g.province&&xa(ge,{allowCenter:!1});if(xe)return I(xe);fe(),B("주소 찾는 중",async Ee=>{const Ie=await Bi(ge,Ee,n,g),[We]=Ie;if(Ie.length===1&&!We.confirmPlace&&!We.regional&&!We.missingRoads?.length&&(We.source!=="Esri_KR"||We.singleBuilding)){const Fe=await yo(We,Ee,R==="now"&&N==="now"&&V==="clear",!0,!0);return()=>{U(We),v(Fe.data),de(!0),z(Fe.terrain),ce(Fe.forecast),ze({...Fe,offset:ht,bearing:Sn(Fe.data)??180,season:R,day:N,weather:V})}}return()=>{p(Ie),Ie.length?Ie[0].warning&&!(Ie[0].lot&&Ie[0].verifyOnMap)?ae(Ie[0].warning):Ie[0].regional&&!y&&ae("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):ae("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function ee(Q){se(null),B("현장 이동 중",async ge=>{const xe=await yo(Q,ge,R==="now"&&N==="now"&&V==="clear",!0,!0);return()=>{U(Q),de(!0),C(ht),v(xe.data),z(xe.terrain),ce(xe.forecast),x(En),p([]),d(Q.label||Q.latitude.toFixed(6)+", "+Q.longitude.toFixed(6)),ze({...xe,offset:ht,bearing:_??Sn(xe.data)??180,season:R,day:N,weather:V})}})}function be(){B("주변 지도 읽는 중",async Q=>{const[ge,xe]=await Promise.allSettled([Vi(j,Q),Ni(j,{signal:Q})]);if(ge.status==="rejected")throw ge.reason;const Ee=ge.value,Ie=[];return Di(Ee)?(xe.status==="rejected"&&Ie.push("먼 지형은 불러오지 못했습니다."),()=>{v(Ee),z(xe.value||null),de(!0),C(ht),k!==ht&&ce(null),ae(Ie.join(" "))}):()=>ae(Ee.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const pe=j&&Si(j,k);function le(){J(),ce(null),B("예보 확인 중",async Q=>{const ge=await ma(pe,{signal:Q,accepted:!0});return()=>{ce(ge),W("now"),D("now")}})}Ce.useEffect(()=>{s||oe()},[s]);function Ae(){if(!j&&(h.trim()||g.province||m.length)){if(!m.length)return T();const ge=Ue.current?.querySelector(".ns-options");ge?.scrollIntoView({block:"nearest"}),ge?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!S&&!we&&!G)return B("선택한 현장 불러오는 중",async ge=>{const xe=await yo(j,ge,j.regional||R==="now"&&N==="now"&&V==="clear",!1,!0);return()=>{v(xe.data),de(!j.regional),z(xe.terrain),ce(xe.forecast),ze({...xe,osm:xe.osm||j.osm,offset:ht,bearing:Sn(xe.data,ht,_)??_??180,season:R,day:N,weather:V})}});if(we&&we.expiresAt<=Date.now())return ce(null),ae("예보가 만료되었습니다. 다시 조회해 주세요.");const Q={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:va(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:pe||{latitude:36.8,longitude:127},bearing:ue,season:R,day:N,weather:V,data:$?A:null,terrain:$?M:null,offset:k,forecast:we};G?.detail&&Q.data&&G.data===Q.data&&G.offset===Q.offset&&G.pin?.latitude===Q.pin.latitude&&G.pin?.longitude===Q.pin.longitude&&G.forecast===Q.forecast&&G.terrain===Q.terrain&&G.season===Q.season&&G.day===Q.day&&G.weather===Q.weather&&(Q.detail=G.detail),ze(Q)}function ze(Q){const ge=q();if(!ge)return ae("3D 화면을 준비 중입니다.");try{const xe=fn(Q);ge.site.apply(xe),Q.data&&(!G?.data||te&&(Q.data!==G.data||Q.offset!==G.offset||Q.bearing!==G.bearing))&&Se(ge,Q),Q.data||P(ge),ve(Q),ke(ge.site.summary()),l(ge.light()),Q.detail&&Me.current&&(Me.current=null,ie("")),c()}catch{J(),ae("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Ce.useEffect(()=>{if(!G?.detail||s)return;let Q=!1;const ge=dr(G.detail,()=>a.current?.review?.site,({forecast:xe,terrain:Ee,data:Ie=G.data,detail:We=null})=>{if(Q||!a.current?.review)return;const Fe={...G,detail:We,forecast:xe,terrain:Ee,data:Ie};try{a.current.review.site.apply(fn(Fe),!0),Ie!==G.data&&(v(Ie),ke(a.current.review.site.summary())),ce(xe),z(Ee),ve(Fe),We||ae(xe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const mt={...G,detail:We};a.current.review.site.apply(fn(mt)),ve(mt),ae(We?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{Q=!0,ge()}},[a,G,s]),Ce.useEffect(()=>{if(!G)return;const Q=new AbortController;let ge=!1;async function xe(){if(!(document.hidden||ge||Q.signal.aborted)){ge=!0;try{let Ie=G;if(G.forecast)try{const We=await ma(G.pin,{signal:Q.signal,accepted:!0});if(Q.signal.aborted)return;(We.time!==G.forecast.time||We.expiresAt!==G.forecast.expiresAt)&&(Ie={...G,forecast:We},ve(Ie),ce(Fe=>Fe===G.forecast?We:Fe))}catch{if(Q.signal.aborted)return;if(ce(null),G.data){const We={...G,forecast:null};a.current?.review?.site.apply(fn(We)),ve(We),ae("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else P(a.current?.review),ve(null),a.current?.review?.site.apply(null),ae("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Ie.day==="now"||Ie!==G)&&a.current?.review?.site.apply(fn(Ie),!0)}catch{P(a.current?.review),ve(null),ae("현장을 다시 적용해 주세요.")}finally{ge=!1}}}const Ee=setInterval(xe,6e4);return document.addEventListener("visibilitychange",xe),()=>{clearInterval(Ee),Q.abort(),document.removeEventListener("visibilitychange",xe)}},[a,G]);const Pe=(Q,ge,xe,Ee)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":Q,children:Object.entries(ge).map(([Ie,We])=>F.jsx("button",{type:"button","aria-pressed":String(xe)===Ie,onClick:()=>Ee(Ie),children:We},Ie))}),[je,me]=q()?.dimensions||[],Ve=Ce.useMemo(()=>G?.data?.full&&je&&me?ps(G.data,G.bearing,G.offset,je,me):null,[G,je,me]),qe=Re?.cutRoads||Ve?.road,ot=Re?.omitted||Ve?.building,rt=Re?.cutBridges||Ve?.bridge,lt=rt?qe?"도로·교량":"교량":"도로",st=Ce.useMemo(()=>ms(G?.data,G?.addressPin,G?.offset),[G]),Je=q()?.bounds(),Ke=!!(G&&j&&!u&&!G.regional&&!f&&!O);return Ce.useEffect(()=>(ga(Ke?()=>se([{...G.pin,label:"현재 현장",addressPin:G.addressPin,osm:G.osm,officialAddress:G.officialAddress}]):null),()=>ga(null)),[Ke,G]),F.jsxs(F.Fragment,{children:[E&&G&&!f&&F.jsx(zi,{api:a,bearing:G.bearing,points:E,initialIndex:0,onPick:ee,onClose:()=>se(null)}),G?.data?.places?.length>0&&!u&&Je&&q().element.parentElement&&Fo.createPortal(F.jsx(Mr,{canvas:q().element,state:G,dimensions:q().dimensions,onWake:()=>q()?.site?.wake?.()}),q().element.parentElement),G&&!f&&Je&&q().element.parentElement&&Fo.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":G.bearing,"data-buildings":G.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Je.width-24)+"px"},children:[G.data&&!u&&F.jsx(yr,{canvas:q().element,action:te?"내 건물 확대":"주변 조감도",onPress:()=>te?P(q()):Se(q())}),F.jsxs(br,{canvas:q().element,shown:G,overlap:!!(qe||rt||ot),children:[G.data?.missing||G.data?.truncated||!G.data&&G.emptyMap?F.jsx("span",{className:"ns-risk",children:G.emptyMap?"지도 자료 없음":G.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,qe||rt||ot?F.jsx("span",{className:"ns-risk",children:qe||rt?lt+" 겹침 가능 · "+(ot?"건물 겹침 가능":rt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):st?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),q().element.parentElement),s&&F.jsxs("div",{className:"ns-editor",ref:Ue,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),G?.data&&!u&&F.jsx("button",{type:"button",onClick:()=>{te?P(q()):Se(q()),c()},children:te?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:K,children:"내 위치"})]}),F.jsx(Ci,{region:g,onChange:Q=>{fe(),x(Q),d("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:Ai(g),onKeyDown:Q=>{Q.key==="Enter"&&!Q.nativeEvent.isComposing&&(h.trim()||y)&&!O&&(Q.preventDefault(),T())},onChange:Q=>re(Q.target.value)}),F.jsx(ni,{label:"주소",disabled:!!O,onText:re},JSON.stringify([g.province,g.city,g.town,O,h])),!b&&F.jsx("button",{type:"button",disabled:!h.trim()&&!y||!!O,onClick:()=>T(),children:y?"지도":ne?"검색":"위치 설정"})]}),m.length>0&&F.jsx(ji,{api:a,bearing:_,openMap:y&&m[0]?.regional,points:m,onPick:I,onDirect:ee,editor:!0,onAlternate:Q=>{const ge=g.town&&(!/[읍면]$/.test(g.town)||g.village)?Q.number:Q.address;d(ge),T(ge)}}),(g.province||m[0]?.regional||j?.regional)&&F.jsx(gs,{}),m[0]?.source==="OpenStreetMap"&&to(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:bo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:Q=>{const ge=Q.target.files[0];ge&&(fe(),r(null),B("주소록 확인 중",async()=>{if(ge.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const xe=JSON.parse(await ge.text());if(!Array.isArray(xe)||!xe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(xe),ae("주소록 "+xe.length+"건을 열었습니다.")}}))}})]}),j&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!j.regional&&F.jsx("button",{type:"button",disabled:!!O,onClick:be,children:"주변 지도 보기"}),bo.weather&&F.jsx("button",{type:"button",disabled:!!O,onClick:le,children:"현재 예보 조회"})]})]}),O&&F.jsx("div",{role:"status",children:O}),Be&&F.jsx("div",{role:"status",className:"ns-notice",children:Be}),S&&F.jsxs(F.Fragment,{children:[je&&me?F.jsx(kr,{addressPin:va(j),data:A,offset:k,setOffset:Q=>{oe(),ce(null),C(Q)},bearing:ue,dimensions:[je,me]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&F.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:$,onChange:Q=>de(Q.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",he!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[he!=null&&F.jsx("button",{type:"button","aria-pressed":_==null,onClick:()=>X(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((Q,ge)=>F.jsx("button",{type:"button","aria-pressed":(he==null?ue:_)===ge*90,onClick:()=>X(ge*90),children:Q},Q))]}),ye&&F.jsx("small",{className:"ns-street",children:ye}),S&&he==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:Q=>X(+Q.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),Pe("계절",{now:"현재",...xr},R,Q=>{D(Q),ce(null)}),Pe("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},N,W),F.jsx("b",{children:"날씨"}),Pe("날씨",eo,we?"":V,Q=>{L(Q),ce(null)}),we&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[eo[we.weather]," · ",we.temperature," °C · 풍속 ",we.wind," m/s"]}),F.jsxs("small",{children:[we.time.replace("T"," ")," 한국 시각부터 ",we.periodHours,"시간 예보 · 강수량 ",we.precipitation,"mm"]}),to(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",$&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Re&&G?.data===A&&$&&G.bearing===ue&&G.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Re.buildings,"개",Re.illustrated?" · 대장 면적 기반 배치 추정 "+Re.illustrated+"개":""," · 겹친 윤곽 ",Re.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Re.cutRoads,"곳",Re.cutBridges?" · 교량 "+Re.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{fe(),x(En),r(null),d(""),W("now"),D("now"),L("clear"),l(q()?.light()),c()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!O,onClick:Ae,children:"3D에 적용"})]})]})]})}function Sr(e,t,i,n){if(!(n>0))return[];const r=e.filter(f=>f.jimok==="과"&&f.points?.length>=3).map(f=>({a:f,d:Ge(f,t,!0)})).filter(f=>f.d<i*i).sort((f,c)=>f.d-c.d),a=[];let s=3200;for(const{a:f}of r){const[c,o]=hs(f.points),l=Math.hypot(c,o),u=c/l,h=o/l,d=([v,k])=>v*u+k*h,m=([v,k])=>k*u-v*h,p=v=>{const k=f.points.map(v),C=Math.min(...k),j=Math.max(...k);return[(C+j)/2,(j-C)/2]},[g,x]=p(d),[y,b]=p(m),w=Math.max(1.3-x,d(t)-g-i),M=Math.min(x-1.3,d(t)-g+i),z=Math.max(1.3-b,m(t)-y-i),S=Math.min(b-1.3,m(t)-y+i);for(let v=Math.ceil(w/5);v<=M/5&&s>0;v++)for(let k=Math.ceil(z/4);k<=S/4&&s>0;k++,s--){const C=[u*(g+v*5)-h*(y+k*4),h*(g+v*5)+u*(y+k*4)],j=Math.hypot(C[0]-t[0],C[1]-t[1]);if(j>i)continue;const U=Lo(f.points,C,!0);!U.inside||U.min<1.69||f.holes?.some(A=>{const R=Lo(A,C,!0);return R.inside||R.min<1.69})||a.push({p:C,d:j})}if(!s)break}return a.sort((f,c)=>f.d-c.d).slice(0,n*5).map(f=>f.p)}const bs=14,Vt=34,no=135,pn=1.24,ys=e=>e/2+(e<=6?2.1:4.6);function Vo(e,t,i,n,r=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Vt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=Vt-2;s++){const f=s/Vt,c=i(e.en.map((o,l)=>o+(t.en[l]-o)*f),1.14);if(!c||e.top+(t.top-e.top)*f-2.48*f*(1-f)-c.y<5)return}const a=new Ze(0,1,0);for(let s=0;s<e.studs.length;s++){const f=e.studs[s],c=t.studs[s];let o=new Ze(f[0],e.top,f[2]);for(let l=1;l<=r;l++){const u=l/r,h=new Ze(f[0]+(c[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(c[2]-f[2])*u),d=h.clone().sub(o),m=d.length(),p=new ii().setFromUnitVectors(a,d.normalize()),g=h.clone().lerp(o,.5);n.push([g.x,g.y,g.z,.032,m,.032,0,2698545,!1,p]),o=h}}return!0}const zn=(e,t)=>e[0]-t[0]||e[1]-t[1],Ft=e=>e[0]+","+e[1],zr=(e,t,i)=>{const n=t[0]-e[0],r=t[1]-e[1],a=i[0]-t[0],s=i[1]-t[1];return n*a+r*s>0&&Math.abs(n*s-r*a)<1e-7},Cr=Math.tan(Math.PI/8);function No(e,t,i){const n=t[0]-e[0],r=t[1]-e[1],a=i[0]-t[0],s=i[1]-t[1],f=n*a+r*s;return f>0&&Math.abs(n*s-r*a)<=f*Cr}const Ar=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(i=>!!e[i]==!!t[i]);function To(e){return ws(e)}const jr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Ur(e,t){return!jr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(i=>e[i]===t[i])}function Pr(e){if(e.roads.length<2)return e;const t=new Map;if(ws(e.roads,t,e.full?.roads),!t.size)return e;function i(r){const a=new Set,s=[];for(const f of r){const c=t.get(f);c?a.has(c)||(a.add(c),s.push(c)):s.push(f)}return s}const n={...e,roads:i(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:i(e.full.roads)}),n}function ws(e,t,i){const n=[],r=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of c.points){const h=o.at(-1);(!h||zn(h,u))&&o.push(u)}if(o.length<2)continue;const l={...c,points:o,sourceRoad:c};n.push(l);for(const u of[0,o.length-1]){const h=Ft(o[u]);r.has(h)||r.set(h,[]),r.get(h).push({row:l,i:u})}}for(const{points:c}of n)for(let o=1;o<c.length-1;o++)r.delete(Ft(c[o]));if(i&&i.length>e.length){const c=new Set(e);for(const o of i)if(!c.has(o))for(const l of o.points)r.get(Ft(l))?.some(u=>u.row.bridge)&&r.delete(Ft(l))}const a=new Map;for(const c of r.values()){if(c.length!==2)continue;const[o,l]=c;if(o.row===l.row||!Ar(o.row,l.row)||t&&!Ur(o.row,l.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];No(u(o),o.row.points[o.i],u(l))&&a.set(Ft(o.row.points[o.i]),c)}const s=new Set,f=[];for(const c of n){if(s.has(c))continue;const o=a.has(Ft(c.points[0]));if(o&&a.has(Ft(c.points.at(-1)))||t&&!o&&!a.has(Ft(c.points.at(-1))))continue;const l=[];let u=c,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),l.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const x of p){const y=d.at(-1),b=d.at(-2);y&&!zn(y,x)||(b&&zr(b,y,x)&&Math.hypot(x[0]-b[0],x[1]-b[1])<2e3&&d.pop(),d.push(x))}const g=a.get(Ft(p.at(-1)))?.find(x=>x.row!==u);u=g?.row,h=!!g?.i}zn(d[0],d.at(-1))>0&&d.reverse();const m={...c.sourceRoad,points:d};if(t){if(l.length>1)for(const p of l)t.set(p,m)}else f.push(m)}if(!t){for(const c of n)s.has(c)||f.push(c.sourceRoad);return f.sort((c,o)=>zn(c.points[0],o.points[0])||zn(c.points.at(-1),o.points.at(-1))||c.width-o.width)}}function Br(e){if(!e.some(r=>r[8]))return new _o;const t=new _o(1,1,1,4,1,4),i=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let r=0;r<i.count;r++){const a=i.getX(r),s=i.getZ(r),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const c=Math.hypot(a,s);i.setX(r,f*a/c),i.setZ(r,f*s/c),n.getY(r)||n.setXYZ(r,a/c,0,s/c)}return t.morphAttributes.position=[i],t.morphAttributes.normal=[n],t}function Ms(e,t,{e:i,s:n}){const r=i.dx*t.dz-i.dz*t.dx,a=Math.min(t.half,i.r*.88)*Math.abs(r),s=e.get(i.line)||[];for(const f of[-1,1]){const c=n+f*i.r/r,o=Math.min(1.5,.38*i.r);c<-o||c>t.length+o||s.push({c:t,side:f,at:c,half:a})}s.length&&e.set(i.line,s)}function Dr(e,t,i,n){if(!t?.length)return[];const{a:r,b:a,normalA:s,normalB:f,side:c,width:o}=e,l=[(r[1]-a[1])/n,(a[0]-r[0])/n],u=(b,w=l)=>b.map((M,z)=>M-c*(o/2+.15)*w[z]),h=u(r,s),d=u(a,f),[m,p]=i(h),[g,x]=i(d),y=[];for(const b of t){if(b.side!==c)continue;const{c:w,at:M,half:z}=b,S=(g-m)*w.dz-(x-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(g-m,x-p)||Math.abs(S)<.01)continue;const v=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(g-m)*v)*w.dx+(p-w.z+(x-p)*v)*w.dz;if(Math.abs(k-M)>1.6)continue;const C=v*n,j=z*n/Math.abs(S);if(C+j+1.2<0||C-j-1.2>n)continue;const U=h.map((D,N)=>D+(d[N]-D)*v),A=(d[0]-h[0])/n,R=(d[1]-h[1])/n;y.push({lo:C-j,hi:C+j,point:U,tx:A,tz:R})}return y}function Rr(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:n,hi:r,point:a,tx:s,tz:f})=>{if(t<=n-1.2||t>=r+1.2)return!1;const c=Math.hypot(s,f);for(let o=1;o<e.points.length;o++){const[l,u]=e.points[o-1],h=e.points[o][0]-l,d=e.points[o][1]-u,m=h*f-d*s;if(!m||Math.abs(m)<.5*c*Math.hypot(h,d))continue;const p=((a[0]-l)*f-(a[1]-u)*s)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const g=((a[0]-l)*d-(a[1]-u)*h)/m;if(Math.abs(g)<=(r-n)/2)return!0}return!1})}function Ir(e,t){const i=[];for(const{lo:r,hi:a}of e)for(const s of[r-1.2,r,a,a+1.2])s>.001&&s<t-.001&&i.push(s);function n(r){let a=0;for(const{lo:s,hi:f}of e)a=Math.max(a,1-Math.max(s-r,r-f,0)/1.2);return a}return{rows:i,depth:n}}const De=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Fr=new Set(["school","university","kindergarten","college"]),_r=new Set(["civic","government","public","hospital","train_station"]),Er=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),ks=new Set(["greenhouse","glasshouse"]),Ss=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),zs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Cs=new Set(["retail","supermarket","commercial","office","hotel"]),Wo=new Set(["factory","industrial","manufacture"]),Oo=new Set(["warehouse","hangar","shed"]);function As(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let i=0,n=e.length-1;i<e.length;n=i++)t=Math.max(t,Math.hypot(e[i][0]-e[n][0],e[i][1]-e[n][1]));return{area:Math.abs(Kt(e))/2,span:t}}function js(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const i=e.industrialZones||[];let n=0,r=0,a=0,s=0,f=e.shops?.length||0,c=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:m,span:p}=As(h?.points),g=Number(h?.height)||0,x=Number(h?.floors||h?.levels||h?.housingFloors)||0,y=i.length>0&&Array.isArray(h?.points)&&h.points.length>0&&i.some(b=>Ge(b,h.points[0],!0)===0);(g>=16||x>=5)&&c++,h?.industrial===!0||Wo.has(d)||Oo.has(d)||!h?.residential&&(y||!d&&x<=3&&(!g||g<=15)&&(p>=20&&m>=240||(x===1||!x&&g>0&&g<=9.5)&&p>=18&&m>=200))&&h?.industrial!==!1?(n++,r+=m,o+=m):ks.has(d)||Ss.has(d)?(a++,o+=m):zs.has(d)||h?.residential&&x>0&&x<=3?(s++,o+=m):Cs.has(d)?(f++,o+=m):(h?.residential||d==="apartments")&&(o+=m)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return i.length>0&&n>=1||n>=3&&(n>=(s+f)*.35||r>=o*.4)||n>=2&&r>=1400&&f<=3&&c<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&s>=1)&&c<=2&&f<4?"rural":t.length>=3||f>0||c>0?"urban":null}function Us(e,t,i){const n=e.points;if(!i?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const r=n.reduce(([s,f],[c,o])=>[s+c/n.length,f+o/n.length],[0,0]);if(!i.some(s=>Ge(s,r,!0)===0&&n.every(([f,c])=>Ge(s,[.8*f+.2*r[0],.8*c+.2*r[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:f}=As(n),c=f/s;if(s>=22&&c>=4&&c<=10&&s>=3.5*c&&n.every(([o,l],u)=>{const[h,d]=n[(u+1)%4],[m,p]=n[(u+3)%4];return Math.abs((h-o)*(m-o)+(d-l)*(p-l))<.06*f}))return De.greenhouse}return De.barn}function Lr(e,t,{kind:i,levels:n,hall:r,district:a,area:s=0,span:f=0,inIndustrialZone:c=!1,crops:o}={}){const l=De,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return l.apartment;if(ks.has(u))return l.greenhouse;if(Ss.has(u))return l.barn;if(Er.has(u))return l.religious;if(Fr.has(u))return l.school;if(_r.has(u))return l.civic;if(e.industrial===!0)return Oo.has(u)?l.warehouse:Wo.has(u)?l.factory:r>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(zs.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Cs.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return l.other;if(e.residential)return n>=5||t>=16?l.apartment:l.house;if(!c&&n===1){const h=Us(e,t,o);if(h)return h}if(e.industrial!==!1){if(Oo.has(u))return l.warehouse;if(Wo.has(u))return l.factory;if(r>0&&n===1)return r>=32?l.warehouse:l.factory}return e.size?l.other:(c||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||s>=420)&&n===1?l.warehouse:l.factory:a==="rural"?n===1&&f>=17&&s>=150&&e.industrial!==!1?l.warehouse:n<=2&&t<=9?l.house:n<=4?l.shop:l.other:a==="urban"?n<=8&&t<=30?l.shop:l.other:t>=6&&t<=20&&n>=2&&n<=5&&i!==5?l.shop:l.other}const Ps=new Set(["primary","secondary","tertiary"]),Bs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Vr=new Set(["asphalt","paved"]),Nr=new Set(["driveway","parking_aisle","alley"]),Tr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),oo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Un=e=>e!=null&&!["no","false","0"].includes(String(e));function Wr(e){return e.frontage===!1?!1:(Ps.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Un(e.bridge)&&!Un(e.tunnel)&&!e.tracktype&&!Un(e.ramp)&&!Un(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Bs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Go(e,t){const i=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(i)&&i>=.8&&i<=10?i:null}function wo(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?Go(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Go(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Or(e){const t=[],i=new Set;for(const n of e.slice(0,650)){if(!n||i.has(n))continue;i.add(n);const r=n.points;if(!Array.isArray(r)||r.length<3||r.length>128||!r.every(oo))continue;let a=0,s=0;for(const[o,l]of r)a+=o,s+=l;const f=Number(n.floors??n.levels??n.housingFloors)||0,c=Tr.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/r.length,s/r.length,c])}return t}function Gr(e){const t=[];if(!Array.isArray(e))return t;for(const i of e.slice(0,300))oo(i?.point)&&t.push(i.point);return t}function Hr({a:e,dx:t,dy:i,length:n},r,a){let s=0,f=0;for(const[c,o,l]of r){const u=c-e[0],h=o-e[1],d=u*t+h*i;if(d>=-30&&d<=n+30&&Math.abs(t*h-i*u)<=60){if(++s>=3)return!0;l&&f++}}return!!(s>=2&&(f>=1||a.some(([c,o])=>{const l=c-e[0],u=o-e[1],h=l*t+u*i;return h>=-25&&h<=n+25&&Math.abs(t*u-i*l)<=48})))}function qr({line:e,a:t,dx:i,dy:n,length:r},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Nr.has(e.service)||e.surface&&!Vr.has(e.surface)||a.length<6)return!1;let f=0,c=0,o=0;for(const[l,u,h]of a){const d=l-t[0],m=u-t[1],p=d*i+m*n,g=Math.abs(i*m-n*d);p>=-25&&p<=r+25&&g<=55&&(f++,h&&o++,p>=-18&&p<=r+18&&g<=36&&c++)}return!!(a.length>=10&&f>=6&&c>=3||f>=4&&c>=2&&(o>=2||s.some(([l,u])=>{const h=l-t[0],d=u-t[1],m=h*i+d*n;return m>=-25&&m<=r+25&&Math.abs(i*d-n*h)<=45})))}function Xr(e,t){const{line:i,a:n,dx:r,dy:a,length:s}=e;let f=0,c;for(const o of t){if(o.line===i||!(o.oneway||e.oneway)||Math.abs(o.dx*r+o.dy*a)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],h=l*r+u*a,d=h+o.length*(o.dx*r+o.dy*a),m=Math.max(0,Math.min(h,d)),p=Math.min(s,Math.max(h,d));if(p<=m)continue;const g=p-m<Math.min(4,.6*s,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((m+p)*.5-h)/(d-h),y=r*u-a*l+x*o.length*(r*o.dy-a*o.dx),b=(i.width+o.line.width)*.5;if(Math.abs(y)<b*.55||Math.abs(y)>b+10)continue;const w=y>0?1:2;if(g){const M=c;if(c={q:o,side:w,span:p-m},!M||M.side!==w||M.q.line!==o.line||M.q.index+1!==o.index||M.q.dx*o.dx+M.q.dy*o.dy<1-1e-8||Math.abs(o.dx*r+o.dy*a)<1-1e-8||M.span+p-m<s-1e-8)continue}f|=w}return f}function Yr(e,t,i){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=i*r;(n<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(r):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Kr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],i=Or(t),n=Gr(e.shops),r=js(e)==="urban",a=[],s=[];let f=2048;const c=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!Wr(u)||!Array.isArray(u.points))continue;const h=wo(u,1),d=wo(u,-1),m=h!==null||d!==null;(h||d?c:o).push({line:u,explicit:m})}for(const{line:u,explicit:h}of c.concat(o).slice(0,130)){const d=Un(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!oo(p)||!oo(g))continue;const x=g[0]-p[0],y=g[1]-p[1],b=Math.hypot(x,y);b>=.05&&a.push({line:u,explicit:h,oneway:d,index:m,a:p,b:g,dx:x/b,dy:y/b,length:b})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:h,a:d,b:m,dx:p,dy:g,explicit:x}=u,y=h.lanes>=4&&h.width>=10&&(Bs.has(h.surface)||!h.surface&&r),b=Ps.has(h.roadClass)&&h.width>=5&&(y||Hr(u,i,n)),w=r&&qr(u,i,n);if(!x&&!b&&!w)continue;const M=Xr(u,a),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||wo(h,S)===!1)continue;const v=Go(h,S)??z,k=S*(h.width*.5+v*.5+.15),C=([A,R])=>[A-g*k,R+p*k],j={a:C(d),b:C(m),width:v,owner:h,side:S},U=l.get(S);if(U?.line===h&&Yr(U,{...u,edge:j},k),l.set(S,{...u,edge:j}),s.push(j),s.length===384)return s}}return s}const Sa=e=>Number.isFinite(e)&&Math.abs(e)<=zt+.01,$r=e=>Array.isArray(e)&&e.length===2&&Sa(e[0])&&Sa(e[1]),ra=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every($r),Mo=e=>ra(e,3)&&Math.abs(Kt(e))>2,ko=(e,t)=>Array.isArray(e)?e.slice(0,t):[],ao=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Ho=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function Zr({latitude:e,longitude:t}={}){const i=[[0,-zt],[0,zt],[1,-zt],[1,zt]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,r=2**14,a=2*Math.PI*6378137*Math.cos(n)/r,s=(t+180)*r/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*r/2;i.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,r)=>i.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(r[a]-s)<.05)}function Zn(e,t,i,n){const r=ao(t,i);if(r<2)return!1;const a=(i[0]-t[0])/r,s=(i[1]-t[1])/r,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,c=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=f(e.a),l=f(e.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=r+1.5&&Math.abs(o-l)>=.96*ao(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=n}function Jr(e,t,i,n){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const f=Ho(s.a,s.b,.5);for(const c of i){const o=c.points;if(a-=o.length,a<0)return;if(c.holes?.length||!o.some((h,d)=>{const m=o[(d+1)%o.length];return!n(h,m)&&Zn(s,h,m,8)}))continue;const l=Ge(c,f,!0);if(l<.25||l>64)continue;r.every(h=>!ra(h?.points,2)||(a-=h.points.length,a<0)?!1:Ge(h,f,!1)>(Math.sqrt(l)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function Qr(e){const t=[],i=Zr(e?.origin||{}),n=new Set;let r=1600;function a(o,l,u,h=!1,d,m=!1,p=!1){const g=ao(o,l);if(g<.5||g>r||t.length>=160||i(o,l))return;const x=[o,l].map(y=>y.map(b=>Math.round(b*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),r-=g,t.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of ko(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!ra(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],h=o.points[l];if(i(u,h)||t.some(d=>Zn(d,u,h,1.6)||Zn({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=ko(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Mo(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Kt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return Jr(e,t,s,i),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let c=5e5;for(const o of ko(e.estates,20)){if(!Mo(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Mo))continue;const h=u.reduce((m,p)=>m+p.length,l.length),d=m=>(c-=h,c>=0&&Ge(o,m,!0)===0);if(!s.some(m=>m.points.every(d))){if(c<0)break;continue}for(let m=0;m<l.length;m++){const p=l[m],g=l[(m+1)%l.length],x=ao(p,g);if(i(p,g))continue;for(const v of f)!v.residential&&Zn(v,p,g,1.5)&&(v.residential=!0);if(x<6||t.length>=160||r<.5)continue;const y=(g[0]-p[0])/x,b=(g[1]-p[1])/x,w=v=>(v[0]-p[0])*y+(v[1]-p[1])*b,M=v=>Math.abs((v[0]-p[0])*b-(v[1]-p[1])*y)<1.5;if(t.some(v=>M(v.a)&&M(v.b)&&Math.min(w(v.a),w(v.b))<x&&Math.max(w(v.a),w(v.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let v=0;v<z&&(a(Ho(p,g,v/z+S),Ho(p,g,(v+1)/z-S),"hedge",!0),!(t.length>=160||r<.5));v++);}}return t}const el=new Set(["primary","secondary","tertiary","trunk","minor","service"]),za=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Ca=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function tl(e,t,i,n,r,a){const s=a*a;for(const f of e){const c=f.b[0]-f.a[0],o=f.b[1]-f.a[1],l=Math.hypot(c,o);if(l<.4||Math.abs((c*n+o*r)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*c+(i-f.a[1])*o)/(l*l))),h=f.a[0]+c*u-t,d=f.a[1]+o*u-i;if(h*h+d*d<=s)return!0}return!1}function nl(e,t,i,n,r){for(const a of e){if(a.owner!==t||a.side!==i)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],c=s*s+f*f;if(c<.01)continue;const o=((n-a.a[0])*s+(r-a.a[1])*f)/c;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function ol(e,t,i=[],n=[]){const r=t?.elevation;if(typeof r!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!el.has(f.roadClass)||za.has(f.highway)||za.has(f.subclass))continue;const c=Number(f.width);if(!Number.isFinite(c)||c<3.5||c>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=c*.5;for(let l=1;l<f.points.length&&a.length<96&&s>=4;l++){const u=f.points[l-1],h=f.points[l];if(!Ca(u)||!Ca(h))continue;const d=h[0]-u[0],m=h[1]-u[1],p=Math.hypot(d,m);if(p<3.5)continue;const g=d/p,x=m/p,y=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const w=-x*b,M=g*b,z=[];for(let S=0;S<y;S++){const v=S/y,k=(S+1)/y,C=(v+k)*.5,j=u[0]+d*C,U=u[1]+m*C;if(Math.max(Math.abs(j),Math.abs(U))>zt-4)continue;const A=nl(i,f,b,j,U),R=r(j+w*o,U+M*o),D=r(j+w*(o+A+4.5),U+M*(o+A+4.5)),N=r(j+w*(o+A+9),U+M*(o+A+9));if(![R,D,N].every(Number.isFinite))continue;const W=N-R,V=D-R;let L=null,_=0,X=0;if(W>=2&&V>=.65?(L="retaining",_=o+(A>0?A+.42:.52),X=Math.min(4.2,Math.max(2,Math.round(W*10)/10))):W<=-2&&V<=-.65&&A===0&&(L="guardrail",_=o+.36,X=.83),!L)continue;const $=j+w*_,de=U+M*_;if(tl(n,$,de,g,x,2.4))continue;const he=z[z.length-1];he&&he.kind===L&&Math.abs(he.offsetDist-_)<.35&&Math.abs(he.t1-v)<1e-6?(he.t1=k,he.height=Math.max(he.height,X)):z.push({t0:v,t1:k,kind:L,offsetDist:_,height:X})}for(const S of z){if(a.length>=96||s<4)break;const v=(S.t1-S.t0)*p;if(v<4)continue;const k=Math.min(v,s),C=S.t0+k/p,j=[u[0]+d*S.t0+w*S.offsetDist,u[1]+m*S.t0+M*S.offsetDist],U=[u[0]+d*C+w*S.offsetDist,u[1]+m*C+M*S.offsetDist];s-=k,a.push({a:j,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function Ds(e,t,i,n,r=[0,0],a,s=null){const f=Kr(e),c=Qr(e),o=[],l=s?ol(e,s,f,c):[];if(!f.length&&!c.length&&!l.length)return o;const u=(v,k)=>v&&v[0]*v[0]+v[1]*v[1]>4/3?Math.hypot(...v)*(k/2+.15):0,h=f.reduce((v,k)=>Math.max(v,k.width*.5+.75,u(k.normalA,k.width),u(k.normalB,k.width)),2),d=new Map,m=v=>Math.floor(v/14),p=e.full||e;let g=42e3,x=12e5;function y(v,k,C=!1,j=!1,U=!1,A=!1){const R=v.points;if(!R?.length)return;let D=1/0,N=1/0,W=-1/0,V=-1/0;for(const[X,$]of R)D=Math.min(D,X),W=Math.max(W,X),N=Math.min(N,$),V=Math.max(V,$);const L=k+h,_={row:v,r:k,closed:C,gate:j,building:U,road:A,cost:R.length+(v.holes||[]).reduce((X,$)=>X+$.length,0)};for(let X=m(D-L);X<=m(W+L);X++)for(let $=m(N-L);$<=m(V+L);$++){if(--g<0)return;const de=X*100+$;d.has(de)||d.set(de,[]),d.get(de).push(_)}}for(const v of p.roads||[])v.bridge||y(v,Math.min(20,v.width/2||2.5)+.33,!1,!1,!1,!0);for(const v of p.buildings||[])y(v,.32,!0,!1,!0);for(const v of e.extra||[])y(v,.32,!0,!1,!0);for(const v of p.land||[])["water","beach"].includes(v.kind)&&y(v,.3,!0);for(const v of e.gates||[])y({points:[v]},2.5,!1,!0);const b=new Set;for(const v of e.roads||[])!v.bridge&&Ge(v,r,!1)<(v.width/2)**2&&b.add(v);const w=(v,k,C,j,U,A=!1,R="walk",D=k)=>{const[N,W]=t(v);if(Math.max(Math.abs(v[0]),Math.abs(v[1]))+k>zt||sa(e,v)||!b.has(C)&&Math.abs(N)<i/2+k+1&&Math.abs(W)<n/2+k+1)return!1;const V=R==="guardrail"||R==="retaining";for(const{row:L,r:_,closed:X,gate:$,building:de,road:he,cost:ue}of d.get(m(v[0])*100+m(v[1]))||[]){if(L===C||$&&R==="walk"||A&&de)continue;if((x-=ue)<0)return!1;const ye=$?(L.points[0][0]-v[0])**2+(L.points[0][1]-v[1])**2:Ge(L,v,X),we=V&&he?Math.max(.5,_-.33+D+.08):_+k;if(ye<we*we&&!(U.length&&Rr(L,j,U)))return!1}return!0},M=(v,k,C,j,U,A,R,D)=>{if(w(v,k,A,R,D))return C;if(!w(v,k,A,R,D,!0))return 0;const N=v[0]-j*(C*.5+.15),W=v[1]-U*(C*.5+.15),V=(d.get(m(v[0])*100+m(v[1]))||[]).filter(_=>_.building);for(const _ of V)if((x-=_.cost)<0||Ge(_.row,[N,W],!0)<.22*.22)return 0;const L=[C,1.5,1.15,.85].filter((_,X,$)=>_<=C&&(X===0||$[X-1]-_>.05));e:for(const _ of L){const X=(_+.15)*.5,$=N+j*X,de=W+U*X;for(const he of V){if((x-=he.cost)<0)return 0;if(Ge(he.row,[$,de],!0)<(X+.12)**2)continue e}return _}return 0};let z=9e3;function S(v){const{a:k,b:C,owner:j,kind:U="walk",residential:A,side:R,normalA:D,normalB:N}=v,W=v.width??(U==="hedge"?.76:A?.5:.24),V=C[0]-k[0],L=C[1]-k[1],_=Math.hypot(V,L);if(!(_>.05))return;const X=Math.ceil(_/1.25),$=E=>[k[0]+V*E/X,k[1]+L*E/X],de=U==="walk"?-L/_*(R||1):0,he=U==="walk"?V/_*(R||1):0,ue=U==="walk"&&j?Dr(v,a?.get(j),t,_):[],ye=Math.hypot(W/2,_/(2*X)),we=u(D,W),ce=u(N,W),Be=we&&!w(k,we,j,0,ue,!1,U,W/2),ae=ce&&!w(C,ce,j,_,ue,!1,U,W/2);let O=-1,ie=W;for(let E=0;E<=X;E++){if(--z<0||x<0||g<0||o.length>=420)return;const G=E<X&&!(E===0&&Be)&&!(E===X-1&&ae)?U==="walk"?M($(E+.5),ye,W,de,he,j,(E+.5)*_/X,ue):w($(E+.5),ye,j,(E+.5)*_/X,ue,!1,U,W/2)?W:0:0;if(G>0)O<0?(O=E,ie=G):G<ie&&(ie=G);else if(O>=0){if((E-O)*_/X>=Math.min(_,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const ve={a:$(O),b:$(E),kind:U,width:W,...v.height!=null?{height:v.height}:{},...v.agri?{agri:!0}:{},...v.stone?{stone:!0}:{},residential:A,side:R,dropA:O>0,dropB:E<X,...U==="walk"&&ie<W-1e-6?{backLimit:ie-W*.5}:{},normalA:O===0?D:null,normalB:E===X?N:null},Re=O*_/X;if(ue.length&&(ve.bands=ue.filter(ke=>ke.hi+1.2>Re&&ke.lo-1.2<E*_/X).map(ke=>({lo:ke.lo-Re,hi:ke.hi-Re}))),U==="walk"&&(ve.normalA||ve.normalB)){const ke=te=>te?(V*te[0]+L*te[1])/_:0,Me=R*(ke(ve.normalB)-ke(ve.normalA)),Ue=(E-O)*_/X,Y=ve.backLimit??W/2;Ue+Math.min((-W/2-.15)*Me,Y*Me)>.001?o.push(ve):Me<0&&ve.dropA!==ve.dropB&&!ve.bands?.length&&(ve.backLimit=Math.min(Y,(Ue-.02)/-Me),o.push(ve))}else o.push(ve)}O=-1,ie=W}}}for(const v of f)S(v);for(const{a:v,b:k,width:C}of o)y({points:[v,k]},C/2);for(const v of c)S(v);for(const v of l)S(v);return o}const So=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Aa(e,t){const i=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let c=1;c<a.points.length;c++){const[o,l]=a.points[c-1],[u,h]=a.points[c],d=Math.hypot(u-o,h-l);d<.01||(i.push({line:a,x:o,z:l,u,v:h,start:f,length:d,r:s,dx:(u-o)/d,dz:(h-l)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(l,h)-s,high:Math.max(l,h)+s}),f+=d)}}function r(a,s,f,c,o){const l=a.r>=So(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/c,d=Math.min(18,h);let m=u-d,p=u+d;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([m,p]),t.set(a.line,x)}if(!l)return;const g=n.get(a.line)||[];if(h>18){let x=Math.max(-s,-h),y=Math.min(a.length-s,h);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const w=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,M=a.r*c+.55,z=(-M-w)/b,S=(f.length+M-w)/b,v=(-.55-w)*b,k=(f.length+.55-w)*b,C=(f.r+.55)*c;x=Math.max(x,Math.min(z,S),Math.min(v,k)-C),y=Math.min(y,Math.max(z,S),Math.max(v,k)+C)}y>x&&(m=Math.min(m,a.start+s+x),p=Math.max(p,a.start+s+y))}g.push([m,p]),n.set(a.line,g)}i.sort((a,s)=>a.left-s.left);for(let a=0;a<i.length;a++){const s=i[a];for(let f=a+1;f<i.length&&i[f].left<=s.right;f++){const c=i[f];if(s.line===c.line||s.high<c.low||s.low>c.high||s.r<So(s.line)&&c.r<So(c.line)&&!t||s.line.bridge===!0!=(c.line.bridge===!0))continue;const o=s.dx*c.dz-s.dz*c.dx,l=Math.abs(o);if(l<.14)continue;const u=c.x-s.x,h=c.z-s.z,d=(u*c.dz-h*c.dx)/o,m=(u*s.dz-h*s.dx)/o,p=c.r+(s.line.roadClass&&c.line.roadClass?1.2:0),g=s.r+(s.line.roadClass&&c.line.roadClass?1.2:0);if(d<-p||d>s.length+p||m<-g||m>c.length+g)continue;const x=Math.abs(s.dx*c.dx+s.dz*c.dz);r(s,d,c,l,x),r(c,m,s,l,x)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const qo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),al=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function sl(e,t){if(!Array.isArray(e)||e.length<2)return e;const i=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||qo.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[c,o]=a.points[f-1],[l,u]=a.points[f],h=Math.hypot(l-c,u-o);h<.05||i.push({line:a,x:c,y:o,dx:(l-c)/h,dy:(u-o)/h,len:h,r:s})}}if(!i.length)return e;let n=!1;const r=e.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||qo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let c=null;for(const l of[0,s.length-1]){const u=s[l],h=s[l===0?1:l-1],d=u[0]-h[0],m=u[1]-h[1],p=Math.hypot(d,m);if(p<.05)continue;const g=d/p,x=m/p;let y=!1,b=null,w=1/0;for(const M of i){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,v=M.y+M.dy*z,k=Math.hypot(S-u[0],v-u[1]);if(k<=.05){y=!0;break}if(k>M.r+1.8)continue;const C=g*M.dy-x*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],A=M.y-u[1],R=(U*M.dy-A*M.dx)/C,D=(U*x-A*g)/C,N=M.r+Math.max(2.4,f*.8);if(R<=0||R>N||D<-.8||D>M.len+.8)continue;const W=Math.max(0,Math.min(M.len,D)),V=R+Math.abs(D-W);V<w&&(w=V,b=[M.x+M.dx*W,M.y+M.dy*W])}!y&&b&&(c??=s.map(M=>[M[0],M[1]]),c[l]=b)}if(!c)return a;n=!0;const o={...a,points:c};return t?.set(a,o),o});return n?r:e}function il(e,t){if(!Array.isArray(e)||e.length<2)return[];const i=[];for(const f of e){const c=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||qo.has(f.roadClass)||al.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(c>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let l=1;l<o.length;l++){const[u,h]=o[l-1],[d,m]=o[l],p=Math.hypot(d-u,m-h);p>=1.2&&i.push({line:f,x:u,z:h,u:d,v:m,len:p,r:c,dx:(d-u)/p,dz:(m-h)/p})}}if(i.length<2)return[];const n=new Map,r=72;let a=null;for(let f=0;f<i.length;f++){const c=i[f];for(let o=f+1;o<i.length;o++){const l=i[o];if(c.line===l.line)continue;const u=c.dx*l.dz-c.dz*l.dx;if(Math.abs(u)<.32)continue;const d=l.x-c.x,m=l.z-c.z,p=(d*l.dz-m*l.dx)/u,g=(d*c.dz-m*c.dx)/u;if(p<-l.r*.6||p>c.len+l.r*.6||g<-c.r*.6||g>l.len+c.r*.6)continue;const x=c.x+c.dx*Math.max(0,Math.min(c.len,p)),y=c.z+c.dz*Math.max(0,Math.min(c.len,p)),b=x*x+y*y;if(a&&b>a.distance)continue;const w=Math.round(x*2)+":"+Math.round(y*2);let M=n.get(w);const z=[];if(p>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:p}),c.len-p>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-p}),g>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:g}),l.len-g>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-g}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,v)=>S.ang-v.ang);for(let S=0;S<z.length;S++){const v=z[S],k=z[(S+1)%z.length];if(v.line===k.line)continue;let C=k.ang-v.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const j=Math.round(v.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(j))continue;const U=Math.sin(C),A=Math.cos(C),R=(k.r+v.r*A)/U,D=(v.r+k.r*A)/U,N=Math.min(4.6,Math.max(1.8,Math.min(v.r,k.r)*.9)),W=N/Math.tan(C/2);if(R+W>v.avail+1.2||D+W>k.avail+1.2)continue;if(!M&&(M={centre:w,distance:b,corners:new Map},n.set(w,M),n.size>r&&(n.delete(a.centre),a=null),n.size===r))for(const G of n.values())(!a||G.distance>a.distance)&&(a=G);const V=[-v.dz,v.dx],L=x+v.dx*R+V[0]*v.r,_=y+v.dz*R+V[1]*v.r,X=L+v.dx*W,$=_+v.dz*W,de=L+k.dx*W,he=_+k.dz*W,ue=X+V[0]*N,ye=$+V[1]*N,we=Math.atan2($-ye,X-ue);let ce=Math.atan2(he-ye,de-ue)-we;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const Be=4,ae=[];for(let G=0;G<=Be;G++){const ve=we+ce*G/Be;ae.push([ue+Math.cos(ve)*N,ye+Math.sin(ve)*N])}const O=L+(x-L)*.12,ie=_+(y-_)*.12,E=v.r<=k.r?v.line:k.line,se=[];for(let G=0;G<Be;G++)se.push([[O,.1192,ie],[ae[G][0],.1192,ae[G][1]],[ae[G+1][0],.1192,ae[G+1][1]]]);M.corners.set(j,{line:E,tris:se})}}}}const s=[];for(const f of[...n.values()].sort((c,o)=>c.distance-o.distance))if(s.length+f.corners.size<=r&&s.push(...f.corners.values()),s.length===r)break;return s}function Rs(e,t,i){if(!e)return[[0,1,1]];const n=[];let r=0;for(const[a,s]of e){if(a>=t+i)break;const f=Math.max(0,(a-t)/i),c=Math.min(1,(s-t)/i);c<=r||(f>r&&n.push([r,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=c:n.push([Math.max(r,f),c,0]),r=c)}return r<1&&n.push([r,1,1]),n}function Is(e,t){const i=[];for(let n=1;n<e.length-1;n++){const[r,a]=e[n],s=e[n-1],f=e[n+1],c=r-s[0],o=a-s[1],l=f[0]-r,u=f[1]-a,h=Math.hypot(c,o),d=Math.hypot(l,u);if(Math.min(h,d)<.01)continue;const m=1+(c*l+o*u)/(h*d);m<.5||t*Math.abs(c*u-o*l)/(h*d*m)>.45*Math.min(h,d)||(i[n]=[(o/h+u/d)/m,-(c/h+l/d)/m])}return i}const rl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Fs(e,t,i){const n=e.points;if(e.bridge||!rl.has(e.roadClass)||n.length<3||i.left<4)return e;const r=e.width,a=r/2;if(!(r>=3&&r<=40))return e;const s=[n[0]];let f=0;for(let c=1;c<n.length-1;c++){const o=n[c],[l,u]=o,h=l-n[c-1][0],d=u-n[c-1][1],m=n[c+1][0]-l,p=n[c+1][1]-u,g=Math.hypot(h,d),x=Math.hypot(m,p);f+=g;const y=Math.atan2(h*p-d*m,h*m+d*p),b=Math.abs(y);if(b<.045||b>1.96||Math.min(g,x)<.85){s.push(o);continue}const w=Math.tan(b/2),M=Math.min(Math.max(13,r*3.1),.43*Math.min(g,x)/w,Math.min(3.4,r*.29)/(1-Math.cos(b/2))),z=M*w,S=Math.max(3,Math.ceil(b/.063));if(M<a+3.2||S>i.left||t?.some(([A,R])=>A<f+z&&R>f-z)){s.push(o);continue}const v=h/g,k=d/g,C=Math.sign(y),j=l-v*z,U=u-k*z;s.push([j,U]);for(let A=1;A<S;A++){const R=b*A/S,D=M*Math.sin(R),N=C*M*(1-Math.cos(R));s.push([j+v*D-k*N,U+k*D+v*N])}s.push([l+z*m/x,u+z*p/x]),i.left-=S}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function Xo(e){const t=Pr(e),i=new Map,n=sl(t.roads,i),r=n===t.roads?t:{...t,roads:n},a=new Map,s=Aa(r.roads,a),f={left:640},c=r.roads.map((l,u)=>{const h=Fs(l,a.get(l),f);return h!==l&&i.set(t.roads[u],h),h});if(!i.size)return{visual:t,junctions:s};const o={...t,roads:c};return t.full&&(o.full={...t.full,roads:t.full.roads.map(l=>i.get(l)||l)}),{visual:o,junctions:Aa(c)}}const qt=1024,ut=qt/2;let ll,cl;function ja(e=!1){const t=new Uint8Array(qt*qt*4);let i=3417;const n=()=>(i=i*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let f=function(l,u,h,d,m,p){const g=Math.cos(m),x=Math.sin(m),y=Math.ceil(Math.abs(g*h)+Math.abs(x*d)),b=Math.ceil(Math.abs(x*h)+Math.abs(g*d)),w=1/(h*h),M=1/(d*d);for(let z=Math.max(4,Math.floor(u)-b);z<=Math.min(ut-5,u+b);z++){const S=z-u;for(let v=Math.max(4,Math.floor(l)-y);v<=Math.min(ut-5,l+y);v++){const k=v-l,C=g*k+x*S,j=g*S-x*k;if(C*C*w+j*j*M>1||e&&p&&!a&&Math.abs(j)>d*(1-C*C*w))continue;const U=(s+z*qt+v)*4;p&&z>(a?54:88)?(t[U]=Math.min(225,e?p*(j>0?1.18:.71):Math.max(t[U],p*(j>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},c=function(l,u,h,d,m,p){const g=Math.cos(h)*d,x=Math.sin(h)*d;if(f(l+g*.5,u+x*.5,d*.56,m,h,0),l+=g,u+=x,p>0){const y=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let b=-1;b<=1;b++){const w=h+y+b*(.48+n()*.6),M=b===0?.75+n()*.12:.55+n()*.24;c(l-b*b*g*.19,u-b*b*x*.19,w,d*M,m*.7,p-1)}}if(p<=2){const y=76+n()*66+.035*u;for(let b=0;b<(p?9:19);b++){const w=n()*6.283,M=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;f(l+Math.cos(w)*M,u+Math.sin(w)*M,z,z*(.34+.28*n()),w+n()*.8,y*(.58+n()*.58))}}},o=function(l,u,h,d,m,p){const g=Math.cos(h)*d,x=Math.sin(h)*d;f(l+g*.5,u+x*.5,d*.55,m,h,0);const y=l+g,b=u+x;if(p>0){const w=p>=3?3:2;for(let M=0;M<w;M++){const z=(M+.35)/w,S=l+g*z,v=u+x*z;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,v,C,d*(.54-.12*z)*(1+.18*n()),m*.66,p-1)}}o(y,b,h+(n()-.5)*.16,d*(.64+.1*n()),m*.72,p-1)}if(p<=2){const w=68+n()*58+.032*b,M=p?14:26;for(let z=0;z<M;z++){const S=h+(n()-.5)*2.35,v=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;f(y+Math.cos(S)*v,b+Math.sin(S)*v,k,k*(.14+.09*n()),S,w*(.54+n()*.54))}}};const a=r>=2,s=ut*((r&1)+(r>>1)*qt);if(e){let l=function(u,h,d,m,p){const g=Math.cos(d)*m,x=Math.sin(d)*m;if(f(u+g*.5,h+x*.5,m*.53,.9+p*1.1,d,0),p)for(let y=-1;y<=1;y++){const b=y===0?1:.54+.36*n(),w=y*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-d);l(u+g*b,h+x*b,d+w,m*(y===0?.78:.63+.15*n()),p-1)}else{const y=85+n()*100,b=a?32:11;for(let w=0;w<b;w++){const M=w/b,z=d+(w%2?1:-1)*(.45+.86*n()),S=a?13+17*n():10+11*n(),v=u+g*M+Math.cos(z)*S*.84,k=h+x*M+Math.sin(z)*S*.84;f(v,k,S,S*(a?.14:.38+.19*n()),z,y*(.65+.58*n()))}}};l(256,5,Math.PI*.5,125,4);for(const u of[-1,1])l(256,80,1.57+u*.85,108,3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{c(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])c(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!e){const l=new Float32Array(ut*ut);for(const u of[51,22,9,4]){const h=Math.ceil(ut/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<ut;p++){const g=p/u,x=g%1;for(let y=0;y<ut;y++){const b=y/u,w=b%1,M=Math.floor(b)+Math.floor(g)*h;l[p*ut+y]+=m*((1-x)*((1-w)*d[M]+w*d[M+1])+x*((1-w)*d[M+h]+w*d[M+h+1]))}}}for(let u=0;u<ut;u++)for(let h=0;h<ut;h++){const d=(s+u*qt+h)*4;if(!t[d+2])continue;const m=l[u*ut+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+m*1.75)),m<-51&&(t[d+2]=0)}}}return t}function _s(e=!1){const t=e?cl??=ja(!0):ll??=ja(),i=new bn(t,qt,qt);return i.generateMipmaps=!0,i.minFilter=an,i.magFilter=Tt,i.needsUpdate=!0,i}const fl=new _e(7231815),ul=new _e(7886916),hl=[4877107,5798203,4152878,5337399].map(e=>new _e(e)),dl=[3694395,4549955,3167542].map(e=>new _e(e)),zo=2*Math.PI,Yo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function pl(e,t,i,n,r,a,s,f=0,c=null){const{pos:o,rgb:l,norm:u,uv:h,index:d}=e;let m=1021+((r+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=c===!0||p()<(s?.46:.24)&&c!==!1,x=g?dl:hl,y=x[Math.floor(p()*x.length)],b=g?ul:fl,w=n*(g?3.35+.75*p():2.78+.82*p()),M=a+zo*p();e.shadows.push({x:t,z:i,r:n,h:w,evergreen:g});function z(C,j,U,A,R,D,N,W,V,L,_){return o.push(t+C,f+j,i+U),u.push(A,R,D),l.push(N.r*W,N.g*W,N.b*W),h.push(V,L,_),o.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const v=o.length/3,k=g?w*.82:w*.68;for(let C=0;C<6;C++){const j=M+C*zo/6,U=Math.cos(j),A=Math.sin(j);z(.072*n*U,0,.072*n*A,U,0,A,b,.52,C,0,-1),z((g?.018:.022)*n*U,k,(g?.018:.022)*n*A,U,0,A,b,.82,C,k,-1);const R=v+C*2,D=v+(C+1)%6*2;d.push(R,R+1,D,R+1,D+1,D)}for(let C=0;C<10;C++){const j=M+2.39996*C,U=Math.cos(j),A=Math.sin(j),R=C/9,D=g?w*(.18+.54*R):w*(.245+.21*R),N=g?.76*(1-.74*R)+.05:.72*(1-R)+.13*p(),W=n*Math.sqrt(Math.max(.04,1-N*N))*(g?.62*(1-.42*R):.92),V=g?Math.min(w*1.02,D+w*(.28-.08*R)+.06*w*(p()-.5)):w*(.7+.31*R+.19*(p()-.5)),L=n*N;if(C<5){const $=o.length/3;for(let de=0;de<3;de++){const he=j+zo*de/3,ue=Math.cos(he),ye=Math.sin(he);z(n*.042*ue,D,n*.042*ye,ue,0,ye,b,.66,de,D,-1)}z(U*L*.72,D+(V-D)*.72,A*L*.72,U,0,A,b,.72,1,V,-1),d.push($,$+1,$+3,$+1,$+2,$+3,$+2,$,$+3)}const _=(g?2:0)+Math.floor(p()*2),X=(s?.78:.86)*(.72+.28*p());S(o.length/3);for(const[$,de]of[[-1,0],[1,0],[1,1],[-1,1]]){const he=g&&de>0?.52:1,ue=U*L*de-A*W*$*he,ye=A*L*de+U*W*$*he,we=(_%2+.5+.496*$)*.5,ce=(Math.floor(_/2)+.004+.992*de)*.5,Be=Math.min(.92,X*(.34+.48*de+.12*R));z(ue,D+(V-D)*de,ye,U*.82-A*$,-.12+.78*de,A*.82+U*$,y,Be,we,ce,g?1:0)}}}const Co=new Map;function ml(e,t){let i=Co.get(t);i||(i={texture:_s(t),users:0},Co.set(t,i)),i.users++;function n(){e.removeEventListener("dispose",n),--i.users===0&&(Co.delete(t),i.texture.dispose())}return e.addEventListener("dispose",n),i.texture}function Ko(e,t,i,n,r=null){if(!i.pos.length)return;const a=new Ct;for(const[o,l]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))a.setAttribute(o,new Ye(l,3));a.setIndex(i.index);const s=new nn({side:sn,vertexColors:!0}),f=ml(s,!!r);s.customProgramCacheKey=()=>"map-tree-sprays-v4-"+r,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),r&&(o.vertexShader=`attribute float treePhase; varying float variety;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase=treePhase;
          float profile=step(0.,sin(phase));
          variety=profile;
          float h=clamp(position.y/${r==="pine"?"3.08":"2.68"},0.,1.);
          float reach=length(position.xz);
          float turn=.22*sin(h*5.+phase);
          mat2 twist=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
          float width=${r==="pine"?"mix(.96, .72+.21*(1.-h),profile)":"mix(1.,.48+.36*h,profile)"};
          transformed.xz=twist*position.xz*width*(.95+.05*sin(phase+h*9.));
          float curve=${r==="pine"?"mix(-.17+.13*sin(phase+h*10.),-.045,profile)":"mix(-.31,.26,profile)"};
          transformed.y=clamp(position.y+smoothstep(.0,.2,h)*(1.-smoothstep(.78,1.,h))*reach*(curve+.14*sin(phase+position.x*5.+position.z*3.)),0.,${r==="pine"?"3.08":"2.68"});
        #endif
      `)),o.fragmentShader=`
      ${r?"varying float variety;":"const float variety=0.;"}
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
      #endif`)};const c=new pt(a,s);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(c)}function gl(e,t=!1){const i=Yo();let n=e?20117:8581;const r=()=>(n=n*16807%2147483647)/2147483647,a=new _e(e?8410428:7496020),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(g=>new _e(g)),f=Math.PI*2,c=e?3.08:2.68;function o([g,x,y],b,w,M,z,S,v,k,C){const j=1/Math.max(1,Math.hypot(g,y));return i.pos.push(g*j,Math.min(c,x),y*j),i.norm.push(b,w,M),i.rgb.push(z.r*S,z.g*S,z.b*S),i.uv.push(v,k,C),i.pos.length/3-1}function l([g,x,y],b,w,M){return[g+Math.cos(b)*w,x+M,y+Math.sin(b)*w]}function u(g,x,y,b,w=4){const M=Math.atan2(x[2]-g[2],x[0]-g[0]),z=Math.atan2(Math.hypot(x[2]-g[2],x[0]-g[0]),x[1]-g[1]),S=i.pos.length/3;for(let v=0;v<w;v++){const k=f*v/w,C=Math.cos(k),j=Math.sin(k),U=C*Math.cos(z)*Math.cos(M)-j*Math.sin(M),A=C*Math.cos(z)*Math.sin(M)+j*Math.cos(M),R=-C*Math.sin(z);for(const W of[g,x]){const V=W===g?y:b;o([W[0]+V*U,W[1]+V*R,W[2]+V*A],U,R,A,a,.68+W[1]*.12,v,W[1],-1)}const D=S+2*v,N=S+2*((v+1)%w);i.index.push(D,D+1,N,D+1,N+1,N)}}function h(g,x,y,b,w){const M=(e?2:0)+(r()<.5?0:1),z=s[Math.floor(r()*3)],S=c-g[1],v=l(g,x,y,Math.min(b,S*(.72+.27*r()))),k=(r()-.5)*Math.min(w*.48,Math.max(0,c-v[1])),C=i.pos.length/3;for(const[j,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const A=l(U?v:g,x+Math.PI/2,w*j,k*j),R=Math.cos(x)-Math.sin(x)*j*.74,D=Math.sin(x)+Math.cos(x)*j*.74,N=(.57+.69*A[1]/c)*(.67+.52*U);o(A,R,.23+.73*U,D,z,N,(M%2+.5+.494*j)*.5,(Math.floor(M/2)+.006+.988*U)*.5,e?1:0)}i.index.push(C,C+1,C+2,C,C+2,C+3)}const d=g=>[.038*Math.sin(g*6),g*c,.047*Math.sin(g*4)],m=e?t?18:29:t?12:16;let p=d(0);for(let g=0;g<m;g++){const x=g/(m-1),y=e?.22+.67*x:.235+.37*x,b=d(y),w=g*2.39996+.45*r(),M=U=>.065*Math.pow(1-U,.84)+.005;u(p,b,M(p[1]/c),M(y),g?5:9),p=b;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*r(),S=e?.04+.15*r():.34+.27*r()-.17*x,v=l(b,w,.49*z,S*.37),k=l(v,w+.6*(r()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);u(b,v,C,C*.68),u(v,k,C*.72,C*.28,3);const j=t||e?2:3;for(let U=0;U<j;U++){const A=w+(U%2?-1:1)*(.52+.6*r())*(U===2?.1:1),R=U===j-1?k:v,D=l(R,A,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(R,D,C*.42,.004,3);const N=.19+.24*r();h(D,A,N,e?.31+.24*r():.43+.32*r(),e?.32-.14*x:.38),(!e||!t)&&h(D,A+1.2,N*.52,e?.43:.57,e?.22:.31)}}for(let g=0;g<5;g++)h(p,g*f/5,.18,c-p[1],e?.15:.32);return i}const vl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},xl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),bl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),yl=new Set(["motorway","trunk","primary","secondary","tertiary"]),wl=new Set(["driveway","parking_aisle","alley"]);function Es(e={}){const t=e.roadClass,i=t==="track",n=bl.has(t),r=i&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=vl[xl.get(e.surface)||(r?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),c=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=yl.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||wl.has(e.service),m=a===1&&!(c>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&c<2,p=!!e.tracktype&&!o&&c<2,g=t==="service"&&c<2;let x=0;!f&&!n&&!i&&!d&&!m&&!p&&!g&&c!==1&&(c>=2?x=!o&&!u&&h>0&&h<4.5?0:c:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const y=x?u?2:1:0;return{surface:a,base:s,natural:f,track:i,walk:n,lanes:x,flow:y,centerline:x>=2&&y===1,edgeLine:x>=2&&(h>=5||o)}}function Ml(e){const{surface:t,base:i,natural:n,track:r,walk:a,lanes:s,flow:f}=Es(e),c=new _e(i);t===0&&!e.surface&&(r||a)&&c.setHex(r?9012346:9737101);const o=n||a||r?.12:.45,l=o<.45?c.clone().multiplyScalar(.69):new _e(8948104);return{paving:c,curb:l,margin:o,info:[t,s,f,a?2:r?1:0]}}function kl(){const e=[];return{startRoad(t,i){const n=Ml(t);return e.push({first:i,info:n.info}),n},bindRoads(t){const i=t.attributes.position.count,n=new Uint8Array(i*4);for(let r=0;r<e.length;r++){const{first:a,info:s}=e[r],f=e[r+1]?.first??i;for(let c=a;c<f;c++)n.set(s,c*4)}t.setAttribute("roadInfo",new ss(n,4)),e.length=0}}}const Sl=`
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
`,zl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Cl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Al(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=zl.filter(o=>o[1].test(t));if(i.length!==1)return;const[n,,r,a,s,f,c]=i[0];return{id:n,shell:r,accent:a,roof:s,stripe:f,signHeight:c,rise:1,...Cl.get(t)}}function so(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function jl(e,t,i){const n=new Map;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,f]=e[a],c=e[r][0]-s,o=e[r][1]-f,l=Math.hypot(c,o),u=so(l);if(u<6||u>=16||Math.abs(c*t+o*i)>=l*.4)continue;const h=Math.sign(c*i-o*t),d=h*((s+c*.5)*t+(f+o*.5)*i)+l*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i:r})}return new Set([...n.values()].map(r=>r.i))}const Ul=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Pl=[8424592,9606806,7572872,8750981,9605258],dt=e=>e-Math.floor(e),Ua=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Pa=[11779783,14209472,5600922,10661817,6587043],Bl=[4023178,5858672,8359062,4287326],Dl=[9656905,8281418,10252884],Rl=[14275267,13353131,13816524],Il=[4936024,8277308,4152954,7107191],Fl=[12696496,11183257,7764865,9335139,11906721],_l=[7830913,8685704,7173241],El=[13813942,13221545,10841435],Ll=[6187891,7886410],Vl=[9195843,8214346,12170151],Nl=[4935767,7030846],Tl=[13025975,11647681,10331821],Wl=[4023174,4287317,8014911];function Ol(e,t,i,n,r=!1){if(r)return{shell:i,roof:n};const a=f=>f[Math.min(f.length-1,Math.floor(dt(t*17.31)*f.length))],s=f=>f[Math.min(f.length-1,Math.floor(dt(t*11.73)*f.length))];if(e===De.factory||e===De.warehouse){const f=e===De.warehouse?Math.floor(dt(t*13.7)*4):Math.floor(dt(t*17.31)*Pa.length);return{shell:Pa[f],roof:s(Bl)}}if(e===De.house){const f=dt(t*3.7)<.52;return{shell:a(f?Dl:Rl),roof:s(Il)}}return e===De.shop?{shell:a(Fl),roof:s(_l)}:e===De.school?{shell:a(El),roof:s(Ll)}:e===De.religious?{shell:a(Vl),roof:s(Nl)}:e===De.greenhouse?{shell:13293272,roof:12372686}:e===De.barn?{shell:a(Tl),roof:s(Wl)}:e===De.civic?{shell:a([12894391,11843772,12365730]),roof:s([7239808,8159877])}:{shell:i,roof:n}}const $o=1e-9,Ls=e=>e>=17-$o;function Gl(e,t,i,n,r,a){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!Ls(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,f=-1/0,c=1/0,o=-1/0;for(const[h,d]of e){const m=h*r+d*a,p=d*r-h*a;s=Math.min(s,m),f=Math.max(f,m),c=Math.min(c,p),o=Math.max(o,p)}const l=f-s,u=o-c;return u>=8-$o&&n>=l*.85-$o&&Math.abs(Kt(e))>=1.8*l*u?n:0}function Hl(e,t,i){let n=1/0,r=1/0,a=0,s=1,f=0;for(let g=0,x=e.length-1;g<e.length;x=g++){const[y,b]=e[g],w=y-e[x][0],M=b-e[x][1];n=Math.min(n,y),r=Math.min(r,b);const z=Math.hypot(w,M);if(!z||z<a)continue;const S=w<0||w===0&&M<0?-1:1,v=w*S/z,k=M*S/z;(z>a||v>s||v===s&&k>f)&&(a=z,s=v||0,f=k||0)}const c=dt(Math.sin(Math.round(n*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),o=dt(c*23.37),l=Gl(e,i,t,a,s,f),u=i?.residential?5:l?4:i?.floors?1:t<10&&Ls(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(dt(c*13.51)*5),d=u===4||i?.industrial===!0?[6585223,9017241,8161685][h%3]:Pl[Math.floor(dt(c*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*dt(c*41)),p=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const M of i.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const x=Al(i.sign);if(x)return{kind:u,seed:dt(g*.61803398875),pitch:3.8,levels:p,ux:s,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[y,b,w]=Ua[g%Ua.length];return{kind:u,seed:dt(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:y,accent:b,ux:s,uy:f}}return i?.levels?{kind:u,seed:c,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:c,pitch:m,levels:p,roof:d,shell:Ul[u-1][h],ux:s,uy:f,hall:l}}const ql=`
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
`,Xl=`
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
`;function Yl(){const e={value:0},t={value:0},i={value:0},n={value:0},r=f=>{const c=new oa({vertexColors:!0,side:sn,roughness:f?.98:.8});return c.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",c.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const l=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?Sl:ql)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${Xl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},c},a=r(!0),s=r(!1);return{road:a,wall:s,...kl(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),i.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function Kl(e,t,i,n,r,a){if(!e||!(a>0)||!n&&!r)return 1;const s=e(t,i),f=a*.66;if(!Number.isFinite(s))return 1;let c=0,o=f;for(const l of[.5,1,1.5,2.25]){const u=e(t+n*f*l,i+r*f*l);if(!Number.isFinite(u))return 1;const h=f*(1-l)-(u-s);if(h<=0)return c+(l-c)*o/(o-h);c=l,o=h}return c}function Vs(e,t=[],i){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,r=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new lo(a),c=new na({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new pt(new vn(r,r),c);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function h(d,m,p,g){u=[d,m,p,g];const[x,y,b]=p?.dir||[.42,.76,-.35],w=-x/Math.max(y,.26),M=-b/Math.max(y,.26),z=[w.toFixed(2),M.toFixed(2),m,d,g].join("/");if(z!==l){l=z,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/r,0,0,n/r,n/2,n/2),s.fillStyle="white",s.globalAlpha=m?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:S,H:v,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*v,j=M*v;for(let U=0,A=S.length-1;U<S.length;A=U++){const[R,D]=S[A],[N,W]=S[U];(N-R)*j-(W-D)*C<=0||(s.moveTo(R,D),s.lineTo(N,W),s.lineTo(N+C,W+j),s.lineTo(R+C,D+j),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:S,z:v,r:k,h:C,evergreen:j,phase:U=0}of t){if(Math.abs(S)>r/2+30||Math.abs(v)>r/2+30)continue;const A=C*Kl(i,S,v,w,M,C),R=w*A*.66,D=M*A*.66;s.fillStyle="white",s.globalAlpha=.14,s.beginPath(),s.arc(S,v,.46*k,0,Math.PI*2),s.fill();const N=m?.025:d==="clear"?.14:.063,W=j?1:g==="winter"?.06:g==="spring"?.78:1;if(s.ellipse){s.globalAlpha=N*1.6,s.lineWidth=Math.max(.17,k*.12),s.beginPath(),s.moveTo(S,v),s.lineTo(S+R,v+D),s.stroke(),s.lineWidth=.13,s.globalAlpha=N;for(let V=0;V<18;V++){const L=V*2.39996+S*.81+v*.57,_=V/18,X=j?.26+.7*_:.43+.51*_,$=k*(Math.sin(U)>0?.78:1)*(j?.94-.68*_:.82-.4*_)*(.86+.14*Math.sin(V*17+S)),de=S+X*w*A+$*Math.cos(L),he=v+X*M*A+$*Math.sin(L);if(s.globalAlpha=N*.68,s.beginPath(),s.moveTo(S+X*w*A*.68,v+X*M*A*.68),s.lineTo(de,he),s.stroke(),W>.1){s.globalAlpha=N*W;const ue=k*(.28+.1*Math.sin(L));s.beginPath(),s.ellipse(de,he,ue,.64*ue,L,0,Math.PI*2),s.fill()}}}s.globalAlpha=N*W;for(let V=0;V<5;V++){const L=V*2.4+S,_=V?.39*k:0;s.beginPath(),s.arc(S+R*(.64+.17*V)+_*Math.cos(L),v+D*(.64+.17*V)+_*Math.sin(L),k*(V?.47:.62)*(j?1.2-.15*V:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:S,owner:v}of e)if(v?.mesh?.visible!==!1){s.beginPath();for(const[k,C]of S)s.lineTo(k,C);s.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=k,s.globalAlpha=C,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(l="",h(...u))},dispose(){o.geometry.dispose(),c.dispose(),f.dispose()}}}const kt=256;let Ba;function $l(){const e=new Uint8Array(kt*kt*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+i()*19,e[n+1]=i()*255,e[n+2]=90+i()*90,e[n+3]=255;for(let n=0;n<540;n++){const r=i()*kt,a=i()*kt,s=4+i()*9,f=115+i()*112,c=40+155*i();for(let o=Math.floor(a-s);o<=a+s;o++)for(let l=Math.floor(r-s);l<=r+s;l++){const u=(l-r)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+i()*.19)continue;const m=4*((o+kt)%kt*kt+(l+kt)%kt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+i()*.25);e[m]=Math.min(255,p),e[m+2]=c}}return e}function Ns(){Ba??=$l();const e=new bn(Ba,kt,kt);return e.wrapS=e.wrapT=Rn,e.generateMipmaps=!0,e.minFilter=an,e.magFilter=Tt,e.needsUpdate=!0,e}const Da={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ts(e,t){const i=new Ze(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,i.fromArray(Da[a]||Da.summer),s==="snow"?i.lerp(new Ze(1.16,1.18,1.22),.42):s==="rain"&&i.multiplyScalar(.83)},!t)return i;const n=Ns(),r=t.material;return r.addEventListener("dispose",()=>n.dispose()),r.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:i},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},i}const Ws=1520,St=1024,Cn=St/Ws,Ao=new WeakMap;function Zl(e){const t=new Uint8Array(St*St);let i=18e5;for(const{points:n,width:r}of e){const a=Math.min(18,Math.max(.65,r*Cn*.5));for(let s=1;s<n.length;s++){let[f,c]=n[s-1],[o,l]=n[s];const u=Math.abs(o-f)<Math.abs(l-c);u&&([f,c]=[c,f],[o,l]=[l,o]),f>o&&([f,c,o,l]=[o,l,f,c]);const h=(o-f)*Cn,d=(l-c)*Cn;if(!(h>0))continue;const m=h*h+d*d;f=f*Cn+(St-1)/2,c=c*Cn+(St-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),g=Math.min(St-1,f+h+a+1);for(let x=p;x<=g;x++){const y=c+d*Math.min(1,Math.max(0,(x-f)/h)),b=(a+1)*1.415,w=Math.max(0,Math.ceil(y-b)),M=Math.min(St-1,y+b);for(let z=w;z<=M;z++){if(--i<0)return null;const S=Math.max(0,Math.min(1,((x-f)*h+(z-c)*d)/m)),v=Math.sqrt((x-f-h*S)**2+(z-c-d*S)**2),k=u?x*St+z:z*St+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-v))))}}}}return t}function Jl(e){if(!e?.length)return null;Ao.has(e)||Ao.set(e,Zl(e));const t=Ao.get(e);if(!t)return null;const i=new bn(t,St,St,is);return i.generateMipmaps=!0,i.minFilter=an,i.magFilter=Tt,i.needsUpdate=!0,i}function Ql(e,{data:t,bearing:i=180,offset:n=[0,0]}){const r=e.attributes.position,a=new Uint8Array(r.count*3),s=i*Math.PI/180,f=Math.cos(s),c=Math.sin(s),o=t?.coverGrid;if(o)for(let l=0;l<r.count;l++){const u=r.getX(l),h=r.getY(l),d=n[0]+u*f+h*c,m=n[1]-u*c+h*f;a[3*l]=Math.round($t(o,d,m)*255),a[3*l+1]=Math.round($t(o,d,m,"field")*255),a[3*l+2]=Math.round($t(o,d,m,"grass")*255)}e.setAttribute("siteCover",new yn(a,3,!0))}function ec(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const r=t.count/n;for(let a=0;a<t.count;a++){const s=Math.floor(a/n),f=a%n,c=t.getZ(a),o=t.getX(a),l=t.getY(a);let u=0;for(let h=-1;h<=1;h+=2){let d=0,m=0;for(let p=0;p<3;p++){const x=h*(p===0?1:p===1?3:8),y=a+x*n,b=a+x;s+x>=0&&s+x<r&&(d=Math.max(d,(t.getZ(y)-c)/Math.abs(t.getX(y)-o))),f+x>=0&&f+x<n&&(m=Math.max(m,(t.getZ(b)-c)/Math.abs(t.getY(b)-l)))}u+=Math.min(1,d)+Math.min(1,m)}i[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new yn(i,1,!0))}const Ra={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ia={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},tc=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,nc=`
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
    float street=texture2D(siteRoad,en/${Ws}.+.5).r;
    float tail=smoothstep(${zt-12}.,${zt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Ti}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Wi).toFixed(3)};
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
`;function oc(e,{w:t,d:i,grain:n,data:r,geometry:a,shore:s,weather:f="clear",season:c="summer",night:o,sun:l,groundSun:u,bearing:h=180,offset:d=[0,0]}){const m=e.material,p=m.clone();ec(a);const g=Jl(r?.distantRoads),x=Ns(),y=h*Math.PI/180,b=new Float32Array([Math.cos(y),Math.sin(y),...d]),w=k=>{const C=new _e(k);return f==="snow"&&C.lerp(new _e(14937070),.81),f==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new _e(3687519)),{value:C}},[M,z,S,v]=(Ra[c]||Ra.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:s||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new Yt(t/2,i/2)},siteSunDir:u||{value:new Ze(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:v,siteHaze:{value:new _e(vs(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:Ia[f]??Ia.clear}}),k.vertexShader=tc+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=nc+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),x.dispose(),p.dispose()}}const xn=480,Fa=32;function Os(e,t){const i=[0];for(let n=t;n<e&&n<=xn;n+=t)i.push(n);for(let n=xn+Fa;n<e&&n<=2080;n+=Fa)i.push(n);return i.push(e),[...i.slice(1).reverse().map(n=>-n),...i]}function _a(e,t,i,n){if(!e?.length)return null;const r=Os(2112,n),a=r.length,s=new Uint8Array(a*a),f=c=>{let o=0,l=a-1;for(;l-o>1;){const u=o+l>>1;r[u]<=c?o=u:l=u}return o};for(const c of e){const o=Array.from({length:a},()=>[]);for(const l of[c.points,...c.holes||[]]){if(!l?.length)continue;let[u,h]=on(l.at(-1),i,t);for(const d of l){const[m,p]=on(d,i,t),g=Math.min(h,p),x=Math.max(h,p),y=b=>h===p?u:u+(m-u)*(b-h)/(p-h);for(let b=f(g),w=f(x);b<=w;b++){const M=r[b];g<=M&&M<x&&o[b].push(y(M));const z=h===p?u:y(Math.max(g,M)),S=h===p?m:y(Math.min(x,r[b+1]));if(Math.max(z,S)<r[0]||Math.min(z,S)>r.at(-1)||g>r.at(-1)||x<r[0])continue;const v=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=v;C<=k;C++)s[b*a+C]=s[(b+1)*a+C]=1}u=m,h=p}}o.forEach((l,u)=>{l.sort((h,d)=>h-d);for(let h=1;h<l.length;h+=2){const d=f(l[h-1]),m=f(l[h]);for(let p=d;p<=m;p++)r[p]>=l[h-1]&&r[p]<=l[h]&&(s[u*a+p]=1)}})}return(c,o)=>!!s[f(o)*a+f(c)]}function ac(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),i=256;try{t.width=t.height=i;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,i,i);const r=n.getImageData(0,0,i,i).data;return(a,s,f=!1)=>{const c=Math.floor((a-e.west)*i/(e.east-e.west)),o=Math.floor((e.north-s)*i/(e.north-e.south));if(c<0||c>=i||o<0||o>=i)return null;const l=4*(c+o*i),u=r[l],h=r[l+1],d=r[l+2];return r[l+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function An(e,t){const i=new Map,n=f=>Math.floor(f/48);function r(f,c=0,o=!1){if(!f.points?.length)return;let l=1/0,u=1/0,h=-1/0,d=-1/0;for(const[g,x]of f.points)l=Math.min(l,g),h=Math.max(h,g),u=Math.min(u,x),d=Math.max(d,x);const m=c+5,p={item:f,radius:c,road:o};for(let g=n(Math.max(l-m,e[0]-t));g<=n(Math.min(h+m,e[0]+t));g++)for(let x=n(Math.max(u-m,e[1]-t));x<=n(Math.min(d+m,e[1]+t));x++){const y=g*1e4+x;i.has(y)||i.set(y,[]),i.get(y).push(p)}}return{add:r,blocked:(f,c)=>i.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:l,road:u})=>Ge(o,f,!u)<(l+c+.65)**2),contains:f=>i.get(n(f[0])*1e4+n(f[1]))?.some(({item:c})=>Ge(c,f,!0)===0)}}function Zo(e,t=ls,i=!1){const n=new nn({color:e,side:t});return n.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${i?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function sc(e,t){const i=Zo(16777215,ls,!0),n=i.onBeforeCompile,r=_s();return i.userData.crownLayer=!0,t&&(i.defines={...i.defines,WINTER_STAND:1}),i.addEventListener("dispose",()=>r.dispose()),i.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),i.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:r},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},i}function ic({data:e,nearPoles:t=[],terrain:i,level:n,bearing:r=180,offset:a=[0,0],w:s=0,d:f=0,atlas:c,renderer:o,season:l,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],g=(e.forestLots||[]).filter(P=>P?.points?.length),x=[...new Set([...m.land||[],...e.land||[]])],y=[...x.filter(P=>P.kind==="wood"&&P.points?.length),...g],b=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(n?.connected&&typeof i?.elevation=="function"),M=w&&b.length>0||g.length>0,{add:z,blocked:S}=An(a,w?1800:601),v=An(a,w?1800:601);for(const P of x)P.kind==="field"&&v.add(P,2);const k=(P,q)=>ds(e.coverGrid,P,q)||v.blocked(P,q);for(const P of b)z(P);for(const P of[...x,...e.distantBeach||[],...i?.coast||[]])(!P.kind||P.kind==="water"||P.kind==="beach"||P.ocean)&&z(P,3);for(const P of p)z(P,(P.width||5)/2,!0);const C=P=>on(P,r,a),j=([P,q])=>Math.hypot(P-a[0],q-a[1]),U=(P,q,ne=600,oe=140+q)=>{if(j(P)<oe||j(P)>ne-q||sa(e,P)||S(P,q))return;const[J,re]=C(P);if(Math.abs(J)<s/2+q+15&&Math.abs(re)<f/2+q+15)return;const fe=n?.(J,re)??0;if(Number.isFinite(fe))return[J,fe,re]},A=new wn,R=[],D=[],N=[],W=[],V=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(s/2,0,f/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let L=419;const _=()=>(L=L*16807%2147483647)/2147483647,X=ac(c?.far),$=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],de=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],he=[],ue=([P,q])=>{const ne=Math.sin(P*2.41+q*5.83)*10427.47,oe=ne-Math.floor(ne),J=oe<.46+.21*Math.cos(P/28)+.19*Math.sin(q/35);he.push(Math.abs(Math.floor(ne))%2,Number(J),oe);const re=J?de:$;return{isConifer:J,color:new _e(re[Math.floor(_()*re.length)]).multiplyScalar(.82+_()*.2)}},ye=d?M?880:245:M?3e3:680,we=An(a,w?1800:601),ce=An(a,w?1800:601);for(const P of y){we.add(P);for(const q of P.holes||[])ce.add({points:q})}for(const P of x)P.kind==="grass"&&ce.add(P);const Be=(P,q)=>{if(!n)return 0;const[ne,oe]=C([P,q]),J=n(ne+12,oe),re=n(ne-12,oe),fe=n(ne,oe+12),I=n(ne,oe-12);return[J,re,fe,I].every(Number.isFinite)?Math.hypot(J-re,fe-I)/24:0},ae=(P,q)=>{if(!n)return 0;const[ne,oe]=C([P,q]),J=n(ne,oe);return Number.isFinite(J)?J:0},O=(P,q,ne=!1)=>{const oe=[P,q];if(we.contains(oe))return!0;if(ce.contains(oe))return!1;if($t(e.coverGrid,P,q)>.5)return!0;if($t(e.coverGrid,P,q,"grass")>.5)return!1;const J=!ne&&Be(P,q)>=.12;return X?.(P,q,J)??(M&&J&&ae(P,q)>12&&$t(e.coverGrid,P,q,"field")<.3)},ie=M?24:9;function E(P,q=600,ne=!1){if(V.length>=ye)return;const oe=q>600&&j(P)>480,J=ne?1.38+.55*_():(oe?2.75:2.15)+_()*(oe?2.45:2.1),re=U(P,J,q);if(!re||k(P,J*1.06)||V.some(be=>(P[0]-be[0])**2+(P[1]-be[1])**2<(q>600?ie:9)))return;V.push(P);const{isConifer:fe,color:I}=ue(P),[B,Z,K]=re,T=J*(fe?2.8+_()*1.35:2.3+_()*1.35),ee=_()*Math.PI*2;R.push([B,Z+T*.5,K,J*(fe?1.82:2.12),T,1,ee,I]),q<=600&&D.push([B,Z+T*.17-.3,K,.2,T*.35+.6,.2,ee,4932411])}if(w&&(X||e.coverGrid?.length||y.length)){const P=d?84:160,q=Math.floor(ye*.8),ne=[];for(let oe=0;oe<P;oe++){const J=oe*(d?31:61)%P*2*Math.PI/P,re=Math.cos(J),fe=Math.sin(J);let I=-1/0,B;const Z=[];for(let K=180;K<1740;K+=d?60:32){const T=[a[0]+K*re,a[1]+K*fe];if(!O(...T)||k(T,6))continue;const ee=U(T,6,1800);if(!ee)continue;const be=(ee[1]+10)/K;be>I&&(I=be,B=T),M&&K<1580&&ee[1]>8&&Z.length<11&&Be(...T)>=.105&&Z.push(T)}B&&ne.push({i:oe,c:re,s:fe,centre:B,bands:Z.filter(K=>K!==B)})}for(let oe=0;oe<=11&&V.length<q;oe++)for(const{i:J,c:re,s:fe,centre:I,bands:B}of ne){if(V.length>=q)break;if(oe>B.length)continue;const Z=oe===0?I:B[(J+oe-1)%B.length],K=Z===I?d?3:6:d?1:2;for(let T=0;T<K&&V.length<q;T++){const ee=(T-(K-1)/2)*6.9+2*Math.sin(T*5+J),be=_()*12-6,pe=[Z[0]-fe*ee+re*be,Z[1]+re*ee+fe*be];if(!O(...pe)||k(pe,6))continue;const le=U(pe,6,1800);if(!le)continue;const{isConifer:Ae,color:ze}=ue(pe),[Pe,je,me]=le,Ve=11.5+_()*10;R.push([Pe,je+Ve*.45,me,(Ae?7.8:9.4)+_()*2.8,Ve,1,0,ze]),V.push(pe)}}}const se=V.length,G={left:640},ve=To(p).map(P=>Fs(P,null,G));if(y.length||e.coverGrid?.length||X){const P=Math.min(ye,V.length+(d?32:96)),q=(J,re)=>O(J,re,!0),ne=[];for(const J of ve){if(J.bridge||J.tunnel||J.ramp||J.motorroad||!(J.width>=2&&J.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(J.roadClass))continue;let re=6;for(let fe=1;fe<J.points.length;fe++){const[I,B]=J.points[fe-1],Z=J.points[fe][0]-I,K=J.points[fe][1]-B,T=Math.hypot(Z,K);if(T>0&&T<2e3){for(;re<T;re+=11)for(const ee of[-1,1]){const be=ee*(J.width/2+5.7),pe=[I+(re*Z-be*K)/T,B+(re*K+be*Z)/T],le=j(pe);le>142&&le<480&&ne.push({p:pe,dist:le,ux:Z/T,uy:K/T})}re-=T}}}let oe=0;for(const{p:J,ux:re,uy:fe}of ne.sort((I,B)=>I.dist-B.dist)){if(V.length>=P||++oe>1200)break;const[I,B]=J;q(I,B)&&q(I-2*re,B-2*fe)&&q(I+2*re,B+2*fe)&&E(J,600,!0)}}const Re=M?3800:2300;if(X||y.length||e.coverGrid?.length)for(let P=0;P<Re&&V.length<ye;P++){const q=P*2.39996323,ne=145+450*_(),oe=a[0]+ne*Math.cos(q),J=a[1]+ne*Math.sin(q);if(!O(oe,J))continue;const re=4+Math.floor((M?10:9)*_());for(let fe=0;fe<re;fe++){const I=oe+_()*34-17,B=J+_()*24-12;O(I,B)&&E([I,B])}}if(M)for(let P=0;P<5400&&V.length<ye;P++){const q=(P+317)*2.39996323,ne=220+1360*Math.sqrt(_()),oe=a[0]+ne*Math.cos(q),J=a[1]+ne*Math.sin(q);if(Be(oe,J)<.1||ae(oe,J)<=8||!O(oe,J))continue;const re=2+Math.floor(4*_());for(let fe=0;fe<re&&V.length<ye;fe++){const I=oe+_()*36-18,B=J+_()*36-18;Be(I,B)>=.095&&O(I,B)&&E([I,B],1650)}}const ke=An(a,601);V.forEach((P,q)=>{j(P)<=606&&ke.add({points:[P,P]},R[q][3]/2,!0)});const Me=(P,q)=>{if(ke.blocked(P,q))return;const ne=U(P,q,600,0);return ne&&{y:ne[1]}};for(const P of ve){if(W.length>=(d?28:70))break;const q=P.width||5;if(P.bridge||P.tunnel||P.ramp||P.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(P.roadClass)||q<2||q>17||!P.points?.length)continue;let ne=bs,oe=0,J;for(let re=1;re<P.points.length;re++){const[fe,I]=P.points[re-1],B=P.points[re][0]-fe,Z=P.points[re][1]-I,K=Math.hypot(B,Z);if(K>0&&K<3e3){for(;ne<K&&!(W.length>=(d?28:70));ne+=Vt,oe+=Vt){const T=ys(q),ee=[fe+(ne*B-T*Z)/K,I+(ne*Z+T*B)/K];if(j(ee)+pn<=no){const Ve=t.find(ot=>ot.sign===1&&ot.width===q&&ot.roadClass===P.roadClass&&Math.hypot(ot.en[0]-ee[0],ot.en[1]-ee[1])<.01);if(!Ve){J=null;continue}const qe={...Ve,station:oe,near:!0};J&&!J.near&&Vo(J,qe,Me,D,4),J=qe;continue}const be=U(ee,pn,600,0);if(!be||W.some(Ve=>Math.hypot(Ve[0]-ee[0],Ve[1]-ee[1])<28))continue;W.push(ee);const[pe,le,Ae]=be,ze=10.9+.9*Math.sin(ee[0]+ee[1]),Pe=Math.PI/2-Math.atan2(Z,B)-r*Math.PI/180;N.push([pe,le+ze*.5-.35,Ae,.34,ze+.7,.34,Pe,7960171]),D.push([pe,le+ze-.6,Ae,2.3,.22,.22,Pe,5262920]);const je=[-.91,-.49,.49,.91].map(Ve=>[pe+Math.cos(Pe)*Ve,le+ze-.37,Ae-Math.sin(Pe)*Ve,.13,.24,.13,0,7831413]);D.push(...je);const me={station:oe,angle:Pe,sign:1,en:ee,top:le+ze-.25,studs:je};Vo(J,me,Me,D,4),J=me}ne-=K}}}function Ue(P,q){P.name=q,P.userData.siteBackdrop=P.userData.__noGtao=!0;const ne=P.material.userData.crownLayer?R.reduce((oe,J)=>Math.max(oe,J[1]),-1/0)+190:56;P.onBeforeRender=(oe,J,re)=>{P.geometry.setDrawRange(0,re.matrixWorld.elements[13]>=ne?0:1/0)},A.add(P)}function Y(P,q,ne,oe=Zo(16777215)){const J=new dn(q,oe,P.length),re=new aa,fe=new _e;P.forEach(([I,B,Z,K,T,ee,be,pe],le)=>{re.position.set(I,B,Z),re.scale.set(K,T,ee),P[le][9]?re.quaternion.copy(P[le][9]):re.rotation.set(0,be,0),re.updateMatrix(),J.setMatrixAt(le,re.matrix),J.setColorAt(le,fe.set(pe))}),Ue(J,ne)}const te={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(R.length){const P=new vn;P.setAttribute("stand",new rs(new Float32Array(he),3)),Y(R,P,"원경 수관",sc(w?te[u]??te.clear:0,l==="winter"))}N.length&&Y(N,new Eo(.5,.5,1,16),"원경 전주 몸통"),D.length&&Y(D,new _o,"원경 줄기와 전주");const H=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),Se=[];for(const P of b){if(Se.length>(d?3500:9600))break;if(H.has(P)||!(P.height>0&&P.height<=650)||!P.points?.length||P.points.some(re=>j(re)<140||j(re)>600))continue;const q=Bt(P,C,96);if(!q)continue;const ne=q.rings.flat(),oe=ne.map(([re,fe])=>n?.(re,fe)??0),J=oe.reduce((re,fe)=>re+fe,0)/oe.length+Number(P.height);if(!(!Number.isFinite(J)||Math.max(...oe)>=J)){for(const re of q.faces)for(const fe of re)Se.push(ne[fe][0],J,ne[fe][1]);for(const re of q.rings)for(let fe=0;fe<re.length;fe++){const[I,B]=re[fe],[Z,K]=re.at(fe-1),T=Math.min(n?.(I,B)??0,n?.(Z,K)??0)-.5;Se.push(I,T,B,I,J,B,Z,J,K,I,T,B,Z,J,K,Z,T,K)}H.add(P)}}if(Se.length){const P=new Ct;P.setAttribute("position",new Ye(Se,3)),P.computeVertexNormals(),Ue(new pt(P,Zo(10328718,sn)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:V.length,poles:W.length,ridgeTrees:se},{group:A,dispose(){A.removeFromParent();for(const P of A.children)P.dispose?.(),P.geometry.dispose(),P.material.dispose();A.clear()}}):null}function rc(e,t,i){const n=e.indexOf(0),r=t.indexOf(0),a=t.length;let s,f;const c={minimum:-1/0,ground:0};return(o,l)=>{if(o===s&&l===f||(s=o,f=l,c.minimum=-1/0,c.ground=0,n<0||r<0||!Number.isFinite(o)||!Number.isFinite(l)))return c;const u=o<0?-1:1,h=l<0?-1:1;let d=n-(o<0?1:0),m=r-(l<0?1:0),p=0;function g(x,y){c.minimum=Math.max(c.minimum,(y-.2)/x+1.7),x===1&&(c.ground=y)}for(;d>=0&&d+1<e.length&&m>=0&&m+1<a;){const x=o===0?1/0:e[o>0?d+1:d]/o,y=l===0?1/0:t[l>0?m+1:m]/l,b=Math.min(x,y,1),w=e[d+1]-e[d],M=t[m+1]-t[m],z=d*a+m,S=i.getZ(z),v=i.getZ(z+a+1),k=o/w-l/M;if(k!==0){const A=(e[d]/w-t[m]/M)/k;A>p&&A<b&&g(A,S+(v-S)*(o*A-e[d])/w)}const C=(o*b-e[d])/w,j=(l*b-t[m])/M,U=i.getZ(z+(C>j?a:1));if(g(b,S*(1-Math.max(C,j))+U*Math.abs(C-j)+v*Math.min(C,j)),b===1)break;x<=y&&(d+=u),y<=x&&(m+=h),p=b}return c}}const Xe=16,jn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function lc({terrain:e,bearing:t=180,offset:i=[0,0],w:n,d:r,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...i);if(!Number.isFinite(f))return null;const c=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,v=-1/0,k=-1/0;for(const[C,j]of M.points)z=Math.min(z,C),v=Math.max(v,C),k=Math.max(k,j),S=Math.min(S,j);return{a:M,l:z-44,b:S-44,r:v+44,t:k+44}}),o=t*Math.PI/180,l=Math.cos(o),u=Math.sin(o),h=s?xn/Xe:16,d=2*h+1,m=new Float32Array(d*d),p=s?_a(e.coast,i,t,Xe):null,g=s&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,x=_a(g,i,t,Xe);let y=0;function b(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const v=i[0]-M*l-z*u,k=i[1]+M*u-z*l,C=Math.max(Math.abs(M)-n/2,Math.abs(z)-r/2);let j=jn((C-Xe)/32);if(s&&(j*=jn((2064-S)/220)),x?.(M,z)&&(j*=.12),s||(j*=jn((243-S)/55)*jn((224-Math.max(Math.abs(v),Math.abs(k)))/45)),!j)return 0;for(const{a:N,l:W,b:V,r:L,t:_}of c){if(v<W||v>L||k<V||k>_)continue;const X=Math.sqrt(Ge(N,[v,k],!0));if(j=Math.min(j,jn((X-23)/21)),j===0)break}if(!j)return 0;const U=S>2e3?2e3/S:1,A=i[0]+(v-i[0])*U,R=i[1]+(k-i[1])*U,D=e.edgeWeight?.(A,R)??1;return D?((e.surfaceElevation??e.elevation)(A,R)-f)*D*j:0}for(let M=-h;M<=h;M++)for(let z=-h;z<=h;z++){const S=b(M*Xe,z*Xe);if(!Number.isFinite(S))return null;m[(M+h)*d+z+h]=S,y=Math.max(y,Math.abs(S))}if(!s&&y<.25)return null;function w(M,z){if(s&&Math.max(Math.abs(M),Math.abs(z))>=xn){const R=b(M,z);return Number.isFinite(R)?R:0}const S=M/Xe+h,v=z/Xe+h,k=Math.floor(S),C=Math.floor(v);if(k<0||k>=d-1||C<0||C>=d-1)return 0;const j=S-k,U=v-C,A=k*d+C;return(1-Math.max(j,U))*m[A]+Math.min(j,U)*m[A+d+1]+(j>U?(j-U)*m[A+d]:(U-j)*m[A+1])}return s&&(w.connected=!0),w}function Ea(e,t,i,n,r){let a=Math.min(e(t,i),e(n,r));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(n),Math.abs(r))>=xn&&(a=Math.min(a,e((t+n)/2,(i+r)/2)));for(let s=0;s<3;s++){const f=s===0?t:s===1?i:t-i,c=s===0?n:s===1?r:n-r,o=Math.max(f,c);for(let l=(Math.floor(Math.min(f,c)/Xe)+1)*Xe;l<o;l+=Xe){const u=(l-f)/(c-f);a=Math.min(a,e(t+(n-t)*u,i+(r-i)*u))}}return a}function io(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([c])=>c!=="normal"),n=i.map(()=>[]),r=e.attributes.position,a=c=>i.flatMap(([,o])=>Array.from(o.array.subarray(c*o.itemSize,(c+1)*o.itemSize))),s=c=>{let o=0;for(let l=0;l<i.length;l++){const u=i[l][1].itemSize;for(let h=0;h<u;h++,o++)n[l].push(o===1?c[o]+t(c[0],c[2]):c[o])}};function f(c,o){if(o===3){for(let y=2;y<c.length;y++)s(c[0]),s(c[y-1]),s(c[y]);return}const l=y=>o===0?y[0]:o===1?y[2]:y[0]-y[2];let u=1/0,h=-1/0;for(const y of c)u=Math.min(u,l(y)),h=Math.max(h,l(y));const d=Math.round((u+h)/(2*Xe))*Xe;if(d<=u+1e-5||d>=h-1e-5)return f(c,o+1);const m=[],p=[];let g=c.at(-1),x=l(g)-d;for(const y of c){const b=l(y)-d;if(x*b<0){const w=x/(x-b),M=g.map((z,S)=>z+(y[S]-z)*w);m.push(M),p.push(M)}b<=0&&m.push(y),b>=0&&p.push(y),g=y,x=b}m.length>=3&&f(m,o),p.length>=3&&f(p,o)}for(let c=0;c<r.count;c+=3)f([a(c),a(c+1),a(c+2)],0);i.forEach(([c,o],l)=>e.setAttribute(c,new yn(new o.array.constructor(n[l]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function cc(e){const t=e.attributes.position.array,i=e.index.array,n=new Float32Array(t.length);for(let a=0;a<i.length;a+=3){const s=3*i[a],f=3*i[a+1],c=3*i[a+2],o=t[c]-t[f],l=t[c+1]-t[f+1],u=t[c+2]-t[f+2],h=t[s]-t[f],d=t[s+1]-t[f+1],m=t[s+2]-t[f+2],p=l*m-u*d,g=u*h-o*m,x=o*d-l*h;for(let y=a;y<a+3;y++){const b=3*i[y];n[b]+=p,n[b+1]+=g,n[b+2]+=x}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],c=n[a+2],o=1/(Math.sqrt(s*s+f*f+c*c)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=c*o}const r=new yn(n,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function la(e,t,i=!1,n=!1){const{width:r,height:a}=e.parameters,s=t.connected?xn/Xe:16,f=x=>{if(t.connected)return Os(n?Math.max(x/2,2112):x/2,Xe);const y=[-x/2];for(let b=-s;b<=s;b++)Math.abs(b*Xe)<x/2&&y.push(b*Xe);return y.push(x/2),y},c=f(r),o=f(a),l=[],u=[],h=[],d=o.length;function m(x,y){const b=i?x:-x,w=-y,M=l.length/3;return l.push(b,w,t(x,y)),u.push(b/r+.5,w/a+.5),M}for(const x of c)for(const y of o)m(x,y);function p(x,y,b){i?h.push(x,b,y):h.push(x,y,b)}for(let x=0;x<c.length-1;x++)for(let y=0;y<d-1;y++){const b=x*d+y,w=b+d,M=b+d+1,z=b+1,S=c[x],v=o[y],k=c[x+1],C=o[y+1];if(k-S===Xe&&C-v===Xe||Math.max(Math.abs(S),Math.abs(v),Math.abs(k),Math.abs(C))>s*Xe){p(b,w,M),p(b,M,z);continue}const j=Xe*(Math.floor(S/Xe)-Math.floor(v/Xe));if(S-C>=j||k-v<=j){p(b,w,M),p(b,M,z);continue}const U=[[b,S,v],[w,k,v],[M,k,C],[z,S,C]],A=[],R=[];for(let D=0;D<4;D++){const[N,W,V]=U[D],[,L,_]=U[(D+1)%4],X=W-V-j,$=L-_-j;if(X>=0&&A.push(N),X<=0&&R.push(N),X*$<0){const de=m(W+(L-W)*X/(X-$),V+(_-V)*X/(X-$));A.push(de),R.push(de)}}for(const D of[A,R])for(let N=2;N<D.length;N++)p(D[0],D[N-1],D[N])}const g=new Ct;return g.setAttribute("position",new Ye(l,3)),g.setAttribute("uv",new Ye(u,2)),g.setIndex(h),cc(g),g.parameters={...e.parameters},n&&!i&&(g.orbitSurface=rc(c,o,g.attributes.position)),g}function fc(e,t,i){if(!t)return;const n=new Map;function r(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,c=la(f,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&i?.grain&&s.material?.isMeshBasicMaterial&&(Ql(c,i),o=oc(s,{...i,geometry:c})),n.set(s,{original:f,placed:c,reset:o}),s.geometry=c}const a=s=>r(s.child);return e.traverse(r),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:f,placed:c,reset:o}]of n)o?.(),s.geometry===c&&(s.geometry=f),c.dispose();n.clear()}}function La(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,i=document.createElement("canvas");try{i.width=i.height=t;const n=i.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const r=n.getImageData(0,0,t,t).data;return(a,s,f=!1)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(c>=0&&o>=0&&c<t&&o<t))return null;const l=4*(c+o*t),u=r[l],h=r[l+1],d=r[l+2];return r[l+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{i.width=i.height=0}}const Pn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),jo=(e,t,i)=>[...new Set([...e||[],...t||[],...i||[]])].filter(Pn),Gt=no;function uc({data:e,terrain:t,level:i,bearing:n=180,offset:r=[0,0],w:a,d:s,atlas:f,renderer:c,season:o,layout:l,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!r.every(Number.isFinite)||!Number.isFinite(n))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=ai(m),g=c?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const x=p===2||g<2048,y=x?6:12,b=x?28:64,w=I=>on(I,n,r),M=i||l?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Pn),{visual:v}=Xo({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Ds(v,w,a,s,r),C=jo(z.buildings,e.buildings,e.extra),j=jo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Pn),A=[...j.filter(I=>I.kind==="wood"),...U],R=j.filter(I=>I.kind==="field"),D=(I,B)=>{if(!i&&!l?.level)return 0;const Z=M(I+4,B),K=M(I-4,B),T=M(I,B+4),ee=M(I,B-4);return[Z,K,T,ee].every(Number.isFinite)?Math.hypot(Z-K,T-ee)/8:0};let N=U.length>0;if(!N&&(i||l?.level))for(let I=0;I<16;I++){const B=I*Math.PI/8;if(D(85*Math.cos(B),85*Math.sin(B))>=.14){N=!0;break}}const W=x?N?108:38:N||A.length?320:180,V=[],L=[],_=[],X=[],$=[];function de(I,B=0,Z=!0,K=!1){let T=1/0,ee=-1/0,be=1/0,pe=-1/0;for(const[ze,Pe]of I.points)T=Math.min(T,ze),ee=Math.max(ee,ze),be=Math.min(be,Pe),pe=Math.max(pe,Pe);const[le,Ae]=r;le<T-Gt-B||le>ee+Gt+B||Ae<be-Gt-B||Ae>pe+Gt+B||V.push({row:I,l:T-B,r:ee+B,b:be-B,t:pe+B,pad:B,closed:Z,fence:K})}for(const I of[...C,...(e.distantBuildings||[]).filter(Pn)])de(I,.45);for(const I of[...j,...(t?.coast||[]).filter(Pn)])(!I.kind||I.ocean||["water","beach"].includes(I.kind))&&de(I,1);for(const I of jo(z.roads,v.roads,e.distantRoads))de(I,(I.width||5)/2+.45,!1);for(const I of k)de({points:[I.a,I.b]},I.width/2+.22,!1,I.kind==="fence");for(const I of e.gates||[])de({points:[I]},2.5,!1);for(const I of e.gaps||[])de({points:[[I.west,I.north],[I.east,I.north],[I.east,I.south],[I.west,I.south]]});l?.group?.traverse?.(I=>{for(const B of I.userData.treeShadows||[])L.push(B)});function he(I,B,Z=!1,K=!1,T=null){const[ee,be]=I,[pe,le]=w(I);if(Math.hypot(pe,le)+B>Gt||Math.max(Math.abs(ee),Math.abs(be))+B>zt||Math.abs(pe)<a/2+15+B&&Math.abs(le)<s/2+15+B)return;for(const me of V){if(ee+B<me.l||ee-B>me.r||be+B<me.b||be-B>me.t||Z&&me.fence)continue;if((me.row.points.length===1?(ee-me.row.points[0][0])**2+(be-me.row.points[0][1])**2:Ge(me.row,I,me.closed))<=(me.pad+B)**2)return}const Ae=K?.61:1;if(L.some(me=>me!==T&&(me.x-pe)**2+(me.z-le)**2<((me.r+B)*Ae+(K?0:.28))**2))return;const ze=M(pe,le);if(!Number.isFinite(ze))return;const Pe=K?1.35:.65,je=K?.35:.1;for(const[me,Ve]of[[B,0],[0,B],[-B,0],[0,-B]]){const qe=M(pe+me,le+Ve);if(!Number.isFinite(qe)||Math.abs(qe-ze)>B*Pe+je)return}return{x:pe,y:ze,z:le,r:B,phase:ee*2.137+be*4.711}}let ue=0;const ye=k.filter(I=>I.kind==="fence").sort((I,B)=>{const Z=((I.a[0]+I.b[0])*.5-r[0])**2+((I.a[1]+I.b[1])*.5-r[1])**2,K=((B.a[0]+B.b[0])*.5-r[0])**2+((B.a[1]+B.b[1])*.5-r[1])**2;return Z-K}),we=x?2.4:2;for(const I of ye){if(ue>=b)break;const[B,Z]=I.a,K=I.b[0]-B,T=I.b[1]-Z,ee=Math.hypot(K,T),be=Math.max(1,Math.ceil(ee/we)),pe=I.height??1.4,le=I.agri?.075:.095,Ae=I.agri?4020292:5988711,ze=I.agri?6060131:9212568;for(let Pe=0;Pe<=be&&ue<b;Pe++){const je=he([B+K*Pe/be,Z+T*Pe/be],.12,!0);if(!je)continue;const{x:me,y:Ve,z:qe}=je;L.push(je),ue++,X.push([me,Ve+pe*.5-.11,qe,le,pe+.22,le,0,Ae],[me,Ve+pe+.02,qe,le*1.34,.06,le*1.34,0,ze])}}const ce=(I,B)=>I[0]-B[0]||I[1]-B[1],Be=To(S);let ae=Be;Be.length===S.length?v.roads!==S&&(ae=To(v.roads)):Be.some(I=>I.points.length>2)&&(ae=Xo({roads:Be}).visual.roads);const O=[],ie=[];for(const I of ae){if(I.bridge||I.tunnel||I.ramp||I.motorroad||!["minor","service","tertiary","secondary"].includes(I.roadClass)||!(I.width>=2&&I.width<=14)||_.length>=y)continue;let B=bs,Z=0,K;const T=I.points.reduce((ee,be,pe,le)=>pe?ee+Math.hypot(be[0]-le[pe-1][0],be[1]-le[pe-1][1]):0,0);for(let ee=1;ee<I.points.length&&_.length<y;ee++){const[be,pe]=I.points[ee-1],le=I.points[ee][0]-be,Ae=I.points[ee][1]-pe,ze=Math.hypot(le,Ae);if(ze>0&&ze<2e3){for(;B<ze&&_.length<y;B+=Vt)if(!(Z+B<4||T-Z-B<4)&&!(B<4&&ee>1&&!No(I.points[ee-2],I.points[ee-1],I.points[ee]))&&!(ze-B<4&&ee+1<I.points.length&&!No(I.points[ee-1],I.points[ee],I.points[ee+1])))for(const Pe of[1,-1]){const je=Pe*ys(I.width),me=[be+(B*le-je*Ae)/ze,pe+(B*Ae+je*le)/ze];if(Pe===1&&Math.hypot(me[0]-r[0],me[1]-r[1])+pn>Gt)break;const Ve=he(me,pn);if(!Ve||_.some(Ke=>Math.hypot(Ke.x-Ve.x,Ke.z-Ve.z)<23))continue;const{x:qe,y:ot,z:rt}=Ve,lt=8.65+.36*Math.sin(qe+rt),st=-Math.atan2(Ae,le)-n*Math.PI/180+Math.PI/2;_.push(Ve),X.push([qe,ot+lt/2-.3,rt,.21,lt+.6,.21,0,10328462,!0],[qe,ot+lt-.43,rt,2.15,.13,.13,st,7169886]);for(const Ke of[-.91,-.49,.49,.91])X.push([qe+Math.cos(st)*Ke,ot+lt-.25,rt-Math.sin(st)*Ke,.11,.24,.11,0,7831413]);const Je={pos:Ve,en:me,sign:Pe,angle:st,width:I.width,roadClass:I.roadClass,station:Z+B,top:ot+lt-.13,studs:X.slice(-4)};if(Vo(K,Je,(Ke,Q)=>he(Ke,Q,!1,!1,K.pos),X)&&O.push({points:[K.en,me],bottom:Math.min(K.top,Je.top)-.62}),K=Je,ie.push(Je),Pe===1&&Math.hypot(qe,rt)>no-Vt-pn)for(const Ke of[-Vt,Vt]){if(Je.station+Ke<0||Je.station+Ke>T)continue;const Q=[me[0]+Ke*le/ze,me[1]+Ke*Ae/ze],[ge,xe]=w(Q);if(Math.hypot(ge,xe)+pn<=no)continue;const Ee=M(ge,xe);Number.isFinite(Ee)&&O.push({points:[me,Q],bottom:Math.min(Je.top,Ee+9.75)-.62})}L.push(Ve);break}Z+=ze,B-=ze}}}const E=La(f?.near),se=La(f?.far),G=(I,B,Z=!1)=>E?.(I,B,Z)??se?.(I,B,Z),ve=(I,B)=>I.some(Z=>Ge(Z,B,!0)===0),Re=j.filter(I=>I.kind==="grass").concat(A.flatMap(I=>(I.holes||[]).map(B=>({points:B}))));let ke=13791;const Me=()=>(ke=ke*16807%2147483647)/2147483647;function Ue(I,B,Z=!1,K=!1){if(!K&&(ds(e.coverGrid,I,B)||R.some(ee=>Ge(ee,I,!0)<=B*B)))return;const T=he(I,B,!1,Z);if(T){for(const ee of O)if(Ge(ee,I,!1)<(B+1.1)**2&&(T.cap=Math.min(T.cap??1/0,ee.bottom-T.y-1.85),T.cap<2))return;return T}}function Y(I,B=!1){L.push(I);const{x:Z,y:K,z:T,r:ee}=I,be=B?.58+ee*(.64+.46*Me()):.48+ee*(.55+.5*Me()),pe=B?ee*(.76+.22*Me()):ee*(.72+.28*Me());$.push([Z,K-.15,T,ee,be,pe,Me()*6.283,new _e(.72+.24*Me(),.75+.22*Me(),.7+.22*Me()),B?1:0,null,I.cap,I.phase])}const te=[];for(const I of ae){if(I.bridge||I.tunnel||I.ramp||I.motorroad||!(I.width>=2&&I.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(I.roadClass))continue;const B=[];let Z=6;for(let K=1;K<I.points.length;K++){const[T,ee]=I.points[K-1],be=I.points[K][0]-T,pe=I.points[K][1]-ee,le=Math.hypot(be,pe);if(le>0&&le<2e3){for(;Z<le;Z+=11){const Ae=Z;for(const ze of[-1,1]){const Pe=ze*(I.width/2+3.1),je=[T+(Ae*be-Pe*pe)/le,ee+(Ae*pe+Pe*be)/le],me=Math.hypot(je[0]-r[0],je[1]-r[1]);me<Gt&&B.push({p:je,dist:me})}}Z-=le}}B.sort((K,T)=>K.dist-T.dist||ce(K.p,T.p)),B.forEach((K,T)=>te.push({...K,rank:T}))}for(const{p:I}of te.sort((B,Z)=>B.rank-Z.rank||B.dist-Z.dist||ce(B.p,Z.p))){if($.length>=(x?16:32))break;if(ve(R,I))continue;const B=Ue(I,1.32+Me()*1.15);!B||$.some(([Z,,K])=>Math.hypot(B.x-Z,B.z-K)<8)||Y(B,$.length%4===1)}const H=$.length;let Se=0;const P=Math.min(W-$.length,x?24:84);for(const I of Sr(R,r,Gt,P)){const B=Ue(I,1.18,!1,!0);if(B&&(B.cap=Math.min(B.cap??1/0,3.1+.42*Math.sin(B.phase)),Y(B),++Se>=P))break}const q=x?N?920:380:N||A.length?2600:1100;if(E||se||A.length||e.coverGrid?.length||N)for(let I=0;I<q&&$.length<W;I++){const B=I*2.399963,Z=16+116*Math.sqrt(Me()),K=r[0]+Z*Math.cos(B),T=r[1]+Z*Math.sin(B),ee=[K,T],[be,pe]=w(ee),le=D(be,pe)>=.15,Ae=ve(A,ee);if(!Ae&&ve(Re,ee))continue;const ze=Ae||$t(e.coverGrid,K,T)>=.52;if(!ze&&$t(e.coverGrid,K,T,"grass")>.5)continue;if(!ze){if(le&&!E&&!se){if(C.some(je=>Ge(je,ee,!0)<225))continue}else if(!G(K,T,le)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([je,me])=>G(K+je,T+me,le)).length<(le?2:3))continue}const Pe=Ue(ee,1.25+(ze?2.85:2.35)*Me(),ze||le);Pe&&Y(Pe,Me()<(le||ve(U,ee)?.54:.44))}if(!$.length&&!X.length)return null;const ne=new wn,oe=new aa,J=new _e;ne.name="근경 식생·도로변 시설",ne.userData.siteBackdrop=!0,ne.userData.counts={trees:$.length,roadside:H,poles:_.length,posts:ue},Se&&(ne.userData.counts.orchardTrees=Se),ne.position.set(a/2,0,s/2),ne.scale.x=-1;function re(I,B,Z,K){const T=new dn(B,Z,K.length);T.name=I,T.receiveShadow=!0,T.userData.siteBackdrop=T.userData.__noGtao=!0,K.forEach(([ee,be,pe,le,Ae,ze,Pe,je],me)=>{oe.position.set(ee,be,pe),oe.scale.set(le,Ae,ze),K[me][9]?oe.quaternion.copy(K[me][9]):oe.rotation.set(0,Pe,0),oe.updateMatrix(),T.setMatrixAt(me,oe.matrix),T.setColorAt(me,J.set(je))}),B.morphAttributes.position&&(K.forEach((ee,be)=>T.setMorphAt(be,{morphTargetInfluences:[ee[8]?1:0]})),T.morphTexture.needsUpdate=!0),ne.add(T)}X.length&&re("도로변 전주·울타리 기둥",Br(X),new nn,X);let fe;if($.length){const I=Ts(ne,null);ne.userData.applySeason({season:o});const B=[],Z=[$.filter(K=>!K[8]),$.filter(K=>K[8]===1)];!Se&&(!Z[0].length||!Z[1].length)&&(Z[0]=$.filter((K,T)=>T%2===0),Z[1]=$.filter((K,T)=>T%2===1));for(let K=0;K<2&&K<$.length;K++){const T=Z[K];if(!T.length)continue;const ee=K===1,be=gl(ee,x);let pe=0;for(let Ae=1;Ae<be.pos.length;Ae+=3)pe=Math.max(pe,be.pos[Ae]);for(const Ae of T)Ae[10]&&(Ae[4]=Math.min(Ae[4],Ae[10]/pe)),B.push({x:Ae[0],z:Ae[2],r:Ae[3],h:pe*Ae[4],evergreen:ee,phase:Ae[11]});Ko(ne,"근경 수목",be,I,ee?"pine":"broad");const le=ne.children.at(-1);ne.remove(le),le.geometry.setAttribute("treePhase",new rs(Float32Array.from(T,Ae=>Ae[11]),1)),re(le.name,le.geometry,le.material,T)}if(delete ne.userData.treeShadows,c?.domElement&&(fe=Vs([],B,M)),fe){if(i||l?.level){const K=fe.mesh.geometry;fe.mesh.geometry=la(K,M,!0),K.dispose()}fe.mesh.name="근경 수목 그림자",fe.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),ne.add(fe.mesh)}}return{group:ne,poleEnds:ie,dispose(){ne.removeFromParent(),fe&&(ne.remove(fe.mesh),fe.dispose(),fe=null);for(const I of ne.children)I.dispose(),I.geometry.dispose(),I.material.dispose();ne.clear()}}}const Jo=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Bn=512,Uo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,hc=`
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
}`,dc=`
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
}`,pc=`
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
}`;function Va(e,t){const i=new cs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of i.textures)n.minFilter=Tt,n.magFilter=Tt,n.wrapS=ha,n.wrapT=ha,n.generateMipmaps=!1;return i}function mc(e,t){const i=t?.image;if(!e?.render||!i?.width||!i?.height)return null;const n=Math.max(64,Math.min(1024,i.width>=512?i.width>>1:i.width)),r=Math.max(64,Math.min(1024,i.height>=512?i.height>>1:i.height)),a=Va(n,r),s=Va(n,r),f=new Ct;f.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));const c=new ri(-1,1,1,-1,0,1),o=new li,l=new pt(f,null);l.frustumCulled=!1,o.add(l);const u=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:hc,uniforms:{nearMap:{value:t},texel:{value:new Yt(1/i.width,1/i.height)}},depthTest:!1,depthWrite:!1}),h=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:dc,uniforms:{featA:{value:s.textures[0]},featB:{value:s.textures[1]},stepUv:{value:new Yt(1/n,1/r)}},depthTest:!1,depthWrite:!1}),d=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:pc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Yt(1/n,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(s),e.render(o,c),l.material=h,e.setRenderTarget(a),e.render(o,c),l.material=d,e.setRenderTarget(s),e.render(o,c),d.uniforms.srcA.value=s.textures[0],d.uniforms.srcB.value=s.textures[1],d.uniforms.axisStep.value.set(0,1/r),e.setRenderTarget(a),e.render(o,c)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,s.dispose(),u.dispose(),h.dispose(),d.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:r,bytes:n*r*4*2,dispose(){a.dispose()}}}const gc=`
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
};`;async function vc(e,t,i){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([gc],{type:"text/javascript"})),r=new Worker(n);return new Promise((a,s)=>{const f=()=>{i?.removeEventListener("abort",c),r.terminate(),URL.revokeObjectURL(n)},c=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(i?.aborted){c();return}i?.addEventListener("abort",c,{once:!0}),r.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},r.onerror=()=>{f(),a(null)},r.postMessage({urls:e,size:t})})}async function xc(e,t,i){const n=t*t*4,r=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const c=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:i});if(!c.ok)throw new Error("material");const o=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none"});try{if(i.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),r.set(s.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return r}finally{a.width=a.height=0}}async function bc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",r=Jo.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await vc(r,Bn,e)??await xc(r,Bn,e),s=new ci(a,Bn,Bn,Jo.length);return s.wrapS=s.wrapT=Rn,s.generateMipmaps=!0,s.minFilter=an,s.magFilter=Tt,s.anisotropy=t,s.needsUpdate=!0,s}function yc(e,t,i,n){const r=e.domElement,a=new AbortController,{signal:s}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Ze(...n.dir).normalize()}};let c=!1,o=!1,l=null;function u(d){o||!d?.near?.texture||(l?.dispose(),l=mc(e,d.near.texture),f.scanWeightA.value=l?.weightA??null,f.scanWeightB.value=l?.weightB??null,f.scanWeightsReady.value=l?1:0)}u(t);async function h(){const d=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await bc(s,m);if(o||s.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,r.dataset.groundDetail=`${Bn}x${Jo.length}`,i()}catch{o||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:f,updateAtlas(d){u(d)},consider(d){c||o||Math.abs(d.position.y)>260&&d.matrixWorld.elements[9]>.7||(c=!0,r.dataset.groundDetail="loading",h())},dispose(){o=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,l?.dispose(),l=null,f.scanWeightA.value=null,f.scanWeightB.value=null,c&&delete r.dataset.groundDetail}}}const Na=`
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
`;async function wc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},n]=await Promise.all([si(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const r=await n.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:c}=new i().parse(r);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new bn(a,s,f,fi,c);return o.colorSpace=ui,o.wrapS=Rn,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=an,o.magFilter=Tt,o.needsUpdate=!0,new In({side:fs,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new _e},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ta(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Mc({skyScene:e,renderer:t,wake:i}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),r=t?.domElement;let a=0,s=null,f=null,c=null,o=null,l,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function d(){r?.dataset?.aerial!=="active"&&h()}r?.addEventListener?.("neo-aerial",d);function m(){if(!c){const x=o=new AbortController;l=setTimeout(()=>x.abort(),12e3),c=wc(x.signal).then(y=>y&&(u||x.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):f=y).catch(()=>null).finally(()=>clearTimeout(l))}return c}async function p(x,y=x){const b=s?.uniforms??n?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(u||w||!n||r?.dataset?.aerial!=="active"||!Ta(x,y))return h(),!1;const M=++a,z=n.material,S=f||await m();if(!S||u||M!==a||r.dataset.aerial!=="active"||n.material!==z||!Ta(x,y))return!1;z!==S&&(s=z);const v=S.uniforms;return v.horizon.value.copy(s.uniforms?.horizon?.value??new _e(12374749)),v.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),v.targetAlt.value=x.alt*Math.PI/180,n.material=S,i?.(),!0}function g(){u||(u=!0,h(),r?.removeEventListener?.("neo-aerial",d),clearTimeout(l),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=c=o=null)}return{show:p,pause:h,dispose:g}}const Wa=[60,80],Jn=`smoothstep(${Wa[0]}.,${Wa[1]}.,length(blendView))`,Po=new WeakMap;function Gs(e){return Po.has(e)||Po.set(e,{value:0}),Po.get(e)}function Oa(e,t=0){Gs(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function kc(e,t,i,n,r){const a=new Map;function s(c){const o=t?.__neoTexCache?.near,l=c?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!c.userData.siteBackdrop||a.has(c))return;const u=l.clone(),h=c.geometry.parameters,d=c.position,m=({position:p})=>new Ze((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,g){l.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=Gs(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(p.uniforms.yardKey={value:m(r[0])},p.uniforms.yardFill={value:m(r[1])},p.uniforms.yardRatio={value:new Yt(1,h.height/h.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
      `)},c.material=u,a.set(c,()=>{c.material===u&&(c.material=l),u.dispose()})}for(const c of e.children)s(c);const f=c=>s(c.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const c of a.values())c();a.clear()}}const Qo=Math.PI/180,Sc=2*Math.PI*6378137,zc=Math.atan(Math.sinh(Math.PI))/Qo,Cc=19,Ac=(e,t)=>(e%t+t)%t,Lt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function jc(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function Uc(e,t,i){const{c:n,s:r}=e;return[-t*n+i*r,-t*r-i*n]}function Hs(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Pc(e,t){return Hs(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function qs(e,t,[i,n,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,n],[i+r,n],[i+r,n+r],[i,n+r]]}}function Ga(e,t,i,n,r){const{x:a,y:s,n:f,step:c}=jc(e,t),o=n/c,l=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(f,Math.ceil(s+o)),m=u-l,p=d-h;if(m<1||p<1||m>f||m*p>r)return null;const g=(b,w)=>Uc(e,(b-a)*c,(s-w)*c),x=[];for(let b=h;b<d;b++)for(let w=l;w<u;w++){const M={z:t,x:Ac(w,f),y:b},z=[g(w,b),g(w+1,b),g(w+1,b+1),g(w,b+1)];x.push(qs({tile:M,col:w-l,row:b-h,inner:i,outer:n,corners:z},M,[0,0,1]))}const y={z:t,columns:m,rows:p,metresPerTile:c,west:(l-a)*c,north:(s-h)*c,corners:[g(l,h),g(u,h),g(u,d),g(l,d)]};return{cells:x,bounds:y}}function Bc(e={}){const{origin:t,offset:i=[0,0],bearing:n=180,nearRadius:r=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=e||{},{longitude:c,latitude:o}=t||{};if(!Array.isArray(i)||i.length!==2||![c,o,n,r,a,...i].every(Number.isFinite)||Math.abs(c)>180||Math.abs(o)>zc||!(r>0&&a>r)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return Lt("invalid");const l=o*Qo,u=n%360*Qo,h=Sc*Math.cos(l),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(c+180)/360+i[0]/h,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-i[1]/h};if(Math.abs(i[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return Lt("extent");const m=Ga(d,Cc,0,r,f);if(!m)return Lt("budget");const p=m.cells;for(let g=s;g>=16;g--){const x=Ga(d,g,r,a,f-p.length);if(!x)continue;const y=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:r,farRadius:a,farZoom:g,near:p,far:y,nearGrid:m.bounds,farGrid:x.bounds,tiles:[...p,...y].map(b=>b.tile)}}return Lt("budget")}function Dc(e,t){if(e?.mode!=="aerial")return Lt(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return Lt("incomplete");const n=[...e.near,...e.far],r=[];for(let a=0;a<n.length;a++){const s=n[a],f=i[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Lt("missing");if(!Hs(s.tile,f.tile))return Lt("mismatch");const c=Pc(s.tile,f.source);if(!c)return Lt("mismatch");r.push(qs(s,f.source,c))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function Rc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Ic({z:e,x:t,y:i}){const n=Rc(e);if(![t,i].every(r=>Number.isInteger(r)&&r>=0&&r<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const _t=({z:e,x:t,y:i})=>[e,i,t].join("/"),Ln=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function po(e){try{e?.close()}catch{return!1}}async function Fc(e,t,i,n){const r=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=r?.headers?.get("Content-Type")||"";if(n.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await r.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await i(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(po(f),null):f}function _c(e,t,i){return new Promise(n=>{const r=new AbortController;let a=!1;function s(o){if(a){po(o);return}a=!0,clearTimeout(c),i.delete(f),n(o)}function f(){s(null),r.abort()}const c=setTimeout(f,t.timeoutMs);i.add(f),Fc(e,t.fetchImpl,t.decode,r.signal).then(s,()=>s(null))})}function Ec(e,t,i){i.users++;const n=e.z!==t.z,r=i.image.width/(n?2:1),a=i.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:r,sh:a,sx:n?e.x%2*r:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:i.image},release(){s||(s=!0,--i.users===0&&(po(i.image),i.image=null))}}}function Lc({urlFor:e,fetchImpl:t,decode:i=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:i,timeoutMs:n},s=new Set;let f=0;function c(){for(;f<r&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((m,p)=>{function g(){s.delete(x),m(null)}function x(){d.delete(g),f++,h().then(m,p).finally(()=>{f--,c()})}s.add(x),d.add(g),c()})}async function l(h,{signal:d,requireComplete:m=!1}={}){const p=Array.from(h,Ic),g=new Set;let x=!1;const y=new Map,b=new Map,w=()=>{for(const k of g)k();g.clear()};function M(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||d?.aborted)return null;let j;try{j=e({...k,path:_t(k)})}catch{return null}if(!j)return null;for(let U=0;U<C&&!x&&!d?.aborted;U++){const A=await _c(j,a,g);if(A)return{image:A,users:0}}return null}async function S(k){const C=Ln(k),j=_t(C);return y.has(j)||y.set(j,o(()=>z(C,1),g).then(U=>(b.set(j,U),U))),y.get(j)}async function v(k,C,j=!1){const U=[];for(const D of k){const N=_t(D);b.has(N)||(b.set(N,null),U.push(D))}let A=0;async function R(){for(;A<U.length&&!x&&!d?.aborted;){const D=U[A++],N=await o(()=>z(D,C),g);b.set(_t(D),N),j&&!N&&!x&&!d?.aborted&&(!D.z||!await S(D))&&(x=!0,w())}}await Promise.all(Array.from({length:Math.min(r,U.length)},R)),M()}M(),d?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(_t)),C=m&&!p.some(A=>A.z>0&&k.has(_t(Ln(A))));if(await v(p,3,C),x)return{tiles:p.map(()=>null),release(){}};const j=p.filter(A=>A.z>0&&!b.get(_t(A)));j.length&&await v(j.map(Ln),1),M();const U=p.map(A=>{const R=b.get(_t(A))||!A.z?A:Ln(A),D=b.get(_t(R));return D?Ec(A,R,D):null});return{tiles:U,release(){for(const A of U)A?.release()}}}finally{d?.removeEventListener("abort",w);for(const k of b.values())k&&!k.users&&po(k.image);b.clear()}}async function u(h,d){return(await l([h],d)).tiles[0]}return{loadTile:u,loadTiles:l}}const Vc=Lc({urlFor:({path:e})=>Fi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),un=256;function Vn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Nc(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:i}}function Tc(e,t,i,n=.35){const r=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let f=1;f<i-1;f++)for(let c=1;c<t-1;c++){const o=f*a+c*4;for(let l=0;l<3;l++){const u=o+l;e[u]=s*r[u]-n*(r[u-4]+r[u+4]+r[u-a]+r[u+a])}}return e}function Ha(e,t,i,n,[r,a],s,f=!1){const c=document.createElement("canvas");c.width=e.columns*un,c.height=e.rows*un;try{const o=c.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:m,row:p}=t[d],{bitmap:g,sx:x,sy:y,sw:b,sh:w}=i[n+d];o.drawImage(g,x,y,b,w,m*un,p*un,un,un)}if(f){const d=o.getImageData(0,0,c.width,c.height);Tc(d.data,c.width,c.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new lo(c);s.push(l),l.colorSpace=co,l.flipY=!1;const u=e.west+r,h=e.north+a;return{texture:l,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw c.width=c.height=0,o}}async function Wc({pin:e,offset:t=[0,0],bearing:i=180,signal:n}={}){if(Vn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=Bc({origin:e,offset:t,bearing:i,nearRadius:150,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:f}=Nc(n);let c,o=!1;try{c=await Vc.loadTiles(r.tiles,{signal:n,requireComplete:!0}),Vn(n);const l=Dc(r,c);if(l.mode!=="aerial")return null;const u=Ha(l.nearGrid,l.near,c.tiles,0,a,s,!0),h=Ha(l.farGrid,l.far,c.tiles,l.near.length,a,s);return Vn(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(l){if(Vn(n),l?.name==="AbortError")throw l;return null}finally{c?.release(),o||f()}}const qa=3;function Oc({radius:e=50,w:t,d:i,offset:n=[0,0],bearing:r=180}){if(![e,t,i,r,...n].every(Number.isFinite)||n.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const a=r*Math.PI/180;return{radius:e,inner:e-qa,outer:e+qa,x:t/2,z:i/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function Gc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),n=i?e.near:e,r=i?e.far:e;for(const a of[n,r]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<r.west||n.east>r.east||n.north>r.north||n.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:r}}function Hc(e,{near:t,far:i}){const n=r=>new da(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new Yt(e.x,e.z)},blendGrid:{value:new da(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(i)},blendRange:{value:new Yt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function Nn(e,t,i){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function qc(e,t,i){const n=e.clone(),r=!!i.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+r,n.onBeforeCompile=function(a,s){if(e.onBeforeCompile.call(this,a,s),Object.assign(a.uniforms,i),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Nn(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${r?Na:""}
   `+Nn(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Jn};
    float fade=min(siteFar,eyeFar);
    ${r?`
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
   ${r?Na:""}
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
     ${r?`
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
  `)},n}function Xc({ground:e,group:t,options:i,atlas:n,detail:r,verify:a}){const s=Oc(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Gc(n,s),c=r?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Ze(.49,.72,.49)}}:null,o={...Hc(s,f),...c,...r?.uniforms},l=[],u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:x}of l)p.material===x&&(p===e&&(g.map=x.map),p.material=g),x.dispose()}}function m(p,g){const{material:x}=p;if(Array.isArray(x)||p.isInstancedMesh)throw Error("unsupported surface");const y=qc(x,g,o);l.push({mesh:p,material:x,mat:y})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,g,x,...y){u?.call(this,p,g,x,...y),r.consider(x)}),{restore:d}}catch(p){throw d(),p}}function Yc(e,t,i){const n=e.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const r=new cs(2,2),a=e.getRenderTarget(),s=e.debug,f=s.onShaderError,c=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,i),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=c,s.onShaderError=f,r.dispose()}}function Tn(e=180){const n=Math.PI/180,r=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(r)*a,Math.sin(46.2*n),-Math.cos(r)*a]}}function Kc(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const Wn=new WeakMap;function $c(e,t,i){let n=Wn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=Wc({...i,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:f},Wn.set(e,n)}const r=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==r||Wn.get(e)!==n||(Wn.delete(e),n.controller.abort())}}}function Zc({scene:e,skyScene:t,camera:i,renderer:n,w:r,d:a},s,f){const c=n.domElement;let o,l,u,h,d,m=0;function p(v){!c?.dataset||c.dataset.aerial===v||(c.dataset.aerial=v,c.dispatchEvent(new Event("neo-aerial")))}function g(){d?.dispose(),d=null,o?.release(),o=null}let x;function y(v,k,C,j,U){try{v.nature=uc({...k,w:r,d:a,level:C.level,atlas:U,renderer:n,sun:j,layout:C}),v.nature&&e.add(v.nature.group)}catch{v.nature?.dispose(),v.nature=null}try{const A=ic({...k,nearPoles:v.nature?.poleEnds,w:r,d:a,level:C.level,atlas:U,renderer:n,sun:j});A&&(A.group.name="site-horizon-belt",e.add(A.group),v.horizon=A)}catch{v.horizon=null}}function b(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function w(v,k){b(),!(!v?.data||!k||v.regional||l)&&(x={},y(x,v,k,v.sun))}function M(){b(),++m,Oa(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function z(){M(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const v=o;o=null,v&&queueMicrotask(v.release)}function S(v,k,C){b();const{pin:j,offset:U=[0,0],bearing:A=180,data:R}=v;if(!k||!R||!j||v.regional||!ba(globalThis.location)){z(),w(v,k);return}if(u===v){w(v,k),p("fallback");return}u=null;const D=[j.latitude,j.longitude,...U].join("/"),N=++m;D!==o?.key&&(g(),o=$c(c,D,{pin:j,offset:U,bearing:A})),p("loading"),o.pending.then(W=>{if(N===m){try{if(!W||!ba(globalThis.location)){u=v,g(),w(v,k),p("fallback"),f();return}const V=n.capabilities.getMaxAnisotropy?.()||1;for(const $ of[W.near?.texture,W.far?.texture])$&&$.anisotropy!==V&&($.anisotropy=V,$.needsUpdate=!0);const L={w:r,d:a,bearing:A,offset:U,radius:Kc(R)},_=!v.day||v.day==="now"?Tn(A):v.sun;d?d.updateAtlas?.(W):d=yc(n,W,f,_?.dir?_:Tn(A)),_?.dir&&d.uniforms.scanLight.value.set(..._.dir).normalize(),l={layer:Xc({ground:s,group:k.group,options:L,atlas:W,detail:d,verify:()=>Yc(n,e,i)}),layout:k},y(l,v,k,_,W),k.setAerial(!0,W),Oa(e,L.radius),(!v.day||v.day==="now")&&C(Tn(A)),p("active"),h??=Mc({skyScene:t,renderer:n,wake:f}),h.show(Tn(A),v).catch(()=>h?.pause())}catch{const V=!!l;z(),u=v,V&&C(v.sun),w(v,k),p("fallback")}f()}})}return{pause:M,show:S,showVector:w,dispose:z}}const Dn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Xa={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Jc(e,t){const i=new AbortController,{signal:n}=i,r={url:e,texture:null,dispose(){i.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const c=new mi(f);c.flipY=!1,c.colorSpace=co,c.wrapS=Rn,c.needsUpdate=!0,r.texture=c}).catch(()=>{}),r}const Bo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Qc(e){return()=>(e=e*16807%2147483647)/2147483647}function ef(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new bn(t,128,128,is);return i.wrapS=i.wrapT=Rn,i.generateMipmaps=!0,i.magFilter=Tt,i.minFilter=an,i.needsUpdate=!0,i}const Xs=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function tf({profile:e,weather:t,night:i,season:n,mapped:r,grain:a,haze:s,horizon:f,lightDir:c,join:o}){return new In({side:fs,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:i},cover:{value:e.clouds},lightDir:{value:c},sky:{value:i?new _e(529970):new _e(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Dn.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Xs}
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
      }`})}function nf(e,t,i,n){const r=e.material,a=e.material=r.clone();return a.blending=di,a.blendSrcAlpha=pi,a.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){r.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=t,s.uniforms.siteGrain=i,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=a.map,e.material=r,a.dispose()}}function of({w:e,d:t,h:i,size:n,weather:r,night:a,grain:s,haze:f,time:c}){const o=new pt(new vn(n*14,n*14),new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:c,height:{value:i},size:{value:n},halfSize:{value:new Yt(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Xs}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function af({size:e,w:t,d:i,h:n,weather:r,random:a,time:s,renderer:f,night:c}){const o=r==="snow",l=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*l*3);for(let g=0;g<u;g++){const x=g*l*3;h[x]=a()-.5,h[x+1]=a(),h[x+2]=a()-.5,o||h.copyWithin(x+3,x,x+3)}const d=new Ct;d.setAttribute("position",new yn(h,3));const m=new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:c},size:{value:e},room:{value:new Ze(t/2+.35,n+.45,i/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new gi(d,m):new vi(d,m);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,i/2),p.renderOrder=6,p.frustumCulled=!1,p}function sf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const r=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+r*Math.cos(a)),f=Math.round(48+r*Math.sin(a)),c=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||t.set([c,c,c,255],((f+o)*96+s+l)*4)}const i=new bn(t,96,96);return i.generateMipmaps=!0,i.magFilter=Tt,i.minFilter=an,i.needsUpdate=!0,i}function rf({group:e,w:t,d:i,size:n,season:r,random:a,weather:s},f,c){const o=us.clamp(n*.5,10,19)+6.5,l=r===Dn.winter;for(const u of[-1,0,1]){const h=new wn;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?i/2:i+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?i:t)+o*1.4,m=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new dn(new Eo(.64,1,1,6),new nn({color:6508610}),m*9),g=new dn(new Eo(1,1,.085,16),new nn({color:s==="snow"?14213869:6577746}),m),x=new dn(new vn,new nn({map:c,alphaTest:.43,side:sn}),m*99),y=new dn(new vn(5,5),new In({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);y.renderOrder=2,h.add(p,g,x,y);const b=new aa,w=new Ze(0,1,0),M=new _e,z=(S,v,k,C)=>{const j=k.clone().sub(v);b.position.lerpVectors(v,k,.5),b.scale.set(C,j.length(),C),b.quaternion.setFromUnitVectors(w,j.normalize()),b.updateMatrix(),p.setMatrixAt(S,b.matrix)};for(let S=0;S<m;S++){const v=d*((S+.38+a()*.24)/m-.5),k=a()*3.1,C=3.9+a()*2.7,j=new Ze(v,0,k),U=r.leaves[(S+u+1)%r.leaves.length];b.position.set(v,.043,k),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),g.setMatrixAt(S,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),y.setMatrixAt(S,b.matrix),z(9*S,j,new Ze(v,C*.93,k),C*.018);for(let A=0;A<9;A++){const R=A*2.4+v,D=.45+A*.062,N=C*(l?(1-D)*.29:(1-D)*.41),W=new Ze(v+N*Math.cos(R),C*D,k+N*Math.sin(R));A<8&&z(9*S+A+1,new Ze(v,C*(D-.21),k),W,C*.006);for(let V=0;V<11;V++){b.position.copy(W),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,V*1.76,a()-.5);const L=C*(.19+a()*.13)*(l?1.3-D*.84:1);b.scale.set(L,L*(l?.75:1),1),b.updateMatrix();const _=S*99+A*11+V;x.setMatrixAt(_,b.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+D*.31),s==="snow"&&M.lerp(new _e(15134450),V%3===0?.47:.12),x.setColorAt(_,M)}}}}}function lf({scene:e,skyScene:t,camera:i,renderer:n,w:r,d:a,h:s,sun:f,sunRoof:c}){const o=e.userData.__neoBounds?.topH||s||4,l=Math.max(r,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let g=null,x=0,y=null;function b(){y?.dispose(),y=null}function w(){if(!g)return;const{group:S,sky:v,original:k,lights:C,grain:j,foliage:U}=g;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),m&&(m.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:A,color:R,intensity:D}of C)A.color.copy(R),A.intensity=D;S.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),v?.dispose(),j.value.dispose(),U?.dispose(),g=null}function M(S){if(!g)return!1;const{animated:v,original:k,sky:C,sides:j}=g,U=y?.texture,A=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),i){const R=i.position,D=R.x-r/2,N=R.z-a/2,W=Math.hypot(D,R.y-o*.4,N);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(R.y)/(l*5.75))),n&&g.darkMap){const V=us.smoothstep(W/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*V)}e.fog.near=Math.max(l*.06,W-l*.89),e.fog.far=e.fog.near+g.range*Math.max(l,g.minSpan);for(const{line:V,side:L}of j)V.visible=R.y>o+9||(L?L*D:N)<Math.hypot(D,N)*.25}if(v){const R=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(R-x)/1e3)),x=R}return v||!!A}function z(S){if(w(),!S){y&&queueMicrotask(()=>{g||b()});return}const{weather:v="clear",night:k=!1,mapped:C=!1}=S,j=Object.hasOwn(Bo,v)?Bo[v]:Bo.clear,U=Object.hasOwn(Dn,S.season)?Dn[S.season]:Dn.summer,A=Qc(32873),R=(v==="rain"||v==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,D={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:m?.opacity,exposure:n?.toneMappingExposure},N=[f,c].filter(Boolean).map(ae=>({light:ae,color:ae.color.clone(),intensity:ae.intensity})),W=f?f.position.clone().sub(f.target.position).normalize():new Ze(.5,.8,-.3).normalize(),V=new wn,L=[];V.name="site-atmosphere";const _={value:ef(A)},X={value:new _e(vs(v,k))},$=X.value.clone();if(!C&&v!=="fog"){const ae=k?v==="snow"?6385798:2635592:v==="rain"?5002847:v==="snow"?14017002:9145999;$.lerp(new _e(ae),.89)}const de={value:0};!C&&v!=="fog"&&u&&d?.isMeshBasicMaterial&&i&&(D.resetPaving=nf(h,de,_,v==="snow"));const he={size:l,w:r,d:a,h:o,season:U,profile:j,weather:v,night:k,mapped:C,group:V,renderer:n,random:A,time:p,grain:_,haze:X,horizon:$,lightDir:W,join:de},ue=u?tf(he):null,ye=ue&&!k&&!C&&v!=="fog"&&v!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Xa,S.season)?Xa[S.season]:null;(y?.url||null)!==ye&&(b(),ye&&(y=Jc(ye,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const we=C||ye?null:sf(A),ce=S.data?.distantBuildings?.length?v==="clear"?91:104:42;g={original:D,group:V,sky:ue,mapped:C,darkMap:k&&C,grain:_,foliage:we,lights:N,sides:L,join:de,range:j.range,animated:R,minSpan:v==="fog"?10:C?ce:17},u&&(u.material=ue),e.fog=new hi($,0,l*j.range),n&&(n.toneMappingExposure=D.exposure*(k?.205:v==="rain"?.73:1)),g.relight=()=>{f&&W.copy(f.position).sub(f.target.position).normalize();for(const{light:ae}of N)ae.intensity*=k?.52:j.sunlight,ae.color.lerp(new _e(k?9418736:U.sun),k?1:.55)},g.relight(),d&&h.material.color.multiply(new _e(k?11780828:v==="rain"?7702166:v==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:j.sunlight),we&&rf(he,L,we);const Be=[];if(k){const ae=Math.max(9,Math.min(35,l*.86)),O=new pa(16766639,ae*ae*3.42,ae*3.6,2);O.position.set(r*.72,o*1.45,-ae);const ie=new pa(9812976,ae*ae*1.9,ae*3.6,2);ie.position.set(-ae*1.1,o*1.55,a*.91),C&&(O.position.set(r*.76+ae*.25,o*1.6,-ae*.8),ie.position.set(-ae*.76,o*1.68,a+ae*.63),O.intensity*=1.58,ie.intensity*=2.12),Be.push(O,ie),V.add(O,ie)}C&&(D.resetPaving=kc(e,n,v,k,Be)),(v==="rain"||v==="snow")&&V.add(of(he)),(v==="rain"||v==="snow")&&V.add(af(he)),V.traverse(ae=>{ae.userData.siteBackdrop=!0,ae.userData.__noGtao=!0}),e.add(V),x=performance.now(),M(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),b()}}}function Ys(e,t,i,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const r=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>r(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],m=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((m[0]-h)*(p[0]-h)+(m[1]-d)*(p[1]-d))>f*a[u]*a[(u+3)%4])return null}const c=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,l=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:c,rise:Math.min(o,i*(t>=9?.3:.28),a[c]*l)}}function Ya(e,t,i){let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,f]=e[r],[c,o]=e[a];f>i!=o>i&&t<(c-s)*(i-f)/(o-f)+s&&(n=!n)}return n}function cf({points:e,holes:t=[]},i){let n=1/0,r=-1/0,a=1/0,s=-1/0;for(const[w,M]of e)n=Math.min(n,w),r=Math.max(r,w),a=Math.min(a,M),s=Math.max(s,M);let f=0,c=0,o=0,l=0,u=0,h=0,d=0,m=0,p=0,g=0,x=0,y=0,b;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=n+(r-n)*w/8,S=a+(s-a)*M/8;if(!Ya(e,z,S)||t.some(A=>Ya(A,z,S)))continue;u++;const v=w>=3&&w<=5&&M>=3&&M<=5;v&&h++;const k=i(z,S);if(!k)continue;const[C,j,U]=k;if(!(Math.max(C,j,U)<38)){if(j>C*1.2&&j>U*1.2){v&&d++,m++,p+=C,g+=j,x+=U,y+=C*C+j*j+U*U,ArrayBuffer.isView(k)&&(b??=new Map,b.has(k.buffer)||b.set(k.buffer,new Set),b.get(k.buffer).add(k.byteOffset));continue}c+=C,o+=j,l+=U,f++}}if(m>=16&&m>=.82*u&&h>=4&&d>=.75*h&&(!b||[...b.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=x/m;if(y/m-w*w-M*M-z*z<=432)return new _e().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new _e().setRGB(c/(255*f),o/(255*f),l/(255*f),"srgb")}function Ka(e){if(!e)return null;try{return ff(e)}catch{return null}}function ff({texture:e,west:t,east:i,north:n,south:r}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(c,o)=>{const l=Math.floor((c-t)*512/(i-t)),u=Math.floor((n-o)*512/(n-r)),h=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function uf(e,t){let i;if(t){const n=Ka(t.near),r=Ka(t.far);(n||r)&&(i=(a,s)=>n?.(a,s)??r?.(a,s))}for(const n of e){if(n.far)continue;const r=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:s,end:f,original:c}=a.roof,o=i&&cf(s,i),l=o?c.clone().lerp(o,.87):c;for(let u=a.start;u<f;u++)r.setXYZ(u,l.r,l.g,l.b)}r.needsUpdate=!0}}function hf([e,t,i,n],r,a,s){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),c=(f(e,t)+f(n,i))/2,o=Math.min(8,Math.max(1,Math.round(c/7))),l=Math.max(1,Math.round((f(e,n)+f(t,i))/3)),u=8,h=(m,p,g,x,y)=>[m[0]+g*(p[0]-m[0]),m[1]+x,m[2]+g*(p[2]-m[2]),y,g*o,-3,m[6]],d=[];for(let m=0;m<o;m++){const p=(m+.5)/o,g=h(e,t,p,0,0),x=h(n,i,p,0,l);let y,b;for(let w=0;w<=u;w++){const M=(m+w/u)/o,z=r*(1-(2*w/u-1)**2),S=h(e,t,M,z,0),v=h(n,i,M,z,l);w&&(a(y,S,v,b),d.push([y,g,S],[b,v,x])),y=S,b=v}}s(d)}function df(e,t,i,n){const r=[],a=new Set;if(!t?.length)return a;for(const s of e){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const c=Ys(f,De.greenhouse,s.height,!0);if(!c)continue;const[o,l]=f[c.i],[u,h]=f[(c.i+1)%4],[d,m]=f[(c.i+3)%4],[p,g]=f[(c.i+2)%4],x=(Math.hypot(u-o,h-l)+Math.hypot(p-d,g-m))/2,y=(d-o+p-u)/2,b=(m-l+g-h)/2,w=Math.hypot(y,b);if(x<4||x>10||w<16||w<2.8*x||i?.some(S=>f.some(v=>Ge(S,v,!0)===0))||Us(s,s.height,t)!==De.barn)continue;const[M,z]=f.reduce(([S,v],[k,C])=>[S+k/4,v+C/4],[0,0]);r.push({block:s,cx:M,cy:z,w:x,l:w,dx:y/w,dy:b/w})}for(const s of r){let f,c;for(const o of r){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const l=o.cx-s.cx,u=o.cy-s.cy,h=l*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(l*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:c=o)}if(f&&c)for(const o of[f,s,c])a.add(o.block)}return a}function pf(e,t){let i=1/0,n;for(let r=0;r<e.length;r++){const a=e.at(r-1),s=e[r],f=s[0]-a[0],c=s[1]-a[1],o=Math.hypot(f,c);if(o<3)continue;const l=-c/o,u=f/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,m=p=>{p<i&&(i=p,n={a,b:s,i:r,x:h,z:d,nx:l,nz:u,width:o})};m(200-Math.min(o,100));for(const[p,g,x,y,b]of t){if(Math.abs(h-p)>80+Math.abs(x)||Math.abs(d-g)>80+Math.abs(y))continue;const w=Math.min(1,Math.max(0,((h-p)*x+(d-g)*y)*b)),M=p+w*x-h,z=g+w*y-d,S=Math.hypot(M,z),v=(l*M+u*z)/S;S<70&&v>.45&&m(S+14*(1-v)-Math.min(20,o)*.28)}}return n}function mf(e,t){const i=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const r=n.points.map(t);for(let a=1;a<r.length;a++){const[s,f]=r[a-1],c=r[a][0]-s,o=r[a][1]-f,l=c*c+o*o;if(l>.01&&i.push([s,f,c,o,1/l]),i.length>=1200)return i}}return i}const at=[255,255,255],On=[32,34,39],$a=[102,46,145],gf=[155,203,58],en=[11,66,130],Et=[255,194,23],vf=[0,109,86],Do=[203,39,47],xf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,at,$a,1.05,[[0,.16,$a],[.84,.16,gf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],at,1.02,[[0,.1,en],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,at,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,vf],[.67,.26,Do]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,On,Et,1,[[.89,.11,Et]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Et,en,1.08,[[0,.15,en],[.85,.15,en]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Do,at,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Et,at,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,en,at,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,On,Et,1,[[.86,.14,Et]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],at,1,[[.88,.12,Do]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,On,Et,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,On,at,1.08,[[.93,.07,Et]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],at,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],at,1.12,[[0,.12,Et]],"left"],["bank",/^신한은행/,[18,75,173],at,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],at,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],at,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,at,en,1,[[0,.085,en]],"center"]],Za=e=>"rgb("+e.join(",")+")";function bf(e,t){for(const[i,n,r,a,s,f,c]of xf){if(t!==i&&!(t==="store"&&i==="convenience"))continue;const o=n.exec(e);if(!o)continue;const l=e.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:r,letter:a,height:s,stripes:f,layout:c}}}function yf(e,t,i,n){const{title:r,branch:a,board:s,letter:f,stripes:c,layout:o}=t,l=(p,g,x,y,b)=>{e.fillStyle=Za(p),e.fillRect(g,x,y,b)};l(s,0,0,i,n);for(const[p,g,x]of c)l(x,0,n*p,i,n*g);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,m=u?i*.08:a?i*.36:i*.5;h&&l(at,.08*i,0,.84*i,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=Za(f),e.fillText(r,m,n*.51,i*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,i*.89,n*.54,i*.245))}function Ja(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function wf({a:e,b:t,nx:i,nz:n,height:r,levels:a,base:s=0,owner:f,shops:c,project:o},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=r/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const m of c){const{name:p,kind:g,floor:x=1}=m;if(!Number.isInteger(x)||x<1||x>a||typeof p!="string"||!p.trim())continue;d.has(x)||d.set(x,new Map);let y=1/0;if(o&&m.point?.every(Number.isFinite)){const[b,w]=o(m.point);y=(b-e[0])*n-(w-e[1])*i}d.get(x).set(p,{name:p,kind:g,along:y})}for(const[m,p]of d){const g=m>1,x=.86*u/p.size;let y=0;const b=[...p.values()];o&&b.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of b){const z=g?null:bf(w,M),S=g?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),v=s+(g?(m-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(y+++.5)/p.size;l.push({profile:z,owner:f,name:w,kind:M,glass:g,nx:i,nz:n,y:v,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+i*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function Mf(e,{profile:t,name:i,kind:n,glass:r,w:a,h:s},f,c,o,l){if(e.save(),e.translate(f,c),e.scale(o/a,l/s),t){yf(e,t,a,s),e.restore();return}const u=!r&&/pharmacy|약국/.test(n)&&a>2*s?s:0;r||(e.fillStyle=Ja(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=Ja(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",r&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(i,d,s/2,h)),e.fillText(i,d,s/2,h),e.restore()}const Gn=()=>{};function kf(e,t){if(!globalThis.document||!t?.length)return Gn;const i=[];for(const b of t)b.shops?.length&&wf(b,i);if(!i.length)return Gn;const n=document.createElement("canvas"),r=Math.ceil(Math.sqrt(i.length/6)),a=Math.ceil(i.length/r),s=Math.min(768,Math.floor(2048/r)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Gn;n.width=r*s,n.height=a*f;const c=n.getContext("2d");if(!c)return Gn;c.textAlign="center",c.textBaseline="middle";const o=[],l=[],u=[];i.forEach((b,w)=>{const{x:M,y:z,z:S,nx:v,nz:k,w:C,h:j}=b,U=w%r*s+3,A=Math.floor(w/r)*f+3;Mf(c,b,U,A,s-6,f-6);for(const[D,N]of[[0,0],[1,0],[1,1],[0,1]]){const W=(D-.5)*C;o.push(M+k*W,z+(N-.5)*j,S-v*W),l.push((U+(e.scale.x<0?1-D:D)*(s-6))/n.width,1-(A+(1-N)*(f-6))/n.height)}const R=w*4;u.push(R,R+1,R+2,R,R+2,R+3)});const h=new Ct;h.setAttribute("position",new Ye(o,3)),h.setAttribute("uv",new Ye(l,2)),h.setIndex(u);const d=new lo(n);d.colorSpace=co,d.anisotropy=4;const m=new na({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new pt(h,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function x(){if(g)return;let b=0;const w=h.index;for(let M=0;M<i.length;M++)i[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),b),b+=6);w.needsUpdate=!0,h.setDrawRange(0,b),p.visible=b>0}x();function y(){g||(g=!0,e.remove(p),h.dispose(),m.dispose(),d.dispose())}return y.sync=x,y}function Sf(e,t,i,n,r,a,s){const f=r-i,c=s-n;let[o,l]=e.at(-1);for(const[u,h]of e){const d=u-o,m=h-l,p=f*m-c*d;if(Math.abs(p)>1e-8){const g=((o-i)*m-(l-n)*d)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const x=((o-i)*c-(l-n)*f)/p;if(x>=0&&x<=1)return!0}}o=u,l=h}return!1}function Qa({mesh:e,parts:t},i,n,r,a,s){let f=!1,c=0;for(const h of t){const d=s||!i.some(([m,p])=>h.rings.some(g=>Sf(g,h.H,m,p,n,r,a)));d&&c++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=c>0,!c)return!0;const o=e.geometry;if(c===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new yn(d,1).setUsage(xi))}const l=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)l.array[u++]=d;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const es=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function zf(e){const t=new Map,i=[];function n(r,a,s){const f=r,c=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),l=a==="raemian2021"?384:128;o.width=c?l:512,o.height=c?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),c&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(r).width));u.font="bold "+h+"px sans-serif",u.fillText(r,0,0);const d=new lo(o);d.colorSpace=co,d.anisotropy=4;const m=new na({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),es.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*g,y=p.naturalHeight*g;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-x/2,-y/2,x,y),c){const b=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=a,d.needsUpdate=!0,e?.()},p.src=es.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(r,a,s,f,c,o,l,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,l);if(so(d)<6)return;const m=h?.mark,p=n(s,m,h?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,y=u*(h?.signHeight??.78),b=Math.min(d*(2-2*x-.09),g===4?2.3:m?7.6:9.6,(u-y-.55)*2/g);if(b<=0)return;const w=new pt(new vn(b,b*g),p);w.name="단지 외벽 · "+s,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+o*x-l*.07/d,y+(a.base||0),c+l*x+o*.07/d),w.rotation.y=-Math.atan2(l,o),w.scale.x=-1,i.push({owner:a,mesh:w}),r.add(w)},show(r){for(const{mesh:a,owner:s}of i)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const Cf=900,Hn=.72,ts=12;function Af(e){const t=e.length,i=e.map(([f,c],o)=>{const[l,u]=e[(o+1)%t],h=Math.hypot(l-f,u-c);return{x:f,z:c,l:h,dx:(l-f)/h,dz:(u-c)/h}});let n=1/0,r=1;const a=[];for(let f=0;f<t;f++){const c=i.at(f-1),o=i[f],l=1+c.dx*o.dx+c.dz*o.dz;if(l<.22)return null;const u=(c.dz+o.dz)/l,h=-(c.dx+o.dx)/l;r=Math.max(r,Math.hypot(u,h)),a.push([u,h]);for(const d of i){if(d===c||d===o)continue;const m=o.x-d.x,p=o.z-d.z,g=Math.max(0,Math.min(d.l,m*d.dx+p*d.dz));n=Math.min(n,Math.hypot(m-g*d.dx,p-g*d.dz))}}const s=Math.min(.26,.41*n/r);return s>=.075?{edges:i,inner:a.map(([f,c],o)=>[i[o].x+s*f,i[o].z+s*c])}:null}function jf(e){const t=e.reduce((s,f)=>s+f.x,0)/e.length,i=e.reduce((s,f)=>s+f.z,0)/e.length;let n=null,r=-1/0;function a(s,f){let c=!1,o=1/0;for(const u of e){const h=s-u.x,d=f-u.z,m=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-m*u.dx,d-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(c=!c)}const l=Math.min(o,6)-.06*Math.hypot(s-t,f-i);c&&o>4.16&&l>r+1e-6&&(r=l,n=[s,f])}a(t,i);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function Uf({ring:e,H:t,U:i,V:n,shell:r,roof:a,quad:s,budget:f}){const c=e.length,o=2*c;if(c>36||o>f)return null;const l=Af(e);if(!l)return null;const{inner:u,edges:h}=l,d=a.clone().multiplyScalar(.52),m=r.clone().multiplyScalar(1.09),p=([v,k])=>{const C=v-e[0][0],j=k-e[0][1];return[v,t+Hn,k,(C*i+j*n)/4,(-C*n+j*i)/4,-1]},g=([v,k],C)=>[v,t+C,k];for(let v=0,k=c-1;v<c;k=v++)s(p(e[k]),p(e[v]),p(u[v]),p(u[k]),m),s(g(u[v],0),g(u[k],0),g(u[k],Hn),g(u[v],Hn),d);const x={rise:Hn,quads:o};if(t<24||f-o<ts)return x;const y=jf(h);if(!y)return x;const b=(v,k,C,j=!1)=>[y[0]+v*i-k*n,t+C,y[1]+v*n+k*i,v/3,k/3,j?-1:0],w=(v,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,U])=>b(j*(2.45+k),U*(1.65+k),v,C)),M=w(.035,0),z=w(1.93,0),S=w(2.12,.09);s(...w(.035,.29),d);for(let v=0,k=3;v<4;k=v++)s(M[k],M[v],z[v],z[k],r),s(z[k],z[v],S[v],S[k],d);s(...w(2.12,.09,!0),m);for(const v of[-1.68,1.68])s(b(-1.5,v,.93),b(-.1,v,.93),b(-.1,v,1.52),b(-1.5,v,1.52),d);return x.quads+=ts,x}const Ks=new Set(["trunk","primary","secondary","tertiary"]),Pf=new Set(["minor","residential","unclassified","service"]),Bf=new Set(["minor","residential","unclassified"]),Df=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),Rf=new Set(["school","university","college","kindergarten","civic","government","public"]),If=new Set(["school","kindergarten","hospital","civic"]),Ff=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,mo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Nt=e=>!!e&&e!=="no"&&e!=="0",go=e=>Nt(e.bridge)||Nt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function _f(e){const t=Ks.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Nt(e.motorroad);return(t||Pf.has(e.roadClass))&&!Nt(e.ramp)&&!Nt(e.motorroad)&&!go(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ns(e){return!e?.roadClass||Nt(e.ramp)||Nt(e.motorroad)||go(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Ks.has(e.roadClass)&&!Bf.has(e.roadClass)?!1:Es(e).centerline}function Ef(e){return Df.has(e?.roadClass)&&!Nt(e.ramp)&&!Nt(e.motorroad)&&!go(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Lf(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||go(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(mo))return;const n=i.map(t),[r,a]=n[0],[s,f]=n.at(-1),c=Math.hypot(s-r,f-a);if(!Number.isFinite(c)||c<2||c>74)return;const o=(s-r)/c,l=(f-a)/c;let u=0;for(const[h,d]of n){const m=(h-r)*o+(d-a)*l;if(m<u-.06||Math.abs((h-r)*l-(d-a)*o)>.62)return;u=m}return{x:r,z:a,dx:o,dz:l,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function ea(e,t,i=_f){const n=[];for(const r of e.roads){if(!r||!i(r)||!Array.isArray(r.points)||r.points.length<2)continue;if(n.length+r.points.length>6144)return[];if(!r.points.every(mo))continue;const a=r.points.map(t),s=r.width/2,f=Is(a,s+.45),c=[];let o=0;for(let l=1;l<a.length;l++){const[u,h]=a[l-1],[d,m]=a[l],p=Math.hypot(d-u,m-h);if(!Number.isFinite(p)||p<.01)continue;const g=(d-u)/p,x=(m-h)/p,y={x:u,z:h,dx:g,dz:x,len:p,start:o,r:s,line:r,edges:c,p:f[l-1],q:f[l]};c.push(y),n.push(y),o+=p}}return n}function Vf(e,t){const i=[];for(const n of t){const r=n.dz*e.dx-n.dx*e.dz;if(Math.abs(r)<.86)continue;const a=e.x-n.x,s=e.z-n.z,f=(s*e.dx-a*e.dz)/r;if(f<-.001||f>n.len+.001)continue;const c=(s*n.dx-a*n.dz)/r,o=c*Math.abs(r),l=(e.length-c)*Math.abs(r);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(i.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(i.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(r>0?o:l)-.12),m=Math.min(h,(r>0?l:o)-.12);m-d<2||i.push({e:n,at:u,s:c,lo:d,hi:m,skew:(n.dx*e.dx+n.dz*e.dz)/r})}return i.sort((n,r)=>n.s-r.s),i.some((n,r)=>r&&n.s-i[r-1].s<n.e.r+i[r-1].e.r-.1)?[]:i}function $s(e,{e:t,at:i,lo:n,hi:r,skew:a},s,f,c){const o=Math.min(e.half,t.r*.88),l=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((r-n)/.92)),h=(r-n)/u,d=e.kind===1?0:.245*h,m=[];let p=1/0,g=-1/0;for(let x=0;x<u;x++){const y=n+x*h+d,b=n+(x+1)*h-d,w=i+(y+b)*a*.5,M=e.kind===1?(b-y)*a*.5:0;for(const[z,S]of l){const v=w+z,k=w+S,C=v-Math.abs(M),j=k+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=j)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=c)return;const A=(D,N)=>{const W=Math.min(1,Math.max(0,(D-U.start)/U.len)),V=(U.p?.[0]??U.dz)*(1-W)+(U.q?.[0]??U.dz)*W,L=(U.p?.[1]??-U.dx)*(1-W)+(U.q?.[1]??-U.dx)*W;return[U.x+U.dx*U.len*W+N*V,.132,U.z+U.dz*U.len*W+N*L]},R=[A(v+M,b),A(v-M,y),A(k-M,y),A(k+M,b)];if(![0,2].some(D=>R.every(N=>N[D]>(D===0?s:f)/2+.35)||R.every(N=>N[D]<-(D===0?s:f)/2-.35)))return;m.push(R)}}}return m.length?{pieces:m,start:p,end:g}:null}function Ro(e,t,i){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(i-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-i)**2}function os(e,t){if(!Array.isArray(e)||e.length<3||!e.every(mo))return null;let i=0,n=0;for(const r of e){const[a,s]=t(r);i+=a,n+=s}return[i/e.length,n/e.length]}function Nf(e,t,i,n,r,a,s,f,c){const o=ea(e,t,ns);if(!o.length||s.length>=f)return;const l=ea(e,t,Ef),u=new Map;for(const y of o)u.has(y.line)||u.set(y.line,{line:y.line,edges:y.edges,total:y.edges.at(-1).start+y.edges.at(-1).len});const h=[...u.values()];function d(y,b,w){if(s.length>=f||b<2.4||b>y.total-2.4)return!1;const M=r.get(y.line)||[];if(M.some(([X,$])=>b>X-w&&b<$+w))return!1;const z=y.edges.find(X=>b>=X.start&&b<=X.start+X.len);if(!z||z.r<2.75)return!1;const S=b-z.start,v=z.x+z.dx*S,k=z.z+z.dz*S;if(c.some(X=>{const $=Math.hypot(X[0]-v,X[1]-k),de=X.length>=4?Math.abs(X[2]*z.dx+X[3]*z.dz)>.7:!0;return $<(de?10.5:4.8)}))return!1;const C=-z.dz,j=z.dx,U=z.r+1.2,A=v-C*U,R=k-j*U,D=v+C*U,N=k+j*U;if(ia([A,R],[D,N],i/2+.45,n/2+.45))return!1;for(const X of l){if(X.line===y.line)continue;const $=(X.r+1.05)**2;if(Ro(X,v,k)<$||Ro(X,v-C*(z.r*.7),k-j*(z.r*.7))<$||Ro(X,v+C*(z.r*.7),k+j*(z.r*.7))<$)return!1}const W={x:A,z:R,dx:C,dz:j,length:U*2,kind:2,half:1.65},V=z.r-.42;if(V*2<2)return!1;const L={e:z,at:b,s:U,lo:-V,hi:V,skew:0},_=$s(W,L,i,n,f-s.length);return!_||M.some(([X,$])=>X<_.end+.1&&$>_.start-.1)?!1:(M.push([_.start-.1,_.end+.1]),r.set(y.line,M),c.push([v,k,z.dx,z.dz]),a&&Ms(a,W,L),s.push(..._.pieces),!0)}function m(y,b,w){let M=1/0,z=0;for(const S of y.edges){const v=Math.max(0,Math.min(S.len,(b-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*v-b)**2+(S.z+S.dz*v-w)**2;k<M&&(M=k,z=S.start+v)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const y of[...e.buildings||[],...e.extra||[]]){if(!Rf.has(y?.building))continue;const b=os(y.points,t);b&&p.push(b)}for(const y of e.places||[])mo(y?.point)&&(y.category?If.has(y.category):Ff.test(String(y.name||"").trim()))&&p.push(t(y.point));p.sort((y,b)=>y[0]*y[0]+y[1]*y[1]-b[0]*b[0]-b[1]*b[1]);for(const[y,b]of p){if(s.length>=f)break;let w=null,M=null;for(const z of h){const S=m(z,y,b);S.dist<=48&&(!M||S.dist<M.dist)&&(w=z,M=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(d(w,M.station+z,26))break}}const g=[];for(const y of h)for(const b of y.edges)for(const w of l){if(w.line===y.line||!ns(w.line))continue;const M=b.dx*w.dz-b.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const S=w.x-b.x,v=w.z-b.z,k=(S*w.dz-v*w.dx)/M,C=(S*b.dz-v*b.dx)/M;if(k<-w.r*.85||k>b.len+w.r*.85||C<-b.r*.85||C>w.len+b.r*.85)continue;const j=b.start+Math.max(0,Math.min(b.len,k)),U=b.x+b.dx*Math.max(0,Math.min(b.len,k)),A=b.z+b.dz*Math.max(0,Math.min(b.len,k));if(g.some(_=>_.chain===y&&Math.abs(_.at-j)<22))continue;const R=Math.abs(b.dx*w.dx+b.dz*w.dz),D=(w.r+b.r*R)/z+3.4,N=w.start+C,W=w.edges.at(-1).start+w.edges.at(-1).len-N,V=N>b.r+8&&W>b.r+8&&w.edges.every(_=>_.start+_.len<=N-b.r-8||_.start>=N+b.r+8||w.dx*_.dx+w.dz*_.dz>.995),L=b.r>=4.25&&w.r>=3.75&&j>D+8&&y.total-j>D+8&&V;g.push({chain:y,at:j,ix:U,iz:A,setback:D,fourWay:L,d2:U*U+A*A})}g.sort((y,b)=>y.d2-b.d2);for(const y of g){if(s.length>=f)break;const b=[y.at-y.setback,y.at+y.setback].map(M=>{const z=y.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):y.ix,v=z?z.z+z.dz*(M-z.start):y.iz;return{st:M,d2:S*S+v*v}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of b)if(d(y.chain,M,24)&&(w++,!y.fourWay||w>=2))break}const x=[];for(const y of e.buildings||[]){if(!y||y.industrial)continue;const b=os(y.points,t);b&&h.some(w=>m(w,b[0],b[1]).dist<=45)&&x.push(b)}if(x.length>=5){const y=new Uint8Array(x.length),b=[];for(let w=0;w<x.length;w++){if(y[w])continue;const M=[x[w]];y[w]=1;for(let z=w+1;z<x.length;z++)!y[z]&&Math.hypot(x[z][0]-x[w][0],x[z][1]-x[w][1])<=38&&(y[z]=1,M.push(x[z]));if(M.length>=5){const z=M.reduce((v,k)=>v+k[0],0)/M.length,S=M.reduce((v,k)=>v+k[1],0)/M.length;b.push([z,S])}}b.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of b){if(s.length>=f)break;let z=null,S=null;for(const v of h){const k=m(v,w,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=v,S=k)}if(z){for(const v of[0,-6,6,-12,12])if(d(z,S.station+v,38))break}}}}function Tf(e,t,i,n,r=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],c=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=ea(e,t);if(l.length){let u=18e4;const h=new Map;for(const m of e.crossings){const p=Lf(m,t);if(!p)continue;const g=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(ia([p.x,p.z],[g,x],i/2+.35,n/2+.35))continue;const y=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(y)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+x)/2,h.set(y,p))}const d=[...h.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of d.slice(0,192)){if((u-=l.length)<0||f.length>=s)break;for(const p of Vf(m,l)){const g=p.e.line,x=c.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const y=$s(m,p,i,n,s-f.length);if(!y||x.some(([w,M])=>w<y.end+.1&&M>y.start-.1))continue;x.push([y.start-.1,y.end+.1]),c.set(g,x);const b=p.at-p.e.start;o.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),a&&Ms(a,m,p),f.push(...y.pieces)}}}}Nf(e,t,i,n,c,a,f,s,o);for(const[l,u]of c)r.set(l,[...r.get(l)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const Wf=new _e(5398890),Of=new _e(12502728),Io=new _e(3752776),qn=.12,hn=.24,Xn=.31;function Gf(e,t,i,n,r,a=Wf){const s=[];for(const[h,d]of e){const m=s.at(-1);if(!m){s.push({x:h,z:d,along:0});continue}const p=h-m.x,g=d-m.z,x=Math.hypot(p,g);x<.01||(m.n=[g/x,-p/x],s.push({x:h,z:d,along:m.along+x}))}if(s.length<2)return;const f=s.at(-1).along,c=Math.min(1.5,f/3),o=[],l=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],m=s[h-1]?.n||d.n,p=d.n||m,g=m[0]*p[0]+m[1]*p[1];d.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),d.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),o.push([d.x-d.nx*t,d.z-d.nz*t]),l.push([d.x+d.nx*t,d.z+d.nz*t])}r.push({pts:o.concat(l.reverse()),H:hn});for(let h=1;h<s.length;h++){const d=s[h-1],m=s[h],p=m.along-d.along,g=(y,b,w,M=0,z=0)=>{const S=(y-d.along)/p,v=Math.max(0,Math.min(1,y/c,(f-y)/c));return[d.x+(m.x-d.x)*S+b*(d.nx+(m.nx-d.nx)*S),w===0?0:qn+(w-qn)*v,d.z+(m.z-d.z)*S+b*(d.nz+(m.nz-d.nz)*S),b,y,M,z]},x=y=>n(g(y,-u,qn),g(y,u,qn),g(y,u,0),g(y,-u,0),Io);h===1&&x(0),h===s.length-1&&x(f);for(const[y,b,w]of Rs(i,d.along,p)){let M=d.along+y*p;const z=d.along+b*p;for(const S of[c,f-c,z])if(!(S<=M||S>z)){n(g(M,t,hn,t,w),g(M,-t,hn,t,w),g(S,-t,hn,t,w),g(S,t,hn,t,w),a);for(const v of[-1,1]){const k=(C,j,U,A,R)=>n(g(M,C*v,j),g(S,C*v,j),g(S,U*v,A),g(M,U*v,A),R);k(t,hn,t+.12,Xn,Io),k(t+.12,Xn,u,Xn,Of),k(u,Xn,u,0,Io)}M=S}}}}const Hf=`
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
`;function qf(){const e=new nn({side:sn}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=n=>{t.value=+(n==="rain"),i.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:i}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Hf)},e}function Xf(e,t,i){if(!e.length)return null;const n=[],r=[];let a=0,s=0;function f(h,d,m){for(const p of[h,d,m])n.push(p[0],p[1],p[2]),r.push(p[3],p[4],p[5],p[6])}function c(h,d,m,p){f(h,d,m),f(m,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:m,kind:p,height:g,agri:x,stone:y,residential:b,dropA:w,dropB:M,side:z,normalA:S,normalB:v,bands:k,backLimit:C}of e){let ue=function(O,ie,E,se,G,ve){const Re=Ue=>[[-E,se],[-E,G],[E,G],[E,se]].map(([Y,te])=>{const H=he(Ue,Y,te);return H[6]=ve,H}),ke=Re(O),Me=Re(ie);for(let Ue=0;Ue<4;Ue++){const Y=(Ue+1)%4;c(ke[Ue],ke[Y],Me[Y],Me[Ue])}c(...ke),c(...Me.reverse())},ae=function(O){L?L!==2&&c(...O):(c(O[0],O[1],O[3],O[6]),f(O[1],O[2],O[3]),c(O[3],O[4],O[5],O[6]))};const[j,U]=t(h),[A,R]=t(d),D=Math.hypot(A-j,R-U),N=(A-j)/D,W=(R-U)/D,V=m*.5,L=p==="retaining"&&y?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],_=L===2?x?-(g??1.5):g??1.31:V,X=O=>{if(!O)return[-W,N];const ie=t(O);return[ie[0]-o[0],ie[1]-o[1]]},$=X(S),de=X(v),he=(O,ie,E)=>{const se=O/D,G=$[0]*(1-se)+de[0]*se,ve=$[1]*(1-se)+de[1]*se;return[j+N*O+G*ie,E,U+W*O+ve*ie,O,L?E:ie*z,_,L]};if(L?s+=D:a+=D,p==="guardrail"){const O=Math.max(1,Math.ceil(D/5));for(let ie=0;ie<O;ie++)ue(D*ie/O,D*(ie+1)/O,.065,.45,.77,7);for(let ie=.2;ie<D;ie+=2.5)ue(Math.max(0,ie-.065),Math.min(D,ie+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const O=g??2,ie=i?Math.min(1.65,Math.max(1.05,O*.45)):O,E=i?-1.25:-.45,se=Math.max(1,Math.ceil(D/4));for(let G=0;G<se;G++){const ve=D*G/se,Re=D*(G+1)/se;if(y){ue(ve,Re,.24,E,ie,10);continue}ue(ve,Re,.15,E,ie,8),ue(ve,Re,.175,ie,ie+.08,9)}continue}if(p==="block"){const O=g??1.18;if(ue(0,D,.105,0,O,4),ue(0,D,.125,O,O+.06,6),O>=1.3&&D>=2.4){const ie=Math.max(1,Math.round(D/3.2));for(let E=0;E<=ie;E++){const se=.18+(D-.36)*E/ie;ue(se-.16,se+.16,.16,0,O+.12,5),ue(se-.19,se+.19,.19,O+.12,O+.18,6)}}continue}if(b){const O=p==="hedge",ie=g!=null?g-.085:O?1.1:p==="wall"?1.44:1.03;if(ue(0,D,O?.23:.135,0,ie,4),ue(0,D,O?.27:.175,ie,ie+.085,6),g==null&&D>=.5){const E=Math.max(1,Math.round((D-.5)/4.2));for(let se=0;se<=E;se++){const G=.25+(D-.5)*se/E;if(se&&D<1.05)break;ue(G-.206,G+.206,.206,0,ie+.24,5),ue(G-.245,G+.245,.245,ie+.24,ie+.34,6)}}if(!O)continue}const ye=k?.length?Ir(k,D):null,we=O=>{const ie=p==="hedge",E=p==="fence",se=Math.min(1,w?O:1,M?D-O:1);if(!L){const Me=ye?.depth(O)??0,Ue=C??V,Y=Math.min(se,1-Me),te=.126+.144*Y,H=[he(O,(-V-.15)*z,.06),he(O,(-V-.15)*z,te-.022),he(O,(-V-.127)*z,te),he(O,(-V-.025)*z,te),he(O,-V*z,.126+.124*Y),he(O,Ue*z,.126+.124*se),he(O,Ue*z,.06)];if(Me)for(const Se of H)Se[6]=-Me;return H}const G=ie?(b?1.49:.94)+.055*Math.sin((j+U+O)*1.7):g??1.31,ve=ie?(b?.22:V)*(.81+.07*Math.sin(j+3*O+U)):V;if(E)return[he(O,0,0),he(O,0,G)];const Re=b?1.185:0,ke=b?.2:V;return[he(O,-ke,Re),he(O,-ve,G),he(O,ve,G),he(O,ke,Re)]},ce=[0];if(p==="hedge")for(let O=1.6;O<D-.25;O+=1.6)ce.push(O);if(!L){const O=Math.min(1,D/2);w&&ce.push(O),M&&D-O>ce.at(-1)&&ce.push(D-O)}if(ye){ce.push(...ye.rows),ce.sort((O,ie)=>O-ie);for(let O=ce.length-1;O>0;O--)ce[O]-ce[O-1]<.001&&ce.splice(O,1)}ce.push(D);let Be=we(0);S||ae(Be);for(const O of ce.slice(1)){const ie=we(O);for(let E=1;E<ie.length;E++)c(Be[E-1],Be[E],ie[E],ie[E-1]);Be=ie}v||ae(Be)}const l=new Ct;l.setAttribute("position",new Ye(n,3)),l.setAttribute("edge",new Ye(r,4)),i?io(l,i):l.computeVertexNormals();const u=new pt(l,qf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function Yf(e,t,i,n,r,a){const s=e.flat(),f=new Map,c=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(d))return f.get(d);const m=s[u].map((x,y)=>(x+s[h][y])/2);let p=1/0;for(const x of e)p=Math.min(p,Lo(x,m,!0).min);const g=[...m,Math.sqrt(p)];return f.set(d,g),g}function l(u,h,d){for(const[m,p,g]of[u,h,d])n.push(m,i,p),r.push(.07,.117,.102),a.push(g)}for(const[u,h,d]of t){if(s.length>192){l([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const m=o(u,d),p=o(d,h),g=o(h,u);l(c(u),m,g),l(m,c(d),p),l(g,p,c(h)),l(m,p,g)}}function Kf(e,t){e.geometry.setAttribute("bankDistance",new Ye(t,1)),e.material.onBeforeCompile=i=>{i.vertexShader=`attribute float bankDistance; varying vec3 creek;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
creek=vec3(position.xz,bankDistance);`),i.fragmentShader=`varying vec3 creek;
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
      `+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
roughnessFactor=mix(.56,.96,bank);`)}}const Ht=.06,as={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},$f={beach:Ht+.001,estate:Ht-.02,field:Ht-.002,grass:Ht,park:Ht+.002,wood:Ht+.004,water:Ht+.006};function ro([e,t],i){let n=!1;for(let r=0,a=i.length-1;r<i.length;a=r++){const[s,f]=i[a],[c,o]=i[r];f>t!=o>t&&e<s+(c-s)*(t-f)/(o-f)&&(n=!n)}return n}function mn([e,t],i,n,r=!0){for(let a=r?0:1,s=r?i.length-1:0;a<i.length;s=a++){const[f,c]=i[s],o=i[a][0]-f,l=i[a][1]-c,u=Math.max(0,Math.min(1,((e-f)*o+(t-c)*l)/(o*o+l*l||1)));if((e-f-o*u)**2+(t-c-l*u)**2<n*n)return!0}return!1}function Yn(e,{points:t,holes:i},n){return mn(e,t,n)||ro(e,t)&&!i?.some(r=>r?.length>=3&&ro(e,r)&&!mn(e,r,n))}function Kn(e,t,i,n,r,a){if(!i.length)return;const s=new Ct;s.setAttribute("position",new Ye(i,3)),s.setAttribute("color",new Ye(n,3)),s.computeVertexNormals();const f=new oa({vertexColors:!0,roughness:r,side:sn}),c=new pt(s,f);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function Zf(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(r=>Bt(r,a=>a,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const n=r=>Math.round(r*1e6)/1e6;try{return uo.union(...i.map(r=>r.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([r,...a])=>({kind:"park",points:r,holes:a}))}catch{return t}}function Zs([e]){const t=e.map(n=>n[0]),i=e.map(n=>n[1]);return[Math.min(...t),Math.min(...i),Math.max(...t),Math.max(...i)]}function Jf(e,t){const[i,n,r,a]=Zs(e.rings),s=t.filter(({box:[f,c,o,l]})=>f<r&&c<a&&o>i&&l>n);if(!s.length)return[e];try{return uo.difference(e.rings,...s.map(f=>f.rings)).map(([f,...c])=>Bt({points:f,holes:c},o=>o,8192)).filter(Boolean)}catch{return[e]}}function Qf(e,t,i,n){const{rings:r}=e;if(!ho(r[0],i,n,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=i/2+.4,s=n/2+.4;try{return uo.difference(r,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([c,...o])=>Bt({points:c,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Xt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*eu(e,t,i=!1){const n=e.points.map(l=>l[0]),r=e.points.map(l=>l[1]),a=i&&e.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),c=Math.max(...r),o=[];for(let l=Math.floor(Math.min(...n)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...r)/a)*a;u<=c;u+=a){const h=Math.round(l*487+u),d=[l+Xt(h)*2*s-s,u+Xt(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((l,u)=>Xt(l.seed+31)-Xt(u.seed+31));else if(e.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Xt(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function tu({data:e,edges:t=[],bearing:i=0,offset:n=[0,0],w:r,d:a,shore:s,level:f,continuous:c=!1}){const o=new wn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(E=>E?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return o;const u=E=>on(E,i,n),h=[],d=[],m=[],p=[],g=[],x=[],y=[],b=[],w=[],M=[],z=[],S=[],v=[],k=[],C=i*Math.PI/180,j=Math.cos(C),U=Math.sin(C),A=[],R=(e.full?.land||e.land||[]).filter(E=>E.kind==="water"&&E.points?.length),D=Zf(e.land||[]).sort((E,se)=>Ge(E,n,!0)-Ge(se,n,!0)),N=(e.estates||[]).filter(E=>E.points.length<=512).sort((E,se)=>Ge(E,n,!0)-Ge(se,n,!0)).slice(0,20).map(E=>({...E,kind:"estate"})),W=(e.land||[]).filter(E=>E.kind==="field"&&E.points?.length).map(E=>Bt(E,u,2048)).filter(Boolean).map(({rings:E})=>({rings:E,box:Zs(E)}));for(const E of[...D,...(e.land||[]).filter(se=>se.kind!=="park"),...N]){if(s&&E.kind==="beach"||!Object.hasOwn(as,E.kind)||!E.points?.length)continue;const se=Bt(E,u,2048);if(!se)continue;const G=E.kind==="water"&&E.ocean===!0;let ve=Qf(se,G?"ocean":E.kind,r,a);if(G&&y.push(E),c&&E.kind==="wood"&&e.coverGrid?.some(Y=>E.points.every(([te,H])=>te>=Y.west-.01&&te<=Y.east+.01&&H>=Y.south-.01&&H<=Y.north+.01))){ve.length&&A.push(E);continue}if(E.kind==="wood"&&W.length&&(ve=ve.flatMap(Y=>Jf(Y,W))),!ve.length)continue;const Re=E.kind==="water",ke=new _e(E.jimok==="답"?9672540:E.jimok==="과"?9279574:as[E.kind]),Me=$f[E.kind]+(E.kind==="field"&&E.jimok?.003:0),Ue=E.kind==="field"?E.rowNormal??hs(E.points):null;for(const{rings:Y,faces:te}of ve){if(Re&&E.channel){Yf(Y,te,Me,S,v,k);continue}const H=Y.flat();for(const[Se,P,q]of te)for(const ne of[Se,q,P]){const[oe,J]=H[ne];if(G){g.push(oe,Me,J),x.push(n[0]-j*oe-U*J,n[1]+U*oe-j*J);continue}if(E.kind==="beach"){m.push(oe,Me,J),p.push(ke.r,ke.g,ke.b);continue}if(!Re){const re=n[0]-j*oe-U*J,fe=n[1]+U*oe-j*J;d.push(re,fe,E.kind==="estate"?-1:Ue?E.jimok==="답"?3:E.jimok==="과"?4:2:E.kind==="wood"?1:0),h.push(Ue?re*Ue[0]+fe*Ue[1]:0)}(Re?M:b).push(oe,Me,J),(Re?z:w).push(ke.r,ke.g,ke.b)}}(E.kind==="wood"||E.kind==="park"||E.kind==="estate")&&A.push(E)}for(const E of l)A.push(E);const V=()=>{Kn(o,"지도 녹지",b,w,.96);const E=o.getObjectByName("지도 녹지");return E&&E.geometry.setAttribute("cover",new Ye(d,3)),E&&E.geometry.setAttribute("rowPhase",new Ye(h,1)),Ts(o,E)};if(Kn(o,"지도 수면",M,z,.34),Kn(o,"지도 수로",S,v,.56),S.length&&Kf(o.children.at(-1),k),m.length){Kn(o,"지도 해변",m,p,1);const E=o.children.at(-1).material;E.onBeforeCompile=se=>{se.vertexShader=`varying vec2 sandPoint;
`+se.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),se.fragmentShader=`varying vec2 sandPoint;
`+se.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const E=new Ct;E.setAttribute("position",new Ye(g,3)),E.setAttribute("uv",new Ye(x,2));const se=new pt(E,Oi(o,y,s));se.name="지도 바다 · 해안선",se.userData.siteBackdrop=se.userData.__noGtao=!0,o.add(se)}if(!A.length)return V(),o;const L=new Set,_=Yo(),X=Yo(),$=e.full||e,de=t.map(E=>({points:[E.a,E.b],radius:E.width/2})),he=(e.buildings||[]).filter(E=>E.residential&&E.sign&&E.height>=18),ue=[...$.buildings||[],...e.extra||[]],ye=($.land||[]).filter(E=>E.points?.length),we=[...new Set([...ye,...e.land||[]])].filter(E=>E.kind==="field"&&E.points?.length);let ce=0;const Be=!!(c||l.length),ae=Be?220:96;let O=A.filter(E=>E.kind==="wood").length;for(const E of A){const se=E.kind==="estate",G=E.kind==="park",ve=G?48:se?96:ae;let Re=ve;if(E.kind==="wood"&&(Re=L.size+Math.ceil((ve-L.size)/Math.max(1,O)),O--),!(L.size>=Re))for(const{p:ke,seed:Me}of eu(E,n,Be)){if(L.size>=Re)break;const Ue=G?1.68+Xt(Me+2)*1.2:se?1.72+Xt(Me+2)*1.28:1.8+Xt(Me+2)*1.55;if(se){if(ce>=48)break;if(!he.some(H=>{const Se=Ge(H,ke,!0);return Se>16&&Se<361})||ye.some(H=>Yn(ke,H,Ue)))continue}if(L.has(Me)||!ro(ke,E.points)||mn(ke,E.points,Ue)||E.holes?.some(H=>ro(ke,H)||mn(ke,H,Ue))||we.some(H=>Yn(ke,H,Ue))||R.some(H=>Yn(ke,H,Ue))||ue.some(H=>Yn(ke,H,Ue))||de.some(H=>mn(ke,H.points,H.radius+(se?Ue:.4),!1))||$.roads?.some(H=>mn(ke,H.points,Ue+(H.width||5)/2+.5,!1)))continue;const[Y,te]=u(ke);if(!(Math.abs(Y)<r/2+Ue+1&&Math.abs(te)<a/2+Ue+1)){if(L.add(Me),se){ce++;const[H,Se]=ke,P=(q,ne)=>{const oe=H+ne*Ue*Math.cos(q),J=Se+ne*Ue*Math.sin(q),[re,fe]=u([oe,J]);b.push(re,Ht-.008,fe),w.push(.14,.21,.075),d.push(oe,J,-2-ne),h.push(0)};for(let q=0;q<10;q++)P(0,0),P((q+1)*Math.PI/5,1),P(q*Math.PI/5,1)}pl(G||c&&!se?_:X,Y,te,Ue,Me,i*Math.PI/180,E.kind==="wood",f?.(Y,te)??0)}}}const ie=V();return Ko(o,"공원 조경 · 위치 추정",_,ie),Ko(o,"수림 표현 · 위치 추정",X,ie),o}const nu=.076;function ou(e){let t=0,i=1,n=0;for(let r=0,a=e.length-1;r<e.length;a=r++){const s=e[r][0]-e[a][0],f=e[r][1]-e[a][1],c=Math.hypot(s,f);if(c>t){t=c;const o=s<0||s===0&&f<0?-1:1;i=s*o/c,n=f*o/c}}return[i,n]}function ta(e){let t=1/0,i=1/0,n=-1/0,r=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),i=Math.min(i,s),r=Math.max(r,s);return[t,i,n,r]}function au(e,t,i,n,r){const{rings:a}=e,[s,f,c,o]=ta(a[0]),l=[];if(t>0&&i>0&&ho(a[0],t,i,a.slice(1))){const u=t/2+.4,h=i/2+.4;l.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);for(const u of r)u.r<=s||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);if(!l.length)return[e];try{return uo.difference(a,...l).map(([h,...d])=>Bt({points:h,holes:d},m=>m,2048)).filter(Boolean)}catch{return[e]}}const su=`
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
`;function iu(){const e={value:0},t={value:0},i={value:0},n=new oa({color:4671820,roughness:.95,side:sn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=r=>{e.value=+!!r?.night,t.value=+(r?.weather==="rain"),i.value=+(r?.weather==="snow")},n.onBeforeCompile=r=>{Object.assign(r.uniforms,{siteNight:e,siteWet:t,siteSnow:i}),r.vertexShader=`attribute vec4 parking;
varying vec3 sitePos;
varying vec4 vParking;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sitePos=position;
vParking=parking;`),r.fragmentShader=`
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
    `+r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 groundUV=sitePos.xz;
      float pores=hashSite(floor(groundUV*29.));
      float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
      ${su}
    `)},n}function ru({data:e,project:t,w:i=0,d:n=0,level:r}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],f=[];for(const x of s){if(!x?.points?.length||x.size)continue;const y=Bt(x,t,512);if(!y)continue;const[b,w,M,z]=ta(y.rings[0]);f.push({rings:y.rings,l:b-.2,b:w-.2,r:M+.2,t:z+.2})}const c=[],o=[],l=[];let u=0,h=0;const d=new Set;for(const x of a.slice(0,64)){const y=Bt(x,t,2048);if(!y)continue;const b=y.rings[0],w=Math.abs(Kt(b))/2;if(w<28)continue;const[M,z,S,v]=ta(b),k=[Math.round((M+S)*2),Math.round((z+v)*2),Math.round(w/4)].join(":");if(d.has(k))continue;d.add(k);let[C,j]=ou(b),U=-j,A=C,R=1/0,D=-1/0,N=1/0,W=-1/0;for(const[ce,Be]of b){const ae=ce*C+Be*j,O=ce*U+Be*A;R=Math.min(R,ae),D=Math.max(D,ae),N=Math.min(N,O),W=Math.max(W,O)}if(W-N>D-R){[C,j,U,A]=[U,A,-C,-j],R=1/0,D=-1/0,N=1/0,W=-1/0;for(const[ce,Be]of b){const ae=ce*C+Be*j,O=ce*U+Be*A;R=Math.min(R,ae),D=Math.max(D,ae),N=Math.min(N,O),W=Math.max(W,O)}}const V=D-R,L=W-N,_=(R+D)*.5,X=(N+W)*.5,$=Math.max(0,V*.5-1.05),de=Math.max(0,L*.5-1.05),he=L>=13.5&&V>=5.5?2:L>=6.2&&V>=5?1:0,ue=he===2?de:he===1?-de:0,we=au(y,i,n,f,l).filter(ce=>Math.abs(Kt(ce.rings[0]))/2>=18);if(we.length){l.push({rings:y.rings,l:M,b:z,r:S,t:v}),u++;for(const ce of we)h+=Math.abs(Kt(ce.rings[0]))/2;for(const ce of we){const Be=ce.rings.flat();for(const[ae,O,ie]of ce.faces)for(const E of[ae,ie,O]){const[se,G]=Be[E],ve=se*C+G*j-_,Re=se*U+G*A-X;c.push(se,nu,G),o.push(ve,Re,$,ue)}}}}if(!c.length)return null;const m=new Ct;m.setAttribute("position",new Ye(c,3)),m.setAttribute("parking",new Ye(o,4)),r?io(m,r):m.computeVertexNormals();const p=iu(),g=new pt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),g.receiveShadow=!0,g}function lu({data:e,bearing:t=180,offset:i=[0,0],w:n,d:r,terrain:a,connected:s=!1,wake:f}){const c=lc({terrain:a,data:e,bearing:t,offset:i,w:n,d:r,connected:s}),o=new wn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,r/2),o.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=Y=>on(Y,t,i),m=Yl(),p=[],g=zf(f);let x=!1,y=!1;const b=[];function w(){if(g.show(x),y)for(const Y of b)Y.visible=!1}const M=c?.connected?Gi(e,a):null,{visual:z,junctions:S}=Xo(e),v=new Map,k=Tf(z,d,n,r,S,v),C=Ds(z,d,n,r,i,v,a),j=tu({data:z,edges:C,bearing:t,offset:i,w:n,d:r,shore:M,level:c,continuous:!!c?.connected});if(o.add(j),c)for(const Y of j.children)(Y.name==="지도 녹지"||Y.name==="지도 해변"||Y.name==="지도 수로")&&io(Y.geometry,c);const U=ru({data:z,project:d,w:n,d:r,level:c});U&&o.add(U);const A=new Map,R=[],D=new Map;function N(Y){return A.has(Y)||A.set(Y,{pos:[],rgb:[],attr:[]}),A.get(Y)}function W(Y,te,H,Se,P){for(const q of[te,H,Se])Y.pos.push(q[0],q[1],q[2]),Y.attr.push(q[3]||0,q[4]||0,q[5]||0,q[6]||0);for(let q=0;q<3;q++)Y.rgb.push(P.r,P.g,P.b)}function V(Y,te,H,Se,P,q){W(Y,te,H,Se,q),W(Y,Se,P,te,q)}let L=Cf,_=0,X=0,$=0,de=0,he=0;const ue=e.extra?[...e.buildings,...e.extra]:e.buildings,ye=js(e),we=(e.land||[]).filter(Y=>Y.kind==="field"&&Y.points?.length&&["전","답","과"].includes(Y.jimok)),ce=yi(ue,e.shops),Be=df(ue,we,e.industrialZones,ce),ae=mf(e.roads||[],d),O=[],ie=c?.connected?e.distantBuildings:null;let E=0;for(let Y=0;Y<ue.length+(ie?.length||0);Y++){const te=Y>=ue.length,H=te?ie[Y-ue.length]:ue[Y],Se=Bt(H,d);if(!Se)continue;const{rings:P,faces:q}=Se;if(ho(P[0],n,r,P.slice(1))&&(te||H.size||!_i(P,n,r))){!te&&!H.size&&$++;continue}const ne=P[0].reduce(([Le,Ne],[Oe,He])=>[Le+Oe,Ne+He],[0,0]),oe=ce.get(H),J=oe?.length&&!H.residential&&!H.industrial,re=H.estimated&&!H.explicitHeight&&!H.registryHeight&&H.floors&&H.height===H.floors*3,fe=H.building==="house"?2.8:H.building==="greenhouse"?3.1:H.building==="barn"?3.8:H.building==="religious"?4.2:H.building==="school"?3.6:J||H.building==="retail"?3.5:3,B=H.industrial&&H.floors===1&&H.estimated&&!H.registryHeight&&!H.explicitHeight?Math.max(6,H.height):re?fe*H.floors:Math.min(te?650:400,Math.max(2,Number(H.height)||7)),Z=N(te?"skyline":Math.round(Math.atan2(ne[0],ne[1])*12/Math.PI));let K=c?c(ne[0]/P[0].length,ne[1]/P[0].length):0;const T={mesh:{visible:!0},start:Z.pos.length/3,rings:P,H:B+K,base:K};(Z.parts??=[]).push(T),te||D.set(H,T);const ee=P[0],be=ee.reduce((Le,Ne,Oe)=>{const He=ee[(Oe+1)%ee.length];return Math.max(Le,Math.hypot(Ne[0]-He[0],Ne[1]-He[1]))},0),pe=Math.abs(Kt(P[0]))/2,le=!!(e?.industrialZones?.length&&H.points?.length&&e.industrialZones.some(Le=>Ge(Le,H.points[0],!0)===0)),{kind:Ae,seed:ze,pitch:Pe,levels:je,ux:me,uy:Ve,shell:qe,roof:ot,accent:rt,design:lt,hall:st}=Hl(H.points,B,H);T.use=J?De.shop:Lr(H,B,{kind:Ae,levels:je,hall:st,district:ye,area:pe,span:be,inIndustrialZone:le,crops:te?null:we});const Je=T.use===De.barn&&Be.has(H);Je&&(T.use=De.greenhouse);const Ke=!!lt||!!H.levels||!!H.sign&&H.residential===!0&&B>=18,{shell:Q,roof:ge}=Ol(T.use,ze,qe,ot,Ke);T.use===De.other&&H.official&&H.useGroup==="office"&&!Ke&&(T.wallPaint=12);const xe=te?null:pf(P[0],ae);oe&&xe&&!H.industrial&&!H.residential&&O.push({...xe,project:d,base:K,height:B-.23,levels:je,shops:oe,owner:T});const Ee=new _e(Q),Ie=new _e(ge),We=Ee.clone().multiplyScalar(.68),Fe=P.flat(),mt=Ae===4||T.use===De.factory||T.use===De.warehouse||T.use===De.barn,gt=-me*u+Ve*h,vt=-me*h-Ve*u,At=Le=>{const[Ne,Oe]=Fe[Le],He=Ne-Fe[0][0],it=Oe-Fe[0][1];return[Ne,B,Oe,(He*gt+it*vt)/(mt?.72:3.6),(-He*vt+it*gt)/5,mt?-2:-1,ze]},Js=H.estimated!==!1,Qs=[De.house,De.factory,De.warehouse,De.religious,De.greenhouse,De.barn].includes(T.use),Wt=(Je||H.roof!=="flat")&&(Je||H.industrial||H.building||c?.connected&&(st>0||Qs))&&!te&&!H.size&&!H.registryHeight&&!H.explicitHeight&&Js&&P.length===1&&(je<=2||T.use===De.religious&&je<=3)&&Ys(Fe,T.use,B,Je),ca=Wt&&T.use===De.greenhouse&&je===1&&(Je||!H.roof);if(ca){if(c){const Ne=(Oe,He)=>-c(Oe,He);Ne.connected=c.connected;for(let Oe=0;Oe<Fe.length;Oe++)K=Math.max(K,-Ea(Ne,...Fe.at(Oe-1),...Fe[Oe]));T.base=K,T.H=K+B}const Le=[0,1,2,3].map(Ne=>At((Ne+Wt.i)%4));hf(Le,Wt.rise,(...Ne)=>V(Z,...Ne,Ie),Ne=>{T.H+=Wt.rise,T.roof={block:H,end:Z.pos.length/3,original:Ie};for(const Oe of Ne)W(Z,...Oe.map(He=>He.slice(0,3)),Ee)})}else if(Wt){const[Le,Ne,Oe,He]=[0,1,2,3].map($e=>At(($e+Wt.i)%4)),it=($e,Ot)=>$e.map((rn,xt)=>xt===1?B+Wt.rise:(rn+Ot[xt])/2),Qe=it(Le,Ne),et=it(Oe,He);V(Z,Le,Qe,et,He,Ie),V(Z,Qe,Ne,Oe,et,Ie),T.H+=Wt.rise,T.roof={block:H,end:Z.pos.length/3,original:Ie};const Te=$e=>$e.slice(0,3);W(Z,Te(Le),Te(Ne),Te(Qe),Ee),W(Z,Te(Oe),Te(He),Te(et),Ee)}else{for(const[Le,Ne,Oe]of q)W(Z,At(Le),At(Oe),At(Ne),Ie);!te&&!H.size&&(T.roof={block:H,end:Z.pos.length/3,original:Ie})}const Fn=!te&&H.residential&&B>=18&&P.length===1&&L>0&&Uf({ring:P[0],H:B,U:gt,V:vt,shell:Ee,roof:Ie,quad:(...Le)=>V(Z,...Le),budget:L});if(Fn&&(L-=Fn.quads),!te)for(const Le of P)p.push({pts:Le,H:B,owner:T});const ei=!te&&H.sign?jl(P[0],gt,vt):null;for(const Le of P)for(let Ne=0,Oe=Le.length-1;Ne<Le.length;Oe=Ne++){const[He,it]=Le[Oe],[Qe,et]=[Le[Ne][0]-He,Le[Ne][1]-it],Te=Math.hypot(Qe,et);if(Te<1e-6)continue;const $e=Le===P[0]&&Ne===xe?.i,Ot=T.use===De.factory||T.use===De.warehouse||T.use===De.barn,rn=ae.length||!st?$e:Le===P[0]&&Qe*gt+et*vt<-.8*st,xt=(H.industrial===!0||["factory","warehouse","barn"].includes(H.building)||(le||ye==="industrial")&&!H.residential&&Te>=9)&&!H.holes?.length,Dt=(B-.23)/Math.max(1,je),bt=Ot&&rn&&!te&&Te>=6&&B>=3&&(je===1&&st>0||xt&&je<=2&&Dt>=2.7),jt=Ot?4.6:T.use===De.greenhouse?3.2:T.use===De.shop?3.3:T.use===De.religious?3.8:3.55,Zt=te?Math.max(1,Math.round(Te/Pe)):bt?Math.max(Te>=6?3:1,2*Math.floor(Te/jt/2)+1):T.use===De.house?$e?Math.min(4,Math.max(1,Math.round(Te/4.2))):Math.max(1,Math.min(2,Math.floor(Te/6.5))):Math.max(1,Math.round(Te/($e?jt:jt*1.4))),Jt=bt?6+Math.min(.86,4.2/Dt):Ae+.1+.8*((ze+(Ne+1)*.61803398875)%1),Qt=(ct,yt,ln)=>[He+ct*Qe,yt,it+ct*et,ct*Zt-(bt||$e&&T.use===De.shop?Math.floor(Zt/2):0),yt*je/(te?B:B-.23),ln,ze],Rt=(ct,yt,ln,Mn)=>V(Z,Qt(0,ct,Mn),Qt(1,ct,Mn),Qt(1,yt,Mn),Qt(0,yt,Mn),ln);if(!te&&(H.levels||H.sign&&B>=18)&&Le===P[0]){const ct=new _e(rt??7049602),yt=new _e(10197902),ln=so(Te);if(ln<16&&(!H.housingFloors||Math.abs(Qe*gt+et*vt)<Te*.4)){if(Rt(0,3,yt,0),Rt(3,B-.23,Ee,0),ei?.has(Ne)){const nt=o.children.length;g.add(o,T,H.sign,He,it,Qe,et,B,lt),o.children.length>nt&&b.push(o.children[nt])}const Ut=(nt,Mt)=>[He+nt*Qe-et*.04/Te,Mt,it+nt*et+Qe*.04/Te],tt=lt?.stripe??.24,wt=B*(lt?.rise??1)-.23,It=(nt,Mt,kn,Pt,cn)=>V(Z,Ut(nt,kn),Ut(Mt,kn),Ut(Mt,Pt),Ut(nt,Pt),cn);It(.025,tt,3,wt,ct),lt&&(It(tt+.01,tt+.027,3,B-.23,We),It(.86,.98,3,Math.min(.39*B,15),ct),.13*B>3&&It(tt+.027,.86,3,Math.min(.13*B,5.5),yt))}else if(ln<6)Rt(0,B-.23,Ee,Te>=2.1?Jt:0);else{const Ut=Math.max(1,Math.round((Te+1e-9)/12)),tt=(wt,It,nt,Mt)=>[He+wt*Qe-nt*et/Te,It,it+wt*et+nt*Qe/Te,wt*Ut*3,It*je/(B-.23),Mt,ze];for(let wt=0;wt<Ut;wt++){const It=wt/Ut,nt=(wt+1/3)/Ut,Mt=(wt+1)/Ut,kn=(Pt,cn,fa,ua,ti,_n)=>V(Z,tt(Pt,fa,cn,_n),tt(ua,fa,cn,_n),tt(ua,B-.23,cn,_n),tt(Pt,B-.23,cn,_n),ti);kn(It,0,0,nt,ct,Jt),kn(nt,.57,0,Mt,Ee,Jt);for(const Pt of[nt,Mt])V(Z,tt(Pt,0,0,0),tt(Pt,0,.57,0),tt(Pt,B-.23,.57,0),tt(Pt,B-.23,0,0),We);V(Z,tt(nt,B-.23,0,0),tt(Mt,B-.23,0,0),tt(Mt,B-.23,.57,0),tt(nt,B-.23,.57,0),Ie)}}}else{const ct=H.residential&&B>=18&&so(Te)<=16&&Math.abs(Qe*gt+et*vt)<.2*Te,yt=!te&&!ct&&Te>2&&B>=2.6&&B<3.5&&T.use!==De.other&&(!st||T.use===De.house||T.use===De.shop||T.use===De.greenhouse||T.use===De.barn);yt&&(T.low??=[]).push(Z.pos.length/3),($e||bt)&&(T.front??=[]).push(Z.pos.length/3),Rt(0,te?B:B-.23,Ee,!ct&&Te>2&&(B>=3.5||(st>0||yt)&&!te)?Jt:0)}te||(Fn?Rt(B-.23,B+Fn.rise,Ee,0):Rt(B-.23,B,We,0))}if(c){for(let Le=T.start*3+1;Le<Z.pos.length;Le+=3)Z.pos[Le]+=K;for(const Le of P)for(let Ne=0;Ne<Le.length;Ne++){const[Oe,He]=Le.at(Ne-1),[it,Qe]=Le[Ne],et=Math.ceil(Math.hypot(it-Oe,Qe-He)/(te?16:6));let Te=Oe,$e=He;for(let Ot=1;Ot<=et;Ot++){const rn=Ot/et,xt=Oe+(it-Oe)*rn,Dt=He+(Qe-He)*rn,bt=Ea(c,Te,$e,xt,Dt)-.2;if(bt<K-.2){const jt=ca?Math.max(bt,K-.32):bt;if(V(Z,[Te,jt,$e],[xt,jt,Dt],[xt,K,Dt],[Te,K,$e],We),jt>bt){const Zt=(Jt,Qt,Rt)=>[Jt,Qt,Rt,Math.hypot(Jt-Oe,Rt-He),jt-Qt,0,-1];V(Z,Zt(Te,bt,$e),Zt(xt,bt,Dt),Zt(xt,jt,Dt),Zt(Te,jt,$e),We)}}Te=xt,$e=Dt}}}T.end=Z.pos.length/3,te?E++:H.size?X++:_++}const se=N("roads");for(const Y of e.roads){const te=ya(Y);let H;for(const Se of Y.points){const P=d(Se);if(H&&ia(H,P,n/2+te,r/2+te)){Y.bridge===!0?he++:de++;break}H=P}}for(const Y of z.roads){const{paving:te,curb:H,margin:Se}=m.startRoad(Y,se.pos.length/3),P=Y.points.map(d),q=ya(Y);if(Y.bridge===!0){Gf(P,q,S.get(Y),(...J)=>V(se,...J),p,te);continue}const ne=Is(P,q+Se);let oe=0;for(let J=1;J<P.length;J++){const[re,fe]=P[J-1],[I,B]=P[J],Z=I-re,K=B-fe,T=Math.hypot(Z,K);if(T<.01)continue;const ee=(pe,le,Ae,ze=0,Pe=0)=>{const je=ne[J-1],me=ne[J],Ve=K/T,qe=-Z/T;return[re+Z*pe+le*((je?.[0]??Ve)*(1-pe)+(me?.[0]??Ve)*pe),Ae,fe+K*pe+le*((je?.[1]??qe)*(1-pe)+(me?.[1]??qe)*pe),le,oe+T*pe,ze,Pe]},be=Y.roadClass==="path"?.106:.12;for(const[pe,le,Ae]of[[q+Se,.087,H],[q,be,te]]){const ze=pe===q?q:0;for(const[Pe,je,me]of ze?Rs(S.get(Y),oe,T):[[0,1,0]])V(se,ee(Pe,pe,le,ze,me),ee(Pe,-pe,le,ze,me),ee(je,-pe,le,ze,me),ee(je,pe,le,ze,me),Ae);for(const Pe of J===1?[0,1]:[1]){if(ne[J-1+Pe])continue;const je=me=>[re+Z*Pe+pe*Math.cos(me*Math.PI/6),le-.009,fe+K*Pe+pe*Math.sin(me*Math.PI/6)];for(let me=0;me<12;me++)W(se,ee(Pe,0,le-.009),je(me),je(me+1),Ae)}}oe+=T}}for(const{line:Y,tris:te}of il(z.roads,d)){const{paving:H}=m.startRoad({...Y,lanes:1,width:3},se.pos.length/3);for(const[Se,P,q]of te)W(se,Se,P,q,H)}if(k.length){m.startRoad({surface:"asphalt"},se.pos.length/3);const Y=new _e(15329503);for(const[te,H,Se,P]of k)V(se,te,H,Se,P,Y)}for(const[Y,te]of A){if(!te.pos.length)continue;const H=new Ct;if(H.setAttribute("position",new Ye(te.pos,3)),H.setAttribute("color",new Ye(te.rgb,3)),H.computeVertexNormals(),H.setAttribute("street",new Ye(te.attr,4)),Y!=="roads"){const P=new Uint8Array(te.pos.length/3);for(const q of te.parts){P.fill(q.wallPaint??q.use,q.start,q.end);for(const ne of q.low||[])P.fill(q.use+20,ne,ne+6);for(const ne of q.front||[])P.fill(P[ne]+40,ne,ne+6)}H.setAttribute("facadeUse",new ss(P,1))}Y==="roads"&&(m.bindRoads(H),c&&io(H,c));const Se=new pt(H,Y==="roads"?m.road:m.wall);Se.userData.siteBackdrop=!0,Se.userData.__noGtao=!0,Se.receiveShadow=!0,o.add(Se),te.mesh=Se,Y==="skyline"&&(Se.name="원경 건물"),Y!=="roads"&&R.push({mesh:Se,parts:te.parts,far:Y==="skyline",outside:!1})}const G=Xf(C,d,c);G&&o.add(G);const ve=[[0,0],[-n/2,-r/2],[n/2,-r/2],[-n/2,r/2],[n/2,r/2]],Re=zt-Math.max(Math.abs(i[0]),Math.abs(i[1]));let ke;const Me=Vs(p,j.userData.treeShadows,c);if(Me&&c){const Y=Me.mesh.geometry;Me.mesh.geometry=la(Y,c,!0),Y.dispose()}Me&&o.add(Me.mesh);const Ue=kf(o,O);return{group:o,shore:M,count:_,distantCount:E,illustrated:X,omitted:$,cutRoads:de,cutBridges:he,walls:p,level:c,setAerial(Y,te){uf(R,Y?te:null),m.setAerial(Y),y=Y===!0,w()},baseAt:(Y,te,H)=>D.get(Y)?.base??c?.(te,H)??0,displayed:Y=>!!D.get(Y)?.mesh?.visible,lighting(Y){j.userData.applyWater?.(Y),j.userData.applySeason?.(Y),U?.material.userData.apply?.(Y),G?.material.userData.weather(Y.weather),m.apply(Y),x=Y.night;const te=Y.sun;Me?.paint(Y.weather,Y.night,te?.dir?{dir:[-te.dir[0],te.dir[1],te.dir[2]]}:te,Y.season)},update(Y,te=!1){const H=n/2-Y.position.x,Se=Y.position.z-r/2,P=Y.position.y;if(!ke||ke.x!==H||ke.z!==Se||ke.h!==P||ke.walking!==te){ke={x:H,h:P,z:Se,walking:te};let q=!1;for(const ne of R)if(ne.far){const oe=Math.max(Math.hypot(H,Se),Math.hypot(n,r)/2)>=Re;(oe||ne.outside)&&Qa(ne,ve,H,P,Se,te),ne.outside=oe}else Qa(ne,ve,H,P,Se,te)&&(q=!0);q&&(Ue.sync?.(),Me?.refresh())}w()},dispose(){o.removeFromParent(),Me?.dispose(),j.removeFromParent();for(const Y of j.children)Y.geometry.dispose(),Y.material.dispose();Ue();for(const Y of o.children)Y.geometry.dispose();U?.material.dispose(),G?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function cu(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,n=t.sun;if(i.alt!==n.alt||i.az!==n.az||!i.dir||!n.dir||i.dir.length!==n.dir.length||i.dir.some((a,s)=>a!==n.dir[s]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function wu(e,t,i,n){const{scene:r,camera:a,w:s,d:f}=e;let c,o,l,u,h,d;const m=r.children.find(A=>A.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=r.children.filter(A=>A.userData.yardStripe),x=new Set,y={value:null},b=[-.55,.64,.53],w=p?Zc(e,m,n):null;let M=null,z=null;function S(){if(!(!o?.group.visible||!d))return m?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function v(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(v(),!!l){w?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),c?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const A of x)A.visible=!0;x.clear()}}function C(){if(l){if(o){o.group.visible=!0;for(const R of g)R.visible&&(x.add(R),R.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(l);const A=new Map;for(const{pts:R,owner:D}of o.walls||[])A.has(D)||A.set(D,[]),A.get(D).push(R.map(([N,W])=>[s/2-N,f/2+W]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),c.apply({...l,mapped:!!o}),y.value=l.sun?.dir||b,o?.level&&!d&&(d=fc(r,o.level,{...l,w:s,d:f,groundSun:y,grain:c.grain,shore:o.shore})),d){const A=o.level,R=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:f/2,radius:R,height(D,N){const W=s/2-D,V=N-f/2,L=R/Math.max(R,Math.hypot(W,V));return A(W*L,V*L)}}}h.apply(l),d?w?.show(l,o,A=>{const R={...l,sun:A};t.siteSun=A?.alt>0?A:null,i(t.siteSun?"현장":"기본"),o.lighting(R),c.relight(),y.value=A?.dir||b}):(w?.dispose(),w?.showVector(l,o)),n()}}function j(A,R=!1){if(R&&cu(l,A)||!A&&!l)return;if(k(),(!A?.data||l?.data!==A.data||l?.terrain!==A.terrain||l?.bearing!==A.bearing||l?.offset!==A.offset)&&(o?.dispose(),o=null),(!u||!A||l?.terrain!==A.terrain||l?.offset!==A.offset||l?.bearing!==A.bearing||l?.data!==A.data||l?.season!==A.season||l?.weather!==A.weather||l?.night!==A.night)&&(u?.dispose(),u=null),l=t.siteContext=A,!l){w?.dispose(),i("기본");return}try{c??=lf(e),h??=Ei(e),A.data&&!o&&(o=lu({...A,w:s,d:f,connected:p,wake:n}),r.add(o.group)),A.terrain&&!u&&(u=Hi({...A,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&r.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,i(t.siteSun?"현장":"기본"),C()}catch(N){throw k(),w?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=t.siteContext=null,i("기본"),N}}function U(){k(),w?.dispose(),u?.dispose(),u=null,c?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,c=null,l=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,n(),()=>{z===A&&(z=null)}},apply:j,suspend:k,resume:C,dispose:U,active:()=>!!l,clearOrbit(){const A=S();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,R)=>!!o?.group.visible&&cr(e,t,A,R,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!l))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const R=M&&a.near===M.near?M.base:a.near,D=a.position.y-(S()?.ground??0),N=Math.max(R,Math.min(12,D/32));N!==a.near&&(a.near=N,a.updateProjectionMatrix(),M={base:R,near:N})}else v();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&Yi(e.renderer.domElement,a,l.bearing),lr(e,l,o,t.fp?.on||t.fp?.trans),!!c.update()||!!A}}}const $n=(e,t,i)=>Math.max(t,Math.min(i,e));function fu({data:e,bearing:t=180,offset:i=[0,0]},n,r,a){const s=S=>on(S,t,i),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const v=Li(S,s);if(!v||ho(v[0],n,r,v.slice(1)))continue;const k=Math.sqrt(Ge(S,i,!0)),C=$n(S.height||5,2,400);let j=0,U=0;for(const A of v[0])j+=A[0],U+=A[1];f.push({distance:k,height:C,angle:Math.atan2(j,U)})}f.sort((S,v)=>S.distance-v.distance);const c=e.roads.map(S=>Math.sqrt(Ge(S,i,!1))).sort((S,v)=>S-v),o=Math.max(n,r),l=f.slice(0,4),u=Math.max(0,...l.map(S=>S.height)),h=l[0]?.distance||0,d=c.length?Math.min(c[0]+9,l.length?2*h+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let S=0;S<12;S++){const v=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of l){const j=Math.cos(v-C.angle);k+=(j>.65?-3:-j)/(1+C.distance/50)}k>g&&(g=k,p=v)}const x=fo({data:e,bearing:t,offset:i},n,r).filter(S=>S.kind!=="road"&&S.distance<100),y=x.filter((S,v)=>x.findIndex(k=>k.name===S.name)===v).slice(0,3);let b=m;if(y.length){let S=0,v=0;for(const k of y){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,v+=C*k.z/k.distance,b=Math.max(b,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,v)>.45&&(p=Math.atan2(-S,-v))}const w=y.length&&e.extra?.length?1.06:$n(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(b*2/$n(a,.42,1.22),Math.hypot(n,r)*(M?1.85:1.55)/$n(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function Mu(e,t,i,n,r){if(!e?.data)return!1;const{rx:a,ry:s,span:f,vx9:c,vy9:o}=fu(e,t,i,n.aspect),l={rx:a,ry:-s,zoom:.88,dk9:1,vx9:c,vy9:o};if(!r(l))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-i/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return r({...l,dk9:Math.max(1.5,f/h)})}export{yu as Controls,Mu as moveOverview,wu as siteView};
