const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as Me,bT as an,j as I,cD as qo,cG as mi,e as gi,r as vi,_ as xi}from"./index-m5LuMOOS.js";import{V as ot,al as bi,I as Xo,D as zn,y as ln,L as Ot,B as At,F as tt,ay as sn,x as cn,M as gt,f as Re,az as xs,m as yo,t as pa,r as Mn,s as ma,R as On,aA as bs,ah as Cn,b as Tt,J as An,aB as ys,X as Yo,aw as ws,ao as xn,ap as ga,O as yi,o as wi,aC as jo,aD as Uo,aE as Mi,W as Ms,w as Sa,k as ki,aF as Si,S as Gn,a9 as ks,n as wo,ar as Tn,aG as zi,aH as za,C as Ci,aI as Ai,T as ji,a5 as Ss,aJ as Ui,a2 as Pi,aK as Bi}from"./vendor-three-dzB7JZT_.js";import{n as Mo,f as Di,s as Fn,l as Ca,a as zs,t as zt,b as Kt,c as Cs,i as Hn,d as Fi}from"./siteSources-retry-DywSuC0p.js";import{bM as Ii,bN as Yn,bO as Ri,bP as Po,bQ as Ei,bR as Li,bS as As,bT as js,bU as Aa,bV as _i,bW as Ni,bX as Vi,bY as Ti,bZ as Us,b_ as ja,b$ as Wi,c0 as Ua,c1 as Oi,c2 as Gi,c3 as Hi,c4 as qi,c5 as Xi,c6 as va,c7 as qe,c8 as $o,c9 as St,ca as rn,cb as Yi,cc as Pa,cd as kn,ce as Ko,cf as ko,cg as Ba,ch as $i,ci as Ki}from"./usePreviewWarm-B-_MY80v.js";import{l as Bo,a as Zi,b as Ji,h as Ps,s as Qi,c as er,d as Ct,e as tr,f as nr,m as or,t as ar}from"./siteEnvironment-retry-VqqXg7mY.js";import{b as Da}from"./siteLocator-retry-BENi_nqh.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-DrkYbLhc.js";function sr(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*r,a*t-i*r)*180/Math.PI}const fo=new WeakMap;function Bs(e,t){e.style.setProperty("--north",t+"deg")}function ir(e,t){const r=fo.get(e)||{};return r.node=t,fo.set(e,r),r.angle!=null&&Bs(t,r.angle),()=>{r.node===t&&(r.node=null)}}function rr(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(sr(r,n[0],n[2])*10)/10;let a=fo.get(e);a||fo.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&Bs(a.node,i))}const wn=new WeakMap,ht=new ot,lr=135;function cr(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function fr(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function ur(e){const t=wn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Fa(e){const t=wn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function hr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};wn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const g=n.visibleRects[d];if(g.kind!=="road"&&u>=g.left-6&&u<=g.right+6&&h>=g.top-6&&h<=g.bottom+6)return g.name}return null},l=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},c=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},f=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",l,{capture:!0,passive:!0}),e.addEventListener("pointermove",c,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",f,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",l,!0),e.removeEventListener("pointermove",c,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",f,!0)),wn.get(e)===n&&wn.delete(e)}}function dr(e,t,r,n,i=16){const a=new Set,s=[];for(const l of e){const{name:c,half:o}=l;let{x:f,y:u}=l;const h=l.boxH??30,d=l.gapY??(l.boxH!=null?Math.max(22,h+4):34),g=c.replace(/\s+/gu,"").toLowerCase();if(!a.has(g)){if(l.expanded){if(f<-24||f>t+24||u<4||u>r+24)continue;const p=Math.min(o+6,t/2),m=Math.max(t-o-6,t/2),v=Math.min(Math.max(28,h+2),r-6);f=Math.max(p,Math.min(m,f)),u=Math.max(v,Math.min(r-6,u))}else if(f<o+5||f>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([p,m,v,b])=>f+o>p&&f-o<v&&u>m&&u-h<b))continue;if(!s.some(p=>Math.abs(f-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(s.push(f===l.x&&u===l.y?l:{...l,x:f,y:u}),a.add(g),s.length>=i))break}}return s}function pr([e,t,r],[n,i,a],s){const l=n-e,c=a-r;if(i<.75*Math.hypot(l,c))return!0;for(const{pts:o,H:f,owner:u}of s){const h=u?.H??f;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,g]=o.at(-1);for(const[p,m]of o){const v=p-d,b=m-g,x=l*b-c*v;if(Math.abs(x)>1e-8){const M=((d-e)*b-(g-r)*v)/x;if(M>0&&M<1&&t+M*(i-t)<h){const k=((d-e)*c-(g-r)*l)/x;if(k>=0&&k<=1)return!0}}d=p,g=m}}return!1}function mr(e,t,r){const[n,i,a,s]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,s+4]}function gr(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,l]=e[i],[c,o]=e[a];l>r!=o>r&&t<(c-s)*(r-l)/(o-l)+s&&(n=!n)}return n}const Ia=new WeakMap;function vr(e){let t=Ia.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);Ia.set(e,t)}return t}function xr([e,t,r],[n,i,a],s,l=2.5){const c=n-e,o=a-r,f=Math.hypot(c,o);if(f<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(r,a),g=Math.max(r,a);for(const p of s||[]){const{pts:m,H:v,owner:b}=p,[x,M,k,z]=vr(p);if(k<u||x>h||z<d||M>g)continue;const S=b?.H??v;if(S<=Math.min(t,i)||b?.mesh?.visible===!1||gr(m,e,r))continue;let[y,w]=m.at(-1);for(const[C,U]of m){const P=C-y,A=U-w,F=c*A-o*P;if(Math.abs(F)>1e-8){const B=((y-e)*A-(w-r)*P)/F;if(B*f>l&&B<.98&&t+B*(i-t)<S){const _=((y-e)*o-(w-r)*c)/F;if(_>=0&&_<=1)return!0}}y=C,w=U}}return!1}function br([e,t,r],[n,i,a],s,l,c){let o=.01,f=.99;const u=[[e,n,0,s],[t,i,0,l],[r,a,0,c]];for(const[h,d,g,p]of u){const m=d-h;if(Math.abs(m)<1e-8){if(h<=g||h>=p)return!1;continue}let v=(g-h)/m,b=(p-h)/m;if(v>b&&([v,b]=[b,v]),o=Math.max(o,v),f=Math.min(f,b),o>=f)return!1}return!0}function yr(e,t,r,n,i,a,s){let l=1/0,c=1/0,o=-1/0,f=-1/0,u=0;for(const M of[0,t])for(const k of[0,n])for(const z of[0,r]){if(ht.set(M,k,z).project(e),ht.z<-1||ht.z>1)continue;u++;const S=(ht.x+1)*i/2,y=(1-ht.y)*a/2;l=Math.min(l,S),o=Math.max(o,S),c=Math.min(c,y),f=Math.max(f,y)}ht.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(ht.x+1)*i/2,d=(1-ht.y)*a/2;if(u<4||!Number.isFinite(l))return[h-24/s,d-22/s,h+24/s,d+20/s];const g=i*.46,p=a*.44,m=Math.min(g,Math.max(44/s,o-l+14/s)),v=Math.min(p,Math.max(40/s,f-c+12/s)),b=(l+o)/2,x=(c+f)/2;return[b-m/2,x-v/2,b+m/2,x+v/2]}function wr({renderer:e,camera:t,w:r,d:n,h:i,scene:a},s,l,c){const o=e.domElement,f=wn.get(o);if(!f)return;const{host:u}=f,h=!!c;if(!l?.group.visible){u.hidden=!0,f.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(f.expanded||"");if(f.signature===d&&f.layout===l&&f.width===o.width&&f.height===o.height)return;f.layout!==l&&(f.places=Mo(s,r,n),f.nodeSizes.clear()),(f.width!==o.width||f.height!==o.height)&&(f.nodeSizes.clear(),f.blockedCache=null),Object.assign(f,{layout:l,signature:d,width:o.width,height:o.height});const p=u.clientWidth,m=u.clientHeight;if(!(p>0&&m>0))return;const v=u.getBoundingClientRect(),b=!!globalThis.__rot90,x=v[b?"height":"width"]/p||1,M=[...u.children],k=new Map;for(const R of M){const V=R.dataset?.place;V&&k.set(V,R)}const z=[],S=a?.userData?.__neoBounds?.topH||i||5;h||z.push(yr(t,r,n,S,p,m,x));const y=u.parentElement?.querySelector?.(".ns-stamp");y&&y.offsetWidth>0&&z.push([y.offsetLeft-6,y.offsetTop-5,y.offsetLeft+y.offsetWidth+6,m]),z.push([0,0,p,Math.min(m*.12,46/x)],[0,m-42/x,p,m]);const w=typeof performance<"u"?performance.now():0;if(!f.blockedCache||w-f.blockedAt>220){const R=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],X=(v.width||p)*.85,se=(v.height||m)*.85,ce=new Set,ue=me=>{if(!me||ce.has(me)||me===u||me===o||me===y||me.contains?.(u)||me.contains?.(o))return;ce.add(me);const ye=me.getBoundingClientRect?.();ye&&ye.width>0&&ye.height>0&&(ye.width<X||ye.height<se)&&R.push(mr(v,ye,b))};for(const me of Y)ue(me);for(const me of[o?.parentElement,o?.parentElement?.parentElement])for(const ye of me?.children||[]){const le=ye.getBoundingClientRect?.();le&&le.width>0&&le.height>0&&le.width<(v.width||p)*.55&&le.height<(v.height||m)*.35&&ue(ye)}f.blockedCache=R,f.blockedAt=w}const C=[...z.map(R=>R.map(V=>V*x)),...f.blockedCache],U=[r/2-t.position.x,t.position.y,t.position.z-n/2],P=[t.position.x,t.position.y,t.position.z],A=f.expanded?[...f.places.filter(R=>R.name===f.expanded),...f.places.filter(R=>R.name!==f.expanded)]:f.places,F=[];for(const R of A){if(h&&R.kind==="road")continue;const V=l.baseAt?.(R.block,R.x,R.z)??0;if(R.kind==="road"&&pr([R.x,V+1,R.z],U,l.walls)||R.block&&!l.displayed(R.block))continue;const Y=k.get(R.name);if(!Y)continue;let X=f.nodeSizes.get(Y);X||(X={w:Y.offsetWidth||64,h:Y.offsetHeight||26},f.nodeSizes.set(Y,X));const se=f.expanded===R.name,ce=h?[Math.min(Math.max(R.height*.45,3.8),8.5),Math.max(3.6,R.height+1)]:R.height>14?[R.height+1.2,R.height*.55,R.height*.25]:[R.height>0?R.height+(R.kind==="park"?4:1.2):R.kind==="park"?4:R.kind==="road"?1:3.5];for(const[ue,me]of[[R.x,R.z],...R.near?[R.near]:[]]){const ye=r/2-ue,le=n/2+me;for(const je of ce){const re=je+V,q=Math.hypot(ye-t.position.x,re-t.position.y,le-t.position.z);if(h&&q>lr||(h||t.position.y<S+6)&&br(P,[ye,re,le],r,S,n)||(ht.set(ye,re,le).project(t),ht.z>1||ht.z<-1))continue;const ie=(1+ht.x)*p/2,T=(1-ht.y)*m/2;if(!se&&(ie<0||ie>p||T<0||T>m)||xr([ue,re,me],U,l.walls,h?2.5:15))continue;const oe=R.kind==="road"?1:cr(q,h,se),G=X.w*x*oe/2,ke=X.h*x*oe;F.push({...R,node:Y,x:ie*x,y:T*x,half:G,boxH:ke,scaleFactor:oe,camDist:q,expanded:se})}}}const B=fr(p*x,m*x,h),_=dr(F,p*x,m*x,C,B),O=new Map;for(const R of _)O.set(R.node,R);const L=[];for(const R of M){const V=O.get(R);if(!V){R.style.visibility="hidden";continue}R.style.visibility="visible";const Y=Math.round(V.x/x*2)/2,X=Math.round(V.y/x*2)/2,se=V.scaleFactor??1;R.style.transform=se===1?`translate(${Y}px,${X}px) translate(-50%, -100%)`:`translate(${Y}px,${X}px) translate(-50%, -100%) scale(${se})`;const ce=V.expanded||V.camDist<=140?1:Math.max(.86,Math.round((1-(V.camDist-140)*.14/450)*100)/100);if(R.style.opacity=ce===1?"":String(ce),!b&&Number.isFinite(v.left)&&Number.isFinite(v.top))L.push({name:V.name,kind:V.kind,left:v.left+V.x-V.half,right:v.left+V.x+V.half,top:v.top+V.y-V.boxH,bottom:v.top+V.y});else if(b&&typeof R.getBoundingClientRect=="function"){const ue=R.getBoundingClientRect();L.push({name:V.name,kind:V.kind,left:ue.left,right:ue.right,top:ue.top,bottom:ue.bottom})}}f.visibleRects=L}function Mr({camera:e,renderer:t,w:r,d:n,h:i,scene:a,canApproach:s},l,c,o,f){if(l.fp?.on||l.fp?.trans||l.pending||l.pendingArm||l.dir==="dragOpen"||l.dir==="pinch"||l.dir==="armedPlace"||l.dir==="scroll"||l.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:g}=t.domElement.getBoundingClientRect();if(!(d>0&&g>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,m=new ot;let v=1/0,b=-1/0,x=1/0,M=-1/0;for(const S of[0,r])for(const y of[0,p])for(const w of[0,n]){if(m.set(S,y,w).project(e),!(m.z>=-1&&m.z<=1))return!1;const C=u+d*(1+(f?m.y:m.x))/2,U=h+g*(1+(f?m.x:-m.y))/2;v=Math.min(v,C),b=Math.max(b,C),x=Math.min(x,U),M=Math.max(M,U)}if(b-v>d*.46||M-x>g*.46)return!1;const k=(c-(v+b)/2)/Math.max(22,(b-v)*.55),z=(o-(x+M)/2)/Math.max(22,(M-x)*.55);return k*k+z*z<=1&&s?.(c,o)!==!1}function kr(e,t,r){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const f=t();!f||o.target!==f.element||!f.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:f,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function l(o){s(o);const f=n;if(i(),!f||!o.isPrimary||o.button!==0||o.timeStamp-f.time>420)return;const u=t();u===f.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const c={pointerdown:a,pointermove:s,pointerup:l,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,f]of Object.entries(c))e.addEventListener(o,f,{capture:!0,passive:!0});return()=>{i();for(const[o,f]of Object.entries(c))e.removeEventListener(o,f,!0)}}const Sr={spring:"04",summer:"07",autumn:"10",winter:"01"},zr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function mn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:l}=e,c=i==="now"?r.slice(0,10):r.slice(0,5)+Sr[i]+"-15",o=a==="now"?r.slice(11,16):a,f=h=>Ii({...n,date:c,time:h,bearing:s});let u=f(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=f("17:00")),u&&u.alt<=0&&(u=f("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?zr(+c.slice(5,7)):i,weather:l?.weather||e.weather}}function Cr(e,t,r,n=globalThis){let i=!1,a,s,l;const c=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=r=a=s=l=null)},o=f=>{if(i)return;const u=r;c(),u(f)};return e.then(f=>{if(i)return;const u=t();if(!f.detail||!u?.beforeFrame||n.document?.hidden)return o(f);l=f,f.detail.then(h=>{i||o({...l,...h,detail:null})}),a=u.beforeFrame(()=>o(l)),s=n.setTimeout(()=>o(l),100)}),c}const Ar={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function jr(e,t,r,n,i){const a=e[t-1],s=e[t];let l=a[0]+r*(s[0]-a[0]),c=a[1]+r*(s[1]-a[1]),o=0;for(let f=i>0?t:t-1;f>=0&&f<e.length&&o<n;f+=i){const[u,h]=e[f],d=Math.hypot(u-l,h-c);if(!d)continue;const g=Math.min(n-o,d);l+=(u-l)*g/d,c+=(h-c)*g/d,o+=g}return{x:l,y:c,length:o}}function Ur({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=g=>jr(e.points,t,r/n,50,g),s=a(-1),l=a(1),c=s.length+l.length,o=l.x-s.x,f=l.y-s.y;if(c+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,f)<.9*c)return;const u=i.elevation(l.x,l.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,c*.035))return;const h=Math.atan2(o*Math.sign(u),f*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function Pr(e,t,r){const n=Di(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",Ar[i.surface],i.lanes&&i.lanes+"차로",a,Ur(n,r)].filter(Boolean).join(" · ")}const Br={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},uo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},pt=[0,0];function ho(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Dr({shown:e,children:t,overlap:r,canvas:n}){const[i,a]=Me.useState(!1);Me.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=Me.useRef(null);an.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),f=o.parentElement,h=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=f.getBoundingClientRect(),m=h.getBoundingClientRect().top;if(!p.height)return;const v=(p.bottom-m+8)*f.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},g=new ResizeObserver(d);return g.observe(f),g.observe(h),d(),()=>g.disconnect()},[n]),Me.useEffect(()=>{const o=s.current;let f;const u=()=>{clearTimeout(f),o.open&&(f=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(f),o.removeEventListener("toggle",u)}},[]),Me.useEffect(()=>{function o(f){const u=s.current;if(u?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(f.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const l=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsx("div",{className:"ns-origin",children:I.jsxs("details",{ref:s,className:r?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":c,title:c,children:"ⓘ"}),I.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&I.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+uo[e.forecast.weather]:uo[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(Us,{}),e.osm&&!l&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),ho(l,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Fr({canvas:e,action:t,onPress:r}){const n=Me.useRef(null),[i,a]=Me.useState(null);return an.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,l=()=>a(s.querySelector(".ns-dial-slot"));l();const c=new MutationObserver(l);return c.observe(s,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),an.useLayoutEffect(()=>i?ir(e,n.current):void 0,[e,i]),i&&qo.createPortal(I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:r,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,l)=>I.jsx("b",{style:{"--turn":l*90+"deg"},children:I.jsx("i",{children:s})},s)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function Ir({category:e}){switch(e){case"station":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),I.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),I.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return I.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[I.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),I.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return I.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:I.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Rr({canvas:e,state:t,dimensions:r,onWake:n}){const i=Me.useRef(null),[a,s]=Me.useState(null),l=a?.data===t?.data?a?.name:null,c=Me.useRef(t?.data),o=Me.useRef(n);an.useLayoutEffect(()=>{c.current=t?.data,o.current=n}),an.useLayoutEffect(()=>hr(e,i.current,{onExpand:h=>s(h?{data:c.current,name:h}:null)}),[e]),gi(!!l,()=>{Fa(e),s(null)},{esc:!0}),an.useLayoutEffect(()=>{l||Fa(e),ur(e),o.current?.()},[e,l,t,r]);const f=Me.useMemo(()=>Mo(t,...r),[t,r]),u=Me.useMemo(()=>f.filter((h,d)=>f.findIndex(g=>g.name===h.name)===d),[f]);return I.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",g=!d&&l===h.name;return I.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":g?"true":void 0,children:d?h.name:I.jsxs(I.Fragment,{children:[I.jsx(Ir,{category:h.category}),I.jsx("em",{className:"ns-place-name",children:g?h.name:h.shortName||h.name}),g?I.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?I.jsx("small",{children:h.range}):null]})},h.name)})})}function Er({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:a}){const[s,l]=i,c=Me.useMemo(()=>As(e,n,t,s,l),[e,n,t,s,l]),o=Me.useMemo(()=>js(e,a,t),[e,a,t]),f=qi(e),u=e.roads.filter(b=>b.bridge),[h,d]=Me.useState(null),g=Xi(e,n,t,s,l),p=b=>b.map(([x,M])=>x+","+-M).join(" "),m=Me.useRef(null),v=b=>{const x=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.current.getScreenCTM().inverse()),M=[Math.round(x.x),-Math.round(x.y)];if(va(e,M))return d(e);d(null),r(M)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:m,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:b,east:x,north:M,south:k},z)=>I.jsx("rect",{x:b,y:-M,width:x-b,height:M-k,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,x)=>I.jsx("path",{d:[b.points,...b.holes||[]].map(M=>"M"+p(M)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+x)),e.roads.map((b,x)=>!b.bridge&&I.jsx("polyline",{points:p(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},x)),u.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,x)=>I.jsx("polyline",{points:p(b.points),strokeWidth:b.width+1.8,stroke:Da.edge},"edge"+x)),u.map((b,x)=>I.jsx("polyline",{"data-bridge":"",points:p(b.points),strokeWidth:b.width,stroke:Da.deck},"deck"+x))]}),e.buildings.map((b,x)=>I.jsx("path",{d:[b.points,...b.holes||[]].map(M=>"M"+p(M)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},x)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[I.jsx("rect",{x:-s/2,y:-l/2,width:s,height:l,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-l/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:ho(!0,!1)})]}),(c.building||c.road||c.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",g?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),u.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{d(null),r(pt)},children:"중심 복원"})]})]})}function Wu({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:a,active:s,hidden:l,close:c,clearRef:o,onLight:f,photoMode:u}){const[h,d]=Me.useState(""),[g,p]=Me.useState([]),[m,v]=Me.useState(Yn),b=!!m.city&&!h.trim(),x=g.length>0&&!g[0].regional&&(g[0].verifyOnMap||g[0].lot),M=Me.useRef(null);Me.useEffect(()=>()=>M.current?.abort(),[s,n]);const[k,z]=Me.useState(null),[S,y]=Me.useState(null),[w,C]=Me.useState(pt),[U,P]=Me.useState(null),A=Me.useMemo(()=>Ri(S,w),[S,w]),[F,B]=Me.useState("now"),[_,O]=Me.useState("now"),[L,R]=Me.useState("clear"),[V,Y]=Me.useState(null),[X,se]=Me.useState(!0),ce=Me.useMemo(()=>Fn(A,w,V),[A,w,V]),ue=ce??V??180,me=Me.useMemo(()=>Pr(A,w,k),[A,w,k]),[ye,le]=Me.useState(null),[je,re]=Me.useState(""),[q,ie]=Me.useState(""),[T,oe]=Me.useState(null),[G,ke]=Me.useState(null),[xe,Ue]=Me.useState(null),we=Me.useRef(null),Ae=Me.useRef(null),Be=Me.useRef(null),[Fe,Pe]=Me.useState(!1);an.useImperativeHandle(t,()=>K);function $e(J,pe=G){const be=J.read();J.overview(pe)&&(Be.current||(Be.current=be),Pe(!0))}function N(J){return!Be.current||!J?.move(Be.current)?!1:(Be.current=null,Pe(!1),!0)}Me.useEffect(()=>{if(!(!Fe||l||u||!G?.data))return kr(window,()=>a.current?.review,N)},[a,Fe,l,u,G?.data]);const ee=()=>a.current?.review,fe=Po.address||!!n,E=()=>{M.current?.abort(),we.current?.abort(),we.current=null,ie("")};function W(){N(ee()),E(),ke(null),Ue(null),ee()?.site.apply(null)}Me.useEffect(()=>{if(!G?.data)return;const J=a.current?.review?.element;if(!J)return;const pe=()=>{const be=a.current?.review;be?.element===J&&Ue(be.site.summary())};return J.addEventListener("neo-site-layout",pe),pe(),()=>J.removeEventListener("neo-site-layout",pe)},[a,G?.data]),Me.useEffect(()=>{o.current=W}),Me.useEffect(()=>{u&&N(a.current?.review)},[a,u]),Me.useEffect(()=>()=>{o.current=null,we.current?.abort()},[o]);function $(J){H(),d(J),M.current=Wi(J,m,n,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&p(pe)})}function H(){W(),Y(null),P(null),p([]),y(null),z(null),C(pt),le(null),re("")}function j(J){H(),P(J),m.province||d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6))}async function D(J,pe){E();const be=new AbortController;we.current=be,ie(J),re("");try{const Xe=await pe(be.signal);be.signal.aborted||Xe()}catch(Xe){be.signal.aborted||re(Xe instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Xe.message||"지금은 불러올 수 없습니다.")}finally{we.current===be&&E()}}async function K(J,pe,be,Xe,Ve,Te){r?.();const Ie={...J,bearing:Fn(J.data)??180,season:"now",day:"now",offset:pt,weather:"clear"},ct=await Ei(ee,Ve,un=>un.site.apply(mn(Ie)));if(Ve.aborted||!ct)return;const{pin:fn,regional:jn}=Ie;(Ie.data?.extra?.length||Ie.data?.places?.length&&Mo(Ie,...ct.dimensions).some(un=>un.kind!=="road"&&un.distance<100))&&$e(ct,Ie),Te&&e?.(Te),v(be),Y(null),C(pt),d(be.province?Xe:pe||fn.latitude.toFixed(6)+", "+fn.longitude.toFixed(6)),P({...fn,addressPin:Ie.addressPin,regional:jn,osm:Ie.osm,officialAddress:Ie.officialAddress}),se(!jn),y(Ie.data),z(Ie.terrain),le(Ie.forecast),ke(Ie),Ue(ct.site.summary()),f(ct.light()),re(jn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ie.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ie.data?!Ie.detail&&!Ie.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Q(){if(H(),v(Yn),d(""),!navigator.geolocation)return re("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");D("위치 확인 중",async()=>{const J=await new Promise((Xe,Ve)=>navigator.geolocation.getCurrentPosition(Xe,()=>Ve(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=Ua(J.coords.latitude+", "+J.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const be=Oi(pe,J.coords.accuracy);return()=>{be.exact?(P(be),d(pe.latitude+", "+pe.longitude)):p([be]),re(be.label+" · 지도에서 위치를 확인해 주세요.")}})}function Z(J){const pe=J||h;Ae.current?.querySelector('input[type="search"]')?.blur();const be=!m.province&&Ua(pe,{allowCenter:!1});if(be)return j(be);H(),D("주소 찾는 중",async Xe=>{const Ve=await Gi(pe,Xe,n,m),[Te]=Ve;if(Ve.length===1&&!Te.confirmPlace&&!Te.regional&&!Te.missingRoads?.length&&(Te.source!=="Esri_KR"||Te.singleBuilding)){const Ie=await Bo(Te,Xe,F==="now"&&_==="now"&&L==="clear",!0,!0);return()=>{P(Te),y(Ie.data),se(!0),z(Ie.terrain),le(Ie.forecast),ae({...Ie,offset:pt,bearing:Fn(Ie.data)??180,season:F,day:_,weather:L})}}return()=>{p(Ve),Ve.length?Ve[0].warning&&!(Ve[0].lot&&Ve[0].verifyOnMap)?re(Ve[0].warning):Ve[0].regional&&!b&&re("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):re("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function te(J){oe(null),D("현장 이동 중",async pe=>{const be=await Bo(J,pe,F==="now"&&_==="now"&&L==="clear",!0,!0);return()=>{P(J),se(!0),C(pt),y(be.data),z(be.terrain),le(be.forecast),v(Yn),p([]),d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6)),ae({...be,offset:pt,bearing:V??Fn(be.data)??180,season:F,day:_,weather:L})}})}function ge(){D("주변 지도 읽는 중",async J=>{const[pe,be]=await Promise.allSettled([Zi(U,J),Ji(U,{signal:J})]);if(pe.status==="rejected")throw pe.reason;const Xe=pe.value,Ve=[];return Hi(Xe)?(be.status==="rejected"&&Ve.push("먼 지형은 불러오지 못했습니다."),()=>{y(Xe),z(be.value||null),se(!0),C(pt),w!==pt&&le(null),re(Ve.join(" "))}):()=>re(Xe.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ve=U&&Li(U,w);function he(){W(),le(null),D("예보 확인 중",async J=>{const pe=await Ca(ve,{signal:J,accepted:!0});return()=>{le(pe),O("now"),B("now")}})}Me.useEffect(()=>{s||E()},[s]);function Se(){if(!U&&(h.trim()||m.province||g.length)){if(!g.length)return Z();const pe=Ae.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(U&&!S&&!ye&&!G)return D("선택한 현장 불러오는 중",async pe=>{const be=await Bo(U,pe,U.regional||F==="now"&&_==="now"&&L==="clear",!1,!0);return()=>{y(be.data),se(!U.regional),z(be.terrain),le(be.forecast),ae({...be,osm:be.osm||U.osm,offset:pt,bearing:Fn(be.data,pt,V)??V??180,season:F,day:_,weather:L})}});if(ye&&ye.expiresAt<=Date.now())return le(null),re("예보가 만료되었습니다. 다시 조회해 주세요.");const J={officialAddress:U?.officialAddress||U?.source==="Esri_KR",addressPin:ja(U),regional:!!U?.regional,osm:U?.osm||U?.source==="OpenStreetMap",pin:ve||{latitude:36.8,longitude:127},bearing:ue,season:F,day:_,weather:L,data:X?A:null,terrain:X?k:null,offset:w,forecast:ye};G?.detail&&J.data&&G.data===J.data&&G.offset===J.offset&&G.pin?.latitude===J.pin.latitude&&G.pin?.longitude===J.pin.longitude&&G.forecast===J.forecast&&G.terrain===J.terrain&&G.season===J.season&&G.day===J.day&&G.weather===J.weather&&(J.detail=G.detail),ae(J)}function ae(J){const pe=ee();if(!pe)return re("3D 화면을 준비 중입니다.");try{const be=mn(J);pe.site.apply(be),J.data&&(!G?.data||Fe&&(J.data!==G.data||J.offset!==G.offset||J.bearing!==G.bearing))&&$e(pe,J),J.data||N(pe),ke(J),Ue(pe.site.summary()),f(pe.light()),J.detail&&we.current&&(we.current=null,ie("")),c()}catch{W(),re("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Me.useEffect(()=>{if(!G?.detail||s)return;let J=!1;const pe=Cr(G.detail,()=>a.current?.review?.site,({forecast:be,terrain:Xe,data:Ve=G.data,detail:Te=null})=>{if(J||!a.current?.review)return;const Ie={...G,detail:Te,forecast:be,terrain:Xe,data:Ve};try{a.current.review.site.apply(mn(Ie),!0),Ve!==G.data&&(y(Ve),Ue(a.current.review.site.summary())),le(be),z(Xe),ke(Ie),Te||re(be?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const ct={...G,detail:Te};a.current.review.site.apply(mn(ct)),ke(ct),re(Te?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{J=!0,pe()}},[a,G,s]),Me.useEffect(()=>{if(!G)return;const J=new AbortController;let pe=!1;async function be(){if(!(document.hidden||pe||J.signal.aborted)){pe=!0;try{let Ve=G;if(G.forecast)try{const Te=await Ca(G.pin,{signal:J.signal,accepted:!0});if(J.signal.aborted)return;(Te.time!==G.forecast.time||Te.expiresAt!==G.forecast.expiresAt)&&(Ve={...G,forecast:Te},ke(Ve),le(Ie=>Ie===G.forecast?Te:Ie))}catch{if(J.signal.aborted)return;if(le(null),G.data){const Te={...G,forecast:null};a.current?.review?.site.apply(mn(Te)),ke(Te),re("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else N(a.current?.review),ke(null),a.current?.review?.site.apply(null),re("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Ve.day==="now"||Ve!==G)&&a.current?.review?.site.apply(mn(Ve),!0)}catch{N(a.current?.review),ke(null),re("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Xe=setInterval(be,6e4);return document.addEventListener("visibilitychange",be),()=>{clearInterval(Xe),J.abort(),document.removeEventListener("visibilitychange",be)}},[a,G]);const de=(J,pe,be,Xe)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":J,children:Object.entries(pe).map(([Ve,Te])=>I.jsx("button",{type:"button","aria-pressed":String(be)===Ve,onClick:()=>Xe(Ve),children:Te},Ve))}),[Ce,ne]=ee()?.dimensions||[],ze=Me.useMemo(()=>G?.data?.full&&Ce&&ne?As(G.data,G.bearing,G.offset,Ce,ne):null,[G,Ce,ne]),Le=xe?.cutRoads||ze?.road,Ke=xe?.omitted||ze?.building,Ze=xe?.cutBridges||ze?.bridge,Qe=Ze?Le?"도로·교량":"교량":"도로",et=Me.useMemo(()=>js(G?.data,G?.addressPin,G?.offset),[G]),Ge=ee()?.bounds(),He=!!(G&&U&&!u&&!G.regional&&!l&&!q);return Me.useEffect(()=>(Aa(He?()=>oe([{...G.pin,label:"현재 현장",addressPin:G.addressPin,osm:G.osm,officialAddress:G.officialAddress}]):null),()=>Aa(null)),[He,G]),I.jsxs(I.Fragment,{children:[T&&G&&!l&&I.jsx(_i,{api:a,bearing:G.bearing,points:T,initialIndex:0,onPick:te,onClose:()=>oe(null)}),G?.data?.places?.length>0&&!u&&Ge&&ee().element.parentElement&&qo.createPortal(I.jsx(Rr,{canvas:ee().element,state:G,dimensions:ee().dimensions,onWake:()=>ee()?.site?.wake?.()}),ee().element.parentElement),G&&!l&&Ge&&ee().element.parentElement&&qo.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":G.bearing,"data-buildings":G.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ge.width-24)+"px"},children:[G.data&&!u&&I.jsx(Fr,{canvas:ee().element,action:Fe?"내 건물 확대":"주변 조감도",onPress:()=>Fe?N(ee()):$e(ee())}),I.jsxs(Dr,{canvas:ee().element,shown:G,overlap:!!(Le||Ze||Ke),children:[G.data?.missing||G.data?.truncated||!G.data&&G.emptyMap?I.jsx("span",{className:"ns-risk",children:G.emptyMap?"지도 자료 없음":G.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Le||Ze||Ke?I.jsx("span",{className:"ns-risk",children:Le||Ze?Qe+" 겹침 가능 · "+(Ke?"건물 겹침 가능":Ze?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):et?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),ee().element.parentElement),s&&I.jsxs("div",{className:"ns-editor",ref:Ae,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),G?.data&&!u&&I.jsx("button",{type:"button",onClick:()=>{Fe?N(ee()):$e(ee()),c()},children:Fe?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:Q,children:"내 위치"})]}),I.jsx(Ni,{region:m,onChange:J=>{H(),v(J),d("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:Vi(m),onKeyDown:J=>{J.key==="Enter"&&!J.nativeEvent.isComposing&&(h.trim()||b)&&!q&&(J.preventDefault(),Z())},onChange:J=>$(J.target.value)}),I.jsx(mi,{label:"주소",disabled:!!q,onText:$},JSON.stringify([m.province,m.city,m.town,q,h])),!x&&I.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!q,onClick:()=>Z(),children:b?"지도":fe?"검색":"위치 설정"})]}),g.length>0&&I.jsx(Ti,{api:a,bearing:V,openMap:b&&g[0]?.regional,points:g,onPick:j,onDirect:te,editor:!0,onAlternate:J=>{const pe=m.town&&(!/[읍면]$/.test(m.town)||m.village)?J.number:J.address;d(pe),Z(pe)}}),(m.province||g[0]?.regional||U?.regional)&&I.jsx(Us,{}),g[0]?.source==="OpenStreetMap"&&ho(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:Po.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:J=>{const pe=J.target.files[0];pe&&(H(),i(null),D("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const be=JSON.parse(await pe.text());if(!Array.isArray(be)||!be.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(be),re("주소록 "+be.length+"건을 열었습니다.")}}))}})]}),U&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!U.regional&&I.jsx("button",{type:"button",disabled:!!q,onClick:ge,children:"주변 지도 보기"}),Po.weather&&I.jsx("button",{type:"button",disabled:!!q,onClick:he,children:"현재 예보 조회"})]})]}),q&&I.jsx("div",{role:"status",children:q}),je&&I.jsx("div",{role:"status",className:"ns-notice",children:je}),S&&I.jsxs(I.Fragment,{children:[Ce&&ne?I.jsx(Er,{addressPin:ja(U),data:A,offset:w,setOffset:J=>{E(),le(null),C(J)},bearing:ue,dimensions:[Ce,ne]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),k&&I.jsxs("small",{children:["약 ",Math.round(k.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:k.source})," · ",k.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:X,onChange:J=>se(J.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",ce!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ce!=null&&I.jsx("button",{type:"button","aria-pressed":V==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((J,pe)=>I.jsx("button",{type:"button","aria-pressed":(ce==null?ue:V)===pe*90,onClick:()=>Y(pe*90),children:J},J))]}),me&&I.jsx("small",{className:"ns-street",children:me}),S&&ce==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:J=>Y(+J.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),de("계절",{now:"현재",...Br},F,J=>{B(J),le(null)}),de("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},_,O),I.jsx("b",{children:"날씨"}),de("날씨",uo,ye?"":L,J=>{R(J),le(null)}),ye&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[uo[ye.weather]," · ",ye.temperature," °C · 풍속 ",ye.wind," m/s"]}),I.jsxs("small",{children:[ye.time.replace("T"," ")," 한국 시각부터 ",ye.periodHours,"시간 예보 · 강수량 ",ye.precipitation,"mm"]}),ho(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",U?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",X&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),xe&&G?.data===A&&X&&G.bearing===ue&&G.offset===w&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",xe.buildings,"개",xe.illustrated?" · 대장 면적 기반 배치 추정 "+xe.illustrated+"개":""," · 겹친 윤곽 ",xe.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",xe.cutRoads,"곳",xe.cutBridges?" · 교량 "+xe.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{H(),v(Yn),i(null),d(""),O("now"),B("now"),R("clear"),f(ee()?.light()),c()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!q,onClick:Se,children:"3D에 적용"})]})]})]})}function Lr(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,l=1/0,c=-1/0;for(const f of i.points){if(!Number.isFinite(f?.[0])||!Number.isFinite(f?.[1])){a=NaN;break}a=Math.min(a,f[0]),s=Math.max(s,f[0]),l=Math.min(l,f[1]),c=Math.max(c,f[1])}if(!(s-a>=6&&c-l>=6&&s-a<=250&&c-l<=250))continue;const o=Math.hypot(Math.max(a-t,t-s,0),Math.max(l-r,r-c,0));o<130&&n.push({dist:o,box:[(a+s)/2,(l+c)/2,(s-a)/2,(c-l)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const _r=`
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
`;function Nr(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const l of t)if(!(!l?.points||!(l.width>=4)||l.bridge||l.tunnel||["path","footway","track","cycleway"].includes(l.roadClass)||l.surface&&!["paved","concrete","asphalt"].includes(l.surface)))for(let c=1;c<l.points.length;c++){const[o,f]=l.points[c-1],u=l.points[c][0]-o,h=l.points[c][1]-f,d=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let g=0;g<d;g++){const p=(g+.5)/d,m=Math.floor(o+u*p-r[0]+80),v=Math.floor(r[1]-f-h*p+80);if(m<0||m>=160||v<0||v>=160)continue;const b=4*(160*v+m),x=e[b],M=e[b+1],k=e[b+2];e[b+3]!==255||M<55||M>175||Math.max(x,M,k)-Math.min(x,M,k)>36||n.set(b,[M-x,M-k])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(l=>i.map(c=>c[l]).sort((c,o)=>c-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([l,c])=>Math.abs(l-a)<=7&&Math.abs(c-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Vr(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:l,south:c}=e;return i.drawImage(e.texture.image,a-r[0]+80,r[1]-s+80,l-a,s-c),Nr(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function Tr(e,t){const r=[];for(const i of e||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const l=s[0]-a[0],c=s[1]-a[1];Math.hypot(l,c)<2||r.push([a[0],a[1],l,c])}const n=([i,a,s,l])=>Math.hypot(i+s/2-t[0],a+l/2-t[1]);return r.sort((i,a)=>n(i)-n(a)).slice(0,8)}function Wr(e,t,r,n){if(!(n>0))return[];const i=e.filter(l=>l.jimok==="과"&&l.points?.length>=3).map(l=>({a:l,d:qe(l,t,!0)})).filter(l=>l.d<r*r).sort((l,c)=>l.d-c.d),a=[];let s=3200;for(const{a:l}of i){const[c,o]=zs(l.points),f=Math.hypot(c,o),u=c/f,h=o/f,d=([y,w])=>y*u+w*h,g=([y,w])=>w*u-y*h,p=y=>{const w=l.points.map(y),C=Math.min(...w),U=Math.max(...w);return[(C+U)/2,(U-C)/2]},[m,v]=p(d),[b,x]=p(g),M=Math.max(1.3-v,d(t)-m-r),k=Math.min(v-1.3,d(t)-m+r),z=Math.max(1.3-x,g(t)-b-r),S=Math.min(x-1.3,g(t)-b+r);for(let y=Math.ceil(M/5);y<=k/5&&s>0;y++)for(let w=Math.ceil(z/4);w<=S/4&&s>0;w++,s--){const C=[u*(m+y*5)-h*(b+w*4),h*(m+y*5)+u*(b+w*4)],U=Math.hypot(C[0]-t[0],C[1]-t[1]);if(U>r)continue;const P=$o(l.points,C,!0);!P.inside||P.min<1.69||l.holes?.some(A=>{const F=$o(A,C,!0);return F.inside||F.min<1.69})||a.push({p:C,d:U})}if(!s)break}return a.sort((l,c)=>l.d-c.d).slice(0,n*5).map(l=>l.p)}const Ds=14,Vt=34,po=135,bn=1.24,Fs=e=>e/2+(e<=6?2.1:4.6);function Zo(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Vt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=Vt-2;s++){const l=s/Vt,c=r(e.en.map((o,f)=>o+(t.en[f]-o)*l),1.14);if(!c||e.top+(t.top-e.top)*l-2.48*l*(1-l)-c.y<5)return}const a=new ot(0,1,0);for(let s=0;s<e.studs.length;s++){const l=e.studs[s],c=t.studs[s];let o=new ot(l[0],e.top,l[2]);for(let f=1;f<=i;f++){const u=f/i,h=new ot(l[0]+(c[0]-l[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),l[2]+(c[2]-l[2])*u),d=h.clone().sub(o),g=d.length(),p=new bi().setFromUnitVectors(a,d.normalize()),m=h.clone().lerp(o,.5);n.push([m.x,m.y,m.z,.032,g,.032,0,2698545,!1,p]),o=h}}return!0}const In=(e,t)=>e[0]-t[0]||e[1]-t[1],Et=e=>e[0]+","+e[1],Or=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},Gr=Math.tan(Math.PI/8);function Jo(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1],l=n*a+i*s;return l>0&&Math.abs(n*s-i*a)<=l*Gr}const Hr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function Qo(e){return Is(e)}const qr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Xr(e,t){return!qr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function Yr(e){if(e.roads.length<2)return e;const t=new Map;if(Is(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const a=new Set,s=[];for(const l of i){const c=t.get(l);c?a.has(c)||(a.add(c),s.push(c)):s.push(l)}return s}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function Is(e,t,r){const n=[],i=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of c.points){const h=o.at(-1);(!h||In(h,u))&&o.push(u)}if(o.length<2)continue;const f={...c,points:o,sourceRoad:c};n.push(f);for(const u of[0,o.length-1]){const h=Et(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:f,i:u})}}for(const{points:c}of n)for(let o=1;o<c.length-1;o++)i.delete(Et(c[o]));if(r&&r.length>e.length){const c=new Set(e);for(const o of r)if(!c.has(o))for(const f of o.points)i.get(Et(f))?.some(u=>u.row.bridge)&&i.delete(Et(f))}const a=new Map;for(const c of i.values()){if(c.length!==2)continue;const[o,f]=c;if(o.row===f.row||!Hr(o.row,f.row)||t&&!Xr(o.row,f.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];Jo(u(o),o.row.points[o.i],u(f))&&a.set(Et(o.row.points[o.i]),c)}const s=new Set,l=[];for(const c of n){if(s.has(c))continue;const o=a.has(Et(c.points[0]));if(o&&a.has(Et(c.points.at(-1)))||t&&!o&&!a.has(Et(c.points.at(-1))))continue;const f=[];let u=c,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),f.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const v of p){const b=d.at(-1),x=d.at(-2);b&&!In(b,v)||(x&&Or(x,b,v)&&Math.hypot(v[0]-x[0],v[1]-x[1])<2e3&&d.pop(),d.push(v))}const m=a.get(Et(p.at(-1)))?.find(v=>v.row!==u);u=m?.row,h=!!m?.i}In(d[0],d.at(-1))>0&&d.reverse();const g={...c.sourceRoad,points:d};if(t){if(f.length>1)for(const p of f)t.set(p,g)}else l.push(g)}if(!t){for(const c of n)s.has(c)||l.push(c.sourceRoad);return l.sort((c,o)=>In(c.points[0],o.points[0])||In(c.points.at(-1),o.points.at(-1))||c.width-o.width)}}function $r(e){if(!e.some(i=>i[8]))return new Xo;const t=new Xo(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const a=r.getX(i),s=r.getZ(i),l=Math.max(Math.abs(a),Math.abs(s));if(!l)continue;const c=Math.hypot(a,s);r.setX(i,l*a/c),r.setZ(i,l*s/c),n.getY(i)||n.setXYZ(i,a/c,0,s/c)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function Rs(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,a=Math.min(t.half,r.r*.88)*Math.abs(i),s=e.get(r.line)||[];for(const l of[-1,1]){const c=n+l*r.r/i,o=Math.min(1.5,.38*r.r);c<-o||c>t.length+o||s.push({c:t,side:l,at:c,half:a})}s.length&&e.set(r.line,s)}function Kr(e,t,r,n){if(!t?.length)return[];const{a:i,b:a,normalA:s,normalB:l,side:c,width:o}=e,f=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(x,M=f)=>x.map((k,z)=>k-c*(o/2+.15)*M[z]),h=u(i,s),d=u(a,l),[g,p]=r(h),[m,v]=r(d),b=[];for(const x of t){if(x.side!==c)continue;const{c:M,at:k,half:z}=x,S=(m-g)*M.dz-(v-p)*M.dx;if(Math.abs(S)<.76*Math.hypot(m-g,v-p)||Math.abs(S)<.01)continue;const y=((M.x-g)*M.dz-(M.z-p)*M.dx)/S,w=(g-M.x+(m-g)*y)*M.dx+(p-M.z+(v-p)*y)*M.dz;if(Math.abs(w-k)>1.6)continue;const C=y*n,U=z*n/Math.abs(S);if(C+U+1.2<0||C-U-1.2>n)continue;const P=h.map((B,_)=>B+(d[_]-B)*y),A=(d[0]-h[0])/n,F=(d[1]-h[1])/n;b.push({lo:C-U,hi:C+U,point:P,tx:A,tz:F})}return b}function Zr(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:a,tx:s,tz:l})=>{if(t<=n-1.2||t>=i+1.2)return!1;const c=Math.hypot(s,l);for(let o=1;o<e.points.length;o++){const[f,u]=e.points[o-1],h=e.points[o][0]-f,d=e.points[o][1]-u,g=h*l-d*s;if(!g||Math.abs(g)<.5*c*Math.hypot(h,d))continue;const p=((a[0]-f)*l-(a[1]-u)*s)/g;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const m=((a[0]-f)*d-(a[1]-u)*h)/g;if(Math.abs(m)<=(i-n)/2)return!0}return!1})}function Jr(e,t){const r=[];for(const{lo:i,hi:a}of e)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<t-.001&&r.push(s);function n(i){let a=0;for(const{lo:s,hi:l}of e)a=Math.max(a,1-Math.max(s-i,i-l,0)/1.2);return a}return{rows:r,depth:n}}const De=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Qr=new Set(["school","university","kindergarten","college"]),el=new Set(["civic","government","public","hospital","train_station"]),tl=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Es=new Set(["greenhouse","glasshouse"]),Ls=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),_s=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Ns=new Set(["retail","supermarket","commercial","office","hotel"]),ea=new Set(["factory","industrial","manufacture"]),ta=new Set(["warehouse","hangar","shed"]);function Vs(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(zt(e))/2,span:t}}function Ts(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,a=0,s=0,l=e.shops?.length||0,c=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:g,span:p}=Vs(h?.points),m=Number(h?.height)||0,v=Number(h?.floors||h?.levels||h?.housingFloors)||0,b=r.length>0&&Array.isArray(h?.points)&&h.points.length>0&&r.some(x=>qe(x,h.points[0],!0)===0);(m>=16||v>=5)&&c++,h?.industrial===!0||ea.has(d)||ta.has(d)||!h?.residential&&(b||!d&&v<=3&&(!m||m<=15)&&(p>=20&&g>=240||(v===1||!v&&m>0&&m<=9.5)&&p>=18&&g>=200))&&h?.industrial!==!1?(n++,i+=g,o+=g):Es.has(d)||Ls.has(d)?(a++,o+=g):_s.has(d)||h?.residential&&v>0&&v<=3?(s++,o+=g):Ns.has(d)?(l++,o+=g):(h?.residential||d==="apartments")&&(o+=g)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&n>=1||n>=3&&(n>=(s+l)*.35||i>=o*.4)||n>=2&&i>=1400&&l<=3&&c<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&s>=1)&&c<=2&&l<4?"rural":t.length>=3||l>0||c>0?"urban":null}function Ws(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([s,l],[c,o])=>[s+c/n.length,l+o/n.length],[0,0]);if(!r.some(s=>qe(s,i,!0)===0&&n.every(([l,c])=>qe(s,[.8*l+.2*i[0],.8*c+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:l}=Vs(n),c=l/s;if(s>=22&&c>=4&&c<=10&&s>=3.5*c&&n.every(([o,f],u)=>{const[h,d]=n[(u+1)%4],[g,p]=n[(u+3)%4];return Math.abs((h-o)*(g-o)+(d-f)*(p-f))<.06*l}))return De.greenhouse}return De.barn}function nl(e,t,{kind:r,levels:n,hall:i,district:a,area:s=0,span:l=0,inIndustrialZone:c=!1,crops:o}={}){const f=De,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return f.apartment;if(Es.has(u))return f.greenhouse;if(Ls.has(u))return f.barn;if(tl.has(u))return f.religious;if(Qr.has(u))return f.school;if(el.has(u))return f.civic;if(e.industrial===!0)return ta.has(u)?f.warehouse:ea.has(u)?f.factory:i>=32&&n===1?f.warehouse:f.factory;if(u==="apartments")return f.apartment;if(_s.has(u))return f.house;if(u==="office"||u==="hotel")return n<=4?f.shop:f.other;if(Ns.has(u))return f.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return f.other;if(e.residential)return n>=5||t>=16?f.apartment:f.house;if(!c&&n===1){const h=Ws(e,t,o);if(h)return h}if(e.industrial!==!1){if(ta.has(u))return f.warehouse;if(ea.has(u))return f.factory;if(i>0&&n===1)return i>=32?f.warehouse:f.factory}return e.size?f.other:(c||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(l>=30||s>=420)&&n===1?f.warehouse:f.factory:a==="rural"?n===1&&l>=17&&s>=150&&e.industrial!==!1?f.warehouse:n<=2&&t<=9?f.house:n<=4?f.shop:f.other:a==="urban"?n<=8&&t<=30?f.shop:f.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?f.shop:f.other}const Os=new Set(["primary","secondary","tertiary"]),Gs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),ol=new Set(["asphalt","paved"]),al=new Set(["driveway","parking_aisle","alley"]),sl=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),mo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_n=e=>e!=null&&!["no","false","0"].includes(String(e));function il(e){return e.frontage===!1?!1:(Os.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_n(e.bridge)&&!_n(e.tunnel)&&!e.tracktype&&!_n(e.ramp)&&!_n(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Gs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function na(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function Do(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?na(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&na(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function rl(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(mo))continue;let a=0,s=0;for(const[o,f]of i)a+=o,s+=f;const l=Number(n.floors??n.levels??n.housingFloors)||0,c=sl.has(n.building)||l>=3||Number(n.height)>=9;t.push([a/i.length,s/i.length,c])}return t}function ll(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))mo(r?.point)&&t.push(r.point);return t}function cl({a:e,dx:t,dy:r,length:n},i,a){let s=0,l=0;for(const[c,o,f]of i){const u=c-e[0],h=o-e[1],d=u*t+h*r;if(d>=-30&&d<=n+30&&Math.abs(t*h-r*u)<=60){if(++s>=3)return!0;f&&l++}}return!!(s>=2&&(l>=1||a.some(([c,o])=>{const f=c-e[0],u=o-e[1],h=f*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*f)<=48})))}function fl({line:e,a:t,dx:r,dy:n,length:i},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||al.has(e.service)||e.surface&&!ol.has(e.surface)||a.length<6)return!1;let l=0,c=0,o=0;for(const[f,u,h]of a){const d=f-t[0],g=u-t[1],p=d*r+g*n,m=Math.abs(r*g-n*d);p>=-25&&p<=i+25&&m<=55&&(l++,h&&o++,p>=-18&&p<=i+18&&m<=36&&c++)}return!!(a.length>=10&&l>=6&&c>=3||l>=4&&c>=2&&(o>=2||s.some(([f,u])=>{const h=f-t[0],d=u-t[1],g=h*r+d*n;return g>=-25&&g<=i+25&&Math.abs(r*d-n*h)<=45})))}function ul(e,t){const{line:r,a:n,dx:i,dy:a,length:s}=e;let l=0,c;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const f=o.a[0]-n[0],u=o.a[1]-n[1],h=f*i+u*a,d=h+o.length*(o.dx*i+o.dy*a),g=Math.max(0,Math.min(h,d)),p=Math.min(s,Math.max(h,d));if(p<=g)continue;const m=p-g<Math.min(4,.6*s,.6*o.length);if(m&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const v=((g+p)*.5-h)/(d-h),b=i*u-a*f+v*o.length*(i*o.dy-a*o.dx),x=(r.width+o.line.width)*.5;if(Math.abs(b)<x*.55||Math.abs(b)>x+10)continue;const M=b>0?1:2;if(m){const k=c;if(c={q:o,side:M,span:p-g},!k||k.side!==M||k.q.line!==o.line||k.q.index+1!==o.index||k.q.dx*o.dx+k.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||k.span+p-g<s-1e-8)continue}l|=M}return l}function hl(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function dl(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=rl(t),n=ll(e.shops),i=Ts(e)==="urban",a=[],s=[];let l=2048;const c=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!il(u)||!Array.isArray(u.points))continue;const h=Do(u,1),d=Do(u,-1),g=h!==null||d!==null;(h||d?c:o).push({line:u,explicit:g})}for(const{line:u,explicit:h}of c.concat(o).slice(0,130)){const d=_n(u.oneway)||u.paintFlow==="one-way";for(let g=1;g<u.points.length&&l>0&&a.length<768;g++,l--){const p=u.points[g-1],m=u.points[g];if(!mo(p)||!mo(m))continue;const v=m[0]-p[0],b=m[1]-p[1],x=Math.hypot(v,b);x>=.05&&a.push({line:u,explicit:h,oneway:d,index:g,a:p,b:m,dx:v/x,dy:b/x,length:x})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const f=new Map;for(const u of a){const{line:h,a:d,b:g,dx:p,dy:m,explicit:v}=u,b=h.lanes>=4&&h.width>=10&&(Gs.has(h.surface)||!h.surface&&i),x=Os.has(h.roadClass)&&h.width>=5&&(b||cl(u,r,n)),M=i&&fl(u,r,n);if(!v&&!x&&!M)continue;const k=ul(u,a),z=h.width>=10||h.lanes>=4?2.4:!v&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(k&(S>0?1:2)||Do(h,S)===!1)continue;const y=na(h,S)??z,w=S*(h.width*.5+y*.5+.15),C=([A,F])=>[A-m*w,F+p*w],U={a:C(d),b:C(g),width:y,owner:h,side:S},P=f.get(S);if(P?.line===h&&hl(P,{...u,edge:U},w),f.set(S,{...u,edge:U}),s.push(U),s.length===384)return s}}return s}const Ra=e=>Number.isFinite(e)&&Math.abs(e)<=St+.01,pl=e=>Array.isArray(e)&&e.length===2&&Ra(e[0])&&Ra(e[1]),xa=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(pl),Fo=e=>xa(e,3)&&Math.abs(zt(e))>2,Io=(e,t)=>Array.isArray(e)?e.slice(0,t):[],go=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),oa=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function ml({latitude:e,longitude:t}={}){const r=[[0,-St],[0,St],[1,-St],[1,St]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(t+180)*i/360,l=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(s)-s)*a],[1,(l-Math.round(l))*a])}return(n,i)=>r.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function lo(e,t,r,n){const i=go(t,r);if(i<2)return!1;const a=(r[0]-t[0])/i,s=(r[1]-t[1])/i,l=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,c=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=l(e.a),f=l(e.b);return Math.min(o,f)>=-1.5&&Math.max(o,f)<=i+1.5&&Math.abs(o-f)>=.96*go(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=n}function gl(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const l=oa(s.a,s.b,.5);for(const c of r){const o=c.points;if(a-=o.length,a<0)return;if(c.holes?.length||!o.some((h,d)=>{const g=o[(d+1)%o.length];return!n(h,g)&&lo(s,h,g,8)}))continue;const f=qe(c,l,!0);if(f<.25||f>64)continue;i.every(h=>!xa(h?.points,2)||(a-=h.points.length,a<0)?!1:qe(h,l,!1)>(Math.sqrt(f)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function vl(e){const t=[],r=ml(e?.origin||{}),n=new Set;let i=1600;function a(o,f,u,h=!1,d,g=!1,p=!1){const m=go(o,f);if(m<.5||m>i||t.length>=160||r(o,f))return;const v=[o,f].map(b=>b.map(x=>Math.round(x*10)).join(",")).sort().join("/");n.has(v)||(n.add(v),i-=m,t.push({a:o.slice(),b:f.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&g?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of Io(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!xa(o.points,2)))for(let f=1;f<o.points.length;f++){if(o.inferred){const u=o.points[f-1],h=o.points[f];if(r(u,h)||t.some(d=>lo(d,u,h,1.6)||lo({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[f-1],o.points[f],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=Io(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Fo(o.points))return!1;const f=o.housingFloors??o.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(zt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return gl(e,t,s,r),t;const l=t.filter(o=>["wall","fence"].includes(o.kind));let c=5e5;for(const o of Io(e.estates,20)){if(!Fo(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:f,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Fo))continue;const h=u.reduce((g,p)=>g+p.length,f.length),d=g=>(c-=h,c>=0&&qe(o,g,!0)===0);if(!s.some(g=>g.points.every(d))){if(c<0)break;continue}for(let g=0;g<f.length;g++){const p=f[g],m=f[(g+1)%f.length],v=go(p,m);if(r(p,m))continue;for(const y of l)!y.residential&&lo(y,p,m,1.5)&&(y.residential=!0);if(v<6||t.length>=160||i<.5)continue;const b=(m[0]-p[0])/v,x=(m[1]-p[1])/v,M=y=>(y[0]-p[0])*b+(y[1]-p[1])*x,k=y=>Math.abs((y[0]-p[0])*x-(y[1]-p[1])*b)<1.5;if(t.some(y=>k(y.a)&&k(y.b)&&Math.min(M(y.a),M(y.b))<v&&Math.max(M(y.a),M(y.b))>0))continue;const z=Math.ceil(v/32),S=Math.min(3,v*.2)/v;for(let y=0;y<z&&(a(oa(p,m,y/z+S),oa(p,m,(y+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));y++);}}return t}const xl=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Ea=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),La=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function bl(e,t,r,n,i,a){const s=a*a;for(const l of e){const c=l.b[0]-l.a[0],o=l.b[1]-l.a[1],f=Math.hypot(c,o);if(f<.4||Math.abs((c*n+o*i)/f)<.85)continue;const u=Math.max(0,Math.min(1,((t-l.a[0])*c+(r-l.a[1])*o)/(f*f))),h=l.a[0]+c*u-t,d=l.a[1]+o*u-r;if(h*h+d*d<=s)return!0}return!1}function yl(e,t,r,n,i){for(const a of e){if(a.owner!==t||a.side!==r)continue;const s=a.b[0]-a.a[0],l=a.b[1]-a.a[1],c=s*s+l*l;if(c<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*l)/c;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function wl(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const l of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!l||l.bridge||l.tunnel||!xl.has(l.roadClass)||Ea.has(l.highway)||Ea.has(l.subclass))continue;const c=Number(l.width);if(!Number.isFinite(c)||c<3.5||c>40||!Array.isArray(l.points)||l.points.length<2)continue;const o=c*.5;for(let f=1;f<l.points.length&&a.length<96&&s>=4;f++){const u=l.points[f-1],h=l.points[f];if(!La(u)||!La(h))continue;const d=h[0]-u[0],g=h[1]-u[1],p=Math.hypot(d,g);if(p<3.5)continue;const m=d/p,v=g/p,b=Math.max(1,Math.ceil(p/6));for(const x of[1,-1]){const M=-v*x,k=m*x,z=[];for(let S=0;S<b;S++){const y=S/b,w=(S+1)/b,C=(y+w)*.5,U=u[0]+d*C,P=u[1]+g*C;if(Math.max(Math.abs(U),Math.abs(P))>St-4)continue;const A=yl(r,l,x,U,P),F=i(U+M*o,P+k*o),B=i(U+M*(o+A+4.5),P+k*(o+A+4.5)),_=i(U+M*(o+A+9),P+k*(o+A+9));if(![F,B,_].every(Number.isFinite))continue;const O=_-F,L=B-F;let R=null,V=0,Y=0;if(O>=2&&L>=.65?(R="retaining",V=o+(A>0?A+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(O*10)/10))):O<=-2&&L<=-.65&&A===0&&(R="guardrail",V=o+.36,Y=.83),!R)continue;const X=U+M*V,se=P+k*V;if(bl(n,X,se,m,v,2.4))continue;const ce=z[z.length-1];ce&&ce.kind===R&&Math.abs(ce.offsetDist-V)<.35&&Math.abs(ce.t1-y)<1e-6?(ce.t1=w,ce.height=Math.max(ce.height,Y)):z.push({t0:y,t1:w,kind:R,offsetDist:V,height:Y})}for(const S of z){if(a.length>=96||s<4)break;const y=(S.t1-S.t0)*p;if(y<4)continue;const w=Math.min(y,s),C=S.t0+w/p,U=[u[0]+d*S.t0+M*S.offsetDist,u[1]+g*S.t0+k*S.offsetDist],P=[u[0]+d*C+M*S.offsetDist,u[1]+g*C+k*S.offsetDist];s-=w,a.push({a:U,b:P,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:l})}}}}return a}function Hs(e,t,r,n,i=[0,0],a,s=null,l=null){const c=dl(e),o=vl(e),f=[],u=s?wl(e,s,c,o):[];if(!c.length&&!o.length&&!u.length&&!(l&&e.walkFronts?.length))return f;const h=(w,C)=>w&&w[0]*w[0]+w[1]*w[1]>4/3?Math.hypot(...w)*(C/2+.15):0,d=c.reduce((w,C)=>Math.max(w,C.width*.5+.75,h(C.normalA,C.width),h(C.normalB,C.width)),2),g=new Map,p=w=>Math.floor(w/14),m=e.full||e;let v=42e3,b=12e5;function x(w,C,U=!1,P=!1,A=!1,F=!1){const B=w.points;if(!B?.length)return;let _=1/0,O=1/0,L=-1/0,R=-1/0;for(const[X,se]of B)_=Math.min(_,X),L=Math.max(L,X),O=Math.min(O,se),R=Math.max(R,se);const V=C+d,Y={row:w,r:C,closed:U,gate:P,building:A,road:F,cost:B.length+(w.holes||[]).reduce((X,se)=>X+se.length,0)};for(let X=p(_-V);X<=p(L+V);X++)for(let se=p(O-V);se<=p(R+V);se++){if(--v<0)return;const ce=X*100+se;g.has(ce)||g.set(ce,[]),g.get(ce).push(Y)}}for(const w of m.roads||[])w.bridge||x(w,Math.min(20,w.width/2||2.5)+.33,!1,!1,!1,!0);for(const w of m.buildings||[])x(w,.32,!0,!1,!0);for(const w of e.extra||[])x(w,.32,!0,!1,!0);for(const w of m.land||[])["water","beach"].includes(w.kind)&&x(w,.3,!0);for(const w of e.gates||[])x({points:[w]},2.5,!1,!0);const M=new Set;for(const w of e.roads||[])!w.bridge&&qe(w,i,!1)<(w.width/2)**2&&M.add(w);const k=(w,C,U,P,A,F=!1,B="walk",_=C)=>{const[O,L]=t(w);if(Math.max(Math.abs(w[0]),Math.abs(w[1]))+C>St||va(e,w)||!M.has(U)&&Math.abs(O)<r/2+C+1&&Math.abs(L)<n/2+C+1)return!1;const R=B==="guardrail"||B==="retaining";for(const{row:V,r:Y,closed:X,gate:se,building:ce,road:ue,cost:me}of g.get(p(w[0])*100+p(w[1]))||[]){if(V===U||se&&B==="walk"||F&&ce)continue;if((b-=me)<0)return!1;const ye=se?(V.points[0][0]-w[0])**2+(V.points[0][1]-w[1])**2:qe(V,w,X),le=R&&ue?Math.max(.5,Y-.33+_+.08):Y+C;if(ye<le*le&&!(A.length&&Zr(V,P,A)))return!1}return!0},z=(w,C,U,P,A,F,B,_)=>{if(k(w,C,F,B,_))return U;if(!k(w,C,F,B,_,!0))return 0;const O=w[0]-P*(U*.5+.15),L=w[1]-A*(U*.5+.15),R=(g.get(p(w[0])*100+p(w[1]))||[]).filter(Y=>Y.building);for(const Y of R)if((b-=Y.cost)<0||qe(Y.row,[O,L],!0)<.22*.22)return 0;const V=[U,1.5,1.15,.85].filter((Y,X,se)=>Y<=U&&(X===0||se[X-1]-Y>.05));e:for(const Y of V){const X=(Y+.15)*.5,se=O+P*X,ce=L+A*X;for(const ue of R){if((b-=ue.cost)<0)return 0;if(qe(ue.row,[se,ce],!0)<(X+.12)**2)continue e}return Y}return 0};let S=9e3;function y(w){const{a:C,b:U,owner:P,kind:A="walk",residential:F,side:B,normalA:_,normalB:O}=w,L=w.width??(A==="hedge"?.76:F?.5:.24),R=U[0]-C[0],V=U[1]-C[1],Y=Math.hypot(R,V);if(!(Y>.05))return;const X=Math.ceil(Y/1.25),se=oe=>[C[0]+R*oe/X,C[1]+V*oe/X],ce=A==="walk"?-V/Y*(B||1):0,ue=A==="walk"?R/Y*(B||1):0,me=A==="walk"&&P?Kr(w,a?.get(P),t,Y):[],ye=Math.hypot(L/2,Y/(2*X)),le=h(_,L),je=h(O,L),re=le&&!k(C,le,P,0,me,!1,A,L/2),q=je&&!k(U,je,P,Y,me,!1,A,L/2);let ie=-1,T=L;for(let oe=0;oe<=X;oe++){if(--S<0||b<0||v<0||f.length>=420)return;const ke=oe<X&&!(oe===0&&re)&&!(oe===X-1&&q)?A==="walk"?z(se(oe+.5),ye,L,ce,ue,P,(oe+.5)*Y/X,me):k(se(oe+.5),ye,P,(oe+.5)*Y/X,me,!1,A,L/2)?L:0:0;if(ke>0)ie<0?(ie=oe,T=ke):ke<T&&(T=ke);else if(ie>=0){if((oe-ie)*Y/X>=Math.min(Y,A==="retaining"?4.8:A==="guardrail"?3.2:A==="walk"?1.6:.8)){const xe={a:se(ie),b:se(oe),kind:A,width:L,...w.height!=null?{height:w.height}:{},...w.agri?{agri:!0}:{},...w.stone?{stone:!0}:{},residential:F,side:B,dropA:ie>0,dropB:oe<X,...A==="walk"&&T<L-1e-6?{backLimit:T-L*.5}:{},normalA:ie===0?_:null,normalB:oe===X?O:null},Ue=ie*Y/X;if(me.length&&(xe.bands=me.filter(we=>we.hi+1.2>Ue&&we.lo-1.2<oe*Y/X).map(we=>({lo:we.lo-Ue,hi:we.hi-Ue}))),A==="walk"&&(xe.normalA||xe.normalB)){const we=Pe=>Pe?(R*Pe[0]+V*Pe[1])/Y:0,Ae=B*(we(xe.normalB)-we(xe.normalA)),Be=(oe-ie)*Y/X,Fe=xe.backLimit??L/2;Be+Math.min((-L/2-.15)*Ae,Fe*Ae)>.001?f.push(xe):Ae<0&&xe.dropA!==xe.dropB&&!xe.bands?.length&&(xe.backLimit=Math.min(Fe,(Be-.02)/-Ae),f.push(xe))}else f.push(xe)}ie=-1,T=L}}}for(const w of c)y(w);for(const{a:w,b:C,width:U}of f)x({points:[w,C]},U/2);for(const w of o)y(w);for(const w of u)y(w);if(l&&e.walkFronts?.length){const w=f.length;for(const C of f)C.kind!=="walk"&&x({points:[C.a,C.b]},C.width/2+.25);for(const C of e.walkFronts)y(C);for(const C of f.splice(w))Math.hypot(C.a[0]-C.b[0],C.a[1]-C.b[1])>=2&&l.push(C)}return f}const Ro=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function _a(e,t){const r=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let l=0;for(let c=1;c<a.points.length;c++){const[o,f]=a.points[c-1],[u,h]=a.points[c],d=Math.hypot(u-o,h-f);d<.01||(r.push({line:a,x:o,z:f,u,v:h,start:l,length:d,r:s,dx:(u-o)/d,dz:(h-f)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(f,h)-s,high:Math.max(f,h)+s}),l+=d)}}function i(a,s,l,c,o){const f=a.r>=Ro(a.line);if(!f&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(l.r+a.r*o+.55)/c,d=Math.min(18,h);let g=u-d,p=u+d;if(t&&a.r>=1.5){const v=t.get(a.line)||[];v.push([g,p]),t.set(a.line,v)}if(!f)return;const m=n.get(a.line)||[];if(h>18){let v=Math.max(-s,-h),b=Math.min(a.length-s,h);const x=a.dx*l.dx+a.dz*l.dz;if(Math.abs(x)>1e-8){const M=(a.x+s*a.dx-l.x)*l.dx+(a.z+s*a.dz-l.z)*l.dz,k=a.r*c+.55,z=(-k-M)/x,S=(l.length+k-M)/x,y=(-.55-M)*x,w=(l.length+.55-M)*x,C=(l.r+.55)*c;v=Math.max(v,Math.min(z,S),Math.min(y,w)-C),b=Math.min(b,Math.max(z,S),Math.max(y,w)+C)}b>v&&(g=Math.min(g,a.start+s+v),p=Math.max(p,a.start+s+b))}m.push([g,p]),n.set(a.line,m)}r.sort((a,s)=>a.left-s.left);for(let a=0;a<r.length;a++){const s=r[a];for(let l=a+1;l<r.length&&r[l].left<=s.right;l++){const c=r[l];if(s.line===c.line||s.high<c.low||s.low>c.high||s.r<Ro(s.line)&&c.r<Ro(c.line)&&!t||s.line.bridge===!0!=(c.line.bridge===!0))continue;const o=s.dx*c.dz-s.dz*c.dx,f=Math.abs(o);if(f<.14)continue;const u=c.x-s.x,h=c.z-s.z,d=(u*c.dz-h*c.dx)/o,g=(u*s.dz-h*s.dx)/o,p=c.r+(s.line.roadClass&&c.line.roadClass?1.2:0),m=s.r+(s.line.roadClass&&c.line.roadClass?1.2:0);if(d<-p||d>s.length+p||g<-m||g>c.length+m)continue;const v=Math.abs(s.dx*c.dx+s.dz*c.dz);i(s,d,c,f,v),i(c,g,s,f,v)}}for(const a of n.values())a.sort((s,l)=>s[0]-l[0]);return n}const aa=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Ml=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function kl(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||aa.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let l=1;l<a.points.length;l++){const[c,o]=a.points[l-1],[f,u]=a.points[l],h=Math.hypot(f-c,u-o);h<.05||r.push({line:a,x:c,y:o,dx:(f-c)/h,dy:(u-o)/h,len:h,r:s})}}if(!r.length)return e;let n=!1;const i=e.map(a=>{const s=a?.points,l=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||aa.has(a.roadClass)||!(l>=1.25)||!Array.isArray(s)||s.length<2)return a;let c=null;for(const f of[0,s.length-1]){const u=s[f],h=s[f===0?1:f-1],d=u[0]-h[0],g=u[1]-h[1],p=Math.hypot(d,g);if(p<.05)continue;const m=d/p,v=g/p;let b=!1,x=null,M=1/0;for(const k of r){if(k.line===a)continue;const z=Math.max(0,Math.min(k.len,(u[0]-k.x)*k.dx+(u[1]-k.y)*k.dy)),S=k.x+k.dx*z,y=k.y+k.dy*z,w=Math.hypot(S-u[0],y-u[1]);if(w<=.05){b=!0;break}if(w>k.r+1.8)continue;const C=m*k.dy-v*k.dx;if(Math.abs(C)<.24)continue;const P=k.x-u[0],A=k.y-u[1],F=(P*k.dy-A*k.dx)/C,B=(P*v-A*m)/C,_=k.r+Math.max(2.4,l*.8);if(F<=0||F>_||B<-.8||B>k.len+.8)continue;const O=Math.max(0,Math.min(k.len,B)),L=F+Math.abs(B-O);L<M&&(M=L,x=[k.x+k.dx*O,k.y+k.dy*O])}!b&&x&&(c??=s.map(k=>[k[0],k[1]]),c[f]=x)}if(!c)return a;n=!0;const o={...a,points:c};return t?.set(a,o),o});return n?i:e}function Sl(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const l of e){const c=(l?.width||0)/2;if(!l?.roadClass||l.bridge===!0||aa.has(l.roadClass)||Ml.has(l.surface)||/^grade[2-5]$/.test(l.tracktype)||!(c>=1.5)||!Array.isArray(l.points)||l.points.length<2)continue;const o=l.points.map(t);for(let f=1;f<o.length;f++){const[u,h]=o[f-1],[d,g]=o[f],p=Math.hypot(d-u,g-h);p>=1.2&&r.push({line:l,x:u,z:h,u:d,v:g,len:p,r:c,dx:(d-u)/p,dz:(g-h)/p})}}if(r.length<2)return[];const n=new Map,i=72;let a=null;for(let l=0;l<r.length;l++){const c=r[l];for(let o=l+1;o<r.length;o++){const f=r[o];if(c.line===f.line)continue;const u=c.dx*f.dz-c.dz*f.dx;if(Math.abs(u)<.32)continue;const d=f.x-c.x,g=f.z-c.z,p=(d*f.dz-g*f.dx)/u,m=(d*c.dz-g*c.dx)/u;if(p<-f.r*.6||p>c.len+f.r*.6||m<-c.r*.6||m>f.len+c.r*.6)continue;const v=c.x+c.dx*Math.max(0,Math.min(c.len,p)),b=c.z+c.dz*Math.max(0,Math.min(c.len,p)),x=v*v+b*b;if(a&&x>a.distance)continue;const M=Math.round(v*2)+":"+Math.round(b*2);let k=n.get(M);const z=[];if(p>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:p}),c.len-p>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-p}),m>1.4&&z.push({line:f.line,dx:-f.dx,dz:-f.dz,r:f.r,avail:m}),f.len-m>1.4&&z.push({line:f.line,dx:f.dx,dz:f.dz,r:f.r,avail:f.len-m}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,y)=>S.ang-y.ang);for(let S=0;S<z.length;S++){const y=z[S],w=z[(S+1)%z.length];if(y.line===w.line)continue;let C=w.ang-y.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const U=Math.round(y.ang*20)+":"+Math.round(w.ang*20);if(k?.corners.has(U))continue;const P=Math.sin(C),A=Math.cos(C),F=(w.r+y.r*A)/P,B=(y.r+w.r*A)/P,_=Math.min(4.6,Math.max(1.8,Math.min(y.r,w.r)*.9)),O=_/Math.tan(C/2);if(F+O>y.avail+1.2||B+O>w.avail+1.2)continue;if(!k&&(k={centre:M,distance:x,corners:new Map},n.set(M,k),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const G of n.values())(!a||G.distance>a.distance)&&(a=G);const L=[-y.dz,y.dx],R=v+y.dx*F+L[0]*y.r,V=b+y.dz*F+L[1]*y.r,Y=R+y.dx*O,X=V+y.dz*O,se=R+w.dx*O,ce=V+w.dz*O,ue=Y+L[0]*_,me=X+L[1]*_,ye=Math.atan2(X-me,Y-ue);let le=Math.atan2(ce-me,se-ue)-ye;for(;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;const je=4,re=[];for(let G=0;G<=je;G++){const ke=ye+le*G/je;re.push([ue+Math.cos(ke)*_,me+Math.sin(ke)*_])}const q=R+(v-R)*.12,ie=V+(b-V)*.12,T=y.r<=w.r?y.line:w.line,oe=[];for(let G=0;G<je;G++)oe.push([[q,.1192,ie],[re[G][0],.1192,re[G][1]],[re[G+1][0],.1192,re[G+1][1]]]);k.corners.set(U,{line:T,tris:oe})}}}}const s=[];for(const l of[...n.values()].sort((c,o)=>c.distance-o.distance))if(s.length+l.corners.size<=i&&s.push(...l.corners.values()),s.length===i)break;return s}function qs(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of e){if(a>=t+r)break;const l=Math.max(0,(a-t)/r),c=Math.min(1,(s-t)/r);c<=i||(l>i&&n.push([i,l,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=c:n.push([Math.max(i,l),c,0]),i=c)}return i<1&&n.push([i,1,1]),n}function Xs(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],s=e[n-1],l=e[n+1],c=i-s[0],o=a-s[1],f=l[0]-i,u=l[1]-a,h=Math.hypot(c,o),d=Math.hypot(f,u);if(Math.min(h,d)<.01)continue;const g=1+(c*f+o*u)/(h*d);g<.5||t*Math.abs(c*u-o*f)/(h*d*g)>.45*Math.min(h,d)||(r[n]=[(o/h+u/d)/g,-(c/h+f/d)/g])}return r}const zl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ys(e,t,r){const n=e.points;if(e.bridge||!zl.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const s=[n[0]];let l=0;for(let c=1;c<n.length-1;c++){const o=n[c],[f,u]=o,h=f-n[c-1][0],d=u-n[c-1][1],g=n[c+1][0]-f,p=n[c+1][1]-u,m=Math.hypot(h,d),v=Math.hypot(g,p);l+=m;const b=Math.atan2(h*p-d*g,h*g+d*p),x=Math.abs(b);if(x<.045||x>1.96||Math.min(m,v)<.85){s.push(o);continue}const M=Math.tan(x/2),k=Math.min(Math.max(13,i*3.1),.43*Math.min(m,v)/M,Math.min(3.4,i*.29)/(1-Math.cos(x/2))),z=k*M,S=Math.max(3,Math.ceil(x/.063));if(k<a+3.2||S>r.left||t?.some(([A,F])=>A<l+z&&F>l-z)){s.push(o);continue}const y=h/m,w=d/m,C=Math.sign(b),U=f-y*z,P=u-w*z;s.push([U,P]);for(let A=1;A<S;A++){const F=x*A/S,B=k*Math.sin(F),_=C*k*(1-Math.cos(F));s.push([U+y*B-w*_,P+w*B+y*_])}s.push([f+z*g/v,u+z*p/v]),r.left-=S}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function sa(e){const t=Yr(e),r=new Map,n=kl(t.roads,r),i=n===t.roads?t:{...t,roads:n},a=new Map,s=_a(i.roads,a),l={left:640},c=i.roads.map((f,u)=>{const h=Ys(f,a.get(f),l);return h!==f&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:s};const o={...t,roads:c};return t.full&&(o.full={...t.full,roads:t.full.roads.map(f=>r.get(f)||f)}),{visual:o,junctions:_a(c)}}const Yt=1024,dt=Yt/2;let Cl,Al;function Na(e=!1){const t=new Uint8Array(Yt*Yt*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let l=function(f,u,h,d,g,p){const m=Math.cos(g),v=Math.sin(g),b=Math.ceil(Math.abs(m*h)+Math.abs(v*d)),x=Math.ceil(Math.abs(v*h)+Math.abs(m*d)),M=1/(h*h),k=1/(d*d);for(let z=Math.max(4,Math.floor(u)-x);z<=Math.min(dt-5,u+x);z++){const S=z-u;for(let y=Math.max(4,Math.floor(f)-b);y<=Math.min(dt-5,f+b);y++){const w=y-f,C=m*w+v*S,U=m*S-v*w;if(C*C*M+U*U*k>1||e&&p&&!a&&Math.abs(U)>d*(1-C*C*M))continue;const P=(s+z*Yt+y)*4;p&&z>(a?54:88)?(t[P]=Math.min(225,e?p*(U>0?1.18:.71):Math.max(t[P],p*(U>0?1.04:.84))),t[P+2]=255):p||(t[P+1]=255),t[P+3]=255}}},c=function(f,u,h,d,g,p){const m=Math.cos(h)*d,v=Math.sin(h)*d;if(l(f+m*.5,u+v*.5,d*.56,g,h,0),f+=m,u+=v,p>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let x=-1;x<=1;x++){const M=h+b+x*(.48+n()*.6),k=x===0?.75+n()*.12:.55+n()*.24;c(f-x*x*m*.19,u-x*x*v*.19,M,d*k,g*.7,p-1)}}if(p<=2){const b=76+n()*66+.035*u;for(let x=0;x<(p?9:19);x++){const M=n()*6.283,k=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;l(f+Math.cos(M)*k,u+Math.sin(M)*k,z,z*(.34+.28*n()),M+n()*.8,b*(.58+n()*.58))}}},o=function(f,u,h,d,g,p){const m=Math.cos(h)*d,v=Math.sin(h)*d;l(f+m*.5,u+v*.5,d*.55,g,h,0);const b=f+m,x=u+v;if(p>0){const M=p>=3?3:2;for(let k=0;k<M;k++){const z=(k+.35)/M,S=f+m*z,y=u+v*z;for(const w of[-1,1]){const C=h+w*(.72+.28*n())+(n()-.5)*.18;o(S,y,C,d*(.54-.12*z)*(1+.18*n()),g*.66,p-1)}}o(b,x,h+(n()-.5)*.16,d*(.64+.1*n()),g*.72,p-1)}if(p<=2){const M=68+n()*58+.032*x,k=p?14:26;for(let z=0;z<k;z++){const S=h+(n()-.5)*2.35,y=Math.sqrt(n())*(p?14:23),w=5.5+n()*6.5;l(b+Math.cos(S)*y,x+Math.sin(S)*y,w,w*(.14+.09*n()),S,M*(.54+n()*.54))}}};const a=i>=2,s=dt*((i&1)+(i>>1)*Yt);if(e){let f=function(h,d,g,p,m){const v=Math.cos(g)*p,b=Math.sin(g)*p;if(l(h+v*.5,d+b*.5,p*.53,.9+m*1.1,g,0),m)for(let x=-1;x<=1;x++){const M=x===0?1:.54+.36*n(),k=x*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-g);f(h+v*M,d+b*M,g+k,p*(x===0?.78:.63+.15*n()),m-1)}else{const x=85+n()*100,M=a?28:11;for(let k=0;k<M;k++){const z=k/M,S=g+(k%2?1:-1)*((a?.88-.55*z:.45)+.86*n()),y=a?9+14*n():10+11*n(),w=h+v*z+Math.cos(S)*y*.84,C=d+b*z+Math.sin(S)*y*.84;l(w,C,y,y*(a?.095:.38+.19*n()),S,x*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;f(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])f(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const f of[-1,1])o(256,52,1.57+f*(.78+.22*n()),92+n()*16,4.2,3)}else{c(256,6,1.57+(n()-.5)*.2,115,6,5);for(const f of[-1,1])c(256,56,1.57+f*(.64+.34*n()),85+n()*15,4,4)}if(!e){const f=new Float32Array(dt*dt);for(const u of[51,22,9,4]){const h=Math.ceil(dt/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),g=u>30?90:u>15?74:54;for(let p=0;p<dt;p++){const m=p/u,v=m%1;for(let b=0;b<dt;b++){const x=b/u,M=x%1,k=Math.floor(x)+Math.floor(m)*h;f[p*dt+b]+=g*((1-v)*((1-M)*d[k]+M*d[k+1])+v*((1-M)*d[k+h]+M*d[k+h+1]))}}}for(let u=0;u<dt;u++)for(let h=0;h<dt;h++){const d=(s+u*Yt+h)*4;if(!t[d+2])continue;const g=f[u*dt+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+g*1.75)),g<-51&&(t[d+2]=0)}}}return t}function $s(e=!1){const t=e?Al??=Na(!0):Cl??=Na(),r=new zn(t,Yt,Yt);return r.generateMipmaps=!0,r.minFilter=ln,r.magFilter=Ot,r.needsUpdate=!0,r}const jl=new Re(7231815),Ul=new Re(7886916),Pl=[4877107,5798203,4152878,5337399].map(e=>new Re(e)),Bl=[3694395,4549955,3167542].map(e=>new Re(e)),Eo=2*Math.PI,ia=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Dl(e,t,r,n,i,a,s,l=0,c=null){const{pos:o,rgb:f,norm:u,uv:h,index:d}=e;let g=1021+((i+187009)%174659+174659)%174659;const p=()=>(g=g*16807%2147483647)/2147483647;p(),p(),p();const m=c===!0||p()<(s?.46:.24)&&c!==!1,v=m?Bl:Pl,b=v[Math.floor(p()*v.length)],x=m?Ul:jl,M=n*(m?3.35+.75*p():2.78+.82*p()),k=a+Eo*p();e.shadows.push({x:t,z:r,r:n,h:M,evergreen:m});function z(C,U,P,A,F,B,_,O,L,R,V){return o.push(t+C,l+U,r+P),u.push(A,F,B),f.push(_.r*O,_.g*O,_.b*O),h.push(L,R,V),o.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const y=o.length/3,w=m?M*.82:M*.68;for(let C=0;C<6;C++){const U=k+C*Eo/6,P=Math.cos(U),A=Math.sin(U);z(.072*n*P,0,.072*n*A,P,0,A,x,.52,C,0,-1),z((m?.018:.022)*n*P,w,(m?.018:.022)*n*A,P,0,A,x,.82,C,w,-1);const F=y+C*2,B=y+(C+1)%6*2;d.push(F,F+1,B,F+1,B+1,B)}for(let C=0;C<10;C++){const U=k+2.39996*C,P=Math.cos(U),A=Math.sin(U),F=C/9,B=m?M*(.18+.54*F):M*(.245+.21*F),_=m?.76*(1-.74*F)+.05:.72*(1-F)+.13*p(),O=n*Math.sqrt(Math.max(.04,1-_*_))*(m?.62*(1-.42*F):.92),L=m?Math.min(M*1.02,B+M*(.28-.08*F)+.06*M*(p()-.5)):M*(.7+.31*F+.19*(p()-.5)),R=n*_;if(C<5){const X=o.length/3;for(let se=0;se<3;se++){const ce=U+Eo*se/3,ue=Math.cos(ce),me=Math.sin(ce);z(n*.042*ue,B,n*.042*me,ue,0,me,x,.66,se,B,-1)}z(P*R*.72,B+(L-B)*.72,A*R*.72,P,0,A,x,.72,1,L,-1),d.push(X,X+1,X+3,X+1,X+2,X+3,X+2,X,X+3)}const V=(m?2:0)+Math.floor(p()*2),Y=(s?.78:.86)*(.72+.28*p());S(o.length/3);for(const[X,se]of[[-1,0],[1,0],[1,1],[-1,1]]){const ce=m&&se>0?.52:1,ue=P*R*se-A*O*X*ce,me=A*R*se+P*O*X*ce,ye=(V%2+.5+.496*X)*.5,le=(Math.floor(V/2)+.004+.992*se)*.5,je=Math.min(.92,Y*(.34+.48*se+.12*F));z(ue,B+(L-B)*se,me,P*.82-A*X,-.12+.78*se,A*.82+P*X,b,je,ye,le,m?1:0)}}}const Lo=new Map;function Fl(e,t){let r=Lo.get(t);r||(r={texture:$s(t),users:0},Lo.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(Lo.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function ra(e,t,r,n,i=null){if(!r.pos.length)return;const a=new At;for(const[o,f]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new tt(f,3));a.setIndex(r.index);const s=new sn({side:cn,vertexColors:!0}),l=Fl(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:l},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const c=new gt(a,s);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(c)}function Il(e,t=!1){const r=ia();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new Re(e?7362117:6773584),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(m=>new Re(m)),l=Math.PI*2,c=e?3.08:2.68;function o([m,v,b],x,M,k,z,S,y,w,C){const U=1/Math.max(1,Math.hypot(m,b));return r.pos.push(m*U,Math.min(c,v),b*U),r.norm.push(x,M,k),r.rgb.push(z.r*S,z.g*S,z.b*S),r.uv.push(y,w,C),r.pos.length/3-1}function f([m,v,b],x,M,k){return[m+Math.cos(x)*M,v+k,b+Math.sin(x)*M]}function u(m,v,b,x,M=4){const k=Math.atan2(v[2]-m[2],v[0]-m[0]),z=Math.atan2(Math.hypot(v[2]-m[2],v[0]-m[0]),v[1]-m[1]),S=r.pos.length/3;for(let y=0;y<M;y++){const w=l*y/M,C=Math.cos(w),U=Math.sin(w),P=C*Math.cos(z)*Math.cos(k)-U*Math.sin(k),A=C*Math.cos(z)*Math.sin(k)+U*Math.cos(k),F=-C*Math.sin(z);for(const O of[m,v]){const L=O===m?b:x;o([O[0]+L*P,O[1]+L*F,O[2]+L*A],P,F,A,a,.68+O[1]*.12,y,O[1],-1)}const B=S+2*y,_=S+2*((y+1)%M);r.index.push(B,B+1,_,B+1,_+1,_)}}function h(m,v,b,x,M){const k=(e?2:0)+(i()<.5?0:1),z=s[Math.floor(i()*3)],S=c-m[1],y=f(m,v,b,Math.min(x,S*(.72+.27*i()))),w=(i()-.5)*Math.min(M*.48,Math.max(0,c-y[1])),C=r.pos.length/3;for(const[U,P]of[[-1,0],[1,0],[1,1],[-1,1]]){const A=f(P?y:m,v+Math.PI/2,M*U,w*U),F=Math.cos(v)-Math.sin(v)*U*.74,B=Math.sin(v)+Math.cos(v)*U*.74,_=(.57+.69*A[1]/c)*(.67+.52*P);o(A,F,.23+.73*P,B,z,_,(k%2+.5+.494*U)*.5,(Math.floor(k/2)+.006+.988*P)*.5,e?1:0)}r.index.push(C,C+1,C+2,C,C+2,C+3)}const d=m=>[.038*Math.sin(m*6),m*c,.047*Math.sin(m*4)],g=e?t?18:29:t?12:16;let p=d(0);for(let m=0;m<g;m++){const v=m/(g-1),b=e?.22+.67*v:.235+.37*v,x=d(b),M=m*2.39996+.45*i(),k=P=>.065*Math.pow(1-P,.84)+.005;if(m===0){const P=d(.046),A=d(.12);u(p,P,.119,.078,9),u(P,A,.078,k(.12),9),u(A,x,k(.12),k(b),9)}else u(p,x,k(p[1]/c),k(b),5);p=x;const z=e?.13+.68*(1-v):.76*(1-.68*v)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*v,y=f(x,M,.49*z,S*.37),w=f(y,M+.6*(i()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*v);if(!t&&m<6){const P=f(x,M+.15*Math.sin(m*3.7),z*.23,S*.31);u(x,P,C*1.14,C*.84),u(P,y,C*.84,C*.68)}else u(x,y,C,C*.68);u(y,w,C*.72,C*.28,3);const U=t||e?2:3;for(let P=0;P<U;P++){const A=M+(P%2?-1:1)*(.52+.6*i())*(P===2?.1:1),F=P===U-1?w:y,B=f(F,A,z*(e?.06:P===2?.14:.33),S*(P===2?.15:.55));u(F,B,C*.42,.004,3);const _=.19+.24*i();if(e){const O=i(),L=.1+.21*O+.19*v;h(B,A,_*(1.12-.27*v),L,(.35-.15*v)*(.82+.32*O)),t||h(B,A+(P?-1:1)*(1.06+.4*O),_*.67,.39-.16*O+.08*v,.15+.1*O)}else h(B,A,_,.43+.32*i(),.38),h(B,A+1.2,_*.52,.57,.31)}}for(let m=0;m<5;m++)h(p,m*l/5,.18,c-p[1],e?.15:.32);return r}const Rl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},El=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),Ll=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),_l=new Set(["motorway","trunk","primary","secondary","tertiary"]),Nl=new Set(["driveway","parking_aisle","alley"]);function Ks(e={}){const t=e.roadClass,r=t==="track",n=Ll.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=Rl[El.get(e.surface)||(i?"loose":"plain")],l=a>=3||/^grade[2-5]$/.test(e.tracktype),c=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=_l.has(t),f=e.oneway===!1,u=e.oneway===!0||!f&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Nl.has(e.service),g=a===1&&!(c>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&c<2,p=!!e.tracktype&&!o&&c<2,m=t==="service"&&c<2;let v=0;!l&&!n&&!r&&!d&&!g&&!p&&!m&&c!==1&&(c>=2?v=!o&&!u&&h>0&&h<4.5?0:c:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?v=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):v=2));const b=v?u?2:1:0;return{surface:a,base:s,natural:l,track:r,walk:n,lanes:v,flow:b,centerline:v>=2&&b===1,edgeLine:v>=2&&(h>=5||o)}}function Vl(e){const{surface:t,base:r,natural:n,track:i,walk:a,lanes:s,flow:l}=Ks(e),c=new Re(r);t===0&&!e.surface&&(i||a)&&c.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,f=o<.45?c.clone().multiplyScalar(.69):new Re(8948104);return{paving:c,curb:f,margin:o,info:[t,s,l,a?2:i?1:0]}}function Tl(){const e=[];return{startRoad(t,r){const n=Vl(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:a,info:s}=e[i],l=e[i+1]?.first??r;for(let c=a;c<l;c++)n.set(s,c*4)}t.setAttribute("roadInfo",new xs(n,4)),e.length=0}}}const Wl=`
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
`,Ol=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Gl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Hl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=Ol.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,a,s,l,c]=r[0];return{id:n,shell:i,accent:a,roof:s,stripe:l,signHeight:c,rise:1,...Gl.get(t)}}function vo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function ql(e,t,r){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,l]=e[a],c=e[i][0]-s,o=e[i][1]-l,f=Math.hypot(c,o),u=vo(f);if(u<6||u>=16||Math.abs(c*t+o*r)>=f*.4)continue;const h=Math.sign(c*r-o*t),d=h*((s+c*.5)*t+(l+o*.5)*r)+f*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i})}return new Set([...n.values()].map(i=>i.i))}const Xl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Yl=[8424592,9606806,7572872,8750981,9605258],mt=e=>e-Math.floor(e),Va=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Ta=[11779783,14209472,5600922,10661817,6587043],$l=[4023178,5858672,8359062,4287326],Kl=[9656905,8281418,10252884],Zl=[14275267,13353131,13816524],Jl=[4936024,8277308,4152954,7107191],Ql=[12696496,11183257,7764865,9335139,11906721],ec=[7830913,8685704,7173241],tc=[13813942,13221545,10841435],nc=[6187891,7886410],oc=[9195843,8214346,12170151],ac=[4935767,7030846],sc=[13025975,11647681,10331821],ic=[4023174,4287317,8014911];function rc(e,t,r,n,i=!1){if(i)return{shell:r,roof:n};const a=l=>l[Math.min(l.length-1,Math.floor(mt(t*17.31)*l.length))],s=l=>l[Math.min(l.length-1,Math.floor(mt(t*11.73)*l.length))];if(e===De.factory||e===De.warehouse){const l=e===De.warehouse?Math.floor(mt(t*13.7)*4):Math.floor(mt(t*17.31)*Ta.length);return{shell:Ta[l],roof:s($l)}}if(e===De.house){const l=mt(t*3.7)<.52;return{shell:a(l?Kl:Zl),roof:s(Jl)}}return e===De.shop?{shell:a(Ql),roof:s(ec)}:e===De.school?{shell:a(tc),roof:s(nc)}:e===De.religious?{shell:a(oc),roof:s(ac)}:e===De.greenhouse?{shell:13293272,roof:12372686}:e===De.barn?{shell:a(sc),roof:s(ic)}:e===De.civic?{shell:a([12894391,11843772,12365730]),roof:s([7239808,8159877])}:{shell:r,roof:n}}const la=1e-9,Zs=e=>e>=17-la;function lc(e,t,r,n,i,a){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!Zs(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,l=-1/0,c=1/0,o=-1/0;for(const[h,d]of e){const g=h*i+d*a,p=d*i-h*a;s=Math.min(s,g),l=Math.max(l,g),c=Math.min(c,p),o=Math.max(o,p)}const f=l-s,u=o-c;return u>=8-la&&n>=f*.85-la&&Math.abs(zt(e))>=1.8*f*u?n:0}function cc(e,t,r){let n=1/0,i=1/0,a=0,s=1,l=0;for(let m=0,v=e.length-1;m<e.length;v=m++){const[b,x]=e[m],M=b-e[v][0],k=x-e[v][1];n=Math.min(n,b),i=Math.min(i,x);const z=Math.hypot(M,k);if(!z||z<a)continue;const S=M<0||M===0&&k<0?-1:1,y=M*S/z,w=k*S/z;(z>a||y>s||y===s&&w>l)&&(a=z,s=y||0,l=w||0)}const c=mt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=mt(c*23.37),f=lc(e,r,t,a,s,l),u=r?.residential?5:f?4:r?.floors?1:t<10&&Zs(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(mt(c*13.51)*5),d=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:Yl[Math.floor(mt(c*9.81)*5)],g=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*mt(c*41)),p=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let m=0;for(const k of r.sign)m=Math.imul(m,31)+k.charCodeAt(0)>>>0;const v=Hl(r.sign);if(v)return{kind:u,seed:mt(m*.61803398875),pitch:3.8,levels:p,ux:s,uy:l,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[b,x,M]=Va[m%Va.length];return{kind:u,seed:mt(m*.61803398875),pitch:3.8,levels:p,roof:M,shell:b,accent:x,ux:s,uy:l}}return r?.levels?{kind:u,seed:c,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:s,uy:l}:{kind:u,seed:c,pitch:g,levels:p,roof:d,shell:Xl[u-1][h],ux:s,uy:l,hall:f}}const fc=`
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
`,uc=`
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
`;function hc(){const e={value:0},t={value:0},r={value:0},n={value:0},i=l=>{const c=new ma({vertexColors:!0,side:cn,roughness:l?.98:.8});return c.customProgramCacheKey=()=>l?"site-road-finish-v4":"site-facade-v5",c.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const f=`varying vec3 sitePos; varying vec4 siteUV;
`+(l?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);o.vertexShader=f+(l?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${l?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),o.fragmentShader=f+`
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
        `+(l?Wl:fc)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(l?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),l?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${uc}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},c},a=i(!0),s=i(!1);return{road:a,wall:s,...Tl(),setAerial(l){n.value=+(l===!0)},apply(l){e.value=+!!l.night,t.value=+(l.weather==="rain"),r.value=+(l.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function dc(e,t,r,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const s=e(t,r),l=a*.66;if(!Number.isFinite(s))return 1;let c=0,o=l;for(const f of[.5,1,1.5,2.25]){const u=e(t+n*l*f,r+i*l*f);if(!Number.isFinite(u))return 1;const h=l*(1-f)-(u-s);if(h<=0)return c+(f-c)*o/(o-h);c=f,o=h}return c}function Js(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const l=new yo(a),c=new pa({map:l,transparent:!0,depthWrite:!1,color:924456}),o=new gt(new Mn(i,i),c);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let f="",u;function h(d,g,p,m){u=[d,g,p,m];const[v,b,x]=p?.dir||[.42,.76,-.35],M=-v/Math.max(b,.26),k=-x/Math.max(b,.26),z=[M.toFixed(2),k.toFixed(2),g,d,m].join("/");if(z!==f){f=z,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=g?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:S,H:y,owner:w}of e){if(w?.mesh?.visible===!1)continue;const C=M*y,U=k*y;for(let P=0,A=S.length-1;P<S.length;A=P++){const[F,B]=S[A],[_,O]=S[P];(_-F)*U-(O-B)*C<=0||(s.moveTo(F,B),s.lineTo(_,O),s.lineTo(_+C,O+U),s.lineTo(F+C,B+U),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:S,z:y,r:w,h:C,evergreen:U,phase:P=0}of t){if(Math.abs(S)>i/2+30||Math.abs(y)>i/2+30)continue;const A=C*dc(r,S,y,M,k,C),F=M*A*.66,B=k*A*.66;s.fillStyle="white";for(const[L,R]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=R,s.beginPath(),s.arc(S,y,L*w,0,Math.PI*2),s.fill();const _=g?.025:d==="clear"?.14:.063,O=U?1:m==="winter"?.06:m==="spring"?.78:1;if(s.ellipse){s.globalAlpha=_*1.6,s.lineWidth=Math.max(.17,w*.12),s.beginPath(),s.moveTo(S,y),s.lineTo(S+F,y+B),s.stroke(),s.lineWidth=.13,s.globalAlpha=_;for(let L=0;L<18;L++){const R=L*2.39996+S*.81+y*.57,V=L/18,Y=U?.26+.7*V:.43+.51*V,X=w*(Math.sin(P)>0?.78:1)*(U?.94-.68*V:.82-.4*V)*(.86+.14*Math.sin(L*17+S)),se=S+Y*M*A+X*Math.cos(R),ce=y+Y*k*A+X*Math.sin(R);if(s.globalAlpha=_*.68,s.beginPath(),s.moveTo(S+Y*M*A*.68,y+Y*k*A*.68),s.lineTo(se,ce),s.stroke(),O>.1){s.globalAlpha=_*O;const ue=w*(.28+.1*Math.sin(R));s.beginPath(),s.ellipse(se,ce,ue,.64*ue,R,0,Math.PI*2),s.fill()}}}s.globalAlpha=_*O;for(let L=0;L<5;L++){const R=L*2.4+S,V=L?.39*w:0;s.beginPath(),s.arc(S+F*(.64+.17*L)+V*Math.cos(R),y+B*(.64+.17*L)+V*Math.sin(R),w*(L?.47:.62)*(U?1.2-.15*L:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:S,owner:y}of e)if(y?.mesh?.visible!==!1){s.beginPath();for(const[w,C]of S)s.lineTo(w,C);s.closePath();for(const[w,C]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=w,s.globalAlpha=C,s.stroke()}l.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(f="",h(...u))},dispose(){o.geometry.dispose(),c.dispose(),l.dispose()}}}const Mt=256;let Wa;function pc(){const e=new Uint8Array(Mt*Mt*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*Mt,a=r()*Mt,s=4+r()*9,l=115+r()*112,c=40+155*r();for(let o=Math.floor(a-s);o<=a+s;o++)for(let f=Math.floor(i-s);f<=i+s;f++){const u=(f-i)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+r()*.19)continue;const g=4*((o+Mt)%Mt*Mt+(f+Mt)%Mt),p=l*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+r()*.25);e[g]=Math.min(255,p),e[g+2]=c}}return e}function Qs(){Wa??=pc();const e=new zn(Wa,Mt,Mt);return e.wrapS=e.wrapT=On,e.generateMipmaps=!0,e.minFilter=ln,e.magFilter=Ot,e.needsUpdate=!0,e}const Oa={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function ei(e,t){const r=new ot(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(Oa[a]||Oa.summer),s==="snow"?r.lerp(new ot(1.16,1.18,1.22),.42):s==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=Qs(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},r}const ti=1520,kt=1024,Rn=kt/ti,_o=new WeakMap;function mc(e){const t=new Uint8Array(kt*kt);let r=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*Rn*.5));for(let s=1;s<n.length;s++){let[l,c]=n[s-1],[o,f]=n[s];const u=Math.abs(o-l)<Math.abs(f-c);u&&([l,c]=[c,l],[o,f]=[f,o]),l>o&&([l,c,o,f]=[o,f,l,c]);const h=(o-l)*Rn,d=(f-c)*Rn;if(!(h>0))continue;const g=h*h+d*d;l=l*Rn+(kt-1)/2,c=c*Rn+(kt-1)/2;const p=Math.max(0,Math.ceil(l-a-1)),m=Math.min(kt-1,l+h+a+1);for(let v=p;v<=m;v++){const b=c+d*Math.min(1,Math.max(0,(v-l)/h)),x=(a+1)*1.415,M=Math.max(0,Math.ceil(b-x)),k=Math.min(kt-1,b+x);for(let z=M;z<=k;z++){if(--r<0)return null;const S=Math.max(0,Math.min(1,((v-l)*h+(z-c)*d)/g)),y=Math.sqrt((v-l-h*S)**2+(z-c-d*S)**2),w=u?v*kt+z:z*kt+v;t[w]=Math.max(t[w],Math.min(255,Math.round(255*(a+.5-y))))}}}}return t}function gc(e){if(!e?.length)return null;_o.has(e)||_o.set(e,mc(e));const t=_o.get(e);if(!t)return null;const r=new zn(t,kt,kt,bs);return r.generateMipmaps=!0,r.minFilter=ln,r.magFilter=Ot,r.needsUpdate=!0,r}function vc(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),s=r*Math.PI/180,l=Math.cos(s),c=Math.sin(s),o=t?.coverGrid;if(o)for(let f=0;f<i.count;f++){const u=i.getX(f),h=i.getY(f),d=n[0]+u*l+h*c,g=n[1]-u*c+h*l;a[3*f]=Math.round(Kt(o,d,g)*255),a[3*f+1]=Math.round(Kt(o,d,g,"field")*255),a[3*f+2]=Math.round(Kt(o,d,g,"grass")*255)}e.setAttribute("siteCover",new Cn(a,3,!0))}function xc(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const i=t.count/n;for(let a=0;a<t.count;a++){const s=Math.floor(a/n),l=a%n,c=t.getZ(a),o=t.getX(a),f=t.getY(a);let u=0;for(let h=-1;h<=1;h+=2){let d=0,g=0;for(let p=0;p<3;p++){const v=h*(p===0?1:p===1?3:8),b=a+v*n,x=a+v;s+v>=0&&s+v<i&&(d=Math.max(d,(t.getZ(b)-c)/Math.abs(t.getX(b)-o))),l+v>=0&&l+v<n&&(g=Math.max(g,(t.getZ(x)-c)/Math.abs(t.getY(x)-f)))}u+=Math.min(1,d)+Math.min(1,g)}r[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new Cn(r,1,!0))}const Ga={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ha={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},bc=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,yc=`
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
    vec2 beach=texture2D(siteShore,en/${Qi}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*er).toFixed(3)};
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
`;function wc(e,{w:t,d:r,grain:n,data:i,geometry:a,shore:s,weather:l="clear",season:c="summer",night:o,sun:f,groundSun:u,bearing:h=180,offset:d=[0,0]}){const g=e.material,p=g.clone();xc(a);const m=gc(i?.distantRoads),v=Qs(),b=h*Math.PI/180,x=new Float32Array([Math.cos(b),Math.sin(b),...d]),M=w=>{const C=new Re(w);return l==="snow"&&C.lerp(new Re(14937070),.81),l==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new Re(3687519)),{value:C}},[k,z,S,y]=(Ga[c]||Ga.summer).map(M);return p.customProgramCacheKey=()=>g.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(w,C){g.onBeforeCompile.call(this,w,C),Object.assign(w.uniforms,{siteRoad:{value:m},sitePaving:M(7567226),siteShore:{value:s||null},siteSand:M(14929832),siteGrid:{value:x},siteFoliage:{value:v},siteNoise:{value:n},sitePad:{value:new Tt(t/2,r/2)},siteSunDir:u||{value:new ot(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:k,siteField:z,siteGrass:S,siteSoil:y,siteHaze:{value:new Re(Ps(l,o))},siteContrast:{value:o?.12:l==="clear"?1:.38},siteVisibility:{value:Ha[l]??Ha.clear}}),w.vertexShader=bc+w.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),w.fragmentShader=yc+w.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(g.map=p.map,e.material=g),m?.dispose(),v.dispose(),p.dispose()}}const Sn=480,qa=32;function ni(e,t){const r=[0];for(let n=t;n<e&&n<=Sn;n+=t)r.push(n);for(let n=Sn+qa;n<e&&n<=2080;n+=qa)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function Xa(e,t,r,n){if(!e?.length)return null;const i=ni(2112,n),a=i.length,s=new Uint8Array(a*a),l=c=>{let o=0,f=a-1;for(;f-o>1;){const u=o+f>>1;i[u]<=c?o=u:f=u}return o};for(const c of e){const o=Array.from({length:a},()=>[]);for(const f of[c.points,...c.holes||[]]){if(!f?.length)continue;let[u,h]=rn(f.at(-1),r,t);for(const d of f){const[g,p]=rn(d,r,t),m=Math.min(h,p),v=Math.max(h,p),b=x=>h===p?u:u+(g-u)*(x-h)/(p-h);for(let x=l(m),M=l(v);x<=M;x++){const k=i[x];m<=k&&k<v&&o[x].push(b(k));const z=h===p?u:b(Math.max(m,k)),S=h===p?g:b(Math.min(v,i[x+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||m>i.at(-1)||v<i[0])continue;const y=l(Math.min(z,S)),w=l(Math.max(z,S))+1;for(let C=y;C<=w;C++)s[x*a+C]=s[(x+1)*a+C]=1}u=g,h=p}}o.forEach((f,u)=>{f.sort((h,d)=>h-d);for(let h=1;h<f.length;h+=2){const d=l(f[h-1]),g=l(f[h]);for(let p=d;p<=g;p++)i[p]>=f[h-1]&&i[p]<=f[h]&&(s[u*a+p]=1)}})}return(c,o)=>!!s[l(o)*a+l(c)]}function Mc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(a,s,l=!1)=>{const c=Math.floor((a-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-s)*r/(e.north-e.south));if(c<0||c>=r||o<0||o>=r)return null;const f=4*(c+o*r),u=i[f],h=i[f+1],d=i[f+2];return i[f+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:l&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function En(e,t){const r=new Map,n=l=>Math.floor(l/48);function i(l,c=0,o=!1){if(!l.points?.length)return;let f=1/0,u=1/0,h=-1/0,d=-1/0;for(const[m,v]of l.points)f=Math.min(f,m),h=Math.max(h,m),u=Math.min(u,v),d=Math.max(d,v);const g=c+5,p={item:l,radius:c,road:o};for(let m=n(Math.max(f-g,e[0]-t));m<=n(Math.min(h+g,e[0]+t));m++)for(let v=n(Math.max(u-g,e[1]-t));v<=n(Math.min(d+g,e[1]+t));v++){const b=m*1e4+v;r.has(b)||r.set(b,[]),r.get(b).push(p)}}return{add:i,blocked:(l,c)=>r.get(n(l[0])*1e4+n(l[1]))?.some(({item:o,radius:f,road:u})=>qe(o,l,!u)<(f+c+.65)**2),contains:l=>r.get(n(l[0])*1e4+n(l[1]))?.some(({item:c})=>qe(c,l,!0)===0)}}function ca(e,t=ws,r=!1){const n=new sn({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function kc(e,t){const r=ca(16777215,ws,!0),n=r.onBeforeCompile,i=$s();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},r}function Sc({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:l=0,atlas:c,renderer:o,season:f,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,g=e.full||e,p=[...g.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(N=>N?.points?.length),v=[...new Set([...g.land||[],...e.land||[]])],b=[...v.filter(N=>N.kind==="wood"&&N.points?.length),...m],x=[...g.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],M=!!(n?.connected&&typeof r?.elevation=="function"),k=M&&x.length>0||m.length>0,{add:z,blocked:S}=En(a,M?1800:601),y=En(a,M?1800:601);for(const N of v)N.kind==="field"&&y.add(N,2);const w=(N,ee)=>Cs(e.coverGrid,N,ee)||y.blocked(N,ee);for(const N of x)z(N);for(const N of[...v,...e.distantBeach||[],...r?.coast||[]])(!N.kind||N.kind==="water"||N.kind==="beach"||N.ocean)&&z(N,3);for(const N of p)z(N,(N.width||5)/2,!0);const C=N=>rn(N,i,a),U=([N,ee])=>Math.hypot(N-a[0],ee-a[1]),P=(N,ee,fe=600,E=140+ee)=>{if(U(N)<E||U(N)>fe-ee||va(e,N)||S(N,ee))return;const[W,$]=C(N);if(Math.abs(W)<s/2+ee+15&&Math.abs($)<l/2+ee+15)return;const H=n?.(W,$)??0;if(Number.isFinite(H))return[W,H,$]},A=new An,F=[],B=[],_=[],O=[],L=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(s/2,0,l/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let R=419;const V=()=>(R=R*16807%2147483647)/2147483647,Y=Mc(c?.far),X=f==="winter"?[6840916,5726544,6249549]:f==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],se=f==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ce=[],ue=([N,ee])=>{const fe=Math.sin(N*2.41+ee*5.83)*10427.47,E=fe-Math.floor(fe),W=E<.46+.21*Math.cos(N/28)+.19*Math.sin(ee/35);ce.push(Math.abs(Math.floor(fe))%2,Number(W),E);const $=W?se:X;return{isConifer:W,color:new Re($[Math.floor(V()*$.length)]).multiplyScalar(.82+V()*.2)}},me=d?k?880:245:k?3e3:680,ye=En(a,M?1800:601),le=En(a,M?1800:601);for(const N of b){ye.add(N);for(const ee of N.holes||[])le.add({points:ee})}for(const N of v)N.kind==="grass"&&le.add(N);const je=(N,ee)=>{if(!n)return 0;const[fe,E]=C([N,ee]),W=n(fe+12,E),$=n(fe-12,E),H=n(fe,E+12),j=n(fe,E-12);return[W,$,H,j].every(Number.isFinite)?Math.hypot(W-$,H-j)/24:0},re=(N,ee)=>{if(!n)return 0;const[fe,E]=C([N,ee]),W=n(fe,E);return Number.isFinite(W)?W:0},q=(N,ee,fe=!1)=>{const E=[N,ee];if(ye.contains(E))return!0;if(le.contains(E))return!1;if(Kt(e.coverGrid,N,ee)>.5)return!0;if(Kt(e.coverGrid,N,ee,"grass")>.5)return!1;const W=!fe&&je(N,ee)>=.12;return Y?.(N,ee,W)??(k&&W&&re(N,ee)>12&&Kt(e.coverGrid,N,ee,"field")<.3)},ie=k?24:9;function T(N,ee=600,fe=!1){if(L.length>=me)return;const E=ee>600&&U(N)>480,W=fe?1.38+.55*V():(E?2.75:2.15)+V()*(E?2.45:2.1),$=P(N,W,ee);if(!$||w(N,W*1.06)||L.some(ge=>(N[0]-ge[0])**2+(N[1]-ge[1])**2<(ee>600?ie:9)))return;L.push(N);const{isConifer:H,color:j}=ue(N),[D,K,Q]=$,Z=W*(H?2.8+V()*1.35:2.3+V()*1.35),te=V()*Math.PI*2;F.push([D,K+Z*.5,Q,W*(H?1.82:2.12),Z,1,te,j]),ee<=600&&B.push([D,K+Z*.17-.3,Q,.2,Z*.35+.6,.2,te,4932411])}if(M&&(Y||e.coverGrid?.length||b.length)){const N=d?84:160,ee=Math.floor(me*.8),fe=[];for(let E=0;E<N;E++){const W=E*(d?31:61)%N*2*Math.PI/N,$=Math.cos(W),H=Math.sin(W);let j=-1/0,D;const K=[];for(let Q=180;Q<1740;Q+=d?60:32){const Z=[a[0]+Q*$,a[1]+Q*H];if(!q(...Z)||w(Z,6))continue;const te=P(Z,6,1800);if(!te)continue;const ge=(te[1]+10)/Q;ge>j&&(j=ge,D=Z),k&&Q<1580&&te[1]>8&&K.length<11&&je(...Z)>=.105&&K.push(Z)}D&&fe.push({i:E,c:$,s:H,centre:D,bands:K.filter(Q=>Q!==D)})}for(let E=0;E<=11&&L.length<ee;E++)for(const{i:W,c:$,s:H,centre:j,bands:D}of fe){if(L.length>=ee)break;if(E>D.length)continue;const K=E===0?j:D[(W+E-1)%D.length],Q=K===j?d?3:6:d?1:2;for(let Z=0;Z<Q&&L.length<ee;Z++){const te=(Z-(Q-1)/2)*6.9+2*Math.sin(Z*5+W),ge=V()*12-6;let ve=[K[0]-H*te+$*ge,K[1]+$*te+H*ge];if(!q(...ve)||w(ve,6))continue;let he=P(ve,6,1800);if(!he)continue;if(E>0&&ye.contains(ve)){const Le=((W+Z+E)%2?1:-1)*(9+ge*.48),Ke=[ve[0]+$*Le,ve[1]+H*Le],Ze=ye.contains(Ke)&&!w(Ke,6)&&P(Ke,6,1800);Ze&&Math.abs(Ze[1]-he[1])<7&&(ve=Ke,he=Ze)}const{isConifer:Se,color:ae}=ue(ve),[de,Ce,ne]=he,ze=11.5+V()*10;F.push([de,Ce+ze*.45,ne,(Se?7.8:9.4)+V()*2.8,ze,1,0,ae]),L.push(ve)}}}const oe=L.length,G={left:640},ke=Qo(p).map(N=>Ys(N,null,G));if(b.length||e.coverGrid?.length||Y){const N=Math.min(me,L.length+(d?32:96)),ee=(W,$)=>q(W,$,!0),fe=[];for(const W of ke){if(W.bridge||W.tunnel||W.ramp||W.motorroad||!(W.width>=2&&W.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(W.roadClass))continue;let $=6;for(let H=1;H<W.points.length;H++){const[j,D]=W.points[H-1],K=W.points[H][0]-j,Q=W.points[H][1]-D,Z=Math.hypot(K,Q);if(Z>0&&Z<2e3){for(;$<Z;$+=11)for(const te of[-1,1]){const ge=te*(W.width/2+5.7),ve=[j+($*K-ge*Q)/Z,D+($*Q+ge*K)/Z],he=U(ve);he>142&&he<480&&fe.push({p:ve,dist:he,ux:K/Z,uy:Q/Z})}$-=Z}}}let E=0;for(const{p:W,ux:$,uy:H}of fe.sort((j,D)=>j.dist-D.dist)){if(L.length>=N||++E>1200)break;const[j,D]=W;ee(j,D)&&ee(j-2*$,D-2*H)&&ee(j+2*$,D+2*H)&&T(W,600,!0)}}const xe=k?3800:2300;if(Y||b.length||e.coverGrid?.length)for(let N=0;N<xe&&L.length<me;N++){const ee=N*2.39996323,fe=145+450*V(),E=a[0]+fe*Math.cos(ee),W=a[1]+fe*Math.sin(ee);if(!q(E,W))continue;const $=4+Math.floor((k?10:9)*V());for(let H=0;H<$;H++){const j=E+V()*34-17,D=W+V()*24-12;q(j,D)&&T([j,D])}}if(k)for(let N=0;N<5400&&L.length<me;N++){const ee=(N+317)*2.39996323,fe=220+1360*Math.sqrt(V()),E=a[0]+fe*Math.cos(ee),W=a[1]+fe*Math.sin(ee);if(je(E,W)<.1||re(E,W)<=8||!q(E,W))continue;const $=2+Math.floor(4*V());for(let H=0;H<$&&L.length<me;H++){const j=E+V()*36-18,D=W+V()*36-18;je(j,D)>=.095&&q(j,D)&&T([j,D],1650)}}const Ue=En(a,601);L.forEach((N,ee)=>{U(N)<=606&&Ue.add({points:[N,N]},F[ee][3]/2,!0)});const we=(N,ee)=>{if(Ue.blocked(N,ee))return;const fe=P(N,ee,600,0);return fe&&{y:fe[1]}};for(const N of ke){if(O.length>=(d?28:70))break;const ee=N.width||5;if(N.bridge||N.tunnel||N.ramp||N.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(N.roadClass)||ee<2||ee>17||!N.points?.length)continue;let fe=Ds,E=0,W;for(let $=1;$<N.points.length;$++){const[H,j]=N.points[$-1],D=N.points[$][0]-H,K=N.points[$][1]-j,Q=Math.hypot(D,K);if(Q>0&&Q<3e3){for(;fe<Q&&!(O.length>=(d?28:70));fe+=Vt,E+=Vt){const Z=Fs(ee),te=[H+(fe*D-Z*K)/Q,j+(fe*K+Z*D)/Q];if(U(te)+bn<=po){const ze=t.find(Ke=>Ke.sign===1&&Ke.width===ee&&Ke.roadClass===N.roadClass&&Math.hypot(Ke.en[0]-te[0],Ke.en[1]-te[1])<.01);if(!ze){W=null;continue}const Le={...ze,station:E,near:!0};W&&!W.near&&Zo(W,Le,we,B,4),W=Le;continue}const ge=P(te,bn,600,0);if(!ge||O.some(ze=>Math.hypot(ze[0]-te[0],ze[1]-te[1])<28))continue;O.push(te);const[ve,he,Se]=ge,ae=10.9+.9*Math.sin(te[0]+te[1]),de=Math.PI/2-Math.atan2(K,D)-i*Math.PI/180;_.push([ve,he+ae*.5-.35,Se,.34,ae+.7,.34,de,7960171]),B.push([ve,he+ae-.6,Se,2.3,.22,.22,de,5262920]);const Ce=[-.91,-.49,.49,.91].map(ze=>[ve+Math.cos(de)*ze,he+ae-.37,Se-Math.sin(de)*ze,.13,.24,.13,0,7831413]);B.push(...Ce);const ne={station:E,angle:de,sign:1,en:te,top:he+ae-.25,studs:Ce};Zo(W,ne,we,B,4),W=ne}fe-=Q}}}function Ae(N,ee){N.name=ee,N.userData.siteBackdrop=N.userData.__noGtao=!0;const fe=N.material.userData.crownLayer?F.reduce((E,W)=>Math.max(E,W[1]),-1/0)+190:56;N.onBeforeRender=(E,W,$)=>{N.geometry.setDrawRange(0,$.matrixWorld.elements[13]>=fe?0:1/0)},A.add(N)}function Be(N,ee,fe,E=ca(16777215)){const W=new xn(ee,E,N.length),$=new ga,H=new Re;N.forEach(([j,D,K,Q,Z,te,ge,ve],he)=>{$.position.set(j,D,K),$.scale.set(Q,Z,te),N[he][9]?$.quaternion.copy(N[he][9]):$.rotation.set(0,ge,0),$.updateMatrix(),W.setMatrixAt(he,$.matrix),W.setColorAt(he,H.set(ve))}),Ae(W,fe)}const Fe={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(F.length){const N=new Mn;N.setAttribute("stand",new ys(new Float32Array(ce),3)),Be(F,N,"원경 수관",kc(M?Fe[u]??Fe.clear:0,f==="winter"))}_.length&&Be(_,new Yo(.5,.5,1,16),"원경 전주 몸통"),B.length&&Be(B,new Xo,"원경 줄기와 전주");const Pe=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),$e=[];for(const N of x){if($e.length>(d?3500:9600))break;if(Pe.has(N)||!(N.height>0&&N.height<=650)||!N.points?.length||N.points.some($=>U($)<140||U($)>600))continue;const ee=Ct(N,C,96);if(!ee)continue;const fe=ee.rings.flat(),E=fe.map(([$,H])=>n?.($,H)??0),W=E.reduce(($,H)=>$+H,0)/E.length+Number(N.height);if(!(!Number.isFinite(W)||Math.max(...E)>=W)){for(const $ of ee.faces)for(const H of $)$e.push(fe[H][0],W,fe[H][1]);for(const $ of ee.rings)for(let H=0;H<$.length;H++){const[j,D]=$[H],[K,Q]=$.at(H-1),Z=Math.min(n?.(j,D)??0,n?.(K,Q)??0)-.5;$e.push(j,Z,D,j,W,D,K,W,Q,j,Z,D,K,W,Q,K,Z,Q)}Pe.add(N)}}if($e.length){const N=new At;N.setAttribute("position",new tt($e,3)),N.computeVertexNormals(),Ae(new gt(N,ca(10328718,cn)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:L.length,poles:O.length,ridgeTrees:oe},{group:A,dispose(){A.removeFromParent();for(const N of A.children)N.dispose?.(),N.geometry.dispose(),N.material.dispose();A.clear()}}):null}function zc(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let s,l;const c={minimum:-1/0,ground:0};return(o,f)=>{if(o===s&&f===l||(s=o,l=f,c.minimum=-1/0,c.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(f)))return c;const u=o<0?-1:1,h=f<0?-1:1;let d=n-(o<0?1:0),g=i-(f<0?1:0),p=0;function m(v,b){c.minimum=Math.max(c.minimum,(b-.2)/v+1.7),v===1&&(c.ground=b)}for(;d>=0&&d+1<e.length&&g>=0&&g+1<a;){const v=o===0?1/0:e[o>0?d+1:d]/o,b=f===0?1/0:t[f>0?g+1:g]/f,x=Math.min(v,b,1),M=e[d+1]-e[d],k=t[g+1]-t[g],z=d*a+g,S=r.getZ(z),y=r.getZ(z+a+1),w=o/M-f/k;if(w!==0){const A=(e[d]/M-t[g]/k)/w;A>p&&A<x&&m(A,S+(y-S)*(o*A-e[d])/M)}const C=(o*x-e[d])/M,U=(f*x-t[g])/k,P=r.getZ(z+(C>U?a:1));if(m(x,S*(1-Math.max(C,U))+P*Math.abs(C-U)+y*Math.min(C,U)),x===1)break;v<=b&&(d+=u),b<=v&&(g+=h),p=x}return c}}const Je=16,Ln=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Cc({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const l=e.elevation(...r);if(!Number.isFinite(l))return null;const c=(a?.full?.land||a?.land||[]).filter(k=>k.kind==="water"&&!k.channel&&k.points?.length>2).map(k=>{let z=1/0,S=1/0,y=-1/0,w=-1/0;for(const[C,U]of k.points)z=Math.min(z,C),y=Math.max(y,C),w=Math.max(w,U),S=Math.min(S,U);return{a:k,l:z-44,b:S-44,r:y+44,t:w+44}}),o=t*Math.PI/180,f=Math.cos(o),u=Math.sin(o),h=s?Sn/Je:16,d=2*h+1,g=new Float32Array(d*d),p=s?Xa(e.coast,r,t,Je):null,m=s&&e.coast?.length?[...(a?.land||[]).filter(k=>k.kind==="beach"),...a?.distantBeach||[]]:null,v=Xa(m,r,t,Je);let b=0;function x(k,z){const S=Math.hypot(k,z);if(S>=2064||p?.(k,z))return 0;const y=r[0]-k*f-z*u,w=r[1]+k*u-z*f,C=Math.max(Math.abs(k)-n/2,Math.abs(z)-i/2);let U=Ln((C-Je)/32);if(s&&(U*=Ln((2064-S)/220)),v?.(k,z)&&(U*=.12),s||(U*=Ln((243-S)/55)*Ln((224-Math.max(Math.abs(y),Math.abs(w)))/45)),!U)return 0;for(const{a:_,l:O,b:L,r:R,t:V}of c){if(y<O||y>R||w<L||w>V)continue;const Y=Math.sqrt(qe(_,[y,w],!0));if(U=Math.min(U,Ln((Y-23)/21)),U===0)break}if(!U)return 0;const P=S>2e3?2e3/S:1,A=r[0]+(y-r[0])*P,F=r[1]+(w-r[1])*P,B=e.edgeWeight?.(A,F)??1;return B?((e.surfaceElevation??e.elevation)(A,F)-l)*B*U:0}for(let k=-h;k<=h;k++)for(let z=-h;z<=h;z++){const S=x(k*Je,z*Je);if(!Number.isFinite(S))return null;g[(k+h)*d+z+h]=S,b=Math.max(b,Math.abs(S))}if(!s&&b<.25)return null;function M(k,z){if(s&&Math.max(Math.abs(k),Math.abs(z))>=Sn){const F=x(k,z);return Number.isFinite(F)?F:0}const S=k/Je+h,y=z/Je+h,w=Math.floor(S),C=Math.floor(y);if(w<0||w>=d-1||C<0||C>=d-1)return 0;const U=S-w,P=y-C,A=w*d+C;return(1-Math.max(U,P))*g[A]+Math.min(U,P)*g[A+d+1]+(U>P?(U-P)*g[A+d]:(P-U)*g[A+1])}return s&&(M.connected=!0),M}function Ya(e,t,r,n,i){let a=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=Sn&&(a=Math.min(a,e((t+n)/2,(r+i)/2)));for(let s=0;s<3;s++){const l=s===0?t:s===1?r:t-r,c=s===0?n:s===1?i:n-i,o=Math.max(l,c);for(let f=(Math.floor(Math.min(l,c)/Je)+1)*Je;f<o;f+=Je){const u=(f-l)/(c-l);a=Math.min(a,e(t+(n-t)*u,r+(i-r)*u))}}return a}function xo(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([c])=>c!=="normal"),n=r.map(()=>[]),i=e.attributes.position,a=c=>r.flatMap(([,o])=>Array.from(o.array.subarray(c*o.itemSize,(c+1)*o.itemSize))),s=c=>{let o=0;for(let f=0;f<r.length;f++){const u=r[f][1].itemSize;for(let h=0;h<u;h++,o++)n[f].push(o===1?c[o]+t(c[0],c[2]):c[o])}};function l(c,o){if(o===3){for(let b=2;b<c.length;b++)s(c[0]),s(c[b-1]),s(c[b]);return}const f=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of c)u=Math.min(u,f(b)),h=Math.max(h,f(b));const d=Math.round((u+h)/(2*Je))*Je;if(d<=u+1e-5||d>=h-1e-5)return l(c,o+1);const g=[],p=[];let m=c.at(-1),v=f(m)-d;for(const b of c){const x=f(b)-d;if(v*x<0){const M=v/(v-x),k=m.map((z,S)=>z+(b[S]-z)*M);g.push(k),p.push(k)}x<=0&&g.push(b),x>=0&&p.push(b),m=b,v=x}g.length>=3&&l(g,o),p.length>=3&&l(p,o)}for(let c=0;c<i.count;c+=3)l([a(c),a(c+1),a(c+2)],0);r.forEach(([c,o],f)=>e.setAttribute(c,new Cn(new o.array.constructor(n[f]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Ac(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let a=0;a<r.length;a+=3){const s=3*r[a],l=3*r[a+1],c=3*r[a+2],o=t[c]-t[l],f=t[c+1]-t[l+1],u=t[c+2]-t[l+2],h=t[s]-t[l],d=t[s+1]-t[l+1],g=t[s+2]-t[l+2],p=f*g-u*d,m=u*h-o*g,v=o*d-f*h;for(let b=a;b<a+3;b++){const x=3*r[b];n[x]+=p,n[x+1]+=m,n[x+2]+=v}}for(let a=0;a<n.length;a+=3){const s=n[a],l=n[a+1],c=n[a+2],o=1/(Math.sqrt(s*s+l*l+c*c)||1);n[a]=s*o,n[a+1]=l*o,n[a+2]=c*o}const i=new Cn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function ba(e,t,r=!1,n=!1){const{width:i,height:a}=e.parameters,s=t.connected?Sn/Je:16,l=v=>{if(t.connected)return ni(n?Math.max(v/2,2112):v/2,Je);const b=[-v/2];for(let x=-s;x<=s;x++)Math.abs(x*Je)<v/2&&b.push(x*Je);return b.push(v/2),b},c=l(i),o=l(a),f=[],u=[],h=[],d=o.length;function g(v,b){const x=r?v:-v,M=-b,k=f.length/3;return f.push(x,M,t(v,b)),u.push(x/i+.5,M/a+.5),k}for(const v of c)for(const b of o)g(v,b);function p(v,b,x){r?h.push(v,x,b):h.push(v,b,x)}for(let v=0;v<c.length-1;v++)for(let b=0;b<d-1;b++){const x=v*d+b,M=x+d,k=x+d+1,z=x+1,S=c[v],y=o[b],w=c[v+1],C=o[b+1];if(w-S===Je&&C-y===Je||Math.max(Math.abs(S),Math.abs(y),Math.abs(w),Math.abs(C))>s*Je){p(x,M,k),p(x,k,z);continue}const U=Je*(Math.floor(S/Je)-Math.floor(y/Je));if(S-C>=U||w-y<=U){p(x,M,k),p(x,k,z);continue}const P=[[x,S,y],[M,w,y],[k,w,C],[z,S,C]],A=[],F=[];for(let B=0;B<4;B++){const[_,O,L]=P[B],[,R,V]=P[(B+1)%4],Y=O-L-U,X=R-V-U;if(Y>=0&&A.push(_),Y<=0&&F.push(_),Y*X<0){const se=g(O+(R-O)*Y/(Y-X),L+(V-L)*Y/(Y-X));A.push(se),F.push(se)}}for(const B of[A,F])for(let _=2;_<B.length;_++)p(B[0],B[_-1],B[_])}const m=new At;return m.setAttribute("position",new tt(f,3)),m.setAttribute("uv",new tt(u,2)),m.setIndex(h),Ac(m),m.parameters={...e.parameters},n&&!r&&(m.orbitSurface=zc(c,o,m.attributes.position)),m}function jc(e,t,r){if(!t)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const l=s.geometry,c=ba(l,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&r?.grain&&s.material?.isMeshBasicMaterial&&(vc(c,r),o=wc(s,{...r,geometry:c})),n.set(s,{original:l,placed:c,reset:o}),s.geometry=c}const a=s=>i(s.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:l,placed:c,reset:o}]of n)o?.(),s.geometry===c&&(s.geometry=l),c.dispose();n.clear()}}function $a(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,s,l=!1)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(c>=0&&o>=0&&c<t&&o<t))return null;const f=4*(c+o*t),u=i[f],h=i[f+1],d=i[f+2];return i[f+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:l&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{r.width=r.height=0}}const Nn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),No=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(Nn),qt=po;function Uc({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:l,renderer:c,season:o,layout:f,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const g=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=vi(g),m=c?.capabilities?.maxTextureSize??4096;if(p<2||m<1024)return null;const v=p===2||m<2048,b=v?6:12,x=v?28:64,M=j=>rn(j,n,i),k=r||f?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Nn),{visual:y}=sa({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),w=Hs(y,M,a,s,i),C=No(z.buildings,e.buildings,e.extra),U=No(z.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(Nn),A=[...U.filter(j=>j.kind==="wood"),...P],F=U.filter(j=>j.kind==="field"),B=(j,D)=>{if(!r&&!f?.level)return 0;const K=k(j+4,D),Q=k(j-4,D),Z=k(j,D+4),te=k(j,D-4);return[K,Q,Z,te].every(Number.isFinite)?Math.hypot(K-Q,Z-te)/8:0};let _=P.length>0;if(!_&&(r||f?.level))for(let j=0;j<16;j++){const D=j*Math.PI/8;if(B(85*Math.cos(D),85*Math.sin(D))>=.14){_=!0;break}}const O=v?_?108:38:_||A.length?320:180,L=[],R=[],V=[],Y=[],X=[];function se(j,D=0,K=!0,Q=!1){let Z=1/0,te=-1/0,ge=1/0,ve=-1/0;for(const[ae,de]of j.points)Z=Math.min(Z,ae),te=Math.max(te,ae),ge=Math.min(ge,de),ve=Math.max(ve,de);const[he,Se]=i;he<Z-qt-D||he>te+qt+D||Se<ge-qt-D||Se>ve+qt+D||L.push({row:j,l:Z-D,r:te+D,b:ge-D,t:ve+D,pad:D,closed:K,fence:Q})}for(const j of[...C,...(e.distantBuildings||[]).filter(Nn)])se(j,.45);for(const j of[...U,...(t?.coast||[]).filter(Nn)])(!j.kind||j.ocean||["water","beach"].includes(j.kind))&&se(j,1);for(const j of No(z.roads,y.roads,e.distantRoads))se(j,(j.width||5)/2+.45,!1);for(const j of w)se({points:[j.a,j.b]},j.width/2+.22,!1,j.kind==="fence");for(const j of e.gates||[])se({points:[j]},2.5,!1);for(const j of e.gaps||[])se({points:[[j.west,j.north],[j.east,j.north],[j.east,j.south],[j.west,j.south]]});f?.group?.traverse?.(j=>{for(const D of j.userData.treeShadows||[])R.push(D)});function ce(j,D,K=!1,Q=!1,Z=null){const[te,ge]=j,[ve,he]=M(j);if(Math.hypot(ve,he)+D>qt||Math.max(Math.abs(te),Math.abs(ge))+D>St||Math.abs(ve)<a/2+15+D&&Math.abs(he)<s/2+15+D)return;for(const ne of L){if(te+D<ne.l||te-D>ne.r||ge+D<ne.b||ge-D>ne.t||K&&ne.fence)continue;if((ne.row.points.length===1?(te-ne.row.points[0][0])**2+(ge-ne.row.points[0][1])**2:qe(ne.row,j,ne.closed))<=(ne.pad+D)**2)return}const Se=Q?.61:1;if(R.some(ne=>ne!==Z&&(ne.x-ve)**2+(ne.z-he)**2<((ne.r+D)*Se+(Q?0:.28))**2))return;const ae=k(ve,he);if(!Number.isFinite(ae))return;const de=Q?1.35:.65,Ce=Q?.35:.1;for(const[ne,ze]of[[D,0],[0,D],[-D,0],[0,-D]]){const Le=k(ve+ne,he+ze);if(!Number.isFinite(Le)||Math.abs(Le-ae)>D*de+Ce)return}return{x:ve,y:ae,z:he,r:D,phase:te*2.137+ge*4.711}}let ue=0;const me=w.filter(j=>j.kind==="fence").sort((j,D)=>{const K=((j.a[0]+j.b[0])*.5-i[0])**2+((j.a[1]+j.b[1])*.5-i[1])**2,Q=((D.a[0]+D.b[0])*.5-i[0])**2+((D.a[1]+D.b[1])*.5-i[1])**2;return K-Q}),ye=v?2.4:2;for(const j of me){if(ue>=x)break;const[D,K]=j.a,Q=j.b[0]-D,Z=j.b[1]-K,te=Math.hypot(Q,Z),ge=Math.max(1,Math.ceil(te/ye)),ve=j.height??1.4,he=j.agri?.075:.095,Se=j.agri?4020292:5988711,ae=j.agri?6060131:9212568;for(let de=0;de<=ge&&ue<x;de++){const Ce=ce([D+Q*de/ge,K+Z*de/ge],.12,!0);if(!Ce)continue;const{x:ne,y:ze,z:Le}=Ce;R.push(Ce),ue++,Y.push([ne,ze+ve*.5-.11,Le,he,ve+.22,he,0,Se],[ne,ze+ve+.02,Le,he*1.34,.06,he*1.34,0,ae])}}const le=(j,D)=>j[0]-D[0]||j[1]-D[1],je=Qo(S);let re=je;je.length===S.length?y.roads!==S&&(re=Qo(y.roads)):je.some(j=>j.points.length>2)&&(re=sa({roads:je}).visual.roads);const q=[],ie=[];for(const j of re){if(j.bridge||j.tunnel||j.ramp||j.motorroad||!["minor","service","tertiary","secondary"].includes(j.roadClass)||!(j.width>=2&&j.width<=14)||V.length>=b)continue;let D=Ds,K=0,Q;const Z=j.points.reduce((te,ge,ve,he)=>ve?te+Math.hypot(ge[0]-he[ve-1][0],ge[1]-he[ve-1][1]):0,0);for(let te=1;te<j.points.length&&V.length<b;te++){const[ge,ve]=j.points[te-1],he=j.points[te][0]-ge,Se=j.points[te][1]-ve,ae=Math.hypot(he,Se);if(ae>0&&ae<2e3){for(;D<ae&&V.length<b;D+=Vt)if(!(K+D<4||Z-K-D<4)&&!(D<4&&te>1&&!Jo(j.points[te-2],j.points[te-1],j.points[te]))&&!(ae-D<4&&te+1<j.points.length&&!Jo(j.points[te-1],j.points[te],j.points[te+1])))for(const de of[1,-1]){const Ce=de*Fs(j.width),ne=[ge+(D*he-Ce*Se)/ae,ve+(D*Se+Ce*he)/ae];if(de===1&&Math.hypot(ne[0]-i[0],ne[1]-i[1])+bn>qt)break;const ze=ce(ne,bn);if(!ze||V.some(He=>Math.hypot(He.x-ze.x,He.z-ze.z)<23))continue;const{x:Le,y:Ke,z:Ze}=ze,Qe=8.65+.36*Math.sin(Le+Ze),et=-Math.atan2(Se,he)-n*Math.PI/180+Math.PI/2;V.push(ze),Y.push([Le,Ke+Qe/2-.3,Ze,.21,Qe+.6,.21,0,10328462,!0],[Le,Ke+Qe-.43,Ze,2.15,.13,.13,et,7169886]);for(const He of[-.91,-.49,.49,.91])Y.push([Le+Math.cos(et)*He,Ke+Qe-.25,Ze-Math.sin(et)*He,.11,.24,.11,0,7831413]);const Ge={pos:ze,en:ne,sign:de,angle:et,width:j.width,roadClass:j.roadClass,station:K+D,top:Ke+Qe-.13,studs:Y.slice(-4)};if(Zo(Q,Ge,(He,J)=>ce(He,J,!1,!1,Q.pos),Y)&&q.push({points:[Q.en,ne],bottom:Math.min(Q.top,Ge.top)-.62}),Q=Ge,ie.push(Ge),de===1&&Math.hypot(Le,Ze)>po-Vt-bn)for(const He of[-Vt,Vt]){if(Ge.station+He<0||Ge.station+He>Z)continue;const J=[ne[0]+He*he/ae,ne[1]+He*Se/ae],[pe,be]=M(J);if(Math.hypot(pe,be)+bn<=po)continue;const Xe=k(pe,be);Number.isFinite(Xe)&&q.push({points:[ne,J],bottom:Math.min(Ge.top,Xe+9.75)-.62})}R.push(ze);break}K+=ae,D-=ae}}}const T=$a(l?.near),oe=$a(l?.far),G=(j,D,K=!1)=>T?.(j,D,K)??oe?.(j,D,K),ke=(j,D)=>j.some(K=>qe(K,D,!0)===0),xe=U.filter(j=>j.kind==="grass").concat(A.flatMap(j=>(j.holes||[]).map(D=>({points:D}))));let Ue=13791;const we=()=>(Ue=Ue*16807%2147483647)/2147483647;function Ae(j,D,K=!1,Q=!1){if(!Q&&(Cs(e.coverGrid,j,D)||F.some(te=>qe(te,j,!0)<=D*D)))return;const Z=ce(j,D,!1,K);if(Z){for(const te of q)if(qe(te,j,!1)<(D+1.1)**2&&(Z.cap=Math.min(Z.cap??1/0,te.bottom-Z.y-1.85),Z.cap<2))return;return Z}}function Be(j,D=!1){R.push(j);const{x:K,y:Q,z:Z,r:te}=j,ge=D?.58+te*(.64+.46*we()):.48+te*(.55+.5*we()),ve=D?te*(.76+.22*we()):te*(.72+.28*we());X.push([K,Q-.15,Z,te,ge,ve,we()*6.283,new Re(.72+.24*we(),.75+.22*we(),.7+.22*we()),D?1:0,null,j.cap,j.phase])}const Fe=[];for(const j of re){if(j.bridge||j.tunnel||j.ramp||j.motorroad||!(j.width>=2&&j.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(j.roadClass))continue;const D=[];let K=6;for(let Q=1;Q<j.points.length;Q++){const[Z,te]=j.points[Q-1],ge=j.points[Q][0]-Z,ve=j.points[Q][1]-te,he=Math.hypot(ge,ve);if(he>0&&he<2e3){for(;K<he;K+=11){const Se=K;for(const ae of[-1,1]){const de=ae*(j.width/2+3.1),Ce=[Z+(Se*ge-de*ve)/he,te+(Se*ve+de*ge)/he],ne=Math.hypot(Ce[0]-i[0],Ce[1]-i[1]);ne<qt&&D.push({p:Ce,dist:ne})}}K-=he}}D.sort((Q,Z)=>Q.dist-Z.dist||le(Q.p,Z.p)),D.forEach((Q,Z)=>Fe.push({...Q,rank:Z}))}for(const{p:j}of Fe.sort((D,K)=>D.rank-K.rank||D.dist-K.dist||le(D.p,K.p))){if(X.length>=(v?16:32))break;if(ke(F,j))continue;const D=Ae(j,1.32+we()*1.15);!D||X.some(([K,,Q])=>Math.hypot(D.x-K,D.z-Q)<8)||Be(D,X.length%4===1)}const Pe=X.length;let $e=0;const N=Math.min(O-X.length,v?24:84);for(const j of Wr(F,i,qt,N)){const D=Ae(j,1.18,!1,!0);if(D&&(D.cap=Math.min(D.cap??1/0,3.1+.42*Math.sin(D.phase)),Be(D),++$e>=N))break}const ee=v?_?920:380:_||A.length?2600:1100;if(T||oe||A.length||e.coverGrid?.length||_)for(let j=0;j<ee&&X.length<O;j++){const D=j*2.399963,K=16+116*Math.sqrt(we()),Q=i[0]+K*Math.cos(D),Z=i[1]+K*Math.sin(D),te=[Q,Z],[ge,ve]=M(te),he=B(ge,ve)>=.15,Se=ke(A,te);if(!Se&&ke(xe,te))continue;const ae=Se||Kt(e.coverGrid,Q,Z)>=.52;if(!ae&&Kt(e.coverGrid,Q,Z,"grass")>.5)continue;if(!ae){if(he&&!T&&!oe){if(C.some(Ce=>qe(Ce,te,!0)<225))continue}else if(!G(Q,Z,he)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Ce,ne])=>G(Q+Ce,Z+ne,he)).length<(he?2:3))continue}const de=Ae(te,1.25+(ae?2.85:2.35)*we(),ae||he);de&&Be(de,we()<(he||ke(P,te)?.54:.44))}if(!X.length&&!Y.length)return null;const fe=new An,E=new ga,W=new Re;fe.name="근경 식생·도로변 시설",fe.userData.siteBackdrop=!0,fe.userData.counts={trees:X.length,roadside:Pe,poles:V.length,posts:ue},$e&&(fe.userData.counts.orchardTrees=$e),fe.position.set(a/2,0,s/2),fe.scale.x=-1;function $(j,D,K,Q){const Z=new xn(D,K,Q.length);Z.name=j,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,Q.forEach(([te,ge,ve,he,Se,ae,de,Ce],ne)=>{E.position.set(te,ge,ve),E.scale.set(he,Se,ae),Q[ne][9]?E.quaternion.copy(Q[ne][9]):E.rotation.set(0,de,0),E.updateMatrix(),Z.setMatrixAt(ne,E.matrix),Z.setColorAt(ne,W.set(Ce))}),D.morphAttributes.position&&(Q.forEach((te,ge)=>Z.setMorphAt(ge,{morphTargetInfluences:[te[8]?1:0]})),Z.morphTexture.needsUpdate=!0),fe.add(Z)}Y.length&&$("도로변 전주·울타리 기둥",$r(Y),new sn,Y);let H;if(X.length){const j=ei(fe,null);fe.userData.applySeason({season:o});const D=[],K=[X.filter(Q=>!Q[8]),X.filter(Q=>Q[8]===1)];!$e&&(!K[0].length||!K[1].length)&&(K[0]=X.filter((Q,Z)=>Z%2===0),K[1]=X.filter((Q,Z)=>Z%2===1));for(let Q=0;Q<2&&Q<X.length;Q++){const Z=K[Q];if(!Z.length)continue;const te=Q===1,ge=Il(te,v);let ve=0;for(let Se=1;Se<ge.pos.length;Se+=3)ve=Math.max(ve,ge.pos[Se]);for(const Se of Z)Se[10]&&(Se[4]=Math.min(Se[4],Se[10]/ve)),D.push({x:Se[0],z:Se[2],r:Se[3],h:ve*Se[4],evergreen:te,phase:Se[11]});ra(fe,"근경 수목",ge,j,te?"pine":"broad");const he=fe.children.at(-1);fe.remove(he),he.geometry.setAttribute("treePhase",new ys(Float32Array.from(Z,Se=>Se[11]),1)),$(he.name,he.geometry,he.material,Z)}if(delete fe.userData.treeShadows,c?.domElement&&(H=Js([],D,k)),H){if(r||f?.level){const Q=H.mesh.geometry;H.mesh.geometry=ba(Q,k,!0),Q.dispose()}H.mesh.name="근경 수목 그림자",H.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),fe.add(H.mesh)}}return{group:fe,poleEnds:ie,dispose(){fe.removeFromParent(),H&&(fe.remove(H.mesh),H.dispose(),H=null);for(const j of fe.children)j.dispose(),j.geometry.dispose(),j.material.dispose();fe.clear()}}}const fa=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Vn=512,Vo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Pc=`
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
}`,Bc=`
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
}`,Dc=`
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
}`;function Ka(e,t){const r=new Ms(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=Ot,n.magFilter=Ot,n.wrapS=Sa,n.wrapT=Sa,n.generateMipmaps=!1;return r}function Fc(e,t){const r=t?.image;if(!e?.render||!r?.width||!r?.height)return null;const n=Math.max(64,Math.min(1024,r.width>=512?r.width>>1:r.width)),i=Math.max(64,Math.min(1024,r.height>=512?r.height>>1:r.height)),a=Ka(n,i),s=Ka(n,i),l=new At;l.setAttribute("position",new tt([-1,-1,0,3,-1,0,-1,3,0],3));const c=new yi(-1,1,1,-1,0,1),o=new wi,f=new gt(l,null);f.frustumCulled=!1,o.add(f);const u=new jo({glslVersion:Uo,vertexShader:Vo,fragmentShader:Pc,uniforms:{nearMap:{value:t},texel:{value:new Tt(1/r.width,1/r.height)}},depthTest:!1,depthWrite:!1}),h=new jo({glslVersion:Uo,vertexShader:Vo,fragmentShader:Bc,uniforms:{featA:{value:s.textures[0]},featB:{value:s.textures[1]},stepUv:{value:new Tt(1/n,1/i)}},depthTest:!1,depthWrite:!1}),d=new jo({glslVersion:Uo,vertexShader:Vo,fragmentShader:Dc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Tt(1/n,0)}},depthTest:!1,depthWrite:!1}),g=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,f.material=u,e.setRenderTarget(s),e.render(o,c),f.material=h,e.setRenderTarget(a),e.render(o,c),f.material=d,e.setRenderTarget(s),e.render(o,c),d.uniforms.srcA.value=s.textures[0],d.uniforms.srcB.value=s.textures[1],d.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(o,c)}catch{return a.dispose(),null}finally{e.setRenderTarget(g),e.autoClear=p,s.dispose(),u.dispose(),h.dispose(),d.dispose(),l.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:i,bytes:n*i*4*2,dispose(){a.dispose()}}}const Ic=`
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
};`;async function Rc(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Ic],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const l=()=>{r?.removeEventListener("abort",c),i.terminate(),URL.revokeObjectURL(n)},c=()=>{l(),s(new DOMException("Aborted","AbortError"))};if(r?.aborted){c();return}r?.addEventListener("abort",c,{once:!0}),i.onmessage=o=>{l(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{l(),a(null)},i.postMessage({urls:e,size:t})})}async function Ec(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let l=0;l<e.length;l++){const c=await fetch(e[l],{mode:"same-origin",credentials:"omit",signal:r});if(!c.ok)throw new Error("material");const o=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,t,t).data,l*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function Lc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=fa.map(l=>new URL(`./ground-pbr/512/${l}.jpg`,n).href),a=await Rc(i,Vn,e)??await Ec(i,Vn,e),s=new Mi(a,Vn,Vn,fa.length);return s.wrapS=s.wrapT=On,s.generateMipmaps=!0,s.minFilter=ln,s.magFilter=Ot,s.anisotropy=t,s.needsUpdate=!0,s}function _c(e,t,r,n){const i=e.domElement,a=new AbortController,{signal:s}=a,l={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new ot(...n.dir).normalize()}};let c=!1,o=!1,f=null;function u(d){o||!d?.near?.texture||(f?.dispose(),f=Fc(e,d.near.texture),l.scanWeightA.value=f?.weightA??null,l.scanWeightB.value=f?.weightB??null,l.scanWeightsReady.value=f?1:0)}u(t);async function h(){const d=setTimeout(()=>a.abort(),14e3);try{const g=e.capabilities.getMaxAnisotropy?.()||1,p=await Lc(s,g);if(o||s.aborted)throw p.dispose(),new Error("aborted");l.scanDetail.value=p,l.scanReady.value=1,i.dataset.groundDetail=`${Vn}x${fa.length}`,r()}catch{o||(i.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:l,updateAtlas(d){u(d)},consider(d){c||o||Math.abs(d.position.y)>260&&d.matrixWorld.elements[9]>.7||(c=!0,i.dataset.groundDetail="loading",h())},dispose(){o=!0,a.abort(),l.scanReady.value=0,l.scanWeightsReady.value=0,l.scanDetail.value?.dispose(),l.scanDetail.value=null,f?.dispose(),f=null,l.scanWeightA.value=null,l.scanWeightB.value=null,c&&delete i.dataset.groundDetail}}}const Za=`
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
`;async function Nc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([xi(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:l,type:c}=new r().parse(i);if(s!==1024||l!==512||a.length!==4*s*l)return null;const o=new zn(a,s,l,ki,c);return o.colorSpace=Si,o.wrapS=On,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=ln,o.magFilter=Ot,o.needsUpdate=!0,new Gn({side:ks,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new Re},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ja(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Vc({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,s=null,l=null,c=null,o=null,f,u=!1;function h(){a++,s&&n.material===l&&(n.material=s),s=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function g(){if(!c){const v=o=new AbortController;f=setTimeout(()=>v.abort(),12e3),c=Nc(v.signal).then(b=>b&&(u||v.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):l=b).catch(()=>null).finally(()=>clearTimeout(f))}return c}async function p(v,b=v){const x=s?.uniforms??n?.material?.uniforms,M=x?.night?.value||(x?.cover?.value??0)>.5;if(u||M||!n||i?.dataset?.aerial!=="active"||!Ja(v,b))return h(),!1;const k=++a,z=n.material,S=l||await g();if(!S||u||k!==a||i.dataset.aerial!=="active"||n.material!==z||!Ja(v,b))return!1;z!==S&&(s=z);const y=S.uniforms;return y.horizon.value.copy(s.uniforms?.horizon?.value??new Re(12374749)),y.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),y.targetAlt.value=v.alt*Math.PI/180,n.material=S,r?.(),!0}function m(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(f),o?.abort(),l?.uniforms.skyHDR.value.dispose(),l?.dispose(),l=c=o=null)}return{show:p,pause:h,dispose:m}}const Qa=[60,80],co=`smoothstep(${Qa[0]}.,${Qa[1]}.,length(blendView))`,To=new WeakMap;function oi(e){return To.has(e)||To.set(e,{value:0}),To.get(e)}function es(e,t=0){oi(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Tc(e,t,r,n,i){const a=new Map;function s(c){const o=t?.__neoTexCache?.near,f=c?.material;if(!o||f?.map!==o||!f.isMeshBasicMaterial||!f.transparent||!c.userData.siteBackdrop||a.has(c))return;const u=f.clone(),h=c.geometry.parameters,d=c.position,g=({position:p})=>new ot((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,m){f.onBeforeCompile.call(this,p,m),p.uniforms.yardAerialRadius=oi(e),p.vertexShader=`varying vec3 blendView;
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
      `)},c.material=u,a.set(c,()=>{c.material===u&&(c.material=f),u.dispose()})}for(const c of e.children)s(c);const l=c=>s(c.child);return e.addEventListener("childadded",l),()=>{e.removeEventListener("childadded",l);for(const c of a.values())c();a.clear()}}const ua=Math.PI/180,Wc=2*Math.PI*6378137,Oc=Math.atan(Math.sinh(Math.PI))/ua,Gc=19,Hc=(e,t)=>(e%t+t)%t,Nt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function qc(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function Xc(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function ai(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Yc(e,t){return ai(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function si(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function ts(e,t,r,n,i){const{x:a,y:s,n:l,step:c}=qc(e,t),o=n/c,f=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(l,Math.ceil(s+o)),g=u-f,p=d-h;if(g<1||p<1||g>l||g*p>i)return null;const m=(x,M)=>Xc(e,(x-a)*c,(s-M)*c),v=[];for(let x=h;x<d;x++)for(let M=f;M<u;M++){const k={z:t,x:Hc(M,l),y:x},z=[m(M,x),m(M+1,x),m(M+1,x+1),m(M,x+1)];v.push(si({tile:k,col:M-f,row:x-h,inner:r,outer:n,corners:z},k,[0,0,1]))}const b={z:t,columns:g,rows:p,metresPerTile:c,west:(f-a)*c,north:(s-h)*c,corners:[m(f,h),m(u,h),m(u,d),m(f,d)]};return{cells:v,bounds:b}}function $c(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:l=74}=e||{},{longitude:c,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![c,o,n,i,a,...r].every(Number.isFinite)||Math.abs(c)>180||Math.abs(o)>Oc||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(l)||l<0)return Nt("invalid");const f=o*ua,u=n%360*ua,h=Wc*Math.cos(f),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(c+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return Nt("extent");const g=ts(d,Gc,0,i,l);if(!g)return Nt("budget");const p=g.cells;for(let m=s;m>=16;m--){const v=ts(d,m,i,a,l-p.length);if(!v)continue;const b=v.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:a,farZoom:m,near:p,far:b,nearGrid:g.bounds,farGrid:v.bounds,tiles:[...p,...b].map(x=>x.tile)}}return Nt("budget")}function Kc(e,t){if(e?.mode!=="aerial")return Nt(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return Nt("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],l=r[a];if(!l||typeof l!="object"||"bitmap"in l&&!l.bitmap)return Nt("missing");if(!ai(s.tile,l.tile))return Nt("mismatch");const c=Yc(s.tile,l.source);if(!c)return Nt("mismatch");i.push(si(s,l.source,c))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function Zc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Jc({z:e,x:t,y:r}){const n=Zc(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const Lt=({z:e,x:t,y:r})=>[e,r,t].join("/"),$n=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function So(e){try{e?.close()}catch{return!1}}async function Qc(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const l=await r(s,{signal:n});return!l||!Number.isInteger(l.width)||l.width<2||l.height!==l.width||l.width%2!==0?(So(l),null):l}function ef(e,t,r){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){So(o);return}a=!0,clearTimeout(c),r.delete(l),n(o)}function l(){s(null),i.abort()}const c=setTimeout(l,t.timeoutMs);r.add(l),Qc(e,t.fetchImpl,t.decode,i.signal).then(s,()=>s(null))})}function tf(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:r.image},release(){s||(s=!0,--r.users===0&&(So(r.image),r.image=null))}}}function nf({urlFor:e,fetchImpl:t,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:r,timeoutMs:n},s=new Set;let l=0;function c(){for(;l<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((g,p)=>{function m(){s.delete(v),g(null)}function v(){d.delete(m),l++,h().then(g,p).finally(()=>{l--,c()})}s.add(v),d.add(m),c()})}async function f(h,{signal:d,requireComplete:g=!1}={}){const p=Array.from(h,Jc),m=new Set;let v=!1;const b=new Map,x=new Map,M=()=>{for(const w of m)w();m.clear()};function k(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(w,C){if(!e||!t||d?.aborted)return null;let U;try{U=e({...w,path:Lt(w)})}catch{return null}if(!U)return null;for(let P=0;P<C&&!v&&!d?.aborted;P++){const A=await ef(U,a,m);if(A)return{image:A,users:0}}return null}async function S(w){const C=$n(w),U=Lt(C);return b.has(U)||b.set(U,o(()=>z(C,1),m).then(P=>(x.set(U,P),P))),b.get(U)}async function y(w,C,U=!1){const P=[];for(const B of w){const _=Lt(B);x.has(_)||(x.set(_,null),P.push(B))}let A=0;async function F(){for(;A<P.length&&!v&&!d?.aborted;){const B=P[A++],_=await o(()=>z(B,C),m);x.set(Lt(B),_),U&&!_&&!v&&!d?.aborted&&(!B.z||!await S(B))&&(v=!0,M())}}await Promise.all(Array.from({length:Math.min(i,P.length)},F)),k()}k(),d?.addEventListener("abort",M,{once:!0});try{const w=new Set(p.map(Lt)),C=g&&!p.some(A=>A.z>0&&w.has(Lt($n(A))));if(await y(p,3,C),v)return{tiles:p.map(()=>null),release(){}};const U=p.filter(A=>A.z>0&&!x.get(Lt(A)));U.length&&await y(U.map($n),1),k();const P=p.map(A=>{const F=x.get(Lt(A))||!A.z?A:$n(A),B=x.get(Lt(F));return B?tf(A,F,B):null});return{tiles:P,release(){for(const A of P)A?.release()}}}finally{d?.removeEventListener("abort",M);for(const w of x.values())w&&!w.users&&So(w.image);x.clear()}}async function u(h,d){return(await f([h],d)).tiles[0]}return{loadTile:u,loadTiles:f}}const of=nf({urlFor:({path:e})=>Yi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),gn=256;function Kn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function af(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function sf(e,t,r,n=.35){const i=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let l=1;l<r-1;l++)for(let c=1;c<t-1;c++){const o=l*a+c*4;for(let f=0;f<3;f++){const u=o+f;e[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function ns(e,t,r,n,[i,a],s,l=!1){const c=document.createElement("canvas");c.width=e.columns*gn,c.height=e.rows*gn;try{const o=c.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:g,row:p}=t[d],{bitmap:m,sx:v,sy:b,sw:x,sh:M}=r[n+d];o.drawImage(m,v,b,x,M,g*gn,p*gn,gn,gn)}if(l){const d=o.getImageData(0,0,c.width,c.height);sf(d.data,c.width,c.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const f=new yo(c);s.push(f),f.colorSpace=wo,f.flipY=!1;const u=e.west+i,h=e.north+a;return{texture:f,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw c.width=c.height=0,o}}async function rf({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if(Kn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=$c({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:l}=af(n);let c,o=!1;try{c=await of.loadTiles(i.tiles,{signal:n,requireComplete:!0}),Kn(n);const f=Kc(i,c);if(f.mode!=="aerial")return null;const u=ns(f.nearGrid,f.near,c.tiles,0,a,s,!0),h=ns(f.farGrid,f.far,c.tiles,f.near.length,a,s);return Kn(n),n?.addEventListener("abort",l,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:l}}catch(f){if(Kn(n),f?.name==="AbortError")throw f;return null}finally{c?.release(),o||l()}}const os=3;function lf({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-os,outer:e+os,x:t/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function cf(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function ff(e,{near:t,far:r}){const n=i=>new Tn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Tt(e.x,e.z)},blendGrid:{value:new Tn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new Tt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function Zn(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function uf(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v12:"+t+a+i,n.onBeforeCompile=function(s,l){if(e.onBeforeCompile.call(this,s,l),Object.assign(s.uniforms,r),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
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
   ${i?_r:""}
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
  `)},n}function hf({ground:e,group:t,options:r,atlas:n,detail:i,verify:a}){const s=lf(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const l=cf(n,s),c=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new ot(.49,.72,.49)}}:null,o={...ff(s,l),...c,...i?.uniforms},f=[];if(r.yards?.length){const p=r.yards.map(v=>new Tn(...v));for(;p.length<8;)p.push(p[0]);o.hallBoxes={value:p};const m=Tr(r.yardEdges,r.offset||[0,0]).map(v=>new Tn(...v));for(;m.length<8;)m.push(new Tn(1e4,1e4,0,0));o.yardEdges={value:m},o.roadCast={value:new Tt(...Vr(l.near,r.yardRoads,r.offset||[0,0]))}}const u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:m,mat:v}of f)p.material===v&&(p===e&&(m.map=v.map),p.material=m),v.dispose()}}function g(p,m){const{material:v}=p;if(Array.isArray(v)||p.isInstancedMesh)throw Error("unsupported surface");const b=uf(v,m,o);f.push({mesh:p,material:v,mat:b})}try{g(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;if(m.roadInfo)g(p,"road");else if(m.parking)g(p,"parking");else{if(m.edge)return;m.cover?g(p,"cover"):p.name==="지도 해변"?g(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&g(p,"shadow")}});for(const p of f)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,m,v,...b){u?.call(this,p,m,v,...b),i.consider(v)}),{restore:d}}catch(p){throw d(),p}}function df(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let f=0;;f++){const u=n.getError();if(u===n.NO_ERROR)break;if(f>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new Ms(2,2),a=e.getRenderTarget(),s=e.debug,l=s.onShaderError,c=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=c,s.onShaderError=l,i.dispose()}}function Jn(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function pf(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const Qn=new WeakMap;function mf(e,t,r){let n=Qn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),l=rf({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:l},Qn.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Qn.get(e)!==n||(Qn.delete(e),n.controller.abort())}}}function gf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a},s,l){const c=n.domElement;let o,f,u,h,d,g=0;function p(y){!c?.dataset||c.dataset.aerial===y||(c.dataset.aerial=y,c.dispatchEvent(new Event("neo-aerial")))}function m(){d?.dispose(),d=null,o?.release(),o=null}let v;function b(y,w,C,U,P){try{y.nature=Uc({...w,w:i,d:a,level:C.level,atlas:P,renderer:n,sun:U,layout:C}),y.nature&&e.add(y.nature.group)}catch{y.nature?.dispose(),y.nature=null}try{const A=Sc({...w,nearPoles:y.nature?.poleEnds,w:i,d:a,level:C.level,atlas:P,renderer:n,sun:U});A&&(A.group.name="site-horizon-belt",e.add(A.group),y.horizon=A)}catch{y.horizon=null}}function x(){v?.nature?.dispose(),v?.horizon?.dispose(),v=null}function M(y,w){x(),!(!y?.data||!w||y.regional||f)&&(v={},b(v,y,w,y.sun))}function k(){x(),++g,es(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),p("off")}function z(){k(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const y=o;o=null,y&&queueMicrotask(y.release)}function S(y,w,C){x();const{pin:U,offset:P=[0,0],bearing:A=180,data:F}=y;if(!w||!F||!U||y.regional||!Pa(globalThis.location)){z(),M(y,w);return}if(u===y){M(y,w),p("fallback");return}u=null;const B=[U.latitude,U.longitude,...P].join("/"),_=++g;B!==o?.key&&(m(),o=mf(c,B,{pin:U,offset:P,bearing:A})),p("loading"),o.pending.then(O=>{if(_===g){try{if(!O||!Pa(globalThis.location)){u=y,m(),M(y,w),p("fallback"),l();return}const L=n.capabilities.getMaxAnisotropy?.()||1;for(const X of[O.near?.texture,O.far?.texture])X&&X.anisotropy!==L&&(X.anisotropy=L,X.needsUpdate=!0);const R={w:i,d:a,bearing:A,offset:P,radius:pf(F),yardEdges:F.walkFronts,yardRoads:F.roads,yards:Lr(F.buildings,P)},V=!y.day||y.day==="now"?Jn(A):y.sun;d?d.updateAtlas?.(O):d=_c(n,O,l,V?.dir?V:Jn(A)),V?.dir&&d.uniforms.scanLight.value.set(...V.dir).normalize(),f={layer:hf({ground:s,group:w.group,options:R,atlas:O,detail:d,verify:()=>df(n,e,r)}),layout:w},b(f,y,w,V,O),w.setAerial(!0,O),es(e,R.radius),(!y.day||y.day==="now")&&C(Jn(A)),p("active"),h??=Vc({skyScene:t,renderer:n,wake:l}),h.show(Jn(A),y).catch(()=>h?.pause())}catch{const L=!!f;z(),u=y,L&&C(y.sun),M(y,w),p("fallback")}l()}})}return{pause:k,show:S,showVector:M,dispose:z}}const Wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},as={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function vf(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const l=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){l.close();return}const c=new ji(l);c.flipY=!1,c.colorSpace=wo,c.wrapS=On,c.needsUpdate=!0,i.texture=c}).catch(()=>{}),i}const Wo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function xf(e){return()=>(e=e*16807%2147483647)/2147483647}function bf(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new zn(t,128,128,bs);return r.wrapS=r.wrapT=On,r.generateMipmaps=!0,r.magFilter=Ot,r.minFilter=ln,r.needsUpdate=!0,r}const ii=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function yf({profile:e,weather:t,night:r,season:n,mapped:i,grain:a,haze:s,horizon:l,lightDir:c,join:o}){return new Gn({side:ks,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:l},night:{value:r},cover:{value:e.clouds},lightDir:{value:c},sky:{value:r?new Re(529970):new Re(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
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
      }`})}function wf(e,t,r,n){const i=e.material,a=e.material=i.clone();return a.blending=Ci,a.blendSrcAlpha=Ai,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,l){i.onBeforeCompile.call(this,s,l),s.uniforms.siteJoin=t,s.uniforms.siteGrain=r,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Mf({w:e,d:t,h:r,size:n,weather:i,night:a,grain:s,haze:l,time:c}){const o=new gt(new Mn(n*14,n*14),new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:l,time:c,height:{value:r},size:{value:n},halfSize:{value:new Tt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function kf({size:e,w:t,d:r,h:n,weather:i,random:a,time:s,renderer:l,night:c}){const o=i==="snow",f=o?1:2,u=(l?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*f*3);for(let m=0;m<u;m++){const v=m*f*3;h[v]=a()-.5,h[v+1]=a(),h[v+2]=a()-.5,o||h.copyWithin(v+3,v,v+3)}const d=new At;d.setAttribute("position",new Cn(h,3));const g=new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:c},size:{value:e},room:{value:new ot(t/2+.35,n+.45,r/2+.35)},ratio:{value:l?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new Ui(d,g):new Pi(d,g);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,r/2),p.renderOrder=6,p.frustumCulled=!1,p}function Sf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),l=Math.round(48+i*Math.sin(a)),c=72+e()*127+l*.51;for(let o=-2;o<=2;o++)for(let f=-2;f<=2;f++)o*o+f*f>2||t.set([c,c,c,255],((l+o)*96+s+f)*4)}const r=new zn(t,96,96);return r.generateMipmaps=!0,r.magFilter=Ot,r.minFilter=ln,r.needsUpdate=!0,r}function zf({group:e,w:t,d:r,size:n,season:i,random:a,weather:s},l,c){const o=Ss.clamp(n*.5,10,19)+6.5,f=i===Wn.winter;for(const u of[-1,0,1]){const h=new An;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),l.push({line:h,side:u});const d=(u?r:t)+o*1.4,g=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new xn(new Yo(.64,1,1,6),new sn({color:6508610}),g*9),m=new xn(new Yo(1,1,.085,16),new sn({color:s==="snow"?14213869:6577746}),g),v=new xn(new Mn,new sn({map:c,alphaTest:.43,side:cn}),g*99),b=new xn(new Mn(5,5),new Gn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),g);b.renderOrder=2,h.add(p,m,v,b);const x=new ga,M=new ot(0,1,0),k=new Re,z=(S,y,w,C)=>{const U=w.clone().sub(y);x.position.lerpVectors(y,w,.5),x.scale.set(C,U.length(),C),x.quaternion.setFromUnitVectors(M,U.normalize()),x.updateMatrix(),p.setMatrixAt(S,x.matrix)};for(let S=0;S<g;S++){const y=d*((S+.38+a()*.24)/g-.5),w=a()*3.1,C=3.9+a()*2.7,U=new ot(y,0,w),P=i.leaves[(S+u+1)%i.leaves.length];x.position.set(y,.043,w),x.rotation.set(0,0,0),x.scale.set(.76,1,.76),x.updateMatrix(),m.setMatrixAt(S,x.matrix),x.position.y=.055,x.rotation.x=-Math.PI/2,x.scale.set(1,1,1),x.updateMatrix(),b.setMatrixAt(S,x.matrix),z(9*S,U,new ot(y,C*.93,w),C*.018);for(let A=0;A<9;A++){const F=A*2.4+y,B=.45+A*.062,_=C*(f?(1-B)*.29:(1-B)*.41),O=new ot(y+_*Math.cos(F),C*B,w+_*Math.sin(F));A<8&&z(9*S+A+1,new ot(y,C*(B-.21),w),O,C*.006);for(let L=0;L<11;L++){x.position.copy(O),x.position.x+=(a()-.5)*1.5,x.position.z+=(a()-.5)*1.5,x.position.y+=a()*.55,x.rotation.set((a()-.5)*2,L*1.76,a()-.5);const R=C*(.19+a()*.13)*(f?1.3-B*.84:1);x.scale.set(R,R*(f?.75:1),1),x.updateMatrix();const V=S*99+A*11+L;v.setMatrixAt(V,x.matrix),k.setHex(P).multiplyScalar(.69+a()*.46+B*.31),s==="snow"&&k.lerp(new Re(15134450),L%3===0?.47:.12),v.setColorAt(V,k)}}}}}function Cf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a,h:s,sun:l,sunRoof:c}){const o=e.userData.__neoBounds?.topH||s||4,f=Math.max(i,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,g=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let m=null,v=0,b=null;function x(){b?.dispose(),b=null}function M(){if(!m)return;const{group:S,sky:y,original:w,lights:C,grain:U,foliage:P}=m;e.remove(S),e.fog=w.fog,w.resetPaving?.(),u&&(u.material=w.sky),d&&d.color.copy(w.ground),g&&(g.opacity=w.shadow),n&&(n.toneMappingExposure=w.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:A,color:F,intensity:B}of C)A.color.copy(F),A.intensity=B;S.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),y?.dispose(),U.value.dispose(),P?.dispose(),m=null}function k(S){if(!m)return!1;const{animated:y,original:w,sky:C,sides:U}=m,P=b?.texture,A=P&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=P||w.sky.map,C.uniforms.withPhoto.value=!!w.sky.map,C.uniforms.strip.value=!!P),r){const F=r.position,B=F.x-i/2,_=F.z-a/2,O=Math.hypot(B,F.y-o*.4,_);if(w.resetPaving&&!m.mapped&&(m.join.value=Math.min(.087,Math.abs(F.y)/(f*5.75))),n&&m.darkMap){const L=Ss.smoothstep(O/f,3,13);n.toneMappingExposure=w.exposure*(.235+.067*L)}e.fog.near=Math.max(f*.06,O-f*.89),e.fog.far=e.fog.near+m.range*Math.max(f,m.minSpan);for(const{line:L,side:R}of U)L.visible=F.y>o+9||(R?R*B:_)<Math.hypot(B,_)*.25}if(y){const F=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(F-v)/1e3)),v=F}return y||!!A}function z(S){if(M(),!S){b&&queueMicrotask(()=>{m||x()});return}const{weather:y="clear",night:w=!1,mapped:C=!1}=S,U=Object.hasOwn(Wo,y)?Wo[y]:Wo.clear,P=Object.hasOwn(Wn,S.season)?Wn[S.season]:Wn.summer,A=xf(32873),F=(y==="rain"||y==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:g?.opacity,exposure:n?.toneMappingExposure},_=[l,c].filter(Boolean).map(re=>({light:re,color:re.color.clone(),intensity:re.intensity})),O=l?l.position.clone().sub(l.target.position).normalize():new ot(.5,.8,-.3).normalize(),L=new An,R=[];L.name="site-atmosphere";const V={value:bf(A)},Y={value:new Re(Ps(y,w))},X=Y.value.clone();if(!C&&y!=="fog"){const re=w?y==="snow"?6385798:2635592:y==="rain"?5002847:y==="snow"?14017002:9145999;X.lerp(new Re(re),.89)}const se={value:0};!C&&y!=="fog"&&u&&d?.isMeshBasicMaterial&&r&&(B.resetPaving=wf(h,se,V,y==="snow"));const ce={size:f,w:i,d:a,h:o,season:P,profile:U,weather:y,night:w,mapped:C,group:L,renderer:n,random:A,time:p,grain:V,haze:Y,horizon:X,lightDir:O,join:se},ue=u?yf(ce):null,me=ue&&!w&&!C&&y!=="fog"&&y!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(as,S.season)?as[S.season]:null;(b?.url||null)!==me&&(x(),me&&(b=vf(me,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const ye=C||me?null:Sf(A),le=S.data?.distantBuildings?.length?y==="clear"?91:104:42;m={original:B,group:L,sky:ue,mapped:C,darkMap:w&&C,grain:V,foliage:ye,lights:_,sides:R,join:se,range:U.range,animated:F,minSpan:y==="fog"?10:C?le:17},u&&(u.material=ue),e.fog=new zi(X,0,f*U.range),n&&(n.toneMappingExposure=B.exposure*(w?.205:y==="rain"?.73:1)),m.relight=()=>{l&&O.copy(l.position).sub(l.target.position).normalize();for(const{light:re}of _)re.intensity*=w?.52:U.sunlight,re.color.lerp(new Re(w?9418736:P.sun),w?1:.55)},m.relight(),d&&h.material.color.multiply(new Re(w?11780828:y==="rain"?7702166:y==="cloudy"?14936303:16777215)),g&&(g.opacity*=w?.44:U.sunlight),ye&&zf(ce,R,ye);const je=[];if(w){const re=Math.max(9,Math.min(35,f*.86)),q=new za(16766639,re*re*3.42,re*3.6,2);q.position.set(i*.72,o*1.45,-re);const ie=new za(9812976,re*re*1.9,re*3.6,2);ie.position.set(-re*1.1,o*1.55,a*.91),C&&(q.position.set(i*.76+re*.25,o*1.6,-re*.8),ie.position.set(-re*.76,o*1.68,a+re*.63),q.intensity*=1.58,ie.intensity*=2.12),je.push(q,ie),L.add(q,ie)}C&&(B.resetPaving=Tc(e,n,y,w,je)),(y==="rain"||y==="snow")&&L.add(Mf(ce)),(y==="rain"||y==="snow")&&L.add(kf(ce)),L.traverse(re=>{re.userData.siteBackdrop=!0,re.userData.__noGtao=!0}),e.add(L),v=performance.now(),k(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:k,relight:()=>m?.relight(),get grain(){return m?.grain.value},dispose(){M(),x()}}}const Oe=200;function Af(e){if(e.length<180||e.length>2800||e.some(m=>m%Oe===0||m%Oe===Oe-1||m<Oe||m>=Oe*(Oe-1)))return null;let t;for(let m=0;m<90;m+=2){const v=m*Math.PI/180,b=Math.cos(v),x=Math.sin(v);let M=1/0,k=-1/0,z=1/0,S=-1/0;for(const U of e){const P=U%Oe+.5,A=Math.floor(U/Oe)+.5,F=P*b+A*x,B=A*b-P*x;M=Math.min(M,F),k=Math.max(k,F),z=Math.min(z,B),S=Math.max(S,B)}const y=k-M+1,w=S-z+1,C=y*w;(!t||C<t.area)&&(t={c:b,s:x,w:y,d:w,area:C,u:(M+k)/2,v:(z+S)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s:a,u:s,v:l}=t,c=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const m of e){const v=m%Oe+.5,b=Math.floor(m/Oe)+.5;c[Math.floor(v*i+b*a-s+r/2)]++,o[Math.floor(b*i-v*a-l+n/2)]++}function f(m,v){let b=0,x=m.length;for(;b<x&&m[b]<v*.55;)b++;for(;x>b&&m[x-1]<v*.55;)x--;return[b,x]}const[u,h]=f(c,n),[d,g]=f(o,r);if(h-u<9||g-d<9||(h-u)*(g-d)<170)return null;let p=0;t.u+=(u+h-r)/2,t.v+=(d+g-n)/2,t.w=h-u,t.d=g-d;for(const m of e){const v=m%Oe+.5,b=Math.floor(m/Oe)+.5;Math.abs(v*i+b*a-t.u)<=t.w/2&&Math.abs(b*i-v*a-t.v)<=t.d/2&&p++}return p<.89*t.w*t.d||p<.9*e.length?null:t}function jf(e,t=[0,0]){if(e?.length!==4*Oe*Oe)return[];const r=new Uint8Array(Oe*Oe),n=[];for(let i=0;i<r.length;i++){const a=i*4,s=e[a],l=e[a+1],c=e[a+2];e[a+3]===255&&s>=122&&l>=135&&c>=135&&l>=s-8&&c>=l-12&&c-s<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let g=function(M,k){const[z,S]=d(M,k);if(z<0||S<0||z>=Oe||S>=Oe)return NaN;const y=(Math.floor(S)*Oe+Math.floor(z))*4;return e[y+3]===255?(e[y]+e[y+1]+e[y+2])/3:NaN};if(!r[i])continue;r[i]=0;const a=[i];for(let M=0;M<a.length;M++){const k=a[M];for(const z of[k-Oe,k+Oe,k-1,k+1])!r[z]||Math.abs(k%Oe-z%Oe)>1||(r[z]=0,a.push(z))}const s=Af(a);if(!s)continue;const{c:l,s:c,w:o,d:f,u,v:h}=s,d=(M,k)=>[(u+M)*l-(h+k)*c,(u+M)*c+(h+k)*l];let p=0,m=0;for(const M of[-1,1])for(const k of[!0,!1]){let z=0,S=0;for(let y=-5;y<=5;y++){const w=P=>k?g(M*(o/2+P),f*y/13):g(o*y/13,M*(f/2+P)),C=w(-2),U=w(2);C-U>30&&z++,U<90&&C-U>55&&S++}z>=8&&p++,S>=7&&m++}if(p<3||!m)continue;const v=(M,k)=>{const[z,S]=d(M,k);return[t[0]+z-Oe/2,t[1]+Oe/2-S]},b=(o-1)/2,x=(f-1)/2;n.push({area:a.length,points:[v(-b,-x),v(b,-x),v(b,x),v(-b,x)],c:l,s:c,l:b,h:x,centre:v(0,0)})}return n}function Uf(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:a,points:s,c:l,s:c,l:o,h:f,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*f<180||!t.buildings.some(m=>m.industrial===!0&&m.points?.length&&qe(m,[u,h],!0)<6400))continue;const d=([m,v])=>[(m-u)*l-(v-h)*c,(m-u)*c+(v-h)*l];if(i.some(m=>m.points?.length&&kn(m.points.map(d),o*2,f*2))||(t.full?.roads||t.roads).some(m=>{const v=Ko(m)+.5;return m.points.some((b,x)=>x&&ko(d(m.points[x-1]),d(b),o+v,f+v))}))continue;const g=tr(s,[],a);if(g<=3)continue;const p={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:g,floors:1};if(n.push(p),i.push(p),n.length===3)break}return n}function Pf(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=Oe;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:l,south:c}=e;i.drawImage(e.texture.image,a-r[0]+Oe/2,r[1]-s+Oe/2,l-a,s-c);const o=jf(i.getImageData(0,0,Oe,Oe).data,r);return Uf(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function ss(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(zt(e.points))/2}}function Bf(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(ss),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=ss(i);if(!(a.area>0))continue;let s=null;for(const l of r){if(i.floors!==l.block.floors||i.height>=l.block.height||a.x1<=l.x0||l.x1<=a.x0||a.y1<=l.y0||l.y1<=a.y0)continue;const c=Math.min(a.area,l.area),o=Math.max(a.area,l.area);if(!(c<.65*o))try{const u=Hn.intersection([i.points],[l.block.points]).reduce((h,[d,...g])=>h+Math.abs(zt(d))/2-g.reduce((p,m)=>p+Math.abs(zt(m))/2,0),0);if(u<.85*a.area||u<.65*l.area)continue;if(s){s=null;break}s=l.block}catch{s=null;break}}s&&t(s)&&n.add(i)}return n}function ri(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,l=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],g=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((g[0]-h)*(p[0]-h)+(g[1]-d)*(p[1]-d))>l*a[u]*a[(u+3)%4])return null}const c=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:c,rise:Math.min(o,r*(t>=9?.3:.28),a[c]*f)}}function is(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,l]=e[i],[c,o]=e[a];l>r!=o>r&&t<(c-s)*(r-l)/(o-l)+s&&(n=!n)}return n}function Df({points:e,holes:t=[]},r){let n=1/0,i=-1/0,a=1/0,s=-1/0;for(const[M,k]of e)n=Math.min(n,M),i=Math.max(i,M),a=Math.min(a,k),s=Math.max(s,k);let l=0,c=0,o=0,f=0,u=0,h=0,d=0,g=0,p=0,m=0,v=0,b=0,x;for(let M=1;M<8;M++)for(let k=1;k<8;k++){const z=n+(i-n)*M/8,S=a+(s-a)*k/8;if(!is(e,z,S)||t.some(A=>is(A,z,S)))continue;u++;const y=M>=3&&M<=5&&k>=3&&k<=5;y&&h++;const w=r(z,S);if(!w)continue;const[C,U,P]=w;if(!(Math.max(C,U,P)<38)){if(U>C*1.2&&U>P*1.2){y&&d++,g++,p+=C,m+=U,v+=P,b+=C*C+U*U+P*P,ArrayBuffer.isView(w)&&(x??=new Map,x.has(w.buffer)||x.set(w.buffer,new Set),x.get(w.buffer).add(w.byteOffset));continue}c+=C,o+=U,f+=P,l++}}if(g>=16&&g>=.82*u&&h>=4&&d>=.75*h&&(!x||[...x.values()].some(M=>M.size>=12))){const M=p/g,k=m/g,z=v/g;if(b/g-M*M-k*k-z*z<=432)return new Re().setRGB(M/255,k/255,z/255,"srgb")}return l<5?null:new Re().setRGB(c/(255*l),o/(255*l),f/(255*l),"srgb")}function rs(e){if(!e)return null;try{return Ff(e)}catch{return null}}function Ff({texture:e,west:t,east:r,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const l=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(c,o)=>{const f=Math.floor((c-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(f+u*512)*4;return f>=0&&f<512&&u>=0&&u<512&&l[h+3]===255?l.subarray(h,h+3):null}}function If(e,t){let r;if(t){const n=rs(t.near),i=rs(t.far);(n||i)&&(r=(a,s)=>n?.(a,s)??i?.(a,s))}for(const n of e){if(n.far)continue;const i=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:s,end:l,original:c}=a.roof,o=r&&Df(s,r),f=o?c.clone().lerp(o,.87):c;for(let u=a.start;u<l;u++)i.setXYZ(u,f.r,f.g,f.b)}i.needsUpdate=!0}}function Rf([e,t,r,n],i,a,s){const l=(g,p)=>Math.hypot(p[0]-g[0],p[2]-g[2]),c=(l(e,t)+l(n,r))/2,o=Math.min(8,Math.max(1,Math.round(c/7))),f=Math.max(1,Math.round((l(e,n)+l(t,r))/3)),u=8,h=(g,p,m,v,b)=>[g[0]+m*(p[0]-g[0]),g[1]+v,g[2]+m*(p[2]-g[2]),b,m*o,-3,g[6]],d=[];for(let g=0;g<o;g++){const p=(g+.5)/o,m=h(e,t,p,0,0),v=h(n,r,p,0,f);let b,x;for(let M=0;M<=u;M++){const k=(g+M/u)/o,z=i*(1-(2*M/u-1)**2),S=h(e,t,k,z,0),y=h(n,r,k,z,f);M&&(a(b,S,y,x),d.push([b,m,S],[x,y,v])),b=S,x=y}}s(d)}function Ef(e,t,r,n){const i=[],a=new Set;if(!t?.length)return a;for(const s of e){const l=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||l?.length!==4||n?.has(s))continue;const c=ri(l,De.greenhouse,s.height,!0);if(!c)continue;const[o,f]=l[c.i],[u,h]=l[(c.i+1)%4],[d,g]=l[(c.i+3)%4],[p,m]=l[(c.i+2)%4],v=(Math.hypot(u-o,h-f)+Math.hypot(p-d,m-g))/2,b=(d-o+p-u)/2,x=(g-f+m-h)/2,M=Math.hypot(b,x);if(v<4||v>10||M<16||M<2.8*v||r?.some(S=>l.some(y=>qe(S,y,!0)===0))||Ws(s,s.height,t)!==De.barn)continue;const[k,z]=l.reduce(([S,y],[w,C])=>[S+w/4,y+C/4],[0,0]);i.push({block:s,cx:k,cy:z,w:v,l:M,dx:b/M,dy:x/M})}for(const s of i){let l,c;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const f=o.cx-s.cx,u=o.cy-s.cy,h=f*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(f*s.dx+u*s.dy)>.15*s.l||(h<0?l=o:c=o)}if(l&&c)for(const o of[l,s,c])a.add(o.block)}return a}function Lf(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),s=e[i],l=s[0]-a[0],c=s[1]-a[1],o=Math.hypot(l,c);if(o<3)continue;const f=-c/o,u=l/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,g=p=>{p<r&&(r=p,n={a,b:s,i,x:h,z:d,nx:f,nz:u,width:o})};g(200-Math.min(o,100));for(const[p,m,v,b,x]of t){if(Math.abs(h-p)>80+Math.abs(v)||Math.abs(d-m)>80+Math.abs(b))continue;const M=Math.min(1,Math.max(0,((h-p)*v+(d-m)*b)*x)),k=p+M*v-h,z=m+M*b-d,S=Math.hypot(k,z),y=(f*k+u*z)/S;S<70&&y>.45&&g(S+14*(1-y)-Math.min(20,o)*.28)}}return n}function _f(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[s,l]=i[a-1],c=i[a][0]-s,o=i[a][1]-l,f=c*c+o*o;if(f>.01&&r.push([s,l,c,o,1/f]),r.length>=1200)return r}}return r}const lt=[255,255,255],eo=[32,34,39],ls=[102,46,145],Nf=[155,203,58],on=[11,66,130],_t=[255,194,23],Vf=[0,109,86],Oo=[203,39,47],Tf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,lt,ls,1.05,[[0,.16,ls],[.84,.16,Nf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],lt,1.02,[[0,.1,on],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,lt,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Vf],[.67,.26,Oo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,eo,_t,1,[[.89,.11,_t]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,_t,on,1.08,[[0,.15,on],[.85,.15,on]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Oo,lt,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,_t,lt,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,on,lt,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,eo,_t,1,[[.86,.14,_t]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],lt,1,[[.88,.12,Oo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,eo,_t,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,eo,lt,1.08,[[.93,.07,_t]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],lt,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],lt,1.12,[[0,.12,_t]],"left"],["bank",/^신한은행/,[18,75,173],lt,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],lt,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],lt,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,lt,on,1,[[0,.085,on]],"center"]],cs=e=>"rgb("+e.join(",")+")";function Wf(e,t){for(const[r,n,i,a,s,l,c]of Tf){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const f=e.slice(o[0].length).trim();if(!(f&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(f)))return{title:o[0],branch:f,board:i,letter:a,height:s,stripes:l,layout:c}}}function Of(e,t,r,n){const{title:i,branch:a,board:s,letter:l,stripes:c,layout:o}=t,f=(p,m,v,b,x)=>{e.fillStyle=cs(p),e.fillRect(m,v,b,x)};f(s,0,0,r,n);for(const[p,m,v]of c)f(v,0,n*p,r,n*m);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,g=u?r*.08:a?r*.36:r*.5;h&&f(lt,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=cs(l),e.fillText(i,g,n*.51,r*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,r*.89,n*.54,r*.245))}function fs(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Gf({a:e,b:t,nx:r,nz:n,height:i,levels:a,base:s=0,owner:l,shops:c,project:o},f){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const g of c){const{name:p,kind:m,floor:v=1}=g;if(!Number.isInteger(v)||v<1||v>a||typeof p!="string"||!p.trim())continue;d.has(v)||d.set(v,new Map);let b=1/0;if(o&&g.point?.every(Number.isFinite)){const[x,M]=o(g.point);b=(x-e[0])*n-(M-e[1])*r}d.get(v).set(p,{name:p,kind:m,along:b})}for(const[g,p]of d){const m=g>1,v=.86*u/p.size;let b=0;const x=[...p.values()];o&&x.sort((M,k)=>M.along-k.along||M.name.localeCompare(k.name,"ko"));for(const{name:M,kind:k}of x){const z=m?null:Wf(M,k),S=m?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),y=s+(m?(g-.46)*h:Math.min(h-.19-S/2,.81*h)),w=.07+.86*(b+++.5)/p.size;f.push({profile:z,owner:l,name:M,kind:k,glass:m,nx:r,nz:n,y,h:S,w:v*.96,x:e[0]+(t[0]-e[0])*w+r*.065,z:e[1]+(t[1]-e[1])*w+n*.065})}}}function Hf(e,{profile:t,name:r,kind:n,glass:i,w:a,h:s},l,c,o,f){if(e.save(),e.translate(l,c),e.scale(o/a,f/s),t){Of(e,t,a,s),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(e.fillStyle=fs(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=fs(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,d,s/2,h)),e.fillText(r,d,s/2,h),e.restore()}const to=()=>{};function qf(e,t){if(!globalThis.document||!t?.length)return to;const r=[];for(const x of t)x.shops?.length&&Gf(x,r);if(!r.length)return to;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/i),s=Math.min(768,Math.floor(2048/i)),l=Math.min(128,Math.floor(2048/a));if(l<10)return to;n.width=i*s,n.height=a*l;const c=n.getContext("2d");if(!c)return to;c.textAlign="center",c.textBaseline="middle";const o=[],f=[],u=[];r.forEach((x,M)=>{const{x:k,y:z,z:S,nx:y,nz:w,w:C,h:U}=x,P=M%i*s+3,A=Math.floor(M/i)*l+3;Hf(c,x,P,A,s-6,l-6);for(const[B,_]of[[0,0],[1,0],[1,1],[0,1]]){const O=(B-.5)*C;o.push(k+w*O,z+(_-.5)*U,S-y*O),f.push((P+(e.scale.x<0?1-B:B)*(s-6))/n.width,1-(A+(1-_)*(l-6))/n.height)}const F=M*4;u.push(F,F+1,F+2,F,F+2,F+3)});const h=new At;h.setAttribute("position",new tt(o,3)),h.setAttribute("uv",new tt(f,2)),h.setIndex(u);const d=new yo(n);d.colorSpace=wo,d.anisotropy=4;const g=new pa({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new gt(h,g);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let m=!1;function v(){if(m)return;let x=0;const M=h.index;for(let k=0;k<r.length;k++)r[k].owner?.mesh?.visible!==!1&&(M.array.set(u.slice(k*6,k*6+6),x),x+=6);M.needsUpdate=!0,h.setDrawRange(0,x),p.visible=x>0}v();function b(){m||(m=!0,e.remove(p),h.dispose(),g.dispose(),d.dispose())}return b.sync=v,b}function Xf(e,t,r,n,i,a,s){const l=i-r,c=s-n;let[o,f]=e.at(-1);for(const[u,h]of e){const d=u-o,g=h-f,p=l*g-c*d;if(Math.abs(p)>1e-8){const m=((o-r)*g-(f-n)*d)/p;if(m>0&&m<1&&1.2+m*(a-1.2)<t+.25){const v=((o-r)*c-(f-n)*l)/p;if(v>=0&&v<=1)return!0}}o=u,f=h}return!1}function us({mesh:e,parts:t},r,n,i,a,s){let l=!1,c=0;for(const h of t){const d=s||!r.some(([g,p])=>h.rings.some(m=>Xf(m,h.H,g,p,n,i,a)));d&&c++,h.mesh.visible!==d&&(h.mesh.visible=d,l=!0)}if(!l)return!1;if(e.visible=c>0,!c)return!0;const o=e.geometry;if(c===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new Cn(d,1).setUsage(Bi))}const f=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)f.array[u++]=d;return f.needsUpdate=!0,o.setDrawRange(0,u),!0}const hs=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Yf(e){const t=new Map,r=[];function n(i,a,s){const l=i,c=a==="ipark2021";if(t.has(l))return t.get(l);const o=document.createElement("canvas"),f=a==="raemian2021"?384:128;o.width=c?f:512,o.height=c?512:f;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),c&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new yo(o);d.colorSpace=wo,d.anisotropy=4;const g=new pa({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(l,g),hs.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(l))return;const m=a==="ipark2021"?500/p.naturalWidth:1.14,v=p.naturalWidth*m,b=p.naturalHeight*m;if(u.clearRect(-256,-f/2,512,f),u.drawImage(p,-v/2,-b/2,v,b),c){const x=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";g.customProgramCacheKey=()=>x,g.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)},g.needsUpdate=!0}g.userData.mark=a,d.needsUpdate=!0,e?.()},p.src=hs.get(a),g.addEventListener("dispose",()=>{p.onload=null})}return g}return{add(i,a,s,l,c,o,f,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,f);if(vo(d)<6)return;const g=h?.mark,p=n(s,g,h?.inverse);if(!p)return;const m=g==="ipark2021"?4:g==="raemian2021"?.75:.25,v=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),x=Math.min(d*(2-2*v-.09),m===4?2.3:g?7.6:9.6,(u-b-.55)*2/m);if(x<=0)return;const M=new gt(new Mn(x,x*m),p);M.name="단지 외벽 · "+s,M.userData.siteBackdrop=M.userData.__noGtao=!0,M.position.set(l+o*v-f*.07/d,b+(a.base||0),c+f*v+o*.07/d),M.rotation.y=-Math.atan2(f,o),M.scale.x=-1,r.push({owner:a,mesh:M}),i.add(M)},show(i){for(const{mesh:a,owner:s}of r)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const $f=900,no=.72,ds=12;function Kf(e){const t=e.length,r=e.map(([l,c],o)=>{const[f,u]=e[(o+1)%t],h=Math.hypot(f-l,u-c);return{x:l,z:c,l:h,dx:(f-l)/h,dz:(u-c)/h}});let n=1/0,i=1;const a=[];for(let l=0;l<t;l++){const c=r.at(l-1),o=r[l],f=1+c.dx*o.dx+c.dz*o.dz;if(f<.22)return null;const u=(c.dz+o.dz)/f,h=-(c.dx+o.dx)/f;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const d of r){if(d===c||d===o)continue;const g=o.x-d.x,p=o.z-d.z,m=Math.max(0,Math.min(d.l,g*d.dx+p*d.dz));n=Math.min(n,Math.hypot(g-m*d.dx,p-m*d.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:r,inner:a.map(([l,c],o)=>[r[o].x+s*l,r[o].z+s*c])}:null}function Zf(e){const t=e.reduce((s,l)=>s+l.x,0)/e.length,r=e.reduce((s,l)=>s+l.z,0)/e.length;let n=null,i=-1/0;function a(s,l){let c=!1,o=1/0;for(const u of e){const h=s-u.x,d=l-u.z,g=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-g*u.dx,d-g*u.dz)),u.z>l!=u.z+u.dz*u.l>l&&h<d*u.dx/u.dz&&(c=!c)}const f=Math.min(o,6)-.06*Math.hypot(s-t,l-r);c&&o>4.16&&f>i+1e-6&&(i=f,n=[s,l])}a(t,r);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function Jf({ring:e,H:t,U:r,V:n,shell:i,roof:a,quad:s,budget:l}){const c=e.length,o=2*c;if(c>36||o>l)return null;const f=Kf(e);if(!f)return null;const{inner:u,edges:h}=f,d=a.clone().multiplyScalar(.52),g=i.clone().multiplyScalar(1.09),p=([y,w])=>{const C=y-e[0][0],U=w-e[0][1];return[y,t+no,w,(C*r+U*n)/4,(-C*n+U*r)/4,-1]},m=([y,w],C)=>[y,t+C,w];for(let y=0,w=c-1;y<c;w=y++)s(p(e[w]),p(e[y]),p(u[y]),p(u[w]),g),s(m(u[y],0),m(u[w],0),m(u[w],no),m(u[y],no),d);const v={rise:no,quads:o};if(t<24||l-o<ds)return v;const b=Zf(h);if(!b)return v;const x=(y,w,C,U=!1)=>[b[0]+y*r-w*n,t+C,b[1]+y*n+w*r,y/3,w/3,U?-1:0],M=(y,w,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([U,P])=>x(U*(2.45+w),P*(1.65+w),y,C)),k=M(.035,0),z=M(1.93,0),S=M(2.12,.09);s(...M(.035,.29),d);for(let y=0,w=3;y<4;w=y++)s(k[w],k[y],z[y],z[w],i),s(z[w],z[y],S[y],S[w],d);s(...M(2.12,.09,!0),g);for(const y of[-1.68,1.68])s(x(-1.5,y,.93),x(-.1,y,.93),x(-.1,y,1.52),x(-1.5,y,1.52),d);return v.quads+=ds,v}const li=new Set(["trunk","primary","secondary","tertiary"]),Qf=new Set(["minor","residential","unclassified","service"]),eu=new Set(["minor","residential","unclassified"]),tu=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),nu=new Set(["school","university","college","kindergarten","civic","government","public"]),ou=new Set(["school","kindergarten","hospital","civic"]),au=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,zo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Wt=e=>!!e&&e!=="no"&&e!=="0",Co=e=>Wt(e.bridge)||Wt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function su(e){const t=li.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Wt(e.motorroad);return(t||Qf.has(e.roadClass))&&!Wt(e.ramp)&&!Wt(e.motorroad)&&!Co(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ps(e){return!e?.roadClass||Wt(e.ramp)||Wt(e.motorroad)||Co(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!li.has(e.roadClass)&&!eu.has(e.roadClass)?!1:Ks(e).centerline}function iu(e){return tu.has(e?.roadClass)&&!Wt(e.ramp)&&!Wt(e.motorroad)&&!Co(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function ru(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||Co(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(zo))return;const n=r.map(t),[i,a]=n[0],[s,l]=n.at(-1),c=Math.hypot(s-i,l-a);if(!Number.isFinite(c)||c<2||c>74)return;const o=(s-i)/c,f=(l-a)/c;let u=0;for(const[h,d]of n){const g=(h-i)*o+(d-a)*f;if(g<u-.06||Math.abs((h-i)*f-(d-a)*o)>.62)return;u=g}return{x:i,z:a,dx:o,dz:f,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function ha(e,t,r=su){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(zo))continue;const a=i.points.map(t),s=i.width/2,l=Xs(a,s+.45),c=[];let o=0;for(let f=1;f<a.length;f++){const[u,h]=a[f-1],[d,g]=a[f],p=Math.hypot(d-u,g-h);if(!Number.isFinite(p)||p<.01)continue;const m=(d-u)/p,v=(g-h)/p,b={x:u,z:h,dx:m,dz:v,len:p,start:o,r:s,line:i,edges:c,p:l[f-1],q:l[f]};c.push(b),n.push(b),o+=p}}return n}function lu(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,s=e.z-n.z,l=(s*e.dx-a*e.dz)/i;if(l<-.001||l>n.len+.001)continue;const c=(s*n.dx-a*n.dz)/i,o=c*Math.abs(i),f=(e.length-c)*Math.abs(i);if(Math.min(o,f)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(l,n.len));if(r.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(i>0?o:f)-.12),g=Math.min(h,(i>0?f:o)-.12);g-d<2||r.push({e:n,at:u,s:c,lo:d,hi:g,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function ci(e,{e:t,at:r,lo:n,hi:i,skew:a},s,l,c){const o=Math.min(e.half,t.r*.88),f=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,d=e.kind===1?0:.245*h,g=[];let p=1/0,m=-1/0;for(let v=0;v<u;v++){const b=n+v*h+d,x=n+(v+1)*h-d,M=r+(b+x)*a*.5,k=e.kind===1?(x-b)*a*.5:0;for(const[z,S]of f){const y=M+z,w=M+S,C=y-Math.abs(k),U=w+Math.abs(k);if(p=Math.min(p,C),m=Math.max(m,U),C<0||U>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const P of t.edges){if(P.start>=U)break;if(P.start+P.len<=C)continue;if(P.dx*t.dx+P.dz*t.dz<.955||g.length>=c)return;const A=(B,_)=>{const O=Math.min(1,Math.max(0,(B-P.start)/P.len)),L=(P.p?.[0]??P.dz)*(1-O)+(P.q?.[0]??P.dz)*O,R=(P.p?.[1]??-P.dx)*(1-O)+(P.q?.[1]??-P.dx)*O;return[P.x+P.dx*P.len*O+_*L,.132,P.z+P.dz*P.len*O+_*R]},F=[A(y+k,x),A(y-k,b),A(w-k,b),A(w+k,x)];if(![0,2].some(B=>F.every(_=>_[B]>(B===0?s:l)/2+.35)||F.every(_=>_[B]<-(B===0?s:l)/2-.35)))return;g.push(F)}}}return g.length?{pieces:g,start:p,end:m}:null}function Go(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function ms(e,t){if(!Array.isArray(e)||e.length<3||!e.every(zo))return null;let r=0,n=0;for(const i of e){const[a,s]=t(i);r+=a,n+=s}return[r/e.length,n/e.length]}function cu(e,t,r,n,i,a,s,l,c){const o=ha(e,t,ps);if(!o.length||s.length>=l)return;const f=ha(e,t,iu),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,x,M){if(s.length>=l||x<2.4||x>b.total-2.4)return!1;const k=i.get(b.line)||[];if(k.some(([Y,X])=>x>Y-M&&x<X+M))return!1;const z=b.edges.find(Y=>x>=Y.start&&x<=Y.start+Y.len);if(!z||z.r<2.75)return!1;const S=x-z.start,y=z.x+z.dx*S,w=z.z+z.dz*S;if(c.some(Y=>{const X=Math.hypot(Y[0]-y,Y[1]-w),se=Y.length>=4?Math.abs(Y[2]*z.dx+Y[3]*z.dz)>.7:!0;return X<(se?10.5:4.8)}))return!1;const C=-z.dz,U=z.dx,P=z.r+1.2,A=y-C*P,F=w-U*P,B=y+C*P,_=w+U*P;if(ko([A,F],[B,_],r/2+.45,n/2+.45))return!1;for(const Y of f){if(Y.line===b.line)continue;const X=(Y.r+1.05)**2;if(Go(Y,y,w)<X||Go(Y,y-C*(z.r*.7),w-U*(z.r*.7))<X||Go(Y,y+C*(z.r*.7),w+U*(z.r*.7))<X)return!1}const O={x:A,z:F,dx:C,dz:U,length:P*2,kind:2,half:1.65},L=z.r-.42;if(L*2<2)return!1;const R={e:z,at:x,s:P,lo:-L,hi:L,skew:0},V=ci(O,R,r,n,l-s.length);return!V||k.some(([Y,X])=>Y<V.end+.1&&X>V.start-.1)?!1:(k.push([V.start-.1,V.end+.1]),i.set(b.line,k),c.push([y,w,z.dx,z.dz]),a&&Rs(a,O,R),s.push(...V.pieces),!0)}function g(b,x,M){let k=1/0,z=0;for(const S of b.edges){const y=Math.max(0,Math.min(S.len,(x-S.x)*S.dx+(M-S.z)*S.dz)),w=(S.x+S.dx*y-x)**2+(S.z+S.dz*y-M)**2;w<k&&(k=w,z=S.start+y)}return{dist:Math.sqrt(k),station:z}}const p=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!nu.has(b?.building))continue;const x=ms(b.points,t);x&&p.push(x)}for(const b of e.places||[])zo(b?.point)&&(b.category?ou.has(b.category):au.test(String(b.name||"").trim()))&&p.push(t(b.point));p.sort((b,x)=>b[0]*b[0]+b[1]*b[1]-x[0]*x[0]-x[1]*x[1]);for(const[b,x]of p){if(s.length>=l)break;let M=null,k=null;for(const z of h){const S=g(z,b,x);S.dist<=48&&(!k||S.dist<k.dist)&&(M=z,k=S)}if(M){for(const z of[0,-5.5,5.5,-11,11])if(d(M,k.station+z,26))break}}const m=[];for(const b of h)for(const x of b.edges)for(const M of f){if(M.line===b.line||!ps(M.line))continue;const k=x.dx*M.dz-x.dz*M.dx,z=Math.abs(k);if(z<.34)continue;const S=M.x-x.x,y=M.z-x.z,w=(S*M.dz-y*M.dx)/k,C=(S*x.dz-y*x.dx)/k;if(w<-M.r*.85||w>x.len+M.r*.85||C<-x.r*.85||C>M.len+x.r*.85)continue;const U=x.start+Math.max(0,Math.min(x.len,w)),P=x.x+x.dx*Math.max(0,Math.min(x.len,w)),A=x.z+x.dz*Math.max(0,Math.min(x.len,w));if(m.some(V=>V.chain===b&&Math.abs(V.at-U)<22))continue;const F=Math.abs(x.dx*M.dx+x.dz*M.dz),B=(M.r+x.r*F)/z+3.4,_=M.start+C,O=M.edges.at(-1).start+M.edges.at(-1).len-_,L=_>x.r+8&&O>x.r+8&&M.edges.every(V=>V.start+V.len<=_-x.r-8||V.start>=_+x.r+8||M.dx*V.dx+M.dz*V.dz>.995),R=x.r>=4.25&&M.r>=3.75&&U>B+8&&b.total-U>B+8&&L;m.push({chain:b,at:U,ix:P,iz:A,setback:B,fourWay:R,d2:P*P+A*A})}m.sort((b,x)=>b.d2-x.d2);for(const b of m){if(s.length>=l)break;const x=[b.at-b.setback,b.at+b.setback].map(k=>{const z=b.chain.edges.find(w=>k>=w.start&&k<=w.start+w.len),S=z?z.x+z.dx*(k-z.start):b.ix,y=z?z.z+z.dz*(k-z.start):b.iz;return{st:k,d2:S*S+y*y}}).sort((k,z)=>k.d2-z.d2);let M=0;for(const{st:k}of x)if(d(b.chain,k,24)&&(M++,!b.fourWay||M>=2))break}const v=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const x=ms(b.points,t);x&&h.some(M=>g(M,x[0],x[1]).dist<=45)&&v.push(x)}if(v.length>=5){const b=new Uint8Array(v.length),x=[];for(let M=0;M<v.length;M++){if(b[M])continue;const k=[v[M]];b[M]=1;for(let z=M+1;z<v.length;z++)!b[z]&&Math.hypot(v[z][0]-v[M][0],v[z][1]-v[M][1])<=38&&(b[z]=1,k.push(v[z]));if(k.length>=5){const z=k.reduce((y,w)=>y+w[0],0)/k.length,S=k.reduce((y,w)=>y+w[1],0)/k.length;x.push([z,S])}}x.sort((M,k)=>M[0]*M[0]+M[1]*M[1]-k[0]*k[0]-k[1]*k[1]);for(const[M,k]of x){if(s.length>=l)break;let z=null,S=null;for(const y of h){const w=g(y,M,k);w.dist<=45&&(!S||w.dist<S.dist)&&(z=y,S=w)}if(z){for(const y of[0,-6,6,-12,12])if(d(z,S.station+y,38))break}}}}function fu(e,t,r,n,i=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,l=[],c=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const f=ha(e,t);if(f.length){let u=18e4;const h=new Map;for(const g of e.crossings){const p=ru(g,t);if(!p)continue;const m=p.x+p.dx*p.length,v=p.z+p.dz*p.length;if(ko([p.x,p.z],[m,v],r/2+.35,n/2+.35))continue;const b=[p.x.toFixed(3)+","+p.z.toFixed(3),m.toFixed(3)+","+v.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+m,p.z+v)/2,h.set(b,p))}const d=[...h.values()].sort((g,p)=>g.distance-p.distance||p.kind-g.kind);for(const g of d.slice(0,192)){if((u-=f.length)<0||l.length>=s)break;for(const p of lu(g,f)){const m=p.e.line,v=c.get(m)||[];if((u-=p.e.edges.length*(g.kind===1?2:Math.ceil(p.e.r*2.3)*(g.kind===3?2:1)))<0)break;const b=ci(g,p,r,n,s-l.length);if(!b||v.some(([M,k])=>M<b.end+.1&&k>b.start-.1))continue;v.push([b.start-.1,b.end+.1]),c.set(m,v);const x=p.at-p.e.start;o.push([p.e.x+p.e.dx*x,p.e.z+p.e.dz*x,p.e.dx,p.e.dz]),a&&Rs(a,g,p),l.push(...b.pieces)}}}}cu(e,t,r,n,c,a,l,s,o);for(const[f,u]of c)i.set(f,[...i.get(f)||[],...u].sort((h,d)=>h[0]-d[0]));return l}const uu=new Re(5398890),hu=new Re(12502728),Ho=new Re(3752776),oo=.12,vn=.24,ao=.31;function du(e,t,r,n,i,a=uu){const s=[];for(const[h,d]of e){const g=s.at(-1);if(!g){s.push({x:h,z:d,along:0});continue}const p=h-g.x,m=d-g.z,v=Math.hypot(p,m);v<.01||(g.n=[m/v,-p/v],s.push({x:h,z:d,along:g.along+v}))}if(s.length<2)return;const l=s.at(-1).along,c=Math.min(1.5,l/3),o=[],f=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],g=s[h-1]?.n||d.n,p=d.n||g,m=g[0]*p[0]+g[1]*p[1];d.nx=m<-.5?p[0]:(g[0]+p[0])/(1+m),d.nz=m<-.5?p[1]:(g[1]+p[1])/(1+m),o.push([d.x-d.nx*t,d.z-d.nz*t]),f.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:o.concat(f.reverse()),H:vn});for(let h=1;h<s.length;h++){const d=s[h-1],g=s[h],p=g.along-d.along,m=(b,x,M,k=0,z=0)=>{const S=(b-d.along)/p,y=Math.max(0,Math.min(1,b/c,(l-b)/c));return[d.x+(g.x-d.x)*S+x*(d.nx+(g.nx-d.nx)*S),M===0?0:oo+(M-oo)*y,d.z+(g.z-d.z)*S+x*(d.nz+(g.nz-d.nz)*S),x,b,k,z]},v=b=>n(m(b,-u,oo),m(b,u,oo),m(b,u,0),m(b,-u,0),Ho);h===1&&v(0),h===s.length-1&&v(l);for(const[b,x,M]of qs(r,d.along,p)){let k=d.along+b*p;const z=d.along+x*p;for(const S of[c,l-c,z])if(!(S<=k||S>z)){n(m(k,t,vn,t,M),m(k,-t,vn,t,M),m(S,-t,vn,t,M),m(S,t,vn,t,M),a);for(const y of[-1,1]){const w=(C,U,P,A,F)=>n(m(k,C*y,U),m(S,C*y,U),m(S,P*y,A),m(k,P*y,A),F);w(t,vn,t+.12,ao,Ho),w(t+.12,ao,u,ao,hu),w(u,ao,u,0,Ho)}k=S}}}}const pu=`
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
`;function mu(){const e=new sn({side:cn}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+pu)},e}function gs(e,t,r){if(!e.length)return null;const n=[],i=[];let a=0,s=0;function l(h,d,g){for(const p of[h,d,g])n.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function c(h,d,g,p){l(h,d,g),l(g,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:g,kind:p,height:m,agri:v,stone:b,residential:x,dropA:M,dropB:k,side:z,normalA:S,normalB:y,bands:w,backLimit:C}of e){let ue=function(q,ie,T,oe,G,ke){const xe=Ae=>[[-T,oe],[-T,G],[T,G],[T,oe]].map(([Be,Fe])=>{const Pe=ce(Ae,Be,Fe);return Pe[6]=ke,Pe}),Ue=xe(q),we=xe(ie);for(let Ae=0;Ae<4;Ae++){const Be=(Ae+1)%4;c(Ue[Ae],Ue[Be],we[Be],we[Ae])}c(...Ue),c(...we.reverse())},re=function(q){R?R!==2&&c(...q):(c(q[0],q[1],q[3],q[6]),l(q[1],q[2],q[3]),c(q[3],q[4],q[5],q[6]))};const[U,P]=t(h),[A,F]=t(d),B=Math.hypot(A-U,F-P),_=(A-U)/B,O=(F-P)/B,L=g*.5,R=p==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],V=R===2?v?-(m??1.5):m??1.31:L,Y=q=>{if(!q)return[-O,_];const ie=t(q);return[ie[0]-o[0],ie[1]-o[1]]},X=Y(S),se=Y(y),ce=(q,ie,T)=>{const oe=q/B,G=X[0]*(1-oe)+se[0]*oe,ke=X[1]*(1-oe)+se[1]*oe;return[U+_*q+G*ie,T,P+O*q+ke*ie,q,R?T:ie*z,V,R]};if(R?s+=B:a+=B,p==="guardrail"){const q=Math.max(1,Math.ceil(B/5));for(let ie=0;ie<q;ie++)ue(B*ie/q,B*(ie+1)/q,.065,.45,.77,7);for(let ie=.2;ie<B;ie+=2.5)ue(Math.max(0,ie-.065),Math.min(B,ie+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const q=m??2,ie=r?Math.min(1.65,Math.max(1.05,q*.45)):q,T=r?-1.25:-.45,oe=Math.max(1,Math.ceil(B/4));for(let G=0;G<oe;G++){const ke=B*G/oe,xe=B*(G+1)/oe;if(b){ue(ke,xe,.24,T,ie,10);continue}ue(ke,xe,.15,T,ie,8),ue(ke,xe,.175,ie,ie+.08,9)}continue}if(p==="block"){const q=m??1.18;if(ue(0,B,.105,0,q,4),ue(0,B,.125,q,q+.06,6),q>=1.3&&B>=2.4){const ie=Math.max(1,Math.round(B/3.2));for(let T=0;T<=ie;T++){const oe=.18+(B-.36)*T/ie;ue(oe-.16,oe+.16,.16,0,q+.12,5),ue(oe-.19,oe+.19,.19,q+.12,q+.18,6)}}continue}if(x){const q=p==="hedge",ie=m!=null?m-.085:q?1.1:p==="wall"?1.44:1.03;if(ue(0,B,q?.23:.135,0,ie,4),ue(0,B,q?.27:.175,ie,ie+.085,6),m==null&&B>=.5){const T=Math.max(1,Math.round((B-.5)/4.2));for(let oe=0;oe<=T;oe++){const G=.25+(B-.5)*oe/T;if(oe&&B<1.05)break;ue(G-.206,G+.206,.206,0,ie+.24,5),ue(G-.245,G+.245,.245,ie+.24,ie+.34,6)}}if(!q)continue}const me=w?.length?Jr(w,B):null,ye=q=>{const ie=p==="hedge",T=p==="fence",oe=Math.min(1,M?q:1,k?B-q:1);if(!R){const we=me?.depth(q)??0,Ae=C??L,Be=Math.min(oe,1-we),Fe=.126+.144*Be,Pe=[ce(q,(-L-.15)*z,.06),ce(q,(-L-.15)*z,Fe-.022),ce(q,(-L-.127)*z,Fe),ce(q,(-L-.025)*z,Fe),ce(q,-L*z,.126+.124*Be),ce(q,Ae*z,.126+.124*oe),ce(q,Ae*z,.06)];if(we)for(const $e of Pe)$e[6]=-we;return Pe}const G=ie?(x?1.49:.94)+.055*Math.sin((U+P+q)*1.7):m??1.31,ke=ie?(x?.22:L)*(.81+.07*Math.sin(U+3*q+P)):L;if(T)return[ce(q,0,0),ce(q,0,G)];const xe=x?1.185:0,Ue=x?.2:L;return[ce(q,-Ue,xe),ce(q,-ke,G),ce(q,ke,G),ce(q,Ue,xe)]},le=[0];if(p==="hedge")for(let q=1.6;q<B-.25;q+=1.6)le.push(q);if(!R){const q=Math.min(1,B/2);M&&le.push(q),k&&B-q>le.at(-1)&&le.push(B-q)}if(me){le.push(...me.rows),le.sort((q,ie)=>q-ie);for(let q=le.length-1;q>0;q--)le[q]-le[q-1]<.001&&le.splice(q,1)}le.push(B);let je=ye(0);S||re(je);for(const q of le.slice(1)){const ie=ye(q);for(let T=1;T<ie.length;T++)c(je[T-1],je[T],ie[T],ie[T-1]);je=ie}y||re(je)}const f=new At;f.setAttribute("position",new tt(n,3)),f.setAttribute("edge",new tt(i,4)),r?xo(f,r):f.computeVertexNormals();const u=new gt(f,mu());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function gu(e,t,r,n,i,a){const s=e.flat(),l=new Map,c=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(l.has(d))return l.get(d);const g=s[u].map((v,b)=>(v+s[h][b])/2);let p=1/0;for(const v of e)p=Math.min(p,$o(v,g,!0).min);const m=[...g,Math.sqrt(p)];return l.set(d,m),m}function f(u,h,d){for(const[g,p,m]of[u,h,d])n.push(g,r,p),i.push(.07,.117,.102),a.push(m)}for(const[u,h,d]of t){if(s.length>192){f([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const g=o(u,d),p=o(d,h),m=o(h,u);f(c(u),g,m),f(g,c(d),p),f(m,p,c(h)),f(g,p,m)}}function vu(e,t){e.geometry.setAttribute("bankDistance",new tt(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Xt=.06,vs={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},xu={beach:Xt+.001,estate:Xt-.02,field:Xt-.002,grass:Xt,park:Xt+.002,wood:Xt+.004,water:Xt+.006};function bo([e,t],r){let n=!1;for(let i=0,a=r.length-1;i<r.length;a=i++){const[s,l]=r[a],[c,o]=r[i];l>t!=o>t&&e<s+(c-s)*(t-l)/(o-l)&&(n=!n)}return n}function yn([e,t],r,n,i=!0){for(let a=i?0:1,s=i?r.length-1:0;a<r.length;s=a++){const[l,c]=r[s],o=r[a][0]-l,f=r[a][1]-c,u=Math.max(0,Math.min(1,((e-l)*o+(t-c)*f)/(o*o+f*f||1)));if((e-l-o*u)**2+(t-c-f*u)**2<n*n)return!0}return!1}function so(e,{points:t,holes:r},n){return yn(e,t,n)||bo(e,t)&&!r?.some(i=>i?.length>=3&&bo(e,i)&&!yn(e,i,n))}function io(e,t,r,n,i,a){if(!r.length)return;const s=new At;s.setAttribute("position",new tt(r,3)),s.setAttribute("color",new tt(n,3)),s.computeVertexNormals();const l=new ma({vertexColors:!0,roughness:i,side:cn}),c=new gt(s,l);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function bu(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>Ct(i,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Hn.union(...r.map(i=>i.map(a=>a.map(([s,l])=>[n(s),n(l)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function fi([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function yu(e,t){const[r,n,i,a]=fi(e.rings),s=t.filter(({box:[l,c,o,f]})=>l<i&&c<a&&o>r&&f>n);if(!s.length)return[e];try{return Hn.difference(e.rings,...s.map(l=>l.rings)).map(([l,...c])=>Ct({points:l,holes:c},o=>o,8192)).filter(Boolean)}catch{return[e]}}function wu(e,t,r,n){const{rings:i}=e;if(!kn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=r/2+.4,s=n/2+.4;try{return Hn.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([c,...o])=>Ct({points:c,holes:o},f=>f,2048)).filter(Boolean)}catch{return[]}}const $t=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Mu(e,t,r=!1){const n=e.points.map(f=>f[0]),i=e.points.map(f=>f[1]),a=r&&e.kind==="wood"?6.5:9,s=a*.22,l=Math.max(...n),c=Math.max(...i),o=[];for(let f=Math.floor(Math.min(...n)/a)*a;f<=l;f+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=c;u+=a){const h=Math.round(f*487+u),d=[f+$t(h)*2*s-s,u+$t(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((f,u)=>$t(f.seed+31)-$t(u.seed+31));else if(e.kind==="estate"){for(const f of o)f.rank=Math.sqrt(f.d)+$t(f.seed+15)*83;yield*o.sort((f,u)=>f.rank-u.rank)}else yield*o.sort((f,u)=>f.d-u.d)}function ku({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:a,shore:s,level:l,continuous:c=!1}){const o=new An;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const f=(e.forestLots||[]).filter(T=>T?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!f.length)return o;const u=T=>rn(T,r,n),h=[],d=[],g=[],p=[],m=[],v=[],b=[],x=[],M=[],k=[],z=[],S=[],y=[],w=[],C=r*Math.PI/180,U=Math.cos(C),P=Math.sin(C),A=[],F=(e.full?.land||e.land||[]).filter(T=>T.kind==="water"&&T.points?.length),B=bu(e.land||[]).sort((T,oe)=>qe(T,n,!0)-qe(oe,n,!0)),_=(e.estates||[]).filter(T=>T.points.length<=512).sort((T,oe)=>qe(T,n,!0)-qe(oe,n,!0)).slice(0,20).map(T=>({...T,kind:"estate"})),O=(e.land||[]).filter(T=>T.kind==="field"&&T.points?.length).map(T=>Ct(T,u,2048)).filter(Boolean).map(({rings:T})=>({rings:T,box:fi(T)}));for(const T of[...B,...(e.land||[]).filter(oe=>oe.kind!=="park"),..._]){if(s&&T.kind==="beach"||!Object.hasOwn(vs,T.kind)||!T.points?.length)continue;const oe=Ct(T,u,2048);if(!oe)continue;const G=T.kind==="water"&&T.ocean===!0;let ke=wu(oe,G?"ocean":T.kind,i,a);if(G&&b.push(T),c&&T.kind==="wood"&&e.coverGrid?.some(Be=>T.points.every(([Fe,Pe])=>Fe>=Be.west-.01&&Fe<=Be.east+.01&&Pe>=Be.south-.01&&Pe<=Be.north+.01))){ke.length&&A.push(T);continue}if(T.kind==="wood"&&O.length&&(ke=ke.flatMap(Be=>yu(Be,O))),!ke.length)continue;const xe=T.kind==="water",Ue=new Re(T.jimok==="답"?9672540:T.jimok==="과"?9279574:vs[T.kind]),we=xu[T.kind]+(T.kind==="field"&&T.jimok?.003:0),Ae=T.kind==="field"?T.rowNormal??zs(T.points):null;for(const{rings:Be,faces:Fe}of ke){if(xe&&T.channel){gu(Be,Fe,we,S,y,w);continue}const Pe=Be.flat();for(const[$e,N,ee]of Fe)for(const fe of[$e,ee,N]){const[E,W]=Pe[fe];if(G){m.push(E,we,W),v.push(n[0]-U*E-P*W,n[1]+P*E-U*W);continue}if(T.kind==="beach"){g.push(E,we,W),p.push(Ue.r,Ue.g,Ue.b);continue}if(!xe){const $=n[0]-U*E-P*W,H=n[1]+P*E-U*W;d.push($,H,T.kind==="estate"?-1:Ae?T.jimok==="답"?3:T.jimok==="과"?4:2:T.kind==="wood"?1:0),h.push(Ae?$*Ae[0]+H*Ae[1]:0)}(xe?k:x).push(E,we,W),(xe?z:M).push(Ue.r,Ue.g,Ue.b)}}(T.kind==="wood"||T.kind==="park"||T.kind==="estate")&&A.push(T)}for(const T of f)A.push(T);const L=()=>{io(o,"지도 녹지",x,M,.96);const T=o.getObjectByName("지도 녹지");return T&&T.geometry.setAttribute("cover",new tt(d,3)),T&&T.geometry.setAttribute("rowPhase",new tt(h,1)),ei(o,T)};if(io(o,"지도 수면",k,z,.34),io(o,"지도 수로",S,y,.56),S.length&&vu(o.children.at(-1),w),g.length){io(o,"지도 해변",g,p,1);const T=o.children.at(-1).material;T.onBeforeCompile=oe=>{oe.vertexShader=`varying vec2 sandPoint;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),oe.fragmentShader=`varying vec2 sandPoint;
`+oe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const T=new At;T.setAttribute("position",new tt(m,3)),T.setAttribute("uv",new tt(v,2));const oe=new gt(T,nr(o,b,s));oe.name="지도 바다 · 해안선",oe.userData.siteBackdrop=oe.userData.__noGtao=!0,o.add(oe)}if(!A.length)return L(),o;const R=new Set,V=ia(),Y=ia(),X=e.full||e,se=t.map(T=>({points:[T.a,T.b],radius:T.width/2})),ce=(e.buildings||[]).filter(T=>T.residential&&T.sign&&T.height>=18),ue=[...X.buildings||[],...e.extra||[]],me=(X.land||[]).filter(T=>T.points?.length),ye=[...new Set([...me,...e.land||[]])].filter(T=>T.kind==="field"&&T.points?.length);let le=0;const je=!!(c||f.length),re=je?220:96;let q=A.filter(T=>T.kind==="wood").length;for(const T of A){const oe=T.kind==="estate",G=T.kind==="park",ke=G?48:oe?96:re;let xe=ke;if(T.kind==="wood"&&(xe=R.size+Math.ceil((ke-R.size)/Math.max(1,q)),q--),!(R.size>=xe))for(const{p:Ue,seed:we}of Mu(T,n,je)){if(R.size>=xe)break;const Ae=G?1.68+$t(we+2)*1.2:oe?1.72+$t(we+2)*1.28:1.8+$t(we+2)*1.55;if(oe){if(le>=48)break;if(!ce.some(Pe=>{const $e=qe(Pe,Ue,!0);return $e>16&&$e<361})||me.some(Pe=>so(Ue,Pe,Ae)))continue}if(R.has(we)||!bo(Ue,T.points)||yn(Ue,T.points,Ae)||T.holes?.some(Pe=>bo(Ue,Pe)||yn(Ue,Pe,Ae))||ye.some(Pe=>so(Ue,Pe,Ae))||F.some(Pe=>so(Ue,Pe,Ae))||ue.some(Pe=>so(Ue,Pe,Ae))||se.some(Pe=>yn(Ue,Pe.points,Pe.radius+(oe?Ae:.4),!1))||X.roads?.some(Pe=>yn(Ue,Pe.points,Ae+(Pe.width||5)/2+.5,!1)))continue;const[Be,Fe]=u(Ue);if(!(Math.abs(Be)<i/2+Ae+1&&Math.abs(Fe)<a/2+Ae+1)){if(R.add(we),oe){le++;const[Pe,$e]=Ue,N=(ee,fe)=>{const E=Pe+fe*Ae*Math.cos(ee),W=$e+fe*Ae*Math.sin(ee),[$,H]=u([E,W]);x.push($,Xt-.008,H),M.push(.14,.21,.075),d.push(E,W,-2-fe),h.push(0)};for(let ee=0;ee<10;ee++)N(0,0),N((ee+1)*Math.PI/5,1),N(ee*Math.PI/5,1)}Dl(G||c&&!oe?V:Y,Be,Fe,Ae,we,r*Math.PI/180,T.kind==="wood",l?.(Be,Fe)??0)}}}const ie=L();return ra(o,"공원 조경 · 위치 추정",V,ie),ra(o,"수림 표현 · 위치 추정",Y,ie),o}const Su=.076;function zu(e){let t=0,r=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const s=e[i][0]-e[a][0],l=e[i][1]-e[a][1],c=Math.hypot(s,l);if(c>t){t=c;const o=s<0||s===0&&l<0?-1:1;r=s*o/c,n=l*o/c}}return[r,n]}function da(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,s),i=Math.max(i,s);return[t,r,n,i]}function Cu(e,t,r,n,i){const{rings:a}=e,[s,l,c,o]=da(a[0]),f=[];if(t>0&&r>0&&kn(a[0],t,r,a.slice(1))){const u=t/2+.4,h=r/2+.4;f.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=c||u.t<=l||u.b>=o||f.push(u.rings);for(const u of i)u.r<=s||u.l>=c||u.t<=l||u.b>=o||f.push(u.rings);if(!f.length)return[e];try{return Hn.difference(a,...f).map(([h,...d])=>Ct({points:h,holes:d},g=>g,2048)).filter(Boolean)}catch{return[e]}}const Au=`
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
`;function ju(){const e={value:0},t={value:0},r={value:0},n=new ma({color:4671820,roughness:.95,side:cn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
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
      ${Au}
    `)},n}function Uu({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(v=>Array.isArray(v?.points)&&v.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],l=[];for(const v of s){if(!v?.points?.length||v.size)continue;const b=Ct(v,t,512);if(!b)continue;const[x,M,k,z]=da(b.rings[0]);l.push({rings:b.rings,l:x-.2,b:M-.2,r:k+.2,t:z+.2})}const c=[],o=[],f=[];let u=0,h=0;const d=new Set;for(const v of a.slice(0,64)){const b=Ct(v,t,2048);if(!b)continue;const x=b.rings[0],M=Math.abs(zt(x))/2;if(M<28)continue;const[k,z,S,y]=da(x),w=[Math.round((k+S)*2),Math.round((z+y)*2),Math.round(M/4)].join(":");if(d.has(w))continue;d.add(w);let[C,U]=zu(x),P=-U,A=C,F=1/0,B=-1/0,_=1/0,O=-1/0;for(const[le,je]of x){const re=le*C+je*U,q=le*P+je*A;F=Math.min(F,re),B=Math.max(B,re),_=Math.min(_,q),O=Math.max(O,q)}if(O-_>B-F){[C,U,P,A]=[P,A,-C,-U],F=1/0,B=-1/0,_=1/0,O=-1/0;for(const[le,je]of x){const re=le*C+je*U,q=le*P+je*A;F=Math.min(F,re),B=Math.max(B,re),_=Math.min(_,q),O=Math.max(O,q)}}const L=B-F,R=O-_,V=(F+B)*.5,Y=(_+O)*.5,X=Math.max(0,L*.5-1.05),se=Math.max(0,R*.5-1.05),ce=R>=13.5&&L>=5.5?2:R>=6.2&&L>=5?1:0,ue=ce===2?se:ce===1?-se:0,ye=Cu(b,r,n,l,f).filter(le=>Math.abs(zt(le.rings[0]))/2>=18);if(ye.length){f.push({rings:b.rings,l:k,b:z,r:S,t:y}),u++;for(const le of ye)h+=Math.abs(zt(le.rings[0]))/2;for(const le of ye){const je=le.rings.flat();for(const[re,q,ie]of le.faces)for(const T of[re,ie,q]){const[oe,G]=je[T],ke=oe*C+G*U-V,xe=oe*P+G*A-Y;c.push(oe,Su,G),o.push(ke,xe,X,ue)}}}}if(!c.length)return null;const g=new At;g.setAttribute("position",new tt(c,3)),g.setAttribute("parking",new tt(o,4)),i?xo(g,i):g.computeVertexNormals();const p=ju(),m=new gt(g,p);return m.name="지도 주차장",Object.assign(m.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),m.receiveShadow=!0,m}function Pu({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:l}){const c=Cc({terrain:a,data:e,bearing:t,offset:r,w:n,d:i,connected:s}),o=new An;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const f=t*Math.PI/180,u=Math.cos(f),h=Math.sin(f),d=E=>rn(E,t,r),g=hc(),p=[],m=Yf(l);let v=!1,b=!1;const x=[];function M(){if(m.show(v),b)for(const E of x)E.visible=!1}const k=c?.connected?or(e,a):null,{visual:z,junctions:S}=sa(e),y=new Map,w=fu(z,d,n,i,S,y),C=[],U=Hs(z,d,n,i,r,y,a,C),P=ku({data:z,edges:U,bearing:t,offset:r,w:n,d:i,shore:k,level:c,continuous:!!c?.connected});if(o.add(P),c)for(const E of P.children)(E.name==="지도 녹지"||E.name==="지도 해변"||E.name==="지도 수로")&&xo(E.geometry,c);const A=Uu({data:z,project:d,w:n,d:i,level:c});A&&o.add(A);const F=new Map,B=[],_=new Map;function O(E){return F.has(E)||F.set(E,{pos:[],rgb:[],attr:[]}),F.get(E)}function L(E,W,$,H,j){for(const D of[W,$,H])E.pos.push(D[0],D[1],D[2]),E.attr.push(D[3]||0,D[4]||0,D[5]||0,D[6]||0);for(let D=0;D<3;D++)E.rgb.push(j.r,j.g,j.b)}function R(E,W,$,H,j,D){L(E,W,$,H,D),L(E,H,j,W,D)}let V=$f,Y=0,X=0,se=0,ce=0,ue=0;const me=e.extra?[...e.buildings,...e.extra]:e.buildings,ye=Bf(me,E=>{const W=Ct(E,d);if(!W)return!1;const{rings:$}=W;return!kn($[0],n,i,$.slice(1))||!E.size&&Ba($,n,i)}),le=Ts(e),je=(e.land||[]).filter(E=>E.kind==="field"&&E.points?.length&&["전","답","과"].includes(E.jimok)),re=Fi(me,e.shops),q=Ef(me,je,e.industrialZones,re),ie=_f(e.roads||[],d),T=[],oe=c?.connected?e.distantBuildings:null;let G=0;function ke(E,W){for(let $=0;$<E.length+(W?.length||0);$++){const H=$>=E.length,j=H?W[$-E.length]:E[$];if(!H&&ye.has(j))continue;const D=Ct(j,d);if(!D)continue;const{rings:K,faces:Q}=D;if(kn(K[0],n,i,K.slice(1))){if(j.roofEvidence)continue;if(H||j.size||!Ba(K,n,i)){!H&&!j.size&&se++;continue}}const Z=K[0].reduce(([Ee,_e],[We,Ye])=>[Ee+We,_e+Ye],[0,0]),te=re.get(j),ge=te?.length&&!j.residential&&!j.industrial,ve=j.estimated&&!j.explicitHeight&&!j.registryHeight&&j.floors&&j.height===j.floors*3,he=j.building==="house"?2.8:j.building==="greenhouse"?3.1:j.building==="barn"?3.8:j.building==="religious"?4.2:j.building==="school"?3.6:ge||j.building==="retail"?3.5:3,ae=j.industrial&&j.floors===1&&j.estimated&&!j.registryHeight&&!j.explicitHeight?Math.max(6,j.height):ve?he*j.floors:Math.min(H?650:400,Math.max(2,Number(j.height)||7)),de=O(j.roofEvidence?"aerial-halls":H?"skyline":Math.round(Math.atan2(Z[0],Z[1])*12/Math.PI));let Ce=c?c(Z[0]/K[0].length,Z[1]/K[0].length):0;const ne={mesh:{visible:!0},start:de.pos.length/3,rings:K,H:ae+Ce,base:Ce};(de.parts??=[]).push(ne),!H&&!j.roofEvidence&&_.set(j,ne);const ze=K[0],Le=ze.reduce((Ee,_e,We)=>{const Ye=ze[(We+1)%ze.length];return Math.max(Ee,Math.hypot(_e[0]-Ye[0],_e[1]-Ye[1]))},0),Ke=Math.abs(zt(K[0]))/2,Ze=!!(e?.industrialZones?.length&&j.points?.length&&e.industrialZones.some(Ee=>qe(Ee,j.points[0],!0)===0)),{kind:Qe,seed:et,pitch:Ge,levels:He,ux:J,uy:pe,shell:be,roof:Xe,accent:Ve,design:Te,hall:Ie}=cc(j.points,ae,j);ne.use=ge?De.shop:nl(j,ae,{kind:Qe,levels:He,hall:Ie,district:le,area:Ke,span:Le,inIndustrialZone:Ze,crops:H?null:je});const ct=ne.use===De.barn&&q.has(j);ct&&(ne.use=De.greenhouse);const fn=!!Te||!!j.levels||!!j.sign&&j.residential===!0&&ae>=18,{shell:jn,roof:un}=rc(ne.use,et,be,Xe,fn);ne.use===De.other&&j.official&&j.useGroup==="office"&&!fn&&(ne.wallPaint=12);const Ao=H?null:Lf(K[0],ie);te&&Ao&&!j.industrial&&!j.residential&&T.push({...Ao,project:d,base:Ce,height:ae-.23,levels:He,shops:te,owner:ne});const jt=new Re(jn),Dt=new Re(un),Un=jt.clone().multiplyScalar(.68),Zt=K.flat(),ya=Qe===4||ne.use===De.factory||ne.use===De.warehouse||ne.use===De.barn,Jt=-J*u+pe*h,Qt=-J*h-pe*u,Pn=Ee=>{const[_e,We]=Zt[Ee],Ye=_e-Zt[0][0],ft=We-Zt[0][1];return[_e,ae,We,(Ye*Jt+ft*Qt)/(ya?.72:3.6),(-Ye*Qt+ft*Jt)/5,ya?-2:-1,et]},ui=j.estimated!==!1,hi=[De.house,De.factory,De.warehouse,De.religious,De.greenhouse,De.barn].includes(ne.use),Gt=(ct||j.roof!=="flat")&&(ct||j.industrial||j.building||c?.connected&&(Ie>0||hi))&&!H&&!j.size&&!j.registryHeight&&!j.explicitHeight&&ui&&K.length===1&&(He<=2||ne.use===De.religious&&He<=3)&&ri(Zt,ne.use,ae,ct),wa=Gt&&ne.use===De.greenhouse&&He===1&&(ct||!j.roof);if(wa){if(c){const _e=(We,Ye)=>-c(We,Ye);_e.connected=c.connected;for(let We=0;We<Zt.length;We++)Ce=Math.max(Ce,-Ya(_e,...Zt.at(We-1),...Zt[We]));ne.base=Ce,ne.H=Ce+ae}const Ee=[0,1,2,3].map(_e=>Pn((_e+Gt.i)%4));Rf(Ee,Gt.rise,(..._e)=>R(de,..._e,Dt),_e=>{ne.H+=Gt.rise,ne.roof={block:j,end:de.pos.length/3,original:Dt};for(const We of _e)L(de,...We.map(Ye=>Ye.slice(0,3)),jt)})}else if(Gt){const[Ee,_e,We,Ye]=[0,1,2,3].map(nt=>Pn((nt+Gt.i)%4)),ft=(nt,Ht)=>nt.map((hn,vt)=>vt===1?ae+Gt.rise:(hn+Ht[vt])/2),at=ft(Ee,_e),st=ft(We,Ye);R(de,Ee,at,st,Ye,Dt),R(de,at,_e,We,st,Dt),ne.H+=Gt.rise,ne.roof={block:j,end:de.pos.length/3,original:Dt};const Ne=nt=>nt.slice(0,3);L(de,Ne(Ee),Ne(_e),Ne(at),jt),L(de,Ne(We),Ne(Ye),Ne(st),jt)}else{for(const[Ee,_e,We]of Q)L(de,Pn(Ee),Pn(We),Pn(_e),Dt);!H&&!j.size&&(ne.roof={block:j,end:de.pos.length/3,original:Dt})}const qn=!H&&j.residential&&ae>=18&&K.length===1&&V>0&&Jf({ring:K[0],H:ae,U:Jt,V:Qt,shell:jt,roof:Dt,quad:(...Ee)=>R(de,...Ee),budget:V});if(qn&&(V-=qn.quads),!H)for(const Ee of K)p.push({pts:Ee,H:ae,owner:ne});const di=!H&&j.sign?ql(K[0],Jt,Qt):null;for(const Ee of K)for(let _e=0,We=Ee.length-1;_e<Ee.length;We=_e++){const[Ye,ft]=Ee[We],[at,st]=[Ee[_e][0]-Ye,Ee[_e][1]-ft],Ne=Math.hypot(at,st);if(Ne<1e-6)continue;const nt=Ee===K[0]&&_e===Ao?.i,Ht=ne.use===De.factory||ne.use===De.warehouse||ne.use===De.barn,hn=ie.length||!Ie?nt:Ee===K[0]&&at*Jt+st*Qt<-.8*Ie,vt=(j.industrial===!0||["factory","warehouse","barn"].includes(j.building)||(Ze||le==="industrial")&&!j.residential&&Ne>=9)&&!j.holes?.length,Ft=(ae-.23)/Math.max(1,He),xt=Ht&&hn&&!H&&Ne>=6&&ae>=3&&(He===1&&Ie>0||vt&&He<=2&&Ft>=2.7),Ut=Ht?4.6:ne.use===De.greenhouse?3.2:ne.use===De.shop?3.3:ne.use===De.religious?3.8:3.55,en=H?Math.max(1,Math.round(Ne/Ge)):xt?Math.max(Ne>=6?3:1,2*Math.floor(Ne/Ut/2)+1):ne.use===De.house?nt?Math.min(4,Math.max(1,Math.round(Ne/4.2))):Math.max(1,Math.min(2,Math.floor(Ne/6.5))):Math.max(1,Math.round(Ne/(nt?Ut:Ut*1.4))),tn=xt?6+Math.min(.86,4.2/Ft):Qe+.1+.8*((et+(_e+1)*.61803398875)%1),nn=(ut,bt,dn)=>[Ye+ut*at,bt,ft+ut*st,ut*en-(xt||nt&&ne.use===De.shop?Math.floor(en/2):0),bt*He/(H?ae:ae-.23),dn,et],It=(ut,bt,dn,Bn)=>R(de,nn(0,ut,Bn),nn(1,ut,Bn),nn(1,bt,Bn),nn(0,bt,Bn),dn);if(!H&&(j.levels||j.sign&&ae>=18)&&Ee===K[0]){const ut=new Re(Ve??7049602),bt=new Re(10197902),dn=vo(Ne);if(dn<16&&(!j.housingFloors||Math.abs(at*Jt+st*Qt)<Ne*.4)){if(It(0,3,bt,0),It(3,ae-.23,jt,0),di?.has(_e)){const rt=o.children.length;m.add(o,ne,j.sign,Ye,ft,at,st,ae,Te),o.children.length>rt&&x.push(o.children[rt])}const Pt=(rt,wt)=>[Ye+rt*at-st*.04/Ne,wt,ft+rt*st+at*.04/Ne],it=Te?.stripe??.24,yt=ae*(Te?.rise??1)-.23,Rt=(rt,wt,Dn,Bt,pn)=>R(de,Pt(rt,Dn),Pt(wt,Dn),Pt(wt,Bt),Pt(rt,Bt),pn);Rt(.025,it,3,yt,ut),Te&&(Rt(it+.01,it+.027,3,ae-.23,Un),Rt(.86,.98,3,Math.min(.39*ae,15),ut),.13*ae>3&&Rt(it+.027,.86,3,Math.min(.13*ae,5.5),bt))}else if(dn<6)It(0,ae-.23,jt,Ne>=2.1?tn:0);else{const Pt=Math.max(1,Math.round((Ne+1e-9)/12)),it=(yt,Rt,rt,wt)=>[Ye+yt*at-rt*st/Ne,Rt,ft+yt*st+rt*at/Ne,yt*Pt*3,Rt*He/(ae-.23),wt,et];for(let yt=0;yt<Pt;yt++){const Rt=yt/Pt,rt=(yt+1/3)/Pt,wt=(yt+1)/Pt,Dn=(Bt,pn,Ma,ka,pi,Xn)=>R(de,it(Bt,Ma,pn,Xn),it(ka,Ma,pn,Xn),it(ka,ae-.23,pn,Xn),it(Bt,ae-.23,pn,Xn),pi);Dn(Rt,0,0,rt,ut,tn),Dn(rt,.57,0,wt,jt,tn);for(const Bt of[rt,wt])R(de,it(Bt,0,0,0),it(Bt,0,.57,0),it(Bt,ae-.23,.57,0),it(Bt,ae-.23,0,0),Un);R(de,it(rt,ae-.23,0,0),it(wt,ae-.23,0,0),it(wt,ae-.23,.57,0),it(rt,ae-.23,.57,0),Dt)}}}else{const ut=j.residential&&ae>=18&&vo(Ne)<=16&&Math.abs(at*Jt+st*Qt)<.2*Ne,bt=!H&&!ut&&Ne>2&&ae>=2.6&&ae<3.5&&ne.use!==De.other&&(!Ie||ne.use===De.house||ne.use===De.shop||ne.use===De.greenhouse||ne.use===De.barn);bt&&(ne.low??=[]).push(de.pos.length/3),(nt||xt)&&(ne.front??=[]).push(de.pos.length/3),It(0,H?ae:ae-.23,jt,!ut&&Ne>2&&(ae>=3.5||(Ie>0||bt)&&!H)?tn:0)}H||(qn?It(ae-.23,ae+qn.rise,jt,0):It(ae-.23,ae,Un,0))}if(c){for(let Ee=ne.start*3+1;Ee<de.pos.length;Ee+=3)de.pos[Ee]+=Ce;for(const Ee of K)for(let _e=0;_e<Ee.length;_e++){const[We,Ye]=Ee.at(_e-1),[ft,at]=Ee[_e],st=Math.ceil(Math.hypot(ft-We,at-Ye)/(H?16:6));let Ne=We,nt=Ye;for(let Ht=1;Ht<=st;Ht++){const hn=Ht/st,vt=We+(ft-We)*hn,Ft=Ye+(at-Ye)*hn,xt=Ya(c,Ne,nt,vt,Ft)-.2;if(xt<Ce-.2){const Ut=wa?Math.max(xt,Ce-.32):xt;if(R(de,[Ne,Ut,nt],[vt,Ut,Ft],[vt,Ce,Ft],[Ne,Ce,nt],Un),Ut>xt){const en=(tn,nn,It)=>[tn,nn,It,Math.hypot(tn-We,It-Ye),Ut-nn,0,-1];R(de,en(Ne,xt,nt),en(vt,xt,Ft),en(vt,Ut,Ft),en(Ne,Ut,nt),Un)}}Ne=vt,nt=Ft}}}ne.end=de.pos.length/3,!j.roofEvidence&&(H?G++:j.size?X++:Y++)}}ke(me,oe);const xe=O("roads");for(const E of e.roads){const W=Ko(E);let $;for(const H of E.points){const j=d(H);if($&&ko($,j,n/2+W,i/2+W)){E.bridge===!0?ue++:ce++;break}$=j}}for(const E of z.roads){const{paving:W,curb:$,margin:H}=g.startRoad(E,xe.pos.length/3),j=E.points.map(d),D=Ko(E);if(E.bridge===!0){du(j,D,S.get(E),(...Z)=>R(xe,...Z),p,W);continue}const K=Xs(j,D+H);let Q=0;for(let Z=1;Z<j.length;Z++){const[te,ge]=j[Z-1],[ve,he]=j[Z],Se=ve-te,ae=he-ge,de=Math.hypot(Se,ae);if(de<.01)continue;const Ce=(ze,Le,Ke,Ze=0,Qe=0)=>{const et=K[Z-1],Ge=K[Z],He=ae/de,J=-Se/de;return[te+Se*ze+Le*((et?.[0]??He)*(1-ze)+(Ge?.[0]??He)*ze),Ke,ge+ae*ze+Le*((et?.[1]??J)*(1-ze)+(Ge?.[1]??J)*ze),Le,Q+de*ze,Ze,Qe]},ne=E.roadClass==="path"?.106:.12;for(const[ze,Le,Ke]of[[D+H,.087,$],[D,ne,W]]){const Ze=ze===D?D:0;for(const[Qe,et,Ge]of Ze?qs(S.get(E),Q,de):[[0,1,0]])R(xe,Ce(Qe,ze,Le,Ze,Ge),Ce(Qe,-ze,Le,Ze,Ge),Ce(et,-ze,Le,Ze,Ge),Ce(et,ze,Le,Ze,Ge),Ke);for(const Qe of Z===1?[0,1]:[1]){if(K[Z-1+Qe])continue;const et=Ge=>[te+Se*Qe+ze*Math.cos(Ge*Math.PI/6),Le-.009,ge+ae*Qe+ze*Math.sin(Ge*Math.PI/6)];for(let Ge=0;Ge<12;Ge++)L(xe,Ce(Qe,0,Le-.009),et(Ge),et(Ge+1),Ke)}}Q+=de}}for(const{line:E,tris:W}of Sl(z.roads,d)){const{paving:$}=g.startRoad({...E,lanes:1,width:3},xe.pos.length/3);for(const[H,j,D]of W)L(xe,H,j,D,$)}if(w.length){g.startRoad({surface:"asphalt"},xe.pos.length/3);const E=new Re(15329503);for(const[W,$,H,j]of w)R(xe,W,$,H,j,E)}function Ue(){for(const[E,W]of F){if(!W.pos.length)continue;const $=new At;if($.setAttribute("position",new tt(W.pos,3)),$.setAttribute("color",new tt(W.rgb,3)),$.computeVertexNormals(),$.setAttribute("street",new tt(W.attr,4)),E!=="roads"){const j=new Uint8Array(W.pos.length/3);for(const D of W.parts){j.fill(D.wallPaint??D.use,D.start,D.end);for(const K of D.low||[])j.fill(D.use+20,K,K+6);for(const K of D.front||[])j.fill(j[K]+40,K,K+6)}$.setAttribute("facadeUse",new xs(j,1))}E==="roads"&&(g.bindRoads($),c&&xo($,c));const H=new gt($,E==="roads"?g.road:g.wall);H.userData.siteBackdrop=!0,H.userData.__noGtao=!0,H.receiveShadow=!0,o.add(H),W.mesh=H,E==="skyline"&&(H.name="원경 건물"),E!=="roads"&&B.push({mesh:H,parts:W.parts,far:E==="skyline",outside:!1})}F.clear()}Ue();const we=B.length,Ae=p.length,Be=gs(U,d,c);Be&&o.add(Be);const Fe=gs(C,d,c);Fe&&(Fe.visible=!1,Fe.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Fe));const Pe=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],$e=St-Math.max(Math.abs(r[0]),Math.abs(r[1]));let N;const ee=Js(p,P.userData.treeShadows,c);if(ee&&c){const E=ee.mesh.geometry;ee.mesh.geometry=ba(E,c,!0),E.dispose()}ee&&o.add(ee.mesh);const fe=qf(o,T);return{group:o,shore:k,count:Y,distantCount:G,illustrated:X,omitted:se,cutRoads:ce,cutBridges:ue,walls:p,level:c,setAerial(E,W){const $=B.splice(we);for(const{mesh:H}of $)H.removeFromParent(),H.geometry.dispose();if(p.length=Ae,E&&le==="industrial"&&W?.near){const H=Pf(W.near,e,r);H.length&&(ke(H,null),Ue())}o.userData.inferredHalls=B[we]?.parts.length||0,($.length||o.userData.inferredHalls)&&(N=null,ee?.refresh()),If(B,E?W:null),g.setAerial(E),b=E===!0,M()},baseAt:(E,W,$)=>_.get(E)?.base??c?.(W,$)??0,displayed:E=>!!_.get(E)?.mesh?.visible,lighting(E){P.userData.applyWater?.(E),P.userData.applySeason?.(E),A?.material.userData.apply?.(E),Be?.material.userData.weather(E.weather),Fe?.material.userData.weather(E.weather),g.apply(E),v=E.night;const W=E.sun;ee?.paint(E.weather,E.night,W?.dir?{dir:[-W.dir[0],W.dir[1],W.dir[2]]}:W,E.season)},update(E,W=!1){Fe&&(Fe.visible=W);const $=n/2-E.position.x,H=E.position.z-i/2,j=E.position.y;if(!N||N.x!==$||N.z!==H||N.h!==j||N.walking!==W){N={x:$,h:j,z:H,walking:W};let D=!1;for(const K of B)if(K.far){const Q=Math.max(Math.hypot($,H),Math.hypot(n,i)/2)>=$e;(Q||K.outside)&&us(K,Pe,$,j,H,W),K.outside=Q}else us(K,Pe,$,j,H,W)&&(D=!0);D&&(fe.sync?.(),ee?.refresh())}M()},dispose(){o.removeFromParent(),ee?.dispose(),P.removeFromParent();for(const E of P.children)E.geometry.dispose(),E.material.dispose();fe();for(const E of o.children)E.geometry.dispose();A?.material.dispose(),Be?.material.dispose(),Fe?.material.dispose(),m.dispose(),g.dispose(),k?.dispose()}}}function Bu(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Ou(e,t,r,n){const{scene:i,camera:a,w:s,d:l}=e;let c,o,f,u,h,d;const g=i.children.find(A=>A.userData.reviewGround),p=g?.geometry?.type==="PlaneGeometry"&&g.rotation.x===-Math.PI/2&&g.material?.isMeshBasicMaterial&&g.geometry.parameters.width>=960&&g.geometry.parameters.height>=960,m=i.children.filter(A=>A.userData.yardStripe),v=new Set,b={value:null},x=[-.55,.64,.53],M=p?gf(e,g,n):null;let k=null,z=null;function S(){if(!(!o?.group.visible||!d))return g?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-l/2)}function y(){k&&a.near===k.near&&(a.near=k.base,a.updateProjectionMatrix()),k=null}function w(){if(y(),!!f){M?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),c?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const A of v)A.visible=!0;v.clear()}}function C(){if(f){if(o){o.group.visible=!0;for(const F of m)F.visible&&(v.add(F),F.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(f);const A=new Map;for(const{pts:F,owner:B}of o.walls||[])A.has(B)||A.set(B,[]),A.get(B).push(F.map(([_,O])=>[s/2-_,l/2+O]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),c.apply({...f,mapped:!!o}),b.value=f.sun?.dir||x,o?.level&&!d&&(d=jc(i,o.level,{...f,w:s,d:l,groundSun:b,grain:c.grain,shore:o.shore})),d){const A=o.level,F=Math.min(220,Math.min(g.geometry.parameters?.width??960,g.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:l/2,radius:F,height(B,_){const O=s/2-B,L=_-l/2,R=F/Math.max(F,Math.hypot(O,L));return A(O*R,L*R)}}}h.apply(f),d?M?.show(f,o,A=>{const F={...f,sun:A};t.siteSun=A?.alt>0?A:null,r(t.siteSun?"현장":"기본"),o.lighting(F),c.relight(),b.value=A?.dir||x}):(M?.dispose(),M?.showVector(f,o)),n()}}function U(A,F=!1){if(F&&Bu(f,A)||!A&&!f)return;if(w(),(!A?.data||f?.data!==A.data||f?.terrain!==A.terrain||f?.bearing!==A.bearing||f?.offset!==A.offset)&&(o?.dispose(),o=null),(!u||!A||f?.terrain!==A.terrain||f?.offset!==A.offset||f?.bearing!==A.bearing||f?.data!==A.data||f?.season!==A.season||f?.weather!==A.weather||f?.night!==A.night)&&(u?.dispose(),u=null),f=t.siteContext=A,!f){M?.dispose(),r("기본");return}try{c??=Cf(e),h??=$i(e),A.data&&!o&&(o=Pu({...A,w:s,d:l,connected:p,wake:n}),i.add(o.group)),A.terrain&&!u&&(u=ar({...A,w:s,d:l,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,r(t.siteSun?"현장":"기본"),C()}catch(_){throw w(),M?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,f=t.siteContext=null,r("기본"),_}}function P(){w(),M?.dispose(),u?.dispose(),u=null,c?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,c=null,f=null}return t.siteContext&&U(t.siteContext),{beforeFrame(A){return z=A,n(),()=>{z===A&&(z=null)}},apply:U,suspend:w,resume:C,dispose:P,active:()=>!!f,clearOrbit(){const A=S();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,F)=>!!o?.group.visible&&Mr(e,t,A,F,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!f))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const F=k&&a.near===k.near?k.base:a.near,B=a.position.y-(S()?.ground??0),_=Math.max(F,Math.min(12,B/32));_!==a.near&&(a.near=_,a.updateProjectionMatrix(),k={base:F,near:_})}else y();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&rr(e.renderer.domElement,a,f.bearing),wr(e,f,o,t.fp?.on||t.fp?.trans),!!c.update()||!!A}}}const ro=(e,t,r)=>Math.max(t,Math.min(r,e));function Du({data:e,bearing:t=180,offset:r=[0,0]},n,i,a){const s=S=>rn(S,t,r),l=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const y=Ki(S,s);if(!y||kn(y[0],n,i,y.slice(1)))continue;const w=Math.sqrt(qe(S,r,!0)),C=ro(S.height||5,2,400);let U=0,P=0;for(const A of y[0])U+=A[0],P+=A[1];l.push({distance:w,height:C,angle:Math.atan2(U,P)})}l.sort((S,y)=>S.distance-y.distance);const c=e.roads.map(S=>Math.sqrt(qe(S,r,!1))).sort((S,y)=>S-y),o=Math.max(n,i),f=l.slice(0,4),u=Math.max(0,...f.map(S=>S.height)),h=f[0]?.distance||0,d=c.length?Math.min(c[0]+9,f.length?2*h+35:1/0):0,g=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(f.at(-1)?.distance||0)+12))));let p=Math.PI-.58,m=-1/0;for(let S=0;S<12;S++){const y=Math.PI-.58+S*Math.PI/6;let w=0;for(const C of f){const U=Math.cos(y-C.angle);w+=(U>.65?-3:-U)/(1+C.distance/50)}w>m&&(m=w,p=y)}const v=Mo({data:e,bearing:t,offset:r},n,i).filter(S=>S.kind!=="road"&&S.distance<100),b=v.filter((S,y)=>v.findIndex(w=>w.name===S.name)===y).slice(0,3);let x=g;if(b.length){let S=0,y=0;for(const w of b){const C=w.height>20?1.85:1;S+=C*w.x/w.distance,y+=C*w.z/w.distance,x=Math.max(x,Math.min(105,w.distance+12+w.height*.25))}Math.hypot(S,y)>.45&&(p=Math.atan2(-S,-y))}const M=b.length&&e.extra?.length?1.06:ro(.84+u*.002,.84,1.04),k=a>=1.8,z=Math.max(x*2/ro(a,.42,1.22),Math.hypot(n,i)*(k?1.85:1.55)/ro(a,.42,1));return{rx:M,ry:p,span:z,vx9:k?-.15:0,vy9:k?.087:0}}function Gu(e,t,r,n,i){if(!e?.data)return!1;const{rx:a,ry:s,span:l,vx9:c,vy9:o}=Du(e,t,r,n.aspect),f={rx:a,ry:-s,zoom:.88,dk9:1,vx9:c,vy9:o};if(!i(f))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...f,dk9:Math.max(1.5,l/h)})}export{Wu as Controls,Gu as moveOverview,Ou as siteView};
