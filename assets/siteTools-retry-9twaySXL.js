const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as ke,bT as fn,j as L,cD as $o,cG as xi,e as bi,r as yi,_ as wi}from"./index-DFNLzgiv.js";import{bM as Mi,bN as Yn,bO as ki,bP as Io,bQ as Si,bR as zi,bS as bs,bT as ys,bU as Ca,bV as Ci,bW as Ai,bX as ji,bY as Pi,bZ as Ui,b_ as ws,b$ as Aa,c0 as Bi,c1 as ja,c2 as Ii,c3 as Fi,c4 as Ri,c5 as Di,c6 as Ei,c7 as ma,c8 as Te,c9 as Zo,ca as At,cb as qt,cc as uo,cd as Li,ce as Pa,cf as Sn,cg as So,ch as Ua,ci as _i,cj as Ni}from"./usePreviewWarm-B8e34eyQ.js";import{V as nt,al as Vi,I as Jo,D as Cn,y as dn,L as Xt,B as bt,F as et,ay as un,x as en,M as pt,f as De,az as Ms,m as zo,t as ga,r as zn,s as va,J as An,aw as ks,aA as Ss,X as Qo,ao as yn,ap as xa,R as On,aB as zs,ah as jn,b as Ht,O as Ti,o as Wi,aC as Fo,aD as Ro,aE as Oi,W as Cs,w as Ba,k as Hi,aF as Gi,S as Hn,a9 as As,n as Co,ar as Tn,aG as qi,aH as Ia,C as Xi,aI as Yi,T as Ki,a5 as js,aJ as $i,a2 as Zi,aK as Ji}from"./vendor-three-Bqw9Q3Fk.js";import{n as Ao,f as Qi,s as Fn,l as Fa,a as Ps,t as xt,b as Ft,c as Us,i as Gn,d as er}from"./siteSources-retry-D39fguLW.js";import{l as Do,a as tr,b as nr,s as jt,h as Bs,c as or,d as ar,e as Is,f as sr,g as ir,m as rr,t as lr}from"./siteEnvironment-retry-BbuCkjEe.js";import{b as Ra}from"./siteLocator-retry-CkGDWl-1.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-BYNDJiPi.js";function cr(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*r,a*t-i*r)*180/Math.PI}const ho=new WeakMap;function Fs(e,t){e.style.setProperty("--north",t+"deg")}function fr(e,t){const r=ho.get(e)||{};return r.node=t,ho.set(e,r),r.angle!=null&&Fs(t,r.angle),()=>{r.node===t&&(r.node=null)}}function ur(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(cr(r,n[0],n[2])*10)/10;let a=ho.get(e);a||ho.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&Fs(a.node,i))}const kn=new WeakMap,dt=new nt,hr=135;function dr(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function pr(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function mr(e){const t=kn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Da(e){const t=kn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function gr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};kn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const g=n.visibleRects[d];if(g.kind!=="road"&&u>=g.left-6&&u<=g.right+6&&h>=g.top-6&&h<=g.bottom+6)return g.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},c=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},l=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",c,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",c,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",l,!0)),kn.get(e)===n&&kn.delete(e)}}function vr(e,t,r,n,i=16){const a=new Set,s=[];for(const f of e){const{name:c,half:o}=f;let{x:l,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),g=c.replace(/\s+/gu,"").toLowerCase();if(!a.has(g)){if(f.expanded){if(l<-24||l>t+24||u<4||u>r+24)continue;const p=Math.min(o+6,t/2),m=Math.max(t-o-6,t/2),v=Math.min(Math.max(28,h+2),r-6);l=Math.max(p,Math.min(m,l)),u=Math.max(v,Math.min(r-6,u))}else if(l<o+5||l>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([p,m,v,b])=>l+o>p&&l-o<v&&u>m&&u-h<b))continue;if(!s.some(p=>Math.abs(l-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(s.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(g),s.length>=i))break}}return s}function xr([e,t,r],[n,i,a],s){const f=n-e,c=a-r;if(i<.75*Math.hypot(f,c))return!0;for(const{pts:o,H:l,owner:u}of s){const h=u?.H??l;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,g]=o.at(-1);for(const[p,m]of o){const v=p-d,b=m-g,x=f*b-c*v;if(Math.abs(x)>1e-8){const w=((d-e)*b-(g-r)*v)/x;if(w>0&&w<1&&t+w*(i-t)<h){const y=((d-e)*c-(g-r)*f)/x;if(y>=0&&y<=1)return!0}}d=p,g=m}}return!1}function br(e,t,r){const[n,i,a,s]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,s+4]}function yr(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[c,o]=e[a];f>r!=o>r&&t<(c-s)*(r-f)/(o-f)+s&&(n=!n)}return n}const Ea=new WeakMap;function wr(e){let t=Ea.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);Ea.set(e,t)}return t}function Mr([e,t,r],[n,i,a],s,f=2.5){const c=n-e,o=a-r,l=Math.hypot(c,o);if(l<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(r,a),g=Math.max(r,a);for(const p of s||[]){const{pts:m,H:v,owner:b}=p,[x,w,y,S]=wr(p);if(y<u||x>h||S<d||w>g)continue;const z=b?.H??v;if(z<=Math.min(t,i)||b?.mesh?.visible===!1||yr(m,e,r))continue;let[M,k]=m.at(-1);for(const[C,P]of m){const U=C-M,j=P-k,F=c*j-o*U;if(Math.abs(F)>1e-8){const B=((M-e)*j-(k-r)*U)/F;if(B*l>f&&B<.98&&t+B*(i-t)<z){const _=((M-e)*o-(k-r)*c)/F;if(_>=0&&_<=1)return!0}}M=C,k=P}}return!1}function kr([e,t,r],[n,i,a],s,f,c){let o=.01,l=.99;const u=[[e,n,0,s],[t,i,0,f],[r,a,0,c]];for(const[h,d,g,p]of u){const m=d-h;if(Math.abs(m)<1e-8){if(h<=g||h>=p)return!1;continue}let v=(g-h)/m,b=(p-h)/m;if(v>b&&([v,b]=[b,v]),o=Math.max(o,v),l=Math.min(l,b),o>=l)return!1}return!0}function Sr(e,t,r,n,i,a,s){let f=1/0,c=1/0,o=-1/0,l=-1/0,u=0;for(const w of[0,t])for(const y of[0,n])for(const S of[0,r]){if(dt.set(w,y,S).project(e),dt.z<-1||dt.z>1)continue;u++;const z=(dt.x+1)*i/2,M=(1-dt.y)*a/2;f=Math.min(f,z),o=Math.max(o,z),c=Math.min(c,M),l=Math.max(l,M)}dt.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(dt.x+1)*i/2,d=(1-dt.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,d-22/s,h+24/s,d+20/s];const g=i*.46,p=a*.44,m=Math.min(g,Math.max(44/s,o-f+14/s)),v=Math.min(p,Math.max(40/s,l-c+12/s)),b=(f+o)/2,x=(c+l)/2;return[b-m/2,x-v/2,b+m/2,x+v/2]}function zr({renderer:e,camera:t,w:r,d:n,h:i,scene:a},s,f,c){const o=e.domElement,l=kn.get(o);if(!l)return;const{host:u}=l,h=!!c;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(l.expanded||"");if(l.signature===d&&l.layout===f&&l.width===o.width&&l.height===o.height)return;l.layout!==f&&(l.places=Ao(s,r,n),l.nodeSizes.clear()),(l.width!==o.width||l.height!==o.height)&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:d,width:o.width,height:o.height});const p=u.clientWidth,m=u.clientHeight;if(!(p>0&&m>0))return;const v=u.getBoundingClientRect(),b=!!globalThis.__rot90,x=v[b?"height":"width"]/p||1,w=[...u.children],y=new Map;for(const E of w){const T=E.dataset?.place;T&&y.set(T,E)}const S=[],z=a?.userData?.__neoBounds?.topH||i||5;h||S.push(Sr(t,r,n,z,p,m,x));const M=u.parentElement?.querySelector?.(".ns-stamp");M&&M.offsetWidth>0&&S.push([M.offsetLeft-6,M.offsetTop-5,M.offsetLeft+M.offsetWidth+6,m]),S.push([0,0,p,Math.min(m*.12,46/x)],[0,m-42/x,p,m]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const E=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],H=(v.width||p)*.85,te=(v.height||m)*.85,ie=new Set,ue=ve=>{if(!ve||ie.has(ve)||ve===u||ve===o||ve===M||ve.contains?.(u)||ve.contains?.(o))return;ie.add(ve);const be=ve.getBoundingClientRect?.();be&&be.width>0&&be.height>0&&(be.width<H||be.height<te)&&E.push(br(v,be,b))};for(const ve of Y)ue(ve);for(const ve of[o?.parentElement,o?.parentElement?.parentElement])for(const be of ve?.children||[]){const se=be.getBoundingClientRect?.();se&&se.width>0&&se.height>0&&se.width<(v.width||p)*.55&&se.height<(v.height||m)*.35&&ue(be)}l.blockedCache=E,l.blockedAt=k}const C=[...S.map(E=>E.map(T=>T*x)),...l.blockedCache],P=[r/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],j=l.expanded?[...l.places.filter(E=>E.name===l.expanded),...l.places.filter(E=>E.name!==l.expanded)]:l.places,F=[];for(const E of j){if(h&&E.kind==="road")continue;const T=f.baseAt?.(E.block,E.x,E.z)??0;if(E.kind==="road"&&xr([E.x,T+1,E.z],P,f.walls)||E.block&&!f.displayed(E.block))continue;const Y=y.get(E.name);if(!Y)continue;let H=l.nodeSizes.get(Y);H||(H={w:Y.offsetWidth||64,h:Y.offsetHeight||26},l.nodeSizes.set(Y,H));const te=l.expanded===E.name,ie=h?[Math.min(Math.max(E.height*.45,3.8),8.5),Math.max(3.6,E.height+1)]:E.height>14?[E.height+1.2,E.height*.55,E.height*.25]:[E.height>0?E.height+(E.kind==="park"?4:1.2):E.kind==="park"?4:E.kind==="road"?1:3.5];for(const[ue,ve]of[[E.x,E.z],...E.near?[E.near]:[]]){const be=r/2-ue,se=n/2+ve;for(const je of ie){const re=je+T,q=Math.hypot(be-t.position.x,re-t.position.y,se-t.position.z);if(h&&q>hr||(h||t.position.y<z+6)&&kr(U,[be,re,se],r,z,n)||(dt.set(be,re,se).project(t),dt.z>1||dt.z<-1))continue;const ae=(1+dt.x)*p/2,O=(1-dt.y)*m/2;if(!te&&(ae<0||ae>p||O<0||O>m)||Mr([ue,re,ve],P,f.walls,h?2.5:15))continue;const ne=E.kind==="road"?1:dr(q,h,te),G=H.w*x*ne/2,Se=H.h*x*ne;F.push({...E,node:Y,x:ae*x,y:O*x,half:G,boxH:Se,scaleFactor:ne,camDist:q,expanded:te})}}}const B=pr(p*x,m*x,h),_=vr(F,p*x,m*x,C,B),W=new Map;for(const E of _)W.set(E.node,E);const D=[];for(const E of w){const T=W.get(E);if(!T){E.style.visibility="hidden";continue}E.style.visibility="visible";const Y=Math.round(T.x/x*2)/2,H=Math.round(T.y/x*2)/2,te=T.scaleFactor??1;E.style.transform=te===1?`translate(${Y}px,${H}px) translate(-50%, -100%)`:`translate(${Y}px,${H}px) translate(-50%, -100%) scale(${te})`;const ie=T.expanded||T.camDist<=140?1:Math.max(.86,Math.round((1-(T.camDist-140)*.14/450)*100)/100);if(E.style.opacity=ie===1?"":String(ie),!b&&Number.isFinite(v.left)&&Number.isFinite(v.top))D.push({name:T.name,kind:T.kind,left:v.left+T.x-T.half,right:v.left+T.x+T.half,top:v.top+T.y-T.boxH,bottom:v.top+T.y});else if(b&&typeof E.getBoundingClientRect=="function"){const ue=E.getBoundingClientRect();D.push({name:T.name,kind:T.kind,left:ue.left,right:ue.right,top:ue.top,bottom:ue.bottom})}}l.visibleRects=D}function Cr({camera:e,renderer:t,w:r,d:n,h:i,scene:a,canApproach:s},f,c,o,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:g}=t.domElement.getBoundingClientRect();if(!(d>0&&g>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,m=new nt;let v=1/0,b=-1/0,x=1/0,w=-1/0;for(const z of[0,r])for(const M of[0,p])for(const k of[0,n]){if(m.set(z,M,k).project(e),!(m.z>=-1&&m.z<=1))return!1;const C=u+d*(1+(l?m.y:m.x))/2,P=h+g*(1+(l?m.x:-m.y))/2;v=Math.min(v,C),b=Math.max(b,C),x=Math.min(x,P),w=Math.max(w,P)}if(b-v>d*.46||w-x>g*.46)return!1;const y=(c-(v+b)/2)/Math.max(22,(b-v)*.55),S=(o-(x+w)/2)/Math.max(22,(w-x)*.55);return y*y+S*S<=1&&s?.(c,o)!==!1}function Ar(e,t,r){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=t();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){s(o);const l=n;if(i(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const c={pointerdown:a,pointermove:s,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,l]of Object.entries(c))e.addEventListener(o,l,{capture:!0,passive:!0});return()=>{i();for(const[o,l]of Object.entries(c))e.removeEventListener(o,l,!0)}}const jr={spring:"04",summer:"07",autumn:"10",winter:"01"},Pr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function vn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:f}=e,c=i==="now"?r.slice(0,10):r.slice(0,5)+jr[i]+"-15",o=a==="now"?r.slice(11,16):a,l=h=>Mi({...n,date:c,time:h,bearing:s});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?Pr(+c.slice(5,7)):i,weather:f?.weather||e.weather}}function Ur(e,t,r,n=globalThis){let i=!1,a,s,f;const c=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=r=a=s=f=null)},o=l=>{if(i)return;const u=r;c(),u(l)};return e.then(l=>{if(i)return;const u=t();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);f=l,l.detail.then(h=>{i||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),c}const Br={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Ir(e,t,r,n,i){const a=e[t-1],s=e[t];let f=a[0]+r*(s[0]-a[0]),c=a[1]+r*(s[1]-a[1]),o=0;for(let l=i>0?t:t-1;l>=0&&l<e.length&&o<n;l+=i){const[u,h]=e[l],d=Math.hypot(u-f,h-c);if(!d)continue;const g=Math.min(n-o,d);f+=(u-f)*g/d,c+=(h-c)*g/d,o+=g}return{x:f,y:c,length:o}}function Fr({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=g=>Ir(e.points,t,r/n,50,g),s=a(-1),f=a(1),c=s.length+f.length,o=f.x-s.x,l=f.y-s.y;if(c+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,l)<.9*c)return;const u=i.elevation(f.x,f.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,c*.035))return;const h=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function Rr(e,t,r){const n=Qi(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",Br[i.surface],i.lanes&&i.lanes+"차로",a,Fr(n,r)].filter(Boolean).join(" · ")}const Dr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},po={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},gt=[0,0];function mo(e,t){return L.jsxs(L.Fragment,{children:[e&&L.jsxs("span",{children:[L.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",L.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",L.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&L.jsxs("span",{children:[L.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",L.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Er({shown:e,children:t,overlap:r,canvas:n}){const[i,a]=ke.useState(!1);ke.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=ke.useRef(null);fn.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),l=o.parentElement,h=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=l.getBoundingClientRect(),m=h.getBoundingClientRect().top;if(!p.height)return;const v=(p.bottom-m+8)*l.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},g=new ResizeObserver(d);return g.observe(l),g.observe(h),d(),()=>g.disconnect()},[n]),ke.useEffect(()=>{const o=s.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),ke.useEffect(()=>{function o(l){const u=s.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return L.jsx("div",{className:"ns-origin",children:L.jsxs("details",{ref:s,className:r?"ns-attention":void 0,children:[L.jsx("summary",{"aria-label":c,title:c,children:"ⓘ"}),L.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&L.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),L.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+po[e.forecast.weather]:po[e.weather]+" 예시"]}),t,L.jsx("strong",{children:"자료 출처"}),L.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&L.jsxs("span",{children:[L.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&L.jsxs("span",{children:[L.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&L.jsxs(L.Fragment,{children:[" · ",L.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&L.jsxs("span",{children:[L.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",L.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",L.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&L.jsxs("span",{children:[L.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",L.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&L.jsxs(L.Fragment,{children:[" · ",L.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&L.jsx(ws,{}),e.osm&&!f&&L.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),mo(f,e.forecast),e.terrain?.partial&&L.jsx("span",{children:"지형 일부 누락"}),e.terrain&&L.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Lr({canvas:e,action:t,onPress:r}){const n=ke.useRef(null),[i,a]=ke.useState(null);return fn.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const c=new MutationObserver(f);return c.observe(s,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),fn.useLayoutEffect(()=>i?fr(e,n.current):void 0,[e,i]),i&&$o.createPortal(L.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:r,children:L.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>L.jsx("b",{style:{"--turn":f*90+"deg"},children:L.jsx("i",{children:s})},s)),L.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[L.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),L.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function _r({category:e}){switch(e){case"station":return L.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[L.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),L.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return L.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[L.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),L.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return L.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[L.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),L.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return L.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:L.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Nr({canvas:e,state:t,dimensions:r,onWake:n}){const i=ke.useRef(null),[a,s]=ke.useState(null),f=a?.data===t?.data?a?.name:null,c=ke.useRef(t?.data),o=ke.useRef(n);fn.useLayoutEffect(()=>{c.current=t?.data,o.current=n}),fn.useLayoutEffect(()=>gr(e,i.current,{onExpand:h=>s(h?{data:c.current,name:h}:null)}),[e]),bi(!!f,()=>{Da(e),s(null)},{esc:!0}),fn.useLayoutEffect(()=>{f||Da(e),mr(e),o.current?.()},[e,f,t,r]);const l=ke.useMemo(()=>Ao(t,...r),[t,r]),u=ke.useMemo(()=>l.filter((h,d)=>l.findIndex(g=>g.name===h.name)===d),[l]);return L.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",g=!d&&f===h.name;return L.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":g?"true":void 0,children:d?h.name:L.jsxs(L.Fragment,{children:[L.jsx(_r,{category:h.category}),L.jsx("em",{className:"ns-place-name",children:g?h.name:h.shortName||h.name}),g?L.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?L.jsx("small",{children:h.range}):null]})},h.name)})})}function Vr({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:a}){const[s,f]=i,c=ke.useMemo(()=>bs(e,n,t,s,f),[e,n,t,s,f]),o=ke.useMemo(()=>ys(e,a,t),[e,a,t]),l=Di(e),u=e.roads.filter(b=>b.bridge),[h,d]=ke.useState(null),g=Ei(e,n,t,s,f),p=b=>b.map(([x,w])=>x+","+-w).join(" "),m=ke.useRef(null),v=b=>{const x=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.current.getScreenCTM().inverse()),w=[Math.round(x.x),-Math.round(x.y)];if(ma(e,w))return d(e);d(null),r(w)};return L.jsxs(L.Fragment,{children:[L.jsxs("div",{className:"ns-plan",children:[L.jsxs("svg",{ref:m,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:b,east:x,north:w,south:y},S)=>L.jsx("rect",{x:b,y:-w,width:x-b,height:w-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+S)),e.land?.map((b,x)=>L.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+x)),e.roads.map((b,x)=>!b.bridge&&L.jsx("polyline",{points:p(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},x)),u.length>0&&L.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,x)=>L.jsx("polyline",{points:p(b.points),strokeWidth:b.width+1.8,stroke:Ra.edge},"edge"+x)),u.map((b,x)=>L.jsx("polyline",{"data-bridge":"",points:p(b.points),strokeWidth:b.width,stroke:Ra.deck},"deck"+x))]}),e.buildings.map((b,x)=>L.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},x)),L.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[L.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),L.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),L.jsx("circle",{r:"2",fill:"white"})]}),L.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[L.jsx("text",{x:"110",y:"-69",children:"↑ N"}),L.jsx("text",{x:"-120",y:"70",children:"50 m"}),L.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),L.jsx("div",{className:"ns-credit",children:mo(!0,!1)})]}),(c.building||c.road||c.bridge)&&L.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&L.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),L.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&L.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",g?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&L.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),L.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),L.jsxs("div",{className:"nr-row",children:[L.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),L.jsx("button",{type:"button",onClick:()=>{d(null),r(gt)},children:"중심 복원"})]})]})}function th({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:a,active:s,hidden:f,close:c,clearRef:o,onLight:l,photoMode:u}){const[h,d]=ke.useState(""),[g,p]=ke.useState([]),[m,v]=ke.useState(Yn),b=!!m.city&&!h.trim(),x=g.length>0&&!g[0].regional&&(g[0].verifyOnMap||g[0].lot),w=ke.useRef(null);ke.useEffect(()=>()=>w.current?.abort(),[s,n]);const[y,S]=ke.useState(null),[z,M]=ke.useState(null),[k,C]=ke.useState(gt),[P,U]=ke.useState(null),j=ke.useMemo(()=>ki(z,k),[z,k]),[F,B]=ke.useState("now"),[_,W]=ke.useState("now"),[D,E]=ke.useState("clear"),[T,Y]=ke.useState(null),[H,te]=ke.useState(!0),ie=ke.useMemo(()=>Fn(j,k,T),[j,k,T]),ue=ie??T??180,ve=ke.useMemo(()=>Rr(j,k,y),[j,k,y]),[be,se]=ke.useState(null),[je,re]=ke.useState(""),[q,ae]=ke.useState(""),[O,ne]=ke.useState(null),[G,Se]=ke.useState(null),[ye,Be]=ke.useState(null),Me=ke.useRef(null),Ue=ke.useRef(null),Ie=ke.useRef(null),[Fe,Pe]=ke.useState(!1);fn.useImperativeHandle(t,()=>X);function Qe(J,fe=G){const xe=J.read();J.overview(fe)&&(Ie.current||(Ie.current=xe),Pe(!0))}function Ke(J){return!Ie.current||!J?.move(Ie.current)?!1:(Ie.current=null,Pe(!1),!0)}ke.useEffect(()=>{if(!(!Fe||f||u||!G?.data))return Ar(window,()=>a.current?.review,Ke)},[a,Fe,f,u,G?.data]);const Ce=()=>a.current?.review,V=Io.address||!!n,R=()=>{w.current?.abort(),Me.current?.abort(),Me.current=null,ae("")};function Z(){Ke(Ce()),R(),Se(null),Be(null),Ce()?.site.apply(null)}ke.useEffect(()=>{if(!G?.data)return;const J=a.current?.review?.element;if(!J)return;const fe=()=>{const xe=a.current?.review;xe?.element===J&&Be(xe.site.summary())};return J.addEventListener("neo-site-layout",fe),fe(),()=>J.removeEventListener("neo-site-layout",fe)},[a,G?.data]),ke.useEffect(()=>{o.current=Z}),ke.useEffect(()=>{u&&Ke(a.current?.review)},[a,u]),ke.useEffect(()=>()=>{o.current=null,Me.current?.abort()},[o]);function K(J){N(),d(J),w.current=Bi(J,m,n,fe=>{!fe[0].exact&&(!fe[0].regional||fe[0].lot)&&p(fe)})}function N(){Z(),Y(null),U(null),p([]),M(null),S(null),C(gt),se(null),re("")}function A(J){N(),U(J),m.province||d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6))}async function I(J,fe){R();const xe=new AbortController;Me.current=xe,ae(J),re("");try{const Oe=await fe(xe.signal);xe.signal.aborted||Oe()}catch(Oe){xe.signal.aborted||re(Oe instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Oe.message||"지금은 불러올 수 없습니다.")}finally{Me.current===xe&&R()}}async function X(J,fe,xe,Oe,Ae,Ne){r?.();const Ve={...J,bearing:Fn(J.data)??180,season:"now",day:"now",offset:gt,weather:"clear"},at=await Si(Ce,Ae,tn=>tn.site.apply(vn(Ve)));if(Ae.aborted||!at)return;const{pin:ft,regional:Dt}=Ve;(Ve.data?.extra?.length||Ve.data?.places?.length&&Ao(Ve,...at.dimensions).some(tn=>tn.kind!=="road"&&tn.distance<100))&&Qe(at,Ve),Ne&&e?.(Ne),v(xe),Y(null),C(gt),d(xe.province?Oe:fe||ft.latitude.toFixed(6)+", "+ft.longitude.toFixed(6)),U({...ft,addressPin:Ve.addressPin,regional:Dt,osm:Ve.osm,officialAddress:Ve.officialAddress}),te(!Dt),M(Ve.data),S(Ve.terrain),se(Ve.forecast),Se(Ve),Be(at.site.summary()),l(at.light()),re(Dt?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ve.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ve.data?!Ve.detail&&!Ve.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function $(){if(N(),v(Yn),d(""),!navigator.geolocation)return re("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");I("위치 확인 중",async()=>{const J=await new Promise((Oe,Ae)=>navigator.geolocation.getCurrentPosition(Oe,()=>Ae(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),fe=ja(J.coords.latitude+", "+J.coords.longitude);if(!fe)throw new Error("국내 위치만 지원합니다.");const xe=Ii(fe,J.coords.accuracy);return()=>{xe.exact?(U(xe),d(fe.latitude+", "+fe.longitude)):p([xe]),re(xe.label+" · 지도에서 위치를 확인해 주세요.")}})}function Q(J){const fe=J||h;Ue.current?.querySelector('input[type="search"]')?.blur();const xe=!m.province&&ja(fe,{allowCenter:!1});if(xe)return A(xe);N(),I("주소 찾는 중",async Oe=>{const Ae=await Fi(fe,Oe,n,m),[Ne]=Ae;if(Ae.length===1&&!Ne.confirmPlace&&!Ne.regional&&!Ne.missingRoads?.length&&(Ne.source!=="Esri_KR"||Ne.singleBuilding)){const Ve=await Do(Ne,Oe,F==="now"&&_==="now"&&D==="clear",!0,!0);return()=>{U(Ne),M(Ve.data),te(!0),S(Ve.terrain),se(Ve.forecast),we({...Ve,offset:gt,bearing:Fn(Ve.data)??180,season:F,day:_,weather:D})}}return()=>{p(Ae),Ae.length?Ae[0].warning&&!(Ae[0].lot&&Ae[0].verifyOnMap)?re(Ae[0].warning):Ae[0].regional&&!b&&re("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):re("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function ee(J){ne(null),I("현장 이동 중",async fe=>{const xe=await Do(J,fe,F==="now"&&_==="now"&&D==="clear",!0,!0);return()=>{U(J),te(!0),C(gt),M(xe.data),S(xe.terrain),se(xe.forecast),v(Yn),p([]),d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6)),we({...xe,offset:gt,bearing:T??Fn(xe.data)??180,season:F,day:_,weather:D})}})}function le(){I("주변 지도 읽는 중",async J=>{const[fe,xe]=await Promise.allSettled([tr(P,J),nr(P,{signal:J})]);if(fe.status==="rejected")throw fe.reason;const Oe=fe.value,Ae=[];return Ri(Oe)?(xe.status==="rejected"&&Ae.push("먼 지형은 불러오지 못했습니다."),()=>{M(Oe),S(xe.value||null),te(!0),C(gt),k!==gt&&se(null),re(Ae.join(" "))}):()=>re(Oe.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const he=P&&zi(P,k);function de(){Z(),se(null),I("예보 확인 중",async J=>{const fe=await Fa(he,{signal:J,accepted:!0});return()=>{se(fe),W("now"),B("now")}})}ke.useEffect(()=>{s||R()},[s]);function ge(){if(!P&&(h.trim()||m.province||g.length)){if(!g.length)return Q();const fe=Ue.current?.querySelector(".ns-options");fe?.scrollIntoView({block:"nearest"}),fe?.querySelector("button")?.focus({preventScroll:!0});return}if(P&&!z&&!be&&!G)return I("선택한 현장 불러오는 중",async fe=>{const xe=await Do(P,fe,P.regional||F==="now"&&_==="now"&&D==="clear",!1,!0);return()=>{M(xe.data),te(!P.regional),S(xe.terrain),se(xe.forecast),we({...xe,osm:xe.osm||P.osm,offset:gt,bearing:Fn(xe.data,gt,T)??T??180,season:F,day:_,weather:D})}});if(be&&be.expiresAt<=Date.now())return se(null),re("예보가 만료되었습니다. 다시 조회해 주세요.");const J={officialAddress:P?.officialAddress||P?.source==="Esri_KR",addressPin:Aa(P),regional:!!P?.regional,osm:P?.osm||P?.source==="OpenStreetMap",pin:he||{latitude:36.8,longitude:127},bearing:ue,season:F,day:_,weather:D,data:H?j:null,terrain:H?y:null,offset:k,forecast:be};G?.detail&&J.data&&G.data===J.data&&G.offset===J.offset&&G.pin?.latitude===J.pin.latitude&&G.pin?.longitude===J.pin.longitude&&G.forecast===J.forecast&&G.terrain===J.terrain&&G.season===J.season&&G.day===J.day&&G.weather===J.weather&&(J.detail=G.detail),we(J)}function we(J){const fe=Ce();if(!fe)return re("3D 화면을 준비 중입니다.");try{const xe=vn(J);fe.site.apply(xe),J.data&&(!G?.data||Fe&&(J.data!==G.data||J.offset!==G.offset||J.bearing!==G.bearing))&&Qe(fe,J),J.data||Ke(fe),Se(J),Be(fe.site.summary()),l(fe.light()),J.detail&&Me.current&&(Me.current=null,ae("")),c()}catch{Z(),re("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ke.useEffect(()=>{if(!G?.detail||s)return;let J=!1;const fe=Ur(G.detail,()=>a.current?.review?.site,({forecast:xe,terrain:Oe,data:Ae=G.data,detail:Ne=null})=>{if(J||!a.current?.review)return;const Ve={...G,detail:Ne,forecast:xe,terrain:Oe,data:Ae};try{a.current.review.site.apply(vn(Ve),!0),Ae!==G.data&&(M(Ae),Be(a.current.review.site.summary())),se(xe),S(Oe),Se(Ve),Ne||re(xe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const at={...G,detail:Ne};a.current.review.site.apply(vn(at)),Se(at),re(Ne?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{J=!0,fe()}},[a,G,s]),ke.useEffect(()=>{if(!G)return;const J=new AbortController;let fe=!1;async function xe(){if(!(document.hidden||fe||J.signal.aborted)){fe=!0;try{let Ae=G;if(G.forecast)try{const Ne=await Fa(G.pin,{signal:J.signal,accepted:!0});if(J.signal.aborted)return;(Ne.time!==G.forecast.time||Ne.expiresAt!==G.forecast.expiresAt)&&(Ae={...G,forecast:Ne},Se(Ae),se(Ve=>Ve===G.forecast?Ne:Ve))}catch{if(J.signal.aborted)return;if(se(null),G.data){const Ne={...G,forecast:null};a.current?.review?.site.apply(vn(Ne)),Se(Ne),re("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Ke(a.current?.review),Se(null),a.current?.review?.site.apply(null),re("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Ae.day==="now"||Ae!==G)&&a.current?.review?.site.apply(vn(Ae),!0)}catch{Ke(a.current?.review),Se(null),re("현장을 다시 적용해 주세요.")}finally{fe=!1}}}const Oe=setInterval(xe,6e4);return document.addEventListener("visibilitychange",xe),()=>{clearInterval(Oe),J.abort(),document.removeEventListener("visibilitychange",xe)}},[a,G]);const oe=(J,fe,xe,Oe)=>L.jsx("div",{className:"ns-choices",role:"group","aria-label":J,children:Object.entries(fe).map(([Ae,Ne])=>L.jsx("button",{type:"button","aria-pressed":String(xe)===Ae,onClick:()=>Oe(Ae),children:Ne},Ae))}),[me,pe]=Ce()?.dimensions||[],Ee=ke.useMemo(()=>G?.data?.full&&me&&pe?bs(G.data,G.bearing,G.offset,me,pe):null,[G,me,pe]),We=ye?.cutRoads||Ee?.road,Ze=ye?.omitted||Ee?.building,He=ye?.cutBridges||Ee?.bridge,qe=He?We?"도로·교량":"교량":"도로",ce=ke.useMemo(()=>ys(G?.data,G?.addressPin,G?.offset),[G]),Ge=Ce()?.bounds(),ot=!!(G&&P&&!u&&!G.regional&&!f&&!q);return ke.useEffect(()=>(Ca(ot?()=>ne([{...G.pin,label:"현재 현장",addressPin:G.addressPin,osm:G.osm,officialAddress:G.officialAddress}]):null),()=>Ca(null)),[ot,G]),L.jsxs(L.Fragment,{children:[O&&G&&!f&&L.jsx(Ci,{api:a,bearing:G.bearing,points:O,initialIndex:0,onPick:ee,onClose:()=>ne(null)}),G?.data?.places?.length>0&&!u&&Ge&&Ce().element.parentElement&&$o.createPortal(L.jsx(Nr,{canvas:Ce().element,state:G,dimensions:Ce().dimensions,onWake:()=>Ce()?.site?.wake?.()}),Ce().element.parentElement),G&&!f&&Ge&&Ce().element.parentElement&&$o.createPortal(L.jsxs("div",{className:"ns-stamp","data-bearing":G.bearing,"data-buildings":G.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ge.width-24)+"px"},children:[G.data&&!u&&L.jsx(Lr,{canvas:Ce().element,action:Fe?"내 건물 확대":"주변 조감도",onPress:()=>Fe?Ke(Ce()):Qe(Ce())}),L.jsxs(Er,{canvas:Ce().element,shown:G,overlap:!!(We||He||Ze),children:[G.data?.missing||G.data?.truncated||!G.data&&G.emptyMap?L.jsx("span",{className:"ns-risk",children:G.emptyMap?"지도 자료 없음":G.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,We||He||Ze?L.jsx("span",{className:"ns-risk",children:We||He?qe+" 겹침 가능 · "+(Ze?"건물 겹침 가능":He?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ce?L.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),Ce().element.parentElement),s&&L.jsxs("div",{className:"ns-editor",ref:Ue,children:[L.jsxs("div",{className:"nr-row",children:[L.jsx("b",{children:"현장 위치"}),G?.data&&!u&&L.jsx("button",{type:"button",onClick:()=>{Fe?Ke(Ce()):Qe(Ce()),c()},children:Fe?"내 건물 확대":"주변 조감도"}),L.jsx("button",{type:"button",onClick:$,children:"내 위치"})]}),L.jsx(Ai,{region:m,onChange:J=>{N(),v(J),d("")}}),L.jsxs("div",{className:"ns-search",children:[L.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:ji(m),onKeyDown:J=>{J.key==="Enter"&&!J.nativeEvent.isComposing&&(h.trim()||b)&&!q&&(J.preventDefault(),Q())},onChange:J=>K(J.target.value)}),L.jsx(xi,{label:"주소",disabled:!!q,onText:J=>K(Pi(J))},JSON.stringify([m.province,m.city,m.town,q,h])),!x&&L.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!q,onClick:()=>Q(),children:b?"지도":V?"검색":"위치 설정"})]}),g.length>0&&L.jsx(Ui,{api:a,bearing:T,openMap:b&&g[0]?.regional,points:g,onPick:A,onDirect:ee,editor:!0,onAlternate:J=>{const fe=m.town&&(!/[읍면]$/.test(m.town)||m.village)?J.number:J.address;d(fe),Q(fe)}}),(m.province||g[0]?.regional||P?.regional)&&L.jsx(ws,{}),g[0]?.source==="OpenStreetMap"&&mo(!0,!1),L.jsxs("details",{children:[L.jsx("summary",{children:"주소로 위치 찾기"}),L.jsx("small",{children:Io.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),L.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),L.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),L.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:J=>{const fe=J.target.files[0];fe&&(N(),i(null),I("주소록 확인 중",async()=>{if(fe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const xe=JSON.parse(await fe.text());if(!Array.isArray(xe)||!xe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(xe),re("주소록 "+xe.length+"건을 열었습니다.")}}))}})]}),P&&L.jsxs(L.Fragment,{children:[L.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),L.jsxs("div",{className:"nr-grid two",children:[!P.regional&&L.jsx("button",{type:"button",disabled:!!q,onClick:le,children:"주변 지도 보기"}),Io.weather&&L.jsx("button",{type:"button",disabled:!!q,onClick:de,children:"현재 예보 조회"})]})]}),q&&L.jsx("div",{role:"status",children:q}),je&&L.jsx("div",{role:"status",className:"ns-notice",children:je}),z&&L.jsxs(L.Fragment,{children:[me&&pe?L.jsx(Vr,{addressPin:Aa(P),data:j,offset:k,setOffset:J=>{R(),se(null),C(J)},bearing:ue,dimensions:[me,pe]}):L.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&L.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",L.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),L.jsxs("label",{children:[L.jsx("input",{type:"checkbox",checked:H,onChange:J=>te(J.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),L.jsxs("b",{children:["건물 정면",ie!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),L.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ie!=null&&L.jsx("button",{type:"button","aria-pressed":T==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((J,fe)=>L.jsx("button",{type:"button","aria-pressed":(ie==null?ue:T)===fe*90,onClick:()=>Y(fe*90),children:J},J))]}),ve&&L.jsx("small",{className:"ns-street",children:ve}),z&&ie==null&&L.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",L.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:J=>Y(+J.target.value)})]}),L.jsx("b",{children:"계절과 시간"}),oe("계절",{now:"현재",...Dr},F,J=>{B(J),se(null)}),oe("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},_,W),L.jsx("b",{children:"날씨"}),oe("날씨",po,be?"":D,J=>{E(J),se(null)}),be&&L.jsxs("div",{className:"ns-forecast",children:[L.jsxs("b",{children:[po[be.weather]," · ",be.temperature," °C · 풍속 ",be.wind," m/s"]}),L.jsxs("small",{children:[be.time.replace("T"," ")," 한국 시각부터 ",be.periodHours,"시간 예보 · 강수량 ",be.precipitation,"mm"]}),mo(!1,!0)]}),L.jsxs("small",{children:["한국 시각 기준 · ",P?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",H&&z?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),ye&&G?.data===j&&H&&G.bearing===ue&&G.offset===k&&L.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",ye.buildings,"개",ye.illustrated?" · 대장 면적 기반 배치 추정 "+ye.illustrated+"개":""," · 겹친 윤곽 ",ye.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",ye.cutRoads,"곳",ye.cutBridges?" · 교량 "+ye.cutBridges+"곳":""]}),L.jsxs("div",{className:"ns-actions",children:[L.jsx("button",{type:"button",onClick:()=>{N(),v(Yn),i(null),d(""),W("now"),B("now"),E("clear"),l(Ce()?.light()),c()},children:"기본 복원"}),L.jsx("button",{type:"button",disabled:!!q,onClick:ge,children:"3D에 적용"})]})]})]})}function Tr(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,f=1/0,c=-1/0;for(const l of i.points){if(!Number.isFinite(l?.[0])||!Number.isFinite(l?.[1])){a=NaN;break}a=Math.min(a,l[0]),s=Math.max(s,l[0]),f=Math.min(f,l[1]),c=Math.max(c,l[1])}if(!(s-a>=6&&c-f>=6&&s-a<=250&&c-f<=250))continue;const o=Math.hypot(Math.max(a-t,t-s,0),Math.max(f-r,r-c,0));o<130&&n.push({dist:o,box:[(a+s)/2,(f+c)/2,(s-a)/2,(c-f)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const Wr=`
 uniform vec2 roadCast;
 uniform vec4 yardEdges[8];
 uniform vec4 hallBoxes[8];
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
    vec2 rel=en-edge.xy;
    float t=clamp(dot(rel,edge.zw)/max(.01,dot(edge.zw,edge.zw)),0.,1.);
    vec2 delta=rel-edge.zw*t;
    strip=min(strip,dot(delta,delta));
   }
   nearHall=max(nearHall,weight*matched*(1.-smoothstep(64.,196.,strip)));
  }
  return nearHall;
 }
`;function Or(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const f of t)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let c=1;c<f.points.length;c++){const[o,l]=f.points[c-1],u=f.points[c][0]-o,h=f.points[c][1]-l,d=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let g=0;g<d;g++){const p=(g+.5)/d,m=Math.floor(o+u*p-r[0]+80),v=Math.floor(r[1]-l-h*p+80);if(m<0||m>=160||v<0||v>=160)continue;const b=4*(160*v+m),x=e[b],w=e[b+1],y=e[b+2];e[b+3]!==255||w<55||w>175||Math.max(x,w,y)-Math.min(x,w,y)>36||n.set(b,[w-x,w-y])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(f=>i.map(c=>c[f]).sort((c,o)=>c-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([f,c])=>Math.abs(f-a)<=7&&Math.abs(c-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Hr(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:c}=e;return i.drawImage(e.texture.image,a-r[0]+80,r[1]-s+80,f-a,s-c),Or(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function Gr(e,t){const r=[];for(const i of e||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const f=s[0]-a[0],c=s[1]-a[1];Math.hypot(f,c)<2||r.push([a[0],a[1],f,c])}const n=([i,a,s,f])=>Math.hypot(i+s/2-t[0],a+f/2-t[1]);return r.sort((i,a)=>n(i)-n(a)).slice(0,8)}function qr(e,t,r,n){if(!(n>0))return[];const i=e.filter(f=>f.jimok==="과"&&f.points?.length>=3).map(f=>({a:f,d:Te(f,t,!0)})).filter(f=>f.d<r*r).sort((f,c)=>f.d-c.d),a=[];let s=3200;for(const{a:f}of i){const[c,o]=Ps(f.points),l=Math.hypot(c,o),u=c/l,h=o/l,d=([M,k])=>M*u+k*h,g=([M,k])=>k*u-M*h,p=M=>{const k=f.points.map(M),C=Math.min(...k),P=Math.max(...k);return[(C+P)/2,(P-C)/2]},[m,v]=p(d),[b,x]=p(g),w=Math.max(1.3-v,d(t)-m-r),y=Math.min(v-1.3,d(t)-m+r),S=Math.max(1.3-x,g(t)-b-r),z=Math.min(x-1.3,g(t)-b+r);for(let M=Math.ceil(w/5);M<=y/5&&s>0;M++)for(let k=Math.ceil(S/4);k<=z/4&&s>0;k++,s--){const C=[u*(m+M*5)-h*(b+k*4),h*(m+M*5)+u*(b+k*4)],P=Math.hypot(C[0]-t[0],C[1]-t[1]);if(P>r)continue;const U=Zo(f.points,C,!0);!U.inside||U.min<1.69||f.holes?.some(j=>{const F=Zo(j,C,!0);return F.inside||F.min<1.69})||a.push({p:C,d:P})}if(!s)break}return a.sort((f,c)=>f.d-c.d).slice(0,n*5).map(f=>f.p)}const Rs=14,Rt=34,go=135,wn=1.24,Ds=e=>e/2+(e<=6?2.1:4.6);function vo(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Rt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=Rt-2;s++){const f=s/Rt,c=r(e.en.map((o,l)=>o+(t.en[l]-o)*f),1.14);if(!c||e.top+(t.top-e.top)*f-2.48*f*(1-f)-c.y<5)return}if(n===null)return!0;const a=new nt(0,1,0);for(let s=0;s<e.studs.length;s++){const f=e.studs[s],c=t.studs[s];let o=new nt(f[0],e.top,f[2]);for(let l=1;l<=i;l++){const u=l/i,h=new nt(f[0]+(c[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(c[2]-f[2])*u),d=h.clone().sub(o),g=d.length(),p=new Vi().setFromUnitVectors(a,d.normalize()),m=h.clone().lerp(o,.5);n.push([m.x,m.y,m.z,.032,g,.032,0,2698545,!1,p]),o=h}}return!0}const Rn=(e,t)=>e[0]-t[0]||e[1]-t[1],Vt=e=>e[0]+","+e[1],Xr=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},Yr=Math.tan(Math.PI/8);function ea(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1],f=n*a+i*s;return f>0&&Math.abs(n*s-i*a)<=f*Yr}const Kr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function ta(e){return Es(e)}const $r=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Zr(e,t){return!$r.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function Jr(e){if(e.roads.length<2)return e;const t=new Map;if(Es(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const a=new Set,s=[];for(const f of i){const c=t.get(f);c?a.has(c)||(a.add(c),s.push(c)):s.push(f)}return s}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function Es(e,t,r){const n=[],i=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of c.points){const h=o.at(-1);(!h||Rn(h,u))&&o.push(u)}if(o.length<2)continue;const l={...c,points:o,sourceRoad:c};n.push(l);for(const u of[0,o.length-1]){const h=Vt(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:l,i:u})}}for(const{points:c}of n)for(let o=1;o<c.length-1;o++)i.delete(Vt(c[o]));if(r&&r.length>e.length){const c=new Set(e);for(const o of r)if(!c.has(o))for(const l of o.points)i.get(Vt(l))?.some(u=>u.row.bridge)&&i.delete(Vt(l))}const a=new Map;for(const c of i.values()){if(c.length!==2)continue;const[o,l]=c;if(o.row===l.row||!Kr(o.row,l.row)||t&&!Zr(o.row,l.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];ea(u(o),o.row.points[o.i],u(l))&&a.set(Vt(o.row.points[o.i]),c)}const s=new Set,f=[];for(const c of n){if(s.has(c))continue;const o=a.has(Vt(c.points[0]));if(o&&a.has(Vt(c.points.at(-1)))||t&&!o&&!a.has(Vt(c.points.at(-1))))continue;const l=[];let u=c,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),l.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const v of p){const b=d.at(-1),x=d.at(-2);b&&!Rn(b,v)||(x&&Xr(x,b,v)&&Math.hypot(v[0]-x[0],v[1]-x[1])<2e3&&d.pop(),d.push(v))}const m=a.get(Vt(p.at(-1)))?.find(v=>v.row!==u);u=m?.row,h=!!m?.i}Rn(d[0],d.at(-1))>0&&d.reverse();const g={...c.sourceRoad,points:d};if(t){if(l.length>1)for(const p of l)t.set(p,g)}else f.push(g)}if(!t){for(const c of n)s.has(c)||f.push(c.sourceRoad);return f.sort((c,o)=>Rn(c.points[0],o.points[0])||Rn(c.points.at(-1),o.points.at(-1))||c.width-o.width)}}function Qr(e){if(!e.some(i=>i[8]))return new Jo;const t=new Jo(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const a=r.getX(i),s=r.getZ(i),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const c=Math.hypot(a,s);r.setX(i,f*a/c),r.setZ(i,f*s/c),n.getY(i)||n.setXYZ(i,a/c,0,s/c)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function Ls(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,a=Math.min(t.half,r.r*.88)*Math.abs(i),s=e.get(r.line)||[];for(const f of[-1,1]){const c=n+f*r.r/i,o=Math.min(1.5,.38*r.r);c<-o||c>t.length+o||s.push({c:t,side:f,at:c,half:a})}s.length&&e.set(r.line,s)}function el(e,t,r,n){if(!t?.length)return[];const{a:i,b:a,normalA:s,normalB:f,side:c,width:o}=e,l=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(x,w=l)=>x.map((y,S)=>y-c*(o/2+.15)*w[S]),h=u(i,s),d=u(a,f),[g,p]=r(h),[m,v]=r(d),b=[];for(const x of t){if(x.side!==c)continue;const{c:w,at:y,half:S}=x,z=(m-g)*w.dz-(v-p)*w.dx;if(Math.abs(z)<.76*Math.hypot(m-g,v-p)||Math.abs(z)<.01)continue;const M=((w.x-g)*w.dz-(w.z-p)*w.dx)/z,k=(g-w.x+(m-g)*M)*w.dx+(p-w.z+(v-p)*M)*w.dz;if(Math.abs(k-y)>1.6)continue;const C=M*n,P=S*n/Math.abs(z);if(C+P+1.2<0||C-P-1.2>n)continue;const U=h.map((B,_)=>B+(d[_]-B)*M),j=(d[0]-h[0])/n,F=(d[1]-h[1])/n;b.push({lo:C-P,hi:C+P,point:U,tx:j,tz:F})}return b}function tl(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:a,tx:s,tz:f})=>{if(t<=n-1.2||t>=i+1.2)return!1;const c=Math.hypot(s,f);for(let o=1;o<e.points.length;o++){const[l,u]=e.points[o-1],h=e.points[o][0]-l,d=e.points[o][1]-u,g=h*f-d*s;if(!g||Math.abs(g)<.5*c*Math.hypot(h,d))continue;const p=((a[0]-l)*f-(a[1]-u)*s)/g;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const m=((a[0]-l)*d-(a[1]-u)*h)/g;if(Math.abs(m)<=(i-n)/2)return!0}return!1})}function nl(e,t){const r=[];for(const{lo:i,hi:a}of e)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<t-.001&&r.push(s);function n(i){let a=0;for(const{lo:s,hi:f}of e)a=Math.max(a,1-Math.max(s-i,i-f,0)/1.2);return a}return{rows:r,depth:n}}const ze=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),ol=new Set(["school","university","kindergarten","college"]),al=new Set(["civic","government","public","hospital","train_station"]),sl=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),_s=new Set(["greenhouse","glasshouse"]),Ns=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Vs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Ts=new Set(["retail","supermarket","commercial","office","hotel"]),na=new Set(["factory","industrial","manufacture"]),oa=new Set(["warehouse","hangar","shed"]);function Ws(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(xt(e))/2,span:t}}function ba(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,a=0,s=0,f=e.shops?.length||0,c=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:g,span:p}=Ws(h?.points),m=Number(h?.height)||0,v=Number(h?.floors||h?.levels||h?.housingFloors)||0,b=r.length>0&&Array.isArray(h?.points)&&h.points.length>0&&r.some(x=>Te(x,h.points[0],!0)===0);(m>=16||v>=5)&&c++,h?.industrial===!0||na.has(d)||oa.has(d)||!h?.residential&&(b||!d&&v<=3&&(!m||m<=15)&&(p>=20&&g>=240||(v===1||!v&&m>0&&m<=9.5)&&p>=18&&g>=200))&&h?.industrial!==!1?(n++,i+=g,o+=g):_s.has(d)||Ns.has(d)?(a++,o+=g):Vs.has(d)||h?.residential&&v>0&&v<=3?(s++,o+=g):Ts.has(d)?(f++,o+=g):(h?.residential||d==="apartments")&&(o+=g)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&n>=1||n>=3&&(n>=(s+f)*.35||i>=o*.4)||n>=2&&i>=1400&&f<=3&&c<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&s>=1)&&c<=2&&f<4?"rural":t.length>=3||f>0||c>0?"urban":null}function Os(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([s,f],[c,o])=>[s+c/n.length,f+o/n.length],[0,0]);if(!r.some(s=>Te(s,i,!0)===0&&n.every(([f,c])=>Te(s,[.8*f+.2*i[0],.8*c+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:f}=Ws(n),c=f/s;if(s>=22&&c>=4&&c<=10&&s>=3.5*c&&n.every(([o,l],u)=>{const[h,d]=n[(u+1)%4],[g,p]=n[(u+3)%4];return Math.abs((h-o)*(g-o)+(d-l)*(p-l))<.06*f}))return ze.greenhouse}return ze.barn}function il(e,t,{kind:r,levels:n,hall:i,district:a,area:s=0,span:f=0,inIndustrialZone:c=!1,crops:o}={}){const l=ze,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return l.apartment;if(_s.has(u))return l.greenhouse;if(Ns.has(u))return l.barn;if(sl.has(u))return l.religious;if(ol.has(u))return l.school;if(al.has(u))return l.civic;if(e.industrial===!0)return oa.has(u)?l.warehouse:na.has(u)?l.factory:i>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(Vs.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Ts.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return l.other;if(e.residential)return n>=5||t>=16?l.apartment:l.house;if(!c&&n===1){const h=Os(e,t,o);if(h)return h}if(e.industrial!==!1){if(oa.has(u))return l.warehouse;if(na.has(u))return l.factory;if(i>0&&n===1)return i>=32?l.warehouse:l.factory}return e.size?l.other:(c||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||s>=420)&&n===1?l.warehouse:l.factory:a==="rural"?n===1&&f>=17&&s>=150&&e.industrial!==!1?l.warehouse:n<=2&&t<=9?l.house:n<=4?l.shop:l.other:a==="urban"?n<=8&&t<=30?l.shop:l.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?l.shop:l.other}const Hs=new Set(["primary","secondary","tertiary"]),Gs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),rl=new Set(["asphalt","paved"]),ll=new Set(["driveway","parking_aisle","alley"]),cl=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),xo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_n=e=>e!=null&&!["no","false","0"].includes(String(e));function fl(e){return e.frontage===!1?!1:(Hs.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_n(e.bridge)&&!_n(e.tunnel)&&!e.tracktype&&!_n(e.ramp)&&!_n(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Gs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function aa(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function Eo(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?aa(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&aa(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function ul(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(xo))continue;let a=0,s=0;for(const[o,l]of i)a+=o,s+=l;const f=Number(n.floors??n.levels??n.housingFloors)||0,c=cl.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/i.length,s/i.length,c])}return t}function hl(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))xo(r?.point)&&t.push(r.point);return t}function dl({a:e,dx:t,dy:r,length:n},i,a){let s=0,f=0;for(const[c,o,l]of i){const u=c-e[0],h=o-e[1],d=u*t+h*r;if(d>=-30&&d<=n+30&&Math.abs(t*h-r*u)<=60){if(++s>=3)return!0;l&&f++}}return!!(s>=2&&(f>=1||a.some(([c,o])=>{const l=c-e[0],u=o-e[1],h=l*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*l)<=48})))}function pl({line:e,a:t,dx:r,dy:n,length:i},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||ll.has(e.service)||e.surface&&!rl.has(e.surface)||a.length<6)return!1;let f=0,c=0,o=0;for(const[l,u,h]of a){const d=l-t[0],g=u-t[1],p=d*r+g*n,m=Math.abs(r*g-n*d);p>=-25&&p<=i+25&&m<=55&&(f++,h&&o++,p>=-18&&p<=i+18&&m<=36&&c++)}return!!(a.length>=10&&f>=6&&c>=3||f>=4&&c>=2&&(o>=2||s.some(([l,u])=>{const h=l-t[0],d=u-t[1],g=h*r+d*n;return g>=-25&&g<=i+25&&Math.abs(r*d-n*h)<=45})))}function ml(e,t){const{line:r,a:n,dx:i,dy:a,length:s}=e;let f=0,c;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],h=l*i+u*a,d=h+o.length*(o.dx*i+o.dy*a),g=Math.max(0,Math.min(h,d)),p=Math.min(s,Math.max(h,d));if(p<=g)continue;const m=p-g<Math.min(4,.6*s,.6*o.length);if(m&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const v=((g+p)*.5-h)/(d-h),b=i*u-a*l+v*o.length*(i*o.dy-a*o.dx),x=(r.width+o.line.width)*.5;if(Math.abs(b)<x*.55||Math.abs(b)>x+10)continue;const w=b>0?1:2;if(m){const y=c;if(c={q:o,side:w,span:p-g},!y||y.side!==w||y.q.line!==o.line||y.q.index+1!==o.index||y.q.dx*o.dx+y.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||y.span+p-g<s-1e-8)continue}f|=w}return f}function gl(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function vl(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=ul(t),n=hl(e.shops),i=ba(e)==="urban",a=[],s=[];let f=2048;const c=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!fl(u)||!Array.isArray(u.points))continue;const h=Eo(u,1),d=Eo(u,-1),g=h!==null||d!==null;(h||d?c:o).push({line:u,explicit:g})}for(const{line:u,explicit:h}of c.concat(o).slice(0,130)){const d=_n(u.oneway)||u.paintFlow==="one-way";for(let g=1;g<u.points.length&&f>0&&a.length<768;g++,f--){const p=u.points[g-1],m=u.points[g];if(!xo(p)||!xo(m))continue;const v=m[0]-p[0],b=m[1]-p[1],x=Math.hypot(v,b);x>=.05&&a.push({line:u,explicit:h,oneway:d,index:g,a:p,b:m,dx:v/x,dy:b/x,length:x})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:h,a:d,b:g,dx:p,dy:m,explicit:v}=u,b=h.lanes>=4&&h.width>=10&&(Gs.has(h.surface)||!h.surface&&i),x=Hs.has(h.roadClass)&&h.width>=5&&(b||dl(u,r,n)),w=i&&pl(u,r,n);if(!v&&!x&&!w)continue;const y=ml(u,a),S=h.width>=10||h.lanes>=4?2.4:!v&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const z of[1,-1]){if(y&(z>0?1:2)||Eo(h,z)===!1)continue;const M=aa(h,z)??S,k=z*(h.width*.5+M*.5+.15),C=([j,F])=>[j-m*k,F+p*k],P={a:C(d),b:C(g),width:M,owner:h,side:z},U=l.get(z);if(U?.line===h&&gl(U,{...u,edge:P},k),l.set(z,{...u,edge:P}),s.push(P),s.length===384)return s}}return s}const La=e=>Number.isFinite(e)&&Math.abs(e)<=At+.01,xl=e=>Array.isArray(e)&&e.length===2&&La(e[0])&&La(e[1]),ya=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(xl),Lo=e=>ya(e,3)&&Math.abs(xt(e))>2,_o=(e,t)=>Array.isArray(e)?e.slice(0,t):[],bo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),sa=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function bl({latitude:e,longitude:t}={}){const r=[[0,-At],[0,At],[1,-At],[1,At]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(t+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,i)=>r.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function lo(e,t,r,n){const i=bo(t,r);if(i<2)return!1;const a=(r[0]-t[0])/i,s=(r[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,c=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=f(e.a),l=f(e.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=i+1.5&&Math.abs(o-l)>=.96*bo(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=n}function yl(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const f=sa(s.a,s.b,.5);for(const c of r){const o=c.points;if(a-=o.length,a<0)return;if(c.holes?.length||!o.some((h,d)=>{const g=o[(d+1)%o.length];return!n(h,g)&&lo(s,h,g,8)}))continue;const l=Te(c,f,!0);if(l<.25||l>64)continue;i.every(h=>!ya(h?.points,2)||(a-=h.points.length,a<0)?!1:Te(h,f,!1)>(Math.sqrt(l)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function wl(e){const t=[],r=bl(e?.origin||{}),n=new Set;let i=1600;function a(o,l,u,h=!1,d,g=!1,p=!1){const m=bo(o,l);if(m<.5||m>i||t.length>=160||r(o,l))return;const v=[o,l].map(b=>b.map(x=>Math.round(x*10)).join(",")).sort().join("/");n.has(v)||(n.add(v),i-=m,t.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&g?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of _o(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!ya(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],h=o.points[l];if(r(u,h)||t.some(d=>lo(d,u,h,1.6)||lo({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=_o(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Lo(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(xt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return yl(e,t,s,r),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let c=5e5;for(const o of _o(e.estates,20)){if(!Lo(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Lo))continue;const h=u.reduce((g,p)=>g+p.length,l.length),d=g=>(c-=h,c>=0&&Te(o,g,!0)===0);if(!s.some(g=>g.points.every(d))){if(c<0)break;continue}for(let g=0;g<l.length;g++){const p=l[g],m=l[(g+1)%l.length],v=bo(p,m);if(r(p,m))continue;for(const M of f)!M.residential&&lo(M,p,m,1.5)&&(M.residential=!0);if(v<6||t.length>=160||i<.5)continue;const b=(m[0]-p[0])/v,x=(m[1]-p[1])/v,w=M=>(M[0]-p[0])*b+(M[1]-p[1])*x,y=M=>Math.abs((M[0]-p[0])*x-(M[1]-p[1])*b)<1.5;if(t.some(M=>y(M.a)&&y(M.b)&&Math.min(w(M.a),w(M.b))<v&&Math.max(w(M.a),w(M.b))>0))continue;const S=Math.ceil(v/32),z=Math.min(3,v*.2)/v;for(let M=0;M<S&&(a(sa(p,m,M/S+z),sa(p,m,(M+1)/S-z),"hedge",!0),!(t.length>=160||i<.5));M++);}}return t}const Ml=new Set(["primary","secondary","tertiary","trunk","minor","service"]),_a=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Na=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function kl(e,t,r,n,i,a){const s=a*a;for(const f of e){const c=f.b[0]-f.a[0],o=f.b[1]-f.a[1],l=Math.hypot(c,o);if(l<.4||Math.abs((c*n+o*i)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*c+(r-f.a[1])*o)/(l*l))),h=f.a[0]+c*u-t,d=f.a[1]+o*u-r;if(h*h+d*d<=s)return!0}return!1}function Sl(e,t,r,n,i){for(const a of e){if(a.owner!==t||a.side!==r)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],c=s*s+f*f;if(c<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*f)/c;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function zl(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!Ml.has(f.roadClass)||_a.has(f.highway)||_a.has(f.subclass))continue;const c=Number(f.width);if(!Number.isFinite(c)||c<3.5||c>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=c*.5;for(let l=1;l<f.points.length&&a.length<96&&s>=4;l++){const u=f.points[l-1],h=f.points[l];if(!Na(u)||!Na(h))continue;const d=h[0]-u[0],g=h[1]-u[1],p=Math.hypot(d,g);if(p<3.5)continue;const m=d/p,v=g/p,b=Math.max(1,Math.ceil(p/6));for(const x of[1,-1]){const w=-v*x,y=m*x,S=[];for(let z=0;z<b;z++){const M=z/b,k=(z+1)/b,C=(M+k)*.5,P=u[0]+d*C,U=u[1]+g*C;if(Math.max(Math.abs(P),Math.abs(U))>At-4)continue;const j=Sl(r,f,x,P,U),F=i(P+w*o,U+y*o),B=i(P+w*(o+j+4.5),U+y*(o+j+4.5)),_=i(P+w*(o+j+9),U+y*(o+j+9));if(![F,B,_].every(Number.isFinite))continue;const W=_-F,D=B-F;let E=null,T=0,Y=0;if(W>=2&&D>=.65?(E="retaining",T=o+(j>0?j+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(W*10)/10))):W<=-2&&D<=-.65&&j===0&&(E="guardrail",T=o+.36,Y=.83),!E)continue;const H=P+w*T,te=U+y*T;if(kl(n,H,te,m,v,2.4))continue;const ie=S[S.length-1];ie&&ie.kind===E&&Math.abs(ie.offsetDist-T)<.35&&Math.abs(ie.t1-M)<1e-6?(ie.t1=k,ie.height=Math.max(ie.height,Y)):S.push({t0:M,t1:k,kind:E,offsetDist:T,height:Y})}for(const z of S){if(a.length>=96||s<4)break;const M=(z.t1-z.t0)*p;if(M<4)continue;const k=Math.min(M,s),C=z.t0+k/p,P=[u[0]+d*z.t0+w*z.offsetDist,u[1]+g*z.t0+y*z.offsetDist],U=[u[0]+d*C+w*z.offsetDist,u[1]+g*C+y*z.offsetDist];s-=k,a.push({a:P,b:U,kind:z.kind,width:z.kind==="guardrail"?.16:.3,height:z.height,owner:f})}}}}return a}function qs(e,t,r,n,i=[0,0],a,s=null,f=null){const c=vl(e),o=wl(e),l=[],u=s?zl(e,s,c,o):[];if(!c.length&&!o.length&&!u.length&&!(f&&e.walkFronts?.length))return l;const h=(k,C)=>k&&k[0]*k[0]+k[1]*k[1]>4/3?Math.hypot(...k)*(C/2+.15):0,d=c.reduce((k,C)=>Math.max(k,C.width*.5+.75,h(C.normalA,C.width),h(C.normalB,C.width)),2),g=new Map,p=k=>Math.floor(k/14),m=e.full||e;let v=42e3,b=12e5;function x(k,C,P=!1,U=!1,j=!1,F=!1){const B=k.points;if(!B?.length)return;let _=1/0,W=1/0,D=-1/0,E=-1/0;for(const[H,te]of B)_=Math.min(_,H),D=Math.max(D,H),W=Math.min(W,te),E=Math.max(E,te);const T=C+d,Y={row:k,r:C,closed:P,gate:U,building:j,road:F,cost:B.length+(k.holes||[]).reduce((H,te)=>H+te.length,0)};for(let H=p(_-T);H<=p(D+T);H++)for(let te=p(W-T);te<=p(E+T);te++){if(--v<0)return;const ie=H*100+te;g.has(ie)||g.set(ie,[]),g.get(ie).push(Y)}}for(const k of m.roads||[])k.bridge||x(k,Math.min(20,k.width/2||2.5)+.33,!1,!1,!1,!0);for(const k of m.buildings||[])x(k,.32,!0,!1,!0);for(const k of e.extra||[])x(k,.32,!0,!1,!0);for(const k of m.land||[])["water","beach"].includes(k.kind)&&x(k,.3,!0);for(const k of e.gates||[])x({points:[k]},2.5,!1,!0);const w=new Set;for(const k of e.roads||[])!k.bridge&&Te(k,i,!1)<(k.width/2)**2&&w.add(k);const y=(k,C,P,U,j,F=!1,B="walk",_=C)=>{const[W,D]=t(k);if(Math.max(Math.abs(k[0]),Math.abs(k[1]))+C>At||ma(e,k)||!w.has(P)&&Math.abs(W)<r/2+C+1&&Math.abs(D)<n/2+C+1)return!1;const E=B==="guardrail"||B==="retaining";for(const{row:T,r:Y,closed:H,gate:te,building:ie,road:ue,cost:ve}of g.get(p(k[0])*100+p(k[1]))||[]){if(T===P||te&&B==="walk"||F&&ie)continue;if((b-=ve)<0)return!1;const be=te?(T.points[0][0]-k[0])**2+(T.points[0][1]-k[1])**2:Te(T,k,H),se=E&&ue?Math.max(.5,Y-.33+_+.08):Y+C;if(be<se*se&&!(j.length&&tl(T,U,j)))return!1}return!0},S=(k,C,P,U,j,F,B,_)=>{if(y(k,C,F,B,_))return P;if(!y(k,C,F,B,_,!0))return 0;const W=k[0]-U*(P*.5+.15),D=k[1]-j*(P*.5+.15),E=(g.get(p(k[0])*100+p(k[1]))||[]).filter(Y=>Y.building);for(const Y of E)if((b-=Y.cost)<0||Te(Y.row,[W,D],!0)<.22*.22)return 0;const T=[P,1.5,1.15,.85].filter((Y,H,te)=>Y<=P&&(H===0||te[H-1]-Y>.05));e:for(const Y of T){const H=(Y+.15)*.5,te=W+U*H,ie=D+j*H;for(const ue of E){if((b-=ue.cost)<0)return 0;if(Te(ue.row,[te,ie],!0)<(H+.12)**2)continue e}return Y}return 0};let z=9e3;function M(k){const{a:C,b:P,owner:U,kind:j="walk",residential:F,side:B,normalA:_,normalB:W}=k,D=k.width??(j==="hedge"?.76:F?.5:.24),E=P[0]-C[0],T=P[1]-C[1],Y=Math.hypot(E,T);if(!(Y>.05))return;const H=Math.ceil(Y/1.25),te=ne=>[C[0]+E*ne/H,C[1]+T*ne/H],ie=j==="walk"?-T/Y*(B||1):0,ue=j==="walk"?E/Y*(B||1):0,ve=j==="walk"&&U?el(k,a?.get(U),t,Y):[],be=Math.hypot(D/2,Y/(2*H)),se=h(_,D),je=h(W,D),re=se&&!y(C,se,U,0,ve,!1,j,D/2),q=je&&!y(P,je,U,Y,ve,!1,j,D/2);let ae=-1,O=D;for(let ne=0;ne<=H;ne++){if(--z<0||b<0||v<0||l.length>=420)return;const Se=ne<H&&!(ne===0&&re)&&!(ne===H-1&&q)?j==="walk"?S(te(ne+.5),be,D,ie,ue,U,(ne+.5)*Y/H,ve):y(te(ne+.5),be,U,(ne+.5)*Y/H,ve,!1,j,D/2)?D:0:0;if(Se>0)ae<0?(ae=ne,O=Se):Se<O&&(O=Se);else if(ae>=0){if((ne-ae)*Y/H>=Math.min(Y,j==="retaining"?4.8:j==="guardrail"?3.2:j==="walk"?1.6:.8)){const ye={a:te(ae),b:te(ne),kind:j,width:D,...k.height!=null?{height:k.height}:{},...k.agri?{agri:!0}:{},...k.stone?{stone:!0}:{},residential:F,side:B,dropA:ae>0,dropB:ne<H,...j==="walk"&&O<D-1e-6?{backLimit:O-D*.5}:{},normalA:ae===0?_:null,normalB:ne===H?W:null},Be=ae*Y/H;if(ve.length&&(ye.bands=ve.filter(Me=>Me.hi+1.2>Be&&Me.lo-1.2<ne*Y/H).map(Me=>({lo:Me.lo-Be,hi:Me.hi-Be}))),j==="walk"&&(ye.normalA||ye.normalB)){const Me=Pe=>Pe?(E*Pe[0]+T*Pe[1])/Y:0,Ue=B*(Me(ye.normalB)-Me(ye.normalA)),Ie=(ne-ae)*Y/H,Fe=ye.backLimit??D/2;Ie+Math.min((-D/2-.15)*Ue,Fe*Ue)>.001?l.push(ye):Ue<0&&ye.dropA!==ye.dropB&&!ye.bands?.length&&(ye.backLimit=Math.min(Fe,(Ie-.02)/-Ue),l.push(ye))}else l.push(ye)}ae=-1,O=D}}}for(const k of c)M(k);for(const{a:k,b:C,width:P}of l)x({points:[k,C]},P/2);for(const k of o)M(k);for(const k of u)M(k);if(f&&e.walkFronts?.length){const k=l.length;for(const C of l)C.kind!=="walk"&&x({points:[C.a,C.b]},C.width/2+.25);for(const C of e.walkFronts)M(C);for(const C of l.splice(k))Math.hypot(C.a[0]-C.b[0],C.a[1]-C.b[1])>=2&&f.push(C)}return l}const No=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Va(e,t){const r=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let c=1;c<a.points.length;c++){const[o,l]=a.points[c-1],[u,h]=a.points[c],d=Math.hypot(u-o,h-l);d<.01||(r.push({line:a,x:o,z:l,u,v:h,start:f,length:d,r:s,dx:(u-o)/d,dz:(h-l)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(l,h)-s,high:Math.max(l,h)+s}),f+=d)}}function i(a,s,f,c,o){const l=a.r>=No(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/c,d=Math.min(18,h);let g=u-d,p=u+d;if(t&&a.r>=1.5){const v=t.get(a.line)||[];v.push([g,p]),t.set(a.line,v)}if(!l)return;const m=n.get(a.line)||[];if(h>18){let v=Math.max(-s,-h),b=Math.min(a.length-s,h);const x=a.dx*f.dx+a.dz*f.dz;if(Math.abs(x)>1e-8){const w=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,y=a.r*c+.55,S=(-y-w)/x,z=(f.length+y-w)/x,M=(-.55-w)*x,k=(f.length+.55-w)*x,C=(f.r+.55)*c;v=Math.max(v,Math.min(S,z),Math.min(M,k)-C),b=Math.min(b,Math.max(S,z),Math.max(M,k)+C)}b>v&&(g=Math.min(g,a.start+s+v),p=Math.max(p,a.start+s+b))}m.push([g,p]),n.set(a.line,m)}r.sort((a,s)=>a.left-s.left);for(let a=0;a<r.length;a++){const s=r[a];for(let f=a+1;f<r.length&&r[f].left<=s.right;f++){const c=r[f];if(s.line===c.line||s.high<c.low||s.low>c.high||s.r<No(s.line)&&c.r<No(c.line)&&!t||s.line.bridge===!0!=(c.line.bridge===!0))continue;const o=s.dx*c.dz-s.dz*c.dx,l=Math.abs(o);if(l<.14)continue;const u=c.x-s.x,h=c.z-s.z,d=(u*c.dz-h*c.dx)/o,g=(u*s.dz-h*s.dx)/o,p=c.r+(s.line.roadClass&&c.line.roadClass?1.2:0),m=s.r+(s.line.roadClass&&c.line.roadClass?1.2:0);if(d<-p||d>s.length+p||g<-m||g>c.length+m)continue;const v=Math.abs(s.dx*c.dx+s.dz*c.dz);i(s,d,c,l,v),i(c,g,s,l,v)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const ia=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Cl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Al(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||ia.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[c,o]=a.points[f-1],[l,u]=a.points[f],h=Math.hypot(l-c,u-o);h<.05||r.push({line:a,x:c,y:o,dx:(l-c)/h,dy:(u-o)/h,len:h,r:s})}}if(!r.length)return e;let n=!1;const i=e.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||ia.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let c=null;for(const l of[0,s.length-1]){const u=s[l],h=s[l===0?1:l-1],d=u[0]-h[0],g=u[1]-h[1],p=Math.hypot(d,g);if(p<.05)continue;const m=d/p,v=g/p;let b=!1,x=null,w=1/0;for(const y of r){if(y.line===a)continue;const S=Math.max(0,Math.min(y.len,(u[0]-y.x)*y.dx+(u[1]-y.y)*y.dy)),z=y.x+y.dx*S,M=y.y+y.dy*S,k=Math.hypot(z-u[0],M-u[1]);if(k<=.05){b=!0;break}if(k>y.r+1.8)continue;const C=m*y.dy-v*y.dx;if(Math.abs(C)<.24)continue;const U=y.x-u[0],j=y.y-u[1],F=(U*y.dy-j*y.dx)/C,B=(U*v-j*m)/C,_=y.r+Math.max(2.4,f*.8);if(F<=0||F>_||B<-.8||B>y.len+.8)continue;const W=Math.max(0,Math.min(y.len,B)),D=F+Math.abs(B-W);D<w&&(w=D,x=[y.x+y.dx*W,y.y+y.dy*W])}!b&&x&&(c??=s.map(y=>[y[0],y[1]]),c[l]=x)}if(!c)return a;n=!0;const o={...a,points:c};return t?.set(a,o),o});return n?i:e}function jl(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const f of e){const c=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||ia.has(f.roadClass)||Cl.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(c>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let l=1;l<o.length;l++){const[u,h]=o[l-1],[d,g]=o[l],p=Math.hypot(d-u,g-h);p>=1.2&&r.push({line:f,x:u,z:h,u:d,v:g,len:p,r:c,dx:(d-u)/p,dz:(g-h)/p})}}if(r.length<2)return[];const n=new Map,i=72;let a=null;for(let f=0;f<r.length;f++){const c=r[f];for(let o=f+1;o<r.length;o++){const l=r[o];if(c.line===l.line)continue;const u=c.dx*l.dz-c.dz*l.dx;if(Math.abs(u)<.32)continue;const d=l.x-c.x,g=l.z-c.z,p=(d*l.dz-g*l.dx)/u,m=(d*c.dz-g*c.dx)/u;if(p<-l.r*.6||p>c.len+l.r*.6||m<-c.r*.6||m>l.len+c.r*.6)continue;const v=c.x+c.dx*Math.max(0,Math.min(c.len,p)),b=c.z+c.dz*Math.max(0,Math.min(c.len,p)),x=v*v+b*b;if(a&&x>a.distance)continue;const w=Math.round(v*2)+":"+Math.round(b*2);let y=n.get(w);const S=[];if(p>1.4&&S.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:p}),c.len-p>1.4&&S.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-p}),m>1.4&&S.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:m}),l.len-m>1.4&&S.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-m}),!(S.length<2)){for(const z of S)z.ang=Math.atan2(z.dz,z.dx);S.sort((z,M)=>z.ang-M.ang);for(let z=0;z<S.length;z++){const M=S[z],k=S[(z+1)%S.length];if(M.line===k.line)continue;let C=k.ang-M.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const P=Math.round(M.ang*20)+":"+Math.round(k.ang*20);if(y?.corners.has(P))continue;const U=Math.sin(C),j=Math.cos(C),F=(k.r+M.r*j)/U,B=(M.r+k.r*j)/U,_=Math.min(4.6,Math.max(1.8,Math.min(M.r,k.r)*.9)),W=_/Math.tan(C/2);if(F+W>M.avail+1.2||B+W>k.avail+1.2)continue;if(!y&&(y={centre:w,distance:x,corners:new Map},n.set(w,y),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const G of n.values())(!a||G.distance>a.distance)&&(a=G);const D=[-M.dz,M.dx],E=v+M.dx*F+D[0]*M.r,T=b+M.dz*F+D[1]*M.r,Y=E+M.dx*W,H=T+M.dz*W,te=E+k.dx*W,ie=T+k.dz*W,ue=Y+D[0]*_,ve=H+D[1]*_,be=Math.atan2(H-ve,Y-ue);let se=Math.atan2(ie-ve,te-ue)-be;for(;se>Math.PI;)se-=Math.PI*2;for(;se<-Math.PI;)se+=Math.PI*2;const je=4,re=[];for(let G=0;G<=je;G++){const Se=be+se*G/je;re.push([ue+Math.cos(Se)*_,ve+Math.sin(Se)*_])}const q=E+(v-E)*.12,ae=T+(b-T)*.12,O=M.r<=k.r?M.line:k.line,ne=[];for(let G=0;G<je;G++)ne.push([[q,.1192,ae],[re[G][0],.1192,re[G][1]],[re[G+1][0],.1192,re[G+1][1]]]);y.corners.set(P,{line:O,tris:ne})}}}}const s=[];for(const f of[...n.values()].sort((c,o)=>c.distance-o.distance))if(s.length+f.corners.size<=i&&s.push(...f.corners.values()),s.length===i)break;return s}function Xs(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of e){if(a>=t+r)break;const f=Math.max(0,(a-t)/r),c=Math.min(1,(s-t)/r);c<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=c:n.push([Math.max(i,f),c,0]),i=c)}return i<1&&n.push([i,1,1]),n}function Ys(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],s=e[n-1],f=e[n+1],c=i-s[0],o=a-s[1],l=f[0]-i,u=f[1]-a,h=Math.hypot(c,o),d=Math.hypot(l,u);if(Math.min(h,d)<.01)continue;const g=1+(c*l+o*u)/(h*d);g<.5||t*Math.abs(c*u-o*l)/(h*d*g)>.45*Math.min(h,d)||(r[n]=[(o/h+u/d)/g,-(c/h+l/d)/g])}return r}const Pl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ks(e,t,r){const n=e.points;if(e.bridge||!Pl.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const s=[n[0]];let f=0;for(let c=1;c<n.length-1;c++){const o=n[c],[l,u]=o,h=l-n[c-1][0],d=u-n[c-1][1],g=n[c+1][0]-l,p=n[c+1][1]-u,m=Math.hypot(h,d),v=Math.hypot(g,p);f+=m;const b=Math.atan2(h*p-d*g,h*g+d*p),x=Math.abs(b);if(x<.045||x>1.96||Math.min(m,v)<.85){s.push(o);continue}const w=Math.tan(x/2),y=Math.min(Math.max(13,i*3.1),.43*Math.min(m,v)/w,Math.min(3.4,i*.29)/(1-Math.cos(x/2))),S=y*w,z=Math.max(3,Math.ceil(x/.063));if(y<a+3.2||z>r.left||t?.some(([j,F])=>j<f+S&&F>f-S)){s.push(o);continue}const M=h/m,k=d/m,C=Math.sign(b),P=l-M*S,U=u-k*S;s.push([P,U]);for(let j=1;j<z;j++){const F=x*j/z,B=y*Math.sin(F),_=C*y*(1-Math.cos(F));s.push([P+M*B-k*_,U+k*B+M*_])}s.push([l+S*g/v,u+S*p/v]),r.left-=z}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function ra(e){const t=Jr(e),r=new Map,n=Al(t.roads,r),i=n===t.roads?t:{...t,roads:n},a=new Map,s=Va(i.roads,a),f={left:640},c=i.roads.map((l,u)=>{const h=Ks(l,a.get(l),f);return h!==l&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:s};const o={...t,roads:c};return t.full&&(o.full={...t.full,roads:t.full.roads.map(l=>r.get(l)||l)}),{visual:o,junctions:Va(c)}}const Jt=1024,mt=Jt/2;let Ul,Bl;function Ta(e=!1){const t=new Uint8Array(Jt*Jt*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(l,u,h,d,g,p){const m=Math.cos(g),v=Math.sin(g),b=Math.ceil(Math.abs(m*h)+Math.abs(v*d)),x=Math.ceil(Math.abs(v*h)+Math.abs(m*d)),w=1/(h*h),y=1/(d*d);for(let S=Math.max(4,Math.floor(u)-x);S<=Math.min(mt-5,u+x);S++){const z=S-u;for(let M=Math.max(4,Math.floor(l)-b);M<=Math.min(mt-5,l+b);M++){const k=M-l,C=m*k+v*z,P=m*z-v*k;if(C*C*w+P*P*y>1||e&&p&&!a&&Math.abs(P)>d*(1-C*C*w))continue;const U=(s+S*Jt+M)*4;p&&S>(a?54:88)?(t[U]=Math.min(225,e?p*(P>0?1.18:.71):Math.max(t[U],p*(P>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},c=function(l,u,h,d,g,p){const m=Math.cos(h)*d,v=Math.sin(h)*d;if(f(l+m*.5,u+v*.5,d*.56,g,h,0),l+=m,u+=v,p>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let x=-1;x<=1;x++){const w=h+b+x*(.48+n()*.6),y=x===0?.75+n()*.12:.55+n()*.24;c(l-x*x*m*.19,u-x*x*v*.19,w,d*y,g*.7,p-1)}}if(p<=2){const b=76+n()*66+.035*u;for(let x=0;x<(p?9:19);x++){const w=n()*6.283,y=Math.sqrt(n())*(p?16:27),S=3.2+n()*4.8;f(l+Math.cos(w)*y,u+Math.sin(w)*y,S,S*(.34+.28*n()),w+n()*.8,b*(.58+n()*.58))}}},o=function(l,u,h,d,g,p){const m=Math.cos(h)*d,v=Math.sin(h)*d;f(l+m*.5,u+v*.5,d*.55,g,h,0);const b=l+m,x=u+v;if(p>0){const w=p>=3?3:2;for(let y=0;y<w;y++){const S=(y+.35)/w,z=l+m*S,M=u+v*S;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;o(z,M,C,d*(.54-.12*S)*(1+.18*n()),g*.66,p-1)}}o(b,x,h+(n()-.5)*.16,d*(.64+.1*n()),g*.72,p-1)}if(p<=2){const w=68+n()*58+.032*x,y=p?14:26;for(let S=0;S<y;S++){const z=h+(n()-.5)*2.35,M=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;f(b+Math.cos(z)*M,x+Math.sin(z)*M,k,k*(.14+.09*n()),z,w*(.54+n()*.54))}}};const a=i>=2,s=mt*((i&1)+(i>>1)*Jt);if(e){let l=function(h,d,g,p,m){const v=Math.cos(g)*p,b=Math.sin(g)*p;if(f(h+v*.5,d+b*.5,p*.53,.9+m*1.1,g,0),m)for(let x=-1;x<=1;x++){const w=x===0?1:.54+.36*n(),y=x*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-g);l(h+v*w,d+b*w,g+y,p*(x===0?.78:.63+.15*n()),m-1)}else{const x=85+n()*100,w=a?28:11;for(let y=0;y<w;y++){const S=y/w,z=g+(y%2?1:-1)*((a?.88-.55*S:.45)+.86*n()),M=a?9+14*n():10+11*n(),k=h+v*S+Math.cos(z)*M*.84,C=d+b*S+Math.sin(z)*M*.84;f(k,C,M,M*(a?.095:.38+.19*n()),z,x*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;l(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])l(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{c(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])c(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!e){const l=new Float32Array(mt*mt);for(const u of[51,22,9,4]){const h=Math.ceil(mt/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),g=u>30?90:u>15?74:54;for(let p=0;p<mt;p++){const m=p/u,v=m%1;for(let b=0;b<mt;b++){const x=b/u,w=x%1,y=Math.floor(x)+Math.floor(m)*h;l[p*mt+b]+=g*((1-v)*((1-w)*d[y]+w*d[y+1])+v*((1-w)*d[y+h]+w*d[y+h+1]))}}}for(let u=0;u<mt;u++)for(let h=0;h<mt;h++){const d=(s+u*Jt+h)*4;if(!t[d+2])continue;const g=l[u*mt+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+g*1.75)),g<-51&&(t[d+2]=0)}}}return t}function $s(e=!1){const t=e?Bl??=Ta(!0):Ul??=Ta(),r=new Cn(t,Jt,Jt);return r.generateMipmaps=!0,r.minFilter=dn,r.magFilter=Xt,r.needsUpdate=!0,r}const Il=new De(7231815),Fl=new De(7886916),Rl=[4877107,5798203,4152878,5337399].map(e=>new De(e)),Dl=[3694395,4549955,3167542].map(e=>new De(e)),Vo=2*Math.PI,la=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function El(e,t,r,n,i,a,s,f=0,c=null){const{pos:o,rgb:l,norm:u,uv:h,index:d}=e;let g=1021+((i+187009)%174659+174659)%174659;const p=()=>(g=g*16807%2147483647)/2147483647;p(),p(),p();const m=c===!0||p()<(s?.46:.24)&&c!==!1,v=m?Dl:Rl,b=v[Math.floor(p()*v.length)],x=m?Fl:Il,w=n*(m?3.35+.75*p():2.78+.82*p()),y=a+Vo*p();e.shadows.push({x:t,z:r,r:n,h:w,evergreen:m});function S(C,P,U,j,F,B,_,W,D,E,T){return o.push(t+C,f+P,r+U),u.push(j,F,B),l.push(_.r*W,_.g*W,_.b*W),h.push(D,E,T),o.length/3-1}function z(C){d.push(C,C+1,C+2,C+2,C+3,C)}const M=o.length/3,k=m?w*.82:w*.68;for(let C=0;C<6;C++){const P=y+C*Vo/6,U=Math.cos(P),j=Math.sin(P);S(.072*n*U,0,.072*n*j,U,0,j,x,.52,C,0,-1),S((m?.018:.022)*n*U,k,(m?.018:.022)*n*j,U,0,j,x,.82,C,k,-1);const F=M+C*2,B=M+(C+1)%6*2;d.push(F,F+1,B,F+1,B+1,B)}for(let C=0;C<10;C++){const P=y+2.39996*C,U=Math.cos(P),j=Math.sin(P),F=C/9,B=m?w*(.18+.54*F):w*(.245+.21*F),_=m?.76*(1-.74*F)+.05:.72*(1-F)+.13*p(),W=n*Math.sqrt(Math.max(.04,1-_*_))*(m?.62*(1-.42*F):.92),D=m?Math.min(w*1.02,B+w*(.28-.08*F)+.06*w*(p()-.5)):w*(.7+.31*F+.19*(p()-.5)),E=n*_;if(C<5){const H=o.length/3;for(let te=0;te<3;te++){const ie=P+Vo*te/3,ue=Math.cos(ie),ve=Math.sin(ie);S(n*.042*ue,B,n*.042*ve,ue,0,ve,x,.66,te,B,-1)}S(U*E*.72,B+(D-B)*.72,j*E*.72,U,0,j,x,.72,1,D,-1),d.push(H,H+1,H+3,H+1,H+2,H+3,H+2,H,H+3)}const T=(m?2:0)+Math.floor(p()*2),Y=(s?.78:.86)*(.72+.28*p());z(o.length/3);for(const[H,te]of[[-1,0],[1,0],[1,1],[-1,1]]){const ie=m&&te>0?.52:1,ue=U*E*te-j*W*H*ie,ve=j*E*te+U*W*H*ie,be=(T%2+.5+.496*H)*.5,se=(Math.floor(T/2)+.004+.992*te)*.5,je=Math.min(.92,Y*(.34+.48*te+.12*F));S(ue,B+(D-B)*te,ve,U*.82-j*H,-.12+.78*te,j*.82+U*H,b,je,be,se,m?1:0)}}}const To=new Map;function Ll(e,t){let r=To.get(t);r||(r={texture:$s(t),users:0},To.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(To.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function ca(e,t,r,n,i=null){if(!r.pos.length)return;const a=new bt;for(const[o,l]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new et(l,3));a.setIndex(r.index);const s=new un({side:en,vertexColors:!0}),f=Ll(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const c=new pt(a,s);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(c)}function _l(e,t=!1){const r=la();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new De(e?7362117:6773584),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(m=>new De(m)),f=Math.PI*2,c=e?3.08:2.68;function o([m,v,b],x,w,y,S,z,M,k,C){const P=1/Math.max(1,Math.hypot(m,b));return r.pos.push(m*P,Math.min(c,v),b*P),r.norm.push(x,w,y),r.rgb.push(S.r*z,S.g*z,S.b*z),r.uv.push(M,k,C),r.pos.length/3-1}function l([m,v,b],x,w,y){return[m+Math.cos(x)*w,v+y,b+Math.sin(x)*w]}function u(m,v,b,x,w=4){const y=Math.atan2(v[2]-m[2],v[0]-m[0]),S=Math.atan2(Math.hypot(v[2]-m[2],v[0]-m[0]),v[1]-m[1]),z=r.pos.length/3;for(let M=0;M<w;M++){const k=f*M/w,C=Math.cos(k),P=Math.sin(k),U=C*Math.cos(S)*Math.cos(y)-P*Math.sin(y),j=C*Math.cos(S)*Math.sin(y)+P*Math.cos(y),F=-C*Math.sin(S);for(const W of[m,v]){const D=W===m?b:x;o([W[0]+D*U,W[1]+D*F,W[2]+D*j],U,F,j,a,.68+W[1]*.12,M,W[1],-1)}const B=z+2*M,_=z+2*((M+1)%w);r.index.push(B,B+1,_,B+1,_+1,_)}}function h(m,v,b,x,w){const y=(e?2:0)+(i()<.5?0:1),S=s[Math.floor(i()*3)],z=c-m[1],M=l(m,v,b,Math.min(x,z*(.72+.27*i()))),k=(i()-.5)*Math.min(w*.48,Math.max(0,c-M[1])),C=r.pos.length/3;for(const[P,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=l(U?M:m,v+Math.PI/2,w*P,k*P),F=Math.cos(v)-Math.sin(v)*P*.74,B=Math.sin(v)+Math.cos(v)*P*.74,_=(.57+.69*j[1]/c)*(.67+.52*U);o(j,F,.23+.73*U,B,S,_,(y%2+.5+.494*P)*.5,(Math.floor(y/2)+.006+.988*U)*.5,e?1:0)}r.index.push(C,C+1,C+2,C,C+2,C+3)}const d=m=>[.038*Math.sin(m*6),m*c,.047*Math.sin(m*4)],g=e?t?18:29:t?12:16;let p=d(0);for(let m=0;m<g;m++){const v=m/(g-1),b=e?.22+.67*v:.235+.37*v,x=d(b),w=m*2.39996+.45*i(),y=U=>.065*Math.pow(1-U,.84)+.005;if(m===0){const U=d(.046),j=d(.12);u(p,U,.119,.078,9),u(U,j,.078,y(.12),9),u(j,x,y(.12),y(b),9)}else u(p,x,y(p[1]/c),y(b),5);p=x;const S=e?.13+.68*(1-v):.76*(1-.68*v)+.1*i(),z=e?.04+.15*i():.34+.27*i()-.17*v,M=l(x,w,.49*S,z*.37),k=l(M,w+.6*(i()-.5),.4*S,z*.63),C=(e?.021:.037)*(1-.56*v);if(!t&&m<6){const U=l(x,w+.15*Math.sin(m*3.7),S*.23,z*.31);u(x,U,C*1.14,C*.84),u(U,M,C*.84,C*.68)}else u(x,M,C,C*.68);u(M,k,C*.72,C*.28,3);const P=t||e?2:3;for(let U=0;U<P;U++){const j=w+(U%2?-1:1)*(.52+.6*i())*(U===2?.1:1),F=U===P-1?k:M,B=l(F,j,S*(e?.06:U===2?.14:.33),z*(U===2?.15:.55));u(F,B,C*.42,.004,3);const _=.19+.24*i();if(e){const W=i(),D=.1+.21*W+.19*v;h(B,j,_*(1.12-.27*v),D,(.35-.15*v)*(.82+.32*W)),t||h(B,j+(U?-1:1)*(1.06+.4*W),_*.67,.39-.16*W+.08*v,.15+.1*W)}else h(B,j,_,.43+.32*i(),.38),h(B,j+1.2,_*.52,.57,.31)}}for(let m=0;m<5;m++)h(p,m*f/5,.18,c-p[1],e?.15:.32);return r}const Nl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Vl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),Tl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Wl=new Set(["motorway","trunk","primary","secondary","tertiary"]),Ol=new Set(["driveway","parking_aisle","alley"]);function Zs(e={}){const t=e.roadClass,r=t==="track",n=Tl.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=Nl[Vl.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),c=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Wl.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Ol.has(e.service),g=a===1&&!(c>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&c<2,p=!!e.tracktype&&!o&&c<2,m=t==="service"&&c<2;let v=0;!f&&!n&&!r&&!d&&!g&&!p&&!m&&c!==1&&(c>=2?v=!o&&!u&&h>0&&h<4.5?0:c:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?v=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):v=2));const b=v?u?2:1:0;return{surface:a,base:s,natural:f,track:r,walk:n,lanes:v,flow:b,centerline:v>=2&&b===1,edgeLine:v>=2&&(h>=5||o)}}function Hl(e){const{surface:t,base:r,natural:n,track:i,walk:a,lanes:s,flow:f}=Zs(e),c=new De(r);t===0&&!e.surface&&(i||a)&&c.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,l=o<.45?c.clone().multiplyScalar(.69):new De(8948104);return{paving:c,curb:l,margin:o,info:[t,s,f,a?2:i?1:0]}}function Gl(){const e=[];return{startRoad(t,r){const n=Hl(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:a,info:s}=e[i],f=e[i+1]?.first??r;for(let c=a;c<f;c++)n.set(s,c*4)}t.setAttribute("roadInfo",new Ms(n,4)),e.length=0}}}const ql=`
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
`,Xl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Yl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Kl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=Xl.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,a,s,f,c]=r[0];return{id:n,shell:i,accent:a,roof:s,stripe:f,signHeight:c,rise:1,...Yl.get(t)}}function yo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function $l(e,t,r){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[a],c=e[i][0]-s,o=e[i][1]-f,l=Math.hypot(c,o),u=yo(l);if(u<6||u>=16||Math.abs(c*t+o*r)>=l*.4)continue;const h=Math.sign(c*r-o*t),d=h*((s+c*.5)*t+(f+o*.5)*r)+l*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i})}return new Set([...n.values()].map(i=>i.i))}const Zl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Jl=[8424592,9606806,7572872,8750981,9605258],vt=e=>e-Math.floor(e),Wa=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Oa=[10066585,11579308,6776937,8882311,7829625],Ql=[7631989,6579558,8947847,7895417],ec=[9656905,8281418,10252884],tc=[14275267,13353131,13816524],nc=[4936024,8277308,4152954,7107191],oc=[12696496,11183257,7764865,9335139,11906721],ac=[7830913,8685704,7173241],sc=[13813942,13221545,10841435],ic=[6187891,7886410],rc=[9195843,8214346,12170151],lc=[4935767,7030846],cc=[13025975,11647681,10331821],fc=[4023174,4287317,8014911];function uc(e,t,r,n,i=!1){if(i)return{shell:r,roof:n};const a=f=>f[Math.min(f.length-1,Math.floor(vt(t*17.31)*f.length))],s=f=>f[Math.min(f.length-1,Math.floor(vt(t*11.73)*f.length))];if(e===ze.factory||e===ze.warehouse){const f=e===ze.warehouse?Math.floor(vt(t*13.7)*4):Math.floor(vt(t*17.31)*Oa.length);return{shell:Oa[f],roof:s(Ql)}}if(e===ze.house){const f=vt(t*3.7)<.52;return{shell:a(f?ec:tc),roof:s(nc)}}return e===ze.shop?{shell:a(oc),roof:s(ac)}:e===ze.school?{shell:a(sc),roof:s(ic)}:e===ze.religious?{shell:a(rc),roof:s(lc)}:e===ze.greenhouse?{shell:13293272,roof:12372686}:e===ze.barn?{shell:a(cc),roof:s(fc)}:e===ze.civic?{shell:a([12894391,11843772,12365730]),roof:s([7239808,8159877])}:{shell:r,roof:n}}const fa=1e-9,Js=e=>e>=17-fa;function hc(e,t,r,n,i,a){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!Js(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,f=-1/0,c=1/0,o=-1/0;for(const[h,d]of e){const g=h*i+d*a,p=d*i-h*a;s=Math.min(s,g),f=Math.max(f,g),c=Math.min(c,p),o=Math.max(o,p)}const l=f-s,u=o-c;return u>=8-fa&&n>=l*.85-fa&&Math.abs(xt(e))>=1.8*l*u?n:0}function dc(e,t,r){let n=1/0,i=1/0,a=0,s=1,f=0;for(let m=0,v=e.length-1;m<e.length;v=m++){const[b,x]=e[m],w=b-e[v][0],y=x-e[v][1];n=Math.min(n,b),i=Math.min(i,x);const S=Math.hypot(w,y);if(!S||S<a)continue;const z=w<0||w===0&&y<0?-1:1,M=w*z/S,k=y*z/S;(S>a||M>s||M===s&&k>f)&&(a=S,s=M||0,f=k||0)}const c=vt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=vt(c*23.37),l=hc(e,r,t,a,s,f),u=r?.residential?5:l?4:r?.floors?1:t<10&&Js(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(vt(c*13.51)*5),d=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:Jl[Math.floor(vt(c*9.81)*5)],g=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*vt(c*41)),p=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let m=0;for(const y of r.sign)m=Math.imul(m,31)+y.charCodeAt(0)>>>0;const v=Kl(r.sign);if(v)return{kind:u,seed:vt(m*.61803398875),pitch:3.8,levels:p,ux:s,uy:f,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[b,x,w]=Wa[m%Wa.length];return{kind:u,seed:vt(m*.61803398875),pitch:3.8,levels:p,roof:w,shell:b,accent:x,ux:s,uy:f}}return r?.levels?{kind:u,seed:c,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:c,pitch:g,levels:p,roof:d,shell:Zl[u-1][h],ux:s,uy:f,hall:l}}const pc=`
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
      // A roof pixel says nothing about the finish on the wall below.
      // Keep the shell's neutral value; only vary the light on the metal.
      diffuseColor.rgb*=mix(.94,1.04,style);
      // Soft horizontal courses stop at caps and plinths and fade at distance.
      float courseEdge=abs(fract(uv.y*6.+.5)-.5);
      float course=lineSite(courseEdge,.012,min(.45,aa.y*6.))*(1.-smoothstep(.01,.04,pixel.y));
      course*=smoothstep(.11,.14,uv.y)*(1.-smoothstep(.84,.86,uv.y));
      float capBand=smoothstep(.865-aa.y,.88+aa.y,uv.y)*(1.-smoothstep(.965-aa.y,.98+aa.y,uv.y));
      vec3 capTint=diffuseColor.rgb*.68;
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
`,mc=`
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
`;function gc(){const e={value:0},t={value:0},r={value:0},n={value:0},i=f=>{const c=new va({vertexColors:!0,side:en,roughness:f?.98:.8});return c.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v5",c.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const l=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?ql:pc)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${mc}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},c},a=i(!0),s=i(!1);return{road:a,wall:s,...Gl(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),r.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function vc(e,t,r,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const s=e(t,r),f=a*.66;if(!Number.isFinite(s))return 1;let c=0,o=f;for(const l of[.5,1,1.5,2.25]){const u=e(t+n*f*l,r+i*f*l);if(!Number.isFinite(u))return 1;const h=f*(1-l)-(u-s);if(h<=0)return c+(l-c)*o/(o-h);c=l,o=h}return c}function Qs(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new zo(a),c=new ga({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new pt(new zn(i,i),c);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function h(d,g,p,m){u=[d,g,p,m];const[v,b,x]=p?.dir||[.42,.76,-.35],w=-v/Math.max(b,.26),y=-x/Math.max(b,.26),S=[w.toFixed(2),y.toFixed(2),g,d,m].join("/");if(S!==l){l=S,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=g?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:z,H:M,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*M,P=y*M;for(let U=0,j=z.length-1;U<z.length;j=U++){const[F,B]=z[j],[_,W]=z[U];(_-F)*P-(W-B)*C<=0||(s.moveTo(F,B),s.lineTo(_,W),s.lineTo(_+C,W+P),s.lineTo(F+C,B+P),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:z,z:M,r:k,h:C,evergreen:P,phase:U=0}of t){if(Math.abs(z)>i/2+30||Math.abs(M)>i/2+30)continue;const j=C*vc(r,z,M,w,y,C),F=w*j*.66,B=y*j*.66;s.fillStyle="white";for(const[D,E]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=E,s.beginPath(),s.arc(z,M,D*k,0,Math.PI*2),s.fill();const _=g?.025:d==="clear"?.14:.063,W=P?1:m==="winter"?.06:m==="spring"?.78:1;if(s.ellipse){s.globalAlpha=_*1.6,s.lineWidth=Math.max(.17,k*.12),s.beginPath(),s.moveTo(z,M),s.lineTo(z+F,M+B),s.stroke(),s.lineWidth=.13,s.globalAlpha=_;for(let D=0;D<18;D++){const E=D*2.39996+z*.81+M*.57,T=D/18,Y=P?.26+.7*T:.43+.51*T,H=k*(Math.sin(U)>0?.78:1)*(P?.94-.68*T:.82-.4*T)*(.86+.14*Math.sin(D*17+z)),te=z+Y*w*j+H*Math.cos(E),ie=M+Y*y*j+H*Math.sin(E);if(s.globalAlpha=_*.68,s.beginPath(),s.moveTo(z+Y*w*j*.68,M+Y*y*j*.68),s.lineTo(te,ie),s.stroke(),W>.1){s.globalAlpha=_*W;const ue=k*(.28+.1*Math.sin(E));s.beginPath(),s.ellipse(te,ie,ue,.64*ue,E,0,Math.PI*2),s.fill()}}}s.globalAlpha=_*W;for(let D=0;D<5;D++){const E=D*2.4+z,T=D?.39*k:0;s.beginPath(),s.arc(z+F*(.64+.17*D)+T*Math.cos(E),M+B*(.64+.17*D)+T*Math.sin(E),k*(D?.47:.62)*(P?1.2-.15*D:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:z,owner:M}of e)if(M?.mesh?.visible!==!1){s.beginPath();for(const[k,C]of z)s.lineTo(k,C);s.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=k,s.globalAlpha=C,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(l="",h(...u))},dispose(){o.geometry.dispose(),c.dispose(),f.dispose()}}}function xc({grid:e,step:t,extent:r,span:n,data:i,offset:a,bearing:s,w:f,d:c,protectedAt:o}){if(!i?.buildings?.length||ba(i)!=="industrial")return;const l=s*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=new Map,g=new Map;function p(v){if(!v.points?.length)return!0;if(g.has(v))return g.get(v);let b=!1;const x=v.points.map(w=>qt(w,s,a));for(let w=1;w<x.length;w++){const[y,S]=x[w-1],[z,M]=x[w],k=Math.hypot(y-z,S-M),C=Math.ceil(k/t);let P;for(let U=0;U<=C&&k>0;U++){const j=(y+(z-y)*U/C)/t+r,F=(S+(M-S)*U/C)/t+r,B=Math.floor(j),_=Math.floor(F),W=j-B,D=F-_,E=B*n+_;if(B<0||_<0||B>=n-1||_>=n-1)continue;const T=(1-Math.max(W,D))*e[E]+Math.min(W,D)*e[E+n+1]+(W>D?(W-D)*e[E+n]:(D-W)*e[E+1]);P!=null&&Math.abs(T-P)>.22*k/C&&(b=!0),P=T}}return g.set(v,!b),!b}for(const v of[...i.buildings,...i.extra||[]]){if(!v.official||v.size||v.holes?.length||v.residential||v.floors!==1||v.industrial===!1||v.landmark||v.sign||v.roofEvidence||!v.points?.length||v.building&&!["factory","warehouse","industrial","hangar"].includes(v.building)||!v.building&&v.useGroup&&v.useGroup!=="unknown"||Math.abs(xt(v.points))<8e3)continue;const b=v.points.map(B=>qt(B,s,a)),x={points:b},w=b.map(B=>B[0]),y=b.map(B=>B[1]),S=[],z=[],M=r-2,k=Math.max(-M,Math.floor(Math.min(...w)/t)-6),C=Math.min(M,Math.ceil(Math.max(...w)/t)+6),P=Math.max(-M,Math.floor(Math.min(...y)/t)-6),U=Math.min(M,Math.ceil(Math.max(...y)/t)+6);for(let B=k;B<=C;B++)for(let _=P;_<=U;_++){const W=B*t,D=_*t,E=Math.sqrt(Te(x,[W,D],!0));if(E>=t*6)continue;const T=(B+r)*n+_+r;E||z.push(e[T]),S.push({k:T,x:W,z:D,gap:E})}if(z.length<5||(z.sort((B,_)=>B-_),z.at(-1)-z[0]<Math.max(10,v.height||0)))continue;const j=z.length>=40&&z.at(-1)-z[0]>20,F=z[Math.floor(z.length/2)];for(const{k:B,x:_,z:W,gap:D}of S){if(Math.max(Math.abs(_)-f/2,Math.abs(W)-c/2)<=t||o(_,W))continue;const E=[a[0]-_*u-W*h,a[1]+_*h-W*u];if(i.roads?.some(te=>(!j||te.bridge||te.tunnel||te.width>10||p(te))&&te.points?.length&&Te(te,E,!1)<(Math.SQRT2*t+uo(te))**2)||!j&&D>=t*4)continue;const T=Math.max(0,(D/t-1.45)/(j?6-1.45:2.55)),Y=1-T*T*(3-2*T);if(Y<1e-6)continue;const H=d.get(B)||{sum:0,weight:0,blend:0};j&&(H.severe=!0),H.sum+=F*Y,H.weight+=Y,H.blend=Math.max(H.blend,Y),d.set(B,H)}}if(!d.size)return;const m=e.slice();for(const[v,b]of d)m[v]+=Math.min(b.severe?18:1.5,(b.sum/b.weight-e[v])*b.blend);for(let v=0;v<50;v++){let b=!1;for(const x of d.keys())for(const w of[x-1,x+1,x-n,x+n]){const y=Math.max(d.get(x).severe?t/3:t/4,Math.abs(e[x]-e[w])),S=m[x]-m[w];if(Math.abs(S)<=y+.001)continue;const z=Math.sign(S)*(Math.abs(S)-y);(m[x]-e[x])*z<=0||(m[x]-=Math.sign(z)*Math.min(Math.abs(z),Math.abs(m[x]-e[x])),b=!0)}if(!b){e.set(m);return}}}function bc({offset:e,light:t,locate:r,palette:n,interior:i}){const a=t?16:10,s=Math.floor(540/a),f=new Map,c=new Map,o=new Map,l=[],u=[],h=[];function d(y,S){const z=y*512+S;if(!f.has(z)){const M=e[0]+a*y,k=e[1]+a*S,C=Math.hypot(y,S)*a>=110&&Math.hypot(y,S)*a<=540?r([M,k],a*.72):null;f.set(z,C)}return f.get(z)}const g=[],p=new Set;function m(y,S){const z=y*512+S;if(c.has(z))return c.get(z);const[M,k,C]=d(y,S),P=l.length/3,U=Math.sin(y*31.377+S*97.17)*12133,j=U-Math.floor(U);l.push(M,k+8+2*j,C),g.push(k);const F=new De(n[Math.floor(j*n.length)]).multiplyScalar(.72+.35*j);return u.push(F.r,F.g,F.b),c.set(z,P),P}function v(y,S){const z=Math.min(y,S)*65536+Math.max(y,S);o.delete(z)||o.set(z,[y,S])}for(let y=-s;y<s;y++)for(let S=-s;S<s;S++){if(!d(y,S)||!d(y+1,S)||!d(y+1,S+1)||!d(y,S+1)||!d(y+.5,S+.5))continue;const z=m(y,S),M=m(y,S+1),k=m(y+1,S+1),C=m(y+1,S);p.add(y*512+S),h.push(z,M,k,z,k,C),v(z,M),v(M,k),v(k,C),v(C,z)}if(!h.length)return null;const b=h.length/6,x=new Set;for(const[y,S]of o.values())x.add(y),x.add(S);for(const y of x){const S=l[y*3+1]-g[y];l[y*3+1]=g[y]+1.3+(S-8)*1.35}if(i)for(const y of p)[1,-1,512,-512,511,-511,513,-513].every(S=>p.has(y+S))&&i.add(y);for(const[y,S]of o.values()){const z=l.length/3;for(const M of[y,S])l.push(l[3*M],g[M]-1,l[3*M+2]),u.push(...u.slice(3*M,3*M+3).map(k=>k*.32));h.push(S,y,z,S,z,z+1)}const w=new bt;return w.setAttribute("position",new et(l,3)),w.setAttribute("color",new et(u,3)),w.setIndex(h),w.computeVertexNormals(),w.userData.cells=b,w}function yc([e,t],r,n,i){const a=n?16:10;return i.has(Math.floor((e-r[0])/a)*512+Math.floor((t-r[1])/a))}function wc(e){const t=Math.sqrt(e),r=new Map;function n(a){const s=Math.floor(a[0]/t)*65536+Math.floor(a[1]/t),f=r.get(s);f?f.push(a):r.set(s,[a])}function i([a,s],f){const c=Math.floor(a/t),o=Math.floor(s/t);for(let l=c-1;l<=c+1;l++)for(let u=o-1;u<=o+1;u++){const h=r.get(l*65536+u);if(h){for(const d of h)if((a-d[0])**2+(s-d[1])**2<f)return!0}}return!1}return{add:n,crowded:i}}const hn=480,Ha=32;function ei(e,t){const r=[0];for(let n=t;n<e&&n<=hn;n+=t)r.push(n);for(let n=hn+Ha;n<e&&n<=2080;n+=Ha)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function Ga(e,t,r,n){if(!e?.length)return null;const i=ei(2112,n),a=i.length,s=new Uint8Array(a*a),f=c=>{let o=0,l=a-1;for(;l-o>1;){const u=o+l>>1;i[u]<=c?o=u:l=u}return o};for(const c of e){const o=Array.from({length:a},()=>[]);for(const l of[c.points,...c.holes||[]]){if(!l?.length)continue;let[u,h]=qt(l.at(-1),r,t);for(const d of l){const[g,p]=qt(d,r,t),m=Math.min(h,p),v=Math.max(h,p),b=x=>h===p?u:u+(g-u)*(x-h)/(p-h);for(let x=f(m),w=f(v);x<=w;x++){const y=i[x];m<=y&&y<v&&o[x].push(b(y));const S=h===p?u:b(Math.max(m,y)),z=h===p?g:b(Math.min(v,i[x+1]));if(Math.max(S,z)<i[0]||Math.min(S,z)>i.at(-1)||m>i.at(-1)||v<i[0])continue;const M=f(Math.min(S,z)),k=f(Math.max(S,z))+1;for(let C=M;C<=k;C++)s[x*a+C]=s[(x+1)*a+C]=1}u=g,h=p}}o.forEach((l,u)=>{l.sort((h,d)=>h-d);for(let h=1;h<l.length;h+=2){const d=f(l[h-1]),g=f(l[h]);for(let p=d;p<=g;p++)i[p]>=l[h-1]&&i[p]<=l[h]&&(s[u*a+p]=1)}})}return(c,o)=>!!s[f(o)*a+f(c)]}function Mc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(a,s,f=!1)=>{const c=Math.floor((a-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-s)*r/(e.north-e.south));if(c<0||c>=r||o<0||o>=r)return null;const l=4*(c+o*r),u=i[l],h=i[l+1],d=i[l+2];return i[l+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function Dn(e,t){const r=new Map,n=f=>Math.floor(f/48);function i(f,c=0,o=!1){if(!f.points?.length)return;let l=1/0,u=1/0,h=-1/0,d=-1/0;for(const[m,v]of f.points)l=Math.min(l,m),h=Math.max(h,m),u=Math.min(u,v),d=Math.max(d,v);const g=c+13,p={item:f,radius:c,road:o};for(let m=n(Math.max(l-g,e[0]-t));m<=n(Math.min(h+g,e[0]+t));m++)for(let v=n(Math.max(u-g,e[1]-t));v<=n(Math.min(d+g,e[1]+t));v++){const b=m*1e4+v;r.has(b)||r.set(b,[]),r.get(b).push(p)}}return{add:i,blocked:(f,c)=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:l,road:u})=>Te(o,f,!u)<(l+c+.65)**2),contains:f=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:c})=>Te(c,f,!0)===0)}}function co(e,t=ks,r=!1){const n=new un({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function kc(e,t){const r=co(16777215,ks,!0),n=r.onBeforeCompile,i=$s();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},r}function Sc({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:f=0,atlas:c,renderer:o,season:l,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,g=e.full||e,p=[...g.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(V=>V?.points?.length),v=[...new Set([...g.land||[],...e.land||[]])],b=[...v.filter(V=>V.kind==="wood"&&V.points?.length),...m],x=[...g.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(n?.connected&&typeof r?.elevation=="function"),y=w&&x.length>0||m.length>0,{add:S,blocked:z}=Dn(a,w?1800:601),M=Dn(a,w?1800:601);for(const V of v)V.kind==="field"&&M.add(V,2);const k=(V,R)=>Us(e.coverGrid,V,R)||M.blocked(V,R);for(const V of x)S(V);for(const V of[...v,...e.distantBeach||[],...r?.coast||[]])(!V.kind||V.kind==="water"||V.kind==="beach"||V.ocean)&&S(V,3);for(const V of p)S(V,(V.width||5)/2,!0);const C=V=>qt(V,i,a),P=([V,R])=>Math.hypot(V-a[0],R-a[1]),U=(V,R,Z=600,K=140+R)=>{if(P(V)<K||P(V)>Z-R||ma(e,V)||z(V,R))return;const[N,A]=C(V);if(Math.abs(N)<s/2+R+15&&Math.abs(A)<f/2+R+15)return;const I=n?.(N,A)??0;if(Number.isFinite(I))return[N,I,A]},j=new An,F=[],B=[],_=[],W=[],D=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(s/2,0,f/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let E=419;const T=()=>(E=E*16807%2147483647)/2147483647,Y=Mc(c?.far),H=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],te=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ie=[],ue=([V,R])=>{const Z=Math.sin(V*2.41+R*5.83)*10427.47,K=Z-Math.floor(Z),N=K<.46+.21*Math.cos(V/28)+.19*Math.sin(R/35);ie.push(Math.abs(Math.floor(Z))%2,Number(N),K);const A=N?te:H;return{isConifer:N,color:new De(A[Math.floor(T()*A.length)]).multiplyScalar(.82+T()*.2)}},ve=d?y?880:245:y?3e3:680,be=Dn(a,w?1800:601),se=Dn(a,w?1800:601);for(const V of b){be.add(V);for(const R of V.holes||[])se.add({points:R})}for(const V of v)V.kind==="grass"&&se.add(V);const je=(V,R)=>{if(!n)return 0;const[Z,K]=C([V,R]),N=n(Z+12,K),A=n(Z-12,K),I=n(Z,K+12),X=n(Z,K-12);return[N,A,I,X].every(Number.isFinite)?Math.hypot(N-A,I-X)/24:0},re=(V,R)=>{if(!n)return 0;const[Z,K]=C([V,R]),N=n(Z,K);return Number.isFinite(N)?N:0},q=(V,R,Z=!1)=>{const K=[V,R];if(be.contains(K))return!0;if(se.contains(K))return!1;if(Ft(e.coverGrid,V,R)>.5)return!0;if(Ft(e.coverGrid,V,R,"grass")>.5)return!1;const N=!Z&&je(V,R)>=.12;return Y?.(V,R,N)??(y&&N&&re(V,R)>12&&Ft(e.coverGrid,V,R,"field")<.3)},ae={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},O=new Set;if(w&&(b.length||e.coverGrid?.length||Y)){const V=bc({offset:a,light:d,interior:O,palette:[...te,...H],locate(R,Z){const[K,N]=R;if(!(!be.contains(R)&&(se.contains(R)||Ft(e.coverGrid,K,N,"grass")>.5||!(Ft(e.coverGrid,K,N)>.55||Y?.(K,N,!0)&&je(K,N)>.15)))&&!(k(R,Z)||se.blocked(R,Z)))return U(R,Z,600,100)}});if(V){const R=co(16777215,en);R.vertexColors=!0;const Z=R.onBeforeCompile;R.customProgramCacheKey=()=>"forest-mass-2",R.onBeforeCompile=K=>{Z(K),K.uniforms.forestRange={value:ae[u]??ae.clear},K.vertexShader=`varying vec3 forestPosition;
`+K.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          forestPosition=position;`),K.fragmentShader=`varying vec3 forestPosition;uniform float forestRange;
`+K.fragmentShader.replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/forestRange));
          #endif`).replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 f=forestPosition.xz;
          float broad=sin(f.x*.89+sin(f.y*.71))*sin(f.y*1.43+cos(f.x*.6));
          float leaf=sin(f.x*3.1+f.y*1.2)*cos(f.y*4.-f.x*2.);
          diffuseColor.rgb*=.67+.21*broad+.17*leaf;`)},Pe(new pt(V,R),"산림 수관")}}const ne=y?24:9,G=wc(ne);function Se(V,R=600,Z=!1){if(D.length>=ve||!Z&&O.size&&yc(V,a,d,O))return;const K=R>600&&P(V)>480,N=Z?1.38+.55*T():(K?2.75:2.15)+T()*(K?2.45:2.1),A=U(V,N,R);if(!A||k(V,N*1.06)||G.crowded(V,R>600?ne:9))return;D.push(V),G.add(V);const{isConifer:I,color:X}=ue(V),[$,Q,ee]=A,le=N*(I?2.8+T()*1.35:2.3+T()*1.35),he=T()*Math.PI*2;F.push([$,Q+le*.5,ee,N*(I?1.82:2.12),le,1,he,X]),R<=600&&B.push([$,Q+le*.17-.3,ee,.2,le*.35+.6,.2,he,4932411])}if(w&&(Y||e.coverGrid?.length||b.length)){const V=d?84:160,R=Math.floor(ve*.8),Z=[];for(let K=0;K<V;K++){const N=K*(d?31:61)%V*2*Math.PI/V,A=Math.cos(N),I=Math.sin(N);let X=-1/0,$;const Q=[];for(let ee=180;ee<1740;ee+=d?60:32){const le=[a[0]+ee*A,a[1]+ee*I];if(!q(...le)||k(le,6))continue;const he=U(le,6,1800);if(!he)continue;const de=(he[1]+10)/ee;de>X&&(X=de,$=le),y&&ee<1580&&he[1]>8&&Q.length<11&&je(...le)>=.105&&Q.push(le)}$&&Z.push({i:K,c:A,s:I,centre:$,bands:Q.filter(ee=>ee!==$)})}for(let K=0;K<=11&&D.length<R;K++)for(const{i:N,c:A,s:I,centre:X,bands:$}of Z){if(D.length>=R)break;if(K>$.length)continue;const Q=K===0?X:$[(N+K-1)%$.length],ee=Q===X?d?3:6:d?1:2;for(let le=0;le<ee&&D.length<R;le++){const he=(le-(ee-1)/2)*6.9+2*Math.sin(le*5+N),de=T()*12-6;let ge=[Q[0]-I*he+A*de,Q[1]+A*he+I*de];if(!q(...ge)||k(ge,6))continue;let we=U(ge,6,1800);if(!we)continue;if(K>0&&be.contains(ge)){const He=((N+le+K)%2?1:-1)*(9+de*.48),qe=[ge[0]+A*He,ge[1]+I*He],ce=be.contains(qe)&&!k(qe,6)&&U(qe,6,1800);ce&&Math.abs(ce[1]-we[1])<7&&(ge=qe,we=ce)}const{isConifer:oe,color:me}=ue(ge),[pe,Ee,We]=we,Ze=11.5+T()*10;F.push([pe,Ee+Ze*.45,We,(oe?7.8:9.4)+T()*2.8,Ze,1,0,me]),D.push(ge),G.add(ge)}}}const ye=D.length,Be={left:640},Me=ta(p).map(V=>Ks(V,null,Be));if(b.length||e.coverGrid?.length||Y){const V=Math.min(ve,D.length+(d?32:96)),R=(N,A)=>q(N,A,!0),Z=[];for(const N of Me){if(N.bridge||N.tunnel||N.ramp||N.motorroad||!(N.width>=2&&N.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(N.roadClass))continue;let A=6;for(let I=1;I<N.points.length;I++){const[X,$]=N.points[I-1],Q=N.points[I][0]-X,ee=N.points[I][1]-$,le=Math.hypot(Q,ee);if(le>0&&le<2e3){for(;A<le;A+=11)for(const he of[-1,1]){const de=he*(N.width/2+5.7),ge=[X+(A*Q-de*ee)/le,$+(A*ee+de*Q)/le],we=P(ge);we>142&&we<480&&Z.push({p:ge,dist:we,ux:Q/le,uy:ee/le})}A-=le}}}let K=0;for(const{p:N,ux:A,uy:I}of Z.sort((X,$)=>X.dist-$.dist)){if(D.length>=V||++K>1200)break;const[X,$]=N;R(X,$)&&R(X-2*A,$-2*I)&&R(X+2*A,$+2*I)&&Se(N,600,!0)}}const Ue=y?3800:2300;if(Y||b.length||e.coverGrid?.length)for(let V=0;V<Ue&&D.length<ve;V++){const R=V*2.39996323,Z=145+450*T(),K=a[0]+Z*Math.cos(R),N=a[1]+Z*Math.sin(R);if(!q(K,N))continue;const A=4+Math.floor((y?10:9)*T());for(let I=0;I<A;I++){const X=K+T()*34-17,$=N+T()*24-12;q(X,$)&&Se([X,$])}}if(y)for(let V=0;V<5400&&D.length<ve;V++){const R=(V+317)*2.39996323,Z=220+1360*Math.sqrt(T()),K=a[0]+Z*Math.cos(R),N=a[1]+Z*Math.sin(R);if(je(K,N)<.1||re(K,N)<=8||!q(K,N))continue;const A=2+Math.floor(4*T());for(let I=0;I<A&&D.length<ve;I++){const X=K+T()*36-18,$=N+T()*36-18;je(X,$)>=.095&&q(X,$)&&Se([X,$],1650)}}const Ie=Dn(a,601);D.forEach((V,R)=>{P(V)<=606&&Ie.add({points:[V,V]},F[R][3]/2,!0)});const Fe=(V,R)=>{if(Ie.blocked(V,R))return;const Z=U(V,R,600,0);return Z&&{y:Z[1]}};for(const V of Me){if(W.length>=(d?28:70))break;const R=V.width||5;if(V.bridge||V.tunnel||V.ramp||V.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(V.roadClass)||R<2||R>17||!V.points?.length)continue;let Z=Rs,K=0,N;for(let A=1;A<V.points.length;A++){const[I,X]=V.points[A-1],$=V.points[A][0]-I,Q=V.points[A][1]-X,ee=Math.hypot($,Q);if(ee>0&&ee<3e3){for(;Z<ee&&!(W.length>=(d?28:70));Z+=Rt,K+=Rt){const le=Ds(R),he=[I+(Z*$-le*Q)/ee,X+(Z*Q+le*$)/ee];if(P(he)+wn<=go){const Ze=t.find(qe=>qe.sign===1&&qe.width===R&&qe.roadClass===V.roadClass&&Math.hypot(qe.en[0]-he[0],qe.en[1]-he[1])<.01);if(!Ze){N=null;continue}const He={...Ze,station:K,near:!0};N&&!N.near&&vo(N,He,Fe,B,4),N=He;continue}const de=U(he,wn,600,0);if(!de||W.some(Ze=>Math.hypot(Ze[0]-he[0],Ze[1]-he[1])<28))continue;W.push(he);const[ge,we,oe]=de,me=10.9+.9*Math.sin(he[0]+he[1]),pe=Math.PI/2-Math.atan2(Q,$)-i*Math.PI/180;_.push([ge,we+me*.5-.35,oe,.34,me+.7,.34,pe,7960171]),B.push([ge,we+me-.6,oe,2.3,.22,.22,pe,5262920]);const Ee=[-.91,-.49,.49,.91].map(Ze=>[ge+Math.cos(pe)*Ze,we+me-.37,oe-Math.sin(pe)*Ze,.13,.24,.13,0,7831413]);B.push(...Ee);const We={station:K,angle:pe,sign:1,en:he,top:we+me-.25,studs:Ee};vo(N,We,Fe,B,4),N=We}Z-=ee}}}function Pe(V,R){V.name=R,V.userData.siteBackdrop=V.userData.__noGtao=!0;const Z=V.material.userData.crownLayer?F.reduce((K,N)=>Math.max(K,N[1]),-1/0)+190:56;V.onBeforeRender=(K,N,A)=>{V.geometry.setDrawRange(0,A.matrixWorld.elements[13]>=Z?0:1/0)},j.add(V)}function Qe(V,R,Z,K=co(16777215)){const N=new yn(R,K,V.length),A=new xa,I=new De;V.forEach(([X,$,Q,ee,le,he,de,ge],we)=>{A.position.set(X,$,Q),A.scale.set(ee,le,he),V[we][9]?A.quaternion.copy(V[we][9]):A.rotation.set(0,de,0),A.updateMatrix(),N.setMatrixAt(we,A.matrix),N.setColorAt(we,I.set(ge))}),Pe(N,Z)}if(F.length){const V=new zn;V.setAttribute("stand",new Ss(new Float32Array(ie),3)),Qe(F,V,"원경 수관",kc(w?ae[u]??ae.clear:0,l==="winter"))}_.length&&Qe(_,new Qo(.5,.5,1,16),"원경 전주 몸통"),B.length&&Qe(B,new Jo,"원경 줄기와 전주");const Ke=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),Ce=[];for(const V of x){if(Ce.length>(d?3500:9600))break;if(Ke.has(V)||!(V.height>0&&V.height<=650)||!V.points?.length||V.points.some(A=>P(A)<140||P(A)>600))continue;const R=jt(V,C,96);if(!R)continue;const Z=R.rings.flat(),K=Z.map(([A,I])=>n?.(A,I)??0),N=K.reduce((A,I)=>A+I,0)/K.length+Number(V.height);if(!(!Number.isFinite(N)||Math.max(...K)>=N)){for(const A of R.faces)for(const I of A)Ce.push(Z[I][0],N,Z[I][1]);for(const A of R.rings)for(let I=0;I<A.length;I++){const[X,$]=A[I],[Q,ee]=A.at(I-1),le=Math.min(n?.(X,$)??0,n?.(Q,ee)??0)-.5;Ce.push(X,le,$,X,N,$,Q,N,ee,X,le,$,Q,N,ee,Q,le,ee)}Ke.add(V)}}if(Ce.length){const V=new bt;V.setAttribute("position",new et(Ce,3)),V.computeVertexNormals(),Pe(new pt(V,co(10328718,en)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:D.length,poles:W.length,ridgeTrees:ye},{group:j,dispose(){j.removeFromParent();for(const V of j.children)V.dispose?.(),V.geometry.dispose(),V.material.dispose();j.clear()}}):null}function zc(e,t,r,n,i){const a=new Map,s=new Map,f=new Map,c=i?1:-1;for(let u=0;u<t.length/3;u++){const h=c*t[3*u],d=-t[3*u+1],g=t[3*u+2];for(const p of e)g>p.h&&p.contains(h,d)&&a.set(u,Math.min(a.get(u)??1/0,p.h))}if(!a.size)return n;const o=[],l=(u,h,d)=>{if(t[3*u+2]===d)return u;if(t[3*h+2]===d)return h;u>h&&([u,h]=[h,u]);const g=u===h?s:f,p=u+","+h;if(g.has(p))return g.get(p);const m=u===h?0:(d-t[3*u+2])/(t[3*h+2]-t[3*u+2]),v=(x,w,y)=>x[w*u+y]*(1-m)+x[w*h+y]*m,b=t.length/3;return t.push(v(t,3,0),v(t,3,1),d),r.push(v(r,2,0),v(r,2,1)),g.set(p,b),b};for(let u=0;u<n.length;u+=3){const h=n[u],d=n[u+1],g=n[u+2];if(!a.has(h)&&!a.has(d)&&!a.has(g)){o.push(h,d,g);continue}const p=Math.min(a.get(h)??1/0,a.get(d)??1/0,a.get(g)??1/0),m=[h,d,g],v=[],b=[];for(let x=0;x<3;x++){const w=m[x],y=m[(x+1)%3],S=t[3*w+2]-p,z=t[3*y+2]-p;if(S<=0&&v.push(w),S>=0&&b.push(l(w,w,p)),S*z<0){const M=l(w,y,p);v.push(M),b.push(M)}}for(const x of[v,b])for(let w=2;w<x.length;w++)o.push(x[0],x[w-1],x[w])}return o}function Cc(e,t,r,n){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[l,u]of t[0])i=Math.min(i,l),a=Math.max(a,l),s=Math.min(s,u),f=Math.max(f,u);if(Math.max(-i,a,-s,f)>=hn-n)return;const c={points:t[0],holes:t.slice(1)},o=(l,u)=>l>=i&&l<=a&&u>=s&&u<=f&&Te(c,[l,u],!0)===0;for(let l=Math.ceil(i/n)*n;l<=a;l+=n)for(let u=Math.ceil(s/n)*n;u<=f;u+=n)if(e(l,u)>r-.1&&o(l,u)){(e.caps??=[]).push({h:r-.1,contains:o});return}}const zt=256;let qa;function Ac(){const e=new Uint8Array(zt*zt*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*zt,a=r()*zt,s=4+r()*9,f=115+r()*112,c=40+155*r();for(let o=Math.floor(a-s);o<=a+s;o++)for(let l=Math.floor(i-s);l<=i+s;l++){const u=(l-i)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+r()*.19)continue;const g=4*((o+zt)%zt*zt+(l+zt)%zt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+r()*.25);e[g]=Math.min(255,p),e[g+2]=c}}return e}function ti(){qa??=Ac();const e=new Cn(qa,zt,zt);return e.wrapS=e.wrapT=On,e.generateMipmaps=!0,e.minFilter=dn,e.magFilter=Xt,e.needsUpdate=!0,e}const Xa={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function ni(e,t){const r=new nt(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(Xa[a]||Xa.summer),s==="snow"?r.lerp(new nt(1.16,1.18,1.22),.42):s==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=ti(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},r}const oi=1520,Ct=1024,En=Ct/oi,Wo=new WeakMap;function jc(e){const t=new Uint8Array(Ct*Ct);let r=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*En*.5));for(let s=1;s<n.length;s++){let[f,c]=n[s-1],[o,l]=n[s];const u=Math.abs(o-f)<Math.abs(l-c);u&&([f,c]=[c,f],[o,l]=[l,o]),f>o&&([f,c,o,l]=[o,l,f,c]);const h=(o-f)*En,d=(l-c)*En;if(!(h>0))continue;const g=h*h+d*d;f=f*En+(Ct-1)/2,c=c*En+(Ct-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),m=Math.min(Ct-1,f+h+a+1);for(let v=p;v<=m;v++){const b=c+d*Math.min(1,Math.max(0,(v-f)/h)),x=(a+1)*1.415,w=Math.max(0,Math.ceil(b-x)),y=Math.min(Ct-1,b+x);for(let S=w;S<=y;S++){if(--r<0)return null;const z=Math.max(0,Math.min(1,((v-f)*h+(S-c)*d)/g)),M=Math.sqrt((v-f-h*z)**2+(S-c-d*z)**2),k=u?v*Ct+S:S*Ct+v;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-M))))}}}}return t}function Pc(e){if(!e?.length)return null;Wo.has(e)||Wo.set(e,jc(e));const t=Wo.get(e);if(!t)return null;const r=new Cn(t,Ct,Ct,zs);return r.generateMipmaps=!0,r.minFilter=dn,r.magFilter=Xt,r.needsUpdate=!0,r}function Uc(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),s=r*Math.PI/180,f=Math.cos(s),c=Math.sin(s),o=t?.coverGrid;if(o)for(let l=0;l<i.count;l++){const u=i.getX(l),h=i.getY(l),d=n[0]+u*f+h*c,g=n[1]-u*c+h*f;a[3*l]=Math.round(Ft(o,d,g)*255),a[3*l+1]=Math.round(Ft(o,d,g,"field")*255),a[3*l+2]=Math.round(Ft(o,d,g,"grass")*255)}e.setAttribute("siteCover",new jn(a,3,!0))}function Bc(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255),n=e.siteGridCount??t.count;let i=1;for(;i<n&&t.getX(i)===t.getX(0);)i++;if(i>2&&n%i===0){const a=n/i;for(let s=0;s<n;s++){const f=Math.floor(s/i),c=s%i,o=t.getZ(s),l=t.getX(s),u=t.getY(s);let h=0;for(let d=-1;d<=1;d+=2){let g=0,p=0;for(let m=0;m<3;m++){const b=d*(m===0?1:m===1?3:8),x=s+b*i,w=s+b;f+b>=0&&f+b<a&&(g=Math.max(g,(t.getZ(x)-o)/Math.abs(t.getX(x)-l))),c+b>=0&&c+b<i&&(p=Math.max(p,(t.getZ(w)-o)/Math.abs(t.getY(w)-u)))}h+=Math.min(1,g)+Math.min(1,p)}r[s]=Math.round(255*(1-.23*h))}}e.setAttribute("siteSky",new jn(r,1,!0))}const Ya={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ka={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Ic=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Fc=`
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
    float street=texture2D(siteRoad,en/${oi}.+.5).r;
    float tail=smoothstep(${At-12}.,${At}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${or}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*ar).toFixed(3)};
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
`;function Rc(e,{w:t,d:r,grain:n,data:i,geometry:a,shore:s,weather:f="clear",season:c="summer",night:o,sun:l,groundSun:u,bearing:h=180,offset:d=[0,0]}){const g=e.material,p=g.clone();Bc(a);const m=Pc(i?.distantRoads),v=ti(),b=h*Math.PI/180,x=new Float32Array([Math.cos(b),Math.sin(b),...d]),w=k=>{const C=new De(k);return f==="snow"&&C.lerp(new De(14937070),.81),f==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new De(3687519)),{value:C}},[y,S,z,M]=(Ya[c]||Ya.summer).map(w);return p.customProgramCacheKey=()=>g.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){g.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:m},sitePaving:w(7567226),siteShore:{value:s||null},siteSand:w(14929832),siteGrid:{value:x},siteFoliage:{value:v},siteNoise:{value:n},sitePad:{value:new Ht(t/2,r/2)},siteSunDir:u||{value:new nt(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:S,siteGrass:z,siteSoil:M,siteHaze:{value:new De(Bs(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:Ka[f]??Ka.clear}}),k.vertexShader=Ic+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Fc+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(g.map=p.map,e.material=g),m?.dispose(),v.dispose(),p.dispose()}}function Dc(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let s,f;const c={minimum:-1/0,ground:0};return(o,l)=>{if(o===s&&l===f||(s=o,f=l,c.minimum=-1/0,c.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(l)))return c;const u=o<0?-1:1,h=l<0?-1:1;let d=n-(o<0?1:0),g=i-(l<0?1:0),p=0;function m(v,b){c.minimum=Math.max(c.minimum,(b-.2)/v+1.7),v===1&&(c.ground=b)}for(;d>=0&&d+1<e.length&&g>=0&&g+1<a;){const v=o===0?1/0:e[o>0?d+1:d]/o,b=l===0?1/0:t[l>0?g+1:g]/l,x=Math.min(v,b,1),w=e[d+1]-e[d],y=t[g+1]-t[g],S=d*a+g,z=r.getZ(S),M=r.getZ(S+a+1),k=o/w-l/y;if(k!==0){const j=(e[d]/w-t[g]/y)/k;j>p&&j<x&&m(j,z+(M-z)*(o*j-e[d])/w)}const C=(o*x-e[d])/w,P=(l*x-t[g])/y,U=r.getZ(S+(C>P?a:1));if(m(x,z*(1-Math.max(C,P))+U*Math.abs(C-P)+M*Math.min(C,P)),x===1)break;v<=b&&(d+=u),b<=v&&(g+=h),p=x}return c}}const Je=16,Ln=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Ec({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...r);if(!Number.isFinite(f))return null;const c=(a?.full?.land||a?.land||[]).filter(y=>y.kind==="water"&&!y.channel&&y.points?.length>2).map(y=>{let S=1/0,z=1/0,M=-1/0,k=-1/0;for(const[C,P]of y.points)S=Math.min(S,C),M=Math.max(M,C),k=Math.max(k,P),z=Math.min(z,P);return{a:y,l:S-44,b:z-44,r:M+44,t:k+44}}),o=t*Math.PI/180,l=Math.cos(o),u=Math.sin(o),h=s?hn/Je:16,d=2*h+1,g=new Float32Array(d*d),p=s?Ga(e.coast,r,t,Je):null,m=s&&e.coast?.length?[...(a?.land||[]).filter(y=>y.kind==="beach"),...a?.distantBeach||[]]:null,v=Ga(m,r,t,Je);let b=0;function x(y,S){const z=Math.hypot(y,S);if(z>=2064||p?.(y,S))return 0;const M=r[0]-y*l-S*u,k=r[1]+y*u-S*l,C=Math.max(Math.abs(y)-n/2,Math.abs(S)-i/2);let P=Ln((C-Je)/32);if(s&&(P*=Ln((2064-z)/220)),v?.(y,S)&&(P*=.12),s||(P*=Ln((243-z)/55)*Ln((224-Math.max(Math.abs(M),Math.abs(k)))/45)),!P)return 0;for(const{a:_,l:W,b:D,r:E,t:T}of c){if(M<W||M>E||k<D||k>T)continue;const Y=Math.sqrt(Te(_,[M,k],!0));if(P=Math.min(P,Ln((Y-23)/21)),P===0)break}if(!P)return 0;const U=z>2e3?2e3/z:1,j=r[0]+(M-r[0])*U,F=r[1]+(k-r[1])*U,B=e.edgeWeight?.(j,F)??1;return B?((e.surfaceElevation??e.elevation)(j,F)-f)*B*P:0}for(let y=-h;y<=h;y++)for(let S=-h;S<=h;S++){const z=x(y*Je,S*Je);if(!Number.isFinite(z))return null;g[(y+h)*d+S+h]=z,b=Math.max(b,Math.abs(z))}if(s&&b>=6&&xc({grid:g,step:Je,extent:h,span:d,data:a,offset:r,bearing:t,w:n,d:i,protectedAt:(y,S)=>{if(p?.(y,S)||v?.(y,S))return!0;const z=[r[0]-y*l-S*u,r[1]+y*u-S*l];return c.some(({a:M})=>Te(M,z,!0)<44**2)||a.land?.some(M=>["field","wood","beach","water"].includes(M.kind)&&M.points?.length&&Te(M,z,!0)===0)}}),!s&&b<.25)return null;function w(y,S){if(s&&Math.max(Math.abs(y),Math.abs(S))>=hn){const F=x(y,S);return Number.isFinite(F)?F:0}const z=y/Je+h,M=S/Je+h,k=Math.floor(z),C=Math.floor(M);if(k<0||k>=d-1||C<0||C>=d-1)return 0;const P=z-k,U=M-C,j=k*d+C;return(1-Math.max(P,U))*g[j]+Math.min(P,U)*g[j+d+1]+(P>U?(P-U)*g[j+d]:(U-P)*g[j+1])}return s&&(w.connected=!0,w.limitRoof=(y,S)=>Cc(w,y,S,Je)),w}function wo(e,t,r,n,i){let a=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=hn&&(a=Math.min(a,e((t+n)/2,(r+i)/2)));for(let s=0;s<3;s++){const f=s===0?t:s===1?r:t-r,c=s===0?n:s===1?i:n-i,o=Math.max(f,c);for(let l=(Math.floor(Math.min(f,c)/Je)+1)*Je;l<o;l+=Je){const u=(l-f)/(c-f);a=Math.min(a,e(t+(n-t)*u,r+(i-r)*u))}}return a}function Mo(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([c])=>c!=="normal"),n=r.map(()=>[]),i=e.attributes.position,a=c=>r.flatMap(([,o])=>Array.from(o.array.subarray(c*o.itemSize,(c+1)*o.itemSize))),s=c=>{let o=0;for(let l=0;l<r.length;l++){const u=r[l][1].itemSize;for(let h=0;h<u;h++,o++)n[l].push(o===1?c[o]+t(c[0],c[2]):c[o])}};function f(c,o){if(o===3){for(let b=2;b<c.length;b++)s(c[0]),s(c[b-1]),s(c[b]);return}const l=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of c)u=Math.min(u,l(b)),h=Math.max(h,l(b));const d=Math.round((u+h)/(2*Je))*Je;if(d<=u+1e-5||d>=h-1e-5)return f(c,o+1);const g=[],p=[];let m=c.at(-1),v=l(m)-d;for(const b of c){const x=l(b)-d;if(v*x<0){const w=v/(v-x),y=m.map((S,z)=>S+(b[z]-S)*w);g.push(y),p.push(y)}x<=0&&g.push(b),x>=0&&p.push(b),m=b,v=x}g.length>=3&&f(g,o),p.length>=3&&f(p,o)}for(let c=0;c<i.count;c+=3)f([a(c),a(c+1),a(c+2)],0);r.forEach(([c,o],l)=>e.setAttribute(c,new jn(new o.array.constructor(n[l]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Lc(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let a=0;a<r.length;a+=3){const s=3*r[a],f=3*r[a+1],c=3*r[a+2],o=t[c]-t[f],l=t[c+1]-t[f+1],u=t[c+2]-t[f+2],h=t[s]-t[f],d=t[s+1]-t[f+1],g=t[s+2]-t[f+2],p=l*g-u*d,m=u*h-o*g,v=o*d-l*h;for(let b=a;b<a+3;b++){const x=3*r[b];n[x]+=p,n[x+1]+=m,n[x+2]+=v}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],c=n[a+2],o=1/(Math.sqrt(s*s+f*f+c*c)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=c*o}const i=new jn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function wa(e,t,r=!1,n=!1){const{width:i,height:a}=e.parameters,s=t.connected?hn/Je:16,f=x=>{if(t.connected)return ei(n?Math.max(x/2,2112):x/2,Je);const w=[-x/2];for(let y=-s;y<=s;y++)Math.abs(y*Je)<x/2&&w.push(y*Je);return w.push(x/2),w},c=f(i),o=f(a),l=[],u=[],h=[],d=o.length;function g(x,w){const y=r?x:-x,S=-w,z=l.length/3;return l.push(y,S,t(x,w)),u.push(y/i+.5,S/a+.5),z}for(const x of c)for(const w of o)g(x,w);function p(x,w,y){r?h.push(x,y,w):h.push(x,w,y)}for(let x=0;x<c.length-1;x++)for(let w=0;w<d-1;w++){const y=x*d+w,S=y+d,z=y+d+1,M=y+1,k=c[x],C=o[w],P=c[x+1],U=o[w+1];if(P-k===Je&&U-C===Je||Math.max(Math.abs(k),Math.abs(C),Math.abs(P),Math.abs(U))>s*Je){p(y,S,z),p(y,z,M);continue}const j=Je*(Math.floor(k/Je)-Math.floor(C/Je));if(k-U>=j||P-C<=j){p(y,S,z),p(y,z,M);continue}const F=[[y,k,C],[S,P,C],[z,P,U],[M,k,U]],B=[],_=[];for(let W=0;W<4;W++){const[D,E,T]=F[W],[,Y,H]=F[(W+1)%4],te=E-T-j,ie=Y-H-j;if(te>=0&&B.push(D),te<=0&&_.push(D),te*ie<0){const ue=g(E+(Y-E)*te/(te-ie),T+(H-T)*te/(te-ie));B.push(ue),_.push(ue)}}for(const W of[B,_])for(let D=2;D<W.length;D++)p(W[0],W[D-1],W[D])}const m=new bt,v=l.length/3,b=t.caps?zc(t.caps,l,u,h,r):h;return b!==h&&(m.siteGridCount=v),m.setAttribute("position",new et(l,3)),m.setAttribute("uv",new et(u,2)),m.setIndex(b),Lc(m),m.parameters={...e.parameters},n&&!r&&(m.orbitSurface=Dc(c,o,m.attributes.position)),m}function _c(e,t,r){if(!t)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,c=wa(f,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&r?.grain&&s.material?.isMeshBasicMaterial&&(Uc(c,r),o=Rc(s,{...r,geometry:c})),n.set(s,{original:f,placed:c,reset:o}),s.geometry=c}const a=s=>i(s.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:f,placed:c,reset:o}]of n)o?.(),s.geometry===c&&(s.geometry=f),c.dispose();n.clear()}}function $a(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,s,f=!1)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(c>=0&&o>=0&&c<t&&o<t))return null;const l=4*(c+o*t),u=i[l],h=i[l+1],d=i[l+2];return i[l+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{r.width=r.height=0}}const Nn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Oo=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(Nn),$t=go;function Nc({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:f,renderer:c,season:o,layout:l,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const g=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=yi(g),m=c?.capabilities?.maxTextureSize??4096;if(p<2||m<1024)return null;const v=p===2||m<2048,b=v?6:12,x=v?28:64,w=A=>qt(A,n,i),y=r||l?.level||(()=>0),S=e.full||e,z=(e.roads||[]).filter(Nn),{visual:M}=ra({...e,roads:z,full:e.full&&{...S,roads:S.roads||z}}),k=qs(M,w,a,s,i),C=Oo(S.buildings,e.buildings,e.extra),P=Oo(S.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Nn),j=[...P.filter(A=>A.kind==="wood"),...U],F=P.filter(A=>A.kind==="field"),B=(A,I)=>{if(!r&&!l?.level)return 0;const X=y(A+4,I),$=y(A-4,I),Q=y(A,I+4),ee=y(A,I-4);return[X,$,Q,ee].every(Number.isFinite)?Math.hypot(X-$,Q-ee)/8:0};let _=U.length>0;if(!_&&(r||l?.level))for(let A=0;A<16;A++){const I=A*Math.PI/8;if(B(85*Math.cos(I),85*Math.sin(I))>=.14){_=!0;break}}const W=v?_?108:38:_||j.length?320:180,D=[],E=[],T=[],Y=[],H=[];function te(A,I=0,X=!0,$=!1){let Q=1/0,ee=-1/0,le=1/0,he=-1/0;for(const[we,oe]of A.points)Q=Math.min(Q,we),ee=Math.max(ee,we),le=Math.min(le,oe),he=Math.max(he,oe);const[de,ge]=i;de<Q-$t-I||de>ee+$t+I||ge<le-$t-I||ge>he+$t+I||D.push({row:A,l:Q-I,r:ee+I,b:le-I,t:he+I,pad:I,closed:X,fence:$})}for(const A of[...C,...(e.distantBuildings||[]).filter(Nn)])te(A,.45);for(const A of[...P,...(t?.coast||[]).filter(Nn)])(!A.kind||A.ocean||["water","beach"].includes(A.kind))&&te(A,1);for(const A of Oo(S.roads,M.roads,e.distantRoads))te(A,(A.width||5)/2+.45,!1);for(const A of k)te({points:[A.a,A.b]},A.width/2+.22,!1,A.kind==="fence");for(const A of e.gates||[])te({points:[A]},2.5,!1);for(const A of e.gaps||[])te({points:[[A.west,A.north],[A.east,A.north],[A.east,A.south],[A.west,A.south]]});l?.group?.traverse?.(A=>{for(const I of A.userData.treeShadows||[])E.push(I)});function ie(A,I,X=!1,$=!1,Q=null){const[ee,le]=A,[he,de]=w(A);if(Math.hypot(he,de)+I>$t||Math.max(Math.abs(ee),Math.abs(le))+I>At||Math.abs(he)<a/2+15+I&&Math.abs(de)<s/2+15+I)return;for(const pe of D){if(ee+I<pe.l||ee-I>pe.r||le+I<pe.b||le-I>pe.t||X&&pe.fence)continue;if((pe.row.points.length===1?(ee-pe.row.points[0][0])**2+(le-pe.row.points[0][1])**2:Te(pe.row,A,pe.closed))<=(pe.pad+I)**2)return}const ge=$?.61:1;if(E.some(pe=>pe!==Q&&(pe.x-he)**2+(pe.z-de)**2<((pe.r+I)*ge+($?0:.28))**2))return;const we=y(he,de);if(!Number.isFinite(we))return;const oe=$?1.35:.65,me=$?.35:.1;for(const[pe,Ee]of[[I,0],[0,I],[-I,0],[0,-I]]){const We=y(he+pe,de+Ee);if(!Number.isFinite(We)||Math.abs(We-we)>I*oe+me)return}return{x:he,y:we,z:de,r:I,phase:ee*2.137+le*4.711}}let ue=0;const ve=k.filter(A=>A.kind==="fence").sort((A,I)=>{const X=((A.a[0]+A.b[0])*.5-i[0])**2+((A.a[1]+A.b[1])*.5-i[1])**2,$=((I.a[0]+I.b[0])*.5-i[0])**2+((I.a[1]+I.b[1])*.5-i[1])**2;return X-$}),be=v?2.4:2;for(const A of ve){if(ue>=x)break;const[I,X]=A.a,$=A.b[0]-I,Q=A.b[1]-X,ee=Math.hypot($,Q),le=Math.max(1,Math.ceil(ee/be)),he=A.height??1.4,de=A.agri?.075:.095,ge=A.agri?4020292:5988711,we=A.agri?6060131:9212568;for(let oe=0;oe<=le&&ue<x;oe++){const me=ie([I+$*oe/le,X+Q*oe/le],.12,!0);if(!me)continue;const{x:pe,y:Ee,z:We}=me;E.push(me),ue++,Y.push([pe,Ee+he*.5-.11,We,de,he+.22,de,0,ge],[pe,Ee+he+.02,We,de*1.34,.06,de*1.34,0,we])}}const se=(A,I)=>A[0]-I[0]||A[1]-I[1],je=ta(z);let re=je;je.length===z.length?M.roads!==z&&(re=ta(M.roads)):je.some(A=>A.points.length>2)&&(re=ra({roads:je}).visual.roads);const q=[],ae=[];for(const A of re){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!["minor","service","tertiary","secondary"].includes(A.roadClass)||!(A.width>=2&&A.width<=14)||T.length>=b)continue;let I=Rs,X=0,$;const Q=A.points.reduce((ee,le,he,de)=>he?ee+Math.hypot(le[0]-de[he-1][0],le[1]-de[he-1][1]):0,0);for(let ee=1;ee<A.points.length&&T.length<b;ee++){const[le,he]=A.points[ee-1],de=A.points[ee][0]-le,ge=A.points[ee][1]-he,we=Math.hypot(de,ge);if(we>0&&we<2e3){for(;I<we&&T.length<b;I+=Rt){if(X+I<4||Q-X-I<4||I<4&&ee>1&&!ea(A.points[ee-2],A.points[ee-1],A.points[ee])||we-I<4&&ee+1<A.points.length&&!ea(A.points[ee-1],A.points[ee],A.points[ee+1]))continue;const oe=X+I,me=-Math.atan2(ge,de)-n*Math.PI/180+Math.PI/2,pe=He=>[le+(I*de-He*ge)/we,he+(I*ge+He*de)/we],Ee=Ds(A.width),We=pe(Ee);if(Math.hypot(We[0]-i[0],We[1]-i[1])+wn>$t)continue;const Ze=$?.sign===-1&&Math.abs(oe-$.station-Rt)<.01;for(let He=Ze?-1:0;He<=1;He++){const qe=He===0?1:-1,ce=qe===1?We:pe(-Ee),Ge=ie(ce,wn);if(!Ge||T.some(Ae=>Math.hypot(Ae.x-Ge.x,Ae.z-Ge.z)<23))continue;const{x:ot,y:J,z:fe}=Ge,xe=8.65+.36*Math.sin(ot+fe);if(He<0&&!vo($,{sign:qe,station:oe,angle:me,en:ce,top:J+xe-.13},(Ae,Ne)=>ie(Ae,Ne,!1,!1,$.pos),null))continue;T.push(Ge),Y.push([ot,J+xe/2-.3,fe,.21,xe+.6,.21,0,10328462,!0],[ot,J+xe-.43,fe,2.15,.13,.13,me,7169886]);for(const Ae of[-.91,-.49,.49,.91])Y.push([ot+Math.cos(me)*Ae,J+xe-.25,fe-Math.sin(me)*Ae,.11,.24,.11,0,7831413]);const Oe={pos:Ge,en:ce,sign:qe,angle:me,width:A.width,roadClass:A.roadClass,station:oe,top:J+xe-.13,studs:Y.slice(-4)};if(vo($,Oe,(Ae,Ne)=>ie(Ae,Ne,!1,!1,$.pos),Y)&&q.push({points:[$.en,ce],bottom:Math.min($.top,Oe.top)-.62}),$=Oe,ae.push(Oe),qe===1&&Math.hypot(ot,fe)>go-Rt-wn)for(const Ae of[-Rt,Rt]){if(Oe.station+Ae<0||Oe.station+Ae>Q)continue;const Ne=[ce[0]+Ae*de/we,ce[1]+Ae*ge/we],[Ve,at]=w(Ne);if(Math.hypot(Ve,at)+wn<=go)continue;const ft=y(Ve,at);Number.isFinite(ft)&&q.push({points:[ce,Ne],bottom:Math.min(Oe.top,ft+9.75)-.62})}E.push(Ge);break}}X+=we,I-=we}}}const O=$a(f?.near),ne=$a(f?.far),G=(A,I,X=!1)=>O?.(A,I,X)??ne?.(A,I,X),Se=(A,I)=>A.some(X=>Te(X,I,!0)===0),ye=P.filter(A=>A.kind==="grass").concat(j.flatMap(A=>(A.holes||[]).map(I=>({points:I}))));let Be=13791;const Me=()=>(Be=Be*16807%2147483647)/2147483647;function Ue(A,I,X=!1,$=!1){if(!$&&(Us(e.coverGrid,A,I)||F.some(ee=>Te(ee,A,!0)<=I*I)))return;const Q=ie(A,I,!1,X);if(Q){for(const ee of q)if(Te(ee,A,!1)<(I+1.1)**2&&(Q.cap=Math.min(Q.cap??1/0,ee.bottom-Q.y-1.85),Q.cap<2))return;return Q}}function Ie(A,I=!1){E.push(A);const{x:X,y:$,z:Q,r:ee}=A,le=I?.58+ee*(.64+.46*Me()):.48+ee*(.55+.5*Me()),he=I?ee*(.76+.22*Me()):ee*(.72+.28*Me());H.push([X,$-.15,Q,ee,le,he,Me()*6.283,new De(.72+.24*Me(),.75+.22*Me(),.7+.22*Me()),I?1:0,null,A.cap,A.phase])}const Fe=[];for(const A of re){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!(A.width>=2&&A.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(A.roadClass))continue;const I=[];let X=6;for(let $=1;$<A.points.length;$++){const[Q,ee]=A.points[$-1],le=A.points[$][0]-Q,he=A.points[$][1]-ee,de=Math.hypot(le,he);if(de>0&&de<2e3){for(;X<de;X+=11){const ge=X;for(const we of[-1,1]){const oe=we*(A.width/2+3.1),me=[Q+(ge*le-oe*he)/de,ee+(ge*he+oe*le)/de],pe=Math.hypot(me[0]-i[0],me[1]-i[1]);pe<$t&&I.push({p:me,dist:pe})}}X-=de}}I.sort(($,Q)=>$.dist-Q.dist||se($.p,Q.p)),I.forEach(($,Q)=>Fe.push({...$,rank:Q}))}for(const{p:A}of Fe.sort((I,X)=>I.rank-X.rank||I.dist-X.dist||se(I.p,X.p))){if(H.length>=(v?16:32))break;if(Se(F,A))continue;const I=Ue(A,1.32+Me()*1.15);!I||H.some(([X,,$])=>Math.hypot(I.x-X,I.z-$)<8)||Ie(I,H.length%4===1)}const Pe=H.length;let Qe=0;const Ke=Math.min(W-H.length,v?24:84);for(const A of qr(F,i,$t,Ke)){const I=Ue(A,1.18,!1,!0);if(I&&(I.cap=Math.min(I.cap??1/0,3.1+.42*Math.sin(I.phase)),Ie(I),++Qe>=Ke))break}const Ce=v?_?920:380:_||j.length?2600:1100;if(O||ne||j.length||e.coverGrid?.length||_)for(let A=0;A<Ce&&H.length<W;A++){const I=A*2.399963,X=16+116*Math.sqrt(Me()),$=i[0]+X*Math.cos(I),Q=i[1]+X*Math.sin(I),ee=[$,Q],[le,he]=w(ee),de=B(le,he)>=.15,ge=Se(j,ee);if(!ge&&Se(ye,ee))continue;const we=ge||Ft(e.coverGrid,$,Q)>=.52;if(!we&&Ft(e.coverGrid,$,Q,"grass")>.5)continue;if(!we){if(de&&!O&&!ne){if(C.some(me=>Te(me,ee,!0)<225))continue}else if(!G($,Q,de)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([me,pe])=>G($+me,Q+pe,de)).length<(de?2:3))continue}const oe=Ue(ee,1.25+(we?2.85:2.35)*Me(),we||de);oe&&Ie(oe,Me()<(de||Se(U,ee)?.54:.44))}if(!H.length&&!Y.length)return null;const V=new An,R=new xa,Z=new De;V.name="근경 식생·도로변 시설",V.userData.siteBackdrop=!0,V.userData.counts={trees:H.length,roadside:Pe,poles:T.length,posts:ue},Qe&&(V.userData.counts.orchardTrees=Qe),V.position.set(a/2,0,s/2),V.scale.x=-1;function K(A,I,X,$){const Q=new yn(I,X,$.length);Q.name=A,Q.receiveShadow=!0,Q.userData.siteBackdrop=Q.userData.__noGtao=!0,$.forEach(([ee,le,he,de,ge,we,oe,me],pe)=>{R.position.set(ee,le,he),R.scale.set(de,ge,we),$[pe][9]?R.quaternion.copy($[pe][9]):R.rotation.set(0,oe,0),R.updateMatrix(),Q.setMatrixAt(pe,R.matrix),Q.setColorAt(pe,Z.set(me))}),I.morphAttributes.position&&($.forEach((ee,le)=>Q.setMorphAt(le,{morphTargetInfluences:[ee[8]?1:0]})),Q.morphTexture.needsUpdate=!0),V.add(Q)}Y.length&&K("도로변 전주·울타리 기둥",Qr(Y),new un,Y);let N;if(H.length){const A=ni(V,null);V.userData.applySeason({season:o});const I=[],X=[H.filter($=>!$[8]),H.filter($=>$[8]===1)];!Qe&&(!X[0].length||!X[1].length)&&(X[0]=H.filter(($,Q)=>Q%2===0),X[1]=H.filter(($,Q)=>Q%2===1));for(let $=0;$<2&&$<H.length;$++){const Q=X[$];if(!Q.length)continue;const ee=$===1,le=_l(ee,v);let he=0;for(let ge=1;ge<le.pos.length;ge+=3)he=Math.max(he,le.pos[ge]);for(const ge of Q)ge[10]&&(ge[4]=Math.min(ge[4],ge[10]/he)),I.push({x:ge[0],z:ge[2],r:ge[3],h:he*ge[4],evergreen:ee,phase:ge[11]});ca(V,"근경 수목",le,A,ee?"pine":"broad");const de=V.children.at(-1);V.remove(de),de.geometry.setAttribute("treePhase",new Ss(Float32Array.from(Q,ge=>ge[11]),1)),K(de.name,de.geometry,de.material,Q)}if(delete V.userData.treeShadows,c?.domElement&&(N=Qs([],I,y)),N){if(r||l?.level){const $=N.mesh.geometry;N.mesh.geometry=wa($,y,!0),$.dispose()}N.mesh.name="근경 수목 그림자",N.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),V.add(N.mesh)}}return{group:V,poleEnds:ae,dispose(){V.removeFromParent(),N&&(V.remove(N.mesh),N.dispose(),N=null);for(const A of V.children)A.dispose(),A.geometry.dispose(),A.material.dispose();V.clear()}}}const ua=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Vn=512,Ho=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Vc=`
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
}`,Tc=`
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
}`,Wc=`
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
}`;function Za(e,t){const r=new Cs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=Xt,n.magFilter=Xt,n.wrapS=Ba,n.wrapT=Ba,n.generateMipmaps=!1;return r}function Oc(e,t){const r=t?.image;if(!e?.render||!r?.width||!r?.height)return null;const n=Math.max(64,Math.min(1024,r.width>=512?r.width>>1:r.width)),i=Math.max(64,Math.min(1024,r.height>=512?r.height>>1:r.height)),a=Za(n,i),s=Za(n,i),f=new bt;f.setAttribute("position",new et([-1,-1,0,3,-1,0,-1,3,0],3));const c=new Ti(-1,1,1,-1,0,1),o=new Wi,l=new pt(f,null);l.frustumCulled=!1,o.add(l);const u=new Fo({glslVersion:Ro,vertexShader:Ho,fragmentShader:Vc,uniforms:{nearMap:{value:t},texel:{value:new Ht(1/r.width,1/r.height)}},depthTest:!1,depthWrite:!1}),h=new Fo({glslVersion:Ro,vertexShader:Ho,fragmentShader:Tc,uniforms:{featA:{value:s.textures[0]},featB:{value:s.textures[1]},stepUv:{value:new Ht(1/n,1/i)}},depthTest:!1,depthWrite:!1}),d=new Fo({glslVersion:Ro,vertexShader:Ho,fragmentShader:Wc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Ht(1/n,0)}},depthTest:!1,depthWrite:!1}),g=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(s),e.render(o,c),l.material=h,e.setRenderTarget(a),e.render(o,c),l.material=d,e.setRenderTarget(s),e.render(o,c),d.uniforms.srcA.value=s.textures[0],d.uniforms.srcB.value=s.textures[1],d.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(o,c)}catch{return a.dispose(),null}finally{e.setRenderTarget(g),e.autoClear=p,s.dispose(),u.dispose(),h.dispose(),d.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:i,bytes:n*i*4*2,dispose(){a.dispose()}}}const Hc=`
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
};`;async function Gc(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Hc],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const f=()=>{r?.removeEventListener("abort",c),i.terminate(),URL.revokeObjectURL(n)},c=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(r?.aborted){c();return}r?.addEventListener("abort",c,{once:!0}),i.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function qc(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const c=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:r});if(!c.ok)throw new Error("material");const o=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function Xc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=ua.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await Gc(i,Vn,e)??await qc(i,Vn,e),s=new Oi(a,Vn,Vn,ua.length);return s.wrapS=s.wrapT=On,s.generateMipmaps=!0,s.minFilter=dn,s.magFilter=Xt,s.anisotropy=t,s.needsUpdate=!0,s}function Yc(e,t,r,n){const i=e.domElement;let a,s=!1,f=t;const c={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new nt(...n.dir).normalize()}};let o=!1,l=!1,u=null;function h(v){l||(f=v,!(s||!v?.near?.texture)&&(u?.dispose(),u=Oc(e,v.near.texture),c.scanWeightA.value=u?.weightA??null,c.scanWeightB.value=u?.weightB??null,c.scanWeightsReady.value=u?1:0))}h(t);async function d(){const v=a=new AbortController,{signal:b}=v,x=setTimeout(()=>v.abort(),14e3);try{const w=e.capabilities.getMaxAnisotropy?.()||1,y=await Xc(b,w);if(l||b.aborted)throw y.dispose(),new Error("aborted");c.scanDetail.value=y,c.scanReady.value=1,i.dataset.groundDetail=`${Vn}x${ua.length}`,r()}catch{!l&&!s&&a===v&&(i.dataset.groundDetail="fallback")}finally{clearTimeout(x)}}function g(){a?.abort(),a=null,c.scanReady.value=c.scanWeightsReady.value=0,c.scanDetail.value?.dispose(),c.scanDetail.value=null,u?.dispose(),u=null,c.scanWeightA.value=c.scanWeightB.value=null,o&&delete i.dataset.groundDetail,o=!1}function p(){s=!0,g()}function m(){if(!(!s||l)){s=!1;try{h(f)}catch{u=null}r()}}return i.addEventListener?.("webglcontextlost",p),i.addEventListener?.("webglcontextrestored",m),{uniforms:c,updateAtlas(v){h(v)},consider(v){o||l||s||Math.abs(v.position.y)>260&&v.matrixWorld.elements[9]>.7||(o=!0,i.dataset.groundDetail="loading",d())},dispose(){l=!0,i.removeEventListener?.("webglcontextlost",p),i.removeEventListener?.("webglcontextrestored",m),f=null,g()}}}const Ja=`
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

  // 상대 반사색만 보정한다. 포장은 중립, 흙·자갈은 따뜻하게, 식생은 잎색으로.
  // 청록 그림자도 초과녹색 지수가 높아 풀로 오인된다. 녹지 근거나 녹색 피크가 필요하다.
  float greenPeak = smoothstep(0.012, 0.065, photoSrgb.g - max(photoSrgb.r, photoSrgb.b));
  float plants = max(greenPeak, max(landHint.x, landHint.y));
  tint = vec3(1.) + w2 * vec3(.16,-.03,-.20) + w3 * vec3(.03,0.,-.04)
       + plants * (w4 * vec3(-.13,.08,-.28) + (w5+w6) * vec3(.02,.05,-.26));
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
  return 1.0 + detailAcc.x * 1.05 + deltaShade * 0.52;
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
`;async function Kc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([wi(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:c}=new r().parse(i);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new Cn(a,s,f,Hi,c);return o.colorSpace=Gi,o.wrapS=On,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=dn,o.magFilter=Xt,o.needsUpdate=!0,new Hn({side:As,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new De},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Qa(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function $c({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,s=null,f=null,c=null,o=null,l,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function g(){if(!c){const v=o=new AbortController;l=setTimeout(()=>v.abort(),12e3),c=Kc(v.signal).then(b=>b&&(u||v.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(l))}return c}async function p(v,b=v){const x=s?.uniforms??n?.material?.uniforms,w=x?.night?.value||(x?.cover?.value??0)>.5;if(u||w||!n||i?.dataset?.aerial!=="active"||!Qa(v,b))return h(),!1;const y=++a,S=n.material,z=f||await g();if(!z||u||y!==a||i.dataset.aerial!=="active"||n.material!==S||!Qa(v,b))return!1;S!==z&&(s=S);const M=z.uniforms;return M.horizon.value.copy(s.uniforms?.horizon?.value??new De(12374749)),M.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),M.targetAlt.value=v.alt*Math.PI/180,n.material=z,r?.(),!0}function m(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(l),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=c=o=null)}return{show:p,pause:h,dispose:m}}const es=[60,80],fo=`smoothstep(${es[0]}.,${es[1]}.,length(blendView))`,Go=new WeakMap;function ai(e){return Go.has(e)||Go.set(e,{value:0}),Go.get(e)}function ts(e,t=0){ai(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Zc(e,t,r,n,i){const a=new Map;function s(c){const o=t?.__neoTexCache?.near,l=c?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!c.userData.siteBackdrop||a.has(c))return;const u=l.clone(),h=c.geometry.parameters,d=c.position,g=({position:p})=>new nt((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,m){l.onBeforeCompile.call(this,p,m),p.uniforms.yardAerialRadius=ai(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(p.uniforms.yardKey={value:g(i[0])},p.uniforms.yardFill={value:g(i[1])},p.uniforms.yardRatio={value:new Ht(1,h.height/h.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${fo};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},c.material=u,a.set(c,()=>{c.material===u&&(c.material=l),u.dispose()})}for(const c of e.children)s(c);const f=c=>s(c.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const c of a.values())c();a.clear()}}const ha=Math.PI/180,Jc=2*Math.PI*6378137,Qc=Math.atan(Math.sinh(Math.PI))/ha,ef=19,tf=(e,t)=>(e%t+t)%t,Ot=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function nf(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function of(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function si(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function af(e,t){return si(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function ii(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function ns(e,t,r,n,i){const{x:a,y:s,n:f,step:c}=nf(e,t),o=n/c,l=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(f,Math.ceil(s+o)),g=u-l,p=d-h;if(g<1||p<1||g>f||g*p>i)return null;const m=(x,w)=>of(e,(x-a)*c,(s-w)*c),v=[];for(let x=h;x<d;x++)for(let w=l;w<u;w++){const y={z:t,x:tf(w,f),y:x},S=[m(w,x),m(w+1,x),m(w+1,x+1),m(w,x+1)];v.push(ii({tile:y,col:w-l,row:x-h,inner:r,outer:n,corners:S},y,[0,0,1]))}const b={z:t,columns:g,rows:p,metresPerTile:c,west:(l-a)*c,north:(s-h)*c,corners:[m(l,h),m(u,h),m(u,d),m(l,d)]};return{cells:v,bounds:b}}function sf(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=e||{},{longitude:c,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![c,o,n,i,a,...r].every(Number.isFinite)||Math.abs(c)>180||Math.abs(o)>Qc||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return Ot("invalid");const l=o*ha,u=n%360*ha,h=Jc*Math.cos(l),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(c+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return Ot("extent");const g=ns(d,ef,0,i,f);if(!g)return Ot("budget");const p=g.cells;for(let m=s;m>=16;m--){const v=ns(d,m,i,a,f-p.length);if(!v)continue;const b=v.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:a,farZoom:m,near:p,far:b,nearGrid:g.bounds,farGrid:v.bounds,tiles:[...p,...b].map(x=>x.tile)}}return Ot("budget")}function rf(e,t){if(e?.mode!=="aerial")return Ot(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return Ot("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],f=r[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Ot("missing");if(!si(s.tile,f.tile))return Ot("mismatch");const c=af(s.tile,f.source);if(!c)return Ot("mismatch");i.push(ii(s,f.source,c))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function lf(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function cf({z:e,x:t,y:r}){const n=lf(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const Tt=({z:e,x:t,y:r})=>[e,r,t].join("/"),Kn=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function jo(e){try{e?.close()}catch{return!1}}async function ff(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await r(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(jo(f),null):f}function uf(e,t,r){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){jo(o);return}a=!0,clearTimeout(c),r.delete(f),n(o)}function f(){s(null),i.abort()}const c=setTimeout(f,t.timeoutMs);r.add(f),ff(e,t.fetchImpl,t.decode,i.signal).then(s,()=>s(null))})}function hf(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:r.image},release(){s||(s=!0,--r.users===0&&(jo(r.image),r.image=null))}}}function df({urlFor:e,fetchImpl:t,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:r,timeoutMs:n},s=new Set;let f=0;function c(){for(;f<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((g,p)=>{function m(){s.delete(v),g(null)}function v(){d.delete(m),f++,h().then(g,p).finally(()=>{f--,c()})}s.add(v),d.add(m),c()})}async function l(h,{signal:d,requireComplete:g=!1}={}){const p=Array.from(h,cf),m=new Set;let v=!1;const b=new Map,x=new Map,w=()=>{for(const k of m)k();m.clear()};function y(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function S(k,C){if(!e||!t||d?.aborted)return null;let P;try{P=e({...k,path:Tt(k)})}catch{return null}if(!P)return null;for(let U=0;U<C&&!v&&!d?.aborted;U++){const j=await uf(P,a,m);if(j)return{image:j,users:0}}return null}async function z(k){const C=Kn(k),P=Tt(C);return b.has(P)||b.set(P,o(()=>S(C,1),m).then(U=>(x.set(P,U),U))),b.get(P)}async function M(k,C,P=!1){const U=[];for(const B of k){const _=Tt(B);x.has(_)||(x.set(_,null),U.push(B))}let j=0;async function F(){for(;j<U.length&&!v&&!d?.aborted;){const B=U[j++],_=await o(()=>S(B,C),m);x.set(Tt(B),_),P&&!_&&!v&&!d?.aborted&&(!B.z||!await z(B))&&(v=!0,w())}}await Promise.all(Array.from({length:Math.min(i,U.length)},F)),y()}y(),d?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(Tt)),C=g&&!p.some(j=>j.z>0&&k.has(Tt(Kn(j))));if(await M(p,3,C),v)return{tiles:p.map(()=>null),release(){}};const P=p.filter(j=>j.z>0&&!x.get(Tt(j)));P.length&&await M(P.map(Kn),1),y();const U=p.map(j=>{const F=x.get(Tt(j))||!j.z?j:Kn(j),B=x.get(Tt(F));return B?hf(j,F,B):null});return{tiles:U,release(){for(const j of U)j?.release()}}}finally{d?.removeEventListener("abort",w);for(const k of x.values())k&&!k.users&&jo(k.image);x.clear()}}async function u(h,d){return(await l([h],d)).tiles[0]}return{loadTile:u,loadTiles:l}}const pf=df({urlFor:({path:e})=>Li({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),xn=256;function $n(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function mf(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function gf(e,t,r,n=.35){const i=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let f=1;f<r-1;f++)for(let c=1;c<t-1;c++){const o=f*a+c*4;for(let l=0;l<3;l++){const u=o+l;e[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function os(e,t,r,n,[i,a],s,f=!1){const c=document.createElement("canvas");c.width=e.columns*xn,c.height=e.rows*xn;try{const o=c.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:g,row:p}=t[d],{bitmap:m,sx:v,sy:b,sw:x,sh:w}=r[n+d];o.drawImage(m,v,b,x,w,g*xn,p*xn,xn,xn)}if(f){const d=o.getImageData(0,0,c.width,c.height);gf(d.data,c.width,c.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new zo(c);s.push(l),l.colorSpace=Co,l.flipY=!1;const u=e.west+i,h=e.north+a;return{texture:l,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw c.width=c.height=0,o}}async function vf({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if($n(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=sf({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:f}=mf(n);let c,o=!1;try{c=await pf.loadTiles(i.tiles,{signal:n,requireComplete:!0}),$n(n);const l=rf(i,c);if(l.mode!=="aerial")return null;const u=os(l.nearGrid,l.near,c.tiles,0,a,s,!0),h=os(l.farGrid,l.far,c.tiles,l.near.length,a,s);return $n(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(l){if($n(n),l?.name==="AbortError")throw l;return null}finally{c?.release(),o||f()}}const as=3;function xf({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-as,outer:e+as,x:t/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function bf(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function yf(e,{near:t,far:r}){const n=i=>new Tn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Ht(e.x,e.z)},blendGrid:{value:new Tn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new Ht(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function Zn(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function wf(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v13:"+t+a+i,n.onBeforeCompile=function(s,f){if(e.onBeforeCompile.call(this,s,f),Object.assign(s.uniforms,r),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Zn(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?Ja:""}
   `+Zn(s.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${fo};
    float fade=min(siteFar,eyeFar);
    ${a?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Zn(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${fo});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Ja:""}
   ${i?Wr:""}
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
  `+Zn(s.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${fo};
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
     ${i?`
     float paintHint;
     float yardGround=detailBlend;
     ${s.fragmentShader.includes("vCover,vSlope")?"yardGround*=1.-smoothstep(.08,.42,max(vCover.r,max(vCover.g,vCover.b)));":""}
     float yardMix=pavementHint(enBlend,photoSrgb,blendView,paintHint)*yardGround;
     // Use the local average of the same aerial image. Do not infer a
     // crosswalk from white pixels or draw new markings on the parcel.
     if(paintHint*yardGround>.001){
      vec3 coarse=linearToOutputTexel(textureLod(blendNear,uvN,2.)).rgb;
      float edge=dot(photoSrgb-coarse,vec3(.2126,.7152,.0722));
      float lift=smoothstep(.025,.19,edge)*.456*paintHint*yardGround;
      photoSrgb=mix(photoSrgb,max(photoSrgb,vec3(.96)),lift);
     }
     float pavementY=dot(photoSrgb,vec3(.2126,.7152,.0722));
     photoSrgb=mix(photoSrgb,vec3(pavementY),yardMix*.96);
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,photoSrgb,fBlend);
     ${t==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?`
     // Keep measured photo colours. Restore row relief lost in oblique mip levels.
     if(enKind.z>1.5){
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
      // 가까운 눈높이만. 물·파란 면과 밝은 표식은 보정하지 않는다.
      float eyeLevel=1.-smoothstep(4.,12.,abs(dot(blendView,viewMatrix[1].xyz)));
      float closeMix=eyeLevel*(1.-smoothstep(40.,65.,length(blendView)));
      float y=dot(photoSrgb,vec3(.2126,.7152,.0722));
      float teal=smoothstep(.01,.08,min(photoSrgb.g,photoSrgb.b)-photoSrgb.r);
      float protectBlue=1.-smoothstep(.012,.060,photoSrgb.b-photoSrgb.g);
      float strength=mix(.30,.86,teal)*protectBlue*(1.-smoothstep(.68,.88,y));
      float amount=nearWeight*closeMix*strength*scanWeightsReady;
      gl_FragColor.rgb+=amount*(y*tint-photoSrgb);
      ${i?"grain=mix(grain,1.,.72*yardMix);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function Mf({ground:e,group:t,options:r,atlas:n,detail:i,verify:a}){const s=xf(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=bf(n,s),c=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new nt(.49,.72,.49)}}:null,o={...yf(s,f),...c,...i?.uniforms},l=[];if(r.yards?.length){const p=r.yards.map(v=>new Tn(...v));for(;p.length<8;)p.push(p[0]);o.hallBoxes={value:p};const m=Gr(r.yardEdges,r.offset||[0,0]).map(v=>new Tn(...v));for(;m.length<8;)m.push(new Tn(1e4,1e4,0,0));o.yardEdges={value:m},o.roadCast={value:new Ht(...Hr(f.near,r.yardRoads,r.offset||[0,0]))}}const u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:m,mat:v}of l)p.material===v&&(p===e&&(m.map=v.map),p.material=m),v.dispose()}}function g(p,m){const{material:v}=p;if(Array.isArray(v)||p.isInstancedMesh)throw Error("unsupported surface");const b=wf(v,m,o);l.push({mesh:p,material:v,mat:b})}try{g(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;if(m.roadInfo)g(p,"road");else if(m.parking)g(p,"parking");else{if(m.edge)return;m.cover?g(p,"cover"):p.name==="지도 해변"?g(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&g(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,m,v,...b){u?.call(this,p,m,v,...b),i.consider(v)}),{restore:d}}catch(p){throw d(),p}}function kf(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new Cs(2,2),a=e.getRenderTarget(),s=e.debug,f=s.onShaderError,c=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=c,s.onShaderError=f,i.dispose()}}function Jn(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function Sf(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const Qn=new WeakMap;function zf(e,t,r){let n=Qn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=vf({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:f},Qn.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Qn.get(e)!==n||(Qn.delete(e),n.controller.abort())}}}function Cf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a},s,f){const c=n.domElement;let o,l,u,h,d,g=0;function p(M){!c?.dataset||c.dataset.aerial===M||(c.dataset.aerial=M,c.dispatchEvent(new Event("neo-aerial")))}function m(){d?.dispose(),d=null,o?.release(),o=null}let v;function b(M,k,C,P,U){try{M.nature=Nc({...k,w:i,d:a,level:C.level,atlas:U,renderer:n,sun:P,layout:C}),M.nature&&e.add(M.nature.group)}catch{M.nature?.dispose(),M.nature=null}try{const j=Sc({...k,nearPoles:M.nature?.poleEnds,w:i,d:a,level:C.level,atlas:U,renderer:n,sun:P});j&&(j.group.name="site-horizon-belt",e.add(j.group),M.horizon=j)}catch{M.horizon=null}}function x(){v?.nature?.dispose(),v?.horizon?.dispose(),v=null}function w(M,k){x(),!(!M?.data||!k||M.regional||l)&&(v={},b(v,M,k,M.sun))}function y(){x(),++g,ts(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function S(){y(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const M=o;o=null,M&&queueMicrotask(M.release)}function z(M,k,C){x();const{pin:P,offset:U=[0,0],bearing:j=180,data:F}=M;if(!k||!F||!P||M.regional||!Pa(globalThis.location)){S(),w(M,k);return}if(u===M){w(M,k),p("fallback");return}u=null;const B=[P.latitude,P.longitude,...U].join("/"),_=++g;B!==o?.key&&(m(),o=zf(c,B,{pin:P,offset:U,bearing:j})),p("loading"),o.pending.then(W=>{if(_===g){try{if(!W||!Pa(globalThis.location)){u=M,m(),w(M,k),p("fallback"),f();return}const D=n.capabilities.getMaxAnisotropy?.()||1;for(const H of[W.near?.texture,W.far?.texture])H&&H.anisotropy!==D&&(H.anisotropy=D,H.needsUpdate=!0);const E={w:i,d:a,bearing:j,offset:U,radius:Sf(F),yardEdges:F.walkFronts,yardRoads:F.roads,yards:Tr(F.buildings,U)},T=!M.day||M.day==="now"?Jn(j):M.sun;d?d.updateAtlas?.(W):d=Yc(n,W,f,T?.dir?T:Jn(j)),T?.dir&&d.uniforms.scanLight.value.set(...T.dir).normalize(),l={layer:Mf({ground:s,group:k.group,options:E,atlas:W,detail:d,verify:()=>kf(n,e,r)}),layout:k},b(l,M,k,T,W),k.setAerial(!0,W),ts(e,E.radius),(!M.day||M.day==="now")&&C(Jn(j)),p("active"),h??=$c({skyScene:t,renderer:n,wake:f}),h.show(Jn(j),M).catch(()=>h?.pause())}catch{const D=!!l;S(),u=M,D&&C(M.sun),w(M,k),p("fallback")}f()}})}return{pause:y,show:z,showVector:w,dispose:S}}const Wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},ss={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Af(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const c=new Ki(f);c.flipY=!1,c.colorSpace=Co,c.wrapS=On,c.needsUpdate=!0,i.texture=c}).catch(()=>{}),i}const qo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function jf(e){return()=>(e=e*16807%2147483647)/2147483647}function Pf(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new Cn(t,128,128,zs);return r.wrapS=r.wrapT=On,r.generateMipmaps=!0,r.magFilter=Xt,r.minFilter=dn,r.needsUpdate=!0,r}const ri=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Uf({profile:e,weather:t,night:r,season:n,mapped:i,grain:a,haze:s,horizon:f,lightDir:c,join:o}){return new Hn({side:As,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:r},cover:{value:e.clouds},lightDir:{value:c},sky:{value:r?new De(529970):new De(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ri}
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
      }`})}function Bf(e,t,r,n){const i=e.material,a=e.material=i.clone();return a.blending=Xi,a.blendSrcAlpha=Yi,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){i.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=t,s.uniforms.siteGrain=r,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function If({w:e,d:t,h:r,size:n,weather:i,night:a,grain:s,haze:f,time:c}){const o=new pt(new zn(n*14,n*14),new Hn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:c,height:{value:r},size:{value:n},halfSize:{value:new Ht(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ri}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function Ff({size:e,w:t,d:r,h:n,weather:i,random:a,time:s,renderer:f,night:c}){const o=i==="snow",l=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*l*3);for(let m=0;m<u;m++){const v=m*l*3;h[v]=a()-.5,h[v+1]=a(),h[v+2]=a()-.5,o||h.copyWithin(v+3,v,v+3)}const d=new bt;d.setAttribute("position",new jn(h,3));const g=new Hn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:c},size:{value:e},room:{value:new nt(t/2+.35,n+.45,r/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new $i(d,g):new Zi(d,g);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,r/2),p.renderOrder=6,p.frustumCulled=!1,p}function Rf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),c=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||t.set([c,c,c,255],((f+o)*96+s+l)*4)}const r=new Cn(t,96,96);return r.generateMipmaps=!0,r.magFilter=Xt,r.minFilter=dn,r.needsUpdate=!0,r}function Df({group:e,w:t,d:r,size:n,season:i,random:a,weather:s},f,c){const o=js.clamp(n*.5,10,19)+6.5,l=i===Wn.winter;for(const u of[-1,0,1]){const h=new An;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?r:t)+o*1.4,g=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new yn(new Qo(.64,1,1,6),new un({color:6508610}),g*9),m=new yn(new Qo(1,1,.085,16),new un({color:s==="snow"?14213869:6577746}),g),v=new yn(new zn,new un({map:c,alphaTest:.43,side:en}),g*99),b=new yn(new zn(5,5),new Hn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),g);b.renderOrder=2,h.add(p,m,v,b);const x=new xa,w=new nt(0,1,0),y=new De,S=(z,M,k,C)=>{const P=k.clone().sub(M);x.position.lerpVectors(M,k,.5),x.scale.set(C,P.length(),C),x.quaternion.setFromUnitVectors(w,P.normalize()),x.updateMatrix(),p.setMatrixAt(z,x.matrix)};for(let z=0;z<g;z++){const M=d*((z+.38+a()*.24)/g-.5),k=a()*3.1,C=3.9+a()*2.7,P=new nt(M,0,k),U=i.leaves[(z+u+1)%i.leaves.length];x.position.set(M,.043,k),x.rotation.set(0,0,0),x.scale.set(.76,1,.76),x.updateMatrix(),m.setMatrixAt(z,x.matrix),x.position.y=.055,x.rotation.x=-Math.PI/2,x.scale.set(1,1,1),x.updateMatrix(),b.setMatrixAt(z,x.matrix),S(9*z,P,new nt(M,C*.93,k),C*.018);for(let j=0;j<9;j++){const F=j*2.4+M,B=.45+j*.062,_=C*(l?(1-B)*.29:(1-B)*.41),W=new nt(M+_*Math.cos(F),C*B,k+_*Math.sin(F));j<8&&S(9*z+j+1,new nt(M,C*(B-.21),k),W,C*.006);for(let D=0;D<11;D++){x.position.copy(W),x.position.x+=(a()-.5)*1.5,x.position.z+=(a()-.5)*1.5,x.position.y+=a()*.55,x.rotation.set((a()-.5)*2,D*1.76,a()-.5);const E=C*(.19+a()*.13)*(l?1.3-B*.84:1);x.scale.set(E,E*(l?.75:1),1),x.updateMatrix();const T=z*99+j*11+D;v.setMatrixAt(T,x.matrix),y.setHex(U).multiplyScalar(.69+a()*.46+B*.31),s==="snow"&&y.lerp(new De(15134450),D%3===0?.47:.12),v.setColorAt(T,y)}}}}}function Ef({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a,h:s,sun:f,sunRoof:c}){const o=e.userData.__neoBounds?.topH||s||4,l=Math.max(i,a,o,8),u=t?.children.find(z=>z.isMesh&&z.geometry.type==="SphereGeometry"),h=e.children.find(z=>z.userData.reviewGround),d=h?.material,g=e.children.find(z=>z.material?.isShadowMaterial)?.material,p={value:0};let m=null,v=0,b=null;function x(){b?.dispose(),b=null}function w(){if(!m)return;const{group:z,sky:M,original:k,lights:C,grain:P,foliage:U}=m;e.remove(z),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),g&&(g.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:j,color:F,intensity:B}of C)j.color.copy(F),j.intensity=B;z.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),M?.dispose(),P.value.dispose(),U?.dispose(),m=null}function y(z){if(!m)return!1;const{animated:M,original:k,sky:C,sides:P}=m,U=b?.texture,j=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),r){const F=r.position,B=F.x-i/2,_=F.z-a/2,W=Math.hypot(B,F.y-o*.4,_);if(k.resetPaving&&!m.mapped&&(m.join.value=Math.min(.087,Math.abs(F.y)/(l*5.75))),n&&m.darkMap){const D=js.smoothstep(W/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*D)}e.fog.near=Math.max(l*.06,W-l*.89),e.fog.far=e.fog.near+m.range*Math.max(l,m.minSpan);for(const{line:D,side:E}of P)D.visible=F.y>o+9||(E?E*B:_)<Math.hypot(B,_)*.25}if(M){const F=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(z)?z:(F-v)/1e3)),v=F}return M||!!j}function S(z){if(w(),!z){b&&queueMicrotask(()=>{m||x()});return}const{weather:M="clear",night:k=!1,mapped:C=!1}=z,P=Object.hasOwn(qo,M)?qo[M]:qo.clear,U=Object.hasOwn(Wn,z.season)?Wn[z.season]:Wn.summer,j=jf(32873),F=(M==="rain"||M==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:g?.opacity,exposure:n?.toneMappingExposure},_=[f,c].filter(Boolean).map(re=>({light:re,color:re.color.clone(),intensity:re.intensity})),W=f?f.position.clone().sub(f.target.position).normalize():new nt(.5,.8,-.3).normalize(),D=new An,E=[];D.name="site-atmosphere";const T={value:Pf(j)},Y={value:new De(Bs(M,k))},H=Y.value.clone();if(!C&&M!=="fog"){const re=k?M==="snow"?6385798:2635592:M==="rain"?5002847:M==="snow"?14017002:9145999;H.lerp(new De(re),.89)}const te={value:0};!C&&M!=="fog"&&u&&d?.isMeshBasicMaterial&&r&&(B.resetPaving=Bf(h,te,T,M==="snow"));const ie={size:l,w:i,d:a,h:o,season:U,profile:P,weather:M,night:k,mapped:C,group:D,renderer:n,random:j,time:p,grain:T,haze:Y,horizon:H,lightDir:W,join:te},ue=u?Uf(ie):null,ve=ue&&!k&&!C&&M!=="fog"&&M!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(ss,z.season)?ss[z.season]:null;(b?.url||null)!==ve&&(x(),ve&&(b=Af(ve,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const be=C||ve?null:Rf(j),se=z.data?.distantBuildings?.length?M==="clear"?91:104:42;m={original:B,group:D,sky:ue,mapped:C,darkMap:k&&C,grain:T,foliage:be,lights:_,sides:E,join:te,range:P.range,animated:F,minSpan:M==="fog"?10:C?se:17},u&&(u.material=ue),e.fog=new qi(H,0,l*P.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:M==="rain"?.73:1)),m.relight=()=>{f&&W.copy(f.position).sub(f.target.position).normalize();for(const{light:re}of _)re.intensity*=k?.52:P.sunlight,re.color.lerp(new De(k?9418736:U.sun),k?1:.55)},m.relight(),d&&h.material.color.multiply(new De(k?11780828:M==="rain"?7702166:M==="cloudy"?14936303:16777215)),g&&(g.opacity*=k?.44:P.sunlight),be&&Df(ie,E,be);const je=[];if(k){const re=Math.max(9,Math.min(35,l*.86)),q=new Ia(16766639,re*re*3.42,re*3.6,2);q.position.set(i*.72,o*1.45,-re);const ae=new Ia(9812976,re*re*1.9,re*3.6,2);ae.position.set(-re*1.1,o*1.55,a*.91),C&&(q.position.set(i*.76+re*.25,o*1.6,-re*.8),ae.position.set(-re*.76,o*1.68,a+re*.63),q.intensity*=1.58,ae.intensity*=2.12),je.push(q,ae),D.add(q,ae)}C&&(B.resetPaving=Zc(e,n,M,k,je)),(M==="rain"||M==="snow")&&D.add(If(ie)),(M==="rain"||M==="snow")&&D.add(Ff(ie)),D.traverse(re=>{re.userData.siteBackdrop=!0,re.userData.__noGtao=!0}),e.add(D),v=performance.now(),y(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:S,update:y,relight:()=>m?.relight(),get grain(){return m?.grain.value},dispose(){w(),x()}}}function Lf(e,t,r,n,i){return!n||i||!e.official||e.industrial===!1||e.building||e.holes?.length||e.landmark||e.sign||e.size||e.residential||e.levels||e.housingFloors||e.roofEvidence||e.registryHeight||e.explicitHeight||e.estimated!==!0||e.floors!==1||e.height!==3||e.useGroup&&e.useGroup!=="unknown"||t<240||r<17||t/r<6?0:Is(t,r>=30||t>=420?"warehouse":"factory")}function _f(e,t,r,n,i){const a=(o,l)=>-e(o,l);a.connected=!0;let s=-1/0,f=1/0;for(const o of t)for(let l=0;l<o.length;l++){const u=o.at(l-1),h=o[l];s=Math.max(s,-wo(a,...u,...h)),i&&(f=Math.min(f,wo(e,...u,...h)))}const c=i?Math.min(r,Math.max(f+.32,s-n+Math.min(2.4,n*.35))):r;return Math.max(c,s-n+.23)}function Nf(e,t,r){return!e.estimated||e.registryHeight||e.explicitHeight||e.size||e.roofEvidence||e.levels||e.housingFloors||e.residential||e.holes?.length||e.landmark||e.sign||e.industrial===!1||e.building||e.useGroup&&e.useGroup!=="unknown"?t:!e.official&&!e.floors&&r>=4e3&&t===8?Is(r,"warehouse"):e.official?e.floors===2&&t===6&&r>=420?7.5:e.floors!==1||t!==3?t:r<100?4:r<400?5.5:7:t}const Ye=200;function Vf(e){if(e.length<180||e.length>2800||e.some(m=>m%Ye===0||m%Ye===Ye-1||m<Ye||m>=Ye*(Ye-1)))return null;let t;for(let m=0;m<90;m+=2){const v=m*Math.PI/180,b=Math.cos(v),x=Math.sin(v);let w=1/0,y=-1/0,S=1/0,z=-1/0;for(const P of e){const U=P%Ye+.5,j=Math.floor(P/Ye)+.5,F=U*b+j*x,B=j*b-U*x;w=Math.min(w,F),y=Math.max(y,F),S=Math.min(S,B),z=Math.max(z,B)}const M=y-w+1,k=z-S+1,C=M*k;(!t||C<t.area)&&(t={c:b,s:x,w:M,d:k,area:C,u:(w+y)/2,v:(S+z)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s:a,u:s,v:f}=t,c=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const m of e){const v=m%Ye+.5,b=Math.floor(m/Ye)+.5;c[Math.floor(v*i+b*a-s+r/2)]++,o[Math.floor(b*i-v*a-f+n/2)]++}function l(m,v){let b=0,x=m.length;for(;b<x&&m[b]<v*.55;)b++;for(;x>b&&m[x-1]<v*.55;)x--;return[b,x]}const[u,h]=l(c,n),[d,g]=l(o,r);if(h-u<9||g-d<9||(h-u)*(g-d)<170)return null;let p=0;t.u+=(u+h-r)/2,t.v+=(d+g-n)/2,t.w=h-u,t.d=g-d;for(const m of e){const v=m%Ye+.5,b=Math.floor(m/Ye)+.5;Math.abs(v*i+b*a-t.u)<=t.w/2&&Math.abs(b*i-v*a-t.v)<=t.d/2&&p++}return p<.89*t.w*t.d||p<.9*e.length?null:t}function Tf(e,t=[0,0]){if(e?.length!==4*Ye*Ye)return[];const r=new Uint8Array(Ye*Ye),n=[];for(let i=0;i<r.length;i++){const a=i*4,s=e[a],f=e[a+1],c=e[a+2];e[a+3]===255&&s>=122&&f>=135&&c>=135&&f>=s-8&&c>=f-12&&c-s<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let g=function(w,y){const[S,z]=d(w,y);if(S<0||z<0||S>=Ye||z>=Ye)return NaN;const M=(Math.floor(z)*Ye+Math.floor(S))*4;return e[M+3]===255?(e[M]+e[M+1]+e[M+2])/3:NaN};if(!r[i])continue;r[i]=0;const a=[i];for(let w=0;w<a.length;w++){const y=a[w];for(const S of[y-Ye,y+Ye,y-1,y+1])!r[S]||Math.abs(y%Ye-S%Ye)>1||(r[S]=0,a.push(S))}const s=Vf(a);if(!s)continue;const{c:f,s:c,w:o,d:l,u,v:h}=s,d=(w,y)=>[(u+w)*f-(h+y)*c,(u+w)*c+(h+y)*f];let p=0,m=0;for(const w of[-1,1])for(const y of[!0,!1]){let S=0,z=0;for(let M=-5;M<=5;M++){const k=U=>y?g(w*(o/2+U),l*M/13):g(o*M/13,w*(l/2+U)),C=k(-2),P=k(2);C-P>30&&S++,P<90&&C-P>55&&z++}S>=8&&p++,z>=7&&m++}if(p<3||!m)continue;const v=(w,y)=>{const[S,z]=d(w,y);return[t[0]+S-Ye/2,t[1]+Ye/2-z]},b=(o-1)/2,x=(l-1)/2;n.push({area:a.length,points:[v(-b,-x),v(b,-x),v(b,x),v(-b,x)],c:f,s:c,l:b,h:x,centre:v(0,0)})}return n}function Wf(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:a,points:s,c:f,s:c,l:o,h:l,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*l<180||!t.buildings.some(m=>m.industrial===!0&&m.points?.length&&Te(m,[u,h],!0)<6400))continue;const d=([m,v])=>[(m-u)*f-(v-h)*c,(m-u)*c+(v-h)*f];if(i.some(m=>m.points?.length&&Sn(m.points.map(d),o*2,l*2))||(t.full?.roads||t.roads).some(m=>{const v=uo(m)+.5;return m.points.some((b,x)=>x&&So(d(m.points[x-1]),d(b),o+v,l+v))}))continue;const g=sr(s,[],a);if(g<=3)continue;const p={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:g,floors:1};if(n.push(p),i.push(p),n.length===3)break}return n}function Of(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=Ye;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:c}=e;i.drawImage(e.texture.image,a-r[0]+Ye/2,r[1]-s+Ye/2,f-a,s-c);const o=Tf(i.getImageData(0,0,Ye,Ye).data,r);return Wf(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function is(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(xt(e.points))/2}}function Hf(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(is),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=is(i);if(!(a.area>0))continue;let s=null;for(const f of r){if(i.floors!==f.block.floors||i.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const c=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(c<.65*o))try{const u=Gn.intersection([i.points],[f.block.points]).reduce((h,[d,...g])=>h+Math.abs(xt(d))/2-g.reduce((p,m)=>p+Math.abs(xt(m))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(s){s=null;break}s=f.block}catch{s=null;break}}s&&t(s)&&n.add(i)}return n}function li(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],g=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((g[0]-h)*(p[0]-h)+(g[1]-d)*(p[1]-d))>f*a[u]*a[(u+3)%4])return null}const c=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,l=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:c,rise:Math.min(o,r*(t>=9?.3:.28),a[c]*l)}}function rs(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[c,o]=e[a];f>r!=o>r&&t<(c-s)*(r-f)/(o-f)+s&&(n=!n)}return n}function Gf({points:e,holes:t=[]},r){let n=1/0,i=-1/0,a=1/0,s=-1/0;for(const[w,y]of e)n=Math.min(n,w),i=Math.max(i,w),a=Math.min(a,y),s=Math.max(s,y);let f=0,c=0,o=0,l=0,u=0,h=0,d=0,g=0,p=0,m=0,v=0,b=0,x;for(let w=1;w<8;w++)for(let y=1;y<8;y++){const S=n+(i-n)*w/8,z=a+(s-a)*y/8;if(!rs(e,S,z)||t.some(j=>rs(j,S,z)))continue;u++;const M=w>=3&&w<=5&&y>=3&&y<=5;M&&h++;const k=r(S,z);if(!k)continue;const[C,P,U]=k;if(!(Math.max(C,P,U)<38)){if(P>C*1.2&&P>U*1.2){M&&d++,g++,p+=C,m+=P,v+=U,b+=C*C+P*P+U*U,ArrayBuffer.isView(k)&&(x??=new Map,x.has(k.buffer)||x.set(k.buffer,new Set),x.get(k.buffer).add(k.byteOffset));continue}c+=C,o+=P,l+=U,f++}}if(g>=16&&g>=.82*u&&h>=4&&d>=.75*h&&(!x||[...x.values()].some(w=>w.size>=12))){const w=p/g,y=m/g,S=v/g;if(b/g-w*w-y*y-S*S<=432)return new De().setRGB(w/255,y/255,S/255,"srgb")}return f<5?null:new De().setRGB(c/(255*f),o/(255*f),l/(255*f),"srgb")}function ls(e){if(!e)return null;try{return qf(e)}catch{return null}}function qf({texture:e,west:t,east:r,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(c,o)=>{const l=Math.floor((c-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function Xf(e,t){let r;if(t){const n=ls(t.near),i=ls(t.far);(n||i)&&(r=(a,s)=>n?.(a,s)??i?.(a,s))}for(const n of e){if(n.far)continue;const i=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:s,end:f,original:c}=a.roof,o=r&&Gf(s,r),l=o?c.clone().lerp(o,.87):c;for(let u=a.start;u<f;u++)i.setXYZ(u,l.r,l.g,l.b)}i.needsUpdate=!0}}function Yf([e,t,r,n],i,a,s){const f=(g,p)=>Math.hypot(p[0]-g[0],p[2]-g[2]),c=(f(e,t)+f(n,r))/2,o=Math.min(8,Math.max(1,Math.round(c/7))),l=Math.max(1,Math.round((f(e,n)+f(t,r))/3)),u=8,h=(g,p,m,v,b)=>[g[0]+m*(p[0]-g[0]),g[1]+v,g[2]+m*(p[2]-g[2]),b,m*o,-3,g[6]],d=[];for(let g=0;g<o;g++){const p=(g+.5)/o,m=h(e,t,p,0,0),v=h(n,r,p,0,l);let b,x;for(let w=0;w<=u;w++){const y=(g+w/u)/o,S=i*(1-(2*w/u-1)**2),z=h(e,t,y,S,0),M=h(n,r,y,S,l);w&&(a(b,z,M,x),d.push([b,m,z],[x,M,v])),b=z,x=M}}s(d)}function Kf(e,t,r,n){const i=[],a=new Set;if(!t?.length)return a;for(const s of e){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const c=li(f,ze.greenhouse,s.height,!0);if(!c)continue;const[o,l]=f[c.i],[u,h]=f[(c.i+1)%4],[d,g]=f[(c.i+3)%4],[p,m]=f[(c.i+2)%4],v=(Math.hypot(u-o,h-l)+Math.hypot(p-d,m-g))/2,b=(d-o+p-u)/2,x=(g-l+m-h)/2,w=Math.hypot(b,x);if(v<4||v>10||w<16||w<2.8*v||r?.some(z=>f.some(M=>Te(z,M,!0)===0))||Os(s,s.height,t)!==ze.barn)continue;const[y,S]=f.reduce(([z,M],[k,C])=>[z+k/4,M+C/4],[0,0]);i.push({block:s,cx:y,cy:S,w:v,l:w,dx:b/w,dy:x/w})}for(const s of i){let f,c;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const l=o.cx-s.cx,u=o.cy-s.cy,h=l*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(l*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:c=o)}if(f&&c)for(const o of[f,s,c])a.add(o.block)}return a}function $f(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),s=e[i],f=s[0]-a[0],c=s[1]-a[1],o=Math.hypot(f,c);if(o<3)continue;const l=-c/o,u=f/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,g=p=>{p<r&&(r=p,n={a,b:s,i,x:h,z:d,nx:l,nz:u,width:o})};g(200-Math.min(o,100));for(const[p,m,v,b,x]of t){if(Math.abs(h-p)>80+Math.abs(v)||Math.abs(d-m)>80+Math.abs(b))continue;const w=Math.min(1,Math.max(0,((h-p)*v+(d-m)*b)*x)),y=p+w*v-h,S=m+w*b-d,z=Math.hypot(y,S),M=(l*y+u*S)/z;z<70&&M>.45&&g(z+14*(1-M)-Math.min(20,o)*.28)}}return n}function Zf(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[s,f]=i[a-1],c=i[a][0]-s,o=i[a][1]-f,l=c*c+o*o;if(l>.01&&r.push([s,f,c,o,1/l]),r.length>=1200)return r}}return r}const ct=[255,255,255],eo=[32,34,39],cs=[102,46,145],Jf=[155,203,58],cn=[11,66,130],Wt=[255,194,23],Qf=[0,109,86],Xo=[203,39,47],eu=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,ct,cs,1.05,[[0,.16,cs],[.84,.16,Jf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],ct,1.02,[[0,.1,cn],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,ct,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Qf],[.67,.26,Xo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,eo,Wt,1,[[.89,.11,Wt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Wt,cn,1.08,[[0,.15,cn],[.85,.15,cn]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Xo,ct,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Wt,ct,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,cn,ct,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,eo,Wt,1,[[.86,.14,Wt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],ct,1,[[.88,.12,Xo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,eo,Wt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,eo,ct,1.08,[[.93,.07,Wt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],ct,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],ct,1.12,[[0,.12,Wt]],"left"],["bank",/^신한은행/,[18,75,173],ct,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],ct,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],ct,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,ct,cn,1,[[0,.085,cn]],"center"]],fs=e=>"rgb("+e.join(",")+")";function tu(e,t){for(const[r,n,i,a,s,f,c]of eu){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const l=e.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:i,letter:a,height:s,stripes:f,layout:c}}}function nu(e,t,r,n){const{title:i,branch:a,board:s,letter:f,stripes:c,layout:o}=t,l=(p,m,v,b,x)=>{e.fillStyle=fs(p),e.fillRect(m,v,b,x)};l(s,0,0,r,n);for(const[p,m,v]of c)l(v,0,n*p,r,n*m);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,g=u?r*.08:a?r*.36:r*.5;h&&l(ct,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=fs(f),e.fillText(i,g,n*.51,r*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,r*.89,n*.54,r*.245))}function us(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function ou({a:e,b:t,nx:r,nz:n,height:i,levels:a,base:s=0,owner:f,shops:c,project:o},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const g of c){const{name:p,kind:m,floor:v=1}=g;if(!Number.isInteger(v)||v<1||v>a||typeof p!="string"||!p.trim())continue;d.has(v)||d.set(v,new Map);let b=1/0;if(o&&g.point?.every(Number.isFinite)){const[x,w]=o(g.point);b=(x-e[0])*n-(w-e[1])*r}d.get(v).set(p,{name:p,kind:m,along:b})}for(const[g,p]of d){const m=g>1,v=.86*u/p.size;let b=0;const x=[...p.values()];o&&x.sort((w,y)=>w.along-y.along||w.name.localeCompare(y.name,"ko"));for(const{name:w,kind:y}of x){const S=m?null:tu(w,y),z=m?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,S?.height??.28*h)),M=s+(m?(g-.46)*h:Math.min(h-.19-z/2,.81*h)),k=.07+.86*(b+++.5)/p.size;l.push({profile:S,owner:f,name:w,kind:y,glass:m,nx:r,nz:n,y:M,h:z,w:v*.96,x:e[0]+(t[0]-e[0])*k+r*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function au(e,{profile:t,name:r,kind:n,glass:i,w:a,h:s},f,c,o,l){if(e.save(),e.translate(f,c),e.scale(o/a,l/s),t){nu(e,t,a,s),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(e.fillStyle=us(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=us(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,d,s/2,h)),e.fillText(r,d,s/2,h),e.restore()}const to=()=>{};function su(e,t){if(!globalThis.document||!t?.length)return to;const r=[];for(const x of t)x.shops?.length&&ou(x,r);if(!r.length)return to;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/i),s=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return to;n.width=i*s,n.height=a*f;const c=n.getContext("2d");if(!c)return to;c.textAlign="center",c.textBaseline="middle";const o=[],l=[],u=[];r.forEach((x,w)=>{const{x:y,y:S,z,nx:M,nz:k,w:C,h:P}=x,U=w%i*s+3,j=Math.floor(w/i)*f+3;au(c,x,U,j,s-6,f-6);for(const[B,_]of[[0,0],[1,0],[1,1],[0,1]]){const W=(B-.5)*C;o.push(y+k*W,S+(_-.5)*P,z-M*W),l.push((U+(e.scale.x<0?1-B:B)*(s-6))/n.width,1-(j+(1-_)*(f-6))/n.height)}const F=w*4;u.push(F,F+1,F+2,F,F+2,F+3)});const h=new bt;h.setAttribute("position",new et(o,3)),h.setAttribute("uv",new et(l,2)),h.setIndex(u);const d=new zo(n);d.colorSpace=Co,d.anisotropy=4;const g=new ga({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new pt(h,g);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let m=!1;function v(){if(m)return;let x=0;const w=h.index;for(let y=0;y<r.length;y++)r[y].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(y*6,y*6+6),x),x+=6);w.needsUpdate=!0,h.setDrawRange(0,x),p.visible=x>0}v();function b(){m||(m=!0,e.remove(p),h.dispose(),g.dispose(),d.dispose())}return b.sync=v,b}function iu(e,t,r,n,i,a,s){const f=i-r,c=s-n;let[o,l]=e.at(-1);for(const[u,h]of e){const d=u-o,g=h-l,p=f*g-c*d;if(Math.abs(p)>1e-8){const m=((o-r)*g-(l-n)*d)/p;if(m>0&&m<1&&1.2+m*(a-1.2)<t+.25){const v=((o-r)*c-(l-n)*f)/p;if(v>=0&&v<=1)return!0}}o=u,l=h}return!1}function hs({mesh:e,parts:t},r,n,i,a,s){let f=!1,c=0;for(const h of t){const d=s||!r.some(([g,p])=>h.rings.some(m=>iu(m,h.H,g,p,n,i,a)));d&&c++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=c>0,!c)return!0;const o=e.geometry;if(c===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new jn(d,1).setUsage(Ji))}const l=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)l.array[u++]=d;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const ds=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function ru(e){const t=new Map,r=[];function n(i,a,s){const f=i,c=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),l=a==="raemian2021"?384:128;o.width=c?l:512,o.height=c?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),c&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new zo(o);d.colorSpace=Co,d.anisotropy=4;const g=new ga({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,g),ds.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const m=a==="ipark2021"?500/p.naturalWidth:1.14,v=p.naturalWidth*m,b=p.naturalHeight*m;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-v/2,-b/2,v,b),c){const x=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";g.customProgramCacheKey=()=>x,g.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)},g.needsUpdate=!0}g.userData.mark=a,d.needsUpdate=!0,e?.()},p.src=ds.get(a),g.addEventListener("dispose",()=>{p.onload=null})}return g}return{add(i,a,s,f,c,o,l,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,l);if(yo(d)<6)return;const g=h?.mark,p=n(s,g,h?.inverse);if(!p)return;const m=g==="ipark2021"?4:g==="raemian2021"?.75:.25,v=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),x=Math.min(d*(2-2*v-.09),m===4?2.3:g?7.6:9.6,(u-b-.55)*2/m);if(x<=0)return;const w=new pt(new zn(x,x*m),p);w.name="단지 외벽 · "+s,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+o*v-l*.07/d,b+(a.base||0),c+l*v+o*.07/d),w.rotation.y=-Math.atan2(l,o),w.scale.x=-1,r.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:s}of r)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const lu=900,no=.72,ps=12;function cu(e){const t=e.length,r=e.map(([f,c],o)=>{const[l,u]=e[(o+1)%t],h=Math.hypot(l-f,u-c);return{x:f,z:c,l:h,dx:(l-f)/h,dz:(u-c)/h}});let n=1/0,i=1;const a=[];for(let f=0;f<t;f++){const c=r.at(f-1),o=r[f],l=1+c.dx*o.dx+c.dz*o.dz;if(l<.22)return null;const u=(c.dz+o.dz)/l,h=-(c.dx+o.dx)/l;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const d of r){if(d===c||d===o)continue;const g=o.x-d.x,p=o.z-d.z,m=Math.max(0,Math.min(d.l,g*d.dx+p*d.dz));n=Math.min(n,Math.hypot(g-m*d.dx,p-m*d.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:r,inner:a.map(([f,c],o)=>[r[o].x+s*f,r[o].z+s*c])}:null}function fu(e){const t=e.reduce((s,f)=>s+f.x,0)/e.length,r=e.reduce((s,f)=>s+f.z,0)/e.length;let n=null,i=-1/0;function a(s,f){let c=!1,o=1/0;for(const u of e){const h=s-u.x,d=f-u.z,g=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-g*u.dx,d-g*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(c=!c)}const l=Math.min(o,6)-.06*Math.hypot(s-t,f-r);c&&o>4.16&&l>i+1e-6&&(i=l,n=[s,f])}a(t,r);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function uu({ring:e,H:t,U:r,V:n,shell:i,roof:a,quad:s,budget:f}){const c=e.length,o=2*c;if(c>36||o>f)return null;const l=cu(e);if(!l)return null;const{inner:u,edges:h}=l,d=a.clone().multiplyScalar(.52),g=i.clone().multiplyScalar(1.09),p=([M,k])=>{const C=M-e[0][0],P=k-e[0][1];return[M,t+no,k,(C*r+P*n)/4,(-C*n+P*r)/4,-1]},m=([M,k],C)=>[M,t+C,k];for(let M=0,k=c-1;M<c;k=M++)s(p(e[k]),p(e[M]),p(u[M]),p(u[k]),g),s(m(u[M],0),m(u[k],0),m(u[k],no),m(u[M],no),d);const v={rise:no,quads:o};if(t<24||f-o<ps)return v;const b=fu(h);if(!b)return v;const x=(M,k,C,P=!1)=>[b[0]+M*r-k*n,t+C,b[1]+M*n+k*r,M/3,k/3,P?-1:0],w=(M,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([P,U])=>x(P*(2.45+k),U*(1.65+k),M,C)),y=w(.035,0),S=w(1.93,0),z=w(2.12,.09);s(...w(.035,.29),d);for(let M=0,k=3;M<4;k=M++)s(y[k],y[M],S[M],S[k],i),s(S[k],S[M],z[M],z[k],d);s(...w(2.12,.09,!0),g);for(const M of[-1.68,1.68])s(x(-1.5,M,.93),x(-.1,M,.93),x(-.1,M,1.52),x(-1.5,M,1.52),d);return v.quads+=ps,v}const ci=new Set(["trunk","primary","secondary","tertiary"]),hu=new Set(["minor","residential","unclassified","service"]),du=new Set(["minor","residential","unclassified"]),pu=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),mu=new Set(["school","university","college","kindergarten","civic","government","public"]),gu=new Set(["school","kindergarten","hospital","civic"]),vu=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,Po=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Gt=e=>!!e&&e!=="no"&&e!=="0",Uo=e=>Gt(e.bridge)||Gt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function xu(e){const t=ci.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Gt(e.motorroad);return(t||hu.has(e.roadClass))&&!Gt(e.ramp)&&!Gt(e.motorroad)&&!Uo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ms(e){return!e?.roadClass||Gt(e.ramp)||Gt(e.motorroad)||Uo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!ci.has(e.roadClass)&&!du.has(e.roadClass)?!1:Zs(e).centerline}function bu(e){return pu.has(e?.roadClass)&&!Gt(e.ramp)&&!Gt(e.motorroad)&&!Uo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function yu(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||Uo(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(Po))return;const n=r.map(t),[i,a]=n[0],[s,f]=n.at(-1),c=Math.hypot(s-i,f-a);if(!Number.isFinite(c)||c<2||c>74)return;const o=(s-i)/c,l=(f-a)/c;let u=0;for(const[h,d]of n){const g=(h-i)*o+(d-a)*l;if(g<u-.06||Math.abs((h-i)*l-(d-a)*o)>.62)return;u=g}return{x:i,z:a,dx:o,dz:l,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function da(e,t,r=xu){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(Po))continue;const a=i.points.map(t),s=i.width/2,f=Ys(a,s+.45),c=[];let o=0;for(let l=1;l<a.length;l++){const[u,h]=a[l-1],[d,g]=a[l],p=Math.hypot(d-u,g-h);if(!Number.isFinite(p)||p<.01)continue;const m=(d-u)/p,v=(g-h)/p,b={x:u,z:h,dx:m,dz:v,len:p,start:o,r:s,line:i,edges:c,p:f[l-1],q:f[l]};c.push(b),n.push(b),o+=p}}return n}function wu(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,s=e.z-n.z,f=(s*e.dx-a*e.dz)/i;if(f<-.001||f>n.len+.001)continue;const c=(s*n.dx-a*n.dz)/i,o=c*Math.abs(i),l=(e.length-c)*Math.abs(i);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(r.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(i>0?o:l)-.12),g=Math.min(h,(i>0?l:o)-.12);g-d<2||r.push({e:n,at:u,s:c,lo:d,hi:g,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function fi(e,{e:t,at:r,lo:n,hi:i,skew:a},s,f,c){const o=Math.min(e.half,t.r*.88),l=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,d=e.kind===1?0:.245*h,g=[];let p=1/0,m=-1/0;for(let v=0;v<u;v++){const b=n+v*h+d,x=n+(v+1)*h-d,w=r+(b+x)*a*.5,y=e.kind===1?(x-b)*a*.5:0;for(const[S,z]of l){const M=w+S,k=w+z,C=M-Math.abs(y),P=k+Math.abs(y);if(p=Math.min(p,C),m=Math.max(m,P),C<0||P>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=P)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||g.length>=c)return;const j=(B,_)=>{const W=Math.min(1,Math.max(0,(B-U.start)/U.len)),D=(U.p?.[0]??U.dz)*(1-W)+(U.q?.[0]??U.dz)*W,E=(U.p?.[1]??-U.dx)*(1-W)+(U.q?.[1]??-U.dx)*W;return[U.x+U.dx*U.len*W+_*D,.132,U.z+U.dz*U.len*W+_*E]},F=[j(M+y,x),j(M-y,b),j(k-y,b),j(k+y,x)];if(![0,2].some(B=>F.every(_=>_[B]>(B===0?s:f)/2+.35)||F.every(_=>_[B]<-(B===0?s:f)/2-.35)))return;g.push(F)}}}return g.length?{pieces:g,start:p,end:m}:null}function Yo(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function gs(e,t){if(!Array.isArray(e)||e.length<3||!e.every(Po))return null;let r=0,n=0;for(const i of e){const[a,s]=t(i);r+=a,n+=s}return[r/e.length,n/e.length]}function Mu(e,t,r,n,i,a,s,f,c){const o=da(e,t,ms);if(!o.length||s.length>=f)return;const l=da(e,t,bu),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,x,w){if(s.length>=f||x<2.4||x>b.total-2.4)return!1;const y=i.get(b.line)||[];if(y.some(([Y,H])=>x>Y-w&&x<H+w))return!1;const S=b.edges.find(Y=>x>=Y.start&&x<=Y.start+Y.len);if(!S||S.r<2.75)return!1;const z=x-S.start,M=S.x+S.dx*z,k=S.z+S.dz*z;if(c.some(Y=>{const H=Math.hypot(Y[0]-M,Y[1]-k),te=Y.length>=4?Math.abs(Y[2]*S.dx+Y[3]*S.dz)>.7:!0;return H<(te?10.5:4.8)}))return!1;const C=-S.dz,P=S.dx,U=S.r+1.2,j=M-C*U,F=k-P*U,B=M+C*U,_=k+P*U;if(So([j,F],[B,_],r/2+.45,n/2+.45))return!1;for(const Y of l){if(Y.line===b.line)continue;const H=(Y.r+1.05)**2;if(Yo(Y,M,k)<H||Yo(Y,M-C*(S.r*.7),k-P*(S.r*.7))<H||Yo(Y,M+C*(S.r*.7),k+P*(S.r*.7))<H)return!1}const W={x:j,z:F,dx:C,dz:P,length:U*2,kind:2,half:1.65},D=S.r-.42;if(D*2<2)return!1;const E={e:S,at:x,s:U,lo:-D,hi:D,skew:0},T=fi(W,E,r,n,f-s.length);return!T||y.some(([Y,H])=>Y<T.end+.1&&H>T.start-.1)?!1:(y.push([T.start-.1,T.end+.1]),i.set(b.line,y),c.push([M,k,S.dx,S.dz]),a&&Ls(a,W,E),s.push(...T.pieces),!0)}function g(b,x,w){let y=1/0,S=0;for(const z of b.edges){const M=Math.max(0,Math.min(z.len,(x-z.x)*z.dx+(w-z.z)*z.dz)),k=(z.x+z.dx*M-x)**2+(z.z+z.dz*M-w)**2;k<y&&(y=k,S=z.start+M)}return{dist:Math.sqrt(y),station:S}}const p=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!mu.has(b?.building))continue;const x=gs(b.points,t);x&&p.push(x)}for(const b of e.places||[])Po(b?.point)&&(b.category?gu.has(b.category):vu.test(String(b.name||"").trim()))&&p.push(t(b.point));p.sort((b,x)=>b[0]*b[0]+b[1]*b[1]-x[0]*x[0]-x[1]*x[1]);for(const[b,x]of p){if(s.length>=f)break;let w=null,y=null;for(const S of h){const z=g(S,b,x);z.dist<=48&&(!y||z.dist<y.dist)&&(w=S,y=z)}if(w){for(const S of[0,-5.5,5.5,-11,11])if(d(w,y.station+S,26))break}}const m=[];for(const b of h)for(const x of b.edges)for(const w of l){if(w.line===b.line||!ms(w.line))continue;const y=x.dx*w.dz-x.dz*w.dx,S=Math.abs(y);if(S<.34)continue;const z=w.x-x.x,M=w.z-x.z,k=(z*w.dz-M*w.dx)/y,C=(z*x.dz-M*x.dx)/y;if(k<-w.r*.85||k>x.len+w.r*.85||C<-x.r*.85||C>w.len+x.r*.85)continue;const P=x.start+Math.max(0,Math.min(x.len,k)),U=x.x+x.dx*Math.max(0,Math.min(x.len,k)),j=x.z+x.dz*Math.max(0,Math.min(x.len,k));if(m.some(T=>T.chain===b&&Math.abs(T.at-P)<22))continue;const F=Math.abs(x.dx*w.dx+x.dz*w.dz),B=(w.r+x.r*F)/S+3.4,_=w.start+C,W=w.edges.at(-1).start+w.edges.at(-1).len-_,D=_>x.r+8&&W>x.r+8&&w.edges.every(T=>T.start+T.len<=_-x.r-8||T.start>=_+x.r+8||w.dx*T.dx+w.dz*T.dz>.995),E=x.r>=4.25&&w.r>=3.75&&P>B+8&&b.total-P>B+8&&D;m.push({chain:b,at:P,ix:U,iz:j,setback:B,fourWay:E,d2:U*U+j*j})}m.sort((b,x)=>b.d2-x.d2);for(const b of m){if(s.length>=f)break;const x=[b.at-b.setback,b.at+b.setback].map(y=>{const S=b.chain.edges.find(k=>y>=k.start&&y<=k.start+k.len),z=S?S.x+S.dx*(y-S.start):b.ix,M=S?S.z+S.dz*(y-S.start):b.iz;return{st:y,d2:z*z+M*M}}).sort((y,S)=>y.d2-S.d2);let w=0;for(const{st:y}of x)if(d(b.chain,y,24)&&(w++,!b.fourWay||w>=2))break}const v=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const x=gs(b.points,t);x&&h.some(w=>g(w,x[0],x[1]).dist<=45)&&v.push(x)}if(v.length>=5){const b=new Uint8Array(v.length),x=[];for(let w=0;w<v.length;w++){if(b[w])continue;const y=[v[w]];b[w]=1;for(let S=w+1;S<v.length;S++)!b[S]&&Math.hypot(v[S][0]-v[w][0],v[S][1]-v[w][1])<=38&&(b[S]=1,y.push(v[S]));if(y.length>=5){const S=y.reduce((M,k)=>M+k[0],0)/y.length,z=y.reduce((M,k)=>M+k[1],0)/y.length;x.push([S,z])}}x.sort((w,y)=>w[0]*w[0]+w[1]*w[1]-y[0]*y[0]-y[1]*y[1]);for(const[w,y]of x){if(s.length>=f)break;let S=null,z=null;for(const M of h){const k=g(M,w,y);k.dist<=45&&(!z||k.dist<z.dist)&&(S=M,z=k)}if(S){for(const M of[0,-6,6,-12,12])if(d(S,z.station+M,38))break}}}}function ku(e,t,r,n,i=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],c=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=da(e,t);if(l.length){let u=18e4;const h=new Map;for(const g of e.crossings){const p=yu(g,t);if(!p)continue;const m=p.x+p.dx*p.length,v=p.z+p.dz*p.length;if(So([p.x,p.z],[m,v],r/2+.35,n/2+.35))continue;const b=[p.x.toFixed(3)+","+p.z.toFixed(3),m.toFixed(3)+","+v.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+m,p.z+v)/2,h.set(b,p))}const d=[...h.values()].sort((g,p)=>g.distance-p.distance||p.kind-g.kind);for(const g of d.slice(0,192)){if((u-=l.length)<0||f.length>=s)break;for(const p of wu(g,l)){const m=p.e.line,v=c.get(m)||[];if((u-=p.e.edges.length*(g.kind===1?2:Math.ceil(p.e.r*2.3)*(g.kind===3?2:1)))<0)break;const b=fi(g,p,r,n,s-f.length);if(!b||v.some(([w,y])=>w<b.end+.1&&y>b.start-.1))continue;v.push([b.start-.1,b.end+.1]),c.set(m,v);const x=p.at-p.e.start;o.push([p.e.x+p.e.dx*x,p.e.z+p.e.dz*x,p.e.dx,p.e.dz]),a&&Ls(a,g,p),f.push(...b.pieces)}}}}Mu(e,t,r,n,c,a,f,s,o);for(const[l,u]of c)i.set(l,[...i.get(l)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const Su=new De(5398890),zu=new De(12502728),Ko=new De(3752776),oo=.12,bn=.24,ao=.31;function Cu(e,t,r,n,i,a=Su){const s=[];for(const[h,d]of e){const g=s.at(-1);if(!g){s.push({x:h,z:d,along:0});continue}const p=h-g.x,m=d-g.z,v=Math.hypot(p,m);v<.01||(g.n=[m/v,-p/v],s.push({x:h,z:d,along:g.along+v}))}if(s.length<2)return;const f=s.at(-1).along,c=Math.min(1.5,f/3),o=[],l=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],g=s[h-1]?.n||d.n,p=d.n||g,m=g[0]*p[0]+g[1]*p[1];d.nx=m<-.5?p[0]:(g[0]+p[0])/(1+m),d.nz=m<-.5?p[1]:(g[1]+p[1])/(1+m),o.push([d.x-d.nx*t,d.z-d.nz*t]),l.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:o.concat(l.reverse()),H:bn});for(let h=1;h<s.length;h++){const d=s[h-1],g=s[h],p=g.along-d.along,m=(b,x,w,y=0,S=0)=>{const z=(b-d.along)/p,M=Math.max(0,Math.min(1,b/c,(f-b)/c));return[d.x+(g.x-d.x)*z+x*(d.nx+(g.nx-d.nx)*z),w===0?0:oo+(w-oo)*M,d.z+(g.z-d.z)*z+x*(d.nz+(g.nz-d.nz)*z),x,b,y,S]},v=b=>n(m(b,-u,oo),m(b,u,oo),m(b,u,0),m(b,-u,0),Ko);h===1&&v(0),h===s.length-1&&v(f);for(const[b,x,w]of Xs(r,d.along,p)){let y=d.along+b*p;const S=d.along+x*p;for(const z of[c,f-c,S])if(!(z<=y||z>S)){n(m(y,t,bn,t,w),m(y,-t,bn,t,w),m(z,-t,bn,t,w),m(z,t,bn,t,w),a);for(const M of[-1,1]){const k=(C,P,U,j,F)=>n(m(y,C*M,P),m(z,C*M,P),m(z,U*M,j),m(y,U*M,j),F);k(t,bn,t+.12,ao,Ko),k(t+.12,ao,u,ao,zu),k(u,ao,u,0,Ko)}y=z}}}}const Au=`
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
`;function ju(){const e=new un({side:en}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Au)},e}function vs(e,t,r){if(!e.length)return null;const n=[],i=[];let a=0,s=0;function f(h,d,g){for(const p of[h,d,g])n.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function c(h,d,g,p){f(h,d,g),f(g,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:g,kind:p,height:m,agri:v,stone:b,residential:x,dropA:w,dropB:y,side:S,normalA:z,normalB:M,bands:k,backLimit:C}of e){let ue=function(q,ae,O,ne,G,Se){const ye=Ue=>[[-O,ne],[-O,G],[O,G],[O,ne]].map(([Ie,Fe])=>{const Pe=ie(Ue,Ie,Fe);return Pe[6]=Se,Pe}),Be=ye(q),Me=ye(ae);for(let Ue=0;Ue<4;Ue++){const Ie=(Ue+1)%4;c(Be[Ue],Be[Ie],Me[Ie],Me[Ue])}c(...Be),c(...Me.reverse())},re=function(q){E?E!==2&&c(...q):(c(q[0],q[1],q[3],q[6]),f(q[1],q[2],q[3]),c(q[3],q[4],q[5],q[6]))};const[P,U]=t(h),[j,F]=t(d),B=Math.hypot(j-P,F-U),_=(j-P)/B,W=(F-U)/B,D=g*.5,E=p==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],T=E===2?v?-(m??1.5):m??1.31:D,Y=q=>{if(!q)return[-W,_];const ae=t(q);return[ae[0]-o[0],ae[1]-o[1]]},H=Y(z),te=Y(M),ie=(q,ae,O)=>{const ne=q/B,G=H[0]*(1-ne)+te[0]*ne,Se=H[1]*(1-ne)+te[1]*ne;return[P+_*q+G*ae,O,U+W*q+Se*ae,q,E?O:ae*S,T,E]};if(E?s+=B:a+=B,p==="guardrail"){const q=Math.max(1,Math.ceil(B/5));for(let ae=0;ae<q;ae++)ue(B*ae/q,B*(ae+1)/q,.065,.45,.77,7);for(let ae=.2;ae<B;ae+=2.5)ue(Math.max(0,ae-.065),Math.min(B,ae+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const q=m??2,ae=r?Math.min(1.65,Math.max(1.05,q*.45)):q,O=r?-1.25:-.45,ne=Math.max(1,Math.ceil(B/4));for(let G=0;G<ne;G++){const Se=B*G/ne,ye=B*(G+1)/ne;if(b){ue(Se,ye,.24,O,ae,10);continue}ue(Se,ye,.15,O,ae,8),ue(Se,ye,.175,ae,ae+.08,9)}continue}if(p==="block"){const q=m??1.18;if(ue(0,B,.105,0,q,4),ue(0,B,.125,q,q+.06,6),q>=1.3&&B>=2.4){const ae=Math.max(1,Math.round(B/3.2));for(let O=0;O<=ae;O++){const ne=.18+(B-.36)*O/ae;ue(ne-.16,ne+.16,.16,0,q+.12,5),ue(ne-.19,ne+.19,.19,q+.12,q+.18,6)}}continue}if(x){const q=p==="hedge",ae=m!=null?m-.085:q?1.1:p==="wall"?1.44:1.03;if(ue(0,B,q?.23:.135,0,ae,4),ue(0,B,q?.27:.175,ae,ae+.085,6),m==null&&B>=.5){const O=Math.max(1,Math.round((B-.5)/4.2));for(let ne=0;ne<=O;ne++){const G=.25+(B-.5)*ne/O;if(ne&&B<1.05)break;ue(G-.206,G+.206,.206,0,ae+.24,5),ue(G-.245,G+.245,.245,ae+.24,ae+.34,6)}}if(!q)continue}const ve=k?.length?nl(k,B):null,be=q=>{const ae=p==="hedge",O=p==="fence",ne=Math.min(1,w?q:1,y?B-q:1);if(!E){const Me=ve?.depth(q)??0,Ue=C??D,Ie=Math.min(ne,1-Me),Fe=.126+.144*Ie,Pe=[ie(q,(-D-.15)*S,.06),ie(q,(-D-.15)*S,Fe-.022),ie(q,(-D-.127)*S,Fe),ie(q,(-D-.025)*S,Fe),ie(q,-D*S,.126+.124*Ie),ie(q,Ue*S,.126+.124*ne),ie(q,Ue*S,.06)];if(Me)for(const Qe of Pe)Qe[6]=-Me;return Pe}const G=ae?(x?1.49:.94)+.055*Math.sin((P+U+q)*1.7):m??1.31,Se=ae?(x?.22:D)*(.81+.07*Math.sin(P+3*q+U)):D;if(O)return[ie(q,0,0),ie(q,0,G)];const ye=x?1.185:0,Be=x?.2:D;return[ie(q,-Be,ye),ie(q,-Se,G),ie(q,Se,G),ie(q,Be,ye)]},se=[0];if(p==="hedge")for(let q=1.6;q<B-.25;q+=1.6)se.push(q);if(!E){const q=Math.min(1,B/2);w&&se.push(q),y&&B-q>se.at(-1)&&se.push(B-q)}if(ve){se.push(...ve.rows),se.sort((q,ae)=>q-ae);for(let q=se.length-1;q>0;q--)se[q]-se[q-1]<.001&&se.splice(q,1)}se.push(B);let je=be(0);z||re(je);for(const q of se.slice(1)){const ae=be(q);for(let O=1;O<ae.length;O++)c(je[O-1],je[O],ae[O],ae[O-1]);je=ae}M||re(je)}const l=new bt;l.setAttribute("position",new et(n,3)),l.setAttribute("edge",new et(i,4)),r?Mo(l,r):l.computeVertexNormals();const u=new pt(l,ju());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function Pu(e,t,r,n,i,a){const s=e.flat(),f=new Map,c=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(d))return f.get(d);const g=s[u].map((v,b)=>(v+s[h][b])/2);let p=1/0;for(const v of e)p=Math.min(p,Zo(v,g,!0).min);const m=[...g,Math.sqrt(p)];return f.set(d,m),m}function l(u,h,d){for(const[g,p,m]of[u,h,d])n.push(g,r,p),i.push(.105,.109,.102),a.push(m)}for(const[u,h,d]of t){if(s.length>192){l([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const g=o(u,d),p=o(d,h),m=o(h,u);l(c(u),g,m),l(g,c(d),p),l(m,p,c(h)),l(g,p,m)}}function Uu(e,t){e.geometry.setAttribute("bankDistance",new et(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Zt=.06,xs={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Bu={beach:Zt+.001,estate:Zt-.02,field:Zt-.002,grass:Zt,park:Zt+.002,wood:Zt+.004,water:Zt+.006};function ko([e,t],r){let n=!1;for(let i=0,a=r.length-1;i<r.length;a=i++){const[s,f]=r[a],[c,o]=r[i];f>t!=o>t&&e<s+(c-s)*(t-f)/(o-f)&&(n=!n)}return n}function Mn([e,t],r,n,i=!0){for(let a=i?0:1,s=i?r.length-1:0;a<r.length;s=a++){const[f,c]=r[s],o=r[a][0]-f,l=r[a][1]-c,u=Math.max(0,Math.min(1,((e-f)*o+(t-c)*l)/(o*o+l*l||1)));if((e-f-o*u)**2+(t-c-l*u)**2<n*n)return!0}return!1}function so(e,{points:t,holes:r},n){return Mn(e,t,n)||ko(e,t)&&!r?.some(i=>i?.length>=3&&ko(e,i)&&!Mn(e,i,n))}function io(e,t,r,n,i,a){if(!r.length)return;const s=new bt;s.setAttribute("position",new et(r,3)),s.setAttribute("color",new et(n,3)),s.computeVertexNormals();const f=new va({vertexColors:!0,roughness:i,side:en}),c=new pt(s,f);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function Iu(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>jt(i,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Gn.union(...r.map(i=>i.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function ui([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Fu(e,t){const[r,n,i,a]=ui(e.rings),s=t.filter(({box:[f,c,o,l]})=>f<i&&c<a&&o>r&&l>n);if(!s.length)return[e];try{return Gn.difference(e.rings,...s.map(f=>f.rings)).map(([f,...c])=>jt({points:f,holes:c},o=>o,8192)).filter(Boolean)}catch{return[e]}}function Ru(e,t,r,n){const{rings:i}=e;if(!Sn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=r/2+.4,s=n/2+.4;try{return Gn.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([c,...o])=>jt({points:c,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Qt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Du(e,t,r=!1){const n=e.points.map(l=>l[0]),i=e.points.map(l=>l[1]),a=r&&e.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),c=Math.max(...i),o=[];for(let l=Math.floor(Math.min(...n)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=c;u+=a){const h=Math.round(l*487+u),d=[l+Qt(h)*2*s-s,u+Qt(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((l,u)=>Qt(l.seed+31)-Qt(u.seed+31));else if(e.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Qt(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function Eu({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:a,shore:s,level:f,continuous:c=!1}){const o=new An;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(O=>O?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return o;const u=O=>qt(O,r,n),h=[],d=[],g=[],p=[],m=[],v=[],b=[],x=[],w=[],y=[],S=[],z=[],M=[],k=[],C=r*Math.PI/180,P=Math.cos(C),U=Math.sin(C),j=[],F=(e.full?.land||e.land||[]).filter(O=>O.kind==="water"&&O.points?.length),B=Iu(e.land||[]).sort((O,ne)=>Te(O,n,!0)-Te(ne,n,!0)),_=(e.estates||[]).filter(O=>O.points.length<=512).sort((O,ne)=>Te(O,n,!0)-Te(ne,n,!0)).slice(0,20).map(O=>({...O,kind:"estate"})),W=(e.land||[]).filter(O=>O.kind==="field"&&O.points?.length).map(O=>jt(O,u,2048)).filter(Boolean).map(({rings:O})=>({rings:O,box:ui(O)}));for(const O of[...B,...(e.land||[]).filter(ne=>ne.kind!=="park"),..._]){if(s&&O.kind==="beach"||!Object.hasOwn(xs,O.kind)||!O.points?.length)continue;const ne=jt(O,u,2048);if(!ne)continue;const G=O.kind==="water"&&O.ocean===!0;let Se=Ru(ne,G?"ocean":O.kind,i,a);if(G&&b.push(O),c&&O.kind==="wood"&&e.coverGrid?.some(Ie=>O.points.every(([Fe,Pe])=>Fe>=Ie.west-.01&&Fe<=Ie.east+.01&&Pe>=Ie.south-.01&&Pe<=Ie.north+.01))){Se.length&&j.push(O);continue}if(O.kind==="wood"&&W.length&&(Se=Se.flatMap(Ie=>Fu(Ie,W))),!Se.length)continue;const ye=O.kind==="water",Be=new De(O.jimok==="답"?9672540:O.jimok==="과"?9279574:xs[O.kind]),Me=Bu[O.kind]+(O.kind==="field"&&O.jimok?.003:0),Ue=O.kind==="field"?O.rowNormal??Ps(O.points):null;for(const{rings:Ie,faces:Fe}of Se){if(ye&&O.channel){Pu(Ie,Fe,Me,z,M,k);continue}const Pe=Ie.flat();for(const[Qe,Ke,Ce]of Fe)for(const V of[Qe,Ce,Ke]){const[R,Z]=Pe[V];if(G){m.push(R,Me,Z),v.push(n[0]-P*R-U*Z,n[1]+U*R-P*Z);continue}if(O.kind==="beach"){g.push(R,Me,Z),p.push(Be.r,Be.g,Be.b);continue}if(!ye){const K=n[0]-P*R-U*Z,N=n[1]+U*R-P*Z;d.push(K,N,O.kind==="estate"?-1:Ue?O.jimok==="답"?3:O.jimok==="과"?4:2:O.kind==="wood"?1:0),h.push(Ue?K*Ue[0]+N*Ue[1]:0)}(ye?y:x).push(R,Me,Z),(ye?S:w).push(Be.r,Be.g,Be.b)}}(O.kind==="wood"||O.kind==="park"||O.kind==="estate")&&j.push(O)}for(const O of l)j.push(O);const D=()=>{io(o,"지도 녹지",x,w,.96);const O=o.getObjectByName("지도 녹지");return O&&O.geometry.setAttribute("cover",new et(d,3)),O&&O.geometry.setAttribute("rowPhase",new et(h,1)),ni(o,O)};if(io(o,"지도 수면",y,S,.34),io(o,"지도 수로",z,M,.56),z.length&&Uu(o.children.at(-1),k),g.length){io(o,"지도 해변",g,p,1);const O=o.children.at(-1).material;O.onBeforeCompile=ne=>{ne.vertexShader=`varying vec2 sandPoint;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ne.fragmentShader=`varying vec2 sandPoint;
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const O=new bt;O.setAttribute("position",new et(m,3)),O.setAttribute("uv",new et(v,2));const ne=new pt(O,ir(o,b,s));ne.name="지도 바다 · 해안선",ne.userData.siteBackdrop=ne.userData.__noGtao=!0,o.add(ne)}if(!j.length)return D(),o;const E=new Set,T=la(),Y=la(),H=e.full||e,te=t.map(O=>({points:[O.a,O.b],radius:O.width/2})),ie=(e.buildings||[]).filter(O=>O.residential&&O.sign&&O.height>=18),ue=[...H.buildings||[],...e.extra||[]],ve=(H.land||[]).filter(O=>O.points?.length),be=[...new Set([...ve,...e.land||[]])].filter(O=>O.kind==="field"&&O.points?.length);let se=0;const je=!!(c||l.length),re=je?220:96;let q=j.filter(O=>O.kind==="wood").length;for(const O of j){const ne=O.kind==="estate",G=O.kind==="park",Se=G?48:ne?96:re;let ye=Se;if(O.kind==="wood"&&(ye=E.size+Math.ceil((Se-E.size)/Math.max(1,q)),q--),!(E.size>=ye))for(const{p:Be,seed:Me}of Du(O,n,je)){if(E.size>=ye)break;const Ue=G?1.68+Qt(Me+2)*1.2:ne?1.72+Qt(Me+2)*1.28:1.8+Qt(Me+2)*1.55;if(ne){if(se>=48)break;if(!ie.some(Pe=>{const Qe=Te(Pe,Be,!0);return Qe>16&&Qe<361})||ve.some(Pe=>so(Be,Pe,Ue)))continue}if(E.has(Me)||!ko(Be,O.points)||Mn(Be,O.points,Ue)||O.holes?.some(Pe=>ko(Be,Pe)||Mn(Be,Pe,Ue))||be.some(Pe=>so(Be,Pe,Ue))||F.some(Pe=>so(Be,Pe,Ue))||ue.some(Pe=>so(Be,Pe,Ue))||te.some(Pe=>Mn(Be,Pe.points,Pe.radius+(ne?Ue:.4),!1))||H.roads?.some(Pe=>Mn(Be,Pe.points,Ue+(Pe.width||5)/2+.5,!1)))continue;const[Ie,Fe]=u(Be);if(!(Math.abs(Ie)<i/2+Ue+1&&Math.abs(Fe)<a/2+Ue+1)){if(E.add(Me),ne){se++;const[Pe,Qe]=Be,Ke=(Ce,V)=>{const R=Pe+V*Ue*Math.cos(Ce),Z=Qe+V*Ue*Math.sin(Ce),[K,N]=u([R,Z]);x.push(K,Zt-.008,N),w.push(.14,.21,.075),d.push(R,Z,-2-V),h.push(0)};for(let Ce=0;Ce<10;Ce++)Ke(0,0),Ke((Ce+1)*Math.PI/5,1),Ke(Ce*Math.PI/5,1)}El(G||c&&!ne?T:Y,Ie,Fe,Ue,Me,r*Math.PI/180,O.kind==="wood",f?.(Ie,Fe)??0)}}}const ae=D();return ca(o,"공원 조경 · 위치 추정",T,ae),ca(o,"수림 표현 · 위치 추정",Y,ae),o}const Lu=.076;function _u(e){let t=0,r=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const s=e[i][0]-e[a][0],f=e[i][1]-e[a][1],c=Math.hypot(s,f);if(c>t){t=c;const o=s<0||s===0&&f<0?-1:1;r=s*o/c,n=f*o/c}}return[r,n]}function pa(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,s),i=Math.max(i,s);return[t,r,n,i]}function Nu(e,t,r,n,i){const{rings:a}=e,[s,f,c,o]=pa(a[0]),l=[];if(t>0&&r>0&&Sn(a[0],t,r,a.slice(1))){const u=t/2+.4,h=r/2+.4;l.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);for(const u of i)u.r<=s||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);if(!l.length)return[e];try{return Gn.difference(a,...l).map(([h,...d])=>jt({points:h,holes:d},g=>g,2048)).filter(Boolean)}catch{return[e]}}const Vu=`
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
`;function Tu(){const e={value:0},t={value:0},r={value:0},n=new va({color:4671820,roughness:.95,side:en});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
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
      ${Vu}
    `)},n}function Wu({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(v=>Array.isArray(v?.points)&&v.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],f=[];for(const v of s){if(!v?.points?.length||v.size)continue;const b=jt(v,t,512);if(!b)continue;const[x,w,y,S]=pa(b.rings[0]);f.push({rings:b.rings,l:x-.2,b:w-.2,r:y+.2,t:S+.2})}const c=[],o=[],l=[];let u=0,h=0;const d=new Set;for(const v of a.slice(0,64)){const b=jt(v,t,2048);if(!b)continue;const x=b.rings[0],w=Math.abs(xt(x))/2;if(w<28)continue;const[y,S,z,M]=pa(x),k=[Math.round((y+z)*2),Math.round((S+M)*2),Math.round(w/4)].join(":");if(d.has(k))continue;d.add(k);let[C,P]=_u(x),U=-P,j=C,F=1/0,B=-1/0,_=1/0,W=-1/0;for(const[se,je]of x){const re=se*C+je*P,q=se*U+je*j;F=Math.min(F,re),B=Math.max(B,re),_=Math.min(_,q),W=Math.max(W,q)}if(W-_>B-F){[C,P,U,j]=[U,j,-C,-P],F=1/0,B=-1/0,_=1/0,W=-1/0;for(const[se,je]of x){const re=se*C+je*P,q=se*U+je*j;F=Math.min(F,re),B=Math.max(B,re),_=Math.min(_,q),W=Math.max(W,q)}}const D=B-F,E=W-_,T=(F+B)*.5,Y=(_+W)*.5,H=Math.max(0,D*.5-1.05),te=Math.max(0,E*.5-1.05),ie=E>=13.5&&D>=5.5?2:E>=6.2&&D>=5?1:0,ue=ie===2?te:ie===1?-te:0,be=Nu(b,r,n,f,l).filter(se=>Math.abs(xt(se.rings[0]))/2>=18);if(be.length){l.push({rings:b.rings,l:y,b:S,r:z,t:M}),u++;for(const se of be)h+=Math.abs(xt(se.rings[0]))/2;for(const se of be){const je=se.rings.flat();for(const[re,q,ae]of se.faces)for(const O of[re,ae,q]){const[ne,G]=je[O],Se=ne*C+G*P-T,ye=ne*U+G*j-Y;c.push(ne,Lu,G),o.push(Se,ye,H,ue)}}}}if(!c.length)return null;const g=new bt;g.setAttribute("position",new et(c,3)),g.setAttribute("parking",new et(o,4)),i?Mo(g,i):g.computeVertexNormals();const p=Tu(),m=new pt(g,p);return m.name="지도 주차장",Object.assign(m.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),m.receiveShadow=!0,m}function Ou({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:f}){const c=Ec({terrain:a,data:e,bearing:t,offset:r,w:n,d:i,connected:s}),o=new An;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=R=>qt(R,t,r),g=gc(),p=[],m=ru(f);let v=!1,b=!1;const x=[];function w(){if(m.show(v),b)for(const R of x)R.visible=!1}const y=c?.connected?rr(e,a):null,{visual:S,junctions:z}=ra(e),M=new Map,k=ku(S,d,n,i,z,M),C=[],P=qs(S,d,n,i,r,M,a,C),U=Eu({data:S,edges:P,bearing:t,offset:r,w:n,d:i,shore:y,level:c,continuous:!!c?.connected});if(o.add(U),c)for(const R of U.children)(R.name==="지도 녹지"||R.name==="지도 해변"||R.name==="지도 수로")&&Mo(R.geometry,c);const j=Wu({data:S,project:d,w:n,d:i,level:c});j&&o.add(j);const F=new Map,B=[],_=new Map;function W(R){return F.has(R)||F.set(R,{pos:[],rgb:[],attr:[]}),F.get(R)}function D(R,Z,K,N,A){for(const I of[Z,K,N])R.pos.push(I[0],I[1],I[2]),R.attr.push(I[3]||0,I[4]||0,I[5]||0,I[6]||0);for(let I=0;I<3;I++)R.rgb.push(A.r,A.g,A.b)}function E(R,Z,K,N,A,I){D(R,Z,K,N,I),D(R,N,A,Z,I)}let T=lu,Y=0,H=0,te=0,ie=0,ue=0;const ve=e.extra?[...e.buildings,...e.extra]:e.buildings,be=Hf(ve,R=>{const Z=jt(R,d);if(!Z)return!1;const{rings:K}=Z;return!Sn(K[0],n,i,K.slice(1))||!R.size&&Ua(K,n,i)}),se=ba(e),je=(e.land||[]).filter(R=>R.kind==="field"&&R.points?.length&&["전","답","과"].includes(R.jimok)),re=er(ve,e.shops),q=Kf(ve,je,e.industrialZones,re),ae=Zf(e.roads||[],d),O=[],ne=c?.connected?e.distantBuildings:null;let G=0;function Se(R,Z){for(let K=0;K<R.length+(Z?.length||0);K++){const N=K>=R.length,A=N?Z[K-R.length]:R[K];if(!N&&be.has(A))continue;const I=jt(A,d);if(!I)continue;const{rings:X,faces:$}=I;if(Sn(X[0],n,i,X.slice(1))){if(A.roofEvidence)continue;if(N||A.size||!Ua(X,n,i)){!N&&!A.size&&te++;continue}}const Q=X[0].reduce(([Re,Le],[Xe,$e])=>[Re+Xe,Le+$e],[0,0]),ee=re.get(A),le=ee?.length&&!A.residential&&!A.industrial,he=A.estimated&&!A.explicitHeight&&!A.registryHeight&&A.floors&&A.height===A.floors*3,de=!A.building&&A.landmark?.category==="school"&&!A.residential&&A.industrial!==!0&&(!A.useGroup||["school","unknown"].includes(A.useGroup)),ge=A.building==="house"?2.8:A.building==="greenhouse"?3.1:A.building==="barn"?3.8:A.building==="religious"?4.2:de||A.building==="school"?3.6:le||A.building==="retail"?3.5:3;let oe=A.industrial&&A.floors===1&&A.estimated&&!A.registryHeight&&!A.explicitHeight?Math.max(6,A.height):he?ge*A.floors:Math.min(N?650:400,Math.max(2,Number(A.height)||7));const me=W(A.roofEvidence?"aerial-halls":N?"skyline":Math.round(Math.atan2(Q[0],Q[1])*12/Math.PI));let pe=c?c(Q[0]/X[0].length,Q[1]/X[0].length):0;const Ee=X[0],We=Ee.reduce((Re,Le,Xe)=>{const $e=Ee[(Xe+1)%Ee.length];return Math.max(Re,Math.hypot(Le[0]-$e[0],Le[1]-$e[1]))},0),Ze=Math.abs(xt(X[0]))/2,He=!!(e?.industrialZones?.length&&A.points?.length&&e.industrialZones.some(Re=>Te(Re,A.points[0],!0)===0)),qe=!N&&c?.connected&&Lf(A,Ze,We,He||se==="industrial",le);qe&&(oe=qe);const ce={mesh:{visible:!0},start:me.pos.length/3,rings:X,H:oe+pe,base:pe};(me.parts??=[]).push(ce),!N&&!A.roofEvidence&&_.set(A,ce);const{kind:Ge,seed:ot,pitch:J,levels:fe,ux:xe,uy:Oe,shell:Ae,roof:Ne,accent:Ve,design:at,hall:ft}=dc(A.points,oe,A);ce.use=le?ze.shop:il(A,oe,{kind:Ge,levels:fe,hall:ft,district:se,area:Ze,span:We,inIndustrialZone:He,crops:N?null:je}),de&&(ce.use===ze.factory||ce.use===ze.warehouse)&&(ce.use=ze.school);const Dt=ce.use===ze.barn&&q.has(A);Dt&&(ce.use=ze.greenhouse);const tn=!!at||!!A.levels||!!A.sign&&A.residential===!0&&oe>=18,{shell:hi,roof:di}=uc(ce.use,ot,Ae,Ne,tn);if(ce.use===ze.other&&A.official&&A.useGroup==="office"&&!tn&&(ce.wallPaint=12),c?.connected&&!N&&!A.size&&!A.roofEvidence&&(ce.use===ze.factory||ce.use===ze.warehouse||de&&ce.use===ze.school)){!de&&(He||se==="industrial")&&(oe=Nf(A,oe,Ze));const Re=A.estimated&&!A.explicitHeight&&!A.registryHeight&&(A.floors===1||A.floors===2)&&oe>=4&&!A.holes?.length;pe=_f(c,X,pe,oe,Re),ce.hallPlinth=!0,ce.base=pe,ce.H=pe+oe}const Bo=N?null:$f(X[0],ae);ee&&Bo&&!A.industrial&&!A.residential&&O.push({...Bo,project:d,base:pe,height:oe-.23,levels:fe,shops:ee,owner:ce});const Pt=new De(hi),Et=new De(di),Pn=Pt.clone().multiplyScalar(.68),nn=X.flat(),Ma=Ge===4||ce.use===ze.factory||ce.use===ze.warehouse||ce.use===ze.barn,on=-xe*u+Oe*h,an=-xe*h-Oe*u,Un=Re=>{const[Le,Xe]=nn[Re],$e=Le-nn[0][0],ut=Xe-nn[0][1];return[Le,oe,Xe,($e*on+ut*an)/(Ma?.72:3.6),(-$e*an+ut*on)/5,Ma?-2:-1,ot]},pi=A.estimated!==!1,mi=[ze.house,ze.factory,ze.warehouse,ze.religious,ze.greenhouse,ze.barn].includes(ce.use),Yt=(Dt||A.roof!=="flat")&&(Dt||A.industrial||A.building||c?.connected&&(ft>0||mi))&&!N&&!A.size&&!A.registryHeight&&!A.explicitHeight&&pi&&X.length===1&&(fe<=2||ce.use===ze.religious&&fe<=3)&&li(nn,ce.use,oe,Dt),ka=Yt&&ce.use===ze.greenhouse&&fe===1&&(Dt||!A.roof);if(ka){if(c){const Le=(Xe,$e)=>-c(Xe,$e);Le.connected=c.connected;for(let Xe=0;Xe<nn.length;Xe++)pe=Math.max(pe,-wo(Le,...nn.at(Xe-1),...nn[Xe]));ce.base=pe,ce.H=pe+oe}const Re=[0,1,2,3].map(Le=>Un((Le+Yt.i)%4));Yf(Re,Yt.rise,(...Le)=>E(me,...Le,Et),Le=>{ce.H+=Yt.rise,ce.roof={block:A,end:me.pos.length/3,original:Et};for(const Xe of Le)D(me,...Xe.map($e=>$e.slice(0,3)),Pt)})}else if(Yt){const[Re,Le,Xe,$e]=[0,1,2,3].map(tt=>Un((tt+Yt.i)%4)),ut=(tt,Kt)=>tt.map((pn,yt)=>yt===1?oe+Yt.rise:(pn+Kt[yt])/2),st=ut(Re,Le),it=ut(Xe,$e);E(me,Re,st,it,$e,Et),E(me,st,Le,Xe,it,Et),ce.H+=Yt.rise,ce.roof={block:A,end:me.pos.length/3,original:Et};const _e=tt=>tt.slice(0,3);D(me,_e(Re),_e(Le),_e(st),Pt),D(me,_e(Xe),_e($e),_e(it),Pt)}else{!N&&!A.size&&!A.roofEvidence&&(ce.use===ze.factory||ce.use===ze.warehouse)&&c?.limitRoof?.(X,pe+oe);for(const[Re,Le,Xe]of $)D(me,Un(Re),Un(Xe),Un(Le),Et);!N&&!A.size&&(ce.roof={block:A,end:me.pos.length/3,original:Et})}const qn=!N&&A.residential&&oe>=18&&X.length===1&&T>0&&uu({ring:X[0],H:oe,U:on,V:an,shell:Pt,roof:Et,quad:(...Re)=>E(me,...Re),budget:T});if(qn&&(T-=qn.quads),!N)for(const Re of X)p.push({pts:Re,H:oe,owner:ce});const gi=!N&&A.sign?$l(X[0],on,an):null;for(const Re of X)for(let Le=0,Xe=Re.length-1;Le<Re.length;Xe=Le++){const[$e,ut]=Re[Xe],[st,it]=[Re[Le][0]-$e,Re[Le][1]-ut],_e=Math.hypot(st,it);if(_e<1e-6)continue;const tt=Re===X[0]&&Le===Bo?.i,Kt=ce.use===ze.factory||ce.use===ze.warehouse||ce.use===ze.barn,pn=ae.length||!ft?tt:Re===X[0]&&st*on+it*an<-.8*ft,yt=(A.industrial===!0||["factory","warehouse","barn"].includes(A.building)||(He||se==="industrial")&&!A.residential&&_e>=9)&&!A.holes?.length,Lt=(oe-.23)/Math.max(1,fe),wt=Kt&&pn&&!N&&_e>=6&&oe>=3&&(fe===1&&ft>0||yt&&fe<=2&&Lt>=2.7),Ut=Kt?4.6:ce.use===ze.greenhouse?3.2:ce.use===ze.shop?3.3:ce.use===ze.religious?3.8:3.55,sn=N?Math.max(1,Math.round(_e/J)):wt?Math.max(_e>=6?3:1,2*Math.floor(_e/Ut/2)+1):ce.use===ze.house?tt?Math.min(4,Math.max(1,Math.round(_e/4.2))):Math.max(1,Math.min(2,Math.floor(_e/6.5))):Math.max(1,Math.round(_e/(tt?Ut:Ut*1.4))),rn=wt?6+Math.min(.86,4.2/Lt):Ge+.1+.8*((ot+(Le+1)*.61803398875)%1),ln=(ht,Mt,mn)=>[$e+ht*st,Mt,ut+ht*it,ht*sn-(wt||tt&&ce.use===ze.shop?Math.floor(sn/2):0),Mt*fe/(N?oe:oe-.23),mn,ot],_t=(ht,Mt,mn,Bn)=>E(me,ln(0,ht,Bn),ln(1,ht,Bn),ln(1,Mt,Bn),ln(0,Mt,Bn),mn);if(!N&&(A.levels||A.sign&&oe>=18)&&Re===X[0]){const ht=new De(Ve??7049602),Mt=new De(10197902),mn=yo(_e);if(mn<16&&(!A.housingFloors||Math.abs(st*on+it*an)<_e*.4)){if(_t(0,3,Mt,0),_t(3,oe-.23,Pt,0),gi?.has(Le)){const lt=o.children.length;m.add(o,ce,A.sign,$e,ut,st,it,oe,at),o.children.length>lt&&x.push(o.children[lt])}const Bt=(lt,St)=>[$e+lt*st-it*.04/_e,St,ut+lt*it+st*.04/_e],rt=at?.stripe??.24,kt=oe*(at?.rise??1)-.23,Nt=(lt,St,In,It,gn)=>E(me,Bt(lt,In),Bt(St,In),Bt(St,It),Bt(lt,It),gn);Nt(.025,rt,3,kt,ht),at&&(Nt(rt+.01,rt+.027,3,oe-.23,Pn),Nt(.86,.98,3,Math.min(.39*oe,15),ht),.13*oe>3&&Nt(rt+.027,.86,3,Math.min(.13*oe,5.5),Mt))}else if(mn<6)_t(0,oe-.23,Pt,_e>=2.1?rn:0);else{const Bt=Math.max(1,Math.round((_e+1e-9)/12)),rt=(kt,Nt,lt,St)=>[$e+kt*st-lt*it/_e,Nt,ut+kt*it+lt*st/_e,kt*Bt*3,Nt*fe/(oe-.23),St,ot];for(let kt=0;kt<Bt;kt++){const Nt=kt/Bt,lt=(kt+1/3)/Bt,St=(kt+1)/Bt,In=(It,gn,Sa,za,vi,Xn)=>E(me,rt(It,Sa,gn,Xn),rt(za,Sa,gn,Xn),rt(za,oe-.23,gn,Xn),rt(It,oe-.23,gn,Xn),vi);In(Nt,0,0,lt,ht,rn),In(lt,.57,0,St,Pt,rn);for(const It of[lt,St])E(me,rt(It,0,0,0),rt(It,0,.57,0),rt(It,oe-.23,.57,0),rt(It,oe-.23,0,0),Pn);E(me,rt(lt,oe-.23,0,0),rt(St,oe-.23,0,0),rt(St,oe-.23,.57,0),rt(lt,oe-.23,.57,0),Et)}}}else{const ht=A.residential&&oe>=18&&yo(_e)<=16&&Math.abs(st*on+it*an)<.2*_e,Mt=!N&&!ht&&_e>2&&oe>=2.6&&oe<3.5&&ce.use!==ze.other&&(!ft||ce.use===ze.house||ce.use===ze.shop||ce.use===ze.greenhouse||ce.use===ze.barn);Mt&&(ce.low??=[]).push(me.pos.length/3),(tt||wt)&&(ce.front??=[]).push(me.pos.length/3),_t(0,N?oe:oe-.23,Pt,!ht&&_e>2&&(oe>=3.5||(ft>0||Mt)&&!N)?rn:0)}N||(qn?_t(oe-.23,oe+qn.rise,Pt,0):_t(oe-.23,oe,Pn,0))}if(c){for(let Re=ce.start*3+1;Re<me.pos.length;Re+=3)me.pos[Re]+=pe;for(const Re of X)for(let Le=0;Le<Re.length;Le++){const[Xe,$e]=Re.at(Le-1),[ut,st]=Re[Le],it=Math.ceil(Math.hypot(ut-Xe,st-$e)/(N?16:6));let _e=Xe,tt=$e;for(let Kt=1;Kt<=it;Kt++){const pn=Kt/it,yt=Xe+(ut-Xe)*pn,Lt=$e+(st-$e)*pn,wt=wo(c,_e,tt,yt,Lt)-.2;if(wt<pe-.2){const Ut=ka||ce.hallPlinth?Math.max(wt,pe-.32):wt;if(E(me,[_e,Ut,tt],[yt,Ut,Lt],[yt,pe,Lt],[_e,pe,tt],Pn),Ut>wt){const sn=(rn,ln,_t)=>[rn,ln,_t,Math.hypot(rn-Xe,_t-$e),Ut-ln,0,-1];E(me,sn(_e,wt,tt),sn(yt,wt,Lt),sn(yt,Ut,Lt),sn(_e,Ut,tt),Pn)}}_e=yt,tt=Lt}}}ce.end=me.pos.length/3,!A.roofEvidence&&(N?G++:A.size?H++:Y++)}}Se(ve,ne);const ye=W("roads");for(const R of e.roads){const Z=uo(R);let K;for(const N of R.points){const A=d(N);if(K&&So(K,A,n/2+Z,i/2+Z)){R.bridge===!0?ue++:ie++;break}K=A}}for(const R of S.roads){const{paving:Z,curb:K,margin:N}=g.startRoad(R,ye.pos.length/3),A=R.points.map(d),I=uo(R);if(R.bridge===!0){Cu(A,I,z.get(R),(...Q)=>E(ye,...Q),p,Z);continue}const X=Ys(A,I+N);let $=0;for(let Q=1;Q<A.length;Q++){const[ee,le]=A[Q-1],[he,de]=A[Q],ge=he-ee,we=de-le,oe=Math.hypot(ge,we);if(oe<.01)continue;const me=(Ee,We,Ze,He=0,qe=0)=>{const ce=X[Q-1],Ge=X[Q],ot=we/oe,J=-ge/oe;return[ee+ge*Ee+We*((ce?.[0]??ot)*(1-Ee)+(Ge?.[0]??ot)*Ee),Ze,le+we*Ee+We*((ce?.[1]??J)*(1-Ee)+(Ge?.[1]??J)*Ee),We,$+oe*Ee,He,qe]},pe=R.roadClass==="path"?.106:.12;for(const[Ee,We,Ze]of[[I+N,.087,K],[I,pe,Z]]){const He=Ee===I?I:0;for(const[qe,ce,Ge]of He?Xs(z.get(R),$,oe):[[0,1,0]])E(ye,me(qe,Ee,We,He,Ge),me(qe,-Ee,We,He,Ge),me(ce,-Ee,We,He,Ge),me(ce,Ee,We,He,Ge),Ze);for(const qe of Q===1?[0,1]:[1]){if(X[Q-1+qe])continue;const ce=Ge=>[ee+ge*qe+Ee*Math.cos(Ge*Math.PI/6),We-.009,le+we*qe+Ee*Math.sin(Ge*Math.PI/6)];for(let Ge=0;Ge<12;Ge++)D(ye,me(qe,0,We-.009),ce(Ge),ce(Ge+1),Ze)}}$+=oe}}for(const{line:R,tris:Z}of jl(S.roads,d)){const{paving:K}=g.startRoad({...R,lanes:1,width:3},ye.pos.length/3);for(const[N,A,I]of Z)D(ye,N,A,I,K)}if(k.length){g.startRoad({surface:"asphalt"},ye.pos.length/3);const R=new De(15329503);for(const[Z,K,N,A]of k)E(ye,Z,K,N,A,R)}function Be(){for(const[R,Z]of F){if(!Z.pos.length)continue;const K=new bt;if(K.setAttribute("position",new et(Z.pos,3)),K.setAttribute("color",new et(Z.rgb,3)),K.computeVertexNormals(),K.setAttribute("street",new et(Z.attr,4)),R!=="roads"){const A=new Uint8Array(Z.pos.length/3);for(const I of Z.parts){A.fill(I.wallPaint??I.use,I.start,I.end);for(const X of I.low||[])A.fill(I.use+20,X,X+6);for(const X of I.front||[])A.fill(A[X]+40,X,X+6)}K.setAttribute("facadeUse",new Ms(A,1))}R==="roads"&&(g.bindRoads(K),c&&Mo(K,c));const N=new pt(K,R==="roads"?g.road:g.wall);N.userData.siteBackdrop=!0,N.userData.__noGtao=!0,N.receiveShadow=!0,o.add(N),Z.mesh=N,R==="skyline"&&(N.name="원경 건물"),R!=="roads"&&B.push({mesh:N,parts:Z.parts,far:R==="skyline",outside:!1})}F.clear()}Be();const Me=B.length,Ue=p.length,Ie=vs(P,d,c);Ie&&o.add(Ie);const Fe=vs(C,d,c);Fe&&(Fe.visible=!1,Fe.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Fe));const Pe=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],Qe=At-Math.max(Math.abs(r[0]),Math.abs(r[1]));let Ke;const Ce=Qs(p,U.userData.treeShadows,c);if(Ce&&c){const R=Ce.mesh.geometry;Ce.mesh.geometry=wa(R,c,!0),R.dispose()}Ce&&o.add(Ce.mesh);const V=su(o,O);return{group:o,shore:y,count:Y,distantCount:G,illustrated:H,omitted:te,cutRoads:ie,cutBridges:ue,walls:p,level:c,setAerial(R,Z){const K=B.splice(Me);for(const{mesh:N}of K)N.removeFromParent(),N.geometry.dispose();if(p.length=Ue,R&&se==="industrial"&&Z?.near){const N=Of(Z.near,e,r);N.length&&(Se(N,null),Be())}o.userData.inferredHalls=B[Me]?.parts.length||0,(K.length||o.userData.inferredHalls)&&(Ke=null,Ce?.refresh()),Xf(B,R?Z:null),g.setAerial(R),b=R===!0,w()},baseAt:(R,Z,K)=>_.get(R)?.base??c?.(Z,K)??0,displayed:R=>!!_.get(R)?.mesh?.visible,lighting(R){U.userData.applyWater?.(R),U.userData.applySeason?.(R),j?.material.userData.apply?.(R),Ie?.material.userData.weather(R.weather),Fe?.material.userData.weather(R.weather),g.apply(R),v=R.night;const Z=R.sun;Ce?.paint(R.weather,R.night,Z?.dir?{dir:[-Z.dir[0],Z.dir[1],Z.dir[2]]}:Z,R.season)},update(R,Z=!1){Fe&&(Fe.visible=Z);const K=n/2-R.position.x,N=R.position.z-i/2,A=R.position.y;if(!Ke||Ke.x!==K||Ke.z!==N||Ke.h!==A||Ke.walking!==Z){Ke={x:K,h:A,z:N,walking:Z};let I=!1;for(const X of B)if(X.far){const $=Math.max(Math.hypot(K,N),Math.hypot(n,i)/2)>=Qe;($||X.outside)&&hs(X,Pe,K,A,N,Z),X.outside=$}else hs(X,Pe,K,A,N,Z)&&(I=!0);I&&(V.sync?.(),Ce?.refresh())}w()},dispose(){o.removeFromParent(),Ce?.dispose(),U.removeFromParent();for(const R of U.children)R.geometry.dispose(),R.material.dispose();V();for(const R of o.children)R.geometry.dispose();j?.material.dispose(),Ie?.material.dispose(),Fe?.material.dispose(),m.dispose(),g.dispose(),y?.dispose()}}}function Hu(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function nh(e,t,r,n){const{scene:i,camera:a,w:s,d:f}=e;let c,o,l,u,h,d;const g=i.children.find(j=>j.userData.reviewGround),p=g?.geometry?.type==="PlaneGeometry"&&g.rotation.x===-Math.PI/2&&g.material?.isMeshBasicMaterial&&g.geometry.parameters.width>=960&&g.geometry.parameters.height>=960,m=i.children.filter(j=>j.userData.yardStripe),v=new Set,b={value:null},x=[-.55,.64,.53],w=p?Cf(e,g,n):null;let y=null,S=null;function z(){if(!(!o?.group.visible||!d))return g?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function M(){y&&a.near===y.near&&(a.near=y.base,a.updateProjectionMatrix()),y=null}function k(){if(M(),!!l){w?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),c?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const j of v)j.visible=!0;v.clear()}}function C(){if(l){if(o){o.group.visible=!0;for(const F of m)F.visible&&(v.add(F),F.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(l);const j=new Map;for(const{pts:F,owner:B}of o.walls||[])j.has(B)||j.set(B,[]),j.get(B).push(F.map(([_,W])=>[s/2-_,f/2+W]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),c.apply({...l,mapped:!!o}),b.value=l.sun?.dir||x,o?.level&&!d&&(d=_c(i,o.level,{...l,w:s,d:f,groundSun:b,grain:c.grain,shore:o.shore})),d){const j=o.level,F=Math.min(220,Math.min(g.geometry.parameters?.width??960,g.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:f/2,radius:F,height(B,_){const W=s/2-B,D=_-f/2,E=F/Math.max(F,Math.hypot(W,D));return j(W*E,D*E)}}}h.apply(l),d?w?.show(l,o,j=>{const F={...l,sun:j};t.siteSun=j?.alt>0?j:null,r(t.siteSun?"현장":"기본"),o.lighting(F),c.relight(),b.value=j?.dir||x}):(w?.dispose(),w?.showVector(l,o)),n()}}function P(j,F=!1){if(F&&Hu(l,j)||!j&&!l)return;if(k(),(!j?.data||l?.data!==j.data||l?.terrain!==j.terrain||l?.bearing!==j.bearing||l?.offset!==j.offset)&&(o?.dispose(),o=null),(!u||!j||l?.terrain!==j.terrain||l?.offset!==j.offset||l?.bearing!==j.bearing||l?.data!==j.data||l?.season!==j.season||l?.weather!==j.weather||l?.night!==j.night)&&(u?.dispose(),u=null),l=t.siteContext=j,!l){w?.dispose(),r("기본");return}try{c??=Ef(e),h??=_i(e),j.data&&!o&&(o=Ou({...j,w:s,d:f,connected:p,wake:n}),i.add(o.group)),j.terrain&&!u&&(u=lr({...j,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,r(t.siteSun?"현장":"기본"),C()}catch(_){throw k(),w?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=t.siteContext=null,r("기본"),_}}function U(){k(),w?.dispose(),u?.dispose(),u=null,c?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,c=null,l=null}return t.siteContext&&P(t.siteContext),{beforeFrame(j){return S=j,n(),()=>{S===j&&(S=null)}},apply:P,suspend:k,resume:C,dispose:U,active:()=>!!l,clearOrbit(){const j=z();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,F)=>!!o?.group.visible&&Cr(e,t,j,F,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const j=S;if(j&&(S=null,j(),!l))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const F=y&&a.near===y.near?y.base:a.near,B=a.position.y-(z()?.ground??0),_=Math.max(F,Math.min(12,B/32));_!==a.near&&(a.near=_,a.updateProjectionMatrix(),y={base:F,near:_})}else M();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&ur(e.renderer.domElement,a,l.bearing),zr(e,l,o,t.fp?.on||t.fp?.trans),!!c.update()||!!j}}}const ro=(e,t,r)=>Math.max(t,Math.min(r,e));function Gu({data:e,bearing:t=180,offset:r=[0,0]},n,i,a){const s=z=>qt(z,t,r),f=[];for(const z of e.extra?[...e.buildings,...e.extra]:e.buildings){const M=Ni(z,s);if(!M||Sn(M[0],n,i,M.slice(1)))continue;const k=Math.sqrt(Te(z,r,!0)),C=ro(z.height||5,2,400);let P=0,U=0;for(const j of M[0])P+=j[0],U+=j[1];f.push({distance:k,height:C,angle:Math.atan2(P,U)})}f.sort((z,M)=>z.distance-M.distance);const c=e.roads.map(z=>Math.sqrt(Te(z,r,!1))).sort((z,M)=>z-M),o=Math.max(n,i),l=f.slice(0,4),u=Math.max(0,...l.map(z=>z.height)),h=l[0]?.distance||0,d=c.length?Math.min(c[0]+9,l.length?2*h+35:1/0):0,g=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,m=-1/0;for(let z=0;z<12;z++){const M=Math.PI-.58+z*Math.PI/6;let k=0;for(const C of l){const P=Math.cos(M-C.angle);k+=(P>.65?-3:-P)/(1+C.distance/50)}k>m&&(m=k,p=M)}const v=Ao({data:e,bearing:t,offset:r},n,i).filter(z=>z.kind!=="road"&&z.distance<100),b=v.filter((z,M)=>v.findIndex(k=>k.name===z.name)===M).slice(0,3);let x=g;if(b.length){let z=0,M=0;for(const k of b){const C=k.height>20?1.85:1;z+=C*k.x/k.distance,M+=C*k.z/k.distance,x=Math.max(x,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(z,M)>.45&&(p=Math.atan2(-z,-M))}const w=b.length&&e.extra?.length?1.06:ro(.84+u*.002,.84,1.04),y=a>=1.8,S=Math.max(x*2/ro(a,.42,1.22),Math.hypot(n,i)*(y?1.85:1.55)/ro(a,.42,1));return{rx:w,ry:p,span:S,vx9:y?-.15:0,vy9:y?.087:0}}function oh(e,t,r,n,i){if(!e?.data)return!1;const{rx:a,ry:s,span:f,vx9:c,vy9:o}=Gu(e,t,r,n.aspect),l={rx:a,ry:-s,zoom:.88,dk9:1,vx9:c,vy9:o};if(!i(l))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...l,dk9:Math.max(1.5,f/h)})}export{th as Controls,oh as moveOverview,nh as siteView};
