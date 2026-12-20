const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-BgVb8PEj.js","./vendor-three-CKwYLB-a.js"])))=>i.map(i=>d[i]);
import{d as be,bT as Lt,j as R,cD as Ao,cG as Ws,e as Os,r as Gs,_ as Hs}from"./index-DDF-QLdg.js";import{V as Qe,I as jo,D as an,y as Tt,L as Ct,B as mt,F as Ge,ay as _t,x as Nt,M as lt,f as De,az as Qa,m as Zn,t as Yo,r as nn,s as Ko,R as Mn,aA as es,ah as sn,b as Bt,J as rn,X as Uo,aw as qs,ao as Qt,ap as $o,O as Xs,o as Ys,aB as lo,aC as co,aD as Ks,W as ts,w as aa,k as $s,aE as Zs,S as kn,a9 as ns,n as Jn,ar as sa,aF as Js,aG as ia,C as Qs,aH as ei,T as ti,a5 as os,aI as ni,a2 as oi,aJ as ai}from"./vendor-three-CKwYLB-a.js";import{n as Qn,f as si,s as pn,l as ra,t as Rt,a as Dt,b as ii,i as eo,c as ri}from"./siteSources-retry-B-21M9tZ.js";import{bM as li,bN as jn,bO as ci,bP as fo,bQ as fi,bR as ui,bS as as,bT as ss,bU as la,bV as di,bW as hi,bX as pi,bY as mi,bZ as is,b_ as ca,b$ as gi,c0 as fa,c1 as vi,c2 as xi,c3 as bi,c4 as yi,c5 as wi,c6 as Zo,c7 as Oe,c8 as pt,c9 as Vt,ca as Mi,cb as ua,cc as Jo,cd as to,ce as ki,cf as da,cg as Si,ch as zi}from"./usePreviewWarm-rkfhP0A8.js";import{l as uo,a as Ci,b as Ai,h as rs,s as ji,c as Ui,d as xt,e as Pi,m as Bi,t as Ri}from"./siteEnvironment-retry-DMkZvtgM.js";import{b as ha}from"./siteLocator-retry-CopeMh53.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-D7bu2tY_.js";function Di(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const On=new WeakMap;function ls(e,t){e.style.setProperty("--north",t+"deg")}function Fi(e,t){const s=On.get(e)||{};return s.node=t,On.set(e,s),s.angle!=null&&ls(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Ii(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(Di(s,o[0],o[2])*10)/10;let a=On.get(e);a||On.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&ls(a.node,i))}const tn=new WeakMap,st=new Qe,Ei=135;function Li(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function _i(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Vi(e){const t=tn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function pa(e){const t=tn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Ti(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};tn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},l=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},r=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=l(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",r,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",r,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",c,!0)),tn.get(e)===o&&tn.delete(e)}}function Ni(e,t,s,o,i=16){const a=new Set,l=[];for(const f of e){const{name:r,half:n}=f;let{x:c,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=r.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(c<-24||c>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),g=Math.max(t-n-6,t/2),y=Math.min(Math.max(28,d+2),s-6);c=Math.max(p,Math.min(g,c)),u=Math.max(y,Math.min(s-6,u))}else if(c<n+5||c>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,g,y,v])=>c+n>p&&c-n<y&&u>g&&u-d<v))continue;if(!l.some(p=>Math.abs(c-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(l.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(m),l.length>=i))break}}return l}function Wi([e,t,s],[o,i,a],l){const f=o-e,r=a-s;if(i<.75*Math.hypot(f,r))return!0;for(const{pts:n,H:c,owner:u}of l){const d=u?.H??c;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,g]of n){const y=p-h,v=g-m,x=f*v-r*y;if(Math.abs(x)>1e-8){const w=((h-e)*v-(m-s)*y)/x;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*r-(m-s)*f)/x;if(M>=0&&M<=1)return!0}}h=p,m=g}}return!1}function Oi(e,t,s){const[o,i,a,l]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,l+4]}function Gi(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-l)*(s-f)/(n-f)+l&&(o=!o)}return o}const ma=new WeakMap;function Hi(e){let t=ma.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);ma.set(e,t)}return t}function qi([e,t,s],[o,i,a],l,f=2.5){const r=o-e,n=a-s,c=Math.hypot(r,n);if(c<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of l||[]){const{pts:g,H:y,owner:v}=p,[x,w,M,z]=Hi(p);if(M<u||x>d||z<h||w>m)continue;const k=v?.H??y;if(k<=Math.min(t,i)||v?.mesh?.visible===!1||Gi(g,e,s))continue;let[b,S]=g.at(-1);for(const[C,U]of g){const P=C-b,j=U-S,I=r*j-n*P;if(Math.abs(I)>1e-8){const D=((b-e)*j-(S-s)*P)/I;if(D*c>f&&D<.98&&t+D*(i-t)<k){const T=((b-e)*n-(S-s)*r)/I;if(T>=0&&T<=1)return!0}}b=C,S=U}}return!1}function Xi([e,t,s],[o,i,a],l,f,r){let n=.01,c=.99;const u=[[e,o,0,l],[t,i,0,f],[s,a,0,r]];for(const[d,h,m,p]of u){const g=h-d;if(Math.abs(g)<1e-8){if(d<=m||d>=p)return!1;continue}let y=(m-d)/g,v=(p-d)/g;if(y>v&&([y,v]=[v,y]),n=Math.max(n,y),c=Math.min(c,v),n>=c)return!1}return!0}function Yi(e,t,s,o,i,a,l){let f=1/0,r=1/0,n=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,s]){if(st.set(w,M,z).project(e),st.z<-1||st.z>1)continue;u++;const k=(st.x+1)*i/2,b=(1-st.y)*a/2;f=Math.min(f,k),n=Math.max(n,k),r=Math.min(r,b),c=Math.max(c,b)}st.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(st.x+1)*i/2,h=(1-st.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/l,h-22/l,d+24/l,h+20/l];const m=i*.46,p=a*.44,g=Math.min(m,Math.max(44/l,n-f+14/l)),y=Math.min(p,Math.max(40/l,c-r+12/l)),v=(f+n)/2,x=(r+c)/2;return[v-g/2,x-y/2,v+g/2,x+y/2]}function Ki({renderer:e,camera:t,w:s,d:o,h:i,scene:a},l,f,r){const n=e.domElement,c=tn.get(n);if(!c)return;const{host:u}=c,d=!!r;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(c.expanded||"");if(c.signature===h&&c.layout===f&&c.width===n.width&&c.height===n.height)return;c.layout!==f&&(c.places=Qn(l,s,o),c.nodeSizes.clear()),(c.width!==n.width||c.height!==n.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const y=u.getBoundingClientRect(),v=!!globalThis.__rot90,x=y[v?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const L of w){const X=L.dataset?.place;X&&M.set(X,L)}const z=[],k=a?.userData?.__neoBounds?.topH||i||5;d||z.push(Yi(t,s,o,k,p,g,x));const b=u.parentElement?.querySelector?.(".ns-stamp");b&&b.offsetWidth>0&&z.push([b.offsetLeft-6,b.offsetTop-5,b.offsetLeft+b.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/x)],[0,g-42/x,p,g]);const S=typeof performance<"u"?performance.now():0;if(!c.blockedCache||S-c.blockedAt>220){const L=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],Z=(y.width||p)*.85,de=(y.height||g)*.85,fe=new Set,le=we=>{if(!we||fe.has(we)||we===u||we===n||we===b||we.contains?.(u)||we.contains?.(n))return;fe.add(we);const me=we.getBoundingClientRect?.();me&&me.width>0&&me.height>0&&(me.width<Z||me.height<de)&&L.push(Oi(y,me,v))};for(const we of Y)le(we);for(const we of[n?.parentElement,n?.parentElement?.parentElement])for(const me of we?.children||[]){const ce=me.getBoundingClientRect?.();ce&&ce.width>0&&ce.height>0&&ce.width<(y.width||p)*.55&&ce.height<(y.height||g)*.35&&le(me)}c.blockedCache=L,c.blockedAt=S}const C=[...z.map(L=>L.map(X=>X*x)),...c.blockedCache],U=[s/2-t.position.x,t.position.y,t.position.z-o/2],P=[t.position.x,t.position.y,t.position.z],j=c.expanded?[...c.places.filter(L=>L.name===c.expanded),...c.places.filter(L=>L.name!==c.expanded)]:c.places,I=[];for(const L of j){if(d&&L.kind==="road")continue;const X=f.baseAt?.(L.block,L.x,L.z)??0;if(L.kind==="road"&&Wi([L.x,X+1,L.z],U,f.walls)||L.block&&!f.displayed(L.block))continue;const Y=M.get(L.name);if(!Y)continue;let Z=c.nodeSizes.get(Y);Z||(Z={w:Y.offsetWidth||64,h:Y.offsetHeight||26},c.nodeSizes.set(Y,Z));const de=c.expanded===L.name,fe=d?[Math.min(Math.max(L.height*.45,3.8),8.5),Math.max(3.6,L.height+1)]:L.height>14?[L.height+1.2,L.height*.55,L.height*.25]:[L.height>0?L.height+(L.kind==="park"?4:1.2):L.kind==="park"?4:L.kind==="road"?1:3.5];for(const[le,we]of[[L.x,L.z],...L.near?[L.near]:[]]){const me=s/2-le,ce=o/2+we;for(const ke of fe){const ae=ke+X,W=Math.hypot(me-t.position.x,ae-t.position.y,ce-t.position.z);if(d&&W>Ei||(d||t.position.y<k+6)&&Xi(P,[me,ae,ce],s,k,o)||(st.set(me,ae,ce).project(t),st.z>1||st.z<-1))continue;const F=(1+st.x)*p/2,Q=(1-st.y)*g/2;if(!de&&(F<0||F>p||Q<0||Q>g)||qi([le,ae,we],U,f.walls,d?2.5:15))continue;const ve=L.kind==="road"?1:Li(W,d,de),V=Z.w*x*ve/2,ue=Z.h*x*ve;I.push({...L,node:Y,x:F*x,y:Q*x,half:V,boxH:ue,scaleFactor:ve,camDist:W,expanded:de})}}}const D=_i(p*x,g*x,d),T=Ni(I,p*x,g*x,C,D),q=new Map;for(const L of T)q.set(L.node,L);const H=[];for(const L of w){const X=q.get(L);if(!X){L.style.visibility="hidden";continue}L.style.visibility="visible";const Y=Math.round(X.x/x*2)/2,Z=Math.round(X.y/x*2)/2,de=X.scaleFactor??1;L.style.transform=de===1?`translate(${Y}px,${Z}px) translate(-50%, -100%)`:`translate(${Y}px,${Z}px) translate(-50%, -100%) scale(${de})`;const fe=X.expanded||X.camDist<=140?1:Math.max(.86,Math.round((1-(X.camDist-140)*.14/450)*100)/100);if(L.style.opacity=fe===1?"":String(fe),!v&&Number.isFinite(y.left)&&Number.isFinite(y.top))H.push({name:X.name,kind:X.kind,left:y.left+X.x-X.half,right:y.left+X.x+X.half,top:y.top+X.y-X.boxH,bottom:y.top+X.y});else if(v&&typeof L.getBoundingClientRect=="function"){const le=L.getBoundingClientRect();H.push({name:X.name,kind:X.kind,left:le.left,right:le.right,top:le.top,bottom:le.bottom})}}c.visibleRects=H}function $i({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:l},f,r,n,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,g=new Qe;let y=1/0,v=-1/0,x=1/0,w=-1/0;for(const k of[0,s])for(const b of[0,p])for(const S of[0,o]){if(g.set(k,b,S).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+h*(1+(c?g.y:g.x))/2,U=d+m*(1+(c?g.x:-g.y))/2;y=Math.min(y,C),v=Math.max(v,C),x=Math.min(x,U),w=Math.max(w,U)}if(v-y>h*.46||w-x>m*.46)return!1;const M=(r-(y+v)/2)/Math.max(22,(v-y)*.55),z=(n-(x+w)/2)/Math.max(22,(w-x)*.55);return M*M+z*z<=1&&l?.(r,n)!==!1}function Zi(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=t();!c||n.target!==c.element||!c.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:c,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function l(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){l(n);const c=o;if(i(),!c||!n.isPrimary||n.button!==0||n.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const r={pointerdown:a,pointermove:l,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,c]of Object.entries(r))e.addEventListener(n,c,{capture:!0,passive:!0});return()=>{i();for(const[n,c]of Object.entries(r))e.removeEventListener(n,c,!0)}}const Ji={spring:"04",summer:"07",autumn:"10",winter:"01"},Qi=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Yt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:l,forecast:f}=e,r=i==="now"?s.slice(0,10):s.slice(0,5)+Ji[i]+"-15",n=a==="now"?s.slice(11,16):a,c=d=>li({...o,date:r,time:d,bearing:l});let u=c(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?Qi(+r.slice(5,7)):i,weather:f?.weather||e.weather}}function er(e,t,s,o=globalThis){let i=!1,a,l,f;const r=()=>{i||(i=!0,a?.(),l!==void 0&&o.clearTimeout(l),t=s=a=l=f=null)},n=c=>{if(i)return;const u=s;r(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||o.document?.hidden)return n(c);f=c,c.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),l=o.setTimeout(()=>n(f),100)}),r}const tr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function nr(e,t,s,o,i){const a=e[t-1],l=e[t];let f=a[0]+s*(l[0]-a[0]),r=a[1]+s*(l[1]-a[1]),n=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&n<o;c+=i){const[u,d]=e[c],h=Math.hypot(u-f,d-r);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,r+=(d-r)*m/h,n+=m}return{x:f,y:r,length:n}}function or({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>nr(e.points,t,s/o,50,m),l=a(-1),f=a(1),r=l.length+f.length,n=f.x-l.x,c=f.y-l.y;if(r+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,c)<.9*r)return;const u=i.elevation(f.x,f.y)-i.elevation(l.x,l.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,r*.035))return;const d=Math.atan2(n*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function ar(e,t,s){const o=si(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",tr[i.surface],i.lanes&&i.lanes+"차로",a,or(o,s)].filter(Boolean).join(" · ")}const sr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Gn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},it=[0,0];function Hn(e,t){return R.jsxs(R.Fragment,{children:[e&&R.jsxs("span",{children:[R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&R.jsxs("span",{children:[R.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",R.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function ir({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=be.useState(!1);be.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const l=be.useRef(null);Lt.useLayoutEffect(()=>{const n=l.current.closest(".ns-stamp"),c=n.parentElement,d=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=c.getBoundingClientRect(),g=d.getBoundingClientRect().top;if(!p.height)return;const y=(p.bottom-g+8)*c.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,y)+"px")},m=new ResizeObserver(h);return m.observe(c),m.observe(d),h(),()=>m.disconnect()},[o]),be.useEffect(()=>{const n=l.current;let c;const u=()=>{clearTimeout(c),n.open&&(c=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(c),n.removeEventListener("toggle",u)}},[]),be.useEffect(()=>{function n(c){const u=l.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),r=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return R.jsx("div",{className:"ns-origin",children:R.jsxs("details",{ref:l,className:s?"ns-attention":void 0,children:[R.jsx("summary",{"aria-label":r,title:r,children:"ⓘ"}),R.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&R.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),R.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Gn[e.forecast.weather]:Gn[e.weather]+" 예시"]}),t,R.jsx("strong",{children:"자료 출처"}),R.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&R.jsxs(R.Fragment,{children:[" · ",R.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",R.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",R.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&R.jsxs("span",{children:[R.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",R.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&R.jsxs(R.Fragment,{children:[" · ",R.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&R.jsx(is,{}),e.osm&&!f&&R.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Hn(f,e.forecast),e.terrain?.partial&&R.jsx("span",{children:"지형 일부 누락"}),e.terrain&&R.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function rr({canvas:e,action:t,onPress:s}){const o=be.useRef(null),[i,a]=be.useState(null);return Lt.useLayoutEffect(()=>{const l=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(l.querySelector(".ns-dial-slot"));f();const r=new MutationObserver(f);return r.observe(l,{subtree:!0,childList:!0}),()=>r.disconnect()},[e]),Lt.useLayoutEffect(()=>i?Fi(e,o.current):void 0,[e,i]),i&&Ao.createPortal(R.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:l=>l.stopPropagation(),onClick:s,children:R.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,f)=>R.jsx("b",{style:{"--turn":f*90+"deg"},children:R.jsx("i",{children:l})},l)),R.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[R.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),R.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function lr({category:e}){switch(e){case"station":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),R.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),R.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),R.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function cr({canvas:e,state:t,dimensions:s,onWake:o}){const i=be.useRef(null),[a,l]=be.useState(null),f=a?.data===t?.data?a?.name:null,r=be.useRef(t?.data),n=be.useRef(o);Lt.useLayoutEffect(()=>{r.current=t?.data,n.current=o}),Lt.useLayoutEffect(()=>Ti(e,i.current,{onExpand:d=>l(d?{data:r.current,name:d}:null)}),[e]),Os(!!f,()=>{pa(e),l(null)},{esc:!0}),Lt.useLayoutEffect(()=>{f||pa(e),Vi(e),n.current?.()},[e,f,t,s]);const c=be.useMemo(()=>Qn(t,...s),[t,s]),u=be.useMemo(()=>c.filter((d,h)=>c.findIndex(m=>m.name===d.name)===h),[c]);return R.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return R.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:R.jsxs(R.Fragment,{children:[R.jsx(lr,{category:d.category}),R.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?R.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?R.jsx("small",{children:d.range}):null]})},d.name)})})}function fr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[l,f]=i,r=be.useMemo(()=>as(e,o,t,l,f),[e,o,t,l,f]),n=be.useMemo(()=>ss(e,a,t),[e,a,t]),c=yi(e),u=e.roads.filter(v=>v.bridge),[d,h]=be.useState(null),m=wi(e,o,t,l,f),p=v=>v.map(([x,w])=>x+","+-w).join(" "),g=be.useRef(null),y=v=>{const x=new DOMPoint(v.clientX,v.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(x.x),-Math.round(x.y)];if(Zo(e,w))return h(e);h(null),s(w)};return R.jsxs(R.Fragment,{children:[R.jsxs("div",{className:"ns-plan",children:[R.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:y,children:[e.gaps?.map(({west:v,east:x,north:w,south:M},z)=>R.jsx("rect",{x:v,y:-w,width:x-v,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((v,x)=>R.jsx("path",{d:[v.points,...v.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:v.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+x)),e.roads.map((v,x)=>!v.bridge&&R.jsx("polyline",{points:p(v.points),strokeWidth:v.width,strokeLinecap:"round",fill:"none",stroke:"white"},x)),u.length>0&&R.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((v,x)=>R.jsx("polyline",{points:p(v.points),strokeWidth:v.width+1.8,stroke:ha.edge},"edge"+x)),u.map((v,x)=>R.jsx("polyline",{"data-bridge":"",points:p(v.points),strokeWidth:v.width,stroke:ha.deck},"deck"+x))]}),e.buildings.map((v,x)=>R.jsx("path",{d:[v.points,...v.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},x)),R.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[R.jsx("rect",{x:-l/2,y:-f/2,width:l,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),R.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),R.jsx("circle",{r:"2",fill:"white"})]}),R.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[R.jsx("text",{x:"110",y:"-69",children:"↑ N"}),R.jsx("text",{x:"-120",y:"70",children:"50 m"}),R.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),R.jsx("div",{className:"ns-credit",children:Hn(!0,!1)})]}),(r.building||r.road||r.bridge)&&R.jsxs("div",{className:"ns-notice",role:"status",children:[r.road?"도로와 겹칠 수 있습니다. ":"",r.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",r.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":r.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!r.building&&!r.road&&!r.bridge&&e.buildings.length>0&&R.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),R.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&R.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&R.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),R.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),R.jsxs("div",{className:"nr-row",children:[R.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),R.jsx("button",{type:"button",onClick:()=>{h(null),s(it)},children:"중심 복원"})]})]})}function eu({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:l,hidden:f,close:r,clearRef:n,onLight:c,photoMode:u}){const[d,h]=be.useState(""),[m,p]=be.useState([]),[g,y]=be.useState(jn),v=!!g.city&&!d.trim(),x=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=be.useRef(null);be.useEffect(()=>()=>w.current?.abort(),[l,o]);const[M,z]=be.useState(null),[k,b]=be.useState(null),[S,C]=be.useState(it),[U,P]=be.useState(null),j=be.useMemo(()=>ci(k,S),[k,S]),[I,D]=be.useState("now"),[T,q]=be.useState("now"),[H,L]=be.useState("clear"),[X,Y]=be.useState(null),[Z,de]=be.useState(!0),fe=be.useMemo(()=>pn(j,S,X),[j,S,X]),le=fe??X??180,we=be.useMemo(()=>ar(j,S,M),[j,S,M]),[me,ce]=be.useState(null),[ke,ae]=be.useState(""),[W,F]=be.useState(""),[Q,ve]=be.useState(null),[V,ue]=be.useState(null),[pe,Se]=be.useState(null),A=be.useRef(null),_=be.useRef(null),E=be.useRef(null),[O,K]=be.useState(!1);Lt.useImperativeHandle(t,()=>J);function oe($,he=V){const ge=$.read();$.overview(he)&&(E.current||(E.current=ge),K(!0))}function se($){return!E.current||!$?.move(E.current)?!1:(E.current=null,K(!1),!0)}be.useEffect(()=>{if(!(!O||f||u||!V?.data))return Zi(window,()=>a.current?.review,se)},[a,O,f,u,V?.data]);const ie=()=>a.current?.review,B=fo.address||!!o,G=()=>{w.current?.abort(),A.current?.abort(),A.current=null,F("")};function ee(){se(ie()),G(),ue(null),Se(null),ie()?.site.apply(null)}be.useEffect(()=>{if(!V?.data)return;const $=a.current?.review?.element;if(!$)return;const he=()=>{const ge=a.current?.review;ge?.element===$&&Se(ge.site.summary())};return $.addEventListener("neo-site-layout",he),he(),()=>$.removeEventListener("neo-site-layout",he)},[a,V?.data]),be.useEffect(()=>{n.current=ee}),be.useEffect(()=>{u&&se(a.current?.review)},[a,u]),be.useEffect(()=>()=>{n.current=null,A.current?.abort()},[n]);function ne($){N(),h($),w.current=gi($,g,o,he=>{!he[0].exact&&(!he[0].regional||he[0].lot)&&p(he)})}function N(){ee(),Y(null),P(null),p([]),b(null),z(null),C(it),ce(null),ae("")}function te($){N(),P($),g.province||h($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6))}async function re($,he){G();const ge=new AbortController;A.current=ge,F($),ae("");try{const Le=await he(ge.signal);ge.signal.aborted||Le()}catch(Le){ge.signal.aborted||ae(Le instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Le.message||"지금은 불러올 수 없습니다.")}finally{A.current===ge&&G()}}async function J($,he,ge,Le,Fe,Ie){s?.();const Ue={...$,bearing:pn($.data)??180,season:"now",day:"now",offset:it,weather:"clear"},et=await fi(ie,Fe,ot=>ot.site.apply(Yt(Ue)));if(Fe.aborted||!et)return;const{pin:fn,regional:un}=Ue;(Ue.data?.extra?.length||Ue.data?.places?.length&&Qn(Ue,...et.dimensions).some(ot=>ot.kind!=="road"&&ot.distance<100))&&oe(et,Ue),Ie&&e?.(Ie),y(ge),Y(null),C(it),h(ge.province?Le:he||fn.latitude.toFixed(6)+", "+fn.longitude.toFixed(6)),P({...fn,addressPin:Ue.addressPin,regional:un,osm:Ue.osm,officialAddress:Ue.officialAddress}),de(!un),b(Ue.data),z(Ue.terrain),ce(Ue.forecast),ue(Ue),Se(et.site.summary()),c(et.light()),ae(un?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ue.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ue.data?!Ue.detail&&!Ue.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Me(){if(N(),y(jn),h(""),!navigator.geolocation)return ae("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");re("위치 확인 중",async()=>{const $=await new Promise((Le,Fe)=>navigator.geolocation.getCurrentPosition(Le,()=>Fe(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),he=fa($.coords.latitude+", "+$.coords.longitude);if(!he)throw new Error("국내 위치만 지원합니다.");const ge=vi(he,$.coords.accuracy);return()=>{ge.exact?(P(ge),h(he.latitude+", "+he.longitude)):p([ge]),ae(ge.label+" · 지도에서 위치를 확인해 주세요.")}})}function ze($){const he=$||d;_.current?.querySelector('input[type="search"]')?.blur();const ge=!g.province&&fa(he,{allowCenter:!1});if(ge)return te(ge);N(),re("주소 찾는 중",async Le=>{const Fe=await xi(he,Le,o,g),[Ie]=Fe;if(Fe.length===1&&!Ie.confirmPlace&&!Ie.regional&&!Ie.missingRoads?.length&&(Ie.source!=="Esri_KR"||Ie.singleBuilding)){const Ue=await uo(Ie,Le,I==="now"&&T==="now"&&H==="clear",!0,!0);return()=>{P(Ie),b(Ue.data),de(!0),z(Ue.terrain),ce(Ue.forecast),Ae({...Ue,offset:it,bearing:pn(Ue.data)??180,season:I,day:T,weather:H})}}return()=>{p(Fe),Fe.length?Fe[0].warning&&!(Fe[0].lot&&Fe[0].verifyOnMap)?ae(Fe[0].warning):Fe[0].regional&&!v&&ae("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):ae("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function xe($){ve(null),re("현장 이동 중",async he=>{const ge=await uo($,he,I==="now"&&T==="now"&&H==="clear",!0,!0);return()=>{P($),de(!0),C(it),b(ge.data),z(ge.terrain),ce(ge.forecast),y(jn),p([]),h($.label||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6)),Ae({...ge,offset:it,bearing:X??pn(ge.data)??180,season:I,day:T,weather:H})}})}function Ce(){re("주변 지도 읽는 중",async $=>{const[he,ge]=await Promise.allSettled([Ci(U,$),Ai(U,{signal:$})]);if(he.status==="rejected")throw he.reason;const Le=he.value,Fe=[];return bi(Le)?(ge.status==="rejected"&&Fe.push("먼 지형은 불러오지 못했습니다."),()=>{b(Le),z(ge.value||null),de(!0),C(it),S!==it&&ce(null),ae(Fe.join(" "))}):()=>ae(Le.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ye=U&&ui(U,S);function je(){ee(),ce(null),re("예보 확인 중",async $=>{const he=await ra(ye,{signal:$,accepted:!0});return()=>{ce(he),q("now"),D("now")}})}be.useEffect(()=>{l||G()},[l]);function Te(){if(!U&&(d.trim()||g.province||m.length)){if(!m.length)return ze();const he=_.current?.querySelector(".ns-options");he?.scrollIntoView({block:"nearest"}),he?.querySelector("button")?.focus({preventScroll:!0});return}if(U&&!k&&!me&&!V)return re("선택한 현장 불러오는 중",async he=>{const ge=await uo(U,he,U.regional||I==="now"&&T==="now"&&H==="clear",!1,!0);return()=>{b(ge.data),de(!U.regional),z(ge.terrain),ce(ge.forecast),Ae({...ge,osm:ge.osm||U.osm,offset:it,bearing:pn(ge.data,it,X)??X??180,season:I,day:T,weather:H})}});if(me&&me.expiresAt<=Date.now())return ce(null),ae("예보가 만료되었습니다. 다시 조회해 주세요.");const $={officialAddress:U?.officialAddress||U?.source==="Esri_KR",addressPin:ca(U),regional:!!U?.regional,osm:U?.osm||U?.source==="OpenStreetMap",pin:ye||{latitude:36.8,longitude:127},bearing:le,season:I,day:T,weather:H,data:Z?j:null,terrain:Z?M:null,offset:S,forecast:me};V?.detail&&$.data&&V.data===$.data&&V.offset===$.offset&&V.pin?.latitude===$.pin.latitude&&V.pin?.longitude===$.pin.longitude&&V.forecast===$.forecast&&V.terrain===$.terrain&&V.season===$.season&&V.day===$.day&&V.weather===$.weather&&($.detail=V.detail),Ae($)}function Ae($){const he=ie();if(!he)return ae("3D 화면을 준비 중입니다.");try{const ge=Yt($);he.site.apply(ge),$.data&&(!V?.data||O&&($.data!==V.data||$.offset!==V.offset||$.bearing!==V.bearing))&&oe(he,$),$.data||se(he),ue($),Se(he.site.summary()),c(he.light()),$.detail&&A.current&&(A.current=null,F("")),r()}catch{ee(),ae("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}be.useEffect(()=>{if(!V?.detail||l)return;let $=!1;const he=er(V.detail,()=>a.current?.review?.site,({forecast:ge,terrain:Le,data:Fe=V.data,detail:Ie=null})=>{if($||!a.current?.review)return;const Ue={...V,detail:Ie,forecast:ge,terrain:Le,data:Fe};try{a.current.review.site.apply(Yt(Ue),!0),Fe!==V.data&&(b(Fe),Se(a.current.review.site.summary())),ce(ge),z(Le),ue(Ue),Ie||ae(ge?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const et={...V,detail:Ie};a.current.review.site.apply(Yt(et)),ue(et),ae(Ie?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{$=!0,he()}},[a,V,l]),be.useEffect(()=>{if(!V)return;const $=new AbortController;let he=!1;async function ge(){if(!(document.hidden||he||$.signal.aborted)){he=!0;try{let Fe=V;if(V.forecast)try{const Ie=await ra(V.pin,{signal:$.signal,accepted:!0});if($.signal.aborted)return;(Ie.time!==V.forecast.time||Ie.expiresAt!==V.forecast.expiresAt)&&(Fe={...V,forecast:Ie},ue(Fe),ce(Ue=>Ue===V.forecast?Ie:Ue))}catch{if($.signal.aborted)return;if(ce(null),V.data){const Ie={...V,forecast:null};a.current?.review?.site.apply(Yt(Ie)),ue(Ie),ae("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else se(a.current?.review),ue(null),a.current?.review?.site.apply(null),ae("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Fe.day==="now"||Fe!==V)&&a.current?.review?.site.apply(Yt(Fe),!0)}catch{se(a.current?.review),ue(null),ae("현장을 다시 적용해 주세요.")}finally{he=!1}}}const Le=setInterval(ge,6e4);return document.addEventListener("visibilitychange",ge),()=>{clearInterval(Le),$.abort(),document.removeEventListener("visibilitychange",ge)}},[a,V]);const _e=($,he,ge,Le)=>R.jsx("div",{className:"ns-choices",role:"group","aria-label":$,children:Object.entries(he).map(([Fe,Ie])=>R.jsx("button",{type:"button","aria-pressed":String(ge)===Fe,onClick:()=>Le(Fe),children:Ie},Fe))}),[He,$e]=ie()?.dimensions||[],ln=be.useMemo(()=>V?.data?.full&&He&&$e?as(V.data,V.bearing,V.offset,He,$e):null,[V,He,$e]),Wt=pe?.cutRoads||ln?.road,bt=pe?.omitted||ln?.building,nt=pe?.cutBridges||ln?.bridge,so=nt?Wt?"도로·교량":"교량":"도로",io=be.useMemo(()=>ss(V?.data,V?.addressPin,V?.offset),[V]),cn=ie()?.bounds(),Ot=!!(V&&U&&!u&&!V.regional&&!f&&!W);return be.useEffect(()=>(la(Ot?()=>ve([{...V.pin,label:"현재 현장",addressPin:V.addressPin,osm:V.osm,officialAddress:V.officialAddress}]):null),()=>la(null)),[Ot,V]),R.jsxs(R.Fragment,{children:[Q&&V&&!f&&R.jsx(di,{api:a,bearing:V.bearing,points:Q,initialIndex:0,onPick:xe,onClose:()=>ve(null)}),V?.data?.places?.length>0&&!u&&cn&&ie().element.parentElement&&Ao.createPortal(R.jsx(cr,{canvas:ie().element,state:V,dimensions:ie().dimensions,onWake:()=>ie()?.site?.wake?.()}),ie().element.parentElement),V&&!f&&cn&&ie().element.parentElement&&Ao.createPortal(R.jsxs("div",{className:"ns-stamp","data-bearing":V.bearing,"data-buildings":V.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,cn.width-24)+"px"},children:[V.data&&!u&&R.jsx(rr,{canvas:ie().element,action:O?"내 건물 확대":"주변 조감도",onPress:()=>O?se(ie()):oe(ie())}),R.jsxs(ir,{canvas:ie().element,shown:V,overlap:!!(Wt||nt||bt),children:[V.data?.missing||V.data?.truncated||!V.data&&V.emptyMap?R.jsx("span",{className:"ns-risk",children:V.emptyMap?"지도 자료 없음":V.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Wt||nt||bt?R.jsx("span",{className:"ns-risk",children:Wt||nt?so+" 겹침 가능 · "+(bt?"건물 겹침 가능":nt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):io?R.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),ie().element.parentElement),l&&R.jsxs("div",{className:"ns-editor",ref:_,children:[R.jsxs("div",{className:"nr-row",children:[R.jsx("b",{children:"현장 위치"}),V?.data&&!u&&R.jsx("button",{type:"button",onClick:()=>{O?se(ie()):oe(ie()),r()},children:O?"내 건물 확대":"주변 조감도"}),R.jsx("button",{type:"button",onClick:Me,children:"내 위치"})]}),R.jsx(hi,{region:g,onChange:$=>{N(),y($),h("")}}),R.jsxs("div",{className:"ns-search",children:[R.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:pi(g),onKeyDown:$=>{$.key==="Enter"&&!$.nativeEvent.isComposing&&(d.trim()||v)&&!W&&($.preventDefault(),ze())},onChange:$=>ne($.target.value)}),R.jsx(Ws,{label:"주소",disabled:!!W,onText:ne},JSON.stringify([g.province,g.city,g.town,W,d])),!x&&R.jsx("button",{type:"button",disabled:!d.trim()&&!v||!!W,onClick:()=>ze(),children:v?"지도":B?"검색":"위치 설정"})]}),m.length>0&&R.jsx(mi,{api:a,bearing:X,openMap:v&&m[0]?.regional,points:m,onPick:te,onDirect:xe,editor:!0,onAlternate:$=>{const he=g.town&&(!/[읍면]$/.test(g.town)||g.village)?$.number:$.address;h(he),ze(he)}}),(g.province||m[0]?.regional||U?.regional)&&R.jsx(is,{}),m[0]?.source==="OpenStreetMap"&&Hn(!0,!1),R.jsxs("details",{children:[R.jsx("summary",{children:"주소로 위치 찾기"}),R.jsx("small",{children:fo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),R.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),R.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),R.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:$=>{const he=$.target.files[0];he&&(N(),i(null),re("주소록 확인 중",async()=>{if(he.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ge=JSON.parse(await he.text());if(!Array.isArray(ge)||!ge.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(ge),ae("주소록 "+ge.length+"건을 열었습니다.")}}))}})]}),U&&R.jsxs(R.Fragment,{children:[R.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),R.jsxs("div",{className:"nr-grid two",children:[!U.regional&&R.jsx("button",{type:"button",disabled:!!W,onClick:Ce,children:"주변 지도 보기"}),fo.weather&&R.jsx("button",{type:"button",disabled:!!W,onClick:je,children:"현재 예보 조회"})]})]}),W&&R.jsx("div",{role:"status",children:W}),ke&&R.jsx("div",{role:"status",className:"ns-notice",children:ke}),k&&R.jsxs(R.Fragment,{children:[He&&$e?R.jsx(fr,{addressPin:ca(U),data:j,offset:S,setOffset:$=>{G(),ce(null),C($)},bearing:le,dimensions:[He,$e]}):R.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&R.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),R.jsxs("label",{children:[R.jsx("input",{type:"checkbox",checked:Z,onChange:$=>de($.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),R.jsxs("b",{children:["건물 정면",fe!=null&&" · 도로 평행 "+Math.round(le*10)%3600/10+"°"]}),R.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[fe!=null&&R.jsx("button",{type:"button","aria-pressed":X==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map(($,he)=>R.jsx("button",{type:"button","aria-pressed":(fe==null?le:X)===he*90,onClick:()=>Y(he*90),children:$},$))]}),we&&R.jsx("small",{className:"ns-street",children:we}),k&&fe==null&&R.jsxs("label",{children:["도로 방향 미확인 · ",le,"° ",R.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:le,onChange:$=>Y(+$.target.value)})]}),R.jsx("b",{children:"계절과 시간"}),_e("계절",{now:"현재",...sr},I,$=>{D($),ce(null)}),_e("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},T,q),R.jsx("b",{children:"날씨"}),_e("날씨",Gn,me?"":H,$=>{L($),ce(null)}),me&&R.jsxs("div",{className:"ns-forecast",children:[R.jsxs("b",{children:[Gn[me.weather]," · ",me.temperature," °C · 풍속 ",me.wind," m/s"]}),R.jsxs("small",{children:[me.time.replace("T"," ")," 한국 시각부터 ",me.periodHours,"시간 예보 · 강수량 ",me.precipitation,"mm"]}),Hn(!1,!0)]}),R.jsxs("small",{children:["한국 시각 기준 · ",U?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Z&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),pe&&V?.data===j&&Z&&V.bearing===le&&V.offset===S&&R.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",pe.buildings,"개",pe.illustrated?" · 대장 면적 기반 배치 추정 "+pe.illustrated+"개":""," · 겹친 윤곽 ",pe.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",pe.cutRoads,"곳",pe.cutBridges?" · 교량 "+pe.cutBridges+"곳":""]}),R.jsxs("div",{className:"ns-actions",children:[R.jsx("button",{type:"button",onClick:()=>{N(),y(jn),i(null),h(""),q("now"),D("now"),L("clear"),c(ie()?.light()),r()},children:"기본 복원"}),R.jsx("button",{type:"button",disabled:!!W,onClick:Te,children:"3D에 적용"})]})]})]})}const cs=14,fs=34,us=135,Po=1.24,ds=e=>e/2+(e<=6?2.1:4.6),mn=(e,t)=>e[0]-t[0]||e[1]-t[1],Mt=e=>e[0]+","+e[1],ur=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1];return o*a+i*l>0&&Math.abs(o*l-i*a)<1e-7},dr=Math.tan(Math.PI/8);function Bo(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1],f=o*a+i*l;return f>0&&Math.abs(o*l-i*a)<=f*dr}const hr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Ro(e){return hs(e)}const pr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function mr(e,t){return!pr.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function gr(e){if(e.roads.length<2)return e;const t=new Map;if(hs(e.roads,t,e.full?.roads),!t.size)return e;function s(i){const a=new Set,l=[];for(const f of i){const r=t.get(f);r?a.has(r)||(a.add(r),l.push(r)):l.push(f)}return l}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function hs(e,t,s){const o=[],i=new Map;for(const r of e){if(!r?.points?.length||!r.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const n=[];for(const u of r.points){const d=n.at(-1);(!d||mn(d,u))&&n.push(u)}if(n.length<2)continue;const c={...r,points:n,sourceRoad:r};o.push(c);for(const u of[0,n.length-1]){const d=Mt(n[u]);i.has(d)||i.set(d,[]),i.get(d).push({row:c,i:u})}}for(const{points:r}of o)for(let n=1;n<r.length-1;n++)i.delete(Mt(r[n]));if(s&&s.length>e.length){const r=new Set(e);for(const n of s)if(!r.has(n))for(const c of n.points)i.get(Mt(c))?.some(u=>u.row.bridge)&&i.delete(Mt(c))}const a=new Map;for(const r of i.values()){if(r.length!==2)continue;const[n,c]=r;if(n.row===c.row||!hr(n.row,c.row)||t&&!mr(n.row,c.row))continue;const u=({row:d,i:h})=>d.points[h?h-1:1];Bo(u(n),n.row.points[n.i],u(c))&&a.set(Mt(n.row.points[n.i]),r)}const l=new Set,f=[];for(const r of o){if(l.has(r))continue;const n=a.has(Mt(r.points[0]));if(n&&a.has(Mt(r.points.at(-1)))||t&&!n&&!a.has(Mt(r.points.at(-1))))continue;const c=[];let u=r,d=n;const h=[];for(;u&&!l.has(u);){l.add(u),c.push(u.sourceRoad);const p=d?u.points.slice().reverse():u.points;for(const y of p){const v=h.at(-1),x=h.at(-2);v&&!mn(v,y)||(x&&ur(x,v,y)&&Math.hypot(y[0]-x[0],y[1]-x[1])<2e3&&h.pop(),h.push(y))}const g=a.get(Mt(p.at(-1)))?.find(y=>y.row!==u);u=g?.row,d=!!g?.i}mn(h[0],h.at(-1))>0&&h.reverse();const m={...r.sourceRoad,points:h};if(t){if(c.length>1)for(const p of c)t.set(p,m)}else f.push(m)}if(!t){for(const r of o)l.has(r)||f.push(r.sourceRoad);return f.sort((r,n)=>mn(r.points[0],n.points[0])||mn(r.points.at(-1),n.points.at(-1))||r.width-n.width)}}function vr(e){if(!e.some(i=>i[8]))return new jo;const t=new jo(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),l=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(l));if(!f)continue;const r=Math.hypot(a,l);s.setX(i,f*a/r),s.setZ(i,f*l/r),o.getY(i)||o.setXYZ(i,a/r,0,l/r)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function ps(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),l=e.get(s.line)||[];for(const f of[-1,1]){const r=o+f*s.r/i,n=Math.min(1.5,.38*s.r);r<-n||r>t.length+n||l.push({c:t,side:f,at:r,half:a})}l.length&&e.set(s.line,l)}function xr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:l,normalB:f,side:r,width:n}=e,c=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(x,w=c)=>x.map((M,z)=>M-r*(n/2+.15)*w[z]),d=u(i,l),h=u(a,f),[m,p]=s(d),[g,y]=s(h),v=[];for(const x of t){if(x.side!==r)continue;const{c:w,at:M,half:z}=x,k=(g-m)*w.dz-(y-p)*w.dx;if(Math.abs(k)<.76*Math.hypot(g-m,y-p)||Math.abs(k)<.01)continue;const b=((w.x-m)*w.dz-(w.z-p)*w.dx)/k,S=(m-w.x+(g-m)*b)*w.dx+(p-w.z+(y-p)*b)*w.dz;if(Math.abs(S-M)>1.6)continue;const C=b*o,U=z*o/Math.abs(k);if(C+U+1.2<0||C-U-1.2>o)continue;const P=d.map((D,T)=>D+(h[T]-D)*b),j=(h[0]-d[0])/o,I=(h[1]-d[1])/o;v.push({lo:C-U,hi:C+U,point:P,tx:j,tz:I})}return v}function br(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:l,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const r=Math.hypot(l,f);for(let n=1;n<e.points.length;n++){const[c,u]=e.points[n-1],d=e.points[n][0]-c,h=e.points[n][1]-u,m=d*f-h*l;if(!m||Math.abs(m)<.5*r*Math.hypot(d,h))continue;const p=((a[0]-c)*f-(a[1]-u)*l)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const g=((a[0]-c)*h-(a[1]-u)*d)/m;if(Math.abs(g)<=(i-o)/2)return!0}return!1})}function yr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const l of[i-1.2,i,a,a+1.2])l>.001&&l<t-.001&&s.push(l);function o(i){let a=0;for(const{lo:l,hi:f}of e)a=Math.max(a,1-Math.max(l-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const Be=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),wr=new Set(["school","university","kindergarten","college"]),Mr=new Set(["civic","government","public","hospital","train_station"]),kr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),ms=new Set(["greenhouse","glasshouse"]),gs=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),vs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),xs=new Set(["retail","supermarket","commercial","office","hotel"]),Do=new Set(["factory","industrial","manufacture"]),Fo=new Set(["warehouse","hangar","shed"]);function Sr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(Rt(e))/2,span:t}}function bs(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,l=0,f=e.shops?.length||0,r=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=Sr(d?.points),g=Number(d?.height)||0,y=Number(d?.floors||d?.levels||d?.housingFloors)||0,v=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(x=>Oe(x,d.points[0],!0)===0);(g>=16||y>=5)&&r++,d?.industrial===!0||Do.has(h)||Fo.has(h)||!d?.residential&&(v||!h&&y<=3&&(!g||g<=15)&&(p>=20&&m>=240||(y===1||!y&&g>0&&g<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):ms.has(h)||gs.has(h)?(a++,n+=m):vs.has(h)||d?.residential&&y>0&&y<=3?(l++,n+=m):xs.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(l+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&r<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&l>=1)&&r<=2&&f<4?"rural":t.length>=3||f>0||r>0?"urban":null}function zr(e,t,{kind:s,levels:o,hall:i,district:a,area:l=0,span:f=0,inIndustrialZone:r=!1}={}){const n=Be,c=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(ms.has(c))return n.greenhouse;if(gs.has(c))return n.barn;if(kr.has(c))return n.religious;if(wr.has(c))return n.school;if(Mr.has(c))return n.civic;if(e.industrial===!0)return Fo.has(c)?n.warehouse:Do.has(c)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(c==="apartments")return n.apartment;if(vs.has(c))return n.house;if(c==="office"||c==="hotel")return o<=4?n.shop:n.other;if(xs.has(c))return n.shop;if(c==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(Fo.has(c))return n.warehouse;if(Do.has(c))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(r||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||l>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&l>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const ys=new Set(["primary","secondary","tertiary"]),ws=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Cr=new Set(["asphalt","paved"]),Ar=new Set(["driveway","parking_aisle","alley"]),jr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),qn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),xn=e=>e!=null&&!["no","false","0"].includes(String(e));function Ur(e){return e.frontage===!1?!1:(ys.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!xn(e.bridge)&&!xn(e.tunnel)&&!e.tracktype&&!xn(e.ramp)&&!xn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||ws.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Io(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function ho(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?Io(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Io(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Pr(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(qn))continue;let a=0,l=0;for(const[n,c]of i)a+=n,l+=c;const f=Number(o.floors??o.levels??o.housingFloors)||0,r=jr.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,l/i.length,r])}return t}function Br(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))qn(s?.point)&&t.push(s.point);return t}function Rr({a:e,dx:t,dy:s,length:o},i,a){let l=0,f=0;for(const[r,n,c]of i){const u=r-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++l>=3)return!0;c&&f++}}return!!(l>=2&&(f>=1||a.some(([r,n])=>{const c=r-e[0],u=n-e[1],d=c*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*c)<=48})))}function Dr({line:e,a:t,dx:s,dy:o,length:i},a,l){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Ar.has(e.service)||e.surface&&!Cr.has(e.surface)||a.length<6)return!1;let f=0,r=0,n=0;for(const[c,u,d]of a){const h=c-t[0],m=u-t[1],p=h*s+m*o,g=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&g<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&g<=36&&r++)}return!!(a.length>=10&&f>=6&&r>=3||f>=4&&r>=2&&(n>=2||l.some(([c,u])=>{const d=c-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function Fr(e,t){const{line:s,a:o,dx:i,dy:a,length:l}=e;let f=0,r;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const c=n.a[0]-o[0],u=n.a[1]-o[1],d=c*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(l,Math.max(d,h));if(p<=m)continue;const g=p-m<Math.min(4,.6*l,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const y=((m+p)*.5-d)/(h-d),v=i*u-a*c+y*n.length*(i*n.dy-a*n.dx),x=(s.width+n.line.width)*.5;if(Math.abs(v)<x*.55||Math.abs(v)>x+10)continue;const w=v>0?1:2;if(g){const M=r;if(r={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||M.span+p-m<l-1e-8)continue}f|=w}return f}function Ir(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Er(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Pr(t),o=Br(e.shops),i=bs(e)==="urban",a=[],l=[];let f=2048;const r=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!Ur(u)||!Array.isArray(u.points))continue;const d=ho(u,1),h=ho(u,-1),m=d!==null||h!==null;(d||h?r:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of r.concat(n).slice(0,130)){const h=xn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!qn(p)||!qn(g))continue;const y=g[0]-p[0],v=g[1]-p[1],x=Math.hypot(y,v);x>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:g,dx:y/x,dy:v/x,length:x})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:g,explicit:y}=u,v=d.lanes>=4&&d.width>=10&&(ws.has(d.surface)||!d.surface&&i),x=ys.has(d.roadClass)&&d.width>=5&&(v||Rr(u,s,o)),w=i&&Dr(u,s,o);if(!y&&!x&&!w)continue;const M=Fr(u,a),z=d.width>=10||d.lanes>=4?2.4:!y&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const k of[1,-1]){if(M&(k>0?1:2)||ho(d,k)===!1)continue;const b=Io(d,k)??z,S=k*(d.width*.5+b*.5+.15),C=([j,I])=>[j-g*S,I+p*S],U={a:C(h),b:C(m),width:b,owner:d,side:k},P=c.get(k);if(P?.line===d&&Ir(P,{...u,edge:U},S),c.set(k,{...u,edge:U}),l.push(U),l.length===384)return l}}return l}const ga=e=>Number.isFinite(e)&&Math.abs(e)<=pt+.01,Lr=e=>Array.isArray(e)&&e.length===2&&ga(e[0])&&ga(e[1]),Qo=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Lr),po=e=>Qo(e,3)&&Math.abs(Rt(e))>2,mo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],Xn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Eo=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function _r({latitude:e,longitude:t}={}){const s=[[0,-pt],[0,pt],[1,-pt],[1,pt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,l=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(l)-l)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,l])=>Math.abs(o[a]-l)<.05&&Math.abs(i[a]-l)<.05)}function Nn(e,t,s,o){const i=Xn(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,l=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*l,r=u=>(u[0]-t[0])*l-(u[1]-t[1])*a,n=f(e.a),c=f(e.b);return Math.min(n,c)>=-1.5&&Math.max(n,c)<=i+1.5&&Math.abs(n-c)>=.96*Xn(e.a,e.b)&&Math.max(Math.abs(r(e.a)),Math.abs(r(e.b)))<=o}function Vr(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const l of t){if(!["wall","fence"].includes(l.kind))continue;const f=Eo(l.a,l.b,.5);for(const r of s){const n=r.points;if(a-=n.length,a<0)return;if(r.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&Nn(l,d,m,8)}))continue;const c=Oe(r,f,!0);if(c<.25||c>64)continue;i.every(d=>!Qo(d?.points,2)||(a-=d.points.length,a<0)?!1:Oe(d,f,!1)>(Math.sqrt(c)+(d.width/2||2.5)+.5)**2)&&(l.residential=!0);break}}}function Tr(e){const t=[],s=_r(e?.origin||{}),o=new Set;let i=1600;function a(n,c,u,d=!1,h,m=!1,p=!1){const g=Xn(n,c);if(g<.5||g>i||t.length>=160||s(n,c))return;const y=[n,c].map(v=>v.map(x=>Math.round(x*10)).join(",")).sort().join("/");o.has(y)||(o.add(y),i-=g,t.push({a:n.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of mo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!Qo(n.points,2)))for(let c=1;c<n.points.length;c++){if(n.inferred){const u=n.points[c-1],d=n.points[c];if(s(u,d)||t.some(h=>Nn(h,u,d,1.6)||Nn({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[c-1],n.points[c],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const l=mo(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!po(n.points))return!1;const c=n.housingFloors??n.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Rt(n.points))>=240});if(!l.length)return t;if(!e.estates?.length)return Vr(e,t,l,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let r=5e5;for(const n of mo(e.estates,20)){if(!po(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:c,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(po))continue;const d=u.reduce((m,p)=>m+p.length,c.length),h=m=>(r-=d,r>=0&&Oe(n,m,!0)===0);if(!l.some(m=>m.points.every(h))){if(r<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],g=c[(m+1)%c.length],y=Xn(p,g);if(s(p,g))continue;for(const b of f)!b.residential&&Nn(b,p,g,1.5)&&(b.residential=!0);if(y<6||t.length>=160||i<.5)continue;const v=(g[0]-p[0])/y,x=(g[1]-p[1])/y,w=b=>(b[0]-p[0])*v+(b[1]-p[1])*x,M=b=>Math.abs((b[0]-p[0])*x-(b[1]-p[1])*v)<1.5;if(t.some(b=>M(b.a)&&M(b.b)&&Math.min(w(b.a),w(b.b))<y&&Math.max(w(b.a),w(b.b))>0))continue;const z=Math.ceil(y/32),k=Math.min(3,y*.2)/y;for(let b=0;b<z&&(a(Eo(p,g,b/z+k),Eo(p,g,(b+1)/z-k),"hedge",!0),!(t.length>=160||i<.5));b++);}}return t}const Nr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),va=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),xa=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Wr(e,t,s,o,i,a){const l=a*a;for(const f of e){const r=f.b[0]-f.a[0],n=f.b[1]-f.a[1],c=Math.hypot(r,n);if(c<.4||Math.abs((r*o+n*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*r+(s-f.a[1])*n)/(c*c))),d=f.a[0]+r*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=l)return!0}return!1}function Or(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const l=a.b[0]-a.a[0],f=a.b[1]-a.a[1],r=l*l+f*f;if(r<.01)continue;const n=((o-a.a[0])*l+(i-a.a[1])*f)/r;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Gr(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let l=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||l<4)break;if(!f||f.bridge||f.tunnel||!Nr.has(f.roadClass)||va.has(f.highway)||va.has(f.subclass))continue;const r=Number(f.width);if(!Number.isFinite(r)||r<3.5||r>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=r*.5;for(let c=1;c<f.points.length&&a.length<96&&l>=4;c++){const u=f.points[c-1],d=f.points[c];if(!xa(u)||!xa(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const g=h/p,y=m/p,v=Math.max(1,Math.ceil(p/6));for(const x of[1,-1]){const w=-y*x,M=g*x,z=[];for(let k=0;k<v;k++){const b=k/v,S=(k+1)/v,C=(b+S)*.5,U=u[0]+h*C,P=u[1]+m*C;if(Math.max(Math.abs(U),Math.abs(P))>pt-4)continue;const j=Or(s,f,x,U,P),I=i(U+w*n,P+M*n),D=i(U+w*(n+j+4.5),P+M*(n+j+4.5)),T=i(U+w*(n+j+9),P+M*(n+j+9));if(![I,D,T].every(Number.isFinite))continue;const q=T-I,H=D-I;let L=null,X=0,Y=0;if(q>=2&&H>=.65?(L="retaining",X=n+(j>0?j+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(q*10)/10))):q<=-2&&H<=-.65&&j===0&&(L="guardrail",X=n+.36,Y=.83),!L)continue;const Z=U+w*X,de=P+M*X;if(Wr(o,Z,de,g,y,2.4))continue;const fe=z[z.length-1];fe&&fe.kind===L&&Math.abs(fe.offsetDist-X)<.35&&Math.abs(fe.t1-b)<1e-6?(fe.t1=S,fe.height=Math.max(fe.height,Y)):z.push({t0:b,t1:S,kind:L,offsetDist:X,height:Y})}for(const k of z){if(a.length>=96||l<4)break;const b=(k.t1-k.t0)*p;if(b<4)continue;const S=Math.min(b,l),C=k.t0+S/p,U=[u[0]+h*k.t0+w*k.offsetDist,u[1]+m*k.t0+M*k.offsetDist],P=[u[0]+h*C+w*k.offsetDist,u[1]+m*C+M*k.offsetDist];l-=S,a.push({a:U,b:P,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function Ms(e,t,s,o,i=[0,0],a,l=null){const f=Er(e),r=Tr(e),n=[],c=l?Gr(e,l,f,r):[];if(!f.length&&!r.length&&!c.length)return n;const u=(b,S)=>b&&b[0]*b[0]+b[1]*b[1]>4/3?Math.hypot(...b)*(S/2+.15):0,d=f.reduce((b,S)=>Math.max(b,S.width*.5+.75,u(S.normalA,S.width),u(S.normalB,S.width)),2),h=new Map,m=b=>Math.floor(b/14),p=e.full||e;let g=42e3,y=12e5;function v(b,S,C=!1,U=!1,P=!1,j=!1){const I=b.points;if(!I?.length)return;let D=1/0,T=1/0,q=-1/0,H=-1/0;for(const[Y,Z]of I)D=Math.min(D,Y),q=Math.max(q,Y),T=Math.min(T,Z),H=Math.max(H,Z);const L=S+d,X={row:b,r:S,closed:C,gate:U,building:P,road:j,cost:I.length+(b.holes||[]).reduce((Y,Z)=>Y+Z.length,0)};for(let Y=m(D-L);Y<=m(q+L);Y++)for(let Z=m(T-L);Z<=m(H+L);Z++){if(--g<0)return;const de=Y*100+Z;h.has(de)||h.set(de,[]),h.get(de).push(X)}}for(const b of p.roads||[])b.bridge||v(b,Math.min(20,b.width/2||2.5)+.33,!1,!1,!1,!0);for(const b of p.buildings||[])v(b,.32,!0,!1,!0);for(const b of e.extra||[])v(b,.32,!0,!1,!0);for(const b of p.land||[])["water","beach"].includes(b.kind)&&v(b,.3,!0);for(const b of e.gates||[])v({points:[b]},2.5,!1,!0);const x=new Set;for(const b of e.roads||[])!b.bridge&&Oe(b,i,!1)<(b.width/2)**2&&x.add(b);const w=(b,S,C,U,P,j=!1,I="walk",D=S)=>{const[T,q]=t(b);if(Math.max(Math.abs(b[0]),Math.abs(b[1]))+S>pt||Zo(e,b)||!x.has(C)&&Math.abs(T)<s/2+S+1&&Math.abs(q)<o/2+S+1)return!1;const H=I==="guardrail"||I==="retaining";for(const{row:L,r:X,closed:Y,gate:Z,building:de,road:fe,cost:le}of h.get(m(b[0])*100+m(b[1]))||[]){if(L===C||Z&&I==="walk"||j&&de)continue;if((y-=le)<0)return!1;const we=Z?(L.points[0][0]-b[0])**2+(L.points[0][1]-b[1])**2:Oe(L,b,Y),me=H&&fe?Math.max(.5,X-.33+D+.08):X+S;if(we<me*me&&!(P.length&&br(L,U,P)))return!1}return!0},M=(b,S,C,U,P,j,I,D)=>{if(w(b,S,j,I,D))return C;if(!w(b,S,j,I,D,!0))return 0;const T=b[0]-U*(C*.5+.15),q=b[1]-P*(C*.5+.15),H=(h.get(m(b[0])*100+m(b[1]))||[]).filter(X=>X.building);for(const X of H)if((y-=X.cost)<0||Oe(X.row,[T,q],!0)<.22*.22)return 0;const L=[C,1.5,1.15,.85].filter((X,Y,Z)=>X<=C&&(Y===0||Z[Y-1]-X>.05));e:for(const X of L){const Y=(X+.15)*.5,Z=T+U*Y,de=q+P*Y;for(const fe of H){if((y-=fe.cost)<0)return 0;if(Oe(fe.row,[Z,de],!0)<(Y+.12)**2)continue e}return X}return 0};let z=9e3;function k(b){const{a:S,b:C,owner:U,kind:P="walk",residential:j,side:I,normalA:D,normalB:T}=b,q=b.width??(P==="hedge"?.76:j?.5:.24),H=C[0]-S[0],L=C[1]-S[1],X=Math.hypot(H,L);if(!(X>.05))return;const Y=Math.ceil(X/1.25),Z=Q=>[S[0]+H*Q/Y,S[1]+L*Q/Y],de=P==="walk"?-L/X*(I||1):0,fe=P==="walk"?H/X*(I||1):0,le=P==="walk"&&U?xr(b,a?.get(U),t,X):[],we=Math.hypot(q/2,X/(2*Y)),me=u(D,q),ce=u(T,q),ke=me&&!w(S,me,U,0,le,!1,P,q/2),ae=ce&&!w(C,ce,U,X,le,!1,P,q/2);let W=-1,F=q;for(let Q=0;Q<=Y;Q++){if(--z<0||y<0||g<0||n.length>=420)return;const V=Q<Y&&!(Q===0&&ke)&&!(Q===Y-1&&ae)?P==="walk"?M(Z(Q+.5),we,q,de,fe,U,(Q+.5)*X/Y,le):w(Z(Q+.5),we,U,(Q+.5)*X/Y,le,!1,P,q/2)?q:0:0;if(V>0)W<0?(W=Q,F=V):V<F&&(F=V);else if(W>=0){if((Q-W)*X/Y>=Math.min(X,P==="retaining"?4.8:P==="guardrail"?3.2:P==="walk"?1.6:.8)){const ue={a:Z(W),b:Z(Q),kind:P,width:q,...b.height!=null?{height:b.height}:{},...b.agri?{agri:!0}:{},...b.stone?{stone:!0}:{},residential:j,side:I,dropA:W>0,dropB:Q<Y,...P==="walk"&&F<q-1e-6?{backLimit:F-q*.5}:{},normalA:W===0?D:null,normalB:Q===Y?T:null},pe=W*X/Y;if(le.length&&(ue.bands=le.filter(Se=>Se.hi+1.2>pe&&Se.lo-1.2<Q*X/Y).map(Se=>({lo:Se.lo-pe,hi:Se.hi-pe}))),P==="walk"&&(ue.normalA||ue.normalB)){const Se=O=>O?(H*O[0]+L*O[1])/X:0,A=I*(Se(ue.normalB)-Se(ue.normalA)),_=(Q-W)*X/Y,E=ue.backLimit??q/2;_+Math.min((-q/2-.15)*A,E*A)>.001?n.push(ue):A<0&&ue.dropA!==ue.dropB&&!ue.bands?.length&&(ue.backLimit=Math.min(E,(_-.02)/-A),n.push(ue))}else n.push(ue)}W=-1,F=q}}}for(const b of f)k(b);for(const{a:b,b:S,width:C}of n)v({points:[b,S]},C/2);for(const b of r)k(b);for(const b of c)k(b);return n}const go=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function ba(e,t){const s=[],o=new Map;for(const a of e){const l=a.width/2;if(!(l>=1.25))continue;let f=0;for(let r=1;r<a.points.length;r++){const[n,c]=a.points[r-1],[u,d]=a.points[r],h=Math.hypot(u-n,d-c);h<.01||(s.push({line:a,x:n,z:c,u,v:d,start:f,length:h,r:l,dx:(u-n)/h,dz:(d-c)/h,left:Math.min(n,u)-l,right:Math.max(n,u)+l,low:Math.min(c,d)-l,high:Math.max(c,d)+l}),f+=h)}}function i(a,l,f,r,n){const c=a.r>=go(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(l,a.length)),d=(f.r+a.r*n+.55)/r,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const y=t.get(a.line)||[];y.push([m,p]),t.set(a.line,y)}if(!c)return;const g=o.get(a.line)||[];if(d>18){let y=Math.max(-l,-d),v=Math.min(a.length-l,d);const x=a.dx*f.dx+a.dz*f.dz;if(Math.abs(x)>1e-8){const w=(a.x+l*a.dx-f.x)*f.dx+(a.z+l*a.dz-f.z)*f.dz,M=a.r*r+.55,z=(-M-w)/x,k=(f.length+M-w)/x,b=(-.55-w)*x,S=(f.length+.55-w)*x,C=(f.r+.55)*r;y=Math.max(y,Math.min(z,k),Math.min(b,S)-C),v=Math.min(v,Math.max(z,k),Math.max(b,S)+C)}v>y&&(m=Math.min(m,a.start+l+y),p=Math.max(p,a.start+l+v))}g.push([m,p]),o.set(a.line,g)}s.sort((a,l)=>a.left-l.left);for(let a=0;a<s.length;a++){const l=s[a];for(let f=a+1;f<s.length&&s[f].left<=l.right;f++){const r=s[f];if(l.line===r.line||l.high<r.low||l.low>r.high||l.r<go(l.line)&&r.r<go(r.line)&&!t||l.line.bridge===!0!=(r.line.bridge===!0))continue;const n=l.dx*r.dz-l.dz*r.dx,c=Math.abs(n);if(c<.14)continue;const u=r.x-l.x,d=r.z-l.z,h=(u*r.dz-d*r.dx)/n,m=(u*l.dz-d*l.dx)/n,p=r.r+(l.line.roadClass&&r.line.roadClass?1.2:0),g=l.r+(l.line.roadClass&&r.line.roadClass?1.2:0);if(h<-p||h>l.length+p||m<-g||m>r.length+g)continue;const y=Math.abs(l.dx*r.dx+l.dz*r.dz);i(l,h,r,c,y),i(r,m,l,c,y)}}for(const a of o.values())a.sort((l,f)=>l[0]-f[0]);return o}const Lo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Hr=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function qr(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const l=(a?.width||0)/2;if(!(!a||a.bridge===!0||Lo.has(a.roadClass)||!(l>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[r,n]=a.points[f-1],[c,u]=a.points[f],d=Math.hypot(c-r,u-n);d<.05||s.push({line:a,x:r,y:n,dx:(c-r)/d,dy:(u-n)/d,len:d,r:l})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const l=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Lo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(l)||l.length<2)return a;let r=null;for(const c of[0,l.length-1]){const u=l[c],d=l[c===0?1:c-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const g=h/p,y=m/p;let v=!1,x=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),k=M.x+M.dx*z,b=M.y+M.dy*z,S=Math.hypot(k-u[0],b-u[1]);if(S<=.05){v=!0;break}if(S>M.r+1.8)continue;const C=g*M.dy-y*M.dx;if(Math.abs(C)<.24)continue;const P=M.x-u[0],j=M.y-u[1],I=(P*M.dy-j*M.dx)/C,D=(P*y-j*g)/C,T=M.r+Math.max(2.4,f*.8);if(I<=0||I>T||D<-.8||D>M.len+.8)continue;const q=Math.max(0,Math.min(M.len,D)),H=I+Math.abs(D-q);H<w&&(w=H,x=[M.x+M.dx*q,M.y+M.dy*q])}!v&&x&&(r??=l.map(M=>[M[0],M[1]]),r[c]=x)}if(!r)return a;o=!0;const n={...a,points:r};return t?.set(a,n),n});return o?i:e}function Xr(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const r=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Lo.has(f.roadClass)||Hr.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(r>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const n=f.points.map(t);for(let c=1;c<n.length;c++){const[u,d]=n[c-1],[h,m]=n[c],p=Math.hypot(h-u,m-d);p>=1.2&&s.push({line:f,x:u,z:d,u:h,v:m,len:p,r,dx:(h-u)/p,dz:(m-d)/p})}}if(s.length<2)return[];const o=new Map,i=72;let a=null;for(let f=0;f<s.length;f++){const r=s[f];for(let n=f+1;n<s.length;n++){const c=s[n];if(r.line===c.line)continue;const u=r.dx*c.dz-r.dz*c.dx;if(Math.abs(u)<.32)continue;const h=c.x-r.x,m=c.z-r.z,p=(h*c.dz-m*c.dx)/u,g=(h*r.dz-m*r.dx)/u;if(p<-c.r*.6||p>r.len+c.r*.6||g<-r.r*.6||g>c.len+r.r*.6)continue;const y=r.x+r.dx*Math.max(0,Math.min(r.len,p)),v=r.z+r.dz*Math.max(0,Math.min(r.len,p)),x=y*y+v*v;if(a&&x>a.distance)continue;const w=Math.round(y*2)+":"+Math.round(v*2);let M=o.get(w);const z=[];if(p>1.4&&z.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:p}),r.len-p>1.4&&z.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-p}),g>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:g}),c.len-g>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-g}),!(z.length<2)){for(const k of z)k.ang=Math.atan2(k.dz,k.dx);z.sort((k,b)=>k.ang-b.ang);for(let k=0;k<z.length;k++){const b=z[k],S=z[(k+1)%z.length];if(b.line===S.line)continue;let C=S.ang-b.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const U=Math.round(b.ang*20)+":"+Math.round(S.ang*20);if(M?.corners.has(U))continue;const P=Math.sin(C),j=Math.cos(C),I=(S.r+b.r*j)/P,D=(b.r+S.r*j)/P,T=Math.min(4.6,Math.max(1.8,Math.min(b.r,S.r)*.9)),q=T/Math.tan(C/2);if(I+q>b.avail+1.2||D+q>S.avail+1.2)continue;if(!M&&(M={centre:w,distance:x,corners:new Map},o.set(w,M),o.size>i&&(o.delete(a.centre),a=null),o.size===i))for(const V of o.values())(!a||V.distance>a.distance)&&(a=V);const H=[-b.dz,b.dx],L=y+b.dx*I+H[0]*b.r,X=v+b.dz*I+H[1]*b.r,Y=L+b.dx*q,Z=X+b.dz*q,de=L+S.dx*q,fe=X+S.dz*q,le=Y+H[0]*T,we=Z+H[1]*T,me=Math.atan2(Z-we,Y-le);let ce=Math.atan2(fe-we,de-le)-me;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const ke=4,ae=[];for(let V=0;V<=ke;V++){const ue=me+ce*V/ke;ae.push([le+Math.cos(ue)*T,we+Math.sin(ue)*T])}const W=L+(y-L)*.12,F=X+(v-X)*.12,Q=b.r<=S.r?b.line:S.line,ve=[];for(let V=0;V<ke;V++)ve.push([[W,.1192,F],[ae[V][0],.1192,ae[V][1]],[ae[V+1][0],.1192,ae[V+1][1]]]);M.corners.set(U,{line:Q,tris:ve})}}}}const l=[];for(const f of[...o.values()].sort((r,n)=>r.distance-n.distance))if(l.length+f.corners.size<=i&&l.push(...f.corners.values()),l.length===i)break;return l}function ks(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,l]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),r=Math.min(1,(l-t)/s);r<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=r:o.push([Math.max(i,f),r,0]),i=r)}return i<1&&o.push([i,1,1]),o}function Ss(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],l=e[o-1],f=e[o+1],r=i-l[0],n=a-l[1],c=f[0]-i,u=f[1]-a,d=Math.hypot(r,n),h=Math.hypot(c,u);if(Math.min(d,h)<.01)continue;const m=1+(r*c+n*u)/(d*h);m<.5||t*Math.abs(r*u-n*c)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(r/d+c/h)/m])}return s}const Yr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Kr(e,t,s){const o=e.points;if(e.bridge||!Yr.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const l=[o[0]];let f=0;for(let r=1;r<o.length-1;r++){const n=o[r],[c,u]=n,d=c-o[r-1][0],h=u-o[r-1][1],m=o[r+1][0]-c,p=o[r+1][1]-u,g=Math.hypot(d,h),y=Math.hypot(m,p);f+=g;const v=Math.atan2(d*p-h*m,d*m+h*p),x=Math.abs(v);if(x<.045||x>1.96||Math.min(g,y)<.85){l.push(n);continue}const w=Math.tan(x/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(g,y)/w,Math.min(3.4,i*.29)/(1-Math.cos(x/2))),z=M*w,k=Math.max(3,Math.ceil(x/.063));if(M<a+3.2||k>s.left||t?.some(([j,I])=>j<f+z&&I>f-z)){l.push(n);continue}const b=d/g,S=h/g,C=Math.sign(v),U=c-b*z,P=u-S*z;l.push([U,P]);for(let j=1;j<k;j++){const I=x*j/k,D=M*Math.sin(I),T=C*M*(1-Math.cos(I));l.push([U+b*D-S*T,P+S*D+b*T])}l.push([c+z*m/y,u+z*p/y]),s.left-=k}return l.push(o.at(-1)),l.length===o.length?e:{...e,points:l}}function _o(e){const t=gr(e),s=new Map,o=qr(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,l=ba(i.roads,a),f={left:640},r=i.roads.map((c,u)=>{const d=Kr(c,a.get(c),f);return d!==c&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:l};const n={...t,roads:r};return t.full&&(n.full={...t.full,roads:t.full.roads.map(c=>s.get(c)||c)}),{visual:n,junctions:ba(r)}}const Et=1024,vo=Et/2;let ya;function $r(){const e=new Uint8Array(Et*Et*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let l=function(n,c,u,d,h,m){const p=Math.cos(h),g=Math.sin(h),y=Math.ceil(Math.abs(p*u)+Math.abs(g*d)),v=Math.ceil(Math.abs(g*u)+Math.abs(p*d)),x=1/(u*u),w=1/(d*d);for(let M=Math.max(4,Math.floor(c)-v);M<=Math.min(vo-5,c+v);M++){const z=M-c;for(let k=Math.max(4,Math.floor(n)-y);k<=Math.min(vo-5,n+y);k++){const b=k-n,S=p*b+g*z,C=p*z-g*b;if(S*S*x+C*C*w>1)continue;const U=(a+M*Et+k)*4;m&&M>(i?54:88)?(e[U]=Math.min(225,Math.max(e[U],m*(C>0?1.04:.84))),e[U+2]=255):m||(e[U+1]=255),e[U+3]=255}}},f=function(n,c,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;if(l(n+p*.5,c+g*.5,d*.56,h,u,0),n+=p,c+=g,m>0){const y=(s()-.5)*.52+(Math.PI/2-u)*.28;for(let v=-1;v<=1;v++){const x=u+y+v*(.48+s()*.6),w=v===0?.75+s()*.12:.55+s()*.24;f(n-v*v*p*.19,c-v*v*g*.19,x,d*w,h*.7,m-1)}}if(m<=2){const y=76+s()*66+.035*c;for(let v=0;v<(m?9:19);v++){const x=s()*6.283,w=Math.sqrt(s())*(m?16:27),M=3.2+s()*4.8;l(n+Math.cos(x)*w,c+Math.sin(x)*w,M,M*(.34+.28*s()),x+s()*.8,y*(.58+s()*.58))}}},r=function(n,c,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;l(n+p*.5,c+g*.5,d*.55,h,u,0);const y=n+p,v=c+g;if(m>0){const x=m>=3?3:2;for(let w=0;w<x;w++){const M=(w+.35)/x,z=n+p*M,k=c+g*M;for(const b of[-1,1]){const S=u+b*(.72+.28*s())+(s()-.5)*.18;r(z,k,S,d*(.54-.12*M)*(1+.18*s()),h*.66,m-1)}}r(y,v,u+(s()-.5)*.16,d*(.64+.1*s()),h*.72,m-1)}if(m<=2){const x=68+s()*58+.032*v,w=m?14:26;for(let M=0;M<w;M++){const z=u+(s()-.5)*2.35,k=Math.sqrt(s())*(m?14:23),b=5.5+s()*6.5;l(y+Math.cos(z)*k,v+Math.sin(z)*k,b,b*(.14+.09*s()),z,x*(.54+s()*.54))}}};const i=o>=2,a=vo*((o&1)+(o>>1)*Et);if(i){r(256,10,1.57+(s()-.5)*.08,132,6.5,4);for(const n of[-1,1])r(256,52,1.57+n*(.78+.22*s()),92+s()*16,4.2,3)}else{f(256,6,1.57+(s()-.5)*.2,115,6,5);for(const n of[-1,1])f(256,56,1.57+n*(.64+.34*s()),85+s()*15,4,4)}}return e}function zs(){ya??=$r();const e=new an(ya,Et,Et);return e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=Ct,e.needsUpdate=!0,e}const Zr=new De(7231815),Jr=new De(7886916),Qr=[4877107,5798203,4152878,5337399].map(e=>new De(e)),el=[3694395,4549955,3167542].map(e=>new De(e)),xo=2*Math.PI,Vo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function To(e,t,s,o,i,a,l,f=0,r=null){const{pos:n,rgb:c,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=r===!0||p()<(l?.46:.24)&&r!==!1,y=g?el:Qr,v=y[Math.floor(p()*y.length)],x=g?Jr:Zr,w=o*(g?3.35+.75*p():2.78+.82*p()),M=a+xo*p();e.shadows.push({x:t,z:s,r:o,h:w,evergreen:g});function z(C,U,P,j,I,D,T,q,H,L,X){return n.push(t+C,f+U,s+P),u.push(j,I,D),c.push(T.r*q,T.g*q,T.b*q),d.push(H,L,X),n.length/3-1}function k(C){h.push(C,C+1,C+2,C+2,C+3,C)}const b=n.length/3,S=g?w*.82:w*.68;for(let C=0;C<6;C++){const U=M+C*xo/6,P=Math.cos(U),j=Math.sin(U);z(.072*o*P,0,.072*o*j,P,0,j,x,.52,C,0,-1),z((g?.018:.022)*o*P,S,(g?.018:.022)*o*j,P,0,j,x,.82,C,S,-1);const I=b+C*2,D=b+(C+1)%6*2;h.push(I,I+1,D,I+1,D+1,D)}for(let C=0;C<10;C++){const U=M+2.39996*C,P=Math.cos(U),j=Math.sin(U),I=C/9,D=g?w*(.18+.54*I):w*(.245+.21*I),T=g?.76*(1-.74*I)+.05:.72*(1-I)+.13*p(),q=o*Math.sqrt(Math.max(.04,1-T*T))*(g?.62*(1-.42*I):.92),H=g?Math.min(w*1.02,D+w*(.28-.08*I)+.06*w*(p()-.5)):w*(.7+.31*I+.19*(p()-.5)),L=o*T;if(C<5){const Z=n.length/3;for(let de=0;de<3;de++){const fe=U+xo*de/3,le=Math.cos(fe),we=Math.sin(fe);z(o*.042*le,D,o*.042*we,le,0,we,x,.66,de,D,-1)}z(P*L*.72,D+(H-D)*.72,j*L*.72,P,0,j,x,.72,1,H,-1),h.push(Z,Z+1,Z+3,Z+1,Z+2,Z+3,Z+2,Z,Z+3)}const X=(g?2:0)+Math.floor(p()*2),Y=(l?.78:.86)*(.72+.28*p());k(n.length/3);for(const[Z,de]of[[-1,0],[1,0],[1,1],[-1,1]]){const fe=g&&de>0?.52:1,le=P*L*de-j*q*Z*fe,we=j*L*de+P*q*Z*fe,me=(X%2+.5+.496*Z)*.5,ce=(Math.floor(X/2)+.004+.992*de)*.5,ke=Math.min(.92,Y*(.34+.48*de+.12*I));z(le,D+(H-D)*de,we,P*.82-j*Z,-.12+.78*de,j*.82+P*Z,v,ke,me,ce,g?1:0)}}}function No(e,t,s,o){if(!s.pos.length)return;const i=new mt;for(const[r,n]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(r,new Ge(n,3));i.setIndex(s.index);const a=new _t({side:Nt,vertexColors:!0}),l=zs();a.addEventListener("dispose",()=>l.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v2",a.onBeforeCompile=r=>{r.uniforms.seasonTint={value:o},r.uniforms.sprays={value:l},r.uniforms.leafSeason=e.userData.leafSeason,r.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const f=new lt(i,a);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(f)}const tl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},nl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),ol=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),al=new Set(["motorway","trunk","primary","secondary","tertiary"]),sl=new Set(["driveway","parking_aisle","alley"]);function Cs(e={}){const t=e.roadClass,s=t==="track",o=ol.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,l]=tl[nl.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),r=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=al.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||sl.has(e.service),m=a===1&&!(r>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&r<2,p=!!e.tracktype&&!n&&r<2,g=t==="service"&&r<2;let y=0;!f&&!o&&!s&&!h&&!m&&!p&&!g&&r!==1&&(r>=2?y=!n&&!u&&d>0&&d<4.5?0:r:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?y=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):y=2));const v=y?u?2:1:0;return{surface:a,base:l,natural:f,track:s,walk:o,lanes:y,flow:v,centerline:y>=2&&v===1,edgeLine:y>=2&&(d>=5||n)}}function il(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:l,flow:f}=Cs(e),r=new De(s);t===0&&!e.surface&&(i||a)&&r.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,c=n<.45?r.clone().multiplyScalar(.69):new De(8948104);return{paving:r,curb:c,margin:n,info:[t,l,f,a?2:i?1:0]}}function rl(){const e=[];return{startRoad(t,s){const o=il(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:l}=e[i],f=e[i+1]?.first??s;for(let r=a;r<f;r++)o.set(l,r*4)}t.setAttribute("roadInfo",new Qa(o,4)),e.length=0}}}const ll=`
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
`,cl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],fl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ul(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=cl.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,l,f,r]=s[0];return{id:o,shell:i,accent:a,roof:l,stripe:f,signHeight:r,rise:1,...fl.get(t)}}function Yn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function dl(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[a],r=e[i][0]-l,n=e[i][1]-f,c=Math.hypot(r,n),u=Yn(c);if(u<6||u>=16||Math.abs(r*t+n*s)>=c*.4)continue;const d=Math.sign(r*s-n*t),h=d*((l+r*.5)*t+(f+n*.5)*s)+c*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const hl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],pl=[8424592,9606806,7572872,8750981,9605258],rt=e=>e-Math.floor(e),wa=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Ma=[11779783,14209472,5600922,10661817,6587043],ml=[4023178,5858672,8359062,4287326],gl=[9656905,8281418,10252884],vl=[14275267,13353131,13816524],xl=[4936024,8277308,4152954,7107191],bl=[12696496,11183257,7764865,9335139,11906721],yl=[7830913,8685704,7173241],wl=[13813942,13221545,10841435],Ml=[6187891,7886410],kl=[9195843,8214346,12170151],Sl=[4935767,7030846],zl=[13025975,11647681,10331821],Cl=[4023174,4287317,8014911];function Al(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(rt(t*17.31)*f.length))],l=f=>f[Math.min(f.length-1,Math.floor(rt(t*11.73)*f.length))];if(e===Be.factory||e===Be.warehouse){const f=e===Be.warehouse?Math.floor(rt(t*13.7)*4):Math.floor(rt(t*17.31)*Ma.length);return{shell:Ma[f],roof:l(ml)}}if(e===Be.house){const f=rt(t*3.7)<.52;return{shell:a(f?gl:vl),roof:l(xl)}}return e===Be.shop?{shell:a(bl),roof:l(yl)}:e===Be.school?{shell:a(wl),roof:l(Ml)}:e===Be.religious?{shell:a(kl),roof:l(Sl)}:e===Be.greenhouse?{shell:13293272,roof:12372686}:e===Be.barn?{shell:a(zl),roof:l(Cl)}:e===Be.civic?{shell:a([12894391,11843772,12365730]),roof:l([7239808,8159877])}:{shell:s,roof:o}}const Wo=1e-9,As=e=>e>=17-Wo;function jl(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!As(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let l=1/0,f=-1/0,r=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;l=Math.min(l,m),f=Math.max(f,m),r=Math.min(r,p),n=Math.max(n,p)}const c=f-l,u=n-r;return u>=8-Wo&&o>=c*.85-Wo&&Math.abs(Rt(e))>=1.8*c*u?o:0}function Ul(e,t,s){let o=1/0,i=1/0,a=0,l=1,f=0;for(let g=0,y=e.length-1;g<e.length;y=g++){const[v,x]=e[g],w=v-e[y][0],M=x-e[y][1];o=Math.min(o,v),i=Math.min(i,x);const z=Math.hypot(w,M);if(!z||z<a)continue;const k=w<0||w===0&&M<0?-1:1,b=w*k/z,S=M*k/z;(z>a||b>l||b===l&&S>f)&&(a=z,l=b||0,f=S||0)}const r=rt(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=rt(r*23.37),c=jl(e,s,t,a,l,f),u=s?.residential?5:c?4:s?.floors?1:t<10&&As(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(rt(r*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:pl[Math.floor(rt(r*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*rt(r*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const M of s.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const y=ul(s.sign);if(y)return{kind:u,seed:rt(g*.61803398875),pitch:3.8,levels:p,ux:l,uy:f,design:y,shell:y.shell,accent:y.accent,roof:y.roof};const[v,x,w]=wa[g%wa.length];return{kind:u,seed:rt(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:v,accent:x,ux:l,uy:f}}return s?.levels?{kind:u,seed:r,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:l,uy:f}:{kind:u,seed:r,pitch:m,levels:p,roof:h,shell:hl[u-1][d],ux:l,uy:f,hall:c}}const Pl=`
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
`,Bl=`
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
`;function Rl(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const r=new Ko({vertexColors:!0,side:Nt,roughness:f?.98:.8});return r.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",r.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?ll:Pl)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Bl}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},r},a=i(!0),l=i(!1);return{road:a,wall:l,...rl(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),l.dispose()}}}function js(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const l=new Zn(i),f=new Yo({map:l,transparent:!0,depthWrite:!1,color:924456}),r=new lt(new nn(o,o),f);r.position.y=.145,r.rotation.x=-Math.PI/2,r.renderOrder=4,r.userData.siteBackdrop=!0,r.userData.__noGtao=!0;let n="",c;function u(d,h,m,p){c=[d,h,m,p];const[g,y,v]=m?.dir||[.42,.76,-.35],x=-g/Math.max(y,.26),w=-v/Math.max(y,.26),M=[x.toFixed(2),w.toFixed(2),h,d,p].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:k,owner:b}of e){if(b?.mesh?.visible===!1)continue;const S=x*k,C=w*k;for(let U=0,P=z.length-1;U<z.length;P=U++){const[j,I]=z[P],[D,T]=z[U];(D-j)*C-(T-I)*S<=0||(a.moveTo(j,I),a.lineTo(D,T),a.lineTo(D+S,T+C),a.lineTo(j+S,I+C),a.closePath())}}a.fill();for(const{x:z,z:k,r:b,h:S,evergreen:C}of t){const U=x*S*.66,P=w*S*.66;if(!(Math.abs(z)>o/2+30||Math.abs(k)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,k,.46*b,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:d==="clear"?.117:.057)*(p==="winter"&&!C?.3:1);for(let j=0;j<5;j++){const I=j*2.4+z,D=j?.43*b:0;a.beginPath(),a.arc(z+U*(.83+.09*j)+D*Math.cos(I),k+P*(.83+.09*j)+D*Math.sin(I),b*(j?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:k}of e)if(k?.mesh?.visible!==!1){a.beginPath();for(const[b,S]of z)a.lineTo(b,S);a.closePath();for(const[b,S]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=b,a.globalAlpha=S,a.stroke()}l.needsUpdate=!0}}return{mesh:r,paint:u,refresh(){c&&(n="",u(...c))},dispose(){r.geometry.dispose(),f.dispose(),l.dispose()}}}const dt=256;let ka;function Dl(){const e=new Uint8Array(dt*dt*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*dt,a=s()*dt,l=4+s()*9,f=115+s()*112,r=40+155*s();for(let n=Math.floor(a-l);n<=a+l;n++)for(let c=Math.floor(i-l);c<=i+l;c++){const u=(c-i)/l,d=(n-a)/l,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+dt)%dt*dt+(c+dt)%dt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=r}}return e}function Us(){ka??=Dl();const e=new an(ka,dt,dt);return e.wrapS=e.wrapT=Mn,e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=Ct,e.needsUpdate=!0,e}const Sa={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ps(e,t){const s=new Qe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:l})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Sa[a]||Sa.summer),l==="snow"?s.lerp(new Qe(1.16,1.18,1.22),.42):l==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=Us(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Bs=1520,ht=1024,gn=ht/Bs,bo=new WeakMap;function Fl(e){const t=new Uint8Array(ht*ht);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*gn*.5));for(let l=1;l<o.length;l++){let[f,r]=o[l-1],[n,c]=o[l];const u=Math.abs(n-f)<Math.abs(c-r);u&&([f,r]=[r,f],[n,c]=[c,n]),f>n&&([f,r,n,c]=[n,c,f,r]);const d=(n-f)*gn,h=(c-r)*gn;if(!(d>0))continue;const m=d*d+h*h;f=f*gn+(ht-1)/2,r=r*gn+(ht-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),g=Math.min(ht-1,f+d+a+1);for(let y=p;y<=g;y++){const v=r+h*Math.min(1,Math.max(0,(y-f)/d)),x=(a+1)*1.415,w=Math.max(0,Math.ceil(v-x)),M=Math.min(ht-1,v+x);for(let z=w;z<=M;z++){if(--s<0)return null;const k=Math.max(0,Math.min(1,((y-f)*d+(z-r)*h)/m)),b=Math.sqrt((y-f-d*k)**2+(z-r-h*k)**2),S=u?y*ht+z:z*ht+y;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-b))))}}}}return t}function Il(e){if(!e?.length)return null;bo.has(e)||bo.set(e,Fl(e));const t=bo.get(e);if(!t)return null;const s=new an(t,ht,ht,es);return s.generateMipmaps=!0,s.minFilter=Tt,s.magFilter=Ct,s.needsUpdate=!0,s}function El(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),l=s*Math.PI/180,f=Math.cos(l),r=Math.sin(l),n=t?.coverGrid;if(n)for(let c=0;c<i.count;c++){const u=i.getX(c),d=i.getY(c),h=o[0]+u*f+d*r,m=o[1]-u*r+d*f;a[3*c]=Math.round(Dt(n,h,m)*255),a[3*c+1]=Math.round(Dt(n,h,m,"field")*255),a[3*c+2]=Math.round(Dt(n,h,m,"grass")*255)}e.setAttribute("siteCover",new sn(a,3,!0))}function Ll(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const l=Math.floor(a/o),f=a%o,r=t.getZ(a),n=t.getX(a),c=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const y=d*(p===0?1:p===1?3:8),v=a+y*o,x=a+y;l+y>=0&&l+y<i&&(h=Math.max(h,(t.getZ(v)-r)/Math.abs(t.getX(v)-n))),f+y>=0&&f+y<o&&(m=Math.max(m,(t.getZ(x)-r)/Math.abs(t.getY(x)-c)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new sn(s,1,!0))}const za={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ca={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},_l=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Vl=`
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
    float street=texture2D(siteRoad,en/${Bs}.+.5).r;
    float tail=smoothstep(${pt-12}.,${pt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${ji}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Ui).toFixed(3)};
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
`;function Tl(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:l,weather:f="clear",season:r="summer",night:n,sun:c,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();Ll(a);const g=Il(i?.distantRoads),y=Us(),v=d*Math.PI/180,x=new Float32Array([Math.cos(v),Math.sin(v),...h]),w=S=>{const C=new De(S);return f==="snow"&&C.lerp(new De(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new De(3687519)),{value:C}},[M,z,k,b]=(za[r]||za.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(S,C){m.onBeforeCompile.call(this,S,C),Object.assign(S.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:l||null},siteSand:w(14929832),siteGrid:{value:x},siteFoliage:{value:y},siteNoise:{value:o},sitePad:{value:new Bt(t/2,s/2)},siteSunDir:u||{value:new Qe(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:k,siteSoil:b,siteHaze:{value:new De(rs(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:Ca[f]??Ca.clear}}),S.vertexShader=_l+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=Vl+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),y.dispose(),p.dispose()}}const on=480,Aa=32;function Rs(e,t){const s=[0];for(let o=t;o<e&&o<=on;o+=t)s.push(o);for(let o=on+Aa;o<e&&o<=2080;o+=Aa)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function ja(e,t,s,o){if(!e?.length)return null;const i=Rs(2112,o),a=i.length,l=new Uint8Array(a*a),f=r=>{let n=0,c=a-1;for(;c-n>1;){const u=n+c>>1;i[u]<=r?n=u:c=u}return n};for(const r of e){const n=Array.from({length:a},()=>[]);for(const c of[r.points,...r.holes||[]]){if(!c?.length)continue;let[u,d]=Vt(c.at(-1),s,t);for(const h of c){const[m,p]=Vt(h,s,t),g=Math.min(d,p),y=Math.max(d,p),v=x=>d===p?u:u+(m-u)*(x-d)/(p-d);for(let x=f(g),w=f(y);x<=w;x++){const M=i[x];g<=M&&M<y&&n[x].push(v(M));const z=d===p?u:v(Math.max(g,M)),k=d===p?m:v(Math.min(y,i[x+1]));if(Math.max(z,k)<i[0]||Math.min(z,k)>i.at(-1)||g>i.at(-1)||y<i[0])continue;const b=f(Math.min(z,k)),S=f(Math.max(z,k))+1;for(let C=b;C<=S;C++)l[x*a+C]=l[(x+1)*a+C]=1}u=m,d=p}}n.forEach((c,u)=>{c.sort((d,h)=>d-h);for(let d=1;d<c.length;d+=2){const h=f(c[d-1]),m=f(c[d]);for(let p=h;p<=m;p++)i[p]>=c[d-1]&&i[p]<=c[d]&&(l[u*a+p]=1)}})}return(r,n)=>!!l[f(n)*a+f(r)]}function Nl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,l,f=!1)=>{const r=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-l)*s/(e.north-e.south));if(r<0||r>=s||n<0||n>=s)return!1;const c=4*(r+n*s),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function Ua(e,t){const s=new Map,o=l=>Math.floor(l/48);function i(l,f=0,r=!1){if(!l.points?.length)return;let n=1/0,c=1/0,u=-1/0,d=-1/0;for(const[p,g]of l.points)n=Math.min(n,p),u=Math.max(u,p),c=Math.min(c,g),d=Math.max(d,g);const h=f+5,m={item:l,radius:f,road:r};for(let p=o(Math.max(n-h,e[0]-t));p<=o(Math.min(u+h,e[0]+t));p++)for(let g=o(Math.max(c-h,e[1]-t));g<=o(Math.min(d+h,e[1]+t));g++){const y=p*1e4+g;s.has(y)||s.set(y,[]),s.get(y).push(m)}}return{add:i,blocked:(l,f)=>s.get(o(l[0])*1e4+o(l[1]))?.some(({item:r,radius:n,road:c})=>Oe(r,l,!c)<(n+f+.65)**2)}}function Oo(e,t=qs){const s=new _t({color:e,side:t});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function Wl(e){const t=Oo(16777215),s=t.onBeforeCompile,o=zs();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v2":"horizon-crowns-v3",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:o},i.uniforms.canopyRange={value:e||3200},e&&(i.fragmentShader=i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),i.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},t}function Ol({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a=0,d:l=0,atlas:f,renderer:r,season:n,weather:c}={}){const u=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||u>=2||r?.capabilities?.maxTextureSize<1024)return null;const d=u>0||r?.capabilities?.maxTextureSize<2048,h=e.full||e,m=[...h.roads||e.roads||[],...e.distantRoads||[]],p=(e.forestLots||[]).filter(A=>A?.points?.length),g=[...new Set([...h.land||[],...e.land||[]])],y=[...g.filter(A=>A.kind==="wood"&&A.points?.length),...p],v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],x=!!(s?.connected&&typeof t?.elevation=="function"),w=x&&v.length>0||p.length>0,{add:M,blocked:z}=Ua(i,x?1800:601),k=Ua(i,x?1800:601);for(const A of g)A.kind==="field"&&k.add(A,2);const b=(A,_)=>Dt(e.coverGrid,...A,"field")>.4||k.blocked(A,_);for(const A of v)M(A);for(const A of[...g,...e.distantBeach||[],...t?.coast||[]])(!A.kind||A.kind==="water"||A.kind==="beach"||A.ocean)&&M(A,3);for(const A of m)M(A,(A.width||5)/2,!0);const S=A=>Vt(A,o,i),C=([A,_])=>Math.hypot(A-i[0],_-i[1]),U=(A,_,E=600,O=140+_)=>{if(C(A)<O||C(A)>E-_||Zo(e,A)||z(A,_))return;const[K,oe]=S(A);if(Math.abs(K)<a/2+_+15&&Math.abs(oe)<l/2+_+15)return;const se=s?.(K,oe)??0;if(Number.isFinite(se))return[K,se,oe]},P=new rn,j=[],I=[],D=[],T=[],q=[];P.name="원경 · 수목과 전주 위치 추정",P.position.set(a/2,0,l/2),P.scale.x=-1,P.userData.siteBackdrop=!0;let H=419;const L=()=>(H=H*16807%2147483647)/2147483647,X=Nl(f?.far),Y=n==="winter"?[6840916,5726544,6249549]:n==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],Z=[3826754,4550988,3365435,4880208],de=()=>{const A=Math.floor(j.length/2)%2===1,_=A?Z:Y;return{isConifer:A,color:new De(_[Math.floor(L()*_.length)]).multiplyScalar(.82+L()*.2)}},fe=d?w?880:245:w?3e3:680,le=f?.far,we=(A,_)=>!!(le&&A>=le.west&&A<=le.east&&_>=le.south&&_<=le.north),me=(A,_)=>{if(!s)return 0;const[E,O]=S([A,_]),K=s(E+12,O),oe=s(E-12,O),se=s(E,O+12),ie=s(E,O-12);return[K,oe,se,ie].every(Number.isFinite)?Math.hypot(K-oe,se-ie)/24:0},ce=(A,_)=>{if(!s)return 0;const[E,O]=S([A,_]),K=s(E,O);return Number.isFinite(K)?K:0},ke=(A,_)=>{const E=me(A,_)>=.12;return!!(Dt(e.coverGrid,A,_)>.5||X?.(A,_,E)||Math.max(Math.abs(A),Math.abs(_))<620&&y.some(O=>Oe(O,[A,_],!0)===0)||w&&!we(A,_)&&E&&ce(A,_)>12&&Dt(e.coverGrid,A,_,"field")<.3)},ae=w?24:9;function W(A,_=600){if(q.length>=fe)return;const E=_>600&&C(A)>480,O=(E?2.75:2.15)+L()*(E?2.45:2.1),K=U(A,O,_);if(!K||b(A,O)||q.some(N=>(A[0]-N[0])**2+(A[1]-N[1])**2<(_>600?ae:9)))return;q.push(A);const{isConifer:oe,color:se}=de(),[ie,B,G]=K,ee=O*(oe?2.8+L()*1.35:2.3+L()*1.35),ne=L()*Math.PI*2;j.push([ie,B+ee*.5,G,O*(oe?1.82:2.12),ee,1,ne,se]),_<=600&&I.push([ie,B+ee*.17-.3,G,.2,ee*.35+.6,.2,ne,4932411])}if(x&&(X||e.coverGrid?.length||p.length)){const A=d?84:160,_=Math.floor(fe*.8);for(let E=0;E<A&&q.length<_;E++){const O=E*(d?31:61)%A*2*Math.PI/A,K=Math.cos(O),oe=Math.sin(O);let se=-1/0,ie;const B=[];for(let ee=180;ee<1740;ee+=d?60:32){const ne=[i[0]+ee*K,i[1]+ee*oe];if(!ke(...ne))continue;const N=U(ne,6,1800);if(!N)continue;const te=(N[1]+10)/ee;te>se&&(se=te,ie=ne),w&&ee<1580&&N[1]>8&&B.length<11&&me(...ne)>=.105&&B.push(ne)}const G=ie?[ie,...B]:B;for(const ee of G){const ne=ee===ie?d?3:4:d?1:2;for(let N=0;N<ne&&q.length<_;N++){const te=(N-(ne-1)/2)*8,re=L()*10-5,J=[ee[0]-oe*te+K*re,ee[1]+K*te+oe*re];if(!ke(...J)||b(J,6))continue;const Me=U(J,6,1800);if(!Me)continue;const{isConifer:ze,color:xe}=de(),[Ce,ye,je]=Me,Te=11.5+L()*10;j.push([Ce,ye+Te*.45,je,(ze?7.8:9.4)+L()*2.8,Te,1,0,xe]),q.push(J)}}}}const F=q.length,Q=w?3800:2300;if(X||y.length||e.coverGrid?.length)for(let A=0;A<Q&&q.length<fe;A++){const _=A*2.39996323,E=145+450*L(),O=i[0]+E*Math.cos(_),K=i[1]+E*Math.sin(_);if(!ke(O,K))continue;const oe=3+Math.floor((w?9:7)*L());for(let se=0;se<oe;se++){const ie=O+L()*34-17,B=K+L()*24-12;ke(ie,B)&&W([ie,B])}}if(w)for(let A=0;A<5400&&q.length<fe;A++){const _=(A+317)*2.39996323,E=220+1360*Math.sqrt(L()),O=i[0]+E*Math.cos(_),K=i[1]+E*Math.sin(_);if(me(O,K)<.1||ce(O,K)<=8||!ke(O,K))continue;const oe=2+Math.floor(4*L());for(let se=0;se<oe&&q.length<fe;se++){const ie=O+L()*36-18,B=K+L()*36-18;me(ie,B)>=.095&&ke(ie,B)&&W([ie,B],1650)}}for(const A of Ro(m)){if(T.length>=(d?28:70))break;const _=A.width||5;if(A.bridge||A.tunnel||A.ramp||A.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(A.roadClass)||_<2||_>17||!A.points?.length)continue;let E=cs;for(let O=1;O<A.points.length;O++){const[K,oe]=A.points[O-1],se=A.points[O][0]-K,ie=A.points[O][1]-oe,B=Math.hypot(se,ie);if(B>0&&B<3e3){for(;E<B&&!(T.length>=(d?28:70));E+=fs){const G=ds(_),ee=[K+(E*se-G*ie)/B,oe+(E*ie+G*se)/B];if(C(ee)+Po<=us)continue;const ne=U(ee,Po,600,0);if(!ne||T.some(ze=>Math.hypot(ze[0]-ee[0],ze[1]-ee[1])<28))continue;T.push(ee);const[N,te,re]=ne,J=10.9+.9*Math.sin(ee[0]+ee[1]),Me=Math.PI/2-Math.atan2(ie,se)-o*Math.PI/180;D.push([N,te+J*.5-.35,re,.34,J+.7,.34,Me,7960171]),I.push([N,te+J-.6,re,2.3,.22,.22,Me,5262920])}E-=B}}}function ve(A,_){A.name=_,A.userData.siteBackdrop=A.userData.__noGtao=!0,A.onBeforeRender=(E,O,K)=>{A.geometry.setDrawRange(0,K.matrixWorld.elements[13]>=56?0:1/0)},P.add(A)}function V(A,_,E,O=Oo(16777215)){const K=new Qt(_,O,A.length),oe=new $o,se=new De;A.forEach(([ie,B,G,ee,ne,N,te,re],J)=>{oe.position.set(ie,B,G),oe.scale.set(ee,ne,N),oe.rotation.y=te,oe.updateMatrix(),K.setMatrixAt(J,oe.matrix),K.setColorAt(J,se.set(re))}),ve(K,E)}const ue={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};j.length&&V(j,new nn,"원경 수관",Wl(x?ue[c]??ue.clear:0)),D.length&&V(D,new Uo(.5,.5,1,16),"원경 전주 몸통"),I.length&&V(I,new jo,"원경 줄기와 전주");const pe=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),Se=[];for(const A of v){if(Se.length>(d?3500:9600))break;if(pe.has(A)||!(A.height>0&&A.height<=650)||!A.points?.length||A.points.some(oe=>C(oe)<140||C(oe)>600))continue;const _=xt(A,S,96);if(!_)continue;const E=_.rings.flat(),O=E.map(([oe,se])=>s?.(oe,se)??0),K=O.reduce((oe,se)=>oe+se,0)/O.length+Number(A.height);if(!(!Number.isFinite(K)||Math.max(...O)>=K)){for(const oe of _.faces)for(const se of oe)Se.push(E[se][0],K,E[se][1]);for(const oe of _.rings)for(let se=0;se<oe.length;se++){const[ie,B]=oe[se],[G,ee]=oe.at(se-1),ne=Math.min(s?.(ie,B)??0,s?.(G,ee)??0)-.5;Se.push(ie,ne,B,ie,K,B,G,K,ee,ie,ne,B,G,K,ee,G,ne,ee)}pe.add(A)}}if(Se.length){const A=new mt;A.setAttribute("position",new Ge(Se,3)),A.computeVertexNormals(),ve(new lt(A,Oo(10328718,Nt)),"원경 미표시 건물")}return P.children.length?(P.userData.detailCounts={trees:q.length,poles:T.length,ridgeTrees:F},{group:P,dispose(){P.removeFromParent();for(const A of P.children)A.dispose?.(),A.geometry.dispose(),A.material.dispose();P.clear()}}):null}function Gl(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let l,f;const r={minimum:-1/0,ground:0};return(n,c)=>{if(n===l&&c===f||(l=n,f=c,r.minimum=-1/0,r.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(c)))return r;const u=n<0?-1:1,d=c<0?-1:1;let h=o-(n<0?1:0),m=i-(c<0?1:0),p=0;function g(y,v){r.minimum=Math.max(r.minimum,(v-.2)/y+1.7),y===1&&(r.ground=v)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const y=n===0?1/0:e[n>0?h+1:h]/n,v=c===0?1/0:t[c>0?m+1:m]/c,x=Math.min(y,v,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,k=s.getZ(z),b=s.getZ(z+a+1),S=n/w-c/M;if(S!==0){const j=(e[h]/w-t[m]/M)/S;j>p&&j<x&&g(j,k+(b-k)*(n*j-e[h])/w)}const C=(n*x-e[h])/w,U=(c*x-t[m])/M,P=s.getZ(z+(C>U?a:1));if(g(x,k*(1-Math.max(C,U))+P*Math.abs(C-U)+b*Math.min(C,U)),x===1)break;y<=v&&(h+=u),v<=y&&(m+=d),p=x}return r}}const We=16,vn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Hl({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:l=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const r=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,k=1/0,b=-1/0,S=-1/0;for(const[C,U]of M.points)z=Math.min(z,C),b=Math.max(b,C),S=Math.max(S,U),k=Math.min(k,U);return{a:M,l:z-44,b:k-44,r:b+44,t:S+44}}),n=t*Math.PI/180,c=Math.cos(n),u=Math.sin(n),d=l?on/We:16,h=2*d+1,m=new Float32Array(h*h),p=l?ja(e.coast,s,t,We):null,g=l&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,y=ja(g,s,t,We);let v=0;function x(M,z){const k=Math.hypot(M,z);if(k>=2064||p?.(M,z))return 0;const b=s[0]-M*c-z*u,S=s[1]+M*u-z*c,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let U=vn((C-We)/32);if(l&&(U*=vn((2064-k)/220)),y?.(M,z)&&(U*=.12),l||(U*=vn((243-k)/55)*vn((224-Math.max(Math.abs(b),Math.abs(S)))/45)),!U)return 0;for(const{a:T,l:q,b:H,r:L,t:X}of r){if(b<q||b>L||S<H||S>X)continue;const Y=Math.sqrt(Oe(T,[b,S],!0));if(U=Math.min(U,vn((Y-23)/21)),U===0)break}if(!U)return 0;const P=k>2e3?2e3/k:1,j=s[0]+(b-s[0])*P,I=s[1]+(S-s[1])*P,D=e.edgeWeight?.(j,I)??1;return D?((e.surfaceElevation??e.elevation)(j,I)-f)*D*U:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const k=x(M*We,z*We);if(!Number.isFinite(k))return null;m[(M+d)*h+z+d]=k,v=Math.max(v,Math.abs(k))}if(!l&&v<.25)return null;function w(M,z){if(l&&Math.max(Math.abs(M),Math.abs(z))>=on){const I=x(M,z);return Number.isFinite(I)?I:0}const k=M/We+d,b=z/We+d,S=Math.floor(k),C=Math.floor(b);if(S<0||S>=h-1||C<0||C>=h-1)return 0;const U=k-S,P=b-C,j=S*h+C;return(1-Math.max(U,P))*m[j]+Math.min(U,P)*m[j+h+1]+(U>P?(U-P)*m[j+h]:(P-U)*m[j+1])}return l&&(w.connected=!0),w}function Pa(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=on&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let l=0;l<3;l++){const f=l===0?t:l===1?s:t-s,r=l===0?o:l===1?i:o-i,n=Math.max(f,r);for(let c=(Math.floor(Math.min(f,r)/We)+1)*We;c<n;c+=We){const u=(c-f)/(r-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function Kn(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([r])=>r!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=r=>s.flatMap(([,n])=>Array.from(n.array.subarray(r*n.itemSize,(r+1)*n.itemSize))),l=r=>{let n=0;for(let c=0;c<s.length;c++){const u=s[c][1].itemSize;for(let d=0;d<u;d++,n++)o[c].push(n===1?r[n]+t(r[0],r[2]):r[n])}};function f(r,n){if(n===3){for(let v=2;v<r.length;v++)l(r[0]),l(r[v-1]),l(r[v]);return}const c=v=>n===0?v[0]:n===1?v[2]:v[0]-v[2];let u=1/0,d=-1/0;for(const v of r)u=Math.min(u,c(v)),d=Math.max(d,c(v));const h=Math.round((u+d)/(2*We))*We;if(h<=u+1e-5||h>=d-1e-5)return f(r,n+1);const m=[],p=[];let g=r.at(-1),y=c(g)-h;for(const v of r){const x=c(v)-h;if(y*x<0){const w=y/(y-x),M=g.map((z,k)=>z+(v[k]-z)*w);m.push(M),p.push(M)}x<=0&&m.push(v),x>=0&&p.push(v),g=v,y=x}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let r=0;r<i.count;r+=3)f([a(r),a(r+1),a(r+2)],0);s.forEach(([r,n],c)=>e.setAttribute(r,new sn(new n.array.constructor(o[c]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function ql(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const l=3*s[a],f=3*s[a+1],r=3*s[a+2],n=t[r]-t[f],c=t[r+1]-t[f+1],u=t[r+2]-t[f+2],d=t[l]-t[f],h=t[l+1]-t[f+1],m=t[l+2]-t[f+2],p=c*m-u*h,g=u*d-n*m,y=n*h-c*d;for(let v=a;v<a+3;v++){const x=3*s[v];o[x]+=p,o[x+1]+=g,o[x+2]+=y}}for(let a=0;a<o.length;a+=3){const l=o[a],f=o[a+1],r=o[a+2],n=1/(Math.sqrt(l*l+f*f+r*r)||1);o[a]=l*n,o[a+1]=f*n,o[a+2]=r*n}const i=new sn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function ea(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,l=t.connected?on/We:16,f=y=>{if(t.connected)return Rs(o?Math.max(y/2,2112):y/2,We);const v=[-y/2];for(let x=-l;x<=l;x++)Math.abs(x*We)<y/2&&v.push(x*We);return v.push(y/2),v},r=f(i),n=f(a),c=[],u=[],d=[],h=n.length;function m(y,v){const x=s?y:-y,w=-v,M=c.length/3;return c.push(x,w,t(y,v)),u.push(x/i+.5,w/a+.5),M}for(const y of r)for(const v of n)m(y,v);function p(y,v,x){s?d.push(y,x,v):d.push(y,v,x)}for(let y=0;y<r.length-1;y++)for(let v=0;v<h-1;v++){const x=y*h+v,w=x+h,M=x+h+1,z=x+1,k=r[y],b=n[v],S=r[y+1],C=n[v+1];if(S-k===We&&C-b===We||Math.max(Math.abs(k),Math.abs(b),Math.abs(S),Math.abs(C))>l*We){p(x,w,M),p(x,M,z);continue}const U=We*(Math.floor(k/We)-Math.floor(b/We));if(k-C>=U||S-b<=U){p(x,w,M),p(x,M,z);continue}const P=[[x,k,b],[w,S,b],[M,S,C],[z,k,C]],j=[],I=[];for(let D=0;D<4;D++){const[T,q,H]=P[D],[,L,X]=P[(D+1)%4],Y=q-H-U,Z=L-X-U;if(Y>=0&&j.push(T),Y<=0&&I.push(T),Y*Z<0){const de=m(q+(L-q)*Y/(Y-Z),H+(X-H)*Y/(Y-Z));j.push(de),I.push(de)}}for(const D of[j,I])for(let T=2;T<D.length;T++)p(D[0],D[T-1],D[T])}const g=new mt;return g.setAttribute("position",new Ge(c,3)),g.setAttribute("uv",new Ge(u,2)),g.setIndex(d),ql(g),g.parameters={...e.parameters},o&&!s&&(g.orbitSurface=Gl(r,n,g.attributes.position)),g}function Xl(e,t,s){if(!t)return;const o=new Map;function i(l){if(!l?.isMesh||l.geometry.type!=="PlaneGeometry"||l.rotation.x!==-Math.PI/2||!l.userData.reviewGround&&!l.material.isShadowMaterial&&l.name!=="site-weather-ground"&&!(l.userData.siteBackdrop&&l.position.y===.025))return;const f=l.geometry,r=ea(f,t,!1,!!l.userData.reviewGround);let n;t.connected&&l.userData.reviewGround&&s?.grain&&l.material?.isMeshBasicMaterial&&(El(r,s),n=Tl(l,{...s,geometry:r})),o.set(l,{original:f,placed:r,reset:n}),l.geometry=r}const a=l=>i(l.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[l,{original:f,placed:r,reset:n}]of o)n?.(),l.geometry===r&&(l.geometry=f),r.dispose();o.clear()}}function Ba(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,l,f=!1)=>{const r=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-l)/(e.north-e.south));if(!(r>=0&&n>=0&&r<t&&n<t))return null;const c=4*(r+n*t),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const bn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),yo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(bn),Kt=us;function Yl({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:l,atlas:f,renderer:r,season:n,layout:c,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&l>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Gs(m),g=r?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const y=p===2||g<2048,v=y?6:12,x=y?28:64,w=B=>Vt(B,o,i),M=s||c?.level||(()=>0),z=e.full||e,k=(e.roads||[]).filter(bn),{visual:b}=_o({...e,roads:k,full:e.full&&{...z,roads:z.roads||k}}),S=Ms(b,w,a,l,i),C=yo(z.buildings,e.buildings,e.extra),U=yo(z.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(bn),j=[...U.filter(B=>B.kind==="wood"),...P],I=U.filter(B=>B.kind==="field"),D=(B,G)=>{if(!s&&!c?.level)return 0;const ee=M(B+4,G),ne=M(B-4,G),N=M(B,G+4),te=M(B,G-4);return[ee,ne,N,te].every(Number.isFinite)?Math.hypot(ee-ne,N-te)/8:0};let T=P.length>0;if(!T&&(s||c?.level))for(let B=0;B<16;B++){const G=B*Math.PI/8;if(D(85*Math.cos(G),85*Math.sin(G))>=.14){T=!0;break}}const q=y?T?108:38:T||j.length?320:180,H=[],L=[],X=[],Y=[],Z=[];function de(B,G=0,ee=!0,ne=!1){let N=1/0,te=-1/0,re=1/0,J=-1/0;for(const[xe,Ce]of B.points)N=Math.min(N,xe),te=Math.max(te,xe),re=Math.min(re,Ce),J=Math.max(J,Ce);const[Me,ze]=i;Me<N-Kt-G||Me>te+Kt+G||ze<re-Kt-G||ze>J+Kt+G||H.push({row:B,l:N-G,r:te+G,b:re-G,t:J+G,pad:G,closed:ee,fence:ne})}for(const B of[...C,...(e.distantBuildings||[]).filter(bn)])de(B,.45);for(const B of[...U,...(t?.coast||[]).filter(bn)])(!B.kind||B.ocean||["water","beach"].includes(B.kind))&&de(B,1);for(const B of yo(z.roads,b.roads,e.distantRoads))de(B,(B.width||5)/2+.45,!1);for(const B of S)de({points:[B.a,B.b]},B.width/2+.22,!1,B.kind==="fence");for(const B of e.gates||[])de({points:[B]},2.5,!1);for(const B of e.gaps||[])de({points:[[B.west,B.north],[B.east,B.north],[B.east,B.south],[B.west,B.south]]});c?.group?.traverse?.(B=>{for(const G of B.userData.treeShadows||[])L.push(G)});function fe(B,G,ee=!1,ne=!1){const[N,te]=B,[re,J]=w(B);if(Math.hypot(re,J)+G>Kt||Math.max(Math.abs(N),Math.abs(te))+G>pt||Math.abs(re)<a/2+15+G&&Math.abs(J)<l/2+15+G)return;for(const ye of H){if(N+G<ye.l||N-G>ye.r||te+G<ye.b||te-G>ye.t||ee&&ye.fence)continue;if((ye.row.points.length===1?(N-ye.row.points[0][0])**2+(te-ye.row.points[0][1])**2:Oe(ye.row,B,ye.closed))<=(ye.pad+G)**2)return}const Me=ne?.68:1;if(L.some(ye=>(ye.x-re)**2+(ye.z-J)**2<((ye.r+G)*Me+(ne?0:.28))**2))return;const ze=M(re,J);if(!Number.isFinite(ze))return;const xe=ne?1.35:.65,Ce=ne?.35:.1;for(const[ye,je]of[[G,0],[0,G],[-G,0],[0,-G]]){const Te=M(re+ye,J+je);if(!Number.isFinite(Te)||Math.abs(Te-ze)>G*xe+Ce)return}return{x:re,y:ze,z:J,r:G}}let le=0;const we=S.filter(B=>B.kind==="fence").sort((B,G)=>{const ee=((B.a[0]+B.b[0])*.5-i[0])**2+((B.a[1]+B.b[1])*.5-i[1])**2,ne=((G.a[0]+G.b[0])*.5-i[0])**2+((G.a[1]+G.b[1])*.5-i[1])**2;return ee-ne}),me=y?2.4:2;for(const B of we){if(le>=x)break;const[G,ee]=B.a,ne=B.b[0]-G,N=B.b[1]-ee,te=Math.hypot(ne,N),re=Math.max(1,Math.ceil(te/me)),J=B.height??1.4,Me=B.agri?.075:.095,ze=B.agri?4020292:5988711,xe=B.agri?6060131:9212568;for(let Ce=0;Ce<=re&&le<x;Ce++){const ye=fe([G+ne*Ce/re,ee+N*Ce/re],.12,!0);if(!ye)continue;const{x:je,y:Te,z:Ae}=ye;L.push(ye),le++,Y.push([je,Te+J*.5-.11,Ae,Me,J+.22,Me,0,ze],[je,Te+J+.02,Ae,Me*1.34,.06,Me*1.34,0,xe])}}const ce=(B,G)=>B[0]-G[0]||B[1]-G[1],ke=Ro(k);let ae=ke;ke.length===k.length?b.roads!==k&&(ae=Ro(b.roads)):ke.some(B=>B.points.length>2)&&(ae=_o({roads:ke}).visual.roads);for(const B of ae){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!["minor","service","tertiary","secondary"].includes(B.roadClass)||!(B.width>=2&&B.width<=14)||X.length>=v)continue;let G=cs,ee=0;const ne=B.points.reduce((N,te,re,J)=>re?N+Math.hypot(te[0]-J[re-1][0],te[1]-J[re-1][1]):0,0);for(let N=1;N<B.points.length&&X.length<v;N++){const[te,re]=B.points[N-1],J=B.points[N][0]-te,Me=B.points[N][1]-re,ze=Math.hypot(J,Me);if(ze>0&&ze<2e3){for(;G<ze&&X.length<v;G+=fs)if(!(ee+G<4||ne-ee-G<4)&&!(G<4&&N>1&&!Bo(B.points[N-2],B.points[N-1],B.points[N]))&&!(ze-G<4&&N+1<B.points.length&&!Bo(B.points[N-1],B.points[N],B.points[N+1])))for(const xe of[1,-1]){const Ce=xe*ds(B.width),ye=fe([te+(G*J-Ce*Me)/ze,re+(G*Me+Ce*J)/ze],Po);if(!ye||X.some($e=>Math.hypot($e.x-ye.x,$e.z-ye.z)<23))continue;const{x:je,y:Te,z:Ae}=ye,_e=8.65+.36*Math.sin(je+Ae),He=-Math.atan2(Me,J)-o*Math.PI/180+Math.PI/2;L.push(ye),X.push(ye),Y.push([je,Te+_e/2-.3,Ae,.21,_e+.6,.21,0,10328462,!0],[je,Te+_e-.43,Ae,2.15,.13,.13,He,7169886]);for(const $e of[-.91,-.49,.49,.91])Y.push([je+Math.cos(He)*$e,Te+_e-.25,Ae-Math.sin(He)*$e,.11,.24,.11,0,7831413]);break}ee+=ze,G-=ze}}}const W=Ba(f?.near),F=Ba(f?.far),Q=(B,G,ee=!1)=>W?.(B,G,ee)??F?.(B,G,ee),ve=(B,G)=>B.some(ee=>Oe(ee,G,!0)===0);let V=13791;const ue=()=>(V=V*16807%2147483647)/2147483647;function pe(B,G,ee=!1){if(!(Dt(e.coverGrid,...B,"field")>.4||I.some(ne=>Oe(ne,B,!0)<=G*G)))return fe(B,G,!1,ee)}function Se(B,G=!1){L.push(B);const{x:ee,y:ne,z:N,r:te}=B,re=G?.58+te*(.64+.46*ue()):.48+te*(.55+.5*ue()),J=G?te*(.76+.22*ue()):te*(.72+.28*ue());Z.push([ee,ne-.15,N,te,re,J,ue()*6.283,new De(.72+.24*ue(),.75+.22*ue(),.7+.22*ue()),G?1:0])}const A=[];for(const B of ae){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!(B.width>=2&&B.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(B.roadClass))continue;const G=[];let ee=6;for(let ne=1;ne<B.points.length;ne++){const[N,te]=B.points[ne-1],re=B.points[ne][0]-N,J=B.points[ne][1]-te,Me=Math.hypot(re,J);if(Me>0&&Me<2e3){for(;ee<Me;ee+=11){const ze=ee;for(const xe of[-1,1]){const Ce=xe*(B.width/2+3.1),ye=[N+(ze*re-Ce*J)/Me,te+(ze*J+Ce*re)/Me],je=Math.hypot(ye[0]-i[0],ye[1]-i[1]);je<Kt&&G.push({p:ye,dist:je})}}ee-=Me}}G.sort((ne,N)=>ne.dist-N.dist||ce(ne.p,N.p)),G.forEach((ne,N)=>A.push({...ne,rank:N}))}for(const{p:B}of A.sort((G,ee)=>G.rank-ee.rank||G.dist-ee.dist||ce(G.p,ee.p))){if(Z.length>=(y?16:32))break;if(ve(I,B))continue;const G=pe(B,1.32+ue()*1.15);!G||Z.some(([ee,,ne])=>Math.hypot(G.x-ee,G.z-ne)<8)||Se(G,Z.length%4===1)}const _=Z.length,E=y?T?920:380:T||j.length?2600:1100;if(W||F||j.length||e.coverGrid?.length||T)for(let B=0;B<E&&Z.length<q;B++){const G=B*2.399963,ee=16+116*Math.sqrt(ue()),ne=i[0]+ee*Math.cos(G),N=i[1]+ee*Math.sin(G),te=[ne,N],[re,J]=w(te),Me=D(re,J)>=.15,ze=Dt(e.coverGrid,ne,N)>=.52||ve(j,te);if(!ze){if(Me&&!W&&!F){if(C.some(Ce=>Oe(Ce,te,!0)<225))continue}else if(!Q(ne,N,Me)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Ce,ye])=>Q(ne+Ce,N+ye,Me)).length<(Me?2:3))continue}const xe=pe(te,1.25+2.35*ue(),ze||Me);xe&&Se(xe,ue()<(Me||ve(P,te)?.54:.44))}if(!Z.length&&!Y.length)return null;const O=new rn,K=new $o,oe=new De;O.name="근경 식생·도로변 시설",O.userData.siteBackdrop=!0,O.userData.counts={trees:Z.length,roadside:_,poles:X.length,posts:le},O.position.set(a/2,0,l/2),O.scale.x=-1;function se(B,G,ee,ne){const N=new Qt(G,ee,ne.length);N.name=B,N.receiveShadow=!0,N.userData.siteBackdrop=N.userData.__noGtao=!0,ne.forEach(([te,re,J,Me,ze,xe,Ce,ye],je)=>{K.position.set(te,re,J),K.scale.set(Me,ze,xe),K.rotation.y=Ce,K.updateMatrix(),N.setMatrixAt(je,K.matrix),N.setColorAt(je,oe.set(ye))}),G.morphAttributes.position&&(ne.forEach((te,re)=>N.setMorphAt(re,{morphTargetInfluences:[te[8]?1:0]})),N.morphTexture.needsUpdate=!0),O.add(N)}Y.length&&se("도로변 전주·울타리 기둥",vr(Y),new _t,Y);let ie;if(Z.length){const B=Ps(O,null);O.userData.applySeason({season:n});const G=[],ee=[Z.filter(ne=>!ne[8]),Z.filter(ne=>ne[8]===1)];(!ee[0].length||!ee[1].length)&&(ee[0]=Z.filter((ne,N)=>N%2===0),ee[1]=Z.filter((ne,N)=>N%2===1));for(let ne=0;ne<2&&ne<Z.length;ne++){const N=ee[ne];if(!N.length)continue;const te=ne===1,re=Vo();To(re,0,0,te?.76:.68,te?47:89,0,!0,0,te);const J=te?5:6;for(let xe=0;xe<J;xe++){const Ce=xe*2.4+ne,ye=te?.48-.055*xe:.38+.13*Math.sin(5*xe+ne),je=te?.42+.34*xe:1.04+.23*Math.cos(xe*3+ne),Te=re.pos.length;To(re,0,0,ye,21+xe*3,Ce,!0,je,te);for(let Ae=Te;Ae<re.pos.length;Ae+=3){const _e=te?Math.max(0,.84-ye-.08*xe):.97-ye,He=Math.min(1,Math.max(0,(re.pos[Ae+1]-je)*1.5))*_e;re.pos[Ae]+=He*Math.cos(Ce),re.pos[Ae+2]+=He*Math.sin(Ce)}}let Me=0;for(let xe=1;xe<re.pos.length;xe+=3)Me=Math.max(Me,re.pos[xe]);for(const xe of N)G.push({x:xe[0],z:xe[2],r:xe[3],h:Me*xe[4],evergreen:te});No(O,"근경 수목",re,B);const ze=O.children.at(-1);O.remove(ze),se(ze.name,ze.geometry,ze.material,N)}if(delete O.userData.treeShadows,r?.domElement&&(ie=js([],G)),ie){if(s){const ne=ie.mesh.geometry;ie.mesh.geometry=ea(ne,s,!0),ne.dispose()}ie.mesh.name="근경 수목 그림자",ie.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),O.add(ie.mesh)}}return{group:O,dispose(){O.removeFromParent(),ie&&(O.remove(ie.mesh),ie.dispose(),ie=null);for(const B of O.children)B.dispose(),B.geometry.dispose(),B.material.dispose();O.clear()}}}const Go=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],yn=512,wo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Kl=`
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
}`,$l=`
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
}`,Zl=`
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
}`;function Ra(e,t){const s=new ts(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=Ct,o.magFilter=Ct,o.wrapS=aa,o.wrapT=aa,o.generateMipmaps=!1;return s}function Jl(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Ra(o,i),l=Ra(o,i),f=new mt;f.setAttribute("position",new Ge([-1,-1,0,3,-1,0,-1,3,0],3));const r=new Xs(-1,1,1,-1,0,1),n=new Ys,c=new lt(f,null);c.frustumCulled=!1,n.add(c);const u=new lo({glslVersion:co,vertexShader:wo,fragmentShader:Kl,uniforms:{nearMap:{value:t},texel:{value:new Bt(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new lo({glslVersion:co,vertexShader:wo,fragmentShader:$l,uniforms:{featA:{value:l.textures[0]},featB:{value:l.textures[1]},stepUv:{value:new Bt(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new lo({glslVersion:co,vertexShader:wo,fragmentShader:Zl,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Bt(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(l),e.render(n,r),c.material=d,e.setRenderTarget(a),e.render(n,r),c.material=h,e.setRenderTarget(l),e.render(n,r),h.uniforms.srcA.value=l.textures[0],h.uniforms.srcB.value=l.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,r)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,l.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const Ql=`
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
};`;async function ec(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([Ql],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,l)=>{const f=()=>{s?.removeEventListener("abort",r),i.terminate(),URL.revokeObjectURL(o)},r=()=>{f(),l(new DOMException("Aborted","AbortError"))};if(s?.aborted){r();return}s?.addEventListener("abort",r,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function tc(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const l=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const r=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!r.ok)throw new Error("material");const n=await createImageBitmap(await r.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");l.drawImage(n,0,0),i.set(l.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function nc(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=Go.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await ec(i,yn,e)??await tc(i,yn,e),l=new Ks(a,yn,yn,Go.length);return l.wrapS=l.wrapT=Mn,l.generateMipmaps=!0,l.minFilter=Tt,l.magFilter=Ct,l.anisotropy=t,l.needsUpdate=!0,l}function oc(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:l}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Qe(...o.dir).normalize()}};let r=!1,n=!1,c=null;function u(h){n||!h?.near?.texture||(c?.dispose(),c=Jl(e,h.near.texture),f.scanWeightA.value=c?.weightA??null,f.scanWeightB.value=c?.weightB??null,f.scanWeightsReady.value=c?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await nc(l,m);if(n||l.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${yn}x${Go.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){r||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(r=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,c?.dispose(),c=null,f.scanWeightA.value=null,f.scanWeightB.value=null,r&&delete i.dataset.groundDetail}}}const Da=`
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
`;async function ac(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([Hs(()=>import("./HDRLoader-BgVb8PEj.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:l,height:f,type:r}=new s().parse(i);if(l!==1024||f!==512||a.length!==4*l*f)return null;const n=new an(a,l,f,$s,r);return n.colorSpace=Zs,n.wrapS=Mn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Tt,n.magFilter=Ct,n.needsUpdate=!0,new kn({side:ns,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new De},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Fa(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function sc({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(y=>y.isMesh&&y.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,l=null,f=null,r=null,n=null,c,u=!1;function d(){a++,l&&o.material===f&&(o.material=l),l=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!r){const y=n=new AbortController;c=setTimeout(()=>y.abort(),12e3),r=ac(y.signal).then(v=>v&&(u||y.signal.aborted)?(v.uniforms.skyHDR.value.dispose(),v.dispose(),null):f=v).catch(()=>null).finally(()=>clearTimeout(c))}return r}async function p(y,v=y){const x=l?.uniforms??o?.material?.uniforms,w=x?.night?.value||(x?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!Fa(y,v))return d(),!1;const M=++a,z=o.material,k=f||await m();if(!k||u||M!==a||i.dataset.aerial!=="active"||o.material!==z||!Fa(y,v))return!1;z!==k&&(l=z);const b=k.uniforms;return b.horizon.value.copy(l.uniforms?.horizon?.value??new De(12374749)),b.yaw.value=609.5/1024-Math.atan2(y.dir[2],y.dir[0])/(2*Math.PI),b.targetAlt.value=y.alt*Math.PI/180,o.material=k,s?.(),!0}function g(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(c),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=r=n=null)}return{show:p,pause:d,dispose:g}}const Ia=[60,80],Wn=`smoothstep(${Ia[0]}.,${Ia[1]}.,length(blendView))`,Mo=new WeakMap;function Ds(e){return Mo.has(e)||Mo.set(e,{value:0}),Mo.get(e)}function Ea(e,t=0){Ds(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function ic(e,t,s,o,i){const a=new Map;function l(r){const n=t?.__neoTexCache?.near,c=r?.material;if(!n||c?.map!==n||!c.isMeshBasicMaterial||!c.transparent||!r.userData.siteBackdrop||a.has(r))return;const u=c.clone(),d=r.geometry.parameters,h=r.position,m=({position:p})=>new Qe((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,g){c.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=Ds(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Bt(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Wn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},r.material=u,a.set(r,()=>{r.material===u&&(r.material=c),u.dispose()})}for(const r of e.children)l(r);const f=r=>l(r.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const r of a.values())r();a.clear()}}const Ho=Math.PI/180,rc=2*Math.PI*6378137,lc=Math.atan(Math.sinh(Math.PI))/Ho,cc=19,fc=(e,t)=>(e%t+t)%t,St=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function uc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function dc(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function Fs(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function hc(e,t){return Fs(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Is(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function La(e,t,s,o,i){const{x:a,y:l,n:f,step:r}=uc(e,t),n=o/r,c=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(l-n)),h=Math.min(f,Math.ceil(l+n)),m=u-c,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const g=(x,w)=>dc(e,(x-a)*r,(l-w)*r),y=[];for(let x=d;x<h;x++)for(let w=c;w<u;w++){const M={z:t,x:fc(w,f),y:x},z=[g(w,x),g(w+1,x),g(w+1,x+1),g(w,x+1)];y.push(Is({tile:M,col:w-c,row:x-d,inner:s,outer:o,corners:z},M,[0,0,1]))}const v={z:t,columns:m,rows:p,metresPerTile:r,west:(c-a)*r,north:(l-d)*r,corners:[g(c,d),g(u,d),g(u,h),g(c,h)]};return{cells:y,bounds:v}}function pc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:l=16,maxTiles:f=74}=e||{},{longitude:r,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![r,n,o,i,a,...s].every(Number.isFinite)||Math.abs(r)>180||Math.abs(n)>lc||!(i>0&&a>i)||![16,17].includes(l)||!Number.isSafeInteger(f)||f<0)return St("invalid");const c=n*Ho,u=o%360*Ho,d=rc*Math.cos(c),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(r+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return St("extent");const m=La(h,cc,0,i,f);if(!m)return St("budget");const p=m.cells;for(let g=l;g>=16;g--){const y=La(h,g,i,a,f-p.length);if(!y)continue;const v=y.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:g,near:p,far:v,nearGrid:m.bounds,farGrid:y.bounds,tiles:[...p,...v].map(x=>x.tile)}}return St("budget")}function mc(e,t){if(e?.mode!=="aerial")return St(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return St("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const l=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return St("missing");if(!Fs(l.tile,f.tile))return St("mismatch");const r=hc(l.tile,f.source);if(!r)return St("mismatch");i.push(Is(l,f.source,r))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function gc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function vc({z:e,x:t,y:s}){const o=gc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const $t=({z:e,x:t,y:s})=>[e,s,t].join("/"),_a=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function no(e){try{e?.close()}catch{return!1}}async function xc(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const l=await i.blob();if(o.aborted||!(l?.size>=1024))return null;const f=await s(l,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(no(f),null):f}function bc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function l(n){if(a){no(n);return}a=!0,clearTimeout(r),s.delete(f),o(n)}function f(){l(null),i.abort()}const r=setTimeout(f,t.timeoutMs);s.add(f),xc(e,t.fetchImpl,t.decode,i.signal).then(l,()=>l(null))})}function yc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let l=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return l?null:s.image},release(){l||(l=!0,--s.users===0&&(no(s.image),s.image=null))}}}function wc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},l=new Set;let f=0;function r(){for(;f<i&&l.size;){const d=l.values().next().value;l.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function g(){l.delete(y),m(null)}function y(){h.delete(g),f++,d().then(m,p).finally(()=>{f--,r()})}l.add(y),h.add(g),r()})}async function c(d,{signal:h}={}){const m=Array.from(d,vc),p=new Set,g=new Map,y=()=>{for(const M of p)M();p.clear()};function v(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function x(M,z){if(!e||!t||h?.aborted)return null;let k;try{k=e({...M,path:$t(M)})}catch{return null}if(!k)return null;for(let b=0;b<z&&!h?.aborted;b++){const S=await bc(k,a,p);if(S)return{image:S,users:0}}return null}async function w(M,z){const k=[];for(const C of M){const U=$t(C);g.has(U)||(g.set(U,null),k.push(C))}let b=0;async function S(){for(;b<k.length&&!h?.aborted;){const C=k[b++],U=await n(()=>x(C,z),p);g.set($t(C),U)}}await Promise.all(Array.from({length:Math.min(i,k.length)},S)),v()}v(),h?.addEventListener("abort",y,{once:!0});try{await w(m,3);const M=m.filter(k=>k.z>0&&!g.get($t(k)));M.length&&await w(M.map(_a),1),v();const z=m.map(k=>{const b=g.get($t(k))||!k.z?k:_a(k),S=g.get($t(b));return S?yc(k,b,S):null});return{tiles:z,release(){for(const k of z)k?.release()}}}finally{h?.removeEventListener("abort",y);for(const M of g.values())M&&!M.users&&no(M.image);g.clear()}}async function u(d,h){return(await c([d],h)).tiles[0]}return{loadTile:u,loadTiles:c}}const Mc=wc({urlFor:({path:e})=>Mi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Zt=256;function Un(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function kc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function Sc(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,l=1+4*o;for(let f=1;f<s-1;f++)for(let r=1;r<t-1;r++){const n=f*a+r*4;for(let c=0;c<3;c++){const u=n+c;e[u]=l*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Va(e,t,s,o,[i,a],l,f=!1){const r=document.createElement("canvas");r.width=e.columns*Zt,r.height=e.rows*Zt;try{const n=r.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:g,sx:y,sy:v,sw:x,sh:w}=s[o+h];n.drawImage(g,y,v,x,w,m*Zt,p*Zt,Zt,Zt)}if(f){const h=n.getImageData(0,0,r.width,r.height);Sc(h.data,r.width,r.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const c=new Zn(r);l.push(c),c.colorSpace=Jn,c.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:c,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw r.width=r.height=0,n}}async function zc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(Un(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=pc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:l,dispose:f}=kc(o);let r,n=!1;try{r=await Mc.loadTiles(i.tiles,{signal:o}),Un(o);const c=mc(i,r);if(c.mode!=="aerial")return null;const u=Va(c.nearGrid,c.near,r.tiles,0,a,l,!0),d=Va(c.farGrid,c.far,r.tiles,c.near.length,a,l);return Un(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(c){if(Un(o),c?.name==="AbortError")throw c;return null}finally{r?.release(),n||f()}}const Ta=3;function Cc({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Ta,outer:e+Ta,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Ac(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const l=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(l?.width)||!Number.isInteger(l?.height)||l.width<1||l.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function jc(e,{near:t,far:s}){const o=i=>new sa(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Bt(e.x,e.z)},blendGrid:{value:new sa(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Bt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Pn(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Uc(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,l){if(e.onBeforeCompile.call(this,a,l),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Pn(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?Da:""}
   `+Pn(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Wn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Pn(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Wn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?Da:""}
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
     float eyeFar=${Wn};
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
  `)},o}function Pc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const l=Cc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Ac(o,l),r=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Qe(.49,.72,.49)}}:null,n={...jc(l,f),...r,...i?.uniforms},c=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:y}of c)p.material===y&&(p===e&&(g.map=y.map),p.material=g),y.dispose()}}function m(p,g){const{material:y}=p;if(Array.isArray(y)||p.isInstancedMesh)throw Error("unsupported surface");const v=Uc(y,g,n);c.push({mesh:p,material:y,mat:v})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,g,y,...v){u?.call(this,p,g,y,...v),i.consider(y)}),{restore:h}}catch(p){throw h(),p}}function Bc(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let c=0;;c++){const u=o.getError();if(u===o.NO_ERROR)break;if(c>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new ts(2,2),a=e.getRenderTarget(),l=e.debug,f=l.onShaderError,r=l.checkShaderErrors;let n=!0;try{return l.onShaderError=()=>{n=!1},l.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),l.checkShaderErrors=r,l.onShaderError=f,i.dispose()}}function Bn(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function Rc(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Rn=new WeakMap;function Dc(e,t,s){let o=Rn.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,l=setTimeout(()=>a.abort(),3e4),f=zc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(l));o={key:t,controller:a,pending:f},Rn.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||Rn.get(e)!==o||(Rn.delete(e),o.controller.abort())}}}function Fc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},l,f){const r=o.domElement;let n,c,u,d,h,m=0;function p(w){!r?.dataset||r.dataset.aerial===w||(r.dataset.aerial=w,r.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function y(){++m,Ea(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function v(){y(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const w=n;n=null,w&&queueMicrotask(w.release)}function x(w,M,z){const{pin:k,offset:b=[0,0],bearing:S=180,data:C}=w;if(!M||!C||!k||w.regional||!ua(globalThis.location)){v();return}if(u===w){p("fallback");return}u=null;const U=[k.latitude,k.longitude,...b].join("/"),P=++m;U!==n?.key&&(g(),n=Dc(r,U,{pin:k,offset:b,bearing:S})),p("loading"),n.pending.then(j=>{if(P===m){try{if(!j||!ua(globalThis.location)){u=w,g(),p("fallback");return}const I=o.capabilities.getMaxAnisotropy?.()||1;for(const H of[j.near?.texture,j.far?.texture])H&&H.anisotropy!==I&&(H.anisotropy=I,H.needsUpdate=!0);const D={w:i,d:a,bearing:S,offset:b,radius:Rc(C)},T=!w.day||w.day==="now"?Bn(S):w.sun;h?h.updateAtlas?.(j):h=oc(o,j,f,T?.dir?T:Bn(S)),T?.dir&&h.uniforms.scanLight.value.set(...T.dir).normalize(),c={layer:Pc({ground:l,group:M.group,options:D,atlas:j,detail:h,verify:()=>Bc(o,e,s)}),layout:M};try{const H=Ol({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:T});H&&(H.group.name="site-horizon-belt",e.add(H.group),c.horizon=H)}catch{c.horizon=null}try{c.nature=Yl({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:T,layout:M}),c.nature&&e.add(c.nature.group)}catch{c.nature?.dispose(),c.nature=null}M.setAerial(!0,j),Ea(e,D.radius),(!w.day||w.day==="now")&&z(Bn(S)),p("active"),d??=sc({skyScene:t,renderer:o,wake:f}),d.show(Bn(S),w).catch(()=>d?.pause())}catch{const I=!!c;v(),u=w,I&&z(w.sun),p("fallback")}f()}})}return{pause:y,show:x,dispose:v}}const wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Na={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Ic(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const l=await a.blob();if(o.aborted)return;const f=await createImageBitmap(l,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const r=new ti(f);r.flipY=!1,r.colorSpace=Jn,r.wrapS=Mn,r.needsUpdate=!0,i.texture=r}).catch(()=>{}),i}const ko={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Ec(e){return()=>(e=e*16807%2147483647)/2147483647}function Lc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new an(t,128,128,es);return s.wrapS=s.wrapT=Mn,s.generateMipmaps=!0,s.magFilter=Ct,s.minFilter=Tt,s.needsUpdate=!0,s}const Es=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function _c({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:l,horizon:f,lightDir:r,join:n}){return new kn({side:ns,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:l,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:r},sky:{value:s?new De(529970):new De(o.sky).lerp(l.value,e.clouds*.83)},autumn:{value:o===wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Es}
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
      }`})}function Vc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=Qs,a.blendSrcAlpha=ei,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(l,f){i.onBeforeCompile.call(this,l,f),l.uniforms.siteJoin=t,l.uniforms.siteGrain=s,l.uniforms.siteSnow={value:o},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Tc({w:e,d:t,h:s,size:o,weather:i,night:a,grain:l,haze:f,time:r}){const n=new lt(new nn(o*14,o*14),new kn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:l,haze:f,time:r,height:{value:s},size:{value:o},halfSize:{value:new Bt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Es}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Nc({size:e,w:t,d:s,h:o,weather:i,random:a,time:l,renderer:f,night:r}){const n=i==="snow",c=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*c*3);for(let g=0;g<u;g++){const y=g*c*3;d[y]=a()-.5,d[y+1]=a(),d[y+2]=a()-.5,n||d.copyWithin(y+3,y,y+3)}const h=new mt;h.setAttribute("position",new sn(d,3));const m=new kn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:l,snow:{value:n},night:{value:r},size:{value:e},room:{value:new Qe(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new ni(h,m):new oi(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function Wc(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,l=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),r=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let c=-2;c<=2;c++)n*n+c*c>2||t.set([r,r,r,255],((f+n)*96+l+c)*4)}const s=new an(t,96,96);return s.generateMipmaps=!0,s.magFilter=Ct,s.minFilter=Tt,s.needsUpdate=!0,s}function Oc({group:e,w:t,d:s,size:o,season:i,random:a,weather:l},f,r){const n=os.clamp(o*.5,10,19)+6.5,c=i===wn.winter;for(const u of[-1,0,1]){const d=new rn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new Qt(new Uo(.64,1,1,6),new _t({color:6508610}),m*9),g=new Qt(new Uo(1,1,.085,16),new _t({color:l==="snow"?14213869:6577746}),m),y=new Qt(new nn,new _t({map:r,alphaTest:.43,side:Nt}),m*99),v=new Qt(new nn(5,5),new kn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);v.renderOrder=2,d.add(p,g,y,v);const x=new $o,w=new Qe(0,1,0),M=new De,z=(k,b,S,C)=>{const U=S.clone().sub(b);x.position.lerpVectors(b,S,.5),x.scale.set(C,U.length(),C),x.quaternion.setFromUnitVectors(w,U.normalize()),x.updateMatrix(),p.setMatrixAt(k,x.matrix)};for(let k=0;k<m;k++){const b=h*((k+.38+a()*.24)/m-.5),S=a()*3.1,C=3.9+a()*2.7,U=new Qe(b,0,S),P=i.leaves[(k+u+1)%i.leaves.length];x.position.set(b,.043,S),x.rotation.set(0,0,0),x.scale.set(.76,1,.76),x.updateMatrix(),g.setMatrixAt(k,x.matrix),x.position.y=.055,x.rotation.x=-Math.PI/2,x.scale.set(1,1,1),x.updateMatrix(),v.setMatrixAt(k,x.matrix),z(9*k,U,new Qe(b,C*.93,S),C*.018);for(let j=0;j<9;j++){const I=j*2.4+b,D=.45+j*.062,T=C*(c?(1-D)*.29:(1-D)*.41),q=new Qe(b+T*Math.cos(I),C*D,S+T*Math.sin(I));j<8&&z(9*k+j+1,new Qe(b,C*(D-.21),S),q,C*.006);for(let H=0;H<11;H++){x.position.copy(q),x.position.x+=(a()-.5)*1.5,x.position.z+=(a()-.5)*1.5,x.position.y+=a()*.55,x.rotation.set((a()-.5)*2,H*1.76,a()-.5);const L=C*(.19+a()*.13)*(c?1.3-D*.84:1);x.scale.set(L,L*(c?.75:1),1),x.updateMatrix();const X=k*99+j*11+H;y.setMatrixAt(X,x.matrix),M.setHex(P).multiplyScalar(.69+a()*.46+D*.31),l==="snow"&&M.lerp(new De(15134450),H%3===0?.47:.12),y.setColorAt(X,M)}}}}}function Gc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:l,sun:f,sunRoof:r}){const n=e.userData.__neoBounds?.topH||l||4,c=Math.max(i,a,n,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),d=e.children.find(k=>k.userData.reviewGround),h=d?.material,m=e.children.find(k=>k.material?.isShadowMaterial)?.material,p={value:0};let g=null,y=0,v=null;function x(){v?.dispose(),v=null}function w(){if(!g)return;const{group:k,sky:b,original:S,lights:C,grain:U,foliage:P}=g;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),h&&h.color.copy(S.ground),m&&(m.opacity=S.shadow),o&&(o.toneMappingExposure=S.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:j,color:I,intensity:D}of C)j.color.copy(I),j.intensity=D;k.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),b?.dispose(),U.value.dispose(),P?.dispose(),g=null}function M(k){if(!g)return!1;const{animated:b,original:S,sky:C,sides:U}=g,P=v?.texture,j=P&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=P||S.sky.map,C.uniforms.withPhoto.value=!!S.sky.map,C.uniforms.strip.value=!!P),s){const I=s.position,D=I.x-i/2,T=I.z-a/2,q=Math.hypot(D,I.y-n*.4,T);if(S.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(I.y)/(c*5.75))),o&&g.darkMap){const H=os.smoothstep(q/c,3,13);o.toneMappingExposure=S.exposure*(.235+.067*H)}e.fog.near=Math.max(c*.06,q-c*.89),e.fog.far=e.fog.near+g.range*Math.max(c,g.minSpan);for(const{line:H,side:L}of U)H.visible=I.y>n+9||(L?L*D:T)<Math.hypot(D,T)*.25}if(b){const I=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(I-y)/1e3)),y=I}return b||!!j}function z(k){if(w(),!k){v&&queueMicrotask(()=>{g||x()});return}const{weather:b="clear",night:S=!1,mapped:C=!1}=k,U=Object.hasOwn(ko,b)?ko[b]:ko.clear,P=Object.hasOwn(wn,k.season)?wn[k.season]:wn.summer,j=Ec(32873),I=(b==="rain"||b==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,D={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},T=[f,r].filter(Boolean).map(ae=>({light:ae,color:ae.color.clone(),intensity:ae.intensity})),q=f?f.position.clone().sub(f.target.position).normalize():new Qe(.5,.8,-.3).normalize(),H=new rn,L=[];H.name="site-atmosphere";const X={value:Lc(j)},Y={value:new De(rs(b,S))},Z=Y.value.clone();if(!C&&b!=="fog"){const ae=S?b==="snow"?6385798:2635592:b==="rain"?5002847:b==="snow"?14017002:9145999;Z.lerp(new De(ae),.89)}const de={value:0};!C&&b!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(D.resetPaving=Vc(d,de,X,b==="snow"));const fe={size:c,w:i,d:a,h:n,season:P,profile:U,weather:b,night:S,mapped:C,group:H,renderer:o,random:j,time:p,grain:X,haze:Y,horizon:Z,lightDir:q,join:de},le=u?_c(fe):null,we=le&&!S&&!C&&b!=="fog"&&b!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Na,k.season)?Na[k.season]:null;(v?.url||null)!==we&&(x(),we&&(v=Ic(we,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const me=C||we?null:Wc(j),ce=k.data?.distantBuildings?.length?b==="clear"?91:104:42;g={original:D,group:H,sky:le,mapped:C,darkMap:S&&C,grain:X,foliage:me,lights:T,sides:L,join:de,range:U.range,animated:I,minSpan:b==="fog"?10:C?ce:17},u&&(u.material=le),e.fog=new Js(Z,0,c*U.range),o&&(o.toneMappingExposure=D.exposure*(S?.205:b==="rain"?.73:1)),g.relight=()=>{f&&q.copy(f.position).sub(f.target.position).normalize();for(const{light:ae}of T)ae.intensity*=S?.52:U.sunlight,ae.color.lerp(new De(S?9418736:P.sun),S?1:.55)},g.relight(),h&&d.material.color.multiply(new De(S?11780828:b==="rain"?7702166:b==="cloudy"?14936303:16777215)),m&&(m.opacity*=S?.44:U.sunlight),me&&Oc(fe,L,me);const ke=[];if(S){const ae=Math.max(9,Math.min(35,c*.86)),W=new ia(16766639,ae*ae*3.42,ae*3.6,2);W.position.set(i*.72,n*1.45,-ae);const F=new ia(9812976,ae*ae*1.9,ae*3.6,2);F.position.set(-ae*1.1,n*1.55,a*.91),C&&(W.position.set(i*.76+ae*.25,n*1.6,-ae*.8),F.position.set(-ae*.76,n*1.68,a+ae*.63),W.intensity*=1.58,F.intensity*=2.12),ke.push(W,F),H.add(W,F)}C&&(D.resetPaving=ic(e,o,b,S,ke)),(b==="rain"||b==="snow")&&H.add(Tc(fe)),(b==="rain"||b==="snow")&&H.add(Nc(fe)),H.traverse(ae=>{ae.userData.siteBackdrop=!0,ae.userData.__noGtao=!0}),e.add(H),y=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),x()}}}function Hc([e,t,s,o],i,a,l){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),r=(f(e,t)+f(o,s))/2,n=Math.min(8,Math.max(1,Math.round(r/7))),c=Math.max(1,Math.round((f(e,o)+f(t,s))/3)),u=8,d=(m,p,g,y,v)=>[m[0]+g*(p[0]-m[0]),m[1]+y,m[2]+g*(p[2]-m[2]),v,g*n,-3,m[6]],h=[];for(let m=0;m<n;m++){const p=(m+.5)/n,g=d(e,t,p,0,0),y=d(o,s,p,0,c);let v,x;for(let w=0;w<=u;w++){const M=(m+w/u)/n,z=i*(1-(2*w/u-1)**2),k=d(e,t,M,z,0),b=d(o,s,M,z,c);w&&(a(v,k,b,x),h.push([v,g,k],[x,b,y])),v=k,x=b}}l(h)}function qc(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),l=e[i],f=l[0]-a[0],r=l[1]-a[1],n=Math.hypot(f,r);if(n<3)continue;const c=-r/n,u=f/n,d=(a[0]+l[0])/2,h=(a[1]+l[1])/2,m=p=>{p<s&&(s=p,o={a,b:l,i,x:d,z:h,nx:c,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,g,y,v,x]of t){if(Math.abs(d-p)>80+Math.abs(y)||Math.abs(h-g)>80+Math.abs(v))continue;const w=Math.min(1,Math.max(0,((d-p)*y+(h-g)*v)*x)),M=p+w*y-d,z=g+w*v-h,k=Math.hypot(M,z),b=(c*M+u*z)/k;k<70&&b>.45&&m(k+14*(1-b)-Math.min(20,n)*.28)}}return o}function Xc(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[l,f]=i[a-1],r=i[a][0]-l,n=i[a][1]-f,c=r*r+n*n;if(c>.01&&s.push([l,f,r,n,1/c]),s.length>=1200)return s}}return s}const Je=[255,255,255],Dn=[32,34,39],Wa=[102,46,145],Yc=[155,203,58],It=[11,66,130],kt=[255,194,23],Kc=[0,109,86],So=[203,39,47],$c=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Je,Wa,1.05,[[0,.16,Wa],[.84,.16,Yc]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Je,1.02,[[0,.1,It],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Je,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Kc],[.67,.26,So]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Dn,kt,1,[[.89,.11,kt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,kt,It,1.08,[[0,.15,It],[.85,.15,It]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,So,Je,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,kt,Je,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,It,Je,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Dn,kt,1,[[.86,.14,kt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Je,1,[[.88,.12,So]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Dn,kt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Dn,Je,1.08,[[.93,.07,kt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Je,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Je,1.12,[[0,.12,kt]],"left"],["bank",/^신한은행/,[18,75,173],Je,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Je,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Je,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Je,It,1,[[0,.085,It]],"center"]],Oa=e=>"rgb("+e.join(",")+")";function Zc(e,t){for(const[s,o,i,a,l,f,r]of $c){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const c=e.slice(n[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:n[0],branch:c,board:i,letter:a,height:l,stripes:f,layout:r}}}function Jc(e,t,s,o){const{title:i,branch:a,board:l,letter:f,stripes:r,layout:n}=t,c=(p,g,y,v,x)=>{e.fillStyle=Oa(p),e.fillRect(g,y,v,x)};c(l,0,0,s,o);for(const[p,g,y]of r)c(y,0,o*p,s,o*g);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&c(Je,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Oa(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function Ga(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function Qc({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:l=0,owner:f,shops:r,project:n},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of r){const{name:p,kind:g,floor:y=1}=m;if(!Number.isInteger(y)||y<1||y>a||typeof p!="string"||!p.trim())continue;h.has(y)||h.set(y,new Map);let v=1/0;if(n&&m.point?.every(Number.isFinite)){const[x,w]=n(m.point);v=(x-e[0])*o-(w-e[1])*s}h.get(y).set(p,{name:p,kind:g,along:v})}for(const[m,p]of h){const g=m>1,y=.86*u/p.size;let v=0;const x=[...p.values()];n&&x.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of x){const z=g?null:Zc(w,M),k=g?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),b=l+(g?(m-.46)*d:Math.min(d-.19-k/2,.81*d)),S=.07+.86*(v+++.5)/p.size;c.push({profile:z,owner:f,name:w,kind:M,glass:g,nx:s,nz:o,y:b,h:k,w:y*.96,x:e[0]+(t[0]-e[0])*S+s*.065,z:e[1]+(t[1]-e[1])*S+o*.065})}}}function ef(e,{profile:t,name:s,kind:o,glass:i,w:a,h:l},f,r,n,c){if(e.save(),e.translate(f,r),e.scale(n/a,c/l),t){Jc(e,t,a,l),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*l?l:0;i||(e.fillStyle=Ga(o),e.fillRect(0,0,a,l),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*l),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,l),e.font="bold "+.75*l+"px sans-serif",e.fillStyle=Ga(o),e.fillText("약",u/2,l/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*l+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=l*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,l/2,d)),e.fillText(s,h,l/2,d),e.restore()}const Fn=()=>{};function tf(e,t){if(!globalThis.document||!t?.length)return Fn;const s=[];for(const x of t)x.shops?.length&&Qc(x,s);if(!s.length)return Fn;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),l=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Fn;o.width=i*l,o.height=a*f;const r=o.getContext("2d");if(!r)return Fn;r.textAlign="center",r.textBaseline="middle";const n=[],c=[],u=[];s.forEach((x,w)=>{const{x:M,y:z,z:k,nx:b,nz:S,w:C,h:U}=x,P=w%i*l+3,j=Math.floor(w/i)*f+3;ef(r,x,P,j,l-6,f-6);for(const[D,T]of[[0,0],[1,0],[1,1],[0,1]]){const q=(D-.5)*C;n.push(M+S*q,z+(T-.5)*U,k-b*q),c.push((P+(e.scale.x<0?1-D:D)*(l-6))/o.width,1-(j+(1-T)*(f-6))/o.height)}const I=w*4;u.push(I,I+1,I+2,I,I+2,I+3)});const d=new mt;d.setAttribute("position",new Ge(n,3)),d.setAttribute("uv",new Ge(c,2)),d.setIndex(u);const h=new Zn(o);h.colorSpace=Jn,h.anisotropy=4;const m=new Yo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new lt(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function y(){if(g)return;let x=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),x),x+=6);w.needsUpdate=!0,d.setDrawRange(0,x),p.visible=x>0}y();function v(){g||(g=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return v.sync=y,v}function nf(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(r,n)=>Math.hypot(r[0]-n[0],r[1]-n[1]),i=e.map((r,n)=>o(r,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let r=0;r<4;r++){const[n,c]=e[r],u=e[(r+1)%4],d=e[(r+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-c)*(d[1]-c))>.08*i[r]*i[(r+3)%4])return null}const a=i[0]<i[1]?0:1,l=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(l,s*(t>=9?.3:.28),i[a]*f)}}function Ha(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-l)*(s-f)/(n-f)+l&&(o=!o)}return o}function of({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,l=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),a=Math.min(a,M),l=Math.max(l,M);let f=0,r=0,n=0,c=0,u=0,d=0,h=0,m=0,p=0,g=0,y=0,v=0,x;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,k=a+(l-a)*M/8;if(!Ha(e,z,k)||t.some(j=>Ha(j,z,k)))continue;u++;const b=w>=3&&w<=5&&M>=3&&M<=5;b&&d++;const S=s(z,k);if(!S)continue;const[C,U,P]=S;if(!(Math.max(C,U,P)<38)){if(U>C*1.2&&U>P*1.2){b&&h++,m++,p+=C,g+=U,y+=P,v+=C*C+U*U+P*P,ArrayBuffer.isView(S)&&(x??=new Map,x.has(S.buffer)||x.set(S.buffer,new Set),x.get(S.buffer).add(S.byteOffset));continue}r+=C,n+=U,c+=P,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!x||[...x.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=y/m;if(v/m-w*w-M*M-z*z<=432)return new De().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new De().setRGB(r/(255*f),n/(255*f),c/(255*f),"srgb")}function qa(e){if(!e)return null;try{return af(e)}catch{return null}}function af({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(e.image,0,0,512,512);const f=l.getImageData(0,0,512,512).data;return a.width=a.height=0,(r,n)=>{const c=Math.floor((r-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function sf(e,t){let s;if(t){const o=qa(t.near),i=qa(t.far);(o||i)&&(s=(a,l)=>o?.(a,l)??i?.(a,l))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:l,end:f,original:r}=a.roof,n=s&&of(l,s),c=n?r.clone().lerp(n,.87):r;for(let u=a.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function rf(e,t,s,o,i,a,l){const f=i-s,r=l-o;let[n,c]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-c,p=f*m-r*h;if(Math.abs(p)>1e-8){const g=((n-s)*m-(c-o)*h)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const y=((n-s)*r-(c-o)*f)/p;if(y>=0&&y<=1)return!0}}n=u,c=d}return!1}function Xa({mesh:e,parts:t},s,o,i,a,l){let f=!1,r=0;for(const d of t){const h=l||!s.some(([m,p])=>d.rings.some(g=>rf(g,d.H,m,p,o,i,a)));h&&r++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=r>0,!r)return!0;const n=e.geometry;if(r===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new sn(h,1).setUsage(ai))}const c=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)c.array[u++]=h;return c.needsUpdate=!0,n.setDrawRange(0,u),!0}const Ya=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function lf(e){const t=new Map,s=[];function o(i,a,l){const f=i,r=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),c=a==="raemian2021"?384:128;n.width=r?c:512,n.height=r?512:c;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),r&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new Zn(n);h.colorSpace=Jn,h.anisotropy=4;const m=new Yo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Ya.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,y=p.naturalWidth*g,v=p.naturalHeight*g;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-y/2,-v/2,y,v),r){const x=l?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>x,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=Ya.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,l,f,r,n,c,u,d){if(!globalThis.document||!l)return;const h=Math.hypot(n,c);if(Yn(h)<6)return;const m=d?.mark,p=o(l,m,d?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,y=.5+(d?.stripe??.24)*.5,v=u*(d?.signHeight??.78),x=Math.min(h*(2-2*y-.09),g===4?2.3:m?7.6:9.6,(u-v-.55)*2/g);if(x<=0)return;const w=new lt(new nn(x,x*g),p);w.name="단지 외벽 · "+l,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*y-c*.07/h,v+(a.base||0),r+c*y+n*.07/h),w.rotation.y=-Math.atan2(c,n),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:l}of s)a.visible=l.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const cf=900,In=.72,Ka=12;function ff(e){const t=e.length,s=e.map(([f,r],n)=>{const[c,u]=e[(n+1)%t],d=Math.hypot(c-f,u-r);return{x:f,z:r,l:d,dx:(c-f)/d,dz:(u-r)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const r=s.at(f-1),n=s[f],c=1+r.dx*n.dx+r.dz*n.dz;if(c<.22)return null;const u=(r.dz+n.dz)/c,d=-(r.dx+n.dx)/c;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===r||h===n)continue;const m=n.x-h.x,p=n.z-h.z,g=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-g*h.dx,p-g*h.dz))}}const l=Math.min(.26,.41*o/i);return l>=.075?{edges:s,inner:a.map(([f,r],n)=>[s[n].x+l*f,s[n].z+l*r])}:null}function uf(e){const t=e.reduce((l,f)=>l+f.x,0)/e.length,s=e.reduce((l,f)=>l+f.z,0)/e.length;let o=null,i=-1/0;function a(l,f){let r=!1,n=1/0;for(const u of e){const d=l-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(r=!r)}const c=Math.min(n,6)-.06*Math.hypot(l-t,f-s);r&&n>4.16&&c>i+1e-6&&(i=c,o=[l,f])}a(t,s);for(const l of e)l.l>7&&a(l.x+l.dx*l.l/2+l.dz*4.6,l.z+l.dz*l.l/2-l.dx*4.6);return o}function df({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:l,budget:f}){const r=e.length,n=2*r;if(r>36||n>f)return null;const c=ff(e);if(!c)return null;const{inner:u,edges:d}=c,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([b,S])=>{const C=b-e[0][0],U=S-e[0][1];return[b,t+In,S,(C*s+U*o)/4,(-C*o+U*s)/4,-1]},g=([b,S],C)=>[b,t+C,S];for(let b=0,S=r-1;b<r;S=b++)l(p(e[S]),p(e[b]),p(u[b]),p(u[S]),m),l(g(u[b],0),g(u[S],0),g(u[S],In),g(u[b],In),h);const y={rise:In,quads:n};if(t<24||f-n<Ka)return y;const v=uf(d);if(!v)return y;const x=(b,S,C,U=!1)=>[v[0]+b*s-S*o,t+C,v[1]+b*o+S*s,b/3,S/3,U?-1:0],w=(b,S,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([U,P])=>x(U*(2.45+S),P*(1.65+S),b,C)),M=w(.035,0),z=w(1.93,0),k=w(2.12,.09);l(...w(.035,.29),h);for(let b=0,S=3;b<4;S=b++)l(M[S],M[b],z[b],z[S],i),l(z[S],z[b],k[b],k[S],h);l(...w(2.12,.09,!0),m);for(const b of[-1.68,1.68])l(x(-1.5,b,.93),x(-.1,b,.93),x(-.1,b,1.52),x(-1.5,b,1.52),h);return y.quads+=Ka,y}const Ls=new Set(["trunk","primary","secondary","tertiary"]),hf=new Set(["minor","residential","unclassified","service"]),pf=new Set(["minor","residential","unclassified"]),mf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),gf=new Set(["school","university","college","kindergarten","civic","government","public"]),vf=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,oo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),zt=e=>!!e&&e!=="no"&&e!=="0",ao=e=>zt(e.bridge)||zt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function xf(e){const t=Ls.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!zt(e.motorroad);return(t||hf.has(e.roadClass))&&!zt(e.ramp)&&!zt(e.motorroad)&&!ao(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function $a(e){return!e?.roadClass||zt(e.ramp)||zt(e.motorroad)||ao(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Ls.has(e.roadClass)&&!pf.has(e.roadClass)?!1:Cs(e).centerline}function bf(e){return mf.has(e?.roadClass)&&!zt(e.ramp)&&!zt(e.motorroad)&&!ao(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function yf(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||ao(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(oo))return;const o=s.map(t),[i,a]=o[0],[l,f]=o.at(-1),r=Math.hypot(l-i,f-a);if(!Number.isFinite(r)||r<2||r>74)return;const n=(l-i)/r,c=(f-a)/r;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*c;if(m<u-.06||Math.abs((d-i)*c-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:c,length:r,kind:e.kind,half:e.kind===3?2.5:1.7}}function qo(e,t,s=xf){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(oo))continue;const a=i.points.map(t),l=i.width/2,f=Ss(a,l+.45),r=[];let n=0;for(let c=1;c<a.length;c++){const[u,d]=a[c-1],[h,m]=a[c],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const g=(h-u)/p,y=(m-d)/p,v={x:u,z:d,dx:g,dz:y,len:p,start:n,r:l,line:i,edges:r,p:f[c-1],q:f[c]};r.push(v),o.push(v),n+=p}}return o}function wf(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,l=e.z-o.z,f=(l*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const r=(l*o.dx-a*o.dz)/i,n=r*Math.abs(i),c=(e.length-r)*Math.abs(i);if(Math.min(n,c)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:c)-.12),m=Math.min(d,(i>0?c:n)-.12);m-h<2||s.push({e:o,at:u,s:r,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function _s(e,{e:t,at:s,lo:o,hi:i,skew:a},l,f,r){const n=Math.min(e.half,t.r*.88),c=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,g=-1/0;for(let y=0;y<u;y++){const v=o+y*d+h,x=o+(y+1)*d-h,w=s+(v+x)*a*.5,M=e.kind===1?(x-v)*a*.5:0;for(const[z,k]of c){const b=w+z,S=w+k,C=b-Math.abs(M),U=S+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,U),C<0||U>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const P of t.edges){if(P.start>=U)break;if(P.start+P.len<=C)continue;if(P.dx*t.dx+P.dz*t.dz<.955||m.length>=r)return;const j=(D,T)=>{const q=Math.min(1,Math.max(0,(D-P.start)/P.len)),H=(P.p?.[0]??P.dz)*(1-q)+(P.q?.[0]??P.dz)*q,L=(P.p?.[1]??-P.dx)*(1-q)+(P.q?.[1]??-P.dx)*q;return[P.x+P.dx*P.len*q+T*H,.132,P.z+P.dz*P.len*q+T*L]},I=[j(b+M,x),j(b-M,v),j(S-M,v),j(S+M,x)];if(![0,2].some(D=>I.every(T=>T[D]>(D===0?l:f)/2+.35)||I.every(T=>T[D]<-(D===0?l:f)/2-.35)))return;m.push(I)}}}return m.length?{pieces:m,start:p,end:g}:null}function zo(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function Za(e,t){if(!Array.isArray(e)||e.length<3||!e.every(oo))return null;let s=0,o=0;for(const i of e){const[a,l]=t(i);s+=a,o+=l}return[s/e.length,o/e.length]}function Mf(e,t,s,o,i,a,l,f,r){const n=qo(e,t,$a);if(!n.length||l.length>=f)return;const c=qo(e,t,bf),u=new Map;for(const v of n)u.has(v.line)||u.set(v.line,{line:v.line,edges:v.edges,total:v.edges.at(-1).start+v.edges.at(-1).len});const d=[...u.values()];function h(v,x,w){if(l.length>=f||x<2.4||x>v.total-2.4)return!1;const M=i.get(v.line)||[];if(M.some(([Y,Z])=>x>Y-w&&x<Z+w))return!1;const z=v.edges.find(Y=>x>=Y.start&&x<=Y.start+Y.len);if(!z||z.r<2.75)return!1;const k=x-z.start,b=z.x+z.dx*k,S=z.z+z.dz*k;if(r.some(Y=>{const Z=Math.hypot(Y[0]-b,Y[1]-S),de=Y.length>=4?Math.abs(Y[2]*z.dx+Y[3]*z.dz)>.7:!0;return Z<(de?10.5:4.8)}))return!1;const C=-z.dz,U=z.dx,P=z.r+1.2,j=b-C*P,I=S-U*P,D=b+C*P,T=S+U*P;if(Jo([j,I],[D,T],s/2+.45,o/2+.45))return!1;for(const Y of c){if(Y.line===v.line)continue;const Z=(Y.r+1.05)**2;if(zo(Y,b,S)<Z||zo(Y,b-C*(z.r*.7),S-U*(z.r*.7))<Z||zo(Y,b+C*(z.r*.7),S+U*(z.r*.7))<Z)return!1}const q={x:j,z:I,dx:C,dz:U,length:P*2,kind:2,half:1.65},H=z.r-.42;if(H*2<2)return!1;const L={e:z,at:x,s:P,lo:-H,hi:H,skew:0},X=_s(q,L,s,o,f-l.length);return!X||M.some(([Y,Z])=>Y<X.end+.1&&Z>X.start-.1)?!1:(M.push([X.start-.1,X.end+.1]),i.set(v.line,M),r.push([b,S,z.dx,z.dz]),a&&ps(a,q,L),l.push(...X.pieces),!0)}function m(v,x,w){let M=1/0,z=0;for(const k of v.edges){const b=Math.max(0,Math.min(k.len,(x-k.x)*k.dx+(w-k.z)*k.dz)),S=(k.x+k.dx*b-x)**2+(k.z+k.dz*b-w)**2;S<M&&(M=S,z=k.start+b)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const v of[...e.buildings||[],...e.extra||[]]){if(!gf.has(v?.building))continue;const x=Za(v.points,t);x&&p.push(x)}for(const v of e.places||[])oo(v?.point)&&(v.kind==="civic"||vf.test(String(v.name||"")))&&p.push(t(v.point));p.sort((v,x)=>v[0]*v[0]+v[1]*v[1]-x[0]*x[0]-x[1]*x[1]);for(const[v,x]of p){if(l.length>=f)break;let w=null,M=null;for(const z of d){const k=m(z,v,x);k.dist<=48&&(!M||k.dist<M.dist)&&(w=z,M=k)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const g=[];for(const v of d)for(const x of v.edges)for(const w of c){if(w.line===v.line||!$a(w.line))continue;const M=x.dx*w.dz-x.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const k=w.x-x.x,b=w.z-x.z,S=(k*w.dz-b*w.dx)/M,C=(k*x.dz-b*x.dx)/M;if(S<-w.r*.85||S>x.len+w.r*.85||C<-x.r*.85||C>w.len+x.r*.85)continue;const U=x.start+Math.max(0,Math.min(x.len,S)),P=x.x+x.dx*Math.max(0,Math.min(x.len,S)),j=x.z+x.dz*Math.max(0,Math.min(x.len,S));if(g.some(q=>q.chain===v&&Math.abs(q.at-U)<22))continue;const I=Math.abs(x.dx*w.dx+x.dz*w.dz),D=(w.r+x.r*I)/z+3.4,T=x.r>=4.25&&w.r>=3.75&&U>D+8&&v.total-U>D+8&&C>x.r+8&&w.len-C>x.r+8;g.push({chain:v,at:U,ix:P,iz:j,setback:D,fourWay:T,d2:P*P+j*j})}g.sort((v,x)=>v.d2-x.d2);for(const v of g){if(l.length>=f)break;const x=[v.at-v.setback,v.at+v.setback].map(M=>{const z=v.chain.edges.find(S=>M>=S.start&&M<=S.start+S.len),k=z?z.x+z.dx*(M-z.start):v.ix,b=z?z.z+z.dz*(M-z.start):v.iz;return{st:M,d2:k*k+b*b}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of x)if(h(v.chain,M,24)&&(w++,!v.fourWay||w>=2))break}const y=[];for(const v of e.buildings||[]){if(!v||v.industrial)continue;const x=Za(v.points,t);x&&d.some(w=>m(w,x[0],x[1]).dist<=45)&&y.push(x)}if(y.length>=5){const v=new Uint8Array(y.length),x=[];for(let w=0;w<y.length;w++){if(v[w])continue;const M=[y[w]];v[w]=1;for(let z=w+1;z<y.length;z++)!v[z]&&Math.hypot(y[z][0]-y[w][0],y[z][1]-y[w][1])<=38&&(v[z]=1,M.push(y[z]));if(M.length>=5){const z=M.reduce((b,S)=>b+S[0],0)/M.length,k=M.reduce((b,S)=>b+S[1],0)/M.length;x.push([z,k])}}x.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of x){if(l.length>=f)break;let z=null,k=null;for(const b of d){const S=m(b,w,M);S.dist<=45&&(!k||S.dist<k.dist)&&(z=b,k=S)}if(z){for(const b of[0,-6,6,-12,12])if(h(z,k.station+b,38))break}}}}function kf(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const l=globalThis.window?.__neoMemTier?176:416,f=[],r=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=qo(e,t);if(c.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=yf(m,t);if(!p)continue;const g=p.x+p.dx*p.length,y=p.z+p.dz*p.length;if(Jo([p.x,p.z],[g,y],s/2+.35,o/2+.35))continue;const v=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+y.toFixed(3)].sort().join("/");(d.get(v)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+y)/2,d.set(v,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=c.length)<0||f.length>=l)break;for(const p of wf(m,c)){const g=p.e.line,y=r.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const v=_s(m,p,s,o,l-f.length);if(!v||y.some(([w,M])=>w<v.end+.1&&M>v.start-.1))continue;y.push([v.start-.1,v.end+.1]),r.set(g,y);const x=p.at-p.e.start;n.push([p.e.x+p.e.dx*x,p.e.z+p.e.dz*x,p.e.dx,p.e.dz]),a&&ps(a,m,p),f.push(...v.pieces)}}}}Mf(e,t,s,o,r,a,f,l,n);for(const[c,u]of r)i.set(c,[...i.get(c)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const Sf=new De(5398890),zf=new De(12502728),Co=new De(3752776),En=.12,Jt=.24,Ln=.31;function Cf(e,t,s,o,i,a=Sf){const l=[];for(const[d,h]of e){const m=l.at(-1);if(!m){l.push({x:d,z:h,along:0});continue}const p=d-m.x,g=h-m.z,y=Math.hypot(p,g);y<.01||(m.n=[g/y,-p/y],l.push({x:d,z:h,along:m.along+y}))}if(l.length<2)return;const f=l.at(-1).along,r=Math.min(1.5,f/3),n=[],c=[],u=t+.45;for(let d=0;d<l.length;d++){const h=l[d],m=l[d-1]?.n||h.n,p=h.n||m,g=m[0]*p[0]+m[1]*p[1];h.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),h.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),c.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(c.reverse()),H:Jt});for(let d=1;d<l.length;d++){const h=l[d-1],m=l[d],p=m.along-h.along,g=(v,x,w,M=0,z=0)=>{const k=(v-h.along)/p,b=Math.max(0,Math.min(1,v/r,(f-v)/r));return[h.x+(m.x-h.x)*k+x*(h.nx+(m.nx-h.nx)*k),w===0?0:En+(w-En)*b,h.z+(m.z-h.z)*k+x*(h.nz+(m.nz-h.nz)*k),x,v,M,z]},y=v=>o(g(v,-u,En),g(v,u,En),g(v,u,0),g(v,-u,0),Co);d===1&&y(0),d===l.length-1&&y(f);for(const[v,x,w]of ks(s,h.along,p)){let M=h.along+v*p;const z=h.along+x*p;for(const k of[r,f-r,z])if(!(k<=M||k>z)){o(g(M,t,Jt,t,w),g(M,-t,Jt,t,w),g(k,-t,Jt,t,w),g(k,t,Jt,t,w),a);for(const b of[-1,1]){const S=(C,U,P,j,I)=>o(g(M,C*b,U),g(k,C*b,U),g(k,P*b,j),g(M,P*b,j),I);S(t,Jt,t+.12,Ln,Co),S(t+.12,Ln,u,Ln,zf),S(u,Ln,u,0,Co)}M=k}}}}const Af=`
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
`;function jf(){const e=new _t({side:Nt}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Af)},e}function Uf(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,l=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function r(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:g,agri:y,stone:v,residential:x,dropA:w,dropB:M,side:z,normalA:k,normalB:b,bands:S,backLimit:C}of e){let le=function(W,F,Q,ve,V,ue){const pe=_=>[[-Q,ve],[-Q,V],[Q,V],[Q,ve]].map(([E,O])=>{const K=fe(_,E,O);return K[6]=ue,K}),Se=pe(W),A=pe(F);for(let _=0;_<4;_++){const E=(_+1)%4;r(Se[_],Se[E],A[E],A[_])}r(...Se),r(...A.reverse())},ae=function(W){L?L!==2&&r(...W):(r(W[0],W[1],W[3],W[6]),f(W[1],W[2],W[3]),r(W[3],W[4],W[5],W[6]))};const[U,P]=t(d),[j,I]=t(h),D=Math.hypot(j-U,I-P),T=(j-U)/D,q=(I-P)/D,H=m*.5,L=p==="retaining"&&v?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],X=L===2?y?-(g??1.5):g??1.31:H,Y=W=>{if(!W)return[-q,T];const F=t(W);return[F[0]-n[0],F[1]-n[1]]},Z=Y(k),de=Y(b),fe=(W,F,Q)=>{const ve=W/D,V=Z[0]*(1-ve)+de[0]*ve,ue=Z[1]*(1-ve)+de[1]*ve;return[U+T*W+V*F,Q,P+q*W+ue*F,W,L?Q:F*z,X,L]};if(L?l+=D:a+=D,p==="guardrail"){const W=Math.max(1,Math.ceil(D/5));for(let F=0;F<W;F++)le(D*F/W,D*(F+1)/W,.065,.45,.77,7);for(let F=.2;F<D;F+=2.5)le(Math.max(0,F-.065),Math.min(D,F+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const W=g??2,F=s?Math.min(1.65,Math.max(1.05,W*.45)):W,Q=s?-1.25:-.45,ve=Math.max(1,Math.ceil(D/4));for(let V=0;V<ve;V++){const ue=D*V/ve,pe=D*(V+1)/ve;if(v){le(ue,pe,.24,Q,F,10);continue}le(ue,pe,.15,Q,F,8),le(ue,pe,.175,F,F+.08,9)}continue}if(p==="block"){const W=g??1.18;if(le(0,D,.105,0,W,4),le(0,D,.125,W,W+.06,6),W>=1.3&&D>=2.4){const F=Math.max(1,Math.round(D/3.2));for(let Q=0;Q<=F;Q++){const ve=.18+(D-.36)*Q/F;le(ve-.16,ve+.16,.16,0,W+.12,5),le(ve-.19,ve+.19,.19,W+.12,W+.18,6)}}continue}if(x){const W=p==="hedge",F=g!=null?g-.085:W?1.1:p==="wall"?1.44:1.03;if(le(0,D,W?.23:.135,0,F,4),le(0,D,W?.27:.175,F,F+.085,6),g==null&&D>=.5){const Q=Math.max(1,Math.round((D-.5)/4.2));for(let ve=0;ve<=Q;ve++){const V=.25+(D-.5)*ve/Q;if(ve&&D<1.05)break;le(V-.206,V+.206,.206,0,F+.24,5),le(V-.245,V+.245,.245,F+.24,F+.34,6)}}if(!W)continue}const we=S?.length?yr(S,D):null,me=W=>{const F=p==="hedge",Q=p==="fence",ve=Math.min(1,w?W:1,M?D-W:1);if(!L){const A=we?.depth(W)??0,_=C??H,E=Math.min(ve,1-A),O=.126+.144*E,K=[fe(W,(-H-.15)*z,.06),fe(W,(-H-.15)*z,O-.022),fe(W,(-H-.127)*z,O),fe(W,(-H-.025)*z,O),fe(W,-H*z,.126+.124*E),fe(W,_*z,.126+.124*ve),fe(W,_*z,.06)];if(A)for(const oe of K)oe[6]=-A;return K}const V=F?(x?1.49:.94)+.055*Math.sin((U+P+W)*1.7):g??1.31,ue=F?(x?.22:H)*(.81+.07*Math.sin(U+3*W+P)):H;if(Q)return[fe(W,0,0),fe(W,0,V)];const pe=x?1.185:0,Se=x?.2:H;return[fe(W,-Se,pe),fe(W,-ue,V),fe(W,ue,V),fe(W,Se,pe)]},ce=[0];if(p==="hedge")for(let W=1.6;W<D-.25;W+=1.6)ce.push(W);if(!L){const W=Math.min(1,D/2);w&&ce.push(W),M&&D-W>ce.at(-1)&&ce.push(D-W)}if(we){ce.push(...we.rows),ce.sort((W,F)=>W-F);for(let W=ce.length-1;W>0;W--)ce[W]-ce[W-1]<.001&&ce.splice(W,1)}ce.push(D);let ke=me(0);k||ae(ke);for(const W of ce.slice(1)){const F=me(W);for(let Q=1;Q<F.length;Q++)r(ke[Q-1],ke[Q],F[Q],F[Q-1]);ke=F}b||ae(ke)}const c=new mt;c.setAttribute("position",new Ge(o,3)),c.setAttribute("edge",new Ge(i,4)),s?Kn(c,s):c.computeVertexNormals();const u=new lt(c,jf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:l}),u.receiveShadow=!0,u}const Ut=.06,Ja={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Pf={beach:Ut+.001,estate:Ut-.02,field:Ut-.002,grass:Ut,park:Ut+.002,wood:Ut+.004,water:Ut+.006};function $n([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[l,f]=s[a],[r,n]=s[i];f>t!=n>t&&e<l+(r-l)*(t-f)/(n-f)&&(o=!o)}return o}function en([e,t],s,o,i=!0){for(let a=i?0:1,l=i?s.length-1:0;a<s.length;l=a++){const[f,r]=s[l],n=s[a][0]-f,c=s[a][1]-r,u=Math.max(0,Math.min(1,((e-f)*n+(t-r)*c)/(n*n+c*c||1)));if((e-f-n*u)**2+(t-r-c*u)**2<o*o)return!0}return!1}function _n(e,{points:t,holes:s},o){return en(e,t,o)||$n(e,t)&&!s?.some(i=>i?.length>=3&&$n(e,i)&&!en(e,i,o))}function Vn(e,t,s,o,i,a){if(!s.length)return;const l=new mt;l.setAttribute("position",new Ge(s,3)),l.setAttribute("color",new Ge(o,3)),l.computeVertexNormals();const f=new Ko({vertexColors:!0,roughness:i,side:Nt}),r=new lt(l,f);r.name=t,r.userData.siteBackdrop=r.userData.__noGtao=!0,r.receiveShadow=!0,e.add(r)}function Bf(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>xt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return eo.union(...s.map(i=>i.map(a=>a.map(([l,f])=>[o(l),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Vs([e]){const t=e.map(o=>o[0]),s=e.map(o=>o[1]);return[Math.min(...t),Math.min(...s),Math.max(...t),Math.max(...s)]}function Rf(e,t){const[s,o,i,a]=Vs(e.rings),l=t.filter(({box:[f,r,n,c]})=>f<i&&r<a&&n>s&&c>o);if(!l.length)return[e];try{return eo.difference(e.rings,...l.map(f=>f.rings)).map(([f,...r])=>xt({points:f,holes:r},n=>n,8192)).filter(Boolean)}catch{return[e]}}function Df(e,t,s,o){const{rings:i}=e;if(!to(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,l=o/2+.4;try{return eo.difference(i,[[[-a,-l],[a,-l],[a,l],[-a,l]]]).map(([r,...n])=>xt({points:r,holes:n},c=>c,2048)).filter(Boolean)}catch{return[]}}const Pt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Ff(e,t,s=!1){const o=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=s&&e.kind==="wood"?6.5:9,l=a*.22,f=Math.max(...o),r=Math.max(...i),n=[];for(let c=Math.floor(Math.min(...o)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=r;u+=a){const d=Math.round(c*487+u),h=[c+Pt(d)*2*l-l,u+Pt(d+1)*2*l-l];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((c,u)=>Pt(c.seed+31)-Pt(u.seed+31));else if(e.kind==="estate"){for(const c of n)c.rank=Math.sqrt(c.d)+Pt(c.seed+15)*83;yield*n.sort((c,u)=>c.rank-u.rank)}else yield*n.sort((c,u)=>c.d-u.d)}function If({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:l,level:f,continuous:r=!1}){const n=new rn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(F=>F?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return n;const u=F=>Vt(F,s,o),d=[],h=[],m=[],p=[],g=[],y=[],v=[],x=[],w=[],M=[],z=[],k=[],b=[],S=s*Math.PI/180,C=Math.cos(S),U=Math.sin(S),P=[],j=(e.full?.land||e.land||[]).filter(F=>F.kind==="water"&&F.points?.length),I=Bf(e.land||[]).sort((F,Q)=>Oe(F,o,!0)-Oe(Q,o,!0)),D=(e.estates||[]).filter(F=>F.points.length<=512).sort((F,Q)=>Oe(F,o,!0)-Oe(Q,o,!0)).slice(0,20).map(F=>({...F,kind:"estate"})),T=(e.land||[]).filter(F=>F.kind==="field"&&F.points?.length).map(F=>xt(F,u,2048)).filter(Boolean).map(({rings:F})=>({rings:F,box:Vs(F)}));for(const F of[...I,...(e.land||[]).filter(Q=>Q.kind!=="park"),...D]){if(l&&F.kind==="beach"||!Object.hasOwn(Ja,F.kind)||!F.points?.length)continue;const Q=xt(F,u,2048);if(!Q)continue;const ve=F.kind==="water"&&F.ocean===!0;let V=Df(Q,ve?"ocean":F.kind,i,a);if(ve&&v.push(F),r&&F.kind==="wood"&&e.coverGrid?.some(_=>F.points.every(([E,O])=>E>=_.west-.01&&E<=_.east+.01&&O>=_.south-.01&&O<=_.north+.01))){V.length&&P.push(F);continue}if(F.kind==="wood"&&T.length&&(V=V.flatMap(_=>Rf(_,T))),!V.length)continue;const ue=F.kind==="water",pe=new De(Ja[F.kind]),Se=Pf[F.kind],A=F.kind==="field"?F.rowNormal??ii(F.points):null;for(const{rings:_,faces:E}of V){const O=_.flat();for(const[K,oe,se]of E)for(const ie of[K,se,oe]){const[B,G]=O[ie];if(ve){g.push(B,Se,G),y.push(o[0]-C*B-U*G,o[1]+U*B-C*G);continue}if(F.kind==="beach"){m.push(B,Se,G),p.push(pe.r,pe.g,pe.b);continue}if(ue&&F.channel){k.push(B,Se,G),b.push(pe.r,pe.g,pe.b);continue}if(!ue){const ee=o[0]-C*B-U*G,ne=o[1]+U*B-C*G;h.push(ee,ne,F.kind==="estate"?-1:A?2:F.kind==="wood"?1:0),d.push(A?ee*A[0]+ne*A[1]:0)}(ue?M:x).push(B,Se,G),(ue?z:w).push(pe.r,pe.g,pe.b)}}(F.kind==="wood"||F.kind==="park"||F.kind==="estate")&&P.push(F)}for(const F of c)P.push(F);const q=()=>{Vn(n,"지도 녹지",x,w,.96);const F=n.getObjectByName("지도 녹지");return F&&F.geometry.setAttribute("cover",new Ge(h,3)),F&&F.geometry.setAttribute("rowPhase",new Ge(d,1)),Ps(n,F)};if(Vn(n,"지도 수면",M,z,.34),Vn(n,"지도 수로",k,b,.34),m.length){Vn(n,"지도 해변",m,p,1);const F=n.children.at(-1).material;F.onBeforeCompile=Q=>{Q.vertexShader=`varying vec2 sandPoint;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),Q.fragmentShader=`varying vec2 sandPoint;
`+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const F=new mt;F.setAttribute("position",new Ge(g,3)),F.setAttribute("uv",new Ge(y,2));const Q=new lt(F,Pi(n,v,l));Q.name="지도 바다 · 해안선",Q.userData.siteBackdrop=Q.userData.__noGtao=!0,n.add(Q)}if(!P.length)return q(),n;const H=new Set,L=Vo(),X=Vo(),Y=e.full||e,Z=t.map(F=>({points:[F.a,F.b],radius:F.width/2})),de=(e.buildings||[]).filter(F=>F.residential&&F.sign&&F.height>=18),fe=[...Y.buildings||[],...e.extra||[]],le=(Y.land||[]).filter(F=>F.points?.length),we=[...new Set([...le,...e.land||[]])].filter(F=>F.kind==="field"&&F.points?.length);let me=0;const ce=!!(r||c.length),ke=ce?220:96;let ae=P.filter(F=>F.kind==="wood").length;for(const F of P){const Q=F.kind==="estate",ve=F.kind==="park",V=ve?48:Q?96:ke;let ue=V;if(F.kind==="wood"&&(ue=H.size+Math.ceil((V-H.size)/Math.max(1,ae)),ae--),!(H.size>=ue))for(const{p:pe,seed:Se}of Ff(F,o,ce)){if(H.size>=ue)break;const A=ve?1.68+Pt(Se+2)*1.2:Q?1.72+Pt(Se+2)*1.28:1.8+Pt(Se+2)*1.55;if(Q){if(me>=48)break;if(!de.some(O=>{const K=Oe(O,pe,!0);return K>16&&K<361})||le.some(O=>_n(pe,O,A)))continue}if(H.has(Se)||!$n(pe,F.points)||en(pe,F.points,A)||F.holes?.some(O=>$n(pe,O)||en(pe,O,A))||we.some(O=>_n(pe,O,A))||j.some(O=>_n(pe,O,A))||fe.some(O=>_n(pe,O,A))||Z.some(O=>en(pe,O.points,O.radius+(Q?A:.4),!1))||Y.roads?.some(O=>en(pe,O.points,A+(O.width||5)/2+.5,!1)))continue;const[_,E]=u(pe);if(!(Math.abs(_)<i/2+A+1&&Math.abs(E)<a/2+A+1)){if(H.add(Se),Q){me++;const[O,K]=pe,oe=(se,ie)=>{const B=O+ie*A*Math.cos(se),G=K+ie*A*Math.sin(se),[ee,ne]=u([B,G]);x.push(ee,Ut-.008,ne),w.push(.14,.21,.075),h.push(B,G,-2-ie),d.push(0)};for(let se=0;se<10;se++)oe(0,0),oe((se+1)*Math.PI/5,1),oe(se*Math.PI/5,1)}To(ve||r&&!Q?L:X,_,E,A,Se,s*Math.PI/180,F.kind==="wood",f?.(_,E)??0)}}}const W=q();return No(n,"공원 조경 · 위치 추정",L,W),No(n,"수림 표현 · 위치 추정",X,W),n}const Ef=.076;function Lf(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const l=e[i][0]-e[a][0],f=e[i][1]-e[a][1],r=Math.hypot(l,f);if(r>t){t=r;const n=l<0||l===0&&f<0?-1:1;s=l*n/r,o=f*n/r}}return[s,o]}function Xo(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,l]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,l),i=Math.max(i,l);return[t,s,o,i]}function _f(e,t,s,o,i){const{rings:a}=e,[l,f,r,n]=Xo(a[0]),c=[];if(t>0&&s>0&&to(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;c.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=l||u.l>=r||u.t<=f||u.b>=n||c.push(u.rings);for(const u of i)u.r<=l||u.l>=r||u.t<=f||u.b>=n||c.push(u.rings);if(!c.length)return[e];try{return eo.difference(a,...c).map(([d,...h])=>xt({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Vf=`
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
`;function Tf(){const e={value:0},t={value:0},s={value:0},o=new Ko({color:4671820,roughness:.95,side:Nt});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
      ${Vf}
    `)},o}function Nf({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(y=>Array.isArray(y?.points)&&y.points.length>=3);if(!a.length)return null;const l=[...e.buildings||[],...e.extra||[]],f=[];for(const y of l){if(!y?.points?.length||y.size)continue;const v=xt(y,t,512);if(!v)continue;const[x,w,M,z]=Xo(v.rings[0]);f.push({rings:v.rings,l:x-.2,b:w-.2,r:M+.2,t:z+.2})}const r=[],n=[],c=[];let u=0,d=0;const h=new Set;for(const y of a.slice(0,64)){const v=xt(y,t,2048);if(!v)continue;const x=v.rings[0],w=Math.abs(Rt(x))/2;if(w<28)continue;const[M,z,k,b]=Xo(x),S=[Math.round((M+k)*2),Math.round((z+b)*2),Math.round(w/4)].join(":");if(h.has(S))continue;h.add(S);let[C,U]=Lf(x),P=-U,j=C,I=1/0,D=-1/0,T=1/0,q=-1/0;for(const[ce,ke]of x){const ae=ce*C+ke*U,W=ce*P+ke*j;I=Math.min(I,ae),D=Math.max(D,ae),T=Math.min(T,W),q=Math.max(q,W)}if(q-T>D-I){[C,U,P,j]=[P,j,-C,-U],I=1/0,D=-1/0,T=1/0,q=-1/0;for(const[ce,ke]of x){const ae=ce*C+ke*U,W=ce*P+ke*j;I=Math.min(I,ae),D=Math.max(D,ae),T=Math.min(T,W),q=Math.max(q,W)}}const H=D-I,L=q-T,X=(I+D)*.5,Y=(T+q)*.5,Z=Math.max(0,H*.5-1.05),de=Math.max(0,L*.5-1.05),fe=L>=13.5&&H>=5.5?2:L>=6.2&&H>=5?1:0,le=fe===2?de:fe===1?-de:0,me=_f(v,s,o,f,c).filter(ce=>Math.abs(Rt(ce.rings[0]))/2>=18);if(me.length){c.push({rings:v.rings,l:M,b:z,r:k,t:b}),u++;for(const ce of me)d+=Math.abs(Rt(ce.rings[0]))/2;for(const ce of me){const ke=ce.rings.flat();for(const[ae,W,F]of ce.faces)for(const Q of[ae,F,W]){const[ve,V]=ke[Q],ue=ve*C+V*U-X,pe=ve*P+V*j-Y;r.push(ve,Ef,V),n.push(ue,pe,Z,le)}}}}if(!r.length)return null;const m=new mt;m.setAttribute("position",new Ge(r,3)),m.setAttribute("parking",new Ge(n,4)),i?Kn(m,i):m.computeVertexNormals();const p=Tf(),g=new lt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),g.receiveShadow=!0,g}function Wf({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:l=!1,wake:f}){const r=Hl({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:l}),n=new rn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),d=Math.sin(c),h=A=>Vt(A,t,s),m=Rl(),p=[],g=lf(f);let y=!1,v=!1;const x=[];function w(){if(g.show(y),v)for(const A of x)A.visible=!1}const M=r?.connected?Bi(e,a):null,{visual:z,junctions:k}=_o(e),b=new Map,S=kf(z,h,o,i,k,b),C=Ms(z,h,o,i,s,b,a),U=If({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:M,level:r,continuous:!!r?.connected});if(n.add(U),r)for(const A of U.children)(A.name==="지도 녹지"||A.name==="지도 해변"||A.name==="지도 수로")&&Kn(A.geometry,r);const P=Nf({data:z,project:h,w:o,d:i,level:r});P&&n.add(P);const j=new Map,I=[],D=new Map;function T(A){return j.has(A)||j.set(A,{pos:[],rgb:[],attr:[]}),j.get(A)}function q(A,_,E,O,K){for(const oe of[_,E,O])A.pos.push(oe[0],oe[1],oe[2]),A.attr.push(oe[3]||0,oe[4]||0,oe[5]||0,oe[6]||0);for(let oe=0;oe<3;oe++)A.rgb.push(K.r,K.g,K.b)}function H(A,_,E,O,K,oe){q(A,_,E,O,oe),q(A,O,K,_,oe)}let L=cf,X=0,Y=0,Z=0,de=0,fe=0;const le=e.extra?[...e.buildings,...e.extra]:e.buildings,we=bs(e),me=ri(le,e.shops),ce=Xc(e.roads||[],h),ke=[],ae=r?.connected?e.distantBuildings:null;let W=0;for(let A=0;A<le.length+(ae?.length||0);A++){const _=A>=le.length,E=_?ae[A-le.length]:le[A],O=xt(E,h);if(!O)continue;const{rings:K,faces:oe}=O;if(to(K[0],o,i,K.slice(1))&&(_||E.size||!ki(K,o,i))){!_&&!E.size&&Z++;continue}const se=K[0].reduce(([Pe,Re],[Ve,Ne])=>[Pe+Ve,Re+Ne],[0,0]),ie=me.get(E),B=ie?.length&&!E.residential&&!E.industrial,G=E.estimated&&!E.explicitHeight&&!E.registryHeight&&E.floors&&E.height===E.floors*3,ee=E.building==="house"?2.8:E.building==="greenhouse"?3.1:E.building==="barn"?3.8:E.building==="religious"?4.2:E.building==="school"?3.6:B||E.building==="retail"?3.5:3,N=E.industrial&&E.floors===1&&E.estimated&&!E.registryHeight&&!E.explicitHeight?Math.max(6,E.height):G?ee*E.floors:Math.min(_?650:400,Math.max(2,Number(E.height)||7)),te=T(_?"skyline":Math.round(Math.atan2(se[0],se[1])*12/Math.PI));let re=r?r(se[0]/K[0].length,se[1]/K[0].length):0;const J={mesh:{visible:!0},start:te.pos.length/3,rings:K,H:N+re,base:re};(te.parts??=[]).push(J),_||D.set(E,J);const Me=K[0],ze=Me.reduce((Pe,Re,Ve)=>{const Ne=Me[(Ve+1)%Me.length];return Math.max(Pe,Math.hypot(Re[0]-Ne[0],Re[1]-Ne[1]))},0),xe=Math.abs(Rt(K[0]))/2,Ce=!!(e?.industrialZones?.length&&E.points?.length&&e.industrialZones.some(Pe=>Oe(Pe,E.points[0],!0)===0)),{kind:ye,seed:je,pitch:Te,levels:Ae,ux:_e,uy:He,shell:$e,roof:ln,accent:Wt,design:bt,hall:nt}=Ul(E.points,N,E);J.use=B?Be.shop:zr(E,N,{kind:ye,levels:Ae,hall:nt,district:we,area:xe,span:ze,inIndustrialZone:Ce});const so=!!bt||!!E.levels||!!E.sign&&E.residential===!0&&N>=18,{shell:io,roof:cn}=Al(J.use,je,$e,ln,so),Ot=_?null:qc(K[0],ce);ie&&Ot&&!E.industrial&&!E.residential&&ke.push({...Ot,project:h,base:re,height:N-.23,levels:Ae,shops:ie,owner:J});const $=new De(io),he=new De(cn),ge=$.clone().multiplyScalar(.68),Le=K.flat(),Fe=ye===4||J.use===Be.factory||J.use===Be.warehouse||J.use===Be.barn,Ie=-_e*u+He*d,Ue=-_e*d-He*u,et=Pe=>{const[Re,Ve]=Le[Pe],Ne=Re-Le[0][0],tt=Ve-Le[0][1];return[Re,N,Ve,(Ne*Ie+tt*Ue)/(Fe?.72:3.6),(-Ne*Ue+tt*Ie)/5,Fe?-2:-1,je]},fn=E.estimated!==!1,un=[Be.house,Be.factory,Be.warehouse,Be.religious,Be.greenhouse,Be.barn].includes(J.use),ot=E.roof!=="flat"&&(E.industrial||E.building||r?.connected&&(nt>0||un))&&!_&&!E.size&&!E.registryHeight&&!E.explicitHeight&&fn&&K.length===1&&(Ae<=2||J.use===Be.religious&&Ae<=3)&&nf(Le,J.use,N);if(ot&&J.use===Be.greenhouse&&Ae===1&&!E.roof){if(r){const Re=(Ve,Ne)=>-r(Ve,Ne);Re.connected=r.connected;for(let Ve=0;Ve<Le.length;Ve++)re=Math.max(re,-Pa(Re,...Le.at(Ve-1),...Le[Ve]));J.base=re,J.H=re+N}const Pe=[0,1,2,3].map(Re=>et((Re+ot.i)%4));Hc(Pe,ot.rise,(...Re)=>H(te,...Re,he),Re=>{J.H+=ot.rise,J.roof={block:E,end:te.pos.length/3,original:he};for(const Ve of Re)q(te,...Ve.map(Ne=>Ne.slice(0,3)),$)})}else if(ot){const[Pe,Re,Ve,Ne]=[0,1,2,3].map(Ze=>et((Ze+ot.i)%4)),tt=(Ze,At)=>Ze.map((Gt,yt)=>yt===1?N+ot.rise:(Gt+At[yt])/2),qe=tt(Pe,Re),Xe=tt(Ve,Ne);H(te,Pe,qe,Xe,Ne,he),H(te,qe,Re,Ve,Xe,he),J.H+=ot.rise,J.roof={block:E,end:te.pos.length/3,original:he};const Ee=Ze=>Ze.slice(0,3);q(te,Ee(Pe),Ee(Re),Ee(qe),$),q(te,Ee(Ve),Ee(Ne),Ee(Xe),$)}else{for(const[Pe,Re,Ve]of oe)q(te,et(Pe),et(Ve),et(Re),he);!_&&!E.size&&(J.roof={block:E,end:te.pos.length/3,original:he})}const Sn=!_&&E.residential&&N>=18&&K.length===1&&L>0&&df({ring:K[0],H:N,U:Ie,V:Ue,shell:$,roof:he,quad:(...Pe)=>H(te,...Pe),budget:L});if(Sn&&(L-=Sn.quads),!_)for(const Pe of K)p.push({pts:Pe,H:N,owner:J});const Ts=!_&&E.sign?dl(K[0],Ie,Ue):null;for(const Pe of K)for(let Re=0,Ve=Pe.length-1;Re<Pe.length;Ve=Re++){const[Ne,tt]=Pe[Ve],[qe,Xe]=[Pe[Re][0]-Ne,Pe[Re][1]-tt],Ee=Math.hypot(qe,Xe);if(Ee<1e-6)continue;const Ze=Pe===K[0]&&Re===Ot?.i,At=J.use===Be.factory||J.use===Be.warehouse||J.use===Be.barn,Gt=ce.length||!nt?Ze:Pe===K[0]&&qe*Ie+Xe*Ue<-.8*nt,yt=(E.industrial===!0||["factory","warehouse","barn"].includes(E.building)||(Ce||we==="industrial")&&!E.residential&&Ee>=9)&&!E.holes?.length,Ft=(N-.23)/Math.max(1,Ae),jt=At&&Gt&&!_&&Ee>=6&&N>=3&&(Ae===1&&nt>0||yt&&Ae<=2&&Ft>=2.7),ro=At?4.6:J.use===Be.greenhouse?3.2:J.use===Be.shop?3.3:J.use===Be.religious?3.8:3.55,ta=_?Math.max(1,Math.round(Ee/Te)):jt?Math.max(Ee>=6?3:1,2*Math.floor(Ee/ro/2)+1):J.use===Be.house?Ze?Math.min(4,Math.max(1,Math.round(Ee/4.2))):Math.max(1,Math.min(2,Math.floor(Ee/6.5))):Math.max(1,Math.round(Ee/(Ze?ro:ro*1.4))),zn=jt?6+Math.min(.86,4.2/Ft):ye+.1+.8*((je+(Re+1)*.61803398875)%1),Cn=(at,ct,qt)=>[Ne+at*qe,ct,tt+at*Xe,at*ta-(jt||Ze&&J.use===Be.shop?Math.floor(ta/2):0),ct*Ae/(_?N:N-.23),qt,je],Ht=(at,ct,qt,dn)=>H(te,Cn(0,at,dn),Cn(1,at,dn),Cn(1,ct,dn),Cn(0,ct,dn),qt);if(!_&&(E.levels||E.sign&&N>=18)&&Pe===K[0]){const at=new De(Wt??7049602),ct=new De(10197902),qt=Yn(Ee);if(qt<16&&(!E.housingFloors||Math.abs(qe*Ie+Xe*Ue)<Ee*.4)){if(Ht(0,3,ct,0),Ht(3,N-.23,$,0),Ts?.has(Re)){const Ke=n.children.length;g.add(n,J,E.sign,Ne,tt,qe,Xe,N,bt),n.children.length>Ke&&x.push(n.children[Ke])}const gt=(Ke,ut)=>[Ne+Ke*qe-Xe*.04/Ee,ut,tt+Ke*Xe+qe*.04/Ee],Ye=bt?.stripe??.24,ft=N*(bt?.rise??1)-.23,wt=(Ke,ut,hn,vt,Xt)=>H(te,gt(Ke,hn),gt(ut,hn),gt(ut,vt),gt(Ke,vt),Xt);wt(.025,Ye,3,ft,at),bt&&(wt(Ye+.01,Ye+.027,3,N-.23,ge),wt(.86,.98,3,Math.min(.39*N,15),at),.13*N>3&&wt(Ye+.027,.86,3,Math.min(.13*N,5.5),ct))}else if(qt<6)Ht(0,N-.23,$,Ee>=2.1?zn:0);else{const gt=Math.max(1,Math.round((Ee+1e-9)/12)),Ye=(ft,wt,Ke,ut)=>[Ne+ft*qe-Ke*Xe/Ee,wt,tt+ft*Xe+Ke*qe/Ee,ft*gt*3,wt*Ae/(N-.23),ut,je];for(let ft=0;ft<gt;ft++){const wt=ft/gt,Ke=(ft+1/3)/gt,ut=(ft+1)/gt,hn=(vt,Xt,na,oa,Ns,An)=>H(te,Ye(vt,na,Xt,An),Ye(oa,na,Xt,An),Ye(oa,N-.23,Xt,An),Ye(vt,N-.23,Xt,An),Ns);hn(wt,0,0,Ke,at,zn),hn(Ke,.57,0,ut,$,zn);for(const vt of[Ke,ut])H(te,Ye(vt,0,0,0),Ye(vt,0,.57,0),Ye(vt,N-.23,.57,0),Ye(vt,N-.23,0,0),ge);H(te,Ye(Ke,N-.23,0,0),Ye(ut,N-.23,0,0),Ye(ut,N-.23,.57,0),Ye(Ke,N-.23,.57,0),he)}}}else{const at=E.residential&&N>=18&&Yn(Ee)<=16&&Math.abs(qe*Ie+Xe*Ue)<.2*Ee,ct=!_&&!at&&Ee>2&&N>=2.6&&N<3.5&&J.use!==Be.other&&(!nt||J.use===Be.house||J.use===Be.shop||J.use===Be.greenhouse||J.use===Be.barn);ct&&(J.low??=[]).push(te.pos.length/3),(Ze||jt)&&(J.front??=[]).push(te.pos.length/3),Ht(0,_?N:N-.23,$,!at&&Ee>2&&(N>=3.5||(nt>0||ct)&&!_)?zn:0)}_||(Sn?Ht(N-.23,N+Sn.rise,$,0):Ht(N-.23,N,ge,0))}if(r){for(let Pe=J.start*3+1;Pe<te.pos.length;Pe+=3)te.pos[Pe]+=re;for(const Pe of K)for(let Re=0;Re<Pe.length;Re++){const[Ve,Ne]=Pe.at(Re-1),[tt,qe]=Pe[Re],Xe=Math.ceil(Math.hypot(tt-Ve,qe-Ne)/(_?16:6));let Ee=Ve,Ze=Ne;for(let At=1;At<=Xe;At++){const Gt=At/Xe,yt=Ve+(tt-Ve)*Gt,Ft=Ne+(qe-Ne)*Gt,jt=Pa(r,Ee,Ze,yt,Ft)-.2;jt<re-.2&&H(te,[Ee,jt,Ze],[yt,jt,Ft],[yt,re,Ft],[Ee,re,Ze],ge),Ee=yt,Ze=Ft}}}J.end=te.pos.length/3,_?W++:E.size?Y++:X++}const F=T("roads");for(const A of e.roads){const _=da(A);let E;for(const O of A.points){const K=h(O);if(E&&Jo(E,K,o/2+_,i/2+_)){A.bridge===!0?fe++:de++;break}E=K}}for(const A of z.roads){const{paving:_,curb:E,margin:O}=m.startRoad(A,F.pos.length/3),K=A.points.map(h),oe=da(A);if(A.bridge===!0){Cf(K,oe,k.get(A),(...B)=>H(F,...B),p,_);continue}const se=Ss(K,oe+O);let ie=0;for(let B=1;B<K.length;B++){const[G,ee]=K[B-1],[ne,N]=K[B],te=ne-G,re=N-ee,J=Math.hypot(te,re);if(J<.01)continue;const Me=(xe,Ce,ye,je=0,Te=0)=>{const Ae=se[B-1],_e=se[B],He=re/J,$e=-te/J;return[G+te*xe+Ce*((Ae?.[0]??He)*(1-xe)+(_e?.[0]??He)*xe),ye,ee+re*xe+Ce*((Ae?.[1]??$e)*(1-xe)+(_e?.[1]??$e)*xe),Ce,ie+J*xe,je,Te]},ze=A.roadClass==="path"?.106:.12;for(const[xe,Ce,ye]of[[oe+O,.087,E],[oe,ze,_]]){const je=xe===oe?oe:0;for(const[Te,Ae,_e]of je?ks(k.get(A),ie,J):[[0,1,0]])H(F,Me(Te,xe,Ce,je,_e),Me(Te,-xe,Ce,je,_e),Me(Ae,-xe,Ce,je,_e),Me(Ae,xe,Ce,je,_e),ye);for(const Te of B===1?[0,1]:[1]){if(se[B-1+Te])continue;const Ae=_e=>[G+te*Te+xe*Math.cos(_e*Math.PI/6),Ce-.009,ee+re*Te+xe*Math.sin(_e*Math.PI/6)];for(let _e=0;_e<12;_e++)q(F,Me(Te,0,Ce-.009),Ae(_e),Ae(_e+1),ye)}}ie+=J}}for(const{line:A,tris:_}of Xr(z.roads,h)){const{paving:E}=m.startRoad({...A,lanes:1,width:3},F.pos.length/3);for(const[O,K,oe]of _)q(F,O,K,oe,E)}if(S.length){m.startRoad({surface:"asphalt"},F.pos.length/3);const A=new De(15329503);for(const[_,E,O,K]of S)H(F,_,E,O,K,A)}for(const[A,_]of j){if(!_.pos.length)continue;const E=new mt;if(E.setAttribute("position",new Ge(_.pos,3)),E.setAttribute("color",new Ge(_.rgb,3)),E.computeVertexNormals(),E.setAttribute("street",new Ge(_.attr,4)),A!=="roads"){const K=new Uint8Array(_.pos.length/3);for(const oe of _.parts){K.fill(oe.use,oe.start,oe.end);for(const se of oe.low||[])K.fill(oe.use+20,se,se+6);for(const se of oe.front||[])K.fill(K[se]+40,se,se+6)}E.setAttribute("facadeUse",new Qa(K,1))}A==="roads"&&(m.bindRoads(E),r&&Kn(E,r));const O=new lt(E,A==="roads"?m.road:m.wall);O.userData.siteBackdrop=!0,O.userData.__noGtao=!0,O.receiveShadow=!0,n.add(O),_.mesh=O,A==="skyline"&&(O.name="원경 건물"),A!=="roads"&&I.push({mesh:O,parts:_.parts,far:A==="skyline",outside:!1})}const Q=Uf(C,h,r);Q&&n.add(Q);const ve=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],V=pt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let ue;const pe=js(p,U.userData.treeShadows);if(pe&&r){const A=pe.mesh.geometry;pe.mesh.geometry=ea(A,r,!0),A.dispose()}pe&&n.add(pe.mesh);const Se=tf(n,ke);return{group:n,shore:M,count:X,distantCount:W,illustrated:Y,omitted:Z,cutRoads:de,cutBridges:fe,walls:p,level:r,setAerial(A,_){sf(I,A?_:null),m.setAerial(A),v=A===!0,w()},baseAt:(A,_,E)=>D.get(A)?.base??r?.(_,E)??0,displayed:A=>!!D.get(A)?.mesh?.visible,lighting(A){U.userData.applyWater?.(A),U.userData.applySeason?.(A),P?.material.userData.apply?.(A),Q?.material.userData.weather(A.weather),m.apply(A),y=A.night;const _=A.sun;pe?.paint(A.weather,A.night,_?.dir?{dir:[-_.dir[0],_.dir[1],_.dir[2]]}:_,A.season)},update(A,_=!1){const E=o/2-A.position.x,O=A.position.z-i/2,K=A.position.y;if(!ue||ue.x!==E||ue.z!==O||ue.h!==K||ue.walking!==_){ue={x:E,h:K,z:O,walking:_};let oe=!1;for(const se of I)if(se.far){const ie=Math.max(Math.hypot(E,O),Math.hypot(o,i)/2)>=V;(ie||se.outside)&&Xa(se,ve,E,K,O,_),se.outside=ie}else Xa(se,ve,E,K,O,_)&&(oe=!0);oe&&(Se.sync?.(),pe?.refresh())}w()},dispose(){n.removeFromParent(),pe?.dispose(),U.removeFromParent();for(const A of U.children)A.geometry.dispose(),A.material.dispose();Se();for(const A of n.children)A.geometry.dispose();P?.material.dispose(),Q?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function Of(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,l)=>a!==o.dir[l]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function tu(e,t,s,o){const{scene:i,camera:a,w:l,d:f}=e;let r,n,c,u,d,h;const m=i.children.find(j=>j.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=i.children.filter(j=>j.userData.yardStripe),y=new Set,v={value:null},x=[-.55,.64,.53],w=p?Fc(e,m,o):null;let M=null,z=null;function k(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(l/2-a.position.x,a.position.z-f/2)}function b(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function S(){if(b(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),r?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const j of y)j.visible=!0;y.clear()}}function C(){if(c){if(n){n.group.visible=!0;for(const I of g)I.visible&&(y.add(I),I.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(c);const j=new Map;for(const{pts:I,owner:D}of n.walls||[])j.has(D)||j.set(D,[]),j.get(D).push(I.map(([T,q])=>[l/2-T,f/2+q]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),r.apply({...c,mapped:!!n}),v.value=c.sun?.dir||x,n?.level&&!h&&(h=Xl(i,n.level,{...c,w:l,d:f,groundSun:v,grain:r.grain,shore:n.shore})),h){const j=n.level,I=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:l/2,cz:f/2,radius:I,height(D,T){const q=l/2-D,H=T-f/2,L=I/Math.max(I,Math.hypot(q,H));return j(q*L,H*L)}}}d.apply(c),h?w?.show(c,n,j=>{const I={...c,sun:j};t.siteSun=j?.alt>0?j:null,s(t.siteSun?"현장":"기본"),n.lighting(I),r.relight(),v.value=j?.dir||x}):w?.dispose(),o()}}function U(j,I=!1){if(I&&Of(c,j)||!j&&!c)return;if(S(),(!j?.data||c?.data!==j.data||c?.terrain!==j.terrain||c?.bearing!==j.bearing||c?.offset!==j.offset)&&(n?.dispose(),n=null),(!u||!j||c?.terrain!==j.terrain||c?.offset!==j.offset||c?.bearing!==j.bearing||c?.data!==j.data||c?.season!==j.season||c?.weather!==j.weather||c?.night!==j.night)&&(u?.dispose(),u=null),c=t.siteContext=j,!c){w?.dispose(),s("기본");return}try{r??=Gc(e),d??=Si(e),j.data&&!n&&(n=Wf({...j,w:l,d:f,connected:p,wake:o}),i.add(n.group)),j.terrain&&!u&&(u=Ri({...j,w:l,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(T){throw S(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,c=t.siteContext=null,s("기본"),T}}function P(){S(),w?.dispose(),u?.dispose(),u=null,r?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,r=null,c=null}return t.siteContext&&U(t.siteContext),{beforeFrame(j){return z=j,o(),()=>{z===j&&(z=null)}},apply:U,suspend:S,resume:C,dispose:P,active:()=>!!c,clearOrbit(){const j=k();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,I)=>!!n?.group.visible&&$i(e,t,j,I,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!c))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const I=M&&a.near===M.near?M.base:a.near,D=a.position.y-(k()?.ground??0),T=Math.max(I,Math.min(12,D/32));T!==a.near&&(a.near=T,a.updateProjectionMatrix(),M={base:I,near:T})}else b();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Ii(e.renderer.domElement,a,c.bearing),Ki(e,c,n,t.fp?.on||t.fp?.trans),!!r.update()||!!j}}}const Tn=(e,t,s)=>Math.max(t,Math.min(s,e));function Gf({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const l=k=>Vt(k,t,s),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const b=zi(k,l);if(!b||to(b[0],o,i,b.slice(1)))continue;const S=Math.sqrt(Oe(k,s,!0)),C=Tn(k.height||5,2,400);let U=0,P=0;for(const j of b[0])U+=j[0],P+=j[1];f.push({distance:S,height:C,angle:Math.atan2(U,P)})}f.sort((k,b)=>k.distance-b.distance);const r=e.roads.map(k=>Math.sqrt(Oe(k,s,!1))).sort((k,b)=>k-b),n=Math.max(o,i),c=f.slice(0,4),u=Math.max(0,...c.map(k=>k.height)),d=c[0]?.distance||0,h=r.length?Math.min(r[0]+9,c.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let k=0;k<12;k++){const b=Math.PI-.58+k*Math.PI/6;let S=0;for(const C of c){const U=Math.cos(b-C.angle);S+=(U>.65?-3:-U)/(1+C.distance/50)}S>g&&(g=S,p=b)}const y=Qn({data:e,bearing:t,offset:s},o,i).filter(k=>k.kind!=="road"&&k.distance<100),v=y.filter((k,b)=>y.findIndex(S=>S.name===k.name)===b).slice(0,3);let x=m;if(v.length){let k=0,b=0;for(const S of v){const C=S.height>20?1.85:1;k+=C*S.x/S.distance,b+=C*S.z/S.distance,x=Math.max(x,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,b)>.45&&(p=Math.atan2(-k,-b))}const w=v.length&&e.extra?.length?1.06:Tn(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(x*2/Tn(a,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/Tn(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function nu(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:l,span:f,vx9:r,vy9:n}=Gf(e,t,s,o.aspect),c={rx:a,ry:-l,zoom:.88,dk9:1,vx9:r,vy9:n};if(!i(c))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/d)})}export{eu as Controls,nu as moveOverview,tu as siteView};
