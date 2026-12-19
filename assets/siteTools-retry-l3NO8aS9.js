const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-BgVb8PEj.js","./vendor-three-CKwYLB-a.js"])))=>i.map(i=>d[i]);
import{d as we,bT as Et,j as B,cD as Ao,cG as Ds,e as Fs,r as Is,_ as Es}from"./index-B60HfKef.js";import{V as Qe,I as jo,D as an,y as Tt,L as St,B as pt,F as Ge,ay as Lt,x as Nt,M as rt,f as Be,az as Ka,m as $n,t as Xo,r as nn,s as Yo,R as Mn,aA as $a,ah as sn,b as Ut,J as rn,X as Uo,aw as Ls,ao as Qt,ap as Ko,O as _s,o as Vs,aB as io,aC as ro,aD as Ts,W as Za,w as oa,k as Ns,aE as Ws,S as kn,a9 as Ja,n as Zn,ar as aa,aF as Os,aG as sa,C as Gs,aH as Hs,T as qs,a5 as Qa,aI as Xs,a2 as Ys,aJ as Ks}from"./vendor-three-CKwYLB-a.js";import{n as Jn,f as $s,s as pn,l as ia,t as Pt,a as _t,b as Zs,i as $o,c as Js}from"./siteSources-retry-DzdkSchZ.js";import{bM as Qs,bN as jn,bO as ei,bP as lo,bQ as ti,bR as ni,bS as es,bT as ts,bU as ra,bV as oi,bW as ai,bX as si,bY as ii,bZ as ns,b_ as la,b$ as ri,c0 as ca,c1 as li,c2 as ci,c3 as fi,c4 as ui,c5 as di,c6 as Zo,c7 as Ne,c8 as ht,c9 as Vt,ca as hi,cb as fa,cc as Nn,cd as Qn,ce as pi,cf as mi,cg as gi}from"./usePreviewWarm-Bvz-pyBI.js";import{l as co,a as vi,b as xi,h as os,s as bi,c as yi,d as Bt,e as wi,m as Mi,t as ki}from"./siteEnvironment-retry-Db9AZ9sN.js";import{b as ua}from"./siteLocator-retry-D4N7e-Z-.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-B7gYuLpk.js";function Si(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const Wn=new WeakMap;function as(e,t){e.style.setProperty("--north",t+"deg")}function zi(e,t){const s=Wn.get(e)||{};return s.node=t,Wn.set(e,s),s.angle!=null&&as(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Ci(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(Si(s,o[0],o[2])*10)/10;let a=Wn.get(e);a||Wn.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&as(a.node,i))}const tn=new WeakMap,at=new Qe,Ai=135;function ji(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Ui(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Pi(e){const t=tn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function da(e){const t=tn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Bi(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};tn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},r=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=r(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",c,!0)),tn.get(e)===o&&tn.delete(e)}}function Ri(e,t,s,o,i=16){const a=new Set,r=[];for(const f of e){const{name:l,half:n}=f;let{x:c,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=l.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(c<-24||c>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),x=Math.max(t-n-6,t/2),b=Math.min(Math.max(28,d+2),s-6);c=Math.max(p,Math.min(x,c)),u=Math.max(b,Math.min(s-6,u))}else if(c<n+5||c>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,x,b,g])=>c+n>p&&c-n<b&&u>x&&u-d<g))continue;if(!r.some(p=>Math.abs(c-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(r.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(m),r.length>=i))break}}return r}function Di([e,t,s],[o,i,a],r){const f=o-e,l=a-s;if(i<.75*Math.hypot(f,l))return!0;for(const{pts:n,H:c,owner:u}of r){const d=u?.H??c;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,x]of n){const b=p-h,g=x-m,v=f*g-l*b;if(Math.abs(v)>1e-8){const w=((h-e)*g-(m-s)*b)/v;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*l-(m-s)*f)/v;if(M>=0&&M<=1)return!0}}h=p,m=x}}return!1}function Fi(e,t,s){const[o,i,a,r]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,r+4]}function Ii(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[i],[l,n]=e[a];f>s!=n>s&&t<(l-r)*(s-f)/(n-f)+r&&(o=!o)}return o}const ha=new WeakMap;function Ei(e){let t=ha.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);ha.set(e,t)}return t}function Li([e,t,s],[o,i,a],r,f=2.5){const l=o-e,n=a-s,c=Math.hypot(l,n);if(c<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of r||[]){const{pts:x,H:b,owner:g}=p,[v,w,M,z]=Ei(p);if(M<u||v>d||z<h||w>m)continue;const k=g?.H??b;if(k<=Math.min(t,i)||g?.mesh?.visible===!1||Ii(x,e,s))continue;let[y,S]=x.at(-1);for(const[C,j]of x){const U=C-y,A=j-S,D=l*A-n*U;if(Math.abs(D)>1e-8){const P=((y-e)*A-(S-s)*U)/D;if(P*c>f&&P<.98&&t+P*(i-t)<k){const W=((y-e)*n-(S-s)*l)/D;if(W>=0&&W<=1)return!0}}y=C,S=j}}return!1}function _i([e,t,s],[o,i,a],r,f,l){let n=.01,c=.99;const u=[[e,o,0,r],[t,i,0,f],[s,a,0,l]];for(const[d,h,m,p]of u){const x=h-d;if(Math.abs(x)<1e-8){if(d<=m||d>=p)return!1;continue}let b=(m-d)/x,g=(p-d)/x;if(b>g&&([b,g]=[g,b]),n=Math.max(n,b),c=Math.min(c,g),n>=c)return!1}return!0}function Vi(e,t,s,o,i,a,r){let f=1/0,l=1/0,n=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,s]){if(at.set(w,M,z).project(e),at.z<-1||at.z>1)continue;u++;const k=(at.x+1)*i/2,y=(1-at.y)*a/2;f=Math.min(f,k),n=Math.max(n,k),l=Math.min(l,y),c=Math.max(c,y)}at.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(at.x+1)*i/2,h=(1-at.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/r,h-22/r,d+24/r,h+20/r];const m=i*.46,p=a*.44,x=Math.min(m,Math.max(44/r,n-f+14/r)),b=Math.min(p,Math.max(40/r,c-l+12/r)),g=(f+n)/2,v=(l+c)/2;return[g-x/2,v-b/2,g+x/2,v+b/2]}function Ti({renderer:e,camera:t,w:s,d:o,h:i,scene:a},r,f,l){const n=e.domElement,c=tn.get(n);if(!c)return;const{host:u}=c,d=!!l;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(c.expanded||"");if(c.signature===h&&c.layout===f&&c.width===n.width&&c.height===n.height)return;c.layout!==f&&(c.places=Jn(r,s,o),c.nodeSizes.clear()),(c.width!==n.width||c.height!==n.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,x=u.clientHeight;if(!(p>0&&x>0))return;const b=u.getBoundingClientRect(),g=!!globalThis.__rot90,v=b[g?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const V of w){const X=V.dataset?.place;X&&M.set(X,V)}const z=[],k=a?.userData?.__neoBounds?.topH||i||5;d||z.push(Vi(t,s,o,k,p,x,v));const y=u.parentElement?.querySelector?.(".ns-stamp");y&&y.offsetWidth>0&&z.push([y.offsetLeft-6,y.offsetTop-5,y.offsetLeft+y.offsetWidth+6,x]),z.push([0,0,p,Math.min(x*.12,46/v)],[0,x-42/v,p,x]);const S=typeof performance<"u"?performance.now():0;if(!c.blockedCache||S-c.blockedAt>220){const V=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],J=(b.width||p)*.85,ie=(b.height||x)*.85,fe=new Set,re=Me=>{if(!Me||fe.has(Me)||Me===u||Me===n||Me===y||Me.contains?.(u)||Me.contains?.(n))return;fe.add(Me);const ve=Me.getBoundingClientRect?.();ve&&ve.width>0&&ve.height>0&&(ve.width<J||ve.height<ie)&&V.push(Fi(b,ve,g))};for(const Me of Y)re(Me);for(const Me of[n?.parentElement,n?.parentElement?.parentElement])for(const ve of Me?.children||[]){const L=ve.getBoundingClientRect?.();L&&L.width>0&&L.height>0&&L.width<(b.width||p)*.55&&L.height<(b.height||x)*.35&&re(ve)}c.blockedCache=V,c.blockedAt=S}const C=[...z.map(V=>V.map(X=>X*v)),...c.blockedCache],j=[s/2-t.position.x,t.position.y,t.position.z-o/2],U=[t.position.x,t.position.y,t.position.z],A=c.expanded?[...c.places.filter(V=>V.name===c.expanded),...c.places.filter(V=>V.name!==c.expanded)]:c.places,D=[];for(const V of A){if(d&&V.kind==="road")continue;const X=f.baseAt?.(V.block,V.x,V.z)??0;if(V.kind==="road"&&Di([V.x,X+1,V.z],j,f.walls)||V.block&&!f.displayed(V.block))continue;const Y=M.get(V.name);if(!Y)continue;let J=c.nodeSizes.get(Y);J||(J={w:Y.offsetWidth||64,h:Y.offsetHeight||26},c.nodeSizes.set(Y,J));const ie=c.expanded===V.name,fe=d?[Math.min(Math.max(V.height*.45,3.8),8.5),Math.max(3.6,V.height+1)]:V.height>14?[V.height+1.2,V.height*.55,V.height*.25]:[V.height>0?V.height+(V.kind==="park"?4:1.2):V.kind==="park"?4:V.kind==="road"?1:3.5];for(const[re,Me]of[[V.x,V.z],...V.near?[V.near]:[]]){const ve=s/2-re,L=o/2+Me;for(const me of fe){const ee=me+X,_=Math.hypot(ve-t.position.x,ee-t.position.y,L-t.position.z);if(d&&_>Ai||(d||t.position.y<k+6)&&_i(U,[ve,ee,L],s,k,o)||(at.set(ve,ee,L).project(t),at.z>1||at.z<-1))continue;const te=(1+at.x)*p/2,oe=(1-at.y)*x/2;if(!ie&&(te<0||te>p||oe<0||oe>x)||Li([re,ee,Me],j,f.walls,d?2.5:15))continue;const be=V.kind==="road"?1:ji(_,d,ie),N=J.w*v*be/2,le=J.h*v*be;D.push({...V,node:Y,x:te*v,y:oe*v,half:N,boxH:le,scaleFactor:be,camDist:_,expanded:ie})}}}const P=Ui(p*v,x*v,d),W=Ri(D,p*v,x*v,C,P),T=new Map;for(const V of W)T.set(V.node,V);const q=[];for(const V of w){const X=T.get(V);if(!X){V.style.visibility="hidden";continue}V.style.visibility="visible";const Y=Math.round(X.x/v*2)/2,J=Math.round(X.y/v*2)/2,ie=X.scaleFactor??1;V.style.transform=ie===1?`translate(${Y}px,${J}px) translate(-50%, -100%)`:`translate(${Y}px,${J}px) translate(-50%, -100%) scale(${ie})`;const fe=X.expanded||X.camDist<=140?1:Math.max(.86,Math.round((1-(X.camDist-140)*.14/450)*100)/100);if(V.style.opacity=fe===1?"":String(fe),!g&&Number.isFinite(b.left)&&Number.isFinite(b.top))q.push({name:X.name,kind:X.kind,left:b.left+X.x-X.half,right:b.left+X.x+X.half,top:b.top+X.y-X.boxH,bottom:b.top+X.y});else if(g&&typeof V.getBoundingClientRect=="function"){const re=V.getBoundingClientRect();q.push({name:X.name,kind:X.kind,left:re.left,right:re.right,top:re.top,bottom:re.bottom})}}c.visibleRects=q}function Ni({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:r},f,l,n,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,x=new Qe;let b=1/0,g=-1/0,v=1/0,w=-1/0;for(const k of[0,s])for(const y of[0,p])for(const S of[0,o]){if(x.set(k,y,S).project(e),!(x.z>=-1&&x.z<=1))return!1;const C=u+h*(1+(c?x.y:x.x))/2,j=d+m*(1+(c?x.x:-x.y))/2;b=Math.min(b,C),g=Math.max(g,C),v=Math.min(v,j),w=Math.max(w,j)}if(g-b>h*.46||w-v>m*.46)return!1;const M=(l-(b+g)/2)/Math.max(22,(g-b)*.55),z=(n-(v+w)/2)/Math.max(22,(w-v)*.55);return M*M+z*z<=1&&r?.(l,n)!==!1}function Wi(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=t();!c||n.target!==c.element||!c.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:c,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function r(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){r(n);const c=o;if(i(),!c||!n.isPrimary||n.button!==0||n.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const l={pointerdown:a,pointermove:r,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,c]of Object.entries(l))e.addEventListener(n,c,{capture:!0,passive:!0});return()=>{i();for(const[n,c]of Object.entries(l))e.removeEventListener(n,c,!0)}}const Oi={spring:"04",summer:"07",autumn:"10",winter:"01"},Gi=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Yt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:r,forecast:f}=e,l=i==="now"?s.slice(0,10):s.slice(0,5)+Oi[i]+"-15",n=a==="now"?s.slice(11,16):a,c=d=>Qs({...o,date:l,time:d,bearing:r});let u=c(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?Gi(+l.slice(5,7)):i,weather:f?.weather||e.weather}}function Hi(e,t,s,o=globalThis){let i=!1,a,r,f;const l=()=>{i||(i=!0,a?.(),r!==void 0&&o.clearTimeout(r),t=s=a=r=f=null)},n=c=>{if(i)return;const u=s;l(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||o.document?.hidden)return n(c);f=c,c.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),r=o.setTimeout(()=>n(f),100)}),l}const qi={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Xi(e,t,s,o,i){const a=e[t-1],r=e[t];let f=a[0]+s*(r[0]-a[0]),l=a[1]+s*(r[1]-a[1]),n=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&n<o;c+=i){const[u,d]=e[c],h=Math.hypot(u-f,d-l);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,l+=(d-l)*m/h,n+=m}return{x:f,y:l,length:n}}function Yi({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>Xi(e.points,t,s/o,50,m),r=a(-1),f=a(1),l=r.length+f.length,n=f.x-r.x,c=f.y-r.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,c)<.9*l)return;const u=i.elevation(f.x,f.y)-i.elevation(r.x,r.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const d=Math.atan2(n*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function Ki(e,t,s){const o=$s(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",qi[i.surface],i.lanes&&i.lanes+"차로",a,Yi(o,s)].filter(Boolean).join(" · ")}const $i={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},On={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},st=[0,0];function Gn(e,t){return B.jsxs(B.Fragment,{children:[e&&B.jsxs("span",{children:[B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&B.jsxs("span",{children:[B.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",B.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Zi({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=we.useState(!1);we.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const r=we.useRef(null);Et.useLayoutEffect(()=>{const n=r.current.closest(".ns-stamp"),c=n.parentElement,d=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=c.getBoundingClientRect(),x=d.getBoundingClientRect().top;if(!p.height)return;const b=(p.bottom-x+8)*c.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,b)+"px")},m=new ResizeObserver(h);return m.observe(c),m.observe(d),h(),()=>m.disconnect()},[o]),we.useEffect(()=>{const n=r.current;let c;const u=()=>{clearTimeout(c),n.open&&(c=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(c),n.removeEventListener("toggle",u)}},[]),we.useEffect(()=>{function n(c){const u=r.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return B.jsx("div",{className:"ns-origin",children:B.jsxs("details",{ref:r,className:s?"ns-attention":void 0,children:[B.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),B.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&B.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),B.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+On[e.forecast.weather]:On[e.weather]+" 예시"]}),t,B.jsx("strong",{children:"자료 출처"}),B.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&B.jsxs(B.Fragment,{children:[" · ",B.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",B.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",B.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&B.jsxs("span",{children:[B.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",B.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&B.jsxs(B.Fragment,{children:[" · ",B.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&B.jsx(ns,{}),e.osm&&!f&&B.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Gn(f,e.forecast),e.terrain?.partial&&B.jsx("span",{children:"지형 일부 누락"}),e.terrain&&B.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Ji({canvas:e,action:t,onPress:s}){const o=we.useRef(null),[i,a]=we.useState(null);return Et.useLayoutEffect(()=>{const r=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(r.querySelector(".ns-dial-slot"));f();const l=new MutationObserver(f);return l.observe(r,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),Et.useLayoutEffect(()=>i?zi(e,o.current):void 0,[e,i]),i&&Ao.createPortal(B.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:r=>r.stopPropagation(),onClick:s,children:B.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,f)=>B.jsx("b",{style:{"--turn":f*90+"deg"},children:B.jsx("i",{children:r})},r)),B.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[B.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),B.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function Qi({category:e}){switch(e){case"station":return B.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[B.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),B.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return B.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[B.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),B.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return B.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[B.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),B.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function er({canvas:e,state:t,dimensions:s,onWake:o}){const i=we.useRef(null),[a,r]=we.useState(null),f=a?.data===t?.data?a?.name:null,l=we.useRef(t?.data),n=we.useRef(o);Et.useLayoutEffect(()=>{l.current=t?.data,n.current=o}),Et.useLayoutEffect(()=>Bi(e,i.current,{onExpand:d=>r(d?{data:l.current,name:d}:null)}),[e]),Fs(!!f,()=>{da(e),r(null)},{esc:!0}),Et.useLayoutEffect(()=>{f||da(e),Pi(e),n.current?.()},[e,f,t,s]);const c=we.useMemo(()=>Jn(t,...s),[t,s]),u=we.useMemo(()=>c.filter((d,h)=>c.findIndex(m=>m.name===d.name)===h),[c]);return B.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return B.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:B.jsxs(B.Fragment,{children:[B.jsx(Qi,{category:d.category}),B.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?B.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?B.jsx("small",{children:d.range}):null]})},d.name)})})}function tr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[r,f]=i,l=we.useMemo(()=>es(e,o,t,r,f),[e,o,t,r,f]),n=we.useMemo(()=>ts(e,a,t),[e,a,t]),c=ui(e),u=e.roads.filter(g=>g.bridge),[d,h]=we.useState(null),m=di(e,o,t,r,f),p=g=>g.map(([v,w])=>v+","+-w).join(" "),x=we.useRef(null),b=g=>{const v=new DOMPoint(g.clientX,g.clientY).matrixTransform(x.current.getScreenCTM().inverse()),w=[Math.round(v.x),-Math.round(v.y)];if(Zo(e,w))return h(e);h(null),s(w)};return B.jsxs(B.Fragment,{children:[B.jsxs("div",{className:"ns-plan",children:[B.jsxs("svg",{ref:x,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:b,children:[e.gaps?.map(({west:g,east:v,north:w,south:M},z)=>B.jsx("rect",{x:g,y:-w,width:v-g,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((g,v)=>B.jsx("path",{d:[g.points,...g.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:g.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),e.roads.map((g,v)=>!g.bridge&&B.jsx("polyline",{points:p(g.points),strokeWidth:g.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),u.length>0&&B.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((g,v)=>B.jsx("polyline",{points:p(g.points),strokeWidth:g.width+1.8,stroke:ua.edge},"edge"+v)),u.map((g,v)=>B.jsx("polyline",{"data-bridge":"",points:p(g.points),strokeWidth:g.width,stroke:ua.deck},"deck"+v))]}),e.buildings.map((g,v)=>B.jsx("path",{d:[g.points,...g.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),B.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[B.jsx("rect",{x:-r/2,y:-f/2,width:r,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),B.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),B.jsx("circle",{r:"2",fill:"white"})]}),B.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[B.jsx("text",{x:"110",y:"-69",children:"↑ N"}),B.jsx("text",{x:"-120",y:"70",children:"50 m"}),B.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),B.jsx("div",{className:"ns-credit",children:Gn(!0,!1)})]}),(l.building||l.road||l.bridge)&&B.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&B.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),B.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&B.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&B.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),B.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),B.jsxs("div",{className:"nr-row",children:[B.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),B.jsx("button",{type:"button",onClick:()=>{h(null),s(st)},children:"중심 복원"})]})]})}function Hf({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:r,hidden:f,close:l,clearRef:n,onLight:c,photoMode:u}){const[d,h]=we.useState(""),[m,p]=we.useState([]),[x,b]=we.useState(jn),g=!!x.city&&!d.trim(),v=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=we.useRef(null);we.useEffect(()=>()=>w.current?.abort(),[r,o]);const[M,z]=we.useState(null),[k,y]=we.useState(null),[S,C]=we.useState(st),[j,U]=we.useState(null),A=we.useMemo(()=>ei(k,S),[k,S]),[D,P]=we.useState("now"),[W,T]=we.useState("now"),[q,V]=we.useState("clear"),[X,Y]=we.useState(null),[J,ie]=we.useState(!0),fe=we.useMemo(()=>pn(A,S,X),[A,S,X]),re=fe??X??180,Me=we.useMemo(()=>Ki(A,S,M),[A,S,M]),[ve,L]=we.useState(null),[me,ee]=we.useState(""),[_,te]=we.useState(""),[oe,be]=we.useState(null),[N,le]=we.useState(null),[I,Q]=we.useState(null),E=we.useRef(null),O=we.useRef(null),F=we.useRef(null),[$,K]=we.useState(!1);Et.useImperativeHandle(t,()=>se);function ae(Z,pe=N){const xe=Z.read();Z.overview(pe)&&(F.current||(F.current=xe),K(!0))}function ge(Z){return!F.current||!Z?.move(F.current)?!1:(F.current=null,K(!1),!0)}we.useEffect(()=>{if(!(!$||f||u||!N?.data))return Wi(window,()=>a.current?.review,ge)},[a,$,f,u,N?.data]);const ue=()=>a.current?.review,R=lo.address||!!o,G=()=>{w.current?.abort(),E.current?.abort(),E.current=null,te("")};function de(){ge(ue()),G(),le(null),Q(null),ue()?.site.apply(null)}we.useEffect(()=>{if(!N?.data)return;const Z=a.current?.review?.element;if(!Z)return;const pe=()=>{const xe=a.current?.review;xe?.element===Z&&Q(xe.site.summary())};return Z.addEventListener("neo-site-layout",pe),pe(),()=>Z.removeEventListener("neo-site-layout",pe)},[a,N?.data]),we.useEffect(()=>{n.current=de}),we.useEffect(()=>{u&&ge(a.current?.review)},[a,u]),we.useEffect(()=>()=>{n.current=null,E.current?.abort()},[n]);function ce(Z){H(),h(Z),w.current=ri(Z,x,o,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&p(pe)})}function H(){de(),Y(null),U(null),p([]),y(null),z(null),C(st),L(null),ee("")}function ne(Z){H(),U(Z),x.province||h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6))}async function he(Z,pe){G();const xe=new AbortController;E.current=xe,te(Z),ee("");try{const Le=await pe(xe.signal);xe.signal.aborted||Le()}catch(Le){xe.signal.aborted||ee(Le instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Le.message||"지금은 불러올 수 없습니다.")}finally{E.current===xe&&G()}}async function se(Z,pe,xe,Le,Re,Fe){s?.();const je={...Z,bearing:pn(Z.data)??180,season:"now",day:"now",offset:st,weather:"clear"},nt=await ti(ue,Re,xt=>xt.site.apply(Yt(je)));if(Re.aborted||!nt)return;const{pin:fn,regional:un}=je;(je.data?.extra?.length||je.data?.places?.length&&Jn(je,...nt.dimensions).some(xt=>xt.kind!=="road"&&xt.distance<100))&&ae(nt,je),Fe&&e?.(Fe),b(xe),Y(null),C(st),h(xe.province?Le:pe||fn.latitude.toFixed(6)+", "+fn.longitude.toFixed(6)),U({...fn,addressPin:je.addressPin,regional:un,osm:je.osm,officialAddress:je.officialAddress}),ie(!un),y(je.data),z(je.terrain),L(je.forecast),le(je),Q(nt.site.summary()),c(nt.light()),ee(un?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":je.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":je.data?!je.detail&&!je.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Se(){if(H(),b(jn),h(""),!navigator.geolocation)return ee("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");he("위치 확인 중",async()=>{const Z=await new Promise((Le,Re)=>navigator.geolocation.getCurrentPosition(Le,()=>Re(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=ca(Z.coords.latitude+", "+Z.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const xe=li(pe,Z.coords.accuracy);return()=>{xe.exact?(U(xe),h(pe.latitude+", "+pe.longitude)):p([xe]),ee(xe.label+" · 지도에서 위치를 확인해 주세요.")}})}function Ce(Z){const pe=Z||d;O.current?.querySelector('input[type="search"]')?.blur();const xe=!x.province&&ca(pe,{allowCenter:!1});if(xe)return ne(xe);H(),he("주소 찾는 중",async Le=>{const Re=await ci(pe,Le,o,x),[Fe]=Re;if(Re.length===1&&!Fe.confirmPlace&&!Fe.regional&&!Fe.missingRoads?.length&&(Fe.source!=="Esri_KR"||Fe.singleBuilding)){const je=await co(Fe,Le,D==="now"&&W==="now"&&q==="clear",!0,!0);return()=>{U(Fe),y(je.data),ie(!0),z(je.terrain),L(je.forecast),Ae({...je,offset:st,bearing:pn(je.data)??180,season:D,day:W,weather:q})}}return()=>{p(Re),Re.length?Re[0].warning&&!(Re[0].lot&&Re[0].verifyOnMap)?ee(Re[0].warning):Re[0].regional&&!g&&ee("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):ee("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function ye(Z){be(null),he("현장 이동 중",async pe=>{const xe=await co(Z,pe,D==="now"&&W==="now"&&q==="clear",!0,!0);return()=>{U(Z),ie(!0),C(st),y(xe.data),z(xe.terrain),L(xe.forecast),b(jn),p([]),h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6)),Ae({...xe,offset:st,bearing:X??pn(xe.data)??180,season:D,day:W,weather:q})}})}function ze(){he("주변 지도 읽는 중",async Z=>{const[pe,xe]=await Promise.allSettled([vi(j,Z),xi(j,{signal:Z})]);if(pe.status==="rejected")throw pe.reason;const Le=pe.value,Re=[];return fi(Le)?(xe.status==="rejected"&&Re.push("먼 지형은 불러오지 못했습니다."),()=>{y(Le),z(xe.value||null),ie(!0),C(st),S!==st&&L(null),ee(Re.join(" "))}):()=>ee(Le.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ke=j&&ni(j,S);function Ue(){de(),L(null),he("예보 확인 중",async Z=>{const pe=await ia(ke,{signal:Z,accepted:!0});return()=>{L(pe),T("now"),P("now")}})}we.useEffect(()=>{r||G()},[r]);function Ve(){if(!j&&(d.trim()||x.province||m.length)){if(!m.length)return Ce();const pe=O.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!k&&!ve&&!N)return he("선택한 현장 불러오는 중",async pe=>{const xe=await co(j,pe,j.regional||D==="now"&&W==="now"&&q==="clear",!1,!0);return()=>{y(xe.data),ie(!j.regional),z(xe.terrain),L(xe.forecast),Ae({...xe,osm:xe.osm||j.osm,offset:st,bearing:pn(xe.data,st,X)??X??180,season:D,day:W,weather:q})}});if(ve&&ve.expiresAt<=Date.now())return L(null),ee("예보가 만료되었습니다. 다시 조회해 주세요.");const Z={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:la(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:ke||{latitude:36.8,longitude:127},bearing:re,season:D,day:W,weather:q,data:J?A:null,terrain:J?M:null,offset:S,forecast:ve};N?.detail&&Z.data&&N.data===Z.data&&N.offset===Z.offset&&N.pin?.latitude===Z.pin.latitude&&N.pin?.longitude===Z.pin.longitude&&N.forecast===Z.forecast&&N.terrain===Z.terrain&&N.season===Z.season&&N.day===Z.day&&N.weather===Z.weather&&(Z.detail=N.detail),Ae(Z)}function Ae(Z){const pe=ue();if(!pe)return ee("3D 화면을 준비 중입니다.");try{const xe=Yt(Z);pe.site.apply(xe),Z.data&&(!N?.data||$&&(Z.data!==N.data||Z.offset!==N.offset||Z.bearing!==N.bearing))&&ae(pe,Z),Z.data||ge(pe),le(Z),Q(pe.site.summary()),c(pe.light()),Z.detail&&E.current&&(E.current=null,te("")),l()}catch{de(),ee("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}we.useEffect(()=>{if(!N?.detail||r)return;let Z=!1;const pe=Hi(N.detail,()=>a.current?.review?.site,({forecast:xe,terrain:Le,data:Re=N.data,detail:Fe=null})=>{if(Z||!a.current?.review)return;const je={...N,detail:Fe,forecast:xe,terrain:Le,data:Re};try{a.current.review.site.apply(Yt(je),!0),Re!==N.data&&(y(Re),Q(a.current.review.site.summary())),L(xe),z(Le),le(je),Fe||ee(xe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const nt={...N,detail:Fe};a.current.review.site.apply(Yt(nt)),le(nt),ee(Fe?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{Z=!0,pe()}},[a,N,r]),we.useEffect(()=>{if(!N)return;const Z=new AbortController;let pe=!1;async function xe(){if(!(document.hidden||pe||Z.signal.aborted)){pe=!0;try{let Re=N;if(N.forecast)try{const Fe=await ia(N.pin,{signal:Z.signal,accepted:!0});if(Z.signal.aborted)return;(Fe.time!==N.forecast.time||Fe.expiresAt!==N.forecast.expiresAt)&&(Re={...N,forecast:Fe},le(Re),L(je=>je===N.forecast?Fe:je))}catch{if(Z.signal.aborted)return;if(L(null),N.data){const Fe={...N,forecast:null};a.current?.review?.site.apply(Yt(Fe)),le(Fe),ee("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else ge(a.current?.review),le(null),a.current?.review?.site.apply(null),ee("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Re.day==="now"||Re!==N)&&a.current?.review?.site.apply(Yt(Re),!0)}catch{ge(a.current?.review),le(null),ee("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Le=setInterval(xe,6e4);return document.addEventListener("visibilitychange",xe),()=>{clearInterval(Le),Z.abort(),document.removeEventListener("visibilitychange",xe)}},[a,N]);const Ee=(Z,pe,xe,Le)=>B.jsx("div",{className:"ns-choices",role:"group","aria-label":Z,children:Object.entries(pe).map(([Re,Fe])=>B.jsx("button",{type:"button","aria-pressed":String(xe)===Re,onClick:()=>Le(Re),children:Fe},Re))}),[He,$e]=ue()?.dimensions||[],ln=we.useMemo(()=>N?.data?.full&&He&&$e?es(N.data,N.bearing,N.offset,He,$e):null,[N,He,$e]),Wt=I?.cutRoads||ln?.road,vt=I?.omitted||ln?.building,tt=I?.cutBridges||ln?.bridge,oo=tt?Wt?"도로·교량":"교량":"도로",ao=we.useMemo(()=>ts(N?.data,N?.addressPin,N?.offset),[N]),cn=ue()?.bounds(),Ot=!!(N&&j&&!u&&!N.regional&&!f&&!_);return we.useEffect(()=>(ra(Ot?()=>be([{...N.pin,label:"현재 현장",addressPin:N.addressPin,osm:N.osm,officialAddress:N.officialAddress}]):null),()=>ra(null)),[Ot,N]),B.jsxs(B.Fragment,{children:[oe&&N&&!f&&B.jsx(oi,{api:a,bearing:N.bearing,points:oe,initialIndex:0,onPick:ye,onClose:()=>be(null)}),N?.data?.places?.length>0&&!u&&cn&&ue().element.parentElement&&Ao.createPortal(B.jsx(er,{canvas:ue().element,state:N,dimensions:ue().dimensions,onWake:()=>ue()?.site?.wake?.()}),ue().element.parentElement),N&&!f&&cn&&ue().element.parentElement&&Ao.createPortal(B.jsxs("div",{className:"ns-stamp","data-bearing":N.bearing,"data-buildings":N.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,cn.width-24)+"px"},children:[N.data&&!u&&B.jsx(Ji,{canvas:ue().element,action:$?"내 건물 확대":"주변 조감도",onPress:()=>$?ge(ue()):ae(ue())}),B.jsxs(Zi,{canvas:ue().element,shown:N,overlap:!!(Wt||tt||vt),children:[N.data?.missing||N.data?.truncated||!N.data&&N.emptyMap?B.jsx("span",{className:"ns-risk",children:N.emptyMap?"지도 자료 없음":N.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Wt||tt||vt?B.jsx("span",{className:"ns-risk",children:Wt||tt?oo+" 겹침 가능 · "+(vt?"건물 겹침 가능":tt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ao?B.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),ue().element.parentElement),r&&B.jsxs("div",{className:"ns-editor",ref:O,children:[B.jsxs("div",{className:"nr-row",children:[B.jsx("b",{children:"현장 위치"}),N?.data&&!u&&B.jsx("button",{type:"button",onClick:()=>{$?ge(ue()):ae(ue()),l()},children:$?"내 건물 확대":"주변 조감도"}),B.jsx("button",{type:"button",onClick:Se,children:"내 위치"})]}),B.jsx(ai,{region:x,onChange:Z=>{H(),b(Z),h("")}}),B.jsxs("div",{className:"ns-search",children:[B.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:si(x),onKeyDown:Z=>{Z.key==="Enter"&&!Z.nativeEvent.isComposing&&(d.trim()||g)&&!_&&(Z.preventDefault(),Ce())},onChange:Z=>ce(Z.target.value)}),B.jsx(Ds,{label:"주소",disabled:!!_,onText:ce},JSON.stringify([x.province,x.city,x.town,_,d])),!v&&B.jsx("button",{type:"button",disabled:!d.trim()&&!g||!!_,onClick:()=>Ce(),children:g?"지도":R?"검색":"위치 설정"})]}),m.length>0&&B.jsx(ii,{api:a,bearing:X,openMap:g&&m[0]?.regional,points:m,onPick:ne,onDirect:ye,editor:!0,onAlternate:Z=>{const pe=x.town&&(!/[읍면]$/.test(x.town)||x.village)?Z.number:Z.address;h(pe),Ce(pe)}}),(x.province||m[0]?.regional||j?.regional)&&B.jsx(ns,{}),m[0]?.source==="OpenStreetMap"&&Gn(!0,!1),B.jsxs("details",{children:[B.jsx("summary",{children:"주소로 위치 찾기"}),B.jsx("small",{children:lo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),B.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),B.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),B.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:Z=>{const pe=Z.target.files[0];pe&&(H(),i(null),he("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const xe=JSON.parse(await pe.text());if(!Array.isArray(xe)||!xe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(xe),ee("주소록 "+xe.length+"건을 열었습니다.")}}))}})]}),j&&B.jsxs(B.Fragment,{children:[B.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),B.jsxs("div",{className:"nr-grid two",children:[!j.regional&&B.jsx("button",{type:"button",disabled:!!_,onClick:ze,children:"주변 지도 보기"}),lo.weather&&B.jsx("button",{type:"button",disabled:!!_,onClick:Ue,children:"현재 예보 조회"})]})]}),_&&B.jsx("div",{role:"status",children:_}),me&&B.jsx("div",{role:"status",className:"ns-notice",children:me}),k&&B.jsxs(B.Fragment,{children:[He&&$e?B.jsx(tr,{addressPin:la(j),data:A,offset:S,setOffset:Z=>{G(),L(null),C(Z)},bearing:re,dimensions:[He,$e]}):B.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&B.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),B.jsxs("label",{children:[B.jsx("input",{type:"checkbox",checked:J,onChange:Z=>ie(Z.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),B.jsxs("b",{children:["건물 정면",fe!=null&&" · 도로 평행 "+Math.round(re*10)%3600/10+"°"]}),B.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[fe!=null&&B.jsx("button",{type:"button","aria-pressed":X==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((Z,pe)=>B.jsx("button",{type:"button","aria-pressed":(fe==null?re:X)===pe*90,onClick:()=>Y(pe*90),children:Z},Z))]}),Me&&B.jsx("small",{className:"ns-street",children:Me}),k&&fe==null&&B.jsxs("label",{children:["도로 방향 미확인 · ",re,"° ",B.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:re,onChange:Z=>Y(+Z.target.value)})]}),B.jsx("b",{children:"계절과 시간"}),Ee("계절",{now:"현재",...$i},D,Z=>{P(Z),L(null)}),Ee("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},W,T),B.jsx("b",{children:"날씨"}),Ee("날씨",On,ve?"":q,Z=>{V(Z),L(null)}),ve&&B.jsxs("div",{className:"ns-forecast",children:[B.jsxs("b",{children:[On[ve.weather]," · ",ve.temperature," °C · 풍속 ",ve.wind," m/s"]}),B.jsxs("small",{children:[ve.time.replace("T"," ")," 한국 시각부터 ",ve.periodHours,"시간 예보 · 강수량 ",ve.precipitation,"mm"]}),Gn(!1,!0)]}),B.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",J&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),I&&N?.data===A&&J&&N.bearing===re&&N.offset===S&&B.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",I.buildings,"개",I.illustrated?" · 대장 면적 기반 배치 추정 "+I.illustrated+"개":""," · 겹친 윤곽 ",I.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",I.cutRoads,"곳",I.cutBridges?" · 교량 "+I.cutBridges+"곳":""]}),B.jsxs("div",{className:"ns-actions",children:[B.jsx("button",{type:"button",onClick:()=>{H(),b(jn),i(null),h(""),T("now"),P("now"),V("clear"),c(ue()?.light()),l()},children:"기본 복원"}),B.jsx("button",{type:"button",disabled:!!_,onClick:Ve,children:"3D에 적용"})]})]})]})}const mn=(e,t)=>e[0]-t[0]||e[1]-t[1],Dt=e=>e[0]+","+e[1],nr=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1];return o*a+i*r>0&&Math.abs(o*r-i*a)<1e-7},or=Math.tan(Math.PI/8);function Po(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1],f=o*a+i*r;return f>0&&Math.abs(o*r-i*a)<=f*or}const ar=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Bo(e){return ss(e)}const sr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function ir(e,t){return!sr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.bridge||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function rr(e){if(e.roads.length<2)return e;const t=new Map;if(ss(e.roads,t),!t.size)return e;function s(i){const a=new Set,r=[];for(const f of i){const l=t.get(f);l?a.has(l)||(a.add(l),r.push(l)):r.push(f)}return r}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function ss(e,t){const s=[],o=new Map;for(const f of e){if(!f?.points?.length||!f.points.every(c=>Number.isFinite(c?.[0])&&Number.isFinite(c[1])))continue;const l=[];for(const c of f.points){const u=l.at(-1);(!u||mn(u,c))&&l.push(c)}if(l.length<2)continue;const n={...f,points:l,sourceRoad:f};s.push(n);for(const c of[0,l.length-1]){const u=Dt(l[c]);o.has(u)||o.set(u,[]),o.get(u).push({row:n,i:c})}}for(const{points:f}of s)for(let l=1;l<f.length-1;l++)o.delete(Dt(f[l]));const i=new Map;for(const f of o.values()){if(f.length!==2)continue;const[l,n]=f;if(l.row===n.row||!ar(l.row,n.row)||t&&!ir(l.row,n.row))continue;const c=({row:u,i:d})=>u.points[d?d-1:1];Po(c(l),l.row.points[l.i],c(n))&&i.set(Dt(l.row.points[l.i]),f)}const a=new Set,r=[];for(const f of s){if(a.has(f))continue;const l=i.has(Dt(f.points[0]));if(l&&i.has(Dt(f.points.at(-1)))||t&&!l&&!i.has(Dt(f.points.at(-1))))continue;const n=[];let c=f,u=l;const d=[];for(;c&&!a.has(c);){a.add(c),n.push(c.sourceRoad);const m=u?c.points.slice().reverse():c.points;for(const x of m){const b=d.at(-1),g=d.at(-2);b&&!mn(b,x)||(g&&nr(g,b,x)&&Math.hypot(x[0]-g[0],x[1]-g[1])<2e3&&d.pop(),d.push(x))}const p=i.get(Dt(m.at(-1)))?.find(x=>x.row!==c);c=p?.row,u=!!p?.i}mn(d[0],d.at(-1))>0&&d.reverse();const h={...f.sourceRoad,points:d};if(t){if(n.length>1)for(const m of n)t.set(m,h)}else r.push(h)}if(!t){for(const f of s)a.has(f)||r.push(f.sourceRoad);return r.sort((f,l)=>mn(f.points[0],l.points[0])||mn(f.points.at(-1),l.points.at(-1))||f.width-l.width)}}function lr(e){if(!e.some(i=>i[8]))return new jo;const t=new jo(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),r=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(r));if(!f)continue;const l=Math.hypot(a,r);s.setX(i,f*a/l),s.setZ(i,f*r/l),o.getY(i)||o.setXYZ(i,a/l,0,r/l)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function is(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),r=e.get(s.line)||[];for(const f of[-1,1]){const l=o+f*s.r/i,n=Math.min(1.5,.38*s.r);l<-n||l>t.length+n||r.push({c:t,side:f,at:l,half:a})}r.length&&e.set(s.line,r)}function cr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:r,normalB:f,side:l,width:n}=e,c=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(v,w=c)=>v.map((M,z)=>M-l*(n/2+.15)*w[z]),d=u(i,r),h=u(a,f),[m,p]=s(d),[x,b]=s(h),g=[];for(const v of t){if(v.side!==l)continue;const{c:w,at:M,half:z}=v,k=(x-m)*w.dz-(b-p)*w.dx;if(Math.abs(k)<.76*Math.hypot(x-m,b-p)||Math.abs(k)<.01)continue;const y=((w.x-m)*w.dz-(w.z-p)*w.dx)/k,S=(m-w.x+(x-m)*y)*w.dx+(p-w.z+(b-p)*y)*w.dz;if(Math.abs(S-M)>1.6)continue;const C=y*o,j=z*o/Math.abs(k);if(C+j+1.2<0||C-j-1.2>o)continue;const U=d.map((P,W)=>P+(h[W]-P)*y),A=(h[0]-d[0])/o,D=(h[1]-d[1])/o;g.push({lo:C-j,hi:C+j,point:U,tx:A,tz:D})}return g}function fr(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:r,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const l=Math.hypot(r,f);for(let n=1;n<e.points.length;n++){const[c,u]=e.points[n-1],d=e.points[n][0]-c,h=e.points[n][1]-u,m=d*f-h*r;if(!m||Math.abs(m)<.5*l*Math.hypot(d,h))continue;const p=((a[0]-c)*f-(a[1]-u)*r)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const x=((a[0]-c)*h-(a[1]-u)*d)/m;if(Math.abs(x)<=(i-o)/2)return!0}return!1})}function ur(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const r of[i-1.2,i,a,a+1.2])r>.001&&r<t-.001&&s.push(r);function o(i){let a=0;for(const{lo:r,hi:f}of e)a=Math.max(a,1-Math.max(r-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const Pe=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),dr=new Set(["school","university","kindergarten","college"]),hr=new Set(["civic","government","public","hospital","train_station"]),pr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),rs=new Set(["greenhouse","glasshouse"]),ls=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),cs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),fs=new Set(["retail","supermarket","commercial","office","hotel"]),Ro=new Set(["factory","industrial","manufacture"]),Do=new Set(["warehouse","hangar","shed"]);function mr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(Pt(e))/2,span:t}}function us(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,r=0,f=e.shops?.length||0,l=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=mr(d?.points),x=Number(d?.height)||0,b=Number(d?.floors||d?.levels||d?.housingFloors)||0,g=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(v=>Ne(v,d.points[0],!0)===0);(x>=16||b>=5)&&l++,d?.industrial===!0||Ro.has(h)||Do.has(h)||!d?.residential&&(g||!h&&b<=3&&(!x||x<=15)&&(p>=20&&m>=240||(b===1||!b&&x>0&&x<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):rs.has(h)||ls.has(h)?(a++,n+=m):cs.has(h)||d?.residential&&b>0&&b<=3?(r++,n+=m):fs.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(r+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&l<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&r>=1)&&l<=2&&f<4?"rural":t.length>=3||f>0||l>0?"urban":null}function gr(e,t,{kind:s,levels:o,hall:i,district:a,area:r=0,span:f=0,inIndustrialZone:l=!1}={}){const n=Pe,c=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(rs.has(c))return n.greenhouse;if(ls.has(c))return n.barn;if(pr.has(c))return n.religious;if(dr.has(c))return n.school;if(hr.has(c))return n.civic;if(e.industrial===!0)return Do.has(c)?n.warehouse:Ro.has(c)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(c==="apartments")return n.apartment;if(cs.has(c))return n.house;if(c==="office"||c==="hotel")return o<=4?n.shop:n.other;if(fs.has(c))return n.shop;if(c==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(Do.has(c))return n.warehouse;if(Ro.has(c))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(l||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||r>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&r>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const ds=new Set(["primary","secondary","tertiary"]),hs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),vr=new Set(["asphalt","paved"]),xr=new Set(["driveway","parking_aisle","alley"]),br=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),Hn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),xn=e=>e!=null&&!["no","false","0"].includes(String(e));function yr(e){return e.frontage===!1?!1:(ds.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!xn(e.bridge)&&!xn(e.tunnel)&&!e.tracktype&&!xn(e.ramp)&&!xn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||hs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Fo(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function fo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?Fo(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Fo(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function wr(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(Hn))continue;let a=0,r=0;for(const[n,c]of i)a+=n,r+=c;const f=Number(o.floors??o.levels??o.housingFloors)||0,l=br.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,r/i.length,l])}return t}function Mr(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))Hn(s?.point)&&t.push(s.point);return t}function kr({a:e,dx:t,dy:s,length:o},i,a){let r=0,f=0;for(const[l,n,c]of i){const u=l-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++r>=3)return!0;c&&f++}}return!!(r>=2&&(f>=1||a.some(([l,n])=>{const c=l-e[0],u=n-e[1],d=c*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*c)<=48})))}function Sr({line:e,a:t,dx:s,dy:o,length:i},a,r){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||xr.has(e.service)||e.surface&&!vr.has(e.surface)||a.length<6)return!1;let f=0,l=0,n=0;for(const[c,u,d]of a){const h=c-t[0],m=u-t[1],p=h*s+m*o,x=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&x<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&x<=36&&l++)}return!!(a.length>=10&&f>=6&&l>=3||f>=4&&l>=2&&(n>=2||r.some(([c,u])=>{const d=c-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function zr(e,t){const{line:s,a:o,dx:i,dy:a,length:r}=e;let f=0,l;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const c=n.a[0]-o[0],u=n.a[1]-o[1],d=c*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(r,Math.max(d,h));if(p<=m)continue;const x=p-m<Math.min(4,.6*r,.6*n.length);if(x&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const b=((m+p)*.5-d)/(h-d),g=i*u-a*c+b*n.length*(i*n.dy-a*n.dx),v=(s.width+n.line.width)*.5;if(Math.abs(g)<v*.55||Math.abs(g)>v+10)continue;const w=g>0?1:2;if(x){const M=l;if(l={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||M.span+p-m<r-1e-8)continue}f|=w}return f}function Cr(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Ar(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=wr(t),o=Mr(e.shops),i=us(e)==="urban",a=[],r=[];let f=2048;const l=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!yr(u)||!Array.isArray(u.points))continue;const d=fo(u,1),h=fo(u,-1),m=d!==null||h!==null;(d||h?l:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of l.concat(n).slice(0,130)){const h=xn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],x=u.points[m];if(!Hn(p)||!Hn(x))continue;const b=x[0]-p[0],g=x[1]-p[1],v=Math.hypot(b,g);v>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:x,dx:b/v,dy:g/v,length:v})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:x,explicit:b}=u,g=d.lanes>=4&&d.width>=10&&(hs.has(d.surface)||!d.surface&&i),v=ds.has(d.roadClass)&&d.width>=5&&(g||kr(u,s,o)),w=i&&Sr(u,s,o);if(!b&&!v&&!w)continue;const M=zr(u,a),z=d.width>=10||d.lanes>=4?2.4:!b&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const k of[1,-1]){if(M&(k>0?1:2)||fo(d,k)===!1)continue;const y=Fo(d,k)??z,S=k*(d.width*.5+y*.5+.15),C=([A,D])=>[A-x*S,D+p*S],j={a:C(h),b:C(m),width:y,owner:d,side:k},U=c.get(k);if(U?.line===d&&Cr(U,{...u,edge:j},S),c.set(k,{...u,edge:j}),r.push(j),r.length===384)return r}}return r}const pa=e=>Number.isFinite(e)&&Math.abs(e)<=ht+.01,jr=e=>Array.isArray(e)&&e.length===2&&pa(e[0])&&pa(e[1]),Jo=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(jr),uo=e=>Jo(e,3)&&Math.abs(Pt(e))>2,ho=(e,t)=>Array.isArray(e)?e.slice(0,t):[],qn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Io=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Ur({latitude:e,longitude:t}={}){const s=[[0,-ht],[0,ht],[1,-ht],[1,ht]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,r=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(r)-r)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,r])=>Math.abs(o[a]-r)<.05&&Math.abs(i[a]-r)<.05)}function Vn(e,t,s,o){const i=qn(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,r=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*r,l=u=>(u[0]-t[0])*r-(u[1]-t[1])*a,n=f(e.a),c=f(e.b);return Math.min(n,c)>=-1.5&&Math.max(n,c)<=i+1.5&&Math.abs(n-c)>=.96*qn(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=o}function Pr(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(!["wall","fence"].includes(r.kind))continue;const f=Io(r.a,r.b,.5);for(const l of s){const n=l.points;if(a-=n.length,a<0)return;if(l.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&Vn(r,d,m,8)}))continue;const c=Ne(l,f,!0);if(c<.25||c>64)continue;i.every(d=>!Jo(d?.points,2)||(a-=d.points.length,a<0)?!1:Ne(d,f,!1)>(Math.sqrt(c)+(d.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function Br(e){const t=[],s=Ur(e?.origin||{}),o=new Set;let i=1600;function a(n,c,u,d=!1,h,m=!1,p=!1){const x=qn(n,c);if(x<.5||x>i||t.length>=160||s(n,c))return;const b=[n,c].map(g=>g.map(v=>Math.round(v*10)).join(",")).sort().join("/");o.has(b)||(o.add(b),i-=x,t.push({a:n.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of ho(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!Jo(n.points,2)))for(let c=1;c<n.points.length;c++){if(n.inferred){const u=n.points[c-1],d=n.points[c];if(s(u,d)||t.some(h=>Vn(h,u,d,1.6)||Vn({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[c-1],n.points[c],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=ho(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!uo(n.points))return!1;const c=n.housingFloors??n.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Pt(n.points))>=240});if(!r.length)return t;if(!e.estates?.length)return Pr(e,t,r,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let l=5e5;for(const n of ho(e.estates,20)){if(!uo(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:c,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(uo))continue;const d=u.reduce((m,p)=>m+p.length,c.length),h=m=>(l-=d,l>=0&&Ne(n,m,!0)===0);if(!r.some(m=>m.points.every(h))){if(l<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],x=c[(m+1)%c.length],b=qn(p,x);if(s(p,x))continue;for(const y of f)!y.residential&&Vn(y,p,x,1.5)&&(y.residential=!0);if(b<6||t.length>=160||i<.5)continue;const g=(x[0]-p[0])/b,v=(x[1]-p[1])/b,w=y=>(y[0]-p[0])*g+(y[1]-p[1])*v,M=y=>Math.abs((y[0]-p[0])*v-(y[1]-p[1])*g)<1.5;if(t.some(y=>M(y.a)&&M(y.b)&&Math.min(w(y.a),w(y.b))<b&&Math.max(w(y.a),w(y.b))>0))continue;const z=Math.ceil(b/32),k=Math.min(3,b*.2)/b;for(let y=0;y<z&&(a(Io(p,x,y/z+k),Io(p,x,(y+1)/z-k),"hedge",!0),!(t.length>=160||i<.5));y++);}}return t}const Rr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),ma=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ga=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Dr(e,t,s,o,i,a){const r=a*a;for(const f of e){const l=f.b[0]-f.a[0],n=f.b[1]-f.a[1],c=Math.hypot(l,n);if(c<.4||Math.abs((l*o+n*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*l+(s-f.a[1])*n)/(c*c))),d=f.a[0]+l*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=r)return!0}return!1}function Fr(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const r=a.b[0]-a.a[0],f=a.b[1]-a.a[1],l=r*r+f*f;if(l<.01)continue;const n=((o-a.a[0])*r+(i-a.a[1])*f)/l;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Ir(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let r=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||r<4)break;if(!f||f.bridge||f.tunnel||!Rr.has(f.roadClass)||ma.has(f.highway)||ma.has(f.subclass))continue;const l=Number(f.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=l*.5;for(let c=1;c<f.points.length&&a.length<96&&r>=4;c++){const u=f.points[c-1],d=f.points[c];if(!ga(u)||!ga(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const x=h/p,b=m/p,g=Math.max(1,Math.ceil(p/6));for(const v of[1,-1]){const w=-b*v,M=x*v,z=[];for(let k=0;k<g;k++){const y=k/g,S=(k+1)/g,C=(y+S)*.5,j=u[0]+h*C,U=u[1]+m*C;if(Math.max(Math.abs(j),Math.abs(U))>ht-4)continue;const A=Fr(s,f,v,j,U),D=i(j+w*n,U+M*n),P=i(j+w*(n+A+4.5),U+M*(n+A+4.5)),W=i(j+w*(n+A+9),U+M*(n+A+9));if(![D,P,W].every(Number.isFinite))continue;const T=W-D,q=P-D;let V=null,X=0,Y=0;if(T>=2&&q>=.65?(V="retaining",X=n+(A>0?A+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(T*10)/10))):T<=-2&&q<=-.65&&A===0&&(V="guardrail",X=n+.36,Y=.83),!V)continue;const J=j+w*X,ie=U+M*X;if(Dr(o,J,ie,x,b,2.4))continue;const fe=z[z.length-1];fe&&fe.kind===V&&Math.abs(fe.offsetDist-X)<.35&&Math.abs(fe.t1-y)<1e-6?(fe.t1=S,fe.height=Math.max(fe.height,Y)):z.push({t0:y,t1:S,kind:V,offsetDist:X,height:Y})}for(const k of z){if(a.length>=96||r<4)break;const y=(k.t1-k.t0)*p;if(y<4)continue;const S=Math.min(y,r),C=k.t0+S/p,j=[u[0]+h*k.t0+w*k.offsetDist,u[1]+m*k.t0+M*k.offsetDist],U=[u[0]+h*C+w*k.offsetDist,u[1]+m*C+M*k.offsetDist];r-=S,a.push({a:j,b:U,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function ps(e,t,s,o,i=[0,0],a,r=null){const f=Ar(e),l=Br(e),n=[],c=r?Ir(e,r,f,l):[];if(!f.length&&!l.length&&!c.length)return n;const u=(y,S)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(S/2+.15):0,d=f.reduce((y,S)=>Math.max(y,S.width*.5+.75,u(S.normalA,S.width),u(S.normalB,S.width)),2),h=new Map,m=y=>Math.floor(y/14),p=e.full||e;let x=42e3,b=12e5;function g(y,S,C=!1,j=!1,U=!1,A=!1){const D=y.points;if(!D?.length)return;let P=1/0,W=1/0,T=-1/0,q=-1/0;for(const[Y,J]of D)P=Math.min(P,Y),T=Math.max(T,Y),W=Math.min(W,J),q=Math.max(q,J);const V=S+d,X={row:y,r:S,closed:C,gate:j,building:U,road:A,cost:D.length+(y.holes||[]).reduce((Y,J)=>Y+J.length,0)};for(let Y=m(P-V);Y<=m(T+V);Y++)for(let J=m(W-V);J<=m(q+V);J++){if(--x<0)return;const ie=Y*100+J;h.has(ie)||h.set(ie,[]),h.get(ie).push(X)}}for(const y of p.roads||[])y.bridge||g(y,Math.min(20,y.width/2||2.5)+.33,!1,!1,!1,!0);for(const y of p.buildings||[])g(y,.32,!0,!1,!0);for(const y of e.extra||[])g(y,.32,!0,!1,!0);for(const y of p.land||[])["water","beach"].includes(y.kind)&&g(y,.3,!0);for(const y of e.gates||[])g({points:[y]},2.5,!1,!0);const v=new Set;for(const y of e.roads||[])!y.bridge&&Ne(y,i,!1)<(y.width/2)**2&&v.add(y);const w=(y,S,C,j,U,A=!1,D="walk",P=S)=>{const[W,T]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+S>ht||Zo(e,y)||!v.has(C)&&Math.abs(W)<s/2+S+1&&Math.abs(T)<o/2+S+1)return!1;const q=D==="guardrail"||D==="retaining";for(const{row:V,r:X,closed:Y,gate:J,building:ie,road:fe,cost:re}of h.get(m(y[0])*100+m(y[1]))||[]){if(V===C||J&&D==="walk"||A&&ie)continue;if((b-=re)<0)return!1;const Me=J?(V.points[0][0]-y[0])**2+(V.points[0][1]-y[1])**2:Ne(V,y,Y),ve=q&&fe?Math.max(.5,X-.33+P+.08):X+S;if(Me<ve*ve&&!(U.length&&fr(V,j,U)))return!1}return!0},M=(y,S,C,j,U,A,D,P)=>{if(w(y,S,A,D,P))return C;if(!w(y,S,A,D,P,!0))return 0;const W=y[0]-j*(C*.5+.15),T=y[1]-U*(C*.5+.15),q=(h.get(m(y[0])*100+m(y[1]))||[]).filter(X=>X.building);for(const X of q)if((b-=X.cost)<0||Ne(X.row,[W,T],!0)<.22*.22)return 0;const V=[C,1.5,1.15,.85].filter((X,Y,J)=>X<=C&&(Y===0||J[Y-1]-X>.05));e:for(const X of V){const Y=(X+.15)*.5,J=W+j*Y,ie=T+U*Y;for(const fe of q){if((b-=fe.cost)<0)return 0;if(Ne(fe.row,[J,ie],!0)<(Y+.12)**2)continue e}return X}return 0};let z=9e3;function k(y){const{a:S,b:C,owner:j,kind:U="walk",residential:A,side:D,normalA:P,normalB:W}=y,T=y.width??(U==="hedge"?.76:A?.5:.24),q=C[0]-S[0],V=C[1]-S[1],X=Math.hypot(q,V);if(!(X>.05))return;const Y=Math.ceil(X/1.25),J=oe=>[S[0]+q*oe/Y,S[1]+V*oe/Y],ie=U==="walk"?-V/X*(D||1):0,fe=U==="walk"?q/X*(D||1):0,re=U==="walk"&&j?cr(y,a?.get(j),t,X):[],Me=Math.hypot(T/2,X/(2*Y)),ve=u(P,T),L=u(W,T),me=ve&&!w(S,ve,j,0,re,!1,U,T/2),ee=L&&!w(C,L,j,X,re,!1,U,T/2);let _=-1,te=T;for(let oe=0;oe<=Y;oe++){if(--z<0||b<0||x<0||n.length>=420)return;const N=oe<Y&&!(oe===0&&me)&&!(oe===Y-1&&ee)?U==="walk"?M(J(oe+.5),Me,T,ie,fe,j,(oe+.5)*X/Y,re):w(J(oe+.5),Me,j,(oe+.5)*X/Y,re,!1,U,T/2)?T:0:0;if(N>0)_<0?(_=oe,te=N):N<te&&(te=N);else if(_>=0){if((oe-_)*X/Y>=Math.min(X,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const le={a:J(_),b:J(oe),kind:U,width:T,...y.height!=null?{height:y.height}:{},...y.agri?{agri:!0}:{},...y.stone?{stone:!0}:{},residential:A,side:D,dropA:_>0,dropB:oe<Y,...U==="walk"&&te<T-1e-6?{backLimit:te-T*.5}:{},normalA:_===0?P:null,normalB:oe===Y?W:null},I=_*X/Y;if(re.length&&(le.bands=re.filter(Q=>Q.hi+1.2>I&&Q.lo-1.2<oe*X/Y).map(Q=>({lo:Q.lo-I,hi:Q.hi-I}))),U==="walk"&&(le.normalA||le.normalB)){const Q=$=>$?(q*$[0]+V*$[1])/X:0,E=D*(Q(le.normalB)-Q(le.normalA)),O=(oe-_)*X/Y,F=le.backLimit??T/2;O+Math.min((-T/2-.15)*E,F*E)>.001?n.push(le):E<0&&le.dropA!==le.dropB&&!le.bands?.length&&(le.backLimit=Math.min(F,(O-.02)/-E),n.push(le))}else n.push(le)}_=-1,te=T}}}for(const y of f)k(y);for(const{a:y,b:S,width:C}of n)g({points:[y,S]},C/2);for(const y of l)k(y);for(const y of c)k(y);return n}const po=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function va(e,t){const s=[],o=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.25))continue;let f=0;for(let l=1;l<a.points.length;l++){const[n,c]=a.points[l-1],[u,d]=a.points[l],h=Math.hypot(u-n,d-c);h<.01||(s.push({line:a,x:n,z:c,u,v:d,start:f,length:h,r,dx:(u-n)/h,dz:(d-c)/h,left:Math.min(n,u)-r,right:Math.max(n,u)+r,low:Math.min(c,d)-r,high:Math.max(c,d)+r}),f+=h)}}function i(a,r,f,l,n){const c=a.r>=po(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(r,a.length)),d=(f.r+a.r*n+.55)/l,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const b=t.get(a.line)||[];b.push([m,p]),t.set(a.line,b)}if(!c)return;const x=o.get(a.line)||[];if(d>18){let b=Math.max(-r,-d),g=Math.min(a.length-r,d);const v=a.dx*f.dx+a.dz*f.dz;if(Math.abs(v)>1e-8){const w=(a.x+r*a.dx-f.x)*f.dx+(a.z+r*a.dz-f.z)*f.dz,M=a.r*l+.55,z=(-M-w)/v,k=(f.length+M-w)/v,y=(-.55-w)*v,S=(f.length+.55-w)*v,C=(f.r+.55)*l;b=Math.max(b,Math.min(z,k),Math.min(y,S)-C),g=Math.min(g,Math.max(z,k),Math.max(y,S)+C)}g>b&&(m=Math.min(m,a.start+r+b),p=Math.max(p,a.start+r+g))}x.push([m,p]),o.set(a.line,x)}s.sort((a,r)=>a.left-r.left);for(let a=0;a<s.length;a++){const r=s[a];for(let f=a+1;f<s.length&&s[f].left<=r.right;f++){const l=s[f];if(r.line===l.line||r.high<l.low||r.low>l.high||r.r<po(r.line)&&l.r<po(l.line)&&!t||r.line.bridge===!0!=(l.line.bridge===!0))continue;const n=r.dx*l.dz-r.dz*l.dx,c=Math.abs(n);if(c<.14)continue;const u=l.x-r.x,d=l.z-r.z,h=(u*l.dz-d*l.dx)/n,m=(u*r.dz-d*r.dx)/n,p=l.r+(r.line.roadClass&&l.line.roadClass?1.2:0),x=r.r+(r.line.roadClass&&l.line.roadClass?1.2:0);if(h<-p||h>r.length+p||m<-x||m>l.length+x)continue;const b=Math.abs(r.dx*l.dx+r.dz*l.dz);i(r,h,l,c,b),i(l,m,r,c,b)}}for(const a of o.values())a.sort((r,f)=>r[0]-f[0]);return o}const Eo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Er=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Lr(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const r=(a?.width||0)/2;if(!(!a||a.bridge===!0||Eo.has(a.roadClass)||!(r>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[l,n]=a.points[f-1],[c,u]=a.points[f],d=Math.hypot(c-l,u-n);d<.05||s.push({line:a,x:l,y:n,dx:(c-l)/d,dy:(u-n)/d,len:d,r})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const r=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Eo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(r)||r.length<2)return a;let l=null;for(const c of[0,r.length-1]){const u=r[c],d=r[c===0?1:c-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const x=h/p,b=m/p;let g=!1,v=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),k=M.x+M.dx*z,y=M.y+M.dy*z,S=Math.hypot(k-u[0],y-u[1]);if(S<=.05){g=!0;break}if(S>M.r+1.8)continue;const C=x*M.dy-b*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],A=M.y-u[1],D=(U*M.dy-A*M.dx)/C,P=(U*b-A*x)/C,W=M.r+Math.max(2.4,f*.8);if(D<=0||D>W||P<-.8||P>M.len+.8)continue;const T=Math.max(0,Math.min(M.len,P)),q=D+Math.abs(P-T);q<w&&(w=q,v=[M.x+M.dx*T,M.y+M.dy*T])}!g&&v&&(l??=r.map(M=>[M[0],M[1]]),l[c]=v)}if(!l)return a;o=!0;const n={...a,points:l};return t?.set(a,n),n});return o?i:e}function _r(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const a of e){const r=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Eo.has(a.roadClass)||Er.has(a.surface)||/^grade[2-5]$/.test(a.tracktype)||!(r>=1.5)||!Array.isArray(a.points)||a.points.length<2)continue;const f=a.points.map(t);for(let l=1;l<f.length;l++){const[n,c]=f[l-1],[u,d]=f[l],h=Math.hypot(u-n,d-c);h>=1.2&&s.push({line:a,x:n,z:c,u,v:d,len:h,r,dx:(u-n)/h,dz:(d-c)/h})}}if(s.length<2)return[];const o=[],i=new Set;for(let a=0;a<s.length&&o.length<72;a++){const r=s[a];for(let f=a+1;f<s.length&&o.length<72;f++){const l=s[f];if(r.line===l.line)continue;const n=r.dx*l.dz-r.dz*l.dx;if(Math.abs(n)<.32)continue;const u=l.x-r.x,d=l.z-r.z,h=(u*l.dz-d*l.dx)/n,m=(u*r.dz-d*r.dx)/n;if(h<-l.r*.6||h>r.len+l.r*.6||m<-r.r*.6||m>l.len+r.r*.6)continue;const p=r.x+r.dx*Math.max(0,Math.min(r.len,h)),x=r.z+r.dz*Math.max(0,Math.min(r.len,h)),b=[];if(h>1.4&&b.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:h}),r.len-h>1.4&&b.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-h}),m>1.4&&b.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:m}),l.len-m>1.4&&b.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-m}),!(b.length<2)){for(const g of b)g.ang=Math.atan2(g.dz,g.dx);b.sort((g,v)=>g.ang-v.ang);for(let g=0;g<b.length&&o.length<72;g++){const v=b[g],w=b[(g+1)%b.length];if(v.line===w.line)continue;let M=w.ang-v.ang;if(M<=0&&(M+=Math.PI*2),M<.48||M>2.62)continue;const z=Math.round(p*2)+":"+Math.round(x*2)+":"+Math.round(v.ang*20)+":"+Math.round(w.ang*20);if(i.has(z))continue;const k=Math.sin(M),y=Math.cos(M),S=(w.r+v.r*y)/k,C=(v.r+w.r*y)/k,j=Math.min(4.6,Math.max(1.8,Math.min(v.r,w.r)*.9)),U=j/Math.tan(M/2);if(S+U>v.avail+1.2||C+U>w.avail+1.2)continue;i.add(z);const A=[-v.dz,v.dx],D=p+v.dx*S+A[0]*v.r,P=x+v.dz*S+A[1]*v.r,W=D+v.dx*U,T=P+v.dz*U,q=D+w.dx*U,V=P+w.dz*U,X=W+A[0]*j,Y=T+A[1]*j,J=Math.atan2(T-Y,W-X);let ie=Math.atan2(V-Y,q-X)-J;for(;ie>Math.PI;)ie-=Math.PI*2;for(;ie<-Math.PI;)ie+=Math.PI*2;const fe=4,re=[];for(let ee=0;ee<=fe;ee++){const _=J+ie*ee/fe;re.push([X+Math.cos(_)*j,Y+Math.sin(_)*j])}const Me=D+(p-D)*.12,ve=P+(x-P)*.12,L=v.r<=w.r?v.line:w.line,me=[];for(let ee=0;ee<fe;ee++)me.push([[Me,.1192,ve],[re[ee][0],.1192,re[ee][1]],[re[ee+1][0],.1192,re[ee+1][1]]]);o.push({line:L,tris:me})}}}}return o}function ms(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,r]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),l=Math.min(1,(r-t)/s);l<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=l:o.push([Math.max(i,f),l,0]),i=l)}return i<1&&o.push([i,1,1]),o}function gs(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],r=e[o-1],f=e[o+1],l=i-r[0],n=a-r[1],c=f[0]-i,u=f[1]-a,d=Math.hypot(l,n),h=Math.hypot(c,u);if(Math.min(d,h)<.01)continue;const m=1+(l*c+n*u)/(d*h);m<.5||t*Math.abs(l*u-n*c)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(l/d+c/h)/m])}return s}const Vr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Tr(e,t,s){const o=e.points;if(e.bridge||!Vr.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const r=[o[0]];let f=0;for(let l=1;l<o.length-1;l++){const n=o[l],[c,u]=n,d=c-o[l-1][0],h=u-o[l-1][1],m=o[l+1][0]-c,p=o[l+1][1]-u,x=Math.hypot(d,h),b=Math.hypot(m,p);f+=x;const g=Math.atan2(d*p-h*m,d*m+h*p),v=Math.abs(g);if(v<.045||v>1.96||Math.min(x,b)<.85){r.push(n);continue}const w=Math.tan(v/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(x,b)/w,Math.min(3.4,i*.29)/(1-Math.cos(v/2))),z=M*w,k=Math.max(3,Math.ceil(v/.063));if(M<a+3.2||k>s.left||t?.some(([A,D])=>A<f+z&&D>f-z)){r.push(n);continue}const y=d/x,S=h/x,C=Math.sign(g),j=c-y*z,U=u-S*z;r.push([j,U]);for(let A=1;A<k;A++){const D=v*A/k,P=M*Math.sin(D),W=C*M*(1-Math.cos(D));r.push([j+y*P-S*W,U+S*P+y*W])}r.push([c+z*m/b,u+z*p/b]),s.left-=k}return r.push(o.at(-1)),r.length===o.length?e:{...e,points:r}}function Lo(e){const t=rr(e),s=new Map,o=Lr(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,r=va(i.roads,a),f={left:640},l=i.roads.map((c,u)=>{const d=Tr(c,a.get(c),f);return d!==c&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:r};const n={...t,roads:l};return t.full&&(n.full={...t.full,roads:t.full.roads.map(c=>s.get(c)||c)}),{visual:n,junctions:va(l)}}const It=1024,mo=It/2;let xa;function Nr(){const e=new Uint8Array(It*It*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let r=function(n,c,u,d,h,m){const p=Math.cos(h),x=Math.sin(h),b=Math.ceil(Math.abs(p*u)+Math.abs(x*d)),g=Math.ceil(Math.abs(x*u)+Math.abs(p*d)),v=1/(u*u),w=1/(d*d);for(let M=Math.max(4,Math.floor(c)-g);M<=Math.min(mo-5,c+g);M++){const z=M-c;for(let k=Math.max(4,Math.floor(n)-b);k<=Math.min(mo-5,n+b);k++){const y=k-n,S=p*y+x*z,C=p*z-x*y;if(S*S*v+C*C*w>1)continue;const j=(a+M*It+k)*4;m&&M>(i?54:88)?(e[j]=Math.min(225,Math.max(e[j],m*(C>0?1.04:.84))),e[j+2]=255):m||(e[j+1]=255),e[j+3]=255}}},f=function(n,c,u,d,h,m){const p=Math.cos(u)*d,x=Math.sin(u)*d;if(r(n+p*.5,c+x*.5,d*.56,h,u,0),n+=p,c+=x,m>0){const b=(s()-.5)*.52+(Math.PI/2-u)*.28;for(let g=-1;g<=1;g++){const v=u+b+g*(.48+s()*.6),w=g===0?.75+s()*.12:.55+s()*.24;f(n-g*g*p*.19,c-g*g*x*.19,v,d*w,h*.7,m-1)}}if(m<=2){const b=76+s()*66+.035*c;for(let g=0;g<(m?9:19);g++){const v=s()*6.283,w=Math.sqrt(s())*(m?16:27),M=3.2+s()*4.8;r(n+Math.cos(v)*w,c+Math.sin(v)*w,M,M*(.34+.28*s()),v+s()*.8,b*(.58+s()*.58))}}},l=function(n,c,u,d,h,m){const p=Math.cos(u)*d,x=Math.sin(u)*d;r(n+p*.5,c+x*.5,d*.55,h,u,0);const b=n+p,g=c+x;if(m>0){const v=m>=3?3:2;for(let w=0;w<v;w++){const M=(w+.35)/v,z=n+p*M,k=c+x*M;for(const y of[-1,1]){const S=u+y*(.72+.28*s())+(s()-.5)*.18;l(z,k,S,d*(.54-.12*M)*(1+.18*s()),h*.66,m-1)}}l(b,g,u+(s()-.5)*.16,d*(.64+.1*s()),h*.72,m-1)}if(m<=2){const v=68+s()*58+.032*g,w=m?14:26;for(let M=0;M<w;M++){const z=u+(s()-.5)*2.35,k=Math.sqrt(s())*(m?14:23),y=5.5+s()*6.5;r(b+Math.cos(z)*k,g+Math.sin(z)*k,y,y*(.14+.09*s()),z,v*(.54+s()*.54))}}};const i=o>=2,a=mo*((o&1)+(o>>1)*It);if(i){l(256,10,1.57+(s()-.5)*.08,132,6.5,4);for(const n of[-1,1])l(256,52,1.57+n*(.78+.22*s()),92+s()*16,4.2,3)}else{f(256,6,1.57+(s()-.5)*.2,115,6,5);for(const n of[-1,1])f(256,56,1.57+n*(.64+.34*s()),85+s()*15,4,4)}}return e}function vs(){xa??=Nr();const e=new an(xa,It,It);return e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=St,e.needsUpdate=!0,e}const Wr=new Be(7231815),Or=new Be(7886916),Gr=[4877107,5798203,4152878,5337399].map(e=>new Be(e)),Hr=[3694395,4549955,3167542].map(e=>new Be(e)),go=2*Math.PI,_o=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Vo(e,t,s,o,i,a,r,f=0,l=null){const{pos:n,rgb:c,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const x=l===!0||p()<(r?.46:.24)&&l!==!1,b=x?Hr:Gr,g=b[Math.floor(p()*b.length)],v=x?Or:Wr,w=o*(x?3.35+.75*p():2.78+.82*p()),M=a+go*p();e.shadows.push({x:t,z:s,r:o,h:w,evergreen:x});function z(C,j,U,A,D,P,W,T,q,V,X){return n.push(t+C,f+j,s+U),u.push(A,D,P),c.push(W.r*T,W.g*T,W.b*T),d.push(q,V,X),n.length/3-1}function k(C){h.push(C,C+1,C+2,C+2,C+3,C)}const y=n.length/3,S=x?w*.82:w*.68;for(let C=0;C<6;C++){const j=M+C*go/6,U=Math.cos(j),A=Math.sin(j);z(.072*o*U,0,.072*o*A,U,0,A,v,.52,C,0,-1),z((x?.018:.022)*o*U,S,(x?.018:.022)*o*A,U,0,A,v,.82,C,S,-1);const D=y+C*2,P=y+(C+1)%6*2;h.push(D,D+1,P,D+1,P+1,P)}for(let C=0;C<10;C++){const j=M+2.39996*C,U=Math.cos(j),A=Math.sin(j),D=C/9,P=x?w*(.18+.54*D):w*(.245+.21*D),W=x?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),T=o*Math.sqrt(Math.max(.04,1-W*W))*(x?.62*(1-.42*D):.92),q=x?Math.min(w*1.02,P+w*(.28-.08*D)+.06*w*(p()-.5)):w*(.7+.31*D+.19*(p()-.5)),V=o*W;if(C<5){const J=n.length/3;for(let ie=0;ie<3;ie++){const fe=j+go*ie/3,re=Math.cos(fe),Me=Math.sin(fe);z(o*.042*re,P,o*.042*Me,re,0,Me,v,.66,ie,P,-1)}z(U*V*.72,P+(q-P)*.72,A*V*.72,U,0,A,v,.72,1,q,-1),h.push(J,J+1,J+3,J+1,J+2,J+3,J+2,J,J+3)}const X=(x?2:0)+Math.floor(p()*2),Y=(r?.78:.86)*(.72+.28*p());k(n.length/3);for(const[J,ie]of[[-1,0],[1,0],[1,1],[-1,1]]){const fe=x&&ie>0?.52:1,re=U*V*ie-A*T*J*fe,Me=A*V*ie+U*T*J*fe,ve=(X%2+.5+.496*J)*.5,L=(Math.floor(X/2)+.004+.992*ie)*.5,me=Math.min(.92,Y*(.34+.48*ie+.12*D));z(re,P+(q-P)*ie,Me,U*.82-A*J,-.12+.78*ie,A*.82+U*J,g,me,ve,L,x?1:0)}}}function To(e,t,s,o){if(!s.pos.length)return;const i=new pt;for(const[l,n]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(l,new Ge(n,3));i.setIndex(s.index);const a=new Lt({side:Nt,vertexColors:!0}),r=vs();a.addEventListener("dispose",()=>r.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v2",a.onBeforeCompile=l=>{l.uniforms.seasonTint={value:o},l.uniforms.sprays={value:r},l.uniforms.leafSeason=e.userData.leafSeason,l.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),l.fragmentShader=`
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      #endif`)};const f=new rt(i,a);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(f)}const qr={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Xr=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),Yr=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Kr=new Set(["motorway","trunk","primary","secondary","tertiary"]),$r=new Set(["driveway","parking_aisle","alley"]);function xs(e={}){const t=e.roadClass,s=t==="track",o=Yr.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,r]=qr[Xr.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=Kr.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||$r.has(e.service),m=a===1&&!(l>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&l<2,p=!!e.tracktype&&!n&&l<2,x=t==="service"&&l<2;let b=0;!f&&!o&&!s&&!h&&!m&&!p&&!x&&l!==1&&(l>=2?b=!n&&!u&&d>0&&d<4.5?0:l:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?b=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):b=2));const g=b?u?2:1:0;return{surface:a,base:r,natural:f,track:s,walk:o,lanes:b,flow:g,centerline:b>=2&&g===1,edgeLine:b>=2&&(d>=5||n)}}function Zr(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:r,flow:f}=xs(e),l=new Be(s);t===0&&!e.surface&&(i||a)&&l.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,c=n<.45?l.clone().multiplyScalar(.69):new Be(8948104);return{paving:l,curb:c,margin:n,info:[t,r,f,a?2:i?1:0]}}function Jr(){const e=[];return{startRoad(t,s){const o=Zr(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:r}=e[i],f=e[i+1]?.first??s;for(let l=a;l<f;l++)o.set(r,l*4)}t.setAttribute("roadInfo",new Ka(o,4)),e.length=0}}}const Qr=`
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
`,el=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],tl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function nl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=el.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,r,f,l]=s[0];return{id:o,shell:i,accent:a,roof:r,stripe:f,signHeight:l,rise:1,...tl.get(t)}}function Xn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function ol(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[a],l=e[i][0]-r,n=e[i][1]-f,c=Math.hypot(l,n),u=Xn(c);if(u<6||u>=16||Math.abs(l*t+n*s)>=c*.4)continue;const d=Math.sign(l*s-n*t),h=d*((r+l*.5)*t+(f+n*.5)*s)+c*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const al=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],sl=[8424592,9606806,7572872,8750981,9605258],it=e=>e-Math.floor(e),ba=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],ya=[11779783,14209472,5600922,10661817,6587043],il=[4023178,5858672,8359062,4287326],rl=[9656905,8281418,10252884],ll=[14275267,13353131,13816524],cl=[4936024,8277308,4152954,7107191],fl=[12696496,11183257,7764865,9335139,11906721],ul=[7830913,8685704,7173241],dl=[13813942,13221545,10841435],hl=[6187891,7886410],pl=[9195843,8214346,12170151],ml=[4935767,7030846],gl=[13025975,11647681,10331821],vl=[4023174,4287317,8014911];function xl(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(it(t*17.31)*f.length))],r=f=>f[Math.min(f.length-1,Math.floor(it(t*11.73)*f.length))];if(e===Pe.factory||e===Pe.warehouse){const f=e===Pe.warehouse?Math.floor(it(t*13.7)*4):Math.floor(it(t*17.31)*ya.length);return{shell:ya[f],roof:r(il)}}if(e===Pe.house){const f=it(t*3.7)<.52;return{shell:a(f?rl:ll),roof:r(cl)}}return e===Pe.shop?{shell:a(fl),roof:r(ul)}:e===Pe.school?{shell:a(dl),roof:r(hl)}:e===Pe.religious?{shell:a(pl),roof:r(ml)}:e===Pe.greenhouse?{shell:13293272,roof:12372686}:e===Pe.barn?{shell:a(gl),roof:r(vl)}:e===Pe.civic?{shell:a([12894391,11843772,12365730]),roof:r([7239808,8159877])}:{shell:s,roof:o}}const No=1e-9,bs=e=>e>=17-No;function bl(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!bs(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,f=-1/0,l=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;r=Math.min(r,m),f=Math.max(f,m),l=Math.min(l,p),n=Math.max(n,p)}const c=f-r,u=n-l;return u>=8-No&&o>=c*.85-No&&Math.abs(Pt(e))>=1.8*c*u?o:0}function yl(e,t,s){let o=1/0,i=1/0,a=0,r=1,f=0;for(let x=0,b=e.length-1;x<e.length;b=x++){const[g,v]=e[x],w=g-e[b][0],M=v-e[b][1];o=Math.min(o,g),i=Math.min(i,v);const z=Math.hypot(w,M);if(!z||z<a)continue;const k=w<0||w===0&&M<0?-1:1,y=w*k/z,S=M*k/z;(z>a||y>r||y===r&&S>f)&&(a=z,r=y||0,f=S||0)}const l=it(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=it(l*23.37),c=bl(e,s,t,a,r,f),u=s?.residential?5:c?4:s?.floors?1:t<10&&bs(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(it(l*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:sl[Math.floor(it(l*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*it(l*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let x=0;for(const M of s.sign)x=Math.imul(x,31)+M.charCodeAt(0)>>>0;const b=nl(s.sign);if(b)return{kind:u,seed:it(x*.61803398875),pitch:3.8,levels:p,ux:r,uy:f,design:b,shell:b.shell,accent:b.accent,roof:b.roof};const[g,v,w]=ba[x%ba.length];return{kind:u,seed:it(x*.61803398875),pitch:3.8,levels:p,roof:w,shell:g,accent:v,ux:r,uy:f}}return s?.levels?{kind:u,seed:l,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:r,uy:f}:{kind:u,seed:l,pitch:m,levels:p,roof:h,shell:al[u-1][d],ux:r,uy:f,hall:c}}const wl=`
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
    if(serviceDoor&&uv.y<.6){lo=vec2(.18,.008);hi=vec2(.52,fract(siteUV.z)*.52);}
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
      if(uv.y<top+.035){opening=0.;mask.x=0.;}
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
    if(siteUV.z<-.9){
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
        float hoop=lineSite(abs(fract(siteUV.x*2.4+.5)-.5),.03,clamp(aa.x*2.4,.01,.42));
        diffuseColor.rgb*=1.-.14*hoop*(1.-smoothstep(.12,.45,aa.x));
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
`,Ml=`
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
`;function kl(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const l=new Yo({vertexColors:!0,side:Nt,roughness:f?.98:.8});return l.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",l.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?Qr:wl)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Ml}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=i(!0),r=i(!1);return{road:a,wall:r,...Jr(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function ys(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const r=new $n(i),f=new Xo({map:r,transparent:!0,depthWrite:!1,color:924456}),l=new rt(new nn(o,o),f);l.position.y=.145,l.rotation.x=-Math.PI/2,l.renderOrder=4,l.userData.siteBackdrop=!0,l.userData.__noGtao=!0;let n="",c;function u(d,h,m,p){c=[d,h,m,p];const[x,b,g]=m?.dir||[.42,.76,-.35],v=-x/Math.max(b,.26),w=-g/Math.max(b,.26),M=[v.toFixed(2),w.toFixed(2),h,d,p].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:k,owner:y}of e){if(y?.mesh?.visible===!1)continue;const S=v*k,C=w*k;for(let j=0,U=z.length-1;j<z.length;U=j++){const[A,D]=z[U],[P,W]=z[j];(P-A)*C-(W-D)*S<=0||(a.moveTo(A,D),a.lineTo(P,W),a.lineTo(P+S,W+C),a.lineTo(A+S,D+C),a.closePath())}}a.fill();for(const{x:z,z:k,r:y,h:S,evergreen:C}of t){const j=v*S*.66,U=w*S*.66;if(!(Math.abs(z)>o/2+30||Math.abs(k)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,k,.46*y,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:d==="clear"?.117:.057)*(p==="winter"&&!C?.3:1);for(let A=0;A<5;A++){const D=A*2.4+z,P=A?.43*y:0;a.beginPath(),a.arc(z+j*(.83+.09*A)+P*Math.cos(D),k+U*(.83+.09*A)+P*Math.sin(D),y*(A?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:k}of e)if(k?.mesh?.visible!==!1){a.beginPath();for(const[y,S]of z)a.lineTo(y,S);a.closePath();for(const[y,S]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=y,a.globalAlpha=S,a.stroke()}r.needsUpdate=!0}}return{mesh:l,paint:u,refresh(){c&&(n="",u(...c))},dispose(){l.geometry.dispose(),f.dispose(),r.dispose()}}}const ut=256;let wa;function Sl(){const e=new Uint8Array(ut*ut*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*ut,a=s()*ut,r=4+s()*9,f=115+s()*112,l=40+155*s();for(let n=Math.floor(a-r);n<=a+r;n++)for(let c=Math.floor(i-r);c<=i+r;c++){const u=(c-i)/r,d=(n-a)/r,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+ut)%ut*ut+(c+ut)%ut),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=l}}return e}function ws(){wa??=Sl();const e=new an(wa,ut,ut);return e.wrapS=e.wrapT=Mn,e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=St,e.needsUpdate=!0,e}const Ma={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ms(e,t){const s=new Qe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Ma[a]||Ma.summer),r==="snow"?s.lerp(new Qe(1.16,1.18,1.22),.42):r==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=ws(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const ks=1520,dt=1024,gn=dt/ks,vo=new WeakMap;function zl(e){const t=new Uint8Array(dt*dt);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*gn*.5));for(let r=1;r<o.length;r++){let[f,l]=o[r-1],[n,c]=o[r];const u=Math.abs(n-f)<Math.abs(c-l);u&&([f,l]=[l,f],[n,c]=[c,n]),f>n&&([f,l,n,c]=[n,c,f,l]);const d=(n-f)*gn,h=(c-l)*gn;if(!(d>0))continue;const m=d*d+h*h;f=f*gn+(dt-1)/2,l=l*gn+(dt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),x=Math.min(dt-1,f+d+a+1);for(let b=p;b<=x;b++){const g=l+h*Math.min(1,Math.max(0,(b-f)/d)),v=(a+1)*1.415,w=Math.max(0,Math.ceil(g-v)),M=Math.min(dt-1,g+v);for(let z=w;z<=M;z++){if(--s<0)return null;const k=Math.max(0,Math.min(1,((b-f)*d+(z-l)*h)/m)),y=Math.sqrt((b-f-d*k)**2+(z-l-h*k)**2),S=u?b*dt+z:z*dt+b;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-y))))}}}}return t}function Cl(e){if(!e?.length)return null;vo.has(e)||vo.set(e,zl(e));const t=vo.get(e);if(!t)return null;const s=new an(t,dt,dt,$a);return s.generateMipmaps=!0,s.minFilter=Tt,s.magFilter=St,s.needsUpdate=!0,s}function Al(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),r=s*Math.PI/180,f=Math.cos(r),l=Math.sin(r),n=t?.coverGrid;if(n)for(let c=0;c<i.count;c++){const u=i.getX(c),d=i.getY(c),h=o[0]+u*f+d*l,m=o[1]-u*l+d*f;a[3*c]=Math.round(_t(n,h,m)*255),a[3*c+1]=Math.round(_t(n,h,m,"field")*255),a[3*c+2]=Math.round(_t(n,h,m,"grass")*255)}e.setAttribute("siteCover",new sn(a,3,!0))}function jl(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const r=Math.floor(a/o),f=a%o,l=t.getZ(a),n=t.getX(a),c=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const b=d*(p===0?1:p===1?3:8),g=a+b*o,v=a+b;r+b>=0&&r+b<i&&(h=Math.max(h,(t.getZ(g)-l)/Math.abs(t.getX(g)-n))),f+b>=0&&f+b<o&&(m=Math.max(m,(t.getZ(v)-l)/Math.abs(t.getY(v)-c)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new sn(s,1,!0))}const ka={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Sa={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Ul=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Pl=`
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
    float woods=cover.r*(1.-.10*cover.g);
    terrain=mix(terrain,siteWood*crownColor*canopy,woods);
    float rock=smoothstep(.25,.62,steep)*(.56+.44*low);
    terrain=mix(terrain,siteSoil*.84,rock);
    float micro=.27*(leaf-.5)+.46*(fine-.5);
    float light=.98+siteContrast*(1.15*shade-.67);
    float textureWeight=.85-.40*woods;
    terrain*=light*max(.44,1.+textureWeight*(dapple*1.06+micro*(.24+.30*ridge)));
    terrain*=mix(vec3(.39,.48,.57),vec3(1.),vSky);
    float across=max(abs(en.x),abs(en.y));
    float street=texture2D(siteRoad,en/${ks}.+.5).r;
    float tail=smoothstep(${ht-12}.,${ht}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${bi}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*yi).toFixed(3)};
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
`;function Bl(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:r,weather:f="clear",season:l="summer",night:n,sun:c,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();jl(a);const x=Cl(i?.distantRoads),b=ws(),g=d*Math.PI/180,v=new Float32Array([Math.cos(g),Math.sin(g),...h]),w=S=>{const C=new Be(S);return f==="snow"&&C.lerp(new Be(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Be(3687519)),{value:C}},[M,z,k,y]=(ka[l]||ka.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(S,C){m.onBeforeCompile.call(this,S,C),Object.assign(S.uniforms,{siteRoad:{value:x},sitePaving:w(7567226),siteShore:{value:r||null},siteSand:w(14929832),siteGrid:{value:v},siteFoliage:{value:b},siteNoise:{value:o},sitePad:{value:new Ut(t/2,s/2)},siteSunDir:u||{value:new Qe(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:k,siteSoil:y,siteHaze:{value:new Be(os(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:Sa[f]??Sa.clear}}),S.vertexShader=Ul+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=Pl+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),x?.dispose(),b.dispose(),p.dispose()}}const on=480,za=32;function Ss(e,t){const s=[0];for(let o=t;o<e&&o<=on;o+=t)s.push(o);for(let o=on+za;o<e&&o<=2080;o+=za)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function Ca(e,t,s,o){if(!e?.length)return null;const i=Ss(2112,o),a=i.length,r=new Uint8Array(a*a),f=l=>{let n=0,c=a-1;for(;c-n>1;){const u=n+c>>1;i[u]<=l?n=u:c=u}return n};for(const l of e){const n=Array.from({length:a},()=>[]);for(const c of[l.points,...l.holes||[]]){if(!c?.length)continue;let[u,d]=Vt(c.at(-1),s,t);for(const h of c){const[m,p]=Vt(h,s,t),x=Math.min(d,p),b=Math.max(d,p),g=v=>d===p?u:u+(m-u)*(v-d)/(p-d);for(let v=f(x),w=f(b);v<=w;v++){const M=i[v];x<=M&&M<b&&n[v].push(g(M));const z=d===p?u:g(Math.max(x,M)),k=d===p?m:g(Math.min(b,i[v+1]));if(Math.max(z,k)<i[0]||Math.min(z,k)>i.at(-1)||x>i.at(-1)||b<i[0])continue;const y=f(Math.min(z,k)),S=f(Math.max(z,k))+1;for(let C=y;C<=S;C++)r[v*a+C]=r[(v+1)*a+C]=1}u=m,d=p}}n.forEach((c,u)=>{c.sort((d,h)=>d-h);for(let d=1;d<c.length;d+=2){const h=f(c[d-1]),m=f(c[d]);for(let p=h;p<=m;p++)i[p]>=c[d-1]&&i[p]<=c[d]&&(r[u*a+p]=1)}})}return(l,n)=>!!r[f(n)*a+f(l)]}function Rl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,r,f=!1)=>{const l=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-r)*s/(e.north-e.south));if(l<0||l>=s||n<0||n>=s)return!1;const c=4*(l+n*s),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function Dl(e,t){const s=new Map,o=r=>Math.floor(r/48);function i(r,f=0,l=!1){if(!r.points?.length)return;let n=1/0,c=1/0,u=-1/0,d=-1/0;for(const[p,x]of r.points)n=Math.min(n,p),u=Math.max(u,p),c=Math.min(c,x),d=Math.max(d,x);const h=f+5,m={item:r,radius:f,road:l};for(let p=o(Math.max(n-h,e[0]-t));p<=o(Math.min(u+h,e[0]+t));p++)for(let x=o(Math.max(c-h,e[1]-t));x<=o(Math.min(d+h,e[1]+t));x++){const b=p*1e4+x;s.has(b)||s.set(b,[]),s.get(b).push(m)}}return{add:i,blocked:(r,f)=>s.get(o(r[0])*1e4+o(r[1]))?.some(({item:l,radius:n,road:c})=>Ne(l,r,!c)<(n+f+.65)**2)}}function Wo(e,t=Ls){const s=new Lt({color:e,side:t});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function Fl(e){const t=Wo(16777215),s=t.onBeforeCompile,o=vs();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v2":"horizon-crowns-v3",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:o},i.uniforms.canopyRange={value:e||3200},e&&(i.fragmentShader=i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),i.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},t}function Il({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a=0,d:r=0,atlas:f,renderer:l,season:n,weather:c}={}){const u=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||u>=2||l?.capabilities?.maxTextureSize<1024)return null;const d=u>0||l?.capabilities?.maxTextureSize<2048,h=e.full||e,m=[...h.roads||e.roads||[],...e.distantRoads||[]],p=(e.forestLots||[]).filter(I=>I?.points?.length),x=h.land||e.land||[],b=[...x.filter(I=>I.kind==="wood"&&I.points?.length),...p],g=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],v=!!(s?.connected&&typeof t?.elevation=="function"),w=v&&g.length>0||p.length>0,{add:M,blocked:z}=Dl(i,v?1800:601);for(const I of g)M(I);for(const I of[...x,...e.distantBeach||[],...t?.coast||[]])(!I.kind||I.kind==="water"||I.kind==="beach"||I.ocean)&&M(I,3);for(const I of m)M(I,(I.width||5)/2,!0);const k=I=>Vt(I,o,i),y=([I,Q])=>Math.hypot(I-i[0],Q-i[1]),S=(I,Q,E=600)=>{if(y(I)<140+Q||y(I)>E-Q||Zo(e,I)||z(I,Q))return;const[O,F]=k(I);if(Math.abs(O)<a/2+Q+15&&Math.abs(F)<r/2+Q+15)return;const $=s?.(O,F)??0;if(Number.isFinite($))return[O,$,F]},C=new rn,j=[],U=[],A=[],D=[],P=[];C.name="원경 · 수목과 전주 위치 추정",C.position.set(a/2,0,r/2),C.scale.x=-1,C.userData.siteBackdrop=!0;let W=419;const T=()=>(W=W*16807%2147483647)/2147483647,q=Rl(f?.far),V=n==="winter"?[6840916,5726544,6249549]:n==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],X=[3826754,4550988,3365435,4880208],Y=()=>{const I=Math.floor(j.length/2)%2===1,Q=I?X:V;return{isConifer:I,color:new Be(Q[Math.floor(T()*Q.length)]).multiplyScalar(.82+T()*.2)}},J=d?w?880:245:w?3e3:680,ie=f?.far,fe=(I,Q)=>!!(ie&&I>=ie.west&&I<=ie.east&&Q>=ie.south&&Q<=ie.north),re=(I,Q)=>{if(!s)return 0;const[E,O]=k([I,Q]),F=s(E+12,O),$=s(E-12,O),K=s(E,O+12),ae=s(E,O-12);return[F,$,K,ae].every(Number.isFinite)?Math.hypot(F-$,K-ae)/24:0},Me=(I,Q)=>{if(!s)return 0;const[E,O]=k([I,Q]),F=s(E,O);return Number.isFinite(F)?F:0},ve=(I,Q)=>{const E=re(I,Q)>=.12;return!!(_t(e.coverGrid,I,Q)>.5||q?.(I,Q,E)||Math.max(Math.abs(I),Math.abs(Q))<620&&b.some(O=>Ne(O,[I,Q],!0)===0)||w&&!fe(I,Q)&&E&&Me(I,Q)>12&&_t(e.coverGrid,I,Q,"field")<.3)},L=w?24:9;function me(I,Q=600){if(P.length>=J)return;const E=Q>600&&y(I)>480,O=(E?2.75:2.15)+T()*(E?2.45:2.1),F=S(I,O,Q);if(!F||P.some(de=>(I[0]-de[0])**2+(I[1]-de[1])**2<(Q>600?L:9)))return;P.push(I);const{isConifer:$,color:K}=Y(),[ae,ge,ue]=F,R=O*($?2.8+T()*1.35:2.3+T()*1.35),G=T()*Math.PI*2;j.push([ae,ge+R*.5,ue,O*($?1.82:2.12),R,1,G,K]),Q<=600&&U.push([ae,ge+R*.17-.3,ue,.2,R*.35+.6,.2,G,4932411])}if(v&&(q||e.coverGrid?.length||p.length)){const I=d?84:160;for(let Q=0;Q<I;Q++){const E=Q*2*Math.PI/I,O=Math.cos(E),F=Math.sin(E);let $=-1/0,K;const ae=[];for(let ue=180;ue<1740;ue+=d?60:32){const R=[i[0]+ue*O,i[1]+ue*F];if(!ve(...R))continue;const G=S(R,6,1800);if(!G)continue;const de=(G[1]+10)/ue;de>$&&($=de,K=R),w&&ue<1580&&G[1]>8&&ae.length<11&&re(...R)>=.105&&ae.push(R)}const ge=K?[K,...ae]:ae;for(const ue of ge){const R=ue===K?d?3:4:d?1:2;for(let G=0;G<R&&P.length<J;G++){const de=(G-(R-1)/2)*8,ce=T()*10-5,H=[ue[0]-F*de+O*ce,ue[1]+O*de+F*ce];if(!ve(...H))continue;const ne=S(H,6,1800);if(!ne)continue;const{isConifer:he,color:se}=Y(),[Se,Ce,ye]=ne,ze=11.5+T()*10;j.push([Se,Ce+ze*.45,ye,(he?7.8:9.4)+T()*2.8,ze,1,0,se]),P.push(H)}}}}const ee=P.length,_=w?3800:2300;if(q||b.length||e.coverGrid?.length)for(let I=0;I<_&&P.length<J;I++){const Q=I*2.39996323,E=145+450*T(),O=i[0]+E*Math.cos(Q),F=i[1]+E*Math.sin(Q);if(!ve(O,F))continue;const $=3+Math.floor((w?9:7)*T());for(let K=0;K<$;K++){const ae=O+T()*34-17,ge=F+T()*24-12;ve(ae,ge)&&me([ae,ge])}}if(w)for(let I=0;I<5400&&P.length<J;I++){const Q=(I+317)*2.39996323,E=220+1360*Math.sqrt(T()),O=i[0]+E*Math.cos(Q),F=i[1]+E*Math.sin(Q);if(re(O,F)<.1||Me(O,F)<=8||!ve(O,F))continue;const $=2+Math.floor(4*T());for(let K=0;K<$&&P.length<J;K++){const ae=O+T()*36-18,ge=F+T()*36-18;re(ae,ge)>=.095&&ve(ae,ge)&&me([ae,ge],1650)}}for(const I of Bo(m)){if(D.length>=(d?28:70))break;const Q=I.width||5;if(I.bridge||I.tunnel||["motorway","trunk","path"].includes(I.roadClass)||Q<3||Q>17||!I.points?.length)continue;let E=18+T()*16;for(let O=1;O<I.points.length;O++){const[F,$]=I.points[O-1],K=I.points[O][0]-F,ae=I.points[O][1]-$,ge=Math.hypot(K,ae);if(ge>0&&ge<3e3){for(;E<ge&&!(D.length>=(d?28:70));E+=37+T()*8){const ue=Q/2+2.35,R=[F+(E*K-ue*ae)/ge,$+(E*ae+ue*K)/ge],G=S(R,1.23);if(!G||D.some(se=>Math.hypot(se[0]-R[0],se[1]-R[1])<28))continue;D.push(R);const[de,ce,H]=G,ne=10+T()*1.8,he=Math.PI/2-Math.atan2(ae,K)-o*Math.PI/180;A.push([de,ce+ne*.5-.35,H,.34,ne+.7,.34,he,7960171]),U.push([de,ce+ne-.6,H,2.3,.22,.22,he,5262920])}E-=ge}}}function te(I,Q){I.name=Q,I.userData.siteBackdrop=I.userData.__noGtao=!0,I.onBeforeRender=(E,O,F)=>{I.geometry.setDrawRange(0,F.matrixWorld.elements[13]>=56?0:1/0)},C.add(I)}function oe(I,Q,E,O=Wo(16777215)){const F=new Qt(Q,O,I.length),$=new Ko,K=new Be;I.forEach(([ae,ge,ue,R,G,de,ce,H],ne)=>{$.position.set(ae,ge,ue),$.scale.set(R,G,de),$.rotation.y=ce,$.updateMatrix(),F.setMatrixAt(ne,$.matrix),F.setColorAt(ne,K.set(H))}),te(F,E)}const be={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};j.length&&oe(j,new nn,"원경 수관",Fl(v?be[c]??be.clear:0)),A.length&&oe(A,new Uo(.5,.5,1,16),"원경 전주 몸통"),U.length&&oe(U,new jo,"원경 줄기와 전주");const N=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),le=[];for(const I of g){if(le.length>(d?3500:9600))break;if(N.has(I)||!(I.height>0&&I.height<=650)||!I.points?.length||I.points.some($=>y($)<140||y($)>600))continue;const Q=Bt(I,k,96);if(!Q)continue;const E=Q.rings.flat(),O=E.map(([$,K])=>s?.($,K)??0),F=O.reduce(($,K)=>$+K,0)/O.length+Number(I.height);if(!(!Number.isFinite(F)||Math.max(...O)>=F)){for(const $ of Q.faces)for(const K of $)le.push(E[K][0],F,E[K][1]);for(const $ of Q.rings)for(let K=0;K<$.length;K++){const[ae,ge]=$[K],[ue,R]=$.at(K-1),G=Math.min(s?.(ae,ge)??0,s?.(ue,R)??0)-.5;le.push(ae,G,ge,ae,F,ge,ue,F,R,ae,G,ge,ue,F,R,ue,G,R)}N.add(I)}}if(le.length){const I=new pt;I.setAttribute("position",new Ge(le,3)),I.computeVertexNormals(),te(new rt(I,Wo(10328718,Nt)),"원경 미표시 건물")}return C.children.length?(C.userData.detailCounts={trees:P.length,poles:D.length,ridgeTrees:ee},{group:C,dispose(){C.removeFromParent();for(const I of C.children)I.dispose?.(),I.geometry.dispose(),I.material.dispose();C.clear()}}):null}function El(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let r,f;const l={minimum:-1/0,ground:0};return(n,c)=>{if(n===r&&c===f||(r=n,f=c,l.minimum=-1/0,l.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(c)))return l;const u=n<0?-1:1,d=c<0?-1:1;let h=o-(n<0?1:0),m=i-(c<0?1:0),p=0;function x(b,g){l.minimum=Math.max(l.minimum,(g-.2)/b+1.7),b===1&&(l.ground=g)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const b=n===0?1/0:e[n>0?h+1:h]/n,g=c===0?1/0:t[c>0?m+1:m]/c,v=Math.min(b,g,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,k=s.getZ(z),y=s.getZ(z+a+1),S=n/w-c/M;if(S!==0){const A=(e[h]/w-t[m]/M)/S;A>p&&A<v&&x(A,k+(y-k)*(n*A-e[h])/w)}const C=(n*v-e[h])/w,j=(c*v-t[m])/M,U=s.getZ(z+(C>j?a:1));if(x(v,k*(1-Math.max(C,j))+U*Math.abs(C-j)+y*Math.min(C,j)),v===1)break;b<=g&&(h+=u),g<=b&&(m+=d),p=v}return l}}const Te=16,vn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Ll({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const l=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,k=1/0,y=-1/0,S=-1/0;for(const[C,j]of M.points)z=Math.min(z,C),y=Math.max(y,C),S=Math.max(S,j),k=Math.min(k,j);return{a:M,l:z-44,b:k-44,r:y+44,t:S+44}}),n=t*Math.PI/180,c=Math.cos(n),u=Math.sin(n),d=r?on/Te:16,h=2*d+1,m=new Float32Array(h*h),p=r?Ca(e.coast,s,t,Te):null,x=r&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,b=Ca(x,s,t,Te);let g=0;function v(M,z){const k=Math.hypot(M,z);if(k>=2064||p?.(M,z))return 0;const y=s[0]-M*c-z*u,S=s[1]+M*u-z*c,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let j=vn((C-Te)/32);if(r&&(j*=vn((2064-k)/220)),b?.(M,z)&&(j*=.12),r||(j*=vn((243-k)/55)*vn((224-Math.max(Math.abs(y),Math.abs(S)))/45)),!j)return 0;for(const{a:W,l:T,b:q,r:V,t:X}of l){if(y<T||y>V||S<q||S>X)continue;const Y=Math.sqrt(Ne(W,[y,S],!0));if(j=Math.min(j,vn((Y-23)/21)),j===0)break}if(!j)return 0;const U=k>2e3?2e3/k:1,A=s[0]+(y-s[0])*U,D=s[1]+(S-s[1])*U,P=e.edgeWeight?.(A,D)??1;return P?((e.surfaceElevation??e.elevation)(A,D)-f)*P*j:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const k=v(M*Te,z*Te);if(!Number.isFinite(k))return null;m[(M+d)*h+z+d]=k,g=Math.max(g,Math.abs(k))}if(!r&&g<.25)return null;function w(M,z){if(r&&Math.max(Math.abs(M),Math.abs(z))>=on){const D=v(M,z);return Number.isFinite(D)?D:0}const k=M/Te+d,y=z/Te+d,S=Math.floor(k),C=Math.floor(y);if(S<0||S>=h-1||C<0||C>=h-1)return 0;const j=k-S,U=y-C,A=S*h+C;return(1-Math.max(j,U))*m[A]+Math.min(j,U)*m[A+h+1]+(j>U?(j-U)*m[A+h]:(U-j)*m[A+1])}return r&&(w.connected=!0),w}function _l(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=on&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let r=0;r<3;r++){const f=r===0?t:r===1?s:t-s,l=r===0?o:r===1?i:o-i,n=Math.max(f,l);for(let c=(Math.floor(Math.min(f,l)/Te)+1)*Te;c<n;c+=Te){const u=(c-f)/(l-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function Yn(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([l])=>l!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=l=>s.flatMap(([,n])=>Array.from(n.array.subarray(l*n.itemSize,(l+1)*n.itemSize))),r=l=>{let n=0;for(let c=0;c<s.length;c++){const u=s[c][1].itemSize;for(let d=0;d<u;d++,n++)o[c].push(n===1?l[n]+t(l[0],l[2]):l[n])}};function f(l,n){if(n===3){for(let g=2;g<l.length;g++)r(l[0]),r(l[g-1]),r(l[g]);return}const c=g=>n===0?g[0]:n===1?g[2]:g[0]-g[2];let u=1/0,d=-1/0;for(const g of l)u=Math.min(u,c(g)),d=Math.max(d,c(g));const h=Math.round((u+d)/(2*Te))*Te;if(h<=u+1e-5||h>=d-1e-5)return f(l,n+1);const m=[],p=[];let x=l.at(-1),b=c(x)-h;for(const g of l){const v=c(g)-h;if(b*v<0){const w=b/(b-v),M=x.map((z,k)=>z+(g[k]-z)*w);m.push(M),p.push(M)}v<=0&&m.push(g),v>=0&&p.push(g),x=g,b=v}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let l=0;l<i.count;l+=3)f([a(l),a(l+1),a(l+2)],0);s.forEach(([l,n],c)=>e.setAttribute(l,new sn(new n.array.constructor(o[c]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Vl(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const r=3*s[a],f=3*s[a+1],l=3*s[a+2],n=t[l]-t[f],c=t[l+1]-t[f+1],u=t[l+2]-t[f+2],d=t[r]-t[f],h=t[r+1]-t[f+1],m=t[r+2]-t[f+2],p=c*m-u*h,x=u*d-n*m,b=n*h-c*d;for(let g=a;g<a+3;g++){const v=3*s[g];o[v]+=p,o[v+1]+=x,o[v+2]+=b}}for(let a=0;a<o.length;a+=3){const r=o[a],f=o[a+1],l=o[a+2],n=1/(Math.sqrt(r*r+f*f+l*l)||1);o[a]=r*n,o[a+1]=f*n,o[a+2]=l*n}const i=new sn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function Qo(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,r=t.connected?on/Te:16,f=b=>{if(t.connected)return Ss(o?Math.max(b/2,2112):b/2,Te);const g=[-b/2];for(let v=-r;v<=r;v++)Math.abs(v*Te)<b/2&&g.push(v*Te);return g.push(b/2),g},l=f(i),n=f(a),c=[],u=[],d=[],h=n.length;function m(b,g){const v=s?b:-b,w=-g,M=c.length/3;return c.push(v,w,t(b,g)),u.push(v/i+.5,w/a+.5),M}for(const b of l)for(const g of n)m(b,g);function p(b,g,v){s?d.push(b,v,g):d.push(b,g,v)}for(let b=0;b<l.length-1;b++)for(let g=0;g<h-1;g++){const v=b*h+g,w=v+h,M=v+h+1,z=v+1,k=l[b],y=n[g],S=l[b+1],C=n[g+1];if(S-k===Te&&C-y===Te||Math.max(Math.abs(k),Math.abs(y),Math.abs(S),Math.abs(C))>r*Te){p(v,w,M),p(v,M,z);continue}const j=Te*(Math.floor(k/Te)-Math.floor(y/Te));if(k-C>=j||S-y<=j){p(v,w,M),p(v,M,z);continue}const U=[[v,k,y],[w,S,y],[M,S,C],[z,k,C]],A=[],D=[];for(let P=0;P<4;P++){const[W,T,q]=U[P],[,V,X]=U[(P+1)%4],Y=T-q-j,J=V-X-j;if(Y>=0&&A.push(W),Y<=0&&D.push(W),Y*J<0){const ie=m(T+(V-T)*Y/(Y-J),q+(X-q)*Y/(Y-J));A.push(ie),D.push(ie)}}for(const P of[A,D])for(let W=2;W<P.length;W++)p(P[0],P[W-1],P[W])}const x=new pt;return x.setAttribute("position",new Ge(c,3)),x.setAttribute("uv",new Ge(u,2)),x.setIndex(d),Vl(x),x.parameters={...e.parameters},o&&!s&&(x.orbitSurface=El(l,n,x.attributes.position)),x}function Tl(e,t,s){if(!t)return;const o=new Map;function i(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const f=r.geometry,l=Qo(f,t,!1,!!r.userData.reviewGround);let n;t.connected&&r.userData.reviewGround&&s?.grain&&r.material?.isMeshBasicMaterial&&(Al(l,s),n=Bl(r,{...s,geometry:l})),o.set(r,{original:f,placed:l,reset:n}),r.geometry=l}const a=r=>i(r.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:f,placed:l,reset:n}]of o)n?.(),r.geometry===l&&(r.geometry=f),l.dispose();o.clear()}}function Aa(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,r,f=!1)=>{const l=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-r)/(e.north-e.south));if(!(l>=0&&n>=0&&l<t&&n<t))return null;const c=4*(l+n*t),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const bn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),xo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(bn),Kt=135;function Nl({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:r,atlas:f,renderer:l,season:n,layout:c,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&r>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Is(m),x=l?.capabilities?.maxTextureSize??4096;if(p<2||x<1024)return null;const b=p===2||x<2048,g=b?6:12,v=b?28:64,w=R=>Vt(R,o,i),M=s||c?.level||(()=>0),z=e.full||e,k=(e.roads||[]).filter(bn),{visual:y}=Lo({...e,roads:k,full:e.full&&{...z,roads:z.roads||k}}),S=ps(y,w,a,r,i),C=xo(z.buildings,e.buildings,e.extra),j=xo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(bn),A=[...j.filter(R=>R.kind==="wood"),...U],D=j.filter(R=>R.kind==="field"),P=(R,G)=>{if(!s&&!c?.level)return 0;const de=M(R+4,G),ce=M(R-4,G),H=M(R,G+4),ne=M(R,G-4);return[de,ce,H,ne].every(Number.isFinite)?Math.hypot(de-ce,H-ne)/8:0};let W=U.length>0;if(!W&&(s||c?.level))for(let R=0;R<16;R++){const G=R*Math.PI/8;if(P(85*Math.cos(G),85*Math.sin(G))>=.14){W=!0;break}}const T=b?W?108:38:W||A.length?320:180,q=[],V=[],X=[],Y=[],J=[];function ie(R,G=0,de=!0,ce=!1){let H=1/0,ne=-1/0,he=1/0,se=-1/0;for(const[ye,ze]of R.points)H=Math.min(H,ye),ne=Math.max(ne,ye),he=Math.min(he,ze),se=Math.max(se,ze);const[Se,Ce]=i;Se<H-Kt-G||Se>ne+Kt+G||Ce<he-Kt-G||Ce>se+Kt+G||q.push({row:R,l:H-G,r:ne+G,b:he-G,t:se+G,pad:G,closed:de,fence:ce})}for(const R of[...C,...(e.distantBuildings||[]).filter(bn)])ie(R,.45);for(const R of[...j,...(t?.coast||[]).filter(bn)])(!R.kind||R.ocean||["water","beach"].includes(R.kind))&&ie(R,1);for(const R of xo(z.roads,y.roads,e.distantRoads))ie(R,(R.width||5)/2+.45,!1);for(const R of S)ie({points:[R.a,R.b]},R.width/2+.22,!1,R.kind==="fence");for(const R of e.gates||[])ie({points:[R]},2.5,!1);for(const R of e.gaps||[])ie({points:[[R.west,R.north],[R.east,R.north],[R.east,R.south],[R.west,R.south]]});c?.group?.traverse?.(R=>{for(const G of R.userData.treeShadows||[])V.push(G)});function fe(R,G,de=!1,ce=!1){const[H,ne]=R,[he,se]=w(R);if(Math.hypot(he,se)+G>Kt||Math.max(Math.abs(H),Math.abs(ne))+G>ht||Math.abs(he)<a/2+15+G&&Math.abs(se)<r/2+15+G)return;for(const ke of q){if(H+G<ke.l||H-G>ke.r||ne+G<ke.b||ne-G>ke.t||de&&ke.fence)continue;if((ke.row.points.length===1?(H-ke.row.points[0][0])**2+(ne-ke.row.points[0][1])**2:Ne(ke.row,R,ke.closed))<=(ke.pad+G)**2)return}const Se=ce?.68:1;if(V.some(ke=>(ke.x-he)**2+(ke.z-se)**2<((ke.r+G)*Se+(ce?0:.28))**2))return;const Ce=M(he,se);if(!Number.isFinite(Ce))return;const ye=ce?1.35:.65,ze=ce?.35:.1;for(const[ke,Ue]of[[G,0],[0,G],[-G,0],[0,-G]]){const Ve=M(he+ke,se+Ue);if(!Number.isFinite(Ve)||Math.abs(Ve-Ce)>G*ye+ze)return}return{x:he,y:Ce,z:se,r:G}}let re=0;const Me=S.filter(R=>R.kind==="fence").sort((R,G)=>{const de=((R.a[0]+R.b[0])*.5-i[0])**2+((R.a[1]+R.b[1])*.5-i[1])**2,ce=((G.a[0]+G.b[0])*.5-i[0])**2+((G.a[1]+G.b[1])*.5-i[1])**2;return de-ce}),ve=b?2.4:2;for(const R of Me){if(re>=v)break;const[G,de]=R.a,ce=R.b[0]-G,H=R.b[1]-de,ne=Math.hypot(ce,H),he=Math.max(1,Math.ceil(ne/ve)),se=R.height??1.4,Se=R.agri?.075:.095,Ce=R.agri?4020292:5988711,ye=R.agri?6060131:9212568;for(let ze=0;ze<=he&&re<v;ze++){const ke=fe([G+ce*ze/he,de+H*ze/he],.12,!0);if(!ke)continue;const{x:Ue,y:Ve,z:Ae}=ke;V.push(ke),re++,Y.push([Ue,Ve+se*.5-.11,Ae,Se,se+.22,Se,0,Ce],[Ue,Ve+se+.02,Ae,Se*1.34,.06,Se*1.34,0,ye])}}const L=(R,G)=>R[0]-G[0]||R[1]-G[1],me=Bo(k);let ee=me;me.length===k.length?y.roads!==k&&(ee=Bo(y.roads)):me.some(R=>R.points.length>2)&&(ee=Lo({roads:me}).visual.roads);for(const R of ee){if(R.bridge||R.tunnel||R.ramp||R.motorroad||!["minor","service","tertiary","secondary"].includes(R.roadClass)||!(R.width>=2&&R.width<=14)||X.length>=g)continue;let G=14,de=0;const ce=R.points.reduce((H,ne,he,se)=>he?H+Math.hypot(ne[0]-se[he-1][0],ne[1]-se[he-1][1]):0,0);for(let H=1;H<R.points.length&&X.length<g;H++){const[ne,he]=R.points[H-1],se=R.points[H][0]-ne,Se=R.points[H][1]-he,Ce=Math.hypot(se,Se);if(Ce>0&&Ce<2e3){for(;G<Ce&&X.length<g;G+=34)if(!(de+G<4||ce-de-G<4)&&!(G<4&&H>1&&!Po(R.points[H-2],R.points[H-1],R.points[H]))&&!(Ce-G<4&&H+1<R.points.length&&!Po(R.points[H-1],R.points[H],R.points[H+1])))for(const ye of[1,-1]){const ze=ye*(R.width/2+(R.width<=6?2.1:4.6)),ke=fe([ne+(G*se-ze*Se)/Ce,he+(G*Se+ze*se)/Ce],1.24);if(!ke||X.some($e=>Math.hypot($e.x-ke.x,$e.z-ke.z)<23))continue;const{x:Ue,y:Ve,z:Ae}=ke,Ee=8.65+.36*Math.sin(Ue+Ae),He=-Math.atan2(Se,se)-o*Math.PI/180+Math.PI/2;V.push(ke),X.push(ke),Y.push([Ue,Ve+Ee/2-.3,Ae,.21,Ee+.6,.21,0,10328462,!0],[Ue,Ve+Ee-.43,Ae,2.15,.13,.13,He,7169886]);for(const $e of[-.91,-.49,.49,.91])Y.push([Ue+Math.cos(He)*$e,Ve+Ee-.25,Ae-Math.sin(He)*$e,.11,.24,.11,0,7831413]);break}de+=Ce,G-=Ce}}}const _=Aa(f?.near),te=Aa(f?.far),oe=(R,G,de=!1)=>_?.(R,G,de)??te?.(R,G,de),be=(R,G)=>R.some(de=>Ne(de,G,!0)===0);let N=13791;const le=()=>(N=N*16807%2147483647)/2147483647;function I(R,G,de=!1){if(!(_t(e.coverGrid,...R,"field")>.4||D.some(ce=>Ne(ce,R,!0)<=G*G)))return fe(R,G,!1,de)}function Q(R,G=!1){V.push(R);const{x:de,y:ce,z:H,r:ne}=R,he=G?.58+ne*(.64+.46*le()):.48+ne*(.55+.5*le()),se=G?ne*(.76+.22*le()):ne*(.72+.28*le());J.push([de,ce-.15,H,ne,he,se,le()*6.283,new Be(.72+.24*le(),.75+.22*le(),.7+.22*le()),G?1:0])}const E=[];for(const R of ee){if(R.bridge||R.tunnel||R.ramp||R.motorroad||!(R.width>=2&&R.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(R.roadClass))continue;const G=[];let de=6;for(let ce=1;ce<R.points.length;ce++){const[H,ne]=R.points[ce-1],he=R.points[ce][0]-H,se=R.points[ce][1]-ne,Se=Math.hypot(he,se);if(Se>0&&Se<2e3){for(;de<Se;de+=11){const Ce=de;for(const ye of[-1,1]){const ze=ye*(R.width/2+3.1),ke=[H+(Ce*he-ze*se)/Se,ne+(Ce*se+ze*he)/Se],Ue=Math.hypot(ke[0]-i[0],ke[1]-i[1]);Ue<Kt&&G.push({p:ke,dist:Ue})}}de-=Se}}G.sort((ce,H)=>ce.dist-H.dist||L(ce.p,H.p)),G.forEach((ce,H)=>E.push({...ce,rank:H}))}for(const{p:R}of E.sort((G,de)=>G.rank-de.rank||G.dist-de.dist||L(G.p,de.p))){if(J.length>=(b?16:32))break;if(be(D,R))continue;const G=I(R,1.32+le()*1.15);!G||J.some(([de,,ce])=>Math.hypot(G.x-de,G.z-ce)<8)||Q(G,J.length%4===1)}const O=J.length,F=b?W?920:380:W||A.length?2600:1100;if(_||te||A.length||e.coverGrid?.length||W)for(let R=0;R<F&&J.length<T;R++){const G=R*2.399963,de=16+116*Math.sqrt(le()),ce=i[0]+de*Math.cos(G),H=i[1]+de*Math.sin(G),ne=[ce,H],[he,se]=w(ne),Se=P(he,se)>=.15,Ce=_t(e.coverGrid,ce,H)>=.52||be(A,ne);if(!Ce){if(Se&&!_&&!te){if(C.some(ze=>Ne(ze,ne,!0)<225))continue}else if(!oe(ce,H,Se)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([ze,ke])=>oe(ce+ze,H+ke,Se)).length<(Se?2:3))continue}const ye=I(ne,1.25+2.35*le(),Ce||Se);ye&&Q(ye,le()<(Se||be(U,ne)?.54:.44))}if(!J.length&&!Y.length)return null;const $=new rn,K=new Ko,ae=new Be;$.name="근경 식생·도로변 시설",$.userData.siteBackdrop=!0,$.userData.counts={trees:J.length,roadside:O,poles:X.length,posts:re},$.position.set(a/2,0,r/2),$.scale.x=-1;function ge(R,G,de,ce){const H=new Qt(G,de,ce.length);H.name=R,H.receiveShadow=!0,H.userData.siteBackdrop=H.userData.__noGtao=!0,ce.forEach(([ne,he,se,Se,Ce,ye,ze,ke],Ue)=>{K.position.set(ne,he,se),K.scale.set(Se,Ce,ye),K.rotation.y=ze,K.updateMatrix(),H.setMatrixAt(Ue,K.matrix),H.setColorAt(Ue,ae.set(ke))}),G.morphAttributes.position&&(ce.forEach((ne,he)=>H.setMorphAt(he,{morphTargetInfluences:[ne[8]?1:0]})),H.morphTexture.needsUpdate=!0),$.add(H)}Y.length&&ge("도로변 전주·울타리 기둥",lr(Y),new Lt,Y);let ue;if(J.length){const R=Ms($,null);$.userData.applySeason({season:n});const G=[],de=[J.filter(ce=>!ce[8]),J.filter(ce=>ce[8]===1)];(!de[0].length||!de[1].length)&&(de[0]=J.filter((ce,H)=>H%2===0),de[1]=J.filter((ce,H)=>H%2===1));for(let ce=0;ce<2&&ce<J.length;ce++){const H=de[ce];if(!H.length)continue;const ne=ce===1,he=_o();Vo(he,0,0,ne?.76:.68,ne?47:89,0,!0,0,ne);const se=ne?5:6;for(let ye=0;ye<se;ye++){const ze=ye*2.4+ce,ke=ne?.48-.055*ye:.38+.13*Math.sin(5*ye+ce),Ue=ne?.42+.34*ye:1.04+.23*Math.cos(ye*3+ce),Ve=he.pos.length;Vo(he,0,0,ke,21+ye*3,ze,!0,Ue,ne);for(let Ae=Ve;Ae<he.pos.length;Ae+=3){const Ee=ne?Math.max(0,.84-ke-.08*ye):.97-ke,He=Math.min(1,Math.max(0,(he.pos[Ae+1]-Ue)*1.5))*Ee;he.pos[Ae]+=He*Math.cos(ze),he.pos[Ae+2]+=He*Math.sin(ze)}}let Se=0;for(let ye=1;ye<he.pos.length;ye+=3)Se=Math.max(Se,he.pos[ye]);for(const ye of H)G.push({x:ye[0],z:ye[2],r:ye[3],h:Se*ye[4],evergreen:ne});To($,"근경 수목",he,R);const Ce=$.children.at(-1);$.remove(Ce),ge(Ce.name,Ce.geometry,Ce.material,H)}if(delete $.userData.treeShadows,l?.domElement&&(ue=ys([],G)),ue){if(s){const ce=ue.mesh.geometry;ue.mesh.geometry=Qo(ce,s,!0),ce.dispose()}ue.mesh.name="근경 수목 그림자",ue.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),$.add(ue.mesh)}}return{group:$,dispose(){$.removeFromParent(),ue&&($.remove(ue.mesh),ue.dispose(),ue=null);for(const R of $.children)R.dispose(),R.geometry.dispose(),R.material.dispose();$.clear()}}}const Oo=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],yn=512,bo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Wl=`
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
}`,Ol=`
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
}`,Gl=`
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
}`;function ja(e,t){const s=new Za(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=St,o.magFilter=St,o.wrapS=oa,o.wrapT=oa,o.generateMipmaps=!1;return s}function Hl(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=ja(o,i),r=ja(o,i),f=new pt;f.setAttribute("position",new Ge([-1,-1,0,3,-1,0,-1,3,0],3));const l=new _s(-1,1,1,-1,0,1),n=new Vs,c=new rt(f,null);c.frustumCulled=!1,n.add(c);const u=new io({glslVersion:ro,vertexShader:bo,fragmentShader:Wl,uniforms:{nearMap:{value:t},texel:{value:new Ut(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new io({glslVersion:ro,vertexShader:bo,fragmentShader:Ol,uniforms:{featA:{value:r.textures[0]},featB:{value:r.textures[1]},stepUv:{value:new Ut(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new io({glslVersion:ro,vertexShader:bo,fragmentShader:Gl,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Ut(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(r),e.render(n,l),c.material=d,e.setRenderTarget(a),e.render(n,l),c.material=h,e.setRenderTarget(r),e.render(n,l),h.uniforms.srcA.value=r.textures[0],h.uniforms.srcB.value=r.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,l)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,r.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const ql=`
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
};`;async function Xl(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([ql],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,r)=>{const f=()=>{s?.removeEventListener("abort",l),i.terminate(),URL.revokeObjectURL(o)},l=()=>{f(),r(new DOMException("Aborted","AbortError"))};if(s?.aborted){l();return}s?.addEventListener("abort",l,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function Yl(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const r=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const l=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!l.ok)throw new Error("material");const n=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");r.drawImage(n,0,0),i.set(r.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function Kl(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=Oo.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await Xl(i,yn,e)??await Yl(i,yn,e),r=new Ts(a,yn,yn,Oo.length);return r.wrapS=r.wrapT=Mn,r.generateMipmaps=!0,r.minFilter=Tt,r.magFilter=St,r.anisotropy=t,r.needsUpdate=!0,r}function $l(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:r}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Qe(...o.dir).normalize()}};let l=!1,n=!1,c=null;function u(h){n||!h?.near?.texture||(c?.dispose(),c=Hl(e,h.near.texture),f.scanWeightA.value=c?.weightA??null,f.scanWeightB.value=c?.weightB??null,f.scanWeightsReady.value=c?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await Kl(r,m);if(n||r.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${yn}x${Oo.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){l||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(l=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,c?.dispose(),c=null,f.scanWeightA.value=null,f.scanWeightB.value=null,l&&delete i.dataset.groundDetail}}}const Ua=`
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
`;async function Zl(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([Es(()=>import("./HDRLoader-BgVb8PEj.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:r,height:f,type:l}=new s().parse(i);if(r!==1024||f!==512||a.length!==4*r*f)return null;const n=new an(a,r,f,Ns,l);return n.colorSpace=Ws,n.wrapS=Mn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Tt,n.magFilter=St,n.needsUpdate=!0,new kn({side:Ja,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Be},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Pa(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Jl({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(b=>b.isMesh&&b.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,r=null,f=null,l=null,n=null,c,u=!1;function d(){a++,r&&o.material===f&&(o.material=r),r=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!l){const b=n=new AbortController;c=setTimeout(()=>b.abort(),12e3),l=Zl(b.signal).then(g=>g&&(u||b.signal.aborted)?(g.uniforms.skyHDR.value.dispose(),g.dispose(),null):f=g).catch(()=>null).finally(()=>clearTimeout(c))}return l}async function p(b,g=b){const v=r?.uniforms??o?.material?.uniforms,w=v?.night?.value||(v?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!Pa(b,g))return d(),!1;const M=++a,z=o.material,k=f||await m();if(!k||u||M!==a||i.dataset.aerial!=="active"||o.material!==z||!Pa(b,g))return!1;z!==k&&(r=z);const y=k.uniforms;return y.horizon.value.copy(r.uniforms?.horizon?.value??new Be(12374749)),y.yaw.value=609.5/1024-Math.atan2(b.dir[2],b.dir[0])/(2*Math.PI),y.targetAlt.value=b.alt*Math.PI/180,o.material=k,s?.(),!0}function x(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(c),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=l=n=null)}return{show:p,pause:d,dispose:x}}const Ba=[60,80],Tn=`smoothstep(${Ba[0]}.,${Ba[1]}.,length(blendView))`,yo=new WeakMap;function zs(e){return yo.has(e)||yo.set(e,{value:0}),yo.get(e)}function Ra(e,t=0){zs(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Ql(e,t,s,o,i){const a=new Map;function r(l){const n=t?.__neoTexCache?.near,c=l?.material;if(!n||c?.map!==n||!c.isMeshBasicMaterial||!c.transparent||!l.userData.siteBackdrop||a.has(l))return;const u=c.clone(),d=l.geometry.parameters,h=l.position,m=({position:p})=>new Qe((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,x){c.onBeforeCompile.call(this,p,x),p.uniforms.yardAerialRadius=zs(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Ut(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Tn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=u,a.set(l,()=>{l.material===u&&(l.material=c),u.dispose()})}for(const l of e.children)r(l);const f=l=>r(l.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const l of a.values())l();a.clear()}}const Go=Math.PI/180,ec=2*Math.PI*6378137,tc=Math.atan(Math.sinh(Math.PI))/Go,nc=19,oc=(e,t)=>(e%t+t)%t,Mt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function ac(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function sc(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function Cs(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function ic(e,t){return Cs(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function As(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function Da(e,t,s,o,i){const{x:a,y:r,n:f,step:l}=ac(e,t),n=o/l,c=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(r-n)),h=Math.min(f,Math.ceil(r+n)),m=u-c,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const x=(v,w)=>sc(e,(v-a)*l,(r-w)*l),b=[];for(let v=d;v<h;v++)for(let w=c;w<u;w++){const M={z:t,x:oc(w,f),y:v},z=[x(w,v),x(w+1,v),x(w+1,v+1),x(w,v+1)];b.push(As({tile:M,col:w-c,row:v-d,inner:s,outer:o,corners:z},M,[0,0,1]))}const g={z:t,columns:m,rows:p,metresPerTile:l,west:(c-a)*l,north:(r-d)*l,corners:[x(c,d),x(u,d),x(u,h),x(c,h)]};return{cells:b,bounds:g}}function rc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:r=16,maxTiles:f=74}=e||{},{longitude:l,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![l,n,o,i,a,...s].every(Number.isFinite)||Math.abs(l)>180||Math.abs(n)>tc||!(i>0&&a>i)||![16,17].includes(r)||!Number.isSafeInteger(f)||f<0)return Mt("invalid");const c=n*Go,u=o%360*Go,d=ec*Math.cos(c),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return Mt("extent");const m=Da(h,nc,0,i,f);if(!m)return Mt("budget");const p=m.cells;for(let x=r;x>=16;x--){const b=Da(h,x,i,a,f-p.length);if(!b)continue;const g=b.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:x,near:p,far:g,nearGrid:m.bounds,farGrid:b.bounds,tiles:[...p,...g].map(v=>v.tile)}}return Mt("budget")}function lc(e,t){if(e?.mode!=="aerial")return Mt(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return Mt("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const r=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Mt("missing");if(!Cs(r.tile,f.tile))return Mt("mismatch");const l=ic(r.tile,f.source);if(!l)return Mt("mismatch");i.push(As(r,f.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function cc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function fc({z:e,x:t,y:s}){const o=cc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const $t=({z:e,x:t,y:s})=>[e,s,t].join("/"),Fa=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function eo(e){try{e?.close()}catch{return!1}}async function uc(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await i.blob();if(o.aborted||!(r?.size>=1024))return null;const f=await s(r,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(eo(f),null):f}function dc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function r(n){if(a){eo(n);return}a=!0,clearTimeout(l),s.delete(f),o(n)}function f(){r(null),i.abort()}const l=setTimeout(f,t.timeoutMs);s.add(f),uc(e,t.fetchImpl,t.decode,i.signal).then(r,()=>r(null))})}function hc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let r=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return r?null:s.image},release(){r||(r=!0,--s.users===0&&(eo(s.image),s.image=null))}}}function pc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},r=new Set;let f=0;function l(){for(;f<i&&r.size;){const d=r.values().next().value;r.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function x(){r.delete(b),m(null)}function b(){h.delete(x),f++,d().then(m,p).finally(()=>{f--,l()})}r.add(b),h.add(x),l()})}async function c(d,{signal:h}={}){const m=Array.from(d,fc),p=new Set,x=new Map,b=()=>{for(const M of p)M();p.clear()};function g(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function v(M,z){if(!e||!t||h?.aborted)return null;let k;try{k=e({...M,path:$t(M)})}catch{return null}if(!k)return null;for(let y=0;y<z&&!h?.aborted;y++){const S=await dc(k,a,p);if(S)return{image:S,users:0}}return null}async function w(M,z){const k=[];for(const C of M){const j=$t(C);x.has(j)||(x.set(j,null),k.push(C))}let y=0;async function S(){for(;y<k.length&&!h?.aborted;){const C=k[y++],j=await n(()=>v(C,z),p);x.set($t(C),j)}}await Promise.all(Array.from({length:Math.min(i,k.length)},S)),g()}g(),h?.addEventListener("abort",b,{once:!0});try{await w(m,3);const M=m.filter(k=>k.z>0&&!x.get($t(k)));M.length&&await w(M.map(Fa),1),g();const z=m.map(k=>{const y=x.get($t(k))||!k.z?k:Fa(k),S=x.get($t(y));return S?hc(k,y,S):null});return{tiles:z,release(){for(const k of z)k?.release()}}}finally{h?.removeEventListener("abort",b);for(const M of x.values())M&&!M.users&&eo(M.image);x.clear()}}async function u(d,h){return(await c([d],h)).tiles[0]}return{loadTile:u,loadTiles:c}}const mc=pc({urlFor:({path:e})=>hi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Zt=256;function Un(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function gc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function vc(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,r=1+4*o;for(let f=1;f<s-1;f++)for(let l=1;l<t-1;l++){const n=f*a+l*4;for(let c=0;c<3;c++){const u=n+c;e[u]=r*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Ia(e,t,s,o,[i,a],r,f=!1){const l=document.createElement("canvas");l.width=e.columns*Zt,l.height=e.rows*Zt;try{const n=l.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:x,sx:b,sy:g,sw:v,sh:w}=s[o+h];n.drawImage(x,b,g,v,w,m*Zt,p*Zt,Zt,Zt)}if(f){const h=n.getImageData(0,0,l.width,l.height);vc(h.data,l.width,l.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const c=new $n(l);r.push(c),c.colorSpace=Zn,c.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:c,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw l.width=l.height=0,n}}async function xc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(Un(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=rc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:f}=gc(o);let l,n=!1;try{l=await mc.loadTiles(i.tiles,{signal:o}),Un(o);const c=lc(i,l);if(c.mode!=="aerial")return null;const u=Ia(c.nearGrid,c.near,l.tiles,0,a,r,!0),d=Ia(c.farGrid,c.far,l.tiles,c.near.length,a,r);return Un(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(c){if(Un(o),c?.name==="AbortError")throw c;return null}finally{l?.release(),n||f()}}const Ea=3;function bc({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Ea,outer:e+Ea,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function yc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function wc(e,{near:t,far:s}){const o=i=>new aa(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Ut(e.x,e.z)},blendGrid:{value:new aa(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Ut(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Pn(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Mc(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,r){if(e.onBeforeCompile.call(this,a,r),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Pn(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?Ua:""}
   `+Pn(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Tn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Pn(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Tn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?Ua:""}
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
  `+Pn(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Tn};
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
  `)},o}function kc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const r=bc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=yc(o,r),l=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Qe(.49,.72,.49)}}:null,n={...wc(r,f),...l,...i?.uniforms},c=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:x,mat:b}of c)p.material===b&&(p===e&&(x.map=b.map),p.material=x),b.dispose()}}function m(p,x){const{material:b}=p;if(Array.isArray(b)||p.isInstancedMesh)throw Error("unsupported surface");const g=Mc(b,x,n);c.push({mesh:p,material:b,mat:g})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const x=p.geometry.attributes;if(x.roadInfo)m(p,"road");else if(x.parking)m(p,"parking");else{if(x.edge)return;x.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,x,b,...g){u?.call(this,p,x,b,...g),i.consider(b)}),{restore:h}}catch(p){throw h(),p}}function Sc(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let c=0;;c++){const u=o.getError();if(u===o.NO_ERROR)break;if(c>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new Za(2,2),a=e.getRenderTarget(),r=e.debug,f=r.onShaderError,l=r.checkShaderErrors;let n=!0;try{return r.onShaderError=()=>{n=!1},r.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=l,r.onShaderError=f,i.dispose()}}function Bn(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function zc(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Rn=new WeakMap;function Cc(e,t,s){let o=Rn.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),f=xc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));o={key:t,controller:a,pending:f},Rn.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||Rn.get(e)!==o||(Rn.delete(e),o.controller.abort())}}}function Ac({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},r,f){const l=o.domElement;let n,c,u,d,h,m=0;function p(w){!l?.dataset||l.dataset.aerial===w||(l.dataset.aerial=w,l.dispatchEvent(new Event("neo-aerial")))}function x(){h?.dispose(),h=null,n?.release(),n=null}function b(){++m,Ra(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function g(){b(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const w=n;n=null,w&&queueMicrotask(w.release)}function v(w,M,z){const{pin:k,offset:y=[0,0],bearing:S=180,data:C}=w;if(!M||!C||!k||w.regional||!fa(globalThis.location)){g();return}if(u===w){p("fallback");return}u=null;const j=[k.latitude,k.longitude,...y].join("/"),U=++m;j!==n?.key&&(x(),n=Cc(l,j,{pin:k,offset:y,bearing:S})),p("loading"),n.pending.then(A=>{if(U===m){try{if(!A||!fa(globalThis.location)){u=w,x(),p("fallback");return}const D=o.capabilities.getMaxAnisotropy?.()||1;for(const q of[A.near?.texture,A.far?.texture])q&&q.anisotropy!==D&&(q.anisotropy=D,q.needsUpdate=!0);const P={w:i,d:a,bearing:S,offset:y,radius:zc(C)},W=!w.day||w.day==="now"?Bn(S):w.sun;h?h.updateAtlas?.(A):h=$l(o,A,f,W?.dir?W:Bn(S)),W?.dir&&h.uniforms.scanLight.value.set(...W.dir).normalize(),c={layer:kc({ground:r,group:M.group,options:P,atlas:A,detail:h,verify:()=>Sc(o,e,s)}),layout:M};try{const q=Il({...w,w:i,d:a,level:M.level,atlas:A,renderer:o,sun:W});q&&(q.group.name="site-horizon-belt",e.add(q.group),c.horizon=q)}catch{c.horizon=null}try{c.nature=Nl({...w,w:i,d:a,level:M.level,atlas:A,renderer:o,sun:W,layout:M}),c.nature&&e.add(c.nature.group)}catch{c.nature?.dispose(),c.nature=null}M.setAerial(!0,A),Ra(e,P.radius),(!w.day||w.day==="now")&&z(Bn(S)),p("active"),d??=Jl({skyScene:t,renderer:o,wake:f}),d.show(Bn(S),w).catch(()=>d?.pause())}catch{const D=!!c;g(),u=w,D&&z(w.sun),p("fallback")}f()}})}return{pause:b,show:v,dispose:g}}const wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},La={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function jc(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const r=await a.blob();if(o.aborted)return;const f=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const l=new qs(f);l.flipY=!1,l.colorSpace=Zn,l.wrapS=Mn,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const wo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Uc(e){return()=>(e=e*16807%2147483647)/2147483647}function Pc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new an(t,128,128,$a);return s.wrapS=s.wrapT=Mn,s.generateMipmaps=!0,s.magFilter=St,s.minFilter=Tt,s.needsUpdate=!0,s}const js=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Bc({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:r,horizon:f,lightDir:l,join:n}){return new kn({side:Ja,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:l},sky:{value:s?new Be(529970):new Be(o.sky).lerp(r.value,e.clouds*.83)},autumn:{value:o===wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${js}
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
      }`})}function Rc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=Gs,a.blendSrcAlpha=Hs,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,f){i.onBeforeCompile.call(this,r,f),r.uniforms.siteJoin=t,r.uniforms.siteGrain=s,r.uniforms.siteSnow={value:o},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Dc({w:e,d:t,h:s,size:o,weather:i,night:a,grain:r,haze:f,time:l}){const n=new rt(new nn(o*14,o*14),new kn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:f,time:l,height:{value:s},size:{value:o},halfSize:{value:new Ut(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${js}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Fc({size:e,w:t,d:s,h:o,weather:i,random:a,time:r,renderer:f,night:l}){const n=i==="snow",c=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*c*3);for(let x=0;x<u;x++){const b=x*c*3;d[b]=a()-.5,d[b+1]=a(),d[b+2]=a()-.5,n||d.copyWithin(b+3,b,b+3)}const h=new pt;h.setAttribute("position",new sn(d,3));const m=new kn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:n},night:{value:l},size:{value:e},room:{value:new Qe(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new Xs(h,m):new Ys(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function Ic(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),l=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let c=-2;c<=2;c++)n*n+c*c>2||t.set([l,l,l,255],((f+n)*96+r+c)*4)}const s=new an(t,96,96);return s.generateMipmaps=!0,s.magFilter=St,s.minFilter=Tt,s.needsUpdate=!0,s}function Ec({group:e,w:t,d:s,size:o,season:i,random:a,weather:r},f,l){const n=Qa.clamp(o*.5,10,19)+6.5,c=i===wn.winter;for(const u of[-1,0,1]){const d=new rn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new Qt(new Uo(.64,1,1,6),new Lt({color:6508610}),m*9),x=new Qt(new Uo(1,1,.085,16),new Lt({color:r==="snow"?14213869:6577746}),m),b=new Qt(new nn,new Lt({map:l,alphaTest:.43,side:Nt}),m*99),g=new Qt(new nn(5,5),new kn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);g.renderOrder=2,d.add(p,x,b,g);const v=new Ko,w=new Qe(0,1,0),M=new Be,z=(k,y,S,C)=>{const j=S.clone().sub(y);v.position.lerpVectors(y,S,.5),v.scale.set(C,j.length(),C),v.quaternion.setFromUnitVectors(w,j.normalize()),v.updateMatrix(),p.setMatrixAt(k,v.matrix)};for(let k=0;k<m;k++){const y=h*((k+.38+a()*.24)/m-.5),S=a()*3.1,C=3.9+a()*2.7,j=new Qe(y,0,S),U=i.leaves[(k+u+1)%i.leaves.length];v.position.set(y,.043,S),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),x.setMatrixAt(k,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),g.setMatrixAt(k,v.matrix),z(9*k,j,new Qe(y,C*.93,S),C*.018);for(let A=0;A<9;A++){const D=A*2.4+y,P=.45+A*.062,W=C*(c?(1-P)*.29:(1-P)*.41),T=new Qe(y+W*Math.cos(D),C*P,S+W*Math.sin(D));A<8&&z(9*k+A+1,new Qe(y,C*(P-.21),S),T,C*.006);for(let q=0;q<11;q++){v.position.copy(T),v.position.x+=(a()-.5)*1.5,v.position.z+=(a()-.5)*1.5,v.position.y+=a()*.55,v.rotation.set((a()-.5)*2,q*1.76,a()-.5);const V=C*(.19+a()*.13)*(c?1.3-P*.84:1);v.scale.set(V,V*(c?.75:1),1),v.updateMatrix();const X=k*99+A*11+q;b.setMatrixAt(X,v.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+P*.31),r==="snow"&&M.lerp(new Be(15134450),q%3===0?.47:.12),b.setColorAt(X,M)}}}}}function Lc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:r,sun:f,sunRoof:l}){const n=e.userData.__neoBounds?.topH||r||4,c=Math.max(i,a,n,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),d=e.children.find(k=>k.userData.reviewGround),h=d?.material,m=e.children.find(k=>k.material?.isShadowMaterial)?.material,p={value:0};let x=null,b=0,g=null;function v(){g?.dispose(),g=null}function w(){if(!x)return;const{group:k,sky:y,original:S,lights:C,grain:j,foliage:U}=x;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),h&&h.color.copy(S.ground),m&&(m.opacity=S.shadow),o&&(o.toneMappingExposure=S.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:A,color:D,intensity:P}of C)A.color.copy(D),A.intensity=P;k.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),y?.dispose(),j.value.dispose(),U?.dispose(),x=null}function M(k){if(!x)return!1;const{animated:y,original:S,sky:C,sides:j}=x,U=g?.texture,A=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||S.sky.map,C.uniforms.withPhoto.value=!!S.sky.map,C.uniforms.strip.value=!!U),s){const D=s.position,P=D.x-i/2,W=D.z-a/2,T=Math.hypot(P,D.y-n*.4,W);if(S.resetPaving&&!x.mapped&&(x.join.value=Math.min(.087,Math.abs(D.y)/(c*5.75))),o&&x.darkMap){const q=Qa.smoothstep(T/c,3,13);o.toneMappingExposure=S.exposure*(.235+.067*q)}e.fog.near=Math.max(c*.06,T-c*.89),e.fog.far=e.fog.near+x.range*Math.max(c,x.minSpan);for(const{line:q,side:V}of j)q.visible=D.y>n+9||(V?V*P:W)<Math.hypot(P,W)*.25}if(y){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(D-b)/1e3)),b=D}return y||!!A}function z(k){if(w(),!k){g&&queueMicrotask(()=>{x||v()});return}const{weather:y="clear",night:S=!1,mapped:C=!1}=k,j=Object.hasOwn(wo,y)?wo[y]:wo.clear,U=Object.hasOwn(wn,k.season)?wn[k.season]:wn.summer,A=Uc(32873),D=(y==="rain"||y==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,P={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},W=[f,l].filter(Boolean).map(ee=>({light:ee,color:ee.color.clone(),intensity:ee.intensity})),T=f?f.position.clone().sub(f.target.position).normalize():new Qe(.5,.8,-.3).normalize(),q=new rn,V=[];q.name="site-atmosphere";const X={value:Pc(A)},Y={value:new Be(os(y,S))},J=Y.value.clone();if(!C&&y!=="fog"){const ee=S?y==="snow"?6385798:2635592:y==="rain"?5002847:y==="snow"?14017002:9145999;J.lerp(new Be(ee),.89)}const ie={value:0};!C&&y!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(P.resetPaving=Rc(d,ie,X,y==="snow"));const fe={size:c,w:i,d:a,h:n,season:U,profile:j,weather:y,night:S,mapped:C,group:q,renderer:o,random:A,time:p,grain:X,haze:Y,horizon:J,lightDir:T,join:ie},re=u?Bc(fe):null,Me=re&&!S&&!C&&y!=="fog"&&y!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(La,k.season)?La[k.season]:null;(g?.url||null)!==Me&&(v(),Me&&(g=jc(Me,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const ve=C||Me?null:Ic(A),L=k.data?.distantBuildings?.length?y==="clear"?91:104:42;x={original:P,group:q,sky:re,mapped:C,darkMap:S&&C,grain:X,foliage:ve,lights:W,sides:V,join:ie,range:j.range,animated:D,minSpan:y==="fog"?10:C?L:17},u&&(u.material=re),e.fog=new Os(J,0,c*j.range),o&&(o.toneMappingExposure=P.exposure*(S?.205:y==="rain"?.73:1)),x.relight=()=>{f&&T.copy(f.position).sub(f.target.position).normalize();for(const{light:ee}of W)ee.intensity*=S?.52:j.sunlight,ee.color.lerp(new Be(S?9418736:U.sun),S?1:.55)},x.relight(),h&&d.material.color.multiply(new Be(S?11780828:y==="rain"?7702166:y==="cloudy"?14936303:16777215)),m&&(m.opacity*=S?.44:j.sunlight),ve&&Ec(fe,V,ve);const me=[];if(S){const ee=Math.max(9,Math.min(35,c*.86)),_=new sa(16766639,ee*ee*3.42,ee*3.6,2);_.position.set(i*.72,n*1.45,-ee);const te=new sa(9812976,ee*ee*1.9,ee*3.6,2);te.position.set(-ee*1.1,n*1.55,a*.91),C&&(_.position.set(i*.76+ee*.25,n*1.6,-ee*.8),te.position.set(-ee*.76,n*1.68,a+ee*.63),_.intensity*=1.58,te.intensity*=2.12),me.push(_,te),q.add(_,te)}C&&(P.resetPaving=Ql(e,o,y,S,me)),(y==="rain"||y==="snow")&&q.add(Dc(fe)),(y==="rain"||y==="snow")&&q.add(Fc(fe)),q.traverse(ee=>{ee.userData.siteBackdrop=!0,ee.userData.__noGtao=!0}),e.add(q),b=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>x?.relight(),get grain(){return x?.grain.value},dispose(){w(),v()}}}function _c(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),r=e[i],f=r[0]-a[0],l=r[1]-a[1],n=Math.hypot(f,l);if(n<3)continue;const c=-l/n,u=f/n,d=(a[0]+r[0])/2,h=(a[1]+r[1])/2,m=p=>{p<s&&(s=p,o={a,b:r,i,x:d,z:h,nx:c,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,x,b,g,v]of t){if(Math.abs(d-p)>80+Math.abs(b)||Math.abs(h-x)>80+Math.abs(g))continue;const w=Math.min(1,Math.max(0,((d-p)*b+(h-x)*g)*v)),M=p+w*b-d,z=x+w*g-h,k=Math.hypot(M,z),y=(c*M+u*z)/k;k<70&&y>.45&&m(k+14*(1-y)-Math.min(20,n)*.28)}}return o}function Vc(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[r,f]=i[a-1],l=i[a][0]-r,n=i[a][1]-f,c=l*l+n*n;if(c>.01&&s.push([r,f,l,n,1/c]),s.length>=1200)return s}}return s}const Je=[255,255,255],Dn=[32,34,39],_a=[102,46,145],Tc=[155,203,58],Ft=[11,66,130],wt=[255,194,23],Nc=[0,109,86],Mo=[203,39,47],Wc=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Je,_a,1.05,[[0,.16,_a],[.84,.16,Tc]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Je,1.02,[[0,.1,Ft],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Je,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Nc],[.67,.26,Mo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Dn,wt,1,[[.89,.11,wt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,wt,Ft,1.08,[[0,.15,Ft],[.85,.15,Ft]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Mo,Je,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,wt,Je,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Ft,Je,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Dn,wt,1,[[.86,.14,wt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Je,1,[[.88,.12,Mo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Dn,wt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Dn,Je,1.08,[[.93,.07,wt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Je,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Je,1.12,[[0,.12,wt]],"left"],["bank",/^신한은행/,[18,75,173],Je,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Je,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Je,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Je,Ft,1,[[0,.085,Ft]],"center"]],Va=e=>"rgb("+e.join(",")+")";function Oc(e,t){for(const[s,o,i,a,r,f,l]of Wc){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const c=e.slice(n[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:n[0],branch:c,board:i,letter:a,height:r,stripes:f,layout:l}}}function Gc(e,t,s,o){const{title:i,branch:a,board:r,letter:f,stripes:l,layout:n}=t,c=(p,x,b,g,v)=>{e.fillStyle=Va(p),e.fillRect(x,b,g,v)};c(r,0,0,s,o);for(const[p,x,b]of l)c(b,0,o*p,s,o*x);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&c(Je,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Va(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function Ta(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Hc({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:r=0,owner:f,shops:l,project:n},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of l){const{name:p,kind:x,floor:b=1}=m;if(!Number.isInteger(b)||b<1||b>a||typeof p!="string"||!p.trim())continue;h.has(b)||h.set(b,new Map);let g=1/0;if(n&&m.point?.every(Number.isFinite)){const[v,w]=n(m.point);g=(v-e[0])*o-(w-e[1])*s}h.get(b).set(p,{name:p,kind:x,along:g})}for(const[m,p]of h){const x=m>1,b=.86*u/p.size;let g=0;const v=[...p.values()];n&&v.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of v){const z=x?null:Oc(w,M),k=x?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),y=r+(x?(m-.46)*d:Math.min(d-.19-k/2,.81*d)),S=.07+.86*(g+++.5)/p.size;c.push({profile:z,owner:f,name:w,kind:M,glass:x,nx:s,nz:o,y,h:k,w:b*.96,x:e[0]+(t[0]-e[0])*S+s*.065,z:e[1]+(t[1]-e[1])*S+o*.065})}}}function qc(e,{profile:t,name:s,kind:o,glass:i,w:a,h:r},f,l,n,c){if(e.save(),e.translate(f,l),e.scale(n/a,c/r),t){Gc(e,t,a,r),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*r?r:0;i||(e.fillStyle=Ta(o),e.fillRect(0,0,a,r),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*r),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,r),e.font="bold "+.75*r+"px sans-serif",e.fillStyle=Ta(o),e.fillText("약",u/2,r/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*r+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=r*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,r/2,d)),e.fillText(s,h,r/2,d),e.restore()}const Fn=()=>{};function Xc(e,t){if(!globalThis.document||!t?.length)return Fn;const s=[];for(const v of t)v.shops?.length&&Hc(v,s);if(!s.length)return Fn;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),r=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Fn;o.width=i*r,o.height=a*f;const l=o.getContext("2d");if(!l)return Fn;l.textAlign="center",l.textBaseline="middle";const n=[],c=[],u=[];s.forEach((v,w)=>{const{x:M,y:z,z:k,nx:y,nz:S,w:C,h:j}=v,U=w%i*r+3,A=Math.floor(w/i)*f+3;qc(l,v,U,A,r-6,f-6);for(const[P,W]of[[0,0],[1,0],[1,1],[0,1]]){const T=(P-.5)*C;n.push(M+S*T,z+(W-.5)*j,k-y*T),c.push((U+(e.scale.x<0?1-P:P)*(r-6))/o.width,1-(A+(1-W)*(f-6))/o.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const d=new pt;d.setAttribute("position",new Ge(n,3)),d.setAttribute("uv",new Ge(c,2)),d.setIndex(u);const h=new $n(o);h.colorSpace=Zn,h.anisotropy=4;const m=new Xo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new rt(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let x=!1;function b(){if(x)return;let v=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),v),v+=6);w.needsUpdate=!0,d.setDrawRange(0,v),p.visible=v>0}b();function g(){x||(x=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return g.sync=b,g}function Yc(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(l,n)=>Math.hypot(l[0]-n[0],l[1]-n[1]),i=e.map((l,n)=>o(l,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let l=0;l<4;l++){const[n,c]=e[l],u=e[(l+1)%4],d=e[(l+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-c)*(d[1]-c))>.08*i[l]*i[(l+3)%4])return null}const a=i[0]<i[1]?0:1,r=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(r,s*(t>=9?.3:.28),i[a]*f)}}function Na(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[i],[l,n]=e[a];f>s!=n>s&&t<(l-r)*(s-f)/(n-f)+r&&(o=!o)}return o}function Kc({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,r=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),a=Math.min(a,M),r=Math.max(r,M);let f=0,l=0,n=0,c=0,u=0,d=0,h=0,m=0,p=0,x=0,b=0,g=0,v;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,k=a+(r-a)*M/8;if(!Na(e,z,k)||t.some(A=>Na(A,z,k)))continue;u++;const y=w>=3&&w<=5&&M>=3&&M<=5;y&&d++;const S=s(z,k);if(!S)continue;const[C,j,U]=S;if(!(Math.max(C,j,U)<38)){if(j>C*1.2&&j>U*1.2){y&&h++,m++,p+=C,x+=j,b+=U,g+=C*C+j*j+U*U,ArrayBuffer.isView(S)&&(v??=new Map,v.has(S.buffer)||v.set(S.buffer,new Set),v.get(S.buffer).add(S.byteOffset));continue}l+=C,n+=j,c+=U,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!v||[...v.values()].some(w=>w.size>=12))){const w=p/m,M=x/m,z=b/m;if(g/m-w*w-M*M-z*z<=432)return new Be().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Be().setRGB(l/(255*f),n/(255*f),c/(255*f),"srgb")}function Wa(e){if(!e)return null;try{return $c(e)}catch{return null}}function $c({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const r=a.getContext("2d",{willReadFrequently:!0});r.drawImage(e.image,0,0,512,512);const f=r.getImageData(0,0,512,512).data;return a.width=a.height=0,(l,n)=>{const c=Math.floor((l-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function Zc(e,t){let s;if(t){const o=Wa(t.near),i=Wa(t.far);(o||i)&&(s=(a,r)=>o?.(a,r)??i?.(a,r))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:r,end:f,original:l}=a.roof,n=s&&Kc(r,s),c=n?l.clone().lerp(n,.87):l;for(let u=a.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function Jc(e,t,s,o,i,a,r){const f=i-s,l=r-o;let[n,c]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-c,p=f*m-l*h;if(Math.abs(p)>1e-8){const x=((n-s)*m-(c-o)*h)/p;if(x>0&&x<1&&1.2+x*(a-1.2)<t+.25){const b=((n-s)*l-(c-o)*f)/p;if(b>=0&&b<=1)return!0}}n=u,c=d}return!1}function Oa({mesh:e,parts:t},s,o,i,a,r){let f=!1,l=0;for(const d of t){const h=r||!s.some(([m,p])=>d.rings.some(x=>Jc(x,d.H,m,p,o,i,a)));h&&l++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=l>0,!l)return!0;const n=e.geometry;if(l===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new sn(h,1).setUsage(Ks))}const c=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)c.array[u++]=h;return c.needsUpdate=!0,n.setDrawRange(0,u),!0}const Ga=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Qc(e){const t=new Map,s=[];function o(i,a,r){const f=i,l=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),c=a==="raemian2021"?384:128;n.width=l?c:512,n.height=l?512:c;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new $n(n);h.colorSpace=Zn,h.anisotropy=4;const m=new Xo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Ga.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const x=a==="ipark2021"?500/p.naturalWidth:1.14,b=p.naturalWidth*x,g=p.naturalHeight*x;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-b/2,-g/2,b,g),l){const v=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>v,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=Ga.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,r,f,l,n,c,u,d){if(!globalThis.document||!r)return;const h=Math.hypot(n,c);if(Xn(h)<6)return;const m=d?.mark,p=o(r,m,d?.inverse);if(!p)return;const x=m==="ipark2021"?4:m==="raemian2021"?.75:.25,b=.5+(d?.stripe??.24)*.5,g=u*(d?.signHeight??.78),v=Math.min(h*(2-2*b-.09),x===4?2.3:m?7.6:9.6,(u-g-.55)*2/x);if(v<=0)return;const w=new rt(new nn(v,v*x),p);w.name="단지 외벽 · "+r,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*b-c*.07/h,g+(a.base||0),l+c*b+n*.07/h),w.rotation.y=-Math.atan2(c,n),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:r}of s)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const ef=900,In=.72,Ha=12;function tf(e){const t=e.length,s=e.map(([f,l],n)=>{const[c,u]=e[(n+1)%t],d=Math.hypot(c-f,u-l);return{x:f,z:l,l:d,dx:(c-f)/d,dz:(u-l)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const l=s.at(f-1),n=s[f],c=1+l.dx*n.dx+l.dz*n.dz;if(c<.22)return null;const u=(l.dz+n.dz)/c,d=-(l.dx+n.dx)/c;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===l||h===n)continue;const m=n.x-h.x,p=n.z-h.z,x=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-x*h.dx,p-x*h.dz))}}const r=Math.min(.26,.41*o/i);return r>=.075?{edges:s,inner:a.map(([f,l],n)=>[s[n].x+r*f,s[n].z+r*l])}:null}function nf(e){const t=e.reduce((r,f)=>r+f.x,0)/e.length,s=e.reduce((r,f)=>r+f.z,0)/e.length;let o=null,i=-1/0;function a(r,f){let l=!1,n=1/0;for(const u of e){const d=r-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(l=!l)}const c=Math.min(n,6)-.06*Math.hypot(r-t,f-s);l&&n>4.16&&c>i+1e-6&&(i=c,o=[r,f])}a(t,s);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return o}function of({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:r,budget:f}){const l=e.length,n=2*l;if(l>36||n>f)return null;const c=tf(e);if(!c)return null;const{inner:u,edges:d}=c,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([y,S])=>{const C=y-e[0][0],j=S-e[0][1];return[y,t+In,S,(C*s+j*o)/4,(-C*o+j*s)/4,-1]},x=([y,S],C)=>[y,t+C,S];for(let y=0,S=l-1;y<l;S=y++)r(p(e[S]),p(e[y]),p(u[y]),p(u[S]),m),r(x(u[y],0),x(u[S],0),x(u[S],In),x(u[y],In),h);const b={rise:In,quads:n};if(t<24||f-n<Ha)return b;const g=nf(d);if(!g)return b;const v=(y,S,C,j=!1)=>[g[0]+y*s-S*o,t+C,g[1]+y*o+S*s,y/3,S/3,j?-1:0],w=(y,S,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,U])=>v(j*(2.45+S),U*(1.65+S),y,C)),M=w(.035,0),z=w(1.93,0),k=w(2.12,.09);r(...w(.035,.29),h);for(let y=0,S=3;y<4;S=y++)r(M[S],M[y],z[y],z[S],i),r(z[S],z[y],k[y],k[S],h);r(...w(2.12,.09,!0),m);for(const y of[-1.68,1.68])r(v(-1.5,y,.93),v(-.1,y,.93),v(-.1,y,1.52),v(-1.5,y,1.52),h);return b.quads+=Ha,b}const Us=new Set(["trunk","primary","secondary","tertiary"]),af=new Set(["minor","residential","unclassified","service"]),sf=new Set(["minor","residential","unclassified"]),rf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),lf=new Set(["school","university","college","kindergarten","civic","government","public"]),cf=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,to=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),kt=e=>!!e&&e!=="no"&&e!=="0",no=e=>kt(e.bridge)||kt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function ff(e){const t=Us.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!kt(e.motorroad);return(t||af.has(e.roadClass))&&!kt(e.ramp)&&!kt(e.motorroad)&&!no(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function qa(e){return!e?.roadClass||kt(e.ramp)||kt(e.motorroad)||no(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Us.has(e.roadClass)&&!sf.has(e.roadClass)?!1:xs(e).centerline}function uf(e){return rf.has(e?.roadClass)&&!kt(e.ramp)&&!kt(e.motorroad)&&!no(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function df(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||no(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(to))return;const o=s.map(t),[i,a]=o[0],[r,f]=o.at(-1),l=Math.hypot(r-i,f-a);if(!Number.isFinite(l)||l<2||l>74)return;const n=(r-i)/l,c=(f-a)/l;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*c;if(m<u-.06||Math.abs((d-i)*c-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:c,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Ho(e,t,s=ff){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(to))continue;const a=i.points.map(t),r=i.width/2,f=gs(a,r+.45),l=[];let n=0;for(let c=1;c<a.length;c++){const[u,d]=a[c-1],[h,m]=a[c],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const x=(h-u)/p,b=(m-d)/p,g={x:u,z:d,dx:x,dz:b,len:p,start:n,r,line:i,edges:l,p:f[c-1],q:f[c]};l.push(g),o.push(g),n+=p}}return o}function hf(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,r=e.z-o.z,f=(r*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const l=(r*o.dx-a*o.dz)/i,n=l*Math.abs(i),c=(e.length-l)*Math.abs(i);if(Math.min(n,c)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:c)-.12),m=Math.min(d,(i>0?c:n)-.12);m-h<2||s.push({e:o,at:u,s:l,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function Ps(e,{e:t,at:s,lo:o,hi:i,skew:a},r,f,l){const n=Math.min(e.half,t.r*.88),c=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,x=-1/0;for(let b=0;b<u;b++){const g=o+b*d+h,v=o+(b+1)*d-h,w=s+(g+v)*a*.5,M=e.kind===1?(v-g)*a*.5:0;for(const[z,k]of c){const y=w+z,S=w+k,C=y-Math.abs(M),j=S+Math.abs(M);if(p=Math.min(p,C),x=Math.max(x,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=j)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=l)return;const A=(P,W)=>{const T=Math.min(1,Math.max(0,(P-U.start)/U.len)),q=(U.p?.[0]??U.dz)*(1-T)+(U.q?.[0]??U.dz)*T,V=(U.p?.[1]??-U.dx)*(1-T)+(U.q?.[1]??-U.dx)*T;return[U.x+U.dx*U.len*T+W*q,.132,U.z+U.dz*U.len*T+W*V]},D=[A(y+M,v),A(y-M,g),A(S-M,g),A(S+M,v)];if(![0,2].some(P=>D.every(W=>W[P]>(P===0?r:f)/2+.35)||D.every(W=>W[P]<-(P===0?r:f)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:p,end:x}:null}function ko(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function Xa(e,t){if(!Array.isArray(e)||e.length<3||!e.every(to))return null;let s=0,o=0;for(const i of e){const[a,r]=t(i);s+=a,o+=r}return[s/e.length,o/e.length]}function pf(e,t,s,o,i,a,r,f,l){const n=Ho(e,t,qa);if(!n.length||r.length>=f)return;const c=Ho(e,t,uf),u=new Map;for(const g of n)u.has(g.line)||u.set(g.line,{line:g.line,edges:g.edges,total:g.edges.at(-1).start+g.edges.at(-1).len});const d=[...u.values()];function h(g,v,w){if(r.length>=f||v<2.4||v>g.total-2.4)return!1;const M=i.get(g.line)||[];if(M.some(([Y,J])=>v>Y-w&&v<J+w))return!1;const z=g.edges.find(Y=>v>=Y.start&&v<=Y.start+Y.len);if(!z||z.r<2.75)return!1;const k=v-z.start,y=z.x+z.dx*k,S=z.z+z.dz*k;if(l.some(Y=>{const J=Math.hypot(Y[0]-y,Y[1]-S),ie=Y.length>=4?Math.abs(Y[2]*z.dx+Y[3]*z.dz)>.7:!0;return J<(ie?10.5:4.8)}))return!1;const C=-z.dz,j=z.dx,U=z.r+1.2,A=y-C*U,D=S-j*U,P=y+C*U,W=S+j*U;if(Nn([A,D],[P,W],s/2+.45,o/2+.45))return!1;for(const Y of c){if(Y.line===g.line)continue;const J=(Y.r+1.05)**2;if(ko(Y,y,S)<J||ko(Y,y-C*(z.r*.7),S-j*(z.r*.7))<J||ko(Y,y+C*(z.r*.7),S+j*(z.r*.7))<J)return!1}const T={x:A,z:D,dx:C,dz:j,length:U*2,kind:2,half:1.65},q=z.r-.42;if(q*2<2)return!1;const V={e:z,at:v,s:U,lo:-q,hi:q,skew:0},X=Ps(T,V,s,o,f-r.length);return!X||M.some(([Y,J])=>Y<X.end+.1&&J>X.start-.1)?!1:(M.push([X.start-.1,X.end+.1]),i.set(g.line,M),l.push([y,S,z.dx,z.dz]),a&&is(a,T,V),r.push(...X.pieces),!0)}function m(g,v,w){let M=1/0,z=0;for(const k of g.edges){const y=Math.max(0,Math.min(k.len,(v-k.x)*k.dx+(w-k.z)*k.dz)),S=(k.x+k.dx*y-v)**2+(k.z+k.dz*y-w)**2;S<M&&(M=S,z=k.start+y)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const g of[...e.buildings||[],...e.extra||[]]){if(!lf.has(g?.building))continue;const v=Xa(g.points,t);v&&p.push(v)}for(const g of e.places||[])to(g?.point)&&(g.kind==="civic"||cf.test(String(g.name||"")))&&p.push(t(g.point));p.sort((g,v)=>g[0]*g[0]+g[1]*g[1]-v[0]*v[0]-v[1]*v[1]);for(const[g,v]of p){if(r.length>=f)break;let w=null,M=null;for(const z of d){const k=m(z,g,v);k.dist<=48&&(!M||k.dist<M.dist)&&(w=z,M=k)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const x=[];for(const g of d)for(const v of g.edges)for(const w of c){if(w.line===g.line||!qa(w.line))continue;const M=v.dx*w.dz-v.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const k=w.x-v.x,y=w.z-v.z,S=(k*w.dz-y*w.dx)/M,C=(k*v.dz-y*v.dx)/M;if(S<-w.r*.85||S>v.len+w.r*.85||C<-v.r*.85||C>w.len+v.r*.85)continue;const j=v.start+Math.max(0,Math.min(v.len,S)),U=v.x+v.dx*Math.max(0,Math.min(v.len,S)),A=v.z+v.dz*Math.max(0,Math.min(v.len,S));if(x.some(T=>T.chain===g&&Math.abs(T.at-j)<22))continue;const D=Math.abs(v.dx*w.dx+v.dz*w.dz),P=(w.r+v.r*D)/z+3.4,W=v.r>=4.25&&w.r>=3.75&&j>P+8&&g.total-j>P+8&&C>v.r+8&&w.len-C>v.r+8;x.push({chain:g,at:j,ix:U,iz:A,setback:P,fourWay:W,d2:U*U+A*A})}x.sort((g,v)=>g.d2-v.d2);for(const g of x){if(r.length>=f)break;const v=[g.at-g.setback,g.at+g.setback].map(M=>{const z=g.chain.edges.find(S=>M>=S.start&&M<=S.start+S.len),k=z?z.x+z.dx*(M-z.start):g.ix,y=z?z.z+z.dz*(M-z.start):g.iz;return{st:M,d2:k*k+y*y}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of v)if(h(g.chain,M,24)&&(w++,!g.fourWay||w>=2))break}const b=[];for(const g of e.buildings||[]){if(!g||g.industrial)continue;const v=Xa(g.points,t);v&&d.some(w=>m(w,v[0],v[1]).dist<=45)&&b.push(v)}if(b.length>=5){const g=new Uint8Array(b.length),v=[];for(let w=0;w<b.length;w++){if(g[w])continue;const M=[b[w]];g[w]=1;for(let z=w+1;z<b.length;z++)!g[z]&&Math.hypot(b[z][0]-b[w][0],b[z][1]-b[w][1])<=38&&(g[z]=1,M.push(b[z]));if(M.length>=5){const z=M.reduce((y,S)=>y+S[0],0)/M.length,k=M.reduce((y,S)=>y+S[1],0)/M.length;v.push([z,k])}}v.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of v){if(r.length>=f)break;let z=null,k=null;for(const y of d){const S=m(y,w,M);S.dist<=45&&(!k||S.dist<k.dist)&&(z=y,k=S)}if(z){for(const y of[0,-6,6,-12,12])if(h(z,k.station+y,38))break}}}}function mf(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const r=globalThis.window?.__neoMemTier?176:416,f=[],l=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Ho(e,t);if(c.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=df(m,t);if(!p)continue;const x=p.x+p.dx*p.length,b=p.z+p.dz*p.length;if(Nn([p.x,p.z],[x,b],s/2+.35,o/2+.35))continue;const g=[p.x.toFixed(3)+","+p.z.toFixed(3),x.toFixed(3)+","+b.toFixed(3)].sort().join("/");(d.get(g)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+x,p.z+b)/2,d.set(g,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=c.length)<0||f.length>=r)break;for(const p of hf(m,c)){const x=p.e.line,b=l.get(x)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const g=Ps(m,p,s,o,r-f.length);if(!g||b.some(([w,M])=>w<g.end+.1&&M>g.start-.1))continue;b.push([g.start-.1,g.end+.1]),l.set(x,b);const v=p.at-p.e.start;n.push([p.e.x+p.e.dx*v,p.e.z+p.e.dz*v,p.e.dx,p.e.dz]),a&&is(a,m,p),f.push(...g.pieces)}}}}pf(e,t,s,o,l,a,f,r,n);for(const[c,u]of l)i.set(c,[...i.get(c)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const gf=new Be(5398890),vf=new Be(12502728),So=new Be(3752776),En=.12,Jt=.24,Ln=.31;function xf(e,t,s,o,i,a=gf){const r=[];for(const[d,h]of e){const m=r.at(-1);if(!m){r.push({x:d,z:h,along:0});continue}const p=d-m.x,x=h-m.z,b=Math.hypot(p,x);b<.01||(m.n=[x/b,-p/b],r.push({x:d,z:h,along:m.along+b}))}if(r.length<2)return;const f=r.at(-1).along,l=Math.min(1.5,f/3),n=[],c=[],u=t+.45;for(let d=0;d<r.length;d++){const h=r[d],m=r[d-1]?.n||h.n,p=h.n||m,x=m[0]*p[0]+m[1]*p[1];h.nx=x<-.5?p[0]:(m[0]+p[0])/(1+x),h.nz=x<-.5?p[1]:(m[1]+p[1])/(1+x),n.push([h.x-h.nx*t,h.z-h.nz*t]),c.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(c.reverse()),H:Jt});for(let d=1;d<r.length;d++){const h=r[d-1],m=r[d],p=m.along-h.along,x=(g,v,w,M=0,z=0)=>{const k=(g-h.along)/p,y=Math.max(0,Math.min(1,g/l,(f-g)/l));return[h.x+(m.x-h.x)*k+v*(h.nx+(m.nx-h.nx)*k),w===0?0:En+(w-En)*y,h.z+(m.z-h.z)*k+v*(h.nz+(m.nz-h.nz)*k),v,g,M,z]},b=g=>o(x(g,-u,En),x(g,u,En),x(g,u,0),x(g,-u,0),So);d===1&&b(0),d===r.length-1&&b(f);for(const[g,v,w]of ms(s,h.along,p)){let M=h.along+g*p;const z=h.along+v*p;for(const k of[l,f-l,z])if(!(k<=M||k>z)){o(x(M,t,Jt,t,w),x(M,-t,Jt,t,w),x(k,-t,Jt,t,w),x(k,t,Jt,t,w),a);for(const y of[-1,1]){const S=(C,j,U,A,D)=>o(x(M,C*y,j),x(k,C*y,j),x(k,U*y,A),x(M,U*y,A),D);S(t,Jt,t+.12,Ln,So),S(t+.12,Ln,u,Ln,vf),S(u,Ln,u,0,So)}M=k}}}}const bf=`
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
`;function yf(){const e=new Lt({side:Nt}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+bf)},e}function wf(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,r=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function l(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:x,agri:b,stone:g,residential:v,dropA:w,dropB:M,side:z,normalA:k,normalB:y,bands:S,backLimit:C}of e){let re=function(_,te,oe,be,N,le){const I=O=>[[-oe,be],[-oe,N],[oe,N],[oe,be]].map(([F,$])=>{const K=fe(O,F,$);return K[6]=le,K}),Q=I(_),E=I(te);for(let O=0;O<4;O++){const F=(O+1)%4;l(Q[O],Q[F],E[F],E[O])}l(...Q),l(...E.reverse())},ee=function(_){V?V!==2&&l(..._):(l(_[0],_[1],_[3],_[6]),f(_[1],_[2],_[3]),l(_[3],_[4],_[5],_[6]))};const[j,U]=t(d),[A,D]=t(h),P=Math.hypot(A-j,D-U),W=(A-j)/P,T=(D-U)/P,q=m*.5,V=p==="retaining"&&g?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],X=V===2?b?-(x??1.5):x??1.31:q,Y=_=>{if(!_)return[-T,W];const te=t(_);return[te[0]-n[0],te[1]-n[1]]},J=Y(k),ie=Y(y),fe=(_,te,oe)=>{const be=_/P,N=J[0]*(1-be)+ie[0]*be,le=J[1]*(1-be)+ie[1]*be;return[j+W*_+N*te,oe,U+T*_+le*te,_,V?oe:te*z,X,V]};if(V?r+=P:a+=P,p==="guardrail"){const _=Math.max(1,Math.ceil(P/5));for(let te=0;te<_;te++)re(P*te/_,P*(te+1)/_,.065,.45,.77,7);for(let te=.2;te<P;te+=2.5)re(Math.max(0,te-.065),Math.min(P,te+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const _=x??2,te=s?Math.min(1.65,Math.max(1.05,_*.45)):_,oe=s?-1.25:-.45,be=Math.max(1,Math.ceil(P/4));for(let N=0;N<be;N++){const le=P*N/be,I=P*(N+1)/be;if(g){re(le,I,.24,oe,te,10);continue}re(le,I,.15,oe,te,8),re(le,I,.175,te,te+.08,9)}continue}if(p==="block"){const _=x??1.18;if(re(0,P,.105,0,_,4),re(0,P,.125,_,_+.06,6),_>=1.3&&P>=2.4){const te=Math.max(1,Math.round(P/3.2));for(let oe=0;oe<=te;oe++){const be=.18+(P-.36)*oe/te;re(be-.16,be+.16,.16,0,_+.12,5),re(be-.19,be+.19,.19,_+.12,_+.18,6)}}continue}if(v){const _=p==="hedge",te=x!=null?x-.085:_?1.1:p==="wall"?1.44:1.03;if(re(0,P,_?.23:.135,0,te,4),re(0,P,_?.27:.175,te,te+.085,6),x==null&&P>=.5){const oe=Math.max(1,Math.round((P-.5)/4.2));for(let be=0;be<=oe;be++){const N=.25+(P-.5)*be/oe;if(be&&P<1.05)break;re(N-.206,N+.206,.206,0,te+.24,5),re(N-.245,N+.245,.245,te+.24,te+.34,6)}}if(!_)continue}const Me=S?.length?ur(S,P):null,ve=_=>{const te=p==="hedge",oe=p==="fence",be=Math.min(1,w?_:1,M?P-_:1);if(!V){const E=Me?.depth(_)??0,O=C??q,F=Math.min(be,1-E),$=.126+.144*F,K=[fe(_,(-q-.15)*z,.06),fe(_,(-q-.15)*z,$-.022),fe(_,(-q-.127)*z,$),fe(_,(-q-.025)*z,$),fe(_,-q*z,.126+.124*F),fe(_,O*z,.126+.124*be),fe(_,O*z,.06)];if(E)for(const ae of K)ae[6]=-E;return K}const N=te?(v?1.49:.94)+.055*Math.sin((j+U+_)*1.7):x??1.31,le=te?(v?.22:q)*(.81+.07*Math.sin(j+3*_+U)):q;if(oe)return[fe(_,0,0),fe(_,0,N)];const I=v?1.185:0,Q=v?.2:q;return[fe(_,-Q,I),fe(_,-le,N),fe(_,le,N),fe(_,Q,I)]},L=[0];if(p==="hedge")for(let _=1.6;_<P-.25;_+=1.6)L.push(_);if(!V){const _=Math.min(1,P/2);w&&L.push(_),M&&P-_>L.at(-1)&&L.push(P-_)}if(Me){L.push(...Me.rows),L.sort((_,te)=>_-te);for(let _=L.length-1;_>0;_--)L[_]-L[_-1]<.001&&L.splice(_,1)}L.push(P);let me=ve(0);k||ee(me);for(const _ of L.slice(1)){const te=ve(_);for(let oe=1;oe<te.length;oe++)l(me[oe-1],me[oe],te[oe],te[oe-1]);me=te}y||ee(me)}const c=new pt;c.setAttribute("position",new Ge(o,3)),c.setAttribute("edge",new Ge(i,4)),s?Yn(c,s):c.computeVertexNormals();const u=new rt(c,yf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),u.receiveShadow=!0,u}const At=.06,Ya={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Mf={beach:At+.001,estate:At-.02,field:At-.002,grass:At,park:At+.002,wood:At+.004,water:At+.006};function Kn([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[r,f]=s[a],[l,n]=s[i];f>t!=n>t&&e<r+(l-r)*(t-f)/(n-f)&&(o=!o)}return o}function en([e,t],s,o,i=!0){for(let a=i?0:1,r=i?s.length-1:0;a<s.length;r=a++){const[f,l]=s[r],n=s[a][0]-f,c=s[a][1]-l,u=Math.max(0,Math.min(1,((e-f)*n+(t-l)*c)/(n*n+c*c||1)));if((e-f-n*u)**2+(t-l-c*u)**2<o*o)return!0}return!1}function zo(e,{points:t,holes:s},o){return en(e,t,o)||Kn(e,t)&&!s?.some(i=>i?.length>=3&&Kn(e,i)&&!en(e,i,o))}function Co(e,t,s,o,i,a){if(!s.length)return;const r=new pt;r.setAttribute("position",new Ge(s,3)),r.setAttribute("color",new Ge(o,3)),r.computeVertexNormals();const f=new Yo({vertexColors:!0,roughness:i,side:Nt}),l=new rt(r,f);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function kf(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>Bt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return $o.union(...s.map(i=>i.map(a=>a.map(([r,f])=>[o(r),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Sf(e,t,s,o){const{rings:i}=e;if(!Qn(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,r=o/2+.4;try{return $o.difference(i,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([l,...n])=>Bt({points:l,holes:n},c=>c,2048)).filter(Boolean)}catch{return[]}}const jt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*zf(e,t,s=!1){const o=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=s&&e.kind==="wood"?6.5:9,r=a*.22,f=Math.max(...o),l=Math.max(...i),n=[];for(let c=Math.floor(Math.min(...o)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=l;u+=a){const d=Math.round(c*487+u),h=[c+jt(d)*2*r-r,u+jt(d+1)*2*r-r];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((c,u)=>jt(c.seed+31)-jt(u.seed+31));else if(e.kind==="estate"){for(const c of n)c.rank=Math.sqrt(c.d)+jt(c.seed+15)*83;yield*n.sort((c,u)=>c.rank-u.rank)}else yield*n.sort((c,u)=>c.d-u.d)}function Cf({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:r,level:f,continuous:l=!1}){const n=new rn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(L=>L?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return n;const u=L=>Vt(L,s,o),d=[],h=[],m=[],p=[],x=[],b=[],g=[],v=[],w=[],M=[],z=[],k=s*Math.PI/180,y=Math.cos(k),S=Math.sin(k),C=[],j=(e.full?.land||e.land||[]).filter(L=>L.kind==="water"&&L.points?.length),U=kf(e.land||[]).sort((L,me)=>Ne(L,o,!0)-Ne(me,o,!0)),A=(e.estates||[]).filter(L=>L.points.length<=512).sort((L,me)=>Ne(L,o,!0)-Ne(me,o,!0)).slice(0,20).map(L=>({...L,kind:"estate"}));for(const L of[...U,...(e.land||[]).filter(me=>me.kind!=="park"),...A]){if(r&&L.kind==="beach"||!Object.hasOwn(Ya,L.kind)||!L.points?.length)continue;const me=Bt(L,u,2048);if(!me)continue;const ee=L.kind==="water"&&L.ocean===!0,_=Sf(me,ee?"ocean":L.kind,i,a);if(ee&&g.push(L),l&&L.kind==="wood"&&e.coverGrid?.some(le=>L.points.every(([I,Q])=>I>=le.west-.01&&I<=le.east+.01&&Q>=le.south-.01&&Q<=le.north+.01))){_.length&&C.push(L);continue}if(!_.length)continue;const te=L.kind==="water",oe=new Be(Ya[L.kind]),be=Mf[L.kind],N=L.kind==="field"?L.rowNormal??Zs(L.points):null;for(const{rings:le,faces:I}of _){const Q=le.flat();for(const[E,O,F]of I)for(const $ of[E,F,O]){const[K,ae]=Q[$];if(ee){x.push(K,be,ae),b.push(o[0]-y*K-S*ae,o[1]+S*K-y*ae);continue}if(L.kind==="beach"){m.push(K,be,ae),p.push(oe.r,oe.g,oe.b);continue}if(!te){const ge=o[0]-y*K-S*ae,ue=o[1]+S*K-y*ae;h.push(ge,ue,L.kind==="estate"?-1:N?2:L.kind==="wood"?1:0),d.push(N?ge*N[0]+ue*N[1]:0)}(te?M:v).push(K,be,ae),(te?z:w).push(oe.r,oe.g,oe.b)}}(L.kind==="wood"||L.kind==="park"||L.kind==="estate")&&C.push(L)}for(const L of c)C.push(L);const D=()=>{Co(n,"지도 녹지",v,w,.96);const L=n.getObjectByName("지도 녹지");return L&&L.geometry.setAttribute("cover",new Ge(h,3)),L&&L.geometry.setAttribute("rowPhase",new Ge(d,1)),Ms(n,L)};if(Co(n,"지도 수면",M,z,.34),m.length){Co(n,"지도 해변",m,p,1);const L=n.children.at(-1).material;L.onBeforeCompile=me=>{me.vertexShader=`varying vec2 sandPoint;
`+me.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),me.fragmentShader=`varying vec2 sandPoint;
`+me.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(x.length){const L=new pt;L.setAttribute("position",new Ge(x,3)),L.setAttribute("uv",new Ge(b,2));const me=new rt(L,wi(n,g,r));me.name="지도 바다 · 해안선",me.userData.siteBackdrop=me.userData.__noGtao=!0,n.add(me)}if(!C.length)return D(),n;const P=new Set,W=_o(),T=_o(),q=e.full||e,V=t.map(L=>({points:[L.a,L.b],radius:L.width/2})),X=(e.buildings||[]).filter(L=>L.residential&&L.sign&&L.height>=18),Y=[...q.buildings||[],...e.extra||[]],J=(q.land||[]).filter(L=>L.points?.length);let ie=0;const fe=!!(l||c.length),re=fe?220:96;let Me=C.filter(L=>L.kind==="wood").length;for(const L of C){const me=L.kind==="estate",ee=L.kind==="park",_=ee?48:me?96:re;let te=_;if(L.kind==="wood"&&(te=P.size+Math.ceil((_-P.size)/Math.max(1,Me)),Me--),!(P.size>=te))for(const{p:oe,seed:be}of zf(L,o,fe)){if(P.size>=te)break;const N=ee?1.68+jt(be+2)*1.2:me?1.72+jt(be+2)*1.28:1.8+jt(be+2)*1.55;if(me){if(ie>=48)break;if(!X.some(Q=>{const E=Ne(Q,oe,!0);return E>16&&E<361})||J.some(Q=>zo(oe,Q,N)))continue}if(P.has(be)||!Kn(oe,L.points)||en(oe,L.points,N)||L.holes?.some(Q=>Kn(oe,Q)||en(oe,Q,N))||j.some(Q=>zo(oe,Q,N))||Y.some(Q=>zo(oe,Q,N))||V.some(Q=>en(oe,Q.points,Q.radius+(me?N:.4),!1))||q.roads?.some(Q=>en(oe,Q.points,N+(Q.width||5)/2+.5,!1)))continue;const[le,I]=u(oe);if(!(Math.abs(le)<i/2+N+1&&Math.abs(I)<a/2+N+1)){if(P.add(be),me){ie++;const[Q,E]=oe,O=(F,$)=>{const K=Q+$*N*Math.cos(F),ae=E+$*N*Math.sin(F),[ge,ue]=u([K,ae]);v.push(ge,At-.008,ue),w.push(.14,.21,.075),h.push(K,ae,-2-$),d.push(0)};for(let F=0;F<10;F++)O(0,0),O((F+1)*Math.PI/5,1),O(F*Math.PI/5,1)}Vo(ee||l&&!me?W:T,le,I,N,be,s*Math.PI/180,L.kind==="wood",f?.(le,I)??0)}}}const ve=D();return To(n,"공원 조경 · 위치 추정",W,ve),To(n,"수림 표현 · 위치 추정",T,ve),n}const Af=.076;function jf(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const r=e[i][0]-e[a][0],f=e[i][1]-e[a][1],l=Math.hypot(r,f);if(l>t){t=l;const n=r<0||r===0&&f<0?-1:1;s=r*n/l,o=f*n/l}}return[s,o]}function qo(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,r]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,r),i=Math.max(i,r);return[t,s,o,i]}function Uf(e,t,s,o,i){const{rings:a}=e,[r,f,l,n]=qo(a[0]),c=[];if(t>0&&s>0&&Qn(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;c.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=r||u.l>=l||u.t<=f||u.b>=n||c.push(u.rings);for(const u of i)u.r<=r||u.l>=l||u.t<=f||u.b>=n||c.push(u.rings);if(!c.length)return[e];try{return $o.difference(a,...c).map(([d,...h])=>Bt({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Pf=`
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
`;function Bf(){const e={value:0},t={value:0},s={value:0},o=new Yo({color:4671820,roughness:.95,side:Nt});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
      ${Pf}
    `)},o}function Rf({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(b=>Array.isArray(b?.points)&&b.points.length>=3);if(!a.length)return null;const r=[...e.buildings||[],...e.extra||[]],f=[];for(const b of r){if(!b?.points?.length||b.size)continue;const g=Bt(b,t,512);if(!g)continue;const[v,w,M,z]=qo(g.rings[0]);f.push({rings:g.rings,l:v-.2,b:w-.2,r:M+.2,t:z+.2})}const l=[],n=[],c=[];let u=0,d=0;const h=new Set;for(const b of a.slice(0,64)){const g=Bt(b,t,2048);if(!g)continue;const v=g.rings[0],w=Math.abs(Pt(v))/2;if(w<28)continue;const[M,z,k,y]=qo(v),S=[Math.round((M+k)*2),Math.round((z+y)*2),Math.round(w/4)].join(":");if(h.has(S))continue;h.add(S);let[C,j]=jf(v),U=-j,A=C,D=1/0,P=-1/0,W=1/0,T=-1/0;for(const[L,me]of v){const ee=L*C+me*j,_=L*U+me*A;D=Math.min(D,ee),P=Math.max(P,ee),W=Math.min(W,_),T=Math.max(T,_)}if(T-W>P-D){[C,j,U,A]=[U,A,-C,-j],D=1/0,P=-1/0,W=1/0,T=-1/0;for(const[L,me]of v){const ee=L*C+me*j,_=L*U+me*A;D=Math.min(D,ee),P=Math.max(P,ee),W=Math.min(W,_),T=Math.max(T,_)}}const q=P-D,V=T-W,X=(D+P)*.5,Y=(W+T)*.5,J=Math.max(0,q*.5-1.05),ie=Math.max(0,V*.5-1.05),fe=V>=13.5&&q>=5.5?2:V>=6.2&&q>=5?1:0,re=fe===2?ie:fe===1?-ie:0,ve=Uf(g,s,o,f,c).filter(L=>Math.abs(Pt(L.rings[0]))/2>=18);if(ve.length){c.push({rings:g.rings,l:M,b:z,r:k,t:y}),u++;for(const L of ve)d+=Math.abs(Pt(L.rings[0]))/2;for(const L of ve){const me=L.rings.flat();for(const[ee,_,te]of L.faces)for(const oe of[ee,te,_]){const[be,N]=me[oe],le=be*C+N*j-X,I=be*U+N*A-Y;l.push(be,Af,N),n.push(le,I,J,re)}}}}if(!l.length)return null;const m=new pt;m.setAttribute("position",new Ge(l,3)),m.setAttribute("parking",new Ge(n,4)),i?Yn(m,i):m.computeVertexNormals();const p=Bf(),x=new rt(m,p);return x.name="지도 주차장",Object.assign(x.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),x.receiveShadow=!0,x}function Df({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:r=!1,wake:f}){const l=Ll({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:r}),n=new rn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),d=Math.sin(c),h=E=>Vt(E,t,s),m=kl(),p=[],x=Qc(f);let b=!1,g=!1;const v=[];function w(){if(x.show(b),g)for(const E of v)E.visible=!1}const M=l?.connected?Mi(e,a):null,{visual:z,junctions:k}=Lo(e),y=new Map,S=mf(z,h,o,i,k,y),C=ps(z,h,o,i,s,y,a),j=Cf({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:M,level:l,continuous:!!l?.connected});if(n.add(j),l)for(const E of j.children)(E.name==="지도 녹지"||E.name==="지도 해변")&&Yn(E.geometry,l);const U=Rf({data:z,project:h,w:o,d:i,level:l});U&&n.add(U);const A=new Map,D=[],P=new Map;function W(E){return A.has(E)||A.set(E,{pos:[],rgb:[],attr:[]}),A.get(E)}function T(E,O,F,$,K){for(const ae of[O,F,$])E.pos.push(ae[0],ae[1],ae[2]),E.attr.push(ae[3]||0,ae[4]||0,ae[5]||0,ae[6]||0);for(let ae=0;ae<3;ae++)E.rgb.push(K.r,K.g,K.b)}function q(E,O,F,$,K,ae){T(E,O,F,$,ae),T(E,$,K,O,ae)}let V=ef,X=0,Y=0,J=0,ie=0,fe=0;const re=e.extra?[...e.buildings,...e.extra]:e.buildings,Me=us(e),ve=Js(re,e.shops),L=Vc(e.roads||[],h),me=[],ee=l?.connected?e.distantBuildings:null;let _=0;for(let E=0;E<re.length+(ee?.length||0);E++){const O=E>=re.length,F=O?ee[E-re.length]:re[E],$=Bt(F,h);if(!$)continue;const{rings:K,faces:ae}=$;if(Qn(K[0],o,i,K.slice(1))&&(O||F.size||!pi(K,o,i))){!O&&!F.size&&J++;continue}const ge=K[0].reduce(([De,_e],[Oe,We])=>[De+Oe,_e+We],[0,0]),ue=ve.get(F),R=ue?.length&&!F.residential&&!F.industrial,G=F.estimated&&!F.explicitHeight&&!F.registryHeight&&F.floors&&F.height===F.floors*3,de=F.building==="house"?2.8:F.building==="greenhouse"?3.1:F.building==="barn"?3.8:F.building==="religious"?4.2:F.building==="school"?3.6:R||F.building==="retail"?3.5:3,H=F.industrial&&F.floors===1&&F.estimated&&!F.registryHeight&&!F.explicitHeight?Math.max(6,F.height):G?de*F.floors:Math.min(O?650:400,Math.max(2,Number(F.height)||7)),ne=W(O?"skyline":Math.round(Math.atan2(ge[0],ge[1])*12/Math.PI)),he=l?l(ge[0]/K[0].length,ge[1]/K[0].length):0,se={mesh:{visible:!0},start:ne.pos.length/3,rings:K,H:H+he,base:he};(ne.parts??=[]).push(se),O||P.set(F,se);const Se=K[0],Ce=Se.reduce((De,_e,Oe)=>{const We=Se[(Oe+1)%Se.length];return Math.max(De,Math.hypot(_e[0]-We[0],_e[1]-We[1]))},0),ye=Math.abs(Pt(K[0]))/2,ze=!!(e?.industrialZones?.length&&F.points?.length&&e.industrialZones.some(De=>Ne(De,F.points[0],!0)===0)),{kind:ke,seed:Ue,pitch:Ve,levels:Ae,ux:Ee,uy:He,shell:$e,roof:ln,accent:Wt,design:vt,hall:tt}=yl(F.points,H,F);se.use=R?Pe.shop:gr(F,H,{kind:ke,levels:Ae,hall:tt,district:Me,area:ye,span:Ce,inIndustrialZone:ze});const oo=!!vt||!!F.levels||!!F.sign&&F.residential===!0&&H>=18,{shell:ao,roof:cn}=xl(se.use,Ue,$e,ln,oo),Ot=O?null:_c(K[0],L);ue&&Ot&&!F.industrial&&!F.residential&&me.push({...Ot,project:h,base:he,height:H-.23,levels:Ae,shops:ue,owner:se});const Z=new Be(ao),pe=new Be(cn),xe=Z.clone().multiplyScalar(.68),Le=K.flat(),Re=ke===4||se.use===Pe.factory||se.use===Pe.warehouse||se.use===Pe.barn,Fe=-Ee*u+He*d,je=-Ee*d-He*u,nt=De=>{const[_e,Oe]=Le[De],We=_e-Le[0][0],et=Oe-Le[0][1];return[_e,H,Oe,(We*Fe+et*je)/(Re?.72:3.6),(-We*je+et*Fe)/5,Re?-2:-1,Ue]},fn=F.estimated!==!1,un=[Pe.house,Pe.factory,Pe.warehouse,Pe.religious,Pe.greenhouse,Pe.barn].includes(se.use),xt=F.roof!=="flat"&&(F.industrial||F.building||l?.connected&&(tt>0||un))&&!O&&!F.size&&!F.registryHeight&&!F.explicitHeight&&fn&&K.length===1&&(Ae<=2||se.use===Pe.religious&&Ae<=3)&&Yc(Le,se.use,H);if(xt){const[De,_e,Oe,We]=[0,1,2,3].map(Ze=>nt((Ze+xt.i)%4)),et=(Ze,zt)=>Ze.map((Gt,bt)=>bt===1?H+xt.rise:(Gt+zt[bt])/2),qe=et(De,_e),Xe=et(Oe,We);q(ne,De,qe,Xe,We,pe),q(ne,qe,_e,Oe,Xe,pe),se.H+=xt.rise,se.roof={block:F,end:ne.pos.length/3,original:pe};const Ie=Ze=>Ze.slice(0,3);T(ne,Ie(De),Ie(_e),Ie(qe),Z),T(ne,Ie(Oe),Ie(We),Ie(Xe),Z)}else{for(const[De,_e,Oe]of ae)T(ne,nt(De),nt(Oe),nt(_e),pe);!O&&!F.size&&(se.roof={block:F,end:ne.pos.length/3,original:pe})}const Sn=!O&&F.residential&&H>=18&&K.length===1&&V>0&&of({ring:K[0],H,U:Fe,V:je,shell:Z,roof:pe,quad:(...De)=>q(ne,...De),budget:V});if(Sn&&(V-=Sn.quads),!O)for(const De of K)p.push({pts:De,H,owner:se});const Bs=!O&&F.sign?ol(K[0],Fe,je):null;for(const De of K)for(let _e=0,Oe=De.length-1;_e<De.length;Oe=_e++){const[We,et]=De[Oe],[qe,Xe]=[De[_e][0]-We,De[_e][1]-et],Ie=Math.hypot(qe,Xe);if(Ie<1e-6)continue;const Ze=De===K[0]&&_e===Ot?.i,zt=se.use===Pe.factory||se.use===Pe.warehouse||se.use===Pe.barn,Gt=L.length||!tt?Ze:De===K[0]&&qe*Fe+Xe*je<-.8*tt,bt=(F.industrial===!0||["factory","warehouse","barn"].includes(F.building)||(ze||Me==="industrial")&&!F.residential&&Ie>=9)&&!F.holes?.length,Rt=(H-.23)/Math.max(1,Ae),Ct=zt&&Gt&&!O&&Ie>=6&&H>=3&&(Ae===1&&tt>0||bt&&Ae<=2&&Rt>=2.7),so=zt?4.6:se.use===Pe.greenhouse?3.2:se.use===Pe.shop?3.3:se.use===Pe.religious?3.8:3.55,ea=O?Math.max(1,Math.round(Ie/Ve)):Ct?Math.max(Ie>=6?3:1,2*Math.floor(Ie/so/2)+1):se.use===Pe.house?Ze?Math.min(4,Math.max(1,Math.round(Ie/4.2))):Math.max(1,Math.min(2,Math.floor(Ie/6.5))):Math.max(1,Math.round(Ie/(Ze?so:so*1.4))),zn=Ct?6+Math.min(.86,4.2/Rt):ke+.1+.8*((Ue+(_e+1)*.61803398875)%1),Cn=(ot,lt,qt)=>[We+ot*qe,lt,et+ot*Xe,ot*ea-(Ct||Ze&&se.use===Pe.shop?Math.floor(ea/2):0),lt*Ae/(O?H:H-.23),qt,Ue],Ht=(ot,lt,qt,dn)=>q(ne,Cn(0,ot,dn),Cn(1,ot,dn),Cn(1,lt,dn),Cn(0,lt,dn),qt);if(!O&&(F.levels||F.sign&&H>=18)&&De===K[0]){const ot=new Be(Wt??7049602),lt=new Be(10197902),qt=Xn(Ie);if(qt<16&&(!F.housingFloors||Math.abs(qe*Fe+Xe*je)<Ie*.4)){if(Ht(0,3,lt,0),Ht(3,H-.23,Z,0),Bs?.has(_e)){const Ke=n.children.length;x.add(n,se,F.sign,We,et,qe,Xe,H,vt),n.children.length>Ke&&v.push(n.children[Ke])}const mt=(Ke,ft)=>[We+Ke*qe-Xe*.04/Ie,ft,et+Ke*Xe+qe*.04/Ie],Ye=vt?.stripe??.24,ct=H*(vt?.rise??1)-.23,yt=(Ke,ft,hn,gt,Xt)=>q(ne,mt(Ke,hn),mt(ft,hn),mt(ft,gt),mt(Ke,gt),Xt);yt(.025,Ye,3,ct,ot),vt&&(yt(Ye+.01,Ye+.027,3,H-.23,xe),yt(.86,.98,3,Math.min(.39*H,15),ot),.13*H>3&&yt(Ye+.027,.86,3,Math.min(.13*H,5.5),lt))}else if(qt<6)Ht(0,H-.23,Z,Ie>=2.1?zn:0);else{const mt=Math.max(1,Math.round((Ie+1e-9)/12)),Ye=(ct,yt,Ke,ft)=>[We+ct*qe-Ke*Xe/Ie,yt,et+ct*Xe+Ke*qe/Ie,ct*mt*3,yt*Ae/(H-.23),ft,Ue];for(let ct=0;ct<mt;ct++){const yt=ct/mt,Ke=(ct+1/3)/mt,ft=(ct+1)/mt,hn=(gt,Xt,ta,na,Rs,An)=>q(ne,Ye(gt,ta,Xt,An),Ye(na,ta,Xt,An),Ye(na,H-.23,Xt,An),Ye(gt,H-.23,Xt,An),Rs);hn(yt,0,0,Ke,ot,zn),hn(Ke,.57,0,ft,Z,zn);for(const gt of[Ke,ft])q(ne,Ye(gt,0,0,0),Ye(gt,0,.57,0),Ye(gt,H-.23,.57,0),Ye(gt,H-.23,0,0),xe);q(ne,Ye(Ke,H-.23,0,0),Ye(ft,H-.23,0,0),Ye(ft,H-.23,.57,0),Ye(Ke,H-.23,.57,0),pe)}}}else{const ot=F.residential&&H>=18&&Xn(Ie)<=16&&Math.abs(qe*Fe+Xe*je)<.2*Ie,lt=!O&&!ot&&Ie>2&&H>=2.6&&H<3.5&&se.use!==Pe.other&&(!tt||se.use===Pe.house||se.use===Pe.shop||se.use===Pe.greenhouse||se.use===Pe.barn);lt&&(se.low??=[]).push(ne.pos.length/3),(Ze||Ct)&&(se.front??=[]).push(ne.pos.length/3),Ht(0,O?H:H-.23,Z,!ot&&Ie>2&&(H>=3.5||(tt>0||lt)&&!O)?zn:0)}O||(Sn?Ht(H-.23,H+Sn.rise,Z,0):Ht(H-.23,H,xe,0))}if(l){for(let De=se.start*3+1;De<ne.pos.length;De+=3)ne.pos[De]+=he;for(const De of K)for(let _e=0;_e<De.length;_e++){const[Oe,We]=De.at(_e-1),[et,qe]=De[_e],Xe=Math.ceil(Math.hypot(et-Oe,qe-We)/(O?16:6));let Ie=Oe,Ze=We;for(let zt=1;zt<=Xe;zt++){const Gt=zt/Xe,bt=Oe+(et-Oe)*Gt,Rt=We+(qe-We)*Gt,Ct=_l(l,Ie,Ze,bt,Rt)-.2;Ct<he-.2&&q(ne,[Ie,Ct,Ze],[bt,Ct,Rt],[bt,he,Rt],[Ie,he,Ze],xe),Ie=bt,Ze=Rt}}}se.end=ne.pos.length/3,O?_++:F.size?Y++:X++}const te=W("roads");for(const E of e.roads){if(E.bridge===!0)continue;const O=Math.max(.75,Math.min(20,E.width/2||2.5));let F;for(const $ of E.points){const K=h($);if(F&&Nn(F,K,o/2+O,i/2+O)){ie++;break}F=K}}for(const E of z.roads){const{paving:O,curb:F,margin:$}=m.startRoad(E,te.pos.length/3),K=E.points.map(h),ae=Math.max(.75,Math.min(20,E.width/2||2.5));if(E.bridge===!0){K.some((R,G)=>G&&Nn(K[G-1],R,o/2+ae,i/2+ae))&&fe++,xf(K,ae,k.get(E),(...R)=>q(te,...R),p,O);continue}const ge=gs(K,ae+$);let ue=0;for(let R=1;R<K.length;R++){const[G,de]=K[R-1],[ce,H]=K[R],ne=ce-G,he=H-de,se=Math.hypot(ne,he);if(se<.01)continue;const Se=(ye,ze,ke,Ue=0,Ve=0)=>{const Ae=ge[R-1],Ee=ge[R],He=he/se,$e=-ne/se;return[G+ne*ye+ze*((Ae?.[0]??He)*(1-ye)+(Ee?.[0]??He)*ye),ke,de+he*ye+ze*((Ae?.[1]??$e)*(1-ye)+(Ee?.[1]??$e)*ye),ze,ue+se*ye,Ue,Ve]},Ce=E.roadClass==="path"?.106:.12;for(const[ye,ze,ke]of[[ae+$,.087,F],[ae,Ce,O]]){const Ue=ye===ae?ae:0;for(const[Ve,Ae,Ee]of Ue?ms(k.get(E),ue,se):[[0,1,0]])q(te,Se(Ve,ye,ze,Ue,Ee),Se(Ve,-ye,ze,Ue,Ee),Se(Ae,-ye,ze,Ue,Ee),Se(Ae,ye,ze,Ue,Ee),ke);for(const Ve of R===1?[0,1]:[1]){if(ge[R-1+Ve])continue;const Ae=Ee=>[G+ne*Ve+ye*Math.cos(Ee*Math.PI/6),ze-.009,de+he*Ve+ye*Math.sin(Ee*Math.PI/6)];for(let Ee=0;Ee<12;Ee++)T(te,Se(Ve,0,ze-.009),Ae(Ee),Ae(Ee+1),ke)}}ue+=se}}for(const{line:E,tris:O}of _r(z.roads,h)){const{paving:F}=m.startRoad({...E,lanes:1,width:3},te.pos.length/3);for(const[$,K,ae]of O)T(te,$,K,ae,F)}if(S.length){m.startRoad({surface:"asphalt"},te.pos.length/3);const E=new Be(15329503);for(const[O,F,$,K]of S)q(te,O,F,$,K,E)}for(const[E,O]of A){if(!O.pos.length)continue;const F=new pt;if(F.setAttribute("position",new Ge(O.pos,3)),F.setAttribute("color",new Ge(O.rgb,3)),F.computeVertexNormals(),F.setAttribute("street",new Ge(O.attr,4)),E!=="roads"){const K=new Uint8Array(O.pos.length/3);for(const ae of O.parts){K.fill(ae.use,ae.start,ae.end);for(const ge of ae.low||[])K.fill(ae.use+20,ge,ge+6);for(const ge of ae.front||[])K.fill(K[ge]+40,ge,ge+6)}F.setAttribute("facadeUse",new Ka(K,1))}E==="roads"&&(m.bindRoads(F),l&&Yn(F,l));const $=new rt(F,E==="roads"?m.road:m.wall);$.userData.siteBackdrop=!0,$.userData.__noGtao=!0,$.receiveShadow=!0,n.add($),O.mesh=$,E==="skyline"&&($.name="원경 건물"),E!=="roads"&&D.push({mesh:$,parts:O.parts,far:E==="skyline",outside:!1})}const oe=wf(C,h,l);oe&&n.add(oe);const be=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],N=ht-Math.max(Math.abs(s[0]),Math.abs(s[1]));let le;const I=ys(p,j.userData.treeShadows);if(I&&l){const E=I.mesh.geometry;I.mesh.geometry=Qo(E,l,!0),E.dispose()}I&&n.add(I.mesh);const Q=Xc(n,me);return{group:n,shore:M,count:X,distantCount:_,illustrated:Y,omitted:J,cutRoads:ie,cutBridges:fe,walls:p,level:l,setAerial(E,O){Zc(D,E?O:null),m.setAerial(E),g=E===!0,w()},baseAt:(E,O,F)=>P.get(E)?.base??l?.(O,F)??0,displayed:E=>!!P.get(E)?.mesh?.visible,lighting(E){j.userData.applyWater?.(E),j.userData.applySeason?.(E),U?.material.userData.apply?.(E),oe?.material.userData.weather(E.weather),m.apply(E),b=E.night;const O=E.sun;I?.paint(E.weather,E.night,O?.dir?{dir:[-O.dir[0],O.dir[1],O.dir[2]]}:O,E.season)},update(E,O=!1){const F=o/2-E.position.x,$=E.position.z-i/2,K=E.position.y;if(!le||le.x!==F||le.z!==$||le.h!==K||le.walking!==O){le={x:F,h:K,z:$,walking:O};let ae=!1;for(const ge of D)if(ge.far){const ue=Math.max(Math.hypot(F,$),Math.hypot(o,i)/2)>=N;(ue||ge.outside)&&Oa(ge,be,F,K,$,O),ge.outside=ue}else Oa(ge,be,F,K,$,O)&&(ae=!0);ae&&(Q.sync?.(),I?.refresh())}w()},dispose(){n.removeFromParent(),I?.dispose(),j.removeFromParent();for(const E of j.children)E.geometry.dispose(),E.material.dispose();Q();for(const E of n.children)E.geometry.dispose();U?.material.dispose(),oe?.material.dispose(),x.dispose(),m.dispose(),M?.dispose()}}}function Ff(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,r)=>a!==o.dir[r]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function qf(e,t,s,o){const{scene:i,camera:a,w:r,d:f}=e;let l,n,c,u,d,h;const m=i.children.find(A=>A.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,x=i.children.filter(A=>A.userData.yardStripe),b=new Set,g={value:null},v=[-.55,.64,.53],w=p?Ac(e,m,o):null;let M=null,z=null;function k(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-f/2)}function y(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function S(){if(y(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),l?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const A of b)A.visible=!0;b.clear()}}function C(){if(c){if(n){n.group.visible=!0;for(const D of x)D.visible&&(b.add(D),D.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(c);const A=new Map;for(const{pts:D,owner:P}of n.walls||[])A.has(P)||A.set(P,[]),A.get(P).push(D.map(([W,T])=>[r/2-W,f/2+T]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),l.apply({...c,mapped:!!n}),g.value=c.sun?.dir||v,n?.level&&!h&&(h=Tl(i,n.level,{...c,w:r,d:f,groundSun:g,grain:l.grain,shore:n.shore})),h){const A=n.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:f/2,radius:D,height(P,W){const T=r/2-P,q=W-f/2,V=D/Math.max(D,Math.hypot(T,q));return A(T*V,q*V)}}}d.apply(c),h?w?.show(c,n,A=>{const D={...c,sun:A};t.siteSun=A?.alt>0?A:null,s(t.siteSun?"현장":"기본"),n.lighting(D),l.relight(),g.value=A?.dir||v}):w?.dispose(),o()}}function j(A,D=!1){if(D&&Ff(c,A)||!A&&!c)return;if(S(),(!A?.data||c?.data!==A.data||c?.terrain!==A.terrain||c?.bearing!==A.bearing||c?.offset!==A.offset)&&(n?.dispose(),n=null),(!u||!A||c?.terrain!==A.terrain||c?.offset!==A.offset||c?.bearing!==A.bearing||c?.data!==A.data||c?.season!==A.season||c?.weather!==A.weather||c?.night!==A.night)&&(u?.dispose(),u=null),c=t.siteContext=A,!c){w?.dispose(),s("기본");return}try{l??=Lc(e),d??=mi(e),A.data&&!n&&(n=Df({...A,w:r,d:f,connected:p,wake:o}),i.add(n.group)),A.terrain&&!u&&(u=ki({...A,w:r,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(W){throw S(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,c=t.siteContext=null,s("기본"),W}}function U(){S(),w?.dispose(),u?.dispose(),u=null,l?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,l=null,c=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,o(),()=>{z===A&&(z=null)}},apply:j,suspend:S,resume:C,dispose:U,active:()=>!!c,clearOrbit(){const A=k();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,D)=>!!n?.group.visible&&Ni(e,t,A,D,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!c))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const D=M&&a.near===M.near?M.base:a.near,P=a.position.y-(k()?.ground??0),W=Math.max(D,Math.min(12,P/32));W!==a.near&&(a.near=W,a.updateProjectionMatrix(),M={base:D,near:W})}else y();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Ci(e.renderer.domElement,a,c.bearing),Ti(e,c,n,t.fp?.on||t.fp?.trans),!!l.update()||!!A}}}const _n=(e,t,s)=>Math.max(t,Math.min(s,e));function If({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const r=k=>Vt(k,t,s),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const y=gi(k,r);if(!y||Qn(y[0],o,i,y.slice(1)))continue;const S=Math.sqrt(Ne(k,s,!0)),C=_n(k.height||5,2,400);let j=0,U=0;for(const A of y[0])j+=A[0],U+=A[1];f.push({distance:S,height:C,angle:Math.atan2(j,U)})}f.sort((k,y)=>k.distance-y.distance);const l=e.roads.map(k=>Math.sqrt(Ne(k,s,!1))).sort((k,y)=>k-y),n=Math.max(o,i),c=f.slice(0,4),u=Math.max(0,...c.map(k=>k.height)),d=c[0]?.distance||0,h=l.length?Math.min(l[0]+9,c.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,x=-1/0;for(let k=0;k<12;k++){const y=Math.PI-.58+k*Math.PI/6;let S=0;for(const C of c){const j=Math.cos(y-C.angle);S+=(j>.65?-3:-j)/(1+C.distance/50)}S>x&&(x=S,p=y)}const b=Jn({data:e,bearing:t,offset:s},o,i).filter(k=>k.kind!=="road"&&k.distance<100),g=b.filter((k,y)=>b.findIndex(S=>S.name===k.name)===y).slice(0,3);let v=m;if(g.length){let k=0,y=0;for(const S of g){const C=S.height>20?1.85:1;k+=C*S.x/S.distance,y+=C*S.z/S.distance,v=Math.max(v,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,y)>.45&&(p=Math.atan2(-k,-y))}const w=g.length&&e.extra?.length?1.06:_n(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(v*2/_n(a,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/_n(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function Xf(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:r,span:f,vx9:l,vy9:n}=If(e,t,s,o.aspect),c={rx:a,ry:-r,zoom:.88,dk9:1,vx9:l,vy9:n};if(!i(c))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/d)})}export{Hf as Controls,Xf as moveOverview,qf as siteView};
