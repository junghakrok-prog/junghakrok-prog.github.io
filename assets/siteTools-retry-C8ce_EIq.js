const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-BgVb8PEj.js","./vendor-three-CKwYLB-a.js"])))=>i.map(i=>d[i]);
import{d as ye,bT as Gt,j as B,cD as Uo,cG as Os,e as Gs,r as Hs,_ as qs}from"./index-DFU5hmbR.js";import{V as Ke,al as Xs,I as Po,D as fn,y as Xt,L as Rt,B as yt,F as He,ay as Ht,x as Yt,M as ct,f as Ee,az as ts,m as to,t as $o,r as ln,s as Zo,R as jn,aA as ns,ah as un,b as Et,J as dn,X as Bo,aw as Ys,ao as an,ap as Jo,O as Ks,o as $s,aB as fo,aC as uo,aD as Zs,W as os,w as ia,k as Js,aE as Qs,S as Un,a9 as as,n as no,ar as ra,aF as ei,aG as la,C as ti,aH as ni,T as oi,a5 as ss,aI as ai,a2 as si,aJ as ii}from"./vendor-three-CKwYLB-a.js";import{n as oo,f as ri,s as bn,l as ca,t as Lt,a as _t,b as li,i as ao,c as ci}from"./siteSources-retry-eHuKTUbP.js";import{bM as fi,bN as Rn,bO as ui,bP as ho,bQ as di,bR as hi,bS as is,bT as rs,bU as fa,bV as pi,bW as mi,bX as gi,bY as vi,bZ as ls,b_ as ua,b$ as xi,c0 as da,c1 as bi,c2 as yi,c3 as wi,c4 as Mi,c5 as Si,c6 as Qo,c7 as We,c8 as bt,c9 as qt,ca as ki,cb as ha,cc as ea,cd as so,ce as zi,cf as pa,cg as Ci,ch as Ai}from"./usePreviewWarm-QRscl8U3.js";import{l as po,a as ji,b as Ui,h as cs,s as Pi,c as Bi,d as kt,e as Ri,m as Di,t as Fi}from"./siteEnvironment-retry-BsKnpkKG.js";import{b as ma}from"./siteLocator-retry-xhpvJfId.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-C5pQ5Y3Z.js";function Ii(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const Xn=new WeakMap;function fs(e,t){e.style.setProperty("--north",t+"deg")}function Ei(e,t){const s=Xn.get(e)||{};return s.node=t,Xn.set(e,s),s.angle!=null&&fs(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Li(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(Ii(s,o[0],o[2])*10)/10;let a=Xn.get(e);a||Xn.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&fs(a.node,i))}const rn=new WeakMap,st=new Ke,_i=135;function Vi(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Ti(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Ni(e){const t=rn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function ga(e){const t=rn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Wi(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};rn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},l=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},r=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=l(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",r,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",r,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",c,!0)),rn.get(e)===o&&rn.delete(e)}}function Oi(e,t,s,o,i=16){const a=new Set,l=[];for(const f of e){const{name:r,half:n}=f;let{x:c,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=r.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(c<-24||c>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),g=Math.max(t-n-6,t/2),y=Math.min(Math.max(28,d+2),s-6);c=Math.max(p,Math.min(g,c)),u=Math.max(y,Math.min(s-6,u))}else if(c<n+5||c>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,g,y,v])=>c+n>p&&c-n<y&&u>g&&u-d<v))continue;if(!l.some(p=>Math.abs(c-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(l.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(m),l.length>=i))break}}return l}function Gi([e,t,s],[o,i,a],l){const f=o-e,r=a-s;if(i<.75*Math.hypot(f,r))return!0;for(const{pts:n,H:c,owner:u}of l){const d=u?.H??c;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,g]of n){const y=p-h,v=g-m,x=f*v-r*y;if(Math.abs(x)>1e-8){const w=((h-e)*v-(m-s)*y)/x;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*r-(m-s)*f)/x;if(M>=0&&M<=1)return!0}}h=p,m=g}}return!1}function Hi(e,t,s){const[o,i,a,l]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,l+4]}function qi(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-l)*(s-f)/(n-f)+l&&(o=!o)}return o}const va=new WeakMap;function Xi(e){let t=va.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);va.set(e,t)}return t}function Yi([e,t,s],[o,i,a],l,f=2.5){const r=o-e,n=a-s,c=Math.hypot(r,n);if(c<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of l||[]){const{pts:g,H:y,owner:v}=p,[x,w,M,z]=Xi(p);if(M<u||x>d||z<h||w>m)continue;const S=v?.H??y;if(S<=Math.min(t,i)||v?.mesh?.visible===!1||qi(g,e,s))continue;let[b,k]=g.at(-1);for(const[C,U]of g){const P=C-b,j=U-k,I=r*j-n*P;if(Math.abs(I)>1e-8){const R=((b-e)*j-(k-s)*P)/I;if(R*c>f&&R<.98&&t+R*(i-t)<S){const W=((b-e)*n-(k-s)*r)/I;if(W>=0&&W<=1)return!0}}b=C,k=U}}return!1}function Ki([e,t,s],[o,i,a],l,f,r){let n=.01,c=.99;const u=[[e,o,0,l],[t,i,0,f],[s,a,0,r]];for(const[d,h,m,p]of u){const g=h-d;if(Math.abs(g)<1e-8){if(d<=m||d>=p)return!1;continue}let y=(m-d)/g,v=(p-d)/g;if(y>v&&([y,v]=[v,y]),n=Math.max(n,y),c=Math.min(c,v),n>=c)return!1}return!0}function $i(e,t,s,o,i,a,l){let f=1/0,r=1/0,n=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,s]){if(st.set(w,M,z).project(e),st.z<-1||st.z>1)continue;u++;const S=(st.x+1)*i/2,b=(1-st.y)*a/2;f=Math.min(f,S),n=Math.max(n,S),r=Math.min(r,b),c=Math.max(c,b)}st.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(st.x+1)*i/2,h=(1-st.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/l,h-22/l,d+24/l,h+20/l];const m=i*.46,p=a*.44,g=Math.min(m,Math.max(44/l,n-f+14/l)),y=Math.min(p,Math.max(40/l,c-r+12/l)),v=(f+n)/2,x=(r+c)/2;return[v-g/2,x-y/2,v+g/2,x+y/2]}function Zi({renderer:e,camera:t,w:s,d:o,h:i,scene:a},l,f,r){const n=e.domElement,c=rn.get(n);if(!c)return;const{host:u}=c,d=!!r;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(c.expanded||"");if(c.signature===h&&c.layout===f&&c.width===n.width&&c.height===n.height)return;c.layout!==f&&(c.places=oo(l,s,o),c.nodeSizes.clear()),(c.width!==n.width||c.height!==n.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const y=u.getBoundingClientRect(),v=!!globalThis.__rot90,x=y[v?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const L of w){const X=L.dataset?.place;X&&M.set(X,L)}const z=[],S=a?.userData?.__neoBounds?.topH||i||5;d||z.push($i(t,s,o,S,p,g,x));const b=u.parentElement?.querySelector?.(".ns-stamp");b&&b.offsetWidth>0&&z.push([b.offsetLeft-6,b.offsetTop-5,b.offsetLeft+b.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/x)],[0,g-42/x,p,g]);const k=typeof performance<"u"?performance.now():0;if(!c.blockedCache||k-c.blockedAt>220){const L=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],Z=(y.width||p)*.85,fe=(y.height||g)*.85,ce=new Set,ie=Me=>{if(!Me||ce.has(Me)||Me===u||Me===n||Me===b||Me.contains?.(u)||Me.contains?.(n))return;ce.add(Me);const ge=Me.getBoundingClientRect?.();ge&&ge.width>0&&ge.height>0&&(ge.width<Z||ge.height<fe)&&L.push(Hi(y,ge,v))};for(const Me of Y)ie(Me);for(const Me of[n?.parentElement,n?.parentElement?.parentElement])for(const ge of Me?.children||[]){const re=ge.getBoundingClientRect?.();re&&re.width>0&&re.height>0&&re.width<(y.width||p)*.55&&re.height<(y.height||g)*.35&&ie(ge)}c.blockedCache=L,c.blockedAt=k}const C=[...z.map(L=>L.map(X=>X*x)),...c.blockedCache],U=[s/2-t.position.x,t.position.y,t.position.z-o/2],P=[t.position.x,t.position.y,t.position.z],j=c.expanded?[...c.places.filter(L=>L.name===c.expanded),...c.places.filter(L=>L.name!==c.expanded)]:c.places,I=[];for(const L of j){if(d&&L.kind==="road")continue;const X=f.baseAt?.(L.block,L.x,L.z)??0;if(L.kind==="road"&&Gi([L.x,X+1,L.z],U,f.walls)||L.block&&!f.displayed(L.block))continue;const Y=M.get(L.name);if(!Y)continue;let Z=c.nodeSizes.get(Y);Z||(Z={w:Y.offsetWidth||64,h:Y.offsetHeight||26},c.nodeSizes.set(Y,Z));const fe=c.expanded===L.name,ce=d?[Math.min(Math.max(L.height*.45,3.8),8.5),Math.max(3.6,L.height+1)]:L.height>14?[L.height+1.2,L.height*.55,L.height*.25]:[L.height>0?L.height+(L.kind==="park"?4:1.2):L.kind==="park"?4:L.kind==="road"?1:3.5];for(const[ie,Me]of[[L.x,L.z],...L.near?[L.near]:[]]){const ge=s/2-ie,re=o/2+Me;for(const ze of ce){const oe=ze+X,O=Math.hypot(ge-t.position.x,oe-t.position.y,re-t.position.z);if(d&&O>_i||(d||t.position.y<S+6)&&Ki(P,[ge,oe,re],s,S,o)||(st.set(ge,oe,re).project(t),st.z>1||st.z<-1))continue;const D=(1+st.x)*p/2,Q=(1-st.y)*g/2;if(!fe&&(D<0||D>p||Q<0||Q>g)||Yi([ie,oe,Me],U,f.walls,d?2.5:15))continue;const xe=L.kind==="road"?1:Vi(O,d,fe),T=Z.w*x*xe/2,pe=Z.h*x*xe;I.push({...L,node:Y,x:D*x,y:Q*x,half:T,boxH:pe,scaleFactor:xe,camDist:O,expanded:fe})}}}const R=Ti(p*x,g*x,d),W=Oi(I,p*x,g*x,C,R),H=new Map;for(const L of W)H.set(L.node,L);const G=[];for(const L of w){const X=H.get(L);if(!X){L.style.visibility="hidden";continue}L.style.visibility="visible";const Y=Math.round(X.x/x*2)/2,Z=Math.round(X.y/x*2)/2,fe=X.scaleFactor??1;L.style.transform=fe===1?`translate(${Y}px,${Z}px) translate(-50%, -100%)`:`translate(${Y}px,${Z}px) translate(-50%, -100%) scale(${fe})`;const ce=X.expanded||X.camDist<=140?1:Math.max(.86,Math.round((1-(X.camDist-140)*.14/450)*100)/100);if(L.style.opacity=ce===1?"":String(ce),!v&&Number.isFinite(y.left)&&Number.isFinite(y.top))G.push({name:X.name,kind:X.kind,left:y.left+X.x-X.half,right:y.left+X.x+X.half,top:y.top+X.y-X.boxH,bottom:y.top+X.y});else if(v&&typeof L.getBoundingClientRect=="function"){const ie=L.getBoundingClientRect();G.push({name:X.name,kind:X.kind,left:ie.left,right:ie.right,top:ie.top,bottom:ie.bottom})}}c.visibleRects=G}function Ji({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:l},f,r,n,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,g=new Ke;let y=1/0,v=-1/0,x=1/0,w=-1/0;for(const S of[0,s])for(const b of[0,p])for(const k of[0,o]){if(g.set(S,b,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+h*(1+(c?g.y:g.x))/2,U=d+m*(1+(c?g.x:-g.y))/2;y=Math.min(y,C),v=Math.max(v,C),x=Math.min(x,U),w=Math.max(w,U)}if(v-y>h*.46||w-x>m*.46)return!1;const M=(r-(y+v)/2)/Math.max(22,(v-y)*.55),z=(n-(x+w)/2)/Math.max(22,(w-x)*.55);return M*M+z*z<=1&&l?.(r,n)!==!1}function Qi(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=t();!c||n.target!==c.element||!c.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:c,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function l(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){l(n);const c=o;if(i(),!c||!n.isPrimary||n.button!==0||n.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const r={pointerdown:a,pointermove:l,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,c]of Object.entries(r))e.addEventListener(n,c,{capture:!0,passive:!0});return()=>{i();for(const[n,c]of Object.entries(r))e.removeEventListener(n,c,!0)}}const er={spring:"04",summer:"07",autumn:"10",winter:"01"},tr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Qt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:l,forecast:f}=e,r=i==="now"?s.slice(0,10):s.slice(0,5)+er[i]+"-15",n=a==="now"?s.slice(11,16):a,c=d=>fi({...o,date:r,time:d,bearing:l});let u=c(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?tr(+r.slice(5,7)):i,weather:f?.weather||e.weather}}function nr(e,t,s,o=globalThis){let i=!1,a,l,f;const r=()=>{i||(i=!0,a?.(),l!==void 0&&o.clearTimeout(l),t=s=a=l=f=null)},n=c=>{if(i)return;const u=s;r(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||o.document?.hidden)return n(c);f=c,c.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),l=o.setTimeout(()=>n(f),100)}),r}const or={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ar(e,t,s,o,i){const a=e[t-1],l=e[t];let f=a[0]+s*(l[0]-a[0]),r=a[1]+s*(l[1]-a[1]),n=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&n<o;c+=i){const[u,d]=e[c],h=Math.hypot(u-f,d-r);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,r+=(d-r)*m/h,n+=m}return{x:f,y:r,length:n}}function sr({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>ar(e.points,t,s/o,50,m),l=a(-1),f=a(1),r=l.length+f.length,n=f.x-l.x,c=f.y-l.y;if(r+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,c)<.9*r)return;const u=i.elevation(f.x,f.y)-i.elevation(l.x,l.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,r*.035))return;const d=Math.atan2(n*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function ir(e,t,s){const o=ri(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",or[i.surface],i.lanes&&i.lanes+"차로",a,sr(o,s)].filter(Boolean).join(" · ")}const rr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Yn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},rt=[0,0];function Kn(e,t){return B.jsxs(B.Fragment,{children:[e&&B.jsxs("span",{children:[B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&B.jsxs("span",{children:[B.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",B.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function lr({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=ye.useState(!1);ye.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const l=ye.useRef(null);Gt.useLayoutEffect(()=>{const n=l.current.closest(".ns-stamp"),c=n.parentElement,d=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=c.getBoundingClientRect(),g=d.getBoundingClientRect().top;if(!p.height)return;const y=(p.bottom-g+8)*c.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,y)+"px")},m=new ResizeObserver(h);return m.observe(c),m.observe(d),h(),()=>m.disconnect()},[o]),ye.useEffect(()=>{const n=l.current;let c;const u=()=>{clearTimeout(c),n.open&&(c=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(c),n.removeEventListener("toggle",u)}},[]),ye.useEffect(()=>{function n(c){const u=l.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),r=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return B.jsx("div",{className:"ns-origin",children:B.jsxs("details",{ref:l,className:s?"ns-attention":void 0,children:[B.jsx("summary",{"aria-label":r,title:r,children:"ⓘ"}),B.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&B.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),B.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Yn[e.forecast.weather]:Yn[e.weather]+" 예시"]}),t,B.jsx("strong",{children:"자료 출처"}),B.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&B.jsxs(B.Fragment,{children:[" · ",B.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",B.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",B.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&B.jsxs("span",{children:[B.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",B.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&B.jsxs(B.Fragment,{children:[" · ",B.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&B.jsx(ls,{}),e.osm&&!f&&B.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Kn(f,e.forecast),e.terrain?.partial&&B.jsx("span",{children:"지형 일부 누락"}),e.terrain&&B.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function cr({canvas:e,action:t,onPress:s}){const o=ye.useRef(null),[i,a]=ye.useState(null);return Gt.useLayoutEffect(()=>{const l=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(l.querySelector(".ns-dial-slot"));f();const r=new MutationObserver(f);return r.observe(l,{subtree:!0,childList:!0}),()=>r.disconnect()},[e]),Gt.useLayoutEffect(()=>i?Ei(e,o.current):void 0,[e,i]),i&&Uo.createPortal(B.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:l=>l.stopPropagation(),onClick:s,children:B.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,f)=>B.jsx("b",{style:{"--turn":f*90+"deg"},children:B.jsx("i",{children:l})},l)),B.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[B.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),B.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function fr({category:e}){switch(e){case"station":return B.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[B.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),B.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return B.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[B.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),B.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return B.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[B.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),B.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return B.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:B.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function ur({canvas:e,state:t,dimensions:s,onWake:o}){const i=ye.useRef(null),[a,l]=ye.useState(null),f=a?.data===t?.data?a?.name:null,r=ye.useRef(t?.data),n=ye.useRef(o);Gt.useLayoutEffect(()=>{r.current=t?.data,n.current=o}),Gt.useLayoutEffect(()=>Wi(e,i.current,{onExpand:d=>l(d?{data:r.current,name:d}:null)}),[e]),Gs(!!f,()=>{ga(e),l(null)},{esc:!0}),Gt.useLayoutEffect(()=>{f||ga(e),Ni(e),n.current?.()},[e,f,t,s]);const c=ye.useMemo(()=>oo(t,...s),[t,s]),u=ye.useMemo(()=>c.filter((d,h)=>c.findIndex(m=>m.name===d.name)===h),[c]);return B.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return B.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:B.jsxs(B.Fragment,{children:[B.jsx(fr,{category:d.category}),B.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?B.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?B.jsx("small",{children:d.range}):null]})},d.name)})})}function dr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[l,f]=i,r=ye.useMemo(()=>is(e,o,t,l,f),[e,o,t,l,f]),n=ye.useMemo(()=>rs(e,a,t),[e,a,t]),c=Mi(e),u=e.roads.filter(v=>v.bridge),[d,h]=ye.useState(null),m=Si(e,o,t,l,f),p=v=>v.map(([x,w])=>x+","+-w).join(" "),g=ye.useRef(null),y=v=>{const x=new DOMPoint(v.clientX,v.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(x.x),-Math.round(x.y)];if(Qo(e,w))return h(e);h(null),s(w)};return B.jsxs(B.Fragment,{children:[B.jsxs("div",{className:"ns-plan",children:[B.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:y,children:[e.gaps?.map(({west:v,east:x,north:w,south:M},z)=>B.jsx("rect",{x:v,y:-w,width:x-v,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((v,x)=>B.jsx("path",{d:[v.points,...v.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:v.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+x)),e.roads.map((v,x)=>!v.bridge&&B.jsx("polyline",{points:p(v.points),strokeWidth:v.width,strokeLinecap:"round",fill:"none",stroke:"white"},x)),u.length>0&&B.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((v,x)=>B.jsx("polyline",{points:p(v.points),strokeWidth:v.width+1.8,stroke:ma.edge},"edge"+x)),u.map((v,x)=>B.jsx("polyline",{"data-bridge":"",points:p(v.points),strokeWidth:v.width,stroke:ma.deck},"deck"+x))]}),e.buildings.map((v,x)=>B.jsx("path",{d:[v.points,...v.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},x)),B.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[B.jsx("rect",{x:-l/2,y:-f/2,width:l,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),B.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),B.jsx("circle",{r:"2",fill:"white"})]}),B.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[B.jsx("text",{x:"110",y:"-69",children:"↑ N"}),B.jsx("text",{x:"-120",y:"70",children:"50 m"}),B.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),B.jsx("div",{className:"ns-credit",children:Kn(!0,!1)})]}),(r.building||r.road||r.bridge)&&B.jsxs("div",{className:"ns-notice",role:"status",children:[r.road?"도로와 겹칠 수 있습니다. ":"",r.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",r.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":r.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!r.building&&!r.road&&!r.bridge&&e.buildings.length>0&&B.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),B.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&B.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&B.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),B.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),B.jsxs("div",{className:"nr-row",children:[B.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),B.jsx("button",{type:"button",onClick:()=>{h(null),s(rt)},children:"중심 복원"})]})]})}function ou({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:l,hidden:f,close:r,clearRef:n,onLight:c,photoMode:u}){const[d,h]=ye.useState(""),[m,p]=ye.useState([]),[g,y]=ye.useState(Rn),v=!!g.city&&!d.trim(),x=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=ye.useRef(null);ye.useEffect(()=>()=>w.current?.abort(),[l,o]);const[M,z]=ye.useState(null),[S,b]=ye.useState(null),[k,C]=ye.useState(rt),[U,P]=ye.useState(null),j=ye.useMemo(()=>ui(S,k),[S,k]),[I,R]=ye.useState("now"),[W,H]=ye.useState("now"),[G,L]=ye.useState("clear"),[X,Y]=ye.useState(null),[Z,fe]=ye.useState(!0),ce=ye.useMemo(()=>bn(j,k,X),[j,k,X]),ie=ce??X??180,Me=ye.useMemo(()=>ir(j,k,M),[j,k,M]),[ge,re]=ye.useState(null),[ze,oe]=ye.useState(""),[O,D]=ye.useState(""),[Q,xe]=ye.useState(null),[T,pe]=ye.useState(null),[le,Ce]=ye.useState(null),A=ye.useRef(null),_=ye.useRef(null),E=ye.useRef(null),[K,q]=ye.useState(!1);Gt.useImperativeHandle(t,()=>J);function ee($,de=T){const ve=$.read();$.overview(de)&&(E.current||(E.current=ve),q(!0))}function se($){return!E.current||!$?.move(E.current)?!1:(E.current=null,q(!1),!0)}ye.useEffect(()=>{if(!(!K||f||u||!T?.data))return Qi(window,()=>a.current?.review,se)},[a,K,f,u,T?.data]);const ue=()=>a.current?.review,he=ho.address||!!o,F=()=>{w.current?.abort(),A.current?.abort(),A.current=null,D("")};function V(){se(ue()),F(),pe(null),Ce(null),ue()?.site.apply(null)}ye.useEffect(()=>{if(!T?.data)return;const $=a.current?.review?.element;if(!$)return;const de=()=>{const ve=a.current?.review;ve?.element===$&&Ce(ve.site.summary())};return $.addEventListener("neo-site-layout",de),de(),()=>$.removeEventListener("neo-site-layout",de)},[a,T?.data]),ye.useEffect(()=>{n.current=V}),ye.useEffect(()=>{u&&se(a.current?.review)},[a,u]),ye.useEffect(()=>()=>{n.current=null,A.current?.abort()},[n]);function ae($){N(),h($),w.current=xi($,g,o,de=>{!de[0].exact&&(!de[0].regional||de[0].lot)&&p(de)})}function N(){V(),Y(null),P(null),p([]),b(null),z(null),C(rt),re(null),oe("")}function ne($){N(),P($),g.province||h($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6))}async function te($,de){F();const ve=new AbortController;A.current=ve,D($),oe("");try{const Ve=await de(ve.signal);ve.signal.aborted||Ve()}catch(Ve){ve.signal.aborted||oe(Ve instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ve.message||"지금은 불러올 수 없습니다.")}finally{A.current===ve&&F()}}async function J($,de,ve,Ve,Le,_e){s?.();const Be={...$,bearing:bn($.data)??180,season:"now",day:"now",offset:rt,weather:"clear"},tt=await di(ue,Le,ot=>ot.site.apply(Qt(Be)));if(Le.aborted||!tt)return;const{pin:mn,regional:gn}=Be;(Be.data?.extra?.length||Be.data?.places?.length&&oo(Be,...tt.dimensions).some(ot=>ot.kind!=="road"&&ot.distance<100))&&ee(tt,Be),_e&&e?.(_e),y(ve),Y(null),C(rt),h(ve.province?Ve:de||mn.latitude.toFixed(6)+", "+mn.longitude.toFixed(6)),P({...mn,addressPin:Be.addressPin,regional:gn,osm:Be.osm,officialAddress:Be.officialAddress}),fe(!gn),b(Be.data),z(Be.terrain),re(Be.forecast),pe(Be),Ce(tt.site.summary()),c(tt.light()),oe(gn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Be.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Be.data?!Be.detail&&!Be.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Se(){if(N(),y(Rn),h(""),!navigator.geolocation)return oe("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");te("위치 확인 중",async()=>{const $=await new Promise((Ve,Le)=>navigator.geolocation.getCurrentPosition(Ve,()=>Le(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),de=da($.coords.latitude+", "+$.coords.longitude);if(!de)throw new Error("국내 위치만 지원합니다.");const ve=bi(de,$.coords.accuracy);return()=>{ve.exact?(P(ve),h(de.latitude+", "+de.longitude)):p([ve]),oe(ve.label+" · 지도에서 위치를 확인해 주세요.")}})}function be($){const de=$||d;_.current?.querySelector('input[type="search"]')?.blur();const ve=!g.province&&da(de,{allowCenter:!1});if(ve)return ne(ve);N(),te("주소 찾는 중",async Ve=>{const Le=await yi(de,Ve,o,g),[_e]=Le;if(Le.length===1&&!_e.confirmPlace&&!_e.regional&&!_e.missingRoads?.length&&(_e.source!=="Esri_KR"||_e.singleBuilding)){const Be=await po(_e,Ve,I==="now"&&W==="now"&&G==="clear",!0,!0);return()=>{P(_e),b(Be.data),fe(!0),z(Be.terrain),re(Be.forecast),Ae({...Be,offset:rt,bearing:bn(Be.data)??180,season:I,day:W,weather:G})}}return()=>{p(Le),Le.length?Le[0].warning&&!(Le[0].lot&&Le[0].verifyOnMap)?oe(Le[0].warning):Le[0].regional&&!v&&oe("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):oe("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function ke($){xe(null),te("현장 이동 중",async de=>{const ve=await po($,de,I==="now"&&W==="now"&&G==="clear",!0,!0);return()=>{P($),fe(!0),C(rt),b(ve.data),z(ve.terrain),re(ve.forecast),y(Rn),p([]),h($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6)),Ae({...ve,offset:rt,bearing:X??bn(ve.data)??180,season:I,day:W,weather:G})}})}function me(){te("주변 지도 읽는 중",async $=>{const[de,ve]=await Promise.allSettled([ji(U,$),Ui(U,{signal:$})]);if(de.status==="rejected")throw de.reason;const Ve=de.value,Le=[];return wi(Ve)?(ve.status==="rejected"&&Le.push("먼 지형은 불러오지 못했습니다."),()=>{b(Ve),z(ve.value||null),fe(!0),C(rt),k!==rt&&re(null),oe(Le.join(" "))}):()=>oe(Ve.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const je=U&&hi(U,k);function Pe(){V(),re(null),te("예보 확인 중",async $=>{const de=await ca(je,{signal:$,accepted:!0});return()=>{re(de),H("now"),R("now")}})}ye.useEffect(()=>{l||F()},[l]);function we(){if(!U&&(d.trim()||g.province||m.length)){if(!m.length)return be();const de=_.current?.querySelector(".ns-options");de?.scrollIntoView({block:"nearest"}),de?.querySelector("button")?.focus({preventScroll:!0});return}if(U&&!S&&!ge&&!T)return te("선택한 현장 불러오는 중",async de=>{const ve=await po(U,de,U.regional||I==="now"&&W==="now"&&G==="clear",!1,!0);return()=>{b(ve.data),fe(!U.regional),z(ve.terrain),re(ve.forecast),Ae({...ve,osm:ve.osm||U.osm,offset:rt,bearing:bn(ve.data,rt,X)??X??180,season:I,day:W,weather:G})}});if(ge&&ge.expiresAt<=Date.now())return re(null),oe("예보가 만료되었습니다. 다시 조회해 주세요.");const $={officialAddress:U?.officialAddress||U?.source==="Esri_KR",addressPin:ua(U),regional:!!U?.regional,osm:U?.osm||U?.source==="OpenStreetMap",pin:je||{latitude:36.8,longitude:127},bearing:ie,season:I,day:W,weather:G,data:Z?j:null,terrain:Z?M:null,offset:k,forecast:ge};T?.detail&&$.data&&T.data===$.data&&T.offset===$.offset&&T.pin?.latitude===$.pin.latitude&&T.pin?.longitude===$.pin.longitude&&T.forecast===$.forecast&&T.terrain===$.terrain&&T.season===$.season&&T.day===$.day&&T.weather===$.weather&&($.detail=T.detail),Ae($)}function Ae($){const de=ue();if(!de)return oe("3D 화면을 준비 중입니다.");try{const ve=Qt($);de.site.apply(ve),$.data&&(!T?.data||K&&($.data!==T.data||$.offset!==T.offset||$.bearing!==T.bearing))&&ee(de,$),$.data||se(de),pe($),Ce(de.site.summary()),c(de.light()),$.detail&&A.current&&(A.current=null,D("")),r()}catch{V(),oe("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ye.useEffect(()=>{if(!T?.detail||l)return;let $=!1;const de=nr(T.detail,()=>a.current?.review?.site,({forecast:ve,terrain:Ve,data:Le=T.data,detail:_e=null})=>{if($||!a.current?.review)return;const Be={...T,detail:_e,forecast:ve,terrain:Ve,data:Le};try{a.current.review.site.apply(Qt(Be),!0),Le!==T.data&&(b(Le),Ce(a.current.review.site.summary())),re(ve),z(Ve),pe(Be),_e||oe(ve?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const tt={...T,detail:_e};a.current.review.site.apply(Qt(tt)),pe(tt),oe(_e?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{$=!0,de()}},[a,T,l]),ye.useEffect(()=>{if(!T)return;const $=new AbortController;let de=!1;async function ve(){if(!(document.hidden||de||$.signal.aborted)){de=!0;try{let Le=T;if(T.forecast)try{const _e=await ca(T.pin,{signal:$.signal,accepted:!0});if($.signal.aborted)return;(_e.time!==T.forecast.time||_e.expiresAt!==T.forecast.expiresAt)&&(Le={...T,forecast:_e},pe(Le),re(Be=>Be===T.forecast?_e:Be))}catch{if($.signal.aborted)return;if(re(null),T.data){const _e={...T,forecast:null};a.current?.review?.site.apply(Qt(_e)),pe(_e),oe("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else se(a.current?.review),pe(null),a.current?.review?.site.apply(null),oe("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Le.day==="now"||Le!==T)&&a.current?.review?.site.apply(Qt(Le),!0)}catch{se(a.current?.review),pe(null),oe("현장을 다시 적용해 주세요.")}finally{de=!1}}}const Ve=setInterval(ve,6e4);return document.addEventListener("visibilitychange",ve),()=>{clearInterval(Ve),$.abort(),document.removeEventListener("visibilitychange",ve)}},[a,T]);const Ue=($,de,ve,Ve)=>B.jsx("div",{className:"ns-choices",role:"group","aria-label":$,children:Object.entries(de).map(([Le,_e])=>B.jsx("button",{type:"button","aria-pressed":String(ve)===Le,onClick:()=>Ve(Le),children:_e},Le))}),[qe,Xe]=ue()?.dimensions||[],ft=ye.useMemo(()=>T?.data?.full&&qe&&Xe?is(T.data,T.bearing,T.offset,qe,Xe):null,[T,qe,Xe]),ut=le?.cutRoads||ft?.road,it=le?.omitted||ft?.building,Ge=le?.cutBridges||ft?.bridge,hn=Ge?ut?"도로·교량":"교량":"도로",co=ye.useMemo(()=>rs(T?.data,T?.addressPin,T?.offset),[T]),pn=ue()?.bounds(),Kt=!!(T&&U&&!u&&!T.regional&&!f&&!O);return ye.useEffect(()=>(fa(Kt?()=>xe([{...T.pin,label:"현재 현장",addressPin:T.addressPin,osm:T.osm,officialAddress:T.officialAddress}]):null),()=>fa(null)),[Kt,T]),B.jsxs(B.Fragment,{children:[Q&&T&&!f&&B.jsx(pi,{api:a,bearing:T.bearing,points:Q,initialIndex:0,onPick:ke,onClose:()=>xe(null)}),T?.data?.places?.length>0&&!u&&pn&&ue().element.parentElement&&Uo.createPortal(B.jsx(ur,{canvas:ue().element,state:T,dimensions:ue().dimensions,onWake:()=>ue()?.site?.wake?.()}),ue().element.parentElement),T&&!f&&pn&&ue().element.parentElement&&Uo.createPortal(B.jsxs("div",{className:"ns-stamp","data-bearing":T.bearing,"data-buildings":T.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,pn.width-24)+"px"},children:[T.data&&!u&&B.jsx(cr,{canvas:ue().element,action:K?"내 건물 확대":"주변 조감도",onPress:()=>K?se(ue()):ee(ue())}),B.jsxs(lr,{canvas:ue().element,shown:T,overlap:!!(ut||Ge||it),children:[T.data?.missing||T.data?.truncated||!T.data&&T.emptyMap?B.jsx("span",{className:"ns-risk",children:T.emptyMap?"지도 자료 없음":T.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,ut||Ge||it?B.jsx("span",{className:"ns-risk",children:ut||Ge?hn+" 겹침 가능 · "+(it?"건물 겹침 가능":Ge?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):co?B.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),ue().element.parentElement),l&&B.jsxs("div",{className:"ns-editor",ref:_,children:[B.jsxs("div",{className:"nr-row",children:[B.jsx("b",{children:"현장 위치"}),T?.data&&!u&&B.jsx("button",{type:"button",onClick:()=>{K?se(ue()):ee(ue()),r()},children:K?"내 건물 확대":"주변 조감도"}),B.jsx("button",{type:"button",onClick:Se,children:"내 위치"})]}),B.jsx(mi,{region:g,onChange:$=>{N(),y($),h("")}}),B.jsxs("div",{className:"ns-search",children:[B.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:gi(g),onKeyDown:$=>{$.key==="Enter"&&!$.nativeEvent.isComposing&&(d.trim()||v)&&!O&&($.preventDefault(),be())},onChange:$=>ae($.target.value)}),B.jsx(Os,{label:"주소",disabled:!!O,onText:ae},JSON.stringify([g.province,g.city,g.town,O,d])),!x&&B.jsx("button",{type:"button",disabled:!d.trim()&&!v||!!O,onClick:()=>be(),children:v?"지도":he?"검색":"위치 설정"})]}),m.length>0&&B.jsx(vi,{api:a,bearing:X,openMap:v&&m[0]?.regional,points:m,onPick:ne,onDirect:ke,editor:!0,onAlternate:$=>{const de=g.town&&(!/[읍면]$/.test(g.town)||g.village)?$.number:$.address;h(de),be(de)}}),(g.province||m[0]?.regional||U?.regional)&&B.jsx(ls,{}),m[0]?.source==="OpenStreetMap"&&Kn(!0,!1),B.jsxs("details",{children:[B.jsx("summary",{children:"주소로 위치 찾기"}),B.jsx("small",{children:ho.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),B.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),B.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),B.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:$=>{const de=$.target.files[0];de&&(N(),i(null),te("주소록 확인 중",async()=>{if(de.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ve=JSON.parse(await de.text());if(!Array.isArray(ve)||!ve.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(ve),oe("주소록 "+ve.length+"건을 열었습니다.")}}))}})]}),U&&B.jsxs(B.Fragment,{children:[B.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),B.jsxs("div",{className:"nr-grid two",children:[!U.regional&&B.jsx("button",{type:"button",disabled:!!O,onClick:me,children:"주변 지도 보기"}),ho.weather&&B.jsx("button",{type:"button",disabled:!!O,onClick:Pe,children:"현재 예보 조회"})]})]}),O&&B.jsx("div",{role:"status",children:O}),ze&&B.jsx("div",{role:"status",className:"ns-notice",children:ze}),S&&B.jsxs(B.Fragment,{children:[qe&&Xe?B.jsx(dr,{addressPin:ua(U),data:j,offset:k,setOffset:$=>{F(),re(null),C($)},bearing:ie,dimensions:[qe,Xe]}):B.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&B.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),B.jsxs("label",{children:[B.jsx("input",{type:"checkbox",checked:Z,onChange:$=>fe($.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),B.jsxs("b",{children:["건물 정면",ce!=null&&" · 도로 평행 "+Math.round(ie*10)%3600/10+"°"]}),B.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ce!=null&&B.jsx("button",{type:"button","aria-pressed":X==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map(($,de)=>B.jsx("button",{type:"button","aria-pressed":(ce==null?ie:X)===de*90,onClick:()=>Y(de*90),children:$},$))]}),Me&&B.jsx("small",{className:"ns-street",children:Me}),S&&ce==null&&B.jsxs("label",{children:["도로 방향 미확인 · ",ie,"° ",B.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ie,onChange:$=>Y(+$.target.value)})]}),B.jsx("b",{children:"계절과 시간"}),Ue("계절",{now:"현재",...rr},I,$=>{R($),re(null)}),Ue("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},W,H),B.jsx("b",{children:"날씨"}),Ue("날씨",Yn,ge?"":G,$=>{L($),re(null)}),ge&&B.jsxs("div",{className:"ns-forecast",children:[B.jsxs("b",{children:[Yn[ge.weather]," · ",ge.temperature," °C · 풍속 ",ge.wind," m/s"]}),B.jsxs("small",{children:[ge.time.replace("T"," ")," 한국 시각부터 ",ge.periodHours,"시간 예보 · 강수량 ",ge.precipitation,"mm"]}),Kn(!1,!0)]}),B.jsxs("small",{children:["한국 시각 기준 · ",U?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Z&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),le&&T?.data===j&&Z&&T.bearing===ie&&T.offset===k&&B.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",le.buildings,"개",le.illustrated?" · 대장 면적 기반 배치 추정 "+le.illustrated+"개":""," · 겹친 윤곽 ",le.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",le.cutRoads,"곳",le.cutBridges?" · 교량 "+le.cutBridges+"곳":""]}),B.jsxs("div",{className:"ns-actions",children:[B.jsx("button",{type:"button",onClick:()=>{N(),y(Rn),i(null),h(""),H("now"),R("now"),L("clear"),c(ue()?.light()),r()},children:"기본 복원"}),B.jsx("button",{type:"button",disabled:!!O,onClick:we,children:"3D에 적용"})]})]})]})}const us=14,Cn=34,ds=135,Ro=1.24,hs=e=>e/2+(e<=6?2.1:4.6);function hr(e,t,s,o){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Cn)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let a=2;a<=Cn-2;a++){const l=a/Cn,f=s(e.en.map((r,n)=>r+(t.en[n]-r)*l),1.14);if(!f||e.top+(t.top-e.top)*l-2.48*l*(1-l)-f.y<5)return}const i=new Ke(0,1,0);for(let a=0;a<e.studs.length;a++){const l=e.studs[a],f=t.studs[a];let r=new Ke(l[0],e.top,l[2]);for(let n=1;n<=8;n++){const c=n/8,u=new Ke(l[0]+(f[0]-l[0])*c,e.top+(t.top-e.top)*c-2.48*c*(1-c),l[2]+(f[2]-l[2])*c),d=u.clone().sub(r),h=d.length(),m=new Xs().setFromUnitVectors(i,d.normalize()),p=u.clone().lerp(r,.5);o.push([p.x,p.y,p.z,.032,h,.032,0,2698545,!1,m]),r=u}}return!0}const yn=(e,t)=>e[0]-t[0]||e[1]-t[1],jt=e=>e[0]+","+e[1],pr=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1];return o*a+i*l>0&&Math.abs(o*l-i*a)<1e-7},mr=Math.tan(Math.PI/8);function Do(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1],f=o*a+i*l;return f>0&&Math.abs(o*l-i*a)<=f*mr}const gr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Fo(e){return ps(e)}const vr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function xr(e,t){return!vr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function br(e){if(e.roads.length<2)return e;const t=new Map;if(ps(e.roads,t,e.full?.roads),!t.size)return e;function s(i){const a=new Set,l=[];for(const f of i){const r=t.get(f);r?a.has(r)||(a.add(r),l.push(r)):l.push(f)}return l}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function ps(e,t,s){const o=[],i=new Map;for(const r of e){if(!r?.points?.length||!r.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const n=[];for(const u of r.points){const d=n.at(-1);(!d||yn(d,u))&&n.push(u)}if(n.length<2)continue;const c={...r,points:n,sourceRoad:r};o.push(c);for(const u of[0,n.length-1]){const d=jt(n[u]);i.has(d)||i.set(d,[]),i.get(d).push({row:c,i:u})}}for(const{points:r}of o)for(let n=1;n<r.length-1;n++)i.delete(jt(r[n]));if(s&&s.length>e.length){const r=new Set(e);for(const n of s)if(!r.has(n))for(const c of n.points)i.get(jt(c))?.some(u=>u.row.bridge)&&i.delete(jt(c))}const a=new Map;for(const r of i.values()){if(r.length!==2)continue;const[n,c]=r;if(n.row===c.row||!gr(n.row,c.row)||t&&!xr(n.row,c.row))continue;const u=({row:d,i:h})=>d.points[h?h-1:1];Do(u(n),n.row.points[n.i],u(c))&&a.set(jt(n.row.points[n.i]),r)}const l=new Set,f=[];for(const r of o){if(l.has(r))continue;const n=a.has(jt(r.points[0]));if(n&&a.has(jt(r.points.at(-1)))||t&&!n&&!a.has(jt(r.points.at(-1))))continue;const c=[];let u=r,d=n;const h=[];for(;u&&!l.has(u);){l.add(u),c.push(u.sourceRoad);const p=d?u.points.slice().reverse():u.points;for(const y of p){const v=h.at(-1),x=h.at(-2);v&&!yn(v,y)||(x&&pr(x,v,y)&&Math.hypot(y[0]-x[0],y[1]-x[1])<2e3&&h.pop(),h.push(y))}const g=a.get(jt(p.at(-1)))?.find(y=>y.row!==u);u=g?.row,d=!!g?.i}yn(h[0],h.at(-1))>0&&h.reverse();const m={...r.sourceRoad,points:h};if(t){if(c.length>1)for(const p of c)t.set(p,m)}else f.push(m)}if(!t){for(const r of o)l.has(r)||f.push(r.sourceRoad);return f.sort((r,n)=>yn(r.points[0],n.points[0])||yn(r.points.at(-1),n.points.at(-1))||r.width-n.width)}}function yr(e){if(!e.some(i=>i[8]))return new Po;const t=new Po(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),l=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(l));if(!f)continue;const r=Math.hypot(a,l);s.setX(i,f*a/r),s.setZ(i,f*l/r),o.getY(i)||o.setXYZ(i,a/r,0,l/r)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function ms(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),l=e.get(s.line)||[];for(const f of[-1,1]){const r=o+f*s.r/i,n=Math.min(1.5,.38*s.r);r<-n||r>t.length+n||l.push({c:t,side:f,at:r,half:a})}l.length&&e.set(s.line,l)}function wr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:l,normalB:f,side:r,width:n}=e,c=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(x,w=c)=>x.map((M,z)=>M-r*(n/2+.15)*w[z]),d=u(i,l),h=u(a,f),[m,p]=s(d),[g,y]=s(h),v=[];for(const x of t){if(x.side!==r)continue;const{c:w,at:M,half:z}=x,S=(g-m)*w.dz-(y-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(g-m,y-p)||Math.abs(S)<.01)continue;const b=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(g-m)*b)*w.dx+(p-w.z+(y-p)*b)*w.dz;if(Math.abs(k-M)>1.6)continue;const C=b*o,U=z*o/Math.abs(S);if(C+U+1.2<0||C-U-1.2>o)continue;const P=d.map((R,W)=>R+(h[W]-R)*b),j=(h[0]-d[0])/o,I=(h[1]-d[1])/o;v.push({lo:C-U,hi:C+U,point:P,tx:j,tz:I})}return v}function Mr(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:l,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const r=Math.hypot(l,f);for(let n=1;n<e.points.length;n++){const[c,u]=e.points[n-1],d=e.points[n][0]-c,h=e.points[n][1]-u,m=d*f-h*l;if(!m||Math.abs(m)<.5*r*Math.hypot(d,h))continue;const p=((a[0]-c)*f-(a[1]-u)*l)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const g=((a[0]-c)*h-(a[1]-u)*d)/m;if(Math.abs(g)<=(i-o)/2)return!0}return!1})}function Sr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const l of[i-1.2,i,a,a+1.2])l>.001&&l<t-.001&&s.push(l);function o(i){let a=0;for(const{lo:l,hi:f}of e)a=Math.max(a,1-Math.max(l-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const De=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),kr=new Set(["school","university","kindergarten","college"]),zr=new Set(["civic","government","public","hospital","train_station"]),Cr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),gs=new Set(["greenhouse","glasshouse"]),vs=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),xs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),bs=new Set(["retail","supermarket","commercial","office","hotel"]),Io=new Set(["factory","industrial","manufacture"]),Eo=new Set(["warehouse","hangar","shed"]);function Ar(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(Lt(e))/2,span:t}}function ys(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,l=0,f=e.shops?.length||0,r=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=Ar(d?.points),g=Number(d?.height)||0,y=Number(d?.floors||d?.levels||d?.housingFloors)||0,v=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(x=>We(x,d.points[0],!0)===0);(g>=16||y>=5)&&r++,d?.industrial===!0||Io.has(h)||Eo.has(h)||!d?.residential&&(v||!h&&y<=3&&(!g||g<=15)&&(p>=20&&m>=240||(y===1||!y&&g>0&&g<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):gs.has(h)||vs.has(h)?(a++,n+=m):xs.has(h)||d?.residential&&y>0&&y<=3?(l++,n+=m):bs.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(l+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&r<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&l>=1)&&r<=2&&f<4?"rural":t.length>=3||f>0||r>0?"urban":null}function jr(e,t,{kind:s,levels:o,hall:i,district:a,area:l=0,span:f=0,inIndustrialZone:r=!1}={}){const n=De,c=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(gs.has(c))return n.greenhouse;if(vs.has(c))return n.barn;if(Cr.has(c))return n.religious;if(kr.has(c))return n.school;if(zr.has(c))return n.civic;if(e.industrial===!0)return Eo.has(c)?n.warehouse:Io.has(c)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(c==="apartments")return n.apartment;if(xs.has(c))return n.house;if(c==="office"||c==="hotel")return o<=4?n.shop:n.other;if(bs.has(c))return n.shop;if(c==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(Eo.has(c))return n.warehouse;if(Io.has(c))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(r||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||l>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&l>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const ws=new Set(["primary","secondary","tertiary"]),Ms=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Ur=new Set(["asphalt","paved"]),Pr=new Set(["driveway","parking_aisle","alley"]),Br=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),$n=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Sn=e=>e!=null&&!["no","false","0"].includes(String(e));function Rr(e){return e.frontage===!1?!1:(ws.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Sn(e.bridge)&&!Sn(e.tunnel)&&!e.tracktype&&!Sn(e.ramp)&&!Sn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Ms.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Lo(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function mo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?Lo(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Lo(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Dr(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every($n))continue;let a=0,l=0;for(const[n,c]of i)a+=n,l+=c;const f=Number(o.floors??o.levels??o.housingFloors)||0,r=Br.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,l/i.length,r])}return t}function Fr(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))$n(s?.point)&&t.push(s.point);return t}function Ir({a:e,dx:t,dy:s,length:o},i,a){let l=0,f=0;for(const[r,n,c]of i){const u=r-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++l>=3)return!0;c&&f++}}return!!(l>=2&&(f>=1||a.some(([r,n])=>{const c=r-e[0],u=n-e[1],d=c*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*c)<=48})))}function Er({line:e,a:t,dx:s,dy:o,length:i},a,l){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Pr.has(e.service)||e.surface&&!Ur.has(e.surface)||a.length<6)return!1;let f=0,r=0,n=0;for(const[c,u,d]of a){const h=c-t[0],m=u-t[1],p=h*s+m*o,g=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&g<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&g<=36&&r++)}return!!(a.length>=10&&f>=6&&r>=3||f>=4&&r>=2&&(n>=2||l.some(([c,u])=>{const d=c-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function Lr(e,t){const{line:s,a:o,dx:i,dy:a,length:l}=e;let f=0,r;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const c=n.a[0]-o[0],u=n.a[1]-o[1],d=c*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(l,Math.max(d,h));if(p<=m)continue;const g=p-m<Math.min(4,.6*l,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const y=((m+p)*.5-d)/(h-d),v=i*u-a*c+y*n.length*(i*n.dy-a*n.dx),x=(s.width+n.line.width)*.5;if(Math.abs(v)<x*.55||Math.abs(v)>x+10)continue;const w=v>0?1:2;if(g){const M=r;if(r={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||M.span+p-m<l-1e-8)continue}f|=w}return f}function _r(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Vr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Dr(t),o=Fr(e.shops),i=ys(e)==="urban",a=[],l=[];let f=2048;const r=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!Rr(u)||!Array.isArray(u.points))continue;const d=mo(u,1),h=mo(u,-1),m=d!==null||h!==null;(d||h?r:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of r.concat(n).slice(0,130)){const h=Sn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!$n(p)||!$n(g))continue;const y=g[0]-p[0],v=g[1]-p[1],x=Math.hypot(y,v);x>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:g,dx:y/x,dy:v/x,length:x})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:g,explicit:y}=u,v=d.lanes>=4&&d.width>=10&&(Ms.has(d.surface)||!d.surface&&i),x=ws.has(d.roadClass)&&d.width>=5&&(v||Ir(u,s,o)),w=i&&Er(u,s,o);if(!y&&!x&&!w)continue;const M=Lr(u,a),z=d.width>=10||d.lanes>=4?2.4:!y&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const S of[1,-1]){if(M&(S>0?1:2)||mo(d,S)===!1)continue;const b=Lo(d,S)??z,k=S*(d.width*.5+b*.5+.15),C=([j,I])=>[j-g*k,I+p*k],U={a:C(h),b:C(m),width:b,owner:d,side:S},P=c.get(S);if(P?.line===d&&_r(P,{...u,edge:U},k),c.set(S,{...u,edge:U}),l.push(U),l.length===384)return l}}return l}const xa=e=>Number.isFinite(e)&&Math.abs(e)<=bt+.01,Tr=e=>Array.isArray(e)&&e.length===2&&xa(e[0])&&xa(e[1]),ta=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Tr),go=e=>ta(e,3)&&Math.abs(Lt(e))>2,vo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],Zn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),_o=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Nr({latitude:e,longitude:t}={}){const s=[[0,-bt],[0,bt],[1,-bt],[1,bt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,l=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(l)-l)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,l])=>Math.abs(o[a]-l)<.05&&Math.abs(i[a]-l)<.05)}function Hn(e,t,s,o){const i=Zn(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,l=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*l,r=u=>(u[0]-t[0])*l-(u[1]-t[1])*a,n=f(e.a),c=f(e.b);return Math.min(n,c)>=-1.5&&Math.max(n,c)<=i+1.5&&Math.abs(n-c)>=.96*Zn(e.a,e.b)&&Math.max(Math.abs(r(e.a)),Math.abs(r(e.b)))<=o}function Wr(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const l of t){if(!["wall","fence"].includes(l.kind))continue;const f=_o(l.a,l.b,.5);for(const r of s){const n=r.points;if(a-=n.length,a<0)return;if(r.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&Hn(l,d,m,8)}))continue;const c=We(r,f,!0);if(c<.25||c>64)continue;i.every(d=>!ta(d?.points,2)||(a-=d.points.length,a<0)?!1:We(d,f,!1)>(Math.sqrt(c)+(d.width/2||2.5)+.5)**2)&&(l.residential=!0);break}}}function Or(e){const t=[],s=Nr(e?.origin||{}),o=new Set;let i=1600;function a(n,c,u,d=!1,h,m=!1,p=!1){const g=Zn(n,c);if(g<.5||g>i||t.length>=160||s(n,c))return;const y=[n,c].map(v=>v.map(x=>Math.round(x*10)).join(",")).sort().join("/");o.has(y)||(o.add(y),i-=g,t.push({a:n.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of vo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!ta(n.points,2)))for(let c=1;c<n.points.length;c++){if(n.inferred){const u=n.points[c-1],d=n.points[c];if(s(u,d)||t.some(h=>Hn(h,u,d,1.6)||Hn({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[c-1],n.points[c],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const l=vo(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!go(n.points))return!1;const c=n.housingFloors??n.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Lt(n.points))>=240});if(!l.length)return t;if(!e.estates?.length)return Wr(e,t,l,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let r=5e5;for(const n of vo(e.estates,20)){if(!go(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:c,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(go))continue;const d=u.reduce((m,p)=>m+p.length,c.length),h=m=>(r-=d,r>=0&&We(n,m,!0)===0);if(!l.some(m=>m.points.every(h))){if(r<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],g=c[(m+1)%c.length],y=Zn(p,g);if(s(p,g))continue;for(const b of f)!b.residential&&Hn(b,p,g,1.5)&&(b.residential=!0);if(y<6||t.length>=160||i<.5)continue;const v=(g[0]-p[0])/y,x=(g[1]-p[1])/y,w=b=>(b[0]-p[0])*v+(b[1]-p[1])*x,M=b=>Math.abs((b[0]-p[0])*x-(b[1]-p[1])*v)<1.5;if(t.some(b=>M(b.a)&&M(b.b)&&Math.min(w(b.a),w(b.b))<y&&Math.max(w(b.a),w(b.b))>0))continue;const z=Math.ceil(y/32),S=Math.min(3,y*.2)/y;for(let b=0;b<z&&(a(_o(p,g,b/z+S),_o(p,g,(b+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));b++);}}return t}const Gr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),ba=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ya=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Hr(e,t,s,o,i,a){const l=a*a;for(const f of e){const r=f.b[0]-f.a[0],n=f.b[1]-f.a[1],c=Math.hypot(r,n);if(c<.4||Math.abs((r*o+n*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*r+(s-f.a[1])*n)/(c*c))),d=f.a[0]+r*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=l)return!0}return!1}function qr(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const l=a.b[0]-a.a[0],f=a.b[1]-a.a[1],r=l*l+f*f;if(r<.01)continue;const n=((o-a.a[0])*l+(i-a.a[1])*f)/r;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Xr(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let l=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||l<4)break;if(!f||f.bridge||f.tunnel||!Gr.has(f.roadClass)||ba.has(f.highway)||ba.has(f.subclass))continue;const r=Number(f.width);if(!Number.isFinite(r)||r<3.5||r>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=r*.5;for(let c=1;c<f.points.length&&a.length<96&&l>=4;c++){const u=f.points[c-1],d=f.points[c];if(!ya(u)||!ya(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const g=h/p,y=m/p,v=Math.max(1,Math.ceil(p/6));for(const x of[1,-1]){const w=-y*x,M=g*x,z=[];for(let S=0;S<v;S++){const b=S/v,k=(S+1)/v,C=(b+k)*.5,U=u[0]+h*C,P=u[1]+m*C;if(Math.max(Math.abs(U),Math.abs(P))>bt-4)continue;const j=qr(s,f,x,U,P),I=i(U+w*n,P+M*n),R=i(U+w*(n+j+4.5),P+M*(n+j+4.5)),W=i(U+w*(n+j+9),P+M*(n+j+9));if(![I,R,W].every(Number.isFinite))continue;const H=W-I,G=R-I;let L=null,X=0,Y=0;if(H>=2&&G>=.65?(L="retaining",X=n+(j>0?j+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(H*10)/10))):H<=-2&&G<=-.65&&j===0&&(L="guardrail",X=n+.36,Y=.83),!L)continue;const Z=U+w*X,fe=P+M*X;if(Hr(o,Z,fe,g,y,2.4))continue;const ce=z[z.length-1];ce&&ce.kind===L&&Math.abs(ce.offsetDist-X)<.35&&Math.abs(ce.t1-b)<1e-6?(ce.t1=k,ce.height=Math.max(ce.height,Y)):z.push({t0:b,t1:k,kind:L,offsetDist:X,height:Y})}for(const S of z){if(a.length>=96||l<4)break;const b=(S.t1-S.t0)*p;if(b<4)continue;const k=Math.min(b,l),C=S.t0+k/p,U=[u[0]+h*S.t0+w*S.offsetDist,u[1]+m*S.t0+M*S.offsetDist],P=[u[0]+h*C+w*S.offsetDist,u[1]+m*C+M*S.offsetDist];l-=k,a.push({a:U,b:P,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function Ss(e,t,s,o,i=[0,0],a,l=null){const f=Vr(e),r=Or(e),n=[],c=l?Xr(e,l,f,r):[];if(!f.length&&!r.length&&!c.length)return n;const u=(b,k)=>b&&b[0]*b[0]+b[1]*b[1]>4/3?Math.hypot(...b)*(k/2+.15):0,d=f.reduce((b,k)=>Math.max(b,k.width*.5+.75,u(k.normalA,k.width),u(k.normalB,k.width)),2),h=new Map,m=b=>Math.floor(b/14),p=e.full||e;let g=42e3,y=12e5;function v(b,k,C=!1,U=!1,P=!1,j=!1){const I=b.points;if(!I?.length)return;let R=1/0,W=1/0,H=-1/0,G=-1/0;for(const[Y,Z]of I)R=Math.min(R,Y),H=Math.max(H,Y),W=Math.min(W,Z),G=Math.max(G,Z);const L=k+d,X={row:b,r:k,closed:C,gate:U,building:P,road:j,cost:I.length+(b.holes||[]).reduce((Y,Z)=>Y+Z.length,0)};for(let Y=m(R-L);Y<=m(H+L);Y++)for(let Z=m(W-L);Z<=m(G+L);Z++){if(--g<0)return;const fe=Y*100+Z;h.has(fe)||h.set(fe,[]),h.get(fe).push(X)}}for(const b of p.roads||[])b.bridge||v(b,Math.min(20,b.width/2||2.5)+.33,!1,!1,!1,!0);for(const b of p.buildings||[])v(b,.32,!0,!1,!0);for(const b of e.extra||[])v(b,.32,!0,!1,!0);for(const b of p.land||[])["water","beach"].includes(b.kind)&&v(b,.3,!0);for(const b of e.gates||[])v({points:[b]},2.5,!1,!0);const x=new Set;for(const b of e.roads||[])!b.bridge&&We(b,i,!1)<(b.width/2)**2&&x.add(b);const w=(b,k,C,U,P,j=!1,I="walk",R=k)=>{const[W,H]=t(b);if(Math.max(Math.abs(b[0]),Math.abs(b[1]))+k>bt||Qo(e,b)||!x.has(C)&&Math.abs(W)<s/2+k+1&&Math.abs(H)<o/2+k+1)return!1;const G=I==="guardrail"||I==="retaining";for(const{row:L,r:X,closed:Y,gate:Z,building:fe,road:ce,cost:ie}of h.get(m(b[0])*100+m(b[1]))||[]){if(L===C||Z&&I==="walk"||j&&fe)continue;if((y-=ie)<0)return!1;const Me=Z?(L.points[0][0]-b[0])**2+(L.points[0][1]-b[1])**2:We(L,b,Y),ge=G&&ce?Math.max(.5,X-.33+R+.08):X+k;if(Me<ge*ge&&!(P.length&&Mr(L,U,P)))return!1}return!0},M=(b,k,C,U,P,j,I,R)=>{if(w(b,k,j,I,R))return C;if(!w(b,k,j,I,R,!0))return 0;const W=b[0]-U*(C*.5+.15),H=b[1]-P*(C*.5+.15),G=(h.get(m(b[0])*100+m(b[1]))||[]).filter(X=>X.building);for(const X of G)if((y-=X.cost)<0||We(X.row,[W,H],!0)<.22*.22)return 0;const L=[C,1.5,1.15,.85].filter((X,Y,Z)=>X<=C&&(Y===0||Z[Y-1]-X>.05));e:for(const X of L){const Y=(X+.15)*.5,Z=W+U*Y,fe=H+P*Y;for(const ce of G){if((y-=ce.cost)<0)return 0;if(We(ce.row,[Z,fe],!0)<(Y+.12)**2)continue e}return X}return 0};let z=9e3;function S(b){const{a:k,b:C,owner:U,kind:P="walk",residential:j,side:I,normalA:R,normalB:W}=b,H=b.width??(P==="hedge"?.76:j?.5:.24),G=C[0]-k[0],L=C[1]-k[1],X=Math.hypot(G,L);if(!(X>.05))return;const Y=Math.ceil(X/1.25),Z=Q=>[k[0]+G*Q/Y,k[1]+L*Q/Y],fe=P==="walk"?-L/X*(I||1):0,ce=P==="walk"?G/X*(I||1):0,ie=P==="walk"&&U?wr(b,a?.get(U),t,X):[],Me=Math.hypot(H/2,X/(2*Y)),ge=u(R,H),re=u(W,H),ze=ge&&!w(k,ge,U,0,ie,!1,P,H/2),oe=re&&!w(C,re,U,X,ie,!1,P,H/2);let O=-1,D=H;for(let Q=0;Q<=Y;Q++){if(--z<0||y<0||g<0||n.length>=420)return;const T=Q<Y&&!(Q===0&&ze)&&!(Q===Y-1&&oe)?P==="walk"?M(Z(Q+.5),Me,H,fe,ce,U,(Q+.5)*X/Y,ie):w(Z(Q+.5),Me,U,(Q+.5)*X/Y,ie,!1,P,H/2)?H:0:0;if(T>0)O<0?(O=Q,D=T):T<D&&(D=T);else if(O>=0){if((Q-O)*X/Y>=Math.min(X,P==="retaining"?4.8:P==="guardrail"?3.2:P==="walk"?1.6:.8)){const pe={a:Z(O),b:Z(Q),kind:P,width:H,...b.height!=null?{height:b.height}:{},...b.agri?{agri:!0}:{},...b.stone?{stone:!0}:{},residential:j,side:I,dropA:O>0,dropB:Q<Y,...P==="walk"&&D<H-1e-6?{backLimit:D-H*.5}:{},normalA:O===0?R:null,normalB:Q===Y?W:null},le=O*X/Y;if(ie.length&&(pe.bands=ie.filter(Ce=>Ce.hi+1.2>le&&Ce.lo-1.2<Q*X/Y).map(Ce=>({lo:Ce.lo-le,hi:Ce.hi-le}))),P==="walk"&&(pe.normalA||pe.normalB)){const Ce=K=>K?(G*K[0]+L*K[1])/X:0,A=I*(Ce(pe.normalB)-Ce(pe.normalA)),_=(Q-O)*X/Y,E=pe.backLimit??H/2;_+Math.min((-H/2-.15)*A,E*A)>.001?n.push(pe):A<0&&pe.dropA!==pe.dropB&&!pe.bands?.length&&(pe.backLimit=Math.min(E,(_-.02)/-A),n.push(pe))}else n.push(pe)}O=-1,D=H}}}for(const b of f)S(b);for(const{a:b,b:k,width:C}of n)v({points:[b,k]},C/2);for(const b of r)S(b);for(const b of c)S(b);return n}const xo=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function wa(e,t){const s=[],o=new Map;for(const a of e){const l=a.width/2;if(!(l>=1.25))continue;let f=0;for(let r=1;r<a.points.length;r++){const[n,c]=a.points[r-1],[u,d]=a.points[r],h=Math.hypot(u-n,d-c);h<.01||(s.push({line:a,x:n,z:c,u,v:d,start:f,length:h,r:l,dx:(u-n)/h,dz:(d-c)/h,left:Math.min(n,u)-l,right:Math.max(n,u)+l,low:Math.min(c,d)-l,high:Math.max(c,d)+l}),f+=h)}}function i(a,l,f,r,n){const c=a.r>=xo(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(l,a.length)),d=(f.r+a.r*n+.55)/r,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const y=t.get(a.line)||[];y.push([m,p]),t.set(a.line,y)}if(!c)return;const g=o.get(a.line)||[];if(d>18){let y=Math.max(-l,-d),v=Math.min(a.length-l,d);const x=a.dx*f.dx+a.dz*f.dz;if(Math.abs(x)>1e-8){const w=(a.x+l*a.dx-f.x)*f.dx+(a.z+l*a.dz-f.z)*f.dz,M=a.r*r+.55,z=(-M-w)/x,S=(f.length+M-w)/x,b=(-.55-w)*x,k=(f.length+.55-w)*x,C=(f.r+.55)*r;y=Math.max(y,Math.min(z,S),Math.min(b,k)-C),v=Math.min(v,Math.max(z,S),Math.max(b,k)+C)}v>y&&(m=Math.min(m,a.start+l+y),p=Math.max(p,a.start+l+v))}g.push([m,p]),o.set(a.line,g)}s.sort((a,l)=>a.left-l.left);for(let a=0;a<s.length;a++){const l=s[a];for(let f=a+1;f<s.length&&s[f].left<=l.right;f++){const r=s[f];if(l.line===r.line||l.high<r.low||l.low>r.high||l.r<xo(l.line)&&r.r<xo(r.line)&&!t||l.line.bridge===!0!=(r.line.bridge===!0))continue;const n=l.dx*r.dz-l.dz*r.dx,c=Math.abs(n);if(c<.14)continue;const u=r.x-l.x,d=r.z-l.z,h=(u*r.dz-d*r.dx)/n,m=(u*l.dz-d*l.dx)/n,p=r.r+(l.line.roadClass&&r.line.roadClass?1.2:0),g=l.r+(l.line.roadClass&&r.line.roadClass?1.2:0);if(h<-p||h>l.length+p||m<-g||m>r.length+g)continue;const y=Math.abs(l.dx*r.dx+l.dz*r.dz);i(l,h,r,c,y),i(r,m,l,c,y)}}for(const a of o.values())a.sort((l,f)=>l[0]-f[0]);return o}const Vo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Yr=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Kr(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const l=(a?.width||0)/2;if(!(!a||a.bridge===!0||Vo.has(a.roadClass)||!(l>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[r,n]=a.points[f-1],[c,u]=a.points[f],d=Math.hypot(c-r,u-n);d<.05||s.push({line:a,x:r,y:n,dx:(c-r)/d,dy:(u-n)/d,len:d,r:l})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const l=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Vo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(l)||l.length<2)return a;let r=null;for(const c of[0,l.length-1]){const u=l[c],d=l[c===0?1:c-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const g=h/p,y=m/p;let v=!1,x=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),S=M.x+M.dx*z,b=M.y+M.dy*z,k=Math.hypot(S-u[0],b-u[1]);if(k<=.05){v=!0;break}if(k>M.r+1.8)continue;const C=g*M.dy-y*M.dx;if(Math.abs(C)<.24)continue;const P=M.x-u[0],j=M.y-u[1],I=(P*M.dy-j*M.dx)/C,R=(P*y-j*g)/C,W=M.r+Math.max(2.4,f*.8);if(I<=0||I>W||R<-.8||R>M.len+.8)continue;const H=Math.max(0,Math.min(M.len,R)),G=I+Math.abs(R-H);G<w&&(w=G,x=[M.x+M.dx*H,M.y+M.dy*H])}!v&&x&&(r??=l.map(M=>[M[0],M[1]]),r[c]=x)}if(!r)return a;o=!0;const n={...a,points:r};return t?.set(a,n),n});return o?i:e}function $r(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const r=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Vo.has(f.roadClass)||Yr.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(r>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const n=f.points.map(t);for(let c=1;c<n.length;c++){const[u,d]=n[c-1],[h,m]=n[c],p=Math.hypot(h-u,m-d);p>=1.2&&s.push({line:f,x:u,z:d,u:h,v:m,len:p,r,dx:(h-u)/p,dz:(m-d)/p})}}if(s.length<2)return[];const o=new Map,i=72;let a=null;for(let f=0;f<s.length;f++){const r=s[f];for(let n=f+1;n<s.length;n++){const c=s[n];if(r.line===c.line)continue;const u=r.dx*c.dz-r.dz*c.dx;if(Math.abs(u)<.32)continue;const h=c.x-r.x,m=c.z-r.z,p=(h*c.dz-m*c.dx)/u,g=(h*r.dz-m*r.dx)/u;if(p<-c.r*.6||p>r.len+c.r*.6||g<-r.r*.6||g>c.len+r.r*.6)continue;const y=r.x+r.dx*Math.max(0,Math.min(r.len,p)),v=r.z+r.dz*Math.max(0,Math.min(r.len,p)),x=y*y+v*v;if(a&&x>a.distance)continue;const w=Math.round(y*2)+":"+Math.round(v*2);let M=o.get(w);const z=[];if(p>1.4&&z.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:p}),r.len-p>1.4&&z.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-p}),g>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:g}),c.len-g>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-g}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,b)=>S.ang-b.ang);for(let S=0;S<z.length;S++){const b=z[S],k=z[(S+1)%z.length];if(b.line===k.line)continue;let C=k.ang-b.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const U=Math.round(b.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(U))continue;const P=Math.sin(C),j=Math.cos(C),I=(k.r+b.r*j)/P,R=(b.r+k.r*j)/P,W=Math.min(4.6,Math.max(1.8,Math.min(b.r,k.r)*.9)),H=W/Math.tan(C/2);if(I+H>b.avail+1.2||R+H>k.avail+1.2)continue;if(!M&&(M={centre:w,distance:x,corners:new Map},o.set(w,M),o.size>i&&(o.delete(a.centre),a=null),o.size===i))for(const T of o.values())(!a||T.distance>a.distance)&&(a=T);const G=[-b.dz,b.dx],L=y+b.dx*I+G[0]*b.r,X=v+b.dz*I+G[1]*b.r,Y=L+b.dx*H,Z=X+b.dz*H,fe=L+k.dx*H,ce=X+k.dz*H,ie=Y+G[0]*W,Me=Z+G[1]*W,ge=Math.atan2(Z-Me,Y-ie);let re=Math.atan2(ce-Me,fe-ie)-ge;for(;re>Math.PI;)re-=Math.PI*2;for(;re<-Math.PI;)re+=Math.PI*2;const ze=4,oe=[];for(let T=0;T<=ze;T++){const pe=ge+re*T/ze;oe.push([ie+Math.cos(pe)*W,Me+Math.sin(pe)*W])}const O=L+(y-L)*.12,D=X+(v-X)*.12,Q=b.r<=k.r?b.line:k.line,xe=[];for(let T=0;T<ze;T++)xe.push([[O,.1192,D],[oe[T][0],.1192,oe[T][1]],[oe[T+1][0],.1192,oe[T+1][1]]]);M.corners.set(U,{line:Q,tris:xe})}}}}const l=[];for(const f of[...o.values()].sort((r,n)=>r.distance-n.distance))if(l.length+f.corners.size<=i&&l.push(...f.corners.values()),l.length===i)break;return l}function ks(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,l]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),r=Math.min(1,(l-t)/s);r<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=r:o.push([Math.max(i,f),r,0]),i=r)}return i<1&&o.push([i,1,1]),o}function zs(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],l=e[o-1],f=e[o+1],r=i-l[0],n=a-l[1],c=f[0]-i,u=f[1]-a,d=Math.hypot(r,n),h=Math.hypot(c,u);if(Math.min(d,h)<.01)continue;const m=1+(r*c+n*u)/(d*h);m<.5||t*Math.abs(r*u-n*c)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(r/d+c/h)/m])}return s}const Zr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Jr(e,t,s){const o=e.points;if(e.bridge||!Zr.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const l=[o[0]];let f=0;for(let r=1;r<o.length-1;r++){const n=o[r],[c,u]=n,d=c-o[r-1][0],h=u-o[r-1][1],m=o[r+1][0]-c,p=o[r+1][1]-u,g=Math.hypot(d,h),y=Math.hypot(m,p);f+=g;const v=Math.atan2(d*p-h*m,d*m+h*p),x=Math.abs(v);if(x<.045||x>1.96||Math.min(g,y)<.85){l.push(n);continue}const w=Math.tan(x/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(g,y)/w,Math.min(3.4,i*.29)/(1-Math.cos(x/2))),z=M*w,S=Math.max(3,Math.ceil(x/.063));if(M<a+3.2||S>s.left||t?.some(([j,I])=>j<f+z&&I>f-z)){l.push(n);continue}const b=d/g,k=h/g,C=Math.sign(v),U=c-b*z,P=u-k*z;l.push([U,P]);for(let j=1;j<S;j++){const I=x*j/S,R=M*Math.sin(I),W=C*M*(1-Math.cos(I));l.push([U+b*R-k*W,P+k*R+b*W])}l.push([c+z*m/y,u+z*p/y]),s.left-=S}return l.push(o.at(-1)),l.length===o.length?e:{...e,points:l}}function To(e){const t=br(e),s=new Map,o=Kr(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,l=wa(i.roads,a),f={left:640},r=i.roads.map((c,u)=>{const d=Jr(c,a.get(c),f);return d!==c&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:l};const n={...t,roads:r};return t.full&&(n.full={...t.full,roads:t.full.roads.map(c=>s.get(c)||c)}),{visual:n,junctions:wa(r)}}const Ot=1024,bo=Ot/2;let Ma;function Qr(){const e=new Uint8Array(Ot*Ot*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let l=function(n,c,u,d,h,m){const p=Math.cos(h),g=Math.sin(h),y=Math.ceil(Math.abs(p*u)+Math.abs(g*d)),v=Math.ceil(Math.abs(g*u)+Math.abs(p*d)),x=1/(u*u),w=1/(d*d);for(let M=Math.max(4,Math.floor(c)-v);M<=Math.min(bo-5,c+v);M++){const z=M-c;for(let S=Math.max(4,Math.floor(n)-y);S<=Math.min(bo-5,n+y);S++){const b=S-n,k=p*b+g*z,C=p*z-g*b;if(k*k*x+C*C*w>1)continue;const U=(a+M*Ot+S)*4;m&&M>(i?54:88)?(e[U]=Math.min(225,Math.max(e[U],m*(C>0?1.04:.84))),e[U+2]=255):m||(e[U+1]=255),e[U+3]=255}}},f=function(n,c,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;if(l(n+p*.5,c+g*.5,d*.56,h,u,0),n+=p,c+=g,m>0){const y=(s()-.5)*.52+(Math.PI/2-u)*.28;for(let v=-1;v<=1;v++){const x=u+y+v*(.48+s()*.6),w=v===0?.75+s()*.12:.55+s()*.24;f(n-v*v*p*.19,c-v*v*g*.19,x,d*w,h*.7,m-1)}}if(m<=2){const y=76+s()*66+.035*c;for(let v=0;v<(m?9:19);v++){const x=s()*6.283,w=Math.sqrt(s())*(m?16:27),M=3.2+s()*4.8;l(n+Math.cos(x)*w,c+Math.sin(x)*w,M,M*(.34+.28*s()),x+s()*.8,y*(.58+s()*.58))}}},r=function(n,c,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;l(n+p*.5,c+g*.5,d*.55,h,u,0);const y=n+p,v=c+g;if(m>0){const x=m>=3?3:2;for(let w=0;w<x;w++){const M=(w+.35)/x,z=n+p*M,S=c+g*M;for(const b of[-1,1]){const k=u+b*(.72+.28*s())+(s()-.5)*.18;r(z,S,k,d*(.54-.12*M)*(1+.18*s()),h*.66,m-1)}}r(y,v,u+(s()-.5)*.16,d*(.64+.1*s()),h*.72,m-1)}if(m<=2){const x=68+s()*58+.032*v,w=m?14:26;for(let M=0;M<w;M++){const z=u+(s()-.5)*2.35,S=Math.sqrt(s())*(m?14:23),b=5.5+s()*6.5;l(y+Math.cos(z)*S,v+Math.sin(z)*S,b,b*(.14+.09*s()),z,x*(.54+s()*.54))}}};const i=o>=2,a=bo*((o&1)+(o>>1)*Ot);if(i){r(256,10,1.57+(s()-.5)*.08,132,6.5,4);for(const n of[-1,1])r(256,52,1.57+n*(.78+.22*s()),92+s()*16,4.2,3)}else{f(256,6,1.57+(s()-.5)*.2,115,6,5);for(const n of[-1,1])f(256,56,1.57+n*(.64+.34*s()),85+s()*15,4,4)}}return e}function Cs(){Ma??=Qr();const e=new fn(Ma,Ot,Ot);return e.generateMipmaps=!0,e.minFilter=Xt,e.magFilter=Rt,e.needsUpdate=!0,e}const el=new Ee(7231815),tl=new Ee(7886916),nl=[4877107,5798203,4152878,5337399].map(e=>new Ee(e)),ol=[3694395,4549955,3167542].map(e=>new Ee(e)),yo=2*Math.PI,No=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Wo(e,t,s,o,i,a,l,f=0,r=null){const{pos:n,rgb:c,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=r===!0||p()<(l?.46:.24)&&r!==!1,y=g?ol:nl,v=y[Math.floor(p()*y.length)],x=g?tl:el,w=o*(g?3.35+.75*p():2.78+.82*p()),M=a+yo*p();e.shadows.push({x:t,z:s,r:o,h:w,evergreen:g});function z(C,U,P,j,I,R,W,H,G,L,X){return n.push(t+C,f+U,s+P),u.push(j,I,R),c.push(W.r*H,W.g*H,W.b*H),d.push(G,L,X),n.length/3-1}function S(C){h.push(C,C+1,C+2,C+2,C+3,C)}const b=n.length/3,k=g?w*.82:w*.68;for(let C=0;C<6;C++){const U=M+C*yo/6,P=Math.cos(U),j=Math.sin(U);z(.072*o*P,0,.072*o*j,P,0,j,x,.52,C,0,-1),z((g?.018:.022)*o*P,k,(g?.018:.022)*o*j,P,0,j,x,.82,C,k,-1);const I=b+C*2,R=b+(C+1)%6*2;h.push(I,I+1,R,I+1,R+1,R)}for(let C=0;C<10;C++){const U=M+2.39996*C,P=Math.cos(U),j=Math.sin(U),I=C/9,R=g?w*(.18+.54*I):w*(.245+.21*I),W=g?.76*(1-.74*I)+.05:.72*(1-I)+.13*p(),H=o*Math.sqrt(Math.max(.04,1-W*W))*(g?.62*(1-.42*I):.92),G=g?Math.min(w*1.02,R+w*(.28-.08*I)+.06*w*(p()-.5)):w*(.7+.31*I+.19*(p()-.5)),L=o*W;if(C<5){const Z=n.length/3;for(let fe=0;fe<3;fe++){const ce=U+yo*fe/3,ie=Math.cos(ce),Me=Math.sin(ce);z(o*.042*ie,R,o*.042*Me,ie,0,Me,x,.66,fe,R,-1)}z(P*L*.72,R+(G-R)*.72,j*L*.72,P,0,j,x,.72,1,G,-1),h.push(Z,Z+1,Z+3,Z+1,Z+2,Z+3,Z+2,Z,Z+3)}const X=(g?2:0)+Math.floor(p()*2),Y=(l?.78:.86)*(.72+.28*p());S(n.length/3);for(const[Z,fe]of[[-1,0],[1,0],[1,1],[-1,1]]){const ce=g&&fe>0?.52:1,ie=P*L*fe-j*H*Z*ce,Me=j*L*fe+P*H*Z*ce,ge=(X%2+.5+.496*Z)*.5,re=(Math.floor(X/2)+.004+.992*fe)*.5,ze=Math.min(.92,Y*(.34+.48*fe+.12*I));z(ie,R+(G-R)*fe,Me,P*.82-j*Z,-.12+.78*fe,j*.82+P*Z,v,ze,ge,re,g?1:0)}}}function Oo(e,t,s,o){if(!s.pos.length)return;const i=new yt;for(const[r,n]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(r,new He(n,3));i.setIndex(s.index);const a=new Ht({side:Yt,vertexColors:!0}),l=Cs();a.addEventListener("dispose",()=>l.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v2",a.onBeforeCompile=r=>{r.uniforms.seasonTint={value:o},r.uniforms.sprays={value:l},r.uniforms.leafSeason=e.userData.leafSeason,r.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const f=new ct(i,a);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(f)}const al={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},sl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),il=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),rl=new Set(["motorway","trunk","primary","secondary","tertiary"]),ll=new Set(["driveway","parking_aisle","alley"]);function As(e={}){const t=e.roadClass,s=t==="track",o=il.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,l]=al[sl.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),r=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=rl.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||ll.has(e.service),m=a===1&&!(r>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&r<2,p=!!e.tracktype&&!n&&r<2,g=t==="service"&&r<2;let y=0;!f&&!o&&!s&&!h&&!m&&!p&&!g&&r!==1&&(r>=2?y=!n&&!u&&d>0&&d<4.5?0:r:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?y=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):y=2));const v=y?u?2:1:0;return{surface:a,base:l,natural:f,track:s,walk:o,lanes:y,flow:v,centerline:y>=2&&v===1,edgeLine:y>=2&&(d>=5||n)}}function cl(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:l,flow:f}=As(e),r=new Ee(s);t===0&&!e.surface&&(i||a)&&r.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,c=n<.45?r.clone().multiplyScalar(.69):new Ee(8948104);return{paving:r,curb:c,margin:n,info:[t,l,f,a?2:i?1:0]}}function fl(){const e=[];return{startRoad(t,s){const o=cl(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:l}=e[i],f=e[i+1]?.first??s;for(let r=a;r<f;r++)o.set(l,r*4)}t.setAttribute("roadInfo",new ts(o,4)),e.length=0}}}const ul=`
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
`,dl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],hl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function pl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=dl.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,l,f,r]=s[0];return{id:o,shell:i,accent:a,roof:l,stripe:f,signHeight:r,rise:1,...hl.get(t)}}function Jn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function ml(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[a],r=e[i][0]-l,n=e[i][1]-f,c=Math.hypot(r,n),u=Jn(c);if(u<6||u>=16||Math.abs(r*t+n*s)>=c*.4)continue;const d=Math.sign(r*s-n*t),h=d*((l+r*.5)*t+(f+n*.5)*s)+c*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const gl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],vl=[8424592,9606806,7572872,8750981,9605258],lt=e=>e-Math.floor(e),Sa=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],ka=[11779783,14209472,5600922,10661817,6587043],xl=[4023178,5858672,8359062,4287326],bl=[9656905,8281418,10252884],yl=[14275267,13353131,13816524],wl=[4936024,8277308,4152954,7107191],Ml=[12696496,11183257,7764865,9335139,11906721],Sl=[7830913,8685704,7173241],kl=[13813942,13221545,10841435],zl=[6187891,7886410],Cl=[9195843,8214346,12170151],Al=[4935767,7030846],jl=[13025975,11647681,10331821],Ul=[4023174,4287317,8014911];function Pl(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(lt(t*17.31)*f.length))],l=f=>f[Math.min(f.length-1,Math.floor(lt(t*11.73)*f.length))];if(e===De.factory||e===De.warehouse){const f=e===De.warehouse?Math.floor(lt(t*13.7)*4):Math.floor(lt(t*17.31)*ka.length);return{shell:ka[f],roof:l(xl)}}if(e===De.house){const f=lt(t*3.7)<.52;return{shell:a(f?bl:yl),roof:l(wl)}}return e===De.shop?{shell:a(Ml),roof:l(Sl)}:e===De.school?{shell:a(kl),roof:l(zl)}:e===De.religious?{shell:a(Cl),roof:l(Al)}:e===De.greenhouse?{shell:13293272,roof:12372686}:e===De.barn?{shell:a(jl),roof:l(Ul)}:e===De.civic?{shell:a([12894391,11843772,12365730]),roof:l([7239808,8159877])}:{shell:s,roof:o}}const Go=1e-9,js=e=>e>=17-Go;function Bl(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!js(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let l=1/0,f=-1/0,r=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;l=Math.min(l,m),f=Math.max(f,m),r=Math.min(r,p),n=Math.max(n,p)}const c=f-l,u=n-r;return u>=8-Go&&o>=c*.85-Go&&Math.abs(Lt(e))>=1.8*c*u?o:0}function Rl(e,t,s){let o=1/0,i=1/0,a=0,l=1,f=0;for(let g=0,y=e.length-1;g<e.length;y=g++){const[v,x]=e[g],w=v-e[y][0],M=x-e[y][1];o=Math.min(o,v),i=Math.min(i,x);const z=Math.hypot(w,M);if(!z||z<a)continue;const S=w<0||w===0&&M<0?-1:1,b=w*S/z,k=M*S/z;(z>a||b>l||b===l&&k>f)&&(a=z,l=b||0,f=k||0)}const r=lt(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=lt(r*23.37),c=Bl(e,s,t,a,l,f),u=s?.residential?5:c?4:s?.floors?1:t<10&&js(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(lt(r*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:vl[Math.floor(lt(r*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*lt(r*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const M of s.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const y=pl(s.sign);if(y)return{kind:u,seed:lt(g*.61803398875),pitch:3.8,levels:p,ux:l,uy:f,design:y,shell:y.shell,accent:y.accent,roof:y.roof};const[v,x,w]=Sa[g%Sa.length];return{kind:u,seed:lt(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:v,accent:x,ux:l,uy:f}}return s?.levels?{kind:u,seed:r,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:l,uy:f}:{kind:u,seed:r,pitch:m,levels:p,roof:h,shell:gl[u-1][d],ux:l,uy:f,hall:c}}const Dl=`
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
`;function Il(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const r=new Zo({vertexColors:!0,side:Yt,roughness:f?.98:.8});return r.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",r.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
          #include <opaque_fragment>`))},r},a=i(!0),l=i(!1);return{road:a,wall:l,...fl(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),l.dispose()}}}function Us(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const l=new to(i),f=new $o({map:l,transparent:!0,depthWrite:!1,color:924456}),r=new ct(new ln(o,o),f);r.position.y=.145,r.rotation.x=-Math.PI/2,r.renderOrder=4,r.userData.siteBackdrop=!0,r.userData.__noGtao=!0;let n="",c;function u(d,h,m,p){c=[d,h,m,p];const[g,y,v]=m?.dir||[.42,.76,-.35],x=-g/Math.max(y,.26),w=-v/Math.max(y,.26),M=[x.toFixed(2),w.toFixed(2),h,d,p].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:S,owner:b}of e){if(b?.mesh?.visible===!1)continue;const k=x*S,C=w*S;for(let U=0,P=z.length-1;U<z.length;P=U++){const[j,I]=z[P],[R,W]=z[U];(R-j)*C-(W-I)*k<=0||(a.moveTo(j,I),a.lineTo(R,W),a.lineTo(R+k,W+C),a.lineTo(j+k,I+C),a.closePath())}}a.fill();for(const{x:z,z:S,r:b,h:k,evergreen:C}of t){const U=x*k*.66,P=w*k*.66;if(!(Math.abs(z)>o/2+30||Math.abs(S)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,S,.46*b,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:d==="clear"?.117:.057)*(p==="winter"&&!C?.3:1);for(let j=0;j<5;j++){const I=j*2.4+z,R=j?.43*b:0;a.beginPath(),a.arc(z+U*(.83+.09*j)+R*Math.cos(I),S+P*(.83+.09*j)+R*Math.sin(I),b*(j?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:S}of e)if(S?.mesh?.visible!==!1){a.beginPath();for(const[b,k]of z)a.lineTo(b,k);a.closePath();for(const[b,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=b,a.globalAlpha=k,a.stroke()}l.needsUpdate=!0}}return{mesh:r,paint:u,refresh(){c&&(n="",u(...c))},dispose(){r.geometry.dispose(),f.dispose(),l.dispose()}}}const vt=256;let za;function El(){const e=new Uint8Array(vt*vt*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*vt,a=s()*vt,l=4+s()*9,f=115+s()*112,r=40+155*s();for(let n=Math.floor(a-l);n<=a+l;n++)for(let c=Math.floor(i-l);c<=i+l;c++){const u=(c-i)/l,d=(n-a)/l,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+vt)%vt*vt+(c+vt)%vt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=r}}return e}function Ps(){za??=El();const e=new fn(za,vt,vt);return e.wrapS=e.wrapT=jn,e.generateMipmaps=!0,e.minFilter=Xt,e.magFilter=Rt,e.needsUpdate=!0,e}const Ca={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Bs(e,t){const s=new Ke(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:l})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Ca[a]||Ca.summer),l==="snow"?s.lerp(new Ke(1.16,1.18,1.22),.42):l==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=Ps(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Rs=1520,xt=1024,wn=xt/Rs,wo=new WeakMap;function Ll(e){const t=new Uint8Array(xt*xt);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*wn*.5));for(let l=1;l<o.length;l++){let[f,r]=o[l-1],[n,c]=o[l];const u=Math.abs(n-f)<Math.abs(c-r);u&&([f,r]=[r,f],[n,c]=[c,n]),f>n&&([f,r,n,c]=[n,c,f,r]);const d=(n-f)*wn,h=(c-r)*wn;if(!(d>0))continue;const m=d*d+h*h;f=f*wn+(xt-1)/2,r=r*wn+(xt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),g=Math.min(xt-1,f+d+a+1);for(let y=p;y<=g;y++){const v=r+h*Math.min(1,Math.max(0,(y-f)/d)),x=(a+1)*1.415,w=Math.max(0,Math.ceil(v-x)),M=Math.min(xt-1,v+x);for(let z=w;z<=M;z++){if(--s<0)return null;const S=Math.max(0,Math.min(1,((y-f)*d+(z-r)*h)/m)),b=Math.sqrt((y-f-d*S)**2+(z-r-h*S)**2),k=u?y*xt+z:z*xt+y;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-b))))}}}}return t}function _l(e){if(!e?.length)return null;wo.has(e)||wo.set(e,Ll(e));const t=wo.get(e);if(!t)return null;const s=new fn(t,xt,xt,ns);return s.generateMipmaps=!0,s.minFilter=Xt,s.magFilter=Rt,s.needsUpdate=!0,s}function Vl(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),l=s*Math.PI/180,f=Math.cos(l),r=Math.sin(l),n=t?.coverGrid;if(n)for(let c=0;c<i.count;c++){const u=i.getX(c),d=i.getY(c),h=o[0]+u*f+d*r,m=o[1]-u*r+d*f;a[3*c]=Math.round(_t(n,h,m)*255),a[3*c+1]=Math.round(_t(n,h,m,"field")*255),a[3*c+2]=Math.round(_t(n,h,m,"grass")*255)}e.setAttribute("siteCover",new un(a,3,!0))}function Tl(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const l=Math.floor(a/o),f=a%o,r=t.getZ(a),n=t.getX(a),c=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const y=d*(p===0?1:p===1?3:8),v=a+y*o,x=a+y;l+y>=0&&l+y<i&&(h=Math.max(h,(t.getZ(v)-r)/Math.abs(t.getX(v)-n))),f+y>=0&&f+y<o&&(m=Math.max(m,(t.getZ(x)-r)/Math.abs(t.getY(x)-c)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new un(s,1,!0))}const Aa={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},ja={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Nl=`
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
    float street=texture2D(siteRoad,en/${Rs}.+.5).r;
    float tail=smoothstep(${bt-12}.,${bt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Pi}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Bi).toFixed(3)};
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
`;function Ol(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:l,weather:f="clear",season:r="summer",night:n,sun:c,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();Tl(a);const g=_l(i?.distantRoads),y=Ps(),v=d*Math.PI/180,x=new Float32Array([Math.cos(v),Math.sin(v),...h]),w=k=>{const C=new Ee(k);return f==="snow"&&C.lerp(new Ee(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Ee(3687519)),{value:C}},[M,z,S,b]=(Aa[r]||Aa.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:l||null},siteSand:w(14929832),siteGrid:{value:x},siteFoliage:{value:y},siteNoise:{value:o},sitePad:{value:new Et(t/2,s/2)},siteSunDir:u||{value:new Ke(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:S,siteSoil:b,siteHaze:{value:new Ee(cs(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:ja[f]??ja.clear}}),k.vertexShader=Nl+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Wl+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),y.dispose(),p.dispose()}}const cn=480,Ua=32;function Ds(e,t){const s=[0];for(let o=t;o<e&&o<=cn;o+=t)s.push(o);for(let o=cn+Ua;o<e&&o<=2080;o+=Ua)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function Pa(e,t,s,o){if(!e?.length)return null;const i=Ds(2112,o),a=i.length,l=new Uint8Array(a*a),f=r=>{let n=0,c=a-1;for(;c-n>1;){const u=n+c>>1;i[u]<=r?n=u:c=u}return n};for(const r of e){const n=Array.from({length:a},()=>[]);for(const c of[r.points,...r.holes||[]]){if(!c?.length)continue;let[u,d]=qt(c.at(-1),s,t);for(const h of c){const[m,p]=qt(h,s,t),g=Math.min(d,p),y=Math.max(d,p),v=x=>d===p?u:u+(m-u)*(x-d)/(p-d);for(let x=f(g),w=f(y);x<=w;x++){const M=i[x];g<=M&&M<y&&n[x].push(v(M));const z=d===p?u:v(Math.max(g,M)),S=d===p?m:v(Math.min(y,i[x+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||g>i.at(-1)||y<i[0])continue;const b=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=b;C<=k;C++)l[x*a+C]=l[(x+1)*a+C]=1}u=m,d=p}}n.forEach((c,u)=>{c.sort((d,h)=>d-h);for(let d=1;d<c.length;d+=2){const h=f(c[d-1]),m=f(c[d]);for(let p=h;p<=m;p++)i[p]>=c[d-1]&&i[p]<=c[d]&&(l[u*a+p]=1)}})}return(r,n)=>!!l[f(n)*a+f(r)]}function Gl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,l,f=!1)=>{const r=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-l)*s/(e.north-e.south));if(r<0||r>=s||n<0||n>=s)return!1;const c=4*(r+n*s),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function Ba(e,t){const s=new Map,o=l=>Math.floor(l/48);function i(l,f=0,r=!1){if(!l.points?.length)return;let n=1/0,c=1/0,u=-1/0,d=-1/0;for(const[p,g]of l.points)n=Math.min(n,p),u=Math.max(u,p),c=Math.min(c,g),d=Math.max(d,g);const h=f+5,m={item:l,radius:f,road:r};for(let p=o(Math.max(n-h,e[0]-t));p<=o(Math.min(u+h,e[0]+t));p++)for(let g=o(Math.max(c-h,e[1]-t));g<=o(Math.min(d+h,e[1]+t));g++){const y=p*1e4+g;s.has(y)||s.set(y,[]),s.get(y).push(m)}}return{add:i,blocked:(l,f)=>s.get(o(l[0])*1e4+o(l[1]))?.some(({item:r,radius:n,road:c})=>We(r,l,!c)<(n+f+.65)**2)}}function Ho(e,t=Ys){const s=new Ht({color:e,side:t});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function Hl(e){const t=Ho(16777215),s=t.onBeforeCompile,o=Cs();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v2":"horizon-crowns-v3",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:o},i.uniforms.canopyRange={value:e||3200},e&&(i.fragmentShader=i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),i.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},t}function ql({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a=0,d:l=0,atlas:f,renderer:r,season:n,weather:c}={}){const u=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||u>=2||r?.capabilities?.maxTextureSize<1024)return null;const d=u>0||r?.capabilities?.maxTextureSize<2048,h=e.full||e,m=[...h.roads||e.roads||[],...e.distantRoads||[]],p=(e.forestLots||[]).filter(A=>A?.points?.length),g=[...new Set([...h.land||[],...e.land||[]])],y=[...g.filter(A=>A.kind==="wood"&&A.points?.length),...p],v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],x=!!(s?.connected&&typeof t?.elevation=="function"),w=x&&v.length>0||p.length>0,{add:M,blocked:z}=Ba(i,x?1800:601),S=Ba(i,x?1800:601);for(const A of g)A.kind==="field"&&S.add(A,2);const b=(A,_)=>_t(e.coverGrid,...A,"field")>.4||S.blocked(A,_);for(const A of v)M(A);for(const A of[...g,...e.distantBeach||[],...t?.coast||[]])(!A.kind||A.kind==="water"||A.kind==="beach"||A.ocean)&&M(A,3);for(const A of m)M(A,(A.width||5)/2,!0);const k=A=>qt(A,o,i),C=([A,_])=>Math.hypot(A-i[0],_-i[1]),U=(A,_,E=600,K=140+_)=>{if(C(A)<K||C(A)>E-_||Qo(e,A)||z(A,_))return;const[q,ee]=k(A);if(Math.abs(q)<a/2+_+15&&Math.abs(ee)<l/2+_+15)return;const se=s?.(q,ee)??0;if(Number.isFinite(se))return[q,se,ee]},P=new dn,j=[],I=[],R=[],W=[],H=[];P.name="원경 · 수목과 전주 위치 추정",P.position.set(a/2,0,l/2),P.scale.x=-1,P.userData.siteBackdrop=!0;let G=419;const L=()=>(G=G*16807%2147483647)/2147483647,X=Gl(f?.far),Y=n==="winter"?[6840916,5726544,6249549]:n==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],Z=[3826754,4550988,3365435,4880208],fe=()=>{const A=Math.floor(j.length/2)%2===1,_=A?Z:Y;return{isConifer:A,color:new Ee(_[Math.floor(L()*_.length)]).multiplyScalar(.82+L()*.2)}},ce=d?w?880:245:w?3e3:680,ie=f?.far,Me=(A,_)=>!!(ie&&A>=ie.west&&A<=ie.east&&_>=ie.south&&_<=ie.north),ge=(A,_)=>{if(!s)return 0;const[E,K]=k([A,_]),q=s(E+12,K),ee=s(E-12,K),se=s(E,K+12),ue=s(E,K-12);return[q,ee,se,ue].every(Number.isFinite)?Math.hypot(q-ee,se-ue)/24:0},re=(A,_)=>{if(!s)return 0;const[E,K]=k([A,_]),q=s(E,K);return Number.isFinite(q)?q:0},ze=(A,_)=>{const E=ge(A,_)>=.12;return!!(_t(e.coverGrid,A,_)>.5||X?.(A,_,E)||Math.max(Math.abs(A),Math.abs(_))<620&&y.some(K=>We(K,[A,_],!0)===0)||w&&!Me(A,_)&&E&&re(A,_)>12&&_t(e.coverGrid,A,_,"field")<.3)},oe=w?24:9;function O(A,_=600){if(H.length>=ce)return;const E=_>600&&C(A)>480,K=(E?2.75:2.15)+L()*(E?2.45:2.1),q=U(A,K,_);if(!q||b(A,K)||H.some(N=>(A[0]-N[0])**2+(A[1]-N[1])**2<(_>600?oe:9)))return;H.push(A);const{isConifer:ee,color:se}=fe(),[ue,he,F]=q,V=K*(ee?2.8+L()*1.35:2.3+L()*1.35),ae=L()*Math.PI*2;j.push([ue,he+V*.5,F,K*(ee?1.82:2.12),V,1,ae,se]),_<=600&&I.push([ue,he+V*.17-.3,F,.2,V*.35+.6,.2,ae,4932411])}if(x&&(X||e.coverGrid?.length||p.length)){const A=d?84:160,_=Math.floor(ce*.8);for(let E=0;E<A&&H.length<_;E++){const K=E*(d?31:61)%A*2*Math.PI/A,q=Math.cos(K),ee=Math.sin(K);let se=-1/0,ue;const he=[];for(let V=180;V<1740;V+=d?60:32){const ae=[i[0]+V*q,i[1]+V*ee];if(!ze(...ae))continue;const N=U(ae,6,1800);if(!N)continue;const ne=(N[1]+10)/V;ne>se&&(se=ne,ue=ae),w&&V<1580&&N[1]>8&&he.length<11&&ge(...ae)>=.105&&he.push(ae)}const F=ue?[ue,...he]:he;for(const V of F){const ae=V===ue?d?3:4:d?1:2;for(let N=0;N<ae&&H.length<_;N++){const ne=(N-(ae-1)/2)*8,te=L()*10-5,J=[V[0]-ee*ne+q*te,V[1]+q*ne+ee*te];if(!ze(...J)||b(J,6))continue;const Se=U(J,6,1800);if(!Se)continue;const{isConifer:be,color:ke}=fe(),[me,je,Pe]=Se,we=11.5+L()*10;j.push([me,je+we*.45,Pe,(be?7.8:9.4)+L()*2.8,we,1,0,ke]),H.push(J)}}}}const D=H.length,Q=w?3800:2300;if(X||y.length||e.coverGrid?.length)for(let A=0;A<Q&&H.length<ce;A++){const _=A*2.39996323,E=145+450*L(),K=i[0]+E*Math.cos(_),q=i[1]+E*Math.sin(_);if(!ze(K,q))continue;const ee=3+Math.floor((w?9:7)*L());for(let se=0;se<ee;se++){const ue=K+L()*34-17,he=q+L()*24-12;ze(ue,he)&&O([ue,he])}}if(w)for(let A=0;A<5400&&H.length<ce;A++){const _=(A+317)*2.39996323,E=220+1360*Math.sqrt(L()),K=i[0]+E*Math.cos(_),q=i[1]+E*Math.sin(_);if(ge(K,q)<.1||re(K,q)<=8||!ze(K,q))continue;const ee=2+Math.floor(4*L());for(let se=0;se<ee&&H.length<ce;se++){const ue=K+L()*36-18,he=q+L()*36-18;ge(ue,he)>=.095&&ze(ue,he)&&O([ue,he],1650)}}for(const A of Fo(m)){if(W.length>=(d?28:70))break;const _=A.width||5;if(A.bridge||A.tunnel||A.ramp||A.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(A.roadClass)||_<2||_>17||!A.points?.length)continue;let E=us;for(let K=1;K<A.points.length;K++){const[q,ee]=A.points[K-1],se=A.points[K][0]-q,ue=A.points[K][1]-ee,he=Math.hypot(se,ue);if(he>0&&he<3e3){for(;E<he&&!(W.length>=(d?28:70));E+=Cn){const F=hs(_),V=[q+(E*se-F*ue)/he,ee+(E*ue+F*se)/he];if(C(V)+Ro<=ds)continue;const ae=U(V,Ro,600,0);if(!ae||W.some(be=>Math.hypot(be[0]-V[0],be[1]-V[1])<28))continue;W.push(V);const[N,ne,te]=ae,J=10.9+.9*Math.sin(V[0]+V[1]),Se=Math.PI/2-Math.atan2(ue,se)-o*Math.PI/180;R.push([N,ne+J*.5-.35,te,.34,J+.7,.34,Se,7960171]),I.push([N,ne+J-.6,te,2.3,.22,.22,Se,5262920])}E-=he}}}function xe(A,_){A.name=_,A.userData.siteBackdrop=A.userData.__noGtao=!0,A.onBeforeRender=(E,K,q)=>{A.geometry.setDrawRange(0,q.matrixWorld.elements[13]>=56?0:1/0)},P.add(A)}function T(A,_,E,K=Ho(16777215)){const q=new an(_,K,A.length),ee=new Jo,se=new Ee;A.forEach(([ue,he,F,V,ae,N,ne,te],J)=>{ee.position.set(ue,he,F),ee.scale.set(V,ae,N),ee.rotation.y=ne,ee.updateMatrix(),q.setMatrixAt(J,ee.matrix),q.setColorAt(J,se.set(te))}),xe(q,E)}const pe={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};j.length&&T(j,new ln,"원경 수관",Hl(x?pe[c]??pe.clear:0)),R.length&&T(R,new Bo(.5,.5,1,16),"원경 전주 몸통"),I.length&&T(I,new Po,"원경 줄기와 전주");const le=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),Ce=[];for(const A of v){if(Ce.length>(d?3500:9600))break;if(le.has(A)||!(A.height>0&&A.height<=650)||!A.points?.length||A.points.some(ee=>C(ee)<140||C(ee)>600))continue;const _=kt(A,k,96);if(!_)continue;const E=_.rings.flat(),K=E.map(([ee,se])=>s?.(ee,se)??0),q=K.reduce((ee,se)=>ee+se,0)/K.length+Number(A.height);if(!(!Number.isFinite(q)||Math.max(...K)>=q)){for(const ee of _.faces)for(const se of ee)Ce.push(E[se][0],q,E[se][1]);for(const ee of _.rings)for(let se=0;se<ee.length;se++){const[ue,he]=ee[se],[F,V]=ee.at(se-1),ae=Math.min(s?.(ue,he)??0,s?.(F,V)??0)-.5;Ce.push(ue,ae,he,ue,q,he,F,q,V,ue,ae,he,F,q,V,F,ae,V)}le.add(A)}}if(Ce.length){const A=new yt;A.setAttribute("position",new He(Ce,3)),A.computeVertexNormals(),xe(new ct(A,Ho(10328718,Yt)),"원경 미표시 건물")}return P.children.length?(P.userData.detailCounts={trees:H.length,poles:W.length,ridgeTrees:D},{group:P,dispose(){P.removeFromParent();for(const A of P.children)A.dispose?.(),A.geometry.dispose(),A.material.dispose();P.clear()}}):null}function Xl(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let l,f;const r={minimum:-1/0,ground:0};return(n,c)=>{if(n===l&&c===f||(l=n,f=c,r.minimum=-1/0,r.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(c)))return r;const u=n<0?-1:1,d=c<0?-1:1;let h=o-(n<0?1:0),m=i-(c<0?1:0),p=0;function g(y,v){r.minimum=Math.max(r.minimum,(v-.2)/y+1.7),y===1&&(r.ground=v)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const y=n===0?1/0:e[n>0?h+1:h]/n,v=c===0?1/0:t[c>0?m+1:m]/c,x=Math.min(y,v,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,S=s.getZ(z),b=s.getZ(z+a+1),k=n/w-c/M;if(k!==0){const j=(e[h]/w-t[m]/M)/k;j>p&&j<x&&g(j,S+(b-S)*(n*j-e[h])/w)}const C=(n*x-e[h])/w,U=(c*x-t[m])/M,P=s.getZ(z+(C>U?a:1));if(g(x,S*(1-Math.max(C,U))+P*Math.abs(C-U)+b*Math.min(C,U)),x===1)break;y<=v&&(h+=u),v<=y&&(m+=d),p=x}return r}}const Oe=16,Mn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Yl({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:l=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const r=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,S=1/0,b=-1/0,k=-1/0;for(const[C,U]of M.points)z=Math.min(z,C),b=Math.max(b,C),k=Math.max(k,U),S=Math.min(S,U);return{a:M,l:z-44,b:S-44,r:b+44,t:k+44}}),n=t*Math.PI/180,c=Math.cos(n),u=Math.sin(n),d=l?cn/Oe:16,h=2*d+1,m=new Float32Array(h*h),p=l?Pa(e.coast,s,t,Oe):null,g=l&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,y=Pa(g,s,t,Oe);let v=0;function x(M,z){const S=Math.hypot(M,z);if(S>=2064||p?.(M,z))return 0;const b=s[0]-M*c-z*u,k=s[1]+M*u-z*c,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let U=Mn((C-Oe)/32);if(l&&(U*=Mn((2064-S)/220)),y?.(M,z)&&(U*=.12),l||(U*=Mn((243-S)/55)*Mn((224-Math.max(Math.abs(b),Math.abs(k)))/45)),!U)return 0;for(const{a:W,l:H,b:G,r:L,t:X}of r){if(b<H||b>L||k<G||k>X)continue;const Y=Math.sqrt(We(W,[b,k],!0));if(U=Math.min(U,Mn((Y-23)/21)),U===0)break}if(!U)return 0;const P=S>2e3?2e3/S:1,j=s[0]+(b-s[0])*P,I=s[1]+(k-s[1])*P,R=e.edgeWeight?.(j,I)??1;return R?((e.surfaceElevation??e.elevation)(j,I)-f)*R*U:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const S=x(M*Oe,z*Oe);if(!Number.isFinite(S))return null;m[(M+d)*h+z+d]=S,v=Math.max(v,Math.abs(S))}if(!l&&v<.25)return null;function w(M,z){if(l&&Math.max(Math.abs(M),Math.abs(z))>=cn){const I=x(M,z);return Number.isFinite(I)?I:0}const S=M/Oe+d,b=z/Oe+d,k=Math.floor(S),C=Math.floor(b);if(k<0||k>=h-1||C<0||C>=h-1)return 0;const U=S-k,P=b-C,j=k*h+C;return(1-Math.max(U,P))*m[j]+Math.min(U,P)*m[j+h+1]+(U>P?(U-P)*m[j+h]:(P-U)*m[j+1])}return l&&(w.connected=!0),w}function Ra(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=cn&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let l=0;l<3;l++){const f=l===0?t:l===1?s:t-s,r=l===0?o:l===1?i:o-i,n=Math.max(f,r);for(let c=(Math.floor(Math.min(f,r)/Oe)+1)*Oe;c<n;c+=Oe){const u=(c-f)/(r-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function Qn(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([r])=>r!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=r=>s.flatMap(([,n])=>Array.from(n.array.subarray(r*n.itemSize,(r+1)*n.itemSize))),l=r=>{let n=0;for(let c=0;c<s.length;c++){const u=s[c][1].itemSize;for(let d=0;d<u;d++,n++)o[c].push(n===1?r[n]+t(r[0],r[2]):r[n])}};function f(r,n){if(n===3){for(let v=2;v<r.length;v++)l(r[0]),l(r[v-1]),l(r[v]);return}const c=v=>n===0?v[0]:n===1?v[2]:v[0]-v[2];let u=1/0,d=-1/0;for(const v of r)u=Math.min(u,c(v)),d=Math.max(d,c(v));const h=Math.round((u+d)/(2*Oe))*Oe;if(h<=u+1e-5||h>=d-1e-5)return f(r,n+1);const m=[],p=[];let g=r.at(-1),y=c(g)-h;for(const v of r){const x=c(v)-h;if(y*x<0){const w=y/(y-x),M=g.map((z,S)=>z+(v[S]-z)*w);m.push(M),p.push(M)}x<=0&&m.push(v),x>=0&&p.push(v),g=v,y=x}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let r=0;r<i.count;r+=3)f([a(r),a(r+1),a(r+2)],0);s.forEach(([r,n],c)=>e.setAttribute(r,new un(new n.array.constructor(o[c]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Kl(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const l=3*s[a],f=3*s[a+1],r=3*s[a+2],n=t[r]-t[f],c=t[r+1]-t[f+1],u=t[r+2]-t[f+2],d=t[l]-t[f],h=t[l+1]-t[f+1],m=t[l+2]-t[f+2],p=c*m-u*h,g=u*d-n*m,y=n*h-c*d;for(let v=a;v<a+3;v++){const x=3*s[v];o[x]+=p,o[x+1]+=g,o[x+2]+=y}}for(let a=0;a<o.length;a+=3){const l=o[a],f=o[a+1],r=o[a+2],n=1/(Math.sqrt(l*l+f*f+r*r)||1);o[a]=l*n,o[a+1]=f*n,o[a+2]=r*n}const i=new un(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function na(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,l=t.connected?cn/Oe:16,f=y=>{if(t.connected)return Ds(o?Math.max(y/2,2112):y/2,Oe);const v=[-y/2];for(let x=-l;x<=l;x++)Math.abs(x*Oe)<y/2&&v.push(x*Oe);return v.push(y/2),v},r=f(i),n=f(a),c=[],u=[],d=[],h=n.length;function m(y,v){const x=s?y:-y,w=-v,M=c.length/3;return c.push(x,w,t(y,v)),u.push(x/i+.5,w/a+.5),M}for(const y of r)for(const v of n)m(y,v);function p(y,v,x){s?d.push(y,x,v):d.push(y,v,x)}for(let y=0;y<r.length-1;y++)for(let v=0;v<h-1;v++){const x=y*h+v,w=x+h,M=x+h+1,z=x+1,S=r[y],b=n[v],k=r[y+1],C=n[v+1];if(k-S===Oe&&C-b===Oe||Math.max(Math.abs(S),Math.abs(b),Math.abs(k),Math.abs(C))>l*Oe){p(x,w,M),p(x,M,z);continue}const U=Oe*(Math.floor(S/Oe)-Math.floor(b/Oe));if(S-C>=U||k-b<=U){p(x,w,M),p(x,M,z);continue}const P=[[x,S,b],[w,k,b],[M,k,C],[z,S,C]],j=[],I=[];for(let R=0;R<4;R++){const[W,H,G]=P[R],[,L,X]=P[(R+1)%4],Y=H-G-U,Z=L-X-U;if(Y>=0&&j.push(W),Y<=0&&I.push(W),Y*Z<0){const fe=m(H+(L-H)*Y/(Y-Z),G+(X-G)*Y/(Y-Z));j.push(fe),I.push(fe)}}for(const R of[j,I])for(let W=2;W<R.length;W++)p(R[0],R[W-1],R[W])}const g=new yt;return g.setAttribute("position",new He(c,3)),g.setAttribute("uv",new He(u,2)),g.setIndex(d),Kl(g),g.parameters={...e.parameters},o&&!s&&(g.orbitSurface=Xl(r,n,g.attributes.position)),g}function $l(e,t,s){if(!t)return;const o=new Map;function i(l){if(!l?.isMesh||l.geometry.type!=="PlaneGeometry"||l.rotation.x!==-Math.PI/2||!l.userData.reviewGround&&!l.material.isShadowMaterial&&l.name!=="site-weather-ground"&&!(l.userData.siteBackdrop&&l.position.y===.025))return;const f=l.geometry,r=na(f,t,!1,!!l.userData.reviewGround);let n;t.connected&&l.userData.reviewGround&&s?.grain&&l.material?.isMeshBasicMaterial&&(Vl(r,s),n=Ol(l,{...s,geometry:r})),o.set(l,{original:f,placed:r,reset:n}),l.geometry=r}const a=l=>i(l.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[l,{original:f,placed:r,reset:n}]of o)n?.(),l.geometry===r&&(l.geometry=f),r.dispose();o.clear()}}function Da(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,l,f=!1)=>{const r=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-l)/(e.north-e.south));if(!(r>=0&&n>=0&&r<t&&n<t))return null;const c=4*(r+n*t),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const kn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Mo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(kn),en=ds;function Zl({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:l,atlas:f,renderer:r,season:n,layout:c,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&l>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Hs(m),g=r?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const y=p===2||g<2048,v=y?6:12,x=y?28:64,w=F=>qt(F,o,i),M=s||c?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(kn),{visual:b}=To({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Ss(b,w,a,l,i),C=Mo(z.buildings,e.buildings,e.extra),U=Mo(z.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(kn),j=[...U.filter(F=>F.kind==="wood"),...P],I=U.filter(F=>F.kind==="field"),R=(F,V)=>{if(!s&&!c?.level)return 0;const ae=M(F+4,V),N=M(F-4,V),ne=M(F,V+4),te=M(F,V-4);return[ae,N,ne,te].every(Number.isFinite)?Math.hypot(ae-N,ne-te)/8:0};let W=P.length>0;if(!W&&(s||c?.level))for(let F=0;F<16;F++){const V=F*Math.PI/8;if(R(85*Math.cos(V),85*Math.sin(V))>=.14){W=!0;break}}const H=y?W?108:38:W||j.length?320:180,G=[],L=[],X=[],Y=[],Z=[];function fe(F,V=0,ae=!0,N=!1){let ne=1/0,te=-1/0,J=1/0,Se=-1/0;for(const[me,je]of F.points)ne=Math.min(ne,me),te=Math.max(te,me),J=Math.min(J,je),Se=Math.max(Se,je);const[be,ke]=i;be<ne-en-V||be>te+en+V||ke<J-en-V||ke>Se+en+V||G.push({row:F,l:ne-V,r:te+V,b:J-V,t:Se+V,pad:V,closed:ae,fence:N})}for(const F of[...C,...(e.distantBuildings||[]).filter(kn)])fe(F,.45);for(const F of[...U,...(t?.coast||[]).filter(kn)])(!F.kind||F.ocean||["water","beach"].includes(F.kind))&&fe(F,1);for(const F of Mo(z.roads,b.roads,e.distantRoads))fe(F,(F.width||5)/2+.45,!1);for(const F of k)fe({points:[F.a,F.b]},F.width/2+.22,!1,F.kind==="fence");for(const F of e.gates||[])fe({points:[F]},2.5,!1);for(const F of e.gaps||[])fe({points:[[F.west,F.north],[F.east,F.north],[F.east,F.south],[F.west,F.south]]});c?.group?.traverse?.(F=>{for(const V of F.userData.treeShadows||[])L.push(V)});function ce(F,V,ae=!1,N=!1,ne=null){const[te,J]=F,[Se,be]=w(F);if(Math.hypot(Se,be)+V>en||Math.max(Math.abs(te),Math.abs(J))+V>bt||Math.abs(Se)<a/2+15+V&&Math.abs(be)<l/2+15+V)return;for(const we of G){if(te+V<we.l||te-V>we.r||J+V<we.b||J-V>we.t||ae&&we.fence)continue;if((we.row.points.length===1?(te-we.row.points[0][0])**2+(J-we.row.points[0][1])**2:We(we.row,F,we.closed))<=(we.pad+V)**2)return}const ke=N?.68:1;if(L.some(we=>we!==ne&&(we.x-Se)**2+(we.z-be)**2<((we.r+V)*ke+(N?0:.28))**2))return;const me=M(Se,be);if(!Number.isFinite(me))return;const je=N?1.35:.65,Pe=N?.35:.1;for(const[we,Ae]of[[V,0],[0,V],[-V,0],[0,-V]]){const Ue=M(Se+we,be+Ae);if(!Number.isFinite(Ue)||Math.abs(Ue-me)>V*je+Pe)return}return{x:Se,y:me,z:be,r:V}}let ie=0;const Me=k.filter(F=>F.kind==="fence").sort((F,V)=>{const ae=((F.a[0]+F.b[0])*.5-i[0])**2+((F.a[1]+F.b[1])*.5-i[1])**2,N=((V.a[0]+V.b[0])*.5-i[0])**2+((V.a[1]+V.b[1])*.5-i[1])**2;return ae-N}),ge=y?2.4:2;for(const F of Me){if(ie>=x)break;const[V,ae]=F.a,N=F.b[0]-V,ne=F.b[1]-ae,te=Math.hypot(N,ne),J=Math.max(1,Math.ceil(te/ge)),Se=F.height??1.4,be=F.agri?.075:.095,ke=F.agri?4020292:5988711,me=F.agri?6060131:9212568;for(let je=0;je<=J&&ie<x;je++){const Pe=ce([V+N*je/J,ae+ne*je/J],.12,!0);if(!Pe)continue;const{x:we,y:Ae,z:Ue}=Pe;L.push(Pe),ie++,Y.push([we,Ae+Se*.5-.11,Ue,be,Se+.22,be,0,ke],[we,Ae+Se+.02,Ue,be*1.34,.06,be*1.34,0,me])}}const re=(F,V)=>F[0]-V[0]||F[1]-V[1],ze=Fo(S);let oe=ze;ze.length===S.length?b.roads!==S&&(oe=Fo(b.roads)):ze.some(F=>F.points.length>2)&&(oe=To({roads:ze}).visual.roads);const O=[];for(const F of oe){if(F.bridge||F.tunnel||F.ramp||F.motorroad||!["minor","service","tertiary","secondary"].includes(F.roadClass)||!(F.width>=2&&F.width<=14)||X.length>=v)continue;let V=us,ae=0,N;const ne=F.points.reduce((te,J,Se,be)=>Se?te+Math.hypot(J[0]-be[Se-1][0],J[1]-be[Se-1][1]):0,0);for(let te=1;te<F.points.length&&X.length<v;te++){const[J,Se]=F.points[te-1],be=F.points[te][0]-J,ke=F.points[te][1]-Se,me=Math.hypot(be,ke);if(me>0&&me<2e3){for(;V<me&&X.length<v;V+=Cn)if(!(ae+V<4||ne-ae-V<4)&&!(V<4&&te>1&&!Do(F.points[te-2],F.points[te-1],F.points[te]))&&!(me-V<4&&te+1<F.points.length&&!Do(F.points[te-1],F.points[te],F.points[te+1])))for(const je of[1,-1]){const Pe=je*hs(F.width),we=[J+(V*be-Pe*ke)/me,Se+(V*ke+Pe*be)/me],Ae=ce(we,Ro);if(!Ae||X.some(Ge=>Math.hypot(Ge.x-Ae.x,Ge.z-Ae.z)<23))continue;const{x:Ue,y:qe,z:Xe}=Ae,ft=8.65+.36*Math.sin(Ue+Xe),ut=-Math.atan2(ke,be)-o*Math.PI/180+Math.PI/2;X.push(Ae),Y.push([Ue,qe+ft/2-.3,Xe,.21,ft+.6,.21,0,10328462,!0],[Ue,qe+ft-.43,Xe,2.15,.13,.13,ut,7169886]);for(const Ge of[-.91,-.49,.49,.91])Y.push([Ue+Math.cos(ut)*Ge,qe+ft-.25,Xe-Math.sin(ut)*Ge,.11,.24,.11,0,7831413]);const it={pos:Ae,en:we,sign:je,angle:ut,station:ae+V,top:qe+ft-.13,studs:Y.slice(-4)};hr(N,it,(Ge,hn)=>ce(Ge,hn,!1,!1,N.pos),Y)&&O.push({points:[N.en,we]}),N=it,L.push(Ae);break}ae+=me,V-=me}}}const D=Da(f?.near),Q=Da(f?.far),xe=(F,V,ae=!1)=>D?.(F,V,ae)??Q?.(F,V,ae),T=(F,V)=>F.some(ae=>We(ae,V,!0)===0);let pe=13791;const le=()=>(pe=pe*16807%2147483647)/2147483647;function Ce(F,V,ae=!1){if(!(O.some(N=>We(N,F,!1)<(V+1.1)**2)||_t(e.coverGrid,...F,"field")>.4||I.some(N=>We(N,F,!0)<=V*V)))return ce(F,V,!1,ae)}function A(F,V=!1){L.push(F);const{x:ae,y:N,z:ne,r:te}=F,J=V?.58+te*(.64+.46*le()):.48+te*(.55+.5*le()),Se=V?te*(.76+.22*le()):te*(.72+.28*le());Z.push([ae,N-.15,ne,te,J,Se,le()*6.283,new Ee(.72+.24*le(),.75+.22*le(),.7+.22*le()),V?1:0])}const _=[];for(const F of oe){if(F.bridge||F.tunnel||F.ramp||F.motorroad||!(F.width>=2&&F.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(F.roadClass))continue;const V=[];let ae=6;for(let N=1;N<F.points.length;N++){const[ne,te]=F.points[N-1],J=F.points[N][0]-ne,Se=F.points[N][1]-te,be=Math.hypot(J,Se);if(be>0&&be<2e3){for(;ae<be;ae+=11){const ke=ae;for(const me of[-1,1]){const je=me*(F.width/2+3.1),Pe=[ne+(ke*J-je*Se)/be,te+(ke*Se+je*J)/be],we=Math.hypot(Pe[0]-i[0],Pe[1]-i[1]);we<en&&V.push({p:Pe,dist:we})}}ae-=be}}V.sort((N,ne)=>N.dist-ne.dist||re(N.p,ne.p)),V.forEach((N,ne)=>_.push({...N,rank:ne}))}for(const{p:F}of _.sort((V,ae)=>V.rank-ae.rank||V.dist-ae.dist||re(V.p,ae.p))){if(Z.length>=(y?16:32))break;if(T(I,F))continue;const V=Ce(F,1.32+le()*1.15);!V||Z.some(([ae,,N])=>Math.hypot(V.x-ae,V.z-N)<8)||A(V,Z.length%4===1)}const E=Z.length,K=y?W?920:380:W||j.length?2600:1100;if(D||Q||j.length||e.coverGrid?.length||W)for(let F=0;F<K&&Z.length<H;F++){const V=F*2.399963,ae=16+116*Math.sqrt(le()),N=i[0]+ae*Math.cos(V),ne=i[1]+ae*Math.sin(V),te=[N,ne],[J,Se]=w(te),be=R(J,Se)>=.15,ke=_t(e.coverGrid,N,ne)>=.52||T(j,te);if(!ke){if(be&&!D&&!Q){if(C.some(je=>We(je,te,!0)<225))continue}else if(!xe(N,ne,be)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([je,Pe])=>xe(N+je,ne+Pe,be)).length<(be?2:3))continue}const me=Ce(te,1.25+2.35*le(),ke||be);me&&A(me,le()<(be||T(P,te)?.54:.44))}if(!Z.length&&!Y.length)return null;const q=new dn,ee=new Jo,se=new Ee;q.name="근경 식생·도로변 시설",q.userData.siteBackdrop=!0,q.userData.counts={trees:Z.length,roadside:E,poles:X.length,posts:ie},q.position.set(a/2,0,l/2),q.scale.x=-1;function ue(F,V,ae,N){const ne=new an(V,ae,N.length);ne.name=F,ne.receiveShadow=!0,ne.userData.siteBackdrop=ne.userData.__noGtao=!0,N.forEach(([te,J,Se,be,ke,me,je,Pe],we)=>{ee.position.set(te,J,Se),ee.scale.set(be,ke,me),N[we][9]?ee.quaternion.copy(N[we][9]):ee.rotation.set(0,je,0),ee.updateMatrix(),ne.setMatrixAt(we,ee.matrix),ne.setColorAt(we,se.set(Pe))}),V.morphAttributes.position&&(N.forEach((te,J)=>ne.setMorphAt(J,{morphTargetInfluences:[te[8]?1:0]})),ne.morphTexture.needsUpdate=!0),q.add(ne)}Y.length&&ue("도로변 전주·울타리 기둥",yr(Y),new Ht,Y);let he;if(Z.length){const F=Bs(q,null);q.userData.applySeason({season:n});const V=[],ae=[Z.filter(N=>!N[8]),Z.filter(N=>N[8]===1)];(!ae[0].length||!ae[1].length)&&(ae[0]=Z.filter((N,ne)=>ne%2===0),ae[1]=Z.filter((N,ne)=>ne%2===1));for(let N=0;N<2&&N<Z.length;N++){const ne=ae[N];if(!ne.length)continue;const te=N===1,J=No();Wo(J,0,0,te?.76:.68,te?47:89,0,!0,0,te);const Se=te?5:6;for(let me=0;me<Se;me++){const je=me*2.4+N,Pe=te?.48-.055*me:.38+.13*Math.sin(5*me+N),we=te?.42+.34*me:1.04+.23*Math.cos(me*3+N),Ae=J.pos.length;Wo(J,0,0,Pe,21+me*3,je,!0,we,te);for(let Ue=Ae;Ue<J.pos.length;Ue+=3){const qe=te?Math.max(0,.84-Pe-.08*me):.97-Pe,Xe=Math.min(1,Math.max(0,(J.pos[Ue+1]-we)*1.5))*qe;J.pos[Ue]+=Xe*Math.cos(je),J.pos[Ue+2]+=Xe*Math.sin(je)}}let be=0;for(let me=1;me<J.pos.length;me+=3)be=Math.max(be,J.pos[me]);for(const me of ne)V.push({x:me[0],z:me[2],r:me[3],h:be*me[4],evergreen:te});Oo(q,"근경 수목",J,F);const ke=q.children.at(-1);q.remove(ke),ue(ke.name,ke.geometry,ke.material,ne)}if(delete q.userData.treeShadows,r?.domElement&&(he=Us([],V)),he){if(s){const N=he.mesh.geometry;he.mesh.geometry=na(N,s,!0),N.dispose()}he.mesh.name="근경 수목 그림자",he.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),q.add(he.mesh)}}return{group:q,dispose(){q.removeFromParent(),he&&(q.remove(he.mesh),he.dispose(),he=null);for(const F of q.children)F.dispose(),F.geometry.dispose(),F.material.dispose();q.clear()}}}const qo=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],zn=512,So=`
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
}`;function Fa(e,t){const s=new os(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=Rt,o.magFilter=Rt,o.wrapS=ia,o.wrapT=ia,o.generateMipmaps=!1;return s}function tc(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Fa(o,i),l=Fa(o,i),f=new yt;f.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3));const r=new Ks(-1,1,1,-1,0,1),n=new $s,c=new ct(f,null);c.frustumCulled=!1,n.add(c);const u=new fo({glslVersion:uo,vertexShader:So,fragmentShader:Jl,uniforms:{nearMap:{value:t},texel:{value:new Et(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new fo({glslVersion:uo,vertexShader:So,fragmentShader:Ql,uniforms:{featA:{value:l.textures[0]},featB:{value:l.textures[1]},stepUv:{value:new Et(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new fo({glslVersion:uo,vertexShader:So,fragmentShader:ec,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Et(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(l),e.render(n,r),c.material=d,e.setRenderTarget(a),e.render(n,r),c.material=h,e.setRenderTarget(l),e.render(n,r),h.uniforms.srcA.value=l.textures[0],h.uniforms.srcB.value=l.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,r)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,l.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const nc=`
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
};`;async function oc(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([nc],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,l)=>{const f=()=>{s?.removeEventListener("abort",r),i.terminate(),URL.revokeObjectURL(o)},r=()=>{f(),l(new DOMException("Aborted","AbortError"))};if(s?.aborted){r();return}s?.addEventListener("abort",r,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function ac(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const l=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const r=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!r.ok)throw new Error("material");const n=await createImageBitmap(await r.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");l.drawImage(n,0,0),i.set(l.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function sc(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=qo.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await oc(i,zn,e)??await ac(i,zn,e),l=new Zs(a,zn,zn,qo.length);return l.wrapS=l.wrapT=jn,l.generateMipmaps=!0,l.minFilter=Xt,l.magFilter=Rt,l.anisotropy=t,l.needsUpdate=!0,l}function ic(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:l}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Ke(...o.dir).normalize()}};let r=!1,n=!1,c=null;function u(h){n||!h?.near?.texture||(c?.dispose(),c=tc(e,h.near.texture),f.scanWeightA.value=c?.weightA??null,f.scanWeightB.value=c?.weightB??null,f.scanWeightsReady.value=c?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await sc(l,m);if(n||l.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${zn}x${qo.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){r||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(r=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,c?.dispose(),c=null,f.scanWeightA.value=null,f.scanWeightB.value=null,r&&delete i.dataset.groundDetail}}}const Ia=`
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
`;async function rc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([qs(()=>import("./HDRLoader-BgVb8PEj.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:l,height:f,type:r}=new s().parse(i);if(l!==1024||f!==512||a.length!==4*l*f)return null;const n=new fn(a,l,f,Js,r);return n.colorSpace=Qs,n.wrapS=jn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Xt,n.magFilter=Rt,n.needsUpdate=!0,new Un({side:as,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Ee},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ea(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function lc({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(y=>y.isMesh&&y.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,l=null,f=null,r=null,n=null,c,u=!1;function d(){a++,l&&o.material===f&&(o.material=l),l=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!r){const y=n=new AbortController;c=setTimeout(()=>y.abort(),12e3),r=rc(y.signal).then(v=>v&&(u||y.signal.aborted)?(v.uniforms.skyHDR.value.dispose(),v.dispose(),null):f=v).catch(()=>null).finally(()=>clearTimeout(c))}return r}async function p(y,v=y){const x=l?.uniforms??o?.material?.uniforms,w=x?.night?.value||(x?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!Ea(y,v))return d(),!1;const M=++a,z=o.material,S=f||await m();if(!S||u||M!==a||i.dataset.aerial!=="active"||o.material!==z||!Ea(y,v))return!1;z!==S&&(l=z);const b=S.uniforms;return b.horizon.value.copy(l.uniforms?.horizon?.value??new Ee(12374749)),b.yaw.value=609.5/1024-Math.atan2(y.dir[2],y.dir[0])/(2*Math.PI),b.targetAlt.value=y.alt*Math.PI/180,o.material=S,s?.(),!0}function g(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(c),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=r=n=null)}return{show:p,pause:d,dispose:g}}const La=[60,80],qn=`smoothstep(${La[0]}.,${La[1]}.,length(blendView))`,ko=new WeakMap;function Fs(e){return ko.has(e)||ko.set(e,{value:0}),ko.get(e)}function _a(e,t=0){Fs(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function cc(e,t,s,o,i){const a=new Map;function l(r){const n=t?.__neoTexCache?.near,c=r?.material;if(!n||c?.map!==n||!c.isMeshBasicMaterial||!c.transparent||!r.userData.siteBackdrop||a.has(r))return;const u=c.clone(),d=r.geometry.parameters,h=r.position,m=({position:p})=>new Ke((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,g){c.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=Fs(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Et(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${qn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},r.material=u,a.set(r,()=>{r.material===u&&(r.material=c),u.dispose()})}for(const r of e.children)l(r);const f=r=>l(r.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const r of a.values())r();a.clear()}}const Xo=Math.PI/180,fc=2*Math.PI*6378137,uc=Math.atan(Math.sinh(Math.PI))/Xo,dc=19,hc=(e,t)=>(e%t+t)%t,Pt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function pc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function mc(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function Is(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function gc(e,t){return Is(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Es(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function Va(e,t,s,o,i){const{x:a,y:l,n:f,step:r}=pc(e,t),n=o/r,c=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(l-n)),h=Math.min(f,Math.ceil(l+n)),m=u-c,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const g=(x,w)=>mc(e,(x-a)*r,(l-w)*r),y=[];for(let x=d;x<h;x++)for(let w=c;w<u;w++){const M={z:t,x:hc(w,f),y:x},z=[g(w,x),g(w+1,x),g(w+1,x+1),g(w,x+1)];y.push(Es({tile:M,col:w-c,row:x-d,inner:s,outer:o,corners:z},M,[0,0,1]))}const v={z:t,columns:m,rows:p,metresPerTile:r,west:(c-a)*r,north:(l-d)*r,corners:[g(c,d),g(u,d),g(u,h),g(c,h)]};return{cells:y,bounds:v}}function vc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:l=16,maxTiles:f=74}=e||{},{longitude:r,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![r,n,o,i,a,...s].every(Number.isFinite)||Math.abs(r)>180||Math.abs(n)>uc||!(i>0&&a>i)||![16,17].includes(l)||!Number.isSafeInteger(f)||f<0)return Pt("invalid");const c=n*Xo,u=o%360*Xo,d=fc*Math.cos(c),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(r+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return Pt("extent");const m=Va(h,dc,0,i,f);if(!m)return Pt("budget");const p=m.cells;for(let g=l;g>=16;g--){const y=Va(h,g,i,a,f-p.length);if(!y)continue;const v=y.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:g,near:p,far:v,nearGrid:m.bounds,farGrid:y.bounds,tiles:[...p,...v].map(x=>x.tile)}}return Pt("budget")}function xc(e,t){if(e?.mode!=="aerial")return Pt(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return Pt("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const l=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Pt("missing");if(!Is(l.tile,f.tile))return Pt("mismatch");const r=gc(l.tile,f.source);if(!r)return Pt("mismatch");i.push(Es(l,f.source,r))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function bc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function yc({z:e,x:t,y:s}){const o=bc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const tn=({z:e,x:t,y:s})=>[e,s,t].join("/"),Ta=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function io(e){try{e?.close()}catch{return!1}}async function wc(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const l=await i.blob();if(o.aborted||!(l?.size>=1024))return null;const f=await s(l,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(io(f),null):f}function Mc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function l(n){if(a){io(n);return}a=!0,clearTimeout(r),s.delete(f),o(n)}function f(){l(null),i.abort()}const r=setTimeout(f,t.timeoutMs);s.add(f),wc(e,t.fetchImpl,t.decode,i.signal).then(l,()=>l(null))})}function Sc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let l=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return l?null:s.image},release(){l||(l=!0,--s.users===0&&(io(s.image),s.image=null))}}}function kc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},l=new Set;let f=0;function r(){for(;f<i&&l.size;){const d=l.values().next().value;l.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function g(){l.delete(y),m(null)}function y(){h.delete(g),f++,d().then(m,p).finally(()=>{f--,r()})}l.add(y),h.add(g),r()})}async function c(d,{signal:h}={}){const m=Array.from(d,yc),p=new Set,g=new Map,y=()=>{for(const M of p)M();p.clear()};function v(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function x(M,z){if(!e||!t||h?.aborted)return null;let S;try{S=e({...M,path:tn(M)})}catch{return null}if(!S)return null;for(let b=0;b<z&&!h?.aborted;b++){const k=await Mc(S,a,p);if(k)return{image:k,users:0}}return null}async function w(M,z){const S=[];for(const C of M){const U=tn(C);g.has(U)||(g.set(U,null),S.push(C))}let b=0;async function k(){for(;b<S.length&&!h?.aborted;){const C=S[b++],U=await n(()=>x(C,z),p);g.set(tn(C),U)}}await Promise.all(Array.from({length:Math.min(i,S.length)},k)),v()}v(),h?.addEventListener("abort",y,{once:!0});try{await w(m,3);const M=m.filter(S=>S.z>0&&!g.get(tn(S)));M.length&&await w(M.map(Ta),1),v();const z=m.map(S=>{const b=g.get(tn(S))||!S.z?S:Ta(S),k=g.get(tn(b));return k?Sc(S,b,k):null});return{tiles:z,release(){for(const S of z)S?.release()}}}finally{h?.removeEventListener("abort",y);for(const M of g.values())M&&!M.users&&io(M.image);g.clear()}}async function u(d,h){return(await c([d],h)).tiles[0]}return{loadTile:u,loadTiles:c}}const zc=kc({urlFor:({path:e})=>ki({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),nn=256;function Dn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Cc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function Ac(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,l=1+4*o;for(let f=1;f<s-1;f++)for(let r=1;r<t-1;r++){const n=f*a+r*4;for(let c=0;c<3;c++){const u=n+c;e[u]=l*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Na(e,t,s,o,[i,a],l,f=!1){const r=document.createElement("canvas");r.width=e.columns*nn,r.height=e.rows*nn;try{const n=r.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:g,sx:y,sy:v,sw:x,sh:w}=s[o+h];n.drawImage(g,y,v,x,w,m*nn,p*nn,nn,nn)}if(f){const h=n.getImageData(0,0,r.width,r.height);Ac(h.data,r.width,r.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const c=new to(r);l.push(c),c.colorSpace=no,c.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:c,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw r.width=r.height=0,n}}async function jc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(Dn(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=vc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:l,dispose:f}=Cc(o);let r,n=!1;try{r=await zc.loadTiles(i.tiles,{signal:o}),Dn(o);const c=xc(i,r);if(c.mode!=="aerial")return null;const u=Na(c.nearGrid,c.near,r.tiles,0,a,l,!0),d=Na(c.farGrid,c.far,r.tiles,c.near.length,a,l);return Dn(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(c){if(Dn(o),c?.name==="AbortError")throw c;return null}finally{r?.release(),n||f()}}const Wa=3;function Uc({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Wa,outer:e+Wa,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Pc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const l=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(l?.width)||!Number.isInteger(l?.height)||l.width<1||l.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function Bc(e,{near:t,far:s}){const o=i=>new ra(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Et(e.x,e.z)},blendGrid:{value:new ra(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Et(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Fn(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Rc(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,l){if(e.onBeforeCompile.call(this,a,l),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Fn(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?Ia:""}
   `+Fn(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${qn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Fn(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${qn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?Ia:""}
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
  `+Fn(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${qn};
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
  `)},o}function Dc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const l=Uc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Pc(o,l),r=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Ke(.49,.72,.49)}}:null,n={...Bc(l,f),...r,...i?.uniforms},c=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:y}of c)p.material===y&&(p===e&&(g.map=y.map),p.material=g),y.dispose()}}function m(p,g){const{material:y}=p;if(Array.isArray(y)||p.isInstancedMesh)throw Error("unsupported surface");const v=Rc(y,g,n);c.push({mesh:p,material:y,mat:v})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,g,y,...v){u?.call(this,p,g,y,...v),i.consider(y)}),{restore:h}}catch(p){throw h(),p}}function Fc(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let c=0;;c++){const u=o.getError();if(u===o.NO_ERROR)break;if(c>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new os(2,2),a=e.getRenderTarget(),l=e.debug,f=l.onShaderError,r=l.checkShaderErrors;let n=!0;try{return l.onShaderError=()=>{n=!1},l.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),l.checkShaderErrors=r,l.onShaderError=f,i.dispose()}}function In(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function Ic(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const En=new WeakMap;function Ec(e,t,s){let o=En.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,l=setTimeout(()=>a.abort(),3e4),f=jc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(l));o={key:t,controller:a,pending:f},En.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||En.get(e)!==o||(En.delete(e),o.controller.abort())}}}function Lc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},l,f){const r=o.domElement;let n,c,u,d,h,m=0;function p(w){!r?.dataset||r.dataset.aerial===w||(r.dataset.aerial=w,r.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function y(){++m,_a(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function v(){y(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const w=n;n=null,w&&queueMicrotask(w.release)}function x(w,M,z){const{pin:S,offset:b=[0,0],bearing:k=180,data:C}=w;if(!M||!C||!S||w.regional||!ha(globalThis.location)){v();return}if(u===w){p("fallback");return}u=null;const U=[S.latitude,S.longitude,...b].join("/"),P=++m;U!==n?.key&&(g(),n=Ec(r,U,{pin:S,offset:b,bearing:k})),p("loading"),n.pending.then(j=>{if(P===m){try{if(!j||!ha(globalThis.location)){u=w,g(),p("fallback");return}const I=o.capabilities.getMaxAnisotropy?.()||1;for(const G of[j.near?.texture,j.far?.texture])G&&G.anisotropy!==I&&(G.anisotropy=I,G.needsUpdate=!0);const R={w:i,d:a,bearing:k,offset:b,radius:Ic(C)},W=!w.day||w.day==="now"?In(k):w.sun;h?h.updateAtlas?.(j):h=ic(o,j,f,W?.dir?W:In(k)),W?.dir&&h.uniforms.scanLight.value.set(...W.dir).normalize(),c={layer:Dc({ground:l,group:M.group,options:R,atlas:j,detail:h,verify:()=>Fc(o,e,s)}),layout:M};try{const G=ql({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:W});G&&(G.group.name="site-horizon-belt",e.add(G.group),c.horizon=G)}catch{c.horizon=null}try{c.nature=Zl({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:W,layout:M}),c.nature&&e.add(c.nature.group)}catch{c.nature?.dispose(),c.nature=null}M.setAerial(!0,j),_a(e,R.radius),(!w.day||w.day==="now")&&z(In(k)),p("active"),d??=lc({skyScene:t,renderer:o,wake:f}),d.show(In(k),w).catch(()=>d?.pause())}catch{const I=!!c;v(),u=w,I&&z(w.sun),p("fallback")}f()}})}return{pause:y,show:x,dispose:v}}const An={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Oa={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function _c(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const l=await a.blob();if(o.aborted)return;const f=await createImageBitmap(l,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const r=new oi(f);r.flipY=!1,r.colorSpace=no,r.wrapS=jn,r.needsUpdate=!0,i.texture=r}).catch(()=>{}),i}const zo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Vc(e){return()=>(e=e*16807%2147483647)/2147483647}function Tc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new fn(t,128,128,ns);return s.wrapS=s.wrapT=jn,s.generateMipmaps=!0,s.magFilter=Rt,s.minFilter=Xt,s.needsUpdate=!0,s}const Ls=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Nc({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:l,horizon:f,lightDir:r,join:n}){return new Un({side:as,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:l,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:r},sky:{value:s?new Ee(529970):new Ee(o.sky).lerp(l.value,e.clouds*.83)},autumn:{value:o===An.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ls}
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
      }`})}function Wc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=ti,a.blendSrcAlpha=ni,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(l,f){i.onBeforeCompile.call(this,l,f),l.uniforms.siteJoin=t,l.uniforms.siteGrain=s,l.uniforms.siteSnow={value:o},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Oc({w:e,d:t,h:s,size:o,weather:i,night:a,grain:l,haze:f,time:r}){const n=new ct(new ln(o*14,o*14),new Un({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:l,haze:f,time:r,height:{value:s},size:{value:o},halfSize:{value:new Et(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ls}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Gc({size:e,w:t,d:s,h:o,weather:i,random:a,time:l,renderer:f,night:r}){const n=i==="snow",c=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*c*3);for(let g=0;g<u;g++){const y=g*c*3;d[y]=a()-.5,d[y+1]=a(),d[y+2]=a()-.5,n||d.copyWithin(y+3,y,y+3)}const h=new yt;h.setAttribute("position",new un(d,3));const m=new Un({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:l,snow:{value:n},night:{value:r},size:{value:e},room:{value:new Ke(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new ai(h,m):new si(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function Hc(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,l=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),r=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let c=-2;c<=2;c++)n*n+c*c>2||t.set([r,r,r,255],((f+n)*96+l+c)*4)}const s=new fn(t,96,96);return s.generateMipmaps=!0,s.magFilter=Rt,s.minFilter=Xt,s.needsUpdate=!0,s}function qc({group:e,w:t,d:s,size:o,season:i,random:a,weather:l},f,r){const n=ss.clamp(o*.5,10,19)+6.5,c=i===An.winter;for(const u of[-1,0,1]){const d=new dn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new an(new Bo(.64,1,1,6),new Ht({color:6508610}),m*9),g=new an(new Bo(1,1,.085,16),new Ht({color:l==="snow"?14213869:6577746}),m),y=new an(new ln,new Ht({map:r,alphaTest:.43,side:Yt}),m*99),v=new an(new ln(5,5),new Un({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);v.renderOrder=2,d.add(p,g,y,v);const x=new Jo,w=new Ke(0,1,0),M=new Ee,z=(S,b,k,C)=>{const U=k.clone().sub(b);x.position.lerpVectors(b,k,.5),x.scale.set(C,U.length(),C),x.quaternion.setFromUnitVectors(w,U.normalize()),x.updateMatrix(),p.setMatrixAt(S,x.matrix)};for(let S=0;S<m;S++){const b=h*((S+.38+a()*.24)/m-.5),k=a()*3.1,C=3.9+a()*2.7,U=new Ke(b,0,k),P=i.leaves[(S+u+1)%i.leaves.length];x.position.set(b,.043,k),x.rotation.set(0,0,0),x.scale.set(.76,1,.76),x.updateMatrix(),g.setMatrixAt(S,x.matrix),x.position.y=.055,x.rotation.x=-Math.PI/2,x.scale.set(1,1,1),x.updateMatrix(),v.setMatrixAt(S,x.matrix),z(9*S,U,new Ke(b,C*.93,k),C*.018);for(let j=0;j<9;j++){const I=j*2.4+b,R=.45+j*.062,W=C*(c?(1-R)*.29:(1-R)*.41),H=new Ke(b+W*Math.cos(I),C*R,k+W*Math.sin(I));j<8&&z(9*S+j+1,new Ke(b,C*(R-.21),k),H,C*.006);for(let G=0;G<11;G++){x.position.copy(H),x.position.x+=(a()-.5)*1.5,x.position.z+=(a()-.5)*1.5,x.position.y+=a()*.55,x.rotation.set((a()-.5)*2,G*1.76,a()-.5);const L=C*(.19+a()*.13)*(c?1.3-R*.84:1);x.scale.set(L,L*(c?.75:1),1),x.updateMatrix();const X=S*99+j*11+G;y.setMatrixAt(X,x.matrix),M.setHex(P).multiplyScalar(.69+a()*.46+R*.31),l==="snow"&&M.lerp(new Ee(15134450),G%3===0?.47:.12),y.setColorAt(X,M)}}}}}function Xc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:l,sun:f,sunRoof:r}){const n=e.userData.__neoBounds?.topH||l||4,c=Math.max(i,a,n,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),d=e.children.find(S=>S.userData.reviewGround),h=d?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let g=null,y=0,v=null;function x(){v?.dispose(),v=null}function w(){if(!g)return;const{group:S,sky:b,original:k,lights:C,grain:U,foliage:P}=g;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),h&&h.color.copy(k.ground),m&&(m.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:j,color:I,intensity:R}of C)j.color.copy(I),j.intensity=R;S.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),b?.dispose(),U.value.dispose(),P?.dispose(),g=null}function M(S){if(!g)return!1;const{animated:b,original:k,sky:C,sides:U}=g,P=v?.texture,j=P&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=P||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!P),s){const I=s.position,R=I.x-i/2,W=I.z-a/2,H=Math.hypot(R,I.y-n*.4,W);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(I.y)/(c*5.75))),o&&g.darkMap){const G=ss.smoothstep(H/c,3,13);o.toneMappingExposure=k.exposure*(.235+.067*G)}e.fog.near=Math.max(c*.06,H-c*.89),e.fog.far=e.fog.near+g.range*Math.max(c,g.minSpan);for(const{line:G,side:L}of U)G.visible=I.y>n+9||(L?L*R:W)<Math.hypot(R,W)*.25}if(b){const I=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(I-y)/1e3)),y=I}return b||!!j}function z(S){if(w(),!S){v&&queueMicrotask(()=>{g||x()});return}const{weather:b="clear",night:k=!1,mapped:C=!1}=S,U=Object.hasOwn(zo,b)?zo[b]:zo.clear,P=Object.hasOwn(An,S.season)?An[S.season]:An.summer,j=Vc(32873),I=(b==="rain"||b==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,R={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},W=[f,r].filter(Boolean).map(oe=>({light:oe,color:oe.color.clone(),intensity:oe.intensity})),H=f?f.position.clone().sub(f.target.position).normalize():new Ke(.5,.8,-.3).normalize(),G=new dn,L=[];G.name="site-atmosphere";const X={value:Tc(j)},Y={value:new Ee(cs(b,k))},Z=Y.value.clone();if(!C&&b!=="fog"){const oe=k?b==="snow"?6385798:2635592:b==="rain"?5002847:b==="snow"?14017002:9145999;Z.lerp(new Ee(oe),.89)}const fe={value:0};!C&&b!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(R.resetPaving=Wc(d,fe,X,b==="snow"));const ce={size:c,w:i,d:a,h:n,season:P,profile:U,weather:b,night:k,mapped:C,group:G,renderer:o,random:j,time:p,grain:X,haze:Y,horizon:Z,lightDir:H,join:fe},ie=u?Nc(ce):null,Me=ie&&!k&&!C&&b!=="fog"&&b!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Oa,S.season)?Oa[S.season]:null;(v?.url||null)!==Me&&(x(),Me&&(v=_c(Me,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const ge=C||Me?null:Hc(j),re=S.data?.distantBuildings?.length?b==="clear"?91:104:42;g={original:R,group:G,sky:ie,mapped:C,darkMap:k&&C,grain:X,foliage:ge,lights:W,sides:L,join:fe,range:U.range,animated:I,minSpan:b==="fog"?10:C?re:17},u&&(u.material=ie),e.fog=new ei(Z,0,c*U.range),o&&(o.toneMappingExposure=R.exposure*(k?.205:b==="rain"?.73:1)),g.relight=()=>{f&&H.copy(f.position).sub(f.target.position).normalize();for(const{light:oe}of W)oe.intensity*=k?.52:U.sunlight,oe.color.lerp(new Ee(k?9418736:P.sun),k?1:.55)},g.relight(),h&&d.material.color.multiply(new Ee(k?11780828:b==="rain"?7702166:b==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:U.sunlight),ge&&qc(ce,L,ge);const ze=[];if(k){const oe=Math.max(9,Math.min(35,c*.86)),O=new la(16766639,oe*oe*3.42,oe*3.6,2);O.position.set(i*.72,n*1.45,-oe);const D=new la(9812976,oe*oe*1.9,oe*3.6,2);D.position.set(-oe*1.1,n*1.55,a*.91),C&&(O.position.set(i*.76+oe*.25,n*1.6,-oe*.8),D.position.set(-oe*.76,n*1.68,a+oe*.63),O.intensity*=1.58,D.intensity*=2.12),ze.push(O,D),G.add(O,D)}C&&(R.resetPaving=cc(e,o,b,k,ze)),(b==="rain"||b==="snow")&&G.add(Oc(ce)),(b==="rain"||b==="snow")&&G.add(Gc(ce)),G.traverse(oe=>{oe.userData.siteBackdrop=!0,oe.userData.__noGtao=!0}),e.add(G),y=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),x()}}}function Yc([e,t,s,o],i,a,l){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),r=(f(e,t)+f(o,s))/2,n=Math.min(8,Math.max(1,Math.round(r/7))),c=Math.max(1,Math.round((f(e,o)+f(t,s))/3)),u=8,d=(m,p,g,y,v)=>[m[0]+g*(p[0]-m[0]),m[1]+y,m[2]+g*(p[2]-m[2]),v,g*n,-3,m[6]],h=[];for(let m=0;m<n;m++){const p=(m+.5)/n,g=d(e,t,p,0,0),y=d(o,s,p,0,c);let v,x;for(let w=0;w<=u;w++){const M=(m+w/u)/n,z=i*(1-(2*w/u-1)**2),S=d(e,t,M,z,0),b=d(o,s,M,z,c);w&&(a(v,S,b,x),h.push([v,g,S],[x,b,y])),v=S,x=b}}l(h)}function Kc(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),l=e[i],f=l[0]-a[0],r=l[1]-a[1],n=Math.hypot(f,r);if(n<3)continue;const c=-r/n,u=f/n,d=(a[0]+l[0])/2,h=(a[1]+l[1])/2,m=p=>{p<s&&(s=p,o={a,b:l,i,x:d,z:h,nx:c,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,g,y,v,x]of t){if(Math.abs(d-p)>80+Math.abs(y)||Math.abs(h-g)>80+Math.abs(v))continue;const w=Math.min(1,Math.max(0,((d-p)*y+(h-g)*v)*x)),M=p+w*y-d,z=g+w*v-h,S=Math.hypot(M,z),b=(c*M+u*z)/S;S<70&&b>.45&&m(S+14*(1-b)-Math.min(20,n)*.28)}}return o}function $c(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[l,f]=i[a-1],r=i[a][0]-l,n=i[a][1]-f,c=r*r+n*n;if(c>.01&&s.push([l,f,r,n,1/c]),s.length>=1200)return s}}return s}const et=[255,255,255],Ln=[32,34,39],Ga=[102,46,145],Zc=[155,203,58],Wt=[11,66,130],Ut=[255,194,23],Jc=[0,109,86],Co=[203,39,47],Qc=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,et,Ga,1.05,[[0,.16,Ga],[.84,.16,Zc]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],et,1.02,[[0,.1,Wt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,et,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Jc],[.67,.26,Co]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Ln,Ut,1,[[.89,.11,Ut]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Ut,Wt,1.08,[[0,.15,Wt],[.85,.15,Wt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Co,et,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Ut,et,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Wt,et,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Ln,Ut,1,[[.86,.14,Ut]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],et,1,[[.88,.12,Co]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Ln,Ut,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Ln,et,1.08,[[.93,.07,Ut]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],et,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],et,1.12,[[0,.12,Ut]],"left"],["bank",/^신한은행/,[18,75,173],et,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],et,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],et,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,et,Wt,1,[[0,.085,Wt]],"center"]],Ha=e=>"rgb("+e.join(",")+")";function ef(e,t){for(const[s,o,i,a,l,f,r]of Qc){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const c=e.slice(n[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:n[0],branch:c,board:i,letter:a,height:l,stripes:f,layout:r}}}function tf(e,t,s,o){const{title:i,branch:a,board:l,letter:f,stripes:r,layout:n}=t,c=(p,g,y,v,x)=>{e.fillStyle=Ha(p),e.fillRect(g,y,v,x)};c(l,0,0,s,o);for(const[p,g,y]of r)c(y,0,o*p,s,o*g);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&c(et,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Ha(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function qa(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function nf({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:l=0,owner:f,shops:r,project:n},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of r){const{name:p,kind:g,floor:y=1}=m;if(!Number.isInteger(y)||y<1||y>a||typeof p!="string"||!p.trim())continue;h.has(y)||h.set(y,new Map);let v=1/0;if(n&&m.point?.every(Number.isFinite)){const[x,w]=n(m.point);v=(x-e[0])*o-(w-e[1])*s}h.get(y).set(p,{name:p,kind:g,along:v})}for(const[m,p]of h){const g=m>1,y=.86*u/p.size;let v=0;const x=[...p.values()];n&&x.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of x){const z=g?null:ef(w,M),S=g?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),b=l+(g?(m-.46)*d:Math.min(d-.19-S/2,.81*d)),k=.07+.86*(v+++.5)/p.size;c.push({profile:z,owner:f,name:w,kind:M,glass:g,nx:s,nz:o,y:b,h:S,w:y*.96,x:e[0]+(t[0]-e[0])*k+s*.065,z:e[1]+(t[1]-e[1])*k+o*.065})}}}function of(e,{profile:t,name:s,kind:o,glass:i,w:a,h:l},f,r,n,c){if(e.save(),e.translate(f,r),e.scale(n/a,c/l),t){tf(e,t,a,l),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*l?l:0;i||(e.fillStyle=qa(o),e.fillRect(0,0,a,l),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*l),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,l),e.font="bold "+.75*l+"px sans-serif",e.fillStyle=qa(o),e.fillText("약",u/2,l/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*l+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=l*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,l/2,d)),e.fillText(s,h,l/2,d),e.restore()}const _n=()=>{};function af(e,t){if(!globalThis.document||!t?.length)return _n;const s=[];for(const x of t)x.shops?.length&&nf(x,s);if(!s.length)return _n;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),l=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return _n;o.width=i*l,o.height=a*f;const r=o.getContext("2d");if(!r)return _n;r.textAlign="center",r.textBaseline="middle";const n=[],c=[],u=[];s.forEach((x,w)=>{const{x:M,y:z,z:S,nx:b,nz:k,w:C,h:U}=x,P=w%i*l+3,j=Math.floor(w/i)*f+3;of(r,x,P,j,l-6,f-6);for(const[R,W]of[[0,0],[1,0],[1,1],[0,1]]){const H=(R-.5)*C;n.push(M+k*H,z+(W-.5)*U,S-b*H),c.push((P+(e.scale.x<0?1-R:R)*(l-6))/o.width,1-(j+(1-W)*(f-6))/o.height)}const I=w*4;u.push(I,I+1,I+2,I,I+2,I+3)});const d=new yt;d.setAttribute("position",new He(n,3)),d.setAttribute("uv",new He(c,2)),d.setIndex(u);const h=new to(o);h.colorSpace=no,h.anisotropy=4;const m=new $o({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new ct(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function y(){if(g)return;let x=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),x),x+=6);w.needsUpdate=!0,d.setDrawRange(0,x),p.visible=x>0}y();function v(){g||(g=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return v.sync=y,v}function sf(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(r,n)=>Math.hypot(r[0]-n[0],r[1]-n[1]),i=e.map((r,n)=>o(r,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let r=0;r<4;r++){const[n,c]=e[r],u=e[(r+1)%4],d=e[(r+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-c)*(d[1]-c))>.08*i[r]*i[(r+3)%4])return null}const a=i[0]<i[1]?0:1,l=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(l,s*(t>=9?.3:.28),i[a]*f)}}function Xa(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-l)*(s-f)/(n-f)+l&&(o=!o)}return o}function rf({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,l=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),a=Math.min(a,M),l=Math.max(l,M);let f=0,r=0,n=0,c=0,u=0,d=0,h=0,m=0,p=0,g=0,y=0,v=0,x;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,S=a+(l-a)*M/8;if(!Xa(e,z,S)||t.some(j=>Xa(j,z,S)))continue;u++;const b=w>=3&&w<=5&&M>=3&&M<=5;b&&d++;const k=s(z,S);if(!k)continue;const[C,U,P]=k;if(!(Math.max(C,U,P)<38)){if(U>C*1.2&&U>P*1.2){b&&h++,m++,p+=C,g+=U,y+=P,v+=C*C+U*U+P*P,ArrayBuffer.isView(k)&&(x??=new Map,x.has(k.buffer)||x.set(k.buffer,new Set),x.get(k.buffer).add(k.byteOffset));continue}r+=C,n+=U,c+=P,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!x||[...x.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=y/m;if(v/m-w*w-M*M-z*z<=432)return new Ee().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Ee().setRGB(r/(255*f),n/(255*f),c/(255*f),"srgb")}function Ya(e){if(!e)return null;try{return lf(e)}catch{return null}}function lf({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(e.image,0,0,512,512);const f=l.getImageData(0,0,512,512).data;return a.width=a.height=0,(r,n)=>{const c=Math.floor((r-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function cf(e,t){let s;if(t){const o=Ya(t.near),i=Ya(t.far);(o||i)&&(s=(a,l)=>o?.(a,l)??i?.(a,l))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:l,end:f,original:r}=a.roof,n=s&&rf(l,s),c=n?r.clone().lerp(n,.87):r;for(let u=a.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function ff(e,t,s,o,i,a,l){const f=i-s,r=l-o;let[n,c]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-c,p=f*m-r*h;if(Math.abs(p)>1e-8){const g=((n-s)*m-(c-o)*h)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const y=((n-s)*r-(c-o)*f)/p;if(y>=0&&y<=1)return!0}}n=u,c=d}return!1}function Ka({mesh:e,parts:t},s,o,i,a,l){let f=!1,r=0;for(const d of t){const h=l||!s.some(([m,p])=>d.rings.some(g=>ff(g,d.H,m,p,o,i,a)));h&&r++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=r>0,!r)return!0;const n=e.geometry;if(r===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new un(h,1).setUsage(ii))}const c=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)c.array[u++]=h;return c.needsUpdate=!0,n.setDrawRange(0,u),!0}const $a=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function uf(e){const t=new Map,s=[];function o(i,a,l){const f=i,r=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),c=a==="raemian2021"?384:128;n.width=r?c:512,n.height=r?512:c;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),r&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new to(n);h.colorSpace=no,h.anisotropy=4;const m=new $o({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),$a.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,y=p.naturalWidth*g,v=p.naturalHeight*g;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-y/2,-v/2,y,v),r){const x=l?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>x,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=$a.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,l,f,r,n,c,u,d){if(!globalThis.document||!l)return;const h=Math.hypot(n,c);if(Jn(h)<6)return;const m=d?.mark,p=o(l,m,d?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,y=.5+(d?.stripe??.24)*.5,v=u*(d?.signHeight??.78),x=Math.min(h*(2-2*y-.09),g===4?2.3:m?7.6:9.6,(u-v-.55)*2/g);if(x<=0)return;const w=new ct(new ln(x,x*g),p);w.name="단지 외벽 · "+l,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*y-c*.07/h,v+(a.base||0),r+c*y+n*.07/h),w.rotation.y=-Math.atan2(c,n),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:l}of s)a.visible=l.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const df=900,Vn=.72,Za=12;function hf(e){const t=e.length,s=e.map(([f,r],n)=>{const[c,u]=e[(n+1)%t],d=Math.hypot(c-f,u-r);return{x:f,z:r,l:d,dx:(c-f)/d,dz:(u-r)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const r=s.at(f-1),n=s[f],c=1+r.dx*n.dx+r.dz*n.dz;if(c<.22)return null;const u=(r.dz+n.dz)/c,d=-(r.dx+n.dx)/c;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===r||h===n)continue;const m=n.x-h.x,p=n.z-h.z,g=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-g*h.dx,p-g*h.dz))}}const l=Math.min(.26,.41*o/i);return l>=.075?{edges:s,inner:a.map(([f,r],n)=>[s[n].x+l*f,s[n].z+l*r])}:null}function pf(e){const t=e.reduce((l,f)=>l+f.x,0)/e.length,s=e.reduce((l,f)=>l+f.z,0)/e.length;let o=null,i=-1/0;function a(l,f){let r=!1,n=1/0;for(const u of e){const d=l-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(r=!r)}const c=Math.min(n,6)-.06*Math.hypot(l-t,f-s);r&&n>4.16&&c>i+1e-6&&(i=c,o=[l,f])}a(t,s);for(const l of e)l.l>7&&a(l.x+l.dx*l.l/2+l.dz*4.6,l.z+l.dz*l.l/2-l.dx*4.6);return o}function mf({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:l,budget:f}){const r=e.length,n=2*r;if(r>36||n>f)return null;const c=hf(e);if(!c)return null;const{inner:u,edges:d}=c,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([b,k])=>{const C=b-e[0][0],U=k-e[0][1];return[b,t+Vn,k,(C*s+U*o)/4,(-C*o+U*s)/4,-1]},g=([b,k],C)=>[b,t+C,k];for(let b=0,k=r-1;b<r;k=b++)l(p(e[k]),p(e[b]),p(u[b]),p(u[k]),m),l(g(u[b],0),g(u[k],0),g(u[k],Vn),g(u[b],Vn),h);const y={rise:Vn,quads:n};if(t<24||f-n<Za)return y;const v=pf(d);if(!v)return y;const x=(b,k,C,U=!1)=>[v[0]+b*s-k*o,t+C,v[1]+b*o+k*s,b/3,k/3,U?-1:0],w=(b,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([U,P])=>x(U*(2.45+k),P*(1.65+k),b,C)),M=w(.035,0),z=w(1.93,0),S=w(2.12,.09);l(...w(.035,.29),h);for(let b=0,k=3;b<4;k=b++)l(M[k],M[b],z[b],z[k],i),l(z[k],z[b],S[b],S[k],h);l(...w(2.12,.09,!0),m);for(const b of[-1.68,1.68])l(x(-1.5,b,.93),x(-.1,b,.93),x(-.1,b,1.52),x(-1.5,b,1.52),h);return y.quads+=Za,y}const _s=new Set(["trunk","primary","secondary","tertiary"]),gf=new Set(["minor","residential","unclassified","service"]),vf=new Set(["minor","residential","unclassified"]),xf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),bf=new Set(["school","university","college","kindergarten","civic","government","public"]),yf=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,ro=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Bt=e=>!!e&&e!=="no"&&e!=="0",lo=e=>Bt(e.bridge)||Bt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function wf(e){const t=_s.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Bt(e.motorroad);return(t||gf.has(e.roadClass))&&!Bt(e.ramp)&&!Bt(e.motorroad)&&!lo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Ja(e){return!e?.roadClass||Bt(e.ramp)||Bt(e.motorroad)||lo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!_s.has(e.roadClass)&&!vf.has(e.roadClass)?!1:As(e).centerline}function Mf(e){return xf.has(e?.roadClass)&&!Bt(e.ramp)&&!Bt(e.motorroad)&&!lo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Sf(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||lo(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(ro))return;const o=s.map(t),[i,a]=o[0],[l,f]=o.at(-1),r=Math.hypot(l-i,f-a);if(!Number.isFinite(r)||r<2||r>74)return;const n=(l-i)/r,c=(f-a)/r;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*c;if(m<u-.06||Math.abs((d-i)*c-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:c,length:r,kind:e.kind,half:e.kind===3?2.5:1.7}}function Yo(e,t,s=wf){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(ro))continue;const a=i.points.map(t),l=i.width/2,f=zs(a,l+.45),r=[];let n=0;for(let c=1;c<a.length;c++){const[u,d]=a[c-1],[h,m]=a[c],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const g=(h-u)/p,y=(m-d)/p,v={x:u,z:d,dx:g,dz:y,len:p,start:n,r:l,line:i,edges:r,p:f[c-1],q:f[c]};r.push(v),o.push(v),n+=p}}return o}function kf(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,l=e.z-o.z,f=(l*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const r=(l*o.dx-a*o.dz)/i,n=r*Math.abs(i),c=(e.length-r)*Math.abs(i);if(Math.min(n,c)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:c)-.12),m=Math.min(d,(i>0?c:n)-.12);m-h<2||s.push({e:o,at:u,s:r,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function Vs(e,{e:t,at:s,lo:o,hi:i,skew:a},l,f,r){const n=Math.min(e.half,t.r*.88),c=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,g=-1/0;for(let y=0;y<u;y++){const v=o+y*d+h,x=o+(y+1)*d-h,w=s+(v+x)*a*.5,M=e.kind===1?(x-v)*a*.5:0;for(const[z,S]of c){const b=w+z,k=w+S,C=b-Math.abs(M),U=k+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,U),C<0||U>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const P of t.edges){if(P.start>=U)break;if(P.start+P.len<=C)continue;if(P.dx*t.dx+P.dz*t.dz<.955||m.length>=r)return;const j=(R,W)=>{const H=Math.min(1,Math.max(0,(R-P.start)/P.len)),G=(P.p?.[0]??P.dz)*(1-H)+(P.q?.[0]??P.dz)*H,L=(P.p?.[1]??-P.dx)*(1-H)+(P.q?.[1]??-P.dx)*H;return[P.x+P.dx*P.len*H+W*G,.132,P.z+P.dz*P.len*H+W*L]},I=[j(b+M,x),j(b-M,v),j(k-M,v),j(k+M,x)];if(![0,2].some(R=>I.every(W=>W[R]>(R===0?l:f)/2+.35)||I.every(W=>W[R]<-(R===0?l:f)/2-.35)))return;m.push(I)}}}return m.length?{pieces:m,start:p,end:g}:null}function Ao(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function Qa(e,t){if(!Array.isArray(e)||e.length<3||!e.every(ro))return null;let s=0,o=0;for(const i of e){const[a,l]=t(i);s+=a,o+=l}return[s/e.length,o/e.length]}function zf(e,t,s,o,i,a,l,f,r){const n=Yo(e,t,Ja);if(!n.length||l.length>=f)return;const c=Yo(e,t,Mf),u=new Map;for(const v of n)u.has(v.line)||u.set(v.line,{line:v.line,edges:v.edges,total:v.edges.at(-1).start+v.edges.at(-1).len});const d=[...u.values()];function h(v,x,w){if(l.length>=f||x<2.4||x>v.total-2.4)return!1;const M=i.get(v.line)||[];if(M.some(([Y,Z])=>x>Y-w&&x<Z+w))return!1;const z=v.edges.find(Y=>x>=Y.start&&x<=Y.start+Y.len);if(!z||z.r<2.75)return!1;const S=x-z.start,b=z.x+z.dx*S,k=z.z+z.dz*S;if(r.some(Y=>{const Z=Math.hypot(Y[0]-b,Y[1]-k),fe=Y.length>=4?Math.abs(Y[2]*z.dx+Y[3]*z.dz)>.7:!0;return Z<(fe?10.5:4.8)}))return!1;const C=-z.dz,U=z.dx,P=z.r+1.2,j=b-C*P,I=k-U*P,R=b+C*P,W=k+U*P;if(ea([j,I],[R,W],s/2+.45,o/2+.45))return!1;for(const Y of c){if(Y.line===v.line)continue;const Z=(Y.r+1.05)**2;if(Ao(Y,b,k)<Z||Ao(Y,b-C*(z.r*.7),k-U*(z.r*.7))<Z||Ao(Y,b+C*(z.r*.7),k+U*(z.r*.7))<Z)return!1}const H={x:j,z:I,dx:C,dz:U,length:P*2,kind:2,half:1.65},G=z.r-.42;if(G*2<2)return!1;const L={e:z,at:x,s:P,lo:-G,hi:G,skew:0},X=Vs(H,L,s,o,f-l.length);return!X||M.some(([Y,Z])=>Y<X.end+.1&&Z>X.start-.1)?!1:(M.push([X.start-.1,X.end+.1]),i.set(v.line,M),r.push([b,k,z.dx,z.dz]),a&&ms(a,H,L),l.push(...X.pieces),!0)}function m(v,x,w){let M=1/0,z=0;for(const S of v.edges){const b=Math.max(0,Math.min(S.len,(x-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*b-x)**2+(S.z+S.dz*b-w)**2;k<M&&(M=k,z=S.start+b)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const v of[...e.buildings||[],...e.extra||[]]){if(!bf.has(v?.building))continue;const x=Qa(v.points,t);x&&p.push(x)}for(const v of e.places||[])ro(v?.point)&&(v.kind==="civic"||yf.test(String(v.name||"")))&&p.push(t(v.point));p.sort((v,x)=>v[0]*v[0]+v[1]*v[1]-x[0]*x[0]-x[1]*x[1]);for(const[v,x]of p){if(l.length>=f)break;let w=null,M=null;for(const z of d){const S=m(z,v,x);S.dist<=48&&(!M||S.dist<M.dist)&&(w=z,M=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const g=[];for(const v of d)for(const x of v.edges)for(const w of c){if(w.line===v.line||!Ja(w.line))continue;const M=x.dx*w.dz-x.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const S=w.x-x.x,b=w.z-x.z,k=(S*w.dz-b*w.dx)/M,C=(S*x.dz-b*x.dx)/M;if(k<-w.r*.85||k>x.len+w.r*.85||C<-x.r*.85||C>w.len+x.r*.85)continue;const U=x.start+Math.max(0,Math.min(x.len,k)),P=x.x+x.dx*Math.max(0,Math.min(x.len,k)),j=x.z+x.dz*Math.max(0,Math.min(x.len,k));if(g.some(H=>H.chain===v&&Math.abs(H.at-U)<22))continue;const I=Math.abs(x.dx*w.dx+x.dz*w.dz),R=(w.r+x.r*I)/z+3.4,W=x.r>=4.25&&w.r>=3.75&&U>R+8&&v.total-U>R+8&&C>x.r+8&&w.len-C>x.r+8;g.push({chain:v,at:U,ix:P,iz:j,setback:R,fourWay:W,d2:P*P+j*j})}g.sort((v,x)=>v.d2-x.d2);for(const v of g){if(l.length>=f)break;const x=[v.at-v.setback,v.at+v.setback].map(M=>{const z=v.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),S=z?z.x+z.dx*(M-z.start):v.ix,b=z?z.z+z.dz*(M-z.start):v.iz;return{st:M,d2:S*S+b*b}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of x)if(h(v.chain,M,24)&&(w++,!v.fourWay||w>=2))break}const y=[];for(const v of e.buildings||[]){if(!v||v.industrial)continue;const x=Qa(v.points,t);x&&d.some(w=>m(w,x[0],x[1]).dist<=45)&&y.push(x)}if(y.length>=5){const v=new Uint8Array(y.length),x=[];for(let w=0;w<y.length;w++){if(v[w])continue;const M=[y[w]];v[w]=1;for(let z=w+1;z<y.length;z++)!v[z]&&Math.hypot(y[z][0]-y[w][0],y[z][1]-y[w][1])<=38&&(v[z]=1,M.push(y[z]));if(M.length>=5){const z=M.reduce((b,k)=>b+k[0],0)/M.length,S=M.reduce((b,k)=>b+k[1],0)/M.length;x.push([z,S])}}x.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of x){if(l.length>=f)break;let z=null,S=null;for(const b of d){const k=m(b,w,M);k.dist<=45&&(!S||k.dist<S.dist)&&(z=b,S=k)}if(z){for(const b of[0,-6,6,-12,12])if(h(z,S.station+b,38))break}}}}function Cf(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const l=globalThis.window?.__neoMemTier?176:416,f=[],r=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Yo(e,t);if(c.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=Sf(m,t);if(!p)continue;const g=p.x+p.dx*p.length,y=p.z+p.dz*p.length;if(ea([p.x,p.z],[g,y],s/2+.35,o/2+.35))continue;const v=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+y.toFixed(3)].sort().join("/");(d.get(v)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+y)/2,d.set(v,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=c.length)<0||f.length>=l)break;for(const p of kf(m,c)){const g=p.e.line,y=r.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const v=Vs(m,p,s,o,l-f.length);if(!v||y.some(([w,M])=>w<v.end+.1&&M>v.start-.1))continue;y.push([v.start-.1,v.end+.1]),r.set(g,y);const x=p.at-p.e.start;n.push([p.e.x+p.e.dx*x,p.e.z+p.e.dz*x,p.e.dx,p.e.dz]),a&&ms(a,m,p),f.push(...v.pieces)}}}}zf(e,t,s,o,r,a,f,l,n);for(const[c,u]of r)i.set(c,[...i.get(c)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const Af=new Ee(5398890),jf=new Ee(12502728),jo=new Ee(3752776),Tn=.12,on=.24,Nn=.31;function Uf(e,t,s,o,i,a=Af){const l=[];for(const[d,h]of e){const m=l.at(-1);if(!m){l.push({x:d,z:h,along:0});continue}const p=d-m.x,g=h-m.z,y=Math.hypot(p,g);y<.01||(m.n=[g/y,-p/y],l.push({x:d,z:h,along:m.along+y}))}if(l.length<2)return;const f=l.at(-1).along,r=Math.min(1.5,f/3),n=[],c=[],u=t+.45;for(let d=0;d<l.length;d++){const h=l[d],m=l[d-1]?.n||h.n,p=h.n||m,g=m[0]*p[0]+m[1]*p[1];h.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),h.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),c.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(c.reverse()),H:on});for(let d=1;d<l.length;d++){const h=l[d-1],m=l[d],p=m.along-h.along,g=(v,x,w,M=0,z=0)=>{const S=(v-h.along)/p,b=Math.max(0,Math.min(1,v/r,(f-v)/r));return[h.x+(m.x-h.x)*S+x*(h.nx+(m.nx-h.nx)*S),w===0?0:Tn+(w-Tn)*b,h.z+(m.z-h.z)*S+x*(h.nz+(m.nz-h.nz)*S),x,v,M,z]},y=v=>o(g(v,-u,Tn),g(v,u,Tn),g(v,u,0),g(v,-u,0),jo);d===1&&y(0),d===l.length-1&&y(f);for(const[v,x,w]of ks(s,h.along,p)){let M=h.along+v*p;const z=h.along+x*p;for(const S of[r,f-r,z])if(!(S<=M||S>z)){o(g(M,t,on,t,w),g(M,-t,on,t,w),g(S,-t,on,t,w),g(S,t,on,t,w),a);for(const b of[-1,1]){const k=(C,U,P,j,I)=>o(g(M,C*b,U),g(S,C*b,U),g(S,P*b,j),g(M,P*b,j),I);k(t,on,t+.12,Nn,jo),k(t+.12,Nn,u,Nn,jf),k(u,Nn,u,0,jo)}M=S}}}}const Pf=`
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
`;function Bf(){const e=new Ht({side:Yt}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Pf)},e}function Rf(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,l=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function r(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:g,agri:y,stone:v,residential:x,dropA:w,dropB:M,side:z,normalA:S,normalB:b,bands:k,backLimit:C}of e){let ie=function(O,D,Q,xe,T,pe){const le=_=>[[-Q,xe],[-Q,T],[Q,T],[Q,xe]].map(([E,K])=>{const q=ce(_,E,K);return q[6]=pe,q}),Ce=le(O),A=le(D);for(let _=0;_<4;_++){const E=(_+1)%4;r(Ce[_],Ce[E],A[E],A[_])}r(...Ce),r(...A.reverse())},oe=function(O){L?L!==2&&r(...O):(r(O[0],O[1],O[3],O[6]),f(O[1],O[2],O[3]),r(O[3],O[4],O[5],O[6]))};const[U,P]=t(d),[j,I]=t(h),R=Math.hypot(j-U,I-P),W=(j-U)/R,H=(I-P)/R,G=m*.5,L=p==="retaining"&&v?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],X=L===2?y?-(g??1.5):g??1.31:G,Y=O=>{if(!O)return[-H,W];const D=t(O);return[D[0]-n[0],D[1]-n[1]]},Z=Y(S),fe=Y(b),ce=(O,D,Q)=>{const xe=O/R,T=Z[0]*(1-xe)+fe[0]*xe,pe=Z[1]*(1-xe)+fe[1]*xe;return[U+W*O+T*D,Q,P+H*O+pe*D,O,L?Q:D*z,X,L]};if(L?l+=R:a+=R,p==="guardrail"){const O=Math.max(1,Math.ceil(R/5));for(let D=0;D<O;D++)ie(R*D/O,R*(D+1)/O,.065,.45,.77,7);for(let D=.2;D<R;D+=2.5)ie(Math.max(0,D-.065),Math.min(R,D+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const O=g??2,D=s?Math.min(1.65,Math.max(1.05,O*.45)):O,Q=s?-1.25:-.45,xe=Math.max(1,Math.ceil(R/4));for(let T=0;T<xe;T++){const pe=R*T/xe,le=R*(T+1)/xe;if(v){ie(pe,le,.24,Q,D,10);continue}ie(pe,le,.15,Q,D,8),ie(pe,le,.175,D,D+.08,9)}continue}if(p==="block"){const O=g??1.18;if(ie(0,R,.105,0,O,4),ie(0,R,.125,O,O+.06,6),O>=1.3&&R>=2.4){const D=Math.max(1,Math.round(R/3.2));for(let Q=0;Q<=D;Q++){const xe=.18+(R-.36)*Q/D;ie(xe-.16,xe+.16,.16,0,O+.12,5),ie(xe-.19,xe+.19,.19,O+.12,O+.18,6)}}continue}if(x){const O=p==="hedge",D=g!=null?g-.085:O?1.1:p==="wall"?1.44:1.03;if(ie(0,R,O?.23:.135,0,D,4),ie(0,R,O?.27:.175,D,D+.085,6),g==null&&R>=.5){const Q=Math.max(1,Math.round((R-.5)/4.2));for(let xe=0;xe<=Q;xe++){const T=.25+(R-.5)*xe/Q;if(xe&&R<1.05)break;ie(T-.206,T+.206,.206,0,D+.24,5),ie(T-.245,T+.245,.245,D+.24,D+.34,6)}}if(!O)continue}const Me=k?.length?Sr(k,R):null,ge=O=>{const D=p==="hedge",Q=p==="fence",xe=Math.min(1,w?O:1,M?R-O:1);if(!L){const A=Me?.depth(O)??0,_=C??G,E=Math.min(xe,1-A),K=.126+.144*E,q=[ce(O,(-G-.15)*z,.06),ce(O,(-G-.15)*z,K-.022),ce(O,(-G-.127)*z,K),ce(O,(-G-.025)*z,K),ce(O,-G*z,.126+.124*E),ce(O,_*z,.126+.124*xe),ce(O,_*z,.06)];if(A)for(const ee of q)ee[6]=-A;return q}const T=D?(x?1.49:.94)+.055*Math.sin((U+P+O)*1.7):g??1.31,pe=D?(x?.22:G)*(.81+.07*Math.sin(U+3*O+P)):G;if(Q)return[ce(O,0,0),ce(O,0,T)];const le=x?1.185:0,Ce=x?.2:G;return[ce(O,-Ce,le),ce(O,-pe,T),ce(O,pe,T),ce(O,Ce,le)]},re=[0];if(p==="hedge")for(let O=1.6;O<R-.25;O+=1.6)re.push(O);if(!L){const O=Math.min(1,R/2);w&&re.push(O),M&&R-O>re.at(-1)&&re.push(R-O)}if(Me){re.push(...Me.rows),re.sort((O,D)=>O-D);for(let O=re.length-1;O>0;O--)re[O]-re[O-1]<.001&&re.splice(O,1)}re.push(R);let ze=ge(0);S||oe(ze);for(const O of re.slice(1)){const D=ge(O);for(let Q=1;Q<D.length;Q++)r(ze[Q-1],ze[Q],D[Q],D[Q-1]);ze=D}b||oe(ze)}const c=new yt;c.setAttribute("position",new He(o,3)),c.setAttribute("edge",new He(i,4)),s?Qn(c,s):c.computeVertexNormals();const u=new ct(c,Bf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:l}),u.receiveShadow=!0,u}const Ft=.06,es={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Df={beach:Ft+.001,estate:Ft-.02,field:Ft-.002,grass:Ft,park:Ft+.002,wood:Ft+.004,water:Ft+.006};function eo([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[l,f]=s[a],[r,n]=s[i];f>t!=n>t&&e<l+(r-l)*(t-f)/(n-f)&&(o=!o)}return o}function sn([e,t],s,o,i=!0){for(let a=i?0:1,l=i?s.length-1:0;a<s.length;l=a++){const[f,r]=s[l],n=s[a][0]-f,c=s[a][1]-r,u=Math.max(0,Math.min(1,((e-f)*n+(t-r)*c)/(n*n+c*c||1)));if((e-f-n*u)**2+(t-r-c*u)**2<o*o)return!0}return!1}function Wn(e,{points:t,holes:s},o){return sn(e,t,o)||eo(e,t)&&!s?.some(i=>i?.length>=3&&eo(e,i)&&!sn(e,i,o))}function On(e,t,s,o,i,a){if(!s.length)return;const l=new yt;l.setAttribute("position",new He(s,3)),l.setAttribute("color",new He(o,3)),l.computeVertexNormals();const f=new Zo({vertexColors:!0,roughness:i,side:Yt}),r=new ct(l,f);r.name=t,r.userData.siteBackdrop=r.userData.__noGtao=!0,r.receiveShadow=!0,e.add(r)}function Ff(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>kt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return ao.union(...s.map(i=>i.map(a=>a.map(([l,f])=>[o(l),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Ts([e]){const t=e.map(o=>o[0]),s=e.map(o=>o[1]);return[Math.min(...t),Math.min(...s),Math.max(...t),Math.max(...s)]}function If(e,t){const[s,o,i,a]=Ts(e.rings),l=t.filter(({box:[f,r,n,c]})=>f<i&&r<a&&n>s&&c>o);if(!l.length)return[e];try{return ao.difference(e.rings,...l.map(f=>f.rings)).map(([f,...r])=>kt({points:f,holes:r},n=>n,8192)).filter(Boolean)}catch{return[e]}}function Ef(e,t,s,o){const{rings:i}=e;if(!so(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,l=o/2+.4;try{return ao.difference(i,[[[-a,-l],[a,-l],[a,l],[-a,l]]]).map(([r,...n])=>kt({points:r,holes:n},c=>c,2048)).filter(Boolean)}catch{return[]}}const It=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Lf(e,t,s=!1){const o=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=s&&e.kind==="wood"?6.5:9,l=a*.22,f=Math.max(...o),r=Math.max(...i),n=[];for(let c=Math.floor(Math.min(...o)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=r;u+=a){const d=Math.round(c*487+u),h=[c+It(d)*2*l-l,u+It(d+1)*2*l-l];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((c,u)=>It(c.seed+31)-It(u.seed+31));else if(e.kind==="estate"){for(const c of n)c.rank=Math.sqrt(c.d)+It(c.seed+15)*83;yield*n.sort((c,u)=>c.rank-u.rank)}else yield*n.sort((c,u)=>c.d-u.d)}function _f({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:l,level:f,continuous:r=!1}){const n=new dn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(D=>D?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return n;const u=D=>qt(D,s,o),d=[],h=[],m=[],p=[],g=[],y=[],v=[],x=[],w=[],M=[],z=[],S=[],b=[],k=s*Math.PI/180,C=Math.cos(k),U=Math.sin(k),P=[],j=(e.full?.land||e.land||[]).filter(D=>D.kind==="water"&&D.points?.length),I=Ff(e.land||[]).sort((D,Q)=>We(D,o,!0)-We(Q,o,!0)),R=(e.estates||[]).filter(D=>D.points.length<=512).sort((D,Q)=>We(D,o,!0)-We(Q,o,!0)).slice(0,20).map(D=>({...D,kind:"estate"})),W=(e.land||[]).filter(D=>D.kind==="field"&&D.points?.length).map(D=>kt(D,u,2048)).filter(Boolean).map(({rings:D})=>({rings:D,box:Ts(D)}));for(const D of[...I,...(e.land||[]).filter(Q=>Q.kind!=="park"),...R]){if(l&&D.kind==="beach"||!Object.hasOwn(es,D.kind)||!D.points?.length)continue;const Q=kt(D,u,2048);if(!Q)continue;const xe=D.kind==="water"&&D.ocean===!0;let T=Ef(Q,xe?"ocean":D.kind,i,a);if(xe&&v.push(D),r&&D.kind==="wood"&&e.coverGrid?.some(_=>D.points.every(([E,K])=>E>=_.west-.01&&E<=_.east+.01&&K>=_.south-.01&&K<=_.north+.01))){T.length&&P.push(D);continue}if(D.kind==="wood"&&W.length&&(T=T.flatMap(_=>If(_,W))),!T.length)continue;const pe=D.kind==="water",le=new Ee(es[D.kind]),Ce=Df[D.kind],A=D.kind==="field"?D.rowNormal??li(D.points):null;for(const{rings:_,faces:E}of T){const K=_.flat();for(const[q,ee,se]of E)for(const ue of[q,se,ee]){const[he,F]=K[ue];if(xe){g.push(he,Ce,F),y.push(o[0]-C*he-U*F,o[1]+U*he-C*F);continue}if(D.kind==="beach"){m.push(he,Ce,F),p.push(le.r,le.g,le.b);continue}if(pe&&D.channel){S.push(he,Ce,F),b.push(le.r,le.g,le.b);continue}if(!pe){const V=o[0]-C*he-U*F,ae=o[1]+U*he-C*F;h.push(V,ae,D.kind==="estate"?-1:A?2:D.kind==="wood"?1:0),d.push(A?V*A[0]+ae*A[1]:0)}(pe?M:x).push(he,Ce,F),(pe?z:w).push(le.r,le.g,le.b)}}(D.kind==="wood"||D.kind==="park"||D.kind==="estate")&&P.push(D)}for(const D of c)P.push(D);const H=()=>{On(n,"지도 녹지",x,w,.96);const D=n.getObjectByName("지도 녹지");return D&&D.geometry.setAttribute("cover",new He(h,3)),D&&D.geometry.setAttribute("rowPhase",new He(d,1)),Bs(n,D)};if(On(n,"지도 수면",M,z,.34),On(n,"지도 수로",S,b,.34),m.length){On(n,"지도 해변",m,p,1);const D=n.children.at(-1).material;D.onBeforeCompile=Q=>{Q.vertexShader=`varying vec2 sandPoint;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),Q.fragmentShader=`varying vec2 sandPoint;
`+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const D=new yt;D.setAttribute("position",new He(g,3)),D.setAttribute("uv",new He(y,2));const Q=new ct(D,Ri(n,v,l));Q.name="지도 바다 · 해안선",Q.userData.siteBackdrop=Q.userData.__noGtao=!0,n.add(Q)}if(!P.length)return H(),n;const G=new Set,L=No(),X=No(),Y=e.full||e,Z=t.map(D=>({points:[D.a,D.b],radius:D.width/2})),fe=(e.buildings||[]).filter(D=>D.residential&&D.sign&&D.height>=18),ce=[...Y.buildings||[],...e.extra||[]],ie=(Y.land||[]).filter(D=>D.points?.length),Me=[...new Set([...ie,...e.land||[]])].filter(D=>D.kind==="field"&&D.points?.length);let ge=0;const re=!!(r||c.length),ze=re?220:96;let oe=P.filter(D=>D.kind==="wood").length;for(const D of P){const Q=D.kind==="estate",xe=D.kind==="park",T=xe?48:Q?96:ze;let pe=T;if(D.kind==="wood"&&(pe=G.size+Math.ceil((T-G.size)/Math.max(1,oe)),oe--),!(G.size>=pe))for(const{p:le,seed:Ce}of Lf(D,o,re)){if(G.size>=pe)break;const A=xe?1.68+It(Ce+2)*1.2:Q?1.72+It(Ce+2)*1.28:1.8+It(Ce+2)*1.55;if(Q){if(ge>=48)break;if(!fe.some(K=>{const q=We(K,le,!0);return q>16&&q<361})||ie.some(K=>Wn(le,K,A)))continue}if(G.has(Ce)||!eo(le,D.points)||sn(le,D.points,A)||D.holes?.some(K=>eo(le,K)||sn(le,K,A))||Me.some(K=>Wn(le,K,A))||j.some(K=>Wn(le,K,A))||ce.some(K=>Wn(le,K,A))||Z.some(K=>sn(le,K.points,K.radius+(Q?A:.4),!1))||Y.roads?.some(K=>sn(le,K.points,A+(K.width||5)/2+.5,!1)))continue;const[_,E]=u(le);if(!(Math.abs(_)<i/2+A+1&&Math.abs(E)<a/2+A+1)){if(G.add(Ce),Q){ge++;const[K,q]=le,ee=(se,ue)=>{const he=K+ue*A*Math.cos(se),F=q+ue*A*Math.sin(se),[V,ae]=u([he,F]);x.push(V,Ft-.008,ae),w.push(.14,.21,.075),h.push(he,F,-2-ue),d.push(0)};for(let se=0;se<10;se++)ee(0,0),ee((se+1)*Math.PI/5,1),ee(se*Math.PI/5,1)}Wo(xe||r&&!Q?L:X,_,E,A,Ce,s*Math.PI/180,D.kind==="wood",f?.(_,E)??0)}}}const O=H();return Oo(n,"공원 조경 · 위치 추정",L,O),Oo(n,"수림 표현 · 위치 추정",X,O),n}const Vf=.076;function Tf(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const l=e[i][0]-e[a][0],f=e[i][1]-e[a][1],r=Math.hypot(l,f);if(r>t){t=r;const n=l<0||l===0&&f<0?-1:1;s=l*n/r,o=f*n/r}}return[s,o]}function Ko(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,l]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,l),i=Math.max(i,l);return[t,s,o,i]}function Nf(e,t,s,o,i){const{rings:a}=e,[l,f,r,n]=Ko(a[0]),c=[];if(t>0&&s>0&&so(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;c.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=l||u.l>=r||u.t<=f||u.b>=n||c.push(u.rings);for(const u of i)u.r<=l||u.l>=r||u.t<=f||u.b>=n||c.push(u.rings);if(!c.length)return[e];try{return ao.difference(a,...c).map(([d,...h])=>kt({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Wf=`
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
`;function Of(){const e={value:0},t={value:0},s={value:0},o=new Zo({color:4671820,roughness:.95,side:Yt});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
    `)},o}function Gf({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(y=>Array.isArray(y?.points)&&y.points.length>=3);if(!a.length)return null;const l=[...e.buildings||[],...e.extra||[]],f=[];for(const y of l){if(!y?.points?.length||y.size)continue;const v=kt(y,t,512);if(!v)continue;const[x,w,M,z]=Ko(v.rings[0]);f.push({rings:v.rings,l:x-.2,b:w-.2,r:M+.2,t:z+.2})}const r=[],n=[],c=[];let u=0,d=0;const h=new Set;for(const y of a.slice(0,64)){const v=kt(y,t,2048);if(!v)continue;const x=v.rings[0],w=Math.abs(Lt(x))/2;if(w<28)continue;const[M,z,S,b]=Ko(x),k=[Math.round((M+S)*2),Math.round((z+b)*2),Math.round(w/4)].join(":");if(h.has(k))continue;h.add(k);let[C,U]=Tf(x),P=-U,j=C,I=1/0,R=-1/0,W=1/0,H=-1/0;for(const[re,ze]of x){const oe=re*C+ze*U,O=re*P+ze*j;I=Math.min(I,oe),R=Math.max(R,oe),W=Math.min(W,O),H=Math.max(H,O)}if(H-W>R-I){[C,U,P,j]=[P,j,-C,-U],I=1/0,R=-1/0,W=1/0,H=-1/0;for(const[re,ze]of x){const oe=re*C+ze*U,O=re*P+ze*j;I=Math.min(I,oe),R=Math.max(R,oe),W=Math.min(W,O),H=Math.max(H,O)}}const G=R-I,L=H-W,X=(I+R)*.5,Y=(W+H)*.5,Z=Math.max(0,G*.5-1.05),fe=Math.max(0,L*.5-1.05),ce=L>=13.5&&G>=5.5?2:L>=6.2&&G>=5?1:0,ie=ce===2?fe:ce===1?-fe:0,ge=Nf(v,s,o,f,c).filter(re=>Math.abs(Lt(re.rings[0]))/2>=18);if(ge.length){c.push({rings:v.rings,l:M,b:z,r:S,t:b}),u++;for(const re of ge)d+=Math.abs(Lt(re.rings[0]))/2;for(const re of ge){const ze=re.rings.flat();for(const[oe,O,D]of re.faces)for(const Q of[oe,D,O]){const[xe,T]=ze[Q],pe=xe*C+T*U-X,le=xe*P+T*j-Y;r.push(xe,Vf,T),n.push(pe,le,Z,ie)}}}}if(!r.length)return null;const m=new yt;m.setAttribute("position",new He(r,3)),m.setAttribute("parking",new He(n,4)),i?Qn(m,i):m.computeVertexNormals();const p=Of(),g=new ct(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),g.receiveShadow=!0,g}function Hf({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:l=!1,wake:f}){const r=Yl({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:l}),n=new dn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),d=Math.sin(c),h=A=>qt(A,t,s),m=Il(),p=[],g=uf(f);let y=!1,v=!1;const x=[];function w(){if(g.show(y),v)for(const A of x)A.visible=!1}const M=r?.connected?Di(e,a):null,{visual:z,junctions:S}=To(e),b=new Map,k=Cf(z,h,o,i,S,b),C=Ss(z,h,o,i,s,b,a),U=_f({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:M,level:r,continuous:!!r?.connected});if(n.add(U),r)for(const A of U.children)(A.name==="지도 녹지"||A.name==="지도 해변"||A.name==="지도 수로")&&Qn(A.geometry,r);const P=Gf({data:z,project:h,w:o,d:i,level:r});P&&n.add(P);const j=new Map,I=[],R=new Map;function W(A){return j.has(A)||j.set(A,{pos:[],rgb:[],attr:[]}),j.get(A)}function H(A,_,E,K,q){for(const ee of[_,E,K])A.pos.push(ee[0],ee[1],ee[2]),A.attr.push(ee[3]||0,ee[4]||0,ee[5]||0,ee[6]||0);for(let ee=0;ee<3;ee++)A.rgb.push(q.r,q.g,q.b)}function G(A,_,E,K,q,ee){H(A,_,E,K,ee),H(A,K,q,_,ee)}let L=df,X=0,Y=0,Z=0,fe=0,ce=0;const ie=e.extra?[...e.buildings,...e.extra]:e.buildings,Me=ys(e),ge=ci(ie,e.shops),re=$c(e.roads||[],h),ze=[],oe=r?.connected?e.distantBuildings:null;let O=0;for(let A=0;A<ie.length+(oe?.length||0);A++){const _=A>=ie.length,E=_?oe[A-ie.length]:ie[A],K=kt(E,h);if(!K)continue;const{rings:q,faces:ee}=K;if(so(q[0],o,i,q.slice(1))&&(_||E.size||!zi(q,o,i))){!_&&!E.size&&Z++;continue}const se=q[0].reduce(([Re,Fe],[Te,Ne])=>[Re+Te,Fe+Ne],[0,0]),ue=ge.get(E),he=ue?.length&&!E.residential&&!E.industrial,F=E.estimated&&!E.explicitHeight&&!E.registryHeight&&E.floors&&E.height===E.floors*3,V=E.building==="house"?2.8:E.building==="greenhouse"?3.1:E.building==="barn"?3.8:E.building==="religious"?4.2:E.building==="school"?3.6:he||E.building==="retail"?3.5:3,N=E.industrial&&E.floors===1&&E.estimated&&!E.registryHeight&&!E.explicitHeight?Math.max(6,E.height):F?V*E.floors:Math.min(_?650:400,Math.max(2,Number(E.height)||7)),ne=W(_?"skyline":Math.round(Math.atan2(se[0],se[1])*12/Math.PI));let te=r?r(se[0]/q[0].length,se[1]/q[0].length):0;const J={mesh:{visible:!0},start:ne.pos.length/3,rings:q,H:N+te,base:te};(ne.parts??=[]).push(J),_||R.set(E,J);const Se=q[0],be=Se.reduce((Re,Fe,Te)=>{const Ne=Se[(Te+1)%Se.length];return Math.max(Re,Math.hypot(Fe[0]-Ne[0],Fe[1]-Ne[1]))},0),ke=Math.abs(Lt(q[0]))/2,me=!!(e?.industrialZones?.length&&E.points?.length&&e.industrialZones.some(Re=>We(Re,E.points[0],!0)===0)),{kind:je,seed:Pe,pitch:we,levels:Ae,ux:Ue,uy:qe,shell:Xe,roof:ft,accent:ut,design:it,hall:Ge}=Rl(E.points,N,E);J.use=he?De.shop:jr(E,N,{kind:je,levels:Ae,hall:Ge,district:Me,area:ke,span:be,inIndustrialZone:me});const hn=!!it||!!E.levels||!!E.sign&&E.residential===!0&&N>=18,{shell:co,roof:pn}=Pl(J.use,Pe,Xe,ft,hn),Kt=_?null:Kc(q[0],re);ue&&Kt&&!E.industrial&&!E.residential&&ze.push({...Kt,project:h,base:te,height:N-.23,levels:Ae,shops:ue,owner:J});const $=new Ee(co),de=new Ee(pn),ve=$.clone().multiplyScalar(.68),Ve=q.flat(),Le=je===4||J.use===De.factory||J.use===De.warehouse||J.use===De.barn,_e=-Ue*u+qe*d,Be=-Ue*d-qe*u,tt=Re=>{const[Fe,Te]=Ve[Re],Ne=Fe-Ve[0][0],nt=Te-Ve[0][1];return[Fe,N,Te,(Ne*_e+nt*Be)/(Le?.72:3.6),(-Ne*Be+nt*_e)/5,Le?-2:-1,Pe]},mn=E.estimated!==!1,gn=[De.house,De.factory,De.warehouse,De.religious,De.greenhouse,De.barn].includes(J.use),ot=E.roof!=="flat"&&(E.industrial||E.building||r?.connected&&(Ge>0||gn))&&!_&&!E.size&&!E.registryHeight&&!E.explicitHeight&&mn&&q.length===1&&(Ae<=2||J.use===De.religious&&Ae<=3)&&sf(Ve,J.use,N),oa=ot&&J.use===De.greenhouse&&Ae===1&&!E.roof;if(oa){if(r){const Fe=(Te,Ne)=>-r(Te,Ne);Fe.connected=r.connected;for(let Te=0;Te<Ve.length;Te++)te=Math.max(te,-Ra(Fe,...Ve.at(Te-1),...Ve[Te]));J.base=te,J.H=te+N}const Re=[0,1,2,3].map(Fe=>tt((Fe+ot.i)%4));Yc(Re,ot.rise,(...Fe)=>G(ne,...Fe,de),Fe=>{J.H+=ot.rise,J.roof={block:E,end:ne.pos.length/3,original:de};for(const Te of Fe)H(ne,...Te.map(Ne=>Ne.slice(0,3)),$)})}else if(ot){const[Re,Fe,Te,Ne]=[0,1,2,3].map(Ye=>tt((Ye+ot.i)%4)),nt=(Ye,Dt)=>Ye.map(($t,dt)=>dt===1?N+ot.rise:($t+Dt[dt])/2),$e=nt(Re,Fe),Ze=nt(Te,Ne);G(ne,Re,$e,Ze,Ne,de),G(ne,$e,Fe,Te,Ze,de),J.H+=ot.rise,J.roof={block:E,end:ne.pos.length/3,original:de};const Ie=Ye=>Ye.slice(0,3);H(ne,Ie(Re),Ie(Fe),Ie($e),$),H(ne,Ie(Te),Ie(Ne),Ie(Ze),$)}else{for(const[Re,Fe,Te]of ee)H(ne,tt(Re),tt(Te),tt(Fe),de);!_&&!E.size&&(J.roof={block:E,end:ne.pos.length/3,original:de})}const Pn=!_&&E.residential&&N>=18&&q.length===1&&L>0&&mf({ring:q[0],H:N,U:_e,V:Be,shell:$,roof:de,quad:(...Re)=>G(ne,...Re),budget:L});if(Pn&&(L-=Pn.quads),!_)for(const Re of q)p.push({pts:Re,H:N,owner:J});const Ns=!_&&E.sign?ml(q[0],_e,Be):null;for(const Re of q)for(let Fe=0,Te=Re.length-1;Fe<Re.length;Te=Fe++){const[Ne,nt]=Re[Te],[$e,Ze]=[Re[Fe][0]-Ne,Re[Fe][1]-nt],Ie=Math.hypot($e,Ze);if(Ie<1e-6)continue;const Ye=Re===q[0]&&Fe===Kt?.i,Dt=J.use===De.factory||J.use===De.warehouse||J.use===De.barn,$t=re.length||!Ge?Ye:Re===q[0]&&$e*_e+Ze*Be<-.8*Ge,dt=(E.industrial===!0||["factory","warehouse","barn"].includes(E.building)||(me||Me==="industrial")&&!E.residential&&Ie>=9)&&!E.holes?.length,zt=(N-.23)/Math.max(1,Ae),ht=Dt&&$t&&!_&&Ie>=6&&N>=3&&(Ae===1&&Ge>0||dt&&Ae<=2&&zt>=2.7),wt=Dt?4.6:J.use===De.greenhouse?3.2:J.use===De.shop?3.3:J.use===De.religious?3.8:3.55,Vt=_?Math.max(1,Math.round(Ie/we)):ht?Math.max(Ie>=6?3:1,2*Math.floor(Ie/wt/2)+1):J.use===De.house?Ye?Math.min(4,Math.max(1,Math.round(Ie/4.2))):Math.max(1,Math.min(2,Math.floor(Ie/6.5))):Math.max(1,Math.round(Ie/(Ye?wt:wt*1.4))),Tt=ht?6+Math.min(.86,4.2/zt):je+.1+.8*((Pe+(Fe+1)*.61803398875)%1),Nt=(at,pt,Zt)=>[Ne+at*$e,pt,nt+at*Ze,at*Vt-(ht||Ye&&J.use===De.shop?Math.floor(Vt/2):0),pt*Ae/(_?N:N-.23),Zt,Pe],Ct=(at,pt,Zt,vn)=>G(ne,Nt(0,at,vn),Nt(1,at,vn),Nt(1,pt,vn),Nt(0,pt,vn),Zt);if(!_&&(E.levels||E.sign&&N>=18)&&Re===q[0]){const at=new Ee(ut??7049602),pt=new Ee(10197902),Zt=Jn(Ie);if(Zt<16&&(!E.housingFloors||Math.abs($e*_e+Ze*Be)<Ie*.4)){if(Ct(0,3,pt,0),Ct(3,N-.23,$,0),Ns?.has(Fe)){const Qe=n.children.length;g.add(n,J,E.sign,Ne,nt,$e,Ze,N,it),n.children.length>Qe&&x.push(n.children[Qe])}const Mt=(Qe,gt)=>[Ne+Qe*$e-Ze*.04/Ie,gt,nt+Qe*Ze+$e*.04/Ie],Je=it?.stripe??.24,mt=N*(it?.rise??1)-.23,At=(Qe,gt,xn,St,Jt)=>G(ne,Mt(Qe,xn),Mt(gt,xn),Mt(gt,St),Mt(Qe,St),Jt);At(.025,Je,3,mt,at),it&&(At(Je+.01,Je+.027,3,N-.23,ve),At(.86,.98,3,Math.min(.39*N,15),at),.13*N>3&&At(Je+.027,.86,3,Math.min(.13*N,5.5),pt))}else if(Zt<6)Ct(0,N-.23,$,Ie>=2.1?Tt:0);else{const Mt=Math.max(1,Math.round((Ie+1e-9)/12)),Je=(mt,At,Qe,gt)=>[Ne+mt*$e-Qe*Ze/Ie,At,nt+mt*Ze+Qe*$e/Ie,mt*Mt*3,At*Ae/(N-.23),gt,Pe];for(let mt=0;mt<Mt;mt++){const At=mt/Mt,Qe=(mt+1/3)/Mt,gt=(mt+1)/Mt,xn=(St,Jt,aa,sa,Ws,Bn)=>G(ne,Je(St,aa,Jt,Bn),Je(sa,aa,Jt,Bn),Je(sa,N-.23,Jt,Bn),Je(St,N-.23,Jt,Bn),Ws);xn(At,0,0,Qe,at,Tt),xn(Qe,.57,0,gt,$,Tt);for(const St of[Qe,gt])G(ne,Je(St,0,0,0),Je(St,0,.57,0),Je(St,N-.23,.57,0),Je(St,N-.23,0,0),ve);G(ne,Je(Qe,N-.23,0,0),Je(gt,N-.23,0,0),Je(gt,N-.23,.57,0),Je(Qe,N-.23,.57,0),de)}}}else{const at=E.residential&&N>=18&&Jn(Ie)<=16&&Math.abs($e*_e+Ze*Be)<.2*Ie,pt=!_&&!at&&Ie>2&&N>=2.6&&N<3.5&&J.use!==De.other&&(!Ge||J.use===De.house||J.use===De.shop||J.use===De.greenhouse||J.use===De.barn);pt&&(J.low??=[]).push(ne.pos.length/3),(Ye||ht)&&(J.front??=[]).push(ne.pos.length/3),Ct(0,_?N:N-.23,$,!at&&Ie>2&&(N>=3.5||(Ge>0||pt)&&!_)?Tt:0)}_||(Pn?Ct(N-.23,N+Pn.rise,$,0):Ct(N-.23,N,ve,0))}if(r){for(let Re=J.start*3+1;Re<ne.pos.length;Re+=3)ne.pos[Re]+=te;for(const Re of q)for(let Fe=0;Fe<Re.length;Fe++){const[Te,Ne]=Re.at(Fe-1),[nt,$e]=Re[Fe],Ze=Math.ceil(Math.hypot(nt-Te,$e-Ne)/(_?16:6));let Ie=Te,Ye=Ne;for(let Dt=1;Dt<=Ze;Dt++){const $t=Dt/Ze,dt=Te+(nt-Te)*$t,zt=Ne+($e-Ne)*$t,ht=Ra(r,Ie,Ye,dt,zt)-.2;if(ht<te-.2){const wt=oa?Math.max(ht,te-.32):ht;if(G(ne,[Ie,wt,Ye],[dt,wt,zt],[dt,te,zt],[Ie,te,Ye],ve),wt>ht){const Vt=(Tt,Nt,Ct)=>[Tt,Nt,Ct,Math.hypot(Tt-Te,Ct-Ne),wt-Nt,0,-1];G(ne,Vt(Ie,ht,Ye),Vt(dt,ht,zt),Vt(dt,wt,zt),Vt(Ie,wt,Ye),ve)}}Ie=dt,Ye=zt}}}J.end=ne.pos.length/3,_?O++:E.size?Y++:X++}const D=W("roads");for(const A of e.roads){const _=pa(A);let E;for(const K of A.points){const q=h(K);if(E&&ea(E,q,o/2+_,i/2+_)){A.bridge===!0?ce++:fe++;break}E=q}}for(const A of z.roads){const{paving:_,curb:E,margin:K}=m.startRoad(A,D.pos.length/3),q=A.points.map(h),ee=pa(A);if(A.bridge===!0){Uf(q,ee,S.get(A),(...he)=>G(D,...he),p,_);continue}const se=zs(q,ee+K);let ue=0;for(let he=1;he<q.length;he++){const[F,V]=q[he-1],[ae,N]=q[he],ne=ae-F,te=N-V,J=Math.hypot(ne,te);if(J<.01)continue;const Se=(ke,me,je,Pe=0,we=0)=>{const Ae=se[he-1],Ue=se[he],qe=te/J,Xe=-ne/J;return[F+ne*ke+me*((Ae?.[0]??qe)*(1-ke)+(Ue?.[0]??qe)*ke),je,V+te*ke+me*((Ae?.[1]??Xe)*(1-ke)+(Ue?.[1]??Xe)*ke),me,ue+J*ke,Pe,we]},be=A.roadClass==="path"?.106:.12;for(const[ke,me,je]of[[ee+K,.087,E],[ee,be,_]]){const Pe=ke===ee?ee:0;for(const[we,Ae,Ue]of Pe?ks(S.get(A),ue,J):[[0,1,0]])G(D,Se(we,ke,me,Pe,Ue),Se(we,-ke,me,Pe,Ue),Se(Ae,-ke,me,Pe,Ue),Se(Ae,ke,me,Pe,Ue),je);for(const we of he===1?[0,1]:[1]){if(se[he-1+we])continue;const Ae=Ue=>[F+ne*we+ke*Math.cos(Ue*Math.PI/6),me-.009,V+te*we+ke*Math.sin(Ue*Math.PI/6)];for(let Ue=0;Ue<12;Ue++)H(D,Se(we,0,me-.009),Ae(Ue),Ae(Ue+1),je)}}ue+=J}}for(const{line:A,tris:_}of $r(z.roads,h)){const{paving:E}=m.startRoad({...A,lanes:1,width:3},D.pos.length/3);for(const[K,q,ee]of _)H(D,K,q,ee,E)}if(k.length){m.startRoad({surface:"asphalt"},D.pos.length/3);const A=new Ee(15329503);for(const[_,E,K,q]of k)G(D,_,E,K,q,A)}for(const[A,_]of j){if(!_.pos.length)continue;const E=new yt;if(E.setAttribute("position",new He(_.pos,3)),E.setAttribute("color",new He(_.rgb,3)),E.computeVertexNormals(),E.setAttribute("street",new He(_.attr,4)),A!=="roads"){const q=new Uint8Array(_.pos.length/3);for(const ee of _.parts){q.fill(ee.use,ee.start,ee.end);for(const se of ee.low||[])q.fill(ee.use+20,se,se+6);for(const se of ee.front||[])q.fill(q[se]+40,se,se+6)}E.setAttribute("facadeUse",new ts(q,1))}A==="roads"&&(m.bindRoads(E),r&&Qn(E,r));const K=new ct(E,A==="roads"?m.road:m.wall);K.userData.siteBackdrop=!0,K.userData.__noGtao=!0,K.receiveShadow=!0,n.add(K),_.mesh=K,A==="skyline"&&(K.name="원경 건물"),A!=="roads"&&I.push({mesh:K,parts:_.parts,far:A==="skyline",outside:!1})}const Q=Rf(C,h,r);Q&&n.add(Q);const xe=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],T=bt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let pe;const le=Us(p,U.userData.treeShadows);if(le&&r){const A=le.mesh.geometry;le.mesh.geometry=na(A,r,!0),A.dispose()}le&&n.add(le.mesh);const Ce=af(n,ze);return{group:n,shore:M,count:X,distantCount:O,illustrated:Y,omitted:Z,cutRoads:fe,cutBridges:ce,walls:p,level:r,setAerial(A,_){cf(I,A?_:null),m.setAerial(A),v=A===!0,w()},baseAt:(A,_,E)=>R.get(A)?.base??r?.(_,E)??0,displayed:A=>!!R.get(A)?.mesh?.visible,lighting(A){U.userData.applyWater?.(A),U.userData.applySeason?.(A),P?.material.userData.apply?.(A),Q?.material.userData.weather(A.weather),m.apply(A),y=A.night;const _=A.sun;le?.paint(A.weather,A.night,_?.dir?{dir:[-_.dir[0],_.dir[1],_.dir[2]]}:_,A.season)},update(A,_=!1){const E=o/2-A.position.x,K=A.position.z-i/2,q=A.position.y;if(!pe||pe.x!==E||pe.z!==K||pe.h!==q||pe.walking!==_){pe={x:E,h:q,z:K,walking:_};let ee=!1;for(const se of I)if(se.far){const ue=Math.max(Math.hypot(E,K),Math.hypot(o,i)/2)>=T;(ue||se.outside)&&Ka(se,xe,E,q,K,_),se.outside=ue}else Ka(se,xe,E,q,K,_)&&(ee=!0);ee&&(Ce.sync?.(),le?.refresh())}w()},dispose(){n.removeFromParent(),le?.dispose(),U.removeFromParent();for(const A of U.children)A.geometry.dispose(),A.material.dispose();Ce();for(const A of n.children)A.geometry.dispose();P?.material.dispose(),Q?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function qf(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,l)=>a!==o.dir[l]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function au(e,t,s,o){const{scene:i,camera:a,w:l,d:f}=e;let r,n,c,u,d,h;const m=i.children.find(j=>j.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=i.children.filter(j=>j.userData.yardStripe),y=new Set,v={value:null},x=[-.55,.64,.53],w=p?Lc(e,m,o):null;let M=null,z=null;function S(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(l/2-a.position.x,a.position.z-f/2)}function b(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(b(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),r?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const j of y)j.visible=!0;y.clear()}}function C(){if(c){if(n){n.group.visible=!0;for(const I of g)I.visible&&(y.add(I),I.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(c);const j=new Map;for(const{pts:I,owner:R}of n.walls||[])j.has(R)||j.set(R,[]),j.get(R).push(I.map(([W,H])=>[l/2-W,f/2+H]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),r.apply({...c,mapped:!!n}),v.value=c.sun?.dir||x,n?.level&&!h&&(h=$l(i,n.level,{...c,w:l,d:f,groundSun:v,grain:r.grain,shore:n.shore})),h){const j=n.level,I=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:l/2,cz:f/2,radius:I,height(R,W){const H=l/2-R,G=W-f/2,L=I/Math.max(I,Math.hypot(H,G));return j(H*L,G*L)}}}d.apply(c),h?w?.show(c,n,j=>{const I={...c,sun:j};t.siteSun=j?.alt>0?j:null,s(t.siteSun?"현장":"기본"),n.lighting(I),r.relight(),v.value=j?.dir||x}):w?.dispose(),o()}}function U(j,I=!1){if(I&&qf(c,j)||!j&&!c)return;if(k(),(!j?.data||c?.data!==j.data||c?.terrain!==j.terrain||c?.bearing!==j.bearing||c?.offset!==j.offset)&&(n?.dispose(),n=null),(!u||!j||c?.terrain!==j.terrain||c?.offset!==j.offset||c?.bearing!==j.bearing||c?.data!==j.data||c?.season!==j.season||c?.weather!==j.weather||c?.night!==j.night)&&(u?.dispose(),u=null),c=t.siteContext=j,!c){w?.dispose(),s("기본");return}try{r??=Xc(e),d??=Ci(e),j.data&&!n&&(n=Hf({...j,w:l,d:f,connected:p,wake:o}),i.add(n.group)),j.terrain&&!u&&(u=Fi({...j,w:l,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(W){throw k(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,c=t.siteContext=null,s("기본"),W}}function P(){k(),w?.dispose(),u?.dispose(),u=null,r?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,r=null,c=null}return t.siteContext&&U(t.siteContext),{beforeFrame(j){return z=j,o(),()=>{z===j&&(z=null)}},apply:U,suspend:k,resume:C,dispose:P,active:()=>!!c,clearOrbit(){const j=S();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,I)=>!!n?.group.visible&&Ji(e,t,j,I,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!c))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const I=M&&a.near===M.near?M.base:a.near,R=a.position.y-(S()?.ground??0),W=Math.max(I,Math.min(12,R/32));W!==a.near&&(a.near=W,a.updateProjectionMatrix(),M={base:I,near:W})}else b();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Li(e.renderer.domElement,a,c.bearing),Zi(e,c,n,t.fp?.on||t.fp?.trans),!!r.update()||!!j}}}const Gn=(e,t,s)=>Math.max(t,Math.min(s,e));function Xf({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const l=S=>qt(S,t,s),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const b=Ai(S,l);if(!b||so(b[0],o,i,b.slice(1)))continue;const k=Math.sqrt(We(S,s,!0)),C=Gn(S.height||5,2,400);let U=0,P=0;for(const j of b[0])U+=j[0],P+=j[1];f.push({distance:k,height:C,angle:Math.atan2(U,P)})}f.sort((S,b)=>S.distance-b.distance);const r=e.roads.map(S=>Math.sqrt(We(S,s,!1))).sort((S,b)=>S-b),n=Math.max(o,i),c=f.slice(0,4),u=Math.max(0,...c.map(S=>S.height)),d=c[0]?.distance||0,h=r.length?Math.min(r[0]+9,c.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let S=0;S<12;S++){const b=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of c){const U=Math.cos(b-C.angle);k+=(U>.65?-3:-U)/(1+C.distance/50)}k>g&&(g=k,p=b)}const y=oo({data:e,bearing:t,offset:s},o,i).filter(S=>S.kind!=="road"&&S.distance<100),v=y.filter((S,b)=>y.findIndex(k=>k.name===S.name)===b).slice(0,3);let x=m;if(v.length){let S=0,b=0;for(const k of v){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,b+=C*k.z/k.distance,x=Math.max(x,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,b)>.45&&(p=Math.atan2(-S,-b))}const w=v.length&&e.extra?.length?1.06:Gn(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(x*2/Gn(a,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/Gn(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function su(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:l,span:f,vx9:r,vy9:n}=Xf(e,t,s,o.aspect),c={rx:a,ry:-l,zoom:.88,dk9:1,vx9:r,vy9:n};if(!i(c))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/d)})}export{ou as Controls,su as moveOverview,au as siteView};
