const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Cu1XNlyx.js","./vendor-three-dzB7JZT_.js"])))=>i.map(i=>d[i]);
import{d as Ce,bT as Zt,j as D,cD as Io,cG as Ys,e as $s,r as Ks,_ as Zs}from"./index-86CpSptB.js";import{V as Je,al as Js,I as Fo,D as gn,y as en,L as _t,B as kt,F as Ye,ay as Jt,x as tn,M as ht,f as Re,az as os,m as io,t as Qo,r as pn,s as ea,R as Rn,aA as as,ah as vn,b as Ot,J as xn,aB as ss,X as Do,aw as is,ao as fn,ap as ta,O as Qs,o as ei,aC as mo,aD as go,aE as ti,W as rs,w as ca,k as ni,aF as oi,S as In,a9 as ls,n as ro,ar as fa,aG as ai,aH as ua,C as si,aI as ii,T as ri,a5 as cs,aJ as li,a2 as ci,aK as fi}from"./vendor-three-dzB7JZT_.js";import{n as lo,f as ui,s as kn,l as da,t as Gt,a as Ht,b as fs,c as di,i as co,d as hi}from"./siteSources-retry--g9aCPm9.js";import{bM as pi,bN as En,bO as mi,bP as vo,bQ as gi,bR as vi,bS as us,bT as ds,bU as ha,bV as xi,bW as bi,bX as yi,bY as wi,bZ as hs,b_ as pa,b$ as Mi,c0 as ma,c1 as ki,c2 as Si,c3 as zi,c4 as Ci,c5 as Ai,c6 as na,c7 as Ge,c8 as Mt,c9 as Qt,ca as ji,cb as ga,cc as oa,cd as fo,ce as Ui,cf as va,cg as Pi,ch as Bi}from"./usePreviewWarm-B091nRBk.js";import{l as xo,a as Ri,b as Ii,h as ps,s as Fi,c as Di,d as jt,e as Ei,m as Li,t as _i}from"./siteEnvironment-retry-CKOqLlYL.js";import{b as xa}from"./siteLocator-retry-B7DGd5wt.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-BsGUi7xM.js";function Vi(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const Zn=new WeakMap;function ms(e,t){e.style.setProperty("--north",t+"deg")}function Ni(e,t){const s=Zn.get(e)||{};return s.node=t,Zn.set(e,s),s.angle!=null&&ms(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Ti(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(Vi(s,o[0],o[2])*10)/10;let a=Zn.get(e);a||Zn.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&ms(a.node,i))}const hn=new WeakMap,ct=new Je,Wi=135;function Oi(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Gi(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Hi(e){const t=hn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function ba(e){const t=hn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function qi(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};hn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},c=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},r=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=c(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},l=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",r,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",r,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",l,!0)),hn.get(e)===o&&hn.delete(e)}}function Xi(e,t,s,o,i=16){const a=new Set,c=[];for(const f of e){const{name:r,half:n}=f;let{x:l,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=r.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(l<-24||l>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),g=Math.max(t-n-6,t/2),v=Math.min(Math.max(28,d+2),s-6);l=Math.max(p,Math.min(g,l)),u=Math.max(v,Math.min(s-6,u))}else if(l<n+5||l>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,g,v,b])=>l+n>p&&l-n<v&&u>g&&u-d<b))continue;if(!c.some(p=>Math.abs(l-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(c.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(m),c.length>=i))break}}return c}function Yi([e,t,s],[o,i,a],c){const f=o-e,r=a-s;if(i<.75*Math.hypot(f,r))return!0;for(const{pts:n,H:l,owner:u}of c){const d=u?.H??l;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,g]of n){const v=p-h,b=g-m,x=f*b-r*v;if(Math.abs(x)>1e-8){const w=((h-e)*b-(m-s)*v)/x;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*r-(m-s)*f)/x;if(M>=0&&M<=1)return!0}}h=p,m=g}}return!1}function $i(e,t,s){const[o,i,a,c]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,c+4]}function Ki(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[c,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-c)*(s-f)/(n-f)+c&&(o=!o)}return o}const ya=new WeakMap;function Zi(e){let t=ya.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);ya.set(e,t)}return t}function Ji([e,t,s],[o,i,a],c,f=2.5){const r=o-e,n=a-s,l=Math.hypot(r,n);if(l<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of c||[]){const{pts:g,H:v,owner:b}=p,[x,w,M,z]=Zi(p);if(M<u||x>d||z<h||w>m)continue;const k=b?.H??v;if(k<=Math.min(t,i)||b?.mesh?.visible===!1||Ki(g,e,s))continue;let[y,S]=g.at(-1);for(const[C,A]of g){const U=C-y,j=A-S,F=r*j-n*U;if(Math.abs(F)>1e-8){const I=((y-e)*j-(S-s)*U)/F;if(I*l>f&&I<.98&&t+I*(i-t)<k){const L=((y-e)*n-(S-s)*r)/F;if(L>=0&&L<=1)return!0}}y=C,S=A}}return!1}function Qi([e,t,s],[o,i,a],c,f,r){let n=.01,l=.99;const u=[[e,o,0,c],[t,i,0,f],[s,a,0,r]];for(const[d,h,m,p]of u){const g=h-d;if(Math.abs(g)<1e-8){if(d<=m||d>=p)return!1;continue}let v=(m-d)/g,b=(p-d)/g;if(v>b&&([v,b]=[b,v]),n=Math.max(n,v),l=Math.min(l,b),n>=l)return!1}return!0}function er(e,t,s,o,i,a,c){let f=1/0,r=1/0,n=-1/0,l=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,s]){if(ct.set(w,M,z).project(e),ct.z<-1||ct.z>1)continue;u++;const k=(ct.x+1)*i/2,y=(1-ct.y)*a/2;f=Math.min(f,k),n=Math.max(n,k),r=Math.min(r,y),l=Math.max(l,y)}ct.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(ct.x+1)*i/2,h=(1-ct.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/c,h-22/c,d+24/c,h+20/c];const m=i*.46,p=a*.44,g=Math.min(m,Math.max(44/c,n-f+14/c)),v=Math.min(p,Math.max(40/c,l-r+12/c)),b=(f+n)/2,x=(r+l)/2;return[b-g/2,x-v/2,b+g/2,x+v/2]}function tr({renderer:e,camera:t,w:s,d:o,h:i,scene:a},c,f,r){const n=e.domElement,l=hn.get(n);if(!l)return;const{host:u}=l,d=!!r;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(l.expanded||"");if(l.signature===h&&l.layout===f&&l.width===n.width&&l.height===n.height)return;l.layout!==f&&(l.places=lo(c,s,o),l.nodeSizes.clear()),(l.width!==n.width||l.height!==n.height)&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const v=u.getBoundingClientRect(),b=!!globalThis.__rot90,x=v[b?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const V of w){const N=V.dataset?.place;N&&M.set(N,V)}const z=[],k=a?.userData?.__neoBounds?.topH||i||5;d||z.push(er(t,s,o,k,p,g,x));const y=u.parentElement?.querySelector?.(".ns-stamp");y&&y.offsetWidth>0&&z.push([y.offsetLeft-6,y.offsetTop-5,y.offsetLeft+y.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/x)],[0,g-42/x,p,g]);const S=typeof performance<"u"?performance.now():0;if(!l.blockedCache||S-l.blockedAt>220){const V=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],J=(v.width||p)*.85,fe=(v.height||g)*.85,he=new Set,ue=ke=>{if(!ke||he.has(ke)||ke===u||ke===n||ke===y||ke.contains?.(u)||ke.contains?.(n))return;he.add(ke);const Me=ke.getBoundingClientRect?.();Me&&Me.width>0&&Me.height>0&&(Me.width<J||Me.height<fe)&&V.push($i(v,Me,b))};for(const ke of Y)ue(ke);for(const ke of[n?.parentElement,n?.parentElement?.parentElement])for(const Me of ke?.children||[]){const le=Me.getBoundingClientRect?.();le&&le.width>0&&le.height>0&&le.width<(v.width||p)*.55&&le.height<(v.height||g)*.35&&ue(Me)}l.blockedCache=V,l.blockedAt=S}const C=[...z.map(V=>V.map(N=>N*x)),...l.blockedCache],A=[s/2-t.position.x,t.position.y,t.position.z-o/2],U=[t.position.x,t.position.y,t.position.z],j=l.expanded?[...l.places.filter(V=>V.name===l.expanded),...l.places.filter(V=>V.name!==l.expanded)]:l.places,F=[];for(const V of j){if(d&&V.kind==="road")continue;const N=f.baseAt?.(V.block,V.x,V.z)??0;if(V.kind==="road"&&Yi([V.x,N+1,V.z],A,f.walls)||V.block&&!f.displayed(V.block))continue;const Y=M.get(V.name);if(!Y)continue;let J=l.nodeSizes.get(Y);J||(J={w:Y.offsetWidth||64,h:Y.offsetHeight||26},l.nodeSizes.set(Y,J));const fe=l.expanded===V.name,he=d?[Math.min(Math.max(V.height*.45,3.8),8.5),Math.max(3.6,V.height+1)]:V.height>14?[V.height+1.2,V.height*.55,V.height*.25]:[V.height>0?V.height+(V.kind==="park"?4:1.2):V.kind==="park"?4:V.kind==="road"?1:3.5];for(const[ue,ke]of[[V.x,V.z],...V.near?[V.near]:[]]){const Me=s/2-ue,le=o/2+ke;for(const je of he){const ae=je+N,T=Math.hypot(Me-t.position.x,ae-t.position.y,le-t.position.z);if(d&&T>Wi||(d||t.position.y<k+6)&&Qi(U,[Me,ae,le],s,k,o)||(ct.set(Me,ae,le).project(t),ct.z>1||ct.z<-1))continue;const E=(1+ct.x)*p/2,ne=(1-ct.y)*g/2;if(!fe&&(E<0||E>p||ne<0||ne>g)||Ji([ue,ae,ke],A,f.walls,d?2.5:15))continue;const Se=V.kind==="road"?1:Oi(T,d,fe),O=J.w*x*Se/2,ve=J.h*x*Se;F.push({...V,node:Y,x:E*x,y:ne*x,half:O,boxH:ve,scaleFactor:Se,camDist:T,expanded:fe})}}}const I=Gi(p*x,g*x,d),L=Xi(F,p*x,g*x,C,I),W=new Map;for(const V of L)W.set(V.node,V);const _=[];for(const V of w){const N=W.get(V);if(!N){V.style.visibility="hidden";continue}V.style.visibility="visible";const Y=Math.round(N.x/x*2)/2,J=Math.round(N.y/x*2)/2,fe=N.scaleFactor??1;V.style.transform=fe===1?`translate(${Y}px,${J}px) translate(-50%, -100%)`:`translate(${Y}px,${J}px) translate(-50%, -100%) scale(${fe})`;const he=N.expanded||N.camDist<=140?1:Math.max(.86,Math.round((1-(N.camDist-140)*.14/450)*100)/100);if(V.style.opacity=he===1?"":String(he),!b&&Number.isFinite(v.left)&&Number.isFinite(v.top))_.push({name:N.name,kind:N.kind,left:v.left+N.x-N.half,right:v.left+N.x+N.half,top:v.top+N.y-N.boxH,bottom:v.top+N.y});else if(b&&typeof V.getBoundingClientRect=="function"){const ue=V.getBoundingClientRect();_.push({name:N.name,kind:N.kind,left:ue.left,right:ue.right,top:ue.top,bottom:ue.bottom})}}l.visibleRects=_}function nr({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:c},f,r,n,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,g=new Je;let v=1/0,b=-1/0,x=1/0,w=-1/0;for(const k of[0,s])for(const y of[0,p])for(const S of[0,o]){if(g.set(k,y,S).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+h*(1+(l?g.y:g.x))/2,A=d+m*(1+(l?g.x:-g.y))/2;v=Math.min(v,C),b=Math.max(b,C),x=Math.min(x,A),w=Math.max(w,A)}if(b-v>h*.46||w-x>m*.46)return!1;const M=(r-(v+b)/2)/Math.max(22,(b-v)*.55),z=(n-(x+w)/2)/Math.max(22,(w-x)*.55);return M*M+z*z<=1&&c?.(r,n)!==!1}function or(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const l=t();!l||n.target!==l.element||!l.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:l,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function c(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){c(n);const l=o;if(i(),!l||!n.isPrimary||n.button!==0||n.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const r={pointerdown:a,pointermove:c,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,l]of Object.entries(r))e.addEventListener(n,l,{capture:!0,passive:!0});return()=>{i();for(const[n,l]of Object.entries(r))e.removeEventListener(n,l,!0)}}const ar={spring:"04",summer:"07",autumn:"10",winter:"01"},sr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function sn(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:c,forecast:f}=e,r=i==="now"?s.slice(0,10):s.slice(0,5)+ar[i]+"-15",n=a==="now"?s.slice(11,16):a,l=d=>pi({...o,date:r,time:d,bearing:c});let u=l(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?sr(+r.slice(5,7)):i,weather:f?.weather||e.weather}}function ir(e,t,s,o=globalThis){let i=!1,a,c,f;const r=()=>{i||(i=!0,a?.(),c!==void 0&&o.clearTimeout(c),t=s=a=c=f=null)},n=l=>{if(i)return;const u=s;r(),u(l)};return e.then(l=>{if(i)return;const u=t();if(!l.detail||!u?.beforeFrame||o.document?.hidden)return n(l);f=l,l.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),c=o.setTimeout(()=>n(f),100)}),r}const rr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function lr(e,t,s,o,i){const a=e[t-1],c=e[t];let f=a[0]+s*(c[0]-a[0]),r=a[1]+s*(c[1]-a[1]),n=0;for(let l=i>0?t:t-1;l>=0&&l<e.length&&n<o;l+=i){const[u,d]=e[l],h=Math.hypot(u-f,d-r);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,r+=(d-r)*m/h,n+=m}return{x:f,y:r,length:n}}function cr({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>lr(e.points,t,s/o,50,m),c=a(-1),f=a(1),r=c.length+f.length,n=f.x-c.x,l=f.y-c.y;if(r+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,l)<.9*r)return;const u=i.elevation(f.x,f.y)-i.elevation(c.x,c.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,r*.035))return;const d=Math.atan2(n*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function fr(e,t,s){const o=ui(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",rr[i.surface],i.lanes&&i.lanes+"차로",a,cr(o,s)].filter(Boolean).join(" · ")}const ur={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Jn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},ut=[0,0];function Qn(e,t){return D.jsxs(D.Fragment,{children:[e&&D.jsxs("span",{children:[D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&D.jsxs("span",{children:[D.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",D.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function dr({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=Ce.useState(!1);Ce.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const c=Ce.useRef(null);Zt.useLayoutEffect(()=>{const n=c.current.closest(".ns-stamp"),l=n.parentElement,d=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=l.getBoundingClientRect(),g=d.getBoundingClientRect().top;if(!p.height)return;const v=(p.bottom-g+8)*l.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},m=new ResizeObserver(h);return m.observe(l),m.observe(d),h(),()=>m.disconnect()},[o]),Ce.useEffect(()=>{const n=c.current;let l;const u=()=>{clearTimeout(l),n.open&&(l=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(l),n.removeEventListener("toggle",u)}},[]),Ce.useEffect(()=>{function n(l){const u=c.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),r=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return D.jsx("div",{className:"ns-origin",children:D.jsxs("details",{ref:c,className:s?"ns-attention":void 0,children:[D.jsx("summary",{"aria-label":r,title:r,children:"ⓘ"}),D.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&D.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),D.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Jn[e.forecast.weather]:Jn[e.weather]+" 예시"]}),t,D.jsx("strong",{children:"자료 출처"}),D.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",D.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",D.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&D.jsxs("span",{children:[D.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",D.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&D.jsx(hs,{}),e.osm&&!f&&D.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Qn(f,e.forecast),e.terrain?.partial&&D.jsx("span",{children:"지형 일부 누락"}),e.terrain&&D.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function hr({canvas:e,action:t,onPress:s}){const o=Ce.useRef(null),[i,a]=Ce.useState(null);return Zt.useLayoutEffect(()=>{const c=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(c.querySelector(".ns-dial-slot"));f();const r=new MutationObserver(f);return r.observe(c,{subtree:!0,childList:!0}),()=>r.disconnect()},[e]),Zt.useLayoutEffect(()=>i?Ni(e,o.current):void 0,[e,i]),i&&Io.createPortal(D.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:c=>c.stopPropagation(),onClick:s,children:D.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((c,f)=>D.jsx("b",{style:{"--turn":f*90+"deg"},children:D.jsx("i",{children:c})},c)),D.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[D.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),D.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function pr({category:e}){switch(e){case"station":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),D.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),D.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),D.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function mr({canvas:e,state:t,dimensions:s,onWake:o}){const i=Ce.useRef(null),[a,c]=Ce.useState(null),f=a?.data===t?.data?a?.name:null,r=Ce.useRef(t?.data),n=Ce.useRef(o);Zt.useLayoutEffect(()=>{r.current=t?.data,n.current=o}),Zt.useLayoutEffect(()=>qi(e,i.current,{onExpand:d=>c(d?{data:r.current,name:d}:null)}),[e]),$s(!!f,()=>{ba(e),c(null)},{esc:!0}),Zt.useLayoutEffect(()=>{f||ba(e),Hi(e),n.current?.()},[e,f,t,s]);const l=Ce.useMemo(()=>lo(t,...s),[t,s]),u=Ce.useMemo(()=>l.filter((d,h)=>l.findIndex(m=>m.name===d.name)===h),[l]);return D.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return D.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:D.jsxs(D.Fragment,{children:[D.jsx(pr,{category:d.category}),D.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?D.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?D.jsx("small",{children:d.range}):null]})},d.name)})})}function gr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[c,f]=i,r=Ce.useMemo(()=>us(e,o,t,c,f),[e,o,t,c,f]),n=Ce.useMemo(()=>ds(e,a,t),[e,a,t]),l=Ci(e),u=e.roads.filter(b=>b.bridge),[d,h]=Ce.useState(null),m=Ai(e,o,t,c,f),p=b=>b.map(([x,w])=>x+","+-w).join(" "),g=Ce.useRef(null),v=b=>{const x=new DOMPoint(b.clientX,b.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(x.x),-Math.round(x.y)];if(na(e,w))return h(e);h(null),s(w)};return D.jsxs(D.Fragment,{children:[D.jsxs("div",{className:"ns-plan",children:[D.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:b,east:x,north:w,south:M},z)=>D.jsx("rect",{x:b,y:-w,width:x-b,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,x)=>D.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+x)),e.roads.map((b,x)=>!b.bridge&&D.jsx("polyline",{points:p(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},x)),u.length>0&&D.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,x)=>D.jsx("polyline",{points:p(b.points),strokeWidth:b.width+1.8,stroke:xa.edge},"edge"+x)),u.map((b,x)=>D.jsx("polyline",{"data-bridge":"",points:p(b.points),strokeWidth:b.width,stroke:xa.deck},"deck"+x))]}),e.buildings.map((b,x)=>D.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},x)),D.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[D.jsx("rect",{x:-c/2,y:-f/2,width:c,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),D.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),D.jsx("circle",{r:"2",fill:"white"})]}),D.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[D.jsx("text",{x:"110",y:"-69",children:"↑ N"}),D.jsx("text",{x:"-120",y:"70",children:"50 m"}),D.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),D.jsx("div",{className:"ns-credit",children:Qn(!0,!1)})]}),(r.building||r.road||r.bridge)&&D.jsxs("div",{className:"ns-notice",role:"status",children:[r.road?"도로와 겹칠 수 있습니다. ":"",r.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",r.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":r.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!r.building&&!r.road&&!r.bridge&&e.buildings.length>0&&D.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),D.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&D.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&D.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),D.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),D.jsxs("div",{className:"nr-row",children:[D.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),D.jsx("button",{type:"button",onClick:()=>{h(null),s(ut)},children:"중심 복원"})]})]})}function cu({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:c,hidden:f,close:r,clearRef:n,onLight:l,photoMode:u}){const[d,h]=Ce.useState(""),[m,p]=Ce.useState([]),[g,v]=Ce.useState(En),b=!!g.city&&!d.trim(),x=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=Ce.useRef(null);Ce.useEffect(()=>()=>w.current?.abort(),[c,o]);const[M,z]=Ce.useState(null),[k,y]=Ce.useState(null),[S,C]=Ce.useState(ut),[A,U]=Ce.useState(null),j=Ce.useMemo(()=>mi(k,S),[k,S]),[F,I]=Ce.useState("now"),[L,W]=Ce.useState("now"),[_,V]=Ce.useState("clear"),[N,Y]=Ce.useState(null),[J,fe]=Ce.useState(!0),he=Ce.useMemo(()=>kn(j,S,N),[j,S,N]),ue=he??N??180,ke=Ce.useMemo(()=>fr(j,S,M),[j,S,M]),[Me,le]=Ce.useState(null),[je,ae]=Ce.useState(""),[T,E]=Ce.useState(""),[ne,Se]=Ce.useState(null),[O,ve]=Ce.useState(null),[xe,Pe]=Ce.useState(null),G=Ce.useRef(null),te=Ce.useRef(null),q=Ce.useRef(null),[se,pe]=Ce.useState(!1);Zt.useImperativeHandle(t,()=>X);function ze(K,de=O){const we=K.read();K.overview(de)&&(q.current||(q.current=we),pe(!0))}function R(K){return!q.current||!K?.move(q.current)?!1:(q.current=null,pe(!1),!0)}Ce.useEffect(()=>{if(!(!se||f||u||!O?.data))return or(window,()=>a.current?.review,R)},[a,se,f,u,O?.data]);const Z=()=>a.current?.review,ce=vo.address||!!o,ge=()=>{w.current?.abort(),G.current?.abort(),G.current=null,E("")};function Q(){R(Z()),ge(),ve(null),Pe(null),Z()?.site.apply(null)}Ce.useEffect(()=>{if(!O?.data)return;const K=a.current?.review?.element;if(!K)return;const de=()=>{const we=a.current?.review;we?.element===K&&Pe(we.site.summary())};return K.addEventListener("neo-site-layout",de),de(),()=>K.removeEventListener("neo-site-layout",de)},[a,O?.data]),Ce.useEffect(()=>{n.current=Q}),Ce.useEffect(()=>{u&&R(a.current?.review)},[a,u]),Ce.useEffect(()=>()=>{n.current=null,G.current?.abort()},[n]);function P(K){B(),h(K),w.current=Mi(K,g,o,de=>{!de[0].exact&&(!de[0].regional||de[0].lot)&&p(de)})}function B(){Q(),Y(null),U(null),p([]),y(null),z(null),C(ut),le(null),ae("")}function $(K){B(),U(K),g.province||h(K.label||K.latitude.toFixed(6)+", "+K.longitude.toFixed(6))}async function H(K,de){ge();const we=new AbortController;G.current=we,E(K),ae("");try{const Ne=await de(we.signal);we.signal.aborted||Ne()}catch(Ne){we.signal.aborted||ae(Ne instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ne.message||"지금은 불러올 수 없습니다.")}finally{G.current===we&&ge()}}async function X(K,de,we,Ne,Le,_e){s?.();const Be={...K,bearing:kn(K.data)??180,season:"now",day:"now",offset:ut,weather:"clear"},st=await gi(Z,Le,rt=>rt.site.apply(sn(Be)));if(Le.aborted||!st)return;const{pin:bn,regional:yn}=Be;(Be.data?.extra?.length||Be.data?.places?.length&&lo(Be,...st.dimensions).some(rt=>rt.kind!=="road"&&rt.distance<100))&&ze(st,Be),_e&&e?.(_e),v(we),Y(null),C(ut),h(we.province?Ne:de||bn.latitude.toFixed(6)+", "+bn.longitude.toFixed(6)),U({...bn,addressPin:Be.addressPin,regional:yn,osm:Be.osm,officialAddress:Be.officialAddress}),fe(!yn),y(Be.data),z(Be.terrain),le(Be.forecast),ve(Be),Pe(st.site.summary()),l(st.light()),ae(yn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Be.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Be.data?!Be.detail&&!Be.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ee(){if(B(),v(En),h(""),!navigator.geolocation)return ae("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");H("위치 확인 중",async()=>{const K=await new Promise((Ne,Le)=>navigator.geolocation.getCurrentPosition(Ne,()=>Le(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),de=ma(K.coords.latitude+", "+K.coords.longitude);if(!de)throw new Error("국내 위치만 지원합니다.");const we=ki(de,K.coords.accuracy);return()=>{we.exact?(U(we),h(de.latitude+", "+de.longitude)):p([we]),ae(we.label+" · 지도에서 위치를 확인해 주세요.")}})}function ie(K){const de=K||d;te.current?.querySelector('input[type="search"]')?.blur();const we=!g.province&&ma(de,{allowCenter:!1});if(we)return $(we);B(),H("주소 찾는 중",async Ne=>{const Le=await Si(de,Ne,o,g),[_e]=Le;if(Le.length===1&&!_e.confirmPlace&&!_e.regional&&!_e.missingRoads?.length&&(_e.source!=="Esri_KR"||_e.singleBuilding)){const Be=await xo(_e,Ne,F==="now"&&L==="now"&&_==="clear",!0,!0);return()=>{U(_e),y(Be.data),fe(!0),z(Be.terrain),le(Be.forecast),Ae({...Be,offset:ut,bearing:kn(Be.data)??180,season:F,day:L,weather:_})}}return()=>{p(Le),Le.length?Le[0].warning&&!(Le[0].lot&&Le[0].verifyOnMap)?ae(Le[0].warning):Le[0].regional&&!b&&ae("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):ae("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function oe(K){Se(null),H("현장 이동 중",async de=>{const we=await xo(K,de,F==="now"&&L==="now"&&_==="clear",!0,!0);return()=>{U(K),fe(!0),C(ut),y(we.data),z(we.terrain),le(we.forecast),v(En),p([]),h(K.label||K.latitude.toFixed(6)+", "+K.longitude.toFixed(6)),Ae({...we,offset:ut,bearing:N??kn(we.data)??180,season:F,day:L,weather:_})}})}function re(){H("주변 지도 읽는 중",async K=>{const[de,we]=await Promise.allSettled([Ri(A,K),Ii(A,{signal:K})]);if(de.status==="rejected")throw de.reason;const Ne=de.value,Le=[];return zi(Ne)?(we.status==="rejected"&&Le.push("먼 지형은 불러오지 못했습니다."),()=>{y(Ne),z(we.value||null),fe(!0),C(ut),S!==ut&&le(null),ae(Le.join(" "))}):()=>ae(Ne.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ye=A&&vi(A,S);function be(){Q(),le(null),H("예보 확인 중",async K=>{const de=await da(ye,{signal:K,accepted:!0});return()=>{le(de),W("now"),I("now")}})}Ce.useEffect(()=>{c||ge()},[c]);function Ue(){if(!A&&(d.trim()||g.province||m.length)){if(!m.length)return ie();const de=te.current?.querySelector(".ns-options");de?.scrollIntoView({block:"nearest"}),de?.querySelector("button")?.focus({preventScroll:!0});return}if(A&&!k&&!Me&&!O)return H("선택한 현장 불러오는 중",async de=>{const we=await xo(A,de,A.regional||F==="now"&&L==="now"&&_==="clear",!1,!0);return()=>{y(we.data),fe(!A.regional),z(we.terrain),le(we.forecast),Ae({...we,osm:we.osm||A.osm,offset:ut,bearing:kn(we.data,ut,N)??N??180,season:F,day:L,weather:_})}});if(Me&&Me.expiresAt<=Date.now())return le(null),ae("예보가 만료되었습니다. 다시 조회해 주세요.");const K={officialAddress:A?.officialAddress||A?.source==="Esri_KR",addressPin:pa(A),regional:!!A?.regional,osm:A?.osm||A?.source==="OpenStreetMap",pin:ye||{latitude:36.8,longitude:127},bearing:ue,season:F,day:L,weather:_,data:J?j:null,terrain:J?M:null,offset:S,forecast:Me};O?.detail&&K.data&&O.data===K.data&&O.offset===K.offset&&O.pin?.latitude===K.pin.latitude&&O.pin?.longitude===K.pin.longitude&&O.forecast===K.forecast&&O.terrain===K.terrain&&O.season===K.season&&O.day===K.day&&O.weather===K.weather&&(K.detail=O.detail),Ae(K)}function Ae(K){const de=Z();if(!de)return ae("3D 화면을 준비 중입니다.");try{const we=sn(K);de.site.apply(we),K.data&&(!O?.data||se&&(K.data!==O.data||K.offset!==O.offset||K.bearing!==O.bearing))&&ze(de,K),K.data||R(de),ve(K),Pe(de.site.summary()),l(de.light()),K.detail&&G.current&&(G.current=null,E("")),r()}catch{Q(),ae("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Ce.useEffect(()=>{if(!O?.detail||c)return;let K=!1;const de=ir(O.detail,()=>a.current?.review?.site,({forecast:we,terrain:Ne,data:Le=O.data,detail:_e=null})=>{if(K||!a.current?.review)return;const Be={...O,detail:_e,forecast:we,terrain:Ne,data:Le};try{a.current.review.site.apply(sn(Be),!0),Le!==O.data&&(y(Le),Pe(a.current.review.site.summary())),le(we),z(Ne),ve(Be),_e||ae(we?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const st={...O,detail:_e};a.current.review.site.apply(sn(st)),ve(st),ae(_e?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{K=!0,de()}},[a,O,c]),Ce.useEffect(()=>{if(!O)return;const K=new AbortController;let de=!1;async function we(){if(!(document.hidden||de||K.signal.aborted)){de=!0;try{let Le=O;if(O.forecast)try{const _e=await da(O.pin,{signal:K.signal,accepted:!0});if(K.signal.aborted)return;(_e.time!==O.forecast.time||_e.expiresAt!==O.forecast.expiresAt)&&(Le={...O,forecast:_e},ve(Le),le(Be=>Be===O.forecast?_e:Be))}catch{if(K.signal.aborted)return;if(le(null),O.data){const _e={...O,forecast:null};a.current?.review?.site.apply(sn(_e)),ve(_e),ae("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else R(a.current?.review),ve(null),a.current?.review?.site.apply(null),ae("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Le.day==="now"||Le!==O)&&a.current?.review?.site.apply(sn(Le),!0)}catch{R(a.current?.review),ve(null),ae("현장을 다시 적용해 주세요.")}finally{de=!1}}}const Ne=setInterval(we,6e4);return document.addEventListener("visibilitychange",we),()=>{clearInterval(Ne),K.abort(),document.removeEventListener("visibilitychange",we)}},[a,O]);const me=(K,de,we,Ne)=>D.jsx("div",{className:"ns-choices",role:"group","aria-label":K,children:Object.entries(de).map(([Le,_e])=>D.jsx("button",{type:"button","aria-pressed":String(we)===Le,onClick:()=>Ne(Le),children:_e},Le))}),[Ve,We]=Z()?.dimensions||[],qe=Ce.useMemo(()=>O?.data?.full&&Ve&&We?us(O.data,O.bearing,O.offset,Ve,We):null,[O,Ve,We]),$e=xe?.cutRoads||qe?.road,Xe=xe?.omitted||qe?.building,Ke=xe?.cutBridges||qe?.bridge,pt=Ke?$e?"도로·교량":"교량":"도로",ot=Ce.useMemo(()=>ds(O?.data,O?.addressPin,O?.offset),[O]),St=Z()?.bounds(),Ut=!!(O&&A&&!u&&!O.regional&&!f&&!T);return Ce.useEffect(()=>(ha(Ut?()=>Se([{...O.pin,label:"현재 현장",addressPin:O.addressPin,osm:O.osm,officialAddress:O.officialAddress}]):null),()=>ha(null)),[Ut,O]),D.jsxs(D.Fragment,{children:[ne&&O&&!f&&D.jsx(xi,{api:a,bearing:O.bearing,points:ne,initialIndex:0,onPick:oe,onClose:()=>Se(null)}),O?.data?.places?.length>0&&!u&&St&&Z().element.parentElement&&Io.createPortal(D.jsx(mr,{canvas:Z().element,state:O,dimensions:Z().dimensions,onWake:()=>Z()?.site?.wake?.()}),Z().element.parentElement),O&&!f&&St&&Z().element.parentElement&&Io.createPortal(D.jsxs("div",{className:"ns-stamp","data-bearing":O.bearing,"data-buildings":O.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,St.width-24)+"px"},children:[O.data&&!u&&D.jsx(hr,{canvas:Z().element,action:se?"내 건물 확대":"주변 조감도",onPress:()=>se?R(Z()):ze(Z())}),D.jsxs(dr,{canvas:Z().element,shown:O,overlap:!!($e||Ke||Xe),children:[O.data?.missing||O.data?.truncated||!O.data&&O.emptyMap?D.jsx("span",{className:"ns-risk",children:O.emptyMap?"지도 자료 없음":O.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,$e||Ke||Xe?D.jsx("span",{className:"ns-risk",children:$e||Ke?pt+" 겹침 가능 · "+(Xe?"건물 겹침 가능":Ke?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ot?D.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),Z().element.parentElement),c&&D.jsxs("div",{className:"ns-editor",ref:te,children:[D.jsxs("div",{className:"nr-row",children:[D.jsx("b",{children:"현장 위치"}),O?.data&&!u&&D.jsx("button",{type:"button",onClick:()=>{se?R(Z()):ze(Z()),r()},children:se?"내 건물 확대":"주변 조감도"}),D.jsx("button",{type:"button",onClick:ee,children:"내 위치"})]}),D.jsx(bi,{region:g,onChange:K=>{B(),v(K),h("")}}),D.jsxs("div",{className:"ns-search",children:[D.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:yi(g),onKeyDown:K=>{K.key==="Enter"&&!K.nativeEvent.isComposing&&(d.trim()||b)&&!T&&(K.preventDefault(),ie())},onChange:K=>P(K.target.value)}),D.jsx(Ys,{label:"주소",disabled:!!T,onText:P},JSON.stringify([g.province,g.city,g.town,T,d])),!x&&D.jsx("button",{type:"button",disabled:!d.trim()&&!b||!!T,onClick:()=>ie(),children:b?"지도":ce?"검색":"위치 설정"})]}),m.length>0&&D.jsx(wi,{api:a,bearing:N,openMap:b&&m[0]?.regional,points:m,onPick:$,onDirect:oe,editor:!0,onAlternate:K=>{const de=g.town&&(!/[읍면]$/.test(g.town)||g.village)?K.number:K.address;h(de),ie(de)}}),(g.province||m[0]?.regional||A?.regional)&&D.jsx(hs,{}),m[0]?.source==="OpenStreetMap"&&Qn(!0,!1),D.jsxs("details",{children:[D.jsx("summary",{children:"주소로 위치 찾기"}),D.jsx("small",{children:vo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),D.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),D.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),D.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:K=>{const de=K.target.files[0];de&&(B(),i(null),H("주소록 확인 중",async()=>{if(de.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const we=JSON.parse(await de.text());if(!Array.isArray(we)||!we.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(we),ae("주소록 "+we.length+"건을 열었습니다.")}}))}})]}),A&&D.jsxs(D.Fragment,{children:[D.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),D.jsxs("div",{className:"nr-grid two",children:[!A.regional&&D.jsx("button",{type:"button",disabled:!!T,onClick:re,children:"주변 지도 보기"}),vo.weather&&D.jsx("button",{type:"button",disabled:!!T,onClick:be,children:"현재 예보 조회"})]})]}),T&&D.jsx("div",{role:"status",children:T}),je&&D.jsx("div",{role:"status",className:"ns-notice",children:je}),k&&D.jsxs(D.Fragment,{children:[Ve&&We?D.jsx(gr,{addressPin:pa(A),data:j,offset:S,setOffset:K=>{ge(),le(null),C(K)},bearing:ue,dimensions:[Ve,We]}):D.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&D.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),D.jsxs("label",{children:[D.jsx("input",{type:"checkbox",checked:J,onChange:K=>fe(K.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),D.jsxs("b",{children:["건물 정면",he!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),D.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[he!=null&&D.jsx("button",{type:"button","aria-pressed":N==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((K,de)=>D.jsx("button",{type:"button","aria-pressed":(he==null?ue:N)===de*90,onClick:()=>Y(de*90),children:K},K))]}),ke&&D.jsx("small",{className:"ns-street",children:ke}),k&&he==null&&D.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",D.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:K=>Y(+K.target.value)})]}),D.jsx("b",{children:"계절과 시간"}),me("계절",{now:"현재",...ur},F,K=>{I(K),le(null)}),me("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},L,W),D.jsx("b",{children:"날씨"}),me("날씨",Jn,Me?"":_,K=>{V(K),le(null)}),Me&&D.jsxs("div",{className:"ns-forecast",children:[D.jsxs("b",{children:[Jn[Me.weather]," · ",Me.temperature," °C · 풍속 ",Me.wind," m/s"]}),D.jsxs("small",{children:[Me.time.replace("T"," ")," 한국 시각부터 ",Me.periodHours,"시간 예보 · 강수량 ",Me.precipitation,"mm"]}),Qn(!1,!0)]}),D.jsxs("small",{children:["한국 시각 기준 · ",A?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",J&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),xe&&O?.data===j&&J&&O.bearing===ue&&O.offset===S&&D.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",xe.buildings,"개",xe.illustrated?" · 대장 면적 기반 배치 추정 "+xe.illustrated+"개":""," · 겹친 윤곽 ",xe.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",xe.cutRoads,"곳",xe.cutBridges?" · 교량 "+xe.cutBridges+"곳":""]}),D.jsxs("div",{className:"ns-actions",children:[D.jsx("button",{type:"button",onClick:()=>{B(),v(En),i(null),h(""),W("now"),I("now"),V("clear"),l(Z()?.light()),r()},children:"기본 복원"}),D.jsx("button",{type:"button",disabled:!!T,onClick:Ue,children:"3D에 적용"})]})]})]})}const gs=14,Et=34,eo=135,un=1.24,vs=e=>e/2+(e<=6?2.1:4.6);function Eo(e,t,s,o,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Et)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let c=2;c<=Et-2;c++){const f=c/Et,r=s(e.en.map((n,l)=>n+(t.en[l]-n)*f),1.14);if(!r||e.top+(t.top-e.top)*f-2.48*f*(1-f)-r.y<5)return}const a=new Je(0,1,0);for(let c=0;c<e.studs.length;c++){const f=e.studs[c],r=t.studs[c];let n=new Je(f[0],e.top,f[2]);for(let l=1;l<=i;l++){const u=l/i,d=new Je(f[0]+(r[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(r[2]-f[2])*u),h=d.clone().sub(n),m=h.length(),p=new Js().setFromUnitVectors(a,h.normalize()),g=d.clone().lerp(n,.5);o.push([g.x,g.y,g.z,.032,m,.032,0,2698545,!1,p]),n=d}}return!0}const Sn=(e,t)=>e[0]-t[0]||e[1]-t[1],It=e=>e[0]+","+e[1],vr=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],c=s[1]-t[1];return o*a+i*c>0&&Math.abs(o*c-i*a)<1e-7},xr=Math.tan(Math.PI/8);function Lo(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],c=s[1]-t[1],f=o*a+i*c;return f>0&&Math.abs(o*c-i*a)<=f*xr}const br=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function _o(e){return xs(e)}const yr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function wr(e,t){return!yr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function Mr(e){if(e.roads.length<2)return e;const t=new Map;if(xs(e.roads,t,e.full?.roads),!t.size)return e;function s(i){const a=new Set,c=[];for(const f of i){const r=t.get(f);r?a.has(r)||(a.add(r),c.push(r)):c.push(f)}return c}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function xs(e,t,s){const o=[],i=new Map;for(const r of e){if(!r?.points?.length||!r.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const n=[];for(const u of r.points){const d=n.at(-1);(!d||Sn(d,u))&&n.push(u)}if(n.length<2)continue;const l={...r,points:n,sourceRoad:r};o.push(l);for(const u of[0,n.length-1]){const d=It(n[u]);i.has(d)||i.set(d,[]),i.get(d).push({row:l,i:u})}}for(const{points:r}of o)for(let n=1;n<r.length-1;n++)i.delete(It(r[n]));if(s&&s.length>e.length){const r=new Set(e);for(const n of s)if(!r.has(n))for(const l of n.points)i.get(It(l))?.some(u=>u.row.bridge)&&i.delete(It(l))}const a=new Map;for(const r of i.values()){if(r.length!==2)continue;const[n,l]=r;if(n.row===l.row||!br(n.row,l.row)||t&&!wr(n.row,l.row))continue;const u=({row:d,i:h})=>d.points[h?h-1:1];Lo(u(n),n.row.points[n.i],u(l))&&a.set(It(n.row.points[n.i]),r)}const c=new Set,f=[];for(const r of o){if(c.has(r))continue;const n=a.has(It(r.points[0]));if(n&&a.has(It(r.points.at(-1)))||t&&!n&&!a.has(It(r.points.at(-1))))continue;const l=[];let u=r,d=n;const h=[];for(;u&&!c.has(u);){c.add(u),l.push(u.sourceRoad);const p=d?u.points.slice().reverse():u.points;for(const v of p){const b=h.at(-1),x=h.at(-2);b&&!Sn(b,v)||(x&&vr(x,b,v)&&Math.hypot(v[0]-x[0],v[1]-x[1])<2e3&&h.pop(),h.push(v))}const g=a.get(It(p.at(-1)))?.find(v=>v.row!==u);u=g?.row,d=!!g?.i}Sn(h[0],h.at(-1))>0&&h.reverse();const m={...r.sourceRoad,points:h};if(t){if(l.length>1)for(const p of l)t.set(p,m)}else f.push(m)}if(!t){for(const r of o)c.has(r)||f.push(r.sourceRoad);return f.sort((r,n)=>Sn(r.points[0],n.points[0])||Sn(r.points.at(-1),n.points.at(-1))||r.width-n.width)}}function kr(e){if(!e.some(i=>i[8]))return new Fo;const t=new Fo(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),c=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(c));if(!f)continue;const r=Math.hypot(a,c);s.setX(i,f*a/r),s.setZ(i,f*c/r),o.getY(i)||o.setXYZ(i,a/r,0,c/r)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function bs(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),c=e.get(s.line)||[];for(const f of[-1,1]){const r=o+f*s.r/i,n=Math.min(1.5,.38*s.r);r<-n||r>t.length+n||c.push({c:t,side:f,at:r,half:a})}c.length&&e.set(s.line,c)}function Sr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:c,normalB:f,side:r,width:n}=e,l=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(x,w=l)=>x.map((M,z)=>M-r*(n/2+.15)*w[z]),d=u(i,c),h=u(a,f),[m,p]=s(d),[g,v]=s(h),b=[];for(const x of t){if(x.side!==r)continue;const{c:w,at:M,half:z}=x,k=(g-m)*w.dz-(v-p)*w.dx;if(Math.abs(k)<.76*Math.hypot(g-m,v-p)||Math.abs(k)<.01)continue;const y=((w.x-m)*w.dz-(w.z-p)*w.dx)/k,S=(m-w.x+(g-m)*y)*w.dx+(p-w.z+(v-p)*y)*w.dz;if(Math.abs(S-M)>1.6)continue;const C=y*o,A=z*o/Math.abs(k);if(C+A+1.2<0||C-A-1.2>o)continue;const U=d.map((I,L)=>I+(h[L]-I)*y),j=(h[0]-d[0])/o,F=(h[1]-d[1])/o;b.push({lo:C-A,hi:C+A,point:U,tx:j,tz:F})}return b}function zr(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:c,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const r=Math.hypot(c,f);for(let n=1;n<e.points.length;n++){const[l,u]=e.points[n-1],d=e.points[n][0]-l,h=e.points[n][1]-u,m=d*f-h*c;if(!m||Math.abs(m)<.5*r*Math.hypot(d,h))continue;const p=((a[0]-l)*f-(a[1]-u)*c)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const g=((a[0]-l)*h-(a[1]-u)*d)/m;if(Math.abs(g)<=(i-o)/2)return!0}return!1})}function Cr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const c of[i-1.2,i,a,a+1.2])c>.001&&c<t-.001&&s.push(c);function o(i){let a=0;for(const{lo:c,hi:f}of e)a=Math.max(a,1-Math.max(c-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const Fe=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Ar=new Set(["school","university","kindergarten","college"]),jr=new Set(["civic","government","public","hospital","train_station"]),Ur=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),ys=new Set(["greenhouse","glasshouse"]),ws=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ms=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),ks=new Set(["retail","supermarket","commercial","office","hotel"]),Vo=new Set(["factory","industrial","manufacture"]),No=new Set(["warehouse","hangar","shed"]);function Pr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(Gt(e))/2,span:t}}function Ss(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,c=0,f=e.shops?.length||0,r=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=Pr(d?.points),g=Number(d?.height)||0,v=Number(d?.floors||d?.levels||d?.housingFloors)||0,b=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(x=>Ge(x,d.points[0],!0)===0);(g>=16||v>=5)&&r++,d?.industrial===!0||Vo.has(h)||No.has(h)||!d?.residential&&(b||!h&&v<=3&&(!g||g<=15)&&(p>=20&&m>=240||(v===1||!v&&g>0&&g<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):ys.has(h)||ws.has(h)?(a++,n+=m):Ms.has(h)||d?.residential&&v>0&&v<=3?(c++,n+=m):ks.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(c+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&r<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&c>=1)&&r<=2&&f<4?"rural":t.length>=3||f>0||r>0?"urban":null}function Br(e,t,{kind:s,levels:o,hall:i,district:a,area:c=0,span:f=0,inIndustrialZone:r=!1}={}){const n=Fe,l=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(ys.has(l))return n.greenhouse;if(ws.has(l))return n.barn;if(Ur.has(l))return n.religious;if(Ar.has(l))return n.school;if(jr.has(l))return n.civic;if(e.industrial===!0)return No.has(l)?n.warehouse:Vo.has(l)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(l==="apartments")return n.apartment;if(Ms.has(l))return n.house;if(l==="office"||l==="hotel")return o<=4?n.shop:n.other;if(ks.has(l))return n.shop;if(l==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(No.has(l))return n.warehouse;if(Vo.has(l))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(r||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||c>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&c>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const zs=new Set(["primary","secondary","tertiary"]),Cs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Rr=new Set(["asphalt","paved"]),Ir=new Set(["driveway","parking_aisle","alley"]),Fr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),to=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),jn=e=>e!=null&&!["no","false","0"].includes(String(e));function Dr(e){return e.frontage===!1?!1:(zs.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!jn(e.bridge)&&!jn(e.tunnel)&&!e.tracktype&&!jn(e.ramp)&&!jn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Cs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function To(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function bo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?To(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&To(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Er(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(to))continue;let a=0,c=0;for(const[n,l]of i)a+=n,c+=l;const f=Number(o.floors??o.levels??o.housingFloors)||0,r=Fr.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,c/i.length,r])}return t}function Lr(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))to(s?.point)&&t.push(s.point);return t}function _r({a:e,dx:t,dy:s,length:o},i,a){let c=0,f=0;for(const[r,n,l]of i){const u=r-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++c>=3)return!0;l&&f++}}return!!(c>=2&&(f>=1||a.some(([r,n])=>{const l=r-e[0],u=n-e[1],d=l*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*l)<=48})))}function Vr({line:e,a:t,dx:s,dy:o,length:i},a,c){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Ir.has(e.service)||e.surface&&!Rr.has(e.surface)||a.length<6)return!1;let f=0,r=0,n=0;for(const[l,u,d]of a){const h=l-t[0],m=u-t[1],p=h*s+m*o,g=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&g<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&g<=36&&r++)}return!!(a.length>=10&&f>=6&&r>=3||f>=4&&r>=2&&(n>=2||c.some(([l,u])=>{const d=l-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function Nr(e,t){const{line:s,a:o,dx:i,dy:a,length:c}=e;let f=0,r;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const l=n.a[0]-o[0],u=n.a[1]-o[1],d=l*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(c,Math.max(d,h));if(p<=m)continue;const g=p-m<Math.min(4,.6*c,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const v=((m+p)*.5-d)/(h-d),b=i*u-a*l+v*n.length*(i*n.dy-a*n.dx),x=(s.width+n.line.width)*.5;if(Math.abs(b)<x*.55||Math.abs(b)>x+10)continue;const w=b>0?1:2;if(g){const M=r;if(r={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||M.span+p-m<c-1e-8)continue}f|=w}return f}function Tr(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Wr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Er(t),o=Lr(e.shops),i=Ss(e)==="urban",a=[],c=[];let f=2048;const r=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!Dr(u)||!Array.isArray(u.points))continue;const d=bo(u,1),h=bo(u,-1),m=d!==null||h!==null;(d||h?r:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of r.concat(n).slice(0,130)){const h=jn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!to(p)||!to(g))continue;const v=g[0]-p[0],b=g[1]-p[1],x=Math.hypot(v,b);x>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:g,dx:v/x,dy:b/x,length:x})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:g,explicit:v}=u,b=d.lanes>=4&&d.width>=10&&(Cs.has(d.surface)||!d.surface&&i),x=zs.has(d.roadClass)&&d.width>=5&&(b||_r(u,s,o)),w=i&&Vr(u,s,o);if(!v&&!x&&!w)continue;const M=Nr(u,a),z=d.width>=10||d.lanes>=4?2.4:!v&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const k of[1,-1]){if(M&(k>0?1:2)||bo(d,k)===!1)continue;const y=To(d,k)??z,S=k*(d.width*.5+y*.5+.15),C=([j,F])=>[j-g*S,F+p*S],A={a:C(h),b:C(m),width:y,owner:d,side:k},U=l.get(k);if(U?.line===d&&Tr(U,{...u,edge:A},S),l.set(k,{...u,edge:A}),c.push(A),c.length===384)return c}}return c}const wa=e=>Number.isFinite(e)&&Math.abs(e)<=Mt+.01,Or=e=>Array.isArray(e)&&e.length===2&&wa(e[0])&&wa(e[1]),aa=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Or),yo=e=>aa(e,3)&&Math.abs(Gt(e))>2,wo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],no=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Wo=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Gr({latitude:e,longitude:t}={}){const s=[[0,-Mt],[0,Mt],[1,-Mt],[1,Mt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,c=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(c)-c)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,c])=>Math.abs(o[a]-c)<.05&&Math.abs(i[a]-c)<.05)}function $n(e,t,s,o){const i=no(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,c=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*c,r=u=>(u[0]-t[0])*c-(u[1]-t[1])*a,n=f(e.a),l=f(e.b);return Math.min(n,l)>=-1.5&&Math.max(n,l)<=i+1.5&&Math.abs(n-l)>=.96*no(e.a,e.b)&&Math.max(Math.abs(r(e.a)),Math.abs(r(e.b)))<=o}function Hr(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const c of t){if(!["wall","fence"].includes(c.kind))continue;const f=Wo(c.a,c.b,.5);for(const r of s){const n=r.points;if(a-=n.length,a<0)return;if(r.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&$n(c,d,m,8)}))continue;const l=Ge(r,f,!0);if(l<.25||l>64)continue;i.every(d=>!aa(d?.points,2)||(a-=d.points.length,a<0)?!1:Ge(d,f,!1)>(Math.sqrt(l)+(d.width/2||2.5)+.5)**2)&&(c.residential=!0);break}}}function qr(e){const t=[],s=Gr(e?.origin||{}),o=new Set;let i=1600;function a(n,l,u,d=!1,h,m=!1,p=!1){const g=no(n,l);if(g<.5||g>i||t.length>=160||s(n,l))return;const v=[n,l].map(b=>b.map(x=>Math.round(x*10)).join(",")).sort().join("/");o.has(v)||(o.add(v),i-=g,t.push({a:n.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of wo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!aa(n.points,2)))for(let l=1;l<n.points.length;l++){if(n.inferred){const u=n.points[l-1],d=n.points[l];if(s(u,d)||t.some(h=>$n(h,u,d,1.6)||$n({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[l-1],n.points[l],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const c=wo(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!yo(n.points))return!1;const l=n.housingFloors??n.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Gt(n.points))>=240});if(!c.length)return t;if(!e.estates?.length)return Hr(e,t,c,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let r=5e5;for(const n of wo(e.estates,20)){if(!yo(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:l,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(yo))continue;const d=u.reduce((m,p)=>m+p.length,l.length),h=m=>(r-=d,r>=0&&Ge(n,m,!0)===0);if(!c.some(m=>m.points.every(h))){if(r<0)break;continue}for(let m=0;m<l.length;m++){const p=l[m],g=l[(m+1)%l.length],v=no(p,g);if(s(p,g))continue;for(const y of f)!y.residential&&$n(y,p,g,1.5)&&(y.residential=!0);if(v<6||t.length>=160||i<.5)continue;const b=(g[0]-p[0])/v,x=(g[1]-p[1])/v,w=y=>(y[0]-p[0])*b+(y[1]-p[1])*x,M=y=>Math.abs((y[0]-p[0])*x-(y[1]-p[1])*b)<1.5;if(t.some(y=>M(y.a)&&M(y.b)&&Math.min(w(y.a),w(y.b))<v&&Math.max(w(y.a),w(y.b))>0))continue;const z=Math.ceil(v/32),k=Math.min(3,v*.2)/v;for(let y=0;y<z&&(a(Wo(p,g,y/z+k),Wo(p,g,(y+1)/z-k),"hedge",!0),!(t.length>=160||i<.5));y++);}}return t}const Xr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Ma=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ka=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Yr(e,t,s,o,i,a){const c=a*a;for(const f of e){const r=f.b[0]-f.a[0],n=f.b[1]-f.a[1],l=Math.hypot(r,n);if(l<.4||Math.abs((r*o+n*i)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*r+(s-f.a[1])*n)/(l*l))),d=f.a[0]+r*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=c)return!0}return!1}function $r(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const c=a.b[0]-a.a[0],f=a.b[1]-a.a[1],r=c*c+f*f;if(r<.01)continue;const n=((o-a.a[0])*c+(i-a.a[1])*f)/r;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Kr(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let c=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||c<4)break;if(!f||f.bridge||f.tunnel||!Xr.has(f.roadClass)||Ma.has(f.highway)||Ma.has(f.subclass))continue;const r=Number(f.width);if(!Number.isFinite(r)||r<3.5||r>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=r*.5;for(let l=1;l<f.points.length&&a.length<96&&c>=4;l++){const u=f.points[l-1],d=f.points[l];if(!ka(u)||!ka(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const g=h/p,v=m/p,b=Math.max(1,Math.ceil(p/6));for(const x of[1,-1]){const w=-v*x,M=g*x,z=[];for(let k=0;k<b;k++){const y=k/b,S=(k+1)/b,C=(y+S)*.5,A=u[0]+h*C,U=u[1]+m*C;if(Math.max(Math.abs(A),Math.abs(U))>Mt-4)continue;const j=$r(s,f,x,A,U),F=i(A+w*n,U+M*n),I=i(A+w*(n+j+4.5),U+M*(n+j+4.5)),L=i(A+w*(n+j+9),U+M*(n+j+9));if(![F,I,L].every(Number.isFinite))continue;const W=L-F,_=I-F;let V=null,N=0,Y=0;if(W>=2&&_>=.65?(V="retaining",N=n+(j>0?j+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(W*10)/10))):W<=-2&&_<=-.65&&j===0&&(V="guardrail",N=n+.36,Y=.83),!V)continue;const J=A+w*N,fe=U+M*N;if(Yr(o,J,fe,g,v,2.4))continue;const he=z[z.length-1];he&&he.kind===V&&Math.abs(he.offsetDist-N)<.35&&Math.abs(he.t1-y)<1e-6?(he.t1=S,he.height=Math.max(he.height,Y)):z.push({t0:y,t1:S,kind:V,offsetDist:N,height:Y})}for(const k of z){if(a.length>=96||c<4)break;const y=(k.t1-k.t0)*p;if(y<4)continue;const S=Math.min(y,c),C=k.t0+S/p,A=[u[0]+h*k.t0+w*k.offsetDist,u[1]+m*k.t0+M*k.offsetDist],U=[u[0]+h*C+w*k.offsetDist,u[1]+m*C+M*k.offsetDist];c-=S,a.push({a:A,b:U,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function As(e,t,s,o,i=[0,0],a,c=null){const f=Wr(e),r=qr(e),n=[],l=c?Kr(e,c,f,r):[];if(!f.length&&!r.length&&!l.length)return n;const u=(y,S)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(S/2+.15):0,d=f.reduce((y,S)=>Math.max(y,S.width*.5+.75,u(S.normalA,S.width),u(S.normalB,S.width)),2),h=new Map,m=y=>Math.floor(y/14),p=e.full||e;let g=42e3,v=12e5;function b(y,S,C=!1,A=!1,U=!1,j=!1){const F=y.points;if(!F?.length)return;let I=1/0,L=1/0,W=-1/0,_=-1/0;for(const[Y,J]of F)I=Math.min(I,Y),W=Math.max(W,Y),L=Math.min(L,J),_=Math.max(_,J);const V=S+d,N={row:y,r:S,closed:C,gate:A,building:U,road:j,cost:F.length+(y.holes||[]).reduce((Y,J)=>Y+J.length,0)};for(let Y=m(I-V);Y<=m(W+V);Y++)for(let J=m(L-V);J<=m(_+V);J++){if(--g<0)return;const fe=Y*100+J;h.has(fe)||h.set(fe,[]),h.get(fe).push(N)}}for(const y of p.roads||[])y.bridge||b(y,Math.min(20,y.width/2||2.5)+.33,!1,!1,!1,!0);for(const y of p.buildings||[])b(y,.32,!0,!1,!0);for(const y of e.extra||[])b(y,.32,!0,!1,!0);for(const y of p.land||[])["water","beach"].includes(y.kind)&&b(y,.3,!0);for(const y of e.gates||[])b({points:[y]},2.5,!1,!0);const x=new Set;for(const y of e.roads||[])!y.bridge&&Ge(y,i,!1)<(y.width/2)**2&&x.add(y);const w=(y,S,C,A,U,j=!1,F="walk",I=S)=>{const[L,W]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+S>Mt||na(e,y)||!x.has(C)&&Math.abs(L)<s/2+S+1&&Math.abs(W)<o/2+S+1)return!1;const _=F==="guardrail"||F==="retaining";for(const{row:V,r:N,closed:Y,gate:J,building:fe,road:he,cost:ue}of h.get(m(y[0])*100+m(y[1]))||[]){if(V===C||J&&F==="walk"||j&&fe)continue;if((v-=ue)<0)return!1;const ke=J?(V.points[0][0]-y[0])**2+(V.points[0][1]-y[1])**2:Ge(V,y,Y),Me=_&&he?Math.max(.5,N-.33+I+.08):N+S;if(ke<Me*Me&&!(U.length&&zr(V,A,U)))return!1}return!0},M=(y,S,C,A,U,j,F,I)=>{if(w(y,S,j,F,I))return C;if(!w(y,S,j,F,I,!0))return 0;const L=y[0]-A*(C*.5+.15),W=y[1]-U*(C*.5+.15),_=(h.get(m(y[0])*100+m(y[1]))||[]).filter(N=>N.building);for(const N of _)if((v-=N.cost)<0||Ge(N.row,[L,W],!0)<.22*.22)return 0;const V=[C,1.5,1.15,.85].filter((N,Y,J)=>N<=C&&(Y===0||J[Y-1]-N>.05));e:for(const N of V){const Y=(N+.15)*.5,J=L+A*Y,fe=W+U*Y;for(const he of _){if((v-=he.cost)<0)return 0;if(Ge(he.row,[J,fe],!0)<(Y+.12)**2)continue e}return N}return 0};let z=9e3;function k(y){const{a:S,b:C,owner:A,kind:U="walk",residential:j,side:F,normalA:I,normalB:L}=y,W=y.width??(U==="hedge"?.76:j?.5:.24),_=C[0]-S[0],V=C[1]-S[1],N=Math.hypot(_,V);if(!(N>.05))return;const Y=Math.ceil(N/1.25),J=ne=>[S[0]+_*ne/Y,S[1]+V*ne/Y],fe=U==="walk"?-V/N*(F||1):0,he=U==="walk"?_/N*(F||1):0,ue=U==="walk"&&A?Sr(y,a?.get(A),t,N):[],ke=Math.hypot(W/2,N/(2*Y)),Me=u(I,W),le=u(L,W),je=Me&&!w(S,Me,A,0,ue,!1,U,W/2),ae=le&&!w(C,le,A,N,ue,!1,U,W/2);let T=-1,E=W;for(let ne=0;ne<=Y;ne++){if(--z<0||v<0||g<0||n.length>=420)return;const O=ne<Y&&!(ne===0&&je)&&!(ne===Y-1&&ae)?U==="walk"?M(J(ne+.5),ke,W,fe,he,A,(ne+.5)*N/Y,ue):w(J(ne+.5),ke,A,(ne+.5)*N/Y,ue,!1,U,W/2)?W:0:0;if(O>0)T<0?(T=ne,E=O):O<E&&(E=O);else if(T>=0){if((ne-T)*N/Y>=Math.min(N,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const ve={a:J(T),b:J(ne),kind:U,width:W,...y.height!=null?{height:y.height}:{},...y.agri?{agri:!0}:{},...y.stone?{stone:!0}:{},residential:j,side:F,dropA:T>0,dropB:ne<Y,...U==="walk"&&E<W-1e-6?{backLimit:E-W*.5}:{},normalA:T===0?I:null,normalB:ne===Y?L:null},xe=T*N/Y;if(ue.length&&(ve.bands=ue.filter(Pe=>Pe.hi+1.2>xe&&Pe.lo-1.2<ne*N/Y).map(Pe=>({lo:Pe.lo-xe,hi:Pe.hi-xe}))),U==="walk"&&(ve.normalA||ve.normalB)){const Pe=se=>se?(_*se[0]+V*se[1])/N:0,G=F*(Pe(ve.normalB)-Pe(ve.normalA)),te=(ne-T)*N/Y,q=ve.backLimit??W/2;te+Math.min((-W/2-.15)*G,q*G)>.001?n.push(ve):G<0&&ve.dropA!==ve.dropB&&!ve.bands?.length&&(ve.backLimit=Math.min(q,(te-.02)/-G),n.push(ve))}else n.push(ve)}T=-1,E=W}}}for(const y of f)k(y);for(const{a:y,b:S,width:C}of n)b({points:[y,S]},C/2);for(const y of r)k(y);for(const y of l)k(y);return n}const Mo=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Sa(e,t){const s=[],o=new Map;for(const a of e){const c=a.width/2;if(!(c>=1.25))continue;let f=0;for(let r=1;r<a.points.length;r++){const[n,l]=a.points[r-1],[u,d]=a.points[r],h=Math.hypot(u-n,d-l);h<.01||(s.push({line:a,x:n,z:l,u,v:d,start:f,length:h,r:c,dx:(u-n)/h,dz:(d-l)/h,left:Math.min(n,u)-c,right:Math.max(n,u)+c,low:Math.min(l,d)-c,high:Math.max(l,d)+c}),f+=h)}}function i(a,c,f,r,n){const l=a.r>=Mo(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(c,a.length)),d=(f.r+a.r*n+.55)/r,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const v=t.get(a.line)||[];v.push([m,p]),t.set(a.line,v)}if(!l)return;const g=o.get(a.line)||[];if(d>18){let v=Math.max(-c,-d),b=Math.min(a.length-c,d);const x=a.dx*f.dx+a.dz*f.dz;if(Math.abs(x)>1e-8){const w=(a.x+c*a.dx-f.x)*f.dx+(a.z+c*a.dz-f.z)*f.dz,M=a.r*r+.55,z=(-M-w)/x,k=(f.length+M-w)/x,y=(-.55-w)*x,S=(f.length+.55-w)*x,C=(f.r+.55)*r;v=Math.max(v,Math.min(z,k),Math.min(y,S)-C),b=Math.min(b,Math.max(z,k),Math.max(y,S)+C)}b>v&&(m=Math.min(m,a.start+c+v),p=Math.max(p,a.start+c+b))}g.push([m,p]),o.set(a.line,g)}s.sort((a,c)=>a.left-c.left);for(let a=0;a<s.length;a++){const c=s[a];for(let f=a+1;f<s.length&&s[f].left<=c.right;f++){const r=s[f];if(c.line===r.line||c.high<r.low||c.low>r.high||c.r<Mo(c.line)&&r.r<Mo(r.line)&&!t||c.line.bridge===!0!=(r.line.bridge===!0))continue;const n=c.dx*r.dz-c.dz*r.dx,l=Math.abs(n);if(l<.14)continue;const u=r.x-c.x,d=r.z-c.z,h=(u*r.dz-d*r.dx)/n,m=(u*c.dz-d*c.dx)/n,p=r.r+(c.line.roadClass&&r.line.roadClass?1.2:0),g=c.r+(c.line.roadClass&&r.line.roadClass?1.2:0);if(h<-p||h>c.length+p||m<-g||m>r.length+g)continue;const v=Math.abs(c.dx*r.dx+c.dz*r.dz);i(c,h,r,l,v),i(r,m,c,l,v)}}for(const a of o.values())a.sort((c,f)=>c[0]-f[0]);return o}const Oo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Zr=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Jr(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const c=(a?.width||0)/2;if(!(!a||a.bridge===!0||Oo.has(a.roadClass)||!(c>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[r,n]=a.points[f-1],[l,u]=a.points[f],d=Math.hypot(l-r,u-n);d<.05||s.push({line:a,x:r,y:n,dx:(l-r)/d,dy:(u-n)/d,len:d,r:c})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const c=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Oo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(c)||c.length<2)return a;let r=null;for(const l of[0,c.length-1]){const u=c[l],d=c[l===0?1:l-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const g=h/p,v=m/p;let b=!1,x=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),k=M.x+M.dx*z,y=M.y+M.dy*z,S=Math.hypot(k-u[0],y-u[1]);if(S<=.05){b=!0;break}if(S>M.r+1.8)continue;const C=g*M.dy-v*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],j=M.y-u[1],F=(U*M.dy-j*M.dx)/C,I=(U*v-j*g)/C,L=M.r+Math.max(2.4,f*.8);if(F<=0||F>L||I<-.8||I>M.len+.8)continue;const W=Math.max(0,Math.min(M.len,I)),_=F+Math.abs(I-W);_<w&&(w=_,x=[M.x+M.dx*W,M.y+M.dy*W])}!b&&x&&(r??=c.map(M=>[M[0],M[1]]),r[l]=x)}if(!r)return a;o=!0;const n={...a,points:r};return t?.set(a,n),n});return o?i:e}function Qr(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const r=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Oo.has(f.roadClass)||Zr.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(r>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const n=f.points.map(t);for(let l=1;l<n.length;l++){const[u,d]=n[l-1],[h,m]=n[l],p=Math.hypot(h-u,m-d);p>=1.2&&s.push({line:f,x:u,z:d,u:h,v:m,len:p,r,dx:(h-u)/p,dz:(m-d)/p})}}if(s.length<2)return[];const o=new Map,i=72;let a=null;for(let f=0;f<s.length;f++){const r=s[f];for(let n=f+1;n<s.length;n++){const l=s[n];if(r.line===l.line)continue;const u=r.dx*l.dz-r.dz*l.dx;if(Math.abs(u)<.32)continue;const h=l.x-r.x,m=l.z-r.z,p=(h*l.dz-m*l.dx)/u,g=(h*r.dz-m*r.dx)/u;if(p<-l.r*.6||p>r.len+l.r*.6||g<-r.r*.6||g>l.len+r.r*.6)continue;const v=r.x+r.dx*Math.max(0,Math.min(r.len,p)),b=r.z+r.dz*Math.max(0,Math.min(r.len,p)),x=v*v+b*b;if(a&&x>a.distance)continue;const w=Math.round(v*2)+":"+Math.round(b*2);let M=o.get(w);const z=[];if(p>1.4&&z.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:p}),r.len-p>1.4&&z.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-p}),g>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:g}),l.len-g>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-g}),!(z.length<2)){for(const k of z)k.ang=Math.atan2(k.dz,k.dx);z.sort((k,y)=>k.ang-y.ang);for(let k=0;k<z.length;k++){const y=z[k],S=z[(k+1)%z.length];if(y.line===S.line)continue;let C=S.ang-y.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const A=Math.round(y.ang*20)+":"+Math.round(S.ang*20);if(M?.corners.has(A))continue;const U=Math.sin(C),j=Math.cos(C),F=(S.r+y.r*j)/U,I=(y.r+S.r*j)/U,L=Math.min(4.6,Math.max(1.8,Math.min(y.r,S.r)*.9)),W=L/Math.tan(C/2);if(F+W>y.avail+1.2||I+W>S.avail+1.2)continue;if(!M&&(M={centre:w,distance:x,corners:new Map},o.set(w,M),o.size>i&&(o.delete(a.centre),a=null),o.size===i))for(const O of o.values())(!a||O.distance>a.distance)&&(a=O);const _=[-y.dz,y.dx],V=v+y.dx*F+_[0]*y.r,N=b+y.dz*F+_[1]*y.r,Y=V+y.dx*W,J=N+y.dz*W,fe=V+S.dx*W,he=N+S.dz*W,ue=Y+_[0]*L,ke=J+_[1]*L,Me=Math.atan2(J-ke,Y-ue);let le=Math.atan2(he-ke,fe-ue)-Me;for(;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;const je=4,ae=[];for(let O=0;O<=je;O++){const ve=Me+le*O/je;ae.push([ue+Math.cos(ve)*L,ke+Math.sin(ve)*L])}const T=V+(v-V)*.12,E=N+(b-N)*.12,ne=y.r<=S.r?y.line:S.line,Se=[];for(let O=0;O<je;O++)Se.push([[T,.1192,E],[ae[O][0],.1192,ae[O][1]],[ae[O+1][0],.1192,ae[O+1][1]]]);M.corners.set(A,{line:ne,tris:Se})}}}}const c=[];for(const f of[...o.values()].sort((r,n)=>r.distance-n.distance))if(c.length+f.corners.size<=i&&c.push(...f.corners.values()),c.length===i)break;return c}function js(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,c]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),r=Math.min(1,(c-t)/s);r<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=r:o.push([Math.max(i,f),r,0]),i=r)}return i<1&&o.push([i,1,1]),o}function Us(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],c=e[o-1],f=e[o+1],r=i-c[0],n=a-c[1],l=f[0]-i,u=f[1]-a,d=Math.hypot(r,n),h=Math.hypot(l,u);if(Math.min(d,h)<.01)continue;const m=1+(r*l+n*u)/(d*h);m<.5||t*Math.abs(r*u-n*l)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(r/d+l/h)/m])}return s}const el=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ps(e,t,s){const o=e.points;if(e.bridge||!el.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const c=[o[0]];let f=0;for(let r=1;r<o.length-1;r++){const n=o[r],[l,u]=n,d=l-o[r-1][0],h=u-o[r-1][1],m=o[r+1][0]-l,p=o[r+1][1]-u,g=Math.hypot(d,h),v=Math.hypot(m,p);f+=g;const b=Math.atan2(d*p-h*m,d*m+h*p),x=Math.abs(b);if(x<.045||x>1.96||Math.min(g,v)<.85){c.push(n);continue}const w=Math.tan(x/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(g,v)/w,Math.min(3.4,i*.29)/(1-Math.cos(x/2))),z=M*w,k=Math.max(3,Math.ceil(x/.063));if(M<a+3.2||k>s.left||t?.some(([j,F])=>j<f+z&&F>f-z)){c.push(n);continue}const y=d/g,S=h/g,C=Math.sign(b),A=l-y*z,U=u-S*z;c.push([A,U]);for(let j=1;j<k;j++){const F=x*j/k,I=M*Math.sin(F),L=C*M*(1-Math.cos(F));c.push([A+y*I-S*L,U+S*I+y*L])}c.push([l+z*m/v,u+z*p/v]),s.left-=k}return c.push(o.at(-1)),c.length===o.length?e:{...e,points:c}}function Go(e){const t=Mr(e),s=new Map,o=Jr(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,c=Sa(i.roads,a),f={left:640},r=i.roads.map((l,u)=>{const d=Ps(l,a.get(l),f);return d!==l&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:c};const n={...t,roads:r};return t.full&&(n.full={...t.full,roads:t.full.roads.map(l=>s.get(l)||l)}),{visual:n,junctions:Sa(r)}}const Tt=1024,ft=Tt/2;let tl,nl;function za(e=!1){const t=new Uint8Array(Tt*Tt*4);let s=3417;const o=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(l,u,d,h,m,p){const g=Math.cos(m),v=Math.sin(m),b=Math.ceil(Math.abs(g*d)+Math.abs(v*h)),x=Math.ceil(Math.abs(v*d)+Math.abs(g*h)),w=1/(d*d),M=1/(h*h);for(let z=Math.max(4,Math.floor(u)-x);z<=Math.min(ft-5,u+x);z++){const k=z-u;for(let y=Math.max(4,Math.floor(l)-b);y<=Math.min(ft-5,l+b);y++){const S=y-l,C=g*S+v*k,A=g*k-v*S;if(C*C*w+A*A*M>1||e&&p&&!a&&Math.abs(A)>h*(1-C*C*w))continue;const U=(c+z*Tt+y)*4;p&&z>(a?54:88)?(t[U]=Math.min(225,e?p*(A>0?1.18:.71):Math.max(t[U],p*(A>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},r=function(l,u,d,h,m,p){const g=Math.cos(d)*h,v=Math.sin(d)*h;if(f(l+g*.5,u+v*.5,h*.56,m,d,0),l+=g,u+=v,p>0){const b=(o()-.5)*.52+(Math.PI/2-d)*.28;for(let x=-1;x<=1;x++){const w=d+b+x*(.48+o()*.6),M=x===0?.75+o()*.12:.55+o()*.24;r(l-x*x*g*.19,u-x*x*v*.19,w,h*M,m*.7,p-1)}}if(p<=2){const b=76+o()*66+.035*u;for(let x=0;x<(p?9:19);x++){const w=o()*6.283,M=Math.sqrt(o())*(p?16:27),z=3.2+o()*4.8;f(l+Math.cos(w)*M,u+Math.sin(w)*M,z,z*(.34+.28*o()),w+o()*.8,b*(.58+o()*.58))}}},n=function(l,u,d,h,m,p){const g=Math.cos(d)*h,v=Math.sin(d)*h;f(l+g*.5,u+v*.5,h*.55,m,d,0);const b=l+g,x=u+v;if(p>0){const w=p>=3?3:2;for(let M=0;M<w;M++){const z=(M+.35)/w,k=l+g*z,y=u+v*z;for(const S of[-1,1]){const C=d+S*(.72+.28*o())+(o()-.5)*.18;n(k,y,C,h*(.54-.12*z)*(1+.18*o()),m*.66,p-1)}}n(b,x,d+(o()-.5)*.16,h*(.64+.1*o()),m*.72,p-1)}if(p<=2){const w=68+o()*58+.032*x,M=p?14:26;for(let z=0;z<M;z++){const k=d+(o()-.5)*2.35,y=Math.sqrt(o())*(p?14:23),S=5.5+o()*6.5;f(b+Math.cos(k)*y,x+Math.sin(k)*y,S,S*(.14+.09*o()),k,w*(.54+o()*.54))}}};const a=i>=2,c=ft*((i&1)+(i>>1)*Tt);if(e){let l=function(u,d,h,m,p){const g=Math.cos(h)*m,v=Math.sin(h)*m;if(f(u+g*.5,d+v*.5,m*.53,.9+p*1.1,h,0),p)for(let b=-1;b<=1;b++){const x=b===0?1:.54+.36*o(),w=b*(.48+.74*o())+.32*(o()-.5)+.22*(1.57-h);l(u+g*x,d+v*x,h+w,m*(b===0?.78:.63+.15*o()),p-1)}else{const b=85+o()*100,x=a?32:11;for(let w=0;w<x;w++){const M=w/x,z=h+(w%2?1:-1)*(.45+.86*o()),k=a?13+17*o():10+11*o(),y=u+g*M+Math.cos(z)*k*.84,S=d+v*M+Math.sin(z)*k*.84;f(y,S,k,k*(a?.14:.38+.19*o()),z,b*(.65+.58*o()))}}};l(256,5,Math.PI*.5,125,4);for(const u of[-1,1])l(256,80,1.57+u*.85,108,3)}else if(a){n(256,10,1.57+(o()-.5)*.08,132,6.5,4);for(const l of[-1,1])n(256,52,1.57+l*(.78+.22*o()),92+o()*16,4.2,3)}else{r(256,6,1.57+(o()-.5)*.2,115,6,5);for(const l of[-1,1])r(256,56,1.57+l*(.64+.34*o()),85+o()*15,4,4)}if(!e){const l=new Float32Array(ft*ft);for(const u of[51,22,9,4]){const d=Math.ceil(ft/u)+1,h=Float32Array.from({length:d*d},()=>o()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<ft;p++){const g=p/u,v=g%1;for(let b=0;b<ft;b++){const x=b/u,w=x%1,M=Math.floor(x)+Math.floor(g)*d;l[p*ft+b]+=m*((1-v)*((1-w)*h[M]+w*h[M+1])+v*((1-w)*h[M+d]+w*h[M+d+1]))}}}for(let u=0;u<ft;u++)for(let d=0;d<ft;d++){const h=(c+u*Tt+d)*4;if(!t[h+2])continue;const m=l[u*ft+d];t[h]=Math.max(14,Math.min(225,t[h]*.66+m*1.75)),m<-51&&(t[h+2]=0)}}}return t}function Bs(e=!1){const t=e?nl??=za(!0):tl??=za(),s=new gn(t,Tt,Tt);return s.generateMipmaps=!0,s.minFilter=en,s.magFilter=_t,s.needsUpdate=!0,s}const ol=new Re(7231815),al=new Re(7886916),sl=[4877107,5798203,4152878,5337399].map(e=>new Re(e)),il=[3694395,4549955,3167542].map(e=>new Re(e)),ko=2*Math.PI,Ho=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function rl(e,t,s,o,i,a,c,f=0,r=null){const{pos:n,rgb:l,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=r===!0||p()<(c?.46:.24)&&r!==!1,v=g?il:sl,b=v[Math.floor(p()*v.length)],x=g?al:ol,w=o*(g?3.35+.75*p():2.78+.82*p()),M=a+ko*p();e.shadows.push({x:t,z:s,r:o,h:w,evergreen:g});function z(C,A,U,j,F,I,L,W,_,V,N){return n.push(t+C,f+A,s+U),u.push(j,F,I),l.push(L.r*W,L.g*W,L.b*W),d.push(_,V,N),n.length/3-1}function k(C){h.push(C,C+1,C+2,C+2,C+3,C)}const y=n.length/3,S=g?w*.82:w*.68;for(let C=0;C<6;C++){const A=M+C*ko/6,U=Math.cos(A),j=Math.sin(A);z(.072*o*U,0,.072*o*j,U,0,j,x,.52,C,0,-1),z((g?.018:.022)*o*U,S,(g?.018:.022)*o*j,U,0,j,x,.82,C,S,-1);const F=y+C*2,I=y+(C+1)%6*2;h.push(F,F+1,I,F+1,I+1,I)}for(let C=0;C<10;C++){const A=M+2.39996*C,U=Math.cos(A),j=Math.sin(A),F=C/9,I=g?w*(.18+.54*F):w*(.245+.21*F),L=g?.76*(1-.74*F)+.05:.72*(1-F)+.13*p(),W=o*Math.sqrt(Math.max(.04,1-L*L))*(g?.62*(1-.42*F):.92),_=g?Math.min(w*1.02,I+w*(.28-.08*F)+.06*w*(p()-.5)):w*(.7+.31*F+.19*(p()-.5)),V=o*L;if(C<5){const J=n.length/3;for(let fe=0;fe<3;fe++){const he=A+ko*fe/3,ue=Math.cos(he),ke=Math.sin(he);z(o*.042*ue,I,o*.042*ke,ue,0,ke,x,.66,fe,I,-1)}z(U*V*.72,I+(_-I)*.72,j*V*.72,U,0,j,x,.72,1,_,-1),h.push(J,J+1,J+3,J+1,J+2,J+3,J+2,J,J+3)}const N=(g?2:0)+Math.floor(p()*2),Y=(c?.78:.86)*(.72+.28*p());k(n.length/3);for(const[J,fe]of[[-1,0],[1,0],[1,1],[-1,1]]){const he=g&&fe>0?.52:1,ue=U*V*fe-j*W*J*he,ke=j*V*fe+U*W*J*he,Me=(N%2+.5+.496*J)*.5,le=(Math.floor(N/2)+.004+.992*fe)*.5,je=Math.min(.92,Y*(.34+.48*fe+.12*F));z(ue,I+(_-I)*fe,ke,U*.82-j*J,-.12+.78*fe,j*.82+U*J,b,je,Me,le,g?1:0)}}}const So=new Map;function ll(e,t){let s=So.get(t);s||(s={texture:Bs(t),users:0},So.set(t,s)),s.users++;function o(){e.removeEventListener("dispose",o),--s.users===0&&(So.delete(t),s.texture.dispose())}return e.addEventListener("dispose",o),s.texture}function qo(e,t,s,o,i=null){if(!s.pos.length)return;const a=new kt;for(const[n,l]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))a.setAttribute(n,new Ye(l,3));a.setIndex(s.index);const c=new Jt({side:tn,vertexColors:!0}),f=ll(c,!!i);c.customProgramCacheKey=()=>"map-tree-sprays-v4-"+i,c.onBeforeCompile=n=>{n.uniforms.seasonTint={value:o},n.uniforms.sprays={value:f},n.uniforms.leafSeason=e.userData.leafSeason,n.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),i&&(n.vertexShader=`attribute float treePhase; varying float variety;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase=treePhase;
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
      `)),n.fragmentShader=`
      ${i?"varying float variety;":"const float variety=0.;"}
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      #endif`)};const r=new ht(a,c);r.name=t,r.receiveShadow=!0,r.userData.siteBackdrop=r.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(r)}function cl(e,t=!1){const s=Ho();let o=e?20117:8581;const i=()=>(o=o*16807%2147483647)/2147483647,a=new Re(e?8410428:7496020),c=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(g=>new Re(g)),f=Math.PI*2,r=e?3.08:2.68;function n([g,v,b],x,w,M,z,k,y,S,C){const A=1/Math.max(1,Math.hypot(g,b));return s.pos.push(g*A,Math.min(r,v),b*A),s.norm.push(x,w,M),s.rgb.push(z.r*k,z.g*k,z.b*k),s.uv.push(y,S,C),s.pos.length/3-1}function l([g,v,b],x,w,M){return[g+Math.cos(x)*w,v+M,b+Math.sin(x)*w]}function u(g,v,b,x,w=4){const M=Math.atan2(v[2]-g[2],v[0]-g[0]),z=Math.atan2(Math.hypot(v[2]-g[2],v[0]-g[0]),v[1]-g[1]),k=s.pos.length/3;for(let y=0;y<w;y++){const S=f*y/w,C=Math.cos(S),A=Math.sin(S),U=C*Math.cos(z)*Math.cos(M)-A*Math.sin(M),j=C*Math.cos(z)*Math.sin(M)+A*Math.cos(M),F=-C*Math.sin(z);for(const W of[g,v]){const _=W===g?b:x;n([W[0]+_*U,W[1]+_*F,W[2]+_*j],U,F,j,a,.68+W[1]*.12,y,W[1],-1)}const I=k+2*y,L=k+2*((y+1)%w);s.index.push(I,I+1,L,I+1,L+1,L)}}function d(g,v,b,x,w){const M=(e?2:0)+(i()<.5?0:1),z=c[Math.floor(i()*3)],k=r-g[1],y=l(g,v,b,Math.min(x,k*(.72+.27*i()))),S=(i()-.5)*Math.min(w*.48,Math.max(0,r-y[1])),C=s.pos.length/3;for(const[A,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=l(U?y:g,v+Math.PI/2,w*A,S*A),F=Math.cos(v)-Math.sin(v)*A*.74,I=Math.sin(v)+Math.cos(v)*A*.74,L=(.57+.69*j[1]/r)*(.67+.52*U);n(j,F,.23+.73*U,I,z,L,(M%2+.5+.494*A)*.5,(Math.floor(M/2)+.006+.988*U)*.5,e?1:0)}s.index.push(C,C+1,C+2,C,C+2,C+3)}const h=g=>[.038*Math.sin(g*6),g*r,.047*Math.sin(g*4)],m=e?t?18:29:t?12:16;let p=h(0);for(let g=0;g<m;g++){const v=g/(m-1),b=e?.22+.67*v:.235+.37*v,x=h(b),w=g*2.39996+.45*i(),M=U=>.065*Math.pow(1-U,.84)+.005;u(p,x,M(p[1]/r),M(b),g?5:9),p=x;const z=e?.13+.68*(1-v):.76*(1-.68*v)+.1*i(),k=e?.04+.15*i():.34+.27*i()-.17*v,y=l(x,w,.49*z,k*.37),S=l(y,w+.6*(i()-.5),.4*z,k*.63),C=(e?.021:.037)*(1-.56*v);u(x,y,C,C*.68),u(y,S,C*.72,C*.28,3);const A=t||e?2:3;for(let U=0;U<A;U++){const j=w+(U%2?-1:1)*(.52+.6*i())*(U===2?.1:1),F=U===A-1?S:y,I=l(F,j,z*(e?.06:U===2?.14:.33),k*(U===2?.15:.55));u(F,I,C*.42,.004,3);const L=.19+.24*i();d(I,j,L,e?.31+.24*i():.43+.32*i(),e?.32-.14*v:.38),(!e||!t)&&d(I,j+1.2,L*.52,e?.43:.57,e?.22:.31)}}for(let g=0;g<5;g++)d(p,g*f/5,.18,r-p[1],e?.15:.32);return s}const fl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},ul=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),dl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),hl=new Set(["motorway","trunk","primary","secondary","tertiary"]),pl=new Set(["driveway","parking_aisle","alley"]);function Rs(e={}){const t=e.roadClass,s=t==="track",o=dl.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,c]=fl[ul.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),r=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=hl.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||pl.has(e.service),m=a===1&&!(r>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&r<2,p=!!e.tracktype&&!n&&r<2,g=t==="service"&&r<2;let v=0;!f&&!o&&!s&&!h&&!m&&!p&&!g&&r!==1&&(r>=2?v=!n&&!u&&d>0&&d<4.5?0:r:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?v=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):v=2));const b=v?u?2:1:0;return{surface:a,base:c,natural:f,track:s,walk:o,lanes:v,flow:b,centerline:v>=2&&b===1,edgeLine:v>=2&&(d>=5||n)}}function ml(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:c,flow:f}=Rs(e),r=new Re(s);t===0&&!e.surface&&(i||a)&&r.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,l=n<.45?r.clone().multiplyScalar(.69):new Re(8948104);return{paving:r,curb:l,margin:n,info:[t,c,f,a?2:i?1:0]}}function gl(){const e=[];return{startRoad(t,s){const o=ml(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:c}=e[i],f=e[i+1]?.first??s;for(let r=a;r<f;r++)o.set(c,r*4)}t.setAttribute("roadInfo",new os(o,4)),e.length=0}}}const vl=`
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
`,xl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],bl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function yl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=xl.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,c,f,r]=s[0];return{id:o,shell:i,accent:a,roof:c,stripe:f,signHeight:r,rise:1,...bl.get(t)}}function oo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function wl(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[c,f]=e[a],r=e[i][0]-c,n=e[i][1]-f,l=Math.hypot(r,n),u=oo(l);if(u<6||u>=16||Math.abs(r*t+n*s)>=l*.4)continue;const d=Math.sign(r*s-n*t),h=d*((c+r*.5)*t+(f+n*.5)*s)+l*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const Ml=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],kl=[8424592,9606806,7572872,8750981,9605258],dt=e=>e-Math.floor(e),Ca=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Aa=[11779783,14209472,5600922,10661817,6587043],Sl=[4023178,5858672,8359062,4287326],zl=[9656905,8281418,10252884],Cl=[14275267,13353131,13816524],Al=[4936024,8277308,4152954,7107191],jl=[12696496,11183257,7764865,9335139,11906721],Ul=[7830913,8685704,7173241],Pl=[13813942,13221545,10841435],Bl=[6187891,7886410],Rl=[9195843,8214346,12170151],Il=[4935767,7030846],Fl=[13025975,11647681,10331821],Dl=[4023174,4287317,8014911];function El(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(dt(t*17.31)*f.length))],c=f=>f[Math.min(f.length-1,Math.floor(dt(t*11.73)*f.length))];if(e===Fe.factory||e===Fe.warehouse){const f=e===Fe.warehouse?Math.floor(dt(t*13.7)*4):Math.floor(dt(t*17.31)*Aa.length);return{shell:Aa[f],roof:c(Sl)}}if(e===Fe.house){const f=dt(t*3.7)<.52;return{shell:a(f?zl:Cl),roof:c(Al)}}return e===Fe.shop?{shell:a(jl),roof:c(Ul)}:e===Fe.school?{shell:a(Pl),roof:c(Bl)}:e===Fe.religious?{shell:a(Rl),roof:c(Il)}:e===Fe.greenhouse?{shell:13293272,roof:12372686}:e===Fe.barn?{shell:a(Fl),roof:c(Dl)}:e===Fe.civic?{shell:a([12894391,11843772,12365730]),roof:c([7239808,8159877])}:{shell:s,roof:o}}const Xo=1e-9,Is=e=>e>=17-Xo;function Ll(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!Is(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let c=1/0,f=-1/0,r=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;c=Math.min(c,m),f=Math.max(f,m),r=Math.min(r,p),n=Math.max(n,p)}const l=f-c,u=n-r;return u>=8-Xo&&o>=l*.85-Xo&&Math.abs(Gt(e))>=1.8*l*u?o:0}function _l(e,t,s){let o=1/0,i=1/0,a=0,c=1,f=0;for(let g=0,v=e.length-1;g<e.length;v=g++){const[b,x]=e[g],w=b-e[v][0],M=x-e[v][1];o=Math.min(o,b),i=Math.min(i,x);const z=Math.hypot(w,M);if(!z||z<a)continue;const k=w<0||w===0&&M<0?-1:1,y=w*k/z,S=M*k/z;(z>a||y>c||y===c&&S>f)&&(a=z,c=y||0,f=S||0)}const r=dt(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=dt(r*23.37),l=Ll(e,s,t,a,c,f),u=s?.residential?5:l?4:s?.floors?1:t<10&&Is(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(dt(r*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:kl[Math.floor(dt(r*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*dt(r*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const M of s.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const v=yl(s.sign);if(v)return{kind:u,seed:dt(g*.61803398875),pitch:3.8,levels:p,ux:c,uy:f,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[b,x,w]=Ca[g%Ca.length];return{kind:u,seed:dt(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:b,accent:x,ux:c,uy:f}}return s?.levels?{kind:u,seed:r,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:c,uy:f}:{kind:u,seed:r,pitch:m,levels:p,roof:h,shell:Ml[u-1][d],ux:c,uy:f,hall:l}}const Vl=`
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
`,Nl=`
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
`;function Tl(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const r=new ea({vertexColors:!0,side:tn,roughness:f?.98:.8});return r.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",r.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const l=`varying vec3 sitePos; varying vec4 siteUV;
`+(f?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);n.vertexShader=l+(f?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${f?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),n.fragmentShader=l+`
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
        `+(f?vl:Vl)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Nl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},r},a=i(!0),c=i(!1);return{road:a,wall:c,...gl(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),c.dispose()}}}function Fs(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const c=new io(i),f=new Qo({map:c,transparent:!0,depthWrite:!1,color:924456}),r=new ht(new pn(o,o),f);r.position.y=.145,r.rotation.x=-Math.PI/2,r.renderOrder=4,r.userData.siteBackdrop=!0,r.userData.__noGtao=!0;let n="",l;function u(d,h,m,p){l=[d,h,m,p];const[g,v,b]=m?.dir||[.42,.76,-.35],x=-g/Math.max(v,.26),w=-b/Math.max(v,.26),M=[x.toFixed(2),w.toFixed(2),h,d,p].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:k,owner:y}of e){if(y?.mesh?.visible===!1)continue;const S=x*k,C=w*k;for(let A=0,U=z.length-1;A<z.length;U=A++){const[j,F]=z[U],[I,L]=z[A];(I-j)*C-(L-F)*S<=0||(a.moveTo(j,F),a.lineTo(I,L),a.lineTo(I+S,L+C),a.lineTo(j+S,F+C),a.closePath())}}a.fill(),a.strokeStyle="white";for(const{x:z,z:k,r:y,h:S,evergreen:C,phase:A=0}of t){const U=x*S*.66,j=w*S*.66;if(Math.abs(z)>o/2+30||Math.abs(k)>o/2+30)continue;a.fillStyle="white",a.globalAlpha=.14,a.beginPath(),a.arc(z,k,.46*y,0,Math.PI*2),a.fill();const F=h?.025:d==="clear"?.14:.063,I=C?1:p==="winter"?.06:p==="spring"?.78:1;if(a.ellipse){a.globalAlpha=F*1.6,a.lineWidth=Math.max(.17,y*.12),a.beginPath(),a.moveTo(z,k),a.lineTo(z+U,k+j),a.stroke(),a.lineWidth=.13,a.globalAlpha=F;for(let L=0;L<18;L++){const W=L*2.39996+z*.81+k*.57,_=L/18,V=C?.26+.7*_:.43+.51*_,N=y*(Math.sin(A)>0?.78:1)*(C?.94-.68*_:.82-.4*_)*(.86+.14*Math.sin(L*17+z)),Y=z+V*x*S+N*Math.cos(W),J=k+V*w*S+N*Math.sin(W);if(a.globalAlpha=F*.68,a.beginPath(),a.moveTo(z+V*x*S*.68,k+V*w*S*.68),a.lineTo(Y,J),a.stroke(),I>.1){a.globalAlpha=F*I;const fe=y*(.28+.1*Math.sin(W));a.beginPath(),a.ellipse(Y,J,fe,.64*fe,W,0,Math.PI*2),a.fill()}}}a.globalAlpha=F*I;for(let L=0;L<5;L++){const W=L*2.4+z,_=L?.39*y:0;a.beginPath(),a.arc(z+U*(.64+.17*L)+_*Math.cos(W),k+j*(.64+.17*L)+_*Math.sin(W),y*(L?.47:.62)*(C?1.2-.15*L:1),0,Math.PI*2),a.fill()}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:k}of e)if(k?.mesh?.visible!==!1){a.beginPath();for(const[y,S]of z)a.lineTo(y,S);a.closePath();for(const[y,S]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=y,a.globalAlpha=S,a.stroke()}c.needsUpdate=!0}}return{mesh:r,paint:u,refresh(){l&&(n="",u(...l))},dispose(){r.geometry.dispose(),f.dispose(),c.dispose()}}}const yt=256;let ja;function Wl(){const e=new Uint8Array(yt*yt*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*yt,a=s()*yt,c=4+s()*9,f=115+s()*112,r=40+155*s();for(let n=Math.floor(a-c);n<=a+c;n++)for(let l=Math.floor(i-c);l<=i+c;l++){const u=(l-i)/c,d=(n-a)/c,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+yt)%yt*yt+(l+yt)%yt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=r}}return e}function Ds(){ja??=Wl();const e=new gn(ja,yt,yt);return e.wrapS=e.wrapT=Rn,e.generateMipmaps=!0,e.minFilter=en,e.magFilter=_t,e.needsUpdate=!0,e}const Ua={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Es(e,t){const s=new Je(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:c})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Ua[a]||Ua.summer),c==="snow"?s.lerp(new Je(1.16,1.18,1.22),.42):c==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=Ds(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Ls=1520,wt=1024,zn=wt/Ls,zo=new WeakMap;function Ol(e){const t=new Uint8Array(wt*wt);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*zn*.5));for(let c=1;c<o.length;c++){let[f,r]=o[c-1],[n,l]=o[c];const u=Math.abs(n-f)<Math.abs(l-r);u&&([f,r]=[r,f],[n,l]=[l,n]),f>n&&([f,r,n,l]=[n,l,f,r]);const d=(n-f)*zn,h=(l-r)*zn;if(!(d>0))continue;const m=d*d+h*h;f=f*zn+(wt-1)/2,r=r*zn+(wt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),g=Math.min(wt-1,f+d+a+1);for(let v=p;v<=g;v++){const b=r+h*Math.min(1,Math.max(0,(v-f)/d)),x=(a+1)*1.415,w=Math.max(0,Math.ceil(b-x)),M=Math.min(wt-1,b+x);for(let z=w;z<=M;z++){if(--s<0)return null;const k=Math.max(0,Math.min(1,((v-f)*d+(z-r)*h)/m)),y=Math.sqrt((v-f-d*k)**2+(z-r-h*k)**2),S=u?v*wt+z:z*wt+v;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-y))))}}}}return t}function Gl(e){if(!e?.length)return null;zo.has(e)||zo.set(e,Ol(e));const t=zo.get(e);if(!t)return null;const s=new gn(t,wt,wt,as);return s.generateMipmaps=!0,s.minFilter=en,s.magFilter=_t,s.needsUpdate=!0,s}function Hl(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),c=s*Math.PI/180,f=Math.cos(c),r=Math.sin(c),n=t?.coverGrid;if(n)for(let l=0;l<i.count;l++){const u=i.getX(l),d=i.getY(l),h=o[0]+u*f+d*r,m=o[1]-u*r+d*f;a[3*l]=Math.round(Ht(n,h,m)*255),a[3*l+1]=Math.round(Ht(n,h,m,"field")*255),a[3*l+2]=Math.round(Ht(n,h,m,"grass")*255)}e.setAttribute("siteCover",new vn(a,3,!0))}function ql(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const c=Math.floor(a/o),f=a%o,r=t.getZ(a),n=t.getX(a),l=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const v=d*(p===0?1:p===1?3:8),b=a+v*o,x=a+v;c+v>=0&&c+v<i&&(h=Math.max(h,(t.getZ(b)-r)/Math.abs(t.getX(b)-n))),f+v>=0&&f+v<o&&(m=Math.max(m,(t.getZ(x)-r)/Math.abs(t.getY(x)-l)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new vn(s,1,!0))}const Pa={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ba={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Xl=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Yl=`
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
    float street=texture2D(siteRoad,en/${Ls}.+.5).r;
    float tail=smoothstep(${Mt-12}.,${Mt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Fi}.+.5).rg;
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
`;function $l(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:c,weather:f="clear",season:r="summer",night:n,sun:l,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();ql(a);const g=Gl(i?.distantRoads),v=Ds(),b=d*Math.PI/180,x=new Float32Array([Math.cos(b),Math.sin(b),...h]),w=S=>{const C=new Re(S);return f==="snow"&&C.lerp(new Re(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Re(3687519)),{value:C}},[M,z,k,y]=(Pa[r]||Pa.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(S,C){m.onBeforeCompile.call(this,S,C),Object.assign(S.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:c||null},siteSand:w(14929832),siteGrid:{value:x},siteFoliage:{value:v},siteNoise:{value:o},sitePad:{value:new Ot(t/2,s/2)},siteSunDir:u||{value:new Je(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:k,siteSoil:y,siteHaze:{value:new Re(ps(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:Ba[f]??Ba.clear}}),S.vertexShader=Xl+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=Yl+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),v.dispose(),p.dispose()}}const mn=480,Ra=32;function _s(e,t){const s=[0];for(let o=t;o<e&&o<=mn;o+=t)s.push(o);for(let o=mn+Ra;o<e&&o<=2080;o+=Ra)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function Ia(e,t,s,o){if(!e?.length)return null;const i=_s(2112,o),a=i.length,c=new Uint8Array(a*a),f=r=>{let n=0,l=a-1;for(;l-n>1;){const u=n+l>>1;i[u]<=r?n=u:l=u}return n};for(const r of e){const n=Array.from({length:a},()=>[]);for(const l of[r.points,...r.holes||[]]){if(!l?.length)continue;let[u,d]=Qt(l.at(-1),s,t);for(const h of l){const[m,p]=Qt(h,s,t),g=Math.min(d,p),v=Math.max(d,p),b=x=>d===p?u:u+(m-u)*(x-d)/(p-d);for(let x=f(g),w=f(v);x<=w;x++){const M=i[x];g<=M&&M<v&&n[x].push(b(M));const z=d===p?u:b(Math.max(g,M)),k=d===p?m:b(Math.min(v,i[x+1]));if(Math.max(z,k)<i[0]||Math.min(z,k)>i.at(-1)||g>i.at(-1)||v<i[0])continue;const y=f(Math.min(z,k)),S=f(Math.max(z,k))+1;for(let C=y;C<=S;C++)c[x*a+C]=c[(x+1)*a+C]=1}u=m,d=p}}n.forEach((l,u)=>{l.sort((d,h)=>d-h);for(let d=1;d<l.length;d+=2){const h=f(l[d-1]),m=f(l[d]);for(let p=h;p<=m;p++)i[p]>=l[d-1]&&i[p]<=l[d]&&(c[u*a+p]=1)}})}return(r,n)=>!!c[f(n)*a+f(r)]}function Kl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,c,f=!1)=>{const r=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-c)*s/(e.north-e.south));if(r<0||r>=s||n<0||n>=s)return null;const l=4*(r+n*s),u=i[l],d=i[l+1],h=i[l+2];return i[l+3]<=200?null:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function Cn(e,t){const s=new Map,o=f=>Math.floor(f/48);function i(f,r=0,n=!1){if(!f.points?.length)return;let l=1/0,u=1/0,d=-1/0,h=-1/0;for(const[g,v]of f.points)l=Math.min(l,g),d=Math.max(d,g),u=Math.min(u,v),h=Math.max(h,v);const m=r+5,p={item:f,radius:r,road:n};for(let g=o(Math.max(l-m,e[0]-t));g<=o(Math.min(d+m,e[0]+t));g++)for(let v=o(Math.max(u-m,e[1]-t));v<=o(Math.min(h+m,e[1]+t));v++){const b=g*1e4+v;s.has(b)||s.set(b,[]),s.get(b).push(p)}}return{add:i,blocked:(f,r)=>s.get(o(f[0])*1e4+o(f[1]))?.some(({item:n,radius:l,road:u})=>Ge(n,f,!u)<(l+r+.65)**2),contains:f=>s.get(o(f[0])*1e4+o(f[1]))?.some(({item:r})=>Ge(r,f,!0)===0)}}function Yo(e,t=is,s=!1){const o=new Jt({color:e,side:t});return o.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${s?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},o.customProgramCacheKey=()=>"horizon-vegetation-1",o}function Zl(e){const t=Yo(16777215,is,!0),s=t.onBeforeCompile,o=Bs();return t.userData.crownLayer=!0,t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v4":"horizon-crowns-v5",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:o},i.uniforms.canopyRange={value:e||3200},e&&(i.fragmentShader=i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),i.fragmentShader=`uniform float canopyRange;
`+i.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/canopyRange));
        #endif`),i.vertexShader=`attribute vec3 stand; varying float variation; varying float crownWeight; varying vec4 crownUV;
`+i.vertexShader.replace("#include <project_vertex>",`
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
    `),i.fragmentShader=`uniform sampler2D crowns; varying float variation; varying float crownWeight; varying vec4 crownUV;
`+i.fragmentShader.replace("#include <color_fragment>",`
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
      if(outline*max(leaves,stem)<mix(.50,.33,smoothstep(1.,32.,footprint)))discard;
      float light=clamp((mainLeaf.r+.52*backLeaf.r)/max(.18,mainLeaf.b+.52*backLeaf.b),0.,1.);
      vec3 tint=diffuseColor.rgb*(.44+1.68*light)*(.58+.83*local.y)*(1.+.09*clump+.055*bend);
      diffuseColor.rgb=mix(vec3(.11,.09,.068),tint,smoothstep(.14,.48,leaves));
      `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal=normalize(mat3(viewMatrix)*vec3((crownUV.x-.5)*1.25,.38+.56*crownUV.y,.58));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=.68;
        reflectedLight.directDiffuse*=.80;`)},t}function Jl({data:e,nearPoles:t=[],terrain:s,level:o,bearing:i=180,offset:a=[0,0],w:c=0,d:f=0,atlas:r,renderer:n,season:l,weather:u}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||n?.capabilities?.maxTextureSize<1024)return null;const h=d>0||n?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],g=(e.forestLots||[]).filter(R=>R?.points?.length),v=[...new Set([...m.land||[],...e.land||[]])],b=[...v.filter(R=>R.kind==="wood"&&R.points?.length),...g],x=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(o?.connected&&typeof s?.elevation=="function"),M=w&&x.length>0||g.length>0,{add:z,blocked:k}=Cn(a,w?1800:601),y=Cn(a,w?1800:601);for(const R of v)R.kind==="field"&&y.add(R,2);const S=(R,Z)=>fs(e.coverGrid,R,Z)||y.blocked(R,Z);for(const R of x)z(R);for(const R of[...v,...e.distantBeach||[],...s?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&z(R,3);for(const R of p)z(R,(R.width||5)/2,!0);const C=R=>Qt(R,i,a),A=([R,Z])=>Math.hypot(R-a[0],Z-a[1]),U=(R,Z,ce=600,ge=140+Z)=>{if(A(R)<ge||A(R)>ce-Z||na(e,R)||k(R,Z))return;const[Q,P]=C(R);if(Math.abs(Q)<c/2+Z+15&&Math.abs(P)<f/2+Z+15)return;const B=o?.(Q,P)??0;if(Number.isFinite(B))return[Q,B,P]},j=new xn,F=[],I=[],L=[],W=[],_=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(c/2,0,f/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let V=419;const N=()=>(V=V*16807%2147483647)/2147483647,Y=Kl(r?.far),J=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],fe=[3826754,4550988,3365435,4880208],he=[],ue=([R,Z])=>{const ce=Math.sin(R*2.41+Z*5.83)*10427.47,ge=ce-Math.floor(ce),Q=ge<.46+.21*Math.cos(R/28)+.19*Math.sin(Z/35);he.push(Math.abs(Math.floor(ce))%2,Number(Q),ge);const P=Q?fe:J;return{isConifer:Q,color:new Re(P[Math.floor(N()*P.length)]).multiplyScalar(.82+N()*.2)}},ke=h?M?880:245:M?3e3:680,Me=Cn(a,w?1800:601),le=Cn(a,w?1800:601);for(const R of b){Me.add(R);for(const Z of R.holes||[])le.add({points:Z})}for(const R of v)R.kind==="grass"&&le.add(R);const je=(R,Z)=>{if(!o)return 0;const[ce,ge]=C([R,Z]),Q=o(ce+12,ge),P=o(ce-12,ge),B=o(ce,ge+12),$=o(ce,ge-12);return[Q,P,B,$].every(Number.isFinite)?Math.hypot(Q-P,B-$)/24:0},ae=(R,Z)=>{if(!o)return 0;const[ce,ge]=C([R,Z]),Q=o(ce,ge);return Number.isFinite(Q)?Q:0},T=(R,Z,ce=!1)=>{const ge=[R,Z];if(Me.contains(ge))return!0;if(le.contains(ge))return!1;if(Ht(e.coverGrid,R,Z)>.5)return!0;if(Ht(e.coverGrid,R,Z,"grass")>.5)return!1;const Q=!ce&&je(R,Z)>=.12;return Y?.(R,Z,Q)??(M&&Q&&ae(R,Z)>12&&Ht(e.coverGrid,R,Z,"field")<.3)},E=M?24:9;function ne(R,Z=600,ce=!1){if(_.length>=ke)return;const ge=Z>600&&A(R)>480,Q=ce?1.38+.55*N():(ge?2.75:2.15)+N()*(ge?2.45:2.1),P=U(R,Q,Z);if(!P||S(R,Q*1.06)||_.some(re=>(R[0]-re[0])**2+(R[1]-re[1])**2<(Z>600?E:9)))return;_.push(R);const{isConifer:B,color:$}=ue(R),[H,X,ee]=P,ie=Q*(B?2.8+N()*1.35:2.3+N()*1.35),oe=N()*Math.PI*2;F.push([H,X+ie*.5,ee,Q*(B?1.82:2.12),ie,1,oe,$]),Z<=600&&I.push([H,X+ie*.17-.3,ee,.2,ie*.35+.6,.2,oe,4932411])}if(w&&(Y||e.coverGrid?.length||b.length)){const R=h?84:160,Z=Math.floor(ke*.8);for(let ce=0;ce<R&&_.length<Z;ce++){const ge=ce*(h?31:61)%R*2*Math.PI/R,Q=Math.cos(ge),P=Math.sin(ge);let B=-1/0,$;const H=[];for(let ee=180;ee<1740;ee+=h?60:32){const ie=[a[0]+ee*Q,a[1]+ee*P];if(!T(...ie)||S(ie,6))continue;const oe=U(ie,6,1800);if(!oe)continue;const re=(oe[1]+10)/ee;re>B&&(B=re,$=ie),M&&ee<1580&&oe[1]>8&&H.length<11&&je(...ie)>=.105&&H.push(ie)}const X=$?[$,...H]:H;for(const ee of X){const ie=ee===$?h?3:6:h?1:2;for(let oe=0;oe<ie&&_.length<Z;oe++){const re=(oe-(ie-1)/2)*6.9+2*Math.sin(oe*5+ce),ye=N()*12-6,be=[ee[0]-P*re+Q*ye,ee[1]+Q*re+P*ye];if(!T(...be)||S(be,6))continue;const Ue=U(be,6,1800);if(!Ue)continue;const{isConifer:Ae,color:me}=ue(be),[Ve,We,qe]=Ue,$e=11.5+N()*10;F.push([Ve,We+$e*.45,qe,(Ae?7.8:9.4)+N()*2.8,$e,1,0,me]),_.push(be)}}}}const Se=_.length,O={left:640},ve=_o(p).map(R=>Ps(R,null,O));if(b.length||e.coverGrid?.length||Y){const R=Math.min(ke,_.length+(h?32:96)),Z=(Q,P)=>T(Q,P,!0),ce=[];for(const Q of ve){if(Q.bridge||Q.tunnel||Q.ramp||Q.motorroad||!(Q.width>=2&&Q.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(Q.roadClass))continue;let P=6;for(let B=1;B<Q.points.length;B++){const[$,H]=Q.points[B-1],X=Q.points[B][0]-$,ee=Q.points[B][1]-H,ie=Math.hypot(X,ee);if(ie>0&&ie<2e3){for(;P<ie;P+=11)for(const oe of[-1,1]){const re=oe*(Q.width/2+5.7),ye=[$+(P*X-re*ee)/ie,H+(P*ee+re*X)/ie],be=A(ye);be>142&&be<480&&ce.push({p:ye,dist:be,ux:X/ie,uy:ee/ie})}P-=ie}}}let ge=0;for(const{p:Q,ux:P,uy:B}of ce.sort(($,H)=>$.dist-H.dist)){if(_.length>=R||++ge>1200)break;const[$,H]=Q;Z($,H)&&Z($-2*P,H-2*B)&&Z($+2*P,H+2*B)&&ne(Q,600,!0)}}const xe=M?3800:2300;if(Y||b.length||e.coverGrid?.length)for(let R=0;R<xe&&_.length<ke;R++){const Z=R*2.39996323,ce=145+450*N(),ge=a[0]+ce*Math.cos(Z),Q=a[1]+ce*Math.sin(Z);if(!T(ge,Q))continue;const P=4+Math.floor((M?10:9)*N());for(let B=0;B<P;B++){const $=ge+N()*34-17,H=Q+N()*24-12;T($,H)&&ne([$,H])}}if(M)for(let R=0;R<5400&&_.length<ke;R++){const Z=(R+317)*2.39996323,ce=220+1360*Math.sqrt(N()),ge=a[0]+ce*Math.cos(Z),Q=a[1]+ce*Math.sin(Z);if(je(ge,Q)<.1||ae(ge,Q)<=8||!T(ge,Q))continue;const P=2+Math.floor(4*N());for(let B=0;B<P&&_.length<ke;B++){const $=ge+N()*36-18,H=Q+N()*36-18;je($,H)>=.095&&T($,H)&&ne([$,H],1650)}}const Pe=Cn(a,601);_.forEach((R,Z)=>{A(R)<=606&&Pe.add({points:[R,R]},F[Z][3]/2,!0)});const G=(R,Z)=>{if(Pe.blocked(R,Z))return;const ce=U(R,Z,600,0);return ce&&{y:ce[1]}};for(const R of ve){if(W.length>=(h?28:70))break;const Z=R.width||5;if(R.bridge||R.tunnel||R.ramp||R.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(R.roadClass)||Z<2||Z>17||!R.points?.length)continue;let ce=gs,ge=0,Q;for(let P=1;P<R.points.length;P++){const[B,$]=R.points[P-1],H=R.points[P][0]-B,X=R.points[P][1]-$,ee=Math.hypot(H,X);if(ee>0&&ee<3e3){for(;ce<ee&&!(W.length>=(h?28:70));ce+=Et,ge+=Et){const ie=vs(Z),oe=[B+(ce*H-ie*X)/ee,$+(ce*X+ie*H)/ee];if(A(oe)+un<=eo){const qe=t.find(Xe=>Xe.sign===1&&Xe.width===Z&&Xe.roadClass===R.roadClass&&Math.hypot(Xe.en[0]-oe[0],Xe.en[1]-oe[1])<.01);if(!qe){Q=null;continue}const $e={...qe,station:ge,near:!0};Q&&!Q.near&&Eo(Q,$e,G,I,4),Q=$e;continue}const re=U(oe,un,600,0);if(!re||W.some(qe=>Math.hypot(qe[0]-oe[0],qe[1]-oe[1])<28))continue;W.push(oe);const[ye,be,Ue]=re,Ae=10.9+.9*Math.sin(oe[0]+oe[1]),me=Math.PI/2-Math.atan2(X,H)-i*Math.PI/180;L.push([ye,be+Ae*.5-.35,Ue,.34,Ae+.7,.34,me,7960171]),I.push([ye,be+Ae-.6,Ue,2.3,.22,.22,me,5262920]);const Ve=[-.91,-.49,.49,.91].map(qe=>[ye+Math.cos(me)*qe,be+Ae-.37,Ue-Math.sin(me)*qe,.13,.24,.13,0,7831413]);I.push(...Ve);const We={station:ge,angle:me,sign:1,en:oe,top:be+Ae-.25,studs:Ve};Eo(Q,We,G,I,4),Q=We}ce-=ee}}}function te(R,Z){R.name=Z,R.userData.siteBackdrop=R.userData.__noGtao=!0;const ce=R.material.userData.crownLayer?F.reduce((ge,Q)=>Math.max(ge,Q[1]),-1/0)+190:56;R.onBeforeRender=(ge,Q,P)=>{R.geometry.setDrawRange(0,P.matrixWorld.elements[13]>=ce?0:1/0)},j.add(R)}function q(R,Z,ce,ge=Yo(16777215)){const Q=new fn(Z,ge,R.length),P=new ta,B=new Re;R.forEach(([$,H,X,ee,ie,oe,re,ye],be)=>{P.position.set($,H,X),P.scale.set(ee,ie,oe),R[be][9]?P.quaternion.copy(R[be][9]):P.rotation.set(0,re,0),P.updateMatrix(),Q.setMatrixAt(be,P.matrix),Q.setColorAt(be,B.set(ye))}),te(Q,ce)}const se={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};if(F.length){const R=new pn;R.setAttribute("stand",new ss(new Float32Array(he),3)),q(F,R,"원경 수관",Zl(w?se[u]??se.clear:0))}L.length&&q(L,new Do(.5,.5,1,16),"원경 전주 몸통"),I.length&&q(I,new Fo,"원경 줄기와 전주");const pe=new Set([...e.buildings||[],...e.extra||[],...o?.connected?e.distantBuildings||[]:[]]),ze=[];for(const R of x){if(ze.length>(h?3500:9600))break;if(pe.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(P=>A(P)<140||A(P)>600))continue;const Z=jt(R,C,96);if(!Z)continue;const ce=Z.rings.flat(),ge=ce.map(([P,B])=>o?.(P,B)??0),Q=ge.reduce((P,B)=>P+B,0)/ge.length+Number(R.height);if(!(!Number.isFinite(Q)||Math.max(...ge)>=Q)){for(const P of Z.faces)for(const B of P)ze.push(ce[B][0],Q,ce[B][1]);for(const P of Z.rings)for(let B=0;B<P.length;B++){const[$,H]=P[B],[X,ee]=P.at(B-1),ie=Math.min(o?.($,H)??0,o?.(X,ee)??0)-.5;ze.push($,ie,H,$,Q,H,X,Q,ee,$,ie,H,X,Q,ee,X,ie,ee)}pe.add(R)}}if(ze.length){const R=new kt;R.setAttribute("position",new Ye(ze,3)),R.computeVertexNormals(),te(new ht(R,Yo(10328718,tn)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:_.length,poles:W.length,ridgeTrees:Se},{group:j,dispose(){j.removeFromParent();for(const R of j.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();j.clear()}}):null}function Ql(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let c,f;const r={minimum:-1/0,ground:0};return(n,l)=>{if(n===c&&l===f||(c=n,f=l,r.minimum=-1/0,r.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(l)))return r;const u=n<0?-1:1,d=l<0?-1:1;let h=o-(n<0?1:0),m=i-(l<0?1:0),p=0;function g(v,b){r.minimum=Math.max(r.minimum,(b-.2)/v+1.7),v===1&&(r.ground=b)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const v=n===0?1/0:e[n>0?h+1:h]/n,b=l===0?1/0:t[l>0?m+1:m]/l,x=Math.min(v,b,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,k=s.getZ(z),y=s.getZ(z+a+1),S=n/w-l/M;if(S!==0){const j=(e[h]/w-t[m]/M)/S;j>p&&j<x&&g(j,k+(y-k)*(n*j-e[h])/w)}const C=(n*x-e[h])/w,A=(l*x-t[m])/M,U=s.getZ(z+(C>A?a:1));if(g(x,k*(1-Math.max(C,A))+U*Math.abs(C-A)+y*Math.min(C,A)),x===1)break;v<=b&&(h+=u),b<=v&&(m+=d),p=x}return r}}const He=16,An=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function ec({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:c=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const r=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,k=1/0,y=-1/0,S=-1/0;for(const[C,A]of M.points)z=Math.min(z,C),y=Math.max(y,C),S=Math.max(S,A),k=Math.min(k,A);return{a:M,l:z-44,b:k-44,r:y+44,t:S+44}}),n=t*Math.PI/180,l=Math.cos(n),u=Math.sin(n),d=c?mn/He:16,h=2*d+1,m=new Float32Array(h*h),p=c?Ia(e.coast,s,t,He):null,g=c&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,v=Ia(g,s,t,He);let b=0;function x(M,z){const k=Math.hypot(M,z);if(k>=2064||p?.(M,z))return 0;const y=s[0]-M*l-z*u,S=s[1]+M*u-z*l,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let A=An((C-He)/32);if(c&&(A*=An((2064-k)/220)),v?.(M,z)&&(A*=.12),c||(A*=An((243-k)/55)*An((224-Math.max(Math.abs(y),Math.abs(S)))/45)),!A)return 0;for(const{a:L,l:W,b:_,r:V,t:N}of r){if(y<W||y>V||S<_||S>N)continue;const Y=Math.sqrt(Ge(L,[y,S],!0));if(A=Math.min(A,An((Y-23)/21)),A===0)break}if(!A)return 0;const U=k>2e3?2e3/k:1,j=s[0]+(y-s[0])*U,F=s[1]+(S-s[1])*U,I=e.edgeWeight?.(j,F)??1;return I?((e.surfaceElevation??e.elevation)(j,F)-f)*I*A:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const k=x(M*He,z*He);if(!Number.isFinite(k))return null;m[(M+d)*h+z+d]=k,b=Math.max(b,Math.abs(k))}if(!c&&b<.25)return null;function w(M,z){if(c&&Math.max(Math.abs(M),Math.abs(z))>=mn){const F=x(M,z);return Number.isFinite(F)?F:0}const k=M/He+d,y=z/He+d,S=Math.floor(k),C=Math.floor(y);if(S<0||S>=h-1||C<0||C>=h-1)return 0;const A=k-S,U=y-C,j=S*h+C;return(1-Math.max(A,U))*m[j]+Math.min(A,U)*m[j+h+1]+(A>U?(A-U)*m[j+h]:(U-A)*m[j+1])}return c&&(w.connected=!0),w}function Fa(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=mn&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let c=0;c<3;c++){const f=c===0?t:c===1?s:t-s,r=c===0?o:c===1?i:o-i,n=Math.max(f,r);for(let l=(Math.floor(Math.min(f,r)/He)+1)*He;l<n;l+=He){const u=(l-f)/(r-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function ao(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([r])=>r!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=r=>s.flatMap(([,n])=>Array.from(n.array.subarray(r*n.itemSize,(r+1)*n.itemSize))),c=r=>{let n=0;for(let l=0;l<s.length;l++){const u=s[l][1].itemSize;for(let d=0;d<u;d++,n++)o[l].push(n===1?r[n]+t(r[0],r[2]):r[n])}};function f(r,n){if(n===3){for(let b=2;b<r.length;b++)c(r[0]),c(r[b-1]),c(r[b]);return}const l=b=>n===0?b[0]:n===1?b[2]:b[0]-b[2];let u=1/0,d=-1/0;for(const b of r)u=Math.min(u,l(b)),d=Math.max(d,l(b));const h=Math.round((u+d)/(2*He))*He;if(h<=u+1e-5||h>=d-1e-5)return f(r,n+1);const m=[],p=[];let g=r.at(-1),v=l(g)-h;for(const b of r){const x=l(b)-h;if(v*x<0){const w=v/(v-x),M=g.map((z,k)=>z+(b[k]-z)*w);m.push(M),p.push(M)}x<=0&&m.push(b),x>=0&&p.push(b),g=b,v=x}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let r=0;r<i.count;r+=3)f([a(r),a(r+1),a(r+2)],0);s.forEach(([r,n],l)=>e.setAttribute(r,new vn(new n.array.constructor(o[l]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function tc(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const c=3*s[a],f=3*s[a+1],r=3*s[a+2],n=t[r]-t[f],l=t[r+1]-t[f+1],u=t[r+2]-t[f+2],d=t[c]-t[f],h=t[c+1]-t[f+1],m=t[c+2]-t[f+2],p=l*m-u*h,g=u*d-n*m,v=n*h-l*d;for(let b=a;b<a+3;b++){const x=3*s[b];o[x]+=p,o[x+1]+=g,o[x+2]+=v}}for(let a=0;a<o.length;a+=3){const c=o[a],f=o[a+1],r=o[a+2],n=1/(Math.sqrt(c*c+f*f+r*r)||1);o[a]=c*n,o[a+1]=f*n,o[a+2]=r*n}const i=new vn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function sa(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,c=t.connected?mn/He:16,f=v=>{if(t.connected)return _s(o?Math.max(v/2,2112):v/2,He);const b=[-v/2];for(let x=-c;x<=c;x++)Math.abs(x*He)<v/2&&b.push(x*He);return b.push(v/2),b},r=f(i),n=f(a),l=[],u=[],d=[],h=n.length;function m(v,b){const x=s?v:-v,w=-b,M=l.length/3;return l.push(x,w,t(v,b)),u.push(x/i+.5,w/a+.5),M}for(const v of r)for(const b of n)m(v,b);function p(v,b,x){s?d.push(v,x,b):d.push(v,b,x)}for(let v=0;v<r.length-1;v++)for(let b=0;b<h-1;b++){const x=v*h+b,w=x+h,M=x+h+1,z=x+1,k=r[v],y=n[b],S=r[v+1],C=n[b+1];if(S-k===He&&C-y===He||Math.max(Math.abs(k),Math.abs(y),Math.abs(S),Math.abs(C))>c*He){p(x,w,M),p(x,M,z);continue}const A=He*(Math.floor(k/He)-Math.floor(y/He));if(k-C>=A||S-y<=A){p(x,w,M),p(x,M,z);continue}const U=[[x,k,y],[w,S,y],[M,S,C],[z,k,C]],j=[],F=[];for(let I=0;I<4;I++){const[L,W,_]=U[I],[,V,N]=U[(I+1)%4],Y=W-_-A,J=V-N-A;if(Y>=0&&j.push(L),Y<=0&&F.push(L),Y*J<0){const fe=m(W+(V-W)*Y/(Y-J),_+(N-_)*Y/(Y-J));j.push(fe),F.push(fe)}}for(const I of[j,F])for(let L=2;L<I.length;L++)p(I[0],I[L-1],I[L])}const g=new kt;return g.setAttribute("position",new Ye(l,3)),g.setAttribute("uv",new Ye(u,2)),g.setIndex(d),tc(g),g.parameters={...e.parameters},o&&!s&&(g.orbitSurface=Ql(r,n,g.attributes.position)),g}function nc(e,t,s){if(!t)return;const o=new Map;function i(c){if(!c?.isMesh||c.geometry.type!=="PlaneGeometry"||c.rotation.x!==-Math.PI/2||!c.userData.reviewGround&&!c.material.isShadowMaterial&&c.name!=="site-weather-ground"&&!(c.userData.siteBackdrop&&c.position.y===.025))return;const f=c.geometry,r=sa(f,t,!1,!!c.userData.reviewGround);let n;t.connected&&c.userData.reviewGround&&s?.grain&&c.material?.isMeshBasicMaterial&&(Hl(r,s),n=$l(c,{...s,geometry:r})),o.set(c,{original:f,placed:r,reset:n}),c.geometry=r}const a=c=>i(c.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[c,{original:f,placed:r,reset:n}]of o)n?.(),c.geometry===r&&(c.geometry=f),r.dispose();o.clear()}}function Da(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,c,f=!1)=>{const r=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-c)/(e.north-e.south));if(!(r>=0&&n>=0&&r<t&&n<t))return null;const l=4*(r+n*t),u=i[l],d=i[l+1],h=i[l+2];return i[l+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const Un=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Co=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(Un),$t=eo;function oc({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:c,atlas:f,renderer:r,season:n,layout:l,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&c>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Ks(m),g=r?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const v=p===2||g<2048,b=v?6:12,x=v?28:64,w=P=>Qt(P,o,i),M=s||l?.level||(()=>0),z=e.full||e,k=(e.roads||[]).filter(Un),{visual:y}=Go({...e,roads:k,full:e.full&&{...z,roads:z.roads||k}}),S=As(y,w,a,c,i),C=Co(z.buildings,e.buildings,e.extra),A=Co(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Un),j=[...A.filter(P=>P.kind==="wood"),...U],F=A.filter(P=>P.kind==="field"),I=(P,B)=>{if(!s&&!l?.level)return 0;const $=M(P+4,B),H=M(P-4,B),X=M(P,B+4),ee=M(P,B-4);return[$,H,X,ee].every(Number.isFinite)?Math.hypot($-H,X-ee)/8:0};let L=U.length>0;if(!L&&(s||l?.level))for(let P=0;P<16;P++){const B=P*Math.PI/8;if(I(85*Math.cos(B),85*Math.sin(B))>=.14){L=!0;break}}const W=v?L?108:38:L||j.length?320:180,_=[],V=[],N=[],Y=[],J=[];function fe(P,B=0,$=!0,H=!1){let X=1/0,ee=-1/0,ie=1/0,oe=-1/0;for(const[be,Ue]of P.points)X=Math.min(X,be),ee=Math.max(ee,be),ie=Math.min(ie,Ue),oe=Math.max(oe,Ue);const[re,ye]=i;re<X-$t-B||re>ee+$t+B||ye<ie-$t-B||ye>oe+$t+B||_.push({row:P,l:X-B,r:ee+B,b:ie-B,t:oe+B,pad:B,closed:$,fence:H})}for(const P of[...C,...(e.distantBuildings||[]).filter(Un)])fe(P,.45);for(const P of[...A,...(t?.coast||[]).filter(Un)])(!P.kind||P.ocean||["water","beach"].includes(P.kind))&&fe(P,1);for(const P of Co(z.roads,y.roads,e.distantRoads))fe(P,(P.width||5)/2+.45,!1);for(const P of S)fe({points:[P.a,P.b]},P.width/2+.22,!1,P.kind==="fence");for(const P of e.gates||[])fe({points:[P]},2.5,!1);for(const P of e.gaps||[])fe({points:[[P.west,P.north],[P.east,P.north],[P.east,P.south],[P.west,P.south]]});l?.group?.traverse?.(P=>{for(const B of P.userData.treeShadows||[])V.push(B)});function he(P,B,$=!1,H=!1,X=null){const[ee,ie]=P,[oe,re]=w(P);if(Math.hypot(oe,re)+B>$t||Math.max(Math.abs(ee),Math.abs(ie))+B>Mt||Math.abs(oe)<a/2+15+B&&Math.abs(re)<c/2+15+B)return;for(const me of _){if(ee+B<me.l||ee-B>me.r||ie+B<me.b||ie-B>me.t||$&&me.fence)continue;if((me.row.points.length===1?(ee-me.row.points[0][0])**2+(ie-me.row.points[0][1])**2:Ge(me.row,P,me.closed))<=(me.pad+B)**2)return}const ye=H?.61:1;if(V.some(me=>me!==X&&(me.x-oe)**2+(me.z-re)**2<((me.r+B)*ye+(H?0:.28))**2))return;const be=M(oe,re);if(!Number.isFinite(be))return;const Ue=H?1.35:.65,Ae=H?.35:.1;for(const[me,Ve]of[[B,0],[0,B],[-B,0],[0,-B]]){const We=M(oe+me,re+Ve);if(!Number.isFinite(We)||Math.abs(We-be)>B*Ue+Ae)return}return{x:oe,y:be,z:re,r:B,phase:ee*2.137+ie*4.711}}let ue=0;const ke=S.filter(P=>P.kind==="fence").sort((P,B)=>{const $=((P.a[0]+P.b[0])*.5-i[0])**2+((P.a[1]+P.b[1])*.5-i[1])**2,H=((B.a[0]+B.b[0])*.5-i[0])**2+((B.a[1]+B.b[1])*.5-i[1])**2;return $-H}),Me=v?2.4:2;for(const P of ke){if(ue>=x)break;const[B,$]=P.a,H=P.b[0]-B,X=P.b[1]-$,ee=Math.hypot(H,X),ie=Math.max(1,Math.ceil(ee/Me)),oe=P.height??1.4,re=P.agri?.075:.095,ye=P.agri?4020292:5988711,be=P.agri?6060131:9212568;for(let Ue=0;Ue<=ie&&ue<x;Ue++){const Ae=he([B+H*Ue/ie,$+X*Ue/ie],.12,!0);if(!Ae)continue;const{x:me,y:Ve,z:We}=Ae;V.push(Ae),ue++,Y.push([me,Ve+oe*.5-.11,We,re,oe+.22,re,0,ye],[me,Ve+oe+.02,We,re*1.34,.06,re*1.34,0,be])}}const le=(P,B)=>P[0]-B[0]||P[1]-B[1],je=_o(k);let ae=je;je.length===k.length?y.roads!==k&&(ae=_o(y.roads)):je.some(P=>P.points.length>2)&&(ae=Go({roads:je}).visual.roads);const T=[],E=[];for(const P of ae){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!["minor","service","tertiary","secondary"].includes(P.roadClass)||!(P.width>=2&&P.width<=14)||N.length>=b)continue;let B=gs,$=0,H;const X=P.points.reduce((ee,ie,oe,re)=>oe?ee+Math.hypot(ie[0]-re[oe-1][0],ie[1]-re[oe-1][1]):0,0);for(let ee=1;ee<P.points.length&&N.length<b;ee++){const[ie,oe]=P.points[ee-1],re=P.points[ee][0]-ie,ye=P.points[ee][1]-oe,be=Math.hypot(re,ye);if(be>0&&be<2e3){for(;B<be&&N.length<b;B+=Et)if(!($+B<4||X-$-B<4)&&!(B<4&&ee>1&&!Lo(P.points[ee-2],P.points[ee-1],P.points[ee]))&&!(be-B<4&&ee+1<P.points.length&&!Lo(P.points[ee-1],P.points[ee],P.points[ee+1])))for(const Ue of[1,-1]){const Ae=Ue*vs(P.width),me=[ie+(B*re-Ae*ye)/be,oe+(B*ye+Ae*re)/be];if(Ue===1&&Math.hypot(me[0]-i[0],me[1]-i[1])+un>$t)break;const Ve=he(me,un);if(!Ve||N.some(ot=>Math.hypot(ot.x-Ve.x,ot.z-Ve.z)<23))continue;const{x:We,y:qe,z:$e}=Ve,Xe=8.65+.36*Math.sin(We+$e),Ke=-Math.atan2(ye,re)-o*Math.PI/180+Math.PI/2;N.push(Ve),Y.push([We,qe+Xe/2-.3,$e,.21,Xe+.6,.21,0,10328462,!0],[We,qe+Xe-.43,$e,2.15,.13,.13,Ke,7169886]);for(const ot of[-.91,-.49,.49,.91])Y.push([We+Math.cos(Ke)*ot,qe+Xe-.25,$e-Math.sin(Ke)*ot,.11,.24,.11,0,7831413]);const pt={pos:Ve,en:me,sign:Ue,angle:Ke,width:P.width,roadClass:P.roadClass,station:$+B,top:qe+Xe-.13,studs:Y.slice(-4)};if(Eo(H,pt,(ot,St)=>he(ot,St,!1,!1,H.pos),Y)&&T.push({points:[H.en,me],bottom:Math.min(H.top,pt.top)-.62}),H=pt,E.push(pt),Ue===1&&Math.hypot(We,$e)>eo-Et-un)for(const ot of[-Et,Et]){if(pt.station+ot<0||pt.station+ot>X)continue;const St=[me[0]+ot*re/be,me[1]+ot*ye/be],[Ut,K]=w(St);if(Math.hypot(Ut,K)+un<=eo)continue;const de=M(Ut,K);Number.isFinite(de)&&T.push({points:[me,St],bottom:Math.min(pt.top,de+9.75)-.62})}V.push(Ve);break}$+=be,B-=be}}}const ne=Da(f?.near),Se=Da(f?.far),O=(P,B,$=!1)=>ne?.(P,B,$)??Se?.(P,B,$),ve=(P,B)=>P.some($=>Ge($,B,!0)===0),xe=A.filter(P=>P.kind==="grass").concat(j.flatMap(P=>(P.holes||[]).map(B=>({points:B}))));let Pe=13791;const G=()=>(Pe=Pe*16807%2147483647)/2147483647;function te(P,B,$=!1){if(fs(e.coverGrid,P,B)||F.some(X=>Ge(X,P,!0)<=B*B))return;const H=he(P,B,!1,$);if(H){for(const X of T)if(Ge(X,P,!1)<(B+1.1)**2&&(H.cap=Math.min(H.cap??1/0,X.bottom-H.y-1.85),H.cap<2))return;return H}}function q(P,B=!1){V.push(P);const{x:$,y:H,z:X,r:ee}=P,ie=B?.58+ee*(.64+.46*G()):.48+ee*(.55+.5*G()),oe=B?ee*(.76+.22*G()):ee*(.72+.28*G());J.push([$,H-.15,X,ee,ie,oe,G()*6.283,new Re(.72+.24*G(),.75+.22*G(),.7+.22*G()),B?1:0,null,P.cap,P.phase])}const se=[];for(const P of ae){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!(P.width>=2&&P.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(P.roadClass))continue;const B=[];let $=6;for(let H=1;H<P.points.length;H++){const[X,ee]=P.points[H-1],ie=P.points[H][0]-X,oe=P.points[H][1]-ee,re=Math.hypot(ie,oe);if(re>0&&re<2e3){for(;$<re;$+=11){const ye=$;for(const be of[-1,1]){const Ue=be*(P.width/2+3.1),Ae=[X+(ye*ie-Ue*oe)/re,ee+(ye*oe+Ue*ie)/re],me=Math.hypot(Ae[0]-i[0],Ae[1]-i[1]);me<$t&&B.push({p:Ae,dist:me})}}$-=re}}B.sort((H,X)=>H.dist-X.dist||le(H.p,X.p)),B.forEach((H,X)=>se.push({...H,rank:X}))}for(const{p:P}of se.sort((B,$)=>B.rank-$.rank||B.dist-$.dist||le(B.p,$.p))){if(J.length>=(v?16:32))break;if(ve(F,P))continue;const B=te(P,1.32+G()*1.15);!B||J.some(([$,,H])=>Math.hypot(B.x-$,B.z-H)<8)||q(B,J.length%4===1)}const pe=J.length,ze=v?L?920:380:L||j.length?2600:1100;if(ne||Se||j.length||e.coverGrid?.length||L)for(let P=0;P<ze&&J.length<W;P++){const B=P*2.399963,$=16+116*Math.sqrt(G()),H=i[0]+$*Math.cos(B),X=i[1]+$*Math.sin(B),ee=[H,X],[ie,oe]=w(ee),re=I(ie,oe)>=.15,ye=ve(j,ee);if(!ye&&ve(xe,ee))continue;const be=ye||Ht(e.coverGrid,H,X)>=.52;if(!be&&Ht(e.coverGrid,H,X,"grass")>.5)continue;if(!be){if(re&&!ne&&!Se){if(C.some(Ae=>Ge(Ae,ee,!0)<225))continue}else if(!O(H,X,re)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Ae,me])=>O(H+Ae,X+me,re)).length<(re?2:3))continue}const Ue=te(ee,1.25+(be?2.85:2.35)*G(),be||re);Ue&&q(Ue,G()<(re||ve(U,ee)?.54:.44))}if(!J.length&&!Y.length)return null;const R=new xn,Z=new ta,ce=new Re;R.name="근경 식생·도로변 시설",R.userData.siteBackdrop=!0,R.userData.counts={trees:J.length,roadside:pe,poles:N.length,posts:ue},R.position.set(a/2,0,c/2),R.scale.x=-1;function ge(P,B,$,H){const X=new fn(B,$,H.length);X.name=P,X.receiveShadow=!0,X.userData.siteBackdrop=X.userData.__noGtao=!0,H.forEach(([ee,ie,oe,re,ye,be,Ue,Ae],me)=>{Z.position.set(ee,ie,oe),Z.scale.set(re,ye,be),H[me][9]?Z.quaternion.copy(H[me][9]):Z.rotation.set(0,Ue,0),Z.updateMatrix(),X.setMatrixAt(me,Z.matrix),X.setColorAt(me,ce.set(Ae))}),B.morphAttributes.position&&(H.forEach((ee,ie)=>X.setMorphAt(ie,{morphTargetInfluences:[ee[8]?1:0]})),X.morphTexture.needsUpdate=!0),R.add(X)}Y.length&&ge("도로변 전주·울타리 기둥",kr(Y),new Jt,Y);let Q;if(J.length){const P=Es(R,null);R.userData.applySeason({season:n});const B=[],$=[J.filter(H=>!H[8]),J.filter(H=>H[8]===1)];(!$[0].length||!$[1].length)&&($[0]=J.filter((H,X)=>X%2===0),$[1]=J.filter((H,X)=>X%2===1));for(let H=0;H<2&&H<J.length;H++){const X=$[H];if(!X.length)continue;const ee=H===1,ie=cl(ee,v);let oe=0;for(let ye=1;ye<ie.pos.length;ye+=3)oe=Math.max(oe,ie.pos[ye]);for(const ye of X)ye[10]&&(ye[4]=Math.min(ye[4],ye[10]/oe)),B.push({x:ye[0],z:ye[2],r:ye[3],h:oe*ye[4],evergreen:ee,phase:ye[11]});qo(R,"근경 수목",ie,P,ee?"pine":"broad");const re=R.children.at(-1);R.remove(re),re.geometry.setAttribute("treePhase",new ss(Float32Array.from(X,ye=>ye[11]),1)),ge(re.name,re.geometry,re.material,X)}if(delete R.userData.treeShadows,r?.domElement&&(Q=Fs([],B)),Q){if(s){const H=Q.mesh.geometry;Q.mesh.geometry=sa(H,s,!0),H.dispose()}Q.mesh.name="근경 수목 그림자",Q.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),R.add(Q.mesh)}}return{group:R,poleEnds:E,dispose(){R.removeFromParent(),Q&&(R.remove(Q.mesh),Q.dispose(),Q=null);for(const P of R.children)P.dispose(),P.geometry.dispose(),P.material.dispose();R.clear()}}}const $o=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Pn=512,Ao=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,ac=`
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
}`,sc=`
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
}`,ic=`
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
}`;function Ea(e,t){const s=new rs(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=_t,o.magFilter=_t,o.wrapS=ca,o.wrapT=ca,o.generateMipmaps=!1;return s}function rc(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Ea(o,i),c=Ea(o,i),f=new kt;f.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));const r=new Qs(-1,1,1,-1,0,1),n=new ei,l=new ht(f,null);l.frustumCulled=!1,n.add(l);const u=new mo({glslVersion:go,vertexShader:Ao,fragmentShader:ac,uniforms:{nearMap:{value:t},texel:{value:new Ot(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new mo({glslVersion:go,vertexShader:Ao,fragmentShader:sc,uniforms:{featA:{value:c.textures[0]},featB:{value:c.textures[1]},stepUv:{value:new Ot(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new mo({glslVersion:go,vertexShader:Ao,fragmentShader:ic,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Ot(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(c),e.render(n,r),l.material=d,e.setRenderTarget(a),e.render(n,r),l.material=h,e.setRenderTarget(c),e.render(n,r),h.uniforms.srcA.value=c.textures[0],h.uniforms.srcB.value=c.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,r)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,c.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const lc=`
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
};`;async function cc(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([lc],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,c)=>{const f=()=>{s?.removeEventListener("abort",r),i.terminate(),URL.revokeObjectURL(o)},r=()=>{f(),c(new DOMException("Aborted","AbortError"))};if(s?.aborted){r();return}s?.addEventListener("abort",r,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function fc(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const c=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const r=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!r.ok)throw new Error("material");const n=await createImageBitmap(await r.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");c.drawImage(n,0,0),i.set(c.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function uc(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=$o.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await cc(i,Pn,e)??await fc(i,Pn,e),c=new ti(a,Pn,Pn,$o.length);return c.wrapS=c.wrapT=Rn,c.generateMipmaps=!0,c.minFilter=en,c.magFilter=_t,c.anisotropy=t,c.needsUpdate=!0,c}function dc(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:c}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Je(...o.dir).normalize()}};let r=!1,n=!1,l=null;function u(h){n||!h?.near?.texture||(l?.dispose(),l=rc(e,h.near.texture),f.scanWeightA.value=l?.weightA??null,f.scanWeightB.value=l?.weightB??null,f.scanWeightsReady.value=l?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await uc(c,m);if(n||c.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${Pn}x${$o.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){r||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(r=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,l?.dispose(),l=null,f.scanWeightA.value=null,f.scanWeightB.value=null,r&&delete i.dataset.groundDetail}}}const La=`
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
`;async function hc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([Zs(()=>import("./HDRLoader-Cu1XNlyx.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:c,height:f,type:r}=new s().parse(i);if(c!==1024||f!==512||a.length!==4*c*f)return null;const n=new gn(a,c,f,ni,r);return n.colorSpace=oi,n.wrapS=Rn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=en,n.magFilter=_t,n.needsUpdate=!0,new In({side:ls,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Re},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function _a(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function pc({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,c=null,f=null,r=null,n=null,l,u=!1;function d(){a++,c&&o.material===f&&(o.material=c),c=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!r){const v=n=new AbortController;l=setTimeout(()=>v.abort(),12e3),r=hc(v.signal).then(b=>b&&(u||v.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(l))}return r}async function p(v,b=v){const x=c?.uniforms??o?.material?.uniforms,w=x?.night?.value||(x?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!_a(v,b))return d(),!1;const M=++a,z=o.material,k=f||await m();if(!k||u||M!==a||i.dataset.aerial!=="active"||o.material!==z||!_a(v,b))return!1;z!==k&&(c=z);const y=k.uniforms;return y.horizon.value.copy(c.uniforms?.horizon?.value??new Re(12374749)),y.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),y.targetAlt.value=v.alt*Math.PI/180,o.material=k,s?.(),!0}function g(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(l),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=r=n=null)}return{show:p,pause:d,dispose:g}}const Va=[60,80],Kn=`smoothstep(${Va[0]}.,${Va[1]}.,length(blendView))`,jo=new WeakMap;function Vs(e){return jo.has(e)||jo.set(e,{value:0}),jo.get(e)}function Na(e,t=0){Vs(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function mc(e,t,s,o,i){const a=new Map;function c(r){const n=t?.__neoTexCache?.near,l=r?.material;if(!n||l?.map!==n||!l.isMeshBasicMaterial||!l.transparent||!r.userData.siteBackdrop||a.has(r))return;const u=l.clone(),d=r.geometry.parameters,h=r.position,m=({position:p})=>new Je((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,g){l.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=Vs(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Ot(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Kn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},r.material=u,a.set(r,()=>{r.material===u&&(r.material=l),u.dispose()})}for(const r of e.children)c(r);const f=r=>c(r.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const r of a.values())r();a.clear()}}const Ko=Math.PI/180,gc=2*Math.PI*6378137,vc=Math.atan(Math.sinh(Math.PI))/Ko,xc=19,bc=(e,t)=>(e%t+t)%t,Dt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function yc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function wc(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function Ns(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Mc(e,t){return Ns(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Ts(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function Ta(e,t,s,o,i){const{x:a,y:c,n:f,step:r}=yc(e,t),n=o/r,l=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(c-n)),h=Math.min(f,Math.ceil(c+n)),m=u-l,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const g=(x,w)=>wc(e,(x-a)*r,(c-w)*r),v=[];for(let x=d;x<h;x++)for(let w=l;w<u;w++){const M={z:t,x:bc(w,f),y:x},z=[g(w,x),g(w+1,x),g(w+1,x+1),g(w,x+1)];v.push(Ts({tile:M,col:w-l,row:x-d,inner:s,outer:o,corners:z},M,[0,0,1]))}const b={z:t,columns:m,rows:p,metresPerTile:r,west:(l-a)*r,north:(c-d)*r,corners:[g(l,d),g(u,d),g(u,h),g(l,h)]};return{cells:v,bounds:b}}function kc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:c=16,maxTiles:f=74}=e||{},{longitude:r,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![r,n,o,i,a,...s].every(Number.isFinite)||Math.abs(r)>180||Math.abs(n)>vc||!(i>0&&a>i)||![16,17].includes(c)||!Number.isSafeInteger(f)||f<0)return Dt("invalid");const l=n*Ko,u=o%360*Ko,d=gc*Math.cos(l),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(r+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return Dt("extent");const m=Ta(h,xc,0,i,f);if(!m)return Dt("budget");const p=m.cells;for(let g=c;g>=16;g--){const v=Ta(h,g,i,a,f-p.length);if(!v)continue;const b=v.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:g,near:p,far:b,nearGrid:m.bounds,farGrid:v.bounds,tiles:[...p,...b].map(x=>x.tile)}}return Dt("budget")}function Sc(e,t){if(e?.mode!=="aerial")return Dt(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return Dt("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const c=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Dt("missing");if(!Ns(c.tile,f.tile))return Dt("mismatch");const r=Mc(c.tile,f.source);if(!r)return Dt("mismatch");i.push(Ts(c,f.source,r))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function zc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Cc({z:e,x:t,y:s}){const o=zc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const rn=({z:e,x:t,y:s})=>[e,s,t].join("/"),Wa=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function uo(e){try{e?.close()}catch{return!1}}async function Ac(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const c=await i.blob();if(o.aborted||!(c?.size>=1024))return null;const f=await s(c,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(uo(f),null):f}function jc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function c(n){if(a){uo(n);return}a=!0,clearTimeout(r),s.delete(f),o(n)}function f(){c(null),i.abort()}const r=setTimeout(f,t.timeoutMs);s.add(f),Ac(e,t.fetchImpl,t.decode,i.signal).then(c,()=>c(null))})}function Uc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let c=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return c?null:s.image},release(){c||(c=!0,--s.users===0&&(uo(s.image),s.image=null))}}}function Pc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},c=new Set;let f=0;function r(){for(;f<i&&c.size;){const d=c.values().next().value;c.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function g(){c.delete(v),m(null)}function v(){h.delete(g),f++,d().then(m,p).finally(()=>{f--,r()})}c.add(v),h.add(g),r()})}async function l(d,{signal:h}={}){const m=Array.from(d,Cc),p=new Set,g=new Map,v=()=>{for(const M of p)M();p.clear()};function b(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function x(M,z){if(!e||!t||h?.aborted)return null;let k;try{k=e({...M,path:rn(M)})}catch{return null}if(!k)return null;for(let y=0;y<z&&!h?.aborted;y++){const S=await jc(k,a,p);if(S)return{image:S,users:0}}return null}async function w(M,z){const k=[];for(const C of M){const A=rn(C);g.has(A)||(g.set(A,null),k.push(C))}let y=0;async function S(){for(;y<k.length&&!h?.aborted;){const C=k[y++],A=await n(()=>x(C,z),p);g.set(rn(C),A)}}await Promise.all(Array.from({length:Math.min(i,k.length)},S)),b()}b(),h?.addEventListener("abort",v,{once:!0});try{await w(m,3);const M=m.filter(k=>k.z>0&&!g.get(rn(k)));M.length&&await w(M.map(Wa),1),b();const z=m.map(k=>{const y=g.get(rn(k))||!k.z?k:Wa(k),S=g.get(rn(y));return S?Uc(k,y,S):null});return{tiles:z,release(){for(const k of z)k?.release()}}}finally{h?.removeEventListener("abort",v);for(const M of g.values())M&&!M.users&&uo(M.image);g.clear()}}async function u(d,h){return(await l([d],h)).tiles[0]}return{loadTile:u,loadTiles:l}}const Bc=Pc({urlFor:({path:e})=>ji({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),ln=256;function Ln(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Rc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function Ic(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,c=1+4*o;for(let f=1;f<s-1;f++)for(let r=1;r<t-1;r++){const n=f*a+r*4;for(let l=0;l<3;l++){const u=n+l;e[u]=c*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Oa(e,t,s,o,[i,a],c,f=!1){const r=document.createElement("canvas");r.width=e.columns*ln,r.height=e.rows*ln;try{const n=r.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:g,sx:v,sy:b,sw:x,sh:w}=s[o+h];n.drawImage(g,v,b,x,w,m*ln,p*ln,ln,ln)}if(f){const h=n.getImageData(0,0,r.width,r.height);Ic(h.data,r.width,r.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const l=new io(r);c.push(l),l.colorSpace=ro,l.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:l,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw r.width=r.height=0,n}}async function Fc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(Ln(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=kc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:c,dispose:f}=Rc(o);let r,n=!1;try{r=await Bc.loadTiles(i.tiles,{signal:o}),Ln(o);const l=Sc(i,r);if(l.mode!=="aerial")return null;const u=Oa(l.nearGrid,l.near,r.tiles,0,a,c,!0),d=Oa(l.farGrid,l.far,r.tiles,l.near.length,a,c);return Ln(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(l){if(Ln(o),l?.name==="AbortError")throw l;return null}finally{r?.release(),n||f()}}const Ga=3;function Dc({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Ga,outer:e+Ga,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Ec(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const c=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(c?.width)||!Number.isInteger(c?.height)||c.width<1||c.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function Lc(e,{near:t,far:s}){const o=i=>new fa(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Ot(e.x,e.z)},blendGrid:{value:new fa(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Ot(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function _n(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function _c(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,c){if(e.onBeforeCompile.call(this,a,c),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+_n(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?La:""}
   `+_n(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Kn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+_n(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Kn});`);return}a.fragmentShader=`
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
  `+_n(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Kn};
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
  `)},o}function Vc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const c=Dc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Ec(o,c),r=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Je(.49,.72,.49)}}:null,n={...Lc(c,f),...r,...i?.uniforms},l=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:v}of l)p.material===v&&(p===e&&(g.map=v.map),p.material=g),v.dispose()}}function m(p,g){const{material:v}=p;if(Array.isArray(v)||p.isInstancedMesh)throw Error("unsupported surface");const b=_c(v,g,n);l.push({mesh:p,material:v,mat:b})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,g,v,...b){u?.call(this,p,g,v,...b),i.consider(v)}),{restore:h}}catch(p){throw h(),p}}function Nc(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let l=0;;l++){const u=o.getError();if(u===o.NO_ERROR)break;if(l>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new rs(2,2),a=e.getRenderTarget(),c=e.debug,f=c.onShaderError,r=c.checkShaderErrors;let n=!0;try{return c.onShaderError=()=>{n=!1},c.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),c.checkShaderErrors=r,c.onShaderError=f,i.dispose()}}function Vn(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function Tc(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Nn=new WeakMap;function Wc(e,t,s){let o=Nn.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,c=setTimeout(()=>a.abort(),3e4),f=Fc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(c));o={key:t,controller:a,pending:f},Nn.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||Nn.get(e)!==o||(Nn.delete(e),o.controller.abort())}}}function Oc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},c,f){const r=o.domElement;let n,l,u,d,h,m=0;function p(w){!r?.dataset||r.dataset.aerial===w||(r.dataset.aerial=w,r.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function v(){++m,Na(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function b(){v(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const w=n;n=null,w&&queueMicrotask(w.release)}function x(w,M,z){const{pin:k,offset:y=[0,0],bearing:S=180,data:C}=w;if(!M||!C||!k||w.regional||!ga(globalThis.location)){b();return}if(u===w){p("fallback");return}u=null;const A=[k.latitude,k.longitude,...y].join("/"),U=++m;A!==n?.key&&(g(),n=Wc(r,A,{pin:k,offset:y,bearing:S})),p("loading"),n.pending.then(j=>{if(U===m){try{if(!j||!ga(globalThis.location)){u=w,g(),p("fallback");return}const F=o.capabilities.getMaxAnisotropy?.()||1;for(const _ of[j.near?.texture,j.far?.texture])_&&_.anisotropy!==F&&(_.anisotropy=F,_.needsUpdate=!0);const I={w:i,d:a,bearing:S,offset:y,radius:Tc(C)},L=!w.day||w.day==="now"?Vn(S):w.sun;h?h.updateAtlas?.(j):h=dc(o,j,f,L?.dir?L:Vn(S)),L?.dir&&h.uniforms.scanLight.value.set(...L.dir).normalize(),l={layer:Vc({ground:c,group:M.group,options:I,atlas:j,detail:h,verify:()=>Nc(o,e,s)}),layout:M};try{l.nature=oc({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:L,layout:M}),l.nature&&e.add(l.nature.group)}catch{l.nature?.dispose(),l.nature=null}try{const _=Jl({...w,nearPoles:l.nature?.poleEnds,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:L});_&&(_.group.name="site-horizon-belt",e.add(_.group),l.horizon=_)}catch{l.horizon=null}M.setAerial(!0,j),Na(e,I.radius),(!w.day||w.day==="now")&&z(Vn(S)),p("active"),d??=pc({skyScene:t,renderer:o,wake:f}),d.show(Vn(S),w).catch(()=>d?.pause())}catch{const F=!!l;b(),u=w,F&&z(w.sun),p("fallback")}f()}})}return{pause:v,show:x,dispose:b}}const Bn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Ha={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Gc(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const c=await a.blob();if(o.aborted)return;const f=await createImageBitmap(c,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const r=new ri(f);r.flipY=!1,r.colorSpace=ro,r.wrapS=Rn,r.needsUpdate=!0,i.texture=r}).catch(()=>{}),i}const Uo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Hc(e){return()=>(e=e*16807%2147483647)/2147483647}function qc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new gn(t,128,128,as);return s.wrapS=s.wrapT=Rn,s.generateMipmaps=!0,s.magFilter=_t,s.minFilter=en,s.needsUpdate=!0,s}const Ws=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Xc({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:c,horizon:f,lightDir:r,join:n}){return new In({side:ls,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:c,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:r},sky:{value:s?new Re(529970):new Re(o.sky).lerp(c.value,e.clouds*.83)},autumn:{value:o===Bn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ws}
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
      }`})}function Yc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=si,a.blendSrcAlpha=ii,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(c,f){i.onBeforeCompile.call(this,c,f),c.uniforms.siteJoin=t,c.uniforms.siteGrain=s,c.uniforms.siteSnow={value:o},c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function $c({w:e,d:t,h:s,size:o,weather:i,night:a,grain:c,haze:f,time:r}){const n=new ht(new pn(o*14,o*14),new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:c,haze:f,time:r,height:{value:s},size:{value:o},halfSize:{value:new Ot(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ws}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Kc({size:e,w:t,d:s,h:o,weather:i,random:a,time:c,renderer:f,night:r}){const n=i==="snow",l=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*l*3);for(let g=0;g<u;g++){const v=g*l*3;d[v]=a()-.5,d[v+1]=a(),d[v+2]=a()-.5,n||d.copyWithin(v+3,v,v+3)}const h=new kt;h.setAttribute("position",new vn(d,3));const m=new In({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:c,snow:{value:n},night:{value:r},size:{value:e},room:{value:new Je(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new li(h,m):new ci(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function Zc(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,c=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),r=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let l=-2;l<=2;l++)n*n+l*l>2||t.set([r,r,r,255],((f+n)*96+c+l)*4)}const s=new gn(t,96,96);return s.generateMipmaps=!0,s.magFilter=_t,s.minFilter=en,s.needsUpdate=!0,s}function Jc({group:e,w:t,d:s,size:o,season:i,random:a,weather:c},f,r){const n=cs.clamp(o*.5,10,19)+6.5,l=i===Bn.winter;for(const u of[-1,0,1]){const d=new xn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new fn(new Do(.64,1,1,6),new Jt({color:6508610}),m*9),g=new fn(new Do(1,1,.085,16),new Jt({color:c==="snow"?14213869:6577746}),m),v=new fn(new pn,new Jt({map:r,alphaTest:.43,side:tn}),m*99),b=new fn(new pn(5,5),new In({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);b.renderOrder=2,d.add(p,g,v,b);const x=new ta,w=new Je(0,1,0),M=new Re,z=(k,y,S,C)=>{const A=S.clone().sub(y);x.position.lerpVectors(y,S,.5),x.scale.set(C,A.length(),C),x.quaternion.setFromUnitVectors(w,A.normalize()),x.updateMatrix(),p.setMatrixAt(k,x.matrix)};for(let k=0;k<m;k++){const y=h*((k+.38+a()*.24)/m-.5),S=a()*3.1,C=3.9+a()*2.7,A=new Je(y,0,S),U=i.leaves[(k+u+1)%i.leaves.length];x.position.set(y,.043,S),x.rotation.set(0,0,0),x.scale.set(.76,1,.76),x.updateMatrix(),g.setMatrixAt(k,x.matrix),x.position.y=.055,x.rotation.x=-Math.PI/2,x.scale.set(1,1,1),x.updateMatrix(),b.setMatrixAt(k,x.matrix),z(9*k,A,new Je(y,C*.93,S),C*.018);for(let j=0;j<9;j++){const F=j*2.4+y,I=.45+j*.062,L=C*(l?(1-I)*.29:(1-I)*.41),W=new Je(y+L*Math.cos(F),C*I,S+L*Math.sin(F));j<8&&z(9*k+j+1,new Je(y,C*(I-.21),S),W,C*.006);for(let _=0;_<11;_++){x.position.copy(W),x.position.x+=(a()-.5)*1.5,x.position.z+=(a()-.5)*1.5,x.position.y+=a()*.55,x.rotation.set((a()-.5)*2,_*1.76,a()-.5);const V=C*(.19+a()*.13)*(l?1.3-I*.84:1);x.scale.set(V,V*(l?.75:1),1),x.updateMatrix();const N=k*99+j*11+_;v.setMatrixAt(N,x.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+I*.31),c==="snow"&&M.lerp(new Re(15134450),_%3===0?.47:.12),v.setColorAt(N,M)}}}}}function Qc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:c,sun:f,sunRoof:r}){const n=e.userData.__neoBounds?.topH||c||4,l=Math.max(i,a,n,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),d=e.children.find(k=>k.userData.reviewGround),h=d?.material,m=e.children.find(k=>k.material?.isShadowMaterial)?.material,p={value:0};let g=null,v=0,b=null;function x(){b?.dispose(),b=null}function w(){if(!g)return;const{group:k,sky:y,original:S,lights:C,grain:A,foliage:U}=g;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),h&&h.color.copy(S.ground),m&&(m.opacity=S.shadow),o&&(o.toneMappingExposure=S.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:j,color:F,intensity:I}of C)j.color.copy(F),j.intensity=I;k.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),y?.dispose(),A.value.dispose(),U?.dispose(),g=null}function M(k){if(!g)return!1;const{animated:y,original:S,sky:C,sides:A}=g,U=b?.texture,j=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||S.sky.map,C.uniforms.withPhoto.value=!!S.sky.map,C.uniforms.strip.value=!!U),s){const F=s.position,I=F.x-i/2,L=F.z-a/2,W=Math.hypot(I,F.y-n*.4,L);if(S.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(F.y)/(l*5.75))),o&&g.darkMap){const _=cs.smoothstep(W/l,3,13);o.toneMappingExposure=S.exposure*(.235+.067*_)}e.fog.near=Math.max(l*.06,W-l*.89),e.fog.far=e.fog.near+g.range*Math.max(l,g.minSpan);for(const{line:_,side:V}of A)_.visible=F.y>n+9||(V?V*I:L)<Math.hypot(I,L)*.25}if(y){const F=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(F-v)/1e3)),v=F}return y||!!j}function z(k){if(w(),!k){b&&queueMicrotask(()=>{g||x()});return}const{weather:y="clear",night:S=!1,mapped:C=!1}=k,A=Object.hasOwn(Uo,y)?Uo[y]:Uo.clear,U=Object.hasOwn(Bn,k.season)?Bn[k.season]:Bn.summer,j=Hc(32873),F=(y==="rain"||y==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,I={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},L=[f,r].filter(Boolean).map(ae=>({light:ae,color:ae.color.clone(),intensity:ae.intensity})),W=f?f.position.clone().sub(f.target.position).normalize():new Je(.5,.8,-.3).normalize(),_=new xn,V=[];_.name="site-atmosphere";const N={value:qc(j)},Y={value:new Re(ps(y,S))},J=Y.value.clone();if(!C&&y!=="fog"){const ae=S?y==="snow"?6385798:2635592:y==="rain"?5002847:y==="snow"?14017002:9145999;J.lerp(new Re(ae),.89)}const fe={value:0};!C&&y!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(I.resetPaving=Yc(d,fe,N,y==="snow"));const he={size:l,w:i,d:a,h:n,season:U,profile:A,weather:y,night:S,mapped:C,group:_,renderer:o,random:j,time:p,grain:N,haze:Y,horizon:J,lightDir:W,join:fe},ue=u?Xc(he):null,ke=ue&&!S&&!C&&y!=="fog"&&y!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Ha,k.season)?Ha[k.season]:null;(b?.url||null)!==ke&&(x(),ke&&(b=Gc(ke,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const Me=C||ke?null:Zc(j),le=k.data?.distantBuildings?.length?y==="clear"?91:104:42;g={original:I,group:_,sky:ue,mapped:C,darkMap:S&&C,grain:N,foliage:Me,lights:L,sides:V,join:fe,range:A.range,animated:F,minSpan:y==="fog"?10:C?le:17},u&&(u.material=ue),e.fog=new ai(J,0,l*A.range),o&&(o.toneMappingExposure=I.exposure*(S?.205:y==="rain"?.73:1)),g.relight=()=>{f&&W.copy(f.position).sub(f.target.position).normalize();for(const{light:ae}of L)ae.intensity*=S?.52:A.sunlight,ae.color.lerp(new Re(S?9418736:U.sun),S?1:.55)},g.relight(),h&&d.material.color.multiply(new Re(S?11780828:y==="rain"?7702166:y==="cloudy"?14936303:16777215)),m&&(m.opacity*=S?.44:A.sunlight),Me&&Jc(he,V,Me);const je=[];if(S){const ae=Math.max(9,Math.min(35,l*.86)),T=new ua(16766639,ae*ae*3.42,ae*3.6,2);T.position.set(i*.72,n*1.45,-ae);const E=new ua(9812976,ae*ae*1.9,ae*3.6,2);E.position.set(-ae*1.1,n*1.55,a*.91),C&&(T.position.set(i*.76+ae*.25,n*1.6,-ae*.8),E.position.set(-ae*.76,n*1.68,a+ae*.63),T.intensity*=1.58,E.intensity*=2.12),je.push(T,E),_.add(T,E)}C&&(I.resetPaving=mc(e,o,y,S,je)),(y==="rain"||y==="snow")&&_.add($c(he)),(y==="rain"||y==="snow")&&_.add(Kc(he)),_.traverse(ae=>{ae.userData.siteBackdrop=!0,ae.userData.__noGtao=!0}),e.add(_),v=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),x()}}}function ef([e,t,s,o],i,a,c){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),r=(f(e,t)+f(o,s))/2,n=Math.min(8,Math.max(1,Math.round(r/7))),l=Math.max(1,Math.round((f(e,o)+f(t,s))/3)),u=8,d=(m,p,g,v,b)=>[m[0]+g*(p[0]-m[0]),m[1]+v,m[2]+g*(p[2]-m[2]),b,g*n,-3,m[6]],h=[];for(let m=0;m<n;m++){const p=(m+.5)/n,g=d(e,t,p,0,0),v=d(o,s,p,0,l);let b,x;for(let w=0;w<=u;w++){const M=(m+w/u)/n,z=i*(1-(2*w/u-1)**2),k=d(e,t,M,z,0),y=d(o,s,M,z,l);w&&(a(b,k,y,x),h.push([b,g,k],[x,y,v])),b=k,x=y}}c(h)}function tf(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),c=e[i],f=c[0]-a[0],r=c[1]-a[1],n=Math.hypot(f,r);if(n<3)continue;const l=-r/n,u=f/n,d=(a[0]+c[0])/2,h=(a[1]+c[1])/2,m=p=>{p<s&&(s=p,o={a,b:c,i,x:d,z:h,nx:l,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,g,v,b,x]of t){if(Math.abs(d-p)>80+Math.abs(v)||Math.abs(h-g)>80+Math.abs(b))continue;const w=Math.min(1,Math.max(0,((d-p)*v+(h-g)*b)*x)),M=p+w*v-d,z=g+w*b-h,k=Math.hypot(M,z),y=(l*M+u*z)/k;k<70&&y>.45&&m(k+14*(1-y)-Math.min(20,n)*.28)}}return o}function nf(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[c,f]=i[a-1],r=i[a][0]-c,n=i[a][1]-f,l=r*r+n*n;if(l>.01&&s.push([c,f,r,n,1/l]),s.length>=1200)return s}}return s}const at=[255,255,255],Tn=[32,34,39],qa=[102,46,145],of=[155,203,58],Kt=[11,66,130],Ft=[255,194,23],af=[0,109,86],Po=[203,39,47],sf=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,at,qa,1.05,[[0,.16,qa],[.84,.16,of]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],at,1.02,[[0,.1,Kt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,at,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,af],[.67,.26,Po]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Tn,Ft,1,[[.89,.11,Ft]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Ft,Kt,1.08,[[0,.15,Kt],[.85,.15,Kt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Po,at,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Ft,at,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Kt,at,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Tn,Ft,1,[[.86,.14,Ft]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],at,1,[[.88,.12,Po]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Tn,Ft,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Tn,at,1.08,[[.93,.07,Ft]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],at,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],at,1.12,[[0,.12,Ft]],"left"],["bank",/^신한은행/,[18,75,173],at,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],at,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],at,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,at,Kt,1,[[0,.085,Kt]],"center"]],Xa=e=>"rgb("+e.join(",")+")";function rf(e,t){for(const[s,o,i,a,c,f,r]of sf){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const l=e.slice(n[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:n[0],branch:l,board:i,letter:a,height:c,stripes:f,layout:r}}}function lf(e,t,s,o){const{title:i,branch:a,board:c,letter:f,stripes:r,layout:n}=t,l=(p,g,v,b,x)=>{e.fillStyle=Xa(p),e.fillRect(g,v,b,x)};l(c,0,0,s,o);for(const[p,g,v]of r)l(v,0,o*p,s,o*g);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&l(at,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Xa(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function Ya(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function cf({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:c=0,owner:f,shops:r,project:n},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of r){const{name:p,kind:g,floor:v=1}=m;if(!Number.isInteger(v)||v<1||v>a||typeof p!="string"||!p.trim())continue;h.has(v)||h.set(v,new Map);let b=1/0;if(n&&m.point?.every(Number.isFinite)){const[x,w]=n(m.point);b=(x-e[0])*o-(w-e[1])*s}h.get(v).set(p,{name:p,kind:g,along:b})}for(const[m,p]of h){const g=m>1,v=.86*u/p.size;let b=0;const x=[...p.values()];n&&x.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of x){const z=g?null:rf(w,M),k=g?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),y=c+(g?(m-.46)*d:Math.min(d-.19-k/2,.81*d)),S=.07+.86*(b+++.5)/p.size;l.push({profile:z,owner:f,name:w,kind:M,glass:g,nx:s,nz:o,y,h:k,w:v*.96,x:e[0]+(t[0]-e[0])*S+s*.065,z:e[1]+(t[1]-e[1])*S+o*.065})}}}function ff(e,{profile:t,name:s,kind:o,glass:i,w:a,h:c},f,r,n,l){if(e.save(),e.translate(f,r),e.scale(n/a,l/c),t){lf(e,t,a,c),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*c?c:0;i||(e.fillStyle=Ya(o),e.fillRect(0,0,a,c),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*c),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,c),e.font="bold "+.75*c+"px sans-serif",e.fillStyle=Ya(o),e.fillText("약",u/2,c/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*c+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=c*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,c/2,d)),e.fillText(s,h,c/2,d),e.restore()}const Wn=()=>{};function uf(e,t){if(!globalThis.document||!t?.length)return Wn;const s=[];for(const x of t)x.shops?.length&&cf(x,s);if(!s.length)return Wn;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),c=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Wn;o.width=i*c,o.height=a*f;const r=o.getContext("2d");if(!r)return Wn;r.textAlign="center",r.textBaseline="middle";const n=[],l=[],u=[];s.forEach((x,w)=>{const{x:M,y:z,z:k,nx:y,nz:S,w:C,h:A}=x,U=w%i*c+3,j=Math.floor(w/i)*f+3;ff(r,x,U,j,c-6,f-6);for(const[I,L]of[[0,0],[1,0],[1,1],[0,1]]){const W=(I-.5)*C;n.push(M+S*W,z+(L-.5)*A,k-y*W),l.push((U+(e.scale.x<0?1-I:I)*(c-6))/o.width,1-(j+(1-L)*(f-6))/o.height)}const F=w*4;u.push(F,F+1,F+2,F,F+2,F+3)});const d=new kt;d.setAttribute("position",new Ye(n,3)),d.setAttribute("uv",new Ye(l,2)),d.setIndex(u);const h=new io(o);h.colorSpace=ro,h.anisotropy=4;const m=new Qo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new ht(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function v(){if(g)return;let x=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),x),x+=6);w.needsUpdate=!0,d.setDrawRange(0,x),p.visible=x>0}v();function b(){g||(g=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return b.sync=v,b}function df(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(r,n)=>Math.hypot(r[0]-n[0],r[1]-n[1]),i=e.map((r,n)=>o(r,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let r=0;r<4;r++){const[n,l]=e[r],u=e[(r+1)%4],d=e[(r+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-l)*(d[1]-l))>.08*i[r]*i[(r+3)%4])return null}const a=i[0]<i[1]?0:1,c=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(c,s*(t>=9?.3:.28),i[a]*f)}}function $a(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[c,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-c)*(s-f)/(n-f)+c&&(o=!o)}return o}function hf({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,c=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),a=Math.min(a,M),c=Math.max(c,M);let f=0,r=0,n=0,l=0,u=0,d=0,h=0,m=0,p=0,g=0,v=0,b=0,x;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,k=a+(c-a)*M/8;if(!$a(e,z,k)||t.some(j=>$a(j,z,k)))continue;u++;const y=w>=3&&w<=5&&M>=3&&M<=5;y&&d++;const S=s(z,k);if(!S)continue;const[C,A,U]=S;if(!(Math.max(C,A,U)<38)){if(A>C*1.2&&A>U*1.2){y&&h++,m++,p+=C,g+=A,v+=U,b+=C*C+A*A+U*U,ArrayBuffer.isView(S)&&(x??=new Map,x.has(S.buffer)||x.set(S.buffer,new Set),x.get(S.buffer).add(S.byteOffset));continue}r+=C,n+=A,l+=U,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!x||[...x.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=v/m;if(b/m-w*w-M*M-z*z<=432)return new Re().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Re().setRGB(r/(255*f),n/(255*f),l/(255*f),"srgb")}function Ka(e){if(!e)return null;try{return pf(e)}catch{return null}}function pf({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const c=a.getContext("2d",{willReadFrequently:!0});c.drawImage(e.image,0,0,512,512);const f=c.getImageData(0,0,512,512).data;return a.width=a.height=0,(r,n)=>{const l=Math.floor((r-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function mf(e,t){let s;if(t){const o=Ka(t.near),i=Ka(t.far);(o||i)&&(s=(a,c)=>o?.(a,c)??i?.(a,c))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:c,end:f,original:r}=a.roof,n=s&&hf(c,s),l=n?r.clone().lerp(n,.87):r;for(let u=a.start;u<f;u++)i.setXYZ(u,l.r,l.g,l.b)}i.needsUpdate=!0}}function gf(e,t,s,o,i,a,c){const f=i-s,r=c-o;let[n,l]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-l,p=f*m-r*h;if(Math.abs(p)>1e-8){const g=((n-s)*m-(l-o)*h)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const v=((n-s)*r-(l-o)*f)/p;if(v>=0&&v<=1)return!0}}n=u,l=d}return!1}function Za({mesh:e,parts:t},s,o,i,a,c){let f=!1,r=0;for(const d of t){const h=c||!s.some(([m,p])=>d.rings.some(g=>gf(g,d.H,m,p,o,i,a)));h&&r++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=r>0,!r)return!0;const n=e.geometry;if(r===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new vn(h,1).setUsage(fi))}const l=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)l.array[u++]=h;return l.needsUpdate=!0,n.setDrawRange(0,u),!0}const Ja=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function vf(e){const t=new Map,s=[];function o(i,a,c){const f=i,r=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),l=a==="raemian2021"?384:128;n.width=r?l:512,n.height=r?512:l;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),r&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new io(n);h.colorSpace=ro,h.anisotropy=4;const m=new Qo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Ja.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,v=p.naturalWidth*g,b=p.naturalHeight*g;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-v/2,-b/2,v,b),r){const x=c?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>x,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=Ja.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,c,f,r,n,l,u,d){if(!globalThis.document||!c)return;const h=Math.hypot(n,l);if(oo(h)<6)return;const m=d?.mark,p=o(c,m,d?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,v=.5+(d?.stripe??.24)*.5,b=u*(d?.signHeight??.78),x=Math.min(h*(2-2*v-.09),g===4?2.3:m?7.6:9.6,(u-b-.55)*2/g);if(x<=0)return;const w=new ht(new pn(x,x*g),p);w.name="단지 외벽 · "+c,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*v-l*.07/h,b+(a.base||0),r+l*v+n*.07/h),w.rotation.y=-Math.atan2(l,n),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:c}of s)a.visible=c.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const xf=900,On=.72,Qa=12;function bf(e){const t=e.length,s=e.map(([f,r],n)=>{const[l,u]=e[(n+1)%t],d=Math.hypot(l-f,u-r);return{x:f,z:r,l:d,dx:(l-f)/d,dz:(u-r)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const r=s.at(f-1),n=s[f],l=1+r.dx*n.dx+r.dz*n.dz;if(l<.22)return null;const u=(r.dz+n.dz)/l,d=-(r.dx+n.dx)/l;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===r||h===n)continue;const m=n.x-h.x,p=n.z-h.z,g=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-g*h.dx,p-g*h.dz))}}const c=Math.min(.26,.41*o/i);return c>=.075?{edges:s,inner:a.map(([f,r],n)=>[s[n].x+c*f,s[n].z+c*r])}:null}function yf(e){const t=e.reduce((c,f)=>c+f.x,0)/e.length,s=e.reduce((c,f)=>c+f.z,0)/e.length;let o=null,i=-1/0;function a(c,f){let r=!1,n=1/0;for(const u of e){const d=c-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(r=!r)}const l=Math.min(n,6)-.06*Math.hypot(c-t,f-s);r&&n>4.16&&l>i+1e-6&&(i=l,o=[c,f])}a(t,s);for(const c of e)c.l>7&&a(c.x+c.dx*c.l/2+c.dz*4.6,c.z+c.dz*c.l/2-c.dx*4.6);return o}function wf({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:c,budget:f}){const r=e.length,n=2*r;if(r>36||n>f)return null;const l=bf(e);if(!l)return null;const{inner:u,edges:d}=l,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([y,S])=>{const C=y-e[0][0],A=S-e[0][1];return[y,t+On,S,(C*s+A*o)/4,(-C*o+A*s)/4,-1]},g=([y,S],C)=>[y,t+C,S];for(let y=0,S=r-1;y<r;S=y++)c(p(e[S]),p(e[y]),p(u[y]),p(u[S]),m),c(g(u[y],0),g(u[S],0),g(u[S],On),g(u[y],On),h);const v={rise:On,quads:n};if(t<24||f-n<Qa)return v;const b=yf(d);if(!b)return v;const x=(y,S,C,A=!1)=>[b[0]+y*s-S*o,t+C,b[1]+y*o+S*s,y/3,S/3,A?-1:0],w=(y,S,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,U])=>x(A*(2.45+S),U*(1.65+S),y,C)),M=w(.035,0),z=w(1.93,0),k=w(2.12,.09);c(...w(.035,.29),h);for(let y=0,S=3;y<4;S=y++)c(M[S],M[y],z[y],z[S],i),c(z[S],z[y],k[y],k[S],h);c(...w(2.12,.09,!0),m);for(const y of[-1.68,1.68])c(x(-1.5,y,.93),x(-.1,y,.93),x(-.1,y,1.52),x(-1.5,y,1.52),h);return v.quads+=Qa,v}const Os=new Set(["trunk","primary","secondary","tertiary"]),Mf=new Set(["minor","residential","unclassified","service"]),kf=new Set(["minor","residential","unclassified"]),Sf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),zf=new Set(["school","university","college","kindergarten","civic","government","public"]),Cf=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,ho=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Lt=e=>!!e&&e!=="no"&&e!=="0",po=e=>Lt(e.bridge)||Lt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Af(e){const t=Os.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Lt(e.motorroad);return(t||Mf.has(e.roadClass))&&!Lt(e.ramp)&&!Lt(e.motorroad)&&!po(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function es(e){return!e?.roadClass||Lt(e.ramp)||Lt(e.motorroad)||po(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Os.has(e.roadClass)&&!kf.has(e.roadClass)?!1:Rs(e).centerline}function jf(e){return Sf.has(e?.roadClass)&&!Lt(e.ramp)&&!Lt(e.motorroad)&&!po(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Uf(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||po(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(ho))return;const o=s.map(t),[i,a]=o[0],[c,f]=o.at(-1),r=Math.hypot(c-i,f-a);if(!Number.isFinite(r)||r<2||r>74)return;const n=(c-i)/r,l=(f-a)/r;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*l;if(m<u-.06||Math.abs((d-i)*l-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:l,length:r,kind:e.kind,half:e.kind===3?2.5:1.7}}function Zo(e,t,s=Af){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(ho))continue;const a=i.points.map(t),c=i.width/2,f=Us(a,c+.45),r=[];let n=0;for(let l=1;l<a.length;l++){const[u,d]=a[l-1],[h,m]=a[l],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const g=(h-u)/p,v=(m-d)/p,b={x:u,z:d,dx:g,dz:v,len:p,start:n,r:c,line:i,edges:r,p:f[l-1],q:f[l]};r.push(b),o.push(b),n+=p}}return o}function Pf(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,c=e.z-o.z,f=(c*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const r=(c*o.dx-a*o.dz)/i,n=r*Math.abs(i),l=(e.length-r)*Math.abs(i);if(Math.min(n,l)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:l)-.12),m=Math.min(d,(i>0?l:n)-.12);m-h<2||s.push({e:o,at:u,s:r,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function Gs(e,{e:t,at:s,lo:o,hi:i,skew:a},c,f,r){const n=Math.min(e.half,t.r*.88),l=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,g=-1/0;for(let v=0;v<u;v++){const b=o+v*d+h,x=o+(v+1)*d-h,w=s+(b+x)*a*.5,M=e.kind===1?(x-b)*a*.5:0;for(const[z,k]of l){const y=w+z,S=w+k,C=y-Math.abs(M),A=S+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,A),C<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=A)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=r)return;const j=(I,L)=>{const W=Math.min(1,Math.max(0,(I-U.start)/U.len)),_=(U.p?.[0]??U.dz)*(1-W)+(U.q?.[0]??U.dz)*W,V=(U.p?.[1]??-U.dx)*(1-W)+(U.q?.[1]??-U.dx)*W;return[U.x+U.dx*U.len*W+L*_,.132,U.z+U.dz*U.len*W+L*V]},F=[j(y+M,x),j(y-M,b),j(S-M,b),j(S+M,x)];if(![0,2].some(I=>F.every(L=>L[I]>(I===0?c:f)/2+.35)||F.every(L=>L[I]<-(I===0?c:f)/2-.35)))return;m.push(F)}}}return m.length?{pieces:m,start:p,end:g}:null}function Bo(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function ts(e,t){if(!Array.isArray(e)||e.length<3||!e.every(ho))return null;let s=0,o=0;for(const i of e){const[a,c]=t(i);s+=a,o+=c}return[s/e.length,o/e.length]}function Bf(e,t,s,o,i,a,c,f,r){const n=Zo(e,t,es);if(!n.length||c.length>=f)return;const l=Zo(e,t,jf),u=new Map;for(const b of n)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const d=[...u.values()];function h(b,x,w){if(c.length>=f||x<2.4||x>b.total-2.4)return!1;const M=i.get(b.line)||[];if(M.some(([Y,J])=>x>Y-w&&x<J+w))return!1;const z=b.edges.find(Y=>x>=Y.start&&x<=Y.start+Y.len);if(!z||z.r<2.75)return!1;const k=x-z.start,y=z.x+z.dx*k,S=z.z+z.dz*k;if(r.some(Y=>{const J=Math.hypot(Y[0]-y,Y[1]-S),fe=Y.length>=4?Math.abs(Y[2]*z.dx+Y[3]*z.dz)>.7:!0;return J<(fe?10.5:4.8)}))return!1;const C=-z.dz,A=z.dx,U=z.r+1.2,j=y-C*U,F=S-A*U,I=y+C*U,L=S+A*U;if(oa([j,F],[I,L],s/2+.45,o/2+.45))return!1;for(const Y of l){if(Y.line===b.line)continue;const J=(Y.r+1.05)**2;if(Bo(Y,y,S)<J||Bo(Y,y-C*(z.r*.7),S-A*(z.r*.7))<J||Bo(Y,y+C*(z.r*.7),S+A*(z.r*.7))<J)return!1}const W={x:j,z:F,dx:C,dz:A,length:U*2,kind:2,half:1.65},_=z.r-.42;if(_*2<2)return!1;const V={e:z,at:x,s:U,lo:-_,hi:_,skew:0},N=Gs(W,V,s,o,f-c.length);return!N||M.some(([Y,J])=>Y<N.end+.1&&J>N.start-.1)?!1:(M.push([N.start-.1,N.end+.1]),i.set(b.line,M),r.push([y,S,z.dx,z.dz]),a&&bs(a,W,V),c.push(...N.pieces),!0)}function m(b,x,w){let M=1/0,z=0;for(const k of b.edges){const y=Math.max(0,Math.min(k.len,(x-k.x)*k.dx+(w-k.z)*k.dz)),S=(k.x+k.dx*y-x)**2+(k.z+k.dz*y-w)**2;S<M&&(M=S,z=k.start+y)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!zf.has(b?.building))continue;const x=ts(b.points,t);x&&p.push(x)}for(const b of e.places||[])ho(b?.point)&&(b.kind==="civic"||Cf.test(String(b.name||"")))&&p.push(t(b.point));p.sort((b,x)=>b[0]*b[0]+b[1]*b[1]-x[0]*x[0]-x[1]*x[1]);for(const[b,x]of p){if(c.length>=f)break;let w=null,M=null;for(const z of d){const k=m(z,b,x);k.dist<=48&&(!M||k.dist<M.dist)&&(w=z,M=k)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const g=[];for(const b of d)for(const x of b.edges)for(const w of l){if(w.line===b.line||!es(w.line))continue;const M=x.dx*w.dz-x.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const k=w.x-x.x,y=w.z-x.z,S=(k*w.dz-y*w.dx)/M,C=(k*x.dz-y*x.dx)/M;if(S<-w.r*.85||S>x.len+w.r*.85||C<-x.r*.85||C>w.len+x.r*.85)continue;const A=x.start+Math.max(0,Math.min(x.len,S)),U=x.x+x.dx*Math.max(0,Math.min(x.len,S)),j=x.z+x.dz*Math.max(0,Math.min(x.len,S));if(g.some(W=>W.chain===b&&Math.abs(W.at-A)<22))continue;const F=Math.abs(x.dx*w.dx+x.dz*w.dz),I=(w.r+x.r*F)/z+3.4,L=x.r>=4.25&&w.r>=3.75&&A>I+8&&b.total-A>I+8&&C>x.r+8&&w.len-C>x.r+8;g.push({chain:b,at:A,ix:U,iz:j,setback:I,fourWay:L,d2:U*U+j*j})}g.sort((b,x)=>b.d2-x.d2);for(const b of g){if(c.length>=f)break;const x=[b.at-b.setback,b.at+b.setback].map(M=>{const z=b.chain.edges.find(S=>M>=S.start&&M<=S.start+S.len),k=z?z.x+z.dx*(M-z.start):b.ix,y=z?z.z+z.dz*(M-z.start):b.iz;return{st:M,d2:k*k+y*y}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of x)if(h(b.chain,M,24)&&(w++,!b.fourWay||w>=2))break}const v=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const x=ts(b.points,t);x&&d.some(w=>m(w,x[0],x[1]).dist<=45)&&v.push(x)}if(v.length>=5){const b=new Uint8Array(v.length),x=[];for(let w=0;w<v.length;w++){if(b[w])continue;const M=[v[w]];b[w]=1;for(let z=w+1;z<v.length;z++)!b[z]&&Math.hypot(v[z][0]-v[w][0],v[z][1]-v[w][1])<=38&&(b[z]=1,M.push(v[z]));if(M.length>=5){const z=M.reduce((y,S)=>y+S[0],0)/M.length,k=M.reduce((y,S)=>y+S[1],0)/M.length;x.push([z,k])}}x.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of x){if(c.length>=f)break;let z=null,k=null;for(const y of d){const S=m(y,w,M);S.dist<=45&&(!k||S.dist<k.dist)&&(z=y,k=S)}if(z){for(const y of[0,-6,6,-12,12])if(h(z,k.station+y,38))break}}}}function Rf(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const c=globalThis.window?.__neoMemTier?176:416,f=[],r=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=Zo(e,t);if(l.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=Uf(m,t);if(!p)continue;const g=p.x+p.dx*p.length,v=p.z+p.dz*p.length;if(oa([p.x,p.z],[g,v],s/2+.35,o/2+.35))continue;const b=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+v.toFixed(3)].sort().join("/");(d.get(b)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+v)/2,d.set(b,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=l.length)<0||f.length>=c)break;for(const p of Pf(m,l)){const g=p.e.line,v=r.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const b=Gs(m,p,s,o,c-f.length);if(!b||v.some(([w,M])=>w<b.end+.1&&M>b.start-.1))continue;v.push([b.start-.1,b.end+.1]),r.set(g,v);const x=p.at-p.e.start;n.push([p.e.x+p.e.dx*x,p.e.z+p.e.dz*x,p.e.dx,p.e.dz]),a&&bs(a,m,p),f.push(...b.pieces)}}}}Bf(e,t,s,o,r,a,f,c,n);for(const[l,u]of r)i.set(l,[...i.get(l)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const If=new Re(5398890),Ff=new Re(12502728),Ro=new Re(3752776),Gn=.12,cn=.24,Hn=.31;function Df(e,t,s,o,i,a=If){const c=[];for(const[d,h]of e){const m=c.at(-1);if(!m){c.push({x:d,z:h,along:0});continue}const p=d-m.x,g=h-m.z,v=Math.hypot(p,g);v<.01||(m.n=[g/v,-p/v],c.push({x:d,z:h,along:m.along+v}))}if(c.length<2)return;const f=c.at(-1).along,r=Math.min(1.5,f/3),n=[],l=[],u=t+.45;for(let d=0;d<c.length;d++){const h=c[d],m=c[d-1]?.n||h.n,p=h.n||m,g=m[0]*p[0]+m[1]*p[1];h.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),h.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),l.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(l.reverse()),H:cn});for(let d=1;d<c.length;d++){const h=c[d-1],m=c[d],p=m.along-h.along,g=(b,x,w,M=0,z=0)=>{const k=(b-h.along)/p,y=Math.max(0,Math.min(1,b/r,(f-b)/r));return[h.x+(m.x-h.x)*k+x*(h.nx+(m.nx-h.nx)*k),w===0?0:Gn+(w-Gn)*y,h.z+(m.z-h.z)*k+x*(h.nz+(m.nz-h.nz)*k),x,b,M,z]},v=b=>o(g(b,-u,Gn),g(b,u,Gn),g(b,u,0),g(b,-u,0),Ro);d===1&&v(0),d===c.length-1&&v(f);for(const[b,x,w]of js(s,h.along,p)){let M=h.along+b*p;const z=h.along+x*p;for(const k of[r,f-r,z])if(!(k<=M||k>z)){o(g(M,t,cn,t,w),g(M,-t,cn,t,w),g(k,-t,cn,t,w),g(k,t,cn,t,w),a);for(const y of[-1,1]){const S=(C,A,U,j,F)=>o(g(M,C*y,A),g(k,C*y,A),g(k,U*y,j),g(M,U*y,j),F);S(t,cn,t+.12,Hn,Ro),S(t+.12,Hn,u,Hn,Ff),S(u,Hn,u,0,Ro)}M=k}}}}const Ef=`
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
`;function Lf(){const e=new Jt({side:tn}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Ef)},e}function _f(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,c=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function r(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:g,agri:v,stone:b,residential:x,dropA:w,dropB:M,side:z,normalA:k,normalB:y,bands:S,backLimit:C}of e){let ue=function(T,E,ne,Se,O,ve){const xe=te=>[[-ne,Se],[-ne,O],[ne,O],[ne,Se]].map(([q,se])=>{const pe=he(te,q,se);return pe[6]=ve,pe}),Pe=xe(T),G=xe(E);for(let te=0;te<4;te++){const q=(te+1)%4;r(Pe[te],Pe[q],G[q],G[te])}r(...Pe),r(...G.reverse())},ae=function(T){V?V!==2&&r(...T):(r(T[0],T[1],T[3],T[6]),f(T[1],T[2],T[3]),r(T[3],T[4],T[5],T[6]))};const[A,U]=t(d),[j,F]=t(h),I=Math.hypot(j-A,F-U),L=(j-A)/I,W=(F-U)/I,_=m*.5,V=p==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],N=V===2?v?-(g??1.5):g??1.31:_,Y=T=>{if(!T)return[-W,L];const E=t(T);return[E[0]-n[0],E[1]-n[1]]},J=Y(k),fe=Y(y),he=(T,E,ne)=>{const Se=T/I,O=J[0]*(1-Se)+fe[0]*Se,ve=J[1]*(1-Se)+fe[1]*Se;return[A+L*T+O*E,ne,U+W*T+ve*E,T,V?ne:E*z,N,V]};if(V?c+=I:a+=I,p==="guardrail"){const T=Math.max(1,Math.ceil(I/5));for(let E=0;E<T;E++)ue(I*E/T,I*(E+1)/T,.065,.45,.77,7);for(let E=.2;E<I;E+=2.5)ue(Math.max(0,E-.065),Math.min(I,E+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const T=g??2,E=s?Math.min(1.65,Math.max(1.05,T*.45)):T,ne=s?-1.25:-.45,Se=Math.max(1,Math.ceil(I/4));for(let O=0;O<Se;O++){const ve=I*O/Se,xe=I*(O+1)/Se;if(b){ue(ve,xe,.24,ne,E,10);continue}ue(ve,xe,.15,ne,E,8),ue(ve,xe,.175,E,E+.08,9)}continue}if(p==="block"){const T=g??1.18;if(ue(0,I,.105,0,T,4),ue(0,I,.125,T,T+.06,6),T>=1.3&&I>=2.4){const E=Math.max(1,Math.round(I/3.2));for(let ne=0;ne<=E;ne++){const Se=.18+(I-.36)*ne/E;ue(Se-.16,Se+.16,.16,0,T+.12,5),ue(Se-.19,Se+.19,.19,T+.12,T+.18,6)}}continue}if(x){const T=p==="hedge",E=g!=null?g-.085:T?1.1:p==="wall"?1.44:1.03;if(ue(0,I,T?.23:.135,0,E,4),ue(0,I,T?.27:.175,E,E+.085,6),g==null&&I>=.5){const ne=Math.max(1,Math.round((I-.5)/4.2));for(let Se=0;Se<=ne;Se++){const O=.25+(I-.5)*Se/ne;if(Se&&I<1.05)break;ue(O-.206,O+.206,.206,0,E+.24,5),ue(O-.245,O+.245,.245,E+.24,E+.34,6)}}if(!T)continue}const ke=S?.length?Cr(S,I):null,Me=T=>{const E=p==="hedge",ne=p==="fence",Se=Math.min(1,w?T:1,M?I-T:1);if(!V){const G=ke?.depth(T)??0,te=C??_,q=Math.min(Se,1-G),se=.126+.144*q,pe=[he(T,(-_-.15)*z,.06),he(T,(-_-.15)*z,se-.022),he(T,(-_-.127)*z,se),he(T,(-_-.025)*z,se),he(T,-_*z,.126+.124*q),he(T,te*z,.126+.124*Se),he(T,te*z,.06)];if(G)for(const ze of pe)ze[6]=-G;return pe}const O=E?(x?1.49:.94)+.055*Math.sin((A+U+T)*1.7):g??1.31,ve=E?(x?.22:_)*(.81+.07*Math.sin(A+3*T+U)):_;if(ne)return[he(T,0,0),he(T,0,O)];const xe=x?1.185:0,Pe=x?.2:_;return[he(T,-Pe,xe),he(T,-ve,O),he(T,ve,O),he(T,Pe,xe)]},le=[0];if(p==="hedge")for(let T=1.6;T<I-.25;T+=1.6)le.push(T);if(!V){const T=Math.min(1,I/2);w&&le.push(T),M&&I-T>le.at(-1)&&le.push(I-T)}if(ke){le.push(...ke.rows),le.sort((T,E)=>T-E);for(let T=le.length-1;T>0;T--)le[T]-le[T-1]<.001&&le.splice(T,1)}le.push(I);let je=Me(0);k||ae(je);for(const T of le.slice(1)){const E=Me(T);for(let ne=1;ne<E.length;ne++)r(je[ne-1],je[ne],E[ne],E[ne-1]);je=E}y||ae(je)}const l=new kt;l.setAttribute("position",new Ye(o,3)),l.setAttribute("edge",new Ye(i,4)),s?ao(l,s):l.computeVertexNormals();const u=new ht(l,Lf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:c}),u.receiveShadow=!0,u}const Nt=.06,ns={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Vf={beach:Nt+.001,estate:Nt-.02,field:Nt-.002,grass:Nt,park:Nt+.002,wood:Nt+.004,water:Nt+.006};function so([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[c,f]=s[a],[r,n]=s[i];f>t!=n>t&&e<c+(r-c)*(t-f)/(n-f)&&(o=!o)}return o}function dn([e,t],s,o,i=!0){for(let a=i?0:1,c=i?s.length-1:0;a<s.length;c=a++){const[f,r]=s[c],n=s[a][0]-f,l=s[a][1]-r,u=Math.max(0,Math.min(1,((e-f)*n+(t-r)*l)/(n*n+l*l||1)));if((e-f-n*u)**2+(t-r-l*u)**2<o*o)return!0}return!1}function qn(e,{points:t,holes:s},o){return dn(e,t,o)||so(e,t)&&!s?.some(i=>i?.length>=3&&so(e,i)&&!dn(e,i,o))}function Xn(e,t,s,o,i,a){if(!s.length)return;const c=new kt;c.setAttribute("position",new Ye(s,3)),c.setAttribute("color",new Ye(o,3)),c.computeVertexNormals();const f=new ea({vertexColors:!0,roughness:i,side:tn}),r=new ht(c,f);r.name=t,r.userData.siteBackdrop=r.userData.__noGtao=!0,r.receiveShadow=!0,e.add(r)}function Nf(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>jt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return co.union(...s.map(i=>i.map(a=>a.map(([c,f])=>[o(c),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Hs([e]){const t=e.map(o=>o[0]),s=e.map(o=>o[1]);return[Math.min(...t),Math.min(...s),Math.max(...t),Math.max(...s)]}function Tf(e,t){const[s,o,i,a]=Hs(e.rings),c=t.filter(({box:[f,r,n,l]})=>f<i&&r<a&&n>s&&l>o);if(!c.length)return[e];try{return co.difference(e.rings,...c.map(f=>f.rings)).map(([f,...r])=>jt({points:f,holes:r},n=>n,8192)).filter(Boolean)}catch{return[e]}}function Wf(e,t,s,o){const{rings:i}=e;if(!fo(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,c=o/2+.4;try{return co.difference(i,[[[-a,-c],[a,-c],[a,c],[-a,c]]]).map(([r,...n])=>jt({points:r,holes:n},l=>l,2048)).filter(Boolean)}catch{return[]}}const Wt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Of(e,t,s=!1){const o=e.points.map(l=>l[0]),i=e.points.map(l=>l[1]),a=s&&e.kind==="wood"?6.5:9,c=a*.22,f=Math.max(...o),r=Math.max(...i),n=[];for(let l=Math.floor(Math.min(...o)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=r;u+=a){const d=Math.round(l*487+u),h=[l+Wt(d)*2*c-c,u+Wt(d+1)*2*c-c];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((l,u)=>Wt(l.seed+31)-Wt(u.seed+31));else if(e.kind==="estate"){for(const l of n)l.rank=Math.sqrt(l.d)+Wt(l.seed+15)*83;yield*n.sort((l,u)=>l.rank-u.rank)}else yield*n.sort((l,u)=>l.d-u.d)}function Gf({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:c,level:f,continuous:r=!1}){const n=new xn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(E=>E?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return n;const u=E=>Qt(E,s,o),d=[],h=[],m=[],p=[],g=[],v=[],b=[],x=[],w=[],M=[],z=[],k=[],y=[],S=s*Math.PI/180,C=Math.cos(S),A=Math.sin(S),U=[],j=(e.full?.land||e.land||[]).filter(E=>E.kind==="water"&&E.points?.length),F=Nf(e.land||[]).sort((E,ne)=>Ge(E,o,!0)-Ge(ne,o,!0)),I=(e.estates||[]).filter(E=>E.points.length<=512).sort((E,ne)=>Ge(E,o,!0)-Ge(ne,o,!0)).slice(0,20).map(E=>({...E,kind:"estate"})),L=(e.land||[]).filter(E=>E.kind==="field"&&E.points?.length).map(E=>jt(E,u,2048)).filter(Boolean).map(({rings:E})=>({rings:E,box:Hs(E)}));for(const E of[...F,...(e.land||[]).filter(ne=>ne.kind!=="park"),...I]){if(c&&E.kind==="beach"||!Object.hasOwn(ns,E.kind)||!E.points?.length)continue;const ne=jt(E,u,2048);if(!ne)continue;const Se=E.kind==="water"&&E.ocean===!0;let O=Wf(ne,Se?"ocean":E.kind,i,a);if(Se&&b.push(E),r&&E.kind==="wood"&&e.coverGrid?.some(te=>E.points.every(([q,se])=>q>=te.west-.01&&q<=te.east+.01&&se>=te.south-.01&&se<=te.north+.01))){O.length&&U.push(E);continue}if(E.kind==="wood"&&L.length&&(O=O.flatMap(te=>Tf(te,L))),!O.length)continue;const ve=E.kind==="water",xe=new Re(ns[E.kind]),Pe=Vf[E.kind],G=E.kind==="field"?E.rowNormal??di(E.points):null;for(const{rings:te,faces:q}of O){const se=te.flat();for(const[pe,ze,R]of q)for(const Z of[pe,R,ze]){const[ce,ge]=se[Z];if(Se){g.push(ce,Pe,ge),v.push(o[0]-C*ce-A*ge,o[1]+A*ce-C*ge);continue}if(E.kind==="beach"){m.push(ce,Pe,ge),p.push(xe.r,xe.g,xe.b);continue}if(ve&&E.channel){k.push(ce,Pe,ge),y.push(xe.r,xe.g,xe.b);continue}if(!ve){const Q=o[0]-C*ce-A*ge,P=o[1]+A*ce-C*ge;h.push(Q,P,E.kind==="estate"?-1:G?2:E.kind==="wood"?1:0),d.push(G?Q*G[0]+P*G[1]:0)}(ve?M:x).push(ce,Pe,ge),(ve?z:w).push(xe.r,xe.g,xe.b)}}(E.kind==="wood"||E.kind==="park"||E.kind==="estate")&&U.push(E)}for(const E of l)U.push(E);const W=()=>{Xn(n,"지도 녹지",x,w,.96);const E=n.getObjectByName("지도 녹지");return E&&E.geometry.setAttribute("cover",new Ye(h,3)),E&&E.geometry.setAttribute("rowPhase",new Ye(d,1)),Es(n,E)};if(Xn(n,"지도 수면",M,z,.34),Xn(n,"지도 수로",k,y,.34),m.length){Xn(n,"지도 해변",m,p,1);const E=n.children.at(-1).material;E.onBeforeCompile=ne=>{ne.vertexShader=`varying vec2 sandPoint;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ne.fragmentShader=`varying vec2 sandPoint;
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const E=new kt;E.setAttribute("position",new Ye(g,3)),E.setAttribute("uv",new Ye(v,2));const ne=new ht(E,Ei(n,b,c));ne.name="지도 바다 · 해안선",ne.userData.siteBackdrop=ne.userData.__noGtao=!0,n.add(ne)}if(!U.length)return W(),n;const _=new Set,V=Ho(),N=Ho(),Y=e.full||e,J=t.map(E=>({points:[E.a,E.b],radius:E.width/2})),fe=(e.buildings||[]).filter(E=>E.residential&&E.sign&&E.height>=18),he=[...Y.buildings||[],...e.extra||[]],ue=(Y.land||[]).filter(E=>E.points?.length),ke=[...new Set([...ue,...e.land||[]])].filter(E=>E.kind==="field"&&E.points?.length);let Me=0;const le=!!(r||l.length),je=le?220:96;let ae=U.filter(E=>E.kind==="wood").length;for(const E of U){const ne=E.kind==="estate",Se=E.kind==="park",O=Se?48:ne?96:je;let ve=O;if(E.kind==="wood"&&(ve=_.size+Math.ceil((O-_.size)/Math.max(1,ae)),ae--),!(_.size>=ve))for(const{p:xe,seed:Pe}of Of(E,o,le)){if(_.size>=ve)break;const G=Se?1.68+Wt(Pe+2)*1.2:ne?1.72+Wt(Pe+2)*1.28:1.8+Wt(Pe+2)*1.55;if(ne){if(Me>=48)break;if(!fe.some(se=>{const pe=Ge(se,xe,!0);return pe>16&&pe<361})||ue.some(se=>qn(xe,se,G)))continue}if(_.has(Pe)||!so(xe,E.points)||dn(xe,E.points,G)||E.holes?.some(se=>so(xe,se)||dn(xe,se,G))||ke.some(se=>qn(xe,se,G))||j.some(se=>qn(xe,se,G))||he.some(se=>qn(xe,se,G))||J.some(se=>dn(xe,se.points,se.radius+(ne?G:.4),!1))||Y.roads?.some(se=>dn(xe,se.points,G+(se.width||5)/2+.5,!1)))continue;const[te,q]=u(xe);if(!(Math.abs(te)<i/2+G+1&&Math.abs(q)<a/2+G+1)){if(_.add(Pe),ne){Me++;const[se,pe]=xe,ze=(R,Z)=>{const ce=se+Z*G*Math.cos(R),ge=pe+Z*G*Math.sin(R),[Q,P]=u([ce,ge]);x.push(Q,Nt-.008,P),w.push(.14,.21,.075),h.push(ce,ge,-2-Z),d.push(0)};for(let R=0;R<10;R++)ze(0,0),ze((R+1)*Math.PI/5,1),ze(R*Math.PI/5,1)}rl(Se||r&&!ne?V:N,te,q,G,Pe,s*Math.PI/180,E.kind==="wood",f?.(te,q)??0)}}}const T=W();return qo(n,"공원 조경 · 위치 추정",V,T),qo(n,"수림 표현 · 위치 추정",N,T),n}const Hf=.076;function qf(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const c=e[i][0]-e[a][0],f=e[i][1]-e[a][1],r=Math.hypot(c,f);if(r>t){t=r;const n=c<0||c===0&&f<0?-1:1;s=c*n/r,o=f*n/r}}return[s,o]}function Jo(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,c]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,c),i=Math.max(i,c);return[t,s,o,i]}function Xf(e,t,s,o,i){const{rings:a}=e,[c,f,r,n]=Jo(a[0]),l=[];if(t>0&&s>0&&fo(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;l.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=c||u.l>=r||u.t<=f||u.b>=n||l.push(u.rings);for(const u of i)u.r<=c||u.l>=r||u.t<=f||u.b>=n||l.push(u.rings);if(!l.length)return[e];try{return co.difference(a,...l).map(([d,...h])=>jt({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Yf=`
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
`;function $f(){const e={value:0},t={value:0},s={value:0},o=new ea({color:4671820,roughness:.95,side:tn});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
      ${Yf}
    `)},o}function Kf({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(v=>Array.isArray(v?.points)&&v.points.length>=3);if(!a.length)return null;const c=[...e.buildings||[],...e.extra||[]],f=[];for(const v of c){if(!v?.points?.length||v.size)continue;const b=jt(v,t,512);if(!b)continue;const[x,w,M,z]=Jo(b.rings[0]);f.push({rings:b.rings,l:x-.2,b:w-.2,r:M+.2,t:z+.2})}const r=[],n=[],l=[];let u=0,d=0;const h=new Set;for(const v of a.slice(0,64)){const b=jt(v,t,2048);if(!b)continue;const x=b.rings[0],w=Math.abs(Gt(x))/2;if(w<28)continue;const[M,z,k,y]=Jo(x),S=[Math.round((M+k)*2),Math.round((z+y)*2),Math.round(w/4)].join(":");if(h.has(S))continue;h.add(S);let[C,A]=qf(x),U=-A,j=C,F=1/0,I=-1/0,L=1/0,W=-1/0;for(const[le,je]of x){const ae=le*C+je*A,T=le*U+je*j;F=Math.min(F,ae),I=Math.max(I,ae),L=Math.min(L,T),W=Math.max(W,T)}if(W-L>I-F){[C,A,U,j]=[U,j,-C,-A],F=1/0,I=-1/0,L=1/0,W=-1/0;for(const[le,je]of x){const ae=le*C+je*A,T=le*U+je*j;F=Math.min(F,ae),I=Math.max(I,ae),L=Math.min(L,T),W=Math.max(W,T)}}const _=I-F,V=W-L,N=(F+I)*.5,Y=(L+W)*.5,J=Math.max(0,_*.5-1.05),fe=Math.max(0,V*.5-1.05),he=V>=13.5&&_>=5.5?2:V>=6.2&&_>=5?1:0,ue=he===2?fe:he===1?-fe:0,Me=Xf(b,s,o,f,l).filter(le=>Math.abs(Gt(le.rings[0]))/2>=18);if(Me.length){l.push({rings:b.rings,l:M,b:z,r:k,t:y}),u++;for(const le of Me)d+=Math.abs(Gt(le.rings[0]))/2;for(const le of Me){const je=le.rings.flat();for(const[ae,T,E]of le.faces)for(const ne of[ae,E,T]){const[Se,O]=je[ne],ve=Se*C+O*A-N,xe=Se*U+O*j-Y;r.push(Se,Hf,O),n.push(ve,xe,J,ue)}}}}if(!r.length)return null;const m=new kt;m.setAttribute("position",new Ye(r,3)),m.setAttribute("parking",new Ye(n,4)),i?ao(m,i):m.computeVertexNormals();const p=$f(),g=new ht(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),g.receiveShadow=!0,g}function Zf({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:c=!1,wake:f}){const r=ec({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:c}),n=new xn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),d=Math.sin(l),h=G=>Qt(G,t,s),m=Tl(),p=[],g=vf(f);let v=!1,b=!1;const x=[];function w(){if(g.show(v),b)for(const G of x)G.visible=!1}const M=r?.connected?Li(e,a):null,{visual:z,junctions:k}=Go(e),y=new Map,S=Rf(z,h,o,i,k,y),C=As(z,h,o,i,s,y,a),A=Gf({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:M,level:r,continuous:!!r?.connected});if(n.add(A),r)for(const G of A.children)(G.name==="지도 녹지"||G.name==="지도 해변"||G.name==="지도 수로")&&ao(G.geometry,r);const U=Kf({data:z,project:h,w:o,d:i,level:r});U&&n.add(U);const j=new Map,F=[],I=new Map;function L(G){return j.has(G)||j.set(G,{pos:[],rgb:[],attr:[]}),j.get(G)}function W(G,te,q,se,pe){for(const ze of[te,q,se])G.pos.push(ze[0],ze[1],ze[2]),G.attr.push(ze[3]||0,ze[4]||0,ze[5]||0,ze[6]||0);for(let ze=0;ze<3;ze++)G.rgb.push(pe.r,pe.g,pe.b)}function _(G,te,q,se,pe,ze){W(G,te,q,se,ze),W(G,se,pe,te,ze)}let V=xf,N=0,Y=0,J=0,fe=0,he=0;const ue=e.extra?[...e.buildings,...e.extra]:e.buildings,ke=Ss(e),Me=hi(ue,e.shops),le=nf(e.roads||[],h),je=[],ae=r?.connected?e.distantBuildings:null;let T=0;for(let G=0;G<ue.length+(ae?.length||0);G++){const te=G>=ue.length,q=te?ae[G-ue.length]:ue[G],se=jt(q,h);if(!se)continue;const{rings:pe,faces:ze}=se;if(fo(pe[0],o,i,pe.slice(1))&&(te||q.size||!Ui(pe,o,i))){!te&&!q.size&&J++;continue}const R=pe[0].reduce(([Ie,De],[Te,Oe])=>[Ie+Te,De+Oe],[0,0]),Z=Me.get(q),ce=Z?.length&&!q.residential&&!q.industrial,ge=q.estimated&&!q.explicitHeight&&!q.registryHeight&&q.floors&&q.height===q.floors*3,Q=q.building==="house"?2.8:q.building==="greenhouse"?3.1:q.building==="barn"?3.8:q.building==="religious"?4.2:q.building==="school"?3.6:ce||q.building==="retail"?3.5:3,B=q.industrial&&q.floors===1&&q.estimated&&!q.registryHeight&&!q.explicitHeight?Math.max(6,q.height):ge?Q*q.floors:Math.min(te?650:400,Math.max(2,Number(q.height)||7)),$=L(te?"skyline":Math.round(Math.atan2(R[0],R[1])*12/Math.PI));let H=r?r(R[0]/pe[0].length,R[1]/pe[0].length):0;const X={mesh:{visible:!0},start:$.pos.length/3,rings:pe,H:B+H,base:H};($.parts??=[]).push(X),te||I.set(q,X);const ee=pe[0],ie=ee.reduce((Ie,De,Te)=>{const Oe=ee[(Te+1)%ee.length];return Math.max(Ie,Math.hypot(De[0]-Oe[0],De[1]-Oe[1]))},0),oe=Math.abs(Gt(pe[0]))/2,re=!!(e?.industrialZones?.length&&q.points?.length&&e.industrialZones.some(Ie=>Ge(Ie,q.points[0],!0)===0)),{kind:ye,seed:be,pitch:Ue,levels:Ae,ux:me,uy:Ve,shell:We,roof:qe,accent:$e,design:Xe,hall:Ke}=_l(q.points,B,q);X.use=ce?Fe.shop:Br(q,B,{kind:ye,levels:Ae,hall:Ke,district:ke,area:oe,span:ie,inIndustrialZone:re});const pt=!!Xe||!!q.levels||!!q.sign&&q.residential===!0&&B>=18,{shell:ot,roof:St}=El(X.use,be,We,qe,pt),Ut=te?null:tf(pe[0],le);Z&&Ut&&!q.industrial&&!q.residential&&je.push({...Ut,project:h,base:H,height:B-.23,levels:Ae,shops:Z,owner:X});const K=new Re(ot),de=new Re(St),we=K.clone().multiplyScalar(.68),Ne=pe.flat(),Le=ye===4||X.use===Fe.factory||X.use===Fe.warehouse||X.use===Fe.barn,_e=-me*u+Ve*d,Be=-me*d-Ve*u,st=Ie=>{const[De,Te]=Ne[Ie],Oe=De-Ne[0][0],it=Te-Ne[0][1];return[De,B,Te,(Oe*_e+it*Be)/(Le?.72:3.6),(-Oe*Be+it*_e)/5,Le?-2:-1,be]},bn=q.estimated!==!1,yn=[Fe.house,Fe.factory,Fe.warehouse,Fe.religious,Fe.greenhouse,Fe.barn].includes(X.use),rt=q.roof!=="flat"&&(q.industrial||q.building||r?.connected&&(Ke>0||yn))&&!te&&!q.size&&!q.registryHeight&&!q.explicitHeight&&bn&&pe.length===1&&(Ae<=2||X.use===Fe.religious&&Ae<=3)&&df(Ne,X.use,B),ia=rt&&X.use===Fe.greenhouse&&Ae===1&&!q.roof;if(ia){if(r){const De=(Te,Oe)=>-r(Te,Oe);De.connected=r.connected;for(let Te=0;Te<Ne.length;Te++)H=Math.max(H,-Fa(De,...Ne.at(Te-1),...Ne[Te]));X.base=H,X.H=H+B}const Ie=[0,1,2,3].map(De=>st((De+rt.i)%4));ef(Ie,rt.rise,(...De)=>_($,...De,de),De=>{X.H+=rt.rise,X.roof={block:q,end:$.pos.length/3,original:de};for(const Te of De)W($,...Te.map(Oe=>Oe.slice(0,3)),K)})}else if(rt){const[Ie,De,Te,Oe]=[0,1,2,3].map(Ze=>st((Ze+rt.i)%4)),it=(Ze,Vt)=>Ze.map((nn,mt)=>mt===1?B+rt.rise:(nn+Vt[mt])/2),Qe=it(Ie,De),et=it(Te,Oe);_($,Ie,Qe,et,Oe,de),_($,Qe,De,Te,et,de),X.H+=rt.rise,X.roof={block:q,end:$.pos.length/3,original:de};const Ee=Ze=>Ze.slice(0,3);W($,Ee(Ie),Ee(De),Ee(Qe),K),W($,Ee(Te),Ee(Oe),Ee(et),K)}else{for(const[Ie,De,Te]of ze)W($,st(Ie),st(Te),st(De),de);!te&&!q.size&&(X.roof={block:q,end:$.pos.length/3,original:de})}const Fn=!te&&q.residential&&B>=18&&pe.length===1&&V>0&&wf({ring:pe[0],H:B,U:_e,V:Be,shell:K,roof:de,quad:(...Ie)=>_($,...Ie),budget:V});if(Fn&&(V-=Fn.quads),!te)for(const Ie of pe)p.push({pts:Ie,H:B,owner:X});const qs=!te&&q.sign?wl(pe[0],_e,Be):null;for(const Ie of pe)for(let De=0,Te=Ie.length-1;De<Ie.length;Te=De++){const[Oe,it]=Ie[Te],[Qe,et]=[Ie[De][0]-Oe,Ie[De][1]-it],Ee=Math.hypot(Qe,et);if(Ee<1e-6)continue;const Ze=Ie===pe[0]&&De===Ut?.i,Vt=X.use===Fe.factory||X.use===Fe.warehouse||X.use===Fe.barn,nn=le.length||!Ke?Ze:Ie===pe[0]&&Qe*_e+et*Be<-.8*Ke,mt=(q.industrial===!0||["factory","warehouse","barn"].includes(q.building)||(re||ke==="industrial")&&!q.residential&&Ee>=9)&&!q.holes?.length,Pt=(B-.23)/Math.max(1,Ae),gt=Vt&&nn&&!te&&Ee>=6&&B>=3&&(Ae===1&&Ke>0||mt&&Ae<=2&&Pt>=2.7),zt=Vt?4.6:X.use===Fe.greenhouse?3.2:X.use===Fe.shop?3.3:X.use===Fe.religious?3.8:3.55,qt=te?Math.max(1,Math.round(Ee/Ue)):gt?Math.max(Ee>=6?3:1,2*Math.floor(Ee/zt/2)+1):X.use===Fe.house?Ze?Math.min(4,Math.max(1,Math.round(Ee/4.2))):Math.max(1,Math.min(2,Math.floor(Ee/6.5))):Math.max(1,Math.round(Ee/(Ze?zt:zt*1.4))),Xt=gt?6+Math.min(.86,4.2/Pt):ye+.1+.8*((be+(De+1)*.61803398875)%1),Yt=(lt,vt,on)=>[Oe+lt*Qe,vt,it+lt*et,lt*qt-(gt||Ze&&X.use===Fe.shop?Math.floor(qt/2):0),vt*Ae/(te?B:B-.23),on,be],Bt=(lt,vt,on,wn)=>_($,Yt(0,lt,wn),Yt(1,lt,wn),Yt(1,vt,wn),Yt(0,vt,wn),on);if(!te&&(q.levels||q.sign&&B>=18)&&Ie===pe[0]){const lt=new Re($e??7049602),vt=new Re(10197902),on=oo(Ee);if(on<16&&(!q.housingFloors||Math.abs(Qe*_e+et*Be)<Ee*.4)){if(Bt(0,3,vt,0),Bt(3,B-.23,K,0),qs?.has(De)){const nt=n.children.length;g.add(n,X,q.sign,Oe,it,Qe,et,B,Xe),n.children.length>nt&&x.push(n.children[nt])}const Ct=(nt,bt)=>[Oe+nt*Qe-et*.04/Ee,bt,it+nt*et+Qe*.04/Ee],tt=Xe?.stripe??.24,xt=B*(Xe?.rise??1)-.23,Rt=(nt,bt,Mn,At,an)=>_($,Ct(nt,Mn),Ct(bt,Mn),Ct(bt,At),Ct(nt,At),an);Rt(.025,tt,3,xt,lt),Xe&&(Rt(tt+.01,tt+.027,3,B-.23,we),Rt(.86,.98,3,Math.min(.39*B,15),lt),.13*B>3&&Rt(tt+.027,.86,3,Math.min(.13*B,5.5),vt))}else if(on<6)Bt(0,B-.23,K,Ee>=2.1?Xt:0);else{const Ct=Math.max(1,Math.round((Ee+1e-9)/12)),tt=(xt,Rt,nt,bt)=>[Oe+xt*Qe-nt*et/Ee,Rt,it+xt*et+nt*Qe/Ee,xt*Ct*3,Rt*Ae/(B-.23),bt,be];for(let xt=0;xt<Ct;xt++){const Rt=xt/Ct,nt=(xt+1/3)/Ct,bt=(xt+1)/Ct,Mn=(At,an,ra,la,Xs,Dn)=>_($,tt(At,ra,an,Dn),tt(la,ra,an,Dn),tt(la,B-.23,an,Dn),tt(At,B-.23,an,Dn),Xs);Mn(Rt,0,0,nt,lt,Xt),Mn(nt,.57,0,bt,K,Xt);for(const At of[nt,bt])_($,tt(At,0,0,0),tt(At,0,.57,0),tt(At,B-.23,.57,0),tt(At,B-.23,0,0),we);_($,tt(nt,B-.23,0,0),tt(bt,B-.23,0,0),tt(bt,B-.23,.57,0),tt(nt,B-.23,.57,0),de)}}}else{const lt=q.residential&&B>=18&&oo(Ee)<=16&&Math.abs(Qe*_e+et*Be)<.2*Ee,vt=!te&&!lt&&Ee>2&&B>=2.6&&B<3.5&&X.use!==Fe.other&&(!Ke||X.use===Fe.house||X.use===Fe.shop||X.use===Fe.greenhouse||X.use===Fe.barn);vt&&(X.low??=[]).push($.pos.length/3),(Ze||gt)&&(X.front??=[]).push($.pos.length/3),Bt(0,te?B:B-.23,K,!lt&&Ee>2&&(B>=3.5||(Ke>0||vt)&&!te)?Xt:0)}te||(Fn?Bt(B-.23,B+Fn.rise,K,0):Bt(B-.23,B,we,0))}if(r){for(let Ie=X.start*3+1;Ie<$.pos.length;Ie+=3)$.pos[Ie]+=H;for(const Ie of pe)for(let De=0;De<Ie.length;De++){const[Te,Oe]=Ie.at(De-1),[it,Qe]=Ie[De],et=Math.ceil(Math.hypot(it-Te,Qe-Oe)/(te?16:6));let Ee=Te,Ze=Oe;for(let Vt=1;Vt<=et;Vt++){const nn=Vt/et,mt=Te+(it-Te)*nn,Pt=Oe+(Qe-Oe)*nn,gt=Fa(r,Ee,Ze,mt,Pt)-.2;if(gt<H-.2){const zt=ia?Math.max(gt,H-.32):gt;if(_($,[Ee,zt,Ze],[mt,zt,Pt],[mt,H,Pt],[Ee,H,Ze],we),zt>gt){const qt=(Xt,Yt,Bt)=>[Xt,Yt,Bt,Math.hypot(Xt-Te,Bt-Oe),zt-Yt,0,-1];_($,qt(Ee,gt,Ze),qt(mt,gt,Pt),qt(mt,zt,Pt),qt(Ee,zt,Ze),we)}}Ee=mt,Ze=Pt}}}X.end=$.pos.length/3,te?T++:q.size?Y++:N++}const E=L("roads");for(const G of e.roads){const te=va(G);let q;for(const se of G.points){const pe=h(se);if(q&&oa(q,pe,o/2+te,i/2+te)){G.bridge===!0?he++:fe++;break}q=pe}}for(const G of z.roads){const{paving:te,curb:q,margin:se}=m.startRoad(G,E.pos.length/3),pe=G.points.map(h),ze=va(G);if(G.bridge===!0){Df(pe,ze,k.get(G),(...ce)=>_(E,...ce),p,te);continue}const R=Us(pe,ze+se);let Z=0;for(let ce=1;ce<pe.length;ce++){const[ge,Q]=pe[ce-1],[P,B]=pe[ce],$=P-ge,H=B-Q,X=Math.hypot($,H);if(X<.01)continue;const ee=(oe,re,ye,be=0,Ue=0)=>{const Ae=R[ce-1],me=R[ce],Ve=H/X,We=-$/X;return[ge+$*oe+re*((Ae?.[0]??Ve)*(1-oe)+(me?.[0]??Ve)*oe),ye,Q+H*oe+re*((Ae?.[1]??We)*(1-oe)+(me?.[1]??We)*oe),re,Z+X*oe,be,Ue]},ie=G.roadClass==="path"?.106:.12;for(const[oe,re,ye]of[[ze+se,.087,q],[ze,ie,te]]){const be=oe===ze?ze:0;for(const[Ue,Ae,me]of be?js(k.get(G),Z,X):[[0,1,0]])_(E,ee(Ue,oe,re,be,me),ee(Ue,-oe,re,be,me),ee(Ae,-oe,re,be,me),ee(Ae,oe,re,be,me),ye);for(const Ue of ce===1?[0,1]:[1]){if(R[ce-1+Ue])continue;const Ae=me=>[ge+$*Ue+oe*Math.cos(me*Math.PI/6),re-.009,Q+H*Ue+oe*Math.sin(me*Math.PI/6)];for(let me=0;me<12;me++)W(E,ee(Ue,0,re-.009),Ae(me),Ae(me+1),ye)}}Z+=X}}for(const{line:G,tris:te}of Qr(z.roads,h)){const{paving:q}=m.startRoad({...G,lanes:1,width:3},E.pos.length/3);for(const[se,pe,ze]of te)W(E,se,pe,ze,q)}if(S.length){m.startRoad({surface:"asphalt"},E.pos.length/3);const G=new Re(15329503);for(const[te,q,se,pe]of S)_(E,te,q,se,pe,G)}for(const[G,te]of j){if(!te.pos.length)continue;const q=new kt;if(q.setAttribute("position",new Ye(te.pos,3)),q.setAttribute("color",new Ye(te.rgb,3)),q.computeVertexNormals(),q.setAttribute("street",new Ye(te.attr,4)),G!=="roads"){const pe=new Uint8Array(te.pos.length/3);for(const ze of te.parts){pe.fill(ze.use,ze.start,ze.end);for(const R of ze.low||[])pe.fill(ze.use+20,R,R+6);for(const R of ze.front||[])pe.fill(pe[R]+40,R,R+6)}q.setAttribute("facadeUse",new os(pe,1))}G==="roads"&&(m.bindRoads(q),r&&ao(q,r));const se=new ht(q,G==="roads"?m.road:m.wall);se.userData.siteBackdrop=!0,se.userData.__noGtao=!0,se.receiveShadow=!0,n.add(se),te.mesh=se,G==="skyline"&&(se.name="원경 건물"),G!=="roads"&&F.push({mesh:se,parts:te.parts,far:G==="skyline",outside:!1})}const ne=_f(C,h,r);ne&&n.add(ne);const Se=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],O=Mt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let ve;const xe=Fs(p,A.userData.treeShadows);if(xe&&r){const G=xe.mesh.geometry;xe.mesh.geometry=sa(G,r,!0),G.dispose()}xe&&n.add(xe.mesh);const Pe=uf(n,je);return{group:n,shore:M,count:N,distantCount:T,illustrated:Y,omitted:J,cutRoads:fe,cutBridges:he,walls:p,level:r,setAerial(G,te){mf(F,G?te:null),m.setAerial(G),b=G===!0,w()},baseAt:(G,te,q)=>I.get(G)?.base??r?.(te,q)??0,displayed:G=>!!I.get(G)?.mesh?.visible,lighting(G){A.userData.applyWater?.(G),A.userData.applySeason?.(G),U?.material.userData.apply?.(G),ne?.material.userData.weather(G.weather),m.apply(G),v=G.night;const te=G.sun;xe?.paint(G.weather,G.night,te?.dir?{dir:[-te.dir[0],te.dir[1],te.dir[2]]}:te,G.season)},update(G,te=!1){const q=o/2-G.position.x,se=G.position.z-i/2,pe=G.position.y;if(!ve||ve.x!==q||ve.z!==se||ve.h!==pe||ve.walking!==te){ve={x:q,h:pe,z:se,walking:te};let ze=!1;for(const R of F)if(R.far){const Z=Math.max(Math.hypot(q,se),Math.hypot(o,i)/2)>=O;(Z||R.outside)&&Za(R,Se,q,pe,se,te),R.outside=Z}else Za(R,Se,q,pe,se,te)&&(ze=!0);ze&&(Pe.sync?.(),xe?.refresh())}w()},dispose(){n.removeFromParent(),xe?.dispose(),A.removeFromParent();for(const G of A.children)G.geometry.dispose(),G.material.dispose();Pe();for(const G of n.children)G.geometry.dispose();U?.material.dispose(),ne?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function Jf(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,c)=>a!==o.dir[c]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function fu(e,t,s,o){const{scene:i,camera:a,w:c,d:f}=e;let r,n,l,u,d,h;const m=i.children.find(j=>j.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=i.children.filter(j=>j.userData.yardStripe),v=new Set,b={value:null},x=[-.55,.64,.53],w=p?Oc(e,m,o):null;let M=null,z=null;function k(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(c/2-a.position.x,a.position.z-f/2)}function y(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function S(){if(y(),!!l){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),r?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const j of v)j.visible=!0;v.clear()}}function C(){if(l){if(n){n.group.visible=!0;for(const F of g)F.visible&&(v.add(F),F.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(l);const j=new Map;for(const{pts:F,owner:I}of n.walls||[])j.has(I)||j.set(I,[]),j.get(I).push(F.map(([L,W])=>[c/2-L,f/2+W]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),r.apply({...l,mapped:!!n}),b.value=l.sun?.dir||x,n?.level&&!h&&(h=nc(i,n.level,{...l,w:c,d:f,groundSun:b,grain:r.grain,shore:n.shore})),h){const j=n.level,F=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:c/2,cz:f/2,radius:F,height(I,L){const W=c/2-I,_=L-f/2,V=F/Math.max(F,Math.hypot(W,_));return j(W*V,_*V)}}}d.apply(l),h?w?.show(l,n,j=>{const F={...l,sun:j};t.siteSun=j?.alt>0?j:null,s(t.siteSun?"현장":"기본"),n.lighting(F),r.relight(),b.value=j?.dir||x}):w?.dispose(),o()}}function A(j,F=!1){if(F&&Jf(l,j)||!j&&!l)return;if(S(),(!j?.data||l?.data!==j.data||l?.terrain!==j.terrain||l?.bearing!==j.bearing||l?.offset!==j.offset)&&(n?.dispose(),n=null),(!u||!j||l?.terrain!==j.terrain||l?.offset!==j.offset||l?.bearing!==j.bearing||l?.data!==j.data||l?.season!==j.season||l?.weather!==j.weather||l?.night!==j.night)&&(u?.dispose(),u=null),l=t.siteContext=j,!l){w?.dispose(),s("기본");return}try{r??=Qc(e),d??=Pi(e),j.data&&!n&&(n=Zf({...j,w:c,d:f,connected:p,wake:o}),i.add(n.group)),j.terrain&&!u&&(u=_i({...j,w:c,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(L){throw S(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,l=t.siteContext=null,s("기본"),L}}function U(){S(),w?.dispose(),u?.dispose(),u=null,r?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,r=null,l=null}return t.siteContext&&A(t.siteContext),{beforeFrame(j){return z=j,o(),()=>{z===j&&(z=null)}},apply:A,suspend:S,resume:C,dispose:U,active:()=>!!l,clearOrbit(){const j=k();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,F)=>!!n?.group.visible&&nr(e,t,j,F,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!l))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const F=M&&a.near===M.near?M.base:a.near,I=a.position.y-(k()?.ground??0),L=Math.max(F,Math.min(12,I/32));L!==a.near&&(a.near=L,a.updateProjectionMatrix(),M={base:F,near:L})}else y();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Ti(e.renderer.domElement,a,l.bearing),tr(e,l,n,t.fp?.on||t.fp?.trans),!!r.update()||!!j}}}const Yn=(e,t,s)=>Math.max(t,Math.min(s,e));function Qf({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const c=k=>Qt(k,t,s),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const y=Bi(k,c);if(!y||fo(y[0],o,i,y.slice(1)))continue;const S=Math.sqrt(Ge(k,s,!0)),C=Yn(k.height||5,2,400);let A=0,U=0;for(const j of y[0])A+=j[0],U+=j[1];f.push({distance:S,height:C,angle:Math.atan2(A,U)})}f.sort((k,y)=>k.distance-y.distance);const r=e.roads.map(k=>Math.sqrt(Ge(k,s,!1))).sort((k,y)=>k-y),n=Math.max(o,i),l=f.slice(0,4),u=Math.max(0,...l.map(k=>k.height)),d=l[0]?.distance||0,h=r.length?Math.min(r[0]+9,l.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let k=0;k<12;k++){const y=Math.PI-.58+k*Math.PI/6;let S=0;for(const C of l){const A=Math.cos(y-C.angle);S+=(A>.65?-3:-A)/(1+C.distance/50)}S>g&&(g=S,p=y)}const v=lo({data:e,bearing:t,offset:s},o,i).filter(k=>k.kind!=="road"&&k.distance<100),b=v.filter((k,y)=>v.findIndex(S=>S.name===k.name)===y).slice(0,3);let x=m;if(b.length){let k=0,y=0;for(const S of b){const C=S.height>20?1.85:1;k+=C*S.x/S.distance,y+=C*S.z/S.distance,x=Math.max(x,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,y)>.45&&(p=Math.atan2(-k,-y))}const w=b.length&&e.extra?.length?1.06:Yn(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(x*2/Yn(a,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/Yn(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function uu(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:c,span:f,vx9:r,vy9:n}=Qf(e,t,s,o.aspect),l={rx:a,ry:-c,zoom:.88,dk9:1,vx9:r,vy9:n};if(!i(l))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...l,dk9:Math.max(1.5,f/d)})}export{cu as Controls,uu as moveOverview,fu as siteView};
