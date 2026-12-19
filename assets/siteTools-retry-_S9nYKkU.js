const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-BgVb8PEj.js","./vendor-three-CKwYLB-a.js"])))=>i.map(i=>d[i]);
import{d as ye,bT as Et,j as R,cD as Ao,cG as Fs,e as Is,r as Es,_ as Ls}from"./index-DoRoEDgv.js";import{V as Qe,I as jo,D as an,y as Tt,L as St,B as pt,F as Ge,ay as Lt,x as Nt,M as rt,f as Be,az as $a,m as Zn,t as Xo,r as nn,s as Yo,R as Mn,aA as Za,ah as sn,b as Ut,J as rn,X as Uo,aw as _s,ao as Qt,ap as Ko,O as Vs,o as Ts,aB as ro,aC as lo,aD as Ns,W as Ja,w as oa,k as Ws,aE as Os,S as kn,a9 as Qa,n as Jn,ar as aa,aF as Gs,aG as sa,C as Hs,aH as qs,T as Xs,a5 as es,aI as Ys,a2 as Ks,aJ as $s}from"./vendor-three-CKwYLB-a.js";import{n as Qn,f as Zs,s as pn,l as ia,t as Pt,a as _t,b as Js,i as $o,c as Qs}from"./siteSources-retry-fXxrOkPC.js";import{bM as ei,bN as jn,bO as ti,bP as co,bQ as ni,bR as oi,bS as ts,bT as ns,bU as ra,bV as ai,bW as si,bX as ii,bY as ri,bZ as os,b_ as la,b$ as li,c0 as ca,c1 as ci,c2 as fi,c3 as ui,c4 as di,c5 as hi,c6 as Zo,c7 as Ne,c8 as ht,c9 as Vt,ca as pi,cb as fa,cc as Wn,cd as eo,ce as mi,cf as ua,cg as gi,ch as vi}from"./usePreviewWarm-L2HhTWt2.js";import{l as fo,a as xi,b as bi,h as as,s as yi,c as wi,d as Bt,e as Mi,m as ki,t as Si}from"./siteEnvironment-retry-C1JOuTse.js";import{b as da}from"./siteLocator-retry-C7YyTZ-Q.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-2SMJ_c3B.js";function zi(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const On=new WeakMap;function ss(e,t){e.style.setProperty("--north",t+"deg")}function Ci(e,t){const s=On.get(e)||{};return s.node=t,On.set(e,s),s.angle!=null&&ss(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Ai(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(zi(s,o[0],o[2])*10)/10;let a=On.get(e);a||On.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&ss(a.node,i))}const tn=new WeakMap,at=new Qe,ji=135;function Ui(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Pi(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Bi(e){const t=tn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function ha(e){const t=tn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Ri(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};tn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},r=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=r(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",c,!0)),tn.get(e)===o&&tn.delete(e)}}function Di(e,t,s,o,i=16){const a=new Set,r=[];for(const f of e){const{name:l,half:n}=f;let{x:c,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=l.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(c<-24||c>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),x=Math.max(t-n-6,t/2),b=Math.min(Math.max(28,d+2),s-6);c=Math.max(p,Math.min(x,c)),u=Math.max(b,Math.min(s-6,u))}else if(c<n+5||c>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,x,b,g])=>c+n>p&&c-n<b&&u>x&&u-d<g))continue;if(!r.some(p=>Math.abs(c-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(r.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(m),r.length>=i))break}}return r}function Fi([e,t,s],[o,i,a],r){const f=o-e,l=a-s;if(i<.75*Math.hypot(f,l))return!0;for(const{pts:n,H:c,owner:u}of r){const d=u?.H??c;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,x]of n){const b=p-h,g=x-m,v=f*g-l*b;if(Math.abs(v)>1e-8){const w=((h-e)*g-(m-s)*b)/v;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*l-(m-s)*f)/v;if(M>=0&&M<=1)return!0}}h=p,m=x}}return!1}function Ii(e,t,s){const[o,i,a,r]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,r+4]}function Ei(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[i],[l,n]=e[a];f>s!=n>s&&t<(l-r)*(s-f)/(n-f)+r&&(o=!o)}return o}const pa=new WeakMap;function Li(e){let t=pa.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);pa.set(e,t)}return t}function _i([e,t,s],[o,i,a],r,f=2.5){const l=o-e,n=a-s,c=Math.hypot(l,n);if(c<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of r||[]){const{pts:x,H:b,owner:g}=p,[v,w,M,z]=Li(p);if(M<u||v>d||z<h||w>m)continue;const k=g?.H??b;if(k<=Math.min(t,i)||g?.mesh?.visible===!1||Ei(x,e,s))continue;let[y,S]=x.at(-1);for(const[C,A]of x){const U=C-y,j=A-S,D=l*j-n*U;if(Math.abs(D)>1e-8){const P=((y-e)*j-(S-s)*U)/D;if(P*c>f&&P<.98&&t+P*(i-t)<k){const G=((y-e)*n-(S-s)*l)/D;if(G>=0&&G<=1)return!0}}y=C,S=A}}return!1}function Vi([e,t,s],[o,i,a],r,f,l){let n=.01,c=.99;const u=[[e,o,0,r],[t,i,0,f],[s,a,0,l]];for(const[d,h,m,p]of u){const x=h-d;if(Math.abs(x)<1e-8){if(d<=m||d>=p)return!1;continue}let b=(m-d)/x,g=(p-d)/x;if(b>g&&([b,g]=[g,b]),n=Math.max(n,b),c=Math.min(c,g),n>=c)return!1}return!0}function Ti(e,t,s,o,i,a,r){let f=1/0,l=1/0,n=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,s]){if(at.set(w,M,z).project(e),at.z<-1||at.z>1)continue;u++;const k=(at.x+1)*i/2,y=(1-at.y)*a/2;f=Math.min(f,k),n=Math.max(n,k),l=Math.min(l,y),c=Math.max(c,y)}at.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(at.x+1)*i/2,h=(1-at.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/r,h-22/r,d+24/r,h+20/r];const m=i*.46,p=a*.44,x=Math.min(m,Math.max(44/r,n-f+14/r)),b=Math.min(p,Math.max(40/r,c-l+12/r)),g=(f+n)/2,v=(l+c)/2;return[g-x/2,v-b/2,g+x/2,v+b/2]}function Ni({renderer:e,camera:t,w:s,d:o,h:i,scene:a},r,f,l){const n=e.domElement,c=tn.get(n);if(!c)return;const{host:u}=c,d=!!l;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(c.expanded||"");if(c.signature===h&&c.layout===f&&c.width===n.width&&c.height===n.height)return;c.layout!==f&&(c.places=Qn(r,s,o),c.nodeSizes.clear()),(c.width!==n.width||c.height!==n.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,x=u.clientHeight;if(!(p>0&&x>0))return;const b=u.getBoundingClientRect(),g=!!globalThis.__rot90,v=b[g?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const T of w){const q=T.dataset?.place;q&&M.set(q,T)}const z=[],k=a?.userData?.__neoBounds?.topH||i||5;d||z.push(Ti(t,s,o,k,p,x,v));const y=u.parentElement?.querySelector?.(".ns-stamp");y&&y.offsetWidth>0&&z.push([y.offsetLeft-6,y.offsetTop-5,y.offsetLeft+y.offsetWidth+6,x]),z.push([0,0,p,Math.min(x*.12,46/v)],[0,x-42/v,p,x]);const S=typeof performance<"u"?performance.now():0;if(!c.blockedCache||S-c.blockedAt>220){const T=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],J=(b.width||p)*.85,ae=(b.height||x)*.85,fe=new Set,ie=we=>{if(!we||fe.has(we)||we===u||we===n||we===y||we.contains?.(u)||we.contains?.(n))return;fe.add(we);const ge=we.getBoundingClientRect?.();ge&&ge.width>0&&ge.height>0&&(ge.width<J||ge.height<ae)&&T.push(Ii(b,ge,g))};for(const we of Y)ie(we);for(const we of[n?.parentElement,n?.parentElement?.parentElement])for(const ge of we?.children||[]){const ue=ge.getBoundingClientRect?.();ue&&ue.width>0&&ue.height>0&&ue.width<(b.width||p)*.55&&ue.height<(b.height||x)*.35&&ie(ge)}c.blockedCache=T,c.blockedAt=S}const C=[...z.map(T=>T.map(q=>q*v)),...c.blockedCache],A=[s/2-t.position.x,t.position.y,t.position.z-o/2],U=[t.position.x,t.position.y,t.position.z],j=c.expanded?[...c.places.filter(T=>T.name===c.expanded),...c.places.filter(T=>T.name!==c.expanded)]:c.places,D=[];for(const T of j){if(d&&T.kind==="road")continue;const q=f.baseAt?.(T.block,T.x,T.z)??0;if(T.kind==="road"&&Fi([T.x,q+1,T.z],A,f.walls)||T.block&&!f.displayed(T.block))continue;const Y=M.get(T.name);if(!Y)continue;let J=c.nodeSizes.get(Y);J||(J={w:Y.offsetWidth||64,h:Y.offsetHeight||26},c.nodeSizes.set(Y,J));const ae=c.expanded===T.name,fe=d?[Math.min(Math.max(T.height*.45,3.8),8.5),Math.max(3.6,T.height+1)]:T.height>14?[T.height+1.2,T.height*.55,T.height*.25]:[T.height>0?T.height+(T.kind==="park"?4:1.2):T.kind==="park"?4:T.kind==="road"?1:3.5];for(const[ie,we]of[[T.x,T.z],...T.near?[T.near]:[]]){const ge=s/2-ie,ue=o/2+we;for(const ze of fe){const F=ze+q,I=Math.hypot(ge-t.position.x,F-t.position.y,ue-t.position.z);if(d&&I>ji||(d||t.position.y<k+6)&&Vi(U,[ge,F,ue],s,k,o)||(at.set(ge,F,ue).project(t),at.z>1||at.z<-1))continue;const ee=(1+at.x)*p/2,le=(1-at.y)*x/2;if(!ae&&(ee<0||ee>p||le<0||le>x)||_i([ie,F,we],A,f.walls,d?2.5:15))continue;const be=T.kind==="road"?1:Ui(I,d,ae),W=J.w*v*be/2,re=J.h*v*be;D.push({...T,node:Y,x:ee*v,y:le*v,half:W,boxH:re,scaleFactor:be,camDist:I,expanded:ae})}}}const P=Pi(p*v,x*v,d),G=Di(D,p*v,x*v,C,P),N=new Map;for(const T of G)N.set(T.node,T);const X=[];for(const T of w){const q=N.get(T);if(!q){T.style.visibility="hidden";continue}T.style.visibility="visible";const Y=Math.round(q.x/v*2)/2,J=Math.round(q.y/v*2)/2,ae=q.scaleFactor??1;T.style.transform=ae===1?`translate(${Y}px,${J}px) translate(-50%, -100%)`:`translate(${Y}px,${J}px) translate(-50%, -100%) scale(${ae})`;const fe=q.expanded||q.camDist<=140?1:Math.max(.86,Math.round((1-(q.camDist-140)*.14/450)*100)/100);if(T.style.opacity=fe===1?"":String(fe),!g&&Number.isFinite(b.left)&&Number.isFinite(b.top))X.push({name:q.name,kind:q.kind,left:b.left+q.x-q.half,right:b.left+q.x+q.half,top:b.top+q.y-q.boxH,bottom:b.top+q.y});else if(g&&typeof T.getBoundingClientRect=="function"){const ie=T.getBoundingClientRect();X.push({name:q.name,kind:q.kind,left:ie.left,right:ie.right,top:ie.top,bottom:ie.bottom})}}c.visibleRects=X}function Wi({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:r},f,l,n,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,x=new Qe;let b=1/0,g=-1/0,v=1/0,w=-1/0;for(const k of[0,s])for(const y of[0,p])for(const S of[0,o]){if(x.set(k,y,S).project(e),!(x.z>=-1&&x.z<=1))return!1;const C=u+h*(1+(c?x.y:x.x))/2,A=d+m*(1+(c?x.x:-x.y))/2;b=Math.min(b,C),g=Math.max(g,C),v=Math.min(v,A),w=Math.max(w,A)}if(g-b>h*.46||w-v>m*.46)return!1;const M=(l-(b+g)/2)/Math.max(22,(g-b)*.55),z=(n-(v+w)/2)/Math.max(22,(w-v)*.55);return M*M+z*z<=1&&r?.(l,n)!==!1}function Oi(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=t();!c||n.target!==c.element||!c.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:c,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function r(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){r(n);const c=o;if(i(),!c||!n.isPrimary||n.button!==0||n.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const l={pointerdown:a,pointermove:r,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,c]of Object.entries(l))e.addEventListener(n,c,{capture:!0,passive:!0});return()=>{i();for(const[n,c]of Object.entries(l))e.removeEventListener(n,c,!0)}}const Gi={spring:"04",summer:"07",autumn:"10",winter:"01"},Hi=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Yt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:r,forecast:f}=e,l=i==="now"?s.slice(0,10):s.slice(0,5)+Gi[i]+"-15",n=a==="now"?s.slice(11,16):a,c=d=>ei({...o,date:l,time:d,bearing:r});let u=c(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?Hi(+l.slice(5,7)):i,weather:f?.weather||e.weather}}function qi(e,t,s,o=globalThis){let i=!1,a,r,f;const l=()=>{i||(i=!0,a?.(),r!==void 0&&o.clearTimeout(r),t=s=a=r=f=null)},n=c=>{if(i)return;const u=s;l(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||o.document?.hidden)return n(c);f=c,c.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),r=o.setTimeout(()=>n(f),100)}),l}const Xi={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Yi(e,t,s,o,i){const a=e[t-1],r=e[t];let f=a[0]+s*(r[0]-a[0]),l=a[1]+s*(r[1]-a[1]),n=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&n<o;c+=i){const[u,d]=e[c],h=Math.hypot(u-f,d-l);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,l+=(d-l)*m/h,n+=m}return{x:f,y:l,length:n}}function Ki({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>Yi(e.points,t,s/o,50,m),r=a(-1),f=a(1),l=r.length+f.length,n=f.x-r.x,c=f.y-r.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,c)<.9*l)return;const u=i.elevation(f.x,f.y)-i.elevation(r.x,r.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const d=Math.atan2(n*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function $i(e,t,s){const o=Zs(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",Xi[i.surface],i.lanes&&i.lanes+"차로",a,Ki(o,s)].filter(Boolean).join(" · ")}const Zi={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Gn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},st=[0,0];function Hn(e,t){return R.jsxs(R.Fragment,{children:[e&&R.jsxs("span",{children:[R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&R.jsxs("span",{children:[R.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",R.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Ji({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=ye.useState(!1);ye.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const r=ye.useRef(null);Et.useLayoutEffect(()=>{const n=r.current.closest(".ns-stamp"),c=n.parentElement,d=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=c.getBoundingClientRect(),x=d.getBoundingClientRect().top;if(!p.height)return;const b=(p.bottom-x+8)*c.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,b)+"px")},m=new ResizeObserver(h);return m.observe(c),m.observe(d),h(),()=>m.disconnect()},[o]),ye.useEffect(()=>{const n=r.current;let c;const u=()=>{clearTimeout(c),n.open&&(c=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(c),n.removeEventListener("toggle",u)}},[]),ye.useEffect(()=>{function n(c){const u=r.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return R.jsx("div",{className:"ns-origin",children:R.jsxs("details",{ref:r,className:s?"ns-attention":void 0,children:[R.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),R.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&R.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),R.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Gn[e.forecast.weather]:Gn[e.weather]+" 예시"]}),t,R.jsx("strong",{children:"자료 출처"}),R.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&R.jsxs(R.Fragment,{children:[" · ",R.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",R.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",R.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&R.jsxs("span",{children:[R.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",R.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&R.jsxs(R.Fragment,{children:[" · ",R.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&R.jsx(os,{}),e.osm&&!f&&R.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Hn(f,e.forecast),e.terrain?.partial&&R.jsx("span",{children:"지형 일부 누락"}),e.terrain&&R.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Qi({canvas:e,action:t,onPress:s}){const o=ye.useRef(null),[i,a]=ye.useState(null);return Et.useLayoutEffect(()=>{const r=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(r.querySelector(".ns-dial-slot"));f();const l=new MutationObserver(f);return l.observe(r,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),Et.useLayoutEffect(()=>i?Ci(e,o.current):void 0,[e,i]),i&&Ao.createPortal(R.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:r=>r.stopPropagation(),onClick:s,children:R.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,f)=>R.jsx("b",{style:{"--turn":f*90+"deg"},children:R.jsx("i",{children:r})},r)),R.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[R.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),R.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function er({category:e}){switch(e){case"station":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),R.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),R.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),R.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function tr({canvas:e,state:t,dimensions:s,onWake:o}){const i=ye.useRef(null),[a,r]=ye.useState(null),f=a?.data===t?.data?a?.name:null,l=ye.useRef(t?.data),n=ye.useRef(o);Et.useLayoutEffect(()=>{l.current=t?.data,n.current=o}),Et.useLayoutEffect(()=>Ri(e,i.current,{onExpand:d=>r(d?{data:l.current,name:d}:null)}),[e]),Is(!!f,()=>{ha(e),r(null)},{esc:!0}),Et.useLayoutEffect(()=>{f||ha(e),Bi(e),n.current?.()},[e,f,t,s]);const c=ye.useMemo(()=>Qn(t,...s),[t,s]),u=ye.useMemo(()=>c.filter((d,h)=>c.findIndex(m=>m.name===d.name)===h),[c]);return R.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return R.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:R.jsxs(R.Fragment,{children:[R.jsx(er,{category:d.category}),R.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?R.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?R.jsx("small",{children:d.range}):null]})},d.name)})})}function nr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[r,f]=i,l=ye.useMemo(()=>ts(e,o,t,r,f),[e,o,t,r,f]),n=ye.useMemo(()=>ns(e,a,t),[e,a,t]),c=di(e),u=e.roads.filter(g=>g.bridge),[d,h]=ye.useState(null),m=hi(e,o,t,r,f),p=g=>g.map(([v,w])=>v+","+-w).join(" "),x=ye.useRef(null),b=g=>{const v=new DOMPoint(g.clientX,g.clientY).matrixTransform(x.current.getScreenCTM().inverse()),w=[Math.round(v.x),-Math.round(v.y)];if(Zo(e,w))return h(e);h(null),s(w)};return R.jsxs(R.Fragment,{children:[R.jsxs("div",{className:"ns-plan",children:[R.jsxs("svg",{ref:x,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:b,children:[e.gaps?.map(({west:g,east:v,north:w,south:M},z)=>R.jsx("rect",{x:g,y:-w,width:v-g,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((g,v)=>R.jsx("path",{d:[g.points,...g.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:g.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),e.roads.map((g,v)=>!g.bridge&&R.jsx("polyline",{points:p(g.points),strokeWidth:g.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),u.length>0&&R.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((g,v)=>R.jsx("polyline",{points:p(g.points),strokeWidth:g.width+1.8,stroke:da.edge},"edge"+v)),u.map((g,v)=>R.jsx("polyline",{"data-bridge":"",points:p(g.points),strokeWidth:g.width,stroke:da.deck},"deck"+v))]}),e.buildings.map((g,v)=>R.jsx("path",{d:[g.points,...g.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),R.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[R.jsx("rect",{x:-r/2,y:-f/2,width:r,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),R.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),R.jsx("circle",{r:"2",fill:"white"})]}),R.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[R.jsx("text",{x:"110",y:"-69",children:"↑ N"}),R.jsx("text",{x:"-120",y:"70",children:"50 m"}),R.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),R.jsx("div",{className:"ns-credit",children:Hn(!0,!1)})]}),(l.building||l.road||l.bridge)&&R.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&R.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),R.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&R.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&R.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),R.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),R.jsxs("div",{className:"nr-row",children:[R.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),R.jsx("button",{type:"button",onClick:()=>{h(null),s(st)},children:"중심 복원"})]})]})}function qf({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:r,hidden:f,close:l,clearRef:n,onLight:c,photoMode:u}){const[d,h]=ye.useState(""),[m,p]=ye.useState([]),[x,b]=ye.useState(jn),g=!!x.city&&!d.trim(),v=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=ye.useRef(null);ye.useEffect(()=>()=>w.current?.abort(),[r,o]);const[M,z]=ye.useState(null),[k,y]=ye.useState(null),[S,C]=ye.useState(st),[A,U]=ye.useState(null),j=ye.useMemo(()=>ti(k,S),[k,S]),[D,P]=ye.useState("now"),[G,N]=ye.useState("now"),[X,T]=ye.useState("clear"),[q,Y]=ye.useState(null),[J,ae]=ye.useState(!0),fe=ye.useMemo(()=>pn(j,S,q),[j,S,q]),ie=fe??q??180,we=ye.useMemo(()=>$i(j,S,M),[j,S,M]),[ge,ue]=ye.useState(null),[ze,F]=ye.useState(""),[I,ee]=ye.useState(""),[le,be]=ye.useState(null),[W,re]=ye.useState(null),[L,Q]=ye.useState(null),_=ye.useRef(null),V=ye.useRef(null),E=ye.useRef(null),[$,K]=ye.useState(!1);Et.useImperativeHandle(t,()=>ne);function oe(Z,me=W){const ve=Z.read();Z.overview(me)&&(E.current||(E.current=ve),K(!0))}function de(Z){return!E.current||!Z?.move(E.current)?!1:(E.current=null,K(!1),!0)}ye.useEffect(()=>{if(!(!$||f||u||!W?.data))return Oi(window,()=>a.current?.review,de)},[a,$,f,u,W?.data]);const se=()=>a.current?.review,B=co.address||!!o,O=()=>{w.current?.abort(),_.current?.abort(),_.current=null,ee("")};function he(){de(se()),O(),re(null),Q(null),se()?.site.apply(null)}ye.useEffect(()=>{if(!W?.data)return;const Z=a.current?.review?.element;if(!Z)return;const me=()=>{const ve=a.current?.review;ve?.element===Z&&Q(ve.site.summary())};return Z.addEventListener("neo-site-layout",me),me(),()=>Z.removeEventListener("neo-site-layout",me)},[a,W?.data]),ye.useEffect(()=>{n.current=he}),ye.useEffect(()=>{u&&de(a.current?.review)},[a,u]),ye.useEffect(()=>()=>{n.current=null,_.current?.abort()},[n]);function ce(Z){H(),h(Z),w.current=li(Z,x,o,me=>{!me[0].exact&&(!me[0].regional||me[0].lot)&&p(me)})}function H(){he(),Y(null),U(null),p([]),y(null),z(null),C(st),ue(null),F("")}function te(Z){H(),U(Z),x.province||h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6))}async function pe(Z,me){O();const ve=new AbortController;_.current=ve,ee(Z),F("");try{const Le=await me(ve.signal);ve.signal.aborted||Le()}catch(Le){ve.signal.aborted||F(Le instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Le.message||"지금은 불러올 수 없습니다.")}finally{_.current===ve&&O()}}async function ne(Z,me,ve,Le,Re,Fe){s?.();const je={...Z,bearing:pn(Z.data)??180,season:"now",day:"now",offset:st,weather:"clear"},nt=await ni(se,Re,xt=>xt.site.apply(Yt(je)));if(Re.aborted||!nt)return;const{pin:fn,regional:un}=je;(je.data?.extra?.length||je.data?.places?.length&&Qn(je,...nt.dimensions).some(xt=>xt.kind!=="road"&&xt.distance<100))&&oe(nt,je),Fe&&e?.(Fe),b(ve),Y(null),C(st),h(ve.province?Le:me||fn.latitude.toFixed(6)+", "+fn.longitude.toFixed(6)),U({...fn,addressPin:je.addressPin,regional:un,osm:je.osm,officialAddress:je.officialAddress}),ae(!un),y(je.data),z(je.terrain),ue(je.forecast),re(je),Q(nt.site.summary()),c(nt.light()),F(un?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":je.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":je.data?!je.detail&&!je.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ke(){if(H(),b(jn),h(""),!navigator.geolocation)return F("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");pe("위치 확인 중",async()=>{const Z=await new Promise((Le,Re)=>navigator.geolocation.getCurrentPosition(Le,()=>Re(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),me=ca(Z.coords.latitude+", "+Z.coords.longitude);if(!me)throw new Error("국내 위치만 지원합니다.");const ve=ci(me,Z.coords.accuracy);return()=>{ve.exact?(U(ve),h(me.latitude+", "+me.longitude)):p([ve]),F(ve.label+" · 지도에서 위치를 확인해 주세요.")}})}function Ce(Z){const me=Z||d;V.current?.querySelector('input[type="search"]')?.blur();const ve=!x.province&&ca(me,{allowCenter:!1});if(ve)return te(ve);H(),pe("주소 찾는 중",async Le=>{const Re=await fi(me,Le,o,x),[Fe]=Re;if(Re.length===1&&!Fe.confirmPlace&&!Fe.regional&&!Fe.missingRoads?.length&&(Fe.source!=="Esri_KR"||Fe.singleBuilding)){const je=await fo(Fe,Le,D==="now"&&G==="now"&&X==="clear",!0,!0);return()=>{U(Fe),y(je.data),ae(!0),z(je.terrain),ue(je.forecast),Ae({...je,offset:st,bearing:pn(je.data)??180,season:D,day:G,weather:X})}}return()=>{p(Re),Re.length?Re[0].warning&&!(Re[0].lot&&Re[0].verifyOnMap)?F(Re[0].warning):Re[0].regional&&!g&&F("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):F("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function xe(Z){be(null),pe("현장 이동 중",async me=>{const ve=await fo(Z,me,D==="now"&&G==="now"&&X==="clear",!0,!0);return()=>{U(Z),ae(!0),C(st),y(ve.data),z(ve.terrain),ue(ve.forecast),b(jn),p([]),h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6)),Ae({...ve,offset:st,bearing:q??pn(ve.data)??180,season:D,day:G,weather:X})}})}function Se(){pe("주변 지도 읽는 중",async Z=>{const[me,ve]=await Promise.allSettled([xi(A,Z),bi(A,{signal:Z})]);if(me.status==="rejected")throw me.reason;const Le=me.value,Re=[];return ui(Le)?(ve.status==="rejected"&&Re.push("먼 지형은 불러오지 못했습니다."),()=>{y(Le),z(ve.value||null),ae(!0),C(st),S!==st&&ue(null),F(Re.join(" "))}):()=>F(Le.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Me=A&&oi(A,S);function Ue(){he(),ue(null),pe("예보 확인 중",async Z=>{const me=await ia(Me,{signal:Z,accepted:!0});return()=>{ue(me),N("now"),P("now")}})}ye.useEffect(()=>{r||O()},[r]);function Ve(){if(!A&&(d.trim()||x.province||m.length)){if(!m.length)return Ce();const me=V.current?.querySelector(".ns-options");me?.scrollIntoView({block:"nearest"}),me?.querySelector("button")?.focus({preventScroll:!0});return}if(A&&!k&&!ge&&!W)return pe("선택한 현장 불러오는 중",async me=>{const ve=await fo(A,me,A.regional||D==="now"&&G==="now"&&X==="clear",!1,!0);return()=>{y(ve.data),ae(!A.regional),z(ve.terrain),ue(ve.forecast),Ae({...ve,osm:ve.osm||A.osm,offset:st,bearing:pn(ve.data,st,q)??q??180,season:D,day:G,weather:X})}});if(ge&&ge.expiresAt<=Date.now())return ue(null),F("예보가 만료되었습니다. 다시 조회해 주세요.");const Z={officialAddress:A?.officialAddress||A?.source==="Esri_KR",addressPin:la(A),regional:!!A?.regional,osm:A?.osm||A?.source==="OpenStreetMap",pin:Me||{latitude:36.8,longitude:127},bearing:ie,season:D,day:G,weather:X,data:J?j:null,terrain:J?M:null,offset:S,forecast:ge};W?.detail&&Z.data&&W.data===Z.data&&W.offset===Z.offset&&W.pin?.latitude===Z.pin.latitude&&W.pin?.longitude===Z.pin.longitude&&W.forecast===Z.forecast&&W.terrain===Z.terrain&&W.season===Z.season&&W.day===Z.day&&W.weather===Z.weather&&(Z.detail=W.detail),Ae(Z)}function Ae(Z){const me=se();if(!me)return F("3D 화면을 준비 중입니다.");try{const ve=Yt(Z);me.site.apply(ve),Z.data&&(!W?.data||$&&(Z.data!==W.data||Z.offset!==W.offset||Z.bearing!==W.bearing))&&oe(me,Z),Z.data||de(me),re(Z),Q(me.site.summary()),c(me.light()),Z.detail&&_.current&&(_.current=null,ee("")),l()}catch{he(),F("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ye.useEffect(()=>{if(!W?.detail||r)return;let Z=!1;const me=qi(W.detail,()=>a.current?.review?.site,({forecast:ve,terrain:Le,data:Re=W.data,detail:Fe=null})=>{if(Z||!a.current?.review)return;const je={...W,detail:Fe,forecast:ve,terrain:Le,data:Re};try{a.current.review.site.apply(Yt(je),!0),Re!==W.data&&(y(Re),Q(a.current.review.site.summary())),ue(ve),z(Le),re(je),Fe||F(ve?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const nt={...W,detail:Fe};a.current.review.site.apply(Yt(nt)),re(nt),F(Fe?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{Z=!0,me()}},[a,W,r]),ye.useEffect(()=>{if(!W)return;const Z=new AbortController;let me=!1;async function ve(){if(!(document.hidden||me||Z.signal.aborted)){me=!0;try{let Re=W;if(W.forecast)try{const Fe=await ia(W.pin,{signal:Z.signal,accepted:!0});if(Z.signal.aborted)return;(Fe.time!==W.forecast.time||Fe.expiresAt!==W.forecast.expiresAt)&&(Re={...W,forecast:Fe},re(Re),ue(je=>je===W.forecast?Fe:je))}catch{if(Z.signal.aborted)return;if(ue(null),W.data){const Fe={...W,forecast:null};a.current?.review?.site.apply(Yt(Fe)),re(Fe),F("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else de(a.current?.review),re(null),a.current?.review?.site.apply(null),F("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Re.day==="now"||Re!==W)&&a.current?.review?.site.apply(Yt(Re),!0)}catch{de(a.current?.review),re(null),F("현장을 다시 적용해 주세요.")}finally{me=!1}}}const Le=setInterval(ve,6e4);return document.addEventListener("visibilitychange",ve),()=>{clearInterval(Le),Z.abort(),document.removeEventListener("visibilitychange",ve)}},[a,W]);const Ee=(Z,me,ve,Le)=>R.jsx("div",{className:"ns-choices",role:"group","aria-label":Z,children:Object.entries(me).map(([Re,Fe])=>R.jsx("button",{type:"button","aria-pressed":String(ve)===Re,onClick:()=>Le(Re),children:Fe},Re))}),[He,$e]=se()?.dimensions||[],ln=ye.useMemo(()=>W?.data?.full&&He&&$e?ts(W.data,W.bearing,W.offset,He,$e):null,[W,He,$e]),Wt=L?.cutRoads||ln?.road,vt=L?.omitted||ln?.building,tt=L?.cutBridges||ln?.bridge,ao=tt?Wt?"도로·교량":"교량":"도로",so=ye.useMemo(()=>ns(W?.data,W?.addressPin,W?.offset),[W]),cn=se()?.bounds(),Ot=!!(W&&A&&!u&&!W.regional&&!f&&!I);return ye.useEffect(()=>(ra(Ot?()=>be([{...W.pin,label:"현재 현장",addressPin:W.addressPin,osm:W.osm,officialAddress:W.officialAddress}]):null),()=>ra(null)),[Ot,W]),R.jsxs(R.Fragment,{children:[le&&W&&!f&&R.jsx(ai,{api:a,bearing:W.bearing,points:le,initialIndex:0,onPick:xe,onClose:()=>be(null)}),W?.data?.places?.length>0&&!u&&cn&&se().element.parentElement&&Ao.createPortal(R.jsx(tr,{canvas:se().element,state:W,dimensions:se().dimensions,onWake:()=>se()?.site?.wake?.()}),se().element.parentElement),W&&!f&&cn&&se().element.parentElement&&Ao.createPortal(R.jsxs("div",{className:"ns-stamp","data-bearing":W.bearing,"data-buildings":W.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,cn.width-24)+"px"},children:[W.data&&!u&&R.jsx(Qi,{canvas:se().element,action:$?"내 건물 확대":"주변 조감도",onPress:()=>$?de(se()):oe(se())}),R.jsxs(Ji,{canvas:se().element,shown:W,overlap:!!(Wt||tt||vt),children:[W.data?.missing||W.data?.truncated||!W.data&&W.emptyMap?R.jsx("span",{className:"ns-risk",children:W.emptyMap?"지도 자료 없음":W.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Wt||tt||vt?R.jsx("span",{className:"ns-risk",children:Wt||tt?ao+" 겹침 가능 · "+(vt?"건물 겹침 가능":tt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):so?R.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),se().element.parentElement),r&&R.jsxs("div",{className:"ns-editor",ref:V,children:[R.jsxs("div",{className:"nr-row",children:[R.jsx("b",{children:"현장 위치"}),W?.data&&!u&&R.jsx("button",{type:"button",onClick:()=>{$?de(se()):oe(se()),l()},children:$?"내 건물 확대":"주변 조감도"}),R.jsx("button",{type:"button",onClick:ke,children:"내 위치"})]}),R.jsx(si,{region:x,onChange:Z=>{H(),b(Z),h("")}}),R.jsxs("div",{className:"ns-search",children:[R.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:ii(x),onKeyDown:Z=>{Z.key==="Enter"&&!Z.nativeEvent.isComposing&&(d.trim()||g)&&!I&&(Z.preventDefault(),Ce())},onChange:Z=>ce(Z.target.value)}),R.jsx(Fs,{label:"주소",disabled:!!I,onText:ce},JSON.stringify([x.province,x.city,x.town,I,d])),!v&&R.jsx("button",{type:"button",disabled:!d.trim()&&!g||!!I,onClick:()=>Ce(),children:g?"지도":B?"검색":"위치 설정"})]}),m.length>0&&R.jsx(ri,{api:a,bearing:q,openMap:g&&m[0]?.regional,points:m,onPick:te,onDirect:xe,editor:!0,onAlternate:Z=>{const me=x.town&&(!/[읍면]$/.test(x.town)||x.village)?Z.number:Z.address;h(me),Ce(me)}}),(x.province||m[0]?.regional||A?.regional)&&R.jsx(os,{}),m[0]?.source==="OpenStreetMap"&&Hn(!0,!1),R.jsxs("details",{children:[R.jsx("summary",{children:"주소로 위치 찾기"}),R.jsx("small",{children:co.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),R.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),R.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),R.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:Z=>{const me=Z.target.files[0];me&&(H(),i(null),pe("주소록 확인 중",async()=>{if(me.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ve=JSON.parse(await me.text());if(!Array.isArray(ve)||!ve.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(ve),F("주소록 "+ve.length+"건을 열었습니다.")}}))}})]}),A&&R.jsxs(R.Fragment,{children:[R.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),R.jsxs("div",{className:"nr-grid two",children:[!A.regional&&R.jsx("button",{type:"button",disabled:!!I,onClick:Se,children:"주변 지도 보기"}),co.weather&&R.jsx("button",{type:"button",disabled:!!I,onClick:Ue,children:"현재 예보 조회"})]})]}),I&&R.jsx("div",{role:"status",children:I}),ze&&R.jsx("div",{role:"status",className:"ns-notice",children:ze}),k&&R.jsxs(R.Fragment,{children:[He&&$e?R.jsx(nr,{addressPin:la(A),data:j,offset:S,setOffset:Z=>{O(),ue(null),C(Z)},bearing:ie,dimensions:[He,$e]}):R.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&R.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),R.jsxs("label",{children:[R.jsx("input",{type:"checkbox",checked:J,onChange:Z=>ae(Z.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),R.jsxs("b",{children:["건물 정면",fe!=null&&" · 도로 평행 "+Math.round(ie*10)%3600/10+"°"]}),R.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[fe!=null&&R.jsx("button",{type:"button","aria-pressed":q==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((Z,me)=>R.jsx("button",{type:"button","aria-pressed":(fe==null?ie:q)===me*90,onClick:()=>Y(me*90),children:Z},Z))]}),we&&R.jsx("small",{className:"ns-street",children:we}),k&&fe==null&&R.jsxs("label",{children:["도로 방향 미확인 · ",ie,"° ",R.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ie,onChange:Z=>Y(+Z.target.value)})]}),R.jsx("b",{children:"계절과 시간"}),Ee("계절",{now:"현재",...Zi},D,Z=>{P(Z),ue(null)}),Ee("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},G,N),R.jsx("b",{children:"날씨"}),Ee("날씨",Gn,ge?"":X,Z=>{T(Z),ue(null)}),ge&&R.jsxs("div",{className:"ns-forecast",children:[R.jsxs("b",{children:[Gn[ge.weather]," · ",ge.temperature," °C · 풍속 ",ge.wind," m/s"]}),R.jsxs("small",{children:[ge.time.replace("T"," ")," 한국 시각부터 ",ge.periodHours,"시간 예보 · 강수량 ",ge.precipitation,"mm"]}),Hn(!1,!0)]}),R.jsxs("small",{children:["한국 시각 기준 · ",A?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",J&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),L&&W?.data===j&&J&&W.bearing===ie&&W.offset===S&&R.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",L.buildings,"개",L.illustrated?" · 대장 면적 기반 배치 추정 "+L.illustrated+"개":""," · 겹친 윤곽 ",L.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",L.cutRoads,"곳",L.cutBridges?" · 교량 "+L.cutBridges+"곳":""]}),R.jsxs("div",{className:"ns-actions",children:[R.jsx("button",{type:"button",onClick:()=>{H(),b(jn),i(null),h(""),N("now"),P("now"),T("clear"),c(se()?.light()),l()},children:"기본 복원"}),R.jsx("button",{type:"button",disabled:!!I,onClick:Ve,children:"3D에 적용"})]})]})]})}const mn=(e,t)=>e[0]-t[0]||e[1]-t[1],Dt=e=>e[0]+","+e[1],or=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1];return o*a+i*r>0&&Math.abs(o*r-i*a)<1e-7},ar=Math.tan(Math.PI/8);function Po(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1],f=o*a+i*r;return f>0&&Math.abs(o*r-i*a)<=f*ar}const sr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Bo(e){return is(e)}const ir=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function rr(e,t){return!ir.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.bridge||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function lr(e){if(e.roads.length<2)return e;const t=new Map;if(is(e.roads,t),!t.size)return e;function s(i){const a=new Set,r=[];for(const f of i){const l=t.get(f);l?a.has(l)||(a.add(l),r.push(l)):r.push(f)}return r}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function is(e,t){const s=[],o=new Map;for(const f of e){if(!f?.points?.length||!f.points.every(c=>Number.isFinite(c?.[0])&&Number.isFinite(c[1])))continue;const l=[];for(const c of f.points){const u=l.at(-1);(!u||mn(u,c))&&l.push(c)}if(l.length<2)continue;const n={...f,points:l,sourceRoad:f};s.push(n);for(const c of[0,l.length-1]){const u=Dt(l[c]);o.has(u)||o.set(u,[]),o.get(u).push({row:n,i:c})}}for(const{points:f}of s)for(let l=1;l<f.length-1;l++)o.delete(Dt(f[l]));const i=new Map;for(const f of o.values()){if(f.length!==2)continue;const[l,n]=f;if(l.row===n.row||!sr(l.row,n.row)||t&&!rr(l.row,n.row))continue;const c=({row:u,i:d})=>u.points[d?d-1:1];Po(c(l),l.row.points[l.i],c(n))&&i.set(Dt(l.row.points[l.i]),f)}const a=new Set,r=[];for(const f of s){if(a.has(f))continue;const l=i.has(Dt(f.points[0]));if(l&&i.has(Dt(f.points.at(-1)))||t&&!l&&!i.has(Dt(f.points.at(-1))))continue;const n=[];let c=f,u=l;const d=[];for(;c&&!a.has(c);){a.add(c),n.push(c.sourceRoad);const m=u?c.points.slice().reverse():c.points;for(const x of m){const b=d.at(-1),g=d.at(-2);b&&!mn(b,x)||(g&&or(g,b,x)&&Math.hypot(x[0]-g[0],x[1]-g[1])<2e3&&d.pop(),d.push(x))}const p=i.get(Dt(m.at(-1)))?.find(x=>x.row!==c);c=p?.row,u=!!p?.i}mn(d[0],d.at(-1))>0&&d.reverse();const h={...f.sourceRoad,points:d};if(t){if(n.length>1)for(const m of n)t.set(m,h)}else r.push(h)}if(!t){for(const f of s)a.has(f)||r.push(f.sourceRoad);return r.sort((f,l)=>mn(f.points[0],l.points[0])||mn(f.points.at(-1),l.points.at(-1))||f.width-l.width)}}function cr(e){if(!e.some(i=>i[8]))return new jo;const t=new jo(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),r=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(r));if(!f)continue;const l=Math.hypot(a,r);s.setX(i,f*a/l),s.setZ(i,f*r/l),o.getY(i)||o.setXYZ(i,a/l,0,r/l)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function rs(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),r=e.get(s.line)||[];for(const f of[-1,1]){const l=o+f*s.r/i,n=Math.min(1.5,.38*s.r);l<-n||l>t.length+n||r.push({c:t,side:f,at:l,half:a})}r.length&&e.set(s.line,r)}function fr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:r,normalB:f,side:l,width:n}=e,c=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(v,w=c)=>v.map((M,z)=>M-l*(n/2+.15)*w[z]),d=u(i,r),h=u(a,f),[m,p]=s(d),[x,b]=s(h),g=[];for(const v of t){if(v.side!==l)continue;const{c:w,at:M,half:z}=v,k=(x-m)*w.dz-(b-p)*w.dx;if(Math.abs(k)<.76*Math.hypot(x-m,b-p)||Math.abs(k)<.01)continue;const y=((w.x-m)*w.dz-(w.z-p)*w.dx)/k,S=(m-w.x+(x-m)*y)*w.dx+(p-w.z+(b-p)*y)*w.dz;if(Math.abs(S-M)>1.6)continue;const C=y*o,A=z*o/Math.abs(k);if(C+A+1.2<0||C-A-1.2>o)continue;const U=d.map((P,G)=>P+(h[G]-P)*y),j=(h[0]-d[0])/o,D=(h[1]-d[1])/o;g.push({lo:C-A,hi:C+A,point:U,tx:j,tz:D})}return g}function ur(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:r,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const l=Math.hypot(r,f);for(let n=1;n<e.points.length;n++){const[c,u]=e.points[n-1],d=e.points[n][0]-c,h=e.points[n][1]-u,m=d*f-h*r;if(!m||Math.abs(m)<.5*l*Math.hypot(d,h))continue;const p=((a[0]-c)*f-(a[1]-u)*r)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const x=((a[0]-c)*h-(a[1]-u)*d)/m;if(Math.abs(x)<=(i-o)/2)return!0}return!1})}function dr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const r of[i-1.2,i,a,a+1.2])r>.001&&r<t-.001&&s.push(r);function o(i){let a=0;for(const{lo:r,hi:f}of e)a=Math.max(a,1-Math.max(r-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const Pe=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),hr=new Set(["school","university","kindergarten","college"]),pr=new Set(["civic","government","public","hospital","train_station"]),mr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),ls=new Set(["greenhouse","glasshouse"]),cs=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),fs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),us=new Set(["retail","supermarket","commercial","office","hotel"]),Ro=new Set(["factory","industrial","manufacture"]),Do=new Set(["warehouse","hangar","shed"]);function gr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(Pt(e))/2,span:t}}function ds(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,r=0,f=e.shops?.length||0,l=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=gr(d?.points),x=Number(d?.height)||0,b=Number(d?.floors||d?.levels||d?.housingFloors)||0,g=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(v=>Ne(v,d.points[0],!0)===0);(x>=16||b>=5)&&l++,d?.industrial===!0||Ro.has(h)||Do.has(h)||!d?.residential&&(g||!h&&b<=3&&(!x||x<=15)&&(p>=20&&m>=240||(b===1||!b&&x>0&&x<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):ls.has(h)||cs.has(h)?(a++,n+=m):fs.has(h)||d?.residential&&b>0&&b<=3?(r++,n+=m):us.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(r+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&l<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&r>=1)&&l<=2&&f<4?"rural":t.length>=3||f>0||l>0?"urban":null}function vr(e,t,{kind:s,levels:o,hall:i,district:a,area:r=0,span:f=0,inIndustrialZone:l=!1}={}){const n=Pe,c=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(ls.has(c))return n.greenhouse;if(cs.has(c))return n.barn;if(mr.has(c))return n.religious;if(hr.has(c))return n.school;if(pr.has(c))return n.civic;if(e.industrial===!0)return Do.has(c)?n.warehouse:Ro.has(c)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(c==="apartments")return n.apartment;if(fs.has(c))return n.house;if(c==="office"||c==="hotel")return o<=4?n.shop:n.other;if(us.has(c))return n.shop;if(c==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(Do.has(c))return n.warehouse;if(Ro.has(c))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(l||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||r>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&r>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const hs=new Set(["primary","secondary","tertiary"]),ps=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),xr=new Set(["asphalt","paved"]),br=new Set(["driveway","parking_aisle","alley"]),yr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),qn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),xn=e=>e!=null&&!["no","false","0"].includes(String(e));function wr(e){return e.frontage===!1?!1:(hs.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!xn(e.bridge)&&!xn(e.tunnel)&&!e.tracktype&&!xn(e.ramp)&&!xn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||ps.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Fo(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function uo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?Fo(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Fo(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Mr(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(qn))continue;let a=0,r=0;for(const[n,c]of i)a+=n,r+=c;const f=Number(o.floors??o.levels??o.housingFloors)||0,l=yr.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,r/i.length,l])}return t}function kr(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))qn(s?.point)&&t.push(s.point);return t}function Sr({a:e,dx:t,dy:s,length:o},i,a){let r=0,f=0;for(const[l,n,c]of i){const u=l-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++r>=3)return!0;c&&f++}}return!!(r>=2&&(f>=1||a.some(([l,n])=>{const c=l-e[0],u=n-e[1],d=c*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*c)<=48})))}function zr({line:e,a:t,dx:s,dy:o,length:i},a,r){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||br.has(e.service)||e.surface&&!xr.has(e.surface)||a.length<6)return!1;let f=0,l=0,n=0;for(const[c,u,d]of a){const h=c-t[0],m=u-t[1],p=h*s+m*o,x=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&x<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&x<=36&&l++)}return!!(a.length>=10&&f>=6&&l>=3||f>=4&&l>=2&&(n>=2||r.some(([c,u])=>{const d=c-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function Cr(e,t){const{line:s,a:o,dx:i,dy:a,length:r}=e;let f=0,l;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const c=n.a[0]-o[0],u=n.a[1]-o[1],d=c*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(r,Math.max(d,h));if(p<=m)continue;const x=p-m<Math.min(4,.6*r,.6*n.length);if(x&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const b=((m+p)*.5-d)/(h-d),g=i*u-a*c+b*n.length*(i*n.dy-a*n.dx),v=(s.width+n.line.width)*.5;if(Math.abs(g)<v*.55||Math.abs(g)>v+10)continue;const w=g>0?1:2;if(x){const M=l;if(l={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||M.span+p-m<r-1e-8)continue}f|=w}return f}function Ar(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function jr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Mr(t),o=kr(e.shops),i=ds(e)==="urban",a=[],r=[];let f=2048;const l=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!wr(u)||!Array.isArray(u.points))continue;const d=uo(u,1),h=uo(u,-1),m=d!==null||h!==null;(d||h?l:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of l.concat(n).slice(0,130)){const h=xn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],x=u.points[m];if(!qn(p)||!qn(x))continue;const b=x[0]-p[0],g=x[1]-p[1],v=Math.hypot(b,g);v>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:x,dx:b/v,dy:g/v,length:v})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:x,explicit:b}=u,g=d.lanes>=4&&d.width>=10&&(ps.has(d.surface)||!d.surface&&i),v=hs.has(d.roadClass)&&d.width>=5&&(g||Sr(u,s,o)),w=i&&zr(u,s,o);if(!b&&!v&&!w)continue;const M=Cr(u,a),z=d.width>=10||d.lanes>=4?2.4:!b&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const k of[1,-1]){if(M&(k>0?1:2)||uo(d,k)===!1)continue;const y=Fo(d,k)??z,S=k*(d.width*.5+y*.5+.15),C=([j,D])=>[j-x*S,D+p*S],A={a:C(h),b:C(m),width:y,owner:d,side:k},U=c.get(k);if(U?.line===d&&Ar(U,{...u,edge:A},S),c.set(k,{...u,edge:A}),r.push(A),r.length===384)return r}}return r}const ma=e=>Number.isFinite(e)&&Math.abs(e)<=ht+.01,Ur=e=>Array.isArray(e)&&e.length===2&&ma(e[0])&&ma(e[1]),Jo=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Ur),ho=e=>Jo(e,3)&&Math.abs(Pt(e))>2,po=(e,t)=>Array.isArray(e)?e.slice(0,t):[],Xn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Io=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Pr({latitude:e,longitude:t}={}){const s=[[0,-ht],[0,ht],[1,-ht],[1,ht]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,r=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(r)-r)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,r])=>Math.abs(o[a]-r)<.05&&Math.abs(i[a]-r)<.05)}function Tn(e,t,s,o){const i=Xn(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,r=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*r,l=u=>(u[0]-t[0])*r-(u[1]-t[1])*a,n=f(e.a),c=f(e.b);return Math.min(n,c)>=-1.5&&Math.max(n,c)<=i+1.5&&Math.abs(n-c)>=.96*Xn(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=o}function Br(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(!["wall","fence"].includes(r.kind))continue;const f=Io(r.a,r.b,.5);for(const l of s){const n=l.points;if(a-=n.length,a<0)return;if(l.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&Tn(r,d,m,8)}))continue;const c=Ne(l,f,!0);if(c<.25||c>64)continue;i.every(d=>!Jo(d?.points,2)||(a-=d.points.length,a<0)?!1:Ne(d,f,!1)>(Math.sqrt(c)+(d.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function Rr(e){const t=[],s=Pr(e?.origin||{}),o=new Set;let i=1600;function a(n,c,u,d=!1,h,m=!1,p=!1){const x=Xn(n,c);if(x<.5||x>i||t.length>=160||s(n,c))return;const b=[n,c].map(g=>g.map(v=>Math.round(v*10)).join(",")).sort().join("/");o.has(b)||(o.add(b),i-=x,t.push({a:n.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of po(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!Jo(n.points,2)))for(let c=1;c<n.points.length;c++){if(n.inferred){const u=n.points[c-1],d=n.points[c];if(s(u,d)||t.some(h=>Tn(h,u,d,1.6)||Tn({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[c-1],n.points[c],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=po(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!ho(n.points))return!1;const c=n.housingFloors??n.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Pt(n.points))>=240});if(!r.length)return t;if(!e.estates?.length)return Br(e,t,r,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let l=5e5;for(const n of po(e.estates,20)){if(!ho(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:c,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(ho))continue;const d=u.reduce((m,p)=>m+p.length,c.length),h=m=>(l-=d,l>=0&&Ne(n,m,!0)===0);if(!r.some(m=>m.points.every(h))){if(l<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],x=c[(m+1)%c.length],b=Xn(p,x);if(s(p,x))continue;for(const y of f)!y.residential&&Tn(y,p,x,1.5)&&(y.residential=!0);if(b<6||t.length>=160||i<.5)continue;const g=(x[0]-p[0])/b,v=(x[1]-p[1])/b,w=y=>(y[0]-p[0])*g+(y[1]-p[1])*v,M=y=>Math.abs((y[0]-p[0])*v-(y[1]-p[1])*g)<1.5;if(t.some(y=>M(y.a)&&M(y.b)&&Math.min(w(y.a),w(y.b))<b&&Math.max(w(y.a),w(y.b))>0))continue;const z=Math.ceil(b/32),k=Math.min(3,b*.2)/b;for(let y=0;y<z&&(a(Io(p,x,y/z+k),Io(p,x,(y+1)/z-k),"hedge",!0),!(t.length>=160||i<.5));y++);}}return t}const Dr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),ga=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),va=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Fr(e,t,s,o,i,a){const r=a*a;for(const f of e){const l=f.b[0]-f.a[0],n=f.b[1]-f.a[1],c=Math.hypot(l,n);if(c<.4||Math.abs((l*o+n*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*l+(s-f.a[1])*n)/(c*c))),d=f.a[0]+l*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=r)return!0}return!1}function Ir(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const r=a.b[0]-a.a[0],f=a.b[1]-a.a[1],l=r*r+f*f;if(l<.01)continue;const n=((o-a.a[0])*r+(i-a.a[1])*f)/l;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Er(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let r=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||r<4)break;if(!f||f.bridge||f.tunnel||!Dr.has(f.roadClass)||ga.has(f.highway)||ga.has(f.subclass))continue;const l=Number(f.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=l*.5;for(let c=1;c<f.points.length&&a.length<96&&r>=4;c++){const u=f.points[c-1],d=f.points[c];if(!va(u)||!va(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const x=h/p,b=m/p,g=Math.max(1,Math.ceil(p/6));for(const v of[1,-1]){const w=-b*v,M=x*v,z=[];for(let k=0;k<g;k++){const y=k/g,S=(k+1)/g,C=(y+S)*.5,A=u[0]+h*C,U=u[1]+m*C;if(Math.max(Math.abs(A),Math.abs(U))>ht-4)continue;const j=Ir(s,f,v,A,U),D=i(A+w*n,U+M*n),P=i(A+w*(n+j+4.5),U+M*(n+j+4.5)),G=i(A+w*(n+j+9),U+M*(n+j+9));if(![D,P,G].every(Number.isFinite))continue;const N=G-D,X=P-D;let T=null,q=0,Y=0;if(N>=2&&X>=.65?(T="retaining",q=n+(j>0?j+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(N*10)/10))):N<=-2&&X<=-.65&&j===0&&(T="guardrail",q=n+.36,Y=.83),!T)continue;const J=A+w*q,ae=U+M*q;if(Fr(o,J,ae,x,b,2.4))continue;const fe=z[z.length-1];fe&&fe.kind===T&&Math.abs(fe.offsetDist-q)<.35&&Math.abs(fe.t1-y)<1e-6?(fe.t1=S,fe.height=Math.max(fe.height,Y)):z.push({t0:y,t1:S,kind:T,offsetDist:q,height:Y})}for(const k of z){if(a.length>=96||r<4)break;const y=(k.t1-k.t0)*p;if(y<4)continue;const S=Math.min(y,r),C=k.t0+S/p,A=[u[0]+h*k.t0+w*k.offsetDist,u[1]+m*k.t0+M*k.offsetDist],U=[u[0]+h*C+w*k.offsetDist,u[1]+m*C+M*k.offsetDist];r-=S,a.push({a:A,b:U,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function ms(e,t,s,o,i=[0,0],a,r=null){const f=jr(e),l=Rr(e),n=[],c=r?Er(e,r,f,l):[];if(!f.length&&!l.length&&!c.length)return n;const u=(y,S)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(S/2+.15):0,d=f.reduce((y,S)=>Math.max(y,S.width*.5+.75,u(S.normalA,S.width),u(S.normalB,S.width)),2),h=new Map,m=y=>Math.floor(y/14),p=e.full||e;let x=42e3,b=12e5;function g(y,S,C=!1,A=!1,U=!1,j=!1){const D=y.points;if(!D?.length)return;let P=1/0,G=1/0,N=-1/0,X=-1/0;for(const[Y,J]of D)P=Math.min(P,Y),N=Math.max(N,Y),G=Math.min(G,J),X=Math.max(X,J);const T=S+d,q={row:y,r:S,closed:C,gate:A,building:U,road:j,cost:D.length+(y.holes||[]).reduce((Y,J)=>Y+J.length,0)};for(let Y=m(P-T);Y<=m(N+T);Y++)for(let J=m(G-T);J<=m(X+T);J++){if(--x<0)return;const ae=Y*100+J;h.has(ae)||h.set(ae,[]),h.get(ae).push(q)}}for(const y of p.roads||[])y.bridge||g(y,Math.min(20,y.width/2||2.5)+.33,!1,!1,!1,!0);for(const y of p.buildings||[])g(y,.32,!0,!1,!0);for(const y of e.extra||[])g(y,.32,!0,!1,!0);for(const y of p.land||[])["water","beach"].includes(y.kind)&&g(y,.3,!0);for(const y of e.gates||[])g({points:[y]},2.5,!1,!0);const v=new Set;for(const y of e.roads||[])!y.bridge&&Ne(y,i,!1)<(y.width/2)**2&&v.add(y);const w=(y,S,C,A,U,j=!1,D="walk",P=S)=>{const[G,N]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+S>ht||Zo(e,y)||!v.has(C)&&Math.abs(G)<s/2+S+1&&Math.abs(N)<o/2+S+1)return!1;const X=D==="guardrail"||D==="retaining";for(const{row:T,r:q,closed:Y,gate:J,building:ae,road:fe,cost:ie}of h.get(m(y[0])*100+m(y[1]))||[]){if(T===C||J&&D==="walk"||j&&ae)continue;if((b-=ie)<0)return!1;const we=J?(T.points[0][0]-y[0])**2+(T.points[0][1]-y[1])**2:Ne(T,y,Y),ge=X&&fe?Math.max(.5,q-.33+P+.08):q+S;if(we<ge*ge&&!(U.length&&ur(T,A,U)))return!1}return!0},M=(y,S,C,A,U,j,D,P)=>{if(w(y,S,j,D,P))return C;if(!w(y,S,j,D,P,!0))return 0;const G=y[0]-A*(C*.5+.15),N=y[1]-U*(C*.5+.15),X=(h.get(m(y[0])*100+m(y[1]))||[]).filter(q=>q.building);for(const q of X)if((b-=q.cost)<0||Ne(q.row,[G,N],!0)<.22*.22)return 0;const T=[C,1.5,1.15,.85].filter((q,Y,J)=>q<=C&&(Y===0||J[Y-1]-q>.05));e:for(const q of T){const Y=(q+.15)*.5,J=G+A*Y,ae=N+U*Y;for(const fe of X){if((b-=fe.cost)<0)return 0;if(Ne(fe.row,[J,ae],!0)<(Y+.12)**2)continue e}return q}return 0};let z=9e3;function k(y){const{a:S,b:C,owner:A,kind:U="walk",residential:j,side:D,normalA:P,normalB:G}=y,N=y.width??(U==="hedge"?.76:j?.5:.24),X=C[0]-S[0],T=C[1]-S[1],q=Math.hypot(X,T);if(!(q>.05))return;const Y=Math.ceil(q/1.25),J=le=>[S[0]+X*le/Y,S[1]+T*le/Y],ae=U==="walk"?-T/q*(D||1):0,fe=U==="walk"?X/q*(D||1):0,ie=U==="walk"&&A?fr(y,a?.get(A),t,q):[],we=Math.hypot(N/2,q/(2*Y)),ge=u(P,N),ue=u(G,N),ze=ge&&!w(S,ge,A,0,ie,!1,U,N/2),F=ue&&!w(C,ue,A,q,ie,!1,U,N/2);let I=-1,ee=N;for(let le=0;le<=Y;le++){if(--z<0||b<0||x<0||n.length>=420)return;const W=le<Y&&!(le===0&&ze)&&!(le===Y-1&&F)?U==="walk"?M(J(le+.5),we,N,ae,fe,A,(le+.5)*q/Y,ie):w(J(le+.5),we,A,(le+.5)*q/Y,ie,!1,U,N/2)?N:0:0;if(W>0)I<0?(I=le,ee=W):W<ee&&(ee=W);else if(I>=0){if((le-I)*q/Y>=Math.min(q,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const re={a:J(I),b:J(le),kind:U,width:N,...y.height!=null?{height:y.height}:{},...y.agri?{agri:!0}:{},...y.stone?{stone:!0}:{},residential:j,side:D,dropA:I>0,dropB:le<Y,...U==="walk"&&ee<N-1e-6?{backLimit:ee-N*.5}:{},normalA:I===0?P:null,normalB:le===Y?G:null},L=I*q/Y;if(ie.length&&(re.bands=ie.filter(Q=>Q.hi+1.2>L&&Q.lo-1.2<le*q/Y).map(Q=>({lo:Q.lo-L,hi:Q.hi-L}))),U==="walk"&&(re.normalA||re.normalB)){const Q=$=>$?(X*$[0]+T*$[1])/q:0,_=D*(Q(re.normalB)-Q(re.normalA)),V=(le-I)*q/Y,E=re.backLimit??N/2;V+Math.min((-N/2-.15)*_,E*_)>.001?n.push(re):_<0&&re.dropA!==re.dropB&&!re.bands?.length&&(re.backLimit=Math.min(E,(V-.02)/-_),n.push(re))}else n.push(re)}I=-1,ee=N}}}for(const y of f)k(y);for(const{a:y,b:S,width:C}of n)g({points:[y,S]},C/2);for(const y of l)k(y);for(const y of c)k(y);return n}const mo=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function xa(e,t){const s=[],o=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.25))continue;let f=0;for(let l=1;l<a.points.length;l++){const[n,c]=a.points[l-1],[u,d]=a.points[l],h=Math.hypot(u-n,d-c);h<.01||(s.push({line:a,x:n,z:c,u,v:d,start:f,length:h,r,dx:(u-n)/h,dz:(d-c)/h,left:Math.min(n,u)-r,right:Math.max(n,u)+r,low:Math.min(c,d)-r,high:Math.max(c,d)+r}),f+=h)}}function i(a,r,f,l,n){const c=a.r>=mo(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(r,a.length)),d=(f.r+a.r*n+.55)/l,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const b=t.get(a.line)||[];b.push([m,p]),t.set(a.line,b)}if(!c)return;const x=o.get(a.line)||[];if(d>18){let b=Math.max(-r,-d),g=Math.min(a.length-r,d);const v=a.dx*f.dx+a.dz*f.dz;if(Math.abs(v)>1e-8){const w=(a.x+r*a.dx-f.x)*f.dx+(a.z+r*a.dz-f.z)*f.dz,M=a.r*l+.55,z=(-M-w)/v,k=(f.length+M-w)/v,y=(-.55-w)*v,S=(f.length+.55-w)*v,C=(f.r+.55)*l;b=Math.max(b,Math.min(z,k),Math.min(y,S)-C),g=Math.min(g,Math.max(z,k),Math.max(y,S)+C)}g>b&&(m=Math.min(m,a.start+r+b),p=Math.max(p,a.start+r+g))}x.push([m,p]),o.set(a.line,x)}s.sort((a,r)=>a.left-r.left);for(let a=0;a<s.length;a++){const r=s[a];for(let f=a+1;f<s.length&&s[f].left<=r.right;f++){const l=s[f];if(r.line===l.line||r.high<l.low||r.low>l.high||r.r<mo(r.line)&&l.r<mo(l.line)&&!t||r.line.bridge===!0!=(l.line.bridge===!0))continue;const n=r.dx*l.dz-r.dz*l.dx,c=Math.abs(n);if(c<.14)continue;const u=l.x-r.x,d=l.z-r.z,h=(u*l.dz-d*l.dx)/n,m=(u*r.dz-d*r.dx)/n,p=l.r+(r.line.roadClass&&l.line.roadClass?1.2:0),x=r.r+(r.line.roadClass&&l.line.roadClass?1.2:0);if(h<-p||h>r.length+p||m<-x||m>l.length+x)continue;const b=Math.abs(r.dx*l.dx+r.dz*l.dz);i(r,h,l,c,b),i(l,m,r,c,b)}}for(const a of o.values())a.sort((r,f)=>r[0]-f[0]);return o}const Eo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Lr=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function _r(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const r=(a?.width||0)/2;if(!(!a||a.bridge===!0||Eo.has(a.roadClass)||!(r>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[l,n]=a.points[f-1],[c,u]=a.points[f],d=Math.hypot(c-l,u-n);d<.05||s.push({line:a,x:l,y:n,dx:(c-l)/d,dy:(u-n)/d,len:d,r})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const r=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Eo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(r)||r.length<2)return a;let l=null;for(const c of[0,r.length-1]){const u=r[c],d=r[c===0?1:c-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const x=h/p,b=m/p;let g=!1,v=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),k=M.x+M.dx*z,y=M.y+M.dy*z,S=Math.hypot(k-u[0],y-u[1]);if(S<=.05){g=!0;break}if(S>M.r+1.8)continue;const C=x*M.dy-b*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],j=M.y-u[1],D=(U*M.dy-j*M.dx)/C,P=(U*b-j*x)/C,G=M.r+Math.max(2.4,f*.8);if(D<=0||D>G||P<-.8||P>M.len+.8)continue;const N=Math.max(0,Math.min(M.len,P)),X=D+Math.abs(P-N);X<w&&(w=X,v=[M.x+M.dx*N,M.y+M.dy*N])}!g&&v&&(l??=r.map(M=>[M[0],M[1]]),l[c]=v)}if(!l)return a;o=!0;const n={...a,points:l};return t?.set(a,n),n});return o?i:e}function Vr(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const a of e){const r=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Eo.has(a.roadClass)||Lr.has(a.surface)||/^grade[2-5]$/.test(a.tracktype)||!(r>=1.5)||!Array.isArray(a.points)||a.points.length<2)continue;const f=a.points.map(t);for(let l=1;l<f.length;l++){const[n,c]=f[l-1],[u,d]=f[l],h=Math.hypot(u-n,d-c);h>=1.2&&s.push({line:a,x:n,z:c,u,v:d,len:h,r,dx:(u-n)/h,dz:(d-c)/h})}}if(s.length<2)return[];const o=[],i=new Set;for(let a=0;a<s.length&&o.length<72;a++){const r=s[a];for(let f=a+1;f<s.length&&o.length<72;f++){const l=s[f];if(r.line===l.line)continue;const n=r.dx*l.dz-r.dz*l.dx;if(Math.abs(n)<.32)continue;const u=l.x-r.x,d=l.z-r.z,h=(u*l.dz-d*l.dx)/n,m=(u*r.dz-d*r.dx)/n;if(h<-l.r*.6||h>r.len+l.r*.6||m<-r.r*.6||m>l.len+r.r*.6)continue;const p=r.x+r.dx*Math.max(0,Math.min(r.len,h)),x=r.z+r.dz*Math.max(0,Math.min(r.len,h)),b=[];if(h>1.4&&b.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:h}),r.len-h>1.4&&b.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-h}),m>1.4&&b.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:m}),l.len-m>1.4&&b.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-m}),!(b.length<2)){for(const g of b)g.ang=Math.atan2(g.dz,g.dx);b.sort((g,v)=>g.ang-v.ang);for(let g=0;g<b.length&&o.length<72;g++){const v=b[g],w=b[(g+1)%b.length];if(v.line===w.line)continue;let M=w.ang-v.ang;if(M<=0&&(M+=Math.PI*2),M<.48||M>2.62)continue;const z=Math.round(p*2)+":"+Math.round(x*2)+":"+Math.round(v.ang*20)+":"+Math.round(w.ang*20);if(i.has(z))continue;const k=Math.sin(M),y=Math.cos(M),S=(w.r+v.r*y)/k,C=(v.r+w.r*y)/k,A=Math.min(4.6,Math.max(1.8,Math.min(v.r,w.r)*.9)),U=A/Math.tan(M/2);if(S+U>v.avail+1.2||C+U>w.avail+1.2)continue;i.add(z);const j=[-v.dz,v.dx],D=p+v.dx*S+j[0]*v.r,P=x+v.dz*S+j[1]*v.r,G=D+v.dx*U,N=P+v.dz*U,X=D+w.dx*U,T=P+w.dz*U,q=G+j[0]*A,Y=N+j[1]*A,J=Math.atan2(N-Y,G-q);let ae=Math.atan2(T-Y,X-q)-J;for(;ae>Math.PI;)ae-=Math.PI*2;for(;ae<-Math.PI;)ae+=Math.PI*2;const fe=4,ie=[];for(let F=0;F<=fe;F++){const I=J+ae*F/fe;ie.push([q+Math.cos(I)*A,Y+Math.sin(I)*A])}const we=D+(p-D)*.12,ge=P+(x-P)*.12,ue=v.r<=w.r?v.line:w.line,ze=[];for(let F=0;F<fe;F++)ze.push([[we,.1192,ge],[ie[F][0],.1192,ie[F][1]],[ie[F+1][0],.1192,ie[F+1][1]]]);o.push({line:ue,tris:ze})}}}}return o}function gs(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,r]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),l=Math.min(1,(r-t)/s);l<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=l:o.push([Math.max(i,f),l,0]),i=l)}return i<1&&o.push([i,1,1]),o}function vs(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],r=e[o-1],f=e[o+1],l=i-r[0],n=a-r[1],c=f[0]-i,u=f[1]-a,d=Math.hypot(l,n),h=Math.hypot(c,u);if(Math.min(d,h)<.01)continue;const m=1+(l*c+n*u)/(d*h);m<.5||t*Math.abs(l*u-n*c)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(l/d+c/h)/m])}return s}const Tr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Nr(e,t,s){const o=e.points;if(e.bridge||!Tr.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const r=[o[0]];let f=0;for(let l=1;l<o.length-1;l++){const n=o[l],[c,u]=n,d=c-o[l-1][0],h=u-o[l-1][1],m=o[l+1][0]-c,p=o[l+1][1]-u,x=Math.hypot(d,h),b=Math.hypot(m,p);f+=x;const g=Math.atan2(d*p-h*m,d*m+h*p),v=Math.abs(g);if(v<.045||v>1.96||Math.min(x,b)<.85){r.push(n);continue}const w=Math.tan(v/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(x,b)/w,Math.min(3.4,i*.29)/(1-Math.cos(v/2))),z=M*w,k=Math.max(3,Math.ceil(v/.063));if(M<a+3.2||k>s.left||t?.some(([j,D])=>j<f+z&&D>f-z)){r.push(n);continue}const y=d/x,S=h/x,C=Math.sign(g),A=c-y*z,U=u-S*z;r.push([A,U]);for(let j=1;j<k;j++){const D=v*j/k,P=M*Math.sin(D),G=C*M*(1-Math.cos(D));r.push([A+y*P-S*G,U+S*P+y*G])}r.push([c+z*m/b,u+z*p/b]),s.left-=k}return r.push(o.at(-1)),r.length===o.length?e:{...e,points:r}}function Lo(e){const t=lr(e),s=new Map,o=_r(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,r=xa(i.roads,a),f={left:640},l=i.roads.map((c,u)=>{const d=Nr(c,a.get(c),f);return d!==c&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:r};const n={...t,roads:l};return t.full&&(n.full={...t.full,roads:t.full.roads.map(c=>s.get(c)||c)}),{visual:n,junctions:xa(l)}}const It=1024,go=It/2;let ba;function Wr(){const e=new Uint8Array(It*It*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let r=function(n,c,u,d,h,m){const p=Math.cos(h),x=Math.sin(h),b=Math.ceil(Math.abs(p*u)+Math.abs(x*d)),g=Math.ceil(Math.abs(x*u)+Math.abs(p*d)),v=1/(u*u),w=1/(d*d);for(let M=Math.max(4,Math.floor(c)-g);M<=Math.min(go-5,c+g);M++){const z=M-c;for(let k=Math.max(4,Math.floor(n)-b);k<=Math.min(go-5,n+b);k++){const y=k-n,S=p*y+x*z,C=p*z-x*y;if(S*S*v+C*C*w>1)continue;const A=(a+M*It+k)*4;m&&M>(i?54:88)?(e[A]=Math.min(225,Math.max(e[A],m*(C>0?1.04:.84))),e[A+2]=255):m||(e[A+1]=255),e[A+3]=255}}},f=function(n,c,u,d,h,m){const p=Math.cos(u)*d,x=Math.sin(u)*d;if(r(n+p*.5,c+x*.5,d*.56,h,u,0),n+=p,c+=x,m>0){const b=(s()-.5)*.52+(Math.PI/2-u)*.28;for(let g=-1;g<=1;g++){const v=u+b+g*(.48+s()*.6),w=g===0?.75+s()*.12:.55+s()*.24;f(n-g*g*p*.19,c-g*g*x*.19,v,d*w,h*.7,m-1)}}if(m<=2){const b=76+s()*66+.035*c;for(let g=0;g<(m?9:19);g++){const v=s()*6.283,w=Math.sqrt(s())*(m?16:27),M=3.2+s()*4.8;r(n+Math.cos(v)*w,c+Math.sin(v)*w,M,M*(.34+.28*s()),v+s()*.8,b*(.58+s()*.58))}}},l=function(n,c,u,d,h,m){const p=Math.cos(u)*d,x=Math.sin(u)*d;r(n+p*.5,c+x*.5,d*.55,h,u,0);const b=n+p,g=c+x;if(m>0){const v=m>=3?3:2;for(let w=0;w<v;w++){const M=(w+.35)/v,z=n+p*M,k=c+x*M;for(const y of[-1,1]){const S=u+y*(.72+.28*s())+(s()-.5)*.18;l(z,k,S,d*(.54-.12*M)*(1+.18*s()),h*.66,m-1)}}l(b,g,u+(s()-.5)*.16,d*(.64+.1*s()),h*.72,m-1)}if(m<=2){const v=68+s()*58+.032*g,w=m?14:26;for(let M=0;M<w;M++){const z=u+(s()-.5)*2.35,k=Math.sqrt(s())*(m?14:23),y=5.5+s()*6.5;r(b+Math.cos(z)*k,g+Math.sin(z)*k,y,y*(.14+.09*s()),z,v*(.54+s()*.54))}}};const i=o>=2,a=go*((o&1)+(o>>1)*It);if(i){l(256,10,1.57+(s()-.5)*.08,132,6.5,4);for(const n of[-1,1])l(256,52,1.57+n*(.78+.22*s()),92+s()*16,4.2,3)}else{f(256,6,1.57+(s()-.5)*.2,115,6,5);for(const n of[-1,1])f(256,56,1.57+n*(.64+.34*s()),85+s()*15,4,4)}}return e}function xs(){ba??=Wr();const e=new an(ba,It,It);return e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=St,e.needsUpdate=!0,e}const Or=new Be(7231815),Gr=new Be(7886916),Hr=[4877107,5798203,4152878,5337399].map(e=>new Be(e)),qr=[3694395,4549955,3167542].map(e=>new Be(e)),vo=2*Math.PI,_o=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Vo(e,t,s,o,i,a,r,f=0,l=null){const{pos:n,rgb:c,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const x=l===!0||p()<(r?.46:.24)&&l!==!1,b=x?qr:Hr,g=b[Math.floor(p()*b.length)],v=x?Gr:Or,w=o*(x?3.35+.75*p():2.78+.82*p()),M=a+vo*p();e.shadows.push({x:t,z:s,r:o,h:w,evergreen:x});function z(C,A,U,j,D,P,G,N,X,T,q){return n.push(t+C,f+A,s+U),u.push(j,D,P),c.push(G.r*N,G.g*N,G.b*N),d.push(X,T,q),n.length/3-1}function k(C){h.push(C,C+1,C+2,C+2,C+3,C)}const y=n.length/3,S=x?w*.82:w*.68;for(let C=0;C<6;C++){const A=M+C*vo/6,U=Math.cos(A),j=Math.sin(A);z(.072*o*U,0,.072*o*j,U,0,j,v,.52,C,0,-1),z((x?.018:.022)*o*U,S,(x?.018:.022)*o*j,U,0,j,v,.82,C,S,-1);const D=y+C*2,P=y+(C+1)%6*2;h.push(D,D+1,P,D+1,P+1,P)}for(let C=0;C<10;C++){const A=M+2.39996*C,U=Math.cos(A),j=Math.sin(A),D=C/9,P=x?w*(.18+.54*D):w*(.245+.21*D),G=x?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),N=o*Math.sqrt(Math.max(.04,1-G*G))*(x?.62*(1-.42*D):.92),X=x?Math.min(w*1.02,P+w*(.28-.08*D)+.06*w*(p()-.5)):w*(.7+.31*D+.19*(p()-.5)),T=o*G;if(C<5){const J=n.length/3;for(let ae=0;ae<3;ae++){const fe=A+vo*ae/3,ie=Math.cos(fe),we=Math.sin(fe);z(o*.042*ie,P,o*.042*we,ie,0,we,v,.66,ae,P,-1)}z(U*T*.72,P+(X-P)*.72,j*T*.72,U,0,j,v,.72,1,X,-1),h.push(J,J+1,J+3,J+1,J+2,J+3,J+2,J,J+3)}const q=(x?2:0)+Math.floor(p()*2),Y=(r?.78:.86)*(.72+.28*p());k(n.length/3);for(const[J,ae]of[[-1,0],[1,0],[1,1],[-1,1]]){const fe=x&&ae>0?.52:1,ie=U*T*ae-j*N*J*fe,we=j*T*ae+U*N*J*fe,ge=(q%2+.5+.496*J)*.5,ue=(Math.floor(q/2)+.004+.992*ae)*.5,ze=Math.min(.92,Y*(.34+.48*ae+.12*D));z(ie,P+(X-P)*ae,we,U*.82-j*J,-.12+.78*ae,j*.82+U*J,g,ze,ge,ue,x?1:0)}}}function To(e,t,s,o){if(!s.pos.length)return;const i=new pt;for(const[l,n]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(l,new Ge(n,3));i.setIndex(s.index);const a=new Lt({side:Nt,vertexColors:!0}),r=xs();a.addEventListener("dispose",()=>r.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v2",a.onBeforeCompile=l=>{l.uniforms.seasonTint={value:o},l.uniforms.sprays={value:r},l.uniforms.leafSeason=e.userData.leafSeason,l.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const f=new rt(i,a);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(f)}const Xr={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Yr=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),Kr=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),$r=new Set(["motorway","trunk","primary","secondary","tertiary"]),Zr=new Set(["driveway","parking_aisle","alley"]);function bs(e={}){const t=e.roadClass,s=t==="track",o=Kr.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,r]=Xr[Yr.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=$r.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Zr.has(e.service),m=a===1&&!(l>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&l<2,p=!!e.tracktype&&!n&&l<2,x=t==="service"&&l<2;let b=0;!f&&!o&&!s&&!h&&!m&&!p&&!x&&l!==1&&(l>=2?b=!n&&!u&&d>0&&d<4.5?0:l:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?b=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):b=2));const g=b?u?2:1:0;return{surface:a,base:r,natural:f,track:s,walk:o,lanes:b,flow:g,centerline:b>=2&&g===1,edgeLine:b>=2&&(d>=5||n)}}function Jr(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:r,flow:f}=bs(e),l=new Be(s);t===0&&!e.surface&&(i||a)&&l.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,c=n<.45?l.clone().multiplyScalar(.69):new Be(8948104);return{paving:l,curb:c,margin:n,info:[t,r,f,a?2:i?1:0]}}function Qr(){const e=[];return{startRoad(t,s){const o=Jr(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:r}=e[i],f=e[i+1]?.first??s;for(let l=a;l<f;l++)o.set(r,l*4)}t.setAttribute("roadInfo",new $a(o,4)),e.length=0}}}const el=`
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
`,tl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],nl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ol(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=tl.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,r,f,l]=s[0];return{id:o,shell:i,accent:a,roof:r,stripe:f,signHeight:l,rise:1,...nl.get(t)}}function Yn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function al(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[a],l=e[i][0]-r,n=e[i][1]-f,c=Math.hypot(l,n),u=Yn(c);if(u<6||u>=16||Math.abs(l*t+n*s)>=c*.4)continue;const d=Math.sign(l*s-n*t),h=d*((r+l*.5)*t+(f+n*.5)*s)+c*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const sl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],il=[8424592,9606806,7572872,8750981,9605258],it=e=>e-Math.floor(e),ya=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],wa=[11779783,14209472,5600922,10661817,6587043],rl=[4023178,5858672,8359062,4287326],ll=[9656905,8281418,10252884],cl=[14275267,13353131,13816524],fl=[4936024,8277308,4152954,7107191],ul=[12696496,11183257,7764865,9335139,11906721],dl=[7830913,8685704,7173241],hl=[13813942,13221545,10841435],pl=[6187891,7886410],ml=[9195843,8214346,12170151],gl=[4935767,7030846],vl=[13025975,11647681,10331821],xl=[4023174,4287317,8014911];function bl(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(it(t*17.31)*f.length))],r=f=>f[Math.min(f.length-1,Math.floor(it(t*11.73)*f.length))];if(e===Pe.factory||e===Pe.warehouse){const f=e===Pe.warehouse?Math.floor(it(t*13.7)*4):Math.floor(it(t*17.31)*wa.length);return{shell:wa[f],roof:r(rl)}}if(e===Pe.house){const f=it(t*3.7)<.52;return{shell:a(f?ll:cl),roof:r(fl)}}return e===Pe.shop?{shell:a(ul),roof:r(dl)}:e===Pe.school?{shell:a(hl),roof:r(pl)}:e===Pe.religious?{shell:a(ml),roof:r(gl)}:e===Pe.greenhouse?{shell:13293272,roof:12372686}:e===Pe.barn?{shell:a(vl),roof:r(xl)}:e===Pe.civic?{shell:a([12894391,11843772,12365730]),roof:r([7239808,8159877])}:{shell:s,roof:o}}const No=1e-9,ys=e=>e>=17-No;function yl(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!ys(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,f=-1/0,l=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;r=Math.min(r,m),f=Math.max(f,m),l=Math.min(l,p),n=Math.max(n,p)}const c=f-r,u=n-l;return u>=8-No&&o>=c*.85-No&&Math.abs(Pt(e))>=1.8*c*u?o:0}function wl(e,t,s){let o=1/0,i=1/0,a=0,r=1,f=0;for(let x=0,b=e.length-1;x<e.length;b=x++){const[g,v]=e[x],w=g-e[b][0],M=v-e[b][1];o=Math.min(o,g),i=Math.min(i,v);const z=Math.hypot(w,M);if(!z||z<a)continue;const k=w<0||w===0&&M<0?-1:1,y=w*k/z,S=M*k/z;(z>a||y>r||y===r&&S>f)&&(a=z,r=y||0,f=S||0)}const l=it(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=it(l*23.37),c=yl(e,s,t,a,r,f),u=s?.residential?5:c?4:s?.floors?1:t<10&&ys(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(it(l*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:il[Math.floor(it(l*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*it(l*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let x=0;for(const M of s.sign)x=Math.imul(x,31)+M.charCodeAt(0)>>>0;const b=ol(s.sign);if(b)return{kind:u,seed:it(x*.61803398875),pitch:3.8,levels:p,ux:r,uy:f,design:b,shell:b.shell,accent:b.accent,roof:b.roof};const[g,v,w]=ya[x%ya.length];return{kind:u,seed:it(x*.61803398875),pitch:3.8,levels:p,roof:w,shell:g,accent:v,ux:r,uy:f}}return s?.levels?{kind:u,seed:l,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:r,uy:f}:{kind:u,seed:l,pitch:m,levels:p,roof:h,shell:sl[u-1][d],ux:r,uy:f,hall:c}}const Ml=`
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
`,kl=`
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
`;function Sl(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const l=new Yo({vertexColors:!0,side:Nt,roughness:f?.98:.8});return l.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",l.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?el:Ml)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${kl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=i(!0),r=i(!1);return{road:a,wall:r,...Qr(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function ws(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const r=new Zn(i),f=new Xo({map:r,transparent:!0,depthWrite:!1,color:924456}),l=new rt(new nn(o,o),f);l.position.y=.145,l.rotation.x=-Math.PI/2,l.renderOrder=4,l.userData.siteBackdrop=!0,l.userData.__noGtao=!0;let n="",c;function u(d,h,m,p){c=[d,h,m,p];const[x,b,g]=m?.dir||[.42,.76,-.35],v=-x/Math.max(b,.26),w=-g/Math.max(b,.26),M=[v.toFixed(2),w.toFixed(2),h,d,p].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:k,owner:y}of e){if(y?.mesh?.visible===!1)continue;const S=v*k,C=w*k;for(let A=0,U=z.length-1;A<z.length;U=A++){const[j,D]=z[U],[P,G]=z[A];(P-j)*C-(G-D)*S<=0||(a.moveTo(j,D),a.lineTo(P,G),a.lineTo(P+S,G+C),a.lineTo(j+S,D+C),a.closePath())}}a.fill();for(const{x:z,z:k,r:y,h:S,evergreen:C}of t){const A=v*S*.66,U=w*S*.66;if(!(Math.abs(z)>o/2+30||Math.abs(k)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,k,.46*y,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:d==="clear"?.117:.057)*(p==="winter"&&!C?.3:1);for(let j=0;j<5;j++){const D=j*2.4+z,P=j?.43*y:0;a.beginPath(),a.arc(z+A*(.83+.09*j)+P*Math.cos(D),k+U*(.83+.09*j)+P*Math.sin(D),y*(j?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:k}of e)if(k?.mesh?.visible!==!1){a.beginPath();for(const[y,S]of z)a.lineTo(y,S);a.closePath();for(const[y,S]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=y,a.globalAlpha=S,a.stroke()}r.needsUpdate=!0}}return{mesh:l,paint:u,refresh(){c&&(n="",u(...c))},dispose(){l.geometry.dispose(),f.dispose(),r.dispose()}}}const ut=256;let Ma;function zl(){const e=new Uint8Array(ut*ut*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*ut,a=s()*ut,r=4+s()*9,f=115+s()*112,l=40+155*s();for(let n=Math.floor(a-r);n<=a+r;n++)for(let c=Math.floor(i-r);c<=i+r;c++){const u=(c-i)/r,d=(n-a)/r,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+ut)%ut*ut+(c+ut)%ut),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=l}}return e}function Ms(){Ma??=zl();const e=new an(Ma,ut,ut);return e.wrapS=e.wrapT=Mn,e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=St,e.needsUpdate=!0,e}const ka={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function ks(e,t){const s=new Qe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(ka[a]||ka.summer),r==="snow"?s.lerp(new Qe(1.16,1.18,1.22),.42):r==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=Ms(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Ss=1520,dt=1024,gn=dt/Ss,xo=new WeakMap;function Cl(e){const t=new Uint8Array(dt*dt);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*gn*.5));for(let r=1;r<o.length;r++){let[f,l]=o[r-1],[n,c]=o[r];const u=Math.abs(n-f)<Math.abs(c-l);u&&([f,l]=[l,f],[n,c]=[c,n]),f>n&&([f,l,n,c]=[n,c,f,l]);const d=(n-f)*gn,h=(c-l)*gn;if(!(d>0))continue;const m=d*d+h*h;f=f*gn+(dt-1)/2,l=l*gn+(dt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),x=Math.min(dt-1,f+d+a+1);for(let b=p;b<=x;b++){const g=l+h*Math.min(1,Math.max(0,(b-f)/d)),v=(a+1)*1.415,w=Math.max(0,Math.ceil(g-v)),M=Math.min(dt-1,g+v);for(let z=w;z<=M;z++){if(--s<0)return null;const k=Math.max(0,Math.min(1,((b-f)*d+(z-l)*h)/m)),y=Math.sqrt((b-f-d*k)**2+(z-l-h*k)**2),S=u?b*dt+z:z*dt+b;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-y))))}}}}return t}function Al(e){if(!e?.length)return null;xo.has(e)||xo.set(e,Cl(e));const t=xo.get(e);if(!t)return null;const s=new an(t,dt,dt,Za);return s.generateMipmaps=!0,s.minFilter=Tt,s.magFilter=St,s.needsUpdate=!0,s}function jl(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),r=s*Math.PI/180,f=Math.cos(r),l=Math.sin(r),n=t?.coverGrid;if(n)for(let c=0;c<i.count;c++){const u=i.getX(c),d=i.getY(c),h=o[0]+u*f+d*l,m=o[1]-u*l+d*f;a[3*c]=Math.round(_t(n,h,m)*255),a[3*c+1]=Math.round(_t(n,h,m,"field")*255),a[3*c+2]=Math.round(_t(n,h,m,"grass")*255)}e.setAttribute("siteCover",new sn(a,3,!0))}function Ul(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const r=Math.floor(a/o),f=a%o,l=t.getZ(a),n=t.getX(a),c=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const b=d*(p===0?1:p===1?3:8),g=a+b*o,v=a+b;r+b>=0&&r+b<i&&(h=Math.max(h,(t.getZ(g)-l)/Math.abs(t.getX(g)-n))),f+b>=0&&f+b<o&&(m=Math.max(m,(t.getZ(v)-l)/Math.abs(t.getY(v)-c)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new sn(s,1,!0))}const Sa={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},za={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Pl=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Bl=`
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
    float street=texture2D(siteRoad,en/${Ss}.+.5).r;
    float tail=smoothstep(${ht-12}.,${ht}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${yi}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*wi).toFixed(3)};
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
`;function Rl(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:r,weather:f="clear",season:l="summer",night:n,sun:c,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();Ul(a);const x=Al(i?.distantRoads),b=Ms(),g=d*Math.PI/180,v=new Float32Array([Math.cos(g),Math.sin(g),...h]),w=S=>{const C=new Be(S);return f==="snow"&&C.lerp(new Be(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Be(3687519)),{value:C}},[M,z,k,y]=(Sa[l]||Sa.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(S,C){m.onBeforeCompile.call(this,S,C),Object.assign(S.uniforms,{siteRoad:{value:x},sitePaving:w(7567226),siteShore:{value:r||null},siteSand:w(14929832),siteGrid:{value:v},siteFoliage:{value:b},siteNoise:{value:o},sitePad:{value:new Ut(t/2,s/2)},siteSunDir:u||{value:new Qe(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:k,siteSoil:y,siteHaze:{value:new Be(as(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:za[f]??za.clear}}),S.vertexShader=Pl+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=Bl+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),x?.dispose(),b.dispose(),p.dispose()}}const on=480,Ca=32;function zs(e,t){const s=[0];for(let o=t;o<e&&o<=on;o+=t)s.push(o);for(let o=on+Ca;o<e&&o<=2080;o+=Ca)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function Aa(e,t,s,o){if(!e?.length)return null;const i=zs(2112,o),a=i.length,r=new Uint8Array(a*a),f=l=>{let n=0,c=a-1;for(;c-n>1;){const u=n+c>>1;i[u]<=l?n=u:c=u}return n};for(const l of e){const n=Array.from({length:a},()=>[]);for(const c of[l.points,...l.holes||[]]){if(!c?.length)continue;let[u,d]=Vt(c.at(-1),s,t);for(const h of c){const[m,p]=Vt(h,s,t),x=Math.min(d,p),b=Math.max(d,p),g=v=>d===p?u:u+(m-u)*(v-d)/(p-d);for(let v=f(x),w=f(b);v<=w;v++){const M=i[v];x<=M&&M<b&&n[v].push(g(M));const z=d===p?u:g(Math.max(x,M)),k=d===p?m:g(Math.min(b,i[v+1]));if(Math.max(z,k)<i[0]||Math.min(z,k)>i.at(-1)||x>i.at(-1)||b<i[0])continue;const y=f(Math.min(z,k)),S=f(Math.max(z,k))+1;for(let C=y;C<=S;C++)r[v*a+C]=r[(v+1)*a+C]=1}u=m,d=p}}n.forEach((c,u)=>{c.sort((d,h)=>d-h);for(let d=1;d<c.length;d+=2){const h=f(c[d-1]),m=f(c[d]);for(let p=h;p<=m;p++)i[p]>=c[d-1]&&i[p]<=c[d]&&(r[u*a+p]=1)}})}return(l,n)=>!!r[f(n)*a+f(l)]}function Dl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,r,f=!1)=>{const l=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-r)*s/(e.north-e.south));if(l<0||l>=s||n<0||n>=s)return!1;const c=4*(l+n*s),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function Fl(e,t){const s=new Map,o=r=>Math.floor(r/48);function i(r,f=0,l=!1){if(!r.points?.length)return;let n=1/0,c=1/0,u=-1/0,d=-1/0;for(const[p,x]of r.points)n=Math.min(n,p),u=Math.max(u,p),c=Math.min(c,x),d=Math.max(d,x);const h=f+5,m={item:r,radius:f,road:l};for(let p=o(Math.max(n-h,e[0]-t));p<=o(Math.min(u+h,e[0]+t));p++)for(let x=o(Math.max(c-h,e[1]-t));x<=o(Math.min(d+h,e[1]+t));x++){const b=p*1e4+x;s.has(b)||s.set(b,[]),s.get(b).push(m)}}return{add:i,blocked:(r,f)=>s.get(o(r[0])*1e4+o(r[1]))?.some(({item:l,radius:n,road:c})=>Ne(l,r,!c)<(n+f+.65)**2)}}function Wo(e,t=_s){const s=new Lt({color:e,side:t});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function Il(e){const t=Wo(16777215),s=t.onBeforeCompile,o=xs();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v2":"horizon-crowns-v3",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:o},i.uniforms.canopyRange={value:e||3200},e&&(i.fragmentShader=i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),i.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},t}function El({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a=0,d:r=0,atlas:f,renderer:l,season:n,weather:c}={}){const u=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||u>=2||l?.capabilities?.maxTextureSize<1024)return null;const d=u>0||l?.capabilities?.maxTextureSize<2048,h=e.full||e,m=[...h.roads||e.roads||[],...e.distantRoads||[]],p=(e.forestLots||[]).filter(L=>L?.points?.length),x=h.land||e.land||[],b=[...x.filter(L=>L.kind==="wood"&&L.points?.length),...p],g=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],v=!!(s?.connected&&typeof t?.elevation=="function"),w=v&&g.length>0||p.length>0,{add:M,blocked:z}=Fl(i,v?1800:601);for(const L of g)M(L);for(const L of[...x,...e.distantBeach||[],...t?.coast||[]])(!L.kind||L.kind==="water"||L.kind==="beach"||L.ocean)&&M(L,3);for(const L of m)M(L,(L.width||5)/2,!0);const k=L=>Vt(L,o,i),y=([L,Q])=>Math.hypot(L-i[0],Q-i[1]),S=(L,Q,_=600)=>{if(y(L)<140+Q||y(L)>_-Q||Zo(e,L)||z(L,Q))return;const[V,E]=k(L);if(Math.abs(V)<a/2+Q+15&&Math.abs(E)<r/2+Q+15)return;const $=s?.(V,E)??0;if(Number.isFinite($))return[V,$,E]},C=new rn,A=[],U=[],j=[],D=[],P=[];C.name="원경 · 수목과 전주 위치 추정",C.position.set(a/2,0,r/2),C.scale.x=-1,C.userData.siteBackdrop=!0;let G=419;const N=()=>(G=G*16807%2147483647)/2147483647,X=Dl(f?.far),T=n==="winter"?[6840916,5726544,6249549]:n==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],q=[3826754,4550988,3365435,4880208],Y=()=>{const L=Math.floor(A.length/2)%2===1,Q=L?q:T;return{isConifer:L,color:new Be(Q[Math.floor(N()*Q.length)]).multiplyScalar(.82+N()*.2)}},J=d?w?880:245:w?3e3:680,ae=f?.far,fe=(L,Q)=>!!(ae&&L>=ae.west&&L<=ae.east&&Q>=ae.south&&Q<=ae.north),ie=(L,Q)=>{if(!s)return 0;const[_,V]=k([L,Q]),E=s(_+12,V),$=s(_-12,V),K=s(_,V+12),oe=s(_,V-12);return[E,$,K,oe].every(Number.isFinite)?Math.hypot(E-$,K-oe)/24:0},we=(L,Q)=>{if(!s)return 0;const[_,V]=k([L,Q]),E=s(_,V);return Number.isFinite(E)?E:0},ge=(L,Q)=>{const _=ie(L,Q)>=.12;return!!(_t(e.coverGrid,L,Q)>.5||X?.(L,Q,_)||Math.max(Math.abs(L),Math.abs(Q))<620&&b.some(V=>Ne(V,[L,Q],!0)===0)||w&&!fe(L,Q)&&_&&we(L,Q)>12&&_t(e.coverGrid,L,Q,"field")<.3)},ue=w?24:9;function ze(L,Q=600){if(P.length>=J)return;const _=Q>600&&y(L)>480,V=(_?2.75:2.15)+N()*(_?2.45:2.1),E=S(L,V,Q);if(!E||P.some(he=>(L[0]-he[0])**2+(L[1]-he[1])**2<(Q>600?ue:9)))return;P.push(L);const{isConifer:$,color:K}=Y(),[oe,de,se]=E,B=V*($?2.8+N()*1.35:2.3+N()*1.35),O=N()*Math.PI*2;A.push([oe,de+B*.5,se,V*($?1.82:2.12),B,1,O,K]),Q<=600&&U.push([oe,de+B*.17-.3,se,.2,B*.35+.6,.2,O,4932411])}if(v&&(X||e.coverGrid?.length||p.length)){const L=d?84:160;for(let Q=0;Q<L;Q++){const _=Q*2*Math.PI/L,V=Math.cos(_),E=Math.sin(_);let $=-1/0,K;const oe=[];for(let se=180;se<1740;se+=d?60:32){const B=[i[0]+se*V,i[1]+se*E];if(!ge(...B))continue;const O=S(B,6,1800);if(!O)continue;const he=(O[1]+10)/se;he>$&&($=he,K=B),w&&se<1580&&O[1]>8&&oe.length<11&&ie(...B)>=.105&&oe.push(B)}const de=K?[K,...oe]:oe;for(const se of de){const B=se===K?d?3:4:d?1:2;for(let O=0;O<B&&P.length<J;O++){const he=(O-(B-1)/2)*8,ce=N()*10-5,H=[se[0]-E*he+V*ce,se[1]+V*he+E*ce];if(!ge(...H))continue;const te=S(H,6,1800);if(!te)continue;const{isConifer:pe,color:ne}=Y(),[ke,Ce,xe]=te,Se=11.5+N()*10;A.push([ke,Ce+Se*.45,xe,(pe?7.8:9.4)+N()*2.8,Se,1,0,ne]),P.push(H)}}}}const F=P.length,I=w?3800:2300;if(X||b.length||e.coverGrid?.length)for(let L=0;L<I&&P.length<J;L++){const Q=L*2.39996323,_=145+450*N(),V=i[0]+_*Math.cos(Q),E=i[1]+_*Math.sin(Q);if(!ge(V,E))continue;const $=3+Math.floor((w?9:7)*N());for(let K=0;K<$;K++){const oe=V+N()*34-17,de=E+N()*24-12;ge(oe,de)&&ze([oe,de])}}if(w)for(let L=0;L<5400&&P.length<J;L++){const Q=(L+317)*2.39996323,_=220+1360*Math.sqrt(N()),V=i[0]+_*Math.cos(Q),E=i[1]+_*Math.sin(Q);if(ie(V,E)<.1||we(V,E)<=8||!ge(V,E))continue;const $=2+Math.floor(4*N());for(let K=0;K<$&&P.length<J;K++){const oe=V+N()*36-18,de=E+N()*36-18;ie(oe,de)>=.095&&ge(oe,de)&&ze([oe,de],1650)}}for(const L of Bo(m)){if(D.length>=(d?28:70))break;const Q=L.width||5;if(L.bridge||L.tunnel||["motorway","trunk","path"].includes(L.roadClass)||Q<3||Q>17||!L.points?.length)continue;let _=18+N()*16;for(let V=1;V<L.points.length;V++){const[E,$]=L.points[V-1],K=L.points[V][0]-E,oe=L.points[V][1]-$,de=Math.hypot(K,oe);if(de>0&&de<3e3){for(;_<de&&!(D.length>=(d?28:70));_+=37+N()*8){const se=Q/2+2.35,B=[E+(_*K-se*oe)/de,$+(_*oe+se*K)/de],O=S(B,1.23);if(!O||D.some(ne=>Math.hypot(ne[0]-B[0],ne[1]-B[1])<28))continue;D.push(B);const[he,ce,H]=O,te=10+N()*1.8,pe=Math.PI/2-Math.atan2(oe,K)-o*Math.PI/180;j.push([he,ce+te*.5-.35,H,.34,te+.7,.34,pe,7960171]),U.push([he,ce+te-.6,H,2.3,.22,.22,pe,5262920])}_-=de}}}function ee(L,Q){L.name=Q,L.userData.siteBackdrop=L.userData.__noGtao=!0,L.onBeforeRender=(_,V,E)=>{L.geometry.setDrawRange(0,E.matrixWorld.elements[13]>=56?0:1/0)},C.add(L)}function le(L,Q,_,V=Wo(16777215)){const E=new Qt(Q,V,L.length),$=new Ko,K=new Be;L.forEach(([oe,de,se,B,O,he,ce,H],te)=>{$.position.set(oe,de,se),$.scale.set(B,O,he),$.rotation.y=ce,$.updateMatrix(),E.setMatrixAt(te,$.matrix),E.setColorAt(te,K.set(H))}),ee(E,_)}const be={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};A.length&&le(A,new nn,"원경 수관",Il(v?be[c]??be.clear:0)),j.length&&le(j,new Uo(.5,.5,1,16),"원경 전주 몸통"),U.length&&le(U,new jo,"원경 줄기와 전주");const W=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),re=[];for(const L of g){if(re.length>(d?3500:9600))break;if(W.has(L)||!(L.height>0&&L.height<=650)||!L.points?.length||L.points.some($=>y($)<140||y($)>600))continue;const Q=Bt(L,k,96);if(!Q)continue;const _=Q.rings.flat(),V=_.map(([$,K])=>s?.($,K)??0),E=V.reduce(($,K)=>$+K,0)/V.length+Number(L.height);if(!(!Number.isFinite(E)||Math.max(...V)>=E)){for(const $ of Q.faces)for(const K of $)re.push(_[K][0],E,_[K][1]);for(const $ of Q.rings)for(let K=0;K<$.length;K++){const[oe,de]=$[K],[se,B]=$.at(K-1),O=Math.min(s?.(oe,de)??0,s?.(se,B)??0)-.5;re.push(oe,O,de,oe,E,de,se,E,B,oe,O,de,se,E,B,se,O,B)}W.add(L)}}if(re.length){const L=new pt;L.setAttribute("position",new Ge(re,3)),L.computeVertexNormals(),ee(new rt(L,Wo(10328718,Nt)),"원경 미표시 건물")}return C.children.length?(C.userData.detailCounts={trees:P.length,poles:D.length,ridgeTrees:F},{group:C,dispose(){C.removeFromParent();for(const L of C.children)L.dispose?.(),L.geometry.dispose(),L.material.dispose();C.clear()}}):null}function Ll(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let r,f;const l={minimum:-1/0,ground:0};return(n,c)=>{if(n===r&&c===f||(r=n,f=c,l.minimum=-1/0,l.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(c)))return l;const u=n<0?-1:1,d=c<0?-1:1;let h=o-(n<0?1:0),m=i-(c<0?1:0),p=0;function x(b,g){l.minimum=Math.max(l.minimum,(g-.2)/b+1.7),b===1&&(l.ground=g)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const b=n===0?1/0:e[n>0?h+1:h]/n,g=c===0?1/0:t[c>0?m+1:m]/c,v=Math.min(b,g,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,k=s.getZ(z),y=s.getZ(z+a+1),S=n/w-c/M;if(S!==0){const j=(e[h]/w-t[m]/M)/S;j>p&&j<v&&x(j,k+(y-k)*(n*j-e[h])/w)}const C=(n*v-e[h])/w,A=(c*v-t[m])/M,U=s.getZ(z+(C>A?a:1));if(x(v,k*(1-Math.max(C,A))+U*Math.abs(C-A)+y*Math.min(C,A)),v===1)break;b<=g&&(h+=u),g<=b&&(m+=d),p=v}return l}}const Te=16,vn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function _l({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const l=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,k=1/0,y=-1/0,S=-1/0;for(const[C,A]of M.points)z=Math.min(z,C),y=Math.max(y,C),S=Math.max(S,A),k=Math.min(k,A);return{a:M,l:z-44,b:k-44,r:y+44,t:S+44}}),n=t*Math.PI/180,c=Math.cos(n),u=Math.sin(n),d=r?on/Te:16,h=2*d+1,m=new Float32Array(h*h),p=r?Aa(e.coast,s,t,Te):null,x=r&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,b=Aa(x,s,t,Te);let g=0;function v(M,z){const k=Math.hypot(M,z);if(k>=2064||p?.(M,z))return 0;const y=s[0]-M*c-z*u,S=s[1]+M*u-z*c,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let A=vn((C-Te)/32);if(r&&(A*=vn((2064-k)/220)),b?.(M,z)&&(A*=.12),r||(A*=vn((243-k)/55)*vn((224-Math.max(Math.abs(y),Math.abs(S)))/45)),!A)return 0;for(const{a:G,l:N,b:X,r:T,t:q}of l){if(y<N||y>T||S<X||S>q)continue;const Y=Math.sqrt(Ne(G,[y,S],!0));if(A=Math.min(A,vn((Y-23)/21)),A===0)break}if(!A)return 0;const U=k>2e3?2e3/k:1,j=s[0]+(y-s[0])*U,D=s[1]+(S-s[1])*U,P=e.edgeWeight?.(j,D)??1;return P?((e.surfaceElevation??e.elevation)(j,D)-f)*P*A:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const k=v(M*Te,z*Te);if(!Number.isFinite(k))return null;m[(M+d)*h+z+d]=k,g=Math.max(g,Math.abs(k))}if(!r&&g<.25)return null;function w(M,z){if(r&&Math.max(Math.abs(M),Math.abs(z))>=on){const D=v(M,z);return Number.isFinite(D)?D:0}const k=M/Te+d,y=z/Te+d,S=Math.floor(k),C=Math.floor(y);if(S<0||S>=h-1||C<0||C>=h-1)return 0;const A=k-S,U=y-C,j=S*h+C;return(1-Math.max(A,U))*m[j]+Math.min(A,U)*m[j+h+1]+(A>U?(A-U)*m[j+h]:(U-A)*m[j+1])}return r&&(w.connected=!0),w}function Vl(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=on&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let r=0;r<3;r++){const f=r===0?t:r===1?s:t-s,l=r===0?o:r===1?i:o-i,n=Math.max(f,l);for(let c=(Math.floor(Math.min(f,l)/Te)+1)*Te;c<n;c+=Te){const u=(c-f)/(l-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function Kn(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([l])=>l!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=l=>s.flatMap(([,n])=>Array.from(n.array.subarray(l*n.itemSize,(l+1)*n.itemSize))),r=l=>{let n=0;for(let c=0;c<s.length;c++){const u=s[c][1].itemSize;for(let d=0;d<u;d++,n++)o[c].push(n===1?l[n]+t(l[0],l[2]):l[n])}};function f(l,n){if(n===3){for(let g=2;g<l.length;g++)r(l[0]),r(l[g-1]),r(l[g]);return}const c=g=>n===0?g[0]:n===1?g[2]:g[0]-g[2];let u=1/0,d=-1/0;for(const g of l)u=Math.min(u,c(g)),d=Math.max(d,c(g));const h=Math.round((u+d)/(2*Te))*Te;if(h<=u+1e-5||h>=d-1e-5)return f(l,n+1);const m=[],p=[];let x=l.at(-1),b=c(x)-h;for(const g of l){const v=c(g)-h;if(b*v<0){const w=b/(b-v),M=x.map((z,k)=>z+(g[k]-z)*w);m.push(M),p.push(M)}v<=0&&m.push(g),v>=0&&p.push(g),x=g,b=v}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let l=0;l<i.count;l+=3)f([a(l),a(l+1),a(l+2)],0);s.forEach(([l,n],c)=>e.setAttribute(l,new sn(new n.array.constructor(o[c]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Tl(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const r=3*s[a],f=3*s[a+1],l=3*s[a+2],n=t[l]-t[f],c=t[l+1]-t[f+1],u=t[l+2]-t[f+2],d=t[r]-t[f],h=t[r+1]-t[f+1],m=t[r+2]-t[f+2],p=c*m-u*h,x=u*d-n*m,b=n*h-c*d;for(let g=a;g<a+3;g++){const v=3*s[g];o[v]+=p,o[v+1]+=x,o[v+2]+=b}}for(let a=0;a<o.length;a+=3){const r=o[a],f=o[a+1],l=o[a+2],n=1/(Math.sqrt(r*r+f*f+l*l)||1);o[a]=r*n,o[a+1]=f*n,o[a+2]=l*n}const i=new sn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function Qo(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,r=t.connected?on/Te:16,f=b=>{if(t.connected)return zs(o?Math.max(b/2,2112):b/2,Te);const g=[-b/2];for(let v=-r;v<=r;v++)Math.abs(v*Te)<b/2&&g.push(v*Te);return g.push(b/2),g},l=f(i),n=f(a),c=[],u=[],d=[],h=n.length;function m(b,g){const v=s?b:-b,w=-g,M=c.length/3;return c.push(v,w,t(b,g)),u.push(v/i+.5,w/a+.5),M}for(const b of l)for(const g of n)m(b,g);function p(b,g,v){s?d.push(b,v,g):d.push(b,g,v)}for(let b=0;b<l.length-1;b++)for(let g=0;g<h-1;g++){const v=b*h+g,w=v+h,M=v+h+1,z=v+1,k=l[b],y=n[g],S=l[b+1],C=n[g+1];if(S-k===Te&&C-y===Te||Math.max(Math.abs(k),Math.abs(y),Math.abs(S),Math.abs(C))>r*Te){p(v,w,M),p(v,M,z);continue}const A=Te*(Math.floor(k/Te)-Math.floor(y/Te));if(k-C>=A||S-y<=A){p(v,w,M),p(v,M,z);continue}const U=[[v,k,y],[w,S,y],[M,S,C],[z,k,C]],j=[],D=[];for(let P=0;P<4;P++){const[G,N,X]=U[P],[,T,q]=U[(P+1)%4],Y=N-X-A,J=T-q-A;if(Y>=0&&j.push(G),Y<=0&&D.push(G),Y*J<0){const ae=m(N+(T-N)*Y/(Y-J),X+(q-X)*Y/(Y-J));j.push(ae),D.push(ae)}}for(const P of[j,D])for(let G=2;G<P.length;G++)p(P[0],P[G-1],P[G])}const x=new pt;return x.setAttribute("position",new Ge(c,3)),x.setAttribute("uv",new Ge(u,2)),x.setIndex(d),Tl(x),x.parameters={...e.parameters},o&&!s&&(x.orbitSurface=Ll(l,n,x.attributes.position)),x}function Nl(e,t,s){if(!t)return;const o=new Map;function i(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const f=r.geometry,l=Qo(f,t,!1,!!r.userData.reviewGround);let n;t.connected&&r.userData.reviewGround&&s?.grain&&r.material?.isMeshBasicMaterial&&(jl(l,s),n=Rl(r,{...s,geometry:l})),o.set(r,{original:f,placed:l,reset:n}),r.geometry=l}const a=r=>i(r.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:f,placed:l,reset:n}]of o)n?.(),r.geometry===l&&(r.geometry=f),l.dispose();o.clear()}}function ja(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,r,f=!1)=>{const l=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-r)/(e.north-e.south));if(!(l>=0&&n>=0&&l<t&&n<t))return null;const c=4*(l+n*t),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const bn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),bo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(bn),Kt=135;function Wl({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:r,atlas:f,renderer:l,season:n,layout:c,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&r>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Es(m),x=l?.capabilities?.maxTextureSize??4096;if(p<2||x<1024)return null;const b=p===2||x<2048,g=b?6:12,v=b?28:64,w=B=>Vt(B,o,i),M=s||c?.level||(()=>0),z=e.full||e,k=(e.roads||[]).filter(bn),{visual:y}=Lo({...e,roads:k,full:e.full&&{...z,roads:z.roads||k}}),S=ms(y,w,a,r,i),C=bo(z.buildings,e.buildings,e.extra),A=bo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(bn),j=[...A.filter(B=>B.kind==="wood"),...U],D=A.filter(B=>B.kind==="field"),P=(B,O)=>{if(!s&&!c?.level)return 0;const he=M(B+4,O),ce=M(B-4,O),H=M(B,O+4),te=M(B,O-4);return[he,ce,H,te].every(Number.isFinite)?Math.hypot(he-ce,H-te)/8:0};let G=U.length>0;if(!G&&(s||c?.level))for(let B=0;B<16;B++){const O=B*Math.PI/8;if(P(85*Math.cos(O),85*Math.sin(O))>=.14){G=!0;break}}const N=b?G?108:38:G||j.length?320:180,X=[],T=[],q=[],Y=[],J=[];function ae(B,O=0,he=!0,ce=!1){let H=1/0,te=-1/0,pe=1/0,ne=-1/0;for(const[xe,Se]of B.points)H=Math.min(H,xe),te=Math.max(te,xe),pe=Math.min(pe,Se),ne=Math.max(ne,Se);const[ke,Ce]=i;ke<H-Kt-O||ke>te+Kt+O||Ce<pe-Kt-O||Ce>ne+Kt+O||X.push({row:B,l:H-O,r:te+O,b:pe-O,t:ne+O,pad:O,closed:he,fence:ce})}for(const B of[...C,...(e.distantBuildings||[]).filter(bn)])ae(B,.45);for(const B of[...A,...(t?.coast||[]).filter(bn)])(!B.kind||B.ocean||["water","beach"].includes(B.kind))&&ae(B,1);for(const B of bo(z.roads,y.roads,e.distantRoads))ae(B,(B.width||5)/2+.45,!1);for(const B of S)ae({points:[B.a,B.b]},B.width/2+.22,!1,B.kind==="fence");for(const B of e.gates||[])ae({points:[B]},2.5,!1);for(const B of e.gaps||[])ae({points:[[B.west,B.north],[B.east,B.north],[B.east,B.south],[B.west,B.south]]});c?.group?.traverse?.(B=>{for(const O of B.userData.treeShadows||[])T.push(O)});function fe(B,O,he=!1,ce=!1){const[H,te]=B,[pe,ne]=w(B);if(Math.hypot(pe,ne)+O>Kt||Math.max(Math.abs(H),Math.abs(te))+O>ht||Math.abs(pe)<a/2+15+O&&Math.abs(ne)<r/2+15+O)return;for(const Me of X){if(H+O<Me.l||H-O>Me.r||te+O<Me.b||te-O>Me.t||he&&Me.fence)continue;if((Me.row.points.length===1?(H-Me.row.points[0][0])**2+(te-Me.row.points[0][1])**2:Ne(Me.row,B,Me.closed))<=(Me.pad+O)**2)return}const ke=ce?.68:1;if(T.some(Me=>(Me.x-pe)**2+(Me.z-ne)**2<((Me.r+O)*ke+(ce?0:.28))**2))return;const Ce=M(pe,ne);if(!Number.isFinite(Ce))return;const xe=ce?1.35:.65,Se=ce?.35:.1;for(const[Me,Ue]of[[O,0],[0,O],[-O,0],[0,-O]]){const Ve=M(pe+Me,ne+Ue);if(!Number.isFinite(Ve)||Math.abs(Ve-Ce)>O*xe+Se)return}return{x:pe,y:Ce,z:ne,r:O}}let ie=0;const we=S.filter(B=>B.kind==="fence").sort((B,O)=>{const he=((B.a[0]+B.b[0])*.5-i[0])**2+((B.a[1]+B.b[1])*.5-i[1])**2,ce=((O.a[0]+O.b[0])*.5-i[0])**2+((O.a[1]+O.b[1])*.5-i[1])**2;return he-ce}),ge=b?2.4:2;for(const B of we){if(ie>=v)break;const[O,he]=B.a,ce=B.b[0]-O,H=B.b[1]-he,te=Math.hypot(ce,H),pe=Math.max(1,Math.ceil(te/ge)),ne=B.height??1.4,ke=B.agri?.075:.095,Ce=B.agri?4020292:5988711,xe=B.agri?6060131:9212568;for(let Se=0;Se<=pe&&ie<v;Se++){const Me=fe([O+ce*Se/pe,he+H*Se/pe],.12,!0);if(!Me)continue;const{x:Ue,y:Ve,z:Ae}=Me;T.push(Me),ie++,Y.push([Ue,Ve+ne*.5-.11,Ae,ke,ne+.22,ke,0,Ce],[Ue,Ve+ne+.02,Ae,ke*1.34,.06,ke*1.34,0,xe])}}const ue=(B,O)=>B[0]-O[0]||B[1]-O[1],ze=Bo(k);let F=ze;ze.length===k.length?y.roads!==k&&(F=Bo(y.roads)):ze.some(B=>B.points.length>2)&&(F=Lo({roads:ze}).visual.roads);for(const B of F){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!["minor","service","tertiary","secondary"].includes(B.roadClass)||!(B.width>=2&&B.width<=14)||q.length>=g)continue;let O=14,he=0;const ce=B.points.reduce((H,te,pe,ne)=>pe?H+Math.hypot(te[0]-ne[pe-1][0],te[1]-ne[pe-1][1]):0,0);for(let H=1;H<B.points.length&&q.length<g;H++){const[te,pe]=B.points[H-1],ne=B.points[H][0]-te,ke=B.points[H][1]-pe,Ce=Math.hypot(ne,ke);if(Ce>0&&Ce<2e3){for(;O<Ce&&q.length<g;O+=34)if(!(he+O<4||ce-he-O<4)&&!(O<4&&H>1&&!Po(B.points[H-2],B.points[H-1],B.points[H]))&&!(Ce-O<4&&H+1<B.points.length&&!Po(B.points[H-1],B.points[H],B.points[H+1])))for(const xe of[1,-1]){const Se=xe*(B.width/2+(B.width<=6?2.1:4.6)),Me=fe([te+(O*ne-Se*ke)/Ce,pe+(O*ke+Se*ne)/Ce],1.24);if(!Me||q.some($e=>Math.hypot($e.x-Me.x,$e.z-Me.z)<23))continue;const{x:Ue,y:Ve,z:Ae}=Me,Ee=8.65+.36*Math.sin(Ue+Ae),He=-Math.atan2(ke,ne)-o*Math.PI/180+Math.PI/2;T.push(Me),q.push(Me),Y.push([Ue,Ve+Ee/2-.3,Ae,.21,Ee+.6,.21,0,10328462,!0],[Ue,Ve+Ee-.43,Ae,2.15,.13,.13,He,7169886]);for(const $e of[-.91,-.49,.49,.91])Y.push([Ue+Math.cos(He)*$e,Ve+Ee-.25,Ae-Math.sin(He)*$e,.11,.24,.11,0,7831413]);break}he+=Ce,O-=Ce}}}const I=ja(f?.near),ee=ja(f?.far),le=(B,O,he=!1)=>I?.(B,O,he)??ee?.(B,O,he),be=(B,O)=>B.some(he=>Ne(he,O,!0)===0);let W=13791;const re=()=>(W=W*16807%2147483647)/2147483647;function L(B,O,he=!1){if(!(_t(e.coverGrid,...B,"field")>.4||D.some(ce=>Ne(ce,B,!0)<=O*O)))return fe(B,O,!1,he)}function Q(B,O=!1){T.push(B);const{x:he,y:ce,z:H,r:te}=B,pe=O?.58+te*(.64+.46*re()):.48+te*(.55+.5*re()),ne=O?te*(.76+.22*re()):te*(.72+.28*re());J.push([he,ce-.15,H,te,pe,ne,re()*6.283,new Be(.72+.24*re(),.75+.22*re(),.7+.22*re()),O?1:0])}const _=[];for(const B of F){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!(B.width>=2&&B.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(B.roadClass))continue;const O=[];let he=6;for(let ce=1;ce<B.points.length;ce++){const[H,te]=B.points[ce-1],pe=B.points[ce][0]-H,ne=B.points[ce][1]-te,ke=Math.hypot(pe,ne);if(ke>0&&ke<2e3){for(;he<ke;he+=11){const Ce=he;for(const xe of[-1,1]){const Se=xe*(B.width/2+3.1),Me=[H+(Ce*pe-Se*ne)/ke,te+(Ce*ne+Se*pe)/ke],Ue=Math.hypot(Me[0]-i[0],Me[1]-i[1]);Ue<Kt&&O.push({p:Me,dist:Ue})}}he-=ke}}O.sort((ce,H)=>ce.dist-H.dist||ue(ce.p,H.p)),O.forEach((ce,H)=>_.push({...ce,rank:H}))}for(const{p:B}of _.sort((O,he)=>O.rank-he.rank||O.dist-he.dist||ue(O.p,he.p))){if(J.length>=(b?16:32))break;if(be(D,B))continue;const O=L(B,1.32+re()*1.15);!O||J.some(([he,,ce])=>Math.hypot(O.x-he,O.z-ce)<8)||Q(O,J.length%4===1)}const V=J.length,E=b?G?920:380:G||j.length?2600:1100;if(I||ee||j.length||e.coverGrid?.length||G)for(let B=0;B<E&&J.length<N;B++){const O=B*2.399963,he=16+116*Math.sqrt(re()),ce=i[0]+he*Math.cos(O),H=i[1]+he*Math.sin(O),te=[ce,H],[pe,ne]=w(te),ke=P(pe,ne)>=.15,Ce=_t(e.coverGrid,ce,H)>=.52||be(j,te);if(!Ce){if(ke&&!I&&!ee){if(C.some(Se=>Ne(Se,te,!0)<225))continue}else if(!le(ce,H,ke)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Se,Me])=>le(ce+Se,H+Me,ke)).length<(ke?2:3))continue}const xe=L(te,1.25+2.35*re(),Ce||ke);xe&&Q(xe,re()<(ke||be(U,te)?.54:.44))}if(!J.length&&!Y.length)return null;const $=new rn,K=new Ko,oe=new Be;$.name="근경 식생·도로변 시설",$.userData.siteBackdrop=!0,$.userData.counts={trees:J.length,roadside:V,poles:q.length,posts:ie},$.position.set(a/2,0,r/2),$.scale.x=-1;function de(B,O,he,ce){const H=new Qt(O,he,ce.length);H.name=B,H.receiveShadow=!0,H.userData.siteBackdrop=H.userData.__noGtao=!0,ce.forEach(([te,pe,ne,ke,Ce,xe,Se,Me],Ue)=>{K.position.set(te,pe,ne),K.scale.set(ke,Ce,xe),K.rotation.y=Se,K.updateMatrix(),H.setMatrixAt(Ue,K.matrix),H.setColorAt(Ue,oe.set(Me))}),O.morphAttributes.position&&(ce.forEach((te,pe)=>H.setMorphAt(pe,{morphTargetInfluences:[te[8]?1:0]})),H.morphTexture.needsUpdate=!0),$.add(H)}Y.length&&de("도로변 전주·울타리 기둥",cr(Y),new Lt,Y);let se;if(J.length){const B=ks($,null);$.userData.applySeason({season:n});const O=[],he=[J.filter(ce=>!ce[8]),J.filter(ce=>ce[8]===1)];(!he[0].length||!he[1].length)&&(he[0]=J.filter((ce,H)=>H%2===0),he[1]=J.filter((ce,H)=>H%2===1));for(let ce=0;ce<2&&ce<J.length;ce++){const H=he[ce];if(!H.length)continue;const te=ce===1,pe=_o();Vo(pe,0,0,te?.76:.68,te?47:89,0,!0,0,te);const ne=te?5:6;for(let xe=0;xe<ne;xe++){const Se=xe*2.4+ce,Me=te?.48-.055*xe:.38+.13*Math.sin(5*xe+ce),Ue=te?.42+.34*xe:1.04+.23*Math.cos(xe*3+ce),Ve=pe.pos.length;Vo(pe,0,0,Me,21+xe*3,Se,!0,Ue,te);for(let Ae=Ve;Ae<pe.pos.length;Ae+=3){const Ee=te?Math.max(0,.84-Me-.08*xe):.97-Me,He=Math.min(1,Math.max(0,(pe.pos[Ae+1]-Ue)*1.5))*Ee;pe.pos[Ae]+=He*Math.cos(Se),pe.pos[Ae+2]+=He*Math.sin(Se)}}let ke=0;for(let xe=1;xe<pe.pos.length;xe+=3)ke=Math.max(ke,pe.pos[xe]);for(const xe of H)O.push({x:xe[0],z:xe[2],r:xe[3],h:ke*xe[4],evergreen:te});To($,"근경 수목",pe,B);const Ce=$.children.at(-1);$.remove(Ce),de(Ce.name,Ce.geometry,Ce.material,H)}if(delete $.userData.treeShadows,l?.domElement&&(se=ws([],O)),se){if(s){const ce=se.mesh.geometry;se.mesh.geometry=Qo(ce,s,!0),ce.dispose()}se.mesh.name="근경 수목 그림자",se.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),$.add(se.mesh)}}return{group:$,dispose(){$.removeFromParent(),se&&($.remove(se.mesh),se.dispose(),se=null);for(const B of $.children)B.dispose(),B.geometry.dispose(),B.material.dispose();$.clear()}}}const Oo=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],yn=512,yo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Ol=`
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
}`,Gl=`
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
}`,Hl=`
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
}`;function Ua(e,t){const s=new Ja(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=St,o.magFilter=St,o.wrapS=oa,o.wrapT=oa,o.generateMipmaps=!1;return s}function ql(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Ua(o,i),r=Ua(o,i),f=new pt;f.setAttribute("position",new Ge([-1,-1,0,3,-1,0,-1,3,0],3));const l=new Vs(-1,1,1,-1,0,1),n=new Ts,c=new rt(f,null);c.frustumCulled=!1,n.add(c);const u=new ro({glslVersion:lo,vertexShader:yo,fragmentShader:Ol,uniforms:{nearMap:{value:t},texel:{value:new Ut(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new ro({glslVersion:lo,vertexShader:yo,fragmentShader:Gl,uniforms:{featA:{value:r.textures[0]},featB:{value:r.textures[1]},stepUv:{value:new Ut(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new ro({glslVersion:lo,vertexShader:yo,fragmentShader:Hl,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Ut(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(r),e.render(n,l),c.material=d,e.setRenderTarget(a),e.render(n,l),c.material=h,e.setRenderTarget(r),e.render(n,l),h.uniforms.srcA.value=r.textures[0],h.uniforms.srcB.value=r.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,l)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,r.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const Xl=`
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
};`;async function Yl(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([Xl],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,r)=>{const f=()=>{s?.removeEventListener("abort",l),i.terminate(),URL.revokeObjectURL(o)},l=()=>{f(),r(new DOMException("Aborted","AbortError"))};if(s?.aborted){l();return}s?.addEventListener("abort",l,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function Kl(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const r=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const l=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!l.ok)throw new Error("material");const n=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");r.drawImage(n,0,0),i.set(r.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function $l(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=Oo.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await Yl(i,yn,e)??await Kl(i,yn,e),r=new Ns(a,yn,yn,Oo.length);return r.wrapS=r.wrapT=Mn,r.generateMipmaps=!0,r.minFilter=Tt,r.magFilter=St,r.anisotropy=t,r.needsUpdate=!0,r}function Zl(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:r}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Qe(...o.dir).normalize()}};let l=!1,n=!1,c=null;function u(h){n||!h?.near?.texture||(c?.dispose(),c=ql(e,h.near.texture),f.scanWeightA.value=c?.weightA??null,f.scanWeightB.value=c?.weightB??null,f.scanWeightsReady.value=c?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await $l(r,m);if(n||r.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${yn}x${Oo.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){l||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(l=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,c?.dispose(),c=null,f.scanWeightA.value=null,f.scanWeightB.value=null,l&&delete i.dataset.groundDetail}}}const Pa=`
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
`;async function Jl(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([Ls(()=>import("./HDRLoader-BgVb8PEj.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:r,height:f,type:l}=new s().parse(i);if(r!==1024||f!==512||a.length!==4*r*f)return null;const n=new an(a,r,f,Ws,l);return n.colorSpace=Os,n.wrapS=Mn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Tt,n.magFilter=St,n.needsUpdate=!0,new kn({side:Qa,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Be},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ba(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Ql({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(b=>b.isMesh&&b.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,r=null,f=null,l=null,n=null,c,u=!1;function d(){a++,r&&o.material===f&&(o.material=r),r=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!l){const b=n=new AbortController;c=setTimeout(()=>b.abort(),12e3),l=Jl(b.signal).then(g=>g&&(u||b.signal.aborted)?(g.uniforms.skyHDR.value.dispose(),g.dispose(),null):f=g).catch(()=>null).finally(()=>clearTimeout(c))}return l}async function p(b,g=b){const v=r?.uniforms??o?.material?.uniforms,w=v?.night?.value||(v?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!Ba(b,g))return d(),!1;const M=++a,z=o.material,k=f||await m();if(!k||u||M!==a||i.dataset.aerial!=="active"||o.material!==z||!Ba(b,g))return!1;z!==k&&(r=z);const y=k.uniforms;return y.horizon.value.copy(r.uniforms?.horizon?.value??new Be(12374749)),y.yaw.value=609.5/1024-Math.atan2(b.dir[2],b.dir[0])/(2*Math.PI),y.targetAlt.value=b.alt*Math.PI/180,o.material=k,s?.(),!0}function x(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(c),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=l=n=null)}return{show:p,pause:d,dispose:x}}const Ra=[60,80],Nn=`smoothstep(${Ra[0]}.,${Ra[1]}.,length(blendView))`,wo=new WeakMap;function Cs(e){return wo.has(e)||wo.set(e,{value:0}),wo.get(e)}function Da(e,t=0){Cs(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function ec(e,t,s,o,i){const a=new Map;function r(l){const n=t?.__neoTexCache?.near,c=l?.material;if(!n||c?.map!==n||!c.isMeshBasicMaterial||!c.transparent||!l.userData.siteBackdrop||a.has(l))return;const u=c.clone(),d=l.geometry.parameters,h=l.position,m=({position:p})=>new Qe((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,x){c.onBeforeCompile.call(this,p,x),p.uniforms.yardAerialRadius=Cs(e),p.vertexShader=`varying vec3 blendView;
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
          float eyeFar=${Nn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=u,a.set(l,()=>{l.material===u&&(l.material=c),u.dispose()})}for(const l of e.children)r(l);const f=l=>r(l.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const l of a.values())l();a.clear()}}const Go=Math.PI/180,tc=2*Math.PI*6378137,nc=Math.atan(Math.sinh(Math.PI))/Go,oc=19,ac=(e,t)=>(e%t+t)%t,Mt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function sc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function ic(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function As(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function rc(e,t){return As(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function js(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function Fa(e,t,s,o,i){const{x:a,y:r,n:f,step:l}=sc(e,t),n=o/l,c=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(r-n)),h=Math.min(f,Math.ceil(r+n)),m=u-c,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const x=(v,w)=>ic(e,(v-a)*l,(r-w)*l),b=[];for(let v=d;v<h;v++)for(let w=c;w<u;w++){const M={z:t,x:ac(w,f),y:v},z=[x(w,v),x(w+1,v),x(w+1,v+1),x(w,v+1)];b.push(js({tile:M,col:w-c,row:v-d,inner:s,outer:o,corners:z},M,[0,0,1]))}const g={z:t,columns:m,rows:p,metresPerTile:l,west:(c-a)*l,north:(r-d)*l,corners:[x(c,d),x(u,d),x(u,h),x(c,h)]};return{cells:b,bounds:g}}function lc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:r=16,maxTiles:f=74}=e||{},{longitude:l,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![l,n,o,i,a,...s].every(Number.isFinite)||Math.abs(l)>180||Math.abs(n)>nc||!(i>0&&a>i)||![16,17].includes(r)||!Number.isSafeInteger(f)||f<0)return Mt("invalid");const c=n*Go,u=o%360*Go,d=tc*Math.cos(c),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return Mt("extent");const m=Fa(h,oc,0,i,f);if(!m)return Mt("budget");const p=m.cells;for(let x=r;x>=16;x--){const b=Fa(h,x,i,a,f-p.length);if(!b)continue;const g=b.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:x,near:p,far:g,nearGrid:m.bounds,farGrid:b.bounds,tiles:[...p,...g].map(v=>v.tile)}}return Mt("budget")}function cc(e,t){if(e?.mode!=="aerial")return Mt(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return Mt("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const r=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Mt("missing");if(!As(r.tile,f.tile))return Mt("mismatch");const l=rc(r.tile,f.source);if(!l)return Mt("mismatch");i.push(js(r,f.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function fc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function uc({z:e,x:t,y:s}){const o=fc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const $t=({z:e,x:t,y:s})=>[e,s,t].join("/"),Ia=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function to(e){try{e?.close()}catch{return!1}}async function dc(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await i.blob();if(o.aborted||!(r?.size>=1024))return null;const f=await s(r,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(to(f),null):f}function hc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function r(n){if(a){to(n);return}a=!0,clearTimeout(l),s.delete(f),o(n)}function f(){r(null),i.abort()}const l=setTimeout(f,t.timeoutMs);s.add(f),dc(e,t.fetchImpl,t.decode,i.signal).then(r,()=>r(null))})}function pc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let r=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return r?null:s.image},release(){r||(r=!0,--s.users===0&&(to(s.image),s.image=null))}}}function mc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},r=new Set;let f=0;function l(){for(;f<i&&r.size;){const d=r.values().next().value;r.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function x(){r.delete(b),m(null)}function b(){h.delete(x),f++,d().then(m,p).finally(()=>{f--,l()})}r.add(b),h.add(x),l()})}async function c(d,{signal:h}={}){const m=Array.from(d,uc),p=new Set,x=new Map,b=()=>{for(const M of p)M();p.clear()};function g(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function v(M,z){if(!e||!t||h?.aborted)return null;let k;try{k=e({...M,path:$t(M)})}catch{return null}if(!k)return null;for(let y=0;y<z&&!h?.aborted;y++){const S=await hc(k,a,p);if(S)return{image:S,users:0}}return null}async function w(M,z){const k=[];for(const C of M){const A=$t(C);x.has(A)||(x.set(A,null),k.push(C))}let y=0;async function S(){for(;y<k.length&&!h?.aborted;){const C=k[y++],A=await n(()=>v(C,z),p);x.set($t(C),A)}}await Promise.all(Array.from({length:Math.min(i,k.length)},S)),g()}g(),h?.addEventListener("abort",b,{once:!0});try{await w(m,3);const M=m.filter(k=>k.z>0&&!x.get($t(k)));M.length&&await w(M.map(Ia),1),g();const z=m.map(k=>{const y=x.get($t(k))||!k.z?k:Ia(k),S=x.get($t(y));return S?pc(k,y,S):null});return{tiles:z,release(){for(const k of z)k?.release()}}}finally{h?.removeEventListener("abort",b);for(const M of x.values())M&&!M.users&&to(M.image);x.clear()}}async function u(d,h){return(await c([d],h)).tiles[0]}return{loadTile:u,loadTiles:c}}const gc=mc({urlFor:({path:e})=>pi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Zt=256;function Un(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function vc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function xc(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,r=1+4*o;for(let f=1;f<s-1;f++)for(let l=1;l<t-1;l++){const n=f*a+l*4;for(let c=0;c<3;c++){const u=n+c;e[u]=r*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Ea(e,t,s,o,[i,a],r,f=!1){const l=document.createElement("canvas");l.width=e.columns*Zt,l.height=e.rows*Zt;try{const n=l.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:x,sx:b,sy:g,sw:v,sh:w}=s[o+h];n.drawImage(x,b,g,v,w,m*Zt,p*Zt,Zt,Zt)}if(f){const h=n.getImageData(0,0,l.width,l.height);xc(h.data,l.width,l.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const c=new Zn(l);r.push(c),c.colorSpace=Jn,c.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:c,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw l.width=l.height=0,n}}async function bc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(Un(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=lc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:f}=vc(o);let l,n=!1;try{l=await gc.loadTiles(i.tiles,{signal:o}),Un(o);const c=cc(i,l);if(c.mode!=="aerial")return null;const u=Ea(c.nearGrid,c.near,l.tiles,0,a,r,!0),d=Ea(c.farGrid,c.far,l.tiles,c.near.length,a,r);return Un(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(c){if(Un(o),c?.name==="AbortError")throw c;return null}finally{l?.release(),n||f()}}const La=3;function yc({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-La,outer:e+La,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function wc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function Mc(e,{near:t,far:s}){const o=i=>new aa(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Ut(e.x,e.z)},blendGrid:{value:new aa(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Ut(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Pn(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function kc(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,r){if(e.onBeforeCompile.call(this,a,r),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Pn(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?Pa:""}
   `+Pn(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Nn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Pn(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Nn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?Pa:""}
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
     float eyeFar=${Nn};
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
  `)},o}function Sc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const r=yc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=wc(o,r),l=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Qe(.49,.72,.49)}}:null,n={...Mc(r,f),...l,...i?.uniforms},c=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:x,mat:b}of c)p.material===b&&(p===e&&(x.map=b.map),p.material=x),b.dispose()}}function m(p,x){const{material:b}=p;if(Array.isArray(b)||p.isInstancedMesh)throw Error("unsupported surface");const g=kc(b,x,n);c.push({mesh:p,material:b,mat:g})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const x=p.geometry.attributes;if(x.roadInfo)m(p,"road");else if(x.parking)m(p,"parking");else{if(x.edge)return;x.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,x,b,...g){u?.call(this,p,x,b,...g),i.consider(b)}),{restore:h}}catch(p){throw h(),p}}function zc(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let c=0;;c++){const u=o.getError();if(u===o.NO_ERROR)break;if(c>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new Ja(2,2),a=e.getRenderTarget(),r=e.debug,f=r.onShaderError,l=r.checkShaderErrors;let n=!0;try{return r.onShaderError=()=>{n=!1},r.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=l,r.onShaderError=f,i.dispose()}}function Bn(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function Cc(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Rn=new WeakMap;function Ac(e,t,s){let o=Rn.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),f=bc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));o={key:t,controller:a,pending:f},Rn.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||Rn.get(e)!==o||(Rn.delete(e),o.controller.abort())}}}function jc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},r,f){const l=o.domElement;let n,c,u,d,h,m=0;function p(w){!l?.dataset||l.dataset.aerial===w||(l.dataset.aerial=w,l.dispatchEvent(new Event("neo-aerial")))}function x(){h?.dispose(),h=null,n?.release(),n=null}function b(){++m,Da(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function g(){b(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const w=n;n=null,w&&queueMicrotask(w.release)}function v(w,M,z){const{pin:k,offset:y=[0,0],bearing:S=180,data:C}=w;if(!M||!C||!k||w.regional||!fa(globalThis.location)){g();return}if(u===w){p("fallback");return}u=null;const A=[k.latitude,k.longitude,...y].join("/"),U=++m;A!==n?.key&&(x(),n=Ac(l,A,{pin:k,offset:y,bearing:S})),p("loading"),n.pending.then(j=>{if(U===m){try{if(!j||!fa(globalThis.location)){u=w,x(),p("fallback");return}const D=o.capabilities.getMaxAnisotropy?.()||1;for(const X of[j.near?.texture,j.far?.texture])X&&X.anisotropy!==D&&(X.anisotropy=D,X.needsUpdate=!0);const P={w:i,d:a,bearing:S,offset:y,radius:Cc(C)},G=!w.day||w.day==="now"?Bn(S):w.sun;h?h.updateAtlas?.(j):h=Zl(o,j,f,G?.dir?G:Bn(S)),G?.dir&&h.uniforms.scanLight.value.set(...G.dir).normalize(),c={layer:Sc({ground:r,group:M.group,options:P,atlas:j,detail:h,verify:()=>zc(o,e,s)}),layout:M};try{const X=El({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:G});X&&(X.group.name="site-horizon-belt",e.add(X.group),c.horizon=X)}catch{c.horizon=null}try{c.nature=Wl({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:G,layout:M}),c.nature&&e.add(c.nature.group)}catch{c.nature?.dispose(),c.nature=null}M.setAerial(!0,j),Da(e,P.radius),(!w.day||w.day==="now")&&z(Bn(S)),p("active"),d??=Ql({skyScene:t,renderer:o,wake:f}),d.show(Bn(S),w).catch(()=>d?.pause())}catch{const D=!!c;g(),u=w,D&&z(w.sun),p("fallback")}f()}})}return{pause:b,show:v,dispose:g}}const wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},_a={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Uc(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const r=await a.blob();if(o.aborted)return;const f=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const l=new Xs(f);l.flipY=!1,l.colorSpace=Jn,l.wrapS=Mn,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const Mo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Pc(e){return()=>(e=e*16807%2147483647)/2147483647}function Bc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new an(t,128,128,Za);return s.wrapS=s.wrapT=Mn,s.generateMipmaps=!0,s.magFilter=St,s.minFilter=Tt,s.needsUpdate=!0,s}const Us=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Rc({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:r,horizon:f,lightDir:l,join:n}){return new kn({side:Qa,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:l},sky:{value:s?new Be(529970):new Be(o.sky).lerp(r.value,e.clouds*.83)},autumn:{value:o===wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Us}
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
      }`})}function Dc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=Hs,a.blendSrcAlpha=qs,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,f){i.onBeforeCompile.call(this,r,f),r.uniforms.siteJoin=t,r.uniforms.siteGrain=s,r.uniforms.siteSnow={value:o},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Fc({w:e,d:t,h:s,size:o,weather:i,night:a,grain:r,haze:f,time:l}){const n=new rt(new nn(o*14,o*14),new kn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:f,time:l,height:{value:s},size:{value:o},halfSize:{value:new Ut(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Us}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Ic({size:e,w:t,d:s,h:o,weather:i,random:a,time:r,renderer:f,night:l}){const n=i==="snow",c=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*c*3);for(let x=0;x<u;x++){const b=x*c*3;d[b]=a()-.5,d[b+1]=a(),d[b+2]=a()-.5,n||d.copyWithin(b+3,b,b+3)}const h=new pt;h.setAttribute("position",new sn(d,3));const m=new kn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:n},night:{value:l},size:{value:e},room:{value:new Qe(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new Ys(h,m):new Ks(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function Ec(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),l=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let c=-2;c<=2;c++)n*n+c*c>2||t.set([l,l,l,255],((f+n)*96+r+c)*4)}const s=new an(t,96,96);return s.generateMipmaps=!0,s.magFilter=St,s.minFilter=Tt,s.needsUpdate=!0,s}function Lc({group:e,w:t,d:s,size:o,season:i,random:a,weather:r},f,l){const n=es.clamp(o*.5,10,19)+6.5,c=i===wn.winter;for(const u of[-1,0,1]){const d=new rn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new Qt(new Uo(.64,1,1,6),new Lt({color:6508610}),m*9),x=new Qt(new Uo(1,1,.085,16),new Lt({color:r==="snow"?14213869:6577746}),m),b=new Qt(new nn,new Lt({map:l,alphaTest:.43,side:Nt}),m*99),g=new Qt(new nn(5,5),new kn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);g.renderOrder=2,d.add(p,x,b,g);const v=new Ko,w=new Qe(0,1,0),M=new Be,z=(k,y,S,C)=>{const A=S.clone().sub(y);v.position.lerpVectors(y,S,.5),v.scale.set(C,A.length(),C),v.quaternion.setFromUnitVectors(w,A.normalize()),v.updateMatrix(),p.setMatrixAt(k,v.matrix)};for(let k=0;k<m;k++){const y=h*((k+.38+a()*.24)/m-.5),S=a()*3.1,C=3.9+a()*2.7,A=new Qe(y,0,S),U=i.leaves[(k+u+1)%i.leaves.length];v.position.set(y,.043,S),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),x.setMatrixAt(k,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),g.setMatrixAt(k,v.matrix),z(9*k,A,new Qe(y,C*.93,S),C*.018);for(let j=0;j<9;j++){const D=j*2.4+y,P=.45+j*.062,G=C*(c?(1-P)*.29:(1-P)*.41),N=new Qe(y+G*Math.cos(D),C*P,S+G*Math.sin(D));j<8&&z(9*k+j+1,new Qe(y,C*(P-.21),S),N,C*.006);for(let X=0;X<11;X++){v.position.copy(N),v.position.x+=(a()-.5)*1.5,v.position.z+=(a()-.5)*1.5,v.position.y+=a()*.55,v.rotation.set((a()-.5)*2,X*1.76,a()-.5);const T=C*(.19+a()*.13)*(c?1.3-P*.84:1);v.scale.set(T,T*(c?.75:1),1),v.updateMatrix();const q=k*99+j*11+X;b.setMatrixAt(q,v.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+P*.31),r==="snow"&&M.lerp(new Be(15134450),X%3===0?.47:.12),b.setColorAt(q,M)}}}}}function _c({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:r,sun:f,sunRoof:l}){const n=e.userData.__neoBounds?.topH||r||4,c=Math.max(i,a,n,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),d=e.children.find(k=>k.userData.reviewGround),h=d?.material,m=e.children.find(k=>k.material?.isShadowMaterial)?.material,p={value:0};let x=null,b=0,g=null;function v(){g?.dispose(),g=null}function w(){if(!x)return;const{group:k,sky:y,original:S,lights:C,grain:A,foliage:U}=x;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),h&&h.color.copy(S.ground),m&&(m.opacity=S.shadow),o&&(o.toneMappingExposure=S.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:j,color:D,intensity:P}of C)j.color.copy(D),j.intensity=P;k.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),y?.dispose(),A.value.dispose(),U?.dispose(),x=null}function M(k){if(!x)return!1;const{animated:y,original:S,sky:C,sides:A}=x,U=g?.texture,j=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||S.sky.map,C.uniforms.withPhoto.value=!!S.sky.map,C.uniforms.strip.value=!!U),s){const D=s.position,P=D.x-i/2,G=D.z-a/2,N=Math.hypot(P,D.y-n*.4,G);if(S.resetPaving&&!x.mapped&&(x.join.value=Math.min(.087,Math.abs(D.y)/(c*5.75))),o&&x.darkMap){const X=es.smoothstep(N/c,3,13);o.toneMappingExposure=S.exposure*(.235+.067*X)}e.fog.near=Math.max(c*.06,N-c*.89),e.fog.far=e.fog.near+x.range*Math.max(c,x.minSpan);for(const{line:X,side:T}of A)X.visible=D.y>n+9||(T?T*P:G)<Math.hypot(P,G)*.25}if(y){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(D-b)/1e3)),b=D}return y||!!j}function z(k){if(w(),!k){g&&queueMicrotask(()=>{x||v()});return}const{weather:y="clear",night:S=!1,mapped:C=!1}=k,A=Object.hasOwn(Mo,y)?Mo[y]:Mo.clear,U=Object.hasOwn(wn,k.season)?wn[k.season]:wn.summer,j=Pc(32873),D=(y==="rain"||y==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,P={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},G=[f,l].filter(Boolean).map(F=>({light:F,color:F.color.clone(),intensity:F.intensity})),N=f?f.position.clone().sub(f.target.position).normalize():new Qe(.5,.8,-.3).normalize(),X=new rn,T=[];X.name="site-atmosphere";const q={value:Bc(j)},Y={value:new Be(as(y,S))},J=Y.value.clone();if(!C&&y!=="fog"){const F=S?y==="snow"?6385798:2635592:y==="rain"?5002847:y==="snow"?14017002:9145999;J.lerp(new Be(F),.89)}const ae={value:0};!C&&y!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(P.resetPaving=Dc(d,ae,q,y==="snow"));const fe={size:c,w:i,d:a,h:n,season:U,profile:A,weather:y,night:S,mapped:C,group:X,renderer:o,random:j,time:p,grain:q,haze:Y,horizon:J,lightDir:N,join:ae},ie=u?Rc(fe):null,we=ie&&!S&&!C&&y!=="fog"&&y!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(_a,k.season)?_a[k.season]:null;(g?.url||null)!==we&&(v(),we&&(g=Uc(we,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const ge=C||we?null:Ec(j),ue=k.data?.distantBuildings?.length?y==="clear"?91:104:42;x={original:P,group:X,sky:ie,mapped:C,darkMap:S&&C,grain:q,foliage:ge,lights:G,sides:T,join:ae,range:A.range,animated:D,minSpan:y==="fog"?10:C?ue:17},u&&(u.material=ie),e.fog=new Gs(J,0,c*A.range),o&&(o.toneMappingExposure=P.exposure*(S?.205:y==="rain"?.73:1)),x.relight=()=>{f&&N.copy(f.position).sub(f.target.position).normalize();for(const{light:F}of G)F.intensity*=S?.52:A.sunlight,F.color.lerp(new Be(S?9418736:U.sun),S?1:.55)},x.relight(),h&&d.material.color.multiply(new Be(S?11780828:y==="rain"?7702166:y==="cloudy"?14936303:16777215)),m&&(m.opacity*=S?.44:A.sunlight),ge&&Lc(fe,T,ge);const ze=[];if(S){const F=Math.max(9,Math.min(35,c*.86)),I=new sa(16766639,F*F*3.42,F*3.6,2);I.position.set(i*.72,n*1.45,-F);const ee=new sa(9812976,F*F*1.9,F*3.6,2);ee.position.set(-F*1.1,n*1.55,a*.91),C&&(I.position.set(i*.76+F*.25,n*1.6,-F*.8),ee.position.set(-F*.76,n*1.68,a+F*.63),I.intensity*=1.58,ee.intensity*=2.12),ze.push(I,ee),X.add(I,ee)}C&&(P.resetPaving=ec(e,o,y,S,ze)),(y==="rain"||y==="snow")&&X.add(Fc(fe)),(y==="rain"||y==="snow")&&X.add(Ic(fe)),X.traverse(F=>{F.userData.siteBackdrop=!0,F.userData.__noGtao=!0}),e.add(X),b=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>x?.relight(),get grain(){return x?.grain.value},dispose(){w(),v()}}}function Vc(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),r=e[i],f=r[0]-a[0],l=r[1]-a[1],n=Math.hypot(f,l);if(n<3)continue;const c=-l/n,u=f/n,d=(a[0]+r[0])/2,h=(a[1]+r[1])/2,m=p=>{p<s&&(s=p,o={a,b:r,i,x:d,z:h,nx:c,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,x,b,g,v]of t){if(Math.abs(d-p)>80+Math.abs(b)||Math.abs(h-x)>80+Math.abs(g))continue;const w=Math.min(1,Math.max(0,((d-p)*b+(h-x)*g)*v)),M=p+w*b-d,z=x+w*g-h,k=Math.hypot(M,z),y=(c*M+u*z)/k;k<70&&y>.45&&m(k+14*(1-y)-Math.min(20,n)*.28)}}return o}function Tc(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[r,f]=i[a-1],l=i[a][0]-r,n=i[a][1]-f,c=l*l+n*n;if(c>.01&&s.push([r,f,l,n,1/c]),s.length>=1200)return s}}return s}const Je=[255,255,255],Dn=[32,34,39],Va=[102,46,145],Nc=[155,203,58],Ft=[11,66,130],wt=[255,194,23],Wc=[0,109,86],ko=[203,39,47],Oc=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Je,Va,1.05,[[0,.16,Va],[.84,.16,Nc]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Je,1.02,[[0,.1,Ft],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Je,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Wc],[.67,.26,ko]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Dn,wt,1,[[.89,.11,wt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,wt,Ft,1.08,[[0,.15,Ft],[.85,.15,Ft]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,ko,Je,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,wt,Je,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Ft,Je,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Dn,wt,1,[[.86,.14,wt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Je,1,[[.88,.12,ko]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Dn,wt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Dn,Je,1.08,[[.93,.07,wt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Je,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Je,1.12,[[0,.12,wt]],"left"],["bank",/^신한은행/,[18,75,173],Je,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Je,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Je,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Je,Ft,1,[[0,.085,Ft]],"center"]],Ta=e=>"rgb("+e.join(",")+")";function Gc(e,t){for(const[s,o,i,a,r,f,l]of Oc){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const c=e.slice(n[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:n[0],branch:c,board:i,letter:a,height:r,stripes:f,layout:l}}}function Hc(e,t,s,o){const{title:i,branch:a,board:r,letter:f,stripes:l,layout:n}=t,c=(p,x,b,g,v)=>{e.fillStyle=Ta(p),e.fillRect(x,b,g,v)};c(r,0,0,s,o);for(const[p,x,b]of l)c(b,0,o*p,s,o*x);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&c(Je,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Ta(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function Na(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function qc({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:r=0,owner:f,shops:l,project:n},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of l){const{name:p,kind:x,floor:b=1}=m;if(!Number.isInteger(b)||b<1||b>a||typeof p!="string"||!p.trim())continue;h.has(b)||h.set(b,new Map);let g=1/0;if(n&&m.point?.every(Number.isFinite)){const[v,w]=n(m.point);g=(v-e[0])*o-(w-e[1])*s}h.get(b).set(p,{name:p,kind:x,along:g})}for(const[m,p]of h){const x=m>1,b=.86*u/p.size;let g=0;const v=[...p.values()];n&&v.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of v){const z=x?null:Gc(w,M),k=x?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),y=r+(x?(m-.46)*d:Math.min(d-.19-k/2,.81*d)),S=.07+.86*(g+++.5)/p.size;c.push({profile:z,owner:f,name:w,kind:M,glass:x,nx:s,nz:o,y,h:k,w:b*.96,x:e[0]+(t[0]-e[0])*S+s*.065,z:e[1]+(t[1]-e[1])*S+o*.065})}}}function Xc(e,{profile:t,name:s,kind:o,glass:i,w:a,h:r},f,l,n,c){if(e.save(),e.translate(f,l),e.scale(n/a,c/r),t){Hc(e,t,a,r),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*r?r:0;i||(e.fillStyle=Na(o),e.fillRect(0,0,a,r),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*r),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,r),e.font="bold "+.75*r+"px sans-serif",e.fillStyle=Na(o),e.fillText("약",u/2,r/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*r+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=r*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,r/2,d)),e.fillText(s,h,r/2,d),e.restore()}const Fn=()=>{};function Yc(e,t){if(!globalThis.document||!t?.length)return Fn;const s=[];for(const v of t)v.shops?.length&&qc(v,s);if(!s.length)return Fn;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),r=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Fn;o.width=i*r,o.height=a*f;const l=o.getContext("2d");if(!l)return Fn;l.textAlign="center",l.textBaseline="middle";const n=[],c=[],u=[];s.forEach((v,w)=>{const{x:M,y:z,z:k,nx:y,nz:S,w:C,h:A}=v,U=w%i*r+3,j=Math.floor(w/i)*f+3;Xc(l,v,U,j,r-6,f-6);for(const[P,G]of[[0,0],[1,0],[1,1],[0,1]]){const N=(P-.5)*C;n.push(M+S*N,z+(G-.5)*A,k-y*N),c.push((U+(e.scale.x<0?1-P:P)*(r-6))/o.width,1-(j+(1-G)*(f-6))/o.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const d=new pt;d.setAttribute("position",new Ge(n,3)),d.setAttribute("uv",new Ge(c,2)),d.setIndex(u);const h=new Zn(o);h.colorSpace=Jn,h.anisotropy=4;const m=new Xo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new rt(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let x=!1;function b(){if(x)return;let v=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),v),v+=6);w.needsUpdate=!0,d.setDrawRange(0,v),p.visible=v>0}b();function g(){x||(x=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return g.sync=b,g}function Kc(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(l,n)=>Math.hypot(l[0]-n[0],l[1]-n[1]),i=e.map((l,n)=>o(l,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let l=0;l<4;l++){const[n,c]=e[l],u=e[(l+1)%4],d=e[(l+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-c)*(d[1]-c))>.08*i[l]*i[(l+3)%4])return null}const a=i[0]<i[1]?0:1,r=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(r,s*(t>=9?.3:.28),i[a]*f)}}function Wa(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,f]=e[i],[l,n]=e[a];f>s!=n>s&&t<(l-r)*(s-f)/(n-f)+r&&(o=!o)}return o}function $c({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,r=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),a=Math.min(a,M),r=Math.max(r,M);let f=0,l=0,n=0,c=0,u=0,d=0,h=0,m=0,p=0,x=0,b=0,g=0,v;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,k=a+(r-a)*M/8;if(!Wa(e,z,k)||t.some(j=>Wa(j,z,k)))continue;u++;const y=w>=3&&w<=5&&M>=3&&M<=5;y&&d++;const S=s(z,k);if(!S)continue;const[C,A,U]=S;if(!(Math.max(C,A,U)<38)){if(A>C*1.2&&A>U*1.2){y&&h++,m++,p+=C,x+=A,b+=U,g+=C*C+A*A+U*U,ArrayBuffer.isView(S)&&(v??=new Map,v.has(S.buffer)||v.set(S.buffer,new Set),v.get(S.buffer).add(S.byteOffset));continue}l+=C,n+=A,c+=U,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!v||[...v.values()].some(w=>w.size>=12))){const w=p/m,M=x/m,z=b/m;if(g/m-w*w-M*M-z*z<=432)return new Be().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Be().setRGB(l/(255*f),n/(255*f),c/(255*f),"srgb")}function Oa(e){if(!e)return null;try{return Zc(e)}catch{return null}}function Zc({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const r=a.getContext("2d",{willReadFrequently:!0});r.drawImage(e.image,0,0,512,512);const f=r.getImageData(0,0,512,512).data;return a.width=a.height=0,(l,n)=>{const c=Math.floor((l-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function Jc(e,t){let s;if(t){const o=Oa(t.near),i=Oa(t.far);(o||i)&&(s=(a,r)=>o?.(a,r)??i?.(a,r))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:r,end:f,original:l}=a.roof,n=s&&$c(r,s),c=n?l.clone().lerp(n,.87):l;for(let u=a.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function Qc(e,t,s,o,i,a,r){const f=i-s,l=r-o;let[n,c]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-c,p=f*m-l*h;if(Math.abs(p)>1e-8){const x=((n-s)*m-(c-o)*h)/p;if(x>0&&x<1&&1.2+x*(a-1.2)<t+.25){const b=((n-s)*l-(c-o)*f)/p;if(b>=0&&b<=1)return!0}}n=u,c=d}return!1}function Ga({mesh:e,parts:t},s,o,i,a,r){let f=!1,l=0;for(const d of t){const h=r||!s.some(([m,p])=>d.rings.some(x=>Qc(x,d.H,m,p,o,i,a)));h&&l++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=l>0,!l)return!0;const n=e.geometry;if(l===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new sn(h,1).setUsage($s))}const c=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)c.array[u++]=h;return c.needsUpdate=!0,n.setDrawRange(0,u),!0}const Ha=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function ef(e){const t=new Map,s=[];function o(i,a,r){const f=i,l=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),c=a==="raemian2021"?384:128;n.width=l?c:512,n.height=l?512:c;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new Zn(n);h.colorSpace=Jn,h.anisotropy=4;const m=new Xo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Ha.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const x=a==="ipark2021"?500/p.naturalWidth:1.14,b=p.naturalWidth*x,g=p.naturalHeight*x;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-b/2,-g/2,b,g),l){const v=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>v,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=Ha.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,r,f,l,n,c,u,d){if(!globalThis.document||!r)return;const h=Math.hypot(n,c);if(Yn(h)<6)return;const m=d?.mark,p=o(r,m,d?.inverse);if(!p)return;const x=m==="ipark2021"?4:m==="raemian2021"?.75:.25,b=.5+(d?.stripe??.24)*.5,g=u*(d?.signHeight??.78),v=Math.min(h*(2-2*b-.09),x===4?2.3:m?7.6:9.6,(u-g-.55)*2/x);if(v<=0)return;const w=new rt(new nn(v,v*x),p);w.name="단지 외벽 · "+r,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*b-c*.07/h,g+(a.base||0),l+c*b+n*.07/h),w.rotation.y=-Math.atan2(c,n),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:r}of s)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const tf=900,In=.72,qa=12;function nf(e){const t=e.length,s=e.map(([f,l],n)=>{const[c,u]=e[(n+1)%t],d=Math.hypot(c-f,u-l);return{x:f,z:l,l:d,dx:(c-f)/d,dz:(u-l)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const l=s.at(f-1),n=s[f],c=1+l.dx*n.dx+l.dz*n.dz;if(c<.22)return null;const u=(l.dz+n.dz)/c,d=-(l.dx+n.dx)/c;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===l||h===n)continue;const m=n.x-h.x,p=n.z-h.z,x=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-x*h.dx,p-x*h.dz))}}const r=Math.min(.26,.41*o/i);return r>=.075?{edges:s,inner:a.map(([f,l],n)=>[s[n].x+r*f,s[n].z+r*l])}:null}function of(e){const t=e.reduce((r,f)=>r+f.x,0)/e.length,s=e.reduce((r,f)=>r+f.z,0)/e.length;let o=null,i=-1/0;function a(r,f){let l=!1,n=1/0;for(const u of e){const d=r-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(l=!l)}const c=Math.min(n,6)-.06*Math.hypot(r-t,f-s);l&&n>4.16&&c>i+1e-6&&(i=c,o=[r,f])}a(t,s);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return o}function af({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:r,budget:f}){const l=e.length,n=2*l;if(l>36||n>f)return null;const c=nf(e);if(!c)return null;const{inner:u,edges:d}=c,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([y,S])=>{const C=y-e[0][0],A=S-e[0][1];return[y,t+In,S,(C*s+A*o)/4,(-C*o+A*s)/4,-1]},x=([y,S],C)=>[y,t+C,S];for(let y=0,S=l-1;y<l;S=y++)r(p(e[S]),p(e[y]),p(u[y]),p(u[S]),m),r(x(u[y],0),x(u[S],0),x(u[S],In),x(u[y],In),h);const b={rise:In,quads:n};if(t<24||f-n<qa)return b;const g=of(d);if(!g)return b;const v=(y,S,C,A=!1)=>[g[0]+y*s-S*o,t+C,g[1]+y*o+S*s,y/3,S/3,A?-1:0],w=(y,S,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,U])=>v(A*(2.45+S),U*(1.65+S),y,C)),M=w(.035,0),z=w(1.93,0),k=w(2.12,.09);r(...w(.035,.29),h);for(let y=0,S=3;y<4;S=y++)r(M[S],M[y],z[y],z[S],i),r(z[S],z[y],k[y],k[S],h);r(...w(2.12,.09,!0),m);for(const y of[-1.68,1.68])r(v(-1.5,y,.93),v(-.1,y,.93),v(-.1,y,1.52),v(-1.5,y,1.52),h);return b.quads+=qa,b}const Ps=new Set(["trunk","primary","secondary","tertiary"]),sf=new Set(["minor","residential","unclassified","service"]),rf=new Set(["minor","residential","unclassified"]),lf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),cf=new Set(["school","university","college","kindergarten","civic","government","public"]),ff=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,no=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),kt=e=>!!e&&e!=="no"&&e!=="0",oo=e=>kt(e.bridge)||kt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function uf(e){const t=Ps.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!kt(e.motorroad);return(t||sf.has(e.roadClass))&&!kt(e.ramp)&&!kt(e.motorroad)&&!oo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Xa(e){return!e?.roadClass||kt(e.ramp)||kt(e.motorroad)||oo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Ps.has(e.roadClass)&&!rf.has(e.roadClass)?!1:bs(e).centerline}function df(e){return lf.has(e?.roadClass)&&!kt(e.ramp)&&!kt(e.motorroad)&&!oo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function hf(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||oo(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(no))return;const o=s.map(t),[i,a]=o[0],[r,f]=o.at(-1),l=Math.hypot(r-i,f-a);if(!Number.isFinite(l)||l<2||l>74)return;const n=(r-i)/l,c=(f-a)/l;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*c;if(m<u-.06||Math.abs((d-i)*c-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:c,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Ho(e,t,s=uf){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(no))continue;const a=i.points.map(t),r=i.width/2,f=vs(a,r+.45),l=[];let n=0;for(let c=1;c<a.length;c++){const[u,d]=a[c-1],[h,m]=a[c],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const x=(h-u)/p,b=(m-d)/p,g={x:u,z:d,dx:x,dz:b,len:p,start:n,r,line:i,edges:l,p:f[c-1],q:f[c]};l.push(g),o.push(g),n+=p}}return o}function pf(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,r=e.z-o.z,f=(r*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const l=(r*o.dx-a*o.dz)/i,n=l*Math.abs(i),c=(e.length-l)*Math.abs(i);if(Math.min(n,c)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:c)-.12),m=Math.min(d,(i>0?c:n)-.12);m-h<2||s.push({e:o,at:u,s:l,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function Bs(e,{e:t,at:s,lo:o,hi:i,skew:a},r,f,l){const n=Math.min(e.half,t.r*.88),c=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,x=-1/0;for(let b=0;b<u;b++){const g=o+b*d+h,v=o+(b+1)*d-h,w=s+(g+v)*a*.5,M=e.kind===1?(v-g)*a*.5:0;for(const[z,k]of c){const y=w+z,S=w+k,C=y-Math.abs(M),A=S+Math.abs(M);if(p=Math.min(p,C),x=Math.max(x,A),C<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=A)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=l)return;const j=(P,G)=>{const N=Math.min(1,Math.max(0,(P-U.start)/U.len)),X=(U.p?.[0]??U.dz)*(1-N)+(U.q?.[0]??U.dz)*N,T=(U.p?.[1]??-U.dx)*(1-N)+(U.q?.[1]??-U.dx)*N;return[U.x+U.dx*U.len*N+G*X,.132,U.z+U.dz*U.len*N+G*T]},D=[j(y+M,v),j(y-M,g),j(S-M,g),j(S+M,v)];if(![0,2].some(P=>D.every(G=>G[P]>(P===0?r:f)/2+.35)||D.every(G=>G[P]<-(P===0?r:f)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:p,end:x}:null}function So(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function Ya(e,t){if(!Array.isArray(e)||e.length<3||!e.every(no))return null;let s=0,o=0;for(const i of e){const[a,r]=t(i);s+=a,o+=r}return[s/e.length,o/e.length]}function mf(e,t,s,o,i,a,r,f,l){const n=Ho(e,t,Xa);if(!n.length||r.length>=f)return;const c=Ho(e,t,df),u=new Map;for(const g of n)u.has(g.line)||u.set(g.line,{line:g.line,edges:g.edges,total:g.edges.at(-1).start+g.edges.at(-1).len});const d=[...u.values()];function h(g,v,w){if(r.length>=f||v<2.4||v>g.total-2.4)return!1;const M=i.get(g.line)||[];if(M.some(([Y,J])=>v>Y-w&&v<J+w))return!1;const z=g.edges.find(Y=>v>=Y.start&&v<=Y.start+Y.len);if(!z||z.r<2.75)return!1;const k=v-z.start,y=z.x+z.dx*k,S=z.z+z.dz*k;if(l.some(Y=>{const J=Math.hypot(Y[0]-y,Y[1]-S),ae=Y.length>=4?Math.abs(Y[2]*z.dx+Y[3]*z.dz)>.7:!0;return J<(ae?10.5:4.8)}))return!1;const C=-z.dz,A=z.dx,U=z.r+1.2,j=y-C*U,D=S-A*U,P=y+C*U,G=S+A*U;if(Wn([j,D],[P,G],s/2+.45,o/2+.45))return!1;for(const Y of c){if(Y.line===g.line)continue;const J=(Y.r+1.05)**2;if(So(Y,y,S)<J||So(Y,y-C*(z.r*.7),S-A*(z.r*.7))<J||So(Y,y+C*(z.r*.7),S+A*(z.r*.7))<J)return!1}const N={x:j,z:D,dx:C,dz:A,length:U*2,kind:2,half:1.65},X=z.r-.42;if(X*2<2)return!1;const T={e:z,at:v,s:U,lo:-X,hi:X,skew:0},q=Bs(N,T,s,o,f-r.length);return!q||M.some(([Y,J])=>Y<q.end+.1&&J>q.start-.1)?!1:(M.push([q.start-.1,q.end+.1]),i.set(g.line,M),l.push([y,S,z.dx,z.dz]),a&&rs(a,N,T),r.push(...q.pieces),!0)}function m(g,v,w){let M=1/0,z=0;for(const k of g.edges){const y=Math.max(0,Math.min(k.len,(v-k.x)*k.dx+(w-k.z)*k.dz)),S=(k.x+k.dx*y-v)**2+(k.z+k.dz*y-w)**2;S<M&&(M=S,z=k.start+y)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const g of[...e.buildings||[],...e.extra||[]]){if(!cf.has(g?.building))continue;const v=Ya(g.points,t);v&&p.push(v)}for(const g of e.places||[])no(g?.point)&&(g.kind==="civic"||ff.test(String(g.name||"")))&&p.push(t(g.point));p.sort((g,v)=>g[0]*g[0]+g[1]*g[1]-v[0]*v[0]-v[1]*v[1]);for(const[g,v]of p){if(r.length>=f)break;let w=null,M=null;for(const z of d){const k=m(z,g,v);k.dist<=48&&(!M||k.dist<M.dist)&&(w=z,M=k)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const x=[];for(const g of d)for(const v of g.edges)for(const w of c){if(w.line===g.line||!Xa(w.line))continue;const M=v.dx*w.dz-v.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const k=w.x-v.x,y=w.z-v.z,S=(k*w.dz-y*w.dx)/M,C=(k*v.dz-y*v.dx)/M;if(S<-w.r*.85||S>v.len+w.r*.85||C<-v.r*.85||C>w.len+v.r*.85)continue;const A=v.start+Math.max(0,Math.min(v.len,S)),U=v.x+v.dx*Math.max(0,Math.min(v.len,S)),j=v.z+v.dz*Math.max(0,Math.min(v.len,S));if(x.some(N=>N.chain===g&&Math.abs(N.at-A)<22))continue;const D=Math.abs(v.dx*w.dx+v.dz*w.dz),P=(w.r+v.r*D)/z+3.4,G=v.r>=4.25&&w.r>=3.75&&A>P+8&&g.total-A>P+8&&C>v.r+8&&w.len-C>v.r+8;x.push({chain:g,at:A,ix:U,iz:j,setback:P,fourWay:G,d2:U*U+j*j})}x.sort((g,v)=>g.d2-v.d2);for(const g of x){if(r.length>=f)break;const v=[g.at-g.setback,g.at+g.setback].map(M=>{const z=g.chain.edges.find(S=>M>=S.start&&M<=S.start+S.len),k=z?z.x+z.dx*(M-z.start):g.ix,y=z?z.z+z.dz*(M-z.start):g.iz;return{st:M,d2:k*k+y*y}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of v)if(h(g.chain,M,24)&&(w++,!g.fourWay||w>=2))break}const b=[];for(const g of e.buildings||[]){if(!g||g.industrial)continue;const v=Ya(g.points,t);v&&d.some(w=>m(w,v[0],v[1]).dist<=45)&&b.push(v)}if(b.length>=5){const g=new Uint8Array(b.length),v=[];for(let w=0;w<b.length;w++){if(g[w])continue;const M=[b[w]];g[w]=1;for(let z=w+1;z<b.length;z++)!g[z]&&Math.hypot(b[z][0]-b[w][0],b[z][1]-b[w][1])<=38&&(g[z]=1,M.push(b[z]));if(M.length>=5){const z=M.reduce((y,S)=>y+S[0],0)/M.length,k=M.reduce((y,S)=>y+S[1],0)/M.length;v.push([z,k])}}v.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of v){if(r.length>=f)break;let z=null,k=null;for(const y of d){const S=m(y,w,M);S.dist<=45&&(!k||S.dist<k.dist)&&(z=y,k=S)}if(z){for(const y of[0,-6,6,-12,12])if(h(z,k.station+y,38))break}}}}function gf(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const r=globalThis.window?.__neoMemTier?176:416,f=[],l=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Ho(e,t);if(c.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=hf(m,t);if(!p)continue;const x=p.x+p.dx*p.length,b=p.z+p.dz*p.length;if(Wn([p.x,p.z],[x,b],s/2+.35,o/2+.35))continue;const g=[p.x.toFixed(3)+","+p.z.toFixed(3),x.toFixed(3)+","+b.toFixed(3)].sort().join("/");(d.get(g)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+x,p.z+b)/2,d.set(g,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=c.length)<0||f.length>=r)break;for(const p of pf(m,c)){const x=p.e.line,b=l.get(x)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const g=Bs(m,p,s,o,r-f.length);if(!g||b.some(([w,M])=>w<g.end+.1&&M>g.start-.1))continue;b.push([g.start-.1,g.end+.1]),l.set(x,b);const v=p.at-p.e.start;n.push([p.e.x+p.e.dx*v,p.e.z+p.e.dz*v,p.e.dx,p.e.dz]),a&&rs(a,m,p),f.push(...g.pieces)}}}}mf(e,t,s,o,l,a,f,r,n);for(const[c,u]of l)i.set(c,[...i.get(c)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const vf=new Be(5398890),xf=new Be(12502728),zo=new Be(3752776),En=.12,Jt=.24,Ln=.31;function bf(e,t,s,o,i,a=vf){const r=[];for(const[d,h]of e){const m=r.at(-1);if(!m){r.push({x:d,z:h,along:0});continue}const p=d-m.x,x=h-m.z,b=Math.hypot(p,x);b<.01||(m.n=[x/b,-p/b],r.push({x:d,z:h,along:m.along+b}))}if(r.length<2)return;const f=r.at(-1).along,l=Math.min(1.5,f/3),n=[],c=[],u=t+.45;for(let d=0;d<r.length;d++){const h=r[d],m=r[d-1]?.n||h.n,p=h.n||m,x=m[0]*p[0]+m[1]*p[1];h.nx=x<-.5?p[0]:(m[0]+p[0])/(1+x),h.nz=x<-.5?p[1]:(m[1]+p[1])/(1+x),n.push([h.x-h.nx*t,h.z-h.nz*t]),c.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(c.reverse()),H:Jt});for(let d=1;d<r.length;d++){const h=r[d-1],m=r[d],p=m.along-h.along,x=(g,v,w,M=0,z=0)=>{const k=(g-h.along)/p,y=Math.max(0,Math.min(1,g/l,(f-g)/l));return[h.x+(m.x-h.x)*k+v*(h.nx+(m.nx-h.nx)*k),w===0?0:En+(w-En)*y,h.z+(m.z-h.z)*k+v*(h.nz+(m.nz-h.nz)*k),v,g,M,z]},b=g=>o(x(g,-u,En),x(g,u,En),x(g,u,0),x(g,-u,0),zo);d===1&&b(0),d===r.length-1&&b(f);for(const[g,v,w]of gs(s,h.along,p)){let M=h.along+g*p;const z=h.along+v*p;for(const k of[l,f-l,z])if(!(k<=M||k>z)){o(x(M,t,Jt,t,w),x(M,-t,Jt,t,w),x(k,-t,Jt,t,w),x(k,t,Jt,t,w),a);for(const y of[-1,1]){const S=(C,A,U,j,D)=>o(x(M,C*y,A),x(k,C*y,A),x(k,U*y,j),x(M,U*y,j),D);S(t,Jt,t+.12,Ln,zo),S(t+.12,Ln,u,Ln,xf),S(u,Ln,u,0,zo)}M=k}}}}const yf=`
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
`;function wf(){const e=new Lt({side:Nt}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+yf)},e}function Mf(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,r=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function l(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:x,agri:b,stone:g,residential:v,dropA:w,dropB:M,side:z,normalA:k,normalB:y,bands:S,backLimit:C}of e){let ie=function(I,ee,le,be,W,re){const L=V=>[[-le,be],[-le,W],[le,W],[le,be]].map(([E,$])=>{const K=fe(V,E,$);return K[6]=re,K}),Q=L(I),_=L(ee);for(let V=0;V<4;V++){const E=(V+1)%4;l(Q[V],Q[E],_[E],_[V])}l(...Q),l(..._.reverse())},F=function(I){T?T!==2&&l(...I):(l(I[0],I[1],I[3],I[6]),f(I[1],I[2],I[3]),l(I[3],I[4],I[5],I[6]))};const[A,U]=t(d),[j,D]=t(h),P=Math.hypot(j-A,D-U),G=(j-A)/P,N=(D-U)/P,X=m*.5,T=p==="retaining"&&g?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],q=T===2?b?-(x??1.5):x??1.31:X,Y=I=>{if(!I)return[-N,G];const ee=t(I);return[ee[0]-n[0],ee[1]-n[1]]},J=Y(k),ae=Y(y),fe=(I,ee,le)=>{const be=I/P,W=J[0]*(1-be)+ae[0]*be,re=J[1]*(1-be)+ae[1]*be;return[A+G*I+W*ee,le,U+N*I+re*ee,I,T?le:ee*z,q,T]};if(T?r+=P:a+=P,p==="guardrail"){const I=Math.max(1,Math.ceil(P/5));for(let ee=0;ee<I;ee++)ie(P*ee/I,P*(ee+1)/I,.065,.45,.77,7);for(let ee=.2;ee<P;ee+=2.5)ie(Math.max(0,ee-.065),Math.min(P,ee+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const I=x??2,ee=s?Math.min(1.65,Math.max(1.05,I*.45)):I,le=s?-1.25:-.45,be=Math.max(1,Math.ceil(P/4));for(let W=0;W<be;W++){const re=P*W/be,L=P*(W+1)/be;if(g){ie(re,L,.24,le,ee,10);continue}ie(re,L,.15,le,ee,8),ie(re,L,.175,ee,ee+.08,9)}continue}if(p==="block"){const I=x??1.18;if(ie(0,P,.105,0,I,4),ie(0,P,.125,I,I+.06,6),I>=1.3&&P>=2.4){const ee=Math.max(1,Math.round(P/3.2));for(let le=0;le<=ee;le++){const be=.18+(P-.36)*le/ee;ie(be-.16,be+.16,.16,0,I+.12,5),ie(be-.19,be+.19,.19,I+.12,I+.18,6)}}continue}if(v){const I=p==="hedge",ee=x!=null?x-.085:I?1.1:p==="wall"?1.44:1.03;if(ie(0,P,I?.23:.135,0,ee,4),ie(0,P,I?.27:.175,ee,ee+.085,6),x==null&&P>=.5){const le=Math.max(1,Math.round((P-.5)/4.2));for(let be=0;be<=le;be++){const W=.25+(P-.5)*be/le;if(be&&P<1.05)break;ie(W-.206,W+.206,.206,0,ee+.24,5),ie(W-.245,W+.245,.245,ee+.24,ee+.34,6)}}if(!I)continue}const we=S?.length?dr(S,P):null,ge=I=>{const ee=p==="hedge",le=p==="fence",be=Math.min(1,w?I:1,M?P-I:1);if(!T){const _=we?.depth(I)??0,V=C??X,E=Math.min(be,1-_),$=.126+.144*E,K=[fe(I,(-X-.15)*z,.06),fe(I,(-X-.15)*z,$-.022),fe(I,(-X-.127)*z,$),fe(I,(-X-.025)*z,$),fe(I,-X*z,.126+.124*E),fe(I,V*z,.126+.124*be),fe(I,V*z,.06)];if(_)for(const oe of K)oe[6]=-_;return K}const W=ee?(v?1.49:.94)+.055*Math.sin((A+U+I)*1.7):x??1.31,re=ee?(v?.22:X)*(.81+.07*Math.sin(A+3*I+U)):X;if(le)return[fe(I,0,0),fe(I,0,W)];const L=v?1.185:0,Q=v?.2:X;return[fe(I,-Q,L),fe(I,-re,W),fe(I,re,W),fe(I,Q,L)]},ue=[0];if(p==="hedge")for(let I=1.6;I<P-.25;I+=1.6)ue.push(I);if(!T){const I=Math.min(1,P/2);w&&ue.push(I),M&&P-I>ue.at(-1)&&ue.push(P-I)}if(we){ue.push(...we.rows),ue.sort((I,ee)=>I-ee);for(let I=ue.length-1;I>0;I--)ue[I]-ue[I-1]<.001&&ue.splice(I,1)}ue.push(P);let ze=ge(0);k||F(ze);for(const I of ue.slice(1)){const ee=ge(I);for(let le=1;le<ee.length;le++)l(ze[le-1],ze[le],ee[le],ee[le-1]);ze=ee}y||F(ze)}const c=new pt;c.setAttribute("position",new Ge(o,3)),c.setAttribute("edge",new Ge(i,4)),s?Kn(c,s):c.computeVertexNormals();const u=new rt(c,wf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),u.receiveShadow=!0,u}const At=.06,Ka={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},kf={beach:At+.001,estate:At-.02,field:At-.002,grass:At,park:At+.002,wood:At+.004,water:At+.006};function $n([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[r,f]=s[a],[l,n]=s[i];f>t!=n>t&&e<r+(l-r)*(t-f)/(n-f)&&(o=!o)}return o}function en([e,t],s,o,i=!0){for(let a=i?0:1,r=i?s.length-1:0;a<s.length;r=a++){const[f,l]=s[r],n=s[a][0]-f,c=s[a][1]-l,u=Math.max(0,Math.min(1,((e-f)*n+(t-l)*c)/(n*n+c*c||1)));if((e-f-n*u)**2+(t-l-c*u)**2<o*o)return!0}return!1}function Co(e,{points:t,holes:s},o){return en(e,t,o)||$n(e,t)&&!s?.some(i=>i?.length>=3&&$n(e,i)&&!en(e,i,o))}function _n(e,t,s,o,i,a){if(!s.length)return;const r=new pt;r.setAttribute("position",new Ge(s,3)),r.setAttribute("color",new Ge(o,3)),r.computeVertexNormals();const f=new Yo({vertexColors:!0,roughness:i,side:Nt}),l=new rt(r,f);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Sf(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>Bt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return $o.union(...s.map(i=>i.map(a=>a.map(([r,f])=>[o(r),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function zf(e,t,s,o){const{rings:i}=e;if(!eo(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,r=o/2+.4;try{return $o.difference(i,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([l,...n])=>Bt({points:l,holes:n},c=>c,2048)).filter(Boolean)}catch{return[]}}const jt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Cf(e,t,s=!1){const o=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=s&&e.kind==="wood"?6.5:9,r=a*.22,f=Math.max(...o),l=Math.max(...i),n=[];for(let c=Math.floor(Math.min(...o)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=l;u+=a){const d=Math.round(c*487+u),h=[c+jt(d)*2*r-r,u+jt(d+1)*2*r-r];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((c,u)=>jt(c.seed+31)-jt(u.seed+31));else if(e.kind==="estate"){for(const c of n)c.rank=Math.sqrt(c.d)+jt(c.seed+15)*83;yield*n.sort((c,u)=>c.rank-u.rank)}else yield*n.sort((c,u)=>c.d-u.d)}function Af({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:r,level:f,continuous:l=!1}){const n=new rn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(F=>F?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return n;const u=F=>Vt(F,s,o),d=[],h=[],m=[],p=[],x=[],b=[],g=[],v=[],w=[],M=[],z=[],k=[],y=[],S=s*Math.PI/180,C=Math.cos(S),A=Math.sin(S),U=[],j=(e.full?.land||e.land||[]).filter(F=>F.kind==="water"&&F.points?.length),D=Sf(e.land||[]).sort((F,I)=>Ne(F,o,!0)-Ne(I,o,!0)),P=(e.estates||[]).filter(F=>F.points.length<=512).sort((F,I)=>Ne(F,o,!0)-Ne(I,o,!0)).slice(0,20).map(F=>({...F,kind:"estate"}));for(const F of[...D,...(e.land||[]).filter(I=>I.kind!=="park"),...P]){if(r&&F.kind==="beach"||!Object.hasOwn(Ka,F.kind)||!F.points?.length)continue;const I=Bt(F,u,2048);if(!I)continue;const ee=F.kind==="water"&&F.ocean===!0,le=zf(I,ee?"ocean":F.kind,i,a);if(ee&&g.push(F),l&&F.kind==="wood"&&e.coverGrid?.some(Q=>F.points.every(([_,V])=>_>=Q.west-.01&&_<=Q.east+.01&&V>=Q.south-.01&&V<=Q.north+.01))){le.length&&U.push(F);continue}if(!le.length)continue;const be=F.kind==="water",W=new Be(Ka[F.kind]),re=kf[F.kind],L=F.kind==="field"?F.rowNormal??Js(F.points):null;for(const{rings:Q,faces:_}of le){const V=Q.flat();for(const[E,$,K]of _)for(const oe of[E,K,$]){const[de,se]=V[oe];if(ee){x.push(de,re,se),b.push(o[0]-C*de-A*se,o[1]+A*de-C*se);continue}if(F.kind==="beach"){m.push(de,re,se),p.push(W.r,W.g,W.b);continue}if(be&&F.channel){k.push(de,re,se),y.push(W.r,W.g,W.b);continue}if(!be){const B=o[0]-C*de-A*se,O=o[1]+A*de-C*se;h.push(B,O,F.kind==="estate"?-1:L?2:F.kind==="wood"?1:0),d.push(L?B*L[0]+O*L[1]:0)}(be?M:v).push(de,re,se),(be?z:w).push(W.r,W.g,W.b)}}(F.kind==="wood"||F.kind==="park"||F.kind==="estate")&&U.push(F)}for(const F of c)U.push(F);const G=()=>{_n(n,"지도 녹지",v,w,.96);const F=n.getObjectByName("지도 녹지");return F&&F.geometry.setAttribute("cover",new Ge(h,3)),F&&F.geometry.setAttribute("rowPhase",new Ge(d,1)),ks(n,F)};if(_n(n,"지도 수면",M,z,.34),_n(n,"지도 수로",k,y,.34),m.length){_n(n,"지도 해변",m,p,1);const F=n.children.at(-1).material;F.onBeforeCompile=I=>{I.vertexShader=`varying vec2 sandPoint;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),I.fragmentShader=`varying vec2 sandPoint;
`+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(x.length){const F=new pt;F.setAttribute("position",new Ge(x,3)),F.setAttribute("uv",new Ge(b,2));const I=new rt(F,Mi(n,g,r));I.name="지도 바다 · 해안선",I.userData.siteBackdrop=I.userData.__noGtao=!0,n.add(I)}if(!U.length)return G(),n;const N=new Set,X=_o(),T=_o(),q=e.full||e,Y=t.map(F=>({points:[F.a,F.b],radius:F.width/2})),J=(e.buildings||[]).filter(F=>F.residential&&F.sign&&F.height>=18),ae=[...q.buildings||[],...e.extra||[]],fe=(q.land||[]).filter(F=>F.points?.length);let ie=0;const we=!!(l||c.length),ge=we?220:96;let ue=U.filter(F=>F.kind==="wood").length;for(const F of U){const I=F.kind==="estate",ee=F.kind==="park",le=ee?48:I?96:ge;let be=le;if(F.kind==="wood"&&(be=N.size+Math.ceil((le-N.size)/Math.max(1,ue)),ue--),!(N.size>=be))for(const{p:W,seed:re}of Cf(F,o,we)){if(N.size>=be)break;const L=ee?1.68+jt(re+2)*1.2:I?1.72+jt(re+2)*1.28:1.8+jt(re+2)*1.55;if(I){if(ie>=48)break;if(!J.some(V=>{const E=Ne(V,W,!0);return E>16&&E<361})||fe.some(V=>Co(W,V,L)))continue}if(N.has(re)||!$n(W,F.points)||en(W,F.points,L)||F.holes?.some(V=>$n(W,V)||en(W,V,L))||j.some(V=>Co(W,V,L))||ae.some(V=>Co(W,V,L))||Y.some(V=>en(W,V.points,V.radius+(I?L:.4),!1))||q.roads?.some(V=>en(W,V.points,L+(V.width||5)/2+.5,!1)))continue;const[Q,_]=u(W);if(!(Math.abs(Q)<i/2+L+1&&Math.abs(_)<a/2+L+1)){if(N.add(re),I){ie++;const[V,E]=W,$=(K,oe)=>{const de=V+oe*L*Math.cos(K),se=E+oe*L*Math.sin(K),[B,O]=u([de,se]);v.push(B,At-.008,O),w.push(.14,.21,.075),h.push(de,se,-2-oe),d.push(0)};for(let K=0;K<10;K++)$(0,0),$((K+1)*Math.PI/5,1),$(K*Math.PI/5,1)}Vo(ee||l&&!I?X:T,Q,_,L,re,s*Math.PI/180,F.kind==="wood",f?.(Q,_)??0)}}}const ze=G();return To(n,"공원 조경 · 위치 추정",X,ze),To(n,"수림 표현 · 위치 추정",T,ze),n}const jf=.076;function Uf(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const r=e[i][0]-e[a][0],f=e[i][1]-e[a][1],l=Math.hypot(r,f);if(l>t){t=l;const n=r<0||r===0&&f<0?-1:1;s=r*n/l,o=f*n/l}}return[s,o]}function qo(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,r]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,r),i=Math.max(i,r);return[t,s,o,i]}function Pf(e,t,s,o,i){const{rings:a}=e,[r,f,l,n]=qo(a[0]),c=[];if(t>0&&s>0&&eo(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;c.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=r||u.l>=l||u.t<=f||u.b>=n||c.push(u.rings);for(const u of i)u.r<=r||u.l>=l||u.t<=f||u.b>=n||c.push(u.rings);if(!c.length)return[e];try{return $o.difference(a,...c).map(([d,...h])=>Bt({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Bf=`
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
`;function Rf(){const e={value:0},t={value:0},s={value:0},o=new Yo({color:4671820,roughness:.95,side:Nt});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
      ${Bf}
    `)},o}function Df({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(b=>Array.isArray(b?.points)&&b.points.length>=3);if(!a.length)return null;const r=[...e.buildings||[],...e.extra||[]],f=[];for(const b of r){if(!b?.points?.length||b.size)continue;const g=Bt(b,t,512);if(!g)continue;const[v,w,M,z]=qo(g.rings[0]);f.push({rings:g.rings,l:v-.2,b:w-.2,r:M+.2,t:z+.2})}const l=[],n=[],c=[];let u=0,d=0;const h=new Set;for(const b of a.slice(0,64)){const g=Bt(b,t,2048);if(!g)continue;const v=g.rings[0],w=Math.abs(Pt(v))/2;if(w<28)continue;const[M,z,k,y]=qo(v),S=[Math.round((M+k)*2),Math.round((z+y)*2),Math.round(w/4)].join(":");if(h.has(S))continue;h.add(S);let[C,A]=Uf(v),U=-A,j=C,D=1/0,P=-1/0,G=1/0,N=-1/0;for(const[ue,ze]of v){const F=ue*C+ze*A,I=ue*U+ze*j;D=Math.min(D,F),P=Math.max(P,F),G=Math.min(G,I),N=Math.max(N,I)}if(N-G>P-D){[C,A,U,j]=[U,j,-C,-A],D=1/0,P=-1/0,G=1/0,N=-1/0;for(const[ue,ze]of v){const F=ue*C+ze*A,I=ue*U+ze*j;D=Math.min(D,F),P=Math.max(P,F),G=Math.min(G,I),N=Math.max(N,I)}}const X=P-D,T=N-G,q=(D+P)*.5,Y=(G+N)*.5,J=Math.max(0,X*.5-1.05),ae=Math.max(0,T*.5-1.05),fe=T>=13.5&&X>=5.5?2:T>=6.2&&X>=5?1:0,ie=fe===2?ae:fe===1?-ae:0,ge=Pf(g,s,o,f,c).filter(ue=>Math.abs(Pt(ue.rings[0]))/2>=18);if(ge.length){c.push({rings:g.rings,l:M,b:z,r:k,t:y}),u++;for(const ue of ge)d+=Math.abs(Pt(ue.rings[0]))/2;for(const ue of ge){const ze=ue.rings.flat();for(const[F,I,ee]of ue.faces)for(const le of[F,ee,I]){const[be,W]=ze[le],re=be*C+W*A-q,L=be*U+W*j-Y;l.push(be,jf,W),n.push(re,L,J,ie)}}}}if(!l.length)return null;const m=new pt;m.setAttribute("position",new Ge(l,3)),m.setAttribute("parking",new Ge(n,4)),i?Kn(m,i):m.computeVertexNormals();const p=Rf(),x=new rt(m,p);return x.name="지도 주차장",Object.assign(x.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),x.receiveShadow=!0,x}function Ff({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:r=!1,wake:f}){const l=_l({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:r}),n=new rn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),d=Math.sin(c),h=_=>Vt(_,t,s),m=Sl(),p=[],x=ef(f);let b=!1,g=!1;const v=[];function w(){if(x.show(b),g)for(const _ of v)_.visible=!1}const M=l?.connected?ki(e,a):null,{visual:z,junctions:k}=Lo(e),y=new Map,S=gf(z,h,o,i,k,y),C=ms(z,h,o,i,s,y,a),A=Af({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:M,level:l,continuous:!!l?.connected});if(n.add(A),l)for(const _ of A.children)(_.name==="지도 녹지"||_.name==="지도 해변"||_.name==="지도 수로")&&Kn(_.geometry,l);const U=Df({data:z,project:h,w:o,d:i,level:l});U&&n.add(U);const j=new Map,D=[],P=new Map;function G(_){return j.has(_)||j.set(_,{pos:[],rgb:[],attr:[]}),j.get(_)}function N(_,V,E,$,K){for(const oe of[V,E,$])_.pos.push(oe[0],oe[1],oe[2]),_.attr.push(oe[3]||0,oe[4]||0,oe[5]||0,oe[6]||0);for(let oe=0;oe<3;oe++)_.rgb.push(K.r,K.g,K.b)}function X(_,V,E,$,K,oe){N(_,V,E,$,oe),N(_,$,K,V,oe)}let T=tf,q=0,Y=0,J=0,ae=0,fe=0;const ie=e.extra?[...e.buildings,...e.extra]:e.buildings,we=ds(e),ge=Qs(ie,e.shops),ue=Tc(e.roads||[],h),ze=[],F=l?.connected?e.distantBuildings:null;let I=0;for(let _=0;_<ie.length+(F?.length||0);_++){const V=_>=ie.length,E=V?F[_-ie.length]:ie[_],$=Bt(E,h);if(!$)continue;const{rings:K,faces:oe}=$;if(eo(K[0],o,i,K.slice(1))&&(V||E.size||!mi(K,o,i))){!V&&!E.size&&J++;continue}const de=K[0].reduce(([De,_e],[Oe,We])=>[De+Oe,_e+We],[0,0]),se=ge.get(E),B=se?.length&&!E.residential&&!E.industrial,O=E.estimated&&!E.explicitHeight&&!E.registryHeight&&E.floors&&E.height===E.floors*3,he=E.building==="house"?2.8:E.building==="greenhouse"?3.1:E.building==="barn"?3.8:E.building==="religious"?4.2:E.building==="school"?3.6:B||E.building==="retail"?3.5:3,H=E.industrial&&E.floors===1&&E.estimated&&!E.registryHeight&&!E.explicitHeight?Math.max(6,E.height):O?he*E.floors:Math.min(V?650:400,Math.max(2,Number(E.height)||7)),te=G(V?"skyline":Math.round(Math.atan2(de[0],de[1])*12/Math.PI)),pe=l?l(de[0]/K[0].length,de[1]/K[0].length):0,ne={mesh:{visible:!0},start:te.pos.length/3,rings:K,H:H+pe,base:pe};(te.parts??=[]).push(ne),V||P.set(E,ne);const ke=K[0],Ce=ke.reduce((De,_e,Oe)=>{const We=ke[(Oe+1)%ke.length];return Math.max(De,Math.hypot(_e[0]-We[0],_e[1]-We[1]))},0),xe=Math.abs(Pt(K[0]))/2,Se=!!(e?.industrialZones?.length&&E.points?.length&&e.industrialZones.some(De=>Ne(De,E.points[0],!0)===0)),{kind:Me,seed:Ue,pitch:Ve,levels:Ae,ux:Ee,uy:He,shell:$e,roof:ln,accent:Wt,design:vt,hall:tt}=wl(E.points,H,E);ne.use=B?Pe.shop:vr(E,H,{kind:Me,levels:Ae,hall:tt,district:we,area:xe,span:Ce,inIndustrialZone:Se});const ao=!!vt||!!E.levels||!!E.sign&&E.residential===!0&&H>=18,{shell:so,roof:cn}=bl(ne.use,Ue,$e,ln,ao),Ot=V?null:Vc(K[0],ue);se&&Ot&&!E.industrial&&!E.residential&&ze.push({...Ot,project:h,base:pe,height:H-.23,levels:Ae,shops:se,owner:ne});const Z=new Be(so),me=new Be(cn),ve=Z.clone().multiplyScalar(.68),Le=K.flat(),Re=Me===4||ne.use===Pe.factory||ne.use===Pe.warehouse||ne.use===Pe.barn,Fe=-Ee*u+He*d,je=-Ee*d-He*u,nt=De=>{const[_e,Oe]=Le[De],We=_e-Le[0][0],et=Oe-Le[0][1];return[_e,H,Oe,(We*Fe+et*je)/(Re?.72:3.6),(-We*je+et*Fe)/5,Re?-2:-1,Ue]},fn=E.estimated!==!1,un=[Pe.house,Pe.factory,Pe.warehouse,Pe.religious,Pe.greenhouse,Pe.barn].includes(ne.use),xt=E.roof!=="flat"&&(E.industrial||E.building||l?.connected&&(tt>0||un))&&!V&&!E.size&&!E.registryHeight&&!E.explicitHeight&&fn&&K.length===1&&(Ae<=2||ne.use===Pe.religious&&Ae<=3)&&Kc(Le,ne.use,H);if(xt){const[De,_e,Oe,We]=[0,1,2,3].map(Ze=>nt((Ze+xt.i)%4)),et=(Ze,zt)=>Ze.map((Gt,bt)=>bt===1?H+xt.rise:(Gt+zt[bt])/2),qe=et(De,_e),Xe=et(Oe,We);X(te,De,qe,Xe,We,me),X(te,qe,_e,Oe,Xe,me),ne.H+=xt.rise,ne.roof={block:E,end:te.pos.length/3,original:me};const Ie=Ze=>Ze.slice(0,3);N(te,Ie(De),Ie(_e),Ie(qe),Z),N(te,Ie(Oe),Ie(We),Ie(Xe),Z)}else{for(const[De,_e,Oe]of oe)N(te,nt(De),nt(Oe),nt(_e),me);!V&&!E.size&&(ne.roof={block:E,end:te.pos.length/3,original:me})}const Sn=!V&&E.residential&&H>=18&&K.length===1&&T>0&&af({ring:K[0],H,U:Fe,V:je,shell:Z,roof:me,quad:(...De)=>X(te,...De),budget:T});if(Sn&&(T-=Sn.quads),!V)for(const De of K)p.push({pts:De,H,owner:ne});const Rs=!V&&E.sign?al(K[0],Fe,je):null;for(const De of K)for(let _e=0,Oe=De.length-1;_e<De.length;Oe=_e++){const[We,et]=De[Oe],[qe,Xe]=[De[_e][0]-We,De[_e][1]-et],Ie=Math.hypot(qe,Xe);if(Ie<1e-6)continue;const Ze=De===K[0]&&_e===Ot?.i,zt=ne.use===Pe.factory||ne.use===Pe.warehouse||ne.use===Pe.barn,Gt=ue.length||!tt?Ze:De===K[0]&&qe*Fe+Xe*je<-.8*tt,bt=(E.industrial===!0||["factory","warehouse","barn"].includes(E.building)||(Se||we==="industrial")&&!E.residential&&Ie>=9)&&!E.holes?.length,Rt=(H-.23)/Math.max(1,Ae),Ct=zt&&Gt&&!V&&Ie>=6&&H>=3&&(Ae===1&&tt>0||bt&&Ae<=2&&Rt>=2.7),io=zt?4.6:ne.use===Pe.greenhouse?3.2:ne.use===Pe.shop?3.3:ne.use===Pe.religious?3.8:3.55,ea=V?Math.max(1,Math.round(Ie/Ve)):Ct?Math.max(Ie>=6?3:1,2*Math.floor(Ie/io/2)+1):ne.use===Pe.house?Ze?Math.min(4,Math.max(1,Math.round(Ie/4.2))):Math.max(1,Math.min(2,Math.floor(Ie/6.5))):Math.max(1,Math.round(Ie/(Ze?io:io*1.4))),zn=Ct?6+Math.min(.86,4.2/Rt):Me+.1+.8*((Ue+(_e+1)*.61803398875)%1),Cn=(ot,lt,qt)=>[We+ot*qe,lt,et+ot*Xe,ot*ea-(Ct||Ze&&ne.use===Pe.shop?Math.floor(ea/2):0),lt*Ae/(V?H:H-.23),qt,Ue],Ht=(ot,lt,qt,dn)=>X(te,Cn(0,ot,dn),Cn(1,ot,dn),Cn(1,lt,dn),Cn(0,lt,dn),qt);if(!V&&(E.levels||E.sign&&H>=18)&&De===K[0]){const ot=new Be(Wt??7049602),lt=new Be(10197902),qt=Yn(Ie);if(qt<16&&(!E.housingFloors||Math.abs(qe*Fe+Xe*je)<Ie*.4)){if(Ht(0,3,lt,0),Ht(3,H-.23,Z,0),Rs?.has(_e)){const Ke=n.children.length;x.add(n,ne,E.sign,We,et,qe,Xe,H,vt),n.children.length>Ke&&v.push(n.children[Ke])}const mt=(Ke,ft)=>[We+Ke*qe-Xe*.04/Ie,ft,et+Ke*Xe+qe*.04/Ie],Ye=vt?.stripe??.24,ct=H*(vt?.rise??1)-.23,yt=(Ke,ft,hn,gt,Xt)=>X(te,mt(Ke,hn),mt(ft,hn),mt(ft,gt),mt(Ke,gt),Xt);yt(.025,Ye,3,ct,ot),vt&&(yt(Ye+.01,Ye+.027,3,H-.23,ve),yt(.86,.98,3,Math.min(.39*H,15),ot),.13*H>3&&yt(Ye+.027,.86,3,Math.min(.13*H,5.5),lt))}else if(qt<6)Ht(0,H-.23,Z,Ie>=2.1?zn:0);else{const mt=Math.max(1,Math.round((Ie+1e-9)/12)),Ye=(ct,yt,Ke,ft)=>[We+ct*qe-Ke*Xe/Ie,yt,et+ct*Xe+Ke*qe/Ie,ct*mt*3,yt*Ae/(H-.23),ft,Ue];for(let ct=0;ct<mt;ct++){const yt=ct/mt,Ke=(ct+1/3)/mt,ft=(ct+1)/mt,hn=(gt,Xt,ta,na,Ds,An)=>X(te,Ye(gt,ta,Xt,An),Ye(na,ta,Xt,An),Ye(na,H-.23,Xt,An),Ye(gt,H-.23,Xt,An),Ds);hn(yt,0,0,Ke,ot,zn),hn(Ke,.57,0,ft,Z,zn);for(const gt of[Ke,ft])X(te,Ye(gt,0,0,0),Ye(gt,0,.57,0),Ye(gt,H-.23,.57,0),Ye(gt,H-.23,0,0),ve);X(te,Ye(Ke,H-.23,0,0),Ye(ft,H-.23,0,0),Ye(ft,H-.23,.57,0),Ye(Ke,H-.23,.57,0),me)}}}else{const ot=E.residential&&H>=18&&Yn(Ie)<=16&&Math.abs(qe*Fe+Xe*je)<.2*Ie,lt=!V&&!ot&&Ie>2&&H>=2.6&&H<3.5&&ne.use!==Pe.other&&(!tt||ne.use===Pe.house||ne.use===Pe.shop||ne.use===Pe.greenhouse||ne.use===Pe.barn);lt&&(ne.low??=[]).push(te.pos.length/3),(Ze||Ct)&&(ne.front??=[]).push(te.pos.length/3),Ht(0,V?H:H-.23,Z,!ot&&Ie>2&&(H>=3.5||(tt>0||lt)&&!V)?zn:0)}V||(Sn?Ht(H-.23,H+Sn.rise,Z,0):Ht(H-.23,H,ve,0))}if(l){for(let De=ne.start*3+1;De<te.pos.length;De+=3)te.pos[De]+=pe;for(const De of K)for(let _e=0;_e<De.length;_e++){const[Oe,We]=De.at(_e-1),[et,qe]=De[_e],Xe=Math.ceil(Math.hypot(et-Oe,qe-We)/(V?16:6));let Ie=Oe,Ze=We;for(let zt=1;zt<=Xe;zt++){const Gt=zt/Xe,bt=Oe+(et-Oe)*Gt,Rt=We+(qe-We)*Gt,Ct=Vl(l,Ie,Ze,bt,Rt)-.2;Ct<pe-.2&&X(te,[Ie,Ct,Ze],[bt,Ct,Rt],[bt,pe,Rt],[Ie,pe,Ze],ve),Ie=bt,Ze=Rt}}}ne.end=te.pos.length/3,V?I++:E.size?Y++:q++}const ee=G("roads");for(const _ of e.roads){if(_.bridge===!0)continue;const V=ua(_);let E;for(const $ of _.points){const K=h($);if(E&&Wn(E,K,o/2+V,i/2+V)){ae++;break}E=K}}for(const _ of z.roads){const{paving:V,curb:E,margin:$}=m.startRoad(_,ee.pos.length/3),K=_.points.map(h),oe=ua(_);if(_.bridge===!0){K.some((B,O)=>O&&Wn(K[O-1],B,o/2+oe,i/2+oe))&&fe++,bf(K,oe,k.get(_),(...B)=>X(ee,...B),p,V);continue}const de=vs(K,oe+$);let se=0;for(let B=1;B<K.length;B++){const[O,he]=K[B-1],[ce,H]=K[B],te=ce-O,pe=H-he,ne=Math.hypot(te,pe);if(ne<.01)continue;const ke=(xe,Se,Me,Ue=0,Ve=0)=>{const Ae=de[B-1],Ee=de[B],He=pe/ne,$e=-te/ne;return[O+te*xe+Se*((Ae?.[0]??He)*(1-xe)+(Ee?.[0]??He)*xe),Me,he+pe*xe+Se*((Ae?.[1]??$e)*(1-xe)+(Ee?.[1]??$e)*xe),Se,se+ne*xe,Ue,Ve]},Ce=_.roadClass==="path"?.106:.12;for(const[xe,Se,Me]of[[oe+$,.087,E],[oe,Ce,V]]){const Ue=xe===oe?oe:0;for(const[Ve,Ae,Ee]of Ue?gs(k.get(_),se,ne):[[0,1,0]])X(ee,ke(Ve,xe,Se,Ue,Ee),ke(Ve,-xe,Se,Ue,Ee),ke(Ae,-xe,Se,Ue,Ee),ke(Ae,xe,Se,Ue,Ee),Me);for(const Ve of B===1?[0,1]:[1]){if(de[B-1+Ve])continue;const Ae=Ee=>[O+te*Ve+xe*Math.cos(Ee*Math.PI/6),Se-.009,he+pe*Ve+xe*Math.sin(Ee*Math.PI/6)];for(let Ee=0;Ee<12;Ee++)N(ee,ke(Ve,0,Se-.009),Ae(Ee),Ae(Ee+1),Me)}}se+=ne}}for(const{line:_,tris:V}of Vr(z.roads,h)){const{paving:E}=m.startRoad({..._,lanes:1,width:3},ee.pos.length/3);for(const[$,K,oe]of V)N(ee,$,K,oe,E)}if(S.length){m.startRoad({surface:"asphalt"},ee.pos.length/3);const _=new Be(15329503);for(const[V,E,$,K]of S)X(ee,V,E,$,K,_)}for(const[_,V]of j){if(!V.pos.length)continue;const E=new pt;if(E.setAttribute("position",new Ge(V.pos,3)),E.setAttribute("color",new Ge(V.rgb,3)),E.computeVertexNormals(),E.setAttribute("street",new Ge(V.attr,4)),_!=="roads"){const K=new Uint8Array(V.pos.length/3);for(const oe of V.parts){K.fill(oe.use,oe.start,oe.end);for(const de of oe.low||[])K.fill(oe.use+20,de,de+6);for(const de of oe.front||[])K.fill(K[de]+40,de,de+6)}E.setAttribute("facadeUse",new $a(K,1))}_==="roads"&&(m.bindRoads(E),l&&Kn(E,l));const $=new rt(E,_==="roads"?m.road:m.wall);$.userData.siteBackdrop=!0,$.userData.__noGtao=!0,$.receiveShadow=!0,n.add($),V.mesh=$,_==="skyline"&&($.name="원경 건물"),_!=="roads"&&D.push({mesh:$,parts:V.parts,far:_==="skyline",outside:!1})}const le=Mf(C,h,l);le&&n.add(le);const be=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],W=ht-Math.max(Math.abs(s[0]),Math.abs(s[1]));let re;const L=ws(p,A.userData.treeShadows);if(L&&l){const _=L.mesh.geometry;L.mesh.geometry=Qo(_,l,!0),_.dispose()}L&&n.add(L.mesh);const Q=Yc(n,ze);return{group:n,shore:M,count:q,distantCount:I,illustrated:Y,omitted:J,cutRoads:ae,cutBridges:fe,walls:p,level:l,setAerial(_,V){Jc(D,_?V:null),m.setAerial(_),g=_===!0,w()},baseAt:(_,V,E)=>P.get(_)?.base??l?.(V,E)??0,displayed:_=>!!P.get(_)?.mesh?.visible,lighting(_){A.userData.applyWater?.(_),A.userData.applySeason?.(_),U?.material.userData.apply?.(_),le?.material.userData.weather(_.weather),m.apply(_),b=_.night;const V=_.sun;L?.paint(_.weather,_.night,V?.dir?{dir:[-V.dir[0],V.dir[1],V.dir[2]]}:V,_.season)},update(_,V=!1){const E=o/2-_.position.x,$=_.position.z-i/2,K=_.position.y;if(!re||re.x!==E||re.z!==$||re.h!==K||re.walking!==V){re={x:E,h:K,z:$,walking:V};let oe=!1;for(const de of D)if(de.far){const se=Math.max(Math.hypot(E,$),Math.hypot(o,i)/2)>=W;(se||de.outside)&&Ga(de,be,E,K,$,V),de.outside=se}else Ga(de,be,E,K,$,V)&&(oe=!0);oe&&(Q.sync?.(),L?.refresh())}w()},dispose(){n.removeFromParent(),L?.dispose(),A.removeFromParent();for(const _ of A.children)_.geometry.dispose(),_.material.dispose();Q();for(const _ of n.children)_.geometry.dispose();U?.material.dispose(),le?.material.dispose(),x.dispose(),m.dispose(),M?.dispose()}}}function If(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,r)=>a!==o.dir[r]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Xf(e,t,s,o){const{scene:i,camera:a,w:r,d:f}=e;let l,n,c,u,d,h;const m=i.children.find(j=>j.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,x=i.children.filter(j=>j.userData.yardStripe),b=new Set,g={value:null},v=[-.55,.64,.53],w=p?jc(e,m,o):null;let M=null,z=null;function k(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-f/2)}function y(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function S(){if(y(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),l?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const j of b)j.visible=!0;b.clear()}}function C(){if(c){if(n){n.group.visible=!0;for(const D of x)D.visible&&(b.add(D),D.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(c);const j=new Map;for(const{pts:D,owner:P}of n.walls||[])j.has(P)||j.set(P,[]),j.get(P).push(D.map(([G,N])=>[r/2-G,f/2+N]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),l.apply({...c,mapped:!!n}),g.value=c.sun?.dir||v,n?.level&&!h&&(h=Nl(i,n.level,{...c,w:r,d:f,groundSun:g,grain:l.grain,shore:n.shore})),h){const j=n.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:f/2,radius:D,height(P,G){const N=r/2-P,X=G-f/2,T=D/Math.max(D,Math.hypot(N,X));return j(N*T,X*T)}}}d.apply(c),h?w?.show(c,n,j=>{const D={...c,sun:j};t.siteSun=j?.alt>0?j:null,s(t.siteSun?"현장":"기본"),n.lighting(D),l.relight(),g.value=j?.dir||v}):w?.dispose(),o()}}function A(j,D=!1){if(D&&If(c,j)||!j&&!c)return;if(S(),(!j?.data||c?.data!==j.data||c?.terrain!==j.terrain||c?.bearing!==j.bearing||c?.offset!==j.offset)&&(n?.dispose(),n=null),(!u||!j||c?.terrain!==j.terrain||c?.offset!==j.offset||c?.bearing!==j.bearing||c?.data!==j.data||c?.season!==j.season||c?.weather!==j.weather||c?.night!==j.night)&&(u?.dispose(),u=null),c=t.siteContext=j,!c){w?.dispose(),s("기본");return}try{l??=_c(e),d??=gi(e),j.data&&!n&&(n=Ff({...j,w:r,d:f,connected:p,wake:o}),i.add(n.group)),j.terrain&&!u&&(u=Si({...j,w:r,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(G){throw S(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,c=t.siteContext=null,s("기본"),G}}function U(){S(),w?.dispose(),u?.dispose(),u=null,l?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,l=null,c=null}return t.siteContext&&A(t.siteContext),{beforeFrame(j){return z=j,o(),()=>{z===j&&(z=null)}},apply:A,suspend:S,resume:C,dispose:U,active:()=>!!c,clearOrbit(){const j=k();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,D)=>!!n?.group.visible&&Wi(e,t,j,D,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!c))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const D=M&&a.near===M.near?M.base:a.near,P=a.position.y-(k()?.ground??0),G=Math.max(D,Math.min(12,P/32));G!==a.near&&(a.near=G,a.updateProjectionMatrix(),M={base:D,near:G})}else y();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Ai(e.renderer.domElement,a,c.bearing),Ni(e,c,n,t.fp?.on||t.fp?.trans),!!l.update()||!!j}}}const Vn=(e,t,s)=>Math.max(t,Math.min(s,e));function Ef({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const r=k=>Vt(k,t,s),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const y=vi(k,r);if(!y||eo(y[0],o,i,y.slice(1)))continue;const S=Math.sqrt(Ne(k,s,!0)),C=Vn(k.height||5,2,400);let A=0,U=0;for(const j of y[0])A+=j[0],U+=j[1];f.push({distance:S,height:C,angle:Math.atan2(A,U)})}f.sort((k,y)=>k.distance-y.distance);const l=e.roads.map(k=>Math.sqrt(Ne(k,s,!1))).sort((k,y)=>k-y),n=Math.max(o,i),c=f.slice(0,4),u=Math.max(0,...c.map(k=>k.height)),d=c[0]?.distance||0,h=l.length?Math.min(l[0]+9,c.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,x=-1/0;for(let k=0;k<12;k++){const y=Math.PI-.58+k*Math.PI/6;let S=0;for(const C of c){const A=Math.cos(y-C.angle);S+=(A>.65?-3:-A)/(1+C.distance/50)}S>x&&(x=S,p=y)}const b=Qn({data:e,bearing:t,offset:s},o,i).filter(k=>k.kind!=="road"&&k.distance<100),g=b.filter((k,y)=>b.findIndex(S=>S.name===k.name)===y).slice(0,3);let v=m;if(g.length){let k=0,y=0;for(const S of g){const C=S.height>20?1.85:1;k+=C*S.x/S.distance,y+=C*S.z/S.distance,v=Math.max(v,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,y)>.45&&(p=Math.atan2(-k,-y))}const w=g.length&&e.extra?.length?1.06:Vn(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(v*2/Vn(a,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/Vn(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function Yf(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:r,span:f,vx9:l,vy9:n}=Ef(e,t,s,o.aspect),c={rx:a,ry:-r,zoom:.88,dk9:1,vx9:l,vy9:n};if(!i(c))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/d)})}export{qf as Controls,Yf as moveOverview,Xf as siteView};
