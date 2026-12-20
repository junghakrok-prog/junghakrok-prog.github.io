const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as Se,bT as rn,j as F,cD as Yo,cG as gi,e as vi,r as xi,_ as bi}from"./index-Bkhupj--.js";import{bM as yi,bN as Yn,bO as wi,bP as Po,bQ as Mi,bR as ki,bS as bs,bT as ys,bU as Ca,bV as Si,bW as zi,bX as Ci,bY as Ai,bZ as ji,b_ as ws,b$ as Aa,c0 as Ui,c1 as ja,c2 as Pi,c3 as Bi,c4 as Ii,c5 as Di,c6 as Fi,c7 as ma,c8 as Ve,c9 as $o,ca as zt,cb as Jt,cc as fo,cd as Ri,ce as Ua,cf as Sn,cg as Mo,ch as Pa,ci as Ei,cj as Li}from"./usePreviewWarm-Q-BTk-2w.js";import{V as ot,al as _i,I as Ko,D as Cn,y as fn,L as Gt,B as At,F as Qe,ay as ln,x as un,M as vt,f as Ee,az as Ms,m as ko,t as ga,r as zn,s as va,J as An,aA as ks,X as Zo,aw as Ss,ao as yn,ap as xa,R as On,aB as zs,ah as jn,b as Wt,O as Ni,o as Vi,aC as Bo,aD as Io,aE as Ti,W as Cs,w as Ba,k as Wi,aF as Oi,S as Gn,a9 as As,n as So,ar as Tn,aG as Gi,aH as Ia,C as Hi,aI as qi,T as Xi,a5 as js,aJ as Yi,a2 as $i,aK as Ki}from"./vendor-three-Bqw9Q3Fk.js";import{n as zo,f as Zi,s as Dn,l as Da,a as Us,t as gt,b as Zt,c as Ps,i as Hn,d as Ji}from"./siteSources-retry-Cx7na8uW.js";import{l as Do,a as Qi,b as er,s as Ct,h as Bs,c as tr,d as nr,e as or,f as ar,g as sr,m as ir,t as rr}from"./siteEnvironment-retry-BcVYF97m.js";import{b as Fa}from"./siteLocator-retry-0fNg5OWx.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-gtl0elF0.js";function lr(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*r,a*t-i*r)*180/Math.PI}const uo=new WeakMap;function Is(e,t){e.style.setProperty("--north",t+"deg")}function cr(e,t){const r=uo.get(e)||{};return r.node=t,uo.set(e,r),r.angle!=null&&Is(t,r.angle),()=>{r.node===t&&(r.node=null)}}function fr(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(lr(r,n[0],n[2])*10)/10;let a=uo.get(e);a||uo.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&Is(a.node,i))}const kn=new WeakMap,ht=new ot,ur=135;function hr(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function dr(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function pr(e){const t=kn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Ra(e){const t=kn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function mr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};kn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let p=n.visibleRects.length-1;p>=0;p--){const g=n.visibleRects[p];if(g.kind!=="road"&&u>=g.left-6&&u<=g.right+6&&h>=g.top-6&&h<=g.bottom+6)return g.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},c=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const p=s(u.clientX,u.clientY);p?(a(n.expanded===p?null:p),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},l=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",c,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",c,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",l,!0)),kn.get(e)===n&&kn.delete(e)}}function gr(e,t,r,n,i=16){const a=new Set,s=[];for(const f of e){const{name:c,half:o}=f;let{x:l,y:u}=f;const h=f.boxH??30,p=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),g=c.replace(/\s+/gu,"").toLowerCase();if(!a.has(g)){if(f.expanded){if(l<-24||l>t+24||u<4||u>r+24)continue;const d=Math.min(o+6,t/2),m=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),r-6);l=Math.max(d,Math.min(m,l)),u=Math.max(x,Math.min(r-6,u))}else if(l<o+5||l>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([d,m,x,b])=>l+o>d&&l-o<x&&u>m&&u-h<b))continue;if(!s.some(d=>Math.abs(l-d.x)<o+d.half+6&&Math.abs(u-d.y)<Math.max(p,d.gapY??34))&&(s.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(g),s.length>=i))break}}return s}function vr([e,t,r],[n,i,a],s){const f=n-e,c=a-r;if(i<.75*Math.hypot(f,c))return!0;for(const{pts:o,H:l,owner:u}of s){const h=u?.H??l;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[p,g]=o.at(-1);for(const[d,m]of o){const x=d-p,b=m-g,v=f*b-c*x;if(Math.abs(v)>1e-8){const y=((p-e)*b-(g-r)*x)/v;if(y>0&&y<1&&t+y*(i-t)<h){const w=((p-e)*c-(g-r)*f)/v;if(w>=0&&w<=1)return!0}}p=d,g=m}}return!1}function xr(e,t,r){const[n,i,a,s]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,s+4]}function br(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[c,o]=e[a];f>r!=o>r&&t<(c-s)*(r-f)/(o-f)+s&&(n=!n)}return n}const Ea=new WeakMap;function yr(e){let t=Ea.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);Ea.set(e,t)}return t}function wr([e,t,r],[n,i,a],s,f=2.5){const c=n-e,o=a-r,l=Math.hypot(c,o);if(l<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),p=Math.min(r,a),g=Math.max(r,a);for(const d of s||[]){const{pts:m,H:x,owner:b}=d,[v,y,w,z]=yr(d);if(w<u||v>h||z<p||y>g)continue;const S=b?.H??x;if(S<=Math.min(t,i)||b?.mesh?.visible===!1||br(m,e,r))continue;let[M,k]=m.at(-1);for(const[C,U]of m){const P=C-M,A=U-k,I=c*A-o*P;if(Math.abs(I)>1e-8){const B=((M-e)*A-(k-r)*P)/I;if(B*l>f&&B<.98&&t+B*(i-t)<S){const _=((M-e)*o-(k-r)*c)/I;if(_>=0&&_<=1)return!0}}M=C,k=U}}return!1}function Mr([e,t,r],[n,i,a],s,f,c){let o=.01,l=.99;const u=[[e,n,0,s],[t,i,0,f],[r,a,0,c]];for(const[h,p,g,d]of u){const m=p-h;if(Math.abs(m)<1e-8){if(h<=g||h>=d)return!1;continue}let x=(g-h)/m,b=(d-h)/m;if(x>b&&([x,b]=[b,x]),o=Math.max(o,x),l=Math.min(l,b),o>=l)return!1}return!0}function kr(e,t,r,n,i,a,s){let f=1/0,c=1/0,o=-1/0,l=-1/0,u=0;for(const y of[0,t])for(const w of[0,n])for(const z of[0,r]){if(ht.set(y,w,z).project(e),ht.z<-1||ht.z>1)continue;u++;const S=(ht.x+1)*i/2,M=(1-ht.y)*a/2;f=Math.min(f,S),o=Math.max(o,S),c=Math.min(c,M),l=Math.max(l,M)}ht.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(ht.x+1)*i/2,p=(1-ht.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,p-22/s,h+24/s,p+20/s];const g=i*.46,d=a*.44,m=Math.min(g,Math.max(44/s,o-f+14/s)),x=Math.min(d,Math.max(40/s,l-c+12/s)),b=(f+o)/2,v=(c+l)/2;return[b-m/2,v-x/2,b+m/2,v+x/2]}function Sr({renderer:e,camera:t,w:r,d:n,h:i,scene:a},s,f,c){const o=e.domElement,l=kn.get(o);if(!l)return;const{host:u}=l,h=!!c;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const p=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(l.expanded||"");if(l.signature===p&&l.layout===f&&l.width===o.width&&l.height===o.height)return;l.layout!==f&&(l.places=zo(s,r,n),l.nodeSizes.clear()),(l.width!==o.width||l.height!==o.height)&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:p,width:o.width,height:o.height});const d=u.clientWidth,m=u.clientHeight;if(!(d>0&&m>0))return;const x=u.getBoundingClientRect(),b=!!globalThis.__rot90,v=x[b?"height":"width"]/d||1,y=[...u.children],w=new Map;for(const R of y){const V=R.dataset?.place;V&&w.set(V,R)}const z=[],S=a?.userData?.__neoBounds?.topH||i||5;h||z.push(kr(t,r,n,S,d,m,v));const M=u.parentElement?.querySelector?.(".ns-stamp");M&&M.offsetWidth>0&&z.push([M.offsetLeft-6,M.offsetTop-5,M.offsetLeft+M.offsetWidth+6,m]),z.push([0,0,d,Math.min(m*.12,46/v)],[0,m-42/v,d,m]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const R=[],K=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],Y=(x.width||d)*.85,ae=(x.height||m)*.85,ie=new Set,ce=me=>{if(!me||ie.has(me)||me===u||me===o||me===M||me.contains?.(u)||me.contains?.(o))return;ie.add(me);const ye=me.getBoundingClientRect?.();ye&&ye.width>0&&ye.height>0&&(ye.width<Y||ye.height<ae)&&R.push(xr(x,ye,b))};for(const me of K)ce(me);for(const me of[o?.parentElement,o?.parentElement?.parentElement])for(const ye of me?.children||[]){const re=ye.getBoundingClientRect?.();re&&re.width>0&&re.height>0&&re.width<(x.width||d)*.55&&re.height<(x.height||m)*.35&&ce(ye)}l.blockedCache=R,l.blockedAt=k}const C=[...z.map(R=>R.map(V=>V*v)),...l.blockedCache],U=[r/2-t.position.x,t.position.y,t.position.z-n/2],P=[t.position.x,t.position.y,t.position.z],A=l.expanded?[...l.places.filter(R=>R.name===l.expanded),...l.places.filter(R=>R.name!==l.expanded)]:l.places,I=[];for(const R of A){if(h&&R.kind==="road")continue;const V=f.baseAt?.(R.block,R.x,R.z)??0;if(R.kind==="road"&&vr([R.x,V+1,R.z],U,f.walls)||R.block&&!f.displayed(R.block))continue;const K=w.get(R.name);if(!K)continue;let Y=l.nodeSizes.get(K);Y||(Y={w:K.offsetWidth||64,h:K.offsetHeight||26},l.nodeSizes.set(K,Y));const ae=l.expanded===R.name,ie=h?[Math.min(Math.max(R.height*.45,3.8),8.5),Math.max(3.6,R.height+1)]:R.height>14?[R.height+1.2,R.height*.55,R.height*.25]:[R.height>0?R.height+(R.kind==="park"?4:1.2):R.kind==="park"?4:R.kind==="road"?1:3.5];for(const[ce,me]of[[R.x,R.z],...R.near?[R.near]:[]]){const ye=r/2-ce,re=n/2+me;for(const je of ie){const le=je+V,X=Math.hypot(ye-t.position.x,le-t.position.y,re-t.position.z);if(h&&X>ur||(h||t.position.y<S+6)&&Mr(P,[ye,le,re],r,S,n)||(ht.set(ye,le,re).project(t),ht.z>1||ht.z<-1))continue;const se=(1+ht.x)*d/2,T=(1-ht.y)*m/2;if(!ae&&(se<0||se>d||T<0||T>m)||wr([ce,le,me],U,f.walls,h?2.5:15))continue;const ne=R.kind==="road"?1:hr(X,h,ae),G=Y.w*v*ne/2,ze=Y.h*v*ne;I.push({...R,node:K,x:se*v,y:T*v,half:G,boxH:ze,scaleFactor:ne,camDist:X,expanded:ae})}}}const B=dr(d*v,m*v,h),_=gr(I,d*v,m*v,C,B),O=new Map;for(const R of _)O.set(R.node,R);const E=[];for(const R of y){const V=O.get(R);if(!V){R.style.visibility="hidden";continue}R.style.visibility="visible";const K=Math.round(V.x/v*2)/2,Y=Math.round(V.y/v*2)/2,ae=V.scaleFactor??1;R.style.transform=ae===1?`translate(${K}px,${Y}px) translate(-50%, -100%)`:`translate(${K}px,${Y}px) translate(-50%, -100%) scale(${ae})`;const ie=V.expanded||V.camDist<=140?1:Math.max(.86,Math.round((1-(V.camDist-140)*.14/450)*100)/100);if(R.style.opacity=ie===1?"":String(ie),!b&&Number.isFinite(x.left)&&Number.isFinite(x.top))E.push({name:V.name,kind:V.kind,left:x.left+V.x-V.half,right:x.left+V.x+V.half,top:x.top+V.y-V.boxH,bottom:x.top+V.y});else if(b&&typeof R.getBoundingClientRect=="function"){const ce=R.getBoundingClientRect();E.push({name:V.name,kind:V.kind,left:ce.left,right:ce.right,top:ce.top,bottom:ce.bottom})}}l.visibleRects=E}function zr({camera:e,renderer:t,w:r,d:n,h:i,scene:a,canApproach:s},f,c,o,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:p,height:g}=t.domElement.getBoundingClientRect();if(!(p>0&&g>0))return!1;const d=a.userData.__neoBounds?.topH||i||4,m=new ot;let x=1/0,b=-1/0,v=1/0,y=-1/0;for(const S of[0,r])for(const M of[0,d])for(const k of[0,n]){if(m.set(S,M,k).project(e),!(m.z>=-1&&m.z<=1))return!1;const C=u+p*(1+(l?m.y:m.x))/2,U=h+g*(1+(l?m.x:-m.y))/2;x=Math.min(x,C),b=Math.max(b,C),v=Math.min(v,U),y=Math.max(y,U)}if(b-x>p*.46||y-v>g*.46)return!1;const w=(c-(x+b)/2)/Math.max(22,(b-x)*.55),z=(o-(v+y)/2)/Math.max(22,(y-v)*.55);return w*w+z*z<=1&&s?.(c,o)!==!1}function Cr(e,t,r){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=t();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){s(o);const l=n;if(i(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const c={pointerdown:a,pointermove:s,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,l]of Object.entries(c))e.addEventListener(o,l,{capture:!0,passive:!0});return()=>{i();for(const[o,l]of Object.entries(c))e.removeEventListener(o,l,!0)}}const Ar={spring:"04",summer:"07",autumn:"10",winter:"01"},jr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function vn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:f}=e,c=i==="now"?r.slice(0,10):r.slice(0,5)+Ar[i]+"-15",o=a==="now"?r.slice(11,16):a,l=h=>yi({...n,date:c,time:h,bearing:s});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?jr(+c.slice(5,7)):i,weather:f?.weather||e.weather}}function Ur(e,t,r,n=globalThis){let i=!1,a,s,f;const c=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=r=a=s=f=null)},o=l=>{if(i)return;const u=r;c(),u(l)};return e.then(l=>{if(i)return;const u=t();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);f=l,l.detail.then(h=>{i||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),c}const Pr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Br(e,t,r,n,i){const a=e[t-1],s=e[t];let f=a[0]+r*(s[0]-a[0]),c=a[1]+r*(s[1]-a[1]),o=0;for(let l=i>0?t:t-1;l>=0&&l<e.length&&o<n;l+=i){const[u,h]=e[l],p=Math.hypot(u-f,h-c);if(!p)continue;const g=Math.min(n-o,p);f+=(u-f)*g/p,c+=(h-c)*g/p,o+=g}return{x:f,y:c,length:o}}function Ir({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=g=>Br(e.points,t,r/n,50,g),s=a(-1),f=a(1),c=s.length+f.length,o=f.x-s.x,l=f.y-s.y;if(c+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,l)<.9*c)return;const u=i.elevation(f.x,f.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,c*.035))return;const h=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function Dr(e,t,r){const n=Zi(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",Pr[i.surface],i.lanes&&i.lanes+"차로",a,Ir(n,r)].filter(Boolean).join(" · ")}const Fr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},ho={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},pt=[0,0];function po(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Rr({shown:e,children:t,overlap:r,canvas:n}){const[i,a]=Se.useState(!1);Se.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=Se.useRef(null);rn.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),l=o.parentElement,h=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!h)return;const p=()=>{const d=l.getBoundingClientRect(),m=h.getBoundingClientRect().top;if(!d.height)return;const x=(d.bottom-m+8)*l.offsetHeight/d.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},g=new ResizeObserver(p);return g.observe(l),g.observe(h),p(),()=>g.disconnect()},[n]),Se.useEffect(()=>{const o=s.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),Se.useEffect(()=>{function o(l){const u=s.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsx("div",{className:"ns-origin",children:F.jsxs("details",{ref:s,className:r?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":c,title:c,children:"ⓘ"}),F.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&F.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+ho[e.forecast.weather]:ho[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(ws,{}),e.osm&&!f&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),po(f,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Er({canvas:e,action:t,onPress:r}){const n=Se.useRef(null),[i,a]=Se.useState(null);return rn.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const c=new MutationObserver(f);return c.observe(s,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),rn.useLayoutEffect(()=>i?cr(e,n.current):void 0,[e,i]),i&&Yo.createPortal(F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:r,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>F.jsx("b",{style:{"--turn":f*90+"deg"},children:F.jsx("i",{children:s})},s)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function Lr({category:e}){switch(e){case"station":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),F.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),F.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return F.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[F.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),F.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return F.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:F.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function _r({canvas:e,state:t,dimensions:r,onWake:n}){const i=Se.useRef(null),[a,s]=Se.useState(null),f=a?.data===t?.data?a?.name:null,c=Se.useRef(t?.data),o=Se.useRef(n);rn.useLayoutEffect(()=>{c.current=t?.data,o.current=n}),rn.useLayoutEffect(()=>mr(e,i.current,{onExpand:h=>s(h?{data:c.current,name:h}:null)}),[e]),vi(!!f,()=>{Ra(e),s(null)},{esc:!0}),rn.useLayoutEffect(()=>{f||Ra(e),pr(e),o.current?.()},[e,f,t,r]);const l=Se.useMemo(()=>zo(t,...r),[t,r]),u=Se.useMemo(()=>l.filter((h,p)=>l.findIndex(g=>g.name===h.name)===p),[l]);return F.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const p=h.kind==="road",g=!p&&f===h.name;return F.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":g?"true":void 0,children:p?h.name:F.jsxs(F.Fragment,{children:[F.jsx(Lr,{category:h.category}),F.jsx("em",{className:"ns-place-name",children:g?h.name:h.shortName||h.name}),g?F.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?F.jsx("small",{children:h.range}):null]})},h.name)})})}function Nr({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:a}){const[s,f]=i,c=Se.useMemo(()=>bs(e,n,t,s,f),[e,n,t,s,f]),o=Se.useMemo(()=>ys(e,a,t),[e,a,t]),l=Di(e),u=e.roads.filter(b=>b.bridge),[h,p]=Se.useState(null),g=Fi(e,n,t,s,f),d=b=>b.map(([v,y])=>v+","+-y).join(" "),m=Se.useRef(null),x=b=>{const v=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.current.getScreenCTM().inverse()),y=[Math.round(v.x),-Math.round(v.y)];if(ma(e,y))return p(e);p(null),r(y)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:m,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:b,east:v,north:y,south:w},z)=>F.jsx("rect",{x:b,y:-y,width:v-b,height:y-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,v)=>F.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+d(y)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),e.roads.map((b,v)=>!b.bridge&&F.jsx("polyline",{points:d(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),u.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,v)=>F.jsx("polyline",{points:d(b.points),strokeWidth:b.width+1.8,stroke:Fa.edge},"edge"+v)),u.map((b,v)=>F.jsx("polyline",{"data-bridge":"",points:d(b.points),strokeWidth:b.width,stroke:Fa.deck},"deck"+v))]}),e.buildings.map((b,v)=>F.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+d(y)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[F.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:po(!0,!1)})]}),(c.building||c.road||c.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",g?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{p(null),r(pt)},children:"중심 복원"})]})]})}function Zu({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:a,active:s,hidden:f,close:c,clearRef:o,onLight:l,photoMode:u}){const[h,p]=Se.useState(""),[g,d]=Se.useState([]),[m,x]=Se.useState(Yn),b=!!m.city&&!h.trim(),v=g.length>0&&!g[0].regional&&(g[0].verifyOnMap||g[0].lot),y=Se.useRef(null);Se.useEffect(()=>()=>y.current?.abort(),[s,n]);const[w,z]=Se.useState(null),[S,M]=Se.useState(null),[k,C]=Se.useState(pt),[U,P]=Se.useState(null),A=Se.useMemo(()=>wi(S,k),[S,k]),[I,B]=Se.useState("now"),[_,O]=Se.useState("now"),[E,R]=Se.useState("clear"),[V,K]=Se.useState(null),[Y,ae]=Se.useState(!0),ie=Se.useMemo(()=>Dn(A,k,V),[A,k,V]),ce=ie??V??180,me=Se.useMemo(()=>Dr(A,k,w),[A,k,w]),[ye,re]=Se.useState(null),[je,le]=Se.useState(""),[X,se]=Se.useState(""),[T,ne]=Se.useState(null),[G,ze]=Se.useState(null),[ve,Pe]=Se.useState(null),ke=Se.useRef(null),Ce=Se.useRef(null),Be=Se.useRef(null),[Ie,Ue]=Se.useState(!1);rn.useImperativeHandle(t,()=>q);function Ze($,pe=G){const xe=$.read();$.overview(pe)&&(Be.current||(Be.current=xe),Ue(!0))}function Ge($){return!Be.current||!$?.move(Be.current)?!1:(Be.current=null,Ue(!1),!0)}Se.useEffect(()=>{if(!(!Ie||f||u||!G?.data))return Cr(window,()=>a.current?.review,Ge)},[a,Ie,f,u,G?.data]);const L=()=>a.current?.review,te=Po.address||!!n,N=()=>{y.current?.abort(),ke.current?.abort(),ke.current=null,se("")};function Z(){Ge(L()),N(),ze(null),Pe(null),L()?.site.apply(null)}Se.useEffect(()=>{if(!G?.data)return;const $=a.current?.review?.element;if(!$)return;const pe=()=>{const xe=a.current?.review;xe?.element===$&&Pe(xe.site.summary())};return $.addEventListener("neo-site-layout",pe),pe(),()=>$.removeEventListener("neo-site-layout",pe)},[a,G?.data]),Se.useEffect(()=>{o.current=Z}),Se.useEffect(()=>{u&&Ge(a.current?.review)},[a,u]),Se.useEffect(()=>()=>{o.current=null,ke.current?.abort()},[o]);function H($){W(),p($),y.current=Ui($,m,n,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&d(pe)})}function W(){Z(),K(null),P(null),d([]),M(null),z(null),C(pt),re(null),le("")}function j($){W(),P($),m.province||p($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6))}async function D($,pe){N();const xe=new AbortController;ke.current=xe,se($),le("");try{const Xe=await pe(xe.signal);xe.signal.aborted||Xe()}catch(Xe){xe.signal.aborted||le(Xe instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Xe.message||"지금은 불러올 수 없습니다.")}finally{ke.current===xe&&N()}}async function q($,pe,xe,Xe,Oe,Ye){r?.();const Le={...$,bearing:Dn($.data)??180,season:"now",day:"now",offset:pt,weather:"clear"},lt=await Mi(L,Oe,dn=>dn.site.apply(vn(Le)));if(Oe.aborted||!lt)return;const{pin:It,regional:hn}=Le;(Le.data?.extra?.length||Le.data?.places?.length&&zo(Le,...lt.dimensions).some(dn=>dn.kind!=="road"&&dn.distance<100))&&Ze(lt,Le),Ye&&e?.(Ye),x(xe),K(null),C(pt),p(xe.province?Xe:pe||It.latitude.toFixed(6)+", "+It.longitude.toFixed(6)),P({...It,addressPin:Le.addressPin,regional:hn,osm:Le.osm,officialAddress:Le.officialAddress}),ae(!hn),M(Le.data),z(Le.terrain),re(Le.forecast),ze(Le),Pe(lt.site.summary()),l(lt.light()),le(hn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Le.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Le.data?!Le.detail&&!Le.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ee(){if(W(),x(Yn),p(""),!navigator.geolocation)return le("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");D("위치 확인 중",async()=>{const $=await new Promise((Xe,Oe)=>navigator.geolocation.getCurrentPosition(Xe,()=>Oe(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=ja($.coords.latitude+", "+$.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const xe=Pi(pe,$.coords.accuracy);return()=>{xe.exact?(P(xe),p(pe.latitude+", "+pe.longitude)):d([xe]),le(xe.label+" · 지도에서 위치를 확인해 주세요.")}})}function J($){const pe=$||h;Ce.current?.querySelector('input[type="search"]')?.blur();const xe=!m.province&&ja(pe,{allowCenter:!1});if(xe)return j(xe);W(),D("주소 찾는 중",async Xe=>{const Oe=await Bi(pe,Xe,n,m),[Ye]=Oe;if(Oe.length===1&&!Ye.confirmPlace&&!Ye.regional&&!Ye.missingRoads?.length&&(Ye.source!=="Esri_KR"||Ye.singleBuilding)){const Le=await Do(Ye,Xe,I==="now"&&_==="now"&&E==="clear",!0,!0);return()=>{P(Ye),M(Le.data),ae(!0),z(Le.terrain),re(Le.forecast),oe({...Le,offset:pt,bearing:Dn(Le.data)??180,season:I,day:_,weather:E})}}return()=>{d(Oe),Oe.length?Oe[0].warning&&!(Oe[0].lot&&Oe[0].verifyOnMap)?le(Oe[0].warning):Oe[0].regional&&!b&&le("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):le("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Q($){ne(null),D("현장 이동 중",async pe=>{const xe=await Do($,pe,I==="now"&&_==="now"&&E==="clear",!0,!0);return()=>{P($),ae(!0),C(pt),M(xe.data),z(xe.terrain),re(xe.forecast),x(Yn),d([]),p($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6)),oe({...xe,offset:pt,bearing:V??Dn(xe.data)??180,season:I,day:_,weather:E})}})}function ue(){D("주변 지도 읽는 중",async $=>{const[pe,xe]=await Promise.allSettled([Qi(U,$),er(U,{signal:$})]);if(pe.status==="rejected")throw pe.reason;const Xe=pe.value,Oe=[];return Ii(Xe)?(xe.status==="rejected"&&Oe.push("먼 지형은 불러오지 못했습니다."),()=>{M(Xe),z(xe.value||null),ae(!0),C(pt),k!==pt&&re(null),le(Oe.join(" "))}):()=>le(Xe.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const be=U&&ki(U,k);function he(){Z(),re(null),D("예보 확인 중",async $=>{const pe=await Da(be,{signal:$,accepted:!0});return()=>{re(pe),O("now"),B("now")}})}Se.useEffect(()=>{s||N()},[s]);function ge(){if(!U&&(h.trim()||m.province||g.length)){if(!g.length)return J();const pe=Ce.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(U&&!S&&!ye&&!G)return D("선택한 현장 불러오는 중",async pe=>{const xe=await Do(U,pe,U.regional||I==="now"&&_==="now"&&E==="clear",!1,!0);return()=>{M(xe.data),ae(!U.regional),z(xe.terrain),re(xe.forecast),oe({...xe,osm:xe.osm||U.osm,offset:pt,bearing:Dn(xe.data,pt,V)??V??180,season:I,day:_,weather:E})}});if(ye&&ye.expiresAt<=Date.now())return re(null),le("예보가 만료되었습니다. 다시 조회해 주세요.");const $={officialAddress:U?.officialAddress||U?.source==="Esri_KR",addressPin:Aa(U),regional:!!U?.regional,osm:U?.osm||U?.source==="OpenStreetMap",pin:be||{latitude:36.8,longitude:127},bearing:ce,season:I,day:_,weather:E,data:Y?A:null,terrain:Y?w:null,offset:k,forecast:ye};G?.detail&&$.data&&G.data===$.data&&G.offset===$.offset&&G.pin?.latitude===$.pin.latitude&&G.pin?.longitude===$.pin.longitude&&G.forecast===$.forecast&&G.terrain===$.terrain&&G.season===$.season&&G.day===$.day&&G.weather===$.weather&&($.detail=G.detail),oe($)}function oe($){const pe=L();if(!pe)return le("3D 화면을 준비 중입니다.");try{const xe=vn($);pe.site.apply(xe),$.data&&(!G?.data||Ie&&($.data!==G.data||$.offset!==G.offset||$.bearing!==G.bearing))&&Ze(pe,$),$.data||Ge(pe),ze($),Pe(pe.site.summary()),l(pe.light()),$.detail&&ke.current&&(ke.current=null,se("")),c()}catch{Z(),le("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Se.useEffect(()=>{if(!G?.detail||s)return;let $=!1;const pe=Ur(G.detail,()=>a.current?.review?.site,({forecast:xe,terrain:Xe,data:Oe=G.data,detail:Ye=null})=>{if($||!a.current?.review)return;const Le={...G,detail:Ye,forecast:xe,terrain:Xe,data:Oe};try{a.current.review.site.apply(vn(Le),!0),Oe!==G.data&&(M(Oe),Pe(a.current.review.site.summary())),re(xe),z(Xe),ze(Le),Ye||le(xe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const lt={...G,detail:Ye};a.current.review.site.apply(vn(lt)),ze(lt),le(Ye?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{$=!0,pe()}},[a,G,s]),Se.useEffect(()=>{if(!G)return;const $=new AbortController;let pe=!1;async function xe(){if(!(document.hidden||pe||$.signal.aborted)){pe=!0;try{let Oe=G;if(G.forecast)try{const Ye=await Da(G.pin,{signal:$.signal,accepted:!0});if($.signal.aborted)return;(Ye.time!==G.forecast.time||Ye.expiresAt!==G.forecast.expiresAt)&&(Oe={...G,forecast:Ye},ze(Oe),re(Le=>Le===G.forecast?Ye:Le))}catch{if($.signal.aborted)return;if(re(null),G.data){const Ye={...G,forecast:null};a.current?.review?.site.apply(vn(Ye)),ze(Ye),le("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Ge(a.current?.review),ze(null),a.current?.review?.site.apply(null),le("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Oe.day==="now"||Oe!==G)&&a.current?.review?.site.apply(vn(Oe),!0)}catch{Ge(a.current?.review),ze(null),le("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Xe=setInterval(xe,6e4);return document.addEventListener("visibilitychange",xe),()=>{clearInterval(Xe),$.abort(),document.removeEventListener("visibilitychange",xe)}},[a,G]);const de=($,pe,xe,Xe)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":$,children:Object.entries(pe).map(([Oe,Ye])=>F.jsx("button",{type:"button","aria-pressed":String(xe)===Oe,onClick:()=>Xe(Oe),children:Ye},Oe))}),[Me,we]=L()?.dimensions||[],Fe=Se.useMemo(()=>G?.data?.full&&Me&&we?bs(G.data,G.bearing,G.offset,Me,we):null,[G,Me,we]),De=ve?.cutRoads||Fe?.road,Je=ve?.omitted||Fe?.building,Te=ve?.cutBridges||Fe?.bridge,fe=Te?De?"도로·교량":"교량":"도로",tt=Se.useMemo(()=>ys(G?.data,G?.addressPin,G?.offset),[G]),We=L()?.bounds(),et=!!(G&&U&&!u&&!G.regional&&!f&&!X);return Se.useEffect(()=>(Ca(et?()=>ne([{...G.pin,label:"현재 현장",addressPin:G.addressPin,osm:G.osm,officialAddress:G.officialAddress}]):null),()=>Ca(null)),[et,G]),F.jsxs(F.Fragment,{children:[T&&G&&!f&&F.jsx(Si,{api:a,bearing:G.bearing,points:T,initialIndex:0,onPick:Q,onClose:()=>ne(null)}),G?.data?.places?.length>0&&!u&&We&&L().element.parentElement&&Yo.createPortal(F.jsx(_r,{canvas:L().element,state:G,dimensions:L().dimensions,onWake:()=>L()?.site?.wake?.()}),L().element.parentElement),G&&!f&&We&&L().element.parentElement&&Yo.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":G.bearing,"data-buildings":G.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,We.width-24)+"px"},children:[G.data&&!u&&F.jsx(Er,{canvas:L().element,action:Ie?"내 건물 확대":"주변 조감도",onPress:()=>Ie?Ge(L()):Ze(L())}),F.jsxs(Rr,{canvas:L().element,shown:G,overlap:!!(De||Te||Je),children:[G.data?.missing||G.data?.truncated||!G.data&&G.emptyMap?F.jsx("span",{className:"ns-risk",children:G.emptyMap?"지도 자료 없음":G.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,De||Te||Je?F.jsx("span",{className:"ns-risk",children:De||Te?fe+" 겹침 가능 · "+(Je?"건물 겹침 가능":Te?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):tt?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),L().element.parentElement),s&&F.jsxs("div",{className:"ns-editor",ref:Ce,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),G?.data&&!u&&F.jsx("button",{type:"button",onClick:()=>{Ie?Ge(L()):Ze(L()),c()},children:Ie?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:ee,children:"내 위치"})]}),F.jsx(zi,{region:m,onChange:$=>{W(),x($),p("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:Ci(m),onKeyDown:$=>{$.key==="Enter"&&!$.nativeEvent.isComposing&&(h.trim()||b)&&!X&&($.preventDefault(),J())},onChange:$=>H($.target.value)}),F.jsx(gi,{label:"주소",disabled:!!X,onText:$=>H(Ai($))},JSON.stringify([m.province,m.city,m.town,X,h])),!v&&F.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!X,onClick:()=>J(),children:b?"지도":te?"검색":"위치 설정"})]}),g.length>0&&F.jsx(ji,{api:a,bearing:V,openMap:b&&g[0]?.regional,points:g,onPick:j,onDirect:Q,editor:!0,onAlternate:$=>{const pe=m.town&&(!/[읍면]$/.test(m.town)||m.village)?$.number:$.address;p(pe),J(pe)}}),(m.province||g[0]?.regional||U?.regional)&&F.jsx(ws,{}),g[0]?.source==="OpenStreetMap"&&po(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:Po.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:$=>{const pe=$.target.files[0];pe&&(W(),i(null),D("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const xe=JSON.parse(await pe.text());if(!Array.isArray(xe)||!xe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(xe),le("주소록 "+xe.length+"건을 열었습니다.")}}))}})]}),U&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!U.regional&&F.jsx("button",{type:"button",disabled:!!X,onClick:ue,children:"주변 지도 보기"}),Po.weather&&F.jsx("button",{type:"button",disabled:!!X,onClick:he,children:"현재 예보 조회"})]})]}),X&&F.jsx("div",{role:"status",children:X}),je&&F.jsx("div",{role:"status",className:"ns-notice",children:je}),S&&F.jsxs(F.Fragment,{children:[Me&&we?F.jsx(Nr,{addressPin:Aa(U),data:A,offset:k,setOffset:$=>{N(),re(null),C($)},bearing:ce,dimensions:[Me,we]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&F.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:Y,onChange:$=>ae($.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",ie!=null&&" · 도로 평행 "+Math.round(ce*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ie!=null&&F.jsx("button",{type:"button","aria-pressed":V==null,onClick:()=>K(null),children:"길 쪽"}),["북향","동향","남향","서향"].map(($,pe)=>F.jsx("button",{type:"button","aria-pressed":(ie==null?ce:V)===pe*90,onClick:()=>K(pe*90),children:$},$))]}),me&&F.jsx("small",{className:"ns-street",children:me}),S&&ie==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",ce,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ce,onChange:$=>K(+$.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),de("계절",{now:"현재",...Fr},I,$=>{B($),re(null)}),de("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},_,O),F.jsx("b",{children:"날씨"}),de("날씨",ho,ye?"":E,$=>{R($),re(null)}),ye&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[ho[ye.weather]," · ",ye.temperature," °C · 풍속 ",ye.wind," m/s"]}),F.jsxs("small",{children:[ye.time.replace("T"," ")," 한국 시각부터 ",ye.periodHours,"시간 예보 · 강수량 ",ye.precipitation,"mm"]}),po(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",U?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Y&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),ve&&G?.data===A&&Y&&G.bearing===ce&&G.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",ve.buildings,"개",ve.illustrated?" · 대장 면적 기반 배치 추정 "+ve.illustrated+"개":""," · 겹친 윤곽 ",ve.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",ve.cutRoads,"곳",ve.cutBridges?" · 교량 "+ve.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{W(),x(Yn),i(null),p(""),O("now"),B("now"),R("clear"),l(L()?.light()),c()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!X,onClick:ge,children:"3D에 적용"})]})]})]})}function Vr(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,f=1/0,c=-1/0;for(const l of i.points){if(!Number.isFinite(l?.[0])||!Number.isFinite(l?.[1])){a=NaN;break}a=Math.min(a,l[0]),s=Math.max(s,l[0]),f=Math.min(f,l[1]),c=Math.max(c,l[1])}if(!(s-a>=6&&c-f>=6&&s-a<=250&&c-f<=250))continue;const o=Math.hypot(Math.max(a-t,t-s,0),Math.max(f-r,r-c,0));o<130&&n.push({dist:o,box:[(a+s)/2,(f+c)/2,(s-a)/2,(c-f)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const Tr=`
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
`;function Wr(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const f of t)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let c=1;c<f.points.length;c++){const[o,l]=f.points[c-1],u=f.points[c][0]-o,h=f.points[c][1]-l,p=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let g=0;g<p;g++){const d=(g+.5)/p,m=Math.floor(o+u*d-r[0]+80),x=Math.floor(r[1]-l-h*d+80);if(m<0||m>=160||x<0||x>=160)continue;const b=4*(160*x+m),v=e[b],y=e[b+1],w=e[b+2];e[b+3]!==255||y<55||y>175||Math.max(v,y,w)-Math.min(v,y,w)>36||n.set(b,[y-v,y-w])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(f=>i.map(c=>c[f]).sort((c,o)=>c-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([f,c])=>Math.abs(f-a)<=7&&Math.abs(c-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Or(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:c}=e;return i.drawImage(e.texture.image,a-r[0]+80,r[1]-s+80,f-a,s-c),Wr(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function Gr(e,t){const r=[];for(const i of e||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const f=s[0]-a[0],c=s[1]-a[1];Math.hypot(f,c)<2||r.push([a[0],a[1],f,c])}const n=([i,a,s,f])=>Math.hypot(i+s/2-t[0],a+f/2-t[1]);return r.sort((i,a)=>n(i)-n(a)).slice(0,8)}function Hr(e,t,r,n){if(!(n>0))return[];const i=e.filter(f=>f.jimok==="과"&&f.points?.length>=3).map(f=>({a:f,d:Ve(f,t,!0)})).filter(f=>f.d<r*r).sort((f,c)=>f.d-c.d),a=[];let s=3200;for(const{a:f}of i){const[c,o]=Us(f.points),l=Math.hypot(c,o),u=c/l,h=o/l,p=([M,k])=>M*u+k*h,g=([M,k])=>k*u-M*h,d=M=>{const k=f.points.map(M),C=Math.min(...k),U=Math.max(...k);return[(C+U)/2,(U-C)/2]},[m,x]=d(p),[b,v]=d(g),y=Math.max(1.3-x,p(t)-m-r),w=Math.min(x-1.3,p(t)-m+r),z=Math.max(1.3-v,g(t)-b-r),S=Math.min(v-1.3,g(t)-b+r);for(let M=Math.ceil(y/5);M<=w/5&&s>0;M++)for(let k=Math.ceil(z/4);k<=S/4&&s>0;k++,s--){const C=[u*(m+M*5)-h*(b+k*4),h*(m+M*5)+u*(b+k*4)],U=Math.hypot(C[0]-t[0],C[1]-t[1]);if(U>r)continue;const P=$o(f.points,C,!0);!P.inside||P.min<1.69||f.holes?.some(A=>{const I=$o(A,C,!0);return I.inside||I.min<1.69})||a.push({p:C,d:U})}if(!s)break}return a.sort((f,c)=>f.d-c.d).slice(0,n*5).map(f=>f.p)}const Ds=14,Tt=34,mo=135,wn=1.24,Fs=e=>e/2+(e<=6?2.1:4.6);function Jo(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Tt)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=Tt-2;s++){const f=s/Tt,c=r(e.en.map((o,l)=>o+(t.en[l]-o)*f),1.14);if(!c||e.top+(t.top-e.top)*f-2.48*f*(1-f)-c.y<5)return}const a=new ot(0,1,0);for(let s=0;s<e.studs.length;s++){const f=e.studs[s],c=t.studs[s];let o=new ot(f[0],e.top,f[2]);for(let l=1;l<=i;l++){const u=l/i,h=new ot(f[0]+(c[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(c[2]-f[2])*u),p=h.clone().sub(o),g=p.length(),d=new _i().setFromUnitVectors(a,p.normalize()),m=h.clone().lerp(o,.5);n.push([m.x,m.y,m.z,.032,g,.032,0,2698545,!1,d]),o=h}}return!0}const Fn=(e,t)=>e[0]-t[0]||e[1]-t[1],Lt=e=>e[0]+","+e[1],qr=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},Xr=Math.tan(Math.PI/8);function Qo(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1],f=n*a+i*s;return f>0&&Math.abs(n*s-i*a)<=f*Xr}const Yr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function ea(e){return Rs(e)}const $r=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Kr(e,t){return!$r.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function Zr(e){if(e.roads.length<2)return e;const t=new Map;if(Rs(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const a=new Set,s=[];for(const f of i){const c=t.get(f);c?a.has(c)||(a.add(c),s.push(c)):s.push(f)}return s}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function Rs(e,t,r){const n=[],i=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of c.points){const h=o.at(-1);(!h||Fn(h,u))&&o.push(u)}if(o.length<2)continue;const l={...c,points:o,sourceRoad:c};n.push(l);for(const u of[0,o.length-1]){const h=Lt(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:l,i:u})}}for(const{points:c}of n)for(let o=1;o<c.length-1;o++)i.delete(Lt(c[o]));if(r&&r.length>e.length){const c=new Set(e);for(const o of r)if(!c.has(o))for(const l of o.points)i.get(Lt(l))?.some(u=>u.row.bridge)&&i.delete(Lt(l))}const a=new Map;for(const c of i.values()){if(c.length!==2)continue;const[o,l]=c;if(o.row===l.row||!Yr(o.row,l.row)||t&&!Kr(o.row,l.row))continue;const u=({row:h,i:p})=>h.points[p?p-1:1];Qo(u(o),o.row.points[o.i],u(l))&&a.set(Lt(o.row.points[o.i]),c)}const s=new Set,f=[];for(const c of n){if(s.has(c))continue;const o=a.has(Lt(c.points[0]));if(o&&a.has(Lt(c.points.at(-1)))||t&&!o&&!a.has(Lt(c.points.at(-1))))continue;const l=[];let u=c,h=o;const p=[];for(;u&&!s.has(u);){s.add(u),l.push(u.sourceRoad);const d=h?u.points.slice().reverse():u.points;for(const x of d){const b=p.at(-1),v=p.at(-2);b&&!Fn(b,x)||(v&&qr(v,b,x)&&Math.hypot(x[0]-v[0],x[1]-v[1])<2e3&&p.pop(),p.push(x))}const m=a.get(Lt(d.at(-1)))?.find(x=>x.row!==u);u=m?.row,h=!!m?.i}Fn(p[0],p.at(-1))>0&&p.reverse();const g={...c.sourceRoad,points:p};if(t){if(l.length>1)for(const d of l)t.set(d,g)}else f.push(g)}if(!t){for(const c of n)s.has(c)||f.push(c.sourceRoad);return f.sort((c,o)=>Fn(c.points[0],o.points[0])||Fn(c.points.at(-1),o.points.at(-1))||c.width-o.width)}}function Jr(e){if(!e.some(i=>i[8]))return new Ko;const t=new Ko(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const a=r.getX(i),s=r.getZ(i),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const c=Math.hypot(a,s);r.setX(i,f*a/c),r.setZ(i,f*s/c),n.getY(i)||n.setXYZ(i,a/c,0,s/c)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function Es(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,a=Math.min(t.half,r.r*.88)*Math.abs(i),s=e.get(r.line)||[];for(const f of[-1,1]){const c=n+f*r.r/i,o=Math.min(1.5,.38*r.r);c<-o||c>t.length+o||s.push({c:t,side:f,at:c,half:a})}s.length&&e.set(r.line,s)}function Qr(e,t,r,n){if(!t?.length)return[];const{a:i,b:a,normalA:s,normalB:f,side:c,width:o}=e,l=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(v,y=l)=>v.map((w,z)=>w-c*(o/2+.15)*y[z]),h=u(i,s),p=u(a,f),[g,d]=r(h),[m,x]=r(p),b=[];for(const v of t){if(v.side!==c)continue;const{c:y,at:w,half:z}=v,S=(m-g)*y.dz-(x-d)*y.dx;if(Math.abs(S)<.76*Math.hypot(m-g,x-d)||Math.abs(S)<.01)continue;const M=((y.x-g)*y.dz-(y.z-d)*y.dx)/S,k=(g-y.x+(m-g)*M)*y.dx+(d-y.z+(x-d)*M)*y.dz;if(Math.abs(k-w)>1.6)continue;const C=M*n,U=z*n/Math.abs(S);if(C+U+1.2<0||C-U-1.2>n)continue;const P=h.map((B,_)=>B+(p[_]-B)*M),A=(p[0]-h[0])/n,I=(p[1]-h[1])/n;b.push({lo:C-U,hi:C+U,point:P,tx:A,tz:I})}return b}function el(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:a,tx:s,tz:f})=>{if(t<=n-1.2||t>=i+1.2)return!1;const c=Math.hypot(s,f);for(let o=1;o<e.points.length;o++){const[l,u]=e.points[o-1],h=e.points[o][0]-l,p=e.points[o][1]-u,g=h*f-p*s;if(!g||Math.abs(g)<.5*c*Math.hypot(h,p))continue;const d=((a[0]-l)*f-(a[1]-u)*s)/g;if(Math.abs(d-Math.max(0,Math.min(1,d)))*Math.hypot(h,p)>1.5)continue;const m=((a[0]-l)*p-(a[1]-u)*h)/g;if(Math.abs(m)<=(i-n)/2)return!0}return!1})}function tl(e,t){const r=[];for(const{lo:i,hi:a}of e)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<t-.001&&r.push(s);function n(i){let a=0;for(const{lo:s,hi:f}of e)a=Math.max(a,1-Math.max(s-i,i-f,0)/1.2);return a}return{rows:r,depth:n}}const Ae=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),nl=new Set(["school","university","kindergarten","college"]),ol=new Set(["civic","government","public","hospital","train_station"]),al=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Ls=new Set(["greenhouse","glasshouse"]),_s=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ns=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Vs=new Set(["retail","supermarket","commercial","office","hotel"]),ta=new Set(["factory","industrial","manufacture"]),na=new Set(["warehouse","hangar","shed"]);function Ts(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(gt(e))/2,span:t}}function ba(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,a=0,s=0,f=e.shops?.length||0,c=0,o=0;for(const h of t){if(h?.size)continue;const p=h?.building,{area:g,span:d}=Ts(h?.points),m=Number(h?.height)||0,x=Number(h?.floors||h?.levels||h?.housingFloors)||0,b=r.length>0&&Array.isArray(h?.points)&&h.points.length>0&&r.some(v=>Ve(v,h.points[0],!0)===0);(m>=16||x>=5)&&c++,h?.industrial===!0||ta.has(p)||na.has(p)||!h?.residential&&(b||!p&&x<=3&&(!m||m<=15)&&(d>=20&&g>=240||(x===1||!x&&m>0&&m<=9.5)&&d>=18&&g>=200))&&h?.industrial!==!1?(n++,i+=g,o+=g):Ls.has(p)||_s.has(p)?(a++,o+=g):Ns.has(p)||h?.residential&&x>0&&x<=3?(s++,o+=g):Vs.has(p)?(f++,o+=g):(h?.residential||p==="apartments")&&(o+=g)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&n>=1||n>=3&&(n>=(s+f)*.35||i>=o*.4)||n>=2&&i>=1400&&f<=3&&c<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&s>=1)&&c<=2&&f<4?"rural":t.length>=3||f>0||c>0?"urban":null}function Ws(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([s,f],[c,o])=>[s+c/n.length,f+o/n.length],[0,0]);if(!r.some(s=>Ve(s,i,!0)===0&&n.every(([f,c])=>Ve(s,[.8*f+.2*i[0],.8*c+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:f}=Ts(n),c=f/s;if(s>=22&&c>=4&&c<=10&&s>=3.5*c&&n.every(([o,l],u)=>{const[h,p]=n[(u+1)%4],[g,d]=n[(u+3)%4];return Math.abs((h-o)*(g-o)+(p-l)*(d-l))<.06*f}))return Ae.greenhouse}return Ae.barn}function sl(e,t,{kind:r,levels:n,hall:i,district:a,area:s=0,span:f=0,inIndustrialZone:c=!1,crops:o}={}){const l=Ae,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return l.apartment;if(Ls.has(u))return l.greenhouse;if(_s.has(u))return l.barn;if(al.has(u))return l.religious;if(nl.has(u))return l.school;if(ol.has(u))return l.civic;if(e.industrial===!0)return na.has(u)?l.warehouse:ta.has(u)?l.factory:i>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(Ns.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Vs.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return l.other;if(e.residential)return n>=5||t>=16?l.apartment:l.house;if(!c&&n===1){const h=Ws(e,t,o);if(h)return h}if(e.industrial!==!1){if(na.has(u))return l.warehouse;if(ta.has(u))return l.factory;if(i>0&&n===1)return i>=32?l.warehouse:l.factory}return e.size?l.other:(c||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||s>=420)&&n===1?l.warehouse:l.factory:a==="rural"?n===1&&f>=17&&s>=150&&e.industrial!==!1?l.warehouse:n<=2&&t<=9?l.house:n<=4?l.shop:l.other:a==="urban"?n<=8&&t<=30?l.shop:l.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?l.shop:l.other}const Os=new Set(["primary","secondary","tertiary"]),Gs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),il=new Set(["asphalt","paved"]),rl=new Set(["driveway","parking_aisle","alley"]),ll=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),go=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_n=e=>e!=null&&!["no","false","0"].includes(String(e));function cl(e){return e.frontage===!1?!1:(Os.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_n(e.bridge)&&!_n(e.tunnel)&&!e.tracktype&&!_n(e.ramp)&&!_n(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Gs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function oa(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function Fo(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?oa(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&oa(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function fl(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(go))continue;let a=0,s=0;for(const[o,l]of i)a+=o,s+=l;const f=Number(n.floors??n.levels??n.housingFloors)||0,c=ll.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/i.length,s/i.length,c])}return t}function ul(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))go(r?.point)&&t.push(r.point);return t}function hl({a:e,dx:t,dy:r,length:n},i,a){let s=0,f=0;for(const[c,o,l]of i){const u=c-e[0],h=o-e[1],p=u*t+h*r;if(p>=-30&&p<=n+30&&Math.abs(t*h-r*u)<=60){if(++s>=3)return!0;l&&f++}}return!!(s>=2&&(f>=1||a.some(([c,o])=>{const l=c-e[0],u=o-e[1],h=l*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*l)<=48})))}function dl({line:e,a:t,dx:r,dy:n,length:i},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||rl.has(e.service)||e.surface&&!il.has(e.surface)||a.length<6)return!1;let f=0,c=0,o=0;for(const[l,u,h]of a){const p=l-t[0],g=u-t[1],d=p*r+g*n,m=Math.abs(r*g-n*p);d>=-25&&d<=i+25&&m<=55&&(f++,h&&o++,d>=-18&&d<=i+18&&m<=36&&c++)}return!!(a.length>=10&&f>=6&&c>=3||f>=4&&c>=2&&(o>=2||s.some(([l,u])=>{const h=l-t[0],p=u-t[1],g=h*r+p*n;return g>=-25&&g<=i+25&&Math.abs(r*p-n*h)<=45})))}function pl(e,t){const{line:r,a:n,dx:i,dy:a,length:s}=e;let f=0,c;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],h=l*i+u*a,p=h+o.length*(o.dx*i+o.dy*a),g=Math.max(0,Math.min(h,p)),d=Math.min(s,Math.max(h,p));if(d<=g)continue;const m=d-g<Math.min(4,.6*s,.6*o.length);if(m&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((g+d)*.5-h)/(p-h),b=i*u-a*l+x*o.length*(i*o.dy-a*o.dx),v=(r.width+o.line.width)*.5;if(Math.abs(b)<v*.55||Math.abs(b)>v+10)continue;const y=b>0?1:2;if(m){const w=c;if(c={q:o,side:y,span:d-g},!w||w.side!==y||w.q.line!==o.line||w.q.index+1!==o.index||w.q.dx*o.dx+w.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||w.span+d-g<s-1e-8)continue}f|=y}return f}function ml(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function gl(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=fl(t),n=ul(e.shops),i=ba(e)==="urban",a=[],s=[];let f=2048;const c=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!cl(u)||!Array.isArray(u.points))continue;const h=Fo(u,1),p=Fo(u,-1),g=h!==null||p!==null;(h||p?c:o).push({line:u,explicit:g})}for(const{line:u,explicit:h}of c.concat(o).slice(0,130)){const p=_n(u.oneway)||u.paintFlow==="one-way";for(let g=1;g<u.points.length&&f>0&&a.length<768;g++,f--){const d=u.points[g-1],m=u.points[g];if(!go(d)||!go(m))continue;const x=m[0]-d[0],b=m[1]-d[1],v=Math.hypot(x,b);v>=.05&&a.push({line:u,explicit:h,oneway:p,index:g,a:d,b:m,dx:x/v,dy:b/v,length:v})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:h,a:p,b:g,dx:d,dy:m,explicit:x}=u,b=h.lanes>=4&&h.width>=10&&(Gs.has(h.surface)||!h.surface&&i),v=Os.has(h.roadClass)&&h.width>=5&&(b||hl(u,r,n)),y=i&&dl(u,r,n);if(!x&&!v&&!y)continue;const w=pl(u,a),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(w&(S>0?1:2)||Fo(h,S)===!1)continue;const M=oa(h,S)??z,k=S*(h.width*.5+M*.5+.15),C=([A,I])=>[A-m*k,I+d*k],U={a:C(p),b:C(g),width:M,owner:h,side:S},P=l.get(S);if(P?.line===h&&ml(P,{...u,edge:U},k),l.set(S,{...u,edge:U}),s.push(U),s.length===384)return s}}return s}const La=e=>Number.isFinite(e)&&Math.abs(e)<=zt+.01,vl=e=>Array.isArray(e)&&e.length===2&&La(e[0])&&La(e[1]),ya=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(vl),Ro=e=>ya(e,3)&&Math.abs(gt(e))>2,Eo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],vo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),aa=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function xl({latitude:e,longitude:t}={}){const r=[[0,-zt],[0,zt],[1,-zt],[1,zt]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(t+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,i)=>r.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function lo(e,t,r,n){const i=vo(t,r);if(i<2)return!1;const a=(r[0]-t[0])/i,s=(r[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,c=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=f(e.a),l=f(e.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=i+1.5&&Math.abs(o-l)>=.96*vo(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=n}function bl(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const f=aa(s.a,s.b,.5);for(const c of r){const o=c.points;if(a-=o.length,a<0)return;if(c.holes?.length||!o.some((h,p)=>{const g=o[(p+1)%o.length];return!n(h,g)&&lo(s,h,g,8)}))continue;const l=Ve(c,f,!0);if(l<.25||l>64)continue;i.every(h=>!ya(h?.points,2)||(a-=h.points.length,a<0)?!1:Ve(h,f,!1)>(Math.sqrt(l)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function yl(e){const t=[],r=xl(e?.origin||{}),n=new Set;let i=1600;function a(o,l,u,h=!1,p,g=!1,d=!1){const m=vo(o,l);if(m<.5||m>i||t.length>=160||r(o,l))return;const x=[o,l].map(b=>b.map(v=>Math.round(v*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),i-=m,t.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(p)&&p>=.4&&p<=6?{height:p}:{},...u==="fence"&&g?{agri:!0}:{},...u==="retaining"&&d?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of Eo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!ya(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],h=o.points[l];if(r(u,h)||t.some(p=>lo(p,u,h,1.6)||lo({a:u,b:h},p.a,p.b,1.6)))continue}if(a(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=Eo(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Ro(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(gt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return bl(e,t,s,r),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let c=5e5;for(const o of Eo(e.estates,20)){if(!Ro(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Ro))continue;const h=u.reduce((g,d)=>g+d.length,l.length),p=g=>(c-=h,c>=0&&Ve(o,g,!0)===0);if(!s.some(g=>g.points.every(p))){if(c<0)break;continue}for(let g=0;g<l.length;g++){const d=l[g],m=l[(g+1)%l.length],x=vo(d,m);if(r(d,m))continue;for(const M of f)!M.residential&&lo(M,d,m,1.5)&&(M.residential=!0);if(x<6||t.length>=160||i<.5)continue;const b=(m[0]-d[0])/x,v=(m[1]-d[1])/x,y=M=>(M[0]-d[0])*b+(M[1]-d[1])*v,w=M=>Math.abs((M[0]-d[0])*v-(M[1]-d[1])*b)<1.5;if(t.some(M=>w(M.a)&&w(M.b)&&Math.min(y(M.a),y(M.b))<x&&Math.max(y(M.a),y(M.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let M=0;M<z&&(a(aa(d,m,M/z+S),aa(d,m,(M+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));M++);}}return t}const wl=new Set(["primary","secondary","tertiary","trunk","minor","service"]),_a=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Na=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Ml(e,t,r,n,i,a){const s=a*a;for(const f of e){const c=f.b[0]-f.a[0],o=f.b[1]-f.a[1],l=Math.hypot(c,o);if(l<.4||Math.abs((c*n+o*i)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*c+(r-f.a[1])*o)/(l*l))),h=f.a[0]+c*u-t,p=f.a[1]+o*u-r;if(h*h+p*p<=s)return!0}return!1}function kl(e,t,r,n,i){for(const a of e){if(a.owner!==t||a.side!==r)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],c=s*s+f*f;if(c<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*f)/c;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function Sl(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!wl.has(f.roadClass)||_a.has(f.highway)||_a.has(f.subclass))continue;const c=Number(f.width);if(!Number.isFinite(c)||c<3.5||c>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=c*.5;for(let l=1;l<f.points.length&&a.length<96&&s>=4;l++){const u=f.points[l-1],h=f.points[l];if(!Na(u)||!Na(h))continue;const p=h[0]-u[0],g=h[1]-u[1],d=Math.hypot(p,g);if(d<3.5)continue;const m=p/d,x=g/d,b=Math.max(1,Math.ceil(d/6));for(const v of[1,-1]){const y=-x*v,w=m*v,z=[];for(let S=0;S<b;S++){const M=S/b,k=(S+1)/b,C=(M+k)*.5,U=u[0]+p*C,P=u[1]+g*C;if(Math.max(Math.abs(U),Math.abs(P))>zt-4)continue;const A=kl(r,f,v,U,P),I=i(U+y*o,P+w*o),B=i(U+y*(o+A+4.5),P+w*(o+A+4.5)),_=i(U+y*(o+A+9),P+w*(o+A+9));if(![I,B,_].every(Number.isFinite))continue;const O=_-I,E=B-I;let R=null,V=0,K=0;if(O>=2&&E>=.65?(R="retaining",V=o+(A>0?A+.42:.52),K=Math.min(4.2,Math.max(2,Math.round(O*10)/10))):O<=-2&&E<=-.65&&A===0&&(R="guardrail",V=o+.36,K=.83),!R)continue;const Y=U+y*V,ae=P+w*V;if(Ml(n,Y,ae,m,x,2.4))continue;const ie=z[z.length-1];ie&&ie.kind===R&&Math.abs(ie.offsetDist-V)<.35&&Math.abs(ie.t1-M)<1e-6?(ie.t1=k,ie.height=Math.max(ie.height,K)):z.push({t0:M,t1:k,kind:R,offsetDist:V,height:K})}for(const S of z){if(a.length>=96||s<4)break;const M=(S.t1-S.t0)*d;if(M<4)continue;const k=Math.min(M,s),C=S.t0+k/d,U=[u[0]+p*S.t0+y*S.offsetDist,u[1]+g*S.t0+w*S.offsetDist],P=[u[0]+p*C+y*S.offsetDist,u[1]+g*C+w*S.offsetDist];s-=k,a.push({a:U,b:P,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function Hs(e,t,r,n,i=[0,0],a,s=null,f=null){const c=gl(e),o=yl(e),l=[],u=s?Sl(e,s,c,o):[];if(!c.length&&!o.length&&!u.length&&!(f&&e.walkFronts?.length))return l;const h=(k,C)=>k&&k[0]*k[0]+k[1]*k[1]>4/3?Math.hypot(...k)*(C/2+.15):0,p=c.reduce((k,C)=>Math.max(k,C.width*.5+.75,h(C.normalA,C.width),h(C.normalB,C.width)),2),g=new Map,d=k=>Math.floor(k/14),m=e.full||e;let x=42e3,b=12e5;function v(k,C,U=!1,P=!1,A=!1,I=!1){const B=k.points;if(!B?.length)return;let _=1/0,O=1/0,E=-1/0,R=-1/0;for(const[Y,ae]of B)_=Math.min(_,Y),E=Math.max(E,Y),O=Math.min(O,ae),R=Math.max(R,ae);const V=C+p,K={row:k,r:C,closed:U,gate:P,building:A,road:I,cost:B.length+(k.holes||[]).reduce((Y,ae)=>Y+ae.length,0)};for(let Y=d(_-V);Y<=d(E+V);Y++)for(let ae=d(O-V);ae<=d(R+V);ae++){if(--x<0)return;const ie=Y*100+ae;g.has(ie)||g.set(ie,[]),g.get(ie).push(K)}}for(const k of m.roads||[])k.bridge||v(k,Math.min(20,k.width/2||2.5)+.33,!1,!1,!1,!0);for(const k of m.buildings||[])v(k,.32,!0,!1,!0);for(const k of e.extra||[])v(k,.32,!0,!1,!0);for(const k of m.land||[])["water","beach"].includes(k.kind)&&v(k,.3,!0);for(const k of e.gates||[])v({points:[k]},2.5,!1,!0);const y=new Set;for(const k of e.roads||[])!k.bridge&&Ve(k,i,!1)<(k.width/2)**2&&y.add(k);const w=(k,C,U,P,A,I=!1,B="walk",_=C)=>{const[O,E]=t(k);if(Math.max(Math.abs(k[0]),Math.abs(k[1]))+C>zt||ma(e,k)||!y.has(U)&&Math.abs(O)<r/2+C+1&&Math.abs(E)<n/2+C+1)return!1;const R=B==="guardrail"||B==="retaining";for(const{row:V,r:K,closed:Y,gate:ae,building:ie,road:ce,cost:me}of g.get(d(k[0])*100+d(k[1]))||[]){if(V===U||ae&&B==="walk"||I&&ie)continue;if((b-=me)<0)return!1;const ye=ae?(V.points[0][0]-k[0])**2+(V.points[0][1]-k[1])**2:Ve(V,k,Y),re=R&&ce?Math.max(.5,K-.33+_+.08):K+C;if(ye<re*re&&!(A.length&&el(V,P,A)))return!1}return!0},z=(k,C,U,P,A,I,B,_)=>{if(w(k,C,I,B,_))return U;if(!w(k,C,I,B,_,!0))return 0;const O=k[0]-P*(U*.5+.15),E=k[1]-A*(U*.5+.15),R=(g.get(d(k[0])*100+d(k[1]))||[]).filter(K=>K.building);for(const K of R)if((b-=K.cost)<0||Ve(K.row,[O,E],!0)<.22*.22)return 0;const V=[U,1.5,1.15,.85].filter((K,Y,ae)=>K<=U&&(Y===0||ae[Y-1]-K>.05));e:for(const K of V){const Y=(K+.15)*.5,ae=O+P*Y,ie=E+A*Y;for(const ce of R){if((b-=ce.cost)<0)return 0;if(Ve(ce.row,[ae,ie],!0)<(Y+.12)**2)continue e}return K}return 0};let S=9e3;function M(k){const{a:C,b:U,owner:P,kind:A="walk",residential:I,side:B,normalA:_,normalB:O}=k,E=k.width??(A==="hedge"?.76:I?.5:.24),R=U[0]-C[0],V=U[1]-C[1],K=Math.hypot(R,V);if(!(K>.05))return;const Y=Math.ceil(K/1.25),ae=ne=>[C[0]+R*ne/Y,C[1]+V*ne/Y],ie=A==="walk"?-V/K*(B||1):0,ce=A==="walk"?R/K*(B||1):0,me=A==="walk"&&P?Qr(k,a?.get(P),t,K):[],ye=Math.hypot(E/2,K/(2*Y)),re=h(_,E),je=h(O,E),le=re&&!w(C,re,P,0,me,!1,A,E/2),X=je&&!w(U,je,P,K,me,!1,A,E/2);let se=-1,T=E;for(let ne=0;ne<=Y;ne++){if(--S<0||b<0||x<0||l.length>=420)return;const ze=ne<Y&&!(ne===0&&le)&&!(ne===Y-1&&X)?A==="walk"?z(ae(ne+.5),ye,E,ie,ce,P,(ne+.5)*K/Y,me):w(ae(ne+.5),ye,P,(ne+.5)*K/Y,me,!1,A,E/2)?E:0:0;if(ze>0)se<0?(se=ne,T=ze):ze<T&&(T=ze);else if(se>=0){if((ne-se)*K/Y>=Math.min(K,A==="retaining"?4.8:A==="guardrail"?3.2:A==="walk"?1.6:.8)){const ve={a:ae(se),b:ae(ne),kind:A,width:E,...k.height!=null?{height:k.height}:{},...k.agri?{agri:!0}:{},...k.stone?{stone:!0}:{},residential:I,side:B,dropA:se>0,dropB:ne<Y,...A==="walk"&&T<E-1e-6?{backLimit:T-E*.5}:{},normalA:se===0?_:null,normalB:ne===Y?O:null},Pe=se*K/Y;if(me.length&&(ve.bands=me.filter(ke=>ke.hi+1.2>Pe&&ke.lo-1.2<ne*K/Y).map(ke=>({lo:ke.lo-Pe,hi:ke.hi-Pe}))),A==="walk"&&(ve.normalA||ve.normalB)){const ke=Ue=>Ue?(R*Ue[0]+V*Ue[1])/K:0,Ce=B*(ke(ve.normalB)-ke(ve.normalA)),Be=(ne-se)*K/Y,Ie=ve.backLimit??E/2;Be+Math.min((-E/2-.15)*Ce,Ie*Ce)>.001?l.push(ve):Ce<0&&ve.dropA!==ve.dropB&&!ve.bands?.length&&(ve.backLimit=Math.min(Ie,(Be-.02)/-Ce),l.push(ve))}else l.push(ve)}se=-1,T=E}}}for(const k of c)M(k);for(const{a:k,b:C,width:U}of l)v({points:[k,C]},U/2);for(const k of o)M(k);for(const k of u)M(k);if(f&&e.walkFronts?.length){const k=l.length;for(const C of l)C.kind!=="walk"&&v({points:[C.a,C.b]},C.width/2+.25);for(const C of e.walkFronts)M(C);for(const C of l.splice(k))Math.hypot(C.a[0]-C.b[0],C.a[1]-C.b[1])>=2&&f.push(C)}return l}const Lo=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Va(e,t){const r=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let c=1;c<a.points.length;c++){const[o,l]=a.points[c-1],[u,h]=a.points[c],p=Math.hypot(u-o,h-l);p<.01||(r.push({line:a,x:o,z:l,u,v:h,start:f,length:p,r:s,dx:(u-o)/p,dz:(h-l)/p,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(l,h)-s,high:Math.max(l,h)+s}),f+=p)}}function i(a,s,f,c,o){const l=a.r>=Lo(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/c,p=Math.min(18,h);let g=u-p,d=u+p;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([g,d]),t.set(a.line,x)}if(!l)return;const m=n.get(a.line)||[];if(h>18){let x=Math.max(-s,-h),b=Math.min(a.length-s,h);const v=a.dx*f.dx+a.dz*f.dz;if(Math.abs(v)>1e-8){const y=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,w=a.r*c+.55,z=(-w-y)/v,S=(f.length+w-y)/v,M=(-.55-y)*v,k=(f.length+.55-y)*v,C=(f.r+.55)*c;x=Math.max(x,Math.min(z,S),Math.min(M,k)-C),b=Math.min(b,Math.max(z,S),Math.max(M,k)+C)}b>x&&(g=Math.min(g,a.start+s+x),d=Math.max(d,a.start+s+b))}m.push([g,d]),n.set(a.line,m)}r.sort((a,s)=>a.left-s.left);for(let a=0;a<r.length;a++){const s=r[a];for(let f=a+1;f<r.length&&r[f].left<=s.right;f++){const c=r[f];if(s.line===c.line||s.high<c.low||s.low>c.high||s.r<Lo(s.line)&&c.r<Lo(c.line)&&!t||s.line.bridge===!0!=(c.line.bridge===!0))continue;const o=s.dx*c.dz-s.dz*c.dx,l=Math.abs(o);if(l<.14)continue;const u=c.x-s.x,h=c.z-s.z,p=(u*c.dz-h*c.dx)/o,g=(u*s.dz-h*s.dx)/o,d=c.r+(s.line.roadClass&&c.line.roadClass?1.2:0),m=s.r+(s.line.roadClass&&c.line.roadClass?1.2:0);if(p<-d||p>s.length+d||g<-m||g>c.length+m)continue;const x=Math.abs(s.dx*c.dx+s.dz*c.dz);i(s,p,c,l,x),i(c,g,s,l,x)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const sa=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),zl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Cl(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||sa.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[c,o]=a.points[f-1],[l,u]=a.points[f],h=Math.hypot(l-c,u-o);h<.05||r.push({line:a,x:c,y:o,dx:(l-c)/h,dy:(u-o)/h,len:h,r:s})}}if(!r.length)return e;let n=!1;const i=e.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||sa.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let c=null;for(const l of[0,s.length-1]){const u=s[l],h=s[l===0?1:l-1],p=u[0]-h[0],g=u[1]-h[1],d=Math.hypot(p,g);if(d<.05)continue;const m=p/d,x=g/d;let b=!1,v=null,y=1/0;for(const w of r){if(w.line===a)continue;const z=Math.max(0,Math.min(w.len,(u[0]-w.x)*w.dx+(u[1]-w.y)*w.dy)),S=w.x+w.dx*z,M=w.y+w.dy*z,k=Math.hypot(S-u[0],M-u[1]);if(k<=.05){b=!0;break}if(k>w.r+1.8)continue;const C=m*w.dy-x*w.dx;if(Math.abs(C)<.24)continue;const P=w.x-u[0],A=w.y-u[1],I=(P*w.dy-A*w.dx)/C,B=(P*x-A*m)/C,_=w.r+Math.max(2.4,f*.8);if(I<=0||I>_||B<-.8||B>w.len+.8)continue;const O=Math.max(0,Math.min(w.len,B)),E=I+Math.abs(B-O);E<y&&(y=E,v=[w.x+w.dx*O,w.y+w.dy*O])}!b&&v&&(c??=s.map(w=>[w[0],w[1]]),c[l]=v)}if(!c)return a;n=!0;const o={...a,points:c};return t?.set(a,o),o});return n?i:e}function Al(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const f of e){const c=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||sa.has(f.roadClass)||zl.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(c>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let l=1;l<o.length;l++){const[u,h]=o[l-1],[p,g]=o[l],d=Math.hypot(p-u,g-h);d>=1.2&&r.push({line:f,x:u,z:h,u:p,v:g,len:d,r:c,dx:(p-u)/d,dz:(g-h)/d})}}if(r.length<2)return[];const n=new Map,i=72;let a=null;for(let f=0;f<r.length;f++){const c=r[f];for(let o=f+1;o<r.length;o++){const l=r[o];if(c.line===l.line)continue;const u=c.dx*l.dz-c.dz*l.dx;if(Math.abs(u)<.32)continue;const p=l.x-c.x,g=l.z-c.z,d=(p*l.dz-g*l.dx)/u,m=(p*c.dz-g*c.dx)/u;if(d<-l.r*.6||d>c.len+l.r*.6||m<-c.r*.6||m>l.len+c.r*.6)continue;const x=c.x+c.dx*Math.max(0,Math.min(c.len,d)),b=c.z+c.dz*Math.max(0,Math.min(c.len,d)),v=x*x+b*b;if(a&&v>a.distance)continue;const y=Math.round(x*2)+":"+Math.round(b*2);let w=n.get(y);const z=[];if(d>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:d}),c.len-d>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-d}),m>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:m}),l.len-m>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-m}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,M)=>S.ang-M.ang);for(let S=0;S<z.length;S++){const M=z[S],k=z[(S+1)%z.length];if(M.line===k.line)continue;let C=k.ang-M.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const U=Math.round(M.ang*20)+":"+Math.round(k.ang*20);if(w?.corners.has(U))continue;const P=Math.sin(C),A=Math.cos(C),I=(k.r+M.r*A)/P,B=(M.r+k.r*A)/P,_=Math.min(4.6,Math.max(1.8,Math.min(M.r,k.r)*.9)),O=_/Math.tan(C/2);if(I+O>M.avail+1.2||B+O>k.avail+1.2)continue;if(!w&&(w={centre:y,distance:v,corners:new Map},n.set(y,w),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const G of n.values())(!a||G.distance>a.distance)&&(a=G);const E=[-M.dz,M.dx],R=x+M.dx*I+E[0]*M.r,V=b+M.dz*I+E[1]*M.r,K=R+M.dx*O,Y=V+M.dz*O,ae=R+k.dx*O,ie=V+k.dz*O,ce=K+E[0]*_,me=Y+E[1]*_,ye=Math.atan2(Y-me,K-ce);let re=Math.atan2(ie-me,ae-ce)-ye;for(;re>Math.PI;)re-=Math.PI*2;for(;re<-Math.PI;)re+=Math.PI*2;const je=4,le=[];for(let G=0;G<=je;G++){const ze=ye+re*G/je;le.push([ce+Math.cos(ze)*_,me+Math.sin(ze)*_])}const X=R+(x-R)*.12,se=V+(b-V)*.12,T=M.r<=k.r?M.line:k.line,ne=[];for(let G=0;G<je;G++)ne.push([[X,.1192,se],[le[G][0],.1192,le[G][1]],[le[G+1][0],.1192,le[G+1][1]]]);w.corners.set(U,{line:T,tris:ne})}}}}const s=[];for(const f of[...n.values()].sort((c,o)=>c.distance-o.distance))if(s.length+f.corners.size<=i&&s.push(...f.corners.values()),s.length===i)break;return s}function qs(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of e){if(a>=t+r)break;const f=Math.max(0,(a-t)/r),c=Math.min(1,(s-t)/r);c<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=c:n.push([Math.max(i,f),c,0]),i=c)}return i<1&&n.push([i,1,1]),n}function Xs(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],s=e[n-1],f=e[n+1],c=i-s[0],o=a-s[1],l=f[0]-i,u=f[1]-a,h=Math.hypot(c,o),p=Math.hypot(l,u);if(Math.min(h,p)<.01)continue;const g=1+(c*l+o*u)/(h*p);g<.5||t*Math.abs(c*u-o*l)/(h*p*g)>.45*Math.min(h,p)||(r[n]=[(o/h+u/p)/g,-(c/h+l/p)/g])}return r}const jl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ys(e,t,r){const n=e.points;if(e.bridge||!jl.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const s=[n[0]];let f=0;for(let c=1;c<n.length-1;c++){const o=n[c],[l,u]=o,h=l-n[c-1][0],p=u-n[c-1][1],g=n[c+1][0]-l,d=n[c+1][1]-u,m=Math.hypot(h,p),x=Math.hypot(g,d);f+=m;const b=Math.atan2(h*d-p*g,h*g+p*d),v=Math.abs(b);if(v<.045||v>1.96||Math.min(m,x)<.85){s.push(o);continue}const y=Math.tan(v/2),w=Math.min(Math.max(13,i*3.1),.43*Math.min(m,x)/y,Math.min(3.4,i*.29)/(1-Math.cos(v/2))),z=w*y,S=Math.max(3,Math.ceil(v/.063));if(w<a+3.2||S>r.left||t?.some(([A,I])=>A<f+z&&I>f-z)){s.push(o);continue}const M=h/m,k=p/m,C=Math.sign(b),U=l-M*z,P=u-k*z;s.push([U,P]);for(let A=1;A<S;A++){const I=v*A/S,B=w*Math.sin(I),_=C*w*(1-Math.cos(I));s.push([U+M*B-k*_,P+k*B+M*_])}s.push([l+z*g/x,u+z*d/x]),r.left-=S}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function ia(e){const t=Zr(e),r=new Map,n=Cl(t.roads,r),i=n===t.roads?t:{...t,roads:n},a=new Map,s=Va(i.roads,a),f={left:640},c=i.roads.map((l,u)=>{const h=Ys(l,a.get(l),f);return h!==l&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:s};const o={...t,roads:c};return t.full&&(o.full={...t.full,roads:t.full.roads.map(l=>r.get(l)||l)}),{visual:o,junctions:Va(c)}}const $t=1024,dt=$t/2;let Ul,Pl;function Ta(e=!1){const t=new Uint8Array($t*$t*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(l,u,h,p,g,d){const m=Math.cos(g),x=Math.sin(g),b=Math.ceil(Math.abs(m*h)+Math.abs(x*p)),v=Math.ceil(Math.abs(x*h)+Math.abs(m*p)),y=1/(h*h),w=1/(p*p);for(let z=Math.max(4,Math.floor(u)-v);z<=Math.min(dt-5,u+v);z++){const S=z-u;for(let M=Math.max(4,Math.floor(l)-b);M<=Math.min(dt-5,l+b);M++){const k=M-l,C=m*k+x*S,U=m*S-x*k;if(C*C*y+U*U*w>1||e&&d&&!a&&Math.abs(U)>p*(1-C*C*y))continue;const P=(s+z*$t+M)*4;d&&z>(a?54:88)?(t[P]=Math.min(225,e?d*(U>0?1.18:.71):Math.max(t[P],d*(U>0?1.04:.84))),t[P+2]=255):d||(t[P+1]=255),t[P+3]=255}}},c=function(l,u,h,p,g,d){const m=Math.cos(h)*p,x=Math.sin(h)*p;if(f(l+m*.5,u+x*.5,p*.56,g,h,0),l+=m,u+=x,d>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let v=-1;v<=1;v++){const y=h+b+v*(.48+n()*.6),w=v===0?.75+n()*.12:.55+n()*.24;c(l-v*v*m*.19,u-v*v*x*.19,y,p*w,g*.7,d-1)}}if(d<=2){const b=76+n()*66+.035*u;for(let v=0;v<(d?9:19);v++){const y=n()*6.283,w=Math.sqrt(n())*(d?16:27),z=3.2+n()*4.8;f(l+Math.cos(y)*w,u+Math.sin(y)*w,z,z*(.34+.28*n()),y+n()*.8,b*(.58+n()*.58))}}},o=function(l,u,h,p,g,d){const m=Math.cos(h)*p,x=Math.sin(h)*p;f(l+m*.5,u+x*.5,p*.55,g,h,0);const b=l+m,v=u+x;if(d>0){const y=d>=3?3:2;for(let w=0;w<y;w++){const z=(w+.35)/y,S=l+m*z,M=u+x*z;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,M,C,p*(.54-.12*z)*(1+.18*n()),g*.66,d-1)}}o(b,v,h+(n()-.5)*.16,p*(.64+.1*n()),g*.72,d-1)}if(d<=2){const y=68+n()*58+.032*v,w=d?14:26;for(let z=0;z<w;z++){const S=h+(n()-.5)*2.35,M=Math.sqrt(n())*(d?14:23),k=5.5+n()*6.5;f(b+Math.cos(S)*M,v+Math.sin(S)*M,k,k*(.14+.09*n()),S,y*(.54+n()*.54))}}};const a=i>=2,s=dt*((i&1)+(i>>1)*$t);if(e){let l=function(h,p,g,d,m){const x=Math.cos(g)*d,b=Math.sin(g)*d;if(f(h+x*.5,p+b*.5,d*.53,.9+m*1.1,g,0),m)for(let v=-1;v<=1;v++){const y=v===0?1:.54+.36*n(),w=v*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-g);l(h+x*y,p+b*y,g+w,d*(v===0?.78:.63+.15*n()),m-1)}else{const v=85+n()*100,y=a?28:11;for(let w=0;w<y;w++){const z=w/y,S=g+(w%2?1:-1)*((a?.88-.55*z:.45)+.86*n()),M=a?9+14*n():10+11*n(),k=h+x*z+Math.cos(S)*M*.84,C=p+b*z+Math.sin(S)*M*.84;f(k,C,M,M*(a?.095:.38+.19*n()),S,v*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;l(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])l(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{c(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])c(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!e){const l=new Float32Array(dt*dt);for(const u of[51,22,9,4]){const h=Math.ceil(dt/u)+1,p=Float32Array.from({length:h*h},()=>n()-.5),g=u>30?90:u>15?74:54;for(let d=0;d<dt;d++){const m=d/u,x=m%1;for(let b=0;b<dt;b++){const v=b/u,y=v%1,w=Math.floor(v)+Math.floor(m)*h;l[d*dt+b]+=g*((1-x)*((1-y)*p[w]+y*p[w+1])+x*((1-y)*p[w+h]+y*p[w+h+1]))}}}for(let u=0;u<dt;u++)for(let h=0;h<dt;h++){const p=(s+u*$t+h)*4;if(!t[p+2])continue;const g=l[u*dt+h];t[p]=Math.max(14,Math.min(225,t[p]*.66+g*1.75)),g<-51&&(t[p+2]=0)}}}return t}function $s(e=!1){const t=e?Pl??=Ta(!0):Ul??=Ta(),r=new Cn(t,$t,$t);return r.generateMipmaps=!0,r.minFilter=fn,r.magFilter=Gt,r.needsUpdate=!0,r}const Bl=new Ee(7231815),Il=new Ee(7886916),Dl=[4877107,5798203,4152878,5337399].map(e=>new Ee(e)),Fl=[3694395,4549955,3167542].map(e=>new Ee(e)),_o=2*Math.PI,ra=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Rl(e,t,r,n,i,a,s,f=0,c=null){const{pos:o,rgb:l,norm:u,uv:h,index:p}=e;let g=1021+((i+187009)%174659+174659)%174659;const d=()=>(g=g*16807%2147483647)/2147483647;d(),d(),d();const m=c===!0||d()<(s?.46:.24)&&c!==!1,x=m?Fl:Dl,b=x[Math.floor(d()*x.length)],v=m?Il:Bl,y=n*(m?3.35+.75*d():2.78+.82*d()),w=a+_o*d();e.shadows.push({x:t,z:r,r:n,h:y,evergreen:m});function z(C,U,P,A,I,B,_,O,E,R,V){return o.push(t+C,f+U,r+P),u.push(A,I,B),l.push(_.r*O,_.g*O,_.b*O),h.push(E,R,V),o.length/3-1}function S(C){p.push(C,C+1,C+2,C+2,C+3,C)}const M=o.length/3,k=m?y*.82:y*.68;for(let C=0;C<6;C++){const U=w+C*_o/6,P=Math.cos(U),A=Math.sin(U);z(.072*n*P,0,.072*n*A,P,0,A,v,.52,C,0,-1),z((m?.018:.022)*n*P,k,(m?.018:.022)*n*A,P,0,A,v,.82,C,k,-1);const I=M+C*2,B=M+(C+1)%6*2;p.push(I,I+1,B,I+1,B+1,B)}for(let C=0;C<10;C++){const U=w+2.39996*C,P=Math.cos(U),A=Math.sin(U),I=C/9,B=m?y*(.18+.54*I):y*(.245+.21*I),_=m?.76*(1-.74*I)+.05:.72*(1-I)+.13*d(),O=n*Math.sqrt(Math.max(.04,1-_*_))*(m?.62*(1-.42*I):.92),E=m?Math.min(y*1.02,B+y*(.28-.08*I)+.06*y*(d()-.5)):y*(.7+.31*I+.19*(d()-.5)),R=n*_;if(C<5){const Y=o.length/3;for(let ae=0;ae<3;ae++){const ie=U+_o*ae/3,ce=Math.cos(ie),me=Math.sin(ie);z(n*.042*ce,B,n*.042*me,ce,0,me,v,.66,ae,B,-1)}z(P*R*.72,B+(E-B)*.72,A*R*.72,P,0,A,v,.72,1,E,-1),p.push(Y,Y+1,Y+3,Y+1,Y+2,Y+3,Y+2,Y,Y+3)}const V=(m?2:0)+Math.floor(d()*2),K=(s?.78:.86)*(.72+.28*d());S(o.length/3);for(const[Y,ae]of[[-1,0],[1,0],[1,1],[-1,1]]){const ie=m&&ae>0?.52:1,ce=P*R*ae-A*O*Y*ie,me=A*R*ae+P*O*Y*ie,ye=(V%2+.5+.496*Y)*.5,re=(Math.floor(V/2)+.004+.992*ae)*.5,je=Math.min(.92,K*(.34+.48*ae+.12*I));z(ce,B+(E-B)*ae,me,P*.82-A*Y,-.12+.78*ae,A*.82+P*Y,b,je,ye,re,m?1:0)}}}const No=new Map;function El(e,t){let r=No.get(t);r||(r={texture:$s(t),users:0},No.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(No.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function la(e,t,r,n,i=null){if(!r.pos.length)return;const a=new At;for(const[o,l]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new Qe(l,3));a.setIndex(r.index);const s=new ln({side:un,vertexColors:!0}),f=El(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const c=new vt(a,s);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(c)}function Ll(e,t=!1){const r=ra();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new Ee(e?7362117:6773584),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(m=>new Ee(m)),f=Math.PI*2,c=e?3.08:2.68;function o([m,x,b],v,y,w,z,S,M,k,C){const U=1/Math.max(1,Math.hypot(m,b));return r.pos.push(m*U,Math.min(c,x),b*U),r.norm.push(v,y,w),r.rgb.push(z.r*S,z.g*S,z.b*S),r.uv.push(M,k,C),r.pos.length/3-1}function l([m,x,b],v,y,w){return[m+Math.cos(v)*y,x+w,b+Math.sin(v)*y]}function u(m,x,b,v,y=4){const w=Math.atan2(x[2]-m[2],x[0]-m[0]),z=Math.atan2(Math.hypot(x[2]-m[2],x[0]-m[0]),x[1]-m[1]),S=r.pos.length/3;for(let M=0;M<y;M++){const k=f*M/y,C=Math.cos(k),U=Math.sin(k),P=C*Math.cos(z)*Math.cos(w)-U*Math.sin(w),A=C*Math.cos(z)*Math.sin(w)+U*Math.cos(w),I=-C*Math.sin(z);for(const O of[m,x]){const E=O===m?b:v;o([O[0]+E*P,O[1]+E*I,O[2]+E*A],P,I,A,a,.68+O[1]*.12,M,O[1],-1)}const B=S+2*M,_=S+2*((M+1)%y);r.index.push(B,B+1,_,B+1,_+1,_)}}function h(m,x,b,v,y){const w=(e?2:0)+(i()<.5?0:1),z=s[Math.floor(i()*3)],S=c-m[1],M=l(m,x,b,Math.min(v,S*(.72+.27*i()))),k=(i()-.5)*Math.min(y*.48,Math.max(0,c-M[1])),C=r.pos.length/3;for(const[U,P]of[[-1,0],[1,0],[1,1],[-1,1]]){const A=l(P?M:m,x+Math.PI/2,y*U,k*U),I=Math.cos(x)-Math.sin(x)*U*.74,B=Math.sin(x)+Math.cos(x)*U*.74,_=(.57+.69*A[1]/c)*(.67+.52*P);o(A,I,.23+.73*P,B,z,_,(w%2+.5+.494*U)*.5,(Math.floor(w/2)+.006+.988*P)*.5,e?1:0)}r.index.push(C,C+1,C+2,C,C+2,C+3)}const p=m=>[.038*Math.sin(m*6),m*c,.047*Math.sin(m*4)],g=e?t?18:29:t?12:16;let d=p(0);for(let m=0;m<g;m++){const x=m/(g-1),b=e?.22+.67*x:.235+.37*x,v=p(b),y=m*2.39996+.45*i(),w=P=>.065*Math.pow(1-P,.84)+.005;if(m===0){const P=p(.046),A=p(.12);u(d,P,.119,.078,9),u(P,A,.078,w(.12),9),u(A,v,w(.12),w(b),9)}else u(d,v,w(d[1]/c),w(b),5);d=v;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*x,M=l(v,y,.49*z,S*.37),k=l(M,y+.6*(i()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*x);if(!t&&m<6){const P=l(v,y+.15*Math.sin(m*3.7),z*.23,S*.31);u(v,P,C*1.14,C*.84),u(P,M,C*.84,C*.68)}else u(v,M,C,C*.68);u(M,k,C*.72,C*.28,3);const U=t||e?2:3;for(let P=0;P<U;P++){const A=y+(P%2?-1:1)*(.52+.6*i())*(P===2?.1:1),I=P===U-1?k:M,B=l(I,A,z*(e?.06:P===2?.14:.33),S*(P===2?.15:.55));u(I,B,C*.42,.004,3);const _=.19+.24*i();if(e){const O=i(),E=.1+.21*O+.19*x;h(B,A,_*(1.12-.27*x),E,(.35-.15*x)*(.82+.32*O)),t||h(B,A+(P?-1:1)*(1.06+.4*O),_*.67,.39-.16*O+.08*x,.15+.1*O)}else h(B,A,_,.43+.32*i(),.38),h(B,A+1.2,_*.52,.57,.31)}}for(let m=0;m<5;m++)h(d,m*f/5,.18,c-d[1],e?.15:.32);return r}const _l={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Nl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),Vl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Tl=new Set(["motorway","trunk","primary","secondary","tertiary"]),Wl=new Set(["driveway","parking_aisle","alley"]);function Ks(e={}){const t=e.roadClass,r=t==="track",n=Vl.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=_l[Nl.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),c=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Tl.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,p=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Wl.has(e.service),g=a===1&&!(c>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&c<2,d=!!e.tracktype&&!o&&c<2,m=t==="service"&&c<2;let x=0;!f&&!n&&!r&&!p&&!g&&!d&&!m&&c!==1&&(c>=2?x=!o&&!u&&h>0&&h<4.5?0:c:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const b=x?u?2:1:0;return{surface:a,base:s,natural:f,track:r,walk:n,lanes:x,flow:b,centerline:x>=2&&b===1,edgeLine:x>=2&&(h>=5||o)}}function Ol(e){const{surface:t,base:r,natural:n,track:i,walk:a,lanes:s,flow:f}=Ks(e),c=new Ee(r);t===0&&!e.surface&&(i||a)&&c.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,l=o<.45?c.clone().multiplyScalar(.69):new Ee(8948104);return{paving:c,curb:l,margin:o,info:[t,s,f,a?2:i?1:0]}}function Gl(){const e=[];return{startRoad(t,r){const n=Ol(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:a,info:s}=e[i],f=e[i+1]?.first??r;for(let c=a;c<f;c++)n.set(s,c*4)}t.setAttribute("roadInfo",new Ms(n,4)),e.length=0}}}const Hl=`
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
`,ql=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Xl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Yl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=ql.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,a,s,f,c]=r[0];return{id:n,shell:i,accent:a,roof:s,stripe:f,signHeight:c,rise:1,...Xl.get(t)}}function xo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function $l(e,t,r){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[a],c=e[i][0]-s,o=e[i][1]-f,l=Math.hypot(c,o),u=xo(l);if(u<6||u>=16||Math.abs(c*t+o*r)>=l*.4)continue;const h=Math.sign(c*r-o*t),p=h*((s+c*.5)*t+(f+o*.5)*r)+l*.35;(!n.has(h)||n.get(h).score<p)&&n.set(h,{score:p,i})}return new Set([...n.values()].map(i=>i.i))}const Kl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Zl=[8424592,9606806,7572872,8750981,9605258],mt=e=>e-Math.floor(e),Wa=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Oa=[11779783,14209472,5600922,10661817,6587043],Jl=[4023178,5858672,8359062,4287326],Ql=[9656905,8281418,10252884],ec=[14275267,13353131,13816524],tc=[4936024,8277308,4152954,7107191],nc=[12696496,11183257,7764865,9335139,11906721],oc=[7830913,8685704,7173241],ac=[13813942,13221545,10841435],sc=[6187891,7886410],ic=[9195843,8214346,12170151],rc=[4935767,7030846],lc=[13025975,11647681,10331821],cc=[4023174,4287317,8014911];function fc(e,t,r,n,i=!1){if(i)return{shell:r,roof:n};const a=f=>f[Math.min(f.length-1,Math.floor(mt(t*17.31)*f.length))],s=f=>f[Math.min(f.length-1,Math.floor(mt(t*11.73)*f.length))];if(e===Ae.factory||e===Ae.warehouse){const f=e===Ae.warehouse?Math.floor(mt(t*13.7)*4):Math.floor(mt(t*17.31)*Oa.length);return{shell:Oa[f],roof:s(Jl)}}if(e===Ae.house){const f=mt(t*3.7)<.52;return{shell:a(f?Ql:ec),roof:s(tc)}}return e===Ae.shop?{shell:a(nc),roof:s(oc)}:e===Ae.school?{shell:a(ac),roof:s(sc)}:e===Ae.religious?{shell:a(ic),roof:s(rc)}:e===Ae.greenhouse?{shell:13293272,roof:12372686}:e===Ae.barn?{shell:a(lc),roof:s(cc)}:e===Ae.civic?{shell:a([12894391,11843772,12365730]),roof:s([7239808,8159877])}:{shell:r,roof:n}}const ca=1e-9,Zs=e=>e>=17-ca;function uc(e,t,r,n,i,a){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!Zs(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,f=-1/0,c=1/0,o=-1/0;for(const[h,p]of e){const g=h*i+p*a,d=p*i-h*a;s=Math.min(s,g),f=Math.max(f,g),c=Math.min(c,d),o=Math.max(o,d)}const l=f-s,u=o-c;return u>=8-ca&&n>=l*.85-ca&&Math.abs(gt(e))>=1.8*l*u?n:0}function hc(e,t,r){let n=1/0,i=1/0,a=0,s=1,f=0;for(let m=0,x=e.length-1;m<e.length;x=m++){const[b,v]=e[m],y=b-e[x][0],w=v-e[x][1];n=Math.min(n,b),i=Math.min(i,v);const z=Math.hypot(y,w);if(!z||z<a)continue;const S=y<0||y===0&&w<0?-1:1,M=y*S/z,k=w*S/z;(z>a||M>s||M===s&&k>f)&&(a=z,s=M||0,f=k||0)}const c=mt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=mt(c*23.37),l=uc(e,r,t,a,s,f),u=r?.residential?5:l?4:r?.floors?1:t<10&&Zs(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(mt(c*13.51)*5),p=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:Zl[Math.floor(mt(c*9.81)*5)],g=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*mt(c*41)),d=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let m=0;for(const w of r.sign)m=Math.imul(m,31)+w.charCodeAt(0)>>>0;const x=Yl(r.sign);if(x)return{kind:u,seed:mt(m*.61803398875),pitch:3.8,levels:d,ux:s,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[b,v,y]=Wa[m%Wa.length];return{kind:u,seed:mt(m*.61803398875),pitch:3.8,levels:d,roof:y,shell:b,accent:v,ux:s,uy:f}}return r?.levels?{kind:u,seed:c,pitch:3.8,levels:d,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:c,pitch:g,levels:d,roof:p,shell:Kl[u-1][h],ux:s,uy:f,hall:l}}const dc=`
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
`,pc=`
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
`;function mc(){const e={value:0},t={value:0},r={value:0},n={value:0},i=f=>{const c=new va({vertexColors:!0,side:un,roughness:f?.98:.8});return c.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v5",c.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const l=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?Hl:dc)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${pc}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},c},a=i(!0),s=i(!1);return{road:a,wall:s,...Gl(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),r.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function gc(e,t,r,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const s=e(t,r),f=a*.66;if(!Number.isFinite(s))return 1;let c=0,o=f;for(const l of[.5,1,1.5,2.25]){const u=e(t+n*f*l,r+i*f*l);if(!Number.isFinite(u))return 1;const h=f*(1-l)-(u-s);if(h<=0)return c+(l-c)*o/(o-h);c=l,o=h}return c}function Js(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new ko(a),c=new ga({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new vt(new zn(i,i),c);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function h(p,g,d,m){u=[p,g,d,m];const[x,b,v]=d?.dir||[.42,.76,-.35],y=-x/Math.max(b,.26),w=-v/Math.max(b,.26),z=[y.toFixed(2),w.toFixed(2),g,p,m].join("/");if(z!==l){l=z,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=g?.06:p==="clear"?.35:.14,s.beginPath();for(const{pts:S,H:M,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=y*M,U=w*M;for(let P=0,A=S.length-1;P<S.length;A=P++){const[I,B]=S[A],[_,O]=S[P];(_-I)*U-(O-B)*C<=0||(s.moveTo(I,B),s.lineTo(_,O),s.lineTo(_+C,O+U),s.lineTo(I+C,B+U),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:S,z:M,r:k,h:C,evergreen:U,phase:P=0}of t){if(Math.abs(S)>i/2+30||Math.abs(M)>i/2+30)continue;const A=C*gc(r,S,M,y,w,C),I=y*A*.66,B=w*A*.66;s.fillStyle="white";for(const[E,R]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=R,s.beginPath(),s.arc(S,M,E*k,0,Math.PI*2),s.fill();const _=g?.025:p==="clear"?.14:.063,O=U?1:m==="winter"?.06:m==="spring"?.78:1;if(s.ellipse){s.globalAlpha=_*1.6,s.lineWidth=Math.max(.17,k*.12),s.beginPath(),s.moveTo(S,M),s.lineTo(S+I,M+B),s.stroke(),s.lineWidth=.13,s.globalAlpha=_;for(let E=0;E<18;E++){const R=E*2.39996+S*.81+M*.57,V=E/18,K=U?.26+.7*V:.43+.51*V,Y=k*(Math.sin(P)>0?.78:1)*(U?.94-.68*V:.82-.4*V)*(.86+.14*Math.sin(E*17+S)),ae=S+K*y*A+Y*Math.cos(R),ie=M+K*w*A+Y*Math.sin(R);if(s.globalAlpha=_*.68,s.beginPath(),s.moveTo(S+K*y*A*.68,M+K*w*A*.68),s.lineTo(ae,ie),s.stroke(),O>.1){s.globalAlpha=_*O;const ce=k*(.28+.1*Math.sin(R));s.beginPath(),s.ellipse(ae,ie,ce,.64*ce,R,0,Math.PI*2),s.fill()}}}s.globalAlpha=_*O;for(let E=0;E<5;E++){const R=E*2.4+S,V=E?.39*k:0;s.beginPath(),s.arc(S+I*(.64+.17*E)+V*Math.cos(R),M+B*(.64+.17*E)+V*Math.sin(R),k*(E?.47:.62)*(U?1.2-.15*E:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:S,owner:M}of e)if(M?.mesh?.visible!==!1){s.beginPath();for(const[k,C]of S)s.lineTo(k,C);s.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=k,s.globalAlpha=C,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(l="",h(...u))},dispose(){o.geometry.dispose(),c.dispose(),f.dispose()}}}function vc({grid:e,step:t,extent:r,span:n,data:i,offset:a,bearing:s,w:f,d:c,protectedAt:o}){if(!i?.buildings?.length||ba(i)!=="industrial")return;const l=s*Math.PI/180,u=Math.cos(l),h=Math.sin(l),p=new Map;for(const d of[...i.buildings,...i.extra||[]]){if(!d.official||d.size||d.holes?.length||d.residential||d.floors!==1||d.industrial===!1||d.landmark||d.sign||d.roofEvidence||!d.points?.length||d.building&&!["factory","warehouse","industrial","hangar"].includes(d.building)||!d.building&&d.useGroup&&d.useGroup!=="unknown"||Math.abs(gt(d.points))<8e3)continue;const m=d.points.map(P=>Jt(P,s,a)),x={points:m},b=m.map(P=>P[0]),v=m.map(P=>P[1]),y=[],w=[],z=r-2,S=Math.max(-z,Math.floor(Math.min(...b)/t)-3),M=Math.min(z,Math.ceil(Math.max(...b)/t)+3),k=Math.max(-z,Math.floor(Math.min(...v)/t)-3),C=Math.min(z,Math.ceil(Math.max(...v)/t)+3);for(let P=S;P<=M;P++)for(let A=k;A<=C;A++){const I=P*t,B=A*t,_=Math.sqrt(Ve(x,[I,B],!0));if(_>=t*4)continue;const O=(P+r)*n+A+r;_||w.push(e[O]),y.push({k:O,x:I,z:B,gap:_})}if(w.length<5||(w.sort((P,A)=>P-A),w.at(-1)-w[0]<Math.max(10,d.height||0)))continue;const U=w[Math.floor(w.length/2)];for(const{k:P,x:A,z:I,gap:B}of y){if(Math.max(Math.abs(A)-f/2,Math.abs(I)-c/2)<=t||o(A,I))continue;const _=[a[0]-A*u-I*h,a[1]+A*h-I*u];if(i.roads?.some(V=>V.points?.length&&Ve(V,_,!1)<(Math.SQRT2*t+fo(V))**2))continue;const O=Math.max(0,(B/t-1.45)/2.55),E=1-O*O*(3-2*O);if(E<1e-6)continue;const R=p.get(P)||{sum:0,weight:0,blend:0};R.sum+=U*E,R.weight+=E,R.blend=Math.max(R.blend,E),p.set(P,R)}}if(!p.size)return;const g=e.slice();for(const[d,m]of p)g[d]+=Math.min(1.5,(m.sum/m.weight-e[d])*m.blend);for(let d=0;d<12;d++){let m=!1;for(const x of p.keys())for(const b of[x-1,x+1,x-n,x+n]){const v=Math.max(t/4,Math.abs(e[x]-e[b])),y=g[x]-g[b];if(Math.abs(y)<=v+.001)continue;const w=Math.sign(y)*(Math.abs(y)-v);(g[x]-e[x])*w<=0||(g[x]-=Math.sign(w)*Math.min(Math.abs(w),Math.abs(g[x]-e[x])),m=!0)}if(!m){e.set(g);return}}}function xc(e){const t=Math.sqrt(e),r=new Map;function n(a){const s=Math.floor(a[0]/t)*65536+Math.floor(a[1]/t),f=r.get(s);f?f.push(a):r.set(s,[a])}function i([a,s],f){const c=Math.floor(a/t),o=Math.floor(s/t);for(let l=c-1;l<=c+1;l++)for(let u=o-1;u<=o+1;u++){const h=r.get(l*65536+u);if(h){for(const p of h)if((a-p[0])**2+(s-p[1])**2<f)return!0}}return!1}return{add:n,crowded:i}}const cn=480,Ga=32;function Qs(e,t){const r=[0];for(let n=t;n<e&&n<=cn;n+=t)r.push(n);for(let n=cn+Ga;n<e&&n<=2080;n+=Ga)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function Ha(e,t,r,n){if(!e?.length)return null;const i=Qs(2112,n),a=i.length,s=new Uint8Array(a*a),f=c=>{let o=0,l=a-1;for(;l-o>1;){const u=o+l>>1;i[u]<=c?o=u:l=u}return o};for(const c of e){const o=Array.from({length:a},()=>[]);for(const l of[c.points,...c.holes||[]]){if(!l?.length)continue;let[u,h]=Jt(l.at(-1),r,t);for(const p of l){const[g,d]=Jt(p,r,t),m=Math.min(h,d),x=Math.max(h,d),b=v=>h===d?u:u+(g-u)*(v-h)/(d-h);for(let v=f(m),y=f(x);v<=y;v++){const w=i[v];m<=w&&w<x&&o[v].push(b(w));const z=h===d?u:b(Math.max(m,w)),S=h===d?g:b(Math.min(x,i[v+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||m>i.at(-1)||x<i[0])continue;const M=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=M;C<=k;C++)s[v*a+C]=s[(v+1)*a+C]=1}u=g,h=d}}o.forEach((l,u)=>{l.sort((h,p)=>h-p);for(let h=1;h<l.length;h+=2){const p=f(l[h-1]),g=f(l[h]);for(let d=p;d<=g;d++)i[d]>=l[h-1]&&i[d]<=l[h]&&(s[u*a+d]=1)}})}return(c,o)=>!!s[f(o)*a+f(c)]}function bc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(a,s,f=!1)=>{const c=Math.floor((a-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-s)*r/(e.north-e.south));if(c<0||c>=r||o<0||o>=r)return null;const l=4*(c+o*r),u=i[l],h=i[l+1],p=i[l+2];return i[l+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>p*1.15&&h-p>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>p*1.04&&h-p>4}}catch{return null}finally{t.width=t.height=0}}function Rn(e,t){const r=new Map,n=f=>Math.floor(f/48);function i(f,c=0,o=!1){if(!f.points?.length)return;let l=1/0,u=1/0,h=-1/0,p=-1/0;for(const[m,x]of f.points)l=Math.min(l,m),h=Math.max(h,m),u=Math.min(u,x),p=Math.max(p,x);const g=c+5,d={item:f,radius:c,road:o};for(let m=n(Math.max(l-g,e[0]-t));m<=n(Math.min(h+g,e[0]+t));m++)for(let x=n(Math.max(u-g,e[1]-t));x<=n(Math.min(p+g,e[1]+t));x++){const b=m*1e4+x;r.has(b)||r.set(b,[]),r.get(b).push(d)}}return{add:i,blocked:(f,c)=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:l,road:u})=>Ve(o,f,!u)<(l+c+.65)**2),contains:f=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:c})=>Ve(c,f,!0)===0)}}function fa(e,t=Ss,r=!1){const n=new ln({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function yc(e,t){const r=fa(16777215,Ss,!0),n=r.onBeforeCompile,i=$s();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},r}function wc({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:f=0,atlas:c,renderer:o,season:l,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const p=h>0||o?.capabilities?.maxTextureSize<2048,g=e.full||e,d=[...g.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(L=>L?.points?.length),x=[...new Set([...g.land||[],...e.land||[]])],b=[...x.filter(L=>L.kind==="wood"&&L.points?.length),...m],v=[...g.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],y=!!(n?.connected&&typeof r?.elevation=="function"),w=y&&v.length>0||m.length>0,{add:z,blocked:S}=Rn(a,y?1800:601),M=Rn(a,y?1800:601);for(const L of x)L.kind==="field"&&M.add(L,2);const k=(L,te)=>Ps(e.coverGrid,L,te)||M.blocked(L,te);for(const L of v)z(L);for(const L of[...x,...e.distantBeach||[],...r?.coast||[]])(!L.kind||L.kind==="water"||L.kind==="beach"||L.ocean)&&z(L,3);for(const L of d)z(L,(L.width||5)/2,!0);const C=L=>Jt(L,i,a),U=([L,te])=>Math.hypot(L-a[0],te-a[1]),P=(L,te,N=600,Z=140+te)=>{if(U(L)<Z||U(L)>N-te||ma(e,L)||S(L,te))return;const[H,W]=C(L);if(Math.abs(H)<s/2+te+15&&Math.abs(W)<f/2+te+15)return;const j=n?.(H,W)??0;if(Number.isFinite(j))return[H,j,W]},A=new An,I=[],B=[],_=[],O=[],E=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(s/2,0,f/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let R=419;const V=()=>(R=R*16807%2147483647)/2147483647,K=bc(c?.far),Y=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],ae=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ie=[],ce=([L,te])=>{const N=Math.sin(L*2.41+te*5.83)*10427.47,Z=N-Math.floor(N),H=Z<.46+.21*Math.cos(L/28)+.19*Math.sin(te/35);ie.push(Math.abs(Math.floor(N))%2,Number(H),Z);const W=H?ae:Y;return{isConifer:H,color:new Ee(W[Math.floor(V()*W.length)]).multiplyScalar(.82+V()*.2)}},me=p?w?880:245:w?3e3:680,ye=Rn(a,y?1800:601),re=Rn(a,y?1800:601);for(const L of b){ye.add(L);for(const te of L.holes||[])re.add({points:te})}for(const L of x)L.kind==="grass"&&re.add(L);const je=(L,te)=>{if(!n)return 0;const[N,Z]=C([L,te]),H=n(N+12,Z),W=n(N-12,Z),j=n(N,Z+12),D=n(N,Z-12);return[H,W,j,D].every(Number.isFinite)?Math.hypot(H-W,j-D)/24:0},le=(L,te)=>{if(!n)return 0;const[N,Z]=C([L,te]),H=n(N,Z);return Number.isFinite(H)?H:0},X=(L,te,N=!1)=>{const Z=[L,te];if(ye.contains(Z))return!0;if(re.contains(Z))return!1;if(Zt(e.coverGrid,L,te)>.5)return!0;if(Zt(e.coverGrid,L,te,"grass")>.5)return!1;const H=!N&&je(L,te)>=.12;return K?.(L,te,H)??(w&&H&&le(L,te)>12&&Zt(e.coverGrid,L,te,"field")<.3)},se=w?24:9,T=xc(se);function ne(L,te=600,N=!1){if(E.length>=me)return;const Z=te>600&&U(L)>480,H=N?1.38+.55*V():(Z?2.75:2.15)+V()*(Z?2.45:2.1),W=P(L,H,te);if(!W||k(L,H*1.06)||T.crowded(L,te>600?se:9))return;E.push(L),T.add(L);const{isConifer:j,color:D}=ce(L),[q,ee,J]=W,Q=H*(j?2.8+V()*1.35:2.3+V()*1.35),ue=V()*Math.PI*2;I.push([q,ee+Q*.5,J,H*(j?1.82:2.12),Q,1,ue,D]),te<=600&&B.push([q,ee+Q*.17-.3,J,.2,Q*.35+.6,.2,ue,4932411])}if(y&&(K||e.coverGrid?.length||b.length)){const L=p?84:160,te=Math.floor(me*.8),N=[];for(let Z=0;Z<L;Z++){const H=Z*(p?31:61)%L*2*Math.PI/L,W=Math.cos(H),j=Math.sin(H);let D=-1/0,q;const ee=[];for(let J=180;J<1740;J+=p?60:32){const Q=[a[0]+J*W,a[1]+J*j];if(!X(...Q)||k(Q,6))continue;const ue=P(Q,6,1800);if(!ue)continue;const be=(ue[1]+10)/J;be>D&&(D=be,q=Q),w&&J<1580&&ue[1]>8&&ee.length<11&&je(...Q)>=.105&&ee.push(Q)}q&&N.push({i:Z,c:W,s:j,centre:q,bands:ee.filter(J=>J!==q)})}for(let Z=0;Z<=11&&E.length<te;Z++)for(const{i:H,c:W,s:j,centre:D,bands:q}of N){if(E.length>=te)break;if(Z>q.length)continue;const ee=Z===0?D:q[(H+Z-1)%q.length],J=ee===D?p?3:6:p?1:2;for(let Q=0;Q<J&&E.length<te;Q++){const ue=(Q-(J-1)/2)*6.9+2*Math.sin(Q*5+H),be=V()*12-6;let he=[ee[0]-j*ue+W*be,ee[1]+W*ue+j*be];if(!X(...he)||k(he,6))continue;let ge=P(he,6,1800);if(!ge)continue;if(Z>0&&ye.contains(he)){const Je=((H+Q+Z)%2?1:-1)*(9+be*.48),Te=[he[0]+W*Je,he[1]+j*Je],fe=ye.contains(Te)&&!k(Te,6)&&P(Te,6,1800);fe&&Math.abs(fe[1]-ge[1])<7&&(he=Te,ge=fe)}const{isConifer:oe,color:de}=ce(he),[Me,we,Fe]=ge,De=11.5+V()*10;I.push([Me,we+De*.45,Fe,(oe?7.8:9.4)+V()*2.8,De,1,0,de]),E.push(he),T.add(he)}}}const G=E.length,ze={left:640},ve=ea(d).map(L=>Ys(L,null,ze));if(b.length||e.coverGrid?.length||K){const L=Math.min(me,E.length+(p?32:96)),te=(H,W)=>X(H,W,!0),N=[];for(const H of ve){if(H.bridge||H.tunnel||H.ramp||H.motorroad||!(H.width>=2&&H.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(H.roadClass))continue;let W=6;for(let j=1;j<H.points.length;j++){const[D,q]=H.points[j-1],ee=H.points[j][0]-D,J=H.points[j][1]-q,Q=Math.hypot(ee,J);if(Q>0&&Q<2e3){for(;W<Q;W+=11)for(const ue of[-1,1]){const be=ue*(H.width/2+5.7),he=[D+(W*ee-be*J)/Q,q+(W*J+be*ee)/Q],ge=U(he);ge>142&&ge<480&&N.push({p:he,dist:ge,ux:ee/Q,uy:J/Q})}W-=Q}}}let Z=0;for(const{p:H,ux:W,uy:j}of N.sort((D,q)=>D.dist-q.dist)){if(E.length>=L||++Z>1200)break;const[D,q]=H;te(D,q)&&te(D-2*W,q-2*j)&&te(D+2*W,q+2*j)&&ne(H,600,!0)}}const Pe=w?3800:2300;if(K||b.length||e.coverGrid?.length)for(let L=0;L<Pe&&E.length<me;L++){const te=L*2.39996323,N=145+450*V(),Z=a[0]+N*Math.cos(te),H=a[1]+N*Math.sin(te);if(!X(Z,H))continue;const W=4+Math.floor((w?10:9)*V());for(let j=0;j<W;j++){const D=Z+V()*34-17,q=H+V()*24-12;X(D,q)&&ne([D,q])}}if(w)for(let L=0;L<5400&&E.length<me;L++){const te=(L+317)*2.39996323,N=220+1360*Math.sqrt(V()),Z=a[0]+N*Math.cos(te),H=a[1]+N*Math.sin(te);if(je(Z,H)<.1||le(Z,H)<=8||!X(Z,H))continue;const W=2+Math.floor(4*V());for(let j=0;j<W&&E.length<me;j++){const D=Z+V()*36-18,q=H+V()*36-18;je(D,q)>=.095&&X(D,q)&&ne([D,q],1650)}}const ke=Rn(a,601);E.forEach((L,te)=>{U(L)<=606&&ke.add({points:[L,L]},I[te][3]/2,!0)});const Ce=(L,te)=>{if(ke.blocked(L,te))return;const N=P(L,te,600,0);return N&&{y:N[1]}};for(const L of ve){if(O.length>=(p?28:70))break;const te=L.width||5;if(L.bridge||L.tunnel||L.ramp||L.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(L.roadClass)||te<2||te>17||!L.points?.length)continue;let N=Ds,Z=0,H;for(let W=1;W<L.points.length;W++){const[j,D]=L.points[W-1],q=L.points[W][0]-j,ee=L.points[W][1]-D,J=Math.hypot(q,ee);if(J>0&&J<3e3){for(;N<J&&!(O.length>=(p?28:70));N+=Tt,Z+=Tt){const Q=Fs(te),ue=[j+(N*q-Q*ee)/J,D+(N*ee+Q*q)/J];if(U(ue)+wn<=mo){const De=t.find(Te=>Te.sign===1&&Te.width===te&&Te.roadClass===L.roadClass&&Math.hypot(Te.en[0]-ue[0],Te.en[1]-ue[1])<.01);if(!De){H=null;continue}const Je={...De,station:Z,near:!0};H&&!H.near&&Jo(H,Je,Ce,B,4),H=Je;continue}const be=P(ue,wn,600,0);if(!be||O.some(De=>Math.hypot(De[0]-ue[0],De[1]-ue[1])<28))continue;O.push(ue);const[he,ge,oe]=be,de=10.9+.9*Math.sin(ue[0]+ue[1]),Me=Math.PI/2-Math.atan2(ee,q)-i*Math.PI/180;_.push([he,ge+de*.5-.35,oe,.34,de+.7,.34,Me,7960171]),B.push([he,ge+de-.6,oe,2.3,.22,.22,Me,5262920]);const we=[-.91,-.49,.49,.91].map(De=>[he+Math.cos(Me)*De,ge+de-.37,oe-Math.sin(Me)*De,.13,.24,.13,0,7831413]);B.push(...we);const Fe={station:Z,angle:Me,sign:1,en:ue,top:ge+de-.25,studs:we};Jo(H,Fe,Ce,B,4),H=Fe}N-=J}}}function Be(L,te){L.name=te,L.userData.siteBackdrop=L.userData.__noGtao=!0;const N=L.material.userData.crownLayer?I.reduce((Z,H)=>Math.max(Z,H[1]),-1/0)+190:56;L.onBeforeRender=(Z,H,W)=>{L.geometry.setDrawRange(0,W.matrixWorld.elements[13]>=N?0:1/0)},A.add(L)}function Ie(L,te,N,Z=fa(16777215)){const H=new yn(te,Z,L.length),W=new xa,j=new Ee;L.forEach(([D,q,ee,J,Q,ue,be,he],ge)=>{W.position.set(D,q,ee),W.scale.set(J,Q,ue),L[ge][9]?W.quaternion.copy(L[ge][9]):W.rotation.set(0,be,0),W.updateMatrix(),H.setMatrixAt(ge,W.matrix),H.setColorAt(ge,j.set(he))}),Be(H,N)}const Ue={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(I.length){const L=new zn;L.setAttribute("stand",new ks(new Float32Array(ie),3)),Ie(I,L,"원경 수관",yc(y?Ue[u]??Ue.clear:0,l==="winter"))}_.length&&Ie(_,new Zo(.5,.5,1,16),"원경 전주 몸통"),B.length&&Ie(B,new Ko,"원경 줄기와 전주");const Ze=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),Ge=[];for(const L of v){if(Ge.length>(p?3500:9600))break;if(Ze.has(L)||!(L.height>0&&L.height<=650)||!L.points?.length||L.points.some(W=>U(W)<140||U(W)>600))continue;const te=Ct(L,C,96);if(!te)continue;const N=te.rings.flat(),Z=N.map(([W,j])=>n?.(W,j)??0),H=Z.reduce((W,j)=>W+j,0)/Z.length+Number(L.height);if(!(!Number.isFinite(H)||Math.max(...Z)>=H)){for(const W of te.faces)for(const j of W)Ge.push(N[j][0],H,N[j][1]);for(const W of te.rings)for(let j=0;j<W.length;j++){const[D,q]=W[j],[ee,J]=W.at(j-1),Q=Math.min(n?.(D,q)??0,n?.(ee,J)??0)-.5;Ge.push(D,Q,q,D,H,q,ee,H,J,D,Q,q,ee,H,J,ee,Q,J)}Ze.add(L)}}if(Ge.length){const L=new At;L.setAttribute("position",new Qe(Ge,3)),L.computeVertexNormals(),Be(new vt(L,fa(10328718,un)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:E.length,poles:O.length,ridgeTrees:G},{group:A,dispose(){A.removeFromParent();for(const L of A.children)L.dispose?.(),L.geometry.dispose(),L.material.dispose();A.clear()}}):null}function Mc(e,t,r,n,i){const a=new Map,s=new Map,f=new Map,c=i?1:-1;for(let u=0;u<t.length/3;u++){const h=c*t[3*u],p=-t[3*u+1],g=t[3*u+2];for(const d of e)g>d.h&&d.contains(h,p)&&a.set(u,Math.min(a.get(u)??1/0,d.h))}if(!a.size)return n;const o=[],l=(u,h,p)=>{if(t[3*u+2]===p)return u;if(t[3*h+2]===p)return h;u>h&&([u,h]=[h,u]);const g=u===h?s:f,d=u+","+h;if(g.has(d))return g.get(d);const m=u===h?0:(p-t[3*u+2])/(t[3*h+2]-t[3*u+2]),x=(v,y,w)=>v[y*u+w]*(1-m)+v[y*h+w]*m,b=t.length/3;return t.push(x(t,3,0),x(t,3,1),p),r.push(x(r,2,0),x(r,2,1)),g.set(d,b),b};for(let u=0;u<n.length;u+=3){const h=n[u],p=n[u+1],g=n[u+2];if(!a.has(h)&&!a.has(p)&&!a.has(g)){o.push(h,p,g);continue}const d=Math.min(a.get(h)??1/0,a.get(p)??1/0,a.get(g)??1/0),m=[h,p,g],x=[],b=[];for(let v=0;v<3;v++){const y=m[v],w=m[(v+1)%3],z=t[3*y+2]-d,S=t[3*w+2]-d;if(z<=0&&x.push(y),z>=0&&b.push(l(y,y,d)),z*S<0){const M=l(y,w,d);x.push(M),b.push(M)}}for(const v of[x,b])for(let y=2;y<v.length;y++)o.push(v[0],v[y-1],v[y])}return o}function kc(e,t,r,n){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[l,u]of t[0])i=Math.min(i,l),a=Math.max(a,l),s=Math.min(s,u),f=Math.max(f,u);if(Math.max(-i,a,-s,f)>=cn-n)return;const c={points:t[0],holes:t.slice(1)},o=(l,u)=>l>=i&&l<=a&&u>=s&&u<=f&&Ve(c,[l,u],!0)===0;for(let l=Math.ceil(i/n)*n;l<=a;l+=n)for(let u=Math.ceil(s/n)*n;u<=f;u+=n)if(e(l,u)>r-.1&&o(l,u)){(e.caps??=[]).push({h:r-.1,contains:o});return}}const kt=256;let qa;function Sc(){const e=new Uint8Array(kt*kt*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*kt,a=r()*kt,s=4+r()*9,f=115+r()*112,c=40+155*r();for(let o=Math.floor(a-s);o<=a+s;o++)for(let l=Math.floor(i-s);l<=i+s;l++){const u=(l-i)/s,h=(o-a)/s,p=u*u+h*h;if(p>.9+r()*.19)continue;const g=4*((o+kt)%kt*kt+(l+kt)%kt),d=f*(.54+.38*Math.sqrt(Math.max(0,1-p))-.24*u+.18*h)*(.82+r()*.25);e[g]=Math.min(255,d),e[g+2]=c}}return e}function ei(){qa??=Sc();const e=new Cn(qa,kt,kt);return e.wrapS=e.wrapT=On,e.generateMipmaps=!0,e.minFilter=fn,e.magFilter=Gt,e.needsUpdate=!0,e}const Xa={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function ti(e,t){const r=new ot(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(Xa[a]||Xa.summer),s==="snow"?r.lerp(new ot(1.16,1.18,1.22),.42):s==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=ei(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},r}const ni=1520,St=1024,En=St/ni,Vo=new WeakMap;function zc(e){const t=new Uint8Array(St*St);let r=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*En*.5));for(let s=1;s<n.length;s++){let[f,c]=n[s-1],[o,l]=n[s];const u=Math.abs(o-f)<Math.abs(l-c);u&&([f,c]=[c,f],[o,l]=[l,o]),f>o&&([f,c,o,l]=[o,l,f,c]);const h=(o-f)*En,p=(l-c)*En;if(!(h>0))continue;const g=h*h+p*p;f=f*En+(St-1)/2,c=c*En+(St-1)/2;const d=Math.max(0,Math.ceil(f-a-1)),m=Math.min(St-1,f+h+a+1);for(let x=d;x<=m;x++){const b=c+p*Math.min(1,Math.max(0,(x-f)/h)),v=(a+1)*1.415,y=Math.max(0,Math.ceil(b-v)),w=Math.min(St-1,b+v);for(let z=y;z<=w;z++){if(--r<0)return null;const S=Math.max(0,Math.min(1,((x-f)*h+(z-c)*p)/g)),M=Math.sqrt((x-f-h*S)**2+(z-c-p*S)**2),k=u?x*St+z:z*St+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-M))))}}}}return t}function Cc(e){if(!e?.length)return null;Vo.has(e)||Vo.set(e,zc(e));const t=Vo.get(e);if(!t)return null;const r=new Cn(t,St,St,zs);return r.generateMipmaps=!0,r.minFilter=fn,r.magFilter=Gt,r.needsUpdate=!0,r}function Ac(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),s=r*Math.PI/180,f=Math.cos(s),c=Math.sin(s),o=t?.coverGrid;if(o)for(let l=0;l<i.count;l++){const u=i.getX(l),h=i.getY(l),p=n[0]+u*f+h*c,g=n[1]-u*c+h*f;a[3*l]=Math.round(Zt(o,p,g)*255),a[3*l+1]=Math.round(Zt(o,p,g,"field")*255),a[3*l+2]=Math.round(Zt(o,p,g,"grass")*255)}e.setAttribute("siteCover",new jn(a,3,!0))}function jc(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255),n=e.siteGridCount??t.count;let i=1;for(;i<n&&t.getX(i)===t.getX(0);)i++;if(i>2&&n%i===0){const a=n/i;for(let s=0;s<n;s++){const f=Math.floor(s/i),c=s%i,o=t.getZ(s),l=t.getX(s),u=t.getY(s);let h=0;for(let p=-1;p<=1;p+=2){let g=0,d=0;for(let m=0;m<3;m++){const b=p*(m===0?1:m===1?3:8),v=s+b*i,y=s+b;f+b>=0&&f+b<a&&(g=Math.max(g,(t.getZ(v)-o)/Math.abs(t.getX(v)-l))),c+b>=0&&c+b<i&&(d=Math.max(d,(t.getZ(y)-o)/Math.abs(t.getY(y)-u)))}h+=Math.min(1,g)+Math.min(1,d)}r[s]=Math.round(255*(1-.23*h))}}e.setAttribute("siteSky",new jn(r,1,!0))}const Ya={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},$a={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Uc=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Pc=`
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
    float tail=smoothstep(${zt-12}.,${zt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${tr}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*nr).toFixed(3)};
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
`;function Bc(e,{w:t,d:r,grain:n,data:i,geometry:a,shore:s,weather:f="clear",season:c="summer",night:o,sun:l,groundSun:u,bearing:h=180,offset:p=[0,0]}){const g=e.material,d=g.clone();jc(a);const m=Cc(i?.distantRoads),x=ei(),b=h*Math.PI/180,v=new Float32Array([Math.cos(b),Math.sin(b),...p]),y=k=>{const C=new Ee(k);return f==="snow"&&C.lerp(new Ee(14937070),.81),f==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new Ee(3687519)),{value:C}},[w,z,S,M]=(Ya[c]||Ya.summer).map(y);return d.customProgramCacheKey=()=>g.customProgramCacheKey()+"|site-plane-1",d.onBeforeCompile=function(k,C){g.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:m},sitePaving:y(7567226),siteShore:{value:s||null},siteSand:y(14929832),siteGrid:{value:v},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new Wt(t/2,r/2)},siteSunDir:u||{value:new ot(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:z,siteGrass:S,siteSoil:M,siteHaze:{value:new Ee(Bs(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:$a[f]??$a.clear}}),k.vertexShader=Uc+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Pc+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=d,()=>{e.material===d&&(g.map=d.map,e.material=g),m?.dispose(),x.dispose(),d.dispose()}}function Ic(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let s,f;const c={minimum:-1/0,ground:0};return(o,l)=>{if(o===s&&l===f||(s=o,f=l,c.minimum=-1/0,c.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(l)))return c;const u=o<0?-1:1,h=l<0?-1:1;let p=n-(o<0?1:0),g=i-(l<0?1:0),d=0;function m(x,b){c.minimum=Math.max(c.minimum,(b-.2)/x+1.7),x===1&&(c.ground=b)}for(;p>=0&&p+1<e.length&&g>=0&&g+1<a;){const x=o===0?1/0:e[o>0?p+1:p]/o,b=l===0?1/0:t[l>0?g+1:g]/l,v=Math.min(x,b,1),y=e[p+1]-e[p],w=t[g+1]-t[g],z=p*a+g,S=r.getZ(z),M=r.getZ(z+a+1),k=o/y-l/w;if(k!==0){const A=(e[p]/y-t[g]/w)/k;A>d&&A<v&&m(A,S+(M-S)*(o*A-e[p])/y)}const C=(o*v-e[p])/y,U=(l*v-t[g])/w,P=r.getZ(z+(C>U?a:1));if(m(v,S*(1-Math.max(C,U))+P*Math.abs(C-U)+M*Math.min(C,U)),v===1)break;x<=b&&(p+=u),b<=x&&(g+=h),d=v}return c}}const Ke=16,Ln=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Dc({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...r);if(!Number.isFinite(f))return null;const c=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&!w.channel&&w.points?.length>2).map(w=>{let z=1/0,S=1/0,M=-1/0,k=-1/0;for(const[C,U]of w.points)z=Math.min(z,C),M=Math.max(M,C),k=Math.max(k,U),S=Math.min(S,U);return{a:w,l:z-44,b:S-44,r:M+44,t:k+44}}),o=t*Math.PI/180,l=Math.cos(o),u=Math.sin(o),h=s?cn/Ke:16,p=2*h+1,g=new Float32Array(p*p),d=s?Ha(e.coast,r,t,Ke):null,m=s&&e.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,x=Ha(m,r,t,Ke);let b=0;function v(w,z){const S=Math.hypot(w,z);if(S>=2064||d?.(w,z))return 0;const M=r[0]-w*l-z*u,k=r[1]+w*u-z*l,C=Math.max(Math.abs(w)-n/2,Math.abs(z)-i/2);let U=Ln((C-Ke)/32);if(s&&(U*=Ln((2064-S)/220)),x?.(w,z)&&(U*=.12),s||(U*=Ln((243-S)/55)*Ln((224-Math.max(Math.abs(M),Math.abs(k)))/45)),!U)return 0;for(const{a:_,l:O,b:E,r:R,t:V}of c){if(M<O||M>R||k<E||k>V)continue;const K=Math.sqrt(Ve(_,[M,k],!0));if(U=Math.min(U,Ln((K-23)/21)),U===0)break}if(!U)return 0;const P=S>2e3?2e3/S:1,A=r[0]+(M-r[0])*P,I=r[1]+(k-r[1])*P,B=e.edgeWeight?.(A,I)??1;return B?((e.surfaceElevation??e.elevation)(A,I)-f)*B*U:0}for(let w=-h;w<=h;w++)for(let z=-h;z<=h;z++){const S=v(w*Ke,z*Ke);if(!Number.isFinite(S))return null;g[(w+h)*p+z+h]=S,b=Math.max(b,Math.abs(S))}if(s&&b>=6&&vc({grid:g,step:Ke,extent:h,span:p,data:a,offset:r,bearing:t,w:n,d:i,protectedAt:(w,z)=>{if(d?.(w,z)||x?.(w,z))return!0;const S=[r[0]-w*l-z*u,r[1]+w*u-z*l];return c.some(({a:M})=>Ve(M,S,!0)<44**2)||a.land?.some(M=>["field","wood","beach","water"].includes(M.kind)&&M.points?.length&&Ve(M,S,!0)===0)}}),!s&&b<.25)return null;function y(w,z){if(s&&Math.max(Math.abs(w),Math.abs(z))>=cn){const I=v(w,z);return Number.isFinite(I)?I:0}const S=w/Ke+h,M=z/Ke+h,k=Math.floor(S),C=Math.floor(M);if(k<0||k>=p-1||C<0||C>=p-1)return 0;const U=S-k,P=M-C,A=k*p+C;return(1-Math.max(U,P))*g[A]+Math.min(U,P)*g[A+p+1]+(U>P?(U-P)*g[A+p]:(P-U)*g[A+1])}return s&&(y.connected=!0,y.limitRoof=(w,z)=>kc(y,w,z,Ke)),y}function bo(e,t,r,n,i){let a=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=cn&&(a=Math.min(a,e((t+n)/2,(r+i)/2)));for(let s=0;s<3;s++){const f=s===0?t:s===1?r:t-r,c=s===0?n:s===1?i:n-i,o=Math.max(f,c);for(let l=(Math.floor(Math.min(f,c)/Ke)+1)*Ke;l<o;l+=Ke){const u=(l-f)/(c-f);a=Math.min(a,e(t+(n-t)*u,r+(i-r)*u))}}return a}function yo(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([c])=>c!=="normal"),n=r.map(()=>[]),i=e.attributes.position,a=c=>r.flatMap(([,o])=>Array.from(o.array.subarray(c*o.itemSize,(c+1)*o.itemSize))),s=c=>{let o=0;for(let l=0;l<r.length;l++){const u=r[l][1].itemSize;for(let h=0;h<u;h++,o++)n[l].push(o===1?c[o]+t(c[0],c[2]):c[o])}};function f(c,o){if(o===3){for(let b=2;b<c.length;b++)s(c[0]),s(c[b-1]),s(c[b]);return}const l=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of c)u=Math.min(u,l(b)),h=Math.max(h,l(b));const p=Math.round((u+h)/(2*Ke))*Ke;if(p<=u+1e-5||p>=h-1e-5)return f(c,o+1);const g=[],d=[];let m=c.at(-1),x=l(m)-p;for(const b of c){const v=l(b)-p;if(x*v<0){const y=x/(x-v),w=m.map((z,S)=>z+(b[S]-z)*y);g.push(w),d.push(w)}v<=0&&g.push(b),v>=0&&d.push(b),m=b,x=v}g.length>=3&&f(g,o),d.length>=3&&f(d,o)}for(let c=0;c<i.count;c+=3)f([a(c),a(c+1),a(c+2)],0);r.forEach(([c,o],l)=>e.setAttribute(c,new jn(new o.array.constructor(n[l]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Fc(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let a=0;a<r.length;a+=3){const s=3*r[a],f=3*r[a+1],c=3*r[a+2],o=t[c]-t[f],l=t[c+1]-t[f+1],u=t[c+2]-t[f+2],h=t[s]-t[f],p=t[s+1]-t[f+1],g=t[s+2]-t[f+2],d=l*g-u*p,m=u*h-o*g,x=o*p-l*h;for(let b=a;b<a+3;b++){const v=3*r[b];n[v]+=d,n[v+1]+=m,n[v+2]+=x}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],c=n[a+2],o=1/(Math.sqrt(s*s+f*f+c*c)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=c*o}const i=new jn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function wa(e,t,r=!1,n=!1){const{width:i,height:a}=e.parameters,s=t.connected?cn/Ke:16,f=v=>{if(t.connected)return Qs(n?Math.max(v/2,2112):v/2,Ke);const y=[-v/2];for(let w=-s;w<=s;w++)Math.abs(w*Ke)<v/2&&y.push(w*Ke);return y.push(v/2),y},c=f(i),o=f(a),l=[],u=[],h=[],p=o.length;function g(v,y){const w=r?v:-v,z=-y,S=l.length/3;return l.push(w,z,t(v,y)),u.push(w/i+.5,z/a+.5),S}for(const v of c)for(const y of o)g(v,y);function d(v,y,w){r?h.push(v,w,y):h.push(v,y,w)}for(let v=0;v<c.length-1;v++)for(let y=0;y<p-1;y++){const w=v*p+y,z=w+p,S=w+p+1,M=w+1,k=c[v],C=o[y],U=c[v+1],P=o[y+1];if(U-k===Ke&&P-C===Ke||Math.max(Math.abs(k),Math.abs(C),Math.abs(U),Math.abs(P))>s*Ke){d(w,z,S),d(w,S,M);continue}const A=Ke*(Math.floor(k/Ke)-Math.floor(C/Ke));if(k-P>=A||U-C<=A){d(w,z,S),d(w,S,M);continue}const I=[[w,k,C],[z,U,C],[S,U,P],[M,k,P]],B=[],_=[];for(let O=0;O<4;O++){const[E,R,V]=I[O],[,K,Y]=I[(O+1)%4],ae=R-V-A,ie=K-Y-A;if(ae>=0&&B.push(E),ae<=0&&_.push(E),ae*ie<0){const ce=g(R+(K-R)*ae/(ae-ie),V+(Y-V)*ae/(ae-ie));B.push(ce),_.push(ce)}}for(const O of[B,_])for(let E=2;E<O.length;E++)d(O[0],O[E-1],O[E])}const m=new At,x=l.length/3,b=t.caps?Mc(t.caps,l,u,h,r):h;return b!==h&&(m.siteGridCount=x),m.setAttribute("position",new Qe(l,3)),m.setAttribute("uv",new Qe(u,2)),m.setIndex(b),Fc(m),m.parameters={...e.parameters},n&&!r&&(m.orbitSurface=Ic(c,o,m.attributes.position)),m}function Rc(e,t,r){if(!t)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,c=wa(f,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&r?.grain&&s.material?.isMeshBasicMaterial&&(Ac(c,r),o=Bc(s,{...r,geometry:c})),n.set(s,{original:f,placed:c,reset:o}),s.geometry=c}const a=s=>i(s.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:f,placed:c,reset:o}]of n)o?.(),s.geometry===c&&(s.geometry=f),c.dispose();n.clear()}}function Ka(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,s,f=!1)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(c>=0&&o>=0&&c<t&&o<t))return null;const l=4*(c+o*t),u=i[l],h=i[l+1],p=i[l+2];return i[l+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>p*1.16&&h-p>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>p*1.05&&h-p>4}}catch{return null}finally{r.width=r.height=0}}const Nn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),To=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(Nn),Xt=mo;function Ec({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:f,renderer:c,season:o,layout:l,sun:u,weather:h,night:p}={}){if(!e||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const g=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,d=xi(g),m=c?.capabilities?.maxTextureSize??4096;if(d<2||m<1024)return null;const x=d===2||m<2048,b=x?6:12,v=x?28:64,y=j=>Jt(j,n,i),w=r||l?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Nn),{visual:M}=ia({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Hs(M,y,a,s,i),C=To(z.buildings,e.buildings,e.extra),U=To(z.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(Nn),A=[...U.filter(j=>j.kind==="wood"),...P],I=U.filter(j=>j.kind==="field"),B=(j,D)=>{if(!r&&!l?.level)return 0;const q=w(j+4,D),ee=w(j-4,D),J=w(j,D+4),Q=w(j,D-4);return[q,ee,J,Q].every(Number.isFinite)?Math.hypot(q-ee,J-Q)/8:0};let _=P.length>0;if(!_&&(r||l?.level))for(let j=0;j<16;j++){const D=j*Math.PI/8;if(B(85*Math.cos(D),85*Math.sin(D))>=.14){_=!0;break}}const O=x?_?108:38:_||A.length?320:180,E=[],R=[],V=[],K=[],Y=[];function ae(j,D=0,q=!0,ee=!1){let J=1/0,Q=-1/0,ue=1/0,be=-1/0;for(const[oe,de]of j.points)J=Math.min(J,oe),Q=Math.max(Q,oe),ue=Math.min(ue,de),be=Math.max(be,de);const[he,ge]=i;he<J-Xt-D||he>Q+Xt+D||ge<ue-Xt-D||ge>be+Xt+D||E.push({row:j,l:J-D,r:Q+D,b:ue-D,t:be+D,pad:D,closed:q,fence:ee})}for(const j of[...C,...(e.distantBuildings||[]).filter(Nn)])ae(j,.45);for(const j of[...U,...(t?.coast||[]).filter(Nn)])(!j.kind||j.ocean||["water","beach"].includes(j.kind))&&ae(j,1);for(const j of To(z.roads,M.roads,e.distantRoads))ae(j,(j.width||5)/2+.45,!1);for(const j of k)ae({points:[j.a,j.b]},j.width/2+.22,!1,j.kind==="fence");for(const j of e.gates||[])ae({points:[j]},2.5,!1);for(const j of e.gaps||[])ae({points:[[j.west,j.north],[j.east,j.north],[j.east,j.south],[j.west,j.south]]});l?.group?.traverse?.(j=>{for(const D of j.userData.treeShadows||[])R.push(D)});function ie(j,D,q=!1,ee=!1,J=null){const[Q,ue]=j,[be,he]=y(j);if(Math.hypot(be,he)+D>Xt||Math.max(Math.abs(Q),Math.abs(ue))+D>zt||Math.abs(be)<a/2+15+D&&Math.abs(he)<s/2+15+D)return;for(const we of E){if(Q+D<we.l||Q-D>we.r||ue+D<we.b||ue-D>we.t||q&&we.fence)continue;if((we.row.points.length===1?(Q-we.row.points[0][0])**2+(ue-we.row.points[0][1])**2:Ve(we.row,j,we.closed))<=(we.pad+D)**2)return}const ge=ee?.61:1;if(R.some(we=>we!==J&&(we.x-be)**2+(we.z-he)**2<((we.r+D)*ge+(ee?0:.28))**2))return;const oe=w(be,he);if(!Number.isFinite(oe))return;const de=ee?1.35:.65,Me=ee?.35:.1;for(const[we,Fe]of[[D,0],[0,D],[-D,0],[0,-D]]){const De=w(be+we,he+Fe);if(!Number.isFinite(De)||Math.abs(De-oe)>D*de+Me)return}return{x:be,y:oe,z:he,r:D,phase:Q*2.137+ue*4.711}}let ce=0;const me=k.filter(j=>j.kind==="fence").sort((j,D)=>{const q=((j.a[0]+j.b[0])*.5-i[0])**2+((j.a[1]+j.b[1])*.5-i[1])**2,ee=((D.a[0]+D.b[0])*.5-i[0])**2+((D.a[1]+D.b[1])*.5-i[1])**2;return q-ee}),ye=x?2.4:2;for(const j of me){if(ce>=v)break;const[D,q]=j.a,ee=j.b[0]-D,J=j.b[1]-q,Q=Math.hypot(ee,J),ue=Math.max(1,Math.ceil(Q/ye)),be=j.height??1.4,he=j.agri?.075:.095,ge=j.agri?4020292:5988711,oe=j.agri?6060131:9212568;for(let de=0;de<=ue&&ce<v;de++){const Me=ie([D+ee*de/ue,q+J*de/ue],.12,!0);if(!Me)continue;const{x:we,y:Fe,z:De}=Me;R.push(Me),ce++,K.push([we,Fe+be*.5-.11,De,he,be+.22,he,0,ge],[we,Fe+be+.02,De,he*1.34,.06,he*1.34,0,oe])}}const re=(j,D)=>j[0]-D[0]||j[1]-D[1],je=ea(S);let le=je;je.length===S.length?M.roads!==S&&(le=ea(M.roads)):je.some(j=>j.points.length>2)&&(le=ia({roads:je}).visual.roads);const X=[],se=[];for(const j of le){if(j.bridge||j.tunnel||j.ramp||j.motorroad||!["minor","service","tertiary","secondary"].includes(j.roadClass)||!(j.width>=2&&j.width<=14)||V.length>=b)continue;let D=Ds,q=0,ee;const J=j.points.reduce((Q,ue,be,he)=>be?Q+Math.hypot(ue[0]-he[be-1][0],ue[1]-he[be-1][1]):0,0);for(let Q=1;Q<j.points.length&&V.length<b;Q++){const[ue,be]=j.points[Q-1],he=j.points[Q][0]-ue,ge=j.points[Q][1]-be,oe=Math.hypot(he,ge);if(oe>0&&oe<2e3){for(;D<oe&&V.length<b;D+=Tt)if(!(q+D<4||J-q-D<4)&&!(D<4&&Q>1&&!Qo(j.points[Q-2],j.points[Q-1],j.points[Q]))&&!(oe-D<4&&Q+1<j.points.length&&!Qo(j.points[Q-1],j.points[Q],j.points[Q+1])))for(const de of[1,-1]){const Me=de*Fs(j.width),we=[ue+(D*he-Me*ge)/oe,be+(D*ge+Me*he)/oe];if(de===1&&Math.hypot(we[0]-i[0],we[1]-i[1])+wn>Xt)break;const Fe=ie(we,wn);if(!Fe||V.some(et=>Math.hypot(et.x-Fe.x,et.z-Fe.z)<23))continue;const{x:De,y:Je,z:Te}=Fe,fe=8.65+.36*Math.sin(De+Te),tt=-Math.atan2(ge,he)-n*Math.PI/180+Math.PI/2;V.push(Fe),K.push([De,Je+fe/2-.3,Te,.21,fe+.6,.21,0,10328462,!0],[De,Je+fe-.43,Te,2.15,.13,.13,tt,7169886]);for(const et of[-.91,-.49,.49,.91])K.push([De+Math.cos(tt)*et,Je+fe-.25,Te-Math.sin(tt)*et,.11,.24,.11,0,7831413]);const We={pos:Fe,en:we,sign:de,angle:tt,width:j.width,roadClass:j.roadClass,station:q+D,top:Je+fe-.13,studs:K.slice(-4)};if(Jo(ee,We,(et,$)=>ie(et,$,!1,!1,ee.pos),K)&&X.push({points:[ee.en,we],bottom:Math.min(ee.top,We.top)-.62}),ee=We,se.push(We),de===1&&Math.hypot(De,Te)>mo-Tt-wn)for(const et of[-Tt,Tt]){if(We.station+et<0||We.station+et>J)continue;const $=[we[0]+et*he/oe,we[1]+et*ge/oe],[pe,xe]=y($);if(Math.hypot(pe,xe)+wn<=mo)continue;const Xe=w(pe,xe);Number.isFinite(Xe)&&X.push({points:[we,$],bottom:Math.min(We.top,Xe+9.75)-.62})}R.push(Fe);break}q+=oe,D-=oe}}}const T=Ka(f?.near),ne=Ka(f?.far),G=(j,D,q=!1)=>T?.(j,D,q)??ne?.(j,D,q),ze=(j,D)=>j.some(q=>Ve(q,D,!0)===0),ve=U.filter(j=>j.kind==="grass").concat(A.flatMap(j=>(j.holes||[]).map(D=>({points:D}))));let Pe=13791;const ke=()=>(Pe=Pe*16807%2147483647)/2147483647;function Ce(j,D,q=!1,ee=!1){if(!ee&&(Ps(e.coverGrid,j,D)||I.some(Q=>Ve(Q,j,!0)<=D*D)))return;const J=ie(j,D,!1,q);if(J){for(const Q of X)if(Ve(Q,j,!1)<(D+1.1)**2&&(J.cap=Math.min(J.cap??1/0,Q.bottom-J.y-1.85),J.cap<2))return;return J}}function Be(j,D=!1){R.push(j);const{x:q,y:ee,z:J,r:Q}=j,ue=D?.58+Q*(.64+.46*ke()):.48+Q*(.55+.5*ke()),be=D?Q*(.76+.22*ke()):Q*(.72+.28*ke());Y.push([q,ee-.15,J,Q,ue,be,ke()*6.283,new Ee(.72+.24*ke(),.75+.22*ke(),.7+.22*ke()),D?1:0,null,j.cap,j.phase])}const Ie=[];for(const j of le){if(j.bridge||j.tunnel||j.ramp||j.motorroad||!(j.width>=2&&j.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(j.roadClass))continue;const D=[];let q=6;for(let ee=1;ee<j.points.length;ee++){const[J,Q]=j.points[ee-1],ue=j.points[ee][0]-J,be=j.points[ee][1]-Q,he=Math.hypot(ue,be);if(he>0&&he<2e3){for(;q<he;q+=11){const ge=q;for(const oe of[-1,1]){const de=oe*(j.width/2+3.1),Me=[J+(ge*ue-de*be)/he,Q+(ge*be+de*ue)/he],we=Math.hypot(Me[0]-i[0],Me[1]-i[1]);we<Xt&&D.push({p:Me,dist:we})}}q-=he}}D.sort((ee,J)=>ee.dist-J.dist||re(ee.p,J.p)),D.forEach((ee,J)=>Ie.push({...ee,rank:J}))}for(const{p:j}of Ie.sort((D,q)=>D.rank-q.rank||D.dist-q.dist||re(D.p,q.p))){if(Y.length>=(x?16:32))break;if(ze(I,j))continue;const D=Ce(j,1.32+ke()*1.15);!D||Y.some(([q,,ee])=>Math.hypot(D.x-q,D.z-ee)<8)||Be(D,Y.length%4===1)}const Ue=Y.length;let Ze=0;const Ge=Math.min(O-Y.length,x?24:84);for(const j of Hr(I,i,Xt,Ge)){const D=Ce(j,1.18,!1,!0);if(D&&(D.cap=Math.min(D.cap??1/0,3.1+.42*Math.sin(D.phase)),Be(D),++Ze>=Ge))break}const L=x?_?920:380:_||A.length?2600:1100;if(T||ne||A.length||e.coverGrid?.length||_)for(let j=0;j<L&&Y.length<O;j++){const D=j*2.399963,q=16+116*Math.sqrt(ke()),ee=i[0]+q*Math.cos(D),J=i[1]+q*Math.sin(D),Q=[ee,J],[ue,be]=y(Q),he=B(ue,be)>=.15,ge=ze(A,Q);if(!ge&&ze(ve,Q))continue;const oe=ge||Zt(e.coverGrid,ee,J)>=.52;if(!oe&&Zt(e.coverGrid,ee,J,"grass")>.5)continue;if(!oe){if(he&&!T&&!ne){if(C.some(Me=>Ve(Me,Q,!0)<225))continue}else if(!G(ee,J,he)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Me,we])=>G(ee+Me,J+we,he)).length<(he?2:3))continue}const de=Ce(Q,1.25+(oe?2.85:2.35)*ke(),oe||he);de&&Be(de,ke()<(he||ze(P,Q)?.54:.44))}if(!Y.length&&!K.length)return null;const te=new An,N=new xa,Z=new Ee;te.name="근경 식생·도로변 시설",te.userData.siteBackdrop=!0,te.userData.counts={trees:Y.length,roadside:Ue,poles:V.length,posts:ce},Ze&&(te.userData.counts.orchardTrees=Ze),te.position.set(a/2,0,s/2),te.scale.x=-1;function H(j,D,q,ee){const J=new yn(D,q,ee.length);J.name=j,J.receiveShadow=!0,J.userData.siteBackdrop=J.userData.__noGtao=!0,ee.forEach(([Q,ue,be,he,ge,oe,de,Me],we)=>{N.position.set(Q,ue,be),N.scale.set(he,ge,oe),ee[we][9]?N.quaternion.copy(ee[we][9]):N.rotation.set(0,de,0),N.updateMatrix(),J.setMatrixAt(we,N.matrix),J.setColorAt(we,Z.set(Me))}),D.morphAttributes.position&&(ee.forEach((Q,ue)=>J.setMorphAt(ue,{morphTargetInfluences:[Q[8]?1:0]})),J.morphTexture.needsUpdate=!0),te.add(J)}K.length&&H("도로변 전주·울타리 기둥",Jr(K),new ln,K);let W;if(Y.length){const j=ti(te,null);te.userData.applySeason({season:o});const D=[],q=[Y.filter(ee=>!ee[8]),Y.filter(ee=>ee[8]===1)];!Ze&&(!q[0].length||!q[1].length)&&(q[0]=Y.filter((ee,J)=>J%2===0),q[1]=Y.filter((ee,J)=>J%2===1));for(let ee=0;ee<2&&ee<Y.length;ee++){const J=q[ee];if(!J.length)continue;const Q=ee===1,ue=Ll(Q,x);let be=0;for(let ge=1;ge<ue.pos.length;ge+=3)be=Math.max(be,ue.pos[ge]);for(const ge of J)ge[10]&&(ge[4]=Math.min(ge[4],ge[10]/be)),D.push({x:ge[0],z:ge[2],r:ge[3],h:be*ge[4],evergreen:Q,phase:ge[11]});la(te,"근경 수목",ue,j,Q?"pine":"broad");const he=te.children.at(-1);te.remove(he),he.geometry.setAttribute("treePhase",new ks(Float32Array.from(J,ge=>ge[11]),1)),H(he.name,he.geometry,he.material,J)}if(delete te.userData.treeShadows,c?.domElement&&(W=Js([],D,w)),W){if(r||l?.level){const ee=W.mesh.geometry;W.mesh.geometry=wa(ee,w,!0),ee.dispose()}W.mesh.name="근경 수목 그림자",W.paint(h,p,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),te.add(W.mesh)}}return{group:te,poleEnds:se,dispose(){te.removeFromParent(),W&&(te.remove(W.mesh),W.dispose(),W=null);for(const j of te.children)j.dispose(),j.geometry.dispose(),j.material.dispose();te.clear()}}}const ua=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Vn=512,Wo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Lc=`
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
}`,_c=`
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
}`,Nc=`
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
}`;function Za(e,t){const r=new Cs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=Gt,n.magFilter=Gt,n.wrapS=Ba,n.wrapT=Ba,n.generateMipmaps=!1;return r}function Vc(e,t){const r=t?.image;if(!e?.render||!r?.width||!r?.height)return null;const n=Math.max(64,Math.min(1024,r.width>=512?r.width>>1:r.width)),i=Math.max(64,Math.min(1024,r.height>=512?r.height>>1:r.height)),a=Za(n,i),s=Za(n,i),f=new At;f.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3));const c=new Ni(-1,1,1,-1,0,1),o=new Vi,l=new vt(f,null);l.frustumCulled=!1,o.add(l);const u=new Bo({glslVersion:Io,vertexShader:Wo,fragmentShader:Lc,uniforms:{nearMap:{value:t},texel:{value:new Wt(1/r.width,1/r.height)}},depthTest:!1,depthWrite:!1}),h=new Bo({glslVersion:Io,vertexShader:Wo,fragmentShader:_c,uniforms:{featA:{value:s.textures[0]},featB:{value:s.textures[1]},stepUv:{value:new Wt(1/n,1/i)}},depthTest:!1,depthWrite:!1}),p=new Bo({glslVersion:Io,vertexShader:Wo,fragmentShader:Nc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Wt(1/n,0)}},depthTest:!1,depthWrite:!1}),g=e.getRenderTarget(),d=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(s),e.render(o,c),l.material=h,e.setRenderTarget(a),e.render(o,c),l.material=p,e.setRenderTarget(s),e.render(o,c),p.uniforms.srcA.value=s.textures[0],p.uniforms.srcB.value=s.textures[1],p.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(o,c)}catch{return a.dispose(),null}finally{e.setRenderTarget(g),e.autoClear=d,s.dispose(),u.dispose(),h.dispose(),p.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:n,height:i,bytes:n*i*4*2,dispose(){a.dispose()}}}const Tc=`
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
};`;async function Wc(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Tc],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const f=()=>{r?.removeEventListener("abort",c),i.terminate(),URL.revokeObjectURL(n)},c=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(r?.aborted){c();return}r?.addEventListener("abort",c,{once:!0}),i.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function Oc(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const c=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:r});if(!c.ok)throw new Error("material");const o=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function Gc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=ua.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await Wc(i,Vn,e)??await Oc(i,Vn,e),s=new Ti(a,Vn,Vn,ua.length);return s.wrapS=s.wrapT=On,s.generateMipmaps=!0,s.minFilter=fn,s.magFilter=Gt,s.anisotropy=t,s.needsUpdate=!0,s}function Hc(e,t,r,n){const i=e.domElement;let a,s=!1,f=t;const c={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new ot(...n.dir).normalize()}};let o=!1,l=!1,u=null;function h(x){l||(f=x,!(s||!x?.near?.texture)&&(u?.dispose(),u=Vc(e,x.near.texture),c.scanWeightA.value=u?.weightA??null,c.scanWeightB.value=u?.weightB??null,c.scanWeightsReady.value=u?1:0))}h(t);async function p(){const x=a=new AbortController,{signal:b}=x,v=setTimeout(()=>x.abort(),14e3);try{const y=e.capabilities.getMaxAnisotropy?.()||1,w=await Gc(b,y);if(l||b.aborted)throw w.dispose(),new Error("aborted");c.scanDetail.value=w,c.scanReady.value=1,i.dataset.groundDetail=`${Vn}x${ua.length}`,r()}catch{!l&&!s&&a===x&&(i.dataset.groundDetail="fallback")}finally{clearTimeout(v)}}function g(){a?.abort(),a=null,c.scanReady.value=c.scanWeightsReady.value=0,c.scanDetail.value?.dispose(),c.scanDetail.value=null,u?.dispose(),u=null,c.scanWeightA.value=c.scanWeightB.value=null,o&&delete i.dataset.groundDetail,o=!1}function d(){s=!0,g()}function m(){if(!(!s||l)){s=!1;try{h(f)}catch{u=null}r()}}return i.addEventListener?.("webglcontextlost",d),i.addEventListener?.("webglcontextrestored",m),{uniforms:c,updateAtlas(x){h(x)},consider(x){o||l||s||Math.abs(x.position.y)>260&&x.matrixWorld.elements[9]>.7||(o=!0,i.dataset.groundDetail="loading",p())},dispose(){l=!0,i.removeEventListener?.("webglcontextlost",d),i.removeEventListener?.("webglcontextrestored",m),f=null,g()}}}const Ja=`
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
`;async function qc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([bi(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:c}=new r().parse(i);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new Cn(a,s,f,Wi,c);return o.colorSpace=Oi,o.wrapS=On,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=fn,o.magFilter=Gt,o.needsUpdate=!0,new Gn({side:As,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new Ee},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Qa(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Xc({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,s=null,f=null,c=null,o=null,l,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function p(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",p);function g(){if(!c){const x=o=new AbortController;l=setTimeout(()=>x.abort(),12e3),c=qc(x.signal).then(b=>b&&(u||x.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(l))}return c}async function d(x,b=x){const v=s?.uniforms??n?.material?.uniforms,y=v?.night?.value||(v?.cover?.value??0)>.5;if(u||y||!n||i?.dataset?.aerial!=="active"||!Qa(x,b))return h(),!1;const w=++a,z=n.material,S=f||await g();if(!S||u||w!==a||i.dataset.aerial!=="active"||n.material!==z||!Qa(x,b))return!1;z!==S&&(s=z);const M=S.uniforms;return M.horizon.value.copy(s.uniforms?.horizon?.value??new Ee(12374749)),M.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),M.targetAlt.value=x.alt*Math.PI/180,n.material=S,r?.(),!0}function m(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",p),clearTimeout(l),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=c=o=null)}return{show:d,pause:h,dispose:m}}const es=[60,80],co=`smoothstep(${es[0]}.,${es[1]}.,length(blendView))`,Oo=new WeakMap;function oi(e){return Oo.has(e)||Oo.set(e,{value:0}),Oo.get(e)}function ts(e,t=0){oi(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Yc(e,t,r,n,i){const a=new Map;function s(c){const o=t?.__neoTexCache?.near,l=c?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!c.userData.siteBackdrop||a.has(c))return;const u=l.clone(),h=c.geometry.parameters,p=c.position,g=({position:d})=>new ot((d.x-p.x)/h.width,(d.z-p.z)/h.height,Math.max(d.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(d,m){l.onBeforeCompile.call(this,d,m),d.uniforms.yardAerialRadius=oi(e),d.vertexShader=`varying vec3 blendView;
`+d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(d.uniforms.yardKey={value:g(i[0])},d.uniforms.yardFill={value:g(i[1])},d.uniforms.yardRatio={value:new Wt(1,h.height/h.width)}),d.fragmentShader=d.fragmentShader.replace("#include <common>",`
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
      `)},c.material=u,a.set(c,()=>{c.material===u&&(c.material=l),u.dispose()})}for(const c of e.children)s(c);const f=c=>s(c.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const c of a.values())c();a.clear()}}const ha=Math.PI/180,$c=2*Math.PI*6378137,Kc=Math.atan(Math.sinh(Math.PI))/ha,Zc=19,Jc=(e,t)=>(e%t+t)%t,Vt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Qc(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function ef(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function ai(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function tf(e,t){return ai(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function si(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function ns(e,t,r,n,i){const{x:a,y:s,n:f,step:c}=Qc(e,t),o=n/c,l=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),p=Math.min(f,Math.ceil(s+o)),g=u-l,d=p-h;if(g<1||d<1||g>f||g*d>i)return null;const m=(v,y)=>ef(e,(v-a)*c,(s-y)*c),x=[];for(let v=h;v<p;v++)for(let y=l;y<u;y++){const w={z:t,x:Jc(y,f),y:v},z=[m(y,v),m(y+1,v),m(y+1,v+1),m(y,v+1)];x.push(si({tile:w,col:y-l,row:v-h,inner:r,outer:n,corners:z},w,[0,0,1]))}const b={z:t,columns:g,rows:d,metresPerTile:c,west:(l-a)*c,north:(s-h)*c,corners:[m(l,h),m(u,h),m(u,p),m(l,p)]};return{cells:x,bounds:b}}function nf(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=e||{},{longitude:c,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![c,o,n,i,a,...r].every(Number.isFinite)||Math.abs(c)>180||Math.abs(o)>Kc||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return Vt("invalid");const l=o*ha,u=n%360*ha,h=$c*Math.cos(l),p={metres:h,c:Math.cos(u),s:Math.sin(u),x:(c+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||p.y-a/h<0||p.y+a/h>1)return Vt("extent");const g=ns(p,Zc,0,i,f);if(!g)return Vt("budget");const d=g.cells;for(let m=s;m>=16;m--){const x=ns(p,m,i,a,f-d.length);if(!x)continue;const b=x.cells;return{mode:"aerial",reason:null,frame:p,nearRadius:i,farRadius:a,farZoom:m,near:d,far:b,nearGrid:g.bounds,farGrid:x.bounds,tiles:[...d,...b].map(v=>v.tile)}}return Vt("budget")}function of(e,t){if(e?.mode!=="aerial")return Vt(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return Vt("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],f=r[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Vt("missing");if(!ai(s.tile,f.tile))return Vt("mismatch");const c=tf(s.tile,f.source);if(!c)return Vt("mismatch");i.push(si(s,f.source,c))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function af(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function sf({z:e,x:t,y:r}){const n=af(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const _t=({z:e,x:t,y:r})=>[e,r,t].join("/"),$n=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function Co(e){try{e?.close()}catch{return!1}}async function rf(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await r(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(Co(f),null):f}function lf(e,t,r){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){Co(o);return}a=!0,clearTimeout(c),r.delete(f),n(o)}function f(){s(null),i.abort()}const c=setTimeout(f,t.timeoutMs);r.add(f),rf(e,t.fetchImpl,t.decode,i.signal).then(s,()=>s(null))})}function cf(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:r.image},release(){s||(s=!0,--r.users===0&&(Co(r.image),r.image=null))}}}function ff({urlFor:e,fetchImpl:t,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:r,timeoutMs:n},s=new Set;let f=0;function c(){for(;f<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,p){return new Promise((g,d)=>{function m(){s.delete(x),g(null)}function x(){p.delete(m),f++,h().then(g,d).finally(()=>{f--,c()})}s.add(x),p.add(m),c()})}async function l(h,{signal:p,requireComplete:g=!1}={}){const d=Array.from(h,sf),m=new Set;let x=!1;const b=new Map,v=new Map,y=()=>{for(const k of m)k();m.clear()};function w(){if(p?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||p?.aborted)return null;let U;try{U=e({...k,path:_t(k)})}catch{return null}if(!U)return null;for(let P=0;P<C&&!x&&!p?.aborted;P++){const A=await lf(U,a,m);if(A)return{image:A,users:0}}return null}async function S(k){const C=$n(k),U=_t(C);return b.has(U)||b.set(U,o(()=>z(C,1),m).then(P=>(v.set(U,P),P))),b.get(U)}async function M(k,C,U=!1){const P=[];for(const B of k){const _=_t(B);v.has(_)||(v.set(_,null),P.push(B))}let A=0;async function I(){for(;A<P.length&&!x&&!p?.aborted;){const B=P[A++],_=await o(()=>z(B,C),m);v.set(_t(B),_),U&&!_&&!x&&!p?.aborted&&(!B.z||!await S(B))&&(x=!0,y())}}await Promise.all(Array.from({length:Math.min(i,P.length)},I)),w()}w(),p?.addEventListener("abort",y,{once:!0});try{const k=new Set(d.map(_t)),C=g&&!d.some(A=>A.z>0&&k.has(_t($n(A))));if(await M(d,3,C),x)return{tiles:d.map(()=>null),release(){}};const U=d.filter(A=>A.z>0&&!v.get(_t(A)));U.length&&await M(U.map($n),1),w();const P=d.map(A=>{const I=v.get(_t(A))||!A.z?A:$n(A),B=v.get(_t(I));return B?cf(A,I,B):null});return{tiles:P,release(){for(const A of P)A?.release()}}}finally{p?.removeEventListener("abort",y);for(const k of v.values())k&&!k.users&&Co(k.image);v.clear()}}async function u(h,p){return(await l([h],p)).tiles[0]}return{loadTile:u,loadTiles:l}}const uf=ff({urlFor:({path:e})=>Ri({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),xn=256;function Kn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function hf(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function df(e,t,r,n=.35){const i=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let f=1;f<r-1;f++)for(let c=1;c<t-1;c++){const o=f*a+c*4;for(let l=0;l<3;l++){const u=o+l;e[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function os(e,t,r,n,[i,a],s,f=!1){const c=document.createElement("canvas");c.width=e.columns*xn,c.height=e.rows*xn;try{const o=c.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let p=0;p<t.length;p++){const{col:g,row:d}=t[p],{bitmap:m,sx:x,sy:b,sw:v,sh:y}=r[n+p];o.drawImage(m,x,b,v,y,g*xn,d*xn,xn,xn)}if(f){const p=o.getImageData(0,0,c.width,c.height);df(p.data,c.width,c.height),o.putImageData(p,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new ko(c);s.push(l),l.colorSpace=So,l.flipY=!1;const u=e.west+i,h=e.north+a;return{texture:l,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw c.width=c.height=0,o}}async function pf({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if(Kn(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=nf({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:f}=hf(n);let c,o=!1;try{c=await uf.loadTiles(i.tiles,{signal:n,requireComplete:!0}),Kn(n);const l=of(i,c);if(l.mode!=="aerial")return null;const u=os(l.nearGrid,l.near,c.tiles,0,a,s,!0),h=os(l.farGrid,l.far,c.tiles,l.near.length,a,s);return Kn(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(l){if(Kn(n),l?.name==="AbortError")throw l;return null}finally{c?.release(),o||f()}}const as=3;function mf({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-as,outer:e+as,x:t/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function gf(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function vf(e,{near:t,far:r}){const n=i=>new Tn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Wt(e.x,e.z)},blendGrid:{value:new Tn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new Wt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function Zn(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function xf(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v12:"+t+a+i,n.onBeforeCompile=function(s,f){if(e.onBeforeCompile.call(this,s,f),Object.assign(s.uniforms,r),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Zn(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?Ja:""}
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
   ${a?Ja:""}
   ${i?Tr:""}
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
  `)},n}function bf({ground:e,group:t,options:r,atlas:n,detail:i,verify:a}){const s=mf(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=gf(n,s),c=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new ot(.49,.72,.49)}}:null,o={...vf(s,f),...c,...i?.uniforms},l=[];if(r.yards?.length){const d=r.yards.map(x=>new Tn(...x));for(;d.length<8;)d.push(d[0]);o.hallBoxes={value:d};const m=Gr(r.yardEdges,r.offset||[0,0]).map(x=>new Tn(...x));for(;m.length<8;)m.push(new Tn(1e4,1e4,0,0));o.yardEdges={value:m},o.roadCast={value:new Wt(...Or(f.near,r.yardRoads,r.offset||[0,0]))}}const u=e.onBeforeRender;let h=!1;function p(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:d,material:m,mat:x}of l)d.material===x&&(d===e&&(m.map=x.map),d.material=m),x.dispose()}}function g(d,m){const{material:x}=d;if(Array.isArray(x)||d.isInstancedMesh)throw Error("unsupported surface");const b=xf(x,m,o);l.push({mesh:d,material:x,mat:b})}try{g(e,"ground"),t.traverse(d=>{if(!d.isMesh)return;const m=d.geometry.attributes;if(m.roadInfo)g(d,"road");else if(m.parking)g(d,"parking");else{if(m.edge)return;m.cover?g(d,"cover"):d.name==="지도 해변"?g(d,"beach"):d.userData.siteBackdrop&&d.material.isMeshBasicMaterial&&d.material.map?.isCanvasTexture&&d.material.transparent&&!d.material.depthWrite&&d.renderOrder===4&&d.position.y===.145&&g(d,"shadow")}});for(const d of l)d.mesh.material=d.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(d,m,x,...b){u?.call(this,d,m,x,...b),i.consider(x)}),{restore:p}}catch(d){throw p(),d}}function yf(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new Cs(2,2),a=e.getRenderTarget(),s=e.debug,f=s.onShaderError,c=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=c,s.onShaderError=f,i.dispose()}}function Jn(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function wf(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const Qn=new WeakMap;function Mf(e,t,r){let n=Qn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=pf({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:f},Qn.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Qn.get(e)!==n||(Qn.delete(e),n.controller.abort())}}}function kf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a},s,f){const c=n.domElement;let o,l,u,h,p,g=0;function d(M){!c?.dataset||c.dataset.aerial===M||(c.dataset.aerial=M,c.dispatchEvent(new Event("neo-aerial")))}function m(){p?.dispose(),p=null,o?.release(),o=null}let x;function b(M,k,C,U,P){try{M.nature=Ec({...k,w:i,d:a,level:C.level,atlas:P,renderer:n,sun:U,layout:C}),M.nature&&e.add(M.nature.group)}catch{M.nature?.dispose(),M.nature=null}try{const A=wc({...k,nearPoles:M.nature?.poleEnds,w:i,d:a,level:C.level,atlas:P,renderer:n,sun:U});A&&(A.group.name="site-horizon-belt",e.add(A.group),M.horizon=A)}catch{M.horizon=null}}function v(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function y(M,k){v(),!(!M?.data||!k||M.regional||l)&&(x={},b(x,M,k,M.sun))}function w(){v(),++g,ts(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),d("off")}function z(){w(),h?.dispose(),h=null,u=null,p?.dispose(),p=null;const M=o;o=null,M&&queueMicrotask(M.release)}function S(M,k,C){v();const{pin:U,offset:P=[0,0],bearing:A=180,data:I}=M;if(!k||!I||!U||M.regional||!Ua(globalThis.location)){z(),y(M,k);return}if(u===M){y(M,k),d("fallback");return}u=null;const B=[U.latitude,U.longitude,...P].join("/"),_=++g;B!==o?.key&&(m(),o=Mf(c,B,{pin:U,offset:P,bearing:A})),d("loading"),o.pending.then(O=>{if(_===g){try{if(!O||!Ua(globalThis.location)){u=M,m(),y(M,k),d("fallback"),f();return}const E=n.capabilities.getMaxAnisotropy?.()||1;for(const Y of[O.near?.texture,O.far?.texture])Y&&Y.anisotropy!==E&&(Y.anisotropy=E,Y.needsUpdate=!0);const R={w:i,d:a,bearing:A,offset:P,radius:wf(I),yardEdges:I.walkFronts,yardRoads:I.roads,yards:Vr(I.buildings,P)},V=!M.day||M.day==="now"?Jn(A):M.sun;p?p.updateAtlas?.(O):p=Hc(n,O,f,V?.dir?V:Jn(A)),V?.dir&&p.uniforms.scanLight.value.set(...V.dir).normalize(),l={layer:bf({ground:s,group:k.group,options:R,atlas:O,detail:p,verify:()=>yf(n,e,r)}),layout:k},b(l,M,k,V,O),k.setAerial(!0,O),ts(e,R.radius),(!M.day||M.day==="now")&&C(Jn(A)),d("active"),h??=Xc({skyScene:t,renderer:n,wake:f}),h.show(Jn(A),M).catch(()=>h?.pause())}catch{const E=!!l;z(),u=M,E&&C(M.sun),y(M,k),d("fallback")}f()}})}return{pause:w,show:S,showVector:y,dispose:z}}const Wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},ss={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Sf(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const c=new Xi(f);c.flipY=!1,c.colorSpace=So,c.wrapS=On,c.needsUpdate=!0,i.texture=c}).catch(()=>{}),i}const Go={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function zf(e){return()=>(e=e*16807%2147483647)/2147483647}function Cf(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new Cn(t,128,128,zs);return r.wrapS=r.wrapT=On,r.generateMipmaps=!0,r.magFilter=Gt,r.minFilter=fn,r.needsUpdate=!0,r}const ii=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Af({profile:e,weather:t,night:r,season:n,mapped:i,grain:a,haze:s,horizon:f,lightDir:c,join:o}){return new Gn({side:As,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:r},cover:{value:e.clouds},lightDir:{value:c},sky:{value:r?new Ee(529970):new Ee(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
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
      }`})}function jf(e,t,r,n){const i=e.material,a=e.material=i.clone();return a.blending=Hi,a.blendSrcAlpha=qi,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){i.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=t,s.uniforms.siteGrain=r,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Uf({w:e,d:t,h:r,size:n,weather:i,night:a,grain:s,haze:f,time:c}){const o=new vt(new zn(n*14,n*14),new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:c,height:{value:r},size:{value:n},halfSize:{value:new Wt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function Pf({size:e,w:t,d:r,h:n,weather:i,random:a,time:s,renderer:f,night:c}){const o=i==="snow",l=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*l*3);for(let m=0;m<u;m++){const x=m*l*3;h[x]=a()-.5,h[x+1]=a(),h[x+2]=a()-.5,o||h.copyWithin(x+3,x,x+3)}const p=new At;p.setAttribute("position",new jn(h,3));const g=new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:c},size:{value:e},room:{value:new ot(t/2+.35,n+.45,r/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),d=o?new Yi(p,g):new $i(p,g);return d.name=o?"site-snow":"site-rain",d.position.set(t/2,0,r/2),d.renderOrder=6,d.frustumCulled=!1,d}function Bf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),c=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||t.set([c,c,c,255],((f+o)*96+s+l)*4)}const r=new Cn(t,96,96);return r.generateMipmaps=!0,r.magFilter=Gt,r.minFilter=fn,r.needsUpdate=!0,r}function If({group:e,w:t,d:r,size:n,season:i,random:a,weather:s},f,c){const o=js.clamp(n*.5,10,19)+6.5,l=i===Wn.winter;for(const u of[-1,0,1]){const h=new An;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const p=(u?r:t)+o*1.4,g=Math.min(18,Math.max(3,Math.floor(p/5.8))),d=new yn(new Zo(.64,1,1,6),new ln({color:6508610}),g*9),m=new yn(new Zo(1,1,.085,16),new ln({color:s==="snow"?14213869:6577746}),g),x=new yn(new zn,new ln({map:c,alphaTest:.43,side:un}),g*99),b=new yn(new zn(5,5),new Gn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),g);b.renderOrder=2,h.add(d,m,x,b);const v=new xa,y=new ot(0,1,0),w=new Ee,z=(S,M,k,C)=>{const U=k.clone().sub(M);v.position.lerpVectors(M,k,.5),v.scale.set(C,U.length(),C),v.quaternion.setFromUnitVectors(y,U.normalize()),v.updateMatrix(),d.setMatrixAt(S,v.matrix)};for(let S=0;S<g;S++){const M=p*((S+.38+a()*.24)/g-.5),k=a()*3.1,C=3.9+a()*2.7,U=new ot(M,0,k),P=i.leaves[(S+u+1)%i.leaves.length];v.position.set(M,.043,k),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),m.setMatrixAt(S,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),b.setMatrixAt(S,v.matrix),z(9*S,U,new ot(M,C*.93,k),C*.018);for(let A=0;A<9;A++){const I=A*2.4+M,B=.45+A*.062,_=C*(l?(1-B)*.29:(1-B)*.41),O=new ot(M+_*Math.cos(I),C*B,k+_*Math.sin(I));A<8&&z(9*S+A+1,new ot(M,C*(B-.21),k),O,C*.006);for(let E=0;E<11;E++){v.position.copy(O),v.position.x+=(a()-.5)*1.5,v.position.z+=(a()-.5)*1.5,v.position.y+=a()*.55,v.rotation.set((a()-.5)*2,E*1.76,a()-.5);const R=C*(.19+a()*.13)*(l?1.3-B*.84:1);v.scale.set(R,R*(l?.75:1),1),v.updateMatrix();const V=S*99+A*11+E;x.setMatrixAt(V,v.matrix),w.setHex(P).multiplyScalar(.69+a()*.46+B*.31),s==="snow"&&w.lerp(new Ee(15134450),E%3===0?.47:.12),x.setColorAt(V,w)}}}}}function Df({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a,h:s,sun:f,sunRoof:c}){const o=e.userData.__neoBounds?.topH||s||4,l=Math.max(i,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),p=h?.material,g=e.children.find(S=>S.material?.isShadowMaterial)?.material,d={value:0};let m=null,x=0,b=null;function v(){b?.dispose(),b=null}function y(){if(!m)return;const{group:S,sky:M,original:k,lights:C,grain:U,foliage:P}=m;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),p&&p.color.copy(k.ground),g&&(g.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:A,color:I,intensity:B}of C)A.color.copy(I),A.intensity=B;S.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),M?.dispose(),U.value.dispose(),P?.dispose(),m=null}function w(S){if(!m)return!1;const{animated:M,original:k,sky:C,sides:U}=m,P=b?.texture,A=P&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=P||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!P),r){const I=r.position,B=I.x-i/2,_=I.z-a/2,O=Math.hypot(B,I.y-o*.4,_);if(k.resetPaving&&!m.mapped&&(m.join.value=Math.min(.087,Math.abs(I.y)/(l*5.75))),n&&m.darkMap){const E=js.smoothstep(O/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*E)}e.fog.near=Math.max(l*.06,O-l*.89),e.fog.far=e.fog.near+m.range*Math.max(l,m.minSpan);for(const{line:E,side:R}of U)E.visible=I.y>o+9||(R?R*B:_)<Math.hypot(B,_)*.25}if(M){const I=performance.now();d.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(I-x)/1e3)),x=I}return M||!!A}function z(S){if(y(),!S){b&&queueMicrotask(()=>{m||v()});return}const{weather:M="clear",night:k=!1,mapped:C=!1}=S,U=Object.hasOwn(Go,M)?Go[M]:Go.clear,P=Object.hasOwn(Wn,S.season)?Wn[S.season]:Wn.summer,A=zf(32873),I=(M==="rain"||M==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:p?.color.clone(),shadow:g?.opacity,exposure:n?.toneMappingExposure},_=[f,c].filter(Boolean).map(le=>({light:le,color:le.color.clone(),intensity:le.intensity})),O=f?f.position.clone().sub(f.target.position).normalize():new ot(.5,.8,-.3).normalize(),E=new An,R=[];E.name="site-atmosphere";const V={value:Cf(A)},K={value:new Ee(Bs(M,k))},Y=K.value.clone();if(!C&&M!=="fog"){const le=k?M==="snow"?6385798:2635592:M==="rain"?5002847:M==="snow"?14017002:9145999;Y.lerp(new Ee(le),.89)}const ae={value:0};!C&&M!=="fog"&&u&&p?.isMeshBasicMaterial&&r&&(B.resetPaving=jf(h,ae,V,M==="snow"));const ie={size:l,w:i,d:a,h:o,season:P,profile:U,weather:M,night:k,mapped:C,group:E,renderer:n,random:A,time:d,grain:V,haze:K,horizon:Y,lightDir:O,join:ae},ce=u?Af(ie):null,me=ce&&!k&&!C&&M!=="fog"&&M!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(ss,S.season)?ss[S.season]:null;(b?.url||null)!==me&&(v(),me&&(b=Sf(me,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const ye=C||me?null:Bf(A),re=S.data?.distantBuildings?.length?M==="clear"?91:104:42;m={original:B,group:E,sky:ce,mapped:C,darkMap:k&&C,grain:V,foliage:ye,lights:_,sides:R,join:ae,range:U.range,animated:I,minSpan:M==="fog"?10:C?re:17},u&&(u.material=ce),e.fog=new Gi(Y,0,l*U.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:M==="rain"?.73:1)),m.relight=()=>{f&&O.copy(f.position).sub(f.target.position).normalize();for(const{light:le}of _)le.intensity*=k?.52:U.sunlight,le.color.lerp(new Ee(k?9418736:P.sun),k?1:.55)},m.relight(),p&&h.material.color.multiply(new Ee(k?11780828:M==="rain"?7702166:M==="cloudy"?14936303:16777215)),g&&(g.opacity*=k?.44:U.sunlight),ye&&If(ie,R,ye);const je=[];if(k){const le=Math.max(9,Math.min(35,l*.86)),X=new Ia(16766639,le*le*3.42,le*3.6,2);X.position.set(i*.72,o*1.45,-le);const se=new Ia(9812976,le*le*1.9,le*3.6,2);se.position.set(-le*1.1,o*1.55,a*.91),C&&(X.position.set(i*.76+le*.25,o*1.6,-le*.8),se.position.set(-le*.76,o*1.68,a+le*.63),X.intensity*=1.58,se.intensity*=2.12),je.push(X,se),E.add(X,se)}C&&(B.resetPaving=Yc(e,n,M,k,je)),(M==="rain"||M==="snow")&&E.add(Uf(ie)),(M==="rain"||M==="snow")&&E.add(Pf(ie)),E.traverse(le=>{le.userData.siteBackdrop=!0,le.userData.__noGtao=!0}),e.add(E),x=performance.now(),w(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:w,relight:()=>m?.relight(),get grain(){return m?.grain.value},dispose(){y(),v()}}}function Ff(e,t,r,n,i){return!n||i||!e.official||e.industrial===!1||e.building||e.holes?.length||e.landmark||e.sign||e.size||e.residential||e.levels||e.housingFloors||e.roofEvidence||e.registryHeight||e.explicitHeight||e.estimated!==!0||e.floors!==1||e.height!==3||e.useGroup&&e.useGroup!=="unknown"||t<240||r<17||t/r<6?0:or(t,r>=30||t>=420?"warehouse":"factory")}function Rf(e,t,r,n,i){const a=(o,l)=>-e(o,l);a.connected=!0;let s=-1/0,f=1/0;for(const o of t)for(let l=0;l<o.length;l++){const u=o.at(l-1),h=o[l];s=Math.max(s,-bo(a,...u,...h)),i&&(f=Math.min(f,bo(e,...u,...h)))}const c=i?Math.min(r,Math.max(f+.32,s-n+Math.min(2.4,n*.35))):r;return Math.max(c,s-n+.23)}const qe=200;function Ef(e){if(e.length<180||e.length>2800||e.some(m=>m%qe===0||m%qe===qe-1||m<qe||m>=qe*(qe-1)))return null;let t;for(let m=0;m<90;m+=2){const x=m*Math.PI/180,b=Math.cos(x),v=Math.sin(x);let y=1/0,w=-1/0,z=1/0,S=-1/0;for(const U of e){const P=U%qe+.5,A=Math.floor(U/qe)+.5,I=P*b+A*v,B=A*b-P*v;y=Math.min(y,I),w=Math.max(w,I),z=Math.min(z,B),S=Math.max(S,B)}const M=w-y+1,k=S-z+1,C=M*k;(!t||C<t.area)&&(t={c:b,s:v,w:M,d:k,area:C,u:(y+w)/2,v:(z+S)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s:a,u:s,v:f}=t,c=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const m of e){const x=m%qe+.5,b=Math.floor(m/qe)+.5;c[Math.floor(x*i+b*a-s+r/2)]++,o[Math.floor(b*i-x*a-f+n/2)]++}function l(m,x){let b=0,v=m.length;for(;b<v&&m[b]<x*.55;)b++;for(;v>b&&m[v-1]<x*.55;)v--;return[b,v]}const[u,h]=l(c,n),[p,g]=l(o,r);if(h-u<9||g-p<9||(h-u)*(g-p)<170)return null;let d=0;t.u+=(u+h-r)/2,t.v+=(p+g-n)/2,t.w=h-u,t.d=g-p;for(const m of e){const x=m%qe+.5,b=Math.floor(m/qe)+.5;Math.abs(x*i+b*a-t.u)<=t.w/2&&Math.abs(b*i-x*a-t.v)<=t.d/2&&d++}return d<.89*t.w*t.d||d<.9*e.length?null:t}function Lf(e,t=[0,0]){if(e?.length!==4*qe*qe)return[];const r=new Uint8Array(qe*qe),n=[];for(let i=0;i<r.length;i++){const a=i*4,s=e[a],f=e[a+1],c=e[a+2];e[a+3]===255&&s>=122&&f>=135&&c>=135&&f>=s-8&&c>=f-12&&c-s<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let g=function(y,w){const[z,S]=p(y,w);if(z<0||S<0||z>=qe||S>=qe)return NaN;const M=(Math.floor(S)*qe+Math.floor(z))*4;return e[M+3]===255?(e[M]+e[M+1]+e[M+2])/3:NaN};if(!r[i])continue;r[i]=0;const a=[i];for(let y=0;y<a.length;y++){const w=a[y];for(const z of[w-qe,w+qe,w-1,w+1])!r[z]||Math.abs(w%qe-z%qe)>1||(r[z]=0,a.push(z))}const s=Ef(a);if(!s)continue;const{c:f,s:c,w:o,d:l,u,v:h}=s,p=(y,w)=>[(u+y)*f-(h+w)*c,(u+y)*c+(h+w)*f];let d=0,m=0;for(const y of[-1,1])for(const w of[!0,!1]){let z=0,S=0;for(let M=-5;M<=5;M++){const k=P=>w?g(y*(o/2+P),l*M/13):g(o*M/13,y*(l/2+P)),C=k(-2),U=k(2);C-U>30&&z++,U<90&&C-U>55&&S++}z>=8&&d++,S>=7&&m++}if(d<3||!m)continue;const x=(y,w)=>{const[z,S]=p(y,w);return[t[0]+z-qe/2,t[1]+qe/2-S]},b=(o-1)/2,v=(l-1)/2;n.push({area:a.length,points:[x(-b,-v),x(b,-v),x(b,v),x(-b,v)],c:f,s:c,l:b,h:v,centre:x(0,0)})}return n}function _f(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:a,points:s,c:f,s:c,l:o,h:l,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*l<180||!t.buildings.some(m=>m.industrial===!0&&m.points?.length&&Ve(m,[u,h],!0)<6400))continue;const p=([m,x])=>[(m-u)*f-(x-h)*c,(m-u)*c+(x-h)*f];if(i.some(m=>m.points?.length&&Sn(m.points.map(p),o*2,l*2))||(t.full?.roads||t.roads).some(m=>{const x=fo(m)+.5;return m.points.some((b,v)=>v&&Mo(p(m.points[v-1]),p(b),o+x,l+x))}))continue;const g=ar(s,[],a);if(g<=3)continue;const d={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:g,floors:1};if(n.push(d),i.push(d),n.length===3)break}return n}function Nf(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=qe;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:c}=e;i.drawImage(e.texture.image,a-r[0]+qe/2,r[1]-s+qe/2,f-a,s-c);const o=Lf(i.getImageData(0,0,qe,qe).data,r);return _f(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function is(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(gt(e.points))/2}}function Vf(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(is),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=is(i);if(!(a.area>0))continue;let s=null;for(const f of r){if(i.floors!==f.block.floors||i.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const c=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(c<.65*o))try{const u=Hn.intersection([i.points],[f.block.points]).reduce((h,[p,...g])=>h+Math.abs(gt(p))/2-g.reduce((d,m)=>d+Math.abs(gt(m))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(s){s=null;break}s=f.block}catch{s=null;break}}s&&t(s)&&n.add(i)}return n}function ri(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,p]=e[u],g=e[(u+1)%4],d=e[(u+3)%4];if(Math.abs((g[0]-h)*(d[0]-h)+(g[1]-p)*(d[1]-p))>f*a[u]*a[(u+3)%4])return null}const c=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,l=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:c,rise:Math.min(o,r*(t>=9?.3:.28),a[c]*l)}}function rs(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[c,o]=e[a];f>r!=o>r&&t<(c-s)*(r-f)/(o-f)+s&&(n=!n)}return n}function Tf({points:e,holes:t=[]},r){let n=1/0,i=-1/0,a=1/0,s=-1/0;for(const[y,w]of e)n=Math.min(n,y),i=Math.max(i,y),a=Math.min(a,w),s=Math.max(s,w);let f=0,c=0,o=0,l=0,u=0,h=0,p=0,g=0,d=0,m=0,x=0,b=0,v;for(let y=1;y<8;y++)for(let w=1;w<8;w++){const z=n+(i-n)*y/8,S=a+(s-a)*w/8;if(!rs(e,z,S)||t.some(A=>rs(A,z,S)))continue;u++;const M=y>=3&&y<=5&&w>=3&&w<=5;M&&h++;const k=r(z,S);if(!k)continue;const[C,U,P]=k;if(!(Math.max(C,U,P)<38)){if(U>C*1.2&&U>P*1.2){M&&p++,g++,d+=C,m+=U,x+=P,b+=C*C+U*U+P*P,ArrayBuffer.isView(k)&&(v??=new Map,v.has(k.buffer)||v.set(k.buffer,new Set),v.get(k.buffer).add(k.byteOffset));continue}c+=C,o+=U,l+=P,f++}}if(g>=16&&g>=.82*u&&h>=4&&p>=.75*h&&(!v||[...v.values()].some(y=>y.size>=12))){const y=d/g,w=m/g,z=x/g;if(b/g-y*y-w*w-z*z<=432)return new Ee().setRGB(y/255,w/255,z/255,"srgb")}return f<5?null:new Ee().setRGB(c/(255*f),o/(255*f),l/(255*f),"srgb")}function ls(e){if(!e)return null;try{return Wf(e)}catch{return null}}function Wf({texture:e,west:t,east:r,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(c,o)=>{const l=Math.floor((c-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function Of(e,t){let r;if(t){const n=ls(t.near),i=ls(t.far);(n||i)&&(r=(a,s)=>n?.(a,s)??i?.(a,s))}for(const n of e){if(n.far)continue;const i=n.mesh.geometry.attributes.color;for(const a of n.parts){if(!a.roof)continue;const{block:s,end:f,original:c}=a.roof,o=r&&Tf(s,r),l=o?c.clone().lerp(o,.87):c;for(let u=a.start;u<f;u++)i.setXYZ(u,l.r,l.g,l.b)}i.needsUpdate=!0}}function Gf([e,t,r,n],i,a,s){const f=(g,d)=>Math.hypot(d[0]-g[0],d[2]-g[2]),c=(f(e,t)+f(n,r))/2,o=Math.min(8,Math.max(1,Math.round(c/7))),l=Math.max(1,Math.round((f(e,n)+f(t,r))/3)),u=8,h=(g,d,m,x,b)=>[g[0]+m*(d[0]-g[0]),g[1]+x,g[2]+m*(d[2]-g[2]),b,m*o,-3,g[6]],p=[];for(let g=0;g<o;g++){const d=(g+.5)/o,m=h(e,t,d,0,0),x=h(n,r,d,0,l);let b,v;for(let y=0;y<=u;y++){const w=(g+y/u)/o,z=i*(1-(2*y/u-1)**2),S=h(e,t,w,z,0),M=h(n,r,w,z,l);y&&(a(b,S,M,v),p.push([b,m,S],[v,M,x])),b=S,v=M}}s(p)}function Hf(e,t,r,n){const i=[],a=new Set;if(!t?.length)return a;for(const s of e){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const c=ri(f,Ae.greenhouse,s.height,!0);if(!c)continue;const[o,l]=f[c.i],[u,h]=f[(c.i+1)%4],[p,g]=f[(c.i+3)%4],[d,m]=f[(c.i+2)%4],x=(Math.hypot(u-o,h-l)+Math.hypot(d-p,m-g))/2,b=(p-o+d-u)/2,v=(g-l+m-h)/2,y=Math.hypot(b,v);if(x<4||x>10||y<16||y<2.8*x||r?.some(S=>f.some(M=>Ve(S,M,!0)===0))||Ws(s,s.height,t)!==Ae.barn)continue;const[w,z]=f.reduce(([S,M],[k,C])=>[S+k/4,M+C/4],[0,0]);i.push({block:s,cx:w,cy:z,w:x,l:y,dx:b/y,dy:v/y})}for(const s of i){let f,c;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const l=o.cx-s.cx,u=o.cy-s.cy,h=l*s.dy-u*s.dx,p=Math.abs(h)-(o.w+s.w)/2;p<-.1||p>4||Math.abs(l*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:c=o)}if(f&&c)for(const o of[f,s,c])a.add(o.block)}return a}function qf(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),s=e[i],f=s[0]-a[0],c=s[1]-a[1],o=Math.hypot(f,c);if(o<3)continue;const l=-c/o,u=f/o,h=(a[0]+s[0])/2,p=(a[1]+s[1])/2,g=d=>{d<r&&(r=d,n={a,b:s,i,x:h,z:p,nx:l,nz:u,width:o})};g(200-Math.min(o,100));for(const[d,m,x,b,v]of t){if(Math.abs(h-d)>80+Math.abs(x)||Math.abs(p-m)>80+Math.abs(b))continue;const y=Math.min(1,Math.max(0,((h-d)*x+(p-m)*b)*v)),w=d+y*x-h,z=m+y*b-p,S=Math.hypot(w,z),M=(l*w+u*z)/S;S<70&&M>.45&&g(S+14*(1-M)-Math.min(20,o)*.28)}}return n}function Xf(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[s,f]=i[a-1],c=i[a][0]-s,o=i[a][1]-f,l=c*c+o*o;if(l>.01&&r.push([s,f,c,o,1/l]),r.length>=1200)return r}}return r}const ct=[255,255,255],eo=[32,34,39],cs=[102,46,145],Yf=[155,203,58],sn=[11,66,130],Nt=[255,194,23],$f=[0,109,86],Ho=[203,39,47],Kf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,ct,cs,1.05,[[0,.16,cs],[.84,.16,Yf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],ct,1.02,[[0,.1,sn],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,ct,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,$f],[.67,.26,Ho]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,eo,Nt,1,[[.89,.11,Nt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Nt,sn,1.08,[[0,.15,sn],[.85,.15,sn]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Ho,ct,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Nt,ct,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,sn,ct,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,eo,Nt,1,[[.86,.14,Nt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],ct,1,[[.88,.12,Ho]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,eo,Nt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,eo,ct,1.08,[[.93,.07,Nt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],ct,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],ct,1.12,[[0,.12,Nt]],"left"],["bank",/^신한은행/,[18,75,173],ct,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],ct,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],ct,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,ct,sn,1,[[0,.085,sn]],"center"]],fs=e=>"rgb("+e.join(",")+")";function Zf(e,t){for(const[r,n,i,a,s,f,c]of Kf){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const l=e.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:i,letter:a,height:s,stripes:f,layout:c}}}function Jf(e,t,r,n){const{title:i,branch:a,board:s,letter:f,stripes:c,layout:o}=t,l=(d,m,x,b,v)=>{e.fillStyle=fs(d),e.fillRect(m,x,b,v)};l(s,0,0,r,n);for(const[d,m,x]of c)l(x,0,n*d,r,n*m);const u=o==="left",h=o==="plate",p=a?.54:h?.79:.84,g=u?r*.08:a?r*.36:r*.5;h&&l(ct,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=fs(f),e.fillText(i,g,n*.51,r*p),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,r*.89,n*.54,r*.245))}function us(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Qf({a:e,b:t,nx:r,nz:n,height:i,levels:a,base:s=0,owner:f,shops:c,project:o},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const p=new Map;for(const g of c){const{name:d,kind:m,floor:x=1}=g;if(!Number.isInteger(x)||x<1||x>a||typeof d!="string"||!d.trim())continue;p.has(x)||p.set(x,new Map);let b=1/0;if(o&&g.point?.every(Number.isFinite)){const[v,y]=o(g.point);b=(v-e[0])*n-(y-e[1])*r}p.get(x).set(d,{name:d,kind:m,along:b})}for(const[g,d]of p){const m=g>1,x=.86*u/d.size;let b=0;const v=[...d.values()];o&&v.sort((y,w)=>y.along-w.along||y.name.localeCompare(w.name,"ko"));for(const{name:y,kind:w}of v){const z=m?null:Zf(y,w),S=m?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),M=s+(m?(g-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(b+++.5)/d.size;l.push({profile:z,owner:f,name:y,kind:w,glass:m,nx:r,nz:n,y:M,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+r*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function eu(e,{profile:t,name:r,kind:n,glass:i,w:a,h:s},f,c,o,l){if(e.save(),e.translate(f,c),e.scale(o/a,l/s),t){Jf(e,t,a,s),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(e.fillStyle=us(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=us(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,p=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,p,s/2,h)),e.fillText(r,p,s/2,h),e.restore()}const to=()=>{};function tu(e,t){if(!globalThis.document||!t?.length)return to;const r=[];for(const v of t)v.shops?.length&&Qf(v,r);if(!r.length)return to;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/i),s=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return to;n.width=i*s,n.height=a*f;const c=n.getContext("2d");if(!c)return to;c.textAlign="center",c.textBaseline="middle";const o=[],l=[],u=[];r.forEach((v,y)=>{const{x:w,y:z,z:S,nx:M,nz:k,w:C,h:U}=v,P=y%i*s+3,A=Math.floor(y/i)*f+3;eu(c,v,P,A,s-6,f-6);for(const[B,_]of[[0,0],[1,0],[1,1],[0,1]]){const O=(B-.5)*C;o.push(w+k*O,z+(_-.5)*U,S-M*O),l.push((P+(e.scale.x<0?1-B:B)*(s-6))/n.width,1-(A+(1-_)*(f-6))/n.height)}const I=y*4;u.push(I,I+1,I+2,I,I+2,I+3)});const h=new At;h.setAttribute("position",new Qe(o,3)),h.setAttribute("uv",new Qe(l,2)),h.setIndex(u);const p=new ko(n);p.colorSpace=So,p.anisotropy=4;const g=new ga({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),d=new vt(h,g);d.name="지도 상호 · 간판과 유리 글자",d.userData.siteBackdrop=d.userData.__noGtao=!0,e.add(d);let m=!1;function x(){if(m)return;let v=0;const y=h.index;for(let w=0;w<r.length;w++)r[w].owner?.mesh?.visible!==!1&&(y.array.set(u.slice(w*6,w*6+6),v),v+=6);y.needsUpdate=!0,h.setDrawRange(0,v),d.visible=v>0}x();function b(){m||(m=!0,e.remove(d),h.dispose(),g.dispose(),p.dispose())}return b.sync=x,b}function nu(e,t,r,n,i,a,s){const f=i-r,c=s-n;let[o,l]=e.at(-1);for(const[u,h]of e){const p=u-o,g=h-l,d=f*g-c*p;if(Math.abs(d)>1e-8){const m=((o-r)*g-(l-n)*p)/d;if(m>0&&m<1&&1.2+m*(a-1.2)<t+.25){const x=((o-r)*c-(l-n)*f)/d;if(x>=0&&x<=1)return!0}}o=u,l=h}return!1}function hs({mesh:e,parts:t},r,n,i,a,s){let f=!1,c=0;for(const h of t){const p=s||!r.some(([g,d])=>h.rings.some(m=>nu(m,h.H,g,d,n,i,a)));p&&c++,h.mesh.visible!==p&&(h.mesh.visible=p,f=!0)}if(!f)return!1;if(e.visible=c>0,!c)return!0;const o=e.geometry;if(c===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,p=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new jn(p,1).setUsage(Ki))}const l=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let p=h.start;p<h.end;p++)l.array[u++]=p;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const ds=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function ou(e){const t=new Map,r=[];function n(i,a,s){const f=i,c=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),l=a==="raemian2021"?384:128;o.width=c?l:512,o.height=c?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),c&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const p=new ko(o);p.colorSpace=So,p.anisotropy=4;const g=new ga({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,g),ds.has(a)&&globalThis.Image){const d=new Image;d.onload=()=>{if(!t.has(f))return;const m=a==="ipark2021"?500/d.naturalWidth:1.14,x=d.naturalWidth*m,b=d.naturalHeight*m;if(u.clearRect(-256,-l/2,512,l),u.drawImage(d,-x/2,-b/2,x,b),c){const v=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";g.customProgramCacheKey=()=>v,g.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},g.needsUpdate=!0}g.userData.mark=a,p.needsUpdate=!0,e?.()},d.src=ds.get(a),g.addEventListener("dispose",()=>{d.onload=null})}return g}return{add(i,a,s,f,c,o,l,u,h){if(!globalThis.document||!s)return;const p=Math.hypot(o,l);if(xo(p)<6)return;const g=h?.mark,d=n(s,g,h?.inverse);if(!d)return;const m=g==="ipark2021"?4:g==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),v=Math.min(p*(2-2*x-.09),m===4?2.3:g?7.6:9.6,(u-b-.55)*2/m);if(v<=0)return;const y=new vt(new zn(v,v*m),d);y.name="단지 외벽 · "+s,y.userData.siteBackdrop=y.userData.__noGtao=!0,y.position.set(f+o*x-l*.07/p,b+(a.base||0),c+l*x+o*.07/p),y.rotation.y=-Math.atan2(l,o),y.scale.x=-1,r.push({owner:a,mesh:y}),i.add(y)},show(i){for(const{mesh:a,owner:s}of r)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const au=900,no=.72,ps=12;function su(e){const t=e.length,r=e.map(([f,c],o)=>{const[l,u]=e[(o+1)%t],h=Math.hypot(l-f,u-c);return{x:f,z:c,l:h,dx:(l-f)/h,dz:(u-c)/h}});let n=1/0,i=1;const a=[];for(let f=0;f<t;f++){const c=r.at(f-1),o=r[f],l=1+c.dx*o.dx+c.dz*o.dz;if(l<.22)return null;const u=(c.dz+o.dz)/l,h=-(c.dx+o.dx)/l;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const p of r){if(p===c||p===o)continue;const g=o.x-p.x,d=o.z-p.z,m=Math.max(0,Math.min(p.l,g*p.dx+d*p.dz));n=Math.min(n,Math.hypot(g-m*p.dx,d-m*p.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:r,inner:a.map(([f,c],o)=>[r[o].x+s*f,r[o].z+s*c])}:null}function iu(e){const t=e.reduce((s,f)=>s+f.x,0)/e.length,r=e.reduce((s,f)=>s+f.z,0)/e.length;let n=null,i=-1/0;function a(s,f){let c=!1,o=1/0;for(const u of e){const h=s-u.x,p=f-u.z,g=Math.max(0,Math.min(u.l,h*u.dx+p*u.dz));o=Math.min(o,Math.hypot(h-g*u.dx,p-g*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<p*u.dx/u.dz&&(c=!c)}const l=Math.min(o,6)-.06*Math.hypot(s-t,f-r);c&&o>4.16&&l>i+1e-6&&(i=l,n=[s,f])}a(t,r);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function ru({ring:e,H:t,U:r,V:n,shell:i,roof:a,quad:s,budget:f}){const c=e.length,o=2*c;if(c>36||o>f)return null;const l=su(e);if(!l)return null;const{inner:u,edges:h}=l,p=a.clone().multiplyScalar(.52),g=i.clone().multiplyScalar(1.09),d=([M,k])=>{const C=M-e[0][0],U=k-e[0][1];return[M,t+no,k,(C*r+U*n)/4,(-C*n+U*r)/4,-1]},m=([M,k],C)=>[M,t+C,k];for(let M=0,k=c-1;M<c;k=M++)s(d(e[k]),d(e[M]),d(u[M]),d(u[k]),g),s(m(u[M],0),m(u[k],0),m(u[k],no),m(u[M],no),p);const x={rise:no,quads:o};if(t<24||f-o<ps)return x;const b=iu(h);if(!b)return x;const v=(M,k,C,U=!1)=>[b[0]+M*r-k*n,t+C,b[1]+M*n+k*r,M/3,k/3,U?-1:0],y=(M,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([U,P])=>v(U*(2.45+k),P*(1.65+k),M,C)),w=y(.035,0),z=y(1.93,0),S=y(2.12,.09);s(...y(.035,.29),p);for(let M=0,k=3;M<4;k=M++)s(w[k],w[M],z[M],z[k],i),s(z[k],z[M],S[M],S[k],p);s(...y(2.12,.09,!0),g);for(const M of[-1.68,1.68])s(v(-1.5,M,.93),v(-.1,M,.93),v(-.1,M,1.52),v(-1.5,M,1.52),p);return x.quads+=ps,x}const li=new Set(["trunk","primary","secondary","tertiary"]),lu=new Set(["minor","residential","unclassified","service"]),cu=new Set(["minor","residential","unclassified"]),fu=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),uu=new Set(["school","university","college","kindergarten","civic","government","public"]),hu=new Set(["school","kindergarten","hospital","civic"]),du=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,Ao=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Ot=e=>!!e&&e!=="no"&&e!=="0",jo=e=>Ot(e.bridge)||Ot(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function pu(e){const t=li.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Ot(e.motorroad);return(t||lu.has(e.roadClass))&&!Ot(e.ramp)&&!Ot(e.motorroad)&&!jo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ms(e){return!e?.roadClass||Ot(e.ramp)||Ot(e.motorroad)||jo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!li.has(e.roadClass)&&!cu.has(e.roadClass)?!1:Ks(e).centerline}function mu(e){return fu.has(e?.roadClass)&&!Ot(e.ramp)&&!Ot(e.motorroad)&&!jo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function gu(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||jo(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(Ao))return;const n=r.map(t),[i,a]=n[0],[s,f]=n.at(-1),c=Math.hypot(s-i,f-a);if(!Number.isFinite(c)||c<2||c>74)return;const o=(s-i)/c,l=(f-a)/c;let u=0;for(const[h,p]of n){const g=(h-i)*o+(p-a)*l;if(g<u-.06||Math.abs((h-i)*l-(p-a)*o)>.62)return;u=g}return{x:i,z:a,dx:o,dz:l,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function da(e,t,r=pu){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(Ao))continue;const a=i.points.map(t),s=i.width/2,f=Xs(a,s+.45),c=[];let o=0;for(let l=1;l<a.length;l++){const[u,h]=a[l-1],[p,g]=a[l],d=Math.hypot(p-u,g-h);if(!Number.isFinite(d)||d<.01)continue;const m=(p-u)/d,x=(g-h)/d,b={x:u,z:h,dx:m,dz:x,len:d,start:o,r:s,line:i,edges:c,p:f[l-1],q:f[l]};c.push(b),n.push(b),o+=d}}return n}function vu(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,s=e.z-n.z,f=(s*e.dx-a*e.dz)/i;if(f<-.001||f>n.len+.001)continue;const c=(s*n.dx-a*n.dz)/i,o=c*Math.abs(i),l=(e.length-c)*Math.abs(i);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(r.some(d=>d.e.line===n.line&&Math.abs(d.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,p=-Math.min(h,(i>0?o:l)-.12),g=Math.min(h,(i>0?l:o)-.12);g-p<2||r.push({e:n,at:u,s:c,lo:p,hi:g,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function ci(e,{e:t,at:r,lo:n,hi:i,skew:a},s,f,c){const o=Math.min(e.half,t.r*.88),l=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,p=e.kind===1?0:.245*h,g=[];let d=1/0,m=-1/0;for(let x=0;x<u;x++){const b=n+x*h+p,v=n+(x+1)*h-p,y=r+(b+v)*a*.5,w=e.kind===1?(v-b)*a*.5:0;for(const[z,S]of l){const M=y+z,k=y+S,C=M-Math.abs(w),U=k+Math.abs(w);if(d=Math.min(d,C),m=Math.max(m,U),C<0||U>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const P of t.edges){if(P.start>=U)break;if(P.start+P.len<=C)continue;if(P.dx*t.dx+P.dz*t.dz<.955||g.length>=c)return;const A=(B,_)=>{const O=Math.min(1,Math.max(0,(B-P.start)/P.len)),E=(P.p?.[0]??P.dz)*(1-O)+(P.q?.[0]??P.dz)*O,R=(P.p?.[1]??-P.dx)*(1-O)+(P.q?.[1]??-P.dx)*O;return[P.x+P.dx*P.len*O+_*E,.132,P.z+P.dz*P.len*O+_*R]},I=[A(M+w,v),A(M-w,b),A(k-w,b),A(k+w,v)];if(![0,2].some(B=>I.every(_=>_[B]>(B===0?s:f)/2+.35)||I.every(_=>_[B]<-(B===0?s:f)/2-.35)))return;g.push(I)}}}return g.length?{pieces:g,start:d,end:m}:null}function qo(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function gs(e,t){if(!Array.isArray(e)||e.length<3||!e.every(Ao))return null;let r=0,n=0;for(const i of e){const[a,s]=t(i);r+=a,n+=s}return[r/e.length,n/e.length]}function xu(e,t,r,n,i,a,s,f,c){const o=da(e,t,ms);if(!o.length||s.length>=f)return;const l=da(e,t,mu),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function p(b,v,y){if(s.length>=f||v<2.4||v>b.total-2.4)return!1;const w=i.get(b.line)||[];if(w.some(([K,Y])=>v>K-y&&v<Y+y))return!1;const z=b.edges.find(K=>v>=K.start&&v<=K.start+K.len);if(!z||z.r<2.75)return!1;const S=v-z.start,M=z.x+z.dx*S,k=z.z+z.dz*S;if(c.some(K=>{const Y=Math.hypot(K[0]-M,K[1]-k),ae=K.length>=4?Math.abs(K[2]*z.dx+K[3]*z.dz)>.7:!0;return Y<(ae?10.5:4.8)}))return!1;const C=-z.dz,U=z.dx,P=z.r+1.2,A=M-C*P,I=k-U*P,B=M+C*P,_=k+U*P;if(Mo([A,I],[B,_],r/2+.45,n/2+.45))return!1;for(const K of l){if(K.line===b.line)continue;const Y=(K.r+1.05)**2;if(qo(K,M,k)<Y||qo(K,M-C*(z.r*.7),k-U*(z.r*.7))<Y||qo(K,M+C*(z.r*.7),k+U*(z.r*.7))<Y)return!1}const O={x:A,z:I,dx:C,dz:U,length:P*2,kind:2,half:1.65},E=z.r-.42;if(E*2<2)return!1;const R={e:z,at:v,s:P,lo:-E,hi:E,skew:0},V=ci(O,R,r,n,f-s.length);return!V||w.some(([K,Y])=>K<V.end+.1&&Y>V.start-.1)?!1:(w.push([V.start-.1,V.end+.1]),i.set(b.line,w),c.push([M,k,z.dx,z.dz]),a&&Es(a,O,R),s.push(...V.pieces),!0)}function g(b,v,y){let w=1/0,z=0;for(const S of b.edges){const M=Math.max(0,Math.min(S.len,(v-S.x)*S.dx+(y-S.z)*S.dz)),k=(S.x+S.dx*M-v)**2+(S.z+S.dz*M-y)**2;k<w&&(w=k,z=S.start+M)}return{dist:Math.sqrt(w),station:z}}const d=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!uu.has(b?.building))continue;const v=gs(b.points,t);v&&d.push(v)}for(const b of e.places||[])Ao(b?.point)&&(b.category?hu.has(b.category):du.test(String(b.name||"").trim()))&&d.push(t(b.point));d.sort((b,v)=>b[0]*b[0]+b[1]*b[1]-v[0]*v[0]-v[1]*v[1]);for(const[b,v]of d){if(s.length>=f)break;let y=null,w=null;for(const z of h){const S=g(z,b,v);S.dist<=48&&(!w||S.dist<w.dist)&&(y=z,w=S)}if(y){for(const z of[0,-5.5,5.5,-11,11])if(p(y,w.station+z,26))break}}const m=[];for(const b of h)for(const v of b.edges)for(const y of l){if(y.line===b.line||!ms(y.line))continue;const w=v.dx*y.dz-v.dz*y.dx,z=Math.abs(w);if(z<.34)continue;const S=y.x-v.x,M=y.z-v.z,k=(S*y.dz-M*y.dx)/w,C=(S*v.dz-M*v.dx)/w;if(k<-y.r*.85||k>v.len+y.r*.85||C<-v.r*.85||C>y.len+v.r*.85)continue;const U=v.start+Math.max(0,Math.min(v.len,k)),P=v.x+v.dx*Math.max(0,Math.min(v.len,k)),A=v.z+v.dz*Math.max(0,Math.min(v.len,k));if(m.some(V=>V.chain===b&&Math.abs(V.at-U)<22))continue;const I=Math.abs(v.dx*y.dx+v.dz*y.dz),B=(y.r+v.r*I)/z+3.4,_=y.start+C,O=y.edges.at(-1).start+y.edges.at(-1).len-_,E=_>v.r+8&&O>v.r+8&&y.edges.every(V=>V.start+V.len<=_-v.r-8||V.start>=_+v.r+8||y.dx*V.dx+y.dz*V.dz>.995),R=v.r>=4.25&&y.r>=3.75&&U>B+8&&b.total-U>B+8&&E;m.push({chain:b,at:U,ix:P,iz:A,setback:B,fourWay:R,d2:P*P+A*A})}m.sort((b,v)=>b.d2-v.d2);for(const b of m){if(s.length>=f)break;const v=[b.at-b.setback,b.at+b.setback].map(w=>{const z=b.chain.edges.find(k=>w>=k.start&&w<=k.start+k.len),S=z?z.x+z.dx*(w-z.start):b.ix,M=z?z.z+z.dz*(w-z.start):b.iz;return{st:w,d2:S*S+M*M}}).sort((w,z)=>w.d2-z.d2);let y=0;for(const{st:w}of v)if(p(b.chain,w,24)&&(y++,!b.fourWay||y>=2))break}const x=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const v=gs(b.points,t);v&&h.some(y=>g(y,v[0],v[1]).dist<=45)&&x.push(v)}if(x.length>=5){const b=new Uint8Array(x.length),v=[];for(let y=0;y<x.length;y++){if(b[y])continue;const w=[x[y]];b[y]=1;for(let z=y+1;z<x.length;z++)!b[z]&&Math.hypot(x[z][0]-x[y][0],x[z][1]-x[y][1])<=38&&(b[z]=1,w.push(x[z]));if(w.length>=5){const z=w.reduce((M,k)=>M+k[0],0)/w.length,S=w.reduce((M,k)=>M+k[1],0)/w.length;v.push([z,S])}}v.sort((y,w)=>y[0]*y[0]+y[1]*y[1]-w[0]*w[0]-w[1]*w[1]);for(const[y,w]of v){if(s.length>=f)break;let z=null,S=null;for(const M of h){const k=g(M,y,w);k.dist<=45&&(!S||k.dist<S.dist)&&(z=M,S=k)}if(z){for(const M of[0,-6,6,-12,12])if(p(z,S.station+M,38))break}}}}function bu(e,t,r,n,i=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],c=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=da(e,t);if(l.length){let u=18e4;const h=new Map;for(const g of e.crossings){const d=gu(g,t);if(!d)continue;const m=d.x+d.dx*d.length,x=d.z+d.dz*d.length;if(Mo([d.x,d.z],[m,x],r/2+.35,n/2+.35))continue;const b=[d.x.toFixed(3)+","+d.z.toFixed(3),m.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=d.kind||(d.distance=Math.hypot(d.x+m,d.z+x)/2,h.set(b,d))}const p=[...h.values()].sort((g,d)=>g.distance-d.distance||d.kind-g.kind);for(const g of p.slice(0,192)){if((u-=l.length)<0||f.length>=s)break;for(const d of vu(g,l)){const m=d.e.line,x=c.get(m)||[];if((u-=d.e.edges.length*(g.kind===1?2:Math.ceil(d.e.r*2.3)*(g.kind===3?2:1)))<0)break;const b=ci(g,d,r,n,s-f.length);if(!b||x.some(([y,w])=>y<b.end+.1&&w>b.start-.1))continue;x.push([b.start-.1,b.end+.1]),c.set(m,x);const v=d.at-d.e.start;o.push([d.e.x+d.e.dx*v,d.e.z+d.e.dz*v,d.e.dx,d.e.dz]),a&&Es(a,g,d),f.push(...b.pieces)}}}}xu(e,t,r,n,c,a,f,s,o);for(const[l,u]of c)i.set(l,[...i.get(l)||[],...u].sort((h,p)=>h[0]-p[0]));return f}const yu=new Ee(5398890),wu=new Ee(12502728),Xo=new Ee(3752776),oo=.12,bn=.24,ao=.31;function Mu(e,t,r,n,i,a=yu){const s=[];for(const[h,p]of e){const g=s.at(-1);if(!g){s.push({x:h,z:p,along:0});continue}const d=h-g.x,m=p-g.z,x=Math.hypot(d,m);x<.01||(g.n=[m/x,-d/x],s.push({x:h,z:p,along:g.along+x}))}if(s.length<2)return;const f=s.at(-1).along,c=Math.min(1.5,f/3),o=[],l=[],u=t+.45;for(let h=0;h<s.length;h++){const p=s[h],g=s[h-1]?.n||p.n,d=p.n||g,m=g[0]*d[0]+g[1]*d[1];p.nx=m<-.5?d[0]:(g[0]+d[0])/(1+m),p.nz=m<-.5?d[1]:(g[1]+d[1])/(1+m),o.push([p.x-p.nx*t,p.z-p.nz*t]),l.push([p.x+p.nx*t,p.z+p.nz*t])}i.push({pts:o.concat(l.reverse()),H:bn});for(let h=1;h<s.length;h++){const p=s[h-1],g=s[h],d=g.along-p.along,m=(b,v,y,w=0,z=0)=>{const S=(b-p.along)/d,M=Math.max(0,Math.min(1,b/c,(f-b)/c));return[p.x+(g.x-p.x)*S+v*(p.nx+(g.nx-p.nx)*S),y===0?0:oo+(y-oo)*M,p.z+(g.z-p.z)*S+v*(p.nz+(g.nz-p.nz)*S),v,b,w,z]},x=b=>n(m(b,-u,oo),m(b,u,oo),m(b,u,0),m(b,-u,0),Xo);h===1&&x(0),h===s.length-1&&x(f);for(const[b,v,y]of qs(r,p.along,d)){let w=p.along+b*d;const z=p.along+v*d;for(const S of[c,f-c,z])if(!(S<=w||S>z)){n(m(w,t,bn,t,y),m(w,-t,bn,t,y),m(S,-t,bn,t,y),m(S,t,bn,t,y),a);for(const M of[-1,1]){const k=(C,U,P,A,I)=>n(m(w,C*M,U),m(S,C*M,U),m(S,P*M,A),m(w,P*M,A),I);k(t,bn,t+.12,ao,Xo),k(t+.12,ao,u,ao,wu),k(u,ao,u,0,Xo)}w=S}}}}const ku=`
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
`;function Su(){const e=new ln({side:un}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+ku)},e}function vs(e,t,r){if(!e.length)return null;const n=[],i=[];let a=0,s=0;function f(h,p,g){for(const d of[h,p,g])n.push(d[0],d[1],d[2]),i.push(d[3],d[4],d[5],d[6])}function c(h,p,g,d){f(h,p,g),f(g,d,h)}const o=t([0,0]);for(const{a:h,b:p,width:g,kind:d,height:m,agri:x,stone:b,residential:v,dropA:y,dropB:w,side:z,normalA:S,normalB:M,bands:k,backLimit:C}of e){let ce=function(X,se,T,ne,G,ze){const ve=Ce=>[[-T,ne],[-T,G],[T,G],[T,ne]].map(([Be,Ie])=>{const Ue=ie(Ce,Be,Ie);return Ue[6]=ze,Ue}),Pe=ve(X),ke=ve(se);for(let Ce=0;Ce<4;Ce++){const Be=(Ce+1)%4;c(Pe[Ce],Pe[Be],ke[Be],ke[Ce])}c(...Pe),c(...ke.reverse())},le=function(X){R?R!==2&&c(...X):(c(X[0],X[1],X[3],X[6]),f(X[1],X[2],X[3]),c(X[3],X[4],X[5],X[6]))};const[U,P]=t(h),[A,I]=t(p),B=Math.hypot(A-U,I-P),_=(A-U)/B,O=(I-P)/B,E=g*.5,R=d==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[d],V=R===2?x?-(m??1.5):m??1.31:E,K=X=>{if(!X)return[-O,_];const se=t(X);return[se[0]-o[0],se[1]-o[1]]},Y=K(S),ae=K(M),ie=(X,se,T)=>{const ne=X/B,G=Y[0]*(1-ne)+ae[0]*ne,ze=Y[1]*(1-ne)+ae[1]*ne;return[U+_*X+G*se,T,P+O*X+ze*se,X,R?T:se*z,V,R]};if(R?s+=B:a+=B,d==="guardrail"){const X=Math.max(1,Math.ceil(B/5));for(let se=0;se<X;se++)ce(B*se/X,B*(se+1)/X,.065,.45,.77,7);for(let se=.2;se<B;se+=2.5)ce(Math.max(0,se-.065),Math.min(B,se+.065),.055,-.35,.83,7);continue}if(d==="retaining"){const X=m??2,se=r?Math.min(1.65,Math.max(1.05,X*.45)):X,T=r?-1.25:-.45,ne=Math.max(1,Math.ceil(B/4));for(let G=0;G<ne;G++){const ze=B*G/ne,ve=B*(G+1)/ne;if(b){ce(ze,ve,.24,T,se,10);continue}ce(ze,ve,.15,T,se,8),ce(ze,ve,.175,se,se+.08,9)}continue}if(d==="block"){const X=m??1.18;if(ce(0,B,.105,0,X,4),ce(0,B,.125,X,X+.06,6),X>=1.3&&B>=2.4){const se=Math.max(1,Math.round(B/3.2));for(let T=0;T<=se;T++){const ne=.18+(B-.36)*T/se;ce(ne-.16,ne+.16,.16,0,X+.12,5),ce(ne-.19,ne+.19,.19,X+.12,X+.18,6)}}continue}if(v){const X=d==="hedge",se=m!=null?m-.085:X?1.1:d==="wall"?1.44:1.03;if(ce(0,B,X?.23:.135,0,se,4),ce(0,B,X?.27:.175,se,se+.085,6),m==null&&B>=.5){const T=Math.max(1,Math.round((B-.5)/4.2));for(let ne=0;ne<=T;ne++){const G=.25+(B-.5)*ne/T;if(ne&&B<1.05)break;ce(G-.206,G+.206,.206,0,se+.24,5),ce(G-.245,G+.245,.245,se+.24,se+.34,6)}}if(!X)continue}const me=k?.length?tl(k,B):null,ye=X=>{const se=d==="hedge",T=d==="fence",ne=Math.min(1,y?X:1,w?B-X:1);if(!R){const ke=me?.depth(X)??0,Ce=C??E,Be=Math.min(ne,1-ke),Ie=.126+.144*Be,Ue=[ie(X,(-E-.15)*z,.06),ie(X,(-E-.15)*z,Ie-.022),ie(X,(-E-.127)*z,Ie),ie(X,(-E-.025)*z,Ie),ie(X,-E*z,.126+.124*Be),ie(X,Ce*z,.126+.124*ne),ie(X,Ce*z,.06)];if(ke)for(const Ze of Ue)Ze[6]=-ke;return Ue}const G=se?(v?1.49:.94)+.055*Math.sin((U+P+X)*1.7):m??1.31,ze=se?(v?.22:E)*(.81+.07*Math.sin(U+3*X+P)):E;if(T)return[ie(X,0,0),ie(X,0,G)];const ve=v?1.185:0,Pe=v?.2:E;return[ie(X,-Pe,ve),ie(X,-ze,G),ie(X,ze,G),ie(X,Pe,ve)]},re=[0];if(d==="hedge")for(let X=1.6;X<B-.25;X+=1.6)re.push(X);if(!R){const X=Math.min(1,B/2);y&&re.push(X),w&&B-X>re.at(-1)&&re.push(B-X)}if(me){re.push(...me.rows),re.sort((X,se)=>X-se);for(let X=re.length-1;X>0;X--)re[X]-re[X-1]<.001&&re.splice(X,1)}re.push(B);let je=ye(0);S||le(je);for(const X of re.slice(1)){const se=ye(X);for(let T=1;T<se.length;T++)c(je[T-1],je[T],se[T],se[T-1]);je=se}M||le(je)}const l=new At;l.setAttribute("position",new Qe(n,3)),l.setAttribute("edge",new Qe(i,4)),r?yo(l,r):l.computeVertexNormals();const u=new vt(l,Su());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function zu(e,t,r,n,i,a){const s=e.flat(),f=new Map,c=u=>[...s[u],0];function o(u,h){const p=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(p))return f.get(p);const g=s[u].map((x,b)=>(x+s[h][b])/2);let d=1/0;for(const x of e)d=Math.min(d,$o(x,g,!0).min);const m=[...g,Math.sqrt(d)];return f.set(p,m),m}function l(u,h,p){for(const[g,d,m]of[u,h,p])n.push(g,r,d),i.push(.07,.117,.102),a.push(m)}for(const[u,h,p]of t){if(s.length>192){l([...s[u],.4],[...s[p],.4],[...s[h],.4]);continue}const g=o(u,p),d=o(p,h),m=o(h,u);l(c(u),g,m),l(g,c(p),d),l(m,d,c(h)),l(g,d,m)}}function Cu(e,t){e.geometry.setAttribute("bankDistance",new Qe(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Yt=.06,xs={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Au={beach:Yt+.001,estate:Yt-.02,field:Yt-.002,grass:Yt,park:Yt+.002,wood:Yt+.004,water:Yt+.006};function wo([e,t],r){let n=!1;for(let i=0,a=r.length-1;i<r.length;a=i++){const[s,f]=r[a],[c,o]=r[i];f>t!=o>t&&e<s+(c-s)*(t-f)/(o-f)&&(n=!n)}return n}function Mn([e,t],r,n,i=!0){for(let a=i?0:1,s=i?r.length-1:0;a<r.length;s=a++){const[f,c]=r[s],o=r[a][0]-f,l=r[a][1]-c,u=Math.max(0,Math.min(1,((e-f)*o+(t-c)*l)/(o*o+l*l||1)));if((e-f-o*u)**2+(t-c-l*u)**2<n*n)return!0}return!1}function so(e,{points:t,holes:r},n){return Mn(e,t,n)||wo(e,t)&&!r?.some(i=>i?.length>=3&&wo(e,i)&&!Mn(e,i,n))}function io(e,t,r,n,i,a){if(!r.length)return;const s=new At;s.setAttribute("position",new Qe(r,3)),s.setAttribute("color",new Qe(n,3)),s.computeVertexNormals();const f=new va({vertexColors:!0,roughness:i,side:un}),c=new vt(s,f);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function ju(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>Ct(i,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Hn.union(...r.map(i=>i.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function fi([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Uu(e,t){const[r,n,i,a]=fi(e.rings),s=t.filter(({box:[f,c,o,l]})=>f<i&&c<a&&o>r&&l>n);if(!s.length)return[e];try{return Hn.difference(e.rings,...s.map(f=>f.rings)).map(([f,...c])=>Ct({points:f,holes:c},o=>o,8192)).filter(Boolean)}catch{return[e]}}function Pu(e,t,r,n){const{rings:i}=e;if(!Sn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=r/2+.4,s=n/2+.4;try{return Hn.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([c,...o])=>Ct({points:c,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Kt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Bu(e,t,r=!1){const n=e.points.map(l=>l[0]),i=e.points.map(l=>l[1]),a=r&&e.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),c=Math.max(...i),o=[];for(let l=Math.floor(Math.min(...n)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=c;u+=a){const h=Math.round(l*487+u),p=[l+Kt(h)*2*s-s,u+Kt(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p,d:(p[0]-t[0])**2+(p[1]-t[1])**2}):yield{seed:h,p}}if(e.kind==="wood")yield*o.sort((l,u)=>Kt(l.seed+31)-Kt(u.seed+31));else if(e.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Kt(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function Iu({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:a,shore:s,level:f,continuous:c=!1}){const o=new An;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(T=>T?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return o;const u=T=>Jt(T,r,n),h=[],p=[],g=[],d=[],m=[],x=[],b=[],v=[],y=[],w=[],z=[],S=[],M=[],k=[],C=r*Math.PI/180,U=Math.cos(C),P=Math.sin(C),A=[],I=(e.full?.land||e.land||[]).filter(T=>T.kind==="water"&&T.points?.length),B=ju(e.land||[]).sort((T,ne)=>Ve(T,n,!0)-Ve(ne,n,!0)),_=(e.estates||[]).filter(T=>T.points.length<=512).sort((T,ne)=>Ve(T,n,!0)-Ve(ne,n,!0)).slice(0,20).map(T=>({...T,kind:"estate"})),O=(e.land||[]).filter(T=>T.kind==="field"&&T.points?.length).map(T=>Ct(T,u,2048)).filter(Boolean).map(({rings:T})=>({rings:T,box:fi(T)}));for(const T of[...B,...(e.land||[]).filter(ne=>ne.kind!=="park"),..._]){if(s&&T.kind==="beach"||!Object.hasOwn(xs,T.kind)||!T.points?.length)continue;const ne=Ct(T,u,2048);if(!ne)continue;const G=T.kind==="water"&&T.ocean===!0;let ze=Pu(ne,G?"ocean":T.kind,i,a);if(G&&b.push(T),c&&T.kind==="wood"&&e.coverGrid?.some(Be=>T.points.every(([Ie,Ue])=>Ie>=Be.west-.01&&Ie<=Be.east+.01&&Ue>=Be.south-.01&&Ue<=Be.north+.01))){ze.length&&A.push(T);continue}if(T.kind==="wood"&&O.length&&(ze=ze.flatMap(Be=>Uu(Be,O))),!ze.length)continue;const ve=T.kind==="water",Pe=new Ee(T.jimok==="답"?9672540:T.jimok==="과"?9279574:xs[T.kind]),ke=Au[T.kind]+(T.kind==="field"&&T.jimok?.003:0),Ce=T.kind==="field"?T.rowNormal??Us(T.points):null;for(const{rings:Be,faces:Ie}of ze){if(ve&&T.channel){zu(Be,Ie,ke,S,M,k);continue}const Ue=Be.flat();for(const[Ze,Ge,L]of Ie)for(const te of[Ze,L,Ge]){const[N,Z]=Ue[te];if(G){m.push(N,ke,Z),x.push(n[0]-U*N-P*Z,n[1]+P*N-U*Z);continue}if(T.kind==="beach"){g.push(N,ke,Z),d.push(Pe.r,Pe.g,Pe.b);continue}if(!ve){const H=n[0]-U*N-P*Z,W=n[1]+P*N-U*Z;p.push(H,W,T.kind==="estate"?-1:Ce?T.jimok==="답"?3:T.jimok==="과"?4:2:T.kind==="wood"?1:0),h.push(Ce?H*Ce[0]+W*Ce[1]:0)}(ve?w:v).push(N,ke,Z),(ve?z:y).push(Pe.r,Pe.g,Pe.b)}}(T.kind==="wood"||T.kind==="park"||T.kind==="estate")&&A.push(T)}for(const T of l)A.push(T);const E=()=>{io(o,"지도 녹지",v,y,.96);const T=o.getObjectByName("지도 녹지");return T&&T.geometry.setAttribute("cover",new Qe(p,3)),T&&T.geometry.setAttribute("rowPhase",new Qe(h,1)),ti(o,T)};if(io(o,"지도 수면",w,z,.34),io(o,"지도 수로",S,M,.56),S.length&&Cu(o.children.at(-1),k),g.length){io(o,"지도 해변",g,d,1);const T=o.children.at(-1).material;T.onBeforeCompile=ne=>{ne.vertexShader=`varying vec2 sandPoint;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ne.fragmentShader=`varying vec2 sandPoint;
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const T=new At;T.setAttribute("position",new Qe(m,3)),T.setAttribute("uv",new Qe(x,2));const ne=new vt(T,sr(o,b,s));ne.name="지도 바다 · 해안선",ne.userData.siteBackdrop=ne.userData.__noGtao=!0,o.add(ne)}if(!A.length)return E(),o;const R=new Set,V=ra(),K=ra(),Y=e.full||e,ae=t.map(T=>({points:[T.a,T.b],radius:T.width/2})),ie=(e.buildings||[]).filter(T=>T.residential&&T.sign&&T.height>=18),ce=[...Y.buildings||[],...e.extra||[]],me=(Y.land||[]).filter(T=>T.points?.length),ye=[...new Set([...me,...e.land||[]])].filter(T=>T.kind==="field"&&T.points?.length);let re=0;const je=!!(c||l.length),le=je?220:96;let X=A.filter(T=>T.kind==="wood").length;for(const T of A){const ne=T.kind==="estate",G=T.kind==="park",ze=G?48:ne?96:le;let ve=ze;if(T.kind==="wood"&&(ve=R.size+Math.ceil((ze-R.size)/Math.max(1,X)),X--),!(R.size>=ve))for(const{p:Pe,seed:ke}of Bu(T,n,je)){if(R.size>=ve)break;const Ce=G?1.68+Kt(ke+2)*1.2:ne?1.72+Kt(ke+2)*1.28:1.8+Kt(ke+2)*1.55;if(ne){if(re>=48)break;if(!ie.some(Ue=>{const Ze=Ve(Ue,Pe,!0);return Ze>16&&Ze<361})||me.some(Ue=>so(Pe,Ue,Ce)))continue}if(R.has(ke)||!wo(Pe,T.points)||Mn(Pe,T.points,Ce)||T.holes?.some(Ue=>wo(Pe,Ue)||Mn(Pe,Ue,Ce))||ye.some(Ue=>so(Pe,Ue,Ce))||I.some(Ue=>so(Pe,Ue,Ce))||ce.some(Ue=>so(Pe,Ue,Ce))||ae.some(Ue=>Mn(Pe,Ue.points,Ue.radius+(ne?Ce:.4),!1))||Y.roads?.some(Ue=>Mn(Pe,Ue.points,Ce+(Ue.width||5)/2+.5,!1)))continue;const[Be,Ie]=u(Pe);if(!(Math.abs(Be)<i/2+Ce+1&&Math.abs(Ie)<a/2+Ce+1)){if(R.add(ke),ne){re++;const[Ue,Ze]=Pe,Ge=(L,te)=>{const N=Ue+te*Ce*Math.cos(L),Z=Ze+te*Ce*Math.sin(L),[H,W]=u([N,Z]);v.push(H,Yt-.008,W),y.push(.14,.21,.075),p.push(N,Z,-2-te),h.push(0)};for(let L=0;L<10;L++)Ge(0,0),Ge((L+1)*Math.PI/5,1),Ge(L*Math.PI/5,1)}Rl(G||c&&!ne?V:K,Be,Ie,Ce,ke,r*Math.PI/180,T.kind==="wood",f?.(Be,Ie)??0)}}}const se=E();return la(o,"공원 조경 · 위치 추정",V,se),la(o,"수림 표현 · 위치 추정",K,se),o}const Du=.076;function Fu(e){let t=0,r=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const s=e[i][0]-e[a][0],f=e[i][1]-e[a][1],c=Math.hypot(s,f);if(c>t){t=c;const o=s<0||s===0&&f<0?-1:1;r=s*o/c,n=f*o/c}}return[r,n]}function pa(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,s),i=Math.max(i,s);return[t,r,n,i]}function Ru(e,t,r,n,i){const{rings:a}=e,[s,f,c,o]=pa(a[0]),l=[];if(t>0&&r>0&&Sn(a[0],t,r,a.slice(1))){const u=t/2+.4,h=r/2+.4;l.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);for(const u of i)u.r<=s||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);if(!l.length)return[e];try{return Hn.difference(a,...l).map(([h,...p])=>Ct({points:h,holes:p},g=>g,2048)).filter(Boolean)}catch{return[e]}}const Eu=`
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
`;function Lu(){const e={value:0},t={value:0},r={value:0},n=new va({color:4671820,roughness:.95,side:un});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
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
      ${Eu}
    `)},n}function _u({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],f=[];for(const x of s){if(!x?.points?.length||x.size)continue;const b=Ct(x,t,512);if(!b)continue;const[v,y,w,z]=pa(b.rings[0]);f.push({rings:b.rings,l:v-.2,b:y-.2,r:w+.2,t:z+.2})}const c=[],o=[],l=[];let u=0,h=0;const p=new Set;for(const x of a.slice(0,64)){const b=Ct(x,t,2048);if(!b)continue;const v=b.rings[0],y=Math.abs(gt(v))/2;if(y<28)continue;const[w,z,S,M]=pa(v),k=[Math.round((w+S)*2),Math.round((z+M)*2),Math.round(y/4)].join(":");if(p.has(k))continue;p.add(k);let[C,U]=Fu(v),P=-U,A=C,I=1/0,B=-1/0,_=1/0,O=-1/0;for(const[re,je]of v){const le=re*C+je*U,X=re*P+je*A;I=Math.min(I,le),B=Math.max(B,le),_=Math.min(_,X),O=Math.max(O,X)}if(O-_>B-I){[C,U,P,A]=[P,A,-C,-U],I=1/0,B=-1/0,_=1/0,O=-1/0;for(const[re,je]of v){const le=re*C+je*U,X=re*P+je*A;I=Math.min(I,le),B=Math.max(B,le),_=Math.min(_,X),O=Math.max(O,X)}}const E=B-I,R=O-_,V=(I+B)*.5,K=(_+O)*.5,Y=Math.max(0,E*.5-1.05),ae=Math.max(0,R*.5-1.05),ie=R>=13.5&&E>=5.5?2:R>=6.2&&E>=5?1:0,ce=ie===2?ae:ie===1?-ae:0,ye=Ru(b,r,n,f,l).filter(re=>Math.abs(gt(re.rings[0]))/2>=18);if(ye.length){l.push({rings:b.rings,l:w,b:z,r:S,t:M}),u++;for(const re of ye)h+=Math.abs(gt(re.rings[0]))/2;for(const re of ye){const je=re.rings.flat();for(const[le,X,se]of re.faces)for(const T of[le,se,X]){const[ne,G]=je[T],ze=ne*C+G*U-V,ve=ne*P+G*A-K;c.push(ne,Du,G),o.push(ze,ve,Y,ce)}}}}if(!c.length)return null;const g=new At;g.setAttribute("position",new Qe(c,3)),g.setAttribute("parking",new Qe(o,4)),i?yo(g,i):g.computeVertexNormals();const d=Lu(),m=new vt(g,d);return m.name="지도 주차장",Object.assign(m.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),m.receiveShadow=!0,m}function Nu({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:f}){const c=Dc({terrain:a,data:e,bearing:t,offset:r,w:n,d:i,connected:s}),o=new An;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),h=Math.sin(l),p=N=>Jt(N,t,r),g=mc(),d=[],m=ou(f);let x=!1,b=!1;const v=[];function y(){if(m.show(x),b)for(const N of v)N.visible=!1}const w=c?.connected?ir(e,a):null,{visual:z,junctions:S}=ia(e),M=new Map,k=bu(z,p,n,i,S,M),C=[],U=Hs(z,p,n,i,r,M,a,C),P=Iu({data:z,edges:U,bearing:t,offset:r,w:n,d:i,shore:w,level:c,continuous:!!c?.connected});if(o.add(P),c)for(const N of P.children)(N.name==="지도 녹지"||N.name==="지도 해변"||N.name==="지도 수로")&&yo(N.geometry,c);const A=_u({data:z,project:p,w:n,d:i,level:c});A&&o.add(A);const I=new Map,B=[],_=new Map;function O(N){return I.has(N)||I.set(N,{pos:[],rgb:[],attr:[]}),I.get(N)}function E(N,Z,H,W,j){for(const D of[Z,H,W])N.pos.push(D[0],D[1],D[2]),N.attr.push(D[3]||0,D[4]||0,D[5]||0,D[6]||0);for(let D=0;D<3;D++)N.rgb.push(j.r,j.g,j.b)}function R(N,Z,H,W,j,D){E(N,Z,H,W,D),E(N,W,j,Z,D)}let V=au,K=0,Y=0,ae=0,ie=0,ce=0;const me=e.extra?[...e.buildings,...e.extra]:e.buildings,ye=Vf(me,N=>{const Z=Ct(N,p);if(!Z)return!1;const{rings:H}=Z;return!Sn(H[0],n,i,H.slice(1))||!N.size&&Pa(H,n,i)}),re=ba(e),je=(e.land||[]).filter(N=>N.kind==="field"&&N.points?.length&&["전","답","과"].includes(N.jimok)),le=Ji(me,e.shops),X=Hf(me,je,e.industrialZones,le),se=Xf(e.roads||[],p),T=[],ne=c?.connected?e.distantBuildings:null;let G=0;function ze(N,Z){for(let H=0;H<N.length+(Z?.length||0);H++){const W=H>=N.length,j=W?Z[H-N.length]:N[H];if(!W&&ye.has(j))continue;const D=Ct(j,p);if(!D)continue;const{rings:q,faces:ee}=D;if(Sn(q[0],n,i,q.slice(1))){if(j.roofEvidence)continue;if(W||j.size||!Pa(q,n,i)){!W&&!j.size&&ae++;continue}}const J=q[0].reduce(([Re,_e],[He,$e])=>[Re+He,_e+$e],[0,0]),Q=le.get(j),ue=Q?.length&&!j.residential&&!j.industrial,be=j.estimated&&!j.explicitHeight&&!j.registryHeight&&j.floors&&j.height===j.floors*3,he=j.building==="house"?2.8:j.building==="greenhouse"?3.1:j.building==="barn"?3.8:j.building==="religious"?4.2:j.building==="school"?3.6:ue||j.building==="retail"?3.5:3;let oe=j.industrial&&j.floors===1&&j.estimated&&!j.registryHeight&&!j.explicitHeight?Math.max(6,j.height):be?he*j.floors:Math.min(W?650:400,Math.max(2,Number(j.height)||7));const de=O(j.roofEvidence?"aerial-halls":W?"skyline":Math.round(Math.atan2(J[0],J[1])*12/Math.PI));let Me=c?c(J[0]/q[0].length,J[1]/q[0].length):0;const we=q[0],Fe=we.reduce((Re,_e,He)=>{const $e=we[(He+1)%we.length];return Math.max(Re,Math.hypot(_e[0]-$e[0],_e[1]-$e[1]))},0),De=Math.abs(gt(q[0]))/2,Je=!!(e?.industrialZones?.length&&j.points?.length&&e.industrialZones.some(Re=>Ve(Re,j.points[0],!0)===0)),Te=!W&&c?.connected&&Ff(j,De,Fe,Je||re==="industrial",ue);Te&&(oe=Te);const fe={mesh:{visible:!0},start:de.pos.length/3,rings:q,H:oe+Me,base:Me};(de.parts??=[]).push(fe),!W&&!j.roofEvidence&&_.set(j,fe);const{kind:tt,seed:We,pitch:et,levels:$,ux:pe,uy:xe,shell:Xe,roof:Oe,accent:Ye,design:Le,hall:lt}=hc(j.points,oe,j);fe.use=ue?Ae.shop:sl(j,oe,{kind:tt,levels:$,hall:lt,district:re,area:De,span:Fe,inIndustrialZone:Je,crops:W?null:je});const It=fe.use===Ae.barn&&X.has(j);It&&(fe.use=Ae.greenhouse);const hn=!!Le||!!j.levels||!!j.sign&&j.residential===!0&&oe>=18,{shell:dn,roof:ui}=fc(fe.use,We,Xe,Oe,hn);if(fe.use===Ae.other&&j.official&&j.useGroup==="office"&&!hn&&(fe.wallPaint=12),c?.connected&&!W&&!j.size&&!j.roofEvidence&&(fe.use===Ae.factory||fe.use===Ae.warehouse)){const Re=j.estimated&&!j.explicitHeight&&!j.registryHeight&&j.floors===1&&oe>=6&&!j.holes?.length;Me=Rf(c,q,Me,oe,Re),fe.hallPlinth=!0,fe.base=Me,fe.H=Me+oe}const Uo=W?null:qf(q[0],se);Q&&Uo&&!j.industrial&&!j.residential&&T.push({...Uo,project:p,base:Me,height:oe-.23,levels:$,shops:Q,owner:fe});const jt=new Ee(dn),Dt=new Ee(ui),Un=jt.clone().multiplyScalar(.68),Qt=q.flat(),Ma=tt===4||fe.use===Ae.factory||fe.use===Ae.warehouse||fe.use===Ae.barn,en=-pe*u+xe*h,tn=-pe*h-xe*u,Pn=Re=>{const[_e,He]=Qt[Re],$e=_e-Qt[0][0],ft=He-Qt[0][1];return[_e,oe,He,($e*en+ft*tn)/(Ma?.72:3.6),(-$e*tn+ft*en)/5,Ma?-2:-1,We]},hi=j.estimated!==!1,di=[Ae.house,Ae.factory,Ae.warehouse,Ae.religious,Ae.greenhouse,Ae.barn].includes(fe.use),Ht=(It||j.roof!=="flat")&&(It||j.industrial||j.building||c?.connected&&(lt>0||di))&&!W&&!j.size&&!j.registryHeight&&!j.explicitHeight&&hi&&q.length===1&&($<=2||fe.use===Ae.religious&&$<=3)&&ri(Qt,fe.use,oe,It),ka=Ht&&fe.use===Ae.greenhouse&&$===1&&(It||!j.roof);if(ka){if(c){const _e=(He,$e)=>-c(He,$e);_e.connected=c.connected;for(let He=0;He<Qt.length;He++)Me=Math.max(Me,-bo(_e,...Qt.at(He-1),...Qt[He]));fe.base=Me,fe.H=Me+oe}const Re=[0,1,2,3].map(_e=>Pn((_e+Ht.i)%4));Gf(Re,Ht.rise,(..._e)=>R(de,..._e,Dt),_e=>{fe.H+=Ht.rise,fe.roof={block:j,end:de.pos.length/3,original:Dt};for(const He of _e)E(de,...He.map($e=>$e.slice(0,3)),jt)})}else if(Ht){const[Re,_e,He,$e]=[0,1,2,3].map(nt=>Pn((nt+Ht.i)%4)),ft=(nt,qt)=>nt.map((pn,xt)=>xt===1?oe+Ht.rise:(pn+qt[xt])/2),at=ft(Re,_e),st=ft(He,$e);R(de,Re,at,st,$e,Dt),R(de,at,_e,He,st,Dt),fe.H+=Ht.rise,fe.roof={block:j,end:de.pos.length/3,original:Dt};const Ne=nt=>nt.slice(0,3);E(de,Ne(Re),Ne(_e),Ne(at),jt),E(de,Ne(He),Ne($e),Ne(st),jt)}else{!W&&!j.size&&!j.roofEvidence&&(fe.use===Ae.factory||fe.use===Ae.warehouse)&&c?.limitRoof?.(q,Me+oe);for(const[Re,_e,He]of ee)E(de,Pn(Re),Pn(He),Pn(_e),Dt);!W&&!j.size&&(fe.roof={block:j,end:de.pos.length/3,original:Dt})}const qn=!W&&j.residential&&oe>=18&&q.length===1&&V>0&&ru({ring:q[0],H:oe,U:en,V:tn,shell:jt,roof:Dt,quad:(...Re)=>R(de,...Re),budget:V});if(qn&&(V-=qn.quads),!W)for(const Re of q)d.push({pts:Re,H:oe,owner:fe});const pi=!W&&j.sign?$l(q[0],en,tn):null;for(const Re of q)for(let _e=0,He=Re.length-1;_e<Re.length;He=_e++){const[$e,ft]=Re[He],[at,st]=[Re[_e][0]-$e,Re[_e][1]-ft],Ne=Math.hypot(at,st);if(Ne<1e-6)continue;const nt=Re===q[0]&&_e===Uo?.i,qt=fe.use===Ae.factory||fe.use===Ae.warehouse||fe.use===Ae.barn,pn=se.length||!lt?nt:Re===q[0]&&at*en+st*tn<-.8*lt,xt=(j.industrial===!0||["factory","warehouse","barn"].includes(j.building)||(Je||re==="industrial")&&!j.residential&&Ne>=9)&&!j.holes?.length,Ft=(oe-.23)/Math.max(1,$),bt=qt&&pn&&!W&&Ne>=6&&oe>=3&&($===1&&lt>0||xt&&$<=2&&Ft>=2.7),Ut=qt?4.6:fe.use===Ae.greenhouse?3.2:fe.use===Ae.shop?3.3:fe.use===Ae.religious?3.8:3.55,nn=W?Math.max(1,Math.round(Ne/et)):bt?Math.max(Ne>=6?3:1,2*Math.floor(Ne/Ut/2)+1):fe.use===Ae.house?nt?Math.min(4,Math.max(1,Math.round(Ne/4.2))):Math.max(1,Math.min(2,Math.floor(Ne/6.5))):Math.max(1,Math.round(Ne/(nt?Ut:Ut*1.4))),on=bt?6+Math.min(.86,4.2/Ft):tt+.1+.8*((We+(_e+1)*.61803398875)%1),an=(ut,yt,mn)=>[$e+ut*at,yt,ft+ut*st,ut*nn-(bt||nt&&fe.use===Ae.shop?Math.floor(nn/2):0),yt*$/(W?oe:oe-.23),mn,We],Rt=(ut,yt,mn,Bn)=>R(de,an(0,ut,Bn),an(1,ut,Bn),an(1,yt,Bn),an(0,yt,Bn),mn);if(!W&&(j.levels||j.sign&&oe>=18)&&Re===q[0]){const ut=new Ee(Ye??7049602),yt=new Ee(10197902),mn=xo(Ne);if(mn<16&&(!j.housingFloors||Math.abs(at*en+st*tn)<Ne*.4)){if(Rt(0,3,yt,0),Rt(3,oe-.23,jt,0),pi?.has(_e)){const rt=o.children.length;m.add(o,fe,j.sign,$e,ft,at,st,oe,Le),o.children.length>rt&&v.push(o.children[rt])}const Pt=(rt,Mt)=>[$e+rt*at-st*.04/Ne,Mt,ft+rt*st+at*.04/Ne],it=Le?.stripe??.24,wt=oe*(Le?.rise??1)-.23,Et=(rt,Mt,In,Bt,gn)=>R(de,Pt(rt,In),Pt(Mt,In),Pt(Mt,Bt),Pt(rt,Bt),gn);Et(.025,it,3,wt,ut),Le&&(Et(it+.01,it+.027,3,oe-.23,Un),Et(.86,.98,3,Math.min(.39*oe,15),ut),.13*oe>3&&Et(it+.027,.86,3,Math.min(.13*oe,5.5),yt))}else if(mn<6)Rt(0,oe-.23,jt,Ne>=2.1?on:0);else{const Pt=Math.max(1,Math.round((Ne+1e-9)/12)),it=(wt,Et,rt,Mt)=>[$e+wt*at-rt*st/Ne,Et,ft+wt*st+rt*at/Ne,wt*Pt*3,Et*$/(oe-.23),Mt,We];for(let wt=0;wt<Pt;wt++){const Et=wt/Pt,rt=(wt+1/3)/Pt,Mt=(wt+1)/Pt,In=(Bt,gn,Sa,za,mi,Xn)=>R(de,it(Bt,Sa,gn,Xn),it(za,Sa,gn,Xn),it(za,oe-.23,gn,Xn),it(Bt,oe-.23,gn,Xn),mi);In(Et,0,0,rt,ut,on),In(rt,.57,0,Mt,jt,on);for(const Bt of[rt,Mt])R(de,it(Bt,0,0,0),it(Bt,0,.57,0),it(Bt,oe-.23,.57,0),it(Bt,oe-.23,0,0),Un);R(de,it(rt,oe-.23,0,0),it(Mt,oe-.23,0,0),it(Mt,oe-.23,.57,0),it(rt,oe-.23,.57,0),Dt)}}}else{const ut=j.residential&&oe>=18&&xo(Ne)<=16&&Math.abs(at*en+st*tn)<.2*Ne,yt=!W&&!ut&&Ne>2&&oe>=2.6&&oe<3.5&&fe.use!==Ae.other&&(!lt||fe.use===Ae.house||fe.use===Ae.shop||fe.use===Ae.greenhouse||fe.use===Ae.barn);yt&&(fe.low??=[]).push(de.pos.length/3),(nt||bt)&&(fe.front??=[]).push(de.pos.length/3),Rt(0,W?oe:oe-.23,jt,!ut&&Ne>2&&(oe>=3.5||(lt>0||yt)&&!W)?on:0)}W||(qn?Rt(oe-.23,oe+qn.rise,jt,0):Rt(oe-.23,oe,Un,0))}if(c){for(let Re=fe.start*3+1;Re<de.pos.length;Re+=3)de.pos[Re]+=Me;for(const Re of q)for(let _e=0;_e<Re.length;_e++){const[He,$e]=Re.at(_e-1),[ft,at]=Re[_e],st=Math.ceil(Math.hypot(ft-He,at-$e)/(W?16:6));let Ne=He,nt=$e;for(let qt=1;qt<=st;qt++){const pn=qt/st,xt=He+(ft-He)*pn,Ft=$e+(at-$e)*pn,bt=bo(c,Ne,nt,xt,Ft)-.2;if(bt<Me-.2){const Ut=ka||fe.hallPlinth?Math.max(bt,Me-.32):bt;if(R(de,[Ne,Ut,nt],[xt,Ut,Ft],[xt,Me,Ft],[Ne,Me,nt],Un),Ut>bt){const nn=(on,an,Rt)=>[on,an,Rt,Math.hypot(on-He,Rt-$e),Ut-an,0,-1];R(de,nn(Ne,bt,nt),nn(xt,bt,Ft),nn(xt,Ut,Ft),nn(Ne,Ut,nt),Un)}}Ne=xt,nt=Ft}}}fe.end=de.pos.length/3,!j.roofEvidence&&(W?G++:j.size?Y++:K++)}}ze(me,ne);const ve=O("roads");for(const N of e.roads){const Z=fo(N);let H;for(const W of N.points){const j=p(W);if(H&&Mo(H,j,n/2+Z,i/2+Z)){N.bridge===!0?ce++:ie++;break}H=j}}for(const N of z.roads){const{paving:Z,curb:H,margin:W}=g.startRoad(N,ve.pos.length/3),j=N.points.map(p),D=fo(N);if(N.bridge===!0){Mu(j,D,S.get(N),(...J)=>R(ve,...J),d,Z);continue}const q=Xs(j,D+W);let ee=0;for(let J=1;J<j.length;J++){const[Q,ue]=j[J-1],[be,he]=j[J],ge=be-Q,oe=he-ue,de=Math.hypot(ge,oe);if(de<.01)continue;const Me=(Fe,De,Je,Te=0,fe=0)=>{const tt=q[J-1],We=q[J],et=oe/de,$=-ge/de;return[Q+ge*Fe+De*((tt?.[0]??et)*(1-Fe)+(We?.[0]??et)*Fe),Je,ue+oe*Fe+De*((tt?.[1]??$)*(1-Fe)+(We?.[1]??$)*Fe),De,ee+de*Fe,Te,fe]},we=N.roadClass==="path"?.106:.12;for(const[Fe,De,Je]of[[D+W,.087,H],[D,we,Z]]){const Te=Fe===D?D:0;for(const[fe,tt,We]of Te?qs(S.get(N),ee,de):[[0,1,0]])R(ve,Me(fe,Fe,De,Te,We),Me(fe,-Fe,De,Te,We),Me(tt,-Fe,De,Te,We),Me(tt,Fe,De,Te,We),Je);for(const fe of J===1?[0,1]:[1]){if(q[J-1+fe])continue;const tt=We=>[Q+ge*fe+Fe*Math.cos(We*Math.PI/6),De-.009,ue+oe*fe+Fe*Math.sin(We*Math.PI/6)];for(let We=0;We<12;We++)E(ve,Me(fe,0,De-.009),tt(We),tt(We+1),Je)}}ee+=de}}for(const{line:N,tris:Z}of Al(z.roads,p)){const{paving:H}=g.startRoad({...N,lanes:1,width:3},ve.pos.length/3);for(const[W,j,D]of Z)E(ve,W,j,D,H)}if(k.length){g.startRoad({surface:"asphalt"},ve.pos.length/3);const N=new Ee(15329503);for(const[Z,H,W,j]of k)R(ve,Z,H,W,j,N)}function Pe(){for(const[N,Z]of I){if(!Z.pos.length)continue;const H=new At;if(H.setAttribute("position",new Qe(Z.pos,3)),H.setAttribute("color",new Qe(Z.rgb,3)),H.computeVertexNormals(),H.setAttribute("street",new Qe(Z.attr,4)),N!=="roads"){const j=new Uint8Array(Z.pos.length/3);for(const D of Z.parts){j.fill(D.wallPaint??D.use,D.start,D.end);for(const q of D.low||[])j.fill(D.use+20,q,q+6);for(const q of D.front||[])j.fill(j[q]+40,q,q+6)}H.setAttribute("facadeUse",new Ms(j,1))}N==="roads"&&(g.bindRoads(H),c&&yo(H,c));const W=new vt(H,N==="roads"?g.road:g.wall);W.userData.siteBackdrop=!0,W.userData.__noGtao=!0,W.receiveShadow=!0,o.add(W),Z.mesh=W,N==="skyline"&&(W.name="원경 건물"),N!=="roads"&&B.push({mesh:W,parts:Z.parts,far:N==="skyline",outside:!1})}I.clear()}Pe();const ke=B.length,Ce=d.length,Be=vs(U,p,c);Be&&o.add(Be);const Ie=vs(C,p,c);Ie&&(Ie.visible=!1,Ie.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Ie));const Ue=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],Ze=zt-Math.max(Math.abs(r[0]),Math.abs(r[1]));let Ge;const L=Js(d,P.userData.treeShadows,c);if(L&&c){const N=L.mesh.geometry;L.mesh.geometry=wa(N,c,!0),N.dispose()}L&&o.add(L.mesh);const te=tu(o,T);return{group:o,shore:w,count:K,distantCount:G,illustrated:Y,omitted:ae,cutRoads:ie,cutBridges:ce,walls:d,level:c,setAerial(N,Z){const H=B.splice(ke);for(const{mesh:W}of H)W.removeFromParent(),W.geometry.dispose();if(d.length=Ce,N&&re==="industrial"&&Z?.near){const W=Nf(Z.near,e,r);W.length&&(ze(W,null),Pe())}o.userData.inferredHalls=B[ke]?.parts.length||0,(H.length||o.userData.inferredHalls)&&(Ge=null,L?.refresh()),Of(B,N?Z:null),g.setAerial(N),b=N===!0,y()},baseAt:(N,Z,H)=>_.get(N)?.base??c?.(Z,H)??0,displayed:N=>!!_.get(N)?.mesh?.visible,lighting(N){P.userData.applyWater?.(N),P.userData.applySeason?.(N),A?.material.userData.apply?.(N),Be?.material.userData.weather(N.weather),Ie?.material.userData.weather(N.weather),g.apply(N),x=N.night;const Z=N.sun;L?.paint(N.weather,N.night,Z?.dir?{dir:[-Z.dir[0],Z.dir[1],Z.dir[2]]}:Z,N.season)},update(N,Z=!1){Ie&&(Ie.visible=Z);const H=n/2-N.position.x,W=N.position.z-i/2,j=N.position.y;if(!Ge||Ge.x!==H||Ge.z!==W||Ge.h!==j||Ge.walking!==Z){Ge={x:H,h:j,z:W,walking:Z};let D=!1;for(const q of B)if(q.far){const ee=Math.max(Math.hypot(H,W),Math.hypot(n,i)/2)>=Ze;(ee||q.outside)&&hs(q,Ue,H,j,W,Z),q.outside=ee}else hs(q,Ue,H,j,W,Z)&&(D=!0);D&&(te.sync?.(),L?.refresh())}y()},dispose(){o.removeFromParent(),L?.dispose(),P.removeFromParent();for(const N of P.children)N.geometry.dispose(),N.material.dispose();te();for(const N of o.children)N.geometry.dispose();A?.material.dispose(),Be?.material.dispose(),Ie?.material.dispose(),m.dispose(),g.dispose(),w?.dispose()}}}function Vu(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Ju(e,t,r,n){const{scene:i,camera:a,w:s,d:f}=e;let c,o,l,u,h,p;const g=i.children.find(A=>A.userData.reviewGround),d=g?.geometry?.type==="PlaneGeometry"&&g.rotation.x===-Math.PI/2&&g.material?.isMeshBasicMaterial&&g.geometry.parameters.width>=960&&g.geometry.parameters.height>=960,m=i.children.filter(A=>A.userData.yardStripe),x=new Set,b={value:null},v=[-.55,.64,.53],y=d?kf(e,g,n):null;let w=null,z=null;function S(){if(!(!o?.group.visible||!p))return g?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function M(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function k(){if(M(),!!l){y?.pause(),t.walkSurface=null,t.siteSolids=null,p?.(),p=null,h?.apply(null),c?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const A of x)A.visible=!0;x.clear()}}function C(){if(l){if(o){o.group.visible=!0;for(const I of m)I.visible&&(x.add(I),I.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(l);const A=new Map;for(const{pts:I,owner:B}of o.walls||[])A.has(B)||A.set(B,[]),A.get(B).push(I.map(([_,O])=>[s/2-_,f/2+O]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),c.apply({...l,mapped:!!o}),b.value=l.sun?.dir||v,o?.level&&!p&&(p=Rc(i,o.level,{...l,w:s,d:f,groundSun:b,grain:c.grain,shore:o.shore})),p){const A=o.level,I=Math.min(220,Math.min(g.geometry.parameters?.width??960,g.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:f/2,radius:I,height(B,_){const O=s/2-B,E=_-f/2,R=I/Math.max(I,Math.hypot(O,E));return A(O*R,E*R)}}}h.apply(l),p?y?.show(l,o,A=>{const I={...l,sun:A};t.siteSun=A?.alt>0?A:null,r(t.siteSun?"현장":"기본"),o.lighting(I),c.relight(),b.value=A?.dir||v}):(y?.dispose(),y?.showVector(l,o)),n()}}function U(A,I=!1){if(I&&Vu(l,A)||!A&&!l)return;if(k(),(!A?.data||l?.data!==A.data||l?.terrain!==A.terrain||l?.bearing!==A.bearing||l?.offset!==A.offset)&&(o?.dispose(),o=null),(!u||!A||l?.terrain!==A.terrain||l?.offset!==A.offset||l?.bearing!==A.bearing||l?.data!==A.data||l?.season!==A.season||l?.weather!==A.weather||l?.night!==A.night)&&(u?.dispose(),u=null),l=t.siteContext=A,!l){y?.dispose(),r("기본");return}try{c??=Df(e),h??=Ei(e),A.data&&!o&&(o=Nu({...A,w:s,d:f,connected:d,wake:n}),i.add(o.group)),A.terrain&&!u&&(u=rr({...A,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,r(t.siteSun?"현장":"기본"),C()}catch(_){throw k(),y?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=t.siteContext=null,r("기본"),_}}function P(){k(),y?.dispose(),u?.dispose(),u=null,c?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,c=null,l=null}return t.siteContext&&U(t.siteContext),{beforeFrame(A){return z=A,n(),()=>{z===A&&(z=null)}},apply:U,suspend:k,resume:C,dispose:P,active:()=>!!l,clearOrbit(){const A=S();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,I)=>!!o?.group.visible&&zr(e,t,A,I,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!l))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const I=w&&a.near===w.near?w.base:a.near,B=a.position.y-(S()?.ground??0),_=Math.max(I,Math.min(12,B/32));_!==a.near&&(a.near=_,a.updateProjectionMatrix(),w={base:I,near:_})}else M();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&fr(e.renderer.domElement,a,l.bearing),Sr(e,l,o,t.fp?.on||t.fp?.trans),!!c.update()||!!A}}}const ro=(e,t,r)=>Math.max(t,Math.min(r,e));function Tu({data:e,bearing:t=180,offset:r=[0,0]},n,i,a){const s=S=>Jt(S,t,r),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const M=Li(S,s);if(!M||Sn(M[0],n,i,M.slice(1)))continue;const k=Math.sqrt(Ve(S,r,!0)),C=ro(S.height||5,2,400);let U=0,P=0;for(const A of M[0])U+=A[0],P+=A[1];f.push({distance:k,height:C,angle:Math.atan2(U,P)})}f.sort((S,M)=>S.distance-M.distance);const c=e.roads.map(S=>Math.sqrt(Ve(S,r,!1))).sort((S,M)=>S-M),o=Math.max(n,i),l=f.slice(0,4),u=Math.max(0,...l.map(S=>S.height)),h=l[0]?.distance||0,p=c.length?Math.min(c[0]+9,l.length?2*h+35:1/0):0,g=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(p,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(l.at(-1)?.distance||0)+12))));let d=Math.PI-.58,m=-1/0;for(let S=0;S<12;S++){const M=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of l){const U=Math.cos(M-C.angle);k+=(U>.65?-3:-U)/(1+C.distance/50)}k>m&&(m=k,d=M)}const x=zo({data:e,bearing:t,offset:r},n,i).filter(S=>S.kind!=="road"&&S.distance<100),b=x.filter((S,M)=>x.findIndex(k=>k.name===S.name)===M).slice(0,3);let v=g;if(b.length){let S=0,M=0;for(const k of b){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,M+=C*k.z/k.distance,v=Math.max(v,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,M)>.45&&(d=Math.atan2(-S,-M))}const y=b.length&&e.extra?.length?1.06:ro(.84+u*.002,.84,1.04),w=a>=1.8,z=Math.max(v*2/ro(a,.42,1.22),Math.hypot(n,i)*(w?1.85:1.55)/ro(a,.42,1));return{rx:y,ry:d,span:z,vx9:w?-.15:0,vy9:w?.087:0}}function Qu(e,t,r,n,i){if(!e?.data)return!1;const{rx:a,ry:s,span:f,vx9:c,vy9:o}=Tu(e,t,r,n.aspect),l={rx:a,ry:-s,zoom:.88,dk9:1,vx9:c,vy9:o};if(!i(l))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...l,dk9:Math.max(1.5,f/h)})}export{Zu as Controls,Qu as moveOverview,Ju as siteView};
