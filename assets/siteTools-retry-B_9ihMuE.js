const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as Ce,bT as Qt,j as F,cD as Fo,cG as Js,e as Qs,r as ei,_ as ti}from"./index-BSW0wfHR.js";import{V as $e,al as ni,I as _o,D as xn,y as nn,L as Vt,B as kt,F as Ye,ay as en,x as on,M as pt,f as _e,az as ss,m as lo,t as na,r as gn,s as oa,R as Rn,aA as is,ah as bn,b as qt,J as yn,aB as rs,X as Eo,aw as ls,ao as hn,ap as aa,O as oi,o as ai,aC as vo,aD as xo,aE as si,W as cs,w as ha,k as ii,aF as ri,S as In,a9 as fs,n as co,ar as da,aG as li,aH as pa,C as ci,aI as fi,T as ui,a5 as us,aJ as hi,a2 as di,aK as pi}from"./vendor-three-dzB7JZT_.js";import{n as fo,f as mi,s as Sn,l as ma,a as hs,t as Xt,b as Yt,c as ds,i as uo,d as gi}from"./siteSources-retry-B2T8Hsjn.js";import{bM as vi,bN as En,bO as xi,bP as bo,bQ as bi,bR as yi,bS as ps,bT as ms,bU as ga,bV as wi,bW as Mi,bX as ki,bY as Si,bZ as gs,b_ as va,b$ as zi,c0 as xa,c1 as Ci,c2 as Ai,c3 as ji,c4 as Ui,c5 as Pi,c6 as sa,c7 as He,c8 as Lo,c9 as Mt,ca as tn,cb as Bi,cc as ba,cd as ia,ce as ho,cf as Di,cg as ya,ch as Ri,ci as Ii}from"./usePreviewWarm-L_zUwag0.js";import{l as yo,a as Fi,b as _i,h as vs,s as Ei,c as Li,d as At,e as Vi,m as Ni,t as Ti}from"./siteEnvironment-retry-ke7N3dIa.js";import{b as wa}from"./siteLocator-retry-DCJqtqmw.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-RGDuWJJE.js";function Wi(e,t,s){const n=e*Math.PI/180,r=Math.sin(n),a=Math.cos(n);return Math.atan2(-r*t-a*s,a*t-r*s)*180/Math.PI}const Qn=new WeakMap;function xs(e,t){e.style.setProperty("--north",t+"deg")}function Oi(e,t){const s=Qn.get(e)||{};return s.node=t,Qn.set(e,s),s.angle!=null&&xs(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Gi(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,r=Math.round(Wi(s,n[0],n[2])*10)/10;let a=Qn.get(e);a||Qn.set(e,a={}),r!==a.angle&&(a.angle=r,a.node&&xs(a.node,r))}const mn=new WeakMap,ft=new $e,Hi=135;function qi(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Xi(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Yi(e){const t=mn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Ma(e){const t=mn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Ki(e,t,s={}){const n={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};mn.set(e,n);let r=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},i=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const m=n.visibleRects[d];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&h>=m.top-6&&h<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(r={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},c=u=>{r&&(r.id!==u.pointerId||Math.hypot(u.clientX-r.x,u.clientY-r.y)>6)&&(r=null)},o=u=>{const h=r;if(r=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=i(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},l=()=>{r=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",c,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",c,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",l,!0)),mn.get(e)===n&&mn.delete(e)}}function $i(e,t,s,n,r=16){const a=new Set,i=[];for(const f of e){const{name:c,half:o}=f;let{x:l,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),m=c.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(l<-24||l>t+24||u<4||u>s+24)continue;const p=Math.min(o+6,t/2),g=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),s-6);l=Math.max(p,Math.min(g,l)),u=Math.max(x,Math.min(s-6,u))}else if(l<o+5||l>t-o-5||u<Math.max(28,h+2)||u>s-6||n.some(([p,g,x,y])=>l+o>p&&l-o<x&&u>g&&u-h<y))continue;if(!i.some(p=>Math.abs(l-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(i.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(m),i.length>=r))break}}return i}function Zi([e,t,s],[n,r,a],i){const f=n-e,c=a-s;if(r<.75*Math.hypot(f,c))return!0;for(const{pts:o,H:l,owner:u}of i){const h=u?.H??l;if(h<=Math.min(t,r)||!u?.mesh?.visible)continue;let[d,m]=o.at(-1);for(const[p,g]of o){const x=p-d,y=g-m,b=f*y-c*x;if(Math.abs(b)>1e-8){const w=((d-e)*y-(m-s)*x)/b;if(w>0&&w<1&&t+w*(r-t)<h){const M=((d-e)*c-(m-s)*f)/b;if(M>=0&&M<=1)return!0}}d=p,m=g}}return!1}function Ji(e,t,s){const[n,r,a,i]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,r-4,a+4,i+4]}function Qi(e,t,s){let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const[i,f]=e[r],[c,o]=e[a];f>s!=o>s&&t<(c-i)*(s-f)/(o-f)+i&&(n=!n)}return n}const ka=new WeakMap;function er(e){let t=ka.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,n]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],n);ka.set(e,t)}return t}function tr([e,t,s],[n,r,a],i,f=2.5){const c=n-e,o=a-s,l=Math.hypot(c,o);if(l<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(s,a),m=Math.max(s,a);for(const p of i||[]){const{pts:g,H:x,owner:y}=p,[b,w,M,z]=er(p);if(M<u||b>h||z<d||w>m)continue;const S=y?.H??x;if(S<=Math.min(t,r)||y?.mesh?.visible===!1||Qi(g,e,s))continue;let[v,k]=g.at(-1);for(const[C,j]of g){const U=C-v,A=j-k,D=c*A-o*U;if(Math.abs(D)>1e-8){const B=((v-e)*A-(k-s)*U)/D;if(B*l>f&&B<.98&&t+B*(r-t)<S){const N=((v-e)*o-(k-s)*c)/D;if(N>=0&&N<=1)return!0}}v=C,k=j}}return!1}function nr([e,t,s],[n,r,a],i,f,c){let o=.01,l=.99;const u=[[e,n,0,i],[t,r,0,f],[s,a,0,c]];for(const[h,d,m,p]of u){const g=d-h;if(Math.abs(g)<1e-8){if(h<=m||h>=p)return!1;continue}let x=(m-h)/g,y=(p-h)/g;if(x>y&&([x,y]=[y,x]),o=Math.max(o,x),l=Math.min(l,y),o>=l)return!1}return!0}function or(e,t,s,n,r,a,i){let f=1/0,c=1/0,o=-1/0,l=-1/0,u=0;for(const w of[0,t])for(const M of[0,n])for(const z of[0,s]){if(ft.set(w,M,z).project(e),ft.z<-1||ft.z>1)continue;u++;const S=(ft.x+1)*r/2,v=(1-ft.y)*a/2;f=Math.min(f,S),o=Math.max(o,S),c=Math.min(c,v),l=Math.max(l,v)}ft.set(t/2,Math.min(2,n*.5),s/2).project(e);const h=(ft.x+1)*r/2,d=(1-ft.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/i,d-22/i,h+24/i,d+20/i];const m=r*.46,p=a*.44,g=Math.min(m,Math.max(44/i,o-f+14/i)),x=Math.min(p,Math.max(40/i,l-c+12/i)),y=(f+o)/2,b=(c+l)/2;return[y-g/2,b-x/2,y+g/2,b+x/2]}function ar({renderer:e,camera:t,w:s,d:n,h:r,scene:a},i,f,c){const o=e.domElement,l=mn.get(o);if(!l)return;const{host:u}=l,h=!!c;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(l.expanded||"");if(l.signature===d&&l.layout===f&&l.width===o.width&&l.height===o.height)return;l.layout!==f&&(l.places=fo(i,s,n),l.nodeSizes.clear()),(l.width!==o.width||l.height!==o.height)&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:d,width:o.width,height:o.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const x=u.getBoundingClientRect(),y=!!globalThis.__rot90,b=x[y?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const L of w){const E=L.dataset?.place;E&&M.set(E,L)}const z=[],S=a?.userData?.__neoBounds?.topH||r||5;h||z.push(or(t,s,n,S,p,g,b));const v=u.parentElement?.querySelector?.(".ns-stamp");v&&v.offsetWidth>0&&z.push([v.offsetLeft-6,v.offsetTop-5,v.offsetLeft+v.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/b)],[0,g-42/b,p,g]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const L=[],X=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],K=(x.width||p)*.85,he=(x.height||g)*.85,fe=new Set,ue=we=>{if(!we||fe.has(we)||we===u||we===o||we===v||we.contains?.(u)||we.contains?.(o))return;fe.add(we);const ke=we.getBoundingClientRect?.();ke&&ke.width>0&&ke.height>0&&(ke.width<K||ke.height<he)&&L.push(Ji(x,ke,y))};for(const we of X)ue(we);for(const we of[o?.parentElement,o?.parentElement?.parentElement])for(const ke of we?.children||[]){const le=ke.getBoundingClientRect?.();le&&le.width>0&&le.height>0&&le.width<(x.width||p)*.55&&le.height<(x.height||g)*.35&&ue(ke)}l.blockedCache=L,l.blockedAt=k}const C=[...z.map(L=>L.map(E=>E*b)),...l.blockedCache],j=[s/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],A=l.expanded?[...l.places.filter(L=>L.name===l.expanded),...l.places.filter(L=>L.name!==l.expanded)]:l.places,D=[];for(const L of A){if(h&&L.kind==="road")continue;const E=f.baseAt?.(L.block,L.x,L.z)??0;if(L.kind==="road"&&Zi([L.x,E+1,L.z],j,f.walls)||L.block&&!f.displayed(L.block))continue;const X=M.get(L.name);if(!X)continue;let K=l.nodeSizes.get(X);K||(K={w:X.offsetWidth||64,h:X.offsetHeight||26},l.nodeSizes.set(X,K));const he=l.expanded===L.name,fe=h?[Math.min(Math.max(L.height*.45,3.8),8.5),Math.max(3.6,L.height+1)]:L.height>14?[L.height+1.2,L.height*.55,L.height*.25]:[L.height>0?L.height+(L.kind==="park"?4:1.2):L.kind==="park"?4:L.kind==="road"?1:3.5];for(const[ue,we]of[[L.x,L.z],...L.near?[L.near]:[]]){const ke=s/2-ue,le=n/2+we;for(const De of fe){const ae=De+E,O=Math.hypot(ke-t.position.x,ae-t.position.y,le-t.position.z);if(h&&O>Hi||(h||t.position.y<S+6)&&nr(U,[ke,ae,le],s,S,n)||(ft.set(ke,ae,le).project(t),ft.z>1||ft.z<-1))continue;const se=(1+ft.x)*p/2,_=(1-ft.y)*g/2;if(!he&&(se<0||se>p||_<0||_>g)||tr([ue,ae,we],j,f.walls,h?2.5:15))continue;const re=L.kind==="road"?1:qi(O,h,he),G=K.w*b*re/2,ye=K.h*b*re;D.push({...L,node:X,x:se*b,y:_*b,half:G,boxH:ye,scaleFactor:re,camDist:O,expanded:he})}}}const B=Xi(p*b,g*b,h),N=$i(D,p*b,g*b,C,B),W=new Map;for(const L of N)W.set(L.node,L);const V=[];for(const L of w){const E=W.get(L);if(!E){L.style.visibility="hidden";continue}L.style.visibility="visible";const X=Math.round(E.x/b*2)/2,K=Math.round(E.y/b*2)/2,he=E.scaleFactor??1;L.style.transform=he===1?`translate(${X}px,${K}px) translate(-50%, -100%)`:`translate(${X}px,${K}px) translate(-50%, -100%) scale(${he})`;const fe=E.expanded||E.camDist<=140?1:Math.max(.86,Math.round((1-(E.camDist-140)*.14/450)*100)/100);if(L.style.opacity=fe===1?"":String(fe),!y&&Number.isFinite(x.left)&&Number.isFinite(x.top))V.push({name:E.name,kind:E.kind,left:x.left+E.x-E.half,right:x.left+E.x+E.half,top:x.top+E.y-E.boxH,bottom:x.top+E.y});else if(y&&typeof L.getBoundingClientRect=="function"){const ue=L.getBoundingClientRect();V.push({name:E.name,kind:E.kind,left:ue.left,right:ue.right,top:ue.top,bottom:ue.bottom})}}l.visibleRects=V}function sr({camera:e,renderer:t,w:s,d:n,h:r,scene:a,canApproach:i},f,c,o,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:m}=t.domElement.getBoundingClientRect();if(!(d>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||r||4,g=new $e;let x=1/0,y=-1/0,b=1/0,w=-1/0;for(const S of[0,s])for(const v of[0,p])for(const k of[0,n]){if(g.set(S,v,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+d*(1+(l?g.y:g.x))/2,j=h+m*(1+(l?g.x:-g.y))/2;x=Math.min(x,C),y=Math.max(y,C),b=Math.min(b,j),w=Math.max(w,j)}if(y-x>d*.46||w-b>m*.46)return!1;const M=(c-(x+y)/2)/Math.max(22,(y-x)*.55),z=(o-(b+w)/2)/Math.max(22,(w-b)*.55);return M*M+z*z<=1&&i?.(c,o)!==!1}function ir(e,t,s){let n;const r=()=>{n=null};function a(o){if(r(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=t();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function i(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&r()}function f(o){i(o);const l=n;if(r(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&s(u)&&u.site.finishBuildingTap()}const c={pointerdown:a,pointermove:i,pointerup:f,pointercancel:r,wheel:r,blur:o=>{o.target===e&&r()},resize:r};for(const[o,l]of Object.entries(c))e.addEventListener(o,l,{capture:!0,passive:!0});return()=>{r();for(const[o,l]of Object.entries(c))e.removeEventListener(o,l,!0)}}const rr={spring:"04",summer:"07",autumn:"10",winter:"01"},lr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function cn(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:n,season:r,day:a,bearing:i,forecast:f}=e,c=r==="now"?s.slice(0,10):s.slice(0,5)+rr[r]+"-15",o=a==="now"?s.slice(11,16):a,l=h=>vi({...n,date:c,time:h,bearing:i});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:r==="now"?lr(+c.slice(5,7)):r,weather:f?.weather||e.weather}}function cr(e,t,s,n=globalThis){let r=!1,a,i,f;const c=()=>{r||(r=!0,a?.(),i!==void 0&&n.clearTimeout(i),t=s=a=i=f=null)},o=l=>{if(r)return;const u=s;c(),u(l)};return e.then(l=>{if(r)return;const u=t();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);f=l,l.detail.then(h=>{r||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),i=n.setTimeout(()=>o(f),100)}),c}const fr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ur(e,t,s,n,r){const a=e[t-1],i=e[t];let f=a[0]+s*(i[0]-a[0]),c=a[1]+s*(i[1]-a[1]),o=0;for(let l=r>0?t:t-1;l>=0&&l<e.length&&o<n;l+=r){const[u,h]=e[l],d=Math.hypot(u-f,h-c);if(!d)continue;const m=Math.min(n-o,d);f+=(u-f)*m/d,c+=(h-c)*m/d,o+=m}return{x:f,y:c,length:o}}function hr({road:e,index:t,along:s,len:n},r){if(typeof r?.elevation!="function"||e.bridge)return;const a=m=>ur(e.points,t,s/n,50,m),i=a(-1),f=a(1),c=i.length+f.length,o=f.x-i.x,l=f.y-i.y;if(c+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(o,l)<.9*c)return;const u=r.elevation(f.x,f.y)-r.elevation(i.x,i.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,c*.035))return;const h=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function dr(e,t,s){const n=mi(e,t);if(!n)return"";const r=n.road,a=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",fr[r.surface],r.lanes&&r.lanes+"차로",a,hr(n,s)].filter(Boolean).join(" · ")}const pr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},eo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},ht=[0,0];function to(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function mr({shown:e,children:t,overlap:s,canvas:n}){const[r,a]=Ce.useState(!1);Ce.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const i=Ce.useRef(null);Qt.useLayoutEffect(()=>{const o=i.current.closest(".ns-stamp"),l=o.parentElement,h=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=l.getBoundingClientRect(),g=h.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-g+8)*l.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},m=new ResizeObserver(d);return m.observe(l),m.observe(h),d(),()=>m.disconnect()},[n]),Ce.useEffect(()=>{const o=i.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),Ce.useEffect(()=>{function o(l){const u=i.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsx("div",{className:"ns-origin",children:F.jsxs("details",{ref:i,className:s?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":c,title:c,children:"ⓘ"}),F.jsxs("div",{className:"ns-sources",children:[(r||e.data?.viaWorld||e.data?.parcels)&&F.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+eo[e.forecast.weather]:eo[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(gs,{}),e.osm&&!f&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),to(f,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function gr({canvas:e,action:t,onPress:s}){const n=Ce.useRef(null),[r,a]=Ce.useState(null);return Qt.useLayoutEffect(()=>{const i=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(i.querySelector(".ns-dial-slot"));f();const c=new MutationObserver(f);return c.observe(i,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),Qt.useLayoutEffect(()=>r?Oi(e,n.current):void 0,[e,r]),r&&Fo.createPortal(F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:i=>i.stopPropagation(),onClick:s,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((i,f)=>F.jsx("b",{style:{"--turn":f*90+"deg"},children:F.jsx("i",{children:i})},i)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function vr({category:e}){switch(e){case"station":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),F.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),F.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),F.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function xr({canvas:e,state:t,dimensions:s,onWake:n}){const r=Ce.useRef(null),[a,i]=Ce.useState(null),f=a?.data===t?.data?a?.name:null,c=Ce.useRef(t?.data),o=Ce.useRef(n);Qt.useLayoutEffect(()=>{c.current=t?.data,o.current=n}),Qt.useLayoutEffect(()=>Ki(e,r.current,{onExpand:h=>i(h?{data:c.current,name:h}:null)}),[e]),Qs(!!f,()=>{Ma(e),i(null)},{esc:!0}),Qt.useLayoutEffect(()=>{f||Ma(e),Yi(e),o.current?.()},[e,f,t,s]);const l=Ce.useMemo(()=>fo(t,...s),[t,s]),u=Ce.useMemo(()=>l.filter((h,d)=>l.findIndex(m=>m.name===h.name)===d),[l]);return F.jsx("div",{className:"ns-places",ref:r,children:u.map(h=>{const d=h.kind==="road",m=!d&&f===h.name;return F.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":m?"true":void 0,children:d?h.name:F.jsxs(F.Fragment,{children:[F.jsx(vr,{category:h.category}),F.jsx("em",{className:"ns-place-name",children:m?h.name:h.shortName||h.name}),m?F.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?F.jsx("small",{children:h.range}):null]})},h.name)})})}function br({data:e,offset:t,setOffset:s,bearing:n,dimensions:r,addressPin:a}){const[i,f]=r,c=Ce.useMemo(()=>ps(e,n,t,i,f),[e,n,t,i,f]),o=Ce.useMemo(()=>ms(e,a,t),[e,a,t]),l=Ui(e),u=e.roads.filter(y=>y.bridge),[h,d]=Ce.useState(null),m=Pi(e,n,t,i,f),p=y=>y.map(([b,w])=>b+","+-w).join(" "),g=Ce.useRef(null),x=y=>{const b=new DOMPoint(y.clientX,y.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if(sa(e,w))return d(e);d(null),s(w)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:y,east:b,north:w,south:M},z)=>F.jsx("rect",{x:y,y:-w,width:b-y,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((y,b)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((y,b)=>!y.bridge&&F.jsx("polyline",{points:p(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((y,b)=>F.jsx("polyline",{points:p(y.points),strokeWidth:y.width+1.8,stroke:wa.edge},"edge"+b)),u.map((y,b)=>F.jsx("polyline",{"data-bridge":"",points:p(y.points),strokeWidth:y.width,stroke:wa.deck},"deck"+b))]}),e.buildings.map((y,b)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[F.jsx("rect",{x:-i/2,y:-f/2,width:i,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:to(!0,!1)})]}),(c.building||c.road||c.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{d(null),s(ht)},children:"중심 복원"})]})]})}function vu({onSiteRegion:e,commit:t,beginScene:s,records:n,setRecords:r,api:a,active:i,hidden:f,close:c,clearRef:o,onLight:l,photoMode:u}){const[h,d]=Ce.useState(""),[m,p]=Ce.useState([]),[g,x]=Ce.useState(En),y=!!g.city&&!h.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=Ce.useRef(null);Ce.useEffect(()=>()=>w.current?.abort(),[i,n]);const[M,z]=Ce.useState(null),[S,v]=Ce.useState(null),[k,C]=Ce.useState(ht),[j,U]=Ce.useState(null),A=Ce.useMemo(()=>xi(S,k),[S,k]),[D,B]=Ce.useState("now"),[N,W]=Ce.useState("now"),[V,L]=Ce.useState("clear"),[E,X]=Ce.useState(null),[K,he]=Ce.useState(!0),fe=Ce.useMemo(()=>Sn(A,k,E),[A,k,E]),ue=fe??E??180,we=Ce.useMemo(()=>dr(A,k,M),[A,k,M]),[ke,le]=Ce.useState(null),[De,ae]=Ce.useState(""),[O,se]=Ce.useState(""),[_,re]=Ce.useState(null),[G,ye]=Ce.useState(null),[Be,Se]=Ce.useState(null),Ue=Ce.useRef(null),q=Ce.useRef(null),J=Ce.useRef(null),[H,ve]=Ce.useState(!1);Qt.useImperativeHandle(t,()=>ee);function ce($,pe=G){const be=$.read();$.overview(pe)&&(J.current||(J.current=be),ve(!0))}function R($){return!J.current||!$?.move(J.current)?!1:(J.current=null,ve(!1),!0)}Ce.useEffect(()=>{if(!(!H||f||u||!G?.data))return ir(window,()=>a.current?.review,R)},[a,H,f,u,G?.data]);const Y=()=>a.current?.review,oe=bo.address||!!n,ne=()=>{w.current?.abort(),Ue.current?.abort(),Ue.current=null,se("")};function Q(){R(Y()),ne(),ye(null),Se(null),Y()?.site.apply(null)}Ce.useEffect(()=>{if(!G?.data)return;const $=a.current?.review?.element;if(!$)return;const pe=()=>{const be=a.current?.review;be?.element===$&&Se(be.site.summary())};return $.addEventListener("neo-site-layout",pe),pe(),()=>$.removeEventListener("neo-site-layout",pe)},[a,G?.data]),Ce.useEffect(()=>{o.current=Q}),Ce.useEffect(()=>{u&&R(a.current?.review)},[a,u]),Ce.useEffect(()=>()=>{o.current=null,Ue.current?.abort()},[o]);function ie($){de(),d($),w.current=zi($,g,n,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&p(pe)})}function de(){Q(),X(null),U(null),p([]),v(null),z(null),C(ht),le(null),ae("")}function P($){de(),U($),g.province||d($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6))}async function I($,pe){ne();const be=new AbortController;Ue.current=be,se($),ae("");try{const Te=await pe(be.signal);be.signal.aborted||Te()}catch(Te){be.signal.aborted||ae(Te instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Te.message||"지금은 불러올 수 없습니다.")}finally{Ue.current===be&&ne()}}async function ee($,pe,be,Te,Re,Oe){s?.();const Fe={...$,bearing:Sn($.data)??180,season:"now",day:"now",offset:ht,weather:"clear"},at=await bi(Y,Re,an=>an.site.apply(cn(Fe)));if(Re.aborted||!at)return;const{pin:Ut,regional:wn}=Fe;(Fe.data?.extra?.length||Fe.data?.places?.length&&fo(Fe,...at.dimensions).some(an=>an.kind!=="road"&&an.distance<100))&&ce(at,Fe),Oe&&e?.(Oe),x(be),X(null),C(ht),d(be.province?Te:pe||Ut.latitude.toFixed(6)+", "+Ut.longitude.toFixed(6)),U({...Ut,addressPin:Fe.addressPin,regional:wn,osm:Fe.osm,officialAddress:Fe.officialAddress}),he(!wn),v(Fe.data),z(Fe.terrain),le(Fe.forecast),ye(Fe),Se(at.site.summary()),l(at.light()),ae(wn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Fe.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Fe.data?!Fe.detail&&!Fe.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function T(){if(de(),x(En),d(""),!navigator.geolocation)return ae("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");I("위치 확인 중",async()=>{const $=await new Promise((Te,Re)=>navigator.geolocation.getCurrentPosition(Te,()=>Re(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=xa($.coords.latitude+", "+$.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const be=Ci(pe,$.coords.accuracy);return()=>{be.exact?(U(be),d(pe.latitude+", "+pe.longitude)):p([be]),ae(be.label+" · 지도에서 위치를 확인해 주세요.")}})}function Z($){const pe=$||h;q.current?.querySelector('input[type="search"]')?.blur();const be=!g.province&&xa(pe,{allowCenter:!1});if(be)return P(be);de(),I("주소 찾는 중",async Te=>{const Re=await Ai(pe,Te,n,g),[Oe]=Re;if(Re.length===1&&!Oe.confirmPlace&&!Oe.regional&&!Oe.missingRoads?.length&&(Oe.source!=="Esri_KR"||Oe.singleBuilding)){const Fe=await yo(Oe,Te,D==="now"&&N==="now"&&V==="clear",!0,!0);return()=>{U(Oe),v(Fe.data),he(!0),z(Fe.terrain),le(Fe.forecast),je({...Fe,offset:ht,bearing:Sn(Fe.data)??180,season:D,day:N,weather:V})}}return()=>{p(Re),Re.length?Re[0].warning&&!(Re[0].lot&&Re[0].verifyOnMap)?ae(Re[0].warning):Re[0].regional&&!y&&ae("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):ae("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function te($){re(null),I("현장 이동 중",async pe=>{const be=await yo($,pe,D==="now"&&N==="now"&&V==="clear",!0,!0);return()=>{U($),he(!0),C(ht),v(be.data),z(be.terrain),le(be.forecast),x(En),p([]),d($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6)),je({...be,offset:ht,bearing:E??Sn(be.data)??180,season:D,day:N,weather:V})}})}function me(){I("주변 지도 읽는 중",async $=>{const[pe,be]=await Promise.allSettled([Fi(j,$),_i(j,{signal:$})]);if(pe.status==="rejected")throw pe.reason;const Te=pe.value,Re=[];return ji(Te)?(be.status==="rejected"&&Re.push("먼 지형은 불러오지 못했습니다."),()=>{v(Te),z(be.value||null),he(!0),C(ht),k!==ht&&le(null),ae(Re.join(" "))}):()=>ae(Te.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const xe=j&&yi(j,k);function ge(){Q(),le(null),I("예보 확인 중",async $=>{const pe=await ma(xe,{signal:$,accepted:!0});return()=>{le(pe),W("now"),B("now")}})}Ce.useEffect(()=>{i||ne()},[i]);function Me(){if(!j&&(h.trim()||g.province||m.length)){if(!m.length)return Z();const pe=q.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!S&&!ke&&!G)return I("선택한 현장 불러오는 중",async pe=>{const be=await yo(j,pe,j.regional||D==="now"&&N==="now"&&V==="clear",!1,!0);return()=>{v(be.data),he(!j.regional),z(be.terrain),le(be.forecast),je({...be,osm:be.osm||j.osm,offset:ht,bearing:Sn(be.data,ht,E)??E??180,season:D,day:N,weather:V})}});if(ke&&ke.expiresAt<=Date.now())return le(null),ae("예보가 만료되었습니다. 다시 조회해 주세요.");const $={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:va(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:xe||{latitude:36.8,longitude:127},bearing:ue,season:D,day:N,weather:V,data:K?A:null,terrain:K?M:null,offset:k,forecast:ke};G?.detail&&$.data&&G.data===$.data&&G.offset===$.offset&&G.pin?.latitude===$.pin.latitude&&G.pin?.longitude===$.pin.longitude&&G.forecast===$.forecast&&G.terrain===$.terrain&&G.season===$.season&&G.day===$.day&&G.weather===$.weather&&($.detail=G.detail),je($)}function je($){const pe=Y();if(!pe)return ae("3D 화면을 준비 중입니다.");try{const be=cn($);pe.site.apply(be),$.data&&(!G?.data||H&&($.data!==G.data||$.offset!==G.offset||$.bearing!==G.bearing))&&ce(pe,$),$.data||R(pe),ye($),Se(pe.site.summary()),l(pe.light()),$.detail&&Ue.current&&(Ue.current=null,se("")),c()}catch{Q(),ae("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Ce.useEffect(()=>{if(!G?.detail||i)return;let $=!1;const pe=cr(G.detail,()=>a.current?.review?.site,({forecast:be,terrain:Te,data:Re=G.data,detail:Oe=null})=>{if($||!a.current?.review)return;const Fe={...G,detail:Oe,forecast:be,terrain:Te,data:Re};try{a.current.review.site.apply(cn(Fe),!0),Re!==G.data&&(v(Re),Se(a.current.review.site.summary())),le(be),z(Te),ye(Fe),Oe||ae(be?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const at={...G,detail:Oe};a.current.review.site.apply(cn(at)),ye(at),ae(Oe?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{$=!0,pe()}},[a,G,i]),Ce.useEffect(()=>{if(!G)return;const $=new AbortController;let pe=!1;async function be(){if(!(document.hidden||pe||$.signal.aborted)){pe=!0;try{let Re=G;if(G.forecast)try{const Oe=await ma(G.pin,{signal:$.signal,accepted:!0});if($.signal.aborted)return;(Oe.time!==G.forecast.time||Oe.expiresAt!==G.forecast.expiresAt)&&(Re={...G,forecast:Oe},ye(Re),le(Fe=>Fe===G.forecast?Oe:Fe))}catch{if($.signal.aborted)return;if(le(null),G.data){const Oe={...G,forecast:null};a.current?.review?.site.apply(cn(Oe)),ye(Oe),ae("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else R(a.current?.review),ye(null),a.current?.review?.site.apply(null),ae("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Re.day==="now"||Re!==G)&&a.current?.review?.site.apply(cn(Re),!0)}catch{R(a.current?.review),ye(null),ae("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Te=setInterval(be,6e4);return document.addEventListener("visibilitychange",be),()=>{clearInterval(Te),$.abort(),document.removeEventListener("visibilitychange",be)}},[a,G]);const Ae=($,pe,be,Te)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":$,children:Object.entries(pe).map(([Re,Oe])=>F.jsx("button",{type:"button","aria-pressed":String(be)===Re,onClick:()=>Te(Re),children:Oe},Re))}),[Pe,ze]=Y()?.dimensions||[],Ne=Ce.useMemo(()=>G?.data?.full&&Pe&&ze?ps(G.data,G.bearing,G.offset,Pe,ze):null,[G,Pe,ze]),Xe=Be?.cutRoads||Ne?.road,ot=Be?.omitted||Ne?.building,Ze=Be?.cutBridges||Ne?.bridge,st=Ze?Xe?"도로·교량":"교량":"도로",jt=Ce.useMemo(()=>ms(G?.data,G?.addressPin,G?.offset),[G]),lt=Y()?.bounds(),Je=!!(G&&j&&!u&&!G.regional&&!f&&!O);return Ce.useEffect(()=>(ga(Je?()=>re([{...G.pin,label:"현재 현장",addressPin:G.addressPin,osm:G.osm,officialAddress:G.officialAddress}]):null),()=>ga(null)),[Je,G]),F.jsxs(F.Fragment,{children:[_&&G&&!f&&F.jsx(wi,{api:a,bearing:G.bearing,points:_,initialIndex:0,onPick:te,onClose:()=>re(null)}),G?.data?.places?.length>0&&!u&&lt&&Y().element.parentElement&&Fo.createPortal(F.jsx(xr,{canvas:Y().element,state:G,dimensions:Y().dimensions,onWake:()=>Y()?.site?.wake?.()}),Y().element.parentElement),G&&!f&&lt&&Y().element.parentElement&&Fo.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":G.bearing,"data-buildings":G.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,lt.width-24)+"px"},children:[G.data&&!u&&F.jsx(gr,{canvas:Y().element,action:H?"내 건물 확대":"주변 조감도",onPress:()=>H?R(Y()):ce(Y())}),F.jsxs(mr,{canvas:Y().element,shown:G,overlap:!!(Xe||Ze||ot),children:[G.data?.missing||G.data?.truncated||!G.data&&G.emptyMap?F.jsx("span",{className:"ns-risk",children:G.emptyMap?"지도 자료 없음":G.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Xe||Ze||ot?F.jsx("span",{className:"ns-risk",children:Xe||Ze?st+" 겹침 가능 · "+(ot?"건물 겹침 가능":Ze?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):jt?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),Y().element.parentElement),i&&F.jsxs("div",{className:"ns-editor",ref:q,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),G?.data&&!u&&F.jsx("button",{type:"button",onClick:()=>{H?R(Y()):ce(Y()),c()},children:H?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:T,children:"내 위치"})]}),F.jsx(Mi,{region:g,onChange:$=>{de(),x($),d("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:ki(g),onKeyDown:$=>{$.key==="Enter"&&!$.nativeEvent.isComposing&&(h.trim()||y)&&!O&&($.preventDefault(),Z())},onChange:$=>ie($.target.value)}),F.jsx(Js,{label:"주소",disabled:!!O,onText:ie},JSON.stringify([g.province,g.city,g.town,O,h])),!b&&F.jsx("button",{type:"button",disabled:!h.trim()&&!y||!!O,onClick:()=>Z(),children:y?"지도":oe?"검색":"위치 설정"})]}),m.length>0&&F.jsx(Si,{api:a,bearing:E,openMap:y&&m[0]?.regional,points:m,onPick:P,onDirect:te,editor:!0,onAlternate:$=>{const pe=g.town&&(!/[읍면]$/.test(g.town)||g.village)?$.number:$.address;d(pe),Z(pe)}}),(g.province||m[0]?.regional||j?.regional)&&F.jsx(gs,{}),m[0]?.source==="OpenStreetMap"&&to(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:bo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:$=>{const pe=$.target.files[0];pe&&(de(),r(null),I("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const be=JSON.parse(await pe.text());if(!Array.isArray(be)||!be.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(be),ae("주소록 "+be.length+"건을 열었습니다.")}}))}})]}),j&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!j.regional&&F.jsx("button",{type:"button",disabled:!!O,onClick:me,children:"주변 지도 보기"}),bo.weather&&F.jsx("button",{type:"button",disabled:!!O,onClick:ge,children:"현재 예보 조회"})]})]}),O&&F.jsx("div",{role:"status",children:O}),De&&F.jsx("div",{role:"status",className:"ns-notice",children:De}),S&&F.jsxs(F.Fragment,{children:[Pe&&ze?F.jsx(br,{addressPin:va(j),data:A,offset:k,setOffset:$=>{ne(),le(null),C($)},bearing:ue,dimensions:[Pe,ze]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&F.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:K,onChange:$=>he($.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",fe!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[fe!=null&&F.jsx("button",{type:"button","aria-pressed":E==null,onClick:()=>X(null),children:"길 쪽"}),["북향","동향","남향","서향"].map(($,pe)=>F.jsx("button",{type:"button","aria-pressed":(fe==null?ue:E)===pe*90,onClick:()=>X(pe*90),children:$},$))]}),we&&F.jsx("small",{className:"ns-street",children:we}),S&&fe==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:$=>X(+$.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),Ae("계절",{now:"현재",...pr},D,$=>{B($),le(null)}),Ae("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},N,W),F.jsx("b",{children:"날씨"}),Ae("날씨",eo,ke?"":V,$=>{L($),le(null)}),ke&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[eo[ke.weather]," · ",ke.temperature," °C · 풍속 ",ke.wind," m/s"]}),F.jsxs("small",{children:[ke.time.replace("T"," ")," 한국 시각부터 ",ke.periodHours,"시간 예보 · 강수량 ",ke.precipitation,"mm"]}),to(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",K&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Be&&G?.data===A&&K&&G.bearing===ue&&G.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Be.buildings,"개",Be.illustrated?" · 대장 면적 기반 배치 추정 "+Be.illustrated+"개":""," · 겹친 윤곽 ",Be.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Be.cutRoads,"곳",Be.cutBridges?" · 교량 "+Be.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{de(),x(En),r(null),d(""),W("now"),B("now"),L("clear"),l(Y()?.light()),c()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!O,onClick:Me,children:"3D에 적용"})]})]})]})}function yr(e,t,s,n){if(!(n>0))return[];const r=e.filter(f=>f.jimok==="과"&&f.points?.length>=3).map(f=>({a:f,d:He(f,t,!0)})).filter(f=>f.d<s*s).sort((f,c)=>f.d-c.d),a=[];let i=3200;for(const{a:f}of r){const[c,o]=hs(f.points),l=Math.hypot(c,o),u=c/l,h=o/l,d=([v,k])=>v*u+k*h,m=([v,k])=>k*u-v*h,p=v=>{const k=f.points.map(v),C=Math.min(...k),j=Math.max(...k);return[(C+j)/2,(j-C)/2]},[g,x]=p(d),[y,b]=p(m),w=Math.max(1.3-x,d(t)-g-s),M=Math.min(x-1.3,d(t)-g+s),z=Math.max(1.3-b,m(t)-y-s),S=Math.min(b-1.3,m(t)-y+s);for(let v=Math.ceil(w/5);v<=M/5&&i>0;v++)for(let k=Math.ceil(z/4);k<=S/4&&i>0;k++,i--){const C=[u*(g+v*5)-h*(y+k*4),h*(g+v*5)+u*(y+k*4)],j=Math.hypot(C[0]-t[0],C[1]-t[1]);if(j>s)continue;const U=Lo(f.points,C,!0);!U.inside||U.min<1.69||f.holes?.some(A=>{const D=Lo(A,C,!0);return D.inside||D.min<1.69})||a.push({p:C,d:j})}if(!i)break}return a.sort((f,c)=>f.d-c.d).slice(0,n*5).map(f=>f.p)}const bs=14,Et=34,no=135,dn=1.24,ys=e=>e/2+(e<=6?2.1:4.6);function Vo(e,t,s,n,r=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Et)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let i=2;i<=Et-2;i++){const f=i/Et,c=s(e.en.map((o,l)=>o+(t.en[l]-o)*f),1.14);if(!c||e.top+(t.top-e.top)*f-2.48*f*(1-f)-c.y<5)return}const a=new $e(0,1,0);for(let i=0;i<e.studs.length;i++){const f=e.studs[i],c=t.studs[i];let o=new $e(f[0],e.top,f[2]);for(let l=1;l<=r;l++){const u=l/r,h=new $e(f[0]+(c[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(c[2]-f[2])*u),d=h.clone().sub(o),m=d.length(),p=new ni().setFromUnitVectors(a,d.normalize()),g=h.clone().lerp(o,.5);n.push([g.x,g.y,g.z,.032,m,.032,0,2698545,!1,p]),o=h}}return!0}const zn=(e,t)=>e[0]-t[0]||e[1]-t[1],Rt=e=>e[0]+","+e[1],wr=(e,t,s)=>{const n=t[0]-e[0],r=t[1]-e[1],a=s[0]-t[0],i=s[1]-t[1];return n*a+r*i>0&&Math.abs(n*i-r*a)<1e-7},Mr=Math.tan(Math.PI/8);function No(e,t,s){const n=t[0]-e[0],r=t[1]-e[1],a=s[0]-t[0],i=s[1]-t[1],f=n*a+r*i;return f>0&&Math.abs(n*i-r*a)<=f*Mr}const kr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function To(e){return ws(e)}const Sr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function zr(e,t){return!Sr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function Cr(e){if(e.roads.length<2)return e;const t=new Map;if(ws(e.roads,t,e.full?.roads),!t.size)return e;function s(r){const a=new Set,i=[];for(const f of r){const c=t.get(f);c?a.has(c)||(a.add(c),i.push(c)):i.push(f)}return i}const n={...e,roads:s(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:s(e.full.roads)}),n}function ws(e,t,s){const n=[],r=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of c.points){const h=o.at(-1);(!h||zn(h,u))&&o.push(u)}if(o.length<2)continue;const l={...c,points:o,sourceRoad:c};n.push(l);for(const u of[0,o.length-1]){const h=Rt(o[u]);r.has(h)||r.set(h,[]),r.get(h).push({row:l,i:u})}}for(const{points:c}of n)for(let o=1;o<c.length-1;o++)r.delete(Rt(c[o]));if(s&&s.length>e.length){const c=new Set(e);for(const o of s)if(!c.has(o))for(const l of o.points)r.get(Rt(l))?.some(u=>u.row.bridge)&&r.delete(Rt(l))}const a=new Map;for(const c of r.values()){if(c.length!==2)continue;const[o,l]=c;if(o.row===l.row||!kr(o.row,l.row)||t&&!zr(o.row,l.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];No(u(o),o.row.points[o.i],u(l))&&a.set(Rt(o.row.points[o.i]),c)}const i=new Set,f=[];for(const c of n){if(i.has(c))continue;const o=a.has(Rt(c.points[0]));if(o&&a.has(Rt(c.points.at(-1)))||t&&!o&&!a.has(Rt(c.points.at(-1))))continue;const l=[];let u=c,h=o;const d=[];for(;u&&!i.has(u);){i.add(u),l.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const x of p){const y=d.at(-1),b=d.at(-2);y&&!zn(y,x)||(b&&wr(b,y,x)&&Math.hypot(x[0]-b[0],x[1]-b[1])<2e3&&d.pop(),d.push(x))}const g=a.get(Rt(p.at(-1)))?.find(x=>x.row!==u);u=g?.row,h=!!g?.i}zn(d[0],d.at(-1))>0&&d.reverse();const m={...c.sourceRoad,points:d};if(t){if(l.length>1)for(const p of l)t.set(p,m)}else f.push(m)}if(!t){for(const c of n)i.has(c)||f.push(c.sourceRoad);return f.sort((c,o)=>zn(c.points[0],o.points[0])||zn(c.points.at(-1),o.points.at(-1))||c.width-o.width)}}function Ar(e){if(!e.some(r=>r[8]))return new _o;const t=new _o(1,1,1,4,1,4),s=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let r=0;r<s.count;r++){const a=s.getX(r),i=s.getZ(r),f=Math.max(Math.abs(a),Math.abs(i));if(!f)continue;const c=Math.hypot(a,i);s.setX(r,f*a/c),s.setZ(r,f*i/c),n.getY(r)||n.setXYZ(r,a/c,0,i/c)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[n],t}function Ms(e,t,{e:s,s:n}){const r=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(r),i=e.get(s.line)||[];for(const f of[-1,1]){const c=n+f*s.r/r,o=Math.min(1.5,.38*s.r);c<-o||c>t.length+o||i.push({c:t,side:f,at:c,half:a})}i.length&&e.set(s.line,i)}function jr(e,t,s,n){if(!t?.length)return[];const{a:r,b:a,normalA:i,normalB:f,side:c,width:o}=e,l=[(r[1]-a[1])/n,(a[0]-r[0])/n],u=(b,w=l)=>b.map((M,z)=>M-c*(o/2+.15)*w[z]),h=u(r,i),d=u(a,f),[m,p]=s(h),[g,x]=s(d),y=[];for(const b of t){if(b.side!==c)continue;const{c:w,at:M,half:z}=b,S=(g-m)*w.dz-(x-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(g-m,x-p)||Math.abs(S)<.01)continue;const v=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(g-m)*v)*w.dx+(p-w.z+(x-p)*v)*w.dz;if(Math.abs(k-M)>1.6)continue;const C=v*n,j=z*n/Math.abs(S);if(C+j+1.2<0||C-j-1.2>n)continue;const U=h.map((B,N)=>B+(d[N]-B)*v),A=(d[0]-h[0])/n,D=(d[1]-h[1])/n;y.push({lo:C-j,hi:C+j,point:U,tx:A,tz:D})}return y}function Ur(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:n,hi:r,point:a,tx:i,tz:f})=>{if(t<=n-1.2||t>=r+1.2)return!1;const c=Math.hypot(i,f);for(let o=1;o<e.points.length;o++){const[l,u]=e.points[o-1],h=e.points[o][0]-l,d=e.points[o][1]-u,m=h*f-d*i;if(!m||Math.abs(m)<.5*c*Math.hypot(h,d))continue;const p=((a[0]-l)*f-(a[1]-u)*i)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const g=((a[0]-l)*d-(a[1]-u)*h)/m;if(Math.abs(g)<=(r-n)/2)return!0}return!1})}function Pr(e,t){const s=[];for(const{lo:r,hi:a}of e)for(const i of[r-1.2,r,a,a+1.2])i>.001&&i<t-.001&&s.push(i);function n(r){let a=0;for(const{lo:i,hi:f}of e)a=Math.max(a,1-Math.max(i-r,r-f,0)/1.2);return a}return{rows:s,depth:n}}const Ie=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Br=new Set(["school","university","kindergarten","college"]),Dr=new Set(["civic","government","public","hospital","train_station"]),Rr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),ks=new Set(["greenhouse","glasshouse"]),Ss=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),zs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Cs=new Set(["retail","supermarket","commercial","office","hotel"]),Wo=new Set(["factory","industrial","manufacture"]),Oo=new Set(["warehouse","hangar","shed"]);function As(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,n=e.length-1;s<e.length;n=s++)t=Math.max(t,Math.hypot(e[s][0]-e[n][0],e[s][1]-e[n][1]));return{area:Math.abs(Xt(e))/2,span:t}}function js(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let n=0,r=0,a=0,i=0,f=e.shops?.length||0,c=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:m,span:p}=As(h?.points),g=Number(h?.height)||0,x=Number(h?.floors||h?.levels||h?.housingFloors)||0,y=s.length>0&&Array.isArray(h?.points)&&h.points.length>0&&s.some(b=>He(b,h.points[0],!0)===0);(g>=16||x>=5)&&c++,h?.industrial===!0||Wo.has(d)||Oo.has(d)||!h?.residential&&(y||!d&&x<=3&&(!g||g<=15)&&(p>=20&&m>=240||(x===1||!x&&g>0&&g<=9.5)&&p>=18&&m>=200))&&h?.industrial!==!1?(n++,r+=m,o+=m):ks.has(d)||Ss.has(d)?(a++,o+=m):zs.has(d)||h?.residential&&x>0&&x<=3?(i++,o+=m):Cs.has(d)?(f++,o+=m):(h?.residential||d==="apartments")&&(o+=m)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&n>=1||n>=3&&(n>=(i+f)*.35||r>=o*.4)||n>=2&&r>=1400&&f<=3&&c<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&i>=1)&&c<=2&&f<4?"rural":t.length>=3||f>0||c>0?"urban":null}function Ir(e,t,s){const n=e.points;if(!s?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const r=n.reduce(([i,f],[c,o])=>[i+c/n.length,f+o/n.length],[0,0]);if(!s.some(i=>He(i,r,!0)===0&&n.every(([f,c])=>He(i,[.8*f+.2*r[0],.8*c+.2*r[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:i,area:f}=As(n),c=f/i;if(i>=22&&c>=4&&c<=10&&i>=3.5*c&&n.every(([o,l],u)=>{const[h,d]=n[(u+1)%4],[m,p]=n[(u+3)%4];return Math.abs((h-o)*(m-o)+(d-l)*(p-l))<.06*f}))return Ie.greenhouse}return Ie.barn}function Fr(e,t,{kind:s,levels:n,hall:r,district:a,area:i=0,span:f=0,inIndustrialZone:c=!1,crops:o}={}){const l=Ie,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return l.apartment;if(ks.has(u))return l.greenhouse;if(Ss.has(u))return l.barn;if(Rr.has(u))return l.religious;if(Br.has(u))return l.school;if(Dr.has(u))return l.civic;if(e.industrial===!0)return Oo.has(u)?l.warehouse:Wo.has(u)?l.factory:r>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(zs.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Cs.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return l.other;if(e.residential)return n>=5||t>=16?l.apartment:l.house;if(!c&&n===1){const h=Ir(e,t,o);if(h)return h}if(e.industrial!==!1){if(Oo.has(u))return l.warehouse;if(Wo.has(u))return l.factory;if(r>0&&n===1)return r>=32?l.warehouse:l.factory}return e.size?l.other:(c||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||i>=420)&&n===1?l.warehouse:l.factory:a==="rural"?n===1&&f>=17&&i>=150&&e.industrial!==!1?l.warehouse:n<=2&&t<=9?l.house:n<=4?l.shop:l.other:a==="urban"?n<=8&&t<=30?l.shop:l.other:t>=6&&t<=20&&n>=2&&n<=5&&s!==5?l.shop:l.other}const Us=new Set(["primary","secondary","tertiary"]),Ps=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),_r=new Set(["asphalt","paved"]),Er=new Set(["driveway","parking_aisle","alley"]),Lr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),oo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Un=e=>e!=null&&!["no","false","0"].includes(String(e));function Vr(e){return e.frontage===!1?!1:(Us.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Un(e.bridge)&&!Un(e.tunnel)&&!e.tracktype&&!Un(e.ramp)&&!Un(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Ps.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Go(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function wo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?Go(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Go(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Nr(e){const t=[],s=new Set;for(const n of e.slice(0,650)){if(!n||s.has(n))continue;s.add(n);const r=n.points;if(!Array.isArray(r)||r.length<3||r.length>128||!r.every(oo))continue;let a=0,i=0;for(const[o,l]of r)a+=o,i+=l;const f=Number(n.floors??n.levels??n.housingFloors)||0,c=Lr.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/r.length,i/r.length,c])}return t}function Tr(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))oo(s?.point)&&t.push(s.point);return t}function Wr({a:e,dx:t,dy:s,length:n},r,a){let i=0,f=0;for(const[c,o,l]of r){const u=c-e[0],h=o-e[1],d=u*t+h*s;if(d>=-30&&d<=n+30&&Math.abs(t*h-s*u)<=60){if(++i>=3)return!0;l&&f++}}return!!(i>=2&&(f>=1||a.some(([c,o])=>{const l=c-e[0],u=o-e[1],h=l*t+u*s;return h>=-25&&h<=n+25&&Math.abs(t*u-s*l)<=48})))}function Or({line:e,a:t,dx:s,dy:n,length:r},a,i){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Er.has(e.service)||e.surface&&!_r.has(e.surface)||a.length<6)return!1;let f=0,c=0,o=0;for(const[l,u,h]of a){const d=l-t[0],m=u-t[1],p=d*s+m*n,g=Math.abs(s*m-n*d);p>=-25&&p<=r+25&&g<=55&&(f++,h&&o++,p>=-18&&p<=r+18&&g<=36&&c++)}return!!(a.length>=10&&f>=6&&c>=3||f>=4&&c>=2&&(o>=2||i.some(([l,u])=>{const h=l-t[0],d=u-t[1],m=h*s+d*n;return m>=-25&&m<=r+25&&Math.abs(s*d-n*h)<=45})))}function Gr(e,t){const{line:s,a:n,dx:r,dy:a,length:i}=e;let f=0,c;for(const o of t){if(o.line===s||!(o.oneway||e.oneway)||Math.abs(o.dx*r+o.dy*a)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],h=l*r+u*a,d=h+o.length*(o.dx*r+o.dy*a),m=Math.max(0,Math.min(h,d)),p=Math.min(i,Math.max(h,d));if(p<=m)continue;const g=p-m<Math.min(4,.6*i,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((m+p)*.5-h)/(d-h),y=r*u-a*l+x*o.length*(r*o.dy-a*o.dx),b=(s.width+o.line.width)*.5;if(Math.abs(y)<b*.55||Math.abs(y)>b+10)continue;const w=y>0?1:2;if(g){const M=c;if(c={q:o,side:w,span:p-m},!M||M.side!==w||M.q.line!==o.line||M.q.index+1!==o.index||M.q.dx*o.dx+M.q.dy*o.dy<1-1e-8||Math.abs(o.dx*r+o.dy*a)<1-1e-8||M.span+p-m<i-1e-8)continue}f|=w}return f}function Hr(e,t,s){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=s*r;(n<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(r):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function qr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Nr(t),n=Tr(e.shops),r=js(e)==="urban",a=[],i=[];let f=2048;const c=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!Vr(u)||!Array.isArray(u.points))continue;const h=wo(u,1),d=wo(u,-1),m=h!==null||d!==null;(h||d?c:o).push({line:u,explicit:m})}for(const{line:u,explicit:h}of c.concat(o).slice(0,130)){const d=Un(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!oo(p)||!oo(g))continue;const x=g[0]-p[0],y=g[1]-p[1],b=Math.hypot(x,y);b>=.05&&a.push({line:u,explicit:h,oneway:d,index:m,a:p,b:g,dx:x/b,dy:y/b,length:b})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:h,a:d,b:m,dx:p,dy:g,explicit:x}=u,y=h.lanes>=4&&h.width>=10&&(Ps.has(h.surface)||!h.surface&&r),b=Us.has(h.roadClass)&&h.width>=5&&(y||Wr(u,s,n)),w=r&&Or(u,s,n);if(!x&&!b&&!w)continue;const M=Gr(u,a),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||wo(h,S)===!1)continue;const v=Go(h,S)??z,k=S*(h.width*.5+v*.5+.15),C=([A,D])=>[A-g*k,D+p*k],j={a:C(d),b:C(m),width:v,owner:h,side:S},U=l.get(S);if(U?.line===h&&Hr(U,{...u,edge:j},k),l.set(S,{...u,edge:j}),i.push(j),i.length===384)return i}}return i}const Sa=e=>Number.isFinite(e)&&Math.abs(e)<=Mt+.01,Xr=e=>Array.isArray(e)&&e.length===2&&Sa(e[0])&&Sa(e[1]),ra=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Xr),Mo=e=>ra(e,3)&&Math.abs(Xt(e))>2,ko=(e,t)=>Array.isArray(e)?e.slice(0,t):[],ao=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Ho=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Yr({latitude:e,longitude:t}={}){const s=[[0,-Mt],[0,Mt],[1,-Mt],[1,Mt]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,r=2**14,a=2*Math.PI*6378137*Math.cos(n)/r,i=(t+180)*r/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*r/2;s.push([0,(Math.round(i)-i)*a],[1,(f-Math.round(f))*a])}return(n,r)=>s.some(([a,i])=>Math.abs(n[a]-i)<.05&&Math.abs(r[a]-i)<.05)}function Zn(e,t,s,n){const r=ao(t,s);if(r<2)return!1;const a=(s[0]-t[0])/r,i=(s[1]-t[1])/r,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*i,c=u=>(u[0]-t[0])*i-(u[1]-t[1])*a,o=f(e.a),l=f(e.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=r+1.5&&Math.abs(o-l)>=.96*ao(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=n}function Kr(e,t,s,n){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const i of t){if(!["wall","fence"].includes(i.kind))continue;const f=Ho(i.a,i.b,.5);for(const c of s){const o=c.points;if(a-=o.length,a<0)return;if(c.holes?.length||!o.some((h,d)=>{const m=o[(d+1)%o.length];return!n(h,m)&&Zn(i,h,m,8)}))continue;const l=He(c,f,!0);if(l<.25||l>64)continue;r.every(h=>!ra(h?.points,2)||(a-=h.points.length,a<0)?!1:He(h,f,!1)>(Math.sqrt(l)+(h.width/2||2.5)+.5)**2)&&(i.residential=!0);break}}}function $r(e){const t=[],s=Yr(e?.origin||{}),n=new Set;let r=1600;function a(o,l,u,h=!1,d,m=!1,p=!1){const g=ao(o,l);if(g<.5||g>r||t.length>=160||s(o,l))return;const x=[o,l].map(y=>y.map(b=>Math.round(b*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),r-=g,t.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of ko(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!ra(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],h=o.points[l];if(s(u,h)||t.some(d=>Zn(d,u,h,1.6)||Zn({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const i=ko(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Mo(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Xt(o.points))>=240});if(!i.length)return t;if(!e.estates?.length)return Kr(e,t,i,s),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let c=5e5;for(const o of ko(e.estates,20)){if(!Mo(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Mo))continue;const h=u.reduce((m,p)=>m+p.length,l.length),d=m=>(c-=h,c>=0&&He(o,m,!0)===0);if(!i.some(m=>m.points.every(d))){if(c<0)break;continue}for(let m=0;m<l.length;m++){const p=l[m],g=l[(m+1)%l.length],x=ao(p,g);if(s(p,g))continue;for(const v of f)!v.residential&&Zn(v,p,g,1.5)&&(v.residential=!0);if(x<6||t.length>=160||r<.5)continue;const y=(g[0]-p[0])/x,b=(g[1]-p[1])/x,w=v=>(v[0]-p[0])*y+(v[1]-p[1])*b,M=v=>Math.abs((v[0]-p[0])*b-(v[1]-p[1])*y)<1.5;if(t.some(v=>M(v.a)&&M(v.b)&&Math.min(w(v.a),w(v.b))<x&&Math.max(w(v.a),w(v.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let v=0;v<z&&(a(Ho(p,g,v/z+S),Ho(p,g,(v+1)/z-S),"hedge",!0),!(t.length>=160||r<.5));v++);}}return t}const Zr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),za=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Ca=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Jr(e,t,s,n,r,a){const i=a*a;for(const f of e){const c=f.b[0]-f.a[0],o=f.b[1]-f.a[1],l=Math.hypot(c,o);if(l<.4||Math.abs((c*n+o*r)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*c+(s-f.a[1])*o)/(l*l))),h=f.a[0]+c*u-t,d=f.a[1]+o*u-s;if(h*h+d*d<=i)return!0}return!1}function Qr(e,t,s,n,r){for(const a of e){if(a.owner!==t||a.side!==s)continue;const i=a.b[0]-a.a[0],f=a.b[1]-a.a[1],c=i*i+f*f;if(c<.01)continue;const o=((n-a.a[0])*i+(r-a.a[1])*f)/c;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function el(e,t,s=[],n=[]){const r=t?.elevation;if(typeof r!="function"||!Array.isArray(e?.roads))return[];const a=[];let i=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||i<4)break;if(!f||f.bridge||f.tunnel||!Zr.has(f.roadClass)||za.has(f.highway)||za.has(f.subclass))continue;const c=Number(f.width);if(!Number.isFinite(c)||c<3.5||c>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=c*.5;for(let l=1;l<f.points.length&&a.length<96&&i>=4;l++){const u=f.points[l-1],h=f.points[l];if(!Ca(u)||!Ca(h))continue;const d=h[0]-u[0],m=h[1]-u[1],p=Math.hypot(d,m);if(p<3.5)continue;const g=d/p,x=m/p,y=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const w=-x*b,M=g*b,z=[];for(let S=0;S<y;S++){const v=S/y,k=(S+1)/y,C=(v+k)*.5,j=u[0]+d*C,U=u[1]+m*C;if(Math.max(Math.abs(j),Math.abs(U))>Mt-4)continue;const A=Qr(s,f,b,j,U),D=r(j+w*o,U+M*o),B=r(j+w*(o+A+4.5),U+M*(o+A+4.5)),N=r(j+w*(o+A+9),U+M*(o+A+9));if(![D,B,N].every(Number.isFinite))continue;const W=N-D,V=B-D;let L=null,E=0,X=0;if(W>=2&&V>=.65?(L="retaining",E=o+(A>0?A+.42:.52),X=Math.min(4.2,Math.max(2,Math.round(W*10)/10))):W<=-2&&V<=-.65&&A===0&&(L="guardrail",E=o+.36,X=.83),!L)continue;const K=j+w*E,he=U+M*E;if(Jr(n,K,he,g,x,2.4))continue;const fe=z[z.length-1];fe&&fe.kind===L&&Math.abs(fe.offsetDist-E)<.35&&Math.abs(fe.t1-v)<1e-6?(fe.t1=k,fe.height=Math.max(fe.height,X)):z.push({t0:v,t1:k,kind:L,offsetDist:E,height:X})}for(const S of z){if(a.length>=96||i<4)break;const v=(S.t1-S.t0)*p;if(v<4)continue;const k=Math.min(v,i),C=S.t0+k/p,j=[u[0]+d*S.t0+w*S.offsetDist,u[1]+m*S.t0+M*S.offsetDist],U=[u[0]+d*C+w*S.offsetDist,u[1]+m*C+M*S.offsetDist];i-=k,a.push({a:j,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function Bs(e,t,s,n,r=[0,0],a,i=null){const f=qr(e),c=$r(e),o=[],l=i?el(e,i,f,c):[];if(!f.length&&!c.length&&!l.length)return o;const u=(v,k)=>v&&v[0]*v[0]+v[1]*v[1]>4/3?Math.hypot(...v)*(k/2+.15):0,h=f.reduce((v,k)=>Math.max(v,k.width*.5+.75,u(k.normalA,k.width),u(k.normalB,k.width)),2),d=new Map,m=v=>Math.floor(v/14),p=e.full||e;let g=42e3,x=12e5;function y(v,k,C=!1,j=!1,U=!1,A=!1){const D=v.points;if(!D?.length)return;let B=1/0,N=1/0,W=-1/0,V=-1/0;for(const[X,K]of D)B=Math.min(B,X),W=Math.max(W,X),N=Math.min(N,K),V=Math.max(V,K);const L=k+h,E={row:v,r:k,closed:C,gate:j,building:U,road:A,cost:D.length+(v.holes||[]).reduce((X,K)=>X+K.length,0)};for(let X=m(B-L);X<=m(W+L);X++)for(let K=m(N-L);K<=m(V+L);K++){if(--g<0)return;const he=X*100+K;d.has(he)||d.set(he,[]),d.get(he).push(E)}}for(const v of p.roads||[])v.bridge||y(v,Math.min(20,v.width/2||2.5)+.33,!1,!1,!1,!0);for(const v of p.buildings||[])y(v,.32,!0,!1,!0);for(const v of e.extra||[])y(v,.32,!0,!1,!0);for(const v of p.land||[])["water","beach"].includes(v.kind)&&y(v,.3,!0);for(const v of e.gates||[])y({points:[v]},2.5,!1,!0);const b=new Set;for(const v of e.roads||[])!v.bridge&&He(v,r,!1)<(v.width/2)**2&&b.add(v);const w=(v,k,C,j,U,A=!1,D="walk",B=k)=>{const[N,W]=t(v);if(Math.max(Math.abs(v[0]),Math.abs(v[1]))+k>Mt||sa(e,v)||!b.has(C)&&Math.abs(N)<s/2+k+1&&Math.abs(W)<n/2+k+1)return!1;const V=D==="guardrail"||D==="retaining";for(const{row:L,r:E,closed:X,gate:K,building:he,road:fe,cost:ue}of d.get(m(v[0])*100+m(v[1]))||[]){if(L===C||K&&D==="walk"||A&&he)continue;if((x-=ue)<0)return!1;const we=K?(L.points[0][0]-v[0])**2+(L.points[0][1]-v[1])**2:He(L,v,X),ke=V&&fe?Math.max(.5,E-.33+B+.08):E+k;if(we<ke*ke&&!(U.length&&Ur(L,j,U)))return!1}return!0},M=(v,k,C,j,U,A,D,B)=>{if(w(v,k,A,D,B))return C;if(!w(v,k,A,D,B,!0))return 0;const N=v[0]-j*(C*.5+.15),W=v[1]-U*(C*.5+.15),V=(d.get(m(v[0])*100+m(v[1]))||[]).filter(E=>E.building);for(const E of V)if((x-=E.cost)<0||He(E.row,[N,W],!0)<.22*.22)return 0;const L=[C,1.5,1.15,.85].filter((E,X,K)=>E<=C&&(X===0||K[X-1]-E>.05));e:for(const E of L){const X=(E+.15)*.5,K=N+j*X,he=W+U*X;for(const fe of V){if((x-=fe.cost)<0)return 0;if(He(fe.row,[K,he],!0)<(X+.12)**2)continue e}return E}return 0};let z=9e3;function S(v){const{a:k,b:C,owner:j,kind:U="walk",residential:A,side:D,normalA:B,normalB:N}=v,W=v.width??(U==="hedge"?.76:A?.5:.24),V=C[0]-k[0],L=C[1]-k[1],E=Math.hypot(V,L);if(!(E>.05))return;const X=Math.ceil(E/1.25),K=_=>[k[0]+V*_/X,k[1]+L*_/X],he=U==="walk"?-L/E*(D||1):0,fe=U==="walk"?V/E*(D||1):0,ue=U==="walk"&&j?jr(v,a?.get(j),t,E):[],we=Math.hypot(W/2,E/(2*X)),ke=u(B,W),le=u(N,W),De=ke&&!w(k,ke,j,0,ue,!1,U,W/2),ae=le&&!w(C,le,j,E,ue,!1,U,W/2);let O=-1,se=W;for(let _=0;_<=X;_++){if(--z<0||x<0||g<0||o.length>=420)return;const G=_<X&&!(_===0&&De)&&!(_===X-1&&ae)?U==="walk"?M(K(_+.5),we,W,he,fe,j,(_+.5)*E/X,ue):w(K(_+.5),we,j,(_+.5)*E/X,ue,!1,U,W/2)?W:0:0;if(G>0)O<0?(O=_,se=G):G<se&&(se=G);else if(O>=0){if((_-O)*E/X>=Math.min(E,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const ye={a:K(O),b:K(_),kind:U,width:W,...v.height!=null?{height:v.height}:{},...v.agri?{agri:!0}:{},...v.stone?{stone:!0}:{},residential:A,side:D,dropA:O>0,dropB:_<X,...U==="walk"&&se<W-1e-6?{backLimit:se-W*.5}:{},normalA:O===0?B:null,normalB:_===X?N:null},Be=O*E/X;if(ue.length&&(ye.bands=ue.filter(Se=>Se.hi+1.2>Be&&Se.lo-1.2<_*E/X).map(Se=>({lo:Se.lo-Be,hi:Se.hi-Be}))),U==="walk"&&(ye.normalA||ye.normalB)){const Se=H=>H?(V*H[0]+L*H[1])/E:0,Ue=D*(Se(ye.normalB)-Se(ye.normalA)),q=(_-O)*E/X,J=ye.backLimit??W/2;q+Math.min((-W/2-.15)*Ue,J*Ue)>.001?o.push(ye):Ue<0&&ye.dropA!==ye.dropB&&!ye.bands?.length&&(ye.backLimit=Math.min(J,(q-.02)/-Ue),o.push(ye))}else o.push(ye)}O=-1,se=W}}}for(const v of f)S(v);for(const{a:v,b:k,width:C}of o)y({points:[v,k]},C/2);for(const v of c)S(v);for(const v of l)S(v);return o}const So=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Aa(e,t){const s=[],n=new Map;for(const a of e){const i=a.width/2;if(!(i>=1.25))continue;let f=0;for(let c=1;c<a.points.length;c++){const[o,l]=a.points[c-1],[u,h]=a.points[c],d=Math.hypot(u-o,h-l);d<.01||(s.push({line:a,x:o,z:l,u,v:h,start:f,length:d,r:i,dx:(u-o)/d,dz:(h-l)/d,left:Math.min(o,u)-i,right:Math.max(o,u)+i,low:Math.min(l,h)-i,high:Math.max(l,h)+i}),f+=d)}}function r(a,i,f,c,o){const l=a.r>=So(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(i,a.length)),h=(f.r+a.r*o+.55)/c,d=Math.min(18,h);let m=u-d,p=u+d;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([m,p]),t.set(a.line,x)}if(!l)return;const g=n.get(a.line)||[];if(h>18){let x=Math.max(-i,-h),y=Math.min(a.length-i,h);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const w=(a.x+i*a.dx-f.x)*f.dx+(a.z+i*a.dz-f.z)*f.dz,M=a.r*c+.55,z=(-M-w)/b,S=(f.length+M-w)/b,v=(-.55-w)*b,k=(f.length+.55-w)*b,C=(f.r+.55)*c;x=Math.max(x,Math.min(z,S),Math.min(v,k)-C),y=Math.min(y,Math.max(z,S),Math.max(v,k)+C)}y>x&&(m=Math.min(m,a.start+i+x),p=Math.max(p,a.start+i+y))}g.push([m,p]),n.set(a.line,g)}s.sort((a,i)=>a.left-i.left);for(let a=0;a<s.length;a++){const i=s[a];for(let f=a+1;f<s.length&&s[f].left<=i.right;f++){const c=s[f];if(i.line===c.line||i.high<c.low||i.low>c.high||i.r<So(i.line)&&c.r<So(c.line)&&!t||i.line.bridge===!0!=(c.line.bridge===!0))continue;const o=i.dx*c.dz-i.dz*c.dx,l=Math.abs(o);if(l<.14)continue;const u=c.x-i.x,h=c.z-i.z,d=(u*c.dz-h*c.dx)/o,m=(u*i.dz-h*i.dx)/o,p=c.r+(i.line.roadClass&&c.line.roadClass?1.2:0),g=i.r+(i.line.roadClass&&c.line.roadClass?1.2:0);if(d<-p||d>i.length+p||m<-g||m>c.length+g)continue;const x=Math.abs(i.dx*c.dx+i.dz*c.dz);r(i,d,c,l,x),r(c,m,i,l,x)}}for(const a of n.values())a.sort((i,f)=>i[0]-f[0]);return n}const qo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),tl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function nl(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const i=(a?.width||0)/2;if(!(!a||a.bridge===!0||qo.has(a.roadClass)||!(i>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[c,o]=a.points[f-1],[l,u]=a.points[f],h=Math.hypot(l-c,u-o);h<.05||s.push({line:a,x:c,y:o,dx:(l-c)/h,dy:(u-o)/h,len:h,r:i})}}if(!s.length)return e;let n=!1;const r=e.map(a=>{const i=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||qo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(i)||i.length<2)return a;let c=null;for(const l of[0,i.length-1]){const u=i[l],h=i[l===0?1:l-1],d=u[0]-h[0],m=u[1]-h[1],p=Math.hypot(d,m);if(p<.05)continue;const g=d/p,x=m/p;let y=!1,b=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,v=M.y+M.dy*z,k=Math.hypot(S-u[0],v-u[1]);if(k<=.05){y=!0;break}if(k>M.r+1.8)continue;const C=g*M.dy-x*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],A=M.y-u[1],D=(U*M.dy-A*M.dx)/C,B=(U*x-A*g)/C,N=M.r+Math.max(2.4,f*.8);if(D<=0||D>N||B<-.8||B>M.len+.8)continue;const W=Math.max(0,Math.min(M.len,B)),V=D+Math.abs(B-W);V<w&&(w=V,b=[M.x+M.dx*W,M.y+M.dy*W])}!y&&b&&(c??=i.map(M=>[M[0],M[1]]),c[l]=b)}if(!c)return a;n=!0;const o={...a,points:c};return t?.set(a,o),o});return n?r:e}function ol(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const c=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||qo.has(f.roadClass)||tl.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(c>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let l=1;l<o.length;l++){const[u,h]=o[l-1],[d,m]=o[l],p=Math.hypot(d-u,m-h);p>=1.2&&s.push({line:f,x:u,z:h,u:d,v:m,len:p,r:c,dx:(d-u)/p,dz:(m-h)/p})}}if(s.length<2)return[];const n=new Map,r=72;let a=null;for(let f=0;f<s.length;f++){const c=s[f];for(let o=f+1;o<s.length;o++){const l=s[o];if(c.line===l.line)continue;const u=c.dx*l.dz-c.dz*l.dx;if(Math.abs(u)<.32)continue;const d=l.x-c.x,m=l.z-c.z,p=(d*l.dz-m*l.dx)/u,g=(d*c.dz-m*c.dx)/u;if(p<-l.r*.6||p>c.len+l.r*.6||g<-c.r*.6||g>l.len+c.r*.6)continue;const x=c.x+c.dx*Math.max(0,Math.min(c.len,p)),y=c.z+c.dz*Math.max(0,Math.min(c.len,p)),b=x*x+y*y;if(a&&b>a.distance)continue;const w=Math.round(x*2)+":"+Math.round(y*2);let M=n.get(w);const z=[];if(p>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:p}),c.len-p>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-p}),g>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:g}),l.len-g>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-g}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,v)=>S.ang-v.ang);for(let S=0;S<z.length;S++){const v=z[S],k=z[(S+1)%z.length];if(v.line===k.line)continue;let C=k.ang-v.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const j=Math.round(v.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(j))continue;const U=Math.sin(C),A=Math.cos(C),D=(k.r+v.r*A)/U,B=(v.r+k.r*A)/U,N=Math.min(4.6,Math.max(1.8,Math.min(v.r,k.r)*.9)),W=N/Math.tan(C/2);if(D+W>v.avail+1.2||B+W>k.avail+1.2)continue;if(!M&&(M={centre:w,distance:b,corners:new Map},n.set(w,M),n.size>r&&(n.delete(a.centre),a=null),n.size===r))for(const G of n.values())(!a||G.distance>a.distance)&&(a=G);const V=[-v.dz,v.dx],L=x+v.dx*D+V[0]*v.r,E=y+v.dz*D+V[1]*v.r,X=L+v.dx*W,K=E+v.dz*W,he=L+k.dx*W,fe=E+k.dz*W,ue=X+V[0]*N,we=K+V[1]*N,ke=Math.atan2(K-we,X-ue);let le=Math.atan2(fe-we,he-ue)-ke;for(;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;const De=4,ae=[];for(let G=0;G<=De;G++){const ye=ke+le*G/De;ae.push([ue+Math.cos(ye)*N,we+Math.sin(ye)*N])}const O=L+(x-L)*.12,se=E+(y-E)*.12,_=v.r<=k.r?v.line:k.line,re=[];for(let G=0;G<De;G++)re.push([[O,.1192,se],[ae[G][0],.1192,ae[G][1]],[ae[G+1][0],.1192,ae[G+1][1]]]);M.corners.set(j,{line:_,tris:re})}}}}const i=[];for(const f of[...n.values()].sort((c,o)=>c.distance-o.distance))if(i.length+f.corners.size<=r&&i.push(...f.corners.values()),i.length===r)break;return i}function Ds(e,t,s){if(!e)return[[0,1,1]];const n=[];let r=0;for(const[a,i]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),c=Math.min(1,(i-t)/s);c<=r||(f>r&&n.push([r,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=c:n.push([Math.max(r,f),c,0]),r=c)}return r<1&&n.push([r,1,1]),n}function Rs(e,t){const s=[];for(let n=1;n<e.length-1;n++){const[r,a]=e[n],i=e[n-1],f=e[n+1],c=r-i[0],o=a-i[1],l=f[0]-r,u=f[1]-a,h=Math.hypot(c,o),d=Math.hypot(l,u);if(Math.min(h,d)<.01)continue;const m=1+(c*l+o*u)/(h*d);m<.5||t*Math.abs(c*u-o*l)/(h*d*m)>.45*Math.min(h,d)||(s[n]=[(o/h+u/d)/m,-(c/h+l/d)/m])}return s}const al=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Is(e,t,s){const n=e.points;if(e.bridge||!al.has(e.roadClass)||n.length<3||s.left<4)return e;const r=e.width,a=r/2;if(!(r>=3&&r<=40))return e;const i=[n[0]];let f=0;for(let c=1;c<n.length-1;c++){const o=n[c],[l,u]=o,h=l-n[c-1][0],d=u-n[c-1][1],m=n[c+1][0]-l,p=n[c+1][1]-u,g=Math.hypot(h,d),x=Math.hypot(m,p);f+=g;const y=Math.atan2(h*p-d*m,h*m+d*p),b=Math.abs(y);if(b<.045||b>1.96||Math.min(g,x)<.85){i.push(o);continue}const w=Math.tan(b/2),M=Math.min(Math.max(13,r*3.1),.43*Math.min(g,x)/w,Math.min(3.4,r*.29)/(1-Math.cos(b/2))),z=M*w,S=Math.max(3,Math.ceil(b/.063));if(M<a+3.2||S>s.left||t?.some(([A,D])=>A<f+z&&D>f-z)){i.push(o);continue}const v=h/g,k=d/g,C=Math.sign(y),j=l-v*z,U=u-k*z;i.push([j,U]);for(let A=1;A<S;A++){const D=b*A/S,B=M*Math.sin(D),N=C*M*(1-Math.cos(D));i.push([j+v*B-k*N,U+k*B+v*N])}i.push([l+z*m/x,u+z*p/x]),s.left-=S}return i.push(n.at(-1)),i.length===n.length?e:{...e,points:i}}function Xo(e){const t=Cr(e),s=new Map,n=nl(t.roads,s),r=n===t.roads?t:{...t,roads:n},a=new Map,i=Aa(r.roads,a),f={left:640},c=r.roads.map((l,u)=>{const h=Is(l,a.get(l),f);return h!==l&&s.set(t.roads[u],h),h});if(!s.size)return{visual:t,junctions:i};const o={...t,roads:c};return t.full&&(o.full={...t.full,roads:t.full.roads.map(l=>s.get(l)||l)}),{visual:o,junctions:Aa(c)}}const Gt=1024,ut=Gt/2;let sl,il;function ja(e=!1){const t=new Uint8Array(Gt*Gt*4);let s=3417;const n=()=>(s=s*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let f=function(l,u,h,d,m,p){const g=Math.cos(m),x=Math.sin(m),y=Math.ceil(Math.abs(g*h)+Math.abs(x*d)),b=Math.ceil(Math.abs(x*h)+Math.abs(g*d)),w=1/(h*h),M=1/(d*d);for(let z=Math.max(4,Math.floor(u)-b);z<=Math.min(ut-5,u+b);z++){const S=z-u;for(let v=Math.max(4,Math.floor(l)-y);v<=Math.min(ut-5,l+y);v++){const k=v-l,C=g*k+x*S,j=g*S-x*k;if(C*C*w+j*j*M>1||e&&p&&!a&&Math.abs(j)>d*(1-C*C*w))continue;const U=(i+z*Gt+v)*4;p&&z>(a?54:88)?(t[U]=Math.min(225,e?p*(j>0?1.18:.71):Math.max(t[U],p*(j>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},c=function(l,u,h,d,m,p){const g=Math.cos(h)*d,x=Math.sin(h)*d;if(f(l+g*.5,u+x*.5,d*.56,m,h,0),l+=g,u+=x,p>0){const y=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let b=-1;b<=1;b++){const w=h+y+b*(.48+n()*.6),M=b===0?.75+n()*.12:.55+n()*.24;c(l-b*b*g*.19,u-b*b*x*.19,w,d*M,m*.7,p-1)}}if(p<=2){const y=76+n()*66+.035*u;for(let b=0;b<(p?9:19);b++){const w=n()*6.283,M=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;f(l+Math.cos(w)*M,u+Math.sin(w)*M,z,z*(.34+.28*n()),w+n()*.8,y*(.58+n()*.58))}}},o=function(l,u,h,d,m,p){const g=Math.cos(h)*d,x=Math.sin(h)*d;f(l+g*.5,u+x*.5,d*.55,m,h,0);const y=l+g,b=u+x;if(p>0){const w=p>=3?3:2;for(let M=0;M<w;M++){const z=(M+.35)/w,S=l+g*z,v=u+x*z;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,v,C,d*(.54-.12*z)*(1+.18*n()),m*.66,p-1)}}o(y,b,h+(n()-.5)*.16,d*(.64+.1*n()),m*.72,p-1)}if(p<=2){const w=68+n()*58+.032*b,M=p?14:26;for(let z=0;z<M;z++){const S=h+(n()-.5)*2.35,v=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;f(y+Math.cos(S)*v,b+Math.sin(S)*v,k,k*(.14+.09*n()),S,w*(.54+n()*.54))}}};const a=r>=2,i=ut*((r&1)+(r>>1)*Gt);if(e){let l=function(u,h,d,m,p){const g=Math.cos(d)*m,x=Math.sin(d)*m;if(f(u+g*.5,h+x*.5,m*.53,.9+p*1.1,d,0),p)for(let y=-1;y<=1;y++){const b=y===0?1:.54+.36*n(),w=y*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-d);l(u+g*b,h+x*b,d+w,m*(y===0?.78:.63+.15*n()),p-1)}else{const y=85+n()*100,b=a?32:11;for(let w=0;w<b;w++){const M=w/b,z=d+(w%2?1:-1)*(.45+.86*n()),S=a?13+17*n():10+11*n(),v=u+g*M+Math.cos(z)*S*.84,k=h+x*M+Math.sin(z)*S*.84;f(v,k,S,S*(a?.14:.38+.19*n()),z,y*(.65+.58*n()))}}};l(256,5,Math.PI*.5,125,4);for(const u of[-1,1])l(256,80,1.57+u*.85,108,3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{c(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])c(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!e){const l=new Float32Array(ut*ut);for(const u of[51,22,9,4]){const h=Math.ceil(ut/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<ut;p++){const g=p/u,x=g%1;for(let y=0;y<ut;y++){const b=y/u,w=b%1,M=Math.floor(b)+Math.floor(g)*h;l[p*ut+y]+=m*((1-x)*((1-w)*d[M]+w*d[M+1])+x*((1-w)*d[M+h]+w*d[M+h+1]))}}}for(let u=0;u<ut;u++)for(let h=0;h<ut;h++){const d=(i+u*Gt+h)*4;if(!t[d+2])continue;const m=l[u*ut+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+m*1.75)),m<-51&&(t[d+2]=0)}}}return t}function Fs(e=!1){const t=e?il??=ja(!0):sl??=ja(),s=new xn(t,Gt,Gt);return s.generateMipmaps=!0,s.minFilter=nn,s.magFilter=Vt,s.needsUpdate=!0,s}const rl=new _e(7231815),ll=new _e(7886916),cl=[4877107,5798203,4152878,5337399].map(e=>new _e(e)),fl=[3694395,4549955,3167542].map(e=>new _e(e)),zo=2*Math.PI,Yo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function ul(e,t,s,n,r,a,i,f=0,c=null){const{pos:o,rgb:l,norm:u,uv:h,index:d}=e;let m=1021+((r+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=c===!0||p()<(i?.46:.24)&&c!==!1,x=g?fl:cl,y=x[Math.floor(p()*x.length)],b=g?ll:rl,w=n*(g?3.35+.75*p():2.78+.82*p()),M=a+zo*p();e.shadows.push({x:t,z:s,r:n,h:w,evergreen:g});function z(C,j,U,A,D,B,N,W,V,L,E){return o.push(t+C,f+j,s+U),u.push(A,D,B),l.push(N.r*W,N.g*W,N.b*W),h.push(V,L,E),o.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const v=o.length/3,k=g?w*.82:w*.68;for(let C=0;C<6;C++){const j=M+C*zo/6,U=Math.cos(j),A=Math.sin(j);z(.072*n*U,0,.072*n*A,U,0,A,b,.52,C,0,-1),z((g?.018:.022)*n*U,k,(g?.018:.022)*n*A,U,0,A,b,.82,C,k,-1);const D=v+C*2,B=v+(C+1)%6*2;d.push(D,D+1,B,D+1,B+1,B)}for(let C=0;C<10;C++){const j=M+2.39996*C,U=Math.cos(j),A=Math.sin(j),D=C/9,B=g?w*(.18+.54*D):w*(.245+.21*D),N=g?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),W=n*Math.sqrt(Math.max(.04,1-N*N))*(g?.62*(1-.42*D):.92),V=g?Math.min(w*1.02,B+w*(.28-.08*D)+.06*w*(p()-.5)):w*(.7+.31*D+.19*(p()-.5)),L=n*N;if(C<5){const K=o.length/3;for(let he=0;he<3;he++){const fe=j+zo*he/3,ue=Math.cos(fe),we=Math.sin(fe);z(n*.042*ue,B,n*.042*we,ue,0,we,b,.66,he,B,-1)}z(U*L*.72,B+(V-B)*.72,A*L*.72,U,0,A,b,.72,1,V,-1),d.push(K,K+1,K+3,K+1,K+2,K+3,K+2,K,K+3)}const E=(g?2:0)+Math.floor(p()*2),X=(i?.78:.86)*(.72+.28*p());S(o.length/3);for(const[K,he]of[[-1,0],[1,0],[1,1],[-1,1]]){const fe=g&&he>0?.52:1,ue=U*L*he-A*W*K*fe,we=A*L*he+U*W*K*fe,ke=(E%2+.5+.496*K)*.5,le=(Math.floor(E/2)+.004+.992*he)*.5,De=Math.min(.92,X*(.34+.48*he+.12*D));z(ue,B+(V-B)*he,we,U*.82-A*K,-.12+.78*he,A*.82+U*K,y,De,ke,le,g?1:0)}}}const Co=new Map;function hl(e,t){let s=Co.get(t);s||(s={texture:Fs(t),users:0},Co.set(t,s)),s.users++;function n(){e.removeEventListener("dispose",n),--s.users===0&&(Co.delete(t),s.texture.dispose())}return e.addEventListener("dispose",n),s.texture}function Ko(e,t,s,n,r=null){if(!s.pos.length)return;const a=new kt;for(const[o,l]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))a.setAttribute(o,new Ye(l,3));a.setIndex(s.index);const i=new en({side:on,vertexColors:!0}),f=hl(i,!!r);i.customProgramCacheKey=()=>"map-tree-sprays-v4-"+r,i.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const c=new pt(a,i);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(c)}function dl(e,t=!1){const s=Yo();let n=e?20117:8581;const r=()=>(n=n*16807%2147483647)/2147483647,a=new _e(e?8410428:7496020),i=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(g=>new _e(g)),f=Math.PI*2,c=e?3.08:2.68;function o([g,x,y],b,w,M,z,S,v,k,C){const j=1/Math.max(1,Math.hypot(g,y));return s.pos.push(g*j,Math.min(c,x),y*j),s.norm.push(b,w,M),s.rgb.push(z.r*S,z.g*S,z.b*S),s.uv.push(v,k,C),s.pos.length/3-1}function l([g,x,y],b,w,M){return[g+Math.cos(b)*w,x+M,y+Math.sin(b)*w]}function u(g,x,y,b,w=4){const M=Math.atan2(x[2]-g[2],x[0]-g[0]),z=Math.atan2(Math.hypot(x[2]-g[2],x[0]-g[0]),x[1]-g[1]),S=s.pos.length/3;for(let v=0;v<w;v++){const k=f*v/w,C=Math.cos(k),j=Math.sin(k),U=C*Math.cos(z)*Math.cos(M)-j*Math.sin(M),A=C*Math.cos(z)*Math.sin(M)+j*Math.cos(M),D=-C*Math.sin(z);for(const W of[g,x]){const V=W===g?y:b;o([W[0]+V*U,W[1]+V*D,W[2]+V*A],U,D,A,a,.68+W[1]*.12,v,W[1],-1)}const B=S+2*v,N=S+2*((v+1)%w);s.index.push(B,B+1,N,B+1,N+1,N)}}function h(g,x,y,b,w){const M=(e?2:0)+(r()<.5?0:1),z=i[Math.floor(r()*3)],S=c-g[1],v=l(g,x,y,Math.min(b,S*(.72+.27*r()))),k=(r()-.5)*Math.min(w*.48,Math.max(0,c-v[1])),C=s.pos.length/3;for(const[j,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const A=l(U?v:g,x+Math.PI/2,w*j,k*j),D=Math.cos(x)-Math.sin(x)*j*.74,B=Math.sin(x)+Math.cos(x)*j*.74,N=(.57+.69*A[1]/c)*(.67+.52*U);o(A,D,.23+.73*U,B,z,N,(M%2+.5+.494*j)*.5,(Math.floor(M/2)+.006+.988*U)*.5,e?1:0)}s.index.push(C,C+1,C+2,C,C+2,C+3)}const d=g=>[.038*Math.sin(g*6),g*c,.047*Math.sin(g*4)],m=e?t?18:29:t?12:16;let p=d(0);for(let g=0;g<m;g++){const x=g/(m-1),y=e?.22+.67*x:.235+.37*x,b=d(y),w=g*2.39996+.45*r(),M=U=>.065*Math.pow(1-U,.84)+.005;u(p,b,M(p[1]/c),M(y),g?5:9),p=b;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*r(),S=e?.04+.15*r():.34+.27*r()-.17*x,v=l(b,w,.49*z,S*.37),k=l(v,w+.6*(r()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);u(b,v,C,C*.68),u(v,k,C*.72,C*.28,3);const j=t||e?2:3;for(let U=0;U<j;U++){const A=w+(U%2?-1:1)*(.52+.6*r())*(U===2?.1:1),D=U===j-1?k:v,B=l(D,A,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(D,B,C*.42,.004,3);const N=.19+.24*r();h(B,A,N,e?.31+.24*r():.43+.32*r(),e?.32-.14*x:.38),(!e||!t)&&h(B,A+1.2,N*.52,e?.43:.57,e?.22:.31)}}for(let g=0;g<5;g++)h(p,g*f/5,.18,c-p[1],e?.15:.32);return s}const pl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},ml=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),gl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),vl=new Set(["motorway","trunk","primary","secondary","tertiary"]),xl=new Set(["driveway","parking_aisle","alley"]);function _s(e={}){const t=e.roadClass,s=t==="track",n=gl.has(t),r=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,i]=pl[ml.get(e.surface)||(r?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),c=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=vl.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||xl.has(e.service),m=a===1&&!(c>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&c<2,p=!!e.tracktype&&!o&&c<2,g=t==="service"&&c<2;let x=0;!f&&!n&&!s&&!d&&!m&&!p&&!g&&c!==1&&(c>=2?x=!o&&!u&&h>0&&h<4.5?0:c:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const y=x?u?2:1:0;return{surface:a,base:i,natural:f,track:s,walk:n,lanes:x,flow:y,centerline:x>=2&&y===1,edgeLine:x>=2&&(h>=5||o)}}function bl(e){const{surface:t,base:s,natural:n,track:r,walk:a,lanes:i,flow:f}=_s(e),c=new _e(s);t===0&&!e.surface&&(r||a)&&c.setHex(r?9012346:9737101);const o=n||a||r?.12:.45,l=o<.45?c.clone().multiplyScalar(.69):new _e(8948104);return{paving:c,curb:l,margin:o,info:[t,i,f,a?2:r?1:0]}}function yl(){const e=[];return{startRoad(t,s){const n=bl(t);return e.push({first:s,info:n.info}),n},bindRoads(t){const s=t.attributes.position.count,n=new Uint8Array(s*4);for(let r=0;r<e.length;r++){const{first:a,info:i}=e[r],f=e[r+1]?.first??s;for(let c=a;c<f;c++)n.set(i,c*4)}t.setAttribute("roadInfo",new ss(n,4)),e.length=0}}}const wl=`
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
`,Ml=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],kl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Sl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=Ml.filter(o=>o[1].test(t));if(s.length!==1)return;const[n,,r,a,i,f,c]=s[0];return{id:n,shell:r,accent:a,roof:i,stripe:f,signHeight:c,rise:1,...kl.get(t)}}function so(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function zl(e,t,s){const n=new Map;for(let r=0,a=e.length-1;r<e.length;a=r++){const[i,f]=e[a],c=e[r][0]-i,o=e[r][1]-f,l=Math.hypot(c,o),u=so(l);if(u<6||u>=16||Math.abs(c*t+o*s)>=l*.4)continue;const h=Math.sign(c*s-o*t),d=h*((i+c*.5)*t+(f+o*.5)*s)+l*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i:r})}return new Set([...n.values()].map(r=>r.i))}const Cl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Al=[8424592,9606806,7572872,8750981,9605258],dt=e=>e-Math.floor(e),Ua=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Pa=[11779783,14209472,5600922,10661817,6587043],jl=[4023178,5858672,8359062,4287326],Ul=[9656905,8281418,10252884],Pl=[14275267,13353131,13816524],Bl=[4936024,8277308,4152954,7107191],Dl=[12696496,11183257,7764865,9335139,11906721],Rl=[7830913,8685704,7173241],Il=[13813942,13221545,10841435],Fl=[6187891,7886410],_l=[9195843,8214346,12170151],El=[4935767,7030846],Ll=[13025975,11647681,10331821],Vl=[4023174,4287317,8014911];function Nl(e,t,s,n,r=!1){if(r)return{shell:s,roof:n};const a=f=>f[Math.min(f.length-1,Math.floor(dt(t*17.31)*f.length))],i=f=>f[Math.min(f.length-1,Math.floor(dt(t*11.73)*f.length))];if(e===Ie.factory||e===Ie.warehouse){const f=e===Ie.warehouse?Math.floor(dt(t*13.7)*4):Math.floor(dt(t*17.31)*Pa.length);return{shell:Pa[f],roof:i(jl)}}if(e===Ie.house){const f=dt(t*3.7)<.52;return{shell:a(f?Ul:Pl),roof:i(Bl)}}return e===Ie.shop?{shell:a(Dl),roof:i(Rl)}:e===Ie.school?{shell:a(Il),roof:i(Fl)}:e===Ie.religious?{shell:a(_l),roof:i(El)}:e===Ie.greenhouse?{shell:13293272,roof:12372686}:e===Ie.barn?{shell:a(Ll),roof:i(Vl)}:e===Ie.civic?{shell:a([12894391,11843772,12365730]),roof:i([7239808,8159877])}:{shell:s,roof:n}}const $o=1e-9,Es=e=>e>=17-$o;function Tl(e,t,s,n,r,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!Es(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let i=1/0,f=-1/0,c=1/0,o=-1/0;for(const[h,d]of e){const m=h*r+d*a,p=d*r-h*a;i=Math.min(i,m),f=Math.max(f,m),c=Math.min(c,p),o=Math.max(o,p)}const l=f-i,u=o-c;return u>=8-$o&&n>=l*.85-$o&&Math.abs(Xt(e))>=1.8*l*u?n:0}function Wl(e,t,s){let n=1/0,r=1/0,a=0,i=1,f=0;for(let g=0,x=e.length-1;g<e.length;x=g++){const[y,b]=e[g],w=y-e[x][0],M=b-e[x][1];n=Math.min(n,y),r=Math.min(r,b);const z=Math.hypot(w,M);if(!z||z<a)continue;const S=w<0||w===0&&M<0?-1:1,v=w*S/z,k=M*S/z;(z>a||v>i||v===i&&k>f)&&(a=z,i=v||0,f=k||0)}const c=dt(Math.sin(Math.round(n*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),o=dt(c*23.37),l=Tl(e,s,t,a,i,f),u=s?.residential?5:l?4:s?.floors?1:t<10&&Es(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(dt(c*13.51)*5),d=u===4||s?.industrial===!0?[6585223,9017241,8161685][h%3]:Al[Math.floor(dt(c*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*dt(c*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const M of s.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const x=Sl(s.sign);if(x)return{kind:u,seed:dt(g*.61803398875),pitch:3.8,levels:p,ux:i,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[y,b,w]=Ua[g%Ua.length];return{kind:u,seed:dt(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:y,accent:b,ux:i,uy:f}}return s?.levels?{kind:u,seed:c,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:i,uy:f}:{kind:u,seed:c,pitch:m,levels:p,roof:d,shell:Cl[u-1][h],ux:i,uy:f,hall:l}}const Ol=`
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
`;function Hl(){const e={value:0},t={value:0},s={value:0},n={value:0},r=f=>{const c=new oa({vertexColors:!0,side:on,roughness:f?.98:.8});return c.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",c.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const l=`varying vec3 sitePos; varying vec4 siteUV;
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
          #include <opaque_fragment>`))},c},a=r(!0),i=r(!1);return{road:a,wall:i,...yl(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),i.dispose()}}}function ql(e,t,s,n,r,a){if(!e||!(a>0)||!n&&!r)return 1;const i=e(t,s),f=a*.66;if(!Number.isFinite(i))return 1;let c=0,o=f;for(const l of[.5,1,1.5,2.25]){const u=e(t+n*f*l,s+r*f*l);if(!Number.isFinite(u))return 1;const h=f*(1-l)-(u-i);if(h<=0)return c+(l-c)*o/(o-h);c=l,o=h}return c}function Ls(e,t=[],s){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,r=320,a=document.createElement("canvas");a.width=a.height=n;const i=a.getContext("2d");if(!i)return null;const f=new lo(a),c=new na({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new pt(new gn(r,r),c);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function h(d,m,p,g){u=[d,m,p,g];const[x,y,b]=p?.dir||[.42,.76,-.35],w=-x/Math.max(y,.26),M=-b/Math.max(y,.26),z=[w.toFixed(2),M.toFixed(2),m,d,g].join("/");if(z!==l){l=z,i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n,n),i.setTransform(n/r,0,0,n/r,n/2,n/2),i.fillStyle="white",i.globalAlpha=m?.06:d==="clear"?.35:.14,i.beginPath();for(const{pts:S,H:v,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*v,j=M*v;for(let U=0,A=S.length-1;U<S.length;A=U++){const[D,B]=S[A],[N,W]=S[U];(N-D)*j-(W-B)*C<=0||(i.moveTo(D,B),i.lineTo(N,W),i.lineTo(N+C,W+j),i.lineTo(D+C,B+j),i.closePath())}}i.fill(),i.strokeStyle="white";for(const{x:S,z:v,r:k,h:C,evergreen:j,phase:U=0}of t){if(Math.abs(S)>r/2+30||Math.abs(v)>r/2+30)continue;const A=C*ql(s,S,v,w,M,C),D=w*A*.66,B=M*A*.66;i.fillStyle="white",i.globalAlpha=.14,i.beginPath(),i.arc(S,v,.46*k,0,Math.PI*2),i.fill();const N=m?.025:d==="clear"?.14:.063,W=j?1:g==="winter"?.06:g==="spring"?.78:1;if(i.ellipse){i.globalAlpha=N*1.6,i.lineWidth=Math.max(.17,k*.12),i.beginPath(),i.moveTo(S,v),i.lineTo(S+D,v+B),i.stroke(),i.lineWidth=.13,i.globalAlpha=N;for(let V=0;V<18;V++){const L=V*2.39996+S*.81+v*.57,E=V/18,X=j?.26+.7*E:.43+.51*E,K=k*(Math.sin(U)>0?.78:1)*(j?.94-.68*E:.82-.4*E)*(.86+.14*Math.sin(V*17+S)),he=S+X*w*A+K*Math.cos(L),fe=v+X*M*A+K*Math.sin(L);if(i.globalAlpha=N*.68,i.beginPath(),i.moveTo(S+X*w*A*.68,v+X*M*A*.68),i.lineTo(he,fe),i.stroke(),W>.1){i.globalAlpha=N*W;const ue=k*(.28+.1*Math.sin(L));i.beginPath(),i.ellipse(he,fe,ue,.64*ue,L,0,Math.PI*2),i.fill()}}}i.globalAlpha=N*W;for(let V=0;V<5;V++){const L=V*2.4+S,E=V?.39*k:0;i.beginPath(),i.arc(S+D*(.64+.17*V)+E*Math.cos(L),v+B*(.64+.17*V)+E*Math.sin(L),k*(V?.47:.62)*(j?1.2-.15*V:1),0,Math.PI*2),i.fill()}}i.lineJoin="round",i.strokeStyle="white";for(const{pts:S,owner:v}of e)if(v?.mesh?.visible!==!1){i.beginPath();for(const[k,C]of S)i.lineTo(k,C);i.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])i.lineWidth=k,i.globalAlpha=C,i.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(l="",h(...u))},dispose(){o.geometry.dispose(),c.dispose(),f.dispose()}}}const yt=256;let Ba;function Xl(){const e=new Uint8Array(yt*yt*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+s()*19,e[n+1]=s()*255,e[n+2]=90+s()*90,e[n+3]=255;for(let n=0;n<540;n++){const r=s()*yt,a=s()*yt,i=4+s()*9,f=115+s()*112,c=40+155*s();for(let o=Math.floor(a-i);o<=a+i;o++)for(let l=Math.floor(r-i);l<=r+i;l++){const u=(l-r)/i,h=(o-a)/i,d=u*u+h*h;if(d>.9+s()*.19)continue;const m=4*((o+yt)%yt*yt+(l+yt)%yt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=c}}return e}function Vs(){Ba??=Xl();const e=new xn(Ba,yt,yt);return e.wrapS=e.wrapT=Rn,e.generateMipmaps=!0,e.minFilter=nn,e.magFilter=Vt,e.needsUpdate=!0,e}const Da={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ns(e,t){const s=new $e(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:i})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Da[a]||Da.summer),i==="snow"?s.lerp(new $e(1.16,1.18,1.22),.42):i==="rain"&&s.multiplyScalar(.83)},!t)return s;const n=Vs(),r=t.material;return r.addEventListener("dispose",()=>n.dispose()),r.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Ts=1520,wt=1024,Cn=wt/Ts,Ao=new WeakMap;function Yl(e){const t=new Uint8Array(wt*wt);let s=18e5;for(const{points:n,width:r}of e){const a=Math.min(18,Math.max(.65,r*Cn*.5));for(let i=1;i<n.length;i++){let[f,c]=n[i-1],[o,l]=n[i];const u=Math.abs(o-f)<Math.abs(l-c);u&&([f,c]=[c,f],[o,l]=[l,o]),f>o&&([f,c,o,l]=[o,l,f,c]);const h=(o-f)*Cn,d=(l-c)*Cn;if(!(h>0))continue;const m=h*h+d*d;f=f*Cn+(wt-1)/2,c=c*Cn+(wt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),g=Math.min(wt-1,f+h+a+1);for(let x=p;x<=g;x++){const y=c+d*Math.min(1,Math.max(0,(x-f)/h)),b=(a+1)*1.415,w=Math.max(0,Math.ceil(y-b)),M=Math.min(wt-1,y+b);for(let z=w;z<=M;z++){if(--s<0)return null;const S=Math.max(0,Math.min(1,((x-f)*h+(z-c)*d)/m)),v=Math.sqrt((x-f-h*S)**2+(z-c-d*S)**2),k=u?x*wt+z:z*wt+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-v))))}}}}return t}function Kl(e){if(!e?.length)return null;Ao.has(e)||Ao.set(e,Yl(e));const t=Ao.get(e);if(!t)return null;const s=new xn(t,wt,wt,is);return s.generateMipmaps=!0,s.minFilter=nn,s.magFilter=Vt,s.needsUpdate=!0,s}function $l(e,{data:t,bearing:s=180,offset:n=[0,0]}){const r=e.attributes.position,a=new Uint8Array(r.count*3),i=s*Math.PI/180,f=Math.cos(i),c=Math.sin(i),o=t?.coverGrid;if(o)for(let l=0;l<r.count;l++){const u=r.getX(l),h=r.getY(l),d=n[0]+u*f+h*c,m=n[1]-u*c+h*f;a[3*l]=Math.round(Yt(o,d,m)*255),a[3*l+1]=Math.round(Yt(o,d,m,"field")*255),a[3*l+2]=Math.round(Yt(o,d,m,"grass")*255)}e.setAttribute("siteCover",new bn(a,3,!0))}function Zl(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const r=t.count/n;for(let a=0;a<t.count;a++){const i=Math.floor(a/n),f=a%n,c=t.getZ(a),o=t.getX(a),l=t.getY(a);let u=0;for(let h=-1;h<=1;h+=2){let d=0,m=0;for(let p=0;p<3;p++){const x=h*(p===0?1:p===1?3:8),y=a+x*n,b=a+x;i+x>=0&&i+x<r&&(d=Math.max(d,(t.getZ(y)-c)/Math.abs(t.getX(y)-o))),f+x>=0&&f+x<n&&(m=Math.max(m,(t.getZ(b)-c)/Math.abs(t.getY(b)-l)))}u+=Math.min(1,d)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new bn(s,1,!0))}const Ra={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ia={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Jl=`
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
    vec2 beach=texture2D(siteShore,en/${Ei}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Li).toFixed(3)};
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
`;function ec(e,{w:t,d:s,grain:n,data:r,geometry:a,shore:i,weather:f="clear",season:c="summer",night:o,sun:l,groundSun:u,bearing:h=180,offset:d=[0,0]}){const m=e.material,p=m.clone();Zl(a);const g=Kl(r?.distantRoads),x=Vs(),y=h*Math.PI/180,b=new Float32Array([Math.cos(y),Math.sin(y),...d]),w=k=>{const C=new _e(k);return f==="snow"&&C.lerp(new _e(14937070),.81),f==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new _e(3687519)),{value:C}},[M,z,S,v]=(Ra[c]||Ra.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:i||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new qt(t/2,s/2)},siteSunDir:u||{value:new $e(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:v,siteHaze:{value:new _e(vs(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:Ia[f]??Ia.clear}}),k.vertexShader=Jl+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Ql+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),x.dispose(),p.dispose()}}const vn=480,Fa=32;function Ws(e,t){const s=[0];for(let n=t;n<e&&n<=vn;n+=t)s.push(n);for(let n=vn+Fa;n<e&&n<=2080;n+=Fa)s.push(n);return s.push(e),[...s.slice(1).reverse().map(n=>-n),...s]}function _a(e,t,s,n){if(!e?.length)return null;const r=Ws(2112,n),a=r.length,i=new Uint8Array(a*a),f=c=>{let o=0,l=a-1;for(;l-o>1;){const u=o+l>>1;r[u]<=c?o=u:l=u}return o};for(const c of e){const o=Array.from({length:a},()=>[]);for(const l of[c.points,...c.holes||[]]){if(!l?.length)continue;let[u,h]=tn(l.at(-1),s,t);for(const d of l){const[m,p]=tn(d,s,t),g=Math.min(h,p),x=Math.max(h,p),y=b=>h===p?u:u+(m-u)*(b-h)/(p-h);for(let b=f(g),w=f(x);b<=w;b++){const M=r[b];g<=M&&M<x&&o[b].push(y(M));const z=h===p?u:y(Math.max(g,M)),S=h===p?m:y(Math.min(x,r[b+1]));if(Math.max(z,S)<r[0]||Math.min(z,S)>r.at(-1)||g>r.at(-1)||x<r[0])continue;const v=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=v;C<=k;C++)i[b*a+C]=i[(b+1)*a+C]=1}u=m,h=p}}o.forEach((l,u)=>{l.sort((h,d)=>h-d);for(let h=1;h<l.length;h+=2){const d=f(l[h-1]),m=f(l[h]);for(let p=d;p<=m;p++)r[p]>=l[h-1]&&r[p]<=l[h]&&(i[u*a+p]=1)}})}return(c,o)=>!!i[f(o)*a+f(c)]}function tc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,s,s);const r=n.getImageData(0,0,s,s).data;return(a,i,f=!1)=>{const c=Math.floor((a-e.west)*s/(e.east-e.west)),o=Math.floor((e.north-i)*s/(e.north-e.south));if(c<0||c>=s||o<0||o>=s)return null;const l=4*(c+o*s),u=r[l],h=r[l+1],d=r[l+2];return r[l+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function An(e,t){const s=new Map,n=f=>Math.floor(f/48);function r(f,c=0,o=!1){if(!f.points?.length)return;let l=1/0,u=1/0,h=-1/0,d=-1/0;for(const[g,x]of f.points)l=Math.min(l,g),h=Math.max(h,g),u=Math.min(u,x),d=Math.max(d,x);const m=c+5,p={item:f,radius:c,road:o};for(let g=n(Math.max(l-m,e[0]-t));g<=n(Math.min(h+m,e[0]+t));g++)for(let x=n(Math.max(u-m,e[1]-t));x<=n(Math.min(d+m,e[1]+t));x++){const y=g*1e4+x;s.has(y)||s.set(y,[]),s.get(y).push(p)}}return{add:r,blocked:(f,c)=>s.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:l,road:u})=>He(o,f,!u)<(l+c+.65)**2),contains:f=>s.get(n(f[0])*1e4+n(f[1]))?.some(({item:c})=>He(c,f,!0)===0)}}function Zo(e,t=ls,s=!1){const n=new en({color:e,side:t});return n.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${s?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function nc(e,t){const s=Zo(16777215,ls,!0),n=s.onBeforeCompile,r=Fs();return s.userData.crownLayer=!0,t&&(s.defines={...s.defines,WINTER_STAND:1}),s.addEventListener("dispose",()=>r.dispose()),s.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),s.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:r},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},s}function oc({data:e,nearPoles:t=[],terrain:s,level:n,bearing:r=180,offset:a=[0,0],w:i=0,d:f=0,atlas:c,renderer:o,season:l,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],g=(e.forestLots||[]).filter(R=>R?.points?.length),x=[...new Set([...m.land||[],...e.land||[]])],y=[...x.filter(R=>R.kind==="wood"&&R.points?.length),...g],b=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(n?.connected&&typeof s?.elevation=="function"),M=w&&b.length>0||g.length>0,{add:z,blocked:S}=An(a,w?1800:601),v=An(a,w?1800:601);for(const R of x)R.kind==="field"&&v.add(R,2);const k=(R,Y)=>ds(e.coverGrid,R,Y)||v.blocked(R,Y);for(const R of b)z(R);for(const R of[...x,...e.distantBeach||[],...s?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&z(R,3);for(const R of p)z(R,(R.width||5)/2,!0);const C=R=>tn(R,r,a),j=([R,Y])=>Math.hypot(R-a[0],Y-a[1]),U=(R,Y,oe=600,ne=140+Y)=>{if(j(R)<ne||j(R)>oe-Y||sa(e,R)||S(R,Y))return;const[Q,ie]=C(R);if(Math.abs(Q)<i/2+Y+15&&Math.abs(ie)<f/2+Y+15)return;const de=n?.(Q,ie)??0;if(Number.isFinite(de))return[Q,de,ie]},A=new yn,D=[],B=[],N=[],W=[],V=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(i/2,0,f/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let L=419;const E=()=>(L=L*16807%2147483647)/2147483647,X=tc(c?.far),K=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],he=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],fe=[],ue=([R,Y])=>{const oe=Math.sin(R*2.41+Y*5.83)*10427.47,ne=oe-Math.floor(oe),Q=ne<.46+.21*Math.cos(R/28)+.19*Math.sin(Y/35);fe.push(Math.abs(Math.floor(oe))%2,Number(Q),ne);const ie=Q?he:K;return{isConifer:Q,color:new _e(ie[Math.floor(E()*ie.length)]).multiplyScalar(.82+E()*.2)}},we=d?M?880:245:M?3e3:680,ke=An(a,w?1800:601),le=An(a,w?1800:601);for(const R of y){ke.add(R);for(const Y of R.holes||[])le.add({points:Y})}for(const R of x)R.kind==="grass"&&le.add(R);const De=(R,Y)=>{if(!n)return 0;const[oe,ne]=C([R,Y]),Q=n(oe+12,ne),ie=n(oe-12,ne),de=n(oe,ne+12),P=n(oe,ne-12);return[Q,ie,de,P].every(Number.isFinite)?Math.hypot(Q-ie,de-P)/24:0},ae=(R,Y)=>{if(!n)return 0;const[oe,ne]=C([R,Y]),Q=n(oe,ne);return Number.isFinite(Q)?Q:0},O=(R,Y,oe=!1)=>{const ne=[R,Y];if(ke.contains(ne))return!0;if(le.contains(ne))return!1;if(Yt(e.coverGrid,R,Y)>.5)return!0;if(Yt(e.coverGrid,R,Y,"grass")>.5)return!1;const Q=!oe&&De(R,Y)>=.12;return X?.(R,Y,Q)??(M&&Q&&ae(R,Y)>12&&Yt(e.coverGrid,R,Y,"field")<.3)},se=M?24:9;function _(R,Y=600,oe=!1){if(V.length>=we)return;const ne=Y>600&&j(R)>480,Q=oe?1.38+.55*E():(ne?2.75:2.15)+E()*(ne?2.45:2.1),ie=U(R,Q,Y);if(!ie||k(R,Q*1.06)||V.some(me=>(R[0]-me[0])**2+(R[1]-me[1])**2<(Y>600?se:9)))return;V.push(R);const{isConifer:de,color:P}=ue(R),[I,ee,T]=ie,Z=Q*(de?2.8+E()*1.35:2.3+E()*1.35),te=E()*Math.PI*2;D.push([I,ee+Z*.5,T,Q*(de?1.82:2.12),Z,1,te,P]),Y<=600&&B.push([I,ee+Z*.17-.3,T,.2,Z*.35+.6,.2,te,4932411])}if(w&&(X||e.coverGrid?.length||y.length)){const R=d?84:160,Y=Math.floor(we*.8),oe=[];for(let ne=0;ne<R;ne++){const Q=ne*(d?31:61)%R*2*Math.PI/R,ie=Math.cos(Q),de=Math.sin(Q);let P=-1/0,I;const ee=[];for(let T=180;T<1740;T+=d?60:32){const Z=[a[0]+T*ie,a[1]+T*de];if(!O(...Z)||k(Z,6))continue;const te=U(Z,6,1800);if(!te)continue;const me=(te[1]+10)/T;me>P&&(P=me,I=Z),M&&T<1580&&te[1]>8&&ee.length<11&&De(...Z)>=.105&&ee.push(Z)}I&&oe.push({i:ne,c:ie,s:de,centre:I,bands:ee.filter(T=>T!==I)})}for(let ne=0;ne<=11&&V.length<Y;ne++)for(const{i:Q,c:ie,s:de,centre:P,bands:I}of oe){if(V.length>=Y)break;if(ne>I.length)continue;const ee=ne===0?P:I[(Q+ne-1)%I.length],T=ee===P?d?3:6:d?1:2;for(let Z=0;Z<T&&V.length<Y;Z++){const te=(Z-(T-1)/2)*6.9+2*Math.sin(Z*5+Q),me=E()*12-6,xe=[ee[0]-de*te+ie*me,ee[1]+ie*te+de*me];if(!O(...xe)||k(xe,6))continue;const ge=U(xe,6,1800);if(!ge)continue;const{isConifer:Me,color:je}=ue(xe),[Ae,Pe,ze]=ge,Ne=11.5+E()*10;D.push([Ae,Pe+Ne*.45,ze,(Me?7.8:9.4)+E()*2.8,Ne,1,0,je]),V.push(xe)}}}const re=V.length,G={left:640},ye=To(p).map(R=>Is(R,null,G));if(y.length||e.coverGrid?.length||X){const R=Math.min(we,V.length+(d?32:96)),Y=(Q,ie)=>O(Q,ie,!0),oe=[];for(const Q of ye){if(Q.bridge||Q.tunnel||Q.ramp||Q.motorroad||!(Q.width>=2&&Q.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(Q.roadClass))continue;let ie=6;for(let de=1;de<Q.points.length;de++){const[P,I]=Q.points[de-1],ee=Q.points[de][0]-P,T=Q.points[de][1]-I,Z=Math.hypot(ee,T);if(Z>0&&Z<2e3){for(;ie<Z;ie+=11)for(const te of[-1,1]){const me=te*(Q.width/2+5.7),xe=[P+(ie*ee-me*T)/Z,I+(ie*T+me*ee)/Z],ge=j(xe);ge>142&&ge<480&&oe.push({p:xe,dist:ge,ux:ee/Z,uy:T/Z})}ie-=Z}}}let ne=0;for(const{p:Q,ux:ie,uy:de}of oe.sort((P,I)=>P.dist-I.dist)){if(V.length>=R||++ne>1200)break;const[P,I]=Q;Y(P,I)&&Y(P-2*ie,I-2*de)&&Y(P+2*ie,I+2*de)&&_(Q,600,!0)}}const Be=M?3800:2300;if(X||y.length||e.coverGrid?.length)for(let R=0;R<Be&&V.length<we;R++){const Y=R*2.39996323,oe=145+450*E(),ne=a[0]+oe*Math.cos(Y),Q=a[1]+oe*Math.sin(Y);if(!O(ne,Q))continue;const ie=4+Math.floor((M?10:9)*E());for(let de=0;de<ie;de++){const P=ne+E()*34-17,I=Q+E()*24-12;O(P,I)&&_([P,I])}}if(M)for(let R=0;R<5400&&V.length<we;R++){const Y=(R+317)*2.39996323,oe=220+1360*Math.sqrt(E()),ne=a[0]+oe*Math.cos(Y),Q=a[1]+oe*Math.sin(Y);if(De(ne,Q)<.1||ae(ne,Q)<=8||!O(ne,Q))continue;const ie=2+Math.floor(4*E());for(let de=0;de<ie&&V.length<we;de++){const P=ne+E()*36-18,I=Q+E()*36-18;De(P,I)>=.095&&O(P,I)&&_([P,I],1650)}}const Se=An(a,601);V.forEach((R,Y)=>{j(R)<=606&&Se.add({points:[R,R]},D[Y][3]/2,!0)});const Ue=(R,Y)=>{if(Se.blocked(R,Y))return;const oe=U(R,Y,600,0);return oe&&{y:oe[1]}};for(const R of ye){if(W.length>=(d?28:70))break;const Y=R.width||5;if(R.bridge||R.tunnel||R.ramp||R.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(R.roadClass)||Y<2||Y>17||!R.points?.length)continue;let oe=bs,ne=0,Q;for(let ie=1;ie<R.points.length;ie++){const[de,P]=R.points[ie-1],I=R.points[ie][0]-de,ee=R.points[ie][1]-P,T=Math.hypot(I,ee);if(T>0&&T<3e3){for(;oe<T&&!(W.length>=(d?28:70));oe+=Et,ne+=Et){const Z=ys(Y),te=[de+(oe*I-Z*ee)/T,P+(oe*ee+Z*I)/T];if(j(te)+dn<=no){const Ne=t.find(ot=>ot.sign===1&&ot.width===Y&&ot.roadClass===R.roadClass&&Math.hypot(ot.en[0]-te[0],ot.en[1]-te[1])<.01);if(!Ne){Q=null;continue}const Xe={...Ne,station:ne,near:!0};Q&&!Q.near&&Vo(Q,Xe,Ue,B,4),Q=Xe;continue}const me=U(te,dn,600,0);if(!me||W.some(Ne=>Math.hypot(Ne[0]-te[0],Ne[1]-te[1])<28))continue;W.push(te);const[xe,ge,Me]=me,je=10.9+.9*Math.sin(te[0]+te[1]),Ae=Math.PI/2-Math.atan2(ee,I)-r*Math.PI/180;N.push([xe,ge+je*.5-.35,Me,.34,je+.7,.34,Ae,7960171]),B.push([xe,ge+je-.6,Me,2.3,.22,.22,Ae,5262920]);const Pe=[-.91,-.49,.49,.91].map(Ne=>[xe+Math.cos(Ae)*Ne,ge+je-.37,Me-Math.sin(Ae)*Ne,.13,.24,.13,0,7831413]);B.push(...Pe);const ze={station:ne,angle:Ae,sign:1,en:te,top:ge+je-.25,studs:Pe};Vo(Q,ze,Ue,B,4),Q=ze}oe-=T}}}function q(R,Y){R.name=Y,R.userData.siteBackdrop=R.userData.__noGtao=!0;const oe=R.material.userData.crownLayer?D.reduce((ne,Q)=>Math.max(ne,Q[1]),-1/0)+190:56;R.onBeforeRender=(ne,Q,ie)=>{R.geometry.setDrawRange(0,ie.matrixWorld.elements[13]>=oe?0:1/0)},A.add(R)}function J(R,Y,oe,ne=Zo(16777215)){const Q=new hn(Y,ne,R.length),ie=new aa,de=new _e;R.forEach(([P,I,ee,T,Z,te,me,xe],ge)=>{ie.position.set(P,I,ee),ie.scale.set(T,Z,te),R[ge][9]?ie.quaternion.copy(R[ge][9]):ie.rotation.set(0,me,0),ie.updateMatrix(),Q.setMatrixAt(ge,ie.matrix),Q.setColorAt(ge,de.set(xe))}),q(Q,oe)}const H={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(D.length){const R=new gn;R.setAttribute("stand",new rs(new Float32Array(fe),3)),J(D,R,"원경 수관",nc(w?H[u]??H.clear:0,l==="winter"))}N.length&&J(N,new Eo(.5,.5,1,16),"원경 전주 몸통"),B.length&&J(B,new _o,"원경 줄기와 전주");const ve=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),ce=[];for(const R of b){if(ce.length>(d?3500:9600))break;if(ve.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(ie=>j(ie)<140||j(ie)>600))continue;const Y=At(R,C,96);if(!Y)continue;const oe=Y.rings.flat(),ne=oe.map(([ie,de])=>n?.(ie,de)??0),Q=ne.reduce((ie,de)=>ie+de,0)/ne.length+Number(R.height);if(!(!Number.isFinite(Q)||Math.max(...ne)>=Q)){for(const ie of Y.faces)for(const de of ie)ce.push(oe[de][0],Q,oe[de][1]);for(const ie of Y.rings)for(let de=0;de<ie.length;de++){const[P,I]=ie[de],[ee,T]=ie.at(de-1),Z=Math.min(n?.(P,I)??0,n?.(ee,T)??0)-.5;ce.push(P,Z,I,P,Q,I,ee,Q,T,P,Z,I,ee,Q,T,ee,Z,T)}ve.add(R)}}if(ce.length){const R=new kt;R.setAttribute("position",new Ye(ce,3)),R.computeVertexNormals(),q(new pt(R,Zo(10328718,on)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:V.length,poles:W.length,ridgeTrees:re},{group:A,dispose(){A.removeFromParent();for(const R of A.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();A.clear()}}):null}function ac(e,t,s){const n=e.indexOf(0),r=t.indexOf(0),a=t.length;let i,f;const c={minimum:-1/0,ground:0};return(o,l)=>{if(o===i&&l===f||(i=o,f=l,c.minimum=-1/0,c.ground=0,n<0||r<0||!Number.isFinite(o)||!Number.isFinite(l)))return c;const u=o<0?-1:1,h=l<0?-1:1;let d=n-(o<0?1:0),m=r-(l<0?1:0),p=0;function g(x,y){c.minimum=Math.max(c.minimum,(y-.2)/x+1.7),x===1&&(c.ground=y)}for(;d>=0&&d+1<e.length&&m>=0&&m+1<a;){const x=o===0?1/0:e[o>0?d+1:d]/o,y=l===0?1/0:t[l>0?m+1:m]/l,b=Math.min(x,y,1),w=e[d+1]-e[d],M=t[m+1]-t[m],z=d*a+m,S=s.getZ(z),v=s.getZ(z+a+1),k=o/w-l/M;if(k!==0){const A=(e[d]/w-t[m]/M)/k;A>p&&A<b&&g(A,S+(v-S)*(o*A-e[d])/w)}const C=(o*b-e[d])/w,j=(l*b-t[m])/M,U=s.getZ(z+(C>j?a:1));if(g(b,S*(1-Math.max(C,j))+U*Math.abs(C-j)+v*Math.min(C,j)),b===1)break;x<=y&&(d+=u),y<=x&&(m+=h),p=b}return c}}const qe=16,jn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function sc({terrain:e,bearing:t=180,offset:s=[0,0],w:n,d:r,data:a,connected:i=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const c=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,v=-1/0,k=-1/0;for(const[C,j]of M.points)z=Math.min(z,C),v=Math.max(v,C),k=Math.max(k,j),S=Math.min(S,j);return{a:M,l:z-44,b:S-44,r:v+44,t:k+44}}),o=t*Math.PI/180,l=Math.cos(o),u=Math.sin(o),h=i?vn/qe:16,d=2*h+1,m=new Float32Array(d*d),p=i?_a(e.coast,s,t,qe):null,g=i&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,x=_a(g,s,t,qe);let y=0;function b(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const v=s[0]-M*l-z*u,k=s[1]+M*u-z*l,C=Math.max(Math.abs(M)-n/2,Math.abs(z)-r/2);let j=jn((C-qe)/32);if(i&&(j*=jn((2064-S)/220)),x?.(M,z)&&(j*=.12),i||(j*=jn((243-S)/55)*jn((224-Math.max(Math.abs(v),Math.abs(k)))/45)),!j)return 0;for(const{a:N,l:W,b:V,r:L,t:E}of c){if(v<W||v>L||k<V||k>E)continue;const X=Math.sqrt(He(N,[v,k],!0));if(j=Math.min(j,jn((X-23)/21)),j===0)break}if(!j)return 0;const U=S>2e3?2e3/S:1,A=s[0]+(v-s[0])*U,D=s[1]+(k-s[1])*U,B=e.edgeWeight?.(A,D)??1;return B?((e.surfaceElevation??e.elevation)(A,D)-f)*B*j:0}for(let M=-h;M<=h;M++)for(let z=-h;z<=h;z++){const S=b(M*qe,z*qe);if(!Number.isFinite(S))return null;m[(M+h)*d+z+h]=S,y=Math.max(y,Math.abs(S))}if(!i&&y<.25)return null;function w(M,z){if(i&&Math.max(Math.abs(M),Math.abs(z))>=vn){const D=b(M,z);return Number.isFinite(D)?D:0}const S=M/qe+h,v=z/qe+h,k=Math.floor(S),C=Math.floor(v);if(k<0||k>=d-1||C<0||C>=d-1)return 0;const j=S-k,U=v-C,A=k*d+C;return(1-Math.max(j,U))*m[A]+Math.min(j,U)*m[A+d+1]+(j>U?(j-U)*m[A+d]:(U-j)*m[A+1])}return i&&(w.connected=!0),w}function Ea(e,t,s,n,r){let a=Math.min(e(t,s),e(n,r));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(n),Math.abs(r))>=vn&&(a=Math.min(a,e((t+n)/2,(s+r)/2)));for(let i=0;i<3;i++){const f=i===0?t:i===1?s:t-s,c=i===0?n:i===1?r:n-r,o=Math.max(f,c);for(let l=(Math.floor(Math.min(f,c)/qe)+1)*qe;l<o;l+=qe){const u=(l-f)/(c-f);a=Math.min(a,e(t+(n-t)*u,s+(r-s)*u))}}return a}function io(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([c])=>c!=="normal"),n=s.map(()=>[]),r=e.attributes.position,a=c=>s.flatMap(([,o])=>Array.from(o.array.subarray(c*o.itemSize,(c+1)*o.itemSize))),i=c=>{let o=0;for(let l=0;l<s.length;l++){const u=s[l][1].itemSize;for(let h=0;h<u;h++,o++)n[l].push(o===1?c[o]+t(c[0],c[2]):c[o])}};function f(c,o){if(o===3){for(let y=2;y<c.length;y++)i(c[0]),i(c[y-1]),i(c[y]);return}const l=y=>o===0?y[0]:o===1?y[2]:y[0]-y[2];let u=1/0,h=-1/0;for(const y of c)u=Math.min(u,l(y)),h=Math.max(h,l(y));const d=Math.round((u+h)/(2*qe))*qe;if(d<=u+1e-5||d>=h-1e-5)return f(c,o+1);const m=[],p=[];let g=c.at(-1),x=l(g)-d;for(const y of c){const b=l(y)-d;if(x*b<0){const w=x/(x-b),M=g.map((z,S)=>z+(y[S]-z)*w);m.push(M),p.push(M)}b<=0&&m.push(y),b>=0&&p.push(y),g=y,x=b}m.length>=3&&f(m,o),p.length>=3&&f(p,o)}for(let c=0;c<r.count;c+=3)f([a(c),a(c+1),a(c+2)],0);s.forEach(([c,o],l)=>e.setAttribute(c,new bn(new o.array.constructor(n[l]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function ic(e){const t=e.attributes.position.array,s=e.index.array,n=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const i=3*s[a],f=3*s[a+1],c=3*s[a+2],o=t[c]-t[f],l=t[c+1]-t[f+1],u=t[c+2]-t[f+2],h=t[i]-t[f],d=t[i+1]-t[f+1],m=t[i+2]-t[f+2],p=l*m-u*d,g=u*h-o*m,x=o*d-l*h;for(let y=a;y<a+3;y++){const b=3*s[y];n[b]+=p,n[b+1]+=g,n[b+2]+=x}}for(let a=0;a<n.length;a+=3){const i=n[a],f=n[a+1],c=n[a+2],o=1/(Math.sqrt(i*i+f*f+c*c)||1);n[a]=i*o,n[a+1]=f*o,n[a+2]=c*o}const r=new bn(n,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function la(e,t,s=!1,n=!1){const{width:r,height:a}=e.parameters,i=t.connected?vn/qe:16,f=x=>{if(t.connected)return Ws(n?Math.max(x/2,2112):x/2,qe);const y=[-x/2];for(let b=-i;b<=i;b++)Math.abs(b*qe)<x/2&&y.push(b*qe);return y.push(x/2),y},c=f(r),o=f(a),l=[],u=[],h=[],d=o.length;function m(x,y){const b=s?x:-x,w=-y,M=l.length/3;return l.push(b,w,t(x,y)),u.push(b/r+.5,w/a+.5),M}for(const x of c)for(const y of o)m(x,y);function p(x,y,b){s?h.push(x,b,y):h.push(x,y,b)}for(let x=0;x<c.length-1;x++)for(let y=0;y<d-1;y++){const b=x*d+y,w=b+d,M=b+d+1,z=b+1,S=c[x],v=o[y],k=c[x+1],C=o[y+1];if(k-S===qe&&C-v===qe||Math.max(Math.abs(S),Math.abs(v),Math.abs(k),Math.abs(C))>i*qe){p(b,w,M),p(b,M,z);continue}const j=qe*(Math.floor(S/qe)-Math.floor(v/qe));if(S-C>=j||k-v<=j){p(b,w,M),p(b,M,z);continue}const U=[[b,S,v],[w,k,v],[M,k,C],[z,S,C]],A=[],D=[];for(let B=0;B<4;B++){const[N,W,V]=U[B],[,L,E]=U[(B+1)%4],X=W-V-j,K=L-E-j;if(X>=0&&A.push(N),X<=0&&D.push(N),X*K<0){const he=m(W+(L-W)*X/(X-K),V+(E-V)*X/(X-K));A.push(he),D.push(he)}}for(const B of[A,D])for(let N=2;N<B.length;N++)p(B[0],B[N-1],B[N])}const g=new kt;return g.setAttribute("position",new Ye(l,3)),g.setAttribute("uv",new Ye(u,2)),g.setIndex(h),ic(g),g.parameters={...e.parameters},n&&!s&&(g.orbitSurface=ac(c,o,g.attributes.position)),g}function rc(e,t,s){if(!t)return;const n=new Map;function r(i){if(!i?.isMesh||i.geometry.type!=="PlaneGeometry"||i.rotation.x!==-Math.PI/2||!i.userData.reviewGround&&!i.material.isShadowMaterial&&i.name!=="site-weather-ground"&&!(i.userData.siteBackdrop&&i.position.y===.025))return;const f=i.geometry,c=la(f,t,!1,!!i.userData.reviewGround);let o;t.connected&&i.userData.reviewGround&&s?.grain&&i.material?.isMeshBasicMaterial&&($l(c,s),o=ec(i,{...s,geometry:c})),n.set(i,{original:f,placed:c,reset:o}),i.geometry=c}const a=i=>r(i.child);return e.traverse(r),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[i,{original:f,placed:c,reset:o}]of n)o?.(),i.geometry===c&&(i.geometry=f),c.dispose();n.clear()}}function La(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const n=s.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const r=n.getImageData(0,0,t,t).data;return(a,i,f=!1)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-i)/(e.north-e.south));if(!(c>=0&&o>=0&&c<t&&o<t))return null;const l=4*(c+o*t),u=r[l],h=r[l+1],d=r[l+2];return r[l+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{s.width=s.height=0}}const Pn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),jo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(Pn),Wt=no;function lc({data:e,terrain:t,level:s,bearing:n=180,offset:r=[0,0],w:a,d:i,atlas:f,renderer:c,season:o,layout:l,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&i>0)||!r.every(Number.isFinite)||!Number.isFinite(n))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=ei(m),g=c?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const x=p===2||g<2048,y=x?6:12,b=x?28:64,w=P=>tn(P,n,r),M=s||l?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Pn),{visual:v}=Xo({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Bs(v,w,a,i,r),C=jo(z.buildings,e.buildings,e.extra),j=jo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Pn),A=[...j.filter(P=>P.kind==="wood"),...U],D=j.filter(P=>P.kind==="field"),B=(P,I)=>{if(!s&&!l?.level)return 0;const ee=M(P+4,I),T=M(P-4,I),Z=M(P,I+4),te=M(P,I-4);return[ee,T,Z,te].every(Number.isFinite)?Math.hypot(ee-T,Z-te)/8:0};let N=U.length>0;if(!N&&(s||l?.level))for(let P=0;P<16;P++){const I=P*Math.PI/8;if(B(85*Math.cos(I),85*Math.sin(I))>=.14){N=!0;break}}const W=x?N?108:38:N||A.length?320:180,V=[],L=[],E=[],X=[],K=[];function he(P,I=0,ee=!0,T=!1){let Z=1/0,te=-1/0,me=1/0,xe=-1/0;for(const[je,Ae]of P.points)Z=Math.min(Z,je),te=Math.max(te,je),me=Math.min(me,Ae),xe=Math.max(xe,Ae);const[ge,Me]=r;ge<Z-Wt-I||ge>te+Wt+I||Me<me-Wt-I||Me>xe+Wt+I||V.push({row:P,l:Z-I,r:te+I,b:me-I,t:xe+I,pad:I,closed:ee,fence:T})}for(const P of[...C,...(e.distantBuildings||[]).filter(Pn)])he(P,.45);for(const P of[...j,...(t?.coast||[]).filter(Pn)])(!P.kind||P.ocean||["water","beach"].includes(P.kind))&&he(P,1);for(const P of jo(z.roads,v.roads,e.distantRoads))he(P,(P.width||5)/2+.45,!1);for(const P of k)he({points:[P.a,P.b]},P.width/2+.22,!1,P.kind==="fence");for(const P of e.gates||[])he({points:[P]},2.5,!1);for(const P of e.gaps||[])he({points:[[P.west,P.north],[P.east,P.north],[P.east,P.south],[P.west,P.south]]});l?.group?.traverse?.(P=>{for(const I of P.userData.treeShadows||[])L.push(I)});function fe(P,I,ee=!1,T=!1,Z=null){const[te,me]=P,[xe,ge]=w(P);if(Math.hypot(xe,ge)+I>Wt||Math.max(Math.abs(te),Math.abs(me))+I>Mt||Math.abs(xe)<a/2+15+I&&Math.abs(ge)<i/2+15+I)return;for(const ze of V){if(te+I<ze.l||te-I>ze.r||me+I<ze.b||me-I>ze.t||ee&&ze.fence)continue;if((ze.row.points.length===1?(te-ze.row.points[0][0])**2+(me-ze.row.points[0][1])**2:He(ze.row,P,ze.closed))<=(ze.pad+I)**2)return}const Me=T?.61:1;if(L.some(ze=>ze!==Z&&(ze.x-xe)**2+(ze.z-ge)**2<((ze.r+I)*Me+(T?0:.28))**2))return;const je=M(xe,ge);if(!Number.isFinite(je))return;const Ae=T?1.35:.65,Pe=T?.35:.1;for(const[ze,Ne]of[[I,0],[0,I],[-I,0],[0,-I]]){const Xe=M(xe+ze,ge+Ne);if(!Number.isFinite(Xe)||Math.abs(Xe-je)>I*Ae+Pe)return}return{x:xe,y:je,z:ge,r:I,phase:te*2.137+me*4.711}}let ue=0;const we=k.filter(P=>P.kind==="fence").sort((P,I)=>{const ee=((P.a[0]+P.b[0])*.5-r[0])**2+((P.a[1]+P.b[1])*.5-r[1])**2,T=((I.a[0]+I.b[0])*.5-r[0])**2+((I.a[1]+I.b[1])*.5-r[1])**2;return ee-T}),ke=x?2.4:2;for(const P of we){if(ue>=b)break;const[I,ee]=P.a,T=P.b[0]-I,Z=P.b[1]-ee,te=Math.hypot(T,Z),me=Math.max(1,Math.ceil(te/ke)),xe=P.height??1.4,ge=P.agri?.075:.095,Me=P.agri?4020292:5988711,je=P.agri?6060131:9212568;for(let Ae=0;Ae<=me&&ue<b;Ae++){const Pe=fe([I+T*Ae/me,ee+Z*Ae/me],.12,!0);if(!Pe)continue;const{x:ze,y:Ne,z:Xe}=Pe;L.push(Pe),ue++,X.push([ze,Ne+xe*.5-.11,Xe,ge,xe+.22,ge,0,Me],[ze,Ne+xe+.02,Xe,ge*1.34,.06,ge*1.34,0,je])}}const le=(P,I)=>P[0]-I[0]||P[1]-I[1],De=To(S);let ae=De;De.length===S.length?v.roads!==S&&(ae=To(v.roads)):De.some(P=>P.points.length>2)&&(ae=Xo({roads:De}).visual.roads);const O=[],se=[];for(const P of ae){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!["minor","service","tertiary","secondary"].includes(P.roadClass)||!(P.width>=2&&P.width<=14)||E.length>=y)continue;let I=bs,ee=0,T;const Z=P.points.reduce((te,me,xe,ge)=>xe?te+Math.hypot(me[0]-ge[xe-1][0],me[1]-ge[xe-1][1]):0,0);for(let te=1;te<P.points.length&&E.length<y;te++){const[me,xe]=P.points[te-1],ge=P.points[te][0]-me,Me=P.points[te][1]-xe,je=Math.hypot(ge,Me);if(je>0&&je<2e3){for(;I<je&&E.length<y;I+=Et)if(!(ee+I<4||Z-ee-I<4)&&!(I<4&&te>1&&!No(P.points[te-2],P.points[te-1],P.points[te]))&&!(je-I<4&&te+1<P.points.length&&!No(P.points[te-1],P.points[te],P.points[te+1])))for(const Ae of[1,-1]){const Pe=Ae*ys(P.width),ze=[me+(I*ge-Pe*Me)/je,xe+(I*Me+Pe*ge)/je];if(Ae===1&&Math.hypot(ze[0]-r[0],ze[1]-r[1])+dn>Wt)break;const Ne=fe(ze,dn);if(!Ne||E.some(Je=>Math.hypot(Je.x-Ne.x,Je.z-Ne.z)<23))continue;const{x:Xe,y:ot,z:Ze}=Ne,st=8.65+.36*Math.sin(Xe+Ze),jt=-Math.atan2(Me,ge)-n*Math.PI/180+Math.PI/2;E.push(Ne),X.push([Xe,ot+st/2-.3,Ze,.21,st+.6,.21,0,10328462,!0],[Xe,ot+st-.43,Ze,2.15,.13,.13,jt,7169886]);for(const Je of[-.91,-.49,.49,.91])X.push([Xe+Math.cos(jt)*Je,ot+st-.25,Ze-Math.sin(jt)*Je,.11,.24,.11,0,7831413]);const lt={pos:Ne,en:ze,sign:Ae,angle:jt,width:P.width,roadClass:P.roadClass,station:ee+I,top:ot+st-.13,studs:X.slice(-4)};if(Vo(T,lt,(Je,$)=>fe(Je,$,!1,!1,T.pos),X)&&O.push({points:[T.en,ze],bottom:Math.min(T.top,lt.top)-.62}),T=lt,se.push(lt),Ae===1&&Math.hypot(Xe,Ze)>no-Et-dn)for(const Je of[-Et,Et]){if(lt.station+Je<0||lt.station+Je>Z)continue;const $=[ze[0]+Je*ge/je,ze[1]+Je*Me/je],[pe,be]=w($);if(Math.hypot(pe,be)+dn<=no)continue;const Te=M(pe,be);Number.isFinite(Te)&&O.push({points:[ze,$],bottom:Math.min(lt.top,Te+9.75)-.62})}L.push(Ne);break}ee+=je,I-=je}}}const _=La(f?.near),re=La(f?.far),G=(P,I,ee=!1)=>_?.(P,I,ee)??re?.(P,I,ee),ye=(P,I)=>P.some(ee=>He(ee,I,!0)===0),Be=j.filter(P=>P.kind==="grass").concat(A.flatMap(P=>(P.holes||[]).map(I=>({points:I}))));let Se=13791;const Ue=()=>(Se=Se*16807%2147483647)/2147483647;function q(P,I,ee=!1,T=!1){if(!T&&(ds(e.coverGrid,P,I)||D.some(te=>He(te,P,!0)<=I*I)))return;const Z=fe(P,I,!1,ee);if(Z){for(const te of O)if(He(te,P,!1)<(I+1.1)**2&&(Z.cap=Math.min(Z.cap??1/0,te.bottom-Z.y-1.85),Z.cap<2))return;return Z}}function J(P,I=!1){L.push(P);const{x:ee,y:T,z:Z,r:te}=P,me=I?.58+te*(.64+.46*Ue()):.48+te*(.55+.5*Ue()),xe=I?te*(.76+.22*Ue()):te*(.72+.28*Ue());K.push([ee,T-.15,Z,te,me,xe,Ue()*6.283,new _e(.72+.24*Ue(),.75+.22*Ue(),.7+.22*Ue()),I?1:0,null,P.cap,P.phase])}const H=[];for(const P of ae){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!(P.width>=2&&P.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(P.roadClass))continue;const I=[];let ee=6;for(let T=1;T<P.points.length;T++){const[Z,te]=P.points[T-1],me=P.points[T][0]-Z,xe=P.points[T][1]-te,ge=Math.hypot(me,xe);if(ge>0&&ge<2e3){for(;ee<ge;ee+=11){const Me=ee;for(const je of[-1,1]){const Ae=je*(P.width/2+3.1),Pe=[Z+(Me*me-Ae*xe)/ge,te+(Me*xe+Ae*me)/ge],ze=Math.hypot(Pe[0]-r[0],Pe[1]-r[1]);ze<Wt&&I.push({p:Pe,dist:ze})}}ee-=ge}}I.sort((T,Z)=>T.dist-Z.dist||le(T.p,Z.p)),I.forEach((T,Z)=>H.push({...T,rank:Z}))}for(const{p:P}of H.sort((I,ee)=>I.rank-ee.rank||I.dist-ee.dist||le(I.p,ee.p))){if(K.length>=(x?16:32))break;if(ye(D,P))continue;const I=q(P,1.32+Ue()*1.15);!I||K.some(([ee,,T])=>Math.hypot(I.x-ee,I.z-T)<8)||J(I,K.length%4===1)}const ve=K.length;let ce=0;const R=Math.min(W-K.length,x?24:84);for(const P of yr(D,r,Wt,R)){const I=q(P,1.18,!1,!0);if(I&&(I.cap=Math.min(I.cap??1/0,3.1+.42*Math.sin(I.phase)),J(I),++ce>=R))break}const Y=x?N?920:380:N||A.length?2600:1100;if(_||re||A.length||e.coverGrid?.length||N)for(let P=0;P<Y&&K.length<W;P++){const I=P*2.399963,ee=16+116*Math.sqrt(Ue()),T=r[0]+ee*Math.cos(I),Z=r[1]+ee*Math.sin(I),te=[T,Z],[me,xe]=w(te),ge=B(me,xe)>=.15,Me=ye(A,te);if(!Me&&ye(Be,te))continue;const je=Me||Yt(e.coverGrid,T,Z)>=.52;if(!je&&Yt(e.coverGrid,T,Z,"grass")>.5)continue;if(!je){if(ge&&!_&&!re){if(C.some(Pe=>He(Pe,te,!0)<225))continue}else if(!G(T,Z,ge)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Pe,ze])=>G(T+Pe,Z+ze,ge)).length<(ge?2:3))continue}const Ae=q(te,1.25+(je?2.85:2.35)*Ue(),je||ge);Ae&&J(Ae,Ue()<(ge||ye(U,te)?.54:.44))}if(!K.length&&!X.length)return null;const oe=new yn,ne=new aa,Q=new _e;oe.name="근경 식생·도로변 시설",oe.userData.siteBackdrop=!0,oe.userData.counts={trees:K.length,roadside:ve,poles:E.length,posts:ue},ce&&(oe.userData.counts.orchardTrees=ce),oe.position.set(a/2,0,i/2),oe.scale.x=-1;function ie(P,I,ee,T){const Z=new hn(I,ee,T.length);Z.name=P,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,T.forEach(([te,me,xe,ge,Me,je,Ae,Pe],ze)=>{ne.position.set(te,me,xe),ne.scale.set(ge,Me,je),T[ze][9]?ne.quaternion.copy(T[ze][9]):ne.rotation.set(0,Ae,0),ne.updateMatrix(),Z.setMatrixAt(ze,ne.matrix),Z.setColorAt(ze,Q.set(Pe))}),I.morphAttributes.position&&(T.forEach((te,me)=>Z.setMorphAt(me,{morphTargetInfluences:[te[8]?1:0]})),Z.morphTexture.needsUpdate=!0),oe.add(Z)}X.length&&ie("도로변 전주·울타리 기둥",Ar(X),new en,X);let de;if(K.length){const P=Ns(oe,null);oe.userData.applySeason({season:o});const I=[],ee=[K.filter(T=>!T[8]),K.filter(T=>T[8]===1)];!ce&&(!ee[0].length||!ee[1].length)&&(ee[0]=K.filter((T,Z)=>Z%2===0),ee[1]=K.filter((T,Z)=>Z%2===1));for(let T=0;T<2&&T<K.length;T++){const Z=ee[T];if(!Z.length)continue;const te=T===1,me=dl(te,x);let xe=0;for(let Me=1;Me<me.pos.length;Me+=3)xe=Math.max(xe,me.pos[Me]);for(const Me of Z)Me[10]&&(Me[4]=Math.min(Me[4],Me[10]/xe)),I.push({x:Me[0],z:Me[2],r:Me[3],h:xe*Me[4],evergreen:te,phase:Me[11]});Ko(oe,"근경 수목",me,P,te?"pine":"broad");const ge=oe.children.at(-1);oe.remove(ge),ge.geometry.setAttribute("treePhase",new rs(Float32Array.from(Z,Me=>Me[11]),1)),ie(ge.name,ge.geometry,ge.material,Z)}if(delete oe.userData.treeShadows,c?.domElement&&(de=Ls([],I,M)),de){if(s||l?.level){const T=de.mesh.geometry;de.mesh.geometry=la(T,M,!0),T.dispose()}de.mesh.name="근경 수목 그림자",de.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),oe.add(de.mesh)}}return{group:oe,poleEnds:se,dispose(){oe.removeFromParent(),de&&(oe.remove(de.mesh),de.dispose(),de=null);for(const P of oe.children)P.dispose(),P.geometry.dispose(),P.material.dispose();oe.clear()}}}const Jo=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Bn=512,Uo=`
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
}`;function Va(e,t){const s=new cs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of s.textures)n.minFilter=Vt,n.magFilter=Vt,n.wrapS=ha,n.wrapT=ha,n.generateMipmaps=!1;return s}function hc(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const n=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),r=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Va(n,r),i=Va(n,r),f=new kt;f.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));const c=new oi(-1,1,1,-1,0,1),o=new ai,l=new pt(f,null);l.frustumCulled=!1,o.add(l);const u=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:cc,uniforms:{nearMap:{value:t},texel:{value:new qt(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),h=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:fc,uniforms:{featA:{value:i.textures[0]},featB:{value:i.textures[1]},stepUv:{value:new qt(1/n,1/r)}},depthTest:!1,depthWrite:!1}),d=new vo({glslVersion:xo,vertexShader:Uo,fragmentShader:uc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new qt(1/n,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(i),e.render(o,c),l.material=h,e.setRenderTarget(a),e.render(o,c),l.material=d,e.setRenderTarget(i),e.render(o,c),d.uniforms.srcA.value=i.textures[0],d.uniforms.srcB.value=i.textures[1],d.uniforms.axisStep.value.set(0,1/r),e.setRenderTarget(a),e.render(o,c)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,i.dispose(),u.dispose(),h.dispose(),d.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:r,bytes:n*r*4*2,dispose(){a.dispose()}}}const dc=`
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
};`;async function pc(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([dc],{type:"text/javascript"})),r=new Worker(n);return new Promise((a,i)=>{const f=()=>{s?.removeEventListener("abort",c),r.terminate(),URL.revokeObjectURL(n)},c=()=>{f(),i(new DOMException("Aborted","AbortError"))};if(s?.aborted){c();return}s?.addEventListener("abort",c,{once:!0}),r.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},r.onerror=()=>{f(),a(null)},r.postMessage({urls:e,size:t})})}async function mc(e,t,s){const n=t*t*4,r=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const i=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const c=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!c.ok)throw new Error("material");const o=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||o.width!==t||o.height!==t)throw new Error("material size");i.drawImage(o,0,0),r.set(i.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return r}finally{a.width=a.height=0}}async function gc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",r=Jo.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await pc(r,Bn,e)??await mc(r,Bn,e),i=new si(a,Bn,Bn,Jo.length);return i.wrapS=i.wrapT=Rn,i.generateMipmaps=!0,i.minFilter=nn,i.magFilter=Vt,i.anisotropy=t,i.needsUpdate=!0,i}function vc(e,t,s,n){const r=e.domElement,a=new AbortController,{signal:i}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new $e(...n.dir).normalize()}};let c=!1,o=!1,l=null;function u(d){o||!d?.near?.texture||(l?.dispose(),l=hc(e,d.near.texture),f.scanWeightA.value=l?.weightA??null,f.scanWeightB.value=l?.weightB??null,f.scanWeightsReady.value=l?1:0)}u(t);async function h(){const d=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await gc(i,m);if(o||i.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,r.dataset.groundDetail=`${Bn}x${Jo.length}`,s()}catch{o||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:f,updateAtlas(d){u(d)},consider(d){c||o||Math.abs(d.position.y)>260&&d.matrixWorld.elements[9]>.7||(c=!0,r.dataset.groundDetail="loading",h())},dispose(){o=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,l?.dispose(),l=null,f.scanWeightA.value=null,f.scanWeightB.value=null,c&&delete r.dataset.groundDetail}}}const Na=`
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
`;async function xc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},n]=await Promise.all([ti(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const r=await n.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:a,width:i,height:f,type:c}=new s().parse(r);if(i!==1024||f!==512||a.length!==4*i*f)return null;const o=new xn(a,i,f,ii,c);return o.colorSpace=ri,o.wrapS=Rn,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=nn,o.magFilter=Vt,o.needsUpdate=!0,new In({side:fs,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new _e},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ta(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function bc({skyScene:e,renderer:t,wake:s}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),r=t?.domElement;let a=0,i=null,f=null,c=null,o=null,l,u=!1;function h(){a++,i&&n.material===f&&(n.material=i),i=null}function d(){r?.dataset?.aerial!=="active"&&h()}r?.addEventListener?.("neo-aerial",d);function m(){if(!c){const x=o=new AbortController;l=setTimeout(()=>x.abort(),12e3),c=xc(x.signal).then(y=>y&&(u||x.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):f=y).catch(()=>null).finally(()=>clearTimeout(l))}return c}async function p(x,y=x){const b=i?.uniforms??n?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(u||w||!n||r?.dataset?.aerial!=="active"||!Ta(x,y))return h(),!1;const M=++a,z=n.material,S=f||await m();if(!S||u||M!==a||r.dataset.aerial!=="active"||n.material!==z||!Ta(x,y))return!1;z!==S&&(i=z);const v=S.uniforms;return v.horizon.value.copy(i.uniforms?.horizon?.value??new _e(12374749)),v.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),v.targetAlt.value=x.alt*Math.PI/180,n.material=S,s?.(),!0}function g(){u||(u=!0,h(),r?.removeEventListener?.("neo-aerial",d),clearTimeout(l),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=c=o=null)}return{show:p,pause:h,dispose:g}}const Wa=[60,80],Jn=`smoothstep(${Wa[0]}.,${Wa[1]}.,length(blendView))`,Po=new WeakMap;function Os(e){return Po.has(e)||Po.set(e,{value:0}),Po.get(e)}function Oa(e,t=0){Os(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function yc(e,t,s,n,r){const a=new Map;function i(c){const o=t?.__neoTexCache?.near,l=c?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!c.userData.siteBackdrop||a.has(c))return;const u=l.clone(),h=c.geometry.parameters,d=c.position,m=({position:p})=>new $e((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,g){l.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=Os(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(p.uniforms.yardKey={value:m(r[0])},p.uniforms.yardFill={value:m(r[1])},p.uniforms.yardRatio={value:new qt(1,h.height/h.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
      `)},c.material=u,a.set(c,()=>{c.material===u&&(c.material=l),u.dispose()})}for(const c of e.children)i(c);const f=c=>i(c.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const c of a.values())c();a.clear()}}const Qo=Math.PI/180,wc=2*Math.PI*6378137,Mc=Math.atan(Math.sinh(Math.PI))/Qo,kc=19,Sc=(e,t)=>(e%t+t)%t,_t=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function zc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function Cc(e,t,s){const{c:n,s:r}=e;return[-t*n+s*r,-t*r-s*n]}function Gs(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Ac(e,t){return Gs(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Hs(e,t,[s,n,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,n],[s+r,n],[s+r,n+r],[s,n+r]]}}function Ga(e,t,s,n,r){const{x:a,y:i,n:f,step:c}=zc(e,t),o=n/c,l=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(i-o)),d=Math.min(f,Math.ceil(i+o)),m=u-l,p=d-h;if(m<1||p<1||m>f||m*p>r)return null;const g=(b,w)=>Cc(e,(b-a)*c,(i-w)*c),x=[];for(let b=h;b<d;b++)for(let w=l;w<u;w++){const M={z:t,x:Sc(w,f),y:b},z=[g(w,b),g(w+1,b),g(w+1,b+1),g(w,b+1)];x.push(Hs({tile:M,col:w-l,row:b-h,inner:s,outer:n,corners:z},M,[0,0,1]))}const y={z:t,columns:m,rows:p,metresPerTile:c,west:(l-a)*c,north:(i-h)*c,corners:[g(l,h),g(u,h),g(u,d),g(l,d)]};return{cells:x,bounds:y}}function jc(e={}){const{origin:t,offset:s=[0,0],bearing:n=180,nearRadius:r=170,farRadius:a=920,farZoom:i=16,maxTiles:f=74}=e||{},{longitude:c,latitude:o}=t||{};if(!Array.isArray(s)||s.length!==2||![c,o,n,r,a,...s].every(Number.isFinite)||Math.abs(c)>180||Math.abs(o)>Mc||!(r>0&&a>r)||![16,17].includes(i)||!Number.isSafeInteger(f)||f<0)return _t("invalid");const l=o*Qo,u=n%360*Qo,h=wc*Math.cos(l),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(c+180)/360+s[0]/h,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-s[1]/h};if(Math.abs(s[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return _t("extent");const m=Ga(d,kc,0,r,f);if(!m)return _t("budget");const p=m.cells;for(let g=i;g>=16;g--){const x=Ga(d,g,r,a,f-p.length);if(!x)continue;const y=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:r,farRadius:a,farZoom:g,near:p,far:y,nearGrid:m.bounds,farGrid:x.bounds,tiles:[...p,...y].map(b=>b.tile)}}return _t("budget")}function Uc(e,t){if(e?.mode!=="aerial")return _t(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return _t("incomplete");const n=[...e.near,...e.far],r=[];for(let a=0;a<n.length;a++){const i=n[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return _t("missing");if(!Gs(i.tile,f.tile))return _t("mismatch");const c=Ac(i.tile,f.source);if(!c)return _t("mismatch");r.push(Hs(i,f.source,c))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function Pc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Bc({z:e,x:t,y:s}){const n=Pc(e);if(![t,s].every(r=>Number.isInteger(r)&&r>=0&&r<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const It=({z:e,x:t,y:s})=>[e,s,t].join("/"),Ln=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function po(e){try{e?.close()}catch{return!1}}async function Dc(e,t,s,n){const r=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=r?.headers?.get("Content-Type")||"";if(n.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const i=await r.blob();if(n.aborted||!(i?.size>=1024))return null;const f=await s(i,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(po(f),null):f}function Rc(e,t,s){return new Promise(n=>{const r=new AbortController;let a=!1;function i(o){if(a){po(o);return}a=!0,clearTimeout(c),s.delete(f),n(o)}function f(){i(null),r.abort()}const c=setTimeout(f,t.timeoutMs);s.add(f),Dc(e,t.fetchImpl,t.decode,r.signal).then(i,()=>i(null))})}function Ic(e,t,s){s.users++;const n=e.z!==t.z,r=s.image.width/(n?2:1),a=s.image.height/(n?2:1);let i=!1;return{tile:e,source:t,sw:r,sh:a,sx:n?e.x%2*r:0,sy:n?e.y%2*a:0,get bitmap(){return i?null:s.image},release(){i||(i=!0,--s.users===0&&(po(s.image),s.image=null))}}}function Fc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:n},i=new Set;let f=0;function c(){for(;f<r&&i.size;){const h=i.values().next().value;i.delete(h),h()}}function o(h,d){return new Promise((m,p)=>{function g(){i.delete(x),m(null)}function x(){d.delete(g),f++,h().then(m,p).finally(()=>{f--,c()})}i.add(x),d.add(g),c()})}async function l(h,{signal:d,requireComplete:m=!1}={}){const p=Array.from(h,Bc),g=new Set;let x=!1;const y=new Map,b=new Map,w=()=>{for(const k of g)k();g.clear()};function M(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||d?.aborted)return null;let j;try{j=e({...k,path:It(k)})}catch{return null}if(!j)return null;for(let U=0;U<C&&!x&&!d?.aborted;U++){const A=await Rc(j,a,g);if(A)return{image:A,users:0}}return null}async function S(k){const C=Ln(k),j=It(C);return y.has(j)||y.set(j,o(()=>z(C,1),g).then(U=>(b.set(j,U),U))),y.get(j)}async function v(k,C,j=!1){const U=[];for(const B of k){const N=It(B);b.has(N)||(b.set(N,null),U.push(B))}let A=0;async function D(){for(;A<U.length&&!x&&!d?.aborted;){const B=U[A++],N=await o(()=>z(B,C),g);b.set(It(B),N),j&&!N&&!x&&!d?.aborted&&(!B.z||!await S(B))&&(x=!0,w())}}await Promise.all(Array.from({length:Math.min(r,U.length)},D)),M()}M(),d?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(It)),C=m&&!p.some(A=>A.z>0&&k.has(It(Ln(A))));if(await v(p,3,C),x)return{tiles:p.map(()=>null),release(){}};const j=p.filter(A=>A.z>0&&!b.get(It(A)));j.length&&await v(j.map(Ln),1),M();const U=p.map(A=>{const D=b.get(It(A))||!A.z?A:Ln(A),B=b.get(It(D));return B?Ic(A,D,B):null});return{tiles:U,release(){for(const A of U)A?.release()}}}finally{d?.removeEventListener("abort",w);for(const k of b.values())k&&!k.users&&po(k.image);b.clear()}}async function u(h,d){return(await l([h],d)).tiles[0]}return{loadTile:u,loadTiles:l}}const _c=Fc({urlFor:({path:e})=>Bi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),fn=256;function Vn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Ec(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:s}}function Lc(e,t,s,n=.35){const r=new Uint8ClampedArray(e),a=t*4,i=1+4*n;for(let f=1;f<s-1;f++)for(let c=1;c<t-1;c++){const o=f*a+c*4;for(let l=0;l<3;l++){const u=o+l;e[u]=i*r[u]-n*(r[u-4]+r[u+4]+r[u-a]+r[u+a])}}return e}function Ha(e,t,s,n,[r,a],i,f=!1){const c=document.createElement("canvas");c.width=e.columns*fn,c.height=e.rows*fn;try{const o=c.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:m,row:p}=t[d],{bitmap:g,sx:x,sy:y,sw:b,sh:w}=s[n+d];o.drawImage(g,x,y,b,w,m*fn,p*fn,fn,fn)}if(f){const d=o.getImageData(0,0,c.width,c.height);Lc(d.data,c.width,c.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new lo(c);i.push(l),l.colorSpace=co,l.flipY=!1;const u=e.west+r,h=e.north+a;return{texture:l,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw c.width=c.height=0,o}}async function Vc({pin:e,offset:t=[0,0],bearing:s=180,signal:n}={}){if(Vn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=jc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const a=[...t],{textures:i,dispose:f}=Ec(n);let c,o=!1;try{c=await _c.loadTiles(r.tiles,{signal:n,requireComplete:!0}),Vn(n);const l=Uc(r,c);if(l.mode!=="aerial")return null;const u=Ha(l.nearGrid,l.near,c.tiles,0,a,i,!0),h=Ha(l.farGrid,l.far,c.tiles,l.near.length,a,i);return Vn(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(l){if(Vn(n),l?.name==="AbortError")throw l;return null}finally{c?.release(),o||f()}}const qa=3;function Nc({radius:e=50,w:t,d:s,offset:n=[0,0],bearing:r=180}){if(![e,t,s,r,...n].every(Number.isFinite)||n.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=r*Math.PI/180;return{radius:e,inner:e-qa,outer:e+qa,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function Tc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),n=s?e.near:e,r=s?e.far:e;for(const a of[n,r]){const i=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(i?.width)||!Number.isInteger(i?.height)||i.width<1||i.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<r.west||n.east>r.east||n.north>r.north||n.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:r}}function Wc(e,{near:t,far:s}){const n=r=>new da(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new qt(e.x,e.z)},blendGrid:{value:new da(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(s)},blendRange:{value:new qt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Nn(e,t,s){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Oc(e,t,s){const n=e.clone(),r=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+r,n.onBeforeCompile=function(a,i){if(e.onBeforeCompile.call(this,a,i),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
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
  `)},n}function Gc({ground:e,group:t,options:s,atlas:n,detail:r,verify:a}){const i=Nc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Tc(n,i),c=r?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new $e(.49,.72,.49)}}:null,o={...Wc(i,f),...c,...r?.uniforms},l=[],u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:x}of l)p.material===x&&(p===e&&(g.map=x.map),p.material=g),x.dispose()}}function m(p,g){const{material:x}=p;if(Array.isArray(x)||p.isInstancedMesh)throw Error("unsupported surface");const y=Oc(x,g,o);l.push({mesh:p,material:x,mat:y})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,g,x,...y){u?.call(this,p,g,x,...y),r.consider(x)}),{restore:d}}catch(p){throw d(),p}}function Hc(e,t,s){const n=e.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const r=new cs(2,2),a=e.getRenderTarget(),i=e.debug,f=i.onShaderError,c=i.checkShaderErrors;let o=!0;try{return i.onShaderError=()=>{o=!1},i.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,s),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),i.checkShaderErrors=c,i.onShaderError=f,r.dispose()}}function Tn(e=180){const n=Math.PI/180,r=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(r)*a,Math.sin(46.2*n),-Math.cos(r)*a]}}function qc(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Wn=new WeakMap;function Xc(e,t,s){let n=Wn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,i=setTimeout(()=>a.abort(),3e4),f=Vc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(i));n={key:t,controller:a,pending:f},Wn.set(e,n)}const r=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==r||Wn.get(e)!==n||(Wn.delete(e),n.controller.abort())}}}function Yc({scene:e,skyScene:t,camera:s,renderer:n,w:r,d:a},i,f){const c=n.domElement;let o,l,u,h,d,m=0;function p(v){!c?.dataset||c.dataset.aerial===v||(c.dataset.aerial=v,c.dispatchEvent(new Event("neo-aerial")))}function g(){d?.dispose(),d=null,o?.release(),o=null}let x;function y(v,k,C,j,U){try{v.nature=lc({...k,w:r,d:a,level:C.level,atlas:U,renderer:n,sun:j,layout:C}),v.nature&&e.add(v.nature.group)}catch{v.nature?.dispose(),v.nature=null}try{const A=oc({...k,nearPoles:v.nature?.poleEnds,w:r,d:a,level:C.level,atlas:U,renderer:n,sun:j});A&&(A.group.name="site-horizon-belt",e.add(A.group),v.horizon=A)}catch{v.horizon=null}}function b(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function w(v,k){b(),!(!v?.data||!k||v.regional||l)&&(x={},y(x,v,k,v.sun))}function M(){b(),++m,Oa(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function z(){M(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const v=o;o=null,v&&queueMicrotask(v.release)}function S(v,k,C){b();const{pin:j,offset:U=[0,0],bearing:A=180,data:D}=v;if(!k||!D||!j||v.regional||!ba(globalThis.location)){z(),w(v,k);return}if(u===v){w(v,k),p("fallback");return}u=null;const B=[j.latitude,j.longitude,...U].join("/"),N=++m;B!==o?.key&&(g(),o=Xc(c,B,{pin:j,offset:U,bearing:A})),p("loading"),o.pending.then(W=>{if(N===m){try{if(!W||!ba(globalThis.location)){u=v,g(),w(v,k),p("fallback"),f();return}const V=n.capabilities.getMaxAnisotropy?.()||1;for(const K of[W.near?.texture,W.far?.texture])K&&K.anisotropy!==V&&(K.anisotropy=V,K.needsUpdate=!0);const L={w:r,d:a,bearing:A,offset:U,radius:qc(D)},E=!v.day||v.day==="now"?Tn(A):v.sun;d?d.updateAtlas?.(W):d=vc(n,W,f,E?.dir?E:Tn(A)),E?.dir&&d.uniforms.scanLight.value.set(...E.dir).normalize(),l={layer:Gc({ground:i,group:k.group,options:L,atlas:W,detail:d,verify:()=>Hc(n,e,s)}),layout:k},y(l,v,k,E,W),k.setAerial(!0,W),Oa(e,L.radius),(!v.day||v.day==="now")&&C(Tn(A)),p("active"),h??=bc({skyScene:t,renderer:n,wake:f}),h.show(Tn(A),v).catch(()=>h?.pause())}catch{const V=!!l;z(),u=v,V&&C(v.sun),w(v,k),p("fallback")}f()}})}return{pause:M,show:S,showVector:w,dispose:z}}const Dn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Xa={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Kc(e,t){const s=new AbortController,{signal:n}=s,r={url:e,texture:null,dispose(){s.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const i=await a.blob();if(n.aborted)return;const f=await createImageBitmap(i,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const c=new ui(f);c.flipY=!1,c.colorSpace=co,c.wrapS=Rn,c.needsUpdate=!0,r.texture=c}).catch(()=>{}),r}const Bo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function $c(e){return()=>(e=e*16807%2147483647)/2147483647}function Zc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new xn(t,128,128,is);return s.wrapS=s.wrapT=Rn,s.generateMipmaps=!0,s.magFilter=Vt,s.minFilter=nn,s.needsUpdate=!0,s}const qs=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Jc({profile:e,weather:t,night:s,season:n,mapped:r,grain:a,haze:i,horizon:f,lightDir:c,join:o}){return new In({side:fs,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:i,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:c},sky:{value:s?new _e(529970):new _e(n.sky).lerp(i.value,e.clouds*.83)},autumn:{value:n===Dn.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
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
      }`})}function Qc(e,t,s,n){const r=e.material,a=e.material=r.clone();return a.blending=ci,a.blendSrcAlpha=fi,a.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(i,f){r.onBeforeCompile.call(this,i,f),i.uniforms.siteJoin=t,i.uniforms.siteGrain=s,i.uniforms.siteSnow={value:n},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=a.map,e.material=r,a.dispose()}}function ef({w:e,d:t,h:s,size:n,weather:r,night:a,grain:i,haze:f,time:c}){const o=new pt(new gn(n*14,n*14),new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:i,haze:f,time:c,height:{value:s},size:{value:n},halfSize:{value:new qt(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:a}},vertexShader:`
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function tf({size:e,w:t,d:s,h:n,weather:r,random:a,time:i,renderer:f,night:c}){const o=r==="snow",l=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*l*3);for(let g=0;g<u;g++){const x=g*l*3;h[x]=a()-.5,h[x+1]=a(),h[x+2]=a()-.5,o||h.copyWithin(x+3,x,x+3)}const d=new kt;d.setAttribute("position",new bn(h,3));const m=new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:i,snow:{value:o},night:{value:c},size:{value:e},room:{value:new $e(t/2+.35,n+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new hi(d,m):new di(d,m);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function nf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const r=Math.pow(e(),.83)*45,a=e()*2*Math.PI,i=Math.round(48+r*Math.cos(a)),f=Math.round(48+r*Math.sin(a)),c=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||t.set([c,c,c,255],((f+o)*96+i+l)*4)}const s=new xn(t,96,96);return s.generateMipmaps=!0,s.magFilter=Vt,s.minFilter=nn,s.needsUpdate=!0,s}function of({group:e,w:t,d:s,size:n,season:r,random:a,weather:i},f,c){const o=us.clamp(n*.5,10,19)+6.5,l=r===Dn.winter;for(const u of[-1,0,1]){const h=new yn;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?s/2:s+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?s:t)+o*1.4,m=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new hn(new Eo(.64,1,1,6),new en({color:6508610}),m*9),g=new hn(new Eo(1,1,.085,16),new en({color:i==="snow"?14213869:6577746}),m),x=new hn(new gn,new en({map:c,alphaTest:.43,side:on}),m*99),y=new hn(new gn(5,5),new In({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);y.renderOrder=2,h.add(p,g,x,y);const b=new aa,w=new $e(0,1,0),M=new _e,z=(S,v,k,C)=>{const j=k.clone().sub(v);b.position.lerpVectors(v,k,.5),b.scale.set(C,j.length(),C),b.quaternion.setFromUnitVectors(w,j.normalize()),b.updateMatrix(),p.setMatrixAt(S,b.matrix)};for(let S=0;S<m;S++){const v=d*((S+.38+a()*.24)/m-.5),k=a()*3.1,C=3.9+a()*2.7,j=new $e(v,0,k),U=r.leaves[(S+u+1)%r.leaves.length];b.position.set(v,.043,k),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),g.setMatrixAt(S,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),y.setMatrixAt(S,b.matrix),z(9*S,j,new $e(v,C*.93,k),C*.018);for(let A=0;A<9;A++){const D=A*2.4+v,B=.45+A*.062,N=C*(l?(1-B)*.29:(1-B)*.41),W=new $e(v+N*Math.cos(D),C*B,k+N*Math.sin(D));A<8&&z(9*S+A+1,new $e(v,C*(B-.21),k),W,C*.006);for(let V=0;V<11;V++){b.position.copy(W),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,V*1.76,a()-.5);const L=C*(.19+a()*.13)*(l?1.3-B*.84:1);b.scale.set(L,L*(l?.75:1),1),b.updateMatrix();const E=S*99+A*11+V;x.setMatrixAt(E,b.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+B*.31),i==="snow"&&M.lerp(new _e(15134450),V%3===0?.47:.12),x.setColorAt(E,M)}}}}}function af({scene:e,skyScene:t,camera:s,renderer:n,w:r,d:a,h:i,sun:f,sunRoof:c}){const o=e.userData.__neoBounds?.topH||i||4,l=Math.max(r,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let g=null,x=0,y=null;function b(){y?.dispose(),y=null}function w(){if(!g)return;const{group:S,sky:v,original:k,lights:C,grain:j,foliage:U}=g;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),m&&(m.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:A,color:D,intensity:B}of C)A.color.copy(D),A.intensity=B;S.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),v?.dispose(),j.value.dispose(),U?.dispose(),g=null}function M(S){if(!g)return!1;const{animated:v,original:k,sky:C,sides:j}=g,U=y?.texture,A=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),s){const D=s.position,B=D.x-r/2,N=D.z-a/2,W=Math.hypot(B,D.y-o*.4,N);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(D.y)/(l*5.75))),n&&g.darkMap){const V=us.smoothstep(W/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*V)}e.fog.near=Math.max(l*.06,W-l*.89),e.fog.far=e.fog.near+g.range*Math.max(l,g.minSpan);for(const{line:V,side:L}of j)V.visible=D.y>o+9||(L?L*B:N)<Math.hypot(B,N)*.25}if(v){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(D-x)/1e3)),x=D}return v||!!A}function z(S){if(w(),!S){y&&queueMicrotask(()=>{g||b()});return}const{weather:v="clear",night:k=!1,mapped:C=!1}=S,j=Object.hasOwn(Bo,v)?Bo[v]:Bo.clear,U=Object.hasOwn(Dn,S.season)?Dn[S.season]:Dn.summer,A=$c(32873),D=(v==="rain"||v==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:m?.opacity,exposure:n?.toneMappingExposure},N=[f,c].filter(Boolean).map(ae=>({light:ae,color:ae.color.clone(),intensity:ae.intensity})),W=f?f.position.clone().sub(f.target.position).normalize():new $e(.5,.8,-.3).normalize(),V=new yn,L=[];V.name="site-atmosphere";const E={value:Zc(A)},X={value:new _e(vs(v,k))},K=X.value.clone();if(!C&&v!=="fog"){const ae=k?v==="snow"?6385798:2635592:v==="rain"?5002847:v==="snow"?14017002:9145999;K.lerp(new _e(ae),.89)}const he={value:0};!C&&v!=="fog"&&u&&d?.isMeshBasicMaterial&&s&&(B.resetPaving=Qc(h,he,E,v==="snow"));const fe={size:l,w:r,d:a,h:o,season:U,profile:j,weather:v,night:k,mapped:C,group:V,renderer:n,random:A,time:p,grain:E,haze:X,horizon:K,lightDir:W,join:he},ue=u?Jc(fe):null,we=ue&&!k&&!C&&v!=="fog"&&v!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Xa,S.season)?Xa[S.season]:null;(y?.url||null)!==we&&(b(),we&&(y=Kc(we,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const ke=C||we?null:nf(A),le=S.data?.distantBuildings?.length?v==="clear"?91:104:42;g={original:B,group:V,sky:ue,mapped:C,darkMap:k&&C,grain:E,foliage:ke,lights:N,sides:L,join:he,range:j.range,animated:D,minSpan:v==="fog"?10:C?le:17},u&&(u.material=ue),e.fog=new li(K,0,l*j.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:v==="rain"?.73:1)),g.relight=()=>{f&&W.copy(f.position).sub(f.target.position).normalize();for(const{light:ae}of N)ae.intensity*=k?.52:j.sunlight,ae.color.lerp(new _e(k?9418736:U.sun),k?1:.55)},g.relight(),d&&h.material.color.multiply(new _e(k?11780828:v==="rain"?7702166:v==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:j.sunlight),ke&&of(fe,L,ke);const De=[];if(k){const ae=Math.max(9,Math.min(35,l*.86)),O=new pa(16766639,ae*ae*3.42,ae*3.6,2);O.position.set(r*.72,o*1.45,-ae);const se=new pa(9812976,ae*ae*1.9,ae*3.6,2);se.position.set(-ae*1.1,o*1.55,a*.91),C&&(O.position.set(r*.76+ae*.25,o*1.6,-ae*.8),se.position.set(-ae*.76,o*1.68,a+ae*.63),O.intensity*=1.58,se.intensity*=2.12),De.push(O,se),V.add(O,se)}C&&(B.resetPaving=yc(e,n,v,k,De)),(v==="rain"||v==="snow")&&V.add(ef(fe)),(v==="rain"||v==="snow")&&V.add(tf(fe)),V.traverse(ae=>{ae.userData.siteBackdrop=!0,ae.userData.__noGtao=!0}),e.add(V),x=performance.now(),M(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),b()}}}function sf([e,t,s,n],r,a,i){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),c=(f(e,t)+f(n,s))/2,o=Math.min(8,Math.max(1,Math.round(c/7))),l=Math.max(1,Math.round((f(e,n)+f(t,s))/3)),u=8,h=(m,p,g,x,y)=>[m[0]+g*(p[0]-m[0]),m[1]+x,m[2]+g*(p[2]-m[2]),y,g*o,-3,m[6]],d=[];for(let m=0;m<o;m++){const p=(m+.5)/o,g=h(e,t,p,0,0),x=h(n,s,p,0,l);let y,b;for(let w=0;w<=u;w++){const M=(m+w/u)/o,z=r*(1-(2*w/u-1)**2),S=h(e,t,M,z,0),v=h(n,s,M,z,l);w&&(a(y,S,v,b),d.push([y,g,S],[b,v,x])),y=S,b=v}}i(d)}function rf(e,t){let s=1/0,n;for(let r=0;r<e.length;r++){const a=e.at(r-1),i=e[r],f=i[0]-a[0],c=i[1]-a[1],o=Math.hypot(f,c);if(o<3)continue;const l=-c/o,u=f/o,h=(a[0]+i[0])/2,d=(a[1]+i[1])/2,m=p=>{p<s&&(s=p,n={a,b:i,i:r,x:h,z:d,nx:l,nz:u,width:o})};m(200-Math.min(o,100));for(const[p,g,x,y,b]of t){if(Math.abs(h-p)>80+Math.abs(x)||Math.abs(d-g)>80+Math.abs(y))continue;const w=Math.min(1,Math.max(0,((h-p)*x+(d-g)*y)*b)),M=p+w*x-h,z=g+w*y-d,S=Math.hypot(M,z),v=(l*M+u*z)/S;S<70&&v>.45&&m(S+14*(1-v)-Math.min(20,o)*.28)}}return n}function lf(e,t){const s=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const r=n.points.map(t);for(let a=1;a<r.length;a++){const[i,f]=r[a-1],c=r[a][0]-i,o=r[a][1]-f,l=c*c+o*o;if(l>.01&&s.push([i,f,c,o,1/l]),s.length>=1200)return s}}return s}const it=[255,255,255],On=[32,34,39],Ya=[102,46,145],cf=[155,203,58],Jt=[11,66,130],Ft=[255,194,23],ff=[0,109,86],Do=[203,39,47],uf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,it,Ya,1.05,[[0,.16,Ya],[.84,.16,cf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],it,1.02,[[0,.1,Jt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,it,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,ff],[.67,.26,Do]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,On,Ft,1,[[.89,.11,Ft]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Ft,Jt,1.08,[[0,.15,Jt],[.85,.15,Jt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Do,it,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Ft,it,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Jt,it,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,On,Ft,1,[[.86,.14,Ft]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],it,1,[[.88,.12,Do]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,On,Ft,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,On,it,1.08,[[.93,.07,Ft]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],it,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],it,1.12,[[0,.12,Ft]],"left"],["bank",/^신한은행/,[18,75,173],it,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],it,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],it,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,it,Jt,1,[[0,.085,Jt]],"center"]],Ka=e=>"rgb("+e.join(",")+")";function hf(e,t){for(const[s,n,r,a,i,f,c]of uf){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const o=n.exec(e);if(!o)continue;const l=e.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:r,letter:a,height:i,stripes:f,layout:c}}}function df(e,t,s,n){const{title:r,branch:a,board:i,letter:f,stripes:c,layout:o}=t,l=(p,g,x,y,b)=>{e.fillStyle=Ka(p),e.fillRect(g,x,y,b)};l(i,0,0,s,n);for(const[p,g,x]of c)l(x,0,n*p,s,n*g);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,m=u?s*.08:a?s*.36:s*.5;h&&l(it,.08*s,0,.84*s,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=Ka(f),e.fillText(r,m,n*.51,s*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,n*.54,s*.245))}function $a(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function pf({a:e,b:t,nx:s,nz:n,height:r,levels:a,base:i=0,owner:f,shops:c,project:o},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=r/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const m of c){const{name:p,kind:g,floor:x=1}=m;if(!Number.isInteger(x)||x<1||x>a||typeof p!="string"||!p.trim())continue;d.has(x)||d.set(x,new Map);let y=1/0;if(o&&m.point?.every(Number.isFinite)){const[b,w]=o(m.point);y=(b-e[0])*n-(w-e[1])*s}d.get(x).set(p,{name:p,kind:g,along:y})}for(const[m,p]of d){const g=m>1,x=.86*u/p.size;let y=0;const b=[...p.values()];o&&b.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of b){const z=g?null:hf(w,M),S=g?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),v=i+(g?(m-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(y+++.5)/p.size;l.push({profile:z,owner:f,name:w,kind:M,glass:g,nx:s,nz:n,y:v,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+s*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function mf(e,{profile:t,name:s,kind:n,glass:r,w:a,h:i},f,c,o,l){if(e.save(),e.translate(f,c),e.scale(o/a,l/i),t){df(e,t,a,i),e.restore();return}const u=!r&&/pharmacy|약국/.test(n)&&a>2*i?i:0;r||(e.fillStyle=$a(n),e.fillRect(0,0,a,i),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*i),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,i),e.font="bold "+.75*i+"px sans-serif",e.fillStyle=$a(n),e.fillText("약",u/2,i/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*i+"px sans-serif",e.fillStyle="#ffffff",r&&(e.lineWidth=i*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,d,i/2,h)),e.fillText(s,d,i/2,h),e.restore()}const Gn=()=>{};function gf(e,t){if(!globalThis.document||!t?.length)return Gn;const s=[];for(const b of t)b.shops?.length&&pf(b,s);if(!s.length)return Gn;const n=document.createElement("canvas"),r=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/r),i=Math.min(768,Math.floor(2048/r)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Gn;n.width=r*i,n.height=a*f;const c=n.getContext("2d");if(!c)return Gn;c.textAlign="center",c.textBaseline="middle";const o=[],l=[],u=[];s.forEach((b,w)=>{const{x:M,y:z,z:S,nx:v,nz:k,w:C,h:j}=b,U=w%r*i+3,A=Math.floor(w/r)*f+3;mf(c,b,U,A,i-6,f-6);for(const[B,N]of[[0,0],[1,0],[1,1],[0,1]]){const W=(B-.5)*C;o.push(M+k*W,z+(N-.5)*j,S-v*W),l.push((U+(e.scale.x<0?1-B:B)*(i-6))/n.width,1-(A+(1-N)*(f-6))/n.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const h=new kt;h.setAttribute("position",new Ye(o,3)),h.setAttribute("uv",new Ye(l,2)),h.setIndex(u);const d=new lo(n);d.colorSpace=co,d.anisotropy=4;const m=new na({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new pt(h,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function x(){if(g)return;let b=0;const w=h.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),b),b+=6);w.needsUpdate=!0,h.setDrawRange(0,b),p.visible=b>0}x();function y(){g||(g=!0,e.remove(p),h.dispose(),m.dispose(),d.dispose())}return y.sync=x,y}function vf(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const n=(c,o)=>Math.hypot(c[0]-o[0],c[1]-o[1]),r=e.map((c,o)=>n(c,e[(o+1)%4]));if(Math.min(...r)<3)return null;for(let c=0;c<4;c++){const[o,l]=e[c],u=e[(c+1)%4],h=e[(c+3)%4];if(Math.abs((u[0]-o)*(h[0]-o)+(u[1]-l)*(h[1]-l))>.08*r[c]*r[(c+3)%4])return null}const a=r[0]<r[1]?0:1,i=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(i,s*(t>=9?.3:.28),r[a]*f)}}function Za(e,t,s){let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const[i,f]=e[r],[c,o]=e[a];f>s!=o>s&&t<(c-i)*(s-f)/(o-f)+i&&(n=!n)}return n}function xf({points:e,holes:t=[]},s){let n=1/0,r=-1/0,a=1/0,i=-1/0;for(const[w,M]of e)n=Math.min(n,w),r=Math.max(r,w),a=Math.min(a,M),i=Math.max(i,M);let f=0,c=0,o=0,l=0,u=0,h=0,d=0,m=0,p=0,g=0,x=0,y=0,b;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=n+(r-n)*w/8,S=a+(i-a)*M/8;if(!Za(e,z,S)||t.some(A=>Za(A,z,S)))continue;u++;const v=w>=3&&w<=5&&M>=3&&M<=5;v&&h++;const k=s(z,S);if(!k)continue;const[C,j,U]=k;if(!(Math.max(C,j,U)<38)){if(j>C*1.2&&j>U*1.2){v&&d++,m++,p+=C,g+=j,x+=U,y+=C*C+j*j+U*U,ArrayBuffer.isView(k)&&(b??=new Map,b.has(k.buffer)||b.set(k.buffer,new Set),b.get(k.buffer).add(k.byteOffset));continue}c+=C,o+=j,l+=U,f++}}if(m>=16&&m>=.82*u&&h>=4&&d>=.75*h&&(!b||[...b.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=x/m;if(y/m-w*w-M*M-z*z<=432)return new _e().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new _e().setRGB(c/(255*f),o/(255*f),l/(255*f),"srgb")}function Ja(e){if(!e)return null;try{return bf(e)}catch{return null}}function bf({texture:e,west:t,east:s,north:n,south:r}){const a=document.createElement("canvas");a.width=a.height=512;const i=a.getContext("2d",{willReadFrequently:!0});i.drawImage(e.image,0,0,512,512);const f=i.getImageData(0,0,512,512).data;return a.width=a.height=0,(c,o)=>{const l=Math.floor((c-t)*512/(s-t)),u=Math.floor((n-o)*512/(n-r)),h=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function yf(e,t){let s;if(t){const n=Ja(t.near),r=Ja(t.far);(n||r)&&(s=(a,i)=>n?.(a,i)??r?.(a,i))}for(const n of e){if(n.far)continue;const r=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:i,end:f,original:c}=a.roof,o=s&&xf(i,s),l=o?c.clone().lerp(o,.87):c;for(let u=a.start;u<f;u++)r.setXYZ(u,l.r,l.g,l.b)}r.needsUpdate=!0}}function wf(e,t,s,n,r,a,i){const f=r-s,c=i-n;let[o,l]=e.at(-1);for(const[u,h]of e){const d=u-o,m=h-l,p=f*m-c*d;if(Math.abs(p)>1e-8){const g=((o-s)*m-(l-n)*d)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const x=((o-s)*c-(l-n)*f)/p;if(x>=0&&x<=1)return!0}}o=u,l=h}return!1}function Qa({mesh:e,parts:t},s,n,r,a,i){let f=!1,c=0;for(const h of t){const d=i||!s.some(([m,p])=>h.rings.some(g=>wf(g,h.H,m,p,n,r,a)));d&&c++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=c>0,!c)return!0;const o=e.geometry;if(c===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new bn(d,1).setUsage(pi))}const l=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)l.array[u++]=d;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const es=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Mf(e){const t=new Map,s=[];function n(r,a,i){const f=r,c=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),l=a==="raemian2021"?384:128;o.width=c?l:512,o.height=c?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),c&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(r).width));u.font="bold "+h+"px sans-serif",u.fillText(r,0,0);const d=new lo(o);d.colorSpace=co,d.anisotropy=4;const m=new na({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),es.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*g,y=p.naturalHeight*g;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-x/2,-y/2,x,y),c){const b=i?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=a,d.needsUpdate=!0,e?.()},p.src=es.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(r,a,i,f,c,o,l,u,h){if(!globalThis.document||!i)return;const d=Math.hypot(o,l);if(so(d)<6)return;const m=h?.mark,p=n(i,m,h?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,y=u*(h?.signHeight??.78),b=Math.min(d*(2-2*x-.09),g===4?2.3:m?7.6:9.6,(u-y-.55)*2/g);if(b<=0)return;const w=new pt(new gn(b,b*g),p);w.name="단지 외벽 · "+i,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+o*x-l*.07/d,y+(a.base||0),c+l*x+o*.07/d),w.rotation.y=-Math.atan2(l,o),w.scale.x=-1,s.push({owner:a,mesh:w}),r.add(w)},show(r){for(const{mesh:a,owner:i}of s)a.visible=i.mesh.visible;for(const a of t.values())a.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const kf=900,Hn=.72,ts=12;function Sf(e){const t=e.length,s=e.map(([f,c],o)=>{const[l,u]=e[(o+1)%t],h=Math.hypot(l-f,u-c);return{x:f,z:c,l:h,dx:(l-f)/h,dz:(u-c)/h}});let n=1/0,r=1;const a=[];for(let f=0;f<t;f++){const c=s.at(f-1),o=s[f],l=1+c.dx*o.dx+c.dz*o.dz;if(l<.22)return null;const u=(c.dz+o.dz)/l,h=-(c.dx+o.dx)/l;r=Math.max(r,Math.hypot(u,h)),a.push([u,h]);for(const d of s){if(d===c||d===o)continue;const m=o.x-d.x,p=o.z-d.z,g=Math.max(0,Math.min(d.l,m*d.dx+p*d.dz));n=Math.min(n,Math.hypot(m-g*d.dx,p-g*d.dz))}}const i=Math.min(.26,.41*n/r);return i>=.075?{edges:s,inner:a.map(([f,c],o)=>[s[o].x+i*f,s[o].z+i*c])}:null}function zf(e){const t=e.reduce((i,f)=>i+f.x,0)/e.length,s=e.reduce((i,f)=>i+f.z,0)/e.length;let n=null,r=-1/0;function a(i,f){let c=!1,o=1/0;for(const u of e){const h=i-u.x,d=f-u.z,m=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-m*u.dx,d-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(c=!c)}const l=Math.min(o,6)-.06*Math.hypot(i-t,f-s);c&&o>4.16&&l>r+1e-6&&(r=l,n=[i,f])}a(t,s);for(const i of e)i.l>7&&a(i.x+i.dx*i.l/2+i.dz*4.6,i.z+i.dz*i.l/2-i.dx*4.6);return n}function Cf({ring:e,H:t,U:s,V:n,shell:r,roof:a,quad:i,budget:f}){const c=e.length,o=2*c;if(c>36||o>f)return null;const l=Sf(e);if(!l)return null;const{inner:u,edges:h}=l,d=a.clone().multiplyScalar(.52),m=r.clone().multiplyScalar(1.09),p=([v,k])=>{const C=v-e[0][0],j=k-e[0][1];return[v,t+Hn,k,(C*s+j*n)/4,(-C*n+j*s)/4,-1]},g=([v,k],C)=>[v,t+C,k];for(let v=0,k=c-1;v<c;k=v++)i(p(e[k]),p(e[v]),p(u[v]),p(u[k]),m),i(g(u[v],0),g(u[k],0),g(u[k],Hn),g(u[v],Hn),d);const x={rise:Hn,quads:o};if(t<24||f-o<ts)return x;const y=zf(h);if(!y)return x;const b=(v,k,C,j=!1)=>[y[0]+v*s-k*n,t+C,y[1]+v*n+k*s,v/3,k/3,j?-1:0],w=(v,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,U])=>b(j*(2.45+k),U*(1.65+k),v,C)),M=w(.035,0),z=w(1.93,0),S=w(2.12,.09);i(...w(.035,.29),d);for(let v=0,k=3;v<4;k=v++)i(M[k],M[v],z[v],z[k],r),i(z[k],z[v],S[v],S[k],d);i(...w(2.12,.09,!0),m);for(const v of[-1.68,1.68])i(b(-1.5,v,.93),b(-.1,v,.93),b(-.1,v,1.52),b(-1.5,v,1.52),d);return x.quads+=ts,x}const Xs=new Set(["trunk","primary","secondary","tertiary"]),Af=new Set(["minor","residential","unclassified","service"]),jf=new Set(["minor","residential","unclassified"]),Uf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),Pf=new Set(["school","university","college","kindergarten","civic","government","public"]),Bf=new Set(["school","kindergarten","hospital","civic"]),Df=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,mo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Lt=e=>!!e&&e!=="no"&&e!=="0",go=e=>Lt(e.bridge)||Lt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Rf(e){const t=Xs.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Lt(e.motorroad);return(t||Af.has(e.roadClass))&&!Lt(e.ramp)&&!Lt(e.motorroad)&&!go(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ns(e){return!e?.roadClass||Lt(e.ramp)||Lt(e.motorroad)||go(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Xs.has(e.roadClass)&&!jf.has(e.roadClass)?!1:_s(e).centerline}function If(e){return Uf.has(e?.roadClass)&&!Lt(e.ramp)&&!Lt(e.motorroad)&&!go(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Ff(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||go(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(mo))return;const n=s.map(t),[r,a]=n[0],[i,f]=n.at(-1),c=Math.hypot(i-r,f-a);if(!Number.isFinite(c)||c<2||c>74)return;const o=(i-r)/c,l=(f-a)/c;let u=0;for(const[h,d]of n){const m=(h-r)*o+(d-a)*l;if(m<u-.06||Math.abs((h-r)*l-(d-a)*o)>.62)return;u=m}return{x:r,z:a,dx:o,dz:l,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function ea(e,t,s=Rf){const n=[];for(const r of e.roads){if(!r||!s(r)||!Array.isArray(r.points)||r.points.length<2)continue;if(n.length+r.points.length>6144)return[];if(!r.points.every(mo))continue;const a=r.points.map(t),i=r.width/2,f=Rs(a,i+.45),c=[];let o=0;for(let l=1;l<a.length;l++){const[u,h]=a[l-1],[d,m]=a[l],p=Math.hypot(d-u,m-h);if(!Number.isFinite(p)||p<.01)continue;const g=(d-u)/p,x=(m-h)/p,y={x:u,z:h,dx:g,dz:x,len:p,start:o,r:i,line:r,edges:c,p:f[l-1],q:f[l]};c.push(y),n.push(y),o+=p}}return n}function _f(e,t){const s=[];for(const n of t){const r=n.dz*e.dx-n.dx*e.dz;if(Math.abs(r)<.86)continue;const a=e.x-n.x,i=e.z-n.z,f=(i*e.dx-a*e.dz)/r;if(f<-.001||f>n.len+.001)continue;const c=(i*n.dx-a*n.dz)/r,o=c*Math.abs(r),l=(e.length-c)*Math.abs(r);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(s.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(r>0?o:l)-.12),m=Math.min(h,(r>0?l:o)-.12);m-d<2||s.push({e:n,at:u,s:c,lo:d,hi:m,skew:(n.dx*e.dx+n.dz*e.dz)/r})}return s.sort((n,r)=>n.s-r.s),s.some((n,r)=>r&&n.s-s[r-1].s<n.e.r+s[r-1].e.r-.1)?[]:s}function Ys(e,{e:t,at:s,lo:n,hi:r,skew:a},i,f,c){const o=Math.min(e.half,t.r*.88),l=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((r-n)/.92)),h=(r-n)/u,d=e.kind===1?0:.245*h,m=[];let p=1/0,g=-1/0;for(let x=0;x<u;x++){const y=n+x*h+d,b=n+(x+1)*h-d,w=s+(y+b)*a*.5,M=e.kind===1?(b-y)*a*.5:0;for(const[z,S]of l){const v=w+z,k=w+S,C=v-Math.abs(M),j=k+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=j)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=c)return;const A=(B,N)=>{const W=Math.min(1,Math.max(0,(B-U.start)/U.len)),V=(U.p?.[0]??U.dz)*(1-W)+(U.q?.[0]??U.dz)*W,L=(U.p?.[1]??-U.dx)*(1-W)+(U.q?.[1]??-U.dx)*W;return[U.x+U.dx*U.len*W+N*V,.132,U.z+U.dz*U.len*W+N*L]},D=[A(v+M,b),A(v-M,y),A(k-M,y),A(k+M,b)];if(![0,2].some(B=>D.every(N=>N[B]>(B===0?i:f)/2+.35)||D.every(N=>N[B]<-(B===0?i:f)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:p,end:g}:null}function Ro(e,t,s){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-s)**2}function os(e,t){if(!Array.isArray(e)||e.length<3||!e.every(mo))return null;let s=0,n=0;for(const r of e){const[a,i]=t(r);s+=a,n+=i}return[s/e.length,n/e.length]}function Ef(e,t,s,n,r,a,i,f,c){const o=ea(e,t,ns);if(!o.length||i.length>=f)return;const l=ea(e,t,If),u=new Map;for(const y of o)u.has(y.line)||u.set(y.line,{line:y.line,edges:y.edges,total:y.edges.at(-1).start+y.edges.at(-1).len});const h=[...u.values()];function d(y,b,w){if(i.length>=f||b<2.4||b>y.total-2.4)return!1;const M=r.get(y.line)||[];if(M.some(([X,K])=>b>X-w&&b<K+w))return!1;const z=y.edges.find(X=>b>=X.start&&b<=X.start+X.len);if(!z||z.r<2.75)return!1;const S=b-z.start,v=z.x+z.dx*S,k=z.z+z.dz*S;if(c.some(X=>{const K=Math.hypot(X[0]-v,X[1]-k),he=X.length>=4?Math.abs(X[2]*z.dx+X[3]*z.dz)>.7:!0;return K<(he?10.5:4.8)}))return!1;const C=-z.dz,j=z.dx,U=z.r+1.2,A=v-C*U,D=k-j*U,B=v+C*U,N=k+j*U;if(ia([A,D],[B,N],s/2+.45,n/2+.45))return!1;for(const X of l){if(X.line===y.line)continue;const K=(X.r+1.05)**2;if(Ro(X,v,k)<K||Ro(X,v-C*(z.r*.7),k-j*(z.r*.7))<K||Ro(X,v+C*(z.r*.7),k+j*(z.r*.7))<K)return!1}const W={x:A,z:D,dx:C,dz:j,length:U*2,kind:2,half:1.65},V=z.r-.42;if(V*2<2)return!1;const L={e:z,at:b,s:U,lo:-V,hi:V,skew:0},E=Ys(W,L,s,n,f-i.length);return!E||M.some(([X,K])=>X<E.end+.1&&K>E.start-.1)?!1:(M.push([E.start-.1,E.end+.1]),r.set(y.line,M),c.push([v,k,z.dx,z.dz]),a&&Ms(a,W,L),i.push(...E.pieces),!0)}function m(y,b,w){let M=1/0,z=0;for(const S of y.edges){const v=Math.max(0,Math.min(S.len,(b-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*v-b)**2+(S.z+S.dz*v-w)**2;k<M&&(M=k,z=S.start+v)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const y of[...e.buildings||[],...e.extra||[]]){if(!Pf.has(y?.building))continue;const b=os(y.points,t);b&&p.push(b)}for(const y of e.places||[])mo(y?.point)&&(y.category?Bf.has(y.category):Df.test(String(y.name||"").trim()))&&p.push(t(y.point));p.sort((y,b)=>y[0]*y[0]+y[1]*y[1]-b[0]*b[0]-b[1]*b[1]);for(const[y,b]of p){if(i.length>=f)break;let w=null,M=null;for(const z of h){const S=m(z,y,b);S.dist<=48&&(!M||S.dist<M.dist)&&(w=z,M=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(d(w,M.station+z,26))break}}const g=[];for(const y of h)for(const b of y.edges)for(const w of l){if(w.line===y.line||!ns(w.line))continue;const M=b.dx*w.dz-b.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const S=w.x-b.x,v=w.z-b.z,k=(S*w.dz-v*w.dx)/M,C=(S*b.dz-v*b.dx)/M;if(k<-w.r*.85||k>b.len+w.r*.85||C<-b.r*.85||C>w.len+b.r*.85)continue;const j=b.start+Math.max(0,Math.min(b.len,k)),U=b.x+b.dx*Math.max(0,Math.min(b.len,k)),A=b.z+b.dz*Math.max(0,Math.min(b.len,k));if(g.some(E=>E.chain===y&&Math.abs(E.at-j)<22))continue;const D=Math.abs(b.dx*w.dx+b.dz*w.dz),B=(w.r+b.r*D)/z+3.4,N=w.start+C,W=w.edges.at(-1).start+w.edges.at(-1).len-N,V=N>b.r+8&&W>b.r+8&&w.edges.every(E=>E.start+E.len<=N-b.r-8||E.start>=N+b.r+8||w.dx*E.dx+w.dz*E.dz>.995),L=b.r>=4.25&&w.r>=3.75&&j>B+8&&y.total-j>B+8&&V;g.push({chain:y,at:j,ix:U,iz:A,setback:B,fourWay:L,d2:U*U+A*A})}g.sort((y,b)=>y.d2-b.d2);for(const y of g){if(i.length>=f)break;const b=[y.at-y.setback,y.at+y.setback].map(M=>{const z=y.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):y.ix,v=z?z.z+z.dz*(M-z.start):y.iz;return{st:M,d2:S*S+v*v}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of b)if(d(y.chain,M,24)&&(w++,!y.fourWay||w>=2))break}const x=[];for(const y of e.buildings||[]){if(!y||y.industrial)continue;const b=os(y.points,t);b&&h.some(w=>m(w,b[0],b[1]).dist<=45)&&x.push(b)}if(x.length>=5){const y=new Uint8Array(x.length),b=[];for(let w=0;w<x.length;w++){if(y[w])continue;const M=[x[w]];y[w]=1;for(let z=w+1;z<x.length;z++)!y[z]&&Math.hypot(x[z][0]-x[w][0],x[z][1]-x[w][1])<=38&&(y[z]=1,M.push(x[z]));if(M.length>=5){const z=M.reduce((v,k)=>v+k[0],0)/M.length,S=M.reduce((v,k)=>v+k[1],0)/M.length;b.push([z,S])}}b.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of b){if(i.length>=f)break;let z=null,S=null;for(const v of h){const k=m(v,w,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=v,S=k)}if(z){for(const v of[0,-6,6,-12,12])if(d(z,S.station+v,38))break}}}}function Lf(e,t,s,n,r=new Map,a){if(!e?.roads?.length)return[];const i=globalThis.window?.__neoMemTier?176:416,f=[],c=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=ea(e,t);if(l.length){let u=18e4;const h=new Map;for(const m of e.crossings){const p=Ff(m,t);if(!p)continue;const g=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(ia([p.x,p.z],[g,x],s/2+.35,n/2+.35))continue;const y=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(y)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+x)/2,h.set(y,p))}const d=[...h.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of d.slice(0,192)){if((u-=l.length)<0||f.length>=i)break;for(const p of _f(m,l)){const g=p.e.line,x=c.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const y=Ys(m,p,s,n,i-f.length);if(!y||x.some(([w,M])=>w<y.end+.1&&M>y.start-.1))continue;x.push([y.start-.1,y.end+.1]),c.set(g,x);const b=p.at-p.e.start;o.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),a&&Ms(a,m,p),f.push(...y.pieces)}}}}Ef(e,t,s,n,c,a,f,i,o);for(const[l,u]of c)r.set(l,[...r.get(l)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const Vf=new _e(5398890),Nf=new _e(12502728),Io=new _e(3752776),qn=.12,un=.24,Xn=.31;function Tf(e,t,s,n,r,a=Vf){const i=[];for(const[h,d]of e){const m=i.at(-1);if(!m){i.push({x:h,z:d,along:0});continue}const p=h-m.x,g=d-m.z,x=Math.hypot(p,g);x<.01||(m.n=[g/x,-p/x],i.push({x:h,z:d,along:m.along+x}))}if(i.length<2)return;const f=i.at(-1).along,c=Math.min(1.5,f/3),o=[],l=[],u=t+.45;for(let h=0;h<i.length;h++){const d=i[h],m=i[h-1]?.n||d.n,p=d.n||m,g=m[0]*p[0]+m[1]*p[1];d.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),d.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),o.push([d.x-d.nx*t,d.z-d.nz*t]),l.push([d.x+d.nx*t,d.z+d.nz*t])}r.push({pts:o.concat(l.reverse()),H:un});for(let h=1;h<i.length;h++){const d=i[h-1],m=i[h],p=m.along-d.along,g=(y,b,w,M=0,z=0)=>{const S=(y-d.along)/p,v=Math.max(0,Math.min(1,y/c,(f-y)/c));return[d.x+(m.x-d.x)*S+b*(d.nx+(m.nx-d.nx)*S),w===0?0:qn+(w-qn)*v,d.z+(m.z-d.z)*S+b*(d.nz+(m.nz-d.nz)*S),b,y,M,z]},x=y=>n(g(y,-u,qn),g(y,u,qn),g(y,u,0),g(y,-u,0),Io);h===1&&x(0),h===i.length-1&&x(f);for(const[y,b,w]of Ds(s,d.along,p)){let M=d.along+y*p;const z=d.along+b*p;for(const S of[c,f-c,z])if(!(S<=M||S>z)){n(g(M,t,un,t,w),g(M,-t,un,t,w),g(S,-t,un,t,w),g(S,t,un,t,w),a);for(const v of[-1,1]){const k=(C,j,U,A,D)=>n(g(M,C*v,j),g(S,C*v,j),g(S,U*v,A),g(M,U*v,A),D);k(t,un,t+.12,Xn,Io),k(t+.12,Xn,u,Xn,Nf),k(u,Xn,u,0,Io)}M=S}}}}const Wf=`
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
`+Wf)},e}function Gf(e,t,s){if(!e.length)return null;const n=[],r=[];let a=0,i=0;function f(h,d,m){for(const p of[h,d,m])n.push(p[0],p[1],p[2]),r.push(p[3],p[4],p[5],p[6])}function c(h,d,m,p){f(h,d,m),f(m,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:m,kind:p,height:g,agri:x,stone:y,residential:b,dropA:w,dropB:M,side:z,normalA:S,normalB:v,bands:k,backLimit:C}of e){let ue=function(O,se,_,re,G,ye){const Be=q=>[[-_,re],[-_,G],[_,G],[_,re]].map(([J,H])=>{const ve=fe(q,J,H);return ve[6]=ye,ve}),Se=Be(O),Ue=Be(se);for(let q=0;q<4;q++){const J=(q+1)%4;c(Se[q],Se[J],Ue[J],Ue[q])}c(...Se),c(...Ue.reverse())},ae=function(O){L?L!==2&&c(...O):(c(O[0],O[1],O[3],O[6]),f(O[1],O[2],O[3]),c(O[3],O[4],O[5],O[6]))};const[j,U]=t(h),[A,D]=t(d),B=Math.hypot(A-j,D-U),N=(A-j)/B,W=(D-U)/B,V=m*.5,L=p==="retaining"&&y?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],E=L===2?x?-(g??1.5):g??1.31:V,X=O=>{if(!O)return[-W,N];const se=t(O);return[se[0]-o[0],se[1]-o[1]]},K=X(S),he=X(v),fe=(O,se,_)=>{const re=O/B,G=K[0]*(1-re)+he[0]*re,ye=K[1]*(1-re)+he[1]*re;return[j+N*O+G*se,_,U+W*O+ye*se,O,L?_:se*z,E,L]};if(L?i+=B:a+=B,p==="guardrail"){const O=Math.max(1,Math.ceil(B/5));for(let se=0;se<O;se++)ue(B*se/O,B*(se+1)/O,.065,.45,.77,7);for(let se=.2;se<B;se+=2.5)ue(Math.max(0,se-.065),Math.min(B,se+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const O=g??2,se=s?Math.min(1.65,Math.max(1.05,O*.45)):O,_=s?-1.25:-.45,re=Math.max(1,Math.ceil(B/4));for(let G=0;G<re;G++){const ye=B*G/re,Be=B*(G+1)/re;if(y){ue(ye,Be,.24,_,se,10);continue}ue(ye,Be,.15,_,se,8),ue(ye,Be,.175,se,se+.08,9)}continue}if(p==="block"){const O=g??1.18;if(ue(0,B,.105,0,O,4),ue(0,B,.125,O,O+.06,6),O>=1.3&&B>=2.4){const se=Math.max(1,Math.round(B/3.2));for(let _=0;_<=se;_++){const re=.18+(B-.36)*_/se;ue(re-.16,re+.16,.16,0,O+.12,5),ue(re-.19,re+.19,.19,O+.12,O+.18,6)}}continue}if(b){const O=p==="hedge",se=g!=null?g-.085:O?1.1:p==="wall"?1.44:1.03;if(ue(0,B,O?.23:.135,0,se,4),ue(0,B,O?.27:.175,se,se+.085,6),g==null&&B>=.5){const _=Math.max(1,Math.round((B-.5)/4.2));for(let re=0;re<=_;re++){const G=.25+(B-.5)*re/_;if(re&&B<1.05)break;ue(G-.206,G+.206,.206,0,se+.24,5),ue(G-.245,G+.245,.245,se+.24,se+.34,6)}}if(!O)continue}const we=k?.length?Pr(k,B):null,ke=O=>{const se=p==="hedge",_=p==="fence",re=Math.min(1,w?O:1,M?B-O:1);if(!L){const Ue=we?.depth(O)??0,q=C??V,J=Math.min(re,1-Ue),H=.126+.144*J,ve=[fe(O,(-V-.15)*z,.06),fe(O,(-V-.15)*z,H-.022),fe(O,(-V-.127)*z,H),fe(O,(-V-.025)*z,H),fe(O,-V*z,.126+.124*J),fe(O,q*z,.126+.124*re),fe(O,q*z,.06)];if(Ue)for(const ce of ve)ce[6]=-Ue;return ve}const G=se?(b?1.49:.94)+.055*Math.sin((j+U+O)*1.7):g??1.31,ye=se?(b?.22:V)*(.81+.07*Math.sin(j+3*O+U)):V;if(_)return[fe(O,0,0),fe(O,0,G)];const Be=b?1.185:0,Se=b?.2:V;return[fe(O,-Se,Be),fe(O,-ye,G),fe(O,ye,G),fe(O,Se,Be)]},le=[0];if(p==="hedge")for(let O=1.6;O<B-.25;O+=1.6)le.push(O);if(!L){const O=Math.min(1,B/2);w&&le.push(O),M&&B-O>le.at(-1)&&le.push(B-O)}if(we){le.push(...we.rows),le.sort((O,se)=>O-se);for(let O=le.length-1;O>0;O--)le[O]-le[O-1]<.001&&le.splice(O,1)}le.push(B);let De=ke(0);S||ae(De);for(const O of le.slice(1)){const se=ke(O);for(let _=1;_<se.length;_++)c(De[_-1],De[_],se[_],se[_-1]);De=se}v||ae(De)}const l=new kt;l.setAttribute("position",new Ye(n,3)),l.setAttribute("edge",new Ye(r,4)),s?io(l,s):l.computeVertexNormals();const u=new pt(l,Of());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:i}),u.receiveShadow=!0,u}function Hf(e,t,s,n,r,a){const i=e.flat(),f=new Map,c=u=>[...i[u],0];function o(u,h){const d=Math.min(u,h)*i.length+Math.max(u,h);if(f.has(d))return f.get(d);const m=i[u].map((x,y)=>(x+i[h][y])/2);let p=1/0;for(const x of e)p=Math.min(p,Lo(x,m,!0).min);const g=[...m,Math.sqrt(p)];return f.set(d,g),g}function l(u,h,d){for(const[m,p,g]of[u,h,d])n.push(m,s,p),r.push(.07,.117,.102),a.push(g)}for(const[u,h,d]of t){if(i.length>192){l([...i[u],.4],[...i[d],.4],[...i[h],.4]);continue}const m=o(u,d),p=o(d,h),g=o(h,u);l(c(u),m,g),l(m,c(d),p),l(g,p,c(h)),l(m,p,g)}}function qf(e,t){e.geometry.setAttribute("bankDistance",new Ye(t,1)),e.material.onBeforeCompile=s=>{s.vertexShader=`attribute float bankDistance; varying vec3 creek;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
creek=vec3(position.xz,bankDistance);`),s.fragmentShader=`varying vec3 creek;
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
      `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
roughnessFactor=mix(.56,.96,bank);`)}}const Ot=.06,as={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Xf={beach:Ot+.001,estate:Ot-.02,field:Ot-.002,grass:Ot,park:Ot+.002,wood:Ot+.004,water:Ot+.006};function ro([e,t],s){let n=!1;for(let r=0,a=s.length-1;r<s.length;a=r++){const[i,f]=s[a],[c,o]=s[r];f>t!=o>t&&e<i+(c-i)*(t-f)/(o-f)&&(n=!n)}return n}function pn([e,t],s,n,r=!0){for(let a=r?0:1,i=r?s.length-1:0;a<s.length;i=a++){const[f,c]=s[i],o=s[a][0]-f,l=s[a][1]-c,u=Math.max(0,Math.min(1,((e-f)*o+(t-c)*l)/(o*o+l*l||1)));if((e-f-o*u)**2+(t-c-l*u)**2<n*n)return!0}return!1}function Yn(e,{points:t,holes:s},n){return pn(e,t,n)||ro(e,t)&&!s?.some(r=>r?.length>=3&&ro(e,r)&&!pn(e,r,n))}function Kn(e,t,s,n,r,a){if(!s.length)return;const i=new kt;i.setAttribute("position",new Ye(s,3)),i.setAttribute("color",new Ye(n,3)),i.computeVertexNormals();const f=new oa({vertexColors:!0,roughness:r,side:on}),c=new pt(i,f);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function Yf(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(r=>At(r,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const n=r=>Math.round(r*1e6)/1e6;try{return uo.union(...s.map(r=>r.map(a=>a.map(([i,f])=>[n(i),n(f)])))).map(([r,...a])=>({kind:"park",points:r,holes:a}))}catch{return t}}function Ks([e]){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return[Math.min(...t),Math.min(...s),Math.max(...t),Math.max(...s)]}function Kf(e,t){const[s,n,r,a]=Ks(e.rings),i=t.filter(({box:[f,c,o,l]})=>f<r&&c<a&&o>s&&l>n);if(!i.length)return[e];try{return uo.difference(e.rings,...i.map(f=>f.rings)).map(([f,...c])=>At({points:f,holes:c},o=>o,8192)).filter(Boolean)}catch{return[e]}}function $f(e,t,s,n){const{rings:r}=e;if(!ho(r[0],s,n,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,i=n/2+.4;try{return uo.difference(r,[[[-a,-i],[a,-i],[a,i],[-a,i]]]).map(([c,...o])=>At({points:c,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Ht=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Zf(e,t,s=!1){const n=e.points.map(l=>l[0]),r=e.points.map(l=>l[1]),a=s&&e.kind==="wood"?6.5:9,i=a*.22,f=Math.max(...n),c=Math.max(...r),o=[];for(let l=Math.floor(Math.min(...n)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...r)/a)*a;u<=c;u+=a){const h=Math.round(l*487+u),d=[l+Ht(h)*2*i-i,u+Ht(h+1)*2*i-i];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((l,u)=>Ht(l.seed+31)-Ht(u.seed+31));else if(e.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Ht(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function Jf({data:e,edges:t=[],bearing:s=0,offset:n=[0,0],w:r,d:a,shore:i,level:f,continuous:c=!1}){const o=new yn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(_=>_?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return o;const u=_=>tn(_,s,n),h=[],d=[],m=[],p=[],g=[],x=[],y=[],b=[],w=[],M=[],z=[],S=[],v=[],k=[],C=s*Math.PI/180,j=Math.cos(C),U=Math.sin(C),A=[],D=(e.full?.land||e.land||[]).filter(_=>_.kind==="water"&&_.points?.length),B=Yf(e.land||[]).sort((_,re)=>He(_,n,!0)-He(re,n,!0)),N=(e.estates||[]).filter(_=>_.points.length<=512).sort((_,re)=>He(_,n,!0)-He(re,n,!0)).slice(0,20).map(_=>({..._,kind:"estate"})),W=(e.land||[]).filter(_=>_.kind==="field"&&_.points?.length).map(_=>At(_,u,2048)).filter(Boolean).map(({rings:_})=>({rings:_,box:Ks(_)}));for(const _ of[...B,...(e.land||[]).filter(re=>re.kind!=="park"),...N]){if(i&&_.kind==="beach"||!Object.hasOwn(as,_.kind)||!_.points?.length)continue;const re=At(_,u,2048);if(!re)continue;const G=_.kind==="water"&&_.ocean===!0;let ye=$f(re,G?"ocean":_.kind,r,a);if(G&&y.push(_),c&&_.kind==="wood"&&e.coverGrid?.some(J=>_.points.every(([H,ve])=>H>=J.west-.01&&H<=J.east+.01&&ve>=J.south-.01&&ve<=J.north+.01))){ye.length&&A.push(_);continue}if(_.kind==="wood"&&W.length&&(ye=ye.flatMap(J=>Kf(J,W))),!ye.length)continue;const Be=_.kind==="water",Se=new _e(_.jimok==="답"?9672540:_.jimok==="과"?9279574:as[_.kind]),Ue=Xf[_.kind]+(_.kind==="field"&&_.jimok?.003:0),q=_.kind==="field"?_.rowNormal??hs(_.points):null;for(const{rings:J,faces:H}of ye){if(Be&&_.channel){Hf(J,H,Ue,S,v,k);continue}const ve=J.flat();for(const[ce,R,Y]of H)for(const oe of[ce,Y,R]){const[ne,Q]=ve[oe];if(G){g.push(ne,Ue,Q),x.push(n[0]-j*ne-U*Q,n[1]+U*ne-j*Q);continue}if(_.kind==="beach"){m.push(ne,Ue,Q),p.push(Se.r,Se.g,Se.b);continue}if(!Be){const ie=n[0]-j*ne-U*Q,de=n[1]+U*ne-j*Q;d.push(ie,de,_.kind==="estate"?-1:q?_.jimok==="답"?3:_.jimok==="과"?4:2:_.kind==="wood"?1:0),h.push(q?ie*q[0]+de*q[1]:0)}(Be?M:b).push(ne,Ue,Q),(Be?z:w).push(Se.r,Se.g,Se.b)}}(_.kind==="wood"||_.kind==="park"||_.kind==="estate")&&A.push(_)}for(const _ of l)A.push(_);const V=()=>{Kn(o,"지도 녹지",b,w,.96);const _=o.getObjectByName("지도 녹지");return _&&_.geometry.setAttribute("cover",new Ye(d,3)),_&&_.geometry.setAttribute("rowPhase",new Ye(h,1)),Ns(o,_)};if(Kn(o,"지도 수면",M,z,.34),Kn(o,"지도 수로",S,v,.56),S.length&&qf(o.children.at(-1),k),m.length){Kn(o,"지도 해변",m,p,1);const _=o.children.at(-1).material;_.onBeforeCompile=re=>{re.vertexShader=`varying vec2 sandPoint;
`+re.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),re.fragmentShader=`varying vec2 sandPoint;
`+re.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const _=new kt;_.setAttribute("position",new Ye(g,3)),_.setAttribute("uv",new Ye(x,2));const re=new pt(_,Vi(o,y,i));re.name="지도 바다 · 해안선",re.userData.siteBackdrop=re.userData.__noGtao=!0,o.add(re)}if(!A.length)return V(),o;const L=new Set,E=Yo(),X=Yo(),K=e.full||e,he=t.map(_=>({points:[_.a,_.b],radius:_.width/2})),fe=(e.buildings||[]).filter(_=>_.residential&&_.sign&&_.height>=18),ue=[...K.buildings||[],...e.extra||[]],we=(K.land||[]).filter(_=>_.points?.length),ke=[...new Set([...we,...e.land||[]])].filter(_=>_.kind==="field"&&_.points?.length);let le=0;const De=!!(c||l.length),ae=De?220:96;let O=A.filter(_=>_.kind==="wood").length;for(const _ of A){const re=_.kind==="estate",G=_.kind==="park",ye=G?48:re?96:ae;let Be=ye;if(_.kind==="wood"&&(Be=L.size+Math.ceil((ye-L.size)/Math.max(1,O)),O--),!(L.size>=Be))for(const{p:Se,seed:Ue}of Zf(_,n,De)){if(L.size>=Be)break;const q=G?1.68+Ht(Ue+2)*1.2:re?1.72+Ht(Ue+2)*1.28:1.8+Ht(Ue+2)*1.55;if(re){if(le>=48)break;if(!fe.some(ve=>{const ce=He(ve,Se,!0);return ce>16&&ce<361})||we.some(ve=>Yn(Se,ve,q)))continue}if(L.has(Ue)||!ro(Se,_.points)||pn(Se,_.points,q)||_.holes?.some(ve=>ro(Se,ve)||pn(Se,ve,q))||ke.some(ve=>Yn(Se,ve,q))||D.some(ve=>Yn(Se,ve,q))||ue.some(ve=>Yn(Se,ve,q))||he.some(ve=>pn(Se,ve.points,ve.radius+(re?q:.4),!1))||K.roads?.some(ve=>pn(Se,ve.points,q+(ve.width||5)/2+.5,!1)))continue;const[J,H]=u(Se);if(!(Math.abs(J)<r/2+q+1&&Math.abs(H)<a/2+q+1)){if(L.add(Ue),re){le++;const[ve,ce]=Se,R=(Y,oe)=>{const ne=ve+oe*q*Math.cos(Y),Q=ce+oe*q*Math.sin(Y),[ie,de]=u([ne,Q]);b.push(ie,Ot-.008,de),w.push(.14,.21,.075),d.push(ne,Q,-2-oe),h.push(0)};for(let Y=0;Y<10;Y++)R(0,0),R((Y+1)*Math.PI/5,1),R(Y*Math.PI/5,1)}ul(G||c&&!re?E:X,J,H,q,Ue,s*Math.PI/180,_.kind==="wood",f?.(J,H)??0)}}}const se=V();return Ko(o,"공원 조경 · 위치 추정",E,se),Ko(o,"수림 표현 · 위치 추정",X,se),o}const Qf=.076;function eu(e){let t=0,s=1,n=0;for(let r=0,a=e.length-1;r<e.length;a=r++){const i=e[r][0]-e[a][0],f=e[r][1]-e[a][1],c=Math.hypot(i,f);if(c>t){t=c;const o=i<0||i===0&&f<0?-1:1;s=i*o/c,n=f*o/c}}return[s,n]}function ta(e){let t=1/0,s=1/0,n=-1/0,r=-1/0;for(const[a,i]of e)t=Math.min(t,a),n=Math.max(n,a),s=Math.min(s,i),r=Math.max(r,i);return[t,s,n,r]}function tu(e,t,s,n,r){const{rings:a}=e,[i,f,c,o]=ta(a[0]),l=[];if(t>0&&s>0&&ho(a[0],t,s,a.slice(1))){const u=t/2+.4,h=s/2+.4;l.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=i||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);for(const u of r)u.r<=i||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);if(!l.length)return[e];try{return uo.difference(a,...l).map(([h,...d])=>At({points:h,holes:d},m=>m,2048)).filter(Boolean)}catch{return[e]}}const nu=`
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
`;function ou(){const e={value:0},t={value:0},s={value:0},n=new oa({color:4671820,roughness:.95,side:on});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=r=>{e.value=+!!r?.night,t.value=+(r?.weather==="rain"),s.value=+(r?.weather==="snow")},n.onBeforeCompile=r=>{Object.assign(r.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),r.vertexShader=`attribute vec4 parking;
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
      ${nu}
    `)},n}function au({data:e,project:t,w:s=0,d:n=0,level:r}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const i=[...e.buildings||[],...e.extra||[]],f=[];for(const x of i){if(!x?.points?.length||x.size)continue;const y=At(x,t,512);if(!y)continue;const[b,w,M,z]=ta(y.rings[0]);f.push({rings:y.rings,l:b-.2,b:w-.2,r:M+.2,t:z+.2})}const c=[],o=[],l=[];let u=0,h=0;const d=new Set;for(const x of a.slice(0,64)){const y=At(x,t,2048);if(!y)continue;const b=y.rings[0],w=Math.abs(Xt(b))/2;if(w<28)continue;const[M,z,S,v]=ta(b),k=[Math.round((M+S)*2),Math.round((z+v)*2),Math.round(w/4)].join(":");if(d.has(k))continue;d.add(k);let[C,j]=eu(b),U=-j,A=C,D=1/0,B=-1/0,N=1/0,W=-1/0;for(const[le,De]of b){const ae=le*C+De*j,O=le*U+De*A;D=Math.min(D,ae),B=Math.max(B,ae),N=Math.min(N,O),W=Math.max(W,O)}if(W-N>B-D){[C,j,U,A]=[U,A,-C,-j],D=1/0,B=-1/0,N=1/0,W=-1/0;for(const[le,De]of b){const ae=le*C+De*j,O=le*U+De*A;D=Math.min(D,ae),B=Math.max(B,ae),N=Math.min(N,O),W=Math.max(W,O)}}const V=B-D,L=W-N,E=(D+B)*.5,X=(N+W)*.5,K=Math.max(0,V*.5-1.05),he=Math.max(0,L*.5-1.05),fe=L>=13.5&&V>=5.5?2:L>=6.2&&V>=5?1:0,ue=fe===2?he:fe===1?-he:0,ke=tu(y,s,n,f,l).filter(le=>Math.abs(Xt(le.rings[0]))/2>=18);if(ke.length){l.push({rings:y.rings,l:M,b:z,r:S,t:v}),u++;for(const le of ke)h+=Math.abs(Xt(le.rings[0]))/2;for(const le of ke){const De=le.rings.flat();for(const[ae,O,se]of le.faces)for(const _ of[ae,se,O]){const[re,G]=De[_],ye=re*C+G*j-E,Be=re*U+G*A-X;c.push(re,Qf,G),o.push(ye,Be,K,ue)}}}}if(!c.length)return null;const m=new kt;m.setAttribute("position",new Ye(c,3)),m.setAttribute("parking",new Ye(o,4)),r?io(m,r):m.computeVertexNormals();const p=ou(),g=new pt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),g.receiveShadow=!0,g}function su({data:e,bearing:t=180,offset:s=[0,0],w:n,d:r,terrain:a,connected:i=!1,wake:f}){const c=sc({terrain:a,data:e,bearing:t,offset:s,w:n,d:r,connected:i}),o=new yn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,r/2),o.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=q=>tn(q,t,s),m=Hl(),p=[],g=Mf(f);let x=!1,y=!1;const b=[];function w(){if(g.show(x),y)for(const q of b)q.visible=!1}const M=c?.connected?Ni(e,a):null,{visual:z,junctions:S}=Xo(e),v=new Map,k=Lf(z,d,n,r,S,v),C=Bs(z,d,n,r,s,v,a),j=Jf({data:z,edges:C,bearing:t,offset:s,w:n,d:r,shore:M,level:c,continuous:!!c?.connected});if(o.add(j),c)for(const q of j.children)(q.name==="지도 녹지"||q.name==="지도 해변"||q.name==="지도 수로")&&io(q.geometry,c);const U=au({data:z,project:d,w:n,d:r,level:c});U&&o.add(U);const A=new Map,D=[],B=new Map;function N(q){return A.has(q)||A.set(q,{pos:[],rgb:[],attr:[]}),A.get(q)}function W(q,J,H,ve,ce){for(const R of[J,H,ve])q.pos.push(R[0],R[1],R[2]),q.attr.push(R[3]||0,R[4]||0,R[5]||0,R[6]||0);for(let R=0;R<3;R++)q.rgb.push(ce.r,ce.g,ce.b)}function V(q,J,H,ve,ce,R){W(q,J,H,ve,R),W(q,ve,ce,J,R)}let L=kf,E=0,X=0,K=0,he=0,fe=0;const ue=e.extra?[...e.buildings,...e.extra]:e.buildings,we=js(e),ke=(e.land||[]).filter(q=>q.kind==="field"&&q.points?.length&&["전","답","과"].includes(q.jimok)),le=gi(ue,e.shops),De=lf(e.roads||[],d),ae=[],O=c?.connected?e.distantBuildings:null;let se=0;for(let q=0;q<ue.length+(O?.length||0);q++){const J=q>=ue.length,H=J?O[q-ue.length]:ue[q],ve=At(H,d);if(!ve)continue;const{rings:ce,faces:R}=ve;if(ho(ce[0],n,r,ce.slice(1))&&(J||H.size||!Di(ce,n,r))){!J&&!H.size&&K++;continue}const Y=ce[0].reduce(([Ee,Le],[We,Ge])=>[Ee+We,Le+Ge],[0,0]),oe=le.get(H),ne=oe?.length&&!H.residential&&!H.industrial,Q=H.estimated&&!H.explicitHeight&&!H.registryHeight&&H.floors&&H.height===H.floors*3,ie=H.building==="house"?2.8:H.building==="greenhouse"?3.1:H.building==="barn"?3.8:H.building==="religious"?4.2:H.building==="school"?3.6:ne||H.building==="retail"?3.5:3,P=H.industrial&&H.floors===1&&H.estimated&&!H.registryHeight&&!H.explicitHeight?Math.max(6,H.height):Q?ie*H.floors:Math.min(J?650:400,Math.max(2,Number(H.height)||7)),I=N(J?"skyline":Math.round(Math.atan2(Y[0],Y[1])*12/Math.PI));let ee=c?c(Y[0]/ce[0].length,Y[1]/ce[0].length):0;const T={mesh:{visible:!0},start:I.pos.length/3,rings:ce,H:P+ee,base:ee};(I.parts??=[]).push(T),J||B.set(H,T);const Z=ce[0],te=Z.reduce((Ee,Le,We)=>{const Ge=Z[(We+1)%Z.length];return Math.max(Ee,Math.hypot(Le[0]-Ge[0],Le[1]-Ge[1]))},0),me=Math.abs(Xt(ce[0]))/2,xe=!!(e?.industrialZones?.length&&H.points?.length&&e.industrialZones.some(Ee=>He(Ee,H.points[0],!0)===0)),{kind:ge,seed:Me,pitch:je,levels:Ae,ux:Pe,uy:ze,shell:Ne,roof:Xe,accent:ot,design:Ze,hall:st}=Wl(H.points,P,H);T.use=ne?Ie.shop:Fr(H,P,{kind:ge,levels:Ae,hall:st,district:we,area:me,span:te,inIndustrialZone:xe,crops:J?null:ke});const jt=!!Ze||!!H.levels||!!H.sign&&H.residential===!0&&P>=18,{shell:lt,roof:Je}=Nl(T.use,Me,Ne,Xe,jt);T.use===Ie.other&&H.official&&H.useGroup==="office"&&!jt&&(T.wallPaint=12);const $=J?null:rf(ce[0],De);oe&&$&&!H.industrial&&!H.residential&&ae.push({...$,project:d,base:ee,height:P-.23,levels:Ae,shops:oe,owner:T});const pe=new _e(lt),be=new _e(Je),Te=pe.clone().multiplyScalar(.68),Re=ce.flat(),Oe=ge===4||T.use===Ie.factory||T.use===Ie.warehouse||T.use===Ie.barn,Fe=-Pe*u+ze*h,at=-Pe*h-ze*u,Ut=Ee=>{const[Le,We]=Re[Ee],Ge=Le-Re[0][0],rt=We-Re[0][1];return[Le,P,We,(Ge*Fe+rt*at)/(Oe?.72:3.6),(-Ge*at+rt*Fe)/5,Oe?-2:-1,Me]},wn=H.estimated!==!1,an=[Ie.house,Ie.factory,Ie.warehouse,Ie.religious,Ie.greenhouse,Ie.barn].includes(T.use),Nt=H.roof!=="flat"&&(H.industrial||H.building||c?.connected&&(st>0||an))&&!J&&!H.size&&!H.registryHeight&&!H.explicitHeight&&wn&&ce.length===1&&(Ae<=2||T.use===Ie.religious&&Ae<=3)&&vf(Re,T.use,P),ca=Nt&&T.use===Ie.greenhouse&&Ae===1&&!H.roof;if(ca){if(c){const Le=(We,Ge)=>-c(We,Ge);Le.connected=c.connected;for(let We=0;We<Re.length;We++)ee=Math.max(ee,-Ea(Le,...Re.at(We-1),...Re[We]));T.base=ee,T.H=ee+P}const Ee=[0,1,2,3].map(Le=>Ut((Le+Nt.i)%4));sf(Ee,Nt.rise,(...Le)=>V(I,...Le,be),Le=>{T.H+=Nt.rise,T.roof={block:H,end:I.pos.length/3,original:be};for(const We of Le)W(I,...We.map(Ge=>Ge.slice(0,3)),pe)})}else if(Nt){const[Ee,Le,We,Ge]=[0,1,2,3].map(Ke=>Ut((Ke+Nt.i)%4)),rt=(Ke,Tt)=>Ke.map((sn,mt)=>mt===1?P+Nt.rise:(sn+Tt[mt])/2),Qe=rt(Ee,Le),et=rt(We,Ge);V(I,Ee,Qe,et,Ge,be),V(I,Qe,Le,We,et,be),T.H+=Nt.rise,T.roof={block:H,end:I.pos.length/3,original:be};const Ve=Ke=>Ke.slice(0,3);W(I,Ve(Ee),Ve(Le),Ve(Qe),pe),W(I,Ve(We),Ve(Ge),Ve(et),pe)}else{for(const[Ee,Le,We]of R)W(I,Ut(Ee),Ut(We),Ut(Le),be);!J&&!H.size&&(T.roof={block:H,end:I.pos.length/3,original:be})}const Fn=!J&&H.residential&&P>=18&&ce.length===1&&L>0&&Cf({ring:ce[0],H:P,U:Fe,V:at,shell:pe,roof:be,quad:(...Ee)=>V(I,...Ee),budget:L});if(Fn&&(L-=Fn.quads),!J)for(const Ee of ce)p.push({pts:Ee,H:P,owner:T});const $s=!J&&H.sign?zl(ce[0],Fe,at):null;for(const Ee of ce)for(let Le=0,We=Ee.length-1;Le<Ee.length;We=Le++){const[Ge,rt]=Ee[We],[Qe,et]=[Ee[Le][0]-Ge,Ee[Le][1]-rt],Ve=Math.hypot(Qe,et);if(Ve<1e-6)continue;const Ke=Ee===ce[0]&&Le===$?.i,Tt=T.use===Ie.factory||T.use===Ie.warehouse||T.use===Ie.barn,sn=De.length||!st?Ke:Ee===ce[0]&&Qe*Fe+et*at<-.8*st,mt=(H.industrial===!0||["factory","warehouse","barn"].includes(H.building)||(xe||we==="industrial")&&!H.residential&&Ve>=9)&&!H.holes?.length,Pt=(P-.23)/Math.max(1,Ae),gt=Tt&&sn&&!J&&Ve>=6&&P>=3&&(Ae===1&&st>0||mt&&Ae<=2&&Pt>=2.7),St=Tt?4.6:T.use===Ie.greenhouse?3.2:T.use===Ie.shop?3.3:T.use===Ie.religious?3.8:3.55,Kt=J?Math.max(1,Math.round(Ve/je)):gt?Math.max(Ve>=6?3:1,2*Math.floor(Ve/St/2)+1):T.use===Ie.house?Ke?Math.min(4,Math.max(1,Math.round(Ve/4.2))):Math.max(1,Math.min(2,Math.floor(Ve/6.5))):Math.max(1,Math.round(Ve/(Ke?St:St*1.4))),$t=gt?6+Math.min(.86,4.2/Pt):ge+.1+.8*((Me+(Le+1)*.61803398875)%1),Zt=(ct,vt,rn)=>[Ge+ct*Qe,vt,rt+ct*et,ct*Kt-(gt||Ke&&T.use===Ie.shop?Math.floor(Kt/2):0),vt*Ae/(J?P:P-.23),rn,Me],Bt=(ct,vt,rn,Mn)=>V(I,Zt(0,ct,Mn),Zt(1,ct,Mn),Zt(1,vt,Mn),Zt(0,vt,Mn),rn);if(!J&&(H.levels||H.sign&&P>=18)&&Ee===ce[0]){const ct=new _e(ot??7049602),vt=new _e(10197902),rn=so(Ve);if(rn<16&&(!H.housingFloors||Math.abs(Qe*Fe+et*at)<Ve*.4)){if(Bt(0,3,vt,0),Bt(3,P-.23,pe,0),$s?.has(Le)){const nt=o.children.length;g.add(o,T,H.sign,Ge,rt,Qe,et,P,Ze),o.children.length>nt&&b.push(o.children[nt])}const zt=(nt,bt)=>[Ge+nt*Qe-et*.04/Ve,bt,rt+nt*et+Qe*.04/Ve],tt=Ze?.stripe??.24,xt=P*(Ze?.rise??1)-.23,Dt=(nt,bt,kn,Ct,ln)=>V(I,zt(nt,kn),zt(bt,kn),zt(bt,Ct),zt(nt,Ct),ln);Dt(.025,tt,3,xt,ct),Ze&&(Dt(tt+.01,tt+.027,3,P-.23,Te),Dt(.86,.98,3,Math.min(.39*P,15),ct),.13*P>3&&Dt(tt+.027,.86,3,Math.min(.13*P,5.5),vt))}else if(rn<6)Bt(0,P-.23,pe,Ve>=2.1?$t:0);else{const zt=Math.max(1,Math.round((Ve+1e-9)/12)),tt=(xt,Dt,nt,bt)=>[Ge+xt*Qe-nt*et/Ve,Dt,rt+xt*et+nt*Qe/Ve,xt*zt*3,Dt*Ae/(P-.23),bt,Me];for(let xt=0;xt<zt;xt++){const Dt=xt/zt,nt=(xt+1/3)/zt,bt=(xt+1)/zt,kn=(Ct,ln,fa,ua,Zs,_n)=>V(I,tt(Ct,fa,ln,_n),tt(ua,fa,ln,_n),tt(ua,P-.23,ln,_n),tt(Ct,P-.23,ln,_n),Zs);kn(Dt,0,0,nt,ct,$t),kn(nt,.57,0,bt,pe,$t);for(const Ct of[nt,bt])V(I,tt(Ct,0,0,0),tt(Ct,0,.57,0),tt(Ct,P-.23,.57,0),tt(Ct,P-.23,0,0),Te);V(I,tt(nt,P-.23,0,0),tt(bt,P-.23,0,0),tt(bt,P-.23,.57,0),tt(nt,P-.23,.57,0),be)}}}else{const ct=H.residential&&P>=18&&so(Ve)<=16&&Math.abs(Qe*Fe+et*at)<.2*Ve,vt=!J&&!ct&&Ve>2&&P>=2.6&&P<3.5&&T.use!==Ie.other&&(!st||T.use===Ie.house||T.use===Ie.shop||T.use===Ie.greenhouse||T.use===Ie.barn);vt&&(T.low??=[]).push(I.pos.length/3),(Ke||gt)&&(T.front??=[]).push(I.pos.length/3),Bt(0,J?P:P-.23,pe,!ct&&Ve>2&&(P>=3.5||(st>0||vt)&&!J)?$t:0)}J||(Fn?Bt(P-.23,P+Fn.rise,pe,0):Bt(P-.23,P,Te,0))}if(c){for(let Ee=T.start*3+1;Ee<I.pos.length;Ee+=3)I.pos[Ee]+=ee;for(const Ee of ce)for(let Le=0;Le<Ee.length;Le++){const[We,Ge]=Ee.at(Le-1),[rt,Qe]=Ee[Le],et=Math.ceil(Math.hypot(rt-We,Qe-Ge)/(J?16:6));let Ve=We,Ke=Ge;for(let Tt=1;Tt<=et;Tt++){const sn=Tt/et,mt=We+(rt-We)*sn,Pt=Ge+(Qe-Ge)*sn,gt=Ea(c,Ve,Ke,mt,Pt)-.2;if(gt<ee-.2){const St=ca?Math.max(gt,ee-.32):gt;if(V(I,[Ve,St,Ke],[mt,St,Pt],[mt,ee,Pt],[Ve,ee,Ke],Te),St>gt){const Kt=($t,Zt,Bt)=>[$t,Zt,Bt,Math.hypot($t-We,Bt-Ge),St-Zt,0,-1];V(I,Kt(Ve,gt,Ke),Kt(mt,gt,Pt),Kt(mt,St,Pt),Kt(Ve,St,Ke),Te)}}Ve=mt,Ke=Pt}}}T.end=I.pos.length/3,J?se++:H.size?X++:E++}const _=N("roads");for(const q of e.roads){const J=ya(q);let H;for(const ve of q.points){const ce=d(ve);if(H&&ia(H,ce,n/2+J,r/2+J)){q.bridge===!0?fe++:he++;break}H=ce}}for(const q of z.roads){const{paving:J,curb:H,margin:ve}=m.startRoad(q,_.pos.length/3),ce=q.points.map(d),R=ya(q);if(q.bridge===!0){Tf(ce,R,S.get(q),(...ne)=>V(_,...ne),p,J);continue}const Y=Rs(ce,R+ve);let oe=0;for(let ne=1;ne<ce.length;ne++){const[Q,ie]=ce[ne-1],[de,P]=ce[ne],I=de-Q,ee=P-ie,T=Math.hypot(I,ee);if(T<.01)continue;const Z=(me,xe,ge,Me=0,je=0)=>{const Ae=Y[ne-1],Pe=Y[ne],ze=ee/T,Ne=-I/T;return[Q+I*me+xe*((Ae?.[0]??ze)*(1-me)+(Pe?.[0]??ze)*me),ge,ie+ee*me+xe*((Ae?.[1]??Ne)*(1-me)+(Pe?.[1]??Ne)*me),xe,oe+T*me,Me,je]},te=q.roadClass==="path"?.106:.12;for(const[me,xe,ge]of[[R+ve,.087,H],[R,te,J]]){const Me=me===R?R:0;for(const[je,Ae,Pe]of Me?Ds(S.get(q),oe,T):[[0,1,0]])V(_,Z(je,me,xe,Me,Pe),Z(je,-me,xe,Me,Pe),Z(Ae,-me,xe,Me,Pe),Z(Ae,me,xe,Me,Pe),ge);for(const je of ne===1?[0,1]:[1]){if(Y[ne-1+je])continue;const Ae=Pe=>[Q+I*je+me*Math.cos(Pe*Math.PI/6),xe-.009,ie+ee*je+me*Math.sin(Pe*Math.PI/6)];for(let Pe=0;Pe<12;Pe++)W(_,Z(je,0,xe-.009),Ae(Pe),Ae(Pe+1),ge)}}oe+=T}}for(const{line:q,tris:J}of ol(z.roads,d)){const{paving:H}=m.startRoad({...q,lanes:1,width:3},_.pos.length/3);for(const[ve,ce,R]of J)W(_,ve,ce,R,H)}if(k.length){m.startRoad({surface:"asphalt"},_.pos.length/3);const q=new _e(15329503);for(const[J,H,ve,ce]of k)V(_,J,H,ve,ce,q)}for(const[q,J]of A){if(!J.pos.length)continue;const H=new kt;if(H.setAttribute("position",new Ye(J.pos,3)),H.setAttribute("color",new Ye(J.rgb,3)),H.computeVertexNormals(),H.setAttribute("street",new Ye(J.attr,4)),q!=="roads"){const ce=new Uint8Array(J.pos.length/3);for(const R of J.parts){ce.fill(R.wallPaint??R.use,R.start,R.end);for(const Y of R.low||[])ce.fill(R.use+20,Y,Y+6);for(const Y of R.front||[])ce.fill(ce[Y]+40,Y,Y+6)}H.setAttribute("facadeUse",new ss(ce,1))}q==="roads"&&(m.bindRoads(H),c&&io(H,c));const ve=new pt(H,q==="roads"?m.road:m.wall);ve.userData.siteBackdrop=!0,ve.userData.__noGtao=!0,ve.receiveShadow=!0,o.add(ve),J.mesh=ve,q==="skyline"&&(ve.name="원경 건물"),q!=="roads"&&D.push({mesh:ve,parts:J.parts,far:q==="skyline",outside:!1})}const re=Gf(C,d,c);re&&o.add(re);const G=[[0,0],[-n/2,-r/2],[n/2,-r/2],[-n/2,r/2],[n/2,r/2]],ye=Mt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let Be;const Se=Ls(p,j.userData.treeShadows,c);if(Se&&c){const q=Se.mesh.geometry;Se.mesh.geometry=la(q,c,!0),q.dispose()}Se&&o.add(Se.mesh);const Ue=gf(o,ae);return{group:o,shore:M,count:E,distantCount:se,illustrated:X,omitted:K,cutRoads:he,cutBridges:fe,walls:p,level:c,setAerial(q,J){yf(D,q?J:null),m.setAerial(q),y=q===!0,w()},baseAt:(q,J,H)=>B.get(q)?.base??c?.(J,H)??0,displayed:q=>!!B.get(q)?.mesh?.visible,lighting(q){j.userData.applyWater?.(q),j.userData.applySeason?.(q),U?.material.userData.apply?.(q),re?.material.userData.weather(q.weather),m.apply(q),x=q.night;const J=q.sun;Se?.paint(q.weather,q.night,J?.dir?{dir:[-J.dir[0],J.dir[1],J.dir[2]]}:J,q.season)},update(q,J=!1){const H=n/2-q.position.x,ve=q.position.z-r/2,ce=q.position.y;if(!Be||Be.x!==H||Be.z!==ve||Be.h!==ce||Be.walking!==J){Be={x:H,h:ce,z:ve,walking:J};let R=!1;for(const Y of D)if(Y.far){const oe=Math.max(Math.hypot(H,ve),Math.hypot(n,r)/2)>=ye;(oe||Y.outside)&&Qa(Y,G,H,ce,ve,J),Y.outside=oe}else Qa(Y,G,H,ce,ve,J)&&(R=!0);R&&(Ue.sync?.(),Se?.refresh())}w()},dispose(){o.removeFromParent(),Se?.dispose(),j.removeFromParent();for(const q of j.children)q.geometry.dispose(),q.material.dispose();Ue();for(const q of o.children)q.geometry.dispose();U?.material.dispose(),re?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function iu(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,n=t.sun;if(s.alt!==n.alt||s.az!==n.az||!s.dir||!n.dir||s.dir.length!==n.dir.length||s.dir.some((a,i)=>a!==n.dir[i]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function xu(e,t,s,n){const{scene:r,camera:a,w:i,d:f}=e;let c,o,l,u,h,d;const m=r.children.find(A=>A.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=r.children.filter(A=>A.userData.yardStripe),x=new Set,y={value:null},b=[-.55,.64,.53],w=p?Yc(e,m,n):null;let M=null,z=null;function S(){if(!(!o?.group.visible||!d))return m?.geometry?.orbitSurface?.(i/2-a.position.x,a.position.z-f/2)}function v(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(v(),!!l){w?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),c?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const A of x)A.visible=!0;x.clear()}}function C(){if(l){if(o){o.group.visible=!0;for(const D of g)D.visible&&(x.add(D),D.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(l);const A=new Map;for(const{pts:D,owner:B}of o.walls||[])A.has(B)||A.set(B,[]),A.get(B).push(D.map(([N,W])=>[i/2-N,f/2+W]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),c.apply({...l,mapped:!!o}),y.value=l.sun?.dir||b,o?.level&&!d&&(d=rc(r,o.level,{...l,w:i,d:f,groundSun:y,grain:c.grain,shore:o.shore})),d){const A=o.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:i/2,cz:f/2,radius:D,height(B,N){const W=i/2-B,V=N-f/2,L=D/Math.max(D,Math.hypot(W,V));return A(W*L,V*L)}}}h.apply(l),d?w?.show(l,o,A=>{const D={...l,sun:A};t.siteSun=A?.alt>0?A:null,s(t.siteSun?"현장":"기본"),o.lighting(D),c.relight(),y.value=A?.dir||b}):(w?.dispose(),w?.showVector(l,o)),n()}}function j(A,D=!1){if(D&&iu(l,A)||!A&&!l)return;if(k(),(!A?.data||l?.data!==A.data||l?.terrain!==A.terrain||l?.bearing!==A.bearing||l?.offset!==A.offset)&&(o?.dispose(),o=null),(!u||!A||l?.terrain!==A.terrain||l?.offset!==A.offset||l?.bearing!==A.bearing||l?.data!==A.data||l?.season!==A.season||l?.weather!==A.weather||l?.night!==A.night)&&(u?.dispose(),u=null),l=t.siteContext=A,!l){w?.dispose(),s("기본");return}try{c??=af(e),h??=Ri(e),A.data&&!o&&(o=su({...A,w:i,d:f,connected:p,wake:n}),r.add(o.group)),A.terrain&&!u&&(u=Ti({...A,w:i,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&r.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(N){throw k(),w?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=t.siteContext=null,s("기본"),N}}function U(){k(),w?.dispose(),u?.dispose(),u=null,c?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,c=null,l=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,n(),()=>{z===A&&(z=null)}},apply:j,suspend:k,resume:C,dispose:U,active:()=>!!l,clearOrbit(){const A=S();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,D)=>!!o?.group.visible&&sr(e,t,A,D,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!l))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const D=M&&a.near===M.near?M.base:a.near,B=a.position.y-(S()?.ground??0),N=Math.max(D,Math.min(12,B/32));N!==a.near&&(a.near=N,a.updateProjectionMatrix(),M={base:D,near:N})}else v();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&Gi(e.renderer.domElement,a,l.bearing),ar(e,l,o,t.fp?.on||t.fp?.trans),!!c.update()||!!A}}}const $n=(e,t,s)=>Math.max(t,Math.min(s,e));function ru({data:e,bearing:t=180,offset:s=[0,0]},n,r,a){const i=S=>tn(S,t,s),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const v=Ii(S,i);if(!v||ho(v[0],n,r,v.slice(1)))continue;const k=Math.sqrt(He(S,s,!0)),C=$n(S.height||5,2,400);let j=0,U=0;for(const A of v[0])j+=A[0],U+=A[1];f.push({distance:k,height:C,angle:Math.atan2(j,U)})}f.sort((S,v)=>S.distance-v.distance);const c=e.roads.map(S=>Math.sqrt(He(S,s,!1))).sort((S,v)=>S-v),o=Math.max(n,r),l=f.slice(0,4),u=Math.max(0,...l.map(S=>S.height)),h=l[0]?.distance||0,d=c.length?Math.min(c[0]+9,l.length?2*h+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let S=0;S<12;S++){const v=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of l){const j=Math.cos(v-C.angle);k+=(j>.65?-3:-j)/(1+C.distance/50)}k>g&&(g=k,p=v)}const x=fo({data:e,bearing:t,offset:s},n,r).filter(S=>S.kind!=="road"&&S.distance<100),y=x.filter((S,v)=>x.findIndex(k=>k.name===S.name)===v).slice(0,3);let b=m;if(y.length){let S=0,v=0;for(const k of y){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,v+=C*k.z/k.distance,b=Math.max(b,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,v)>.45&&(p=Math.atan2(-S,-v))}const w=y.length&&e.extra?.length?1.06:$n(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(b*2/$n(a,.42,1.22),Math.hypot(n,r)*(M?1.85:1.55)/$n(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function bu(e,t,s,n,r){if(!e?.data)return!1;const{rx:a,ry:i,span:f,vx9:c,vy9:o}=ru(e,t,s,n.aspect),l={rx:a,ry:-i,zoom:.88,dk9:1,vx9:c,vy9:o};if(!r(l))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-s/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return r({...l,dk9:Math.max(1.5,f/h)})}export{vu as Controls,bu as moveOverview,xu as siteView};
