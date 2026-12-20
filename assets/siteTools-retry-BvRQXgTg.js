const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as Se,bT as en,j as I,cD as _o,cG as si,e as ii,r as ri,_ as li}from"./index-Dz00oIZa.js";import{V as Qe,al as ci,I as Eo,D as bn,y as on,L as Tt,B as At,F as Ke,ay as tn,x as an,M as mt,f as _e,az as ls,m as uo,t as oa,r as vn,s as aa,R as Fn,aA as cs,ah as yn,b as Yt,J as wn,aB as fs,X as Lo,aw as us,ao as dn,ap as sa,O as fi,o as ui,aC as xo,aD as bo,aE as hi,W as hs,w as da,k as di,aF as pi,S as _n,a9 as ds,n as ho,ar as pa,aG as mi,aH as ma,C as gi,aI as vi,T as xi,a5 as ps,aJ as bi,a2 as yi,aK as wi}from"./vendor-three-dzB7JZT_.js";import{n as po,f as Mi,s as zn,l as ga,a as ms,t as zt,b as Kt,c as gs,i as En,d as ki}from"./siteSources-retry-FwZt4ybu.js";import{bM as Si,bN as Nn,bO as zi,bP as yo,bQ as Ci,bR as Ai,bS as vs,bT as xs,bU as va,bV as ji,bW as Ui,bX as Pi,bY as Bi,bZ as bs,b_ as xa,b$ as Di,c0 as ba,c1 as Ri,c2 as Ii,c3 as Fi,c4 as _i,c5 as Ei,c6 as ia,c7 as Ge,c8 as Vo,c9 as St,ca as nn,cb as Li,cc as ya,cd as ra,ce as In,cf as wa,cg as Ma,ch as Vi,ci as Ni}from"./usePreviewWarm-D1TCqDV_.js";import{l as wo,a as Ti,b as Wi,h as ys,s as Oi,c as Gi,d as Ct,e as Hi,m as qi,t as Xi}from"./siteEnvironment-retry-D7hi7oMn.js";import{b as ka}from"./siteLocator-retry-XUnf6VQi.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-D53-e1C8.js";function Yi(e,t,i){const n=e*Math.PI/180,r=Math.sin(n),a=Math.cos(n);return Math.atan2(-r*t-a*i,a*t-r*i)*180/Math.PI}const no=new WeakMap;function ws(e,t){e.style.setProperty("--north",t+"deg")}function Ki(e,t){const i=no.get(e)||{};return i.node=t,no.set(e,i),i.angle!=null&&ws(t,i.angle),()=>{i.node===t&&(i.node=null)}}function $i(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,r=Math.round(Yi(i,n[0],n[2])*10)/10;let a=no.get(e);a||no.set(e,a={}),r!==a.angle&&(a.angle=r,a.node&&ws(a.node,r))}const gn=new WeakMap,ct=new Qe,Zi=135;function Ji(e,t=!1,i=!1){return i?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Qi(e,t,i=!1){return i?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function er(e){const t=gn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Sa(e){const t=gn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function tr(e,t,i={}){const n={host:t,expanded:null,onExpand:i.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};gn.set(e,n);let r=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const m=n.visibleRects[d];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&h>=m.top-6&&h<=m.bottom+6)return m.name}return null},c=u=>{!u.isPrimary||u.button!==0||(r={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},f=u=>{r&&(r.id!==u.pointerId||Math.hypot(u.clientX-r.x,u.clientY-r.y)>6)&&(r=null)},o=u=>{const h=r;if(r=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},l=()=>{r=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",c,{capture:!0,passive:!0}),e.addEventListener("pointermove",f,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",c,!0),e.removeEventListener("pointermove",f,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",l,!0)),gn.get(e)===n&&gn.delete(e)}}function nr(e,t,i,n,r=16){const a=new Set,s=[];for(const c of e){const{name:f,half:o}=c;let{x:l,y:u}=c;const h=c.boxH??30,d=c.gapY??(c.boxH!=null?Math.max(22,h+4):34),m=f.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(c.expanded){if(l<-24||l>t+24||u<4||u>i+24)continue;const p=Math.min(o+6,t/2),g=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),i-6);l=Math.max(p,Math.min(g,l)),u=Math.max(x,Math.min(i-6,u))}else if(l<o+5||l>t-o-5||u<Math.max(28,h+2)||u>i-6||n.some(([p,g,x,y])=>l+o>p&&l-o<x&&u>g&&u-h<y))continue;if(!s.some(p=>Math.abs(l-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(s.push(l===c.x&&u===c.y?c:{...c,x:l,y:u}),a.add(m),s.length>=r))break}}return s}function or([e,t,i],[n,r,a],s){const c=n-e,f=a-i;if(r<.75*Math.hypot(c,f))return!0;for(const{pts:o,H:l,owner:u}of s){const h=u?.H??l;if(h<=Math.min(t,r)||!u?.mesh?.visible)continue;let[d,m]=o.at(-1);for(const[p,g]of o){const x=p-d,y=g-m,b=c*y-f*x;if(Math.abs(b)>1e-8){const w=((d-e)*y-(m-i)*x)/b;if(w>0&&w<1&&t+w*(r-t)<h){const M=((d-e)*f-(m-i)*c)/b;if(M>=0&&M<=1)return!0}}d=p,m=g}}return!1}function ar(e,t,i){const[n,r,a,s]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,r-4,a+4,s+4]}function sr(e,t,i){let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,c]=e[r],[f,o]=e[a];c>i!=o>i&&t<(f-s)*(i-c)/(o-c)+s&&(n=!n)}return n}const za=new WeakMap;function ir(e){let t=za.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[i,n]of e.pts)t[0]=Math.min(t[0],i),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],i),t[3]=Math.max(t[3],n);za.set(e,t)}return t}function rr([e,t,i],[n,r,a],s,c=2.5){const f=n-e,o=a-i,l=Math.hypot(f,o);if(l<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(i,a),m=Math.max(i,a);for(const p of s||[]){const{pts:g,H:x,owner:y}=p,[b,w,M,z]=ir(p);if(M<u||b>h||z<d||w>m)continue;const S=y?.H??x;if(S<=Math.min(t,r)||y?.mesh?.visible===!1||sr(g,e,i))continue;let[v,k]=g.at(-1);for(const[C,j]of g){const U=C-v,A=j-k,D=f*A-o*U;if(Math.abs(D)>1e-8){const P=((v-e)*A-(k-i)*U)/D;if(P*l>c&&P<.98&&t+P*(r-t)<S){const N=((v-e)*o-(k-i)*f)/D;if(N>=0&&N<=1)return!0}}v=C,k=j}}return!1}function lr([e,t,i],[n,r,a],s,c,f){let o=.01,l=.99;const u=[[e,n,0,s],[t,r,0,c],[i,a,0,f]];for(const[h,d,m,p]of u){const g=d-h;if(Math.abs(g)<1e-8){if(h<=m||h>=p)return!1;continue}let x=(m-h)/g,y=(p-h)/g;if(x>y&&([x,y]=[y,x]),o=Math.max(o,x),l=Math.min(l,y),o>=l)return!1}return!0}function cr(e,t,i,n,r,a,s){let c=1/0,f=1/0,o=-1/0,l=-1/0,u=0;for(const w of[0,t])for(const M of[0,n])for(const z of[0,i]){if(ct.set(w,M,z).project(e),ct.z<-1||ct.z>1)continue;u++;const S=(ct.x+1)*r/2,v=(1-ct.y)*a/2;c=Math.min(c,S),o=Math.max(o,S),f=Math.min(f,v),l=Math.max(l,v)}ct.set(t/2,Math.min(2,n*.5),i/2).project(e);const h=(ct.x+1)*r/2,d=(1-ct.y)*a/2;if(u<4||!Number.isFinite(c))return[h-24/s,d-22/s,h+24/s,d+20/s];const m=r*.46,p=a*.44,g=Math.min(m,Math.max(44/s,o-c+14/s)),x=Math.min(p,Math.max(40/s,l-f+12/s)),y=(c+o)/2,b=(f+l)/2;return[y-g/2,b-x/2,y+g/2,b+x/2]}function fr({renderer:e,camera:t,w:i,d:n,h:r,scene:a},s,c,f){const o=e.domElement,l=gn.get(o);if(!l)return;const{host:u}=l,h=!!f;if(!c?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(l.expanded||"");if(l.signature===d&&l.layout===c&&l.width===o.width&&l.height===o.height)return;l.layout!==c&&(l.places=po(s,i,n),l.nodeSizes.clear()),(l.width!==o.width||l.height!==o.height)&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:c,signature:d,width:o.width,height:o.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const x=u.getBoundingClientRect(),y=!!globalThis.__rot90,b=x[y?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const E of w){const F=E.dataset?.place;F&&M.set(F,E)}const z=[],S=a?.userData?.__neoBounds?.topH||r||5;h||z.push(cr(t,i,n,S,p,g,b));const v=u.parentElement?.querySelector?.(".ns-stamp");v&&v.offsetWidth>0&&z.push([v.offsetLeft-6,v.offsetTop-5,v.offsetLeft+v.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/b)],[0,g-42/b,p,g]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const E=[],X=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],J=(x.width||p)*.85,de=(x.height||g)*.85,ue=new Set,le=Me=>{if(!Me||ue.has(Me)||Me===u||Me===o||Me===v||Me.contains?.(u)||Me.contains?.(o))return;ue.add(Me);const ye=Me.getBoundingClientRect?.();ye&&ye.width>0&&ye.height>0&&(ye.width<J||ye.height<de)&&E.push(ar(x,ye,y))};for(const Me of X)le(Me);for(const Me of[o?.parentElement,o?.parentElement?.parentElement])for(const ye of Me?.children||[]){const ce=ye.getBoundingClientRect?.();ce&&ce.width>0&&ce.height>0&&ce.width<(x.width||p)*.55&&ce.height<(x.height||g)*.35&&le(ye)}l.blockedCache=E,l.blockedAt=k}const C=[...z.map(E=>E.map(F=>F*b)),...l.blockedCache],j=[i/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],A=l.expanded?[...l.places.filter(E=>E.name===l.expanded),...l.places.filter(E=>E.name!==l.expanded)]:l.places,D=[];for(const E of A){if(h&&E.kind==="road")continue;const F=c.baseAt?.(E.block,E.x,E.z)??0;if(E.kind==="road"&&or([E.x,F+1,E.z],j,c.walls)||E.block&&!c.displayed(E.block))continue;const X=M.get(E.name);if(!X)continue;let J=l.nodeSizes.get(X);J||(J={w:X.offsetWidth||64,h:X.offsetHeight||26},l.nodeSizes.set(X,J));const de=l.expanded===E.name,ue=h?[Math.min(Math.max(E.height*.45,3.8),8.5),Math.max(3.6,E.height+1)]:E.height>14?[E.height+1.2,E.height*.55,E.height*.25]:[E.height>0?E.height+(E.kind==="park"?4:1.2):E.kind==="park"?4:E.kind==="road"?1:3.5];for(const[le,Me]of[[E.x,E.z],...E.near?[E.near]:[]]){const ye=i/2-le,ce=n/2+Me;for(const Pe of ue){const ie=Pe+F,G=Math.hypot(ye-t.position.x,ie-t.position.y,ce-t.position.z);if(h&&G>Zi||(h||t.position.y<S+6)&&lr(U,[ye,ie,ce],i,S,n)||(ct.set(ye,ie,ce).project(t),ct.z>1||ct.z<-1))continue;const re=(1+ct.x)*p/2,_=(1-ct.y)*g/2;if(!de&&(re<0||re>p||_<0||_>g)||rr([le,ie,Me],j,c.walls,h?2.5:15))continue;const he=E.kind==="road"?1:Ji(G,h,de),O=J.w*b*he/2,ve=J.h*b*he;D.push({...E,node:X,x:re*b,y:_*b,half:O,boxH:ve,scaleFactor:he,camDist:G,expanded:de})}}}const P=Qi(p*b,g*b,h),N=nr(D,p*b,g*b,C,P),W=new Map;for(const E of N)W.set(E.node,E);const L=[];for(const E of w){const F=W.get(E);if(!F){E.style.visibility="hidden";continue}E.style.visibility="visible";const X=Math.round(F.x/b*2)/2,J=Math.round(F.y/b*2)/2,de=F.scaleFactor??1;E.style.transform=de===1?`translate(${X}px,${J}px) translate(-50%, -100%)`:`translate(${X}px,${J}px) translate(-50%, -100%) scale(${de})`;const ue=F.expanded||F.camDist<=140?1:Math.max(.86,Math.round((1-(F.camDist-140)*.14/450)*100)/100);if(E.style.opacity=ue===1?"":String(ue),!y&&Number.isFinite(x.left)&&Number.isFinite(x.top))L.push({name:F.name,kind:F.kind,left:x.left+F.x-F.half,right:x.left+F.x+F.half,top:x.top+F.y-F.boxH,bottom:x.top+F.y});else if(y&&typeof E.getBoundingClientRect=="function"){const le=E.getBoundingClientRect();L.push({name:F.name,kind:F.kind,left:le.left,right:le.right,top:le.top,bottom:le.bottom})}}l.visibleRects=L}function ur({camera:e,renderer:t,w:i,d:n,h:r,scene:a,canApproach:s},c,f,o,l){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:m}=t.domElement.getBoundingClientRect();if(!(d>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||r||4,g=new Qe;let x=1/0,y=-1/0,b=1/0,w=-1/0;for(const S of[0,i])for(const v of[0,p])for(const k of[0,n]){if(g.set(S,v,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+d*(1+(l?g.y:g.x))/2,j=h+m*(1+(l?g.x:-g.y))/2;x=Math.min(x,C),y=Math.max(y,C),b=Math.min(b,j),w=Math.max(w,j)}if(y-x>d*.46||w-b>m*.46)return!1;const M=(f-(x+y)/2)/Math.max(22,(y-x)*.55),z=(o-(b+w)/2)/Math.max(22,(w-b)*.55);return M*M+z*z<=1&&s?.(f,o)!==!1}function hr(e,t,i){let n;const r=()=>{n=null};function a(o){if(r(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=t();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&r()}function c(o){s(o);const l=n;if(r(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&i(u)&&u.site.finishBuildingTap()}const f={pointerdown:a,pointermove:s,pointerup:c,pointercancel:r,wheel:r,blur:o=>{o.target===e&&r()},resize:r};for(const[o,l]of Object.entries(f))e.addEventListener(o,l,{capture:!0,passive:!0});return()=>{r();for(const[o,l]of Object.entries(f))e.removeEventListener(o,l,!0)}}const dr={spring:"04",summer:"07",autumn:"10",winter:"01"},pr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function fn(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:n,season:r,day:a,bearing:s,forecast:c}=e,f=r==="now"?i.slice(0,10):i.slice(0,5)+dr[r]+"-15",o=a==="now"?i.slice(11,16):a,l=h=>Si({...n,date:f,time:h,bearing:s});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:r==="now"?pr(+f.slice(5,7)):r,weather:c?.weather||e.weather}}function mr(e,t,i,n=globalThis){let r=!1,a,s,c;const f=()=>{r||(r=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=i=a=s=c=null)},o=l=>{if(r)return;const u=i;f(),u(l)};return e.then(l=>{if(r)return;const u=t();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);c=l,l.detail.then(h=>{r||o({...c,...h,detail:null})}),a=u.beforeFrame(()=>o(c)),s=n.setTimeout(()=>o(c),100)}),f}const gr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function vr(e,t,i,n,r){const a=e[t-1],s=e[t];let c=a[0]+i*(s[0]-a[0]),f=a[1]+i*(s[1]-a[1]),o=0;for(let l=r>0?t:t-1;l>=0&&l<e.length&&o<n;l+=r){const[u,h]=e[l],d=Math.hypot(u-c,h-f);if(!d)continue;const m=Math.min(n-o,d);c+=(u-c)*m/d,f+=(h-f)*m/d,o+=m}return{x:c,y:f,length:o}}function xr({road:e,index:t,along:i,len:n},r){if(typeof r?.elevation!="function"||e.bridge)return;const a=m=>vr(e.points,t,i/n,50,m),s=a(-1),c=a(1),f=s.length+c.length,o=c.x-s.x,l=c.y-s.y;if(f+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(o,l)<.9*f)return;const u=r.elevation(c.x,c.y)-r.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,f*.035))return;const h=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function br(e,t,i){const n=Mi(e,t);if(!n)return"";const r=n.road,a=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",gr[r.surface],r.lanes&&r.lanes+"차로",a,xr(n,i)].filter(Boolean).join(" · ")}const yr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},oo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},dt=[0,0];function ao(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function wr({shown:e,children:t,overlap:i,canvas:n}){const[r,a]=Se.useState(!1);Se.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=Se.useRef(null);en.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),l=o.parentElement,h=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=l.getBoundingClientRect(),g=h.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-g+8)*l.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},m=new ResizeObserver(d);return m.observe(l),m.observe(h),d(),()=>m.disconnect()},[n]),Se.useEffect(()=>{const o=s.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),Se.useEffect(()=>{function o(l){const u=s.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),f=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsx("div",{className:"ns-origin",children:I.jsxs("details",{ref:s,className:i?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":f,title:f,children:"ⓘ"}),I.jsxs("div",{className:"ns-sources",children:[(r||e.data?.viaWorld||e.data?.parcels)&&I.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+oo[e.forecast.weather]:oo[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(bs,{}),e.osm&&!c&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),ao(c,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Mr({canvas:e,action:t,onPress:i}){const n=Se.useRef(null),[r,a]=Se.useState(null);return en.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>a(s.querySelector(".ns-dial-slot"));c();const f=new MutationObserver(c);return f.observe(s,{subtree:!0,childList:!0}),()=>f.disconnect()},[e]),en.useLayoutEffect(()=>r?Ki(e,n.current):void 0,[e,r]),r&&_o.createPortal(I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:i,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,c)=>I.jsx("b",{style:{"--turn":c*90+"deg"},children:I.jsx("i",{children:s})},s)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function kr({category:e}){switch(e){case"station":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),I.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),I.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),I.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Sr({canvas:e,state:t,dimensions:i,onWake:n}){const r=Se.useRef(null),[a,s]=Se.useState(null),c=a?.data===t?.data?a?.name:null,f=Se.useRef(t?.data),o=Se.useRef(n);en.useLayoutEffect(()=>{f.current=t?.data,o.current=n}),en.useLayoutEffect(()=>tr(e,r.current,{onExpand:h=>s(h?{data:f.current,name:h}:null)}),[e]),ii(!!c,()=>{Sa(e),s(null)},{esc:!0}),en.useLayoutEffect(()=>{c||Sa(e),er(e),o.current?.()},[e,c,t,i]);const l=Se.useMemo(()=>po(t,...i),[t,i]),u=Se.useMemo(()=>l.filter((h,d)=>l.findIndex(m=>m.name===h.name)===d),[l]);return I.jsx("div",{className:"ns-places",ref:r,children:u.map(h=>{const d=h.kind==="road",m=!d&&c===h.name;return I.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":m?"true":void 0,children:d?h.name:I.jsxs(I.Fragment,{children:[I.jsx(kr,{category:h.category}),I.jsx("em",{className:"ns-place-name",children:m?h.name:h.shortName||h.name}),m?I.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?I.jsx("small",{children:h.range}):null]})},h.name)})})}function zr({data:e,offset:t,setOffset:i,bearing:n,dimensions:r,addressPin:a}){const[s,c]=r,f=Se.useMemo(()=>vs(e,n,t,s,c),[e,n,t,s,c]),o=Se.useMemo(()=>xs(e,a,t),[e,a,t]),l=_i(e),u=e.roads.filter(y=>y.bridge),[h,d]=Se.useState(null),m=Ei(e,n,t,s,c),p=y=>y.map(([b,w])=>b+","+-w).join(" "),g=Se.useRef(null),x=y=>{const b=new DOMPoint(y.clientX,y.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if(ia(e,w))return d(e);d(null),i(w)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:y,east:b,north:w,south:M},z)=>I.jsx("rect",{x:y,y:-w,width:b-y,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((y,b)=>I.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((y,b)=>!y.bridge&&I.jsx("polyline",{points:p(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((y,b)=>I.jsx("polyline",{points:p(y.points),strokeWidth:y.width+1.8,stroke:ka.edge},"edge"+b)),u.map((y,b)=>I.jsx("polyline",{"data-bridge":"",points:p(y.points),strokeWidth:y.width,stroke:ka.deck},"deck"+b))]}),e.buildings.map((y,b)=>I.jsx("path",{d:[y.points,...y.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[I.jsx("rect",{x:-s/2,y:-c/2,width:s,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:ao(!0,!1)})]}),(f.building||f.road||f.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[f.road?"도로와 겹칠 수 있습니다. ":"",f.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",f.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":f.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!f.building&&!f.road&&!f.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{d(null),i(dt)},children:"중심 복원"})]})]})}function ku({onSiteRegion:e,commit:t,beginScene:i,records:n,setRecords:r,api:a,active:s,hidden:c,close:f,clearRef:o,onLight:l,photoMode:u}){const[h,d]=Se.useState(""),[m,p]=Se.useState([]),[g,x]=Se.useState(Nn),y=!!g.city&&!h.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=Se.useRef(null);Se.useEffect(()=>()=>w.current?.abort(),[s,n]);const[M,z]=Se.useState(null),[S,v]=Se.useState(null),[k,C]=Se.useState(dt),[j,U]=Se.useState(null),A=Se.useMemo(()=>zi(S,k),[S,k]),[D,P]=Se.useState("now"),[N,W]=Se.useState("now"),[L,E]=Se.useState("clear"),[F,X]=Se.useState(null),[J,de]=Se.useState(!0),ue=Se.useMemo(()=>zn(A,k,F),[A,k,F]),le=ue??F??180,Me=Se.useMemo(()=>br(A,k,M),[A,k,M]),[ye,ce]=Se.useState(null),[Pe,ie]=Se.useState(""),[G,re]=Se.useState(""),[_,he]=Se.useState(null),[O,ve]=Se.useState(null),[Be,Ce]=Se.useState(null),ke=Se.useRef(null),ze=Se.useRef(null),Ie=Se.useRef(null),[$,te]=Se.useState(!1);en.useImperativeHandle(t,()=>K);function Y(ee,ge=O){const be=ee.read();ee.overview(ge)&&(Ie.current||(Ie.current=be),te(!0))}function R(ee){return!Ie.current||!ee?.move(Ie.current)?!1:(Ie.current=null,te(!1),!0)}Se.useEffect(()=>{if(!(!$||c||u||!O?.data))return hr(window,()=>a.current?.review,R)},[a,$,c,u,O?.data]);const T=()=>a.current?.review,Q=yo.address||!!n,oe=()=>{w.current?.abort(),ke.current?.abort(),ke.current=null,re("")};function ne(){R(T()),oe(),ve(null),Ce(null),T()?.site.apply(null)}Se.useEffect(()=>{if(!O?.data)return;const ee=a.current?.review?.element;if(!ee)return;const ge=()=>{const be=a.current?.review;be?.element===ee&&Ce(be.site.summary())};return ee.addEventListener("neo-site-layout",ge),ge(),()=>ee.removeEventListener("neo-site-layout",ge)},[a,O?.data]),Se.useEffect(()=>{o.current=ne}),Se.useEffect(()=>{u&&R(a.current?.review)},[a,u]),Se.useEffect(()=>()=>{o.current=null,ke.current?.abort()},[o]);function ae(ee){fe(),d(ee),w.current=Di(ee,g,n,ge=>{!ge[0].exact&&(!ge[0].regional||ge[0].lot)&&p(ge)})}function fe(){ne(),X(null),U(null),p([]),v(null),z(null),C(dt),ce(null),ie("")}function B(ee){fe(),U(ee),g.province||d(ee.label||ee.latitude.toFixed(6)+", "+ee.longitude.toFixed(6))}async function V(ee,ge){oe();const be=new AbortController;ke.current=be,re(ee),ie("");try{const Oe=await ge(be.signal);be.signal.aborted||Oe()}catch(Oe){be.signal.aborted||ie(Oe instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Oe.message||"지금은 불러올 수 없습니다.")}finally{ke.current===be&&oe()}}async function K(ee,ge,be,Oe,Re,Le){i?.();const Ve={...ee,bearing:zn(ee.data)??180,season:"now",day:"now",offset:dt,weather:"clear"},at=await Ci(T,Re,ut=>ut.site.apply(fn(Ve)));if(Re.aborted||!at)return;const{pin:sn,regional:gt}=Ve;(Ve.data?.extra?.length||Ve.data?.places?.length&&po(Ve,...at.dimensions).some(ut=>ut.kind!=="road"&&ut.distance<100))&&Y(at,Ve),Le&&e?.(Le),x(be),X(null),C(dt),d(be.province?Oe:ge||sn.latitude.toFixed(6)+", "+sn.longitude.toFixed(6)),U({...sn,addressPin:Ve.addressPin,regional:gt,osm:Ve.osm,officialAddress:Ve.officialAddress}),de(!gt),v(Ve.data),z(Ve.terrain),ce(Ve.forecast),ve(Ve),Ce(at.site.summary()),l(at.light()),ie(gt?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ve.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ve.data?!Ve.detail&&!Ve.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function q(){if(fe(),x(Nn),d(""),!navigator.geolocation)return ie("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");V("위치 확인 중",async()=>{const ee=await new Promise((Oe,Re)=>navigator.geolocation.getCurrentPosition(Oe,()=>Re(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ge=ba(ee.coords.latitude+", "+ee.coords.longitude);if(!ge)throw new Error("국내 위치만 지원합니다.");const be=Ri(ge,ee.coords.accuracy);return()=>{be.exact?(U(be),d(ge.latitude+", "+ge.longitude)):p([be]),ie(be.label+" · 지도에서 위치를 확인해 주세요.")}})}function Z(ee){const ge=ee||h;ze.current?.querySelector('input[type="search"]')?.blur();const be=!g.province&&ba(ge,{allowCenter:!1});if(be)return B(be);fe(),V("주소 찾는 중",async Oe=>{const Re=await Ii(ge,Oe,n,g),[Le]=Re;if(Re.length===1&&!Le.confirmPlace&&!Le.regional&&!Le.missingRoads?.length&&(Le.source!=="Esri_KR"||Le.singleBuilding)){const Ve=await wo(Le,Oe,D==="now"&&N==="now"&&L==="clear",!0,!0);return()=>{U(Le),v(Ve.data),de(!0),z(Ve.terrain),ce(Ve.forecast),Ae({...Ve,offset:dt,bearing:zn(Ve.data)??180,season:D,day:N,weather:L})}}return()=>{p(Re),Re.length?Re[0].warning&&!(Re[0].lot&&Re[0].verifyOnMap)?ie(Re[0].warning):Re[0].regional&&!y&&ie("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):ie("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function H(ee){he(null),V("현장 이동 중",async ge=>{const be=await wo(ee,ge,D==="now"&&N==="now"&&L==="clear",!0,!0);return()=>{U(ee),de(!0),C(dt),v(be.data),z(be.terrain),ce(be.forecast),x(Nn),p([]),d(ee.label||ee.latitude.toFixed(6)+", "+ee.longitude.toFixed(6)),Ae({...be,offset:dt,bearing:F??zn(be.data)??180,season:D,day:N,weather:L})}})}function me(){V("주변 지도 읽는 중",async ee=>{const[ge,be]=await Promise.allSettled([Ti(j,ee),Wi(j,{signal:ee})]);if(ge.status==="rejected")throw ge.reason;const Oe=ge.value,Re=[];return Fi(Oe)?(be.status==="rejected"&&Re.push("먼 지형은 불러오지 못했습니다."),()=>{v(Oe),z(be.value||null),de(!0),C(dt),k!==dt&&ce(null),ie(Re.join(" "))}):()=>ie(Oe.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const xe=j&&Ai(j,k);function se(){ne(),ce(null),V("예보 확인 중",async ee=>{const ge=await ga(xe,{signal:ee,accepted:!0});return()=>{ce(ge),W("now"),P("now")}})}Se.useEffect(()=>{s||oe()},[s]);function we(){if(!j&&(h.trim()||g.province||m.length)){if(!m.length)return Z();const ge=ze.current?.querySelector(".ns-options");ge?.scrollIntoView({block:"nearest"}),ge?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!S&&!ye&&!O)return V("선택한 현장 불러오는 중",async ge=>{const be=await wo(j,ge,j.regional||D==="now"&&N==="now"&&L==="clear",!1,!0);return()=>{v(be.data),de(!j.regional),z(be.terrain),ce(be.forecast),Ae({...be,osm:be.osm||j.osm,offset:dt,bearing:zn(be.data,dt,F)??F??180,season:D,day:N,weather:L})}});if(ye&&ye.expiresAt<=Date.now())return ce(null),ie("예보가 만료되었습니다. 다시 조회해 주세요.");const ee={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:xa(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:xe||{latitude:36.8,longitude:127},bearing:le,season:D,day:N,weather:L,data:J?A:null,terrain:J?M:null,offset:k,forecast:ye};O?.detail&&ee.data&&O.data===ee.data&&O.offset===ee.offset&&O.pin?.latitude===ee.pin.latitude&&O.pin?.longitude===ee.pin.longitude&&O.forecast===ee.forecast&&O.terrain===ee.terrain&&O.season===ee.season&&O.day===ee.day&&O.weather===ee.weather&&(ee.detail=O.detail),Ae(ee)}function Ae(ee){const ge=T();if(!ge)return ie("3D 화면을 준비 중입니다.");try{const be=fn(ee);ge.site.apply(be),ee.data&&(!O?.data||$&&(ee.data!==O.data||ee.offset!==O.offset||ee.bearing!==O.bearing))&&Y(ge,ee),ee.data||R(ge),ve(ee),Ce(ge.site.summary()),l(ge.light()),ee.detail&&ke.current&&(ke.current=null,re("")),f()}catch{ne(),ie("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Se.useEffect(()=>{if(!O?.detail||s)return;let ee=!1;const ge=mr(O.detail,()=>a.current?.review?.site,({forecast:be,terrain:Oe,data:Re=O.data,detail:Le=null})=>{if(ee||!a.current?.review)return;const Ve={...O,detail:Le,forecast:be,terrain:Oe,data:Re};try{a.current.review.site.apply(fn(Ve),!0),Re!==O.data&&(v(Re),Ce(a.current.review.site.summary())),ce(be),z(Oe),ve(Ve),Le||ie(be?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const at={...O,detail:Le};a.current.review.site.apply(fn(at)),ve(at),ie(Le?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{ee=!0,ge()}},[a,O,s]),Se.useEffect(()=>{if(!O)return;const ee=new AbortController;let ge=!1;async function be(){if(!(document.hidden||ge||ee.signal.aborted)){ge=!0;try{let Re=O;if(O.forecast)try{const Le=await ga(O.pin,{signal:ee.signal,accepted:!0});if(ee.signal.aborted)return;(Le.time!==O.forecast.time||Le.expiresAt!==O.forecast.expiresAt)&&(Re={...O,forecast:Le},ve(Re),ce(Ve=>Ve===O.forecast?Le:Ve))}catch{if(ee.signal.aborted)return;if(ce(null),O.data){const Le={...O,forecast:null};a.current?.review?.site.apply(fn(Le)),ve(Le),ie("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else R(a.current?.review),ve(null),a.current?.review?.site.apply(null),ie("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Re.day==="now"||Re!==O)&&a.current?.review?.site.apply(fn(Re),!0)}catch{R(a.current?.review),ve(null),ie("현장을 다시 적용해 주세요.")}finally{ge=!1}}}const Oe=setInterval(be,6e4);return document.addEventListener("visibilitychange",be),()=>{clearInterval(Oe),ee.abort(),document.removeEventListener("visibilitychange",be)}},[a,O]);const je=(ee,ge,be,Oe)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":ee,children:Object.entries(ge).map(([Re,Le])=>I.jsx("button",{type:"button","aria-pressed":String(be)===Re,onClick:()=>Oe(Re),children:Le},Re))}),[Fe,pe]=T()?.dimensions||[],Ue=Se.useMemo(()=>O?.data?.full&&Fe&&pe?vs(O.data,O.bearing,O.offset,Fe,pe):null,[O,Fe,pe]),qe=Be?.cutRoads||Ue?.road,$e=Be?.omitted||Ue?.building,rt=Be?.cutBridges||Ue?.bridge,Bt=rt?qe?"도로·교량":"교량":"도로",ft=Se.useMemo(()=>xs(O?.data,O?.addressPin,O?.offset),[O]),Ze=T()?.bounds(),Ye=!!(O&&j&&!u&&!O.regional&&!c&&!G);return Se.useEffect(()=>(va(Ye?()=>he([{...O.pin,label:"현재 현장",addressPin:O.addressPin,osm:O.osm,officialAddress:O.officialAddress}]):null),()=>va(null)),[Ye,O]),I.jsxs(I.Fragment,{children:[_&&O&&!c&&I.jsx(ji,{api:a,bearing:O.bearing,points:_,initialIndex:0,onPick:H,onClose:()=>he(null)}),O?.data?.places?.length>0&&!u&&Ze&&T().element.parentElement&&_o.createPortal(I.jsx(Sr,{canvas:T().element,state:O,dimensions:T().dimensions,onWake:()=>T()?.site?.wake?.()}),T().element.parentElement),O&&!c&&Ze&&T().element.parentElement&&_o.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":O.bearing,"data-buildings":O.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ze.width-24)+"px"},children:[O.data&&!u&&I.jsx(Mr,{canvas:T().element,action:$?"내 건물 확대":"주변 조감도",onPress:()=>$?R(T()):Y(T())}),I.jsxs(wr,{canvas:T().element,shown:O,overlap:!!(qe||rt||$e),children:[O.data?.missing||O.data?.truncated||!O.data&&O.emptyMap?I.jsx("span",{className:"ns-risk",children:O.emptyMap?"지도 자료 없음":O.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,qe||rt||$e?I.jsx("span",{className:"ns-risk",children:qe||rt?Bt+" 겹침 가능 · "+($e?"건물 겹침 가능":rt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ft?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),T().element.parentElement),s&&I.jsxs("div",{className:"ns-editor",ref:ze,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),O?.data&&!u&&I.jsx("button",{type:"button",onClick:()=>{$?R(T()):Y(T()),f()},children:$?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:q,children:"내 위치"})]}),I.jsx(Ui,{region:g,onChange:ee=>{fe(),x(ee),d("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:Pi(g),onKeyDown:ee=>{ee.key==="Enter"&&!ee.nativeEvent.isComposing&&(h.trim()||y)&&!G&&(ee.preventDefault(),Z())},onChange:ee=>ae(ee.target.value)}),I.jsx(si,{label:"주소",disabled:!!G,onText:ae},JSON.stringify([g.province,g.city,g.town,G,h])),!b&&I.jsx("button",{type:"button",disabled:!h.trim()&&!y||!!G,onClick:()=>Z(),children:y?"지도":Q?"검색":"위치 설정"})]}),m.length>0&&I.jsx(Bi,{api:a,bearing:F,openMap:y&&m[0]?.regional,points:m,onPick:B,onDirect:H,editor:!0,onAlternate:ee=>{const ge=g.town&&(!/[읍면]$/.test(g.town)||g.village)?ee.number:ee.address;d(ge),Z(ge)}}),(g.province||m[0]?.regional||j?.regional)&&I.jsx(bs,{}),m[0]?.source==="OpenStreetMap"&&ao(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:yo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:ee=>{const ge=ee.target.files[0];ge&&(fe(),r(null),V("주소록 확인 중",async()=>{if(ge.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const be=JSON.parse(await ge.text());if(!Array.isArray(be)||!be.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(be),ie("주소록 "+be.length+"건을 열었습니다.")}}))}})]}),j&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!j.regional&&I.jsx("button",{type:"button",disabled:!!G,onClick:me,children:"주변 지도 보기"}),yo.weather&&I.jsx("button",{type:"button",disabled:!!G,onClick:se,children:"현재 예보 조회"})]})]}),G&&I.jsx("div",{role:"status",children:G}),Pe&&I.jsx("div",{role:"status",className:"ns-notice",children:Pe}),S&&I.jsxs(I.Fragment,{children:[Fe&&pe?I.jsx(zr,{addressPin:xa(j),data:A,offset:k,setOffset:ee=>{oe(),ce(null),C(ee)},bearing:le,dimensions:[Fe,pe]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&I.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:J,onChange:ee=>de(ee.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",ue!=null&&" · 도로 평행 "+Math.round(le*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ue!=null&&I.jsx("button",{type:"button","aria-pressed":F==null,onClick:()=>X(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((ee,ge)=>I.jsx("button",{type:"button","aria-pressed":(ue==null?le:F)===ge*90,onClick:()=>X(ge*90),children:ee},ee))]}),Me&&I.jsx("small",{className:"ns-street",children:Me}),S&&ue==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",le,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:le,onChange:ee=>X(+ee.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),je("계절",{now:"현재",...yr},D,ee=>{P(ee),ce(null)}),je("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},N,W),I.jsx("b",{children:"날씨"}),je("날씨",oo,ye?"":L,ee=>{E(ee),ce(null)}),ye&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[oo[ye.weather]," · ",ye.temperature," °C · 풍속 ",ye.wind," m/s"]}),I.jsxs("small",{children:[ye.time.replace("T"," ")," 한국 시각부터 ",ye.periodHours,"시간 예보 · 강수량 ",ye.precipitation,"mm"]}),ao(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",J&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Be&&O?.data===A&&J&&O.bearing===le&&O.offset===k&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Be.buildings,"개",Be.illustrated?" · 대장 면적 기반 배치 추정 "+Be.illustrated+"개":""," · 겹친 윤곽 ",Be.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Be.cutRoads,"곳",Be.cutBridges?" · 교량 "+Be.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{fe(),x(Nn),r(null),d(""),W("now"),P("now"),E("clear"),l(T()?.light()),f()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!G,onClick:we,children:"3D에 적용"})]})]})]})}function Cr(e,t,i,n){if(!(n>0))return[];const r=e.filter(c=>c.jimok==="과"&&c.points?.length>=3).map(c=>({a:c,d:Ge(c,t,!0)})).filter(c=>c.d<i*i).sort((c,f)=>c.d-f.d),a=[];let s=3200;for(const{a:c}of r){const[f,o]=ms(c.points),l=Math.hypot(f,o),u=f/l,h=o/l,d=([v,k])=>v*u+k*h,m=([v,k])=>k*u-v*h,p=v=>{const k=c.points.map(v),C=Math.min(...k),j=Math.max(...k);return[(C+j)/2,(j-C)/2]},[g,x]=p(d),[y,b]=p(m),w=Math.max(1.3-x,d(t)-g-i),M=Math.min(x-1.3,d(t)-g+i),z=Math.max(1.3-b,m(t)-y-i),S=Math.min(b-1.3,m(t)-y+i);for(let v=Math.ceil(w/5);v<=M/5&&s>0;v++)for(let k=Math.ceil(z/4);k<=S/4&&s>0;k++,s--){const C=[u*(g+v*5)-h*(y+k*4),h*(g+v*5)+u*(y+k*4)],j=Math.hypot(C[0]-t[0],C[1]-t[1]);if(j>i)continue;const U=Vo(c.points,C,!0);!U.inside||U.min<1.69||c.holes?.some(A=>{const D=Vo(A,C,!0);return D.inside||D.min<1.69})||a.push({p:C,d:j})}if(!s)break}return a.sort((c,f)=>c.d-f.d).slice(0,n*5).map(c=>c.p)}const Ms=14,Vt=34,so=135,pn=1.24,ks=e=>e/2+(e<=6?2.1:4.6);function No(e,t,i,n,r=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Vt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=Vt-2;s++){const c=s/Vt,f=i(e.en.map((o,l)=>o+(t.en[l]-o)*c),1.14);if(!f||e.top+(t.top-e.top)*c-2.48*c*(1-c)-f.y<5)return}const a=new Qe(0,1,0);for(let s=0;s<e.studs.length;s++){const c=e.studs[s],f=t.studs[s];let o=new Qe(c[0],e.top,c[2]);for(let l=1;l<=r;l++){const u=l/r,h=new Qe(c[0]+(f[0]-c[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),c[2]+(f[2]-c[2])*u),d=h.clone().sub(o),m=d.length(),p=new ci().setFromUnitVectors(a,d.normalize()),g=h.clone().lerp(o,.5);n.push([g.x,g.y,g.z,.032,m,.032,0,2698545,!1,p]),o=h}}return!0}const Cn=(e,t)=>e[0]-t[0]||e[1]-t[1],Ft=e=>e[0]+","+e[1],Ar=(e,t,i)=>{const n=t[0]-e[0],r=t[1]-e[1],a=i[0]-t[0],s=i[1]-t[1];return n*a+r*s>0&&Math.abs(n*s-r*a)<1e-7},jr=Math.tan(Math.PI/8);function To(e,t,i){const n=t[0]-e[0],r=t[1]-e[1],a=i[0]-t[0],s=i[1]-t[1],c=n*a+r*s;return c>0&&Math.abs(n*s-r*a)<=c*jr}const Ur=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(i=>!!e[i]==!!t[i]);function Wo(e){return Ss(e)}const Pr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Br(e,t){return!Pr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(i=>e[i]===t[i])}function Dr(e){if(e.roads.length<2)return e;const t=new Map;if(Ss(e.roads,t,e.full?.roads),!t.size)return e;function i(r){const a=new Set,s=[];for(const c of r){const f=t.get(c);f?a.has(f)||(a.add(f),s.push(f)):s.push(c)}return s}const n={...e,roads:i(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:i(e.full.roads)}),n}function Ss(e,t,i){const n=[],r=new Map;for(const f of e){if(!f?.points?.length||!f.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of f.points){const h=o.at(-1);(!h||Cn(h,u))&&o.push(u)}if(o.length<2)continue;const l={...f,points:o,sourceRoad:f};n.push(l);for(const u of[0,o.length-1]){const h=Ft(o[u]);r.has(h)||r.set(h,[]),r.get(h).push({row:l,i:u})}}for(const{points:f}of n)for(let o=1;o<f.length-1;o++)r.delete(Ft(f[o]));if(i&&i.length>e.length){const f=new Set(e);for(const o of i)if(!f.has(o))for(const l of o.points)r.get(Ft(l))?.some(u=>u.row.bridge)&&r.delete(Ft(l))}const a=new Map;for(const f of r.values()){if(f.length!==2)continue;const[o,l]=f;if(o.row===l.row||!Ur(o.row,l.row)||t&&!Br(o.row,l.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];To(u(o),o.row.points[o.i],u(l))&&a.set(Ft(o.row.points[o.i]),f)}const s=new Set,c=[];for(const f of n){if(s.has(f))continue;const o=a.has(Ft(f.points[0]));if(o&&a.has(Ft(f.points.at(-1)))||t&&!o&&!a.has(Ft(f.points.at(-1))))continue;const l=[];let u=f,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),l.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const x of p){const y=d.at(-1),b=d.at(-2);y&&!Cn(y,x)||(b&&Ar(b,y,x)&&Math.hypot(x[0]-b[0],x[1]-b[1])<2e3&&d.pop(),d.push(x))}const g=a.get(Ft(p.at(-1)))?.find(x=>x.row!==u);u=g?.row,h=!!g?.i}Cn(d[0],d.at(-1))>0&&d.reverse();const m={...f.sourceRoad,points:d};if(t){if(l.length>1)for(const p of l)t.set(p,m)}else c.push(m)}if(!t){for(const f of n)s.has(f)||c.push(f.sourceRoad);return c.sort((f,o)=>Cn(f.points[0],o.points[0])||Cn(f.points.at(-1),o.points.at(-1))||f.width-o.width)}}function Rr(e){if(!e.some(r=>r[8]))return new Eo;const t=new Eo(1,1,1,4,1,4),i=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let r=0;r<i.count;r++){const a=i.getX(r),s=i.getZ(r),c=Math.max(Math.abs(a),Math.abs(s));if(!c)continue;const f=Math.hypot(a,s);i.setX(r,c*a/f),i.setZ(r,c*s/f),n.getY(r)||n.setXYZ(r,a/f,0,s/f)}return t.morphAttributes.position=[i],t.morphAttributes.normal=[n],t}function zs(e,t,{e:i,s:n}){const r=i.dx*t.dz-i.dz*t.dx,a=Math.min(t.half,i.r*.88)*Math.abs(r),s=e.get(i.line)||[];for(const c of[-1,1]){const f=n+c*i.r/r,o=Math.min(1.5,.38*i.r);f<-o||f>t.length+o||s.push({c:t,side:c,at:f,half:a})}s.length&&e.set(i.line,s)}function Ir(e,t,i,n){if(!t?.length)return[];const{a:r,b:a,normalA:s,normalB:c,side:f,width:o}=e,l=[(r[1]-a[1])/n,(a[0]-r[0])/n],u=(b,w=l)=>b.map((M,z)=>M-f*(o/2+.15)*w[z]),h=u(r,s),d=u(a,c),[m,p]=i(h),[g,x]=i(d),y=[];for(const b of t){if(b.side!==f)continue;const{c:w,at:M,half:z}=b,S=(g-m)*w.dz-(x-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(g-m,x-p)||Math.abs(S)<.01)continue;const v=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(g-m)*v)*w.dx+(p-w.z+(x-p)*v)*w.dz;if(Math.abs(k-M)>1.6)continue;const C=v*n,j=z*n/Math.abs(S);if(C+j+1.2<0||C-j-1.2>n)continue;const U=h.map((P,N)=>P+(d[N]-P)*v),A=(d[0]-h[0])/n,D=(d[1]-h[1])/n;y.push({lo:C-j,hi:C+j,point:U,tx:A,tz:D})}return y}function Fr(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:n,hi:r,point:a,tx:s,tz:c})=>{if(t<=n-1.2||t>=r+1.2)return!1;const f=Math.hypot(s,c);for(let o=1;o<e.points.length;o++){const[l,u]=e.points[o-1],h=e.points[o][0]-l,d=e.points[o][1]-u,m=h*c-d*s;if(!m||Math.abs(m)<.5*f*Math.hypot(h,d))continue;const p=((a[0]-l)*c-(a[1]-u)*s)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const g=((a[0]-l)*d-(a[1]-u)*h)/m;if(Math.abs(g)<=(r-n)/2)return!0}return!1})}function _r(e,t){const i=[];for(const{lo:r,hi:a}of e)for(const s of[r-1.2,r,a,a+1.2])s>.001&&s<t-.001&&i.push(s);function n(r){let a=0;for(const{lo:s,hi:c}of e)a=Math.max(a,1-Math.max(s-r,r-c,0)/1.2);return a}return{rows:i,depth:n}}const De=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Er=new Set(["school","university","kindergarten","college"]),Lr=new Set(["civic","government","public","hospital","train_station"]),Vr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Cs=new Set(["greenhouse","glasshouse"]),As=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),js=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Us=new Set(["retail","supermarket","commercial","office","hotel"]),Oo=new Set(["factory","industrial","manufacture"]),Go=new Set(["warehouse","hangar","shed"]);function Ps(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let i=0,n=e.length-1;i<e.length;n=i++)t=Math.max(t,Math.hypot(e[i][0]-e[n][0],e[i][1]-e[n][1]));return{area:Math.abs(zt(e))/2,span:t}}function Bs(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const i=e.industrialZones||[];let n=0,r=0,a=0,s=0,c=e.shops?.length||0,f=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:m,span:p}=Ps(h?.points),g=Number(h?.height)||0,x=Number(h?.floors||h?.levels||h?.housingFloors)||0,y=i.length>0&&Array.isArray(h?.points)&&h.points.length>0&&i.some(b=>Ge(b,h.points[0],!0)===0);(g>=16||x>=5)&&f++,h?.industrial===!0||Oo.has(d)||Go.has(d)||!h?.residential&&(y||!d&&x<=3&&(!g||g<=15)&&(p>=20&&m>=240||(x===1||!x&&g>0&&g<=9.5)&&p>=18&&m>=200))&&h?.industrial!==!1?(n++,r+=m,o+=m):Cs.has(d)||As.has(d)?(a++,o+=m):js.has(d)||h?.residential&&x>0&&x<=3?(s++,o+=m):Us.has(d)?(c++,o+=m):(h?.residential||d==="apartments")&&(o+=m)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return i.length>0&&n>=1||n>=3&&(n>=(s+c)*.35||r>=o*.4)||n>=2&&r>=1400&&c<=3&&f<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&s>=1)&&f<=2&&c<4?"rural":t.length>=3||c>0||f>0?"urban":null}function Ds(e,t,i){const n=e.points;if(!i?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const r=n.reduce(([s,c],[f,o])=>[s+f/n.length,c+o/n.length],[0,0]);if(!i.some(s=>Ge(s,r,!0)===0&&n.every(([c,f])=>Ge(s,[.8*c+.2*r[0],.8*f+.2*r[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:c}=Ps(n),f=c/s;if(s>=22&&f>=4&&f<=10&&s>=3.5*f&&n.every(([o,l],u)=>{const[h,d]=n[(u+1)%4],[m,p]=n[(u+3)%4];return Math.abs((h-o)*(m-o)+(d-l)*(p-l))<.06*c}))return De.greenhouse}return De.barn}function Nr(e,t,{kind:i,levels:n,hall:r,district:a,area:s=0,span:c=0,inIndustrialZone:f=!1,crops:o}={}){const l=De,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return l.apartment;if(Cs.has(u))return l.greenhouse;if(As.has(u))return l.barn;if(Vr.has(u))return l.religious;if(Er.has(u))return l.school;if(Lr.has(u))return l.civic;if(e.industrial===!0)return Go.has(u)?l.warehouse:Oo.has(u)?l.factory:r>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(js.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Us.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return l.other;if(e.residential)return n>=5||t>=16?l.apartment:l.house;if(!f&&n===1){const h=Ds(e,t,o);if(h)return h}if(e.industrial!==!1){if(Go.has(u))return l.warehouse;if(Oo.has(u))return l.factory;if(r>0&&n===1)return r>=32?l.warehouse:l.factory}return e.size?l.other:(f||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(c>=30||s>=420)&&n===1?l.warehouse:l.factory:a==="rural"?n===1&&c>=17&&s>=150&&e.industrial!==!1?l.warehouse:n<=2&&t<=9?l.house:n<=4?l.shop:l.other:a==="urban"?n<=8&&t<=30?l.shop:l.other:t>=6&&t<=20&&n>=2&&n<=5&&i!==5?l.shop:l.other}const Rs=new Set(["primary","secondary","tertiary"]),Is=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Tr=new Set(["asphalt","paved"]),Wr=new Set(["driveway","parking_aisle","alley"]),Or=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),io=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Pn=e=>e!=null&&!["no","false","0"].includes(String(e));function Gr(e){return e.frontage===!1?!1:(Rs.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Pn(e.bridge)&&!Pn(e.tunnel)&&!e.tracktype&&!Pn(e.ramp)&&!Pn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Is.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Ho(e,t){const i=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(i)&&i>=.8&&i<=10?i:null}function Mo(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?Ho(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Ho(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Hr(e){const t=[],i=new Set;for(const n of e.slice(0,650)){if(!n||i.has(n))continue;i.add(n);const r=n.points;if(!Array.isArray(r)||r.length<3||r.length>128||!r.every(io))continue;let a=0,s=0;for(const[o,l]of r)a+=o,s+=l;const c=Number(n.floors??n.levels??n.housingFloors)||0,f=Or.has(n.building)||c>=3||Number(n.height)>=9;t.push([a/r.length,s/r.length,f])}return t}function qr(e){const t=[];if(!Array.isArray(e))return t;for(const i of e.slice(0,300))io(i?.point)&&t.push(i.point);return t}function Xr({a:e,dx:t,dy:i,length:n},r,a){let s=0,c=0;for(const[f,o,l]of r){const u=f-e[0],h=o-e[1],d=u*t+h*i;if(d>=-30&&d<=n+30&&Math.abs(t*h-i*u)<=60){if(++s>=3)return!0;l&&c++}}return!!(s>=2&&(c>=1||a.some(([f,o])=>{const l=f-e[0],u=o-e[1],h=l*t+u*i;return h>=-25&&h<=n+25&&Math.abs(t*u-i*l)<=48})))}function Yr({line:e,a:t,dx:i,dy:n,length:r},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Wr.has(e.service)||e.surface&&!Tr.has(e.surface)||a.length<6)return!1;let c=0,f=0,o=0;for(const[l,u,h]of a){const d=l-t[0],m=u-t[1],p=d*i+m*n,g=Math.abs(i*m-n*d);p>=-25&&p<=r+25&&g<=55&&(c++,h&&o++,p>=-18&&p<=r+18&&g<=36&&f++)}return!!(a.length>=10&&c>=6&&f>=3||c>=4&&f>=2&&(o>=2||s.some(([l,u])=>{const h=l-t[0],d=u-t[1],m=h*i+d*n;return m>=-25&&m<=r+25&&Math.abs(i*d-n*h)<=45})))}function Kr(e,t){const{line:i,a:n,dx:r,dy:a,length:s}=e;let c=0,f;for(const o of t){if(o.line===i||!(o.oneway||e.oneway)||Math.abs(o.dx*r+o.dy*a)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],h=l*r+u*a,d=h+o.length*(o.dx*r+o.dy*a),m=Math.max(0,Math.min(h,d)),p=Math.min(s,Math.max(h,d));if(p<=m)continue;const g=p-m<Math.min(4,.6*s,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((m+p)*.5-h)/(d-h),y=r*u-a*l+x*o.length*(r*o.dy-a*o.dx),b=(i.width+o.line.width)*.5;if(Math.abs(y)<b*.55||Math.abs(y)>b+10)continue;const w=y>0?1:2;if(g){const M=f;if(f={q:o,side:w,span:p-m},!M||M.side!==w||M.q.line!==o.line||M.q.index+1!==o.index||M.q.dx*o.dx+M.q.dy*o.dy<1-1e-8||Math.abs(o.dx*r+o.dy*a)<1-1e-8||M.span+p-m<s-1e-8)continue}c|=w}return c}function $r(e,t,i){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=i*r;(n<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(r):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Zr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],i=Hr(t),n=qr(e.shops),r=Bs(e)==="urban",a=[],s=[];let c=2048;const f=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!Gr(u)||!Array.isArray(u.points))continue;const h=Mo(u,1),d=Mo(u,-1),m=h!==null||d!==null;(h||d?f:o).push({line:u,explicit:m})}for(const{line:u,explicit:h}of f.concat(o).slice(0,130)){const d=Pn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&c>0&&a.length<768;m++,c--){const p=u.points[m-1],g=u.points[m];if(!io(p)||!io(g))continue;const x=g[0]-p[0],y=g[1]-p[1],b=Math.hypot(x,y);b>=.05&&a.push({line:u,explicit:h,oneway:d,index:m,a:p,b:g,dx:x/b,dy:y/b,length:b})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:h,a:d,b:m,dx:p,dy:g,explicit:x}=u,y=h.lanes>=4&&h.width>=10&&(Is.has(h.surface)||!h.surface&&r),b=Rs.has(h.roadClass)&&h.width>=5&&(y||Xr(u,i,n)),w=r&&Yr(u,i,n);if(!x&&!b&&!w)continue;const M=Kr(u,a),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||Mo(h,S)===!1)continue;const v=Ho(h,S)??z,k=S*(h.width*.5+v*.5+.15),C=([A,D])=>[A-g*k,D+p*k],j={a:C(d),b:C(m),width:v,owner:h,side:S},U=l.get(S);if(U?.line===h&&$r(U,{...u,edge:j},k),l.set(S,{...u,edge:j}),s.push(j),s.length===384)return s}}return s}const Ca=e=>Number.isFinite(e)&&Math.abs(e)<=St+.01,Jr=e=>Array.isArray(e)&&e.length===2&&Ca(e[0])&&Ca(e[1]),la=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Jr),ko=e=>la(e,3)&&Math.abs(zt(e))>2,So=(e,t)=>Array.isArray(e)?e.slice(0,t):[],ro=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),qo=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function Qr({latitude:e,longitude:t}={}){const i=[[0,-St],[0,St],[1,-St],[1,St]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,r=2**14,a=2*Math.PI*6378137*Math.cos(n)/r,s=(t+180)*r/360,c=(1-Math.asinh(Math.tan(n))/Math.PI)*r/2;i.push([0,(Math.round(s)-s)*a],[1,(c-Math.round(c))*a])}return(n,r)=>i.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(r[a]-s)<.05)}function eo(e,t,i,n){const r=ro(t,i);if(r<2)return!1;const a=(i[0]-t[0])/r,s=(i[1]-t[1])/r,c=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,f=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=c(e.a),l=c(e.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=r+1.5&&Math.abs(o-l)>=.96*ro(e.a,e.b)&&Math.max(Math.abs(f(e.a)),Math.abs(f(e.b)))<=n}function el(e,t,i,n){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const c=qo(s.a,s.b,.5);for(const f of i){const o=f.points;if(a-=o.length,a<0)return;if(f.holes?.length||!o.some((h,d)=>{const m=o[(d+1)%o.length];return!n(h,m)&&eo(s,h,m,8)}))continue;const l=Ge(f,c,!0);if(l<.25||l>64)continue;r.every(h=>!la(h?.points,2)||(a-=h.points.length,a<0)?!1:Ge(h,c,!1)>(Math.sqrt(l)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function tl(e){const t=[],i=Qr(e?.origin||{}),n=new Set;let r=1600;function a(o,l,u,h=!1,d,m=!1,p=!1){const g=ro(o,l);if(g<.5||g>r||t.length>=160||i(o,l))return;const x=[o,l].map(y=>y.map(b=>Math.round(b*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),r-=g,t.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of So(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!la(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],h=o.points[l];if(i(u,h)||t.some(d=>eo(d,u,h,1.6)||eo({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=So(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!ko(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(zt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return el(e,t,s,i),t;const c=t.filter(o=>["wall","fence"].includes(o.kind));let f=5e5;for(const o of So(e.estates,20)){if(!ko(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(ko))continue;const h=u.reduce((m,p)=>m+p.length,l.length),d=m=>(f-=h,f>=0&&Ge(o,m,!0)===0);if(!s.some(m=>m.points.every(d))){if(f<0)break;continue}for(let m=0;m<l.length;m++){const p=l[m],g=l[(m+1)%l.length],x=ro(p,g);if(i(p,g))continue;for(const v of c)!v.residential&&eo(v,p,g,1.5)&&(v.residential=!0);if(x<6||t.length>=160||r<.5)continue;const y=(g[0]-p[0])/x,b=(g[1]-p[1])/x,w=v=>(v[0]-p[0])*y+(v[1]-p[1])*b,M=v=>Math.abs((v[0]-p[0])*b-(v[1]-p[1])*y)<1.5;if(t.some(v=>M(v.a)&&M(v.b)&&Math.min(w(v.a),w(v.b))<x&&Math.max(w(v.a),w(v.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let v=0;v<z&&(a(qo(p,g,v/z+S),qo(p,g,(v+1)/z-S),"hedge",!0),!(t.length>=160||r<.5));v++);}}return t}const nl=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Aa=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ja=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function ol(e,t,i,n,r,a){const s=a*a;for(const c of e){const f=c.b[0]-c.a[0],o=c.b[1]-c.a[1],l=Math.hypot(f,o);if(l<.4||Math.abs((f*n+o*r)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-c.a[0])*f+(i-c.a[1])*o)/(l*l))),h=c.a[0]+f*u-t,d=c.a[1]+o*u-i;if(h*h+d*d<=s)return!0}return!1}function al(e,t,i,n,r){for(const a of e){if(a.owner!==t||a.side!==i)continue;const s=a.b[0]-a.a[0],c=a.b[1]-a.a[1],f=s*s+c*c;if(f<.01)continue;const o=((n-a.a[0])*s+(r-a.a[1])*c)/f;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function sl(e,t,i=[],n=[]){const r=t?.elevation;if(typeof r!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const c of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!c||c.bridge||c.tunnel||!nl.has(c.roadClass)||Aa.has(c.highway)||Aa.has(c.subclass))continue;const f=Number(c.width);if(!Number.isFinite(f)||f<3.5||f>40||!Array.isArray(c.points)||c.points.length<2)continue;const o=f*.5;for(let l=1;l<c.points.length&&a.length<96&&s>=4;l++){const u=c.points[l-1],h=c.points[l];if(!ja(u)||!ja(h))continue;const d=h[0]-u[0],m=h[1]-u[1],p=Math.hypot(d,m);if(p<3.5)continue;const g=d/p,x=m/p,y=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const w=-x*b,M=g*b,z=[];for(let S=0;S<y;S++){const v=S/y,k=(S+1)/y,C=(v+k)*.5,j=u[0]+d*C,U=u[1]+m*C;if(Math.max(Math.abs(j),Math.abs(U))>St-4)continue;const A=al(i,c,b,j,U),D=r(j+w*o,U+M*o),P=r(j+w*(o+A+4.5),U+M*(o+A+4.5)),N=r(j+w*(o+A+9),U+M*(o+A+9));if(![D,P,N].every(Number.isFinite))continue;const W=N-D,L=P-D;let E=null,F=0,X=0;if(W>=2&&L>=.65?(E="retaining",F=o+(A>0?A+.42:.52),X=Math.min(4.2,Math.max(2,Math.round(W*10)/10))):W<=-2&&L<=-.65&&A===0&&(E="guardrail",F=o+.36,X=.83),!E)continue;const J=j+w*F,de=U+M*F;if(ol(n,J,de,g,x,2.4))continue;const ue=z[z.length-1];ue&&ue.kind===E&&Math.abs(ue.offsetDist-F)<.35&&Math.abs(ue.t1-v)<1e-6?(ue.t1=k,ue.height=Math.max(ue.height,X)):z.push({t0:v,t1:k,kind:E,offsetDist:F,height:X})}for(const S of z){if(a.length>=96||s<4)break;const v=(S.t1-S.t0)*p;if(v<4)continue;const k=Math.min(v,s),C=S.t0+k/p,j=[u[0]+d*S.t0+w*S.offsetDist,u[1]+m*S.t0+M*S.offsetDist],U=[u[0]+d*C+w*S.offsetDist,u[1]+m*C+M*S.offsetDist];s-=k,a.push({a:j,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:c})}}}}return a}function Fs(e,t,i,n,r=[0,0],a,s=null){const c=Zr(e),f=tl(e),o=[],l=s?sl(e,s,c,f):[];if(!c.length&&!f.length&&!l.length)return o;const u=(v,k)=>v&&v[0]*v[0]+v[1]*v[1]>4/3?Math.hypot(...v)*(k/2+.15):0,h=c.reduce((v,k)=>Math.max(v,k.width*.5+.75,u(k.normalA,k.width),u(k.normalB,k.width)),2),d=new Map,m=v=>Math.floor(v/14),p=e.full||e;let g=42e3,x=12e5;function y(v,k,C=!1,j=!1,U=!1,A=!1){const D=v.points;if(!D?.length)return;let P=1/0,N=1/0,W=-1/0,L=-1/0;for(const[X,J]of D)P=Math.min(P,X),W=Math.max(W,X),N=Math.min(N,J),L=Math.max(L,J);const E=k+h,F={row:v,r:k,closed:C,gate:j,building:U,road:A,cost:D.length+(v.holes||[]).reduce((X,J)=>X+J.length,0)};for(let X=m(P-E);X<=m(W+E);X++)for(let J=m(N-E);J<=m(L+E);J++){if(--g<0)return;const de=X*100+J;d.has(de)||d.set(de,[]),d.get(de).push(F)}}for(const v of p.roads||[])v.bridge||y(v,Math.min(20,v.width/2||2.5)+.33,!1,!1,!1,!0);for(const v of p.buildings||[])y(v,.32,!0,!1,!0);for(const v of e.extra||[])y(v,.32,!0,!1,!0);for(const v of p.land||[])["water","beach"].includes(v.kind)&&y(v,.3,!0);for(const v of e.gates||[])y({points:[v]},2.5,!1,!0);const b=new Set;for(const v of e.roads||[])!v.bridge&&Ge(v,r,!1)<(v.width/2)**2&&b.add(v);const w=(v,k,C,j,U,A=!1,D="walk",P=k)=>{const[N,W]=t(v);if(Math.max(Math.abs(v[0]),Math.abs(v[1]))+k>St||ia(e,v)||!b.has(C)&&Math.abs(N)<i/2+k+1&&Math.abs(W)<n/2+k+1)return!1;const L=D==="guardrail"||D==="retaining";for(const{row:E,r:F,closed:X,gate:J,building:de,road:ue,cost:le}of d.get(m(v[0])*100+m(v[1]))||[]){if(E===C||J&&D==="walk"||A&&de)continue;if((x-=le)<0)return!1;const Me=J?(E.points[0][0]-v[0])**2+(E.points[0][1]-v[1])**2:Ge(E,v,X),ye=L&&ue?Math.max(.5,F-.33+P+.08):F+k;if(Me<ye*ye&&!(U.length&&Fr(E,j,U)))return!1}return!0},M=(v,k,C,j,U,A,D,P)=>{if(w(v,k,A,D,P))return C;if(!w(v,k,A,D,P,!0))return 0;const N=v[0]-j*(C*.5+.15),W=v[1]-U*(C*.5+.15),L=(d.get(m(v[0])*100+m(v[1]))||[]).filter(F=>F.building);for(const F of L)if((x-=F.cost)<0||Ge(F.row,[N,W],!0)<.22*.22)return 0;const E=[C,1.5,1.15,.85].filter((F,X,J)=>F<=C&&(X===0||J[X-1]-F>.05));e:for(const F of E){const X=(F+.15)*.5,J=N+j*X,de=W+U*X;for(const ue of L){if((x-=ue.cost)<0)return 0;if(Ge(ue.row,[J,de],!0)<(X+.12)**2)continue e}return F}return 0};let z=9e3;function S(v){const{a:k,b:C,owner:j,kind:U="walk",residential:A,side:D,normalA:P,normalB:N}=v,W=v.width??(U==="hedge"?.76:A?.5:.24),L=C[0]-k[0],E=C[1]-k[1],F=Math.hypot(L,E);if(!(F>.05))return;const X=Math.ceil(F/1.25),J=_=>[k[0]+L*_/X,k[1]+E*_/X],de=U==="walk"?-E/F*(D||1):0,ue=U==="walk"?L/F*(D||1):0,le=U==="walk"&&j?Ir(v,a?.get(j),t,F):[],Me=Math.hypot(W/2,F/(2*X)),ye=u(P,W),ce=u(N,W),Pe=ye&&!w(k,ye,j,0,le,!1,U,W/2),ie=ce&&!w(C,ce,j,F,le,!1,U,W/2);let G=-1,re=W;for(let _=0;_<=X;_++){if(--z<0||x<0||g<0||o.length>=420)return;const O=_<X&&!(_===0&&Pe)&&!(_===X-1&&ie)?U==="walk"?M(J(_+.5),Me,W,de,ue,j,(_+.5)*F/X,le):w(J(_+.5),Me,j,(_+.5)*F/X,le,!1,U,W/2)?W:0:0;if(O>0)G<0?(G=_,re=O):O<re&&(re=O);else if(G>=0){if((_-G)*F/X>=Math.min(F,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const ve={a:J(G),b:J(_),kind:U,width:W,...v.height!=null?{height:v.height}:{},...v.agri?{agri:!0}:{},...v.stone?{stone:!0}:{},residential:A,side:D,dropA:G>0,dropB:_<X,...U==="walk"&&re<W-1e-6?{backLimit:re-W*.5}:{},normalA:G===0?P:null,normalB:_===X?N:null},Be=G*F/X;if(le.length&&(ve.bands=le.filter(Ce=>Ce.hi+1.2>Be&&Ce.lo-1.2<_*F/X).map(Ce=>({lo:Ce.lo-Be,hi:Ce.hi-Be}))),U==="walk"&&(ve.normalA||ve.normalB)){const Ce=$=>$?(L*$[0]+E*$[1])/F:0,ke=D*(Ce(ve.normalB)-Ce(ve.normalA)),ze=(_-G)*F/X,Ie=ve.backLimit??W/2;ze+Math.min((-W/2-.15)*ke,Ie*ke)>.001?o.push(ve):ke<0&&ve.dropA!==ve.dropB&&!ve.bands?.length&&(ve.backLimit=Math.min(Ie,(ze-.02)/-ke),o.push(ve))}else o.push(ve)}G=-1,re=W}}}for(const v of c)S(v);for(const{a:v,b:k,width:C}of o)y({points:[v,k]},C/2);for(const v of f)S(v);for(const v of l)S(v);return o}const zo=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Ua(e,t){const i=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let c=0;for(let f=1;f<a.points.length;f++){const[o,l]=a.points[f-1],[u,h]=a.points[f],d=Math.hypot(u-o,h-l);d<.01||(i.push({line:a,x:o,z:l,u,v:h,start:c,length:d,r:s,dx:(u-o)/d,dz:(h-l)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(l,h)-s,high:Math.max(l,h)+s}),c+=d)}}function r(a,s,c,f,o){const l=a.r>=zo(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(c.r+a.r*o+.55)/f,d=Math.min(18,h);let m=u-d,p=u+d;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([m,p]),t.set(a.line,x)}if(!l)return;const g=n.get(a.line)||[];if(h>18){let x=Math.max(-s,-h),y=Math.min(a.length-s,h);const b=a.dx*c.dx+a.dz*c.dz;if(Math.abs(b)>1e-8){const w=(a.x+s*a.dx-c.x)*c.dx+(a.z+s*a.dz-c.z)*c.dz,M=a.r*f+.55,z=(-M-w)/b,S=(c.length+M-w)/b,v=(-.55-w)*b,k=(c.length+.55-w)*b,C=(c.r+.55)*f;x=Math.max(x,Math.min(z,S),Math.min(v,k)-C),y=Math.min(y,Math.max(z,S),Math.max(v,k)+C)}y>x&&(m=Math.min(m,a.start+s+x),p=Math.max(p,a.start+s+y))}g.push([m,p]),n.set(a.line,g)}i.sort((a,s)=>a.left-s.left);for(let a=0;a<i.length;a++){const s=i[a];for(let c=a+1;c<i.length&&i[c].left<=s.right;c++){const f=i[c];if(s.line===f.line||s.high<f.low||s.low>f.high||s.r<zo(s.line)&&f.r<zo(f.line)&&!t||s.line.bridge===!0!=(f.line.bridge===!0))continue;const o=s.dx*f.dz-s.dz*f.dx,l=Math.abs(o);if(l<.14)continue;const u=f.x-s.x,h=f.z-s.z,d=(u*f.dz-h*f.dx)/o,m=(u*s.dz-h*s.dx)/o,p=f.r+(s.line.roadClass&&f.line.roadClass?1.2:0),g=s.r+(s.line.roadClass&&f.line.roadClass?1.2:0);if(d<-p||d>s.length+p||m<-g||m>f.length+g)continue;const x=Math.abs(s.dx*f.dx+s.dz*f.dz);r(s,d,f,l,x),r(f,m,s,l,x)}}for(const a of n.values())a.sort((s,c)=>s[0]-c[0]);return n}const Xo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),il=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function rl(e,t){if(!Array.isArray(e)||e.length<2)return e;const i=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||Xo.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let c=1;c<a.points.length;c++){const[f,o]=a.points[c-1],[l,u]=a.points[c],h=Math.hypot(l-f,u-o);h<.05||i.push({line:a,x:f,y:o,dx:(l-f)/h,dy:(u-o)/h,len:h,r:s})}}if(!i.length)return e;let n=!1;const r=e.map(a=>{const s=a?.points,c=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Xo.has(a.roadClass)||!(c>=1.25)||!Array.isArray(s)||s.length<2)return a;let f=null;for(const l of[0,s.length-1]){const u=s[l],h=s[l===0?1:l-1],d=u[0]-h[0],m=u[1]-h[1],p=Math.hypot(d,m);if(p<.05)continue;const g=d/p,x=m/p;let y=!1,b=null,w=1/0;for(const M of i){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,v=M.y+M.dy*z,k=Math.hypot(S-u[0],v-u[1]);if(k<=.05){y=!0;break}if(k>M.r+1.8)continue;const C=g*M.dy-x*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],A=M.y-u[1],D=(U*M.dy-A*M.dx)/C,P=(U*x-A*g)/C,N=M.r+Math.max(2.4,c*.8);if(D<=0||D>N||P<-.8||P>M.len+.8)continue;const W=Math.max(0,Math.min(M.len,P)),L=D+Math.abs(P-W);L<w&&(w=L,b=[M.x+M.dx*W,M.y+M.dy*W])}!y&&b&&(f??=s.map(M=>[M[0],M[1]]),f[l]=b)}if(!f)return a;n=!0;const o={...a,points:f};return t?.set(a,o),o});return n?r:e}function ll(e,t){if(!Array.isArray(e)||e.length<2)return[];const i=[];for(const c of e){const f=(c?.width||0)/2;if(!c?.roadClass||c.bridge===!0||Xo.has(c.roadClass)||il.has(c.surface)||/^grade[2-5]$/.test(c.tracktype)||!(f>=1.5)||!Array.isArray(c.points)||c.points.length<2)continue;const o=c.points.map(t);for(let l=1;l<o.length;l++){const[u,h]=o[l-1],[d,m]=o[l],p=Math.hypot(d-u,m-h);p>=1.2&&i.push({line:c,x:u,z:h,u:d,v:m,len:p,r:f,dx:(d-u)/p,dz:(m-h)/p})}}if(i.length<2)return[];const n=new Map,r=72;let a=null;for(let c=0;c<i.length;c++){const f=i[c];for(let o=c+1;o<i.length;o++){const l=i[o];if(f.line===l.line)continue;const u=f.dx*l.dz-f.dz*l.dx;if(Math.abs(u)<.32)continue;const d=l.x-f.x,m=l.z-f.z,p=(d*l.dz-m*l.dx)/u,g=(d*f.dz-m*f.dx)/u;if(p<-l.r*.6||p>f.len+l.r*.6||g<-f.r*.6||g>l.len+f.r*.6)continue;const x=f.x+f.dx*Math.max(0,Math.min(f.len,p)),y=f.z+f.dz*Math.max(0,Math.min(f.len,p)),b=x*x+y*y;if(a&&b>a.distance)continue;const w=Math.round(x*2)+":"+Math.round(y*2);let M=n.get(w);const z=[];if(p>1.4&&z.push({line:f.line,dx:-f.dx,dz:-f.dz,r:f.r,avail:p}),f.len-p>1.4&&z.push({line:f.line,dx:f.dx,dz:f.dz,r:f.r,avail:f.len-p}),g>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:g}),l.len-g>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-g}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,v)=>S.ang-v.ang);for(let S=0;S<z.length;S++){const v=z[S],k=z[(S+1)%z.length];if(v.line===k.line)continue;let C=k.ang-v.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const j=Math.round(v.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(j))continue;const U=Math.sin(C),A=Math.cos(C),D=(k.r+v.r*A)/U,P=(v.r+k.r*A)/U,N=Math.min(4.6,Math.max(1.8,Math.min(v.r,k.r)*.9)),W=N/Math.tan(C/2);if(D+W>v.avail+1.2||P+W>k.avail+1.2)continue;if(!M&&(M={centre:w,distance:b,corners:new Map},n.set(w,M),n.size>r&&(n.delete(a.centre),a=null),n.size===r))for(const O of n.values())(!a||O.distance>a.distance)&&(a=O);const L=[-v.dz,v.dx],E=x+v.dx*D+L[0]*v.r,F=y+v.dz*D+L[1]*v.r,X=E+v.dx*W,J=F+v.dz*W,de=E+k.dx*W,ue=F+k.dz*W,le=X+L[0]*N,Me=J+L[1]*N,ye=Math.atan2(J-Me,X-le);let ce=Math.atan2(ue-Me,de-le)-ye;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const Pe=4,ie=[];for(let O=0;O<=Pe;O++){const ve=ye+ce*O/Pe;ie.push([le+Math.cos(ve)*N,Me+Math.sin(ve)*N])}const G=E+(x-E)*.12,re=F+(y-F)*.12,_=v.r<=k.r?v.line:k.line,he=[];for(let O=0;O<Pe;O++)he.push([[G,.1192,re],[ie[O][0],.1192,ie[O][1]],[ie[O+1][0],.1192,ie[O+1][1]]]);M.corners.set(j,{line:_,tris:he})}}}}const s=[];for(const c of[...n.values()].sort((f,o)=>f.distance-o.distance))if(s.length+c.corners.size<=r&&s.push(...c.corners.values()),s.length===r)break;return s}function _s(e,t,i){if(!e)return[[0,1,1]];const n=[];let r=0;for(const[a,s]of e){if(a>=t+i)break;const c=Math.max(0,(a-t)/i),f=Math.min(1,(s-t)/i);f<=r||(c>r&&n.push([r,c,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=f:n.push([Math.max(r,c),f,0]),r=f)}return r<1&&n.push([r,1,1]),n}function Es(e,t){const i=[];for(let n=1;n<e.length-1;n++){const[r,a]=e[n],s=e[n-1],c=e[n+1],f=r-s[0],o=a-s[1],l=c[0]-r,u=c[1]-a,h=Math.hypot(f,o),d=Math.hypot(l,u);if(Math.min(h,d)<.01)continue;const m=1+(f*l+o*u)/(h*d);m<.5||t*Math.abs(f*u-o*l)/(h*d*m)>.45*Math.min(h,d)||(i[n]=[(o/h+u/d)/m,-(f/h+l/d)/m])}return i}const cl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ls(e,t,i){const n=e.points;if(e.bridge||!cl.has(e.roadClass)||n.length<3||i.left<4)return e;const r=e.width,a=r/2;if(!(r>=3&&r<=40))return e;const s=[n[0]];let c=0;for(let f=1;f<n.length-1;f++){const o=n[f],[l,u]=o,h=l-n[f-1][0],d=u-n[f-1][1],m=n[f+1][0]-l,p=n[f+1][1]-u,g=Math.hypot(h,d),x=Math.hypot(m,p);c+=g;const y=Math.atan2(h*p-d*m,h*m+d*p),b=Math.abs(y);if(b<.045||b>1.96||Math.min(g,x)<.85){s.push(o);continue}const w=Math.tan(b/2),M=Math.min(Math.max(13,r*3.1),.43*Math.min(g,x)/w,Math.min(3.4,r*.29)/(1-Math.cos(b/2))),z=M*w,S=Math.max(3,Math.ceil(b/.063));if(M<a+3.2||S>i.left||t?.some(([A,D])=>A<c+z&&D>c-z)){s.push(o);continue}const v=h/g,k=d/g,C=Math.sign(y),j=l-v*z,U=u-k*z;s.push([j,U]);for(let A=1;A<S;A++){const D=b*A/S,P=M*Math.sin(D),N=C*M*(1-Math.cos(D));s.push([j+v*P-k*N,U+k*P+v*N])}s.push([l+z*m/x,u+z*p/x]),i.left-=S}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function Yo(e){const t=Dr(e),i=new Map,n=rl(t.roads,i),r=n===t.roads?t:{...t,roads:n},a=new Map,s=Ua(r.roads,a),c={left:640},f=r.roads.map((l,u)=>{const h=Ls(l,a.get(l),c);return h!==l&&i.set(t.roads[u],h),h});if(!i.size)return{visual:t,junctions:s};const o={...t,roads:f};return t.full&&(o.full={...t.full,roads:t.full.roads.map(l=>i.get(l)||l)}),{visual:o,junctions:Ua(f)}}const qt=1024,ht=qt/2;let fl,ul;function Pa(e=!1){const t=new Uint8Array(qt*qt*4);let i=3417;const n=()=>(i=i*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let c=function(l,u,h,d,m,p){const g=Math.cos(m),x=Math.sin(m),y=Math.ceil(Math.abs(g*h)+Math.abs(x*d)),b=Math.ceil(Math.abs(x*h)+Math.abs(g*d)),w=1/(h*h),M=1/(d*d);for(let z=Math.max(4,Math.floor(u)-b);z<=Math.min(ht-5,u+b);z++){const S=z-u;for(let v=Math.max(4,Math.floor(l)-y);v<=Math.min(ht-5,l+y);v++){const k=v-l,C=g*k+x*S,j=g*S-x*k;if(C*C*w+j*j*M>1||e&&p&&!a&&Math.abs(j)>d*(1-C*C*w))continue;const U=(s+z*qt+v)*4;p&&z>(a?54:88)?(t[U]=Math.min(225,e?p*(j>0?1.18:.71):Math.max(t[U],p*(j>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},f=function(l,u,h,d,m,p){const g=Math.cos(h)*d,x=Math.sin(h)*d;if(c(l+g*.5,u+x*.5,d*.56,m,h,0),l+=g,u+=x,p>0){const y=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let b=-1;b<=1;b++){const w=h+y+b*(.48+n()*.6),M=b===0?.75+n()*.12:.55+n()*.24;f(l-b*b*g*.19,u-b*b*x*.19,w,d*M,m*.7,p-1)}}if(p<=2){const y=76+n()*66+.035*u;for(let b=0;b<(p?9:19);b++){const w=n()*6.283,M=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;c(l+Math.cos(w)*M,u+Math.sin(w)*M,z,z*(.34+.28*n()),w+n()*.8,y*(.58+n()*.58))}}},o=function(l,u,h,d,m,p){const g=Math.cos(h)*d,x=Math.sin(h)*d;c(l+g*.5,u+x*.5,d*.55,m,h,0);const y=l+g,b=u+x;if(p>0){const w=p>=3?3:2;for(let M=0;M<w;M++){const z=(M+.35)/w,S=l+g*z,v=u+x*z;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,v,C,d*(.54-.12*z)*(1+.18*n()),m*.66,p-1)}}o(y,b,h+(n()-.5)*.16,d*(.64+.1*n()),m*.72,p-1)}if(p<=2){const w=68+n()*58+.032*b,M=p?14:26;for(let z=0;z<M;z++){const S=h+(n()-.5)*2.35,v=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;c(y+Math.cos(S)*v,b+Math.sin(S)*v,k,k*(.14+.09*n()),S,w*(.54+n()*.54))}}};const a=r>=2,s=ht*((r&1)+(r>>1)*qt);if(e){let l=function(u,h,d,m,p){const g=Math.cos(d)*m,x=Math.sin(d)*m;if(c(u+g*.5,h+x*.5,m*.53,.9+p*1.1,d,0),p)for(let y=-1;y<=1;y++){const b=y===0?1:.54+.36*n(),w=y*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-d);l(u+g*b,h+x*b,d+w,m*(y===0?.78:.63+.15*n()),p-1)}else{const y=85+n()*100,b=a?32:11;for(let w=0;w<b;w++){const M=w/b,z=d+(w%2?1:-1)*(.45+.86*n()),S=a?13+17*n():10+11*n(),v=u+g*M+Math.cos(z)*S*.84,k=h+x*M+Math.sin(z)*S*.84;c(v,k,S,S*(a?.14:.38+.19*n()),z,y*(.65+.58*n()))}}};l(256,5,Math.PI*.5,125,4);for(const u of[-1,1])l(256,80,1.57+u*.85,108,3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{f(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])f(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!e){const l=new Float32Array(ht*ht);for(const u of[51,22,9,4]){const h=Math.ceil(ht/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<ht;p++){const g=p/u,x=g%1;for(let y=0;y<ht;y++){const b=y/u,w=b%1,M=Math.floor(b)+Math.floor(g)*h;l[p*ht+y]+=m*((1-x)*((1-w)*d[M]+w*d[M+1])+x*((1-w)*d[M+h]+w*d[M+h+1]))}}}for(let u=0;u<ht;u++)for(let h=0;h<ht;h++){const d=(s+u*qt+h)*4;if(!t[d+2])continue;const m=l[u*ht+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+m*1.75)),m<-51&&(t[d+2]=0)}}}return t}function Vs(e=!1){const t=e?ul??=Pa(!0):fl??=Pa(),i=new bn(t,qt,qt);return i.generateMipmaps=!0,i.minFilter=on,i.magFilter=Tt,i.needsUpdate=!0,i}const hl=new _e(7231815),dl=new _e(7886916),pl=[4877107,5798203,4152878,5337399].map(e=>new _e(e)),ml=[3694395,4549955,3167542].map(e=>new _e(e)),Co=2*Math.PI,Ko=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function gl(e,t,i,n,r,a,s,c=0,f=null){const{pos:o,rgb:l,norm:u,uv:h,index:d}=e;let m=1021+((r+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=f===!0||p()<(s?.46:.24)&&f!==!1,x=g?ml:pl,y=x[Math.floor(p()*x.length)],b=g?dl:hl,w=n*(g?3.35+.75*p():2.78+.82*p()),M=a+Co*p();e.shadows.push({x:t,z:i,r:n,h:w,evergreen:g});function z(C,j,U,A,D,P,N,W,L,E,F){return o.push(t+C,c+j,i+U),u.push(A,D,P),l.push(N.r*W,N.g*W,N.b*W),h.push(L,E,F),o.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const v=o.length/3,k=g?w*.82:w*.68;for(let C=0;C<6;C++){const j=M+C*Co/6,U=Math.cos(j),A=Math.sin(j);z(.072*n*U,0,.072*n*A,U,0,A,b,.52,C,0,-1),z((g?.018:.022)*n*U,k,(g?.018:.022)*n*A,U,0,A,b,.82,C,k,-1);const D=v+C*2,P=v+(C+1)%6*2;d.push(D,D+1,P,D+1,P+1,P)}for(let C=0;C<10;C++){const j=M+2.39996*C,U=Math.cos(j),A=Math.sin(j),D=C/9,P=g?w*(.18+.54*D):w*(.245+.21*D),N=g?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),W=n*Math.sqrt(Math.max(.04,1-N*N))*(g?.62*(1-.42*D):.92),L=g?Math.min(w*1.02,P+w*(.28-.08*D)+.06*w*(p()-.5)):w*(.7+.31*D+.19*(p()-.5)),E=n*N;if(C<5){const J=o.length/3;for(let de=0;de<3;de++){const ue=j+Co*de/3,le=Math.cos(ue),Me=Math.sin(ue);z(n*.042*le,P,n*.042*Me,le,0,Me,b,.66,de,P,-1)}z(U*E*.72,P+(L-P)*.72,A*E*.72,U,0,A,b,.72,1,L,-1),d.push(J,J+1,J+3,J+1,J+2,J+3,J+2,J,J+3)}const F=(g?2:0)+Math.floor(p()*2),X=(s?.78:.86)*(.72+.28*p());S(o.length/3);for(const[J,de]of[[-1,0],[1,0],[1,1],[-1,1]]){const ue=g&&de>0?.52:1,le=U*E*de-A*W*J*ue,Me=A*E*de+U*W*J*ue,ye=(F%2+.5+.496*J)*.5,ce=(Math.floor(F/2)+.004+.992*de)*.5,Pe=Math.min(.92,X*(.34+.48*de+.12*D));z(le,P+(L-P)*de,Me,U*.82-A*J,-.12+.78*de,A*.82+U*J,y,Pe,ye,ce,g?1:0)}}}const Ao=new Map;function vl(e,t){let i=Ao.get(t);i||(i={texture:Vs(t),users:0},Ao.set(t,i)),i.users++;function n(){e.removeEventListener("dispose",n),--i.users===0&&(Ao.delete(t),i.texture.dispose())}return e.addEventListener("dispose",n),i.texture}function $o(e,t,i,n,r=null){if(!i.pos.length)return;const a=new At;for(const[o,l]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))a.setAttribute(o,new Ke(l,3));a.setIndex(i.index);const s=new tn({side:an,vertexColors:!0}),c=vl(s,!!r);s.customProgramCacheKey=()=>"map-tree-sprays-v4-"+r,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:c},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const f=new mt(a,s);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(f)}function xl(e,t=!1){const i=Ko();let n=e?20117:8581;const r=()=>(n=n*16807%2147483647)/2147483647,a=new _e(e?8410428:7496020),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(g=>new _e(g)),c=Math.PI*2,f=e?3.08:2.68;function o([g,x,y],b,w,M,z,S,v,k,C){const j=1/Math.max(1,Math.hypot(g,y));return i.pos.push(g*j,Math.min(f,x),y*j),i.norm.push(b,w,M),i.rgb.push(z.r*S,z.g*S,z.b*S),i.uv.push(v,k,C),i.pos.length/3-1}function l([g,x,y],b,w,M){return[g+Math.cos(b)*w,x+M,y+Math.sin(b)*w]}function u(g,x,y,b,w=4){const M=Math.atan2(x[2]-g[2],x[0]-g[0]),z=Math.atan2(Math.hypot(x[2]-g[2],x[0]-g[0]),x[1]-g[1]),S=i.pos.length/3;for(let v=0;v<w;v++){const k=c*v/w,C=Math.cos(k),j=Math.sin(k),U=C*Math.cos(z)*Math.cos(M)-j*Math.sin(M),A=C*Math.cos(z)*Math.sin(M)+j*Math.cos(M),D=-C*Math.sin(z);for(const W of[g,x]){const L=W===g?y:b;o([W[0]+L*U,W[1]+L*D,W[2]+L*A],U,D,A,a,.68+W[1]*.12,v,W[1],-1)}const P=S+2*v,N=S+2*((v+1)%w);i.index.push(P,P+1,N,P+1,N+1,N)}}function h(g,x,y,b,w){const M=(e?2:0)+(r()<.5?0:1),z=s[Math.floor(r()*3)],S=f-g[1],v=l(g,x,y,Math.min(b,S*(.72+.27*r()))),k=(r()-.5)*Math.min(w*.48,Math.max(0,f-v[1])),C=i.pos.length/3;for(const[j,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const A=l(U?v:g,x+Math.PI/2,w*j,k*j),D=Math.cos(x)-Math.sin(x)*j*.74,P=Math.sin(x)+Math.cos(x)*j*.74,N=(.57+.69*A[1]/f)*(.67+.52*U);o(A,D,.23+.73*U,P,z,N,(M%2+.5+.494*j)*.5,(Math.floor(M/2)+.006+.988*U)*.5,e?1:0)}i.index.push(C,C+1,C+2,C,C+2,C+3)}const d=g=>[.038*Math.sin(g*6),g*f,.047*Math.sin(g*4)],m=e?t?18:29:t?12:16;let p=d(0);for(let g=0;g<m;g++){const x=g/(m-1),y=e?.22+.67*x:.235+.37*x,b=d(y),w=g*2.39996+.45*r(),M=U=>.065*Math.pow(1-U,.84)+.005;u(p,b,M(p[1]/f),M(y),g?5:9),p=b;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*r(),S=e?.04+.15*r():.34+.27*r()-.17*x,v=l(b,w,.49*z,S*.37),k=l(v,w+.6*(r()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);u(b,v,C,C*.68),u(v,k,C*.72,C*.28,3);const j=t||e?2:3;for(let U=0;U<j;U++){const A=w+(U%2?-1:1)*(.52+.6*r())*(U===2?.1:1),D=U===j-1?k:v,P=l(D,A,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(D,P,C*.42,.004,3);const N=.19+.24*r();h(P,A,N,e?.31+.24*r():.43+.32*r(),e?.32-.14*x:.38),(!e||!t)&&h(P,A+1.2,N*.52,e?.43:.57,e?.22:.31)}}for(let g=0;g<5;g++)h(p,g*c/5,.18,f-p[1],e?.15:.32);return i}const bl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},yl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),wl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Ml=new Set(["motorway","trunk","primary","secondary","tertiary"]),kl=new Set(["driveway","parking_aisle","alley"]);function Ns(e={}){const t=e.roadClass,i=t==="track",n=wl.has(t),r=i&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=bl[yl.get(e.surface)||(r?"loose":"plain")],c=a>=3||/^grade[2-5]$/.test(e.tracktype),f=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Ml.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||kl.has(e.service),m=a===1&&!(f>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&f<2,p=!!e.tracktype&&!o&&f<2,g=t==="service"&&f<2;let x=0;!c&&!n&&!i&&!d&&!m&&!p&&!g&&f!==1&&(f>=2?x=!o&&!u&&h>0&&h<4.5?0:f:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const y=x?u?2:1:0;return{surface:a,base:s,natural:c,track:i,walk:n,lanes:x,flow:y,centerline:x>=2&&y===1,edgeLine:x>=2&&(h>=5||o)}}function Sl(e){const{surface:t,base:i,natural:n,track:r,walk:a,lanes:s,flow:c}=Ns(e),f=new _e(i);t===0&&!e.surface&&(r||a)&&f.setHex(r?9012346:9737101);const o=n||a||r?.12:.45,l=o<.45?f.clone().multiplyScalar(.69):new _e(8948104);return{paving:f,curb:l,margin:o,info:[t,s,c,a?2:r?1:0]}}function zl(){const e=[];return{startRoad(t,i){const n=Sl(t);return e.push({first:i,info:n.info}),n},bindRoads(t){const i=t.attributes.position.count,n=new Uint8Array(i*4);for(let r=0;r<e.length;r++){const{first:a,info:s}=e[r],c=e[r+1]?.first??i;for(let f=a;f<c;f++)n.set(s,f*4)}t.setAttribute("roadInfo",new ls(n,4)),e.length=0}}}const Cl=`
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
`,Al=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],jl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Ul(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=Al.filter(o=>o[1].test(t));if(i.length!==1)return;const[n,,r,a,s,c,f]=i[0];return{id:n,shell:r,accent:a,roof:s,stripe:c,signHeight:f,rise:1,...jl.get(t)}}function lo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Pl(e,t,i){const n=new Map;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,c]=e[a],f=e[r][0]-s,o=e[r][1]-c,l=Math.hypot(f,o),u=lo(l);if(u<6||u>=16||Math.abs(f*t+o*i)>=l*.4)continue;const h=Math.sign(f*i-o*t),d=h*((s+f*.5)*t+(c+o*.5)*i)+l*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i:r})}return new Set([...n.values()].map(r=>r.i))}const Bl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Dl=[8424592,9606806,7572872,8750981,9605258],pt=e=>e-Math.floor(e),Ba=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Da=[11779783,14209472,5600922,10661817,6587043],Rl=[4023178,5858672,8359062,4287326],Il=[9656905,8281418,10252884],Fl=[14275267,13353131,13816524],_l=[4936024,8277308,4152954,7107191],El=[12696496,11183257,7764865,9335139,11906721],Ll=[7830913,8685704,7173241],Vl=[13813942,13221545,10841435],Nl=[6187891,7886410],Tl=[9195843,8214346,12170151],Wl=[4935767,7030846],Ol=[13025975,11647681,10331821],Gl=[4023174,4287317,8014911];function Hl(e,t,i,n,r=!1){if(r)return{shell:i,roof:n};const a=c=>c[Math.min(c.length-1,Math.floor(pt(t*17.31)*c.length))],s=c=>c[Math.min(c.length-1,Math.floor(pt(t*11.73)*c.length))];if(e===De.factory||e===De.warehouse){const c=e===De.warehouse?Math.floor(pt(t*13.7)*4):Math.floor(pt(t*17.31)*Da.length);return{shell:Da[c],roof:s(Rl)}}if(e===De.house){const c=pt(t*3.7)<.52;return{shell:a(c?Il:Fl),roof:s(_l)}}return e===De.shop?{shell:a(El),roof:s(Ll)}:e===De.school?{shell:a(Vl),roof:s(Nl)}:e===De.religious?{shell:a(Tl),roof:s(Wl)}:e===De.greenhouse?{shell:13293272,roof:12372686}:e===De.barn?{shell:a(Ol),roof:s(Gl)}:e===De.civic?{shell:a([12894391,11843772,12365730]),roof:s([7239808,8159877])}:{shell:i,roof:n}}const Zo=1e-9,Ts=e=>e>=17-Zo;function ql(e,t,i,n,r,a){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!Ts(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,c=-1/0,f=1/0,o=-1/0;for(const[h,d]of e){const m=h*r+d*a,p=d*r-h*a;s=Math.min(s,m),c=Math.max(c,m),f=Math.min(f,p),o=Math.max(o,p)}const l=c-s,u=o-f;return u>=8-Zo&&n>=l*.85-Zo&&Math.abs(zt(e))>=1.8*l*u?n:0}function Xl(e,t,i){let n=1/0,r=1/0,a=0,s=1,c=0;for(let g=0,x=e.length-1;g<e.length;x=g++){const[y,b]=e[g],w=y-e[x][0],M=b-e[x][1];n=Math.min(n,y),r=Math.min(r,b);const z=Math.hypot(w,M);if(!z||z<a)continue;const S=w<0||w===0&&M<0?-1:1,v=w*S/z,k=M*S/z;(z>a||v>s||v===s&&k>c)&&(a=z,s=v||0,c=k||0)}const f=pt(Math.sin(Math.round(n*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),o=pt(f*23.37),l=ql(e,i,t,a,s,c),u=i?.residential?5:l?4:i?.floors?1:t<10&&Ts(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(pt(f*13.51)*5),d=u===4||i?.industrial===!0?[6585223,9017241,8161685][h%3]:Dl[Math.floor(pt(f*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*pt(f*41)),p=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const M of i.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const x=Ul(i.sign);if(x)return{kind:u,seed:pt(g*.61803398875),pitch:3.8,levels:p,ux:s,uy:c,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[y,b,w]=Ba[g%Ba.length];return{kind:u,seed:pt(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:y,accent:b,ux:s,uy:c}}return i?.levels?{kind:u,seed:f,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:s,uy:c}:{kind:u,seed:f,pitch:m,levels:p,roof:d,shell:Bl[u-1][h],ux:s,uy:c,hall:l}}const Yl=`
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
`,Kl=`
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
`;function $l(){const e={value:0},t={value:0},i={value:0},n={value:0},r=c=>{const f=new aa({vertexColors:!0,side:an,roughness:c?.98:.8});return f.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",f.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const l=`varying vec3 sitePos; varying vec4 siteUV;
`+(c?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);o.vertexShader=l+(c?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${c?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),o.fragmentShader=l+`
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
        `+(c?Cl:Yl)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${Kl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},f},a=r(!0),s=r(!1);return{road:a,wall:s,...zl(),setAerial(c){n.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),i.value=+(c.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function Zl(e,t,i,n,r,a){if(!e||!(a>0)||!n&&!r)return 1;const s=e(t,i),c=a*.66;if(!Number.isFinite(s))return 1;let f=0,o=c;for(const l of[.5,1,1.5,2.25]){const u=e(t+n*c*l,i+r*c*l);if(!Number.isFinite(u))return 1;const h=c*(1-l)-(u-s);if(h<=0)return f+(l-f)*o/(o-h);f=l,o=h}return f}function Ws(e,t=[],i){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,r=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const c=new uo(a),f=new oa({map:c,transparent:!0,depthWrite:!1,color:924456}),o=new mt(new vn(r,r),f);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function h(d,m,p,g){u=[d,m,p,g];const[x,y,b]=p?.dir||[.42,.76,-.35],w=-x/Math.max(y,.26),M=-b/Math.max(y,.26),z=[w.toFixed(2),M.toFixed(2),m,d,g].join("/");if(z!==l){l=z,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/r,0,0,n/r,n/2,n/2),s.fillStyle="white",s.globalAlpha=m?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:S,H:v,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*v,j=M*v;for(let U=0,A=S.length-1;U<S.length;A=U++){const[D,P]=S[A],[N,W]=S[U];(N-D)*j-(W-P)*C<=0||(s.moveTo(D,P),s.lineTo(N,W),s.lineTo(N+C,W+j),s.lineTo(D+C,P+j),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:S,z:v,r:k,h:C,evergreen:j,phase:U=0}of t){if(Math.abs(S)>r/2+30||Math.abs(v)>r/2+30)continue;const A=C*Zl(i,S,v,w,M,C),D=w*A*.66,P=M*A*.66;s.fillStyle="white",s.globalAlpha=.14,s.beginPath(),s.arc(S,v,.46*k,0,Math.PI*2),s.fill();const N=m?.025:d==="clear"?.14:.063,W=j?1:g==="winter"?.06:g==="spring"?.78:1;if(s.ellipse){s.globalAlpha=N*1.6,s.lineWidth=Math.max(.17,k*.12),s.beginPath(),s.moveTo(S,v),s.lineTo(S+D,v+P),s.stroke(),s.lineWidth=.13,s.globalAlpha=N;for(let L=0;L<18;L++){const E=L*2.39996+S*.81+v*.57,F=L/18,X=j?.26+.7*F:.43+.51*F,J=k*(Math.sin(U)>0?.78:1)*(j?.94-.68*F:.82-.4*F)*(.86+.14*Math.sin(L*17+S)),de=S+X*w*A+J*Math.cos(E),ue=v+X*M*A+J*Math.sin(E);if(s.globalAlpha=N*.68,s.beginPath(),s.moveTo(S+X*w*A*.68,v+X*M*A*.68),s.lineTo(de,ue),s.stroke(),W>.1){s.globalAlpha=N*W;const le=k*(.28+.1*Math.sin(E));s.beginPath(),s.ellipse(de,ue,le,.64*le,E,0,Math.PI*2),s.fill()}}}s.globalAlpha=N*W;for(let L=0;L<5;L++){const E=L*2.4+S,F=L?.39*k:0;s.beginPath(),s.arc(S+D*(.64+.17*L)+F*Math.cos(E),v+P*(.64+.17*L)+F*Math.sin(E),k*(L?.47:.62)*(j?1.2-.15*L:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:S,owner:v}of e)if(v?.mesh?.visible!==!1){s.beginPath();for(const[k,C]of S)s.lineTo(k,C);s.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=k,s.globalAlpha=C,s.stroke()}c.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(l="",h(...u))},dispose(){o.geometry.dispose(),f.dispose(),c.dispose()}}}const Mt=256;let Ra;function Jl(){const e=new Uint8Array(Mt*Mt*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+i()*19,e[n+1]=i()*255,e[n+2]=90+i()*90,e[n+3]=255;for(let n=0;n<540;n++){const r=i()*Mt,a=i()*Mt,s=4+i()*9,c=115+i()*112,f=40+155*i();for(let o=Math.floor(a-s);o<=a+s;o++)for(let l=Math.floor(r-s);l<=r+s;l++){const u=(l-r)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+i()*.19)continue;const m=4*((o+Mt)%Mt*Mt+(l+Mt)%Mt),p=c*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+i()*.25);e[m]=Math.min(255,p),e[m+2]=f}}return e}function Os(){Ra??=Jl();const e=new bn(Ra,Mt,Mt);return e.wrapS=e.wrapT=Fn,e.generateMipmaps=!0,e.minFilter=on,e.magFilter=Tt,e.needsUpdate=!0,e}const Ia={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Gs(e,t){const i=new Qe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,i.fromArray(Ia[a]||Ia.summer),s==="snow"?i.lerp(new Qe(1.16,1.18,1.22),.42):s==="rain"&&i.multiplyScalar(.83)},!t)return i;const n=Os(),r=t.material;return r.addEventListener("dispose",()=>n.dispose()),r.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:i},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},i}const Hs=1520,kt=1024,An=kt/Hs,jo=new WeakMap;function Ql(e){const t=new Uint8Array(kt*kt);let i=18e5;for(const{points:n,width:r}of e){const a=Math.min(18,Math.max(.65,r*An*.5));for(let s=1;s<n.length;s++){let[c,f]=n[s-1],[o,l]=n[s];const u=Math.abs(o-c)<Math.abs(l-f);u&&([c,f]=[f,c],[o,l]=[l,o]),c>o&&([c,f,o,l]=[o,l,c,f]);const h=(o-c)*An,d=(l-f)*An;if(!(h>0))continue;const m=h*h+d*d;c=c*An+(kt-1)/2,f=f*An+(kt-1)/2;const p=Math.max(0,Math.ceil(c-a-1)),g=Math.min(kt-1,c+h+a+1);for(let x=p;x<=g;x++){const y=f+d*Math.min(1,Math.max(0,(x-c)/h)),b=(a+1)*1.415,w=Math.max(0,Math.ceil(y-b)),M=Math.min(kt-1,y+b);for(let z=w;z<=M;z++){if(--i<0)return null;const S=Math.max(0,Math.min(1,((x-c)*h+(z-f)*d)/m)),v=Math.sqrt((x-c-h*S)**2+(z-f-d*S)**2),k=u?x*kt+z:z*kt+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-v))))}}}}return t}function ec(e){if(!e?.length)return null;jo.has(e)||jo.set(e,Ql(e));const t=jo.get(e);if(!t)return null;const i=new bn(t,kt,kt,cs);return i.generateMipmaps=!0,i.minFilter=on,i.magFilter=Tt,i.needsUpdate=!0,i}function tc(e,{data:t,bearing:i=180,offset:n=[0,0]}){const r=e.attributes.position,a=new Uint8Array(r.count*3),s=i*Math.PI/180,c=Math.cos(s),f=Math.sin(s),o=t?.coverGrid;if(o)for(let l=0;l<r.count;l++){const u=r.getX(l),h=r.getY(l),d=n[0]+u*c+h*f,m=n[1]-u*f+h*c;a[3*l]=Math.round(Kt(o,d,m)*255),a[3*l+1]=Math.round(Kt(o,d,m,"field")*255),a[3*l+2]=Math.round(Kt(o,d,m,"grass")*255)}e.setAttribute("siteCover",new yn(a,3,!0))}function nc(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const r=t.count/n;for(let a=0;a<t.count;a++){const s=Math.floor(a/n),c=a%n,f=t.getZ(a),o=t.getX(a),l=t.getY(a);let u=0;for(let h=-1;h<=1;h+=2){let d=0,m=0;for(let p=0;p<3;p++){const x=h*(p===0?1:p===1?3:8),y=a+x*n,b=a+x;s+x>=0&&s+x<r&&(d=Math.max(d,(t.getZ(y)-f)/Math.abs(t.getX(y)-o))),c+x>=0&&c+x<n&&(m=Math.max(m,(t.getZ(b)-f)/Math.abs(t.getY(b)-l)))}u+=Math.min(1,d)+Math.min(1,m)}i[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new yn(i,1,!0))}const Fa={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},_a={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},oc=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,ac=`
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
    float street=texture2D(siteRoad,en/${Hs}.+.5).r;
    float tail=smoothstep(${St-12}.,${St}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Oi}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Gi).toFixed(3)};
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
`;function sc(e,{w:t,d:i,grain:n,data:r,geometry:a,shore:s,weather:c="clear",season:f="summer",night:o,sun:l,groundSun:u,bearing:h=180,offset:d=[0,0]}){const m=e.material,p=m.clone();nc(a);const g=ec(r?.distantRoads),x=Os(),y=h*Math.PI/180,b=new Float32Array([Math.cos(y),Math.sin(y),...d]),w=k=>{const C=new _e(k);return c==="snow"&&C.lerp(new _e(14937070),.81),c==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new _e(3687519)),{value:C}},[M,z,S,v]=(Fa[f]||Fa.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:s||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new Yt(t/2,i/2)},siteSunDir:u||{value:new Qe(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:v,siteHaze:{value:new _e(ys(c,o))},siteContrast:{value:o?.12:c==="clear"?1:.38},siteVisibility:{value:_a[c]??_a.clear}}),k.vertexShader=oc+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=ac+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),x.dispose(),p.dispose()}}const xn=480,Ea=32;function qs(e,t){const i=[0];for(let n=t;n<e&&n<=xn;n+=t)i.push(n);for(let n=xn+Ea;n<e&&n<=2080;n+=Ea)i.push(n);return i.push(e),[...i.slice(1).reverse().map(n=>-n),...i]}function La(e,t,i,n){if(!e?.length)return null;const r=qs(2112,n),a=r.length,s=new Uint8Array(a*a),c=f=>{let o=0,l=a-1;for(;l-o>1;){const u=o+l>>1;r[u]<=f?o=u:l=u}return o};for(const f of e){const o=Array.from({length:a},()=>[]);for(const l of[f.points,...f.holes||[]]){if(!l?.length)continue;let[u,h]=nn(l.at(-1),i,t);for(const d of l){const[m,p]=nn(d,i,t),g=Math.min(h,p),x=Math.max(h,p),y=b=>h===p?u:u+(m-u)*(b-h)/(p-h);for(let b=c(g),w=c(x);b<=w;b++){const M=r[b];g<=M&&M<x&&o[b].push(y(M));const z=h===p?u:y(Math.max(g,M)),S=h===p?m:y(Math.min(x,r[b+1]));if(Math.max(z,S)<r[0]||Math.min(z,S)>r.at(-1)||g>r.at(-1)||x<r[0])continue;const v=c(Math.min(z,S)),k=c(Math.max(z,S))+1;for(let C=v;C<=k;C++)s[b*a+C]=s[(b+1)*a+C]=1}u=m,h=p}}o.forEach((l,u)=>{l.sort((h,d)=>h-d);for(let h=1;h<l.length;h+=2){const d=c(l[h-1]),m=c(l[h]);for(let p=d;p<=m;p++)r[p]>=l[h-1]&&r[p]<=l[h]&&(s[u*a+p]=1)}})}return(f,o)=>!!s[c(o)*a+c(f)]}function ic(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),i=256;try{t.width=t.height=i;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,i,i);const r=n.getImageData(0,0,i,i).data;return(a,s,c=!1)=>{const f=Math.floor((a-e.west)*i/(e.east-e.west)),o=Math.floor((e.north-s)*i/(e.north-e.south));if(f<0||f>=i||o<0||o>=i)return null;const l=4*(f+o*i),u=r[l],h=r[l+1],d=r[l+2];return r[l+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:c&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function jn(e,t){const i=new Map,n=c=>Math.floor(c/48);function r(c,f=0,o=!1){if(!c.points?.length)return;let l=1/0,u=1/0,h=-1/0,d=-1/0;for(const[g,x]of c.points)l=Math.min(l,g),h=Math.max(h,g),u=Math.min(u,x),d=Math.max(d,x);const m=f+5,p={item:c,radius:f,road:o};for(let g=n(Math.max(l-m,e[0]-t));g<=n(Math.min(h+m,e[0]+t));g++)for(let x=n(Math.max(u-m,e[1]-t));x<=n(Math.min(d+m,e[1]+t));x++){const y=g*1e4+x;i.has(y)||i.set(y,[]),i.get(y).push(p)}}return{add:r,blocked:(c,f)=>i.get(n(c[0])*1e4+n(c[1]))?.some(({item:o,radius:l,road:u})=>Ge(o,c,!u)<(l+f+.65)**2),contains:c=>i.get(n(c[0])*1e4+n(c[1]))?.some(({item:f})=>Ge(f,c,!0)===0)}}function Jo(e,t=us,i=!1){const n=new tn({color:e,side:t});return n.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${i?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function rc(e,t){const i=Jo(16777215,us,!0),n=i.onBeforeCompile,r=Vs();return i.userData.crownLayer=!0,t&&(i.defines={...i.defines,WINTER_STAND:1}),i.addEventListener("dispose",()=>r.dispose()),i.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),i.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:r},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},i}function lc({data:e,nearPoles:t=[],terrain:i,level:n,bearing:r=180,offset:a=[0,0],w:s=0,d:c=0,atlas:f,renderer:o,season:l,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],g=(e.forestLots||[]).filter(R=>R?.points?.length),x=[...new Set([...m.land||[],...e.land||[]])],y=[...x.filter(R=>R.kind==="wood"&&R.points?.length),...g],b=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(n?.connected&&typeof i?.elevation=="function"),M=w&&b.length>0||g.length>0,{add:z,blocked:S}=jn(a,w?1800:601),v=jn(a,w?1800:601);for(const R of x)R.kind==="field"&&v.add(R,2);const k=(R,T)=>gs(e.coverGrid,R,T)||v.blocked(R,T);for(const R of b)z(R);for(const R of[...x,...e.distantBeach||[],...i?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&z(R,3);for(const R of p)z(R,(R.width||5)/2,!0);const C=R=>nn(R,r,a),j=([R,T])=>Math.hypot(R-a[0],T-a[1]),U=(R,T,Q=600,oe=140+T)=>{if(j(R)<oe||j(R)>Q-T||ia(e,R)||S(R,T))return;const[ne,ae]=C(R);if(Math.abs(ne)<s/2+T+15&&Math.abs(ae)<c/2+T+15)return;const fe=n?.(ne,ae)??0;if(Number.isFinite(fe))return[ne,fe,ae]},A=new wn,D=[],P=[],N=[],W=[],L=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(s/2,0,c/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let E=419;const F=()=>(E=E*16807%2147483647)/2147483647,X=ic(f?.far),J=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],de=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ue=[],le=([R,T])=>{const Q=Math.sin(R*2.41+T*5.83)*10427.47,oe=Q-Math.floor(Q),ne=oe<.46+.21*Math.cos(R/28)+.19*Math.sin(T/35);ue.push(Math.abs(Math.floor(Q))%2,Number(ne),oe);const ae=ne?de:J;return{isConifer:ne,color:new _e(ae[Math.floor(F()*ae.length)]).multiplyScalar(.82+F()*.2)}},Me=d?M?880:245:M?3e3:680,ye=jn(a,w?1800:601),ce=jn(a,w?1800:601);for(const R of y){ye.add(R);for(const T of R.holes||[])ce.add({points:T})}for(const R of x)R.kind==="grass"&&ce.add(R);const Pe=(R,T)=>{if(!n)return 0;const[Q,oe]=C([R,T]),ne=n(Q+12,oe),ae=n(Q-12,oe),fe=n(Q,oe+12),B=n(Q,oe-12);return[ne,ae,fe,B].every(Number.isFinite)?Math.hypot(ne-ae,fe-B)/24:0},ie=(R,T)=>{if(!n)return 0;const[Q,oe]=C([R,T]),ne=n(Q,oe);return Number.isFinite(ne)?ne:0},G=(R,T,Q=!1)=>{const oe=[R,T];if(ye.contains(oe))return!0;if(ce.contains(oe))return!1;if(Kt(e.coverGrid,R,T)>.5)return!0;if(Kt(e.coverGrid,R,T,"grass")>.5)return!1;const ne=!Q&&Pe(R,T)>=.12;return X?.(R,T,ne)??(M&&ne&&ie(R,T)>12&&Kt(e.coverGrid,R,T,"field")<.3)},re=M?24:9;function _(R,T=600,Q=!1){if(L.length>=Me)return;const oe=T>600&&j(R)>480,ne=Q?1.38+.55*F():(oe?2.75:2.15)+F()*(oe?2.45:2.1),ae=U(R,ne,T);if(!ae||k(R,ne*1.06)||L.some(me=>(R[0]-me[0])**2+(R[1]-me[1])**2<(T>600?re:9)))return;L.push(R);const{isConifer:fe,color:B}=le(R),[V,K,q]=ae,Z=ne*(fe?2.8+F()*1.35:2.3+F()*1.35),H=F()*Math.PI*2;D.push([V,K+Z*.5,q,ne*(fe?1.82:2.12),Z,1,H,B]),T<=600&&P.push([V,K+Z*.17-.3,q,.2,Z*.35+.6,.2,H,4932411])}if(w&&(X||e.coverGrid?.length||y.length)){const R=d?84:160,T=Math.floor(Me*.8),Q=[];for(let oe=0;oe<R;oe++){const ne=oe*(d?31:61)%R*2*Math.PI/R,ae=Math.cos(ne),fe=Math.sin(ne);let B=-1/0,V;const K=[];for(let q=180;q<1740;q+=d?60:32){const Z=[a[0]+q*ae,a[1]+q*fe];if(!G(...Z)||k(Z,6))continue;const H=U(Z,6,1800);if(!H)continue;const me=(H[1]+10)/q;me>B&&(B=me,V=Z),M&&q<1580&&H[1]>8&&K.length<11&&Pe(...Z)>=.105&&K.push(Z)}V&&Q.push({i:oe,c:ae,s:fe,centre:V,bands:K.filter(q=>q!==V)})}for(let oe=0;oe<=11&&L.length<T;oe++)for(const{i:ne,c:ae,s:fe,centre:B,bands:V}of Q){if(L.length>=T)break;if(oe>V.length)continue;const K=oe===0?B:V[(ne+oe-1)%V.length],q=K===B?d?3:6:d?1:2;for(let Z=0;Z<q&&L.length<T;Z++){const H=(Z-(q-1)/2)*6.9+2*Math.sin(Z*5+ne),me=F()*12-6,xe=[K[0]-fe*H+ae*me,K[1]+ae*H+fe*me];if(!G(...xe)||k(xe,6))continue;const se=U(xe,6,1800);if(!se)continue;const{isConifer:we,color:Ae}=le(xe),[je,Fe,pe]=se,Ue=11.5+F()*10;D.push([je,Fe+Ue*.45,pe,(we?7.8:9.4)+F()*2.8,Ue,1,0,Ae]),L.push(xe)}}}const he=L.length,O={left:640},ve=Wo(p).map(R=>Ls(R,null,O));if(y.length||e.coverGrid?.length||X){const R=Math.min(Me,L.length+(d?32:96)),T=(ne,ae)=>G(ne,ae,!0),Q=[];for(const ne of ve){if(ne.bridge||ne.tunnel||ne.ramp||ne.motorroad||!(ne.width>=2&&ne.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(ne.roadClass))continue;let ae=6;for(let fe=1;fe<ne.points.length;fe++){const[B,V]=ne.points[fe-1],K=ne.points[fe][0]-B,q=ne.points[fe][1]-V,Z=Math.hypot(K,q);if(Z>0&&Z<2e3){for(;ae<Z;ae+=11)for(const H of[-1,1]){const me=H*(ne.width/2+5.7),xe=[B+(ae*K-me*q)/Z,V+(ae*q+me*K)/Z],se=j(xe);se>142&&se<480&&Q.push({p:xe,dist:se,ux:K/Z,uy:q/Z})}ae-=Z}}}let oe=0;for(const{p:ne,ux:ae,uy:fe}of Q.sort((B,V)=>B.dist-V.dist)){if(L.length>=R||++oe>1200)break;const[B,V]=ne;T(B,V)&&T(B-2*ae,V-2*fe)&&T(B+2*ae,V+2*fe)&&_(ne,600,!0)}}const Be=M?3800:2300;if(X||y.length||e.coverGrid?.length)for(let R=0;R<Be&&L.length<Me;R++){const T=R*2.39996323,Q=145+450*F(),oe=a[0]+Q*Math.cos(T),ne=a[1]+Q*Math.sin(T);if(!G(oe,ne))continue;const ae=4+Math.floor((M?10:9)*F());for(let fe=0;fe<ae;fe++){const B=oe+F()*34-17,V=ne+F()*24-12;G(B,V)&&_([B,V])}}if(M)for(let R=0;R<5400&&L.length<Me;R++){const T=(R+317)*2.39996323,Q=220+1360*Math.sqrt(F()),oe=a[0]+Q*Math.cos(T),ne=a[1]+Q*Math.sin(T);if(Pe(oe,ne)<.1||ie(oe,ne)<=8||!G(oe,ne))continue;const ae=2+Math.floor(4*F());for(let fe=0;fe<ae&&L.length<Me;fe++){const B=oe+F()*36-18,V=ne+F()*36-18;Pe(B,V)>=.095&&G(B,V)&&_([B,V],1650)}}const Ce=jn(a,601);L.forEach((R,T)=>{j(R)<=606&&Ce.add({points:[R,R]},D[T][3]/2,!0)});const ke=(R,T)=>{if(Ce.blocked(R,T))return;const Q=U(R,T,600,0);return Q&&{y:Q[1]}};for(const R of ve){if(W.length>=(d?28:70))break;const T=R.width||5;if(R.bridge||R.tunnel||R.ramp||R.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(R.roadClass)||T<2||T>17||!R.points?.length)continue;let Q=Ms,oe=0,ne;for(let ae=1;ae<R.points.length;ae++){const[fe,B]=R.points[ae-1],V=R.points[ae][0]-fe,K=R.points[ae][1]-B,q=Math.hypot(V,K);if(q>0&&q<3e3){for(;Q<q&&!(W.length>=(d?28:70));Q+=Vt,oe+=Vt){const Z=ks(T),H=[fe+(Q*V-Z*K)/q,B+(Q*K+Z*V)/q];if(j(H)+pn<=so){const Ue=t.find($e=>$e.sign===1&&$e.width===T&&$e.roadClass===R.roadClass&&Math.hypot($e.en[0]-H[0],$e.en[1]-H[1])<.01);if(!Ue){ne=null;continue}const qe={...Ue,station:oe,near:!0};ne&&!ne.near&&No(ne,qe,ke,P,4),ne=qe;continue}const me=U(H,pn,600,0);if(!me||W.some(Ue=>Math.hypot(Ue[0]-H[0],Ue[1]-H[1])<28))continue;W.push(H);const[xe,se,we]=me,Ae=10.9+.9*Math.sin(H[0]+H[1]),je=Math.PI/2-Math.atan2(K,V)-r*Math.PI/180;N.push([xe,se+Ae*.5-.35,we,.34,Ae+.7,.34,je,7960171]),P.push([xe,se+Ae-.6,we,2.3,.22,.22,je,5262920]);const Fe=[-.91,-.49,.49,.91].map(Ue=>[xe+Math.cos(je)*Ue,se+Ae-.37,we-Math.sin(je)*Ue,.13,.24,.13,0,7831413]);P.push(...Fe);const pe={station:oe,angle:je,sign:1,en:H,top:se+Ae-.25,studs:Fe};No(ne,pe,ke,P,4),ne=pe}Q-=q}}}function ze(R,T){R.name=T,R.userData.siteBackdrop=R.userData.__noGtao=!0;const Q=R.material.userData.crownLayer?D.reduce((oe,ne)=>Math.max(oe,ne[1]),-1/0)+190:56;R.onBeforeRender=(oe,ne,ae)=>{R.geometry.setDrawRange(0,ae.matrixWorld.elements[13]>=Q?0:1/0)},A.add(R)}function Ie(R,T,Q,oe=Jo(16777215)){const ne=new dn(T,oe,R.length),ae=new sa,fe=new _e;R.forEach(([B,V,K,q,Z,H,me,xe],se)=>{ae.position.set(B,V,K),ae.scale.set(q,Z,H),R[se][9]?ae.quaternion.copy(R[se][9]):ae.rotation.set(0,me,0),ae.updateMatrix(),ne.setMatrixAt(se,ae.matrix),ne.setColorAt(se,fe.set(xe))}),ze(ne,Q)}const $={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(D.length){const R=new vn;R.setAttribute("stand",new fs(new Float32Array(ue),3)),Ie(D,R,"원경 수관",rc(w?$[u]??$.clear:0,l==="winter"))}N.length&&Ie(N,new Lo(.5,.5,1,16),"원경 전주 몸통"),P.length&&Ie(P,new Eo,"원경 줄기와 전주");const te=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),Y=[];for(const R of b){if(Y.length>(d?3500:9600))break;if(te.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(ae=>j(ae)<140||j(ae)>600))continue;const T=Ct(R,C,96);if(!T)continue;const Q=T.rings.flat(),oe=Q.map(([ae,fe])=>n?.(ae,fe)??0),ne=oe.reduce((ae,fe)=>ae+fe,0)/oe.length+Number(R.height);if(!(!Number.isFinite(ne)||Math.max(...oe)>=ne)){for(const ae of T.faces)for(const fe of ae)Y.push(Q[fe][0],ne,Q[fe][1]);for(const ae of T.rings)for(let fe=0;fe<ae.length;fe++){const[B,V]=ae[fe],[K,q]=ae.at(fe-1),Z=Math.min(n?.(B,V)??0,n?.(K,q)??0)-.5;Y.push(B,Z,V,B,ne,V,K,ne,q,B,Z,V,K,ne,q,K,Z,q)}te.add(R)}}if(Y.length){const R=new At;R.setAttribute("position",new Ke(Y,3)),R.computeVertexNormals(),ze(new mt(R,Jo(10328718,an)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:L.length,poles:W.length,ridgeTrees:he},{group:A,dispose(){A.removeFromParent();for(const R of A.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();A.clear()}}):null}function cc(e,t,i){const n=e.indexOf(0),r=t.indexOf(0),a=t.length;let s,c;const f={minimum:-1/0,ground:0};return(o,l)=>{if(o===s&&l===c||(s=o,c=l,f.minimum=-1/0,f.ground=0,n<0||r<0||!Number.isFinite(o)||!Number.isFinite(l)))return f;const u=o<0?-1:1,h=l<0?-1:1;let d=n-(o<0?1:0),m=r-(l<0?1:0),p=0;function g(x,y){f.minimum=Math.max(f.minimum,(y-.2)/x+1.7),x===1&&(f.ground=y)}for(;d>=0&&d+1<e.length&&m>=0&&m+1<a;){const x=o===0?1/0:e[o>0?d+1:d]/o,y=l===0?1/0:t[l>0?m+1:m]/l,b=Math.min(x,y,1),w=e[d+1]-e[d],M=t[m+1]-t[m],z=d*a+m,S=i.getZ(z),v=i.getZ(z+a+1),k=o/w-l/M;if(k!==0){const A=(e[d]/w-t[m]/M)/k;A>p&&A<b&&g(A,S+(v-S)*(o*A-e[d])/w)}const C=(o*b-e[d])/w,j=(l*b-t[m])/M,U=i.getZ(z+(C>j?a:1));if(g(b,S*(1-Math.max(C,j))+U*Math.abs(C-j)+v*Math.min(C,j)),b===1)break;x<=y&&(d+=u),y<=x&&(m+=h),p=b}return f}}const Xe=16,Un=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function fc({terrain:e,bearing:t=180,offset:i=[0,0],w:n,d:r,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...i);if(!Number.isFinite(c))return null;const f=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,v=-1/0,k=-1/0;for(const[C,j]of M.points)z=Math.min(z,C),v=Math.max(v,C),k=Math.max(k,j),S=Math.min(S,j);return{a:M,l:z-44,b:S-44,r:v+44,t:k+44}}),o=t*Math.PI/180,l=Math.cos(o),u=Math.sin(o),h=s?xn/Xe:16,d=2*h+1,m=new Float32Array(d*d),p=s?La(e.coast,i,t,Xe):null,g=s&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,x=La(g,i,t,Xe);let y=0;function b(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const v=i[0]-M*l-z*u,k=i[1]+M*u-z*l,C=Math.max(Math.abs(M)-n/2,Math.abs(z)-r/2);let j=Un((C-Xe)/32);if(s&&(j*=Un((2064-S)/220)),x?.(M,z)&&(j*=.12),s||(j*=Un((243-S)/55)*Un((224-Math.max(Math.abs(v),Math.abs(k)))/45)),!j)return 0;for(const{a:N,l:W,b:L,r:E,t:F}of f){if(v<W||v>E||k<L||k>F)continue;const X=Math.sqrt(Ge(N,[v,k],!0));if(j=Math.min(j,Un((X-23)/21)),j===0)break}if(!j)return 0;const U=S>2e3?2e3/S:1,A=i[0]+(v-i[0])*U,D=i[1]+(k-i[1])*U,P=e.edgeWeight?.(A,D)??1;return P?((e.surfaceElevation??e.elevation)(A,D)-c)*P*j:0}for(let M=-h;M<=h;M++)for(let z=-h;z<=h;z++){const S=b(M*Xe,z*Xe);if(!Number.isFinite(S))return null;m[(M+h)*d+z+h]=S,y=Math.max(y,Math.abs(S))}if(!s&&y<.25)return null;function w(M,z){if(s&&Math.max(Math.abs(M),Math.abs(z))>=xn){const D=b(M,z);return Number.isFinite(D)?D:0}const S=M/Xe+h,v=z/Xe+h,k=Math.floor(S),C=Math.floor(v);if(k<0||k>=d-1||C<0||C>=d-1)return 0;const j=S-k,U=v-C,A=k*d+C;return(1-Math.max(j,U))*m[A]+Math.min(j,U)*m[A+d+1]+(j>U?(j-U)*m[A+d]:(U-j)*m[A+1])}return s&&(w.connected=!0),w}function Va(e,t,i,n,r){let a=Math.min(e(t,i),e(n,r));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(n),Math.abs(r))>=xn&&(a=Math.min(a,e((t+n)/2,(i+r)/2)));for(let s=0;s<3;s++){const c=s===0?t:s===1?i:t-i,f=s===0?n:s===1?r:n-r,o=Math.max(c,f);for(let l=(Math.floor(Math.min(c,f)/Xe)+1)*Xe;l<o;l+=Xe){const u=(l-c)/(f-c);a=Math.min(a,e(t+(n-t)*u,i+(r-i)*u))}}return a}function co(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([f])=>f!=="normal"),n=i.map(()=>[]),r=e.attributes.position,a=f=>i.flatMap(([,o])=>Array.from(o.array.subarray(f*o.itemSize,(f+1)*o.itemSize))),s=f=>{let o=0;for(let l=0;l<i.length;l++){const u=i[l][1].itemSize;for(let h=0;h<u;h++,o++)n[l].push(o===1?f[o]+t(f[0],f[2]):f[o])}};function c(f,o){if(o===3){for(let y=2;y<f.length;y++)s(f[0]),s(f[y-1]),s(f[y]);return}const l=y=>o===0?y[0]:o===1?y[2]:y[0]-y[2];let u=1/0,h=-1/0;for(const y of f)u=Math.min(u,l(y)),h=Math.max(h,l(y));const d=Math.round((u+h)/(2*Xe))*Xe;if(d<=u+1e-5||d>=h-1e-5)return c(f,o+1);const m=[],p=[];let g=f.at(-1),x=l(g)-d;for(const y of f){const b=l(y)-d;if(x*b<0){const w=x/(x-b),M=g.map((z,S)=>z+(y[S]-z)*w);m.push(M),p.push(M)}b<=0&&m.push(y),b>=0&&p.push(y),g=y,x=b}m.length>=3&&c(m,o),p.length>=3&&c(p,o)}for(let f=0;f<r.count;f+=3)c([a(f),a(f+1),a(f+2)],0);i.forEach(([f,o],l)=>e.setAttribute(f,new yn(new o.array.constructor(n[l]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function uc(e){const t=e.attributes.position.array,i=e.index.array,n=new Float32Array(t.length);for(let a=0;a<i.length;a+=3){const s=3*i[a],c=3*i[a+1],f=3*i[a+2],o=t[f]-t[c],l=t[f+1]-t[c+1],u=t[f+2]-t[c+2],h=t[s]-t[c],d=t[s+1]-t[c+1],m=t[s+2]-t[c+2],p=l*m-u*d,g=u*h-o*m,x=o*d-l*h;for(let y=a;y<a+3;y++){const b=3*i[y];n[b]+=p,n[b+1]+=g,n[b+2]+=x}}for(let a=0;a<n.length;a+=3){const s=n[a],c=n[a+1],f=n[a+2],o=1/(Math.sqrt(s*s+c*c+f*f)||1);n[a]=s*o,n[a+1]=c*o,n[a+2]=f*o}const r=new yn(n,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function ca(e,t,i=!1,n=!1){const{width:r,height:a}=e.parameters,s=t.connected?xn/Xe:16,c=x=>{if(t.connected)return qs(n?Math.max(x/2,2112):x/2,Xe);const y=[-x/2];for(let b=-s;b<=s;b++)Math.abs(b*Xe)<x/2&&y.push(b*Xe);return y.push(x/2),y},f=c(r),o=c(a),l=[],u=[],h=[],d=o.length;function m(x,y){const b=i?x:-x,w=-y,M=l.length/3;return l.push(b,w,t(x,y)),u.push(b/r+.5,w/a+.5),M}for(const x of f)for(const y of o)m(x,y);function p(x,y,b){i?h.push(x,b,y):h.push(x,y,b)}for(let x=0;x<f.length-1;x++)for(let y=0;y<d-1;y++){const b=x*d+y,w=b+d,M=b+d+1,z=b+1,S=f[x],v=o[y],k=f[x+1],C=o[y+1];if(k-S===Xe&&C-v===Xe||Math.max(Math.abs(S),Math.abs(v),Math.abs(k),Math.abs(C))>s*Xe){p(b,w,M),p(b,M,z);continue}const j=Xe*(Math.floor(S/Xe)-Math.floor(v/Xe));if(S-C>=j||k-v<=j){p(b,w,M),p(b,M,z);continue}const U=[[b,S,v],[w,k,v],[M,k,C],[z,S,C]],A=[],D=[];for(let P=0;P<4;P++){const[N,W,L]=U[P],[,E,F]=U[(P+1)%4],X=W-L-j,J=E-F-j;if(X>=0&&A.push(N),X<=0&&D.push(N),X*J<0){const de=m(W+(E-W)*X/(X-J),L+(F-L)*X/(X-J));A.push(de),D.push(de)}}for(const P of[A,D])for(let N=2;N<P.length;N++)p(P[0],P[N-1],P[N])}const g=new At;return g.setAttribute("position",new Ke(l,3)),g.setAttribute("uv",new Ke(u,2)),g.setIndex(h),uc(g),g.parameters={...e.parameters},n&&!i&&(g.orbitSurface=cc(f,o,g.attributes.position)),g}function hc(e,t,i){if(!t)return;const n=new Map;function r(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const c=s.geometry,f=ca(c,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&i?.grain&&s.material?.isMeshBasicMaterial&&(tc(f,i),o=sc(s,{...i,geometry:f})),n.set(s,{original:c,placed:f,reset:o}),s.geometry=f}const a=s=>r(s.child);return e.traverse(r),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:c,placed:f,reset:o}]of n)o?.(),s.geometry===f&&(s.geometry=c),f.dispose();n.clear()}}function Na(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,i=document.createElement("canvas");try{i.width=i.height=t;const n=i.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const r=n.getImageData(0,0,t,t).data;return(a,s,c=!1)=>{const f=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(f>=0&&o>=0&&f<t&&o<t))return null;const l=4*(f+o*t),u=r[l],h=r[l+1],d=r[l+2];return r[l+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:c&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{i.width=i.height=0}}const Bn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Uo=(e,t,i)=>[...new Set([...e||[],...t||[],...i||[]])].filter(Bn),Gt=so;function dc({data:e,terrain:t,level:i,bearing:n=180,offset:r=[0,0],w:a,d:s,atlas:c,renderer:f,season:o,layout:l,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!r.every(Number.isFinite)||!Number.isFinite(n))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=ri(m),g=f?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const x=p===2||g<2048,y=x?6:12,b=x?28:64,w=B=>nn(B,n,r),M=i||l?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Bn),{visual:v}=Yo({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Fs(v,w,a,s,r),C=Uo(z.buildings,e.buildings,e.extra),j=Uo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Bn),A=[...j.filter(B=>B.kind==="wood"),...U],D=j.filter(B=>B.kind==="field"),P=(B,V)=>{if(!i&&!l?.level)return 0;const K=M(B+4,V),q=M(B-4,V),Z=M(B,V+4),H=M(B,V-4);return[K,q,Z,H].every(Number.isFinite)?Math.hypot(K-q,Z-H)/8:0};let N=U.length>0;if(!N&&(i||l?.level))for(let B=0;B<16;B++){const V=B*Math.PI/8;if(P(85*Math.cos(V),85*Math.sin(V))>=.14){N=!0;break}}const W=x?N?108:38:N||A.length?320:180,L=[],E=[],F=[],X=[],J=[];function de(B,V=0,K=!0,q=!1){let Z=1/0,H=-1/0,me=1/0,xe=-1/0;for(const[Ae,je]of B.points)Z=Math.min(Z,Ae),H=Math.max(H,Ae),me=Math.min(me,je),xe=Math.max(xe,je);const[se,we]=r;se<Z-Gt-V||se>H+Gt+V||we<me-Gt-V||we>xe+Gt+V||L.push({row:B,l:Z-V,r:H+V,b:me-V,t:xe+V,pad:V,closed:K,fence:q})}for(const B of[...C,...(e.distantBuildings||[]).filter(Bn)])de(B,.45);for(const B of[...j,...(t?.coast||[]).filter(Bn)])(!B.kind||B.ocean||["water","beach"].includes(B.kind))&&de(B,1);for(const B of Uo(z.roads,v.roads,e.distantRoads))de(B,(B.width||5)/2+.45,!1);for(const B of k)de({points:[B.a,B.b]},B.width/2+.22,!1,B.kind==="fence");for(const B of e.gates||[])de({points:[B]},2.5,!1);for(const B of e.gaps||[])de({points:[[B.west,B.north],[B.east,B.north],[B.east,B.south],[B.west,B.south]]});l?.group?.traverse?.(B=>{for(const V of B.userData.treeShadows||[])E.push(V)});function ue(B,V,K=!1,q=!1,Z=null){const[H,me]=B,[xe,se]=w(B);if(Math.hypot(xe,se)+V>Gt||Math.max(Math.abs(H),Math.abs(me))+V>St||Math.abs(xe)<a/2+15+V&&Math.abs(se)<s/2+15+V)return;for(const pe of L){if(H+V<pe.l||H-V>pe.r||me+V<pe.b||me-V>pe.t||K&&pe.fence)continue;if((pe.row.points.length===1?(H-pe.row.points[0][0])**2+(me-pe.row.points[0][1])**2:Ge(pe.row,B,pe.closed))<=(pe.pad+V)**2)return}const we=q?.61:1;if(E.some(pe=>pe!==Z&&(pe.x-xe)**2+(pe.z-se)**2<((pe.r+V)*we+(q?0:.28))**2))return;const Ae=M(xe,se);if(!Number.isFinite(Ae))return;const je=q?1.35:.65,Fe=q?.35:.1;for(const[pe,Ue]of[[V,0],[0,V],[-V,0],[0,-V]]){const qe=M(xe+pe,se+Ue);if(!Number.isFinite(qe)||Math.abs(qe-Ae)>V*je+Fe)return}return{x:xe,y:Ae,z:se,r:V,phase:H*2.137+me*4.711}}let le=0;const Me=k.filter(B=>B.kind==="fence").sort((B,V)=>{const K=((B.a[0]+B.b[0])*.5-r[0])**2+((B.a[1]+B.b[1])*.5-r[1])**2,q=((V.a[0]+V.b[0])*.5-r[0])**2+((V.a[1]+V.b[1])*.5-r[1])**2;return K-q}),ye=x?2.4:2;for(const B of Me){if(le>=b)break;const[V,K]=B.a,q=B.b[0]-V,Z=B.b[1]-K,H=Math.hypot(q,Z),me=Math.max(1,Math.ceil(H/ye)),xe=B.height??1.4,se=B.agri?.075:.095,we=B.agri?4020292:5988711,Ae=B.agri?6060131:9212568;for(let je=0;je<=me&&le<b;je++){const Fe=ue([V+q*je/me,K+Z*je/me],.12,!0);if(!Fe)continue;const{x:pe,y:Ue,z:qe}=Fe;E.push(Fe),le++,X.push([pe,Ue+xe*.5-.11,qe,se,xe+.22,se,0,we],[pe,Ue+xe+.02,qe,se*1.34,.06,se*1.34,0,Ae])}}const ce=(B,V)=>B[0]-V[0]||B[1]-V[1],Pe=Wo(S);let ie=Pe;Pe.length===S.length?v.roads!==S&&(ie=Wo(v.roads)):Pe.some(B=>B.points.length>2)&&(ie=Yo({roads:Pe}).visual.roads);const G=[],re=[];for(const B of ie){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!["minor","service","tertiary","secondary"].includes(B.roadClass)||!(B.width>=2&&B.width<=14)||F.length>=y)continue;let V=Ms,K=0,q;const Z=B.points.reduce((H,me,xe,se)=>xe?H+Math.hypot(me[0]-se[xe-1][0],me[1]-se[xe-1][1]):0,0);for(let H=1;H<B.points.length&&F.length<y;H++){const[me,xe]=B.points[H-1],se=B.points[H][0]-me,we=B.points[H][1]-xe,Ae=Math.hypot(se,we);if(Ae>0&&Ae<2e3){for(;V<Ae&&F.length<y;V+=Vt)if(!(K+V<4||Z-K-V<4)&&!(V<4&&H>1&&!To(B.points[H-2],B.points[H-1],B.points[H]))&&!(Ae-V<4&&H+1<B.points.length&&!To(B.points[H-1],B.points[H],B.points[H+1])))for(const je of[1,-1]){const Fe=je*ks(B.width),pe=[me+(V*se-Fe*we)/Ae,xe+(V*we+Fe*se)/Ae];if(je===1&&Math.hypot(pe[0]-r[0],pe[1]-r[1])+pn>Gt)break;const Ue=ue(pe,pn);if(!Ue||F.some(Ye=>Math.hypot(Ye.x-Ue.x,Ye.z-Ue.z)<23))continue;const{x:qe,y:$e,z:rt}=Ue,Bt=8.65+.36*Math.sin(qe+rt),ft=-Math.atan2(we,se)-n*Math.PI/180+Math.PI/2;F.push(Ue),X.push([qe,$e+Bt/2-.3,rt,.21,Bt+.6,.21,0,10328462,!0],[qe,$e+Bt-.43,rt,2.15,.13,.13,ft,7169886]);for(const Ye of[-.91,-.49,.49,.91])X.push([qe+Math.cos(ft)*Ye,$e+Bt-.25,rt-Math.sin(ft)*Ye,.11,.24,.11,0,7831413]);const Ze={pos:Ue,en:pe,sign:je,angle:ft,width:B.width,roadClass:B.roadClass,station:K+V,top:$e+Bt-.13,studs:X.slice(-4)};if(No(q,Ze,(Ye,ee)=>ue(Ye,ee,!1,!1,q.pos),X)&&G.push({points:[q.en,pe],bottom:Math.min(q.top,Ze.top)-.62}),q=Ze,re.push(Ze),je===1&&Math.hypot(qe,rt)>so-Vt-pn)for(const Ye of[-Vt,Vt]){if(Ze.station+Ye<0||Ze.station+Ye>Z)continue;const ee=[pe[0]+Ye*se/Ae,pe[1]+Ye*we/Ae],[ge,be]=w(ee);if(Math.hypot(ge,be)+pn<=so)continue;const Oe=M(ge,be);Number.isFinite(Oe)&&G.push({points:[pe,ee],bottom:Math.min(Ze.top,Oe+9.75)-.62})}E.push(Ue);break}K+=Ae,V-=Ae}}}const _=Na(c?.near),he=Na(c?.far),O=(B,V,K=!1)=>_?.(B,V,K)??he?.(B,V,K),ve=(B,V)=>B.some(K=>Ge(K,V,!0)===0),Be=j.filter(B=>B.kind==="grass").concat(A.flatMap(B=>(B.holes||[]).map(V=>({points:V}))));let Ce=13791;const ke=()=>(Ce=Ce*16807%2147483647)/2147483647;function ze(B,V,K=!1,q=!1){if(!q&&(gs(e.coverGrid,B,V)||D.some(H=>Ge(H,B,!0)<=V*V)))return;const Z=ue(B,V,!1,K);if(Z){for(const H of G)if(Ge(H,B,!1)<(V+1.1)**2&&(Z.cap=Math.min(Z.cap??1/0,H.bottom-Z.y-1.85),Z.cap<2))return;return Z}}function Ie(B,V=!1){E.push(B);const{x:K,y:q,z:Z,r:H}=B,me=V?.58+H*(.64+.46*ke()):.48+H*(.55+.5*ke()),xe=V?H*(.76+.22*ke()):H*(.72+.28*ke());J.push([K,q-.15,Z,H,me,xe,ke()*6.283,new _e(.72+.24*ke(),.75+.22*ke(),.7+.22*ke()),V?1:0,null,B.cap,B.phase])}const $=[];for(const B of ie){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!(B.width>=2&&B.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(B.roadClass))continue;const V=[];let K=6;for(let q=1;q<B.points.length;q++){const[Z,H]=B.points[q-1],me=B.points[q][0]-Z,xe=B.points[q][1]-H,se=Math.hypot(me,xe);if(se>0&&se<2e3){for(;K<se;K+=11){const we=K;for(const Ae of[-1,1]){const je=Ae*(B.width/2+3.1),Fe=[Z+(we*me-je*xe)/se,H+(we*xe+je*me)/se],pe=Math.hypot(Fe[0]-r[0],Fe[1]-r[1]);pe<Gt&&V.push({p:Fe,dist:pe})}}K-=se}}V.sort((q,Z)=>q.dist-Z.dist||ce(q.p,Z.p)),V.forEach((q,Z)=>$.push({...q,rank:Z}))}for(const{p:B}of $.sort((V,K)=>V.rank-K.rank||V.dist-K.dist||ce(V.p,K.p))){if(J.length>=(x?16:32))break;if(ve(D,B))continue;const V=ze(B,1.32+ke()*1.15);!V||J.some(([K,,q])=>Math.hypot(V.x-K,V.z-q)<8)||Ie(V,J.length%4===1)}const te=J.length;let Y=0;const R=Math.min(W-J.length,x?24:84);for(const B of Cr(D,r,Gt,R)){const V=ze(B,1.18,!1,!0);if(V&&(V.cap=Math.min(V.cap??1/0,3.1+.42*Math.sin(V.phase)),Ie(V),++Y>=R))break}const T=x?N?920:380:N||A.length?2600:1100;if(_||he||A.length||e.coverGrid?.length||N)for(let B=0;B<T&&J.length<W;B++){const V=B*2.399963,K=16+116*Math.sqrt(ke()),q=r[0]+K*Math.cos(V),Z=r[1]+K*Math.sin(V),H=[q,Z],[me,xe]=w(H),se=P(me,xe)>=.15,we=ve(A,H);if(!we&&ve(Be,H))continue;const Ae=we||Kt(e.coverGrid,q,Z)>=.52;if(!Ae&&Kt(e.coverGrid,q,Z,"grass")>.5)continue;if(!Ae){if(se&&!_&&!he){if(C.some(Fe=>Ge(Fe,H,!0)<225))continue}else if(!O(q,Z,se)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Fe,pe])=>O(q+Fe,Z+pe,se)).length<(se?2:3))continue}const je=ze(H,1.25+(Ae?2.85:2.35)*ke(),Ae||se);je&&Ie(je,ke()<(se||ve(U,H)?.54:.44))}if(!J.length&&!X.length)return null;const Q=new wn,oe=new sa,ne=new _e;Q.name="근경 식생·도로변 시설",Q.userData.siteBackdrop=!0,Q.userData.counts={trees:J.length,roadside:te,poles:F.length,posts:le},Y&&(Q.userData.counts.orchardTrees=Y),Q.position.set(a/2,0,s/2),Q.scale.x=-1;function ae(B,V,K,q){const Z=new dn(V,K,q.length);Z.name=B,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,q.forEach(([H,me,xe,se,we,Ae,je,Fe],pe)=>{oe.position.set(H,me,xe),oe.scale.set(se,we,Ae),q[pe][9]?oe.quaternion.copy(q[pe][9]):oe.rotation.set(0,je,0),oe.updateMatrix(),Z.setMatrixAt(pe,oe.matrix),Z.setColorAt(pe,ne.set(Fe))}),V.morphAttributes.position&&(q.forEach((H,me)=>Z.setMorphAt(me,{morphTargetInfluences:[H[8]?1:0]})),Z.morphTexture.needsUpdate=!0),Q.add(Z)}X.length&&ae("도로변 전주·울타리 기둥",Rr(X),new tn,X);let fe;if(J.length){const B=Gs(Q,null);Q.userData.applySeason({season:o});const V=[],K=[J.filter(q=>!q[8]),J.filter(q=>q[8]===1)];!Y&&(!K[0].length||!K[1].length)&&(K[0]=J.filter((q,Z)=>Z%2===0),K[1]=J.filter((q,Z)=>Z%2===1));for(let q=0;q<2&&q<J.length;q++){const Z=K[q];if(!Z.length)continue;const H=q===1,me=xl(H,x);let xe=0;for(let we=1;we<me.pos.length;we+=3)xe=Math.max(xe,me.pos[we]);for(const we of Z)we[10]&&(we[4]=Math.min(we[4],we[10]/xe)),V.push({x:we[0],z:we[2],r:we[3],h:xe*we[4],evergreen:H,phase:we[11]});$o(Q,"근경 수목",me,B,H?"pine":"broad");const se=Q.children.at(-1);Q.remove(se),se.geometry.setAttribute("treePhase",new fs(Float32Array.from(Z,we=>we[11]),1)),ae(se.name,se.geometry,se.material,Z)}if(delete Q.userData.treeShadows,f?.domElement&&(fe=Ws([],V,M)),fe){if(i||l?.level){const q=fe.mesh.geometry;fe.mesh.geometry=ca(q,M,!0),q.dispose()}fe.mesh.name="근경 수목 그림자",fe.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),Q.add(fe.mesh)}}return{group:Q,poleEnds:re,dispose(){Q.removeFromParent(),fe&&(Q.remove(fe.mesh),fe.dispose(),fe=null);for(const B of Q.children)B.dispose(),B.geometry.dispose(),B.material.dispose();Q.clear()}}}const Qo=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Dn=512,Po=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,pc=`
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
}`,mc=`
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
}`,gc=`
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
}`;function Ta(e,t){const i=new hs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of i.textures)n.minFilter=Tt,n.magFilter=Tt,n.wrapS=da,n.wrapT=da,n.generateMipmaps=!1;return i}function vc(e,t){const i=t?.image;if(!e?.render||!i?.width||!i?.height)return null;const n=Math.max(64,Math.min(1024,i.width>=512?i.width>>1:i.width)),r=Math.max(64,Math.min(1024,i.height>=512?i.height>>1:i.height)),a=Ta(n,r),s=Ta(n,r),c=new At;c.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));const f=new fi(-1,1,1,-1,0,1),o=new ui,l=new mt(c,null);l.frustumCulled=!1,o.add(l);const u=new xo({glslVersion:bo,vertexShader:Po,fragmentShader:pc,uniforms:{nearMap:{value:t},texel:{value:new Yt(1/i.width,1/i.height)}},depthTest:!1,depthWrite:!1}),h=new xo({glslVersion:bo,vertexShader:Po,fragmentShader:mc,uniforms:{featA:{value:s.textures[0]},featB:{value:s.textures[1]},stepUv:{value:new Yt(1/n,1/r)}},depthTest:!1,depthWrite:!1}),d=new xo({glslVersion:bo,vertexShader:Po,fragmentShader:gc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Yt(1/n,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(s),e.render(o,f),l.material=h,e.setRenderTarget(a),e.render(o,f),l.material=d,e.setRenderTarget(s),e.render(o,f),d.uniforms.srcA.value=s.textures[0],d.uniforms.srcB.value=s.textures[1],d.uniforms.axisStep.value.set(0,1/r),e.setRenderTarget(a),e.render(o,f)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,s.dispose(),u.dispose(),h.dispose(),d.dispose(),c.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:r,bytes:n*r*4*2,dispose(){a.dispose()}}}const xc=`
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
};`;async function bc(e,t,i){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([xc],{type:"text/javascript"})),r=new Worker(n);return new Promise((a,s)=>{const c=()=>{i?.removeEventListener("abort",f),r.terminate(),URL.revokeObjectURL(n)},f=()=>{c(),s(new DOMException("Aborted","AbortError"))};if(i?.aborted){f();return}i?.addEventListener("abort",f,{once:!0}),r.onmessage=o=>{c(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},r.onerror=()=>{c(),a(null)},r.postMessage({urls:e,size:t})})}async function yc(e,t,i){const n=t*t*4,r=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let c=0;c<e.length;c++){const f=await fetch(e[c],{mode:"same-origin",credentials:"omit",signal:i});if(!f.ok)throw new Error("material");const o=await createImageBitmap(await f.blob(),{colorSpaceConversion:"none"});try{if(i.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),r.set(s.getImageData(0,0,t,t).data,c*n)}finally{o.close()}}return r}finally{a.width=a.height=0}}async function wc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",r=Qo.map(c=>new URL(`./ground-pbr/512/${c}.jpg`,n).href),a=await bc(r,Dn,e)??await yc(r,Dn,e),s=new hi(a,Dn,Dn,Qo.length);return s.wrapS=s.wrapT=Fn,s.generateMipmaps=!0,s.minFilter=on,s.magFilter=Tt,s.anisotropy=t,s.needsUpdate=!0,s}function Mc(e,t,i,n){const r=e.domElement,a=new AbortController,{signal:s}=a,c={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Qe(...n.dir).normalize()}};let f=!1,o=!1,l=null;function u(d){o||!d?.near?.texture||(l?.dispose(),l=vc(e,d.near.texture),c.scanWeightA.value=l?.weightA??null,c.scanWeightB.value=l?.weightB??null,c.scanWeightsReady.value=l?1:0)}u(t);async function h(){const d=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await wc(s,m);if(o||s.aborted)throw p.dispose(),new Error("aborted");c.scanDetail.value=p,c.scanReady.value=1,r.dataset.groundDetail=`${Dn}x${Qo.length}`,i()}catch{o||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,updateAtlas(d){u(d)},consider(d){f||o||Math.abs(d.position.y)>260&&d.matrixWorld.elements[9]>.7||(f=!0,r.dataset.groundDetail="loading",h())},dispose(){o=!0,a.abort(),c.scanReady.value=0,c.scanWeightsReady.value=0,c.scanDetail.value?.dispose(),c.scanDetail.value=null,l?.dispose(),l=null,c.scanWeightA.value=null,c.scanWeightB.value=null,f&&delete r.dataset.groundDetail}}}const Wa=`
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
`;async function kc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},n]=await Promise.all([li(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const r=await n.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:a,width:s,height:c,type:f}=new i().parse(r);if(s!==1024||c!==512||a.length!==4*s*c)return null;const o=new bn(a,s,c,di,f);return o.colorSpace=pi,o.wrapS=Fn,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=on,o.magFilter=Tt,o.needsUpdate=!0,new _n({side:ds,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new _e},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Oa(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Sc({skyScene:e,renderer:t,wake:i}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),r=t?.domElement;let a=0,s=null,c=null,f=null,o=null,l,u=!1;function h(){a++,s&&n.material===c&&(n.material=s),s=null}function d(){r?.dataset?.aerial!=="active"&&h()}r?.addEventListener?.("neo-aerial",d);function m(){if(!f){const x=o=new AbortController;l=setTimeout(()=>x.abort(),12e3),f=kc(x.signal).then(y=>y&&(u||x.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):c=y).catch(()=>null).finally(()=>clearTimeout(l))}return f}async function p(x,y=x){const b=s?.uniforms??n?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(u||w||!n||r?.dataset?.aerial!=="active"||!Oa(x,y))return h(),!1;const M=++a,z=n.material,S=c||await m();if(!S||u||M!==a||r.dataset.aerial!=="active"||n.material!==z||!Oa(x,y))return!1;z!==S&&(s=z);const v=S.uniforms;return v.horizon.value.copy(s.uniforms?.horizon?.value??new _e(12374749)),v.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),v.targetAlt.value=x.alt*Math.PI/180,n.material=S,i?.(),!0}function g(){u||(u=!0,h(),r?.removeEventListener?.("neo-aerial",d),clearTimeout(l),o?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=f=o=null)}return{show:p,pause:h,dispose:g}}const Ga=[60,80],to=`smoothstep(${Ga[0]}.,${Ga[1]}.,length(blendView))`,Bo=new WeakMap;function Xs(e){return Bo.has(e)||Bo.set(e,{value:0}),Bo.get(e)}function Ha(e,t=0){Xs(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function zc(e,t,i,n,r){const a=new Map;function s(f){const o=t?.__neoTexCache?.near,l=f?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!f.userData.siteBackdrop||a.has(f))return;const u=l.clone(),h=f.geometry.parameters,d=f.position,m=({position:p})=>new Qe((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,g){l.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=Xs(e),p.vertexShader=`varying vec3 blendView;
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
          float eyeFar=${to};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},f.material=u,a.set(f,()=>{f.material===u&&(f.material=l),u.dispose()})}for(const f of e.children)s(f);const c=f=>s(f.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const f of a.values())f();a.clear()}}const ea=Math.PI/180,Cc=2*Math.PI*6378137,Ac=Math.atan(Math.sinh(Math.PI))/ea,jc=19,Uc=(e,t)=>(e%t+t)%t,Lt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Pc(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function Bc(e,t,i){const{c:n,s:r}=e;return[-t*n+i*r,-t*r-i*n]}function Ys(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Dc(e,t){return Ys(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Ks(e,t,[i,n,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,n],[i+r,n],[i+r,n+r],[i,n+r]]}}function qa(e,t,i,n,r){const{x:a,y:s,n:c,step:f}=Pc(e,t),o=n/f,l=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(c,Math.ceil(s+o)),m=u-l,p=d-h;if(m<1||p<1||m>c||m*p>r)return null;const g=(b,w)=>Bc(e,(b-a)*f,(s-w)*f),x=[];for(let b=h;b<d;b++)for(let w=l;w<u;w++){const M={z:t,x:Uc(w,c),y:b},z=[g(w,b),g(w+1,b),g(w+1,b+1),g(w,b+1)];x.push(Ks({tile:M,col:w-l,row:b-h,inner:i,outer:n,corners:z},M,[0,0,1]))}const y={z:t,columns:m,rows:p,metresPerTile:f,west:(l-a)*f,north:(s-h)*f,corners:[g(l,h),g(u,h),g(u,d),g(l,d)]};return{cells:x,bounds:y}}function Rc(e={}){const{origin:t,offset:i=[0,0],bearing:n=180,nearRadius:r=170,farRadius:a=920,farZoom:s=16,maxTiles:c=74}=e||{},{longitude:f,latitude:o}=t||{};if(!Array.isArray(i)||i.length!==2||![f,o,n,r,a,...i].every(Number.isFinite)||Math.abs(f)>180||Math.abs(o)>Ac||!(r>0&&a>r)||![16,17].includes(s)||!Number.isSafeInteger(c)||c<0)return Lt("invalid");const l=o*ea,u=n%360*ea,h=Cc*Math.cos(l),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(f+180)/360+i[0]/h,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-i[1]/h};if(Math.abs(i[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return Lt("extent");const m=qa(d,jc,0,r,c);if(!m)return Lt("budget");const p=m.cells;for(let g=s;g>=16;g--){const x=qa(d,g,r,a,c-p.length);if(!x)continue;const y=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:r,farRadius:a,farZoom:g,near:p,far:y,nearGrid:m.bounds,farGrid:x.bounds,tiles:[...p,...y].map(b=>b.tile)}}return Lt("budget")}function Ic(e,t){if(e?.mode!=="aerial")return Lt(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return Lt("incomplete");const n=[...e.near,...e.far],r=[];for(let a=0;a<n.length;a++){const s=n[a],c=i[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return Lt("missing");if(!Ys(s.tile,c.tile))return Lt("mismatch");const f=Dc(s.tile,c.source);if(!f)return Lt("mismatch");r.push(Ks(s,c.source,f))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function Fc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function _c({z:e,x:t,y:i}){const n=Fc(e);if(![t,i].every(r=>Number.isInteger(r)&&r>=0&&r<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const _t=({z:e,x:t,y:i})=>[e,i,t].join("/"),Tn=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function mo(e){try{e?.close()}catch{return!1}}async function Ec(e,t,i,n){const r=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=r?.headers?.get("Content-Type")||"";if(n.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await r.blob();if(n.aborted||!(s?.size>=1024))return null;const c=await i(s,{signal:n});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(mo(c),null):c}function Lc(e,t,i){return new Promise(n=>{const r=new AbortController;let a=!1;function s(o){if(a){mo(o);return}a=!0,clearTimeout(f),i.delete(c),n(o)}function c(){s(null),r.abort()}const f=setTimeout(c,t.timeoutMs);i.add(c),Ec(e,t.fetchImpl,t.decode,r.signal).then(s,()=>s(null))})}function Vc(e,t,i){i.users++;const n=e.z!==t.z,r=i.image.width/(n?2:1),a=i.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:r,sh:a,sx:n?e.x%2*r:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:i.image},release(){s||(s=!0,--i.users===0&&(mo(i.image),i.image=null))}}}function Nc({urlFor:e,fetchImpl:t,decode:i=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:i,timeoutMs:n},s=new Set;let c=0;function f(){for(;c<r&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((m,p)=>{function g(){s.delete(x),m(null)}function x(){d.delete(g),c++,h().then(m,p).finally(()=>{c--,f()})}s.add(x),d.add(g),f()})}async function l(h,{signal:d,requireComplete:m=!1}={}){const p=Array.from(h,_c),g=new Set;let x=!1;const y=new Map,b=new Map,w=()=>{for(const k of g)k();g.clear()};function M(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||d?.aborted)return null;let j;try{j=e({...k,path:_t(k)})}catch{return null}if(!j)return null;for(let U=0;U<C&&!x&&!d?.aborted;U++){const A=await Lc(j,a,g);if(A)return{image:A,users:0}}return null}async function S(k){const C=Tn(k),j=_t(C);return y.has(j)||y.set(j,o(()=>z(C,1),g).then(U=>(b.set(j,U),U))),y.get(j)}async function v(k,C,j=!1){const U=[];for(const P of k){const N=_t(P);b.has(N)||(b.set(N,null),U.push(P))}let A=0;async function D(){for(;A<U.length&&!x&&!d?.aborted;){const P=U[A++],N=await o(()=>z(P,C),g);b.set(_t(P),N),j&&!N&&!x&&!d?.aborted&&(!P.z||!await S(P))&&(x=!0,w())}}await Promise.all(Array.from({length:Math.min(r,U.length)},D)),M()}M(),d?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(_t)),C=m&&!p.some(A=>A.z>0&&k.has(_t(Tn(A))));if(await v(p,3,C),x)return{tiles:p.map(()=>null),release(){}};const j=p.filter(A=>A.z>0&&!b.get(_t(A)));j.length&&await v(j.map(Tn),1),M();const U=p.map(A=>{const D=b.get(_t(A))||!A.z?A:Tn(A),P=b.get(_t(D));return P?Vc(A,D,P):null});return{tiles:U,release(){for(const A of U)A?.release()}}}finally{d?.removeEventListener("abort",w);for(const k of b.values())k&&!k.users&&mo(k.image);b.clear()}}async function u(h,d){return(await l([h],d)).tiles[0]}return{loadTile:u,loadTiles:l}}const Tc=Nc({urlFor:({path:e})=>Li({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),un=256;function Wn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Wc(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:i}}function Oc(e,t,i,n=.35){const r=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let c=1;c<i-1;c++)for(let f=1;f<t-1;f++){const o=c*a+f*4;for(let l=0;l<3;l++){const u=o+l;e[u]=s*r[u]-n*(r[u-4]+r[u+4]+r[u-a]+r[u+a])}}return e}function Xa(e,t,i,n,[r,a],s,c=!1){const f=document.createElement("canvas");f.width=e.columns*un,f.height=e.rows*un;try{const o=f.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:m,row:p}=t[d],{bitmap:g,sx:x,sy:y,sw:b,sh:w}=i[n+d];o.drawImage(g,x,y,b,w,m*un,p*un,un,un)}if(c){const d=o.getImageData(0,0,f.width,f.height);Oc(d.data,f.width,f.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new uo(f);s.push(l),l.colorSpace=ho,l.flipY=!1;const u=e.west+r,h=e.north+a;return{texture:l,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw f.width=f.height=0,o}}async function Gc({pin:e,offset:t=[0,0],bearing:i=180,signal:n}={}){if(Wn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=Rc({origin:e,offset:t,bearing:i,nearRadius:150,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:c}=Wc(n);let f,o=!1;try{f=await Tc.loadTiles(r.tiles,{signal:n,requireComplete:!0}),Wn(n);const l=Ic(r,f);if(l.mode!=="aerial")return null;const u=Xa(l.nearGrid,l.near,f.tiles,0,a,s,!0),h=Xa(l.farGrid,l.far,f.tiles,l.near.length,a,s);return Wn(n),n?.addEventListener("abort",c,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:c}}catch(l){if(Wn(n),l?.name==="AbortError")throw l;return null}finally{f?.release(),o||c()}}const Ya=3;function Hc({radius:e=50,w:t,d:i,offset:n=[0,0],bearing:r=180}){if(![e,t,i,r,...n].every(Number.isFinite)||n.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const a=r*Math.PI/180;return{radius:e,inner:e-Ya,outer:e+Ya,x:t/2,z:i/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function qc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),n=i?e.near:e,r=i?e.far:e;for(const a of[n,r]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<r.west||n.east>r.east||n.north>r.north||n.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:r}}function Xc(e,{near:t,far:i}){const n=r=>new pa(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new Yt(e.x,e.z)},blendGrid:{value:new pa(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(i)},blendRange:{value:new Yt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function On(e,t,i){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function Yc(e,t,i){const n=e.clone(),r=!!i.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+r,n.onBeforeCompile=function(a,s){if(e.onBeforeCompile.call(this,a,s),Object.assign(a.uniforms,i),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+On(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${r?Wa:""}
   `+On(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${to};
    float fade=min(siteFar,eyeFar);
    ${r?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+On(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${to});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${r?Wa:""}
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
  `+On(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${to};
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
  `)},n}function Kc({ground:e,group:t,options:i,atlas:n,detail:r,verify:a}){const s=Hc(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=qc(n,s),f=r?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Qe(.49,.72,.49)}}:null,o={...Xc(s,c),...f,...r?.uniforms},l=[],u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:x}of l)p.material===x&&(p===e&&(g.map=x.map),p.material=g),x.dispose()}}function m(p,g){const{material:x}=p;if(Array.isArray(x)||p.isInstancedMesh)throw Error("unsupported surface");const y=Yc(x,g,o);l.push({mesh:p,material:x,mat:y})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,g,x,...y){u?.call(this,p,g,x,...y),r.consider(x)}),{restore:d}}catch(p){throw d(),p}}function $c(e,t,i){const n=e.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const r=new hs(2,2),a=e.getRenderTarget(),s=e.debug,c=s.onShaderError,f=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,i),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=f,s.onShaderError=c,r.dispose()}}function Gn(e=180){const n=Math.PI/180,r=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(r)*a,Math.sin(46.2*n),-Math.cos(r)*a]}}function Zc(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const Hn=new WeakMap;function Jc(e,t,i){let n=Hn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),c=Gc({...i,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:c},Hn.set(e,n)}const r=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==r||Hn.get(e)!==n||(Hn.delete(e),n.controller.abort())}}}function Qc({scene:e,skyScene:t,camera:i,renderer:n,w:r,d:a},s,c){const f=n.domElement;let o,l,u,h,d,m=0;function p(v){!f?.dataset||f.dataset.aerial===v||(f.dataset.aerial=v,f.dispatchEvent(new Event("neo-aerial")))}function g(){d?.dispose(),d=null,o?.release(),o=null}let x;function y(v,k,C,j,U){try{v.nature=dc({...k,w:r,d:a,level:C.level,atlas:U,renderer:n,sun:j,layout:C}),v.nature&&e.add(v.nature.group)}catch{v.nature?.dispose(),v.nature=null}try{const A=lc({...k,nearPoles:v.nature?.poleEnds,w:r,d:a,level:C.level,atlas:U,renderer:n,sun:j});A&&(A.group.name="site-horizon-belt",e.add(A.group),v.horizon=A)}catch{v.horizon=null}}function b(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function w(v,k){b(),!(!v?.data||!k||v.regional||l)&&(x={},y(x,v,k,v.sun))}function M(){b(),++m,Ha(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function z(){M(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const v=o;o=null,v&&queueMicrotask(v.release)}function S(v,k,C){b();const{pin:j,offset:U=[0,0],bearing:A=180,data:D}=v;if(!k||!D||!j||v.regional||!ya(globalThis.location)){z(),w(v,k);return}if(u===v){w(v,k),p("fallback");return}u=null;const P=[j.latitude,j.longitude,...U].join("/"),N=++m;P!==o?.key&&(g(),o=Jc(f,P,{pin:j,offset:U,bearing:A})),p("loading"),o.pending.then(W=>{if(N===m){try{if(!W||!ya(globalThis.location)){u=v,g(),w(v,k),p("fallback"),c();return}const L=n.capabilities.getMaxAnisotropy?.()||1;for(const J of[W.near?.texture,W.far?.texture])J&&J.anisotropy!==L&&(J.anisotropy=L,J.needsUpdate=!0);const E={w:r,d:a,bearing:A,offset:U,radius:Zc(D)},F=!v.day||v.day==="now"?Gn(A):v.sun;d?d.updateAtlas?.(W):d=Mc(n,W,c,F?.dir?F:Gn(A)),F?.dir&&d.uniforms.scanLight.value.set(...F.dir).normalize(),l={layer:Kc({ground:s,group:k.group,options:E,atlas:W,detail:d,verify:()=>$c(n,e,i)}),layout:k},y(l,v,k,F,W),k.setAerial(!0,W),Ha(e,E.radius),(!v.day||v.day==="now")&&C(Gn(A)),p("active"),h??=Sc({skyScene:t,renderer:n,wake:c}),h.show(Gn(A),v).catch(()=>h?.pause())}catch{const L=!!l;z(),u=v,L&&C(v.sun),w(v,k),p("fallback")}c()}})}return{pause:M,show:S,showVector:w,dispose:z}}const Rn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Ka={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function ef(e,t){const i=new AbortController,{signal:n}=i,r={url:e,texture:null,dispose(){i.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const c=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){c.close();return}const f=new xi(c);f.flipY=!1,f.colorSpace=ho,f.wrapS=Fn,f.needsUpdate=!0,r.texture=f}).catch(()=>{}),r}const Do={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function tf(e){return()=>(e=e*16807%2147483647)/2147483647}function nf(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new bn(t,128,128,cs);return i.wrapS=i.wrapT=Fn,i.generateMipmaps=!0,i.magFilter=Tt,i.minFilter=on,i.needsUpdate=!0,i}const $s=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function of({profile:e,weather:t,night:i,season:n,mapped:r,grain:a,haze:s,horizon:c,lightDir:f,join:o}){return new _n({side:ds,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:c},night:{value:i},cover:{value:e.clouds},lightDir:{value:f},sky:{value:i?new _e(529970):new _e(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Rn.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${$s}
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
      }`})}function af(e,t,i,n){const r=e.material,a=e.material=r.clone();return a.blending=gi,a.blendSrcAlpha=vi,a.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,c){r.onBeforeCompile.call(this,s,c),s.uniforms.siteJoin=t,s.uniforms.siteGrain=i,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=a.map,e.material=r,a.dispose()}}function sf({w:e,d:t,h:i,size:n,weather:r,night:a,grain:s,haze:c,time:f}){const o=new mt(new vn(n*14,n*14),new _n({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:c,time:f,height:{value:i},size:{value:n},halfSize:{value:new Yt(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${$s}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function rf({size:e,w:t,d:i,h:n,weather:r,random:a,time:s,renderer:c,night:f}){const o=r==="snow",l=o?1:2,u=(c?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*l*3);for(let g=0;g<u;g++){const x=g*l*3;h[x]=a()-.5,h[x+1]=a(),h[x+2]=a()-.5,o||h.copyWithin(x+3,x,x+3)}const d=new At;d.setAttribute("position",new yn(h,3));const m=new _n({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:f},size:{value:e},room:{value:new Qe(t/2+.35,n+.45,i/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new bi(d,m):new yi(d,m);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,i/2),p.renderOrder=6,p.frustumCulled=!1,p}function lf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const r=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+r*Math.cos(a)),c=Math.round(48+r*Math.sin(a)),f=72+e()*127+c*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||t.set([f,f,f,255],((c+o)*96+s+l)*4)}const i=new bn(t,96,96);return i.generateMipmaps=!0,i.magFilter=Tt,i.minFilter=on,i.needsUpdate=!0,i}function cf({group:e,w:t,d:i,size:n,season:r,random:a,weather:s},c,f){const o=ps.clamp(n*.5,10,19)+6.5,l=r===Rn.winter;for(const u of[-1,0,1]){const h=new wn;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?i/2:i+o),h.rotation.y=u*Math.PI/2,e.add(h),c.push({line:h,side:u});const d=(u?i:t)+o*1.4,m=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new dn(new Lo(.64,1,1,6),new tn({color:6508610}),m*9),g=new dn(new Lo(1,1,.085,16),new tn({color:s==="snow"?14213869:6577746}),m),x=new dn(new vn,new tn({map:f,alphaTest:.43,side:an}),m*99),y=new dn(new vn(5,5),new _n({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);y.renderOrder=2,h.add(p,g,x,y);const b=new sa,w=new Qe(0,1,0),M=new _e,z=(S,v,k,C)=>{const j=k.clone().sub(v);b.position.lerpVectors(v,k,.5),b.scale.set(C,j.length(),C),b.quaternion.setFromUnitVectors(w,j.normalize()),b.updateMatrix(),p.setMatrixAt(S,b.matrix)};for(let S=0;S<m;S++){const v=d*((S+.38+a()*.24)/m-.5),k=a()*3.1,C=3.9+a()*2.7,j=new Qe(v,0,k),U=r.leaves[(S+u+1)%r.leaves.length];b.position.set(v,.043,k),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),g.setMatrixAt(S,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),y.setMatrixAt(S,b.matrix),z(9*S,j,new Qe(v,C*.93,k),C*.018);for(let A=0;A<9;A++){const D=A*2.4+v,P=.45+A*.062,N=C*(l?(1-P)*.29:(1-P)*.41),W=new Qe(v+N*Math.cos(D),C*P,k+N*Math.sin(D));A<8&&z(9*S+A+1,new Qe(v,C*(P-.21),k),W,C*.006);for(let L=0;L<11;L++){b.position.copy(W),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,L*1.76,a()-.5);const E=C*(.19+a()*.13)*(l?1.3-P*.84:1);b.scale.set(E,E*(l?.75:1),1),b.updateMatrix();const F=S*99+A*11+L;x.setMatrixAt(F,b.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+P*.31),s==="snow"&&M.lerp(new _e(15134450),L%3===0?.47:.12),x.setColorAt(F,M)}}}}}function ff({scene:e,skyScene:t,camera:i,renderer:n,w:r,d:a,h:s,sun:c,sunRoof:f}){const o=e.userData.__neoBounds?.topH||s||4,l=Math.max(r,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let g=null,x=0,y=null;function b(){y?.dispose(),y=null}function w(){if(!g)return;const{group:S,sky:v,original:k,lights:C,grain:j,foliage:U}=g;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),m&&(m.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:A,color:D,intensity:P}of C)A.color.copy(D),A.intensity=P;S.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),v?.dispose(),j.value.dispose(),U?.dispose(),g=null}function M(S){if(!g)return!1;const{animated:v,original:k,sky:C,sides:j}=g,U=y?.texture,A=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),i){const D=i.position,P=D.x-r/2,N=D.z-a/2,W=Math.hypot(P,D.y-o*.4,N);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(D.y)/(l*5.75))),n&&g.darkMap){const L=ps.smoothstep(W/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*L)}e.fog.near=Math.max(l*.06,W-l*.89),e.fog.far=e.fog.near+g.range*Math.max(l,g.minSpan);for(const{line:L,side:E}of j)L.visible=D.y>o+9||(E?E*P:N)<Math.hypot(P,N)*.25}if(v){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(D-x)/1e3)),x=D}return v||!!A}function z(S){if(w(),!S){y&&queueMicrotask(()=>{g||b()});return}const{weather:v="clear",night:k=!1,mapped:C=!1}=S,j=Object.hasOwn(Do,v)?Do[v]:Do.clear,U=Object.hasOwn(Rn,S.season)?Rn[S.season]:Rn.summer,A=tf(32873),D=(v==="rain"||v==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,P={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:m?.opacity,exposure:n?.toneMappingExposure},N=[c,f].filter(Boolean).map(ie=>({light:ie,color:ie.color.clone(),intensity:ie.intensity})),W=c?c.position.clone().sub(c.target.position).normalize():new Qe(.5,.8,-.3).normalize(),L=new wn,E=[];L.name="site-atmosphere";const F={value:nf(A)},X={value:new _e(ys(v,k))},J=X.value.clone();if(!C&&v!=="fog"){const ie=k?v==="snow"?6385798:2635592:v==="rain"?5002847:v==="snow"?14017002:9145999;J.lerp(new _e(ie),.89)}const de={value:0};!C&&v!=="fog"&&u&&d?.isMeshBasicMaterial&&i&&(P.resetPaving=af(h,de,F,v==="snow"));const ue={size:l,w:r,d:a,h:o,season:U,profile:j,weather:v,night:k,mapped:C,group:L,renderer:n,random:A,time:p,grain:F,haze:X,horizon:J,lightDir:W,join:de},le=u?of(ue):null,Me=le&&!k&&!C&&v!=="fog"&&v!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Ka,S.season)?Ka[S.season]:null;(y?.url||null)!==Me&&(b(),Me&&(y=ef(Me,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const ye=C||Me?null:lf(A),ce=S.data?.distantBuildings?.length?v==="clear"?91:104:42;g={original:P,group:L,sky:le,mapped:C,darkMap:k&&C,grain:F,foliage:ye,lights:N,sides:E,join:de,range:j.range,animated:D,minSpan:v==="fog"?10:C?ce:17},u&&(u.material=le),e.fog=new mi(J,0,l*j.range),n&&(n.toneMappingExposure=P.exposure*(k?.205:v==="rain"?.73:1)),g.relight=()=>{c&&W.copy(c.position).sub(c.target.position).normalize();for(const{light:ie}of N)ie.intensity*=k?.52:j.sunlight,ie.color.lerp(new _e(k?9418736:U.sun),k?1:.55)},g.relight(),d&&h.material.color.multiply(new _e(k?11780828:v==="rain"?7702166:v==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:j.sunlight),ye&&cf(ue,E,ye);const Pe=[];if(k){const ie=Math.max(9,Math.min(35,l*.86)),G=new ma(16766639,ie*ie*3.42,ie*3.6,2);G.position.set(r*.72,o*1.45,-ie);const re=new ma(9812976,ie*ie*1.9,ie*3.6,2);re.position.set(-ie*1.1,o*1.55,a*.91),C&&(G.position.set(r*.76+ie*.25,o*1.6,-ie*.8),re.position.set(-ie*.76,o*1.68,a+ie*.63),G.intensity*=1.58,re.intensity*=2.12),Pe.push(G,re),L.add(G,re)}C&&(P.resetPaving=zc(e,n,v,k,Pe)),(v==="rain"||v==="snow")&&L.add(sf(ue)),(v==="rain"||v==="snow")&&L.add(rf(ue)),L.traverse(ie=>{ie.userData.siteBackdrop=!0,ie.userData.__noGtao=!0}),e.add(L),x=performance.now(),M(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),b()}}}function $a(e){const t=e.points.map(n=>n[0]),i=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...i),y1:Math.max(...i),area:Math.abs(zt(e.points))/2}}function uf(e,t){const i=e.filter(r=>r.publicData&&r.useGroup==="factory"&&r.explicitHeight&&r.height>0&&r.floors>0&&!r.holes?.length&&r.points?.length>=3).map($a),n=new Set;if(!i.length)return n;for(const r of e){if(!r.publicData||r.useGroup!=="unknown"||!r.estimated||r.explicitHeight||r.registryHeight||r.landmark||r.sign||r.holes?.length||!r.points||r.points.length<3||r.height!==3*r.floors)continue;const a=$a(r);if(!(a.area>0))continue;let s=null;for(const c of i){if(r.floors!==c.block.floors||r.height>=c.block.height||a.x1<=c.x0||c.x1<=a.x0||a.y1<=c.y0||c.y1<=a.y0)continue;const f=Math.min(a.area,c.area),o=Math.max(a.area,c.area);if(!(f<.65*o))try{const u=En.intersection([r.points],[c.block.points]).reduce((h,[d,...m])=>h+Math.abs(zt(d))/2-m.reduce((p,g)=>p+Math.abs(zt(g))/2,0),0);if(u<.85*a.area||u<.65*c.area)continue;if(s){s=null;break}s=c.block}catch{s=null;break}}s&&t(s)&&n.add(r)}return n}function Zs(e,t,i,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const r=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>r(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,c=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],m=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((m[0]-h)*(p[0]-h)+(m[1]-d)*(p[1]-d))>c*a[u]*a[(u+3)%4])return null}const f=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,l=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:f,rise:Math.min(o,i*(t>=9?.3:.28),a[f]*l)}}function Za(e,t,i){let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,c]=e[r],[f,o]=e[a];c>i!=o>i&&t<(f-s)*(i-c)/(o-c)+s&&(n=!n)}return n}function hf({points:e,holes:t=[]},i){let n=1/0,r=-1/0,a=1/0,s=-1/0;for(const[w,M]of e)n=Math.min(n,w),r=Math.max(r,w),a=Math.min(a,M),s=Math.max(s,M);let c=0,f=0,o=0,l=0,u=0,h=0,d=0,m=0,p=0,g=0,x=0,y=0,b;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=n+(r-n)*w/8,S=a+(s-a)*M/8;if(!Za(e,z,S)||t.some(A=>Za(A,z,S)))continue;u++;const v=w>=3&&w<=5&&M>=3&&M<=5;v&&h++;const k=i(z,S);if(!k)continue;const[C,j,U]=k;if(!(Math.max(C,j,U)<38)){if(j>C*1.2&&j>U*1.2){v&&d++,m++,p+=C,g+=j,x+=U,y+=C*C+j*j+U*U,ArrayBuffer.isView(k)&&(b??=new Map,b.has(k.buffer)||b.set(k.buffer,new Set),b.get(k.buffer).add(k.byteOffset));continue}f+=C,o+=j,l+=U,c++}}if(m>=16&&m>=.82*u&&h>=4&&d>=.75*h&&(!b||[...b.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=x/m;if(y/m-w*w-M*M-z*z<=432)return new _e().setRGB(w/255,M/255,z/255,"srgb")}return c<5?null:new _e().setRGB(f/(255*c),o/(255*c),l/(255*c),"srgb")}function Ja(e){if(!e)return null;try{return df(e)}catch{return null}}function df({texture:e,west:t,east:i,north:n,south:r}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const c=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(f,o)=>{const l=Math.floor((f-t)*512/(i-t)),u=Math.floor((n-o)*512/(n-r)),h=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&c[h+3]===255?c.subarray(h,h+3):null}}function pf(e,t){let i;if(t){const n=Ja(t.near),r=Ja(t.far);(n||r)&&(i=(a,s)=>n?.(a,s)??r?.(a,s))}for(const n of e){if(n.far)continue;const r=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:s,end:c,original:f}=a.roof,o=i&&hf(s,i),l=o?f.clone().lerp(o,.87):f;for(let u=a.start;u<c;u++)r.setXYZ(u,l.r,l.g,l.b)}r.needsUpdate=!0}}function mf([e,t,i,n],r,a,s){const c=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),f=(c(e,t)+c(n,i))/2,o=Math.min(8,Math.max(1,Math.round(f/7))),l=Math.max(1,Math.round((c(e,n)+c(t,i))/3)),u=8,h=(m,p,g,x,y)=>[m[0]+g*(p[0]-m[0]),m[1]+x,m[2]+g*(p[2]-m[2]),y,g*o,-3,m[6]],d=[];for(let m=0;m<o;m++){const p=(m+.5)/o,g=h(e,t,p,0,0),x=h(n,i,p,0,l);let y,b;for(let w=0;w<=u;w++){const M=(m+w/u)/o,z=r*(1-(2*w/u-1)**2),S=h(e,t,M,z,0),v=h(n,i,M,z,l);w&&(a(y,S,v,b),d.push([y,g,S],[b,v,x])),y=S,b=v}}s(d)}function gf(e,t,i,n){const r=[],a=new Set;if(!t?.length)return a;for(const s of e){const c=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||c?.length!==4||n?.has(s))continue;const f=Zs(c,De.greenhouse,s.height,!0);if(!f)continue;const[o,l]=c[f.i],[u,h]=c[(f.i+1)%4],[d,m]=c[(f.i+3)%4],[p,g]=c[(f.i+2)%4],x=(Math.hypot(u-o,h-l)+Math.hypot(p-d,g-m))/2,y=(d-o+p-u)/2,b=(m-l+g-h)/2,w=Math.hypot(y,b);if(x<4||x>10||w<16||w<2.8*x||i?.some(S=>c.some(v=>Ge(S,v,!0)===0))||Ds(s,s.height,t)!==De.barn)continue;const[M,z]=c.reduce(([S,v],[k,C])=>[S+k/4,v+C/4],[0,0]);r.push({block:s,cx:M,cy:z,w:x,l:w,dx:y/w,dy:b/w})}for(const s of r){let c,f;for(const o of r){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const l=o.cx-s.cx,u=o.cy-s.cy,h=l*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(l*s.dx+u*s.dy)>.15*s.l||(h<0?c=o:f=o)}if(c&&f)for(const o of[c,s,f])a.add(o.block)}return a}function vf(e,t){let i=1/0,n;for(let r=0;r<e.length;r++){const a=e.at(r-1),s=e[r],c=s[0]-a[0],f=s[1]-a[1],o=Math.hypot(c,f);if(o<3)continue;const l=-f/o,u=c/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,m=p=>{p<i&&(i=p,n={a,b:s,i:r,x:h,z:d,nx:l,nz:u,width:o})};m(200-Math.min(o,100));for(const[p,g,x,y,b]of t){if(Math.abs(h-p)>80+Math.abs(x)||Math.abs(d-g)>80+Math.abs(y))continue;const w=Math.min(1,Math.max(0,((h-p)*x+(d-g)*y)*b)),M=p+w*x-h,z=g+w*y-d,S=Math.hypot(M,z),v=(l*M+u*z)/S;S<70&&v>.45&&m(S+14*(1-v)-Math.min(20,o)*.28)}}return n}function xf(e,t){const i=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const r=n.points.map(t);for(let a=1;a<r.length;a++){const[s,c]=r[a-1],f=r[a][0]-s,o=r[a][1]-c,l=f*f+o*o;if(l>.01&&i.push([s,c,f,o,1/l]),i.length>=1200)return i}}return i}const st=[255,255,255],qn=[32,34,39],Qa=[102,46,145],bf=[155,203,58],Qt=[11,66,130],Et=[255,194,23],yf=[0,109,86],Ro=[203,39,47],wf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,st,Qa,1.05,[[0,.16,Qa],[.84,.16,bf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],st,1.02,[[0,.1,Qt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,st,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,yf],[.67,.26,Ro]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,qn,Et,1,[[.89,.11,Et]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Et,Qt,1.08,[[0,.15,Qt],[.85,.15,Qt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Ro,st,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Et,st,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Qt,st,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,qn,Et,1,[[.86,.14,Et]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],st,1,[[.88,.12,Ro]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,qn,Et,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,qn,st,1.08,[[.93,.07,Et]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],st,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],st,1.12,[[0,.12,Et]],"left"],["bank",/^신한은행/,[18,75,173],st,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],st,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],st,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,st,Qt,1,[[0,.085,Qt]],"center"]],es=e=>"rgb("+e.join(",")+")";function Mf(e,t){for(const[i,n,r,a,s,c,f]of wf){if(t!==i&&!(t==="store"&&i==="convenience"))continue;const o=n.exec(e);if(!o)continue;const l=e.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:r,letter:a,height:s,stripes:c,layout:f}}}function kf(e,t,i,n){const{title:r,branch:a,board:s,letter:c,stripes:f,layout:o}=t,l=(p,g,x,y,b)=>{e.fillStyle=es(p),e.fillRect(g,x,y,b)};l(s,0,0,i,n);for(const[p,g,x]of f)l(x,0,n*p,i,n*g);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,m=u?i*.08:a?i*.36:i*.5;h&&l(st,.08*i,0,.84*i,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=es(c),e.fillText(r,m,n*.51,i*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,i*.89,n*.54,i*.245))}function ts(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Sf({a:e,b:t,nx:i,nz:n,height:r,levels:a,base:s=0,owner:c,shops:f,project:o},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=r/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const m of f){const{name:p,kind:g,floor:x=1}=m;if(!Number.isInteger(x)||x<1||x>a||typeof p!="string"||!p.trim())continue;d.has(x)||d.set(x,new Map);let y=1/0;if(o&&m.point?.every(Number.isFinite)){const[b,w]=o(m.point);y=(b-e[0])*n-(w-e[1])*i}d.get(x).set(p,{name:p,kind:g,along:y})}for(const[m,p]of d){const g=m>1,x=.86*u/p.size;let y=0;const b=[...p.values()];o&&b.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of b){const z=g?null:Mf(w,M),S=g?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),v=s+(g?(m-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(y+++.5)/p.size;l.push({profile:z,owner:c,name:w,kind:M,glass:g,nx:i,nz:n,y:v,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+i*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function zf(e,{profile:t,name:i,kind:n,glass:r,w:a,h:s},c,f,o,l){if(e.save(),e.translate(c,f),e.scale(o/a,l/s),t){kf(e,t,a,s),e.restore();return}const u=!r&&/pharmacy|약국/.test(n)&&a>2*s?s:0;r||(e.fillStyle=ts(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=ts(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",r&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(i,d,s/2,h)),e.fillText(i,d,s/2,h),e.restore()}const Xn=()=>{};function Cf(e,t){if(!globalThis.document||!t?.length)return Xn;const i=[];for(const b of t)b.shops?.length&&Sf(b,i);if(!i.length)return Xn;const n=document.createElement("canvas"),r=Math.ceil(Math.sqrt(i.length/6)),a=Math.ceil(i.length/r),s=Math.min(768,Math.floor(2048/r)),c=Math.min(128,Math.floor(2048/a));if(c<10)return Xn;n.width=r*s,n.height=a*c;const f=n.getContext("2d");if(!f)return Xn;f.textAlign="center",f.textBaseline="middle";const o=[],l=[],u=[];i.forEach((b,w)=>{const{x:M,y:z,z:S,nx:v,nz:k,w:C,h:j}=b,U=w%r*s+3,A=Math.floor(w/r)*c+3;zf(f,b,U,A,s-6,c-6);for(const[P,N]of[[0,0],[1,0],[1,1],[0,1]]){const W=(P-.5)*C;o.push(M+k*W,z+(N-.5)*j,S-v*W),l.push((U+(e.scale.x<0?1-P:P)*(s-6))/n.width,1-(A+(1-N)*(c-6))/n.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const h=new At;h.setAttribute("position",new Ke(o,3)),h.setAttribute("uv",new Ke(l,2)),h.setIndex(u);const d=new uo(n);d.colorSpace=ho,d.anisotropy=4;const m=new oa({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new mt(h,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function x(){if(g)return;let b=0;const w=h.index;for(let M=0;M<i.length;M++)i[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),b),b+=6);w.needsUpdate=!0,h.setDrawRange(0,b),p.visible=b>0}x();function y(){g||(g=!0,e.remove(p),h.dispose(),m.dispose(),d.dispose())}return y.sync=x,y}function Af(e,t,i,n,r,a,s){const c=r-i,f=s-n;let[o,l]=e.at(-1);for(const[u,h]of e){const d=u-o,m=h-l,p=c*m-f*d;if(Math.abs(p)>1e-8){const g=((o-i)*m-(l-n)*d)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const x=((o-i)*f-(l-n)*c)/p;if(x>=0&&x<=1)return!0}}o=u,l=h}return!1}function ns({mesh:e,parts:t},i,n,r,a,s){let c=!1,f=0;for(const h of t){const d=s||!i.some(([m,p])=>h.rings.some(g=>Af(g,h.H,m,p,n,r,a)));d&&f++,h.mesh.visible!==d&&(h.mesh.visible=d,c=!0)}if(!c)return!1;if(e.visible=f>0,!f)return!0;const o=e.geometry;if(f===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new yn(d,1).setUsage(wi))}const l=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)l.array[u++]=d;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const os=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function jf(e){const t=new Map,i=[];function n(r,a,s){const c=r,f=a==="ipark2021";if(t.has(c))return t.get(c);const o=document.createElement("canvas"),l=a==="raemian2021"?384:128;o.width=f?l:512,o.height=f?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),f&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(r).width));u.font="bold "+h+"px sans-serif",u.fillText(r,0,0);const d=new uo(o);d.colorSpace=ho,d.anisotropy=4;const m=new oa({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,m),os.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*g,y=p.naturalHeight*g;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-x/2,-y/2,x,y),f){const b=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=a,d.needsUpdate=!0,e?.()},p.src=os.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(r,a,s,c,f,o,l,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,l);if(lo(d)<6)return;const m=h?.mark,p=n(s,m,h?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,y=u*(h?.signHeight??.78),b=Math.min(d*(2-2*x-.09),g===4?2.3:m?7.6:9.6,(u-y-.55)*2/g);if(b<=0)return;const w=new mt(new vn(b,b*g),p);w.name="단지 외벽 · "+s,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(c+o*x-l*.07/d,y+(a.base||0),f+l*x+o*.07/d),w.rotation.y=-Math.atan2(l,o),w.scale.x=-1,i.push({owner:a,mesh:w}),r.add(w)},show(r){for(const{mesh:a,owner:s}of i)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const Uf=900,Yn=.72,as=12;function Pf(e){const t=e.length,i=e.map(([c,f],o)=>{const[l,u]=e[(o+1)%t],h=Math.hypot(l-c,u-f);return{x:c,z:f,l:h,dx:(l-c)/h,dz:(u-f)/h}});let n=1/0,r=1;const a=[];for(let c=0;c<t;c++){const f=i.at(c-1),o=i[c],l=1+f.dx*o.dx+f.dz*o.dz;if(l<.22)return null;const u=(f.dz+o.dz)/l,h=-(f.dx+o.dx)/l;r=Math.max(r,Math.hypot(u,h)),a.push([u,h]);for(const d of i){if(d===f||d===o)continue;const m=o.x-d.x,p=o.z-d.z,g=Math.max(0,Math.min(d.l,m*d.dx+p*d.dz));n=Math.min(n,Math.hypot(m-g*d.dx,p-g*d.dz))}}const s=Math.min(.26,.41*n/r);return s>=.075?{edges:i,inner:a.map(([c,f],o)=>[i[o].x+s*c,i[o].z+s*f])}:null}function Bf(e){const t=e.reduce((s,c)=>s+c.x,0)/e.length,i=e.reduce((s,c)=>s+c.z,0)/e.length;let n=null,r=-1/0;function a(s,c){let f=!1,o=1/0;for(const u of e){const h=s-u.x,d=c-u.z,m=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-m*u.dx,d-m*u.dz)),u.z>c!=u.z+u.dz*u.l>c&&h<d*u.dx/u.dz&&(f=!f)}const l=Math.min(o,6)-.06*Math.hypot(s-t,c-i);f&&o>4.16&&l>r+1e-6&&(r=l,n=[s,c])}a(t,i);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function Df({ring:e,H:t,U:i,V:n,shell:r,roof:a,quad:s,budget:c}){const f=e.length,o=2*f;if(f>36||o>c)return null;const l=Pf(e);if(!l)return null;const{inner:u,edges:h}=l,d=a.clone().multiplyScalar(.52),m=r.clone().multiplyScalar(1.09),p=([v,k])=>{const C=v-e[0][0],j=k-e[0][1];return[v,t+Yn,k,(C*i+j*n)/4,(-C*n+j*i)/4,-1]},g=([v,k],C)=>[v,t+C,k];for(let v=0,k=f-1;v<f;k=v++)s(p(e[k]),p(e[v]),p(u[v]),p(u[k]),m),s(g(u[v],0),g(u[k],0),g(u[k],Yn),g(u[v],Yn),d);const x={rise:Yn,quads:o};if(t<24||c-o<as)return x;const y=Bf(h);if(!y)return x;const b=(v,k,C,j=!1)=>[y[0]+v*i-k*n,t+C,y[1]+v*n+k*i,v/3,k/3,j?-1:0],w=(v,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,U])=>b(j*(2.45+k),U*(1.65+k),v,C)),M=w(.035,0),z=w(1.93,0),S=w(2.12,.09);s(...w(.035,.29),d);for(let v=0,k=3;v<4;k=v++)s(M[k],M[v],z[v],z[k],r),s(z[k],z[v],S[v],S[k],d);s(...w(2.12,.09,!0),m);for(const v of[-1.68,1.68])s(b(-1.5,v,.93),b(-.1,v,.93),b(-.1,v,1.52),b(-1.5,v,1.52),d);return x.quads+=as,x}const Js=new Set(["trunk","primary","secondary","tertiary"]),Rf=new Set(["minor","residential","unclassified","service"]),If=new Set(["minor","residential","unclassified"]),Ff=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),_f=new Set(["school","university","college","kindergarten","civic","government","public"]),Ef=new Set(["school","kindergarten","hospital","civic"]),Lf=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,go=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Nt=e=>!!e&&e!=="no"&&e!=="0",vo=e=>Nt(e.bridge)||Nt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Vf(e){const t=Js.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Nt(e.motorroad);return(t||Rf.has(e.roadClass))&&!Nt(e.ramp)&&!Nt(e.motorroad)&&!vo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ss(e){return!e?.roadClass||Nt(e.ramp)||Nt(e.motorroad)||vo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Js.has(e.roadClass)&&!If.has(e.roadClass)?!1:Ns(e).centerline}function Nf(e){return Ff.has(e?.roadClass)&&!Nt(e.ramp)&&!Nt(e.motorroad)&&!vo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Tf(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||vo(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(go))return;const n=i.map(t),[r,a]=n[0],[s,c]=n.at(-1),f=Math.hypot(s-r,c-a);if(!Number.isFinite(f)||f<2||f>74)return;const o=(s-r)/f,l=(c-a)/f;let u=0;for(const[h,d]of n){const m=(h-r)*o+(d-a)*l;if(m<u-.06||Math.abs((h-r)*l-(d-a)*o)>.62)return;u=m}return{x:r,z:a,dx:o,dz:l,length:f,kind:e.kind,half:e.kind===3?2.5:1.7}}function ta(e,t,i=Vf){const n=[];for(const r of e.roads){if(!r||!i(r)||!Array.isArray(r.points)||r.points.length<2)continue;if(n.length+r.points.length>6144)return[];if(!r.points.every(go))continue;const a=r.points.map(t),s=r.width/2,c=Es(a,s+.45),f=[];let o=0;for(let l=1;l<a.length;l++){const[u,h]=a[l-1],[d,m]=a[l],p=Math.hypot(d-u,m-h);if(!Number.isFinite(p)||p<.01)continue;const g=(d-u)/p,x=(m-h)/p,y={x:u,z:h,dx:g,dz:x,len:p,start:o,r:s,line:r,edges:f,p:c[l-1],q:c[l]};f.push(y),n.push(y),o+=p}}return n}function Wf(e,t){const i=[];for(const n of t){const r=n.dz*e.dx-n.dx*e.dz;if(Math.abs(r)<.86)continue;const a=e.x-n.x,s=e.z-n.z,c=(s*e.dx-a*e.dz)/r;if(c<-.001||c>n.len+.001)continue;const f=(s*n.dx-a*n.dz)/r,o=f*Math.abs(r),l=(e.length-f)*Math.abs(r);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(c,n.len));if(i.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(i.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(r>0?o:l)-.12),m=Math.min(h,(r>0?l:o)-.12);m-d<2||i.push({e:n,at:u,s:f,lo:d,hi:m,skew:(n.dx*e.dx+n.dz*e.dz)/r})}return i.sort((n,r)=>n.s-r.s),i.some((n,r)=>r&&n.s-i[r-1].s<n.e.r+i[r-1].e.r-.1)?[]:i}function Qs(e,{e:t,at:i,lo:n,hi:r,skew:a},s,c,f){const o=Math.min(e.half,t.r*.88),l=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((r-n)/.92)),h=(r-n)/u,d=e.kind===1?0:.245*h,m=[];let p=1/0,g=-1/0;for(let x=0;x<u;x++){const y=n+x*h+d,b=n+(x+1)*h-d,w=i+(y+b)*a*.5,M=e.kind===1?(b-y)*a*.5:0;for(const[z,S]of l){const v=w+z,k=w+S,C=v-Math.abs(M),j=k+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=j)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=f)return;const A=(P,N)=>{const W=Math.min(1,Math.max(0,(P-U.start)/U.len)),L=(U.p?.[0]??U.dz)*(1-W)+(U.q?.[0]??U.dz)*W,E=(U.p?.[1]??-U.dx)*(1-W)+(U.q?.[1]??-U.dx)*W;return[U.x+U.dx*U.len*W+N*L,.132,U.z+U.dz*U.len*W+N*E]},D=[A(v+M,b),A(v-M,y),A(k-M,y),A(k+M,b)];if(![0,2].some(P=>D.every(N=>N[P]>(P===0?s:c)/2+.35)||D.every(N=>N[P]<-(P===0?s:c)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:p,end:g}:null}function Io(e,t,i){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(i-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-i)**2}function is(e,t){if(!Array.isArray(e)||e.length<3||!e.every(go))return null;let i=0,n=0;for(const r of e){const[a,s]=t(r);i+=a,n+=s}return[i/e.length,n/e.length]}function Of(e,t,i,n,r,a,s,c,f){const o=ta(e,t,ss);if(!o.length||s.length>=c)return;const l=ta(e,t,Nf),u=new Map;for(const y of o)u.has(y.line)||u.set(y.line,{line:y.line,edges:y.edges,total:y.edges.at(-1).start+y.edges.at(-1).len});const h=[...u.values()];function d(y,b,w){if(s.length>=c||b<2.4||b>y.total-2.4)return!1;const M=r.get(y.line)||[];if(M.some(([X,J])=>b>X-w&&b<J+w))return!1;const z=y.edges.find(X=>b>=X.start&&b<=X.start+X.len);if(!z||z.r<2.75)return!1;const S=b-z.start,v=z.x+z.dx*S,k=z.z+z.dz*S;if(f.some(X=>{const J=Math.hypot(X[0]-v,X[1]-k),de=X.length>=4?Math.abs(X[2]*z.dx+X[3]*z.dz)>.7:!0;return J<(de?10.5:4.8)}))return!1;const C=-z.dz,j=z.dx,U=z.r+1.2,A=v-C*U,D=k-j*U,P=v+C*U,N=k+j*U;if(ra([A,D],[P,N],i/2+.45,n/2+.45))return!1;for(const X of l){if(X.line===y.line)continue;const J=(X.r+1.05)**2;if(Io(X,v,k)<J||Io(X,v-C*(z.r*.7),k-j*(z.r*.7))<J||Io(X,v+C*(z.r*.7),k+j*(z.r*.7))<J)return!1}const W={x:A,z:D,dx:C,dz:j,length:U*2,kind:2,half:1.65},L=z.r-.42;if(L*2<2)return!1;const E={e:z,at:b,s:U,lo:-L,hi:L,skew:0},F=Qs(W,E,i,n,c-s.length);return!F||M.some(([X,J])=>X<F.end+.1&&J>F.start-.1)?!1:(M.push([F.start-.1,F.end+.1]),r.set(y.line,M),f.push([v,k,z.dx,z.dz]),a&&zs(a,W,E),s.push(...F.pieces),!0)}function m(y,b,w){let M=1/0,z=0;for(const S of y.edges){const v=Math.max(0,Math.min(S.len,(b-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*v-b)**2+(S.z+S.dz*v-w)**2;k<M&&(M=k,z=S.start+v)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const y of[...e.buildings||[],...e.extra||[]]){if(!_f.has(y?.building))continue;const b=is(y.points,t);b&&p.push(b)}for(const y of e.places||[])go(y?.point)&&(y.category?Ef.has(y.category):Lf.test(String(y.name||"").trim()))&&p.push(t(y.point));p.sort((y,b)=>y[0]*y[0]+y[1]*y[1]-b[0]*b[0]-b[1]*b[1]);for(const[y,b]of p){if(s.length>=c)break;let w=null,M=null;for(const z of h){const S=m(z,y,b);S.dist<=48&&(!M||S.dist<M.dist)&&(w=z,M=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(d(w,M.station+z,26))break}}const g=[];for(const y of h)for(const b of y.edges)for(const w of l){if(w.line===y.line||!ss(w.line))continue;const M=b.dx*w.dz-b.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const S=w.x-b.x,v=w.z-b.z,k=(S*w.dz-v*w.dx)/M,C=(S*b.dz-v*b.dx)/M;if(k<-w.r*.85||k>b.len+w.r*.85||C<-b.r*.85||C>w.len+b.r*.85)continue;const j=b.start+Math.max(0,Math.min(b.len,k)),U=b.x+b.dx*Math.max(0,Math.min(b.len,k)),A=b.z+b.dz*Math.max(0,Math.min(b.len,k));if(g.some(F=>F.chain===y&&Math.abs(F.at-j)<22))continue;const D=Math.abs(b.dx*w.dx+b.dz*w.dz),P=(w.r+b.r*D)/z+3.4,N=w.start+C,W=w.edges.at(-1).start+w.edges.at(-1).len-N,L=N>b.r+8&&W>b.r+8&&w.edges.every(F=>F.start+F.len<=N-b.r-8||F.start>=N+b.r+8||w.dx*F.dx+w.dz*F.dz>.995),E=b.r>=4.25&&w.r>=3.75&&j>P+8&&y.total-j>P+8&&L;g.push({chain:y,at:j,ix:U,iz:A,setback:P,fourWay:E,d2:U*U+A*A})}g.sort((y,b)=>y.d2-b.d2);for(const y of g){if(s.length>=c)break;const b=[y.at-y.setback,y.at+y.setback].map(M=>{const z=y.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):y.ix,v=z?z.z+z.dz*(M-z.start):y.iz;return{st:M,d2:S*S+v*v}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of b)if(d(y.chain,M,24)&&(w++,!y.fourWay||w>=2))break}const x=[];for(const y of e.buildings||[]){if(!y||y.industrial)continue;const b=is(y.points,t);b&&h.some(w=>m(w,b[0],b[1]).dist<=45)&&x.push(b)}if(x.length>=5){const y=new Uint8Array(x.length),b=[];for(let w=0;w<x.length;w++){if(y[w])continue;const M=[x[w]];y[w]=1;for(let z=w+1;z<x.length;z++)!y[z]&&Math.hypot(x[z][0]-x[w][0],x[z][1]-x[w][1])<=38&&(y[z]=1,M.push(x[z]));if(M.length>=5){const z=M.reduce((v,k)=>v+k[0],0)/M.length,S=M.reduce((v,k)=>v+k[1],0)/M.length;b.push([z,S])}}b.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of b){if(s.length>=c)break;let z=null,S=null;for(const v of h){const k=m(v,w,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=v,S=k)}if(z){for(const v of[0,-6,6,-12,12])if(d(z,S.station+v,38))break}}}}function Gf(e,t,i,n,r=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,c=[],f=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=ta(e,t);if(l.length){let u=18e4;const h=new Map;for(const m of e.crossings){const p=Tf(m,t);if(!p)continue;const g=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(ra([p.x,p.z],[g,x],i/2+.35,n/2+.35))continue;const y=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(y)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+x)/2,h.set(y,p))}const d=[...h.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of d.slice(0,192)){if((u-=l.length)<0||c.length>=s)break;for(const p of Wf(m,l)){const g=p.e.line,x=f.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const y=Qs(m,p,i,n,s-c.length);if(!y||x.some(([w,M])=>w<y.end+.1&&M>y.start-.1))continue;x.push([y.start-.1,y.end+.1]),f.set(g,x);const b=p.at-p.e.start;o.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),a&&zs(a,m,p),c.push(...y.pieces)}}}}Of(e,t,i,n,f,a,c,s,o);for(const[l,u]of f)r.set(l,[...r.get(l)||[],...u].sort((h,d)=>h[0]-d[0]));return c}const Hf=new _e(5398890),qf=new _e(12502728),Fo=new _e(3752776),Kn=.12,hn=.24,$n=.31;function Xf(e,t,i,n,r,a=Hf){const s=[];for(const[h,d]of e){const m=s.at(-1);if(!m){s.push({x:h,z:d,along:0});continue}const p=h-m.x,g=d-m.z,x=Math.hypot(p,g);x<.01||(m.n=[g/x,-p/x],s.push({x:h,z:d,along:m.along+x}))}if(s.length<2)return;const c=s.at(-1).along,f=Math.min(1.5,c/3),o=[],l=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],m=s[h-1]?.n||d.n,p=d.n||m,g=m[0]*p[0]+m[1]*p[1];d.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),d.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),o.push([d.x-d.nx*t,d.z-d.nz*t]),l.push([d.x+d.nx*t,d.z+d.nz*t])}r.push({pts:o.concat(l.reverse()),H:hn});for(let h=1;h<s.length;h++){const d=s[h-1],m=s[h],p=m.along-d.along,g=(y,b,w,M=0,z=0)=>{const S=(y-d.along)/p,v=Math.max(0,Math.min(1,y/f,(c-y)/f));return[d.x+(m.x-d.x)*S+b*(d.nx+(m.nx-d.nx)*S),w===0?0:Kn+(w-Kn)*v,d.z+(m.z-d.z)*S+b*(d.nz+(m.nz-d.nz)*S),b,y,M,z]},x=y=>n(g(y,-u,Kn),g(y,u,Kn),g(y,u,0),g(y,-u,0),Fo);h===1&&x(0),h===s.length-1&&x(c);for(const[y,b,w]of _s(i,d.along,p)){let M=d.along+y*p;const z=d.along+b*p;for(const S of[f,c-f,z])if(!(S<=M||S>z)){n(g(M,t,hn,t,w),g(M,-t,hn,t,w),g(S,-t,hn,t,w),g(S,t,hn,t,w),a);for(const v of[-1,1]){const k=(C,j,U,A,D)=>n(g(M,C*v,j),g(S,C*v,j),g(S,U*v,A),g(M,U*v,A),D);k(t,hn,t+.12,$n,Fo),k(t+.12,$n,u,$n,qf),k(u,$n,u,0,Fo)}M=S}}}}const Yf=`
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
`;function Kf(){const e=new tn({side:an}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=n=>{t.value=+(n==="rain"),i.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:i}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Yf)},e}function $f(e,t,i){if(!e.length)return null;const n=[],r=[];let a=0,s=0;function c(h,d,m){for(const p of[h,d,m])n.push(p[0],p[1],p[2]),r.push(p[3],p[4],p[5],p[6])}function f(h,d,m,p){c(h,d,m),c(m,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:m,kind:p,height:g,agri:x,stone:y,residential:b,dropA:w,dropB:M,side:z,normalA:S,normalB:v,bands:k,backLimit:C}of e){let le=function(G,re,_,he,O,ve){const Be=ze=>[[-_,he],[-_,O],[_,O],[_,he]].map(([Ie,$])=>{const te=ue(ze,Ie,$);return te[6]=ve,te}),Ce=Be(G),ke=Be(re);for(let ze=0;ze<4;ze++){const Ie=(ze+1)%4;f(Ce[ze],Ce[Ie],ke[Ie],ke[ze])}f(...Ce),f(...ke.reverse())},ie=function(G){E?E!==2&&f(...G):(f(G[0],G[1],G[3],G[6]),c(G[1],G[2],G[3]),f(G[3],G[4],G[5],G[6]))};const[j,U]=t(h),[A,D]=t(d),P=Math.hypot(A-j,D-U),N=(A-j)/P,W=(D-U)/P,L=m*.5,E=p==="retaining"&&y?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],F=E===2?x?-(g??1.5):g??1.31:L,X=G=>{if(!G)return[-W,N];const re=t(G);return[re[0]-o[0],re[1]-o[1]]},J=X(S),de=X(v),ue=(G,re,_)=>{const he=G/P,O=J[0]*(1-he)+de[0]*he,ve=J[1]*(1-he)+de[1]*he;return[j+N*G+O*re,_,U+W*G+ve*re,G,E?_:re*z,F,E]};if(E?s+=P:a+=P,p==="guardrail"){const G=Math.max(1,Math.ceil(P/5));for(let re=0;re<G;re++)le(P*re/G,P*(re+1)/G,.065,.45,.77,7);for(let re=.2;re<P;re+=2.5)le(Math.max(0,re-.065),Math.min(P,re+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const G=g??2,re=i?Math.min(1.65,Math.max(1.05,G*.45)):G,_=i?-1.25:-.45,he=Math.max(1,Math.ceil(P/4));for(let O=0;O<he;O++){const ve=P*O/he,Be=P*(O+1)/he;if(y){le(ve,Be,.24,_,re,10);continue}le(ve,Be,.15,_,re,8),le(ve,Be,.175,re,re+.08,9)}continue}if(p==="block"){const G=g??1.18;if(le(0,P,.105,0,G,4),le(0,P,.125,G,G+.06,6),G>=1.3&&P>=2.4){const re=Math.max(1,Math.round(P/3.2));for(let _=0;_<=re;_++){const he=.18+(P-.36)*_/re;le(he-.16,he+.16,.16,0,G+.12,5),le(he-.19,he+.19,.19,G+.12,G+.18,6)}}continue}if(b){const G=p==="hedge",re=g!=null?g-.085:G?1.1:p==="wall"?1.44:1.03;if(le(0,P,G?.23:.135,0,re,4),le(0,P,G?.27:.175,re,re+.085,6),g==null&&P>=.5){const _=Math.max(1,Math.round((P-.5)/4.2));for(let he=0;he<=_;he++){const O=.25+(P-.5)*he/_;if(he&&P<1.05)break;le(O-.206,O+.206,.206,0,re+.24,5),le(O-.245,O+.245,.245,re+.24,re+.34,6)}}if(!G)continue}const Me=k?.length?_r(k,P):null,ye=G=>{const re=p==="hedge",_=p==="fence",he=Math.min(1,w?G:1,M?P-G:1);if(!E){const ke=Me?.depth(G)??0,ze=C??L,Ie=Math.min(he,1-ke),$=.126+.144*Ie,te=[ue(G,(-L-.15)*z,.06),ue(G,(-L-.15)*z,$-.022),ue(G,(-L-.127)*z,$),ue(G,(-L-.025)*z,$),ue(G,-L*z,.126+.124*Ie),ue(G,ze*z,.126+.124*he),ue(G,ze*z,.06)];if(ke)for(const Y of te)Y[6]=-ke;return te}const O=re?(b?1.49:.94)+.055*Math.sin((j+U+G)*1.7):g??1.31,ve=re?(b?.22:L)*(.81+.07*Math.sin(j+3*G+U)):L;if(_)return[ue(G,0,0),ue(G,0,O)];const Be=b?1.185:0,Ce=b?.2:L;return[ue(G,-Ce,Be),ue(G,-ve,O),ue(G,ve,O),ue(G,Ce,Be)]},ce=[0];if(p==="hedge")for(let G=1.6;G<P-.25;G+=1.6)ce.push(G);if(!E){const G=Math.min(1,P/2);w&&ce.push(G),M&&P-G>ce.at(-1)&&ce.push(P-G)}if(Me){ce.push(...Me.rows),ce.sort((G,re)=>G-re);for(let G=ce.length-1;G>0;G--)ce[G]-ce[G-1]<.001&&ce.splice(G,1)}ce.push(P);let Pe=ye(0);S||ie(Pe);for(const G of ce.slice(1)){const re=ye(G);for(let _=1;_<re.length;_++)f(Pe[_-1],Pe[_],re[_],re[_-1]);Pe=re}v||ie(Pe)}const l=new At;l.setAttribute("position",new Ke(n,3)),l.setAttribute("edge",new Ke(r,4)),i?co(l,i):l.computeVertexNormals();const u=new mt(l,Kf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function Zf(e,t,i,n,r,a){const s=e.flat(),c=new Map,f=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(c.has(d))return c.get(d);const m=s[u].map((x,y)=>(x+s[h][y])/2);let p=1/0;for(const x of e)p=Math.min(p,Vo(x,m,!0).min);const g=[...m,Math.sqrt(p)];return c.set(d,g),g}function l(u,h,d){for(const[m,p,g]of[u,h,d])n.push(m,i,p),r.push(.07,.117,.102),a.push(g)}for(const[u,h,d]of t){if(s.length>192){l([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const m=o(u,d),p=o(d,h),g=o(h,u);l(f(u),m,g),l(m,f(d),p),l(g,p,f(h)),l(m,p,g)}}function Jf(e,t){e.geometry.setAttribute("bankDistance",new Ke(t,1)),e.material.onBeforeCompile=i=>{i.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Ht=.06,rs={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Qf={beach:Ht+.001,estate:Ht-.02,field:Ht-.002,grass:Ht,park:Ht+.002,wood:Ht+.004,water:Ht+.006};function fo([e,t],i){let n=!1;for(let r=0,a=i.length-1;r<i.length;a=r++){const[s,c]=i[a],[f,o]=i[r];c>t!=o>t&&e<s+(f-s)*(t-c)/(o-c)&&(n=!n)}return n}function mn([e,t],i,n,r=!0){for(let a=r?0:1,s=r?i.length-1:0;a<i.length;s=a++){const[c,f]=i[s],o=i[a][0]-c,l=i[a][1]-f,u=Math.max(0,Math.min(1,((e-c)*o+(t-f)*l)/(o*o+l*l||1)));if((e-c-o*u)**2+(t-f-l*u)**2<n*n)return!0}return!1}function Zn(e,{points:t,holes:i},n){return mn(e,t,n)||fo(e,t)&&!i?.some(r=>r?.length>=3&&fo(e,r)&&!mn(e,r,n))}function Jn(e,t,i,n,r,a){if(!i.length)return;const s=new At;s.setAttribute("position",new Ke(i,3)),s.setAttribute("color",new Ke(n,3)),s.computeVertexNormals();const c=new aa({vertexColors:!0,roughness:r,side:an}),f=new mt(s,c);f.name=t,f.userData.siteBackdrop=f.userData.__noGtao=!0,f.receiveShadow=!0,e.add(f)}function eu(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(r=>Ct(r,a=>a,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const n=r=>Math.round(r*1e6)/1e6;try{return En.union(...i.map(r=>r.map(a=>a.map(([s,c])=>[n(s),n(c)])))).map(([r,...a])=>({kind:"park",points:r,holes:a}))}catch{return t}}function ei([e]){const t=e.map(n=>n[0]),i=e.map(n=>n[1]);return[Math.min(...t),Math.min(...i),Math.max(...t),Math.max(...i)]}function tu(e,t){const[i,n,r,a]=ei(e.rings),s=t.filter(({box:[c,f,o,l]})=>c<r&&f<a&&o>i&&l>n);if(!s.length)return[e];try{return En.difference(e.rings,...s.map(c=>c.rings)).map(([c,...f])=>Ct({points:c,holes:f},o=>o,8192)).filter(Boolean)}catch{return[e]}}function nu(e,t,i,n){const{rings:r}=e;if(!In(r[0],i,n,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=i/2+.4,s=n/2+.4;try{return En.difference(r,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([f,...o])=>Ct({points:f,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Xt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*ou(e,t,i=!1){const n=e.points.map(l=>l[0]),r=e.points.map(l=>l[1]),a=i&&e.kind==="wood"?6.5:9,s=a*.22,c=Math.max(...n),f=Math.max(...r),o=[];for(let l=Math.floor(Math.min(...n)/a)*a;l<=c;l+=a)for(let u=Math.floor(Math.min(...r)/a)*a;u<=f;u+=a){const h=Math.round(l*487+u),d=[l+Xt(h)*2*s-s,u+Xt(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((l,u)=>Xt(l.seed+31)-Xt(u.seed+31));else if(e.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Xt(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function au({data:e,edges:t=[],bearing:i=0,offset:n=[0,0],w:r,d:a,shore:s,level:c,continuous:f=!1}){const o=new wn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(_=>_?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return o;const u=_=>nn(_,i,n),h=[],d=[],m=[],p=[],g=[],x=[],y=[],b=[],w=[],M=[],z=[],S=[],v=[],k=[],C=i*Math.PI/180,j=Math.cos(C),U=Math.sin(C),A=[],D=(e.full?.land||e.land||[]).filter(_=>_.kind==="water"&&_.points?.length),P=eu(e.land||[]).sort((_,he)=>Ge(_,n,!0)-Ge(he,n,!0)),N=(e.estates||[]).filter(_=>_.points.length<=512).sort((_,he)=>Ge(_,n,!0)-Ge(he,n,!0)).slice(0,20).map(_=>({..._,kind:"estate"})),W=(e.land||[]).filter(_=>_.kind==="field"&&_.points?.length).map(_=>Ct(_,u,2048)).filter(Boolean).map(({rings:_})=>({rings:_,box:ei(_)}));for(const _ of[...P,...(e.land||[]).filter(he=>he.kind!=="park"),...N]){if(s&&_.kind==="beach"||!Object.hasOwn(rs,_.kind)||!_.points?.length)continue;const he=Ct(_,u,2048);if(!he)continue;const O=_.kind==="water"&&_.ocean===!0;let ve=nu(he,O?"ocean":_.kind,r,a);if(O&&y.push(_),f&&_.kind==="wood"&&e.coverGrid?.some(Ie=>_.points.every(([$,te])=>$>=Ie.west-.01&&$<=Ie.east+.01&&te>=Ie.south-.01&&te<=Ie.north+.01))){ve.length&&A.push(_);continue}if(_.kind==="wood"&&W.length&&(ve=ve.flatMap(Ie=>tu(Ie,W))),!ve.length)continue;const Be=_.kind==="water",Ce=new _e(_.jimok==="답"?9672540:_.jimok==="과"?9279574:rs[_.kind]),ke=Qf[_.kind]+(_.kind==="field"&&_.jimok?.003:0),ze=_.kind==="field"?_.rowNormal??ms(_.points):null;for(const{rings:Ie,faces:$}of ve){if(Be&&_.channel){Zf(Ie,$,ke,S,v,k);continue}const te=Ie.flat();for(const[Y,R,T]of $)for(const Q of[Y,T,R]){const[oe,ne]=te[Q];if(O){g.push(oe,ke,ne),x.push(n[0]-j*oe-U*ne,n[1]+U*oe-j*ne);continue}if(_.kind==="beach"){m.push(oe,ke,ne),p.push(Ce.r,Ce.g,Ce.b);continue}if(!Be){const ae=n[0]-j*oe-U*ne,fe=n[1]+U*oe-j*ne;d.push(ae,fe,_.kind==="estate"?-1:ze?_.jimok==="답"?3:_.jimok==="과"?4:2:_.kind==="wood"?1:0),h.push(ze?ae*ze[0]+fe*ze[1]:0)}(Be?M:b).push(oe,ke,ne),(Be?z:w).push(Ce.r,Ce.g,Ce.b)}}(_.kind==="wood"||_.kind==="park"||_.kind==="estate")&&A.push(_)}for(const _ of l)A.push(_);const L=()=>{Jn(o,"지도 녹지",b,w,.96);const _=o.getObjectByName("지도 녹지");return _&&_.geometry.setAttribute("cover",new Ke(d,3)),_&&_.geometry.setAttribute("rowPhase",new Ke(h,1)),Gs(o,_)};if(Jn(o,"지도 수면",M,z,.34),Jn(o,"지도 수로",S,v,.56),S.length&&Jf(o.children.at(-1),k),m.length){Jn(o,"지도 해변",m,p,1);const _=o.children.at(-1).material;_.onBeforeCompile=he=>{he.vertexShader=`varying vec2 sandPoint;
`+he.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),he.fragmentShader=`varying vec2 sandPoint;
`+he.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const _=new At;_.setAttribute("position",new Ke(g,3)),_.setAttribute("uv",new Ke(x,2));const he=new mt(_,Hi(o,y,s));he.name="지도 바다 · 해안선",he.userData.siteBackdrop=he.userData.__noGtao=!0,o.add(he)}if(!A.length)return L(),o;const E=new Set,F=Ko(),X=Ko(),J=e.full||e,de=t.map(_=>({points:[_.a,_.b],radius:_.width/2})),ue=(e.buildings||[]).filter(_=>_.residential&&_.sign&&_.height>=18),le=[...J.buildings||[],...e.extra||[]],Me=(J.land||[]).filter(_=>_.points?.length),ye=[...new Set([...Me,...e.land||[]])].filter(_=>_.kind==="field"&&_.points?.length);let ce=0;const Pe=!!(f||l.length),ie=Pe?220:96;let G=A.filter(_=>_.kind==="wood").length;for(const _ of A){const he=_.kind==="estate",O=_.kind==="park",ve=O?48:he?96:ie;let Be=ve;if(_.kind==="wood"&&(Be=E.size+Math.ceil((ve-E.size)/Math.max(1,G)),G--),!(E.size>=Be))for(const{p:Ce,seed:ke}of ou(_,n,Pe)){if(E.size>=Be)break;const ze=O?1.68+Xt(ke+2)*1.2:he?1.72+Xt(ke+2)*1.28:1.8+Xt(ke+2)*1.55;if(he){if(ce>=48)break;if(!ue.some(te=>{const Y=Ge(te,Ce,!0);return Y>16&&Y<361})||Me.some(te=>Zn(Ce,te,ze)))continue}if(E.has(ke)||!fo(Ce,_.points)||mn(Ce,_.points,ze)||_.holes?.some(te=>fo(Ce,te)||mn(Ce,te,ze))||ye.some(te=>Zn(Ce,te,ze))||D.some(te=>Zn(Ce,te,ze))||le.some(te=>Zn(Ce,te,ze))||de.some(te=>mn(Ce,te.points,te.radius+(he?ze:.4),!1))||J.roads?.some(te=>mn(Ce,te.points,ze+(te.width||5)/2+.5,!1)))continue;const[Ie,$]=u(Ce);if(!(Math.abs(Ie)<r/2+ze+1&&Math.abs($)<a/2+ze+1)){if(E.add(ke),he){ce++;const[te,Y]=Ce,R=(T,Q)=>{const oe=te+Q*ze*Math.cos(T),ne=Y+Q*ze*Math.sin(T),[ae,fe]=u([oe,ne]);b.push(ae,Ht-.008,fe),w.push(.14,.21,.075),d.push(oe,ne,-2-Q),h.push(0)};for(let T=0;T<10;T++)R(0,0),R((T+1)*Math.PI/5,1),R(T*Math.PI/5,1)}gl(O||f&&!he?F:X,Ie,$,ze,ke,i*Math.PI/180,_.kind==="wood",c?.(Ie,$)??0)}}}const re=L();return $o(o,"공원 조경 · 위치 추정",F,re),$o(o,"수림 표현 · 위치 추정",X,re),o}const su=.076;function iu(e){let t=0,i=1,n=0;for(let r=0,a=e.length-1;r<e.length;a=r++){const s=e[r][0]-e[a][0],c=e[r][1]-e[a][1],f=Math.hypot(s,c);if(f>t){t=f;const o=s<0||s===0&&c<0?-1:1;i=s*o/f,n=c*o/f}}return[i,n]}function na(e){let t=1/0,i=1/0,n=-1/0,r=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),i=Math.min(i,s),r=Math.max(r,s);return[t,i,n,r]}function ru(e,t,i,n,r){const{rings:a}=e,[s,c,f,o]=na(a[0]),l=[];if(t>0&&i>0&&In(a[0],t,i,a.slice(1))){const u=t/2+.4,h=i/2+.4;l.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=f||u.t<=c||u.b>=o||l.push(u.rings);for(const u of r)u.r<=s||u.l>=f||u.t<=c||u.b>=o||l.push(u.rings);if(!l.length)return[e];try{return En.difference(a,...l).map(([h,...d])=>Ct({points:h,holes:d},m=>m,2048)).filter(Boolean)}catch{return[e]}}const lu=`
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
`;function cu(){const e={value:0},t={value:0},i={value:0},n=new aa({color:4671820,roughness:.95,side:an});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=r=>{e.value=+!!r?.night,t.value=+(r?.weather==="rain"),i.value=+(r?.weather==="snow")},n.onBeforeCompile=r=>{Object.assign(r.uniforms,{siteNight:e,siteWet:t,siteSnow:i}),r.vertexShader=`attribute vec4 parking;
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
      ${lu}
    `)},n}function fu({data:e,project:t,w:i=0,d:n=0,level:r}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],c=[];for(const x of s){if(!x?.points?.length||x.size)continue;const y=Ct(x,t,512);if(!y)continue;const[b,w,M,z]=na(y.rings[0]);c.push({rings:y.rings,l:b-.2,b:w-.2,r:M+.2,t:z+.2})}const f=[],o=[],l=[];let u=0,h=0;const d=new Set;for(const x of a.slice(0,64)){const y=Ct(x,t,2048);if(!y)continue;const b=y.rings[0],w=Math.abs(zt(b))/2;if(w<28)continue;const[M,z,S,v]=na(b),k=[Math.round((M+S)*2),Math.round((z+v)*2),Math.round(w/4)].join(":");if(d.has(k))continue;d.add(k);let[C,j]=iu(b),U=-j,A=C,D=1/0,P=-1/0,N=1/0,W=-1/0;for(const[ce,Pe]of b){const ie=ce*C+Pe*j,G=ce*U+Pe*A;D=Math.min(D,ie),P=Math.max(P,ie),N=Math.min(N,G),W=Math.max(W,G)}if(W-N>P-D){[C,j,U,A]=[U,A,-C,-j],D=1/0,P=-1/0,N=1/0,W=-1/0;for(const[ce,Pe]of b){const ie=ce*C+Pe*j,G=ce*U+Pe*A;D=Math.min(D,ie),P=Math.max(P,ie),N=Math.min(N,G),W=Math.max(W,G)}}const L=P-D,E=W-N,F=(D+P)*.5,X=(N+W)*.5,J=Math.max(0,L*.5-1.05),de=Math.max(0,E*.5-1.05),ue=E>=13.5&&L>=5.5?2:E>=6.2&&L>=5?1:0,le=ue===2?de:ue===1?-de:0,ye=ru(y,i,n,c,l).filter(ce=>Math.abs(zt(ce.rings[0]))/2>=18);if(ye.length){l.push({rings:y.rings,l:M,b:z,r:S,t:v}),u++;for(const ce of ye)h+=Math.abs(zt(ce.rings[0]))/2;for(const ce of ye){const Pe=ce.rings.flat();for(const[ie,G,re]of ce.faces)for(const _ of[ie,re,G]){const[he,O]=Pe[_],ve=he*C+O*j-F,Be=he*U+O*A-X;f.push(he,su,O),o.push(ve,Be,J,le)}}}}if(!f.length)return null;const m=new At;m.setAttribute("position",new Ke(f,3)),m.setAttribute("parking",new Ke(o,4)),r?co(m,r):m.computeVertexNormals();const p=cu(),g=new mt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),g.receiveShadow=!0,g}function uu({data:e,bearing:t=180,offset:i=[0,0],w:n,d:r,terrain:a,connected:s=!1,wake:c}){const f=fc({terrain:a,data:e,bearing:t,offset:i,w:n,d:r,connected:s}),o=new wn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,r/2),o.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=$=>nn($,t,i),m=$l(),p=[],g=jf(c);let x=!1,y=!1;const b=[];function w(){if(g.show(x),y)for(const $ of b)$.visible=!1}const M=f?.connected?qi(e,a):null,{visual:z,junctions:S}=Yo(e),v=new Map,k=Gf(z,d,n,r,S,v),C=Fs(z,d,n,r,i,v,a),j=au({data:z,edges:C,bearing:t,offset:i,w:n,d:r,shore:M,level:f,continuous:!!f?.connected});if(o.add(j),f)for(const $ of j.children)($.name==="지도 녹지"||$.name==="지도 해변"||$.name==="지도 수로")&&co($.geometry,f);const U=fu({data:z,project:d,w:n,d:r,level:f});U&&o.add(U);const A=new Map,D=[],P=new Map;function N($){return A.has($)||A.set($,{pos:[],rgb:[],attr:[]}),A.get($)}function W($,te,Y,R,T){for(const Q of[te,Y,R])$.pos.push(Q[0],Q[1],Q[2]),$.attr.push(Q[3]||0,Q[4]||0,Q[5]||0,Q[6]||0);for(let Q=0;Q<3;Q++)$.rgb.push(T.r,T.g,T.b)}function L($,te,Y,R,T,Q){W($,te,Y,R,Q),W($,R,T,te,Q)}let E=Uf,F=0,X=0,J=0,de=0,ue=0;const le=e.extra?[...e.buildings,...e.extra]:e.buildings,Me=uf(le,$=>{const te=Ct($,d);if(!te)return!1;const{rings:Y}=te;return!In(Y[0],n,r,Y.slice(1))||!$.size&&wa(Y,n,r)}),ye=Bs(e),ce=(e.land||[]).filter($=>$.kind==="field"&&$.points?.length&&["전","답","과"].includes($.jimok)),Pe=ki(le,e.shops),ie=gf(le,ce,e.industrialZones,Pe),G=xf(e.roads||[],d),re=[],_=f?.connected?e.distantBuildings:null;let he=0;for(let $=0;$<le.length+(_?.length||0);$++){const te=$>=le.length,Y=te?_[$-le.length]:le[$];if(!te&&Me.has(Y))continue;const R=Ct(Y,d);if(!R)continue;const{rings:T,faces:Q}=R;if(In(T[0],n,r,T.slice(1))&&(te||Y.size||!wa(T,n,r))){!te&&!Y.size&&J++;continue}const oe=T[0].reduce(([Ee,Ne],[We,He])=>[Ee+We,Ne+He],[0,0]),ne=Pe.get(Y),ae=ne?.length&&!Y.residential&&!Y.industrial,fe=Y.estimated&&!Y.explicitHeight&&!Y.registryHeight&&Y.floors&&Y.height===Y.floors*3,B=Y.building==="house"?2.8:Y.building==="greenhouse"?3.1:Y.building==="barn"?3.8:Y.building==="religious"?4.2:Y.building==="school"?3.6:ae||Y.building==="retail"?3.5:3,K=Y.industrial&&Y.floors===1&&Y.estimated&&!Y.registryHeight&&!Y.explicitHeight?Math.max(6,Y.height):fe?B*Y.floors:Math.min(te?650:400,Math.max(2,Number(Y.height)||7)),q=N(te?"skyline":Math.round(Math.atan2(oe[0],oe[1])*12/Math.PI));let Z=f?f(oe[0]/T[0].length,oe[1]/T[0].length):0;const H={mesh:{visible:!0},start:q.pos.length/3,rings:T,H:K+Z,base:Z};(q.parts??=[]).push(H),te||P.set(Y,H);const me=T[0],xe=me.reduce((Ee,Ne,We)=>{const He=me[(We+1)%me.length];return Math.max(Ee,Math.hypot(Ne[0]-He[0],Ne[1]-He[1]))},0),se=Math.abs(zt(T[0]))/2,we=!!(e?.industrialZones?.length&&Y.points?.length&&e.industrialZones.some(Ee=>Ge(Ee,Y.points[0],!0)===0)),{kind:Ae,seed:je,pitch:Fe,levels:pe,ux:Ue,uy:qe,shell:$e,roof:rt,accent:Bt,design:ft,hall:Ze}=Xl(Y.points,K,Y);H.use=ae?De.shop:Nr(Y,K,{kind:Ae,levels:pe,hall:Ze,district:ye,area:se,span:xe,inIndustrialZone:we,crops:te?null:ce});const Ye=H.use===De.barn&&ie.has(Y);Ye&&(H.use=De.greenhouse);const ee=!!ft||!!Y.levels||!!Y.sign&&Y.residential===!0&&K>=18,{shell:ge,roof:be}=Hl(H.use,je,$e,rt,ee);H.use===De.other&&Y.official&&Y.useGroup==="office"&&!ee&&(H.wallPaint=12);const Oe=te?null:vf(T[0],G);ne&&Oe&&!Y.industrial&&!Y.residential&&re.push({...Oe,project:d,base:Z,height:K-.23,levels:pe,shops:ne,owner:H});const Re=new _e(ge),Le=new _e(be),Ve=Re.clone().multiplyScalar(.68),at=T.flat(),sn=Ae===4||H.use===De.factory||H.use===De.warehouse||H.use===De.barn,gt=-Ue*u+qe*h,ut=-Ue*h-qe*u,Mn=Ee=>{const[Ne,We]=at[Ee],He=Ne-at[0][0],it=We-at[0][1];return[Ne,K,We,(He*gt+it*ut)/(sn?.72:3.6),(-He*ut+it*gt)/5,sn?-2:-1,je]},ti=Y.estimated!==!1,ni=[De.house,De.factory,De.warehouse,De.religious,De.greenhouse,De.barn].includes(H.use),Wt=(Ye||Y.roof!=="flat")&&(Ye||Y.industrial||Y.building||f?.connected&&(Ze>0||ni))&&!te&&!Y.size&&!Y.registryHeight&&!Y.explicitHeight&&ti&&T.length===1&&(pe<=2||H.use===De.religious&&pe<=3)&&Zs(at,H.use,K,Ye),fa=Wt&&H.use===De.greenhouse&&pe===1&&(Ye||!Y.roof);if(fa){if(f){const Ne=(We,He)=>-f(We,He);Ne.connected=f.connected;for(let We=0;We<at.length;We++)Z=Math.max(Z,-Va(Ne,...at.at(We-1),...at[We]));H.base=Z,H.H=Z+K}const Ee=[0,1,2,3].map(Ne=>Mn((Ne+Wt.i)%4));mf(Ee,Wt.rise,(...Ne)=>L(q,...Ne,Le),Ne=>{H.H+=Wt.rise,H.roof={block:Y,end:q.pos.length/3,original:Le};for(const We of Ne)W(q,...We.map(He=>He.slice(0,3)),Re)})}else if(Wt){const[Ee,Ne,We,He]=[0,1,2,3].map(Je=>Mn((Je+Wt.i)%4)),it=(Je,Ot)=>Je.map((rn,vt)=>vt===1?K+Wt.rise:(rn+Ot[vt])/2),et=it(Ee,Ne),tt=it(We,He);L(q,Ee,et,tt,He,Le),L(q,et,Ne,We,tt,Le),H.H+=Wt.rise,H.roof={block:Y,end:q.pos.length/3,original:Le};const Te=Je=>Je.slice(0,3);W(q,Te(Ee),Te(Ne),Te(et),Re),W(q,Te(We),Te(He),Te(tt),Re)}else{for(const[Ee,Ne,We]of Q)W(q,Mn(Ee),Mn(We),Mn(Ne),Le);!te&&!Y.size&&(H.roof={block:Y,end:q.pos.length/3,original:Le})}const Ln=!te&&Y.residential&&K>=18&&T.length===1&&E>0&&Df({ring:T[0],H:K,U:gt,V:ut,shell:Re,roof:Le,quad:(...Ee)=>L(q,...Ee),budget:E});if(Ln&&(E-=Ln.quads),!te)for(const Ee of T)p.push({pts:Ee,H:K,owner:H});const oi=!te&&Y.sign?Pl(T[0],gt,ut):null;for(const Ee of T)for(let Ne=0,We=Ee.length-1;Ne<Ee.length;We=Ne++){const[He,it]=Ee[We],[et,tt]=[Ee[Ne][0]-He,Ee[Ne][1]-it],Te=Math.hypot(et,tt);if(Te<1e-6)continue;const Je=Ee===T[0]&&Ne===Oe?.i,Ot=H.use===De.factory||H.use===De.warehouse||H.use===De.barn,rn=G.length||!Ze?Je:Ee===T[0]&&et*gt+tt*ut<-.8*Ze,vt=(Y.industrial===!0||["factory","warehouse","barn"].includes(Y.building)||(we||ye==="industrial")&&!Y.residential&&Te>=9)&&!Y.holes?.length,Dt=(K-.23)/Math.max(1,pe),xt=Ot&&rn&&!te&&Te>=6&&K>=3&&(pe===1&&Ze>0||vt&&pe<=2&&Dt>=2.7),jt=Ot?4.6:H.use===De.greenhouse?3.2:H.use===De.shop?3.3:H.use===De.religious?3.8:3.55,$t=te?Math.max(1,Math.round(Te/Fe)):xt?Math.max(Te>=6?3:1,2*Math.floor(Te/jt/2)+1):H.use===De.house?Je?Math.min(4,Math.max(1,Math.round(Te/4.2))):Math.max(1,Math.min(2,Math.floor(Te/6.5))):Math.max(1,Math.round(Te/(Je?jt:jt*1.4))),Zt=xt?6+Math.min(.86,4.2/Dt):Ae+.1+.8*((je+(Ne+1)*.61803398875)%1),Jt=(lt,bt,ln)=>[He+lt*et,bt,it+lt*tt,lt*$t-(xt||Je&&H.use===De.shop?Math.floor($t/2):0),bt*pe/(te?K:K-.23),ln,je],Rt=(lt,bt,ln,kn)=>L(q,Jt(0,lt,kn),Jt(1,lt,kn),Jt(1,bt,kn),Jt(0,bt,kn),ln);if(!te&&(Y.levels||Y.sign&&K>=18)&&Ee===T[0]){const lt=new _e(Bt??7049602),bt=new _e(10197902),ln=lo(Te);if(ln<16&&(!Y.housingFloors||Math.abs(et*gt+tt*ut)<Te*.4)){if(Rt(0,3,bt,0),Rt(3,K-.23,Re,0),oi?.has(Ne)){const ot=o.children.length;g.add(o,H,Y.sign,He,it,et,tt,K,ft),o.children.length>ot&&b.push(o.children[ot])}const Ut=(ot,wt)=>[He+ot*et-tt*.04/Te,wt,it+ot*tt+et*.04/Te],nt=ft?.stripe??.24,yt=K*(ft?.rise??1)-.23,It=(ot,wt,Sn,Pt,cn)=>L(q,Ut(ot,Sn),Ut(wt,Sn),Ut(wt,Pt),Ut(ot,Pt),cn);It(.025,nt,3,yt,lt),ft&&(It(nt+.01,nt+.027,3,K-.23,Ve),It(.86,.98,3,Math.min(.39*K,15),lt),.13*K>3&&It(nt+.027,.86,3,Math.min(.13*K,5.5),bt))}else if(ln<6)Rt(0,K-.23,Re,Te>=2.1?Zt:0);else{const Ut=Math.max(1,Math.round((Te+1e-9)/12)),nt=(yt,It,ot,wt)=>[He+yt*et-ot*tt/Te,It,it+yt*tt+ot*et/Te,yt*Ut*3,It*pe/(K-.23),wt,je];for(let yt=0;yt<Ut;yt++){const It=yt/Ut,ot=(yt+1/3)/Ut,wt=(yt+1)/Ut,Sn=(Pt,cn,ua,ha,ai,Vn)=>L(q,nt(Pt,ua,cn,Vn),nt(ha,ua,cn,Vn),nt(ha,K-.23,cn,Vn),nt(Pt,K-.23,cn,Vn),ai);Sn(It,0,0,ot,lt,Zt),Sn(ot,.57,0,wt,Re,Zt);for(const Pt of[ot,wt])L(q,nt(Pt,0,0,0),nt(Pt,0,.57,0),nt(Pt,K-.23,.57,0),nt(Pt,K-.23,0,0),Ve);L(q,nt(ot,K-.23,0,0),nt(wt,K-.23,0,0),nt(wt,K-.23,.57,0),nt(ot,K-.23,.57,0),Le)}}}else{const lt=Y.residential&&K>=18&&lo(Te)<=16&&Math.abs(et*gt+tt*ut)<.2*Te,bt=!te&&!lt&&Te>2&&K>=2.6&&K<3.5&&H.use!==De.other&&(!Ze||H.use===De.house||H.use===De.shop||H.use===De.greenhouse||H.use===De.barn);bt&&(H.low??=[]).push(q.pos.length/3),(Je||xt)&&(H.front??=[]).push(q.pos.length/3),Rt(0,te?K:K-.23,Re,!lt&&Te>2&&(K>=3.5||(Ze>0||bt)&&!te)?Zt:0)}te||(Ln?Rt(K-.23,K+Ln.rise,Re,0):Rt(K-.23,K,Ve,0))}if(f){for(let Ee=H.start*3+1;Ee<q.pos.length;Ee+=3)q.pos[Ee]+=Z;for(const Ee of T)for(let Ne=0;Ne<Ee.length;Ne++){const[We,He]=Ee.at(Ne-1),[it,et]=Ee[Ne],tt=Math.ceil(Math.hypot(it-We,et-He)/(te?16:6));let Te=We,Je=He;for(let Ot=1;Ot<=tt;Ot++){const rn=Ot/tt,vt=We+(it-We)*rn,Dt=He+(et-He)*rn,xt=Va(f,Te,Je,vt,Dt)-.2;if(xt<Z-.2){const jt=fa?Math.max(xt,Z-.32):xt;if(L(q,[Te,jt,Je],[vt,jt,Dt],[vt,Z,Dt],[Te,Z,Je],Ve),jt>xt){const $t=(Zt,Jt,Rt)=>[Zt,Jt,Rt,Math.hypot(Zt-We,Rt-He),jt-Jt,0,-1];L(q,$t(Te,xt,Je),$t(vt,xt,Dt),$t(vt,jt,Dt),$t(Te,jt,Je),Ve)}}Te=vt,Je=Dt}}}H.end=q.pos.length/3,te?he++:Y.size?X++:F++}const O=N("roads");for(const $ of e.roads){const te=Ma($);let Y;for(const R of $.points){const T=d(R);if(Y&&ra(Y,T,n/2+te,r/2+te)){$.bridge===!0?ue++:de++;break}Y=T}}for(const $ of z.roads){const{paving:te,curb:Y,margin:R}=m.startRoad($,O.pos.length/3),T=$.points.map(d),Q=Ma($);if($.bridge===!0){Xf(T,Q,S.get($),(...ae)=>L(O,...ae),p,te);continue}const oe=Es(T,Q+R);let ne=0;for(let ae=1;ae<T.length;ae++){const[fe,B]=T[ae-1],[V,K]=T[ae],q=V-fe,Z=K-B,H=Math.hypot(q,Z);if(H<.01)continue;const me=(se,we,Ae,je=0,Fe=0)=>{const pe=oe[ae-1],Ue=oe[ae],qe=Z/H,$e=-q/H;return[fe+q*se+we*((pe?.[0]??qe)*(1-se)+(Ue?.[0]??qe)*se),Ae,B+Z*se+we*((pe?.[1]??$e)*(1-se)+(Ue?.[1]??$e)*se),we,ne+H*se,je,Fe]},xe=$.roadClass==="path"?.106:.12;for(const[se,we,Ae]of[[Q+R,.087,Y],[Q,xe,te]]){const je=se===Q?Q:0;for(const[Fe,pe,Ue]of je?_s(S.get($),ne,H):[[0,1,0]])L(O,me(Fe,se,we,je,Ue),me(Fe,-se,we,je,Ue),me(pe,-se,we,je,Ue),me(pe,se,we,je,Ue),Ae);for(const Fe of ae===1?[0,1]:[1]){if(oe[ae-1+Fe])continue;const pe=Ue=>[fe+q*Fe+se*Math.cos(Ue*Math.PI/6),we-.009,B+Z*Fe+se*Math.sin(Ue*Math.PI/6)];for(let Ue=0;Ue<12;Ue++)W(O,me(Fe,0,we-.009),pe(Ue),pe(Ue+1),Ae)}}ne+=H}}for(const{line:$,tris:te}of ll(z.roads,d)){const{paving:Y}=m.startRoad({...$,lanes:1,width:3},O.pos.length/3);for(const[R,T,Q]of te)W(O,R,T,Q,Y)}if(k.length){m.startRoad({surface:"asphalt"},O.pos.length/3);const $=new _e(15329503);for(const[te,Y,R,T]of k)L(O,te,Y,R,T,$)}for(const[$,te]of A){if(!te.pos.length)continue;const Y=new At;if(Y.setAttribute("position",new Ke(te.pos,3)),Y.setAttribute("color",new Ke(te.rgb,3)),Y.computeVertexNormals(),Y.setAttribute("street",new Ke(te.attr,4)),$!=="roads"){const T=new Uint8Array(te.pos.length/3);for(const Q of te.parts){T.fill(Q.wallPaint??Q.use,Q.start,Q.end);for(const oe of Q.low||[])T.fill(Q.use+20,oe,oe+6);for(const oe of Q.front||[])T.fill(T[oe]+40,oe,oe+6)}Y.setAttribute("facadeUse",new ls(T,1))}$==="roads"&&(m.bindRoads(Y),f&&co(Y,f));const R=new mt(Y,$==="roads"?m.road:m.wall);R.userData.siteBackdrop=!0,R.userData.__noGtao=!0,R.receiveShadow=!0,o.add(R),te.mesh=R,$==="skyline"&&(R.name="원경 건물"),$!=="roads"&&D.push({mesh:R,parts:te.parts,far:$==="skyline",outside:!1})}const ve=$f(C,d,f);ve&&o.add(ve);const Be=[[0,0],[-n/2,-r/2],[n/2,-r/2],[-n/2,r/2],[n/2,r/2]],Ce=St-Math.max(Math.abs(i[0]),Math.abs(i[1]));let ke;const ze=Ws(p,j.userData.treeShadows,f);if(ze&&f){const $=ze.mesh.geometry;ze.mesh.geometry=ca($,f,!0),$.dispose()}ze&&o.add(ze.mesh);const Ie=Cf(o,re);return{group:o,shore:M,count:F,distantCount:he,illustrated:X,omitted:J,cutRoads:de,cutBridges:ue,walls:p,level:f,setAerial($,te){pf(D,$?te:null),m.setAerial($),y=$===!0,w()},baseAt:($,te,Y)=>P.get($)?.base??f?.(te,Y)??0,displayed:$=>!!P.get($)?.mesh?.visible,lighting($){j.userData.applyWater?.($),j.userData.applySeason?.($),U?.material.userData.apply?.($),ve?.material.userData.weather($.weather),m.apply($),x=$.night;const te=$.sun;ze?.paint($.weather,$.night,te?.dir?{dir:[-te.dir[0],te.dir[1],te.dir[2]]}:te,$.season)},update($,te=!1){const Y=n/2-$.position.x,R=$.position.z-r/2,T=$.position.y;if(!ke||ke.x!==Y||ke.z!==R||ke.h!==T||ke.walking!==te){ke={x:Y,h:T,z:R,walking:te};let Q=!1;for(const oe of D)if(oe.far){const ne=Math.max(Math.hypot(Y,R),Math.hypot(n,r)/2)>=Ce;(ne||oe.outside)&&ns(oe,Be,Y,T,R,te),oe.outside=ne}else ns(oe,Be,Y,T,R,te)&&(Q=!0);Q&&(Ie.sync?.(),ze?.refresh())}w()},dispose(){o.removeFromParent(),ze?.dispose(),j.removeFromParent();for(const $ of j.children)$.geometry.dispose(),$.material.dispose();Ie();for(const $ of o.children)$.geometry.dispose();U?.material.dispose(),ve?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function hu(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,n=t.sun;if(i.alt!==n.alt||i.az!==n.az||!i.dir||!n.dir||i.dir.length!==n.dir.length||i.dir.some((a,s)=>a!==n.dir[s]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Su(e,t,i,n){const{scene:r,camera:a,w:s,d:c}=e;let f,o,l,u,h,d;const m=r.children.find(A=>A.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=r.children.filter(A=>A.userData.yardStripe),x=new Set,y={value:null},b=[-.55,.64,.53],w=p?Qc(e,m,n):null;let M=null,z=null;function S(){if(!(!o?.group.visible||!d))return m?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-c/2)}function v(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(v(),!!l){w?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),f?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const A of x)A.visible=!0;x.clear()}}function C(){if(l){if(o){o.group.visible=!0;for(const D of g)D.visible&&(x.add(D),D.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(l);const A=new Map;for(const{pts:D,owner:P}of o.walls||[])A.has(P)||A.set(P,[]),A.get(P).push(D.map(([N,W])=>[s/2-N,c/2+W]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),f.apply({...l,mapped:!!o}),y.value=l.sun?.dir||b,o?.level&&!d&&(d=hc(r,o.level,{...l,w:s,d:c,groundSun:y,grain:f.grain,shore:o.shore})),d){const A=o.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:c/2,radius:D,height(P,N){const W=s/2-P,L=N-c/2,E=D/Math.max(D,Math.hypot(W,L));return A(W*E,L*E)}}}h.apply(l),d?w?.show(l,o,A=>{const D={...l,sun:A};t.siteSun=A?.alt>0?A:null,i(t.siteSun?"현장":"기본"),o.lighting(D),f.relight(),y.value=A?.dir||b}):(w?.dispose(),w?.showVector(l,o)),n()}}function j(A,D=!1){if(D&&hu(l,A)||!A&&!l)return;if(k(),(!A?.data||l?.data!==A.data||l?.terrain!==A.terrain||l?.bearing!==A.bearing||l?.offset!==A.offset)&&(o?.dispose(),o=null),(!u||!A||l?.terrain!==A.terrain||l?.offset!==A.offset||l?.bearing!==A.bearing||l?.data!==A.data||l?.season!==A.season||l?.weather!==A.weather||l?.night!==A.night)&&(u?.dispose(),u=null),l=t.siteContext=A,!l){w?.dispose(),i("기본");return}try{f??=ff(e),h??=Vi(e),A.data&&!o&&(o=uu({...A,w:s,d:c,connected:p,wake:n}),r.add(o.group)),A.terrain&&!u&&(u=Xi({...A,w:s,d:c,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&r.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,i(t.siteSun?"현장":"기본"),C()}catch(N){throw k(),w?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=t.siteContext=null,i("기본"),N}}function U(){k(),w?.dispose(),u?.dispose(),u=null,f?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,f=null,l=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,n(),()=>{z===A&&(z=null)}},apply:j,suspend:k,resume:C,dispose:U,active:()=>!!l,clearOrbit(){const A=S();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,D)=>!!o?.group.visible&&ur(e,t,A,D,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!l))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const D=M&&a.near===M.near?M.base:a.near,P=a.position.y-(S()?.ground??0),N=Math.max(D,Math.min(12,P/32));N!==a.near&&(a.near=N,a.updateProjectionMatrix(),M={base:D,near:N})}else v();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&$i(e.renderer.domElement,a,l.bearing),fr(e,l,o,t.fp?.on||t.fp?.trans),!!f.update()||!!A}}}const Qn=(e,t,i)=>Math.max(t,Math.min(i,e));function du({data:e,bearing:t=180,offset:i=[0,0]},n,r,a){const s=S=>nn(S,t,i),c=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const v=Ni(S,s);if(!v||In(v[0],n,r,v.slice(1)))continue;const k=Math.sqrt(Ge(S,i,!0)),C=Qn(S.height||5,2,400);let j=0,U=0;for(const A of v[0])j+=A[0],U+=A[1];c.push({distance:k,height:C,angle:Math.atan2(j,U)})}c.sort((S,v)=>S.distance-v.distance);const f=e.roads.map(S=>Math.sqrt(Ge(S,i,!1))).sort((S,v)=>S-v),o=Math.max(n,r),l=c.slice(0,4),u=Math.max(0,...l.map(S=>S.height)),h=l[0]?.distance||0,d=f.length?Math.min(f[0]+9,l.length?2*h+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let S=0;S<12;S++){const v=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of l){const j=Math.cos(v-C.angle);k+=(j>.65?-3:-j)/(1+C.distance/50)}k>g&&(g=k,p=v)}const x=po({data:e,bearing:t,offset:i},n,r).filter(S=>S.kind!=="road"&&S.distance<100),y=x.filter((S,v)=>x.findIndex(k=>k.name===S.name)===v).slice(0,3);let b=m;if(y.length){let S=0,v=0;for(const k of y){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,v+=C*k.z/k.distance,b=Math.max(b,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,v)>.45&&(p=Math.atan2(-S,-v))}const w=y.length&&e.extra?.length?1.06:Qn(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(b*2/Qn(a,.42,1.22),Math.hypot(n,r)*(M?1.85:1.55)/Qn(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function zu(e,t,i,n,r){if(!e?.data)return!1;const{rx:a,ry:s,span:c,vx9:f,vy9:o}=du(e,t,i,n.aspect),l={rx:a,ry:-s,zoom:.88,dk9:1,vx9:f,vy9:o};if(!r(l))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-i/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return r({...l,dk9:Math.max(1.5,c/h)})}export{ku as Controls,zu as moveOverview,Su as siteView};
