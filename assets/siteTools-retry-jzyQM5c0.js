const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-BgVb8PEj.js","./vendor-three-CKwYLB-a.js"])))=>i.map(i=>d[i]);
import{d as ze,bT as $t,j as D,cD as Ro,cG as Hs,e as qs,r as Xs,_ as Ys}from"./index-CI2mMl24.js";import{V as Ze,al as Ks,I as Do,D as mn,y as Qt,L as Et,B as wt,F as Ke,ay as Zt,x as en,M as dt,f as Ee,az as os,m as ao,t as Qo,r as hn,s as ea,R as Pn,aA as as,ah as gn,b as Wt,J as vn,X as Fo,aw as $s,ao as cn,ap as ta,O as Zs,o as Js,aB as ho,aC as po,aD as Qs,W as ss,w as ca,k as ei,aE as ti,S as Bn,a9 as is,n as so,ar as fa,aF as ni,aG as ua,C as oi,aH as ai,T as si,a5 as rs,aI as ii,a2 as ri,aJ as li}from"./vendor-three-CKwYLB-a.js";import{n as io,f as ci,s as Mn,l as da,t as Ot,a as Dt,b as fi,i as ro,c as ui}from"./siteSources-retry-BUsGmjiK.js";import{bM as di,bN as Fn,bO as hi,bP as mo,bQ as pi,bR as mi,bS as ls,bT as cs,bU as ha,bV as gi,bW as vi,bX as xi,bY as bi,bZ as fs,b_ as pa,b$ as yi,c0 as ma,c1 as wi,c2 as Mi,c3 as ki,c4 as Si,c5 as zi,c6 as na,c7 as He,c8 as yt,c9 as Jt,ca as Ci,cb as ga,cc as oa,cd as lo,ce as Ai,cf as va,cg as ji,ch as Ui}from"./usePreviewWarm-DaBIWX59.js";import{l as go,a as Pi,b as Bi,h as us,s as Ri,c as Di,d as zt,e as Fi,m as Ii,t as Ei}from"./siteEnvironment-retry-DsPfl-Nv.js";import{b as xa}from"./siteLocator-retry-C4g4JV7a.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-CmSa089Z.js";function Li(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const Kn=new WeakMap;function ds(e,t){e.style.setProperty("--north",t+"deg")}function _i(e,t){const s=Kn.get(e)||{};return s.node=t,Kn.set(e,s),s.angle!=null&&ds(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Vi(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(Li(s,o[0],o[2])*10)/10;let a=Kn.get(e);a||Kn.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&ds(a.node,i))}const dn=new WeakMap,ct=new Ze,Ni=135;function Ti(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Wi(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Oi(e){const t=dn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function ba(e){const t=dn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Gi(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};dn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},l=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},r=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=l(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",r,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",r,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",c,!0)),dn.get(e)===o&&dn.delete(e)}}function Hi(e,t,s,o,i=16){const a=new Set,l=[];for(const f of e){const{name:r,half:n}=f;let{x:c,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=r.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(c<-24||c>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),g=Math.max(t-n-6,t/2),y=Math.min(Math.max(28,d+2),s-6);c=Math.max(p,Math.min(g,c)),u=Math.max(y,Math.min(s-6,u))}else if(c<n+5||c>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,g,y,v])=>c+n>p&&c-n<y&&u>g&&u-d<v))continue;if(!l.some(p=>Math.abs(c-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(l.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(m),l.length>=i))break}}return l}function qi([e,t,s],[o,i,a],l){const f=o-e,r=a-s;if(i<.75*Math.hypot(f,r))return!0;for(const{pts:n,H:c,owner:u}of l){const d=u?.H??c;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,g]of n){const y=p-h,v=g-m,b=f*v-r*y;if(Math.abs(b)>1e-8){const M=((h-e)*v-(m-s)*y)/b;if(M>0&&M<1&&t+M*(i-t)<d){const w=((h-e)*r-(m-s)*f)/b;if(w>=0&&w<=1)return!0}}h=p,m=g}}return!1}function Xi(e,t,s){const[o,i,a,l]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,l+4]}function Yi(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-l)*(s-f)/(n-f)+l&&(o=!o)}return o}const ya=new WeakMap;function Ki(e){let t=ya.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);ya.set(e,t)}return t}function $i([e,t,s],[o,i,a],l,f=2.5){const r=o-e,n=a-s,c=Math.hypot(r,n);if(c<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of l||[]){const{pts:g,H:y,owner:v}=p,[b,M,w,z]=Ki(p);if(w<u||b>d||z<h||M>m)continue;const k=v?.H??y;if(k<=Math.min(t,i)||v?.mesh?.visible===!1||Yi(g,e,s))continue;let[x,S]=g.at(-1);for(const[C,j]of g){const P=C-x,A=j-S,I=r*A-n*P;if(Math.abs(I)>1e-8){const R=((x-e)*A-(S-s)*P)/I;if(R*c>f&&R<.98&&t+R*(i-t)<k){const G=((x-e)*n-(S-s)*r)/I;if(G>=0&&G<=1)return!0}}x=C,S=j}}return!1}function Zi([e,t,s],[o,i,a],l,f,r){let n=.01,c=.99;const u=[[e,o,0,l],[t,i,0,f],[s,a,0,r]];for(const[d,h,m,p]of u){const g=h-d;if(Math.abs(g)<1e-8){if(d<=m||d>=p)return!1;continue}let y=(m-d)/g,v=(p-d)/g;if(y>v&&([y,v]=[v,y]),n=Math.max(n,y),c=Math.min(c,v),n>=c)return!1}return!0}function Ji(e,t,s,o,i,a,l){let f=1/0,r=1/0,n=-1/0,c=-1/0,u=0;for(const M of[0,t])for(const w of[0,o])for(const z of[0,s]){if(ct.set(M,w,z).project(e),ct.z<-1||ct.z>1)continue;u++;const k=(ct.x+1)*i/2,x=(1-ct.y)*a/2;f=Math.min(f,k),n=Math.max(n,k),r=Math.min(r,x),c=Math.max(c,x)}ct.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(ct.x+1)*i/2,h=(1-ct.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/l,h-22/l,d+24/l,h+20/l];const m=i*.46,p=a*.44,g=Math.min(m,Math.max(44/l,n-f+14/l)),y=Math.min(p,Math.max(40/l,c-r+12/l)),v=(f+n)/2,b=(r+c)/2;return[v-g/2,b-y/2,v+g/2,b+y/2]}function Qi({renderer:e,camera:t,w:s,d:o,h:i,scene:a},l,f,r){const n=e.domElement,c=dn.get(n);if(!c)return;const{host:u}=c,d=!!r;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(c.expanded||"");if(c.signature===h&&c.layout===f&&c.width===n.width&&c.height===n.height)return;c.layout!==f&&(c.places=io(l,s,o),c.nodeSizes.clear()),(c.width!==n.width||c.height!==n.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const y=u.getBoundingClientRect(),v=!!globalThis.__rot90,b=y[v?"height":"width"]/p||1,M=[...u.children],w=new Map;for(const _ of M){const V=_.dataset?.place;V&&w.set(V,_)}const z=[],k=a?.userData?.__neoBounds?.topH||i||5;d||z.push(Ji(t,s,o,k,p,g,b));const x=u.parentElement?.querySelector?.(".ns-stamp");x&&x.offsetWidth>0&&z.push([x.offsetLeft-6,x.offsetTop-5,x.offsetLeft+x.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/b)],[0,g-42/b,p,g]);const S=typeof performance<"u"?performance.now():0;if(!c.blockedCache||S-c.blockedAt>220){const _=[],K=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],J=(y.width||p)*.85,me=(y.height||g)*.85,he=new Set,ue=Se=>{if(!Se||he.has(Se)||Se===u||Se===n||Se===x||Se.contains?.(u)||Se.contains?.(n))return;he.add(Se);const Me=Se.getBoundingClientRect?.();Me&&Me.width>0&&Me.height>0&&(Me.width<J||Me.height<me)&&_.push(Xi(y,Me,v))};for(const Se of K)ue(Se);for(const Se of[n?.parentElement,n?.parentElement?.parentElement])for(const Me of Se?.children||[]){const ce=Me.getBoundingClientRect?.();ce&&ce.width>0&&ce.height>0&&ce.width<(y.width||p)*.55&&ce.height<(y.height||g)*.35&&ue(Me)}c.blockedCache=_,c.blockedAt=S}const C=[...z.map(_=>_.map(V=>V*b)),...c.blockedCache],j=[s/2-t.position.x,t.position.y,t.position.z-o/2],P=[t.position.x,t.position.y,t.position.z],A=c.expanded?[...c.places.filter(_=>_.name===c.expanded),...c.places.filter(_=>_.name!==c.expanded)]:c.places,I=[];for(const _ of A){if(d&&_.kind==="road")continue;const V=f.baseAt?.(_.block,_.x,_.z)??0;if(_.kind==="road"&&qi([_.x,V+1,_.z],j,f.walls)||_.block&&!f.displayed(_.block))continue;const K=w.get(_.name);if(!K)continue;let J=c.nodeSizes.get(K);J||(J={w:K.offsetWidth||64,h:K.offsetHeight||26},c.nodeSizes.set(K,J));const me=c.expanded===_.name,he=d?[Math.min(Math.max(_.height*.45,3.8),8.5),Math.max(3.6,_.height+1)]:_.height>14?[_.height+1.2,_.height*.55,_.height*.25]:[_.height>0?_.height+(_.kind==="park"?4:1.2):_.kind==="park"?4:_.kind==="road"?1:3.5];for(const[ue,Se]of[[_.x,_.z],..._.near?[_.near]:[]]){const Me=s/2-ue,ce=o/2+Se;for(const Pe of he){const se=Pe+V,H=Math.hypot(Me-t.position.x,se-t.position.y,ce-t.position.z);if(d&&H>Ni||(d||t.position.y<k+6)&&Zi(P,[Me,se,ce],s,k,o)||(ct.set(Me,se,ce).project(t),ct.z>1||ct.z<-1))continue;const F=(1+ct.x)*p/2,oe=(1-ct.y)*g/2;if(!me&&(F<0||F>p||oe<0||oe>g)||$i([ue,se,Se],j,f.walls,d?2.5:15))continue;const ke=_.kind==="road"?1:Ti(H,d,me),O=J.w*b*ke/2,be=J.h*b*ke;I.push({..._,node:K,x:F*b,y:oe*b,half:O,boxH:be,scaleFactor:ke,camDist:H,expanded:me})}}}const R=Wi(p*b,g*b,d),G=Hi(I,p*b,g*b,C,R),Y=new Map;for(const _ of G)Y.set(_.node,_);const L=[];for(const _ of M){const V=Y.get(_);if(!V){_.style.visibility="hidden";continue}_.style.visibility="visible";const K=Math.round(V.x/b*2)/2,J=Math.round(V.y/b*2)/2,me=V.scaleFactor??1;_.style.transform=me===1?`translate(${K}px,${J}px) translate(-50%, -100%)`:`translate(${K}px,${J}px) translate(-50%, -100%) scale(${me})`;const he=V.expanded||V.camDist<=140?1:Math.max(.86,Math.round((1-(V.camDist-140)*.14/450)*100)/100);if(_.style.opacity=he===1?"":String(he),!v&&Number.isFinite(y.left)&&Number.isFinite(y.top))L.push({name:V.name,kind:V.kind,left:y.left+V.x-V.half,right:y.left+V.x+V.half,top:y.top+V.y-V.boxH,bottom:y.top+V.y});else if(v&&typeof _.getBoundingClientRect=="function"){const ue=_.getBoundingClientRect();L.push({name:V.name,kind:V.kind,left:ue.left,right:ue.right,top:ue.top,bottom:ue.bottom})}}c.visibleRects=L}function er({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:l},f,r,n,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,g=new Ze;let y=1/0,v=-1/0,b=1/0,M=-1/0;for(const k of[0,s])for(const x of[0,p])for(const S of[0,o]){if(g.set(k,x,S).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+h*(1+(c?g.y:g.x))/2,j=d+m*(1+(c?g.x:-g.y))/2;y=Math.min(y,C),v=Math.max(v,C),b=Math.min(b,j),M=Math.max(M,j)}if(v-y>h*.46||M-b>m*.46)return!1;const w=(r-(y+v)/2)/Math.max(22,(v-y)*.55),z=(n-(b+M)/2)/Math.max(22,(M-b)*.55);return w*w+z*z<=1&&l?.(r,n)!==!1}function tr(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=t();!c||n.target!==c.element||!c.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:c,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function l(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){l(n);const c=o;if(i(),!c||!n.isPrimary||n.button!==0||n.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const r={pointerdown:a,pointermove:l,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,c]of Object.entries(r))e.addEventListener(n,c,{capture:!0,passive:!0});return()=>{i();for(const[n,c]of Object.entries(r))e.removeEventListener(n,c,!0)}}const nr={spring:"04",summer:"07",autumn:"10",winter:"01"},or=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function an(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:l,forecast:f}=e,r=i==="now"?s.slice(0,10):s.slice(0,5)+nr[i]+"-15",n=a==="now"?s.slice(11,16):a,c=d=>di({...o,date:r,time:d,bearing:l});let u=c(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?or(+r.slice(5,7)):i,weather:f?.weather||e.weather}}function ar(e,t,s,o=globalThis){let i=!1,a,l,f;const r=()=>{i||(i=!0,a?.(),l!==void 0&&o.clearTimeout(l),t=s=a=l=f=null)},n=c=>{if(i)return;const u=s;r(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||o.document?.hidden)return n(c);f=c,c.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),l=o.setTimeout(()=>n(f),100)}),r}const sr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ir(e,t,s,o,i){const a=e[t-1],l=e[t];let f=a[0]+s*(l[0]-a[0]),r=a[1]+s*(l[1]-a[1]),n=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&n<o;c+=i){const[u,d]=e[c],h=Math.hypot(u-f,d-r);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,r+=(d-r)*m/h,n+=m}return{x:f,y:r,length:n}}function rr({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>ir(e.points,t,s/o,50,m),l=a(-1),f=a(1),r=l.length+f.length,n=f.x-l.x,c=f.y-l.y;if(r+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,c)<.9*r)return;const u=i.elevation(f.x,f.y)-i.elevation(l.x,l.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,r*.035))return;const d=Math.atan2(n*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function lr(e,t,s){const o=ci(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",sr[i.surface],i.lanes&&i.lanes+"차로",a,rr(o,s)].filter(Boolean).join(" · ")}const cr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},$n={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},ft=[0,0];function Zn(e,t){return D.jsxs(D.Fragment,{children:[e&&D.jsxs("span",{children:[D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&D.jsxs("span",{children:[D.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",D.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function fr({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=ze.useState(!1);ze.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const l=ze.useRef(null);$t.useLayoutEffect(()=>{const n=l.current.closest(".ns-stamp"),c=n.parentElement,d=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=c.getBoundingClientRect(),g=d.getBoundingClientRect().top;if(!p.height)return;const y=(p.bottom-g+8)*c.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,y)+"px")},m=new ResizeObserver(h);return m.observe(c),m.observe(d),h(),()=>m.disconnect()},[o]),ze.useEffect(()=>{const n=l.current;let c;const u=()=>{clearTimeout(c),n.open&&(c=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(c),n.removeEventListener("toggle",u)}},[]),ze.useEffect(()=>{function n(c){const u=l.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),r=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return D.jsx("div",{className:"ns-origin",children:D.jsxs("details",{ref:l,className:s?"ns-attention":void 0,children:[D.jsx("summary",{"aria-label":r,title:r,children:"ⓘ"}),D.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&D.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),D.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+$n[e.forecast.weather]:$n[e.weather]+" 예시"]}),t,D.jsx("strong",{children:"자료 출처"}),D.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",D.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",D.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&D.jsxs("span",{children:[D.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",D.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&D.jsx(fs,{}),e.osm&&!f&&D.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Zn(f,e.forecast),e.terrain?.partial&&D.jsx("span",{children:"지형 일부 누락"}),e.terrain&&D.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function ur({canvas:e,action:t,onPress:s}){const o=ze.useRef(null),[i,a]=ze.useState(null);return $t.useLayoutEffect(()=>{const l=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(l.querySelector(".ns-dial-slot"));f();const r=new MutationObserver(f);return r.observe(l,{subtree:!0,childList:!0}),()=>r.disconnect()},[e]),$t.useLayoutEffect(()=>i?_i(e,o.current):void 0,[e,i]),i&&Ro.createPortal(D.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:l=>l.stopPropagation(),onClick:s,children:D.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,f)=>D.jsx("b",{style:{"--turn":f*90+"deg"},children:D.jsx("i",{children:l})},l)),D.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[D.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),D.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function dr({category:e}){switch(e){case"station":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),D.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),D.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),D.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function hr({canvas:e,state:t,dimensions:s,onWake:o}){const i=ze.useRef(null),[a,l]=ze.useState(null),f=a?.data===t?.data?a?.name:null,r=ze.useRef(t?.data),n=ze.useRef(o);$t.useLayoutEffect(()=>{r.current=t?.data,n.current=o}),$t.useLayoutEffect(()=>Gi(e,i.current,{onExpand:d=>l(d?{data:r.current,name:d}:null)}),[e]),qs(!!f,()=>{ba(e),l(null)},{esc:!0}),$t.useLayoutEffect(()=>{f||ba(e),Oi(e),n.current?.()},[e,f,t,s]);const c=ze.useMemo(()=>io(t,...s),[t,s]),u=ze.useMemo(()=>c.filter((d,h)=>c.findIndex(m=>m.name===d.name)===h),[c]);return D.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return D.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:D.jsxs(D.Fragment,{children:[D.jsx(dr,{category:d.category}),D.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?D.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?D.jsx("small",{children:d.range}):null]})},d.name)})})}function pr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[l,f]=i,r=ze.useMemo(()=>ls(e,o,t,l,f),[e,o,t,l,f]),n=ze.useMemo(()=>cs(e,a,t),[e,a,t]),c=Si(e),u=e.roads.filter(v=>v.bridge),[d,h]=ze.useState(null),m=zi(e,o,t,l,f),p=v=>v.map(([b,M])=>b+","+-M).join(" "),g=ze.useRef(null),y=v=>{const b=new DOMPoint(v.clientX,v.clientY).matrixTransform(g.current.getScreenCTM().inverse()),M=[Math.round(b.x),-Math.round(b.y)];if(na(e,M))return h(e);h(null),s(M)};return D.jsxs(D.Fragment,{children:[D.jsxs("div",{className:"ns-plan",children:[D.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:y,children:[e.gaps?.map(({west:v,east:b,north:M,south:w},z)=>D.jsx("rect",{x:v,y:-M,width:b-v,height:M-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((v,b)=>D.jsx("path",{d:[v.points,...v.holes||[]].map(M=>"M"+p(M)+"Z").join(" "),fillRule:"evenodd",fill:v.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((v,b)=>!v.bridge&&D.jsx("polyline",{points:p(v.points),strokeWidth:v.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&D.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((v,b)=>D.jsx("polyline",{points:p(v.points),strokeWidth:v.width+1.8,stroke:xa.edge},"edge"+b)),u.map((v,b)=>D.jsx("polyline",{"data-bridge":"",points:p(v.points),strokeWidth:v.width,stroke:xa.deck},"deck"+b))]}),e.buildings.map((v,b)=>D.jsx("path",{d:[v.points,...v.holes||[]].map(M=>"M"+p(M)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),D.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[D.jsx("rect",{x:-l/2,y:-f/2,width:l,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),D.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),D.jsx("circle",{r:"2",fill:"white"})]}),D.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[D.jsx("text",{x:"110",y:"-69",children:"↑ N"}),D.jsx("text",{x:"-120",y:"70",children:"50 m"}),D.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),D.jsx("div",{className:"ns-credit",children:Zn(!0,!1)})]}),(r.building||r.road||r.bridge)&&D.jsxs("div",{className:"ns-notice",role:"status",children:[r.road?"도로와 겹칠 수 있습니다. ":"",r.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",r.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":r.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!r.building&&!r.road&&!r.bridge&&e.buildings.length>0&&D.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),D.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&D.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&D.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),D.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),D.jsxs("div",{className:"nr-row",children:[D.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),D.jsx("button",{type:"button",onClick:()=>{h(null),s(ft)},children:"중심 복원"})]})]})}function ou({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:l,hidden:f,close:r,clearRef:n,onLight:c,photoMode:u}){const[d,h]=ze.useState(""),[m,p]=ze.useState([]),[g,y]=ze.useState(Fn),v=!!g.city&&!d.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),M=ze.useRef(null);ze.useEffect(()=>()=>M.current?.abort(),[l,o]);const[w,z]=ze.useState(null),[k,x]=ze.useState(null),[S,C]=ze.useState(ft),[j,P]=ze.useState(null),A=ze.useMemo(()=>hi(k,S),[k,S]),[I,R]=ze.useState("now"),[G,Y]=ze.useState("now"),[L,_]=ze.useState("clear"),[V,K]=ze.useState(null),[J,me]=ze.useState(!0),he=ze.useMemo(()=>Mn(A,S,V),[A,S,V]),ue=he??V??180,Se=ze.useMemo(()=>lr(A,S,w),[A,S,w]),[Me,ce]=ze.useState(null),[Pe,se]=ze.useState(""),[H,F]=ze.useState(""),[oe,ke]=ze.useState(null),[O,be]=ze.useState(null),[xe,Ce]=ze.useState(null),q=ze.useRef(null),te=ze.useRef(null),X=ze.useRef(null),[le,de]=ze.useState(!1);$t.useImperativeHandle(t,()=>N);function B(Z,ge=O){const we=Z.read();Z.overview(ge)&&(X.current||(X.current=we),de(!0))}function $(Z){return!X.current||!Z?.move(X.current)?!1:(X.current=null,de(!1),!0)}ze.useEffect(()=>{if(!(!le||f||u||!O?.data))return tr(window,()=>a.current?.review,$)},[a,le,f,u,O?.data]);const ie=()=>a.current?.review,ve=mo.address||!!o,Q=()=>{M.current?.abort(),q.current?.abort(),q.current=null,F("")};function U(){$(ie()),Q(),be(null),Ce(null),ie()?.site.apply(null)}ze.useEffect(()=>{if(!O?.data)return;const Z=a.current?.review?.element;if(!Z)return;const ge=()=>{const we=a.current?.review;we?.element===Z&&Ce(we.site.summary())};return Z.addEventListener("neo-site-layout",ge),ge(),()=>Z.removeEventListener("neo-site-layout",ge)},[a,O?.data]),ze.useEffect(()=>{n.current=U}),ze.useEffect(()=>{u&&$(a.current?.review)},[a,u]),ze.useEffect(()=>()=>{n.current=null,q.current?.abort()},[n]);function E(Z){W(),h(Z),M.current=yi(Z,g,o,ge=>{!ge[0].exact&&(!ge[0].regional||ge[0].lot)&&p(ge)})}function W(){U(),K(null),P(null),p([]),x(null),z(null),C(ft),ce(null),se("")}function T(Z){W(),P(Z),g.province||h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6))}async function ee(Z,ge){Q();const we=new AbortController;q.current=we,F(Z),se("");try{const Ne=await ge(we.signal);we.signal.aborted||Ne()}catch(Ne){we.signal.aborted||se(Ne instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ne.message||"지금은 불러올 수 없습니다.")}finally{q.current===we&&Q()}}async function N(Z,ge,we,Ne,Le,_e){s?.();const Be={...Z,bearing:Mn(Z.data)??180,season:"now",day:"now",offset:ft,weather:"clear"},st=await pi(ie,Le,rt=>rt.site.apply(an(Be)));if(Le.aborted||!st)return;const{pin:xn,regional:bn}=Be;(Be.data?.extra?.length||Be.data?.places?.length&&io(Be,...st.dimensions).some(rt=>rt.kind!=="road"&&rt.distance<100))&&B(st,Be),_e&&e?.(_e),y(we),K(null),C(ft),h(we.province?Ne:ge||xn.latitude.toFixed(6)+", "+xn.longitude.toFixed(6)),P({...xn,addressPin:Be.addressPin,regional:bn,osm:Be.osm,officialAddress:Be.officialAddress}),me(!bn),x(Be.data),z(Be.terrain),ce(Be.forecast),be(Be),Ce(st.site.summary()),c(st.light()),se(bn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Be.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Be.data?!Be.detail&&!Be.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ne(){if(W(),y(Fn),h(""),!navigator.geolocation)return se("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");ee("위치 확인 중",async()=>{const Z=await new Promise((Ne,Le)=>navigator.geolocation.getCurrentPosition(Ne,()=>Le(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ge=ma(Z.coords.latitude+", "+Z.coords.longitude);if(!ge)throw new Error("국내 위치만 지원합니다.");const we=wi(ge,Z.coords.accuracy);return()=>{we.exact?(P(we),h(ge.latitude+", "+ge.longitude)):p([we]),se(we.label+" · 지도에서 위치를 확인해 주세요.")}})}function pe(Z){const ge=Z||d;te.current?.querySelector('input[type="search"]')?.blur();const we=!g.province&&ma(ge,{allowCenter:!1});if(we)return T(we);W(),ee("주소 찾는 중",async Ne=>{const Le=await Mi(ge,Ne,o,g),[_e]=Le;if(Le.length===1&&!_e.confirmPlace&&!_e.regional&&!_e.missingRoads?.length&&(_e.source!=="Esri_KR"||_e.singleBuilding)){const Be=await go(_e,Ne,I==="now"&&G==="now"&&L==="clear",!0,!0);return()=>{P(_e),x(Be.data),me(!0),z(Be.terrain),ce(Be.forecast),fe({...Be,offset:ft,bearing:Mn(Be.data)??180,season:I,day:G,weather:L})}}return()=>{p(Le),Le.length?Le[0].warning&&!(Le[0].lot&&Le[0].verifyOnMap)?se(Le[0].warning):Le[0].regional&&!v&&se("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):se("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function re(Z){ke(null),ee("현장 이동 중",async ge=>{const we=await go(Z,ge,I==="now"&&G==="now"&&L==="clear",!0,!0);return()=>{P(Z),me(!0),C(ft),x(we.data),z(we.terrain),ce(we.forecast),y(Fn),p([]),h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6)),fe({...we,offset:ft,bearing:V??Mn(we.data)??180,season:I,day:G,weather:L})}})}function ae(){ee("주변 지도 읽는 중",async Z=>{const[ge,we]=await Promise.allSettled([Pi(j,Z),Bi(j,{signal:Z})]);if(ge.status==="rejected")throw ge.reason;const Ne=ge.value,Le=[];return ki(Ne)?(we.status==="rejected"&&Le.push("먼 지형은 불러오지 못했습니다."),()=>{x(Ne),z(we.value||null),me(!0),C(ft),S!==ft&&ce(null),se(Le.join(" "))}):()=>se(Ne.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ye=j&&mi(j,S);function Ae(){U(),ce(null),ee("예보 확인 중",async Z=>{const ge=await da(ye,{signal:Z,accepted:!0});return()=>{ce(ge),Y("now"),R("now")}})}ze.useEffect(()=>{l||Q()},[l]);function je(){if(!j&&(d.trim()||g.province||m.length)){if(!m.length)return pe();const ge=te.current?.querySelector(".ns-options");ge?.scrollIntoView({block:"nearest"}),ge?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!k&&!Me&&!O)return ee("선택한 현장 불러오는 중",async ge=>{const we=await go(j,ge,j.regional||I==="now"&&G==="now"&&L==="clear",!1,!0);return()=>{x(we.data),me(!j.regional),z(we.terrain),ce(we.forecast),fe({...we,osm:we.osm||j.osm,offset:ft,bearing:Mn(we.data,ft,V)??V??180,season:I,day:G,weather:L})}});if(Me&&Me.expiresAt<=Date.now())return ce(null),se("예보가 만료되었습니다. 다시 조회해 주세요.");const Z={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:pa(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:ye||{latitude:36.8,longitude:127},bearing:ue,season:I,day:G,weather:L,data:J?A:null,terrain:J?w:null,offset:S,forecast:Me};O?.detail&&Z.data&&O.data===Z.data&&O.offset===Z.offset&&O.pin?.latitude===Z.pin.latitude&&O.pin?.longitude===Z.pin.longitude&&O.forecast===Z.forecast&&O.terrain===Z.terrain&&O.season===Z.season&&O.day===Z.day&&O.weather===Z.weather&&(Z.detail=O.detail),fe(Z)}function fe(Z){const ge=ie();if(!ge)return se("3D 화면을 준비 중입니다.");try{const we=an(Z);ge.site.apply(we),Z.data&&(!O?.data||le&&(Z.data!==O.data||Z.offset!==O.offset||Z.bearing!==O.bearing))&&B(ge,Z),Z.data||$(ge),be(Z),Ce(ge.site.summary()),c(ge.light()),Z.detail&&q.current&&(q.current=null,F("")),r()}catch{U(),se("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ze.useEffect(()=>{if(!O?.detail||l)return;let Z=!1;const ge=ar(O.detail,()=>a.current?.review?.site,({forecast:we,terrain:Ne,data:Le=O.data,detail:_e=null})=>{if(Z||!a.current?.review)return;const Be={...O,detail:_e,forecast:we,terrain:Ne,data:Le};try{a.current.review.site.apply(an(Be),!0),Le!==O.data&&(x(Le),Ce(a.current.review.site.summary())),ce(we),z(Ne),be(Be),_e||se(we?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const st={...O,detail:_e};a.current.review.site.apply(an(st)),be(st),se(_e?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{Z=!0,ge()}},[a,O,l]),ze.useEffect(()=>{if(!O)return;const Z=new AbortController;let ge=!1;async function we(){if(!(document.hidden||ge||Z.signal.aborted)){ge=!0;try{let Le=O;if(O.forecast)try{const _e=await da(O.pin,{signal:Z.signal,accepted:!0});if(Z.signal.aborted)return;(_e.time!==O.forecast.time||_e.expiresAt!==O.forecast.expiresAt)&&(Le={...O,forecast:_e},be(Le),ce(Be=>Be===O.forecast?_e:Be))}catch{if(Z.signal.aborted)return;if(ce(null),O.data){const _e={...O,forecast:null};a.current?.review?.site.apply(an(_e)),be(_e),se("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else $(a.current?.review),be(null),a.current?.review?.site.apply(null),se("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Le.day==="now"||Le!==O)&&a.current?.review?.site.apply(an(Le),!0)}catch{$(a.current?.review),be(null),se("현장을 다시 적용해 주세요.")}finally{ge=!1}}}const Ne=setInterval(we,6e4);return document.addEventListener("visibilitychange",we),()=>{clearInterval(Ne),Z.abort(),document.removeEventListener("visibilitychange",we)}},[a,O]);const Ue=(Z,ge,we,Ne)=>D.jsx("div",{className:"ns-choices",role:"group","aria-label":Z,children:Object.entries(ge).map(([Le,_e])=>D.jsx("button",{type:"button","aria-pressed":String(we)===Le,onClick:()=>Ne(Le),children:_e},Le))}),[Ve,We]=ie()?.dimensions||[],Oe=ze.useMemo(()=>O?.data?.full&&Ve&&We?ls(O.data,O.bearing,O.offset,Ve,We):null,[O,Ve,We]),Xe=xe?.cutRoads||Oe?.road,Je=xe?.omitted||Oe?.building,Ye=xe?.cutBridges||Oe?.bridge,ot=Ye?Xe?"도로·교량":"교량":"도로",Lt=ze.useMemo(()=>cs(O?.data,O?.addressPin,O?.offset),[O]),_t=ie()?.bounds(),Ct=!!(O&&j&&!u&&!O.regional&&!f&&!H);return ze.useEffect(()=>(ha(Ct?()=>ke([{...O.pin,label:"현재 현장",addressPin:O.addressPin,osm:O.osm,officialAddress:O.officialAddress}]):null),()=>ha(null)),[Ct,O]),D.jsxs(D.Fragment,{children:[oe&&O&&!f&&D.jsx(gi,{api:a,bearing:O.bearing,points:oe,initialIndex:0,onPick:re,onClose:()=>ke(null)}),O?.data?.places?.length>0&&!u&&_t&&ie().element.parentElement&&Ro.createPortal(D.jsx(hr,{canvas:ie().element,state:O,dimensions:ie().dimensions,onWake:()=>ie()?.site?.wake?.()}),ie().element.parentElement),O&&!f&&_t&&ie().element.parentElement&&Ro.createPortal(D.jsxs("div",{className:"ns-stamp","data-bearing":O.bearing,"data-buildings":O.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,_t.width-24)+"px"},children:[O.data&&!u&&D.jsx(ur,{canvas:ie().element,action:le?"내 건물 확대":"주변 조감도",onPress:()=>le?$(ie()):B(ie())}),D.jsxs(fr,{canvas:ie().element,shown:O,overlap:!!(Xe||Ye||Je),children:[O.data?.missing||O.data?.truncated||!O.data&&O.emptyMap?D.jsx("span",{className:"ns-risk",children:O.emptyMap?"지도 자료 없음":O.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Xe||Ye||Je?D.jsx("span",{className:"ns-risk",children:Xe||Ye?ot+" 겹침 가능 · "+(Je?"건물 겹침 가능":Ye?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Lt?D.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),ie().element.parentElement),l&&D.jsxs("div",{className:"ns-editor",ref:te,children:[D.jsxs("div",{className:"nr-row",children:[D.jsx("b",{children:"현장 위치"}),O?.data&&!u&&D.jsx("button",{type:"button",onClick:()=>{le?$(ie()):B(ie()),r()},children:le?"내 건물 확대":"주변 조감도"}),D.jsx("button",{type:"button",onClick:ne,children:"내 위치"})]}),D.jsx(vi,{region:g,onChange:Z=>{W(),y(Z),h("")}}),D.jsxs("div",{className:"ns-search",children:[D.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:xi(g),onKeyDown:Z=>{Z.key==="Enter"&&!Z.nativeEvent.isComposing&&(d.trim()||v)&&!H&&(Z.preventDefault(),pe())},onChange:Z=>E(Z.target.value)}),D.jsx(Hs,{label:"주소",disabled:!!H,onText:E},JSON.stringify([g.province,g.city,g.town,H,d])),!b&&D.jsx("button",{type:"button",disabled:!d.trim()&&!v||!!H,onClick:()=>pe(),children:v?"지도":ve?"검색":"위치 설정"})]}),m.length>0&&D.jsx(bi,{api:a,bearing:V,openMap:v&&m[0]?.regional,points:m,onPick:T,onDirect:re,editor:!0,onAlternate:Z=>{const ge=g.town&&(!/[읍면]$/.test(g.town)||g.village)?Z.number:Z.address;h(ge),pe(ge)}}),(g.province||m[0]?.regional||j?.regional)&&D.jsx(fs,{}),m[0]?.source==="OpenStreetMap"&&Zn(!0,!1),D.jsxs("details",{children:[D.jsx("summary",{children:"주소로 위치 찾기"}),D.jsx("small",{children:mo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),D.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),D.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),D.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:Z=>{const ge=Z.target.files[0];ge&&(W(),i(null),ee("주소록 확인 중",async()=>{if(ge.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const we=JSON.parse(await ge.text());if(!Array.isArray(we)||!we.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(we),se("주소록 "+we.length+"건을 열었습니다.")}}))}})]}),j&&D.jsxs(D.Fragment,{children:[D.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),D.jsxs("div",{className:"nr-grid two",children:[!j.regional&&D.jsx("button",{type:"button",disabled:!!H,onClick:ae,children:"주변 지도 보기"}),mo.weather&&D.jsx("button",{type:"button",disabled:!!H,onClick:Ae,children:"현재 예보 조회"})]})]}),H&&D.jsx("div",{role:"status",children:H}),Pe&&D.jsx("div",{role:"status",className:"ns-notice",children:Pe}),k&&D.jsxs(D.Fragment,{children:[Ve&&We?D.jsx(pr,{addressPin:pa(j),data:A,offset:S,setOffset:Z=>{Q(),ce(null),C(Z)},bearing:ue,dimensions:[Ve,We]}):D.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&D.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),D.jsxs("label",{children:[D.jsx("input",{type:"checkbox",checked:J,onChange:Z=>me(Z.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),D.jsxs("b",{children:["건물 정면",he!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),D.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[he!=null&&D.jsx("button",{type:"button","aria-pressed":V==null,onClick:()=>K(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((Z,ge)=>D.jsx("button",{type:"button","aria-pressed":(he==null?ue:V)===ge*90,onClick:()=>K(ge*90),children:Z},Z))]}),Se&&D.jsx("small",{className:"ns-street",children:Se}),k&&he==null&&D.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",D.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:Z=>K(+Z.target.value)})]}),D.jsx("b",{children:"계절과 시간"}),Ue("계절",{now:"현재",...cr},I,Z=>{R(Z),ce(null)}),Ue("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},G,Y),D.jsx("b",{children:"날씨"}),Ue("날씨",$n,Me?"":L,Z=>{_(Z),ce(null)}),Me&&D.jsxs("div",{className:"ns-forecast",children:[D.jsxs("b",{children:[$n[Me.weather]," · ",Me.temperature," °C · 풍속 ",Me.wind," m/s"]}),D.jsxs("small",{children:[Me.time.replace("T"," ")," 한국 시각부터 ",Me.periodHours,"시간 예보 · 강수량 ",Me.precipitation,"mm"]}),Zn(!1,!0)]}),D.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",J&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),xe&&O?.data===A&&J&&O.bearing===ue&&O.offset===S&&D.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",xe.buildings,"개",xe.illustrated?" · 대장 면적 기반 배치 추정 "+xe.illustrated+"개":""," · 겹친 윤곽 ",xe.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",xe.cutRoads,"곳",xe.cutBridges?" · 교량 "+xe.cutBridges+"곳":""]}),D.jsxs("div",{className:"ns-actions",children:[D.jsx("button",{type:"button",onClick:()=>{W(),y(Fn),i(null),h(""),Y("now"),R("now"),_("clear"),c(ie()?.light()),r()},children:"기본 복원"}),D.jsx("button",{type:"button",disabled:!!H,onClick:je,children:"3D에 적용"})]})]})]})}const hs=14,Ft=34,Jn=135,fn=1.24,ps=e=>e/2+(e<=6?2.1:4.6);function Io(e,t,s,o,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Ft)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let l=2;l<=Ft-2;l++){const f=l/Ft,r=s(e.en.map((n,c)=>n+(t.en[c]-n)*f),1.14);if(!r||e.top+(t.top-e.top)*f-2.48*f*(1-f)-r.y<5)return}const a=new Ze(0,1,0);for(let l=0;l<e.studs.length;l++){const f=e.studs[l],r=t.studs[l];let n=new Ze(f[0],e.top,f[2]);for(let c=1;c<=i;c++){const u=c/i,d=new Ze(f[0]+(r[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(r[2]-f[2])*u),h=d.clone().sub(n),m=h.length(),p=new Ks().setFromUnitVectors(a,h.normalize()),g=d.clone().lerp(n,.5);o.push([g.x,g.y,g.z,.032,m,.032,0,2698545,!1,p]),n=d}}return!0}const kn=(e,t)=>e[0]-t[0]||e[1]-t[1],Pt=e=>e[0]+","+e[1],mr=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1];return o*a+i*l>0&&Math.abs(o*l-i*a)<1e-7},gr=Math.tan(Math.PI/8);function Eo(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1],f=o*a+i*l;return f>0&&Math.abs(o*l-i*a)<=f*gr}const vr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Lo(e){return ms(e)}const xr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function br(e,t){return!xr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function yr(e){if(e.roads.length<2)return e;const t=new Map;if(ms(e.roads,t,e.full?.roads),!t.size)return e;function s(i){const a=new Set,l=[];for(const f of i){const r=t.get(f);r?a.has(r)||(a.add(r),l.push(r)):l.push(f)}return l}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function ms(e,t,s){const o=[],i=new Map;for(const r of e){if(!r?.points?.length||!r.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const n=[];for(const u of r.points){const d=n.at(-1);(!d||kn(d,u))&&n.push(u)}if(n.length<2)continue;const c={...r,points:n,sourceRoad:r};o.push(c);for(const u of[0,n.length-1]){const d=Pt(n[u]);i.has(d)||i.set(d,[]),i.get(d).push({row:c,i:u})}}for(const{points:r}of o)for(let n=1;n<r.length-1;n++)i.delete(Pt(r[n]));if(s&&s.length>e.length){const r=new Set(e);for(const n of s)if(!r.has(n))for(const c of n.points)i.get(Pt(c))?.some(u=>u.row.bridge)&&i.delete(Pt(c))}const a=new Map;for(const r of i.values()){if(r.length!==2)continue;const[n,c]=r;if(n.row===c.row||!vr(n.row,c.row)||t&&!br(n.row,c.row))continue;const u=({row:d,i:h})=>d.points[h?h-1:1];Eo(u(n),n.row.points[n.i],u(c))&&a.set(Pt(n.row.points[n.i]),r)}const l=new Set,f=[];for(const r of o){if(l.has(r))continue;const n=a.has(Pt(r.points[0]));if(n&&a.has(Pt(r.points.at(-1)))||t&&!n&&!a.has(Pt(r.points.at(-1))))continue;const c=[];let u=r,d=n;const h=[];for(;u&&!l.has(u);){l.add(u),c.push(u.sourceRoad);const p=d?u.points.slice().reverse():u.points;for(const y of p){const v=h.at(-1),b=h.at(-2);v&&!kn(v,y)||(b&&mr(b,v,y)&&Math.hypot(y[0]-b[0],y[1]-b[1])<2e3&&h.pop(),h.push(y))}const g=a.get(Pt(p.at(-1)))?.find(y=>y.row!==u);u=g?.row,d=!!g?.i}kn(h[0],h.at(-1))>0&&h.reverse();const m={...r.sourceRoad,points:h};if(t){if(c.length>1)for(const p of c)t.set(p,m)}else f.push(m)}if(!t){for(const r of o)l.has(r)||f.push(r.sourceRoad);return f.sort((r,n)=>kn(r.points[0],n.points[0])||kn(r.points.at(-1),n.points.at(-1))||r.width-n.width)}}function wr(e){if(!e.some(i=>i[8]))return new Do;const t=new Do(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),l=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(l));if(!f)continue;const r=Math.hypot(a,l);s.setX(i,f*a/r),s.setZ(i,f*l/r),o.getY(i)||o.setXYZ(i,a/r,0,l/r)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function gs(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),l=e.get(s.line)||[];for(const f of[-1,1]){const r=o+f*s.r/i,n=Math.min(1.5,.38*s.r);r<-n||r>t.length+n||l.push({c:t,side:f,at:r,half:a})}l.length&&e.set(s.line,l)}function Mr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:l,normalB:f,side:r,width:n}=e,c=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(b,M=c)=>b.map((w,z)=>w-r*(n/2+.15)*M[z]),d=u(i,l),h=u(a,f),[m,p]=s(d),[g,y]=s(h),v=[];for(const b of t){if(b.side!==r)continue;const{c:M,at:w,half:z}=b,k=(g-m)*M.dz-(y-p)*M.dx;if(Math.abs(k)<.76*Math.hypot(g-m,y-p)||Math.abs(k)<.01)continue;const x=((M.x-m)*M.dz-(M.z-p)*M.dx)/k,S=(m-M.x+(g-m)*x)*M.dx+(p-M.z+(y-p)*x)*M.dz;if(Math.abs(S-w)>1.6)continue;const C=x*o,j=z*o/Math.abs(k);if(C+j+1.2<0||C-j-1.2>o)continue;const P=d.map((R,G)=>R+(h[G]-R)*x),A=(h[0]-d[0])/o,I=(h[1]-d[1])/o;v.push({lo:C-j,hi:C+j,point:P,tx:A,tz:I})}return v}function kr(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:l,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const r=Math.hypot(l,f);for(let n=1;n<e.points.length;n++){const[c,u]=e.points[n-1],d=e.points[n][0]-c,h=e.points[n][1]-u,m=d*f-h*l;if(!m||Math.abs(m)<.5*r*Math.hypot(d,h))continue;const p=((a[0]-c)*f-(a[1]-u)*l)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const g=((a[0]-c)*h-(a[1]-u)*d)/m;if(Math.abs(g)<=(i-o)/2)return!0}return!1})}function Sr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const l of[i-1.2,i,a,a+1.2])l>.001&&l<t-.001&&s.push(l);function o(i){let a=0;for(const{lo:l,hi:f}of e)a=Math.max(a,1-Math.max(l-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const De=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),zr=new Set(["school","university","kindergarten","college"]),Cr=new Set(["civic","government","public","hospital","train_station"]),Ar=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),vs=new Set(["greenhouse","glasshouse"]),xs=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),bs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),ys=new Set(["retail","supermarket","commercial","office","hotel"]),_o=new Set(["factory","industrial","manufacture"]),Vo=new Set(["warehouse","hangar","shed"]);function jr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(Ot(e))/2,span:t}}function ws(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,l=0,f=e.shops?.length||0,r=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=jr(d?.points),g=Number(d?.height)||0,y=Number(d?.floors||d?.levels||d?.housingFloors)||0,v=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(b=>He(b,d.points[0],!0)===0);(g>=16||y>=5)&&r++,d?.industrial===!0||_o.has(h)||Vo.has(h)||!d?.residential&&(v||!h&&y<=3&&(!g||g<=15)&&(p>=20&&m>=240||(y===1||!y&&g>0&&g<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):vs.has(h)||xs.has(h)?(a++,n+=m):bs.has(h)||d?.residential&&y>0&&y<=3?(l++,n+=m):ys.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(l+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&r<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&l>=1)&&r<=2&&f<4?"rural":t.length>=3||f>0||r>0?"urban":null}function Ur(e,t,{kind:s,levels:o,hall:i,district:a,area:l=0,span:f=0,inIndustrialZone:r=!1}={}){const n=De,c=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(vs.has(c))return n.greenhouse;if(xs.has(c))return n.barn;if(Ar.has(c))return n.religious;if(zr.has(c))return n.school;if(Cr.has(c))return n.civic;if(e.industrial===!0)return Vo.has(c)?n.warehouse:_o.has(c)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(c==="apartments")return n.apartment;if(bs.has(c))return n.house;if(c==="office"||c==="hotel")return o<=4?n.shop:n.other;if(ys.has(c))return n.shop;if(c==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(Vo.has(c))return n.warehouse;if(_o.has(c))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(r||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||l>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&l>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const Ms=new Set(["primary","secondary","tertiary"]),ks=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Pr=new Set(["asphalt","paved"]),Br=new Set(["driveway","parking_aisle","alley"]),Rr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),Qn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Cn=e=>e!=null&&!["no","false","0"].includes(String(e));function Dr(e){return e.frontage===!1?!1:(Ms.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Cn(e.bridge)&&!Cn(e.tunnel)&&!e.tracktype&&!Cn(e.ramp)&&!Cn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||ks.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function No(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function vo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?No(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&No(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Fr(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(Qn))continue;let a=0,l=0;for(const[n,c]of i)a+=n,l+=c;const f=Number(o.floors??o.levels??o.housingFloors)||0,r=Rr.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,l/i.length,r])}return t}function Ir(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))Qn(s?.point)&&t.push(s.point);return t}function Er({a:e,dx:t,dy:s,length:o},i,a){let l=0,f=0;for(const[r,n,c]of i){const u=r-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++l>=3)return!0;c&&f++}}return!!(l>=2&&(f>=1||a.some(([r,n])=>{const c=r-e[0],u=n-e[1],d=c*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*c)<=48})))}function Lr({line:e,a:t,dx:s,dy:o,length:i},a,l){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Br.has(e.service)||e.surface&&!Pr.has(e.surface)||a.length<6)return!1;let f=0,r=0,n=0;for(const[c,u,d]of a){const h=c-t[0],m=u-t[1],p=h*s+m*o,g=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&g<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&g<=36&&r++)}return!!(a.length>=10&&f>=6&&r>=3||f>=4&&r>=2&&(n>=2||l.some(([c,u])=>{const d=c-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function _r(e,t){const{line:s,a:o,dx:i,dy:a,length:l}=e;let f=0,r;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const c=n.a[0]-o[0],u=n.a[1]-o[1],d=c*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(l,Math.max(d,h));if(p<=m)continue;const g=p-m<Math.min(4,.6*l,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const y=((m+p)*.5-d)/(h-d),v=i*u-a*c+y*n.length*(i*n.dy-a*n.dx),b=(s.width+n.line.width)*.5;if(Math.abs(v)<b*.55||Math.abs(v)>b+10)continue;const M=v>0?1:2;if(g){const w=r;if(r={q:n,side:M,span:p-m},!w||w.side!==M||w.q.line!==n.line||w.q.index+1!==n.index||w.q.dx*n.dx+w.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||w.span+p-m<l-1e-8)continue}f|=M}return f}function Vr(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Nr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Fr(t),o=Ir(e.shops),i=ws(e)==="urban",a=[],l=[];let f=2048;const r=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!Dr(u)||!Array.isArray(u.points))continue;const d=vo(u,1),h=vo(u,-1),m=d!==null||h!==null;(d||h?r:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of r.concat(n).slice(0,130)){const h=Cn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!Qn(p)||!Qn(g))continue;const y=g[0]-p[0],v=g[1]-p[1],b=Math.hypot(y,v);b>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:g,dx:y/b,dy:v/b,length:b})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:g,explicit:y}=u,v=d.lanes>=4&&d.width>=10&&(ks.has(d.surface)||!d.surface&&i),b=Ms.has(d.roadClass)&&d.width>=5&&(v||Er(u,s,o)),M=i&&Lr(u,s,o);if(!y&&!b&&!M)continue;const w=_r(u,a),z=d.width>=10||d.lanes>=4?2.4:!y&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const k of[1,-1]){if(w&(k>0?1:2)||vo(d,k)===!1)continue;const x=No(d,k)??z,S=k*(d.width*.5+x*.5+.15),C=([A,I])=>[A-g*S,I+p*S],j={a:C(h),b:C(m),width:x,owner:d,side:k},P=c.get(k);if(P?.line===d&&Vr(P,{...u,edge:j},S),c.set(k,{...u,edge:j}),l.push(j),l.length===384)return l}}return l}const wa=e=>Number.isFinite(e)&&Math.abs(e)<=yt+.01,Tr=e=>Array.isArray(e)&&e.length===2&&wa(e[0])&&wa(e[1]),aa=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Tr),xo=e=>aa(e,3)&&Math.abs(Ot(e))>2,bo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],eo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),To=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Wr({latitude:e,longitude:t}={}){const s=[[0,-yt],[0,yt],[1,-yt],[1,yt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,l=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(l)-l)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,l])=>Math.abs(o[a]-l)<.05&&Math.abs(i[a]-l)<.05)}function Xn(e,t,s,o){const i=eo(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,l=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*l,r=u=>(u[0]-t[0])*l-(u[1]-t[1])*a,n=f(e.a),c=f(e.b);return Math.min(n,c)>=-1.5&&Math.max(n,c)<=i+1.5&&Math.abs(n-c)>=.96*eo(e.a,e.b)&&Math.max(Math.abs(r(e.a)),Math.abs(r(e.b)))<=o}function Or(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const l of t){if(!["wall","fence"].includes(l.kind))continue;const f=To(l.a,l.b,.5);for(const r of s){const n=r.points;if(a-=n.length,a<0)return;if(r.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&Xn(l,d,m,8)}))continue;const c=He(r,f,!0);if(c<.25||c>64)continue;i.every(d=>!aa(d?.points,2)||(a-=d.points.length,a<0)?!1:He(d,f,!1)>(Math.sqrt(c)+(d.width/2||2.5)+.5)**2)&&(l.residential=!0);break}}}function Gr(e){const t=[],s=Wr(e?.origin||{}),o=new Set;let i=1600;function a(n,c,u,d=!1,h,m=!1,p=!1){const g=eo(n,c);if(g<.5||g>i||t.length>=160||s(n,c))return;const y=[n,c].map(v=>v.map(b=>Math.round(b*10)).join(",")).sort().join("/");o.has(y)||(o.add(y),i-=g,t.push({a:n.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of bo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!aa(n.points,2)))for(let c=1;c<n.points.length;c++){if(n.inferred){const u=n.points[c-1],d=n.points[c];if(s(u,d)||t.some(h=>Xn(h,u,d,1.6)||Xn({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[c-1],n.points[c],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const l=bo(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!xo(n.points))return!1;const c=n.housingFloors??n.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Ot(n.points))>=240});if(!l.length)return t;if(!e.estates?.length)return Or(e,t,l,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let r=5e5;for(const n of bo(e.estates,20)){if(!xo(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:c,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(xo))continue;const d=u.reduce((m,p)=>m+p.length,c.length),h=m=>(r-=d,r>=0&&He(n,m,!0)===0);if(!l.some(m=>m.points.every(h))){if(r<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],g=c[(m+1)%c.length],y=eo(p,g);if(s(p,g))continue;for(const x of f)!x.residential&&Xn(x,p,g,1.5)&&(x.residential=!0);if(y<6||t.length>=160||i<.5)continue;const v=(g[0]-p[0])/y,b=(g[1]-p[1])/y,M=x=>(x[0]-p[0])*v+(x[1]-p[1])*b,w=x=>Math.abs((x[0]-p[0])*b-(x[1]-p[1])*v)<1.5;if(t.some(x=>w(x.a)&&w(x.b)&&Math.min(M(x.a),M(x.b))<y&&Math.max(M(x.a),M(x.b))>0))continue;const z=Math.ceil(y/32),k=Math.min(3,y*.2)/y;for(let x=0;x<z&&(a(To(p,g,x/z+k),To(p,g,(x+1)/z-k),"hedge",!0),!(t.length>=160||i<.5));x++);}}return t}const Hr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Ma=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ka=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function qr(e,t,s,o,i,a){const l=a*a;for(const f of e){const r=f.b[0]-f.a[0],n=f.b[1]-f.a[1],c=Math.hypot(r,n);if(c<.4||Math.abs((r*o+n*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*r+(s-f.a[1])*n)/(c*c))),d=f.a[0]+r*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=l)return!0}return!1}function Xr(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const l=a.b[0]-a.a[0],f=a.b[1]-a.a[1],r=l*l+f*f;if(r<.01)continue;const n=((o-a.a[0])*l+(i-a.a[1])*f)/r;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Yr(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let l=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||l<4)break;if(!f||f.bridge||f.tunnel||!Hr.has(f.roadClass)||Ma.has(f.highway)||Ma.has(f.subclass))continue;const r=Number(f.width);if(!Number.isFinite(r)||r<3.5||r>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=r*.5;for(let c=1;c<f.points.length&&a.length<96&&l>=4;c++){const u=f.points[c-1],d=f.points[c];if(!ka(u)||!ka(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const g=h/p,y=m/p,v=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const M=-y*b,w=g*b,z=[];for(let k=0;k<v;k++){const x=k/v,S=(k+1)/v,C=(x+S)*.5,j=u[0]+h*C,P=u[1]+m*C;if(Math.max(Math.abs(j),Math.abs(P))>yt-4)continue;const A=Xr(s,f,b,j,P),I=i(j+M*n,P+w*n),R=i(j+M*(n+A+4.5),P+w*(n+A+4.5)),G=i(j+M*(n+A+9),P+w*(n+A+9));if(![I,R,G].every(Number.isFinite))continue;const Y=G-I,L=R-I;let _=null,V=0,K=0;if(Y>=2&&L>=.65?(_="retaining",V=n+(A>0?A+.42:.52),K=Math.min(4.2,Math.max(2,Math.round(Y*10)/10))):Y<=-2&&L<=-.65&&A===0&&(_="guardrail",V=n+.36,K=.83),!_)continue;const J=j+M*V,me=P+w*V;if(qr(o,J,me,g,y,2.4))continue;const he=z[z.length-1];he&&he.kind===_&&Math.abs(he.offsetDist-V)<.35&&Math.abs(he.t1-x)<1e-6?(he.t1=S,he.height=Math.max(he.height,K)):z.push({t0:x,t1:S,kind:_,offsetDist:V,height:K})}for(const k of z){if(a.length>=96||l<4)break;const x=(k.t1-k.t0)*p;if(x<4)continue;const S=Math.min(x,l),C=k.t0+S/p,j=[u[0]+h*k.t0+M*k.offsetDist,u[1]+m*k.t0+w*k.offsetDist],P=[u[0]+h*C+M*k.offsetDist,u[1]+m*C+w*k.offsetDist];l-=S,a.push({a:j,b:P,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function Ss(e,t,s,o,i=[0,0],a,l=null){const f=Nr(e),r=Gr(e),n=[],c=l?Yr(e,l,f,r):[];if(!f.length&&!r.length&&!c.length)return n;const u=(x,S)=>x&&x[0]*x[0]+x[1]*x[1]>4/3?Math.hypot(...x)*(S/2+.15):0,d=f.reduce((x,S)=>Math.max(x,S.width*.5+.75,u(S.normalA,S.width),u(S.normalB,S.width)),2),h=new Map,m=x=>Math.floor(x/14),p=e.full||e;let g=42e3,y=12e5;function v(x,S,C=!1,j=!1,P=!1,A=!1){const I=x.points;if(!I?.length)return;let R=1/0,G=1/0,Y=-1/0,L=-1/0;for(const[K,J]of I)R=Math.min(R,K),Y=Math.max(Y,K),G=Math.min(G,J),L=Math.max(L,J);const _=S+d,V={row:x,r:S,closed:C,gate:j,building:P,road:A,cost:I.length+(x.holes||[]).reduce((K,J)=>K+J.length,0)};for(let K=m(R-_);K<=m(Y+_);K++)for(let J=m(G-_);J<=m(L+_);J++){if(--g<0)return;const me=K*100+J;h.has(me)||h.set(me,[]),h.get(me).push(V)}}for(const x of p.roads||[])x.bridge||v(x,Math.min(20,x.width/2||2.5)+.33,!1,!1,!1,!0);for(const x of p.buildings||[])v(x,.32,!0,!1,!0);for(const x of e.extra||[])v(x,.32,!0,!1,!0);for(const x of p.land||[])["water","beach"].includes(x.kind)&&v(x,.3,!0);for(const x of e.gates||[])v({points:[x]},2.5,!1,!0);const b=new Set;for(const x of e.roads||[])!x.bridge&&He(x,i,!1)<(x.width/2)**2&&b.add(x);const M=(x,S,C,j,P,A=!1,I="walk",R=S)=>{const[G,Y]=t(x);if(Math.max(Math.abs(x[0]),Math.abs(x[1]))+S>yt||na(e,x)||!b.has(C)&&Math.abs(G)<s/2+S+1&&Math.abs(Y)<o/2+S+1)return!1;const L=I==="guardrail"||I==="retaining";for(const{row:_,r:V,closed:K,gate:J,building:me,road:he,cost:ue}of h.get(m(x[0])*100+m(x[1]))||[]){if(_===C||J&&I==="walk"||A&&me)continue;if((y-=ue)<0)return!1;const Se=J?(_.points[0][0]-x[0])**2+(_.points[0][1]-x[1])**2:He(_,x,K),Me=L&&he?Math.max(.5,V-.33+R+.08):V+S;if(Se<Me*Me&&!(P.length&&kr(_,j,P)))return!1}return!0},w=(x,S,C,j,P,A,I,R)=>{if(M(x,S,A,I,R))return C;if(!M(x,S,A,I,R,!0))return 0;const G=x[0]-j*(C*.5+.15),Y=x[1]-P*(C*.5+.15),L=(h.get(m(x[0])*100+m(x[1]))||[]).filter(V=>V.building);for(const V of L)if((y-=V.cost)<0||He(V.row,[G,Y],!0)<.22*.22)return 0;const _=[C,1.5,1.15,.85].filter((V,K,J)=>V<=C&&(K===0||J[K-1]-V>.05));e:for(const V of _){const K=(V+.15)*.5,J=G+j*K,me=Y+P*K;for(const he of L){if((y-=he.cost)<0)return 0;if(He(he.row,[J,me],!0)<(K+.12)**2)continue e}return V}return 0};let z=9e3;function k(x){const{a:S,b:C,owner:j,kind:P="walk",residential:A,side:I,normalA:R,normalB:G}=x,Y=x.width??(P==="hedge"?.76:A?.5:.24),L=C[0]-S[0],_=C[1]-S[1],V=Math.hypot(L,_);if(!(V>.05))return;const K=Math.ceil(V/1.25),J=oe=>[S[0]+L*oe/K,S[1]+_*oe/K],me=P==="walk"?-_/V*(I||1):0,he=P==="walk"?L/V*(I||1):0,ue=P==="walk"&&j?Mr(x,a?.get(j),t,V):[],Se=Math.hypot(Y/2,V/(2*K)),Me=u(R,Y),ce=u(G,Y),Pe=Me&&!M(S,Me,j,0,ue,!1,P,Y/2),se=ce&&!M(C,ce,j,V,ue,!1,P,Y/2);let H=-1,F=Y;for(let oe=0;oe<=K;oe++){if(--z<0||y<0||g<0||n.length>=420)return;const O=oe<K&&!(oe===0&&Pe)&&!(oe===K-1&&se)?P==="walk"?w(J(oe+.5),Se,Y,me,he,j,(oe+.5)*V/K,ue):M(J(oe+.5),Se,j,(oe+.5)*V/K,ue,!1,P,Y/2)?Y:0:0;if(O>0)H<0?(H=oe,F=O):O<F&&(F=O);else if(H>=0){if((oe-H)*V/K>=Math.min(V,P==="retaining"?4.8:P==="guardrail"?3.2:P==="walk"?1.6:.8)){const be={a:J(H),b:J(oe),kind:P,width:Y,...x.height!=null?{height:x.height}:{},...x.agri?{agri:!0}:{},...x.stone?{stone:!0}:{},residential:A,side:I,dropA:H>0,dropB:oe<K,...P==="walk"&&F<Y-1e-6?{backLimit:F-Y*.5}:{},normalA:H===0?R:null,normalB:oe===K?G:null},xe=H*V/K;if(ue.length&&(be.bands=ue.filter(Ce=>Ce.hi+1.2>xe&&Ce.lo-1.2<oe*V/K).map(Ce=>({lo:Ce.lo-xe,hi:Ce.hi-xe}))),P==="walk"&&(be.normalA||be.normalB)){const Ce=le=>le?(L*le[0]+_*le[1])/V:0,q=I*(Ce(be.normalB)-Ce(be.normalA)),te=(oe-H)*V/K,X=be.backLimit??Y/2;te+Math.min((-Y/2-.15)*q,X*q)>.001?n.push(be):q<0&&be.dropA!==be.dropB&&!be.bands?.length&&(be.backLimit=Math.min(X,(te-.02)/-q),n.push(be))}else n.push(be)}H=-1,F=Y}}}for(const x of f)k(x);for(const{a:x,b:S,width:C}of n)v({points:[x,S]},C/2);for(const x of r)k(x);for(const x of c)k(x);return n}const yo=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Sa(e,t){const s=[],o=new Map;for(const a of e){const l=a.width/2;if(!(l>=1.25))continue;let f=0;for(let r=1;r<a.points.length;r++){const[n,c]=a.points[r-1],[u,d]=a.points[r],h=Math.hypot(u-n,d-c);h<.01||(s.push({line:a,x:n,z:c,u,v:d,start:f,length:h,r:l,dx:(u-n)/h,dz:(d-c)/h,left:Math.min(n,u)-l,right:Math.max(n,u)+l,low:Math.min(c,d)-l,high:Math.max(c,d)+l}),f+=h)}}function i(a,l,f,r,n){const c=a.r>=yo(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(l,a.length)),d=(f.r+a.r*n+.55)/r,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const y=t.get(a.line)||[];y.push([m,p]),t.set(a.line,y)}if(!c)return;const g=o.get(a.line)||[];if(d>18){let y=Math.max(-l,-d),v=Math.min(a.length-l,d);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const M=(a.x+l*a.dx-f.x)*f.dx+(a.z+l*a.dz-f.z)*f.dz,w=a.r*r+.55,z=(-w-M)/b,k=(f.length+w-M)/b,x=(-.55-M)*b,S=(f.length+.55-M)*b,C=(f.r+.55)*r;y=Math.max(y,Math.min(z,k),Math.min(x,S)-C),v=Math.min(v,Math.max(z,k),Math.max(x,S)+C)}v>y&&(m=Math.min(m,a.start+l+y),p=Math.max(p,a.start+l+v))}g.push([m,p]),o.set(a.line,g)}s.sort((a,l)=>a.left-l.left);for(let a=0;a<s.length;a++){const l=s[a];for(let f=a+1;f<s.length&&s[f].left<=l.right;f++){const r=s[f];if(l.line===r.line||l.high<r.low||l.low>r.high||l.r<yo(l.line)&&r.r<yo(r.line)&&!t||l.line.bridge===!0!=(r.line.bridge===!0))continue;const n=l.dx*r.dz-l.dz*r.dx,c=Math.abs(n);if(c<.14)continue;const u=r.x-l.x,d=r.z-l.z,h=(u*r.dz-d*r.dx)/n,m=(u*l.dz-d*l.dx)/n,p=r.r+(l.line.roadClass&&r.line.roadClass?1.2:0),g=l.r+(l.line.roadClass&&r.line.roadClass?1.2:0);if(h<-p||h>l.length+p||m<-g||m>r.length+g)continue;const y=Math.abs(l.dx*r.dx+l.dz*r.dz);i(l,h,r,c,y),i(r,m,l,c,y)}}for(const a of o.values())a.sort((l,f)=>l[0]-f[0]);return o}const Wo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Kr=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function $r(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const l=(a?.width||0)/2;if(!(!a||a.bridge===!0||Wo.has(a.roadClass)||!(l>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[r,n]=a.points[f-1],[c,u]=a.points[f],d=Math.hypot(c-r,u-n);d<.05||s.push({line:a,x:r,y:n,dx:(c-r)/d,dy:(u-n)/d,len:d,r:l})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const l=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Wo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(l)||l.length<2)return a;let r=null;for(const c of[0,l.length-1]){const u=l[c],d=l[c===0?1:c-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const g=h/p,y=m/p;let v=!1,b=null,M=1/0;for(const w of s){if(w.line===a)continue;const z=Math.max(0,Math.min(w.len,(u[0]-w.x)*w.dx+(u[1]-w.y)*w.dy)),k=w.x+w.dx*z,x=w.y+w.dy*z,S=Math.hypot(k-u[0],x-u[1]);if(S<=.05){v=!0;break}if(S>w.r+1.8)continue;const C=g*w.dy-y*w.dx;if(Math.abs(C)<.24)continue;const P=w.x-u[0],A=w.y-u[1],I=(P*w.dy-A*w.dx)/C,R=(P*y-A*g)/C,G=w.r+Math.max(2.4,f*.8);if(I<=0||I>G||R<-.8||R>w.len+.8)continue;const Y=Math.max(0,Math.min(w.len,R)),L=I+Math.abs(R-Y);L<M&&(M=L,b=[w.x+w.dx*Y,w.y+w.dy*Y])}!v&&b&&(r??=l.map(w=>[w[0],w[1]]),r[c]=b)}if(!r)return a;o=!0;const n={...a,points:r};return t?.set(a,n),n});return o?i:e}function Zr(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const r=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Wo.has(f.roadClass)||Kr.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(r>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const n=f.points.map(t);for(let c=1;c<n.length;c++){const[u,d]=n[c-1],[h,m]=n[c],p=Math.hypot(h-u,m-d);p>=1.2&&s.push({line:f,x:u,z:d,u:h,v:m,len:p,r,dx:(h-u)/p,dz:(m-d)/p})}}if(s.length<2)return[];const o=new Map,i=72;let a=null;for(let f=0;f<s.length;f++){const r=s[f];for(let n=f+1;n<s.length;n++){const c=s[n];if(r.line===c.line)continue;const u=r.dx*c.dz-r.dz*c.dx;if(Math.abs(u)<.32)continue;const h=c.x-r.x,m=c.z-r.z,p=(h*c.dz-m*c.dx)/u,g=(h*r.dz-m*r.dx)/u;if(p<-c.r*.6||p>r.len+c.r*.6||g<-r.r*.6||g>c.len+r.r*.6)continue;const y=r.x+r.dx*Math.max(0,Math.min(r.len,p)),v=r.z+r.dz*Math.max(0,Math.min(r.len,p)),b=y*y+v*v;if(a&&b>a.distance)continue;const M=Math.round(y*2)+":"+Math.round(v*2);let w=o.get(M);const z=[];if(p>1.4&&z.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:p}),r.len-p>1.4&&z.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-p}),g>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:g}),c.len-g>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-g}),!(z.length<2)){for(const k of z)k.ang=Math.atan2(k.dz,k.dx);z.sort((k,x)=>k.ang-x.ang);for(let k=0;k<z.length;k++){const x=z[k],S=z[(k+1)%z.length];if(x.line===S.line)continue;let C=S.ang-x.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const j=Math.round(x.ang*20)+":"+Math.round(S.ang*20);if(w?.corners.has(j))continue;const P=Math.sin(C),A=Math.cos(C),I=(S.r+x.r*A)/P,R=(x.r+S.r*A)/P,G=Math.min(4.6,Math.max(1.8,Math.min(x.r,S.r)*.9)),Y=G/Math.tan(C/2);if(I+Y>x.avail+1.2||R+Y>S.avail+1.2)continue;if(!w&&(w={centre:M,distance:b,corners:new Map},o.set(M,w),o.size>i&&(o.delete(a.centre),a=null),o.size===i))for(const O of o.values())(!a||O.distance>a.distance)&&(a=O);const L=[-x.dz,x.dx],_=y+x.dx*I+L[0]*x.r,V=v+x.dz*I+L[1]*x.r,K=_+x.dx*Y,J=V+x.dz*Y,me=_+S.dx*Y,he=V+S.dz*Y,ue=K+L[0]*G,Se=J+L[1]*G,Me=Math.atan2(J-Se,K-ue);let ce=Math.atan2(he-Se,me-ue)-Me;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const Pe=4,se=[];for(let O=0;O<=Pe;O++){const be=Me+ce*O/Pe;se.push([ue+Math.cos(be)*G,Se+Math.sin(be)*G])}const H=_+(y-_)*.12,F=V+(v-V)*.12,oe=x.r<=S.r?x.line:S.line,ke=[];for(let O=0;O<Pe;O++)ke.push([[H,.1192,F],[se[O][0],.1192,se[O][1]],[se[O+1][0],.1192,se[O+1][1]]]);w.corners.set(j,{line:oe,tris:ke})}}}}const l=[];for(const f of[...o.values()].sort((r,n)=>r.distance-n.distance))if(l.length+f.corners.size<=i&&l.push(...f.corners.values()),l.length===i)break;return l}function zs(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,l]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),r=Math.min(1,(l-t)/s);r<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=r:o.push([Math.max(i,f),r,0]),i=r)}return i<1&&o.push([i,1,1]),o}function Cs(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],l=e[o-1],f=e[o+1],r=i-l[0],n=a-l[1],c=f[0]-i,u=f[1]-a,d=Math.hypot(r,n),h=Math.hypot(c,u);if(Math.min(d,h)<.01)continue;const m=1+(r*c+n*u)/(d*h);m<.5||t*Math.abs(r*u-n*c)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(r/d+c/h)/m])}return s}const Jr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function As(e,t,s){const o=e.points;if(e.bridge||!Jr.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const l=[o[0]];let f=0;for(let r=1;r<o.length-1;r++){const n=o[r],[c,u]=n,d=c-o[r-1][0],h=u-o[r-1][1],m=o[r+1][0]-c,p=o[r+1][1]-u,g=Math.hypot(d,h),y=Math.hypot(m,p);f+=g;const v=Math.atan2(d*p-h*m,d*m+h*p),b=Math.abs(v);if(b<.045||b>1.96||Math.min(g,y)<.85){l.push(n);continue}const M=Math.tan(b/2),w=Math.min(Math.max(13,i*3.1),.43*Math.min(g,y)/M,Math.min(3.4,i*.29)/(1-Math.cos(b/2))),z=w*M,k=Math.max(3,Math.ceil(b/.063));if(w<a+3.2||k>s.left||t?.some(([A,I])=>A<f+z&&I>f-z)){l.push(n);continue}const x=d/g,S=h/g,C=Math.sign(v),j=c-x*z,P=u-S*z;l.push([j,P]);for(let A=1;A<k;A++){const I=b*A/k,R=w*Math.sin(I),G=C*w*(1-Math.cos(I));l.push([j+x*R-S*G,P+S*R+x*G])}l.push([c+z*m/y,u+z*p/y]),s.left-=k}return l.push(o.at(-1)),l.length===o.length?e:{...e,points:l}}function Oo(e){const t=yr(e),s=new Map,o=$r(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,l=Sa(i.roads,a),f={left:640},r=i.roads.map((c,u)=>{const d=As(c,a.get(c),f);return d!==c&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:l};const n={...t,roads:r};return t.full&&(n.full={...t.full,roads:t.full.roads.map(c=>s.get(c)||c)}),{visual:n,junctions:Sa(r)}}const Kt=1024,wo=Kt/2;let za;function Qr(){const e=new Uint8Array(Kt*Kt*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let l=function(n,c,u,d,h,m){const p=Math.cos(h),g=Math.sin(h),y=Math.ceil(Math.abs(p*u)+Math.abs(g*d)),v=Math.ceil(Math.abs(g*u)+Math.abs(p*d)),b=1/(u*u),M=1/(d*d);for(let w=Math.max(4,Math.floor(c)-v);w<=Math.min(wo-5,c+v);w++){const z=w-c;for(let k=Math.max(4,Math.floor(n)-y);k<=Math.min(wo-5,n+y);k++){const x=k-n,S=p*x+g*z,C=p*z-g*x;if(S*S*b+C*C*M>1)continue;const j=(a+w*Kt+k)*4;m&&w>(i?54:88)?(e[j]=Math.min(225,Math.max(e[j],m*(C>0?1.04:.84))),e[j+2]=255):m||(e[j+1]=255),e[j+3]=255}}},f=function(n,c,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;if(l(n+p*.5,c+g*.5,d*.56,h,u,0),n+=p,c+=g,m>0){const y=(s()-.5)*.52+(Math.PI/2-u)*.28;for(let v=-1;v<=1;v++){const b=u+y+v*(.48+s()*.6),M=v===0?.75+s()*.12:.55+s()*.24;f(n-v*v*p*.19,c-v*v*g*.19,b,d*M,h*.7,m-1)}}if(m<=2){const y=76+s()*66+.035*c;for(let v=0;v<(m?9:19);v++){const b=s()*6.283,M=Math.sqrt(s())*(m?16:27),w=3.2+s()*4.8;l(n+Math.cos(b)*M,c+Math.sin(b)*M,w,w*(.34+.28*s()),b+s()*.8,y*(.58+s()*.58))}}},r=function(n,c,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;l(n+p*.5,c+g*.5,d*.55,h,u,0);const y=n+p,v=c+g;if(m>0){const b=m>=3?3:2;for(let M=0;M<b;M++){const w=(M+.35)/b,z=n+p*w,k=c+g*w;for(const x of[-1,1]){const S=u+x*(.72+.28*s())+(s()-.5)*.18;r(z,k,S,d*(.54-.12*w)*(1+.18*s()),h*.66,m-1)}}r(y,v,u+(s()-.5)*.16,d*(.64+.1*s()),h*.72,m-1)}if(m<=2){const b=68+s()*58+.032*v,M=m?14:26;for(let w=0;w<M;w++){const z=u+(s()-.5)*2.35,k=Math.sqrt(s())*(m?14:23),x=5.5+s()*6.5;l(y+Math.cos(z)*k,v+Math.sin(z)*k,x,x*(.14+.09*s()),z,b*(.54+s()*.54))}}};const i=o>=2,a=wo*((o&1)+(o>>1)*Kt);if(i){r(256,10,1.57+(s()-.5)*.08,132,6.5,4);for(const n of[-1,1])r(256,52,1.57+n*(.78+.22*s()),92+s()*16,4.2,3)}else{f(256,6,1.57+(s()-.5)*.2,115,6,5);for(const n of[-1,1])f(256,56,1.57+n*(.64+.34*s()),85+s()*15,4,4)}}return e}function js(){za??=Qr();const e=new mn(za,Kt,Kt);return e.generateMipmaps=!0,e.minFilter=Qt,e.magFilter=Et,e.needsUpdate=!0,e}const el=new Ee(7231815),tl=new Ee(7886916),nl=[4877107,5798203,4152878,5337399].map(e=>new Ee(e)),ol=[3694395,4549955,3167542].map(e=>new Ee(e)),Mo=2*Math.PI,Go=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Ho(e,t,s,o,i,a,l,f=0,r=null){const{pos:n,rgb:c,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=r===!0||p()<(l?.46:.24)&&r!==!1,y=g?ol:nl,v=y[Math.floor(p()*y.length)],b=g?tl:el,M=o*(g?3.35+.75*p():2.78+.82*p()),w=a+Mo*p();e.shadows.push({x:t,z:s,r:o,h:M,evergreen:g});function z(C,j,P,A,I,R,G,Y,L,_,V){return n.push(t+C,f+j,s+P),u.push(A,I,R),c.push(G.r*Y,G.g*Y,G.b*Y),d.push(L,_,V),n.length/3-1}function k(C){h.push(C,C+1,C+2,C+2,C+3,C)}const x=n.length/3,S=g?M*.82:M*.68;for(let C=0;C<6;C++){const j=w+C*Mo/6,P=Math.cos(j),A=Math.sin(j);z(.072*o*P,0,.072*o*A,P,0,A,b,.52,C,0,-1),z((g?.018:.022)*o*P,S,(g?.018:.022)*o*A,P,0,A,b,.82,C,S,-1);const I=x+C*2,R=x+(C+1)%6*2;h.push(I,I+1,R,I+1,R+1,R)}for(let C=0;C<10;C++){const j=w+2.39996*C,P=Math.cos(j),A=Math.sin(j),I=C/9,R=g?M*(.18+.54*I):M*(.245+.21*I),G=g?.76*(1-.74*I)+.05:.72*(1-I)+.13*p(),Y=o*Math.sqrt(Math.max(.04,1-G*G))*(g?.62*(1-.42*I):.92),L=g?Math.min(M*1.02,R+M*(.28-.08*I)+.06*M*(p()-.5)):M*(.7+.31*I+.19*(p()-.5)),_=o*G;if(C<5){const J=n.length/3;for(let me=0;me<3;me++){const he=j+Mo*me/3,ue=Math.cos(he),Se=Math.sin(he);z(o*.042*ue,R,o*.042*Se,ue,0,Se,b,.66,me,R,-1)}z(P*_*.72,R+(L-R)*.72,A*_*.72,P,0,A,b,.72,1,L,-1),h.push(J,J+1,J+3,J+1,J+2,J+3,J+2,J,J+3)}const V=(g?2:0)+Math.floor(p()*2),K=(l?.78:.86)*(.72+.28*p());k(n.length/3);for(const[J,me]of[[-1,0],[1,0],[1,1],[-1,1]]){const he=g&&me>0?.52:1,ue=P*_*me-A*Y*J*he,Se=A*_*me+P*Y*J*he,Me=(V%2+.5+.496*J)*.5,ce=(Math.floor(V/2)+.004+.992*me)*.5,Pe=Math.min(.92,K*(.34+.48*me+.12*I));z(ue,R+(L-R)*me,Se,P*.82-A*J,-.12+.78*me,A*.82+P*J,v,Pe,Me,ce,g?1:0)}}}function qo(e,t,s,o){if(!s.pos.length)return;const i=new wt;for(const[r,n]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(r,new Ke(n,3));i.setIndex(s.index);const a=new Zt({side:en,vertexColors:!0}),l=js();a.addEventListener("dispose",()=>l.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v2",a.onBeforeCompile=r=>{r.uniforms.seasonTint={value:o},r.uniforms.sprays={value:l},r.uniforms.leafSeason=e.userData.leafSeason,r.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),r.fragmentShader=`
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=sprig.xy;
      vec3 coverage=texture2D(sprays,at).rgb;
      float pixel=length(fwidth(at))*1024.;
      if(sprig.z< -.5){
        float grain=sin(at.x*19.+sin(at.y*4.1))*sin(at.x*35.+at.y);
        diffuseColor.rgb*=1.+.20*grain*(1.-smoothstep(.025,.15,fwidth(at.x)));
      }else{
        float retain=sprig.z>.5?1.:leafSeason;
        float leaf=coverage.b*retain;
        float serrate=.065*sin(at.x*113.+at.y*89.)*smoothstep(2.5,18.,pixel);
        float threshold=mix(.44,.30,smoothstep(2.,26.,pixel))+serrate;
        if(max(leaf,coverage.g)<threshold)discard;
        vec3 hue=mix(seasonTint,vec3(.92,1.06,.93),sprig.z*.88);
        float lit=clamp(coverage.r/max(.18,coverage.b),0.,1.);
        vec3 foliage=diffuseColor.rgb*hue*(mix(.44,.55,sprig.z)+mix(.54,.45,sprig.z)*lit);
        vec3 innerShadow=sprig.z>.5?vec3(.11,.21,.12):vec3(.165,.13,.10);
        diffuseColor.rgb=mix(innerShadow,foliage,smoothstep(.14,.48,leaf));
      }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      if(sprig.z>-.5)normal*=faceDirection;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      if(sprig.z>-.5){
        reflectedLight.indirectDiffuse*=.72;
        reflectedLight.directDiffuse*=.82;
      }`).replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        float treeMist=1.-exp(-max(vFogDepth-140.,0.)/3100.);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,treeMist);
      #endif`)};const f=new dt(i,a);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(f)}const al={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},sl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),il=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),rl=new Set(["motorway","trunk","primary","secondary","tertiary"]),ll=new Set(["driveway","parking_aisle","alley"]);function Us(e={}){const t=e.roadClass,s=t==="track",o=il.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,l]=al[sl.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),r=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=rl.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||ll.has(e.service),m=a===1&&!(r>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&r<2,p=!!e.tracktype&&!n&&r<2,g=t==="service"&&r<2;let y=0;!f&&!o&&!s&&!h&&!m&&!p&&!g&&r!==1&&(r>=2?y=!n&&!u&&d>0&&d<4.5?0:r:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?y=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):y=2));const v=y?u?2:1:0;return{surface:a,base:l,natural:f,track:s,walk:o,lanes:y,flow:v,centerline:y>=2&&v===1,edgeLine:y>=2&&(d>=5||n)}}function cl(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:l,flow:f}=Us(e),r=new Ee(s);t===0&&!e.surface&&(i||a)&&r.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,c=n<.45?r.clone().multiplyScalar(.69):new Ee(8948104);return{paving:r,curb:c,margin:n,info:[t,l,f,a?2:i?1:0]}}function fl(){const e=[];return{startRoad(t,s){const o=cl(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:l}=e[i],f=e[i+1]?.first??s;for(let r=a;r<f;r++)o.set(l,r*4)}t.setAttribute("roadInfo",new os(o,4)),e.length=0}}}const ul=`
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
`,dl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],hl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function pl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=dl.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,l,f,r]=s[0];return{id:o,shell:i,accent:a,roof:l,stripe:f,signHeight:r,rise:1,...hl.get(t)}}function to(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function ml(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[a],r=e[i][0]-l,n=e[i][1]-f,c=Math.hypot(r,n),u=to(c);if(u<6||u>=16||Math.abs(r*t+n*s)>=c*.4)continue;const d=Math.sign(r*s-n*t),h=d*((l+r*.5)*t+(f+n*.5)*s)+c*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const gl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],vl=[8424592,9606806,7572872,8750981,9605258],ut=e=>e-Math.floor(e),Ca=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Aa=[11779783,14209472,5600922,10661817,6587043],xl=[4023178,5858672,8359062,4287326],bl=[9656905,8281418,10252884],yl=[14275267,13353131,13816524],wl=[4936024,8277308,4152954,7107191],Ml=[12696496,11183257,7764865,9335139,11906721],kl=[7830913,8685704,7173241],Sl=[13813942,13221545,10841435],zl=[6187891,7886410],Cl=[9195843,8214346,12170151],Al=[4935767,7030846],jl=[13025975,11647681,10331821],Ul=[4023174,4287317,8014911];function Pl(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(ut(t*17.31)*f.length))],l=f=>f[Math.min(f.length-1,Math.floor(ut(t*11.73)*f.length))];if(e===De.factory||e===De.warehouse){const f=e===De.warehouse?Math.floor(ut(t*13.7)*4):Math.floor(ut(t*17.31)*Aa.length);return{shell:Aa[f],roof:l(xl)}}if(e===De.house){const f=ut(t*3.7)<.52;return{shell:a(f?bl:yl),roof:l(wl)}}return e===De.shop?{shell:a(Ml),roof:l(kl)}:e===De.school?{shell:a(Sl),roof:l(zl)}:e===De.religious?{shell:a(Cl),roof:l(Al)}:e===De.greenhouse?{shell:13293272,roof:12372686}:e===De.barn?{shell:a(jl),roof:l(Ul)}:e===De.civic?{shell:a([12894391,11843772,12365730]),roof:l([7239808,8159877])}:{shell:s,roof:o}}const Xo=1e-9,Ps=e=>e>=17-Xo;function Bl(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!Ps(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let l=1/0,f=-1/0,r=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;l=Math.min(l,m),f=Math.max(f,m),r=Math.min(r,p),n=Math.max(n,p)}const c=f-l,u=n-r;return u>=8-Xo&&o>=c*.85-Xo&&Math.abs(Ot(e))>=1.8*c*u?o:0}function Rl(e,t,s){let o=1/0,i=1/0,a=0,l=1,f=0;for(let g=0,y=e.length-1;g<e.length;y=g++){const[v,b]=e[g],M=v-e[y][0],w=b-e[y][1];o=Math.min(o,v),i=Math.min(i,b);const z=Math.hypot(M,w);if(!z||z<a)continue;const k=M<0||M===0&&w<0?-1:1,x=M*k/z,S=w*k/z;(z>a||x>l||x===l&&S>f)&&(a=z,l=x||0,f=S||0)}const r=ut(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=ut(r*23.37),c=Bl(e,s,t,a,l,f),u=s?.residential?5:c?4:s?.floors?1:t<10&&Ps(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(ut(r*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:vl[Math.floor(ut(r*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*ut(r*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const w of s.sign)g=Math.imul(g,31)+w.charCodeAt(0)>>>0;const y=pl(s.sign);if(y)return{kind:u,seed:ut(g*.61803398875),pitch:3.8,levels:p,ux:l,uy:f,design:y,shell:y.shell,accent:y.accent,roof:y.roof};const[v,b,M]=Ca[g%Ca.length];return{kind:u,seed:ut(g*.61803398875),pitch:3.8,levels:p,roof:M,shell:v,accent:b,ux:l,uy:f}}return s?.levels?{kind:u,seed:r,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:l,uy:f}:{kind:u,seed:r,pitch:m,levels:p,roof:h,shell:gl[u-1][d],ux:l,uy:f,hall:c}}const Dl=`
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
    bool greenhouse=useId==10.,barn=useId==11.;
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
    if(!frontage&&!home&&!school&&!civic&&!greenhouse&&!barn&&mod(cell.x,2.)>.5){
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
`,Fl=`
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
`;function Il(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const r=new ea({vertexColors:!0,side:en,roughness:f?.98:.8});return r.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",r.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?ul:Dl)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Fl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},r},a=i(!0),l=i(!1);return{road:a,wall:l,...fl(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),l.dispose()}}}function Bs(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const l=new ao(i),f=new Qo({map:l,transparent:!0,depthWrite:!1,color:924456}),r=new dt(new hn(o,o),f);r.position.y=.145,r.rotation.x=-Math.PI/2,r.renderOrder=4,r.userData.siteBackdrop=!0,r.userData.__noGtao=!0;let n="",c;function u(d,h,m,p){c=[d,h,m,p];const[g,y,v]=m?.dir||[.42,.76,-.35],b=-g/Math.max(y,.26),M=-v/Math.max(y,.26),w=[b.toFixed(2),M.toFixed(2),h,d,p].join("/");if(w!==n){n=w,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:k,owner:x}of e){if(x?.mesh?.visible===!1)continue;const S=b*k,C=M*k;for(let j=0,P=z.length-1;j<z.length;P=j++){const[A,I]=z[P],[R,G]=z[j];(R-A)*C-(G-I)*S<=0||(a.moveTo(A,I),a.lineTo(R,G),a.lineTo(R+S,G+C),a.lineTo(A+S,I+C),a.closePath())}}a.fill();for(const{x:z,z:k,r:x,h:S,evergreen:C}of t){const j=b*S*.66,P=M*S*.66;if(!(Math.abs(z)>o/2+30||Math.abs(k)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,k,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:d==="clear"?.117:.057)*(p==="winter"&&!C?.3:1);for(let A=0;A<5;A++){const I=A*2.4+z,R=A?.43*x:0;a.beginPath(),a.arc(z+j*(.83+.09*A)+R*Math.cos(I),k+P*(.83+.09*A)+R*Math.sin(I),x*(A?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:k}of e)if(k?.mesh?.visible!==!1){a.beginPath();for(const[x,S]of z)a.lineTo(x,S);a.closePath();for(const[x,S]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=S,a.stroke()}l.needsUpdate=!0}}return{mesh:r,paint:u,refresh(){c&&(n="",u(...c))},dispose(){r.geometry.dispose(),f.dispose(),l.dispose()}}}const xt=256;let ja;function El(){const e=new Uint8Array(xt*xt*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*xt,a=s()*xt,l=4+s()*9,f=115+s()*112,r=40+155*s();for(let n=Math.floor(a-l);n<=a+l;n++)for(let c=Math.floor(i-l);c<=i+l;c++){const u=(c-i)/l,d=(n-a)/l,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+xt)%xt*xt+(c+xt)%xt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=r}}return e}function Rs(){ja??=El();const e=new mn(ja,xt,xt);return e.wrapS=e.wrapT=Pn,e.generateMipmaps=!0,e.minFilter=Qt,e.magFilter=Et,e.needsUpdate=!0,e}const Ua={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ds(e,t){const s=new Ze(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:l})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Ua[a]||Ua.summer),l==="snow"?s.lerp(new Ze(1.16,1.18,1.22),.42):l==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=Rs(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
          grain*=.95+.12*cos(t*3.2)*(1.-smoothstep(.2,.9,fwidth(t)));
        }else if(enKind.z>.5){
          grain*=.34+.89*fine.r+.39*broad.r;
          tint*=vec3(.72+.72*fine.b,.85+.34*broad.b,.91);
        }
        diffuseColor.rgb*=tint*grain;`)},s}const Fs=1520,bt=1024,Sn=bt/Fs,ko=new WeakMap;function Ll(e){const t=new Uint8Array(bt*bt);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*Sn*.5));for(let l=1;l<o.length;l++){let[f,r]=o[l-1],[n,c]=o[l];const u=Math.abs(n-f)<Math.abs(c-r);u&&([f,r]=[r,f],[n,c]=[c,n]),f>n&&([f,r,n,c]=[n,c,f,r]);const d=(n-f)*Sn,h=(c-r)*Sn;if(!(d>0))continue;const m=d*d+h*h;f=f*Sn+(bt-1)/2,r=r*Sn+(bt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),g=Math.min(bt-1,f+d+a+1);for(let y=p;y<=g;y++){const v=r+h*Math.min(1,Math.max(0,(y-f)/d)),b=(a+1)*1.415,M=Math.max(0,Math.ceil(v-b)),w=Math.min(bt-1,v+b);for(let z=M;z<=w;z++){if(--s<0)return null;const k=Math.max(0,Math.min(1,((y-f)*d+(z-r)*h)/m)),x=Math.sqrt((y-f-d*k)**2+(z-r-h*k)**2),S=u?y*bt+z:z*bt+y;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function _l(e){if(!e?.length)return null;ko.has(e)||ko.set(e,Ll(e));const t=ko.get(e);if(!t)return null;const s=new mn(t,bt,bt,as);return s.generateMipmaps=!0,s.minFilter=Qt,s.magFilter=Et,s.needsUpdate=!0,s}function Vl(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),l=s*Math.PI/180,f=Math.cos(l),r=Math.sin(l),n=t?.coverGrid;if(n)for(let c=0;c<i.count;c++){const u=i.getX(c),d=i.getY(c),h=o[0]+u*f+d*r,m=o[1]-u*r+d*f;a[3*c]=Math.round(Dt(n,h,m)*255),a[3*c+1]=Math.round(Dt(n,h,m,"field")*255),a[3*c+2]=Math.round(Dt(n,h,m,"grass")*255)}e.setAttribute("siteCover",new gn(a,3,!0))}function Nl(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const l=Math.floor(a/o),f=a%o,r=t.getZ(a),n=t.getX(a),c=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const y=d*(p===0?1:p===1?3:8),v=a+y*o,b=a+y;l+y>=0&&l+y<i&&(h=Math.max(h,(t.getZ(v)-r)/Math.abs(t.getX(v)-n))),f+y>=0&&f+y<o&&(m=Math.max(m,(t.getZ(b)-r)/Math.abs(t.getY(b)-c)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new gn(s,1,!0))}const Pa={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ba={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Tl=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Wl=`
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
  uniform sampler2D siteNoise,siteFoliage,siteRoad;
  uniform vec3 sitePaving,siteSand;
  uniform sampler2D siteShore;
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
    float street=texture2D(siteRoad,en/${Fs}.+.5).r;
    float tail=smoothstep(${yt-12}.,${yt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Ri}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Di).toFixed(3)};
      float damp=inland+2.8*(fine-.5)+.74*(leaf-.5);
      float wash=1.-smoothstep(3.,18.,damp+5.*(mid-.5));
      float band=1.-smoothstep(.1,1.7,abs(damp-6.));
      float strand=1.-smoothstep(.1,1.1,abs(damp-13.-2.*low));
      float fleck=texture2D(siteNoise,en*.043).r;
      float speckle=texture2D(siteNoise,q*.156).r;
      float grain=.12*(speckle-.5)+.13*(fleck-.5)+.080*(leaf-.5)+.044*(broad.r-.5);
      vec3 dry=siteSand*vec3(1.+grain+.12*dapple,1.+grain+.23*dapple,1.+grain+.33*dapple);
      vec3 wet=dry*vec3(.56,.61,.67)+siteHaze*.056;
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
`;function Ol(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:l,weather:f="clear",season:r="summer",night:n,sun:c,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();Nl(a);const g=_l(i?.distantRoads),y=Rs(),v=d*Math.PI/180,b=new Float32Array([Math.cos(v),Math.sin(v),...h]),M=S=>{const C=new Ee(S);return f==="snow"&&C.lerp(new Ee(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Ee(3687519)),{value:C}},[w,z,k,x]=(Pa[r]||Pa.summer).map(M);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(S,C){m.onBeforeCompile.call(this,S,C),Object.assign(S.uniforms,{siteRoad:{value:g},sitePaving:M(7567226),siteShore:{value:l||null},siteSand:M(14929832),siteGrid:{value:b},siteFoliage:{value:y},siteNoise:{value:o},sitePad:{value:new Wt(t/2,s/2)},siteSunDir:u||{value:new Ze(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:z,siteGrass:k,siteSoil:x,siteHaze:{value:new Ee(us(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:Ba[f]??Ba.clear}}),S.vertexShader=Tl+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=Wl+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),y.dispose(),p.dispose()}}const pn=480,Ra=32;function Is(e,t){const s=[0];for(let o=t;o<e&&o<=pn;o+=t)s.push(o);for(let o=pn+Ra;o<e&&o<=2080;o+=Ra)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function Da(e,t,s,o){if(!e?.length)return null;const i=Is(2112,o),a=i.length,l=new Uint8Array(a*a),f=r=>{let n=0,c=a-1;for(;c-n>1;){const u=n+c>>1;i[u]<=r?n=u:c=u}return n};for(const r of e){const n=Array.from({length:a},()=>[]);for(const c of[r.points,...r.holes||[]]){if(!c?.length)continue;let[u,d]=Jt(c.at(-1),s,t);for(const h of c){const[m,p]=Jt(h,s,t),g=Math.min(d,p),y=Math.max(d,p),v=b=>d===p?u:u+(m-u)*(b-d)/(p-d);for(let b=f(g),M=f(y);b<=M;b++){const w=i[b];g<=w&&w<y&&n[b].push(v(w));const z=d===p?u:v(Math.max(g,w)),k=d===p?m:v(Math.min(y,i[b+1]));if(Math.max(z,k)<i[0]||Math.min(z,k)>i.at(-1)||g>i.at(-1)||y<i[0])continue;const x=f(Math.min(z,k)),S=f(Math.max(z,k))+1;for(let C=x;C<=S;C++)l[b*a+C]=l[(b+1)*a+C]=1}u=m,d=p}}n.forEach((c,u)=>{c.sort((d,h)=>d-h);for(let d=1;d<c.length;d+=2){const h=f(c[d-1]),m=f(c[d]);for(let p=h;p<=m;p++)i[p]>=c[d-1]&&i[p]<=c[d]&&(l[u*a+p]=1)}})}return(r,n)=>!!l[f(n)*a+f(r)]}function Gl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,l,f=!1)=>{const r=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-l)*s/(e.north-e.south));if(r<0||r>=s||n<0||n>=s)return!1;const c=4*(r+n*s),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function So(e,t){const s=new Map,o=l=>Math.floor(l/48);function i(l,f=0,r=!1){if(!l.points?.length)return;let n=1/0,c=1/0,u=-1/0,d=-1/0;for(const[p,g]of l.points)n=Math.min(n,p),u=Math.max(u,p),c=Math.min(c,g),d=Math.max(d,g);const h=f+5,m={item:l,radius:f,road:r};for(let p=o(Math.max(n-h,e[0]-t));p<=o(Math.min(u+h,e[0]+t));p++)for(let g=o(Math.max(c-h,e[1]-t));g<=o(Math.min(d+h,e[1]+t));g++){const y=p*1e4+g;s.has(y)||s.set(y,[]),s.get(y).push(m)}}return{add:i,blocked:(l,f)=>s.get(o(l[0])*1e4+o(l[1]))?.some(({item:r,radius:n,road:c})=>He(r,l,!c)<(n+f+.65)**2)}}function Yo(e,t=$s){const s=new Zt({color:e,side:t});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function Hl(e){const t=Yo(16777215),s=t.onBeforeCompile,o=js();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v2":"horizon-crowns-v3",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:o},i.uniforms.canopyRange={value:e||3200},e&&(i.fragmentShader=i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),i.fragmentShader=`uniform float canopyRange;
`+i.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/canopyRange));
        #endif`),i.vertexShader=`varying vec4 crownUV;
`+i.vertexShader.replace("#include <project_vertex>",`
      vec3 root=(modelMatrix*instanceMatrix[3]).xyz;
      vec3 rightAxis=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);
      float width=length(instanceMatrix[0].xyz);
      float height=length(instanceMatrix[1].xyz);
      // The horizon group mirrors X, so this projection must also do so.
      vec3 point=root-position.x*width*rightAxis/max(.001,length(rightAxis));
      point.y+=position.y*height;
      vec4 mvPosition=viewMatrix*vec4(point,1.);
      gl_Position=projectionMatrix*mvPosition;
      float id=float(gl_InstanceID);
      crownUV=vec4(uv,mod(id,2.),mod(floor(id*.5),2.));
    `),i.fragmentShader=`uniform sampler2D crowns; varying vec4 crownUV;
`+i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 local=crownUV.xy;
      bool conifer=crownUV.w>.5;
      float edge=abs(local.x-.5)*2.;
      float bend=sin(local.y*9.+crownUV.z*4.+crownUV.w*1.7);
      local.x+=.032*bend*local.y;
      local.y+=edge*(.030*sin(14.*local.x+crownUV.w*3.)-(conifer?.04:.11)*smoothstep(.42,.85,local.y));
      local=clamp(local,0.,1.);
      vec2 tileBase=vec2(crownUV.z,crownUV.w);
      vec2 tileAlt=vec2(1.-crownUV.z,crownUV.w);
      vec2 uv1=.5*(tileBase+.016+.968*local);
      vec2 uv2=.5*(tileAlt+clamp(vec2(1.04-local.x,local.y*1.08-.01),.016,.984));
      vec3 mainLeaf=texture2D(crowns,uv1).rgb;
      vec3 backLeaf=texture2D(crowns,uv2).rgb;
      float leaves=max(mainLeaf.b,backLeaf.b*.48);
      float stem=max(mainLeaf.g,backLeaf.g*.72);
      float footprint=max(1.,length(fwidth(uv1))*1024.);
      float cone=conifer?mix(.96,.24,pow(local.y,1.12))+.07*sin(local.y*22.+crownUV.z*3.):.92;
      float serrate=.06*sin(local.x*37.+local.y*29.+crownUV.z*5.);
      float outline=(1.-smoothstep(cone*.74,cone,edge-serrate))*(1.-smoothstep(.95,1.,crownUV.y));
      if(outline*max(leaves,stem)<mix(.50,.33,smoothstep(1.,32.,footprint)))discard;
      float light=clamp((mainLeaf.r+.52*backLeaf.r)/max(.18,mainLeaf.b+.52*backLeaf.b),0.,1.);
      vec3 tint=diffuseColor.rgb*(.46+.52*light)*(.58+.42*local.y);
      diffuseColor.rgb=mix(vec3(.11,.09,.068),tint,smoothstep(.14,.48,leaves));
      `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal=normalize(mat3(viewMatrix)*vec3((crownUV.x-.5)*1.25,.38+.56*crownUV.y,.58));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=.68;
        reflectedLight.directDiffuse*=.80;`)},t}function ql({data:e,nearPoles:t=[],terrain:s,level:o,bearing:i=180,offset:a=[0,0],w:l=0,d:f=0,atlas:r,renderer:n,season:c,weather:u}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||n?.capabilities?.maxTextureSize<1024)return null;const h=d>0||n?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],g=(e.forestLots||[]).filter(B=>B?.points?.length),y=[...new Set([...m.land||[],...e.land||[]])],v=[...y.filter(B=>B.kind==="wood"&&B.points?.length),...g],b=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],M=!!(o?.connected&&typeof s?.elevation=="function"),w=M&&b.length>0||g.length>0,{add:z,blocked:k}=So(a,M?1800:601),x=So(a,M?1800:601);for(const B of y)B.kind==="field"&&x.add(B,2);const S=(B,$)=>Dt(e.coverGrid,...B,"field")>.4||x.blocked(B,$);for(const B of b)z(B);for(const B of[...y,...e.distantBeach||[],...s?.coast||[]])(!B.kind||B.kind==="water"||B.kind==="beach"||B.ocean)&&z(B,3);for(const B of p)z(B,(B.width||5)/2,!0);const C=B=>Jt(B,i,a),j=([B,$])=>Math.hypot(B-a[0],$-a[1]),P=(B,$,ie=600,ve=140+$)=>{if(j(B)<ve||j(B)>ie-$||na(e,B)||k(B,$))return;const[Q,U]=C(B);if(Math.abs(Q)<l/2+$+15&&Math.abs(U)<f/2+$+15)return;const E=o?.(Q,U)??0;if(Number.isFinite(E))return[Q,E,U]},A=new vn,I=[],R=[],G=[],Y=[],L=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(l/2,0,f/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let _=419;const V=()=>(_=_*16807%2147483647)/2147483647,K=Gl(r?.far),J=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],me=[3826754,4550988,3365435,4880208],he=()=>{const B=Math.floor(I.length/2)%2===1,$=B?me:J;return{isConifer:B,color:new Ee($[Math.floor(V()*$.length)]).multiplyScalar(.82+V()*.2)}},ue=h?w?880:245:w?3e3:680,Se=r?.far,Me=(B,$)=>!!(Se&&B>=Se.west&&B<=Se.east&&$>=Se.south&&$<=Se.north),ce=(B,$)=>{if(!o)return 0;const[ie,ve]=C([B,$]),Q=o(ie+12,ve),U=o(ie-12,ve),E=o(ie,ve+12),W=o(ie,ve-12);return[Q,U,E,W].every(Number.isFinite)?Math.hypot(Q-U,E-W)/24:0},Pe=(B,$)=>{if(!o)return 0;const[ie,ve]=C([B,$]),Q=o(ie,ve);return Number.isFinite(Q)?Q:0},se=(B,$)=>{const ie=ce(B,$)>=.12;return!!(Dt(e.coverGrid,B,$)>.5||K?.(B,$,ie)||Math.max(Math.abs(B),Math.abs($))<620&&v.some(ve=>He(ve,[B,$],!0)===0)||w&&!Me(B,$)&&ie&&Pe(B,$)>12&&Dt(e.coverGrid,B,$,"field")<.3)},H=w?24:9;function F(B,$=600,ie=!1){if(L.length>=ue)return;const ve=$>600&&j(B)>480,Q=ie?1.38+.55*V():(ve?2.75:2.15)+V()*(ve?2.45:2.1),U=P(B,Q,$);if(!U||S(B,Q)||L.some(re=>(B[0]-re[0])**2+(B[1]-re[1])**2<($>600?H:9)))return;L.push(B);const{isConifer:E,color:W}=he(),[T,ee,N]=U,ne=Q*(E?2.8+V()*1.35:2.3+V()*1.35),pe=V()*Math.PI*2;I.push([T,ee+ne*.5,N,Q*(E?1.82:2.12),ne,1,pe,W]),$<=600&&R.push([T,ee+ne*.17-.3,N,.2,ne*.35+.6,.2,pe,4932411])}if(M&&(K||e.coverGrid?.length||g.length)){const B=h?84:160,$=Math.floor(ue*.8);for(let ie=0;ie<B&&L.length<$;ie++){const ve=ie*(h?31:61)%B*2*Math.PI/B,Q=Math.cos(ve),U=Math.sin(ve);let E=-1/0,W;const T=[];for(let N=180;N<1740;N+=h?60:32){const ne=[a[0]+N*Q,a[1]+N*U];if(!se(...ne))continue;const pe=P(ne,6,1800);if(!pe)continue;const re=(pe[1]+10)/N;re>E&&(E=re,W=ne),w&&N<1580&&pe[1]>8&&T.length<11&&ce(...ne)>=.105&&T.push(ne)}const ee=W?[W,...T]:T;for(const N of ee){const ne=N===W?h?3:4:h?1:2;for(let pe=0;pe<ne&&L.length<$;pe++){const re=(pe-(ne-1)/2)*8,ae=V()*10-5,ye=[N[0]-U*re+Q*ae,N[1]+Q*re+U*ae];if(!se(...ye)||S(ye,6))continue;const Ae=P(ye,6,1800);if(!Ae)continue;const{isConifer:je,color:fe}=he(),[Ue,Ve,We]=Ae,Oe=11.5+V()*10;I.push([Ue,Ve+Oe*.45,We,(je?7.8:9.4)+V()*2.8,Oe,1,0,fe]),L.push(ye)}}}}const oe=L.length,ke={left:640},O=Lo(p).map(B=>As(B,null,ke));if(v.length||e.coverGrid?.length||K){const B=Math.min(ue,L.length+(h?32:96)),$=(Q,U)=>Dt(e.coverGrid,Q,U)>.5||v.some(E=>He(E,[Q,U],!0)===0)||K?.(Q,U,!1),ie=[];for(const Q of O){if(Q.bridge||Q.tunnel||Q.ramp||Q.motorroad||!(Q.width>=2&&Q.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(Q.roadClass))continue;let U=6;for(let E=1;E<Q.points.length;E++){const[W,T]=Q.points[E-1],ee=Q.points[E][0]-W,N=Q.points[E][1]-T,ne=Math.hypot(ee,N);if(ne>0&&ne<2e3){for(;U<ne;U+=11)for(const pe of[-1,1]){const re=pe*(Q.width/2+5.7),ae=[W+(U*ee-re*N)/ne,T+(U*N+re*ee)/ne],ye=j(ae);ye>142&&ye<480&&ie.push({p:ae,dist:ye,ux:ee/ne,uy:N/ne})}U-=ne}}}let ve=0;for(const{p:Q,ux:U,uy:E}of ie.sort((W,T)=>W.dist-T.dist)){if(L.length>=B||++ve>1200)break;const[W,T]=Q;$(W,T)&&$(W-2*U,T-2*E)&&$(W+2*U,T+2*E)&&F(Q,600,!0)}}const be=w?3800:2300;if(K||v.length||e.coverGrid?.length)for(let B=0;B<be&&L.length<ue;B++){const $=B*2.39996323,ie=145+450*V(),ve=a[0]+ie*Math.cos($),Q=a[1]+ie*Math.sin($);if(!se(ve,Q))continue;const U=3+Math.floor((w?9:7)*V());for(let E=0;E<U;E++){const W=ve+V()*34-17,T=Q+V()*24-12;se(W,T)&&F([W,T])}}if(w)for(let B=0;B<5400&&L.length<ue;B++){const $=(B+317)*2.39996323,ie=220+1360*Math.sqrt(V()),ve=a[0]+ie*Math.cos($),Q=a[1]+ie*Math.sin($);if(ce(ve,Q)<.1||Pe(ve,Q)<=8||!se(ve,Q))continue;const U=2+Math.floor(4*V());for(let E=0;E<U&&L.length<ue;E++){const W=ve+V()*36-18,T=Q+V()*36-18;ce(W,T)>=.095&&se(W,T)&&F([W,T],1650)}}const xe=So(a,601);L.forEach((B,$)=>{j(B)<=606&&xe.add({points:[B,B]},I[$][3]/2,!0)});const Ce=(B,$)=>{if(xe.blocked(B,$))return;const ie=P(B,$,600,0);return ie&&{y:ie[1]}};for(const B of O){if(Y.length>=(h?28:70))break;const $=B.width||5;if(B.bridge||B.tunnel||B.ramp||B.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(B.roadClass)||$<2||$>17||!B.points?.length)continue;let ie=hs,ve=0,Q;for(let U=1;U<B.points.length;U++){const[E,W]=B.points[U-1],T=B.points[U][0]-E,ee=B.points[U][1]-W,N=Math.hypot(T,ee);if(N>0&&N<3e3){for(;ie<N&&!(Y.length>=(h?28:70));ie+=Ft,ve+=Ft){const ne=ps($),pe=[E+(ie*T-ne*ee)/N,W+(ie*ee+ne*T)/N];if(j(pe)+fn<=Jn){const We=t.find(Xe=>Xe.sign===1&&Xe.width===$&&Xe.roadClass===B.roadClass&&Math.hypot(Xe.en[0]-pe[0],Xe.en[1]-pe[1])<.01);if(!We){Q=null;continue}const Oe={...We,station:ve,near:!0};Q&&!Q.near&&Io(Q,Oe,Ce,R,4),Q=Oe;continue}const re=P(pe,fn,600,0);if(!re||Y.some(We=>Math.hypot(We[0]-pe[0],We[1]-pe[1])<28))continue;Y.push(pe);const[ae,ye,Ae]=re,je=10.9+.9*Math.sin(pe[0]+pe[1]),fe=Math.PI/2-Math.atan2(ee,T)-i*Math.PI/180;G.push([ae,ye+je*.5-.35,Ae,.34,je+.7,.34,fe,7960171]),R.push([ae,ye+je-.6,Ae,2.3,.22,.22,fe,5262920]);const Ue=[-.91,-.49,.49,.91].map(We=>[ae+Math.cos(fe)*We,ye+je-.37,Ae-Math.sin(fe)*We,.13,.24,.13,0,7831413]);R.push(...Ue);const Ve={station:ve,angle:fe,sign:1,en:pe,top:ye+je-.25,studs:Ue};Io(Q,Ve,Ce,R,4),Q=Ve}ie-=N}}}function q(B,$){B.name=$,B.userData.siteBackdrop=B.userData.__noGtao=!0,B.onBeforeRender=(ie,ve,Q)=>{B.geometry.setDrawRange(0,Q.matrixWorld.elements[13]>=56?0:1/0)},A.add(B)}function te(B,$,ie,ve=Yo(16777215)){const Q=new cn($,ve,B.length),U=new ta,E=new Ee;B.forEach(([W,T,ee,N,ne,pe,re,ae],ye)=>{U.position.set(W,T,ee),U.scale.set(N,ne,pe),B[ye][9]?U.quaternion.copy(B[ye][9]):U.rotation.set(0,re,0),U.updateMatrix(),Q.setMatrixAt(ye,U.matrix),Q.setColorAt(ye,E.set(ae))}),q(Q,ie)}const X={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};I.length&&te(I,new hn,"원경 수관",Hl(M?X[u]??X.clear:0)),G.length&&te(G,new Fo(.5,.5,1,16),"원경 전주 몸통"),R.length&&te(R,new Do,"원경 줄기와 전주");const le=new Set([...e.buildings||[],...e.extra||[],...o?.connected?e.distantBuildings||[]:[]]),de=[];for(const B of b){if(de.length>(h?3500:9600))break;if(le.has(B)||!(B.height>0&&B.height<=650)||!B.points?.length||B.points.some(U=>j(U)<140||j(U)>600))continue;const $=zt(B,C,96);if(!$)continue;const ie=$.rings.flat(),ve=ie.map(([U,E])=>o?.(U,E)??0),Q=ve.reduce((U,E)=>U+E,0)/ve.length+Number(B.height);if(!(!Number.isFinite(Q)||Math.max(...ve)>=Q)){for(const U of $.faces)for(const E of U)de.push(ie[E][0],Q,ie[E][1]);for(const U of $.rings)for(let E=0;E<U.length;E++){const[W,T]=U[E],[ee,N]=U.at(E-1),ne=Math.min(o?.(W,T)??0,o?.(ee,N)??0)-.5;de.push(W,ne,T,W,Q,T,ee,Q,N,W,ne,T,ee,Q,N,ee,ne,N)}le.add(B)}}if(de.length){const B=new wt;B.setAttribute("position",new Ke(de,3)),B.computeVertexNormals(),q(new dt(B,Yo(10328718,en)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:L.length,poles:Y.length,ridgeTrees:oe},{group:A,dispose(){A.removeFromParent();for(const B of A.children)B.dispose?.(),B.geometry.dispose(),B.material.dispose();A.clear()}}):null}function Xl(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let l,f;const r={minimum:-1/0,ground:0};return(n,c)=>{if(n===l&&c===f||(l=n,f=c,r.minimum=-1/0,r.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(c)))return r;const u=n<0?-1:1,d=c<0?-1:1;let h=o-(n<0?1:0),m=i-(c<0?1:0),p=0;function g(y,v){r.minimum=Math.max(r.minimum,(v-.2)/y+1.7),y===1&&(r.ground=v)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const y=n===0?1/0:e[n>0?h+1:h]/n,v=c===0?1/0:t[c>0?m+1:m]/c,b=Math.min(y,v,1),M=e[h+1]-e[h],w=t[m+1]-t[m],z=h*a+m,k=s.getZ(z),x=s.getZ(z+a+1),S=n/M-c/w;if(S!==0){const A=(e[h]/M-t[m]/w)/S;A>p&&A<b&&g(A,k+(x-k)*(n*A-e[h])/M)}const C=(n*b-e[h])/M,j=(c*b-t[m])/w,P=s.getZ(z+(C>j?a:1));if(g(b,k*(1-Math.max(C,j))+P*Math.abs(C-j)+x*Math.min(C,j)),b===1)break;y<=v&&(h+=u),v<=y&&(m+=d),p=b}return r}}const qe=16,zn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Yl({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:l=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const r=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&!w.channel&&w.points?.length>2).map(w=>{let z=1/0,k=1/0,x=-1/0,S=-1/0;for(const[C,j]of w.points)z=Math.min(z,C),x=Math.max(x,C),S=Math.max(S,j),k=Math.min(k,j);return{a:w,l:z-44,b:k-44,r:x+44,t:S+44}}),n=t*Math.PI/180,c=Math.cos(n),u=Math.sin(n),d=l?pn/qe:16,h=2*d+1,m=new Float32Array(h*h),p=l?Da(e.coast,s,t,qe):null,g=l&&e.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,y=Da(g,s,t,qe);let v=0;function b(w,z){const k=Math.hypot(w,z);if(k>=2064||p?.(w,z))return 0;const x=s[0]-w*c-z*u,S=s[1]+w*u-z*c,C=Math.max(Math.abs(w)-o/2,Math.abs(z)-i/2);let j=zn((C-qe)/32);if(l&&(j*=zn((2064-k)/220)),y?.(w,z)&&(j*=.12),l||(j*=zn((243-k)/55)*zn((224-Math.max(Math.abs(x),Math.abs(S)))/45)),!j)return 0;for(const{a:G,l:Y,b:L,r:_,t:V}of r){if(x<Y||x>_||S<L||S>V)continue;const K=Math.sqrt(He(G,[x,S],!0));if(j=Math.min(j,zn((K-23)/21)),j===0)break}if(!j)return 0;const P=k>2e3?2e3/k:1,A=s[0]+(x-s[0])*P,I=s[1]+(S-s[1])*P,R=e.edgeWeight?.(A,I)??1;return R?((e.surfaceElevation??e.elevation)(A,I)-f)*R*j:0}for(let w=-d;w<=d;w++)for(let z=-d;z<=d;z++){const k=b(w*qe,z*qe);if(!Number.isFinite(k))return null;m[(w+d)*h+z+d]=k,v=Math.max(v,Math.abs(k))}if(!l&&v<.25)return null;function M(w,z){if(l&&Math.max(Math.abs(w),Math.abs(z))>=pn){const I=b(w,z);return Number.isFinite(I)?I:0}const k=w/qe+d,x=z/qe+d,S=Math.floor(k),C=Math.floor(x);if(S<0||S>=h-1||C<0||C>=h-1)return 0;const j=k-S,P=x-C,A=S*h+C;return(1-Math.max(j,P))*m[A]+Math.min(j,P)*m[A+h+1]+(j>P?(j-P)*m[A+h]:(P-j)*m[A+1])}return l&&(M.connected=!0),M}function Fa(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=pn&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let l=0;l<3;l++){const f=l===0?t:l===1?s:t-s,r=l===0?o:l===1?i:o-i,n=Math.max(f,r);for(let c=(Math.floor(Math.min(f,r)/qe)+1)*qe;c<n;c+=qe){const u=(c-f)/(r-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function no(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([r])=>r!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=r=>s.flatMap(([,n])=>Array.from(n.array.subarray(r*n.itemSize,(r+1)*n.itemSize))),l=r=>{let n=0;for(let c=0;c<s.length;c++){const u=s[c][1].itemSize;for(let d=0;d<u;d++,n++)o[c].push(n===1?r[n]+t(r[0],r[2]):r[n])}};function f(r,n){if(n===3){for(let v=2;v<r.length;v++)l(r[0]),l(r[v-1]),l(r[v]);return}const c=v=>n===0?v[0]:n===1?v[2]:v[0]-v[2];let u=1/0,d=-1/0;for(const v of r)u=Math.min(u,c(v)),d=Math.max(d,c(v));const h=Math.round((u+d)/(2*qe))*qe;if(h<=u+1e-5||h>=d-1e-5)return f(r,n+1);const m=[],p=[];let g=r.at(-1),y=c(g)-h;for(const v of r){const b=c(v)-h;if(y*b<0){const M=y/(y-b),w=g.map((z,k)=>z+(v[k]-z)*M);m.push(w),p.push(w)}b<=0&&m.push(v),b>=0&&p.push(v),g=v,y=b}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let r=0;r<i.count;r+=3)f([a(r),a(r+1),a(r+2)],0);s.forEach(([r,n],c)=>e.setAttribute(r,new gn(new n.array.constructor(o[c]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Kl(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const l=3*s[a],f=3*s[a+1],r=3*s[a+2],n=t[r]-t[f],c=t[r+1]-t[f+1],u=t[r+2]-t[f+2],d=t[l]-t[f],h=t[l+1]-t[f+1],m=t[l+2]-t[f+2],p=c*m-u*h,g=u*d-n*m,y=n*h-c*d;for(let v=a;v<a+3;v++){const b=3*s[v];o[b]+=p,o[b+1]+=g,o[b+2]+=y}}for(let a=0;a<o.length;a+=3){const l=o[a],f=o[a+1],r=o[a+2],n=1/(Math.sqrt(l*l+f*f+r*r)||1);o[a]=l*n,o[a+1]=f*n,o[a+2]=r*n}const i=new gn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function sa(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,l=t.connected?pn/qe:16,f=y=>{if(t.connected)return Is(o?Math.max(y/2,2112):y/2,qe);const v=[-y/2];for(let b=-l;b<=l;b++)Math.abs(b*qe)<y/2&&v.push(b*qe);return v.push(y/2),v},r=f(i),n=f(a),c=[],u=[],d=[],h=n.length;function m(y,v){const b=s?y:-y,M=-v,w=c.length/3;return c.push(b,M,t(y,v)),u.push(b/i+.5,M/a+.5),w}for(const y of r)for(const v of n)m(y,v);function p(y,v,b){s?d.push(y,b,v):d.push(y,v,b)}for(let y=0;y<r.length-1;y++)for(let v=0;v<h-1;v++){const b=y*h+v,M=b+h,w=b+h+1,z=b+1,k=r[y],x=n[v],S=r[y+1],C=n[v+1];if(S-k===qe&&C-x===qe||Math.max(Math.abs(k),Math.abs(x),Math.abs(S),Math.abs(C))>l*qe){p(b,M,w),p(b,w,z);continue}const j=qe*(Math.floor(k/qe)-Math.floor(x/qe));if(k-C>=j||S-x<=j){p(b,M,w),p(b,w,z);continue}const P=[[b,k,x],[M,S,x],[w,S,C],[z,k,C]],A=[],I=[];for(let R=0;R<4;R++){const[G,Y,L]=P[R],[,_,V]=P[(R+1)%4],K=Y-L-j,J=_-V-j;if(K>=0&&A.push(G),K<=0&&I.push(G),K*J<0){const me=m(Y+(_-Y)*K/(K-J),L+(V-L)*K/(K-J));A.push(me),I.push(me)}}for(const R of[A,I])for(let G=2;G<R.length;G++)p(R[0],R[G-1],R[G])}const g=new wt;return g.setAttribute("position",new Ke(c,3)),g.setAttribute("uv",new Ke(u,2)),g.setIndex(d),Kl(g),g.parameters={...e.parameters},o&&!s&&(g.orbitSurface=Xl(r,n,g.attributes.position)),g}function $l(e,t,s){if(!t)return;const o=new Map;function i(l){if(!l?.isMesh||l.geometry.type!=="PlaneGeometry"||l.rotation.x!==-Math.PI/2||!l.userData.reviewGround&&!l.material.isShadowMaterial&&l.name!=="site-weather-ground"&&!(l.userData.siteBackdrop&&l.position.y===.025))return;const f=l.geometry,r=sa(f,t,!1,!!l.userData.reviewGround);let n;t.connected&&l.userData.reviewGround&&s?.grain&&l.material?.isMeshBasicMaterial&&(Vl(r,s),n=Ol(l,{...s,geometry:r})),o.set(l,{original:f,placed:r,reset:n}),l.geometry=r}const a=l=>i(l.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[l,{original:f,placed:r,reset:n}]of o)n?.(),l.geometry===r&&(l.geometry=f),r.dispose();o.clear()}}function Ia(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,l,f=!1)=>{const r=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-l)/(e.north-e.south));if(!(r>=0&&n>=0&&r<t&&n<t))return null;const c=4*(r+n*t),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const An=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),zo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(An),Xt=Jn;function Zl({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:l,atlas:f,renderer:r,season:n,layout:c,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&l>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Xs(m),g=r?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const y=p===2||g<2048,v=y?6:12,b=y?28:64,M=U=>Jt(U,o,i),w=s||c?.level||(()=>0),z=e.full||e,k=(e.roads||[]).filter(An),{visual:x}=Oo({...e,roads:k,full:e.full&&{...z,roads:z.roads||k}}),S=Ss(x,M,a,l,i),C=zo(z.buildings,e.buildings,e.extra),j=zo(z.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(An),A=[...j.filter(U=>U.kind==="wood"),...P],I=j.filter(U=>U.kind==="field"),R=(U,E)=>{if(!s&&!c?.level)return 0;const W=w(U+4,E),T=w(U-4,E),ee=w(U,E+4),N=w(U,E-4);return[W,T,ee,N].every(Number.isFinite)?Math.hypot(W-T,ee-N)/8:0};let G=P.length>0;if(!G&&(s||c?.level))for(let U=0;U<16;U++){const E=U*Math.PI/8;if(R(85*Math.cos(E),85*Math.sin(E))>=.14){G=!0;break}}const Y=y?G?108:38:G||A.length?320:180,L=[],_=[],V=[],K=[],J=[];function me(U,E=0,W=!0,T=!1){let ee=1/0,N=-1/0,ne=1/0,pe=-1/0;for(const[ye,Ae]of U.points)ee=Math.min(ee,ye),N=Math.max(N,ye),ne=Math.min(ne,Ae),pe=Math.max(pe,Ae);const[re,ae]=i;re<ee-Xt-E||re>N+Xt+E||ae<ne-Xt-E||ae>pe+Xt+E||L.push({row:U,l:ee-E,r:N+E,b:ne-E,t:pe+E,pad:E,closed:W,fence:T})}for(const U of[...C,...(e.distantBuildings||[]).filter(An)])me(U,.45);for(const U of[...j,...(t?.coast||[]).filter(An)])(!U.kind||U.ocean||["water","beach"].includes(U.kind))&&me(U,1);for(const U of zo(z.roads,x.roads,e.distantRoads))me(U,(U.width||5)/2+.45,!1);for(const U of S)me({points:[U.a,U.b]},U.width/2+.22,!1,U.kind==="fence");for(const U of e.gates||[])me({points:[U]},2.5,!1);for(const U of e.gaps||[])me({points:[[U.west,U.north],[U.east,U.north],[U.east,U.south],[U.west,U.south]]});c?.group?.traverse?.(U=>{for(const E of U.userData.treeShadows||[])_.push(E)});function he(U,E,W=!1,T=!1,ee=null){const[N,ne]=U,[pe,re]=M(U);if(Math.hypot(pe,re)+E>Xt||Math.max(Math.abs(N),Math.abs(ne))+E>yt||Math.abs(pe)<a/2+15+E&&Math.abs(re)<l/2+15+E)return;for(const fe of L){if(N+E<fe.l||N-E>fe.r||ne+E<fe.b||ne-E>fe.t||W&&fe.fence)continue;if((fe.row.points.length===1?(N-fe.row.points[0][0])**2+(ne-fe.row.points[0][1])**2:He(fe.row,U,fe.closed))<=(fe.pad+E)**2)return}const ae=T?.68:1;if(_.some(fe=>fe!==ee&&(fe.x-pe)**2+(fe.z-re)**2<((fe.r+E)*ae+(T?0:.28))**2))return;const ye=w(pe,re);if(!Number.isFinite(ye))return;const Ae=T?1.35:.65,je=T?.35:.1;for(const[fe,Ue]of[[E,0],[0,E],[-E,0],[0,-E]]){const Ve=w(pe+fe,re+Ue);if(!Number.isFinite(Ve)||Math.abs(Ve-ye)>E*Ae+je)return}return{x:pe,y:ye,z:re,r:E}}let ue=0;const Se=S.filter(U=>U.kind==="fence").sort((U,E)=>{const W=((U.a[0]+U.b[0])*.5-i[0])**2+((U.a[1]+U.b[1])*.5-i[1])**2,T=((E.a[0]+E.b[0])*.5-i[0])**2+((E.a[1]+E.b[1])*.5-i[1])**2;return W-T}),Me=y?2.4:2;for(const U of Se){if(ue>=b)break;const[E,W]=U.a,T=U.b[0]-E,ee=U.b[1]-W,N=Math.hypot(T,ee),ne=Math.max(1,Math.ceil(N/Me)),pe=U.height??1.4,re=U.agri?.075:.095,ae=U.agri?4020292:5988711,ye=U.agri?6060131:9212568;for(let Ae=0;Ae<=ne&&ue<b;Ae++){const je=he([E+T*Ae/ne,W+ee*Ae/ne],.12,!0);if(!je)continue;const{x:fe,y:Ue,z:Ve}=je;_.push(je),ue++,K.push([fe,Ue+pe*.5-.11,Ve,re,pe+.22,re,0,ae],[fe,Ue+pe+.02,Ve,re*1.34,.06,re*1.34,0,ye])}}const ce=(U,E)=>U[0]-E[0]||U[1]-E[1],Pe=Lo(k);let se=Pe;Pe.length===k.length?x.roads!==k&&(se=Lo(x.roads)):Pe.some(U=>U.points.length>2)&&(se=Oo({roads:Pe}).visual.roads);const H=[],F=[];for(const U of se){if(U.bridge||U.tunnel||U.ramp||U.motorroad||!["minor","service","tertiary","secondary"].includes(U.roadClass)||!(U.width>=2&&U.width<=14)||V.length>=v)continue;let E=hs,W=0,T;const ee=U.points.reduce((N,ne,pe,re)=>pe?N+Math.hypot(ne[0]-re[pe-1][0],ne[1]-re[pe-1][1]):0,0);for(let N=1;N<U.points.length&&V.length<v;N++){const[ne,pe]=U.points[N-1],re=U.points[N][0]-ne,ae=U.points[N][1]-pe,ye=Math.hypot(re,ae);if(ye>0&&ye<2e3){for(;E<ye&&V.length<v;E+=Ft)if(!(W+E<4||ee-W-E<4)&&!(E<4&&N>1&&!Eo(U.points[N-2],U.points[N-1],U.points[N]))&&!(ye-E<4&&N+1<U.points.length&&!Eo(U.points[N-1],U.points[N],U.points[N+1])))for(const Ae of[1,-1]){const je=Ae*ps(U.width),fe=[ne+(E*re-je*ae)/ye,pe+(E*ae+je*re)/ye];if(Ae===1&&Math.hypot(fe[0]-i[0],fe[1]-i[1])+fn>Xt)break;const Ue=he(fe,fn);if(!Ue||V.some(ot=>Math.hypot(ot.x-Ue.x,ot.z-Ue.z)<23))continue;const{x:Ve,y:We,z:Oe}=Ue,Xe=8.65+.36*Math.sin(Ve+Oe),Je=-Math.atan2(ae,re)-o*Math.PI/180+Math.PI/2;V.push(Ue),K.push([Ve,We+Xe/2-.3,Oe,.21,Xe+.6,.21,0,10328462,!0],[Ve,We+Xe-.43,Oe,2.15,.13,.13,Je,7169886]);for(const ot of[-.91,-.49,.49,.91])K.push([Ve+Math.cos(Je)*ot,We+Xe-.25,Oe-Math.sin(Je)*ot,.11,.24,.11,0,7831413]);const Ye={pos:Ue,en:fe,sign:Ae,angle:Je,width:U.width,roadClass:U.roadClass,station:W+E,top:We+Xe-.13,studs:K.slice(-4)};if(Io(T,Ye,(ot,Lt)=>he(ot,Lt,!1,!1,T.pos),K)&&H.push({points:[T.en,fe],bottom:Math.min(T.top,Ye.top)-.62}),T=Ye,F.push(Ye),Ae===1&&Math.hypot(Ve,Oe)>Jn-Ft-fn)for(const ot of[-Ft,Ft]){if(Ye.station+ot<0||Ye.station+ot>ee)continue;const Lt=[fe[0]+ot*re/ye,fe[1]+ot*ae/ye],[_t,Ct]=M(Lt);if(Math.hypot(_t,Ct)+fn<=Jn)continue;const Z=w(_t,Ct);Number.isFinite(Z)&&H.push({points:[fe,Lt],bottom:Math.min(Ye.top,Z+9.75)-.62})}_.push(Ue);break}W+=ye,E-=ye}}}const oe=Ia(f?.near),ke=Ia(f?.far),O=(U,E,W=!1)=>oe?.(U,E,W)??ke?.(U,E,W),be=(U,E)=>U.some(W=>He(W,E,!0)===0);let xe=13791;const Ce=()=>(xe=xe*16807%2147483647)/2147483647;function q(U,E,W=!1){if(Dt(e.coverGrid,...U,"field")>.4||I.some(ee=>He(ee,U,!0)<=E*E))return;const T=he(U,E,!1,W);if(T){for(const ee of H)if(He(ee,U,!1)<(E+1.1)**2&&(T.cap=Math.min(T.cap??1/0,ee.bottom-T.y-1.85),T.cap<2))return;return T}}function te(U,E=!1){_.push(U);const{x:W,y:T,z:ee,r:N}=U,ne=E?.58+N*(.64+.46*Ce()):.48+N*(.55+.5*Ce()),pe=E?N*(.76+.22*Ce()):N*(.72+.28*Ce());J.push([W,T-.15,ee,N,ne,pe,Ce()*6.283,new Ee(.72+.24*Ce(),.75+.22*Ce(),.7+.22*Ce()),E?1:0,null,U.cap])}const X=[];for(const U of se){if(U.bridge||U.tunnel||U.ramp||U.motorroad||!(U.width>=2&&U.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(U.roadClass))continue;const E=[];let W=6;for(let T=1;T<U.points.length;T++){const[ee,N]=U.points[T-1],ne=U.points[T][0]-ee,pe=U.points[T][1]-N,re=Math.hypot(ne,pe);if(re>0&&re<2e3){for(;W<re;W+=11){const ae=W;for(const ye of[-1,1]){const Ae=ye*(U.width/2+3.1),je=[ee+(ae*ne-Ae*pe)/re,N+(ae*pe+Ae*ne)/re],fe=Math.hypot(je[0]-i[0],je[1]-i[1]);fe<Xt&&E.push({p:je,dist:fe})}}W-=re}}E.sort((T,ee)=>T.dist-ee.dist||ce(T.p,ee.p)),E.forEach((T,ee)=>X.push({...T,rank:ee}))}for(const{p:U}of X.sort((E,W)=>E.rank-W.rank||E.dist-W.dist||ce(E.p,W.p))){if(J.length>=(y?16:32))break;if(be(I,U))continue;const E=q(U,1.32+Ce()*1.15);!E||J.some(([W,,T])=>Math.hypot(E.x-W,E.z-T)<8)||te(E,J.length%4===1)}const le=J.length,de=y?G?920:380:G||A.length?2600:1100;if(oe||ke||A.length||e.coverGrid?.length||G)for(let U=0;U<de&&J.length<Y;U++){const E=U*2.399963,W=16+116*Math.sqrt(Ce()),T=i[0]+W*Math.cos(E),ee=i[1]+W*Math.sin(E),N=[T,ee],[ne,pe]=M(N),re=R(ne,pe)>=.15,ae=Dt(e.coverGrid,T,ee)>=.52||be(A,N);if(!ae){if(re&&!oe&&!ke){if(C.some(Ae=>He(Ae,N,!0)<225))continue}else if(!O(T,ee,re)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Ae,je])=>O(T+Ae,ee+je,re)).length<(re?2:3))continue}const ye=q(N,1.25+2.35*Ce(),ae||re);ye&&te(ye,Ce()<(re||be(P,N)?.54:.44))}if(!J.length&&!K.length)return null;const B=new vn,$=new ta,ie=new Ee;B.name="근경 식생·도로변 시설",B.userData.siteBackdrop=!0,B.userData.counts={trees:J.length,roadside:le,poles:V.length,posts:ue},B.position.set(a/2,0,l/2),B.scale.x=-1;function ve(U,E,W,T){const ee=new cn(E,W,T.length);ee.name=U,ee.receiveShadow=!0,ee.userData.siteBackdrop=ee.userData.__noGtao=!0,T.forEach(([N,ne,pe,re,ae,ye,Ae,je],fe)=>{$.position.set(N,ne,pe),$.scale.set(re,ae,ye),T[fe][9]?$.quaternion.copy(T[fe][9]):$.rotation.set(0,Ae,0),$.updateMatrix(),ee.setMatrixAt(fe,$.matrix),ee.setColorAt(fe,ie.set(je))}),E.morphAttributes.position&&(T.forEach((N,ne)=>ee.setMorphAt(ne,{morphTargetInfluences:[N[8]?1:0]})),ee.morphTexture.needsUpdate=!0),B.add(ee)}K.length&&ve("도로변 전주·울타리 기둥",wr(K),new Zt,K);let Q;if(J.length){const U=Ds(B,null);B.userData.applySeason({season:n});const E=[],W=[J.filter(T=>!T[8]),J.filter(T=>T[8]===1)];(!W[0].length||!W[1].length)&&(W[0]=J.filter((T,ee)=>ee%2===0),W[1]=J.filter((T,ee)=>ee%2===1));for(let T=0;T<2&&T<J.length;T++){const ee=W[T];if(!ee.length)continue;const N=T===1,ne=Go();if(Ho(ne,0,0,N?.76:.68,N?47:89,0,!0,0,N),!N)for(let ae=1;ae<ne.pos.length;ae+=3)ne.pos[ae]*=1.31;for(let ae=0;ae<6;ae++){const ye=ae*2.4+T,Ae=N?.47-.047*ae:.43+.045*Math.sin(5*ae+T),je=N?.36+.24*ae:.69+.06*ae,fe=ne.pos.length;Ho(ne,0,0,Ae,21+ae*3,ye,!0,je,N);let Ue=0;for(let Oe=fe;Oe<ne.pos.length;Oe+=3)Ue=Math.max(Ue,ne.pos[Oe+1]-je);const Ve=N?1.4+.21*ae:1.95+.12*Math.sin(ae*3)+.045*ae,We=N?.49-.06*ae:.47+.045*Math.cos(ae*4);for(let Oe=fe;Oe<ne.pos.length;Oe+=3){const Xe=(ne.pos[Oe+1]-je)/Ue,Je=We*Math.min(1,Xe*1.8);ne.pos[Oe]+=Je*Math.cos(ye),ne.pos[Oe+1]=je+(Ve-je)*Xe,ne.pos[Oe+2]+=Je*Math.sin(ye)}}for(let ae=0;ae<ne.pos.length;ae+=3){const ye=ne.pos[ae+1],Ae=1/Math.max(1,Math.hypot(ne.pos[ae],ne.pos[ae+2]));if(ne.pos[ae]*=Ae,ne.pos[ae+2]*=Ae,ne.uv[ae+2]<0)continue;const je=1.48+1.15*Math.min(1,ye/2.5);for(let fe=0;fe<3;fe++)ne.rgb[ae+fe]*=je}let pe=0;for(let ae=1;ae<ne.pos.length;ae+=3)pe=Math.max(pe,ne.pos[ae]);for(const ae of ee)ae[10]&&(ae[4]=Math.min(ae[4],ae[10]/pe)),E.push({x:ae[0],z:ae[2],r:ae[3],h:pe*ae[4],evergreen:N});qo(B,"근경 수목",ne,U);const re=B.children.at(-1);B.remove(re),ve(re.name,re.geometry,re.material,ee)}if(delete B.userData.treeShadows,r?.domElement&&(Q=Bs([],E)),Q){if(s){const T=Q.mesh.geometry;Q.mesh.geometry=sa(T,s,!0),T.dispose()}Q.mesh.name="근경 수목 그림자",Q.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),B.add(Q.mesh)}}return{group:B,poleEnds:F,dispose(){B.removeFromParent(),Q&&(B.remove(Q.mesh),Q.dispose(),Q=null);for(const U of B.children)U.dispose(),U.geometry.dispose(),U.material.dispose();B.clear()}}}const Ko=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],jn=512,Co=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Jl=`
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
}`,Ql=`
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
}`,ec=`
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
}`;function Ea(e,t){const s=new ss(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=Et,o.magFilter=Et,o.wrapS=ca,o.wrapT=ca,o.generateMipmaps=!1;return s}function tc(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Ea(o,i),l=Ea(o,i),f=new wt;f.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));const r=new Zs(-1,1,1,-1,0,1),n=new Js,c=new dt(f,null);c.frustumCulled=!1,n.add(c);const u=new ho({glslVersion:po,vertexShader:Co,fragmentShader:Jl,uniforms:{nearMap:{value:t},texel:{value:new Wt(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new ho({glslVersion:po,vertexShader:Co,fragmentShader:Ql,uniforms:{featA:{value:l.textures[0]},featB:{value:l.textures[1]},stepUv:{value:new Wt(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new ho({glslVersion:po,vertexShader:Co,fragmentShader:ec,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Wt(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(l),e.render(n,r),c.material=d,e.setRenderTarget(a),e.render(n,r),c.material=h,e.setRenderTarget(l),e.render(n,r),h.uniforms.srcA.value=l.textures[0],h.uniforms.srcB.value=l.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,r)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,l.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const nc=`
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
};`;async function oc(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([nc],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,l)=>{const f=()=>{s?.removeEventListener("abort",r),i.terminate(),URL.revokeObjectURL(o)},r=()=>{f(),l(new DOMException("Aborted","AbortError"))};if(s?.aborted){r();return}s?.addEventListener("abort",r,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function ac(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const l=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const r=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!r.ok)throw new Error("material");const n=await createImageBitmap(await r.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");l.drawImage(n,0,0),i.set(l.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function sc(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=Ko.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await oc(i,jn,e)??await ac(i,jn,e),l=new Qs(a,jn,jn,Ko.length);return l.wrapS=l.wrapT=Pn,l.generateMipmaps=!0,l.minFilter=Qt,l.magFilter=Et,l.anisotropy=t,l.needsUpdate=!0,l}function ic(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:l}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Ze(...o.dir).normalize()}};let r=!1,n=!1,c=null;function u(h){n||!h?.near?.texture||(c?.dispose(),c=tc(e,h.near.texture),f.scanWeightA.value=c?.weightA??null,f.scanWeightB.value=c?.weightB??null,f.scanWeightsReady.value=c?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await sc(l,m);if(n||l.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${jn}x${Ko.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){r||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(r=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,c?.dispose(),c=null,f.scanWeightA.value=null,f.scanWeightB.value=null,r&&delete i.dataset.groundDetail}}}const La=`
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
`;async function rc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([Ys(()=>import("./HDRLoader-BgVb8PEj.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:l,height:f,type:r}=new s().parse(i);if(l!==1024||f!==512||a.length!==4*l*f)return null;const n=new mn(a,l,f,ei,r);return n.colorSpace=ti,n.wrapS=Pn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Qt,n.magFilter=Et,n.needsUpdate=!0,new Bn({side:is,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Ee},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function _a(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function lc({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(y=>y.isMesh&&y.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,l=null,f=null,r=null,n=null,c,u=!1;function d(){a++,l&&o.material===f&&(o.material=l),l=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!r){const y=n=new AbortController;c=setTimeout(()=>y.abort(),12e3),r=rc(y.signal).then(v=>v&&(u||y.signal.aborted)?(v.uniforms.skyHDR.value.dispose(),v.dispose(),null):f=v).catch(()=>null).finally(()=>clearTimeout(c))}return r}async function p(y,v=y){const b=l?.uniforms??o?.material?.uniforms,M=b?.night?.value||(b?.cover?.value??0)>.5;if(u||M||!o||i?.dataset?.aerial!=="active"||!_a(y,v))return d(),!1;const w=++a,z=o.material,k=f||await m();if(!k||u||w!==a||i.dataset.aerial!=="active"||o.material!==z||!_a(y,v))return!1;z!==k&&(l=z);const x=k.uniforms;return x.horizon.value.copy(l.uniforms?.horizon?.value??new Ee(12374749)),x.yaw.value=609.5/1024-Math.atan2(y.dir[2],y.dir[0])/(2*Math.PI),x.targetAlt.value=y.alt*Math.PI/180,o.material=k,s?.(),!0}function g(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(c),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=r=n=null)}return{show:p,pause:d,dispose:g}}const Va=[60,80],Yn=`smoothstep(${Va[0]}.,${Va[1]}.,length(blendView))`,Ao=new WeakMap;function Es(e){return Ao.has(e)||Ao.set(e,{value:0}),Ao.get(e)}function Na(e,t=0){Es(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function cc(e,t,s,o,i){const a=new Map;function l(r){const n=t?.__neoTexCache?.near,c=r?.material;if(!n||c?.map!==n||!c.isMeshBasicMaterial||!c.transparent||!r.userData.siteBackdrop||a.has(r))return;const u=c.clone(),d=r.geometry.parameters,h=r.position,m=({position:p})=>new Ze((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,g){c.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=Es(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Wt(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Yn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},r.material=u,a.set(r,()=>{r.material===u&&(r.material=c),u.dispose()})}for(const r of e.children)l(r);const f=r=>l(r.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const r of a.values())r();a.clear()}}const $o=Math.PI/180,fc=2*Math.PI*6378137,uc=Math.atan(Math.sinh(Math.PI))/$o,dc=19,hc=(e,t)=>(e%t+t)%t,Rt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function pc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function mc(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function Ls(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function gc(e,t){return Ls(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function _s(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function Ta(e,t,s,o,i){const{x:a,y:l,n:f,step:r}=pc(e,t),n=o/r,c=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(l-n)),h=Math.min(f,Math.ceil(l+n)),m=u-c,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const g=(b,M)=>mc(e,(b-a)*r,(l-M)*r),y=[];for(let b=d;b<h;b++)for(let M=c;M<u;M++){const w={z:t,x:hc(M,f),y:b},z=[g(M,b),g(M+1,b),g(M+1,b+1),g(M,b+1)];y.push(_s({tile:w,col:M-c,row:b-d,inner:s,outer:o,corners:z},w,[0,0,1]))}const v={z:t,columns:m,rows:p,metresPerTile:r,west:(c-a)*r,north:(l-d)*r,corners:[g(c,d),g(u,d),g(u,h),g(c,h)]};return{cells:y,bounds:v}}function vc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:l=16,maxTiles:f=74}=e||{},{longitude:r,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![r,n,o,i,a,...s].every(Number.isFinite)||Math.abs(r)>180||Math.abs(n)>uc||!(i>0&&a>i)||![16,17].includes(l)||!Number.isSafeInteger(f)||f<0)return Rt("invalid");const c=n*$o,u=o%360*$o,d=fc*Math.cos(c),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(r+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return Rt("extent");const m=Ta(h,dc,0,i,f);if(!m)return Rt("budget");const p=m.cells;for(let g=l;g>=16;g--){const y=Ta(h,g,i,a,f-p.length);if(!y)continue;const v=y.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:g,near:p,far:v,nearGrid:m.bounds,farGrid:y.bounds,tiles:[...p,...v].map(b=>b.tile)}}return Rt("budget")}function xc(e,t){if(e?.mode!=="aerial")return Rt(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return Rt("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const l=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Rt("missing");if(!Ls(l.tile,f.tile))return Rt("mismatch");const r=gc(l.tile,f.source);if(!r)return Rt("mismatch");i.push(_s(l,f.source,r))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function bc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function yc({z:e,x:t,y:s}){const o=bc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const sn=({z:e,x:t,y:s})=>[e,s,t].join("/"),Wa=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function co(e){try{e?.close()}catch{return!1}}async function wc(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const l=await i.blob();if(o.aborted||!(l?.size>=1024))return null;const f=await s(l,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(co(f),null):f}function Mc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function l(n){if(a){co(n);return}a=!0,clearTimeout(r),s.delete(f),o(n)}function f(){l(null),i.abort()}const r=setTimeout(f,t.timeoutMs);s.add(f),wc(e,t.fetchImpl,t.decode,i.signal).then(l,()=>l(null))})}function kc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let l=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return l?null:s.image},release(){l||(l=!0,--s.users===0&&(co(s.image),s.image=null))}}}function Sc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},l=new Set;let f=0;function r(){for(;f<i&&l.size;){const d=l.values().next().value;l.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function g(){l.delete(y),m(null)}function y(){h.delete(g),f++,d().then(m,p).finally(()=>{f--,r()})}l.add(y),h.add(g),r()})}async function c(d,{signal:h}={}){const m=Array.from(d,yc),p=new Set,g=new Map,y=()=>{for(const w of p)w();p.clear()};function v(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function b(w,z){if(!e||!t||h?.aborted)return null;let k;try{k=e({...w,path:sn(w)})}catch{return null}if(!k)return null;for(let x=0;x<z&&!h?.aborted;x++){const S=await Mc(k,a,p);if(S)return{image:S,users:0}}return null}async function M(w,z){const k=[];for(const C of w){const j=sn(C);g.has(j)||(g.set(j,null),k.push(C))}let x=0;async function S(){for(;x<k.length&&!h?.aborted;){const C=k[x++],j=await n(()=>b(C,z),p);g.set(sn(C),j)}}await Promise.all(Array.from({length:Math.min(i,k.length)},S)),v()}v(),h?.addEventListener("abort",y,{once:!0});try{await M(m,3);const w=m.filter(k=>k.z>0&&!g.get(sn(k)));w.length&&await M(w.map(Wa),1),v();const z=m.map(k=>{const x=g.get(sn(k))||!k.z?k:Wa(k),S=g.get(sn(x));return S?kc(k,x,S):null});return{tiles:z,release(){for(const k of z)k?.release()}}}finally{h?.removeEventListener("abort",y);for(const w of g.values())w&&!w.users&&co(w.image);g.clear()}}async function u(d,h){return(await c([d],h)).tiles[0]}return{loadTile:u,loadTiles:c}}const zc=Sc({urlFor:({path:e})=>Ci({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),rn=256;function In(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Cc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function Ac(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,l=1+4*o;for(let f=1;f<s-1;f++)for(let r=1;r<t-1;r++){const n=f*a+r*4;for(let c=0;c<3;c++){const u=n+c;e[u]=l*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Oa(e,t,s,o,[i,a],l,f=!1){const r=document.createElement("canvas");r.width=e.columns*rn,r.height=e.rows*rn;try{const n=r.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:g,sx:y,sy:v,sw:b,sh:M}=s[o+h];n.drawImage(g,y,v,b,M,m*rn,p*rn,rn,rn)}if(f){const h=n.getImageData(0,0,r.width,r.height);Ac(h.data,r.width,r.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const c=new ao(r);l.push(c),c.colorSpace=so,c.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:c,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw r.width=r.height=0,n}}async function jc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(In(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=vc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:l,dispose:f}=Cc(o);let r,n=!1;try{r=await zc.loadTiles(i.tiles,{signal:o}),In(o);const c=xc(i,r);if(c.mode!=="aerial")return null;const u=Oa(c.nearGrid,c.near,r.tiles,0,a,l,!0),d=Oa(c.farGrid,c.far,r.tiles,c.near.length,a,l);return In(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(c){if(In(o),c?.name==="AbortError")throw c;return null}finally{r?.release(),n||f()}}const Ga=3;function Uc({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Ga,outer:e+Ga,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Pc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const l=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(l?.width)||!Number.isInteger(l?.height)||l.width<1||l.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function Bc(e,{near:t,far:s}){const o=i=>new fa(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Wt(e.x,e.z)},blendGrid:{value:new fa(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Wt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function En(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Rc(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,l){if(e.onBeforeCompile.call(this,a,l),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+En(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?La:""}
   `+En(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Yn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+En(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Yn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?La:""}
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
  `+En(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Yn};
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
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(sampleBlend).rgb,fBlend);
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
  `)},o}function Dc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const l=Uc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Pc(o,l),r=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Ze(.49,.72,.49)}}:null,n={...Bc(l,f),...r,...i?.uniforms},c=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:y}of c)p.material===y&&(p===e&&(g.map=y.map),p.material=g),y.dispose()}}function m(p,g){const{material:y}=p;if(Array.isArray(y)||p.isInstancedMesh)throw Error("unsupported surface");const v=Rc(y,g,n);c.push({mesh:p,material:y,mat:v})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,g,y,...v){u?.call(this,p,g,y,...v),i.consider(y)}),{restore:h}}catch(p){throw h(),p}}function Fc(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let c=0;;c++){const u=o.getError();if(u===o.NO_ERROR)break;if(c>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new ss(2,2),a=e.getRenderTarget(),l=e.debug,f=l.onShaderError,r=l.checkShaderErrors;let n=!0;try{return l.onShaderError=()=>{n=!1},l.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),l.checkShaderErrors=r,l.onShaderError=f,i.dispose()}}function Ln(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function Ic(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const _n=new WeakMap;function Ec(e,t,s){let o=_n.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,l=setTimeout(()=>a.abort(),3e4),f=jc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(l));o={key:t,controller:a,pending:f},_n.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||_n.get(e)!==o||(_n.delete(e),o.controller.abort())}}}function Lc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},l,f){const r=o.domElement;let n,c,u,d,h,m=0;function p(M){!r?.dataset||r.dataset.aerial===M||(r.dataset.aerial=M,r.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function y(){++m,Na(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function v(){y(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const M=n;n=null,M&&queueMicrotask(M.release)}function b(M,w,z){const{pin:k,offset:x=[0,0],bearing:S=180,data:C}=M;if(!w||!C||!k||M.regional||!ga(globalThis.location)){v();return}if(u===M){p("fallback");return}u=null;const j=[k.latitude,k.longitude,...x].join("/"),P=++m;j!==n?.key&&(g(),n=Ec(r,j,{pin:k,offset:x,bearing:S})),p("loading"),n.pending.then(A=>{if(P===m){try{if(!A||!ga(globalThis.location)){u=M,g(),p("fallback");return}const I=o.capabilities.getMaxAnisotropy?.()||1;for(const L of[A.near?.texture,A.far?.texture])L&&L.anisotropy!==I&&(L.anisotropy=I,L.needsUpdate=!0);const R={w:i,d:a,bearing:S,offset:x,radius:Ic(C)},G=!M.day||M.day==="now"?Ln(S):M.sun;h?h.updateAtlas?.(A):h=ic(o,A,f,G?.dir?G:Ln(S)),G?.dir&&h.uniforms.scanLight.value.set(...G.dir).normalize(),c={layer:Dc({ground:l,group:w.group,options:R,atlas:A,detail:h,verify:()=>Fc(o,e,s)}),layout:w};try{c.nature=Zl({...M,w:i,d:a,level:w.level,atlas:A,renderer:o,sun:G,layout:w}),c.nature&&e.add(c.nature.group)}catch{c.nature?.dispose(),c.nature=null}try{const L=ql({...M,nearPoles:c.nature?.poleEnds,w:i,d:a,level:w.level,atlas:A,renderer:o,sun:G});L&&(L.group.name="site-horizon-belt",e.add(L.group),c.horizon=L)}catch{c.horizon=null}w.setAerial(!0,A),Na(e,R.radius),(!M.day||M.day==="now")&&z(Ln(S)),p("active"),d??=lc({skyScene:t,renderer:o,wake:f}),d.show(Ln(S),M).catch(()=>d?.pause())}catch{const I=!!c;v(),u=M,I&&z(M.sun),p("fallback")}f()}})}return{pause:y,show:b,dispose:v}}const Un={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Ha={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function _c(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const l=await a.blob();if(o.aborted)return;const f=await createImageBitmap(l,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const r=new si(f);r.flipY=!1,r.colorSpace=so,r.wrapS=Pn,r.needsUpdate=!0,i.texture=r}).catch(()=>{}),i}const jo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Vc(e){return()=>(e=e*16807%2147483647)/2147483647}function Nc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new mn(t,128,128,as);return s.wrapS=s.wrapT=Pn,s.generateMipmaps=!0,s.magFilter=Et,s.minFilter=Qt,s.needsUpdate=!0,s}const Vs=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Tc({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:l,horizon:f,lightDir:r,join:n}){return new Bn({side:is,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:l,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:r},sky:{value:s?new Ee(529970):new Ee(o.sky).lerp(l.value,e.clouds*.83)},autumn:{value:o===Un.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Vs}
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
      }`})}function Wc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=oi,a.blendSrcAlpha=ai,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(l,f){i.onBeforeCompile.call(this,l,f),l.uniforms.siteJoin=t,l.uniforms.siteGrain=s,l.uniforms.siteSnow={value:o},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Oc({w:e,d:t,h:s,size:o,weather:i,night:a,grain:l,haze:f,time:r}){const n=new dt(new hn(o*14,o*14),new Bn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:l,haze:f,time:r,height:{value:s},size:{value:o},halfSize:{value:new Wt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Vs}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Gc({size:e,w:t,d:s,h:o,weather:i,random:a,time:l,renderer:f,night:r}){const n=i==="snow",c=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*c*3);for(let g=0;g<u;g++){const y=g*c*3;d[y]=a()-.5,d[y+1]=a(),d[y+2]=a()-.5,n||d.copyWithin(y+3,y,y+3)}const h=new wt;h.setAttribute("position",new gn(d,3));const m=new Bn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:l,snow:{value:n},night:{value:r},size:{value:e},room:{value:new Ze(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new ii(h,m):new ri(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function Hc(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,l=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),r=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let c=-2;c<=2;c++)n*n+c*c>2||t.set([r,r,r,255],((f+n)*96+l+c)*4)}const s=new mn(t,96,96);return s.generateMipmaps=!0,s.magFilter=Et,s.minFilter=Qt,s.needsUpdate=!0,s}function qc({group:e,w:t,d:s,size:o,season:i,random:a,weather:l},f,r){const n=rs.clamp(o*.5,10,19)+6.5,c=i===Un.winter;for(const u of[-1,0,1]){const d=new vn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new cn(new Fo(.64,1,1,6),new Zt({color:6508610}),m*9),g=new cn(new Fo(1,1,.085,16),new Zt({color:l==="snow"?14213869:6577746}),m),y=new cn(new hn,new Zt({map:r,alphaTest:.43,side:en}),m*99),v=new cn(new hn(5,5),new Bn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);v.renderOrder=2,d.add(p,g,y,v);const b=new ta,M=new Ze(0,1,0),w=new Ee,z=(k,x,S,C)=>{const j=S.clone().sub(x);b.position.lerpVectors(x,S,.5),b.scale.set(C,j.length(),C),b.quaternion.setFromUnitVectors(M,j.normalize()),b.updateMatrix(),p.setMatrixAt(k,b.matrix)};for(let k=0;k<m;k++){const x=h*((k+.38+a()*.24)/m-.5),S=a()*3.1,C=3.9+a()*2.7,j=new Ze(x,0,S),P=i.leaves[(k+u+1)%i.leaves.length];b.position.set(x,.043,S),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),g.setMatrixAt(k,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),v.setMatrixAt(k,b.matrix),z(9*k,j,new Ze(x,C*.93,S),C*.018);for(let A=0;A<9;A++){const I=A*2.4+x,R=.45+A*.062,G=C*(c?(1-R)*.29:(1-R)*.41),Y=new Ze(x+G*Math.cos(I),C*R,S+G*Math.sin(I));A<8&&z(9*k+A+1,new Ze(x,C*(R-.21),S),Y,C*.006);for(let L=0;L<11;L++){b.position.copy(Y),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,L*1.76,a()-.5);const _=C*(.19+a()*.13)*(c?1.3-R*.84:1);b.scale.set(_,_*(c?.75:1),1),b.updateMatrix();const V=k*99+A*11+L;y.setMatrixAt(V,b.matrix),w.setHex(P).multiplyScalar(.69+a()*.46+R*.31),l==="snow"&&w.lerp(new Ee(15134450),L%3===0?.47:.12),y.setColorAt(V,w)}}}}}function Xc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:l,sun:f,sunRoof:r}){const n=e.userData.__neoBounds?.topH||l||4,c=Math.max(i,a,n,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),d=e.children.find(k=>k.userData.reviewGround),h=d?.material,m=e.children.find(k=>k.material?.isShadowMaterial)?.material,p={value:0};let g=null,y=0,v=null;function b(){v?.dispose(),v=null}function M(){if(!g)return;const{group:k,sky:x,original:S,lights:C,grain:j,foliage:P}=g;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),h&&h.color.copy(S.ground),m&&(m.opacity=S.shadow),o&&(o.toneMappingExposure=S.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:A,color:I,intensity:R}of C)A.color.copy(I),A.intensity=R;k.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),x?.dispose(),j.value.dispose(),P?.dispose(),g=null}function w(k){if(!g)return!1;const{animated:x,original:S,sky:C,sides:j}=g,P=v?.texture,A=P&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=P||S.sky.map,C.uniforms.withPhoto.value=!!S.sky.map,C.uniforms.strip.value=!!P),s){const I=s.position,R=I.x-i/2,G=I.z-a/2,Y=Math.hypot(R,I.y-n*.4,G);if(S.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(I.y)/(c*5.75))),o&&g.darkMap){const L=rs.smoothstep(Y/c,3,13);o.toneMappingExposure=S.exposure*(.235+.067*L)}e.fog.near=Math.max(c*.06,Y-c*.89),e.fog.far=e.fog.near+g.range*Math.max(c,g.minSpan);for(const{line:L,side:_}of j)L.visible=I.y>n+9||(_?_*R:G)<Math.hypot(R,G)*.25}if(x){const I=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(I-y)/1e3)),y=I}return x||!!A}function z(k){if(M(),!k){v&&queueMicrotask(()=>{g||b()});return}const{weather:x="clear",night:S=!1,mapped:C=!1}=k,j=Object.hasOwn(jo,x)?jo[x]:jo.clear,P=Object.hasOwn(Un,k.season)?Un[k.season]:Un.summer,A=Vc(32873),I=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,R={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},G=[f,r].filter(Boolean).map(se=>({light:se,color:se.color.clone(),intensity:se.intensity})),Y=f?f.position.clone().sub(f.target.position).normalize():new Ze(.5,.8,-.3).normalize(),L=new vn,_=[];L.name="site-atmosphere";const V={value:Nc(A)},K={value:new Ee(us(x,S))},J=K.value.clone();if(!C&&x!=="fog"){const se=S?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;J.lerp(new Ee(se),.89)}const me={value:0};!C&&x!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(R.resetPaving=Wc(d,me,V,x==="snow"));const he={size:c,w:i,d:a,h:n,season:P,profile:j,weather:x,night:S,mapped:C,group:L,renderer:o,random:A,time:p,grain:V,haze:K,horizon:J,lightDir:Y,join:me},ue=u?Tc(he):null,Se=ue&&!S&&!C&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Ha,k.season)?Ha[k.season]:null;(v?.url||null)!==Se&&(b(),Se&&(v=_c(Se,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const Me=C||Se?null:Hc(A),ce=k.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:R,group:L,sky:ue,mapped:C,darkMap:S&&C,grain:V,foliage:Me,lights:G,sides:_,join:me,range:j.range,animated:I,minSpan:x==="fog"?10:C?ce:17},u&&(u.material=ue),e.fog=new ni(J,0,c*j.range),o&&(o.toneMappingExposure=R.exposure*(S?.205:x==="rain"?.73:1)),g.relight=()=>{f&&Y.copy(f.position).sub(f.target.position).normalize();for(const{light:se}of G)se.intensity*=S?.52:j.sunlight,se.color.lerp(new Ee(S?9418736:P.sun),S?1:.55)},g.relight(),h&&d.material.color.multiply(new Ee(S?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),m&&(m.opacity*=S?.44:j.sunlight),Me&&qc(he,_,Me);const Pe=[];if(S){const se=Math.max(9,Math.min(35,c*.86)),H=new ua(16766639,se*se*3.42,se*3.6,2);H.position.set(i*.72,n*1.45,-se);const F=new ua(9812976,se*se*1.9,se*3.6,2);F.position.set(-se*1.1,n*1.55,a*.91),C&&(H.position.set(i*.76+se*.25,n*1.6,-se*.8),F.position.set(-se*.76,n*1.68,a+se*.63),H.intensity*=1.58,F.intensity*=2.12),Pe.push(H,F),L.add(H,F)}C&&(R.resetPaving=cc(e,o,x,S,Pe)),(x==="rain"||x==="snow")&&L.add(Oc(he)),(x==="rain"||x==="snow")&&L.add(Gc(he)),L.traverse(se=>{se.userData.siteBackdrop=!0,se.userData.__noGtao=!0}),e.add(L),y=performance.now(),w(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:w,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){M(),b()}}}function Yc([e,t,s,o],i,a,l){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),r=(f(e,t)+f(o,s))/2,n=Math.min(8,Math.max(1,Math.round(r/7))),c=Math.max(1,Math.round((f(e,o)+f(t,s))/3)),u=8,d=(m,p,g,y,v)=>[m[0]+g*(p[0]-m[0]),m[1]+y,m[2]+g*(p[2]-m[2]),v,g*n,-3,m[6]],h=[];for(let m=0;m<n;m++){const p=(m+.5)/n,g=d(e,t,p,0,0),y=d(o,s,p,0,c);let v,b;for(let M=0;M<=u;M++){const w=(m+M/u)/n,z=i*(1-(2*M/u-1)**2),k=d(e,t,w,z,0),x=d(o,s,w,z,c);M&&(a(v,k,x,b),h.push([v,g,k],[b,x,y])),v=k,b=x}}l(h)}function Kc(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),l=e[i],f=l[0]-a[0],r=l[1]-a[1],n=Math.hypot(f,r);if(n<3)continue;const c=-r/n,u=f/n,d=(a[0]+l[0])/2,h=(a[1]+l[1])/2,m=p=>{p<s&&(s=p,o={a,b:l,i,x:d,z:h,nx:c,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,g,y,v,b]of t){if(Math.abs(d-p)>80+Math.abs(y)||Math.abs(h-g)>80+Math.abs(v))continue;const M=Math.min(1,Math.max(0,((d-p)*y+(h-g)*v)*b)),w=p+M*y-d,z=g+M*v-h,k=Math.hypot(w,z),x=(c*w+u*z)/k;k<70&&x>.45&&m(k+14*(1-x)-Math.min(20,n)*.28)}}return o}function $c(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[l,f]=i[a-1],r=i[a][0]-l,n=i[a][1]-f,c=r*r+n*n;if(c>.01&&s.push([l,f,r,n,1/c]),s.length>=1200)return s}}return s}const at=[255,255,255],Vn=[32,34,39],qa=[102,46,145],Zc=[155,203,58],Yt=[11,66,130],Bt=[255,194,23],Jc=[0,109,86],Uo=[203,39,47],Qc=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,at,qa,1.05,[[0,.16,qa],[.84,.16,Zc]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],at,1.02,[[0,.1,Yt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,at,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Jc],[.67,.26,Uo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Vn,Bt,1,[[.89,.11,Bt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Bt,Yt,1.08,[[0,.15,Yt],[.85,.15,Yt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Uo,at,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Bt,at,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Yt,at,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Vn,Bt,1,[[.86,.14,Bt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],at,1,[[.88,.12,Uo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Vn,Bt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Vn,at,1.08,[[.93,.07,Bt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],at,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],at,1.12,[[0,.12,Bt]],"left"],["bank",/^신한은행/,[18,75,173],at,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],at,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],at,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,at,Yt,1,[[0,.085,Yt]],"center"]],Xa=e=>"rgb("+e.join(",")+")";function ef(e,t){for(const[s,o,i,a,l,f,r]of Qc){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const c=e.slice(n[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:n[0],branch:c,board:i,letter:a,height:l,stripes:f,layout:r}}}function tf(e,t,s,o){const{title:i,branch:a,board:l,letter:f,stripes:r,layout:n}=t,c=(p,g,y,v,b)=>{e.fillStyle=Xa(p),e.fillRect(g,y,v,b)};c(l,0,0,s,o);for(const[p,g,y]of r)c(y,0,o*p,s,o*g);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&c(at,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Xa(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function Ya(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function nf({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:l=0,owner:f,shops:r,project:n},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of r){const{name:p,kind:g,floor:y=1}=m;if(!Number.isInteger(y)||y<1||y>a||typeof p!="string"||!p.trim())continue;h.has(y)||h.set(y,new Map);let v=1/0;if(n&&m.point?.every(Number.isFinite)){const[b,M]=n(m.point);v=(b-e[0])*o-(M-e[1])*s}h.get(y).set(p,{name:p,kind:g,along:v})}for(const[m,p]of h){const g=m>1,y=.86*u/p.size;let v=0;const b=[...p.values()];n&&b.sort((M,w)=>M.along-w.along||M.name.localeCompare(w.name,"ko"));for(const{name:M,kind:w}of b){const z=g?null:ef(M,w),k=g?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),x=l+(g?(m-.46)*d:Math.min(d-.19-k/2,.81*d)),S=.07+.86*(v+++.5)/p.size;c.push({profile:z,owner:f,name:M,kind:w,glass:g,nx:s,nz:o,y:x,h:k,w:y*.96,x:e[0]+(t[0]-e[0])*S+s*.065,z:e[1]+(t[1]-e[1])*S+o*.065})}}}function of(e,{profile:t,name:s,kind:o,glass:i,w:a,h:l},f,r,n,c){if(e.save(),e.translate(f,r),e.scale(n/a,c/l),t){tf(e,t,a,l),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*l?l:0;i||(e.fillStyle=Ya(o),e.fillRect(0,0,a,l),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*l),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,l),e.font="bold "+.75*l+"px sans-serif",e.fillStyle=Ya(o),e.fillText("약",u/2,l/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*l+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=l*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,l/2,d)),e.fillText(s,h,l/2,d),e.restore()}const Nn=()=>{};function af(e,t){if(!globalThis.document||!t?.length)return Nn;const s=[];for(const b of t)b.shops?.length&&nf(b,s);if(!s.length)return Nn;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),l=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Nn;o.width=i*l,o.height=a*f;const r=o.getContext("2d");if(!r)return Nn;r.textAlign="center",r.textBaseline="middle";const n=[],c=[],u=[];s.forEach((b,M)=>{const{x:w,y:z,z:k,nx:x,nz:S,w:C,h:j}=b,P=M%i*l+3,A=Math.floor(M/i)*f+3;of(r,b,P,A,l-6,f-6);for(const[R,G]of[[0,0],[1,0],[1,1],[0,1]]){const Y=(R-.5)*C;n.push(w+S*Y,z+(G-.5)*j,k-x*Y),c.push((P+(e.scale.x<0?1-R:R)*(l-6))/o.width,1-(A+(1-G)*(f-6))/o.height)}const I=M*4;u.push(I,I+1,I+2,I,I+2,I+3)});const d=new wt;d.setAttribute("position",new Ke(n,3)),d.setAttribute("uv",new Ke(c,2)),d.setIndex(u);const h=new ao(o);h.colorSpace=so,h.anisotropy=4;const m=new Qo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new dt(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function y(){if(g)return;let b=0;const M=d.index;for(let w=0;w<s.length;w++)s[w].owner?.mesh?.visible!==!1&&(M.array.set(u.slice(w*6,w*6+6),b),b+=6);M.needsUpdate=!0,d.setDrawRange(0,b),p.visible=b>0}y();function v(){g||(g=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return v.sync=y,v}function sf(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(r,n)=>Math.hypot(r[0]-n[0],r[1]-n[1]),i=e.map((r,n)=>o(r,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let r=0;r<4;r++){const[n,c]=e[r],u=e[(r+1)%4],d=e[(r+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-c)*(d[1]-c))>.08*i[r]*i[(r+3)%4])return null}const a=i[0]<i[1]?0:1,l=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(l,s*(t>=9?.3:.28),i[a]*f)}}function Ka(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-l)*(s-f)/(n-f)+l&&(o=!o)}return o}function rf({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,l=-1/0;for(const[M,w]of e)o=Math.min(o,M),i=Math.max(i,M),a=Math.min(a,w),l=Math.max(l,w);let f=0,r=0,n=0,c=0,u=0,d=0,h=0,m=0,p=0,g=0,y=0,v=0,b;for(let M=1;M<8;M++)for(let w=1;w<8;w++){const z=o+(i-o)*M/8,k=a+(l-a)*w/8;if(!Ka(e,z,k)||t.some(A=>Ka(A,z,k)))continue;u++;const x=M>=3&&M<=5&&w>=3&&w<=5;x&&d++;const S=s(z,k);if(!S)continue;const[C,j,P]=S;if(!(Math.max(C,j,P)<38)){if(j>C*1.2&&j>P*1.2){x&&h++,m++,p+=C,g+=j,y+=P,v+=C*C+j*j+P*P,ArrayBuffer.isView(S)&&(b??=new Map,b.has(S.buffer)||b.set(S.buffer,new Set),b.get(S.buffer).add(S.byteOffset));continue}r+=C,n+=j,c+=P,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!b||[...b.values()].some(M=>M.size>=12))){const M=p/m,w=g/m,z=y/m;if(v/m-M*M-w*w-z*z<=432)return new Ee().setRGB(M/255,w/255,z/255,"srgb")}return f<5?null:new Ee().setRGB(r/(255*f),n/(255*f),c/(255*f),"srgb")}function $a(e){if(!e)return null;try{return lf(e)}catch{return null}}function lf({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(e.image,0,0,512,512);const f=l.getImageData(0,0,512,512).data;return a.width=a.height=0,(r,n)=>{const c=Math.floor((r-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function cf(e,t){let s;if(t){const o=$a(t.near),i=$a(t.far);(o||i)&&(s=(a,l)=>o?.(a,l)??i?.(a,l))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:l,end:f,original:r}=a.roof,n=s&&rf(l,s),c=n?r.clone().lerp(n,.87):r;for(let u=a.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function ff(e,t,s,o,i,a,l){const f=i-s,r=l-o;let[n,c]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-c,p=f*m-r*h;if(Math.abs(p)>1e-8){const g=((n-s)*m-(c-o)*h)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const y=((n-s)*r-(c-o)*f)/p;if(y>=0&&y<=1)return!0}}n=u,c=d}return!1}function Za({mesh:e,parts:t},s,o,i,a,l){let f=!1,r=0;for(const d of t){const h=l||!s.some(([m,p])=>d.rings.some(g=>ff(g,d.H,m,p,o,i,a)));h&&r++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=r>0,!r)return!0;const n=e.geometry;if(r===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new gn(h,1).setUsage(li))}const c=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)c.array[u++]=h;return c.needsUpdate=!0,n.setDrawRange(0,u),!0}const Ja=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function uf(e){const t=new Map,s=[];function o(i,a,l){const f=i,r=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),c=a==="raemian2021"?384:128;n.width=r?c:512,n.height=r?512:c;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),r&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new ao(n);h.colorSpace=so,h.anisotropy=4;const m=new Qo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Ja.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,y=p.naturalWidth*g,v=p.naturalHeight*g;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-y/2,-v/2,y,v),r){const b=l?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=Ja.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,l,f,r,n,c,u,d){if(!globalThis.document||!l)return;const h=Math.hypot(n,c);if(to(h)<6)return;const m=d?.mark,p=o(l,m,d?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,y=.5+(d?.stripe??.24)*.5,v=u*(d?.signHeight??.78),b=Math.min(h*(2-2*y-.09),g===4?2.3:m?7.6:9.6,(u-v-.55)*2/g);if(b<=0)return;const M=new dt(new hn(b,b*g),p);M.name="단지 외벽 · "+l,M.userData.siteBackdrop=M.userData.__noGtao=!0,M.position.set(f+n*y-c*.07/h,v+(a.base||0),r+c*y+n*.07/h),M.rotation.y=-Math.atan2(c,n),M.scale.x=-1,s.push({owner:a,mesh:M}),i.add(M)},show(i){for(const{mesh:a,owner:l}of s)a.visible=l.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const df=900,Tn=.72,Qa=12;function hf(e){const t=e.length,s=e.map(([f,r],n)=>{const[c,u]=e[(n+1)%t],d=Math.hypot(c-f,u-r);return{x:f,z:r,l:d,dx:(c-f)/d,dz:(u-r)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const r=s.at(f-1),n=s[f],c=1+r.dx*n.dx+r.dz*n.dz;if(c<.22)return null;const u=(r.dz+n.dz)/c,d=-(r.dx+n.dx)/c;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===r||h===n)continue;const m=n.x-h.x,p=n.z-h.z,g=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-g*h.dx,p-g*h.dz))}}const l=Math.min(.26,.41*o/i);return l>=.075?{edges:s,inner:a.map(([f,r],n)=>[s[n].x+l*f,s[n].z+l*r])}:null}function pf(e){const t=e.reduce((l,f)=>l+f.x,0)/e.length,s=e.reduce((l,f)=>l+f.z,0)/e.length;let o=null,i=-1/0;function a(l,f){let r=!1,n=1/0;for(const u of e){const d=l-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(r=!r)}const c=Math.min(n,6)-.06*Math.hypot(l-t,f-s);r&&n>4.16&&c>i+1e-6&&(i=c,o=[l,f])}a(t,s);for(const l of e)l.l>7&&a(l.x+l.dx*l.l/2+l.dz*4.6,l.z+l.dz*l.l/2-l.dx*4.6);return o}function mf({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:l,budget:f}){const r=e.length,n=2*r;if(r>36||n>f)return null;const c=hf(e);if(!c)return null;const{inner:u,edges:d}=c,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([x,S])=>{const C=x-e[0][0],j=S-e[0][1];return[x,t+Tn,S,(C*s+j*o)/4,(-C*o+j*s)/4,-1]},g=([x,S],C)=>[x,t+C,S];for(let x=0,S=r-1;x<r;S=x++)l(p(e[S]),p(e[x]),p(u[x]),p(u[S]),m),l(g(u[x],0),g(u[S],0),g(u[S],Tn),g(u[x],Tn),h);const y={rise:Tn,quads:n};if(t<24||f-n<Qa)return y;const v=pf(d);if(!v)return y;const b=(x,S,C,j=!1)=>[v[0]+x*s-S*o,t+C,v[1]+x*o+S*s,x/3,S/3,j?-1:0],M=(x,S,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,P])=>b(j*(2.45+S),P*(1.65+S),x,C)),w=M(.035,0),z=M(1.93,0),k=M(2.12,.09);l(...M(.035,.29),h);for(let x=0,S=3;x<4;S=x++)l(w[S],w[x],z[x],z[S],i),l(z[S],z[x],k[x],k[S],h);l(...M(2.12,.09,!0),m);for(const x of[-1.68,1.68])l(b(-1.5,x,.93),b(-.1,x,.93),b(-.1,x,1.52),b(-1.5,x,1.52),h);return y.quads+=Qa,y}const Ns=new Set(["trunk","primary","secondary","tertiary"]),gf=new Set(["minor","residential","unclassified","service"]),vf=new Set(["minor","residential","unclassified"]),xf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),bf=new Set(["school","university","college","kindergarten","civic","government","public"]),yf=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,fo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),It=e=>!!e&&e!=="no"&&e!=="0",uo=e=>It(e.bridge)||It(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function wf(e){const t=Ns.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!It(e.motorroad);return(t||gf.has(e.roadClass))&&!It(e.ramp)&&!It(e.motorroad)&&!uo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function es(e){return!e?.roadClass||It(e.ramp)||It(e.motorroad)||uo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Ns.has(e.roadClass)&&!vf.has(e.roadClass)?!1:Us(e).centerline}function Mf(e){return xf.has(e?.roadClass)&&!It(e.ramp)&&!It(e.motorroad)&&!uo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function kf(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||uo(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(fo))return;const o=s.map(t),[i,a]=o[0],[l,f]=o.at(-1),r=Math.hypot(l-i,f-a);if(!Number.isFinite(r)||r<2||r>74)return;const n=(l-i)/r,c=(f-a)/r;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*c;if(m<u-.06||Math.abs((d-i)*c-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:c,length:r,kind:e.kind,half:e.kind===3?2.5:1.7}}function Zo(e,t,s=wf){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(fo))continue;const a=i.points.map(t),l=i.width/2,f=Cs(a,l+.45),r=[];let n=0;for(let c=1;c<a.length;c++){const[u,d]=a[c-1],[h,m]=a[c],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const g=(h-u)/p,y=(m-d)/p,v={x:u,z:d,dx:g,dz:y,len:p,start:n,r:l,line:i,edges:r,p:f[c-1],q:f[c]};r.push(v),o.push(v),n+=p}}return o}function Sf(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,l=e.z-o.z,f=(l*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const r=(l*o.dx-a*o.dz)/i,n=r*Math.abs(i),c=(e.length-r)*Math.abs(i);if(Math.min(n,c)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:c)-.12),m=Math.min(d,(i>0?c:n)-.12);m-h<2||s.push({e:o,at:u,s:r,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function Ts(e,{e:t,at:s,lo:o,hi:i,skew:a},l,f,r){const n=Math.min(e.half,t.r*.88),c=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,g=-1/0;for(let y=0;y<u;y++){const v=o+y*d+h,b=o+(y+1)*d-h,M=s+(v+b)*a*.5,w=e.kind===1?(b-v)*a*.5:0;for(const[z,k]of c){const x=M+z,S=M+k,C=x-Math.abs(w),j=S+Math.abs(w);if(p=Math.min(p,C),g=Math.max(g,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const P of t.edges){if(P.start>=j)break;if(P.start+P.len<=C)continue;if(P.dx*t.dx+P.dz*t.dz<.955||m.length>=r)return;const A=(R,G)=>{const Y=Math.min(1,Math.max(0,(R-P.start)/P.len)),L=(P.p?.[0]??P.dz)*(1-Y)+(P.q?.[0]??P.dz)*Y,_=(P.p?.[1]??-P.dx)*(1-Y)+(P.q?.[1]??-P.dx)*Y;return[P.x+P.dx*P.len*Y+G*L,.132,P.z+P.dz*P.len*Y+G*_]},I=[A(x+w,b),A(x-w,v),A(S-w,v),A(S+w,b)];if(![0,2].some(R=>I.every(G=>G[R]>(R===0?l:f)/2+.35)||I.every(G=>G[R]<-(R===0?l:f)/2-.35)))return;m.push(I)}}}return m.length?{pieces:m,start:p,end:g}:null}function Po(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function ts(e,t){if(!Array.isArray(e)||e.length<3||!e.every(fo))return null;let s=0,o=0;for(const i of e){const[a,l]=t(i);s+=a,o+=l}return[s/e.length,o/e.length]}function zf(e,t,s,o,i,a,l,f,r){const n=Zo(e,t,es);if(!n.length||l.length>=f)return;const c=Zo(e,t,Mf),u=new Map;for(const v of n)u.has(v.line)||u.set(v.line,{line:v.line,edges:v.edges,total:v.edges.at(-1).start+v.edges.at(-1).len});const d=[...u.values()];function h(v,b,M){if(l.length>=f||b<2.4||b>v.total-2.4)return!1;const w=i.get(v.line)||[];if(w.some(([K,J])=>b>K-M&&b<J+M))return!1;const z=v.edges.find(K=>b>=K.start&&b<=K.start+K.len);if(!z||z.r<2.75)return!1;const k=b-z.start,x=z.x+z.dx*k,S=z.z+z.dz*k;if(r.some(K=>{const J=Math.hypot(K[0]-x,K[1]-S),me=K.length>=4?Math.abs(K[2]*z.dx+K[3]*z.dz)>.7:!0;return J<(me?10.5:4.8)}))return!1;const C=-z.dz,j=z.dx,P=z.r+1.2,A=x-C*P,I=S-j*P,R=x+C*P,G=S+j*P;if(oa([A,I],[R,G],s/2+.45,o/2+.45))return!1;for(const K of c){if(K.line===v.line)continue;const J=(K.r+1.05)**2;if(Po(K,x,S)<J||Po(K,x-C*(z.r*.7),S-j*(z.r*.7))<J||Po(K,x+C*(z.r*.7),S+j*(z.r*.7))<J)return!1}const Y={x:A,z:I,dx:C,dz:j,length:P*2,kind:2,half:1.65},L=z.r-.42;if(L*2<2)return!1;const _={e:z,at:b,s:P,lo:-L,hi:L,skew:0},V=Ts(Y,_,s,o,f-l.length);return!V||w.some(([K,J])=>K<V.end+.1&&J>V.start-.1)?!1:(w.push([V.start-.1,V.end+.1]),i.set(v.line,w),r.push([x,S,z.dx,z.dz]),a&&gs(a,Y,_),l.push(...V.pieces),!0)}function m(v,b,M){let w=1/0,z=0;for(const k of v.edges){const x=Math.max(0,Math.min(k.len,(b-k.x)*k.dx+(M-k.z)*k.dz)),S=(k.x+k.dx*x-b)**2+(k.z+k.dz*x-M)**2;S<w&&(w=S,z=k.start+x)}return{dist:Math.sqrt(w),station:z}}const p=[];for(const v of[...e.buildings||[],...e.extra||[]]){if(!bf.has(v?.building))continue;const b=ts(v.points,t);b&&p.push(b)}for(const v of e.places||[])fo(v?.point)&&(v.kind==="civic"||yf.test(String(v.name||"")))&&p.push(t(v.point));p.sort((v,b)=>v[0]*v[0]+v[1]*v[1]-b[0]*b[0]-b[1]*b[1]);for(const[v,b]of p){if(l.length>=f)break;let M=null,w=null;for(const z of d){const k=m(z,v,b);k.dist<=48&&(!w||k.dist<w.dist)&&(M=z,w=k)}if(M){for(const z of[0,-5.5,5.5,-11,11])if(h(M,w.station+z,26))break}}const g=[];for(const v of d)for(const b of v.edges)for(const M of c){if(M.line===v.line||!es(M.line))continue;const w=b.dx*M.dz-b.dz*M.dx,z=Math.abs(w);if(z<.34)continue;const k=M.x-b.x,x=M.z-b.z,S=(k*M.dz-x*M.dx)/w,C=(k*b.dz-x*b.dx)/w;if(S<-M.r*.85||S>b.len+M.r*.85||C<-b.r*.85||C>M.len+b.r*.85)continue;const j=b.start+Math.max(0,Math.min(b.len,S)),P=b.x+b.dx*Math.max(0,Math.min(b.len,S)),A=b.z+b.dz*Math.max(0,Math.min(b.len,S));if(g.some(Y=>Y.chain===v&&Math.abs(Y.at-j)<22))continue;const I=Math.abs(b.dx*M.dx+b.dz*M.dz),R=(M.r+b.r*I)/z+3.4,G=b.r>=4.25&&M.r>=3.75&&j>R+8&&v.total-j>R+8&&C>b.r+8&&M.len-C>b.r+8;g.push({chain:v,at:j,ix:P,iz:A,setback:R,fourWay:G,d2:P*P+A*A})}g.sort((v,b)=>v.d2-b.d2);for(const v of g){if(l.length>=f)break;const b=[v.at-v.setback,v.at+v.setback].map(w=>{const z=v.chain.edges.find(S=>w>=S.start&&w<=S.start+S.len),k=z?z.x+z.dx*(w-z.start):v.ix,x=z?z.z+z.dz*(w-z.start):v.iz;return{st:w,d2:k*k+x*x}}).sort((w,z)=>w.d2-z.d2);let M=0;for(const{st:w}of b)if(h(v.chain,w,24)&&(M++,!v.fourWay||M>=2))break}const y=[];for(const v of e.buildings||[]){if(!v||v.industrial)continue;const b=ts(v.points,t);b&&d.some(M=>m(M,b[0],b[1]).dist<=45)&&y.push(b)}if(y.length>=5){const v=new Uint8Array(y.length),b=[];for(let M=0;M<y.length;M++){if(v[M])continue;const w=[y[M]];v[M]=1;for(let z=M+1;z<y.length;z++)!v[z]&&Math.hypot(y[z][0]-y[M][0],y[z][1]-y[M][1])<=38&&(v[z]=1,w.push(y[z]));if(w.length>=5){const z=w.reduce((x,S)=>x+S[0],0)/w.length,k=w.reduce((x,S)=>x+S[1],0)/w.length;b.push([z,k])}}b.sort((M,w)=>M[0]*M[0]+M[1]*M[1]-w[0]*w[0]-w[1]*w[1]);for(const[M,w]of b){if(l.length>=f)break;let z=null,k=null;for(const x of d){const S=m(x,M,w);S.dist<=45&&(!k||S.dist<k.dist)&&(z=x,k=S)}if(z){for(const x of[0,-6,6,-12,12])if(h(z,k.station+x,38))break}}}}function Cf(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const l=globalThis.window?.__neoMemTier?176:416,f=[],r=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Zo(e,t);if(c.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=kf(m,t);if(!p)continue;const g=p.x+p.dx*p.length,y=p.z+p.dz*p.length;if(oa([p.x,p.z],[g,y],s/2+.35,o/2+.35))continue;const v=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+y.toFixed(3)].sort().join("/");(d.get(v)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+y)/2,d.set(v,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=c.length)<0||f.length>=l)break;for(const p of Sf(m,c)){const g=p.e.line,y=r.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const v=Ts(m,p,s,o,l-f.length);if(!v||y.some(([M,w])=>M<v.end+.1&&w>v.start-.1))continue;y.push([v.start-.1,v.end+.1]),r.set(g,y);const b=p.at-p.e.start;n.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),a&&gs(a,m,p),f.push(...v.pieces)}}}}zf(e,t,s,o,r,a,f,l,n);for(const[c,u]of r)i.set(c,[...i.get(c)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const Af=new Ee(5398890),jf=new Ee(12502728),Bo=new Ee(3752776),Wn=.12,ln=.24,On=.31;function Uf(e,t,s,o,i,a=Af){const l=[];for(const[d,h]of e){const m=l.at(-1);if(!m){l.push({x:d,z:h,along:0});continue}const p=d-m.x,g=h-m.z,y=Math.hypot(p,g);y<.01||(m.n=[g/y,-p/y],l.push({x:d,z:h,along:m.along+y}))}if(l.length<2)return;const f=l.at(-1).along,r=Math.min(1.5,f/3),n=[],c=[],u=t+.45;for(let d=0;d<l.length;d++){const h=l[d],m=l[d-1]?.n||h.n,p=h.n||m,g=m[0]*p[0]+m[1]*p[1];h.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),h.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),c.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(c.reverse()),H:ln});for(let d=1;d<l.length;d++){const h=l[d-1],m=l[d],p=m.along-h.along,g=(v,b,M,w=0,z=0)=>{const k=(v-h.along)/p,x=Math.max(0,Math.min(1,v/r,(f-v)/r));return[h.x+(m.x-h.x)*k+b*(h.nx+(m.nx-h.nx)*k),M===0?0:Wn+(M-Wn)*x,h.z+(m.z-h.z)*k+b*(h.nz+(m.nz-h.nz)*k),b,v,w,z]},y=v=>o(g(v,-u,Wn),g(v,u,Wn),g(v,u,0),g(v,-u,0),Bo);d===1&&y(0),d===l.length-1&&y(f);for(const[v,b,M]of zs(s,h.along,p)){let w=h.along+v*p;const z=h.along+b*p;for(const k of[r,f-r,z])if(!(k<=w||k>z)){o(g(w,t,ln,t,M),g(w,-t,ln,t,M),g(k,-t,ln,t,M),g(k,t,ln,t,M),a);for(const x of[-1,1]){const S=(C,j,P,A,I)=>o(g(w,C*x,j),g(k,C*x,j),g(k,P*x,A),g(w,P*x,A),I);S(t,ln,t+.12,On,Bo),S(t+.12,On,u,On,jf),S(u,On,u,0,Bo)}w=k}}}}const Pf=`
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
`;function Bf(){const e=new Zt({side:en}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Pf)},e}function Rf(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,l=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function r(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:g,agri:y,stone:v,residential:b,dropA:M,dropB:w,side:z,normalA:k,normalB:x,bands:S,backLimit:C}of e){let ue=function(H,F,oe,ke,O,be){const xe=te=>[[-oe,ke],[-oe,O],[oe,O],[oe,ke]].map(([X,le])=>{const de=he(te,X,le);return de[6]=be,de}),Ce=xe(H),q=xe(F);for(let te=0;te<4;te++){const X=(te+1)%4;r(Ce[te],Ce[X],q[X],q[te])}r(...Ce),r(...q.reverse())},se=function(H){_?_!==2&&r(...H):(r(H[0],H[1],H[3],H[6]),f(H[1],H[2],H[3]),r(H[3],H[4],H[5],H[6]))};const[j,P]=t(d),[A,I]=t(h),R=Math.hypot(A-j,I-P),G=(A-j)/R,Y=(I-P)/R,L=m*.5,_=p==="retaining"&&v?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],V=_===2?y?-(g??1.5):g??1.31:L,K=H=>{if(!H)return[-Y,G];const F=t(H);return[F[0]-n[0],F[1]-n[1]]},J=K(k),me=K(x),he=(H,F,oe)=>{const ke=H/R,O=J[0]*(1-ke)+me[0]*ke,be=J[1]*(1-ke)+me[1]*ke;return[j+G*H+O*F,oe,P+Y*H+be*F,H,_?oe:F*z,V,_]};if(_?l+=R:a+=R,p==="guardrail"){const H=Math.max(1,Math.ceil(R/5));for(let F=0;F<H;F++)ue(R*F/H,R*(F+1)/H,.065,.45,.77,7);for(let F=.2;F<R;F+=2.5)ue(Math.max(0,F-.065),Math.min(R,F+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const H=g??2,F=s?Math.min(1.65,Math.max(1.05,H*.45)):H,oe=s?-1.25:-.45,ke=Math.max(1,Math.ceil(R/4));for(let O=0;O<ke;O++){const be=R*O/ke,xe=R*(O+1)/ke;if(v){ue(be,xe,.24,oe,F,10);continue}ue(be,xe,.15,oe,F,8),ue(be,xe,.175,F,F+.08,9)}continue}if(p==="block"){const H=g??1.18;if(ue(0,R,.105,0,H,4),ue(0,R,.125,H,H+.06,6),H>=1.3&&R>=2.4){const F=Math.max(1,Math.round(R/3.2));for(let oe=0;oe<=F;oe++){const ke=.18+(R-.36)*oe/F;ue(ke-.16,ke+.16,.16,0,H+.12,5),ue(ke-.19,ke+.19,.19,H+.12,H+.18,6)}}continue}if(b){const H=p==="hedge",F=g!=null?g-.085:H?1.1:p==="wall"?1.44:1.03;if(ue(0,R,H?.23:.135,0,F,4),ue(0,R,H?.27:.175,F,F+.085,6),g==null&&R>=.5){const oe=Math.max(1,Math.round((R-.5)/4.2));for(let ke=0;ke<=oe;ke++){const O=.25+(R-.5)*ke/oe;if(ke&&R<1.05)break;ue(O-.206,O+.206,.206,0,F+.24,5),ue(O-.245,O+.245,.245,F+.24,F+.34,6)}}if(!H)continue}const Se=S?.length?Sr(S,R):null,Me=H=>{const F=p==="hedge",oe=p==="fence",ke=Math.min(1,M?H:1,w?R-H:1);if(!_){const q=Se?.depth(H)??0,te=C??L,X=Math.min(ke,1-q),le=.126+.144*X,de=[he(H,(-L-.15)*z,.06),he(H,(-L-.15)*z,le-.022),he(H,(-L-.127)*z,le),he(H,(-L-.025)*z,le),he(H,-L*z,.126+.124*X),he(H,te*z,.126+.124*ke),he(H,te*z,.06)];if(q)for(const B of de)B[6]=-q;return de}const O=F?(b?1.49:.94)+.055*Math.sin((j+P+H)*1.7):g??1.31,be=F?(b?.22:L)*(.81+.07*Math.sin(j+3*H+P)):L;if(oe)return[he(H,0,0),he(H,0,O)];const xe=b?1.185:0,Ce=b?.2:L;return[he(H,-Ce,xe),he(H,-be,O),he(H,be,O),he(H,Ce,xe)]},ce=[0];if(p==="hedge")for(let H=1.6;H<R-.25;H+=1.6)ce.push(H);if(!_){const H=Math.min(1,R/2);M&&ce.push(H),w&&R-H>ce.at(-1)&&ce.push(R-H)}if(Se){ce.push(...Se.rows),ce.sort((H,F)=>H-F);for(let H=ce.length-1;H>0;H--)ce[H]-ce[H-1]<.001&&ce.splice(H,1)}ce.push(R);let Pe=Me(0);k||se(Pe);for(const H of ce.slice(1)){const F=Me(H);for(let oe=1;oe<F.length;oe++)r(Pe[oe-1],Pe[oe],F[oe],F[oe-1]);Pe=F}x||se(Pe)}const c=new wt;c.setAttribute("position",new Ke(o,3)),c.setAttribute("edge",new Ke(i,4)),s?no(c,s):c.computeVertexNormals();const u=new dt(c,Bf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:l}),u.receiveShadow=!0,u}const Nt=.06,ns={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Df={beach:Nt+.001,estate:Nt-.02,field:Nt-.002,grass:Nt,park:Nt+.002,wood:Nt+.004,water:Nt+.006};function oo([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[l,f]=s[a],[r,n]=s[i];f>t!=n>t&&e<l+(r-l)*(t-f)/(n-f)&&(o=!o)}return o}function un([e,t],s,o,i=!0){for(let a=i?0:1,l=i?s.length-1:0;a<s.length;l=a++){const[f,r]=s[l],n=s[a][0]-f,c=s[a][1]-r,u=Math.max(0,Math.min(1,((e-f)*n+(t-r)*c)/(n*n+c*c||1)));if((e-f-n*u)**2+(t-r-c*u)**2<o*o)return!0}return!1}function Gn(e,{points:t,holes:s},o){return un(e,t,o)||oo(e,t)&&!s?.some(i=>i?.length>=3&&oo(e,i)&&!un(e,i,o))}function Hn(e,t,s,o,i,a){if(!s.length)return;const l=new wt;l.setAttribute("position",new Ke(s,3)),l.setAttribute("color",new Ke(o,3)),l.computeVertexNormals();const f=new ea({vertexColors:!0,roughness:i,side:en}),r=new dt(l,f);r.name=t,r.userData.siteBackdrop=r.userData.__noGtao=!0,r.receiveShadow=!0,e.add(r)}function Ff(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>zt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return ro.union(...s.map(i=>i.map(a=>a.map(([l,f])=>[o(l),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Ws([e]){const t=e.map(o=>o[0]),s=e.map(o=>o[1]);return[Math.min(...t),Math.min(...s),Math.max(...t),Math.max(...s)]}function If(e,t){const[s,o,i,a]=Ws(e.rings),l=t.filter(({box:[f,r,n,c]})=>f<i&&r<a&&n>s&&c>o);if(!l.length)return[e];try{return ro.difference(e.rings,...l.map(f=>f.rings)).map(([f,...r])=>zt({points:f,holes:r},n=>n,8192)).filter(Boolean)}catch{return[e]}}function Ef(e,t,s,o){const{rings:i}=e;if(!lo(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,l=o/2+.4;try{return ro.difference(i,[[[-a,-l],[a,-l],[a,l],[-a,l]]]).map(([r,...n])=>zt({points:r,holes:n},c=>c,2048)).filter(Boolean)}catch{return[]}}const Tt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Lf(e,t,s=!1){const o=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=s&&e.kind==="wood"?6.5:9,l=a*.22,f=Math.max(...o),r=Math.max(...i),n=[];for(let c=Math.floor(Math.min(...o)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=r;u+=a){const d=Math.round(c*487+u),h=[c+Tt(d)*2*l-l,u+Tt(d+1)*2*l-l];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((c,u)=>Tt(c.seed+31)-Tt(u.seed+31));else if(e.kind==="estate"){for(const c of n)c.rank=Math.sqrt(c.d)+Tt(c.seed+15)*83;yield*n.sort((c,u)=>c.rank-u.rank)}else yield*n.sort((c,u)=>c.d-u.d)}function _f({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:l,level:f,continuous:r=!1}){const n=new vn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(F=>F?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return n;const u=F=>Jt(F,s,o),d=[],h=[],m=[],p=[],g=[],y=[],v=[],b=[],M=[],w=[],z=[],k=[],x=[],S=s*Math.PI/180,C=Math.cos(S),j=Math.sin(S),P=[],A=(e.full?.land||e.land||[]).filter(F=>F.kind==="water"&&F.points?.length),I=Ff(e.land||[]).sort((F,oe)=>He(F,o,!0)-He(oe,o,!0)),R=(e.estates||[]).filter(F=>F.points.length<=512).sort((F,oe)=>He(F,o,!0)-He(oe,o,!0)).slice(0,20).map(F=>({...F,kind:"estate"})),G=(e.land||[]).filter(F=>F.kind==="field"&&F.points?.length).map(F=>zt(F,u,2048)).filter(Boolean).map(({rings:F})=>({rings:F,box:Ws(F)}));for(const F of[...I,...(e.land||[]).filter(oe=>oe.kind!=="park"),...R]){if(l&&F.kind==="beach"||!Object.hasOwn(ns,F.kind)||!F.points?.length)continue;const oe=zt(F,u,2048);if(!oe)continue;const ke=F.kind==="water"&&F.ocean===!0;let O=Ef(oe,ke?"ocean":F.kind,i,a);if(ke&&v.push(F),r&&F.kind==="wood"&&e.coverGrid?.some(te=>F.points.every(([X,le])=>X>=te.west-.01&&X<=te.east+.01&&le>=te.south-.01&&le<=te.north+.01))){O.length&&P.push(F);continue}if(F.kind==="wood"&&G.length&&(O=O.flatMap(te=>If(te,G))),!O.length)continue;const be=F.kind==="water",xe=new Ee(ns[F.kind]),Ce=Df[F.kind],q=F.kind==="field"?F.rowNormal??fi(F.points):null;for(const{rings:te,faces:X}of O){const le=te.flat();for(const[de,B,$]of X)for(const ie of[de,$,B]){const[ve,Q]=le[ie];if(ke){g.push(ve,Ce,Q),y.push(o[0]-C*ve-j*Q,o[1]+j*ve-C*Q);continue}if(F.kind==="beach"){m.push(ve,Ce,Q),p.push(xe.r,xe.g,xe.b);continue}if(be&&F.channel){k.push(ve,Ce,Q),x.push(xe.r,xe.g,xe.b);continue}if(!be){const U=o[0]-C*ve-j*Q,E=o[1]+j*ve-C*Q;h.push(U,E,F.kind==="estate"?-1:q?2:F.kind==="wood"?1:0),d.push(q?U*q[0]+E*q[1]:0)}(be?w:b).push(ve,Ce,Q),(be?z:M).push(xe.r,xe.g,xe.b)}}(F.kind==="wood"||F.kind==="park"||F.kind==="estate")&&P.push(F)}for(const F of c)P.push(F);const Y=()=>{Hn(n,"지도 녹지",b,M,.96);const F=n.getObjectByName("지도 녹지");return F&&F.geometry.setAttribute("cover",new Ke(h,3)),F&&F.geometry.setAttribute("rowPhase",new Ke(d,1)),Ds(n,F)};if(Hn(n,"지도 수면",w,z,.34),Hn(n,"지도 수로",k,x,.34),m.length){Hn(n,"지도 해변",m,p,1);const F=n.children.at(-1).material;F.onBeforeCompile=oe=>{oe.vertexShader=`varying vec2 sandPoint;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),oe.fragmentShader=`varying vec2 sandPoint;
`+oe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const F=new wt;F.setAttribute("position",new Ke(g,3)),F.setAttribute("uv",new Ke(y,2));const oe=new dt(F,Fi(n,v,l));oe.name="지도 바다 · 해안선",oe.userData.siteBackdrop=oe.userData.__noGtao=!0,n.add(oe)}if(!P.length)return Y(),n;const L=new Set,_=Go(),V=Go(),K=e.full||e,J=t.map(F=>({points:[F.a,F.b],radius:F.width/2})),me=(e.buildings||[]).filter(F=>F.residential&&F.sign&&F.height>=18),he=[...K.buildings||[],...e.extra||[]],ue=(K.land||[]).filter(F=>F.points?.length),Se=[...new Set([...ue,...e.land||[]])].filter(F=>F.kind==="field"&&F.points?.length);let Me=0;const ce=!!(r||c.length),Pe=ce?220:96;let se=P.filter(F=>F.kind==="wood").length;for(const F of P){const oe=F.kind==="estate",ke=F.kind==="park",O=ke?48:oe?96:Pe;let be=O;if(F.kind==="wood"&&(be=L.size+Math.ceil((O-L.size)/Math.max(1,se)),se--),!(L.size>=be))for(const{p:xe,seed:Ce}of Lf(F,o,ce)){if(L.size>=be)break;const q=ke?1.68+Tt(Ce+2)*1.2:oe?1.72+Tt(Ce+2)*1.28:1.8+Tt(Ce+2)*1.55;if(oe){if(Me>=48)break;if(!me.some(le=>{const de=He(le,xe,!0);return de>16&&de<361})||ue.some(le=>Gn(xe,le,q)))continue}if(L.has(Ce)||!oo(xe,F.points)||un(xe,F.points,q)||F.holes?.some(le=>oo(xe,le)||un(xe,le,q))||Se.some(le=>Gn(xe,le,q))||A.some(le=>Gn(xe,le,q))||he.some(le=>Gn(xe,le,q))||J.some(le=>un(xe,le.points,le.radius+(oe?q:.4),!1))||K.roads?.some(le=>un(xe,le.points,q+(le.width||5)/2+.5,!1)))continue;const[te,X]=u(xe);if(!(Math.abs(te)<i/2+q+1&&Math.abs(X)<a/2+q+1)){if(L.add(Ce),oe){Me++;const[le,de]=xe,B=($,ie)=>{const ve=le+ie*q*Math.cos($),Q=de+ie*q*Math.sin($),[U,E]=u([ve,Q]);b.push(U,Nt-.008,E),M.push(.14,.21,.075),h.push(ve,Q,-2-ie),d.push(0)};for(let $=0;$<10;$++)B(0,0),B(($+1)*Math.PI/5,1),B($*Math.PI/5,1)}Ho(ke||r&&!oe?_:V,te,X,q,Ce,s*Math.PI/180,F.kind==="wood",f?.(te,X)??0)}}}const H=Y();return qo(n,"공원 조경 · 위치 추정",_,H),qo(n,"수림 표현 · 위치 추정",V,H),n}const Vf=.076;function Nf(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const l=e[i][0]-e[a][0],f=e[i][1]-e[a][1],r=Math.hypot(l,f);if(r>t){t=r;const n=l<0||l===0&&f<0?-1:1;s=l*n/r,o=f*n/r}}return[s,o]}function Jo(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,l]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,l),i=Math.max(i,l);return[t,s,o,i]}function Tf(e,t,s,o,i){const{rings:a}=e,[l,f,r,n]=Jo(a[0]),c=[];if(t>0&&s>0&&lo(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;c.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=l||u.l>=r||u.t<=f||u.b>=n||c.push(u.rings);for(const u of i)u.r<=l||u.l>=r||u.t<=f||u.b>=n||c.push(u.rings);if(!c.length)return[e];try{return ro.difference(a,...c).map(([d,...h])=>zt({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Wf=`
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
`;function Of(){const e={value:0},t={value:0},s={value:0},o=new ea({color:4671820,roughness:.95,side:en});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
      ${Wf}
    `)},o}function Gf({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(y=>Array.isArray(y?.points)&&y.points.length>=3);if(!a.length)return null;const l=[...e.buildings||[],...e.extra||[]],f=[];for(const y of l){if(!y?.points?.length||y.size)continue;const v=zt(y,t,512);if(!v)continue;const[b,M,w,z]=Jo(v.rings[0]);f.push({rings:v.rings,l:b-.2,b:M-.2,r:w+.2,t:z+.2})}const r=[],n=[],c=[];let u=0,d=0;const h=new Set;for(const y of a.slice(0,64)){const v=zt(y,t,2048);if(!v)continue;const b=v.rings[0],M=Math.abs(Ot(b))/2;if(M<28)continue;const[w,z,k,x]=Jo(b),S=[Math.round((w+k)*2),Math.round((z+x)*2),Math.round(M/4)].join(":");if(h.has(S))continue;h.add(S);let[C,j]=Nf(b),P=-j,A=C,I=1/0,R=-1/0,G=1/0,Y=-1/0;for(const[ce,Pe]of b){const se=ce*C+Pe*j,H=ce*P+Pe*A;I=Math.min(I,se),R=Math.max(R,se),G=Math.min(G,H),Y=Math.max(Y,H)}if(Y-G>R-I){[C,j,P,A]=[P,A,-C,-j],I=1/0,R=-1/0,G=1/0,Y=-1/0;for(const[ce,Pe]of b){const se=ce*C+Pe*j,H=ce*P+Pe*A;I=Math.min(I,se),R=Math.max(R,se),G=Math.min(G,H),Y=Math.max(Y,H)}}const L=R-I,_=Y-G,V=(I+R)*.5,K=(G+Y)*.5,J=Math.max(0,L*.5-1.05),me=Math.max(0,_*.5-1.05),he=_>=13.5&&L>=5.5?2:_>=6.2&&L>=5?1:0,ue=he===2?me:he===1?-me:0,Me=Tf(v,s,o,f,c).filter(ce=>Math.abs(Ot(ce.rings[0]))/2>=18);if(Me.length){c.push({rings:v.rings,l:w,b:z,r:k,t:x}),u++;for(const ce of Me)d+=Math.abs(Ot(ce.rings[0]))/2;for(const ce of Me){const Pe=ce.rings.flat();for(const[se,H,F]of ce.faces)for(const oe of[se,F,H]){const[ke,O]=Pe[oe],be=ke*C+O*j-V,xe=ke*P+O*A-K;r.push(ke,Vf,O),n.push(be,xe,J,ue)}}}}if(!r.length)return null;const m=new wt;m.setAttribute("position",new Ke(r,3)),m.setAttribute("parking",new Ke(n,4)),i?no(m,i):m.computeVertexNormals();const p=Of(),g=new dt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),g.receiveShadow=!0,g}function Hf({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:l=!1,wake:f}){const r=Yl({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:l}),n=new vn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),d=Math.sin(c),h=q=>Jt(q,t,s),m=Il(),p=[],g=uf(f);let y=!1,v=!1;const b=[];function M(){if(g.show(y),v)for(const q of b)q.visible=!1}const w=r?.connected?Ii(e,a):null,{visual:z,junctions:k}=Oo(e),x=new Map,S=Cf(z,h,o,i,k,x),C=Ss(z,h,o,i,s,x,a),j=_f({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:w,level:r,continuous:!!r?.connected});if(n.add(j),r)for(const q of j.children)(q.name==="지도 녹지"||q.name==="지도 해변"||q.name==="지도 수로")&&no(q.geometry,r);const P=Gf({data:z,project:h,w:o,d:i,level:r});P&&n.add(P);const A=new Map,I=[],R=new Map;function G(q){return A.has(q)||A.set(q,{pos:[],rgb:[],attr:[]}),A.get(q)}function Y(q,te,X,le,de){for(const B of[te,X,le])q.pos.push(B[0],B[1],B[2]),q.attr.push(B[3]||0,B[4]||0,B[5]||0,B[6]||0);for(let B=0;B<3;B++)q.rgb.push(de.r,de.g,de.b)}function L(q,te,X,le,de,B){Y(q,te,X,le,B),Y(q,le,de,te,B)}let _=df,V=0,K=0,J=0,me=0,he=0;const ue=e.extra?[...e.buildings,...e.extra]:e.buildings,Se=ws(e),Me=ui(ue,e.shops),ce=$c(e.roads||[],h),Pe=[],se=r?.connected?e.distantBuildings:null;let H=0;for(let q=0;q<ue.length+(se?.length||0);q++){const te=q>=ue.length,X=te?se[q-ue.length]:ue[q],le=zt(X,h);if(!le)continue;const{rings:de,faces:B}=le;if(lo(de[0],o,i,de.slice(1))&&(te||X.size||!Ai(de,o,i))){!te&&!X.size&&J++;continue}const $=de[0].reduce(([Re,Fe],[Te,Ge])=>[Re+Te,Fe+Ge],[0,0]),ie=Me.get(X),ve=ie?.length&&!X.residential&&!X.industrial,Q=X.estimated&&!X.explicitHeight&&!X.registryHeight&&X.floors&&X.height===X.floors*3,U=X.building==="house"?2.8:X.building==="greenhouse"?3.1:X.building==="barn"?3.8:X.building==="religious"?4.2:X.building==="school"?3.6:ve||X.building==="retail"?3.5:3,W=X.industrial&&X.floors===1&&X.estimated&&!X.registryHeight&&!X.explicitHeight?Math.max(6,X.height):Q?U*X.floors:Math.min(te?650:400,Math.max(2,Number(X.height)||7)),T=G(te?"skyline":Math.round(Math.atan2($[0],$[1])*12/Math.PI));let ee=r?r($[0]/de[0].length,$[1]/de[0].length):0;const N={mesh:{visible:!0},start:T.pos.length/3,rings:de,H:W+ee,base:ee};(T.parts??=[]).push(N),te||R.set(X,N);const ne=de[0],pe=ne.reduce((Re,Fe,Te)=>{const Ge=ne[(Te+1)%ne.length];return Math.max(Re,Math.hypot(Fe[0]-Ge[0],Fe[1]-Ge[1]))},0),re=Math.abs(Ot(de[0]))/2,ae=!!(e?.industrialZones?.length&&X.points?.length&&e.industrialZones.some(Re=>He(Re,X.points[0],!0)===0)),{kind:ye,seed:Ae,pitch:je,levels:fe,ux:Ue,uy:Ve,shell:We,roof:Oe,accent:Xe,design:Je,hall:Ye}=Rl(X.points,W,X);N.use=ve?De.shop:Ur(X,W,{kind:ye,levels:fe,hall:Ye,district:Se,area:re,span:pe,inIndustrialZone:ae});const ot=!!Je||!!X.levels||!!X.sign&&X.residential===!0&&W>=18,{shell:Lt,roof:_t}=Pl(N.use,Ae,We,Oe,ot),Ct=te?null:Kc(de[0],ce);ie&&Ct&&!X.industrial&&!X.residential&&Pe.push({...Ct,project:h,base:ee,height:W-.23,levels:fe,shops:ie,owner:N});const Z=new Ee(Lt),ge=new Ee(_t),we=Z.clone().multiplyScalar(.68),Ne=de.flat(),Le=ye===4||N.use===De.factory||N.use===De.warehouse||N.use===De.barn,_e=-Ue*u+Ve*d,Be=-Ue*d-Ve*u,st=Re=>{const[Fe,Te]=Ne[Re],Ge=Fe-Ne[0][0],it=Te-Ne[0][1];return[Fe,W,Te,(Ge*_e+it*Be)/(Le?.72:3.6),(-Ge*Be+it*_e)/5,Le?-2:-1,Ae]},xn=X.estimated!==!1,bn=[De.house,De.factory,De.warehouse,De.religious,De.greenhouse,De.barn].includes(N.use),rt=X.roof!=="flat"&&(X.industrial||X.building||r?.connected&&(Ye>0||bn))&&!te&&!X.size&&!X.registryHeight&&!X.explicitHeight&&xn&&de.length===1&&(fe<=2||N.use===De.religious&&fe<=3)&&sf(Ne,N.use,W),ia=rt&&N.use===De.greenhouse&&fe===1&&!X.roof;if(ia){if(r){const Fe=(Te,Ge)=>-r(Te,Ge);Fe.connected=r.connected;for(let Te=0;Te<Ne.length;Te++)ee=Math.max(ee,-Fa(Fe,...Ne.at(Te-1),...Ne[Te]));N.base=ee,N.H=ee+W}const Re=[0,1,2,3].map(Fe=>st((Fe+rt.i)%4));Yc(Re,rt.rise,(...Fe)=>L(T,...Fe,ge),Fe=>{N.H+=rt.rise,N.roof={block:X,end:T.pos.length/3,original:ge};for(const Te of Fe)Y(T,...Te.map(Ge=>Ge.slice(0,3)),Z)})}else if(rt){const[Re,Fe,Te,Ge]=[0,1,2,3].map($e=>st(($e+rt.i)%4)),it=($e,Vt)=>$e.map((tn,ht)=>ht===1?W+rt.rise:(tn+Vt[ht])/2),Qe=it(Re,Fe),et=it(Te,Ge);L(T,Re,Qe,et,Ge,ge),L(T,Qe,Fe,Te,et,ge),N.H+=rt.rise,N.roof={block:X,end:T.pos.length/3,original:ge};const Ie=$e=>$e.slice(0,3);Y(T,Ie(Re),Ie(Fe),Ie(Qe),Z),Y(T,Ie(Te),Ie(Ge),Ie(et),Z)}else{for(const[Re,Fe,Te]of B)Y(T,st(Re),st(Te),st(Fe),ge);!te&&!X.size&&(N.roof={block:X,end:T.pos.length/3,original:ge})}const Rn=!te&&X.residential&&W>=18&&de.length===1&&_>0&&mf({ring:de[0],H:W,U:_e,V:Be,shell:Z,roof:ge,quad:(...Re)=>L(T,...Re),budget:_});if(Rn&&(_-=Rn.quads),!te)for(const Re of de)p.push({pts:Re,H:W,owner:N});const Os=!te&&X.sign?ml(de[0],_e,Be):null;for(const Re of de)for(let Fe=0,Te=Re.length-1;Fe<Re.length;Te=Fe++){const[Ge,it]=Re[Te],[Qe,et]=[Re[Fe][0]-Ge,Re[Fe][1]-it],Ie=Math.hypot(Qe,et);if(Ie<1e-6)continue;const $e=Re===de[0]&&Fe===Ct?.i,Vt=N.use===De.factory||N.use===De.warehouse||N.use===De.barn,tn=ce.length||!Ye?$e:Re===de[0]&&Qe*_e+et*Be<-.8*Ye,ht=(X.industrial===!0||["factory","warehouse","barn"].includes(X.building)||(ae||Se==="industrial")&&!X.residential&&Ie>=9)&&!X.holes?.length,At=(W-.23)/Math.max(1,fe),pt=Vt&&tn&&!te&&Ie>=6&&W>=3&&(fe===1&&Ye>0||ht&&fe<=2&&At>=2.7),Mt=Vt?4.6:N.use===De.greenhouse?3.2:N.use===De.shop?3.3:N.use===De.religious?3.8:3.55,Gt=te?Math.max(1,Math.round(Ie/je)):pt?Math.max(Ie>=6?3:1,2*Math.floor(Ie/Mt/2)+1):N.use===De.house?$e?Math.min(4,Math.max(1,Math.round(Ie/4.2))):Math.max(1,Math.min(2,Math.floor(Ie/6.5))):Math.max(1,Math.round(Ie/($e?Mt:Mt*1.4))),Ht=pt?6+Math.min(.86,4.2/At):ye+.1+.8*((Ae+(Fe+1)*.61803398875)%1),qt=(lt,mt,nn)=>[Ge+lt*Qe,mt,it+lt*et,lt*Gt-(pt||$e&&N.use===De.shop?Math.floor(Gt/2):0),mt*fe/(te?W:W-.23),nn,Ae],jt=(lt,mt,nn,yn)=>L(T,qt(0,lt,yn),qt(1,lt,yn),qt(1,mt,yn),qt(0,mt,yn),nn);if(!te&&(X.levels||X.sign&&W>=18)&&Re===de[0]){const lt=new Ee(Xe??7049602),mt=new Ee(10197902),nn=to(Ie);if(nn<16&&(!X.housingFloors||Math.abs(Qe*_e+et*Be)<Ie*.4)){if(jt(0,3,mt,0),jt(3,W-.23,Z,0),Os?.has(Fe)){const nt=n.children.length;g.add(n,N,X.sign,Ge,it,Qe,et,W,Je),n.children.length>nt&&b.push(n.children[nt])}const kt=(nt,vt)=>[Ge+nt*Qe-et*.04/Ie,vt,it+nt*et+Qe*.04/Ie],tt=Je?.stripe??.24,gt=W*(Je?.rise??1)-.23,Ut=(nt,vt,wn,St,on)=>L(T,kt(nt,wn),kt(vt,wn),kt(vt,St),kt(nt,St),on);Ut(.025,tt,3,gt,lt),Je&&(Ut(tt+.01,tt+.027,3,W-.23,we),Ut(.86,.98,3,Math.min(.39*W,15),lt),.13*W>3&&Ut(tt+.027,.86,3,Math.min(.13*W,5.5),mt))}else if(nn<6)jt(0,W-.23,Z,Ie>=2.1?Ht:0);else{const kt=Math.max(1,Math.round((Ie+1e-9)/12)),tt=(gt,Ut,nt,vt)=>[Ge+gt*Qe-nt*et/Ie,Ut,it+gt*et+nt*Qe/Ie,gt*kt*3,Ut*fe/(W-.23),vt,Ae];for(let gt=0;gt<kt;gt++){const Ut=gt/kt,nt=(gt+1/3)/kt,vt=(gt+1)/kt,wn=(St,on,ra,la,Gs,Dn)=>L(T,tt(St,ra,on,Dn),tt(la,ra,on,Dn),tt(la,W-.23,on,Dn),tt(St,W-.23,on,Dn),Gs);wn(Ut,0,0,nt,lt,Ht),wn(nt,.57,0,vt,Z,Ht);for(const St of[nt,vt])L(T,tt(St,0,0,0),tt(St,0,.57,0),tt(St,W-.23,.57,0),tt(St,W-.23,0,0),we);L(T,tt(nt,W-.23,0,0),tt(vt,W-.23,0,0),tt(vt,W-.23,.57,0),tt(nt,W-.23,.57,0),ge)}}}else{const lt=X.residential&&W>=18&&to(Ie)<=16&&Math.abs(Qe*_e+et*Be)<.2*Ie,mt=!te&&!lt&&Ie>2&&W>=2.6&&W<3.5&&N.use!==De.other&&(!Ye||N.use===De.house||N.use===De.shop||N.use===De.greenhouse||N.use===De.barn);mt&&(N.low??=[]).push(T.pos.length/3),($e||pt)&&(N.front??=[]).push(T.pos.length/3),jt(0,te?W:W-.23,Z,!lt&&Ie>2&&(W>=3.5||(Ye>0||mt)&&!te)?Ht:0)}te||(Rn?jt(W-.23,W+Rn.rise,Z,0):jt(W-.23,W,we,0))}if(r){for(let Re=N.start*3+1;Re<T.pos.length;Re+=3)T.pos[Re]+=ee;for(const Re of de)for(let Fe=0;Fe<Re.length;Fe++){const[Te,Ge]=Re.at(Fe-1),[it,Qe]=Re[Fe],et=Math.ceil(Math.hypot(it-Te,Qe-Ge)/(te?16:6));let Ie=Te,$e=Ge;for(let Vt=1;Vt<=et;Vt++){const tn=Vt/et,ht=Te+(it-Te)*tn,At=Ge+(Qe-Ge)*tn,pt=Fa(r,Ie,$e,ht,At)-.2;if(pt<ee-.2){const Mt=ia?Math.max(pt,ee-.32):pt;if(L(T,[Ie,Mt,$e],[ht,Mt,At],[ht,ee,At],[Ie,ee,$e],we),Mt>pt){const Gt=(Ht,qt,jt)=>[Ht,qt,jt,Math.hypot(Ht-Te,jt-Ge),Mt-qt,0,-1];L(T,Gt(Ie,pt,$e),Gt(ht,pt,At),Gt(ht,Mt,At),Gt(Ie,Mt,$e),we)}}Ie=ht,$e=At}}}N.end=T.pos.length/3,te?H++:X.size?K++:V++}const F=G("roads");for(const q of e.roads){const te=va(q);let X;for(const le of q.points){const de=h(le);if(X&&oa(X,de,o/2+te,i/2+te)){q.bridge===!0?he++:me++;break}X=de}}for(const q of z.roads){const{paving:te,curb:X,margin:le}=m.startRoad(q,F.pos.length/3),de=q.points.map(h),B=va(q);if(q.bridge===!0){Uf(de,B,k.get(q),(...ve)=>L(F,...ve),p,te);continue}const $=Cs(de,B+le);let ie=0;for(let ve=1;ve<de.length;ve++){const[Q,U]=de[ve-1],[E,W]=de[ve],T=E-Q,ee=W-U,N=Math.hypot(T,ee);if(N<.01)continue;const ne=(re,ae,ye,Ae=0,je=0)=>{const fe=$[ve-1],Ue=$[ve],Ve=ee/N,We=-T/N;return[Q+T*re+ae*((fe?.[0]??Ve)*(1-re)+(Ue?.[0]??Ve)*re),ye,U+ee*re+ae*((fe?.[1]??We)*(1-re)+(Ue?.[1]??We)*re),ae,ie+N*re,Ae,je]},pe=q.roadClass==="path"?.106:.12;for(const[re,ae,ye]of[[B+le,.087,X],[B,pe,te]]){const Ae=re===B?B:0;for(const[je,fe,Ue]of Ae?zs(k.get(q),ie,N):[[0,1,0]])L(F,ne(je,re,ae,Ae,Ue),ne(je,-re,ae,Ae,Ue),ne(fe,-re,ae,Ae,Ue),ne(fe,re,ae,Ae,Ue),ye);for(const je of ve===1?[0,1]:[1]){if($[ve-1+je])continue;const fe=Ue=>[Q+T*je+re*Math.cos(Ue*Math.PI/6),ae-.009,U+ee*je+re*Math.sin(Ue*Math.PI/6)];for(let Ue=0;Ue<12;Ue++)Y(F,ne(je,0,ae-.009),fe(Ue),fe(Ue+1),ye)}}ie+=N}}for(const{line:q,tris:te}of Zr(z.roads,h)){const{paving:X}=m.startRoad({...q,lanes:1,width:3},F.pos.length/3);for(const[le,de,B]of te)Y(F,le,de,B,X)}if(S.length){m.startRoad({surface:"asphalt"},F.pos.length/3);const q=new Ee(15329503);for(const[te,X,le,de]of S)L(F,te,X,le,de,q)}for(const[q,te]of A){if(!te.pos.length)continue;const X=new wt;if(X.setAttribute("position",new Ke(te.pos,3)),X.setAttribute("color",new Ke(te.rgb,3)),X.computeVertexNormals(),X.setAttribute("street",new Ke(te.attr,4)),q!=="roads"){const de=new Uint8Array(te.pos.length/3);for(const B of te.parts){de.fill(B.use,B.start,B.end);for(const $ of B.low||[])de.fill(B.use+20,$,$+6);for(const $ of B.front||[])de.fill(de[$]+40,$,$+6)}X.setAttribute("facadeUse",new os(de,1))}q==="roads"&&(m.bindRoads(X),r&&no(X,r));const le=new dt(X,q==="roads"?m.road:m.wall);le.userData.siteBackdrop=!0,le.userData.__noGtao=!0,le.receiveShadow=!0,n.add(le),te.mesh=le,q==="skyline"&&(le.name="원경 건물"),q!=="roads"&&I.push({mesh:le,parts:te.parts,far:q==="skyline",outside:!1})}const oe=Rf(C,h,r);oe&&n.add(oe);const ke=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],O=yt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let be;const xe=Bs(p,j.userData.treeShadows);if(xe&&r){const q=xe.mesh.geometry;xe.mesh.geometry=sa(q,r,!0),q.dispose()}xe&&n.add(xe.mesh);const Ce=af(n,Pe);return{group:n,shore:w,count:V,distantCount:H,illustrated:K,omitted:J,cutRoads:me,cutBridges:he,walls:p,level:r,setAerial(q,te){cf(I,q?te:null),m.setAerial(q),v=q===!0,M()},baseAt:(q,te,X)=>R.get(q)?.base??r?.(te,X)??0,displayed:q=>!!R.get(q)?.mesh?.visible,lighting(q){j.userData.applyWater?.(q),j.userData.applySeason?.(q),P?.material.userData.apply?.(q),oe?.material.userData.weather(q.weather),m.apply(q),y=q.night;const te=q.sun;xe?.paint(q.weather,q.night,te?.dir?{dir:[-te.dir[0],te.dir[1],te.dir[2]]}:te,q.season)},update(q,te=!1){const X=o/2-q.position.x,le=q.position.z-i/2,de=q.position.y;if(!be||be.x!==X||be.z!==le||be.h!==de||be.walking!==te){be={x:X,h:de,z:le,walking:te};let B=!1;for(const $ of I)if($.far){const ie=Math.max(Math.hypot(X,le),Math.hypot(o,i)/2)>=O;(ie||$.outside)&&Za($,ke,X,de,le,te),$.outside=ie}else Za($,ke,X,de,le,te)&&(B=!0);B&&(Ce.sync?.(),xe?.refresh())}M()},dispose(){n.removeFromParent(),xe?.dispose(),j.removeFromParent();for(const q of j.children)q.geometry.dispose(),q.material.dispose();Ce();for(const q of n.children)q.geometry.dispose();P?.material.dispose(),oe?.material.dispose(),g.dispose(),m.dispose(),w?.dispose()}}}function qf(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,l)=>a!==o.dir[l]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function au(e,t,s,o){const{scene:i,camera:a,w:l,d:f}=e;let r,n,c,u,d,h;const m=i.children.find(A=>A.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=i.children.filter(A=>A.userData.yardStripe),y=new Set,v={value:null},b=[-.55,.64,.53],M=p?Lc(e,m,o):null;let w=null,z=null;function k(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(l/2-a.position.x,a.position.z-f/2)}function x(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function S(){if(x(),!!c){M?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),r?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const A of y)A.visible=!0;y.clear()}}function C(){if(c){if(n){n.group.visible=!0;for(const I of g)I.visible&&(y.add(I),I.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(c);const A=new Map;for(const{pts:I,owner:R}of n.walls||[])A.has(R)||A.set(R,[]),A.get(R).push(I.map(([G,Y])=>[l/2-G,f/2+Y]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),r.apply({...c,mapped:!!n}),v.value=c.sun?.dir||b,n?.level&&!h&&(h=$l(i,n.level,{...c,w:l,d:f,groundSun:v,grain:r.grain,shore:n.shore})),h){const A=n.level,I=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:l/2,cz:f/2,radius:I,height(R,G){const Y=l/2-R,L=G-f/2,_=I/Math.max(I,Math.hypot(Y,L));return A(Y*_,L*_)}}}d.apply(c),h?M?.show(c,n,A=>{const I={...c,sun:A};t.siteSun=A?.alt>0?A:null,s(t.siteSun?"현장":"기본"),n.lighting(I),r.relight(),v.value=A?.dir||b}):M?.dispose(),o()}}function j(A,I=!1){if(I&&qf(c,A)||!A&&!c)return;if(S(),(!A?.data||c?.data!==A.data||c?.terrain!==A.terrain||c?.bearing!==A.bearing||c?.offset!==A.offset)&&(n?.dispose(),n=null),(!u||!A||c?.terrain!==A.terrain||c?.offset!==A.offset||c?.bearing!==A.bearing||c?.data!==A.data||c?.season!==A.season||c?.weather!==A.weather||c?.night!==A.night)&&(u?.dispose(),u=null),c=t.siteContext=A,!c){M?.dispose(),s("기본");return}try{r??=Xc(e),d??=ji(e),A.data&&!n&&(n=Hf({...A,w:l,d:f,connected:p,wake:o}),i.add(n.group)),A.terrain&&!u&&(u=Ei({...A,w:l,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(G){throw S(),M?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,c=t.siteContext=null,s("기본"),G}}function P(){S(),M?.dispose(),u?.dispose(),u=null,r?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,r=null,c=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,o(),()=>{z===A&&(z=null)}},apply:j,suspend:S,resume:C,dispose:P,active:()=>!!c,clearOrbit(){const A=k();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,I)=>!!n?.group.visible&&er(e,t,A,I,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!c))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const I=w&&a.near===w.near?w.base:a.near,R=a.position.y-(k()?.ground??0),G=Math.max(I,Math.min(12,R/32));G!==a.near&&(a.near=G,a.updateProjectionMatrix(),w={base:I,near:G})}else x();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Vi(e.renderer.domElement,a,c.bearing),Qi(e,c,n,t.fp?.on||t.fp?.trans),!!r.update()||!!A}}}const qn=(e,t,s)=>Math.max(t,Math.min(s,e));function Xf({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const l=k=>Jt(k,t,s),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Ui(k,l);if(!x||lo(x[0],o,i,x.slice(1)))continue;const S=Math.sqrt(He(k,s,!0)),C=qn(k.height||5,2,400);let j=0,P=0;for(const A of x[0])j+=A[0],P+=A[1];f.push({distance:S,height:C,angle:Math.atan2(j,P)})}f.sort((k,x)=>k.distance-x.distance);const r=e.roads.map(k=>Math.sqrt(He(k,s,!1))).sort((k,x)=>k-x),n=Math.max(o,i),c=f.slice(0,4),u=Math.max(0,...c.map(k=>k.height)),d=c[0]?.distance||0,h=r.length?Math.min(r[0]+9,c.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let k=0;k<12;k++){const x=Math.PI-.58+k*Math.PI/6;let S=0;for(const C of c){const j=Math.cos(x-C.angle);S+=(j>.65?-3:-j)/(1+C.distance/50)}S>g&&(g=S,p=x)}const y=io({data:e,bearing:t,offset:s},o,i).filter(k=>k.kind!=="road"&&k.distance<100),v=y.filter((k,x)=>y.findIndex(S=>S.name===k.name)===x).slice(0,3);let b=m;if(v.length){let k=0,x=0;for(const S of v){const C=S.height>20?1.85:1;k+=C*S.x/S.distance,x+=C*S.z/S.distance,b=Math.max(b,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,x)>.45&&(p=Math.atan2(-k,-x))}const M=v.length&&e.extra?.length?1.06:qn(.84+u*.002,.84,1.04),w=a>=1.8,z=Math.max(b*2/qn(a,.42,1.22),Math.hypot(o,i)*(w?1.85:1.55)/qn(a,.42,1));return{rx:M,ry:p,span:z,vx9:w?-.15:0,vy9:w?.087:0}}function su(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:l,span:f,vx9:r,vy9:n}=Xf(e,t,s,o.aspect),c={rx:a,ry:-l,zoom:.88,dk9:1,vx9:r,vy9:n};if(!i(c))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/d)})}export{ou as Controls,su as moveOverview,au as siteView};
