const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as ke,bT as an,j as F,cD as Xo,cG as mi,e as gi,r as vi,_ as xi}from"./index-dgn_ovSO.js";import{bM as bi,bN as Yn,bO as yi,bP as jo,bQ as wi,bR as Mi,bS as xs,bT as bs,bU as za,bV as ki,bW as Si,bX as zi,bY as Ci,bZ as Ai,b_ as ys,b$ as Ca,c0 as ji,c1 as Aa,c2 as Ui,c3 as Pi,c4 as Bi,c5 as Ii,c6 as Di,c7 as ma,c8 as He,c9 as Yo,ca as St,cb as rn,cc as Fi,cd as ja,ce as kn,cf as $o,cg as yo,ch as Ua,ci as Ri,cj as Ei}from"./usePreviewWarm-B6VY2mJj.js";import{V as ot,al as Li,I as Ko,D as zn,y as cn,L as Ot,B as At,F as tt,ay as sn,x as fn,M as gt,f as _e,az as ws,m as wo,t as ga,r as Sn,s as va,J as Cn,aA as Ms,X as Zo,aw as ks,ao as bn,ap as xa,R as On,aB as Ss,ah as An,b as Tt,O as _i,o as Ni,aC as Uo,aD as Po,aE as Vi,W as zs,w as Pa,k as Ti,aF as Wi,S as Gn,a9 as Cs,n as Mo,ar as Tn,aG as Oi,aH as Ba,C as Gi,aI as Hi,T as qi,a5 as As,aJ as Xi,a2 as Yi,aK as $i}from"./vendor-three-Bqw9Q3Fk.js";import{n as ko,f as Ki,s as Dn,l as Ia,a as js,t as zt,b as Kt,c as Us,i as Hn,d as Zi}from"./siteSources-retry-BPzcyKA0.js";import{l as Bo,a as Ji,b as Qi,s as Ct,h as Ps,c as er,d as tr,e as nr,f as or,m as ar,t as sr}from"./siteEnvironment-retry-Cd4Y9jSo.js";import{b as Da}from"./siteLocator-retry-DnZWFL4o.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-D9eK9RlF.js";function ir(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*r,a*t-i*r)*180/Math.PI}const fo=new WeakMap;function Bs(e,t){e.style.setProperty("--north",t+"deg")}function rr(e,t){const r=fo.get(e)||{};return r.node=t,fo.set(e,r),r.angle!=null&&Bs(t,r.angle),()=>{r.node===t&&(r.node=null)}}function lr(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(ir(r,n[0],n[2])*10)/10;let a=fo.get(e);a||fo.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&Bs(a.node,i))}const Mn=new WeakMap,ht=new ot,cr=135;function fr(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function ur(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function hr(e){const t=Mn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Fa(e){const t=Mn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function dr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};Mn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const g=n.visibleRects[d];if(g.kind!=="road"&&u>=g.left-6&&u<=g.right+6&&h>=g.top-6&&h<=g.bottom+6)return g.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",c,!0)),Mn.get(e)===n&&Mn.delete(e)}}function pr(e,t,r,n,i=16){const a=new Set,s=[];for(const f of e){const{name:l,half:o}=f;let{x:c,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),g=l.replace(/\s+/gu,"").toLowerCase();if(!a.has(g)){if(f.expanded){if(c<-24||c>t+24||u<4||u>r+24)continue;const p=Math.min(o+6,t/2),m=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),r-6);c=Math.max(p,Math.min(m,c)),u=Math.max(x,Math.min(r-6,u))}else if(c<o+5||c>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([p,m,x,b])=>c+o>p&&c-o<x&&u>m&&u-h<b))continue;if(!s.some(p=>Math.abs(c-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(s.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(g),s.length>=i))break}}return s}function mr([e,t,r],[n,i,a],s){const f=n-e,l=a-r;if(i<.75*Math.hypot(f,l))return!0;for(const{pts:o,H:c,owner:u}of s){const h=u?.H??c;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,g]=o.at(-1);for(const[p,m]of o){const x=p-d,b=m-g,v=f*b-l*x;if(Math.abs(v)>1e-8){const y=((d-e)*b-(g-r)*x)/v;if(y>0&&y<1&&t+y*(i-t)<h){const M=((d-e)*l-(g-r)*f)/v;if(M>=0&&M<=1)return!0}}d=p,g=m}}return!1}function gr(e,t,r){const[n,i,a,s]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,s+4]}function vr(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[l,o]=e[a];f>r!=o>r&&t<(l-s)*(r-f)/(o-f)+s&&(n=!n)}return n}const Ra=new WeakMap;function xr(e){let t=Ra.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);Ra.set(e,t)}return t}function br([e,t,r],[n,i,a],s,f=2.5){const l=n-e,o=a-r,c=Math.hypot(l,o);if(c<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(r,a),g=Math.max(r,a);for(const p of s||[]){const{pts:m,H:x,owner:b}=p,[v,y,M,z]=xr(p);if(M<u||v>h||z<d||y>g)continue;const S=b?.H??x;if(S<=Math.min(t,i)||b?.mesh?.visible===!1||vr(m,e,r))continue;let[w,k]=m.at(-1);for(const[C,U]of m){const P=C-w,j=U-k,I=l*j-o*P;if(Math.abs(I)>1e-8){const B=((w-e)*j-(k-r)*P)/I;if(B*c>f&&B<.98&&t+B*(i-t)<S){const V=((w-e)*o-(k-r)*l)/I;if(V>=0&&V<=1)return!0}}w=C,k=U}}return!1}function yr([e,t,r],[n,i,a],s,f,l){let o=.01,c=.99;const u=[[e,n,0,s],[t,i,0,f],[r,a,0,l]];for(const[h,d,g,p]of u){const m=d-h;if(Math.abs(m)<1e-8){if(h<=g||h>=p)return!1;continue}let x=(g-h)/m,b=(p-h)/m;if(x>b&&([x,b]=[b,x]),o=Math.max(o,x),c=Math.min(c,b),o>=c)return!1}return!0}function wr(e,t,r,n,i,a,s){let f=1/0,l=1/0,o=-1/0,c=-1/0,u=0;for(const y of[0,t])for(const M of[0,n])for(const z of[0,r]){if(ht.set(y,M,z).project(e),ht.z<-1||ht.z>1)continue;u++;const S=(ht.x+1)*i/2,w=(1-ht.y)*a/2;f=Math.min(f,S),o=Math.max(o,S),l=Math.min(l,w),c=Math.max(c,w)}ht.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(ht.x+1)*i/2,d=(1-ht.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,d-22/s,h+24/s,d+20/s];const g=i*.46,p=a*.44,m=Math.min(g,Math.max(44/s,o-f+14/s)),x=Math.min(p,Math.max(40/s,c-l+12/s)),b=(f+o)/2,v=(l+c)/2;return[b-m/2,v-x/2,b+m/2,v+x/2]}function Mr({renderer:e,camera:t,w:r,d:n,h:i,scene:a},s,f,l){const o=e.domElement,c=Mn.get(o);if(!c)return;const{host:u}=c,h=!!l;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(c.expanded||"");if(c.signature===d&&c.layout===f&&c.width===o.width&&c.height===o.height)return;c.layout!==f&&(c.places=ko(s,r,n),c.nodeSizes.clear()),(c.width!==o.width||c.height!==o.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:d,width:o.width,height:o.height});const p=u.clientWidth,m=u.clientHeight;if(!(p>0&&m>0))return;const x=u.getBoundingClientRect(),b=!!globalThis.__rot90,v=x[b?"height":"width"]/p||1,y=[...u.children],M=new Map;for(const E of y){const N=E.dataset?.place;N&&M.set(N,E)}const z=[],S=a?.userData?.__neoBounds?.topH||i||5;h||z.push(wr(t,r,n,S,p,m,v));const w=u.parentElement?.querySelector?.(".ns-stamp");w&&w.offsetWidth>0&&z.push([w.offsetLeft-6,w.offsetTop-5,w.offsetLeft+w.offsetWidth+6,m]),z.push([0,0,p,Math.min(m*.12,46/v)],[0,m-42/v,p,m]);const k=typeof performance<"u"?performance.now():0;if(!c.blockedCache||k-c.blockedAt>220){const E=[],$=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],Y=(x.width||p)*.85,se=(x.height||m)*.85,re=new Set,fe=me=>{if(!me||re.has(me)||me===u||me===o||me===w||me.contains?.(u)||me.contains?.(o))return;re.add(me);const ye=me.getBoundingClientRect?.();ye&&ye.width>0&&ye.height>0&&(ye.width<Y||ye.height<se)&&E.push(gr(x,ye,b))};for(const me of $)fe(me);for(const me of[o?.parentElement,o?.parentElement?.parentElement])for(const ye of me?.children||[]){const ce=ye.getBoundingClientRect?.();ce&&ce.width>0&&ce.height>0&&ce.width<(x.width||p)*.55&&ce.height<(x.height||m)*.35&&fe(ye)}c.blockedCache=E,c.blockedAt=k}const C=[...z.map(E=>E.map(N=>N*v)),...c.blockedCache],U=[r/2-t.position.x,t.position.y,t.position.z-n/2],P=[t.position.x,t.position.y,t.position.z],j=c.expanded?[...c.places.filter(E=>E.name===c.expanded),...c.places.filter(E=>E.name!==c.expanded)]:c.places,I=[];for(const E of j){if(h&&E.kind==="road")continue;const N=f.baseAt?.(E.block,E.x,E.z)??0;if(E.kind==="road"&&mr([E.x,N+1,E.z],U,f.walls)||E.block&&!f.displayed(E.block))continue;const $=M.get(E.name);if(!$)continue;let Y=c.nodeSizes.get($);Y||(Y={w:$.offsetWidth||64,h:$.offsetHeight||26},c.nodeSizes.set($,Y));const se=c.expanded===E.name,re=h?[Math.min(Math.max(E.height*.45,3.8),8.5),Math.max(3.6,E.height+1)]:E.height>14?[E.height+1.2,E.height*.55,E.height*.25]:[E.height>0?E.height+(E.kind==="park"?4:1.2):E.kind==="park"?4:E.kind==="road"?1:3.5];for(const[fe,me]of[[E.x,E.z],...E.near?[E.near]:[]]){const ye=r/2-fe,ce=n/2+me;for(const Ae of re){const le=Ae+N,X=Math.hypot(ye-t.position.x,le-t.position.y,ce-t.position.z);if(h&&X>cr||(h||t.position.y<S+6)&&yr(P,[ye,le,ce],r,S,n)||(ht.set(ye,le,ce).project(t),ht.z>1||ht.z<-1))continue;const ie=(1+ht.x)*p/2,T=(1-ht.y)*m/2;if(!se&&(ie<0||ie>p||T<0||T>m)||br([fe,le,me],U,f.walls,h?2.5:15))continue;const oe=E.kind==="road"?1:fr(X,h,se),G=Y.w*v*oe/2,Se=Y.h*v*oe;I.push({...E,node:$,x:ie*v,y:T*v,half:G,boxH:Se,scaleFactor:oe,camDist:X,expanded:se})}}}const B=ur(p*v,m*v,h),V=pr(I,p*v,m*v,C,B),O=new Map;for(const E of V)O.set(E.node,E);const L=[];for(const E of y){const N=O.get(E);if(!N){E.style.visibility="hidden";continue}E.style.visibility="visible";const $=Math.round(N.x/v*2)/2,Y=Math.round(N.y/v*2)/2,se=N.scaleFactor??1;E.style.transform=se===1?`translate(${$}px,${Y}px) translate(-50%, -100%)`:`translate(${$}px,${Y}px) translate(-50%, -100%) scale(${se})`;const re=N.expanded||N.camDist<=140?1:Math.max(.86,Math.round((1-(N.camDist-140)*.14/450)*100)/100);if(E.style.opacity=re===1?"":String(re),!b&&Number.isFinite(x.left)&&Number.isFinite(x.top))L.push({name:N.name,kind:N.kind,left:x.left+N.x-N.half,right:x.left+N.x+N.half,top:x.top+N.y-N.boxH,bottom:x.top+N.y});else if(b&&typeof E.getBoundingClientRect=="function"){const fe=E.getBoundingClientRect();L.push({name:N.name,kind:N.kind,left:fe.left,right:fe.right,top:fe.top,bottom:fe.bottom})}}c.visibleRects=L}function kr({camera:e,renderer:t,w:r,d:n,h:i,scene:a,canApproach:s},f,l,o,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:g}=t.domElement.getBoundingClientRect();if(!(d>0&&g>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,m=new ot;let x=1/0,b=-1/0,v=1/0,y=-1/0;for(const S of[0,r])for(const w of[0,p])for(const k of[0,n]){if(m.set(S,w,k).project(e),!(m.z>=-1&&m.z<=1))return!1;const C=u+d*(1+(c?m.y:m.x))/2,U=h+g*(1+(c?m.x:-m.y))/2;x=Math.min(x,C),b=Math.max(b,C),v=Math.min(v,U),y=Math.max(y,U)}if(b-x>d*.46||y-v>g*.46)return!1;const M=(l-(x+b)/2)/Math.max(22,(b-x)*.55),z=(o-(v+y)/2)/Math.max(22,(y-v)*.55);return M*M+z*z<=1&&s?.(l,o)!==!1}function Sr(e,t,r){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const c=t();!c||o.target!==c.element||!c.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:c,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){s(o);const c=n;if(i(),!c||!o.isPrimary||o.button!==0||o.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const l={pointerdown:a,pointermove:s,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,c]of Object.entries(l))e.addEventListener(o,c,{capture:!0,passive:!0});return()=>{i();for(const[o,c]of Object.entries(l))e.removeEventListener(o,c,!0)}}const zr={spring:"04",summer:"07",autumn:"10",winter:"01"},Cr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function gn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:f}=e,l=i==="now"?r.slice(0,10):r.slice(0,5)+zr[i]+"-15",o=a==="now"?r.slice(11,16):a,c=h=>bi({...n,date:l,time:h,bearing:s});let u=c(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?Cr(+l.slice(5,7)):i,weather:f?.weather||e.weather}}function Ar(e,t,r,n=globalThis){let i=!1,a,s,f;const l=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=r=a=s=f=null)},o=c=>{if(i)return;const u=r;l(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||n.document?.hidden)return o(c);f=c,c.detail.then(h=>{i||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),l}const jr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Ur(e,t,r,n,i){const a=e[t-1],s=e[t];let f=a[0]+r*(s[0]-a[0]),l=a[1]+r*(s[1]-a[1]),o=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&o<n;c+=i){const[u,h]=e[c],d=Math.hypot(u-f,h-l);if(!d)continue;const g=Math.min(n-o,d);f+=(u-f)*g/d,l+=(h-l)*g/d,o+=g}return{x:f,y:l,length:o}}function Pr({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=g=>Ur(e.points,t,r/n,50,g),s=a(-1),f=a(1),l=s.length+f.length,o=f.x-s.x,c=f.y-s.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,c)<.9*l)return;const u=i.elevation(f.x,f.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const h=Math.atan2(o*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function Br(e,t,r){const n=Ki(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",jr[i.surface],i.lanes&&i.lanes+"차로",a,Pr(n,r)].filter(Boolean).join(" · ")}const Ir={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},uo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},pt=[0,0];function ho(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Dr({shown:e,children:t,overlap:r,canvas:n}){const[i,a]=ke.useState(!1);ke.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=ke.useRef(null);an.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),c=o.parentElement,h=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=c.getBoundingClientRect(),m=h.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-m+8)*c.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},g=new ResizeObserver(d);return g.observe(c),g.observe(h),d(),()=>g.disconnect()},[n]),ke.useEffect(()=>{const o=s.current;let c;const u=()=>{clearTimeout(c),o.open&&(c=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(c),o.removeEventListener("toggle",u)}},[]),ke.useEffect(()=>{function o(c){const u=s.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsx("div",{className:"ns-origin",children:F.jsxs("details",{ref:s,className:r?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),F.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&F.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+uo[e.forecast.weather]:uo[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(ys,{}),e.osm&&!f&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),ho(f,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Fr({canvas:e,action:t,onPress:r}){const n=ke.useRef(null),[i,a]=ke.useState(null);return an.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const l=new MutationObserver(f);return l.observe(s,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),an.useLayoutEffect(()=>i?rr(e,n.current):void 0,[e,i]),i&&Xo.createPortal(F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:r,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>F.jsx("b",{style:{"--turn":f*90+"deg"},children:F.jsx("i",{children:s})},s)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function Rr({category:e}){switch(e){case"station":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),F.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),F.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),F.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Er({canvas:e,state:t,dimensions:r,onWake:n}){const i=ke.useRef(null),[a,s]=ke.useState(null),f=a?.data===t?.data?a?.name:null,l=ke.useRef(t?.data),o=ke.useRef(n);an.useLayoutEffect(()=>{l.current=t?.data,o.current=n}),an.useLayoutEffect(()=>dr(e,i.current,{onExpand:h=>s(h?{data:l.current,name:h}:null)}),[e]),gi(!!f,()=>{Fa(e),s(null)},{esc:!0}),an.useLayoutEffect(()=>{f||Fa(e),hr(e),o.current?.()},[e,f,t,r]);const c=ke.useMemo(()=>ko(t,...r),[t,r]),u=ke.useMemo(()=>c.filter((h,d)=>c.findIndex(g=>g.name===h.name)===d),[c]);return F.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",g=!d&&f===h.name;return F.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":g?"true":void 0,children:d?h.name:F.jsxs(F.Fragment,{children:[F.jsx(Rr,{category:h.category}),F.jsx("em",{className:"ns-place-name",children:g?h.name:h.shortName||h.name}),g?F.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?F.jsx("small",{children:h.range}):null]})},h.name)})})}function Lr({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:a}){const[s,f]=i,l=ke.useMemo(()=>xs(e,n,t,s,f),[e,n,t,s,f]),o=ke.useMemo(()=>bs(e,a,t),[e,a,t]),c=Ii(e),u=e.roads.filter(b=>b.bridge),[h,d]=ke.useState(null),g=Di(e,n,t,s,f),p=b=>b.map(([v,y])=>v+","+-y).join(" "),m=ke.useRef(null),x=b=>{const v=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.current.getScreenCTM().inverse()),y=[Math.round(v.x),-Math.round(v.y)];if(ma(e,y))return d(e);d(null),r(y)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:m,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:b,east:v,north:y,south:M},z)=>F.jsx("rect",{x:b,y:-y,width:v-b,height:y-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,v)=>F.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+p(y)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),e.roads.map((b,v)=>!b.bridge&&F.jsx("polyline",{points:p(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),u.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,v)=>F.jsx("polyline",{points:p(b.points),strokeWidth:b.width+1.8,stroke:Da.edge},"edge"+v)),u.map((b,v)=>F.jsx("polyline",{"data-bridge":"",points:p(b.points),strokeWidth:b.width,stroke:Da.deck},"deck"+v))]}),e.buildings.map((b,v)=>F.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+p(y)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[F.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:ho(!0,!1)})]}),(l.building||l.road||l.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",g?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{d(null),r(pt)},children:"중심 복원"})]})]})}function qu({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:a,active:s,hidden:f,close:l,clearRef:o,onLight:c,photoMode:u}){const[h,d]=ke.useState(""),[g,p]=ke.useState([]),[m,x]=ke.useState(Yn),b=!!m.city&&!h.trim(),v=g.length>0&&!g[0].regional&&(g[0].verifyOnMap||g[0].lot),y=ke.useRef(null);ke.useEffect(()=>()=>y.current?.abort(),[s,n]);const[M,z]=ke.useState(null),[S,w]=ke.useState(null),[k,C]=ke.useState(pt),[U,P]=ke.useState(null),j=ke.useMemo(()=>yi(S,k),[S,k]),[I,B]=ke.useState("now"),[V,O]=ke.useState("now"),[L,E]=ke.useState("clear"),[N,$]=ke.useState(null),[Y,se]=ke.useState(!0),re=ke.useMemo(()=>Dn(j,k,N),[j,k,N]),fe=re??N??180,me=ke.useMemo(()=>Br(j,k,M),[j,k,M]),[ye,ce]=ke.useState(null),[Ae,le]=ke.useState(""),[X,ie]=ke.useState(""),[T,oe]=ke.useState(null),[G,Se]=ke.useState(null),[ve,Ue]=ke.useState(null),Me=ke.useRef(null),ze=ke.useRef(null),Pe=ke.useRef(null),[Be,je]=ke.useState(!1);an.useImperativeHandle(t,()=>q);function Je(J,pe=G){const be=J.read();J.overview(pe)&&(Pe.current||(Pe.current=be),je(!0))}function We(J){return!Pe.current||!J?.move(Pe.current)?!1:(Pe.current=null,je(!1),!0)}ke.useEffect(()=>{if(!(!Be||f||u||!G?.data))return Sr(window,()=>a.current?.review,We)},[a,Be,f,u,G?.data]);const R=()=>a.current?.review,ne=jo.address||!!n,_=()=>{y.current?.abort(),Me.current?.abort(),Me.current=null,ie("")};function K(){We(R()),_(),Se(null),Ue(null),R()?.site.apply(null)}ke.useEffect(()=>{if(!G?.data)return;const J=a.current?.review?.element;if(!J)return;const pe=()=>{const be=a.current?.review;be?.element===J&&Ue(be.site.summary())};return J.addEventListener("neo-site-layout",pe),pe(),()=>J.removeEventListener("neo-site-layout",pe)},[a,G?.data]),ke.useEffect(()=>{o.current=K}),ke.useEffect(()=>{u&&We(a.current?.review)},[a,u]),ke.useEffect(()=>()=>{o.current=null,Me.current?.abort()},[o]);function H(J){W(),d(J),y.current=ji(J,m,n,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&p(pe)})}function W(){K(),$(null),P(null),p([]),w(null),z(null),C(pt),ce(null),le("")}function A(J){W(),P(J),m.province||d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6))}async function D(J,pe){_();const be=new AbortController;Me.current=be,ie(J),le("");try{const Ye=await pe(be.signal);be.signal.aborted||Ye()}catch(Ye){be.signal.aborted||le(Ye instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ye.message||"지금은 불러올 수 없습니다.")}finally{Me.current===be&&_()}}async function q(J,pe,be,Ye,Te,Oe){r?.();const Ee={...J,bearing:Dn(J.data)??180,season:"now",day:"now",offset:pt,weather:"clear"},ct=await wi(R,Te,hn=>hn.site.apply(gn(Ee)));if(Te.aborted||!ct)return;const{pin:un,regional:jn}=Ee;(Ee.data?.extra?.length||Ee.data?.places?.length&&ko(Ee,...ct.dimensions).some(hn=>hn.kind!=="road"&&hn.distance<100))&&Je(ct,Ee),Oe&&e?.(Oe),x(be),$(null),C(pt),d(be.province?Ye:pe||un.latitude.toFixed(6)+", "+un.longitude.toFixed(6)),P({...un,addressPin:Ee.addressPin,regional:jn,osm:Ee.osm,officialAddress:Ee.officialAddress}),se(!jn),w(Ee.data),z(Ee.terrain),ce(Ee.forecast),Se(Ee),Ue(ct.site.summary()),c(ct.light()),le(jn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ee.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ee.data?!Ee.detail&&!Ee.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ee(){if(W(),x(Yn),d(""),!navigator.geolocation)return le("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");D("위치 확인 중",async()=>{const J=await new Promise((Ye,Te)=>navigator.geolocation.getCurrentPosition(Ye,()=>Te(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=Aa(J.coords.latitude+", "+J.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const be=Ui(pe,J.coords.accuracy);return()=>{be.exact?(P(be),d(pe.latitude+", "+pe.longitude)):p([be]),le(be.label+" · 지도에서 위치를 확인해 주세요.")}})}function Z(J){const pe=J||h;ze.current?.querySelector('input[type="search"]')?.blur();const be=!m.province&&Aa(pe,{allowCenter:!1});if(be)return A(be);W(),D("주소 찾는 중",async Ye=>{const Te=await Pi(pe,Ye,n,m),[Oe]=Te;if(Te.length===1&&!Oe.confirmPlace&&!Oe.regional&&!Oe.missingRoads?.length&&(Oe.source!=="Esri_KR"||Oe.singleBuilding)){const Ee=await Bo(Oe,Ye,I==="now"&&V==="now"&&L==="clear",!0,!0);return()=>{P(Oe),w(Ee.data),se(!0),z(Ee.terrain),ce(Ee.forecast),ae({...Ee,offset:pt,bearing:Dn(Ee.data)??180,season:I,day:V,weather:L})}}return()=>{p(Te),Te.length?Te[0].warning&&!(Te[0].lot&&Te[0].verifyOnMap)?le(Te[0].warning):Te[0].regional&&!b&&le("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):le("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Q(J){oe(null),D("현장 이동 중",async pe=>{const be=await Bo(J,pe,I==="now"&&V==="now"&&L==="clear",!0,!0);return()=>{P(J),se(!0),C(pt),w(be.data),z(be.terrain),ce(be.forecast),x(Yn),p([]),d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6)),ae({...be,offset:pt,bearing:N??Dn(be.data)??180,season:I,day:V,weather:L})}})}function he(){D("주변 지도 읽는 중",async J=>{const[pe,be]=await Promise.allSettled([Ji(U,J),Qi(U,{signal:J})]);if(pe.status==="rejected")throw pe.reason;const Ye=pe.value,Te=[];return Bi(Ye)?(be.status==="rejected"&&Te.push("먼 지형은 불러오지 못했습니다."),()=>{w(Ye),z(be.value||null),se(!0),C(pt),k!==pt&&ce(null),le(Te.join(" "))}):()=>le(Ye.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const xe=U&&Mi(U,k);function ue(){K(),ce(null),D("예보 확인 중",async J=>{const pe=await Ia(xe,{signal:J,accepted:!0});return()=>{ce(pe),O("now"),B("now")}})}ke.useEffect(()=>{s||_()},[s]);function ge(){if(!U&&(h.trim()||m.province||g.length)){if(!g.length)return Z();const pe=ze.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(U&&!S&&!ye&&!G)return D("선택한 현장 불러오는 중",async pe=>{const be=await Bo(U,pe,U.regional||I==="now"&&V==="now"&&L==="clear",!1,!0);return()=>{w(be.data),se(!U.regional),z(be.terrain),ce(be.forecast),ae({...be,osm:be.osm||U.osm,offset:pt,bearing:Dn(be.data,pt,N)??N??180,season:I,day:V,weather:L})}});if(ye&&ye.expiresAt<=Date.now())return ce(null),le("예보가 만료되었습니다. 다시 조회해 주세요.");const J={officialAddress:U?.officialAddress||U?.source==="Esri_KR",addressPin:Ca(U),regional:!!U?.regional,osm:U?.osm||U?.source==="OpenStreetMap",pin:xe||{latitude:36.8,longitude:127},bearing:fe,season:I,day:V,weather:L,data:Y?j:null,terrain:Y?M:null,offset:k,forecast:ye};G?.detail&&J.data&&G.data===J.data&&G.offset===J.offset&&G.pin?.latitude===J.pin.latitude&&G.pin?.longitude===J.pin.longitude&&G.forecast===J.forecast&&G.terrain===J.terrain&&G.season===J.season&&G.day===J.day&&G.weather===J.weather&&(J.detail=G.detail),ae(J)}function ae(J){const pe=R();if(!pe)return le("3D 화면을 준비 중입니다.");try{const be=gn(J);pe.site.apply(be),J.data&&(!G?.data||Be&&(J.data!==G.data||J.offset!==G.offset||J.bearing!==G.bearing))&&Je(pe,J),J.data||We(pe),Se(J),Ue(pe.site.summary()),c(pe.light()),J.detail&&Me.current&&(Me.current=null,ie("")),l()}catch{K(),le("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ke.useEffect(()=>{if(!G?.detail||s)return;let J=!1;const pe=Ar(G.detail,()=>a.current?.review?.site,({forecast:be,terrain:Ye,data:Te=G.data,detail:Oe=null})=>{if(J||!a.current?.review)return;const Ee={...G,detail:Oe,forecast:be,terrain:Ye,data:Te};try{a.current.review.site.apply(gn(Ee),!0),Te!==G.data&&(w(Te),Ue(a.current.review.site.summary())),ce(be),z(Ye),Se(Ee),Oe||le(be?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const ct={...G,detail:Oe};a.current.review.site.apply(gn(ct)),Se(ct),le(Oe?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{J=!0,pe()}},[a,G,s]),ke.useEffect(()=>{if(!G)return;const J=new AbortController;let pe=!1;async function be(){if(!(document.hidden||pe||J.signal.aborted)){pe=!0;try{let Te=G;if(G.forecast)try{const Oe=await Ia(G.pin,{signal:J.signal,accepted:!0});if(J.signal.aborted)return;(Oe.time!==G.forecast.time||Oe.expiresAt!==G.forecast.expiresAt)&&(Te={...G,forecast:Oe},Se(Te),ce(Ee=>Ee===G.forecast?Oe:Ee))}catch{if(J.signal.aborted)return;if(ce(null),G.data){const Oe={...G,forecast:null};a.current?.review?.site.apply(gn(Oe)),Se(Oe),le("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else We(a.current?.review),Se(null),a.current?.review?.site.apply(null),le("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Te.day==="now"||Te!==G)&&a.current?.review?.site.apply(gn(Te),!0)}catch{We(a.current?.review),Se(null),le("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Ye=setInterval(be,6e4);return document.addEventListener("visibilitychange",be),()=>{clearInterval(Ye),J.abort(),document.removeEventListener("visibilitychange",be)}},[a,G]);const de=(J,pe,be,Ye)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":J,children:Object.entries(pe).map(([Te,Oe])=>F.jsx("button",{type:"button","aria-pressed":String(be)===Te,onClick:()=>Ye(Te),children:Oe},Te))}),[we,te]=R()?.dimensions||[],Ie=ke.useMemo(()=>G?.data?.full&&we&&te?xs(G.data,G.bearing,G.offset,we,te):null,[G,we,te]),De=ve?.cutRoads||Ie?.road,Qe=ve?.omitted||Ie?.building,Ve=ve?.cutBridges||Ie?.bridge,Ke=Ve?De?"도로·교량":"교량":"도로",et=ke.useMemo(()=>bs(G?.data,G?.addressPin,G?.offset),[G]),qe=R()?.bounds(),Xe=!!(G&&U&&!u&&!G.regional&&!f&&!X);return ke.useEffect(()=>(za(Xe?()=>oe([{...G.pin,label:"현재 현장",addressPin:G.addressPin,osm:G.osm,officialAddress:G.officialAddress}]):null),()=>za(null)),[Xe,G]),F.jsxs(F.Fragment,{children:[T&&G&&!f&&F.jsx(ki,{api:a,bearing:G.bearing,points:T,initialIndex:0,onPick:Q,onClose:()=>oe(null)}),G?.data?.places?.length>0&&!u&&qe&&R().element.parentElement&&Xo.createPortal(F.jsx(Er,{canvas:R().element,state:G,dimensions:R().dimensions,onWake:()=>R()?.site?.wake?.()}),R().element.parentElement),G&&!f&&qe&&R().element.parentElement&&Xo.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":G.bearing,"data-buildings":G.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,qe.width-24)+"px"},children:[G.data&&!u&&F.jsx(Fr,{canvas:R().element,action:Be?"내 건물 확대":"주변 조감도",onPress:()=>Be?We(R()):Je(R())}),F.jsxs(Dr,{canvas:R().element,shown:G,overlap:!!(De||Ve||Qe),children:[G.data?.missing||G.data?.truncated||!G.data&&G.emptyMap?F.jsx("span",{className:"ns-risk",children:G.emptyMap?"지도 자료 없음":G.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,De||Ve||Qe?F.jsx("span",{className:"ns-risk",children:De||Ve?Ke+" 겹침 가능 · "+(Qe?"건물 겹침 가능":Ve?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):et?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),R().element.parentElement),s&&F.jsxs("div",{className:"ns-editor",ref:ze,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),G?.data&&!u&&F.jsx("button",{type:"button",onClick:()=>{Be?We(R()):Je(R()),l()},children:Be?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:ee,children:"내 위치"})]}),F.jsx(Si,{region:m,onChange:J=>{W(),x(J),d("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:zi(m),onKeyDown:J=>{J.key==="Enter"&&!J.nativeEvent.isComposing&&(h.trim()||b)&&!X&&(J.preventDefault(),Z())},onChange:J=>H(J.target.value)}),F.jsx(mi,{label:"주소",disabled:!!X,onText:J=>H(Ci(J))},JSON.stringify([m.province,m.city,m.town,X,h])),!v&&F.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!X,onClick:()=>Z(),children:b?"지도":ne?"검색":"위치 설정"})]}),g.length>0&&F.jsx(Ai,{api:a,bearing:N,openMap:b&&g[0]?.regional,points:g,onPick:A,onDirect:Q,editor:!0,onAlternate:J=>{const pe=m.town&&(!/[읍면]$/.test(m.town)||m.village)?J.number:J.address;d(pe),Z(pe)}}),(m.province||g[0]?.regional||U?.regional)&&F.jsx(ys,{}),g[0]?.source==="OpenStreetMap"&&ho(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:jo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:J=>{const pe=J.target.files[0];pe&&(W(),i(null),D("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const be=JSON.parse(await pe.text());if(!Array.isArray(be)||!be.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(be),le("주소록 "+be.length+"건을 열었습니다.")}}))}})]}),U&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!U.regional&&F.jsx("button",{type:"button",disabled:!!X,onClick:he,children:"주변 지도 보기"}),jo.weather&&F.jsx("button",{type:"button",disabled:!!X,onClick:ue,children:"현재 예보 조회"})]})]}),X&&F.jsx("div",{role:"status",children:X}),Ae&&F.jsx("div",{role:"status",className:"ns-notice",children:Ae}),S&&F.jsxs(F.Fragment,{children:[we&&te?F.jsx(Lr,{addressPin:Ca(U),data:j,offset:k,setOffset:J=>{_(),ce(null),C(J)},bearing:fe,dimensions:[we,te]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&F.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:Y,onChange:J=>se(J.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",re!=null&&" · 도로 평행 "+Math.round(fe*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[re!=null&&F.jsx("button",{type:"button","aria-pressed":N==null,onClick:()=>$(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((J,pe)=>F.jsx("button",{type:"button","aria-pressed":(re==null?fe:N)===pe*90,onClick:()=>$(pe*90),children:J},J))]}),me&&F.jsx("small",{className:"ns-street",children:me}),S&&re==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",fe,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:fe,onChange:J=>$(+J.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),de("계절",{now:"현재",...Ir},I,J=>{B(J),ce(null)}),de("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},V,O),F.jsx("b",{children:"날씨"}),de("날씨",uo,ye?"":L,J=>{E(J),ce(null)}),ye&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[uo[ye.weather]," · ",ye.temperature," °C · 풍속 ",ye.wind," m/s"]}),F.jsxs("small",{children:[ye.time.replace("T"," ")," 한국 시각부터 ",ye.periodHours,"시간 예보 · 강수량 ",ye.precipitation,"mm"]}),ho(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",U?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Y&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),ve&&G?.data===j&&Y&&G.bearing===fe&&G.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",ve.buildings,"개",ve.illustrated?" · 대장 면적 기반 배치 추정 "+ve.illustrated+"개":""," · 겹친 윤곽 ",ve.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",ve.cutRoads,"곳",ve.cutBridges?" · 교량 "+ve.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{W(),x(Yn),i(null),d(""),O("now"),B("now"),E("clear"),c(R()?.light()),l()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!X,onClick:ge,children:"3D에 적용"})]})]})]})}function _r(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,f=1/0,l=-1/0;for(const c of i.points){if(!Number.isFinite(c?.[0])||!Number.isFinite(c?.[1])){a=NaN;break}a=Math.min(a,c[0]),s=Math.max(s,c[0]),f=Math.min(f,c[1]),l=Math.max(l,c[1])}if(!(s-a>=6&&l-f>=6&&s-a<=250&&l-f<=250))continue;const o=Math.hypot(Math.max(a-t,t-s,0),Math.max(f-r,r-l,0));o<130&&n.push({dist:o,box:[(a+s)/2,(f+l)/2,(s-a)/2,(l-f)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const Nr=`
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
`;function Vr(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const f of t)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let l=1;l<f.points.length;l++){const[o,c]=f.points[l-1],u=f.points[l][0]-o,h=f.points[l][1]-c,d=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let g=0;g<d;g++){const p=(g+.5)/d,m=Math.floor(o+u*p-r[0]+80),x=Math.floor(r[1]-c-h*p+80);if(m<0||m>=160||x<0||x>=160)continue;const b=4*(160*x+m),v=e[b],y=e[b+1],M=e[b+2];e[b+3]!==255||y<55||y>175||Math.max(v,y,M)-Math.min(v,y,M)>36||n.set(b,[y-v,y-M])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(f=>i.map(l=>l[f]).sort((l,o)=>l-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([f,l])=>Math.abs(f-a)<=7&&Math.abs(l-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Tr(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:l}=e;return i.drawImage(e.texture.image,a-r[0]+80,r[1]-s+80,f-a,s-l),Vr(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function Wr(e,t){const r=[];for(const i of e||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const f=s[0]-a[0],l=s[1]-a[1];Math.hypot(f,l)<2||r.push([a[0],a[1],f,l])}const n=([i,a,s,f])=>Math.hypot(i+s/2-t[0],a+f/2-t[1]);return r.sort((i,a)=>n(i)-n(a)).slice(0,8)}function Or(e,t,r,n){if(!(n>0))return[];const i=e.filter(f=>f.jimok==="과"&&f.points?.length>=3).map(f=>({a:f,d:He(f,t,!0)})).filter(f=>f.d<r*r).sort((f,l)=>f.d-l.d),a=[];let s=3200;for(const{a:f}of i){const[l,o]=js(f.points),c=Math.hypot(l,o),u=l/c,h=o/c,d=([w,k])=>w*u+k*h,g=([w,k])=>k*u-w*h,p=w=>{const k=f.points.map(w),C=Math.min(...k),U=Math.max(...k);return[(C+U)/2,(U-C)/2]},[m,x]=p(d),[b,v]=p(g),y=Math.max(1.3-x,d(t)-m-r),M=Math.min(x-1.3,d(t)-m+r),z=Math.max(1.3-v,g(t)-b-r),S=Math.min(v-1.3,g(t)-b+r);for(let w=Math.ceil(y/5);w<=M/5&&s>0;w++)for(let k=Math.ceil(z/4);k<=S/4&&s>0;k++,s--){const C=[u*(m+w*5)-h*(b+k*4),h*(m+w*5)+u*(b+k*4)],U=Math.hypot(C[0]-t[0],C[1]-t[1]);if(U>r)continue;const P=Yo(f.points,C,!0);!P.inside||P.min<1.69||f.holes?.some(j=>{const I=Yo(j,C,!0);return I.inside||I.min<1.69})||a.push({p:C,d:U})}if(!s)break}return a.sort((f,l)=>f.d-l.d).slice(0,n*5).map(f=>f.p)}const Is=14,Vt=34,po=135,yn=1.24,Ds=e=>e/2+(e<=6?2.1:4.6);function Jo(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Vt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=Vt-2;s++){const f=s/Vt,l=r(e.en.map((o,c)=>o+(t.en[c]-o)*f),1.14);if(!l||e.top+(t.top-e.top)*f-2.48*f*(1-f)-l.y<5)return}const a=new ot(0,1,0);for(let s=0;s<e.studs.length;s++){const f=e.studs[s],l=t.studs[s];let o=new ot(f[0],e.top,f[2]);for(let c=1;c<=i;c++){const u=c/i,h=new ot(f[0]+(l[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(l[2]-f[2])*u),d=h.clone().sub(o),g=d.length(),p=new Li().setFromUnitVectors(a,d.normalize()),m=h.clone().lerp(o,.5);n.push([m.x,m.y,m.z,.032,g,.032,0,2698545,!1,p]),o=h}}return!0}const Fn=(e,t)=>e[0]-t[0]||e[1]-t[1],Et=e=>e[0]+","+e[1],Gr=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},Hr=Math.tan(Math.PI/8);function Qo(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1],f=n*a+i*s;return f>0&&Math.abs(n*s-i*a)<=f*Hr}const qr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function ea(e){return Fs(e)}const Xr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Yr(e,t){return!Xr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function $r(e){if(e.roads.length<2)return e;const t=new Map;if(Fs(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const a=new Set,s=[];for(const f of i){const l=t.get(f);l?a.has(l)||(a.add(l),s.push(l)):s.push(f)}return s}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function Fs(e,t,r){const n=[],i=new Map;for(const l of e){if(!l?.points?.length||!l.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of l.points){const h=o.at(-1);(!h||Fn(h,u))&&o.push(u)}if(o.length<2)continue;const c={...l,points:o,sourceRoad:l};n.push(c);for(const u of[0,o.length-1]){const h=Et(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:c,i:u})}}for(const{points:l}of n)for(let o=1;o<l.length-1;o++)i.delete(Et(l[o]));if(r&&r.length>e.length){const l=new Set(e);for(const o of r)if(!l.has(o))for(const c of o.points)i.get(Et(c))?.some(u=>u.row.bridge)&&i.delete(Et(c))}const a=new Map;for(const l of i.values()){if(l.length!==2)continue;const[o,c]=l;if(o.row===c.row||!qr(o.row,c.row)||t&&!Yr(o.row,c.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];Qo(u(o),o.row.points[o.i],u(c))&&a.set(Et(o.row.points[o.i]),l)}const s=new Set,f=[];for(const l of n){if(s.has(l))continue;const o=a.has(Et(l.points[0]));if(o&&a.has(Et(l.points.at(-1)))||t&&!o&&!a.has(Et(l.points.at(-1))))continue;const c=[];let u=l,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),c.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const x of p){const b=d.at(-1),v=d.at(-2);b&&!Fn(b,x)||(v&&Gr(v,b,x)&&Math.hypot(x[0]-v[0],x[1]-v[1])<2e3&&d.pop(),d.push(x))}const m=a.get(Et(p.at(-1)))?.find(x=>x.row!==u);u=m?.row,h=!!m?.i}Fn(d[0],d.at(-1))>0&&d.reverse();const g={...l.sourceRoad,points:d};if(t){if(c.length>1)for(const p of c)t.set(p,g)}else f.push(g)}if(!t){for(const l of n)s.has(l)||f.push(l.sourceRoad);return f.sort((l,o)=>Fn(l.points[0],o.points[0])||Fn(l.points.at(-1),o.points.at(-1))||l.width-o.width)}}function Kr(e){if(!e.some(i=>i[8]))return new Ko;const t=new Ko(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const a=r.getX(i),s=r.getZ(i),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const l=Math.hypot(a,s);r.setX(i,f*a/l),r.setZ(i,f*s/l),n.getY(i)||n.setXYZ(i,a/l,0,s/l)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function Rs(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,a=Math.min(t.half,r.r*.88)*Math.abs(i),s=e.get(r.line)||[];for(const f of[-1,1]){const l=n+f*r.r/i,o=Math.min(1.5,.38*r.r);l<-o||l>t.length+o||s.push({c:t,side:f,at:l,half:a})}s.length&&e.set(r.line,s)}function Zr(e,t,r,n){if(!t?.length)return[];const{a:i,b:a,normalA:s,normalB:f,side:l,width:o}=e,c=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(v,y=c)=>v.map((M,z)=>M-l*(o/2+.15)*y[z]),h=u(i,s),d=u(a,f),[g,p]=r(h),[m,x]=r(d),b=[];for(const v of t){if(v.side!==l)continue;const{c:y,at:M,half:z}=v,S=(m-g)*y.dz-(x-p)*y.dx;if(Math.abs(S)<.76*Math.hypot(m-g,x-p)||Math.abs(S)<.01)continue;const w=((y.x-g)*y.dz-(y.z-p)*y.dx)/S,k=(g-y.x+(m-g)*w)*y.dx+(p-y.z+(x-p)*w)*y.dz;if(Math.abs(k-M)>1.6)continue;const C=w*n,U=z*n/Math.abs(S);if(C+U+1.2<0||C-U-1.2>n)continue;const P=h.map((B,V)=>B+(d[V]-B)*w),j=(d[0]-h[0])/n,I=(d[1]-h[1])/n;b.push({lo:C-U,hi:C+U,point:P,tx:j,tz:I})}return b}function Jr(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:a,tx:s,tz:f})=>{if(t<=n-1.2||t>=i+1.2)return!1;const l=Math.hypot(s,f);for(let o=1;o<e.points.length;o++){const[c,u]=e.points[o-1],h=e.points[o][0]-c,d=e.points[o][1]-u,g=h*f-d*s;if(!g||Math.abs(g)<.5*l*Math.hypot(h,d))continue;const p=((a[0]-c)*f-(a[1]-u)*s)/g;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const m=((a[0]-c)*d-(a[1]-u)*h)/g;if(Math.abs(m)<=(i-n)/2)return!0}return!1})}function Qr(e,t){const r=[];for(const{lo:i,hi:a}of e)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<t-.001&&r.push(s);function n(i){let a=0;for(const{lo:s,hi:f}of e)a=Math.max(a,1-Math.max(s-i,i-f,0)/1.2);return a}return{rows:r,depth:n}}const Ce=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),el=new Set(["school","university","kindergarten","college"]),tl=new Set(["civic","government","public","hospital","train_station"]),nl=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Es=new Set(["greenhouse","glasshouse"]),Ls=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),_s=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Ns=new Set(["retail","supermarket","commercial","office","hotel"]),ta=new Set(["factory","industrial","manufacture"]),na=new Set(["warehouse","hangar","shed"]);function Vs(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(zt(e))/2,span:t}}function Ts(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,a=0,s=0,f=e.shops?.length||0,l=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:g,span:p}=Vs(h?.points),m=Number(h?.height)||0,x=Number(h?.floors||h?.levels||h?.housingFloors)||0,b=r.length>0&&Array.isArray(h?.points)&&h.points.length>0&&r.some(v=>He(v,h.points[0],!0)===0);(m>=16||x>=5)&&l++,h?.industrial===!0||ta.has(d)||na.has(d)||!h?.residential&&(b||!d&&x<=3&&(!m||m<=15)&&(p>=20&&g>=240||(x===1||!x&&m>0&&m<=9.5)&&p>=18&&g>=200))&&h?.industrial!==!1?(n++,i+=g,o+=g):Es.has(d)||Ls.has(d)?(a++,o+=g):_s.has(d)||h?.residential&&x>0&&x<=3?(s++,o+=g):Ns.has(d)?(f++,o+=g):(h?.residential||d==="apartments")&&(o+=g)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&n>=1||n>=3&&(n>=(s+f)*.35||i>=o*.4)||n>=2&&i>=1400&&f<=3&&l<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&s>=1)&&l<=2&&f<4?"rural":t.length>=3||f>0||l>0?"urban":null}function Ws(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([s,f],[l,o])=>[s+l/n.length,f+o/n.length],[0,0]);if(!r.some(s=>He(s,i,!0)===0&&n.every(([f,l])=>He(s,[.8*f+.2*i[0],.8*l+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:f}=Vs(n),l=f/s;if(s>=22&&l>=4&&l<=10&&s>=3.5*l&&n.every(([o,c],u)=>{const[h,d]=n[(u+1)%4],[g,p]=n[(u+3)%4];return Math.abs((h-o)*(g-o)+(d-c)*(p-c))<.06*f}))return Ce.greenhouse}return Ce.barn}function ol(e,t,{kind:r,levels:n,hall:i,district:a,area:s=0,span:f=0,inIndustrialZone:l=!1,crops:o}={}){const c=Ce,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return c.apartment;if(Es.has(u))return c.greenhouse;if(Ls.has(u))return c.barn;if(nl.has(u))return c.religious;if(el.has(u))return c.school;if(tl.has(u))return c.civic;if(e.industrial===!0)return na.has(u)?c.warehouse:ta.has(u)?c.factory:i>=32&&n===1?c.warehouse:c.factory;if(u==="apartments")return c.apartment;if(_s.has(u))return c.house;if(u==="office"||u==="hotel")return n<=4?c.shop:c.other;if(Ns.has(u))return c.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return c.other;if(e.residential)return n>=5||t>=16?c.apartment:c.house;if(!l&&n===1){const h=Ws(e,t,o);if(h)return h}if(e.industrial!==!1){if(na.has(u))return c.warehouse;if(ta.has(u))return c.factory;if(i>0&&n===1)return i>=32?c.warehouse:c.factory}return e.size?c.other:(l||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||s>=420)&&n===1?c.warehouse:c.factory:a==="rural"?n===1&&f>=17&&s>=150&&e.industrial!==!1?c.warehouse:n<=2&&t<=9?c.house:n<=4?c.shop:c.other:a==="urban"?n<=8&&t<=30?c.shop:c.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?c.shop:c.other}const Os=new Set(["primary","secondary","tertiary"]),Gs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),al=new Set(["asphalt","paved"]),sl=new Set(["driveway","parking_aisle","alley"]),il=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),mo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_n=e=>e!=null&&!["no","false","0"].includes(String(e));function rl(e){return e.frontage===!1?!1:(Os.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_n(e.bridge)&&!_n(e.tunnel)&&!e.tracktype&&!_n(e.ramp)&&!_n(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Gs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function oa(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function Io(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?oa(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&oa(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function ll(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(mo))continue;let a=0,s=0;for(const[o,c]of i)a+=o,s+=c;const f=Number(n.floors??n.levels??n.housingFloors)||0,l=il.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/i.length,s/i.length,l])}return t}function cl(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))mo(r?.point)&&t.push(r.point);return t}function fl({a:e,dx:t,dy:r,length:n},i,a){let s=0,f=0;for(const[l,o,c]of i){const u=l-e[0],h=o-e[1],d=u*t+h*r;if(d>=-30&&d<=n+30&&Math.abs(t*h-r*u)<=60){if(++s>=3)return!0;c&&f++}}return!!(s>=2&&(f>=1||a.some(([l,o])=>{const c=l-e[0],u=o-e[1],h=c*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*c)<=48})))}function ul({line:e,a:t,dx:r,dy:n,length:i},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||sl.has(e.service)||e.surface&&!al.has(e.surface)||a.length<6)return!1;let f=0,l=0,o=0;for(const[c,u,h]of a){const d=c-t[0],g=u-t[1],p=d*r+g*n,m=Math.abs(r*g-n*d);p>=-25&&p<=i+25&&m<=55&&(f++,h&&o++,p>=-18&&p<=i+18&&m<=36&&l++)}return!!(a.length>=10&&f>=6&&l>=3||f>=4&&l>=2&&(o>=2||s.some(([c,u])=>{const h=c-t[0],d=u-t[1],g=h*r+d*n;return g>=-25&&g<=i+25&&Math.abs(r*d-n*h)<=45})))}function hl(e,t){const{line:r,a:n,dx:i,dy:a,length:s}=e;let f=0,l;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const c=o.a[0]-n[0],u=o.a[1]-n[1],h=c*i+u*a,d=h+o.length*(o.dx*i+o.dy*a),g=Math.max(0,Math.min(h,d)),p=Math.min(s,Math.max(h,d));if(p<=g)continue;const m=p-g<Math.min(4,.6*s,.6*o.length);if(m&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((g+p)*.5-h)/(d-h),b=i*u-a*c+x*o.length*(i*o.dy-a*o.dx),v=(r.width+o.line.width)*.5;if(Math.abs(b)<v*.55||Math.abs(b)>v+10)continue;const y=b>0?1:2;if(m){const M=l;if(l={q:o,side:y,span:p-g},!M||M.side!==y||M.q.line!==o.line||M.q.index+1!==o.index||M.q.dx*o.dx+M.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||M.span+p-g<s-1e-8)continue}f|=y}return f}function dl(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function pl(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=ll(t),n=cl(e.shops),i=Ts(e)==="urban",a=[],s=[];let f=2048;const l=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!rl(u)||!Array.isArray(u.points))continue;const h=Io(u,1),d=Io(u,-1),g=h!==null||d!==null;(h||d?l:o).push({line:u,explicit:g})}for(const{line:u,explicit:h}of l.concat(o).slice(0,130)){const d=_n(u.oneway)||u.paintFlow==="one-way";for(let g=1;g<u.points.length&&f>0&&a.length<768;g++,f--){const p=u.points[g-1],m=u.points[g];if(!mo(p)||!mo(m))continue;const x=m[0]-p[0],b=m[1]-p[1],v=Math.hypot(x,b);v>=.05&&a.push({line:u,explicit:h,oneway:d,index:g,a:p,b:m,dx:x/v,dy:b/v,length:v})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:h,a:d,b:g,dx:p,dy:m,explicit:x}=u,b=h.lanes>=4&&h.width>=10&&(Gs.has(h.surface)||!h.surface&&i),v=Os.has(h.roadClass)&&h.width>=5&&(b||fl(u,r,n)),y=i&&ul(u,r,n);if(!x&&!v&&!y)continue;const M=hl(u,a),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||Io(h,S)===!1)continue;const w=oa(h,S)??z,k=S*(h.width*.5+w*.5+.15),C=([j,I])=>[j-m*k,I+p*k],U={a:C(d),b:C(g),width:w,owner:h,side:S},P=c.get(S);if(P?.line===h&&dl(P,{...u,edge:U},k),c.set(S,{...u,edge:U}),s.push(U),s.length===384)return s}}return s}const Ea=e=>Number.isFinite(e)&&Math.abs(e)<=St+.01,ml=e=>Array.isArray(e)&&e.length===2&&Ea(e[0])&&Ea(e[1]),ba=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(ml),Do=e=>ba(e,3)&&Math.abs(zt(e))>2,Fo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],go=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),aa=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function gl({latitude:e,longitude:t}={}){const r=[[0,-St],[0,St],[1,-St],[1,St]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(t+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,i)=>r.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function lo(e,t,r,n){const i=go(t,r);if(i<2)return!1;const a=(r[0]-t[0])/i,s=(r[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,l=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=f(e.a),c=f(e.b);return Math.min(o,c)>=-1.5&&Math.max(o,c)<=i+1.5&&Math.abs(o-c)>=.96*go(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=n}function vl(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const f=aa(s.a,s.b,.5);for(const l of r){const o=l.points;if(a-=o.length,a<0)return;if(l.holes?.length||!o.some((h,d)=>{const g=o[(d+1)%o.length];return!n(h,g)&&lo(s,h,g,8)}))continue;const c=He(l,f,!0);if(c<.25||c>64)continue;i.every(h=>!ba(h?.points,2)||(a-=h.points.length,a<0)?!1:He(h,f,!1)>(Math.sqrt(c)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function xl(e){const t=[],r=gl(e?.origin||{}),n=new Set;let i=1600;function a(o,c,u,h=!1,d,g=!1,p=!1){const m=go(o,c);if(m<.5||m>i||t.length>=160||r(o,c))return;const x=[o,c].map(b=>b.map(v=>Math.round(v*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),i-=m,t.push({a:o.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&g?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of Fo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!ba(o.points,2)))for(let c=1;c<o.points.length;c++){if(o.inferred){const u=o.points[c-1],h=o.points[c];if(r(u,h)||t.some(d=>lo(d,u,h,1.6)||lo({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[c-1],o.points[c],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=Fo(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Do(o.points))return!1;const c=o.housingFloors??o.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(zt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return vl(e,t,s,r),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let l=5e5;for(const o of Fo(e.estates,20)){if(!Do(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:c,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Do))continue;const h=u.reduce((g,p)=>g+p.length,c.length),d=g=>(l-=h,l>=0&&He(o,g,!0)===0);if(!s.some(g=>g.points.every(d))){if(l<0)break;continue}for(let g=0;g<c.length;g++){const p=c[g],m=c[(g+1)%c.length],x=go(p,m);if(r(p,m))continue;for(const w of f)!w.residential&&lo(w,p,m,1.5)&&(w.residential=!0);if(x<6||t.length>=160||i<.5)continue;const b=(m[0]-p[0])/x,v=(m[1]-p[1])/x,y=w=>(w[0]-p[0])*b+(w[1]-p[1])*v,M=w=>Math.abs((w[0]-p[0])*v-(w[1]-p[1])*b)<1.5;if(t.some(w=>M(w.a)&&M(w.b)&&Math.min(y(w.a),y(w.b))<x&&Math.max(y(w.a),y(w.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let w=0;w<z&&(a(aa(p,m,w/z+S),aa(p,m,(w+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));w++);}}return t}const bl=new Set(["primary","secondary","tertiary","trunk","minor","service"]),La=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),_a=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function yl(e,t,r,n,i,a){const s=a*a;for(const f of e){const l=f.b[0]-f.a[0],o=f.b[1]-f.a[1],c=Math.hypot(l,o);if(c<.4||Math.abs((l*n+o*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*l+(r-f.a[1])*o)/(c*c))),h=f.a[0]+l*u-t,d=f.a[1]+o*u-r;if(h*h+d*d<=s)return!0}return!1}function wl(e,t,r,n,i){for(const a of e){if(a.owner!==t||a.side!==r)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],l=s*s+f*f;if(l<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*f)/l;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function Ml(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!bl.has(f.roadClass)||La.has(f.highway)||La.has(f.subclass))continue;const l=Number(f.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=l*.5;for(let c=1;c<f.points.length&&a.length<96&&s>=4;c++){const u=f.points[c-1],h=f.points[c];if(!_a(u)||!_a(h))continue;const d=h[0]-u[0],g=h[1]-u[1],p=Math.hypot(d,g);if(p<3.5)continue;const m=d/p,x=g/p,b=Math.max(1,Math.ceil(p/6));for(const v of[1,-1]){const y=-x*v,M=m*v,z=[];for(let S=0;S<b;S++){const w=S/b,k=(S+1)/b,C=(w+k)*.5,U=u[0]+d*C,P=u[1]+g*C;if(Math.max(Math.abs(U),Math.abs(P))>St-4)continue;const j=wl(r,f,v,U,P),I=i(U+y*o,P+M*o),B=i(U+y*(o+j+4.5),P+M*(o+j+4.5)),V=i(U+y*(o+j+9),P+M*(o+j+9));if(![I,B,V].every(Number.isFinite))continue;const O=V-I,L=B-I;let E=null,N=0,$=0;if(O>=2&&L>=.65?(E="retaining",N=o+(j>0?j+.42:.52),$=Math.min(4.2,Math.max(2,Math.round(O*10)/10))):O<=-2&&L<=-.65&&j===0&&(E="guardrail",N=o+.36,$=.83),!E)continue;const Y=U+y*N,se=P+M*N;if(yl(n,Y,se,m,x,2.4))continue;const re=z[z.length-1];re&&re.kind===E&&Math.abs(re.offsetDist-N)<.35&&Math.abs(re.t1-w)<1e-6?(re.t1=k,re.height=Math.max(re.height,$)):z.push({t0:w,t1:k,kind:E,offsetDist:N,height:$})}for(const S of z){if(a.length>=96||s<4)break;const w=(S.t1-S.t0)*p;if(w<4)continue;const k=Math.min(w,s),C=S.t0+k/p,U=[u[0]+d*S.t0+y*S.offsetDist,u[1]+g*S.t0+M*S.offsetDist],P=[u[0]+d*C+y*S.offsetDist,u[1]+g*C+M*S.offsetDist];s-=k,a.push({a:U,b:P,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function Hs(e,t,r,n,i=[0,0],a,s=null,f=null){const l=pl(e),o=xl(e),c=[],u=s?Ml(e,s,l,o):[];if(!l.length&&!o.length&&!u.length&&!(f&&e.walkFronts?.length))return c;const h=(k,C)=>k&&k[0]*k[0]+k[1]*k[1]>4/3?Math.hypot(...k)*(C/2+.15):0,d=l.reduce((k,C)=>Math.max(k,C.width*.5+.75,h(C.normalA,C.width),h(C.normalB,C.width)),2),g=new Map,p=k=>Math.floor(k/14),m=e.full||e;let x=42e3,b=12e5;function v(k,C,U=!1,P=!1,j=!1,I=!1){const B=k.points;if(!B?.length)return;let V=1/0,O=1/0,L=-1/0,E=-1/0;for(const[Y,se]of B)V=Math.min(V,Y),L=Math.max(L,Y),O=Math.min(O,se),E=Math.max(E,se);const N=C+d,$={row:k,r:C,closed:U,gate:P,building:j,road:I,cost:B.length+(k.holes||[]).reduce((Y,se)=>Y+se.length,0)};for(let Y=p(V-N);Y<=p(L+N);Y++)for(let se=p(O-N);se<=p(E+N);se++){if(--x<0)return;const re=Y*100+se;g.has(re)||g.set(re,[]),g.get(re).push($)}}for(const k of m.roads||[])k.bridge||v(k,Math.min(20,k.width/2||2.5)+.33,!1,!1,!1,!0);for(const k of m.buildings||[])v(k,.32,!0,!1,!0);for(const k of e.extra||[])v(k,.32,!0,!1,!0);for(const k of m.land||[])["water","beach"].includes(k.kind)&&v(k,.3,!0);for(const k of e.gates||[])v({points:[k]},2.5,!1,!0);const y=new Set;for(const k of e.roads||[])!k.bridge&&He(k,i,!1)<(k.width/2)**2&&y.add(k);const M=(k,C,U,P,j,I=!1,B="walk",V=C)=>{const[O,L]=t(k);if(Math.max(Math.abs(k[0]),Math.abs(k[1]))+C>St||ma(e,k)||!y.has(U)&&Math.abs(O)<r/2+C+1&&Math.abs(L)<n/2+C+1)return!1;const E=B==="guardrail"||B==="retaining";for(const{row:N,r:$,closed:Y,gate:se,building:re,road:fe,cost:me}of g.get(p(k[0])*100+p(k[1]))||[]){if(N===U||se&&B==="walk"||I&&re)continue;if((b-=me)<0)return!1;const ye=se?(N.points[0][0]-k[0])**2+(N.points[0][1]-k[1])**2:He(N,k,Y),ce=E&&fe?Math.max(.5,$-.33+V+.08):$+C;if(ye<ce*ce&&!(j.length&&Jr(N,P,j)))return!1}return!0},z=(k,C,U,P,j,I,B,V)=>{if(M(k,C,I,B,V))return U;if(!M(k,C,I,B,V,!0))return 0;const O=k[0]-P*(U*.5+.15),L=k[1]-j*(U*.5+.15),E=(g.get(p(k[0])*100+p(k[1]))||[]).filter($=>$.building);for(const $ of E)if((b-=$.cost)<0||He($.row,[O,L],!0)<.22*.22)return 0;const N=[U,1.5,1.15,.85].filter(($,Y,se)=>$<=U&&(Y===0||se[Y-1]-$>.05));e:for(const $ of N){const Y=($+.15)*.5,se=O+P*Y,re=L+j*Y;for(const fe of E){if((b-=fe.cost)<0)return 0;if(He(fe.row,[se,re],!0)<(Y+.12)**2)continue e}return $}return 0};let S=9e3;function w(k){const{a:C,b:U,owner:P,kind:j="walk",residential:I,side:B,normalA:V,normalB:O}=k,L=k.width??(j==="hedge"?.76:I?.5:.24),E=U[0]-C[0],N=U[1]-C[1],$=Math.hypot(E,N);if(!($>.05))return;const Y=Math.ceil($/1.25),se=oe=>[C[0]+E*oe/Y,C[1]+N*oe/Y],re=j==="walk"?-N/$*(B||1):0,fe=j==="walk"?E/$*(B||1):0,me=j==="walk"&&P?Zr(k,a?.get(P),t,$):[],ye=Math.hypot(L/2,$/(2*Y)),ce=h(V,L),Ae=h(O,L),le=ce&&!M(C,ce,P,0,me,!1,j,L/2),X=Ae&&!M(U,Ae,P,$,me,!1,j,L/2);let ie=-1,T=L;for(let oe=0;oe<=Y;oe++){if(--S<0||b<0||x<0||c.length>=420)return;const Se=oe<Y&&!(oe===0&&le)&&!(oe===Y-1&&X)?j==="walk"?z(se(oe+.5),ye,L,re,fe,P,(oe+.5)*$/Y,me):M(se(oe+.5),ye,P,(oe+.5)*$/Y,me,!1,j,L/2)?L:0:0;if(Se>0)ie<0?(ie=oe,T=Se):Se<T&&(T=Se);else if(ie>=0){if((oe-ie)*$/Y>=Math.min($,j==="retaining"?4.8:j==="guardrail"?3.2:j==="walk"?1.6:.8)){const ve={a:se(ie),b:se(oe),kind:j,width:L,...k.height!=null?{height:k.height}:{},...k.agri?{agri:!0}:{},...k.stone?{stone:!0}:{},residential:I,side:B,dropA:ie>0,dropB:oe<Y,...j==="walk"&&T<L-1e-6?{backLimit:T-L*.5}:{},normalA:ie===0?V:null,normalB:oe===Y?O:null},Ue=ie*$/Y;if(me.length&&(ve.bands=me.filter(Me=>Me.hi+1.2>Ue&&Me.lo-1.2<oe*$/Y).map(Me=>({lo:Me.lo-Ue,hi:Me.hi-Ue}))),j==="walk"&&(ve.normalA||ve.normalB)){const Me=je=>je?(E*je[0]+N*je[1])/$:0,ze=B*(Me(ve.normalB)-Me(ve.normalA)),Pe=(oe-ie)*$/Y,Be=ve.backLimit??L/2;Pe+Math.min((-L/2-.15)*ze,Be*ze)>.001?c.push(ve):ze<0&&ve.dropA!==ve.dropB&&!ve.bands?.length&&(ve.backLimit=Math.min(Be,(Pe-.02)/-ze),c.push(ve))}else c.push(ve)}ie=-1,T=L}}}for(const k of l)w(k);for(const{a:k,b:C,width:U}of c)v({points:[k,C]},U/2);for(const k of o)w(k);for(const k of u)w(k);if(f&&e.walkFronts?.length){const k=c.length;for(const C of c)C.kind!=="walk"&&v({points:[C.a,C.b]},C.width/2+.25);for(const C of e.walkFronts)w(C);for(const C of c.splice(k))Math.hypot(C.a[0]-C.b[0],C.a[1]-C.b[1])>=2&&f.push(C)}return c}const Ro=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Na(e,t){const r=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let l=1;l<a.points.length;l++){const[o,c]=a.points[l-1],[u,h]=a.points[l],d=Math.hypot(u-o,h-c);d<.01||(r.push({line:a,x:o,z:c,u,v:h,start:f,length:d,r:s,dx:(u-o)/d,dz:(h-c)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(c,h)-s,high:Math.max(c,h)+s}),f+=d)}}function i(a,s,f,l,o){const c=a.r>=Ro(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/l,d=Math.min(18,h);let g=u-d,p=u+d;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([g,p]),t.set(a.line,x)}if(!c)return;const m=n.get(a.line)||[];if(h>18){let x=Math.max(-s,-h),b=Math.min(a.length-s,h);const v=a.dx*f.dx+a.dz*f.dz;if(Math.abs(v)>1e-8){const y=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,M=a.r*l+.55,z=(-M-y)/v,S=(f.length+M-y)/v,w=(-.55-y)*v,k=(f.length+.55-y)*v,C=(f.r+.55)*l;x=Math.max(x,Math.min(z,S),Math.min(w,k)-C),b=Math.min(b,Math.max(z,S),Math.max(w,k)+C)}b>x&&(g=Math.min(g,a.start+s+x),p=Math.max(p,a.start+s+b))}m.push([g,p]),n.set(a.line,m)}r.sort((a,s)=>a.left-s.left);for(let a=0;a<r.length;a++){const s=r[a];for(let f=a+1;f<r.length&&r[f].left<=s.right;f++){const l=r[f];if(s.line===l.line||s.high<l.low||s.low>l.high||s.r<Ro(s.line)&&l.r<Ro(l.line)&&!t||s.line.bridge===!0!=(l.line.bridge===!0))continue;const o=s.dx*l.dz-s.dz*l.dx,c=Math.abs(o);if(c<.14)continue;const u=l.x-s.x,h=l.z-s.z,d=(u*l.dz-h*l.dx)/o,g=(u*s.dz-h*s.dx)/o,p=l.r+(s.line.roadClass&&l.line.roadClass?1.2:0),m=s.r+(s.line.roadClass&&l.line.roadClass?1.2:0);if(d<-p||d>s.length+p||g<-m||g>l.length+m)continue;const x=Math.abs(s.dx*l.dx+s.dz*l.dz);i(s,d,l,c,x),i(l,g,s,c,x)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const sa=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),kl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Sl(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||sa.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[l,o]=a.points[f-1],[c,u]=a.points[f],h=Math.hypot(c-l,u-o);h<.05||r.push({line:a,x:l,y:o,dx:(c-l)/h,dy:(u-o)/h,len:h,r:s})}}if(!r.length)return e;let n=!1;const i=e.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||sa.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let l=null;for(const c of[0,s.length-1]){const u=s[c],h=s[c===0?1:c-1],d=u[0]-h[0],g=u[1]-h[1],p=Math.hypot(d,g);if(p<.05)continue;const m=d/p,x=g/p;let b=!1,v=null,y=1/0;for(const M of r){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,w=M.y+M.dy*z,k=Math.hypot(S-u[0],w-u[1]);if(k<=.05){b=!0;break}if(k>M.r+1.8)continue;const C=m*M.dy-x*M.dx;if(Math.abs(C)<.24)continue;const P=M.x-u[0],j=M.y-u[1],I=(P*M.dy-j*M.dx)/C,B=(P*x-j*m)/C,V=M.r+Math.max(2.4,f*.8);if(I<=0||I>V||B<-.8||B>M.len+.8)continue;const O=Math.max(0,Math.min(M.len,B)),L=I+Math.abs(B-O);L<y&&(y=L,v=[M.x+M.dx*O,M.y+M.dy*O])}!b&&v&&(l??=s.map(M=>[M[0],M[1]]),l[c]=v)}if(!l)return a;n=!0;const o={...a,points:l};return t?.set(a,o),o});return n?i:e}function zl(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const f of e){const l=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||sa.has(f.roadClass)||kl.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(l>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let c=1;c<o.length;c++){const[u,h]=o[c-1],[d,g]=o[c],p=Math.hypot(d-u,g-h);p>=1.2&&r.push({line:f,x:u,z:h,u:d,v:g,len:p,r:l,dx:(d-u)/p,dz:(g-h)/p})}}if(r.length<2)return[];const n=new Map,i=72;let a=null;for(let f=0;f<r.length;f++){const l=r[f];for(let o=f+1;o<r.length;o++){const c=r[o];if(l.line===c.line)continue;const u=l.dx*c.dz-l.dz*c.dx;if(Math.abs(u)<.32)continue;const d=c.x-l.x,g=c.z-l.z,p=(d*c.dz-g*c.dx)/u,m=(d*l.dz-g*l.dx)/u;if(p<-c.r*.6||p>l.len+c.r*.6||m<-l.r*.6||m>c.len+l.r*.6)continue;const x=l.x+l.dx*Math.max(0,Math.min(l.len,p)),b=l.z+l.dz*Math.max(0,Math.min(l.len,p)),v=x*x+b*b;if(a&&v>a.distance)continue;const y=Math.round(x*2)+":"+Math.round(b*2);let M=n.get(y);const z=[];if(p>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:p}),l.len-p>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-p}),m>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:m}),c.len-m>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-m}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,w)=>S.ang-w.ang);for(let S=0;S<z.length;S++){const w=z[S],k=z[(S+1)%z.length];if(w.line===k.line)continue;let C=k.ang-w.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const U=Math.round(w.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(U))continue;const P=Math.sin(C),j=Math.cos(C),I=(k.r+w.r*j)/P,B=(w.r+k.r*j)/P,V=Math.min(4.6,Math.max(1.8,Math.min(w.r,k.r)*.9)),O=V/Math.tan(C/2);if(I+O>w.avail+1.2||B+O>k.avail+1.2)continue;if(!M&&(M={centre:y,distance:v,corners:new Map},n.set(y,M),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const G of n.values())(!a||G.distance>a.distance)&&(a=G);const L=[-w.dz,w.dx],E=x+w.dx*I+L[0]*w.r,N=b+w.dz*I+L[1]*w.r,$=E+w.dx*O,Y=N+w.dz*O,se=E+k.dx*O,re=N+k.dz*O,fe=$+L[0]*V,me=Y+L[1]*V,ye=Math.atan2(Y-me,$-fe);let ce=Math.atan2(re-me,se-fe)-ye;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const Ae=4,le=[];for(let G=0;G<=Ae;G++){const Se=ye+ce*G/Ae;le.push([fe+Math.cos(Se)*V,me+Math.sin(Se)*V])}const X=E+(x-E)*.12,ie=N+(b-N)*.12,T=w.r<=k.r?w.line:k.line,oe=[];for(let G=0;G<Ae;G++)oe.push([[X,.1192,ie],[le[G][0],.1192,le[G][1]],[le[G+1][0],.1192,le[G+1][1]]]);M.corners.set(U,{line:T,tris:oe})}}}}const s=[];for(const f of[...n.values()].sort((l,o)=>l.distance-o.distance))if(s.length+f.corners.size<=i&&s.push(...f.corners.values()),s.length===i)break;return s}function qs(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of e){if(a>=t+r)break;const f=Math.max(0,(a-t)/r),l=Math.min(1,(s-t)/r);l<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(i,f),l,0]),i=l)}return i<1&&n.push([i,1,1]),n}function Xs(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],s=e[n-1],f=e[n+1],l=i-s[0],o=a-s[1],c=f[0]-i,u=f[1]-a,h=Math.hypot(l,o),d=Math.hypot(c,u);if(Math.min(h,d)<.01)continue;const g=1+(l*c+o*u)/(h*d);g<.5||t*Math.abs(l*u-o*c)/(h*d*g)>.45*Math.min(h,d)||(r[n]=[(o/h+u/d)/g,-(l/h+c/d)/g])}return r}const Cl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ys(e,t,r){const n=e.points;if(e.bridge||!Cl.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const s=[n[0]];let f=0;for(let l=1;l<n.length-1;l++){const o=n[l],[c,u]=o,h=c-n[l-1][0],d=u-n[l-1][1],g=n[l+1][0]-c,p=n[l+1][1]-u,m=Math.hypot(h,d),x=Math.hypot(g,p);f+=m;const b=Math.atan2(h*p-d*g,h*g+d*p),v=Math.abs(b);if(v<.045||v>1.96||Math.min(m,x)<.85){s.push(o);continue}const y=Math.tan(v/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(m,x)/y,Math.min(3.4,i*.29)/(1-Math.cos(v/2))),z=M*y,S=Math.max(3,Math.ceil(v/.063));if(M<a+3.2||S>r.left||t?.some(([j,I])=>j<f+z&&I>f-z)){s.push(o);continue}const w=h/m,k=d/m,C=Math.sign(b),U=c-w*z,P=u-k*z;s.push([U,P]);for(let j=1;j<S;j++){const I=v*j/S,B=M*Math.sin(I),V=C*M*(1-Math.cos(I));s.push([U+w*B-k*V,P+k*B+w*V])}s.push([c+z*g/x,u+z*p/x]),r.left-=S}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function ia(e){const t=$r(e),r=new Map,n=Sl(t.roads,r),i=n===t.roads?t:{...t,roads:n},a=new Map,s=Na(i.roads,a),f={left:640},l=i.roads.map((c,u)=>{const h=Ys(c,a.get(c),f);return h!==c&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:s};const o={...t,roads:l};return t.full&&(o.full={...t.full,roads:t.full.roads.map(c=>r.get(c)||c)}),{visual:o,junctions:Na(l)}}const Yt=1024,dt=Yt/2;let Al,jl;function Va(e=!1){const t=new Uint8Array(Yt*Yt*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(c,u,h,d,g,p){const m=Math.cos(g),x=Math.sin(g),b=Math.ceil(Math.abs(m*h)+Math.abs(x*d)),v=Math.ceil(Math.abs(x*h)+Math.abs(m*d)),y=1/(h*h),M=1/(d*d);for(let z=Math.max(4,Math.floor(u)-v);z<=Math.min(dt-5,u+v);z++){const S=z-u;for(let w=Math.max(4,Math.floor(c)-b);w<=Math.min(dt-5,c+b);w++){const k=w-c,C=m*k+x*S,U=m*S-x*k;if(C*C*y+U*U*M>1||e&&p&&!a&&Math.abs(U)>d*(1-C*C*y))continue;const P=(s+z*Yt+w)*4;p&&z>(a?54:88)?(t[P]=Math.min(225,e?p*(U>0?1.18:.71):Math.max(t[P],p*(U>0?1.04:.84))),t[P+2]=255):p||(t[P+1]=255),t[P+3]=255}}},l=function(c,u,h,d,g,p){const m=Math.cos(h)*d,x=Math.sin(h)*d;if(f(c+m*.5,u+x*.5,d*.56,g,h,0),c+=m,u+=x,p>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let v=-1;v<=1;v++){const y=h+b+v*(.48+n()*.6),M=v===0?.75+n()*.12:.55+n()*.24;l(c-v*v*m*.19,u-v*v*x*.19,y,d*M,g*.7,p-1)}}if(p<=2){const b=76+n()*66+.035*u;for(let v=0;v<(p?9:19);v++){const y=n()*6.283,M=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;f(c+Math.cos(y)*M,u+Math.sin(y)*M,z,z*(.34+.28*n()),y+n()*.8,b*(.58+n()*.58))}}},o=function(c,u,h,d,g,p){const m=Math.cos(h)*d,x=Math.sin(h)*d;f(c+m*.5,u+x*.5,d*.55,g,h,0);const b=c+m,v=u+x;if(p>0){const y=p>=3?3:2;for(let M=0;M<y;M++){const z=(M+.35)/y,S=c+m*z,w=u+x*z;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,w,C,d*(.54-.12*z)*(1+.18*n()),g*.66,p-1)}}o(b,v,h+(n()-.5)*.16,d*(.64+.1*n()),g*.72,p-1)}if(p<=2){const y=68+n()*58+.032*v,M=p?14:26;for(let z=0;z<M;z++){const S=h+(n()-.5)*2.35,w=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;f(b+Math.cos(S)*w,v+Math.sin(S)*w,k,k*(.14+.09*n()),S,y*(.54+n()*.54))}}};const a=i>=2,s=dt*((i&1)+(i>>1)*Yt);if(e){let c=function(h,d,g,p,m){const x=Math.cos(g)*p,b=Math.sin(g)*p;if(f(h+x*.5,d+b*.5,p*.53,.9+m*1.1,g,0),m)for(let v=-1;v<=1;v++){const y=v===0?1:.54+.36*n(),M=v*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-g);c(h+x*y,d+b*y,g+M,p*(v===0?.78:.63+.15*n()),m-1)}else{const v=85+n()*100,y=a?28:11;for(let M=0;M<y;M++){const z=M/y,S=g+(M%2?1:-1)*((a?.88-.55*z:.45)+.86*n()),w=a?9+14*n():10+11*n(),k=h+x*z+Math.cos(S)*w*.84,C=d+b*z+Math.sin(S)*w*.84;f(k,C,w,w*(a?.095:.38+.19*n()),S,v*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;c(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])c(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const c of[-1,1])o(256,52,1.57+c*(.78+.22*n()),92+n()*16,4.2,3)}else{l(256,6,1.57+(n()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*n()),85+n()*15,4,4)}if(!e){const c=new Float32Array(dt*dt);for(const u of[51,22,9,4]){const h=Math.ceil(dt/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),g=u>30?90:u>15?74:54;for(let p=0;p<dt;p++){const m=p/u,x=m%1;for(let b=0;b<dt;b++){const v=b/u,y=v%1,M=Math.floor(v)+Math.floor(m)*h;c[p*dt+b]+=g*((1-x)*((1-y)*d[M]+y*d[M+1])+x*((1-y)*d[M+h]+y*d[M+h+1]))}}}for(let u=0;u<dt;u++)for(let h=0;h<dt;h++){const d=(s+u*Yt+h)*4;if(!t[d+2])continue;const g=c[u*dt+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+g*1.75)),g<-51&&(t[d+2]=0)}}}return t}function $s(e=!1){const t=e?jl??=Va(!0):Al??=Va(),r=new zn(t,Yt,Yt);return r.generateMipmaps=!0,r.minFilter=cn,r.magFilter=Ot,r.needsUpdate=!0,r}const Ul=new _e(7231815),Pl=new _e(7886916),Bl=[4877107,5798203,4152878,5337399].map(e=>new _e(e)),Il=[3694395,4549955,3167542].map(e=>new _e(e)),Eo=2*Math.PI,ra=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Dl(e,t,r,n,i,a,s,f=0,l=null){const{pos:o,rgb:c,norm:u,uv:h,index:d}=e;let g=1021+((i+187009)%174659+174659)%174659;const p=()=>(g=g*16807%2147483647)/2147483647;p(),p(),p();const m=l===!0||p()<(s?.46:.24)&&l!==!1,x=m?Il:Bl,b=x[Math.floor(p()*x.length)],v=m?Pl:Ul,y=n*(m?3.35+.75*p():2.78+.82*p()),M=a+Eo*p();e.shadows.push({x:t,z:r,r:n,h:y,evergreen:m});function z(C,U,P,j,I,B,V,O,L,E,N){return o.push(t+C,f+U,r+P),u.push(j,I,B),c.push(V.r*O,V.g*O,V.b*O),h.push(L,E,N),o.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const w=o.length/3,k=m?y*.82:y*.68;for(let C=0;C<6;C++){const U=M+C*Eo/6,P=Math.cos(U),j=Math.sin(U);z(.072*n*P,0,.072*n*j,P,0,j,v,.52,C,0,-1),z((m?.018:.022)*n*P,k,(m?.018:.022)*n*j,P,0,j,v,.82,C,k,-1);const I=w+C*2,B=w+(C+1)%6*2;d.push(I,I+1,B,I+1,B+1,B)}for(let C=0;C<10;C++){const U=M+2.39996*C,P=Math.cos(U),j=Math.sin(U),I=C/9,B=m?y*(.18+.54*I):y*(.245+.21*I),V=m?.76*(1-.74*I)+.05:.72*(1-I)+.13*p(),O=n*Math.sqrt(Math.max(.04,1-V*V))*(m?.62*(1-.42*I):.92),L=m?Math.min(y*1.02,B+y*(.28-.08*I)+.06*y*(p()-.5)):y*(.7+.31*I+.19*(p()-.5)),E=n*V;if(C<5){const Y=o.length/3;for(let se=0;se<3;se++){const re=U+Eo*se/3,fe=Math.cos(re),me=Math.sin(re);z(n*.042*fe,B,n*.042*me,fe,0,me,v,.66,se,B,-1)}z(P*E*.72,B+(L-B)*.72,j*E*.72,P,0,j,v,.72,1,L,-1),d.push(Y,Y+1,Y+3,Y+1,Y+2,Y+3,Y+2,Y,Y+3)}const N=(m?2:0)+Math.floor(p()*2),$=(s?.78:.86)*(.72+.28*p());S(o.length/3);for(const[Y,se]of[[-1,0],[1,0],[1,1],[-1,1]]){const re=m&&se>0?.52:1,fe=P*E*se-j*O*Y*re,me=j*E*se+P*O*Y*re,ye=(N%2+.5+.496*Y)*.5,ce=(Math.floor(N/2)+.004+.992*se)*.5,Ae=Math.min(.92,$*(.34+.48*se+.12*I));z(fe,B+(L-B)*se,me,P*.82-j*Y,-.12+.78*se,j*.82+P*Y,b,Ae,ye,ce,m?1:0)}}}const Lo=new Map;function Fl(e,t){let r=Lo.get(t);r||(r={texture:$s(t),users:0},Lo.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(Lo.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function la(e,t,r,n,i=null){if(!r.pos.length)return;const a=new At;for(const[o,c]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new tt(c,3));a.setIndex(r.index);const s=new sn({side:fn,vertexColors:!0}),f=Fl(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const l=new gt(a,s);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(l)}function Rl(e,t=!1){const r=ra();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new _e(e?7362117:6773584),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(m=>new _e(m)),f=Math.PI*2,l=e?3.08:2.68;function o([m,x,b],v,y,M,z,S,w,k,C){const U=1/Math.max(1,Math.hypot(m,b));return r.pos.push(m*U,Math.min(l,x),b*U),r.norm.push(v,y,M),r.rgb.push(z.r*S,z.g*S,z.b*S),r.uv.push(w,k,C),r.pos.length/3-1}function c([m,x,b],v,y,M){return[m+Math.cos(v)*y,x+M,b+Math.sin(v)*y]}function u(m,x,b,v,y=4){const M=Math.atan2(x[2]-m[2],x[0]-m[0]),z=Math.atan2(Math.hypot(x[2]-m[2],x[0]-m[0]),x[1]-m[1]),S=r.pos.length/3;for(let w=0;w<y;w++){const k=f*w/y,C=Math.cos(k),U=Math.sin(k),P=C*Math.cos(z)*Math.cos(M)-U*Math.sin(M),j=C*Math.cos(z)*Math.sin(M)+U*Math.cos(M),I=-C*Math.sin(z);for(const O of[m,x]){const L=O===m?b:v;o([O[0]+L*P,O[1]+L*I,O[2]+L*j],P,I,j,a,.68+O[1]*.12,w,O[1],-1)}const B=S+2*w,V=S+2*((w+1)%y);r.index.push(B,B+1,V,B+1,V+1,V)}}function h(m,x,b,v,y){const M=(e?2:0)+(i()<.5?0:1),z=s[Math.floor(i()*3)],S=l-m[1],w=c(m,x,b,Math.min(v,S*(.72+.27*i()))),k=(i()-.5)*Math.min(y*.48,Math.max(0,l-w[1])),C=r.pos.length/3;for(const[U,P]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=c(P?w:m,x+Math.PI/2,y*U,k*U),I=Math.cos(x)-Math.sin(x)*U*.74,B=Math.sin(x)+Math.cos(x)*U*.74,V=(.57+.69*j[1]/l)*(.67+.52*P);o(j,I,.23+.73*P,B,z,V,(M%2+.5+.494*U)*.5,(Math.floor(M/2)+.006+.988*P)*.5,e?1:0)}r.index.push(C,C+1,C+2,C,C+2,C+3)}const d=m=>[.038*Math.sin(m*6),m*l,.047*Math.sin(m*4)],g=e?t?18:29:t?12:16;let p=d(0);for(let m=0;m<g;m++){const x=m/(g-1),b=e?.22+.67*x:.235+.37*x,v=d(b),y=m*2.39996+.45*i(),M=P=>.065*Math.pow(1-P,.84)+.005;if(m===0){const P=d(.046),j=d(.12);u(p,P,.119,.078,9),u(P,j,.078,M(.12),9),u(j,v,M(.12),M(b),9)}else u(p,v,M(p[1]/l),M(b),5);p=v;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*x,w=c(v,y,.49*z,S*.37),k=c(w,y+.6*(i()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);if(!t&&m<6){const P=c(v,y+.15*Math.sin(m*3.7),z*.23,S*.31);u(v,P,C*1.14,C*.84),u(P,w,C*.84,C*.68)}else u(v,w,C,C*.68);u(w,k,C*.72,C*.28,3);const U=t||e?2:3;for(let P=0;P<U;P++){const j=y+(P%2?-1:1)*(.52+.6*i())*(P===2?.1:1),I=P===U-1?k:w,B=c(I,j,z*(e?.06:P===2?.14:.33),S*(P===2?.15:.55));u(I,B,C*.42,.004,3);const V=.19+.24*i();if(e){const O=i(),L=.1+.21*O+.19*x;h(B,j,V*(1.12-.27*x),L,(.35-.15*x)*(.82+.32*O)),t||h(B,j+(P?-1:1)*(1.06+.4*O),V*.67,.39-.16*O+.08*x,.15+.1*O)}else h(B,j,V,.43+.32*i(),.38),h(B,j+1.2,V*.52,.57,.31)}}for(let m=0;m<5;m++)h(p,m*f/5,.18,l-p[1],e?.15:.32);return r}const El={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Ll=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),_l=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Nl=new Set(["motorway","trunk","primary","secondary","tertiary"]),Vl=new Set(["driveway","parking_aisle","alley"]);function Ks(e={}){const t=e.roadClass,r=t==="track",n=_l.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=El[Ll.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Nl.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Vl.has(e.service),g=a===1&&!(l>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&l<2,p=!!e.tracktype&&!o&&l<2,m=t==="service"&&l<2;let x=0;!f&&!n&&!r&&!d&&!g&&!p&&!m&&l!==1&&(l>=2?x=!o&&!u&&h>0&&h<4.5?0:l:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const b=x?u?2:1:0;return{surface:a,base:s,natural:f,track:r,walk:n,lanes:x,flow:b,centerline:x>=2&&b===1,edgeLine:x>=2&&(h>=5||o)}}function Tl(e){const{surface:t,base:r,natural:n,track:i,walk:a,lanes:s,flow:f}=Ks(e),l=new _e(r);t===0&&!e.surface&&(i||a)&&l.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,c=o<.45?l.clone().multiplyScalar(.69):new _e(8948104);return{paving:l,curb:c,margin:o,info:[t,s,f,a?2:i?1:0]}}function Wl(){const e=[];return{startRoad(t,r){const n=Tl(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:a,info:s}=e[i],f=e[i+1]?.first??r;for(let l=a;l<f;l++)n.set(s,l*4)}t.setAttribute("roadInfo",new ws(n,4)),e.length=0}}}const Ol=`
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
`,Gl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Hl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ql(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=Gl.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,a,s,f,l]=r[0];return{id:n,shell:i,accent:a,roof:s,stripe:f,signHeight:l,rise:1,...Hl.get(t)}}function vo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Xl(e,t,r){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[a],l=e[i][0]-s,o=e[i][1]-f,c=Math.hypot(l,o),u=vo(c);if(u<6||u>=16||Math.abs(l*t+o*r)>=c*.4)continue;const h=Math.sign(l*r-o*t),d=h*((s+l*.5)*t+(f+o*.5)*r)+c*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i})}return new Set([...n.values()].map(i=>i.i))}const Yl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],$l=[8424592,9606806,7572872,8750981,9605258],mt=e=>e-Math.floor(e),Ta=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Wa=[11779783,14209472,5600922,10661817,6587043],Kl=[4023178,5858672,8359062,4287326],Zl=[9656905,8281418,10252884],Jl=[14275267,13353131,13816524],Ql=[4936024,8277308,4152954,7107191],ec=[12696496,11183257,7764865,9335139,11906721],tc=[7830913,8685704,7173241],nc=[13813942,13221545,10841435],oc=[6187891,7886410],ac=[9195843,8214346,12170151],sc=[4935767,7030846],ic=[13025975,11647681,10331821],rc=[4023174,4287317,8014911];function lc(e,t,r,n,i=!1){if(i)return{shell:r,roof:n};const a=f=>f[Math.min(f.length-1,Math.floor(mt(t*17.31)*f.length))],s=f=>f[Math.min(f.length-1,Math.floor(mt(t*11.73)*f.length))];if(e===Ce.factory||e===Ce.warehouse){const f=e===Ce.warehouse?Math.floor(mt(t*13.7)*4):Math.floor(mt(t*17.31)*Wa.length);return{shell:Wa[f],roof:s(Kl)}}if(e===Ce.house){const f=mt(t*3.7)<.52;return{shell:a(f?Zl:Jl),roof:s(Ql)}}return e===Ce.shop?{shell:a(ec),roof:s(tc)}:e===Ce.school?{shell:a(nc),roof:s(oc)}:e===Ce.religious?{shell:a(ac),roof:s(sc)}:e===Ce.greenhouse?{shell:13293272,roof:12372686}:e===Ce.barn?{shell:a(ic),roof:s(rc)}:e===Ce.civic?{shell:a([12894391,11843772,12365730]),roof:s([7239808,8159877])}:{shell:r,roof:n}}const ca=1e-9,Zs=e=>e>=17-ca;function cc(e,t,r,n,i,a){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!Zs(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,f=-1/0,l=1/0,o=-1/0;for(const[h,d]of e){const g=h*i+d*a,p=d*i-h*a;s=Math.min(s,g),f=Math.max(f,g),l=Math.min(l,p),o=Math.max(o,p)}const c=f-s,u=o-l;return u>=8-ca&&n>=c*.85-ca&&Math.abs(zt(e))>=1.8*c*u?n:0}function fc(e,t,r){let n=1/0,i=1/0,a=0,s=1,f=0;for(let m=0,x=e.length-1;m<e.length;x=m++){const[b,v]=e[m],y=b-e[x][0],M=v-e[x][1];n=Math.min(n,b),i=Math.min(i,v);const z=Math.hypot(y,M);if(!z||z<a)continue;const S=y<0||y===0&&M<0?-1:1,w=y*S/z,k=M*S/z;(z>a||w>s||w===s&&k>f)&&(a=z,s=w||0,f=k||0)}const l=mt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=mt(l*23.37),c=cc(e,r,t,a,s,f),u=r?.residential?5:c?4:r?.floors?1:t<10&&Zs(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(mt(l*13.51)*5),d=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:$l[Math.floor(mt(l*9.81)*5)],g=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*mt(l*41)),p=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let m=0;for(const M of r.sign)m=Math.imul(m,31)+M.charCodeAt(0)>>>0;const x=ql(r.sign);if(x)return{kind:u,seed:mt(m*.61803398875),pitch:3.8,levels:p,ux:s,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[b,v,y]=Ta[m%Ta.length];return{kind:u,seed:mt(m*.61803398875),pitch:3.8,levels:p,roof:y,shell:b,accent:v,ux:s,uy:f}}return r?.levels?{kind:u,seed:l,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:l,pitch:g,levels:p,roof:d,shell:Yl[u-1][h],ux:s,uy:f,hall:c}}const uc=`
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
`,hc=`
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
`;function dc(){const e={value:0},t={value:0},r={value:0},n={value:0},i=f=>{const l=new va({vertexColors:!0,side:fn,roughness:f?.98:.8});return l.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v5",l.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const c=`varying vec3 sitePos; varying vec4 siteUV;
`+(f?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);o.vertexShader=c+(f?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${f?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),o.fragmentShader=c+`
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
        `+(f?Ol:uc)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${hc}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=i(!0),s=i(!1);return{road:a,wall:s,...Wl(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),r.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function pc(e,t,r,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const s=e(t,r),f=a*.66;if(!Number.isFinite(s))return 1;let l=0,o=f;for(const c of[.5,1,1.5,2.25]){const u=e(t+n*f*c,r+i*f*c);if(!Number.isFinite(u))return 1;const h=f*(1-c)-(u-s);if(h<=0)return l+(c-l)*o/(o-h);l=c,o=h}return l}function Js(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new wo(a),l=new ga({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new gt(new Sn(i,i),l);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let c="",u;function h(d,g,p,m){u=[d,g,p,m];const[x,b,v]=p?.dir||[.42,.76,-.35],y=-x/Math.max(b,.26),M=-v/Math.max(b,.26),z=[y.toFixed(2),M.toFixed(2),g,d,m].join("/");if(z!==c){c=z,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=g?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:S,H:w,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=y*w,U=M*w;for(let P=0,j=S.length-1;P<S.length;j=P++){const[I,B]=S[j],[V,O]=S[P];(V-I)*U-(O-B)*C<=0||(s.moveTo(I,B),s.lineTo(V,O),s.lineTo(V+C,O+U),s.lineTo(I+C,B+U),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:S,z:w,r:k,h:C,evergreen:U,phase:P=0}of t){if(Math.abs(S)>i/2+30||Math.abs(w)>i/2+30)continue;const j=C*pc(r,S,w,y,M,C),I=y*j*.66,B=M*j*.66;s.fillStyle="white";for(const[L,E]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=E,s.beginPath(),s.arc(S,w,L*k,0,Math.PI*2),s.fill();const V=g?.025:d==="clear"?.14:.063,O=U?1:m==="winter"?.06:m==="spring"?.78:1;if(s.ellipse){s.globalAlpha=V*1.6,s.lineWidth=Math.max(.17,k*.12),s.beginPath(),s.moveTo(S,w),s.lineTo(S+I,w+B),s.stroke(),s.lineWidth=.13,s.globalAlpha=V;for(let L=0;L<18;L++){const E=L*2.39996+S*.81+w*.57,N=L/18,$=U?.26+.7*N:.43+.51*N,Y=k*(Math.sin(P)>0?.78:1)*(U?.94-.68*N:.82-.4*N)*(.86+.14*Math.sin(L*17+S)),se=S+$*y*j+Y*Math.cos(E),re=w+$*M*j+Y*Math.sin(E);if(s.globalAlpha=V*.68,s.beginPath(),s.moveTo(S+$*y*j*.68,w+$*M*j*.68),s.lineTo(se,re),s.stroke(),O>.1){s.globalAlpha=V*O;const fe=k*(.28+.1*Math.sin(E));s.beginPath(),s.ellipse(se,re,fe,.64*fe,E,0,Math.PI*2),s.fill()}}}s.globalAlpha=V*O;for(let L=0;L<5;L++){const E=L*2.4+S,N=L?.39*k:0;s.beginPath(),s.arc(S+I*(.64+.17*L)+N*Math.cos(E),w+B*(.64+.17*L)+N*Math.sin(E),k*(L?.47:.62)*(U?1.2-.15*L:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:S,owner:w}of e)if(w?.mesh?.visible!==!1){s.beginPath();for(const[k,C]of S)s.lineTo(k,C);s.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=k,s.globalAlpha=C,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(c="",h(...u))},dispose(){o.geometry.dispose(),l.dispose(),f.dispose()}}}function mc(e){const t=Math.sqrt(e),r=new Map;function n(a){const s=Math.floor(a[0]/t)*65536+Math.floor(a[1]/t),f=r.get(s);f?f.push(a):r.set(s,[a])}function i([a,s],f){const l=Math.floor(a/t),o=Math.floor(s/t);for(let c=l-1;c<=l+1;c++)for(let u=o-1;u<=o+1;u++){const h=r.get(c*65536+u);if(h){for(const d of h)if((a-d[0])**2+(s-d[1])**2<f)return!0}}return!1}return{add:n,crowded:i}}const ln=480,Oa=32;function Qs(e,t){const r=[0];for(let n=t;n<e&&n<=ln;n+=t)r.push(n);for(let n=ln+Oa;n<e&&n<=2080;n+=Oa)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function Ga(e,t,r,n){if(!e?.length)return null;const i=Qs(2112,n),a=i.length,s=new Uint8Array(a*a),f=l=>{let o=0,c=a-1;for(;c-o>1;){const u=o+c>>1;i[u]<=l?o=u:c=u}return o};for(const l of e){const o=Array.from({length:a},()=>[]);for(const c of[l.points,...l.holes||[]]){if(!c?.length)continue;let[u,h]=rn(c.at(-1),r,t);for(const d of c){const[g,p]=rn(d,r,t),m=Math.min(h,p),x=Math.max(h,p),b=v=>h===p?u:u+(g-u)*(v-h)/(p-h);for(let v=f(m),y=f(x);v<=y;v++){const M=i[v];m<=M&&M<x&&o[v].push(b(M));const z=h===p?u:b(Math.max(m,M)),S=h===p?g:b(Math.min(x,i[v+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||m>i.at(-1)||x<i[0])continue;const w=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=w;C<=k;C++)s[v*a+C]=s[(v+1)*a+C]=1}u=g,h=p}}o.forEach((c,u)=>{c.sort((h,d)=>h-d);for(let h=1;h<c.length;h+=2){const d=f(c[h-1]),g=f(c[h]);for(let p=d;p<=g;p++)i[p]>=c[h-1]&&i[p]<=c[h]&&(s[u*a+p]=1)}})}return(l,o)=>!!s[f(o)*a+f(l)]}function gc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(a,s,f=!1)=>{const l=Math.floor((a-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-s)*r/(e.north-e.south));if(l<0||l>=r||o<0||o>=r)return null;const c=4*(l+o*r),u=i[c],h=i[c+1],d=i[c+2];return i[c+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function Rn(e,t){const r=new Map,n=f=>Math.floor(f/48);function i(f,l=0,o=!1){if(!f.points?.length)return;let c=1/0,u=1/0,h=-1/0,d=-1/0;for(const[m,x]of f.points)c=Math.min(c,m),h=Math.max(h,m),u=Math.min(u,x),d=Math.max(d,x);const g=l+5,p={item:f,radius:l,road:o};for(let m=n(Math.max(c-g,e[0]-t));m<=n(Math.min(h+g,e[0]+t));m++)for(let x=n(Math.max(u-g,e[1]-t));x<=n(Math.min(d+g,e[1]+t));x++){const b=m*1e4+x;r.has(b)||r.set(b,[]),r.get(b).push(p)}}return{add:i,blocked:(f,l)=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:c,road:u})=>He(o,f,!u)<(c+l+.65)**2),contains:f=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:l})=>He(l,f,!0)===0)}}function fa(e,t=ks,r=!1){const n=new sn({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function vc(e,t){const r=fa(16777215,ks,!0),n=r.onBeforeCompile,i=$s();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},r}function xc({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:f=0,atlas:l,renderer:o,season:c,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,g=e.full||e,p=[...g.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(R=>R?.points?.length),x=[...new Set([...g.land||[],...e.land||[]])],b=[...x.filter(R=>R.kind==="wood"&&R.points?.length),...m],v=[...g.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],y=!!(n?.connected&&typeof r?.elevation=="function"),M=y&&v.length>0||m.length>0,{add:z,blocked:S}=Rn(a,y?1800:601),w=Rn(a,y?1800:601);for(const R of x)R.kind==="field"&&w.add(R,2);const k=(R,ne)=>Us(e.coverGrid,R,ne)||w.blocked(R,ne);for(const R of v)z(R);for(const R of[...x,...e.distantBeach||[],...r?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&z(R,3);for(const R of p)z(R,(R.width||5)/2,!0);const C=R=>rn(R,i,a),U=([R,ne])=>Math.hypot(R-a[0],ne-a[1]),P=(R,ne,_=600,K=140+ne)=>{if(U(R)<K||U(R)>_-ne||ma(e,R)||S(R,ne))return;const[H,W]=C(R);if(Math.abs(H)<s/2+ne+15&&Math.abs(W)<f/2+ne+15)return;const A=n?.(H,W)??0;if(Number.isFinite(A))return[H,A,W]},j=new Cn,I=[],B=[],V=[],O=[],L=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(s/2,0,f/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let E=419;const N=()=>(E=E*16807%2147483647)/2147483647,$=gc(l?.far),Y=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],se=c==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],re=[],fe=([R,ne])=>{const _=Math.sin(R*2.41+ne*5.83)*10427.47,K=_-Math.floor(_),H=K<.46+.21*Math.cos(R/28)+.19*Math.sin(ne/35);re.push(Math.abs(Math.floor(_))%2,Number(H),K);const W=H?se:Y;return{isConifer:H,color:new _e(W[Math.floor(N()*W.length)]).multiplyScalar(.82+N()*.2)}},me=d?M?880:245:M?3e3:680,ye=Rn(a,y?1800:601),ce=Rn(a,y?1800:601);for(const R of b){ye.add(R);for(const ne of R.holes||[])ce.add({points:ne})}for(const R of x)R.kind==="grass"&&ce.add(R);const Ae=(R,ne)=>{if(!n)return 0;const[_,K]=C([R,ne]),H=n(_+12,K),W=n(_-12,K),A=n(_,K+12),D=n(_,K-12);return[H,W,A,D].every(Number.isFinite)?Math.hypot(H-W,A-D)/24:0},le=(R,ne)=>{if(!n)return 0;const[_,K]=C([R,ne]),H=n(_,K);return Number.isFinite(H)?H:0},X=(R,ne,_=!1)=>{const K=[R,ne];if(ye.contains(K))return!0;if(ce.contains(K))return!1;if(Kt(e.coverGrid,R,ne)>.5)return!0;if(Kt(e.coverGrid,R,ne,"grass")>.5)return!1;const H=!_&&Ae(R,ne)>=.12;return $?.(R,ne,H)??(M&&H&&le(R,ne)>12&&Kt(e.coverGrid,R,ne,"field")<.3)},ie=M?24:9,T=mc(ie);function oe(R,ne=600,_=!1){if(L.length>=me)return;const K=ne>600&&U(R)>480,H=_?1.38+.55*N():(K?2.75:2.15)+N()*(K?2.45:2.1),W=P(R,H,ne);if(!W||k(R,H*1.06)||T.crowded(R,ne>600?ie:9))return;L.push(R),T.add(R);const{isConifer:A,color:D}=fe(R),[q,ee,Z]=W,Q=H*(A?2.8+N()*1.35:2.3+N()*1.35),he=N()*Math.PI*2;I.push([q,ee+Q*.5,Z,H*(A?1.82:2.12),Q,1,he,D]),ne<=600&&B.push([q,ee+Q*.17-.3,Z,.2,Q*.35+.6,.2,he,4932411])}if(y&&($||e.coverGrid?.length||b.length)){const R=d?84:160,ne=Math.floor(me*.8),_=[];for(let K=0;K<R;K++){const H=K*(d?31:61)%R*2*Math.PI/R,W=Math.cos(H),A=Math.sin(H);let D=-1/0,q;const ee=[];for(let Z=180;Z<1740;Z+=d?60:32){const Q=[a[0]+Z*W,a[1]+Z*A];if(!X(...Q)||k(Q,6))continue;const he=P(Q,6,1800);if(!he)continue;const xe=(he[1]+10)/Z;xe>D&&(D=xe,q=Q),M&&Z<1580&&he[1]>8&&ee.length<11&&Ae(...Q)>=.105&&ee.push(Q)}q&&_.push({i:K,c:W,s:A,centre:q,bands:ee.filter(Z=>Z!==q)})}for(let K=0;K<=11&&L.length<ne;K++)for(const{i:H,c:W,s:A,centre:D,bands:q}of _){if(L.length>=ne)break;if(K>q.length)continue;const ee=K===0?D:q[(H+K-1)%q.length],Z=ee===D?d?3:6:d?1:2;for(let Q=0;Q<Z&&L.length<ne;Q++){const he=(Q-(Z-1)/2)*6.9+2*Math.sin(Q*5+H),xe=N()*12-6;let ue=[ee[0]-A*he+W*xe,ee[1]+W*he+A*xe];if(!X(...ue)||k(ue,6))continue;let ge=P(ue,6,1800);if(!ge)continue;if(K>0&&ye.contains(ue)){const Qe=((H+Q+K)%2?1:-1)*(9+xe*.48),Ve=[ue[0]+W*Qe,ue[1]+A*Qe],Ke=ye.contains(Ve)&&!k(Ve,6)&&P(Ve,6,1800);Ke&&Math.abs(Ke[1]-ge[1])<7&&(ue=Ve,ge=Ke)}const{isConifer:ae,color:de}=fe(ue),[we,te,Ie]=ge,De=11.5+N()*10;I.push([we,te+De*.45,Ie,(ae?7.8:9.4)+N()*2.8,De,1,0,de]),L.push(ue),T.add(ue)}}}const G=L.length,Se={left:640},ve=ea(p).map(R=>Ys(R,null,Se));if(b.length||e.coverGrid?.length||$){const R=Math.min(me,L.length+(d?32:96)),ne=(H,W)=>X(H,W,!0),_=[];for(const H of ve){if(H.bridge||H.tunnel||H.ramp||H.motorroad||!(H.width>=2&&H.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(H.roadClass))continue;let W=6;for(let A=1;A<H.points.length;A++){const[D,q]=H.points[A-1],ee=H.points[A][0]-D,Z=H.points[A][1]-q,Q=Math.hypot(ee,Z);if(Q>0&&Q<2e3){for(;W<Q;W+=11)for(const he of[-1,1]){const xe=he*(H.width/2+5.7),ue=[D+(W*ee-xe*Z)/Q,q+(W*Z+xe*ee)/Q],ge=U(ue);ge>142&&ge<480&&_.push({p:ue,dist:ge,ux:ee/Q,uy:Z/Q})}W-=Q}}}let K=0;for(const{p:H,ux:W,uy:A}of _.sort((D,q)=>D.dist-q.dist)){if(L.length>=R||++K>1200)break;const[D,q]=H;ne(D,q)&&ne(D-2*W,q-2*A)&&ne(D+2*W,q+2*A)&&oe(H,600,!0)}}const Ue=M?3800:2300;if($||b.length||e.coverGrid?.length)for(let R=0;R<Ue&&L.length<me;R++){const ne=R*2.39996323,_=145+450*N(),K=a[0]+_*Math.cos(ne),H=a[1]+_*Math.sin(ne);if(!X(K,H))continue;const W=4+Math.floor((M?10:9)*N());for(let A=0;A<W;A++){const D=K+N()*34-17,q=H+N()*24-12;X(D,q)&&oe([D,q])}}if(M)for(let R=0;R<5400&&L.length<me;R++){const ne=(R+317)*2.39996323,_=220+1360*Math.sqrt(N()),K=a[0]+_*Math.cos(ne),H=a[1]+_*Math.sin(ne);if(Ae(K,H)<.1||le(K,H)<=8||!X(K,H))continue;const W=2+Math.floor(4*N());for(let A=0;A<W&&L.length<me;A++){const D=K+N()*36-18,q=H+N()*36-18;Ae(D,q)>=.095&&X(D,q)&&oe([D,q],1650)}}const Me=Rn(a,601);L.forEach((R,ne)=>{U(R)<=606&&Me.add({points:[R,R]},I[ne][3]/2,!0)});const ze=(R,ne)=>{if(Me.blocked(R,ne))return;const _=P(R,ne,600,0);return _&&{y:_[1]}};for(const R of ve){if(O.length>=(d?28:70))break;const ne=R.width||5;if(R.bridge||R.tunnel||R.ramp||R.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(R.roadClass)||ne<2||ne>17||!R.points?.length)continue;let _=Is,K=0,H;for(let W=1;W<R.points.length;W++){const[A,D]=R.points[W-1],q=R.points[W][0]-A,ee=R.points[W][1]-D,Z=Math.hypot(q,ee);if(Z>0&&Z<3e3){for(;_<Z&&!(O.length>=(d?28:70));_+=Vt,K+=Vt){const Q=Ds(ne),he=[A+(_*q-Q*ee)/Z,D+(_*ee+Q*q)/Z];if(U(he)+yn<=po){const De=t.find(Ve=>Ve.sign===1&&Ve.width===ne&&Ve.roadClass===R.roadClass&&Math.hypot(Ve.en[0]-he[0],Ve.en[1]-he[1])<.01);if(!De){H=null;continue}const Qe={...De,station:K,near:!0};H&&!H.near&&Jo(H,Qe,ze,B,4),H=Qe;continue}const xe=P(he,yn,600,0);if(!xe||O.some(De=>Math.hypot(De[0]-he[0],De[1]-he[1])<28))continue;O.push(he);const[ue,ge,ae]=xe,de=10.9+.9*Math.sin(he[0]+he[1]),we=Math.PI/2-Math.atan2(ee,q)-i*Math.PI/180;V.push([ue,ge+de*.5-.35,ae,.34,de+.7,.34,we,7960171]),B.push([ue,ge+de-.6,ae,2.3,.22,.22,we,5262920]);const te=[-.91,-.49,.49,.91].map(De=>[ue+Math.cos(we)*De,ge+de-.37,ae-Math.sin(we)*De,.13,.24,.13,0,7831413]);B.push(...te);const Ie={station:K,angle:we,sign:1,en:he,top:ge+de-.25,studs:te};Jo(H,Ie,ze,B,4),H=Ie}_-=Z}}}function Pe(R,ne){R.name=ne,R.userData.siteBackdrop=R.userData.__noGtao=!0;const _=R.material.userData.crownLayer?I.reduce((K,H)=>Math.max(K,H[1]),-1/0)+190:56;R.onBeforeRender=(K,H,W)=>{R.geometry.setDrawRange(0,W.matrixWorld.elements[13]>=_?0:1/0)},j.add(R)}function Be(R,ne,_,K=fa(16777215)){const H=new bn(ne,K,R.length),W=new xa,A=new _e;R.forEach(([D,q,ee,Z,Q,he,xe,ue],ge)=>{W.position.set(D,q,ee),W.scale.set(Z,Q,he),R[ge][9]?W.quaternion.copy(R[ge][9]):W.rotation.set(0,xe,0),W.updateMatrix(),H.setMatrixAt(ge,W.matrix),H.setColorAt(ge,A.set(ue))}),Pe(H,_)}const je={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(I.length){const R=new Sn;R.setAttribute("stand",new Ms(new Float32Array(re),3)),Be(I,R,"원경 수관",vc(y?je[u]??je.clear:0,c==="winter"))}V.length&&Be(V,new Zo(.5,.5,1,16),"원경 전주 몸통"),B.length&&Be(B,new Ko,"원경 줄기와 전주");const Je=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),We=[];for(const R of v){if(We.length>(d?3500:9600))break;if(Je.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(W=>U(W)<140||U(W)>600))continue;const ne=Ct(R,C,96);if(!ne)continue;const _=ne.rings.flat(),K=_.map(([W,A])=>n?.(W,A)??0),H=K.reduce((W,A)=>W+A,0)/K.length+Number(R.height);if(!(!Number.isFinite(H)||Math.max(...K)>=H)){for(const W of ne.faces)for(const A of W)We.push(_[A][0],H,_[A][1]);for(const W of ne.rings)for(let A=0;A<W.length;A++){const[D,q]=W[A],[ee,Z]=W.at(A-1),Q=Math.min(n?.(D,q)??0,n?.(ee,Z)??0)-.5;We.push(D,Q,q,D,H,q,ee,H,Z,D,Q,q,ee,H,Z,ee,Q,Z)}Je.add(R)}}if(We.length){const R=new At;R.setAttribute("position",new tt(We,3)),R.computeVertexNormals(),Pe(new gt(R,fa(10328718,fn)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:L.length,poles:O.length,ridgeTrees:G},{group:j,dispose(){j.removeFromParent();for(const R of j.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();j.clear()}}):null}function bc(e,t,r,n,i){const a=new Map,s=new Map,f=new Map,l=i?1:-1;for(let u=0;u<t.length/3;u++){const h=l*t[3*u],d=-t[3*u+1],g=t[3*u+2];for(const p of e)g>p.h&&p.contains(h,d)&&a.set(u,Math.min(a.get(u)??1/0,p.h))}if(!a.size)return n;const o=[],c=(u,h,d)=>{if(t[3*u+2]===d)return u;if(t[3*h+2]===d)return h;u>h&&([u,h]=[h,u]);const g=u===h?s:f,p=u+","+h;if(g.has(p))return g.get(p);const m=u===h?0:(d-t[3*u+2])/(t[3*h+2]-t[3*u+2]),x=(v,y,M)=>v[y*u+M]*(1-m)+v[y*h+M]*m,b=t.length/3;return t.push(x(t,3,0),x(t,3,1),d),r.push(x(r,2,0),x(r,2,1)),g.set(p,b),b};for(let u=0;u<n.length;u+=3){const h=n[u],d=n[u+1],g=n[u+2];if(!a.has(h)&&!a.has(d)&&!a.has(g)){o.push(h,d,g);continue}const p=Math.min(a.get(h)??1/0,a.get(d)??1/0,a.get(g)??1/0),m=[h,d,g],x=[],b=[];for(let v=0;v<3;v++){const y=m[v],M=m[(v+1)%3],z=t[3*y+2]-p,S=t[3*M+2]-p;if(z<=0&&x.push(y),z>=0&&b.push(c(y,y,p)),z*S<0){const w=c(y,M,p);x.push(w),b.push(w)}}for(const v of[x,b])for(let y=2;y<v.length;y++)o.push(v[0],v[y-1],v[y])}return o}function yc(e,t,r,n){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[c,u]of t[0])i=Math.min(i,c),a=Math.max(a,c),s=Math.min(s,u),f=Math.max(f,u);if(Math.max(-i,a,-s,f)>=ln-n)return;const l={points:t[0],holes:t.slice(1)},o=(c,u)=>c>=i&&c<=a&&u>=s&&u<=f&&He(l,[c,u],!0)===0;for(let c=Math.ceil(i/n)*n;c<=a;c+=n)for(let u=Math.ceil(s/n)*n;u<=f;u+=n)if(e(c,u)>r-.1&&o(c,u)){(e.caps??=[]).push({h:r-.1,contains:o});return}}const Mt=256;let Ha;function wc(){const e=new Uint8Array(Mt*Mt*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*Mt,a=r()*Mt,s=4+r()*9,f=115+r()*112,l=40+155*r();for(let o=Math.floor(a-s);o<=a+s;o++)for(let c=Math.floor(i-s);c<=i+s;c++){const u=(c-i)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+r()*.19)continue;const g=4*((o+Mt)%Mt*Mt+(c+Mt)%Mt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+r()*.25);e[g]=Math.min(255,p),e[g+2]=l}}return e}function ei(){Ha??=wc();const e=new zn(Ha,Mt,Mt);return e.wrapS=e.wrapT=On,e.generateMipmaps=!0,e.minFilter=cn,e.magFilter=Ot,e.needsUpdate=!0,e}const qa={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function ti(e,t){const r=new ot(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(qa[a]||qa.summer),s==="snow"?r.lerp(new ot(1.16,1.18,1.22),.42):s==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=ei(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},r}const ni=1520,kt=1024,En=kt/ni,_o=new WeakMap;function Mc(e){const t=new Uint8Array(kt*kt);let r=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*En*.5));for(let s=1;s<n.length;s++){let[f,l]=n[s-1],[o,c]=n[s];const u=Math.abs(o-f)<Math.abs(c-l);u&&([f,l]=[l,f],[o,c]=[c,o]),f>o&&([f,l,o,c]=[o,c,f,l]);const h=(o-f)*En,d=(c-l)*En;if(!(h>0))continue;const g=h*h+d*d;f=f*En+(kt-1)/2,l=l*En+(kt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),m=Math.min(kt-1,f+h+a+1);for(let x=p;x<=m;x++){const b=l+d*Math.min(1,Math.max(0,(x-f)/h)),v=(a+1)*1.415,y=Math.max(0,Math.ceil(b-v)),M=Math.min(kt-1,b+v);for(let z=y;z<=M;z++){if(--r<0)return null;const S=Math.max(0,Math.min(1,((x-f)*h+(z-l)*d)/g)),w=Math.sqrt((x-f-h*S)**2+(z-l-d*S)**2),k=u?x*kt+z:z*kt+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-w))))}}}}return t}function kc(e){if(!e?.length)return null;_o.has(e)||_o.set(e,Mc(e));const t=_o.get(e);if(!t)return null;const r=new zn(t,kt,kt,Ss);return r.generateMipmaps=!0,r.minFilter=cn,r.magFilter=Ot,r.needsUpdate=!0,r}function Sc(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),s=r*Math.PI/180,f=Math.cos(s),l=Math.sin(s),o=t?.coverGrid;if(o)for(let c=0;c<i.count;c++){const u=i.getX(c),h=i.getY(c),d=n[0]+u*f+h*l,g=n[1]-u*l+h*f;a[3*c]=Math.round(Kt(o,d,g)*255),a[3*c+1]=Math.round(Kt(o,d,g,"field")*255),a[3*c+2]=Math.round(Kt(o,d,g,"grass")*255)}e.setAttribute("siteCover",new An(a,3,!0))}function zc(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255),n=e.siteGridCount??t.count;let i=1;for(;i<n&&t.getX(i)===t.getX(0);)i++;if(i>2&&n%i===0){const a=n/i;for(let s=0;s<n;s++){const f=Math.floor(s/i),l=s%i,o=t.getZ(s),c=t.getX(s),u=t.getY(s);let h=0;for(let d=-1;d<=1;d+=2){let g=0,p=0;for(let m=0;m<3;m++){const b=d*(m===0?1:m===1?3:8),v=s+b*i,y=s+b;f+b>=0&&f+b<a&&(g=Math.max(g,(t.getZ(v)-o)/Math.abs(t.getX(v)-c))),l+b>=0&&l+b<i&&(p=Math.max(p,(t.getZ(y)-o)/Math.abs(t.getY(y)-u)))}h+=Math.min(1,g)+Math.min(1,p)}r[s]=Math.round(255*(1-.23*h))}}e.setAttribute("siteSky",new An(r,1,!0))}const Xa={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ya={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Cc=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Ac=`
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
    float street=texture2D(siteRoad,en/${ni}.+.5).r;
    float tail=smoothstep(${St-12}.,${St}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${er}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*tr).toFixed(3)};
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
`;function jc(e,{w:t,d:r,grain:n,data:i,geometry:a,shore:s,weather:f="clear",season:l="summer",night:o,sun:c,groundSun:u,bearing:h=180,offset:d=[0,0]}){const g=e.material,p=g.clone();zc(a);const m=kc(i?.distantRoads),x=ei(),b=h*Math.PI/180,v=new Float32Array([Math.cos(b),Math.sin(b),...d]),y=k=>{const C=new _e(k);return f==="snow"&&C.lerp(new _e(14937070),.81),f==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new _e(3687519)),{value:C}},[M,z,S,w]=(Xa[l]||Xa.summer).map(y);return p.customProgramCacheKey=()=>g.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){g.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:m},sitePaving:y(7567226),siteShore:{value:s||null},siteSand:y(14929832),siteGrid:{value:v},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new Tt(t/2,r/2)},siteSunDir:u||{value:new ot(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:w,siteHaze:{value:new _e(Ps(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:Ya[f]??Ya.clear}}),k.vertexShader=Cc+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Ac+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(g.map=p.map,e.material=g),m?.dispose(),x.dispose(),p.dispose()}}function Uc(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let s,f;const l={minimum:-1/0,ground:0};return(o,c)=>{if(o===s&&c===f||(s=o,f=c,l.minimum=-1/0,l.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(c)))return l;const u=o<0?-1:1,h=c<0?-1:1;let d=n-(o<0?1:0),g=i-(c<0?1:0),p=0;function m(x,b){l.minimum=Math.max(l.minimum,(b-.2)/x+1.7),x===1&&(l.ground=b)}for(;d>=0&&d+1<e.length&&g>=0&&g+1<a;){const x=o===0?1/0:e[o>0?d+1:d]/o,b=c===0?1/0:t[c>0?g+1:g]/c,v=Math.min(x,b,1),y=e[d+1]-e[d],M=t[g+1]-t[g],z=d*a+g,S=r.getZ(z),w=r.getZ(z+a+1),k=o/y-c/M;if(k!==0){const j=(e[d]/y-t[g]/M)/k;j>p&&j<v&&m(j,S+(w-S)*(o*j-e[d])/y)}const C=(o*v-e[d])/y,U=(c*v-t[g])/M,P=r.getZ(z+(C>U?a:1));if(m(v,S*(1-Math.max(C,U))+P*Math.abs(C-U)+w*Math.min(C,U)),v===1)break;x<=b&&(d+=u),b<=x&&(g+=h),p=v}return l}}const Ze=16,Ln=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Pc({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...r);if(!Number.isFinite(f))return null;const l=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,w=-1/0,k=-1/0;for(const[C,U]of M.points)z=Math.min(z,C),w=Math.max(w,C),k=Math.max(k,U),S=Math.min(S,U);return{a:M,l:z-44,b:S-44,r:w+44,t:k+44}}),o=t*Math.PI/180,c=Math.cos(o),u=Math.sin(o),h=s?ln/Ze:16,d=2*h+1,g=new Float32Array(d*d),p=s?Ga(e.coast,r,t,Ze):null,m=s&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,x=Ga(m,r,t,Ze);let b=0;function v(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const w=r[0]-M*c-z*u,k=r[1]+M*u-z*c,C=Math.max(Math.abs(M)-n/2,Math.abs(z)-i/2);let U=Ln((C-Ze)/32);if(s&&(U*=Ln((2064-S)/220)),x?.(M,z)&&(U*=.12),s||(U*=Ln((243-S)/55)*Ln((224-Math.max(Math.abs(w),Math.abs(k)))/45)),!U)return 0;for(const{a:V,l:O,b:L,r:E,t:N}of l){if(w<O||w>E||k<L||k>N)continue;const $=Math.sqrt(He(V,[w,k],!0));if(U=Math.min(U,Ln(($-23)/21)),U===0)break}if(!U)return 0;const P=S>2e3?2e3/S:1,j=r[0]+(w-r[0])*P,I=r[1]+(k-r[1])*P,B=e.edgeWeight?.(j,I)??1;return B?((e.surfaceElevation??e.elevation)(j,I)-f)*B*U:0}for(let M=-h;M<=h;M++)for(let z=-h;z<=h;z++){const S=v(M*Ze,z*Ze);if(!Number.isFinite(S))return null;g[(M+h)*d+z+h]=S,b=Math.max(b,Math.abs(S))}if(!s&&b<.25)return null;function y(M,z){if(s&&Math.max(Math.abs(M),Math.abs(z))>=ln){const I=v(M,z);return Number.isFinite(I)?I:0}const S=M/Ze+h,w=z/Ze+h,k=Math.floor(S),C=Math.floor(w);if(k<0||k>=d-1||C<0||C>=d-1)return 0;const U=S-k,P=w-C,j=k*d+C;return(1-Math.max(U,P))*g[j]+Math.min(U,P)*g[j+d+1]+(U>P?(U-P)*g[j+d]:(P-U)*g[j+1])}return s&&(y.connected=!0,y.limitRoof=(M,z)=>yc(y,M,z,Ze)),y}function No(e,t,r,n,i){let a=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=ln&&(a=Math.min(a,e((t+n)/2,(r+i)/2)));for(let s=0;s<3;s++){const f=s===0?t:s===1?r:t-r,l=s===0?n:s===1?i:n-i,o=Math.max(f,l);for(let c=(Math.floor(Math.min(f,l)/Ze)+1)*Ze;c<o;c+=Ze){const u=(c-f)/(l-f);a=Math.min(a,e(t+(n-t)*u,r+(i-r)*u))}}return a}function xo(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([l])=>l!=="normal"),n=r.map(()=>[]),i=e.attributes.position,a=l=>r.flatMap(([,o])=>Array.from(o.array.subarray(l*o.itemSize,(l+1)*o.itemSize))),s=l=>{let o=0;for(let c=0;c<r.length;c++){const u=r[c][1].itemSize;for(let h=0;h<u;h++,o++)n[c].push(o===1?l[o]+t(l[0],l[2]):l[o])}};function f(l,o){if(o===3){for(let b=2;b<l.length;b++)s(l[0]),s(l[b-1]),s(l[b]);return}const c=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of l)u=Math.min(u,c(b)),h=Math.max(h,c(b));const d=Math.round((u+h)/(2*Ze))*Ze;if(d<=u+1e-5||d>=h-1e-5)return f(l,o+1);const g=[],p=[];let m=l.at(-1),x=c(m)-d;for(const b of l){const v=c(b)-d;if(x*v<0){const y=x/(x-v),M=m.map((z,S)=>z+(b[S]-z)*y);g.push(M),p.push(M)}v<=0&&g.push(b),v>=0&&p.push(b),m=b,x=v}g.length>=3&&f(g,o),p.length>=3&&f(p,o)}for(let l=0;l<i.count;l+=3)f([a(l),a(l+1),a(l+2)],0);r.forEach(([l,o],c)=>e.setAttribute(l,new An(new o.array.constructor(n[c]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Bc(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let a=0;a<r.length;a+=3){const s=3*r[a],f=3*r[a+1],l=3*r[a+2],o=t[l]-t[f],c=t[l+1]-t[f+1],u=t[l+2]-t[f+2],h=t[s]-t[f],d=t[s+1]-t[f+1],g=t[s+2]-t[f+2],p=c*g-u*d,m=u*h-o*g,x=o*d-c*h;for(let b=a;b<a+3;b++){const v=3*r[b];n[v]+=p,n[v+1]+=m,n[v+2]+=x}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],l=n[a+2],o=1/(Math.sqrt(s*s+f*f+l*l)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=l*o}const i=new An(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function ya(e,t,r=!1,n=!1){const{width:i,height:a}=e.parameters,s=t.connected?ln/Ze:16,f=v=>{if(t.connected)return Qs(n?Math.max(v/2,2112):v/2,Ze);const y=[-v/2];for(let M=-s;M<=s;M++)Math.abs(M*Ze)<v/2&&y.push(M*Ze);return y.push(v/2),y},l=f(i),o=f(a),c=[],u=[],h=[],d=o.length;function g(v,y){const M=r?v:-v,z=-y,S=c.length/3;return c.push(M,z,t(v,y)),u.push(M/i+.5,z/a+.5),S}for(const v of l)for(const y of o)g(v,y);function p(v,y,M){r?h.push(v,M,y):h.push(v,y,M)}for(let v=0;v<l.length-1;v++)for(let y=0;y<d-1;y++){const M=v*d+y,z=M+d,S=M+d+1,w=M+1,k=l[v],C=o[y],U=l[v+1],P=o[y+1];if(U-k===Ze&&P-C===Ze||Math.max(Math.abs(k),Math.abs(C),Math.abs(U),Math.abs(P))>s*Ze){p(M,z,S),p(M,S,w);continue}const j=Ze*(Math.floor(k/Ze)-Math.floor(C/Ze));if(k-P>=j||U-C<=j){p(M,z,S),p(M,S,w);continue}const I=[[M,k,C],[z,U,C],[S,U,P],[w,k,P]],B=[],V=[];for(let O=0;O<4;O++){const[L,E,N]=I[O],[,$,Y]=I[(O+1)%4],se=E-N-j,re=$-Y-j;if(se>=0&&B.push(L),se<=0&&V.push(L),se*re<0){const fe=g(E+($-E)*se/(se-re),N+(Y-N)*se/(se-re));B.push(fe),V.push(fe)}}for(const O of[B,V])for(let L=2;L<O.length;L++)p(O[0],O[L-1],O[L])}const m=new At,x=c.length/3,b=t.caps?bc(t.caps,c,u,h,r):h;return b!==h&&(m.siteGridCount=x),m.setAttribute("position",new tt(c,3)),m.setAttribute("uv",new tt(u,2)),m.setIndex(b),Bc(m),m.parameters={...e.parameters},n&&!r&&(m.orbitSurface=Uc(l,o,m.attributes.position)),m}function Ic(e,t,r){if(!t)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,l=ya(f,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&r?.grain&&s.material?.isMeshBasicMaterial&&(Sc(l,r),o=jc(s,{...r,geometry:l})),n.set(s,{original:f,placed:l,reset:o}),s.geometry=l}const a=s=>i(s.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:f,placed:l,reset:o}]of n)o?.(),s.geometry===l&&(s.geometry=f),l.dispose();n.clear()}}function $a(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,s,f=!1)=>{const l=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(l>=0&&o>=0&&l<t&&o<t))return null;const c=4*(l+o*t),u=i[c],h=i[c+1],d=i[c+2];return i[c+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{r.width=r.height=0}}const Nn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Vo=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(Nn),qt=po;function Dc({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:f,renderer:l,season:o,layout:c,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const g=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=vi(g),m=l?.capabilities?.maxTextureSize??4096;if(p<2||m<1024)return null;const x=p===2||m<2048,b=x?6:12,v=x?28:64,y=A=>rn(A,n,i),M=r||c?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Nn),{visual:w}=ia({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Hs(w,y,a,s,i),C=Vo(z.buildings,e.buildings,e.extra),U=Vo(z.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(Nn),j=[...U.filter(A=>A.kind==="wood"),...P],I=U.filter(A=>A.kind==="field"),B=(A,D)=>{if(!r&&!c?.level)return 0;const q=M(A+4,D),ee=M(A-4,D),Z=M(A,D+4),Q=M(A,D-4);return[q,ee,Z,Q].every(Number.isFinite)?Math.hypot(q-ee,Z-Q)/8:0};let V=P.length>0;if(!V&&(r||c?.level))for(let A=0;A<16;A++){const D=A*Math.PI/8;if(B(85*Math.cos(D),85*Math.sin(D))>=.14){V=!0;break}}const O=x?V?108:38:V||j.length?320:180,L=[],E=[],N=[],$=[],Y=[];function se(A,D=0,q=!0,ee=!1){let Z=1/0,Q=-1/0,he=1/0,xe=-1/0;for(const[ae,de]of A.points)Z=Math.min(Z,ae),Q=Math.max(Q,ae),he=Math.min(he,de),xe=Math.max(xe,de);const[ue,ge]=i;ue<Z-qt-D||ue>Q+qt+D||ge<he-qt-D||ge>xe+qt+D||L.push({row:A,l:Z-D,r:Q+D,b:he-D,t:xe+D,pad:D,closed:q,fence:ee})}for(const A of[...C,...(e.distantBuildings||[]).filter(Nn)])se(A,.45);for(const A of[...U,...(t?.coast||[]).filter(Nn)])(!A.kind||A.ocean||["water","beach"].includes(A.kind))&&se(A,1);for(const A of Vo(z.roads,w.roads,e.distantRoads))se(A,(A.width||5)/2+.45,!1);for(const A of k)se({points:[A.a,A.b]},A.width/2+.22,!1,A.kind==="fence");for(const A of e.gates||[])se({points:[A]},2.5,!1);for(const A of e.gaps||[])se({points:[[A.west,A.north],[A.east,A.north],[A.east,A.south],[A.west,A.south]]});c?.group?.traverse?.(A=>{for(const D of A.userData.treeShadows||[])E.push(D)});function re(A,D,q=!1,ee=!1,Z=null){const[Q,he]=A,[xe,ue]=y(A);if(Math.hypot(xe,ue)+D>qt||Math.max(Math.abs(Q),Math.abs(he))+D>St||Math.abs(xe)<a/2+15+D&&Math.abs(ue)<s/2+15+D)return;for(const te of L){if(Q+D<te.l||Q-D>te.r||he+D<te.b||he-D>te.t||q&&te.fence)continue;if((te.row.points.length===1?(Q-te.row.points[0][0])**2+(he-te.row.points[0][1])**2:He(te.row,A,te.closed))<=(te.pad+D)**2)return}const ge=ee?.61:1;if(E.some(te=>te!==Z&&(te.x-xe)**2+(te.z-ue)**2<((te.r+D)*ge+(ee?0:.28))**2))return;const ae=M(xe,ue);if(!Number.isFinite(ae))return;const de=ee?1.35:.65,we=ee?.35:.1;for(const[te,Ie]of[[D,0],[0,D],[-D,0],[0,-D]]){const De=M(xe+te,ue+Ie);if(!Number.isFinite(De)||Math.abs(De-ae)>D*de+we)return}return{x:xe,y:ae,z:ue,r:D,phase:Q*2.137+he*4.711}}let fe=0;const me=k.filter(A=>A.kind==="fence").sort((A,D)=>{const q=((A.a[0]+A.b[0])*.5-i[0])**2+((A.a[1]+A.b[1])*.5-i[1])**2,ee=((D.a[0]+D.b[0])*.5-i[0])**2+((D.a[1]+D.b[1])*.5-i[1])**2;return q-ee}),ye=x?2.4:2;for(const A of me){if(fe>=v)break;const[D,q]=A.a,ee=A.b[0]-D,Z=A.b[1]-q,Q=Math.hypot(ee,Z),he=Math.max(1,Math.ceil(Q/ye)),xe=A.height??1.4,ue=A.agri?.075:.095,ge=A.agri?4020292:5988711,ae=A.agri?6060131:9212568;for(let de=0;de<=he&&fe<v;de++){const we=re([D+ee*de/he,q+Z*de/he],.12,!0);if(!we)continue;const{x:te,y:Ie,z:De}=we;E.push(we),fe++,$.push([te,Ie+xe*.5-.11,De,ue,xe+.22,ue,0,ge],[te,Ie+xe+.02,De,ue*1.34,.06,ue*1.34,0,ae])}}const ce=(A,D)=>A[0]-D[0]||A[1]-D[1],Ae=ea(S);let le=Ae;Ae.length===S.length?w.roads!==S&&(le=ea(w.roads)):Ae.some(A=>A.points.length>2)&&(le=ia({roads:Ae}).visual.roads);const X=[],ie=[];for(const A of le){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!["minor","service","tertiary","secondary"].includes(A.roadClass)||!(A.width>=2&&A.width<=14)||N.length>=b)continue;let D=Is,q=0,ee;const Z=A.points.reduce((Q,he,xe,ue)=>xe?Q+Math.hypot(he[0]-ue[xe-1][0],he[1]-ue[xe-1][1]):0,0);for(let Q=1;Q<A.points.length&&N.length<b;Q++){const[he,xe]=A.points[Q-1],ue=A.points[Q][0]-he,ge=A.points[Q][1]-xe,ae=Math.hypot(ue,ge);if(ae>0&&ae<2e3){for(;D<ae&&N.length<b;D+=Vt)if(!(q+D<4||Z-q-D<4)&&!(D<4&&Q>1&&!Qo(A.points[Q-2],A.points[Q-1],A.points[Q]))&&!(ae-D<4&&Q+1<A.points.length&&!Qo(A.points[Q-1],A.points[Q],A.points[Q+1])))for(const de of[1,-1]){const we=de*Ds(A.width),te=[he+(D*ue-we*ge)/ae,xe+(D*ge+we*ue)/ae];if(de===1&&Math.hypot(te[0]-i[0],te[1]-i[1])+yn>qt)break;const Ie=re(te,yn);if(!Ie||N.some(Xe=>Math.hypot(Xe.x-Ie.x,Xe.z-Ie.z)<23))continue;const{x:De,y:Qe,z:Ve}=Ie,Ke=8.65+.36*Math.sin(De+Ve),et=-Math.atan2(ge,ue)-n*Math.PI/180+Math.PI/2;N.push(Ie),$.push([De,Qe+Ke/2-.3,Ve,.21,Ke+.6,.21,0,10328462,!0],[De,Qe+Ke-.43,Ve,2.15,.13,.13,et,7169886]);for(const Xe of[-.91,-.49,.49,.91])$.push([De+Math.cos(et)*Xe,Qe+Ke-.25,Ve-Math.sin(et)*Xe,.11,.24,.11,0,7831413]);const qe={pos:Ie,en:te,sign:de,angle:et,width:A.width,roadClass:A.roadClass,station:q+D,top:Qe+Ke-.13,studs:$.slice(-4)};if(Jo(ee,qe,(Xe,J)=>re(Xe,J,!1,!1,ee.pos),$)&&X.push({points:[ee.en,te],bottom:Math.min(ee.top,qe.top)-.62}),ee=qe,ie.push(qe),de===1&&Math.hypot(De,Ve)>po-Vt-yn)for(const Xe of[-Vt,Vt]){if(qe.station+Xe<0||qe.station+Xe>Z)continue;const J=[te[0]+Xe*ue/ae,te[1]+Xe*ge/ae],[pe,be]=y(J);if(Math.hypot(pe,be)+yn<=po)continue;const Ye=M(pe,be);Number.isFinite(Ye)&&X.push({points:[te,J],bottom:Math.min(qe.top,Ye+9.75)-.62})}E.push(Ie);break}q+=ae,D-=ae}}}const T=$a(f?.near),oe=$a(f?.far),G=(A,D,q=!1)=>T?.(A,D,q)??oe?.(A,D,q),Se=(A,D)=>A.some(q=>He(q,D,!0)===0),ve=U.filter(A=>A.kind==="grass").concat(j.flatMap(A=>(A.holes||[]).map(D=>({points:D}))));let Ue=13791;const Me=()=>(Ue=Ue*16807%2147483647)/2147483647;function ze(A,D,q=!1,ee=!1){if(!ee&&(Us(e.coverGrid,A,D)||I.some(Q=>He(Q,A,!0)<=D*D)))return;const Z=re(A,D,!1,q);if(Z){for(const Q of X)if(He(Q,A,!1)<(D+1.1)**2&&(Z.cap=Math.min(Z.cap??1/0,Q.bottom-Z.y-1.85),Z.cap<2))return;return Z}}function Pe(A,D=!1){E.push(A);const{x:q,y:ee,z:Z,r:Q}=A,he=D?.58+Q*(.64+.46*Me()):.48+Q*(.55+.5*Me()),xe=D?Q*(.76+.22*Me()):Q*(.72+.28*Me());Y.push([q,ee-.15,Z,Q,he,xe,Me()*6.283,new _e(.72+.24*Me(),.75+.22*Me(),.7+.22*Me()),D?1:0,null,A.cap,A.phase])}const Be=[];for(const A of le){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!(A.width>=2&&A.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(A.roadClass))continue;const D=[];let q=6;for(let ee=1;ee<A.points.length;ee++){const[Z,Q]=A.points[ee-1],he=A.points[ee][0]-Z,xe=A.points[ee][1]-Q,ue=Math.hypot(he,xe);if(ue>0&&ue<2e3){for(;q<ue;q+=11){const ge=q;for(const ae of[-1,1]){const de=ae*(A.width/2+3.1),we=[Z+(ge*he-de*xe)/ue,Q+(ge*xe+de*he)/ue],te=Math.hypot(we[0]-i[0],we[1]-i[1]);te<qt&&D.push({p:we,dist:te})}}q-=ue}}D.sort((ee,Z)=>ee.dist-Z.dist||ce(ee.p,Z.p)),D.forEach((ee,Z)=>Be.push({...ee,rank:Z}))}for(const{p:A}of Be.sort((D,q)=>D.rank-q.rank||D.dist-q.dist||ce(D.p,q.p))){if(Y.length>=(x?16:32))break;if(Se(I,A))continue;const D=ze(A,1.32+Me()*1.15);!D||Y.some(([q,,ee])=>Math.hypot(D.x-q,D.z-ee)<8)||Pe(D,Y.length%4===1)}const je=Y.length;let Je=0;const We=Math.min(O-Y.length,x?24:84);for(const A of Or(I,i,qt,We)){const D=ze(A,1.18,!1,!0);if(D&&(D.cap=Math.min(D.cap??1/0,3.1+.42*Math.sin(D.phase)),Pe(D),++Je>=We))break}const R=x?V?920:380:V||j.length?2600:1100;if(T||oe||j.length||e.coverGrid?.length||V)for(let A=0;A<R&&Y.length<O;A++){const D=A*2.399963,q=16+116*Math.sqrt(Me()),ee=i[0]+q*Math.cos(D),Z=i[1]+q*Math.sin(D),Q=[ee,Z],[he,xe]=y(Q),ue=B(he,xe)>=.15,ge=Se(j,Q);if(!ge&&Se(ve,Q))continue;const ae=ge||Kt(e.coverGrid,ee,Z)>=.52;if(!ae&&Kt(e.coverGrid,ee,Z,"grass")>.5)continue;if(!ae){if(ue&&!T&&!oe){if(C.some(we=>He(we,Q,!0)<225))continue}else if(!G(ee,Z,ue)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([we,te])=>G(ee+we,Z+te,ue)).length<(ue?2:3))continue}const de=ze(Q,1.25+(ae?2.85:2.35)*Me(),ae||ue);de&&Pe(de,Me()<(ue||Se(P,Q)?.54:.44))}if(!Y.length&&!$.length)return null;const ne=new Cn,_=new xa,K=new _e;ne.name="근경 식생·도로변 시설",ne.userData.siteBackdrop=!0,ne.userData.counts={trees:Y.length,roadside:je,poles:N.length,posts:fe},Je&&(ne.userData.counts.orchardTrees=Je),ne.position.set(a/2,0,s/2),ne.scale.x=-1;function H(A,D,q,ee){const Z=new bn(D,q,ee.length);Z.name=A,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,ee.forEach(([Q,he,xe,ue,ge,ae,de,we],te)=>{_.position.set(Q,he,xe),_.scale.set(ue,ge,ae),ee[te][9]?_.quaternion.copy(ee[te][9]):_.rotation.set(0,de,0),_.updateMatrix(),Z.setMatrixAt(te,_.matrix),Z.setColorAt(te,K.set(we))}),D.morphAttributes.position&&(ee.forEach((Q,he)=>Z.setMorphAt(he,{morphTargetInfluences:[Q[8]?1:0]})),Z.morphTexture.needsUpdate=!0),ne.add(Z)}$.length&&H("도로변 전주·울타리 기둥",Kr($),new sn,$);let W;if(Y.length){const A=ti(ne,null);ne.userData.applySeason({season:o});const D=[],q=[Y.filter(ee=>!ee[8]),Y.filter(ee=>ee[8]===1)];!Je&&(!q[0].length||!q[1].length)&&(q[0]=Y.filter((ee,Z)=>Z%2===0),q[1]=Y.filter((ee,Z)=>Z%2===1));for(let ee=0;ee<2&&ee<Y.length;ee++){const Z=q[ee];if(!Z.length)continue;const Q=ee===1,he=Rl(Q,x);let xe=0;for(let ge=1;ge<he.pos.length;ge+=3)xe=Math.max(xe,he.pos[ge]);for(const ge of Z)ge[10]&&(ge[4]=Math.min(ge[4],ge[10]/xe)),D.push({x:ge[0],z:ge[2],r:ge[3],h:xe*ge[4],evergreen:Q,phase:ge[11]});la(ne,"근경 수목",he,A,Q?"pine":"broad");const ue=ne.children.at(-1);ne.remove(ue),ue.geometry.setAttribute("treePhase",new Ms(Float32Array.from(Z,ge=>ge[11]),1)),H(ue.name,ue.geometry,ue.material,Z)}if(delete ne.userData.treeShadows,l?.domElement&&(W=Js([],D,M)),W){if(r||c?.level){const ee=W.mesh.geometry;W.mesh.geometry=ya(ee,M,!0),ee.dispose()}W.mesh.name="근경 수목 그림자",W.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),ne.add(W.mesh)}}return{group:ne,poleEnds:ie,dispose(){ne.removeFromParent(),W&&(ne.remove(W.mesh),W.dispose(),W=null);for(const A of ne.children)A.dispose(),A.geometry.dispose(),A.material.dispose();ne.clear()}}}const ua=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Vn=512,To=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Fc=`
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
}`,Rc=`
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
}`,Ec=`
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
}`;function Ka(e,t){const r=new zs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=Ot,n.magFilter=Ot,n.wrapS=Pa,n.wrapT=Pa,n.generateMipmaps=!1;return r}function Lc(e,t){const r=t?.image;if(!e?.render||!r?.width||!r?.height)return null;const n=Math.max(64,Math.min(1024,r.width>=512?r.width>>1:r.width)),i=Math.max(64,Math.min(1024,r.height>=512?r.height>>1:r.height)),a=Ka(n,i),s=Ka(n,i),f=new At;f.setAttribute("position",new tt([-1,-1,0,3,-1,0,-1,3,0],3));const l=new _i(-1,1,1,-1,0,1),o=new Ni,c=new gt(f,null);c.frustumCulled=!1,o.add(c);const u=new Uo({glslVersion:Po,vertexShader:To,fragmentShader:Fc,uniforms:{nearMap:{value:t},texel:{value:new Tt(1/r.width,1/r.height)}},depthTest:!1,depthWrite:!1}),h=new Uo({glslVersion:Po,vertexShader:To,fragmentShader:Rc,uniforms:{featA:{value:s.textures[0]},featB:{value:s.textures[1]},stepUv:{value:new Tt(1/n,1/i)}},depthTest:!1,depthWrite:!1}),d=new Uo({glslVersion:Po,vertexShader:To,fragmentShader:Ec,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Tt(1/n,0)}},depthTest:!1,depthWrite:!1}),g=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(s),e.render(o,l),c.material=h,e.setRenderTarget(a),e.render(o,l),c.material=d,e.setRenderTarget(s),e.render(o,l),d.uniforms.srcA.value=s.textures[0],d.uniforms.srcB.value=s.textures[1],d.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(o,l)}catch{return a.dispose(),null}finally{e.setRenderTarget(g),e.autoClear=p,s.dispose(),u.dispose(),h.dispose(),d.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:i,bytes:n*i*4*2,dispose(){a.dispose()}}}const _c=`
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
};`;async function Nc(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([_c],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const f=()=>{r?.removeEventListener("abort",l),i.terminate(),URL.revokeObjectURL(n)},l=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(r?.aborted){l();return}r?.addEventListener("abort",l,{once:!0}),i.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function Vc(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const l=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:r});if(!l.ok)throw new Error("material");const o=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function Tc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=ua.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await Nc(i,Vn,e)??await Vc(i,Vn,e),s=new Vi(a,Vn,Vn,ua.length);return s.wrapS=s.wrapT=On,s.generateMipmaps=!0,s.minFilter=cn,s.magFilter=Ot,s.anisotropy=t,s.needsUpdate=!0,s}function Wc(e,t,r,n){const i=e.domElement;let a,s=!1,f=t;const l={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new ot(...n.dir).normalize()}};let o=!1,c=!1,u=null;function h(x){c||(f=x,!(s||!x?.near?.texture)&&(u?.dispose(),u=Lc(e,x.near.texture),l.scanWeightA.value=u?.weightA??null,l.scanWeightB.value=u?.weightB??null,l.scanWeightsReady.value=u?1:0))}h(t);async function d(){const x=a=new AbortController,{signal:b}=x,v=setTimeout(()=>x.abort(),14e3);try{const y=e.capabilities.getMaxAnisotropy?.()||1,M=await Tc(b,y);if(c||b.aborted)throw M.dispose(),new Error("aborted");l.scanDetail.value=M,l.scanReady.value=1,i.dataset.groundDetail=`${Vn}x${ua.length}`,r()}catch{!c&&!s&&a===x&&(i.dataset.groundDetail="fallback")}finally{clearTimeout(v)}}function g(){a?.abort(),a=null,l.scanReady.value=l.scanWeightsReady.value=0,l.scanDetail.value?.dispose(),l.scanDetail.value=null,u?.dispose(),u=null,l.scanWeightA.value=l.scanWeightB.value=null,o&&delete i.dataset.groundDetail,o=!1}function p(){s=!0,g()}function m(){if(!(!s||c)){s=!1;try{h(f)}catch{u=null}r()}}return i.addEventListener?.("webglcontextlost",p),i.addEventListener?.("webglcontextrestored",m),{uniforms:l,updateAtlas(x){h(x)},consider(x){o||c||s||Math.abs(x.position.y)>260&&x.matrixWorld.elements[9]>.7||(o=!0,i.dataset.groundDetail="loading",d())},dispose(){c=!0,i.removeEventListener?.("webglcontextlost",p),i.removeEventListener?.("webglcontextrestored",m),f=null,g()}}}const Za=`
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
`;async function Oc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([xi(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:l}=new r().parse(i);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new zn(a,s,f,Ti,l);return o.colorSpace=Wi,o.wrapS=On,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=cn,o.magFilter=Ot,o.needsUpdate=!0,new Gn({side:Cs,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new _e},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ja(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Gc({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,s=null,f=null,l=null,o=null,c,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function g(){if(!l){const x=o=new AbortController;c=setTimeout(()=>x.abort(),12e3),l=Oc(x.signal).then(b=>b&&(u||x.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(c))}return l}async function p(x,b=x){const v=s?.uniforms??n?.material?.uniforms,y=v?.night?.value||(v?.cover?.value??0)>.5;if(u||y||!n||i?.dataset?.aerial!=="active"||!Ja(x,b))return h(),!1;const M=++a,z=n.material,S=f||await g();if(!S||u||M!==a||i.dataset.aerial!=="active"||n.material!==z||!Ja(x,b))return!1;z!==S&&(s=z);const w=S.uniforms;return w.horizon.value.copy(s.uniforms?.horizon?.value??new _e(12374749)),w.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),w.targetAlt.value=x.alt*Math.PI/180,n.material=S,r?.(),!0}function m(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(c),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=l=o=null)}return{show:p,pause:h,dispose:m}}const Qa=[60,80],co=`smoothstep(${Qa[0]}.,${Qa[1]}.,length(blendView))`,Wo=new WeakMap;function oi(e){return Wo.has(e)||Wo.set(e,{value:0}),Wo.get(e)}function es(e,t=0){oi(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Hc(e,t,r,n,i){const a=new Map;function s(l){const o=t?.__neoTexCache?.near,c=l?.material;if(!o||c?.map!==o||!c.isMeshBasicMaterial||!c.transparent||!l.userData.siteBackdrop||a.has(l))return;const u=c.clone(),h=l.geometry.parameters,d=l.position,g=({position:p})=>new ot((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,m){c.onBeforeCompile.call(this,p,m),p.uniforms.yardAerialRadius=oi(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(p.uniforms.yardKey={value:g(i[0])},p.uniforms.yardFill={value:g(i[1])},p.uniforms.yardRatio={value:new Tt(1,h.height/h.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${co};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=u,a.set(l,()=>{l.material===u&&(l.material=c),u.dispose()})}for(const l of e.children)s(l);const f=l=>s(l.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const l of a.values())l();a.clear()}}const ha=Math.PI/180,qc=2*Math.PI*6378137,Xc=Math.atan(Math.sinh(Math.PI))/ha,Yc=19,$c=(e,t)=>(e%t+t)%t,Nt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Kc(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function Zc(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function ai(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Jc(e,t){return ai(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function si(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function ts(e,t,r,n,i){const{x:a,y:s,n:f,step:l}=Kc(e,t),o=n/l,c=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(f,Math.ceil(s+o)),g=u-c,p=d-h;if(g<1||p<1||g>f||g*p>i)return null;const m=(v,y)=>Zc(e,(v-a)*l,(s-y)*l),x=[];for(let v=h;v<d;v++)for(let y=c;y<u;y++){const M={z:t,x:$c(y,f),y:v},z=[m(y,v),m(y+1,v),m(y+1,v+1),m(y,v+1)];x.push(si({tile:M,col:y-c,row:v-h,inner:r,outer:n,corners:z},M,[0,0,1]))}const b={z:t,columns:g,rows:p,metresPerTile:l,west:(c-a)*l,north:(s-h)*l,corners:[m(c,h),m(u,h),m(u,d),m(c,d)]};return{cells:x,bounds:b}}function Qc(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=e||{},{longitude:l,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![l,o,n,i,a,...r].every(Number.isFinite)||Math.abs(l)>180||Math.abs(o)>Xc||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return Nt("invalid");const c=o*ha,u=n%360*ha,h=qc*Math.cos(c),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return Nt("extent");const g=ts(d,Yc,0,i,f);if(!g)return Nt("budget");const p=g.cells;for(let m=s;m>=16;m--){const x=ts(d,m,i,a,f-p.length);if(!x)continue;const b=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:a,farZoom:m,near:p,far:b,nearGrid:g.bounds,farGrid:x.bounds,tiles:[...p,...b].map(v=>v.tile)}}return Nt("budget")}function ef(e,t){if(e?.mode!=="aerial")return Nt(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return Nt("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],f=r[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Nt("missing");if(!ai(s.tile,f.tile))return Nt("mismatch");const l=Jc(s.tile,f.source);if(!l)return Nt("mismatch");i.push(si(s,f.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function tf(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function nf({z:e,x:t,y:r}){const n=tf(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const Lt=({z:e,x:t,y:r})=>[e,r,t].join("/"),$n=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function So(e){try{e?.close()}catch{return!1}}async function of(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await r(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(So(f),null):f}function af(e,t,r){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){So(o);return}a=!0,clearTimeout(l),r.delete(f),n(o)}function f(){s(null),i.abort()}const l=setTimeout(f,t.timeoutMs);r.add(f),of(e,t.fetchImpl,t.decode,i.signal).then(s,()=>s(null))})}function sf(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:r.image},release(){s||(s=!0,--r.users===0&&(So(r.image),r.image=null))}}}function rf({urlFor:e,fetchImpl:t,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:r,timeoutMs:n},s=new Set;let f=0;function l(){for(;f<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((g,p)=>{function m(){s.delete(x),g(null)}function x(){d.delete(m),f++,h().then(g,p).finally(()=>{f--,l()})}s.add(x),d.add(m),l()})}async function c(h,{signal:d,requireComplete:g=!1}={}){const p=Array.from(h,nf),m=new Set;let x=!1;const b=new Map,v=new Map,y=()=>{for(const k of m)k();m.clear()};function M(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||d?.aborted)return null;let U;try{U=e({...k,path:Lt(k)})}catch{return null}if(!U)return null;for(let P=0;P<C&&!x&&!d?.aborted;P++){const j=await af(U,a,m);if(j)return{image:j,users:0}}return null}async function S(k){const C=$n(k),U=Lt(C);return b.has(U)||b.set(U,o(()=>z(C,1),m).then(P=>(v.set(U,P),P))),b.get(U)}async function w(k,C,U=!1){const P=[];for(const B of k){const V=Lt(B);v.has(V)||(v.set(V,null),P.push(B))}let j=0;async function I(){for(;j<P.length&&!x&&!d?.aborted;){const B=P[j++],V=await o(()=>z(B,C),m);v.set(Lt(B),V),U&&!V&&!x&&!d?.aborted&&(!B.z||!await S(B))&&(x=!0,y())}}await Promise.all(Array.from({length:Math.min(i,P.length)},I)),M()}M(),d?.addEventListener("abort",y,{once:!0});try{const k=new Set(p.map(Lt)),C=g&&!p.some(j=>j.z>0&&k.has(Lt($n(j))));if(await w(p,3,C),x)return{tiles:p.map(()=>null),release(){}};const U=p.filter(j=>j.z>0&&!v.get(Lt(j)));U.length&&await w(U.map($n),1),M();const P=p.map(j=>{const I=v.get(Lt(j))||!j.z?j:$n(j),B=v.get(Lt(I));return B?sf(j,I,B):null});return{tiles:P,release(){for(const j of P)j?.release()}}}finally{d?.removeEventListener("abort",y);for(const k of v.values())k&&!k.users&&So(k.image);v.clear()}}async function u(h,d){return(await c([h],d)).tiles[0]}return{loadTile:u,loadTiles:c}}const lf=rf({urlFor:({path:e})=>Fi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),vn=256;function Kn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function cf(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function ff(e,t,r,n=.35){const i=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let f=1;f<r-1;f++)for(let l=1;l<t-1;l++){const o=f*a+l*4;for(let c=0;c<3;c++){const u=o+c;e[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function ns(e,t,r,n,[i,a],s,f=!1){const l=document.createElement("canvas");l.width=e.columns*vn,l.height=e.rows*vn;try{const o=l.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:g,row:p}=t[d],{bitmap:m,sx:x,sy:b,sw:v,sh:y}=r[n+d];o.drawImage(m,x,b,v,y,g*vn,p*vn,vn,vn)}if(f){const d=o.getImageData(0,0,l.width,l.height);ff(d.data,l.width,l.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const c=new wo(l);s.push(c),c.colorSpace=Mo,c.flipY=!1;const u=e.west+i,h=e.north+a;return{texture:c,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw l.width=l.height=0,o}}async function uf({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if(Kn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Qc({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:f}=cf(n);let l,o=!1;try{l=await lf.loadTiles(i.tiles,{signal:n,requireComplete:!0}),Kn(n);const c=ef(i,l);if(c.mode!=="aerial")return null;const u=ns(c.nearGrid,c.near,l.tiles,0,a,s,!0),h=ns(c.farGrid,c.far,l.tiles,c.near.length,a,s);return Kn(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(c){if(Kn(n),c?.name==="AbortError")throw c;return null}finally{l?.release(),o||f()}}const os=3;function hf({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-os,outer:e+os,x:t/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function df(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function pf(e,{near:t,far:r}){const n=i=>new Tn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Tt(e.x,e.z)},blendGrid:{value:new Tn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new Tt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function Zn(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function mf(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v12:"+t+a+i,n.onBeforeCompile=function(s,f){if(e.onBeforeCompile.call(this,s,f),Object.assign(s.uniforms,r),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Zn(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?Za:""}
   `+Zn(s.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${co};
    float fade=min(siteFar,eyeFar);
    ${a?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Zn(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${co});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Za:""}
   ${i?Nr:""}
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
     float eyeFar=${co};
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
      float grain=computeGroundGrain(enBlend,uvN,photoSrgb,landHint);
      ${i?"grain=mix(grain,1.,.72*yardMix);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function gf({ground:e,group:t,options:r,atlas:n,detail:i,verify:a}){const s=hf(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=df(n,s),l=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new ot(.49,.72,.49)}}:null,o={...pf(s,f),...l,...i?.uniforms},c=[];if(r.yards?.length){const p=r.yards.map(x=>new Tn(...x));for(;p.length<8;)p.push(p[0]);o.hallBoxes={value:p};const m=Wr(r.yardEdges,r.offset||[0,0]).map(x=>new Tn(...x));for(;m.length<8;)m.push(new Tn(1e4,1e4,0,0));o.yardEdges={value:m},o.roadCast={value:new Tt(...Tr(f.near,r.yardRoads,r.offset||[0,0]))}}const u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:m,mat:x}of c)p.material===x&&(p===e&&(m.map=x.map),p.material=m),x.dispose()}}function g(p,m){const{material:x}=p;if(Array.isArray(x)||p.isInstancedMesh)throw Error("unsupported surface");const b=mf(x,m,o);c.push({mesh:p,material:x,mat:b})}try{g(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;if(m.roadInfo)g(p,"road");else if(m.parking)g(p,"parking");else{if(m.edge)return;m.cover?g(p,"cover"):p.name==="지도 해변"?g(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&g(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,m,x,...b){u?.call(this,p,m,x,...b),i.consider(x)}),{restore:d}}catch(p){throw d(),p}}function vf(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let c=0;;c++){const u=n.getError();if(u===n.NO_ERROR)break;if(c>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new zs(2,2),a=e.getRenderTarget(),s=e.debug,f=s.onShaderError,l=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=l,s.onShaderError=f,i.dispose()}}function Jn(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function xf(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const Qn=new WeakMap;function bf(e,t,r){let n=Qn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=uf({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:f},Qn.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Qn.get(e)!==n||(Qn.delete(e),n.controller.abort())}}}function yf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a},s,f){const l=n.domElement;let o,c,u,h,d,g=0;function p(w){!l?.dataset||l.dataset.aerial===w||(l.dataset.aerial=w,l.dispatchEvent(new Event("neo-aerial")))}function m(){d?.dispose(),d=null,o?.release(),o=null}let x;function b(w,k,C,U,P){try{w.nature=Dc({...k,w:i,d:a,level:C.level,atlas:P,renderer:n,sun:U,layout:C}),w.nature&&e.add(w.nature.group)}catch{w.nature?.dispose(),w.nature=null}try{const j=xc({...k,nearPoles:w.nature?.poleEnds,w:i,d:a,level:C.level,atlas:P,renderer:n,sun:U});j&&(j.group.name="site-horizon-belt",e.add(j.group),w.horizon=j)}catch{w.horizon=null}}function v(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function y(w,k){v(),!(!w?.data||!k||w.regional||c)&&(x={},b(x,w,k,w.sun))}function M(){v(),++g,es(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function z(){M(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const w=o;o=null,w&&queueMicrotask(w.release)}function S(w,k,C){v();const{pin:U,offset:P=[0,0],bearing:j=180,data:I}=w;if(!k||!I||!U||w.regional||!ja(globalThis.location)){z(),y(w,k);return}if(u===w){y(w,k),p("fallback");return}u=null;const B=[U.latitude,U.longitude,...P].join("/"),V=++g;B!==o?.key&&(m(),o=bf(l,B,{pin:U,offset:P,bearing:j})),p("loading"),o.pending.then(O=>{if(V===g){try{if(!O||!ja(globalThis.location)){u=w,m(),y(w,k),p("fallback"),f();return}const L=n.capabilities.getMaxAnisotropy?.()||1;for(const Y of[O.near?.texture,O.far?.texture])Y&&Y.anisotropy!==L&&(Y.anisotropy=L,Y.needsUpdate=!0);const E={w:i,d:a,bearing:j,offset:P,radius:xf(I),yardEdges:I.walkFronts,yardRoads:I.roads,yards:_r(I.buildings,P)},N=!w.day||w.day==="now"?Jn(j):w.sun;d?d.updateAtlas?.(O):d=Wc(n,O,f,N?.dir?N:Jn(j)),N?.dir&&d.uniforms.scanLight.value.set(...N.dir).normalize(),c={layer:gf({ground:s,group:k.group,options:E,atlas:O,detail:d,verify:()=>vf(n,e,r)}),layout:k},b(c,w,k,N,O),k.setAerial(!0,O),es(e,E.radius),(!w.day||w.day==="now")&&C(Jn(j)),p("active"),h??=Gc({skyScene:t,renderer:n,wake:f}),h.show(Jn(j),w).catch(()=>h?.pause())}catch{const L=!!c;z(),u=w,L&&C(w.sun),y(w,k),p("fallback")}f()}})}return{pause:M,show:S,showVector:y,dispose:z}}const Wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},as={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function wf(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const l=new qi(f);l.flipY=!1,l.colorSpace=Mo,l.wrapS=On,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const Oo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Mf(e){return()=>(e=e*16807%2147483647)/2147483647}function kf(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new zn(t,128,128,Ss);return r.wrapS=r.wrapT=On,r.generateMipmaps=!0,r.magFilter=Ot,r.minFilter=cn,r.needsUpdate=!0,r}const ii=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Sf({profile:e,weather:t,night:r,season:n,mapped:i,grain:a,haze:s,horizon:f,lightDir:l,join:o}){return new Gn({side:Cs,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:r},cover:{value:e.clouds},lightDir:{value:l},sky:{value:r?new _e(529970):new _e(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ii}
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
      }`})}function zf(e,t,r,n){const i=e.material,a=e.material=i.clone();return a.blending=Gi,a.blendSrcAlpha=Hi,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){i.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=t,s.uniforms.siteGrain=r,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Cf({w:e,d:t,h:r,size:n,weather:i,night:a,grain:s,haze:f,time:l}){const o=new gt(new Sn(n*14,n*14),new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:l,height:{value:r},size:{value:n},halfSize:{value:new Tt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ii}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function Af({size:e,w:t,d:r,h:n,weather:i,random:a,time:s,renderer:f,night:l}){const o=i==="snow",c=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*c*3);for(let m=0;m<u;m++){const x=m*c*3;h[x]=a()-.5,h[x+1]=a(),h[x+2]=a()-.5,o||h.copyWithin(x+3,x,x+3)}const d=new At;d.setAttribute("position",new An(h,3));const g=new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:l},size:{value:e},room:{value:new ot(t/2+.35,n+.45,r/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new Xi(d,g):new Yi(d,g);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,r/2),p.renderOrder=6,p.frustumCulled=!1,p}function jf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),l=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++)o*o+c*c>2||t.set([l,l,l,255],((f+o)*96+s+c)*4)}const r=new zn(t,96,96);return r.generateMipmaps=!0,r.magFilter=Ot,r.minFilter=cn,r.needsUpdate=!0,r}function Uf({group:e,w:t,d:r,size:n,season:i,random:a,weather:s},f,l){const o=As.clamp(n*.5,10,19)+6.5,c=i===Wn.winter;for(const u of[-1,0,1]){const h=new Cn;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?r:t)+o*1.4,g=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new bn(new Zo(.64,1,1,6),new sn({color:6508610}),g*9),m=new bn(new Zo(1,1,.085,16),new sn({color:s==="snow"?14213869:6577746}),g),x=new bn(new Sn,new sn({map:l,alphaTest:.43,side:fn}),g*99),b=new bn(new Sn(5,5),new Gn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),g);b.renderOrder=2,h.add(p,m,x,b);const v=new xa,y=new ot(0,1,0),M=new _e,z=(S,w,k,C)=>{const U=k.clone().sub(w);v.position.lerpVectors(w,k,.5),v.scale.set(C,U.length(),C),v.quaternion.setFromUnitVectors(y,U.normalize()),v.updateMatrix(),p.setMatrixAt(S,v.matrix)};for(let S=0;S<g;S++){const w=d*((S+.38+a()*.24)/g-.5),k=a()*3.1,C=3.9+a()*2.7,U=new ot(w,0,k),P=i.leaves[(S+u+1)%i.leaves.length];v.position.set(w,.043,k),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),m.setMatrixAt(S,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),b.setMatrixAt(S,v.matrix),z(9*S,U,new ot(w,C*.93,k),C*.018);for(let j=0;j<9;j++){const I=j*2.4+w,B=.45+j*.062,V=C*(c?(1-B)*.29:(1-B)*.41),O=new ot(w+V*Math.cos(I),C*B,k+V*Math.sin(I));j<8&&z(9*S+j+1,new ot(w,C*(B-.21),k),O,C*.006);for(let L=0;L<11;L++){v.position.copy(O),v.position.x+=(a()-.5)*1.5,v.position.z+=(a()-.5)*1.5,v.position.y+=a()*.55,v.rotation.set((a()-.5)*2,L*1.76,a()-.5);const E=C*(.19+a()*.13)*(c?1.3-B*.84:1);v.scale.set(E,E*(c?.75:1),1),v.updateMatrix();const N=S*99+j*11+L;x.setMatrixAt(N,v.matrix),M.setHex(P).multiplyScalar(.69+a()*.46+B*.31),s==="snow"&&M.lerp(new _e(15134450),L%3===0?.47:.12),x.setColorAt(N,M)}}}}}function Pf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a,h:s,sun:f,sunRoof:l}){const o=e.userData.__neoBounds?.topH||s||4,c=Math.max(i,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,g=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let m=null,x=0,b=null;function v(){b?.dispose(),b=null}function y(){if(!m)return;const{group:S,sky:w,original:k,lights:C,grain:U,foliage:P}=m;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),g&&(g.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:j,color:I,intensity:B}of C)j.color.copy(I),j.intensity=B;S.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),w?.dispose(),U.value.dispose(),P?.dispose(),m=null}function M(S){if(!m)return!1;const{animated:w,original:k,sky:C,sides:U}=m,P=b?.texture,j=P&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=P||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!P),r){const I=r.position,B=I.x-i/2,V=I.z-a/2,O=Math.hypot(B,I.y-o*.4,V);if(k.resetPaving&&!m.mapped&&(m.join.value=Math.min(.087,Math.abs(I.y)/(c*5.75))),n&&m.darkMap){const L=As.smoothstep(O/c,3,13);n.toneMappingExposure=k.exposure*(.235+.067*L)}e.fog.near=Math.max(c*.06,O-c*.89),e.fog.far=e.fog.near+m.range*Math.max(c,m.minSpan);for(const{line:L,side:E}of U)L.visible=I.y>o+9||(E?E*B:V)<Math.hypot(B,V)*.25}if(w){const I=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(I-x)/1e3)),x=I}return w||!!j}function z(S){if(y(),!S){b&&queueMicrotask(()=>{m||v()});return}const{weather:w="clear",night:k=!1,mapped:C=!1}=S,U=Object.hasOwn(Oo,w)?Oo[w]:Oo.clear,P=Object.hasOwn(Wn,S.season)?Wn[S.season]:Wn.summer,j=Mf(32873),I=(w==="rain"||w==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:g?.opacity,exposure:n?.toneMappingExposure},V=[f,l].filter(Boolean).map(le=>({light:le,color:le.color.clone(),intensity:le.intensity})),O=f?f.position.clone().sub(f.target.position).normalize():new ot(.5,.8,-.3).normalize(),L=new Cn,E=[];L.name="site-atmosphere";const N={value:kf(j)},$={value:new _e(Ps(w,k))},Y=$.value.clone();if(!C&&w!=="fog"){const le=k?w==="snow"?6385798:2635592:w==="rain"?5002847:w==="snow"?14017002:9145999;Y.lerp(new _e(le),.89)}const se={value:0};!C&&w!=="fog"&&u&&d?.isMeshBasicMaterial&&r&&(B.resetPaving=zf(h,se,N,w==="snow"));const re={size:c,w:i,d:a,h:o,season:P,profile:U,weather:w,night:k,mapped:C,group:L,renderer:n,random:j,time:p,grain:N,haze:$,horizon:Y,lightDir:O,join:se},fe=u?Sf(re):null,me=fe&&!k&&!C&&w!=="fog"&&w!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(as,S.season)?as[S.season]:null;(b?.url||null)!==me&&(v(),me&&(b=wf(me,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const ye=C||me?null:jf(j),ce=S.data?.distantBuildings?.length?w==="clear"?91:104:42;m={original:B,group:L,sky:fe,mapped:C,darkMap:k&&C,grain:N,foliage:ye,lights:V,sides:E,join:se,range:U.range,animated:I,minSpan:w==="fog"?10:C?ce:17},u&&(u.material=fe),e.fog=new Oi(Y,0,c*U.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:w==="rain"?.73:1)),m.relight=()=>{f&&O.copy(f.position).sub(f.target.position).normalize();for(const{light:le}of V)le.intensity*=k?.52:U.sunlight,le.color.lerp(new _e(k?9418736:P.sun),k?1:.55)},m.relight(),d&&h.material.color.multiply(new _e(k?11780828:w==="rain"?7702166:w==="cloudy"?14936303:16777215)),g&&(g.opacity*=k?.44:U.sunlight),ye&&Uf(re,E,ye);const Ae=[];if(k){const le=Math.max(9,Math.min(35,c*.86)),X=new Ba(16766639,le*le*3.42,le*3.6,2);X.position.set(i*.72,o*1.45,-le);const ie=new Ba(9812976,le*le*1.9,le*3.6,2);ie.position.set(-le*1.1,o*1.55,a*.91),C&&(X.position.set(i*.76+le*.25,o*1.6,-le*.8),ie.position.set(-le*.76,o*1.68,a+le*.63),X.intensity*=1.58,ie.intensity*=2.12),Ae.push(X,ie),L.add(X,ie)}C&&(B.resetPaving=Hc(e,n,w,k,Ae)),(w==="rain"||w==="snow")&&L.add(Cf(re)),(w==="rain"||w==="snow")&&L.add(Af(re)),L.traverse(le=>{le.userData.siteBackdrop=!0,le.userData.__noGtao=!0}),e.add(L),x=performance.now(),M(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>m?.relight(),get grain(){return m?.grain.value},dispose(){y(),v()}}}const Ge=200;function Bf(e){if(e.length<180||e.length>2800||e.some(m=>m%Ge===0||m%Ge===Ge-1||m<Ge||m>=Ge*(Ge-1)))return null;let t;for(let m=0;m<90;m+=2){const x=m*Math.PI/180,b=Math.cos(x),v=Math.sin(x);let y=1/0,M=-1/0,z=1/0,S=-1/0;for(const U of e){const P=U%Ge+.5,j=Math.floor(U/Ge)+.5,I=P*b+j*v,B=j*b-P*v;y=Math.min(y,I),M=Math.max(M,I),z=Math.min(z,B),S=Math.max(S,B)}const w=M-y+1,k=S-z+1,C=w*k;(!t||C<t.area)&&(t={c:b,s:v,w,d:k,area:C,u:(y+M)/2,v:(z+S)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s:a,u:s,v:f}=t,l=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const m of e){const x=m%Ge+.5,b=Math.floor(m/Ge)+.5;l[Math.floor(x*i+b*a-s+r/2)]++,o[Math.floor(b*i-x*a-f+n/2)]++}function c(m,x){let b=0,v=m.length;for(;b<v&&m[b]<x*.55;)b++;for(;v>b&&m[v-1]<x*.55;)v--;return[b,v]}const[u,h]=c(l,n),[d,g]=c(o,r);if(h-u<9||g-d<9||(h-u)*(g-d)<170)return null;let p=0;t.u+=(u+h-r)/2,t.v+=(d+g-n)/2,t.w=h-u,t.d=g-d;for(const m of e){const x=m%Ge+.5,b=Math.floor(m/Ge)+.5;Math.abs(x*i+b*a-t.u)<=t.w/2&&Math.abs(b*i-x*a-t.v)<=t.d/2&&p++}return p<.89*t.w*t.d||p<.9*e.length?null:t}function If(e,t=[0,0]){if(e?.length!==4*Ge*Ge)return[];const r=new Uint8Array(Ge*Ge),n=[];for(let i=0;i<r.length;i++){const a=i*4,s=e[a],f=e[a+1],l=e[a+2];e[a+3]===255&&s>=122&&f>=135&&l>=135&&f>=s-8&&l>=f-12&&l-s<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let g=function(y,M){const[z,S]=d(y,M);if(z<0||S<0||z>=Ge||S>=Ge)return NaN;const w=(Math.floor(S)*Ge+Math.floor(z))*4;return e[w+3]===255?(e[w]+e[w+1]+e[w+2])/3:NaN};if(!r[i])continue;r[i]=0;const a=[i];for(let y=0;y<a.length;y++){const M=a[y];for(const z of[M-Ge,M+Ge,M-1,M+1])!r[z]||Math.abs(M%Ge-z%Ge)>1||(r[z]=0,a.push(z))}const s=Bf(a);if(!s)continue;const{c:f,s:l,w:o,d:c,u,v:h}=s,d=(y,M)=>[(u+y)*f-(h+M)*l,(u+y)*l+(h+M)*f];let p=0,m=0;for(const y of[-1,1])for(const M of[!0,!1]){let z=0,S=0;for(let w=-5;w<=5;w++){const k=P=>M?g(y*(o/2+P),c*w/13):g(o*w/13,y*(c/2+P)),C=k(-2),U=k(2);C-U>30&&z++,U<90&&C-U>55&&S++}z>=8&&p++,S>=7&&m++}if(p<3||!m)continue;const x=(y,M)=>{const[z,S]=d(y,M);return[t[0]+z-Ge/2,t[1]+Ge/2-S]},b=(o-1)/2,v=(c-1)/2;n.push({area:a.length,points:[x(-b,-v),x(b,-v),x(b,v),x(-b,v)],c:f,s:l,l:b,h:v,centre:x(0,0)})}return n}function Df(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:a,points:s,c:f,s:l,l:o,h:c,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*c<180||!t.buildings.some(m=>m.industrial===!0&&m.points?.length&&He(m,[u,h],!0)<6400))continue;const d=([m,x])=>[(m-u)*f-(x-h)*l,(m-u)*l+(x-h)*f];if(i.some(m=>m.points?.length&&kn(m.points.map(d),o*2,c*2))||(t.full?.roads||t.roads).some(m=>{const x=$o(m)+.5;return m.points.some((b,v)=>v&&yo(d(m.points[v-1]),d(b),o+x,c+x))}))continue;const g=nr(s,[],a);if(g<=3)continue;const p={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:g,floors:1};if(n.push(p),i.push(p),n.length===3)break}return n}function Ff(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=Ge;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:l}=e;i.drawImage(e.texture.image,a-r[0]+Ge/2,r[1]-s+Ge/2,f-a,s-l);const o=If(i.getImageData(0,0,Ge,Ge).data,r);return Df(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function ss(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(zt(e.points))/2}}function Rf(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(ss),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=ss(i);if(!(a.area>0))continue;let s=null;for(const f of r){if(i.floors!==f.block.floors||i.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const l=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(l<.65*o))try{const u=Hn.intersection([i.points],[f.block.points]).reduce((h,[d,...g])=>h+Math.abs(zt(d))/2-g.reduce((p,m)=>p+Math.abs(zt(m))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(s){s=null;break}s=f.block}catch{s=null;break}}s&&t(s)&&n.add(i)}return n}function ri(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],g=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((g[0]-h)*(p[0]-h)+(g[1]-d)*(p[1]-d))>f*a[u]*a[(u+3)%4])return null}const l=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,c=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:l,rise:Math.min(o,r*(t>=9?.3:.28),a[l]*c)}}function is(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[l,o]=e[a];f>r!=o>r&&t<(l-s)*(r-f)/(o-f)+s&&(n=!n)}return n}function Ef({points:e,holes:t=[]},r){let n=1/0,i=-1/0,a=1/0,s=-1/0;for(const[y,M]of e)n=Math.min(n,y),i=Math.max(i,y),a=Math.min(a,M),s=Math.max(s,M);let f=0,l=0,o=0,c=0,u=0,h=0,d=0,g=0,p=0,m=0,x=0,b=0,v;for(let y=1;y<8;y++)for(let M=1;M<8;M++){const z=n+(i-n)*y/8,S=a+(s-a)*M/8;if(!is(e,z,S)||t.some(j=>is(j,z,S)))continue;u++;const w=y>=3&&y<=5&&M>=3&&M<=5;w&&h++;const k=r(z,S);if(!k)continue;const[C,U,P]=k;if(!(Math.max(C,U,P)<38)){if(U>C*1.2&&U>P*1.2){w&&d++,g++,p+=C,m+=U,x+=P,b+=C*C+U*U+P*P,ArrayBuffer.isView(k)&&(v??=new Map,v.has(k.buffer)||v.set(k.buffer,new Set),v.get(k.buffer).add(k.byteOffset));continue}l+=C,o+=U,c+=P,f++}}if(g>=16&&g>=.82*u&&h>=4&&d>=.75*h&&(!v||[...v.values()].some(y=>y.size>=12))){const y=p/g,M=m/g,z=x/g;if(b/g-y*y-M*M-z*z<=432)return new _e().setRGB(y/255,M/255,z/255,"srgb")}return f<5?null:new _e().setRGB(l/(255*f),o/(255*f),c/(255*f),"srgb")}function rs(e){if(!e)return null;try{return Lf(e)}catch{return null}}function Lf({texture:e,west:t,east:r,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(l,o)=>{const c=Math.floor((l-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function _f(e,t){let r;if(t){const n=rs(t.near),i=rs(t.far);(n||i)&&(r=(a,s)=>n?.(a,s)??i?.(a,s))}for(const n of e){if(n.far)continue;const i=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:s,end:f,original:l}=a.roof,o=r&&Ef(s,r),c=o?l.clone().lerp(o,.87):l;for(let u=a.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function Nf([e,t,r,n],i,a,s){const f=(g,p)=>Math.hypot(p[0]-g[0],p[2]-g[2]),l=(f(e,t)+f(n,r))/2,o=Math.min(8,Math.max(1,Math.round(l/7))),c=Math.max(1,Math.round((f(e,n)+f(t,r))/3)),u=8,h=(g,p,m,x,b)=>[g[0]+m*(p[0]-g[0]),g[1]+x,g[2]+m*(p[2]-g[2]),b,m*o,-3,g[6]],d=[];for(let g=0;g<o;g++){const p=(g+.5)/o,m=h(e,t,p,0,0),x=h(n,r,p,0,c);let b,v;for(let y=0;y<=u;y++){const M=(g+y/u)/o,z=i*(1-(2*y/u-1)**2),S=h(e,t,M,z,0),w=h(n,r,M,z,c);y&&(a(b,S,w,v),d.push([b,m,S],[v,w,x])),b=S,v=w}}s(d)}function Vf(e,t,r,n){const i=[],a=new Set;if(!t?.length)return a;for(const s of e){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const l=ri(f,Ce.greenhouse,s.height,!0);if(!l)continue;const[o,c]=f[l.i],[u,h]=f[(l.i+1)%4],[d,g]=f[(l.i+3)%4],[p,m]=f[(l.i+2)%4],x=(Math.hypot(u-o,h-c)+Math.hypot(p-d,m-g))/2,b=(d-o+p-u)/2,v=(g-c+m-h)/2,y=Math.hypot(b,v);if(x<4||x>10||y<16||y<2.8*x||r?.some(S=>f.some(w=>He(S,w,!0)===0))||Ws(s,s.height,t)!==Ce.barn)continue;const[M,z]=f.reduce(([S,w],[k,C])=>[S+k/4,w+C/4],[0,0]);i.push({block:s,cx:M,cy:z,w:x,l:y,dx:b/y,dy:v/y})}for(const s of i){let f,l;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const c=o.cx-s.cx,u=o.cy-s.cy,h=c*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(c*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:l=o)}if(f&&l)for(const o of[f,s,l])a.add(o.block)}return a}function Tf(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),s=e[i],f=s[0]-a[0],l=s[1]-a[1],o=Math.hypot(f,l);if(o<3)continue;const c=-l/o,u=f/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,g=p=>{p<r&&(r=p,n={a,b:s,i,x:h,z:d,nx:c,nz:u,width:o})};g(200-Math.min(o,100));for(const[p,m,x,b,v]of t){if(Math.abs(h-p)>80+Math.abs(x)||Math.abs(d-m)>80+Math.abs(b))continue;const y=Math.min(1,Math.max(0,((h-p)*x+(d-m)*b)*v)),M=p+y*x-h,z=m+y*b-d,S=Math.hypot(M,z),w=(c*M+u*z)/S;S<70&&w>.45&&g(S+14*(1-w)-Math.min(20,o)*.28)}}return n}function Wf(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[s,f]=i[a-1],l=i[a][0]-s,o=i[a][1]-f,c=l*l+o*o;if(c>.01&&r.push([s,f,l,o,1/c]),r.length>=1200)return r}}return r}const lt=[255,255,255],eo=[32,34,39],ls=[102,46,145],Of=[155,203,58],on=[11,66,130],_t=[255,194,23],Gf=[0,109,86],Go=[203,39,47],Hf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,lt,ls,1.05,[[0,.16,ls],[.84,.16,Of]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],lt,1.02,[[0,.1,on],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,lt,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Gf],[.67,.26,Go]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,eo,_t,1,[[.89,.11,_t]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,_t,on,1.08,[[0,.15,on],[.85,.15,on]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Go,lt,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,_t,lt,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,on,lt,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,eo,_t,1,[[.86,.14,_t]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],lt,1,[[.88,.12,Go]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,eo,_t,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,eo,lt,1.08,[[.93,.07,_t]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],lt,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],lt,1.12,[[0,.12,_t]],"left"],["bank",/^신한은행/,[18,75,173],lt,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],lt,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],lt,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,lt,on,1,[[0,.085,on]],"center"]],cs=e=>"rgb("+e.join(",")+")";function qf(e,t){for(const[r,n,i,a,s,f,l]of Hf){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const c=e.slice(o[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:o[0],branch:c,board:i,letter:a,height:s,stripes:f,layout:l}}}function Xf(e,t,r,n){const{title:i,branch:a,board:s,letter:f,stripes:l,layout:o}=t,c=(p,m,x,b,v)=>{e.fillStyle=cs(p),e.fillRect(m,x,b,v)};c(s,0,0,r,n);for(const[p,m,x]of l)c(x,0,n*p,r,n*m);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,g=u?r*.08:a?r*.36:r*.5;h&&c(lt,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=cs(f),e.fillText(i,g,n*.51,r*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,r*.89,n*.54,r*.245))}function fs(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Yf({a:e,b:t,nx:r,nz:n,height:i,levels:a,base:s=0,owner:f,shops:l,project:o},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const g of l){const{name:p,kind:m,floor:x=1}=g;if(!Number.isInteger(x)||x<1||x>a||typeof p!="string"||!p.trim())continue;d.has(x)||d.set(x,new Map);let b=1/0;if(o&&g.point?.every(Number.isFinite)){const[v,y]=o(g.point);b=(v-e[0])*n-(y-e[1])*r}d.get(x).set(p,{name:p,kind:m,along:b})}for(const[g,p]of d){const m=g>1,x=.86*u/p.size;let b=0;const v=[...p.values()];o&&v.sort((y,M)=>y.along-M.along||y.name.localeCompare(M.name,"ko"));for(const{name:y,kind:M}of v){const z=m?null:qf(y,M),S=m?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),w=s+(m?(g-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(b+++.5)/p.size;c.push({profile:z,owner:f,name:y,kind:M,glass:m,nx:r,nz:n,y:w,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+r*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function $f(e,{profile:t,name:r,kind:n,glass:i,w:a,h:s},f,l,o,c){if(e.save(),e.translate(f,l),e.scale(o/a,c/s),t){Xf(e,t,a,s),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(e.fillStyle=fs(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=fs(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,d,s/2,h)),e.fillText(r,d,s/2,h),e.restore()}const to=()=>{};function Kf(e,t){if(!globalThis.document||!t?.length)return to;const r=[];for(const v of t)v.shops?.length&&Yf(v,r);if(!r.length)return to;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/i),s=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return to;n.width=i*s,n.height=a*f;const l=n.getContext("2d");if(!l)return to;l.textAlign="center",l.textBaseline="middle";const o=[],c=[],u=[];r.forEach((v,y)=>{const{x:M,y:z,z:S,nx:w,nz:k,w:C,h:U}=v,P=y%i*s+3,j=Math.floor(y/i)*f+3;$f(l,v,P,j,s-6,f-6);for(const[B,V]of[[0,0],[1,0],[1,1],[0,1]]){const O=(B-.5)*C;o.push(M+k*O,z+(V-.5)*U,S-w*O),c.push((P+(e.scale.x<0?1-B:B)*(s-6))/n.width,1-(j+(1-V)*(f-6))/n.height)}const I=y*4;u.push(I,I+1,I+2,I,I+2,I+3)});const h=new At;h.setAttribute("position",new tt(o,3)),h.setAttribute("uv",new tt(c,2)),h.setIndex(u);const d=new wo(n);d.colorSpace=Mo,d.anisotropy=4;const g=new ga({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new gt(h,g);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let m=!1;function x(){if(m)return;let v=0;const y=h.index;for(let M=0;M<r.length;M++)r[M].owner?.mesh?.visible!==!1&&(y.array.set(u.slice(M*6,M*6+6),v),v+=6);y.needsUpdate=!0,h.setDrawRange(0,v),p.visible=v>0}x();function b(){m||(m=!0,e.remove(p),h.dispose(),g.dispose(),d.dispose())}return b.sync=x,b}function Zf(e,t,r,n,i,a,s){const f=i-r,l=s-n;let[o,c]=e.at(-1);for(const[u,h]of e){const d=u-o,g=h-c,p=f*g-l*d;if(Math.abs(p)>1e-8){const m=((o-r)*g-(c-n)*d)/p;if(m>0&&m<1&&1.2+m*(a-1.2)<t+.25){const x=((o-r)*l-(c-n)*f)/p;if(x>=0&&x<=1)return!0}}o=u,c=h}return!1}function us({mesh:e,parts:t},r,n,i,a,s){let f=!1,l=0;for(const h of t){const d=s||!r.some(([g,p])=>h.rings.some(m=>Zf(m,h.H,g,p,n,i,a)));d&&l++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=l>0,!l)return!0;const o=e.geometry;if(l===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new An(d,1).setUsage($i))}const c=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)c.array[u++]=d;return c.needsUpdate=!0,o.setDrawRange(0,u),!0}const hs=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Jf(e){const t=new Map,r=[];function n(i,a,s){const f=i,l=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),c=a==="raemian2021"?384:128;o.width=l?c:512,o.height=l?512:c;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new wo(o);d.colorSpace=Mo,d.anisotropy=4;const g=new ga({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,g),hs.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const m=a==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*m,b=p.naturalHeight*m;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-x/2,-b/2,x,b),l){const v=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";g.customProgramCacheKey=()=>v,g.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},g.needsUpdate=!0}g.userData.mark=a,d.needsUpdate=!0,e?.()},p.src=hs.get(a),g.addEventListener("dispose",()=>{p.onload=null})}return g}return{add(i,a,s,f,l,o,c,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,c);if(vo(d)<6)return;const g=h?.mark,p=n(s,g,h?.inverse);if(!p)return;const m=g==="ipark2021"?4:g==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),v=Math.min(d*(2-2*x-.09),m===4?2.3:g?7.6:9.6,(u-b-.55)*2/m);if(v<=0)return;const y=new gt(new Sn(v,v*m),p);y.name="단지 외벽 · "+s,y.userData.siteBackdrop=y.userData.__noGtao=!0,y.position.set(f+o*x-c*.07/d,b+(a.base||0),l+c*x+o*.07/d),y.rotation.y=-Math.atan2(c,o),y.scale.x=-1,r.push({owner:a,mesh:y}),i.add(y)},show(i){for(const{mesh:a,owner:s}of r)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const Qf=900,no=.72,ds=12;function eu(e){const t=e.length,r=e.map(([f,l],o)=>{const[c,u]=e[(o+1)%t],h=Math.hypot(c-f,u-l);return{x:f,z:l,l:h,dx:(c-f)/h,dz:(u-l)/h}});let n=1/0,i=1;const a=[];for(let f=0;f<t;f++){const l=r.at(f-1),o=r[f],c=1+l.dx*o.dx+l.dz*o.dz;if(c<.22)return null;const u=(l.dz+o.dz)/c,h=-(l.dx+o.dx)/c;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const d of r){if(d===l||d===o)continue;const g=o.x-d.x,p=o.z-d.z,m=Math.max(0,Math.min(d.l,g*d.dx+p*d.dz));n=Math.min(n,Math.hypot(g-m*d.dx,p-m*d.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:r,inner:a.map(([f,l],o)=>[r[o].x+s*f,r[o].z+s*l])}:null}function tu(e){const t=e.reduce((s,f)=>s+f.x,0)/e.length,r=e.reduce((s,f)=>s+f.z,0)/e.length;let n=null,i=-1/0;function a(s,f){let l=!1,o=1/0;for(const u of e){const h=s-u.x,d=f-u.z,g=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-g*u.dx,d-g*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(l=!l)}const c=Math.min(o,6)-.06*Math.hypot(s-t,f-r);l&&o>4.16&&c>i+1e-6&&(i=c,n=[s,f])}a(t,r);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function nu({ring:e,H:t,U:r,V:n,shell:i,roof:a,quad:s,budget:f}){const l=e.length,o=2*l;if(l>36||o>f)return null;const c=eu(e);if(!c)return null;const{inner:u,edges:h}=c,d=a.clone().multiplyScalar(.52),g=i.clone().multiplyScalar(1.09),p=([w,k])=>{const C=w-e[0][0],U=k-e[0][1];return[w,t+no,k,(C*r+U*n)/4,(-C*n+U*r)/4,-1]},m=([w,k],C)=>[w,t+C,k];for(let w=0,k=l-1;w<l;k=w++)s(p(e[k]),p(e[w]),p(u[w]),p(u[k]),g),s(m(u[w],0),m(u[k],0),m(u[k],no),m(u[w],no),d);const x={rise:no,quads:o};if(t<24||f-o<ds)return x;const b=tu(h);if(!b)return x;const v=(w,k,C,U=!1)=>[b[0]+w*r-k*n,t+C,b[1]+w*n+k*r,w/3,k/3,U?-1:0],y=(w,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([U,P])=>v(U*(2.45+k),P*(1.65+k),w,C)),M=y(.035,0),z=y(1.93,0),S=y(2.12,.09);s(...y(.035,.29),d);for(let w=0,k=3;w<4;k=w++)s(M[k],M[w],z[w],z[k],i),s(z[k],z[w],S[w],S[k],d);s(...y(2.12,.09,!0),g);for(const w of[-1.68,1.68])s(v(-1.5,w,.93),v(-.1,w,.93),v(-.1,w,1.52),v(-1.5,w,1.52),d);return x.quads+=ds,x}const li=new Set(["trunk","primary","secondary","tertiary"]),ou=new Set(["minor","residential","unclassified","service"]),au=new Set(["minor","residential","unclassified"]),su=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),iu=new Set(["school","university","college","kindergarten","civic","government","public"]),ru=new Set(["school","kindergarten","hospital","civic"]),lu=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,zo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Wt=e=>!!e&&e!=="no"&&e!=="0",Co=e=>Wt(e.bridge)||Wt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function cu(e){const t=li.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Wt(e.motorroad);return(t||ou.has(e.roadClass))&&!Wt(e.ramp)&&!Wt(e.motorroad)&&!Co(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ps(e){return!e?.roadClass||Wt(e.ramp)||Wt(e.motorroad)||Co(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!li.has(e.roadClass)&&!au.has(e.roadClass)?!1:Ks(e).centerline}function fu(e){return su.has(e?.roadClass)&&!Wt(e.ramp)&&!Wt(e.motorroad)&&!Co(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function uu(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||Co(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(zo))return;const n=r.map(t),[i,a]=n[0],[s,f]=n.at(-1),l=Math.hypot(s-i,f-a);if(!Number.isFinite(l)||l<2||l>74)return;const o=(s-i)/l,c=(f-a)/l;let u=0;for(const[h,d]of n){const g=(h-i)*o+(d-a)*c;if(g<u-.06||Math.abs((h-i)*c-(d-a)*o)>.62)return;u=g}return{x:i,z:a,dx:o,dz:c,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function da(e,t,r=cu){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(zo))continue;const a=i.points.map(t),s=i.width/2,f=Xs(a,s+.45),l=[];let o=0;for(let c=1;c<a.length;c++){const[u,h]=a[c-1],[d,g]=a[c],p=Math.hypot(d-u,g-h);if(!Number.isFinite(p)||p<.01)continue;const m=(d-u)/p,x=(g-h)/p,b={x:u,z:h,dx:m,dz:x,len:p,start:o,r:s,line:i,edges:l,p:f[c-1],q:f[c]};l.push(b),n.push(b),o+=p}}return n}function hu(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,s=e.z-n.z,f=(s*e.dx-a*e.dz)/i;if(f<-.001||f>n.len+.001)continue;const l=(s*n.dx-a*n.dz)/i,o=l*Math.abs(i),c=(e.length-l)*Math.abs(i);if(Math.min(o,c)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(r.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(i>0?o:c)-.12),g=Math.min(h,(i>0?c:o)-.12);g-d<2||r.push({e:n,at:u,s:l,lo:d,hi:g,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function ci(e,{e:t,at:r,lo:n,hi:i,skew:a},s,f,l){const o=Math.min(e.half,t.r*.88),c=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,d=e.kind===1?0:.245*h,g=[];let p=1/0,m=-1/0;for(let x=0;x<u;x++){const b=n+x*h+d,v=n+(x+1)*h-d,y=r+(b+v)*a*.5,M=e.kind===1?(v-b)*a*.5:0;for(const[z,S]of c){const w=y+z,k=y+S,C=w-Math.abs(M),U=k+Math.abs(M);if(p=Math.min(p,C),m=Math.max(m,U),C<0||U>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const P of t.edges){if(P.start>=U)break;if(P.start+P.len<=C)continue;if(P.dx*t.dx+P.dz*t.dz<.955||g.length>=l)return;const j=(B,V)=>{const O=Math.min(1,Math.max(0,(B-P.start)/P.len)),L=(P.p?.[0]??P.dz)*(1-O)+(P.q?.[0]??P.dz)*O,E=(P.p?.[1]??-P.dx)*(1-O)+(P.q?.[1]??-P.dx)*O;return[P.x+P.dx*P.len*O+V*L,.132,P.z+P.dz*P.len*O+V*E]},I=[j(w+M,v),j(w-M,b),j(k-M,b),j(k+M,v)];if(![0,2].some(B=>I.every(V=>V[B]>(B===0?s:f)/2+.35)||I.every(V=>V[B]<-(B===0?s:f)/2-.35)))return;g.push(I)}}}return g.length?{pieces:g,start:p,end:m}:null}function Ho(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function ms(e,t){if(!Array.isArray(e)||e.length<3||!e.every(zo))return null;let r=0,n=0;for(const i of e){const[a,s]=t(i);r+=a,n+=s}return[r/e.length,n/e.length]}function du(e,t,r,n,i,a,s,f,l){const o=da(e,t,ps);if(!o.length||s.length>=f)return;const c=da(e,t,fu),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,v,y){if(s.length>=f||v<2.4||v>b.total-2.4)return!1;const M=i.get(b.line)||[];if(M.some(([$,Y])=>v>$-y&&v<Y+y))return!1;const z=b.edges.find($=>v>=$.start&&v<=$.start+$.len);if(!z||z.r<2.75)return!1;const S=v-z.start,w=z.x+z.dx*S,k=z.z+z.dz*S;if(l.some($=>{const Y=Math.hypot($[0]-w,$[1]-k),se=$.length>=4?Math.abs($[2]*z.dx+$[3]*z.dz)>.7:!0;return Y<(se?10.5:4.8)}))return!1;const C=-z.dz,U=z.dx,P=z.r+1.2,j=w-C*P,I=k-U*P,B=w+C*P,V=k+U*P;if(yo([j,I],[B,V],r/2+.45,n/2+.45))return!1;for(const $ of c){if($.line===b.line)continue;const Y=($.r+1.05)**2;if(Ho($,w,k)<Y||Ho($,w-C*(z.r*.7),k-U*(z.r*.7))<Y||Ho($,w+C*(z.r*.7),k+U*(z.r*.7))<Y)return!1}const O={x:j,z:I,dx:C,dz:U,length:P*2,kind:2,half:1.65},L=z.r-.42;if(L*2<2)return!1;const E={e:z,at:v,s:P,lo:-L,hi:L,skew:0},N=ci(O,E,r,n,f-s.length);return!N||M.some(([$,Y])=>$<N.end+.1&&Y>N.start-.1)?!1:(M.push([N.start-.1,N.end+.1]),i.set(b.line,M),l.push([w,k,z.dx,z.dz]),a&&Rs(a,O,E),s.push(...N.pieces),!0)}function g(b,v,y){let M=1/0,z=0;for(const S of b.edges){const w=Math.max(0,Math.min(S.len,(v-S.x)*S.dx+(y-S.z)*S.dz)),k=(S.x+S.dx*w-v)**2+(S.z+S.dz*w-y)**2;k<M&&(M=k,z=S.start+w)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!iu.has(b?.building))continue;const v=ms(b.points,t);v&&p.push(v)}for(const b of e.places||[])zo(b?.point)&&(b.category?ru.has(b.category):lu.test(String(b.name||"").trim()))&&p.push(t(b.point));p.sort((b,v)=>b[0]*b[0]+b[1]*b[1]-v[0]*v[0]-v[1]*v[1]);for(const[b,v]of p){if(s.length>=f)break;let y=null,M=null;for(const z of h){const S=g(z,b,v);S.dist<=48&&(!M||S.dist<M.dist)&&(y=z,M=S)}if(y){for(const z of[0,-5.5,5.5,-11,11])if(d(y,M.station+z,26))break}}const m=[];for(const b of h)for(const v of b.edges)for(const y of c){if(y.line===b.line||!ps(y.line))continue;const M=v.dx*y.dz-v.dz*y.dx,z=Math.abs(M);if(z<.34)continue;const S=y.x-v.x,w=y.z-v.z,k=(S*y.dz-w*y.dx)/M,C=(S*v.dz-w*v.dx)/M;if(k<-y.r*.85||k>v.len+y.r*.85||C<-v.r*.85||C>y.len+v.r*.85)continue;const U=v.start+Math.max(0,Math.min(v.len,k)),P=v.x+v.dx*Math.max(0,Math.min(v.len,k)),j=v.z+v.dz*Math.max(0,Math.min(v.len,k));if(m.some(N=>N.chain===b&&Math.abs(N.at-U)<22))continue;const I=Math.abs(v.dx*y.dx+v.dz*y.dz),B=(y.r+v.r*I)/z+3.4,V=y.start+C,O=y.edges.at(-1).start+y.edges.at(-1).len-V,L=V>v.r+8&&O>v.r+8&&y.edges.every(N=>N.start+N.len<=V-v.r-8||N.start>=V+v.r+8||y.dx*N.dx+y.dz*N.dz>.995),E=v.r>=4.25&&y.r>=3.75&&U>B+8&&b.total-U>B+8&&L;m.push({chain:b,at:U,ix:P,iz:j,setback:B,fourWay:E,d2:P*P+j*j})}m.sort((b,v)=>b.d2-v.d2);for(const b of m){if(s.length>=f)break;const v=[b.at-b.setback,b.at+b.setback].map(M=>{const z=b.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):b.ix,w=z?z.z+z.dz*(M-z.start):b.iz;return{st:M,d2:S*S+w*w}}).sort((M,z)=>M.d2-z.d2);let y=0;for(const{st:M}of v)if(d(b.chain,M,24)&&(y++,!b.fourWay||y>=2))break}const x=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const v=ms(b.points,t);v&&h.some(y=>g(y,v[0],v[1]).dist<=45)&&x.push(v)}if(x.length>=5){const b=new Uint8Array(x.length),v=[];for(let y=0;y<x.length;y++){if(b[y])continue;const M=[x[y]];b[y]=1;for(let z=y+1;z<x.length;z++)!b[z]&&Math.hypot(x[z][0]-x[y][0],x[z][1]-x[y][1])<=38&&(b[z]=1,M.push(x[z]));if(M.length>=5){const z=M.reduce((w,k)=>w+k[0],0)/M.length,S=M.reduce((w,k)=>w+k[1],0)/M.length;v.push([z,S])}}v.sort((y,M)=>y[0]*y[0]+y[1]*y[1]-M[0]*M[0]-M[1]*M[1]);for(const[y,M]of v){if(s.length>=f)break;let z=null,S=null;for(const w of h){const k=g(w,y,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=w,S=k)}if(z){for(const w of[0,-6,6,-12,12])if(d(z,S.station+w,38))break}}}}function pu(e,t,r,n,i=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],l=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=da(e,t);if(c.length){let u=18e4;const h=new Map;for(const g of e.crossings){const p=uu(g,t);if(!p)continue;const m=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(yo([p.x,p.z],[m,x],r/2+.35,n/2+.35))continue;const b=[p.x.toFixed(3)+","+p.z.toFixed(3),m.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+m,p.z+x)/2,h.set(b,p))}const d=[...h.values()].sort((g,p)=>g.distance-p.distance||p.kind-g.kind);for(const g of d.slice(0,192)){if((u-=c.length)<0||f.length>=s)break;for(const p of hu(g,c)){const m=p.e.line,x=l.get(m)||[];if((u-=p.e.edges.length*(g.kind===1?2:Math.ceil(p.e.r*2.3)*(g.kind===3?2:1)))<0)break;const b=ci(g,p,r,n,s-f.length);if(!b||x.some(([y,M])=>y<b.end+.1&&M>b.start-.1))continue;x.push([b.start-.1,b.end+.1]),l.set(m,x);const v=p.at-p.e.start;o.push([p.e.x+p.e.dx*v,p.e.z+p.e.dz*v,p.e.dx,p.e.dz]),a&&Rs(a,g,p),f.push(...b.pieces)}}}}du(e,t,r,n,l,a,f,s,o);for(const[c,u]of l)i.set(c,[...i.get(c)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const mu=new _e(5398890),gu=new _e(12502728),qo=new _e(3752776),oo=.12,xn=.24,ao=.31;function vu(e,t,r,n,i,a=mu){const s=[];for(const[h,d]of e){const g=s.at(-1);if(!g){s.push({x:h,z:d,along:0});continue}const p=h-g.x,m=d-g.z,x=Math.hypot(p,m);x<.01||(g.n=[m/x,-p/x],s.push({x:h,z:d,along:g.along+x}))}if(s.length<2)return;const f=s.at(-1).along,l=Math.min(1.5,f/3),o=[],c=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],g=s[h-1]?.n||d.n,p=d.n||g,m=g[0]*p[0]+g[1]*p[1];d.nx=m<-.5?p[0]:(g[0]+p[0])/(1+m),d.nz=m<-.5?p[1]:(g[1]+p[1])/(1+m),o.push([d.x-d.nx*t,d.z-d.nz*t]),c.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:o.concat(c.reverse()),H:xn});for(let h=1;h<s.length;h++){const d=s[h-1],g=s[h],p=g.along-d.along,m=(b,v,y,M=0,z=0)=>{const S=(b-d.along)/p,w=Math.max(0,Math.min(1,b/l,(f-b)/l));return[d.x+(g.x-d.x)*S+v*(d.nx+(g.nx-d.nx)*S),y===0?0:oo+(y-oo)*w,d.z+(g.z-d.z)*S+v*(d.nz+(g.nz-d.nz)*S),v,b,M,z]},x=b=>n(m(b,-u,oo),m(b,u,oo),m(b,u,0),m(b,-u,0),qo);h===1&&x(0),h===s.length-1&&x(f);for(const[b,v,y]of qs(r,d.along,p)){let M=d.along+b*p;const z=d.along+v*p;for(const S of[l,f-l,z])if(!(S<=M||S>z)){n(m(M,t,xn,t,y),m(M,-t,xn,t,y),m(S,-t,xn,t,y),m(S,t,xn,t,y),a);for(const w of[-1,1]){const k=(C,U,P,j,I)=>n(m(M,C*w,U),m(S,C*w,U),m(S,P*w,j),m(M,P*w,j),I);k(t,xn,t+.12,ao,qo),k(t+.12,ao,u,ao,gu),k(u,ao,u,0,qo)}M=S}}}}const xu=`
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
`;function bu(){const e=new sn({side:fn}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+xu)},e}function gs(e,t,r){if(!e.length)return null;const n=[],i=[];let a=0,s=0;function f(h,d,g){for(const p of[h,d,g])n.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function l(h,d,g,p){f(h,d,g),f(g,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:g,kind:p,height:m,agri:x,stone:b,residential:v,dropA:y,dropB:M,side:z,normalA:S,normalB:w,bands:k,backLimit:C}of e){let fe=function(X,ie,T,oe,G,Se){const ve=ze=>[[-T,oe],[-T,G],[T,G],[T,oe]].map(([Pe,Be])=>{const je=re(ze,Pe,Be);return je[6]=Se,je}),Ue=ve(X),Me=ve(ie);for(let ze=0;ze<4;ze++){const Pe=(ze+1)%4;l(Ue[ze],Ue[Pe],Me[Pe],Me[ze])}l(...Ue),l(...Me.reverse())},le=function(X){E?E!==2&&l(...X):(l(X[0],X[1],X[3],X[6]),f(X[1],X[2],X[3]),l(X[3],X[4],X[5],X[6]))};const[U,P]=t(h),[j,I]=t(d),B=Math.hypot(j-U,I-P),V=(j-U)/B,O=(I-P)/B,L=g*.5,E=p==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],N=E===2?x?-(m??1.5):m??1.31:L,$=X=>{if(!X)return[-O,V];const ie=t(X);return[ie[0]-o[0],ie[1]-o[1]]},Y=$(S),se=$(w),re=(X,ie,T)=>{const oe=X/B,G=Y[0]*(1-oe)+se[0]*oe,Se=Y[1]*(1-oe)+se[1]*oe;return[U+V*X+G*ie,T,P+O*X+Se*ie,X,E?T:ie*z,N,E]};if(E?s+=B:a+=B,p==="guardrail"){const X=Math.max(1,Math.ceil(B/5));for(let ie=0;ie<X;ie++)fe(B*ie/X,B*(ie+1)/X,.065,.45,.77,7);for(let ie=.2;ie<B;ie+=2.5)fe(Math.max(0,ie-.065),Math.min(B,ie+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const X=m??2,ie=r?Math.min(1.65,Math.max(1.05,X*.45)):X,T=r?-1.25:-.45,oe=Math.max(1,Math.ceil(B/4));for(let G=0;G<oe;G++){const Se=B*G/oe,ve=B*(G+1)/oe;if(b){fe(Se,ve,.24,T,ie,10);continue}fe(Se,ve,.15,T,ie,8),fe(Se,ve,.175,ie,ie+.08,9)}continue}if(p==="block"){const X=m??1.18;if(fe(0,B,.105,0,X,4),fe(0,B,.125,X,X+.06,6),X>=1.3&&B>=2.4){const ie=Math.max(1,Math.round(B/3.2));for(let T=0;T<=ie;T++){const oe=.18+(B-.36)*T/ie;fe(oe-.16,oe+.16,.16,0,X+.12,5),fe(oe-.19,oe+.19,.19,X+.12,X+.18,6)}}continue}if(v){const X=p==="hedge",ie=m!=null?m-.085:X?1.1:p==="wall"?1.44:1.03;if(fe(0,B,X?.23:.135,0,ie,4),fe(0,B,X?.27:.175,ie,ie+.085,6),m==null&&B>=.5){const T=Math.max(1,Math.round((B-.5)/4.2));for(let oe=0;oe<=T;oe++){const G=.25+(B-.5)*oe/T;if(oe&&B<1.05)break;fe(G-.206,G+.206,.206,0,ie+.24,5),fe(G-.245,G+.245,.245,ie+.24,ie+.34,6)}}if(!X)continue}const me=k?.length?Qr(k,B):null,ye=X=>{const ie=p==="hedge",T=p==="fence",oe=Math.min(1,y?X:1,M?B-X:1);if(!E){const Me=me?.depth(X)??0,ze=C??L,Pe=Math.min(oe,1-Me),Be=.126+.144*Pe,je=[re(X,(-L-.15)*z,.06),re(X,(-L-.15)*z,Be-.022),re(X,(-L-.127)*z,Be),re(X,(-L-.025)*z,Be),re(X,-L*z,.126+.124*Pe),re(X,ze*z,.126+.124*oe),re(X,ze*z,.06)];if(Me)for(const Je of je)Je[6]=-Me;return je}const G=ie?(v?1.49:.94)+.055*Math.sin((U+P+X)*1.7):m??1.31,Se=ie?(v?.22:L)*(.81+.07*Math.sin(U+3*X+P)):L;if(T)return[re(X,0,0),re(X,0,G)];const ve=v?1.185:0,Ue=v?.2:L;return[re(X,-Ue,ve),re(X,-Se,G),re(X,Se,G),re(X,Ue,ve)]},ce=[0];if(p==="hedge")for(let X=1.6;X<B-.25;X+=1.6)ce.push(X);if(!E){const X=Math.min(1,B/2);y&&ce.push(X),M&&B-X>ce.at(-1)&&ce.push(B-X)}if(me){ce.push(...me.rows),ce.sort((X,ie)=>X-ie);for(let X=ce.length-1;X>0;X--)ce[X]-ce[X-1]<.001&&ce.splice(X,1)}ce.push(B);let Ae=ye(0);S||le(Ae);for(const X of ce.slice(1)){const ie=ye(X);for(let T=1;T<ie.length;T++)l(Ae[T-1],Ae[T],ie[T],ie[T-1]);Ae=ie}w||le(Ae)}const c=new At;c.setAttribute("position",new tt(n,3)),c.setAttribute("edge",new tt(i,4)),r?xo(c,r):c.computeVertexNormals();const u=new gt(c,bu());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function yu(e,t,r,n,i,a){const s=e.flat(),f=new Map,l=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(d))return f.get(d);const g=s[u].map((x,b)=>(x+s[h][b])/2);let p=1/0;for(const x of e)p=Math.min(p,Yo(x,g,!0).min);const m=[...g,Math.sqrt(p)];return f.set(d,m),m}function c(u,h,d){for(const[g,p,m]of[u,h,d])n.push(g,r,p),i.push(.07,.117,.102),a.push(m)}for(const[u,h,d]of t){if(s.length>192){c([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const g=o(u,d),p=o(d,h),m=o(h,u);c(l(u),g,m),c(g,l(d),p),c(m,p,l(h)),c(g,p,m)}}function wu(e,t){e.geometry.setAttribute("bankDistance",new tt(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Xt=.06,vs={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Mu={beach:Xt+.001,estate:Xt-.02,field:Xt-.002,grass:Xt,park:Xt+.002,wood:Xt+.004,water:Xt+.006};function bo([e,t],r){let n=!1;for(let i=0,a=r.length-1;i<r.length;a=i++){const[s,f]=r[a],[l,o]=r[i];f>t!=o>t&&e<s+(l-s)*(t-f)/(o-f)&&(n=!n)}return n}function wn([e,t],r,n,i=!0){for(let a=i?0:1,s=i?r.length-1:0;a<r.length;s=a++){const[f,l]=r[s],o=r[a][0]-f,c=r[a][1]-l,u=Math.max(0,Math.min(1,((e-f)*o+(t-l)*c)/(o*o+c*c||1)));if((e-f-o*u)**2+(t-l-c*u)**2<n*n)return!0}return!1}function so(e,{points:t,holes:r},n){return wn(e,t,n)||bo(e,t)&&!r?.some(i=>i?.length>=3&&bo(e,i)&&!wn(e,i,n))}function io(e,t,r,n,i,a){if(!r.length)return;const s=new At;s.setAttribute("position",new tt(r,3)),s.setAttribute("color",new tt(n,3)),s.computeVertexNormals();const f=new va({vertexColors:!0,roughness:i,side:fn}),l=new gt(s,f);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function ku(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>Ct(i,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Hn.union(...r.map(i=>i.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function fi([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Su(e,t){const[r,n,i,a]=fi(e.rings),s=t.filter(({box:[f,l,o,c]})=>f<i&&l<a&&o>r&&c>n);if(!s.length)return[e];try{return Hn.difference(e.rings,...s.map(f=>f.rings)).map(([f,...l])=>Ct({points:f,holes:l},o=>o,8192)).filter(Boolean)}catch{return[e]}}function zu(e,t,r,n){const{rings:i}=e;if(!kn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=r/2+.4,s=n/2+.4;try{return Hn.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([l,...o])=>Ct({points:l,holes:o},c=>c,2048)).filter(Boolean)}catch{return[]}}const $t=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Cu(e,t,r=!1){const n=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=r&&e.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),l=Math.max(...i),o=[];for(let c=Math.floor(Math.min(...n)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=l;u+=a){const h=Math.round(c*487+u),d=[c+$t(h)*2*s-s,u+$t(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((c,u)=>$t(c.seed+31)-$t(u.seed+31));else if(e.kind==="estate"){for(const c of o)c.rank=Math.sqrt(c.d)+$t(c.seed+15)*83;yield*o.sort((c,u)=>c.rank-u.rank)}else yield*o.sort((c,u)=>c.d-u.d)}function Au({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:a,shore:s,level:f,continuous:l=!1}){const o=new Cn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(T=>T?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return o;const u=T=>rn(T,r,n),h=[],d=[],g=[],p=[],m=[],x=[],b=[],v=[],y=[],M=[],z=[],S=[],w=[],k=[],C=r*Math.PI/180,U=Math.cos(C),P=Math.sin(C),j=[],I=(e.full?.land||e.land||[]).filter(T=>T.kind==="water"&&T.points?.length),B=ku(e.land||[]).sort((T,oe)=>He(T,n,!0)-He(oe,n,!0)),V=(e.estates||[]).filter(T=>T.points.length<=512).sort((T,oe)=>He(T,n,!0)-He(oe,n,!0)).slice(0,20).map(T=>({...T,kind:"estate"})),O=(e.land||[]).filter(T=>T.kind==="field"&&T.points?.length).map(T=>Ct(T,u,2048)).filter(Boolean).map(({rings:T})=>({rings:T,box:fi(T)}));for(const T of[...B,...(e.land||[]).filter(oe=>oe.kind!=="park"),...V]){if(s&&T.kind==="beach"||!Object.hasOwn(vs,T.kind)||!T.points?.length)continue;const oe=Ct(T,u,2048);if(!oe)continue;const G=T.kind==="water"&&T.ocean===!0;let Se=zu(oe,G?"ocean":T.kind,i,a);if(G&&b.push(T),l&&T.kind==="wood"&&e.coverGrid?.some(Pe=>T.points.every(([Be,je])=>Be>=Pe.west-.01&&Be<=Pe.east+.01&&je>=Pe.south-.01&&je<=Pe.north+.01))){Se.length&&j.push(T);continue}if(T.kind==="wood"&&O.length&&(Se=Se.flatMap(Pe=>Su(Pe,O))),!Se.length)continue;const ve=T.kind==="water",Ue=new _e(T.jimok==="답"?9672540:T.jimok==="과"?9279574:vs[T.kind]),Me=Mu[T.kind]+(T.kind==="field"&&T.jimok?.003:0),ze=T.kind==="field"?T.rowNormal??js(T.points):null;for(const{rings:Pe,faces:Be}of Se){if(ve&&T.channel){yu(Pe,Be,Me,S,w,k);continue}const je=Pe.flat();for(const[Je,We,R]of Be)for(const ne of[Je,R,We]){const[_,K]=je[ne];if(G){m.push(_,Me,K),x.push(n[0]-U*_-P*K,n[1]+P*_-U*K);continue}if(T.kind==="beach"){g.push(_,Me,K),p.push(Ue.r,Ue.g,Ue.b);continue}if(!ve){const H=n[0]-U*_-P*K,W=n[1]+P*_-U*K;d.push(H,W,T.kind==="estate"?-1:ze?T.jimok==="답"?3:T.jimok==="과"?4:2:T.kind==="wood"?1:0),h.push(ze?H*ze[0]+W*ze[1]:0)}(ve?M:v).push(_,Me,K),(ve?z:y).push(Ue.r,Ue.g,Ue.b)}}(T.kind==="wood"||T.kind==="park"||T.kind==="estate")&&j.push(T)}for(const T of c)j.push(T);const L=()=>{io(o,"지도 녹지",v,y,.96);const T=o.getObjectByName("지도 녹지");return T&&T.geometry.setAttribute("cover",new tt(d,3)),T&&T.geometry.setAttribute("rowPhase",new tt(h,1)),ti(o,T)};if(io(o,"지도 수면",M,z,.34),io(o,"지도 수로",S,w,.56),S.length&&wu(o.children.at(-1),k),g.length){io(o,"지도 해변",g,p,1);const T=o.children.at(-1).material;T.onBeforeCompile=oe=>{oe.vertexShader=`varying vec2 sandPoint;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),oe.fragmentShader=`varying vec2 sandPoint;
`+oe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const T=new At;T.setAttribute("position",new tt(m,3)),T.setAttribute("uv",new tt(x,2));const oe=new gt(T,or(o,b,s));oe.name="지도 바다 · 해안선",oe.userData.siteBackdrop=oe.userData.__noGtao=!0,o.add(oe)}if(!j.length)return L(),o;const E=new Set,N=ra(),$=ra(),Y=e.full||e,se=t.map(T=>({points:[T.a,T.b],radius:T.width/2})),re=(e.buildings||[]).filter(T=>T.residential&&T.sign&&T.height>=18),fe=[...Y.buildings||[],...e.extra||[]],me=(Y.land||[]).filter(T=>T.points?.length),ye=[...new Set([...me,...e.land||[]])].filter(T=>T.kind==="field"&&T.points?.length);let ce=0;const Ae=!!(l||c.length),le=Ae?220:96;let X=j.filter(T=>T.kind==="wood").length;for(const T of j){const oe=T.kind==="estate",G=T.kind==="park",Se=G?48:oe?96:le;let ve=Se;if(T.kind==="wood"&&(ve=E.size+Math.ceil((Se-E.size)/Math.max(1,X)),X--),!(E.size>=ve))for(const{p:Ue,seed:Me}of Cu(T,n,Ae)){if(E.size>=ve)break;const ze=G?1.68+$t(Me+2)*1.2:oe?1.72+$t(Me+2)*1.28:1.8+$t(Me+2)*1.55;if(oe){if(ce>=48)break;if(!re.some(je=>{const Je=He(je,Ue,!0);return Je>16&&Je<361})||me.some(je=>so(Ue,je,ze)))continue}if(E.has(Me)||!bo(Ue,T.points)||wn(Ue,T.points,ze)||T.holes?.some(je=>bo(Ue,je)||wn(Ue,je,ze))||ye.some(je=>so(Ue,je,ze))||I.some(je=>so(Ue,je,ze))||fe.some(je=>so(Ue,je,ze))||se.some(je=>wn(Ue,je.points,je.radius+(oe?ze:.4),!1))||Y.roads?.some(je=>wn(Ue,je.points,ze+(je.width||5)/2+.5,!1)))continue;const[Pe,Be]=u(Ue);if(!(Math.abs(Pe)<i/2+ze+1&&Math.abs(Be)<a/2+ze+1)){if(E.add(Me),oe){ce++;const[je,Je]=Ue,We=(R,ne)=>{const _=je+ne*ze*Math.cos(R),K=Je+ne*ze*Math.sin(R),[H,W]=u([_,K]);v.push(H,Xt-.008,W),y.push(.14,.21,.075),d.push(_,K,-2-ne),h.push(0)};for(let R=0;R<10;R++)We(0,0),We((R+1)*Math.PI/5,1),We(R*Math.PI/5,1)}Dl(G||l&&!oe?N:$,Pe,Be,ze,Me,r*Math.PI/180,T.kind==="wood",f?.(Pe,Be)??0)}}}const ie=L();return la(o,"공원 조경 · 위치 추정",N,ie),la(o,"수림 표현 · 위치 추정",$,ie),o}const ju=.076;function Uu(e){let t=0,r=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const s=e[i][0]-e[a][0],f=e[i][1]-e[a][1],l=Math.hypot(s,f);if(l>t){t=l;const o=s<0||s===0&&f<0?-1:1;r=s*o/l,n=f*o/l}}return[r,n]}function pa(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,s),i=Math.max(i,s);return[t,r,n,i]}function Pu(e,t,r,n,i){const{rings:a}=e,[s,f,l,o]=pa(a[0]),c=[];if(t>0&&r>0&&kn(a[0],t,r,a.slice(1))){const u=t/2+.4,h=r/2+.4;c.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=l||u.t<=f||u.b>=o||c.push(u.rings);for(const u of i)u.r<=s||u.l>=l||u.t<=f||u.b>=o||c.push(u.rings);if(!c.length)return[e];try{return Hn.difference(a,...c).map(([h,...d])=>Ct({points:h,holes:d},g=>g,2048)).filter(Boolean)}catch{return[e]}}const Bu=`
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
`;function Iu(){const e={value:0},t={value:0},r={value:0},n=new va({color:4671820,roughness:.95,side:fn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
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
      ${Bu}
    `)},n}function Du({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],f=[];for(const x of s){if(!x?.points?.length||x.size)continue;const b=Ct(x,t,512);if(!b)continue;const[v,y,M,z]=pa(b.rings[0]);f.push({rings:b.rings,l:v-.2,b:y-.2,r:M+.2,t:z+.2})}const l=[],o=[],c=[];let u=0,h=0;const d=new Set;for(const x of a.slice(0,64)){const b=Ct(x,t,2048);if(!b)continue;const v=b.rings[0],y=Math.abs(zt(v))/2;if(y<28)continue;const[M,z,S,w]=pa(v),k=[Math.round((M+S)*2),Math.round((z+w)*2),Math.round(y/4)].join(":");if(d.has(k))continue;d.add(k);let[C,U]=Uu(v),P=-U,j=C,I=1/0,B=-1/0,V=1/0,O=-1/0;for(const[ce,Ae]of v){const le=ce*C+Ae*U,X=ce*P+Ae*j;I=Math.min(I,le),B=Math.max(B,le),V=Math.min(V,X),O=Math.max(O,X)}if(O-V>B-I){[C,U,P,j]=[P,j,-C,-U],I=1/0,B=-1/0,V=1/0,O=-1/0;for(const[ce,Ae]of v){const le=ce*C+Ae*U,X=ce*P+Ae*j;I=Math.min(I,le),B=Math.max(B,le),V=Math.min(V,X),O=Math.max(O,X)}}const L=B-I,E=O-V,N=(I+B)*.5,$=(V+O)*.5,Y=Math.max(0,L*.5-1.05),se=Math.max(0,E*.5-1.05),re=E>=13.5&&L>=5.5?2:E>=6.2&&L>=5?1:0,fe=re===2?se:re===1?-se:0,ye=Pu(b,r,n,f,c).filter(ce=>Math.abs(zt(ce.rings[0]))/2>=18);if(ye.length){c.push({rings:b.rings,l:M,b:z,r:S,t:w}),u++;for(const ce of ye)h+=Math.abs(zt(ce.rings[0]))/2;for(const ce of ye){const Ae=ce.rings.flat();for(const[le,X,ie]of ce.faces)for(const T of[le,ie,X]){const[oe,G]=Ae[T],Se=oe*C+G*U-N,ve=oe*P+G*j-$;l.push(oe,ju,G),o.push(Se,ve,Y,fe)}}}}if(!l.length)return null;const g=new At;g.setAttribute("position",new tt(l,3)),g.setAttribute("parking",new tt(o,4)),i?xo(g,i):g.computeVertexNormals();const p=Iu(),m=new gt(g,p);return m.name="지도 주차장",Object.assign(m.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),m.receiveShadow=!0,m}function Fu({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:f}){const l=Pc({terrain:a,data:e,bearing:t,offset:r,w:n,d:i,connected:s}),o=new Cn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),h=Math.sin(c),d=_=>rn(_,t,r),g=dc(),p=[],m=Jf(f);let x=!1,b=!1;const v=[];function y(){if(m.show(x),b)for(const _ of v)_.visible=!1}const M=l?.connected?ar(e,a):null,{visual:z,junctions:S}=ia(e),w=new Map,k=pu(z,d,n,i,S,w),C=[],U=Hs(z,d,n,i,r,w,a,C),P=Au({data:z,edges:U,bearing:t,offset:r,w:n,d:i,shore:M,level:l,continuous:!!l?.connected});if(o.add(P),l)for(const _ of P.children)(_.name==="지도 녹지"||_.name==="지도 해변"||_.name==="지도 수로")&&xo(_.geometry,l);const j=Du({data:z,project:d,w:n,d:i,level:l});j&&o.add(j);const I=new Map,B=[],V=new Map;function O(_){return I.has(_)||I.set(_,{pos:[],rgb:[],attr:[]}),I.get(_)}function L(_,K,H,W,A){for(const D of[K,H,W])_.pos.push(D[0],D[1],D[2]),_.attr.push(D[3]||0,D[4]||0,D[5]||0,D[6]||0);for(let D=0;D<3;D++)_.rgb.push(A.r,A.g,A.b)}function E(_,K,H,W,A,D){L(_,K,H,W,D),L(_,W,A,K,D)}let N=Qf,$=0,Y=0,se=0,re=0,fe=0;const me=e.extra?[...e.buildings,...e.extra]:e.buildings,ye=Rf(me,_=>{const K=Ct(_,d);if(!K)return!1;const{rings:H}=K;return!kn(H[0],n,i,H.slice(1))||!_.size&&Ua(H,n,i)}),ce=Ts(e),Ae=(e.land||[]).filter(_=>_.kind==="field"&&_.points?.length&&["전","답","과"].includes(_.jimok)),le=Zi(me,e.shops),X=Vf(me,Ae,e.industrialZones,le),ie=Wf(e.roads||[],d),T=[],oe=l?.connected?e.distantBuildings:null;let G=0;function Se(_,K){for(let H=0;H<_.length+(K?.length||0);H++){const W=H>=_.length,A=W?K[H-_.length]:_[H];if(!W&&ye.has(A))continue;const D=Ct(A,d);if(!D)continue;const{rings:q,faces:ee}=D;if(kn(q[0],n,i,q.slice(1))){if(A.roofEvidence)continue;if(W||A.size||!Ua(q,n,i)){!W&&!A.size&&se++;continue}}const Z=q[0].reduce(([Re,Fe],[Le,$e])=>[Re+Le,Fe+$e],[0,0]),Q=le.get(A),he=Q?.length&&!A.residential&&!A.industrial,xe=A.estimated&&!A.explicitHeight&&!A.registryHeight&&A.floors&&A.height===A.floors*3,ue=A.building==="house"?2.8:A.building==="greenhouse"?3.1:A.building==="barn"?3.8:A.building==="religious"?4.2:A.building==="school"?3.6:he||A.building==="retail"?3.5:3,ae=A.industrial&&A.floors===1&&A.estimated&&!A.registryHeight&&!A.explicitHeight?Math.max(6,A.height):xe?ue*A.floors:Math.min(W?650:400,Math.max(2,Number(A.height)||7)),de=O(A.roofEvidence?"aerial-halls":W?"skyline":Math.round(Math.atan2(Z[0],Z[1])*12/Math.PI));let we=l?l(Z[0]/q[0].length,Z[1]/q[0].length):0;const te={mesh:{visible:!0},start:de.pos.length/3,rings:q,H:ae+we,base:we};(de.parts??=[]).push(te),!W&&!A.roofEvidence&&V.set(A,te);const Ie=q[0],De=Ie.reduce((Re,Fe,Le)=>{const $e=Ie[(Le+1)%Ie.length];return Math.max(Re,Math.hypot(Fe[0]-$e[0],Fe[1]-$e[1]))},0),Qe=Math.abs(zt(q[0]))/2,Ve=!!(e?.industrialZones?.length&&A.points?.length&&e.industrialZones.some(Re=>He(Re,A.points[0],!0)===0)),{kind:Ke,seed:et,pitch:qe,levels:Xe,ux:J,uy:pe,shell:be,roof:Ye,accent:Te,design:Oe,hall:Ee}=fc(A.points,ae,A);te.use=he?Ce.shop:ol(A,ae,{kind:Ke,levels:Xe,hall:Ee,district:ce,area:Qe,span:De,inIndustrialZone:Ve,crops:W?null:Ae});const ct=te.use===Ce.barn&&X.has(A);ct&&(te.use=Ce.greenhouse);const un=!!Oe||!!A.levels||!!A.sign&&A.residential===!0&&ae>=18,{shell:jn,roof:hn}=lc(te.use,et,be,Ye,un);if(te.use===Ce.other&&A.official&&A.useGroup==="office"&&!un&&(te.wallPaint=12),l?.connected&&!W&&!A.size&&!A.roofEvidence&&(te.use===Ce.factory||te.use===Ce.warehouse)){const Re=(Fe,Le)=>-l(Fe,Le);Re.connected=!0;for(const Fe of q)for(let Le=0;Le<Fe.length;Le++)we=Math.max(we,-No(Re,...Fe.at(Le-1),...Fe[Le])-ae+.23);te.base=we,te.H=we+ae}const Ao=W?null:Tf(q[0],ie);Q&&Ao&&!A.industrial&&!A.residential&&T.push({...Ao,project:d,base:we,height:ae-.23,levels:Xe,shops:Q,owner:te});const jt=new _e(jn),It=new _e(hn),Un=jt.clone().multiplyScalar(.68),Zt=q.flat(),wa=Ke===4||te.use===Ce.factory||te.use===Ce.warehouse||te.use===Ce.barn,Jt=-J*u+pe*h,Qt=-J*h-pe*u,Pn=Re=>{const[Fe,Le]=Zt[Re],$e=Fe-Zt[0][0],ft=Le-Zt[0][1];return[Fe,ae,Le,($e*Jt+ft*Qt)/(wa?.72:3.6),(-$e*Qt+ft*Jt)/5,wa?-2:-1,et]},ui=A.estimated!==!1,hi=[Ce.house,Ce.factory,Ce.warehouse,Ce.religious,Ce.greenhouse,Ce.barn].includes(te.use),Gt=(ct||A.roof!=="flat")&&(ct||A.industrial||A.building||l?.connected&&(Ee>0||hi))&&!W&&!A.size&&!A.registryHeight&&!A.explicitHeight&&ui&&q.length===1&&(Xe<=2||te.use===Ce.religious&&Xe<=3)&&ri(Zt,te.use,ae,ct),Ma=Gt&&te.use===Ce.greenhouse&&Xe===1&&(ct||!A.roof);if(Ma){if(l){const Fe=(Le,$e)=>-l(Le,$e);Fe.connected=l.connected;for(let Le=0;Le<Zt.length;Le++)we=Math.max(we,-No(Fe,...Zt.at(Le-1),...Zt[Le]));te.base=we,te.H=we+ae}const Re=[0,1,2,3].map(Fe=>Pn((Fe+Gt.i)%4));Nf(Re,Gt.rise,(...Fe)=>E(de,...Fe,It),Fe=>{te.H+=Gt.rise,te.roof={block:A,end:de.pos.length/3,original:It};for(const Le of Fe)L(de,...Le.map($e=>$e.slice(0,3)),jt)})}else if(Gt){const[Re,Fe,Le,$e]=[0,1,2,3].map(nt=>Pn((nt+Gt.i)%4)),ft=(nt,Ht)=>nt.map((dn,vt)=>vt===1?ae+Gt.rise:(dn+Ht[vt])/2),at=ft(Re,Fe),st=ft(Le,$e);E(de,Re,at,st,$e,It),E(de,at,Fe,Le,st,It),te.H+=Gt.rise,te.roof={block:A,end:de.pos.length/3,original:It};const Ne=nt=>nt.slice(0,3);L(de,Ne(Re),Ne(Fe),Ne(at),jt),L(de,Ne(Le),Ne($e),Ne(st),jt)}else{!W&&!A.size&&!A.roofEvidence&&(te.use===Ce.factory||te.use===Ce.warehouse)&&l?.limitRoof?.(q,we+ae);for(const[Re,Fe,Le]of ee)L(de,Pn(Re),Pn(Le),Pn(Fe),It);!W&&!A.size&&(te.roof={block:A,end:de.pos.length/3,original:It})}const qn=!W&&A.residential&&ae>=18&&q.length===1&&N>0&&nu({ring:q[0],H:ae,U:Jt,V:Qt,shell:jt,roof:It,quad:(...Re)=>E(de,...Re),budget:N});if(qn&&(N-=qn.quads),!W)for(const Re of q)p.push({pts:Re,H:ae,owner:te});const di=!W&&A.sign?Xl(q[0],Jt,Qt):null;for(const Re of q)for(let Fe=0,Le=Re.length-1;Fe<Re.length;Le=Fe++){const[$e,ft]=Re[Le],[at,st]=[Re[Fe][0]-$e,Re[Fe][1]-ft],Ne=Math.hypot(at,st);if(Ne<1e-6)continue;const nt=Re===q[0]&&Fe===Ao?.i,Ht=te.use===Ce.factory||te.use===Ce.warehouse||te.use===Ce.barn,dn=ie.length||!Ee?nt:Re===q[0]&&at*Jt+st*Qt<-.8*Ee,vt=(A.industrial===!0||["factory","warehouse","barn"].includes(A.building)||(Ve||ce==="industrial")&&!A.residential&&Ne>=9)&&!A.holes?.length,Dt=(ae-.23)/Math.max(1,Xe),xt=Ht&&dn&&!W&&Ne>=6&&ae>=3&&(Xe===1&&Ee>0||vt&&Xe<=2&&Dt>=2.7),Ut=Ht?4.6:te.use===Ce.greenhouse?3.2:te.use===Ce.shop?3.3:te.use===Ce.religious?3.8:3.55,en=W?Math.max(1,Math.round(Ne/qe)):xt?Math.max(Ne>=6?3:1,2*Math.floor(Ne/Ut/2)+1):te.use===Ce.house?nt?Math.min(4,Math.max(1,Math.round(Ne/4.2))):Math.max(1,Math.min(2,Math.floor(Ne/6.5))):Math.max(1,Math.round(Ne/(nt?Ut:Ut*1.4))),tn=xt?6+Math.min(.86,4.2/Dt):Ke+.1+.8*((et+(Fe+1)*.61803398875)%1),nn=(ut,bt,pn)=>[$e+ut*at,bt,ft+ut*st,ut*en-(xt||nt&&te.use===Ce.shop?Math.floor(en/2):0),bt*Xe/(W?ae:ae-.23),pn,et],Ft=(ut,bt,pn,Bn)=>E(de,nn(0,ut,Bn),nn(1,ut,Bn),nn(1,bt,Bn),nn(0,bt,Bn),pn);if(!W&&(A.levels||A.sign&&ae>=18)&&Re===q[0]){const ut=new _e(Te??7049602),bt=new _e(10197902),pn=vo(Ne);if(pn<16&&(!A.housingFloors||Math.abs(at*Jt+st*Qt)<Ne*.4)){if(Ft(0,3,bt,0),Ft(3,ae-.23,jt,0),di?.has(Fe)){const rt=o.children.length;m.add(o,te,A.sign,$e,ft,at,st,ae,Oe),o.children.length>rt&&v.push(o.children[rt])}const Pt=(rt,wt)=>[$e+rt*at-st*.04/Ne,wt,ft+rt*st+at*.04/Ne],it=Oe?.stripe??.24,yt=ae*(Oe?.rise??1)-.23,Rt=(rt,wt,In,Bt,mn)=>E(de,Pt(rt,In),Pt(wt,In),Pt(wt,Bt),Pt(rt,Bt),mn);Rt(.025,it,3,yt,ut),Oe&&(Rt(it+.01,it+.027,3,ae-.23,Un),Rt(.86,.98,3,Math.min(.39*ae,15),ut),.13*ae>3&&Rt(it+.027,.86,3,Math.min(.13*ae,5.5),bt))}else if(pn<6)Ft(0,ae-.23,jt,Ne>=2.1?tn:0);else{const Pt=Math.max(1,Math.round((Ne+1e-9)/12)),it=(yt,Rt,rt,wt)=>[$e+yt*at-rt*st/Ne,Rt,ft+yt*st+rt*at/Ne,yt*Pt*3,Rt*Xe/(ae-.23),wt,et];for(let yt=0;yt<Pt;yt++){const Rt=yt/Pt,rt=(yt+1/3)/Pt,wt=(yt+1)/Pt,In=(Bt,mn,ka,Sa,pi,Xn)=>E(de,it(Bt,ka,mn,Xn),it(Sa,ka,mn,Xn),it(Sa,ae-.23,mn,Xn),it(Bt,ae-.23,mn,Xn),pi);In(Rt,0,0,rt,ut,tn),In(rt,.57,0,wt,jt,tn);for(const Bt of[rt,wt])E(de,it(Bt,0,0,0),it(Bt,0,.57,0),it(Bt,ae-.23,.57,0),it(Bt,ae-.23,0,0),Un);E(de,it(rt,ae-.23,0,0),it(wt,ae-.23,0,0),it(wt,ae-.23,.57,0),it(rt,ae-.23,.57,0),It)}}}else{const ut=A.residential&&ae>=18&&vo(Ne)<=16&&Math.abs(at*Jt+st*Qt)<.2*Ne,bt=!W&&!ut&&Ne>2&&ae>=2.6&&ae<3.5&&te.use!==Ce.other&&(!Ee||te.use===Ce.house||te.use===Ce.shop||te.use===Ce.greenhouse||te.use===Ce.barn);bt&&(te.low??=[]).push(de.pos.length/3),(nt||xt)&&(te.front??=[]).push(de.pos.length/3),Ft(0,W?ae:ae-.23,jt,!ut&&Ne>2&&(ae>=3.5||(Ee>0||bt)&&!W)?tn:0)}W||(qn?Ft(ae-.23,ae+qn.rise,jt,0):Ft(ae-.23,ae,Un,0))}if(l){for(let Re=te.start*3+1;Re<de.pos.length;Re+=3)de.pos[Re]+=we;for(const Re of q)for(let Fe=0;Fe<Re.length;Fe++){const[Le,$e]=Re.at(Fe-1),[ft,at]=Re[Fe],st=Math.ceil(Math.hypot(ft-Le,at-$e)/(W?16:6));let Ne=Le,nt=$e;for(let Ht=1;Ht<=st;Ht++){const dn=Ht/st,vt=Le+(ft-Le)*dn,Dt=$e+(at-$e)*dn,xt=No(l,Ne,nt,vt,Dt)-.2;if(xt<we-.2){const Ut=Ma?Math.max(xt,we-.32):xt;if(E(de,[Ne,Ut,nt],[vt,Ut,Dt],[vt,we,Dt],[Ne,we,nt],Un),Ut>xt){const en=(tn,nn,Ft)=>[tn,nn,Ft,Math.hypot(tn-Le,Ft-$e),Ut-nn,0,-1];E(de,en(Ne,xt,nt),en(vt,xt,Dt),en(vt,Ut,Dt),en(Ne,Ut,nt),Un)}}Ne=vt,nt=Dt}}}te.end=de.pos.length/3,!A.roofEvidence&&(W?G++:A.size?Y++:$++)}}Se(me,oe);const ve=O("roads");for(const _ of e.roads){const K=$o(_);let H;for(const W of _.points){const A=d(W);if(H&&yo(H,A,n/2+K,i/2+K)){_.bridge===!0?fe++:re++;break}H=A}}for(const _ of z.roads){const{paving:K,curb:H,margin:W}=g.startRoad(_,ve.pos.length/3),A=_.points.map(d),D=$o(_);if(_.bridge===!0){vu(A,D,S.get(_),(...Z)=>E(ve,...Z),p,K);continue}const q=Xs(A,D+W);let ee=0;for(let Z=1;Z<A.length;Z++){const[Q,he]=A[Z-1],[xe,ue]=A[Z],ge=xe-Q,ae=ue-he,de=Math.hypot(ge,ae);if(de<.01)continue;const we=(Ie,De,Qe,Ve=0,Ke=0)=>{const et=q[Z-1],qe=q[Z],Xe=ae/de,J=-ge/de;return[Q+ge*Ie+De*((et?.[0]??Xe)*(1-Ie)+(qe?.[0]??Xe)*Ie),Qe,he+ae*Ie+De*((et?.[1]??J)*(1-Ie)+(qe?.[1]??J)*Ie),De,ee+de*Ie,Ve,Ke]},te=_.roadClass==="path"?.106:.12;for(const[Ie,De,Qe]of[[D+W,.087,H],[D,te,K]]){const Ve=Ie===D?D:0;for(const[Ke,et,qe]of Ve?qs(S.get(_),ee,de):[[0,1,0]])E(ve,we(Ke,Ie,De,Ve,qe),we(Ke,-Ie,De,Ve,qe),we(et,-Ie,De,Ve,qe),we(et,Ie,De,Ve,qe),Qe);for(const Ke of Z===1?[0,1]:[1]){if(q[Z-1+Ke])continue;const et=qe=>[Q+ge*Ke+Ie*Math.cos(qe*Math.PI/6),De-.009,he+ae*Ke+Ie*Math.sin(qe*Math.PI/6)];for(let qe=0;qe<12;qe++)L(ve,we(Ke,0,De-.009),et(qe),et(qe+1),Qe)}}ee+=de}}for(const{line:_,tris:K}of zl(z.roads,d)){const{paving:H}=g.startRoad({..._,lanes:1,width:3},ve.pos.length/3);for(const[W,A,D]of K)L(ve,W,A,D,H)}if(k.length){g.startRoad({surface:"asphalt"},ve.pos.length/3);const _=new _e(15329503);for(const[K,H,W,A]of k)E(ve,K,H,W,A,_)}function Ue(){for(const[_,K]of I){if(!K.pos.length)continue;const H=new At;if(H.setAttribute("position",new tt(K.pos,3)),H.setAttribute("color",new tt(K.rgb,3)),H.computeVertexNormals(),H.setAttribute("street",new tt(K.attr,4)),_!=="roads"){const A=new Uint8Array(K.pos.length/3);for(const D of K.parts){A.fill(D.wallPaint??D.use,D.start,D.end);for(const q of D.low||[])A.fill(D.use+20,q,q+6);for(const q of D.front||[])A.fill(A[q]+40,q,q+6)}H.setAttribute("facadeUse",new ws(A,1))}_==="roads"&&(g.bindRoads(H),l&&xo(H,l));const W=new gt(H,_==="roads"?g.road:g.wall);W.userData.siteBackdrop=!0,W.userData.__noGtao=!0,W.receiveShadow=!0,o.add(W),K.mesh=W,_==="skyline"&&(W.name="원경 건물"),_!=="roads"&&B.push({mesh:W,parts:K.parts,far:_==="skyline",outside:!1})}I.clear()}Ue();const Me=B.length,ze=p.length,Pe=gs(U,d,l);Pe&&o.add(Pe);const Be=gs(C,d,l);Be&&(Be.visible=!1,Be.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Be));const je=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],Je=St-Math.max(Math.abs(r[0]),Math.abs(r[1]));let We;const R=Js(p,P.userData.treeShadows,l);if(R&&l){const _=R.mesh.geometry;R.mesh.geometry=ya(_,l,!0),_.dispose()}R&&o.add(R.mesh);const ne=Kf(o,T);return{group:o,shore:M,count:$,distantCount:G,illustrated:Y,omitted:se,cutRoads:re,cutBridges:fe,walls:p,level:l,setAerial(_,K){const H=B.splice(Me);for(const{mesh:W}of H)W.removeFromParent(),W.geometry.dispose();if(p.length=ze,_&&ce==="industrial"&&K?.near){const W=Ff(K.near,e,r);W.length&&(Se(W,null),Ue())}o.userData.inferredHalls=B[Me]?.parts.length||0,(H.length||o.userData.inferredHalls)&&(We=null,R?.refresh()),_f(B,_?K:null),g.setAerial(_),b=_===!0,y()},baseAt:(_,K,H)=>V.get(_)?.base??l?.(K,H)??0,displayed:_=>!!V.get(_)?.mesh?.visible,lighting(_){P.userData.applyWater?.(_),P.userData.applySeason?.(_),j?.material.userData.apply?.(_),Pe?.material.userData.weather(_.weather),Be?.material.userData.weather(_.weather),g.apply(_),x=_.night;const K=_.sun;R?.paint(_.weather,_.night,K?.dir?{dir:[-K.dir[0],K.dir[1],K.dir[2]]}:K,_.season)},update(_,K=!1){Be&&(Be.visible=K);const H=n/2-_.position.x,W=_.position.z-i/2,A=_.position.y;if(!We||We.x!==H||We.z!==W||We.h!==A||We.walking!==K){We={x:H,h:A,z:W,walking:K};let D=!1;for(const q of B)if(q.far){const ee=Math.max(Math.hypot(H,W),Math.hypot(n,i)/2)>=Je;(ee||q.outside)&&us(q,je,H,A,W,K),q.outside=ee}else us(q,je,H,A,W,K)&&(D=!0);D&&(ne.sync?.(),R?.refresh())}y()},dispose(){o.removeFromParent(),R?.dispose(),P.removeFromParent();for(const _ of P.children)_.geometry.dispose(),_.material.dispose();ne();for(const _ of o.children)_.geometry.dispose();j?.material.dispose(),Pe?.material.dispose(),Be?.material.dispose(),m.dispose(),g.dispose(),M?.dispose()}}}function Ru(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Xu(e,t,r,n){const{scene:i,camera:a,w:s,d:f}=e;let l,o,c,u,h,d;const g=i.children.find(j=>j.userData.reviewGround),p=g?.geometry?.type==="PlaneGeometry"&&g.rotation.x===-Math.PI/2&&g.material?.isMeshBasicMaterial&&g.geometry.parameters.width>=960&&g.geometry.parameters.height>=960,m=i.children.filter(j=>j.userData.yardStripe),x=new Set,b={value:null},v=[-.55,.64,.53],y=p?yf(e,g,n):null;let M=null,z=null;function S(){if(!(!o?.group.visible||!d))return g?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function w(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(w(),!!c){y?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),l?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const j of x)j.visible=!0;x.clear()}}function C(){if(c){if(o){o.group.visible=!0;for(const I of m)I.visible&&(x.add(I),I.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(c);const j=new Map;for(const{pts:I,owner:B}of o.walls||[])j.has(B)||j.set(B,[]),j.get(B).push(I.map(([V,O])=>[s/2-V,f/2+O]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),l.apply({...c,mapped:!!o}),b.value=c.sun?.dir||v,o?.level&&!d&&(d=Ic(i,o.level,{...c,w:s,d:f,groundSun:b,grain:l.grain,shore:o.shore})),d){const j=o.level,I=Math.min(220,Math.min(g.geometry.parameters?.width??960,g.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:f/2,radius:I,height(B,V){const O=s/2-B,L=V-f/2,E=I/Math.max(I,Math.hypot(O,L));return j(O*E,L*E)}}}h.apply(c),d?y?.show(c,o,j=>{const I={...c,sun:j};t.siteSun=j?.alt>0?j:null,r(t.siteSun?"현장":"기본"),o.lighting(I),l.relight(),b.value=j?.dir||v}):(y?.dispose(),y?.showVector(c,o)),n()}}function U(j,I=!1){if(I&&Ru(c,j)||!j&&!c)return;if(k(),(!j?.data||c?.data!==j.data||c?.terrain!==j.terrain||c?.bearing!==j.bearing||c?.offset!==j.offset)&&(o?.dispose(),o=null),(!u||!j||c?.terrain!==j.terrain||c?.offset!==j.offset||c?.bearing!==j.bearing||c?.data!==j.data||c?.season!==j.season||c?.weather!==j.weather||c?.night!==j.night)&&(u?.dispose(),u=null),c=t.siteContext=j,!c){y?.dispose(),r("기본");return}try{l??=Pf(e),h??=Ri(e),j.data&&!o&&(o=Fu({...j,w:s,d:f,connected:p,wake:n}),i.add(o.group)),j.terrain&&!u&&(u=sr({...j,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,r(t.siteSun?"현장":"기본"),C()}catch(V){throw k(),y?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,c=t.siteContext=null,r("기본"),V}}function P(){k(),y?.dispose(),u?.dispose(),u=null,l?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,l=null,c=null}return t.siteContext&&U(t.siteContext),{beforeFrame(j){return z=j,n(),()=>{z===j&&(z=null)}},apply:U,suspend:k,resume:C,dispose:P,active:()=>!!c,clearOrbit(){const j=S();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,I)=>!!o?.group.visible&&kr(e,t,j,I,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!c))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const I=M&&a.near===M.near?M.base:a.near,B=a.position.y-(S()?.ground??0),V=Math.max(I,Math.min(12,B/32));V!==a.near&&(a.near=V,a.updateProjectionMatrix(),M={base:I,near:V})}else w();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&lr(e.renderer.domElement,a,c.bearing),Mr(e,c,o,t.fp?.on||t.fp?.trans),!!l.update()||!!j}}}const ro=(e,t,r)=>Math.max(t,Math.min(r,e));function Eu({data:e,bearing:t=180,offset:r=[0,0]},n,i,a){const s=S=>rn(S,t,r),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const w=Ei(S,s);if(!w||kn(w[0],n,i,w.slice(1)))continue;const k=Math.sqrt(He(S,r,!0)),C=ro(S.height||5,2,400);let U=0,P=0;for(const j of w[0])U+=j[0],P+=j[1];f.push({distance:k,height:C,angle:Math.atan2(U,P)})}f.sort((S,w)=>S.distance-w.distance);const l=e.roads.map(S=>Math.sqrt(He(S,r,!1))).sort((S,w)=>S-w),o=Math.max(n,i),c=f.slice(0,4),u=Math.max(0,...c.map(S=>S.height)),h=c[0]?.distance||0,d=l.length?Math.min(l[0]+9,c.length?2*h+35:1/0):0,g=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,m=-1/0;for(let S=0;S<12;S++){const w=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of c){const U=Math.cos(w-C.angle);k+=(U>.65?-3:-U)/(1+C.distance/50)}k>m&&(m=k,p=w)}const x=ko({data:e,bearing:t,offset:r},n,i).filter(S=>S.kind!=="road"&&S.distance<100),b=x.filter((S,w)=>x.findIndex(k=>k.name===S.name)===w).slice(0,3);let v=g;if(b.length){let S=0,w=0;for(const k of b){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,w+=C*k.z/k.distance,v=Math.max(v,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,w)>.45&&(p=Math.atan2(-S,-w))}const y=b.length&&e.extra?.length?1.06:ro(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(v*2/ro(a,.42,1.22),Math.hypot(n,i)*(M?1.85:1.55)/ro(a,.42,1));return{rx:y,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function Yu(e,t,r,n,i){if(!e?.data)return!1;const{rx:a,ry:s,span:f,vx9:l,vy9:o}=Eu(e,t,r,n.aspect),c={rx:a,ry:-s,zoom:.88,dk9:1,vx9:l,vy9:o};if(!i(c))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/h)})}export{qu as Controls,Yu as moveOverview,Xu as siteView};
