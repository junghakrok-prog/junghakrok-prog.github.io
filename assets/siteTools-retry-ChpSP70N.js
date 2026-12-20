const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as ke,bT as an,j as I,cD as Xo,cG as mi,e as gi,r as vi,_ as xi}from"./index-BWsMtn9G.js";import{bM as bi,bN as Yn,bO as yi,bP as jo,bQ as wi,bR as Mi,bS as xs,bT as bs,bU as za,bV as ki,bW as Si,bX as zi,bY as Ci,bZ as Ai,b_ as ys,b$ as Ca,c0 as ji,c1 as Aa,c2 as Ui,c3 as Pi,c4 as Bi,c5 as Di,c6 as Fi,c7 as ma,c8 as Xe,c9 as Yo,ca as St,cb as rn,cc as Ii,cd as ja,ce as Mn,cf as $o,cg as yo,ch as Ua,ci as Ri,cj as Ei}from"./usePreviewWarm-C00UbFFT.js";import{V as ot,al as Li,I as Ko,D as zn,y as ln,L as Ot,B as At,F as tt,ay as sn,x as cn,M as gt,f as _e,az as ws,m as wo,t as ga,r as kn,s as va,R as On,aA as Ms,ah as Cn,b as Tt,J as An,aB as ks,X as Zo,aw as Ss,ao as xn,ap as xa,O as _i,o as Ni,aC as Uo,aD as Po,aE as Vi,W as zs,w as Pa,k as Ti,aF as Wi,S as Gn,a9 as Cs,n as Mo,ar as Tn,aG as Oi,aH as Ba,C as Gi,aI as Hi,T as qi,a5 as As,aJ as Xi,a2 as Yi,aK as $i}from"./vendor-three-dzB7JZT_.js";import{n as ko,f as Ki,s as Fn,l as Da,a as js,t as zt,b as Kt,c as Us,i as Hn,d as Zi}from"./siteSources-retry-CDnKDM7F.js";import{l as Bo,a as Ji,b as Qi,h as Ps,s as er,c as tr,d as Ct,e as nr,f as or,m as ar,t as sr}from"./siteEnvironment-retry-C7tV1F5a.js";import{b as Fa}from"./siteLocator-retry-BgMWBeLv.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-DiSR1JRz.js";function ir(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*r,a*t-i*r)*180/Math.PI}const fo=new WeakMap;function Bs(e,t){e.style.setProperty("--north",t+"deg")}function rr(e,t){const r=fo.get(e)||{};return r.node=t,fo.set(e,r),r.angle!=null&&Bs(t,r.angle),()=>{r.node===t&&(r.node=null)}}function lr(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(ir(r,n[0],n[2])*10)/10;let a=fo.get(e);a||fo.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&Bs(a.node,i))}const wn=new WeakMap,ht=new ot,cr=135;function fr(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function ur(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function hr(e){const t=wn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Ia(e){const t=wn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function dr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};wn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const g=n.visibleRects[d];if(g.kind!=="road"&&u>=g.left-6&&u<=g.right+6&&h>=g.top-6&&h<=g.bottom+6)return g.name}return null},c=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},f=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",c,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",f,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",c,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",f,!0)),wn.get(e)===n&&wn.delete(e)}}function pr(e,t,r,n,i=16){const a=new Set,s=[];for(const c of e){const{name:l,half:o}=c;let{x:f,y:u}=c;const h=c.boxH??30,d=c.gapY??(c.boxH!=null?Math.max(22,h+4):34),g=l.replace(/\s+/gu,"").toLowerCase();if(!a.has(g)){if(c.expanded){if(f<-24||f>t+24||u<4||u>r+24)continue;const p=Math.min(o+6,t/2),m=Math.max(t-o-6,t/2),v=Math.min(Math.max(28,h+2),r-6);f=Math.max(p,Math.min(m,f)),u=Math.max(v,Math.min(r-6,u))}else if(f<o+5||f>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([p,m,v,b])=>f+o>p&&f-o<v&&u>m&&u-h<b))continue;if(!s.some(p=>Math.abs(f-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(s.push(f===c.x&&u===c.y?c:{...c,x:f,y:u}),a.add(g),s.length>=i))break}}return s}function mr([e,t,r],[n,i,a],s){const c=n-e,l=a-r;if(i<.75*Math.hypot(c,l))return!0;for(const{pts:o,H:f,owner:u}of s){const h=u?.H??f;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,g]=o.at(-1);for(const[p,m]of o){const v=p-d,b=m-g,x=c*b-l*v;if(Math.abs(x)>1e-8){const M=((d-e)*b-(g-r)*v)/x;if(M>0&&M<1&&t+M*(i-t)<h){const k=((d-e)*l-(g-r)*c)/x;if(k>=0&&k<=1)return!0}}d=p,g=m}}return!1}function gr(e,t,r){const[n,i,a,s]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,s+4]}function vr(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,c]=e[i],[l,o]=e[a];c>r!=o>r&&t<(l-s)*(r-c)/(o-c)+s&&(n=!n)}return n}const Ra=new WeakMap;function xr(e){let t=Ra.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);Ra.set(e,t)}return t}function br([e,t,r],[n,i,a],s,c=2.5){const l=n-e,o=a-r,f=Math.hypot(l,o);if(f<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(r,a),g=Math.max(r,a);for(const p of s||[]){const{pts:m,H:v,owner:b}=p,[x,M,k,z]=xr(p);if(k<u||x>h||z<d||M>g)continue;const S=b?.H??v;if(S<=Math.min(t,i)||b?.mesh?.visible===!1||vr(m,e,r))continue;let[y,w]=m.at(-1);for(const[C,U]of m){const P=C-y,j=U-w,D=l*j-o*P;if(Math.abs(D)>1e-8){const B=((y-e)*j-(w-r)*P)/D;if(B*f>c&&B<.98&&t+B*(i-t)<S){const N=((y-e)*o-(w-r)*l)/D;if(N>=0&&N<=1)return!0}}y=C,w=U}}return!1}function yr([e,t,r],[n,i,a],s,c,l){let o=.01,f=.99;const u=[[e,n,0,s],[t,i,0,c],[r,a,0,l]];for(const[h,d,g,p]of u){const m=d-h;if(Math.abs(m)<1e-8){if(h<=g||h>=p)return!1;continue}let v=(g-h)/m,b=(p-h)/m;if(v>b&&([v,b]=[b,v]),o=Math.max(o,v),f=Math.min(f,b),o>=f)return!1}return!0}function wr(e,t,r,n,i,a,s){let c=1/0,l=1/0,o=-1/0,f=-1/0,u=0;for(const M of[0,t])for(const k of[0,n])for(const z of[0,r]){if(ht.set(M,k,z).project(e),ht.z<-1||ht.z>1)continue;u++;const S=(ht.x+1)*i/2,y=(1-ht.y)*a/2;c=Math.min(c,S),o=Math.max(o,S),l=Math.min(l,y),f=Math.max(f,y)}ht.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(ht.x+1)*i/2,d=(1-ht.y)*a/2;if(u<4||!Number.isFinite(c))return[h-24/s,d-22/s,h+24/s,d+20/s];const g=i*.46,p=a*.44,m=Math.min(g,Math.max(44/s,o-c+14/s)),v=Math.min(p,Math.max(40/s,f-l+12/s)),b=(c+o)/2,x=(l+f)/2;return[b-m/2,x-v/2,b+m/2,x+v/2]}function Mr({renderer:e,camera:t,w:r,d:n,h:i,scene:a},s,c,l){const o=e.domElement,f=wn.get(o);if(!f)return;const{host:u}=f,h=!!l;if(!c?.group.visible){u.hidden=!0,f.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(f.expanded||"");if(f.signature===d&&f.layout===c&&f.width===o.width&&f.height===o.height)return;f.layout!==c&&(f.places=ko(s,r,n),f.nodeSizes.clear()),(f.width!==o.width||f.height!==o.height)&&(f.nodeSizes.clear(),f.blockedCache=null),Object.assign(f,{layout:c,signature:d,width:o.width,height:o.height});const p=u.clientWidth,m=u.clientHeight;if(!(p>0&&m>0))return;const v=u.getBoundingClientRect(),b=!!globalThis.__rot90,x=v[b?"height":"width"]/p||1,M=[...u.children],k=new Map;for(const E of M){const V=E.dataset?.place;V&&k.set(V,E)}const z=[],S=a?.userData?.__neoBounds?.topH||i||5;h||z.push(wr(t,r,n,S,p,m,x));const y=u.parentElement?.querySelector?.(".ns-stamp");y&&y.offsetWidth>0&&z.push([y.offsetLeft-6,y.offsetTop-5,y.offsetLeft+y.offsetWidth+6,m]),z.push([0,0,p,Math.min(m*.12,46/x)],[0,m-42/x,p,m]);const w=typeof performance<"u"?performance.now():0;if(!f.blockedCache||w-f.blockedAt>220){const E=[],$=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],Y=(v.width||p)*.85,se=(v.height||m)*.85,ce=new Set,ue=me=>{if(!me||ce.has(me)||me===u||me===o||me===y||me.contains?.(u)||me.contains?.(o))return;ce.add(me);const ye=me.getBoundingClientRect?.();ye&&ye.width>0&&ye.height>0&&(ye.width<Y||ye.height<se)&&E.push(gr(v,ye,b))};for(const me of $)ue(me);for(const me of[o?.parentElement,o?.parentElement?.parentElement])for(const ye of me?.children||[]){const le=ye.getBoundingClientRect?.();le&&le.width>0&&le.height>0&&le.width<(v.width||p)*.55&&le.height<(v.height||m)*.35&&ue(ye)}f.blockedCache=E,f.blockedAt=w}const C=[...z.map(E=>E.map(V=>V*x)),...f.blockedCache],U=[r/2-t.position.x,t.position.y,t.position.z-n/2],P=[t.position.x,t.position.y,t.position.z],j=f.expanded?[...f.places.filter(E=>E.name===f.expanded),...f.places.filter(E=>E.name!==f.expanded)]:f.places,D=[];for(const E of j){if(h&&E.kind==="road")continue;const V=c.baseAt?.(E.block,E.x,E.z)??0;if(E.kind==="road"&&mr([E.x,V+1,E.z],U,c.walls)||E.block&&!c.displayed(E.block))continue;const $=k.get(E.name);if(!$)continue;let Y=f.nodeSizes.get($);Y||(Y={w:$.offsetWidth||64,h:$.offsetHeight||26},f.nodeSizes.set($,Y));const se=f.expanded===E.name,ce=h?[Math.min(Math.max(E.height*.45,3.8),8.5),Math.max(3.6,E.height+1)]:E.height>14?[E.height+1.2,E.height*.55,E.height*.25]:[E.height>0?E.height+(E.kind==="park"?4:1.2):E.kind==="park"?4:E.kind==="road"?1:3.5];for(const[ue,me]of[[E.x,E.z],...E.near?[E.near]:[]]){const ye=r/2-ue,le=n/2+me;for(const Ce of ce){const re=Ce+V,q=Math.hypot(ye-t.position.x,re-t.position.y,le-t.position.z);if(h&&q>cr||(h||t.position.y<S+6)&&yr(P,[ye,re,le],r,S,n)||(ht.set(ye,re,le).project(t),ht.z>1||ht.z<-1))continue;const ie=(1+ht.x)*p/2,T=(1-ht.y)*m/2;if(!se&&(ie<0||ie>p||T<0||T>m)||br([ue,re,me],U,c.walls,h?2.5:15))continue;const oe=E.kind==="road"?1:fr(q,h,se),G=Y.w*x*oe/2,Se=Y.h*x*oe;D.push({...E,node:$,x:ie*x,y:T*x,half:G,boxH:Se,scaleFactor:oe,camDist:q,expanded:se})}}}const B=ur(p*x,m*x,h),N=pr(D,p*x,m*x,C,B),O=new Map;for(const E of N)O.set(E.node,E);const L=[];for(const E of M){const V=O.get(E);if(!V){E.style.visibility="hidden";continue}E.style.visibility="visible";const $=Math.round(V.x/x*2)/2,Y=Math.round(V.y/x*2)/2,se=V.scaleFactor??1;E.style.transform=se===1?`translate(${$}px,${Y}px) translate(-50%, -100%)`:`translate(${$}px,${Y}px) translate(-50%, -100%) scale(${se})`;const ce=V.expanded||V.camDist<=140?1:Math.max(.86,Math.round((1-(V.camDist-140)*.14/450)*100)/100);if(E.style.opacity=ce===1?"":String(ce),!b&&Number.isFinite(v.left)&&Number.isFinite(v.top))L.push({name:V.name,kind:V.kind,left:v.left+V.x-V.half,right:v.left+V.x+V.half,top:v.top+V.y-V.boxH,bottom:v.top+V.y});else if(b&&typeof E.getBoundingClientRect=="function"){const ue=E.getBoundingClientRect();L.push({name:V.name,kind:V.kind,left:ue.left,right:ue.right,top:ue.top,bottom:ue.bottom})}}f.visibleRects=L}function kr({camera:e,renderer:t,w:r,d:n,h:i,scene:a,canApproach:s},c,l,o,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:g}=t.domElement.getBoundingClientRect();if(!(d>0&&g>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,m=new ot;let v=1/0,b=-1/0,x=1/0,M=-1/0;for(const S of[0,r])for(const y of[0,p])for(const w of[0,n]){if(m.set(S,y,w).project(e),!(m.z>=-1&&m.z<=1))return!1;const C=u+d*(1+(f?m.y:m.x))/2,U=h+g*(1+(f?m.x:-m.y))/2;v=Math.min(v,C),b=Math.max(b,C),x=Math.min(x,U),M=Math.max(M,U)}if(b-v>d*.46||M-x>g*.46)return!1;const k=(l-(v+b)/2)/Math.max(22,(b-v)*.55),z=(o-(x+M)/2)/Math.max(22,(M-x)*.55);return k*k+z*z<=1&&s?.(l,o)!==!1}function Sr(e,t,r){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const f=t();!f||o.target!==f.element||!f.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:f,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function c(o){s(o);const f=n;if(i(),!f||!o.isPrimary||o.button!==0||o.timeStamp-f.time>420)return;const u=t();u===f.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const l={pointerdown:a,pointermove:s,pointerup:c,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,f]of Object.entries(l))e.addEventListener(o,f,{capture:!0,passive:!0});return()=>{i();for(const[o,f]of Object.entries(l))e.removeEventListener(o,f,!0)}}const zr={spring:"04",summer:"07",autumn:"10",winter:"01"},Cr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function mn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:c}=e,l=i==="now"?r.slice(0,10):r.slice(0,5)+zr[i]+"-15",o=a==="now"?r.slice(11,16):a,f=h=>bi({...n,date:l,time:h,bearing:s});let u=f(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=f("17:00")),u&&u.alt<=0&&(u=f("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?Cr(+l.slice(5,7)):i,weather:c?.weather||e.weather}}function Ar(e,t,r,n=globalThis){let i=!1,a,s,c;const l=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=r=a=s=c=null)},o=f=>{if(i)return;const u=r;l(),u(f)};return e.then(f=>{if(i)return;const u=t();if(!f.detail||!u?.beforeFrame||n.document?.hidden)return o(f);c=f,f.detail.then(h=>{i||o({...c,...h,detail:null})}),a=u.beforeFrame(()=>o(c)),s=n.setTimeout(()=>o(c),100)}),l}const jr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Ur(e,t,r,n,i){const a=e[t-1],s=e[t];let c=a[0]+r*(s[0]-a[0]),l=a[1]+r*(s[1]-a[1]),o=0;for(let f=i>0?t:t-1;f>=0&&f<e.length&&o<n;f+=i){const[u,h]=e[f],d=Math.hypot(u-c,h-l);if(!d)continue;const g=Math.min(n-o,d);c+=(u-c)*g/d,l+=(h-l)*g/d,o+=g}return{x:c,y:l,length:o}}function Pr({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=g=>Ur(e.points,t,r/n,50,g),s=a(-1),c=a(1),l=s.length+c.length,o=c.x-s.x,f=c.y-s.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,f)<.9*l)return;const u=i.elevation(c.x,c.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const h=Math.atan2(o*Math.sign(u),f*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function Br(e,t,r){const n=Ki(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",jr[i.surface],i.lanes&&i.lanes+"차로",a,Pr(n,r)].filter(Boolean).join(" · ")}const Dr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},uo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},pt=[0,0];function ho(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Fr({shown:e,children:t,overlap:r,canvas:n}){const[i,a]=ke.useState(!1);ke.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=ke.useRef(null);an.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),f=o.parentElement,h=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=f.getBoundingClientRect(),m=h.getBoundingClientRect().top;if(!p.height)return;const v=(p.bottom-m+8)*f.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},g=new ResizeObserver(d);return g.observe(f),g.observe(h),d(),()=>g.disconnect()},[n]),ke.useEffect(()=>{const o=s.current;let f;const u=()=>{clearTimeout(f),o.open&&(f=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(f),o.removeEventListener("toggle",u)}},[]),ke.useEffect(()=>{function o(f){const u=s.current;if(u?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(f.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsx("div",{className:"ns-origin",children:I.jsxs("details",{ref:s,className:r?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),I.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&I.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+uo[e.forecast.weather]:uo[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(ys,{}),e.osm&&!c&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),ho(c,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Ir({canvas:e,action:t,onPress:r}){const n=ke.useRef(null),[i,a]=ke.useState(null);return an.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>a(s.querySelector(".ns-dial-slot"));c();const l=new MutationObserver(c);return l.observe(s,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),an.useLayoutEffect(()=>i?rr(e,n.current):void 0,[e,i]),i&&Xo.createPortal(I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:r,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,c)=>I.jsx("b",{style:{"--turn":c*90+"deg"},children:I.jsx("i",{children:s})},s)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function Rr({category:e}){switch(e){case"station":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),I.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),I.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),I.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Er({canvas:e,state:t,dimensions:r,onWake:n}){const i=ke.useRef(null),[a,s]=ke.useState(null),c=a?.data===t?.data?a?.name:null,l=ke.useRef(t?.data),o=ke.useRef(n);an.useLayoutEffect(()=>{l.current=t?.data,o.current=n}),an.useLayoutEffect(()=>dr(e,i.current,{onExpand:h=>s(h?{data:l.current,name:h}:null)}),[e]),gi(!!c,()=>{Ia(e),s(null)},{esc:!0}),an.useLayoutEffect(()=>{c||Ia(e),hr(e),o.current?.()},[e,c,t,r]);const f=ke.useMemo(()=>ko(t,...r),[t,r]),u=ke.useMemo(()=>f.filter((h,d)=>f.findIndex(g=>g.name===h.name)===d),[f]);return I.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",g=!d&&c===h.name;return I.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":g?"true":void 0,children:d?h.name:I.jsxs(I.Fragment,{children:[I.jsx(Rr,{category:h.category}),I.jsx("em",{className:"ns-place-name",children:g?h.name:h.shortName||h.name}),g?I.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?I.jsx("small",{children:h.range}):null]})},h.name)})})}function Lr({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:a}){const[s,c]=i,l=ke.useMemo(()=>xs(e,n,t,s,c),[e,n,t,s,c]),o=ke.useMemo(()=>bs(e,a,t),[e,a,t]),f=Di(e),u=e.roads.filter(b=>b.bridge),[h,d]=ke.useState(null),g=Fi(e,n,t,s,c),p=b=>b.map(([x,M])=>x+","+-M).join(" "),m=ke.useRef(null),v=b=>{const x=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.current.getScreenCTM().inverse()),M=[Math.round(x.x),-Math.round(x.y)];if(ma(e,M))return d(e);d(null),r(M)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:m,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:b,east:x,north:M,south:k},z)=>I.jsx("rect",{x:b,y:-M,width:x-b,height:M-k,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,x)=>I.jsx("path",{d:[b.points,...b.holes||[]].map(M=>"M"+p(M)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+x)),e.roads.map((b,x)=>!b.bridge&&I.jsx("polyline",{points:p(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},x)),u.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,x)=>I.jsx("polyline",{points:p(b.points),strokeWidth:b.width+1.8,stroke:Fa.edge},"edge"+x)),u.map((b,x)=>I.jsx("polyline",{"data-bridge":"",points:p(b.points),strokeWidth:b.width,stroke:Fa.deck},"deck"+x))]}),e.buildings.map((b,x)=>I.jsx("path",{d:[b.points,...b.holes||[]].map(M=>"M"+p(M)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},x)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[I.jsx("rect",{x:-s/2,y:-c/2,width:s,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:ho(!0,!1)})]}),(l.building||l.road||l.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",g?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),u.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{d(null),r(pt)},children:"중심 복원"})]})]})}function Gu({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:a,active:s,hidden:c,close:l,clearRef:o,onLight:f,photoMode:u}){const[h,d]=ke.useState(""),[g,p]=ke.useState([]),[m,v]=ke.useState(Yn),b=!!m.city&&!h.trim(),x=g.length>0&&!g[0].regional&&(g[0].verifyOnMap||g[0].lot),M=ke.useRef(null);ke.useEffect(()=>()=>M.current?.abort(),[s,n]);const[k,z]=ke.useState(null),[S,y]=ke.useState(null),[w,C]=ke.useState(pt),[U,P]=ke.useState(null),j=ke.useMemo(()=>yi(S,w),[S,w]),[D,B]=ke.useState("now"),[N,O]=ke.useState("now"),[L,E]=ke.useState("clear"),[V,$]=ke.useState(null),[Y,se]=ke.useState(!0),ce=ke.useMemo(()=>Fn(j,w,V),[j,w,V]),ue=ce??V??180,me=ke.useMemo(()=>Br(j,w,k),[j,w,k]),[ye,le]=ke.useState(null),[Ce,re]=ke.useState(""),[q,ie]=ke.useState(""),[T,oe]=ke.useState(null),[G,Se]=ke.useState(null),[ve,je]=ke.useState(null),we=ke.useRef(null),ze=ke.useRef(null),Pe=ke.useRef(null),[Be,Ae]=ke.useState(!1);an.useImperativeHandle(t,()=>X);function Ze(J,pe=G){const be=J.read();J.overview(pe)&&(Pe.current||(Pe.current=be),Ae(!0))}function We(J){return!Pe.current||!J?.move(Pe.current)?!1:(Pe.current=null,Ae(!1),!0)}ke.useEffect(()=>{if(!(!Be||c||u||!G?.data))return Sr(window,()=>a.current?.review,We)},[a,Be,c,u,G?.data]);const R=()=>a.current?.review,ne=jo.address||!!n,_=()=>{M.current?.abort(),we.current?.abort(),we.current=null,ie("")};function K(){We(R()),_(),Se(null),je(null),R()?.site.apply(null)}ke.useEffect(()=>{if(!G?.data)return;const J=a.current?.review?.element;if(!J)return;const pe=()=>{const be=a.current?.review;be?.element===J&&je(be.site.summary())};return J.addEventListener("neo-site-layout",pe),pe(),()=>J.removeEventListener("neo-site-layout",pe)},[a,G?.data]),ke.useEffect(()=>{o.current=K}),ke.useEffect(()=>{u&&We(a.current?.review)},[a,u]),ke.useEffect(()=>()=>{o.current=null,we.current?.abort()},[o]);function H(J){W(),d(J),M.current=ji(J,m,n,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&p(pe)})}function W(){K(),$(null),P(null),p([]),y(null),z(null),C(pt),le(null),re("")}function A(J){W(),P(J),m.province||d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6))}async function F(J,pe){_();const be=new AbortController;we.current=be,ie(J),re("");try{const Ye=await pe(be.signal);be.signal.aborted||Ye()}catch(Ye){be.signal.aborted||re(Ye instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ye.message||"지금은 불러올 수 없습니다.")}finally{we.current===be&&_()}}async function X(J,pe,be,Ye,Te,Oe){r?.();const Ee={...J,bearing:Fn(J.data)??180,season:"now",day:"now",offset:pt,weather:"clear"},ct=await wi(R,Te,un=>un.site.apply(mn(Ee)));if(Te.aborted||!ct)return;const{pin:fn,regional:jn}=Ee;(Ee.data?.extra?.length||Ee.data?.places?.length&&ko(Ee,...ct.dimensions).some(un=>un.kind!=="road"&&un.distance<100))&&Ze(ct,Ee),Oe&&e?.(Oe),v(be),$(null),C(pt),d(be.province?Ye:pe||fn.latitude.toFixed(6)+", "+fn.longitude.toFixed(6)),P({...fn,addressPin:Ee.addressPin,regional:jn,osm:Ee.osm,officialAddress:Ee.officialAddress}),se(!jn),y(Ee.data),z(Ee.terrain),le(Ee.forecast),Se(Ee),je(ct.site.summary()),f(ct.light()),re(jn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ee.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ee.data?!Ee.detail&&!Ee.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ee(){if(W(),v(Yn),d(""),!navigator.geolocation)return re("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");F("위치 확인 중",async()=>{const J=await new Promise((Ye,Te)=>navigator.geolocation.getCurrentPosition(Ye,()=>Te(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=Aa(J.coords.latitude+", "+J.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const be=Ui(pe,J.coords.accuracy);return()=>{be.exact?(P(be),d(pe.latitude+", "+pe.longitude)):p([be]),re(be.label+" · 지도에서 위치를 확인해 주세요.")}})}function Z(J){const pe=J||h;ze.current?.querySelector('input[type="search"]')?.blur();const be=!m.province&&Aa(pe,{allowCenter:!1});if(be)return A(be);W(),F("주소 찾는 중",async Ye=>{const Te=await Pi(pe,Ye,n,m),[Oe]=Te;if(Te.length===1&&!Oe.confirmPlace&&!Oe.regional&&!Oe.missingRoads?.length&&(Oe.source!=="Esri_KR"||Oe.singleBuilding)){const Ee=await Bo(Oe,Ye,D==="now"&&N==="now"&&L==="clear",!0,!0);return()=>{P(Oe),y(Ee.data),se(!0),z(Ee.terrain),le(Ee.forecast),ae({...Ee,offset:pt,bearing:Fn(Ee.data)??180,season:D,day:N,weather:L})}}return()=>{p(Te),Te.length?Te[0].warning&&!(Te[0].lot&&Te[0].verifyOnMap)?re(Te[0].warning):Te[0].regional&&!b&&re("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):re("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Q(J){oe(null),F("현장 이동 중",async pe=>{const be=await Bo(J,pe,D==="now"&&N==="now"&&L==="clear",!0,!0);return()=>{P(J),se(!0),C(pt),y(be.data),z(be.terrain),le(be.forecast),v(Yn),p([]),d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6)),ae({...be,offset:pt,bearing:V??Fn(be.data)??180,season:D,day:N,weather:L})}})}function he(){F("주변 지도 읽는 중",async J=>{const[pe,be]=await Promise.allSettled([Ji(U,J),Qi(U,{signal:J})]);if(pe.status==="rejected")throw pe.reason;const Ye=pe.value,Te=[];return Bi(Ye)?(be.status==="rejected"&&Te.push("먼 지형은 불러오지 못했습니다."),()=>{y(Ye),z(be.value||null),se(!0),C(pt),w!==pt&&le(null),re(Te.join(" "))}):()=>re(Ye.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const xe=U&&Mi(U,w);function fe(){K(),le(null),F("예보 확인 중",async J=>{const pe=await Da(xe,{signal:J,accepted:!0});return()=>{le(pe),O("now"),B("now")}})}ke.useEffect(()=>{s||_()},[s]);function ge(){if(!U&&(h.trim()||m.province||g.length)){if(!g.length)return Z();const pe=ze.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(U&&!S&&!ye&&!G)return F("선택한 현장 불러오는 중",async pe=>{const be=await Bo(U,pe,U.regional||D==="now"&&N==="now"&&L==="clear",!1,!0);return()=>{y(be.data),se(!U.regional),z(be.terrain),le(be.forecast),ae({...be,osm:be.osm||U.osm,offset:pt,bearing:Fn(be.data,pt,V)??V??180,season:D,day:N,weather:L})}});if(ye&&ye.expiresAt<=Date.now())return le(null),re("예보가 만료되었습니다. 다시 조회해 주세요.");const J={officialAddress:U?.officialAddress||U?.source==="Esri_KR",addressPin:Ca(U),regional:!!U?.regional,osm:U?.osm||U?.source==="OpenStreetMap",pin:xe||{latitude:36.8,longitude:127},bearing:ue,season:D,day:N,weather:L,data:Y?j:null,terrain:Y?k:null,offset:w,forecast:ye};G?.detail&&J.data&&G.data===J.data&&G.offset===J.offset&&G.pin?.latitude===J.pin.latitude&&G.pin?.longitude===J.pin.longitude&&G.forecast===J.forecast&&G.terrain===J.terrain&&G.season===J.season&&G.day===J.day&&G.weather===J.weather&&(J.detail=G.detail),ae(J)}function ae(J){const pe=R();if(!pe)return re("3D 화면을 준비 중입니다.");try{const be=mn(J);pe.site.apply(be),J.data&&(!G?.data||Be&&(J.data!==G.data||J.offset!==G.offset||J.bearing!==G.bearing))&&Ze(pe,J),J.data||We(pe),Se(J),je(pe.site.summary()),f(pe.light()),J.detail&&we.current&&(we.current=null,ie("")),l()}catch{K(),re("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ke.useEffect(()=>{if(!G?.detail||s)return;let J=!1;const pe=Ar(G.detail,()=>a.current?.review?.site,({forecast:be,terrain:Ye,data:Te=G.data,detail:Oe=null})=>{if(J||!a.current?.review)return;const Ee={...G,detail:Oe,forecast:be,terrain:Ye,data:Te};try{a.current.review.site.apply(mn(Ee),!0),Te!==G.data&&(y(Te),je(a.current.review.site.summary())),le(be),z(Ye),Se(Ee),Oe||re(be?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const ct={...G,detail:Oe};a.current.review.site.apply(mn(ct)),Se(ct),re(Oe?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{J=!0,pe()}},[a,G,s]),ke.useEffect(()=>{if(!G)return;const J=new AbortController;let pe=!1;async function be(){if(!(document.hidden||pe||J.signal.aborted)){pe=!0;try{let Te=G;if(G.forecast)try{const Oe=await Da(G.pin,{signal:J.signal,accepted:!0});if(J.signal.aborted)return;(Oe.time!==G.forecast.time||Oe.expiresAt!==G.forecast.expiresAt)&&(Te={...G,forecast:Oe},Se(Te),le(Ee=>Ee===G.forecast?Oe:Ee))}catch{if(J.signal.aborted)return;if(le(null),G.data){const Oe={...G,forecast:null};a.current?.review?.site.apply(mn(Oe)),Se(Oe),re("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else We(a.current?.review),Se(null),a.current?.review?.site.apply(null),re("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Te.day==="now"||Te!==G)&&a.current?.review?.site.apply(mn(Te),!0)}catch{We(a.current?.review),Se(null),re("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Ye=setInterval(be,6e4);return document.addEventListener("visibilitychange",be),()=>{clearInterval(Ye),J.abort(),document.removeEventListener("visibilitychange",be)}},[a,G]);const de=(J,pe,be,Ye)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":J,children:Object.entries(pe).map(([Te,Oe])=>I.jsx("button",{type:"button","aria-pressed":String(be)===Te,onClick:()=>Ye(Te),children:Oe},Te))}),[Me,te]=R()?.dimensions||[],De=ke.useMemo(()=>G?.data?.full&&Me&&te?xs(G.data,G.bearing,G.offset,Me,te):null,[G,Me,te]),Fe=ve?.cutRoads||De?.road,Qe=ve?.omitted||De?.building,Ve=ve?.cutBridges||De?.bridge,Ke=Ve?Fe?"도로·교량":"교량":"도로",et=ke.useMemo(()=>bs(G?.data,G?.addressPin,G?.offset),[G]),He=R()?.bounds(),qe=!!(G&&U&&!u&&!G.regional&&!c&&!q);return ke.useEffect(()=>(za(qe?()=>oe([{...G.pin,label:"현재 현장",addressPin:G.addressPin,osm:G.osm,officialAddress:G.officialAddress}]):null),()=>za(null)),[qe,G]),I.jsxs(I.Fragment,{children:[T&&G&&!c&&I.jsx(ki,{api:a,bearing:G.bearing,points:T,initialIndex:0,onPick:Q,onClose:()=>oe(null)}),G?.data?.places?.length>0&&!u&&He&&R().element.parentElement&&Xo.createPortal(I.jsx(Er,{canvas:R().element,state:G,dimensions:R().dimensions,onWake:()=>R()?.site?.wake?.()}),R().element.parentElement),G&&!c&&He&&R().element.parentElement&&Xo.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":G.bearing,"data-buildings":G.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,He.width-24)+"px"},children:[G.data&&!u&&I.jsx(Ir,{canvas:R().element,action:Be?"내 건물 확대":"주변 조감도",onPress:()=>Be?We(R()):Ze(R())}),I.jsxs(Fr,{canvas:R().element,shown:G,overlap:!!(Fe||Ve||Qe),children:[G.data?.missing||G.data?.truncated||!G.data&&G.emptyMap?I.jsx("span",{className:"ns-risk",children:G.emptyMap?"지도 자료 없음":G.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Fe||Ve||Qe?I.jsx("span",{className:"ns-risk",children:Fe||Ve?Ke+" 겹침 가능 · "+(Qe?"건물 겹침 가능":Ve?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):et?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),R().element.parentElement),s&&I.jsxs("div",{className:"ns-editor",ref:ze,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),G?.data&&!u&&I.jsx("button",{type:"button",onClick:()=>{Be?We(R()):Ze(R()),l()},children:Be?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:ee,children:"내 위치"})]}),I.jsx(Si,{region:m,onChange:J=>{W(),v(J),d("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:zi(m),onKeyDown:J=>{J.key==="Enter"&&!J.nativeEvent.isComposing&&(h.trim()||b)&&!q&&(J.preventDefault(),Z())},onChange:J=>H(J.target.value)}),I.jsx(mi,{label:"주소",disabled:!!q,onText:J=>H(Ci(J))},JSON.stringify([m.province,m.city,m.town,q,h])),!x&&I.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!q,onClick:()=>Z(),children:b?"지도":ne?"검색":"위치 설정"})]}),g.length>0&&I.jsx(Ai,{api:a,bearing:V,openMap:b&&g[0]?.regional,points:g,onPick:A,onDirect:Q,editor:!0,onAlternate:J=>{const pe=m.town&&(!/[읍면]$/.test(m.town)||m.village)?J.number:J.address;d(pe),Z(pe)}}),(m.province||g[0]?.regional||U?.regional)&&I.jsx(ys,{}),g[0]?.source==="OpenStreetMap"&&ho(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:jo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:J=>{const pe=J.target.files[0];pe&&(W(),i(null),F("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const be=JSON.parse(await pe.text());if(!Array.isArray(be)||!be.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(be),re("주소록 "+be.length+"건을 열었습니다.")}}))}})]}),U&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!U.regional&&I.jsx("button",{type:"button",disabled:!!q,onClick:he,children:"주변 지도 보기"}),jo.weather&&I.jsx("button",{type:"button",disabled:!!q,onClick:fe,children:"현재 예보 조회"})]})]}),q&&I.jsx("div",{role:"status",children:q}),Ce&&I.jsx("div",{role:"status",className:"ns-notice",children:Ce}),S&&I.jsxs(I.Fragment,{children:[Me&&te?I.jsx(Lr,{addressPin:Ca(U),data:j,offset:w,setOffset:J=>{_(),le(null),C(J)},bearing:ue,dimensions:[Me,te]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),k&&I.jsxs("small",{children:["약 ",Math.round(k.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:k.source})," · ",k.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:Y,onChange:J=>se(J.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",ce!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ce!=null&&I.jsx("button",{type:"button","aria-pressed":V==null,onClick:()=>$(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((J,pe)=>I.jsx("button",{type:"button","aria-pressed":(ce==null?ue:V)===pe*90,onClick:()=>$(pe*90),children:J},J))]}),me&&I.jsx("small",{className:"ns-street",children:me}),S&&ce==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:J=>$(+J.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),de("계절",{now:"현재",...Dr},D,J=>{B(J),le(null)}),de("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},N,O),I.jsx("b",{children:"날씨"}),de("날씨",uo,ye?"":L,J=>{E(J),le(null)}),ye&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[uo[ye.weather]," · ",ye.temperature," °C · 풍속 ",ye.wind," m/s"]}),I.jsxs("small",{children:[ye.time.replace("T"," ")," 한국 시각부터 ",ye.periodHours,"시간 예보 · 강수량 ",ye.precipitation,"mm"]}),ho(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",U?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Y&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),ve&&G?.data===j&&Y&&G.bearing===ue&&G.offset===w&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",ve.buildings,"개",ve.illustrated?" · 대장 면적 기반 배치 추정 "+ve.illustrated+"개":""," · 겹친 윤곽 ",ve.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",ve.cutRoads,"곳",ve.cutBridges?" · 교량 "+ve.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{W(),v(Yn),i(null),d(""),O("now"),B("now"),E("clear"),f(R()?.light()),l()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!q,onClick:ge,children:"3D에 적용"})]})]})]})}function _r(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,c=1/0,l=-1/0;for(const f of i.points){if(!Number.isFinite(f?.[0])||!Number.isFinite(f?.[1])){a=NaN;break}a=Math.min(a,f[0]),s=Math.max(s,f[0]),c=Math.min(c,f[1]),l=Math.max(l,f[1])}if(!(s-a>=6&&l-c>=6&&s-a<=250&&l-c<=250))continue;const o=Math.hypot(Math.max(a-t,t-s,0),Math.max(c-r,r-l,0));o<130&&n.push({dist:o,box:[(a+s)/2,(c+l)/2,(s-a)/2,(l-c)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const Nr=`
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
`;function Vr(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const c of t)if(!(!c?.points||!(c.width>=4)||c.bridge||c.tunnel||["path","footway","track","cycleway"].includes(c.roadClass)||c.surface&&!["paved","concrete","asphalt"].includes(c.surface)))for(let l=1;l<c.points.length;l++){const[o,f]=c.points[l-1],u=c.points[l][0]-o,h=c.points[l][1]-f,d=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let g=0;g<d;g++){const p=(g+.5)/d,m=Math.floor(o+u*p-r[0]+80),v=Math.floor(r[1]-f-h*p+80);if(m<0||m>=160||v<0||v>=160)continue;const b=4*(160*v+m),x=e[b],M=e[b+1],k=e[b+2];e[b+3]!==255||M<55||M>175||Math.max(x,M,k)-Math.min(x,M,k)>36||n.set(b,[M-x,M-k])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(c=>i.map(l=>l[c]).sort((l,o)=>l-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([c,l])=>Math.abs(c-a)<=7&&Math.abs(l-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Tr(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:c,south:l}=e;return i.drawImage(e.texture.image,a-r[0]+80,r[1]-s+80,c-a,s-l),Vr(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function Wr(e,t){const r=[];for(const i of e||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const c=s[0]-a[0],l=s[1]-a[1];Math.hypot(c,l)<2||r.push([a[0],a[1],c,l])}const n=([i,a,s,c])=>Math.hypot(i+s/2-t[0],a+c/2-t[1]);return r.sort((i,a)=>n(i)-n(a)).slice(0,8)}function Or(e,t,r,n){if(!(n>0))return[];const i=e.filter(c=>c.jimok==="과"&&c.points?.length>=3).map(c=>({a:c,d:Xe(c,t,!0)})).filter(c=>c.d<r*r).sort((c,l)=>c.d-l.d),a=[];let s=3200;for(const{a:c}of i){const[l,o]=js(c.points),f=Math.hypot(l,o),u=l/f,h=o/f,d=([y,w])=>y*u+w*h,g=([y,w])=>w*u-y*h,p=y=>{const w=c.points.map(y),C=Math.min(...w),U=Math.max(...w);return[(C+U)/2,(U-C)/2]},[m,v]=p(d),[b,x]=p(g),M=Math.max(1.3-v,d(t)-m-r),k=Math.min(v-1.3,d(t)-m+r),z=Math.max(1.3-x,g(t)-b-r),S=Math.min(x-1.3,g(t)-b+r);for(let y=Math.ceil(M/5);y<=k/5&&s>0;y++)for(let w=Math.ceil(z/4);w<=S/4&&s>0;w++,s--){const C=[u*(m+y*5)-h*(b+w*4),h*(m+y*5)+u*(b+w*4)],U=Math.hypot(C[0]-t[0],C[1]-t[1]);if(U>r)continue;const P=Yo(c.points,C,!0);!P.inside||P.min<1.69||c.holes?.some(j=>{const D=Yo(j,C,!0);return D.inside||D.min<1.69})||a.push({p:C,d:U})}if(!s)break}return a.sort((c,l)=>c.d-l.d).slice(0,n*5).map(c=>c.p)}const Ds=14,Vt=34,po=135,bn=1.24,Fs=e=>e/2+(e<=6?2.1:4.6);function Jo(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Vt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=Vt-2;s++){const c=s/Vt,l=r(e.en.map((o,f)=>o+(t.en[f]-o)*c),1.14);if(!l||e.top+(t.top-e.top)*c-2.48*c*(1-c)-l.y<5)return}const a=new ot(0,1,0);for(let s=0;s<e.studs.length;s++){const c=e.studs[s],l=t.studs[s];let o=new ot(c[0],e.top,c[2]);for(let f=1;f<=i;f++){const u=f/i,h=new ot(c[0]+(l[0]-c[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),c[2]+(l[2]-c[2])*u),d=h.clone().sub(o),g=d.length(),p=new Li().setFromUnitVectors(a,d.normalize()),m=h.clone().lerp(o,.5);n.push([m.x,m.y,m.z,.032,g,.032,0,2698545,!1,p]),o=h}}return!0}const In=(e,t)=>e[0]-t[0]||e[1]-t[1],Et=e=>e[0]+","+e[1],Gr=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},Hr=Math.tan(Math.PI/8);function Qo(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1],c=n*a+i*s;return c>0&&Math.abs(n*s-i*a)<=c*Hr}const qr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function ea(e){return Is(e)}const Xr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Yr(e,t){return!Xr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function $r(e){if(e.roads.length<2)return e;const t=new Map;if(Is(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const a=new Set,s=[];for(const c of i){const l=t.get(c);l?a.has(l)||(a.add(l),s.push(l)):s.push(c)}return s}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function Is(e,t,r){const n=[],i=new Map;for(const l of e){if(!l?.points?.length||!l.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of l.points){const h=o.at(-1);(!h||In(h,u))&&o.push(u)}if(o.length<2)continue;const f={...l,points:o,sourceRoad:l};n.push(f);for(const u of[0,o.length-1]){const h=Et(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:f,i:u})}}for(const{points:l}of n)for(let o=1;o<l.length-1;o++)i.delete(Et(l[o]));if(r&&r.length>e.length){const l=new Set(e);for(const o of r)if(!l.has(o))for(const f of o.points)i.get(Et(f))?.some(u=>u.row.bridge)&&i.delete(Et(f))}const a=new Map;for(const l of i.values()){if(l.length!==2)continue;const[o,f]=l;if(o.row===f.row||!qr(o.row,f.row)||t&&!Yr(o.row,f.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];Qo(u(o),o.row.points[o.i],u(f))&&a.set(Et(o.row.points[o.i]),l)}const s=new Set,c=[];for(const l of n){if(s.has(l))continue;const o=a.has(Et(l.points[0]));if(o&&a.has(Et(l.points.at(-1)))||t&&!o&&!a.has(Et(l.points.at(-1))))continue;const f=[];let u=l,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),f.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const v of p){const b=d.at(-1),x=d.at(-2);b&&!In(b,v)||(x&&Gr(x,b,v)&&Math.hypot(v[0]-x[0],v[1]-x[1])<2e3&&d.pop(),d.push(v))}const m=a.get(Et(p.at(-1)))?.find(v=>v.row!==u);u=m?.row,h=!!m?.i}In(d[0],d.at(-1))>0&&d.reverse();const g={...l.sourceRoad,points:d};if(t){if(f.length>1)for(const p of f)t.set(p,g)}else c.push(g)}if(!t){for(const l of n)s.has(l)||c.push(l.sourceRoad);return c.sort((l,o)=>In(l.points[0],o.points[0])||In(l.points.at(-1),o.points.at(-1))||l.width-o.width)}}function Kr(e){if(!e.some(i=>i[8]))return new Ko;const t=new Ko(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const a=r.getX(i),s=r.getZ(i),c=Math.max(Math.abs(a),Math.abs(s));if(!c)continue;const l=Math.hypot(a,s);r.setX(i,c*a/l),r.setZ(i,c*s/l),n.getY(i)||n.setXYZ(i,a/l,0,s/l)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function Rs(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,a=Math.min(t.half,r.r*.88)*Math.abs(i),s=e.get(r.line)||[];for(const c of[-1,1]){const l=n+c*r.r/i,o=Math.min(1.5,.38*r.r);l<-o||l>t.length+o||s.push({c:t,side:c,at:l,half:a})}s.length&&e.set(r.line,s)}function Zr(e,t,r,n){if(!t?.length)return[];const{a:i,b:a,normalA:s,normalB:c,side:l,width:o}=e,f=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(x,M=f)=>x.map((k,z)=>k-l*(o/2+.15)*M[z]),h=u(i,s),d=u(a,c),[g,p]=r(h),[m,v]=r(d),b=[];for(const x of t){if(x.side!==l)continue;const{c:M,at:k,half:z}=x,S=(m-g)*M.dz-(v-p)*M.dx;if(Math.abs(S)<.76*Math.hypot(m-g,v-p)||Math.abs(S)<.01)continue;const y=((M.x-g)*M.dz-(M.z-p)*M.dx)/S,w=(g-M.x+(m-g)*y)*M.dx+(p-M.z+(v-p)*y)*M.dz;if(Math.abs(w-k)>1.6)continue;const C=y*n,U=z*n/Math.abs(S);if(C+U+1.2<0||C-U-1.2>n)continue;const P=h.map((B,N)=>B+(d[N]-B)*y),j=(d[0]-h[0])/n,D=(d[1]-h[1])/n;b.push({lo:C-U,hi:C+U,point:P,tx:j,tz:D})}return b}function Jr(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:a,tx:s,tz:c})=>{if(t<=n-1.2||t>=i+1.2)return!1;const l=Math.hypot(s,c);for(let o=1;o<e.points.length;o++){const[f,u]=e.points[o-1],h=e.points[o][0]-f,d=e.points[o][1]-u,g=h*c-d*s;if(!g||Math.abs(g)<.5*l*Math.hypot(h,d))continue;const p=((a[0]-f)*c-(a[1]-u)*s)/g;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const m=((a[0]-f)*d-(a[1]-u)*h)/g;if(Math.abs(m)<=(i-n)/2)return!0}return!1})}function Qr(e,t){const r=[];for(const{lo:i,hi:a}of e)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<t-.001&&r.push(s);function n(i){let a=0;for(const{lo:s,hi:c}of e)a=Math.max(a,1-Math.max(s-i,i-c,0)/1.2);return a}return{rows:r,depth:n}}const Ue=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),el=new Set(["school","university","kindergarten","college"]),tl=new Set(["civic","government","public","hospital","train_station"]),nl=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Es=new Set(["greenhouse","glasshouse"]),Ls=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),_s=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Ns=new Set(["retail","supermarket","commercial","office","hotel"]),ta=new Set(["factory","industrial","manufacture"]),na=new Set(["warehouse","hangar","shed"]);function Vs(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(zt(e))/2,span:t}}function Ts(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,a=0,s=0,c=e.shops?.length||0,l=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:g,span:p}=Vs(h?.points),m=Number(h?.height)||0,v=Number(h?.floors||h?.levels||h?.housingFloors)||0,b=r.length>0&&Array.isArray(h?.points)&&h.points.length>0&&r.some(x=>Xe(x,h.points[0],!0)===0);(m>=16||v>=5)&&l++,h?.industrial===!0||ta.has(d)||na.has(d)||!h?.residential&&(b||!d&&v<=3&&(!m||m<=15)&&(p>=20&&g>=240||(v===1||!v&&m>0&&m<=9.5)&&p>=18&&g>=200))&&h?.industrial!==!1?(n++,i+=g,o+=g):Es.has(d)||Ls.has(d)?(a++,o+=g):_s.has(d)||h?.residential&&v>0&&v<=3?(s++,o+=g):Ns.has(d)?(c++,o+=g):(h?.residential||d==="apartments")&&(o+=g)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&n>=1||n>=3&&(n>=(s+c)*.35||i>=o*.4)||n>=2&&i>=1400&&c<=3&&l<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&s>=1)&&l<=2&&c<4?"rural":t.length>=3||c>0||l>0?"urban":null}function Ws(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([s,c],[l,o])=>[s+l/n.length,c+o/n.length],[0,0]);if(!r.some(s=>Xe(s,i,!0)===0&&n.every(([c,l])=>Xe(s,[.8*c+.2*i[0],.8*l+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:c}=Vs(n),l=c/s;if(s>=22&&l>=4&&l<=10&&s>=3.5*l&&n.every(([o,f],u)=>{const[h,d]=n[(u+1)%4],[g,p]=n[(u+3)%4];return Math.abs((h-o)*(g-o)+(d-f)*(p-f))<.06*c}))return Ue.greenhouse}return Ue.barn}function ol(e,t,{kind:r,levels:n,hall:i,district:a,area:s=0,span:c=0,inIndustrialZone:l=!1,crops:o}={}){const f=Ue,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return f.apartment;if(Es.has(u))return f.greenhouse;if(Ls.has(u))return f.barn;if(nl.has(u))return f.religious;if(el.has(u))return f.school;if(tl.has(u))return f.civic;if(e.industrial===!0)return na.has(u)?f.warehouse:ta.has(u)?f.factory:i>=32&&n===1?f.warehouse:f.factory;if(u==="apartments")return f.apartment;if(_s.has(u))return f.house;if(u==="office"||u==="hotel")return n<=4?f.shop:f.other;if(Ns.has(u))return f.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return f.other;if(e.residential)return n>=5||t>=16?f.apartment:f.house;if(!l&&n===1){const h=Ws(e,t,o);if(h)return h}if(e.industrial!==!1){if(na.has(u))return f.warehouse;if(ta.has(u))return f.factory;if(i>0&&n===1)return i>=32?f.warehouse:f.factory}return e.size?f.other:(l||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(c>=30||s>=420)&&n===1?f.warehouse:f.factory:a==="rural"?n===1&&c>=17&&s>=150&&e.industrial!==!1?f.warehouse:n<=2&&t<=9?f.house:n<=4?f.shop:f.other:a==="urban"?n<=8&&t<=30?f.shop:f.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?f.shop:f.other}const Os=new Set(["primary","secondary","tertiary"]),Gs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),al=new Set(["asphalt","paved"]),sl=new Set(["driveway","parking_aisle","alley"]),il=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),mo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_n=e=>e!=null&&!["no","false","0"].includes(String(e));function rl(e){return e.frontage===!1?!1:(Os.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_n(e.bridge)&&!_n(e.tunnel)&&!e.tracktype&&!_n(e.ramp)&&!_n(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Gs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function oa(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function Do(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?oa(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&oa(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function ll(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(mo))continue;let a=0,s=0;for(const[o,f]of i)a+=o,s+=f;const c=Number(n.floors??n.levels??n.housingFloors)||0,l=il.has(n.building)||c>=3||Number(n.height)>=9;t.push([a/i.length,s/i.length,l])}return t}function cl(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))mo(r?.point)&&t.push(r.point);return t}function fl({a:e,dx:t,dy:r,length:n},i,a){let s=0,c=0;for(const[l,o,f]of i){const u=l-e[0],h=o-e[1],d=u*t+h*r;if(d>=-30&&d<=n+30&&Math.abs(t*h-r*u)<=60){if(++s>=3)return!0;f&&c++}}return!!(s>=2&&(c>=1||a.some(([l,o])=>{const f=l-e[0],u=o-e[1],h=f*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*f)<=48})))}function ul({line:e,a:t,dx:r,dy:n,length:i},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||sl.has(e.service)||e.surface&&!al.has(e.surface)||a.length<6)return!1;let c=0,l=0,o=0;for(const[f,u,h]of a){const d=f-t[0],g=u-t[1],p=d*r+g*n,m=Math.abs(r*g-n*d);p>=-25&&p<=i+25&&m<=55&&(c++,h&&o++,p>=-18&&p<=i+18&&m<=36&&l++)}return!!(a.length>=10&&c>=6&&l>=3||c>=4&&l>=2&&(o>=2||s.some(([f,u])=>{const h=f-t[0],d=u-t[1],g=h*r+d*n;return g>=-25&&g<=i+25&&Math.abs(r*d-n*h)<=45})))}function hl(e,t){const{line:r,a:n,dx:i,dy:a,length:s}=e;let c=0,l;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const f=o.a[0]-n[0],u=o.a[1]-n[1],h=f*i+u*a,d=h+o.length*(o.dx*i+o.dy*a),g=Math.max(0,Math.min(h,d)),p=Math.min(s,Math.max(h,d));if(p<=g)continue;const m=p-g<Math.min(4,.6*s,.6*o.length);if(m&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const v=((g+p)*.5-h)/(d-h),b=i*u-a*f+v*o.length*(i*o.dy-a*o.dx),x=(r.width+o.line.width)*.5;if(Math.abs(b)<x*.55||Math.abs(b)>x+10)continue;const M=b>0?1:2;if(m){const k=l;if(l={q:o,side:M,span:p-g},!k||k.side!==M||k.q.line!==o.line||k.q.index+1!==o.index||k.q.dx*o.dx+k.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||k.span+p-g<s-1e-8)continue}c|=M}return c}function dl(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function pl(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=ll(t),n=cl(e.shops),i=Ts(e)==="urban",a=[],s=[];let c=2048;const l=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!rl(u)||!Array.isArray(u.points))continue;const h=Do(u,1),d=Do(u,-1),g=h!==null||d!==null;(h||d?l:o).push({line:u,explicit:g})}for(const{line:u,explicit:h}of l.concat(o).slice(0,130)){const d=_n(u.oneway)||u.paintFlow==="one-way";for(let g=1;g<u.points.length&&c>0&&a.length<768;g++,c--){const p=u.points[g-1],m=u.points[g];if(!mo(p)||!mo(m))continue;const v=m[0]-p[0],b=m[1]-p[1],x=Math.hypot(v,b);x>=.05&&a.push({line:u,explicit:h,oneway:d,index:g,a:p,b:m,dx:v/x,dy:b/x,length:x})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const f=new Map;for(const u of a){const{line:h,a:d,b:g,dx:p,dy:m,explicit:v}=u,b=h.lanes>=4&&h.width>=10&&(Gs.has(h.surface)||!h.surface&&i),x=Os.has(h.roadClass)&&h.width>=5&&(b||fl(u,r,n)),M=i&&ul(u,r,n);if(!v&&!x&&!M)continue;const k=hl(u,a),z=h.width>=10||h.lanes>=4?2.4:!v&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(k&(S>0?1:2)||Do(h,S)===!1)continue;const y=oa(h,S)??z,w=S*(h.width*.5+y*.5+.15),C=([j,D])=>[j-m*w,D+p*w],U={a:C(d),b:C(g),width:y,owner:h,side:S},P=f.get(S);if(P?.line===h&&dl(P,{...u,edge:U},w),f.set(S,{...u,edge:U}),s.push(U),s.length===384)return s}}return s}const Ea=e=>Number.isFinite(e)&&Math.abs(e)<=St+.01,ml=e=>Array.isArray(e)&&e.length===2&&Ea(e[0])&&Ea(e[1]),ba=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(ml),Fo=e=>ba(e,3)&&Math.abs(zt(e))>2,Io=(e,t)=>Array.isArray(e)?e.slice(0,t):[],go=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),aa=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function gl({latitude:e,longitude:t}={}){const r=[[0,-St],[0,St],[1,-St],[1,St]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(t+180)*i/360,c=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(s)-s)*a],[1,(c-Math.round(c))*a])}return(n,i)=>r.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function lo(e,t,r,n){const i=go(t,r);if(i<2)return!1;const a=(r[0]-t[0])/i,s=(r[1]-t[1])/i,c=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,l=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=c(e.a),f=c(e.b);return Math.min(o,f)>=-1.5&&Math.max(o,f)<=i+1.5&&Math.abs(o-f)>=.96*go(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=n}function vl(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const c=aa(s.a,s.b,.5);for(const l of r){const o=l.points;if(a-=o.length,a<0)return;if(l.holes?.length||!o.some((h,d)=>{const g=o[(d+1)%o.length];return!n(h,g)&&lo(s,h,g,8)}))continue;const f=Xe(l,c,!0);if(f<.25||f>64)continue;i.every(h=>!ba(h?.points,2)||(a-=h.points.length,a<0)?!1:Xe(h,c,!1)>(Math.sqrt(f)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function xl(e){const t=[],r=gl(e?.origin||{}),n=new Set;let i=1600;function a(o,f,u,h=!1,d,g=!1,p=!1){const m=go(o,f);if(m<.5||m>i||t.length>=160||r(o,f))return;const v=[o,f].map(b=>b.map(x=>Math.round(x*10)).join(",")).sort().join("/");n.has(v)||(n.add(v),i-=m,t.push({a:o.slice(),b:f.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&g?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of Io(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!ba(o.points,2)))for(let f=1;f<o.points.length;f++){if(o.inferred){const u=o.points[f-1],h=o.points[f];if(r(u,h)||t.some(d=>lo(d,u,h,1.6)||lo({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[f-1],o.points[f],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=Io(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Fo(o.points))return!1;const f=o.housingFloors??o.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(zt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return vl(e,t,s,r),t;const c=t.filter(o=>["wall","fence"].includes(o.kind));let l=5e5;for(const o of Io(e.estates,20)){if(!Fo(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:f,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Fo))continue;const h=u.reduce((g,p)=>g+p.length,f.length),d=g=>(l-=h,l>=0&&Xe(o,g,!0)===0);if(!s.some(g=>g.points.every(d))){if(l<0)break;continue}for(let g=0;g<f.length;g++){const p=f[g],m=f[(g+1)%f.length],v=go(p,m);if(r(p,m))continue;for(const y of c)!y.residential&&lo(y,p,m,1.5)&&(y.residential=!0);if(v<6||t.length>=160||i<.5)continue;const b=(m[0]-p[0])/v,x=(m[1]-p[1])/v,M=y=>(y[0]-p[0])*b+(y[1]-p[1])*x,k=y=>Math.abs((y[0]-p[0])*x-(y[1]-p[1])*b)<1.5;if(t.some(y=>k(y.a)&&k(y.b)&&Math.min(M(y.a),M(y.b))<v&&Math.max(M(y.a),M(y.b))>0))continue;const z=Math.ceil(v/32),S=Math.min(3,v*.2)/v;for(let y=0;y<z&&(a(aa(p,m,y/z+S),aa(p,m,(y+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));y++);}}return t}const bl=new Set(["primary","secondary","tertiary","trunk","minor","service"]),La=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),_a=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function yl(e,t,r,n,i,a){const s=a*a;for(const c of e){const l=c.b[0]-c.a[0],o=c.b[1]-c.a[1],f=Math.hypot(l,o);if(f<.4||Math.abs((l*n+o*i)/f)<.85)continue;const u=Math.max(0,Math.min(1,((t-c.a[0])*l+(r-c.a[1])*o)/(f*f))),h=c.a[0]+l*u-t,d=c.a[1]+o*u-r;if(h*h+d*d<=s)return!0}return!1}function wl(e,t,r,n,i){for(const a of e){if(a.owner!==t||a.side!==r)continue;const s=a.b[0]-a.a[0],c=a.b[1]-a.a[1],l=s*s+c*c;if(l<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*c)/l;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function Ml(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const c of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!c||c.bridge||c.tunnel||!bl.has(c.roadClass)||La.has(c.highway)||La.has(c.subclass))continue;const l=Number(c.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(c.points)||c.points.length<2)continue;const o=l*.5;for(let f=1;f<c.points.length&&a.length<96&&s>=4;f++){const u=c.points[f-1],h=c.points[f];if(!_a(u)||!_a(h))continue;const d=h[0]-u[0],g=h[1]-u[1],p=Math.hypot(d,g);if(p<3.5)continue;const m=d/p,v=g/p,b=Math.max(1,Math.ceil(p/6));for(const x of[1,-1]){const M=-v*x,k=m*x,z=[];for(let S=0;S<b;S++){const y=S/b,w=(S+1)/b,C=(y+w)*.5,U=u[0]+d*C,P=u[1]+g*C;if(Math.max(Math.abs(U),Math.abs(P))>St-4)continue;const j=wl(r,c,x,U,P),D=i(U+M*o,P+k*o),B=i(U+M*(o+j+4.5),P+k*(o+j+4.5)),N=i(U+M*(o+j+9),P+k*(o+j+9));if(![D,B,N].every(Number.isFinite))continue;const O=N-D,L=B-D;let E=null,V=0,$=0;if(O>=2&&L>=.65?(E="retaining",V=o+(j>0?j+.42:.52),$=Math.min(4.2,Math.max(2,Math.round(O*10)/10))):O<=-2&&L<=-.65&&j===0&&(E="guardrail",V=o+.36,$=.83),!E)continue;const Y=U+M*V,se=P+k*V;if(yl(n,Y,se,m,v,2.4))continue;const ce=z[z.length-1];ce&&ce.kind===E&&Math.abs(ce.offsetDist-V)<.35&&Math.abs(ce.t1-y)<1e-6?(ce.t1=w,ce.height=Math.max(ce.height,$)):z.push({t0:y,t1:w,kind:E,offsetDist:V,height:$})}for(const S of z){if(a.length>=96||s<4)break;const y=(S.t1-S.t0)*p;if(y<4)continue;const w=Math.min(y,s),C=S.t0+w/p,U=[u[0]+d*S.t0+M*S.offsetDist,u[1]+g*S.t0+k*S.offsetDist],P=[u[0]+d*C+M*S.offsetDist,u[1]+g*C+k*S.offsetDist];s-=w,a.push({a:U,b:P,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:c})}}}}return a}function Hs(e,t,r,n,i=[0,0],a,s=null,c=null){const l=pl(e),o=xl(e),f=[],u=s?Ml(e,s,l,o):[];if(!l.length&&!o.length&&!u.length&&!(c&&e.walkFronts?.length))return f;const h=(w,C)=>w&&w[0]*w[0]+w[1]*w[1]>4/3?Math.hypot(...w)*(C/2+.15):0,d=l.reduce((w,C)=>Math.max(w,C.width*.5+.75,h(C.normalA,C.width),h(C.normalB,C.width)),2),g=new Map,p=w=>Math.floor(w/14),m=e.full||e;let v=42e3,b=12e5;function x(w,C,U=!1,P=!1,j=!1,D=!1){const B=w.points;if(!B?.length)return;let N=1/0,O=1/0,L=-1/0,E=-1/0;for(const[Y,se]of B)N=Math.min(N,Y),L=Math.max(L,Y),O=Math.min(O,se),E=Math.max(E,se);const V=C+d,$={row:w,r:C,closed:U,gate:P,building:j,road:D,cost:B.length+(w.holes||[]).reduce((Y,se)=>Y+se.length,0)};for(let Y=p(N-V);Y<=p(L+V);Y++)for(let se=p(O-V);se<=p(E+V);se++){if(--v<0)return;const ce=Y*100+se;g.has(ce)||g.set(ce,[]),g.get(ce).push($)}}for(const w of m.roads||[])w.bridge||x(w,Math.min(20,w.width/2||2.5)+.33,!1,!1,!1,!0);for(const w of m.buildings||[])x(w,.32,!0,!1,!0);for(const w of e.extra||[])x(w,.32,!0,!1,!0);for(const w of m.land||[])["water","beach"].includes(w.kind)&&x(w,.3,!0);for(const w of e.gates||[])x({points:[w]},2.5,!1,!0);const M=new Set;for(const w of e.roads||[])!w.bridge&&Xe(w,i,!1)<(w.width/2)**2&&M.add(w);const k=(w,C,U,P,j,D=!1,B="walk",N=C)=>{const[O,L]=t(w);if(Math.max(Math.abs(w[0]),Math.abs(w[1]))+C>St||ma(e,w)||!M.has(U)&&Math.abs(O)<r/2+C+1&&Math.abs(L)<n/2+C+1)return!1;const E=B==="guardrail"||B==="retaining";for(const{row:V,r:$,closed:Y,gate:se,building:ce,road:ue,cost:me}of g.get(p(w[0])*100+p(w[1]))||[]){if(V===U||se&&B==="walk"||D&&ce)continue;if((b-=me)<0)return!1;const ye=se?(V.points[0][0]-w[0])**2+(V.points[0][1]-w[1])**2:Xe(V,w,Y),le=E&&ue?Math.max(.5,$-.33+N+.08):$+C;if(ye<le*le&&!(j.length&&Jr(V,P,j)))return!1}return!0},z=(w,C,U,P,j,D,B,N)=>{if(k(w,C,D,B,N))return U;if(!k(w,C,D,B,N,!0))return 0;const O=w[0]-P*(U*.5+.15),L=w[1]-j*(U*.5+.15),E=(g.get(p(w[0])*100+p(w[1]))||[]).filter($=>$.building);for(const $ of E)if((b-=$.cost)<0||Xe($.row,[O,L],!0)<.22*.22)return 0;const V=[U,1.5,1.15,.85].filter(($,Y,se)=>$<=U&&(Y===0||se[Y-1]-$>.05));e:for(const $ of V){const Y=($+.15)*.5,se=O+P*Y,ce=L+j*Y;for(const ue of E){if((b-=ue.cost)<0)return 0;if(Xe(ue.row,[se,ce],!0)<(Y+.12)**2)continue e}return $}return 0};let S=9e3;function y(w){const{a:C,b:U,owner:P,kind:j="walk",residential:D,side:B,normalA:N,normalB:O}=w,L=w.width??(j==="hedge"?.76:D?.5:.24),E=U[0]-C[0],V=U[1]-C[1],$=Math.hypot(E,V);if(!($>.05))return;const Y=Math.ceil($/1.25),se=oe=>[C[0]+E*oe/Y,C[1]+V*oe/Y],ce=j==="walk"?-V/$*(B||1):0,ue=j==="walk"?E/$*(B||1):0,me=j==="walk"&&P?Zr(w,a?.get(P),t,$):[],ye=Math.hypot(L/2,$/(2*Y)),le=h(N,L),Ce=h(O,L),re=le&&!k(C,le,P,0,me,!1,j,L/2),q=Ce&&!k(U,Ce,P,$,me,!1,j,L/2);let ie=-1,T=L;for(let oe=0;oe<=Y;oe++){if(--S<0||b<0||v<0||f.length>=420)return;const Se=oe<Y&&!(oe===0&&re)&&!(oe===Y-1&&q)?j==="walk"?z(se(oe+.5),ye,L,ce,ue,P,(oe+.5)*$/Y,me):k(se(oe+.5),ye,P,(oe+.5)*$/Y,me,!1,j,L/2)?L:0:0;if(Se>0)ie<0?(ie=oe,T=Se):Se<T&&(T=Se);else if(ie>=0){if((oe-ie)*$/Y>=Math.min($,j==="retaining"?4.8:j==="guardrail"?3.2:j==="walk"?1.6:.8)){const ve={a:se(ie),b:se(oe),kind:j,width:L,...w.height!=null?{height:w.height}:{},...w.agri?{agri:!0}:{},...w.stone?{stone:!0}:{},residential:D,side:B,dropA:ie>0,dropB:oe<Y,...j==="walk"&&T<L-1e-6?{backLimit:T-L*.5}:{},normalA:ie===0?N:null,normalB:oe===Y?O:null},je=ie*$/Y;if(me.length&&(ve.bands=me.filter(we=>we.hi+1.2>je&&we.lo-1.2<oe*$/Y).map(we=>({lo:we.lo-je,hi:we.hi-je}))),j==="walk"&&(ve.normalA||ve.normalB)){const we=Ae=>Ae?(E*Ae[0]+V*Ae[1])/$:0,ze=B*(we(ve.normalB)-we(ve.normalA)),Pe=(oe-ie)*$/Y,Be=ve.backLimit??L/2;Pe+Math.min((-L/2-.15)*ze,Be*ze)>.001?f.push(ve):ze<0&&ve.dropA!==ve.dropB&&!ve.bands?.length&&(ve.backLimit=Math.min(Be,(Pe-.02)/-ze),f.push(ve))}else f.push(ve)}ie=-1,T=L}}}for(const w of l)y(w);for(const{a:w,b:C,width:U}of f)x({points:[w,C]},U/2);for(const w of o)y(w);for(const w of u)y(w);if(c&&e.walkFronts?.length){const w=f.length;for(const C of f)C.kind!=="walk"&&x({points:[C.a,C.b]},C.width/2+.25);for(const C of e.walkFronts)y(C);for(const C of f.splice(w))Math.hypot(C.a[0]-C.b[0],C.a[1]-C.b[1])>=2&&c.push(C)}return f}const Ro=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Na(e,t){const r=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let c=0;for(let l=1;l<a.points.length;l++){const[o,f]=a.points[l-1],[u,h]=a.points[l],d=Math.hypot(u-o,h-f);d<.01||(r.push({line:a,x:o,z:f,u,v:h,start:c,length:d,r:s,dx:(u-o)/d,dz:(h-f)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(f,h)-s,high:Math.max(f,h)+s}),c+=d)}}function i(a,s,c,l,o){const f=a.r>=Ro(a.line);if(!f&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(c.r+a.r*o+.55)/l,d=Math.min(18,h);let g=u-d,p=u+d;if(t&&a.r>=1.5){const v=t.get(a.line)||[];v.push([g,p]),t.set(a.line,v)}if(!f)return;const m=n.get(a.line)||[];if(h>18){let v=Math.max(-s,-h),b=Math.min(a.length-s,h);const x=a.dx*c.dx+a.dz*c.dz;if(Math.abs(x)>1e-8){const M=(a.x+s*a.dx-c.x)*c.dx+(a.z+s*a.dz-c.z)*c.dz,k=a.r*l+.55,z=(-k-M)/x,S=(c.length+k-M)/x,y=(-.55-M)*x,w=(c.length+.55-M)*x,C=(c.r+.55)*l;v=Math.max(v,Math.min(z,S),Math.min(y,w)-C),b=Math.min(b,Math.max(z,S),Math.max(y,w)+C)}b>v&&(g=Math.min(g,a.start+s+v),p=Math.max(p,a.start+s+b))}m.push([g,p]),n.set(a.line,m)}r.sort((a,s)=>a.left-s.left);for(let a=0;a<r.length;a++){const s=r[a];for(let c=a+1;c<r.length&&r[c].left<=s.right;c++){const l=r[c];if(s.line===l.line||s.high<l.low||s.low>l.high||s.r<Ro(s.line)&&l.r<Ro(l.line)&&!t||s.line.bridge===!0!=(l.line.bridge===!0))continue;const o=s.dx*l.dz-s.dz*l.dx,f=Math.abs(o);if(f<.14)continue;const u=l.x-s.x,h=l.z-s.z,d=(u*l.dz-h*l.dx)/o,g=(u*s.dz-h*s.dx)/o,p=l.r+(s.line.roadClass&&l.line.roadClass?1.2:0),m=s.r+(s.line.roadClass&&l.line.roadClass?1.2:0);if(d<-p||d>s.length+p||g<-m||g>l.length+m)continue;const v=Math.abs(s.dx*l.dx+s.dz*l.dz);i(s,d,l,f,v),i(l,g,s,f,v)}}for(const a of n.values())a.sort((s,c)=>s[0]-c[0]);return n}const sa=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),kl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Sl(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||sa.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let c=1;c<a.points.length;c++){const[l,o]=a.points[c-1],[f,u]=a.points[c],h=Math.hypot(f-l,u-o);h<.05||r.push({line:a,x:l,y:o,dx:(f-l)/h,dy:(u-o)/h,len:h,r:s})}}if(!r.length)return e;let n=!1;const i=e.map(a=>{const s=a?.points,c=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||sa.has(a.roadClass)||!(c>=1.25)||!Array.isArray(s)||s.length<2)return a;let l=null;for(const f of[0,s.length-1]){const u=s[f],h=s[f===0?1:f-1],d=u[0]-h[0],g=u[1]-h[1],p=Math.hypot(d,g);if(p<.05)continue;const m=d/p,v=g/p;let b=!1,x=null,M=1/0;for(const k of r){if(k.line===a)continue;const z=Math.max(0,Math.min(k.len,(u[0]-k.x)*k.dx+(u[1]-k.y)*k.dy)),S=k.x+k.dx*z,y=k.y+k.dy*z,w=Math.hypot(S-u[0],y-u[1]);if(w<=.05){b=!0;break}if(w>k.r+1.8)continue;const C=m*k.dy-v*k.dx;if(Math.abs(C)<.24)continue;const P=k.x-u[0],j=k.y-u[1],D=(P*k.dy-j*k.dx)/C,B=(P*v-j*m)/C,N=k.r+Math.max(2.4,c*.8);if(D<=0||D>N||B<-.8||B>k.len+.8)continue;const O=Math.max(0,Math.min(k.len,B)),L=D+Math.abs(B-O);L<M&&(M=L,x=[k.x+k.dx*O,k.y+k.dy*O])}!b&&x&&(l??=s.map(k=>[k[0],k[1]]),l[f]=x)}if(!l)return a;n=!0;const o={...a,points:l};return t?.set(a,o),o});return n?i:e}function zl(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const c of e){const l=(c?.width||0)/2;if(!c?.roadClass||c.bridge===!0||sa.has(c.roadClass)||kl.has(c.surface)||/^grade[2-5]$/.test(c.tracktype)||!(l>=1.5)||!Array.isArray(c.points)||c.points.length<2)continue;const o=c.points.map(t);for(let f=1;f<o.length;f++){const[u,h]=o[f-1],[d,g]=o[f],p=Math.hypot(d-u,g-h);p>=1.2&&r.push({line:c,x:u,z:h,u:d,v:g,len:p,r:l,dx:(d-u)/p,dz:(g-h)/p})}}if(r.length<2)return[];const n=new Map,i=72;let a=null;for(let c=0;c<r.length;c++){const l=r[c];for(let o=c+1;o<r.length;o++){const f=r[o];if(l.line===f.line)continue;const u=l.dx*f.dz-l.dz*f.dx;if(Math.abs(u)<.32)continue;const d=f.x-l.x,g=f.z-l.z,p=(d*f.dz-g*f.dx)/u,m=(d*l.dz-g*l.dx)/u;if(p<-f.r*.6||p>l.len+f.r*.6||m<-l.r*.6||m>f.len+l.r*.6)continue;const v=l.x+l.dx*Math.max(0,Math.min(l.len,p)),b=l.z+l.dz*Math.max(0,Math.min(l.len,p)),x=v*v+b*b;if(a&&x>a.distance)continue;const M=Math.round(v*2)+":"+Math.round(b*2);let k=n.get(M);const z=[];if(p>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:p}),l.len-p>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-p}),m>1.4&&z.push({line:f.line,dx:-f.dx,dz:-f.dz,r:f.r,avail:m}),f.len-m>1.4&&z.push({line:f.line,dx:f.dx,dz:f.dz,r:f.r,avail:f.len-m}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,y)=>S.ang-y.ang);for(let S=0;S<z.length;S++){const y=z[S],w=z[(S+1)%z.length];if(y.line===w.line)continue;let C=w.ang-y.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const U=Math.round(y.ang*20)+":"+Math.round(w.ang*20);if(k?.corners.has(U))continue;const P=Math.sin(C),j=Math.cos(C),D=(w.r+y.r*j)/P,B=(y.r+w.r*j)/P,N=Math.min(4.6,Math.max(1.8,Math.min(y.r,w.r)*.9)),O=N/Math.tan(C/2);if(D+O>y.avail+1.2||B+O>w.avail+1.2)continue;if(!k&&(k={centre:M,distance:x,corners:new Map},n.set(M,k),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const G of n.values())(!a||G.distance>a.distance)&&(a=G);const L=[-y.dz,y.dx],E=v+y.dx*D+L[0]*y.r,V=b+y.dz*D+L[1]*y.r,$=E+y.dx*O,Y=V+y.dz*O,se=E+w.dx*O,ce=V+w.dz*O,ue=$+L[0]*N,me=Y+L[1]*N,ye=Math.atan2(Y-me,$-ue);let le=Math.atan2(ce-me,se-ue)-ye;for(;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;const Ce=4,re=[];for(let G=0;G<=Ce;G++){const Se=ye+le*G/Ce;re.push([ue+Math.cos(Se)*N,me+Math.sin(Se)*N])}const q=E+(v-E)*.12,ie=V+(b-V)*.12,T=y.r<=w.r?y.line:w.line,oe=[];for(let G=0;G<Ce;G++)oe.push([[q,.1192,ie],[re[G][0],.1192,re[G][1]],[re[G+1][0],.1192,re[G+1][1]]]);k.corners.set(U,{line:T,tris:oe})}}}}const s=[];for(const c of[...n.values()].sort((l,o)=>l.distance-o.distance))if(s.length+c.corners.size<=i&&s.push(...c.corners.values()),s.length===i)break;return s}function qs(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of e){if(a>=t+r)break;const c=Math.max(0,(a-t)/r),l=Math.min(1,(s-t)/r);l<=i||(c>i&&n.push([i,c,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(i,c),l,0]),i=l)}return i<1&&n.push([i,1,1]),n}function Xs(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],s=e[n-1],c=e[n+1],l=i-s[0],o=a-s[1],f=c[0]-i,u=c[1]-a,h=Math.hypot(l,o),d=Math.hypot(f,u);if(Math.min(h,d)<.01)continue;const g=1+(l*f+o*u)/(h*d);g<.5||t*Math.abs(l*u-o*f)/(h*d*g)>.45*Math.min(h,d)||(r[n]=[(o/h+u/d)/g,-(l/h+f/d)/g])}return r}const Cl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ys(e,t,r){const n=e.points;if(e.bridge||!Cl.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const s=[n[0]];let c=0;for(let l=1;l<n.length-1;l++){const o=n[l],[f,u]=o,h=f-n[l-1][0],d=u-n[l-1][1],g=n[l+1][0]-f,p=n[l+1][1]-u,m=Math.hypot(h,d),v=Math.hypot(g,p);c+=m;const b=Math.atan2(h*p-d*g,h*g+d*p),x=Math.abs(b);if(x<.045||x>1.96||Math.min(m,v)<.85){s.push(o);continue}const M=Math.tan(x/2),k=Math.min(Math.max(13,i*3.1),.43*Math.min(m,v)/M,Math.min(3.4,i*.29)/(1-Math.cos(x/2))),z=k*M,S=Math.max(3,Math.ceil(x/.063));if(k<a+3.2||S>r.left||t?.some(([j,D])=>j<c+z&&D>c-z)){s.push(o);continue}const y=h/m,w=d/m,C=Math.sign(b),U=f-y*z,P=u-w*z;s.push([U,P]);for(let j=1;j<S;j++){const D=x*j/S,B=k*Math.sin(D),N=C*k*(1-Math.cos(D));s.push([U+y*B-w*N,P+w*B+y*N])}s.push([f+z*g/v,u+z*p/v]),r.left-=S}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function ia(e){const t=$r(e),r=new Map,n=Sl(t.roads,r),i=n===t.roads?t:{...t,roads:n},a=new Map,s=Na(i.roads,a),c={left:640},l=i.roads.map((f,u)=>{const h=Ys(f,a.get(f),c);return h!==f&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:s};const o={...t,roads:l};return t.full&&(o.full={...t.full,roads:t.full.roads.map(f=>r.get(f)||f)}),{visual:o,junctions:Na(l)}}const Yt=1024,dt=Yt/2;let Al,jl;function Va(e=!1){const t=new Uint8Array(Yt*Yt*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let c=function(f,u,h,d,g,p){const m=Math.cos(g),v=Math.sin(g),b=Math.ceil(Math.abs(m*h)+Math.abs(v*d)),x=Math.ceil(Math.abs(v*h)+Math.abs(m*d)),M=1/(h*h),k=1/(d*d);for(let z=Math.max(4,Math.floor(u)-x);z<=Math.min(dt-5,u+x);z++){const S=z-u;for(let y=Math.max(4,Math.floor(f)-b);y<=Math.min(dt-5,f+b);y++){const w=y-f,C=m*w+v*S,U=m*S-v*w;if(C*C*M+U*U*k>1||e&&p&&!a&&Math.abs(U)>d*(1-C*C*M))continue;const P=(s+z*Yt+y)*4;p&&z>(a?54:88)?(t[P]=Math.min(225,e?p*(U>0?1.18:.71):Math.max(t[P],p*(U>0?1.04:.84))),t[P+2]=255):p||(t[P+1]=255),t[P+3]=255}}},l=function(f,u,h,d,g,p){const m=Math.cos(h)*d,v=Math.sin(h)*d;if(c(f+m*.5,u+v*.5,d*.56,g,h,0),f+=m,u+=v,p>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let x=-1;x<=1;x++){const M=h+b+x*(.48+n()*.6),k=x===0?.75+n()*.12:.55+n()*.24;l(f-x*x*m*.19,u-x*x*v*.19,M,d*k,g*.7,p-1)}}if(p<=2){const b=76+n()*66+.035*u;for(let x=0;x<(p?9:19);x++){const M=n()*6.283,k=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;c(f+Math.cos(M)*k,u+Math.sin(M)*k,z,z*(.34+.28*n()),M+n()*.8,b*(.58+n()*.58))}}},o=function(f,u,h,d,g,p){const m=Math.cos(h)*d,v=Math.sin(h)*d;c(f+m*.5,u+v*.5,d*.55,g,h,0);const b=f+m,x=u+v;if(p>0){const M=p>=3?3:2;for(let k=0;k<M;k++){const z=(k+.35)/M,S=f+m*z,y=u+v*z;for(const w of[-1,1]){const C=h+w*(.72+.28*n())+(n()-.5)*.18;o(S,y,C,d*(.54-.12*z)*(1+.18*n()),g*.66,p-1)}}o(b,x,h+(n()-.5)*.16,d*(.64+.1*n()),g*.72,p-1)}if(p<=2){const M=68+n()*58+.032*x,k=p?14:26;for(let z=0;z<k;z++){const S=h+(n()-.5)*2.35,y=Math.sqrt(n())*(p?14:23),w=5.5+n()*6.5;c(b+Math.cos(S)*y,x+Math.sin(S)*y,w,w*(.14+.09*n()),S,M*(.54+n()*.54))}}};const a=i>=2,s=dt*((i&1)+(i>>1)*Yt);if(e){let f=function(h,d,g,p,m){const v=Math.cos(g)*p,b=Math.sin(g)*p;if(c(h+v*.5,d+b*.5,p*.53,.9+m*1.1,g,0),m)for(let x=-1;x<=1;x++){const M=x===0?1:.54+.36*n(),k=x*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-g);f(h+v*M,d+b*M,g+k,p*(x===0?.78:.63+.15*n()),m-1)}else{const x=85+n()*100,M=a?28:11;for(let k=0;k<M;k++){const z=k/M,S=g+(k%2?1:-1)*((a?.88-.55*z:.45)+.86*n()),y=a?9+14*n():10+11*n(),w=h+v*z+Math.cos(S)*y*.84,C=d+b*z+Math.sin(S)*y*.84;c(w,C,y,y*(a?.095:.38+.19*n()),S,x*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;f(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])f(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const f of[-1,1])o(256,52,1.57+f*(.78+.22*n()),92+n()*16,4.2,3)}else{l(256,6,1.57+(n()-.5)*.2,115,6,5);for(const f of[-1,1])l(256,56,1.57+f*(.64+.34*n()),85+n()*15,4,4)}if(!e){const f=new Float32Array(dt*dt);for(const u of[51,22,9,4]){const h=Math.ceil(dt/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),g=u>30?90:u>15?74:54;for(let p=0;p<dt;p++){const m=p/u,v=m%1;for(let b=0;b<dt;b++){const x=b/u,M=x%1,k=Math.floor(x)+Math.floor(m)*h;f[p*dt+b]+=g*((1-v)*((1-M)*d[k]+M*d[k+1])+v*((1-M)*d[k+h]+M*d[k+h+1]))}}}for(let u=0;u<dt;u++)for(let h=0;h<dt;h++){const d=(s+u*Yt+h)*4;if(!t[d+2])continue;const g=f[u*dt+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+g*1.75)),g<-51&&(t[d+2]=0)}}}return t}function $s(e=!1){const t=e?jl??=Va(!0):Al??=Va(),r=new zn(t,Yt,Yt);return r.generateMipmaps=!0,r.minFilter=ln,r.magFilter=Ot,r.needsUpdate=!0,r}const Ul=new _e(7231815),Pl=new _e(7886916),Bl=[4877107,5798203,4152878,5337399].map(e=>new _e(e)),Dl=[3694395,4549955,3167542].map(e=>new _e(e)),Eo=2*Math.PI,ra=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Fl(e,t,r,n,i,a,s,c=0,l=null){const{pos:o,rgb:f,norm:u,uv:h,index:d}=e;let g=1021+((i+187009)%174659+174659)%174659;const p=()=>(g=g*16807%2147483647)/2147483647;p(),p(),p();const m=l===!0||p()<(s?.46:.24)&&l!==!1,v=m?Dl:Bl,b=v[Math.floor(p()*v.length)],x=m?Pl:Ul,M=n*(m?3.35+.75*p():2.78+.82*p()),k=a+Eo*p();e.shadows.push({x:t,z:r,r:n,h:M,evergreen:m});function z(C,U,P,j,D,B,N,O,L,E,V){return o.push(t+C,c+U,r+P),u.push(j,D,B),f.push(N.r*O,N.g*O,N.b*O),h.push(L,E,V),o.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const y=o.length/3,w=m?M*.82:M*.68;for(let C=0;C<6;C++){const U=k+C*Eo/6,P=Math.cos(U),j=Math.sin(U);z(.072*n*P,0,.072*n*j,P,0,j,x,.52,C,0,-1),z((m?.018:.022)*n*P,w,(m?.018:.022)*n*j,P,0,j,x,.82,C,w,-1);const D=y+C*2,B=y+(C+1)%6*2;d.push(D,D+1,B,D+1,B+1,B)}for(let C=0;C<10;C++){const U=k+2.39996*C,P=Math.cos(U),j=Math.sin(U),D=C/9,B=m?M*(.18+.54*D):M*(.245+.21*D),N=m?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),O=n*Math.sqrt(Math.max(.04,1-N*N))*(m?.62*(1-.42*D):.92),L=m?Math.min(M*1.02,B+M*(.28-.08*D)+.06*M*(p()-.5)):M*(.7+.31*D+.19*(p()-.5)),E=n*N;if(C<5){const Y=o.length/3;for(let se=0;se<3;se++){const ce=U+Eo*se/3,ue=Math.cos(ce),me=Math.sin(ce);z(n*.042*ue,B,n*.042*me,ue,0,me,x,.66,se,B,-1)}z(P*E*.72,B+(L-B)*.72,j*E*.72,P,0,j,x,.72,1,L,-1),d.push(Y,Y+1,Y+3,Y+1,Y+2,Y+3,Y+2,Y,Y+3)}const V=(m?2:0)+Math.floor(p()*2),$=(s?.78:.86)*(.72+.28*p());S(o.length/3);for(const[Y,se]of[[-1,0],[1,0],[1,1],[-1,1]]){const ce=m&&se>0?.52:1,ue=P*E*se-j*O*Y*ce,me=j*E*se+P*O*Y*ce,ye=(V%2+.5+.496*Y)*.5,le=(Math.floor(V/2)+.004+.992*se)*.5,Ce=Math.min(.92,$*(.34+.48*se+.12*D));z(ue,B+(L-B)*se,me,P*.82-j*Y,-.12+.78*se,j*.82+P*Y,b,Ce,ye,le,m?1:0)}}}const Lo=new Map;function Il(e,t){let r=Lo.get(t);r||(r={texture:$s(t),users:0},Lo.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(Lo.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function la(e,t,r,n,i=null){if(!r.pos.length)return;const a=new At;for(const[o,f]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new tt(f,3));a.setIndex(r.index);const s=new sn({side:cn,vertexColors:!0}),c=Il(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:c},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const l=new gt(a,s);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(l)}function Rl(e,t=!1){const r=ra();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new _e(e?7362117:6773584),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(m=>new _e(m)),c=Math.PI*2,l=e?3.08:2.68;function o([m,v,b],x,M,k,z,S,y,w,C){const U=1/Math.max(1,Math.hypot(m,b));return r.pos.push(m*U,Math.min(l,v),b*U),r.norm.push(x,M,k),r.rgb.push(z.r*S,z.g*S,z.b*S),r.uv.push(y,w,C),r.pos.length/3-1}function f([m,v,b],x,M,k){return[m+Math.cos(x)*M,v+k,b+Math.sin(x)*M]}function u(m,v,b,x,M=4){const k=Math.atan2(v[2]-m[2],v[0]-m[0]),z=Math.atan2(Math.hypot(v[2]-m[2],v[0]-m[0]),v[1]-m[1]),S=r.pos.length/3;for(let y=0;y<M;y++){const w=c*y/M,C=Math.cos(w),U=Math.sin(w),P=C*Math.cos(z)*Math.cos(k)-U*Math.sin(k),j=C*Math.cos(z)*Math.sin(k)+U*Math.cos(k),D=-C*Math.sin(z);for(const O of[m,v]){const L=O===m?b:x;o([O[0]+L*P,O[1]+L*D,O[2]+L*j],P,D,j,a,.68+O[1]*.12,y,O[1],-1)}const B=S+2*y,N=S+2*((y+1)%M);r.index.push(B,B+1,N,B+1,N+1,N)}}function h(m,v,b,x,M){const k=(e?2:0)+(i()<.5?0:1),z=s[Math.floor(i()*3)],S=l-m[1],y=f(m,v,b,Math.min(x,S*(.72+.27*i()))),w=(i()-.5)*Math.min(M*.48,Math.max(0,l-y[1])),C=r.pos.length/3;for(const[U,P]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=f(P?y:m,v+Math.PI/2,M*U,w*U),D=Math.cos(v)-Math.sin(v)*U*.74,B=Math.sin(v)+Math.cos(v)*U*.74,N=(.57+.69*j[1]/l)*(.67+.52*P);o(j,D,.23+.73*P,B,z,N,(k%2+.5+.494*U)*.5,(Math.floor(k/2)+.006+.988*P)*.5,e?1:0)}r.index.push(C,C+1,C+2,C,C+2,C+3)}const d=m=>[.038*Math.sin(m*6),m*l,.047*Math.sin(m*4)],g=e?t?18:29:t?12:16;let p=d(0);for(let m=0;m<g;m++){const v=m/(g-1),b=e?.22+.67*v:.235+.37*v,x=d(b),M=m*2.39996+.45*i(),k=P=>.065*Math.pow(1-P,.84)+.005;if(m===0){const P=d(.046),j=d(.12);u(p,P,.119,.078,9),u(P,j,.078,k(.12),9),u(j,x,k(.12),k(b),9)}else u(p,x,k(p[1]/l),k(b),5);p=x;const z=e?.13+.68*(1-v):.76*(1-.68*v)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*v,y=f(x,M,.49*z,S*.37),w=f(y,M+.6*(i()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*v);if(!t&&m<6){const P=f(x,M+.15*Math.sin(m*3.7),z*.23,S*.31);u(x,P,C*1.14,C*.84),u(P,y,C*.84,C*.68)}else u(x,y,C,C*.68);u(y,w,C*.72,C*.28,3);const U=t||e?2:3;for(let P=0;P<U;P++){const j=M+(P%2?-1:1)*(.52+.6*i())*(P===2?.1:1),D=P===U-1?w:y,B=f(D,j,z*(e?.06:P===2?.14:.33),S*(P===2?.15:.55));u(D,B,C*.42,.004,3);const N=.19+.24*i();if(e){const O=i(),L=.1+.21*O+.19*v;h(B,j,N*(1.12-.27*v),L,(.35-.15*v)*(.82+.32*O)),t||h(B,j+(P?-1:1)*(1.06+.4*O),N*.67,.39-.16*O+.08*v,.15+.1*O)}else h(B,j,N,.43+.32*i(),.38),h(B,j+1.2,N*.52,.57,.31)}}for(let m=0;m<5;m++)h(p,m*c/5,.18,l-p[1],e?.15:.32);return r}const El={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Ll=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),_l=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Nl=new Set(["motorway","trunk","primary","secondary","tertiary"]),Vl=new Set(["driveway","parking_aisle","alley"]);function Ks(e={}){const t=e.roadClass,r=t==="track",n=_l.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=El[Ll.get(e.surface)||(i?"loose":"plain")],c=a>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Nl.has(t),f=e.oneway===!1,u=e.oneway===!0||!f&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Vl.has(e.service),g=a===1&&!(l>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&l<2,p=!!e.tracktype&&!o&&l<2,m=t==="service"&&l<2;let v=0;!c&&!n&&!r&&!d&&!g&&!p&&!m&&l!==1&&(l>=2?v=!o&&!u&&h>0&&h<4.5?0:l:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?v=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):v=2));const b=v?u?2:1:0;return{surface:a,base:s,natural:c,track:r,walk:n,lanes:v,flow:b,centerline:v>=2&&b===1,edgeLine:v>=2&&(h>=5||o)}}function Tl(e){const{surface:t,base:r,natural:n,track:i,walk:a,lanes:s,flow:c}=Ks(e),l=new _e(r);t===0&&!e.surface&&(i||a)&&l.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,f=o<.45?l.clone().multiplyScalar(.69):new _e(8948104);return{paving:l,curb:f,margin:o,info:[t,s,c,a?2:i?1:0]}}function Wl(){const e=[];return{startRoad(t,r){const n=Tl(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:a,info:s}=e[i],c=e[i+1]?.first??r;for(let l=a;l<c;l++)n.set(s,l*4)}t.setAttribute("roadInfo",new ws(n,4)),e.length=0}}}const Ol=`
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
`,Gl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Hl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ql(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=Gl.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,a,s,c,l]=r[0];return{id:n,shell:i,accent:a,roof:s,stripe:c,signHeight:l,rise:1,...Hl.get(t)}}function vo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Xl(e,t,r){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,c]=e[a],l=e[i][0]-s,o=e[i][1]-c,f=Math.hypot(l,o),u=vo(f);if(u<6||u>=16||Math.abs(l*t+o*r)>=f*.4)continue;const h=Math.sign(l*r-o*t),d=h*((s+l*.5)*t+(c+o*.5)*r)+f*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i})}return new Set([...n.values()].map(i=>i.i))}const Yl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],$l=[8424592,9606806,7572872,8750981,9605258],mt=e=>e-Math.floor(e),Ta=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Wa=[11779783,14209472,5600922,10661817,6587043],Kl=[4023178,5858672,8359062,4287326],Zl=[9656905,8281418,10252884],Jl=[14275267,13353131,13816524],Ql=[4936024,8277308,4152954,7107191],ec=[12696496,11183257,7764865,9335139,11906721],tc=[7830913,8685704,7173241],nc=[13813942,13221545,10841435],oc=[6187891,7886410],ac=[9195843,8214346,12170151],sc=[4935767,7030846],ic=[13025975,11647681,10331821],rc=[4023174,4287317,8014911];function lc(e,t,r,n,i=!1){if(i)return{shell:r,roof:n};const a=c=>c[Math.min(c.length-1,Math.floor(mt(t*17.31)*c.length))],s=c=>c[Math.min(c.length-1,Math.floor(mt(t*11.73)*c.length))];if(e===Ue.factory||e===Ue.warehouse){const c=e===Ue.warehouse?Math.floor(mt(t*13.7)*4):Math.floor(mt(t*17.31)*Wa.length);return{shell:Wa[c],roof:s(Kl)}}if(e===Ue.house){const c=mt(t*3.7)<.52;return{shell:a(c?Zl:Jl),roof:s(Ql)}}return e===Ue.shop?{shell:a(ec),roof:s(tc)}:e===Ue.school?{shell:a(nc),roof:s(oc)}:e===Ue.religious?{shell:a(ac),roof:s(sc)}:e===Ue.greenhouse?{shell:13293272,roof:12372686}:e===Ue.barn?{shell:a(ic),roof:s(rc)}:e===Ue.civic?{shell:a([12894391,11843772,12365730]),roof:s([7239808,8159877])}:{shell:r,roof:n}}const ca=1e-9,Zs=e=>e>=17-ca;function cc(e,t,r,n,i,a){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!Zs(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,c=-1/0,l=1/0,o=-1/0;for(const[h,d]of e){const g=h*i+d*a,p=d*i-h*a;s=Math.min(s,g),c=Math.max(c,g),l=Math.min(l,p),o=Math.max(o,p)}const f=c-s,u=o-l;return u>=8-ca&&n>=f*.85-ca&&Math.abs(zt(e))>=1.8*f*u?n:0}function fc(e,t,r){let n=1/0,i=1/0,a=0,s=1,c=0;for(let m=0,v=e.length-1;m<e.length;v=m++){const[b,x]=e[m],M=b-e[v][0],k=x-e[v][1];n=Math.min(n,b),i=Math.min(i,x);const z=Math.hypot(M,k);if(!z||z<a)continue;const S=M<0||M===0&&k<0?-1:1,y=M*S/z,w=k*S/z;(z>a||y>s||y===s&&w>c)&&(a=z,s=y||0,c=w||0)}const l=mt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=mt(l*23.37),f=cc(e,r,t,a,s,c),u=r?.residential?5:f?4:r?.floors?1:t<10&&Zs(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(mt(l*13.51)*5),d=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:$l[Math.floor(mt(l*9.81)*5)],g=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*mt(l*41)),p=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let m=0;for(const k of r.sign)m=Math.imul(m,31)+k.charCodeAt(0)>>>0;const v=ql(r.sign);if(v)return{kind:u,seed:mt(m*.61803398875),pitch:3.8,levels:p,ux:s,uy:c,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[b,x,M]=Ta[m%Ta.length];return{kind:u,seed:mt(m*.61803398875),pitch:3.8,levels:p,roof:M,shell:b,accent:x,ux:s,uy:c}}return r?.levels?{kind:u,seed:l,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:s,uy:c}:{kind:u,seed:l,pitch:g,levels:p,roof:d,shell:Yl[u-1][h],ux:s,uy:c,hall:f}}const uc=`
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
`;function dc(){const e={value:0},t={value:0},r={value:0},n={value:0},i=c=>{const l=new va({vertexColors:!0,side:cn,roughness:c?.98:.8});return l.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v5",l.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const f=`varying vec3 sitePos; varying vec4 siteUV;
`+(c?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);o.vertexShader=f+(c?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${c?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),o.fragmentShader=f+`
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
        `+(c?Ol:uc)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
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
          #include <opaque_fragment>`))},l},a=i(!0),s=i(!1);return{road:a,wall:s,...Wl(),setAerial(c){n.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),r.value=+(c.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function pc(e,t,r,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const s=e(t,r),c=a*.66;if(!Number.isFinite(s))return 1;let l=0,o=c;for(const f of[.5,1,1.5,2.25]){const u=e(t+n*c*f,r+i*c*f);if(!Number.isFinite(u))return 1;const h=c*(1-f)-(u-s);if(h<=0)return l+(f-l)*o/(o-h);l=f,o=h}return l}function Js(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const c=new wo(a),l=new ga({map:c,transparent:!0,depthWrite:!1,color:924456}),o=new gt(new kn(i,i),l);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let f="",u;function h(d,g,p,m){u=[d,g,p,m];const[v,b,x]=p?.dir||[.42,.76,-.35],M=-v/Math.max(b,.26),k=-x/Math.max(b,.26),z=[M.toFixed(2),k.toFixed(2),g,d,m].join("/");if(z!==f){f=z,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=g?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:S,H:y,owner:w}of e){if(w?.mesh?.visible===!1)continue;const C=M*y,U=k*y;for(let P=0,j=S.length-1;P<S.length;j=P++){const[D,B]=S[j],[N,O]=S[P];(N-D)*U-(O-B)*C<=0||(s.moveTo(D,B),s.lineTo(N,O),s.lineTo(N+C,O+U),s.lineTo(D+C,B+U),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:S,z:y,r:w,h:C,evergreen:U,phase:P=0}of t){if(Math.abs(S)>i/2+30||Math.abs(y)>i/2+30)continue;const j=C*pc(r,S,y,M,k,C),D=M*j*.66,B=k*j*.66;s.fillStyle="white";for(const[L,E]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=E,s.beginPath(),s.arc(S,y,L*w,0,Math.PI*2),s.fill();const N=g?.025:d==="clear"?.14:.063,O=U?1:m==="winter"?.06:m==="spring"?.78:1;if(s.ellipse){s.globalAlpha=N*1.6,s.lineWidth=Math.max(.17,w*.12),s.beginPath(),s.moveTo(S,y),s.lineTo(S+D,y+B),s.stroke(),s.lineWidth=.13,s.globalAlpha=N;for(let L=0;L<18;L++){const E=L*2.39996+S*.81+y*.57,V=L/18,$=U?.26+.7*V:.43+.51*V,Y=w*(Math.sin(P)>0?.78:1)*(U?.94-.68*V:.82-.4*V)*(.86+.14*Math.sin(L*17+S)),se=S+$*M*j+Y*Math.cos(E),ce=y+$*k*j+Y*Math.sin(E);if(s.globalAlpha=N*.68,s.beginPath(),s.moveTo(S+$*M*j*.68,y+$*k*j*.68),s.lineTo(se,ce),s.stroke(),O>.1){s.globalAlpha=N*O;const ue=w*(.28+.1*Math.sin(E));s.beginPath(),s.ellipse(se,ce,ue,.64*ue,E,0,Math.PI*2),s.fill()}}}s.globalAlpha=N*O;for(let L=0;L<5;L++){const E=L*2.4+S,V=L?.39*w:0;s.beginPath(),s.arc(S+D*(.64+.17*L)+V*Math.cos(E),y+B*(.64+.17*L)+V*Math.sin(E),w*(L?.47:.62)*(U?1.2-.15*L:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:S,owner:y}of e)if(y?.mesh?.visible!==!1){s.beginPath();for(const[w,C]of S)s.lineTo(w,C);s.closePath();for(const[w,C]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=w,s.globalAlpha=C,s.stroke()}c.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(f="",h(...u))},dispose(){o.geometry.dispose(),l.dispose(),c.dispose()}}}const Mt=256;let Oa;function mc(){const e=new Uint8Array(Mt*Mt*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*Mt,a=r()*Mt,s=4+r()*9,c=115+r()*112,l=40+155*r();for(let o=Math.floor(a-s);o<=a+s;o++)for(let f=Math.floor(i-s);f<=i+s;f++){const u=(f-i)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+r()*.19)continue;const g=4*((o+Mt)%Mt*Mt+(f+Mt)%Mt),p=c*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+r()*.25);e[g]=Math.min(255,p),e[g+2]=l}}return e}function Qs(){Oa??=mc();const e=new zn(Oa,Mt,Mt);return e.wrapS=e.wrapT=On,e.generateMipmaps=!0,e.minFilter=ln,e.magFilter=Ot,e.needsUpdate=!0,e}const Ga={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function ei(e,t){const r=new ot(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(Ga[a]||Ga.summer),s==="snow"?r.lerp(new ot(1.16,1.18,1.22),.42):s==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=Qs(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},r}const ti=1520,kt=1024,Rn=kt/ti,_o=new WeakMap;function gc(e){const t=new Uint8Array(kt*kt);let r=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*Rn*.5));for(let s=1;s<n.length;s++){let[c,l]=n[s-1],[o,f]=n[s];const u=Math.abs(o-c)<Math.abs(f-l);u&&([c,l]=[l,c],[o,f]=[f,o]),c>o&&([c,l,o,f]=[o,f,c,l]);const h=(o-c)*Rn,d=(f-l)*Rn;if(!(h>0))continue;const g=h*h+d*d;c=c*Rn+(kt-1)/2,l=l*Rn+(kt-1)/2;const p=Math.max(0,Math.ceil(c-a-1)),m=Math.min(kt-1,c+h+a+1);for(let v=p;v<=m;v++){const b=l+d*Math.min(1,Math.max(0,(v-c)/h)),x=(a+1)*1.415,M=Math.max(0,Math.ceil(b-x)),k=Math.min(kt-1,b+x);for(let z=M;z<=k;z++){if(--r<0)return null;const S=Math.max(0,Math.min(1,((v-c)*h+(z-l)*d)/g)),y=Math.sqrt((v-c-h*S)**2+(z-l-d*S)**2),w=u?v*kt+z:z*kt+v;t[w]=Math.max(t[w],Math.min(255,Math.round(255*(a+.5-y))))}}}}return t}function vc(e){if(!e?.length)return null;_o.has(e)||_o.set(e,gc(e));const t=_o.get(e);if(!t)return null;const r=new zn(t,kt,kt,Ms);return r.generateMipmaps=!0,r.minFilter=ln,r.magFilter=Ot,r.needsUpdate=!0,r}function xc(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),s=r*Math.PI/180,c=Math.cos(s),l=Math.sin(s),o=t?.coverGrid;if(o)for(let f=0;f<i.count;f++){const u=i.getX(f),h=i.getY(f),d=n[0]+u*c+h*l,g=n[1]-u*l+h*c;a[3*f]=Math.round(Kt(o,d,g)*255),a[3*f+1]=Math.round(Kt(o,d,g,"field")*255),a[3*f+2]=Math.round(Kt(o,d,g,"grass")*255)}e.setAttribute("siteCover",new Cn(a,3,!0))}function bc(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const i=t.count/n;for(let a=0;a<t.count;a++){const s=Math.floor(a/n),c=a%n,l=t.getZ(a),o=t.getX(a),f=t.getY(a);let u=0;for(let h=-1;h<=1;h+=2){let d=0,g=0;for(let p=0;p<3;p++){const v=h*(p===0?1:p===1?3:8),b=a+v*n,x=a+v;s+v>=0&&s+v<i&&(d=Math.max(d,(t.getZ(b)-l)/Math.abs(t.getX(b)-o))),c+v>=0&&c+v<n&&(g=Math.max(g,(t.getZ(x)-l)/Math.abs(t.getY(x)-f)))}u+=Math.min(1,d)+Math.min(1,g)}r[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new Cn(r,1,!0))}const Ha={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},qa={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},yc=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,wc=`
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
    float street=texture2D(siteRoad,en/${ti}.+.5).r;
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
`;function Mc(e,{w:t,d:r,grain:n,data:i,geometry:a,shore:s,weather:c="clear",season:l="summer",night:o,sun:f,groundSun:u,bearing:h=180,offset:d=[0,0]}){const g=e.material,p=g.clone();bc(a);const m=vc(i?.distantRoads),v=Qs(),b=h*Math.PI/180,x=new Float32Array([Math.cos(b),Math.sin(b),...d]),M=w=>{const C=new _e(w);return c==="snow"&&C.lerp(new _e(14937070),.81),c==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new _e(3687519)),{value:C}},[k,z,S,y]=(Ha[l]||Ha.summer).map(M);return p.customProgramCacheKey=()=>g.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(w,C){g.onBeforeCompile.call(this,w,C),Object.assign(w.uniforms,{siteRoad:{value:m},sitePaving:M(7567226),siteShore:{value:s||null},siteSand:M(14929832),siteGrid:{value:x},siteFoliage:{value:v},siteNoise:{value:n},sitePad:{value:new Tt(t/2,r/2)},siteSunDir:u||{value:new ot(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:k,siteField:z,siteGrass:S,siteSoil:y,siteHaze:{value:new _e(Ps(c,o))},siteContrast:{value:o?.12:c==="clear"?1:.38},siteVisibility:{value:qa[c]??qa.clear}}),w.vertexShader=yc+w.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),w.fragmentShader=wc+w.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(g.map=p.map,e.material=g),m?.dispose(),v.dispose(),p.dispose()}}function kc(e){const t=Math.sqrt(e),r=new Map;function n(a){const s=Math.floor(a[0]/t)*65536+Math.floor(a[1]/t),c=r.get(s);c?c.push(a):r.set(s,[a])}function i([a,s],c){const l=Math.floor(a/t),o=Math.floor(s/t);for(let f=l-1;f<=l+1;f++)for(let u=o-1;u<=o+1;u++){const h=r.get(f*65536+u);if(h){for(const d of h)if((a-d[0])**2+(s-d[1])**2<c)return!0}}return!1}return{add:n,crowded:i}}const Sn=480,Xa=32;function ni(e,t){const r=[0];for(let n=t;n<e&&n<=Sn;n+=t)r.push(n);for(let n=Sn+Xa;n<e&&n<=2080;n+=Xa)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function Ya(e,t,r,n){if(!e?.length)return null;const i=ni(2112,n),a=i.length,s=new Uint8Array(a*a),c=l=>{let o=0,f=a-1;for(;f-o>1;){const u=o+f>>1;i[u]<=l?o=u:f=u}return o};for(const l of e){const o=Array.from({length:a},()=>[]);for(const f of[l.points,...l.holes||[]]){if(!f?.length)continue;let[u,h]=rn(f.at(-1),r,t);for(const d of f){const[g,p]=rn(d,r,t),m=Math.min(h,p),v=Math.max(h,p),b=x=>h===p?u:u+(g-u)*(x-h)/(p-h);for(let x=c(m),M=c(v);x<=M;x++){const k=i[x];m<=k&&k<v&&o[x].push(b(k));const z=h===p?u:b(Math.max(m,k)),S=h===p?g:b(Math.min(v,i[x+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||m>i.at(-1)||v<i[0])continue;const y=c(Math.min(z,S)),w=c(Math.max(z,S))+1;for(let C=y;C<=w;C++)s[x*a+C]=s[(x+1)*a+C]=1}u=g,h=p}}o.forEach((f,u)=>{f.sort((h,d)=>h-d);for(let h=1;h<f.length;h+=2){const d=c(f[h-1]),g=c(f[h]);for(let p=d;p<=g;p++)i[p]>=f[h-1]&&i[p]<=f[h]&&(s[u*a+p]=1)}})}return(l,o)=>!!s[c(o)*a+c(l)]}function Sc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(a,s,c=!1)=>{const l=Math.floor((a-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-s)*r/(e.north-e.south));if(l<0||l>=r||o<0||o>=r)return null;const f=4*(l+o*r),u=i[f],h=i[f+1],d=i[f+2];return i[f+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:c&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function En(e,t){const r=new Map,n=c=>Math.floor(c/48);function i(c,l=0,o=!1){if(!c.points?.length)return;let f=1/0,u=1/0,h=-1/0,d=-1/0;for(const[m,v]of c.points)f=Math.min(f,m),h=Math.max(h,m),u=Math.min(u,v),d=Math.max(d,v);const g=l+5,p={item:c,radius:l,road:o};for(let m=n(Math.max(f-g,e[0]-t));m<=n(Math.min(h+g,e[0]+t));m++)for(let v=n(Math.max(u-g,e[1]-t));v<=n(Math.min(d+g,e[1]+t));v++){const b=m*1e4+v;r.has(b)||r.set(b,[]),r.get(b).push(p)}}return{add:i,blocked:(c,l)=>r.get(n(c[0])*1e4+n(c[1]))?.some(({item:o,radius:f,road:u})=>Xe(o,c,!u)<(f+l+.65)**2),contains:c=>r.get(n(c[0])*1e4+n(c[1]))?.some(({item:l})=>Xe(l,c,!0)===0)}}function fa(e,t=Ss,r=!1){const n=new sn({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function zc(e,t){const r=fa(16777215,Ss,!0),n=r.onBeforeCompile,i=$s();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},r}function Cc({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:c=0,atlas:l,renderer:o,season:f,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,g=e.full||e,p=[...g.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(R=>R?.points?.length),v=[...new Set([...g.land||[],...e.land||[]])],b=[...v.filter(R=>R.kind==="wood"&&R.points?.length),...m],x=[...g.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],M=!!(n?.connected&&typeof r?.elevation=="function"),k=M&&x.length>0||m.length>0,{add:z,blocked:S}=En(a,M?1800:601),y=En(a,M?1800:601);for(const R of v)R.kind==="field"&&y.add(R,2);const w=(R,ne)=>Us(e.coverGrid,R,ne)||y.blocked(R,ne);for(const R of x)z(R);for(const R of[...v,...e.distantBeach||[],...r?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&z(R,3);for(const R of p)z(R,(R.width||5)/2,!0);const C=R=>rn(R,i,a),U=([R,ne])=>Math.hypot(R-a[0],ne-a[1]),P=(R,ne,_=600,K=140+ne)=>{if(U(R)<K||U(R)>_-ne||ma(e,R)||S(R,ne))return;const[H,W]=C(R);if(Math.abs(H)<s/2+ne+15&&Math.abs(W)<c/2+ne+15)return;const A=n?.(H,W)??0;if(Number.isFinite(A))return[H,A,W]},j=new An,D=[],B=[],N=[],O=[],L=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(s/2,0,c/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let E=419;const V=()=>(E=E*16807%2147483647)/2147483647,$=Sc(l?.far),Y=f==="winter"?[6840916,5726544,6249549]:f==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],se=f==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ce=[],ue=([R,ne])=>{const _=Math.sin(R*2.41+ne*5.83)*10427.47,K=_-Math.floor(_),H=K<.46+.21*Math.cos(R/28)+.19*Math.sin(ne/35);ce.push(Math.abs(Math.floor(_))%2,Number(H),K);const W=H?se:Y;return{isConifer:H,color:new _e(W[Math.floor(V()*W.length)]).multiplyScalar(.82+V()*.2)}},me=d?k?880:245:k?3e3:680,ye=En(a,M?1800:601),le=En(a,M?1800:601);for(const R of b){ye.add(R);for(const ne of R.holes||[])le.add({points:ne})}for(const R of v)R.kind==="grass"&&le.add(R);const Ce=(R,ne)=>{if(!n)return 0;const[_,K]=C([R,ne]),H=n(_+12,K),W=n(_-12,K),A=n(_,K+12),F=n(_,K-12);return[H,W,A,F].every(Number.isFinite)?Math.hypot(H-W,A-F)/24:0},re=(R,ne)=>{if(!n)return 0;const[_,K]=C([R,ne]),H=n(_,K);return Number.isFinite(H)?H:0},q=(R,ne,_=!1)=>{const K=[R,ne];if(ye.contains(K))return!0;if(le.contains(K))return!1;if(Kt(e.coverGrid,R,ne)>.5)return!0;if(Kt(e.coverGrid,R,ne,"grass")>.5)return!1;const H=!_&&Ce(R,ne)>=.12;return $?.(R,ne,H)??(k&&H&&re(R,ne)>12&&Kt(e.coverGrid,R,ne,"field")<.3)},ie=k?24:9,T=kc(ie);function oe(R,ne=600,_=!1){if(L.length>=me)return;const K=ne>600&&U(R)>480,H=_?1.38+.55*V():(K?2.75:2.15)+V()*(K?2.45:2.1),W=P(R,H,ne);if(!W||w(R,H*1.06)||T.crowded(R,ne>600?ie:9))return;L.push(R),T.add(R);const{isConifer:A,color:F}=ue(R),[X,ee,Z]=W,Q=H*(A?2.8+V()*1.35:2.3+V()*1.35),he=V()*Math.PI*2;D.push([X,ee+Q*.5,Z,H*(A?1.82:2.12),Q,1,he,F]),ne<=600&&B.push([X,ee+Q*.17-.3,Z,.2,Q*.35+.6,.2,he,4932411])}if(M&&($||e.coverGrid?.length||b.length)){const R=d?84:160,ne=Math.floor(me*.8),_=[];for(let K=0;K<R;K++){const H=K*(d?31:61)%R*2*Math.PI/R,W=Math.cos(H),A=Math.sin(H);let F=-1/0,X;const ee=[];for(let Z=180;Z<1740;Z+=d?60:32){const Q=[a[0]+Z*W,a[1]+Z*A];if(!q(...Q)||w(Q,6))continue;const he=P(Q,6,1800);if(!he)continue;const xe=(he[1]+10)/Z;xe>F&&(F=xe,X=Q),k&&Z<1580&&he[1]>8&&ee.length<11&&Ce(...Q)>=.105&&ee.push(Q)}X&&_.push({i:K,c:W,s:A,centre:X,bands:ee.filter(Z=>Z!==X)})}for(let K=0;K<=11&&L.length<ne;K++)for(const{i:H,c:W,s:A,centre:F,bands:X}of _){if(L.length>=ne)break;if(K>X.length)continue;const ee=K===0?F:X[(H+K-1)%X.length],Z=ee===F?d?3:6:d?1:2;for(let Q=0;Q<Z&&L.length<ne;Q++){const he=(Q-(Z-1)/2)*6.9+2*Math.sin(Q*5+H),xe=V()*12-6;let fe=[ee[0]-A*he+W*xe,ee[1]+W*he+A*xe];if(!q(...fe)||w(fe,6))continue;let ge=P(fe,6,1800);if(!ge)continue;if(K>0&&ye.contains(fe)){const Qe=((H+Q+K)%2?1:-1)*(9+xe*.48),Ve=[fe[0]+W*Qe,fe[1]+A*Qe],Ke=ye.contains(Ve)&&!w(Ve,6)&&P(Ve,6,1800);Ke&&Math.abs(Ke[1]-ge[1])<7&&(fe=Ve,ge=Ke)}const{isConifer:ae,color:de}=ue(fe),[Me,te,De]=ge,Fe=11.5+V()*10;D.push([Me,te+Fe*.45,De,(ae?7.8:9.4)+V()*2.8,Fe,1,0,de]),L.push(fe),T.add(fe)}}}const G=L.length,Se={left:640},ve=ea(p).map(R=>Ys(R,null,Se));if(b.length||e.coverGrid?.length||$){const R=Math.min(me,L.length+(d?32:96)),ne=(H,W)=>q(H,W,!0),_=[];for(const H of ve){if(H.bridge||H.tunnel||H.ramp||H.motorroad||!(H.width>=2&&H.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(H.roadClass))continue;let W=6;for(let A=1;A<H.points.length;A++){const[F,X]=H.points[A-1],ee=H.points[A][0]-F,Z=H.points[A][1]-X,Q=Math.hypot(ee,Z);if(Q>0&&Q<2e3){for(;W<Q;W+=11)for(const he of[-1,1]){const xe=he*(H.width/2+5.7),fe=[F+(W*ee-xe*Z)/Q,X+(W*Z+xe*ee)/Q],ge=U(fe);ge>142&&ge<480&&_.push({p:fe,dist:ge,ux:ee/Q,uy:Z/Q})}W-=Q}}}let K=0;for(const{p:H,ux:W,uy:A}of _.sort((F,X)=>F.dist-X.dist)){if(L.length>=R||++K>1200)break;const[F,X]=H;ne(F,X)&&ne(F-2*W,X-2*A)&&ne(F+2*W,X+2*A)&&oe(H,600,!0)}}const je=k?3800:2300;if($||b.length||e.coverGrid?.length)for(let R=0;R<je&&L.length<me;R++){const ne=R*2.39996323,_=145+450*V(),K=a[0]+_*Math.cos(ne),H=a[1]+_*Math.sin(ne);if(!q(K,H))continue;const W=4+Math.floor((k?10:9)*V());for(let A=0;A<W;A++){const F=K+V()*34-17,X=H+V()*24-12;q(F,X)&&oe([F,X])}}if(k)for(let R=0;R<5400&&L.length<me;R++){const ne=(R+317)*2.39996323,_=220+1360*Math.sqrt(V()),K=a[0]+_*Math.cos(ne),H=a[1]+_*Math.sin(ne);if(Ce(K,H)<.1||re(K,H)<=8||!q(K,H))continue;const W=2+Math.floor(4*V());for(let A=0;A<W&&L.length<me;A++){const F=K+V()*36-18,X=H+V()*36-18;Ce(F,X)>=.095&&q(F,X)&&oe([F,X],1650)}}const we=En(a,601);L.forEach((R,ne)=>{U(R)<=606&&we.add({points:[R,R]},D[ne][3]/2,!0)});const ze=(R,ne)=>{if(we.blocked(R,ne))return;const _=P(R,ne,600,0);return _&&{y:_[1]}};for(const R of ve){if(O.length>=(d?28:70))break;const ne=R.width||5;if(R.bridge||R.tunnel||R.ramp||R.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(R.roadClass)||ne<2||ne>17||!R.points?.length)continue;let _=Ds,K=0,H;for(let W=1;W<R.points.length;W++){const[A,F]=R.points[W-1],X=R.points[W][0]-A,ee=R.points[W][1]-F,Z=Math.hypot(X,ee);if(Z>0&&Z<3e3){for(;_<Z&&!(O.length>=(d?28:70));_+=Vt,K+=Vt){const Q=Fs(ne),he=[A+(_*X-Q*ee)/Z,F+(_*ee+Q*X)/Z];if(U(he)+bn<=po){const Fe=t.find(Ve=>Ve.sign===1&&Ve.width===ne&&Ve.roadClass===R.roadClass&&Math.hypot(Ve.en[0]-he[0],Ve.en[1]-he[1])<.01);if(!Fe){H=null;continue}const Qe={...Fe,station:K,near:!0};H&&!H.near&&Jo(H,Qe,ze,B,4),H=Qe;continue}const xe=P(he,bn,600,0);if(!xe||O.some(Fe=>Math.hypot(Fe[0]-he[0],Fe[1]-he[1])<28))continue;O.push(he);const[fe,ge,ae]=xe,de=10.9+.9*Math.sin(he[0]+he[1]),Me=Math.PI/2-Math.atan2(ee,X)-i*Math.PI/180;N.push([fe,ge+de*.5-.35,ae,.34,de+.7,.34,Me,7960171]),B.push([fe,ge+de-.6,ae,2.3,.22,.22,Me,5262920]);const te=[-.91,-.49,.49,.91].map(Fe=>[fe+Math.cos(Me)*Fe,ge+de-.37,ae-Math.sin(Me)*Fe,.13,.24,.13,0,7831413]);B.push(...te);const De={station:K,angle:Me,sign:1,en:he,top:ge+de-.25,studs:te};Jo(H,De,ze,B,4),H=De}_-=Z}}}function Pe(R,ne){R.name=ne,R.userData.siteBackdrop=R.userData.__noGtao=!0;const _=R.material.userData.crownLayer?D.reduce((K,H)=>Math.max(K,H[1]),-1/0)+190:56;R.onBeforeRender=(K,H,W)=>{R.geometry.setDrawRange(0,W.matrixWorld.elements[13]>=_?0:1/0)},j.add(R)}function Be(R,ne,_,K=fa(16777215)){const H=new xn(ne,K,R.length),W=new xa,A=new _e;R.forEach(([F,X,ee,Z,Q,he,xe,fe],ge)=>{W.position.set(F,X,ee),W.scale.set(Z,Q,he),R[ge][9]?W.quaternion.copy(R[ge][9]):W.rotation.set(0,xe,0),W.updateMatrix(),H.setMatrixAt(ge,W.matrix),H.setColorAt(ge,A.set(fe))}),Pe(H,_)}const Ae={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(D.length){const R=new kn;R.setAttribute("stand",new ks(new Float32Array(ce),3)),Be(D,R,"원경 수관",zc(M?Ae[u]??Ae.clear:0,f==="winter"))}N.length&&Be(N,new Zo(.5,.5,1,16),"원경 전주 몸통"),B.length&&Be(B,new Ko,"원경 줄기와 전주");const Ze=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),We=[];for(const R of x){if(We.length>(d?3500:9600))break;if(Ze.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(W=>U(W)<140||U(W)>600))continue;const ne=Ct(R,C,96);if(!ne)continue;const _=ne.rings.flat(),K=_.map(([W,A])=>n?.(W,A)??0),H=K.reduce((W,A)=>W+A,0)/K.length+Number(R.height);if(!(!Number.isFinite(H)||Math.max(...K)>=H)){for(const W of ne.faces)for(const A of W)We.push(_[A][0],H,_[A][1]);for(const W of ne.rings)for(let A=0;A<W.length;A++){const[F,X]=W[A],[ee,Z]=W.at(A-1),Q=Math.min(n?.(F,X)??0,n?.(ee,Z)??0)-.5;We.push(F,Q,X,F,H,X,ee,H,Z,F,Q,X,ee,H,Z,ee,Q,Z)}Ze.add(R)}}if(We.length){const R=new At;R.setAttribute("position",new tt(We,3)),R.computeVertexNormals(),Pe(new gt(R,fa(10328718,cn)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:L.length,poles:O.length,ridgeTrees:G},{group:j,dispose(){j.removeFromParent();for(const R of j.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();j.clear()}}):null}function Ac(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let s,c;const l={minimum:-1/0,ground:0};return(o,f)=>{if(o===s&&f===c||(s=o,c=f,l.minimum=-1/0,l.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(f)))return l;const u=o<0?-1:1,h=f<0?-1:1;let d=n-(o<0?1:0),g=i-(f<0?1:0),p=0;function m(v,b){l.minimum=Math.max(l.minimum,(b-.2)/v+1.7),v===1&&(l.ground=b)}for(;d>=0&&d+1<e.length&&g>=0&&g+1<a;){const v=o===0?1/0:e[o>0?d+1:d]/o,b=f===0?1/0:t[f>0?g+1:g]/f,x=Math.min(v,b,1),M=e[d+1]-e[d],k=t[g+1]-t[g],z=d*a+g,S=r.getZ(z),y=r.getZ(z+a+1),w=o/M-f/k;if(w!==0){const j=(e[d]/M-t[g]/k)/w;j>p&&j<x&&m(j,S+(y-S)*(o*j-e[d])/M)}const C=(o*x-e[d])/M,U=(f*x-t[g])/k,P=r.getZ(z+(C>U?a:1));if(m(x,S*(1-Math.max(C,U))+P*Math.abs(C-U)+y*Math.min(C,U)),x===1)break;v<=b&&(d+=u),b<=v&&(g+=h),p=x}return l}}const Je=16,Ln=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function jc({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...r);if(!Number.isFinite(c))return null;const l=(a?.full?.land||a?.land||[]).filter(k=>k.kind==="water"&&!k.channel&&k.points?.length>2).map(k=>{let z=1/0,S=1/0,y=-1/0,w=-1/0;for(const[C,U]of k.points)z=Math.min(z,C),y=Math.max(y,C),w=Math.max(w,U),S=Math.min(S,U);return{a:k,l:z-44,b:S-44,r:y+44,t:w+44}}),o=t*Math.PI/180,f=Math.cos(o),u=Math.sin(o),h=s?Sn/Je:16,d=2*h+1,g=new Float32Array(d*d),p=s?Ya(e.coast,r,t,Je):null,m=s&&e.coast?.length?[...(a?.land||[]).filter(k=>k.kind==="beach"),...a?.distantBeach||[]]:null,v=Ya(m,r,t,Je);let b=0;function x(k,z){const S=Math.hypot(k,z);if(S>=2064||p?.(k,z))return 0;const y=r[0]-k*f-z*u,w=r[1]+k*u-z*f,C=Math.max(Math.abs(k)-n/2,Math.abs(z)-i/2);let U=Ln((C-Je)/32);if(s&&(U*=Ln((2064-S)/220)),v?.(k,z)&&(U*=.12),s||(U*=Ln((243-S)/55)*Ln((224-Math.max(Math.abs(y),Math.abs(w)))/45)),!U)return 0;for(const{a:N,l:O,b:L,r:E,t:V}of l){if(y<O||y>E||w<L||w>V)continue;const $=Math.sqrt(Xe(N,[y,w],!0));if(U=Math.min(U,Ln(($-23)/21)),U===0)break}if(!U)return 0;const P=S>2e3?2e3/S:1,j=r[0]+(y-r[0])*P,D=r[1]+(w-r[1])*P,B=e.edgeWeight?.(j,D)??1;return B?((e.surfaceElevation??e.elevation)(j,D)-c)*B*U:0}for(let k=-h;k<=h;k++)for(let z=-h;z<=h;z++){const S=x(k*Je,z*Je);if(!Number.isFinite(S))return null;g[(k+h)*d+z+h]=S,b=Math.max(b,Math.abs(S))}if(!s&&b<.25)return null;function M(k,z){if(s&&Math.max(Math.abs(k),Math.abs(z))>=Sn){const D=x(k,z);return Number.isFinite(D)?D:0}const S=k/Je+h,y=z/Je+h,w=Math.floor(S),C=Math.floor(y);if(w<0||w>=d-1||C<0||C>=d-1)return 0;const U=S-w,P=y-C,j=w*d+C;return(1-Math.max(U,P))*g[j]+Math.min(U,P)*g[j+d+1]+(U>P?(U-P)*g[j+d]:(P-U)*g[j+1])}return s&&(M.connected=!0),M}function No(e,t,r,n,i){let a=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=Sn&&(a=Math.min(a,e((t+n)/2,(r+i)/2)));for(let s=0;s<3;s++){const c=s===0?t:s===1?r:t-r,l=s===0?n:s===1?i:n-i,o=Math.max(c,l);for(let f=(Math.floor(Math.min(c,l)/Je)+1)*Je;f<o;f+=Je){const u=(f-c)/(l-c);a=Math.min(a,e(t+(n-t)*u,r+(i-r)*u))}}return a}function xo(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([l])=>l!=="normal"),n=r.map(()=>[]),i=e.attributes.position,a=l=>r.flatMap(([,o])=>Array.from(o.array.subarray(l*o.itemSize,(l+1)*o.itemSize))),s=l=>{let o=0;for(let f=0;f<r.length;f++){const u=r[f][1].itemSize;for(let h=0;h<u;h++,o++)n[f].push(o===1?l[o]+t(l[0],l[2]):l[o])}};function c(l,o){if(o===3){for(let b=2;b<l.length;b++)s(l[0]),s(l[b-1]),s(l[b]);return}const f=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of l)u=Math.min(u,f(b)),h=Math.max(h,f(b));const d=Math.round((u+h)/(2*Je))*Je;if(d<=u+1e-5||d>=h-1e-5)return c(l,o+1);const g=[],p=[];let m=l.at(-1),v=f(m)-d;for(const b of l){const x=f(b)-d;if(v*x<0){const M=v/(v-x),k=m.map((z,S)=>z+(b[S]-z)*M);g.push(k),p.push(k)}x<=0&&g.push(b),x>=0&&p.push(b),m=b,v=x}g.length>=3&&c(g,o),p.length>=3&&c(p,o)}for(let l=0;l<i.count;l+=3)c([a(l),a(l+1),a(l+2)],0);r.forEach(([l,o],f)=>e.setAttribute(l,new Cn(new o.array.constructor(n[f]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Uc(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let a=0;a<r.length;a+=3){const s=3*r[a],c=3*r[a+1],l=3*r[a+2],o=t[l]-t[c],f=t[l+1]-t[c+1],u=t[l+2]-t[c+2],h=t[s]-t[c],d=t[s+1]-t[c+1],g=t[s+2]-t[c+2],p=f*g-u*d,m=u*h-o*g,v=o*d-f*h;for(let b=a;b<a+3;b++){const x=3*r[b];n[x]+=p,n[x+1]+=m,n[x+2]+=v}}for(let a=0;a<n.length;a+=3){const s=n[a],c=n[a+1],l=n[a+2],o=1/(Math.sqrt(s*s+c*c+l*l)||1);n[a]=s*o,n[a+1]=c*o,n[a+2]=l*o}const i=new Cn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function ya(e,t,r=!1,n=!1){const{width:i,height:a}=e.parameters,s=t.connected?Sn/Je:16,c=v=>{if(t.connected)return ni(n?Math.max(v/2,2112):v/2,Je);const b=[-v/2];for(let x=-s;x<=s;x++)Math.abs(x*Je)<v/2&&b.push(x*Je);return b.push(v/2),b},l=c(i),o=c(a),f=[],u=[],h=[],d=o.length;function g(v,b){const x=r?v:-v,M=-b,k=f.length/3;return f.push(x,M,t(v,b)),u.push(x/i+.5,M/a+.5),k}for(const v of l)for(const b of o)g(v,b);function p(v,b,x){r?h.push(v,x,b):h.push(v,b,x)}for(let v=0;v<l.length-1;v++)for(let b=0;b<d-1;b++){const x=v*d+b,M=x+d,k=x+d+1,z=x+1,S=l[v],y=o[b],w=l[v+1],C=o[b+1];if(w-S===Je&&C-y===Je||Math.max(Math.abs(S),Math.abs(y),Math.abs(w),Math.abs(C))>s*Je){p(x,M,k),p(x,k,z);continue}const U=Je*(Math.floor(S/Je)-Math.floor(y/Je));if(S-C>=U||w-y<=U){p(x,M,k),p(x,k,z);continue}const P=[[x,S,y],[M,w,y],[k,w,C],[z,S,C]],j=[],D=[];for(let B=0;B<4;B++){const[N,O,L]=P[B],[,E,V]=P[(B+1)%4],$=O-L-U,Y=E-V-U;if($>=0&&j.push(N),$<=0&&D.push(N),$*Y<0){const se=g(O+(E-O)*$/($-Y),L+(V-L)*$/($-Y));j.push(se),D.push(se)}}for(const B of[j,D])for(let N=2;N<B.length;N++)p(B[0],B[N-1],B[N])}const m=new At;return m.setAttribute("position",new tt(f,3)),m.setAttribute("uv",new tt(u,2)),m.setIndex(h),Uc(m),m.parameters={...e.parameters},n&&!r&&(m.orbitSurface=Ac(l,o,m.attributes.position)),m}function Pc(e,t,r){if(!t)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const c=s.geometry,l=ya(c,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&r?.grain&&s.material?.isMeshBasicMaterial&&(xc(l,r),o=Mc(s,{...r,geometry:l})),n.set(s,{original:c,placed:l,reset:o}),s.geometry=l}const a=s=>i(s.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:c,placed:l,reset:o}]of n)o?.(),s.geometry===l&&(s.geometry=c),l.dispose();n.clear()}}function $a(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,s,c=!1)=>{const l=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(l>=0&&o>=0&&l<t&&o<t))return null;const f=4*(l+o*t),u=i[f],h=i[f+1],d=i[f+2];return i[f+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:c&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{r.width=r.height=0}}const Nn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Vo=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(Nn),qt=po;function Bc({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:c,renderer:l,season:o,layout:f,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const g=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=vi(g),m=l?.capabilities?.maxTextureSize??4096;if(p<2||m<1024)return null;const v=p===2||m<2048,b=v?6:12,x=v?28:64,M=A=>rn(A,n,i),k=r||f?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Nn),{visual:y}=ia({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),w=Hs(y,M,a,s,i),C=Vo(z.buildings,e.buildings,e.extra),U=Vo(z.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(Nn),j=[...U.filter(A=>A.kind==="wood"),...P],D=U.filter(A=>A.kind==="field"),B=(A,F)=>{if(!r&&!f?.level)return 0;const X=k(A+4,F),ee=k(A-4,F),Z=k(A,F+4),Q=k(A,F-4);return[X,ee,Z,Q].every(Number.isFinite)?Math.hypot(X-ee,Z-Q)/8:0};let N=P.length>0;if(!N&&(r||f?.level))for(let A=0;A<16;A++){const F=A*Math.PI/8;if(B(85*Math.cos(F),85*Math.sin(F))>=.14){N=!0;break}}const O=v?N?108:38:N||j.length?320:180,L=[],E=[],V=[],$=[],Y=[];function se(A,F=0,X=!0,ee=!1){let Z=1/0,Q=-1/0,he=1/0,xe=-1/0;for(const[ae,de]of A.points)Z=Math.min(Z,ae),Q=Math.max(Q,ae),he=Math.min(he,de),xe=Math.max(xe,de);const[fe,ge]=i;fe<Z-qt-F||fe>Q+qt+F||ge<he-qt-F||ge>xe+qt+F||L.push({row:A,l:Z-F,r:Q+F,b:he-F,t:xe+F,pad:F,closed:X,fence:ee})}for(const A of[...C,...(e.distantBuildings||[]).filter(Nn)])se(A,.45);for(const A of[...U,...(t?.coast||[]).filter(Nn)])(!A.kind||A.ocean||["water","beach"].includes(A.kind))&&se(A,1);for(const A of Vo(z.roads,y.roads,e.distantRoads))se(A,(A.width||5)/2+.45,!1);for(const A of w)se({points:[A.a,A.b]},A.width/2+.22,!1,A.kind==="fence");for(const A of e.gates||[])se({points:[A]},2.5,!1);for(const A of e.gaps||[])se({points:[[A.west,A.north],[A.east,A.north],[A.east,A.south],[A.west,A.south]]});f?.group?.traverse?.(A=>{for(const F of A.userData.treeShadows||[])E.push(F)});function ce(A,F,X=!1,ee=!1,Z=null){const[Q,he]=A,[xe,fe]=M(A);if(Math.hypot(xe,fe)+F>qt||Math.max(Math.abs(Q),Math.abs(he))+F>St||Math.abs(xe)<a/2+15+F&&Math.abs(fe)<s/2+15+F)return;for(const te of L){if(Q+F<te.l||Q-F>te.r||he+F<te.b||he-F>te.t||X&&te.fence)continue;if((te.row.points.length===1?(Q-te.row.points[0][0])**2+(he-te.row.points[0][1])**2:Xe(te.row,A,te.closed))<=(te.pad+F)**2)return}const ge=ee?.61:1;if(E.some(te=>te!==Z&&(te.x-xe)**2+(te.z-fe)**2<((te.r+F)*ge+(ee?0:.28))**2))return;const ae=k(xe,fe);if(!Number.isFinite(ae))return;const de=ee?1.35:.65,Me=ee?.35:.1;for(const[te,De]of[[F,0],[0,F],[-F,0],[0,-F]]){const Fe=k(xe+te,fe+De);if(!Number.isFinite(Fe)||Math.abs(Fe-ae)>F*de+Me)return}return{x:xe,y:ae,z:fe,r:F,phase:Q*2.137+he*4.711}}let ue=0;const me=w.filter(A=>A.kind==="fence").sort((A,F)=>{const X=((A.a[0]+A.b[0])*.5-i[0])**2+((A.a[1]+A.b[1])*.5-i[1])**2,ee=((F.a[0]+F.b[0])*.5-i[0])**2+((F.a[1]+F.b[1])*.5-i[1])**2;return X-ee}),ye=v?2.4:2;for(const A of me){if(ue>=x)break;const[F,X]=A.a,ee=A.b[0]-F,Z=A.b[1]-X,Q=Math.hypot(ee,Z),he=Math.max(1,Math.ceil(Q/ye)),xe=A.height??1.4,fe=A.agri?.075:.095,ge=A.agri?4020292:5988711,ae=A.agri?6060131:9212568;for(let de=0;de<=he&&ue<x;de++){const Me=ce([F+ee*de/he,X+Z*de/he],.12,!0);if(!Me)continue;const{x:te,y:De,z:Fe}=Me;E.push(Me),ue++,$.push([te,De+xe*.5-.11,Fe,fe,xe+.22,fe,0,ge],[te,De+xe+.02,Fe,fe*1.34,.06,fe*1.34,0,ae])}}const le=(A,F)=>A[0]-F[0]||A[1]-F[1],Ce=ea(S);let re=Ce;Ce.length===S.length?y.roads!==S&&(re=ea(y.roads)):Ce.some(A=>A.points.length>2)&&(re=ia({roads:Ce}).visual.roads);const q=[],ie=[];for(const A of re){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!["minor","service","tertiary","secondary"].includes(A.roadClass)||!(A.width>=2&&A.width<=14)||V.length>=b)continue;let F=Ds,X=0,ee;const Z=A.points.reduce((Q,he,xe,fe)=>xe?Q+Math.hypot(he[0]-fe[xe-1][0],he[1]-fe[xe-1][1]):0,0);for(let Q=1;Q<A.points.length&&V.length<b;Q++){const[he,xe]=A.points[Q-1],fe=A.points[Q][0]-he,ge=A.points[Q][1]-xe,ae=Math.hypot(fe,ge);if(ae>0&&ae<2e3){for(;F<ae&&V.length<b;F+=Vt)if(!(X+F<4||Z-X-F<4)&&!(F<4&&Q>1&&!Qo(A.points[Q-2],A.points[Q-1],A.points[Q]))&&!(ae-F<4&&Q+1<A.points.length&&!Qo(A.points[Q-1],A.points[Q],A.points[Q+1])))for(const de of[1,-1]){const Me=de*Fs(A.width),te=[he+(F*fe-Me*ge)/ae,xe+(F*ge+Me*fe)/ae];if(de===1&&Math.hypot(te[0]-i[0],te[1]-i[1])+bn>qt)break;const De=ce(te,bn);if(!De||V.some(qe=>Math.hypot(qe.x-De.x,qe.z-De.z)<23))continue;const{x:Fe,y:Qe,z:Ve}=De,Ke=8.65+.36*Math.sin(Fe+Ve),et=-Math.atan2(ge,fe)-n*Math.PI/180+Math.PI/2;V.push(De),$.push([Fe,Qe+Ke/2-.3,Ve,.21,Ke+.6,.21,0,10328462,!0],[Fe,Qe+Ke-.43,Ve,2.15,.13,.13,et,7169886]);for(const qe of[-.91,-.49,.49,.91])$.push([Fe+Math.cos(et)*qe,Qe+Ke-.25,Ve-Math.sin(et)*qe,.11,.24,.11,0,7831413]);const He={pos:De,en:te,sign:de,angle:et,width:A.width,roadClass:A.roadClass,station:X+F,top:Qe+Ke-.13,studs:$.slice(-4)};if(Jo(ee,He,(qe,J)=>ce(qe,J,!1,!1,ee.pos),$)&&q.push({points:[ee.en,te],bottom:Math.min(ee.top,He.top)-.62}),ee=He,ie.push(He),de===1&&Math.hypot(Fe,Ve)>po-Vt-bn)for(const qe of[-Vt,Vt]){if(He.station+qe<0||He.station+qe>Z)continue;const J=[te[0]+qe*fe/ae,te[1]+qe*ge/ae],[pe,be]=M(J);if(Math.hypot(pe,be)+bn<=po)continue;const Ye=k(pe,be);Number.isFinite(Ye)&&q.push({points:[te,J],bottom:Math.min(He.top,Ye+9.75)-.62})}E.push(De);break}X+=ae,F-=ae}}}const T=$a(c?.near),oe=$a(c?.far),G=(A,F,X=!1)=>T?.(A,F,X)??oe?.(A,F,X),Se=(A,F)=>A.some(X=>Xe(X,F,!0)===0),ve=U.filter(A=>A.kind==="grass").concat(j.flatMap(A=>(A.holes||[]).map(F=>({points:F}))));let je=13791;const we=()=>(je=je*16807%2147483647)/2147483647;function ze(A,F,X=!1,ee=!1){if(!ee&&(Us(e.coverGrid,A,F)||D.some(Q=>Xe(Q,A,!0)<=F*F)))return;const Z=ce(A,F,!1,X);if(Z){for(const Q of q)if(Xe(Q,A,!1)<(F+1.1)**2&&(Z.cap=Math.min(Z.cap??1/0,Q.bottom-Z.y-1.85),Z.cap<2))return;return Z}}function Pe(A,F=!1){E.push(A);const{x:X,y:ee,z:Z,r:Q}=A,he=F?.58+Q*(.64+.46*we()):.48+Q*(.55+.5*we()),xe=F?Q*(.76+.22*we()):Q*(.72+.28*we());Y.push([X,ee-.15,Z,Q,he,xe,we()*6.283,new _e(.72+.24*we(),.75+.22*we(),.7+.22*we()),F?1:0,null,A.cap,A.phase])}const Be=[];for(const A of re){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!(A.width>=2&&A.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(A.roadClass))continue;const F=[];let X=6;for(let ee=1;ee<A.points.length;ee++){const[Z,Q]=A.points[ee-1],he=A.points[ee][0]-Z,xe=A.points[ee][1]-Q,fe=Math.hypot(he,xe);if(fe>0&&fe<2e3){for(;X<fe;X+=11){const ge=X;for(const ae of[-1,1]){const de=ae*(A.width/2+3.1),Me=[Z+(ge*he-de*xe)/fe,Q+(ge*xe+de*he)/fe],te=Math.hypot(Me[0]-i[0],Me[1]-i[1]);te<qt&&F.push({p:Me,dist:te})}}X-=fe}}F.sort((ee,Z)=>ee.dist-Z.dist||le(ee.p,Z.p)),F.forEach((ee,Z)=>Be.push({...ee,rank:Z}))}for(const{p:A}of Be.sort((F,X)=>F.rank-X.rank||F.dist-X.dist||le(F.p,X.p))){if(Y.length>=(v?16:32))break;if(Se(D,A))continue;const F=ze(A,1.32+we()*1.15);!F||Y.some(([X,,ee])=>Math.hypot(F.x-X,F.z-ee)<8)||Pe(F,Y.length%4===1)}const Ae=Y.length;let Ze=0;const We=Math.min(O-Y.length,v?24:84);for(const A of Or(D,i,qt,We)){const F=ze(A,1.18,!1,!0);if(F&&(F.cap=Math.min(F.cap??1/0,3.1+.42*Math.sin(F.phase)),Pe(F),++Ze>=We))break}const R=v?N?920:380:N||j.length?2600:1100;if(T||oe||j.length||e.coverGrid?.length||N)for(let A=0;A<R&&Y.length<O;A++){const F=A*2.399963,X=16+116*Math.sqrt(we()),ee=i[0]+X*Math.cos(F),Z=i[1]+X*Math.sin(F),Q=[ee,Z],[he,xe]=M(Q),fe=B(he,xe)>=.15,ge=Se(j,Q);if(!ge&&Se(ve,Q))continue;const ae=ge||Kt(e.coverGrid,ee,Z)>=.52;if(!ae&&Kt(e.coverGrid,ee,Z,"grass")>.5)continue;if(!ae){if(fe&&!T&&!oe){if(C.some(Me=>Xe(Me,Q,!0)<225))continue}else if(!G(ee,Z,fe)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Me,te])=>G(ee+Me,Z+te,fe)).length<(fe?2:3))continue}const de=ze(Q,1.25+(ae?2.85:2.35)*we(),ae||fe);de&&Pe(de,we()<(fe||Se(P,Q)?.54:.44))}if(!Y.length&&!$.length)return null;const ne=new An,_=new xa,K=new _e;ne.name="근경 식생·도로변 시설",ne.userData.siteBackdrop=!0,ne.userData.counts={trees:Y.length,roadside:Ae,poles:V.length,posts:ue},Ze&&(ne.userData.counts.orchardTrees=Ze),ne.position.set(a/2,0,s/2),ne.scale.x=-1;function H(A,F,X,ee){const Z=new xn(F,X,ee.length);Z.name=A,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,ee.forEach(([Q,he,xe,fe,ge,ae,de,Me],te)=>{_.position.set(Q,he,xe),_.scale.set(fe,ge,ae),ee[te][9]?_.quaternion.copy(ee[te][9]):_.rotation.set(0,de,0),_.updateMatrix(),Z.setMatrixAt(te,_.matrix),Z.setColorAt(te,K.set(Me))}),F.morphAttributes.position&&(ee.forEach((Q,he)=>Z.setMorphAt(he,{morphTargetInfluences:[Q[8]?1:0]})),Z.morphTexture.needsUpdate=!0),ne.add(Z)}$.length&&H("도로변 전주·울타리 기둥",Kr($),new sn,$);let W;if(Y.length){const A=ei(ne,null);ne.userData.applySeason({season:o});const F=[],X=[Y.filter(ee=>!ee[8]),Y.filter(ee=>ee[8]===1)];!Ze&&(!X[0].length||!X[1].length)&&(X[0]=Y.filter((ee,Z)=>Z%2===0),X[1]=Y.filter((ee,Z)=>Z%2===1));for(let ee=0;ee<2&&ee<Y.length;ee++){const Z=X[ee];if(!Z.length)continue;const Q=ee===1,he=Rl(Q,v);let xe=0;for(let ge=1;ge<he.pos.length;ge+=3)xe=Math.max(xe,he.pos[ge]);for(const ge of Z)ge[10]&&(ge[4]=Math.min(ge[4],ge[10]/xe)),F.push({x:ge[0],z:ge[2],r:ge[3],h:xe*ge[4],evergreen:Q,phase:ge[11]});la(ne,"근경 수목",he,A,Q?"pine":"broad");const fe=ne.children.at(-1);ne.remove(fe),fe.geometry.setAttribute("treePhase",new ks(Float32Array.from(Z,ge=>ge[11]),1)),H(fe.name,fe.geometry,fe.material,Z)}if(delete ne.userData.treeShadows,l?.domElement&&(W=Js([],F,k)),W){if(r||f?.level){const ee=W.mesh.geometry;W.mesh.geometry=ya(ee,k,!0),ee.dispose()}W.mesh.name="근경 수목 그림자",W.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),ne.add(W.mesh)}}return{group:ne,poleEnds:ie,dispose(){ne.removeFromParent(),W&&(ne.remove(W.mesh),W.dispose(),W=null);for(const A of ne.children)A.dispose(),A.geometry.dispose(),A.material.dispose();ne.clear()}}}const ua=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Vn=512,To=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Dc=`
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
}`,Fc=`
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
}`,Ic=`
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
}`;function Ka(e,t){const r=new zs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=Ot,n.magFilter=Ot,n.wrapS=Pa,n.wrapT=Pa,n.generateMipmaps=!1;return r}function Rc(e,t){const r=t?.image;if(!e?.render||!r?.width||!r?.height)return null;const n=Math.max(64,Math.min(1024,r.width>=512?r.width>>1:r.width)),i=Math.max(64,Math.min(1024,r.height>=512?r.height>>1:r.height)),a=Ka(n,i),s=Ka(n,i),c=new At;c.setAttribute("position",new tt([-1,-1,0,3,-1,0,-1,3,0],3));const l=new _i(-1,1,1,-1,0,1),o=new Ni,f=new gt(c,null);f.frustumCulled=!1,o.add(f);const u=new Uo({glslVersion:Po,vertexShader:To,fragmentShader:Dc,uniforms:{nearMap:{value:t},texel:{value:new Tt(1/r.width,1/r.height)}},depthTest:!1,depthWrite:!1}),h=new Uo({glslVersion:Po,vertexShader:To,fragmentShader:Fc,uniforms:{featA:{value:s.textures[0]},featB:{value:s.textures[1]},stepUv:{value:new Tt(1/n,1/i)}},depthTest:!1,depthWrite:!1}),d=new Uo({glslVersion:Po,vertexShader:To,fragmentShader:Ic,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Tt(1/n,0)}},depthTest:!1,depthWrite:!1}),g=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,f.material=u,e.setRenderTarget(s),e.render(o,l),f.material=h,e.setRenderTarget(a),e.render(o,l),f.material=d,e.setRenderTarget(s),e.render(o,l),d.uniforms.srcA.value=s.textures[0],d.uniforms.srcB.value=s.textures[1],d.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(o,l)}catch{return a.dispose(),null}finally{e.setRenderTarget(g),e.autoClear=p,s.dispose(),u.dispose(),h.dispose(),d.dispose(),c.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:i,bytes:n*i*4*2,dispose(){a.dispose()}}}const Ec=`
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
};`;async function Lc(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Ec],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const c=()=>{r?.removeEventListener("abort",l),i.terminate(),URL.revokeObjectURL(n)},l=()=>{c(),s(new DOMException("Aborted","AbortError"))};if(r?.aborted){l();return}r?.addEventListener("abort",l,{once:!0}),i.onmessage=o=>{c(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{c(),a(null)},i.postMessage({urls:e,size:t})})}async function _c(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let c=0;c<e.length;c++){const l=await fetch(e[c],{mode:"same-origin",credentials:"omit",signal:r});if(!l.ok)throw new Error("material");const o=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,t,t).data,c*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function Nc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=ua.map(c=>new URL(`./ground-pbr/512/${c}.jpg`,n).href),a=await Lc(i,Vn,e)??await _c(i,Vn,e),s=new Vi(a,Vn,Vn,ua.length);return s.wrapS=s.wrapT=On,s.generateMipmaps=!0,s.minFilter=ln,s.magFilter=Ot,s.anisotropy=t,s.needsUpdate=!0,s}function Vc(e,t,r,n){const i=e.domElement;let a,s=!1,c=t;const l={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new ot(...n.dir).normalize()}};let o=!1,f=!1,u=null;function h(v){f||(c=v,!(s||!v?.near?.texture)&&(u?.dispose(),u=Rc(e,v.near.texture),l.scanWeightA.value=u?.weightA??null,l.scanWeightB.value=u?.weightB??null,l.scanWeightsReady.value=u?1:0))}h(t);async function d(){const v=a=new AbortController,{signal:b}=v,x=setTimeout(()=>v.abort(),14e3);try{const M=e.capabilities.getMaxAnisotropy?.()||1,k=await Nc(b,M);if(f||b.aborted)throw k.dispose(),new Error("aborted");l.scanDetail.value=k,l.scanReady.value=1,i.dataset.groundDetail=`${Vn}x${ua.length}`,r()}catch{!f&&!s&&a===v&&(i.dataset.groundDetail="fallback")}finally{clearTimeout(x)}}function g(){a?.abort(),a=null,l.scanReady.value=l.scanWeightsReady.value=0,l.scanDetail.value?.dispose(),l.scanDetail.value=null,u?.dispose(),u=null,l.scanWeightA.value=l.scanWeightB.value=null,o&&delete i.dataset.groundDetail,o=!1}function p(){s=!0,g()}function m(){if(!(!s||f)){s=!1;try{h(c)}catch{u=null}r()}}return i.addEventListener?.("webglcontextlost",p),i.addEventListener?.("webglcontextrestored",m),{uniforms:l,updateAtlas(v){h(v)},consider(v){o||f||s||Math.abs(v.position.y)>260&&v.matrixWorld.elements[9]>.7||(o=!0,i.dataset.groundDetail="loading",d())},dispose(){f=!0,i.removeEventListener?.("webglcontextlost",p),i.removeEventListener?.("webglcontextrestored",m),c=null,g()}}}const Za=`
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
`;async function Tc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([xi(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:c,type:l}=new r().parse(i);if(s!==1024||c!==512||a.length!==4*s*c)return null;const o=new zn(a,s,c,Ti,l);return o.colorSpace=Wi,o.wrapS=On,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=ln,o.magFilter=Ot,o.needsUpdate=!0,new Gn({side:Cs,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new _e},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ja(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Wc({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,s=null,c=null,l=null,o=null,f,u=!1;function h(){a++,s&&n.material===c&&(n.material=s),s=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function g(){if(!l){const v=o=new AbortController;f=setTimeout(()=>v.abort(),12e3),l=Tc(v.signal).then(b=>b&&(u||v.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):c=b).catch(()=>null).finally(()=>clearTimeout(f))}return l}async function p(v,b=v){const x=s?.uniforms??n?.material?.uniforms,M=x?.night?.value||(x?.cover?.value??0)>.5;if(u||M||!n||i?.dataset?.aerial!=="active"||!Ja(v,b))return h(),!1;const k=++a,z=n.material,S=c||await g();if(!S||u||k!==a||i.dataset.aerial!=="active"||n.material!==z||!Ja(v,b))return!1;z!==S&&(s=z);const y=S.uniforms;return y.horizon.value.copy(s.uniforms?.horizon?.value??new _e(12374749)),y.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),y.targetAlt.value=v.alt*Math.PI/180,n.material=S,r?.(),!0}function m(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(f),o?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=l=o=null)}return{show:p,pause:h,dispose:m}}const Qa=[60,80],co=`smoothstep(${Qa[0]}.,${Qa[1]}.,length(blendView))`,Wo=new WeakMap;function oi(e){return Wo.has(e)||Wo.set(e,{value:0}),Wo.get(e)}function es(e,t=0){oi(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Oc(e,t,r,n,i){const a=new Map;function s(l){const o=t?.__neoTexCache?.near,f=l?.material;if(!o||f?.map!==o||!f.isMeshBasicMaterial||!f.transparent||!l.userData.siteBackdrop||a.has(l))return;const u=f.clone(),h=l.geometry.parameters,d=l.position,g=({position:p})=>new ot((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,m){f.onBeforeCompile.call(this,p,m),p.uniforms.yardAerialRadius=oi(e),p.vertexShader=`varying vec3 blendView;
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
      `)},l.material=u,a.set(l,()=>{l.material===u&&(l.material=f),u.dispose()})}for(const l of e.children)s(l);const c=l=>s(l.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const l of a.values())l();a.clear()}}const ha=Math.PI/180,Gc=2*Math.PI*6378137,Hc=Math.atan(Math.sinh(Math.PI))/ha,qc=19,Xc=(e,t)=>(e%t+t)%t,Nt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Yc(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function $c(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function ai(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Kc(e,t){return ai(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function si(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function ts(e,t,r,n,i){const{x:a,y:s,n:c,step:l}=Yc(e,t),o=n/l,f=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(c,Math.ceil(s+o)),g=u-f,p=d-h;if(g<1||p<1||g>c||g*p>i)return null;const m=(x,M)=>$c(e,(x-a)*l,(s-M)*l),v=[];for(let x=h;x<d;x++)for(let M=f;M<u;M++){const k={z:t,x:Xc(M,c),y:x},z=[m(M,x),m(M+1,x),m(M+1,x+1),m(M,x+1)];v.push(si({tile:k,col:M-f,row:x-h,inner:r,outer:n,corners:z},k,[0,0,1]))}const b={z:t,columns:g,rows:p,metresPerTile:l,west:(f-a)*l,north:(s-h)*l,corners:[m(f,h),m(u,h),m(u,d),m(f,d)]};return{cells:v,bounds:b}}function Zc(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:c=74}=e||{},{longitude:l,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![l,o,n,i,a,...r].every(Number.isFinite)||Math.abs(l)>180||Math.abs(o)>Hc||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(c)||c<0)return Nt("invalid");const f=o*ha,u=n%360*ha,h=Gc*Math.cos(f),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return Nt("extent");const g=ts(d,qc,0,i,c);if(!g)return Nt("budget");const p=g.cells;for(let m=s;m>=16;m--){const v=ts(d,m,i,a,c-p.length);if(!v)continue;const b=v.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:a,farZoom:m,near:p,far:b,nearGrid:g.bounds,farGrid:v.bounds,tiles:[...p,...b].map(x=>x.tile)}}return Nt("budget")}function Jc(e,t){if(e?.mode!=="aerial")return Nt(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return Nt("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],c=r[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return Nt("missing");if(!ai(s.tile,c.tile))return Nt("mismatch");const l=Kc(s.tile,c.source);if(!l)return Nt("mismatch");i.push(si(s,c.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function Qc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function ef({z:e,x:t,y:r}){const n=Qc(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const Lt=({z:e,x:t,y:r})=>[e,r,t].join("/"),$n=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function So(e){try{e?.close()}catch{return!1}}async function tf(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const c=await r(s,{signal:n});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(So(c),null):c}function nf(e,t,r){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){So(o);return}a=!0,clearTimeout(l),r.delete(c),n(o)}function c(){s(null),i.abort()}const l=setTimeout(c,t.timeoutMs);r.add(c),tf(e,t.fetchImpl,t.decode,i.signal).then(s,()=>s(null))})}function of(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:r.image},release(){s||(s=!0,--r.users===0&&(So(r.image),r.image=null))}}}function af({urlFor:e,fetchImpl:t,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:r,timeoutMs:n},s=new Set;let c=0;function l(){for(;c<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((g,p)=>{function m(){s.delete(v),g(null)}function v(){d.delete(m),c++,h().then(g,p).finally(()=>{c--,l()})}s.add(v),d.add(m),l()})}async function f(h,{signal:d,requireComplete:g=!1}={}){const p=Array.from(h,ef),m=new Set;let v=!1;const b=new Map,x=new Map,M=()=>{for(const w of m)w();m.clear()};function k(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(w,C){if(!e||!t||d?.aborted)return null;let U;try{U=e({...w,path:Lt(w)})}catch{return null}if(!U)return null;for(let P=0;P<C&&!v&&!d?.aborted;P++){const j=await nf(U,a,m);if(j)return{image:j,users:0}}return null}async function S(w){const C=$n(w),U=Lt(C);return b.has(U)||b.set(U,o(()=>z(C,1),m).then(P=>(x.set(U,P),P))),b.get(U)}async function y(w,C,U=!1){const P=[];for(const B of w){const N=Lt(B);x.has(N)||(x.set(N,null),P.push(B))}let j=0;async function D(){for(;j<P.length&&!v&&!d?.aborted;){const B=P[j++],N=await o(()=>z(B,C),m);x.set(Lt(B),N),U&&!N&&!v&&!d?.aborted&&(!B.z||!await S(B))&&(v=!0,M())}}await Promise.all(Array.from({length:Math.min(i,P.length)},D)),k()}k(),d?.addEventListener("abort",M,{once:!0});try{const w=new Set(p.map(Lt)),C=g&&!p.some(j=>j.z>0&&w.has(Lt($n(j))));if(await y(p,3,C),v)return{tiles:p.map(()=>null),release(){}};const U=p.filter(j=>j.z>0&&!x.get(Lt(j)));U.length&&await y(U.map($n),1),k();const P=p.map(j=>{const D=x.get(Lt(j))||!j.z?j:$n(j),B=x.get(Lt(D));return B?of(j,D,B):null});return{tiles:P,release(){for(const j of P)j?.release()}}}finally{d?.removeEventListener("abort",M);for(const w of x.values())w&&!w.users&&So(w.image);x.clear()}}async function u(h,d){return(await f([h],d)).tiles[0]}return{loadTile:u,loadTiles:f}}const sf=af({urlFor:({path:e})=>Ii({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),gn=256;function Kn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function rf(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function lf(e,t,r,n=.35){const i=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let c=1;c<r-1;c++)for(let l=1;l<t-1;l++){const o=c*a+l*4;for(let f=0;f<3;f++){const u=o+f;e[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function ns(e,t,r,n,[i,a],s,c=!1){const l=document.createElement("canvas");l.width=e.columns*gn,l.height=e.rows*gn;try{const o=l.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:g,row:p}=t[d],{bitmap:m,sx:v,sy:b,sw:x,sh:M}=r[n+d];o.drawImage(m,v,b,x,M,g*gn,p*gn,gn,gn)}if(c){const d=o.getImageData(0,0,l.width,l.height);lf(d.data,l.width,l.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const f=new wo(l);s.push(f),f.colorSpace=Mo,f.flipY=!1;const u=e.west+i,h=e.north+a;return{texture:f,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw l.width=l.height=0,o}}async function cf({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if(Kn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Zc({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:c}=rf(n);let l,o=!1;try{l=await sf.loadTiles(i.tiles,{signal:n,requireComplete:!0}),Kn(n);const f=Jc(i,l);if(f.mode!=="aerial")return null;const u=ns(f.nearGrid,f.near,l.tiles,0,a,s,!0),h=ns(f.farGrid,f.far,l.tiles,f.near.length,a,s);return Kn(n),n?.addEventListener("abort",c,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:c}}catch(f){if(Kn(n),f?.name==="AbortError")throw f;return null}finally{l?.release(),o||c()}}const os=3;function ff({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-os,outer:e+os,x:t/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function uf(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function hf(e,{near:t,far:r}){const n=i=>new Tn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Tt(e.x,e.z)},blendGrid:{value:new Tn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new Tt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function Zn(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function df(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v12:"+t+a+i,n.onBeforeCompile=function(s,c){if(e.onBeforeCompile.call(this,s,c),Object.assign(s.uniforms,r),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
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
  `)},n}function pf({ground:e,group:t,options:r,atlas:n,detail:i,verify:a}){const s=ff(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=uf(n,s),l=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new ot(.49,.72,.49)}}:null,o={...hf(s,c),...l,...i?.uniforms},f=[];if(r.yards?.length){const p=r.yards.map(v=>new Tn(...v));for(;p.length<8;)p.push(p[0]);o.hallBoxes={value:p};const m=Wr(r.yardEdges,r.offset||[0,0]).map(v=>new Tn(...v));for(;m.length<8;)m.push(new Tn(1e4,1e4,0,0));o.yardEdges={value:m},o.roadCast={value:new Tt(...Tr(c.near,r.yardRoads,r.offset||[0,0]))}}const u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:m,mat:v}of f)p.material===v&&(p===e&&(m.map=v.map),p.material=m),v.dispose()}}function g(p,m){const{material:v}=p;if(Array.isArray(v)||p.isInstancedMesh)throw Error("unsupported surface");const b=df(v,m,o);f.push({mesh:p,material:v,mat:b})}try{g(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;if(m.roadInfo)g(p,"road");else if(m.parking)g(p,"parking");else{if(m.edge)return;m.cover?g(p,"cover"):p.name==="지도 해변"?g(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&g(p,"shadow")}});for(const p of f)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,m,v,...b){u?.call(this,p,m,v,...b),i.consider(v)}),{restore:d}}catch(p){throw d(),p}}function mf(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let f=0;;f++){const u=n.getError();if(u===n.NO_ERROR)break;if(f>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new zs(2,2),a=e.getRenderTarget(),s=e.debug,c=s.onShaderError,l=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=l,s.onShaderError=c,i.dispose()}}function Jn(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function gf(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const Qn=new WeakMap;function vf(e,t,r){let n=Qn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),c=cf({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:c},Qn.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Qn.get(e)!==n||(Qn.delete(e),n.controller.abort())}}}function xf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a},s,c){const l=n.domElement;let o,f,u,h,d,g=0;function p(y){!l?.dataset||l.dataset.aerial===y||(l.dataset.aerial=y,l.dispatchEvent(new Event("neo-aerial")))}function m(){d?.dispose(),d=null,o?.release(),o=null}let v;function b(y,w,C,U,P){try{y.nature=Bc({...w,w:i,d:a,level:C.level,atlas:P,renderer:n,sun:U,layout:C}),y.nature&&e.add(y.nature.group)}catch{y.nature?.dispose(),y.nature=null}try{const j=Cc({...w,nearPoles:y.nature?.poleEnds,w:i,d:a,level:C.level,atlas:P,renderer:n,sun:U});j&&(j.group.name="site-horizon-belt",e.add(j.group),y.horizon=j)}catch{y.horizon=null}}function x(){v?.nature?.dispose(),v?.horizon?.dispose(),v=null}function M(y,w){x(),!(!y?.data||!w||y.regional||f)&&(v={},b(v,y,w,y.sun))}function k(){x(),++g,es(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),p("off")}function z(){k(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const y=o;o=null,y&&queueMicrotask(y.release)}function S(y,w,C){x();const{pin:U,offset:P=[0,0],bearing:j=180,data:D}=y;if(!w||!D||!U||y.regional||!ja(globalThis.location)){z(),M(y,w);return}if(u===y){M(y,w),p("fallback");return}u=null;const B=[U.latitude,U.longitude,...P].join("/"),N=++g;B!==o?.key&&(m(),o=vf(l,B,{pin:U,offset:P,bearing:j})),p("loading"),o.pending.then(O=>{if(N===g){try{if(!O||!ja(globalThis.location)){u=y,m(),M(y,w),p("fallback"),c();return}const L=n.capabilities.getMaxAnisotropy?.()||1;for(const Y of[O.near?.texture,O.far?.texture])Y&&Y.anisotropy!==L&&(Y.anisotropy=L,Y.needsUpdate=!0);const E={w:i,d:a,bearing:j,offset:P,radius:gf(D),yardEdges:D.walkFronts,yardRoads:D.roads,yards:_r(D.buildings,P)},V=!y.day||y.day==="now"?Jn(j):y.sun;d?d.updateAtlas?.(O):d=Vc(n,O,c,V?.dir?V:Jn(j)),V?.dir&&d.uniforms.scanLight.value.set(...V.dir).normalize(),f={layer:pf({ground:s,group:w.group,options:E,atlas:O,detail:d,verify:()=>mf(n,e,r)}),layout:w},b(f,y,w,V,O),w.setAerial(!0,O),es(e,E.radius),(!y.day||y.day==="now")&&C(Jn(j)),p("active"),h??=Wc({skyScene:t,renderer:n,wake:c}),h.show(Jn(j),y).catch(()=>h?.pause())}catch{const L=!!f;z(),u=y,L&&C(y.sun),M(y,w),p("fallback")}c()}})}return{pause:k,show:S,showVector:M,dispose:z}}const Wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},as={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function bf(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const c=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){c.close();return}const l=new qi(c);l.flipY=!1,l.colorSpace=Mo,l.wrapS=On,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const Oo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function yf(e){return()=>(e=e*16807%2147483647)/2147483647}function wf(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new zn(t,128,128,Ms);return r.wrapS=r.wrapT=On,r.generateMipmaps=!0,r.magFilter=Ot,r.minFilter=ln,r.needsUpdate=!0,r}const ii=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Mf({profile:e,weather:t,night:r,season:n,mapped:i,grain:a,haze:s,horizon:c,lightDir:l,join:o}){return new Gn({side:Cs,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:c},night:{value:r},cover:{value:e.clouds},lightDir:{value:l},sky:{value:r?new _e(529970):new _e(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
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
      }`})}function kf(e,t,r,n){const i=e.material,a=e.material=i.clone();return a.blending=Gi,a.blendSrcAlpha=Hi,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,c){i.onBeforeCompile.call(this,s,c),s.uniforms.siteJoin=t,s.uniforms.siteGrain=r,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Sf({w:e,d:t,h:r,size:n,weather:i,night:a,grain:s,haze:c,time:l}){const o=new gt(new kn(n*14,n*14),new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:c,time:l,height:{value:r},size:{value:n},halfSize:{value:new Tt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function zf({size:e,w:t,d:r,h:n,weather:i,random:a,time:s,renderer:c,night:l}){const o=i==="snow",f=o?1:2,u=(c?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*f*3);for(let m=0;m<u;m++){const v=m*f*3;h[v]=a()-.5,h[v+1]=a(),h[v+2]=a()-.5,o||h.copyWithin(v+3,v,v+3)}const d=new At;d.setAttribute("position",new Cn(h,3));const g=new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:l},size:{value:e},room:{value:new ot(t/2+.35,n+.45,r/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new Xi(d,g):new Yi(d,g);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,r/2),p.renderOrder=6,p.frustumCulled=!1,p}function Cf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),c=Math.round(48+i*Math.sin(a)),l=72+e()*127+c*.51;for(let o=-2;o<=2;o++)for(let f=-2;f<=2;f++)o*o+f*f>2||t.set([l,l,l,255],((c+o)*96+s+f)*4)}const r=new zn(t,96,96);return r.generateMipmaps=!0,r.magFilter=Ot,r.minFilter=ln,r.needsUpdate=!0,r}function Af({group:e,w:t,d:r,size:n,season:i,random:a,weather:s},c,l){const o=As.clamp(n*.5,10,19)+6.5,f=i===Wn.winter;for(const u of[-1,0,1]){const h=new An;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),c.push({line:h,side:u});const d=(u?r:t)+o*1.4,g=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new xn(new Zo(.64,1,1,6),new sn({color:6508610}),g*9),m=new xn(new Zo(1,1,.085,16),new sn({color:s==="snow"?14213869:6577746}),g),v=new xn(new kn,new sn({map:l,alphaTest:.43,side:cn}),g*99),b=new xn(new kn(5,5),new Gn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),g);b.renderOrder=2,h.add(p,m,v,b);const x=new xa,M=new ot(0,1,0),k=new _e,z=(S,y,w,C)=>{const U=w.clone().sub(y);x.position.lerpVectors(y,w,.5),x.scale.set(C,U.length(),C),x.quaternion.setFromUnitVectors(M,U.normalize()),x.updateMatrix(),p.setMatrixAt(S,x.matrix)};for(let S=0;S<g;S++){const y=d*((S+.38+a()*.24)/g-.5),w=a()*3.1,C=3.9+a()*2.7,U=new ot(y,0,w),P=i.leaves[(S+u+1)%i.leaves.length];x.position.set(y,.043,w),x.rotation.set(0,0,0),x.scale.set(.76,1,.76),x.updateMatrix(),m.setMatrixAt(S,x.matrix),x.position.y=.055,x.rotation.x=-Math.PI/2,x.scale.set(1,1,1),x.updateMatrix(),b.setMatrixAt(S,x.matrix),z(9*S,U,new ot(y,C*.93,w),C*.018);for(let j=0;j<9;j++){const D=j*2.4+y,B=.45+j*.062,N=C*(f?(1-B)*.29:(1-B)*.41),O=new ot(y+N*Math.cos(D),C*B,w+N*Math.sin(D));j<8&&z(9*S+j+1,new ot(y,C*(B-.21),w),O,C*.006);for(let L=0;L<11;L++){x.position.copy(O),x.position.x+=(a()-.5)*1.5,x.position.z+=(a()-.5)*1.5,x.position.y+=a()*.55,x.rotation.set((a()-.5)*2,L*1.76,a()-.5);const E=C*(.19+a()*.13)*(f?1.3-B*.84:1);x.scale.set(E,E*(f?.75:1),1),x.updateMatrix();const V=S*99+j*11+L;v.setMatrixAt(V,x.matrix),k.setHex(P).multiplyScalar(.69+a()*.46+B*.31),s==="snow"&&k.lerp(new _e(15134450),L%3===0?.47:.12),v.setColorAt(V,k)}}}}}function jf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a,h:s,sun:c,sunRoof:l}){const o=e.userData.__neoBounds?.topH||s||4,f=Math.max(i,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,g=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let m=null,v=0,b=null;function x(){b?.dispose(),b=null}function M(){if(!m)return;const{group:S,sky:y,original:w,lights:C,grain:U,foliage:P}=m;e.remove(S),e.fog=w.fog,w.resetPaving?.(),u&&(u.material=w.sky),d&&d.color.copy(w.ground),g&&(g.opacity=w.shadow),n&&(n.toneMappingExposure=w.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:j,color:D,intensity:B}of C)j.color.copy(D),j.intensity=B;S.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),y?.dispose(),U.value.dispose(),P?.dispose(),m=null}function k(S){if(!m)return!1;const{animated:y,original:w,sky:C,sides:U}=m,P=b?.texture,j=P&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=P||w.sky.map,C.uniforms.withPhoto.value=!!w.sky.map,C.uniforms.strip.value=!!P),r){const D=r.position,B=D.x-i/2,N=D.z-a/2,O=Math.hypot(B,D.y-o*.4,N);if(w.resetPaving&&!m.mapped&&(m.join.value=Math.min(.087,Math.abs(D.y)/(f*5.75))),n&&m.darkMap){const L=As.smoothstep(O/f,3,13);n.toneMappingExposure=w.exposure*(.235+.067*L)}e.fog.near=Math.max(f*.06,O-f*.89),e.fog.far=e.fog.near+m.range*Math.max(f,m.minSpan);for(const{line:L,side:E}of U)L.visible=D.y>o+9||(E?E*B:N)<Math.hypot(B,N)*.25}if(y){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(D-v)/1e3)),v=D}return y||!!j}function z(S){if(M(),!S){b&&queueMicrotask(()=>{m||x()});return}const{weather:y="clear",night:w=!1,mapped:C=!1}=S,U=Object.hasOwn(Oo,y)?Oo[y]:Oo.clear,P=Object.hasOwn(Wn,S.season)?Wn[S.season]:Wn.summer,j=yf(32873),D=(y==="rain"||y==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:g?.opacity,exposure:n?.toneMappingExposure},N=[c,l].filter(Boolean).map(re=>({light:re,color:re.color.clone(),intensity:re.intensity})),O=c?c.position.clone().sub(c.target.position).normalize():new ot(.5,.8,-.3).normalize(),L=new An,E=[];L.name="site-atmosphere";const V={value:wf(j)},$={value:new _e(Ps(y,w))},Y=$.value.clone();if(!C&&y!=="fog"){const re=w?y==="snow"?6385798:2635592:y==="rain"?5002847:y==="snow"?14017002:9145999;Y.lerp(new _e(re),.89)}const se={value:0};!C&&y!=="fog"&&u&&d?.isMeshBasicMaterial&&r&&(B.resetPaving=kf(h,se,V,y==="snow"));const ce={size:f,w:i,d:a,h:o,season:P,profile:U,weather:y,night:w,mapped:C,group:L,renderer:n,random:j,time:p,grain:V,haze:$,horizon:Y,lightDir:O,join:se},ue=u?Mf(ce):null,me=ue&&!w&&!C&&y!=="fog"&&y!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(as,S.season)?as[S.season]:null;(b?.url||null)!==me&&(x(),me&&(b=bf(me,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const ye=C||me?null:Cf(j),le=S.data?.distantBuildings?.length?y==="clear"?91:104:42;m={original:B,group:L,sky:ue,mapped:C,darkMap:w&&C,grain:V,foliage:ye,lights:N,sides:E,join:se,range:U.range,animated:D,minSpan:y==="fog"?10:C?le:17},u&&(u.material=ue),e.fog=new Oi(Y,0,f*U.range),n&&(n.toneMappingExposure=B.exposure*(w?.205:y==="rain"?.73:1)),m.relight=()=>{c&&O.copy(c.position).sub(c.target.position).normalize();for(const{light:re}of N)re.intensity*=w?.52:U.sunlight,re.color.lerp(new _e(w?9418736:P.sun),w?1:.55)},m.relight(),d&&h.material.color.multiply(new _e(w?11780828:y==="rain"?7702166:y==="cloudy"?14936303:16777215)),g&&(g.opacity*=w?.44:U.sunlight),ye&&Af(ce,E,ye);const Ce=[];if(w){const re=Math.max(9,Math.min(35,f*.86)),q=new Ba(16766639,re*re*3.42,re*3.6,2);q.position.set(i*.72,o*1.45,-re);const ie=new Ba(9812976,re*re*1.9,re*3.6,2);ie.position.set(-re*1.1,o*1.55,a*.91),C&&(q.position.set(i*.76+re*.25,o*1.6,-re*.8),ie.position.set(-re*.76,o*1.68,a+re*.63),q.intensity*=1.58,ie.intensity*=2.12),Ce.push(q,ie),L.add(q,ie)}C&&(B.resetPaving=Oc(e,n,y,w,Ce)),(y==="rain"||y==="snow")&&L.add(Sf(ce)),(y==="rain"||y==="snow")&&L.add(zf(ce)),L.traverse(re=>{re.userData.siteBackdrop=!0,re.userData.__noGtao=!0}),e.add(L),v=performance.now(),k(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:k,relight:()=>m?.relight(),get grain(){return m?.grain.value},dispose(){M(),x()}}}const Ge=200;function Uf(e){if(e.length<180||e.length>2800||e.some(m=>m%Ge===0||m%Ge===Ge-1||m<Ge||m>=Ge*(Ge-1)))return null;let t;for(let m=0;m<90;m+=2){const v=m*Math.PI/180,b=Math.cos(v),x=Math.sin(v);let M=1/0,k=-1/0,z=1/0,S=-1/0;for(const U of e){const P=U%Ge+.5,j=Math.floor(U/Ge)+.5,D=P*b+j*x,B=j*b-P*x;M=Math.min(M,D),k=Math.max(k,D),z=Math.min(z,B),S=Math.max(S,B)}const y=k-M+1,w=S-z+1,C=y*w;(!t||C<t.area)&&(t={c:b,s:x,w:y,d:w,area:C,u:(M+k)/2,v:(z+S)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s:a,u:s,v:c}=t,l=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const m of e){const v=m%Ge+.5,b=Math.floor(m/Ge)+.5;l[Math.floor(v*i+b*a-s+r/2)]++,o[Math.floor(b*i-v*a-c+n/2)]++}function f(m,v){let b=0,x=m.length;for(;b<x&&m[b]<v*.55;)b++;for(;x>b&&m[x-1]<v*.55;)x--;return[b,x]}const[u,h]=f(l,n),[d,g]=f(o,r);if(h-u<9||g-d<9||(h-u)*(g-d)<170)return null;let p=0;t.u+=(u+h-r)/2,t.v+=(d+g-n)/2,t.w=h-u,t.d=g-d;for(const m of e){const v=m%Ge+.5,b=Math.floor(m/Ge)+.5;Math.abs(v*i+b*a-t.u)<=t.w/2&&Math.abs(b*i-v*a-t.v)<=t.d/2&&p++}return p<.89*t.w*t.d||p<.9*e.length?null:t}function Pf(e,t=[0,0]){if(e?.length!==4*Ge*Ge)return[];const r=new Uint8Array(Ge*Ge),n=[];for(let i=0;i<r.length;i++){const a=i*4,s=e[a],c=e[a+1],l=e[a+2];e[a+3]===255&&s>=122&&c>=135&&l>=135&&c>=s-8&&l>=c-12&&l-s<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let g=function(M,k){const[z,S]=d(M,k);if(z<0||S<0||z>=Ge||S>=Ge)return NaN;const y=(Math.floor(S)*Ge+Math.floor(z))*4;return e[y+3]===255?(e[y]+e[y+1]+e[y+2])/3:NaN};if(!r[i])continue;r[i]=0;const a=[i];for(let M=0;M<a.length;M++){const k=a[M];for(const z of[k-Ge,k+Ge,k-1,k+1])!r[z]||Math.abs(k%Ge-z%Ge)>1||(r[z]=0,a.push(z))}const s=Uf(a);if(!s)continue;const{c,s:l,w:o,d:f,u,v:h}=s,d=(M,k)=>[(u+M)*c-(h+k)*l,(u+M)*l+(h+k)*c];let p=0,m=0;for(const M of[-1,1])for(const k of[!0,!1]){let z=0,S=0;for(let y=-5;y<=5;y++){const w=P=>k?g(M*(o/2+P),f*y/13):g(o*y/13,M*(f/2+P)),C=w(-2),U=w(2);C-U>30&&z++,U<90&&C-U>55&&S++}z>=8&&p++,S>=7&&m++}if(p<3||!m)continue;const v=(M,k)=>{const[z,S]=d(M,k);return[t[0]+z-Ge/2,t[1]+Ge/2-S]},b=(o-1)/2,x=(f-1)/2;n.push({area:a.length,points:[v(-b,-x),v(b,-x),v(b,x),v(-b,x)],c,s:l,l:b,h:x,centre:v(0,0)})}return n}function Bf(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:a,points:s,c,s:l,l:o,h:f,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*f<180||!t.buildings.some(m=>m.industrial===!0&&m.points?.length&&Xe(m,[u,h],!0)<6400))continue;const d=([m,v])=>[(m-u)*c-(v-h)*l,(m-u)*l+(v-h)*c];if(i.some(m=>m.points?.length&&Mn(m.points.map(d),o*2,f*2))||(t.full?.roads||t.roads).some(m=>{const v=$o(m)+.5;return m.points.some((b,x)=>x&&yo(d(m.points[x-1]),d(b),o+v,f+v))}))continue;const g=nr(s,[],a);if(g<=3)continue;const p={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:g,floors:1};if(n.push(p),i.push(p),n.length===3)break}return n}function Df(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=Ge;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:c,south:l}=e;i.drawImage(e.texture.image,a-r[0]+Ge/2,r[1]-s+Ge/2,c-a,s-l);const o=Pf(i.getImageData(0,0,Ge,Ge).data,r);return Bf(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function ss(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(zt(e.points))/2}}function Ff(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(ss),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=ss(i);if(!(a.area>0))continue;let s=null;for(const c of r){if(i.floors!==c.block.floors||i.height>=c.block.height||a.x1<=c.x0||c.x1<=a.x0||a.y1<=c.y0||c.y1<=a.y0)continue;const l=Math.min(a.area,c.area),o=Math.max(a.area,c.area);if(!(l<.65*o))try{const u=Hn.intersection([i.points],[c.block.points]).reduce((h,[d,...g])=>h+Math.abs(zt(d))/2-g.reduce((p,m)=>p+Math.abs(zt(m))/2,0),0);if(u<.85*a.area||u<.65*c.area)continue;if(s){s=null;break}s=c.block}catch{s=null;break}}s&&t(s)&&n.add(i)}return n}function ri(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,c=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],g=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((g[0]-h)*(p[0]-h)+(g[1]-d)*(p[1]-d))>c*a[u]*a[(u+3)%4])return null}const l=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:l,rise:Math.min(o,r*(t>=9?.3:.28),a[l]*f)}}function is(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,c]=e[i],[l,o]=e[a];c>r!=o>r&&t<(l-s)*(r-c)/(o-c)+s&&(n=!n)}return n}function If({points:e,holes:t=[]},r){let n=1/0,i=-1/0,a=1/0,s=-1/0;for(const[M,k]of e)n=Math.min(n,M),i=Math.max(i,M),a=Math.min(a,k),s=Math.max(s,k);let c=0,l=0,o=0,f=0,u=0,h=0,d=0,g=0,p=0,m=0,v=0,b=0,x;for(let M=1;M<8;M++)for(let k=1;k<8;k++){const z=n+(i-n)*M/8,S=a+(s-a)*k/8;if(!is(e,z,S)||t.some(j=>is(j,z,S)))continue;u++;const y=M>=3&&M<=5&&k>=3&&k<=5;y&&h++;const w=r(z,S);if(!w)continue;const[C,U,P]=w;if(!(Math.max(C,U,P)<38)){if(U>C*1.2&&U>P*1.2){y&&d++,g++,p+=C,m+=U,v+=P,b+=C*C+U*U+P*P,ArrayBuffer.isView(w)&&(x??=new Map,x.has(w.buffer)||x.set(w.buffer,new Set),x.get(w.buffer).add(w.byteOffset));continue}l+=C,o+=U,f+=P,c++}}if(g>=16&&g>=.82*u&&h>=4&&d>=.75*h&&(!x||[...x.values()].some(M=>M.size>=12))){const M=p/g,k=m/g,z=v/g;if(b/g-M*M-k*k-z*z<=432)return new _e().setRGB(M/255,k/255,z/255,"srgb")}return c<5?null:new _e().setRGB(l/(255*c),o/(255*c),f/(255*c),"srgb")}function rs(e){if(!e)return null;try{return Rf(e)}catch{return null}}function Rf({texture:e,west:t,east:r,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const c=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(l,o)=>{const f=Math.floor((l-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(f+u*512)*4;return f>=0&&f<512&&u>=0&&u<512&&c[h+3]===255?c.subarray(h,h+3):null}}function Ef(e,t){let r;if(t){const n=rs(t.near),i=rs(t.far);(n||i)&&(r=(a,s)=>n?.(a,s)??i?.(a,s))}for(const n of e){if(n.far)continue;const i=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:s,end:c,original:l}=a.roof,o=r&&If(s,r),f=o?l.clone().lerp(o,.87):l;for(let u=a.start;u<c;u++)i.setXYZ(u,f.r,f.g,f.b)}i.needsUpdate=!0}}function Lf([e,t,r,n],i,a,s){const c=(g,p)=>Math.hypot(p[0]-g[0],p[2]-g[2]),l=(c(e,t)+c(n,r))/2,o=Math.min(8,Math.max(1,Math.round(l/7))),f=Math.max(1,Math.round((c(e,n)+c(t,r))/3)),u=8,h=(g,p,m,v,b)=>[g[0]+m*(p[0]-g[0]),g[1]+v,g[2]+m*(p[2]-g[2]),b,m*o,-3,g[6]],d=[];for(let g=0;g<o;g++){const p=(g+.5)/o,m=h(e,t,p,0,0),v=h(n,r,p,0,f);let b,x;for(let M=0;M<=u;M++){const k=(g+M/u)/o,z=i*(1-(2*M/u-1)**2),S=h(e,t,k,z,0),y=h(n,r,k,z,f);M&&(a(b,S,y,x),d.push([b,m,S],[x,y,v])),b=S,x=y}}s(d)}function _f(e,t,r,n){const i=[],a=new Set;if(!t?.length)return a;for(const s of e){const c=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||c?.length!==4||n?.has(s))continue;const l=ri(c,Ue.greenhouse,s.height,!0);if(!l)continue;const[o,f]=c[l.i],[u,h]=c[(l.i+1)%4],[d,g]=c[(l.i+3)%4],[p,m]=c[(l.i+2)%4],v=(Math.hypot(u-o,h-f)+Math.hypot(p-d,m-g))/2,b=(d-o+p-u)/2,x=(g-f+m-h)/2,M=Math.hypot(b,x);if(v<4||v>10||M<16||M<2.8*v||r?.some(S=>c.some(y=>Xe(S,y,!0)===0))||Ws(s,s.height,t)!==Ue.barn)continue;const[k,z]=c.reduce(([S,y],[w,C])=>[S+w/4,y+C/4],[0,0]);i.push({block:s,cx:k,cy:z,w:v,l:M,dx:b/M,dy:x/M})}for(const s of i){let c,l;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const f=o.cx-s.cx,u=o.cy-s.cy,h=f*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(f*s.dx+u*s.dy)>.15*s.l||(h<0?c=o:l=o)}if(c&&l)for(const o of[c,s,l])a.add(o.block)}return a}function Nf(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),s=e[i],c=s[0]-a[0],l=s[1]-a[1],o=Math.hypot(c,l);if(o<3)continue;const f=-l/o,u=c/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,g=p=>{p<r&&(r=p,n={a,b:s,i,x:h,z:d,nx:f,nz:u,width:o})};g(200-Math.min(o,100));for(const[p,m,v,b,x]of t){if(Math.abs(h-p)>80+Math.abs(v)||Math.abs(d-m)>80+Math.abs(b))continue;const M=Math.min(1,Math.max(0,((h-p)*v+(d-m)*b)*x)),k=p+M*v-h,z=m+M*b-d,S=Math.hypot(k,z),y=(f*k+u*z)/S;S<70&&y>.45&&g(S+14*(1-y)-Math.min(20,o)*.28)}}return n}function Vf(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[s,c]=i[a-1],l=i[a][0]-s,o=i[a][1]-c,f=l*l+o*o;if(f>.01&&r.push([s,c,l,o,1/f]),r.length>=1200)return r}}return r}const lt=[255,255,255],eo=[32,34,39],ls=[102,46,145],Tf=[155,203,58],on=[11,66,130],_t=[255,194,23],Wf=[0,109,86],Go=[203,39,47],Of=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,lt,ls,1.05,[[0,.16,ls],[.84,.16,Tf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],lt,1.02,[[0,.1,on],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,lt,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Wf],[.67,.26,Go]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,eo,_t,1,[[.89,.11,_t]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,_t,on,1.08,[[0,.15,on],[.85,.15,on]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Go,lt,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,_t,lt,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,on,lt,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,eo,_t,1,[[.86,.14,_t]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],lt,1,[[.88,.12,Go]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,eo,_t,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,eo,lt,1.08,[[.93,.07,_t]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],lt,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],lt,1.12,[[0,.12,_t]],"left"],["bank",/^신한은행/,[18,75,173],lt,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],lt,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],lt,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,lt,on,1,[[0,.085,on]],"center"]],cs=e=>"rgb("+e.join(",")+")";function Gf(e,t){for(const[r,n,i,a,s,c,l]of Of){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const f=e.slice(o[0].length).trim();if(!(f&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(f)))return{title:o[0],branch:f,board:i,letter:a,height:s,stripes:c,layout:l}}}function Hf(e,t,r,n){const{title:i,branch:a,board:s,letter:c,stripes:l,layout:o}=t,f=(p,m,v,b,x)=>{e.fillStyle=cs(p),e.fillRect(m,v,b,x)};f(s,0,0,r,n);for(const[p,m,v]of l)f(v,0,n*p,r,n*m);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,g=u?r*.08:a?r*.36:r*.5;h&&f(lt,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=cs(c),e.fillText(i,g,n*.51,r*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,r*.89,n*.54,r*.245))}function fs(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function qf({a:e,b:t,nx:r,nz:n,height:i,levels:a,base:s=0,owner:c,shops:l,project:o},f){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const g of l){const{name:p,kind:m,floor:v=1}=g;if(!Number.isInteger(v)||v<1||v>a||typeof p!="string"||!p.trim())continue;d.has(v)||d.set(v,new Map);let b=1/0;if(o&&g.point?.every(Number.isFinite)){const[x,M]=o(g.point);b=(x-e[0])*n-(M-e[1])*r}d.get(v).set(p,{name:p,kind:m,along:b})}for(const[g,p]of d){const m=g>1,v=.86*u/p.size;let b=0;const x=[...p.values()];o&&x.sort((M,k)=>M.along-k.along||M.name.localeCompare(k.name,"ko"));for(const{name:M,kind:k}of x){const z=m?null:Gf(M,k),S=m?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),y=s+(m?(g-.46)*h:Math.min(h-.19-S/2,.81*h)),w=.07+.86*(b+++.5)/p.size;f.push({profile:z,owner:c,name:M,kind:k,glass:m,nx:r,nz:n,y,h:S,w:v*.96,x:e[0]+(t[0]-e[0])*w+r*.065,z:e[1]+(t[1]-e[1])*w+n*.065})}}}function Xf(e,{profile:t,name:r,kind:n,glass:i,w:a,h:s},c,l,o,f){if(e.save(),e.translate(c,l),e.scale(o/a,f/s),t){Hf(e,t,a,s),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(e.fillStyle=fs(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=fs(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,d,s/2,h)),e.fillText(r,d,s/2,h),e.restore()}const to=()=>{};function Yf(e,t){if(!globalThis.document||!t?.length)return to;const r=[];for(const x of t)x.shops?.length&&qf(x,r);if(!r.length)return to;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/i),s=Math.min(768,Math.floor(2048/i)),c=Math.min(128,Math.floor(2048/a));if(c<10)return to;n.width=i*s,n.height=a*c;const l=n.getContext("2d");if(!l)return to;l.textAlign="center",l.textBaseline="middle";const o=[],f=[],u=[];r.forEach((x,M)=>{const{x:k,y:z,z:S,nx:y,nz:w,w:C,h:U}=x,P=M%i*s+3,j=Math.floor(M/i)*c+3;Xf(l,x,P,j,s-6,c-6);for(const[B,N]of[[0,0],[1,0],[1,1],[0,1]]){const O=(B-.5)*C;o.push(k+w*O,z+(N-.5)*U,S-y*O),f.push((P+(e.scale.x<0?1-B:B)*(s-6))/n.width,1-(j+(1-N)*(c-6))/n.height)}const D=M*4;u.push(D,D+1,D+2,D,D+2,D+3)});const h=new At;h.setAttribute("position",new tt(o,3)),h.setAttribute("uv",new tt(f,2)),h.setIndex(u);const d=new wo(n);d.colorSpace=Mo,d.anisotropy=4;const g=new ga({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new gt(h,g);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let m=!1;function v(){if(m)return;let x=0;const M=h.index;for(let k=0;k<r.length;k++)r[k].owner?.mesh?.visible!==!1&&(M.array.set(u.slice(k*6,k*6+6),x),x+=6);M.needsUpdate=!0,h.setDrawRange(0,x),p.visible=x>0}v();function b(){m||(m=!0,e.remove(p),h.dispose(),g.dispose(),d.dispose())}return b.sync=v,b}function $f(e,t,r,n,i,a,s){const c=i-r,l=s-n;let[o,f]=e.at(-1);for(const[u,h]of e){const d=u-o,g=h-f,p=c*g-l*d;if(Math.abs(p)>1e-8){const m=((o-r)*g-(f-n)*d)/p;if(m>0&&m<1&&1.2+m*(a-1.2)<t+.25){const v=((o-r)*l-(f-n)*c)/p;if(v>=0&&v<=1)return!0}}o=u,f=h}return!1}function us({mesh:e,parts:t},r,n,i,a,s){let c=!1,l=0;for(const h of t){const d=s||!r.some(([g,p])=>h.rings.some(m=>$f(m,h.H,g,p,n,i,a)));d&&l++,h.mesh.visible!==d&&(h.mesh.visible=d,c=!0)}if(!c)return!1;if(e.visible=l>0,!l)return!0;const o=e.geometry;if(l===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new Cn(d,1).setUsage($i))}const f=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)f.array[u++]=d;return f.needsUpdate=!0,o.setDrawRange(0,u),!0}const hs=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Kf(e){const t=new Map,r=[];function n(i,a,s){const c=i,l=a==="ipark2021";if(t.has(c))return t.get(c);const o=document.createElement("canvas"),f=a==="raemian2021"?384:128;o.width=l?f:512,o.height=l?512:f;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new wo(o);d.colorSpace=Mo,d.anisotropy=4;const g=new ga({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,g),hs.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(c))return;const m=a==="ipark2021"?500/p.naturalWidth:1.14,v=p.naturalWidth*m,b=p.naturalHeight*m;if(u.clearRect(-256,-f/2,512,f),u.drawImage(p,-v/2,-b/2,v,b),l){const x=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";g.customProgramCacheKey=()=>x,g.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)},g.needsUpdate=!0}g.userData.mark=a,d.needsUpdate=!0,e?.()},p.src=hs.get(a),g.addEventListener("dispose",()=>{p.onload=null})}return g}return{add(i,a,s,c,l,o,f,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,f);if(vo(d)<6)return;const g=h?.mark,p=n(s,g,h?.inverse);if(!p)return;const m=g==="ipark2021"?4:g==="raemian2021"?.75:.25,v=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),x=Math.min(d*(2-2*v-.09),m===4?2.3:g?7.6:9.6,(u-b-.55)*2/m);if(x<=0)return;const M=new gt(new kn(x,x*m),p);M.name="단지 외벽 · "+s,M.userData.siteBackdrop=M.userData.__noGtao=!0,M.position.set(c+o*v-f*.07/d,b+(a.base||0),l+f*v+o*.07/d),M.rotation.y=-Math.atan2(f,o),M.scale.x=-1,r.push({owner:a,mesh:M}),i.add(M)},show(i){for(const{mesh:a,owner:s}of r)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const Zf=900,no=.72,ds=12;function Jf(e){const t=e.length,r=e.map(([c,l],o)=>{const[f,u]=e[(o+1)%t],h=Math.hypot(f-c,u-l);return{x:c,z:l,l:h,dx:(f-c)/h,dz:(u-l)/h}});let n=1/0,i=1;const a=[];for(let c=0;c<t;c++){const l=r.at(c-1),o=r[c],f=1+l.dx*o.dx+l.dz*o.dz;if(f<.22)return null;const u=(l.dz+o.dz)/f,h=-(l.dx+o.dx)/f;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const d of r){if(d===l||d===o)continue;const g=o.x-d.x,p=o.z-d.z,m=Math.max(0,Math.min(d.l,g*d.dx+p*d.dz));n=Math.min(n,Math.hypot(g-m*d.dx,p-m*d.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:r,inner:a.map(([c,l],o)=>[r[o].x+s*c,r[o].z+s*l])}:null}function Qf(e){const t=e.reduce((s,c)=>s+c.x,0)/e.length,r=e.reduce((s,c)=>s+c.z,0)/e.length;let n=null,i=-1/0;function a(s,c){let l=!1,o=1/0;for(const u of e){const h=s-u.x,d=c-u.z,g=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-g*u.dx,d-g*u.dz)),u.z>c!=u.z+u.dz*u.l>c&&h<d*u.dx/u.dz&&(l=!l)}const f=Math.min(o,6)-.06*Math.hypot(s-t,c-r);l&&o>4.16&&f>i+1e-6&&(i=f,n=[s,c])}a(t,r);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function eu({ring:e,H:t,U:r,V:n,shell:i,roof:a,quad:s,budget:c}){const l=e.length,o=2*l;if(l>36||o>c)return null;const f=Jf(e);if(!f)return null;const{inner:u,edges:h}=f,d=a.clone().multiplyScalar(.52),g=i.clone().multiplyScalar(1.09),p=([y,w])=>{const C=y-e[0][0],U=w-e[0][1];return[y,t+no,w,(C*r+U*n)/4,(-C*n+U*r)/4,-1]},m=([y,w],C)=>[y,t+C,w];for(let y=0,w=l-1;y<l;w=y++)s(p(e[w]),p(e[y]),p(u[y]),p(u[w]),g),s(m(u[y],0),m(u[w],0),m(u[w],no),m(u[y],no),d);const v={rise:no,quads:o};if(t<24||c-o<ds)return v;const b=Qf(h);if(!b)return v;const x=(y,w,C,U=!1)=>[b[0]+y*r-w*n,t+C,b[1]+y*n+w*r,y/3,w/3,U?-1:0],M=(y,w,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([U,P])=>x(U*(2.45+w),P*(1.65+w),y,C)),k=M(.035,0),z=M(1.93,0),S=M(2.12,.09);s(...M(.035,.29),d);for(let y=0,w=3;y<4;w=y++)s(k[w],k[y],z[y],z[w],i),s(z[w],z[y],S[y],S[w],d);s(...M(2.12,.09,!0),g);for(const y of[-1.68,1.68])s(x(-1.5,y,.93),x(-.1,y,.93),x(-.1,y,1.52),x(-1.5,y,1.52),d);return v.quads+=ds,v}const li=new Set(["trunk","primary","secondary","tertiary"]),tu=new Set(["minor","residential","unclassified","service"]),nu=new Set(["minor","residential","unclassified"]),ou=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),au=new Set(["school","university","college","kindergarten","civic","government","public"]),su=new Set(["school","kindergarten","hospital","civic"]),iu=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,zo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Wt=e=>!!e&&e!=="no"&&e!=="0",Co=e=>Wt(e.bridge)||Wt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function ru(e){const t=li.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Wt(e.motorroad);return(t||tu.has(e.roadClass))&&!Wt(e.ramp)&&!Wt(e.motorroad)&&!Co(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ps(e){return!e?.roadClass||Wt(e.ramp)||Wt(e.motorroad)||Co(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!li.has(e.roadClass)&&!nu.has(e.roadClass)?!1:Ks(e).centerline}function lu(e){return ou.has(e?.roadClass)&&!Wt(e.ramp)&&!Wt(e.motorroad)&&!Co(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function cu(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||Co(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(zo))return;const n=r.map(t),[i,a]=n[0],[s,c]=n.at(-1),l=Math.hypot(s-i,c-a);if(!Number.isFinite(l)||l<2||l>74)return;const o=(s-i)/l,f=(c-a)/l;let u=0;for(const[h,d]of n){const g=(h-i)*o+(d-a)*f;if(g<u-.06||Math.abs((h-i)*f-(d-a)*o)>.62)return;u=g}return{x:i,z:a,dx:o,dz:f,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function da(e,t,r=ru){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(zo))continue;const a=i.points.map(t),s=i.width/2,c=Xs(a,s+.45),l=[];let o=0;for(let f=1;f<a.length;f++){const[u,h]=a[f-1],[d,g]=a[f],p=Math.hypot(d-u,g-h);if(!Number.isFinite(p)||p<.01)continue;const m=(d-u)/p,v=(g-h)/p,b={x:u,z:h,dx:m,dz:v,len:p,start:o,r:s,line:i,edges:l,p:c[f-1],q:c[f]};l.push(b),n.push(b),o+=p}}return n}function fu(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,s=e.z-n.z,c=(s*e.dx-a*e.dz)/i;if(c<-.001||c>n.len+.001)continue;const l=(s*n.dx-a*n.dz)/i,o=l*Math.abs(i),f=(e.length-l)*Math.abs(i);if(Math.min(o,f)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(c,n.len));if(r.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(i>0?o:f)-.12),g=Math.min(h,(i>0?f:o)-.12);g-d<2||r.push({e:n,at:u,s:l,lo:d,hi:g,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function ci(e,{e:t,at:r,lo:n,hi:i,skew:a},s,c,l){const o=Math.min(e.half,t.r*.88),f=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,d=e.kind===1?0:.245*h,g=[];let p=1/0,m=-1/0;for(let v=0;v<u;v++){const b=n+v*h+d,x=n+(v+1)*h-d,M=r+(b+x)*a*.5,k=e.kind===1?(x-b)*a*.5:0;for(const[z,S]of f){const y=M+z,w=M+S,C=y-Math.abs(k),U=w+Math.abs(k);if(p=Math.min(p,C),m=Math.max(m,U),C<0||U>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const P of t.edges){if(P.start>=U)break;if(P.start+P.len<=C)continue;if(P.dx*t.dx+P.dz*t.dz<.955||g.length>=l)return;const j=(B,N)=>{const O=Math.min(1,Math.max(0,(B-P.start)/P.len)),L=(P.p?.[0]??P.dz)*(1-O)+(P.q?.[0]??P.dz)*O,E=(P.p?.[1]??-P.dx)*(1-O)+(P.q?.[1]??-P.dx)*O;return[P.x+P.dx*P.len*O+N*L,.132,P.z+P.dz*P.len*O+N*E]},D=[j(y+k,x),j(y-k,b),j(w-k,b),j(w+k,x)];if(![0,2].some(B=>D.every(N=>N[B]>(B===0?s:c)/2+.35)||D.every(N=>N[B]<-(B===0?s:c)/2-.35)))return;g.push(D)}}}return g.length?{pieces:g,start:p,end:m}:null}function Ho(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function ms(e,t){if(!Array.isArray(e)||e.length<3||!e.every(zo))return null;let r=0,n=0;for(const i of e){const[a,s]=t(i);r+=a,n+=s}return[r/e.length,n/e.length]}function uu(e,t,r,n,i,a,s,c,l){const o=da(e,t,ps);if(!o.length||s.length>=c)return;const f=da(e,t,lu),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,x,M){if(s.length>=c||x<2.4||x>b.total-2.4)return!1;const k=i.get(b.line)||[];if(k.some(([$,Y])=>x>$-M&&x<Y+M))return!1;const z=b.edges.find($=>x>=$.start&&x<=$.start+$.len);if(!z||z.r<2.75)return!1;const S=x-z.start,y=z.x+z.dx*S,w=z.z+z.dz*S;if(l.some($=>{const Y=Math.hypot($[0]-y,$[1]-w),se=$.length>=4?Math.abs($[2]*z.dx+$[3]*z.dz)>.7:!0;return Y<(se?10.5:4.8)}))return!1;const C=-z.dz,U=z.dx,P=z.r+1.2,j=y-C*P,D=w-U*P,B=y+C*P,N=w+U*P;if(yo([j,D],[B,N],r/2+.45,n/2+.45))return!1;for(const $ of f){if($.line===b.line)continue;const Y=($.r+1.05)**2;if(Ho($,y,w)<Y||Ho($,y-C*(z.r*.7),w-U*(z.r*.7))<Y||Ho($,y+C*(z.r*.7),w+U*(z.r*.7))<Y)return!1}const O={x:j,z:D,dx:C,dz:U,length:P*2,kind:2,half:1.65},L=z.r-.42;if(L*2<2)return!1;const E={e:z,at:x,s:P,lo:-L,hi:L,skew:0},V=ci(O,E,r,n,c-s.length);return!V||k.some(([$,Y])=>$<V.end+.1&&Y>V.start-.1)?!1:(k.push([V.start-.1,V.end+.1]),i.set(b.line,k),l.push([y,w,z.dx,z.dz]),a&&Rs(a,O,E),s.push(...V.pieces),!0)}function g(b,x,M){let k=1/0,z=0;for(const S of b.edges){const y=Math.max(0,Math.min(S.len,(x-S.x)*S.dx+(M-S.z)*S.dz)),w=(S.x+S.dx*y-x)**2+(S.z+S.dz*y-M)**2;w<k&&(k=w,z=S.start+y)}return{dist:Math.sqrt(k),station:z}}const p=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!au.has(b?.building))continue;const x=ms(b.points,t);x&&p.push(x)}for(const b of e.places||[])zo(b?.point)&&(b.category?su.has(b.category):iu.test(String(b.name||"").trim()))&&p.push(t(b.point));p.sort((b,x)=>b[0]*b[0]+b[1]*b[1]-x[0]*x[0]-x[1]*x[1]);for(const[b,x]of p){if(s.length>=c)break;let M=null,k=null;for(const z of h){const S=g(z,b,x);S.dist<=48&&(!k||S.dist<k.dist)&&(M=z,k=S)}if(M){for(const z of[0,-5.5,5.5,-11,11])if(d(M,k.station+z,26))break}}const m=[];for(const b of h)for(const x of b.edges)for(const M of f){if(M.line===b.line||!ps(M.line))continue;const k=x.dx*M.dz-x.dz*M.dx,z=Math.abs(k);if(z<.34)continue;const S=M.x-x.x,y=M.z-x.z,w=(S*M.dz-y*M.dx)/k,C=(S*x.dz-y*x.dx)/k;if(w<-M.r*.85||w>x.len+M.r*.85||C<-x.r*.85||C>M.len+x.r*.85)continue;const U=x.start+Math.max(0,Math.min(x.len,w)),P=x.x+x.dx*Math.max(0,Math.min(x.len,w)),j=x.z+x.dz*Math.max(0,Math.min(x.len,w));if(m.some(V=>V.chain===b&&Math.abs(V.at-U)<22))continue;const D=Math.abs(x.dx*M.dx+x.dz*M.dz),B=(M.r+x.r*D)/z+3.4,N=M.start+C,O=M.edges.at(-1).start+M.edges.at(-1).len-N,L=N>x.r+8&&O>x.r+8&&M.edges.every(V=>V.start+V.len<=N-x.r-8||V.start>=N+x.r+8||M.dx*V.dx+M.dz*V.dz>.995),E=x.r>=4.25&&M.r>=3.75&&U>B+8&&b.total-U>B+8&&L;m.push({chain:b,at:U,ix:P,iz:j,setback:B,fourWay:E,d2:P*P+j*j})}m.sort((b,x)=>b.d2-x.d2);for(const b of m){if(s.length>=c)break;const x=[b.at-b.setback,b.at+b.setback].map(k=>{const z=b.chain.edges.find(w=>k>=w.start&&k<=w.start+w.len),S=z?z.x+z.dx*(k-z.start):b.ix,y=z?z.z+z.dz*(k-z.start):b.iz;return{st:k,d2:S*S+y*y}}).sort((k,z)=>k.d2-z.d2);let M=0;for(const{st:k}of x)if(d(b.chain,k,24)&&(M++,!b.fourWay||M>=2))break}const v=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const x=ms(b.points,t);x&&h.some(M=>g(M,x[0],x[1]).dist<=45)&&v.push(x)}if(v.length>=5){const b=new Uint8Array(v.length),x=[];for(let M=0;M<v.length;M++){if(b[M])continue;const k=[v[M]];b[M]=1;for(let z=M+1;z<v.length;z++)!b[z]&&Math.hypot(v[z][0]-v[M][0],v[z][1]-v[M][1])<=38&&(b[z]=1,k.push(v[z]));if(k.length>=5){const z=k.reduce((y,w)=>y+w[0],0)/k.length,S=k.reduce((y,w)=>y+w[1],0)/k.length;x.push([z,S])}}x.sort((M,k)=>M[0]*M[0]+M[1]*M[1]-k[0]*k[0]-k[1]*k[1]);for(const[M,k]of x){if(s.length>=c)break;let z=null,S=null;for(const y of h){const w=g(y,M,k);w.dist<=45&&(!S||w.dist<S.dist)&&(z=y,S=w)}if(z){for(const y of[0,-6,6,-12,12])if(d(z,S.station+y,38))break}}}}function hu(e,t,r,n,i=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,c=[],l=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const f=da(e,t);if(f.length){let u=18e4;const h=new Map;for(const g of e.crossings){const p=cu(g,t);if(!p)continue;const m=p.x+p.dx*p.length,v=p.z+p.dz*p.length;if(yo([p.x,p.z],[m,v],r/2+.35,n/2+.35))continue;const b=[p.x.toFixed(3)+","+p.z.toFixed(3),m.toFixed(3)+","+v.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+m,p.z+v)/2,h.set(b,p))}const d=[...h.values()].sort((g,p)=>g.distance-p.distance||p.kind-g.kind);for(const g of d.slice(0,192)){if((u-=f.length)<0||c.length>=s)break;for(const p of fu(g,f)){const m=p.e.line,v=l.get(m)||[];if((u-=p.e.edges.length*(g.kind===1?2:Math.ceil(p.e.r*2.3)*(g.kind===3?2:1)))<0)break;const b=ci(g,p,r,n,s-c.length);if(!b||v.some(([M,k])=>M<b.end+.1&&k>b.start-.1))continue;v.push([b.start-.1,b.end+.1]),l.set(m,v);const x=p.at-p.e.start;o.push([p.e.x+p.e.dx*x,p.e.z+p.e.dz*x,p.e.dx,p.e.dz]),a&&Rs(a,g,p),c.push(...b.pieces)}}}}uu(e,t,r,n,l,a,c,s,o);for(const[f,u]of l)i.set(f,[...i.get(f)||[],...u].sort((h,d)=>h[0]-d[0]));return c}const du=new _e(5398890),pu=new _e(12502728),qo=new _e(3752776),oo=.12,vn=.24,ao=.31;function mu(e,t,r,n,i,a=du){const s=[];for(const[h,d]of e){const g=s.at(-1);if(!g){s.push({x:h,z:d,along:0});continue}const p=h-g.x,m=d-g.z,v=Math.hypot(p,m);v<.01||(g.n=[m/v,-p/v],s.push({x:h,z:d,along:g.along+v}))}if(s.length<2)return;const c=s.at(-1).along,l=Math.min(1.5,c/3),o=[],f=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],g=s[h-1]?.n||d.n,p=d.n||g,m=g[0]*p[0]+g[1]*p[1];d.nx=m<-.5?p[0]:(g[0]+p[0])/(1+m),d.nz=m<-.5?p[1]:(g[1]+p[1])/(1+m),o.push([d.x-d.nx*t,d.z-d.nz*t]),f.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:o.concat(f.reverse()),H:vn});for(let h=1;h<s.length;h++){const d=s[h-1],g=s[h],p=g.along-d.along,m=(b,x,M,k=0,z=0)=>{const S=(b-d.along)/p,y=Math.max(0,Math.min(1,b/l,(c-b)/l));return[d.x+(g.x-d.x)*S+x*(d.nx+(g.nx-d.nx)*S),M===0?0:oo+(M-oo)*y,d.z+(g.z-d.z)*S+x*(d.nz+(g.nz-d.nz)*S),x,b,k,z]},v=b=>n(m(b,-u,oo),m(b,u,oo),m(b,u,0),m(b,-u,0),qo);h===1&&v(0),h===s.length-1&&v(c);for(const[b,x,M]of qs(r,d.along,p)){let k=d.along+b*p;const z=d.along+x*p;for(const S of[l,c-l,z])if(!(S<=k||S>z)){n(m(k,t,vn,t,M),m(k,-t,vn,t,M),m(S,-t,vn,t,M),m(S,t,vn,t,M),a);for(const y of[-1,1]){const w=(C,U,P,j,D)=>n(m(k,C*y,U),m(S,C*y,U),m(S,P*y,j),m(k,P*y,j),D);w(t,vn,t+.12,ao,qo),w(t+.12,ao,u,ao,pu),w(u,ao,u,0,qo)}k=S}}}}const gu=`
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
`;function vu(){const e=new sn({side:cn}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+gu)},e}function gs(e,t,r){if(!e.length)return null;const n=[],i=[];let a=0,s=0;function c(h,d,g){for(const p of[h,d,g])n.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function l(h,d,g,p){c(h,d,g),c(g,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:g,kind:p,height:m,agri:v,stone:b,residential:x,dropA:M,dropB:k,side:z,normalA:S,normalB:y,bands:w,backLimit:C}of e){let ue=function(q,ie,T,oe,G,Se){const ve=ze=>[[-T,oe],[-T,G],[T,G],[T,oe]].map(([Pe,Be])=>{const Ae=ce(ze,Pe,Be);return Ae[6]=Se,Ae}),je=ve(q),we=ve(ie);for(let ze=0;ze<4;ze++){const Pe=(ze+1)%4;l(je[ze],je[Pe],we[Pe],we[ze])}l(...je),l(...we.reverse())},re=function(q){E?E!==2&&l(...q):(l(q[0],q[1],q[3],q[6]),c(q[1],q[2],q[3]),l(q[3],q[4],q[5],q[6]))};const[U,P]=t(h),[j,D]=t(d),B=Math.hypot(j-U,D-P),N=(j-U)/B,O=(D-P)/B,L=g*.5,E=p==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],V=E===2?v?-(m??1.5):m??1.31:L,$=q=>{if(!q)return[-O,N];const ie=t(q);return[ie[0]-o[0],ie[1]-o[1]]},Y=$(S),se=$(y),ce=(q,ie,T)=>{const oe=q/B,G=Y[0]*(1-oe)+se[0]*oe,Se=Y[1]*(1-oe)+se[1]*oe;return[U+N*q+G*ie,T,P+O*q+Se*ie,q,E?T:ie*z,V,E]};if(E?s+=B:a+=B,p==="guardrail"){const q=Math.max(1,Math.ceil(B/5));for(let ie=0;ie<q;ie++)ue(B*ie/q,B*(ie+1)/q,.065,.45,.77,7);for(let ie=.2;ie<B;ie+=2.5)ue(Math.max(0,ie-.065),Math.min(B,ie+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const q=m??2,ie=r?Math.min(1.65,Math.max(1.05,q*.45)):q,T=r?-1.25:-.45,oe=Math.max(1,Math.ceil(B/4));for(let G=0;G<oe;G++){const Se=B*G/oe,ve=B*(G+1)/oe;if(b){ue(Se,ve,.24,T,ie,10);continue}ue(Se,ve,.15,T,ie,8),ue(Se,ve,.175,ie,ie+.08,9)}continue}if(p==="block"){const q=m??1.18;if(ue(0,B,.105,0,q,4),ue(0,B,.125,q,q+.06,6),q>=1.3&&B>=2.4){const ie=Math.max(1,Math.round(B/3.2));for(let T=0;T<=ie;T++){const oe=.18+(B-.36)*T/ie;ue(oe-.16,oe+.16,.16,0,q+.12,5),ue(oe-.19,oe+.19,.19,q+.12,q+.18,6)}}continue}if(x){const q=p==="hedge",ie=m!=null?m-.085:q?1.1:p==="wall"?1.44:1.03;if(ue(0,B,q?.23:.135,0,ie,4),ue(0,B,q?.27:.175,ie,ie+.085,6),m==null&&B>=.5){const T=Math.max(1,Math.round((B-.5)/4.2));for(let oe=0;oe<=T;oe++){const G=.25+(B-.5)*oe/T;if(oe&&B<1.05)break;ue(G-.206,G+.206,.206,0,ie+.24,5),ue(G-.245,G+.245,.245,ie+.24,ie+.34,6)}}if(!q)continue}const me=w?.length?Qr(w,B):null,ye=q=>{const ie=p==="hedge",T=p==="fence",oe=Math.min(1,M?q:1,k?B-q:1);if(!E){const we=me?.depth(q)??0,ze=C??L,Pe=Math.min(oe,1-we),Be=.126+.144*Pe,Ae=[ce(q,(-L-.15)*z,.06),ce(q,(-L-.15)*z,Be-.022),ce(q,(-L-.127)*z,Be),ce(q,(-L-.025)*z,Be),ce(q,-L*z,.126+.124*Pe),ce(q,ze*z,.126+.124*oe),ce(q,ze*z,.06)];if(we)for(const Ze of Ae)Ze[6]=-we;return Ae}const G=ie?(x?1.49:.94)+.055*Math.sin((U+P+q)*1.7):m??1.31,Se=ie?(x?.22:L)*(.81+.07*Math.sin(U+3*q+P)):L;if(T)return[ce(q,0,0),ce(q,0,G)];const ve=x?1.185:0,je=x?.2:L;return[ce(q,-je,ve),ce(q,-Se,G),ce(q,Se,G),ce(q,je,ve)]},le=[0];if(p==="hedge")for(let q=1.6;q<B-.25;q+=1.6)le.push(q);if(!E){const q=Math.min(1,B/2);M&&le.push(q),k&&B-q>le.at(-1)&&le.push(B-q)}if(me){le.push(...me.rows),le.sort((q,ie)=>q-ie);for(let q=le.length-1;q>0;q--)le[q]-le[q-1]<.001&&le.splice(q,1)}le.push(B);let Ce=ye(0);S||re(Ce);for(const q of le.slice(1)){const ie=ye(q);for(let T=1;T<ie.length;T++)l(Ce[T-1],Ce[T],ie[T],ie[T-1]);Ce=ie}y||re(Ce)}const f=new At;f.setAttribute("position",new tt(n,3)),f.setAttribute("edge",new tt(i,4)),r?xo(f,r):f.computeVertexNormals();const u=new gt(f,vu());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function xu(e,t,r,n,i,a){const s=e.flat(),c=new Map,l=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(c.has(d))return c.get(d);const g=s[u].map((v,b)=>(v+s[h][b])/2);let p=1/0;for(const v of e)p=Math.min(p,Yo(v,g,!0).min);const m=[...g,Math.sqrt(p)];return c.set(d,m),m}function f(u,h,d){for(const[g,p,m]of[u,h,d])n.push(g,r,p),i.push(.07,.117,.102),a.push(m)}for(const[u,h,d]of t){if(s.length>192){f([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const g=o(u,d),p=o(d,h),m=o(h,u);f(l(u),g,m),f(g,l(d),p),f(m,p,l(h)),f(g,p,m)}}function bu(e,t){e.geometry.setAttribute("bankDistance",new tt(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Xt=.06,vs={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},yu={beach:Xt+.001,estate:Xt-.02,field:Xt-.002,grass:Xt,park:Xt+.002,wood:Xt+.004,water:Xt+.006};function bo([e,t],r){let n=!1;for(let i=0,a=r.length-1;i<r.length;a=i++){const[s,c]=r[a],[l,o]=r[i];c>t!=o>t&&e<s+(l-s)*(t-c)/(o-c)&&(n=!n)}return n}function yn([e,t],r,n,i=!0){for(let a=i?0:1,s=i?r.length-1:0;a<r.length;s=a++){const[c,l]=r[s],o=r[a][0]-c,f=r[a][1]-l,u=Math.max(0,Math.min(1,((e-c)*o+(t-l)*f)/(o*o+f*f||1)));if((e-c-o*u)**2+(t-l-f*u)**2<n*n)return!0}return!1}function so(e,{points:t,holes:r},n){return yn(e,t,n)||bo(e,t)&&!r?.some(i=>i?.length>=3&&bo(e,i)&&!yn(e,i,n))}function io(e,t,r,n,i,a){if(!r.length)return;const s=new At;s.setAttribute("position",new tt(r,3)),s.setAttribute("color",new tt(n,3)),s.computeVertexNormals();const c=new va({vertexColors:!0,roughness:i,side:cn}),l=new gt(s,c);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function wu(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>Ct(i,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Hn.union(...r.map(i=>i.map(a=>a.map(([s,c])=>[n(s),n(c)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function fi([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Mu(e,t){const[r,n,i,a]=fi(e.rings),s=t.filter(({box:[c,l,o,f]})=>c<i&&l<a&&o>r&&f>n);if(!s.length)return[e];try{return Hn.difference(e.rings,...s.map(c=>c.rings)).map(([c,...l])=>Ct({points:c,holes:l},o=>o,8192)).filter(Boolean)}catch{return[e]}}function ku(e,t,r,n){const{rings:i}=e;if(!Mn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=r/2+.4,s=n/2+.4;try{return Hn.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([l,...o])=>Ct({points:l,holes:o},f=>f,2048)).filter(Boolean)}catch{return[]}}const $t=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Su(e,t,r=!1){const n=e.points.map(f=>f[0]),i=e.points.map(f=>f[1]),a=r&&e.kind==="wood"?6.5:9,s=a*.22,c=Math.max(...n),l=Math.max(...i),o=[];for(let f=Math.floor(Math.min(...n)/a)*a;f<=c;f+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=l;u+=a){const h=Math.round(f*487+u),d=[f+$t(h)*2*s-s,u+$t(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((f,u)=>$t(f.seed+31)-$t(u.seed+31));else if(e.kind==="estate"){for(const f of o)f.rank=Math.sqrt(f.d)+$t(f.seed+15)*83;yield*o.sort((f,u)=>f.rank-u.rank)}else yield*o.sort((f,u)=>f.d-u.d)}function zu({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:a,shore:s,level:c,continuous:l=!1}){const o=new An;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const f=(e.forestLots||[]).filter(T=>T?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!f.length)return o;const u=T=>rn(T,r,n),h=[],d=[],g=[],p=[],m=[],v=[],b=[],x=[],M=[],k=[],z=[],S=[],y=[],w=[],C=r*Math.PI/180,U=Math.cos(C),P=Math.sin(C),j=[],D=(e.full?.land||e.land||[]).filter(T=>T.kind==="water"&&T.points?.length),B=wu(e.land||[]).sort((T,oe)=>Xe(T,n,!0)-Xe(oe,n,!0)),N=(e.estates||[]).filter(T=>T.points.length<=512).sort((T,oe)=>Xe(T,n,!0)-Xe(oe,n,!0)).slice(0,20).map(T=>({...T,kind:"estate"})),O=(e.land||[]).filter(T=>T.kind==="field"&&T.points?.length).map(T=>Ct(T,u,2048)).filter(Boolean).map(({rings:T})=>({rings:T,box:fi(T)}));for(const T of[...B,...(e.land||[]).filter(oe=>oe.kind!=="park"),...N]){if(s&&T.kind==="beach"||!Object.hasOwn(vs,T.kind)||!T.points?.length)continue;const oe=Ct(T,u,2048);if(!oe)continue;const G=T.kind==="water"&&T.ocean===!0;let Se=ku(oe,G?"ocean":T.kind,i,a);if(G&&b.push(T),l&&T.kind==="wood"&&e.coverGrid?.some(Pe=>T.points.every(([Be,Ae])=>Be>=Pe.west-.01&&Be<=Pe.east+.01&&Ae>=Pe.south-.01&&Ae<=Pe.north+.01))){Se.length&&j.push(T);continue}if(T.kind==="wood"&&O.length&&(Se=Se.flatMap(Pe=>Mu(Pe,O))),!Se.length)continue;const ve=T.kind==="water",je=new _e(T.jimok==="답"?9672540:T.jimok==="과"?9279574:vs[T.kind]),we=yu[T.kind]+(T.kind==="field"&&T.jimok?.003:0),ze=T.kind==="field"?T.rowNormal??js(T.points):null;for(const{rings:Pe,faces:Be}of Se){if(ve&&T.channel){xu(Pe,Be,we,S,y,w);continue}const Ae=Pe.flat();for(const[Ze,We,R]of Be)for(const ne of[Ze,R,We]){const[_,K]=Ae[ne];if(G){m.push(_,we,K),v.push(n[0]-U*_-P*K,n[1]+P*_-U*K);continue}if(T.kind==="beach"){g.push(_,we,K),p.push(je.r,je.g,je.b);continue}if(!ve){const H=n[0]-U*_-P*K,W=n[1]+P*_-U*K;d.push(H,W,T.kind==="estate"?-1:ze?T.jimok==="답"?3:T.jimok==="과"?4:2:T.kind==="wood"?1:0),h.push(ze?H*ze[0]+W*ze[1]:0)}(ve?k:x).push(_,we,K),(ve?z:M).push(je.r,je.g,je.b)}}(T.kind==="wood"||T.kind==="park"||T.kind==="estate")&&j.push(T)}for(const T of f)j.push(T);const L=()=>{io(o,"지도 녹지",x,M,.96);const T=o.getObjectByName("지도 녹지");return T&&T.geometry.setAttribute("cover",new tt(d,3)),T&&T.geometry.setAttribute("rowPhase",new tt(h,1)),ei(o,T)};if(io(o,"지도 수면",k,z,.34),io(o,"지도 수로",S,y,.56),S.length&&bu(o.children.at(-1),w),g.length){io(o,"지도 해변",g,p,1);const T=o.children.at(-1).material;T.onBeforeCompile=oe=>{oe.vertexShader=`varying vec2 sandPoint;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),oe.fragmentShader=`varying vec2 sandPoint;
`+oe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const T=new At;T.setAttribute("position",new tt(m,3)),T.setAttribute("uv",new tt(v,2));const oe=new gt(T,or(o,b,s));oe.name="지도 바다 · 해안선",oe.userData.siteBackdrop=oe.userData.__noGtao=!0,o.add(oe)}if(!j.length)return L(),o;const E=new Set,V=ra(),$=ra(),Y=e.full||e,se=t.map(T=>({points:[T.a,T.b],radius:T.width/2})),ce=(e.buildings||[]).filter(T=>T.residential&&T.sign&&T.height>=18),ue=[...Y.buildings||[],...e.extra||[]],me=(Y.land||[]).filter(T=>T.points?.length),ye=[...new Set([...me,...e.land||[]])].filter(T=>T.kind==="field"&&T.points?.length);let le=0;const Ce=!!(l||f.length),re=Ce?220:96;let q=j.filter(T=>T.kind==="wood").length;for(const T of j){const oe=T.kind==="estate",G=T.kind==="park",Se=G?48:oe?96:re;let ve=Se;if(T.kind==="wood"&&(ve=E.size+Math.ceil((Se-E.size)/Math.max(1,q)),q--),!(E.size>=ve))for(const{p:je,seed:we}of Su(T,n,Ce)){if(E.size>=ve)break;const ze=G?1.68+$t(we+2)*1.2:oe?1.72+$t(we+2)*1.28:1.8+$t(we+2)*1.55;if(oe){if(le>=48)break;if(!ce.some(Ae=>{const Ze=Xe(Ae,je,!0);return Ze>16&&Ze<361})||me.some(Ae=>so(je,Ae,ze)))continue}if(E.has(we)||!bo(je,T.points)||yn(je,T.points,ze)||T.holes?.some(Ae=>bo(je,Ae)||yn(je,Ae,ze))||ye.some(Ae=>so(je,Ae,ze))||D.some(Ae=>so(je,Ae,ze))||ue.some(Ae=>so(je,Ae,ze))||se.some(Ae=>yn(je,Ae.points,Ae.radius+(oe?ze:.4),!1))||Y.roads?.some(Ae=>yn(je,Ae.points,ze+(Ae.width||5)/2+.5,!1)))continue;const[Pe,Be]=u(je);if(!(Math.abs(Pe)<i/2+ze+1&&Math.abs(Be)<a/2+ze+1)){if(E.add(we),oe){le++;const[Ae,Ze]=je,We=(R,ne)=>{const _=Ae+ne*ze*Math.cos(R),K=Ze+ne*ze*Math.sin(R),[H,W]=u([_,K]);x.push(H,Xt-.008,W),M.push(.14,.21,.075),d.push(_,K,-2-ne),h.push(0)};for(let R=0;R<10;R++)We(0,0),We((R+1)*Math.PI/5,1),We(R*Math.PI/5,1)}Fl(G||l&&!oe?V:$,Pe,Be,ze,we,r*Math.PI/180,T.kind==="wood",c?.(Pe,Be)??0)}}}const ie=L();return la(o,"공원 조경 · 위치 추정",V,ie),la(o,"수림 표현 · 위치 추정",$,ie),o}const Cu=.076;function Au(e){let t=0,r=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const s=e[i][0]-e[a][0],c=e[i][1]-e[a][1],l=Math.hypot(s,c);if(l>t){t=l;const o=s<0||s===0&&c<0?-1:1;r=s*o/l,n=c*o/l}}return[r,n]}function pa(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,s),i=Math.max(i,s);return[t,r,n,i]}function ju(e,t,r,n,i){const{rings:a}=e,[s,c,l,o]=pa(a[0]),f=[];if(t>0&&r>0&&Mn(a[0],t,r,a.slice(1))){const u=t/2+.4,h=r/2+.4;f.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=l||u.t<=c||u.b>=o||f.push(u.rings);for(const u of i)u.r<=s||u.l>=l||u.t<=c||u.b>=o||f.push(u.rings);if(!f.length)return[e];try{return Hn.difference(a,...f).map(([h,...d])=>Ct({points:h,holes:d},g=>g,2048)).filter(Boolean)}catch{return[e]}}const Uu=`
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
`;function Pu(){const e={value:0},t={value:0},r={value:0},n=new va({color:4671820,roughness:.95,side:cn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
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
      ${Uu}
    `)},n}function Bu({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(v=>Array.isArray(v?.points)&&v.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],c=[];for(const v of s){if(!v?.points?.length||v.size)continue;const b=Ct(v,t,512);if(!b)continue;const[x,M,k,z]=pa(b.rings[0]);c.push({rings:b.rings,l:x-.2,b:M-.2,r:k+.2,t:z+.2})}const l=[],o=[],f=[];let u=0,h=0;const d=new Set;for(const v of a.slice(0,64)){const b=Ct(v,t,2048);if(!b)continue;const x=b.rings[0],M=Math.abs(zt(x))/2;if(M<28)continue;const[k,z,S,y]=pa(x),w=[Math.round((k+S)*2),Math.round((z+y)*2),Math.round(M/4)].join(":");if(d.has(w))continue;d.add(w);let[C,U]=Au(x),P=-U,j=C,D=1/0,B=-1/0,N=1/0,O=-1/0;for(const[le,Ce]of x){const re=le*C+Ce*U,q=le*P+Ce*j;D=Math.min(D,re),B=Math.max(B,re),N=Math.min(N,q),O=Math.max(O,q)}if(O-N>B-D){[C,U,P,j]=[P,j,-C,-U],D=1/0,B=-1/0,N=1/0,O=-1/0;for(const[le,Ce]of x){const re=le*C+Ce*U,q=le*P+Ce*j;D=Math.min(D,re),B=Math.max(B,re),N=Math.min(N,q),O=Math.max(O,q)}}const L=B-D,E=O-N,V=(D+B)*.5,$=(N+O)*.5,Y=Math.max(0,L*.5-1.05),se=Math.max(0,E*.5-1.05),ce=E>=13.5&&L>=5.5?2:E>=6.2&&L>=5?1:0,ue=ce===2?se:ce===1?-se:0,ye=ju(b,r,n,c,f).filter(le=>Math.abs(zt(le.rings[0]))/2>=18);if(ye.length){f.push({rings:b.rings,l:k,b:z,r:S,t:y}),u++;for(const le of ye)h+=Math.abs(zt(le.rings[0]))/2;for(const le of ye){const Ce=le.rings.flat();for(const[re,q,ie]of le.faces)for(const T of[re,ie,q]){const[oe,G]=Ce[T],Se=oe*C+G*U-V,ve=oe*P+G*j-$;l.push(oe,Cu,G),o.push(Se,ve,Y,ue)}}}}if(!l.length)return null;const g=new At;g.setAttribute("position",new tt(l,3)),g.setAttribute("parking",new tt(o,4)),i?xo(g,i):g.computeVertexNormals();const p=Pu(),m=new gt(g,p);return m.name="지도 주차장",Object.assign(m.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),m.receiveShadow=!0,m}function Du({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:c}){const l=jc({terrain:a,data:e,bearing:t,offset:r,w:n,d:i,connected:s}),o=new An;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const f=t*Math.PI/180,u=Math.cos(f),h=Math.sin(f),d=_=>rn(_,t,r),g=dc(),p=[],m=Kf(c);let v=!1,b=!1;const x=[];function M(){if(m.show(v),b)for(const _ of x)_.visible=!1}const k=l?.connected?ar(e,a):null,{visual:z,junctions:S}=ia(e),y=new Map,w=hu(z,d,n,i,S,y),C=[],U=Hs(z,d,n,i,r,y,a,C),P=zu({data:z,edges:U,bearing:t,offset:r,w:n,d:i,shore:k,level:l,continuous:!!l?.connected});if(o.add(P),l)for(const _ of P.children)(_.name==="지도 녹지"||_.name==="지도 해변"||_.name==="지도 수로")&&xo(_.geometry,l);const j=Bu({data:z,project:d,w:n,d:i,level:l});j&&o.add(j);const D=new Map,B=[],N=new Map;function O(_){return D.has(_)||D.set(_,{pos:[],rgb:[],attr:[]}),D.get(_)}function L(_,K,H,W,A){for(const F of[K,H,W])_.pos.push(F[0],F[1],F[2]),_.attr.push(F[3]||0,F[4]||0,F[5]||0,F[6]||0);for(let F=0;F<3;F++)_.rgb.push(A.r,A.g,A.b)}function E(_,K,H,W,A,F){L(_,K,H,W,F),L(_,W,A,K,F)}let V=Zf,$=0,Y=0,se=0,ce=0,ue=0;const me=e.extra?[...e.buildings,...e.extra]:e.buildings,ye=Ff(me,_=>{const K=Ct(_,d);if(!K)return!1;const{rings:H}=K;return!Mn(H[0],n,i,H.slice(1))||!_.size&&Ua(H,n,i)}),le=Ts(e),Ce=(e.land||[]).filter(_=>_.kind==="field"&&_.points?.length&&["전","답","과"].includes(_.jimok)),re=Zi(me,e.shops),q=_f(me,Ce,e.industrialZones,re),ie=Vf(e.roads||[],d),T=[],oe=l?.connected?e.distantBuildings:null;let G=0;function Se(_,K){for(let H=0;H<_.length+(K?.length||0);H++){const W=H>=_.length,A=W?K[H-_.length]:_[H];if(!W&&ye.has(A))continue;const F=Ct(A,d);if(!F)continue;const{rings:X,faces:ee}=F;if(Mn(X[0],n,i,X.slice(1))){if(A.roofEvidence)continue;if(W||A.size||!Ua(X,n,i)){!W&&!A.size&&se++;continue}}const Z=X[0].reduce(([Re,Ie],[Le,$e])=>[Re+Le,Ie+$e],[0,0]),Q=re.get(A),he=Q?.length&&!A.residential&&!A.industrial,xe=A.estimated&&!A.explicitHeight&&!A.registryHeight&&A.floors&&A.height===A.floors*3,fe=A.building==="house"?2.8:A.building==="greenhouse"?3.1:A.building==="barn"?3.8:A.building==="religious"?4.2:A.building==="school"?3.6:he||A.building==="retail"?3.5:3,ae=A.industrial&&A.floors===1&&A.estimated&&!A.registryHeight&&!A.explicitHeight?Math.max(6,A.height):xe?fe*A.floors:Math.min(W?650:400,Math.max(2,Number(A.height)||7)),de=O(A.roofEvidence?"aerial-halls":W?"skyline":Math.round(Math.atan2(Z[0],Z[1])*12/Math.PI));let Me=l?l(Z[0]/X[0].length,Z[1]/X[0].length):0;const te={mesh:{visible:!0},start:de.pos.length/3,rings:X,H:ae+Me,base:Me};(de.parts??=[]).push(te),!W&&!A.roofEvidence&&N.set(A,te);const De=X[0],Fe=De.reduce((Re,Ie,Le)=>{const $e=De[(Le+1)%De.length];return Math.max(Re,Math.hypot(Ie[0]-$e[0],Ie[1]-$e[1]))},0),Qe=Math.abs(zt(X[0]))/2,Ve=!!(e?.industrialZones?.length&&A.points?.length&&e.industrialZones.some(Re=>Xe(Re,A.points[0],!0)===0)),{kind:Ke,seed:et,pitch:He,levels:qe,ux:J,uy:pe,shell:be,roof:Ye,accent:Te,design:Oe,hall:Ee}=fc(A.points,ae,A);te.use=he?Ue.shop:ol(A,ae,{kind:Ke,levels:qe,hall:Ee,district:le,area:Qe,span:Fe,inIndustrialZone:Ve,crops:W?null:Ce});const ct=te.use===Ue.barn&&q.has(A);ct&&(te.use=Ue.greenhouse);const fn=!!Oe||!!A.levels||!!A.sign&&A.residential===!0&&ae>=18,{shell:jn,roof:un}=lc(te.use,et,be,Ye,fn);if(te.use===Ue.other&&A.official&&A.useGroup==="office"&&!fn&&(te.wallPaint=12),l?.connected&&!W&&!A.size&&!A.roofEvidence&&(te.use===Ue.factory||te.use===Ue.warehouse)){const Re=(Ie,Le)=>-l(Ie,Le);Re.connected=!0;for(const Ie of X)for(let Le=0;Le<Ie.length;Le++)Me=Math.max(Me,-No(Re,...Ie.at(Le-1),...Ie[Le])-ae+.23);te.base=Me,te.H=Me+ae}const Ao=W?null:Nf(X[0],ie);Q&&Ao&&!A.industrial&&!A.residential&&T.push({...Ao,project:d,base:Me,height:ae-.23,levels:qe,shops:Q,owner:te});const jt=new _e(jn),Dt=new _e(un),Un=jt.clone().multiplyScalar(.68),Zt=X.flat(),wa=Ke===4||te.use===Ue.factory||te.use===Ue.warehouse||te.use===Ue.barn,Jt=-J*u+pe*h,Qt=-J*h-pe*u,Pn=Re=>{const[Ie,Le]=Zt[Re],$e=Ie-Zt[0][0],ft=Le-Zt[0][1];return[Ie,ae,Le,($e*Jt+ft*Qt)/(wa?.72:3.6),(-$e*Qt+ft*Jt)/5,wa?-2:-1,et]},ui=A.estimated!==!1,hi=[Ue.house,Ue.factory,Ue.warehouse,Ue.religious,Ue.greenhouse,Ue.barn].includes(te.use),Gt=(ct||A.roof!=="flat")&&(ct||A.industrial||A.building||l?.connected&&(Ee>0||hi))&&!W&&!A.size&&!A.registryHeight&&!A.explicitHeight&&ui&&X.length===1&&(qe<=2||te.use===Ue.religious&&qe<=3)&&ri(Zt,te.use,ae,ct),Ma=Gt&&te.use===Ue.greenhouse&&qe===1&&(ct||!A.roof);if(Ma){if(l){const Ie=(Le,$e)=>-l(Le,$e);Ie.connected=l.connected;for(let Le=0;Le<Zt.length;Le++)Me=Math.max(Me,-No(Ie,...Zt.at(Le-1),...Zt[Le]));te.base=Me,te.H=Me+ae}const Re=[0,1,2,3].map(Ie=>Pn((Ie+Gt.i)%4));Lf(Re,Gt.rise,(...Ie)=>E(de,...Ie,Dt),Ie=>{te.H+=Gt.rise,te.roof={block:A,end:de.pos.length/3,original:Dt};for(const Le of Ie)L(de,...Le.map($e=>$e.slice(0,3)),jt)})}else if(Gt){const[Re,Ie,Le,$e]=[0,1,2,3].map(nt=>Pn((nt+Gt.i)%4)),ft=(nt,Ht)=>nt.map((hn,vt)=>vt===1?ae+Gt.rise:(hn+Ht[vt])/2),at=ft(Re,Ie),st=ft(Le,$e);E(de,Re,at,st,$e,Dt),E(de,at,Ie,Le,st,Dt),te.H+=Gt.rise,te.roof={block:A,end:de.pos.length/3,original:Dt};const Ne=nt=>nt.slice(0,3);L(de,Ne(Re),Ne(Ie),Ne(at),jt),L(de,Ne(Le),Ne($e),Ne(st),jt)}else{for(const[Re,Ie,Le]of ee)L(de,Pn(Re),Pn(Le),Pn(Ie),Dt);!W&&!A.size&&(te.roof={block:A,end:de.pos.length/3,original:Dt})}const qn=!W&&A.residential&&ae>=18&&X.length===1&&V>0&&eu({ring:X[0],H:ae,U:Jt,V:Qt,shell:jt,roof:Dt,quad:(...Re)=>E(de,...Re),budget:V});if(qn&&(V-=qn.quads),!W)for(const Re of X)p.push({pts:Re,H:ae,owner:te});const di=!W&&A.sign?Xl(X[0],Jt,Qt):null;for(const Re of X)for(let Ie=0,Le=Re.length-1;Ie<Re.length;Le=Ie++){const[$e,ft]=Re[Le],[at,st]=[Re[Ie][0]-$e,Re[Ie][1]-ft],Ne=Math.hypot(at,st);if(Ne<1e-6)continue;const nt=Re===X[0]&&Ie===Ao?.i,Ht=te.use===Ue.factory||te.use===Ue.warehouse||te.use===Ue.barn,hn=ie.length||!Ee?nt:Re===X[0]&&at*Jt+st*Qt<-.8*Ee,vt=(A.industrial===!0||["factory","warehouse","barn"].includes(A.building)||(Ve||le==="industrial")&&!A.residential&&Ne>=9)&&!A.holes?.length,Ft=(ae-.23)/Math.max(1,qe),xt=Ht&&hn&&!W&&Ne>=6&&ae>=3&&(qe===1&&Ee>0||vt&&qe<=2&&Ft>=2.7),Ut=Ht?4.6:te.use===Ue.greenhouse?3.2:te.use===Ue.shop?3.3:te.use===Ue.religious?3.8:3.55,en=W?Math.max(1,Math.round(Ne/He)):xt?Math.max(Ne>=6?3:1,2*Math.floor(Ne/Ut/2)+1):te.use===Ue.house?nt?Math.min(4,Math.max(1,Math.round(Ne/4.2))):Math.max(1,Math.min(2,Math.floor(Ne/6.5))):Math.max(1,Math.round(Ne/(nt?Ut:Ut*1.4))),tn=xt?6+Math.min(.86,4.2/Ft):Ke+.1+.8*((et+(Ie+1)*.61803398875)%1),nn=(ut,bt,dn)=>[$e+ut*at,bt,ft+ut*st,ut*en-(xt||nt&&te.use===Ue.shop?Math.floor(en/2):0),bt*qe/(W?ae:ae-.23),dn,et],It=(ut,bt,dn,Bn)=>E(de,nn(0,ut,Bn),nn(1,ut,Bn),nn(1,bt,Bn),nn(0,bt,Bn),dn);if(!W&&(A.levels||A.sign&&ae>=18)&&Re===X[0]){const ut=new _e(Te??7049602),bt=new _e(10197902),dn=vo(Ne);if(dn<16&&(!A.housingFloors||Math.abs(at*Jt+st*Qt)<Ne*.4)){if(It(0,3,bt,0),It(3,ae-.23,jt,0),di?.has(Ie)){const rt=o.children.length;m.add(o,te,A.sign,$e,ft,at,st,ae,Oe),o.children.length>rt&&x.push(o.children[rt])}const Pt=(rt,wt)=>[$e+rt*at-st*.04/Ne,wt,ft+rt*st+at*.04/Ne],it=Oe?.stripe??.24,yt=ae*(Oe?.rise??1)-.23,Rt=(rt,wt,Dn,Bt,pn)=>E(de,Pt(rt,Dn),Pt(wt,Dn),Pt(wt,Bt),Pt(rt,Bt),pn);Rt(.025,it,3,yt,ut),Oe&&(Rt(it+.01,it+.027,3,ae-.23,Un),Rt(.86,.98,3,Math.min(.39*ae,15),ut),.13*ae>3&&Rt(it+.027,.86,3,Math.min(.13*ae,5.5),bt))}else if(dn<6)It(0,ae-.23,jt,Ne>=2.1?tn:0);else{const Pt=Math.max(1,Math.round((Ne+1e-9)/12)),it=(yt,Rt,rt,wt)=>[$e+yt*at-rt*st/Ne,Rt,ft+yt*st+rt*at/Ne,yt*Pt*3,Rt*qe/(ae-.23),wt,et];for(let yt=0;yt<Pt;yt++){const Rt=yt/Pt,rt=(yt+1/3)/Pt,wt=(yt+1)/Pt,Dn=(Bt,pn,ka,Sa,pi,Xn)=>E(de,it(Bt,ka,pn,Xn),it(Sa,ka,pn,Xn),it(Sa,ae-.23,pn,Xn),it(Bt,ae-.23,pn,Xn),pi);Dn(Rt,0,0,rt,ut,tn),Dn(rt,.57,0,wt,jt,tn);for(const Bt of[rt,wt])E(de,it(Bt,0,0,0),it(Bt,0,.57,0),it(Bt,ae-.23,.57,0),it(Bt,ae-.23,0,0),Un);E(de,it(rt,ae-.23,0,0),it(wt,ae-.23,0,0),it(wt,ae-.23,.57,0),it(rt,ae-.23,.57,0),Dt)}}}else{const ut=A.residential&&ae>=18&&vo(Ne)<=16&&Math.abs(at*Jt+st*Qt)<.2*Ne,bt=!W&&!ut&&Ne>2&&ae>=2.6&&ae<3.5&&te.use!==Ue.other&&(!Ee||te.use===Ue.house||te.use===Ue.shop||te.use===Ue.greenhouse||te.use===Ue.barn);bt&&(te.low??=[]).push(de.pos.length/3),(nt||xt)&&(te.front??=[]).push(de.pos.length/3),It(0,W?ae:ae-.23,jt,!ut&&Ne>2&&(ae>=3.5||(Ee>0||bt)&&!W)?tn:0)}W||(qn?It(ae-.23,ae+qn.rise,jt,0):It(ae-.23,ae,Un,0))}if(l){for(let Re=te.start*3+1;Re<de.pos.length;Re+=3)de.pos[Re]+=Me;for(const Re of X)for(let Ie=0;Ie<Re.length;Ie++){const[Le,$e]=Re.at(Ie-1),[ft,at]=Re[Ie],st=Math.ceil(Math.hypot(ft-Le,at-$e)/(W?16:6));let Ne=Le,nt=$e;for(let Ht=1;Ht<=st;Ht++){const hn=Ht/st,vt=Le+(ft-Le)*hn,Ft=$e+(at-$e)*hn,xt=No(l,Ne,nt,vt,Ft)-.2;if(xt<Me-.2){const Ut=Ma?Math.max(xt,Me-.32):xt;if(E(de,[Ne,Ut,nt],[vt,Ut,Ft],[vt,Me,Ft],[Ne,Me,nt],Un),Ut>xt){const en=(tn,nn,It)=>[tn,nn,It,Math.hypot(tn-Le,It-$e),Ut-nn,0,-1];E(de,en(Ne,xt,nt),en(vt,xt,Ft),en(vt,Ut,Ft),en(Ne,Ut,nt),Un)}}Ne=vt,nt=Ft}}}te.end=de.pos.length/3,!A.roofEvidence&&(W?G++:A.size?Y++:$++)}}Se(me,oe);const ve=O("roads");for(const _ of e.roads){const K=$o(_);let H;for(const W of _.points){const A=d(W);if(H&&yo(H,A,n/2+K,i/2+K)){_.bridge===!0?ue++:ce++;break}H=A}}for(const _ of z.roads){const{paving:K,curb:H,margin:W}=g.startRoad(_,ve.pos.length/3),A=_.points.map(d),F=$o(_);if(_.bridge===!0){mu(A,F,S.get(_),(...Z)=>E(ve,...Z),p,K);continue}const X=Xs(A,F+W);let ee=0;for(let Z=1;Z<A.length;Z++){const[Q,he]=A[Z-1],[xe,fe]=A[Z],ge=xe-Q,ae=fe-he,de=Math.hypot(ge,ae);if(de<.01)continue;const Me=(De,Fe,Qe,Ve=0,Ke=0)=>{const et=X[Z-1],He=X[Z],qe=ae/de,J=-ge/de;return[Q+ge*De+Fe*((et?.[0]??qe)*(1-De)+(He?.[0]??qe)*De),Qe,he+ae*De+Fe*((et?.[1]??J)*(1-De)+(He?.[1]??J)*De),Fe,ee+de*De,Ve,Ke]},te=_.roadClass==="path"?.106:.12;for(const[De,Fe,Qe]of[[F+W,.087,H],[F,te,K]]){const Ve=De===F?F:0;for(const[Ke,et,He]of Ve?qs(S.get(_),ee,de):[[0,1,0]])E(ve,Me(Ke,De,Fe,Ve,He),Me(Ke,-De,Fe,Ve,He),Me(et,-De,Fe,Ve,He),Me(et,De,Fe,Ve,He),Qe);for(const Ke of Z===1?[0,1]:[1]){if(X[Z-1+Ke])continue;const et=He=>[Q+ge*Ke+De*Math.cos(He*Math.PI/6),Fe-.009,he+ae*Ke+De*Math.sin(He*Math.PI/6)];for(let He=0;He<12;He++)L(ve,Me(Ke,0,Fe-.009),et(He),et(He+1),Qe)}}ee+=de}}for(const{line:_,tris:K}of zl(z.roads,d)){const{paving:H}=g.startRoad({..._,lanes:1,width:3},ve.pos.length/3);for(const[W,A,F]of K)L(ve,W,A,F,H)}if(w.length){g.startRoad({surface:"asphalt"},ve.pos.length/3);const _=new _e(15329503);for(const[K,H,W,A]of w)E(ve,K,H,W,A,_)}function je(){for(const[_,K]of D){if(!K.pos.length)continue;const H=new At;if(H.setAttribute("position",new tt(K.pos,3)),H.setAttribute("color",new tt(K.rgb,3)),H.computeVertexNormals(),H.setAttribute("street",new tt(K.attr,4)),_!=="roads"){const A=new Uint8Array(K.pos.length/3);for(const F of K.parts){A.fill(F.wallPaint??F.use,F.start,F.end);for(const X of F.low||[])A.fill(F.use+20,X,X+6);for(const X of F.front||[])A.fill(A[X]+40,X,X+6)}H.setAttribute("facadeUse",new ws(A,1))}_==="roads"&&(g.bindRoads(H),l&&xo(H,l));const W=new gt(H,_==="roads"?g.road:g.wall);W.userData.siteBackdrop=!0,W.userData.__noGtao=!0,W.receiveShadow=!0,o.add(W),K.mesh=W,_==="skyline"&&(W.name="원경 건물"),_!=="roads"&&B.push({mesh:W,parts:K.parts,far:_==="skyline",outside:!1})}D.clear()}je();const we=B.length,ze=p.length,Pe=gs(U,d,l);Pe&&o.add(Pe);const Be=gs(C,d,l);Be&&(Be.visible=!1,Be.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Be));const Ae=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],Ze=St-Math.max(Math.abs(r[0]),Math.abs(r[1]));let We;const R=Js(p,P.userData.treeShadows,l);if(R&&l){const _=R.mesh.geometry;R.mesh.geometry=ya(_,l,!0),_.dispose()}R&&o.add(R.mesh);const ne=Yf(o,T);return{group:o,shore:k,count:$,distantCount:G,illustrated:Y,omitted:se,cutRoads:ce,cutBridges:ue,walls:p,level:l,setAerial(_,K){const H=B.splice(we);for(const{mesh:W}of H)W.removeFromParent(),W.geometry.dispose();if(p.length=ze,_&&le==="industrial"&&K?.near){const W=Df(K.near,e,r);W.length&&(Se(W,null),je())}o.userData.inferredHalls=B[we]?.parts.length||0,(H.length||o.userData.inferredHalls)&&(We=null,R?.refresh()),Ef(B,_?K:null),g.setAerial(_),b=_===!0,M()},baseAt:(_,K,H)=>N.get(_)?.base??l?.(K,H)??0,displayed:_=>!!N.get(_)?.mesh?.visible,lighting(_){P.userData.applyWater?.(_),P.userData.applySeason?.(_),j?.material.userData.apply?.(_),Pe?.material.userData.weather(_.weather),Be?.material.userData.weather(_.weather),g.apply(_),v=_.night;const K=_.sun;R?.paint(_.weather,_.night,K?.dir?{dir:[-K.dir[0],K.dir[1],K.dir[2]]}:K,_.season)},update(_,K=!1){Be&&(Be.visible=K);const H=n/2-_.position.x,W=_.position.z-i/2,A=_.position.y;if(!We||We.x!==H||We.z!==W||We.h!==A||We.walking!==K){We={x:H,h:A,z:W,walking:K};let F=!1;for(const X of B)if(X.far){const ee=Math.max(Math.hypot(H,W),Math.hypot(n,i)/2)>=Ze;(ee||X.outside)&&us(X,Ae,H,A,W,K),X.outside=ee}else us(X,Ae,H,A,W,K)&&(F=!0);F&&(ne.sync?.(),R?.refresh())}M()},dispose(){o.removeFromParent(),R?.dispose(),P.removeFromParent();for(const _ of P.children)_.geometry.dispose(),_.material.dispose();ne();for(const _ of o.children)_.geometry.dispose();j?.material.dispose(),Pe?.material.dispose(),Be?.material.dispose(),m.dispose(),g.dispose(),k?.dispose()}}}function Fu(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Hu(e,t,r,n){const{scene:i,camera:a,w:s,d:c}=e;let l,o,f,u,h,d;const g=i.children.find(j=>j.userData.reviewGround),p=g?.geometry?.type==="PlaneGeometry"&&g.rotation.x===-Math.PI/2&&g.material?.isMeshBasicMaterial&&g.geometry.parameters.width>=960&&g.geometry.parameters.height>=960,m=i.children.filter(j=>j.userData.yardStripe),v=new Set,b={value:null},x=[-.55,.64,.53],M=p?xf(e,g,n):null;let k=null,z=null;function S(){if(!(!o?.group.visible||!d))return g?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-c/2)}function y(){k&&a.near===k.near&&(a.near=k.base,a.updateProjectionMatrix()),k=null}function w(){if(y(),!!f){M?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),l?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const j of v)j.visible=!0;v.clear()}}function C(){if(f){if(o){o.group.visible=!0;for(const D of m)D.visible&&(v.add(D),D.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(f);const j=new Map;for(const{pts:D,owner:B}of o.walls||[])j.has(B)||j.set(B,[]),j.get(B).push(D.map(([N,O])=>[s/2-N,c/2+O]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),l.apply({...f,mapped:!!o}),b.value=f.sun?.dir||x,o?.level&&!d&&(d=Pc(i,o.level,{...f,w:s,d:c,groundSun:b,grain:l.grain,shore:o.shore})),d){const j=o.level,D=Math.min(220,Math.min(g.geometry.parameters?.width??960,g.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:c/2,radius:D,height(B,N){const O=s/2-B,L=N-c/2,E=D/Math.max(D,Math.hypot(O,L));return j(O*E,L*E)}}}h.apply(f),d?M?.show(f,o,j=>{const D={...f,sun:j};t.siteSun=j?.alt>0?j:null,r(t.siteSun?"현장":"기본"),o.lighting(D),l.relight(),b.value=j?.dir||x}):(M?.dispose(),M?.showVector(f,o)),n()}}function U(j,D=!1){if(D&&Fu(f,j)||!j&&!f)return;if(w(),(!j?.data||f?.data!==j.data||f?.terrain!==j.terrain||f?.bearing!==j.bearing||f?.offset!==j.offset)&&(o?.dispose(),o=null),(!u||!j||f?.terrain!==j.terrain||f?.offset!==j.offset||f?.bearing!==j.bearing||f?.data!==j.data||f?.season!==j.season||f?.weather!==j.weather||f?.night!==j.night)&&(u?.dispose(),u=null),f=t.siteContext=j,!f){M?.dispose(),r("기본");return}try{l??=jf(e),h??=Ri(e),j.data&&!o&&(o=Du({...j,w:s,d:c,connected:p,wake:n}),i.add(o.group)),j.terrain&&!u&&(u=sr({...j,w:s,d:c,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,r(t.siteSun?"현장":"기본"),C()}catch(N){throw w(),M?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,f=t.siteContext=null,r("기본"),N}}function P(){w(),M?.dispose(),u?.dispose(),u=null,l?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,l=null,f=null}return t.siteContext&&U(t.siteContext),{beforeFrame(j){return z=j,n(),()=>{z===j&&(z=null)}},apply:U,suspend:w,resume:C,dispose:P,active:()=>!!f,clearOrbit(){const j=S();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,D)=>!!o?.group.visible&&kr(e,t,j,D,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!f))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const D=k&&a.near===k.near?k.base:a.near,B=a.position.y-(S()?.ground??0),N=Math.max(D,Math.min(12,B/32));N!==a.near&&(a.near=N,a.updateProjectionMatrix(),k={base:D,near:N})}else y();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&lr(e.renderer.domElement,a,f.bearing),Mr(e,f,o,t.fp?.on||t.fp?.trans),!!l.update()||!!j}}}const ro=(e,t,r)=>Math.max(t,Math.min(r,e));function Iu({data:e,bearing:t=180,offset:r=[0,0]},n,i,a){const s=S=>rn(S,t,r),c=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const y=Ei(S,s);if(!y||Mn(y[0],n,i,y.slice(1)))continue;const w=Math.sqrt(Xe(S,r,!0)),C=ro(S.height||5,2,400);let U=0,P=0;for(const j of y[0])U+=j[0],P+=j[1];c.push({distance:w,height:C,angle:Math.atan2(U,P)})}c.sort((S,y)=>S.distance-y.distance);const l=e.roads.map(S=>Math.sqrt(Xe(S,r,!1))).sort((S,y)=>S-y),o=Math.max(n,i),f=c.slice(0,4),u=Math.max(0,...f.map(S=>S.height)),h=f[0]?.distance||0,d=l.length?Math.min(l[0]+9,f.length?2*h+35:1/0):0,g=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(f.at(-1)?.distance||0)+12))));let p=Math.PI-.58,m=-1/0;for(let S=0;S<12;S++){const y=Math.PI-.58+S*Math.PI/6;let w=0;for(const C of f){const U=Math.cos(y-C.angle);w+=(U>.65?-3:-U)/(1+C.distance/50)}w>m&&(m=w,p=y)}const v=ko({data:e,bearing:t,offset:r},n,i).filter(S=>S.kind!=="road"&&S.distance<100),b=v.filter((S,y)=>v.findIndex(w=>w.name===S.name)===y).slice(0,3);let x=g;if(b.length){let S=0,y=0;for(const w of b){const C=w.height>20?1.85:1;S+=C*w.x/w.distance,y+=C*w.z/w.distance,x=Math.max(x,Math.min(105,w.distance+12+w.height*.25))}Math.hypot(S,y)>.45&&(p=Math.atan2(-S,-y))}const M=b.length&&e.extra?.length?1.06:ro(.84+u*.002,.84,1.04),k=a>=1.8,z=Math.max(x*2/ro(a,.42,1.22),Math.hypot(n,i)*(k?1.85:1.55)/ro(a,.42,1));return{rx:M,ry:p,span:z,vx9:k?-.15:0,vy9:k?.087:0}}function qu(e,t,r,n,i){if(!e?.data)return!1;const{rx:a,ry:s,span:c,vx9:l,vy9:o}=Iu(e,t,r,n.aspect),f={rx:a,ry:-s,zoom:.88,dk9:1,vx9:l,vy9:o};if(!i(f))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...f,dk9:Math.max(1.5,c/h)})}export{Gu as Controls,qu as moveOverview,Hu as siteView};
