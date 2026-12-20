const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as Me,bT as an,j as F,cD as Oo,cG as hi,e as di,r as pi,_ as mi}from"./index-DakDSQf7.js";import{V as nt,al as gi,I as Go,D as Sn,y as cn,L as Wt,B as At,F as Je,ay as rn,x as fn,M as gt,f as Ie,az as ma,m as xo,t as hs,r as wn,s as ds,R as Tn,aA as ga,ah as zn,b as $t,J as Cn,aB as va,X as Ho,aw as xa,ao as vn,ap as ps,O as vi,o as xi,aC as zo,aD as Co,aE as bi,W as ba,w as Ms,k as yi,aF as wi,S as Wn,a9 as ya,n as bo,ar as qo,aG as Mi,aH as ks,C as ki,aI as Si,T as zi,a5 as wa,aJ as Ci,a2 as Ai,aK as ji}from"./vendor-three-dzB7JZT_.js";import{n as yo,f as Ui,s as Dn,l as Ss,a as Ma,t as zt,b as Kt,c as ka,i as On,d as Pi}from"./siteSources-retry-Ce1C_d3D.js";import{bM as Bi,bN as qn,bO as Di,bP as Ao,bQ as Ii,bR as Fi,bS as Sa,bT as za,bU as zs,bV as Ri,bW as Ei,bX as _i,bY as Li,bZ as Ca,b_ as Cs,b$ as Vi,c0 as As,c1 as Ni,c2 as Ti,c3 as Wi,c4 as Oi,c5 as Gi,c6 as ms,c7 as qe,c8 as Xo,c9 as St,ca as ln,cb as Hi,cc as js,cd as Mn,ce as Yo,cf as wo,cg as Us,ch as qi,ci as Xi}from"./usePreviewWarm-CdXLJeDw.js";import{l as jo,a as Yi,b as $i,h as Aa,s as Ki,c as Zi,d as Ct,e as Ji,f as Qi,m as er,t as tr}from"./siteEnvironment-retry-Da_1OQYp.js";import{b as Ps}from"./siteLocator-retry-w4kF4Riu.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-Mkc5vugq.js";function nr(e,t,i){const n=e*Math.PI/180,r=Math.sin(n),s=Math.cos(n);return Math.atan2(-r*t-s*i,s*t-r*i)*180/Math.PI}const lo=new WeakMap;function ja(e,t){e.style.setProperty("--north",t+"deg")}function or(e,t){const i=lo.get(e)||{};return i.node=t,lo.set(e,i),i.angle!=null&&ja(t,i.angle),()=>{i.node===t&&(i.node=null)}}function sr(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,r=Math.round(nr(i,n[0],n[2])*10)/10;let s=lo.get(e);s||lo.set(e,s={}),r!==s.angle&&(s.angle=r,s.node&&ja(s.node,r))}const yn=new WeakMap,ht=new nt,ar=135;function ir(e,t=!1,i=!1){return i?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function rr(e,t,i=!1){return i?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function lr(e){const t=yn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Bs(e){const t=yn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function cr(e,t,i={}){const n={host:t,expanded:null,onExpand:i.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};yn.set(e,n);let r=null;const s=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},a=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const m=n.visibleRects[d];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&h>=m.top-6&&h<=m.bottom+6)return m.name}return null},l=u=>{!u.isPrimary||u.button!==0||(r={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},f=u=>{r&&(r.id!==u.pointerId||Math.hypot(u.clientX-r.x,u.clientY-r.y)>6)&&(r=null)},o=u=>{const h=r;if(r=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=a(u.clientX,u.clientY);d?(s(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&s(null)},c=()=>{r=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",l,{capture:!0,passive:!0}),e.addEventListener("pointermove",f,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",l,!0),e.removeEventListener("pointermove",f,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",c,!0)),yn.get(e)===n&&yn.delete(e)}}function fr(e,t,i,n,r=16){const s=new Set,a=[];for(const l of e){const{name:f,half:o}=l;let{x:c,y:u}=l;const h=l.boxH??30,d=l.gapY??(l.boxH!=null?Math.max(22,h+4):34),m=f.replace(/\s+/gu,"").toLowerCase();if(!s.has(m)){if(l.expanded){if(c<-24||c>t+24||u<4||u>i+24)continue;const p=Math.min(o+6,t/2),g=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),i-6);c=Math.max(p,Math.min(g,c)),u=Math.max(x,Math.min(i-6,u))}else if(c<o+5||c>t-o-5||u<Math.max(28,h+2)||u>i-6||n.some(([p,g,x,b])=>c+o>p&&c-o<x&&u>g&&u-h<b))continue;if(!a.some(p=>Math.abs(c-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(a.push(c===l.x&&u===l.y?l:{...l,x:c,y:u}),s.add(m),a.length>=r))break}}return a}function ur([e,t,i],[n,r,s],a){const l=n-e,f=s-i;if(r<.75*Math.hypot(l,f))return!0;for(const{pts:o,H:c,owner:u}of a){const h=u?.H??c;if(h<=Math.min(t,r)||!u?.mesh?.visible)continue;let[d,m]=o.at(-1);for(const[p,g]of o){const x=p-d,b=g-m,y=l*b-f*x;if(Math.abs(y)>1e-8){const w=((d-e)*b-(m-i)*x)/y;if(w>0&&w<1&&t+w*(r-t)<h){const M=((d-e)*f-(m-i)*l)/y;if(M>=0&&M<=1)return!0}}d=p,m=g}}return!1}function hr(e,t,i){const[n,r,s,a]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,r-4,s+4,a+4]}function dr(e,t,i){let n=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[a,l]=e[r],[f,o]=e[s];l>i!=o>i&&t<(f-a)*(i-l)/(o-l)+a&&(n=!n)}return n}const Ds=new WeakMap;function pr(e){let t=Ds.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[i,n]of e.pts)t[0]=Math.min(t[0],i),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],i),t[3]=Math.max(t[3],n);Ds.set(e,t)}return t}function mr([e,t,i],[n,r,s],a,l=2.5){const f=n-e,o=s-i,c=Math.hypot(f,o);if(c<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(i,s),m=Math.max(i,s);for(const p of a||[]){const{pts:g,H:x,owner:b}=p,[y,w,M,z]=pr(p);if(M<u||y>h||z<d||w>m)continue;const S=b?.H??x;if(S<=Math.min(t,r)||b?.mesh?.visible===!1||dr(g,e,i))continue;let[v,k]=g.at(-1);for(const[C,j]of g){const U=C-v,A=j-k,D=f*A-o*U;if(Math.abs(D)>1e-8){const B=((v-e)*A-(k-i)*U)/D;if(B*c>l&&B<.98&&t+B*(r-t)<S){const T=((v-e)*o-(k-i)*f)/D;if(T>=0&&T<=1)return!0}}v=C,k=j}}return!1}function gr([e,t,i],[n,r,s],a,l,f){let o=.01,c=.99;const u=[[e,n,0,a],[t,r,0,l],[i,s,0,f]];for(const[h,d,m,p]of u){const g=d-h;if(Math.abs(g)<1e-8){if(h<=m||h>=p)return!1;continue}let x=(m-h)/g,b=(p-h)/g;if(x>b&&([x,b]=[b,x]),o=Math.max(o,x),c=Math.min(c,b),o>=c)return!1}return!0}function vr(e,t,i,n,r,s,a){let l=1/0,f=1/0,o=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const M of[0,n])for(const z of[0,i]){if(ht.set(w,M,z).project(e),ht.z<-1||ht.z>1)continue;u++;const S=(ht.x+1)*r/2,v=(1-ht.y)*s/2;l=Math.min(l,S),o=Math.max(o,S),f=Math.min(f,v),c=Math.max(c,v)}ht.set(t/2,Math.min(2,n*.5),i/2).project(e);const h=(ht.x+1)*r/2,d=(1-ht.y)*s/2;if(u<4||!Number.isFinite(l))return[h-24/a,d-22/a,h+24/a,d+20/a];const m=r*.46,p=s*.44,g=Math.min(m,Math.max(44/a,o-l+14/a)),x=Math.min(p,Math.max(40/a,c-f+12/a)),b=(l+o)/2,y=(f+c)/2;return[b-g/2,y-x/2,b+g/2,y+x/2]}function xr({renderer:e,camera:t,w:i,d:n,h:r,scene:s},a,l,f){const o=e.domElement,c=yn.get(o);if(!c)return;const{host:u}=c,h=!!f;if(!l?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(c.expanded||"");if(c.signature===d&&c.layout===l&&c.width===o.width&&c.height===o.height)return;c.layout!==l&&(c.places=yo(a,i,n),c.nodeSizes.clear()),(c.width!==o.width||c.height!==o.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:l,signature:d,width:o.width,height:o.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const x=u.getBoundingClientRect(),b=!!globalThis.__rot90,y=x[b?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const V of w){const E=V.dataset?.place;E&&M.set(E,V)}const z=[],S=s?.userData?.__neoBounds?.topH||r||5;h||z.push(vr(t,i,n,S,p,g,y));const v=u.parentElement?.querySelector?.(".ns-stamp");v&&v.offsetWidth>0&&z.push([v.offsetLeft-6,v.offsetTop-5,v.offsetLeft+v.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/y)],[0,g-42/y,p,g]);const k=typeof performance<"u"?performance.now():0;if(!c.blockedCache||k-c.blockedAt>220){const V=[],X=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],K=(x.width||p)*.85,ue=(x.height||g)*.85,ce=new Set,he=we=>{if(!we||ce.has(we)||we===u||we===o||we===v||we.contains?.(u)||we.contains?.(o))return;ce.add(we);const xe=we.getBoundingClientRect?.();xe&&xe.width>0&&xe.height>0&&(xe.width<K||xe.height<ue)&&V.push(hr(x,xe,b))};for(const we of X)he(we);for(const we of[o?.parentElement,o?.parentElement?.parentElement])for(const xe of we?.children||[]){const re=xe.getBoundingClientRect?.();re&&re.width>0&&re.height>0&&re.width<(x.width||p)*.55&&re.height<(x.height||g)*.35&&he(xe)}c.blockedCache=V,c.blockedAt=k}const C=[...z.map(V=>V.map(E=>E*y)),...c.blockedCache],j=[i/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],A=c.expanded?[...c.places.filter(V=>V.name===c.expanded),...c.places.filter(V=>V.name!==c.expanded)]:c.places,D=[];for(const V of A){if(h&&V.kind==="road")continue;const E=l.baseAt?.(V.block,V.x,V.z)??0;if(V.kind==="road"&&ur([V.x,E+1,V.z],j,l.walls)||V.block&&!l.displayed(V.block))continue;const X=M.get(V.name);if(!X)continue;let K=c.nodeSizes.get(X);K||(K={w:X.offsetWidth||64,h:X.offsetHeight||26},c.nodeSizes.set(X,K));const ue=c.expanded===V.name,ce=h?[Math.min(Math.max(V.height*.45,3.8),8.5),Math.max(3.6,V.height+1)]:V.height>14?[V.height+1.2,V.height*.55,V.height*.25]:[V.height>0?V.height+(V.kind==="park"?4:1.2):V.kind==="park"?4:V.kind==="road"?1:3.5];for(const[he,we]of[[V.x,V.z],...V.near?[V.near]:[]]){const xe=i/2-he,re=n/2+we;for(const je of ce){const se=je+E,H=Math.hypot(xe-t.position.x,se-t.position.y,re-t.position.z);if(h&&H>ar||(h||t.position.y<S+6)&&gr(U,[xe,se,re],i,S,n)||(ht.set(xe,se,re).project(t),ht.z>1||ht.z<-1))continue;const ae=(1+ht.x)*p/2,_=(1-ht.y)*g/2;if(!ue&&(ae<0||ae>p||_<0||_>g)||mr([he,se,we],j,l.walls,h?2.5:15))continue;const fe=V.kind==="road"?1:ir(H,h,ue),q=K.w*y*fe/2,de=K.h*y*fe;D.push({...V,node:X,x:ae*y,y:_*y,half:q,boxH:de,scaleFactor:fe,camDist:H,expanded:ue})}}}const B=rr(p*y,g*y,h),T=fr(D,p*y,g*y,C,B),G=new Map;for(const V of T)G.set(V.node,V);const N=[];for(const V of w){const E=G.get(V);if(!E){V.style.visibility="hidden";continue}V.style.visibility="visible";const X=Math.round(E.x/y*2)/2,K=Math.round(E.y/y*2)/2,ue=E.scaleFactor??1;V.style.transform=ue===1?`translate(${X}px,${K}px) translate(-50%, -100%)`:`translate(${X}px,${K}px) translate(-50%, -100%) scale(${ue})`;const ce=E.expanded||E.camDist<=140?1:Math.max(.86,Math.round((1-(E.camDist-140)*.14/450)*100)/100);if(V.style.opacity=ce===1?"":String(ce),!b&&Number.isFinite(x.left)&&Number.isFinite(x.top))N.push({name:E.name,kind:E.kind,left:x.left+E.x-E.half,right:x.left+E.x+E.half,top:x.top+E.y-E.boxH,bottom:x.top+E.y});else if(b&&typeof V.getBoundingClientRect=="function"){const he=V.getBoundingClientRect();N.push({name:E.name,kind:E.kind,left:he.left,right:he.right,top:he.top,bottom:he.bottom})}}c.visibleRects=N}function br({camera:e,renderer:t,w:i,d:n,h:r,scene:s,canApproach:a},l,f,o,c){if(l.fp?.on||l.fp?.trans||l.pending||l.pendingArm||l.dir==="dragOpen"||l.dir==="pinch"||l.dir==="armedPlace"||l.dir==="scroll"||l.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:m}=t.domElement.getBoundingClientRect();if(!(d>0&&m>0))return!1;const p=s.userData.__neoBounds?.topH||r||4,g=new nt;let x=1/0,b=-1/0,y=1/0,w=-1/0;for(const S of[0,i])for(const v of[0,p])for(const k of[0,n]){if(g.set(S,v,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+d*(1+(c?g.y:g.x))/2,j=h+m*(1+(c?g.x:-g.y))/2;x=Math.min(x,C),b=Math.max(b,C),y=Math.min(y,j),w=Math.max(w,j)}if(b-x>d*.46||w-y>m*.46)return!1;const M=(f-(x+b)/2)/Math.max(22,(b-x)*.55),z=(o-(y+w)/2)/Math.max(22,(w-y)*.55);return M*M+z*z<=1&&a?.(f,o)!==!1}function yr(e,t,i){let n;const r=()=>{n=null};function s(o){if(r(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const c=t();!c||o.target!==c.element||!c.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:c,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function a(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&r()}function l(o){a(o);const c=n;if(r(),!c||!o.isPrimary||o.button!==0||o.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&i(u)&&u.site.finishBuildingTap()}const f={pointerdown:s,pointermove:a,pointerup:l,pointercancel:r,wheel:r,blur:o=>{o.target===e&&r()},resize:r};for(const[o,c]of Object.entries(f))e.addEventListener(o,c,{capture:!0,passive:!0});return()=>{r();for(const[o,c]of Object.entries(f))e.removeEventListener(o,c,!0)}}const wr={spring:"04",summer:"07",autumn:"10",winter:"01"},Mr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function pn(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:n,season:r,day:s,bearing:a,forecast:l}=e,f=r==="now"?i.slice(0,10):i.slice(0,5)+wr[r]+"-15",o=s==="now"?i.slice(11,16):s,c=h=>Bi({...n,date:f,time:h,bearing:a});let u=c(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:r==="now"?Mr(+f.slice(5,7)):r,weather:l?.weather||e.weather}}function kr(e,t,i,n=globalThis){let r=!1,s,a,l;const f=()=>{r||(r=!0,s?.(),a!==void 0&&n.clearTimeout(a),t=i=s=a=l=null)},o=c=>{if(r)return;const u=i;f(),u(c)};return e.then(c=>{if(r)return;const u=t();if(!c.detail||!u?.beforeFrame||n.document?.hidden)return o(c);l=c,c.detail.then(h=>{r||o({...l,...h,detail:null})}),s=u.beforeFrame(()=>o(l)),a=n.setTimeout(()=>o(l),100)}),f}const Sr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function zr(e,t,i,n,r){const s=e[t-1],a=e[t];let l=s[0]+i*(a[0]-s[0]),f=s[1]+i*(a[1]-s[1]),o=0;for(let c=r>0?t:t-1;c>=0&&c<e.length&&o<n;c+=r){const[u,h]=e[c],d=Math.hypot(u-l,h-f);if(!d)continue;const m=Math.min(n-o,d);l+=(u-l)*m/d,f+=(h-f)*m/d,o+=m}return{x:l,y:f,length:o}}function Cr({road:e,index:t,along:i,len:n},r){if(typeof r?.elevation!="function"||e.bridge)return;const s=m=>zr(e.points,t,i/n,50,m),a=s(-1),l=s(1),f=a.length+l.length,o=l.x-a.x,c=l.y-a.y;if(f+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(o,c)<.9*f)return;const u=r.elevation(l.x,l.y)-r.elevation(a.x,a.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,f*.035))return;const h=Math.atan2(o*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function Ar(e,t,i){const n=Ui(e,t);if(!n)return"";const r=n.road,s=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",Sr[r.surface],r.lanes&&r.lanes+"차로",s,Cr(n,i)].filter(Boolean).join(" · ")}const jr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},co={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},pt=[0,0];function fo(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Ur({shown:e,children:t,overlap:i,canvas:n}){const[r,s]=Me.useState(!1);Me.useEffect(()=>{const o=()=>s(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const a=Me.useRef(null);an.useLayoutEffect(()=>{const o=a.current.closest(".ns-stamp"),c=o.parentElement,h=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=c.getBoundingClientRect(),g=h.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-g+8)*c.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},m=new ResizeObserver(d);return m.observe(c),m.observe(h),d(),()=>m.disconnect()},[n]),Me.useEffect(()=>{const o=a.current;let c;const u=()=>{clearTimeout(c),o.open&&(c=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(c),o.removeEventListener("toggle",u)}},[]),Me.useEffect(()=>{function o(c){const u=a.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const l=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),f=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsx("div",{className:"ns-origin",children:F.jsxs("details",{ref:a,className:i?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":f,title:f,children:"ⓘ"}),F.jsxs("div",{className:"ns-sources",children:[(r||e.data?.viaWorld||e.data?.parcels)&&F.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+co[e.forecast.weather]:co[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(Ca,{}),e.osm&&!l&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),fo(l,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Pr({canvas:e,action:t,onPress:i}){const n=Me.useRef(null),[r,s]=Me.useState(null);return an.useLayoutEffect(()=>{const a=e.closest(".quote-shell")||e.parentElement.parentElement,l=()=>s(a.querySelector(".ns-dial-slot"));l();const f=new MutationObserver(l);return f.observe(a,{subtree:!0,childList:!0}),()=>f.disconnect()},[e]),an.useLayoutEffect(()=>r?or(e,n.current):void 0,[e,r]),r&&Oo.createPortal(F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:a=>a.stopPropagation(),onClick:i,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((a,l)=>F.jsx("b",{style:{"--turn":l*90+"deg"},children:F.jsx("i",{children:a})},a)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function Br({category:e}){switch(e){case"station":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),F.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),F.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),F.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Dr({canvas:e,state:t,dimensions:i,onWake:n}){const r=Me.useRef(null),[s,a]=Me.useState(null),l=s?.data===t?.data?s?.name:null,f=Me.useRef(t?.data),o=Me.useRef(n);an.useLayoutEffect(()=>{f.current=t?.data,o.current=n}),an.useLayoutEffect(()=>cr(e,r.current,{onExpand:h=>a(h?{data:f.current,name:h}:null)}),[e]),di(!!l,()=>{Bs(e),a(null)},{esc:!0}),an.useLayoutEffect(()=>{l||Bs(e),lr(e),o.current?.()},[e,l,t,i]);const c=Me.useMemo(()=>yo(t,...i),[t,i]),u=Me.useMemo(()=>c.filter((h,d)=>c.findIndex(m=>m.name===h.name)===d),[c]);return F.jsx("div",{className:"ns-places",ref:r,children:u.map(h=>{const d=h.kind==="road",m=!d&&l===h.name;return F.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":m?"true":void 0,children:d?h.name:F.jsxs(F.Fragment,{children:[F.jsx(Br,{category:h.category}),F.jsx("em",{className:"ns-place-name",children:m?h.name:h.shortName||h.name}),m?F.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?F.jsx("small",{children:h.range}):null]})},h.name)})})}function Ir({data:e,offset:t,setOffset:i,bearing:n,dimensions:r,addressPin:s}){const[a,l]=r,f=Me.useMemo(()=>Sa(e,n,t,a,l),[e,n,t,a,l]),o=Me.useMemo(()=>za(e,s,t),[e,s,t]),c=Oi(e),u=e.roads.filter(b=>b.bridge),[h,d]=Me.useState(null),m=Gi(e,n,t,a,l),p=b=>b.map(([y,w])=>y+","+-w).join(" "),g=Me.useRef(null),x=b=>{const y=new DOMPoint(b.clientX,b.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(y.x),-Math.round(y.y)];if(ms(e,w))return d(e);d(null),i(w)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:b,east:y,north:w,south:M},z)=>F.jsx("rect",{x:b,y:-w,width:y-b,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,y)=>F.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+y)),e.roads.map((b,y)=>!b.bridge&&F.jsx("polyline",{points:p(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},y)),u.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,y)=>F.jsx("polyline",{points:p(b.points),strokeWidth:b.width+1.8,stroke:Ps.edge},"edge"+y)),u.map((b,y)=>F.jsx("polyline",{"data-bridge":"",points:p(b.points),strokeWidth:b.width,stroke:Ps.deck},"deck"+y))]}),e.buildings.map((b,y)=>F.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},y)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[F.jsx("rect",{x:-a/2,y:-l/2,width:a,height:l,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-l/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:fo(!0,!1)})]}),(f.building||f.road||f.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[f.road?"도로와 겹칠 수 있습니다. ":"",f.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",f.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":f.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!f.building&&!f.road&&!f.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{d(null),i(pt)},children:"중심 복원"})]})]})}function _u({onSiteRegion:e,commit:t,beginScene:i,records:n,setRecords:r,api:s,active:a,hidden:l,close:f,clearRef:o,onLight:c,photoMode:u}){const[h,d]=Me.useState(""),[m,p]=Me.useState([]),[g,x]=Me.useState(qn),b=!!g.city&&!h.trim(),y=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=Me.useRef(null);Me.useEffect(()=>()=>w.current?.abort(),[a,n]);const[M,z]=Me.useState(null),[S,v]=Me.useState(null),[k,C]=Me.useState(pt),[j,U]=Me.useState(null),A=Me.useMemo(()=>Di(S,k),[S,k]),[D,B]=Me.useState("now"),[T,G]=Me.useState("now"),[N,V]=Me.useState("clear"),[E,X]=Me.useState(null),[K,ue]=Me.useState(!0),ce=Me.useMemo(()=>Dn(A,k,E),[A,k,E]),he=ce??E??180,we=Me.useMemo(()=>Ar(A,k,M),[A,k,M]),[xe,re]=Me.useState(null),[je,se]=Me.useState(""),[H,ae]=Me.useState(""),[_,fe]=Me.useState(null),[q,de]=Me.useState(null),[Ue,ke]=Me.useState(null),Se=Me.useRef(null),Ce=Me.useRef(null),Be=Me.useRef(null),[Ee,Ae]=Me.useState(!1);an.useImperativeHandle(t,()=>ne);function Ve(ee,pe=q){const ye=ee.read();ee.overview(pe)&&(Be.current||(Be.current=ye),Ae(!0))}function O(ee){return!Be.current||!ee?.move(Be.current)?!1:(Be.current=null,Ae(!1),!0)}Me.useEffect(()=>{if(!(!Ee||l||u||!q?.data))return yr(window,()=>s.current?.review,O)},[s,Ee,l,u,q?.data]);const I=()=>s.current?.review,Y=Ao.address||!!n,$=()=>{w.current?.abort(),Se.current?.abort(),Se.current=null,ae("")};function W(){O(I()),$(),de(null),ke(null),I()?.site.apply(null)}Me.useEffect(()=>{if(!q?.data)return;const ee=s.current?.review?.element;if(!ee)return;const pe=()=>{const ye=s.current?.review;ye?.element===ee&&ke(ye.site.summary())};return ee.addEventListener("neo-site-layout",pe),pe(),()=>ee.removeEventListener("neo-site-layout",pe)},[s,q?.data]),Me.useEffect(()=>{o.current=W}),Me.useEffect(()=>{u&&O(s.current?.review)},[s,u]),Me.useEffect(()=>()=>{o.current=null,Se.current?.abort()},[o]);function R(ee){J(),d(ee),w.current=Vi(ee,g,n,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&p(pe)})}function J(){W(),X(null),U(null),p([]),v(null),z(null),C(pt),re(null),se("")}function P(ee){J(),U(ee),g.province||d(ee.label||ee.latitude.toFixed(6)+", "+ee.longitude.toFixed(6))}async function L(ee,pe){$();const ye=new AbortController;Se.current=ye,ae(ee),se("");try{const Te=await pe(ye.signal);ye.signal.aborted||Te()}catch(Te){ye.signal.aborted||se(Te instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Te.message||"지금은 불러올 수 없습니다.")}finally{Se.current===ye&&$()}}async function ne(ee,pe,ye,Te,De,We){i?.();const Ne={...ee,bearing:Dn(ee.data)??180,season:"now",day:"now",offset:pt,weather:"clear"},jt=await Ii(I,De,lt=>lt.site.apply(pn(Ne)));if(De.aborted||!jt)return;const{pin:An,regional:Zt}=Ne;(Ne.data?.extra?.length||Ne.data?.places?.length&&yo(Ne,...jt.dimensions).some(lt=>lt.kind!=="road"&&lt.distance<100))&&Ve(jt,Ne),We&&e?.(We),x(ye),X(null),C(pt),d(ye.province?Te:pe||An.latitude.toFixed(6)+", "+An.longitude.toFixed(6)),U({...An,addressPin:Ne.addressPin,regional:Zt,osm:Ne.osm,officialAddress:Ne.officialAddress}),ue(!Zt),v(Ne.data),z(Ne.terrain),re(Ne.forecast),de(Ne),ke(jt.site.summary()),c(jt.light()),se(Zt?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ne.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ne.data?!Ne.detail&&!Ne.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Q(){if(J(),x(qn),d(""),!navigator.geolocation)return se("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");L("위치 확인 중",async()=>{const ee=await new Promise((Te,De)=>navigator.geolocation.getCurrentPosition(Te,()=>De(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=As(ee.coords.latitude+", "+ee.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const ye=Ni(pe,ee.coords.accuracy);return()=>{ye.exact?(U(ye),d(pe.latitude+", "+pe.longitude)):p([ye]),se(ye.label+" · 지도에서 위치를 확인해 주세요.")}})}function te(ee){const pe=ee||h;Ce.current?.querySelector('input[type="search"]')?.blur();const ye=!g.province&&As(pe,{allowCenter:!1});if(ye)return P(ye);J(),L("주소 찾는 중",async Te=>{const De=await Ti(pe,Te,n,g),[We]=De;if(De.length===1&&!We.confirmPlace&&!We.regional&&!We.missingRoads?.length&&(We.source!=="Esri_KR"||We.singleBuilding)){const Ne=await jo(We,Te,D==="now"&&T==="now"&&N==="clear",!0,!0);return()=>{U(We),v(Ne.data),ue(!0),z(Ne.terrain),re(Ne.forecast),ve({...Ne,offset:pt,bearing:Dn(Ne.data)??180,season:D,day:T,weather:N})}}return()=>{p(De),De.length?De[0].warning&&!(De[0].lot&&De[0].verifyOnMap)?se(De[0].warning):De[0].regional&&!b&&se("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):se("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function oe(ee){fe(null),L("현장 이동 중",async pe=>{const ye=await jo(ee,pe,D==="now"&&T==="now"&&N==="clear",!0,!0);return()=>{U(ee),ue(!0),C(pt),v(ye.data),z(ye.terrain),re(ye.forecast),x(qn),p([]),d(ee.label||ee.latitude.toFixed(6)+", "+ee.longitude.toFixed(6)),ve({...ye,offset:pt,bearing:E??Dn(ye.data)??180,season:D,day:T,weather:N})}})}function be(){L("주변 지도 읽는 중",async ee=>{const[pe,ye]=await Promise.allSettled([Yi(j,ee),$i(j,{signal:ee})]);if(pe.status==="rejected")throw pe.reason;const Te=pe.value,De=[];return Wi(Te)?(ye.status==="rejected"&&De.push("먼 지형은 불러오지 못했습니다."),()=>{v(Te),z(ye.value||null),ue(!0),C(pt),k!==pt&&re(null),se(De.join(" "))}):()=>se(Te.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ge=j&&Fi(j,k);function Z(){W(),re(null),L("예보 확인 중",async ee=>{const pe=await Ss(ge,{signal:ee,accepted:!0});return()=>{re(pe),G("now"),B("now")}})}Me.useEffect(()=>{a||$()},[a]);function le(){if(!j&&(h.trim()||g.province||m.length)){if(!m.length)return te();const pe=Ce.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!S&&!xe&&!q)return L("선택한 현장 불러오는 중",async pe=>{const ye=await jo(j,pe,j.regional||D==="now"&&T==="now"&&N==="clear",!1,!0);return()=>{v(ye.data),ue(!j.regional),z(ye.terrain),re(ye.forecast),ve({...ye,osm:ye.osm||j.osm,offset:pt,bearing:Dn(ye.data,pt,E)??E??180,season:D,day:T,weather:N})}});if(xe&&xe.expiresAt<=Date.now())return re(null),se("예보가 만료되었습니다. 다시 조회해 주세요.");const ee={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:Cs(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:ge||{latitude:36.8,longitude:127},bearing:he,season:D,day:T,weather:N,data:K?A:null,terrain:K?M:null,offset:k,forecast:xe};q?.detail&&ee.data&&q.data===ee.data&&q.offset===ee.offset&&q.pin?.latitude===ee.pin.latitude&&q.pin?.longitude===ee.pin.longitude&&q.forecast===ee.forecast&&q.terrain===ee.terrain&&q.season===ee.season&&q.day===ee.day&&q.weather===ee.weather&&(ee.detail=q.detail),ve(ee)}function ve(ee){const pe=I();if(!pe)return se("3D 화면을 준비 중입니다.");try{const ye=pn(ee);pe.site.apply(ye),ee.data&&(!q?.data||Ee&&(ee.data!==q.data||ee.offset!==q.offset||ee.bearing!==q.bearing))&&Ve(pe,ee),ee.data||O(pe),de(ee),ke(pe.site.summary()),c(pe.light()),ee.detail&&Se.current&&(Se.current=null,ae("")),f()}catch{W(),se("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Me.useEffect(()=>{if(!q?.detail||a)return;let ee=!1;const pe=kr(q.detail,()=>s.current?.review?.site,({forecast:ye,terrain:Te,data:De=q.data,detail:We=null})=>{if(ee||!s.current?.review)return;const Ne={...q,detail:We,forecast:ye,terrain:Te,data:De};try{s.current.review.site.apply(pn(Ne),!0),De!==q.data&&(v(De),ke(s.current.review.site.summary())),re(ye),z(Te),de(Ne),We||se(ye?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const jt={...q,detail:We};s.current.review.site.apply(pn(jt)),de(jt),se(We?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{ee=!0,pe()}},[s,q,a]),Me.useEffect(()=>{if(!q)return;const ee=new AbortController;let pe=!1;async function ye(){if(!(document.hidden||pe||ee.signal.aborted)){pe=!0;try{let De=q;if(q.forecast)try{const We=await Ss(q.pin,{signal:ee.signal,accepted:!0});if(ee.signal.aborted)return;(We.time!==q.forecast.time||We.expiresAt!==q.forecast.expiresAt)&&(De={...q,forecast:We},de(De),re(Ne=>Ne===q.forecast?We:Ne))}catch{if(ee.signal.aborted)return;if(re(null),q.data){const We={...q,forecast:null};s.current?.review?.site.apply(pn(We)),de(We),se("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else O(s.current?.review),de(null),s.current?.review?.site.apply(null),se("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(De.day==="now"||De!==q)&&s.current?.review?.site.apply(pn(De),!0)}catch{O(s.current?.review),de(null),se("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Te=setInterval(ye,6e4);return document.addEventListener("visibilitychange",ye),()=>{clearInterval(Te),ee.abort(),document.removeEventListener("visibilitychange",ye)}},[s,q]);const ie=(ee,pe,ye,Te)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":ee,children:Object.entries(pe).map(([De,We])=>F.jsx("button",{type:"button","aria-pressed":String(ye)===De,onClick:()=>Te(De),children:We},De))}),[ze,me]=I()?.dimensions||[],Fe=Me.useMemo(()=>q?.data?.full&&ze&&me?Sa(q.data,q.bearing,q.offset,ze,me):null,[q,ze,me]),Oe=Ue?.cutRoads||Fe?.road,Xe=Ue?.omitted||Fe?.building,$e=Ue?.cutBridges||Fe?.bridge,Ke=$e?Oe?"도로·교량":"교량":"도로",Qe=Me.useMemo(()=>za(q?.data,q?.addressPin,q?.offset),[q]),ot=I()?.bounds(),et=!!(q&&j&&!u&&!q.regional&&!l&&!H);return Me.useEffect(()=>(zs(et?()=>fe([{...q.pin,label:"현재 현장",addressPin:q.addressPin,osm:q.osm,officialAddress:q.officialAddress}]):null),()=>zs(null)),[et,q]),F.jsxs(F.Fragment,{children:[_&&q&&!l&&F.jsx(Ri,{api:s,bearing:q.bearing,points:_,initialIndex:0,onPick:oe,onClose:()=>fe(null)}),q?.data?.places?.length>0&&!u&&ot&&I().element.parentElement&&Oo.createPortal(F.jsx(Dr,{canvas:I().element,state:q,dimensions:I().dimensions,onWake:()=>I()?.site?.wake?.()}),I().element.parentElement),q&&!l&&ot&&I().element.parentElement&&Oo.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":q.bearing,"data-buildings":q.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,ot.width-24)+"px"},children:[q.data&&!u&&F.jsx(Pr,{canvas:I().element,action:Ee?"내 건물 확대":"주변 조감도",onPress:()=>Ee?O(I()):Ve(I())}),F.jsxs(Ur,{canvas:I().element,shown:q,overlap:!!(Oe||$e||Xe),children:[q.data?.missing||q.data?.truncated||!q.data&&q.emptyMap?F.jsx("span",{className:"ns-risk",children:q.emptyMap?"지도 자료 없음":q.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Oe||$e||Xe?F.jsx("span",{className:"ns-risk",children:Oe||$e?Ke+" 겹침 가능 · "+(Xe?"건물 겹침 가능":$e?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Qe?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),I().element.parentElement),a&&F.jsxs("div",{className:"ns-editor",ref:Ce,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),q?.data&&!u&&F.jsx("button",{type:"button",onClick:()=>{Ee?O(I()):Ve(I()),f()},children:Ee?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:Q,children:"내 위치"})]}),F.jsx(Ei,{region:g,onChange:ee=>{J(),x(ee),d("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:_i(g),onKeyDown:ee=>{ee.key==="Enter"&&!ee.nativeEvent.isComposing&&(h.trim()||b)&&!H&&(ee.preventDefault(),te())},onChange:ee=>R(ee.target.value)}),F.jsx(hi,{label:"주소",disabled:!!H,onText:R},JSON.stringify([g.province,g.city,g.town,H,h])),!y&&F.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!H,onClick:()=>te(),children:b?"지도":Y?"검색":"위치 설정"})]}),m.length>0&&F.jsx(Li,{api:s,bearing:E,openMap:b&&m[0]?.regional,points:m,onPick:P,onDirect:oe,editor:!0,onAlternate:ee=>{const pe=g.town&&(!/[읍면]$/.test(g.town)||g.village)?ee.number:ee.address;d(pe),te(pe)}}),(g.province||m[0]?.regional||j?.regional)&&F.jsx(Ca,{}),m[0]?.source==="OpenStreetMap"&&fo(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:Ao.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:ee=>{const pe=ee.target.files[0];pe&&(J(),r(null),L("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ye=JSON.parse(await pe.text());if(!Array.isArray(ye)||!ye.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(ye),se("주소록 "+ye.length+"건을 열었습니다.")}}))}})]}),j&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!j.regional&&F.jsx("button",{type:"button",disabled:!!H,onClick:be,children:"주변 지도 보기"}),Ao.weather&&F.jsx("button",{type:"button",disabled:!!H,onClick:Z,children:"현재 예보 조회"})]})]}),H&&F.jsx("div",{role:"status",children:H}),je&&F.jsx("div",{role:"status",className:"ns-notice",children:je}),S&&F.jsxs(F.Fragment,{children:[ze&&me?F.jsx(Ir,{addressPin:Cs(j),data:A,offset:k,setOffset:ee=>{$(),re(null),C(ee)},bearing:he,dimensions:[ze,me]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&F.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:K,onChange:ee=>ue(ee.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",ce!=null&&" · 도로 평행 "+Math.round(he*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ce!=null&&F.jsx("button",{type:"button","aria-pressed":E==null,onClick:()=>X(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((ee,pe)=>F.jsx("button",{type:"button","aria-pressed":(ce==null?he:E)===pe*90,onClick:()=>X(pe*90),children:ee},ee))]}),we&&F.jsx("small",{className:"ns-street",children:we}),S&&ce==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",he,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:he,onChange:ee=>X(+ee.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),ie("계절",{now:"현재",...jr},D,ee=>{B(ee),re(null)}),ie("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},T,G),F.jsx("b",{children:"날씨"}),ie("날씨",co,xe?"":N,ee=>{V(ee),re(null)}),xe&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[co[xe.weather]," · ",xe.temperature," °C · 풍속 ",xe.wind," m/s"]}),F.jsxs("small",{children:[xe.time.replace("T"," ")," 한국 시각부터 ",xe.periodHours,"시간 예보 · 강수량 ",xe.precipitation,"mm"]}),fo(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",K&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Ue&&q?.data===A&&K&&q.bearing===he&&q.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Ue.buildings,"개",Ue.illustrated?" · 대장 면적 기반 배치 추정 "+Ue.illustrated+"개":""," · 겹친 윤곽 ",Ue.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Ue.cutRoads,"곳",Ue.cutBridges?" · 교량 "+Ue.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{J(),x(qn),r(null),d(""),G("now"),B("now"),V("clear"),c(I()?.light()),f()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!H,onClick:le,children:"3D에 적용"})]})]})]})}function Fr(e,[t,i]=[0,0]){const n=[];for(const r of e||[]){if(!r||r.residential||r.size||r.industrial!==!0||!Array.isArray(r.points)||r.points.length<3)continue;let s=1/0,a=-1/0,l=1/0,f=-1/0;for(const c of r.points){if(!Number.isFinite(c?.[0])||!Number.isFinite(c?.[1])){s=NaN;break}s=Math.min(s,c[0]),a=Math.max(a,c[0]),l=Math.min(l,c[1]),f=Math.max(f,c[1])}if(!(a-s>=6&&f-l>=6&&a-s<=250&&f-l<=250))continue;const o=Math.hypot(Math.max(s-t,t-a,0),Math.max(l-i,i-f,0));o<130&&n.push({dist:o,box:[(s+a)/2,(l+f)/2,(a-s)/2,(f-l)/2]})}return n.sort((r,s)=>r.dist-s.dist).slice(0,8).map(r=>r.box)}const Rr=`
 uniform vec4 hallBoxes[8];
 float pavementHint(vec2 en,vec3 c,vec3 view){
  float eye=1.-smoothstep(.28,.65,abs(cameraPosition.y)/max(1.,length(view)));
  float cool=smoothstep(.005,.05,min(c.g,c.b)-c.r)*(1.-smoothstep(.025,.065,abs(c.g-c.b)));
  float mute=1.-smoothstep(.15,.23,max(c.g,c.b)-c.r);
  float weight=eye*cool*mute*smoothstep(.09,.24,c.g)*(1.-smoothstep(.73,.91,c.g));
  if(weight<.001)return 0.;
  float d2=1100.;
  for(int i=0;i<8;i++){
   vec4 box=hallBoxes[i];
   vec2 d=max(abs(en-box.xy)-box.zw,vec2(0.));
   d2=min(d2,dot(d,d));
  }
  return weight*(1.-smoothstep(576.,1024.,d2));
 }
`;function Er(e,t,i,n){if(!(n>0))return[];const r=e.filter(l=>l.jimok==="과"&&l.points?.length>=3).map(l=>({a:l,d:qe(l,t,!0)})).filter(l=>l.d<i*i).sort((l,f)=>l.d-f.d),s=[];let a=3200;for(const{a:l}of r){const[f,o]=Ma(l.points),c=Math.hypot(f,o),u=f/c,h=o/c,d=([v,k])=>v*u+k*h,m=([v,k])=>k*u-v*h,p=v=>{const k=l.points.map(v),C=Math.min(...k),j=Math.max(...k);return[(C+j)/2,(j-C)/2]},[g,x]=p(d),[b,y]=p(m),w=Math.max(1.3-x,d(t)-g-i),M=Math.min(x-1.3,d(t)-g+i),z=Math.max(1.3-y,m(t)-b-i),S=Math.min(y-1.3,m(t)-b+i);for(let v=Math.ceil(w/5);v<=M/5&&a>0;v++)for(let k=Math.ceil(z/4);k<=S/4&&a>0;k++,a--){const C=[u*(g+v*5)-h*(b+k*4),h*(g+v*5)+u*(b+k*4)],j=Math.hypot(C[0]-t[0],C[1]-t[1]);if(j>i)continue;const U=Xo(l.points,C,!0);!U.inside||U.min<1.69||l.holes?.some(A=>{const D=Xo(A,C,!0);return D.inside||D.min<1.69})||s.push({p:C,d:j})}if(!a)break}return s.sort((l,f)=>l.d-f.d).slice(0,n*5).map(l=>l.p)}const Ua=14,Nt=34,uo=135,xn=1.24,Pa=e=>e/2+(e<=6?2.1:4.6);function $o(e,t,i,n,r=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Nt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let a=2;a<=Nt-2;a++){const l=a/Nt,f=i(e.en.map((o,c)=>o+(t.en[c]-o)*l),1.14);if(!f||e.top+(t.top-e.top)*l-2.48*l*(1-l)-f.y<5)return}const s=new nt(0,1,0);for(let a=0;a<e.studs.length;a++){const l=e.studs[a],f=t.studs[a];let o=new nt(l[0],e.top,l[2]);for(let c=1;c<=r;c++){const u=c/r,h=new nt(l[0]+(f[0]-l[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),l[2]+(f[2]-l[2])*u),d=h.clone().sub(o),m=d.length(),p=new gi().setFromUnitVectors(s,d.normalize()),g=h.clone().lerp(o,.5);n.push([g.x,g.y,g.z,.032,m,.032,0,2698545,!1,p]),o=h}}return!0}const In=(e,t)=>e[0]-t[0]||e[1]-t[1],Et=e=>e[0]+","+e[1],_r=(e,t,i)=>{const n=t[0]-e[0],r=t[1]-e[1],s=i[0]-t[0],a=i[1]-t[1];return n*s+r*a>0&&Math.abs(n*a-r*s)<1e-7},Lr=Math.tan(Math.PI/8);function Ko(e,t,i){const n=t[0]-e[0],r=t[1]-e[1],s=i[0]-t[0],a=i[1]-t[1],l=n*s+r*a;return l>0&&Math.abs(n*a-r*s)<=l*Lr}const Vr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(i=>!!e[i]==!!t[i]);function Zo(e){return Ba(e)}const Nr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Tr(e,t){return!Nr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(i=>e[i]===t[i])}function Wr(e){if(e.roads.length<2)return e;const t=new Map;if(Ba(e.roads,t,e.full?.roads),!t.size)return e;function i(r){const s=new Set,a=[];for(const l of r){const f=t.get(l);f?s.has(f)||(s.add(f),a.push(f)):a.push(l)}return a}const n={...e,roads:i(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:i(e.full.roads)}),n}function Ba(e,t,i){const n=[],r=new Map;for(const f of e){if(!f?.points?.length||!f.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of f.points){const h=o.at(-1);(!h||In(h,u))&&o.push(u)}if(o.length<2)continue;const c={...f,points:o,sourceRoad:f};n.push(c);for(const u of[0,o.length-1]){const h=Et(o[u]);r.has(h)||r.set(h,[]),r.get(h).push({row:c,i:u})}}for(const{points:f}of n)for(let o=1;o<f.length-1;o++)r.delete(Et(f[o]));if(i&&i.length>e.length){const f=new Set(e);for(const o of i)if(!f.has(o))for(const c of o.points)r.get(Et(c))?.some(u=>u.row.bridge)&&r.delete(Et(c))}const s=new Map;for(const f of r.values()){if(f.length!==2)continue;const[o,c]=f;if(o.row===c.row||!Vr(o.row,c.row)||t&&!Tr(o.row,c.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];Ko(u(o),o.row.points[o.i],u(c))&&s.set(Et(o.row.points[o.i]),f)}const a=new Set,l=[];for(const f of n){if(a.has(f))continue;const o=s.has(Et(f.points[0]));if(o&&s.has(Et(f.points.at(-1)))||t&&!o&&!s.has(Et(f.points.at(-1))))continue;const c=[];let u=f,h=o;const d=[];for(;u&&!a.has(u);){a.add(u),c.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const x of p){const b=d.at(-1),y=d.at(-2);b&&!In(b,x)||(y&&_r(y,b,x)&&Math.hypot(x[0]-y[0],x[1]-y[1])<2e3&&d.pop(),d.push(x))}const g=s.get(Et(p.at(-1)))?.find(x=>x.row!==u);u=g?.row,h=!!g?.i}In(d[0],d.at(-1))>0&&d.reverse();const m={...f.sourceRoad,points:d};if(t){if(c.length>1)for(const p of c)t.set(p,m)}else l.push(m)}if(!t){for(const f of n)a.has(f)||l.push(f.sourceRoad);return l.sort((f,o)=>In(f.points[0],o.points[0])||In(f.points.at(-1),o.points.at(-1))||f.width-o.width)}}function Or(e){if(!e.some(r=>r[8]))return new Go;const t=new Go(1,1,1,4,1,4),i=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let r=0;r<i.count;r++){const s=i.getX(r),a=i.getZ(r),l=Math.max(Math.abs(s),Math.abs(a));if(!l)continue;const f=Math.hypot(s,a);i.setX(r,l*s/f),i.setZ(r,l*a/f),n.getY(r)||n.setXYZ(r,s/f,0,a/f)}return t.morphAttributes.position=[i],t.morphAttributes.normal=[n],t}function Da(e,t,{e:i,s:n}){const r=i.dx*t.dz-i.dz*t.dx,s=Math.min(t.half,i.r*.88)*Math.abs(r),a=e.get(i.line)||[];for(const l of[-1,1]){const f=n+l*i.r/r,o=Math.min(1.5,.38*i.r);f<-o||f>t.length+o||a.push({c:t,side:l,at:f,half:s})}a.length&&e.set(i.line,a)}function Gr(e,t,i,n){if(!t?.length)return[];const{a:r,b:s,normalA:a,normalB:l,side:f,width:o}=e,c=[(r[1]-s[1])/n,(s[0]-r[0])/n],u=(y,w=c)=>y.map((M,z)=>M-f*(o/2+.15)*w[z]),h=u(r,a),d=u(s,l),[m,p]=i(h),[g,x]=i(d),b=[];for(const y of t){if(y.side!==f)continue;const{c:w,at:M,half:z}=y,S=(g-m)*w.dz-(x-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(g-m,x-p)||Math.abs(S)<.01)continue;const v=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(g-m)*v)*w.dx+(p-w.z+(x-p)*v)*w.dz;if(Math.abs(k-M)>1.6)continue;const C=v*n,j=z*n/Math.abs(S);if(C+j+1.2<0||C-j-1.2>n)continue;const U=h.map((B,T)=>B+(d[T]-B)*v),A=(d[0]-h[0])/n,D=(d[1]-h[1])/n;b.push({lo:C-j,hi:C+j,point:U,tx:A,tz:D})}return b}function Hr(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:n,hi:r,point:s,tx:a,tz:l})=>{if(t<=n-1.2||t>=r+1.2)return!1;const f=Math.hypot(a,l);for(let o=1;o<e.points.length;o++){const[c,u]=e.points[o-1],h=e.points[o][0]-c,d=e.points[o][1]-u,m=h*l-d*a;if(!m||Math.abs(m)<.5*f*Math.hypot(h,d))continue;const p=((s[0]-c)*l-(s[1]-u)*a)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const g=((s[0]-c)*d-(s[1]-u)*h)/m;if(Math.abs(g)<=(r-n)/2)return!0}return!1})}function qr(e,t){const i=[];for(const{lo:r,hi:s}of e)for(const a of[r-1.2,r,s,s+1.2])a>.001&&a<t-.001&&i.push(a);function n(r){let s=0;for(const{lo:a,hi:l}of e)s=Math.max(s,1-Math.max(a-r,r-l,0)/1.2);return s}return{rows:i,depth:n}}const Pe=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Xr=new Set(["school","university","kindergarten","college"]),Yr=new Set(["civic","government","public","hospital","train_station"]),$r=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Ia=new Set(["greenhouse","glasshouse"]),Fa=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ra=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Ea=new Set(["retail","supermarket","commercial","office","hotel"]),Jo=new Set(["factory","industrial","manufacture"]),Qo=new Set(["warehouse","hangar","shed"]);function _a(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let i=0,n=e.length-1;i<e.length;n=i++)t=Math.max(t,Math.hypot(e[i][0]-e[n][0],e[i][1]-e[n][1]));return{area:Math.abs(zt(e))/2,span:t}}function La(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const i=e.industrialZones||[];let n=0,r=0,s=0,a=0,l=e.shops?.length||0,f=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:m,span:p}=_a(h?.points),g=Number(h?.height)||0,x=Number(h?.floors||h?.levels||h?.housingFloors)||0,b=i.length>0&&Array.isArray(h?.points)&&h.points.length>0&&i.some(y=>qe(y,h.points[0],!0)===0);(g>=16||x>=5)&&f++,h?.industrial===!0||Jo.has(d)||Qo.has(d)||!h?.residential&&(b||!d&&x<=3&&(!g||g<=15)&&(p>=20&&m>=240||(x===1||!x&&g>0&&g<=9.5)&&p>=18&&m>=200))&&h?.industrial!==!1?(n++,r+=m,o+=m):Ia.has(d)||Fa.has(d)?(s++,o+=m):Ra.has(d)||h?.residential&&x>0&&x<=3?(a++,o+=m):Ea.has(d)?(l++,o+=m):(h?.residential||d==="apartments")&&(o+=m)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return i.length>0&&n>=1||n>=3&&(n>=(a+l)*.35||r>=o*.4)||n>=2&&r>=1400&&l<=3&&f<=2?"industrial":(s>=1||u||t.length>=2&&t.length<30&&a>=1)&&f<=2&&l<4?"rural":t.length>=3||l>0||f>0?"urban":null}function Va(e,t,i){const n=e.points;if(!i?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const r=n.reduce(([a,l],[f,o])=>[a+f/n.length,l+o/n.length],[0,0]);if(!i.some(a=>qe(a,r,!0)===0&&n.every(([l,f])=>qe(a,[.8*l+.2*r[0],.8*f+.2*r[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:a,area:l}=_a(n),f=l/a;if(a>=22&&f>=4&&f<=10&&a>=3.5*f&&n.every(([o,c],u)=>{const[h,d]=n[(u+1)%4],[m,p]=n[(u+3)%4];return Math.abs((h-o)*(m-o)+(d-c)*(p-c))<.06*l}))return Pe.greenhouse}return Pe.barn}function Kr(e,t,{kind:i,levels:n,hall:r,district:s,area:a=0,span:l=0,inIndustrialZone:f=!1,crops:o}={}){const c=Pe,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return c.apartment;if(Ia.has(u))return c.greenhouse;if(Fa.has(u))return c.barn;if($r.has(u))return c.religious;if(Xr.has(u))return c.school;if(Yr.has(u))return c.civic;if(e.industrial===!0)return Qo.has(u)?c.warehouse:Jo.has(u)?c.factory:r>=32&&n===1?c.warehouse:c.factory;if(u==="apartments")return c.apartment;if(Ra.has(u))return c.house;if(u==="office"||u==="hotel")return n<=4?c.shop:c.other;if(Ea.has(u))return c.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return c.other;if(e.residential)return n>=5||t>=16?c.apartment:c.house;if(!f&&n===1){const h=Va(e,t,o);if(h)return h}if(e.industrial!==!1){if(Qo.has(u))return c.warehouse;if(Jo.has(u))return c.factory;if(r>0&&n===1)return r>=32?c.warehouse:c.factory}return e.size?c.other:(f||s==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(l>=30||a>=420)&&n===1?c.warehouse:c.factory:s==="rural"?n===1&&l>=17&&a>=150&&e.industrial!==!1?c.warehouse:n<=2&&t<=9?c.house:n<=4?c.shop:c.other:s==="urban"?n<=8&&t<=30?c.shop:c.other:t>=6&&t<=20&&n>=2&&n<=5&&i!==5?c.shop:c.other}const Na=new Set(["primary","secondary","tertiary"]),Ta=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Zr=new Set(["asphalt","paved"]),Jr=new Set(["driveway","parking_aisle","alley"]),Qr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),ho=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_n=e=>e!=null&&!["no","false","0"].includes(String(e));function el(e){return e.frontage===!1?!1:(Na.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_n(e.bridge)&&!_n(e.tunnel)&&!e.tracktype&&!_n(e.ramp)&&!_n(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Ta.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function es(e,t){const i=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(i)&&i>=.8&&i<=10?i:null}function Uo(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?es(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&es(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function tl(e){const t=[],i=new Set;for(const n of e.slice(0,650)){if(!n||i.has(n))continue;i.add(n);const r=n.points;if(!Array.isArray(r)||r.length<3||r.length>128||!r.every(ho))continue;let s=0,a=0;for(const[o,c]of r)s+=o,a+=c;const l=Number(n.floors??n.levels??n.housingFloors)||0,f=Qr.has(n.building)||l>=3||Number(n.height)>=9;t.push([s/r.length,a/r.length,f])}return t}function nl(e){const t=[];if(!Array.isArray(e))return t;for(const i of e.slice(0,300))ho(i?.point)&&t.push(i.point);return t}function ol({a:e,dx:t,dy:i,length:n},r,s){let a=0,l=0;for(const[f,o,c]of r){const u=f-e[0],h=o-e[1],d=u*t+h*i;if(d>=-30&&d<=n+30&&Math.abs(t*h-i*u)<=60){if(++a>=3)return!0;c&&l++}}return!!(a>=2&&(l>=1||s.some(([f,o])=>{const c=f-e[0],u=o-e[1],h=c*t+u*i;return h>=-25&&h<=n+25&&Math.abs(t*u-i*c)<=48})))}function sl({line:e,a:t,dx:i,dy:n,length:r},s,a){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Jr.has(e.service)||e.surface&&!Zr.has(e.surface)||s.length<6)return!1;let l=0,f=0,o=0;for(const[c,u,h]of s){const d=c-t[0],m=u-t[1],p=d*i+m*n,g=Math.abs(i*m-n*d);p>=-25&&p<=r+25&&g<=55&&(l++,h&&o++,p>=-18&&p<=r+18&&g<=36&&f++)}return!!(s.length>=10&&l>=6&&f>=3||l>=4&&f>=2&&(o>=2||a.some(([c,u])=>{const h=c-t[0],d=u-t[1],m=h*i+d*n;return m>=-25&&m<=r+25&&Math.abs(i*d-n*h)<=45})))}function al(e,t){const{line:i,a:n,dx:r,dy:s,length:a}=e;let l=0,f;for(const o of t){if(o.line===i||!(o.oneway||e.oneway)||Math.abs(o.dx*r+o.dy*s)<.94)continue;const c=o.a[0]-n[0],u=o.a[1]-n[1],h=c*r+u*s,d=h+o.length*(o.dx*r+o.dy*s),m=Math.max(0,Math.min(h,d)),p=Math.min(a,Math.max(h,d));if(p<=m)continue;const g=p-m<Math.min(4,.6*a,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((m+p)*.5-h)/(d-h),b=r*u-s*c+x*o.length*(r*o.dy-s*o.dx),y=(i.width+o.line.width)*.5;if(Math.abs(b)<y*.55||Math.abs(b)>y+10)continue;const w=b>0?1:2;if(g){const M=f;if(f={q:o,side:w,span:p-m},!M||M.side!==w||M.q.line!==o.line||M.q.index+1!==o.index||M.q.dx*o.dx+M.q.dy*o.dy<1-1e-8||Math.abs(o.dx*r+o.dy*s)<1-1e-8||M.span+p-m<a-1e-8)continue}l|=w}return l}function il(e,t,i){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+n),s=i*r;(n<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(r):Math.abs(s))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*s,t.edge.a[1]+t.dy*s])}function rl(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],i=tl(t),n=nl(e.shops),r=La(e)==="urban",s=[],a=[];let l=2048;const f=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!el(u)||!Array.isArray(u.points))continue;const h=Uo(u,1),d=Uo(u,-1),m=h!==null||d!==null;(h||d?f:o).push({line:u,explicit:m})}for(const{line:u,explicit:h}of f.concat(o).slice(0,130)){const d=_n(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&l>0&&s.length<768;m++,l--){const p=u.points[m-1],g=u.points[m];if(!ho(p)||!ho(g))continue;const x=g[0]-p[0],b=g[1]-p[1],y=Math.hypot(x,b);y>=.05&&s.push({line:u,explicit:h,oneway:d,index:m,a:p,b:g,dx:x/y,dy:b/y,length:y})}}s.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const c=new Map;for(const u of s){const{line:h,a:d,b:m,dx:p,dy:g,explicit:x}=u,b=h.lanes>=4&&h.width>=10&&(Ta.has(h.surface)||!h.surface&&r),y=Na.has(h.roadClass)&&h.width>=5&&(b||ol(u,i,n)),w=r&&sl(u,i,n);if(!x&&!y&&!w)continue;const M=al(u,s),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||Uo(h,S)===!1)continue;const v=es(h,S)??z,k=S*(h.width*.5+v*.5+.15),C=([A,D])=>[A-g*k,D+p*k],j={a:C(d),b:C(m),width:v,owner:h,side:S},U=c.get(S);if(U?.line===h&&il(U,{...u,edge:j},k),c.set(S,{...u,edge:j}),a.push(j),a.length===384)return a}}return a}const Is=e=>Number.isFinite(e)&&Math.abs(e)<=St+.01,ll=e=>Array.isArray(e)&&e.length===2&&Is(e[0])&&Is(e[1]),gs=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(ll),Po=e=>gs(e,3)&&Math.abs(zt(e))>2,Bo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],po=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),ts=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function cl({latitude:e,longitude:t}={}){const i=[[0,-St],[0,St],[1,-St],[1,St]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,r=2**14,s=2*Math.PI*6378137*Math.cos(n)/r,a=(t+180)*r/360,l=(1-Math.asinh(Math.tan(n))/Math.PI)*r/2;i.push([0,(Math.round(a)-a)*s],[1,(l-Math.round(l))*s])}return(n,r)=>i.some(([s,a])=>Math.abs(n[s]-a)<.05&&Math.abs(r[s]-a)<.05)}function io(e,t,i,n){const r=po(t,i);if(r<2)return!1;const s=(i[0]-t[0])/r,a=(i[1]-t[1])/r,l=u=>(u[0]-t[0])*s+(u[1]-t[1])*a,f=u=>(u[0]-t[0])*a-(u[1]-t[1])*s,o=l(e.a),c=l(e.b);return Math.min(o,c)>=-1.5&&Math.max(o,c)<=r+1.5&&Math.abs(o-c)>=.96*po(e.a,e.b)&&Math.max(Math.abs(f(e.a)),Math.abs(f(e.b)))<=n}function fl(e,t,i,n){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let s=4e5;for(const a of t){if(!["wall","fence"].includes(a.kind))continue;const l=ts(a.a,a.b,.5);for(const f of i){const o=f.points;if(s-=o.length,s<0)return;if(f.holes?.length||!o.some((h,d)=>{const m=o[(d+1)%o.length];return!n(h,m)&&io(a,h,m,8)}))continue;const c=qe(f,l,!0);if(c<.25||c>64)continue;r.every(h=>!gs(h?.points,2)||(s-=h.points.length,s<0)?!1:qe(h,l,!1)>(Math.sqrt(c)+(h.width/2||2.5)+.5)**2)&&(a.residential=!0);break}}}function ul(e){const t=[],i=cl(e?.origin||{}),n=new Set;let r=1600;function s(o,c,u,h=!1,d,m=!1,p=!1){const g=po(o,c);if(g<.5||g>r||t.length>=160||i(o,c))return;const x=[o,c].map(b=>b.map(y=>Math.round(y*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),r-=g,t.push({a:o.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of Bo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!gs(o.points,2)))for(let c=1;c<o.points.length;c++){if(o.inferred){const u=o.points[c-1],h=o.points[c];if(i(u,h)||t.some(d=>io(d,u,h,1.6)||io({a:u,b:h},d.a,d.b,1.6)))continue}if(s(o.points[c-1],o.points[c],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const a=Bo(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Po(o.points))return!1;const c=o.housingFloors??o.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(zt(o.points))>=240});if(!a.length)return t;if(!e.estates?.length)return fl(e,t,a,i),t;const l=t.filter(o=>["wall","fence"].includes(o.kind));let f=5e5;for(const o of Bo(e.estates,20)){if(!Po(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:c,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Po))continue;const h=u.reduce((m,p)=>m+p.length,c.length),d=m=>(f-=h,f>=0&&qe(o,m,!0)===0);if(!a.some(m=>m.points.every(d))){if(f<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],g=c[(m+1)%c.length],x=po(p,g);if(i(p,g))continue;for(const v of l)!v.residential&&io(v,p,g,1.5)&&(v.residential=!0);if(x<6||t.length>=160||r<.5)continue;const b=(g[0]-p[0])/x,y=(g[1]-p[1])/x,w=v=>(v[0]-p[0])*b+(v[1]-p[1])*y,M=v=>Math.abs((v[0]-p[0])*y-(v[1]-p[1])*b)<1.5;if(t.some(v=>M(v.a)&&M(v.b)&&Math.min(w(v.a),w(v.b))<x&&Math.max(w(v.a),w(v.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let v=0;v<z&&(s(ts(p,g,v/z+S),ts(p,g,(v+1)/z-S),"hedge",!0),!(t.length>=160||r<.5));v++);}}return t}const hl=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Fs=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Rs=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function dl(e,t,i,n,r,s){const a=s*s;for(const l of e){const f=l.b[0]-l.a[0],o=l.b[1]-l.a[1],c=Math.hypot(f,o);if(c<.4||Math.abs((f*n+o*r)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-l.a[0])*f+(i-l.a[1])*o)/(c*c))),h=l.a[0]+f*u-t,d=l.a[1]+o*u-i;if(h*h+d*d<=a)return!0}return!1}function pl(e,t,i,n,r){for(const s of e){if(s.owner!==t||s.side!==i)continue;const a=s.b[0]-s.a[0],l=s.b[1]-s.a[1],f=a*a+l*l;if(f<.01)continue;const o=((n-s.a[0])*a+(r-s.a[1])*l)/f;if(o>=-.05&&o<=1.05)return s.width||2}return 0}function ml(e,t,i=[],n=[]){const r=t?.elevation;if(typeof r!="function"||!Array.isArray(e?.roads))return[];const s=[];let a=1400;for(const l of e.roads.slice(0,160)){if(s.length>=96||a<4)break;if(!l||l.bridge||l.tunnel||!hl.has(l.roadClass)||Fs.has(l.highway)||Fs.has(l.subclass))continue;const f=Number(l.width);if(!Number.isFinite(f)||f<3.5||f>40||!Array.isArray(l.points)||l.points.length<2)continue;const o=f*.5;for(let c=1;c<l.points.length&&s.length<96&&a>=4;c++){const u=l.points[c-1],h=l.points[c];if(!Rs(u)||!Rs(h))continue;const d=h[0]-u[0],m=h[1]-u[1],p=Math.hypot(d,m);if(p<3.5)continue;const g=d/p,x=m/p,b=Math.max(1,Math.ceil(p/6));for(const y of[1,-1]){const w=-x*y,M=g*y,z=[];for(let S=0;S<b;S++){const v=S/b,k=(S+1)/b,C=(v+k)*.5,j=u[0]+d*C,U=u[1]+m*C;if(Math.max(Math.abs(j),Math.abs(U))>St-4)continue;const A=pl(i,l,y,j,U),D=r(j+w*o,U+M*o),B=r(j+w*(o+A+4.5),U+M*(o+A+4.5)),T=r(j+w*(o+A+9),U+M*(o+A+9));if(![D,B,T].every(Number.isFinite))continue;const G=T-D,N=B-D;let V=null,E=0,X=0;if(G>=2&&N>=.65?(V="retaining",E=o+(A>0?A+.42:.52),X=Math.min(4.2,Math.max(2,Math.round(G*10)/10))):G<=-2&&N<=-.65&&A===0&&(V="guardrail",E=o+.36,X=.83),!V)continue;const K=j+w*E,ue=U+M*E;if(dl(n,K,ue,g,x,2.4))continue;const ce=z[z.length-1];ce&&ce.kind===V&&Math.abs(ce.offsetDist-E)<.35&&Math.abs(ce.t1-v)<1e-6?(ce.t1=k,ce.height=Math.max(ce.height,X)):z.push({t0:v,t1:k,kind:V,offsetDist:E,height:X})}for(const S of z){if(s.length>=96||a<4)break;const v=(S.t1-S.t0)*p;if(v<4)continue;const k=Math.min(v,a),C=S.t0+k/p,j=[u[0]+d*S.t0+w*S.offsetDist,u[1]+m*S.t0+M*S.offsetDist],U=[u[0]+d*C+w*S.offsetDist,u[1]+m*C+M*S.offsetDist];a-=k,s.push({a:j,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:l})}}}}return s}function Wa(e,t,i,n,r=[0,0],s,a=null){const l=rl(e),f=ul(e),o=[],c=a?ml(e,a,l,f):[];if(!l.length&&!f.length&&!c.length)return o;const u=(v,k)=>v&&v[0]*v[0]+v[1]*v[1]>4/3?Math.hypot(...v)*(k/2+.15):0,h=l.reduce((v,k)=>Math.max(v,k.width*.5+.75,u(k.normalA,k.width),u(k.normalB,k.width)),2),d=new Map,m=v=>Math.floor(v/14),p=e.full||e;let g=42e3,x=12e5;function b(v,k,C=!1,j=!1,U=!1,A=!1){const D=v.points;if(!D?.length)return;let B=1/0,T=1/0,G=-1/0,N=-1/0;for(const[X,K]of D)B=Math.min(B,X),G=Math.max(G,X),T=Math.min(T,K),N=Math.max(N,K);const V=k+h,E={row:v,r:k,closed:C,gate:j,building:U,road:A,cost:D.length+(v.holes||[]).reduce((X,K)=>X+K.length,0)};for(let X=m(B-V);X<=m(G+V);X++)for(let K=m(T-V);K<=m(N+V);K++){if(--g<0)return;const ue=X*100+K;d.has(ue)||d.set(ue,[]),d.get(ue).push(E)}}for(const v of p.roads||[])v.bridge||b(v,Math.min(20,v.width/2||2.5)+.33,!1,!1,!1,!0);for(const v of p.buildings||[])b(v,.32,!0,!1,!0);for(const v of e.extra||[])b(v,.32,!0,!1,!0);for(const v of p.land||[])["water","beach"].includes(v.kind)&&b(v,.3,!0);for(const v of e.gates||[])b({points:[v]},2.5,!1,!0);const y=new Set;for(const v of e.roads||[])!v.bridge&&qe(v,r,!1)<(v.width/2)**2&&y.add(v);const w=(v,k,C,j,U,A=!1,D="walk",B=k)=>{const[T,G]=t(v);if(Math.max(Math.abs(v[0]),Math.abs(v[1]))+k>St||ms(e,v)||!y.has(C)&&Math.abs(T)<i/2+k+1&&Math.abs(G)<n/2+k+1)return!1;const N=D==="guardrail"||D==="retaining";for(const{row:V,r:E,closed:X,gate:K,building:ue,road:ce,cost:he}of d.get(m(v[0])*100+m(v[1]))||[]){if(V===C||K&&D==="walk"||A&&ue)continue;if((x-=he)<0)return!1;const we=K?(V.points[0][0]-v[0])**2+(V.points[0][1]-v[1])**2:qe(V,v,X),xe=N&&ce?Math.max(.5,E-.33+B+.08):E+k;if(we<xe*xe&&!(U.length&&Hr(V,j,U)))return!1}return!0},M=(v,k,C,j,U,A,D,B)=>{if(w(v,k,A,D,B))return C;if(!w(v,k,A,D,B,!0))return 0;const T=v[0]-j*(C*.5+.15),G=v[1]-U*(C*.5+.15),N=(d.get(m(v[0])*100+m(v[1]))||[]).filter(E=>E.building);for(const E of N)if((x-=E.cost)<0||qe(E.row,[T,G],!0)<.22*.22)return 0;const V=[C,1.5,1.15,.85].filter((E,X,K)=>E<=C&&(X===0||K[X-1]-E>.05));e:for(const E of V){const X=(E+.15)*.5,K=T+j*X,ue=G+U*X;for(const ce of N){if((x-=ce.cost)<0)return 0;if(qe(ce.row,[K,ue],!0)<(X+.12)**2)continue e}return E}return 0};let z=9e3;function S(v){const{a:k,b:C,owner:j,kind:U="walk",residential:A,side:D,normalA:B,normalB:T}=v,G=v.width??(U==="hedge"?.76:A?.5:.24),N=C[0]-k[0],V=C[1]-k[1],E=Math.hypot(N,V);if(!(E>.05))return;const X=Math.ceil(E/1.25),K=_=>[k[0]+N*_/X,k[1]+V*_/X],ue=U==="walk"?-V/E*(D||1):0,ce=U==="walk"?N/E*(D||1):0,he=U==="walk"&&j?Gr(v,s?.get(j),t,E):[],we=Math.hypot(G/2,E/(2*X)),xe=u(B,G),re=u(T,G),je=xe&&!w(k,xe,j,0,he,!1,U,G/2),se=re&&!w(C,re,j,E,he,!1,U,G/2);let H=-1,ae=G;for(let _=0;_<=X;_++){if(--z<0||x<0||g<0||o.length>=420)return;const q=_<X&&!(_===0&&je)&&!(_===X-1&&se)?U==="walk"?M(K(_+.5),we,G,ue,ce,j,(_+.5)*E/X,he):w(K(_+.5),we,j,(_+.5)*E/X,he,!1,U,G/2)?G:0:0;if(q>0)H<0?(H=_,ae=q):q<ae&&(ae=q);else if(H>=0){if((_-H)*E/X>=Math.min(E,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const de={a:K(H),b:K(_),kind:U,width:G,...v.height!=null?{height:v.height}:{},...v.agri?{agri:!0}:{},...v.stone?{stone:!0}:{},residential:A,side:D,dropA:H>0,dropB:_<X,...U==="walk"&&ae<G-1e-6?{backLimit:ae-G*.5}:{},normalA:H===0?B:null,normalB:_===X?T:null},Ue=H*E/X;if(he.length&&(de.bands=he.filter(ke=>ke.hi+1.2>Ue&&ke.lo-1.2<_*E/X).map(ke=>({lo:ke.lo-Ue,hi:ke.hi-Ue}))),U==="walk"&&(de.normalA||de.normalB)){const ke=Ee=>Ee?(N*Ee[0]+V*Ee[1])/E:0,Se=D*(ke(de.normalB)-ke(de.normalA)),Ce=(_-H)*E/X,Be=de.backLimit??G/2;Ce+Math.min((-G/2-.15)*Se,Be*Se)>.001?o.push(de):Se<0&&de.dropA!==de.dropB&&!de.bands?.length&&(de.backLimit=Math.min(Be,(Ce-.02)/-Se),o.push(de))}else o.push(de)}H=-1,ae=G}}}for(const v of l)S(v);for(const{a:v,b:k,width:C}of o)b({points:[v,k]},C/2);for(const v of f)S(v);for(const v of c)S(v);return o}const Do=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Es(e,t){const i=[],n=new Map;for(const s of e){const a=s.width/2;if(!(a>=1.25))continue;let l=0;for(let f=1;f<s.points.length;f++){const[o,c]=s.points[f-1],[u,h]=s.points[f],d=Math.hypot(u-o,h-c);d<.01||(i.push({line:s,x:o,z:c,u,v:h,start:l,length:d,r:a,dx:(u-o)/d,dz:(h-c)/d,left:Math.min(o,u)-a,right:Math.max(o,u)+a,low:Math.min(c,h)-a,high:Math.max(c,h)+a}),l+=d)}}function r(s,a,l,f,o){const c=s.r>=Do(s.line);if(!c&&!(t&&s.r>=1.5))return;const u=s.start+Math.max(0,Math.min(a,s.length)),h=(l.r+s.r*o+.55)/f,d=Math.min(18,h);let m=u-d,p=u+d;if(t&&s.r>=1.5){const x=t.get(s.line)||[];x.push([m,p]),t.set(s.line,x)}if(!c)return;const g=n.get(s.line)||[];if(h>18){let x=Math.max(-a,-h),b=Math.min(s.length-a,h);const y=s.dx*l.dx+s.dz*l.dz;if(Math.abs(y)>1e-8){const w=(s.x+a*s.dx-l.x)*l.dx+(s.z+a*s.dz-l.z)*l.dz,M=s.r*f+.55,z=(-M-w)/y,S=(l.length+M-w)/y,v=(-.55-w)*y,k=(l.length+.55-w)*y,C=(l.r+.55)*f;x=Math.max(x,Math.min(z,S),Math.min(v,k)-C),b=Math.min(b,Math.max(z,S),Math.max(v,k)+C)}b>x&&(m=Math.min(m,s.start+a+x),p=Math.max(p,s.start+a+b))}g.push([m,p]),n.set(s.line,g)}i.sort((s,a)=>s.left-a.left);for(let s=0;s<i.length;s++){const a=i[s];for(let l=s+1;l<i.length&&i[l].left<=a.right;l++){const f=i[l];if(a.line===f.line||a.high<f.low||a.low>f.high||a.r<Do(a.line)&&f.r<Do(f.line)&&!t||a.line.bridge===!0!=(f.line.bridge===!0))continue;const o=a.dx*f.dz-a.dz*f.dx,c=Math.abs(o);if(c<.14)continue;const u=f.x-a.x,h=f.z-a.z,d=(u*f.dz-h*f.dx)/o,m=(u*a.dz-h*a.dx)/o,p=f.r+(a.line.roadClass&&f.line.roadClass?1.2:0),g=a.r+(a.line.roadClass&&f.line.roadClass?1.2:0);if(d<-p||d>a.length+p||m<-g||m>f.length+g)continue;const x=Math.abs(a.dx*f.dx+a.dz*f.dz);r(a,d,f,c,x),r(f,m,a,c,x)}}for(const s of n.values())s.sort((a,l)=>a[0]-l[0]);return n}const ns=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),gl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function vl(e,t){if(!Array.isArray(e)||e.length<2)return e;const i=[];for(const s of e){const a=(s?.width||0)/2;if(!(!s||s.bridge===!0||ns.has(s.roadClass)||!(a>=1.25)||!Array.isArray(s.points)||s.points.length<2))for(let l=1;l<s.points.length;l++){const[f,o]=s.points[l-1],[c,u]=s.points[l],h=Math.hypot(c-f,u-o);h<.05||i.push({line:s,x:f,y:o,dx:(c-f)/h,dy:(u-o)/h,len:h,r:a})}}if(!i.length)return e;let n=!1;const r=e.map(s=>{const a=s?.points,l=(s?.width||0)/2;if(!s?.roadClass||s.bridge===!0||ns.has(s.roadClass)||!(l>=1.25)||!Array.isArray(a)||a.length<2)return s;let f=null;for(const c of[0,a.length-1]){const u=a[c],h=a[c===0?1:c-1],d=u[0]-h[0],m=u[1]-h[1],p=Math.hypot(d,m);if(p<.05)continue;const g=d/p,x=m/p;let b=!1,y=null,w=1/0;for(const M of i){if(M.line===s)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,v=M.y+M.dy*z,k=Math.hypot(S-u[0],v-u[1]);if(k<=.05){b=!0;break}if(k>M.r+1.8)continue;const C=g*M.dy-x*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],A=M.y-u[1],D=(U*M.dy-A*M.dx)/C,B=(U*x-A*g)/C,T=M.r+Math.max(2.4,l*.8);if(D<=0||D>T||B<-.8||B>M.len+.8)continue;const G=Math.max(0,Math.min(M.len,B)),N=D+Math.abs(B-G);N<w&&(w=N,y=[M.x+M.dx*G,M.y+M.dy*G])}!b&&y&&(f??=a.map(M=>[M[0],M[1]]),f[c]=y)}if(!f)return s;n=!0;const o={...s,points:f};return t?.set(s,o),o});return n?r:e}function xl(e,t){if(!Array.isArray(e)||e.length<2)return[];const i=[];for(const l of e){const f=(l?.width||0)/2;if(!l?.roadClass||l.bridge===!0||ns.has(l.roadClass)||gl.has(l.surface)||/^grade[2-5]$/.test(l.tracktype)||!(f>=1.5)||!Array.isArray(l.points)||l.points.length<2)continue;const o=l.points.map(t);for(let c=1;c<o.length;c++){const[u,h]=o[c-1],[d,m]=o[c],p=Math.hypot(d-u,m-h);p>=1.2&&i.push({line:l,x:u,z:h,u:d,v:m,len:p,r:f,dx:(d-u)/p,dz:(m-h)/p})}}if(i.length<2)return[];const n=new Map,r=72;let s=null;for(let l=0;l<i.length;l++){const f=i[l];for(let o=l+1;o<i.length;o++){const c=i[o];if(f.line===c.line)continue;const u=f.dx*c.dz-f.dz*c.dx;if(Math.abs(u)<.32)continue;const d=c.x-f.x,m=c.z-f.z,p=(d*c.dz-m*c.dx)/u,g=(d*f.dz-m*f.dx)/u;if(p<-c.r*.6||p>f.len+c.r*.6||g<-f.r*.6||g>c.len+f.r*.6)continue;const x=f.x+f.dx*Math.max(0,Math.min(f.len,p)),b=f.z+f.dz*Math.max(0,Math.min(f.len,p)),y=x*x+b*b;if(s&&y>s.distance)continue;const w=Math.round(x*2)+":"+Math.round(b*2);let M=n.get(w);const z=[];if(p>1.4&&z.push({line:f.line,dx:-f.dx,dz:-f.dz,r:f.r,avail:p}),f.len-p>1.4&&z.push({line:f.line,dx:f.dx,dz:f.dz,r:f.r,avail:f.len-p}),g>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:g}),c.len-g>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-g}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,v)=>S.ang-v.ang);for(let S=0;S<z.length;S++){const v=z[S],k=z[(S+1)%z.length];if(v.line===k.line)continue;let C=k.ang-v.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const j=Math.round(v.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(j))continue;const U=Math.sin(C),A=Math.cos(C),D=(k.r+v.r*A)/U,B=(v.r+k.r*A)/U,T=Math.min(4.6,Math.max(1.8,Math.min(v.r,k.r)*.9)),G=T/Math.tan(C/2);if(D+G>v.avail+1.2||B+G>k.avail+1.2)continue;if(!M&&(M={centre:w,distance:y,corners:new Map},n.set(w,M),n.size>r&&(n.delete(s.centre),s=null),n.size===r))for(const q of n.values())(!s||q.distance>s.distance)&&(s=q);const N=[-v.dz,v.dx],V=x+v.dx*D+N[0]*v.r,E=b+v.dz*D+N[1]*v.r,X=V+v.dx*G,K=E+v.dz*G,ue=V+k.dx*G,ce=E+k.dz*G,he=X+N[0]*T,we=K+N[1]*T,xe=Math.atan2(K-we,X-he);let re=Math.atan2(ce-we,ue-he)-xe;for(;re>Math.PI;)re-=Math.PI*2;for(;re<-Math.PI;)re+=Math.PI*2;const je=4,se=[];for(let q=0;q<=je;q++){const de=xe+re*q/je;se.push([he+Math.cos(de)*T,we+Math.sin(de)*T])}const H=V+(x-V)*.12,ae=E+(b-E)*.12,_=v.r<=k.r?v.line:k.line,fe=[];for(let q=0;q<je;q++)fe.push([[H,.1192,ae],[se[q][0],.1192,se[q][1]],[se[q+1][0],.1192,se[q+1][1]]]);M.corners.set(j,{line:_,tris:fe})}}}}const a=[];for(const l of[...n.values()].sort((f,o)=>f.distance-o.distance))if(a.length+l.corners.size<=r&&a.push(...l.corners.values()),a.length===r)break;return a}function Oa(e,t,i){if(!e)return[[0,1,1]];const n=[];let r=0;for(const[s,a]of e){if(s>=t+i)break;const l=Math.max(0,(s-t)/i),f=Math.min(1,(a-t)/i);f<=r||(l>r&&n.push([r,l,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=f:n.push([Math.max(r,l),f,0]),r=f)}return r<1&&n.push([r,1,1]),n}function Ga(e,t){const i=[];for(let n=1;n<e.length-1;n++){const[r,s]=e[n],a=e[n-1],l=e[n+1],f=r-a[0],o=s-a[1],c=l[0]-r,u=l[1]-s,h=Math.hypot(f,o),d=Math.hypot(c,u);if(Math.min(h,d)<.01)continue;const m=1+(f*c+o*u)/(h*d);m<.5||t*Math.abs(f*u-o*c)/(h*d*m)>.45*Math.min(h,d)||(i[n]=[(o/h+u/d)/m,-(f/h+c/d)/m])}return i}const bl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ha(e,t,i){const n=e.points;if(e.bridge||!bl.has(e.roadClass)||n.length<3||i.left<4)return e;const r=e.width,s=r/2;if(!(r>=3&&r<=40))return e;const a=[n[0]];let l=0;for(let f=1;f<n.length-1;f++){const o=n[f],[c,u]=o,h=c-n[f-1][0],d=u-n[f-1][1],m=n[f+1][0]-c,p=n[f+1][1]-u,g=Math.hypot(h,d),x=Math.hypot(m,p);l+=g;const b=Math.atan2(h*p-d*m,h*m+d*p),y=Math.abs(b);if(y<.045||y>1.96||Math.min(g,x)<.85){a.push(o);continue}const w=Math.tan(y/2),M=Math.min(Math.max(13,r*3.1),.43*Math.min(g,x)/w,Math.min(3.4,r*.29)/(1-Math.cos(y/2))),z=M*w,S=Math.max(3,Math.ceil(y/.063));if(M<s+3.2||S>i.left||t?.some(([A,D])=>A<l+z&&D>l-z)){a.push(o);continue}const v=h/g,k=d/g,C=Math.sign(b),j=c-v*z,U=u-k*z;a.push([j,U]);for(let A=1;A<S;A++){const D=y*A/S,B=M*Math.sin(D),T=C*M*(1-Math.cos(D));a.push([j+v*B-k*T,U+k*B+v*T])}a.push([c+z*m/x,u+z*p/x]),i.left-=S}return a.push(n.at(-1)),a.length===n.length?e:{...e,points:a}}function os(e){const t=Wr(e),i=new Map,n=vl(t.roads,i),r=n===t.roads?t:{...t,roads:n},s=new Map,a=Es(r.roads,s),l={left:640},f=r.roads.map((c,u)=>{const h=Ha(c,s.get(c),l);return h!==c&&i.set(t.roads[u],h),h});if(!i.size)return{visual:t,junctions:a};const o={...t,roads:f};return t.full&&(o.full={...t.full,roads:t.full.roads.map(c=>i.get(c)||c)}),{visual:o,junctions:Es(f)}}const Xt=1024,dt=Xt/2;let yl,wl;function _s(e=!1){const t=new Uint8Array(Xt*Xt*4);let i=3417;const n=()=>(i=i*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let l=function(c,u,h,d,m,p){const g=Math.cos(m),x=Math.sin(m),b=Math.ceil(Math.abs(g*h)+Math.abs(x*d)),y=Math.ceil(Math.abs(x*h)+Math.abs(g*d)),w=1/(h*h),M=1/(d*d);for(let z=Math.max(4,Math.floor(u)-y);z<=Math.min(dt-5,u+y);z++){const S=z-u;for(let v=Math.max(4,Math.floor(c)-b);v<=Math.min(dt-5,c+b);v++){const k=v-c,C=g*k+x*S,j=g*S-x*k;if(C*C*w+j*j*M>1||e&&p&&!s&&Math.abs(j)>d*(1-C*C*w))continue;const U=(a+z*Xt+v)*4;p&&z>(s?54:88)?(t[U]=Math.min(225,e?p*(j>0?1.18:.71):Math.max(t[U],p*(j>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},f=function(c,u,h,d,m,p){const g=Math.cos(h)*d,x=Math.sin(h)*d;if(l(c+g*.5,u+x*.5,d*.56,m,h,0),c+=g,u+=x,p>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let y=-1;y<=1;y++){const w=h+b+y*(.48+n()*.6),M=y===0?.75+n()*.12:.55+n()*.24;f(c-y*y*g*.19,u-y*y*x*.19,w,d*M,m*.7,p-1)}}if(p<=2){const b=76+n()*66+.035*u;for(let y=0;y<(p?9:19);y++){const w=n()*6.283,M=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;l(c+Math.cos(w)*M,u+Math.sin(w)*M,z,z*(.34+.28*n()),w+n()*.8,b*(.58+n()*.58))}}},o=function(c,u,h,d,m,p){const g=Math.cos(h)*d,x=Math.sin(h)*d;l(c+g*.5,u+x*.5,d*.55,m,h,0);const b=c+g,y=u+x;if(p>0){const w=p>=3?3:2;for(let M=0;M<w;M++){const z=(M+.35)/w,S=c+g*z,v=u+x*z;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,v,C,d*(.54-.12*z)*(1+.18*n()),m*.66,p-1)}}o(b,y,h+(n()-.5)*.16,d*(.64+.1*n()),m*.72,p-1)}if(p<=2){const w=68+n()*58+.032*y,M=p?14:26;for(let z=0;z<M;z++){const S=h+(n()-.5)*2.35,v=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;l(b+Math.cos(S)*v,y+Math.sin(S)*v,k,k*(.14+.09*n()),S,w*(.54+n()*.54))}}};const s=r>=2,a=dt*((r&1)+(r>>1)*Xt);if(e){let c=function(u,h,d,m,p){const g=Math.cos(d)*m,x=Math.sin(d)*m;if(l(u+g*.5,h+x*.5,m*.53,.9+p*1.1,d,0),p)for(let b=-1;b<=1;b++){const y=b===0?1:.54+.36*n(),w=b*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-d);c(u+g*y,h+x*y,d+w,m*(b===0?.78:.63+.15*n()),p-1)}else{const b=85+n()*100,y=s?32:11;for(let w=0;w<y;w++){const M=w/y,z=d+(w%2?1:-1)*(.45+.86*n()),S=s?13+17*n():10+11*n(),v=u+g*M+Math.cos(z)*S*.84,k=h+x*M+Math.sin(z)*S*.84;l(v,k,S,S*(s?.14:.38+.19*n()),z,b*(.65+.58*n()))}}};c(256,5,Math.PI*.5,125,4);for(const u of[-1,1])c(256,80,1.57+u*.85,108,3)}else if(s){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const c of[-1,1])o(256,52,1.57+c*(.78+.22*n()),92+n()*16,4.2,3)}else{f(256,6,1.57+(n()-.5)*.2,115,6,5);for(const c of[-1,1])f(256,56,1.57+c*(.64+.34*n()),85+n()*15,4,4)}if(!e){const c=new Float32Array(dt*dt);for(const u of[51,22,9,4]){const h=Math.ceil(dt/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<dt;p++){const g=p/u,x=g%1;for(let b=0;b<dt;b++){const y=b/u,w=y%1,M=Math.floor(y)+Math.floor(g)*h;c[p*dt+b]+=m*((1-x)*((1-w)*d[M]+w*d[M+1])+x*((1-w)*d[M+h]+w*d[M+h+1]))}}}for(let u=0;u<dt;u++)for(let h=0;h<dt;h++){const d=(a+u*Xt+h)*4;if(!t[d+2])continue;const m=c[u*dt+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+m*1.75)),m<-51&&(t[d+2]=0)}}}return t}function qa(e=!1){const t=e?wl??=_s(!0):yl??=_s(),i=new Sn(t,Xt,Xt);return i.generateMipmaps=!0,i.minFilter=cn,i.magFilter=Wt,i.needsUpdate=!0,i}const Ml=new Ie(7231815),kl=new Ie(7886916),Sl=[4877107,5798203,4152878,5337399].map(e=>new Ie(e)),zl=[3694395,4549955,3167542].map(e=>new Ie(e)),Io=2*Math.PI,ss=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Cl(e,t,i,n,r,s,a,l=0,f=null){const{pos:o,rgb:c,norm:u,uv:h,index:d}=e;let m=1021+((r+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=f===!0||p()<(a?.46:.24)&&f!==!1,x=g?zl:Sl,b=x[Math.floor(p()*x.length)],y=g?kl:Ml,w=n*(g?3.35+.75*p():2.78+.82*p()),M=s+Io*p();e.shadows.push({x:t,z:i,r:n,h:w,evergreen:g});function z(C,j,U,A,D,B,T,G,N,V,E){return o.push(t+C,l+j,i+U),u.push(A,D,B),c.push(T.r*G,T.g*G,T.b*G),h.push(N,V,E),o.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const v=o.length/3,k=g?w*.82:w*.68;for(let C=0;C<6;C++){const j=M+C*Io/6,U=Math.cos(j),A=Math.sin(j);z(.072*n*U,0,.072*n*A,U,0,A,y,.52,C,0,-1),z((g?.018:.022)*n*U,k,(g?.018:.022)*n*A,U,0,A,y,.82,C,k,-1);const D=v+C*2,B=v+(C+1)%6*2;d.push(D,D+1,B,D+1,B+1,B)}for(let C=0;C<10;C++){const j=M+2.39996*C,U=Math.cos(j),A=Math.sin(j),D=C/9,B=g?w*(.18+.54*D):w*(.245+.21*D),T=g?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),G=n*Math.sqrt(Math.max(.04,1-T*T))*(g?.62*(1-.42*D):.92),N=g?Math.min(w*1.02,B+w*(.28-.08*D)+.06*w*(p()-.5)):w*(.7+.31*D+.19*(p()-.5)),V=n*T;if(C<5){const K=o.length/3;for(let ue=0;ue<3;ue++){const ce=j+Io*ue/3,he=Math.cos(ce),we=Math.sin(ce);z(n*.042*he,B,n*.042*we,he,0,we,y,.66,ue,B,-1)}z(U*V*.72,B+(N-B)*.72,A*V*.72,U,0,A,y,.72,1,N,-1),d.push(K,K+1,K+3,K+1,K+2,K+3,K+2,K,K+3)}const E=(g?2:0)+Math.floor(p()*2),X=(a?.78:.86)*(.72+.28*p());S(o.length/3);for(const[K,ue]of[[-1,0],[1,0],[1,1],[-1,1]]){const ce=g&&ue>0?.52:1,he=U*V*ue-A*G*K*ce,we=A*V*ue+U*G*K*ce,xe=(E%2+.5+.496*K)*.5,re=(Math.floor(E/2)+.004+.992*ue)*.5,je=Math.min(.92,X*(.34+.48*ue+.12*D));z(he,B+(N-B)*ue,we,U*.82-A*K,-.12+.78*ue,A*.82+U*K,b,je,xe,re,g?1:0)}}}const Fo=new Map;function Al(e,t){let i=Fo.get(t);i||(i={texture:qa(t),users:0},Fo.set(t,i)),i.users++;function n(){e.removeEventListener("dispose",n),--i.users===0&&(Fo.delete(t),i.texture.dispose())}return e.addEventListener("dispose",n),i.texture}function as(e,t,i,n,r=null){if(!i.pos.length)return;const s=new At;for(const[o,c]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))s.setAttribute(o,new Je(c,3));s.setIndex(i.index);const a=new rn({side:fn,vertexColors:!0}),l=Al(a,!!r);a.customProgramCacheKey=()=>"map-tree-sprays-v4-"+r,a.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:l},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const f=new gt(s,a);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(f)}function jl(e,t=!1){const i=ss();let n=e?20117:8581;const r=()=>(n=n*16807%2147483647)/2147483647,s=new Ie(e?8410428:7496020),a=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(g=>new Ie(g)),l=Math.PI*2,f=e?3.08:2.68;function o([g,x,b],y,w,M,z,S,v,k,C){const j=1/Math.max(1,Math.hypot(g,b));return i.pos.push(g*j,Math.min(f,x),b*j),i.norm.push(y,w,M),i.rgb.push(z.r*S,z.g*S,z.b*S),i.uv.push(v,k,C),i.pos.length/3-1}function c([g,x,b],y,w,M){return[g+Math.cos(y)*w,x+M,b+Math.sin(y)*w]}function u(g,x,b,y,w=4){const M=Math.atan2(x[2]-g[2],x[0]-g[0]),z=Math.atan2(Math.hypot(x[2]-g[2],x[0]-g[0]),x[1]-g[1]),S=i.pos.length/3;for(let v=0;v<w;v++){const k=l*v/w,C=Math.cos(k),j=Math.sin(k),U=C*Math.cos(z)*Math.cos(M)-j*Math.sin(M),A=C*Math.cos(z)*Math.sin(M)+j*Math.cos(M),D=-C*Math.sin(z);for(const G of[g,x]){const N=G===g?b:y;o([G[0]+N*U,G[1]+N*D,G[2]+N*A],U,D,A,s,.68+G[1]*.12,v,G[1],-1)}const B=S+2*v,T=S+2*((v+1)%w);i.index.push(B,B+1,T,B+1,T+1,T)}}function h(g,x,b,y,w){const M=(e?2:0)+(r()<.5?0:1),z=a[Math.floor(r()*3)],S=f-g[1],v=c(g,x,b,Math.min(y,S*(.72+.27*r()))),k=(r()-.5)*Math.min(w*.48,Math.max(0,f-v[1])),C=i.pos.length/3;for(const[j,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const A=c(U?v:g,x+Math.PI/2,w*j,k*j),D=Math.cos(x)-Math.sin(x)*j*.74,B=Math.sin(x)+Math.cos(x)*j*.74,T=(.57+.69*A[1]/f)*(.67+.52*U);o(A,D,.23+.73*U,B,z,T,(M%2+.5+.494*j)*.5,(Math.floor(M/2)+.006+.988*U)*.5,e?1:0)}i.index.push(C,C+1,C+2,C,C+2,C+3)}const d=g=>[.038*Math.sin(g*6),g*f,.047*Math.sin(g*4)],m=e?t?18:29:t?12:16;let p=d(0);for(let g=0;g<m;g++){const x=g/(m-1),b=e?.22+.67*x:.235+.37*x,y=d(b),w=g*2.39996+.45*r(),M=U=>.065*Math.pow(1-U,.84)+.005;u(p,y,M(p[1]/f),M(b),g?5:9),p=y;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*r(),S=e?.04+.15*r():.34+.27*r()-.17*x,v=c(y,w,.49*z,S*.37),k=c(v,w+.6*(r()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);u(y,v,C,C*.68),u(v,k,C*.72,C*.28,3);const j=t||e?2:3;for(let U=0;U<j;U++){const A=w+(U%2?-1:1)*(.52+.6*r())*(U===2?.1:1),D=U===j-1?k:v,B=c(D,A,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(D,B,C*.42,.004,3);const T=.19+.24*r();h(B,A,T,e?.31+.24*r():.43+.32*r(),e?.32-.14*x:.38),(!e||!t)&&h(B,A+1.2,T*.52,e?.43:.57,e?.22:.31)}}for(let g=0;g<5;g++)h(p,g*l/5,.18,f-p[1],e?.15:.32);return i}const Ul={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Pl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),Bl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Dl=new Set(["motorway","trunk","primary","secondary","tertiary"]),Il=new Set(["driveway","parking_aisle","alley"]);function Xa(e={}){const t=e.roadClass,i=t==="track",n=Bl.has(t),r=i&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[s,a]=Ul[Pl.get(e.surface)||(r?"loose":"plain")],l=s>=3||/^grade[2-5]$/.test(e.tracktype),f=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Dl.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Il.has(e.service),m=s===1&&!(f>=2||(o||e.estimated===!1)&&h>=5.5)||s===2&&f<2,p=!!e.tracktype&&!o&&f<2,g=t==="service"&&f<2;let x=0;!l&&!n&&!i&&!d&&!m&&!p&&!g&&f!==1&&(f>=2?x=!o&&!u&&h>0&&h<4.5?0:f:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const b=x?u?2:1:0;return{surface:s,base:a,natural:l,track:i,walk:n,lanes:x,flow:b,centerline:x>=2&&b===1,edgeLine:x>=2&&(h>=5||o)}}function Fl(e){const{surface:t,base:i,natural:n,track:r,walk:s,lanes:a,flow:l}=Xa(e),f=new Ie(i);t===0&&!e.surface&&(r||s)&&f.setHex(r?9012346:9737101);const o=n||s||r?.12:.45,c=o<.45?f.clone().multiplyScalar(.69):new Ie(8948104);return{paving:f,curb:c,margin:o,info:[t,a,l,s?2:r?1:0]}}function Rl(){const e=[];return{startRoad(t,i){const n=Fl(t);return e.push({first:i,info:n.info}),n},bindRoads(t){const i=t.attributes.position.count,n=new Uint8Array(i*4);for(let r=0;r<e.length;r++){const{first:s,info:a}=e[r],l=e[r+1]?.first??i;for(let f=s;f<l;f++)n.set(a,f*4)}t.setAttribute("roadInfo",new ma(n,4)),e.length=0}}}const El=`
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
`,_l=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Ll=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Vl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=_l.filter(o=>o[1].test(t));if(i.length!==1)return;const[n,,r,s,a,l,f]=i[0];return{id:n,shell:r,accent:s,roof:a,stripe:l,signHeight:f,rise:1,...Ll.get(t)}}function mo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Nl(e,t,i){const n=new Map;for(let r=0,s=e.length-1;r<e.length;s=r++){const[a,l]=e[s],f=e[r][0]-a,o=e[r][1]-l,c=Math.hypot(f,o),u=mo(c);if(u<6||u>=16||Math.abs(f*t+o*i)>=c*.4)continue;const h=Math.sign(f*i-o*t),d=h*((a+f*.5)*t+(l+o*.5)*i)+c*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i:r})}return new Set([...n.values()].map(r=>r.i))}const Tl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Wl=[8424592,9606806,7572872,8750981,9605258],mt=e=>e-Math.floor(e),Ls=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Vs=[11779783,14209472,5600922,10661817,6587043],Ol=[4023178,5858672,8359062,4287326],Gl=[9656905,8281418,10252884],Hl=[14275267,13353131,13816524],ql=[4936024,8277308,4152954,7107191],Xl=[12696496,11183257,7764865,9335139,11906721],Yl=[7830913,8685704,7173241],$l=[13813942,13221545,10841435],Kl=[6187891,7886410],Zl=[9195843,8214346,12170151],Jl=[4935767,7030846],Ql=[13025975,11647681,10331821],ec=[4023174,4287317,8014911];function tc(e,t,i,n,r=!1){if(r)return{shell:i,roof:n};const s=l=>l[Math.min(l.length-1,Math.floor(mt(t*17.31)*l.length))],a=l=>l[Math.min(l.length-1,Math.floor(mt(t*11.73)*l.length))];if(e===Pe.factory||e===Pe.warehouse){const l=e===Pe.warehouse?Math.floor(mt(t*13.7)*4):Math.floor(mt(t*17.31)*Vs.length);return{shell:Vs[l],roof:a(Ol)}}if(e===Pe.house){const l=mt(t*3.7)<.52;return{shell:s(l?Gl:Hl),roof:a(ql)}}return e===Pe.shop?{shell:s(Xl),roof:a(Yl)}:e===Pe.school?{shell:s($l),roof:a(Kl)}:e===Pe.religious?{shell:s(Zl),roof:a(Jl)}:e===Pe.greenhouse?{shell:13293272,roof:12372686}:e===Pe.barn?{shell:s(Ql),roof:a(ec)}:e===Pe.civic?{shell:s([12894391,11843772,12365730]),roof:a([7239808,8159877])}:{shell:i,roof:n}}const is=1e-9,Ya=e=>e>=17-is;function nc(e,t,i,n,r,s){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!Ya(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let a=1/0,l=-1/0,f=1/0,o=-1/0;for(const[h,d]of e){const m=h*r+d*s,p=d*r-h*s;a=Math.min(a,m),l=Math.max(l,m),f=Math.min(f,p),o=Math.max(o,p)}const c=l-a,u=o-f;return u>=8-is&&n>=c*.85-is&&Math.abs(zt(e))>=1.8*c*u?n:0}function oc(e,t,i){let n=1/0,r=1/0,s=0,a=1,l=0;for(let g=0,x=e.length-1;g<e.length;x=g++){const[b,y]=e[g],w=b-e[x][0],M=y-e[x][1];n=Math.min(n,b),r=Math.min(r,y);const z=Math.hypot(w,M);if(!z||z<s)continue;const S=w<0||w===0&&M<0?-1:1,v=w*S/z,k=M*S/z;(z>s||v>a||v===a&&k>l)&&(s=z,a=v||0,l=k||0)}const f=mt(Math.sin(Math.round(n*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),o=mt(f*23.37),c=nc(e,i,t,s,a,l),u=i?.residential?5:c?4:i?.floors?1:t<10&&Ya(s)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(mt(f*13.51)*5),d=u===4||i?.industrial===!0?[6585223,9017241,8161685][h%3]:Wl[Math.floor(mt(f*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*mt(f*41)),p=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const M of i.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const x=Vl(i.sign);if(x)return{kind:u,seed:mt(g*.61803398875),pitch:3.8,levels:p,ux:a,uy:l,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[b,y,w]=Ls[g%Ls.length];return{kind:u,seed:mt(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:b,accent:y,ux:a,uy:l}}return i?.levels?{kind:u,seed:f,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:a,uy:l}:{kind:u,seed:f,pitch:m,levels:p,roof:d,shell:Tl[u-1][h],ux:a,uy:l,hall:c}}const sc=`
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
    bool brickHouse=house&&fract(siteUV.w*3.7)<.52;
    vec3 mineral=mix(vec3(.155,.19,.22),vec3(.28,.30,.315),style);
    float plinth=base*(1.-smoothstep(.085-aa.y,.112+aa.y,uv.y));
    float ledge=lineSite(uv.y-.111,.008,aa.y)*base*detail;

    if(factory){
      // Unknown panel direction: keep the metal finish quiet across the whole wall.
      float pSel=fract(siteUV.w*17.31);
      vec3 panelTint=pSel<.35?mix(vec3(.43,.48,.53),vec3(.35,.40,.46),style):
        pSel<.68?mix(vec3(.60,.56,.47),vec3(.52,.48,.40),style):
        mix(vec3(.14,.26,.40),vec3(.19,.32,.46),style);
      if(warehouse&&pSel>=.84)panelTint=mix(vec3(.45,.49,.53),vec3(.56,.53,.46),style);
      // Classic Korean two-tone factory facade: ivory/silver lower wall + blue upper band on ~55% of halls.
      float upperTwoTone=smoothstep(.61-aa.y,.63+aa.y,uv.y)*step(.45,fract(siteUV.w*11.3))*step(pSel,.68);
      panelTint=mix(panelTint,vec3(.14,.25,.39),upperTwoTone*.82);
      diffuseColor.rgb=mix(diffuseColor.rgb,panelTint,dressed?.84:.64);
      // Soft horizontal courses stop at caps and plinths and fade at distance.
      float courseEdge=abs(fract(uv.y*6.+.5)-.5);
      float course=lineSite(courseEdge,.012,min(.45,aa.y*6.))*(1.-smoothstep(.01,.04,pixel.y));
      course*=smoothstep(.11,.14,uv.y)*(1.-smoothstep(.84,.86,uv.y));
      float capBand=smoothstep(.865-aa.y,.88+aa.y,uv.y)*(1.-smoothstep(.965-aa.y,.98+aa.y,uv.y));
      vec3 capTint=pSel<.68?vec3(.13,.24,.38):mineral;
      diffuseColor.rgb=mix(diffuseColor.rgb,capTint,capBand*.84);
      shade*=(1.-.075*course)*(.78+.22*smoothstep(.07,.10,uv.y));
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
`,ac=`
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
`;function ic(){const e={value:0},t={value:0},i={value:0},n={value:0},r=l=>{const f=new ds({vertexColors:!0,side:fn,roughness:l?.98:.8});return f.customProgramCacheKey=()=>l?"site-road-finish-v4":"site-facade-v5",f.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const c=`varying vec3 sitePos; varying vec4 siteUV;
`+(l?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);o.vertexShader=c+(l?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${l?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),o.fragmentShader=c+`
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
        `+(l?El:sc)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(l?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),l?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${ac}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},f},s=r(!0),a=r(!1);return{road:s,wall:a,...Rl(),setAerial(l){n.value=+(l===!0)},apply(l){e.value=+!!l.night,t.value=+(l.weather==="rain"),i.value=+(l.weather==="snow")},dispose(){s.dispose(),a.dispose()}}}function rc(e,t,i,n,r,s){if(!e||!(s>0)||!n&&!r)return 1;const a=e(t,i),l=s*.66;if(!Number.isFinite(a))return 1;let f=0,o=l;for(const c of[.5,1,1.5,2.25]){const u=e(t+n*l*c,i+r*l*c);if(!Number.isFinite(u))return 1;const h=l*(1-c)-(u-a);if(h<=0)return f+(c-f)*o/(o-h);f=c,o=h}return f}function $a(e,t=[],i){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,r=320,s=document.createElement("canvas");s.width=s.height=n;const a=s.getContext("2d");if(!a)return null;const l=new xo(s),f=new hs({map:l,transparent:!0,depthWrite:!1,color:924456}),o=new gt(new wn(r,r),f);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let c="",u;function h(d,m,p,g){u=[d,m,p,g];const[x,b,y]=p?.dir||[.42,.76,-.35],w=-x/Math.max(b,.26),M=-y/Math.max(b,.26),z=[w.toFixed(2),M.toFixed(2),m,d,g].join("/");if(z!==c){c=z,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,n,n),a.setTransform(n/r,0,0,n/r,n/2,n/2),a.fillStyle="white",a.globalAlpha=m?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:S,H:v,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*v,j=M*v;for(let U=0,A=S.length-1;U<S.length;A=U++){const[D,B]=S[A],[T,G]=S[U];(T-D)*j-(G-B)*C<=0||(a.moveTo(D,B),a.lineTo(T,G),a.lineTo(T+C,G+j),a.lineTo(D+C,B+j),a.closePath())}}a.fill(),a.strokeStyle="white";for(const{x:S,z:v,r:k,h:C,evergreen:j,phase:U=0}of t){if(Math.abs(S)>r/2+30||Math.abs(v)>r/2+30)continue;const A=C*rc(i,S,v,w,M,C),D=w*A*.66,B=M*A*.66;a.fillStyle="white",a.globalAlpha=.14,a.beginPath(),a.arc(S,v,.46*k,0,Math.PI*2),a.fill();const T=m?.025:d==="clear"?.14:.063,G=j?1:g==="winter"?.06:g==="spring"?.78:1;if(a.ellipse){a.globalAlpha=T*1.6,a.lineWidth=Math.max(.17,k*.12),a.beginPath(),a.moveTo(S,v),a.lineTo(S+D,v+B),a.stroke(),a.lineWidth=.13,a.globalAlpha=T;for(let N=0;N<18;N++){const V=N*2.39996+S*.81+v*.57,E=N/18,X=j?.26+.7*E:.43+.51*E,K=k*(Math.sin(U)>0?.78:1)*(j?.94-.68*E:.82-.4*E)*(.86+.14*Math.sin(N*17+S)),ue=S+X*w*A+K*Math.cos(V),ce=v+X*M*A+K*Math.sin(V);if(a.globalAlpha=T*.68,a.beginPath(),a.moveTo(S+X*w*A*.68,v+X*M*A*.68),a.lineTo(ue,ce),a.stroke(),G>.1){a.globalAlpha=T*G;const he=k*(.28+.1*Math.sin(V));a.beginPath(),a.ellipse(ue,ce,he,.64*he,V,0,Math.PI*2),a.fill()}}}a.globalAlpha=T*G;for(let N=0;N<5;N++){const V=N*2.4+S,E=N?.39*k:0;a.beginPath(),a.arc(S+D*(.64+.17*N)+E*Math.cos(V),v+B*(.64+.17*N)+E*Math.sin(V),k*(N?.47:.62)*(j?1.2-.15*N:1),0,Math.PI*2),a.fill()}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:S,owner:v}of e)if(v?.mesh?.visible!==!1){a.beginPath();for(const[k,C]of S)a.lineTo(k,C);a.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=k,a.globalAlpha=C,a.stroke()}l.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(c="",h(...u))},dispose(){o.geometry.dispose(),f.dispose(),l.dispose()}}}const Mt=256;let Ns;function lc(){const e=new Uint8Array(Mt*Mt*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+i()*19,e[n+1]=i()*255,e[n+2]=90+i()*90,e[n+3]=255;for(let n=0;n<540;n++){const r=i()*Mt,s=i()*Mt,a=4+i()*9,l=115+i()*112,f=40+155*i();for(let o=Math.floor(s-a);o<=s+a;o++)for(let c=Math.floor(r-a);c<=r+a;c++){const u=(c-r)/a,h=(o-s)/a,d=u*u+h*h;if(d>.9+i()*.19)continue;const m=4*((o+Mt)%Mt*Mt+(c+Mt)%Mt),p=l*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+i()*.25);e[m]=Math.min(255,p),e[m+2]=f}}return e}function Ka(){Ns??=lc();const e=new Sn(Ns,Mt,Mt);return e.wrapS=e.wrapT=Tn,e.generateMipmaps=!0,e.minFilter=cn,e.magFilter=Wt,e.needsUpdate=!0,e}const Ts={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Za(e,t){const i=new nt(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:s,weather:a})=>{e.userData.leafSeason.value=s==="winter"?0:s==="spring"?.78:1,i.fromArray(Ts[s]||Ts.summer),a==="snow"?i.lerp(new nt(1.16,1.18,1.22),.42):a==="rain"&&i.multiplyScalar(.83)},!t)return i;const n=Ka(),r=t.material;return r.addEventListener("dispose",()=>n.dispose()),r.onBeforeCompile=s=>{s.uniforms.plants={value:n},s.uniforms.seasonTint={value:i},s.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},i}const Ja=1520,kt=1024,Fn=kt/Ja,Ro=new WeakMap;function cc(e){const t=new Uint8Array(kt*kt);let i=18e5;for(const{points:n,width:r}of e){const s=Math.min(18,Math.max(.65,r*Fn*.5));for(let a=1;a<n.length;a++){let[l,f]=n[a-1],[o,c]=n[a];const u=Math.abs(o-l)<Math.abs(c-f);u&&([l,f]=[f,l],[o,c]=[c,o]),l>o&&([l,f,o,c]=[o,c,l,f]);const h=(o-l)*Fn,d=(c-f)*Fn;if(!(h>0))continue;const m=h*h+d*d;l=l*Fn+(kt-1)/2,f=f*Fn+(kt-1)/2;const p=Math.max(0,Math.ceil(l-s-1)),g=Math.min(kt-1,l+h+s+1);for(let x=p;x<=g;x++){const b=f+d*Math.min(1,Math.max(0,(x-l)/h)),y=(s+1)*1.415,w=Math.max(0,Math.ceil(b-y)),M=Math.min(kt-1,b+y);for(let z=w;z<=M;z++){if(--i<0)return null;const S=Math.max(0,Math.min(1,((x-l)*h+(z-f)*d)/m)),v=Math.sqrt((x-l-h*S)**2+(z-f-d*S)**2),k=u?x*kt+z:z*kt+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(s+.5-v))))}}}}return t}function fc(e){if(!e?.length)return null;Ro.has(e)||Ro.set(e,cc(e));const t=Ro.get(e);if(!t)return null;const i=new Sn(t,kt,kt,ga);return i.generateMipmaps=!0,i.minFilter=cn,i.magFilter=Wt,i.needsUpdate=!0,i}function uc(e,{data:t,bearing:i=180,offset:n=[0,0]}){const r=e.attributes.position,s=new Uint8Array(r.count*3),a=i*Math.PI/180,l=Math.cos(a),f=Math.sin(a),o=t?.coverGrid;if(o)for(let c=0;c<r.count;c++){const u=r.getX(c),h=r.getY(c),d=n[0]+u*l+h*f,m=n[1]-u*f+h*l;s[3*c]=Math.round(Kt(o,d,m)*255),s[3*c+1]=Math.round(Kt(o,d,m,"field")*255),s[3*c+2]=Math.round(Kt(o,d,m,"grass")*255)}e.setAttribute("siteCover",new zn(s,3,!0))}function hc(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const r=t.count/n;for(let s=0;s<t.count;s++){const a=Math.floor(s/n),l=s%n,f=t.getZ(s),o=t.getX(s),c=t.getY(s);let u=0;for(let h=-1;h<=1;h+=2){let d=0,m=0;for(let p=0;p<3;p++){const x=h*(p===0?1:p===1?3:8),b=s+x*n,y=s+x;a+x>=0&&a+x<r&&(d=Math.max(d,(t.getZ(b)-f)/Math.abs(t.getX(b)-o))),l+x>=0&&l+x<n&&(m=Math.max(m,(t.getZ(y)-f)/Math.abs(t.getY(y)-c)))}u+=Math.min(1,d)+Math.min(1,m)}i[s]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new zn(i,1,!0))}const Ws={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Os={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},dc=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,pc=`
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
    float street=texture2D(siteRoad,en/${Ja}.+.5).r;
    float tail=smoothstep(${St-12}.,${St}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Ki}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Zi).toFixed(3)};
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
`;function mc(e,{w:t,d:i,grain:n,data:r,geometry:s,shore:a,weather:l="clear",season:f="summer",night:o,sun:c,groundSun:u,bearing:h=180,offset:d=[0,0]}){const m=e.material,p=m.clone();hc(s);const g=fc(r?.distantRoads),x=Ka(),b=h*Math.PI/180,y=new Float32Array([Math.cos(b),Math.sin(b),...d]),w=k=>{const C=new Ie(k);return l==="snow"&&C.lerp(new Ie(14937070),.81),l==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new Ie(3687519)),{value:C}},[M,z,S,v]=(Ws[f]||Ws.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:a||null},siteSand:w(14929832),siteGrid:{value:y},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new $t(t/2,i/2)},siteSunDir:u||{value:new nt(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:v,siteHaze:{value:new Ie(Aa(l,o))},siteContrast:{value:o?.12:l==="clear"?1:.38},siteVisibility:{value:Os[l]??Os.clear}}),k.vertexShader=dc+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=pc+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),x.dispose(),p.dispose()}}const kn=480,Gs=32;function Qa(e,t){const i=[0];for(let n=t;n<e&&n<=kn;n+=t)i.push(n);for(let n=kn+Gs;n<e&&n<=2080;n+=Gs)i.push(n);return i.push(e),[...i.slice(1).reverse().map(n=>-n),...i]}function Hs(e,t,i,n){if(!e?.length)return null;const r=Qa(2112,n),s=r.length,a=new Uint8Array(s*s),l=f=>{let o=0,c=s-1;for(;c-o>1;){const u=o+c>>1;r[u]<=f?o=u:c=u}return o};for(const f of e){const o=Array.from({length:s},()=>[]);for(const c of[f.points,...f.holes||[]]){if(!c?.length)continue;let[u,h]=ln(c.at(-1),i,t);for(const d of c){const[m,p]=ln(d,i,t),g=Math.min(h,p),x=Math.max(h,p),b=y=>h===p?u:u+(m-u)*(y-h)/(p-h);for(let y=l(g),w=l(x);y<=w;y++){const M=r[y];g<=M&&M<x&&o[y].push(b(M));const z=h===p?u:b(Math.max(g,M)),S=h===p?m:b(Math.min(x,r[y+1]));if(Math.max(z,S)<r[0]||Math.min(z,S)>r.at(-1)||g>r.at(-1)||x<r[0])continue;const v=l(Math.min(z,S)),k=l(Math.max(z,S))+1;for(let C=v;C<=k;C++)a[y*s+C]=a[(y+1)*s+C]=1}u=m,h=p}}o.forEach((c,u)=>{c.sort((h,d)=>h-d);for(let h=1;h<c.length;h+=2){const d=l(c[h-1]),m=l(c[h]);for(let p=d;p<=m;p++)r[p]>=c[h-1]&&r[p]<=c[h]&&(a[u*s+p]=1)}})}return(f,o)=>!!a[l(o)*s+l(f)]}function gc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),i=256;try{t.width=t.height=i;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,i,i);const r=n.getImageData(0,0,i,i).data;return(s,a,l=!1)=>{const f=Math.floor((s-e.west)*i/(e.east-e.west)),o=Math.floor((e.north-a)*i/(e.north-e.south));if(f<0||f>=i||o<0||o>=i)return null;const c=4*(f+o*i),u=r[c],h=r[c+1],d=r[c+2];return r[c+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:l&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function Rn(e,t){const i=new Map,n=l=>Math.floor(l/48);function r(l,f=0,o=!1){if(!l.points?.length)return;let c=1/0,u=1/0,h=-1/0,d=-1/0;for(const[g,x]of l.points)c=Math.min(c,g),h=Math.max(h,g),u=Math.min(u,x),d=Math.max(d,x);const m=f+5,p={item:l,radius:f,road:o};for(let g=n(Math.max(c-m,e[0]-t));g<=n(Math.min(h+m,e[0]+t));g++)for(let x=n(Math.max(u-m,e[1]-t));x<=n(Math.min(d+m,e[1]+t));x++){const b=g*1e4+x;i.has(b)||i.set(b,[]),i.get(b).push(p)}}return{add:r,blocked:(l,f)=>i.get(n(l[0])*1e4+n(l[1]))?.some(({item:o,radius:c,road:u})=>qe(o,l,!u)<(c+f+.65)**2),contains:l=>i.get(n(l[0])*1e4+n(l[1]))?.some(({item:f})=>qe(f,l,!0)===0)}}function rs(e,t=xa,i=!1){const n=new rn({color:e,side:t});return n.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${i?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function vc(e,t){const i=rs(16777215,xa,!0),n=i.onBeforeCompile,r=qa();return i.userData.crownLayer=!0,t&&(i.defines={...i.defines,WINTER_STAND:1}),i.addEventListener("dispose",()=>r.dispose()),i.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),i.onBeforeCompile=s=>{n(s),s.uniforms.crowns={value:r},s.uniforms.canopyRange={value:e||3200},e&&(s.fragmentShader=s.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),s.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},i}function xc({data:e,nearPoles:t=[],terrain:i,level:n,bearing:r=180,offset:s=[0,0],w:a=0,d:l=0,atlas:f,renderer:o,season:c,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],g=(e.forestLots||[]).filter(O=>O?.points?.length),x=[...new Set([...m.land||[],...e.land||[]])],b=[...x.filter(O=>O.kind==="wood"&&O.points?.length),...g],y=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(n?.connected&&typeof i?.elevation=="function"),M=w&&y.length>0||g.length>0,{add:z,blocked:S}=Rn(s,w?1800:601),v=Rn(s,w?1800:601);for(const O of x)O.kind==="field"&&v.add(O,2);const k=(O,I)=>ka(e.coverGrid,O,I)||v.blocked(O,I);for(const O of y)z(O);for(const O of[...x,...e.distantBeach||[],...i?.coast||[]])(!O.kind||O.kind==="water"||O.kind==="beach"||O.ocean)&&z(O,3);for(const O of p)z(O,(O.width||5)/2,!0);const C=O=>ln(O,r,s),j=([O,I])=>Math.hypot(O-s[0],I-s[1]),U=(O,I,Y=600,$=140+I)=>{if(j(O)<$||j(O)>Y-I||ms(e,O)||S(O,I))return;const[W,R]=C(O);if(Math.abs(W)<a/2+I+15&&Math.abs(R)<l/2+I+15)return;const J=n?.(W,R)??0;if(Number.isFinite(J))return[W,J,R]},A=new Cn,D=[],B=[],T=[],G=[],N=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(a/2,0,l/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let V=419;const E=()=>(V=V*16807%2147483647)/2147483647,X=gc(f?.far),K=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],ue=c==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ce=[],he=([O,I])=>{const Y=Math.sin(O*2.41+I*5.83)*10427.47,$=Y-Math.floor(Y),W=$<.46+.21*Math.cos(O/28)+.19*Math.sin(I/35);ce.push(Math.abs(Math.floor(Y))%2,Number(W),$);const R=W?ue:K;return{isConifer:W,color:new Ie(R[Math.floor(E()*R.length)]).multiplyScalar(.82+E()*.2)}},we=d?M?880:245:M?3e3:680,xe=Rn(s,w?1800:601),re=Rn(s,w?1800:601);for(const O of b){xe.add(O);for(const I of O.holes||[])re.add({points:I})}for(const O of x)O.kind==="grass"&&re.add(O);const je=(O,I)=>{if(!n)return 0;const[Y,$]=C([O,I]),W=n(Y+12,$),R=n(Y-12,$),J=n(Y,$+12),P=n(Y,$-12);return[W,R,J,P].every(Number.isFinite)?Math.hypot(W-R,J-P)/24:0},se=(O,I)=>{if(!n)return 0;const[Y,$]=C([O,I]),W=n(Y,$);return Number.isFinite(W)?W:0},H=(O,I,Y=!1)=>{const $=[O,I];if(xe.contains($))return!0;if(re.contains($))return!1;if(Kt(e.coverGrid,O,I)>.5)return!0;if(Kt(e.coverGrid,O,I,"grass")>.5)return!1;const W=!Y&&je(O,I)>=.12;return X?.(O,I,W)??(M&&W&&se(O,I)>12&&Kt(e.coverGrid,O,I,"field")<.3)},ae=M?24:9;function _(O,I=600,Y=!1){if(N.length>=we)return;const $=I>600&&j(O)>480,W=Y?1.38+.55*E():($?2.75:2.15)+E()*($?2.45:2.1),R=U(O,W,I);if(!R||k(O,W*1.06)||N.some(be=>(O[0]-be[0])**2+(O[1]-be[1])**2<(I>600?ae:9)))return;N.push(O);const{isConifer:J,color:P}=he(O),[L,ne,Q]=R,te=W*(J?2.8+E()*1.35:2.3+E()*1.35),oe=E()*Math.PI*2;D.push([L,ne+te*.5,Q,W*(J?1.82:2.12),te,1,oe,P]),I<=600&&B.push([L,ne+te*.17-.3,Q,.2,te*.35+.6,.2,oe,4932411])}if(w&&(X||e.coverGrid?.length||b.length)){const O=d?84:160,I=Math.floor(we*.8),Y=[];for(let $=0;$<O;$++){const W=$*(d?31:61)%O*2*Math.PI/O,R=Math.cos(W),J=Math.sin(W);let P=-1/0,L;const ne=[];for(let Q=180;Q<1740;Q+=d?60:32){const te=[s[0]+Q*R,s[1]+Q*J];if(!H(...te)||k(te,6))continue;const oe=U(te,6,1800);if(!oe)continue;const be=(oe[1]+10)/Q;be>P&&(P=be,L=te),M&&Q<1580&&oe[1]>8&&ne.length<11&&je(...te)>=.105&&ne.push(te)}L&&Y.push({i:$,c:R,s:J,centre:L,bands:ne.filter(Q=>Q!==L)})}for(let $=0;$<=11&&N.length<I;$++)for(const{i:W,c:R,s:J,centre:P,bands:L}of Y){if(N.length>=I)break;if($>L.length)continue;const ne=$===0?P:L[(W+$-1)%L.length],Q=ne===P?d?3:6:d?1:2;for(let te=0;te<Q&&N.length<I;te++){const oe=(te-(Q-1)/2)*6.9+2*Math.sin(te*5+W),be=E()*12-6,ge=[ne[0]-J*oe+R*be,ne[1]+R*oe+J*be];if(!H(...ge)||k(ge,6))continue;const Z=U(ge,6,1800);if(!Z)continue;const{isConifer:le,color:ve}=he(ge),[ie,ze,me]=Z,Fe=11.5+E()*10;D.push([ie,ze+Fe*.45,me,(le?7.8:9.4)+E()*2.8,Fe,1,0,ve]),N.push(ge)}}}const fe=N.length,q={left:640},de=Zo(p).map(O=>Ha(O,null,q));if(b.length||e.coverGrid?.length||X){const O=Math.min(we,N.length+(d?32:96)),I=(W,R)=>H(W,R,!0),Y=[];for(const W of de){if(W.bridge||W.tunnel||W.ramp||W.motorroad||!(W.width>=2&&W.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(W.roadClass))continue;let R=6;for(let J=1;J<W.points.length;J++){const[P,L]=W.points[J-1],ne=W.points[J][0]-P,Q=W.points[J][1]-L,te=Math.hypot(ne,Q);if(te>0&&te<2e3){for(;R<te;R+=11)for(const oe of[-1,1]){const be=oe*(W.width/2+5.7),ge=[P+(R*ne-be*Q)/te,L+(R*Q+be*ne)/te],Z=j(ge);Z>142&&Z<480&&Y.push({p:ge,dist:Z,ux:ne/te,uy:Q/te})}R-=te}}}let $=0;for(const{p:W,ux:R,uy:J}of Y.sort((P,L)=>P.dist-L.dist)){if(N.length>=O||++$>1200)break;const[P,L]=W;I(P,L)&&I(P-2*R,L-2*J)&&I(P+2*R,L+2*J)&&_(W,600,!0)}}const Ue=M?3800:2300;if(X||b.length||e.coverGrid?.length)for(let O=0;O<Ue&&N.length<we;O++){const I=O*2.39996323,Y=145+450*E(),$=s[0]+Y*Math.cos(I),W=s[1]+Y*Math.sin(I);if(!H($,W))continue;const R=4+Math.floor((M?10:9)*E());for(let J=0;J<R;J++){const P=$+E()*34-17,L=W+E()*24-12;H(P,L)&&_([P,L])}}if(M)for(let O=0;O<5400&&N.length<we;O++){const I=(O+317)*2.39996323,Y=220+1360*Math.sqrt(E()),$=s[0]+Y*Math.cos(I),W=s[1]+Y*Math.sin(I);if(je($,W)<.1||se($,W)<=8||!H($,W))continue;const R=2+Math.floor(4*E());for(let J=0;J<R&&N.length<we;J++){const P=$+E()*36-18,L=W+E()*36-18;je(P,L)>=.095&&H(P,L)&&_([P,L],1650)}}const ke=Rn(s,601);N.forEach((O,I)=>{j(O)<=606&&ke.add({points:[O,O]},D[I][3]/2,!0)});const Se=(O,I)=>{if(ke.blocked(O,I))return;const Y=U(O,I,600,0);return Y&&{y:Y[1]}};for(const O of de){if(G.length>=(d?28:70))break;const I=O.width||5;if(O.bridge||O.tunnel||O.ramp||O.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(O.roadClass)||I<2||I>17||!O.points?.length)continue;let Y=Ua,$=0,W;for(let R=1;R<O.points.length;R++){const[J,P]=O.points[R-1],L=O.points[R][0]-J,ne=O.points[R][1]-P,Q=Math.hypot(L,ne);if(Q>0&&Q<3e3){for(;Y<Q&&!(G.length>=(d?28:70));Y+=Nt,$+=Nt){const te=Pa(I),oe=[J+(Y*L-te*ne)/Q,P+(Y*ne+te*L)/Q];if(j(oe)+xn<=uo){const Fe=t.find(Xe=>Xe.sign===1&&Xe.width===I&&Xe.roadClass===O.roadClass&&Math.hypot(Xe.en[0]-oe[0],Xe.en[1]-oe[1])<.01);if(!Fe){W=null;continue}const Oe={...Fe,station:$,near:!0};W&&!W.near&&$o(W,Oe,Se,B,4),W=Oe;continue}const be=U(oe,xn,600,0);if(!be||G.some(Fe=>Math.hypot(Fe[0]-oe[0],Fe[1]-oe[1])<28))continue;G.push(oe);const[ge,Z,le]=be,ve=10.9+.9*Math.sin(oe[0]+oe[1]),ie=Math.PI/2-Math.atan2(ne,L)-r*Math.PI/180;T.push([ge,Z+ve*.5-.35,le,.34,ve+.7,.34,ie,7960171]),B.push([ge,Z+ve-.6,le,2.3,.22,.22,ie,5262920]);const ze=[-.91,-.49,.49,.91].map(Fe=>[ge+Math.cos(ie)*Fe,Z+ve-.37,le-Math.sin(ie)*Fe,.13,.24,.13,0,7831413]);B.push(...ze);const me={station:$,angle:ie,sign:1,en:oe,top:Z+ve-.25,studs:ze};$o(W,me,Se,B,4),W=me}Y-=Q}}}function Ce(O,I){O.name=I,O.userData.siteBackdrop=O.userData.__noGtao=!0;const Y=O.material.userData.crownLayer?D.reduce(($,W)=>Math.max($,W[1]),-1/0)+190:56;O.onBeforeRender=($,W,R)=>{O.geometry.setDrawRange(0,R.matrixWorld.elements[13]>=Y?0:1/0)},A.add(O)}function Be(O,I,Y,$=rs(16777215)){const W=new vn(I,$,O.length),R=new ps,J=new Ie;O.forEach(([P,L,ne,Q,te,oe,be,ge],Z)=>{R.position.set(P,L,ne),R.scale.set(Q,te,oe),O[Z][9]?R.quaternion.copy(O[Z][9]):R.rotation.set(0,be,0),R.updateMatrix(),W.setMatrixAt(Z,R.matrix),W.setColorAt(Z,J.set(ge))}),Ce(W,Y)}const Ee={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(D.length){const O=new wn;O.setAttribute("stand",new va(new Float32Array(ce),3)),Be(D,O,"원경 수관",vc(w?Ee[u]??Ee.clear:0,c==="winter"))}T.length&&Be(T,new Ho(.5,.5,1,16),"원경 전주 몸통"),B.length&&Be(B,new Go,"원경 줄기와 전주");const Ae=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),Ve=[];for(const O of y){if(Ve.length>(d?3500:9600))break;if(Ae.has(O)||!(O.height>0&&O.height<=650)||!O.points?.length||O.points.some(R=>j(R)<140||j(R)>600))continue;const I=Ct(O,C,96);if(!I)continue;const Y=I.rings.flat(),$=Y.map(([R,J])=>n?.(R,J)??0),W=$.reduce((R,J)=>R+J,0)/$.length+Number(O.height);if(!(!Number.isFinite(W)||Math.max(...$)>=W)){for(const R of I.faces)for(const J of R)Ve.push(Y[J][0],W,Y[J][1]);for(const R of I.rings)for(let J=0;J<R.length;J++){const[P,L]=R[J],[ne,Q]=R.at(J-1),te=Math.min(n?.(P,L)??0,n?.(ne,Q)??0)-.5;Ve.push(P,te,L,P,W,L,ne,W,Q,P,te,L,ne,W,Q,ne,te,Q)}Ae.add(O)}}if(Ve.length){const O=new At;O.setAttribute("position",new Je(Ve,3)),O.computeVertexNormals(),Ce(new gt(O,rs(10328718,fn)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:N.length,poles:G.length,ridgeTrees:fe},{group:A,dispose(){A.removeFromParent();for(const O of A.children)O.dispose?.(),O.geometry.dispose(),O.material.dispose();A.clear()}}):null}function bc(e,t,i){const n=e.indexOf(0),r=t.indexOf(0),s=t.length;let a,l;const f={minimum:-1/0,ground:0};return(o,c)=>{if(o===a&&c===l||(a=o,l=c,f.minimum=-1/0,f.ground=0,n<0||r<0||!Number.isFinite(o)||!Number.isFinite(c)))return f;const u=o<0?-1:1,h=c<0?-1:1;let d=n-(o<0?1:0),m=r-(c<0?1:0),p=0;function g(x,b){f.minimum=Math.max(f.minimum,(b-.2)/x+1.7),x===1&&(f.ground=b)}for(;d>=0&&d+1<e.length&&m>=0&&m+1<s;){const x=o===0?1/0:e[o>0?d+1:d]/o,b=c===0?1/0:t[c>0?m+1:m]/c,y=Math.min(x,b,1),w=e[d+1]-e[d],M=t[m+1]-t[m],z=d*s+m,S=i.getZ(z),v=i.getZ(z+s+1),k=o/w-c/M;if(k!==0){const A=(e[d]/w-t[m]/M)/k;A>p&&A<y&&g(A,S+(v-S)*(o*A-e[d])/w)}const C=(o*y-e[d])/w,j=(c*y-t[m])/M,U=i.getZ(z+(C>j?s:1));if(g(y,S*(1-Math.max(C,j))+U*Math.abs(C-j)+v*Math.min(C,j)),y===1)break;x<=b&&(d+=u),b<=x&&(m+=h),p=y}return f}}const Ze=16,En=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function yc({terrain:e,bearing:t=180,offset:i=[0,0],w:n,d:r,data:s,connected:a=!1}){if(typeof e?.elevation!="function")return null;const l=e.elevation(...i);if(!Number.isFinite(l))return null;const f=(s?.full?.land||s?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,v=-1/0,k=-1/0;for(const[C,j]of M.points)z=Math.min(z,C),v=Math.max(v,C),k=Math.max(k,j),S=Math.min(S,j);return{a:M,l:z-44,b:S-44,r:v+44,t:k+44}}),o=t*Math.PI/180,c=Math.cos(o),u=Math.sin(o),h=a?kn/Ze:16,d=2*h+1,m=new Float32Array(d*d),p=a?Hs(e.coast,i,t,Ze):null,g=a&&e.coast?.length?[...(s?.land||[]).filter(M=>M.kind==="beach"),...s?.distantBeach||[]]:null,x=Hs(g,i,t,Ze);let b=0;function y(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const v=i[0]-M*c-z*u,k=i[1]+M*u-z*c,C=Math.max(Math.abs(M)-n/2,Math.abs(z)-r/2);let j=En((C-Ze)/32);if(a&&(j*=En((2064-S)/220)),x?.(M,z)&&(j*=.12),a||(j*=En((243-S)/55)*En((224-Math.max(Math.abs(v),Math.abs(k)))/45)),!j)return 0;for(const{a:T,l:G,b:N,r:V,t:E}of f){if(v<G||v>V||k<N||k>E)continue;const X=Math.sqrt(qe(T,[v,k],!0));if(j=Math.min(j,En((X-23)/21)),j===0)break}if(!j)return 0;const U=S>2e3?2e3/S:1,A=i[0]+(v-i[0])*U,D=i[1]+(k-i[1])*U,B=e.edgeWeight?.(A,D)??1;return B?((e.surfaceElevation??e.elevation)(A,D)-l)*B*j:0}for(let M=-h;M<=h;M++)for(let z=-h;z<=h;z++){const S=y(M*Ze,z*Ze);if(!Number.isFinite(S))return null;m[(M+h)*d+z+h]=S,b=Math.max(b,Math.abs(S))}if(!a&&b<.25)return null;function w(M,z){if(a&&Math.max(Math.abs(M),Math.abs(z))>=kn){const D=y(M,z);return Number.isFinite(D)?D:0}const S=M/Ze+h,v=z/Ze+h,k=Math.floor(S),C=Math.floor(v);if(k<0||k>=d-1||C<0||C>=d-1)return 0;const j=S-k,U=v-C,A=k*d+C;return(1-Math.max(j,U))*m[A]+Math.min(j,U)*m[A+d+1]+(j>U?(j-U)*m[A+d]:(U-j)*m[A+1])}return a&&(w.connected=!0),w}function qs(e,t,i,n,r){let s=Math.min(e(t,i),e(n,r));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(n),Math.abs(r))>=kn&&(s=Math.min(s,e((t+n)/2,(i+r)/2)));for(let a=0;a<3;a++){const l=a===0?t:a===1?i:t-i,f=a===0?n:a===1?r:n-r,o=Math.max(l,f);for(let c=(Math.floor(Math.min(l,f)/Ze)+1)*Ze;c<o;c+=Ze){const u=(c-l)/(f-l);s=Math.min(s,e(t+(n-t)*u,i+(r-i)*u))}}return s}function go(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([f])=>f!=="normal"),n=i.map(()=>[]),r=e.attributes.position,s=f=>i.flatMap(([,o])=>Array.from(o.array.subarray(f*o.itemSize,(f+1)*o.itemSize))),a=f=>{let o=0;for(let c=0;c<i.length;c++){const u=i[c][1].itemSize;for(let h=0;h<u;h++,o++)n[c].push(o===1?f[o]+t(f[0],f[2]):f[o])}};function l(f,o){if(o===3){for(let b=2;b<f.length;b++)a(f[0]),a(f[b-1]),a(f[b]);return}const c=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of f)u=Math.min(u,c(b)),h=Math.max(h,c(b));const d=Math.round((u+h)/(2*Ze))*Ze;if(d<=u+1e-5||d>=h-1e-5)return l(f,o+1);const m=[],p=[];let g=f.at(-1),x=c(g)-d;for(const b of f){const y=c(b)-d;if(x*y<0){const w=x/(x-y),M=g.map((z,S)=>z+(b[S]-z)*w);m.push(M),p.push(M)}y<=0&&m.push(b),y>=0&&p.push(b),g=b,x=y}m.length>=3&&l(m,o),p.length>=3&&l(p,o)}for(let f=0;f<r.count;f+=3)l([s(f),s(f+1),s(f+2)],0);i.forEach(([f,o],c)=>e.setAttribute(f,new zn(new o.array.constructor(n[c]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function wc(e){const t=e.attributes.position.array,i=e.index.array,n=new Float32Array(t.length);for(let s=0;s<i.length;s+=3){const a=3*i[s],l=3*i[s+1],f=3*i[s+2],o=t[f]-t[l],c=t[f+1]-t[l+1],u=t[f+2]-t[l+2],h=t[a]-t[l],d=t[a+1]-t[l+1],m=t[a+2]-t[l+2],p=c*m-u*d,g=u*h-o*m,x=o*d-c*h;for(let b=s;b<s+3;b++){const y=3*i[b];n[y]+=p,n[y+1]+=g,n[y+2]+=x}}for(let s=0;s<n.length;s+=3){const a=n[s],l=n[s+1],f=n[s+2],o=1/(Math.sqrt(a*a+l*l+f*f)||1);n[s]=a*o,n[s+1]=l*o,n[s+2]=f*o}const r=new zn(n,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function vs(e,t,i=!1,n=!1){const{width:r,height:s}=e.parameters,a=t.connected?kn/Ze:16,l=x=>{if(t.connected)return Qa(n?Math.max(x/2,2112):x/2,Ze);const b=[-x/2];for(let y=-a;y<=a;y++)Math.abs(y*Ze)<x/2&&b.push(y*Ze);return b.push(x/2),b},f=l(r),o=l(s),c=[],u=[],h=[],d=o.length;function m(x,b){const y=i?x:-x,w=-b,M=c.length/3;return c.push(y,w,t(x,b)),u.push(y/r+.5,w/s+.5),M}for(const x of f)for(const b of o)m(x,b);function p(x,b,y){i?h.push(x,y,b):h.push(x,b,y)}for(let x=0;x<f.length-1;x++)for(let b=0;b<d-1;b++){const y=x*d+b,w=y+d,M=y+d+1,z=y+1,S=f[x],v=o[b],k=f[x+1],C=o[b+1];if(k-S===Ze&&C-v===Ze||Math.max(Math.abs(S),Math.abs(v),Math.abs(k),Math.abs(C))>a*Ze){p(y,w,M),p(y,M,z);continue}const j=Ze*(Math.floor(S/Ze)-Math.floor(v/Ze));if(S-C>=j||k-v<=j){p(y,w,M),p(y,M,z);continue}const U=[[y,S,v],[w,k,v],[M,k,C],[z,S,C]],A=[],D=[];for(let B=0;B<4;B++){const[T,G,N]=U[B],[,V,E]=U[(B+1)%4],X=G-N-j,K=V-E-j;if(X>=0&&A.push(T),X<=0&&D.push(T),X*K<0){const ue=m(G+(V-G)*X/(X-K),N+(E-N)*X/(X-K));A.push(ue),D.push(ue)}}for(const B of[A,D])for(let T=2;T<B.length;T++)p(B[0],B[T-1],B[T])}const g=new At;return g.setAttribute("position",new Je(c,3)),g.setAttribute("uv",new Je(u,2)),g.setIndex(h),wc(g),g.parameters={...e.parameters},n&&!i&&(g.orbitSurface=bc(f,o,g.attributes.position)),g}function Mc(e,t,i){if(!t)return;const n=new Map;function r(a){if(!a?.isMesh||a.geometry.type!=="PlaneGeometry"||a.rotation.x!==-Math.PI/2||!a.userData.reviewGround&&!a.material.isShadowMaterial&&a.name!=="site-weather-ground"&&!(a.userData.siteBackdrop&&a.position.y===.025))return;const l=a.geometry,f=vs(l,t,!1,!!a.userData.reviewGround);let o;t.connected&&a.userData.reviewGround&&i?.grain&&a.material?.isMeshBasicMaterial&&(uc(f,i),o=mc(a,{...i,geometry:f})),n.set(a,{original:l,placed:f,reset:o}),a.geometry=f}const s=a=>r(a.child);return e.traverse(r),e.addEventListener("childadded",s),()=>{e.removeEventListener("childadded",s);for(const[a,{original:l,placed:f,reset:o}]of n)o?.(),a.geometry===f&&(a.geometry=l),f.dispose();n.clear()}}function Xs(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,i=document.createElement("canvas");try{i.width=i.height=t;const n=i.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const r=n.getImageData(0,0,t,t).data;return(s,a,l=!1)=>{const f=Math.floor(t*(s-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-a)/(e.north-e.south));if(!(f>=0&&o>=0&&f<t&&o<t))return null;const c=4*(f+o*t),u=r[c],h=r[c+1],d=r[c+2];return r[c+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:l&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{i.width=i.height=0}}const Ln=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Eo=(e,t,i)=>[...new Set([...e||[],...t||[],...i||[]])].filter(Ln),Ht=uo;function kc({data:e,terrain:t,level:i,bearing:n=180,offset:r=[0,0],w:s,d:a,atlas:l,renderer:f,season:o,layout:c,sun:u,weather:h,night:d}={}){if(!e||!(s>0&&a>0)||!r.every(Number.isFinite)||!Number.isFinite(n))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=pi(m),g=f?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const x=p===2||g<2048,b=x?6:12,y=x?28:64,w=P=>ln(P,n,r),M=i||c?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Ln),{visual:v}=os({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Wa(v,w,s,a,r),C=Eo(z.buildings,e.buildings,e.extra),j=Eo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Ln),A=[...j.filter(P=>P.kind==="wood"),...U],D=j.filter(P=>P.kind==="field"),B=(P,L)=>{if(!i&&!c?.level)return 0;const ne=M(P+4,L),Q=M(P-4,L),te=M(P,L+4),oe=M(P,L-4);return[ne,Q,te,oe].every(Number.isFinite)?Math.hypot(ne-Q,te-oe)/8:0};let T=U.length>0;if(!T&&(i||c?.level))for(let P=0;P<16;P++){const L=P*Math.PI/8;if(B(85*Math.cos(L),85*Math.sin(L))>=.14){T=!0;break}}const G=x?T?108:38:T||A.length?320:180,N=[],V=[],E=[],X=[],K=[];function ue(P,L=0,ne=!0,Q=!1){let te=1/0,oe=-1/0,be=1/0,ge=-1/0;for(const[ve,ie]of P.points)te=Math.min(te,ve),oe=Math.max(oe,ve),be=Math.min(be,ie),ge=Math.max(ge,ie);const[Z,le]=r;Z<te-Ht-L||Z>oe+Ht+L||le<be-Ht-L||le>ge+Ht+L||N.push({row:P,l:te-L,r:oe+L,b:be-L,t:ge+L,pad:L,closed:ne,fence:Q})}for(const P of[...C,...(e.distantBuildings||[]).filter(Ln)])ue(P,.45);for(const P of[...j,...(t?.coast||[]).filter(Ln)])(!P.kind||P.ocean||["water","beach"].includes(P.kind))&&ue(P,1);for(const P of Eo(z.roads,v.roads,e.distantRoads))ue(P,(P.width||5)/2+.45,!1);for(const P of k)ue({points:[P.a,P.b]},P.width/2+.22,!1,P.kind==="fence");for(const P of e.gates||[])ue({points:[P]},2.5,!1);for(const P of e.gaps||[])ue({points:[[P.west,P.north],[P.east,P.north],[P.east,P.south],[P.west,P.south]]});c?.group?.traverse?.(P=>{for(const L of P.userData.treeShadows||[])V.push(L)});function ce(P,L,ne=!1,Q=!1,te=null){const[oe,be]=P,[ge,Z]=w(P);if(Math.hypot(ge,Z)+L>Ht||Math.max(Math.abs(oe),Math.abs(be))+L>St||Math.abs(ge)<s/2+15+L&&Math.abs(Z)<a/2+15+L)return;for(const me of N){if(oe+L<me.l||oe-L>me.r||be+L<me.b||be-L>me.t||ne&&me.fence)continue;if((me.row.points.length===1?(oe-me.row.points[0][0])**2+(be-me.row.points[0][1])**2:qe(me.row,P,me.closed))<=(me.pad+L)**2)return}const le=Q?.61:1;if(V.some(me=>me!==te&&(me.x-ge)**2+(me.z-Z)**2<((me.r+L)*le+(Q?0:.28))**2))return;const ve=M(ge,Z);if(!Number.isFinite(ve))return;const ie=Q?1.35:.65,ze=Q?.35:.1;for(const[me,Fe]of[[L,0],[0,L],[-L,0],[0,-L]]){const Oe=M(ge+me,Z+Fe);if(!Number.isFinite(Oe)||Math.abs(Oe-ve)>L*ie+ze)return}return{x:ge,y:ve,z:Z,r:L,phase:oe*2.137+be*4.711}}let he=0;const we=k.filter(P=>P.kind==="fence").sort((P,L)=>{const ne=((P.a[0]+P.b[0])*.5-r[0])**2+((P.a[1]+P.b[1])*.5-r[1])**2,Q=((L.a[0]+L.b[0])*.5-r[0])**2+((L.a[1]+L.b[1])*.5-r[1])**2;return ne-Q}),xe=x?2.4:2;for(const P of we){if(he>=y)break;const[L,ne]=P.a,Q=P.b[0]-L,te=P.b[1]-ne,oe=Math.hypot(Q,te),be=Math.max(1,Math.ceil(oe/xe)),ge=P.height??1.4,Z=P.agri?.075:.095,le=P.agri?4020292:5988711,ve=P.agri?6060131:9212568;for(let ie=0;ie<=be&&he<y;ie++){const ze=ce([L+Q*ie/be,ne+te*ie/be],.12,!0);if(!ze)continue;const{x:me,y:Fe,z:Oe}=ze;V.push(ze),he++,X.push([me,Fe+ge*.5-.11,Oe,Z,ge+.22,Z,0,le],[me,Fe+ge+.02,Oe,Z*1.34,.06,Z*1.34,0,ve])}}const re=(P,L)=>P[0]-L[0]||P[1]-L[1],je=Zo(S);let se=je;je.length===S.length?v.roads!==S&&(se=Zo(v.roads)):je.some(P=>P.points.length>2)&&(se=os({roads:je}).visual.roads);const H=[],ae=[];for(const P of se){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!["minor","service","tertiary","secondary"].includes(P.roadClass)||!(P.width>=2&&P.width<=14)||E.length>=b)continue;let L=Ua,ne=0,Q;const te=P.points.reduce((oe,be,ge,Z)=>ge?oe+Math.hypot(be[0]-Z[ge-1][0],be[1]-Z[ge-1][1]):0,0);for(let oe=1;oe<P.points.length&&E.length<b;oe++){const[be,ge]=P.points[oe-1],Z=P.points[oe][0]-be,le=P.points[oe][1]-ge,ve=Math.hypot(Z,le);if(ve>0&&ve<2e3){for(;L<ve&&E.length<b;L+=Nt)if(!(ne+L<4||te-ne-L<4)&&!(L<4&&oe>1&&!Ko(P.points[oe-2],P.points[oe-1],P.points[oe]))&&!(ve-L<4&&oe+1<P.points.length&&!Ko(P.points[oe-1],P.points[oe],P.points[oe+1])))for(const ie of[1,-1]){const ze=ie*Pa(P.width),me=[be+(L*Z-ze*le)/ve,ge+(L*le+ze*Z)/ve];if(ie===1&&Math.hypot(me[0]-r[0],me[1]-r[1])+xn>Ht)break;const Fe=ce(me,xn);if(!Fe||E.some(et=>Math.hypot(et.x-Fe.x,et.z-Fe.z)<23))continue;const{x:Oe,y:Xe,z:$e}=Fe,Ke=8.65+.36*Math.sin(Oe+$e),Qe=-Math.atan2(le,Z)-n*Math.PI/180+Math.PI/2;E.push(Fe),X.push([Oe,Xe+Ke/2-.3,$e,.21,Ke+.6,.21,0,10328462,!0],[Oe,Xe+Ke-.43,$e,2.15,.13,.13,Qe,7169886]);for(const et of[-.91,-.49,.49,.91])X.push([Oe+Math.cos(Qe)*et,Xe+Ke-.25,$e-Math.sin(Qe)*et,.11,.24,.11,0,7831413]);const ot={pos:Fe,en:me,sign:ie,angle:Qe,width:P.width,roadClass:P.roadClass,station:ne+L,top:Xe+Ke-.13,studs:X.slice(-4)};if($o(Q,ot,(et,ee)=>ce(et,ee,!1,!1,Q.pos),X)&&H.push({points:[Q.en,me],bottom:Math.min(Q.top,ot.top)-.62}),Q=ot,ae.push(ot),ie===1&&Math.hypot(Oe,$e)>uo-Nt-xn)for(const et of[-Nt,Nt]){if(ot.station+et<0||ot.station+et>te)continue;const ee=[me[0]+et*Z/ve,me[1]+et*le/ve],[pe,ye]=w(ee);if(Math.hypot(pe,ye)+xn<=uo)continue;const Te=M(pe,ye);Number.isFinite(Te)&&H.push({points:[me,ee],bottom:Math.min(ot.top,Te+9.75)-.62})}V.push(Fe);break}ne+=ve,L-=ve}}}const _=Xs(l?.near),fe=Xs(l?.far),q=(P,L,ne=!1)=>_?.(P,L,ne)??fe?.(P,L,ne),de=(P,L)=>P.some(ne=>qe(ne,L,!0)===0),Ue=j.filter(P=>P.kind==="grass").concat(A.flatMap(P=>(P.holes||[]).map(L=>({points:L}))));let ke=13791;const Se=()=>(ke=ke*16807%2147483647)/2147483647;function Ce(P,L,ne=!1,Q=!1){if(!Q&&(ka(e.coverGrid,P,L)||D.some(oe=>qe(oe,P,!0)<=L*L)))return;const te=ce(P,L,!1,ne);if(te){for(const oe of H)if(qe(oe,P,!1)<(L+1.1)**2&&(te.cap=Math.min(te.cap??1/0,oe.bottom-te.y-1.85),te.cap<2))return;return te}}function Be(P,L=!1){V.push(P);const{x:ne,y:Q,z:te,r:oe}=P,be=L?.58+oe*(.64+.46*Se()):.48+oe*(.55+.5*Se()),ge=L?oe*(.76+.22*Se()):oe*(.72+.28*Se());K.push([ne,Q-.15,te,oe,be,ge,Se()*6.283,new Ie(.72+.24*Se(),.75+.22*Se(),.7+.22*Se()),L?1:0,null,P.cap,P.phase])}const Ee=[];for(const P of se){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!(P.width>=2&&P.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(P.roadClass))continue;const L=[];let ne=6;for(let Q=1;Q<P.points.length;Q++){const[te,oe]=P.points[Q-1],be=P.points[Q][0]-te,ge=P.points[Q][1]-oe,Z=Math.hypot(be,ge);if(Z>0&&Z<2e3){for(;ne<Z;ne+=11){const le=ne;for(const ve of[-1,1]){const ie=ve*(P.width/2+3.1),ze=[te+(le*be-ie*ge)/Z,oe+(le*ge+ie*be)/Z],me=Math.hypot(ze[0]-r[0],ze[1]-r[1]);me<Ht&&L.push({p:ze,dist:me})}}ne-=Z}}L.sort((Q,te)=>Q.dist-te.dist||re(Q.p,te.p)),L.forEach((Q,te)=>Ee.push({...Q,rank:te}))}for(const{p:P}of Ee.sort((L,ne)=>L.rank-ne.rank||L.dist-ne.dist||re(L.p,ne.p))){if(K.length>=(x?16:32))break;if(de(D,P))continue;const L=Ce(P,1.32+Se()*1.15);!L||K.some(([ne,,Q])=>Math.hypot(L.x-ne,L.z-Q)<8)||Be(L,K.length%4===1)}const Ae=K.length;let Ve=0;const O=Math.min(G-K.length,x?24:84);for(const P of Er(D,r,Ht,O)){const L=Ce(P,1.18,!1,!0);if(L&&(L.cap=Math.min(L.cap??1/0,3.1+.42*Math.sin(L.phase)),Be(L),++Ve>=O))break}const I=x?T?920:380:T||A.length?2600:1100;if(_||fe||A.length||e.coverGrid?.length||T)for(let P=0;P<I&&K.length<G;P++){const L=P*2.399963,ne=16+116*Math.sqrt(Se()),Q=r[0]+ne*Math.cos(L),te=r[1]+ne*Math.sin(L),oe=[Q,te],[be,ge]=w(oe),Z=B(be,ge)>=.15,le=de(A,oe);if(!le&&de(Ue,oe))continue;const ve=le||Kt(e.coverGrid,Q,te)>=.52;if(!ve&&Kt(e.coverGrid,Q,te,"grass")>.5)continue;if(!ve){if(Z&&!_&&!fe){if(C.some(ze=>qe(ze,oe,!0)<225))continue}else if(!q(Q,te,Z)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([ze,me])=>q(Q+ze,te+me,Z)).length<(Z?2:3))continue}const ie=Ce(oe,1.25+(ve?2.85:2.35)*Se(),ve||Z);ie&&Be(ie,Se()<(Z||de(U,oe)?.54:.44))}if(!K.length&&!X.length)return null;const Y=new Cn,$=new ps,W=new Ie;Y.name="근경 식생·도로변 시설",Y.userData.siteBackdrop=!0,Y.userData.counts={trees:K.length,roadside:Ae,poles:E.length,posts:he},Ve&&(Y.userData.counts.orchardTrees=Ve),Y.position.set(s/2,0,a/2),Y.scale.x=-1;function R(P,L,ne,Q){const te=new vn(L,ne,Q.length);te.name=P,te.receiveShadow=!0,te.userData.siteBackdrop=te.userData.__noGtao=!0,Q.forEach(([oe,be,ge,Z,le,ve,ie,ze],me)=>{$.position.set(oe,be,ge),$.scale.set(Z,le,ve),Q[me][9]?$.quaternion.copy(Q[me][9]):$.rotation.set(0,ie,0),$.updateMatrix(),te.setMatrixAt(me,$.matrix),te.setColorAt(me,W.set(ze))}),L.morphAttributes.position&&(Q.forEach((oe,be)=>te.setMorphAt(be,{morphTargetInfluences:[oe[8]?1:0]})),te.morphTexture.needsUpdate=!0),Y.add(te)}X.length&&R("도로변 전주·울타리 기둥",Or(X),new rn,X);let J;if(K.length){const P=Za(Y,null);Y.userData.applySeason({season:o});const L=[],ne=[K.filter(Q=>!Q[8]),K.filter(Q=>Q[8]===1)];!Ve&&(!ne[0].length||!ne[1].length)&&(ne[0]=K.filter((Q,te)=>te%2===0),ne[1]=K.filter((Q,te)=>te%2===1));for(let Q=0;Q<2&&Q<K.length;Q++){const te=ne[Q];if(!te.length)continue;const oe=Q===1,be=jl(oe,x);let ge=0;for(let le=1;le<be.pos.length;le+=3)ge=Math.max(ge,be.pos[le]);for(const le of te)le[10]&&(le[4]=Math.min(le[4],le[10]/ge)),L.push({x:le[0],z:le[2],r:le[3],h:ge*le[4],evergreen:oe,phase:le[11]});as(Y,"근경 수목",be,P,oe?"pine":"broad");const Z=Y.children.at(-1);Y.remove(Z),Z.geometry.setAttribute("treePhase",new va(Float32Array.from(te,le=>le[11]),1)),R(Z.name,Z.geometry,Z.material,te)}if(delete Y.userData.treeShadows,f?.domElement&&(J=$a([],L,M)),J){if(i||c?.level){const Q=J.mesh.geometry;J.mesh.geometry=vs(Q,M,!0),Q.dispose()}J.mesh.name="근경 수목 그림자",J.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),Y.add(J.mesh)}}return{group:Y,poleEnds:ae,dispose(){Y.removeFromParent(),J&&(Y.remove(J.mesh),J.dispose(),J=null);for(const P of Y.children)P.dispose(),P.geometry.dispose(),P.material.dispose();Y.clear()}}}const ls=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Vn=512,_o=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Sc=`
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
}`,zc=`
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
}`,Cc=`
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
}`;function Ys(e,t){const i=new ba(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of i.textures)n.minFilter=Wt,n.magFilter=Wt,n.wrapS=Ms,n.wrapT=Ms,n.generateMipmaps=!1;return i}function Ac(e,t){const i=t?.image;if(!e?.render||!i?.width||!i?.height)return null;const n=Math.max(64,Math.min(1024,i.width>=512?i.width>>1:i.width)),r=Math.max(64,Math.min(1024,i.height>=512?i.height>>1:i.height)),s=Ys(n,r),a=Ys(n,r),l=new At;l.setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3));const f=new vi(-1,1,1,-1,0,1),o=new xi,c=new gt(l,null);c.frustumCulled=!1,o.add(c);const u=new zo({glslVersion:Co,vertexShader:_o,fragmentShader:Sc,uniforms:{nearMap:{value:t},texel:{value:new $t(1/i.width,1/i.height)}},depthTest:!1,depthWrite:!1}),h=new zo({glslVersion:Co,vertexShader:_o,fragmentShader:zc,uniforms:{featA:{value:a.textures[0]},featB:{value:a.textures[1]},stepUv:{value:new $t(1/n,1/r)}},depthTest:!1,depthWrite:!1}),d=new zo({glslVersion:Co,vertexShader:_o,fragmentShader:Cc,uniforms:{srcA:{value:s.textures[0]},srcB:{value:s.textures[1]},axisStep:{value:new $t(1/n,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(a),e.render(o,f),c.material=h,e.setRenderTarget(s),e.render(o,f),c.material=d,e.setRenderTarget(a),e.render(o,f),d.uniforms.srcA.value=a.textures[0],d.uniforms.srcB.value=a.textures[1],d.uniforms.axisStep.value.set(0,1/r),e.setRenderTarget(s),e.render(o,f)}catch{return s.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,a.dispose(),u.dispose(),h.dispose(),d.dispose(),l.dispose()}return{weightA:s.textures[0],weightB:s.textures[1],width:n,height:r,bytes:n*r*4*2,dispose(){s.dispose()}}}const jc=`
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
};`;async function Uc(e,t,i){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([jc],{type:"text/javascript"})),r=new Worker(n);return new Promise((s,a)=>{const l=()=>{i?.removeEventListener("abort",f),r.terminate(),URL.revokeObjectURL(n)},f=()=>{l(),a(new DOMException("Aborted","AbortError"))};if(i?.aborted){f();return}i?.addEventListener("abort",f,{once:!0}),r.onmessage=o=>{l(),s(o.data?.ok?new Uint8Array(o.data.buffer):null)},r.onerror=()=>{l(),s(null)},r.postMessage({urls:e,size:t})})}async function Pc(e,t,i){const n=t*t*4,r=new Uint8Array(n*e.length),s=document.createElement("canvas");s.width=s.height=t;try{const a=s.getContext("2d",{willReadFrequently:!0});for(let l=0;l<e.length;l++){const f=await fetch(e[l],{mode:"same-origin",credentials:"omit",signal:i});if(!f.ok)throw new Error("material");const o=await createImageBitmap(await f.blob(),{colorSpaceConversion:"none"});try{if(i.aborted||o.width!==t||o.height!==t)throw new Error("material size");a.drawImage(o,0,0),r.set(a.getImageData(0,0,t,t).data,l*n)}finally{o.close()}}return r}finally{s.width=s.height=0}}async function Bc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",r=ls.map(l=>new URL(`./ground-pbr/512/${l}.jpg`,n).href),s=await Uc(r,Vn,e)??await Pc(r,Vn,e),a=new bi(s,Vn,Vn,ls.length);return a.wrapS=a.wrapT=Tn,a.generateMipmaps=!0,a.minFilter=cn,a.magFilter=Wt,a.anisotropy=t,a.needsUpdate=!0,a}function Dc(e,t,i,n){const r=e.domElement,s=new AbortController,{signal:a}=s,l={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new nt(...n.dir).normalize()}};let f=!1,o=!1,c=null;function u(d){o||!d?.near?.texture||(c?.dispose(),c=Ac(e,d.near.texture),l.scanWeightA.value=c?.weightA??null,l.scanWeightB.value=c?.weightB??null,l.scanWeightsReady.value=c?1:0)}u(t);async function h(){const d=setTimeout(()=>s.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await Bc(a,m);if(o||a.aborted)throw p.dispose(),new Error("aborted");l.scanDetail.value=p,l.scanReady.value=1,r.dataset.groundDetail=`${Vn}x${ls.length}`,i()}catch{o||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:l,updateAtlas(d){u(d)},consider(d){f||o||Math.abs(d.position.y)>260&&d.matrixWorld.elements[9]>.7||(f=!0,r.dataset.groundDetail="loading",h())},dispose(){o=!0,s.abort(),l.scanReady.value=0,l.scanWeightsReady.value=0,l.scanDetail.value?.dispose(),l.scanDetail.value=null,c?.dispose(),c=null,l.scanWeightA.value=null,l.scanWeightB.value=null,f&&delete r.dataset.groundDetail}}}const $s=`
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
`;async function Ic(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},n]=await Promise.all([mi(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const r=await n.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:s,width:a,height:l,type:f}=new i().parse(r);if(a!==1024||l!==512||s.length!==4*a*l)return null;const o=new Sn(s,a,l,yi,f);return o.colorSpace=wi,o.wrapS=Tn,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=cn,o.magFilter=Wt,o.needsUpdate=!0,new Wn({side:ya,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new Ie},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ks(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Fc({skyScene:e,renderer:t,wake:i}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),r=t?.domElement;let s=0,a=null,l=null,f=null,o=null,c,u=!1;function h(){s++,a&&n.material===l&&(n.material=a),a=null}function d(){r?.dataset?.aerial!=="active"&&h()}r?.addEventListener?.("neo-aerial",d);function m(){if(!f){const x=o=new AbortController;c=setTimeout(()=>x.abort(),12e3),f=Ic(x.signal).then(b=>b&&(u||x.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):l=b).catch(()=>null).finally(()=>clearTimeout(c))}return f}async function p(x,b=x){const y=a?.uniforms??n?.material?.uniforms,w=y?.night?.value||(y?.cover?.value??0)>.5;if(u||w||!n||r?.dataset?.aerial!=="active"||!Ks(x,b))return h(),!1;const M=++s,z=n.material,S=l||await m();if(!S||u||M!==s||r.dataset.aerial!=="active"||n.material!==z||!Ks(x,b))return!1;z!==S&&(a=z);const v=S.uniforms;return v.horizon.value.copy(a.uniforms?.horizon?.value??new Ie(12374749)),v.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),v.targetAlt.value=x.alt*Math.PI/180,n.material=S,i?.(),!0}function g(){u||(u=!0,h(),r?.removeEventListener?.("neo-aerial",d),clearTimeout(c),o?.abort(),l?.uniforms.skyHDR.value.dispose(),l?.dispose(),l=f=o=null)}return{show:p,pause:h,dispose:g}}const Zs=[60,80],ro=`smoothstep(${Zs[0]}.,${Zs[1]}.,length(blendView))`,Lo=new WeakMap;function ei(e){return Lo.has(e)||Lo.set(e,{value:0}),Lo.get(e)}function Js(e,t=0){ei(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Rc(e,t,i,n,r){const s=new Map;function a(f){const o=t?.__neoTexCache?.near,c=f?.material;if(!o||c?.map!==o||!c.isMeshBasicMaterial||!c.transparent||!f.userData.siteBackdrop||s.has(f))return;const u=c.clone(),h=f.geometry.parameters,d=f.position,m=({position:p})=>new nt((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,g){c.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=ei(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(p.uniforms.yardKey={value:m(r[0])},p.uniforms.yardFill={value:m(r[1])},p.uniforms.yardRatio={value:new $t(1,h.height/h.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${ro};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},f.material=u,s.set(f,()=>{f.material===u&&(f.material=c),u.dispose()})}for(const f of e.children)a(f);const l=f=>a(f.child);return e.addEventListener("childadded",l),()=>{e.removeEventListener("childadded",l);for(const f of s.values())f();s.clear()}}const cs=Math.PI/180,Ec=2*Math.PI*6378137,_c=Math.atan(Math.sinh(Math.PI))/cs,Lc=19,Vc=(e,t)=>(e%t+t)%t,Vt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Nc(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function Tc(e,t,i){const{c:n,s:r}=e;return[-t*n+i*r,-t*r-i*n]}function ti(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Wc(e,t){return ti(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function ni(e,t,[i,n,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,n],[i+r,n],[i+r,n+r],[i,n+r]]}}function Qs(e,t,i,n,r){const{x:s,y:a,n:l,step:f}=Nc(e,t),o=n/f,c=Math.floor(s-o),u=Math.ceil(s+o),h=Math.max(0,Math.floor(a-o)),d=Math.min(l,Math.ceil(a+o)),m=u-c,p=d-h;if(m<1||p<1||m>l||m*p>r)return null;const g=(y,w)=>Tc(e,(y-s)*f,(a-w)*f),x=[];for(let y=h;y<d;y++)for(let w=c;w<u;w++){const M={z:t,x:Vc(w,l),y},z=[g(w,y),g(w+1,y),g(w+1,y+1),g(w,y+1)];x.push(ni({tile:M,col:w-c,row:y-h,inner:i,outer:n,corners:z},M,[0,0,1]))}const b={z:t,columns:m,rows:p,metresPerTile:f,west:(c-s)*f,north:(a-h)*f,corners:[g(c,h),g(u,h),g(u,d),g(c,d)]};return{cells:x,bounds:b}}function Oc(e={}){const{origin:t,offset:i=[0,0],bearing:n=180,nearRadius:r=170,farRadius:s=920,farZoom:a=16,maxTiles:l=74}=e||{},{longitude:f,latitude:o}=t||{};if(!Array.isArray(i)||i.length!==2||![f,o,n,r,s,...i].every(Number.isFinite)||Math.abs(f)>180||Math.abs(o)>_c||!(r>0&&s>r)||![16,17].includes(a)||!Number.isSafeInteger(l)||l<0)return Vt("invalid");const c=o*cs,u=n%360*cs,h=Ec*Math.cos(c),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(f+180)/360+i[0]/h,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-i[1]/h};if(Math.abs(i[0])>h/2||s>=h/2||d.y-s/h<0||d.y+s/h>1)return Vt("extent");const m=Qs(d,Lc,0,r,l);if(!m)return Vt("budget");const p=m.cells;for(let g=a;g>=16;g--){const x=Qs(d,g,r,s,l-p.length);if(!x)continue;const b=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:r,farRadius:s,farZoom:g,near:p,far:b,nearGrid:m.bounds,farGrid:x.bounds,tiles:[...p,...b].map(y=>y.tile)}}return Vt("budget")}function Gc(e,t){if(e?.mode!=="aerial")return Vt(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return Vt("incomplete");const n=[...e.near,...e.far],r=[];for(let s=0;s<n.length;s++){const a=n[s],l=i[s];if(!l||typeof l!="object"||"bitmap"in l&&!l.bitmap)return Vt("missing");if(!ti(a.tile,l.tile))return Vt("mismatch");const f=Wc(a.tile,l.source);if(!f)return Vt("mismatch");r.push(ni(a,l.source,f))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function Hc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function qc({z:e,x:t,y:i}){const n=Hc(e);if(![t,i].every(r=>Number.isInteger(r)&&r>=0&&r<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const _t=({z:e,x:t,y:i})=>[e,i,t].join("/"),Xn=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function Mo(e){try{e?.close()}catch{return!1}}async function Xc(e,t,i,n){const r=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),s=r?.headers?.get("Content-Type")||"";if(n.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(s))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const a=await r.blob();if(n.aborted||!(a?.size>=1024))return null;const l=await i(a,{signal:n});return!l||!Number.isInteger(l.width)||l.width<2||l.height!==l.width||l.width%2!==0?(Mo(l),null):l}function Yc(e,t,i){return new Promise(n=>{const r=new AbortController;let s=!1;function a(o){if(s){Mo(o);return}s=!0,clearTimeout(f),i.delete(l),n(o)}function l(){a(null),r.abort()}const f=setTimeout(l,t.timeoutMs);i.add(l),Xc(e,t.fetchImpl,t.decode,r.signal).then(a,()=>a(null))})}function $c(e,t,i){i.users++;const n=e.z!==t.z,r=i.image.width/(n?2:1),s=i.image.height/(n?2:1);let a=!1;return{tile:e,source:t,sw:r,sh:s,sx:n?e.x%2*r:0,sy:n?e.y%2*s:0,get bitmap(){return a?null:i.image},release(){a||(a=!0,--i.users===0&&(Mo(i.image),i.image=null))}}}function Kc({urlFor:e,fetchImpl:t,decode:i=s=>globalThis.createImageBitmap(s),timeoutMs:n=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const s={fetchImpl:t,decode:i,timeoutMs:n},a=new Set;let l=0;function f(){for(;l<r&&a.size;){const h=a.values().next().value;a.delete(h),h()}}function o(h,d){return new Promise((m,p)=>{function g(){a.delete(x),m(null)}function x(){d.delete(g),l++,h().then(m,p).finally(()=>{l--,f()})}a.add(x),d.add(g),f()})}async function c(h,{signal:d,requireComplete:m=!1}={}){const p=Array.from(h,qc),g=new Set;let x=!1;const b=new Map,y=new Map,w=()=>{for(const k of g)k();g.clear()};function M(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||d?.aborted)return null;let j;try{j=e({...k,path:_t(k)})}catch{return null}if(!j)return null;for(let U=0;U<C&&!x&&!d?.aborted;U++){const A=await Yc(j,s,g);if(A)return{image:A,users:0}}return null}async function S(k){const C=Xn(k),j=_t(C);return b.has(j)||b.set(j,o(()=>z(C,1),g).then(U=>(y.set(j,U),U))),b.get(j)}async function v(k,C,j=!1){const U=[];for(const B of k){const T=_t(B);y.has(T)||(y.set(T,null),U.push(B))}let A=0;async function D(){for(;A<U.length&&!x&&!d?.aborted;){const B=U[A++],T=await o(()=>z(B,C),g);y.set(_t(B),T),j&&!T&&!x&&!d?.aborted&&(!B.z||!await S(B))&&(x=!0,w())}}await Promise.all(Array.from({length:Math.min(r,U.length)},D)),M()}M(),d?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(_t)),C=m&&!p.some(A=>A.z>0&&k.has(_t(Xn(A))));if(await v(p,3,C),x)return{tiles:p.map(()=>null),release(){}};const j=p.filter(A=>A.z>0&&!y.get(_t(A)));j.length&&await v(j.map(Xn),1),M();const U=p.map(A=>{const D=y.get(_t(A))||!A.z?A:Xn(A),B=y.get(_t(D));return B?$c(A,D,B):null});return{tiles:U,release(){for(const A of U)A?.release()}}}finally{d?.removeEventListener("abort",w);for(const k of y.values())k&&!k.users&&Mo(k.image);y.clear()}}async function u(h,d){return(await c([h],d)).tiles[0]}return{loadTile:u,loadTiles:c}}const Zc=Kc({urlFor:({path:e})=>Hi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),mn=256;function Yn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Jc(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:i}}function Qc(e,t,i,n=.35){const r=new Uint8ClampedArray(e),s=t*4,a=1+4*n;for(let l=1;l<i-1;l++)for(let f=1;f<t-1;f++){const o=l*s+f*4;for(let c=0;c<3;c++){const u=o+c;e[u]=a*r[u]-n*(r[u-4]+r[u+4]+r[u-s]+r[u+s])}}return e}function ea(e,t,i,n,[r,s],a,l=!1){const f=document.createElement("canvas");f.width=e.columns*mn,f.height=e.rows*mn;try{const o=f.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:m,row:p}=t[d],{bitmap:g,sx:x,sy:b,sw:y,sh:w}=i[n+d];o.drawImage(g,x,b,y,w,m*mn,p*mn,mn,mn)}if(l){const d=o.getImageData(0,0,f.width,f.height);Qc(d.data,f.width,f.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const c=new xo(f);a.push(c),c.colorSpace=bo,c.flipY=!1;const u=e.west+r,h=e.north+s;return{texture:c,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw f.width=f.height=0,o}}async function ef({pin:e,offset:t=[0,0],bearing:i=180,signal:n}={}){if(Yn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=Oc({origin:e,offset:t,bearing:i,nearRadius:150,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const s=[...t],{textures:a,dispose:l}=Jc(n);let f,o=!1;try{f=await Zc.loadTiles(r.tiles,{signal:n,requireComplete:!0}),Yn(n);const c=Gc(r,f);if(c.mode!=="aerial")return null;const u=ea(c.nearGrid,c.near,f.tiles,0,s,a,!0),h=ea(c.farGrid,c.far,f.tiles,c.near.length,s,a);return Yn(n),n?.addEventListener("abort",l,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:l}}catch(c){if(Yn(n),c?.name==="AbortError")throw c;return null}finally{f?.release(),o||l()}}const ta=3;function tf({radius:e=50,w:t,d:i,offset:n=[0,0],bearing:r=180}){if(![e,t,i,r,...n].every(Number.isFinite)||n.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const s=r*Math.PI/180;return{radius:e,inner:e-ta,outer:e+ta,x:t/2,z:i/2,c:Math.cos(s),s:Math.sin(s),east:n[0],north:n[1]}}function nf(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),n=i?e.near:e,r=i?e.far:e;for(const s of[n,r]){const a=s?.texture?.image;if(!s?.texture?.isTexture||s.complete===!1||!Number.isInteger(a?.width)||!Number.isInteger(a?.height)||a.width<1||a.height<1||![s.east,s.north,s.west,s.south].every(Number.isFinite)||s.east<=s.west||s.north<=s.south)throw Error("unavailable grid")}if(n.west<r.west||n.east>r.east||n.north>r.north||n.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:r}}function of(e,{near:t,far:i}){const n=r=>new qo(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new $t(e.x,e.z)},blendGrid:{value:new qo(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(i)},blendRange:{value:new $t(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function $n(e,t,i){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function sf(e,t,i){const n=e.clone(),r=t==="ground"&&!!i.hallBoxes,s=!!i.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v10:"+t+s+r,n.onBeforeCompile=function(a,l){if(e.onBeforeCompile.call(this,a,l),Object.assign(a.uniforms,i),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+$n(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${s?$s:""}
   `+$n(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${ro};
    float fade=min(siteFar,eyeFar);
    ${s?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+$n(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${ro});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${s?$s:""}
   ${r?Rr:""}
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
  `+$n(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${ro};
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
     vec3 photoSrgb=linearToOutputTexel(sampleBlend).rgb;
     ${r?`
     float yardMix=pavementHint(enBlend,photoSrgb,blendView)*detailBlend;
     ${a.fragmentShader.includes("vCover,vSlope")?"yardMix*=1.-smoothstep(.08,.42,max(vCover.r,max(vCover.g,vCover.b)));":""}
     float pavementY=dot(photoSrgb,vec3(.2126,.7152,.0722));
     photoSrgb=mix(photoSrgb,vec3(pavementY),yardMix*.96);
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,photoSrgb,fBlend);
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
     ${s?`
     // 건물 주변 150m 안에서만 7종 실사 디테일 밝기 결을 얹고, 150m 밖 원경은 지금 그대로 둔다(사장님 2026-12-18 1번 안).
     float radial150=1.-smoothstep(136.,150.,length(enBlend-blendGrid.zw));
     float viewFade=1.-smoothstep(165.,245.,length(blendView));
     float nearWeight=fBlend*detailBlend*radial150*viewFade;
     if(scanReady>.5 && nearWeight>.004){

      vec2 landHint=${t==="ground"&&a.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":t==="cover"&&a.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      float grain=computeGroundGrain(enBlend,uvN,photoSrgb,landHint);
      ${r?"grain=mix(grain,1.,.72*yardMix);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function af({ground:e,group:t,options:i,atlas:n,detail:r,verify:s}){const a=tf(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const l=nf(n,a),f=r?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new nt(.49,.72,.49)}}:null,o={...of(a,l),...f,...r?.uniforms},c=[];if(i.yards?.length){const p=i.yards.map(g=>new qo(...g));for(;p.length<8;)p.push(p[0]);o.hallBoxes={value:p}}const u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:x}of c)p.material===x&&(p===e&&(g.map=x.map),p.material=g),x.dispose()}}function m(p,g){const{material:x}=p;if(Array.isArray(x)||p.isInstancedMesh)throw Error("unsupported surface");const b=sf(x,g,o);c.push({mesh:p,material:x,mat:b})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof s!="function"||s()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,g,x,...b){u?.call(this,p,g,x,...b),r.consider(x)}),{restore:d}}catch(p){throw d(),p}}function rf(e,t,i){const n=e.getContext();if(n.isContextLost())return!1;for(let c=0;;c++){const u=n.getError();if(u===n.NO_ERROR)break;if(c>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const r=new ba(2,2),s=e.getRenderTarget(),a=e.debug,l=a.onShaderError,f=a.checkShaderErrors;let o=!0;try{return a.onShaderError=()=>{o=!1},a.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,i),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(s),a.checkShaderErrors=f,a.onShaderError=l,r.dispose()}}function Kn(e=180){const n=Math.PI/180,r=(135-e)*n,s=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(r)*s,Math.sin(46.2*n),-Math.cos(r)*s]}}function lf(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const Zn=new WeakMap;function cf(e,t,i){let n=Zn.get(e);if(n?.key!==t){n?.controller.abort();const s=new AbortController,a=setTimeout(()=>s.abort(),3e4),l=ef({...i,signal:s.signal}).catch(()=>null).finally(()=>clearTimeout(a));n={key:t,controller:s,pending:l},Zn.set(e,n)}const r=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==r||Zn.get(e)!==n||(Zn.delete(e),n.controller.abort())}}}function ff({scene:e,skyScene:t,camera:i,renderer:n,w:r,d:s},a,l){const f=n.domElement;let o,c,u,h,d,m=0;function p(v){!f?.dataset||f.dataset.aerial===v||(f.dataset.aerial=v,f.dispatchEvent(new Event("neo-aerial")))}function g(){d?.dispose(),d=null,o?.release(),o=null}let x;function b(v,k,C,j,U){try{v.nature=kc({...k,w:r,d:s,level:C.level,atlas:U,renderer:n,sun:j,layout:C}),v.nature&&e.add(v.nature.group)}catch{v.nature?.dispose(),v.nature=null}try{const A=xc({...k,nearPoles:v.nature?.poleEnds,w:r,d:s,level:C.level,atlas:U,renderer:n,sun:j});A&&(A.group.name="site-horizon-belt",e.add(A.group),v.horizon=A)}catch{v.horizon=null}}function y(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function w(v,k){y(),!(!v?.data||!k||v.regional||c)&&(x={},b(x,v,k,v.sun))}function M(){y(),++m,Js(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function z(){M(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const v=o;o=null,v&&queueMicrotask(v.release)}function S(v,k,C){y();const{pin:j,offset:U=[0,0],bearing:A=180,data:D}=v;if(!k||!D||!j||v.regional||!js(globalThis.location)){z(),w(v,k);return}if(u===v){w(v,k),p("fallback");return}u=null;const B=[j.latitude,j.longitude,...U].join("/"),T=++m;B!==o?.key&&(g(),o=cf(f,B,{pin:j,offset:U,bearing:A})),p("loading"),o.pending.then(G=>{if(T===m){try{if(!G||!js(globalThis.location)){u=v,g(),w(v,k),p("fallback"),l();return}const N=n.capabilities.getMaxAnisotropy?.()||1;for(const K of[G.near?.texture,G.far?.texture])K&&K.anisotropy!==N&&(K.anisotropy=N,K.needsUpdate=!0);const V={w:r,d:s,bearing:A,offset:U,radius:lf(D),yards:Fr(D.buildings,U)},E=!v.day||v.day==="now"?Kn(A):v.sun;d?d.updateAtlas?.(G):d=Dc(n,G,l,E?.dir?E:Kn(A)),E?.dir&&d.uniforms.scanLight.value.set(...E.dir).normalize(),c={layer:af({ground:a,group:k.group,options:V,atlas:G,detail:d,verify:()=>rf(n,e,i)}),layout:k},b(c,v,k,E,G),k.setAerial(!0,G),Js(e,V.radius),(!v.day||v.day==="now")&&C(Kn(A)),p("active"),h??=Fc({skyScene:t,renderer:n,wake:l}),h.show(Kn(A),v).catch(()=>h?.pause())}catch{const N=!!c;z(),u=v,N&&C(v.sun),w(v,k),p("fallback")}l()}})}return{pause:M,show:S,showVector:w,dispose:z}}const Nn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},na={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function uf(e,t){const i=new AbortController,{signal:n}=i,r={url:e,texture:null,dispose(){i.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:n}).then(async s=>{if(!s.ok||n.aborted)return;const a=await s.blob();if(n.aborted)return;const l=await createImageBitmap(a,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){l.close();return}const f=new zi(l);f.flipY=!1,f.colorSpace=bo,f.wrapS=Tn,f.needsUpdate=!0,r.texture=f}).catch(()=>{}),r}const Vo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function hf(e){return()=>(e=e*16807%2147483647)/2147483647}function df(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new Sn(t,128,128,ga);return i.wrapS=i.wrapT=Tn,i.generateMipmaps=!0,i.magFilter=Wt,i.minFilter=cn,i.needsUpdate=!0,i}const oi=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function pf({profile:e,weather:t,night:i,season:n,mapped:r,grain:s,haze:a,horizon:l,lightDir:f,join:o}){return new Wn({side:ya,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:a,horizon:{value:l},night:{value:i},cover:{value:e.clouds},lightDir:{value:f},sky:{value:i?new Ie(529970):new Ie(n.sky).lerp(a.value,e.clouds*.83)},autumn:{value:n===Nn.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${oi}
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
      }`})}function mf(e,t,i,n){const r=e.material,s=e.material=r.clone();return s.blending=ki,s.blendSrcAlpha=Si,s.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",s.onBeforeCompile=function(a,l){r.onBeforeCompile.call(this,a,l),a.uniforms.siteJoin=t,a.uniforms.siteGrain=i,a.uniforms.siteSnow={value:n},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=s.map,e.material=r,s.dispose()}}function gf({w:e,d:t,h:i,size:n,weather:r,night:s,grain:a,haze:l,time:f}){const o=new gt(new wn(n*14,n*14),new Wn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,haze:l,time:f,height:{value:i},size:{value:n},halfSize:{value:new $t(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:s}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${oi}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function vf({size:e,w:t,d:i,h:n,weather:r,random:s,time:a,renderer:l,night:f}){const o=r==="snow",c=o?1:2,u=(l?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*c*3);for(let g=0;g<u;g++){const x=g*c*3;h[x]=s()-.5,h[x+1]=s(),h[x+2]=s()-.5,o||h.copyWithin(x+3,x,x+3)}const d=new At;d.setAttribute("position",new zn(h,3));const m=new Wn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:a,snow:{value:o},night:{value:f},size:{value:e},room:{value:new nt(t/2+.35,n+.45,i/2+.35)},ratio:{value:l?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new Ci(d,m):new Ai(d,m);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,i/2),p.renderOrder=6,p.frustumCulled=!1,p}function xf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const r=Math.pow(e(),.83)*45,s=e()*2*Math.PI,a=Math.round(48+r*Math.cos(s)),l=Math.round(48+r*Math.sin(s)),f=72+e()*127+l*.51;for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++)o*o+c*c>2||t.set([f,f,f,255],((l+o)*96+a+c)*4)}const i=new Sn(t,96,96);return i.generateMipmaps=!0,i.magFilter=Wt,i.minFilter=cn,i.needsUpdate=!0,i}function bf({group:e,w:t,d:i,size:n,season:r,random:s,weather:a},l,f){const o=wa.clamp(n*.5,10,19)+6.5,c=r===Nn.winter;for(const u of[-1,0,1]){const h=new Cn;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?i/2:i+o),h.rotation.y=u*Math.PI/2,e.add(h),l.push({line:h,side:u});const d=(u?i:t)+o*1.4,m=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new vn(new Ho(.64,1,1,6),new rn({color:6508610}),m*9),g=new vn(new Ho(1,1,.085,16),new rn({color:a==="snow"?14213869:6577746}),m),x=new vn(new wn,new rn({map:f,alphaTest:.43,side:fn}),m*99),b=new vn(new wn(5,5),new Wn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);b.renderOrder=2,h.add(p,g,x,b);const y=new ps,w=new nt(0,1,0),M=new Ie,z=(S,v,k,C)=>{const j=k.clone().sub(v);y.position.lerpVectors(v,k,.5),y.scale.set(C,j.length(),C),y.quaternion.setFromUnitVectors(w,j.normalize()),y.updateMatrix(),p.setMatrixAt(S,y.matrix)};for(let S=0;S<m;S++){const v=d*((S+.38+s()*.24)/m-.5),k=s()*3.1,C=3.9+s()*2.7,j=new nt(v,0,k),U=r.leaves[(S+u+1)%r.leaves.length];y.position.set(v,.043,k),y.rotation.set(0,0,0),y.scale.set(.76,1,.76),y.updateMatrix(),g.setMatrixAt(S,y.matrix),y.position.y=.055,y.rotation.x=-Math.PI/2,y.scale.set(1,1,1),y.updateMatrix(),b.setMatrixAt(S,y.matrix),z(9*S,j,new nt(v,C*.93,k),C*.018);for(let A=0;A<9;A++){const D=A*2.4+v,B=.45+A*.062,T=C*(c?(1-B)*.29:(1-B)*.41),G=new nt(v+T*Math.cos(D),C*B,k+T*Math.sin(D));A<8&&z(9*S+A+1,new nt(v,C*(B-.21),k),G,C*.006);for(let N=0;N<11;N++){y.position.copy(G),y.position.x+=(s()-.5)*1.5,y.position.z+=(s()-.5)*1.5,y.position.y+=s()*.55,y.rotation.set((s()-.5)*2,N*1.76,s()-.5);const V=C*(.19+s()*.13)*(c?1.3-B*.84:1);y.scale.set(V,V*(c?.75:1),1),y.updateMatrix();const E=S*99+A*11+N;x.setMatrixAt(E,y.matrix),M.setHex(U).multiplyScalar(.69+s()*.46+B*.31),a==="snow"&&M.lerp(new Ie(15134450),N%3===0?.47:.12),x.setColorAt(E,M)}}}}}function yf({scene:e,skyScene:t,camera:i,renderer:n,w:r,d:s,h:a,sun:l,sunRoof:f}){const o=e.userData.__neoBounds?.topH||a||4,c=Math.max(r,s,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let g=null,x=0,b=null;function y(){b?.dispose(),b=null}function w(){if(!g)return;const{group:S,sky:v,original:k,lights:C,grain:j,foliage:U}=g;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),m&&(m.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:A,color:D,intensity:B}of C)A.color.copy(D),A.intensity=B;S.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),v?.dispose(),j.value.dispose(),U?.dispose(),g=null}function M(S){if(!g)return!1;const{animated:v,original:k,sky:C,sides:j}=g,U=b?.texture,A=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),i){const D=i.position,B=D.x-r/2,T=D.z-s/2,G=Math.hypot(B,D.y-o*.4,T);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(D.y)/(c*5.75))),n&&g.darkMap){const N=wa.smoothstep(G/c,3,13);n.toneMappingExposure=k.exposure*(.235+.067*N)}e.fog.near=Math.max(c*.06,G-c*.89),e.fog.far=e.fog.near+g.range*Math.max(c,g.minSpan);for(const{line:N,side:V}of j)N.visible=D.y>o+9||(V?V*B:T)<Math.hypot(B,T)*.25}if(v){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(D-x)/1e3)),x=D}return v||!!A}function z(S){if(w(),!S){b&&queueMicrotask(()=>{g||y()});return}const{weather:v="clear",night:k=!1,mapped:C=!1}=S,j=Object.hasOwn(Vo,v)?Vo[v]:Vo.clear,U=Object.hasOwn(Nn,S.season)?Nn[S.season]:Nn.summer,A=hf(32873),D=(v==="rain"||v==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:m?.opacity,exposure:n?.toneMappingExposure},T=[l,f].filter(Boolean).map(se=>({light:se,color:se.color.clone(),intensity:se.intensity})),G=l?l.position.clone().sub(l.target.position).normalize():new nt(.5,.8,-.3).normalize(),N=new Cn,V=[];N.name="site-atmosphere";const E={value:df(A)},X={value:new Ie(Aa(v,k))},K=X.value.clone();if(!C&&v!=="fog"){const se=k?v==="snow"?6385798:2635592:v==="rain"?5002847:v==="snow"?14017002:9145999;K.lerp(new Ie(se),.89)}const ue={value:0};!C&&v!=="fog"&&u&&d?.isMeshBasicMaterial&&i&&(B.resetPaving=mf(h,ue,E,v==="snow"));const ce={size:c,w:r,d:s,h:o,season:U,profile:j,weather:v,night:k,mapped:C,group:N,renderer:n,random:A,time:p,grain:E,haze:X,horizon:K,lightDir:G,join:ue},he=u?pf(ce):null,we=he&&!k&&!C&&v!=="fog"&&v!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(na,S.season)?na[S.season]:null;(b?.url||null)!==we&&(y(),we&&(b=uf(we,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const xe=C||we?null:xf(A),re=S.data?.distantBuildings?.length?v==="clear"?91:104:42;g={original:B,group:N,sky:he,mapped:C,darkMap:k&&C,grain:E,foliage:xe,lights:T,sides:V,join:ue,range:j.range,animated:D,minSpan:v==="fog"?10:C?re:17},u&&(u.material=he),e.fog=new Mi(K,0,c*j.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:v==="rain"?.73:1)),g.relight=()=>{l&&G.copy(l.position).sub(l.target.position).normalize();for(const{light:se}of T)se.intensity*=k?.52:j.sunlight,se.color.lerp(new Ie(k?9418736:U.sun),k?1:.55)},g.relight(),d&&h.material.color.multiply(new Ie(k?11780828:v==="rain"?7702166:v==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:j.sunlight),xe&&bf(ce,V,xe);const je=[];if(k){const se=Math.max(9,Math.min(35,c*.86)),H=new ks(16766639,se*se*3.42,se*3.6,2);H.position.set(r*.72,o*1.45,-se);const ae=new ks(9812976,se*se*1.9,se*3.6,2);ae.position.set(-se*1.1,o*1.55,s*.91),C&&(H.position.set(r*.76+se*.25,o*1.6,-se*.8),ae.position.set(-se*.76,o*1.68,s+se*.63),H.intensity*=1.58,ae.intensity*=2.12),je.push(H,ae),N.add(H,ae)}C&&(B.resetPaving=Rc(e,n,v,k,je)),(v==="rain"||v==="snow")&&N.add(gf(ce)),(v==="rain"||v==="snow")&&N.add(vf(ce)),N.traverse(se=>{se.userData.siteBackdrop=!0,se.userData.__noGtao=!0}),e.add(N),x=performance.now(),M(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),y()}}}const He=200;function wf(e){if(e.length<180||e.length>2800||e.some(g=>g%He===0||g%He===He-1||g<He||g>=He*(He-1)))return null;let t;for(let g=0;g<90;g+=2){const x=g*Math.PI/180,b=Math.cos(x),y=Math.sin(x);let w=1/0,M=-1/0,z=1/0,S=-1/0;for(const j of e){const U=j%He+.5,A=Math.floor(j/He)+.5,D=U*b+A*y,B=A*b-U*y;w=Math.min(w,D),M=Math.max(M,D),z=Math.min(z,B),S=Math.max(S,B)}const v=M-w+1,k=S-z+1,C=v*k;(!t||C<t.area)&&(t={c:b,s:y,w:v,d:k,area:C,u:(w+M)/2,v:(z+S)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:i,d:n,c:r,s,u:a,v:l}=t,f=new Uint16Array(Math.ceil(i)),o=new Uint16Array(Math.ceil(n));for(const g of e){const x=g%He+.5,b=Math.floor(g/He)+.5;f[Math.floor(x*r+b*s-a+i/2)]++,o[Math.floor(b*r-x*s-l+n/2)]++}function c(g,x){let b=0,y=g.length;for(;b<y&&g[b]<x*.55;)b++;for(;y>b&&g[y-1]<x*.55;)y--;return[b,y]}const[u,h]=c(f,n),[d,m]=c(o,i);if(h-u<9||m-d<9||(h-u)*(m-d)<170)return null;let p=0;t.u+=(u+h-i)/2,t.v+=(d+m-n)/2,t.w=h-u,t.d=m-d;for(const g of e){const x=g%He+.5,b=Math.floor(g/He)+.5;Math.abs(x*r+b*s-t.u)<=t.w/2&&Math.abs(b*r-x*s-t.v)<=t.d/2&&p++}return p<.89*t.w*t.d||p<.9*e.length?null:t}function Mf(e,t=[0,0]){if(e?.length!==4*He*He)return[];const i=new Uint8Array(He*He),n=[];for(let r=0;r<i.length;r++){const s=r*4,a=e[s],l=e[s+1],f=e[s+2];e[s+3]===255&&a>=122&&l>=135&&f>=135&&l>=a-8&&f>=l-12&&f-a<65&&(i[r]=1)}for(let r=0;r<i.length;r++){let m=function(w,M){const[z,S]=d(w,M);if(z<0||S<0||z>=He||S>=He)return NaN;const v=(Math.floor(S)*He+Math.floor(z))*4;return e[v+3]===255?(e[v]+e[v+1]+e[v+2])/3:NaN};if(!i[r])continue;i[r]=0;const s=[r];for(let w=0;w<s.length;w++){const M=s[w];for(const z of[M-He,M+He,M-1,M+1])!i[z]||Math.abs(M%He-z%He)>1||(i[z]=0,s.push(z))}const a=wf(s);if(!a)continue;const{c:l,s:f,w:o,d:c,u,v:h}=a,d=(w,M)=>[(u+w)*l-(h+M)*f,(u+w)*f+(h+M)*l];let p=0,g=0;for(const w of[-1,1])for(const M of[!0,!1]){let z=0,S=0;for(let v=-5;v<=5;v++){const k=U=>M?m(w*(o/2+U),c*v/13):m(o*v/13,w*(c/2+U)),C=k(-2),j=k(2);C-j>30&&z++,j<90&&C-j>55&&S++}z>=8&&p++,S>=7&&g++}if(p<3||!g)continue;const x=(w,M)=>{const[z,S]=d(w,M);return[t[0]+z-He/2,t[1]+He/2-S]},b=(o-1)/2,y=(c-1)/2;n.push({area:s.length,points:[x(-b,-y),x(b,-y),x(b,y),x(-b,y)],c:l,s:f,l:b,h:y,centre:x(0,0)})}return n}function kf(e,t,i){const n=[],r=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(s=>["water","wood","field","park"].includes(s.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:s,points:a,c:l,s:f,l:o,h:c,centre:[u,h]}of e){if(Math.hypot(u-i[0],h-i[1])>85||4*o*c<180||!t.buildings.some(g=>g.industrial===!0&&g.points?.length&&qe(g,[u,h],!0)<6400))continue;const d=([g,x])=>[(g-u)*l-(x-h)*f,(g-u)*f+(x-h)*l];if(r.some(g=>g.points?.length&&Mn(g.points.map(d),o*2,c*2))||(t.full?.roads||t.roads).some(g=>{const x=Yo(g)+.5;return g.points.some((b,y)=>y&&wo(d(g.points[y-1]),d(b),o+x,c+x))}))continue;const m=Ji(a,[],s);if(m<=3)continue;const p={points:a,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:m,floors:1};if(n.push(p),r.push(p),n.length===3)break}return n}function Sf(e,t,i){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(r=>r.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=He;const r=n.getContext("2d",{willReadFrequently:!0}),{west:s,north:a,east:l,south:f}=e;r.drawImage(e.texture.image,s-i[0]+He/2,i[1]-a+He/2,l-s,a-f);const o=Mf(r.getImageData(0,0,He,He).data,i);return kf(o,t,i)}catch{return[]}finally{n.width=n.height=0}}function oa(e){const t=e.points.map(n=>n[0]),i=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...i),y1:Math.max(...i),area:Math.abs(zt(e.points))/2}}function zf(e,t){const i=e.filter(r=>r.publicData&&r.useGroup==="factory"&&r.explicitHeight&&r.height>0&&r.floors>0&&!r.holes?.length&&r.points?.length>=3).map(oa),n=new Set;if(!i.length)return n;for(const r of e){if(!r.publicData||r.useGroup!=="unknown"||!r.estimated||r.explicitHeight||r.registryHeight||r.landmark||r.sign||r.holes?.length||!r.points||r.points.length<3||r.height!==3*r.floors)continue;const s=oa(r);if(!(s.area>0))continue;let a=null;for(const l of i){if(r.floors!==l.block.floors||r.height>=l.block.height||s.x1<=l.x0||l.x1<=s.x0||s.y1<=l.y0||l.y1<=s.y0)continue;const f=Math.min(s.area,l.area),o=Math.max(s.area,l.area);if(!(f<.65*o))try{const u=On.intersection([r.points],[l.block.points]).reduce((h,[d,...m])=>h+Math.abs(zt(d))/2-m.reduce((p,g)=>p+Math.abs(zt(g))/2,0),0);if(u<.85*s.area||u<.65*l.area)continue;if(a){a=null;break}a=l.block}catch{a=null;break}}a&&t(a)&&n.add(r)}return n}function si(e,t,i,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const r=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),s=e.map((u,h)=>r(u,e[(h+1)%4]));if(Math.min(...s)<3)return null;const a=n&&t===10,l=a?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(a&&s[u]>1.25*s[(u+2)%4])return null;const[h,d]=e[u],m=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((m[0]-h)*(p[0]-h)+(m[1]-d)*(p[1]-d))>l*s[u]*s[(u+3)%4])return null}const f=s[0]<s[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,c=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:f,rise:Math.min(o,i*(t>=9?.3:.28),s[f]*c)}}function sa(e,t,i){let n=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[a,l]=e[r],[f,o]=e[s];l>i!=o>i&&t<(f-a)*(i-l)/(o-l)+a&&(n=!n)}return n}function Cf({points:e,holes:t=[]},i){let n=1/0,r=-1/0,s=1/0,a=-1/0;for(const[w,M]of e)n=Math.min(n,w),r=Math.max(r,w),s=Math.min(s,M),a=Math.max(a,M);let l=0,f=0,o=0,c=0,u=0,h=0,d=0,m=0,p=0,g=0,x=0,b=0,y;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=n+(r-n)*w/8,S=s+(a-s)*M/8;if(!sa(e,z,S)||t.some(A=>sa(A,z,S)))continue;u++;const v=w>=3&&w<=5&&M>=3&&M<=5;v&&h++;const k=i(z,S);if(!k)continue;const[C,j,U]=k;if(!(Math.max(C,j,U)<38)){if(j>C*1.2&&j>U*1.2){v&&d++,m++,p+=C,g+=j,x+=U,b+=C*C+j*j+U*U,ArrayBuffer.isView(k)&&(y??=new Map,y.has(k.buffer)||y.set(k.buffer,new Set),y.get(k.buffer).add(k.byteOffset));continue}f+=C,o+=j,c+=U,l++}}if(m>=16&&m>=.82*u&&h>=4&&d>=.75*h&&(!y||[...y.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=x/m;if(b/m-w*w-M*M-z*z<=432)return new Ie().setRGB(w/255,M/255,z/255,"srgb")}return l<5?null:new Ie().setRGB(f/(255*l),o/(255*l),c/(255*l),"srgb")}function aa(e){if(!e)return null;try{return Af(e)}catch{return null}}function Af({texture:e,west:t,east:i,north:n,south:r}){const s=document.createElement("canvas");s.width=s.height=512;const a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(e.image,0,0,512,512);const l=a.getImageData(0,0,512,512).data;return s.width=s.height=0,(f,o)=>{const c=Math.floor((f-t)*512/(i-t)),u=Math.floor((n-o)*512/(n-r)),h=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&l[h+3]===255?l.subarray(h,h+3):null}}function jf(e,t){let i;if(t){const n=aa(t.near),r=aa(t.far);(n||r)&&(i=(s,a)=>n?.(s,a)??r?.(s,a))}for(const n of e){if(n.far)continue;const r=n.mesh.geometry.attributes.color;for(const s of n.parts){if(!s.roof)continue;const{block:a,end:l,original:f}=s.roof,o=i&&Cf(a,i),c=o?f.clone().lerp(o,.87):f;for(let u=s.start;u<l;u++)r.setXYZ(u,c.r,c.g,c.b)}r.needsUpdate=!0}}function Uf([e,t,i,n],r,s,a){const l=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),f=(l(e,t)+l(n,i))/2,o=Math.min(8,Math.max(1,Math.round(f/7))),c=Math.max(1,Math.round((l(e,n)+l(t,i))/3)),u=8,h=(m,p,g,x,b)=>[m[0]+g*(p[0]-m[0]),m[1]+x,m[2]+g*(p[2]-m[2]),b,g*o,-3,m[6]],d=[];for(let m=0;m<o;m++){const p=(m+.5)/o,g=h(e,t,p,0,0),x=h(n,i,p,0,c);let b,y;for(let w=0;w<=u;w++){const M=(m+w/u)/o,z=r*(1-(2*w/u-1)**2),S=h(e,t,M,z,0),v=h(n,i,M,z,c);w&&(s(b,S,v,y),d.push([b,g,S],[y,v,x])),b=S,y=v}}a(d)}function Pf(e,t,i,n){const r=[],s=new Set;if(!t?.length)return s;for(const a of e){const l=a.points;if(!a.roofFallback||a.roof!=="flat"||!a.estimated||a.useGroup!=="unknown"||a.registryHeight||a.explicitHeight||a.height>4||l?.length!==4||n?.has(a))continue;const f=si(l,Pe.greenhouse,a.height,!0);if(!f)continue;const[o,c]=l[f.i],[u,h]=l[(f.i+1)%4],[d,m]=l[(f.i+3)%4],[p,g]=l[(f.i+2)%4],x=(Math.hypot(u-o,h-c)+Math.hypot(p-d,g-m))/2,b=(d-o+p-u)/2,y=(m-c+g-h)/2,w=Math.hypot(b,y);if(x<4||x>10||w<16||w<2.8*x||i?.some(S=>l.some(v=>qe(S,v,!0)===0))||Va(a,a.height,t)!==Pe.barn)continue;const[M,z]=l.reduce(([S,v],[k,C])=>[S+k/4,v+C/4],[0,0]);r.push({block:a,cx:M,cy:z,w:x,l:w,dx:b/w,dy:y/w})}for(const a of r){let l,f;for(const o of r){if(o===a||Math.abs(a.dx*o.dy-a.dy*o.dx)>.09||Math.abs(o.w-a.w)>.2*a.w||Math.abs(o.l-a.l)>.15*a.l)continue;const c=o.cx-a.cx,u=o.cy-a.cy,h=c*a.dy-u*a.dx,d=Math.abs(h)-(o.w+a.w)/2;d<-.1||d>4||Math.abs(c*a.dx+u*a.dy)>.15*a.l||(h<0?l=o:f=o)}if(l&&f)for(const o of[l,a,f])s.add(o.block)}return s}function Bf(e,t){let i=1/0,n;for(let r=0;r<e.length;r++){const s=e.at(r-1),a=e[r],l=a[0]-s[0],f=a[1]-s[1],o=Math.hypot(l,f);if(o<3)continue;const c=-f/o,u=l/o,h=(s[0]+a[0])/2,d=(s[1]+a[1])/2,m=p=>{p<i&&(i=p,n={a:s,b:a,i:r,x:h,z:d,nx:c,nz:u,width:o})};m(200-Math.min(o,100));for(const[p,g,x,b,y]of t){if(Math.abs(h-p)>80+Math.abs(x)||Math.abs(d-g)>80+Math.abs(b))continue;const w=Math.min(1,Math.max(0,((h-p)*x+(d-g)*b)*y)),M=p+w*x-h,z=g+w*b-d,S=Math.hypot(M,z),v=(c*M+u*z)/S;S<70&&v>.45&&m(S+14*(1-v)-Math.min(20,o)*.28)}}return n}function Df(e,t){const i=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const r=n.points.map(t);for(let s=1;s<r.length;s++){const[a,l]=r[s-1],f=r[s][0]-a,o=r[s][1]-l,c=f*f+o*o;if(c>.01&&i.push([a,l,f,o,1/c]),i.length>=1200)return i}}return i}const ct=[255,255,255],Jn=[32,34,39],ia=[102,46,145],If=[155,203,58],sn=[11,66,130],Lt=[255,194,23],Ff=[0,109,86],No=[203,39,47],Rf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,ct,ia,1.05,[[0,.16,ia],[.84,.16,If]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],ct,1.02,[[0,.1,sn],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,ct,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Ff],[.67,.26,No]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Jn,Lt,1,[[.89,.11,Lt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Lt,sn,1.08,[[0,.15,sn],[.85,.15,sn]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,No,ct,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Lt,ct,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,sn,ct,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Jn,Lt,1,[[.86,.14,Lt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],ct,1,[[.88,.12,No]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Jn,Lt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Jn,ct,1.08,[[.93,.07,Lt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],ct,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],ct,1.12,[[0,.12,Lt]],"left"],["bank",/^신한은행/,[18,75,173],ct,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],ct,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],ct,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,ct,sn,1,[[0,.085,sn]],"center"]],ra=e=>"rgb("+e.join(",")+")";function Ef(e,t){for(const[i,n,r,s,a,l,f]of Rf){if(t!==i&&!(t==="store"&&i==="convenience"))continue;const o=n.exec(e);if(!o)continue;const c=e.slice(o[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:o[0],branch:c,board:r,letter:s,height:a,stripes:l,layout:f}}}function _f(e,t,i,n){const{title:r,branch:s,board:a,letter:l,stripes:f,layout:o}=t,c=(p,g,x,b,y)=>{e.fillStyle=ra(p),e.fillRect(g,x,b,y)};c(a,0,0,i,n);for(const[p,g,x]of f)c(x,0,n*p,i,n*g);const u=o==="left",h=o==="plate",d=s?.54:h?.79:.84,m=u?i*.08:s?i*.36:i*.5;h&&c(ct,.08*i,0,.84*i,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=ra(l),e.fillText(r,m,n*.51,i*d),s&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(s,i*.89,n*.54,i*.245))}function la(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Lf({a:e,b:t,nx:i,nz:n,height:r,levels:s,base:a=0,owner:l,shops:f,project:o},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=r/s;if(!Number.isInteger(s)||s<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const m of f){const{name:p,kind:g,floor:x=1}=m;if(!Number.isInteger(x)||x<1||x>s||typeof p!="string"||!p.trim())continue;d.has(x)||d.set(x,new Map);let b=1/0;if(o&&m.point?.every(Number.isFinite)){const[y,w]=o(m.point);b=(y-e[0])*n-(w-e[1])*i}d.get(x).set(p,{name:p,kind:g,along:b})}for(const[m,p]of d){const g=m>1,x=.86*u/p.size;let b=0;const y=[...p.values()];o&&y.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of y){const z=g?null:Ef(w,M),S=g?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),v=a+(g?(m-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(b+++.5)/p.size;c.push({profile:z,owner:l,name:w,kind:M,glass:g,nx:i,nz:n,y:v,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+i*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function Vf(e,{profile:t,name:i,kind:n,glass:r,w:s,h:a},l,f,o,c){if(e.save(),e.translate(l,f),e.scale(o/s,c/a),t){_f(e,t,s,a),e.restore();return}const u=!r&&/pharmacy|약국/.test(n)&&s>2*a?a:0;r||(e.fillStyle=la(n),e.fillRect(0,0,s,a),e.fillStyle="#ffffff25",e.fillRect(0,0,s,.06*a),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,a),e.font="bold "+.75*a+"px sans-serif",e.fillStyle=la(n),e.fillText("약",u/2,a/2)));const h=(s-u)*.89,d=(s+u)/2;e.font="bold "+.68*a+"px sans-serif",e.fillStyle="#ffffff",r&&(e.lineWidth=a*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(i,d,a/2,h)),e.fillText(i,d,a/2,h),e.restore()}const Qn=()=>{};function Nf(e,t){if(!globalThis.document||!t?.length)return Qn;const i=[];for(const y of t)y.shops?.length&&Lf(y,i);if(!i.length)return Qn;const n=document.createElement("canvas"),r=Math.ceil(Math.sqrt(i.length/6)),s=Math.ceil(i.length/r),a=Math.min(768,Math.floor(2048/r)),l=Math.min(128,Math.floor(2048/s));if(l<10)return Qn;n.width=r*a,n.height=s*l;const f=n.getContext("2d");if(!f)return Qn;f.textAlign="center",f.textBaseline="middle";const o=[],c=[],u=[];i.forEach((y,w)=>{const{x:M,y:z,z:S,nx:v,nz:k,w:C,h:j}=y,U=w%r*a+3,A=Math.floor(w/r)*l+3;Vf(f,y,U,A,a-6,l-6);for(const[B,T]of[[0,0],[1,0],[1,1],[0,1]]){const G=(B-.5)*C;o.push(M+k*G,z+(T-.5)*j,S-v*G),c.push((U+(e.scale.x<0?1-B:B)*(a-6))/n.width,1-(A+(1-T)*(l-6))/n.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const h=new At;h.setAttribute("position",new Je(o,3)),h.setAttribute("uv",new Je(c,2)),h.setIndex(u);const d=new xo(n);d.colorSpace=bo,d.anisotropy=4;const m=new hs({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new gt(h,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function x(){if(g)return;let y=0;const w=h.index;for(let M=0;M<i.length;M++)i[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),y),y+=6);w.needsUpdate=!0,h.setDrawRange(0,y),p.visible=y>0}x();function b(){g||(g=!0,e.remove(p),h.dispose(),m.dispose(),d.dispose())}return b.sync=x,b}function Tf(e,t,i,n,r,s,a){const l=r-i,f=a-n;let[o,c]=e.at(-1);for(const[u,h]of e){const d=u-o,m=h-c,p=l*m-f*d;if(Math.abs(p)>1e-8){const g=((o-i)*m-(c-n)*d)/p;if(g>0&&g<1&&1.2+g*(s-1.2)<t+.25){const x=((o-i)*f-(c-n)*l)/p;if(x>=0&&x<=1)return!0}}o=u,c=h}return!1}function ca({mesh:e,parts:t},i,n,r,s,a){let l=!1,f=0;for(const h of t){const d=a||!i.some(([m,p])=>h.rings.some(g=>Tf(g,h.H,m,p,n,r,s)));d&&f++,h.mesh.visible!==d&&(h.mesh.visible=d,l=!0)}if(!l)return!1;if(e.visible=f>0,!f)return!0;const o=e.geometry;if(f===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new zn(d,1).setUsage(ji))}const c=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)c.array[u++]=d;return c.needsUpdate=!0,o.setDrawRange(0,u),!0}const fa=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Wf(e){const t=new Map,i=[];function n(r,s,a){const l=r,f=s==="ipark2021";if(t.has(l))return t.get(l);const o=document.createElement("canvas"),c=s==="raemian2021"?384:128;o.width=f?c:512,o.height=f?512:c;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),f&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(r).width));u.font="bold "+h+"px sans-serif",u.fillText(r,0,0);const d=new xo(o);d.colorSpace=bo,d.anisotropy=4;const m=new hs({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(l,m),fa.has(s)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(l))return;const g=s==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*g,b=p.naturalHeight*g;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-x/2,-b/2,x,b),f){const y=a?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>y,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+y)},m.needsUpdate=!0}m.userData.mark=s,d.needsUpdate=!0,e?.()},p.src=fa.get(s),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(r,s,a,l,f,o,c,u,h){if(!globalThis.document||!a)return;const d=Math.hypot(o,c);if(mo(d)<6)return;const m=h?.mark,p=n(a,m,h?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),y=Math.min(d*(2-2*x-.09),g===4?2.3:m?7.6:9.6,(u-b-.55)*2/g);if(y<=0)return;const w=new gt(new wn(y,y*g),p);w.name="단지 외벽 · "+a,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(l+o*x-c*.07/d,b+(s.base||0),f+c*x+o*.07/d),w.rotation.y=-Math.atan2(c,o),w.scale.x=-1,i.push({owner:s,mesh:w}),r.add(w)},show(r){for(const{mesh:s,owner:a}of i)s.visible=a.mesh.visible;for(const s of t.values())s.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const Of=900,eo=.72,ua=12;function Gf(e){const t=e.length,i=e.map(([l,f],o)=>{const[c,u]=e[(o+1)%t],h=Math.hypot(c-l,u-f);return{x:l,z:f,l:h,dx:(c-l)/h,dz:(u-f)/h}});let n=1/0,r=1;const s=[];for(let l=0;l<t;l++){const f=i.at(l-1),o=i[l],c=1+f.dx*o.dx+f.dz*o.dz;if(c<.22)return null;const u=(f.dz+o.dz)/c,h=-(f.dx+o.dx)/c;r=Math.max(r,Math.hypot(u,h)),s.push([u,h]);for(const d of i){if(d===f||d===o)continue;const m=o.x-d.x,p=o.z-d.z,g=Math.max(0,Math.min(d.l,m*d.dx+p*d.dz));n=Math.min(n,Math.hypot(m-g*d.dx,p-g*d.dz))}}const a=Math.min(.26,.41*n/r);return a>=.075?{edges:i,inner:s.map(([l,f],o)=>[i[o].x+a*l,i[o].z+a*f])}:null}function Hf(e){const t=e.reduce((a,l)=>a+l.x,0)/e.length,i=e.reduce((a,l)=>a+l.z,0)/e.length;let n=null,r=-1/0;function s(a,l){let f=!1,o=1/0;for(const u of e){const h=a-u.x,d=l-u.z,m=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-m*u.dx,d-m*u.dz)),u.z>l!=u.z+u.dz*u.l>l&&h<d*u.dx/u.dz&&(f=!f)}const c=Math.min(o,6)-.06*Math.hypot(a-t,l-i);f&&o>4.16&&c>r+1e-6&&(r=c,n=[a,l])}s(t,i);for(const a of e)a.l>7&&s(a.x+a.dx*a.l/2+a.dz*4.6,a.z+a.dz*a.l/2-a.dx*4.6);return n}function qf({ring:e,H:t,U:i,V:n,shell:r,roof:s,quad:a,budget:l}){const f=e.length,o=2*f;if(f>36||o>l)return null;const c=Gf(e);if(!c)return null;const{inner:u,edges:h}=c,d=s.clone().multiplyScalar(.52),m=r.clone().multiplyScalar(1.09),p=([v,k])=>{const C=v-e[0][0],j=k-e[0][1];return[v,t+eo,k,(C*i+j*n)/4,(-C*n+j*i)/4,-1]},g=([v,k],C)=>[v,t+C,k];for(let v=0,k=f-1;v<f;k=v++)a(p(e[k]),p(e[v]),p(u[v]),p(u[k]),m),a(g(u[v],0),g(u[k],0),g(u[k],eo),g(u[v],eo),d);const x={rise:eo,quads:o};if(t<24||l-o<ua)return x;const b=Hf(h);if(!b)return x;const y=(v,k,C,j=!1)=>[b[0]+v*i-k*n,t+C,b[1]+v*n+k*i,v/3,k/3,j?-1:0],w=(v,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,U])=>y(j*(2.45+k),U*(1.65+k),v,C)),M=w(.035,0),z=w(1.93,0),S=w(2.12,.09);a(...w(.035,.29),d);for(let v=0,k=3;v<4;k=v++)a(M[k],M[v],z[v],z[k],r),a(z[k],z[v],S[v],S[k],d);a(...w(2.12,.09,!0),m);for(const v of[-1.68,1.68])a(y(-1.5,v,.93),y(-.1,v,.93),y(-.1,v,1.52),y(-1.5,v,1.52),d);return x.quads+=ua,x}const ai=new Set(["trunk","primary","secondary","tertiary"]),Xf=new Set(["minor","residential","unclassified","service"]),Yf=new Set(["minor","residential","unclassified"]),$f=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),Kf=new Set(["school","university","college","kindergarten","civic","government","public"]),Zf=new Set(["school","kindergarten","hospital","civic"]),Jf=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,ko=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Tt=e=>!!e&&e!=="no"&&e!=="0",So=e=>Tt(e.bridge)||Tt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Qf(e){const t=ai.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Tt(e.motorroad);return(t||Xf.has(e.roadClass))&&!Tt(e.ramp)&&!Tt(e.motorroad)&&!So(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ha(e){return!e?.roadClass||Tt(e.ramp)||Tt(e.motorroad)||So(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!ai.has(e.roadClass)&&!Yf.has(e.roadClass)?!1:Xa(e).centerline}function eu(e){return $f.has(e?.roadClass)&&!Tt(e.ramp)&&!Tt(e.motorroad)&&!So(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function tu(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||So(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(ko))return;const n=i.map(t),[r,s]=n[0],[a,l]=n.at(-1),f=Math.hypot(a-r,l-s);if(!Number.isFinite(f)||f<2||f>74)return;const o=(a-r)/f,c=(l-s)/f;let u=0;for(const[h,d]of n){const m=(h-r)*o+(d-s)*c;if(m<u-.06||Math.abs((h-r)*c-(d-s)*o)>.62)return;u=m}return{x:r,z:s,dx:o,dz:c,length:f,kind:e.kind,half:e.kind===3?2.5:1.7}}function fs(e,t,i=Qf){const n=[];for(const r of e.roads){if(!r||!i(r)||!Array.isArray(r.points)||r.points.length<2)continue;if(n.length+r.points.length>6144)return[];if(!r.points.every(ko))continue;const s=r.points.map(t),a=r.width/2,l=Ga(s,a+.45),f=[];let o=0;for(let c=1;c<s.length;c++){const[u,h]=s[c-1],[d,m]=s[c],p=Math.hypot(d-u,m-h);if(!Number.isFinite(p)||p<.01)continue;const g=(d-u)/p,x=(m-h)/p,b={x:u,z:h,dx:g,dz:x,len:p,start:o,r:a,line:r,edges:f,p:l[c-1],q:l[c]};f.push(b),n.push(b),o+=p}}return n}function nu(e,t){const i=[];for(const n of t){const r=n.dz*e.dx-n.dx*e.dz;if(Math.abs(r)<.86)continue;const s=e.x-n.x,a=e.z-n.z,l=(a*e.dx-s*e.dz)/r;if(l<-.001||l>n.len+.001)continue;const f=(a*n.dx-s*n.dz)/r,o=f*Math.abs(r),c=(e.length-f)*Math.abs(r);if(Math.min(o,c)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(l,n.len));if(i.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(i.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(r>0?o:c)-.12),m=Math.min(h,(r>0?c:o)-.12);m-d<2||i.push({e:n,at:u,s:f,lo:d,hi:m,skew:(n.dx*e.dx+n.dz*e.dz)/r})}return i.sort((n,r)=>n.s-r.s),i.some((n,r)=>r&&n.s-i[r-1].s<n.e.r+i[r-1].e.r-.1)?[]:i}function ii(e,{e:t,at:i,lo:n,hi:r,skew:s},a,l,f){const o=Math.min(e.half,t.r*.88),c=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((r-n)/.92)),h=(r-n)/u,d=e.kind===1?0:.245*h,m=[];let p=1/0,g=-1/0;for(let x=0;x<u;x++){const b=n+x*h+d,y=n+(x+1)*h-d,w=i+(b+y)*s*.5,M=e.kind===1?(y-b)*s*.5:0;for(const[z,S]of c){const v=w+z,k=w+S,C=v-Math.abs(M),j=k+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=j)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=f)return;const A=(B,T)=>{const G=Math.min(1,Math.max(0,(B-U.start)/U.len)),N=(U.p?.[0]??U.dz)*(1-G)+(U.q?.[0]??U.dz)*G,V=(U.p?.[1]??-U.dx)*(1-G)+(U.q?.[1]??-U.dx)*G;return[U.x+U.dx*U.len*G+T*N,.132,U.z+U.dz*U.len*G+T*V]},D=[A(v+M,y),A(v-M,b),A(k-M,b),A(k+M,y)];if(![0,2].some(B=>D.every(T=>T[B]>(B===0?a:l)/2+.35)||D.every(T=>T[B]<-(B===0?a:l)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:p,end:g}:null}function To(e,t,i){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(i-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-i)**2}function da(e,t){if(!Array.isArray(e)||e.length<3||!e.every(ko))return null;let i=0,n=0;for(const r of e){const[s,a]=t(r);i+=s,n+=a}return[i/e.length,n/e.length]}function ou(e,t,i,n,r,s,a,l,f){const o=fs(e,t,ha);if(!o.length||a.length>=l)return;const c=fs(e,t,eu),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,y,w){if(a.length>=l||y<2.4||y>b.total-2.4)return!1;const M=r.get(b.line)||[];if(M.some(([X,K])=>y>X-w&&y<K+w))return!1;const z=b.edges.find(X=>y>=X.start&&y<=X.start+X.len);if(!z||z.r<2.75)return!1;const S=y-z.start,v=z.x+z.dx*S,k=z.z+z.dz*S;if(f.some(X=>{const K=Math.hypot(X[0]-v,X[1]-k),ue=X.length>=4?Math.abs(X[2]*z.dx+X[3]*z.dz)>.7:!0;return K<(ue?10.5:4.8)}))return!1;const C=-z.dz,j=z.dx,U=z.r+1.2,A=v-C*U,D=k-j*U,B=v+C*U,T=k+j*U;if(wo([A,D],[B,T],i/2+.45,n/2+.45))return!1;for(const X of c){if(X.line===b.line)continue;const K=(X.r+1.05)**2;if(To(X,v,k)<K||To(X,v-C*(z.r*.7),k-j*(z.r*.7))<K||To(X,v+C*(z.r*.7),k+j*(z.r*.7))<K)return!1}const G={x:A,z:D,dx:C,dz:j,length:U*2,kind:2,half:1.65},N=z.r-.42;if(N*2<2)return!1;const V={e:z,at:y,s:U,lo:-N,hi:N,skew:0},E=ii(G,V,i,n,l-a.length);return!E||M.some(([X,K])=>X<E.end+.1&&K>E.start-.1)?!1:(M.push([E.start-.1,E.end+.1]),r.set(b.line,M),f.push([v,k,z.dx,z.dz]),s&&Da(s,G,V),a.push(...E.pieces),!0)}function m(b,y,w){let M=1/0,z=0;for(const S of b.edges){const v=Math.max(0,Math.min(S.len,(y-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*v-y)**2+(S.z+S.dz*v-w)**2;k<M&&(M=k,z=S.start+v)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!Kf.has(b?.building))continue;const y=da(b.points,t);y&&p.push(y)}for(const b of e.places||[])ko(b?.point)&&(b.category?Zf.has(b.category):Jf.test(String(b.name||"").trim()))&&p.push(t(b.point));p.sort((b,y)=>b[0]*b[0]+b[1]*b[1]-y[0]*y[0]-y[1]*y[1]);for(const[b,y]of p){if(a.length>=l)break;let w=null,M=null;for(const z of h){const S=m(z,b,y);S.dist<=48&&(!M||S.dist<M.dist)&&(w=z,M=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(d(w,M.station+z,26))break}}const g=[];for(const b of h)for(const y of b.edges)for(const w of c){if(w.line===b.line||!ha(w.line))continue;const M=y.dx*w.dz-y.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const S=w.x-y.x,v=w.z-y.z,k=(S*w.dz-v*w.dx)/M,C=(S*y.dz-v*y.dx)/M;if(k<-w.r*.85||k>y.len+w.r*.85||C<-y.r*.85||C>w.len+y.r*.85)continue;const j=y.start+Math.max(0,Math.min(y.len,k)),U=y.x+y.dx*Math.max(0,Math.min(y.len,k)),A=y.z+y.dz*Math.max(0,Math.min(y.len,k));if(g.some(E=>E.chain===b&&Math.abs(E.at-j)<22))continue;const D=Math.abs(y.dx*w.dx+y.dz*w.dz),B=(w.r+y.r*D)/z+3.4,T=w.start+C,G=w.edges.at(-1).start+w.edges.at(-1).len-T,N=T>y.r+8&&G>y.r+8&&w.edges.every(E=>E.start+E.len<=T-y.r-8||E.start>=T+y.r+8||w.dx*E.dx+w.dz*E.dz>.995),V=y.r>=4.25&&w.r>=3.75&&j>B+8&&b.total-j>B+8&&N;g.push({chain:b,at:j,ix:U,iz:A,setback:B,fourWay:V,d2:U*U+A*A})}g.sort((b,y)=>b.d2-y.d2);for(const b of g){if(a.length>=l)break;const y=[b.at-b.setback,b.at+b.setback].map(M=>{const z=b.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):b.ix,v=z?z.z+z.dz*(M-z.start):b.iz;return{st:M,d2:S*S+v*v}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of y)if(d(b.chain,M,24)&&(w++,!b.fourWay||w>=2))break}const x=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const y=da(b.points,t);y&&h.some(w=>m(w,y[0],y[1]).dist<=45)&&x.push(y)}if(x.length>=5){const b=new Uint8Array(x.length),y=[];for(let w=0;w<x.length;w++){if(b[w])continue;const M=[x[w]];b[w]=1;for(let z=w+1;z<x.length;z++)!b[z]&&Math.hypot(x[z][0]-x[w][0],x[z][1]-x[w][1])<=38&&(b[z]=1,M.push(x[z]));if(M.length>=5){const z=M.reduce((v,k)=>v+k[0],0)/M.length,S=M.reduce((v,k)=>v+k[1],0)/M.length;y.push([z,S])}}y.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of y){if(a.length>=l)break;let z=null,S=null;for(const v of h){const k=m(v,w,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=v,S=k)}if(z){for(const v of[0,-6,6,-12,12])if(d(z,S.station+v,38))break}}}}function su(e,t,i,n,r=new Map,s){if(!e?.roads?.length)return[];const a=globalThis.window?.__neoMemTier?176:416,l=[],f=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=fs(e,t);if(c.length){let u=18e4;const h=new Map;for(const m of e.crossings){const p=tu(m,t);if(!p)continue;const g=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(wo([p.x,p.z],[g,x],i/2+.35,n/2+.35))continue;const b=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+x)/2,h.set(b,p))}const d=[...h.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of d.slice(0,192)){if((u-=c.length)<0||l.length>=a)break;for(const p of nu(m,c)){const g=p.e.line,x=f.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const b=ii(m,p,i,n,a-l.length);if(!b||x.some(([w,M])=>w<b.end+.1&&M>b.start-.1))continue;x.push([b.start-.1,b.end+.1]),f.set(g,x);const y=p.at-p.e.start;o.push([p.e.x+p.e.dx*y,p.e.z+p.e.dz*y,p.e.dx,p.e.dz]),s&&Da(s,m,p),l.push(...b.pieces)}}}}ou(e,t,i,n,f,s,l,a,o);for(const[c,u]of f)r.set(c,[...r.get(c)||[],...u].sort((h,d)=>h[0]-d[0]));return l}const au=new Ie(5398890),iu=new Ie(12502728),Wo=new Ie(3752776),to=.12,gn=.24,no=.31;function ru(e,t,i,n,r,s=au){const a=[];for(const[h,d]of e){const m=a.at(-1);if(!m){a.push({x:h,z:d,along:0});continue}const p=h-m.x,g=d-m.z,x=Math.hypot(p,g);x<.01||(m.n=[g/x,-p/x],a.push({x:h,z:d,along:m.along+x}))}if(a.length<2)return;const l=a.at(-1).along,f=Math.min(1.5,l/3),o=[],c=[],u=t+.45;for(let h=0;h<a.length;h++){const d=a[h],m=a[h-1]?.n||d.n,p=d.n||m,g=m[0]*p[0]+m[1]*p[1];d.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),d.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),o.push([d.x-d.nx*t,d.z-d.nz*t]),c.push([d.x+d.nx*t,d.z+d.nz*t])}r.push({pts:o.concat(c.reverse()),H:gn});for(let h=1;h<a.length;h++){const d=a[h-1],m=a[h],p=m.along-d.along,g=(b,y,w,M=0,z=0)=>{const S=(b-d.along)/p,v=Math.max(0,Math.min(1,b/f,(l-b)/f));return[d.x+(m.x-d.x)*S+y*(d.nx+(m.nx-d.nx)*S),w===0?0:to+(w-to)*v,d.z+(m.z-d.z)*S+y*(d.nz+(m.nz-d.nz)*S),y,b,M,z]},x=b=>n(g(b,-u,to),g(b,u,to),g(b,u,0),g(b,-u,0),Wo);h===1&&x(0),h===a.length-1&&x(l);for(const[b,y,w]of Oa(i,d.along,p)){let M=d.along+b*p;const z=d.along+y*p;for(const S of[f,l-f,z])if(!(S<=M||S>z)){n(g(M,t,gn,t,w),g(M,-t,gn,t,w),g(S,-t,gn,t,w),g(S,t,gn,t,w),s);for(const v of[-1,1]){const k=(C,j,U,A,D)=>n(g(M,C*v,j),g(S,C*v,j),g(S,U*v,A),g(M,U*v,A),D);k(t,gn,t+.12,no,Wo),k(t+.12,no,u,no,iu),k(u,no,u,0,Wo)}M=S}}}}const lu=`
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
`;function cu(){const e=new rn({side:fn}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=n=>{t.value=+(n==="rain"),i.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:i}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+lu)},e}function fu(e,t,i){if(!e.length)return null;const n=[],r=[];let s=0,a=0;function l(h,d,m){for(const p of[h,d,m])n.push(p[0],p[1],p[2]),r.push(p[3],p[4],p[5],p[6])}function f(h,d,m,p){l(h,d,m),l(m,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:m,kind:p,height:g,agri:x,stone:b,residential:y,dropA:w,dropB:M,side:z,normalA:S,normalB:v,bands:k,backLimit:C}of e){let he=function(H,ae,_,fe,q,de){const Ue=Ce=>[[-_,fe],[-_,q],[_,q],[_,fe]].map(([Be,Ee])=>{const Ae=ce(Ce,Be,Ee);return Ae[6]=de,Ae}),ke=Ue(H),Se=Ue(ae);for(let Ce=0;Ce<4;Ce++){const Be=(Ce+1)%4;f(ke[Ce],ke[Be],Se[Be],Se[Ce])}f(...ke),f(...Se.reverse())},se=function(H){V?V!==2&&f(...H):(f(H[0],H[1],H[3],H[6]),l(H[1],H[2],H[3]),f(H[3],H[4],H[5],H[6]))};const[j,U]=t(h),[A,D]=t(d),B=Math.hypot(A-j,D-U),T=(A-j)/B,G=(D-U)/B,N=m*.5,V=p==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],E=V===2?x?-(g??1.5):g??1.31:N,X=H=>{if(!H)return[-G,T];const ae=t(H);return[ae[0]-o[0],ae[1]-o[1]]},K=X(S),ue=X(v),ce=(H,ae,_)=>{const fe=H/B,q=K[0]*(1-fe)+ue[0]*fe,de=K[1]*(1-fe)+ue[1]*fe;return[j+T*H+q*ae,_,U+G*H+de*ae,H,V?_:ae*z,E,V]};if(V?a+=B:s+=B,p==="guardrail"){const H=Math.max(1,Math.ceil(B/5));for(let ae=0;ae<H;ae++)he(B*ae/H,B*(ae+1)/H,.065,.45,.77,7);for(let ae=.2;ae<B;ae+=2.5)he(Math.max(0,ae-.065),Math.min(B,ae+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const H=g??2,ae=i?Math.min(1.65,Math.max(1.05,H*.45)):H,_=i?-1.25:-.45,fe=Math.max(1,Math.ceil(B/4));for(let q=0;q<fe;q++){const de=B*q/fe,Ue=B*(q+1)/fe;if(b){he(de,Ue,.24,_,ae,10);continue}he(de,Ue,.15,_,ae,8),he(de,Ue,.175,ae,ae+.08,9)}continue}if(p==="block"){const H=g??1.18;if(he(0,B,.105,0,H,4),he(0,B,.125,H,H+.06,6),H>=1.3&&B>=2.4){const ae=Math.max(1,Math.round(B/3.2));for(let _=0;_<=ae;_++){const fe=.18+(B-.36)*_/ae;he(fe-.16,fe+.16,.16,0,H+.12,5),he(fe-.19,fe+.19,.19,H+.12,H+.18,6)}}continue}if(y){const H=p==="hedge",ae=g!=null?g-.085:H?1.1:p==="wall"?1.44:1.03;if(he(0,B,H?.23:.135,0,ae,4),he(0,B,H?.27:.175,ae,ae+.085,6),g==null&&B>=.5){const _=Math.max(1,Math.round((B-.5)/4.2));for(let fe=0;fe<=_;fe++){const q=.25+(B-.5)*fe/_;if(fe&&B<1.05)break;he(q-.206,q+.206,.206,0,ae+.24,5),he(q-.245,q+.245,.245,ae+.24,ae+.34,6)}}if(!H)continue}const we=k?.length?qr(k,B):null,xe=H=>{const ae=p==="hedge",_=p==="fence",fe=Math.min(1,w?H:1,M?B-H:1);if(!V){const Se=we?.depth(H)??0,Ce=C??N,Be=Math.min(fe,1-Se),Ee=.126+.144*Be,Ae=[ce(H,(-N-.15)*z,.06),ce(H,(-N-.15)*z,Ee-.022),ce(H,(-N-.127)*z,Ee),ce(H,(-N-.025)*z,Ee),ce(H,-N*z,.126+.124*Be),ce(H,Ce*z,.126+.124*fe),ce(H,Ce*z,.06)];if(Se)for(const Ve of Ae)Ve[6]=-Se;return Ae}const q=ae?(y?1.49:.94)+.055*Math.sin((j+U+H)*1.7):g??1.31,de=ae?(y?.22:N)*(.81+.07*Math.sin(j+3*H+U)):N;if(_)return[ce(H,0,0),ce(H,0,q)];const Ue=y?1.185:0,ke=y?.2:N;return[ce(H,-ke,Ue),ce(H,-de,q),ce(H,de,q),ce(H,ke,Ue)]},re=[0];if(p==="hedge")for(let H=1.6;H<B-.25;H+=1.6)re.push(H);if(!V){const H=Math.min(1,B/2);w&&re.push(H),M&&B-H>re.at(-1)&&re.push(B-H)}if(we){re.push(...we.rows),re.sort((H,ae)=>H-ae);for(let H=re.length-1;H>0;H--)re[H]-re[H-1]<.001&&re.splice(H,1)}re.push(B);let je=xe(0);S||se(je);for(const H of re.slice(1)){const ae=xe(H);for(let _=1;_<ae.length;_++)f(je[_-1],je[_],ae[_],ae[_-1]);je=ae}v||se(je)}const c=new At;c.setAttribute("position",new Je(n,3)),c.setAttribute("edge",new Je(r,4)),i?go(c,i):c.computeVertexNormals();const u=new gt(c,cu());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:s,boundaryMetres:a}),u.receiveShadow=!0,u}function uu(e,t,i,n,r,s){const a=e.flat(),l=new Map,f=u=>[...a[u],0];function o(u,h){const d=Math.min(u,h)*a.length+Math.max(u,h);if(l.has(d))return l.get(d);const m=a[u].map((x,b)=>(x+a[h][b])/2);let p=1/0;for(const x of e)p=Math.min(p,Xo(x,m,!0).min);const g=[...m,Math.sqrt(p)];return l.set(d,g),g}function c(u,h,d){for(const[m,p,g]of[u,h,d])n.push(m,i,p),r.push(.07,.117,.102),s.push(g)}for(const[u,h,d]of t){if(a.length>192){c([...a[u],.4],[...a[d],.4],[...a[h],.4]);continue}const m=o(u,d),p=o(d,h),g=o(h,u);c(f(u),m,g),c(m,f(d),p),c(g,p,f(h)),c(m,p,g)}}function hu(e,t){e.geometry.setAttribute("bankDistance",new Je(t,1)),e.material.onBeforeCompile=i=>{i.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const qt=.06,pa={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},du={beach:qt+.001,estate:qt-.02,field:qt-.002,grass:qt,park:qt+.002,wood:qt+.004,water:qt+.006};function vo([e,t],i){let n=!1;for(let r=0,s=i.length-1;r<i.length;s=r++){const[a,l]=i[s],[f,o]=i[r];l>t!=o>t&&e<a+(f-a)*(t-l)/(o-l)&&(n=!n)}return n}function bn([e,t],i,n,r=!0){for(let s=r?0:1,a=r?i.length-1:0;s<i.length;a=s++){const[l,f]=i[a],o=i[s][0]-l,c=i[s][1]-f,u=Math.max(0,Math.min(1,((e-l)*o+(t-f)*c)/(o*o+c*c||1)));if((e-l-o*u)**2+(t-f-c*u)**2<n*n)return!0}return!1}function oo(e,{points:t,holes:i},n){return bn(e,t,n)||vo(e,t)&&!i?.some(r=>r?.length>=3&&vo(e,r)&&!bn(e,r,n))}function so(e,t,i,n,r,s){if(!i.length)return;const a=new At;a.setAttribute("position",new Je(i,3)),a.setAttribute("color",new Je(n,3)),a.computeVertexNormals();const l=new ds({vertexColors:!0,roughness:r,side:fn}),f=new gt(a,l);f.name=t,f.userData.siteBackdrop=f.userData.__noGtao=!0,f.receiveShadow=!0,e.add(f)}function pu(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(r=>Ct(r,s=>s,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const n=r=>Math.round(r*1e6)/1e6;try{return On.union(...i.map(r=>r.map(s=>s.map(([a,l])=>[n(a),n(l)])))).map(([r,...s])=>({kind:"park",points:r,holes:s}))}catch{return t}}function ri([e]){const t=e.map(n=>n[0]),i=e.map(n=>n[1]);return[Math.min(...t),Math.min(...i),Math.max(...t),Math.max(...i)]}function mu(e,t){const[i,n,r,s]=ri(e.rings),a=t.filter(({box:[l,f,o,c]})=>l<r&&f<s&&o>i&&c>n);if(!a.length)return[e];try{return On.difference(e.rings,...a.map(l=>l.rings)).map(([l,...f])=>Ct({points:l,holes:f},o=>o,8192)).filter(Boolean)}catch{return[e]}}function gu(e,t,i,n){const{rings:r}=e;if(!Mn(r[0],i,n,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const s=i/2+.4,a=n/2+.4;try{return On.difference(r,[[[-s,-a],[s,-a],[s,a],[-s,a]]]).map(([f,...o])=>Ct({points:f,holes:o},c=>c,2048)).filter(Boolean)}catch{return[]}}const Yt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*vu(e,t,i=!1){const n=e.points.map(c=>c[0]),r=e.points.map(c=>c[1]),s=i&&e.kind==="wood"?6.5:9,a=s*.22,l=Math.max(...n),f=Math.max(...r),o=[];for(let c=Math.floor(Math.min(...n)/s)*s;c<=l;c+=s)for(let u=Math.floor(Math.min(...r)/s)*s;u<=f;u+=s){const h=Math.round(c*487+u),d=[c+Yt(h)*2*a-a,u+Yt(h+1)*2*a-a];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((c,u)=>Yt(c.seed+31)-Yt(u.seed+31));else if(e.kind==="estate"){for(const c of o)c.rank=Math.sqrt(c.d)+Yt(c.seed+15)*83;yield*o.sort((c,u)=>c.rank-u.rank)}else yield*o.sort((c,u)=>c.d-u.d)}function xu({data:e,edges:t=[],bearing:i=0,offset:n=[0,0],w:r,d:s,shore:a,level:l,continuous:f=!1}){const o=new Cn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(_=>_?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return o;const u=_=>ln(_,i,n),h=[],d=[],m=[],p=[],g=[],x=[],b=[],y=[],w=[],M=[],z=[],S=[],v=[],k=[],C=i*Math.PI/180,j=Math.cos(C),U=Math.sin(C),A=[],D=(e.full?.land||e.land||[]).filter(_=>_.kind==="water"&&_.points?.length),B=pu(e.land||[]).sort((_,fe)=>qe(_,n,!0)-qe(fe,n,!0)),T=(e.estates||[]).filter(_=>_.points.length<=512).sort((_,fe)=>qe(_,n,!0)-qe(fe,n,!0)).slice(0,20).map(_=>({..._,kind:"estate"})),G=(e.land||[]).filter(_=>_.kind==="field"&&_.points?.length).map(_=>Ct(_,u,2048)).filter(Boolean).map(({rings:_})=>({rings:_,box:ri(_)}));for(const _ of[...B,...(e.land||[]).filter(fe=>fe.kind!=="park"),...T]){if(a&&_.kind==="beach"||!Object.hasOwn(pa,_.kind)||!_.points?.length)continue;const fe=Ct(_,u,2048);if(!fe)continue;const q=_.kind==="water"&&_.ocean===!0;let de=gu(fe,q?"ocean":_.kind,r,s);if(q&&b.push(_),f&&_.kind==="wood"&&e.coverGrid?.some(Be=>_.points.every(([Ee,Ae])=>Ee>=Be.west-.01&&Ee<=Be.east+.01&&Ae>=Be.south-.01&&Ae<=Be.north+.01))){de.length&&A.push(_);continue}if(_.kind==="wood"&&G.length&&(de=de.flatMap(Be=>mu(Be,G))),!de.length)continue;const Ue=_.kind==="water",ke=new Ie(_.jimok==="답"?9672540:_.jimok==="과"?9279574:pa[_.kind]),Se=du[_.kind]+(_.kind==="field"&&_.jimok?.003:0),Ce=_.kind==="field"?_.rowNormal??Ma(_.points):null;for(const{rings:Be,faces:Ee}of de){if(Ue&&_.channel){uu(Be,Ee,Se,S,v,k);continue}const Ae=Be.flat();for(const[Ve,O,I]of Ee)for(const Y of[Ve,I,O]){const[$,W]=Ae[Y];if(q){g.push($,Se,W),x.push(n[0]-j*$-U*W,n[1]+U*$-j*W);continue}if(_.kind==="beach"){m.push($,Se,W),p.push(ke.r,ke.g,ke.b);continue}if(!Ue){const R=n[0]-j*$-U*W,J=n[1]+U*$-j*W;d.push(R,J,_.kind==="estate"?-1:Ce?_.jimok==="답"?3:_.jimok==="과"?4:2:_.kind==="wood"?1:0),h.push(Ce?R*Ce[0]+J*Ce[1]:0)}(Ue?M:y).push($,Se,W),(Ue?z:w).push(ke.r,ke.g,ke.b)}}(_.kind==="wood"||_.kind==="park"||_.kind==="estate")&&A.push(_)}for(const _ of c)A.push(_);const N=()=>{so(o,"지도 녹지",y,w,.96);const _=o.getObjectByName("지도 녹지");return _&&_.geometry.setAttribute("cover",new Je(d,3)),_&&_.geometry.setAttribute("rowPhase",new Je(h,1)),Za(o,_)};if(so(o,"지도 수면",M,z,.34),so(o,"지도 수로",S,v,.56),S.length&&hu(o.children.at(-1),k),m.length){so(o,"지도 해변",m,p,1);const _=o.children.at(-1).material;_.onBeforeCompile=fe=>{fe.vertexShader=`varying vec2 sandPoint;
`+fe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),fe.fragmentShader=`varying vec2 sandPoint;
`+fe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const _=new At;_.setAttribute("position",new Je(g,3)),_.setAttribute("uv",new Je(x,2));const fe=new gt(_,Qi(o,b,a));fe.name="지도 바다 · 해안선",fe.userData.siteBackdrop=fe.userData.__noGtao=!0,o.add(fe)}if(!A.length)return N(),o;const V=new Set,E=ss(),X=ss(),K=e.full||e,ue=t.map(_=>({points:[_.a,_.b],radius:_.width/2})),ce=(e.buildings||[]).filter(_=>_.residential&&_.sign&&_.height>=18),he=[...K.buildings||[],...e.extra||[]],we=(K.land||[]).filter(_=>_.points?.length),xe=[...new Set([...we,...e.land||[]])].filter(_=>_.kind==="field"&&_.points?.length);let re=0;const je=!!(f||c.length),se=je?220:96;let H=A.filter(_=>_.kind==="wood").length;for(const _ of A){const fe=_.kind==="estate",q=_.kind==="park",de=q?48:fe?96:se;let Ue=de;if(_.kind==="wood"&&(Ue=V.size+Math.ceil((de-V.size)/Math.max(1,H)),H--),!(V.size>=Ue))for(const{p:ke,seed:Se}of vu(_,n,je)){if(V.size>=Ue)break;const Ce=q?1.68+Yt(Se+2)*1.2:fe?1.72+Yt(Se+2)*1.28:1.8+Yt(Se+2)*1.55;if(fe){if(re>=48)break;if(!ce.some(Ae=>{const Ve=qe(Ae,ke,!0);return Ve>16&&Ve<361})||we.some(Ae=>oo(ke,Ae,Ce)))continue}if(V.has(Se)||!vo(ke,_.points)||bn(ke,_.points,Ce)||_.holes?.some(Ae=>vo(ke,Ae)||bn(ke,Ae,Ce))||xe.some(Ae=>oo(ke,Ae,Ce))||D.some(Ae=>oo(ke,Ae,Ce))||he.some(Ae=>oo(ke,Ae,Ce))||ue.some(Ae=>bn(ke,Ae.points,Ae.radius+(fe?Ce:.4),!1))||K.roads?.some(Ae=>bn(ke,Ae.points,Ce+(Ae.width||5)/2+.5,!1)))continue;const[Be,Ee]=u(ke);if(!(Math.abs(Be)<r/2+Ce+1&&Math.abs(Ee)<s/2+Ce+1)){if(V.add(Se),fe){re++;const[Ae,Ve]=ke,O=(I,Y)=>{const $=Ae+Y*Ce*Math.cos(I),W=Ve+Y*Ce*Math.sin(I),[R,J]=u([$,W]);y.push(R,qt-.008,J),w.push(.14,.21,.075),d.push($,W,-2-Y),h.push(0)};for(let I=0;I<10;I++)O(0,0),O((I+1)*Math.PI/5,1),O(I*Math.PI/5,1)}Cl(q||f&&!fe?E:X,Be,Ee,Ce,Se,i*Math.PI/180,_.kind==="wood",l?.(Be,Ee)??0)}}}const ae=N();return as(o,"공원 조경 · 위치 추정",E,ae),as(o,"수림 표현 · 위치 추정",X,ae),o}const bu=.076;function yu(e){let t=0,i=1,n=0;for(let r=0,s=e.length-1;r<e.length;s=r++){const a=e[r][0]-e[s][0],l=e[r][1]-e[s][1],f=Math.hypot(a,l);if(f>t){t=f;const o=a<0||a===0&&l<0?-1:1;i=a*o/f,n=l*o/f}}return[i,n]}function us(e){let t=1/0,i=1/0,n=-1/0,r=-1/0;for(const[s,a]of e)t=Math.min(t,s),n=Math.max(n,s),i=Math.min(i,a),r=Math.max(r,a);return[t,i,n,r]}function wu(e,t,i,n,r){const{rings:s}=e,[a,l,f,o]=us(s[0]),c=[];if(t>0&&i>0&&Mn(s[0],t,i,s.slice(1))){const u=t/2+.4,h=i/2+.4;c.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=a||u.l>=f||u.t<=l||u.b>=o||c.push(u.rings);for(const u of r)u.r<=a||u.l>=f||u.t<=l||u.b>=o||c.push(u.rings);if(!c.length)return[e];try{return On.difference(s,...c).map(([h,...d])=>Ct({points:h,holes:d},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Mu=`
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
`;function ku(){const e={value:0},t={value:0},i={value:0},n=new ds({color:4671820,roughness:.95,side:fn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=r=>{e.value=+!!r?.night,t.value=+(r?.weather==="rain"),i.value=+(r?.weather==="snow")},n.onBeforeCompile=r=>{Object.assign(r.uniforms,{siteNight:e,siteWet:t,siteSnow:i}),r.vertexShader=`attribute vec4 parking;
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
      ${Mu}
    `)},n}function Su({data:e,project:t,w:i=0,d:n=0,level:r}){if(!e)return null;const s=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!s.length)return null;const a=[...e.buildings||[],...e.extra||[]],l=[];for(const x of a){if(!x?.points?.length||x.size)continue;const b=Ct(x,t,512);if(!b)continue;const[y,w,M,z]=us(b.rings[0]);l.push({rings:b.rings,l:y-.2,b:w-.2,r:M+.2,t:z+.2})}const f=[],o=[],c=[];let u=0,h=0;const d=new Set;for(const x of s.slice(0,64)){const b=Ct(x,t,2048);if(!b)continue;const y=b.rings[0],w=Math.abs(zt(y))/2;if(w<28)continue;const[M,z,S,v]=us(y),k=[Math.round((M+S)*2),Math.round((z+v)*2),Math.round(w/4)].join(":");if(d.has(k))continue;d.add(k);let[C,j]=yu(y),U=-j,A=C,D=1/0,B=-1/0,T=1/0,G=-1/0;for(const[re,je]of y){const se=re*C+je*j,H=re*U+je*A;D=Math.min(D,se),B=Math.max(B,se),T=Math.min(T,H),G=Math.max(G,H)}if(G-T>B-D){[C,j,U,A]=[U,A,-C,-j],D=1/0,B=-1/0,T=1/0,G=-1/0;for(const[re,je]of y){const se=re*C+je*j,H=re*U+je*A;D=Math.min(D,se),B=Math.max(B,se),T=Math.min(T,H),G=Math.max(G,H)}}const N=B-D,V=G-T,E=(D+B)*.5,X=(T+G)*.5,K=Math.max(0,N*.5-1.05),ue=Math.max(0,V*.5-1.05),ce=V>=13.5&&N>=5.5?2:V>=6.2&&N>=5?1:0,he=ce===2?ue:ce===1?-ue:0,xe=wu(b,i,n,l,c).filter(re=>Math.abs(zt(re.rings[0]))/2>=18);if(xe.length){c.push({rings:b.rings,l:M,b:z,r:S,t:v}),u++;for(const re of xe)h+=Math.abs(zt(re.rings[0]))/2;for(const re of xe){const je=re.rings.flat();for(const[se,H,ae]of re.faces)for(const _ of[se,ae,H]){const[fe,q]=je[_],de=fe*C+q*j-E,Ue=fe*U+q*A-X;f.push(fe,bu,q),o.push(de,Ue,K,he)}}}}if(!f.length)return null;const m=new At;m.setAttribute("position",new Je(f,3)),m.setAttribute("parking",new Je(o,4)),r?go(m,r):m.computeVertexNormals();const p=ku(),g=new gt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),g.receiveShadow=!0,g}function zu({data:e,bearing:t=180,offset:i=[0,0],w:n,d:r,terrain:s,connected:a=!1,wake:l}){const f=yc({terrain:s,data:e,bearing:t,offset:i,w:n,d:r,connected:a}),o=new Cn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,r/2),o.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),h=Math.sin(c),d=I=>ln(I,t,i),m=ic(),p=[],g=Wf(l);let x=!1,b=!1;const y=[];function w(){if(g.show(x),b)for(const I of y)I.visible=!1}const M=f?.connected?er(e,s):null,{visual:z,junctions:S}=os(e),v=new Map,k=su(z,d,n,r,S,v),C=Wa(z,d,n,r,i,v,s),j=xu({data:z,edges:C,bearing:t,offset:i,w:n,d:r,shore:M,level:f,continuous:!!f?.connected});if(o.add(j),f)for(const I of j.children)(I.name==="지도 녹지"||I.name==="지도 해변"||I.name==="지도 수로")&&go(I.geometry,f);const U=Su({data:z,project:d,w:n,d:r,level:f});U&&o.add(U);const A=new Map,D=[],B=new Map;function T(I){return A.has(I)||A.set(I,{pos:[],rgb:[],attr:[]}),A.get(I)}function G(I,Y,$,W,R){for(const J of[Y,$,W])I.pos.push(J[0],J[1],J[2]),I.attr.push(J[3]||0,J[4]||0,J[5]||0,J[6]||0);for(let J=0;J<3;J++)I.rgb.push(R.r,R.g,R.b)}function N(I,Y,$,W,R,J){G(I,Y,$,W,J),G(I,W,R,Y,J)}let V=Of,E=0,X=0,K=0,ue=0,ce=0;const he=e.extra?[...e.buildings,...e.extra]:e.buildings,we=zf(he,I=>{const Y=Ct(I,d);if(!Y)return!1;const{rings:$}=Y;return!Mn($[0],n,r,$.slice(1))||!I.size&&Us($,n,r)}),xe=La(e),re=(e.land||[]).filter(I=>I.kind==="field"&&I.points?.length&&["전","답","과"].includes(I.jimok)),je=Pi(he,e.shops),se=Pf(he,re,e.industrialZones,je),H=Df(e.roads||[],d),ae=[],_=f?.connected?e.distantBuildings:null;let fe=0;function q(I,Y){for(let $=0;$<I.length+(Y?.length||0);$++){const W=$>=I.length,R=W?Y[$-I.length]:I[$];if(!W&&we.has(R))continue;const J=Ct(R,d);if(!J)continue;const{rings:P,faces:L}=J;if(Mn(P[0],n,r,P.slice(1))){if(R.roofEvidence)continue;if(W||R.size||!Us(P,n,r)){!W&&!R.size&&K++;continue}}const ne=P[0].reduce(([Re,_e],[Ge,Ye])=>[Re+Ge,_e+Ye],[0,0]),Q=je.get(R),te=Q?.length&&!R.residential&&!R.industrial,oe=R.estimated&&!R.explicitHeight&&!R.registryHeight&&R.floors&&R.height===R.floors*3,be=R.building==="house"?2.8:R.building==="greenhouse"?3.1:R.building==="barn"?3.8:R.building==="religious"?4.2:R.building==="school"?3.6:te||R.building==="retail"?3.5:3,Z=R.industrial&&R.floors===1&&R.estimated&&!R.registryHeight&&!R.explicitHeight?Math.max(6,R.height):oe?be*R.floors:Math.min(W?650:400,Math.max(2,Number(R.height)||7)),le=T(R.roofEvidence?"aerial-halls":W?"skyline":Math.round(Math.atan2(ne[0],ne[1])*12/Math.PI));let ve=f?f(ne[0]/P[0].length,ne[1]/P[0].length):0;const ie={mesh:{visible:!0},start:le.pos.length/3,rings:P,H:Z+ve,base:ve};(le.parts??=[]).push(ie),!W&&!R.roofEvidence&&B.set(R,ie);const ze=P[0],me=ze.reduce((Re,_e,Ge)=>{const Ye=ze[(Ge+1)%ze.length];return Math.max(Re,Math.hypot(_e[0]-Ye[0],_e[1]-Ye[1]))},0),Fe=Math.abs(zt(P[0]))/2,Oe=!!(e?.industrialZones?.length&&R.points?.length&&e.industrialZones.some(Re=>qe(Re,R.points[0],!0)===0)),{kind:Xe,seed:$e,pitch:Ke,levels:Qe,ux:ot,uy:et,shell:ee,roof:pe,accent:ye,design:Te,hall:De}=oc(R.points,Z,R);ie.use=te?Pe.shop:Kr(R,Z,{kind:Xe,levels:Qe,hall:De,district:xe,area:Fe,span:me,inIndustrialZone:Oe,crops:W?null:re});const We=ie.use===Pe.barn&&se.has(R);We&&(ie.use=Pe.greenhouse);const Ne=!!Te||!!R.levels||!!R.sign&&R.residential===!0&&Z>=18,{shell:jt,roof:An}=tc(ie.use,$e,ee,pe,Ne);ie.use===Pe.other&&R.official&&R.useGroup==="office"&&!Ne&&(ie.wallPaint=12);const Zt=W?null:Bf(P[0],H);Q&&Zt&&!R.industrial&&!R.residential&&ae.push({...Zt,project:d,base:ve,height:Z-.23,levels:Qe,shops:Q,owner:ie});const lt=new Ie(jt),Dt=new Ie(An),jn=lt.clone().multiplyScalar(.68),Jt=P.flat(),xs=Xe===4||ie.use===Pe.factory||ie.use===Pe.warehouse||ie.use===Pe.barn,Qt=-ot*u+et*h,en=-ot*h-et*u,Un=Re=>{const[_e,Ge]=Jt[Re],Ye=_e-Jt[0][0],ft=Ge-Jt[0][1];return[_e,Z,Ge,(Ye*Qt+ft*en)/(xs?.72:3.6),(-Ye*en+ft*Qt)/5,xs?-2:-1,$e]},li=R.estimated!==!1,ci=[Pe.house,Pe.factory,Pe.warehouse,Pe.religious,Pe.greenhouse,Pe.barn].includes(ie.use),Ot=(We||R.roof!=="flat")&&(We||R.industrial||R.building||f?.connected&&(De>0||ci))&&!W&&!R.size&&!R.registryHeight&&!R.explicitHeight&&li&&P.length===1&&(Qe<=2||ie.use===Pe.religious&&Qe<=3)&&si(Jt,ie.use,Z,We),bs=Ot&&ie.use===Pe.greenhouse&&Qe===1&&(We||!R.roof);if(bs){if(f){const _e=(Ge,Ye)=>-f(Ge,Ye);_e.connected=f.connected;for(let Ge=0;Ge<Jt.length;Ge++)ve=Math.max(ve,-qs(_e,...Jt.at(Ge-1),...Jt[Ge]));ie.base=ve,ie.H=ve+Z}const Re=[0,1,2,3].map(_e=>Un((_e+Ot.i)%4));Uf(Re,Ot.rise,(..._e)=>N(le,..._e,Dt),_e=>{ie.H+=Ot.rise,ie.roof={block:R,end:le.pos.length/3,original:Dt};for(const Ge of _e)G(le,...Ge.map(Ye=>Ye.slice(0,3)),lt)})}else if(Ot){const[Re,_e,Ge,Ye]=[0,1,2,3].map(tt=>Un((tt+Ot.i)%4)),ft=(tt,Gt)=>tt.map((un,vt)=>vt===1?Z+Ot.rise:(un+Gt[vt])/2),st=ft(Re,_e),at=ft(Ge,Ye);N(le,Re,st,at,Ye,Dt),N(le,st,_e,Ge,at,Dt),ie.H+=Ot.rise,ie.roof={block:R,end:le.pos.length/3,original:Dt};const Le=tt=>tt.slice(0,3);G(le,Le(Re),Le(_e),Le(st),lt),G(le,Le(Ge),Le(Ye),Le(at),lt)}else{for(const[Re,_e,Ge]of L)G(le,Un(Re),Un(Ge),Un(_e),Dt);!W&&!R.size&&(ie.roof={block:R,end:le.pos.length/3,original:Dt})}const Gn=!W&&R.residential&&Z>=18&&P.length===1&&V>0&&qf({ring:P[0],H:Z,U:Qt,V:en,shell:lt,roof:Dt,quad:(...Re)=>N(le,...Re),budget:V});if(Gn&&(V-=Gn.quads),!W)for(const Re of P)p.push({pts:Re,H:Z,owner:ie});const fi=!W&&R.sign?Nl(P[0],Qt,en):null;for(const Re of P)for(let _e=0,Ge=Re.length-1;_e<Re.length;Ge=_e++){const[Ye,ft]=Re[Ge],[st,at]=[Re[_e][0]-Ye,Re[_e][1]-ft],Le=Math.hypot(st,at);if(Le<1e-6)continue;const tt=Re===P[0]&&_e===Zt?.i,Gt=ie.use===Pe.factory||ie.use===Pe.warehouse||ie.use===Pe.barn,un=H.length||!De?tt:Re===P[0]&&st*Qt+at*en<-.8*De,vt=(R.industrial===!0||["factory","warehouse","barn"].includes(R.building)||(Oe||xe==="industrial")&&!R.residential&&Le>=9)&&!R.holes?.length,It=(Z-.23)/Math.max(1,Qe),xt=Gt&&un&&!W&&Le>=6&&Z>=3&&(Qe===1&&De>0||vt&&Qe<=2&&It>=2.7),Ut=Gt?4.6:ie.use===Pe.greenhouse?3.2:ie.use===Pe.shop?3.3:ie.use===Pe.religious?3.8:3.55,tn=W?Math.max(1,Math.round(Le/Ke)):xt?Math.max(Le>=6?3:1,2*Math.floor(Le/Ut/2)+1):ie.use===Pe.house?tt?Math.min(4,Math.max(1,Math.round(Le/4.2))):Math.max(1,Math.min(2,Math.floor(Le/6.5))):Math.max(1,Math.round(Le/(tt?Ut:Ut*1.4))),nn=xt?6+Math.min(.86,4.2/It):Xe+.1+.8*(($e+(_e+1)*.61803398875)%1),on=(ut,bt,hn)=>[Ye+ut*st,bt,ft+ut*at,ut*tn-(xt||tt&&ie.use===Pe.shop?Math.floor(tn/2):0),bt*Qe/(W?Z:Z-.23),hn,$e],Ft=(ut,bt,hn,Pn)=>N(le,on(0,ut,Pn),on(1,ut,Pn),on(1,bt,Pn),on(0,bt,Pn),hn);if(!W&&(R.levels||R.sign&&Z>=18)&&Re===P[0]){const ut=new Ie(ye??7049602),bt=new Ie(10197902),hn=mo(Le);if(hn<16&&(!R.housingFloors||Math.abs(st*Qt+at*en)<Le*.4)){if(Ft(0,3,bt,0),Ft(3,Z-.23,lt,0),fi?.has(_e)){const rt=o.children.length;g.add(o,ie,R.sign,Ye,ft,st,at,Z,Te),o.children.length>rt&&y.push(o.children[rt])}const Pt=(rt,wt)=>[Ye+rt*st-at*.04/Le,wt,ft+rt*at+st*.04/Le],it=Te?.stripe??.24,yt=Z*(Te?.rise??1)-.23,Rt=(rt,wt,Bn,Bt,dn)=>N(le,Pt(rt,Bn),Pt(wt,Bn),Pt(wt,Bt),Pt(rt,Bt),dn);Rt(.025,it,3,yt,ut),Te&&(Rt(it+.01,it+.027,3,Z-.23,jn),Rt(.86,.98,3,Math.min(.39*Z,15),ut),.13*Z>3&&Rt(it+.027,.86,3,Math.min(.13*Z,5.5),bt))}else if(hn<6)Ft(0,Z-.23,lt,Le>=2.1?nn:0);else{const Pt=Math.max(1,Math.round((Le+1e-9)/12)),it=(yt,Rt,rt,wt)=>[Ye+yt*st-rt*at/Le,Rt,ft+yt*at+rt*st/Le,yt*Pt*3,Rt*Qe/(Z-.23),wt,$e];for(let yt=0;yt<Pt;yt++){const Rt=yt/Pt,rt=(yt+1/3)/Pt,wt=(yt+1)/Pt,Bn=(Bt,dn,ys,ws,ui,Hn)=>N(le,it(Bt,ys,dn,Hn),it(ws,ys,dn,Hn),it(ws,Z-.23,dn,Hn),it(Bt,Z-.23,dn,Hn),ui);Bn(Rt,0,0,rt,ut,nn),Bn(rt,.57,0,wt,lt,nn);for(const Bt of[rt,wt])N(le,it(Bt,0,0,0),it(Bt,0,.57,0),it(Bt,Z-.23,.57,0),it(Bt,Z-.23,0,0),jn);N(le,it(rt,Z-.23,0,0),it(wt,Z-.23,0,0),it(wt,Z-.23,.57,0),it(rt,Z-.23,.57,0),Dt)}}}else{const ut=R.residential&&Z>=18&&mo(Le)<=16&&Math.abs(st*Qt+at*en)<.2*Le,bt=!W&&!ut&&Le>2&&Z>=2.6&&Z<3.5&&ie.use!==Pe.other&&(!De||ie.use===Pe.house||ie.use===Pe.shop||ie.use===Pe.greenhouse||ie.use===Pe.barn);bt&&(ie.low??=[]).push(le.pos.length/3),(tt||xt)&&(ie.front??=[]).push(le.pos.length/3),Ft(0,W?Z:Z-.23,lt,!ut&&Le>2&&(Z>=3.5||(De>0||bt)&&!W)?nn:0)}W||(Gn?Ft(Z-.23,Z+Gn.rise,lt,0):Ft(Z-.23,Z,jn,0))}if(f){for(let Re=ie.start*3+1;Re<le.pos.length;Re+=3)le.pos[Re]+=ve;for(const Re of P)for(let _e=0;_e<Re.length;_e++){const[Ge,Ye]=Re.at(_e-1),[ft,st]=Re[_e],at=Math.ceil(Math.hypot(ft-Ge,st-Ye)/(W?16:6));let Le=Ge,tt=Ye;for(let Gt=1;Gt<=at;Gt++){const un=Gt/at,vt=Ge+(ft-Ge)*un,It=Ye+(st-Ye)*un,xt=qs(f,Le,tt,vt,It)-.2;if(xt<ve-.2){const Ut=bs?Math.max(xt,ve-.32):xt;if(N(le,[Le,Ut,tt],[vt,Ut,It],[vt,ve,It],[Le,ve,tt],jn),Ut>xt){const tn=(nn,on,Ft)=>[nn,on,Ft,Math.hypot(nn-Ge,Ft-Ye),Ut-on,0,-1];N(le,tn(Le,xt,tt),tn(vt,xt,It),tn(vt,Ut,It),tn(Le,Ut,tt),jn)}}Le=vt,tt=It}}}ie.end=le.pos.length/3,!R.roofEvidence&&(W?fe++:R.size?X++:E++)}}q(he,_);const de=T("roads");for(const I of e.roads){const Y=Yo(I);let $;for(const W of I.points){const R=d(W);if($&&wo($,R,n/2+Y,r/2+Y)){I.bridge===!0?ce++:ue++;break}$=R}}for(const I of z.roads){const{paving:Y,curb:$,margin:W}=m.startRoad(I,de.pos.length/3),R=I.points.map(d),J=Yo(I);if(I.bridge===!0){ru(R,J,S.get(I),(...ne)=>N(de,...ne),p,Y);continue}const P=Ga(R,J+W);let L=0;for(let ne=1;ne<R.length;ne++){const[Q,te]=R[ne-1],[oe,be]=R[ne],ge=oe-Q,Z=be-te,le=Math.hypot(ge,Z);if(le<.01)continue;const ve=(ze,me,Fe,Oe=0,Xe=0)=>{const $e=P[ne-1],Ke=P[ne],Qe=Z/le,ot=-ge/le;return[Q+ge*ze+me*(($e?.[0]??Qe)*(1-ze)+(Ke?.[0]??Qe)*ze),Fe,te+Z*ze+me*(($e?.[1]??ot)*(1-ze)+(Ke?.[1]??ot)*ze),me,L+le*ze,Oe,Xe]},ie=I.roadClass==="path"?.106:.12;for(const[ze,me,Fe]of[[J+W,.087,$],[J,ie,Y]]){const Oe=ze===J?J:0;for(const[Xe,$e,Ke]of Oe?Oa(S.get(I),L,le):[[0,1,0]])N(de,ve(Xe,ze,me,Oe,Ke),ve(Xe,-ze,me,Oe,Ke),ve($e,-ze,me,Oe,Ke),ve($e,ze,me,Oe,Ke),Fe);for(const Xe of ne===1?[0,1]:[1]){if(P[ne-1+Xe])continue;const $e=Ke=>[Q+ge*Xe+ze*Math.cos(Ke*Math.PI/6),me-.009,te+Z*Xe+ze*Math.sin(Ke*Math.PI/6)];for(let Ke=0;Ke<12;Ke++)G(de,ve(Xe,0,me-.009),$e(Ke),$e(Ke+1),Fe)}}L+=le}}for(const{line:I,tris:Y}of xl(z.roads,d)){const{paving:$}=m.startRoad({...I,lanes:1,width:3},de.pos.length/3);for(const[W,R,J]of Y)G(de,W,R,J,$)}if(k.length){m.startRoad({surface:"asphalt"},de.pos.length/3);const I=new Ie(15329503);for(const[Y,$,W,R]of k)N(de,Y,$,W,R,I)}function Ue(){for(const[I,Y]of A){if(!Y.pos.length)continue;const $=new At;if($.setAttribute("position",new Je(Y.pos,3)),$.setAttribute("color",new Je(Y.rgb,3)),$.computeVertexNormals(),$.setAttribute("street",new Je(Y.attr,4)),I!=="roads"){const R=new Uint8Array(Y.pos.length/3);for(const J of Y.parts){R.fill(J.wallPaint??J.use,J.start,J.end);for(const P of J.low||[])R.fill(J.use+20,P,P+6);for(const P of J.front||[])R.fill(R[P]+40,P,P+6)}$.setAttribute("facadeUse",new ma(R,1))}I==="roads"&&(m.bindRoads($),f&&go($,f));const W=new gt($,I==="roads"?m.road:m.wall);W.userData.siteBackdrop=!0,W.userData.__noGtao=!0,W.receiveShadow=!0,o.add(W),Y.mesh=W,I==="skyline"&&(W.name="원경 건물"),I!=="roads"&&D.push({mesh:W,parts:Y.parts,far:I==="skyline",outside:!1})}A.clear()}Ue();const ke=D.length,Se=p.length,Ce=fu(C,d,f);Ce&&o.add(Ce);const Be=[[0,0],[-n/2,-r/2],[n/2,-r/2],[-n/2,r/2],[n/2,r/2]],Ee=St-Math.max(Math.abs(i[0]),Math.abs(i[1]));let Ae;const Ve=$a(p,j.userData.treeShadows,f);if(Ve&&f){const I=Ve.mesh.geometry;Ve.mesh.geometry=vs(I,f,!0),I.dispose()}Ve&&o.add(Ve.mesh);const O=Nf(o,ae);return{group:o,shore:M,count:E,distantCount:fe,illustrated:X,omitted:K,cutRoads:ue,cutBridges:ce,walls:p,level:f,setAerial(I,Y){const $=D.splice(ke);for(const{mesh:W}of $)W.removeFromParent(),W.geometry.dispose();if(p.length=Se,I&&xe==="industrial"&&Y?.near){const W=Sf(Y.near,e,i);W.length&&(q(W,null),Ue())}o.userData.inferredHalls=D[ke]?.parts.length||0,($.length||o.userData.inferredHalls)&&(Ae=null,Ve?.refresh()),jf(D,I?Y:null),m.setAerial(I),b=I===!0,w()},baseAt:(I,Y,$)=>B.get(I)?.base??f?.(Y,$)??0,displayed:I=>!!B.get(I)?.mesh?.visible,lighting(I){j.userData.applyWater?.(I),j.userData.applySeason?.(I),U?.material.userData.apply?.(I),Ce?.material.userData.weather(I.weather),m.apply(I),x=I.night;const Y=I.sun;Ve?.paint(I.weather,I.night,Y?.dir?{dir:[-Y.dir[0],Y.dir[1],Y.dir[2]]}:Y,I.season)},update(I,Y=!1){const $=n/2-I.position.x,W=I.position.z-r/2,R=I.position.y;if(!Ae||Ae.x!==$||Ae.z!==W||Ae.h!==R||Ae.walking!==Y){Ae={x:$,h:R,z:W,walking:Y};let J=!1;for(const P of D)if(P.far){const L=Math.max(Math.hypot($,W),Math.hypot(n,r)/2)>=Ee;(L||P.outside)&&ca(P,Be,$,R,W,Y),P.outside=L}else ca(P,Be,$,R,W,Y)&&(J=!0);J&&(O.sync?.(),Ve?.refresh())}w()},dispose(){o.removeFromParent(),Ve?.dispose(),j.removeFromParent();for(const I of j.children)I.geometry.dispose(),I.material.dispose();O();for(const I of o.children)I.geometry.dispose();U?.material.dispose(),Ce?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function Cu(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,n=t.sun;if(i.alt!==n.alt||i.az!==n.az||!i.dir||!n.dir||i.dir.length!==n.dir.length||i.dir.some((s,a)=>s!==n.dir[a]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(s=>s==="sun"||Object.hasOwn(t,s)&&Object.is(e[s],t[s]))}function Lu(e,t,i,n){const{scene:r,camera:s,w:a,d:l}=e;let f,o,c,u,h,d;const m=r.children.find(A=>A.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=r.children.filter(A=>A.userData.yardStripe),x=new Set,b={value:null},y=[-.55,.64,.53],w=p?ff(e,m,n):null;let M=null,z=null;function S(){if(!(!o?.group.visible||!d))return m?.geometry?.orbitSurface?.(a/2-s.position.x,s.position.z-l/2)}function v(){M&&s.near===M.near&&(s.near=M.base,s.updateProjectionMatrix()),M=null}function k(){if(v(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),f?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const A of x)A.visible=!0;x.clear()}}function C(){if(c){if(o){o.group.visible=!0;for(const D of g)D.visible&&(x.add(D),D.visible=!1);o.update(s,!!(t.fp?.on||t.fp?.trans)),o.lighting(c);const A=new Map;for(const{pts:D,owner:B}of o.walls||[])A.has(B)||A.set(B,[]),A.get(B).push(D.map(([T,G])=>[a/2-T,l/2+G]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),f.apply({...c,mapped:!!o}),b.value=c.sun?.dir||y,o?.level&&!d&&(d=Mc(r,o.level,{...c,w:a,d:l,groundSun:b,grain:f.grain,shore:o.shore})),d){const A=o.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:a/2,cz:l/2,radius:D,height(B,T){const G=a/2-B,N=T-l/2,V=D/Math.max(D,Math.hypot(G,N));return A(G*V,N*V)}}}h.apply(c),d?w?.show(c,o,A=>{const D={...c,sun:A};t.siteSun=A?.alt>0?A:null,i(t.siteSun?"현장":"기본"),o.lighting(D),f.relight(),b.value=A?.dir||y}):(w?.dispose(),w?.showVector(c,o)),n()}}function j(A,D=!1){if(D&&Cu(c,A)||!A&&!c)return;if(k(),(!A?.data||c?.data!==A.data||c?.terrain!==A.terrain||c?.bearing!==A.bearing||c?.offset!==A.offset)&&(o?.dispose(),o=null),(!u||!A||c?.terrain!==A.terrain||c?.offset!==A.offset||c?.bearing!==A.bearing||c?.data!==A.data||c?.season!==A.season||c?.weather!==A.weather||c?.night!==A.night)&&(u?.dispose(),u=null),c=t.siteContext=A,!c){w?.dispose(),i("기본");return}try{f??=yf(e),h??=qi(e),A.data&&!o&&(o=zu({...A,w:a,d:l,connected:p,wake:n}),r.add(o.group)),A.terrain&&!u&&(u=tr({...A,w:a,d:l,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&r.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,i(t.siteSun?"현장":"기본"),C()}catch(T){throw k(),w?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,c=t.siteContext=null,i("기본"),T}}function U(){k(),w?.dispose(),u?.dispose(),u=null,f?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,f=null,c=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,n(),()=>{z===A&&(z=null)}},apply:j,suspend:k,resume:C,dispose:U,active:()=>!!c,clearOrbit(){const A=S();A&&Number.isFinite(A.minimum)&&(s.position.y=Math.max(s.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,D)=>!!o?.group.visible&&br(e,t,A,D,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!c))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&s.position.y>40){const D=M&&s.near===M.near?M.base:s.near,B=s.position.y-(S()?.ground??0),T=Math.max(D,Math.min(12,B/32));T!==s.near&&(s.near=T,s.updateProjectionMatrix(),M={base:D,near:T})}else v();return o?.update(s,!!(t.fp?.on||t.fp?.trans)),o&&sr(e.renderer.domElement,s,c.bearing),xr(e,c,o,t.fp?.on||t.fp?.trans),!!f.update()||!!A}}}const ao=(e,t,i)=>Math.max(t,Math.min(i,e));function Au({data:e,bearing:t=180,offset:i=[0,0]},n,r,s){const a=S=>ln(S,t,i),l=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const v=Xi(S,a);if(!v||Mn(v[0],n,r,v.slice(1)))continue;const k=Math.sqrt(qe(S,i,!0)),C=ao(S.height||5,2,400);let j=0,U=0;for(const A of v[0])j+=A[0],U+=A[1];l.push({distance:k,height:C,angle:Math.atan2(j,U)})}l.sort((S,v)=>S.distance-v.distance);const f=e.roads.map(S=>Math.sqrt(qe(S,i,!1))).sort((S,v)=>S-v),o=Math.max(n,r),c=l.slice(0,4),u=Math.max(0,...c.map(S=>S.height)),h=c[0]?.distance||0,d=f.length?Math.min(f[0]+9,c.length?2*h+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let S=0;S<12;S++){const v=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of c){const j=Math.cos(v-C.angle);k+=(j>.65?-3:-j)/(1+C.distance/50)}k>g&&(g=k,p=v)}const x=yo({data:e,bearing:t,offset:i},n,r).filter(S=>S.kind!=="road"&&S.distance<100),b=x.filter((S,v)=>x.findIndex(k=>k.name===S.name)===v).slice(0,3);let y=m;if(b.length){let S=0,v=0;for(const k of b){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,v+=C*k.z/k.distance,y=Math.max(y,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,v)>.45&&(p=Math.atan2(-S,-v))}const w=b.length&&e.extra?.length?1.06:ao(.84+u*.002,.84,1.04),M=s>=1.8,z=Math.max(y*2/ao(s,.42,1.22),Math.hypot(n,r)*(M?1.85:1.55)/ao(s,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function Vu(e,t,i,n,r){if(!e?.data)return!1;const{rx:s,ry:a,span:l,vx9:f,vy9:o}=Au(e,t,i,n.aspect),c={rx:s,ry:-a,zoom:.88,dk9:1,vx9:f,vy9:o};if(!r(c))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-i/2)/Math.cos(s))*Math.tan(n.fov*Math.PI/360);return r({...c,dk9:Math.max(1.5,l/h)})}export{_u as Controls,Vu as moveOverview,Lu as siteView};
